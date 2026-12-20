// @ts-check
// Les écrans du socle (étape 2, travail 2-0 ; gardien : 2-0) : l'iPad ou le Mac (N2), la mise à jour requise, sans
// réseau et sans réponse (N18), le chargement, l'accueil (N1) ; et l'écran provisoire d'un compte, celui de l'étape 1,
// qui tient la place des écrans du jeu tant que leurs travaux ne les ont pas construits (ici, `provisoire`).

import { avis, btn1, ecran, h, p, t, titre } from '../composants.js';
import { TEXTES } from '../textes.js';
import { basDeLAccueil, ecranDeConnexion } from './compte.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */

const { commun: C, accueil: A, repondre: R } = TEXTES;

/** @type {Ecran} */
export const appareil = { dessiner: () => ecran({ nom: 'appareil', seul: true, corps: [titre(C.appareil.titre), p(t(C.appareil.texte))] }) };

/** @type {Ecran} */
export const miseAJour = { dessiner: () => ecran({ nom: 'mise_a_jour', seul: true, corps: [titre(C.miseAJour.titre), p(t(C.miseAJour.texte))] }) };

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

/** N1, variante application. Son bouton, et « Retrouver ton compte » qui peut prendre sa place, viennent du compte
 *  (2-3, ecrans/compte.js) : « Se connecter avec Apple » tant qu'Apple est la seule voie, sinon « Me connecter ».
 *  @type {Ecran} */
export const accueil = {
  dessiner: (vue, g) => ecranDeConnexion(vue, g) ?? ecran({
    nom: 'accueil', seul: true,
    corps: [titre(A.titre), p(t(A.texte)), avis(vue.avis)],
    bas: basDeLAccueil(vue, g),
  }),
};

/**
 * N10, le bloc du message de 18h, dans sa forme de l'étape 1 (l'exception de D-068, pour le seul compte du porteur) :
 * l'accord d'iOS n'est demandé qu'après un toucher. Le travail 2-6 le remet à sa place, au compte à rebours, avec la
 * formule de l'étape 2 (textes/repondre.js, `message.explication`).
 * @param {Vue} vue @param {Gestes} g
 */
export function blocMessageEtape1(vue, g) {
  const m = vue.message;
  return h('div', { classe: 'box' },
    m.abonne ? p(t(R.message.abonne))
      : m.accord === 'refuse' ? p(t(R.message.refuse))
        : [p(t(R.message.explicationEtape1)), btn1(R.message.bouton, g.recevoirMessage, { inactif: vue.occupe || m.accord === null, principal: false })],
    avis(m.avis));
}

/**
 * L'écran provisoire d'un compte (étape 1) : il tient la place d'un écran du jeu tant que son travail ne l'a pas
 * construit. Il garde le bloc du message de 18h, pour que le porteur continue de vérifier sa réception.
 * @param {Vue} vue @param {Gestes} g @param {{ onglets?: HTMLElement | null, nom?: string }} [o]
 */
export function provisoire(vue, g, o = {}) {
  return ecran({
    nom: o.nom ?? 'provisoire', onglets: o.onglets ?? null,
    corps: [titre(A.provisoire.titre), p(t(A.provisoire.texte)), vue.message.disponible ? blocMessageEtape1(vue, g) : null],
  });
}
