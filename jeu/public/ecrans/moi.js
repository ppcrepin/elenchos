// @ts-check
// L'onglet Moi : le portrait, les titres, l'historique (4.1, 5.11, 5.2, 5.3), et l'entrée des Réglages (5.7). Étape 3
// (ou 2-17, si la voie rapide est retenue) : seul auteur, le travail qui le construit. À l'étape 2, l'onglet est réduit au
// pseudo et à l'entrée des Réglages (plan-etape2.md, partie 1) : il passe la main aux écrans du travail 2-9
// (ecrans/reglages.js), qui tiennent aussi les Réglages, N6 et N14.

import { chargerMoi as chargerMoiEtape2, ongletMoiEtape2 } from './reglages.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */

/** @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletMoi(vue, g, onglets) {
  return ongletMoiEtape2(vue, g, onglets);
}

/** Ce que l'onglet va chercher quand il s'ouvre, puis à chaque nouvel état. @param {Vue} vue @param {Gestes} g */
export async function chargerMoi(vue, g) {
  await chargerMoiEtape2(vue, g);
}
