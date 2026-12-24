// @ts-check
// Les écrans du lien, de la carte et du défi : 1.2 à 1.7, N5, N12, N13, N15 (premier moment), N16, 5.14, et le défi
// d'un joueur déjà inscrit (règle 15) jusqu'à son bilan (CONTRAT.md, 2.2 à 2.4). Travail 2-2 : seul auteur de ce fichier
// pendant l'étape 2. Les mots : textes/entree.js. Les blocs : composants.js.
//
// Le parcours d'un invité, d'un écran à l'autre (maquettes 1.2 à 1.7, D-014) :
//   lien (`POST /api/lien`) → 1.2, le premier texte → au premier toucher sur une position, la carte (1.3, N5) →
//   « J'accepte » (`POST /api/accord`) : la session provisoire rangée dans le trousseau, le lien rendu à l'application,
//   puis retour au texte, la position déjà choisie → 1.4, la raison → 1.5, « Et Thomas ? » → `POST /api/entree/repondre`
//   (la réponse et le pari ensemble) → 1.6, la révélation immédiate → « Texte suivant » (`GET /api/entree`) … → après le
//   troisième, le bilan (1.7 ; N16 pour le créateur, sans pari), puis le compte (1.8, travail 2-3).
// Un joueur déjà inscrit (règle 15) : ni carte ni compte ; sa réponse reprise a son écran (mots-etape2.md, 4 b), puis
// « Et Thomas ? » ; le jeton du lien part avec sa première réponse (`EnvoiReponseEntree.jeton`) ; son bilan mène à
// Rejoindre (2-3).
//
// Ce que ce module garde, dans la mémoire du script seulement, le temps du défi (P-11) : le jeton du lien en cours
// d'ouverture (jusqu'à l'accord, ou jusqu'au bout du défi d'un joueur inscrit), ce que le serveur en a dit, le texte à
// l'écran, la position, la raison et le pari choisis mais pas encore envoyés, un envoi parti sans réponse (N18, renvoyé
// une fois tout seul), la dernière révélation, le bilan.
//
// Ce que d'autres écrans prennent ici : `ouvrirLeDefi(g)`, pour la ligne « Défi de {pseudo} à finir › » d'Aujourd'hui
// (2-3), qui reprend le défi d'un joueur inscrit ; `oublierLeDefi()`, quand le compte est créé ou le cercle rejoint.
// L'écran du compte (1.8), après « Créer mon compte », et Rejoindre, après « Continuer » du bilan d'un joueur inscrit,
// viennent de 2-3 (ecrans/compte.js). « Qui, durée, droits », sur la carte, ouvre N6 lui-même, avec ses blancs
// (`GET /api/droits`, sans session ; revue de Cohérence, écart 6) ; le dessin est celui des Réglages (ecrans/reglages.js).
// Un joueur qui a déjà une session et refuse une nouvelle carte peut tout effacer sans l'accepter (écart 7) : inscrit, par
// N14 des Réglages ; provisoire, par « Effacer mes réponses », ici.

import {
  avis, band, banner, btn1, btn2, curseur, ecran, feuille, h, label, lien, lignes, nomPosition, p, positions, q, raisonCitee, raisons,
  retour, rule, small, t, visage, visages,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { ecranCompte, ecranRejoindre, finDuLienDite, lienDejaRejoint, lienDuDefiConclu, meConnecter, suivreLeDefiDuLien } from './compte.js';
import { dessinerDefiArrete } from './defi-arrete.js';
import { QDD_EN_PAGES, apresLeDessin, feuilleEnPages, nouvelleLecture, ouverture, partie, revenirAuSommaire } from './droits-pages.js';
import {
  dessinerReglagesHorsOnglets, dessinerToutEffacer, ligneReglages, lireDroits, ouvrirToutEffacerDepuisLaCarte, reglagesHorsOnglets, texteDeN6,
  toutEffacerDepuisLaCarte,
} from './reglages.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').BilanEntree} BilanEntree */
/** @typedef {import('../../src/contrat.ts').CarteAccord} CarteAccord */
/** @typedef {import('../../src/contrat.ts').ChoixRaison} ChoixRaison */
/** @typedef {import('../../src/contrat.ts').CodeErreur} CodeErreur */
/** @typedef {import('../../src/contrat.ts').Droits} Droits */
/** @typedef {import('../../src/contrat.ts').LienOuvert} LienOuvert */
/** @typedef {import('../../src/contrat.ts').ModeEntree} ModeEntree */
/** @typedef {import('../../src/contrat.ts').Position} Position */
/** @typedef {import('../../src/contrat.ts').ReponseAffichee} ReponseAffichee */
/** @typedef {import('../../src/contrat.ts').RevelationEntree} RevelationEntree */
/** @typedef {import('../../src/contrat.ts').TexteARepondre} TexteARepondre */
/** @typedef {import('../../src/contrat.ts').Visage} Visage */

const { commun: C, entree: E, reglages: R, compte: K } = TEXTES;

/**
 * Le texte du défi à l'écran.
 * @typedef {{
 *   mode: ModeEntree, invitant: Visage | null, rang: 1 | 2 | 3, texte: TexteARepondre, reprise: ReponseAffichee | null,
 *   inscrit: boolean, depuisLien: boolean, jeton: string | null,
 * }} TexteDuDefi
 *   `inscrit` : un joueur qui a déjà un compte (règle 15) ; `depuisLien` : le premier texte, servi par `POST /api/lien` ;
 *   `jeton` : le jeton du lien, à envoyer avec la première réponse d'un joueur inscrit, null ensuite.
 */
/** Une issue du lien qui n'ouvre pas de défi (N12, N13, N15, 5.14). @typedef {Exclude<LienOuvert, { etat: 'ouvert' } | { etat: 'entree_en_cours' }>} Issue */
/** La réponse et le pari tels qu'ils sont partis (`POST /api/entree/repondre`). @typedef {{ texte: string, reponse: { position: Position, raison: ChoixRaison } | null, pari: Position | null, jeton: string | null }} EnvoiDuDefi */

/** Un envoi du défi qui n'est pas parti est renvoyé une fois, au retour du réseau, ou au bout de ce délai (N18), comme
 *  sur Répondre et Deviner (lecture de Game design, etape2-lectures-gd.md, 2-2 lecture 15). */
const RENVOI_MS = 15_000;
/** @typedef {'texte' | 'carte' | 'refus' | 'effacer' | 'efface' | 'raison' | 'pari' | 'revele' | 'bilan' | 'suite'} Etape */

const memoire = {
  /** Le jeton du lien que ce module a ouvert. @type {string | null} */
  jeton: null,
  /** @type {'a_charger' | 'charge' | 'injoignable'} */
  etatLien: 'a_charger',
  /** Une issue du lien à montrer (à l'ouverture, ou quand le lien a servi à un autre entre-temps). @type {Issue | { etat: 'createur_inscrit' } | null} */
  issue: null,
  /** @type {TexteDuDefi | null} */
  texte: null,
  /** @type {Etape} */
  etape: 'texte',
  /** @type {CarteAccord | null} */
  carte: null,
  /** La feuille « Qui, durée, droits » est ouverte. */
  droits: false,
  /** Ses blancs (`GET /api/droits`, sans session), ou `indisponible` sans eux chez l'hébergeur. @type {Droits | 'indisponible' | null} */
  n6: null,
  /** La feuille n'a pas pu lire ses blancs (N18). @type {string | null} */
  avisN6: null,
  /** La carte vient d'être acceptée sur cet appareil. */
  accordFait: false,
  /** La carte s'affiche parce que le serveur a refusé une réponse faute d'accord à jour (`accord_requis`). */
  carteRequise: false,
  /** @type {Position | null} */
  position: null,
  /** @type {ChoixRaison | null} */
  raison: null,
  /** @type {Position | null} */
  pari: null,
  /** @type {RevelationEntree | null} */
  revele: null,
  /** @type {BilanEntree | null} */
  bilan: null,
  /** Le bandeau « Un défi à la fois », à montrer une fois sur le défi repris. */
  unDefi: false,
  /** @type {string | null} */
  avis: null,
  /** Un geste de ce module est en cours : ses boutons attendent. */
  occupe: false,
  /** Un envoi parti sans réponse (N18) : le choix est figé, et il est renvoyé une fois, tel quel ; le serveur ne compte
   *  jamais deux fois. @type {null | { envoi: EnvoiDuDefi, renvoye: boolean }} */
  enAttente: null,
};

/** L'état relu ne connaît plus de session (app.js, `actualiser`) : « C'est effacé. » du défi, laissé sans « Fermer »,
 *  ne revient pas (seconde revue de code du 23 décembre 2026, constat 1). */
export function oublierLaFinDEffacement() {
  if (memoire.etape === 'efface') oublierLeDefi();
}

/** Tout oublier : un nouveau lien, un défi fini (le compte créé, le cercle rejoint : 2-3), un refus. */
export function oublierLeDefi() {
  Object.assign(memoire, {
    jeton: null, etatLien: 'a_charger', issue: null, texte: null, etape: 'texte', carte: null, droits: false, n6: null, avisN6: null, accordFait: false,
    carteRequise: false, position: null, raison: null, pari: null, revele: null, bilan: null, avis: null, occupe: false, enAttente: null,
  });
}

/** Le titre de l'écran reçoit le focus, et VoiceOver le lit, à chaque changement d'écran dans ce module (app.js ne le
 *  fait qu'au changement de choix). */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1, section.ecran h2');
    if (e instanceof HTMLElement) e.focus();
  });
}

/** Un geste de ce module : les boutons attendent, puis l'écran se redessine. @param {Gestes} g @param {() => Promise<void>} f */
async function geste(g, f) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  memoire.avis = null;
  g.rendre();
  try {
    await f();
  } catch {
    memoire.avis = C.erreurs.neutre;
  } finally {
    memoire.occupe = false;
    g.rendre();
  }
}

/** Vers une autre étape du défi, son titre lu. @param {Etape} etape */
function aller(etape) {
  memoire.etape = etape;
  memoire.avis = null;
  memoire.unDefi = false;
  focaliserTitre();
}

/** La relecture de l'état, pour une erreur qui dit que l'étape a changé (CONTRAT.md, partie 6). @param {Gestes} g */
async function relire(g) {
  oublierLeDefi();
  await g.actualiser();
}

// ---------------------------------------------------------------------------------------------------------------
// Les échanges

/** `POST /api/lien` : ce que donne le lien. @param {Vue} vue @param {Gestes} g @param {string} jeton */
async function ouvrirLeLien(vue, g, jeton) {
  const r = await g.appeler('POST /api/lien', { jeton });
  if (!r.joint) { memoire.etatLien = 'injoignable'; return; }
  if (!r.reponse.ok) { memoire.etatLien = 'injoignable'; memoire.avis = g.messageErreur(r.reponse.erreur); return; }
  const l = r.reponse.donnees;
  // Le lien d'un défi que ce téléphone jouait, que le serveur ne connaît plus (l'invitant parti, son défi effacé) : à
  // la réponse refusée, à l'ouverture de Rejoindre ou à « Continuer » refusés, l'état relu le rouvre ; retouché, il
  // revient. Aujourd'hui, avec la phrase s'il y a lieu ; jamais « Ce lien ne marche pas » (UX,
  // defi-arrete-lien-rangee-ux.md, question 1 ; ecrans/compte.js, `lienDuDefiConclu`).
  if (l.etat === 'inconnu' && await lienDuDefiConclu(g, jeton)) {
    oublierLeDefi();
    g.oublierLien();
    await g.actualiser();
    return;
  }
  if (l.etat === 'deja_membre') await lienDejaRejoint(g, jeton);
  memoire.etatLien = 'charge';
  if (l.etat === 'entree_en_cours') {
    // Un défi à la fois : on reprend celui qui est en cours, avec un bandeau, une fois (mots-etape2.md, 4 e).
    oublierLeDefi();
    memoire.unDefi = true;
    g.oublierLien();
    await g.actualiser();
    return;
  }
  if (l.etat !== 'ouvert') { memoire.issue = l; return; }
  if (l.mode === 'createur' && l.dejaInscrit) { memoire.issue = { etat: 'createur_inscrit' }; return; }
  // Le défi d'un joueur inscrit : ce téléphone le suit jusqu'à sa fin, et relève ses cercles.
  if (l.dejaInscrit) suivreLeDefiDuLien(g, jeton);
  memoire.texte = {
    mode: l.mode, invitant: l.invitant, rang: 1, texte: l.premierTexte, reprise: l.reprise, inscrit: l.dejaInscrit,
    depuisLien: true, jeton: l.dejaInscrit ? jeton : null,
  };
  memoire.etape = 'texte';
  void vue;
}

/** `GET /api/entree` : le texte suivant du défi, ou son bilan. @param {Vue} vue @param {Gestes} g */
async function chargerLeTexte(vue, g) {
  const r = await g.appeler('GET /api/entree', null);
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
  if (!r.reponse.ok) { await relire(g); return; }
  const x = r.reponse.donnees;
  if (x.etat === 'finie') { await chargerLeBilan(vue, g); return; }
  const meme = memoire.texte !== null && memoire.texte.texte.id === x.texte.id;
  memoire.texte = {
    mode: x.mode, invitant: x.invitant, rang: x.rang, texte: x.texte, reprise: x.reprise, inscrit: vue.etat?.session === 'compte',
    depuisLien: false, jeton: meme ? memoire.texte?.jeton ?? null : null,
  };
  if (!meme) Object.assign(memoire, { position: null, raison: null, pari: null, revele: null, enAttente: null });
  memoire.etape = 'texte';
}

/** `GET /api/entree/bilan`. @param {Vue} vue @param {Gestes} g */
async function chargerLeBilan(vue, g) {
  const r = await g.appeler('GET /api/entree/bilan', null);
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
  if (!r.reponse.ok) { await relire(g); return; }
  memoire.bilan = r.reponse.donnees;
  memoire.etape = 'bilan';
  void vue;
}

/** `GET /api/accord` : la carte, servie avec sa version (P-34) ; puis sa marque, s'il y a lieu. @param {Vue} vue @param {Gestes} g */
async function chargerLaCarte(vue, g) {
  const r = await g.appeler('GET /api/accord', null);
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
  if (!r.reponse.ok) { memoire.avis = g.messageErreur(r.reponse.erreur); return; }
  memoire.carte = r.reponse.donnees;
  marquerLaCarte(vue, g);
}

/** La marque de la carte refusée (CONTRAT.md, 2.3, du lot 7 serveur ; revue des phases 3 et 4, constat 2) :
 *  `POST /api/vu { objet: 'carte', cercle: null }`, chaque fois que la carte s'affiche pour un compte dont l'accord n'est
 *  plus à jour. Tant que la marque est là et l'accord pas à jour, aucun message ne lui part, ni de 18h ni d'arrivée ; elle
 *  part avec l'accord. Le refus lui-même n'envoie rien ; la route supporte la marque renvoyée (`{ note: true }` à chaque
 *  fois), et l'écran ne fait rien de sa réponse. Un joueur provisoire, ou sans accord antérieur : la route répond
 *  `introuvable` ; on ne l'envoie qu'à un compte. Après le refus « accord requis » (`carteRequise`), l'état lu avant
 *  peut dire encore l'accord à jour : la marque part pour tout compte, sans le lire, à chaque affichage de cette carte ;
 *  le serveur n'écrit rien si l'accord est à jour (revue de la phase 5, constat 3). Le contrat de cette branche ne porte
 *  pas encore l'objet `carte` (`OBJETS_VU`, src/contrat.ts) : à la fusion avec le lot 7 serveur, la conversion
 *  d'`OBJET_CARTE` part.
 *  @param {Vue} vue @param {Gestes} g */
function marquerLaCarte(vue, g) {
  if (vue.etat === null || vue.etat.session !== 'compte' || (vue.etat.accordAJour && !memoire.carteRequise)) return;
  void g.appeler('POST /api/vu', { objet: OBJET_CARTE, cercle: null });
}
/** @type {import('../../src/contrat.ts').ObjetVu} */
const OBJET_CARTE = /** @type {import('../../src/contrat.ts').ObjetVu} */ (/** @type {unknown} */ ('carte'));

/** La carte est-elle à montrer avant la première réponse ? Pour qui entre par un lien sans compte (le premier accord), et
 *  pour une session dont l'accord n'est plus à jour. @param {Vue} vue */
function carteAMontrer(vue) {
  if (memoire.accordFait) return false;
  const x = memoire.texte;
  if (x !== null && x.depuisLien && !x.inscrit) return true;
  return vue.etat !== null && vue.etat.session !== 'aucune' && !vue.etat.accordAJour;
}

/** « J'ai 15 ans ou plus, j'accepte » (l'âge suit textes/age.js) : `POST /api/accord`. Le premier accord rend la
 *  session provisoire, rangée dans le trousseau ; le lien est alors rendu à l'application, qui relit l'état.
 *  @param {Vue} vue @param {Gestes} g */
async function accepter(vue, g) {
  await geste(g, async () => {
    const c = memoire.carte;
    if (c === null) return;
    const x = memoire.texte;
    const premier = x !== null && x.depuisLien && !x.inscrit;
    const r = await g.appeler('POST /api/accord', { version: c.version, empreinte: c.empreinte, quinzeAnsEtPlus: true, jeton: premier ? memoire.jeton : null });
    if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      const code = r.reponse.erreur;
      if (code === 'accord_perime') { memoire.carte = null; await chargerLaCarte(vue, g); return; }
      if (code === 'lien_expire' || code === 'lien_deja_servi') { montrerLienMort(code); return; }
      if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise') { await relire(g); return; }
      memoire.avis = g.messageErreur(code);
      return;
    }
    if (r.reponse.donnees.jeton !== null) await g.rangerJeton(r.reponse.donnees.jeton);
    memoire.accordFait = true;
    memoire.carteRequise = false;
    memoire.droits = false;
    // Retour au texte, la position déjà choisie (maquette 1.3).
    aller('texte');
    if (premier) {
      if (x !== null) x.depuisLien = false;
      g.oublierLien();
    }
    await g.actualiser();
    void vue;
  });
}

/** Le lien a servi à un autre, ou a expiré, pendant le défi : N13. @param {'lien_expire' | 'lien_deja_servi'} code */
function montrerLienMort(code) {
  const pseudo = memoire.texte?.invitant?.pseudo ?? null;
  memoire.issue = { etat: code === 'lien_expire' ? 'expire' : 'deja_servi', invitant: pseudo };
  memoire.texte = null;
  focaliserTitre();
}

/** La réponse et le pari, ensemble (1.5, ou 1.4 pour le créateur) : `POST /api/entree/repondre`, puis 1.6. Sans réponse
 *  du serveur (N18) : « Pas encore envoyé », le choix figé, puis un renvoi automatique, une fois (`attendreLeReseau`) ;
 *  s'il échoue aussi, le bouton se touche de nouveau. @param {Vue} vue @param {Gestes} g @param {boolean} [renvoi] */
async function envoyer(vue, g, renvoi = false) {
  await geste(g, async () => {
    const x = memoire.texte;
    if (x === null) return;
    /** @type {EnvoiDuDefi} */
    let envoi;
    if (memoire.enAttente !== null) envoi = memoire.enAttente.envoi;
    else {
      const reponse = x.reprise !== null ? null
        : memoire.position !== null && memoire.raison !== null ? { position: memoire.position, raison: memoire.raison } : undefined;
      if (reponse === undefined) return;
      const pari = x.mode === 'invite' ? memoire.pari : null;
      if (x.mode === 'invite' && pari === null) return;
      envoi = { texte: x.texte.id, reponse, pari, jeton: x.jeton };
    }
    const r = await g.appeler('POST /api/entree/repondre', envoi);
    if (!r.joint) {
      memoire.enAttente = { envoi, renvoye: renvoi };
      memoire.avis = C.reseau.pasEnvoye;
      if (!renvoi) attendreLeReseau(vue, g);
      return;
    }
    memoire.enAttente = null;
    if (r.reponse.ok) {
      x.jeton = null;
      memoire.revele = r.reponse.donnees;
      aller('revele');
      return;
    }
    const code = r.reponse.erreur;
    if (code === 'deja_repondu') { await chargerLeTexte(vue, g); return; }
    // « Lien échu » au premier texte d'un compte, son lien suivi : un arrêt comme les autres, les cercles relevés, puis
    // Aujourd'hui avec la phrase s'il y a lieu, jamais N13. « Déjà servi » : 5.14, une fin dite. Le lien d'un joueur
    // provisoire, que ce téléphone ne suit pas : N13 (UX, defi-arrete-lien-cinq-questions-ux.md, question 2).
    if (code === 'lien_expire' && envoi.jeton !== null && await lienDuDefiConclu(g, envoi.jeton)) {
      oublierLeDefi();
      g.oublierLien();
      await g.actualiser();
      return;
    }
    if (code === 'lien_expire' || code === 'lien_deja_servi') {
      if (envoi.jeton !== null) finDuLienDite(g, envoi.jeton);
      montrerLienMort(code);
      return;
    }
    // La carte a changé pendant le défi : l'état lu avant dit encore l'accord à jour. La marque part quand même, pour tout
    // compte (revue de la phase 5, constat 3).
    if (code === 'accord_requis') {
      Object.assign(memoire, { accordFait: false, carte: null, carteRequise: true });
      aller('carte');
      await chargerLaCarte(vue, g);
      return;
    }
    if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise') { await relire(g); return; }
    memoire.avis = g.messageErreur(code);
  });
}

/** Le renvoi, une fois : au retour du réseau, ou au bout de `RENVOI_MS` si le téléphone croit en avoir (le serveur ne
 *  répondait pas). Si un autre geste occupe le module à ce moment, le renvoi n'a pas lieu, et le bouton se touche de
 *  nouveau. @param {Vue} vue @param {Gestes} g */
function attendreLeReseau(vue, g) {
  let fait = false;
  const relancer = () => {
    if (fait) return;
    fait = true;
    window.removeEventListener('online', relancer);
    clearTimeout(minuterie);
    const x = memoire.enAttente;
    if (x === null || x.renvoye || memoire.texte?.texte.id !== x.envoi.texte) return;
    if (memoire.occupe) { x.renvoye = true; g.rendre(); return; }
    void envoyer(vue, g, true);
  };
  window.addEventListener('online', relancer);
  const minuterie = setTimeout(relancer, RENVOI_MS);
}

/** Après 1.6 : le texte suivant, ou, après le troisième, le bilan (puis l'état relu : `entree_finie` pour un joueur
 *  provisoire). @param {Vue} vue @param {Gestes} g */
async function apresRevele(vue, g) {
  await geste(g, async () => {
    const rang = memoire.revele?.rang ?? 1;
    memoire.revele = null;
    Object.assign(memoire, { position: null, raison: null, pari: null, enAttente: null });
    if (rang < 3) { await chargerLeTexte(vue, g); focaliserTitre(); return; }
    await chargerLeBilan(vue, g);
    focaliserTitre();
    if (vue.etat?.session !== 'compte') await g.actualiser();
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Les écrans du défi

/** Le bandeau du défi, et la ligne qui dit quoi faire (1.2 ; N16 ; mots-etape2.md, 4 a). @param {TexteDuDefi} x */
function enteteDuDefi(x) {
  if (x.mode === 'createur') return [band(remplir(E.bandeauCreateur, { n: x.rang })), small(t(E.consigneCreateur))];
  const pseudo = x.invitant?.pseudo ?? '';
  return [band(remplir(E.bandeauDefi, { pseudo, n: x.rang })), small(remplir(x.reprise !== null ? E.consigneReprise : E.consigneDefi, { pseudo }))];
}

/** Le bandeau « Un défi à la fois », jusqu'au premier geste sur le défi repris (l'écran se redessine souvent : il ne
 *  s'efface qu'au geste). */
function bandeauUnDefi() {
  return memoire.unDefi ? banner(t(E.unDefiALaFois)) : null;
}

/** Le texte : l'étiquette, le titre, les trois lignes, la mention IA juste dessous, jamais repliée (N4 ; mots-etape2.md,
 *  partie 9). @param {TexteARepondre} texte */
function blocDuTexte(texte) {
  return [label(t(C.etiquetteTexte)), h('h1', { classe: 'ttl', tabindex: -1 }, texte.titre), lignes(texte.lignes), small(t(C.mentionIA))];
}

/** Une réponse sur une ligne : « Favorable · « … » », ou « Défavorable · aucune des quatre raisons » (E10).
 *  @param {ReponseAffichee} r */
function ligneDeReponse(r) {
  return remplir(C.ligneReponse, {
    position: t(nomPosition(r.position)), raison: r.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(r.raison.texte),
  });
}

/** 1.2 (N16), ou la réponse reprise (mots-etape2.md, 4 b). @param {Vue} vue @param {Gestes} g @param {TexteDuDefi} x */
function dessinerTexte(vue, g, x) {
  const occupe = vue.occupe || memoire.occupe;
  if (x.reprise !== null) {
    return ecran({
      nom: 'entree_reprise',
      corps: [bandeauUnDefi(), ...enteteDuDefi(x), ...blocDuTexte(x.texte), label(t(E.reprise.etiquette)), p(ligneDeReponse(x.reprise)),
        small(t(E.reprise.vautAussi)), avis(memoire.avis)],
      bas: btn1(C.boutons.suivant, () => {
        if (carteAMontrer(vue)) { aller('carte'); g.rendre(); void geste(g, () => chargerLaCarte(vue, g)); return; }
        aller('pari');
        g.rendre();
      }, { inactif: occupe }),
    });
  }
  return ecran({
    nom: 'entree_texte',
    corps: [
      bandeauUnDefi(), ...enteteDuDefi(x), ...blocDuTexte(x.texte), q(t(E.tonAvis)),
      positions(memoire.position, (pos) => {
        memoire.position = pos;
        memoire.unDefi = false;
        // Au premier toucher sur une position, la carte s'ouvre, avant tout enregistrement (maquette 1.2).
        if (carteAMontrer(vue)) { aller('carte'); g.rendre(); void geste(g, () => chargerLaCarte(vue, g)); return; }
        g.rendre();
      }),
      avis(memoire.avis),
    ],
    bas: btn1(C.boutons.suivant, () => {
      if (memoire.position === null) return;
      if (carteAMontrer(vue)) { aller('carte'); g.rendre(); void geste(g, () => chargerLaCarte(vue, g)); return; }
      aller('raison');
      g.rendre();
    }, { inactif: memoire.position === null || occupe }),
  });
}

/** Les blancs de N6 pour la feuille de la carte : `GET /api/droits`, qui ne demande aucune session. @param {Gestes} g */
async function chargerN6(g) {
  memoire.avisN6 = null;
  const d = await lireDroits(g);
  if (d === null) memoire.avisN6 = C.reseau.injoignable;
  else memoire.n6 = d;
}

/** La feuille « Qui, durée, droits » de la carte : N6 entier, avec ses blancs, comme dans les Réglages (revue de
 *  Cohérence, écart 6 ; Vérificateur, correction 4) ; une attente tant que le serveur n'a pas répondu ; sans les blancs
 *  chez l'hébergeur, la phrase de N6. Dans ces trois états, un « Fermer » secondaire à la fin, en plus de la bande voilée
 *  du haut : même mot que le nom qu'en lit VoiceOver (Vérificateur, delta, correction 2 ; UX, sortie-ux-mots-delta.md,
 *  point 3). @param {Gestes} g */
function feuilleN6(g) {
  if (QDD_EN_PAGES) return feuilleN6EnPages(g);
  const d = memoire.n6;
  const fermer = () => { memoire.droits = false; memoire.avisN6 = null; g.rendre(); };
  const contenu = d === null ? [h('div', { 'aria-busy': memoire.avisN6 === null ? 'true' : 'false' }), avis(memoire.avisN6)]
    : d === 'indisponible' ? [p(t(R.n6.indisponible))] : texteDeN6(d, 3, g.web !== undefined);
  return feuille([h('h2', { classe: 'ttl', tabindex: -1 }, t(E.carte.droits)), ...contenu, btn2(C.boutons.fermer, fermer)],
    { fermer, nomFermer: C.boutons.fermer, nom: E.carte.droits });
}

/** Où en est la lecture de « Qui, durée, droits » dans la feuille (ecrans/droits-pages.js) : repartie de l'ouverture à
 *  chaque ouverture de la feuille. */
let lectureN6 = nouvelleLecture();

/** La feuille « Qui, durée, droits » en pages (D-115, point 2 ; mots-jeu-entier.md, 10.5, points 1 et 4 ;
 *  `QDD_EN_PAGES`) : les écrans des Réglages, sans retour sur l'ouverture et sans les onglets ; « Fermer » sur chaque
 *  écran, en haut à droite, qui ramène toujours à la carte et à ses deux boutons ; sur l'ouverture, la rangée ne porte
 *  que lui, et, sur une partie, « ← Qui, durée, droits » à gauche. La feuille garde la même hauteur d'un écran à l'autre,
 *  les gestes de page en bas (`feuilleEnPages`).
 *  @param {Gestes} g */
function feuilleN6EnPages(g) {
  const d = memoire.n6;
  const l = lectureN6;
  const rendre = () => g.rendre();
  const fermer = () => { memoire.droits = false; memoire.avisN6 = null; lectureN6 = nouvelleLecture(); g.rendre(); };
  const boutonFermer = h('button', { type: 'button', classe: 'plain fermer-n6', geste: fermer }, t(C.boutons.fermer));
  const o = { fermer, nomFermer: C.boutons.fermer, nom: E.carte.droits };
  const titreFeuille = h('h2', { classe: 'ttl', tabindex: -1 }, t(E.carte.droits));
  if (d === null || d === 'indisponible' || l.partie === null) {
    const contenu = d === null ? [h('div', { 'aria-busy': memoire.avisN6 === null ? 'true' : 'false' }), avis(memoire.avisN6)]
      : d === 'indisponible' ? [p(t(R.n6.indisponible))] : ouverture(l, d, g.web !== undefined, rendre);
    if (d !== null && d !== 'indisponible') apresLeDessin(l, rendre, '.feuille-defile');
    return feuilleEnPages([h('div', { classe: 'hd-n6' }, boutonFermer), titreFeuille, ...contenu], null, o);
  }
  // Une partie : son titre, sans celui de la feuille au-dessus (le retour le porte déjà).
  const x = partie(l, d, g.web !== undefined, 2, rendre);
  apresLeDessin(l, rendre, '.feuille-defile');
  return feuilleEnPages([
    h('div', { classe: 'hd-n6' }, retour(R.n6.titre, () => { revenirAuSommaire(l); g.rendre(); }), boutonFermer),
    ...x.haut,
  ], x.gestes, o);
}

/** 1.3 (N5) : la carte servie par le serveur, avec ses boutons. @param {Vue} vue @param {Gestes} g @param {boolean} retourAuTexte */
function dessinerCarte(vue, g, retourAuTexte) {
  const c = memoire.carte;
  const occupe = vue.occupe || memoire.occupe;
  const ouvrirDroits = () => {
    memoire.droits = true;
    g.rendre();
    // Pas encore lue, ou « indisponible » (429 compris) : la feuille redemande à chaque ouverture, pour que « Réessaie dans
    // un moment » marche (Vérificateur, delta, correction 1).
    if (memoire.n6 === null || memoire.n6 === 'indisponible') void chargerN6(g).then(() => g.rendre());
  };
  return ecran({
    nom: 'entree_carte',
    corps: [
      retourAuTexte ? retour(E.carte.retourAuTexte, () => { memoire.position = null; aller('texte'); g.rendre(); }) : null,
      ...(c === null ? [h('div', { 'aria-busy': 'true' })] : [h('h1', { classe: 'ttl', tabindex: -1 }, c.titre), ...c.paragraphes.map((x) => p(x))]),
      lien(E.carte.droits, ouvrirDroits),
      avis(memoire.avis),
    ],
    bas: [
      btn1(E.carte.accepter, () => void accepter(vue, g), { inactif: c === null || occupe }),
      btn2(E.carte.refuser, () => { aller('refus'); g.rendre(); }, { inactif: occupe }),
    ],
    feuille: memoire.droits ? feuilleN6(g) : null,
  });
}

/** Après « Non merci » : rien n'a été gardé (N5). Un créateur peut toujours repartir de l'accueil (« Créer mon cercle »,
 *  version publique, D-075) : pour lui, la phrase sans lien, vraie qu'il soit venu de l'accueil ou d'un lien du porteur
 *  (mots d'UX, sortie-mots.md, partie 4). @param {Vue} vue @param {Gestes} g */
function dessinerRefus(vue, g) {
  const session = vue.etat?.session ?? 'aucune';
  const sansSession = session === 'aucune';
  const apres = memoire.texte?.mode === 'createur' ? E.carte.apresRefusSansLien : E.carte.apresRefus;
  // Avec une session, de quoi tout effacer sans accepter (revue de Cohérence, écart 7).
  const effacer = session === 'compte' ? lien(R.toutEffacer, () => { ouvrirToutEffacerDepuisLaCarte(); focaliserTitre(); g.rendre(); })
    : session === 'provisoire' ? lien(K.effacer.lien, () => { aller('effacer'); g.rendre(); }) : null;
  return ecran({
    nom: 'entree_refus',
    seul: true,
    corps: [
      h('h1', { classe: 'ttl', tabindex: -1 }, t(sansSession ? apres : E.carte.apresRefusAvecSession)), effacer,
      // Un compte garde tous ses droits sans accepter : les Réglages entiers, sous « Tout effacer », qui reste un lien
      // direct ; leur « ← Retour » ramène ici. La session partie de là, le défi s'oublie (droits-sans-cercle-juridique.md,
      // question 4 ; cinq-ecarts-construits-ux.md, point 4).
      session === 'compte' ? ligneReglages(g, 'refus', oublierLeDefi) : null,
      avis(memoire.avis),
    ],
    bas: btn2(sansSession ? E.carte.retourAuTexte : C.boutons.retour, () => {
      if (sansSession) memoire.position = null;
      aller(sansSession ? 'texte' : 'carte');
      // La carte, déjà chargée, s'affiche de nouveau : sa marque repart (CONTRAT.md, 2.12, du lot 7 serveur).
      if (!sansSession && memoire.carte !== null) marquerLaCarte(vue, g);
      g.rendre();
    }),
  });
}

/** « Effacer mes réponses » depuis le refus d'une nouvelle carte, pour un joueur provisoire : `POST /api/tout-effacer`,
 *  accepté en session provisoire (CONTRAT.md, 2.12), puis le jeton part du trousseau et de la mémoire. @param {Gestes} g */
function effacerMesReponses(g) {
  void geste(g, async () => {
    const r = await g.appeler('POST /api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
    if (!r.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      if (r.reponse.erreur === 'non_connecte') { await g.oublierJeton(); oublierLeDefi(); await g.actualiser(); return; }
      memoire.avis = g.messageErreur(r.reponse.erreur);
      return;
    }
    await g.oublierJeton();
    aller('efface');
  });
}

/** Sa confirmation : le titre et les boutons de compte.js (mots-etape2.md, partie 18), et une phrase vraie à tout moment
 *  du défi (celle du créateur pour un invité qui n'a pas encore répondu) ; puis « C'est effacé. », et « Fermer » mène à
 *  N1. @param {Vue} vue @param {Gestes} g */
function dessinerEffacerMesReponses(vue, g) {
  const occupe = vue.occupe || memoire.occupe;
  if (memoire.etape === 'efface') {
    return ecran({
      nom: 'entree_efface', seul: true,
      corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(K.effacer.fait)), p(t(K.effacer.apres))],
      bas: btn1(K.effacer.fermer, () => { oublierLeDefi(); void g.actualiser(); }, { inactif: vue.occupe }),
    });
  }
  const parcours = vue.etat?.parcours;
  const createur = parcours !== undefined && 'mode' in parcours && parcours.mode === 'createur';
  // Avant la première réponse, le lien n'est pas encore lié à l'invité (CONTRAT.md, 2.3) : effacé, il s'ouvre de
  // nouveau, et « Ce lien ne servira plus. » serait faux. Le cas rare : l'accord donné, puis la carte changée avant la
  // première réponse, refusée, et l'effacement (UX, sortie-ux-mots-delta.md, point 1).
  const avantLaPremiereReponse = parcours !== undefined && parcours.etape === 'entree' && parcours.faits === 0;
  const phrase = createur || avantLaPremiereReponse ? E.carte.effacerCreateur : E.carte.effacerInvite;
  return ecran({
    nom: 'entree_effacer', seul: true,
    corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(K.effacer.titre)), p(t(phrase)), avis(memoire.avis)],
    bas: [
      btn1(K.effacer.effacer, () => effacerMesReponses(g), { inactif: occupe }),
      btn2(K.effacer.annuler, () => { aller('refus'); g.rendre(); }, { inactif: occupe }),
    ],
  });
}

/** 1.4 : la raison. @param {Vue} vue @param {Gestes} g @param {TexteDuDefi} x */
function dessinerRaison(vue, g, x) {
  const position = memoire.position;
  const occupe = vue.occupe || memoire.occupe;
  // Un envoi du créateur parti sans réponse : le choix est figé, et « Valider » attend le renvoi automatique (N18).
  const fige = memoire.enAttente !== null;
  const attend = fige && !memoire.enAttente?.renvoye;
  return ecran({
    nom: 'entree_raison',
    corps: [
      fige ? null : retour(E.changerPosition, () => { memoire.raison = null; aller('texte'); g.rendre(); }),
      ...enteteDuDefi(x).slice(0, 1),
      small(remplir(E.rappelAvis, { titre: x.texte.titre, position: t(position === null ? '' : nomPosition(position)) })),
      h('h2', { classe: 'q', tabindex: -1 }, t(E.quaPese)),
      raisons(x.texte.raisons, memoire.raison, (r) => { if (!occupe && !fige) { memoire.raison = r; g.rendre(); } }),
      small(t(E.definitive)),
    ],
    bas: [
      btn1(C.boutons.valider, () => {
        if (memoire.raison === null) return;
        if (x.mode === 'createur') { void envoyer(vue, g); return; }
        aller('pari');
        g.rendre();
      }, { inactif: memoire.raison === null || occupe || attend }),
      avis(memoire.avis),
    ],
  });
}

/** 1.5 : « Et Thomas ? Sa réponse ? » ; ni sa réponse à lui ici, ni à côté (maquette 1.5). @param {Vue} vue
 *  @param {Gestes} g @param {TexteDuDefi} x */
function dessinerPari(vue, g, x) {
  const invitant = x.invitant;
  const occupe = vue.occupe || memoire.occupe;
  // Un envoi parti sans réponse : le pari est figé, et « Voir sa réponse » attend le renvoi automatique (N18).
  const fige = memoire.enAttente !== null;
  const attend = fige && !memoire.enAttente?.renvoye;
  return ecran({
    nom: 'entree_pari',
    corps: [
      ...enteteDuDefi(x).slice(0, 1),
      invitant === null ? null : visages([visage(invitant, { taille: 'L' })]),
      h('h1', { classe: 'big', tabindex: -1 }, remplir(E.etLui, { pseudo: invitant?.pseudo ?? '' })),
      small(x.texte.titre),
      positions(memoire.pari, (pos) => { if (!occupe && !fige) { memoire.pari = pos; g.rendre(); } }),
    ],
    bas: [
      btn1(E.voirSaReponse, () => void envoyer(vue, g), { inactif: memoire.pari === null || occupe || attend }),
      avis(memoire.avis),
    ],
  });
}

/** 1.6 : la révélation immédiate. Le vote se lit comme à 18h (2.7d) ; ta réponse n'est jamais montrée à côté de la
 *  sienne (maquette 1.6). @param {Vue} vue @param {Gestes} g @param {TexteDuDefi} x @param {RevelationEntree} r */
function dessinerRevele(vue, g, x, r) {
  const R = E.revelation;
  const invitant = x.invitant;
  const vote = [label(t(R.lAssemblee)), r.pari === null ? h('h1', { classe: 'ttl', tabindex: -1 }, r.vote.titre) : p(r.vote.titre), small(r.vote.ligne)];
  return ecran({
    nom: 'entree_revele',
    corps: [
      band(remplir(R.bandeau, { n: r.rang })),
      r.pari === null ? null : [
        h('h1', { classe: 'big', tabindex: -1 }, t(r.pari.verdict === 'juste' ? R.juste : R.faux)),
        p(remplir(R.tonPari, { position: t(nomPosition(r.pari.position)) })),
      ],
      r.reponseInvitant === null || invitant === null ? null : h('div', { classe: 'faceline' },
        visage(invitant, { sansNom: true }),
        h('div', null,
          p(remplir(R.saReponse, { pseudo: invitant.pseudo, position: t(nomPosition(r.reponseInvitant.position)) })),
          small(r.reponseInvitant.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(r.reponseInvitant.raison.texte)))),
      r.pari === null ? null : rule(),
      vote,
      p(r.auteurTexte),
      r.taRaison === null ? null : p(r.taRaison),
    ],
    bas: [
      btn1(r.rang < 3 ? R.texteSuivant : C.boutons.continuer, () => void apresRevele(vue, g), { inactif: vue.occupe || memoire.occupe }),
      avis(memoire.avis),
    ],
  });
}

/** 1.7 (invité), N16 (créateur), et le bilan d'un joueur inscrit (mots-etape2.md, 4 d : sans le bloc du portrait).
 *  @param {Vue} vue @param {Gestes} g @param {BilanEntree} b */
function dessinerBilan(vue, g, b) {
  const B = E.bilan;
  const inscrit = vue.etat?.session === 'compte';
  /** @type {HTMLElement[]} */
  let tete;
  if (b.mode === 'createur') tete = [h('h1', { classe: 'ttl', tabindex: -1 }, t(B.createur))];
  else if (b.forme === 'score') {
    tete = [h('h1', { classe: 'huge', tabindex: -1 }, remplir(B.score, { n: b.trouves })), p(remplir(B.trouve, { n: b.trouves, pseudo: b.autre.pseudo }))];
  } else {
    const fois = b.surprises === 2 || b.surprises === 3 ? B.fois[b.surprises] : '';
    tete = [h('h1', { classe: 'big', tabindex: -1 }, remplir(B.surprises, { pseudo: b.autre.pseudo, fois }))];
  }
  return ecran({
    nom: 'entree_bilan',
    corps: [
      ...tete,
      // Les curseurs, un par ligne, à 12 px l'un de l'autre, comme dans Moi (`.curseurs` ; Direction artistique,
      // curseurs-dessin-direction-artistique.md, 1.1 : la même mise en page au bilan et dans Moi).
      ...(inscrit ? [] : [rule(), label(t(B.portraitCommence)), h('div', { classe: 'curseurs' }, b.curseurs.map((c) => curseur(c))),
        small(t(B.chaqueReponse))]),
    ],
    bas: [
      btn1(inscrit ? C.boutons.continuer : B.creerCompte, () => { aller('suite'); g.rendre(); }, { inactif: vue.occupe || memoire.occupe }),
      avis(memoire.avis),
    ],
  });
}

/** Le défi, à l'étape où il en est. @param {Vue} vue @param {Gestes} g */
function dessinerLeDefi(vue, g) {
  const x = memoire.texte;
  if (memoire.etape === 'suite') {
    // Les écrans de 2-3 (ecrans/compte.js) : le compte (1.8, N15), ou Rejoindre pour un joueur inscrit.
    return vue.etat?.session === 'compte' ? ecranRejoindre(vue, g) : ecranCompte(vue, g);
  }
  if (memoire.etape === 'bilan') return memoire.bilan === null ? attente('entree_bilan') : dessinerBilan(vue, g, memoire.bilan);
  if (x === null) return attente('entree_texte');
  switch (memoire.etape) {
    case 'carte': return dessinerCarte(vue, g, x.depuisLien || x.reprise === null);
    case 'refus': return dessinerRefus(vue, g);
    case 'effacer': case 'efface': return dessinerEffacerMesReponses(vue, g);
    case 'raison': return memoire.position === null ? dessinerTexte(vue, g, x) : dessinerRaison(vue, g, x);
    case 'pari': return dessinerPari(vue, g, x);
    case 'revele': return memoire.revele === null ? dessinerTexte(vue, g, x) : dessinerRevele(vue, g, x, memoire.revele);
    default: return dessinerTexte(vue, g, x);
  }
}

/** Le temps d'une réponse : un écran vide, sans mot. @param {string} nom */
function attente(nom) {
  return ecran({ nom, corps: [h('div', { 'aria-busy': 'true' }), avis(memoire.avis)] });
}

// ---------------------------------------------------------------------------------------------------------------
// Les issues du lien (N12, N13, N15, 5.14)

/** Le bouton d'une issue : « Me connecter » sans session (N13, 5.14), sinon « Continuer » ; le lien est rendu à
 *  l'application, qui relit l'état. `petite` : la ligne au-dessus de « Me connecter » (celle de N13, ou celle de 5.14).
 *  @param {Vue} vue @param {Gestes} g @param {boolean} connexion @param {string} [petite] */
function sortie(vue, g, connexion, petite = E.lienMort.dejaUnCompte) {
  const sansSession = vue.etat === null || vue.etat.session === 'aucune';
  if (connexion && sansSession) {
    // « Me connecter » : la feuille d'Apple, ou « Retrouver ton compte » s'il y a d'autres voies (2-3, ecrans/compte.js).
    return [small(t(petite)), btn1(E.lienMort.meConnecter, () => { oublierLeDefi(); g.oublierLien(); meConnecter(vue, g); },
      { inactif: vue.occupe })];
  }
  return btn1(C.boutons.continuer, () => { oublierLeDefi(); g.oublierLien(); void g.actualiser(); }, { inactif: vue.occupe });
}

/** @param {Vue} vue @param {Gestes} g @param {Issue | { etat: 'createur_inscrit' }} i */
function dessinerIssue(vue, g, i) {
  /** @param {string} nom @param {string} titre @param {HTMLElement[]} corps @param {boolean} connexion @param {string} [petite] */
  const page = (nom, titre, corps, connexion, petite) => ecran({
    nom, seul: true, corps: [h('h1', { classe: 'ttl', tabindex: -1 }, titre), ...corps, avis(vue.avis)], bas: sortie(vue, g, connexion, petite),
  });
  /** N13 : un lien échu, ou un lien de créateur échu ou servi. @param {string | null} invitant */
  const lienMort = (invitant) => page('lien_mort', t(E.lienMort.titre),
    [p(invitant === null ? t(E.lienMort.texteSansInvitant) : remplir(E.lienMort.texte, { pseudo: invitant }))], true);
  switch (i.etat) {
    case 'expire':
      return lienMort(i.invitant);
    case 'deja_servi':
      // 5.14 : une invitation qui a déjà servi. Un lien de créateur (sans invitant) prend N13, comme un lien échu.
      if (i.invitant === null) return lienMort(null);
      return page('lien_servi', t(E.lienServi.titre), [p(remplir(E.lienServi.texte, { pseudo: i.invitant }))], true, E.lienServi.dejaUnCompte);
    case 'inconnu':
      // Le lien d'un défi arrêté, touché de nouveau (D-115, point 18) : l'écran du défi arrêté, pas « Ce lien ne marche
      // pas », qui renverrait vers l'invitant parti.
      if (vue.etat?.parcours.etape === 'defi_arrete') return dessinerDefiArrete(vue, g);
      return page('lien_illisible', t(E.lienIllisible.titre), [p(t(E.lienIllisible.texte))], true);
    case 'complet':
      return page('lien_complet', t(E.complet.titre), [p(t(E.complet.texte)), p(remplir(E.complet.dire, { pseudo: i.invitant }))], false);
    case 'deja_membre':
      return page('lien_deja_membre', remplir(E.dejaMembre.titre, { cercle: i.cercle.nom }), [p(t(E.dejaMembre.texte))], false);
    case 'trois_cercles':
      // « Quitte d'abord un de tes cercles » attend « Quitter » (étape 3) : avant, elle promettrait un geste absent.
      return page('lien_trois_cercles', t(E.troisCercles.titre), [p(t(E.troisCercles.texte)), p(t(E.troisCercles.dire))], false);
    case 'createur_inscrit':
      return page('lien_createur_inscrit', t(E.createurDejaInscrit.titre), [p(t(E.createurDejaInscrit.texte))], false);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Les écrans du choix (ecran.js)

/** Un lien vient d'arriver : `POST /api/lien`, puis 1.2, N16 ou l'issue du lien. @type {Ecran} */
export const lienRecu = {
  dessiner(vue, g) {
    const c = vue.affichage.choix;
    const jeton = c.ecran === 'lien' ? c.jeton : null;
    if (memoire.issue !== null) return dessinerIssue(vue, g, memoire.issue);
    if (jeton === null || memoire.jeton !== jeton || memoire.etatLien === 'a_charger') return attente('lien');
    if (memoire.etatLien === 'injoignable') {
      return ecran({
        nom: 'lien', seul: true, corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(C.reseau.injoignable)), avis(memoire.avis)],
        bas: btn1(C.reseau.reessayer, () => { memoire.etatLien = 'a_charger'; memoire.jeton = null; g.rendre(); void g.actualiser(); },
          { inactif: vue.occupe }),
      });
    }
    return dessinerLeDefi(vue, g);
  },
  async charger(vue, g) {
    const c = vue.affichage.choix;
    if (c.ecran !== 'lien' || memoire.jeton === c.jeton) return;
    oublierLeDefi();
    memoire.jeton = c.jeton;
    await ouvrirLeLien(vue, g, c.jeton);
  },
};
export { lienRecu as lien };

/** La carte de consentement, pour une session dont l'accord n'est plus à jour (`accordAJour` faux) : la même carte,
 *  sans lien ; acceptée, l'état est relu. @type {Ecran} */
export const carte = {
  dessiner(vue, g) {
    // N14, ouvert depuis le refus par un joueur inscrit : une fois l'effacement fait, rien du défi ne reste en mémoire.
    const n14 = toutEffacerDepuisLaCarte();
    if (n14 === 'efface' && memoire.etape !== 'texte') oublierLeDefi();
    if (n14 !== null) return dessinerToutEffacer(vue, g);
    if (reglagesHorsOnglets() === 'refus') return dessinerReglagesHorsOnglets(vue, g);
    if (memoire.etape === 'refus') return dessinerRefus(vue, g);
    if (memoire.etape === 'effacer' || memoire.etape === 'efface') return dessinerEffacerMesReponses(vue, g);
    return dessinerCarte(vue, g, false);
  },
  async charger(vue, g) {
    if (memoire.carte === null && !memoire.occupe) await chargerLaCarte(vue, g);
  },
};

/** Le défi : 1.2, 1.4, 1.5, 1.6 (`GET /api/entree`, `POST /api/entree/repondre`). @type {Ecran} */
export const entree = {
  dessiner(vue, g) {
    if (memoire.issue !== null) return dessinerIssue(vue, g, memoire.issue);
    return dessinerLeDefi(vue, g);
  },
  async charger(vue, g) {
    const c = vue.affichage.choix;
    if (c.ecran !== 'entree' || memoire.occupe) return;
    const x = memoire.texte;
    // Le texte à l'écran est déjà le bon (le premier, venu du lien, après la carte) : on le garde, choix compris.
    if (x !== null && (memoire.etape === 'revele' || memoire.etape === 'bilan' || x.rang === c.faits + 1)) return;
    await chargerLeTexte(vue, g);
  },
};

/** La fin du défi : 1.7 ou N16, puis le compte (2-3) ou N15. @type {Ecran} */
export const finEntree = {
  dessiner(vue, g) {
    if (memoire.etape !== 'suite' && memoire.bilan === null) return attente('entree_bilan');
    if (memoire.etape !== 'suite') memoire.etape = 'bilan';
    return dessinerLeDefi(vue, g);
  },
  async charger(vue, g) {
    // « suite » sans bilan : la porte web, revenue de chez Google sur l'écran du compte (`reprendreALaSuite`). Dans
    // l'application, « suite » vient toujours du bilan : il est déjà là.
    if (memoire.bilan === null && !memoire.occupe && memoire.etape !== 'suite') await chargerLeBilan(vue, g);
  },
};

/** La porte web : la page revient de chez Google (ecrans/compte.js, `preparerLeRetourDeGoogle`) et a tout oublié ; le
 *  défi fini reprend sur l'écran du compte, celui d'où la page est partie, sans repasser par le bilan. */
export function reprendreALaSuite() {
  oublierLeDefi();
  memoire.etape = 'suite';
}

/** La ligne « Défi de {pseudo} à finir › » d'Aujourd'hui (2-3) : le défi d'un joueur inscrit reprend ici, au texte
 *  suivant ou à son bilan. L'écran qui l'appelle dessine ensuite `defiInscrit`. @param {Vue} vue @param {Gestes} g */
export async function ouvrirLeDefi(vue, g) {
  oublierLeDefi();
  await chargerLeTexte(vue, g);
  g.rendre();
}

/** Le défi d'un joueur inscrit, repris depuis Aujourd'hui (2-3 le place). @type {Ecran} */
export const defiInscrit = { dessiner: (vue, g) => dessinerLeDefi(vue, g) };
