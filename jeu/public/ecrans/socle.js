// @ts-check
// Les écrans du socle (étape 2, travail 2-0 ; gardien : 2-0) : l'iPad ou le Mac (N2), la mise à jour requise, sans
// réseau et sans réponse (N18), le chargement, l'accueil (N1) ; et l'écran provisoire d'un compte, celui de l'étape 1,
// qui tient la place des écrans du jeu tant que leurs travaux ne les ont pas construits (ici, `provisoire`).
// L'exception de D-068 (le bloc du message de 18h sur cet écran, dès la connexion du porteur) a pris fin avec le travail
// 2-9 : le bloc N10 ne vit plus qu'au compte à rebours, après la révélation du défi (D-005, condition 1 ; ecrans/
// repondre.js), et le message se coupe ou se rallume dans les Réglages (D-029 ; ecrans/reglages.js).

import { avis, btn1, ecran, h, p, t, titre } from '../composants.js';
import { TEXTES } from '../textes.js';
import { basDeLAccueil, ecranDeConnexion } from './compte.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */

const { commun: C, accueil: A, web: W } = TEXTES;

/** N2 : le Mac dans l'application ; sur la porte web (ses mots, textes/web.js), un ordinateur, ou Android hors de
 *  Chrome (`horsDeChrome`) : la fenêtre d'une messagerie (deux paragraphes, le menu puis le secours), un autre
 *  navigateur, ou un navigateur sans le service d'envoi de Google. @type {Ecran} */
export const appareil = {
  dessiner: (_vue, g) => {
    const hors = g.web ? g.web.horsDeChrome() : null;
    if (hors === null) {
      const m = g.web ? W.appareil : C.appareil;
      return ecran({ nom: 'appareil', seul: true, corps: [titre(m.titre), p(t(m.texte))] });
    }
    const H = W.horsDeChrome;
    const dit = hors === 'messagerie' ? [H.messagerie, H.secours] : [hors === 'navigateur' ? H.navigateur : H.sansMessage];
    return ecran({ nom: 'appareil', seul: true, corps: [titre(H.titre), ...dit.map((x) => p(t(x)))] });
  },
};

/** Une nouvelle version : l'App Store dans l'application ; sur la porte web, recharger la page (C3). @type {Ecran} */
export const miseAJour = {
  dessiner: (_vue, g) => {
    const web = g.web;
    return web
      ? ecran({ nom: 'mise_a_jour', seul: true, corps: [titre(C.miseAJour.titre), p(t(W.miseAJour.texte))], bas: btn1(W.miseAJour.recharger, () => web.recharger()) })
      : ecran({ nom: 'mise_a_jour', seul: true, corps: [titre(C.miseAJour.titre), p(t(C.miseAJour.texte))] });
  },
};

/** @type {Ecran} */
export const horsLigne = {
  dessiner: (vue, g) => ecran({
    nom: 'hors_ligne', seul: true,
    corps: [titre(C.reseau.titre), p(t(C.reseau.texte))],
    bas: btn1(C.reseau.reessayer, () => void g.actualiser(), { inactif: vue.occupe }),
  }),
};

/** @type {Ecran} */
export const injoignable = {
  dessiner: (vue, g) => ecran({
    nom: 'injoignable', seul: true,
    corps: [titre(C.reseau.injoignable)],
    bas: btn1(C.reseau.reessayer, () => void g.actualiser(), { inactif: vue.occupe }),
  }),
};

/** Le temps de la toute première réponse : un écran vide, sans mot (ni « ne répond pas », ni un écran faux). @type {Ecran} */
export const chargement = { dessiner: () => ecran({ nom: 'chargement', corps: h('div', { 'aria-busy': 'true' }) }) };

/** N1, variante application. Son bas, et « Retrouver ton compte » qui peut prendre sa place, viennent du compte
 *  (2-3, ecrans/compte.js) : « Créer mon cercle », puis « J'ai déjà un compte » (version publique, D-075).
 *  @type {Ecran} */
export const accueil = {
  dessiner: (vue, g) => ecranDeConnexion(vue, g) ?? ecran({
    nom: 'accueil', seul: true,
    corps: [titre(A.titre), p(t(A.promesse)), p(t(A.texte)), avis(vue.avis)],
    bas: basDeLAccueil(vue, g),
  }),
};

/**
 * L'écran provisoire d'un compte (étape 1) : il tient la place d'un écran du jeu tant que son travail ne l'a pas
 * construit (un onglet que le serveur ne sert pas encore).
 * @param {Vue} _vue @param {Gestes} _g @param {{ onglets?: HTMLElement | null, nom?: string }} [o]
 */
export function provisoire(_vue, _g, o = {}) {
  return ecran({
    nom: o.nom ?? 'provisoire', onglets: o.onglets ?? null,
    corps: [titre(A.provisoire.titre), p(t(A.provisoire.texte))],
  });
}
