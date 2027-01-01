// Ce qui attend chaque joueur à 18h (travail 2-8 ; src/serveur/attente.ts, planificateur.ts ; E1, D-043, CONTRAT.md,
// 2.13) et trois corrections de Game design qui touchent la journée (docs/etape-6/rapports/etape2-lectures-gd.md, points
// 3, 4 et 5), sur une base d'essai, un lot inventé (jamais le vrai lot) et le vrai serveur HTTP (toutes les routes) :
// - point 3 : une réponse en retard, à 18h04, rejuge les manches déjà ouvertes sur son texte dans les cercles de son
//   auteur, validée ou non : un faux devient un jumeau (D-024), jamais l'inverse ; les comptes de la semaine et du texte
//   suivent ; un autre cercle n'est pas touché ; la révélation de 18h montre le jumeau ;
// - point 4 et 2-8 : une seule règle pour le compte à rebours, le message de 18h et `rien_a_reveler` : chaque forme de
//   E1, en semaine et le dimanche (les titres seuls donnent « Révélation dans … ») ; un joueur qui ouvre Deviner à 17h
//   change ce qui l'attend ; un message par soir et par abonnement ; la liste fermée des textes (P-05) ;
// - point 5 : Le Fidèle à l'entrée dans un cercle : créer un cercle, ou y entrer comme le fera Rejoindre (2-3), après
//   avoir répondu au texte encore ouvert ; pas deux fois ; rien sans réponse ; rien après 18h.
// Prénoms inventés ; les pseudos portent une marque (« -R4 », « -S4 »…) pour le traceur.

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import { MESSAGES_18H, MESSAGES_18H_SANS_TEXTE, type EtapeRevelation, type FichierTextes, type MessageApns, type Revelation } from '../../src/contrat.ts';
import type { EnvoyeurApns, ResultatApns } from '../../src/serveur/apns.ts';
import { ceQuiAttend, ceSoir, creerCeQuiAttend, seRevele, veilleDe18h } from '../../src/serveur/attente.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerPlanificateur, texteDuMessage18hSansTexte, type Attente } from '../../src/serveur/planificateur.ts';
import { insererPlace } from '../../src/serveur/routes/cercles.ts';
import { compterLaReponseDejaDonnee } from '../../src/serveur/routes/repondre.ts';
import { tirageDuServeur } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// Le calendrier : le texte de rang k est celui du jour de jeu P + k (T04 le lundi 9 novembre 2026, T10 le dimanche 15).
// En novembre, Paris est à UTC+1.
const P = '2026-11-08';
const LUNDI = '2026-11-09';
const MARDI = '2026-11-10';
const MERCREDI = '2026-11-11';
const DIMANCHE = '2026-11-15';
const SEMAINE = DIMANCHE;
const TEXTE = { lundi: 'T04', mercredi: 'T06', samedi: 'T09', dimanche: 'T10' } as const;
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);

const NOMS = ['Marie', 'Hugo', 'Ines', 'Paul', 'Zoe', 'Yann', 'Xavier', 'Thomas', 'Lea', 'Noe', 'Uma', 'Vic', 'Rose'] as const;
type Nom = (typeof NOMS)[number];
const MARQUE: Record<Nom, string> = {
  Marie: 'R4', Hugo: 'R4', Ines: 'R4', Paul: 'R4', Zoe: 'Z4', Yann: 'Z4', Xavier: 'Z4', Thomas: 'S4', Lea: 'S4', Noe: 'S4', Uma: 'D4',
  Vic: 'D4', Rose: 'F4',
};

type Envoye = { jeton: string; corps: string };
function fauxEnvoyeur() {
  const envoyes: Envoye[] = [];
  const e: EnvoyeurApns = {
    async envoyer(jeton: string, message: MessageApns): Promise<ResultatApns> {
      envoyes.push({ jeton, corps: message.aps.alert.body });
      return { statut: 200, raison: null, retirer: false };
    },
    fermer() {},
  };
  return { e, envoyes };
}

describe('ce qui attend à 18h (2-8) ; la réponse en retard, le compte à rebours et Le Fidèle (corrections de Game design)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J = {} as Record<Nom, Joueur>;
  const jetons = new Map<string, string>();
  const membres = new Map<string, string>(); // `${cercle}:${nom}` → membre
  const C = {
    famille: { id: randomUUID(), nom: 'Famille R4', noms: ['Marie', 'Hugo', 'Ines', 'Paul'] as Nom[] },
    autre: { id: randomUUID(), nom: 'Autre Z4', noms: ['Zoe', 'Yann', 'Xavier'] as Nom[] },
    dimanche: { id: randomUUID(), nom: 'Dimanche S4', noms: ['Thomas', 'Lea', 'Noe'] as Nom[] },
    duo: { id: randomUUID(), nom: 'Duo D4', noms: ['Uma', 'Vic'] as Nom[] },
    club: { id: randomUUID(), nom: 'Club F4', noms: ['Rose'] as Nom[] },
  };

  const sessionDe = async (nom: Nom): Promise<string> => {
    const deja = jetons.get(nom);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, J[nom].id, new Date('2027-03-01T00:00:00Z')));
    jetons.set(nom, jeton);
    return jeton;
  };
  const appel = async (nom: Nom, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { jeton: await sessionDe(nom), ...(corps === undefined ? {} : { corps }) });
  const ok = async (nom: Nom, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    const r = await appel(nom, methode, chemin, corps);
    assert.equal(r.statut, 200, `${nom} ${chemin} : ${r.texte}`);
    return r.json.donnees;
  };
  const membre = (cercle: { id: string }, nom: Nom) => membres.get(`${cercle.id}:${nom}`) as string;
  const nomDuJoueur = (id: string): Nom => NOMS.find((n) => J[n].id === id) as Nom;
  const hasard = () => tirageDuServeur(s.config.secretSession);

  /** Une réponse au texte d'un jour, écrite d'avance (avant sa fermeture), comme Répondre l'aurait écrite. */
  const reponse = (nom: Nom, texte: string, position: 1 | 2 | 3 | 4 | 5, raison: 0 | 1 | 2 | 3 | 4) => base.admin.query(
    'INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id) VALUES ($1, $2, $3, $4, false, $5)',
    [J[nom].id, texte, 'jour', chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, { position, raison }), J[nom].consentement]);
  /** Répondre par l'écran : l'écran Répondre ouvert, puis la réponse. */
  const repondre = async (nom: Nom, texte: string, position: number, raison: number | 'aucune') => {
    await ok(nom, 'POST', '/api/repondre/ouvrir', { texte });
    return ok(nom, 'POST', '/api/repondre', { texte, position, raison });
  };
  /** Les cartes de la manche d'un joueur, ce jour de jeu, avec l'auteur de chacune et son verdict écrit. */
  const cartesDe = async (nom: Nom, jour: string) => (await base.admin.query<{ id: string; auteur: string; visage: string | null; verdict: string | null }>(
    `SELECT k.id, a.joueur_id AS auteur, v.joueur_id AS visage, k.verdict FROM carte k JOIN manche m ON m.id = k.manche_id
       JOIN membre d ON d.id = m.devineur_membre_id JOIN membre a ON a.id = k.auteur_membre_id LEFT JOIN membre v ON v.id = k.visage_membre_id
      WHERE d.joueur_id = $1 AND m.jour = $2 ORDER BY k.ordre`, [J[nom].id, jour])).rows
    .map((k) => ({ id: k.id, auteur: nomDuJoueur(k.auteur), visage: k.visage === null ? null : nomDuJoueur(k.visage), verdict: k.verdict }));
  /** Deviner par l'écran : ouvrir la manche, poser des visages sur les cartes de ces auteurs, valider ou non. */
  async function deviner(nom: Nom, cercle: { id: string }, jour: string, poses: Partial<Record<Nom, Nom>>, valider: boolean): Promise<void> {
    await ok(nom, 'POST', '/api/deviner/ouvrir', { cercle: cercle.id });
    const cartes = await cartesDe(nom, jour);
    for (const [auteur, visage] of Object.entries(poses) as [Nom, Nom][]) {
      const k = cartes.find((x) => x.auteur === auteur);
      assert.ok(k, `${nom} a une carte de ${auteur} (${JSON.stringify(cartes)})`);
      await ok(nom, 'POST', '/api/deviner/poser', { carte: k.id, visage: membre(cercle, visage) });
    }
    if (valider) await ok(nom, 'POST', '/api/deviner/valider', { cercle: cercle.id });
  }
  /** Les comptes de la semaine, par cercle et par membre (le nom). */
  const comptes = async () => {
    const l = (await base.admin.query<{ cercle: string; joueur: string } & Record<string, number>>(
      `SELECT cs.cercle_id AS cercle, m.joueur_id AS joueur, cs.points, cs.raisons_trouvees, cs.tentatives_subies, cs.erreurs_subies,
              cs.jours_avec_cartes, cs.erreurs_faites, cs.passes_faites, cs.textes_repondus
         FROM compte_semaine cs JOIN membre m ON m.id = cs.membre_id WHERE cs.semaine = $1`, [SEMAINE])).rows;
    return new Map(l.map(({ cercle, joueur, ...x }) => [`${cercle}:${nomDuJoueur(joueur)}`, x as Record<string, number>]));
  };
  const texteCercle = async (cercle: { id: string }, texte: string) => ({
    ...(await base.admin.query('SELECT attributions, fausses FROM compte_texte_cercle WHERE cercle_id = $1 AND texte_id = $2', [cercle.id, texte])).rows[0],
  });
  /** Ce qui attend un joueur, lu comme le planificateur le lit à 18h (en lecture seule, au nom du joueur). */
  const attenteDe = (nom: Nom, jour: string): Promise<Attente> => creerCeQuiAttend({ garde: null, pool: base.module('jeu'), hasard })(J[nom].id, jour);
  /** Le planificateur, avec la vraie lecture de ce qui attend (principal.ts la branche de même). */
  const planificateur = (e: EnvoyeurApns) => creerPlanificateur({
    pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: e, horloge: s.horloge, journal: creerJournal(() => {}),
    ceQuiAttend: creerCeQuiAttend({ garde: null, pool: base.module('jeu'), hasard }),
  });
  const texteAttendu = (a: Attente): string => MESSAGES_18H[(a.avaitDesCartes ? 0 : a.avaitReponduAuTexteRevele ? 1 : 2) + (a.titresCeSoir ? 3 : 0)] as string;

  /** Une seule règle : ce qui attendait à 17:59:59 dit exactement ce que la révélation montre à 18h (E1). */
  async function memeRegle(jour: string, noms: readonly Nom[]): Promise<Map<Nom, Attente>> {
    const attentes = new Map<Nom, Attente>();
    for (const nom of noms) attentes.set(nom, await attenteDe(nom, jour));
    s.horloge.regler(A_PARIS(jour, 18, 0, 5));
    for (const nom of noms) {
      const a = attentes.get(nom) as Attente;
      const r = await appel(nom, 'GET', '/api/revelation');
      // La question de la carte du soir (lot A, 24 décembre 2026) suit la même règle : null exactement quand rien ne se
      // révèle ; sinon ce qui vient en premier à 18h, dans l'ordre du message (des cartes, le vote, les titres).
      assert.equal(ceSoir(a) === null, !seRevele(a), `${nom} : la question et le compte à rebours`);
      if (!seRevele(a)) {
        assert.deepEqual([r.statut, r.json.erreur], [409, 'rien_a_reveler'], `${nom} : rien n'attendait, rien à révéler`);
        continue;
      }
      assert.equal(r.statut, 200, `${nom} : quelque chose attendait (${JSON.stringify(a)}), la révélation est là : ${r.texte}`);
      const types = new Set((r.json.donnees as Revelation).etapes.map((e: EtapeRevelation) => e.type));
      assert.equal(types.has('attribution'), a.avaitDesCartes, `${nom} : les cartes`);
      assert.equal(types.has('vote'), a.avaitDesCartes || a.avaitReponduAuTexteRevele, `${nom} : le vote`);
      assert.equal(types.has('titre') || types.has('surprise_semaine'), a.titresCeSoir, `${nom} : les titres`);
      const premier = types.has('attribution') ? 'cartes' : types.has('vote') ? 'vote' : 'titres';
      assert.equal(ceSoir(a), premier, `${nom} : la question de la carte du soir`);
    }
    return attentes;
  }

  before(async () => {
    base = await baseDeTest('roles');
    const lot: FichierTextes = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-11-01T08:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['a'.repeat(64)]);
    for (const nom of NOMS) J[nom] = await nouveauJoueur(base, `${nom}-${MARQUE[nom]}`, nom.charAt(0));
    let t = Date.UTC(2026, 10, 1, 9, 0, 0);
    for (const k of Object.values(C)) {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [k.id, k.nom]);
      for (const [i, nom] of k.noms.entries()) {
        t += 1000;
        const m = randomUUID();
        await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, $5, $6)',
          [m, k.id, J[nom].id, J[nom].rond, i === 0, new Date(t)]);
        membres.set(`${k.id}:${nom}`, m);
      }
    }
    // Les réponses au texte du lundi (T04), données avant 18h. Inès, elle, n'a pas encore répondu.
    await reponse('Hugo', TEXTE.lundi, 2, 3); // Défavorable · R3
    await reponse('Paul', TEXTE.lundi, 4, 1);
    await reponse('Marie', TEXTE.lundi, 3, 2);
    await reponse('Zoe', TEXTE.lundi, 4, 2);
    await reponse('Yann', TEXTE.lundi, 3, 1);
    s = await serveurDeTest(base, A_PARIS(LUNDI, 9), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // ----------------------------------------------------------------------------------------------------------------

  test('point 3 · la réponse en retard d’Inès (18h04) fait d’un faux un jumeau, manche validée ou non ; les comptes suivent ; Autre n’est pas touché', async () => {
    // Lundi 17h50 : Inès ouvre l'écran Répondre du texte du lundi, sans répondre (règle 6).
    s.horloge.regler(A_PARIS(LUNDI, 17, 50));
    await ok('Ines', 'POST', '/api/repondre/ouvrir', { texte: TEXTE.lundi });
    // 18h02 : la journée de jeu du mardi commence. Marie pose Inès sur la carte d'Hugo (faux : Inès n'a pas répondu),
    // Paul sur celle de Paul, et valide ; Paul pose Inès sur la carte d'Hugo, sans valider ; Hugo pose Inès sur celle de
    // Marie (qui n'a pas répondu comme Inès) ; dans Autre, Xavier pose Zoé sur la carte de Yann.
    s.horloge.regler(A_PARIS(LUNDI, 18, 2));
    await deviner('Marie', C.famille, MARDI, { Hugo: 'Ines', Paul: 'Paul' }, true);
    s.horloge.regler(A_PARIS(LUNDI, 18, 2, 30));
    await deviner('Paul', C.famille, MARDI, { Hugo: 'Ines' }, false);
    await deviner('Hugo', C.famille, MARDI, { Marie: 'Ines' }, false);
    await deviner('Xavier', C.autre, MARDI, { Yann: 'Zoe' }, false);
    const verdicts = async () => Object.fromEntries(await Promise.all((['Marie', 'Paul', 'Hugo', 'Xavier'] as Nom[]).map(async (n) =>
      [n, Object.fromEntries((await cartesDe(n, MARDI)).map((k) => [k.auteur, k.verdict]))])));
    assert.deepEqual(await verdicts(), {
      Marie: { Hugo: 'faux', Paul: 'juste' }, Paul: { Hugo: 'faux', Marie: 'passe' }, Hugo: { Marie: 'faux', Paul: 'passe' },
      Xavier: { Yann: 'faux', Zoe: 'passe' },
    });
    const avant = await comptes();
    const texteAvant = await texteCercle(C.famille, TEXTE.lundi);
    const autreAvant = await texteCercle(C.autre, TEXTE.lundi);

    // 18h04 : la réponse en retard d'Inès, « Défavorable · R3 », comme Hugo. Acceptée (l'écran s'était ouvert avant 18h).
    s.horloge.regler(A_PARIS(LUNDI, 18, 4));
    const r = await appel('Ines', 'POST', '/api/repondre', { texte: TEXTE.lundi, position: 2, raison: 3 });
    assert.equal(r.statut, 200, r.texte);
    assert.notEqual(r.json.donnees.enRetard, null);
    // Rien de ce qui est rejugé ne revient à Inès (la liste fermée de ReponseFaite, 2-6) : ni verdict, ni carte d'un autre.
    assert.ok(!/jumeau|faux|verdict/.test(r.texte), r.texte);

    // La manche validée de Marie et celle, ouverte, de Paul sont rejugées ; celle d'Hugo ne change pas (jamais l'inverse) ;
    // Autre, où Inès n'est pas, non plus.
    assert.deepEqual(await verdicts(), {
      Marie: { Hugo: 'jumeau', Paul: 'juste' }, Paul: { Hugo: 'jumeau', Marie: 'passe' }, Hugo: { Marie: 'faux', Paul: 'passe' },
      Xavier: { Yann: 'faux', Zoe: 'passe' },
    });
    const apres = await comptes();
    const ecart = (cle: string, champ: string) => (apres.get(cle)?.[champ] ?? 0) - (avant.get(cle)?.[champ] ?? 0);
    const f = C.famille.id;
    assert.deepEqual([ecart(`${f}:Marie`, 'points'), ecart(`${f}:Marie`, 'erreurs_faites')], [1, -1], 'Marie : un point de plus, une erreur de moins');
    assert.deepEqual([ecart(`${f}:Paul`, 'points'), ecart(`${f}:Paul`, 'erreurs_faites')], [1, -1], 'Paul de même');
    assert.deepEqual([ecart(`${f}:Hugo`, 'erreurs_subies'), ecart(`${f}:Hugo`, 'tentatives_subies')], [-2, 0], 'Hugo n’a plus été pris pour un autre');
    assert.deepEqual([ecart(`${f}:Hugo`, 'points'), ecart(`${f}:Marie`, 'erreurs_subies')], [0, 0], 'la carte de Marie posée sur Inès reste fausse');
    assert.equal(ecart(`${f}:Ines`, 'textes_repondus'), 1, 'Le Fidèle : sa réponse en retard compte (règle 6, 2-6)');
    for (const [cle, x] of apres) {
      if (cle.startsWith(f)) continue;
      assert.deepEqual(x, avant.get(cle), `${cle} : un autre cercle n’est pas touché`);
    }
    const texteApres = await texteCercle(C.famille, TEXTE.lundi);
    assert.deepEqual([texteApres.attributions - texteAvant.attributions, texteApres.fausses - texteAvant.fausses], [0, -2]);
    assert.deepEqual(await texteCercle(C.autre, TEXTE.lundi), autreAvant);

    // Les comptes disent ce que disent les verdicts écrits : un point par juste ou jumeau, une erreur par faux, une passe
    // par carte vide (tel qu'à 18h, une fois connues toutes les réponses, retard compris).
    const parManche = (await base.admin.query<{ devineur: string; cercle: string; justes: number; faux: number; passes: number }>(
      `SELECT d.joueur_id AS devineur, m.cercle_id AS cercle,
              count(*) FILTER (WHERE k.verdict IN ('juste', 'juste_et_raison', 'jumeau', 'jumeau_et_raison'))::int AS justes,
              count(*) FILTER (WHERE k.verdict = 'faux')::int AS faux, count(*) FILTER (WHERE k.verdict = 'passe' AND NOT k.videe_par_depart)::int AS passes
         FROM carte k JOIN manche m ON m.id = k.manche_id JOIN membre d ON d.id = m.devineur_membre_id GROUP BY 1, 2`)).rows;
    assert.equal(parManche.length, 4);
    for (const x of parManche) {
      const c = apres.get(`${x.cercle}:${nomDuJoueur(x.devineur)}`) as Record<string, number>;
      assert.deepEqual([c.points, c.erreurs_faites, c.passes_faites], [x.justes, x.faux, x.passes], nomDuJoueur(x.devineur));
    }

    // Un geste après le rejugement part des verdicts rejugés : Paul pose Hugo sur la carte de Marie (faux), puis valide.
    await deviner('Paul', C.famille, MARDI, { Marie: 'Hugo' }, true);
    assert.deepEqual(Object.fromEntries((await cartesDe('Paul', MARDI)).map((k) => [k.auteur, k.verdict])), { Hugo: 'jumeau', Marie: 'faux' });
    const paul = (await comptes()).get(`${f}:Paul`) as Record<string, number>;
    assert.deepEqual([paul.points, paul.erreurs_faites, paul.passes_faites], [1, 1, 0]);
  });

  test('point 3 · à 18h le mardi, la révélation de Marie dit le jumeau : « C’était Hugo », et Inès sur la carte', async () => {
    s.horloge.regler(A_PARIS(MARDI, 18, 0, 1));
    const r = (await ok('Marie', 'GET', '/api/revelation')) as Revelation;
    const hugo = r.etapes.find((e) => e.type === 'attribution' && e.carte.auteur.pseudo === J.Hugo.pseudo);
    assert.ok(hugo && hugo.type === 'attribution', JSON.stringify(r.etapes));
    assert.equal(hugo.carte.verdict, 'jumeau');
    assert.ok(hugo.carte.pari !== null && hugo.carte.pari !== 'parti' && hugo.carte.pari.visage.pseudo === J.Ines.pseudo);
  });

  test('2-8 · le mardi à 18h : la forme de E1 de chacun (cartes, vote, question), lue à 17:59:59 ; la révélation dit la même chose', async () => {
    const tous = [...NOMS];
    const attentes = await memeRegle(MARDI, tous);
    const formes = Object.fromEntries([...attentes].map(([n, a]) => [n, texteAttendu(a)]));
    const [cartes, vote, question] = MESSAGES_18H;
    assert.deepEqual(formes, {
      Marie: cartes, Paul: cartes, Hugo: cartes, Xavier: cartes, // une manche avec des cartes
      Ines: vote, Zoe: vote, Yann: vote, // une réponse au texte du lundi, retard compris, sans cartes
      Thomas: question, Lea: question, Noe: question, Uma: question, Vic: question, Rose: question,
    });
    // Le planificateur, à 18h00 : un message par abonnement, le texte de ce qui attendait ; jamais deux fois.
    const { e, envoyes } = fauxEnvoyeur();
    s.horloge.regler(A_PARIS(MARDI, 18, 0));
    await planificateur(e).tic();
    s.horloge.regler(A_PARIS(MARDI, 18, 0, 20));
    await planificateur(e).tic();
    assert.equal(envoyes.length, NOMS.length, 'un message par soir et par abonnement');
    for (const nom of NOMS) {
      assert.deepEqual(envoyes.filter((x) => x.jeton === J[nom].jeton).map((x) => x.corps), [formes[nom]], nom);
    }
    for (const x of envoyes) assert.ok((MESSAGES_18H as readonly string[]).includes(x.corps), 'liste fermée (P-05)');
  });

  test('D-198 · le même mardi, s’il était sans texte : le texte de ce qui se révèle ; rien, et aucun verrou, pour qui n’a rien à révéler', async () => {
    const lire = creerCeQuiAttend({ garde: null, pool: base.module('jeu'), hasard });
    const formes: Record<string, string | null> = {};
    for (const nom of NOMS) formes[nom] = texteDuMessage18hSansTexte(await lire(J[nom].id, MARDI));
    const [cartes, vote] = MESSAGES_18H_SANS_TEXTE;
    assert.deepEqual(formes, {
      Marie: cartes, Paul: cartes, Hugo: cartes, Xavier: cartes, Ines: vote, Zoe: vote, Yann: vote,
      Thomas: null, Lea: null, Noe: null, Uma: null, Vic: null, Rose: null, // ni cartes, ni vote, ni titres : rien ne part
    });
    // Les verrous du test précédent s'effacent : le même soir se rejoue, cette fois sans texte.
    await base.admin.query("DELETE FROM envoi WHERE jour = $1 AND sorte = 'soir'", [MARDI]);
    const { e, envoyes } = fauxEnvoyeur();
    const p = creerPlanificateur({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: e, horloge: s.horloge, journal: creerJournal(() => {}),
      ceQuiAttend: lire, texteCeSoir: async () => false,
    });
    s.horloge.regler(A_PARIS(MARDI, 18, 0));
    await p.tic();
    s.horloge.regler(A_PARIS(MARDI, 18, 0, 20));
    await p.tic();
    for (const nom of NOMS) {
      const attendu: string | null | undefined = formes[nom];
      assert.deepEqual(envoyes.filter((x) => x.jeton === J[nom].jeton).map((x) => x.corps), attendu === null ? [] : [attendu], nom);
    }
    assert.equal((await base.admin.query("SELECT 1 FROM envoi WHERE jour = $1 AND sorte = 'soir'", [MARDI])).rowCount, 7,
      'un verrou par message parti, aucun pour qui ne reçoit rien (le fichier « Emporter mes données » ne dit que ce qui est parti)');
  });

  test('point 5 · Le Fidèle à l’entrée : créer un cercle, ou y entrer comme Rejoindre, après avoir répondu ; pas deux fois ; rien sans réponse ni après 18h', async () => {
    const fidele = async (cercle: string, nom: Nom) => (await base.admin.query<{ n: number }>(
      `SELECT cs.textes_repondus AS n FROM compte_semaine cs JOIN membre m ON m.id = cs.membre_id
        WHERE m.cercle_id = $1 AND m.joueur_id = $2 AND cs.semaine = $3`, [cercle, J[nom].id, SEMAINE])).rows[0]?.n ?? null;
    // Mercredi 9h : Rose répond au texte du mercredi dans « Club », puis crée « Second » à 10h, avant la fermeture.
    s.horloge.regler(A_PARIS(MERCREDI, 9));
    await repondre('Rose', TEXTE.mercredi, 4, 1);
    assert.equal(await fidele(C.club.id, 'Rose'), 1);
    s.horloge.regler(A_PARIS(MERCREDI, 10));
    const second = (await ok('Rose', 'POST', '/api/cercle', { nom: 'Second F4' })).cercle.id as string;
    assert.equal(await fidele(second, 'Rose'), 1, 'sa réponse compte aussi dans le cercle qu’elle vient de créer');
    // Uma n'a pas répondu : son nouveau cercle ne compte rien pour elle.
    const trois = (await ok('Uma', 'POST', '/api/cercle', { nom: 'Trois D4' })).cercle.id as string;
    assert.equal(await fidele(trois, 'Uma'), null);

    // Rejoindre, comme 2-3 l'appellera : le lien lié, la place (`insererPlace`), puis `compterLaReponseDejaDonnee`.
    const rejoindre = async (nom: Nom, quand: Date): Promise<[boolean, boolean]> => {
      await base.admin.query(
        `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le,
           expire_le, lie_le, invite_joueur_id) VALUES ($1, 'invite', $2, $3, $4, 1, $5, $6, $5, $7)`,
        [randomUUID(), randomUUID().replace(/-/g, '').padEnd(64, '0'), C.club.id, membre(C.club, 'Rose'), quand,
          new Date(quand.getTime() + 7 * 86_400_000), J[nom].id]);
      return commeJoueur(base, J[nom].id, async (c) => {
        const { membre: m } = await insererPlace(c, { cercle: C.club.id, joueur: J[nom].id, pseudo: J[nom].pseudo, createur: false });
        return [await compterLaReponseDejaDonnee(c, m, quand), await compterLaReponseDejaDonnee(c, m, quand)];
      }, undefined, quand);
    };
    // Hugo répond le matin, puis rejoint « Club » à 14h : sa réponse y compte, une fois (rejouée, rien de plus).
    s.horloge.regler(A_PARIS(MERCREDI, 9, 30));
    await repondre('Hugo', TEXTE.mercredi, 2, 'aucune');
    assert.deepEqual(await rejoindre('Hugo', A_PARIS(MERCREDI, 14)), [true, false]);
    assert.equal(await fidele(C.club.id, 'Hugo'), 1);
    assert.equal(await fidele(C.famille.id, 'Hugo'), 1, 'et toujours dans Famille, où il était déjà');
    // Zoé n'a pas répondu : rien.
    assert.deepEqual(await rejoindre('Zoe', A_PARIS(MERCREDI, 15)), [false, false]);
    assert.equal(await fidele(C.club.id, 'Zoe'), null);
    // Paul répond à 11h, mais n'entre qu'à 18h30, après la fermeture : sa réponse ne compte pas ici (règle 8).
    s.horloge.regler(A_PARIS(MERCREDI, 11));
    await repondre('Paul', TEXTE.mercredi, 3, 2);
    assert.deepEqual(await rejoindre('Paul', A_PARIS(MERCREDI, 18, 30)), [false, false]);
    assert.equal(await fidele(C.club.id, 'Paul'), null);
  });

  test('point 4 et 2-8 · le dimanche : les titres seuls donnent « Révélation dans … » ; Deviner à 17h change ce qui attend ; la même règle à 18h', async () => {
    // Samedi : Léa, Noé et Vic répondent au texte du samedi. Léa a deux points cette semaine dans « Dimanche ».
    await reponse('Lea', TEXTE.samedi, 4, 1);
    await reponse('Noe', TEXTE.samedi, 2, 2);
    await reponse('Vic', TEXTE.samedi, 3, 1);
    await base.admin.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points) VALUES ($1, $2, $3, 2)
       ON CONFLICT (membre_id, semaine) DO UPDATE SET points = compte_semaine.points + 2`, [C.dimanche.id, membre(C.dimanche, 'Lea'), SEMAINE]);

    // Dimanche 10h : Noé devine Léa. Marie, sans cartes ni réponse au texte du samedi, répond au texte du dimanche :
    // « Famille » aura ses titres ce soir (son Devin, gagné mardi), donc « Révélation dans … » (correction 4, E1).
    s.horloge.regler(A_PARIS(DIMANCHE, 10));
    await deviner('Noe', C.dimanche, DIMANCHE, { Lea: 'Lea' }, true);
    const marie = await repondre('Marie', TEXTE.dimanche, 4, 1);
    assert.equal(marie.aujourdhui.etape.type, 'en_attendant');
    assert.equal(marie.aujourdhui.etape.compteARebours, 'revelation', 'les titres du dimanche se révèlent');
    assert.equal(marie.aujourdhui.etape.ceSoir, 'titres', 'les titres seuls : la carte du soir ne pose pas de question');
    assert.deepEqual(await attenteDe('Marie', DIMANCHE), { avaitDesCartes: false, avaitReponduAuTexteRevele: false, titresCeSoir: true });
    // Uma (« Duo » dort, « Trois » n'a qu'elle) et Zoé (« Autre » et « Club », sans titre) : « Nouveau texte dans … ».
    for (const nom of ['Uma', 'Zoe'] as Nom[]) {
      const x = await repondre(nom, TEXTE.dimanche, 3, 'aucune');
      assert.deepEqual([x.aujourdhui.etape.type, x.aujourdhui.etape.compteARebours, x.aujourdhui.etape.ceSoir], ['en_attendant', 'nouveau_texte', null], nom);
    }
    // La même règle, dans la même transaction que l'écran : ce qu'En attendant lit est ce que lit le planificateur.
    const direct = await enTransaction(base.module('jeu'), { joueur: J.Marie.id, instant: A_PARIS(DIMANCHE, 10, 1) },
      (c) => ceQuiAttend(c, hasard(), J.Marie.id, A_PARIS(DIMANCHE, 10, 1), null));
    assert.deepEqual(direct, await attenteDe('Marie', DIMANCHE));

    // Thomas, à 16h59 : les titres seulement ; il ouvre Deviner à 17h : des cartes l'attendent désormais (E1).
    s.horloge.regler(A_PARIS(DIMANCHE, 16, 59));
    assert.equal(texteAttendu(await attenteDe('Thomas', DIMANCHE)), MESSAGES_18H[5]);
    s.horloge.regler(A_PARIS(DIMANCHE, 17));
    await ok('Thomas', 'POST', '/api/deviner/ouvrir', { cercle: C.dimanche.id });
    assert.equal(texteAttendu(await attenteDe('Thomas', DIMANCHE)), MESSAGES_18H[3]);

    // À 18h : chaque forme du dimanche, et la révélation dit la même chose que ce qui attendait à 17:59:59.
    const attentes = await memeRegle(DIMANCHE, [...NOMS]);
    const formes = Object.fromEntries([...attentes].map(([n, a]) => [n, texteAttendu(a)]));
    const [, vote, question, cartesEtTitres, voteEtTitres, questionEtTitres] = MESSAGES_18H;
    assert.deepEqual(formes, {
      Thomas: cartesEtTitres, Noe: cartesEtTitres, // des cartes aujourd'hui, et des titres dans « Dimanche »
      Lea: voteEtTitres, // sa réponse au texte du samedi, et ses titres
      Marie: questionEtTitres, Hugo: questionEtTitres, Ines: questionEtTitres, Paul: questionEtTitres, // « Famille » a ses titres
      Vic: vote, // « Duo » dort : pas de titres (règle 5)
      Uma: question, Zoe: question, Yann: question, Xavier: question, Rose: question, // ni cartes, ni vote, ni titres
    });
    const { e, envoyes } = fauxEnvoyeur();
    s.horloge.regler(A_PARIS(DIMANCHE, 18, 0));
    await planificateur(e).tic();
    assert.equal(envoyes.length, NOMS.length);
    for (const nom of NOMS) assert.deepEqual(envoyes.filter((x) => x.jeton === J[nom].jeton).map((x) => x.corps), [formes[nom]], nom);
    for (const x of envoyes) assert.ok((MESSAGES_18H as readonly string[]).includes(x.corps), 'liste fermée (P-05)');
    // Ce qui attendait se lit au dernier instant du jour de jeu, et rien n'a été écrit pour le dire.
    assert.equal(veilleDe18h(DIMANCHE).getTime(), A_PARIS(DIMANCHE, 18).getTime() - 1);
    assert.equal((await base.admin.query('SELECT 1 FROM titre')).rowCount, 0, 'lire ce qui attend ne fige aucun titre');
  });

  test('le journal du serveur n’a reçu aucune valeur de joueur', () => {
    const tout = s.journal.join('\n');
    for (const marque of Object.values(MARQUE)) assert.ok(!tout.includes(`-${marque}`), marque);
  });
});
