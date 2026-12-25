// La coupure en un geste, avec une base (D-102 ; CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; migration 0013 ;
// rapport docs/etape-6/rapports/coupure-en-un-geste.md, « La vérification », point 2). Sur un PostgreSQL jetable
// (BASE_DE_TEST_URL), jamais une base réelle (D-048). Ce que ne couvre pas coupure-sans-base.test.ts :
// - l'outil du lien (`outils/lien-coupure.ts`) : il range l'empreinte, remplace l'ancien lien, se vérifie sous le
//   module des comptes, et `--retirer` ne laisse plus aucun lien valoir, dans les deux modes ; un pas qui échoue après
//   le remplacement remet l'ancien lien, et l'outil dit quand il n'a pas pu ;
// - le vrai démarrage (`node src/serveur/principal.ts`) : l'état coupé survit à un redémarrage (le planificateur ne
//   démarre pas) ; deux serveurs qui tournent ensemble sur la même base se coupent tous les deux en moins de
//   10 secondes, puis se rouvrent ;
// - 18h : coupé, aucun message ne part ; rouvert avant 18h30, le message est rattrapé, une fois par appareil ; coupé
//   pendant la lecture du texte du soir, rien ne part ; coupé pendant l'envoi, la file s'arrête, et la réouverture
//   envoie le reste ; rouvert après 18h30, rien ne part.
// - les envois retenus par une coupure, revus à la réouverture (lot 7) : un joueur qui, entre-temps, a quitté son
//   dernier cercle (revue de code du lot 7, second tour, constat 4), ou a vu la nouvelle carte d'accord sans
//   l'accepter, ne reçoit rien, ni par Apple ni par le web ;
// - une base qui ne répond plus : chaque requête de la coupure abandonne au bout de 5 secondes ;
// - le message d'arrivée : coupé avant, rien ne part ni ne s'écrit, et rien n'est lu ; coupé pendant un envoi, il va au
//   bout et aucun autre appareil ne reçoit le message ; coupé pendant l'écriture d'une ligne d'envoi, rien ne part
//   (revue de code de l'intégration 1, constat 4).
// Les droits de la base sur la ligne d'état : cloisonnement.test.ts et droits.test.ts.

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import type { MessageApns } from '../../src/contrat.ts';
import { creerPool, creerPoolModule } from '../../src/base/connexion.ts';
import { lireConfig, type ModeRoles } from '../../src/serveur/config.ts';
import type { EnvoyeurApns, ResultatApns } from '../../src/serveur/apns.ts';
import { creerCoupure, DELAI_ECRITURE_COUPURE_MS, DELAI_REQUETE_COUPURE_MS, empreinteDuLienDeCoupure, type Coupure } from '../../src/serveur/coupure.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { tirerClesVapid, type EnvoyeurWeb, type ResultatWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur, type Minuteur } from '../../src/serveur/planificateur.ts';
import { creerCercles } from '../../src/serveur/routes/cercles.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { ECHEC_LIEN, fabriquerLienDeCoupure, LienNonVerifie, phraseDEchec, RetraitNonVerifie, retirerLeLienDeCoupure } from '../../outils/lien-coupure.ts';
import {
  baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, JOURS, nouveauJoueur, peupler,
  PROPRIETAIRE_DE_TEST, urlDeTest, type BaseDeTest, type Joueur,
} from './aides.ts';
import { fauxNavigateur } from './aides-porte-web.ts';
import { avecSaRevelation, envDeTest, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const JEU = join(import.meta.dirname, '..', '..');
const APP = 'capacitor://localhost';
const jetonDuLien = (lien: string): string => lien.slice(lien.indexOf('#') + 1);
/** Deux soirs sans envoi dans le monde inventé (il en a un, le mardi). */
const JEUDI = '2026-10-22';
const VENDREDI = '2026-10-23';
const SAMEDI = '2026-10-24';

// --- L'outil du lien -------------------------------------------------------------------------------------------------

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`l’outil du lien de coupure, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    before(async () => { base = await baseDeTest(mode); });
    after(async () => { await base?.fin(); });

    test('il range la seule empreinte, remplace l’ancien lien, se vérifie sous le module des comptes ; « --retirer » n’en laisse aucun', async () => {
      const proprietaire = base.module('proprietaire');
      const comptes = base.module('comptes');
      const lire = (c: Coupure, jeton: string) => c.traiter({ jeton, action: 'lire' });
      const coupure = creerCoupure({ pool: comptes, journal: creerJournal(() => {}), horloge: horlogeReglable(new Date()) });

      const premier = await fabriquerLienDeCoupure(proprietaire, comptes, { adressePublique: 'https://elenchos.exemple.invalid' });
      assert.match(premier.lien, /^https:\/\/elenchos\.exemple\.invalid\/coupure#[A-Za-z0-9_-]{43}$/);
      assert.equal(premier.etat, 'Lien prêt. Le jeu est ouvert.');
      const j1 = jetonDuLien(premier.lien);
      // La base ne garde que l'empreinte, jamais le jeton.
      const ligne = (await base.admin.query<{ empreinte_lien: string }>('SELECT empreinte_lien FROM coupure')).rows[0];
      assert.equal(ligne?.empreinte_lien, empreinteDuLienDeCoupure(j1));
      assert.ok(!JSON.stringify((await base.admin.query('SELECT * FROM coupure')).rows).includes(j1));
      assert.equal((await lire(coupure, j1)).statut, 200);

      // Un second lien remplace le premier : un seul vaut à la fois.
      const second = await fabriquerLienDeCoupure(proprietaire, comptes, { adressePublique: 'https://elenchos.exemple.invalid' });
      const j2 = jetonDuLien(second.lien);
      assert.notEqual(j2, j1);
      assert.equal((await lire(coupure, j1)).statut, 403);
      assert.equal((await lire(coupure, j2)).statut, 200);

      // Jeu coupé : l'outil le dit, avec l'heure.
      const midi = instantParis('2026-12-23', 12, 0);
      await comptes.query('UPDATE coupure SET coupe_depuis = $1', [midi]);
      const troisieme = await fabriquerLienDeCoupure(proprietaire, comptes, { adressePublique: 'https://elenchos.exemple.invalid', horloge: horlogeReglable(midi) });
      assert.equal(troisieme.etat, 'Lien prêt. Le jeu est coupé depuis 12 h 00.');
      await comptes.query('UPDATE coupure SET coupe_depuis = NULL');

      // « --retirer » : plus aucun lien ne vaut.
      await retirerLeLienDeCoupure(proprietaire, comptes);
      assert.equal((await lire(coupure, jetonDuLien(troisieme.lien))).statut, 403);
      assert.equal((await base.admin.query('SELECT empreinte_lien FROM coupure')).rows[0]?.empreinte_lien, null);

      // La vérification sous le rôle du serveur : un module qui ne lit pas la ligne (refusé en mode « roles », aucune
      // ligne en « repli ») fait échouer l'outil, qui ne rend alors aucun lien, et remet l'ancien (constat 3 de la revue).
      const adresse = { adressePublique: 'https://elenchos.exemple.invalid' };
      const quatrieme = jetonDuLien((await fabriquerLienDeCoupure(proprietaire, comptes, adresse)).lien);
      await assert.rejects(fabriquerLienDeCoupure(proprietaire, base.module('jeu'), adresse),
        (e) => e instanceof LienNonVerifie && e.ancienRemis
          && (mode === 'roles' ? (e.cause as { code?: string } | undefined)?.code === '42501' : e.cause instanceof Error));
      assert.equal((await lire(coupure, quatrieme)).statut, 200, 'l’ancien lien vaut encore');
      // Et un lien qui ne passe pas sa vérification (ici, retiré entre l'écriture et la vérification) : LienNonVerifie,
      // l'ancien remis.
      const pasLeBon = { query: async (q: string | { text: string }) => ((typeof q === 'string' ? q : q.text).startsWith('SELECT') ? { rows: [{ coupe_depuis: null, empreinte_lien: null }], rowCount: 1 } : { rows: [], rowCount: 1 }) } as unknown as pg.Pool;
      await assert.rejects(fabriquerLienDeCoupure(proprietaire, pasLeBon, adresse), (e) => e instanceof LienNonVerifie && e.ancienRemis);
      assert.equal((await lire(coupure, quatrieme)).statut, 200, 'l’ancien lien vaut encore');
      // La base lâche juste après le remplacement : l'outil ne peut pas remettre l'ancien, et le dit.
      let demandes = 0;
      const quiLache = { query: (...a: Parameters<pg.Pool['query']>) => {
        demandes += 1;
        return demandes <= 2 ? (proprietaire.query as (...x: unknown[]) => unknown)(...a) : Promise.reject(new Error('base muette'));
      } } as unknown as pg.Pool;
      await assert.rejects(fabriquerLienDeCoupure(quiLache, pasLeBon, adresse), (e) => e instanceof LienNonVerifie && !e.ancienRemis);
      assert.equal((await lire(coupure, quatrieme)).statut, 403, 'plus aucun lien que le porteur tient ne vaut');
      assert.equal(ECHEC_LIEN.plusAucunLien, 'L’outil n’a pas pu faire ce geste. Plus aucun lien ne vaut : refaites la ligne.');
      assert.equal(ECHEC_LIEN.rienNAChange, 'L’outil n’a pas pu faire ce geste. Rien n’a changé.');
      assert.equal(phraseDEchec(new LienNonVerifie('lecture')), ECHEC_LIEN.rienNAChange);
      assert.equal(phraseDEchec(new LienNonVerifie('echec', false)), ECHEC_LIEN.plusAucunLien);

      // « --retirer » qui échoue en chemin : il ne sait pas si le lien est retiré, et le dit (seconde revue, constat F).
      // La vérification échoue après le retrait : le lien est bien retiré.
      const cinquieme = jetonDuLien((await fabriquerLienDeCoupure(proprietaire, comptes, adresse)).lien);
      await assert.rejects(retirerLeLienDeCoupure(proprietaire, base.module('jeu')), (e) => e instanceof RetraitNonVerifie);
      assert.equal((await lire(coupure, cinquieme)).statut, 403, 'retiré quand même');
      // Le retrait lui-même échoue : le lien vaut encore.
      const sixieme = jetonDuLien((await fabriquerLienDeCoupure(proprietaire, comptes, adresse)).lien);
      const muette = { query: () => Promise.reject(new Error('base muette')) } as unknown as pg.Pool;
      await assert.rejects(retirerLeLienDeCoupure(muette, comptes), (e) => e instanceof RetraitNonVerifie && e.cause instanceof Error);
      assert.equal((await lire(coupure, sixieme)).statut, 200, 'pas retiré');
      // Dans les deux cas, la même phrase : « peut-être ».
      assert.equal(phraseDEchec(new RetraitNonVerifie('retrait')), ECHEC_LIEN.retraitIncertain);
      assert.equal(ECHEC_LIEN.retraitIncertain, 'L’outil n’a pas pu faire ce geste. Le lien est peut-être déjà retiré : vérifiez avec l’équipe.');
      assert.equal(phraseDEchec(new Error('autre')), 'L’outil n’a pas pu faire ce geste.');
    });
  });
}

// --- Le vrai démarrage -----------------------------------------------------------------------------------------------

async function portLibre(): Promise<number> {
  const s = http.createServer();
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  await new Promise<void>((r) => s.close(() => r()));
  return port;
}

type Lu = { evenement?: string; detail?: string; route?: string; statut?: number };

/** `node src/serveur/principal.ts`, en local, sur cette base, avec ces clés. Rendu quand il dit « pret ». */
async function lancer(urlBase: string, cles: Record<string, string>) {
  const port = await portLibre();
  const enfant = spawn(process.execPath, [join(JEU, 'src', 'serveur', 'principal.ts')], {
    cwd: JEU, stdio: ['ignore', 'pipe', 'pipe'],
    env: { PATH: process.env.PATH ?? '', DATABASE_URL: urlBase, PORT: String(port), ...cles },
  });
  let sortie = '';
  enfant.stdout.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  enfant.stderr.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  const debut = Date.now();
  while (!sortie.includes('"detail":"pret"') && enfant.exitCode === null && Date.now() - debut < 60_000) await new Promise((r) => setTimeout(r, 50));
  assert.ok(sortie.includes('"detail":"pret"'), sortie);
  const lignes = (): Lu[] => sortie.split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as Lu);
  const adresse = `http://localhost:${port}`;
  const demande = (methode: string, chemin: string, entetes: Record<string, string>, corps?: string) =>
    new Promise<{ statut: number; texte: string; entetes: http.IncomingHttpHeaders }>((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => resoudre({ statut: res.statusCode ?? 0, texte: Buffer.concat(morceaux).toString('utf8'), entetes: res.headers }));
      });
      req.on('error', rejeter);
      if (corps !== undefined) req.write(corps);
      req.end();
    });
  /** Attend qu'une ligne du journal arrive : le journal d'un serveur arrive par morceaux, et une ligne écrite juste
   *  après « pret » peut venir dans le morceau suivant (revue de code de la coupure, constat 5). */
  const attendre = async (vrai: (l: Lu[]) => boolean, quoi: string): Promise<void> => {
    const t0 = Date.now();
    while (!vrai(lignes()) && Date.now() - t0 < 10_000) await new Promise((r) => setTimeout(r, 20));
    assert.ok(vrai(lignes()), `${quoi} : ${sortie}`);
  };
  return {
    lignes, adresse, attendre,
    etat: () => demande('GET', '/api/etat', { origin: APP }),
    coupure: (jeton: string, action: string) =>
      demande('POST', '/coupure', { origin: adresse, 'content-type': 'application/json' }, JSON.stringify({ jeton, action })),
    async arreter() {
      if (enfant.exitCode !== null) return;
      const fini = new Promise((r) => enfant.once('exit', r));
      enfant.kill('SIGTERM');
      await fini;
    },
  };
}

describe('le vrai démarrage (principal.ts) : la coupure survit à un redémarrage ; deux serveurs ensemble se coupent tous les deux', () => {
  let racine: pg.Pool;
  let nom: string;
  let urlBase: string;
  const cle = () => randomBytes(32).toString('base64url');
  const cles = { SECRET_SESSION: cle(), CLE_REPONSES: cle(), CLE_IDENTITES: cle() };
  const serveurs: Awaited<ReturnType<typeof lancer>>[] = [];

  before(async () => {
    racine = creerPool(urlDeTest(), {}, { max: 1 });
    await racine.query(`DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${PROPRIETAIRE_DE_TEST}') THEN
        CREATE ROLE ${PROPRIETAIRE_DE_TEST} LOGIN CREATEROLE NOSUPERUSER NOBYPASSRLS;
      END IF; END $$`);
    nom = `coupure_${randomBytes(5).toString('hex')}`;
    await racine.query(`CREATE DATABASE ${nom} OWNER ${PROPRIETAIRE_DE_TEST}`);
    const u = new URL(urlDeTest());
    u.pathname = `/${nom}`;
    u.username = PROPRIETAIRE_DE_TEST;
    u.password = '';
    urlBase = u.toString();
  });
  after(async () => {
    for (const s of serveurs) await s.arreter();
    if (nom) await racine.query(`DROP DATABASE IF EXISTS ${nom} WITH (FORCE)`);
    await racine?.end();
  });

  test('coupé par le lien : le jeu reste coupé après un redémarrage, sans planificateur ; deux serveurs se coupent puis se rouvrent ensemble en moins de 10 secondes', async () => {
    const a = await lancer(urlBase, cles);
    serveurs.push(a);
    await a.attendre((l) => l.some((x) => x.detail === 'horloge en marche'), 'jeu ouvert : le planificateur démarre');
    assert.ok(!a.lignes().some((l) => l.evenement === 'coupure'), 'jeu ouvert : rien de la coupure au journal');
    const b = await lancer(urlBase, cles);
    serveurs.push(b);

    // Le lien, fabriqué par l'outil sur cette base (comme chez Scalingo).
    const proprietaire = creerPoolModule(urlBase, 'proprietaire', 'roles', { max: 1 });
    const comptes = creerPoolModule(urlBase, 'comptes', 'roles', { max: 1 });
    let jeton: string;
    try {
      jeton = jetonDuLien((await fabriquerLienDeCoupure(proprietaire, comptes, { adressePublique: a.adresse })).lien);
    } finally {
      await proprietaire.end();
      await comptes.end();
    }
    assert.equal((await a.etat()).statut, 200);
    assert.equal((await b.etat()).statut, 200);

    // Couper par A : A est coupé tout de suite ; B le voit à sa relecture, en moins de 10 secondes.
    const coupe = await a.coupure(jeton, 'couper');
    assert.equal(coupe.statut, 200, coupe.texte);
    assert.equal(JSON.parse(coupe.texte).etat, 'coupe');
    const t0 = Date.now();
    assert.equal((await a.etat()).statut, 503);
    while ((await b.etat()).statut !== 503 && Date.now() - t0 < 12_000) await new Promise((r) => setTimeout(r, 200));
    const delai = Date.now() - t0;
    assert.equal((await b.etat()).statut, 503, 'B est coupé');
    assert.ok(delai <= 10_500, `B coupé au bout de ${delai} ms`);
    for (const s of [a, b]) {
      assert.deepEqual(s.lignes().filter((l) => l.evenement === 'coupure').map((l) => l.detail), ['jeu coupe']);
      const r = await s.etat();
      assert.equal(r.entetes['access-control-allow-origin'], undefined);
      assert.equal(r.texte, 'Service indisponible.\n');
    }

    // Redémarrer A (une installation, un plantage) : il reste coupé, et son planificateur ne démarre pas.
    await a.arreter();
    const a2 = await lancer(urlBase, cles);
    serveurs.push(a2);
    // Le planificateur démarrerait juste après « pret », avant toute demande servie : une fois la ligne d'une demande
    // arrivée au journal, celle du planificateur serait arrivée avant elle.
    assert.equal((await a2.etat()).statut, 503);
    await a2.attendre((l) => l.some((x) => x.route === 'GET /api/etat' && x.statut === 503), 'la demande servie est au journal');
    const demarrage = a2.lignes();
    assert.ok(demarrage.some((l) => l.evenement === 'coupure' && l.detail === 'jeu coupe'), JSON.stringify(demarrage));
    assert.ok(!demarrage.some((l) => l.detail === 'horloge en marche'), 'coupé : pas de planificateur');
    assert.ok(demarrage.findIndex((l) => l.detail === 'jeu coupe') < demarrage.findIndex((l) => l.detail === 'pret'), 'l’état est lu avant d’écouter');
    // Les pages fixes, et la page de la coupure, restent servies.
    const page = await new Promise<number>((r) => http.get(`http://127.0.0.1:${new URL(a2.adresse).port}/coupure`, (res) => { res.resume(); r(res.statusCode ?? 0); }));
    assert.equal(page, 200);

    // Rouvrir par le nouveau A : B le voit en moins de 10 secondes ; les deux planificateurs repartent.
    const rouvert = await a2.coupure(jeton, 'rouvrir');
    assert.deepEqual([rouvert.statut, JSON.parse(rouvert.texte)], [200, { etat: 'ouvert' }]);
    assert.equal((await a2.etat()).statut, 200);
    const t1 = Date.now();
    while ((await b.etat()).statut !== 200 && Date.now() - t1 < 12_000) await new Promise((r) => setTimeout(r, 200));
    assert.equal((await b.etat()).statut, 200);
    assert.ok(Date.now() - t1 <= 10_500);
    for (const s of [a2, b]) {
      await s.attendre((l) => l.findLastIndex((x) => x.detail === 'horloge en marche') > l.findLastIndex((x) => x.detail === 'jeu rouvert'), 'le planificateur repart');
      const l = s.lignes();
      assert.deepEqual(l.filter((x) => x.evenement === 'coupure').map((x) => x.detail).slice(-1), ['jeu rouvert']);
      assert.ok(l.findLastIndex((x) => x.detail === 'horloge en marche') > l.findLastIndex((x) => x.detail === 'jeu rouvert'), 'le planificateur repart');
    }
    // Le journal ne porte jamais le jeton.
    for (const s of [a2, b]) assert.ok(!JSON.stringify(s.lignes()).includes(jeton));
  });
});

// --- 18h -------------------------------------------------------------------------------------------------------------

/** Un minuteur qui ne réveille jamais seul : seuls les tours lancés par `demarrer`, et ceux qu'on réveille à la main
 *  (`toutReveiller`), tournent. */
function minuteurEndormi(): Minuteur & { enCours(): number; toutReveiller(): void } {
  const attentes = new Set<{ suite: () => void }>();
  return {
    attendre(_ms, suite) {
      const a = { suite };
      attentes.add(a);
      return { annuler: () => { attentes.delete(a); } };
    },
    enCours: () => attentes.size,
    toutReveiller() {
      const maintenant = [...attentes];
      attentes.clear();
      for (const a of maintenant) a.suite();
    },
  };
}

describe('18h et la coupure : rien ne part tant que le jeu est coupé ; rouvert avant 18h30, le message est rattrapé', () => {
  let base: BaseDeTest;
  let jeton: string;
  let abonnements: number;
  before(async () => {
    base = await baseDeTest('roles');
    await peupler(base);
    // Plus d'appareils que d'envois en parallèle (8) : la file a une suite à ne pas envoyer pendant la coupure.
    // Chacun a une place, dans l'un de deux cercles de dix : le message du soir ne part qu'à qui a un cercle (lot 7).
    const proches = [randomUUID(), randomUUID()];
    for (const [k, id] of proches.entries()) {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [id, `Proches-${k}`]);
    }
    for (let i = 0; i < 20; i += 1) {
      const p = await nouveauJoueur(base, `Proche${i}`, `P${i}`);
      await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, $5, now())',
        [randomUUID(), proches[Math.floor(i / 10)], p.id, 'ABCDEFGHJK'[i % 10], i % 10 === 0]);
    }
    // Les appareils qui reçoivent le message : un par jeton, sans ceux des joueurs qui l'ont coupé (Inès, dans le monde
    // inventé).
    abonnements = Number((await base.admin.query<{ n: string }>(`SELECT count(DISTINCT a.jeton)::text AS n FROM abonnement a
      WHERE NOT EXISTS (SELECT 1 FROM message_coupe c WHERE c.joueur_id = a.joueur_id)`)).rows[0]?.n);
    assert.ok(abonnements > 16, String(abonnements));
    jeton = jetonDuLien((await fabriquerLienDeCoupure(base.module('proprietaire'), base.module('comptes'), { adressePublique: 'https://elenchos.exemple.invalid' })).lien);
  });
  after(async () => { await base?.fin(); });

  /** Le planificateur et la coupure, reliés comme dans principal.ts, avec un faux envoyeur vers Apple. */
  function monter(depart: Date, pendantLEnvoi?: () => Promise<void>, texteCeSoir?: (jour: string) => Promise<boolean>) {
    const lignes: string[] = [];
    const journal = creerJournal((t) => lignes.push(t));
    const horloge = horlogeReglable(depart);
    const envoyes: string[] = [];
    let premier = true;
    let porte: Promise<void> = Promise.resolve();
    const envoyeur: EnvoyeurApns = {
      async envoyer(appareil: string, _m: MessageApns): Promise<ResultatApns> {
        envoyes.push(appareil);
        // Le premier envoi coupe le jeu ; les autres envois déjà partis attendent que la coupure soit prise.
        if (premier && pendantLEnvoi) {
          premier = false;
          porte = pendantLEnvoi();
        }
        await porte;
        return { statut: 200, raison: null, retirer: false };
      },
      fermer() {},
    };
    const minuteur = minuteurEndormi();
    const planificateur = creerPlanificateur({ pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur, horloge, journal, minuteur,
      ...(texteCeSoir ? { texteCeSoir } : {}) });
    const coupure = creerCoupure({ pool: base.module('comptes'), journal, horloge, planificateur, minuteur: minuteurEndormi() });
    const lu = () => lignes.map((l) => JSON.parse(l) as { evenement?: string; detail?: string; nombre?: number });
    const attendre = async (vrai: () => boolean, quoi: string) => {
      const debut = Date.now();
      while (!vrai() && Date.now() - debut < 20_000) await new Promise((r) => setTimeout(r, 20));
      assert.ok(vrai(), `${quoi} : ${lignes.join('')}`);
    };
    return { horloge, envoyes, coupure, planificateur, minuteur, lu, attendre };
  }
  const envoisDuSoir = async (jour: string) => Number((await base.admin.query<{ n: string }>(
    "SELECT count(*)::text AS n FROM envoi WHERE jour = $1 AND sorte = 'soir'", [jour])).rows[0]?.n);

  test('coupé avant 18h : rien ne part à 18h ; rouvert à 18h10, le message part, une fois par appareil', async () => {
    const m = monter(instantParis(JOURS.lundi, 17, 59));
    await m.coupure.lire();
    m.coupure.demarrer();
    assert.equal(m.minuteur.enCours() <= 1, true);
    // Le porteur coupe à 17h59.
    assert.equal((await m.coupure.traiter({ jeton, action: 'couper' })).statut, 200);
    assert.equal(m.minuteur.enCours(), 0, 'coupé : plus aucun tour du planificateur n’attend');
    // 18h passe : chaque tour qui attendrait encore est réveillé (il n'y en a aucun).
    m.horloge.regler(new Date(instantParis(JOURS.lundi, 18, 0).getTime() + 5_000));
    m.minuteur.toutReveiller();
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(m.envoyes.length, 0);
    assert.equal(await envoisDuSoir(JOURS.lundi), 0);
    // Rouvert à 18h10 : le planificateur repart, comme après un redémarrage, et rattrape le message.
    m.horloge.regler(instantParis(JOURS.lundi, 18, 10));
    assert.equal((await m.coupure.traiter({ jeton, action: 'rouvrir' })).statut, 200);
    await m.attendre(() => m.lu().some((l) => l.detail === 'soir fini'), 'le message part');
    assert.equal(m.envoyes.length, abonnements);
    assert.equal(new Set(m.envoyes).size, abonnements, 'une fois par appareil');
    assert.equal(await envoisDuSoir(JOURS.lundi), abonnements);
    assert.deepEqual(m.lu().filter((l) => l.evenement === 'coupure' || l.detail === 'horloge en marche').map((l) => l.detail),
      ['horloge en marche', 'jeu coupe', 'jeu rouvert', 'horloge en marche']);
    m.coupure.arreter();
    m.planificateur.arreter();
  });

  test('coupé pendant l’envoi de 18h : la file s’arrête après les envois déjà partis ; rouvert à 18h20, le reste part, une fois par appareil', async () => {
    let m: ReturnType<typeof monter> | null = null;
    m = monter(instantParis(JEUDI, 18, 0), async () => { assert.equal((await m?.coupure.traiter({ jeton, action: 'couper' }))?.statut, 200); });
    await m.coupure.lire();
    m.coupure.demarrer(); // jeu ouvert : le planificateur démarre, et son premier tour envoie
    await m.attendre(() => (m?.lu() ?? []).some((l) => l.detail === 'soir fini'), 'la file s’arrête');
    const pendant = m.envoyes.length;
    assert.ok(pendant >= 1 && pendant <= 8, `${pendant} envois pendant la coupure : seulement ceux déjà partis`);
    assert.equal(m.coupure.estCoupe(), true);
    // Les verrous : ceux des envois partis, et ceux d'envois retenus (pris, mais coupés avant le départ) ; huit au plus,
    // un par ouvrier.
    const verrous = await envoisDuSoir(JEUDI);
    assert.ok(verrous >= pendant && verrous <= 8, `${verrous} verrous pour ${pendant} envois`);
    // Rouvert à 18h20 : le reste part, sans renvoyer aux premiers.
    m.horloge.regler(instantParis(JEUDI, 18, 20));
    assert.equal((await m.coupure.traiter({ jeton, action: 'rouvrir' })).statut, 200);
    await m.attendre(() => (m?.lu() ?? []).filter((l) => l.detail === 'soir fini').length === 2, 'le reste part');
    assert.equal(m.envoyes.length, abonnements);
    assert.equal(new Set(m.envoyes).size, abonnements, 'une fois par appareil');
    assert.equal(await envoisDuSoir(JEUDI), abonnements);
    m.coupure.arreter();
    m.planificateur.arreter();
  });

  test('coupé pendant la lecture du texte du soir : rien ne part, aucun verrou n’est pris ; rouvert à 18h05, le message part, une fois par appareil', async () => {
    let premiere = true;
    let m: ReturnType<typeof monter> | null = null;
    m = monter(instantParis(SAMEDI, 18, 0), undefined, async () => {
      // Le porteur coupe pendant que le tour de 18h00 lit « un texte s'ouvre-t-il ce soir ? ».
      if (premiere) {
        premiere = false;
        assert.equal((await m?.coupure.traiter({ jeton, action: 'couper' }))?.statut, 200);
      }
      return true;
    });
    await m.coupure.lire();
    m.coupure.demarrer();
    await m.attendre(() => m?.coupure.estCoupe() === true, 'le jeu est coupé');
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(m.envoyes.length, 0);
    assert.equal(await envoisDuSoir(SAMEDI), 0);
    m.horloge.regler(instantParis(SAMEDI, 18, 5));
    assert.equal((await m.coupure.traiter({ jeton, action: 'rouvrir' })).statut, 200);
    await m.attendre(() => (m?.lu() ?? []).some((l) => l.detail === 'soir fini'), 'le message part');
    assert.equal(m.envoyes.length, abonnements);
    assert.equal(new Set(m.envoyes).size, abonnements, 'une fois par appareil');
    assert.equal(await envoisDuSoir(SAMEDI), abonnements);
    m.coupure.arreter();
    m.planificateur.arreter();
  });

  test('coupé avant 18h et rouvert à 18h31 : le créneau est passé, rien ne part', async () => {
    const m = monter(instantParis(VENDREDI, 17, 59));
    await m.coupure.lire();
    m.coupure.demarrer();
    assert.equal((await m.coupure.traiter({ jeton, action: 'couper' })).statut, 200);
    m.horloge.regler(instantParis(VENDREDI, 18, 31));
    assert.equal((await m.coupure.traiter({ jeton, action: 'rouvrir' })).statut, 200);
    await m.attendre(() => m.lu().filter((l) => l.detail === 'horloge en marche').length === 2, 'le planificateur repart');
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(m.envoyes.length, 0);
    assert.equal(await envoisDuSoir(VENDREDI), 0);
    m.coupure.arreter();
    m.planificateur.arreter();
  });
});

// --- Les envois retenus, revus à la réouverture (lot 7) -------------------------------------------------------------

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`les envois retenus par une coupure, revus à la réouverture : rien pour qui ne recevrait plus le message, mode « ${mode} »`, () => {
    const RESPONSABLE = 'Prénom Testeur-R4';
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J = {} as Record<'Olga' | 'Bruno' | 'Carl', Joueur>;
    let famille = '';
    const webDe = new Map<string, { id: string; chemin: string }>(); // joueur → son navigateur abonné
    const jetonDe = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));

    /** Le premier temps d'un soir, pour un joueur, par Apple ou par le web : le planificateur prend le verrou de son
     *  envoi, puis la coupure tombe (`arreter`, ce que fait la coupure : coupure.ts) avant le départ ; l'envoi est
     *  retenu. `rouvrir` joue la réouverture (le tour que `demarrer` relance, attendu ici) et dit si l'envoi est parti
     *  vers lui. Rien de cette cible n'est parti avant la coupure. */
    const retenir = async (voie: 'apple' | 'web', cible: Joueur, jour: string) => {
      const partis: string[] = [];
      const pool = base.module('envoi');
      const verrouDeLaCible = voie === 'apple' ? cible.abonnement : webDe.get(cible.id)?.id;
      let p: ReturnType<typeof creerPlanificateur> | null = null;
      let coupe = false;
      const piege = new Proxy(pool, {
        get(t, k) {
          if (k === 'query') {
            return async (sql: string, v?: unknown[]) => {
              const r = await t.query(sql, v);
              if (!coupe && /^INSERT INTO envoi(_web)? \(/.test(sql) && v?.[1] === verrouDeLaCible) {
                coupe = true;
                p?.arreter();
              }
              return r;
            };
          }
          const x: unknown = Reflect.get(t, k);
          return typeof x === 'function' ? (x as (...a: unknown[]) => unknown).bind(t) : x;
        },
      });
      const horloge = horlogeReglable(instantParis(jour, 18, 0));
      const envoyeur: EnvoyeurApns = { async envoyer(appareil) { partis.push(appareil); return { statut: 200, raison: null, retirer: false }; }, fermer() {} };
      const navigateurs: EnvoyeurWeb = { async envoyer(ab) { partis.push(ab.jetonWeb); return { statut: 201, raison: null, retirer: false }; } };
      p = creerPlanificateur({
        pools: { envoi: piege, menage: base.module('menage') }, horloge, journal: creerJournal(() => {}), minuteur: minuteurEndormi(),
        envoyeur: voie === 'apple' ? envoyeur : null,
        web: voie === 'web' ? { envoyeur: navigateurs, adressePublique: s.config.adressePublique } : null,
      });
      await p.tic();
      await p.attendreLeWeb();
      const chemin = (voie === 'apple' ? cible.jeton : webDe.get(cible.id)?.chemin) as string;
      assert.equal(coupe, true, `${voie} : la coupure est tombée sur le verrou de la cible`);
      assert.ok(p.retenusEnMemoire() >= 1, `${voie} : un envoi au moins est retenu`);
      assert.ok(!partis.includes(chemin), `${voie} : rien n’est parti vers la cible avant la coupure`);
      const planificateur = p;
      return {
        async rouvrir(): Promise<boolean> {
          partis.length = 0;
          horloge.regler(instantParis(jour, 18, 5));
          await planificateur.tic();
          await planificateur.attendreLeWeb();
          return partis.includes(chemin);
        },
      };
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, instantParis(JOURS.lundi, 10, 0),
        { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST), RESPONSABLE });
      for (const nom of ['Olga', 'Bruno', 'Carl'] as const) J[nom] = await nouveauJoueur(base, `${nom}-R4`, nom[0] as string);
      famille = (await creerCercle(base, J.Carl, 'Famille-R4')).id;
      for (const nom of ['Olga', 'Bruno'] as const) {
        await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, now())',
          [famille, J[nom].id, J[nom].rond]);
      }
      for (const nom of ['Olga', 'Bruno', 'Carl'] as const) {
        const nav = fauxNavigateur(`R4${nom}`);
        const id = randomUUID();
        webDe.set(J[nom].id, { id, chemin: nav.chemin });
        await commeJoueur(base, J[nom].id, (c) => c.query(
          'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
          [id, J[nom].id, J[nom].sessionId, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      }
      // La nouvelle carte, celle que le serveur sert : l'accord de chacun n'est plus à jour (personne ne l'a encore vue).
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 2);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('les témoins : sans rien entre la coupure et la réouverture, l’envoi retenu part à la réouverture, par Apple et par le web', async () => {
      for (const voie of ['apple', 'web'] as const) {
        assert.equal(await (await retenir(voie, J.Olga, JOURS.lundi)).rouvrir(), true, voie);
      }
    });

    test('un envoi retenu, puis Bruno quitte son dernier cercle : rouvert, rien ne part vers lui, ni par Apple ni par le web', async () => {
      const apple = await retenir('apple', J.Bruno, JOURS.mercredi);
      const web = await retenir('web', J.Bruno, JOURS.mercredi);
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jetonDe(J.Bruno), corps: { cercle: famille, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      assert.equal(await apple.rouvrir(), false, 'Apple');
      assert.equal(await web.rouvrir(), false, 'web');
    });

    test('un envoi retenu, puis Olga voit la nouvelle carte sans l’accepter : rouvert, rien ne part vers elle, ni par Apple ni par le web', async () => {
      const apple = await retenir('apple', J.Olga, JOURS.mardi);
      const web = await retenir('web', J.Olga, JOURS.mardi);
      const r = await s.demande('POST', '/api/vu', { jeton: await jetonDe(J.Olga), corps: { objet: 'carte', cercle: null } });
      assert.deepEqual(r.json.donnees, { note: true }, r.texte);
      assert.equal(await apple.rouvrir(), false, 'Apple');
      assert.equal(await web.rouvrir(), false, 'web');
    });
  });
}

// --- Une base qui ne répond plus (revue de code de la coupure, constat 4) --------------------------------------------

describe('une base qui ne répond plus : chaque requête de la coupure abandonne au bout de 5 secondes, et la file passe à la suite', () => {
  let base: BaseDeTest;
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  test('la table tenue par une autre transaction : le geste échoue en 5 secondes, la relecture aussi, le dernier état tient ; libérée, tout repart', async () => {
    assert.equal(DELAI_REQUETE_COUPURE_MS, 5_000);
    const jeton = jetonDuLien((await fabriquerLienDeCoupure(base.module('proprietaire'), base.module('comptes'), { adressePublique: 'https://elenchos.exemple.invalid' })).lien);
    const c = creerCoupure({ pool: base.module('comptes'), journal: creerJournal(() => {}), horloge: horlogeReglable(new Date()), minuteur: minuteurEndormi() });
    await c.lire();
    const verrou = await base.admin.connect();
    await verrou.query('BEGIN');
    await verrou.query('LOCK TABLE coupure IN ACCESS EXCLUSIVE MODE');
    try {
      const t0 = Date.now();
      const geste = c.traiter({ jeton, action: 'couper' });
      const relecture = c.relire(); // en file derrière le geste
      await assert.rejects(geste);
      const duree = Date.now() - t0;
      assert.ok(duree >= 4_500 && duree < 9_000, `${duree} ms`);
      await relecture;
      assert.ok(Date.now() - t0 < 14_000, 'la relecture suit, sans rester bloquée');
      assert.equal(c.estCoupe(), false, 'le dernier état connu tient');
    } finally {
      await verrou.query('ROLLBACK');
      verrou.release();
    }
    assert.deepEqual((await c.traiter({ jeton, action: 'lire' })).corps, { etat: 'ouvert' });
  });

  test('la ligne tenue par une autre transaction : « couper » puis « rouvrir » échouent, la base les annule elle-même, et rien ne s’applique une fois la ligne libérée (seconde revue, constat C)', async () => {
    assert.equal(DELAI_ECRITURE_COUPURE_MS, 3_000);
    const jeton = jetonDuLien((await fabriquerLienDeCoupure(base.module('proprietaire'), base.module('comptes'), { adressePublique: 'https://elenchos.exemple.invalid' })).lien);
    const c = creerCoupure({ pool: base.module('comptes'), journal: creerJournal(() => {}), horloge: horlogeReglable(new Date()), minuteur: minuteurEndormi() });
    await c.lire();
    const coupeEnBase = async () => (await base.admin.query<{ coupe: boolean }>('SELECT coupe_depuis IS NOT NULL AS coupe FROM coupure')).rows[0]?.coupe;
    for (const [action, avant] of [['couper', false], ['rouvrir', true]] as const) {
      if (avant) assert.equal((await c.traiter({ jeton, action: 'couper' })).statut, 200);
      const verrou = await base.admin.connect();
      await verrou.query('BEGIN');
      await verrou.query('SELECT 1 FROM coupure FOR UPDATE'); // la ligne tenue : la lecture passe, l'écriture attend
      try {
        const t0 = Date.now();
        await assert.rejects(c.traiter({ jeton, action }), (e: unknown) => (e as { code?: string }).code === '57014');
        const duree = Date.now() - t0;
        assert.ok(duree >= 2_500 && duree < 4_500, `${action} : ${duree} ms, avant le délai du client`);
        assert.equal(await coupeEnBase(), avant);
      } finally {
        await verrou.query('ROLLBACK');
        verrou.release();
      }
      await new Promise((r) => setTimeout(r, 500));
      assert.equal(await coupeEnBase(), avant, `${action} : rien ne s’applique après l’échec`);
      await c.relire();
      assert.equal(c.estCoupe(), avant);
    }
    assert.equal((await c.traiter({ jeton, action: 'rouvrir' })).statut, 200);
  });
});

// --- Le message d'arrivée (revue de code de l'intégration 1, constat 4) ----------------------------------------------

describe('le message d’arrivée : la coupure revue avant chaque appareil, et juste avant chaque envoi', () => {
  const APPAREILS = 3;
  const vapid = tirerClesVapid();
  let base: BaseDeTest;
  let jeton: string;
  let invitant: string;
  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base); // la carte de consentement, que l'accord de l'invitant nomme
    jeton = jetonDuLien((await fabriquerLienDeCoupure(base.module('proprietaire'), base.module('comptes'), { adressePublique: 'https://elenchos.exemple.invalid' })).lien);
    // L'invitant : trois iPhone et trois navigateurs, chacun sous sa session (le premier iPhone vient de `nouveauJoueur`).
    const j = await nouveauJoueur(base, 'Invitant-K4Q2', 'I');
    invitant = j.id;
    const hex = (x: string) => createHash('sha256').update(x).digest('hex');
    for (let i = 0; i < APPAREILS; i += 1) {
      const session = randomUUID();
      await base.admin.query("INSERT INTO session (id, empreinte, joueur_id, expire_le) VALUES ($1, $2, $3, now() + interval '30 days')",
        [session, hex(`session-k4-${i}`), invitant]);
      if (i > 0) await base.admin.query('INSERT INTO abonnement (id, joueur_id, session_id, jeton) VALUES ($1, $2, $3, $4)', [randomUUID(), invitant, session, hex(`iphone-k4-${i}`)]);
      await base.admin.query('INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
        [randomUUID(), invitant, session, `/envoi/navigateur-k4-${i}-abcdefgh`, `B${'A'.repeat(86)}`, 'A'.repeat(22)]);
    }
  });
  after(async () => { await base?.fin(); });

  type Sorte = 'apple' | 'web';
  /** Le module des cercles relié à la coupure comme dans principal.ts (`estCoupe`), avec un faux envoyeur par file (`files`).
   *  `couper` : le porteur coupe pendant le premier envoi remis (`envoi`), ou pendant l'écriture de la première ligne
   *  d'envoi (`ecriture`, la deuxième demande de la file à la base, après la lecture des abonnements). Le module de l'envoi
   *  compte ses demandes à la base. */
  async function monter(files: Sorte[], couper: 'envoi' | 'ecriture' | null) {
    // Chaque test part d'un jeu ouvert, même si le précédent a échoué jeu coupé.
    await base.admin.query('UPDATE coupure SET coupe_depuis = NULL');
    const coupure = creerCoupure({ pool: base.module('comptes'), journal: creerJournal(() => {}), horloge: horlogeReglable(new Date()), minuteur: minuteurEndormi() });
    await coupure.lire();
    const couperLeJeu = async () => { assert.equal((await coupure.traiter({ jeton, action: 'couper' })).statut, 200); };
    const partis = { apple: [] as string[], web: [] as string[] };
    let demandes = 0;
    const envoi = base.module('envoi');
    const pool = {
      connect: async () => {
        demandes += 1;
        if (couper === 'ecriture' && demandes === 2) await couperLeJeu();
        return envoi.connect();
      },
    } as unknown as pg.Pool;
    let premier = true;
    let porte: Promise<void> = Promise.resolve();
    const remis = async () => {
      if (premier && couper === 'envoi') { premier = false; porte = couperLeJeu(); }
      await porte;
    };
    const apple: EnvoyeurApns = {
      async envoyer(appareil: string): Promise<ResultatApns> { partis.apple.push(appareil); await remis(); return { statut: 200, raison: null, retirer: false }; },
      fermer() {},
    };
    const web: EnvoyeurWeb = {
      async envoyer(a): Promise<ResultatWeb> { partis.web.push(a.jetonWeb); await remis(); return { statut: 201, raison: null, retirer: false }; },
    };
    const config = lireConfig(envDeTest({ VOIE_WEB: 'oui', VAPID_CLE_PUBLIQUE: vapid.publique, VAPID_CLE_PRIVEE: vapid.privee }));
    const cercles = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: pool }, config, verificateur: null, journal: creerJournal(() => {}),
      envoyeur: files.includes('apple') ? apple : null, ...(files.includes('web') ? { envoyeurWeb: web } : {}), gardeDesBadges: null, estCoupe: () => coupure.estCoupe(),
    });
    return { coupure, cercles, partis, demandes: () => demandes };
  }
  /** Les lignes d'envoi des arrivées, par file : combien, et combien ont la réponse d'Apple ou du service. */
  const lignes = async (sorte: Sorte) => {
    const table = sorte === 'apple' ? 'envoi' : 'envoi_web';
    const r = (await base.admin.query<{ n: number; repondues: number }>(
      `SELECT count(*)::int AS n, count(reponse_code)::int AS repondues FROM ${table} WHERE sorte = 'arrivee'`)).rows[0];
    return { n: r?.n ?? 0, repondues: r?.repondues ?? 0 };
  };
  const annonce = () => ({ invitant, texte: 'Arrivant-K4Q2 a relevé ton défi.' });

  test('jeu ouvert : le message part vers chaque iPhone et chaque navigateur, comme avant (règle 0)', async () => {
    const m = await monter(['apple', 'web'], null);
    const avant = { apple: await lignes('apple'), web: await lignes('web') };
    await m.cercles.arrivee.envoyer(annonce(), new Date());
    assert.deepEqual([m.partis.apple.length, m.partis.web.length], [APPAREILS, APPAREILS]);
    for (const sorte of ['apple', 'web'] as const) {
      assert.deepEqual(await lignes(sorte), { n: avant[sorte].n + APPAREILS, repondues: avant[sorte].repondues + APPAREILS }, sorte);
    }
  });

  test('jeu coupé avant : rien ne part, rien ne s’écrit, et les abonnements ne sont même pas lus', async () => {
    const m = await monter(['apple', 'web'], null);
    assert.equal((await m.coupure.traiter({ jeton, action: 'couper' })).statut, 200);
    const avant = [await lignes('apple'), await lignes('web')];
    await m.cercles.arrivee.envoyer(annonce(), new Date());
    assert.deepEqual([m.partis.apple.length, m.partis.web.length], [0, 0]);
    assert.deepEqual([await lignes('apple'), await lignes('web')], avant);
    assert.equal(m.demandes(), 0, 'aucune demande à la base');
  });

  for (const sorte of ['apple', 'web'] as const) {
    test(`coupé pendant le premier envoi (${sorte}) : il va au bout, sa réponse notée ; aucun autre appareil ne reçoit le message, aucune ligne de plus`, async () => {
      const m = await monter([sorte], 'envoi');
      const avant = await lignes(sorte);
      await m.cercles.arrivee.envoyer(annonce(), new Date());
      assert.equal(m.coupure.estCoupe(), true);
      assert.equal(m.partis[sorte].length, 1, 'seul l’envoi déjà remis');
      assert.deepEqual(await lignes(sorte), { n: avant.n + 1, repondues: avant.repondues + 1 });
    });

    test(`coupé pendant l’écriture de la première ligne d’envoi (${sorte}) : rien ne part ; la ligne reste sans réponse`, async () => {
      const m = await monter([sorte], 'ecriture');
      const avant = await lignes(sorte);
      await m.cercles.arrivee.envoyer(annonce(), new Date());
      assert.equal(m.coupure.estCoupe(), true);
      assert.equal(m.partis[sorte].length, 0, 'rien ne part après la coupure');
      assert.deepEqual(await lignes(sorte), { n: avant.n + 1, repondues: avant.repondues });
    });
  }
});
