// @ts-check
// L'onglet Moi : le portrait, les titres, l'historique (4.1, 5.11, 5.2, 5.3), et l'entrée des Réglages (5.7). Étape 3
// (ou 2-17, si la voie rapide est retenue) : seul auteur, le travail qui le construit. Les Réglages, N6 et N14 restent
// aux écrans du travail 2-9 (ecrans/reglages.js).
//
// « Moi, réduit » (23 décembre 2026 ; rapports docs/etape-6/rapports/premier-jour-ux.md, partie 3,
// premier-jour-direction-artistique.md, partie 2, et premier-jour-game-design.md, partie 2) : une maquette qui marche,
// pour que le porteur voie l'écran avant de choisir. L'onglet montre :
// - l'en-tête « Moi », et en haut à droite « ⚙ Réglages », le mot écrit en clair à côté de la roue (demande de
//   Juridique, 23 décembre 2026 : c'est le chemin que « Qui, durée, droits » écrit huit fois, « Moi › Réglages › … »,
//   pour retirer son accord et tout effacer ; il doit se trouver sans deviner). Il mène aux Réglages, inchangés ;
// - le pseudo ;
// - « Ton portrait se dessine », la barre (règle 18) : un double filet caramel pour ce qui est posé, un pointillé pour
//   ce qui reste, une perle au bout ; aucun chiffre, ni à l'écran ni pour VoiceOver (D-026) ; puis la ligne de la règle
//   18 que le serveur choisit (`Moi.ligne`) ;
// - les curseurs, dessinés comme au bilan d'entrée (`curseur`, composants.js : la bande de la vidéo, option A de la
//   Direction artistique, 24 décembre 2026), dans l'ordre que le serveur donne (règle 19).
// Ce que l'onglet ne montre pas encore : les tempéraments (aucun ne peut exister avant huit semaines de jeu, règle 13 :
// le serveur rend une liste vide ; leur dessin vient avec l'écran complet du portrait), les titres et l'historique
// (5.2, 5.3), le lien vers Aujourd'hui que propose UX (hors de cette maquette).
//
// DEUX VARIANTES, derrière la seule constante `VARIANTE_DE_MOI` :
// - 'tous' : les huit curseurs que le serveur sert, et la phrase validée de 5.11 (« Chaque réponse le précise. Il faut
//   environ trois mois pour les premiers curseurs nets. ») : l'état « portrait pas encore formé » de la maquette 5.11
//   (D-014). C'était la valeur jusqu'au 24 décembre 2026 ;
// - 'touches' : les seuls curseurs dont la tension a reçu au moins une réponse (`CurseurDeMoi.touche`) et, sous la
//   liste, « Les prochains textes en ajouteront d'autres. » tant que Moi ne montre que les curseurs de l'entrée (la
//   règle de Game design, curseurs-dessin-game-design.md, partie 3, 24 décembre 2026 ; jusque-là : tant qu'il restait
//   une tension sans réponse) : la proposition d'UX. C'est la valeur depuis le 24 décembre 2026 : le choix de l'orchestrateur, par délégation du porteur (D-102),
//   encore relu par Cohérence ; il tient dans cette seule constante, et dans un commit à part, pour pouvoir être retiré
//   seul. La phrase sous la barre est la même dans les deux variantes, la phrase validée de 5.11 (synthèse du premier
//   jour, docs/etape-6/premier-jour-propositions.md, désaccord 5 : on la garde, faute d'essai).
//
// Le repli : un serveur plus ancien que l'application ne sert pas `GET /api/moi` (`introuvable`). L'onglet montre alors
// l'écran de l'étape 2 (le pseudo et « Réglages »), sans message d'erreur, et redemande à chaque ouverture.
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : la dernière réponse de `GET /api/moi`, oubliée
// avec le reste du compte (`oublierAussi`, ecrans/reglages.js) dès que la session change ou n'est plus un compte, et
// dès qu'un effacement a réussi (ecrans.js, `oublierLaSession` ; revue de code de « Moi, réduit », constats 1 et 8).
//
// Corrections de la revue de code du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-revue-moi.md) : l'en-tête et
// « ⚙ Réglages » restent dans l'écran d'erreur (constat 2) ; la barre pleine n'est notée vue qu'une fois dessinée, et
// seulement quand le serveur l'a notée, et l'écran ouvert la garde jusqu'à la sortie de l'onglet (constat 3) ; le titre
// « Moi » dans l'attente, et la lecture reprise sur lui (constat 7) ; le pseudo relu au retour des Réglages même si une
// lecture était en route, l'avis sous l'en-tête (constat 9).

import { avis, curseur, ecran, h, p, small, t } from '../composants.js';
import { TEXTES } from '../textes.js';
import { chargerMoi as chargerMoiEtape2, ongletMoiEtape2, oublierAussi, ouvrirReglages, sousEcranDeMoi } from './reglages.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Moi} Moi */

/** La variante de la maquette (voir plus haut) : 'touches', par délégation du porteur (D-102). Tant que le choix peut
 *  être renversé, 'tous' reste dans le code ; une fois le choix tenu, elle partira avec ses mots.
 *  @type {'tous' | 'touches'} */
const VARIANTE_DE_MOI = 'touches';

/** Le nombre de tensions que l'entrée touche : trois, toujours, pour tout compte. Le lot a exactement trois textes
 *  d'entrée (contrôle C4) et leurs trois tensions sont différentes (C19) : deux contrôles bloquants, qui font refuser le
 *  lot à l'import (src/serveur/controles-textes.ts, textes.ts), y compris quand un erratum change une étiquette ; un
 *  texte d'entrée, une fois en base, ne quitte ni son rôle ni son rang (C30) ; et un compte ne se crée qu'au bout des
 *  trois réponses du défi (CONTRAT.md 2.5 ; le bilan d'entrée montre ces trois tensions, routes/entree.ts). Tant que Moi
 *  montre au plus trois curseurs touchés, ce sont donc ceux de l'entrée. Deux limites, dites : le compte du porteur de
 *  l'étape 1 (`COMPTE_PORTEUR`, D-068), ouvert sans défi, sorti du parcours de la version publique ; et les trios en
 *  rotation que `FORMAT.md` (partie 3) prévoit de rétablir : C4 changera alors, et ce seuil ne suffira plus. Il faudra
 *  une marque du serveur. */
const TENSIONS_DE_L_ENTREE = 3;

const { commun: C, moi: M, reglages: R } = TEXTES;

const memoire = {
  /** `GET /api/moi`, la dernière réponse. @type {Moi | null} */
  moi: null,
  /** Le serveur ne sert pas encore `GET /api/moi` : l'onglet de l'étape 2. */
  repli: false,
  /** La lecture en cours, pour ne jamais en lancer deux à la fois. @type {Promise<void> | null} */
  enCours: null,
  /** On est passé par les Réglages : au retour, Moi se relit (le pseudo a pu changer). */
  ailleurs: false,
  /** `barre_pleine` noté vu par le serveur (`note: true`), depuis cet appareil. */
  barreNotee: false,
  /** Un envoi de `barre_pleine` en route. */
  barreEnvoyee: false,
  /** La barre pleine que l'écran a dessinée : une relecture ne la remplace pas tant que l'onglet reste ouvert (la
   *  réponse suivante, une fois la barre notée vue, ne la porte plus). @type {Moi['barre']} */
  pleineDessinee: null,
  /** @type {string | null} */
  avis: null,
};

/** Le nombre d'oublis : une lecture partie avant une déconnexion ne range rien dans la mémoire du compte suivant. */
let generation = 0;

oublierAussi(() => {
  generation += 1;
  memoire.moi = null;
  memoire.repli = false;
  memoire.ailleurs = false;
  memoire.barreNotee = false;
  memoire.barreEnvoyee = false;
  memoire.pleineDessinee = null;
  memoire.avis = null;
});

/** On quitte l'onglet Moi (ecrans.js, au chargement d'un autre onglet) : la barre pleine dessinée peut partir. Notée
 *  vue, elle ne revient pas : Moi se relira à la prochaine ouverture (le serveur ne la sert plus). */
export function quitterMoi() {
  memoire.pleineDessinee = null;
  if (memoire.barreNotee && memoire.moi?.ligne === 'barre_pleine') memoire.moi = null;
}

/** `GET /api/moi`. Rend vrai si l'état est à relire (session partie). @param {Gestes} g @returns {Promise<boolean>} */
async function lire(g) {
  const pour = generation;
  const r = await g.appeler('GET /api/moi', null);
  if (pour !== generation) return false;
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return false; }
  if (!r.reponse.ok) {
    const code = r.reponse.erreur;
    if (code === 'introuvable') { memoire.repli = true; memoire.moi = null; memoire.avis = null; return false; }
    if (code === 'non_connecte' || code === 'etape_incorrecte') { memoire.moi = null; return true; }
    memoire.avis = g.messageErreur(code);
    return false;
  }
  memoire.repli = false;
  memoire.avis = null;
  const moi = r.reponse.donnees;
  // La barre pleine se montre une fois (règle 18) ; l'écran ouvert la garde, même relu après qu'elle a été notée vue.
  const pleine = memoire.pleineDessinee;
  memoire.moi = pleine !== null && moi.ligne !== 'barre_pleine' ? { ...moi, barre: pleine, ligne: 'barre_pleine' } : moi;
  return false;
}

/** La barre pleine est dessinée : notée vue une fois, quand le serveur répond `note: true` ; un échec la laisse à
 *  noter, au dessin suivant. Rien ne redessine l'écran ici. @param {Gestes} g @param {Moi} moi */
function noterLaBarrePleine(g, moi) {
  if (moi.ligne !== 'barre_pleine') return;
  memoire.pleineDessinee = moi.barre;
  if (memoire.barreNotee || memoire.barreEnvoyee) return;
  memoire.barreEnvoyee = true;
  const pour = generation;
  void g.appeler('POST /api/vu', { objet: 'barre_pleine', cercle: null }).then((r) => {
    if (pour !== generation) return;
    memoire.barreEnvoyee = false;
    if (r.joint && r.reponse.ok && r.reponse.donnees.note === true) memoire.barreNotee = true;
  }, () => { memoire.barreEnvoyee = false; });
}

/** Une seule lecture à la fois ; l'état se relit si la session est partie. @param {Gestes} g */
function relire(g) {
  if (memoire.enCours === null) {
    memoire.enCours = lire(g).then(async (aRelire) => {
      memoire.enCours = null;
      if (aRelire) await g.actualiser();
    }, () => { memoire.enCours = null; memoire.avis = C.erreurs.neutre; });
  }
  return memoire.enCours;
}

/** Ce que l'onglet va chercher quand il s'ouvre, puis à chaque nouvel état. @param {Vue} vue @param {Gestes} g */
export async function chargerMoi(vue, g) {
  // Après « Tout effacer », l'écran de fin reste jusqu'à « Fermer » : rien n'est relu (comme ecrans/reglages.js).
  if (sousEcranDeMoi() === 'efface') return;
  await relire(g);
  // Les Réglages, lus d'avance comme avant, pour qu'ils s'ouvrent sans attendre ; dans le repli, ils font l'écran.
  if (memoire.moi !== null || memoire.repli) await chargerMoiEtape2(vue, g);
}

/** La barre « Ton portrait se dessine » (règle 18 ; DA, premier-jour-direction-artistique.md, partie 2) : la part posée
 *  se calcule ici, à partir des crans (CONTRAT.md 1.1, « le cran de la barre »). VoiceOver lit une phrase sans chiffre
 *  (premier-jour-ux-deux-mots.md, partie 1) ; le soir où elle se montre pleine, il ne la lit pas : la ligne qui suit dit
 *  déjà « Ta barre est pleine. » (premier-jour-ux-voiceover-curseurs.md, partie 1). @param {{ crans: number, total: number }} b */
function barre(b) {
  const pleine = b.crans >= b.total;
  const e = h('div', { classe: 'barre-portrait', role: pleine ? null : 'img', 'aria-label': pleine ? null : t(M.portrait.barreLue),
    'aria-hidden': pleine ? 'true' : null },
    h('span', { classe: 'a-poser' }), h('span', { classe: 'pose' }), h('span', { classe: 'perle' }));
  e.style.setProperty('--part', String(b.total > 0 ? Math.min(1, Math.max(0, b.crans / b.total)) : 0));
  return e;
}

/** La ligne de la règle 18, dans les mots de la variante. @param {Moi['ligne']} ligne @returns {string | null} */
function motsDeLaLigne(ligne) {
  if (ligne === 'pas_encore_forme') return M.lignes.pasEncoreForme;
  if (ligne === 'barre_pleine') return M.lignes.barrePleine;
  if (ligne === 'se_precisent') return M.lignes.sePrecisent;
  return null;
}

/** L'en-tête de Moi : le titre, et « ⚙ Réglages » à droite, sur tous les états de l'onglet, l'attente et l'erreur
 *  comprises : c'est le seul chemin vers « Tout effacer », « Me déconnecter » et « Qui, durée, droits » (constat 2).
 *  @param {Vue} vue @param {Gestes} g */
function enTete(vue, g) {
  return h('div', { classe: 'hd' },
    h('h1', { classe: 'hd-titre', tabindex: -1 }, t(C.onglets.moi)),
    h('button', { type: 'button', classe: 'link droite reglages', 'aria-disabled': vue.occupe ? 'true' : null,
      geste: vue.occupe ? undefined : () => ouvrirReglages(g) },
    h('span', { classe: 'texte-systeme roue', 'aria-hidden': 'true' }, '⚙'), h('span', null, t(R.titre))));
}


/** 5.11, réduit. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {Moi} moi */
function dessinerMoi(vue, g, onglets, moi) {
  const touches = moi.curseurs.filter((c) => c.touche);
  // Sans aucune tension touchée (un cas qui n'arrive pas : l'entrée en touche trois), la variante « touches » montre
  // tout, plutôt qu'un portrait vide.
  const montres = VARIANTE_DE_MOI === 'touches' && touches.length > 0 ? touches : moi.curseurs;
  // « Les prochains textes en ajouteront d'autres. » : seulement tant que Moi ne montre que les curseurs de l'entrée
  // (Game design, curseurs-dessin-game-design.md, partie 3). Elle part pour de bon le jour où un texte du jour ouvre un
  // nouveau curseur : `touche` ne revient jamais à faux. Jamais avec la variante « tous », ni dans le repli qui montre
  // les huit curseurs faute d'aucun touché.
  const dAutres = VARIANTE_DE_MOI === 'touches' && touches.length > 0 && touches.length <= TENSIONS_DE_L_ENTREE;
  const ligne = motsDeLaLigne(moi.ligne);
  noterLaBarrePleine(g, moi);
  return ecran({
    nom: 'moi', onglets,
    corps: [
      enTete(vue, g),
      p(moi.pseudo),
      // Un avis (hors ligne, une erreur) se lit sous le pseudo, avant les curseurs, qui finissent sous le bas de l'écran
      // sur iPhone SE (revue de code, constat 9) ; sans avis, sa ligne réservée reste en bas, et l'écran ne bouge pas.
      memoire.avis !== null ? avis(memoire.avis) : null,
      h('section', { classe: 'portrait', 'aria-labelledby': moi.barre !== null ? 'titre-portrait' : null },
        moi.barre !== null ? h('h2', { classe: 'portrait-titre', id: 'titre-portrait' }, t(M.portrait.titre)) : null,
        moi.barre !== null ? barre(moi.barre) : null,
        ligne !== null ? small(t(ligne)) : null,
        h('div', { classe: 'curseurs' }, montres.map((c) => curseur(c))),
        dAutres ? small(t(M.dAutres)) : null),
      memoire.avis === null ? avis(null) : null,
    ],
  });
}

/** L'onglet Moi. Reçoit la barre des onglets à poser en bas. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletMoi(vue, g, onglets) {
  // Les Réglages, N6, N14 et ce qui en part, tels qu'ils étaient ; et l'écran de l'étape 2 dans le repli.
  if (sousEcranDeMoi() !== 'moi') {
    memoire.ailleurs = true;
    return ongletMoiEtape2(vue, g, onglets);
  }
  if (memoire.ailleurs) {
    memoire.ailleurs = false;
    // Le pseudo a pu changer : une lecture en route, partie avant, ne le dirait pas ; une autre la suit (constat 9).
    if (!memoire.repli) void (memoire.enCours ?? Promise.resolve()).then(() => relire(g)).then(() => g.rendre());
  }
  if (memoire.repli) return ongletMoiEtape2(vue, g, onglets);
  const moi = memoire.moi;
  if (moi !== null) return dessinerMoi(vue, g, onglets, moi);
  if (memoire.avis !== null) return ecran({ nom: 'moi', onglets, corps: [enTete(vue, g), avis(memoire.avis)] });
  if (memoire.enCours === null) void relire(g).then(() => g.rendre());
  // L'attente porte déjà le titre : quand Moi arrive, app.js (`rendre`) lui rend la main s'il l'avait (constat 7).
  return ecran({ nom: 'moi', onglets, corps: [enTete(vue, g), h('div', { 'aria-busy': 'true' })] });
}
