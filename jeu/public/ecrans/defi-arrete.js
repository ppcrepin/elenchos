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
// La session perdue avant le toucher (`non_connecte`) : le même écran de fin que les autres chemins de « Effacer mes
// réponses » (entree.js, compte.js), avec leurs mots : « Rien n'a été effacé. » et « Tes réponses s'effacent quand même
// d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. ». Le serveur lit la session avant tout effacement
// (src/serveur/routes/reglages.ts) : son refus prouve que cet envoi n'a rien effacé. Mais l'effacement emporte la session
// avec le joueur : après un envoi resté sans réponse, qui a pu effacer, le refus ne prouve plus rien, et l'écran dit
// « C'est effacé, ou ça le sera. » (revue de code de « Rien n'a été effacé », constat 1). Ce refus reste jusqu'à
// « Fermer », même si l'état relu mène à l'accueil (`refusGarde`) ; « Fermer » mène à N1 (relevé de Front-end,
// annonce-integration3-frontend.md, partie 3, « Effacer » quand la session est perdue).

import { avis, btn1, btn2, ecran, h, lien, p, t } from '../composants.js';
import { TEXTES } from '../textes.js';
import { effacementPeutEtreFait } from './compte.js';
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
  /** « Effacer » refusé faute de session (`non_connecte`) : l'écran de fin dit « Rien n'a été effacé. », ou qu'on ne
   *  sait pas (`incertain`). Il vit et s'oublie avec cet écran (`oublier`). */
  rienEfface: false,
  /** Le refus est venu après un envoi resté sans réponse, ou revenu en erreur du serveur : l'écran de fin dit
   *  « C'est effacé, ou ça le sera. ». */
  incertain: false,
  /** Un envoi d'« Effacer » est resté sans réponse, ou revenu en erreur du serveur (compte.js,
   *  `effacementPeutEtreFait`) : l'effacement a pu se faire, et un refus faute de session qui suit ne prouve plus rien.
   *  La marque est celle de la session : elle s'oublie avec une nouvelle session (`oublierLaFinDEffacement`), ou sur
   *  l'écran de fin, qui l'a lue (comme entree.js, `envoiSansReponse`). */
  sansReponse: false,
  /** Le lien que l'écran montrait quand « Effacer » a été refusé faute de session (`lienAffiche`), ou null : ce lien,
   *  touché de nouveau, garde le refus ; un autre lien mort dit « Ce lien ne marche pas » (entree.js, l'issue
   *  `inconnu` ; revue des écrans de l'intégration 3, partie 4, remarque b). @type {string | null} */
  lienDuRefus: null,
};

/** Le nombre de sessions rangées : un effacement revenu après une nouvelle session ne montre rien (comme compte.js et
 *  entree.js ; revue de code de « Rien n'a été effacé », constat 3). */
let nouvellesSessions = 0;

/** @param {'ecran' | 'effacer' | 'efface'} ou */
function aller(ou) {
  memoire.ou = ou;
  memoire.avis = null;
}

/** L'écran de fin reçoit la main sur son titre, et VoiceOver le lit en premier, comme les autres écrans de fin de
 *  « Effacer mes réponses » (entree.js, compte.js) : le choix de l'écran ne change pas (`defi_arrete`), et app.js ne la
 *  donne qu'au changement de choix. */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1');
    if (e instanceof HTMLElement) e.focus();
  });
}

/** L'écran de départ, rien de l'écran de fin ne reste. */
function oublier() {
  aller('ecran');
  memoire.rienEfface = false;
  memoire.incertain = false;
  memoire.lienDuRefus = null;
}

/** L'état relu ne connaît plus de session (ecrans.js, `oublierLesFinsDEffacement`) : « C'est effacé. », laissé sans
 *  « Fermer », ne revient pas pour la personne suivante. Un refus (« Rien n'a été effacé. », ou le cas incertain) reste
 *  jusqu'à « Fermer » : l'accueil sans un mot ressemblerait à « c'est fait » (comme entree.js, compte.js et reglages.js).
 *  Une nouvelle session rangée (`nouvelleSession`, app.js) emporte l'écran de fin, quel qu'il soit, et la marque d'un
 *  envoi sans réponse. @param {{ nouvelleSession?: boolean }} [o] */
export function oublierLaFinDEffacement(o = {}) {
  if (o.nouvelleSession) {
    nouvellesSessions += 1;
    memoire.sansReponse = false;
  }
  if (memoire.ou === 'efface' && memoire.rienEfface && !o.nouvelleSession) return;
  oublier();
}

/** Un refus d'effacer est gardé jusqu'à « Fermer » : l'état relu ne dit plus `defi_arrete`, mais l'écran reste, sur
 *  l'accueil (`refusGarde`). */
function refusEnCours() {
  return memoire.ou === 'efface' && memoire.rienEfface;
}

/** L'issue `inconnu` d'un lien touché (entree.js) : l'écran du défi arrêté, plutôt que « Ce lien ne marche pas » ? Le
 *  lien d'un défi arrêté, oui, d'après l'état. Mais un refus qui attend son « Fermer » ne croit plus cet état : le jeton
 *  est parti, et l'état n'est pas toujours relu avant le lien suivant. Seul le lien que l'écran montrait au refus le
 *  garde ; un autre lien mort dit « Ce lien ne marche pas », et le refus revient à l'accueil (revue des écrans de
 *  l'intégration 3, partie 4, remarque b ; relecture de ses corrections, constat A). @param {Vue} vue */
export function defiArreteSurLeLien(vue) {
  if (refusEnCours()) {
    const jeton = lienAffiche(vue);
    return jeton !== null && memoire.lienDuRefus === jeton;
  }
  return vue.etat?.parcours.etape === 'defi_arrete';
}

/** Un refus d'effacer gardé jusqu'à « Fermer », quand l'état relu mène à l'accueil (ecrans.js, `accueilOuRefus`) : son
 *  écran, ou null. @param {Vue} vue @param {Gestes} g @returns {HTMLElement | null} */
export function refusGarde(vue, g) {
  return refusEnCours() ? dessinerDefiArrete(vue, g) : null;
}

/** « Effacer » : `POST /api/tout-effacer` (CONTRAT.md, 2.12), puis le jeton part du trousseau et de la mémoire, et
 *  l'écran de fin le dit : « C'est effacé. », ou, refusé faute de session, « Rien n'a été effacé. » (ou, après un envoi
 *  resté sans réponse, « C'est effacé, ou ça le sera. »). Son « Fermer » mène à N1 (`fermer`). `lienDuGeste` : le lien
 *  que l'écran montrait au toucher (`lienAffiche`), gardé avec le refus.
 *  @param {Gestes} g @param {string | null} lienDuGeste */
async function effacer(g, lienDuGeste) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  memoire.avis = null;
  g.rendre();
  try {
    const pour = nouvellesSessions;
    const r = await g.appeler('POST /api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
    // Revenu après une nouvelle session : la réponse est celle de l'ancienne, rien n'en est montré.
    if (pour !== nouvellesSessions) return;
    if (!r.joint) { memoire.sansReponse = true; memoire.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      if (r.reponse.erreur === 'non_connecte') {
        // La session avait pris fin avant le toucher : le serveur a refusé avant tout effacement, et le jeton part. Après
        // un envoi resté sans réponse, l'effacement a pu se faire : l'écran le dit. « Fermer » mène à l'accueil.
        const incertain = memoire.sansReponse;
        await g.oublierJeton();
        aller('efface');
        memoire.rienEfface = true;
        memoire.lienDuRefus = lienDuGeste;
        memoire.incertain = incertain;
        memoire.sansReponse = false;
        focaliserTitre();
        return;
      }
      if (effacementPeutEtreFait(r.reponse.erreur)) memoire.sansReponse = true;
      memoire.avis = g.messageErreur(r.reponse.erreur);
      return;
    }
    await g.oublierJeton();
    aller('efface');
    memoire.rienEfface = false;
    memoire.incertain = false;
    memoire.sansReponse = false;
    focaliserTitre();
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
  oublier();
  oublierLeDefi();
  g.oublierLien(lienDuGeste);
  void g.actualiser();
}

/** L'écran, sa confirmation, ou ce qui suit l'effacement. Dessiné pour `defi_arrete` (ecran.js), et par entree.js pour
 *  un lien touché de nouveau. @param {Vue} vue @param {Gestes} g */
export function dessinerDefiArrete(vue, g) {
  const inactif = vue.occupe || memoire.occupe;
  const lienMontre = lienAffiche(vue);
  if (memoire.ou === 'efface' && memoire.rienEfface) {
    // Refusé faute de session : « Rien n'a été effacé. », ou, après un envoi resté sans réponse, qu'on ne sait pas. Les
    // mêmes mots sur l'iPhone et dans le navigateur (compte.js, `effacer`).
    const [nom, titreFin, phrase] = memoire.incertain ? ['defi_arrete_efface_incertain', K.effacer.incertainTitre, K.effacer.incertainPhrase]
      : ['defi_arrete_rien_efface', K.effacer.rienEfface, K.effacer.effaceesQuandMeme];
    return ecran({
      nom, seul: true,
      corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(titreFin)), p(t(phrase))],
      bas: btn1(K.effacer.fermer, () => fermer(g, lienMontre), { inactif: vue.occupe }),
    });
  }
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
