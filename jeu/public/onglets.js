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

/**
 * La barre des onglets : trois boutons, l'onglet ouvert marqué pour VoiceOver (`aria-current="page"`). Toucher
 * l'onglet ouvert ne fait rien de plus que le rouvrir (retour en haut de l'onglet).
 * @param {Onglet} ouvert
 * @param {(o: Onglet) => void} choisir
 */
export function barreOnglets(ouvert, choisir) {
  return h('nav', { classe: 'tabbar', 'aria-label': t(COMMUN.onglets.barre) },
    ONGLETS.map((o) => h('button', {
      type: 'button', classe: 'tab', 'aria-current': o === ouvert ? 'page' : null, 'data-onglet': o, geste: () => choisir(o),
    }, t(COMMUN.onglets[o]))));
}
