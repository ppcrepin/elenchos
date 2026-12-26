// @ts-check
// La phrase de la raison écrite (D-142 point 2 ; docs/etape-6/rapports/raison-ecrite-plan-backend.md, partie 1.6) : sa
// forme normale et son compte. Une seule définition pour l'écran et pour le serveur : l'écran s'en sert pour son
// compteur (« 64/80 »), le serveur pour son examen (src/serveur/raison-ecrite.ts), avant tout filtre et tout chiffrement.
//
// Pourquoi ici : l'interface est du JavaScript servi tel quel (aucune construction), elle ne peut pas lire
// src/regles/ (du TypeScript, hors de tsconfig.interface.json). Le serveur, lui, peut lire ce module : c'est le seul
// de l'interface qu'il importe. Il ne touche donc ni à l'écran, ni au réseau, ni à l'heure, et n'utilise que ce que
// WebKit (iOS 15) et Node 22 ont tous deux : `normalize`, `Intl.Segmenter`, `TextEncoder`.
// Ses types, pour le serveur comme pour l'écran, sont dans phrase-ecrite.d.ts, à tenir avec lui : un test vérifie que
// les deux nomment les mêmes choses (tests/socle/raison-ecrite-sans-base.test.ts).
//
// Exemples : « Trop  cher » (deux espaces) devient « Trop cher » ; un « é » tapé en une ou en deux touches compte 1 ;
// une famille en émoji (👨‍👩‍👧‍👦, 25 octets) compte 1. Un retour à la ligne ou un caractère invisible ne sont pas retirés
// ici : le serveur les refuse (motif « lignes »), pour que le joueur voie ce qu'il envoie.

/** Le plus de signes d'une phrase (D-142 point 2). */
export const SIGNES_MAX = 80;
/** Le plus d'octets d'une phrase en UTF-8 (plan, 1.3) : 80 émojis composés dépasseraient la place chiffrée.
 *  Changer cette valeur change le format chiffré (351 octets) : les phrases déjà gardées ne s'ouvriraient plus. */
export const OCTETS_MAX = 320;

/**
 * La forme normale d'une phrase : NFC ; chaque suite d'espaces (l'espace ordinaire, l'insécable, la fine, et toute
 * autre espace d'Unicode) devient une seule espace ordinaire ; celles du début et de la fin sont retirées. Rien
 * d'autre ne change. Une phrase vide ici vaut « aucune », sans phrase.
 * @param {string} brut
 * @returns {string}
 */
export function normaliserPhrase(brut) {
  return brut.normalize('NFC').replace(/\p{Zs}+/gu, ' ').replace(/^ | $/g, '');
}

/** @typedef {{ segment(texte: string): Iterable<{ segment: string }> }} Segmenteur */
// `Intl.Segmenter` n'est pas dans les types d'ES2020 de l'interface : lu sans eux, et vérifié à l'usage.
const Segmenter = /** @type {{ Segmenter?: new (langue: string, o: { granularity: 'grapheme' }) => Segmenteur }} */ (
  /** @type {unknown} */ (Intl)).Segmenter;
/** @type {Segmenteur | null} */
const SEGMENTEUR = typeof Segmenter === 'function' ? new Segmenter('fr', { granularity: 'grapheme' }) : null;
const ENCODEUR = new TextEncoder();

/**
 * Le repli, sur un navigateur sans `Intl.Segmenter` : les points de code. Un graphème en a toujours au moins un, donc
 * ce repli compte autant ou plus, jamais moins (vérifié sur le corpus des tests). Le serveur, lui, refuse de démarrer
 * sans `Intl.Segmenter` (src/serveur/raison-ecrite.ts) : il ne s'en sert jamais.
 * @param {string} phrase
 * @returns {string[]}
 */
export function signesParPointsDeCode(phrase) {
  return Array.from(phrase);
}

/**
 * Les signes d'une phrase : ce que l'œil compte comme un caractère (les graphèmes d'Unicode).
 * @param {string} phrase
 * @returns {string[]}
 */
export function signes(phrase) {
  return SEGMENTEUR === null ? signesParPointsDeCode(phrase) : Array.from(SEGMENTEUR.segment(phrase), (s) => s.segment);
}

/** @param {string} phrase @returns {number} */
export function compterSignes(phrase) {
  return signes(phrase).length;
}

/** @param {string} phrase @returns {number} */
export function compterOctets(phrase) {
  return ENCODEUR.encode(phrase).length;
}

/**
 * 80 signes et 320 octets au plus. Se lit sur la forme normale : `longueurPermise(normaliserPhrase(champ))`.
 * @param {string} phrase
 * @returns {boolean}
 */
export function longueurPermise(phrase) {
  return compterSignes(phrase) <= SIGNES_MAX && compterOctets(phrase) <= OCTETS_MAX;
}
