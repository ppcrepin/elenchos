// La pause et le sommeil d'un cercle (règle 5 ; produit.md §4 et « Le cercle dort » ; CONTRAT.md, partie 3 ; lot 2 du
// jeu entier ; src/serveur/eveil.ts), sur une base d'essai et par le vrai serveur HTTP (toutes les routes du jeu) :
// - le moteur sur la suite des textes : six textes manqués, puis sept ; un soir sans texte ; une arrivée récente ;
// - la pause après sept textes sans réponse, et la sortie à la réponse suivante, même en retard (18h04) ;
// - 18h tombe pendant la manche : elle se ferme telle qu'elle est, la révélation tombe, et le cercle s'endort ;
// - rien n'est calculé à 18h pile pour être gardé : le jugement se lit, et ne se fige qu'à la première lecture à partir
//   de 18h11 (une réponse arrivée à 18:09:59 compte encore), ou à l'ouverture d'une manche ; une lecture rejouée ne
//   change rien ;
// - un membre arrivé le jour du premier des sept textes peut être mis en pause (le cas du compte d'essai du porteur,
//   D-111) ; arrivé après 18h ce jour-là, un jour plus tard ;
// - l'exemple de regles.md (règle 5) : « Amis » (Léa, Marie, Hugo), Léa s'arrête un lundi ; les titres du dimanche
//   tombent ; le cercle dort trois jours ; Léa répond le mercredi à 8h ; le cercle se réveille à 18h ; manche le jeudi ;
// - rien n'est annoncé au cercle (D-010, D-011, D-029, P-27) : un membre en pause et un membre qui n'a simplement pas
//   répondu donnent aux autres exactement la même chose ; il reste proposé dans Deviner ;
// - un départ ne change ni l'éveil du jour (même entre 18h00 et 18h11, s'il est éveillé), ni celui du dernier dimanche ;
// - deux joueurs qui ont deux cercles en commun, rejoints dans l'ordre inverse, lisent ensemble : aucun interblocage ;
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
    // Arrivé avant tout texte : en pause. Arrivé le jour du premier des sept textes (avant sa fermeture : règle 8), il
    // pouvait les recevoir tous : en pause aussi. Arrivé le lendemain : six textes seulement, pas de pause.
    for (const arrivee of [-20, 1]) {
      assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(arrivee), aRepondu: repondent(['a', 'b']) }),
        { eveille: false, enPause: ['c'] }, `arrivé le jour ${arrivee}`);
    }
    assert.deepEqual(jugerSurLesTextes({ textes: jours(1, 2, 3, 4, 5, 6, 7), membres: trois(2), aRepondu: repondent(['a', 'b']) }),
      { eveille: true, enPause: [] });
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
  const OUVRE = { id: '00000000-0000-4000-8000-0000000b0505', nom: 'Ouvre-P5' };
  const ESSAI_AVANT = { id: '00000000-0000-4000-8000-0000000b0506', nom: 'EssaiAvant-P5' };
  const ESSAI_APRES = { id: '00000000-0000-4000-8000-0000000b0507', nom: 'EssaiApres-P5' };
  const DEPART = { id: '00000000-0000-4000-8000-0000000b0508', nom: 'Depart-P5' };
  const DORT = { id: '00000000-0000-4000-8000-0000000b0509', nom: 'Dort-P5' };
  const COURSE = { id: '00000000-0000-4000-8000-0000000b050a', nom: 'Course-P5' };
  const CROISE_X = { id: '00000000-0000-4000-8000-0000000b0510', nom: 'CroiseX-P5' };
  const CROISE_Y = { id: '00000000-0000-4000-8000-0000000b0511', nom: 'CroiseY-P5' };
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
      ['Eva', 'E'], ['Fred', 'F'], ['Gina', 'G'], ['Hans', 'N'], ['Kim', 'K'], ['Lou', 'O'], ['Max', 'X'],
      ['Ari', 'A'], ['Bea', 'B'], ['Cyr', 'C'], ['Pia', 'P'], ['Rui', 'R'], ['Tom', 'T'], ['Pio', 'P'], ['Ray', 'R'], ['Tim', 'T'],
      ['Dan', 'D'], ['Eli', 'E'], ['Fay', 'F'], ['Gus', 'G'], ['Ivy', 'I'], ['Jon', 'J'], ['Ra', 'A'], ['Rb', 'B'], ['Rc', 'C'],
      ['Ugo', 'U'], ['Vio', 'V'], ['Wes', 'W']] as const;
    for (const [nom, rond] of noms) J[nom] = await nouveauJoueur(base, `${nom}-P5`, rond);
    s = await serveurDeTest(base, A_PARIS(NOV(2), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });

    const placer = async (cercle: { id: string; nom: string }, noms: readonly string[], arrivees: readonly (Date | undefined)[] = []) => {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [i, nom] of noms.entries()) {
        const l = await base.admin.query<{ id: string }>(
          'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
          [cercle.id, n(nom).id, n(nom).rond, i === 0, arrivees[i] ?? AVANT(i)]);
        const m = (l.rows[0] as { id: string }).id;
        membres.set(`${cercle.id}:${nom}`, m);
        nomDuMembre.set(m, nom);
      }
    };
    await placer(TRIO, ['Alba', 'Bruno', 'Dario']);
    await placer(AMIS, ['Lea', 'Marie', 'Hugo']);
    await placer(QUATRE, ['Eva', 'Fred', 'Gina', 'Hans']);
    await placer(SOMME, ['Kim', 'Lou', 'Max']);
    await placer(OUVRE, ['Ari', 'Bea', 'Cyr']);
    // Le compte d'essai du porteur (D-111) : Tom entre le lundi 2 novembre à 17h, le jour du premier texte, avant sa
    // fermeture ; Tim, le même lundi à 19h, après. Ni l'un ni l'autre ne répond.
    await placer(ESSAI_AVANT, ['Pia', 'Rui', 'Tom'], [undefined, undefined, A_PARIS(NOV(2), 17)]);
    await placer(ESSAI_APRES, ['Pio', 'Ray', 'Tim'], [undefined, undefined, A_PARIS(NOV(2), 19)]);
    await placer(DEPART, ['Dan', 'Eli', 'Fay']);
    await placer(DORT, ['Gus', 'Ivy', 'Jon']);
    await placer(COURSE, ['Ra', 'Rb', 'Rc']);
    // Ugo et Vio ont deux cercles en commun, rejoints dans l'ordre inverse : Ugo entre dans X puis dans Y, Vio dans Y
    // puis dans X.
    for (const k of [CROISE_X, CROISE_Y]) {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [k.id, k.nom]);
    }
    for (const [i, [k, nom]] of ([[CROISE_X, 'Ugo'], [CROISE_Y, 'Vio'], [CROISE_Y, 'Ugo'], [CROISE_X, 'Vio'], [CROISE_X, 'Wes'], [CROISE_Y, 'Wes']] as const).entries()) {
      await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
        [k.id, n(nom).id, n(nom).rond, i < 2, AVANT(i)]);
    }
    // « Vous êtes trois : le cercle est lancé. » est déjà lu (il ne se dit qu'une fois) : ici, seul compte le bandeau
    // « Il faut trois joueurs pour deviner. ».
    await base.admin.query("INSERT INTO vu (joueur_id, objet, cercle_id) SELECT joueur_id, 'cercle_lance', cercle_id FROM membre");
    // Les réponses : tout le monde répond à tout, sauf Dario (rien), Léa (jusqu'au dimanche 8 novembre), Hans et Max
    // (rien). Les autres textes qu'ils écrivent passent par le serveur, dans les tests.
    for (const nom of ['Alba', 'Bruno', 'Marie', 'Hugo', 'Eva', 'Fred', 'Gina', 'Kim', 'Lou', 'Ari', 'Bea', 'Cyr', 'Pia', 'Rui', 'Pio', 'Ray',
      'Dan', 'Eli', 'Fay', 'Gus', 'Ivy', 'Ra', 'Rb', 'Ugo', 'Vio', 'Wes']) await repondreEnBase(nom, tousLesJours(2, 30));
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
    assert.deepEqual(await ligne(TRIO.id, NOV(8)), { eveille: true, titres: false }, 'figé à la première lecture à partir de 18h11');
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
    // les sept textes du lundi 2 au dimanche 8 : Dario est en pause, le cercle dort. Rien n'est écrit avant 18h11.
    s.horloge.regler(A_PARIS(NOV(8), 18));
    assert.equal((await geste('Alba', '/api/deviner/poser', { carte: e.cartes[0]?.id, visage: null }, 409)).erreur, 'manche_fermee');
    const verdict = (await base.admin.query<{ verdict: string }>('SELECT verdict FROM carte WHERE id = $1', [e.cartes[0]?.id])).rows[0];
    assert.equal(verdict?.verdict, 'juste');
    const rev = await appel('Alba', 'GET', '/api/revelation');
    assert.equal(rev.statut, 200, rev.texte);
    assert.ok((rev.json.donnees.etapes as { type: string }[]).some((x) => x.type === 'attribution'), 'la carte de la manche se révèle');
    endormi(await aujourdhui('Alba'));
    assert.equal(await bandeauDuCercle('Alba', TRIO.id), 'cercle_incomplet');
    for (const [m, sec] of [[9, 59], [10, 0], [10, 59]] as const) {
      s.horloge.regler(A_PARIS(NOV(8), 18, m, sec));
      endormi(await aujourdhui('Bruno'));
      assert.equal(await ligne(TRIO.id, NOV(9)), null, `rien n’est figé avant 18h11 (18:${m}:${sec})`);
    }
    // 18h11 : la première lecture fige le sommeil ; une lecture rejouée ne change plus rien.
    s.horloge.regler(A_PARIS(NOV(8), 18, 11));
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

  test('un membre en pause est dans la liste de `POST /api/cercle/voir`, comme les autres : « Quitter » ne dira pas « Personne d’autre n’est dans ce cercle »', async () => {
    // L'écran « Quitter » (ecrans/reglages.js, `lireCeQuiPart`) tient le joueur pour seul si cette liste ne porte que lui.
    // Un membre en pause est encore dans le cercle : il doit y être (Juridique, reglages-qui-tiennent-juridique.md, 4).
    s.horloge.regler(A_PARIS(NOV(15), 10));
    assert.equal(await actifs('Eva', QUATRE.id, A_PARIS(NOV(15), 10)), 3, 'Hans est en pause : trois membres actifs sur quatre');
    for (const qui of ['Eva', 'Hans']) {
      const vus = (await geste(qui, '/api/cercle/voir', { cercle: QUATRE.id })).donnees.membres as { visage: { id: string }; moi: boolean }[];
      assert.deepEqual(vus.map((x) => nomDuMembre.get(x.visage.id)), ['Eva', 'Fred', 'Gina', 'Hans'], `vu par ${qui}`);
      assert.deepEqual(vus.filter((x) => x.moi).map((x) => nomDuMembre.get(x.visage.id)), [qui]);
    }
    // Comme `vu()`, plus bas : ce que ces lectures ont pu poser ne reste pas.
    await base.admin.query('DELETE FROM manche WHERE cercle_id = $1', [QUATRE.id]);
    await base.admin.query('DELETE FROM journee_cercle WHERE cercle_id = $1', [QUATRE.id]);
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
    // Avec `figer`, entre le samedi 18h et 18h11 : calculé, pas écrit ; ensuite, écrit, sans les titres.
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(14), 18, 5), true), false);
    assert.equal(await dimanche(NOV(15), A_PARIS(NOV(14), 18, 10, 59), true), false);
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

  test('une réponse arrivée à 18:09:59 compte encore : rien ne se fige avant 18h11', async () => {
    // « Course » : Rc n'a jamais répondu ; jugé le lundi 9 novembre à 18h (textes du 3 au 9), il est en pause. Il ouvre
    // Répondre à 17h58. Ra lit à 18h10 et 30 secondes : le cercle dort, rien n'est écrit. La demande de Rc, arrivée à
    // 18:09:59 (l'heure d'arrivée juge le retard, règle 6), s'écrit ensuite : acceptée, en retard.
    s.horloge.regler(A_PARIS(NOV(9), 17, 58));
    await geste('Rc', '/api/repondre/ouvrir', { texte: texte(NOV(9)) });
    s.horloge.regler(A_PARIS(NOV(9), 18, 10, 30));
    endormi(await aujourdhui('Ra'));
    assert.equal(await ligne(COURSE.id, NOV(10)), null);
    s.horloge.regler(A_PARIS(NOV(9), 18, 9, 59));
    assert.notEqual((await geste('Rc', '/api/repondre', { texte: texte(NOV(9)), position: 3, raison: 1 })).donnees.enRetard, null);
    // 18h11 : la première lecture fige le jugement, avec sa réponse : le cercle est éveillé.
    s.horloge.regler(A_PARIS(NOV(9), 18, 11));
    uneManche(await aujourdhui('Ra'), COURSE.id);
    assert.deepEqual(await ligne(COURSE.id, NOV(10)), { eveille: true, titres: false });
  });

  test('une manche ouverte à partir de 18h11, sans lecture d’Aujourd’hui avant, fige l’éveil du jour', async () => {
    // « Ouvre » : personne ne lit le jeu ; jeudi 12 novembre à 18h20, Ari ouvre directement sa manche du vendredi.
    s.horloge.regler(A_PARIS(NOV(12), 18, 20));
    assert.equal(await ligne(OUVRE.id, NOV(13)), null);
    const e = ((await geste('Ari', '/api/deviner/ouvrir', { cercle: OUVRE.id })).donnees as Aujourdhui).etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.cartes.length, 2);
    assert.deepEqual(await ligne(OUVRE.id, NOV(13)), { eveille: true, titres: false });
  });

  test('un membre arrivé le jour du premier des sept textes : en pause au septième (le compte d’essai du porteur)', async () => {
    // Tom est entré le lundi 2 novembre à 17h : membre à la fermeture du premier texte, il pouvait recevoir les sept
    // textes du 2 au 8. Le dimanche 8 à 18h, il est en pause : le cercle dort dès le lundi 9. Tim, entré à 19h le même
    // lundi, ne pouvait recevoir que les textes du 3 au 8 : un jour de plus, le cercle dort le mardi 10.
    s.horloge.regler(A_PARIS(NOV(8), 18, 15));
    endormi(await aujourdhui('Pia'));
    assert.deepEqual(await ligne(ESSAI_AVANT.id, NOV(9)), { eveille: false, titres: false });
    uneManche(await aujourdhui('Pio'), ESSAI_APRES.id);
    assert.deepEqual(await ligne(ESSAI_APRES.id, NOV(9)), { eveille: true, titres: false });
    s.horloge.regler(A_PARIS(NOV(9), 18, 15));
    endormi(await aujourdhui('Pio'));
    assert.deepEqual(await ligne(ESSAI_APRES.id, NOV(10)), { eveille: false, titres: false });
  });

  test('un départ entre 18h00 et 18h11 : l’éveil s’écrit s’il vaut « éveillé », pas le sommeil ; le dernier dimanche, quel que soit le jour', async () => {
    // Mercredi 11 novembre, 18h05 (le jour de jeu du jeudi) : personne n'a lu ces cercles. Dans « Départ », les trois
    // répondent : éveillé. Dans « Dort », Jon n'a jamais répondu : en pause, le cercle dort.
    s.horloge.regler(A_PARIS(NOV(11), 18, 5));
    for (const k of [DEPART, DORT]) for (const j of [NOV(8), NOV(12)]) assert.equal(await ligne(k.id, j), null);
    for (const nom of ['Eli', 'Gus']) {
      const r = await appel(nom, 'POST', '/api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
      assert.equal(r.statut, 200, r.texte);
    }
    // L'éveil s'est écrit avant le départ d'Éli ; le sommeil de « Dort » ne s'écrit pas encore (une réponse en retard
    // pourrait encore le réveiller). Le dernier dimanche (le 8, jugé le samedi 7 sur six textes : éveillés tous les deux)
    // est figé, un mercredi.
    assert.deepEqual(await ligne(DEPART.id, NOV(12)), { eveille: true, titres: false });
    assert.equal(await ligne(DORT.id, NOV(12)), null);
    assert.deepEqual(await ligne(DEPART.id, NOV(8)), { eveille: true, titres: false });
    assert.deepEqual(await ligne(DORT.id, NOV(8)), { eveille: true, titres: false });
    // 18h20 : Dan a sa manche (la carte de Fay), bien que le cercle n'ait plus que deux membres.
    s.horloge.regler(A_PARIS(NOV(11), 18, 20));
    uneManche(await aujourdhui('Dan'), DEPART.id);
    endormi(await aujourdhui('Ivy'));
    assert.deepEqual(await ligne(DORT.id, NOV(12)), { eveille: false, titres: false });
  });

  test('deux joueurs, deux cercles en commun rejoints dans l’ordre inverse, lisent ensemble à 18h20 : aucun interblocage', async () => {
    // Ugo et Vio figent les deux mêmes lignes en même temps. Sans un ordre unique des écritures, l'un attend l'autre et
    // la base en fait échouer un (revue de code du lot 2, constat 1 : 44 réponses en erreur sur 150 passes).
    s.horloge.regler(A_PARIS(NOV(20), 18, 20));
    const ugo = await sessionDe('Ugo');
    const vio = await sessionDe('Vio');
    for (let passe = 0; passe < 60; passe++) {
      await base.admin.query('DELETE FROM journee_cercle WHERE cercle_id = ANY ($1::uuid[])', [[CROISE_X.id, CROISE_Y.id]]);
      const r = await Promise.all([s.demande('GET', '/api/aujourdhui', { jeton: ugo }), s.demande('GET', '/api/aujourdhui', { jeton: vio })]);
      assert.deepEqual(r.map((x) => x.statut), [200, 200], `passe ${passe} : ${r.map((x) => x.texte.slice(0, 80)).join(' | ')}`);
      const lignes = (await base.admin.query<{ n: number }>(
        'SELECT count(*)::int AS n FROM journee_cercle WHERE cercle_id = ANY ($1::uuid[]) AND jour = $2', [[CROISE_X.id, CROISE_Y.id], NOV(21)])).rows[0];
      assert.equal(lignes?.n, 2);
    }
  });
});
