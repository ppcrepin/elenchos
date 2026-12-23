// La pause et le sommeil d'un cercle (règle 5 ; produit.md §4 et « Le cercle dort » ; CONTRAT.md, partie 3 ; lot 2 du
// jeu entier ; src/serveur/eveil.ts), sur une base d'essai et par le vrai serveur HTTP (toutes les routes du jeu) :
// - le moteur sur la suite des textes : six textes manqués, puis sept ; un soir sans texte ; une arrivée récente ;
// - la pause après sept textes sans réponse, et la sortie à la réponse suivante, même en retard (18h04) ;
// - 18h tombe pendant la manche : elle se ferme telle qu'elle est, la révélation tombe, et le cercle s'endort ;
// - rien n'est calculé à 18h pile pour être gardé : le jugement se lit, et ne se fige qu'à la première lecture à partir
//   de 18h10 ; une lecture rejouée ne change rien ;
// - l'exemple de regles.md (règle 5) : « Amis » (Léa, Marie, Hugo), Léa s'arrête un lundi ; les titres du dimanche
//   tombent ; le cercle dort trois jours ; Léa répond le mercredi à 8h ; le cercle se réveille à 18h ; manche le jeudi ;
// - rien n'est annoncé au cercle (D-010, D-011, D-029, P-27) : un membre en pause et un membre qui n'a simplement pas
//   répondu donnent aux autres exactement la même chose ; il reste proposé dans Deviner ;
// - un départ dans la journée ne change pas l'éveil du jour, ni celui du dimanche qui vient de finir ;
// - la fonction du lot 3 (`eveilleLeDimanche`) : la ligne l'emporte, l'écriture des titres garde l'éveil, la lecture seule.
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Aujourdhui, EtapeDeviner, FichierTextes } from '../../src/contrat.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { eveilleLeDimanche, jugerSurLesTextes, membresActifs } from '../../src/serveur/eveil.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { commeLeJoueur } from '../../src/serveur/transaction.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// Le premier texte du jour est celui du lundi 2 novembre 2026 (le lot inventé : rang 1 au jour P + 1).
const P = '2026-11-01';
const NOV = (j: number) => `2026-11-${String(j).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const AVANT = (i: number) => new Date(Date.UTC(2026, 9, 20, 9, 0, i)); // arrivés le 20 octobre, avant tout texte

// ------------------------------------------------------------------------------------------------------------------
// Le moteur sur la suite des textes, sans base

describe('le jugement sur les sept derniers textes (eveil.ts, `jugerSurLesTextes`)', () => {
  const jours = (...j: number[]) => j;
  const trois = (arrivee = 0) => [{ id: 'a', jourArrivee: 0 }, { id: 'b', jourArrivee: 0 }, { id: 'c', jourArrivee: arrivee }];
  const repondent = (qui: readonly string[]) => (m: string) => qui.includes(m);

  test('six textes manqués : pas de pause ; le septième : en pause, et un cercle de trois s’endort', () => {
    const six = jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6), membres: trois(), aRepondu: repondent(['a', 'b']) });
    assert.deepEqual(six, { eveille: true, enPause: [] });
    const sept = jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(), aRepondu: repondent(['a', 'b']) });
    assert.deepEqual(sept, { eveille: false, enPause: ['c'] });
    // Une seule réponse parmi les sept suffit : la plus ancienne comme la plus récente.
    for (const rang of [0, 6]) {
      const j = jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(), aRepondu: (m, i) => m !== 'c' || i === rang });
      assert.deepEqual(j, { eveille: true, enPause: [] }, `réponse au texte de rang ${rang}`);
    }
  });

  test('un soir sans texte ne compte pas comme un texte manqué ; une arrivée récente ne met personne en pause', () => {
    // Sept textes sur huit jours (pas de texte le jour 4) : ce sont les sept derniers textes. Sa réponse au texte du jour 1
    // compte encore (sur les sept derniers jours, elle ne compterait plus) ; sans elle, il est en pause.
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 5, 6, 7, 8), membres: trois(), aRepondu: (m, i) => m !== 'c' || i === 0 }),
      { eveille: true, enPause: [] });
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 5, 6, 7, 8), membres: trois(), aRepondu: repondent(['a', 'b']) }),
      { eveille: false, enPause: ['c'] });
    // Arrivé le jour 3 : il ne pouvait recevoir que les textes des jours 3 à 7 (règle 8) ; cinq textes, pas de pause.
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(3), aRepondu: repondent(['a', 'b']) }),
      { eveille: true, enPause: [] });
    // Arrivé avant tout texte : en pause.
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(-20), aRepondu: repondent(['a', 'b']) }),
      { eveille: false, enPause: ['c'] });
    // À quatre, un membre en pause laisse trois membres actifs : le cercle reste éveillé.
    const quatre = [...trois(), { id: 'd', jourArrivee: 0 }];
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: quatre, aRepondu: repondent(['a', 'b', 'd']) }),
      { eveille: true, enPause: ['c'] });
    // Moins de trois membres : le cercle dort, sans personne en pause.
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois().slice(0, 2), aRepondu: () => true }),
      { eveille: false, enPause: [] });
  });
});

// ------------------------------------------------------------------------------------------------------------------
// Par le serveur

describe('la pause et le sommeil d’un cercle, par le serveur (règle 5)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const TRIO = { id: '00000000-0000-4000-8000-0000000b0501', nom: 'Trio-P5' };
  const AMIS = { id: '00000000-0000-4000-8000-0000000b0502', nom: 'Amis-P5' };
  const QUATRE = { id: '00000000-0000-4000-8000-0000000b0503', nom: 'Quatre-P5' };
  const SOMME = { id: '00000000-0000-4000-8000-0000000b0504', nom: 'Somme-P5' };
  const membres = new Map<string, string>(); // `${cercle}:${nom}` → membre
  const nomDuMembre = new Map<string, string>();
  const jetons = new Map<string, string>();
  const texteDu = new Map<string, string>(); // jour → texte

  const n = (nom: string) => J[nom] as Joueur;
  const membre = (cercle: string, nom: string) => membres.get(`${cercle}:${nom}`) as string;
  const texte = (jour: string) => texteDu.get(jour) as string;
  const sessionDe = async (nom: string): Promise<string> => {
    const deja = jetons.get(nom);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
    jetons.set(nom, jeton);
    return jeton;
  };
  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { jeton: await sessionDe(nom), ...(corps === undefined ? {} : { corps }) });
  const aujourdhui = async (nom: string): Promise<Aujourdhui> => {
    const r = await appel(nom, 'GET', '/api/aujourdhui');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees as Aujourdhui;
  };
  const geste = async (nom: string, route: string, corps: unknown, statut = 200) => {
    const r = await appel(nom, 'POST', route, corps);
    assert.equal(r.statut, statut, `${route} ${JSON.stringify(corps)} : ${r.texte}`);
    return r.json;
  };
  const bandeauDuCercle = async (nom: string, cercle: string) => (await geste(nom, '/api/cercle/voir', { cercle })).donnees.bandeau;
  /** Le cercle a une manche pour `nom` : l'étape est Deviner, sur ce cercle. */
  const uneManche = (a: Aujourdhui, cercle: string) => {
    assert.equal(a.etape.type, 'deviner', JSON.stringify(a.etape));
    assert.equal((a.etape as EtapeDeviner).cercle.id, cercle);
  };
  /** Le cercle n'a pas de manche : rien à deviner (le repère le dit), et le bandeau « Il faut trois joueurs pour
   *  deviner. » (son seul cercle dort). */
  const endormi = (a: Aujourdhui) => {
    assert.notEqual(a.etape.type, 'deviner', JSON.stringify(a.etape));
    assert.equal(a.repere.deviner, 'rien');
    assert.equal(a.bandeau, 'cercle_incomplet');
  };
  const ligne = async (cercle: string, jour: string) => (await base.admin.query<{ eveille: boolean; titres: boolean }>(
    'SELECT eveille, titres_calcules AS titres FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [cercle, jour])).rows[0] ?? null;
  const repondreEnBase = async (nom: string, jours: readonly string[], enRetard = false) => {
    for (const jour of jours) {
      await base.admin.query(
        `INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id) VALUES ($1, $2, 'jour', $3, $4, $5)
         ON CONFLICT DO NOTHING`,
        [n(nom).id, texte(jour), chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, texte(jour), { position: 4, raison: 1 }), enRetard, n(nom).consentement]);
    }
  };
  const tousLesJours = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_x, i) => NOV(de + i));
  /** Une transaction au nom de `nom`, comme une route (en lecture seule si `lecture`). */
  const commeNom = <T>(nom: string, maintenant: Date, lecture: boolean, travail: (c: pg.PoolClient) => Promise<T>) => commeLeJoueur(
    base.module('jeu'), { maintenant, session: { id: 'x', joueur: n(nom).id, etat: 'compte' as const, expireLe: new Date('2027-03-01') }, lecture },
    travail);
  const actifs = (nom: string, cercle: string, maintenant: Date) =>
    commeNom(nom, maintenant, true, async (c) => (await membresActifs(c, [cercle], maintenant)).get(cercle));

  before(async () => {
    base = await baseDeTest('roles');
    const lot: FichierTextes = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    for (const l of (await base.admin.query<{ jour: string; texte: string }>('SELECT jour::text AS jour, texte_id AS texte FROM calendrier')).rows) {
      texteDu.set(l.jour, l.texte);
    }
    assert.equal(texte(NOV(2)), 'T04', 'le premier texte du jour est celui du lundi 2 novembre');
    assert.equal(texteDu.get(NOV(1)), undefined);
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    const noms = [['Alba', 'A'], ['Bruno', 'B'], ['Dario', 'D'], ['Lea', 'L'], ['Marie', 'M'], ['Hugo', 'H'],
      ['Eva', 'E'], ['Fred', 'F'], ['Gina', 'G'], ['Hans', 'N'], ['Kim', 'K'], ['Lou', 'O'], ['Max', 'X']] as const;
    for (const [nom, rond] of noms) J[nom] = await nouveauJoueur(base, `${nom}-P5`, rond);
    s = await serveurDeTest(base, A_PARIS(NOV(2), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });

    const placer = async (cercle: { id: string; nom: string }, noms: readonly string[]) => {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [i, nom] of noms.entries()) {
        const l = await base.admin.query<{ id: string }>(
          'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
          [cercle.id, n(nom).id, n(nom).rond, i === 0, AVANT(i)]);
        const m = (l.rows[0] as { id: string }).id;
        membres.set(`${cercle.id}:${nom}`, m);
        nomDuMembre.set(m, nom);
      }
    };
    await placer(TRIO, ['Alba', 'Bruno', 'Dario']);
    await placer(AMIS, ['Lea', 'Marie', 'Hugo']);
    await placer(QUATRE, ['Eva', 'Fred', 'Gina', 'Hans']);
    await placer(SOMME, ['Kim', 'Lou', 'Max']);
    // « Vous êtes trois : le cercle est lancé. » est déjà lu (il ne se dit qu'une fois) : ici, seul compte le bandeau
    // « Il faut trois joueurs pour deviner. ».
    await base.admin.query("INSERT INTO vu (joueur_id, objet, cercle_id) SELECT joueur_id, 'cercle_lance', cercle_id FROM membre");
    // Les réponses : tout le monde répond à tout, sauf Dario (rien), Léa (jusqu'au dimanche 8 novembre), Hans et Max
    // (rien). Les autres textes qu'ils écrivent passent par le serveur, dans les tests.
    for (const nom of ['Alba', 'Bruno', 'Marie', 'Hugo', 'Eva', 'Fred', 'Gina', 'Kim', 'Lou']) await repondreEnBase(nom, tousLesJours(2, 30));
    await repondreEnBase('Lea', tousLesJours(2, 8));
  });

  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // ----------------------------------------------------------------------------------------------------------------

  test('six textes sans réponse : pas encore en pause ; au septième, la pause ; 18h tombe pendant la manche', async () => {
    // Samedi 7 novembre, 19h : le jour de jeu du dimanche, jugé à 18h sur les six textes du lundi au samedi : Dario n'est
    // pas en pause, le cercle est éveillé.
    s.horloge.regler(A_PARIS(NOV(7), 19));
    const a = await aujourdhui('Alba');
    uneManche(a, TRIO.id);
    assert.equal(a.bandeau, null);
    assert.equal(await bandeauDuCercle('Alba', TRIO.id), null);
    assert.deepEqual(await ligne(TRIO.id, NOV(8)), { eveille: true, titres: false }, 'figé à la première lecture après 18h10');
    // Dimanche, 17h55 : Alba ouvre sa manche (la carte de Bruno ; Dario n'a pas répondu au texte du samedi) et la joue.
    s.horloge.regler(A_PARIS(NOV(8), 17, 55));
    const ouverte = (await geste('Alba', '/api/deviner/ouvrir', { cercle: TRIO.id })).donnees as Aujourdhui;
    const e = ouverte.etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.cartes.length, 1);
    // Dario reste proposé (D-011).
    assert.deepEqual(e.proposes.map((v) => nomDuMembre.get(v.id)), ['Bruno', 'Dario']);
    s.horloge.regler(A_PARIS(NOV(8), 17, 59, 59));
    await geste('Alba', '/api/deviner/poser', { carte: e.cartes[0]?.id, visage: membre(TRIO.id, 'Bruno') });
    // 18:00:00 : la manche se ferme telle qu'elle est ; la révélation tombe ; le jour de jeu du lundi commence, jugé sur
    // les sept textes du lundi 2 au dimanche 8 : Dario est en pause, le cercle dort. Rien n'est écrit avant 18h10.
    s.horloge.regler(A_PARIS(NOV(8), 18));
    assert.equal((await geste('Alba', '/api/deviner/poser', { carte: e.cartes[0]?.id, visage: null }, 409)).erreur, 'manche_fermee');
    const verdict = (await base.admin.query<{ verdict: string }>('SELECT verdict FROM carte WHERE id = $1', [e.cartes[0]?.id])).rows[0];
    assert.equal(verdict?.verdict, 'juste');
    const rev = await appel('Alba', 'GET', '/api/revelation');
    assert.equal(rev.statut, 200, rev.texte);
    assert.ok((rev.json.donnees.etapes as { type: string }[]).some((x) => x.type === 'attribution'), 'la carte de la manche se révèle');
    endormi(await aujourdhui('Alba'));
    assert.equal(await bandeauDuCercle('Alba', TRIO.id), 'cercle_incomplet');
    s.horloge.regler(A_PARIS(NOV(8), 18, 9, 59));
    endormi(await aujourdhui('Bruno'));
    assert.equal(await ligne(TRIO.id, NOV(9)), null, 'rien n’est figé avant 18h10');
    // 18h10 : la première lecture fige le sommeil ; une lecture rejouée ne change plus rien.
    s.horloge.regler(A_PARIS(NOV(8), 18, 10));
    const statuts = await lecturesSansEffet(s, base, [['GET', '/api/aujourdhui', { jeton: await sessionDe('Alba') }],
      ['POST', '/api/cercle/voir', { jeton: await sessionDe('Bruno'), corps: { cercle: TRIO.id } }]]);
    assert.deepEqual(statuts, [200, 200, 200, 200]);
    assert.deepEqual(await ligne(TRIO.id, NOV(9)), { eveille: false, titres: false });
    // Lundi : pas de manche.
    s.horloge.regler(A_PARIS(NOV(9), 12));
    endormi(await aujourdhui('Alba'));
  });

  test('une réponse, même en retard, sort de la pause : à 18h04, le cercle se réveille pour le jour qui commence', async () => {
    // Mardi 10 novembre : Dario ouvre Répondre à 17h58 et répond à 18h04 (règle 6 : acceptée, en retard).
    s.horloge.regler(A_PARIS(NOV(10), 17, 58));
    await geste('Dario', '/api/repondre/ouvrir', { texte: texte(NOV(10)) });
    // 18h02 : le jour de jeu du mercredi, jugé sur les textes du 4 au 10 : Dario n'a encore rien répondu, le cercle dort.
    s.horloge.regler(A_PARIS(NOV(10), 18, 2));
    endormi(await aujourdhui('Alba'));
    s.horloge.regler(A_PARIS(NOV(10), 18, 4));
    const r = await geste('Dario', '/api/repondre', { texte: texte(NOV(10)), position: 2, raison: 3 });
    assert.notEqual(r.donnees.enRetard, null, 'acceptée en retard');
    // 18h05 : sa réponse l'a sorti de la pause ; le cercle est éveillé, une manche attend Alba (la carte de Bruno : une
    // réponse en retard n'est jamais servie, règle 8). Toujours rien d'écrit.
    s.horloge.regler(A_PARIS(NOV(10), 18, 5));
    const a = await aujourdhui('Alba');
    uneManche(a, TRIO.id);
    assert.equal(a.bandeau, null);
    assert.equal(await ligne(TRIO.id, NOV(11)), null);
    s.horloge.regler(A_PARIS(NOV(10), 18, 11));
    uneManche(await aujourdhui('Bruno'), TRIO.id);
    assert.deepEqual(await ligne(TRIO.id, NOV(11)), { eveille: true, titres: false });
    const e = ((await geste('Alba', '/api/deviner/ouvrir', { cercle: TRIO.id })).donnees as Aujourdhui).etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.cartes.length, 1);
    assert.deepEqual(e.proposes.map((v) => nomDuMembre.get(v.id)), ['Bruno', 'Dario']);
  });

  test('un départ dans la journée ne change ni l’éveil du jour ni celui du dimanche qui vient de finir', async () => {
    // Dario répond encore au texte du mercredi 11 et à celui du dimanche 15 : il reste hors pause. Personne ne lit le jeu
    // du samedi 14 au soir au lundi 16 au matin : aucune ligne n'est figée pour le dimanche ni pour le lundi.
    await repondreEnBase('Dario', [NOV(11), NOV(15)]);
    assert.equal(await ligne(TRIO.id, NOV(15)), null);
    assert.equal(await ligne(TRIO.id, NOV(16)), null);
    // Lundi 16 novembre, 10h : Bruno efface tout (« Tout effacer », l'accroche des départs). Le cercle n'a plus que deux
    // membres ; il était éveillé à 18h la veille, et l'était le dimanche.
    s.horloge.regler(A_PARIS(NOV(16), 10));
    const r = await appel('Bruno', 'POST', '/api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
    assert.equal(r.statut, 200, r.texte);
    assert.deepEqual(await ligne(TRIO.id, NOV(16)), { eveille: true, titres: false });
    assert.deepEqual(await ligne(TRIO.id, NOV(15)), { eveille: true, titres: false });
    // 11h : la manche d'Alba s'ouvre, avec la carte de Dario. Le bandeau, lui, dit déjà « Il faut trois joueurs ».
    s.horloge.regler(A_PARIS(NOV(16), 11));
    const a = await aujourdhui('Alba');
    uneManche(a, TRIO.id);
    assert.equal(a.bandeau, 'cercle_incomplet');
    const e = ((await geste('Alba', '/api/deviner/ouvrir', { cercle: TRIO.id })).donnees as Aujourdhui).etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.cartes.length, 1);
    // Les titres du dimanche tombent (lot 3) : le cercle était éveillé pendant ce jour de jeu.
    assert.equal(await commeNom('Alba', A_PARIS(NOV(16), 11), true, (c) => eveilleLeDimanche(c, TRIO.id, NOV(15), A_PARIS(NOV(16), 11), false)), true);
    // Au 18h suivant, deux membres : le cercle dort.
    s.horloge.regler(A_PARIS(NOV(16), 18, 15));
    endormi(await aujourdhui('Alba'));
    assert.deepEqual(await ligne(TRIO.id, NOV(17)), { eveille: false, titres: false });
  });

  test('l’exemple de regles.md : Léa s’arrête un lundi ; le dimanche, les titres tombent ; le cercle dort ; il se réveille', async () => {
    // Samedi 14 novembre, 19h : le jour de jeu du dimanche, jugé sur les textes du 8 au 14 ; Léa a répondu au premier.
    s.horloge.regler(A_PARIS(NOV(14), 19));
    uneManche(await aujourdhui('Marie'), AMIS.id);
    assert.deepEqual(await ligne(AMIS.id, NOV(15)), { eveille: true, titres: false });
    // Les titres de ce dimanche tombent : le cercle est éveillé pendant ce jour de jeu (règle 12 ; la fonction du lot 3).
    assert.equal(await commeNom('Marie', A_PARIS(NOV(15), 18, 20), true, (c) => eveilleLeDimanche(c, AMIS.id, NOV(15), A_PARIS(NOV(15), 18, 20), false)), true);
    // Dimanche 18h05 : le septième texte sans réponse de Léa s'est fermé ; elle est en pause, le cercle dort.
    s.horloge.regler(A_PARIS(NOV(15), 18, 5));
    endormi(await aujourdhui('Marie'));
    assert.equal(await bandeauDuCercle('Hugo', AMIS.id), 'cercle_incomplet');
    assert.equal(await ligne(AMIS.id, NOV(16)), null);
    s.horloge.regler(A_PARIS(NOV(15), 18, 12));
    endormi(await aujourdhui('Hugo'));
    assert.deepEqual(await ligne(AMIS.id, NOV(16)), { eveille: false, titres: false });
    // Pas de manche le lundi, le mardi, le mercredi.
    for (const j of [16, 17]) {
      s.horloge.regler(A_PARIS(NOV(j), 12));
      endormi(await aujourdhui('Marie'));
    }
    // Mercredi 8h : Léa répond. Son retour ne se voit pas avant 18h : le bandeau reste, il n'y a pas de manche.
    s.horloge.regler(A_PARIS(NOV(18), 8));
    endormi(await aujourdhui('Marie'));
    await geste('Lea', '/api/repondre', { texte: texte(NOV(18)), position: 5, raison: 2 });
    s.horloge.regler(A_PARIS(NOV(18), 10));
    endormi(await aujourdhui('Marie'));
    assert.equal(await bandeauDuCercle('Hugo', AMIS.id), 'cercle_incomplet');
    // Mercredi 18h : le cercle se réveille ; jeudi, une manche (Marie devine le texte du mercredi : Hugo et Léa).
    s.horloge.regler(A_PARIS(NOV(18), 18, 15));
    const a = await aujourdhui('Marie');
    uneManche(a, AMIS.id);
    assert.equal(a.bandeau, null);
    assert.equal(await bandeauDuCercle('Hugo', AMIS.id), null);
    assert.deepEqual(await ligne(AMIS.id, NOV(19)), { eveille: true, titres: false });
    const e = ((await geste('Marie', '/api/deviner/ouvrir', { cercle: AMIS.id })).donnees as Aujourdhui).etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.cartes.length, 2);
    // Ce que Léa reçoit ne dit rien de sa pause : sa journée, comme celle de tout membre.
    assert.equal((await aujourdhui('Lea')).bandeau, null);
  });

  test('rien n’est annoncé : un membre en pause et un membre qui n’a pas répondu donnent aux autres la même chose (P-27)', async () => {
    // « Quatre » : Eva, Fred et Gina répondent à tout ; Hans n'a jamais répondu. D'abord arrivé le 20 octobre (en pause
    // depuis sept textes), puis arrivé le jeudi 12 novembre (trop récent pour être en pause), à la même place dans
    // l'ordre d'arrivée. Ce que voit Eva le dimanche 15 novembre doit être identique, octet pour octet.
    const vu = async () => {
      s.horloge.regler(A_PARIS(NOV(15), 10));
      const a = JSON.stringify(await aujourdhui('Eva'));
      const cercle = JSON.stringify(await bandeauDuCercle('Eva', QUATRE.id));
      const voir = JSON.stringify((await geste('Eva', '/api/cercle/voir', { cercle: QUATRE.id })).donnees);
      const liste = JSON.stringify((await appel('Eva', 'GET', '/api/cercles')).json);
      const etat = JSON.stringify((await appel('Eva', 'GET', '/api/etat')).json);
      const ouverte = ((await geste('Eva', '/api/deviner/ouvrir', { cercle: QUATRE.id })).donnees as Aujourdhui).etape as Extract<EtapeDeviner, { ouverte: true }>;
      // Hans reste proposé (D-011), qu'il soit en pause ou non.
      assert.deepEqual(ouverte.proposes.map((v) => nomDuMembre.get(v.id)), ['Fred', 'Gina', 'Hans']);
      const deviner = JSON.stringify({ ...ouverte, cartes: ouverte.cartes.map((k) => ({ ...k, id: 'x' })) });
      const fred = JSON.stringify(await aujourdhui('Fred'));
      await base.admin.query('DELETE FROM manche WHERE cercle_id = $1', [QUATRE.id]);
      await base.admin.query('DELETE FROM journee_cercle WHERE cercle_id = $1', [QUATRE.id]);
      return [a, cercle, voir, liste, etat, deviner, fred];
    };
    assert.equal(await actifs('Eva', QUATRE.id, A_PARIS(NOV(15), 10)), 3, 'Hans est bien en pause : trois membres actifs sur quatre');
    const premier = await vu();
    await base.admin.query('UPDATE membre SET arrive_le = $2 WHERE id = $1', [membre(QUATRE.id, 'Hans'), A_PARIS(NOV(12), 10)]);
    assert.equal(await actifs('Eva', QUATRE.id, A_PARIS(NOV(15), 10)), 4, 'arrivé jeudi, Hans n’est pas en pause');
    const second = await vu();
    assert.deepEqual(second, premier);
  });

  test('pour le lot 3 : `eveilleLeDimanche` — un cercle endormi le dimanche, la ligne qui l’emporte, la lecture seule', async () => {
    // « Somme » : Max n'a jamais répondu. Dimanche 8 (jugé le samedi 7, six textes) : éveillé ; dimanche 15 (jugé le
    // samedi 14, sept textes) : Max en pause, le cercle dort pendant ce jour de jeu, pas de titres.
    const dimanche = (jour: string, maintenant: Date, figer: boolean, nom = 'Kim', lecture = !figer) =>
      commeNom(nom, maintenant, lecture, (c) => eveilleLeDimanche(c, SOMME.id, jour, maintenant, figer));
    assert.equal(await dimanche(NOV(8), A_PARIS(NOV(8), 18, 20), false), true);
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(15), 18, 20), false), false);
    assert.equal(await ligne(SOMME.id, NOV(15)), null, 'en lecture seule, rien n’est écrit');
    // Avant le samedi 18h, le jugement n'est pas dû : la fonction le refuse.
    await assert.rejects(dimanche(NOV(15), A_PARIS(NOV(14), 17), false), /pas commencé/);
    // Un cercle qui n'est pas le sien : faux, sans rien écrire, même avec `figer`.
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(15), 18, 20), true, 'Marie'), false);
    assert.equal(await ligne(SOMME.id, NOV(15)), null);
    // Avec `figer`, entre le samedi 18h et 18h10 : calculé, pas écrit ; ensuite, écrit, sans les titres.
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(14), 18, 5), true), false);
    assert.equal(await ligne(SOMME.id, NOV(15)), null);
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(15), 18, 20), true), false);
    assert.deepEqual(await ligne(SOMME.id, NOV(15)), { eveille: false, titres: false });
    // L'écriture des titres de revelation.ts garde l'éveil tel qu'il est.
    await commeNom('Kim', A_PARIS(NOV(15), 18, 20), false, (c) => c.query(
      `INSERT INTO journee_cercle (cercle_id, jour, eveille, titres_calcules) VALUES ($1, $2, true, true)
       ON CONFLICT (cercle_id, jour) DO UPDATE SET titres_calcules = true WHERE NOT journee_cercle.titres_calcules RETURNING cercle_id`,
      [SOMME.id, NOV(15)]));
    assert.deepEqual(await ligne(SOMME.id, NOV(15)), { eveille: false, titres: true });
    // La ligne l'emporte sur le calcul, quoi qu'il arrive ensuite (Max répond, un membre arrive).
    await repondreEnBase('Max', [NOV(14)]);
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(16), 9), false), false);
    await base.admin.query('UPDATE journee_cercle SET eveille = true WHERE cercle_id = $1 AND jour = $2', [SOMME.id, NOV(15)]);
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(16), 9), false), true);
  });
});
