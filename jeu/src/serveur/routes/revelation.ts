// La révélation de 18h et les titres du dimanche, la fiche d'un texte (CONTRAT.md, 2.9 ; règles 4, 10 à 12 ; D-011,
// D-024, D-025, D-065 point 4, D-067 ; R4, R5, R6 ; E1, E3, E4, E5). Travail 2-7 : seul auteur de ce fichier pendant
// l'étape 2. Le moteur des règles (src/regles/) fait les calculs (`redistribuer`, `avisDuCercle`, `titresDuDimanche`) ;
// ce module les branche sur la base, et ne réécrit aucune règle.
//
// Routes servies : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/fiche`.
// Parties fournies aux assemblages :
// - `aOuvrir`, pour `GET /api/etat` (etat.ts) : une révélation attend, et n'a pas encore été ouverte (E3) ;
// - `revoir`, pour `GET /api/aujourdhui` (aujourdhui.ts) : « Finir la révélation › », « Revoir la révélation › » ;
// - `vu`, pour `POST /api/vu` (vu.ts) : l'objet `revelation`, avec les compteurs « révélation ouverte » et « le soir
//   même » (D-066, point 4 ; ../mesures.ts).
// Et, pour le planificateur : `figerLesTitresEnAttente`, qui fige les titres du dernier dimanche avant le lundi 18h,
// même si personne n'ouvre le jeu (CONTRAT.md, partie 9, point 11).
//
// CE QUI SE RÉVÈLE, ET À QUI. La révélation tombée à 18h le jour d vaut du 18h au 18h suivant (CONTRAT.md, partie 3). Elle
// révèle les manches du jour de jeu d, qui devinaient le texte du jour de jeu d − 1 (« X »), fermé à 18h la veille. Elle
// a des étapes, dans l'ordre de D-011 et de la règle 10, ou n'existe pas (`rien_a_reveler`) :
// 1. les attributions, cercle par cercle, dans l'ordre d'entrée : les cartes de sa manche du jour d, si elle a été
//    ouverte (une manche jamais ouverte n'a pas de ligne en base, donc pas d'étape : R10) ;
// 2. le vote, si le joueur avait des cartes ou avait répondu à X (E1), avec l'avis de chacun de ses cercles qui compte
//    au moins trois réponses (D-025, règle 10, D-065 point 4) ;
// 3. les auteurs, dans le même cas ;
// 4. le dimanche, les titres de la semaine de chacun de ses cercles : Le Devin, Le Mystère, Le Fidèle, puis la surprise
//    de la semaine ; un titre sans titulaire n'a pas d'étape (R6).
// Les badges rares (3.2) et la phrase de la semaine (3.3e) viennent à l'étape 3 (plan-etape2.md, 2-7) : ce module n'en
// sert pas encore ; le contrat et l'application les portent déjà.
//
// Lectures tranchées ici (Game design ; proposées, à faire relire) :
// - « Un texte se répond, se devine et se révèle entre les mêmes personnes » (CONTRAT.md, partie 3), appliqué à ce que
//   montre la révélation. L'avis d'un cercle se montre à qui en était membre à la fermeture de X, ou y a deviné X (le
//   nouveau venu de D-039, qui joue la manche du jour de son arrivée). Les titres d'un cercle se montrent à qui en était
//   membre à 18h le dimanche. Sans cela, un joueur qui crée son compte le lundi matin tomberait, avant sa première
//   manche, sur les titres d'une semaine qu'il n'a pas jouée ;
// - les verdicts sont ceux que Deviner a écrits au geste (2-5 ; CONTRAT.md, partie 3), jamais rejugés ici : un départ
//   après 18h les a déjà ajustés dans la base (D-067 : un « jumeau » devient « juste ») ;
// - une carte dont le membre désigné est parti après 18h garde son verdict, et son pari vaut `parti` : ni pseudo, ni
//   « un ancien membre », ni « … avait répondu la même chose. » (D-067) ;
// - les points du jour se comptent sur les cartes encore là ; ceux de la semaine viennent des comptes tenus au geste
//   (`compte_semaine.points`), moins la part de la manche en cours, pas encore révélée (`pointsReveles` ; revue de code,
//   B2 : sinon le total bougerait avec chaque visage posé après 18h). Si l'auteur d'une carte révélée part après 18h,
//   sa carte part avec lui (règle 4 : « ses réponses partent avec lui ») et le point du jour disparaît de l'écran ;
//   celui de la semaine reste (« scores figés ») ;
// - les titres se figent à la première lecture de la révélation à partir de 18h10, et non 18h : une réponse en retard au
//   texte du dimanche, jusqu'à 18h10, compte pour Le Fidèle (règles 6 et 12). Entre 18h et 18h10, ils se calculent de la
//   même façon, sans être écrits ; seul Le Fidèle peut encore y gagner un titulaire. Le planificateur les fige au plus
//   tard avant le ménage du lundi (`figerLesTitresEnAttente`), le ménage du mardi effaçant les comptes d'attributions par
//   texte. Le tirage des départages est celui du serveur : rejoué, il rend le même titulaire (R6) ;
// - « éveillé » le dimanche : la ligne de `journee_cercle` si elle existe (../eveil.ts, lot 2, l'écrit avec la pause, à
//   la première lecture d'Aujourd'hui à partir du samedi 18h11) ; sinon, ici encore sans la pause, trois membres
//   arrivés avant la fermeture du texte du samedi. Le lot 3 remplace ce calcul par `eveilleLeDimanche` (../eveil.ts),
//   celui de Deviner. Un cercle qui dormait n'a pas de titres (règle 5), Le Fidèle compris ;
// - Le Fidèle se lit dans les comptes tenus à chaque réponse (`compte_semaine.textes_repondus`, 2-6), qui ne comptent un
//   texte que dans les cercles où le joueur était membre à sa fermeture : sept, ce sont les sept textes de la semaine ;
// - l'identifiant d'une étape dit ce qui la place (le cercle et le rang de la carte, ou le titre), pour qu'une étape
//   disparue (un départ) se remplace par la suivante (E3 ; CONTRAT.md, 2.9). Il ne dit rien que le joueur ne sache déjà ;
// - « Finir la révélation › » tant que la révélation n'a pas été lue jusqu'à 2.7f ; « Revoir la révélation › » ensuite.
//
// La fiche d'un texte (5.4) : un texte du calendrier déjà ouvert, ou un texte d'entrée auquel le joueur a répondu, se
// lit ; avant la révélation, seulement le texte et la réponse du joueur (P-26). Un texte à venir ou de réserve :
// `pas_encore_revele` ; un identifiant inconnu : `introuvable`.

import type pg from 'pg';
import type {
  AvisCercle, CarteRevelee, CercleCourt, EtapeRevelation, Fiche, IdTexte, Position, RaisonAffichee, RangRaison, ReponseAffichee,
  Revelation, Titre, Verdict, Visage,
} from '../../contrat.ts';
import { ajouterCompteur } from '../../base/totaux.ts';
import { REGLES } from '../../regles/constantes.ts';
import { jourDeJeu as jourDuMoteur, jourSemaine } from '../../regles/heure.ts';
import {
  avisDuCercle, creerTirage, redistribuer, titresDuDimanche, type ComptesAuteur, type ComptesDevineur, type ComptesTexte,
  type Hasard, type Jour, type MembreCercle, type Niveau, type ReponseMoteur,
} from '../../regles/index.ts';
import { dechiffrerPourquoi, dechiffrerReponse, deriverCle } from '../crypto.ts';
import { ajouterJours, dimancheDeLaSemaine, fermetureDuJour, jourDeDateISO, jourDeJeu, partiesParis } from '../horloge.ts';
import { typeErreur, type Journal } from '../journal.ts';
import { ouverteLeSoirMeme } from '../mesures.ts';
import {
  dateCourte, deputeDeLaFiche, pourCommencer, proposePar, reveleLe, taRaison, typographier, voteAffiche, voteEtAuteursA,
} from '../phrases.ts';
import { champsExacts, rien, type Contexte } from '../routeur.ts';
import {
  jourARepondre, jourDuTexte, lireTexte, raisonDeRang, raisonsAffichees, raisonsDansLOrdre, revelationDuTexte, texteDuJour,
  texteNomme, type TexteGarde,
} from '../textes.ts';
import { aLHeure, avecSession, commeJoueurDesigne, commeLeJoueur, type ContexteAvecSession } from '../transaction.ts';
import type { PartieRevoir } from './aujourdhui.ts';
import type { DependancesRoutes } from './commun.ts';
import type { TableDuModule } from './index.ts';
import type { GestesVu } from './vu.ts';

const ID_TEXTE = /^T[0-9]{2,4}$/;
const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
/** Une étape telle que l'application la renvoie (la forme de `reprise_revelation.etape`, migration 0001). */
const ETAPE = /^[A-Za-z0-9_-]{1,64}$/;
const TITRES: readonly Titre[] = ['devin', 'mystere', 'fidele'];

// --- Le moment ---------------------------------------------------------------------------------------------------

/** Le jour de jeu dont les manches se révèlent à cet instant : celui qui a fini au dernier 18h. */
export function jourRevele(maintenant: Date): string {
  return ajouterJours(jourDeJeu(maintenant), -1);
}

/** Vrai si le jour de jeu (« AAAA-MM-JJ ») est un dimanche : ses titres tombent à sa fin (règle 12). */
const estDimanche = (jour: string): boolean => jourSemaine(jourDeDateISO(jour)) === 6;

/** Les titres d'un dimanche se figent à partir de 18h10 : la fin du retard permis au texte du dimanche (règle 6). */
export function titresFigeables(dimanche: string, maintenant: Date): boolean {
  return maintenant.getTime() >= fermetureDuJour(dimanche).getTime() + REGLES.retardMs;
}

/** Le tirage du serveur, celui de Deviner : sa graine vient du secret de session (crypto.ts, « tirage » ; P-26). */
export function tirageDuServeur(secretSession: Buffer | null): Hasard {
  if (secretSession === null) throw new Error('révélation : secret de session absent');
  return creerTirage(deriverCle(secretSession, 'tirage').toString('hex'));
}

// --- Ce que la base garde, lu pour la révélation -----------------------------------------------------------------

type MembreLu = { readonly membre: string; readonly joueur: string; readonly pseudo: string; readonly rond: string; readonly arrive: Date };
type CercleLu = {
  readonly id: string;
  readonly nom: string;
  /** Ma place dans ce cercle, et son arrivée. */
  readonly moi: string;
  readonly monArrivee: Date;
  /** Les membres actuels, dans l'ordre d'arrivée. */
  readonly membres: readonly MembreLu[];
};

const jourArrivee = (arrive: Date): Jour => jourDuMoteur(arrive.getTime());
const visageDe = (m: MembreLu): Visage => ({ id: m.membre, pseudo: m.pseudo, rond: m.rond });
const cercleCourt = (k: CercleLu): CercleCourt => ({ id: k.id, nom: k.nom });

/** Mes cercles, dans l'ordre d'entrée (règle 3), avec leurs membres actuels dans l'ordre d'arrivée. */
async function lireMesCercles(c: pg.ClientBase, joueur: string): Promise<CercleLu[]> {
  const places = (await c.query<{ membre: string; cercle: string; nom: string | null; arrive: Date }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, k.intitule AS nom, m.arrive_le AS arrive FROM membre m JOIN cercle k ON k.id = m.cercle_id
      WHERE m.joueur_id = $1 ORDER BY m.arrive_le, m.id`, [joueur])).rows;
  if (places.length === 0) return [];
  const membres = (await lireMembres(c, places.map((p) => p.cercle)));
  return places.map((p) => ({
    id: p.cercle, nom: p.nom ?? '', moi: p.membre, monArrivee: p.arrive, membres: membres.filter((m) => m.cercle === p.cercle),
  }));
}

async function lireMembres(c: pg.ClientBase, cercles: readonly string[]): Promise<(MembreLu & { cercle: string })[]> {
  return (await c.query<{ membre: string; cercle: string; joueur: string; pseudo: string | null; rond: string; arrive: Date }>(
    `SELECT m.id AS membre, m.cercle_id AS cercle, m.joueur_id AS joueur, j.pseudo, m.rond, m.arrive_le AS arrive
       FROM membre m JOIN joueur j ON j.id = m.joueur_id WHERE m.cercle_id = ANY ($1::uuid[]) ORDER BY m.arrive_le, m.id`,
    [cercles])).rows.map((m) => ({ ...m, pseudo: m.pseudo ?? '' }));
}

const reponseMoteur = (r: { position: number; raison: number }): ReponseMoteur => ({
  niveau: r.position as Niveau, raison: r.raison === 0 ? 'aucune' : (r.raison as RangRaison),
});

/** Les réponses à un texte des personnes données, par joueur, déchiffrées. La base ne rend celles des proches qu'après
 *  la fermeture du texte (P-26, migration 0002) : avant, elles manquent simplement. */
async function lireReponses(c: pg.ClientBase, cle: Buffer, texte: string, personnes: readonly string[]): Promise<Map<string, ReponseMoteur>> {
  const r = new Map<string, ReponseMoteur>();
  if (personnes.length === 0) return r;
  const lignes = (await c.query<{ joueur: string; chiffre: Buffer }>(
    'SELECT joueur_id AS joueur, chiffre FROM reponse WHERE texte_id = $1 AND joueur_id = ANY ($2::uuid[])', [texte, personnes])).rows;
  for (const l of lignes) {
    const x = dechiffrerReponse(cle, l.joueur, texte, l.chiffre);
    if (x === null) throw new Error('révélation : une réponse ne s’ouvre pas');
    r.set(l.joueur, reponseMoteur(x));
  }
  return r;
}

// --- Les titres du dimanche --------------------------------------------------------------------------------------

/** Les titres d'un cercle pour un dimanche : figés (écrits) ou calculés (pas encore écrits). Membres : identifiants de
 *  membre. null : le cercle dormait (règle 5). */
type TitresDuCercle = {
  readonly devin: string | null;
  readonly mystere: string | null;
  readonly fideles: readonly string[];
  readonly surprise: string | null;
};

/** Les comptes de la semaine d'un cercle, tels que Deviner (2-5) et Répondre (2-6) les ont tenus au geste, et le calcul
 *  du moteur (règle 12). */
async function calculerLesTitres(c: pg.ClientBase, hasard: Hasard, cercle: string, membres: readonly MembreLu[], dimanche: string,
  eveille: boolean): Promise<TitresDuCercle | null> {
  const D = jourDeDateISO(dimanche);
  const semaine = (await c.query<{
    membre: string; points: number; raisons: number; tentatives: number; erreursSubies: number; jours: number; erreurs: number;
    passes: number; repondus: number;
  }>(
    `SELECT membre_id AS membre, points, raisons_trouvees AS raisons, tentatives_subies AS tentatives,
            erreurs_subies AS "erreursSubies", jours_avec_cartes AS jours, erreurs_faites AS erreurs, passes_faites AS passes,
            textes_repondus AS repondus
       FROM compte_semaine WHERE cercle_id = $1 AND semaine = $2`, [cercle, dimanche])).rows;
  // Les textes devinés pendant la semaine : ceux des jours de jeu du dimanche d'avant au samedi (calendrier.jour + 1).
  const textes = (await c.query<{ texte: string; attributions: number; fausses: number }>(
    `SELECT t.texte_id AS texte, t.attributions, t.fausses FROM compte_texte_cercle t JOIN calendrier k ON k.texte_id = t.texte_id
      WHERE t.cercle_id = $1 AND k.jour BETWEEN $2::date - 7 AND $2::date - 1`, [cercle, dimanche])).rows;
  const parDevineur = new Map<string, ComptesDevineur>();
  const parAuteur = new Map<string, ComptesAuteur>();
  const repondus = new Map<string, number>();
  for (const l of semaine) {
    parDevineur.set(l.membre, { joursAvecCartes: l.jours, justes: l.points, erreurs: l.erreurs, passes: l.passes, raisonsTrouvees: l.raisons });
    parAuteur.set(l.membre, { tentatives: l.tentatives, erreurs: l.erreursSubies });
    repondus.set(l.membre, l.repondus);
  }
  const parTexte = new Map<string, ComptesTexte>(textes.map((t) => [t.texte, { attributions: t.attributions, fausses: t.fausses }]));
  const t = titresDuDimanche({
    cercle, dimanche: D, eveilleDimanche: eveille,
    membres: membres.map((m): MembreCercle => ({ id: m.membre, jourArrivee: jourArrivee(m.arrive) })),
    comptes: { parDevineur, parAuteur, parTexte },
    // Les sept textes de la semaine, comptés au moment de chaque réponse (2-6).
    aRepondu: (m) => (repondus.get(m) ?? 0) >= 7,
    hasard,
  });
  if (t === null) return null;
  return { devin: t.devin.titulaire, mystere: t.mystere.titulaire, fideles: t.fideles, surprise: t.surprise.texte };
}

/** Éveillé pendant le jour de jeu du dimanche (règle 5, sans la pause à l'étape 2 : voir l'en-tête). */
async function eveilleLeDimanche(c: pg.ClientBase, cercle: string, membres: readonly MembreLu[], dimanche: string): Promise<{ ligne: boolean; eveille: boolean }> {
  const l = (await c.query<{ eveille: boolean }>('SELECT eveille FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [cercle, dimanche])).rows[0];
  if (l !== undefined) return { ligne: true, eveille: l.eveille };
  const D = jourDeDateISO(dimanche);
  return { ligne: false, eveille: membres.filter((m) => jourArrivee(m.arrive) <= D - 1).length >= REGLES.membresEveilles };
}

/** Les titres figés d'un cercle, ou null s'ils ne le sont pas encore. */
async function lireTitresFiges(c: pg.ClientBase, cercle: string, dimanche: string): Promise<TitresDuCercle | null | 'pas_encore'> {
  const fige = (await c.query<{ fige: boolean; eveille: boolean }>(
    'SELECT titres_calcules AS fige, eveille FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [cercle, dimanche])).rows[0];
  if (fige === undefined || !fige.fige) return 'pas_encore';
  const lignes = (await c.query<{ sorte: string; membre: string | null; texte: string | null }>(
    `SELECT sorte, membre_id AS membre, texte_id AS texte FROM titre
      WHERE cercle_id = $1 AND jour = $2 AND sorte IN ('devin', 'mystere', 'fidele', 'surprise')`, [cercle, dimanche])).rows;
  if (!fige.eveille && lignes.length === 0) return null;
  // Un titulaire parti : membre_id vide (« un ancien membre », D-045) ; il n'a plus d'étape (R6).
  const un = (sorte: string): string | null => lignes.find((l) => l.sorte === sorte)?.membre ?? null;
  return {
    devin: un('devin'), mystere: un('mystere'),
    fideles: lignes.filter((l) => l.sorte === 'fidele' && l.membre !== null).map((l) => l.membre as string),
    surprise: lignes.find((l) => l.sorte === 'surprise')?.texte ?? null,
  };
}

/**
 * Les titres d'un cercle pour un dimanche : figés s'ils le sont ; sinon calculés, et écrits si `figer` (à partir de
 * 18h10). L'écriture passe par la ligne de `journee_cercle`, prise une fois : deux lectures en même temps n'écrivent
 * qu'une fois (la seconde attend la première, puis relit ce qu'elle a écrit).
 */
async function titresDuCercle(c: pg.ClientBase, hasard: Hasard, cercle: string, membres: readonly MembreLu[], dimanche: string,
  figer: boolean): Promise<TitresDuCercle | null> {
  const lus = await lireTitresFiges(c, cercle, dimanche);
  if (lus !== 'pas_encore') return lus;
  const { eveille } = await eveilleLeDimanche(c, cercle, membres, dimanche);
  const calcules = await calculerLesTitres(c, hasard, cercle, membres, dimanche, eveille);
  if (!figer) return calcules;
  const pris = await c.query(
    `INSERT INTO journee_cercle (cercle_id, jour, eveille, titres_calcules) VALUES ($1, $2, $3, true)
     ON CONFLICT (cercle_id, jour) DO UPDATE SET titres_calcules = true WHERE NOT journee_cercle.titres_calcules
     RETURNING cercle_id`, [cercle, dimanche, eveille]);
  if (pris.rowCount !== 1) {
    const relus = await lireTitresFiges(c, cercle, dimanche);
    return relus === 'pas_encore' ? calcules : relus;
  }
  if (calcules !== null) {
    const ecrire = (sorte: string, membre: string | null, texte: string | null) => c.query(
      'INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
      [cercle, sorte, dimanche, membre, texte]);
    if (calcules.devin !== null) await ecrire('devin', calcules.devin, null);
    if (calcules.mystere !== null) await ecrire('mystere', calcules.mystere, null);
    for (const f of calcules.fideles) await ecrire('fidele', f, null);
    if (calcules.surprise !== null) await ecrire('surprise', null, calcules.surprise);
  }
  return calcules;
}

// --- Les étapes --------------------------------------------------------------------------------------------------

/** La place d'une étape, pour retrouver la suivante quand une étape a disparu (un départ, E3). */
function placeDe(id: string, cercles: readonly string[]): number[] | null {
  const rang = (k: string): number => { const i = cercles.indexOf(k); return i < 0 ? Number.MAX_SAFE_INTEGER : i; };
  if (id === 'vote') return [2];
  if (id === 'auteurs') return [3];
  let m = new RegExp(`^a-(${UUID})-([1-3])$`).exec(id);
  if (m) return [1, rang(m[1] as string), Number(m[2])];
  m = new RegExp(`^t-(${UUID})-(devin|mystere|fidele)$`).exec(id);
  if (m) return [5, rang(m[1] as string), TITRES.indexOf(m[2] as Titre)];
  m = new RegExp(`^s-(${UUID})$`).exec(id);
  if (m) return [5, rang(m[1] as string), 3];
  return null;
}

/** Une étape qui a pu exister dans la révélation de ce joueur : sa forme est connue, et son cercle est un des siens. */
function desMiens(id: string, cercles: readonly string[]): boolean {
  const place = placeDe(id, cercles);
  return place !== null && (place.length === 1 || (place[1] as number) < cercles.length);
}

const avant = (a: readonly number[], b: readonly number[]): boolean => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? -1;
    const y = b[i] ?? -1;
    if (x !== y) return x < y;
  }
  return false;
};

/** Où reprendre (E3) : la dernière étape vue ; si elle a disparu, la suivante (ou la dernière) ; null au début, et après
 *  la fin (« Revoir » reprend au début). */
export function repriseDans(vue: string | null, etapes: readonly EtapeRevelation[], cercles: readonly string[]): string | null {
  if (vue === null || vue === 'fin') return null;
  if (etapes.some((e) => e.id === vue)) return vue;
  const place = placeDe(vue, cercles);
  if (place === null) return null;
  const suivante = etapes.find((e) => { const p = placeDe(e.id, cercles); return p !== null && avant(place, p); });
  return suivante?.id ?? etapes.at(-1)?.id ?? null;
}

const juste = (v: Verdict): boolean => v === 'juste' || v === 'juste_et_raison' || v === 'jumeau' || v === 'jumeau_et_raison';

/**
 * Les points de la semaine d'un membre, tels qu'ils étaient à la dernière révélation (revue de code du 21 décembre 2026,
 * B2 ; CONTRAT.md, 1.4). `compte_semaine.points` est tenu au geste (Deviner, 2-5) : après 18h, il porte déjà les points
 * de la manche en cours, pas encore révélée. Le lire tel quel ferait de « · 1 cette semaine » un oracle : poser un
 * visage, relire la révélation, voir si le total a monté. On en retire donc la part de la manche en cours (jour de manche
 * après le jour révélé, dans la même semaine) : ses cartes justes, comptées comme Deviner les compte (une carte dont la
 * réponse manque n'est pas dans la manche). Une seule requête, donc une seule photographie de la base : un geste qui
 * arrive en même temps ne peut pas se lire dans la différence.
 *
 * Pourquoi pas la somme des seules cartes révélées : une carte révélée dont l'auteur part après 18h part avec lui, mais
 * son point reste à la semaine (règle 4, « scores figés » ; en-tête). Le compte tenu au geste le garde ; la soustraction
 * aussi.
 */
export async function pointsReveles(c: pg.ClientBase, membre: string, jourRevele: string): Promise<number> {
  const r = await c.query<{ points: number }>(
    `SELECT GREATEST(0,
              coalesce((SELECT points FROM compte_semaine WHERE membre_id = $1 AND semaine = $2::date), 0)
              - (SELECT count(*) FROM carte k JOIN manche m ON m.id = k.manche_id
                  WHERE m.devineur_membre_id = $1 AND m.jour > $3::date AND m.jour <= $2::date
                    AND k.verdict IN ('juste', 'juste_et_raison', 'jumeau', 'jumeau_et_raison')
                    AND EXISTS (SELECT 1 FROM reponse r JOIN membre a ON a.joueur_id = r.joueur_id
                                 WHERE a.id = k.auteur_membre_id AND r.texte_id = m.texte_id)))::int AS points`,
    [membre, dimancheDeLaSemaine(jourRevele), jourRevele]);
  return r.rows[0]?.points ?? 0;
}

type CarteLue = {
  readonly id: string; readonly manche: string; readonly ordre: number; readonly auteur: string; readonly cachee: boolean;
  readonly visage: string | null; readonly pourquoi: Buffer | null; readonly verdict: Verdict | null;
};

/** Ce que le calcul rend : la révélation (null si elle n'a aucune étape), et ce que la reprise et « vu » lisent. */
type Calcul = { readonly jour: string; readonly revelation: Revelation | null; readonly fin: boolean; readonly cercles: readonly string[] };

export type OptionsRevelation = {
  /** Le tirage des départages : par défaut, celui du serveur (`tirageDuServeur`). Les tests des journées donnent le leur. */
  readonly hasard?: Hasard;
};

export function creerRevelation(d: DependancesRoutes, o: OptionsRevelation = {}): {
  table: TableDuModule<'revelation'>;
  aOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean>;
  revoir: PartieRevoir;
  vu: GestesVu<'revelation'>;
} {
  let tirage: Hasard | null = o.hasard ?? null;
  const hasard = (): Hasard => (tirage ??= tirageDuServeur(d.config.secretSession));
  const cle = (): Buffer => {
    if (d.config.cleReponses === null) throw new Error('révélation : clé des réponses absente');
    return d.config.cleReponses;
  };

  /** La révélation du joueur à cet instant, toutes étapes comprises. `figer` : écrire les titres du dimanche s'ils ne le
   *  sont pas encore, à partir de 18h10 (seulement dans une lecture qui le dit : `GET /api/revelation`). */
  async function calculer(c: pg.ClientBase, joueur: string, maintenant: Date, figer: boolean): Promise<Calcul> {
    const jour = jourRevele(maintenant);
    const jourTexte = ajouterJours(jour, -1);
    const fermeture = fermetureDuJour(jourTexte);
    const cercles = await lireMesCercles(c, joueur);
    const reprise = (await c.query<{ etape: string }>('SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [joueur, jour])).rows[0]?.etape ?? null;
    const ids = cercles.map((k) => k.id);
    if (cercles.length === 0) return { jour, revelation: null, fin: false, cercles: ids };
    const texte = await texteDuJour(c, jourTexte);
    const etapes: EtapeRevelation[] = [];
    const personnes = [...new Set(cercles.flatMap((k) => k.membres.map((m) => m.joueur)))];
    const reponses = texte === null ? new Map<string, ReponseMoteur>() : await lireReponses(c, cle(), texte.id, personnes);
    const raisons = texte === null ? [] : raisonsAffichees(texte);
    const raisonAffichee = (r: RangRaison): RaisonAffichee => raisons[r - 1] as RaisonAffichee;

    // 1. Les attributions, cercle par cercle.
    const avecCartes = new Set<string>();
    if (texte !== null) {
      const manches = (await c.query<{ id: string; cercle: string }>(
        'SELECT id, cercle_id AS cercle FROM manche WHERE devineur_membre_id = ANY ($1::uuid[]) AND jour = $2',
        [cercles.map((k) => k.moi), jour])).rows;
      const cartes = manches.length === 0 ? [] : (await c.query<CarteLue>(
        `SELECT id, manche_id AS manche, ordre, auteur_membre_id AS auteur, qui_et_pourquoi AS cachee, visage_membre_id AS visage,
                pourquoi, verdict FROM carte WHERE manche_id = ANY ($1::uuid[]) ORDER BY ordre`, [manches.map((m) => m.id)])).rows;
      for (const k of cercles) {
        const manche = manches.find((m) => m.cercle === k.id);
        if (manche === undefined) continue;
        const parMembre = new Map(k.membres.map((m) => [m.membre, m]));
        // Une carte dont l'auteur n'est plus là est partie avec lui (clé étrangère) ; une carte dont la réponse manque
        // sort de la manche, comme dans Deviner (2-5).
        const ici = cartes.filter((x) => x.manche === manche.id && reponses.has(parMembre.get(x.auteur)?.joueur ?? ''));
        if (ici.length === 0) continue;
        avecCartes.add(k.id);
        const reponseDe = (x: CarteLue): ReponseMoteur => reponses.get((parMembre.get(x.auteur) as MembreLu).joueur) as ReponseMoteur;
        // R4 et règle 11 : entre cartes identiques servies ensemble, l'auteur montré est celui de la redistribution.
        const auteurs = redistribuer(ici.map((x) => ({
          auteur: (parMembre.get(x.auteur) as MembreLu).joueur, reponse: reponseDe(x),
          designe: x.visage === null ? null : (parMembre.get(x.visage)?.joueur ?? null),
        })), k.membres.map((m) => m.joueur));
        const parJoueur = new Map(k.membres.map((m) => [m.joueur, m]));
        const points = ici.filter((x) => x.verdict !== null && juste(x.verdict)).length;
        const semaine = await pointsReveles(c, k.moi, jour);
        ici.forEach((x, i) => {
          const r = reponseDe(x);
          const verdict: Verdict = x.verdict ?? 'passe';
          const designe = x.visage === null ? null : (parMembre.get(x.visage) ?? null);
          let pari: CarteRevelee['pari'] = null;
          if (designe !== null) {
            const rang = x.cachee && x.pourquoi !== null ? dechiffrerPourquoi(cle(), x.id, x.pourquoi) : null;
            pari = { visage: visageDe(designe), pourquoi: rang === null ? null : raisonAffichee(rang) };
          } else if (verdict !== 'passe') {
            // Le membre désigné est parti après 18h : le verdict et le point restent, le pari ne se montre plus (D-067).
            pari = 'parti';
          }
          const carte: CarteRevelee = {
            position: r.niveau as Position,
            raison: x.cachee ? 'cachee' : r.raison === 'aucune' ? 'aucune' : raisonAffichee(r.raison),
            pari,
            auteur: visageDe(parJoueur.get(auteurs[i] as string) as MembreLu),
            verdict,
            // R5 : « Sa raison : « … » » sur la carte cachée, sauf si la personne et la raison sont trouvées.
            saRaison: x.cachee && !verdict.endsWith('_et_raison') && r.raison !== 'aucune' ? raisonAffichee(r.raison) : null,
          };
          etapes.push({
            id: `a-${k.id}-${x.ordre}`, type: 'attribution', cercle: cercleCourt(k), rang: i + 1, total: ici.length, carte,
            points: i === ici.length - 1 ? { aujourdhui: points, semaine } : null,
          });
        });
      }
    }

    // 2 et 3. Le vote et les auteurs, s'il avait des cartes ou avait répondu (E1).
    const maReponse = reponses.get(joueur) ?? null;
    const voteEtAuteurs = texte !== null && (avecCartes.size > 0 || maReponse !== null);
    if (texte !== null && voteEtAuteurs) {
      const avis: { cercle: CercleCourt; avis: AvisCercle }[] = [];
      for (const k of cercles) {
        // Montré à qui était membre à la fermeture, ou a deviné ce texte ici (en-tête).
        if (!(k.monArrivee.getTime() < fermeture.getTime() || avecCartes.has(k.id))) continue;
        // Règle 10 et D-065, point 4 : les membres actuels qui l'étaient déjà à la fermeture, réponses en retard comprises.
        const niveaux = k.membres.filter((m) => m.arrive.getTime() < fermeture.getTime())
          .map((m) => reponses.get(m.joueur)?.niveau).filter((n): n is Niveau => n !== undefined);
        const a = avisDuCercle(niveaux);
        if (a !== null) avis.push({ cercle: cercleCourt(k), avis: { ligne: typographier(a.phrase), comptes: a.comptes, milieu: a.milieu as Position[] } });
      }
      etapes.push({ id: 'vote', type: 'vote', vote: voteAffiche(texte.vote), avis });
      const raison = maReponse === null || maReponse.raison === 'aucune' ? null : raisonDeRang(texte, maReponse.raison);
      etapes.push({ id: 'auteurs', type: 'auteurs', auteurTexte: proposePar(texte.auteur), taRaison: taRaison(raison) });
    }

    // 4. Le dimanche, les titres de la semaine, cercle par cercle.
    if (estDimanche(jour)) {
      const figeable = figer && titresFigeables(jour, maintenant);
      for (const k of cercles) {
        if (!(k.monArrivee.getTime() < fermetureDuJour(jour).getTime())) continue;
        const t = await titresDuCercle(c, hasard(), k.id, k.membres, jour, figeable);
        if (t === null) continue;
        const titulaires = (ids: readonly (string | null)[]): Visage[] =>
          k.membres.filter((m) => ids.includes(m.membre)).map(visageDe);
        const listes: Record<Titre, Visage[]> = {
          devin: titulaires([t.devin]), mystere: titulaires([t.mystere]), fidele: titulaires(t.fideles),
        };
        for (const titre of TITRES) {
          if (listes[titre].length > 0) etapes.push({ id: `t-${k.id}-${titre}`, type: 'titre', cercle: cercleCourt(k), titre, titulaires: listes[titre] });
        }
        if (t.surprise !== null) {
          const s = await lireTexte(c, t.surprise);
          if (s !== null) etapes.push({ id: `s-${k.id}`, type: 'surprise_semaine', cercle: cercleCourt(k), texte: texteNomme(s) });
        }
      }
    }

    if (etapes.length === 0) return { jour, revelation: null, fin: false, cercles: ids };
    return {
      jour,
      cercles: ids,
      revelation: {
        texte: texte !== null && voteEtAuteurs ? texteNomme(texte) : null,
        etapes,
        reprise: repriseDans(reprise, etapes, ids),
      },
      fin: reprise === 'fin',
    };
  }

  /** Une révélation attend, et n'a pas encore été ouverte (E3). Une lecture. */
  async function aOuvrir(c: pg.PoolClient, ctx: ContexteAvecSession): Promise<boolean> {
    const jour = jourRevele(ctx.maintenant);
    const vu = (await c.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'revelation' AND jour = $2", [ctx.session.joueur, jour])).rowCount === 1;
    if (vu) return false;
    return (await calculer(c, ctx.session.joueur, ctx.maintenant, false)).revelation !== null;
  }

  const revoir: PartieRevoir = async (c, ctx) => {
    const r = await calculer(c, ctx.session.joueur, ctx.maintenant, false);
    if (r.revelation === null) return null;
    return r.fin ? 'revoir' : 'finir';
  };

  const vu: GestesVu<'revelation'> = {
    async revelation(c, ctx, cercle) {
      if (cercle !== null) return 'introuvable';
      const r = await calculer(c, ctx.session.joueur, ctx.maintenant, false);
      if (r.revelation === null) return 'introuvable';
      // « Déjà vu », sans heure (D-066, point 4) ; la première ouverture seulement compte, au jour de la révélation.
      const note = await c.query(
        "INSERT INTO vu (joueur_id, objet, jour, cercle_id) VALUES ($1, 'revelation', $2, NULL) ON CONFLICT DO NOTHING", [ctx.session.joueur, r.jour]);
      if (note.rowCount === 1) {
        await ajouterCompteur(c, 'revelation_ouverte', r.jour);
        if (ouverteLeSoirMeme(ctx.maintenant, r.jour)) await ajouterCompteur(c, 'revelation_ouverte_le_soir', r.jour);
      }
      return 'note';
    },
  };

  /** La fiche d'un texte (5.4) : avant la révélation, le texte et la réponse du joueur seulement (P-26). */
  async function fiche(c: pg.ClientBase, joueur: string, maintenant: Date, id: IdTexte): Promise<Fiche | 'pas_encore_revele' | 'introuvable'> {
    const t = await lireTexte(c, id);
    if (t === null) return 'introuvable';
    const ligne = (await c.query<{ chiffre: Buffer }>('SELECT chiffre FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [joueur, id])).rows[0];
    let taReponse: ReponseAffichee | null = null;
    if (ligne !== undefined) {
      const r = dechiffrerReponse(cle(), joueur, id, ligne.chiffre);
      if (r === null) throw new Error('fiche : une réponse ne s’ouvre pas');
      taReponse = { position: r.position, raison: r.raison === 0 ? 'aucune' : (raisonsAffichees(t)[r.raison - 1] as RaisonAffichee) };
    }
    const tete = { id: t.id, titre: typographier(t.titre), lignes: lignesDe(t) };
    if (t.role === 'reserve') return 'pas_encore_revele';
    if (t.role === 'entree') {
      // Révélé à l'entrée, aussitôt la réponse donnée (D-006) : seulement pour qui y a répondu. Le jour écrit est celui
      // de son premier accord, qui précède de peu sa première réponse (« Pour commencer · 4 mars », E6).
      if (taReponse === null) return 'pas_encore_revele';
      const accord = (await c.query<{ jour: Date | null }>('SELECT min(donne_le) AS jour FROM consentement WHERE joueur_id = $1', [joueur])).rows[0]?.jour ?? null;
      return { ...tete, taReponse, revelation: { faite: true, quand: accord === null ? typographier('Pour commencer') : pourCommencer(partiesParis(accord).dateISO), ...apres(t) } };
    }
    const jour = await jourDuTexte(c, id);
    if (jour === null || jourDeDateISO(jour) > jourDeDateISO(jourARepondre(maintenant))) return 'pas_encore_revele';
    if (maintenant.getTime() < revelationDuTexte(jour).getTime()) return { ...tete, taReponse, revelation: { faite: false, quand: voteEtAuteursA(jour) } };
    return { ...tete, taReponse, revelation: { faite: true, quand: reveleLe(jour), ...apres(t) } };
  }

  const table: TableDuModule<'revelation'> = {
    'GET /api/revelation': {
      lire: rien,
      async traiter(ctx) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        // Une lecture qui fige un calcul (transaction.ts) : les titres du dimanche, écrits une fois, à la première lecture
        // à partir de 18h10, puis relus tels quels.
        const r = await commeLeJoueur(d.pools.jeu, ctx, (c) => calculer(c, ctx.session.joueur, ctx.maintenant, true), { figerUnCalcul: true });
        return r.revelation === null ? { erreur: 'rien_a_reveler' } : { donnees: r.revelation };
      },
    },
    'POST /api/revelation/etape': {
      lire(corps) {
        if (!champsExacts(corps, ['etape']) || typeof corps.etape !== 'string') return undefined;
        return corps.etape === 'fin' || ETAPE.test(corps.etape) ? { etape: corps.etape } : undefined;
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const issue = await commeLeJoueur(d.pools.jeu, ctx, async (c) => {
          const r = await calculer(c, ctx.session.joueur, ctx.maintenant, false);
          if (r.revelation === null) return 'rien' as const;
          // Une étape qui vient de disparaître (un départ) se garde quand même, si elle est de ses cercles : la reprise
          // donnera la suivante. Une autre forme n'est pas gardée.
          const connue = e.etape === 'fin' || r.revelation.etapes.some((x) => x.id === e.etape) || desMiens(e.etape, r.cercles);
          if (connue) {
            await c.query(
              `INSERT INTO reprise_revelation (joueur_id, jour, etape) VALUES ($1, $2, $3)
               ON CONFLICT (joueur_id, jour) DO UPDATE SET etape = EXCLUDED.etape`, [ctx.session.joueur, r.jour, e.etape]);
          }
          return 'note' as const;
        });
        return issue === 'rien' ? { erreur: 'rien_a_reveler' } : { donnees: { note: true } };
      },
    },
    'POST /api/fiche': {
      lire(corps) {
        return champsExacts(corps, ['texte']) && typeof corps.texte === 'string' && ID_TEXTE.test(corps.texte) ? { texte: corps.texte } : undefined;
      },
      async traiter(ctx, e) {
        if (!avecSession(ctx)) return { erreur: 'non_connecte' };
        const r = await commeLeJoueur(d.pools.jeu, ctx, (c) => fiche(c, ctx.session.joueur, ctx.maintenant, e.texte));
        return typeof r === 'string' ? { erreur: r } : { donnees: r };
      },
    },
  };

  return { table, aOuvrir, revoir, vu };
}

// --- Le dimanche, avant 18h : des titres ce soir ? -----------------------------------------------------------------

/**
 * Des titres tomberont-ils ce soir dans un de ses cercles ? Le dimanche, avant 18h, pour ce qui attend le joueur à 18h :
 * le compte à rebours (« Révélation dans … », E1 ; 2-6) et le message de 18h (« Ce soir, aussi : les titres de la
 * semaine. » ; 2-8, D-043 : préparé avant 18h, seulement lu à 18h). Calculé comme à 18h (`titresDuCercle`), sur les comptes
 * tenus jusqu'ici, sans rien écrire : une seule règle pour les trois, ils ne peuvent pas se contredire (lecture de Game
 * design, etape2-lectures-gd.md, 2-6 lecture 6). Faux un autre jour. Dans une transaction déjà ouverte au nom du joueur.
 */
export async function titresCeSoir(c: pg.ClientBase, hasard: Hasard, joueur: string, maintenant: Date): Promise<boolean> {
  const dimanche = jourDeJeu(maintenant);
  if (!estDimanche(dimanche)) return false;
  for (const k of await lireMesCercles(c, joueur)) {
    const t = await titresDuCercle(c, hasard, k.id, k.membres, dimanche, false);
    if (t !== null && (t.devin !== null || t.mystere !== null || t.fideles.length > 0 || t.surprise !== null)) return true;
  }
  return false;
}

// --- La fiche, après la révélation ---------------------------------------------------------------------------------

function lignesDe(t: TexteGarde): Fiche['lignes'] {
  const [a, b, c] = t.lignes;
  return [typographier(a), typographier(b), typographier(c)];
}

/** Ce que la fiche montre après 18h (5.4 ; E4, E5) : le vote daté, l'auteur, les quatre raisons et leurs députés, le
 *  lien du scrutin, et la ligne d'erratum (règle 20 ; jamais pour une erreur d'étiquette, qui ne se montre pas). */
function apres(t: TexteGarde): Omit<Extract<Fiche['revelation'], { faite: true }>, 'faite' | 'quand'> {
  return {
    vote: voteAffiche(t.vote),
    auteurTexte: proposePar(t.auteur),
    raisons: raisonsDansLOrdre(t).map((r) => ({ texte: typographier(r.texte), depute: deputeDeLaFiche(r.depute) })),
    lienScrutin: t.lienScrutin,
    erratum: ligneErratum(t.erratum),
  };
}

/** « Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai. » (CONTRAT.md, partie 11, « Texte corrigé »). */
export function ligneErratum(e: TexteGarde['erratum']): string | null {
  if (e === null || e.sorte === 'etiquette') return null;
  const ce = e.texte.endsWith('.') ? e.texte : `${e.texte}.`;
  return typographier(`Corrigé le ${dateCourte(e.date)} : ${ce}`);
}

// --- Les titres figés avant le lundi 18h, par le planificateur ------------------------------------------------------

/** Le dernier dimanche dont les titres sont tombés à cet instant (à 18h10 au moins), ou null s'il n'y en a pas encore. */
export function dernierDimanche(maintenant: Date): string {
  const d = jourRevele(maintenant);
  const z = jourDeDateISO(d);
  let dimanche = ajouterJours(d, -((jourSemaine(z) + 1) % 7));
  if (!titresFigeables(dimanche, maintenant)) dimanche = ajouterJours(dimanche, -7);
  return dimanche;
}

/**
 * Fige les titres du dernier dimanche dans chaque cercle où ils ne le sont pas encore (CONTRAT.md, partie 9, point 11).
 * Appelé par le planificateur chaque jour, avant le ménage (planificateur.ts) : au plus tard le lundi, avant que le
 * ménage du mardi n'efface les comptes d'attributions par texte. Le ménage lit quels cercles attendent ; chaque cercle se
 * fige ensuite au nom d'un de ses membres, sous le module du jeu, exactement comme à sa première lecture : le serveur ne
 * voit rien d'un autre cercle, et rien n'est écrit qu'un membre n'aurait écrit en ouvrant la révélation. Rend le nombre
 * de cercles figés ; le journal ne reçoit aucun identifiant (P-07).
 */
export async function figerLesTitresEnAttente(x: {
  pools: { jeu: pg.Pool; menage: pg.Pool };
  hasard: Hasard;
  journal: Journal;
  maintenant: Date;
}): Promise<number> {
  const dimanche = dernierDimanche(x.maintenant);
  const ctx: Contexte = { maintenant: x.maintenant, session: null, lecture: false };
  const attente = await aLHeure(x.pools.menage, ctx, async (c) => (await c.query<{ cercle: string; joueur: string }>(
    `SELECT k.id AS cercle, (SELECT m.joueur_id FROM membre m WHERE m.cercle_id = k.id ORDER BY m.arrive_le, m.id LIMIT 1) AS joueur
       FROM cercle k
      WHERE NOT EXISTS (SELECT 1 FROM journee_cercle j WHERE j.cercle_id = k.id AND j.jour = $1 AND j.titres_calcules)
        AND EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = k.id AND m.arrive_le < $2)`,
    [dimanche, fermetureDuJour(dimanche)])).rows);
  let figes = 0;
  for (const a of attente) {
    try {
      await commeJoueurDesigne(x.pools.jeu, ctx, a.joueur, async (c) => {
        const membres = await lireMembres(c, [a.cercle]);
        await titresDuCercle(c, x.hasard, a.cercle, membres, dimanche, true);
      });
      figes += 1;
    } catch (e) {
      x.journal.ecrire({ evenement: 'erreur', erreur: typeErreur(e) });
    }
  }
  return figes;
}
