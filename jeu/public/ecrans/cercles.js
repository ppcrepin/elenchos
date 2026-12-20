// @ts-check
// Les écrans des cercles, de l'invitation, de l'annonce et du miroir : 5.1, 5.6, 4.2 (version de l'étape 2), 1.14,
// 1.15, 5.13, 1.10, 1.11 (CONTRAT.md, 2.6 et 2.7). Travail 2-4 : seul auteur de ce fichier pendant l'étape 2. Chaque
// écran tient la place de l'écran à construire (`provisoire`, qui garde le bloc du message de 18h du porteur).
// Les mots : textes/cercles.js.

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */

/** 5.1 : nommer le cercle (`POST /api/cercle`). @type {Ecran} */
export const nommerCercle = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'nommer_cercle' }) };
/** 1.10, et 1.11 si `aDeviner` : l'annonce d'arrivée, puis le miroir. @type {Ecran} */
export const annonce = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'annonce' }) };

/** L'onglet Le Cercle (4.2) : `POST /api/cercle/voir`. Reçoit la barre des onglets à poser en bas.
 *  @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletCercle(vue, g, onglets) {
  return provisoire(vue, g, { nom: 'cercle', onglets });
}
