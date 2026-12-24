// La pause et le sommeil d'un cercle (règle 5 ; produit.md §4, règle 5, et « Le cercle dort » ; CONTRAT.md, partie 3 ;
// D-043, D-052). Lot 2 du jeu entier (docs/etape-6/plan-jeu-entier-avant-sortie.md, partie A) : seul auteur de ce
// fichier. Le moteur juge (src/regles/cercle.ts, `enPause` et `eveilleLeLendemain`) ; ce module lit la base, lui passe
// ce qu'il faut, et garde le jugement dans la ligne de `journee_cercle` (migration 0001). Aucune migration.
//
// ---------------------------------------------------------------------------------------------------------------
// CE QUE LE LOT 3 APPELLE, depuis routes/revelation.ts, pour les titres du dimanche (signature exacte) :
//
//   export async function eveilleLeDimanche(
//     c: pg.ClientBase, cercle: string, dimanche: string, maintenant: Date, figer: boolean,
//   ): Promise<boolean>
//
// - `dimanche` : le jour de jeu du dimanche (« AAAA-MM-JJ »), celui dont les titres tombent à sa fin.
// - Rend vrai si le cercle était éveillé pendant ce jour de jeu (règle 5 ; regles.md, règle 12 : « Pas de titres si le
//   cercle a dormi pendant le jour de jeu du dimanche »). C'est le jugement de 18h le samedi : `eveilleLeLendemain` du
//   moteur, sur les sept derniers textes jusqu'au samedi et sur les membres arrivés avant 18h le samedi.
// - La ligne de `journee_cercle` du dimanche l'emporte toujours, si elle existe, qui que l'ait écrite : la journée du
//   dimanche l'a souvent déjà figée (première lecture d'Aujourd'hui à partir de 18h11 le samedi). Sinon, le jugement
//   est calculé à l'appel.
// - Avec `figer` à vrai, et à partir du samedi 18h11 (toujours vrai pour une révélation du dimanche), le jugement
//   calculé est écrit dans la ligne, avec `titres_calcules` à faux, par `INSERT … ON CONFLICT DO NOTHING` ; si une
//   autre transaction l'a écrite d'abord, c'est sa valeur qui est rendue. L'écriture des titres qui suit
//   (`INSERT … ON CONFLICT (cercle_id, jour) DO UPDATE SET titres_calcules = true …`, revelation.ts) garde donc
//   `eveille` tel qu'il est. Avec `figer` à faux, rien n'est écrit : elle se lit dans une transaction en lecture seule.
// - À appeler dans une transaction du module du jeu, au nom d'un membre du cercle (le cloisonnement : un cercle qui
//   n'est pas le sien n'a aucun membre visible, et rend faux sans rien écrire). Elle ne lit aucune réponse, seulement
//   qui a répondu (`cloison_ont_repondu`, migration 0002), et ne lève pas pour un cercle sans ligne. Elle lève si on lui
//   demande un dimanche dont le jugement n'est pas encore dû (avant 18h le samedi) : c'est un défaut du code appelant.
// - L'ordre des écritures (plus bas, « L'ORDRE DES ÉCRITURES ») : quand le lot 3 écrit la ligne du dimanche de plusieurs
//   cercles dans une même transaction (les titres), il les écrit dans le même ordre : le jour, puis le cercle.
// ---------------------------------------------------------------------------------------------------------------
//
// LA RÈGLE, ET COMMENT ELLE EST TENUE ICI.
// - Pause : un membre qui n'a répondu à aucun des 7 derniers textes est en pause, à partir de 18h le jour de jeu où se
//   ferme le septième ; sa prochaine réponse l'en sort, même en retard (CONTRAT.md, partie 3).
// - Sommeil : à chaque 18h, un cercle de moins de 3 membres hors pause s'endort : pas de manche le jour de jeu qui
//   commence. Il se réveille à 18h dès qu'il en compte de nouveau 3. On répond toujours ; le vote et les auteurs tombent
//   toujours (E1).
// - Rien n'est annoncé au cercle (D-010 point 3, D-029, P-27) : ni message, ni annonce, ni marque sur un visage. Un
//   membre en pause reste proposé dans Deviner (D-011) et reçoit le message de 18h. Seul le bandeau « Il faut trois
//   joueurs pour deviner. » (`cercle_incomplet`, 5.9) dit que le cercle dort, sans dire qui (produit.md, « Le cercle
//   dort »).
//
// QUAND (D-043 : rien ne se calcule à 18h pile). L'éveil du jour de jeu D est le jugement de 18h la veille (fin du jour
// D − 1). Personne ne le calcule à 18h : il est calculé à la lecture, et figé à la première lecture à partir de 18h11,
// parce qu'une réponse en retard au texte de la veille sort encore de la pause. Le retard est permis jusqu'à 18h10
// (règle 6), jugé à l'heure d'arrivée de la demande : une réponse arrivée à 18:09:59 s'écrit un instant plus tard. La
// minute de plus lui en laisse le temps (revue de code du lot 2, constat 3). Entre 18h00 et 18h11, il se calcule de la
// même façon sans être écrit ; il ne peut alors que passer d'endormi à éveillé (une réponse en retard sort de la
// pause, jamais l'inverse ; un départ, seul, peut faire l'inverse, d'où l'accroche des départs ci-dessous). Une manche
// déjà ouverte reste jouable quoi qu'il arrive (deviner.ts). Ensuite, il ne bouge plus de la journée (lecture de Game
// design, etape2-lectures-gd.md : « cet éveil ne bouge plus de la journée »).
//
// Où il se fige (`figer` à vrai) : à la première lecture d'Aujourd'hui (aujourdhui.ts, dans une courte transaction à
// part, pour que le reste de la lecture reste en lecture seule) ; à l'ouverture d'une manche (deviner.ts) ; juste avant
// un départ (`avantDepart`, deviner.ts), pour qu'un départ ne change ni l'éveil du jour ni celui du dernier dimanche :
// celui du jour à partir de 18h11, et déjà de 18h00 à 18h11 s'il vaut « éveillé » (il ne peut plus qu'y rester, sauf
// par ce départ) ; celui du dernier dimanche quel que soit le jour, tant qu'aucune ligne ne le garde, c'est-à-dire tant
// que ses titres ne sont pas figés ; et au figeage des titres du dimanche (lot 3).
//
// L'ORDRE DES ÉCRITURES (revue de code du lot 2, constat 1). Deux transactions qui écrivent les mêmes lignes dans des
// ordres opposés s'interbloquent : deux joueurs qui ont deux cercles en commun, rejoints dans l'ordre inverse l'un de
// l'autre, lisant Aujourd'hui ensemble à 18h11. Toute écriture du module suit donc un seul ordre : le jour, puis le
// cercle (par identifiant).
//
// LECTURES TRANCHÉES ICI (proposées, à relire par Game design) :
// - « Les 7 derniers textes » sont les sept derniers textes du calendrier, jusqu'à la veille, et non les sept derniers
//   jours : un soir sans texte (D-077 point 3) ne compte pas comme un texte manqué. Le moteur juge sur des jours
//   (`enPause` : « jours jour − 6 à jour ») ; on lui passe donc les textes numérotés à la suite (0, 1, …, 6), ce qui
//   revient exactement au même quand il y a un texte chaque jour. Moins de 7 textes au calendrier : personne en pause.
// - Un membre « arrivé depuis moins de 7 textes » (le moteur : jamais en pause) : les textes qu'il pouvait recevoir sont
//   ceux dont le jour de jeu n'est pas avant celui de son arrivée (règle 8 : membre à la fermeture du texte du jour d si
//   son arrivée est au plus tard le jour d).
// - Les membres jugés à 18h la veille sont ceux arrivés avant cette heure et encore membres au moment du jugement. Un
//   départ entre 18h00 et 18h11 d'un cercle qui dort à cet instant compte donc comme fait avant 18h : on ne peut pas
//   figer le sommeil avant 18h11 (une réponse en retard peut encore le réveiller), et la base ne garde rien d'un
//   partant. C'est la seule fenêtre où un départ peut changer l'éveil du jour, et seulement de « éveillé » (par une
//   réponse en retard arrivée après le départ) à « endormi ».
// - « Actif » (le bandeau `cercle_incomplet`, produit.md : « moins de trois membres actifs, au départ ou en sommeil ») :
//   les membres d'aujourd'hui, moins ceux que le jugement de 18h a mis en pause. Une arrivée compte tout de suite (« Vous
//   êtes trois : le cercle est lancé. ») ; une réponse dans la journée sort de la pause pour le jugement de 18h suivant,
//   pas pour le bandeau du jour. Sinon le bandeau disparaîtrait à l'instant où le membre en pause répond, et dirait aux
//   autres, avec « Déjà joué », lequel d'entre eux était en pause (P-27 : « Un membre en pause et un membre actif qui
//   n'a pas répondu produisent, pour les autres, des réponses identiques »).

import type pg from 'pg';
import { eveilleLeLendemain } from '../regles/cercle.ts';
import { REGLES } from '../regles/constantes.ts';
import { jourDeJeu as jourDuMoteur, jourSemaine } from '../regles/heure.ts';
import type { Jour, MembreCercle } from '../regles/types.ts';
import { ajouterJours, dimancheDeLaSemaine, jourDeDateISO, jourDeJeu, ouvertureDuJour } from './horloge.ts';

/** Le jugement d'un cercle pour un jour de jeu, tel que le moteur le rend, avec le nombre de ses membres actuels. */
export type JugementDuCercle = {
  readonly eveille: boolean;
  /** Les membres (`membre.id`) en pause au jugement de 18h la veille. */
  readonly enPause: readonly string[];
  /** Les membres actuels du cercle, arrivées du jour comprises. */
  readonly membres: number;
};

/** La minute laissée après la fin du retard (18h10) à l'écriture d'une réponse acceptée à 18:09:59 (en-tête, « QUAND »).
 *  La même marge fige les titres du dimanche à 18h11 (routes/revelation.ts, `titresFigeables`). */
export const MARGE_APRES_LE_RETARD_MS = 60_000;

/** Vrai si l'éveil du jour de jeu `jour` peut se figer : à partir de 18h11 la veille (la fin du retard permis au texte
 *  de la veille, règle 6, et une minute). */
export function eveilFigeable(jour: string, maintenant: Date): boolean {
  return maintenant.getTime() >= ouvertureDuJour(jour).getTime() + REGLES.retardMs + MARGE_APRES_LE_RETARD_MS;
}

/** Le dernier dimanche (« AAAA-MM-JJ ») : ce jour de jeu s'il est un dimanche, sinon celui de la semaine d'avant. */
export function dernierDimanche(jour: string): string {
  return jourSemaine(jourDeDateISO(jour)) === 6 ? jour : ajouterJours(dimancheDeLaSemaine(jour), -7);
}

/**
 * Le moteur sur la suite des textes, sans base. `textes` : les jours de jeu des derniers textes du calendrier jusqu'à
 * la veille, du plus ancien au plus récent (sept au plus). `membres` : les membres arrivés avant 18h la veille, avec le
 * jour de jeu de leur arrivée (le moteur, `MembreCercle.jourArrivee`). `aRepondu(membre, i)` : il a répondu au texte de
 * rang i. Les textes sont numérotés à la suite (en-tête : « Les 7 derniers textes »).
 */
export function jugerSurLesTextes(entree: {
  readonly textes: readonly Jour[];
  readonly membres: readonly MembreCercle[];
  readonly aRepondu: (membre: string, rang: number) => boolean;
}): { readonly eveille: boolean; readonly enPause: readonly string[] } {
  const n = entree.textes.length;
  // Le rang du premier texte qu'il pouvait recevoir : le premier dont le jour n'est pas avant son arrivée (n s'il n'y en
  // a aucun : il n'a encore rien pu manquer).
  const rangArrivee = (jourArrivee: Jour): number => {
    const i = entree.textes.findIndex((t) => t >= jourArrivee);
    return i < 0 ? n : i;
  };
  return eveilleLeLendemain({
    jour: n - 1,
    membres: entree.membres.map((m) => ({ id: m.id, jourArrivee: rangArrivee(m.jourArrivee) })),
    aRepondu: (m, i) => entree.aRepondu(m, i),
  });
}

/** Juge des cercles pour le jour de jeu `jour`, d'après la base, sans rien écrire. Un cercle dont aucun membre n'est
 *  visible (pas un des siens) n'a pas de jugement. */
async function juger(c: pg.ClientBase, cercles: readonly string[], jour: string): Promise<Map<string, JugementDuCercle>> {
  const veille = jourDeDateISO(jour) - 1;
  const membres = (await c.query<{ membre: string; cercle: string; arrive: Date }>(
    'SELECT id AS membre, cercle_id AS cercle, arrive_le AS arrive FROM membre WHERE cercle_id = ANY ($1::uuid[])', [cercles])).rows;
  // Les sept derniers textes jusqu'à la veille, du plus ancien au plus récent.
  const textes = (await c.query<{ jour: string; texte: string }>(
    'SELECT jour::text AS jour, texte_id AS texte FROM calendrier WHERE jour < $1::date ORDER BY jour DESC LIMIT $2',
    [jour, REGLES.textesAvantPause])).rows.reverse();
  // Qui a répondu à chacun : des identifiants de membres de ses cercles, jamais une réponse (migration 0002). Ces textes
  // sont fermés ; la base laisserait lire les réponses elles-mêmes, mais le jugement n'en a pas besoin.
  const ontRepondu = textes.map(() => new Set<string>());
  if (textes.length > 0) {
    const lignes = (await c.query<{ texte: string; membre: string }>(
      'SELECT t.texte, r.membre FROM unnest($1::text[]) AS t (texte) CROSS JOIN LATERAL unnest(cloison_ont_repondu(t.texte)) AS r (membre)',
      [textes.map((t) => t.texte)])).rows;
    for (const l of lignes) ontRepondu[textes.findIndex((t) => t.texte === l.texte)]?.add(l.membre);
  }
  const jours = textes.map((t) => jourDeDateISO(t.jour));
  const sortie = new Map<string, JugementDuCercle>();
  for (const cercle of cercles) {
    const ici = membres.filter((m) => m.cercle === cercle);
    if (ici.length === 0) continue;
    const juges = ici.map((m) => ({ id: m.membre, jourArrivee: jourDuMoteur(m.arrive.getTime()) })).filter((m) => m.jourArrivee <= veille);
    const j = jugerSurLesTextes({ textes: jours, membres: juges, aRepondu: (m, i) => ontRepondu[i]?.has(m) ?? false });
    sortie.set(cercle, { eveille: j.eveille, enPause: j.enPause, membres: ici.length });
  }
  return sortie;
}

/**
 * L'éveil de chacun de ces cercles pendant le jour de jeu `jour` (« AAAA-MM-JJ ») : la ligne de `journee_cercle` si elle
 * existe ; sinon le jugement calculé maintenant, écrit si `figer` et à partir de 18h11 la veille (`ON CONFLICT DO
 * NOTHING` : la première écriture gagne, et c'est elle qui est rendue). Un cercle qui n'est pas un des siens vaut faux,
 * sans rien écrire. Lève si le jour n'a pas encore commencé : son jugement n'est pas dû.
 */
export async function eveilsDuJour(c: pg.ClientBase, cercles: readonly string[], jour: string, maintenant: Date,
  figer: boolean): Promise<Map<string, boolean>> {
  const figeable = figer && eveilFigeable(jour, maintenant);
  return eveilsEtEcritures(c, cercles, jour, maintenant, () => figeable);
}

/** `eveilsDuJour`, où `ecrire(eveille)` dit si le jugement calculé d'un cercle s'écrit. Les lignes s'écrivent dans
 *  l'ordre des cercles (en-tête, « L'ORDRE DES ÉCRITURES »). */
async function eveilsEtEcritures(c: pg.ClientBase, cercles: readonly string[], jour: string, maintenant: Date,
  ecrire: (eveille: boolean) => boolean): Promise<Map<string, boolean>> {
  if (maintenant.getTime() < ouvertureDuJour(jour).getTime()) throw new Error('éveil : ce jour de jeu n’a pas commencé');
  const sortie = new Map<string, boolean>();
  if (cercles.length === 0) return sortie;
  const lire = async (ids: readonly string[]) => {
    for (const l of (await c.query<{ cercle: string; eveille: boolean }>(
      'SELECT cercle_id AS cercle, eveille FROM journee_cercle WHERE cercle_id = ANY ($1::uuid[]) AND jour = $2', [ids, jour])).rows) {
      sortie.set(l.cercle, l.eveille);
    }
  };
  await lire(cercles);
  const manquants = cercles.filter((k) => !sortie.has(k));
  if (manquants.length === 0) return sortie;
  const jugements = await juger(c, manquants, jour);
  for (const k of manquants) sortie.set(k, jugements.get(k)?.eveille ?? false);
  const aEcrire = manquants.filter((k) => {
    const j = jugements.get(k);
    return j !== undefined && ecrire(j.eveille);
  }).sort();
  for (const k of aEcrire) {
    await c.query('INSERT INTO journee_cercle (cercle_id, jour, eveille) VALUES ($1, $2, $3) ON CONFLICT (cercle_id, jour) DO NOTHING',
      [k, jour, jugements.get(k)?.eveille]);
  }
  // Deux lectures en même temps : la seconde a attendu la première ; elle relit ce que la première a écrit.
  if (aEcrire.length > 0) await lire(aEcrire);
  return sortie;
}

/** Pour le lot 3 : l'éveil du cercle pendant le jour de jeu du dimanche (voir l'en-tête, « CE QUE LE LOT 3 APPELLE »). */
export async function eveilleLeDimanche(c: pg.ClientBase, cercle: string, dimanche: string, maintenant: Date, figer: boolean): Promise<boolean> {
  return (await eveilsDuJour(c, [cercle], dimanche, maintenant, figer)).get(cercle) ?? false;
}

/** Fige l'éveil du jour de jeu en cours dans tous les cercles du joueur, s'il est figeable (à partir de 18h11) : la
 *  première lecture d'Aujourd'hui, et l'ouverture d'une manche. Ne fait rien avant 18h11. */
export async function figerLesEveils(c: pg.ClientBase, joueur: string, maintenant: Date): Promise<void> {
  const jour = jourDeJeu(maintenant);
  if (!eveilFigeable(jour, maintenant)) return;
  const cercles = (await c.query<{ cercle: string }>('SELECT cercle_id AS cercle FROM membre WHERE joueur_id = $1', [joueur])).rows;
  await eveilsDuJour(c, cercles.map((l) => l.cercle), jour, maintenant, true);
}

/** Avant un départ (`avantDepart`, deviner.ts), au nom du partant, dans la transaction du départ, dans les cercles qu'il
 *  quitte : fige l'éveil du dernier dimanche, tant qu'aucune ligne ne le garde (ses titres ne sont pas encore figés),
 *  quel que soit le jour ; puis celui du jour en cours, à partir de 18h11, et déjà de 18h00 à 18h11 s'il vaut
 *  « éveillé ». Ainsi, un départ ne change pas l'éveil (en-tête, « QUAND »). Le dimanche, plus ancien, s'écrit
 *  d'abord (« L'ORDRE DES ÉCRITURES »). */
export async function figerAvantDepart(c: pg.ClientBase, cercles: readonly string[], maintenant: Date): Promise<void> {
  const jour = jourDeJeu(maintenant);
  const dimanche = dernierDimanche(jour);
  if (dimanche !== jour) await eveilsDuJour(c, cercles, dimanche, maintenant, true);
  const figeable = eveilFigeable(jour, maintenant);
  await eveilsEtEcritures(c, cercles, jour, maintenant, (eveille) => figeable || eveille);
}

/** Les membres actifs de chacun de ces cercles, maintenant (le bandeau `cercle_incomplet`) : ses membres d'aujourd'hui,
 *  moins ceux que le jugement de 18h a mis en pause (en-tête, « Actif »). Un cercle qui n'est pas un des siens : 0. */
export async function membresActifs(c: pg.ClientBase, cercles: readonly string[], maintenant: Date): Promise<Map<string, number>> {
  const jugements = cercles.length === 0 ? new Map<string, JugementDuCercle>() : await juger(c, cercles, jourDeJeu(maintenant));
  return new Map(cercles.map((k) => {
    const j = jugements.get(k);
    return [k, j === undefined ? 0 : j.membres - j.enPause.length];
  }));
}
