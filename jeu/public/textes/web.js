// @ts-check
// Les mots de la porte web (D-094) ne sont pas ici : ils vivent dans `jeu/web/textes-web.js`, hors de ce que
// l'application embarque (D-094, point 2 ; revue de la fusion, constat 6). Dans la page de /jouer/, la table d'import
// du serveur (src/serveur/porte-web.ts, C1) mène ce module à celui-là. Dans l'application iPhone, c'est ce module-ci,
// vide : aucun écran ne lit ces mots sans `g.web` (ecrans/type.js), qui n'existe que dans un navigateur.
// Attention : ce module vide a le type des vrais mots, donc `tsc` ne voit pas une lecture sans garde. Toute lecture hors
// de `g.web` casse l'écran sur iPhone.

/** @typedef {typeof import('../../web/textes-web.js').WEB} MotsDuNavigateur */

/** Vide dans l'application ; son type est celui des mots du navigateur, pour que les écrans se vérifient. */
export const WEB = /** @type {MotsDuNavigateur} */ (/** @type {unknown} */ (Object.freeze({})));
