// @ts-check
// L'onglet Moi : le portrait, les titres, l'historique (4.1, 5.11, 5.2, 5.3), et l'entrée des Réglages (5.7). Seul
// auteur : le lot 6 du jeu entier, après « Moi, réduit ». Les Réglages, N6 et N14 restent aux écrans du travail 2-9
// (ecrans/reglages.js).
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
// Ce que l'onglet ne montre pas : le lien vers Aujourd'hui que propose UX (hors de la maquette).
//
// « Moi en entier » (lot 6 du jeu entier, docs/etape-6/plan-jeu-entier-avant-sortie.md) ajoute :
// - sous l'en-tête, les trois sous-onglets des maquettes, « Portrait », « Titres », « Historique » (4.1, 5.2, 5.3,
//   5.11). Moi s'ouvre sur le portrait ; un sous-onglet se garde le temps de l'onglet, fiche d'un texte comprise, et Moi
//   revient au portrait quand on quitte l'onglet ;
// - en tête du portrait, tes tempéraments dans une boîte (4.1 ; R9) : un seul, en gras, avec sa ligne ; plusieurs, leur
//   liste seule, en gras jusqu'aux deux-points ; L'Original et Le Pont suivis du nom de leur cercle, le même tempérament
//   dans deux cercles écrit une fois, « Le Pont (Famille, Amis) » ; aucun (le cas de tous, les huit premières
//   semaines), pas de boîte. Puis « Encore flous » avant le premier curseur flou, quand il y en a de nets au-dessus ;
// - Mes titres (5.2, `GET /api/moi/titres`) : tes tempéraments (plusieurs : chacun sur sa ligne, avec sa ligne de
//   sens), puis une ligne par semaine, la plus récente d'abord, « Le Devin, Le Fidèle · Famille », une ligne par
//   cercle ; jamais de total (R7) ;
// - l'historique (5.3, `GET /api/moi/historique`) : une ligne par réponse, la plus récente d'abord, « Jeudi 3 avril ·
//   {titre} », « Favorable · révélé vendredi à 18h », et sous la réponse la mention d'un texte sorti des portraits
//   (règle 20) ; la phrase du jour n'y est pas. Toucher une ligne ouvre la fiche du texte (5.4, `ouvrirFiche`,
//   ecrans/revelation.js) ; sa « Retour » ramène ici, sur la même page, la main sur la ligne touchée.
// Les mots sont ceux des maquettes, puis ceux d'UX (docs/etape-6/mots-jeu-entier.md, parties 1, 3, 4, 9.1 et 16).
//
// AUCUNE PAGE NE DÉFILE (D-112) : l'en-tête, les sous-onglets et ce qu'ils montrent tiennent dans la hauteur visible,
// de 375 × 667 aux grands écrans, avec la taille de texte par défaut. Une liste qui ne tient pas se montre par pages
// (D-112, point 2) : l'historique, Mes titres, et les curseurs du portrait sur un petit écran. Chaque page prend autant
// de lignes que l'écran en tient : à son ouverture, elle se dessine avec plus de lignes qu'il n'en faut (et ses gestes
// de page, si la liste ne tient pas en une), se mesure (`apresLeDessin`), puis se redessine avec les seules lignes qui
// tiennent, avant que l'écran ne s'affiche (des microtâches) ; elle se remesure quand sa liste est relue. Les gestes qui tournent la page sont en bas,
// au-dessus des onglets, toujours visibles. Le texte agrandi par le joueur (accessibilité) peut ne pas tenir même avec
// une ligne par page : le corps défile alors, en secours (D-112, point 3). Limite : un écran qui change de taille sans
// que Moi se redessine (l'iPhone tourné) garde ses pages jusqu'au prochain dessin.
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
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : la dernière réponse de `GET /api/moi`, de
// `GET /api/moi/titres` et de `GET /api/moi/historique`, le sous-onglet et sa page, oubliés avec le reste du compte (`oublierAussi`, ecrans/reglages.js) dès que la session change ou n'est plus un compte, et
// dès qu'un effacement a réussi (ecrans.js, `oublierLaSession` ; revue de code de « Moi, réduit », constats 1 et 8).
//
// Corrections de la revue de code du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-revue-moi.md) : l'en-tête et
// « ⚙ Réglages » restent dans l'écran d'erreur (constat 2) ; la barre pleine n'est notée vue qu'une fois dessinée, et
// seulement quand le serveur l'a notée, et l'écran ouvert la garde jusqu'à la sortie de l'onglet (constat 3) ; le titre
// « Moi » dans l'attente, et la lecture reprise sur lui (constat 7) ; le pseudo relu au retour des Réglages même si une
// lecture était en route, l'avis sous l'en-tête (constat 9).

import { avis, boite, curseur, ecran, h, label, lien, nomPosition, p, small, t } from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { chargerMoi as chargerMoiEtape2, ongletMoiEtape2, oublierAussi, ouvrirReglages, sousEcranDeMoi } from './reglages.js';
import { ouvrirFiche } from './revelation.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Moi} Moi */
/** @typedef {import('../../src/contrat.ts').MesTitres} MesTitres */
/** @typedef {import('../../src/contrat.ts').Historique} Historique */
/** @typedef {import('../../src/contrat.ts').LigneHistorique} LigneHistorique */
/** @typedef {import('../../src/contrat.ts').TemperamentAffiche} TemperamentAffiche */
/** @typedef {import('../../src/contrat.ts').Temperament} Temperament */
/** @typedef {import('../../src/contrat.ts').IdTexte} IdTexte */
/** @typedef {import('../composants.js').EnfantSimple} EnfantSimple */
/** Le sous-onglet de Moi. @typedef {'portrait' | 'titres' | 'historique'} SousOnglet */
/** Les pages d'une liste : le premier rang de chaque page ouverte (la dernière est celle qu'on voit) ; le rang qui
 *  suit la dernière ligne de la page vue, une fois mesurée sur l'écran (null tant qu'elle ne l'est pas) ; et si la
 *  liste a besoin de gestes de page (vrai dès qu'elle ne tient pas en une page).
 *  @typedef {{ debuts: number[], fin: number | null, gestes: boolean }} Pages */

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

/** Le plus de lignes qu'une page dessine pour se mesurer : plus que n'en tient un grand téléphone. */
const LIGNES_AU_PLUS = 12;

const { commun: C, moi: M, reglages: R } = TEXTES;

/** @returns {Pages} */
const nouvellesPages = () => ({ debuts: [0], fin: null, gestes: false });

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
  /** Le sous-onglet ouvert. @type {SousOnglet} */
  sousOnglet: /** @type {SousOnglet} */ ('portrait'),
  /** `GET /api/moi/titres`, la dernière réponse. @type {MesTitres | null} */
  titres: null,
  /** `GET /api/moi/historique`, la dernière réponse. @type {Historique | null} */
  historique: null,
  /** La lecture en cours de chaque liste. @type {{ titres: Promise<void> | null, historique: Promise<void> | null }} */
  listeEnCours: { titres: null, historique: null },
  /** L'avis d'une liste (hors ligne, une erreur), sous les sous-onglets. @type {string | null} */
  avisListe: null,
  /** Les pages de chaque sous-onglet. @type {Record<SousOnglet, Pages>} */
  pages: { portrait: nouvellesPages(), titres: nouvellesPages(), historique: nouvellesPages() },
  /** La main à poser, une fois l'écran mesuré : sur le sous-onglet choisi, sur la ligne de l'historique dont on a ouvert
   *  la fiche (au retour), ou sur la première ligne d'une page tournée. @type {{ sorte: 'sous_onglet' } | { sorte: 'ligne', texte: IdTexte } | { sorte: 'page' } | null} */
  main: null,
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
  memoire.sousOnglet = 'portrait';
  memoire.titres = null;
  memoire.historique = null;
  memoire.listeEnCours = { titres: null, historique: null };
  memoire.avisListe = null;
  memoire.pages = { portrait: nouvellesPages(), titres: nouvellesPages(), historique: nouvellesPages() };
  memoire.main = null;
});

/** On quitte l'onglet Moi (ecrans.js, au chargement d'un autre onglet) : la barre pleine dessinée peut partir. Notée
 *  vue, elle ne revient pas : Moi se relira à la prochaine ouverture (le serveur ne la sert plus). */
export function quitterMoi() {
  memoire.pleineDessinee = null;
  if (memoire.barreNotee && memoire.moi?.ligne === 'barre_pleine') memoire.moi = null;
  // Moi se rouvre sur le portrait, à sa première page ; les listes se relisent à leur prochaine ouverture.
  memoire.sousOnglet = 'portrait';
  memoire.pages = { portrait: nouvellesPages(), titres: nouvellesPages(), historique: nouvellesPages() };
  memoire.avisListe = null;
  memoire.main = null;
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
  memoire.pages.portrait = { ...memoire.pages.portrait, fin: null, gestes: false };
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

/** `GET /api/moi/titres` ou `GET /api/moi/historique`. Rend vrai si l'état est à relire (session partie).
 *  @param {Gestes} g @param {'titres' | 'historique'} quoi @returns {Promise<boolean>} */
async function lireListe(g, quoi) {
  const pour = generation;
  const r = quoi === 'titres' ? await g.appeler('GET /api/moi/titres', null) : await g.appeler('GET /api/moi/historique', null);
  if (pour !== generation) return false;
  if (!r.joint) { memoire.avisListe = C.reseau.injoignable; return false; }
  if (!r.reponse.ok) {
    const code = r.reponse.erreur;
    if (code === 'non_connecte' || code === 'etape_incorrecte') { memoire[quoi] = null; return true; }
    // Un serveur plus ancien que l'application (`introuvable`) ou une erreur : l'avis neutre, la liste d'avant gardée.
    memoire.avisListe = g.messageErreur(code);
    return false;
  }
  memoire.avisListe = null;
  if ('semaines' in r.reponse.donnees) memoire.titres = r.reponse.donnees;
  else memoire.historique = r.reponse.donnees;
  // La liste relue peut avoir changé (une révélation de plus) : sa page se remesure au prochain dessin.
  memoire.pages[quoi] = { ...memoire.pages[quoi], fin: null, gestes: false };
  return false;
}

/** Une seule lecture de chaque liste à la fois ; l'état se relit si la session est partie. @param {Gestes} g
 *  @param {'titres' | 'historique'} quoi */
function relireListe(g, quoi) {
  const enCours = memoire.listeEnCours[quoi];
  if (enCours !== null) return enCours;
  const lecture = lireListe(g, quoi).then(async (aRelire) => {
    memoire.listeEnCours[quoi] = null;
    if (aRelire) await g.actualiser();
  }, () => { memoire.listeEnCours[quoi] = null; memoire.avisListe = C.erreurs.neutre; });
  memoire.listeEnCours[quoi] = lecture;
  return lecture;
}

/** Redessine Moi sans perdre la main : si elle était sur le sous-onglet ouvert, elle y revient. @param {Gestes} g */
function redessiner(g) {
  const ici = document.activeElement;
  if (ici instanceof HTMLElement && ici.matches('section[data-ecran="moi"] .subtabs [aria-current="page"]')) memoire.main = { sorte: 'sous_onglet' };
  g.rendre();
}

/** Ouvre un sous-onglet, à sa première page ; une liste se relit à chaque ouverture (la précédente reste montrée
 *  pendant la lecture). @param {Gestes} g @param {SousOnglet} quoi */
function ouvrirSousOnglet(g, quoi) {
  if (memoire.sousOnglet === quoi) return;
  memoire.sousOnglet = quoi;
  memoire.pages[quoi] = nouvellesPages();
  memoire.avisListe = null;
  memoire.main = { sorte: 'sous_onglet' };
  g.rendre();
  if (quoi !== 'portrait') void relireListe(g, quoi).then(() => { if (memoire.sousOnglet === quoi) redessiner(g); });
}

/** Ce que l'onglet va chercher quand il s'ouvre, puis à chaque nouvel état. @param {Vue} vue @param {Gestes} g */
export async function chargerMoi(vue, g) {
  // Après « Tout effacer », l'écran de fin reste jusqu'à « Fermer » : rien n'est relu (comme ecrans/reglages.js).
  if (sousEcranDeMoi() === 'efface') return;
  // La liste ouverte se relit avec l'état (après 18h, une révélation de plus) ; l'application redessine ensuite.
  const quoi = memoire.sousOnglet;
  await Promise.all([quoi === 'portrait' ? null : relireListe(g, quoi), relire(g)]);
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

/** Les trois sous-onglets (4.1, 5.2, 5.3) : celui qu'on voit est écrit en gras, sans geste ; les deux autres se
 *  touchent. @param {Gestes} g */
function sousOnglets(g) {
  /** @type {SousOnglet[]} */
  const tous = ['portrait', 'titres', 'historique'];
  return h('div', { classe: 'subtabs' }, tous.map((quoi) => (quoi === memoire.sousOnglet
    ? h('span', { 'aria-current': 'page', tabindex: -1 }, t(M.sousOnglets[quoi]))
    : zoneDeToucher(h('button', { type: 'button', classe: 'plain', geste: () => ouvrirSousOnglet(g, quoi) }, t(M.sousOnglets[quoi]))))));
}

/** 44 points de large au moins, comme de haut (`.subtabs .plain`, style.css) : « Titres » n'en fait que 30. Posé ici,
 *  dans le style de l'élément, comme ecrans/cercles.js, tant que style.css est à l'audit du défilement (D-112) : la règle
 *  y ira ensuite. @param {HTMLElement} e */
function zoneDeToucher(e) {
  e.style.minWidth = '44px';
  e.style.textAlign = 'center';
  return e;
}

/** « Le Pont (Famille) », « Le Mesuré » (R9). @param {TemperamentAffiche} x */
function nomDuTemperament(x) {
  const nom = C.temperaments[x.temperament];
  return x.cercle === null ? t(nom) : remplir(C.temperamentDuCercle, { temperament: t(nom), cercle: x.cercle });
}

/** Tes tempéraments, un nom par tempérament, dans l'ordre servi : le même dans deux cercles s'écrit une fois, « Le Pont
 *  (Famille, Amis) », pour que la liste ait quatre noms au plus (mots-jeu-entier.md, partie 1).
 *  @param {readonly TemperamentAffiche[]} liste @returns {{ temperament: Temperament, nom: string }[]} */
function temperamentsRegroupes(liste) {
  /** @type {Map<Temperament, string[]>} */
  const cercles = new Map();
  for (const x of liste) {
    const deja = cercles.get(x.temperament) ?? [];
    if (x.cercle !== null) deja.push(x.cercle);
    cercles.set(x.temperament, deja);
  }
  return [...cercles.entries()].map(([temperament, ou]) => ({
    temperament, nom: nomDuTemperament({ temperament, cercle: ou.length === 0 ? null : ou.join(', ') }),
  }));
}

/** Une phrase en gras jusqu'à ses deux-points, le reste en clair : « **Tes tempéraments :** Le Pont (Famille) · Le
 *  Mesuré. » (mots-jeu-entier.md, partie 1). @param {string} phrase @returns {EnfantSimple[]} */
function grasJusquAuxDeuxPoints(phrase) {
  const i = phrase.indexOf(':');
  return i < 0 ? [h('b', null, phrase)] : [h('b', null, phrase.slice(0, i + 1)), phrase.slice(i + 1)];
}

/** Tes tempéraments, en tête du portrait (4.1) : un seul, en gras, avec sa ligne ; plusieurs, leur liste seule (leurs
 *  lignes sont dans Titres). Aucun : rien. @param {readonly TemperamentAffiche[]} liste */
function boiteDesTemperaments(liste) {
  const regroupes = temperamentsRegroupes(liste);
  const [seul] = regroupes;
  if (seul === undefined) return null;
  if (regroupes.length === 1) {
    return boite(p([h('b', null, remplir(M.temperaments.un, { temperament: seul.nom })), ' ',
      t(M.temperaments.descriptions[seul.temperament])]));
  }
  return boite(p(grasJusquAuxDeuxPoints(remplir(M.temperaments.plusieurs, { temperaments: regroupes.map((x) => x.nom).join(' · ') }))));
}

/** Les tempéraments en tête de Mes titres (5.2) : un seul, « **Tempérament :** Le Pont (Famille) », sans sa ligne,
 *  comme la maquette ; plusieurs, « **Tempéraments :** », puis chacun sur sa ligne avec sa ligne de sens, « Le
 *  Mesuré : souvent neutre. » (mots-jeu-entier.md, partie 3). @param {readonly TemperamentAffiche[]} liste */
function temperamentsDesTitres(liste) {
  const regroupes = temperamentsRegroupes(liste);
  const [seul] = regroupes;
  if (seul === undefined) return null;
  if (regroupes.length === 1) return p([h('b', null, t(M.titres.temperament)), ' ', seul.nom]);
  /** @type {EnfantSimple[]} */
  const lignes = [h('b', null, t(M.titres.temperaments))];
  for (const x of regroupes) {
    const sens = t(M.temperaments.descriptions[x.temperament]);
    lignes.push(h('br'), remplir(M.titres.temperamentEtLigne, { temperament: x.nom, ligne: sens.charAt(0).toLowerCase() + sens.slice(1) }));
  }
  return p(lignes);
}

/** La page ouverte d'une liste : ses lignes, et les gestes qui la tournent, en bas, au-dessus des onglets
 *  (mots-jeu-entier.md, 9.1) : « ← Retour » à gauche, vers la page d'avant ; à droite, « Plus anciennes › » pour
 *  Mes titres et l'historique, rangés dans le temps, « Suivant › » pour les curseurs du portrait. Seuls les gestes qui
 *  servent : la suite seule sur la première page, « ← Retour » seul sur la dernière, aucun si la liste tient en une
 *  page. La rangée garde sa hauteur (44 points, `.link`) : la mesure ne change pas d'une page à l'autre.
 *  @template T @param {SousOnglet} quoi @param {readonly T[]} tout @param {Gestes} g
 *  @returns {{ lignes: T[], debut: number, gestes: HTMLElement | null }} */
function pageOuverte(quoi, tout, g) {
  // Une liste relue plus courte (un départ, un effacement ailleurs) : on repart de la première page.
  const avantLecture = memoire.pages[quoi];
  if ((avantLecture.debuts[avantLecture.debuts.length - 1] ?? 0) >= tout.length && avantLecture.debuts.length > 1) memoire.pages[quoi] = nouvellesPages();
  const pages = memoire.pages[quoi];
  if (pages.fin !== null && pages.fin > tout.length) pages.fin = null;
  const { debuts, fin } = pages;
  const debut = debuts[debuts.length - 1] ?? 0;
  // Pas encore mesurée : autant de lignes que l'écran pourrait en tenir ; et les gestes de page à leur place si la
  // liste en a besoin, pour que la mesure compte leur hauteur.
  if (fin === null && tout.length - debut > LIGNES_AU_PLUS) pages.gestes = true;
  const lignes = tout.slice(debut, fin ?? debut + LIGNES_AU_PLUS);
  const avant = debuts.length > 1;
  const apres = fin === null ? pages.gestes : fin < tout.length;
  if (!avant && !apres) return { lignes, debut, gestes: null };
  const tourner = (/** @type {'precedente' | 'suivante'} */ sens) => {
    if (sens === 'suivante') memoire.pages[quoi].debuts.push(debut + lignes.length);
    else memoire.pages[quoi].debuts.pop();
    memoire.pages[quoi].fin = null;
    memoire.main = { sorte: 'page' };
    g.rendre();
  };
  const plusLoin = quoi === 'portrait' ? C.pages.suivant : C.pages.plusAnciennes;
  const suite = apres ? h('button', { type: 'button', classe: 'link', 'data-page': 'suivante', geste: () => tourner('suivante') }, t(plusLoin)) : null;
  // À droite, même seule (la rangée répartit ses gestes de part et d'autre) : posé ici tant que style.css est à l'audit
  // du défilement (D-112).
  if (suite !== null) suite.style.marginLeft = 'auto';
  return {
    lignes, debut,
    gestes: h('div', { classe: 'hd' },
      avant ? h('button', { type: 'button', classe: 'link', 'data-page': 'precedente', geste: () => tourner('precedente') }, t(C.pages.retour)) : null,
      suite),
  };
}

/** Une fois l'écran dans la page (après `replaceChildren`, app.js, dans la même tâche : rien ne s'affiche entre les
 *  deux), la page ouverte se mesure : elle garde les lignes qui tiennent, et l'écran se redessine avec elles et les
 *  gestes de page qui servent ; une page déjà mesurée qui déborde encore (une liste relue) perd ses dernières lignes.
 *  Sinon, la main se pose où elle doit aller. @param {Gestes} g @param {SousOnglet} quoi */
function apresLeDessin(g, quoi) {
  const mesurer = () => {
    const corps = document.querySelector('section.ecran[data-ecran="moi"] .corps');
    if (!(corps instanceof HTMLElement) || memoire.sousOnglet !== quoi || sousEcranDeMoi() !== 'moi') return;
    const pages = memoire.pages[quoi];
    const lignes = [...corps.querySelectorAll('[data-ligne-de-page]')];
    const deborde = corps.scrollHeight - corps.clientHeight;
    if (lignes.length > 0 && (pages.fin === null || (deborde > 1 && lignes.length > 1))) {
      // La liste ne tient pas en une page, mesurée sans les gestes de page : on la remesure avec eux, à leur place.
      if (pages.fin === null && deborde > 1 && lignes.length > 1 && !pages.gestes && pages.debuts.length === 1) pages.gestes = true;
      else pages.fin = (pages.debuts[pages.debuts.length - 1] ?? 0) + (deborde > 1 ? lignesQuiTiennent(lignes, deborde) : lignes.length);
      g.rendre();
      return;
    }
    poserLaMain(corps.closest('section.ecran'));
  };
  queueMicrotask(mesurer);
}

/** Combien des premières lignes garder pour rendre la hauteur qui dépasse : retirer les lignes à partir de la k-ième
 *  rend tout ce qui va du bas de la ligne d'avant au bas de la dernière (les écarts, et « Encore flous » s'il s'y
 *  trouve). Une au moins : un texte agrandi qui ne tient pas même ainsi laisse le corps défiler, en secours (D-112,
 *  point 3). @param {Element[]} lignes @param {number} deborde */
function lignesQuiTiennent(lignes, deborde) {
  const bas = (/** @type {number} */ i) => /** @type {Element} */ (lignes[i]).getBoundingClientRect().bottom;
  const dernier = bas(lignes.length - 1);
  let garder = lignes.length - 1;
  while (garder > 1 && dernier - bas(garder - 1) < deborde) garder -= 1;
  return garder;
}

/** La main, là où le geste l'attend (VoiceOver lit ce qui la reçoit). @param {Element | null} ecranMoi */
function poserLaMain(ecranMoi) {
  const main = memoire.main;
  memoire.main = null;
  if (main === null || ecranMoi === null) return;
  /** @type {Element | null} */
  let cible = null;
  if (main.sorte === 'sous_onglet') cible = ecranMoi.querySelector('.subtabs [aria-current="page"]');
  else if (main.sorte === 'ligne') cible = ecranMoi.querySelector(`[data-texte="${main.texte}"]`);
  // Une page tournée : la première ligne de la nouvelle page, d'où VoiceOver lit la suite (mots-jeu-entier.md, 9.1).
  else cible = ecranMoi.querySelector('[data-ligne-de-page]') ?? ecranMoi.querySelector('.subtabs [aria-current="page"]');
  if (cible instanceof HTMLElement) cible.focus();
}

/** Un écran de Moi : l'en-tête, les sous-onglets, puis le corps du sous-onglet ; en bas, les gestes de page.
 *  @param {Gestes} g @param {HTMLElement} onglets @param {Vue} vue @param {EnfantSimple[]} corps @param {HTMLElement | null} bas
 *  @param {SousOnglet} quoi */
function ecranDeMoi(vue, g, onglets, corps, bas, quoi) {
  apresLeDessin(g, quoi);
  return ecran({ nom: 'moi', onglets, corps: [enTete(vue, g), sousOnglets(g), ...corps], bas });
}

/** Le portrait (4.1, 5.11). @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {Moi} moi */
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
  // Les curseurs, par pages sur un petit écran (D-112) : la première porte tout le haut du portrait, les suivantes la
  // suite des curseurs seulement.
  const page = pageOuverte('portrait', montres, g);
  const premiere = page.debut === 0;
  const fin = page.debut + page.lignes.length >= montres.length;
  /** @type {EnfantSimple[]} */
  const curseurs = [];
  page.lignes.forEach((c, i) => {
    // « Encore flous » avant le premier flou, quand un curseur net le précède (4.1) : les nets viennent d'abord (règle 19).
    const avant = page.debut + i > 0 ? montres[page.debut + i - 1] : undefined;
    if (!c.net && avant !== undefined && avant.net) curseurs.push(label(t(M.encoreFlous)));
    const e = curseur(c);
    // La main s'y pose quand la page tourne (`poserLaMain`) : une ligne qui n'est pas un bouton la reçoit par tabindex -1.
    e.setAttribute('data-ligne-de-page', '');
    e.setAttribute('tabindex', '-1');
    curseurs.push(e);
  });
  return ecranDeMoi(vue, g, onglets, [
    premiere ? p(moi.pseudo) : null,
    // Un avis (hors ligne, une erreur) se lit sous le pseudo, avant les curseurs, qui finissent sous le bas de l'écran
    // sur iPhone SE (revue de code, constat 9) ; sans avis, sa ligne réservée reste en bas, et l'écran ne bouge pas.
    memoire.avis !== null ? avis(memoire.avis) : null,
    h('section', { classe: 'portrait', 'aria-labelledby': premiere && moi.barre !== null ? 'titre-portrait' : null },
      premiere ? boiteDesTemperaments(moi.temperaments) : null,
      premiere && moi.barre !== null ? h('h2', { classe: 'portrait-titre', id: 'titre-portrait' }, t(M.portrait.titre)) : null,
      premiere && moi.barre !== null ? barre(moi.barre) : null,
      premiere && ligne !== null ? small(t(ligne)) : null,
      h('div', { classe: 'curseurs' }, curseurs),
      fin && dAutres ? small(t(M.dAutres)) : null),
    memoire.avis === null ? avis(null) : null,
  ], page.gestes, 'portrait');
}

/** L'avis d'une liste, sous les sous-onglets, ou sa ligne réservée. */
const avisDeLaListe = () => avis(memoire.avisListe);

/** 5.2, Mes titres. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
function dessinerTitres(vue, g, onglets) {
  const x = memoire.titres;
  if (x === null) {
    if (memoire.listeEnCours.titres === null && memoire.avisListe === null) void relireListe(g, 'titres').then(() => redessiner(g));
    return ecranDeMoi(vue, g, onglets, [avisDeLaListe(), memoire.avisListe === null ? h('div', { 'aria-busy': 'true' }) : null], null, 'titres');
  }
  const page = pageOuverte('titres', x.semaines, g);
  const temperaments = temperamentsDesTitres(x.temperaments);
  const semaines = page.lignes.map((w) => {
    // Une ligne par cercle, dans l'ordre du serveur (les cercles dans l'ordre d'arrivée, puis les distinctions).
    /** @type {{ cercle: string, noms: string[] }[]} */
    const parCercle = [];
    for (const d of w.titres) {
      const nom = d.distinction === 'sans_faute' || d.distinction === 'pas_de_cote' ? C.badges[d.distinction] : C.titres[d.distinction];
      const dernier = parCercle[parCercle.length - 1];
      if (dernier !== undefined && dernier.cercle === d.cercle) dernier.noms.push(t(nom));
      else parCercle.push({ cercle: d.cercle, noms: [t(nom)] });
    }
    /** @type {EnfantSimple[]} */
    const droite = [];
    parCercle.forEach((c, i) => {
      if (i > 0) droite.push(h('br'));
      droite.push(remplir(M.titres.dansLeCercle, { titres: c.noms.join(', '), cercle: c.cercle }));
    });
    return h('div', { classe: 'listrow', 'data-ligne-de-page': '', tabindex: '-1' }, h('span', null, w.semaine), h('span', null, droite));
  });
  return ecranDeMoi(vue, g, onglets, [
    memoire.avisListe !== null ? avisDeLaListe() : null,
    page.debut === 0 ? temperaments : null,
    x.semaines.length === 0 ? small(t(M.titres.aucun)) : h('div', null, semaines),
    memoire.avisListe === null ? avisDeLaListe() : null,
  ], page.gestes, 'titres');
}

/** Une ligne de l'historique (5.3) : elle ouvre la fiche du texte (5.4). @param {Gestes} g @param {LigneHistorique} l */
function ligneDHistorique(g, l) {
  const reponse = l.revelation === null ? t(nomPosition(l.position))
    : remplir(M.historique.reponse, { position: t(nomPosition(l.position)), revelation: l.revelation });
  // Les deux colonnes de la maquette ; la mention d'un texte corrigé, en petit, sous la réponse, dans sa colonne (la
  // couleur et l'alignement de `.listrow > span:last-child`, style.css). La phrase du jour n'est pas dans la liste
  // (mots-jeu-entier.md, partie 4 : trois lignes par texte donneraient des pages de quatre textes au lieu de six).
  return h('button', {
    type: 'button', classe: 'listrow', 'data-ligne-de-page': '', 'data-texte': l.texte,
    geste: () => { memoire.main = { sorte: 'ligne', texte: l.texte }; ouvrirFiche(g, l.texte); },
  },
  h('span', null, remplir(M.historique.texte, { quand: l.quand, titre: l.titre })),
  h('span', null, l.corrige ? [reponse, h('br'), h('span', { classe: 'small' }, t(M.historique.corrige))] : reponse));
}

/** 5.3, l'historique. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
function dessinerHistorique(vue, g, onglets) {
  const x = memoire.historique;
  if (x === null) {
    if (memoire.listeEnCours.historique === null && memoire.avisListe === null) void relireListe(g, 'historique').then(() => redessiner(g));
    return ecranDeMoi(vue, g, onglets, [avisDeLaListe(), memoire.avisListe === null ? h('div', { 'aria-busy': 'true' }) : null], null, 'historique');
  }
  const page = pageOuverte('historique', x.lignes, g);
  return ecranDeMoi(vue, g, onglets, [
    memoire.avisListe !== null ? avisDeLaListe() : null,
    x.lignes.length === 0 ? small(t(M.historique.aucune)) : h('div', null, page.lignes.map((l) => ligneDHistorique(g, l))),
    memoire.avisListe === null ? avisDeLaListe() : null,
  ], page.gestes, 'historique');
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
  // Mes titres et l'historique ne dépendent pas de `GET /api/moi` : ils se montrent même si sa lecture a échoué.
  if (memoire.sousOnglet === 'titres') return dessinerTitres(vue, g, onglets);
  if (memoire.sousOnglet === 'historique') return dessinerHistorique(vue, g, onglets);
  const moi = memoire.moi;
  if (moi !== null) return dessinerMoi(vue, g, onglets, moi);
  if (memoire.avis !== null) return ecranDeMoi(vue, g, onglets, [avis(memoire.avis)], null, 'portrait');
  if (memoire.enCours === null) void relire(g).then(() => g.rendre());
  // L'attente porte déjà le titre : quand Moi arrive, app.js (`rendre`) lui rend la main s'il l'avait (constat 7).
  return ecranDeMoi(vue, g, onglets, [h('div', { 'aria-busy': 'true' })], null, 'portrait');
}
