// @ts-check
// Le dessin de l'écran choisi (étape 2, travail 2-0 ; gardien : 2-0) : à chaque `Choix` de ecran.js, son écran, pris
// au module de son travail. Ce fichier ne contient aucun écran : un travail remplit le sien dans ecrans/, sans y
// toucher.
//
//   appareil, mise_a_jour, hors_ligne, injoignable, chargement, accueil   ecrans/socle.js (2-0)
//   lien, carte, entree, fin_entree                                        ecrans/entree.js (2-2)
//   defi_arrete (« Ce lien ne marche plus », le défi arrêté)               ecrans/defi-arrete.js (lot 7)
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

import { isolerLaFeuille, placerLeReseau } from './composants.js';
import { chargerAujourdhui, chargerPourLePoint, journeeAFaire, ongletAujourdhui, oublierAujourdhui } from './ecrans/aujourdhui.js';
import { annonce, chargerCercle, nommerCercle, ongletCercle, oublierLeCercle } from './ecrans/cercles.js';
import { ecranDeConnexion, oublierLaConnexion, oublierLaFinDEffacement as oublierLaFinDEffacementDuCompte, oublierLeSuiviDuDefi, refusGarde as refusGardeDuCompte } from './ecrans/compte.js';
import { defiArrete, oublierLaFinDEffacement as oublierLaFinDEffacementDuDefiArrete, refusGarde as refusGardeDuDefiArrete } from './ecrans/defi-arrete.js';
import { oublierDeviner } from './ecrans/deviner.js';
import { carte, entree, finEntree, lien, oublierLaFinDEffacement as oublierLaFinDEffacementDuDefi, oublierLeDefi, refusGarde as refusGardeDuDefi } from './ecrans/entree.js';
import { chargerMoi, ongletMoi, quitterMoi } from './ecrans/moi.js';
import { finDuTest, oublierLaFinDEffacement as oublierLaFinDEffacementDesReglages, oublierLeCompte, refusGarde as refusGardeDesReglages } from './ecrans/reglages.js';
import { oublierRepondre } from './ecrans/repondre.js';
import { oublierLaRevelation, revelation, revelationPrendLaMain } from './ecrans/revelation.js';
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
    // Hors de Moi, la barre pleine qu'il a dessinée peut partir (ecrans/moi.js, `quitterMoi`).
    if (c.ecran === 'jeu' && c.onglet !== 'moi') quitterMoi();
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

/** L'état relu ne connaît plus de session (app.js) : aucun « C'est effacé. » laissé sans « Fermer » ne reste, celui des
 *  Réglages, du parcours de compte, du défi ou du défi arrêté (seconde revue de code du 23 décembre 2026, constat 1).
 *  L'écran de fin reste tant que l'état n'est pas relu ; relu (le retour au premier plan, le réseau revenu), c'est
 *  l'accueil. Un refus d'effacer (« Rien n'a été effacé. », ou le cas incertain), lui, reste jusqu'à « Fermer », à la
 *  place de l'accueil (`accueilOuRefus` ; revue de code de « Rien n'a été effacé », constat 2). Une nouvelle session
 *  rangée (`nouvelleSession`, app.js) les emporte tous, refus compris : aucun ne se montre à un joueur reconnecté
 *  (constat 3).
 *  @param {{ nouvelleSession?: boolean }} [o] */
export function oublierLesFinsDEffacement(o = {}) {
  oublierLaFinDEffacementDesReglages(o);
  oublierLaFinDEffacementDuCompte(o);
  oublierLaFinDEffacementDuDefi(o);
  oublierLaFinDEffacementDuDefiArrete(o);
}

/** Un lien d'invitation arrive sans session (app.js, `adresseRecue`) : le défi et la connexion laissés par quelqu'un
 *  d'autre ne reprennent pas ; le parcours repart du texte, rien de choisi (seconde revue de code, constat 3). */
export function oublierLeParcours() {
  oublierLeDefi();
  oublierLaConnexion();
}

/**
 * La session change (un jeton rangé, ou oublié), ou l'état relu n'est plus celui d'un compte (app.js) : ce que les
 * écrans gardent de l'ancienne s'efface, Aujourd'hui (Répondre, Deviner, la révélation et la fiche compris), Le Cercle,
 * Moi et les Réglages (P-11 ; revues de code du 23 décembre 2026 : ta journée, constat 5 ; « Moi, réduit », constats 1
 * et 8 ; ta journée et Moi, constat 1). Chacun de ces modules compte ses oublis : une lecture ou un geste partis pour
 * l'ancienne session n'y rangent rien, et rien ne repart sous le jeton de la suivante. L'écran ouvert, lui, ne change
 * pas.
 * `parcours` : aussi le défi (entree.js) et la connexion ou la création de compte (compte.js). Ces deux-là portent le
 * parcours de la personne qui tient l'iPhone à travers ses propres changements de jeton (la session provisoire de la
 * carte, le compte créé ou retrouvé), et s'oublient à leur fin ; ils ne s'oublient ici que pour une connexion faite par
 * l'accueil, ou une session disparue sans geste d'ici (échue, effacée d'un autre appareil).
 * @param {{ parcours?: boolean }} [o]
 */
export function oublierLaSession(o = {}) {
  oublierAujourdhui();
  oublierRepondre();
  oublierDeviner();
  oublierLaRevelation();
  oublierLeCercle();
  oublierLeCompte();
  oublierLeSuiviDuDefi();
  if (o.parcours) {
    oublierLeDefi();
    oublierLaConnexion();
  }
}

/** L'accueil, ou à sa place un refus d'effacer gardé jusqu'à « Fermer » (revue de code de « Rien n'a été effacé »,
 *  constat 2) : l'état relu sans session mène ici, et le refus se montre tant que « Fermer » n'est pas touché ; « Fermer »
 *  l'oublie, puis relit l'état. « Retrouver ton compte », ouvert par « Me connecter » d'un lien, passe devant : le joueur
 *  vient de le toucher. @type {Ecran} */
const accueilOuRefus = {
  dessiner: (vue, g) => ecranDeConnexion(vue, g) ?? refusGardeDesReglages(vue, g) ?? refusGardeDuCompte(vue, g) ?? refusGardeDuDefi(vue, g)
    ?? refusGardeDuDefiArrete(vue, g) ?? accueil.dessiner(vue, g),
};

/** Chaque écran du choix (ecran.js). Le type exige un écran pour chaque `Choix`. @type {Readonly<Record<NomEcran, Ecran>>} */
export const ECRANS = Object.freeze({
  appareil, mise_a_jour: miseAJour, hors_ligne: horsLigne, injoignable, chargement, accueil: accueilOuRefus,
  lien, carte, entree, fin_entree: finEntree, defi_arrete: defiArrete,
  nommer_cercle: nommerCercle, annonce,
  revelation,
  fin_du_test: finDuTest,
  jeu,
});

/**
 * L'écran entier, avec le message du réseau s'il le faut (N18 : il ne cache jamais le geste principal) : dans l'en-tête
 * d'Aujourd'hui, dans la ligne d'avis d'un écran de passage, ou en haut (composants.js, `placerLeReseau`). Sous une
 * feuille ouverte, le reste de l'écran est inerte (composants.js, `isolerLaFeuille`).
 * @param {Vue} vue @param {Gestes} g @returns {HTMLElement}
 */
export function dessiner(vue, g) {
  const e = ECRANS[vue.affichage.choix.ecran].dessiner(vue, g);
  if (vue.affichage.bandeau !== null) placerLeReseau(e, vue.affichage.bandeau);
  isolerLaFeuille(e);
  return e;
}

/** Ce que l'écran doit aller chercher, s'il le faut. @param {Vue} vue @param {Gestes} g */
export async function charger(vue, g) {
  await ECRANS[vue.affichage.choix.ecran].charger?.(vue, g);
}
