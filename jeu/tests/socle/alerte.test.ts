// L'alerte au porteur d'un jour sans ménage, sur une base d'essai, dans les deux modes (src/serveur/alerte.ts ;
// planificateur.ts ; D-126 point 8 ; plan de Back-end, docs/etape-6/rapports/alerte-porteur-menage-backend.md,
// partie 6, tests 1 à 18, sauf 13, 15 et une part de 17, dans alerte-sans-base.test.ts et apns-sans-base.test.ts).
// Un monde inventé : le porteur (message coupé, sans cercle, carte d'accord refusée), deux sessions sur un même
// iPhone et un navigateur abonné ; un compte au même pseudo ; un compte créé une milliseconde plus tard, sur le même
// iPhone que lui ; un joueur inventé de la démonstration et un joueur provisoire créés à la même milliseconde ; Léa,
// dans un cercle. Le ménage du planificateur échoue (une connexion qui refuse tout), sauf dans les derniers tests.
// Chaque test prend son jour : la marque d'un jour reste en base.

import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { lancerLEssai, PHRASES_ESSAI } from '../../outils/alerte-porteur.ts';
import { creerPoolModule, enTransaction } from '../../src/base/connexion.ts';
import { menageDuJour } from '../../src/base/menage.ts';
import { MESSAGES_ALERTE, type MessageApns, type MessageWeb } from '../../src/contrat.ts';
import { creerAlerte, DUREE_DE_VIE_ALERTE_S, type DependancesAlerte } from '../../src/serveur/alerte.ts';
import type { EnvoyeurApns, OptionsEnvoi, ResultatApns } from '../../src/serveur/apns.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import type { AbonnementWeb, EnvoyeurWeb, OptionsEnvoiWeb, ResultatWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur, type Planificateur } from '../../src/serveur/planificateur.ts';
import { creerRoutes } from '../../src/serveur/routes.ts';
import { tirerClesVapid } from '../../src/serveur/message-web.ts';
import { dechiffrer, fauxNavigateur } from './aides-porte-web.ts';
import { ADRESSE_PUBLIQUE, envDeTest } from './aides-serveur.ts';
import { baseDeTest, commeJoueur, contenuPublic, creerCercle, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';

/** Le réglage, au millième de seconde, et l'instant réel du compte du porteur, à la microseconde. */
const REGLAGE = '2026-10-16T17:42:13.512Z';
const CREE_LE = '2026-10-16T17:42:13.512837Z';
const jetonDe = (nom: string) => createHash('sha256').update(`jeton-${nom}-K12`).digest('hex');
const MORT = jetonDe('mort');

type EnvoiApple = { jeton: string; message: MessageApns; options: OptionsEnvoi | undefined };
type EnvoiWeb = { abonnement: AbonnementWeb; message: MessageWeb; options: OptionsEnvoiWeb | undefined };

function fauxApple() {
  const envoyes: EnvoiApple[] = [];
  const e: EnvoyeurApns = {
    async envoyer(jeton, message, options): Promise<ResultatApns> {
      envoyes.push({ jeton, message, options });
      await new Promise((r) => setTimeout(r, 2));
      return jeton === MORT ? { statut: 410, raison: 'Unregistered', retirer: true } : { statut: 200, raison: null, retirer: false };
    },
    fermer() {},
  };
  return { e, envoyes };
}

function fauxWeb(morts: Set<string> = new Set()) {
  const envoyes: EnvoiWeb[] = [];
  const envoyeur: EnvoyeurWeb = {
    async envoyer(abonnement, message, options): Promise<ResultatWeb> {
      envoyes.push({ abonnement, message, options });
      return morts.has(abonnement.jetonWeb) ? { statut: 410, raison: null, retirer: true } : { statut: 201, raison: null, retirer: false };
    },
  };
  return { web: { envoyeur, adressePublique: ADRESSE_PUBLIQUE }, envoyes };
}

/** Une connexion qui refuse tout, comme une base injoignable : le ménage du planificateur échoue. */
const refus = () => Promise.reject(Object.assign(new Error('injoignable'), { code: 'ECONNREFUSED' }));
const ENPANNE = { query: refus, connect: refus } as unknown as pg.Pool;

for (const mode of ['roles', 'repli'] as const) {
  describe(`l’alerte au porteur d’un jour sans ménage (mode ${mode})`, () => {
    let base: BaseDeTest;
    const lignes: string[] = [];
    const journal = creerJournal((t) => lignes.push(t));
    let porteur: Joueur;
    let jumeau: Joueur;
    let voisin: Joueur;
    let demo: Joueur;
    let lea: Joueur;
    let provisoire: string;
    let navPorteur: ReturnType<typeof fauxNavigateur>;
    const identifiants: string[] = [];

    /** Une session de plus pour ce joueur, et un abonnement de ce téléphone. */
    async function sessionEtAbonnement(j: Joueur, jeton: string): Promise<{ session: string; abonnement: string }> {
      const session = randomUUID();
      const abonnement = randomUUID();
      await enTransaction(base.module('comptes'), {}, (c) => c.query(
        "INSERT INTO session (id, empreinte, joueur_id, expire_le) VALUES ($1, $2, $3, now() + interval '30 days')",
        [session, createHash('sha256').update(session).digest('hex'), j.id]));
      await commeJoueur(base, j.id, (c) => c.query('INSERT INTO abonnement (id, joueur_id, session_id, jeton) VALUES ($1, $2, $3, $4)',
        [abonnement, j.id, session, jeton]));
      identifiants.push(session, abonnement);
      return { session, abonnement };
    }
    async function navigateur(j: Joueur, session: string, nav: ReturnType<typeof fauxNavigateur>): Promise<string> {
      const id = randomUUID();
      await commeJoueur(base, j.id, (c) => c.query(
        'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
        [id, j.id, session, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      identifiants.push(id);
      return id;
    }

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      porteur = await nouveauJoueur(base, 'Porteur-K12', 'P');
      // Le jumeau : le même pseudo, hors de tout cercle commun (posé après coup : l'aide tire la session du pseudo).
      jumeau = await nouveauJoueur(base, 'Jumeau-K12', 'J');
      await base.admin.query(`UPDATE joueur j SET pseudo = p.pseudo, pseudo_comparaison = p.pseudo_comparaison
        FROM joueur p WHERE j.id = $1 AND p.id = $2`, [jumeau.id, porteur.id]);
      voisin = await nouveauJoueur(base, 'Voisin-K12', 'V');
      demo = await nouveauJoueur(base, 'Demo-K12', 'D');
      lea = await nouveauJoueur(base, 'Lea-K12', 'L');
      await creerCercle(base, lea, 'Cercle-K12');
      // Les instants de création : le porteur à la microseconde ; Voisin une milliseconde plus tard ; le joueur inventé
      // de la démonstration et un joueur provisoire à la même milliseconde que le porteur.
      await base.admin.query('UPDATE joueur SET cree_le = $2 WHERE id = $1', [porteur.id, CREE_LE]);
      await base.admin.query('UPDATE joueur SET cree_le = $2 WHERE id = $1', [voisin.id, '2026-10-16T17:42:13.513837Z']);
      await base.admin.query('UPDATE joueur SET cree_le = $2 WHERE id = $1', [demo.id, '2026-10-16T17:42:13.512001Z']);
      await base.admin.query('INSERT INTO demonstration_joueur (joueur_id, cercle_id, rang) VALUES ($1, $2, 1)', [demo.id, randomUUID()]);
      provisoire = randomUUID();
      await commeJoueur(base, provisoire, (c) => c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', $2)",
        [provisoire, '2026-10-16T17:42:13.512400Z']));
      // Le porteur : message de 18h coupé, sans cercle, carte d'accord refusée (une nouvelle carte, marquée vue, sans
      // son accord).
      await commeJoueur(base, porteur.id, (c) => c.query('INSERT INTO message_coupe (joueur_id) VALUES ($1)', [porteur.id]));
      await base.module('proprietaire').query(
        "INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (2, $1, true) ON CONFLICT DO NOTHING", ['b'.repeat(64)]);
      await base.admin.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'carte')", [porteur.id]);
      // Ses appareils : une seconde session sur le même iPhone (le même jeton), et un navigateur. Voisin a aussi un
      // compte sur cet iPhone ; le jumeau et le joueur inventé ont le leur.
      const seconde = await sessionEtAbonnement(porteur, porteur.jeton);
      navPorteur = fauxNavigateur('PorteurK12');
      await navigateur(porteur, seconde.session, navPorteur);
      await base.admin.query('UPDATE abonnement SET jeton = $2 WHERE id = $1', [voisin.abonnement, porteur.jeton]);
      identifiants.push(...[porteur, jumeau, voisin, demo, lea].flatMap((j) => [j.id, j.abonnement, j.sessionId, j.jeton]), provisoire);
    });
    after(async () => { await base?.fin(); });

    const alerte = (o: Partial<DependancesAlerte> = {}) => creerAlerte({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, creeLe: new Date(REGLAGE), envoyeur: null, journal, ...o,
    });
    /** Le planificateur d'un serveur : le ménage échoue (ou réussit, avec `menage`), l'alerte branchée. */
    const planificateur = (horloge: ReturnType<typeof horlogeReglable>, a: (jour: string, encore: () => boolean) => Promise<void>,
      menage: pg.Pool = ENPANNE): Planificateur =>
      creerPlanificateur({ pools: { envoi: base.module('envoi'), menage }, envoyeur: null, horloge, journal, alerte: a });
    const marques = async (jour: string) => (await base.admin.query<{ tache: string }>(
      'SELECT tache FROM tache_du_jour WHERE jour = $1 ORDER BY tache', [jour])).rows.map((l) => l.tache);
    const lignesDe = (debut: number) => lignes.slice(debut).map((l) => JSON.parse(l) as Record<string, unknown>);
    let envoiDeLAlerte = '';

    test('ménage en échec depuis 4h : rien à 8h59 ; à 9h00, un message par appareil du porteur, 8 heures de vie ; regardé une fois', async () => {
      const jour = '2026-11-02';
      const apple = fauxApple();
      const web = fauxWeb();
      const a = alerte({ envoyeur: apple.e, web: web.web });
      const appels: string[] = [];
      const horloge = horlogeReglable(instantParis(jour, 4, 0));
      const p = planificateur(horloge, async (j, encore) => { appels.push(j); await a.verifier(j, encore); });
      const envois = async () => (await base.admin.query<{ n: number }>(
        'SELECT (SELECT count(*) FROM envoi)::int + (SELECT count(*) FROM envoi_web)::int AS n')).rows[0]?.n;
      const avant = await envois();
      const debut = lignes.length;
      await p.tic();
      horloge.regler(instantParis(jour, 8, 59));
      await p.tic();
      assert.deepEqual(appels, [], 'rien avant 9h');
      assert.ok(lignesDe(debut).some((l) => l.evenement === 'menage' && l.erreur === 'ECONNREFUSED'), 'le ménage a bien échoué');
      horloge.regler(instantParis(jour, 9, 0));
      await p.tic();
      assert.deepEqual(appels, [jour]);
      // Un seul message vers l'iPhone : deux sessions du porteur et le compte de Voisin portent le même jeton.
      assert.deepEqual(apple.envoyes.map((x) => x.jeton), [porteur.jeton]);
      assert.deepEqual(web.envoyes.map((x) => x.abonnement.jetonWeb), [navPorteur.chemin]);
      const [x] = apple.envoyes;
      assert.ok(x);
      assert.deepEqual(x.message.aps.alert, { title: 'Elenchos', body: MESSAGES_ALERTE[0] });
      assert.deepEqual(x.options, { dureeDeVieS: DUREE_DE_VIE_ALERTE_S });
      assert.equal(web.envoyes[0]?.message.notification.body, MESSAGES_ALERTE[0]);
      assert.deepEqual(web.envoyes[0]?.options, { dureeDeVieS: DUREE_DE_VIE_ALERTE_S });
      envoiDeLAlerte = x.message.envoi;
      assert.deepEqual(await marques(jour), ['alerte_menage']);
      assert.equal(await envois(), avant, 'aucune ligne d’envoi');
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte'),
        [{ evenement: 'alerte', detail: 'alerte envoyee', nombre: 2 }]);
      horloge.regler(instantParis(jour, 9, 15));
      await p.tic();
      horloge.regler(instantParis(jour, 14, 0));
      await p.tic();
      assert.deepEqual(appels, [jour], 'regardé sans erreur : le jour ne l’est plus');
    });

    test('hors des filtres du soir : coupé, sans cercle, carte refusée, le porteur a eu l’alerte ; son message de 18h reste coupé', async () => {
      const jour = '2026-11-02';
      const filtres = (await base.admin.query<{ coupe: boolean; cercle: boolean; refusee: boolean }>(
        `SELECT EXISTS (SELECT 1 FROM message_coupe WHERE joueur_id = $1) AS coupe,
                EXISTS (SELECT 1 FROM membre WHERE joueur_id = $1) AS cercle,
                cloison_carte_refusee($1, now()) AS refusee`, [porteur.id])).rows[0];
      assert.deepEqual(filtres, { coupe: true, cercle: false, refusee: true });
      const apple = fauxApple();
      await creerPlanificateur({ pools: { envoi: base.module('envoi'), menage: ENPANNE }, envoyeur: apple.e,
        horloge: horlogeReglable(instantParis(jour, 18, 0)), journal }).tic();
      assert.deepEqual(apple.envoyes.map((x) => x.jeton), [lea.jeton], 'à 18h, Léa seule, dans son cercle');
    });

    test('`POST /api/recu` avec le numéro de l’alerte : rien n’est compté, rien n’est écrit', async () => {
      assert.match(envoiDeLAlerte, /^[0-9a-f-]{36}$/);
      const { recu } = creerRoutes({
        pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: lireConfig(envDeTest({ VOIE_WEB: 'oui' })), verificateur: null, journal, gardeDesBadges: null, estCoupe: () => false,
      });
      await recu({ envoi: envoiDeLAlerte }, instantParis('2026-11-02', 9, 5));
      const n = await base.admin.query("SELECT 1 FROM compteur WHERE sorte = 'message_recu'");
      assert.equal(n.rowCount, 0);
      const ecrit = await base.admin.query('SELECT 1 FROM envoi WHERE id = $1 UNION ALL SELECT 1 FROM envoi_web WHERE id = $1', [envoiDeLAlerte]);
      assert.equal(ecrit.rowCount, 0);
    });

    test('redémarré après l’envoi, ou un serveur de plus : la marque trouvée, rien de plus', async () => {
      const jour = '2026-11-04';
      const apple = fauxApple();
      const horloge = horlogeReglable(instantParis(jour, 9, 0));
      const a = alerte({ envoyeur: apple.e });
      await planificateur(horloge, a.verifier).tic();
      assert.equal(apple.envoyes.length, 1);
      const debut = lignes.length;
      const appels: string[] = [];
      horloge.regler(instantParis(jour, 9, 20));
      await planificateur(horloge, async (j, encore) => { appels.push(j); await alerte({ envoyeur: apple.e }).verifier(j, encore); }).tic();
      assert.deepEqual(appels, [jour], 'le nouveau serveur regarde');
      assert.equal(apple.envoyes.length, 1, 'et n’envoie rien');
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte'), []);
    });

    test('deux planificateurs sur la même base, au même instant : une seule alerte, sans erreur', async () => {
      const jour = '2026-11-05';
      const apple = fauxApple();
      const web = fauxWeb();
      const horloge = horlogeReglable(instantParis(jour, 9, 0));
      const debut = lignes.length;
      const [p1, p2] = [planificateur(horloge, alerte({ envoyeur: apple.e, web: web.web }).verifier),
        planificateur(horloge, alerte({ envoyeur: apple.e, web: web.web }).verifier)];
      await Promise.all([p1.tic(), p2.tic()]);
      assert.equal(apple.envoyes.length, 1);
      assert.equal(web.envoyes.length, 1);
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte'), [{ evenement: 'alerte', detail: 'alerte envoyee', nombre: 2 }]);
    });

    test('arrêté entre la marque et l’envoi : rien ce jour-là ; le lendemain, l’alerte part si le ménage échoue encore', async () => {
      const jour = '2026-11-06';
      await base.admin.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('alerte_menage', $1)", [jour]);
      const apple = fauxApple();
      const horloge = horlogeReglable(instantParis(jour, 9, 0));
      const p = planificateur(horloge, alerte({ envoyeur: apple.e }).verifier);
      await p.tic();
      assert.equal(apple.envoyes.length, 0);
      horloge.regler(instantParis('2026-11-07', 4, 0));
      await p.tic();
      horloge.regler(instantParis('2026-11-07', 9, 0));
      await p.tic();
      assert.equal(apple.envoyes.length, 1);
    });

    test('base muette à 9h, revenue à 9h30 : l’alerte part au nouvel essai ; muette jusqu’à 17h30 : rien, ni ce jour-là, ni après', async () => {
      let muette = true;
      const commutee = (vrai: pg.Pool) => ({
        query: (q: unknown) => (muette ? refus() : (vrai.query as (q: unknown) => Promise<unknown>).call(vrai, q)),
        connect: () => (muette ? refus() : vrai.connect()),
      }) as unknown as pg.Pool;
      const apple = fauxApple();
      const a = alerte({ envoyeur: apple.e, pools: { envoi: commutee(base.module('envoi')), menage: commutee(base.module('menage')) } });
      let essais = 0;
      const jour = '2026-11-09';
      const horloge = horlogeReglable(instantParis(jour, 9, 0));
      const p = planificateur(horloge, async (j, encore) => { essais += 1; await a.verifier(j, encore); });
      const debut = lignes.length;
      await p.tic();
      assert.equal(essais, 1);
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte'), [{ evenement: 'alerte', erreur: 'ECONNREFUSED' }]);
      assert.deepEqual(await marques(jour), [], 'aucune marque posée');
      muette = false;
      horloge.regler(instantParis(jour, 9, 14));
      await p.tic();
      assert.equal(essais, 1, 'pas avant un quart d’heure');
      horloge.regler(instantParis(jour, 9, 30));
      await p.tic();
      assert.equal(essais, 2);
      assert.equal(apple.envoyes.length, 1);
      // Le lendemain : muette de 4h à 17h30.
      const lendemain = '2026-11-10';
      muette = true;
      for (const [h, m] of [[4, 0], [9, 0], [13, 0], [17, 29]] as const) {
        horloge.regler(instantParis(lendemain, h, m));
        await p.tic();
      }
      muette = false;
      for (const [h, m] of [[17, 30], [17, 45], [18, 45], [23, 0]] as const) {
        horloge.regler(instantParis(lendemain, h, m));
        await p.tic();
      }
      assert.equal(apple.envoyes.length, 1, 'rien après 17h30');
      assert.deepEqual(await marques(lendemain), []);
    });

    test('le compte et ses appareils sont lus avant la marque : le module de l’envoi en panne, aucune marque ; l’essai suivant envoie', async () => {
      // Le module du ménage répond, celui de l'envoi non : la lecture des appareils échoue. Marque posée avant elle,
      // l'essai suivant la trouverait, et rien ne partirait ce jour-là (revue de code du douzième tour, constat 2).
      let enPanne = true;
      const vrai = base.module('envoi');
      const envoi = {
        query: (q: unknown) => (enPanne ? refus() : (vrai.query as (q: unknown) => Promise<unknown>).call(vrai, q)),
        connect: () => (enPanne ? refus() : vrai.connect()),
      } as unknown as pg.Pool;
      const apple = fauxApple();
      const a = alerte({ envoyeur: apple.e, pools: { envoi, menage: base.module('menage') } });
      const jour = '2026-11-03';
      const horloge = horlogeReglable(instantParis(jour, 9, 0));
      const p = planificateur(horloge, a.verifier);
      const debut = lignes.length;
      await p.tic();
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte'), [{ evenement: 'alerte', erreur: 'ECONNREFUSED' }]);
      assert.deepEqual(await marques(jour), [], 'aucune marque : la lecture a échoué avant');
      assert.equal(apple.envoyes.length, 0);
      enPanne = false;
      horloge.regler(instantParis(jour, 9, 15));
      await p.tic();
      assert.deepEqual(apple.envoyes.map((x) => x.jeton), [porteur.jeton], 'l’essai suivant envoie');
      assert.deepEqual(await marques(jour), ['alerte_menage']);
    });

    test('seul le porteur : ni son jumeau de pseudo, ni le compte créé 1 ms plus tard, ni le joueur inventé, ni le provisoire ; dans le doute, rien', async () => {
      const apple = fauxApple();
      await alerte({ envoyeur: apple.e }).verifier('2026-11-11', () => true);
      assert.deepEqual(apple.envoyes.map((x) => x.jeton), [porteur.jeton]);
      const pseudos = await base.admin.query<{ pseudo: string }>('SELECT pseudo FROM joueur WHERE id = ANY($1) ORDER BY pseudo', [[porteur.id, jumeau.id]]);
      assert.deepEqual(pseudos.rows.map((l) => l.pseudo), ['Porteur-K12', 'Porteur-K12'], 'le jumeau porte le même pseudo');
      const lus = await base.admin.query<{ id: string }>('SELECT DISTINCT joueur_id AS id FROM abonnement WHERE jeton = $1 ORDER BY 1', [porteur.jeton]);
      assert.deepEqual(lus.rows.map((l) => l.id).sort(), [porteur.id, voisin.id].sort(), 'Voisin est sur le même iPhone');
      // Le réglage absent ; un instant qui ne désigne personne ; deux comptes à la même milliseconde.
      const debut = lignes.length;
      await alerte({ envoyeur: apple.e, creeLe: null }).verifier('2026-11-12', () => true);
      await alerte({ envoyeur: apple.e, creeLe: new Date('2026-10-16T17:42:13.511Z') }).verifier('2026-11-13', () => true);
      await base.admin.query('UPDATE joueur SET cree_le = $2 WHERE id = $1', [jumeau.id, '2026-10-16T17:42:13.512999Z']);
      try {
        await alerte({ envoyeur: apple.e }).verifier('2026-11-14', () => true);
      } finally {
        await base.admin.query('UPDATE joueur SET cree_le = now() WHERE id = $1', [jumeau.id]);
      }
      assert.equal(apple.envoyes.length, 1, 'rien dans le doute');
      assert.deepEqual(lignesDe(debut), [
        { evenement: 'alerte', detail: 'alerte sans compte', manquants: ['ALERTE_PORTEUR'] },
        { evenement: 'alerte', detail: 'alerte sans compte', nombre: 0, manquants: ['ALERTE_PORTEUR'] },
        { evenement: 'alerte', detail: 'alerte sans compte', nombre: 2, manquants: ['ALERTE_PORTEUR'] },
      ]);
      for (const jour of ['2026-11-12', '2026-11-13', '2026-11-14']) assert.deepEqual(await marques(jour), ['alerte_menage'], jour);
    });

    test('un appareil mort, chez Apple ou chez Chrome, est retiré ; les autres reçoivent ; aucun appareil : la ligne le dit', async () => {
      const mort = await sessionEtAbonnement(porteur, MORT);
      const navMort = fauxNavigateur('MortK12');
      const webMort = await navigateur(porteur, mort.session, navMort);
      const apple = fauxApple();
      const web = fauxWeb(new Set([navMort.chemin]));
      const debut = lignes.length;
      await alerte({ envoyeur: apple.e, web: web.web }).verifier('2026-11-16', () => true);
      assert.deepEqual(apple.envoyes.map((x) => x.jeton).sort(), [porteur.jeton, MORT].sort());
      assert.equal(web.envoyes.length, 2);
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement WHERE id = $1', [mort.abonnement])).rowCount, 0);
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement_web WHERE id = $1', [webMort])).rowCount, 0);
      assert.deepEqual(lignesDe(debut).filter((l) => l.evenement === 'alerte').sort((x, y) => String(x.detail).localeCompare(String(y.detail))), [
        { evenement: 'alerte', detail: 'abonnement retire', statut: 410, erreur: 'Unregistered' },
        { evenement: 'alerte', detail: 'abonnement web retire', statut: 410 },
        { evenement: 'alerte', detail: 'alerte envoyee', nombre: 2 },
      ]);
      // Sans envoyeur ni porte web, ce serveur ne lit aucun appareil : la ligne le dit, comme l'essai (revue de code du
      // douzième tour, remarque 4). Avec un envoyeur, un compte sans appareil : « sans appareil ».
      const debut2 = lignes.length;
      await alerte().verifier('2026-11-17', () => true);
      const nu = await nouveauJoueur(base, 'Nu-K12', 'N');
      await base.admin.query('UPDATE joueur SET cree_le = $2 WHERE id = $1', [nu.id, '2026-10-16T17:42:14.250400Z']);
      await base.admin.query('DELETE FROM abonnement WHERE joueur_id = $1', [nu.id]);
      identifiants.push(nu.id, nu.abonnement, nu.sessionId, nu.jeton);
      const appleDeNu = fauxApple();
      await alerte({ envoyeur: appleDeNu.e, web: fauxWeb().web, creeLe: new Date('2026-10-16T17:42:14.250Z') }).verifier('2026-12-02', () => true);
      assert.equal(appleDeNu.envoyes.length, 0);
      assert.deepEqual(lignesDe(debut2), [
        { evenement: 'alerte', detail: 'alerte sans envoyeur' },
        { evenement: 'alerte', detail: 'alerte sans appareil' },
      ]);
    });

    test('coupé entre la marque et l’envoi : rien ne part ; le planificateur passe bien « coupé » à l’alerte', async () => {
      const jour = '2026-11-18';
      const apple = fauxApple();
      const debut = lignes.length;
      await alerte({ envoyeur: apple.e }).verifier(jour, () => false);
      assert.equal(apple.envoyes.length, 0);
      assert.deepEqual(await marques(jour), ['alerte_menage']);
      assert.deepEqual(lignesDe(debut), []);
      // Le planificateur : `encore` devient faux dès que le jeu est coupé pendant le tour.
      let vu: boolean | null = null;
      const p: Planificateur = planificateur(horlogeReglable(instantParis('2026-11-19', 9, 0)), async (_j, encore) => {
        assert.equal(encore(), true);
        p.arreter();
        vu = encore();
      });
      await p.tic();
      assert.equal(vu, false);
    });

    test('l’outil d’essai : à 18h30, le texte de l’alerte aux appareils du porteur, sans marque ; sa phrase ne dit rien de personnel', async () => {
      const jour = '2026-11-20';
      const apple = fauxApple();
      const web = fauxWeb();
      const avant = (await base.admin.query("SELECT 1 FROM tache_du_jour WHERE tache = 'alerte_menage'")).rowCount;
      const pools = { envoi: base.module('envoi'), menage: base.module('menage') };
      const config = lireConfig(envDeTest({ ALERTE_PORTEUR: `"${REGLAGE}"` }));
      const r = await lancerLEssai({ config, env: {}, maintenant: instantParis(jour, 18, 30), pools, envoyeur: apple.e, web: web.web });
      assert.deepEqual(r, { parti: true, phrase: 'Essai envoyé à 2 appareils.' });
      assert.deepEqual(apple.envoyes.map((x) => [x.jeton, x.message.aps.alert.body, x.options?.dureeDeVieS]),
        [[porteur.jeton, MESSAGES_ALERTE[0], DUREE_DE_VIE_ALERTE_S]]);
      assert.equal(web.envoyes.length, 1);
      assert.equal((await base.admin.query("SELECT 1 FROM tache_du_jour WHERE tache = 'alerte_menage'")).rowCount, avant, 'aucune marque');
      // Les échecs, chacun par sa phrase.
      assert.deepEqual(await lancerLEssai({ config: lireConfig(envDeTest()), env: {}, maintenant: instantParis(jour, 19, 0), pools, envoyeur: apple.e, web: null }),
        { parti: false, phrase: PHRASES_ESSAI.reglage });
      assert.deepEqual(await lancerLEssai({ config: lireConfig(envDeTest({ ALERTE_PORTEUR: '2026-10-16T17:42:13.511Z' })), env: {},
        maintenant: instantParis(jour, 19, 0), pools, envoyeur: apple.e, web: null }), { parti: false, phrase: PHRASES_ESSAI.compte });
      assert.deepEqual(await lancerLEssai({ config, env: {}, maintenant: instantParis(jour, 19, 0), pools, envoyeur: null, web: null }),
        { parti: false, phrase: PHRASES_ESSAI.envoi });
      for (const phrase of [r.phrase, ...Object.values(PHRASES_ESSAI)]) {
        assert.ok(!phrase.includes('Porteur') && !phrase.includes('2026') && !/[0-9a-f]{8}-/.test(phrase), phrase);
      }
    });

    // L'outil se lance dans un conteneur à part (`scalingo run`), où le code ne prouve pas que `CONTAINER` existe : une
    // des trois marques que seul Scalingo pose (`MARQUES_DE_SCALINGO` : `CONTAINER`, `APP`, `STACK`) suffit pour qu'il
    // crée ses envoyeurs. Les autres marques de `protege` (`SCALINGO_POSTGRESQL_URL`, que l'outil lit lui-même et qu'on
    // recopie pour un tunnel, `SOURCE_VERSION`, `CI`, `GITHUB_ACTIONS`) ne suffisent pas : seules, rien ne part, et
    // l'outil le dit par sa phrase à lui, qui ne vient qu'après le réglage et le compte. Ses envoyeurs sont les vrais,
    // créés par l'outil : seul l'envoi vers Google est remplacé (le `fetch` du processus, le temps du test), et la clé des
    // messages d'Apple est retirée, pour qu'aucune connexion ne parte vers Apple. Revues des deux parties de
    // l'intégration 3, l'outil de l'alerte.
    test('l’outil d’essai : avec CONTAINER, APP ou STACK, il crée ses envoyeurs et l’essai part ; avec SCALINGO_POSTGRESQL_URL, SOURCE_VERSION, CI ou GITHUB_ACTIONS seuls, ou sans marque, rien ne part, et sa phrase à lui vient après le réglage et le compte', async () => {
      const jour = '2026-11-29';
      const pools = { envoi: base.module('envoi'), menage: base.module('menage') };
      const vapid = tirerClesVapid();
      const env = (marques: Record<string, string>) => envDeTest({
        ALERTE_PORTEUR: `"${REGLAGE}"`, VOIE_WEB: 'oui', VAPID_CLE_PUBLIQUE: vapid.publique, VAPID_CLE_PRIVEE: vapid.privee,
        APPLE_CLE_MESSAGES: undefined, CONTAINER: undefined, ...marques,
      });
      /** L'essai, l'outil lisant la même liste de variables que sa configuration, comme `principal`. */
      const essai = (e: NodeJS.ProcessEnv, heure = 19) => lancerLEssai({ config: lireConfig(e), env: e, maintenant: instantParis(jour, heure, 0), pools });
      const vrai = globalThis.fetch;
      const appels: { adresse: string; corps: Buffer }[] = [];
      globalThis.fetch = (async (adresse: string | URL | Request, init?: RequestInit) => {
        appels.push({ adresse: String(adresse), corps: Buffer.from(init?.body as Uint8Array) });
        return new Response(null, { status: 201 });
      }) as typeof fetch;
      try {
        const partent: Record<string, string>[] = [{ CONTAINER: 'one-off-1234' }, { APP: 'elenchos' }, { STACK: 'scalingo-22' }];
        for (const marque of partent) {
          const e = env(marque);
          assert.deepEqual([lireConfig(e).apns, lireConfig(e).vapid !== null], [null, true], JSON.stringify(marque));
          const avant = appels.length;
          assert.deepEqual(await essai(e), { parti: true, phrase: 'Essai envoyé à 1 appareil.' }, JSON.stringify(marque));
          assert.deepEqual(appels.slice(avant).map((a) => a.adresse), [navPorteur.adresse], 'vers le navigateur du porteur, chez Google');
          assert.equal(JSON.parse(dechiffrer((appels.at(-1) as { corps: Buffer }).corps, navPorteur)).notification.body, MESSAGES_ALERTE[0]);
        }
        const avant = appels.length;
        // Les quatre autres marques de `protege`, seules : la configuration se croit protégée, l'outil n'envoie rien.
        const restent: Record<string, string>[] = [{ SCALINGO_POSTGRESQL_URL: 'postgres://inutile@127.0.0.1:1/inutile' },
          { SOURCE_VERSION: 'abc1234' }, { CI: 'true' }, { GITHUB_ACTIONS: 'true' }, {}];
        for (const marque of restent) {
          const e = env(marque);
          assert.deepEqual([lireConfig(e).enLigne, lireConfig(e).protege], [false, Object.keys(marque).length > 0], JSON.stringify(marque));
          assert.deepEqual(await essai(e), { parti: false, phrase: PHRASES_ESSAI.horsLigne }, JSON.stringify(marque));
        }
        assert.equal(PHRASES_ESSAI.horsLigne,
          'Essai impossible : l’outil n’a pas reconnu Scalingo. Le réglage ALERTE_PORTEUR est bon. Rien n’a été envoyé. Écrivez à l’équipe : « Scalingo pas reconnu. »');
        // « Le réglage ALERTE_PORTEUR est bon » : la phrase ne vient qu'après le réglage et le compte. Sans marque, les
        // clés présentes : un réglage absent, ou qui ne désigne aucun compte, est nommé, lui.
        assert.deepEqual(await essai(env({ ALERTE_PORTEUR: '' })), { parti: false, phrase: PHRASES_ESSAI.reglage });
        assert.deepEqual(await essai(env({ ALERTE_PORTEUR: 'pas une date' })), { parti: false, phrase: PHRASES_ESSAI.reglage });
        assert.deepEqual(await essai(env({ ALERTE_PORTEUR: '2026-10-16T17:42:13.511Z' })), { parti: false, phrase: PHRASES_ESSAI.compte });
        // Sans aucune clé d'envoi, sans marque : la phrase de toujours.
        const sansCles = envDeTest({ ALERTE_PORTEUR: `"${REGLAGE}"`, APPLE_CLE_MESSAGES: undefined, CONTAINER: undefined });
        assert.deepEqual(await essai(sansCles), { parti: false, phrase: PHRASES_ESSAI.envoi });
        assert.equal(appels.length, avant, 'rien ne part');
      } finally {
        globalThis.fetch = vrai;
      }
      assert.equal((await base.admin.query("SELECT 1 FROM tache_du_jour WHERE tache = 'alerte_menage' AND jour = $1", [jour])).rowCount, 0, 'aucune marque');
    });

    test('les jours de changement d’heure : rien à 8h59, l’alerte à 9h00, heure de Paris', async () => {
      for (const jour of ['2026-10-25', '2027-03-28']) {
        const apple = fauxApple();
        const horloge = horlogeReglable(instantParis(jour, 4, 0));
        const p = planificateur(horloge, alerte({ envoyeur: apple.e }).verifier);
        await p.tic();
        horloge.regler(instantParis(jour, 8, 59));
        await p.tic();
        assert.equal(apple.envoyes.length, 0, `${jour} 8h59`);
        horloge.regler(instantParis(jour, 9, 0));
        await p.tic();
        assert.equal(apple.envoyes.length, 1, `${jour} 9h00`);
      }
    });

    test('la marque : « alerte_menage » accepté, tout autre mot refusé ; les modules du jeu, des comptes et de l’envoi ne lisent pas la table', async () => {
      const menage = base.module('menage');
      await assert.rejects(menage.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('alerte', '2026-11-21')"), { code: '23514' });
      await assert.rejects(menage.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('alerte_jours', '2026-11-21')"), { code: '23514' });
      await menage.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('alerte_menage', '2026-11-21')");
      for (const module of ['jeu', 'comptes', 'envoi'] as const) {
        const lu = base.module(module).query('SELECT tache FROM tache_du_jour');
        if (mode === 'roles') await assert.rejects(lu, /permission denied for table tache_du_jour/, module);
        else assert.equal((await lu).rowCount, 0, module);
      }
      assert.ok(((await menage.query('SELECT tache FROM tache_du_jour')).rowCount ?? 0) > 0, 'le ménage la lit');
    });

    test('le journal de toutes ces alertes : ni la valeur du réglage, ni jeton, ni identifiant, ni texte', () => {
      const tout = lignes.join('');
      assert.ok(lignes.some((l) => l.includes('"alerte envoyee"')), 'le journal a bien reçu les alertes');
      for (const interdit of [REGLAGE, CREE_LE, '17:42:13', '2026-10-16', ...identifiants, MORT, navPorteur.chemin, 'nettoyage', 'Porteur-K12']) {
        assert.ok(!tout.includes(interdit), interdit);
      }
    });

    test('un ménage en cours sur un autre serveur : l’alerte attend sa fin ; s’il réussit, rien ; s’il échoue, elle part ; plus de 4 s, elle renonce', async () => {
      for (const [jour, issue] of [['2026-11-25', 'COMMIT'], ['2026-11-26', 'ROLLBACK']] as const) {
        const autre = await base.module('menage').connect();
        try {
          await autre.query('BEGIN');
          await autre.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('menage', $1)", [jour]);
          const apple = fauxApple();
          const enCours = alerte({ envoyeur: apple.e }).verifier(jour, () => true);
          await new Promise((r) => setTimeout(r, 300));
          assert.equal(apple.envoyes.length, 0, `${issue} : l’alerte attend la fin du ménage`);
          await autre.query(issue);
          await enCours;
          assert.equal(apple.envoyes.length, issue === 'COMMIT' ? 0 : 1, issue);
          assert.deepEqual(await marques(jour), [issue === 'COMMIT' ? 'menage' : 'alerte_menage'], issue);
        } finally {
          autre.release();
        }
      }
      // Un ménage qui tient sa ligne plus de 4 secondes : la base arrête l'attente, rien n'est posé ; le planificateur
      // réessaiera. L'alerte a ici, comme dans principal.ts, une seule connexion du ménage : après l'erreur, elle est
      // jetée, et le ménage qui suit sur ce même groupe passe (revue de code du douzième tour, remarque 2). Rendue
      // telle quelle, elle resterait au milieu d'une transaction en échec.
      const jour = '2026-11-27';
      const uneSeule = creerPoolModule(base.urlProprietaire, 'menage', mode, { schema: base.schema, max: 1 });
      const autre = await base.module('menage').connect();
      try {
        await autre.query('BEGIN');
        await autre.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('menage', $1)", [jour]);
        const apple = fauxApple();
        const debut = Date.now();
        await assert.rejects(alerte({ envoyeur: apple.e, pools: { envoi: base.module('envoi'), menage: uneSeule } }).verifier(jour, () => true),
          { code: '55P03' });
        assert.ok(Date.now() - debut < 4900, 'avant le délai de la requête');
        assert.equal(apple.envoyes.length, 0);
        await autre.query('ROLLBACK');
        assert.deepEqual(await marques(jour), []);
        const bilan = await menageDuJour(uneSeule, instantParis('2026-11-28', 4, 0), '2026-11-28');
        assert.ok(bilan !== null, 'le ménage suivant, sur la même connexion du ménage, passe');
        assert.deepEqual(await marques('2026-11-28'), ['menage']);
      } finally {
        autre.release();
        await uneSeule.end();
      }
    });

    // Les tests où le ménage réussit viennent en dernier (avec celui d'au-dessus) : il efface au passage le joueur provisoire.
    test('ménage réussi à 4h : aucune alerte, et aucune requête de l’alerte', async () => {
      const jour = '2026-11-23';
      const appels: string[] = [];
      const horloge = horlogeReglable(instantParis(jour, 4, 0));
      const p = planificateur(horloge, async (j) => { appels.push(j); }, base.module('menage'));
      await p.tic();
      assert.deepEqual(await marques(jour), ['menage']);
      for (const [h, m] of [[9, 0], [9, 15], [12, 0], [17, 29]] as const) {
        horloge.regler(instantParis(jour, h, m));
        await p.tic();
      }
      assert.deepEqual(appels, []);
      // Un autre serveur, qui ne l'a pas fait lui-même, trouve le ménage réussi : rien ne part.
      const apple = fauxApple();
      await alerte({ envoyeur: apple.e }).verifier(jour, () => true);
      assert.equal(apple.envoyes.length, 0);
      assert.deepEqual(await marques(jour), ['menage']);
    });

    test('jeu coupé de 3h à 12h, ménage réussi au premier tour de la reprise : aucune alerte', async () => {
      const jour = '2026-11-24';
      const appels: string[] = [];
      const horloge = horlogeReglable(instantParis(jour, 12, 0));
      const p = planificateur(horloge, async (j) => { appels.push(j); }, base.module('menage'));
      await p.tic();
      horloge.regler(instantParis(jour, 12, 15));
      await p.tic();
      assert.deepEqual(appels, []);
      assert.deepEqual(await marques(jour), ['menage']);
    });

    test('une marque de 8 jours part au ménage ; celle de 7 jours reste', async () => {
      await base.admin.query("INSERT INTO tache_du_jour (tache, jour) VALUES ('alerte_menage', '2026-11-22'), ('alerte_menage', '2026-11-23')");
      await menageDuJour(base.module('menage'), instantParis('2026-11-30', 4, 0), '2026-11-30');
      assert.deepEqual(await marques('2026-11-22'), []);
      assert.deepEqual(await marques('2026-11-23'), ['alerte_menage', 'menage']);
    });
  });
}
