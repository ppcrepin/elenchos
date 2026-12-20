// @ts-check
// Les étapes Répondre et En attendant d'Aujourd'hui : 1.12, 1.13, 2.3, 2.4, 2.5, 5.10, 5.12 ; le bloc N10 à sa place ;
// le refus `texte_ferme` ; la réponse en retard (CONTRAT.md, 2.8 et 2.13). Travail 2-6 : seul auteur de ce fichier
// pendant l'étape 2. Les mots : textes/repondre.js ; le compte à rebours : `compteARebours` (composants.js), qui ne lit
// jamais l'heure du téléphone. ecrans/aujourdhui.js appelle ces fonctions selon `Aujourdhui.etape.type`.

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').EtapeRepondre} EtapeRepondre */
/** @typedef {import('../../src/contrat.ts').EtapeEnAttendant} EtapeEnAttendant */

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} _a @param {EtapeRepondre} _etape @param {HTMLElement} onglets */
export function dessinerRepondre(vue, g, _a, _etape, onglets) {
  return provisoire(vue, g, { nom: 'repondre', onglets });
}

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} _a @param {EtapeEnAttendant} _etape @param {HTMLElement} onglets */
export function dessinerEnAttendant(vue, g, _a, _etape, onglets) {
  return provisoire(vue, g, { nom: 'en_attendant', onglets });
}
