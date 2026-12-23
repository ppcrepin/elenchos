// @ts-check
// Les trois onglets (§6 ; maquettes finales : Aujourd'hui, Le Cercle, Moi), au bas de chaque écran du jeu (étape 2,
// travail 2-0 ; origine : `tabbar` d'interface.js, second essai). L'onglet ouvert est un choix de l'écran, gardé dans
// la mémoire du script seulement (P-11) : à l'ouverture de l'application, on revient à Aujourd'hui.
// Ce que montre chaque onglet est écrit par son travail (ecrans/aujourdhui.js, ecrans/cercles.js, ecrans/moi.js).

import { h, t } from './composants.js';
import { COMMUN } from './textes/commun.js';

/** @typedef {'aujourdhui' | 'cercle' | 'moi'} Onglet */

/** Dans l'ordre de la barre. @type {readonly Onglet[]} */
export const ONGLETS = Object.freeze(['aujourdhui', 'cercle', 'moi']);

/** Le point de l'onglet Aujourd'hui (23 décembre 2026 ; dessin : docs/etape-6/rapports/premier-jour-direction-artistique.md,
 *  variante de la partie 1 ; règles : premier-jour-ux.md, partie 4) : un point caramel de 8 px, sans chiffre, tant que
 *  Deviner ou Répondre attend, vu depuis Le Cercle et Moi ; il s'éteint quand Répondre est fait. Jamais sur l'icône de
 *  l'iPhone. `false` le retire sans rien toucher d'autre (le repli que prévoit la Direction artistique). */
export const POINT_ONGLET = true;

/**
 * La barre des onglets : trois boutons, l'onglet ouvert marqué pour VoiceOver (`aria-current="page"`). Toucher
 * l'onglet ouvert ne fait rien de plus que le rouvrir (retour en haut de l'onglet). `aFaire` : Deviner ou Répondre
 * attend (ecrans/aujourdhui.js, `journeeAFaire`) ; le point se pose sur Aujourd'hui quand un autre onglet est ouvert
 * (sur Aujourd'hui, la frise le dit déjà), et VoiceOver lit « Aujourd'hui, à faire ».
 * @param {Onglet} ouvert
 * @param {(o: Onglet) => void} choisir
 * @param {{ aFaire?: boolean }} [o]
 */
export function barreOnglets(ouvert, choisir, o = {}) {
  const point = POINT_ONGLET && o.aFaire === true && ouvert !== 'aujourdhui';
  return h('nav', { classe: 'tabbar', 'aria-label': t(COMMUN.onglets.barre) },
    ONGLETS.map((x) => {
      const marque = point && x === 'aujourdhui';
      return h('button', {
        type: 'button', classe: marque ? 'tab a-faire' : 'tab', 'aria-current': x === ouvert ? 'page' : null, 'data-onglet': x,
        'aria-label': marque ? t(COMMUN.onglets.aFaire) : null, geste: () => choisir(x),
      }, t(COMMUN.onglets[x]));
    }));
}
