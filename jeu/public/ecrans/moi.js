// @ts-check
// L'onglet Moi : le portrait, les titres, l'historique (4.1, 5.11, 5.2, 5.3), et l'entrée des Réglages (5.7, travail
// 2-9 : ecrans/reglages.js à créer par 2-9). Étape 3 (ou 2-17, si la voie rapide est retenue) : seul auteur, le travail
// qui le construit. D'ici là, l'onglet montre l'écran provisoire d'un compte.

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */

/** @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletMoi(vue, g, onglets) {
  return provisoire(vue, g, { nom: 'moi', onglets });
}
