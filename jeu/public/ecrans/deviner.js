// @ts-check
// L'étape Deviner d'Aujourd'hui : 2.1, 2.2, 5.8, et le refus `manche_fermee` (CONTRAT.md, 2.8). Travail 2-5 : seul
// auteur de ce fichier pendant l'étape 2. Les mots : textes/deviner.js ; le repère de la journée : `repere`
// (composants.js). ecrans/aujourdhui.js appelle `dessinerDeviner` quand `Aujourdhui.etape.type` vaut « deviner ».

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').EtapeDeviner} EtapeDeviner */

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} _a @param {EtapeDeviner} _etape @param {HTMLElement} onglets */
export function dessinerDeviner(vue, g, _a, _etape, onglets) {
  return provisoire(vue, g, { nom: 'deviner', onglets });
}
