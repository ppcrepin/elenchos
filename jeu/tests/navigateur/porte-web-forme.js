// @ts-check
// La forme de la porte web, vérifiée à la compilation (`tsc -p tsconfig.interface.json`), sans rien exécuter :
// web/natif-web.js rend chaque fonction de public/natif.js, avec une forme qu'acceptent les modules communs qui
// l'importent (D-094 ; docs/etape-6/android-construction.md, C1). Si natif.js gagne une fonction, ou en change une, et
// que natif-web.js ne suit pas, la compilation échoue ici. `appareil` est à part : il rend deux appareils de plus et les
// gestes du navigateur (`web`), que app.js lit en élargissant le type.

import * as natif from '../../public/natif.js';
import * as natifWeb from '../../web/natif-web.js';

/** @typedef {typeof natif} Natif */

/** Toutes les fonctions de natif.js, sauf `appareil`, avec leur forme exacte. @type {Omit<Natif, 'appareil'>} */
export const memeForme = natifWeb;

/** `appareil` : le numéro de fabrication, un appareil connu de ecran.js, et les gestes du navigateur.
 *  @type {() => Promise<{ appareil: import('../../public/ecran.js').Appareil, fabrication: number,
 *    web: import('../../public/ecrans/type.js').PorteWeb }>} */
export const appareilWeb = natifWeb.appareil;

/** Et natif.js tient toujours dans ce que lit app.js. @type {() => Promise<{ appareil: import('../../public/ecran.js').Appareil, fabrication: number }>} */
export const appareilApplication = natif.appareil;
