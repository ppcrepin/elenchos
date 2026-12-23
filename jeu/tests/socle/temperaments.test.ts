// Les tempéraments du dimanche (règle 13, R9 ; src/serveur/temperaments.ts, lot 1 du jeu entier), sur une base d'essai
// inventée de 60 jours de textes (du jeudi 22 octobre au dimanche 20 décembre 2026), dans les deux modes de la base, par
// le vrai module du jeu et ses vraies règles de cloisonnement. Chaque cas a son cercle et ses joueurs : un cas, une
// cause. Ce qui est vérifié :
// - la fenêtre de 56 jours (textes du dimanche − 56 au samedi), réponse en retard comprise ; ni le texte du dimanche,
//   ni un texte plus ancien, ni les réponses d'entrée ;
// - les 20 réponses (19 ne suffisent pas) ;
// - la première réponse vieille de 56 jours au moins : pour la personne, 56 jours oui, 55 non, et une première réponse
//   plus ancienne que la fenêtre, oui ; dans le cercle, l'arrivée à 17h59 le jour − 56 oui, à 18h30 non, même avec des
//   réponses plus anciennes ailleurs ; et la lecture prudente de l'en-tête du module (une entrée ancienne sans texte du
//   jour ne suffit pas) ;
// - les seuils de L'Original par taille : 2/5 à trois, 1/3 à quatre (un membre muet compte), 1/4 à cinq ; à six, deux
//   membres d'accord sont « au plus un tiers » ; Le Pont à six textes partagés et 1/4, pas à cinq ;
// - la marge des 4 sur 5 : gardé pile à 4/5 du seuil (son `depuis` reste), perdu juste en dessous, jamais obtenu entre les
//   deux sans l'avoir eu, perdu quand « Qui » n'est plus rempli ; pour L'Original comme pour Le Tranché ; deux tenus,
//   l'un perdu : l'autre reste ;
// - les membres comptés : seulement ceux qui l'étaient à la fermeture d'un texte (lecture C), un membre arrivé à 18h00
//   pile n'y étant pas ; un membre arrivé au dimanche 18h00 pile n'entre pas dans la taille (lecture B) ;
// - deux cercles qui partagent un joueur écrivent le même Mesuré ou Tranché, sans rien effacer l'un de l'autre ; rejoué,
//   le calcul ne change plus rien ; un membre ne lit rien des tempéraments d'un cercle qui n'est pas le sien ;
// - un départ en même temps qu'un figeage, dans les deux ordres : le figeage n'échoue pas, et aucune ligne du partant ne
//   reste (le verrou du cercle) ;
// - les refus : un joueur qui n'est pas membre, avant le dimanche 18h, au dimanche suivant 18h ou après, un jour qui
//   n'est pas un dimanche, une réponse qui ne s'ouvre pas ;
// - les deux lectures : par cercle (l'ordre sous un visage) et par personne (l'ordre de Moi, les noms des cercles), et
//   seulement le joueur déclaré pour la seconde.
// Joueurs, textes et réponses sont inventés.

import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { enTransaction } from '../../src/base/connexion.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { membresDuCercle } from '../../src/serveur/routes/cercles.ts';
import { figerLesTemperaments, temperamentsDeLaPersonne, temperamentsDuCercle } from '../../src/serveur/temperaments.ts';
import { baseDeTest, CLE_REPONSES_TEST, empreinteDe, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';

// ------------------------------------------------------------------------------------------------------------------
// Le calendrier : 60 textes du jour, T101 (jour − 59) à T160 (le dimanche). « k » compte les jours avant le dimanche :
// la fenêtre est k = 1 à 56 ; k = 0 est le texte du dimanche, révélé le lundi.

const D = '2026-12-20';
const D7 = '2026-12-13'; // le dimanche d'avant : le `depuis` des tempéraments déjà tenus
const LUNDI = ajouterJours(D, 1);
const SUIVANT = ajouterJours(D, 7); // le dimanche suivant
const jour = (k: number): string => ajouterJours(D, -k);
const texte = (k: number): string => `T${160 - k}`;
const A_PARIS = (j: string, h: number, m = 0, s = 0): Date => new Date(instantParis(j, h, m).getTime() + s * 1000);
const FIGEAGE = A_PARIS(D, 18, 10);
const ANCIEN = A_PARIS(jour(59), 8);
const TENSIONS = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'] as const;
/** Une autre clé que celle des réponses : une réponse chiffrée avec elle ne s'ouvre pas. */
const CLE_ETRANGERE = randomBytes(32);

type Pos = 1 | 2 | 3 | 4 | 5;
/** Des positions par jour : [k de, k à, position], k de ≤ k à. */
type Morceau = readonly [number, number, Pos];
type Plan = {
  readonly morceaux: readonly Morceau[]; readonly aussi?: readonly (readonly [number, Pos])[]; readonly retard?: readonly number[];
  readonly entree?: Pos; readonly illisible?: readonly number[];
};

const p = (...morceaux: Morceau[]): Plan => ({ morceaux });

/** Les joueurs et leurs réponses. Un joueur répond une fois par texte, pour tous ses cercles (règle 3). */
const PLANS: Record<string, Plan> = {
  // --- Personnes : Le Mesuré et Le Tranché -------------------------------------------------------------------------
  // Ana : 7 Neutre sur 21, pile 1/3, dont k = 56 et k = 1 (en retard) ; autour, des Favorable au jour − 57, au texte du
  // dimanche et aux trois textes d'entrée. Un seul d'entre eux compté à tort, ou une de ses Neutre oubliée, la ferait
  // passer sous 1/3.
  ana: { morceaux: [[2, 9, 4], [11, 16, 4]], aussi: [[56, 3], [50, 3], [40, 3], [30, 3], [20, 3], [10, 3], [1, 3], [57, 4], [0, 4]], retard: [1], entree: 4 },
  vingt: p([56, 56, 5], [1, 9, 5], [10, 19, 4]), // 20 réponses, 10 « Très » : Le Tranché ; première à 56 jours
  dixNeuf: p([56, 56, 5], [1, 18, 5]), // 19 réponses, toutes « Très »
  jeune: p([36, 55, 5]), // arrivé le jour − 55 : première réponse à 55 jours
  entreeAncienne: { morceaux: [[36, 55, 5]], entree: 5 }, // arrivé il y a 59 jours, mais premier texte du jour à 55
  garde: p([56, 56, 5], [1, 7, 5], [8, 19, 4]), // 8 sur 20 = 2/5 = 4/5 × 1/2 ; tenait Le Tranché
  perd: p([56, 56, 5], [1, 6, 5], [7, 19, 4]), // 7 sur 20 ; tenait Le Tranché
  sansPrecedent: p([56, 56, 5], [1, 8, 5], [9, 19, 4]), // 9 sur 20, entre 2/5 et 1/2, sans l'avoir tenu
  perdQui: p([56, 56, 3], [1, 18, 3]), // tout Neutre, mais 19 réponses ; tenait Le Mesuré
  vieux: p([58, 58, 4], [1, 10, 5], [11, 20, 4]), // première réponse au jour − 58, aucune au jour − 56 ; 10 « Très » sur 20
  deux: p([56, 56, 5], [1, 19, 5]), // tenait Le Mesuré et Le Tranché ; garde Le Tranché, perd Le Mesuré (aucun Neutre)
  f1: p(),
  // --- Trois : seuil 2/5 -----------------------------------------------------------------------------------------
  A3: p([1, 8, 1], [9, 15, 5], [16, 20, 4]), // seul de son côté 8 fois sur 20
  B3: p([1, 8, 5], [9, 15, 1], [16, 20, 4]), // 7 fois sur 20
  C3: p([1, 15, 5], [16, 20, 4]),
  // --- Quatre, dont un muet : seuil 1/3 ---------------------------------------------------------------------------
  A4: p([1, 7, 1], [8, 13, 5], [14, 21, 4]), // 7 sur 21
  B4: p([1, 7, 5], [8, 13, 1], [14, 21, 4]), // 6 sur 21
  C4: p([1, 13, 5], [14, 21, 4]),
  S4: p(), // en pause : aucune réponse, mais membre
  // --- Cinq : seuil 1/4, marge 1/5 --------------------------------------------------------------------------------
  A5: p([1, 5, 1], [6, 13, 5], [14, 20, 4]), // 5 sur 20
  B5: p([1, 5, 5], [6, 9, 1], [10, 13, 5], [14, 20, 4]), // 4 sur 20, sans l'avoir tenu
  C5: p([1, 9, 5], [10, 13, 1], [14, 20, 4]), // 4 sur 20 = 1/5 = 4/5 × 1/4 ; tenait L'Original, et Le Pont (aucun Neutre)
  D5: p([1, 13, 5], [14, 20, 4]), // jamais seul ; tenait L'Original
  E5: p([1, 13, 5], [14, 20, 4]),
  // --- Six : deux d'accord, 2 sur 6 = au plus un tiers ---------------------------------------------------------------
  A6: p([1, 5, 1], [6, 20, 4]),
  B6: p([1, 5, 1], [6, 20, 4]),
  C6: p([1, 5, 5], [6, 20, 4]),
  D6: p([1, 5, 5], [6, 20, 4]),
  E6: p([1, 5, 5], [6, 20, 4]),
  F6: p([1, 5, 5], [6, 20, 4]),
  // --- Le Pont : 2 Neutre sur 8 textes partagés --------------------------------------------------------------------
  P1: p([1, 2, 3], [3, 20, 4]),
  Q1: p([1, 8, 1], [9, 20, 4]),
  R1: p([1, 8, 5], [9, 20, 4]),
  S1: p([1, 20, 4]),
  // --- Le Pont : seulement 5 textes partagés -----------------------------------------------------------------------
  P2: p([1, 5, 3], [6, 20, 4]),
  Q2: p([1, 5, 1], [6, 20, 4]),
  R2: p([1, 5, 5], [6, 20, 4]),
  S2: p([1, 20, 4]),
  // --- Arrivée : N entre le jour − 56 à 18h00 pile, à la fermeture du texte de ce jour, auquel il a répondu -------------
  Aa: p([50, 56, 1], [36, 49, 4]), // seul 7 fois sur 21, si la réponse de N au jour − 56 ne compte pas ici
  Ba: p([50, 56, 5], [36, 49, 4]),
  Ca: p([50, 56, 5], [36, 49, 4]),
  Na: p([56, 56, 1], [50, 55, 5], [36, 49, 4]),
  // --- Nouveau : N1 arrivé le jour − 56 à 18h30, N2 à 17h59 ; tous deux répondaient ailleurs depuis le jour − 59 -------
  N1: p([57, 59, 4], [46, 55, 1], [36, 45, 5]),
  N2: p([57, 59, 4], [46, 55, 5], [36, 45, 1]),
  An: p([36, 55, 5]),
  Bn: p([36, 55, 5]),
  Cn: p([36, 55, 5]),
  // --- Dimanche : Z entre le dimanche à 18h00 pile ; le cercle est figé le lundi à midi -----------------------------
  Ad: p([1, 7, 1], [8, 20, 4]), // 7 sur 20 : 0,35, sous 2/5 (trois membres au dimanche), au-dessus de 1/3 (quatre)
  Bd: p([1, 7, 5], [8, 20, 4]),
  Cd: p([1, 7, 5], [8, 20, 4]),
  Zd: p(),
  // --- Deux cercles, un joueur partagé -----------------------------------------------------------------------------
  P: p([56, 56, 5], [1, 10, 5], [11, 20, 2]), // Le Tranché (11 sur 21) ; seul de son côté dans Double-A, jamais dans Double-B
  X1: p([56, 56, 1], [1, 10, 1], [11, 20, 2]),
  X2: p([56, 56, 1], [1, 10, 1], [11, 20, 2]),
  Y1: p([56, 56, 5], [1, 10, 5], [11, 20, 2]),
  Y2: p([56, 56, 5], [1, 10, 5], [11, 20, 2]),
  // --- Un départ en même temps qu'un figeage : Pd1 et Pd2 quittent leur seul cercle -----------------------------------
  Pd1: p([56, 56, 5], [1, 19, 5]), // Le Tranché à obtenir ; tenait Le Mesuré, à perdre
  Ud1: p([1, 20, 4]),
  Vd1: p([1, 20, 4]),
  Pd2: p([56, 56, 5], [1, 19, 5]), // Le Tranché à obtenir
  Ud2: p([1, 20, 4]),
  Vd2: p([1, 20, 4]),
  // --- Une réponse qui ne s'ouvre pas (chiffrée avec une autre clé), au texte du jour − 5 ---------------------------------
  I1: { morceaux: [[1, 21, 1]], illisible: [5] }, // seul de son côté sur ses 20 autres textes : L'Original, s'il était figé
  I2: p([1, 21, 5]),
  I3: p([1, 21, 5]),
  // --- Les lectures (tempéraments écrits directement) --------------------------------------------------------------
  L1: p(), L2: p(), L3: p(), L4: p(), L5: p(),
};

type Place = string | readonly [string, Date];
const CERCLES: Record<string, { readonly intitule: string | null; readonly places: readonly Place[] }> = {
  personnes: { intitule: 'Personnes-T13', places: ['ana', 'vingt', 'dixNeuf', ['jeune', A_PARIS(jour(55), 8)], 'entreeAncienne', 'garde', 'perd', 'sansPrecedent', 'perdQui'] },
  trois: { intitule: 'Trois-T13', places: ['A3', 'B3', 'C3'] },
  quatre: { intitule: 'Quatre-T13', places: ['A4', 'B4', 'C4', 'S4'] },
  cinq: { intitule: 'Cinq-T13', places: ['A5', 'B5', 'C5', 'D5', 'E5'] },
  six: { intitule: 'Six-T13', places: ['A6', 'B6', 'C6', 'D6', 'E6', 'F6'] },
  pont: { intitule: 'Pont-T13', places: ['P1', 'Q1', 'R1', 'S1'] },
  pont5: { intitule: 'Pont5-T13', places: ['P2', 'Q2', 'R2', 'S2'] },
  personnes2: { intitule: 'Personnes-Deux-T13', places: ['vieux', 'deux', 'f1'] },
  arrivee: { intitule: 'Arrivee-T13', places: ['Aa', 'Ba', 'Ca', ['Na', A_PARIS(jour(56), 18)]] },
  nouveau: { intitule: 'Nouveau-T13', places: ['An', 'Bn', 'Cn', ['N1', A_PARIS(jour(56), 18, 30)], ['N2', A_PARIS(jour(56), 17, 59)]] },
  dimanche: { intitule: 'Dimanche-T13', places: ['Ad', 'Bd', 'Cd', ['Zd', A_PARIS(D, 18)]] },
  illisible: { intitule: 'Illisible-T13', places: ['I1', 'I2', 'I3'] },
  depart1: { intitule: 'Depart-Un-T13', places: ['Pd1', 'Ud1', 'Vd1'] },
  depart2: { intitule: 'Depart-Deux-T13', places: ['Pd2', 'Ud2', 'Vd2'] },
  doubleA: { intitule: 'Double-A-T13', places: ['P', 'X1', 'X2'] },
  doubleB: { intitule: 'Double-B-T13', places: ['P', 'Y1', 'Y2'] },
  lecture1: { intitule: 'Lecture-Un-T13', places: ['L1', 'L2', 'L3'] },
  lecture2: { intitule: null, places: [['L1', A_PARIS(jour(58), 8)], 'L4', 'L5'] },
};

/** Les tempéraments déjà tenus avant le dimanche (la marge des 4/5), écrits le dimanche d'avant. */
const TENUS: readonly (readonly [string, 'original' | 'pont' | 'mesure' | 'tranche', string | null])[] = [
  ['garde', 'tranche', null], ['perd', 'tranche', null], ['perdQui', 'mesure', null],
  ['deux', 'mesure', null], ['deux', 'tranche', null], ['Pd1', 'mesure', null],
  ['C5', 'original', 'cinq'], ['C5', 'pont', 'cinq'], ['D5', 'original', 'cinq'],
];

/** Un départ, comme le fait « Quitter » (lot 7, routes/quitter.ts), dont la route n'est pas dans cette copie : le verrou
 *  du cercle, puis celui du joueur ; s'il quitte son dernier cercle, ses tempéraments de la personne ; puis sa place. */
async function partir(c: pg.ClientBase, joueur: string, cercle: string): Promise<void> {
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::text, 0))", [cercle]);
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('joueur:' || $1::text, 0))", [joueur]);
  const places = await c.query('SELECT 1 FROM membre WHERE joueur_id = $1', [joueur]);
  if (places.rowCount === 1) await c.query('DELETE FROM temperament WHERE joueur_id = $1', [joueur]);
  await c.query('DELETE FROM membre WHERE cercle_id = $1 AND joueur_id = $2', [cercle, joueur]);
}

const attendre = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

type Monde = {
  readonly joueurs: Map<string, Joueur>;
  readonly cercles: Map<string, string>;
  /** « cercle:nom » → identifiant de membre. */
  readonly membres: Map<string, string>;
};

async function construire(base: BaseDeTest): Promise<Monde> {
  const a = base.admin;
  await a.query("INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)", [empreinteDe('carte-T13')]);
  for (const [i, id] of ['T01', 'T02', 'T03'].entries()) {
    await a.query("INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ($1, 'entree', $2, 0, '{}', $3)",
      [id, TENSIONS[i], empreinteDe(id)]);
  }
  for (let k = 59; k >= 0; k--) {
    await a.query("INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ($1, 'jour', $2, $3, '{}', $4)",
      [texte(k), TENSIONS[k % 8], k % 2, empreinteDe(texte(k))]);
    await a.query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [jour(k), texte(k)]);
  }
  const joueurs = new Map<string, Joueur>();
  for (const nom of Object.keys(PLANS)) joueurs.set(nom, await nouveauJoueur(base, `${nom}-T13`, 'X'));
  const cercles = new Map<string, string>();
  const membres = new Map<string, string>();
  for (const [cle, k] of Object.entries(CERCLES)) {
    const id = (await a.query<{ id: string }>(
      "INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES (gen_random_uuid(), $1, 'T01', 'T02', 'T03') RETURNING id::text",
      [k.intitule])).rows[0]?.id as string;
    cercles.set(cle, id);
    for (const [i, place] of k.places.entries()) {
      const [nom, arrive] = typeof place === 'string' ? [place, new Date(ANCIEN.getTime() + i * 1000)] : place;
      const m = (await a.query<{ id: string }>(
        `INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)
         RETURNING id::text`, [id, joueurs.get(nom)?.id, String.fromCharCode(65 + i), i === 0, arrive])).rows[0]?.id as string;
      membres.set(`${cle}:${nom}`, m);
    }
  }
  // Les réponses, en une transaction.
  const c = await a.connect();
  try {
    await c.query('BEGIN');
    for (const [nom, plan] of Object.entries(PLANS)) {
      const j = joueurs.get(nom) as Joueur;
      const positions = new Map<number, Pos>();
      for (const [de, aK, pos] of plan.morceaux) for (let k = de; k <= aK; k++) positions.set(k, pos);
      for (const [k, pos] of plan.aussi ?? []) positions.set(k, pos);
      for (const [k, pos] of positions) {
        await c.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, en_retard, consentement_id) VALUES ($1, $2, $3, $4, $5, $6)',
          [j.id, texte(k), 'jour', chiffrerReponse((plan.illisible ?? []).includes(k) ? CLE_ETRANGERE : CLE_REPONSES_TEST, j.id, texte(k),
            { position: pos, raison: 1 }),
            (plan.retard ?? []).includes(k), j.consentement]);
      }
      if (plan.entree !== undefined) {
        for (const t of ['T01', 'T02', 'T03']) {
          await c.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'entree', $3, $4)",
            [j.id, t, chiffrerReponse(CLE_REPONSES_TEST, j.id, t, { position: plan.entree, raison: 1 }), j.consentement]);
        }
      }
    }
    await c.query('COMMIT');
  } finally {
    c.release();
  }
  for (const [nom, sorte, cercle] of TENUS) {
    if (cercle === null) {
      await a.query('INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3)', [sorte, joueurs.get(nom)?.id, D7]);
    } else {
      await a.query('INSERT INTO temperament (id, sorte, cercle_id, membre_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3, $4)',
        [sorte, cercles.get(cercle), membres.get(`${cercle}:${nom}`), D7]);
    }
  }
  return { joueurs, cercles, membres };
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Les tempéraments du dimanche (règle 13), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    const j = (nom: string): Joueur => m.joueurs.get(nom) as Joueur;
    const k = (cle: string): string => m.cercles.get(cle) as string;
    const commeJoueur = <T>(nom: string, travail: (c: pg.PoolClient) => Promise<T>, instant = FIGEAGE): Promise<T> =>
      enTransaction(base.module('jeu'), { joueur: j(nom).id, instant }, travail);
    const figer = (nom: string, cle: string, instant = FIGEAGE, dimanche = D): Promise<void> =>
      commeJoueur(nom, (c) => figerLesTemperaments(c, k(cle), dimanche, CLE_REPONSES_TEST), instant);
    /** Sous un visage, comme Le Cercle les lit : les membres que rend `membresDuCercle` au joueur déclaré, puis leur
     *  seul lecteur (revue du lot 4, constat 2). */
    const sousUnVisage = async (c: pg.PoolClient, nom: string, cle: string) =>
      temperamentsDuCercle(c, k(cle), await membresDuCercle(c, k(cle), j(nom).id));
    /** Ce que la table garde, lu par l'administrateur. */
    const tableEntiere = async (): Promise<string[]> => (await base.admin.query<{ l: string }>(
      `SELECT concat_ws('|', id, sorte, joueur_id, cercle_id, membre_id, depuis) AS l FROM temperament ORDER BY id`)).rows.map((r) => r.l);
    /** Par membre d'un cercle : L'Original et Le Pont de ce cercle. */
    const duCercle = async (cle: string): Promise<Record<string, string[]>> => {
      const r: Record<string, string[]> = {};
      for (const place of CERCLES[cle]?.places ?? []) {
        const nom = typeof place === 'string' ? place : place[0];
        r[nom] = (await base.admin.query<{ sorte: string }>("SELECT sorte FROM temperament WHERE membre_id = $1 ORDER BY sorte",
          [m.membres.get(`${cle}:${nom}`)])).rows.map((x) => x.sorte);
      }
      return r;
    };
    /** Pour la personne : Le Mesuré et Le Tranché, avec leur `depuis`. */
    const dePersonne = async (nom: string): Promise<string[]> => (await base.admin.query<{ l: string }>(
      "SELECT sorte || ' ' || depuis::text AS l FROM temperament WHERE joueur_id = $1 ORDER BY sorte", [j(nom).id])).rows.map((x) => x.l);

    before(async () => {
      base = await baseDeTest(mode);
      m = await construire(base);
      for (const [cle, premier] of [['personnes', 'ana'], ['personnes2', 'vieux'], ['trois', 'A3'], ['quatre', 'A4'], ['cinq', 'A5'],
        ['six', 'A6'], ['pont', 'P1'], ['pont5', 'P2'], ['arrivee', 'Aa'], ['nouveau', 'An']] as const) {
        await figer(premier, cle);
      }
      // Le planificateur fige le lundi à midi, au nom du premier arrivé (comme `figerLesTitresEnAttente`).
      await figer('Ad', 'dimanche', A_PARIS(LUNDI, 12));
    });
    after(async () => {
      await base?.fin();
    });

    describe('Le Mesuré et Le Tranché : la fenêtre, les 20 réponses, les 56 jours', () => {
      test('la fenêtre : du dimanche − 56 au samedi, en retard compris ; ni le texte du dimanche, ni avant, ni l’entrée', async () => {
        assert.deepEqual(await dePersonne('ana'), [`mesure ${D}`]);
      });
      test('20 réponses suffisent, 19 non', async () => {
        assert.deepEqual(await dePersonne('vingt'), [`tranche ${D}`]);
        assert.deepEqual(await dePersonne('dixNeuf'), []);
      });
      test('une première réponse vieille de 56 jours, oui ; de 55, non', async () => {
        assert.deepEqual(await dePersonne('vingt'), [`tranche ${D}`], 'première réponse au texte du jour − 56');
        assert.deepEqual(await dePersonne('jeune'), [], 'première réponse au texte du jour − 55');
      });
      test('lecture E : une entrée ancienne ne date pas la première réponse ; le premier texte du jour, si', async () => {
        assert.deepEqual(await dePersonne('entreeAncienne'), []);
      });
      test('une première réponse plus ancienne que la fenêtre, sans réponse au jour − 56 : ancienne', async () => {
        assert.deepEqual(await dePersonne('vieux'), [`tranche ${D}`]);
      });
    });

    describe('La marge des 4 sur 5', () => {
      test('Le Tranché gardé pile aux 4/5 du seuil : son « depuis » ne change pas', async () => {
        assert.deepEqual(await dePersonne('garde'), [`tranche ${D7}`]);
      });
      test('perdu juste en dessous ; jamais obtenu entre les deux sans l’avoir tenu', async () => {
        assert.deepEqual(await dePersonne('perd'), []);
        assert.deepEqual(await dePersonne('sansPrecedent'), []);
      });
      test('perdu quand « Qui » n’est plus rempli, même tout Neutre', async () => {
        assert.deepEqual(await dePersonne('perdQui'), []);
      });
      test('deux tenus, un seul perdu : l’autre reste, « depuis » compris (personne, puis cercle)', async () => {
        assert.deepEqual(await dePersonne('deux'), [`tranche ${D7}`]);
        assert.deepEqual((await base.admin.query<{ l: string }>("SELECT sorte || ' ' || depuis::text AS l FROM temperament WHERE membre_id = $1",
          [m.membres.get('cinq:C5')])).rows.map((x) => x.l), [`original ${D7}`]);
      });
      test('L’Original : obtenu pile au seuil, gardé pile à la marge, perdu dessous, pas obtenu à la marge', async () => {
        assert.deepEqual(await duCercle('cinq'), { A5: ['original'], B5: [], C5: ['original'], D5: [], E5: [] });
        const depuis = (await base.admin.query<{ membre: string; depuis: string }>(
          "SELECT membre_id::text AS membre, depuis::text FROM temperament WHERE cercle_id = $1", [k('cinq')])).rows;
        assert.deepEqual(new Map(depuis.map((x) => [x.membre, x.depuis])),
          new Map([[m.membres.get('cinq:A5'), D], [m.membres.get('cinq:C5'), D7]]));
      });
    });

    describe('L’Original et Le Pont : les seuils par taille', () => {
      test('trois membres : 2/5', async () => {
        assert.deepEqual(await duCercle('trois'), { A3: ['original'], B3: [], C3: [] });
      });
      test('quatre membres, dont un qui ne répond pas : 1/3 (la taille compte les membres en pause)', async () => {
        assert.deepEqual(await duCercle('quatre'), { A4: ['original'], B4: [], C4: [], S4: [] });
      });
      test('six membres : deux membres d’accord sont « au plus un tiers »', async () => {
        assert.deepEqual(await duCercle('six'), { A6: ['original'], B6: ['original'], C6: [], D6: [], E6: [], F6: [] });
      });
      test('Le Pont : 2 Neutre sur 8 textes partagés, oui ; sur 5 textes partagés, non', async () => {
        assert.deepEqual(await duCercle('pont'), { P1: ['pont'], Q1: ['original'], R1: [], S1: [] });
        assert.deepEqual(await duCercle('pont5'), { P2: [], Q2: [], R2: [], S2: [] });
      });
    });

    describe('Qui compte dans le cercle', () => {
      test('lecture C : une réponse donnée avant d’entrer ne compte pas dans le cercle, même entré à 18h00 pile', async () => {
        assert.deepEqual(await duCercle('arrivee'), { Aa: ['original'], Ba: [], Ca: [], Na: [] });
      });
      test('dans le cercle, l’arrivée date la première réponse : 17h59 le jour − 56, oui ; 18h30, non', async () => {
        assert.deepEqual(await duCercle('nouveau'), { An: [], Bn: [], Cn: [], N1: [], N2: ['original'] });
      });
      test('lecture B : un membre arrivé au dimanche 18h00 pile n’entre pas dans la taille', async () => {
        assert.deepEqual(await duCercle('dimanche'), { Ad: [], Bd: [], Cd: [], Zd: [] });
      });
    });

    describe('Deux cercles, un même joueur ; rejoué ; le cloisonnement', () => {
      let apresA: string[] = [];
      test('Double-A : Le Tranché de la personne, L’Original de ce cercle', async () => {
        await figer('X1', 'doubleA');
        assert.deepEqual(await dePersonne('P'), [`tranche ${D}`]);
        assert.deepEqual(await duCercle('doubleA'), { P: ['original'], X1: [], X2: [] });
        apresA = await tableEntiere();
      });
      test('Double-B, figé ensuite par un membre qui ne voit pas Double-A : rien de Double-A ne bouge', async () => {
        await figer('Y1', 'doubleB');
        assert.deepEqual(await dePersonne('P'), [`tranche ${D}`]);
        assert.deepEqual(await duCercle('doubleB'), { P: [], Y1: [], Y2: [] });
        const apresB = await tableEntiere();
        assert.deepEqual(apresA.filter((l) => !apresB.includes(l)), [], 'aucune ligne d’avant n’a changé ni disparu');
      });
      test('rejoué, dans un cercle puis dans l’autre, par d’autres membres : la table ne change plus', async () => {
        const avant = await tableEntiere();
        await figer('X2', 'doubleA');
        await figer('Y2', 'doubleB');
        await figer('B5', 'cinq');
        await figer('dixNeuf', 'personnes');
        assert.deepEqual(await tableEntiere(), avant);
      });
      test('sous un visage : ce cercle, et la personne ; rien de l’autre cercle', async () => {
        const vuParY1 = await commeJoueur('Y1', (c) => sousUnVisage(c, 'Y1', 'doubleB'));
        assert.deepEqual(vuParY1.get(m.membres.get('doubleB:P') as string), ['tranche']);
        const vuParX1 = await commeJoueur('X1', (c) => sousUnVisage(c, 'X1', 'doubleA'));
        assert.deepEqual(vuParX1.get(m.membres.get('doubleA:P') as string), ['original', 'tranche']);
        const autreCercle = await commeJoueur('Y1', async (c) => (await c.query<{ n: number }>(
          'SELECT count(*)::int AS n FROM temperament WHERE cercle_id = $1', [k('doubleA')])).rows[0]?.n);
        assert.equal(autreCercle, 0, 'la base ne rend rien de Double-A à un membre de Double-B');
        assert.equal((await commeJoueur('Y1', (c) => sousUnVisage(c, 'Y1', 'doubleA'))).size, 0);
      });
    });

    describe('Un départ en même temps qu’un figeage (le verrou du cercle)', () => {
      /** Une transaction ouverte à la main, tenue jusqu'à `fin`, pour placer l'autre au milieu. */
      const ouvrir = async (nom: string): Promise<{ c: pg.PoolClient; fin: (ok: boolean) => Promise<void> }> => {
        const c = await base.module('jeu').connect();
        await c.query('BEGIN');
        await c.query("SELECT set_config('elenchos.joueur', $1, true), set_config('elenchos.instant', $2, true)",
          [j(nom).id, FIGEAGE.toISOString()]);
        return { c, fin: async (ok) => { try { await c.query(ok ? 'COMMIT' : 'ROLLBACK'); } finally { c.release(); } } };
      };
      const lignesDe = async (nom: string, cle: string): Promise<number> => (await base.admin.query<{ n: number }>(
        'SELECT count(*)::int AS n FROM temperament WHERE joueur_id = $1 OR membre_id = $2',
        [j(nom).id, m.membres.get(`${cle}:${nom}`)])).rows[0]?.n ?? -1;

      test('le départ d’abord, en vol : le figeage l’attend, puis réussit sans rien écrire du partant', async () => {
        assert.equal(await lignesDe('Pd1', 'depart1'), 1, 'son Mesuré, avant');
        const depart = await ouvrir('Pd1');
        let figeage: Promise<void> | null = null;
        let ok = false;
        try {
          await partir(depart.c, j('Pd1').id, k('depart1'));
          let fini = false;
          figeage = figer('Ud1', 'depart1').then(() => { fini = true; });
          await attendre(400);
          assert.equal(fini, false, 'le figeage attend la fin du départ');
          ok = true;
        } finally {
          await depart.fin(ok);
          if (!ok) await figeage?.catch(() => undefined);
        }
        await figeage; // ne lève pas
        assert.equal(await lignesDe('Pd1', 'depart1'), 0);
      });
      test('le figeage d’abord, en vol : le départ l’attend, puis efface ce qu’il a écrit', async () => {
        const figeage = await ouvrir('Ud2');
        let depart: Promise<void> | null = null;
        let ok = false;
        try {
          await figerLesTemperaments(figeage.c, k('depart2'), D, CLE_REPONSES_TEST);
          assert.deepEqual((await figeage.c.query<{ sorte: string }>('SELECT sorte FROM temperament WHERE joueur_id = $1',
            [j('Pd2').id])).rows.map((x) => x.sorte), ['tranche'], 'écrit par le figeage, pas encore validé');
          let fini = false;
          depart = enTransaction(base.module('jeu'), { joueur: j('Pd2').id, instant: FIGEAGE },
            (c) => partir(c, j('Pd2').id, k('depart2'))).then(() => { fini = true; });
          await attendre(400);
          assert.equal(fini, false, 'le départ attend la fin du figeage');
          ok = true;
        } finally {
          await figeage.fin(ok);
          if (!ok) await depart?.catch(() => undefined);
        }
        await depart;
        assert.equal(await lignesDe('Pd2', 'depart2'), 0);
      });
    });

    describe('Les refus', () => {
      test('un joueur qui n’est pas membre du cercle : refusé, rien d’écrit', async () => {
        const avant = await tableEntiere();
        await assert.rejects(figer('Y1', 'doubleA'), /pas membre/);
        await assert.rejects(figer('Zd', 'trois'), /pas membre/);
        assert.deepEqual(await tableEntiere(), avant);
      });
      test('avant le dimanche 18h, refusé ; un jour qui n’est pas un dimanche, refusé', async () => {
        await assert.rejects(figer('A3', 'trois', A_PARIS(D, 17, 59, 59)), /pas encore révélé/);
        await assert.rejects(figer('A3', 'trois', FIGEAGE, jour(1)), /pas un dimanche/);
      });
      test('au dimanche suivant 18h ou après, refusé, rien d’écrit : un dimanche passé ne défait pas le plus récent', async () => {
        const avant = await tableEntiere();
        await assert.rejects(figer('A3', 'trois', FIGEAGE, D7), /dimanche suivant/, 'le dimanche d’avant, figé ce dimanche à 18h10');
        await assert.rejects(figer('A3', 'trois', A_PARIS(SUIVANT, 18)), /dimanche suivant/, 'ce dimanche, figé le suivant à 18h00');
        assert.deepEqual(await tableEntiere(), avant);
        await figer('A3', 'trois', A_PARIS(SUIVANT, 17, 59, 59)); // le dernier instant permis
        assert.deepEqual(await tableEntiere(), avant);
      });
      test('une réponse qui ne s’ouvre pas : refusé, rien d’écrit', async () => {
        const avant = await tableEntiere();
        await assert.rejects(figer('I2', 'illisible'), /ne s’ouvre pas/);
        assert.deepEqual(await tableEntiere(), avant);
      });
      test('dans une transaction en lecture seule, l’écriture échoue (une lecture doit dire « figerUnCalcul »)', async () => {
        await base.admin.query("DELETE FROM temperament WHERE cercle_id = $1", [k('trois')]);
        await assert.rejects(enTransaction(base.module('jeu'), { joueur: j('A3').id, instant: FIGEAGE },
          (c) => figerLesTemperaments(c, k('trois'), D, CLE_REPONSES_TEST), { lectureSeule: true }), /read-only|lecture seule/);
        assert.deepEqual(await duCercle('trois'), { A3: [], B3: [], C3: [] });
        await figer('A3', 'trois');
        assert.deepEqual(await duCercle('trois'), { A3: ['original'], B3: [], C3: [] });
      });
    });

    describe('Les lectures', () => {
      before(async () => {
        const ecrire = (sorte: string, nom: string, cle: string | null) => cle === null
          ? base.admin.query('INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3)', [sorte, j(nom).id, D])
          : base.admin.query('INSERT INTO temperament (id, sorte, cercle_id, membre_id, depuis) VALUES (gen_random_uuid(), $1, $2, $3, $4)',
            [sorte, k(cle), m.membres.get(`${cle}:${nom}`), D]);
        // Dans le désordre, exprès.
        await ecrire('tranche', 'L1', null);
        await ecrire('pont', 'L1', 'lecture1');
        await ecrire('original', 'L1', 'lecture2');
        await ecrire('mesure', 'L1', null);
        await ecrire('original', 'L1', 'lecture1');
        await ecrire('tranche', 'L2', null);
        await ecrire('pont', 'L2', 'lecture1');
      });
      test('par cercle : chaque membre, dans l’ordre d’arrivée ; L’Original, Le Pont, Le Mesuré, Le Tranché', async () => {
        const vu = await commeJoueur('L3', (c) => sousUnVisage(c, 'L3', 'lecture1'));
        assert.deepEqual([...vu], [
          [m.membres.get('lecture1:L1'), ['original', 'pont', 'mesure', 'tranche']],
          [m.membres.get('lecture1:L2'), ['pont', 'tranche']],
          [m.membres.get('lecture1:L3'), []],
        ]);
        // L3 ne lit rien de l'autre cercle.
        assert.equal((await commeJoueur('L3', (c) => sousUnVisage(c, 'L3', 'lecture2'))).size, 0);
      });
      test('par cercle, lu par un membre des deux cercles : Le Pont de l’un ne passe pas sous le visage de l’autre', async () => {
        const vu = await commeJoueur('L1', (c) => sousUnVisage(c, 'L1', 'lecture2'));
        assert.deepEqual([...vu], [
          [m.membres.get('lecture2:L4'), []],
          [m.membres.get('lecture2:L5'), []],
          [m.membres.get('lecture2:L1'), ['original', 'mesure', 'tranche']],
        ]);
      });
      test('par personne : l’ordre de Moi, le nom du cercle (vide sans nom), dans l’ordre d’entrée', async () => {
        assert.deepEqual(await commeJoueur('L1', (c) => temperamentsDeLaPersonne(c, j('L1').id)), [
          { temperament: 'original', cercle: 'Lecture-Un-T13' },
          { temperament: 'original', cercle: '' },
          { temperament: 'pont', cercle: 'Lecture-Un-T13' },
          { temperament: 'mesure', cercle: null },
          { temperament: 'tranche', cercle: null },
        ]);
      });
      test('par personne : seulement le joueur déclaré, jamais un proche', async () => {
        await assert.rejects(commeJoueur('L1', (c) => temperamentsDeLaPersonne(c, j('L2').id)), /joueur déclaré/);
      });
    });
  });
}
