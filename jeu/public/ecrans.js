// @ts-check
// Le dessin de l'écran choisi (étape 2, travail 2-0 ; gardien : 2-0) : à chaque `Choix` de ecran.js, son écran, pris
// au module de son travail. Ce fichier ne contient aucun écran : un travail remplit le sien dans ecrans/, sans y
// toucher.
//
//   appareil, mise_a_jour, hors_ligne, injoignable, chargement, accueil   ecrans/socle.js (2-0)
//   lien, carte, entree, fin_entree                                        ecrans/entree.js (2-2)
//   nommer_cercle, annonce, et l'onglet Le Cercle                          ecrans/cercles.js (2-4)
//   l'onglet Aujourd'hui                                                   ecrans/aujourdhui.js (2-0), qui passe
//                                                                          l'étape à deviner.js (2-5), repondre.js (2-6)
//   revelation                                                             ecrans/revelation.js (2-7), qui tient aussi
//                                                                          l'écran du jeu, sur l'onglet, le temps d'une
//                                                                          révélation rouverte ou d'une fiche (ajout de 2-7)
//   l'onglet Moi (et les Réglages)                                         ecrans/moi.js (étape 3), qui passe à
//                                                                          l'étape 2 la main à ecrans/reglages.js (2-9)
//   fin_du_test (« Le test se termine le … »)                              ecrans/reglages.js (2-9)
// Les écrans du compte (1.8, 1.9, Rejoindre) sont des suites de fin_entree et de l'accueil : ecrans/compte.js (2-3), à
// créer par 2-3.

import { bandeauReseau } from './composants.js';
import { chargerAujourdhui, chargerPourLePoint, journeeAFaire, ongletAujourdhui, oublierAujourdhui } from './ecrans/aujourdhui.js';
import { annonce, chargerCercle, nommerCercle, ongletCercle, oublierBandeauCree } from './ecrans/cercles.js';
import { carte, entree, finEntree, lien } from './ecrans/entree.js';
import { chargerMoi, ongletMoi } from './ecrans/moi.js';
import { finDuTest } from './ecrans/reglages.js';
import { revelation, revelationPrendLaMain } from './ecrans/revelation.js';
import { accueil, appareil, chargement, horsLigne, injoignable, miseAJour } from './ecrans/socle.js';
import { barreOnglets } from './onglets.js';

/** @typedef {import('./ecrans/type.js').Vue} Vue */
/** @typedef {import('./ecrans/type.js').Gestes} Gestes */
/** @typedef {import('./ecrans/type.js').Ecran} Ecran */
/** @typedef {import('./ecran.js').NomEcran} NomEcran */

/** Le jeu : l'onglet ouvert, avec la barre des onglets. @type {Ecran} */
const jeu = {
  dessiner(vue, g) {
    // La révélation rouverte depuis Aujourd'hui (E3), ou la fiche d'un texte (5.4), tient l'écran (ajout de 2-7).
    if (revelationPrendLaMain()) return revelation.dessiner(vue, g);
    const c = vue.affichage.choix;
    const onglet = c.ecran === 'jeu' ? c.onglet : 'aujourdhui';
    // Le point de l'onglet Aujourd'hui, tant que Deviner ou Répondre attend (23 décembre 2026 ; onglets.js).
    const onglets = barreOnglets(onglet, g.choisirOnglet, { aFaire: journeeAFaire() });
    if (onglet === 'cercle') return ongletCercle(vue, g, onglets);
    if (onglet === 'moi') return ongletMoi(vue, g, onglets);
    return ongletAujourdhui(vue, g, onglets);
  },
  async charger(vue, g) {
    if (revelationPrendLaMain()) { await revelation.charger?.(vue, g); return; }
    const c = vue.affichage.choix;
    if (c.ecran === 'jeu' && c.onglet === 'aujourdhui') await chargerAujourdhui(vue, g);
    // Depuis Le Cercle et Moi, Aujourd'hui aussi, pour le point de l'onglet, une fois par état relu
    // (ecrans/aujourdhui.js, `chargerPourLePoint`). L'onglet ouvert ne l'attend pas : Aujourd'hui est la route la plus
    // lourde (revue de code du 23 décembre 2026, constat 1).
    if (c.ecran === 'jeu' && c.onglet === 'cercle') { point(vue, g); await chargerCercle(vue, g); }
    if (c.ecran === 'jeu' && c.onglet === 'moi') { point(vue, g); await chargerMoi(vue, g); }
  },
};

/** Le point de l'onglet Aujourd'hui, chargé à part : l'écran se redessine à son retour seulement si le point change (un
 *  dessin de plus ferait perdre sa place à un champ en cours de frappe). @param {Vue} vue @param {Gestes} g */
function point(vue, g) {
  const avant = journeeAFaire();
  void chargerPourLePoint(vue, g).then(() => { if (journeeAFaire() !== avant) g.rendre(); });
}

/** La session change (un jeton rangé, ou oublié : app.js) : ce que les écrans gardent d'Aujourd'hui pour l'ancienne
 *  s'efface (P-11 ; revue de code du 23 décembre 2026, constat 5). */
export function oublierLaSession() {
  oublierAujourdhui();
  oublierBandeauCree();
}

/** Chaque écran du choix (ecran.js). Le type exige un écran pour chaque `Choix`. @type {Readonly<Record<NomEcran, Ecran>>} */
export const ECRANS = Object.freeze({
  appareil, mise_a_jour: miseAJour, hors_ligne: horsLigne, injoignable, chargement, accueil,
  lien, carte, entree, fin_entree: finEntree,
  nommer_cercle: nommerCercle, annonce,
  revelation,
  fin_du_test: finDuTest,
  jeu,
});

/**
 * L'écran entier, avec le bandeau du réseau en haut s'il le faut (N18 : il ne cache jamais le geste principal).
 * @param {Vue} vue @param {Gestes} g @returns {HTMLElement}
 */
export function dessiner(vue, g) {
  const e = ECRANS[vue.affichage.choix.ecran].dessiner(vue, g);
  if (vue.affichage.bandeau !== null) e.insertBefore(bandeauReseau(vue.affichage.bandeau), e.firstChild);
  return e;
}

/** Ce que l'écran doit aller chercher, s'il le faut. @param {Vue} vue @param {Gestes} g */
export async function charger(vue, g) {
  await ECRANS[vue.affichage.choix.ecran].charger?.(vue, g);
}
