// @ts-check
// La révélation de 18h, les titres du dimanche, la fiche d'un texte : 2.7a à 2.7f, 3.3a à 3.3d, 5.4 (CONTRAT.md,
// 2.9). Travail 2-7 : seul auteur de ce fichier pendant l'étape 2. Le temps de la révélation, la palette du soir :
// poser `data-palette="soir"` sur <html> (style.css) en entrant, l'ôter en sortant. Les mots : textes/revelation.js.

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Ecran} Ecran */

/** La révélation, à sa reprise (`GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/vu`). @type {Ecran} */
export const revelation = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'revelation' }) };
