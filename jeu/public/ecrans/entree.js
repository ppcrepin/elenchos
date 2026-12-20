// @ts-check
// Les écrans du lien, de la carte et du défi : 1.2 à 1.7, N5, N12, N13, N15 (premier moment), N16, 5.14 (CONTRAT.md,
// 2.2 à 2.4). Travail 2-2 : seul auteur de ce fichier pendant l'étape 2. Chaque écran ci-dessous tient la place de
// l'écran à construire (`provisoire`) ; 2-2 le remplace par le sien, sans toucher à ecrans.js.
// Les mots : textes/entree.js. Les blocs : composants.js. Le lien reçu : `Choix` « lien » (ecran.js, `jetonDuLien`).

import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Ecran} Ecran */

/** Un lien vient d'arriver : `POST /api/lien`, puis 1.2, N16 ou l'issue du lien. @type {Ecran} */
export const lien = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'lien' }) };
/** La carte de consentement (1.3, N5) : `GET /api/accord`, `POST /api/accord`. @type {Ecran} */
export const carte = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'carte' }) };
/** Le défi : 1.2, 1.4, 1.5, 1.6 (`GET /api/entree`, `POST /api/entree/repondre`). @type {Ecran} */
export const entree = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'entree' }) };
/** La fin du défi : 1.7 ou N16, puis le compte (ecrans/compte.js) ou N15. @type {Ecran} */
export const finEntree = { dessiner: (vue, g) => provisoire(vue, g, { nom: 'fin_entree' }) };
