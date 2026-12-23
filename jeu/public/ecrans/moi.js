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
// - les curseurs, dessinés comme au bilan d'entrée (`curseur`, composants.js), dans l'ordre que le serveur donne
//   (règle 19).
// Ce que l'onglet ne montre pas encore : les tempéraments (aucun ne peut exister avant huit semaines de jeu, règle 13 :
// le serveur rend une liste vide ; leur dessin vient avec l'écran complet du portrait), les titres et l'historique
// (5.2, 5.3), le lien vers Aujourd'hui que propose UX (hors de cette maquette).
//
// DEUX VARIANTES, derrière la seule constante `VARIANTE_DE_MOI`, en attendant le choix du porteur :
// - 'tous' : les huit curseurs que le serveur sert, et la phrase validée de 5.11 (« Chaque réponse le précise. Il faut
//   environ trois mois pour les premiers curseurs nets. ») : l'état « portrait pas encore formé » de la maquette 5.11
//   (D-014). C'est la valeur tant que le porteur n'a pas choisi ;
// - 'touches' : les seuls curseurs dont la tension a reçu au moins une réponse (`CurseurDeMoi.touche`), la phrase
//   courte (« Chaque réponse le précise. ») et, sous la liste, « Les prochains textes en ajouteront d'autres. » tant
//   qu'il reste une tension sans réponse : la proposition d'UX.
//
// Le repli : un serveur plus ancien que l'application ne sert pas `GET /api/moi` (`introuvable`). L'onglet montre alors
// l'écran de l'étape 2 (le pseudo et « Réglages »), sans message d'erreur, et redemande à chaque ouverture.
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : la dernière réponse de `GET /api/moi`, oubliée
// avec le reste du compte après l'effacement ou la déconnexion (`oublierAussi`, ecrans/reglages.js).

import { avis, curseur, ecran, h, p, small, t, titre } from '../composants.js';
import { TEXTES } from '../textes.js';
import { chargerMoi as chargerMoiEtape2, ongletMoiEtape2, oublierAussi, ouvrirReglages, sousEcranDeMoi } from './reglages.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Moi} Moi */

/** La variante de la maquette (voir plus haut). Le choix du porteur la fixera ; l'autre partira avec ses mots.
 *  @type {'tous' | 'touches'} */
const VARIANTE_DE_MOI = 'tous';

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
  /** `barre_pleine` déjà noté vu depuis cet appareil. */
  barreNotee: false,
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
  memoire.avis = null;
});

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
  memoire.moi = r.reponse.donnees;
  // La barre pleine se montre une fois (règle 18) : elle est notée vue dès qu'elle arrive ; l'écran ouvert la garde.
  if (r.reponse.donnees.ligne === 'barre_pleine' && !memoire.barreNotee) {
    memoire.barreNotee = true;
    void g.appeler('POST /api/vu', { objet: 'barre_pleine', cercle: null });
  }
  return false;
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
 *  se calcule ici, à partir des crans (CONTRAT.md 1.1, « le cran de la barre »). VoiceOver lit une phrase sans chiffre,
 *  une pour la barre pleine, une sinon (premier-jour-ux-deux-mots.md, partie 1). @param {{ crans: number, total: number }} b */
function barre(b) {
  const lue = b.crans >= b.total ? M.portrait.barreLuePleine : M.portrait.barreLue;
  const e = h('div', { classe: 'barre-portrait', role: 'img', 'aria-label': t(lue) },
    h('span', { classe: 'a-poser' }), h('span', { classe: 'pose' }), h('span', { classe: 'perle' }));
  e.style.setProperty('--part', String(b.total > 0 ? Math.min(1, Math.max(0, b.crans / b.total)) : 0));
  return e;
}

/** La ligne de la règle 18, dans les mots de la variante. @param {Moi['ligne']} ligne @returns {string | null} */
function motsDeLaLigne(ligne) {
  if (ligne === 'pas_encore_forme') return VARIANTE_DE_MOI === 'touches' ? M.lignes.pasEncoreFormeCourte : M.lignes.pasEncoreForme;
  if (ligne === 'barre_pleine') return M.lignes.barrePleine;
  if (ligne === 'se_precisent') return M.lignes.sePrecisent;
  return null;
}

/** 5.11, réduit. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {Moi} moi */
function dessinerMoi(vue, g, onglets, moi) {
  const montres = VARIANTE_DE_MOI === 'touches' ? moi.curseurs.filter((c) => c.touche) : moi.curseurs;
  const reste = VARIANTE_DE_MOI === 'touches' && montres.length > 0 && montres.length < moi.curseurs.length;
  const ligne = motsDeLaLigne(moi.ligne);
  return ecran({
    nom: 'moi', onglets,
    corps: [
      h('div', { classe: 'hd' },
        h('h1', { classe: 'hd-titre', tabindex: -1 }, t(C.onglets.moi)),
        h('button', { type: 'button', classe: 'link droite reglages', 'aria-disabled': vue.occupe ? 'true' : null,
          geste: vue.occupe ? undefined : () => ouvrirReglages(g) },
        h('span', { classe: 'texte-systeme roue', 'aria-hidden': 'true' }, '⚙'), h('span', null, t(R.titre)))),
      p(moi.pseudo),
      h('section', { classe: 'portrait', 'aria-labelledby': moi.barre !== null ? 'titre-portrait' : null },
        moi.barre !== null ? h('h2', { classe: 'portrait-titre', id: 'titre-portrait' }, t(M.portrait.titre)) : null,
        moi.barre !== null ? barre(moi.barre) : null,
        ligne !== null ? small(t(ligne)) : null,
        h('div', { classe: 'curseurs' }, montres.map((c) => curseur(c))),
        reste ? small(t(M.dAutres)) : null),
      avis(memoire.avis),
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
    if (!memoire.repli && memoire.enCours === null) void relire(g).then(() => g.rendre());
  }
  if (memoire.repli) return ongletMoiEtape2(vue, g, onglets);
  const moi = memoire.moi;
  if (moi !== null) return dessinerMoi(vue, g, onglets, moi);
  if (memoire.avis !== null) return ecran({ nom: 'moi', onglets, corps: [titre(C.onglets.moi), avis(memoire.avis)] });
  if (memoire.enCours === null) void relire(g).then(() => g.rendre());
  return ecran({ nom: 'moi', onglets, corps: h('div', { 'aria-busy': 'true' }) });
}
