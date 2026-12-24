// @ts-check
// « Ce lien ne marche plus » : l'écran de l'invité dont le défi s'arrête (D-115, point 18 ; mots-jeu-entier.md, partie
// 17.2). Le cas : un invité est au milieu de son défi, sans compte ; son invitant quitte le cercle (ou efface tout, ou le
// cercle est effacé), et le lien part avec sa place. Le serveur le dit par l'étape `defi_arrete` (une session provisoire,
// des réponses d'entrée, plus de défi), sans dire pourquoi.
//
// L'écran se montre par tous les chemins où la session est provisoire et le défi n'existe plus :
// - l'état relu (`defi_arrete`, ecran.js) : à l'ouverture, au retour au premier plan, et après un geste du défi refusé
//   (`etape_incorrecte`, que entree.js fait suivre d'une relecture) ;
// - le lien touché de nouveau (`POST /api/lien` répond `inconnu`) : entree.js montre cet écran à la place de « Ce lien ne
//   marche pas » quand l'état est `defi_arrete`.
// Un lien échu dont la ligne existe encore garde N13 (`lien_expire`, entree.js) : l'invitant est toujours là.
//
// Pas de bouton en bas, comme le second moment de N15 : l'étape reste `defi_arrete` tant que la session provisoire vit,
// et « Continuer » ramènerait au même écran. Un nouveau lien d'invitation, une fois touché, passe avant (ecran.js,
// règle 4).
//
// « Effacer mes réponses » : la confirmation de compte.js (« Effacer tes réponses ? »), avec la phrase du créateur, vraie
// au milieu du défi (« Tes réponses sont effacées tout de suite. ») ; `POST /api/tout-effacer`, accepté en session
// provisoire ; puis « C'est effacé. », et « Fermer » mène à N1, le jeton et le lien oubliés.

import { avis, btn1, btn2, ecran, h, lien, p, t } from '../composants.js';
import { TEXTES } from '../textes.js';
import { lienAffiche, oublierLeDefi } from './entree.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('./type.js').Ecran} Ecran */

const { commun: C, entree: E, compte: K, web: W } = TEXTES;

/** La ligne de la reprise (`ENTREE.defiArrete.reprise`) attend une vérification (D-115, point 18) : que le serveur
 *  reprenne les réponses d'un joueur provisoire qui ouvre un nouveau lien, et que les textes d'entrée soient les mêmes
 *  d'un cercle à l'autre (D-065, point 2). Faux, elle ne s'affiche pas. */
export const MONTRER_LA_REPRISE = false;

const memoire = {
  /** @type {'ecran' | 'effacer' | 'efface'} */
  ou: 'ecran',
  /** @type {string | null} */
  avis: null,
  occupe: false,
};

/** @param {'ecran' | 'effacer' | 'efface'} ou */
function aller(ou) {
  memoire.ou = ou;
  memoire.avis = null;
}

/** L'état relu ne connaît plus de session (ecrans.js, `oublierLesFinsDEffacement`) : « C'est effacé. », laissé sans
 *  « Fermer », ne revient pas pour la personne suivante. */
export function oublierLaFinDEffacement() {
  aller('ecran');
}

/** « Effacer » : `POST /api/tout-effacer` (CONTRAT.md, 2.12), puis le jeton part du trousseau et de la mémoire.
 *  `lienDuGeste` : celui que l'écran montrait au geste (`lienAffiche`), pour `fermer`. @param {Gestes} g
 *  @param {string | null} lienDuGeste */
async function effacer(g, lienDuGeste) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  memoire.avis = null;
  g.rendre();
  try {
    const r = await g.appeler('POST /api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
    if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      // Plus de session : rien à effacer de ce côté ; l'état relu mène à l'accueil.
      if (r.reponse.erreur === 'non_connecte') { await g.oublierJeton(); fermer(g, lienDuGeste); return; }
      memoire.avis = g.messageErreur(r.reponse.erreur);
      return;
    }
    await g.oublierJeton();
    aller('efface');
  } catch {
    memoire.avis = C.erreurs.neutre;
  } finally {
    memoire.occupe = false;
    g.rendre();
  }
}

/** « Fermer » : le lien touché de nouveau et le défi d'avant s'oublient, puis l'état relu mène à N1. `lienDuGeste` :
 *  celui que l'écran montrait au geste (`lienAffiche`) ; seul lui part, un autre touché pendant l'échange reste (revue de code de
 *  l'intégration 1, constat 5 ; intégration 3). @param {Gestes} g @param {string | null} lienDuGeste */
function fermer(g, lienDuGeste) {
  aller('ecran');
  oublierLeDefi();
  g.oublierLien(lienDuGeste);
  void g.actualiser();
}

/** L'écran, sa confirmation, ou ce qui suit l'effacement. Dessiné pour `defi_arrete` (ecran.js), et par entree.js pour
 *  un lien touché de nouveau. @param {Vue} vue @param {Gestes} g */
export function dessinerDefiArrete(vue, g) {
  const inactif = vue.occupe || memoire.occupe;
  const lienMontre = lienAffiche(vue);
  if (memoire.ou === 'efface') {
    return ecran({
      nom: 'defi_arrete_efface', seul: true,
      // La porte web : la ligne de l'icône, et seulement si elle est sur l'écran d'accueil.
      corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(K.effacer.fait)), g.web ? (g.web.icone.installee() ? p(t(W.retirerIcone)) : null) : p(t(K.effacer.apres))],
      bas: btn1(K.effacer.fermer, () => fermer(g, lienMontre), { inactif: vue.occupe }),
    });
  }
  if (memoire.ou === 'effacer') {
    return ecran({
      nom: 'defi_arrete_effacer', seul: true,
      corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(K.effacer.titre)), p(t(E.carte.effacerCreateur)), avis(memoire.avis)],
      bas: [
        btn1(K.effacer.effacer, () => void effacer(g, lienMontre), { inactif }),
        btn2(K.effacer.annuler, () => { aller('ecran'); g.rendre(); }, { inactif }),
      ],
    });
  }
  const D = E.defiArrete;
  return ecran({
    nom: 'defi_arrete', seul: true,
    corps: [
      h('h1', { classe: 'ttl', tabindex: -1 }, t(E.lienMort.titre)),
      p(t(D.texte)),
      p(t(D.effacees)),
      MONTRER_LA_REPRISE ? p(t(D.reprise)) : null,
      lien(K.effacer.lien, () => { aller('effacer'); g.rendre(); }),
      avis(memoire.avis ?? vue.avis),
    ],
  });
}

/** L'écran du choix `defi_arrete` (ecran.js). @type {Ecran} */
export const defiArrete = { dessiner: dessinerDefiArrete };
