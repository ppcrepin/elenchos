// @ts-check
// Les écrans des Réglages (CONTRAT.md, 2.12 ; partie 9, point 11). Travail 2-9 : seul auteur de ce fichier pendant
// l'étape 2. Les mots : textes/reglages.js. Les blocs : composants.js.
//
// - L'onglet Moi de l'étape 2, réduit au pseudo et à l'entrée des Réglages (plan-etape2.md, partie 1). Depuis « Moi,
//   réduit » (23 décembre 2026), ecrans/moi.js dessine le portrait et n'appelle plus cet écran que si le serveur ne sert
//   pas encore `GET /api/moi` (`introuvable`) ; il prend ici `sousEcranDeMoi`, `ouvrirReglages` et `oublierAussi` ;
// - 5.7, les Réglages : le pseudo et « Changer de pseudo » ; la voie (« Connexion : Apple ») ; « Me déconnecter » ; les
//   cercles ; le message de 18h, coupé ou rallumé pour tous ses appareils (D-029) ; « Qui, durée, droits » (N6) ;
//   « Emporter mes données » (P-36) ; « Compter mes gestes dans les totaux » (D-066, point 3) ; la date de l'arrêt du
//   jeu, s'il y en a une ; « Signaler un problème » (sortie/juridique.md, 2.3, point 5) ; « Tout effacer » (N14), et sous
//   lui la durée de 12 mois sans ouverture (D-045) ;
// - N14 : la confirmation, la feuille d'Apple pour un compte Apple (natif.autorisationApple, travail 2-11), puis ce qui
//   suit selon la voie et la révocation ; le jeton part du trousseau et de la mémoire (`oublierJeton`). Refusé faute de
//   session (`non_connecte`), le même écran de fin dit « Rien n'a été effacé. » et comment faire ;
// - l'écran d'arrêt, « Elenchos s'arrête le … » (`fin_du_test`, un `Choix` de ecran.js) : plein écran, une fois, après la
//   révélation, quand le serveur l'annonce (`Etat.finDuTest`) ;
// - « Signaler un problème » : une feuille avec l'adresse de contact de N6 (`GET /api/droits`), à copier, et un bouton
//   qui ouvre un e-mail vers elle (un lien `mailto:`, que l'application confie à iOS : Capacitor ouvre hors de la page
//   toute adresse qui n'est pas la sienne). Seul l'objet est rempli.
//
// Le message de 18h : l'interrupteur n'est allumé que si le message part vraiment, c'est-à-dire si iOS a donné son accord
// et que le joueur ne l'a pas coupé (maquette 5.7 : « jamais coché d'office sans explication »). Éteint, un toucher le
// rallume de notre côté, puis, si l'accord d'iOS n'a jamais été demandé, le demande : le joueur a fini son défi et vu sa
// révélation (D-005, condition 1), et ce toucher est le sien (CONTRAT.md, 2.13). Si iOS a refusé, la phrase de N10 dit
// comment changer d'avis dans les Réglages de l'iPhone.
//
// « Emporter mes données » : le fichier est demandé à l'ouverture de la feuille, pour que le toucher sur « Préparer le
// fichier » ouvre tout de suite la feuille de partage (WebKit refuse `navigator.share` après un échange avec le serveur,
// rapport de 2-11). Sans le partage de fichiers du web, la feuille native (`natif.partager`) prend le texte, si elle le
// peut ; sinon, un message neutre (à prouver sur l'iPhone : rapport de 2-9).

import { avis, btn1, btn2, ecran, feuille, h, label, lien, p, retour, small, t, titre } from '../composants.js';
import * as natif from '../natif.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { infosNommees, phrasesDuMessage } from './repondre.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('../../src/contrat.ts').Reglages} Reglages */
/** @typedef {import('../../src/contrat.ts').Droits} Droits */
/** @typedef {import('../../src/contrat.ts').ToutEfface} ToutEfface */
/** @typedef {import('../../src/contrat.ts').FichierDonnees} FichierDonnees */
/** @typedef {'moi' | 'reglages' | 'pseudo' | 'droits' | 'deconnexion' | 'effacer' | 'efface'} Vue2 */
/** La feuille « Emporter mes données » : ouverte ou non, le fichier quand il est prêt, un avis.
 *  @typedef {{ ouvert: boolean, fichier: FichierDonnees | null, avis: string | null }} Emporter */
/** La feuille « Signaler un problème » : ouverte ou non, un avis (l'adresse copiée). @typedef {{ ouvert: boolean, avis: string | null }} Signaler */

const { commun: C, reglages: R, repondre: REP, compte: K, web: W } = TEXTES;

const memoire = {
  /** @type {Vue2} */
  ou: 'moi',
  /** D'où l'on vient dans N14 : l'onglet Moi, l'écran d'arrêt, ou le refus d'une nouvelle carte (entree.js).
   *  @type {'reglages' | 'fin_du_test' | 'carte'} */
  depuis: 'reglages',
  /** `GET /api/reglages`. @type {Reglages | null} */
  reglages: null,
  /** @type {'a_charger' | 'en_cours' | 'charge'} */
  etatReglages: 'a_charger',
  /** `GET /api/droits` : les blancs de N6, ou `indisponible`. @type {Droits | 'indisponible' | null} */
  droits: null,
  /** « Emporter mes données ». @type {Emporter} */
  emporter: { ouvert: false, fichier: null, avis: null },
  /** « Signaler un problème ». @type {Signaler} */
  signaler: { ouvert: false, avis: null },
  nouveauPseudo: '',
  /** @type {string | null} */
  avisChamp: null,
  /** @type {string | null} */
  avis: null,
  occupe: false,
  /** Ce que `POST /api/tout-effacer` a rendu. @type {ToutEfface | null} */
  efface: null,
  /** `POST /api/tout-effacer` refusé faute de session (`non_connecte`) : l'écran de fin dit « Rien n'a été effacé. », ou
   *  qu'on ne sait pas (`incertain`). Il vit et s'oublie avec cet écran (`oublier`). */
  rienEfface: false,
  /** Un envoi de `POST /api/tout-effacer` est resté sans réponse (le réseau, ou une réponse perdue) : l'effacement a pu se
   *  faire, et un refus faute de session qui suit ne prouve plus que rien n'est effacé (revue de code de « Rien n'a été
   *  effacé », constat 1). Il vaut pour la session qui a envoyé, et s'oublie avec elle (`oublierLeCompte`). */
  sansReponse: false,
  /** Le refus est venu après un envoi resté sans réponse : l'écran de fin dit qu'on ne sait pas. */
  incertain: false,
};

/** @param {Vue2} ou */
function aller(ou) {
  memoire.ou = ou;
  memoire.avis = null;
  memoire.avisChamp = null;
}

/** Ce que d'autres écrans gardent de ce compte, à oublier avec le reste (le portrait de Moi, ecrans/moi.js).
 *  @type {(() => void)[]} */
const aOublierAussi = [];

/** Fait oublier aussi, après l'effacement ou la déconnexion, ce qu'un autre écran garde du compte (P-11).
 *  @param {() => void} f */
export function oublierAussi(f) {
  aOublierAussi.push(f);
}

/** Le nombre d'oublis : une lecture partie pour l'ancien compte ne range rien pour le suivant. */
let generation = 0;

/** Le nombre de sessions rangées (`oublierLaFinDEffacement`, `nouvelleSession`) : un effacement parti pour l'ancienne
 *  session, et revenu après la nouvelle, ne montre rien, et n'oublie pas le jeton de la nouvelle (constat 3). */
let nouvellesSessions = 0;

/** La session change, ou n'est plus un compte, ou l'effacement vient de réussir (ecrans.js, `oublierLaSession` ; revue
 *  de code de « Moi, réduit », constats 1 et 8) : ce qui vient du compte s'oublie, ici et dans les écrans inscrits par
 *  `oublierAussi` (le portrait de Moi). L'écran où l'on est ne change pas : l'écran de fin d'un effacement reste
 *  jusqu'à « Fermer ». */
export function oublierLeCompte() {
  generation += 1;
  for (const f of aOublierAussi) f();
  // Un sous-écran des Réglages (le pseudo, « Tout effacer ? »…) ne reste pas ouvert pour la session suivante ; l'écran de
  // fin d'un effacement, si (revue de code du 23 décembre 2026, constat 3).
  if (memoire.ou !== 'efface') memoire.ou = 'moi';
  memoire.reglages = null;
  memoire.etatReglages = 'a_charger';
  memoire.emporter = { ouvert: false, fichier: null, avis: null };
  memoire.nouveauPseudo = '';
  memoire.avisChamp = null;
  memoire.sansReponse = false;
}

/** L'état relu ne connaît plus de session (app.js, `actualiser`) : « C'est effacé. », laissé sans « Fermer », ne
 *  revient pas pour la personne suivante (seconde revue de code du 23 décembre 2026, constat 1). Un refus, « Rien n'a été
 *  effacé. » ou le cas incertain, reste jusqu'à « Fermer » : l'accueil sans un mot ressemblerait à « c'est fait »
 *  (revue de code de « Rien n'a été effacé », constat 2 ; avis d'UX, tout-effacer-cas-incertain.md, partie 2).
 *  Une nouvelle session rangée (`nouvelleSession`, app.js, `changerJeton` et `rangerJeton`) emporte l'écran de fin, quel
 *  qu'il soit : il ne se montre jamais à un joueur reconnecté ; et un effacement encore en route pour l'ancienne session
 *  n'y montrera rien (revue de code de « Rien n'a été effacé », constat 3). @param {{ nouvelleSession?: boolean }} [o] */
export function oublierLaFinDEffacement(o = {}) {
  if (o.nouvelleSession) {
    nouvellesSessions += 1;
    memoire.sansReponse = false;
  }
  if (memoire.ou === 'efface' && (o.nouvelleSession || !memoire.rienEfface)) oublier();
}

/** Un refus d'effacer gardé jusqu'à « Fermer », quand l'état relu mène à l'accueil (ecrans.js, `accueilOuRefus`) :
 *  son écran, ou null. @param {Vue} vue @param {Gestes} g @returns {HTMLElement | null} */
export function refusGarde(vue, g) {
  return memoire.ou === 'efface' && memoire.rienEfface ? dessinerEfface(vue, g) : null;
}

/** Tout oublier : après l'effacement ou la déconnexion, rien de l'ancien compte ne reste dans la mémoire (P-11). */
function oublier() {
  oublierLeCompte();
  memoire.ou = 'moi';
  memoire.depuis = 'reglages';
  memoire.droits = null;
  memoire.signaler = { ouvert: false, avis: null };
  memoire.avis = null;
  memoire.efface = null;
  memoire.rienEfface = false;
  memoire.incertain = false;
}

/** Le titre du nouvel écran reçoit le focus, et VoiceOver le lit en premier (app.js ne le fait qu'au changement de
 *  choix ; comme ecrans/entree.js et compte.js). */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1, section.ecran h2');
    if (e instanceof HTMLElement) e.focus();
  });
}

/** Un geste : occupé le temps de l'échange, un message neutre si rien ne revient. @param {Gestes} g @param {() => Promise<void>} f */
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

// ---------------------------------------------------------------------------------------------------------------
// Les échanges

/** `GET /api/reglages`. @param {Gestes} g */
async function chargerReglages(g) {
  const pour = generation;
  memoire.etatReglages = 'en_cours';
  const r = await g.appeler('GET /api/reglages', null);
  if (pour !== generation) return;
  memoire.etatReglages = 'charge';
  if (!r.joint) { memoire.avis = C.reseau.injoignable; memoire.etatReglages = 'a_charger'; return; }
  if (!r.reponse.ok) {
    if (r.reponse.erreur === 'non_connecte' || r.reponse.erreur === 'etape_incorrecte') { await g.actualiser(); return; }
    memoire.avis = g.messageErreur(r.reponse.erreur);
    memoire.etatReglages = 'a_charger';
    return;
  }
  memoire.reglages = r.reponse.donnees;
}

/** L'écran de l'onglet Moi où l'on est : 'moi' sur l'onglet lui-même, sinon les Réglages et ce qui en part. Lu par
 *  ecrans/moi.js, qui ne dessine le portrait que sur 'moi'. @returns {Vue2} */
export function sousEcranDeMoi() {
  return memoire.ou;
}

/** « ⚙ Réglages », en haut de Moi (ecrans/moi.js) : les Réglages (5.7), tels qu'ils étaient. @param {Gestes} g */
export function ouvrirReglages(g) {
  aller('reglages');
  g.rendre();
}

/** Ce que l'onglet Moi va chercher quand il s'ouvre, puis à chaque nouvel état. @param {Vue} _vue @param {Gestes} g */
export async function chargerMoi(_vue, g) {
  if (memoire.ou === 'efface') return;
  await chargerReglages(g);
}

/** `GET /api/droits`, qui ne demande aucune session : les blancs de N6 ; `indisponible` si l'hébergeur ne les a pas ;
 *  null si le serveur ne répond pas. Lu aussi par la feuille « Qui, durée, droits » de la carte (entree.js).
 *  @param {Gestes} g @returns {Promise<Droits | 'indisponible' | null>} */
export async function lireDroits(g) {
  const r = await g.appeler('GET /api/droits', null);
  if (!r.joint) return null;
  return r.reponse.ok ? r.reponse.donnees : 'indisponible';
}

/** `GET /api/droits`, pour N6 et « Signaler un problème ». @param {Gestes} g */
async function chargerDroits(g) {
  const pour = generation;
  const d = await lireDroits(g);
  if (pour !== generation) return;
  if (d === null) { memoire.avis = C.reseau.injoignable; return; }
  memoire.droits = d;
}

/** L'interrupteur du message de 18h. @param {Vue} vue @param {Gestes} g */
function basculerMessage(vue, g) {
  const r = memoire.reglages;
  if (r === null) return;
  const allume = messageAllume(vue, r);
  void geste(g, async () => {
    if (allume || !r.message.actif) {
      const pour = generation;
      const x = await g.appeler('POST /api/message', { actif: !allume });
      // La session a changé pendant l'échange : les Réglages d'avant ne reviennent pas dans la mémoire.
      if (pour !== generation) return;
      if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
      if (!x.reponse.ok) { memoire.avis = g.messageErreur(x.reponse.erreur); return; }
      memoire.reglages = { ...r, message: { actif: x.reponse.donnees.actif } };
    }
    // Rallumé de notre côté : si iOS n'a pas encore donné son accord, on le lui demande, après ce toucher.
    if (!allume && vue.message.accord !== 'accorde') g.recevoirMessage();
  });
}

/** Le message part-il vraiment ? Coupé de notre côté, ou sans l'accord d'iOS, non. @param {Vue} vue @param {Reglages} r */
function messageAllume(vue, r) {
  return r.message.actif && (vue.message.accord === 'accorde' || vue.message.abonne);
}

/** L'interrupteur « Compter mes gestes dans les totaux ». @param {Gestes} g */
function basculerMesures(g) {
  const r = memoire.reglages;
  if (r === null) return;
  void geste(g, async () => {
    const pour = generation;
    const x = await g.appeler('POST /api/reglages/mesures', { compter: !r.mesures.compter });
    if (pour !== generation) return;
    if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!x.reponse.ok) { memoire.avis = g.messageErreur(x.reponse.erreur); return; }
    memoire.reglages = { ...r, mesures: { compter: x.reponse.donnees.compter } };
  });
}

/** « Changer » : `POST /api/reglages/pseudo`. @param {Gestes} g */
function changerPseudo(g) {
  const nouveau = memoire.nouveauPseudo.normalize('NFC').replace(/\s+/g, ' ').trim();
  if (nouveau === '') return;
  void geste(g, async () => {
    memoire.avisChamp = null;
    const pour = generation;
    const x = await g.appeler('POST /api/reglages/pseudo', { pseudo: nouveau });
    if (pour !== generation) return;
    if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (x.reponse.ok) {
      const r = memoire.reglages;
      if (r !== null) memoire.reglages = { ...r, pseudo: x.reponse.donnees.pseudo };
      memoire.nouveauPseudo = '';
      aller('reglages');
      return;
    }
    const code = x.reponse.erreur;
    if (code === 'pseudo_pris') memoire.avisChamp = remplir(R.changerPseudo.pris, { pseudo: nouveau });
    else if (code === 'pseudo_invalide') memoire.avisChamp = t(K.pseudoInvalide);
    else if (code === 'non_connecte' || code === 'etape_incorrecte') await g.actualiser();
    else memoire.avis = g.messageErreur(code);
  });
}

/** « Me déconnecter » : la session de cet appareil part, puis le jeton du trousseau. Sur la porte web, le geste vaut
 *  pour tout le navigateur, depuis n'importe quelle page, même une page qui a perdu son jeton : le jeton rangé part,
 *  quel qu'il soit, puis l'abonnement du navigateur et la marque du garde-fou (`toutLeNavigateur` ; C6, D-109). Dans
 *  l'application, rien ne change. @param {Gestes} g */
function seDeconnecter(g) {
  void geste(g, async () => {
    const x = await g.appeler('POST /api/deconnexion', null);
    if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
    await g.oublierJeton({ toutLeNavigateur: true });
    oublier();
    await g.actualiser();
  });
}

/** « Tout effacer » (N14) : la feuille d'Apple pour un compte Apple, puis `POST /api/tout-effacer`. Fermer la feuille
 *  n'arrête rien : l'effacement se fait, sans révocation (CONTRAT.md, 2.12). Ses trois entrées (les Réglages, le refus
 *  d'une nouvelle carte, l'écran d'arrêt) passent toutes ici. @param {Gestes} g */
function toutEffacer(g) {
  const r = memoire.reglages;
  if (r === null) return;
  void geste(g, async () => {
    const pour = nouvellesSessions;
    let apple = null;
    if (r.voie === 'apple') {
      const f = await natif.autorisationApple();
      if (f.issue === 'code') apple = { codeAutorisation: f.codeAutorisation };
    }
    const x = await g.appeler('POST /api/tout-effacer', { confirmation: 'tout-effacer', apple });
    // Une nouvelle session est rangée pendant l'envoi (le joueur s'est reconnecté) : la réponse est celle de l'ancienne,
    // et rien n'en est montré ; `oublierJeton` emporterait le jeton de la nouvelle (constat 3).
    if (pour !== nouvellesSessions) return;
    if (!x.joint) { memoire.sansReponse = true; memoire.avis = C.reseau.injoignable; return; }
    if (!x.reponse.ok) {
      if (x.reponse.erreur === 'non_connecte') {
        // La session avait pris fin avant le toucher : le serveur a refusé avant tout effacement, et c'est juste. Le jeton
        // part, comme après tout refus de ce genre (sur la porte web, avec l'abonnement du navigateur et la marque du
        // garde-fou, sauf si le stockage range le jeton d'une autre session : C6, C7 ; D-109). Puis l'écran de fin le dit,
        // dans la même forme que « C'est effacé. », avec le même « Fermer » : le joueur venait de lire que tout serait
        // effacé (avis de Juridique et d'UX, docs/etape-6/rapports/tout-effacer-session-morte.md ; CONTRAT.md, 2.12).
        // Après un envoi resté sans réponse, l'effacement a pu se faire, et fermer lui-même la session : l'écran dit qu'on
        // ne sait pas (revue de code, constat 1). Lu avant `oublierJeton`, qui oublie la session et ce qu'elle a envoyé.
        const incertain = memoire.sansReponse;
        await g.oublierJeton();
        memoire.rienEfface = true;
        memoire.incertain = incertain;
        aller('efface');
        focaliserTitre();
        return;
      }
      memoire.avis = g.messageErreur(x.reponse.erreur);
      return;
    }
    memoire.efface = x.reponse.donnees;
    memoire.rienEfface = false;
    await g.oublierJeton();
    aller('efface');
    // Le titre de « C'est effacé. » reçoit la main, comme celui du refus (revue de code de « Rien n'a été effacé »,
    // constat 5).
    focaliserTitre();
  });
}

/** Le fichier de « Emporter mes données », demandé à l'ouverture de la feuille. @param {Gestes} g */
async function chargerLeFichier(g) {
  const pour = generation;
  const x = await g.appeler('GET /api/reglages/donnees', null);
  // Le fichier de l'ancien compte ne se range jamais pour le suivant.
  if (pour !== generation || !memoire.emporter.ouvert) return;
  if (!x.joint) { memoire.emporter.avis = C.reseau.injoignable; return; }
  if (!x.reponse.ok) { memoire.emporter.avis = g.messageErreur(x.reponse.erreur); return; }
  memoire.emporter.fichier = x.reponse.donnees;
}

/** « Préparer le fichier » : la feuille de partage, tout de suite, sans échange avec le serveur entre le toucher et elle.
 *  @param {Gestes} g */
function partagerLeFichier(g) {
  const f = memoire.emporter.fichier;
  if (f === null) return;
  memoire.emporter.avis = null;
  const fermer = () => { memoire.emporter = { ouvert: false, fichier: null, avis: null }; g.rendre(); };
  // La porte web : Chrome ne partage pas un fichier JSON ; le fichier s'enregistre dans le téléphone.
  if (g.web) {
    if (g.web.telecharger(f.nom, f.contenu)) fermer();
    else { memoire.emporter.avis = C.erreurs.neutre; g.rendre(); }
    return;
  }
  const repli = () => {
    void natif.partager(f.contenu).then((issue) => {
      if (issue === 'partage') fermer();
      else if (issue === 'echec') { memoire.emporter.avis = C.erreurs.neutre; g.rendre(); }
    });
  };
  /** @type {File | null} */
  let fichier = null;
  try {
    fichier = new File([f.contenu], f.nom, { type: 'application/json' });
  } catch {
    fichier = null;
  }
  const nav = /** @type {Navigator & { canShare?: (d: ShareData) => boolean }} */ (navigator);
  if (fichier !== null && typeof nav.share === 'function' && typeof nav.canShare === 'function' && nav.canShare({ files: [fichier] })) {
    nav.share({ files: [fichier] }).then(fermer, (e) => {
      if (!(e instanceof Error && e.name === 'AbortError')) repli();
    });
    return;
  }
  repli();
}

// ---------------------------------------------------------------------------------------------------------------
// Les blocs

/** Une ligne de liste : son nom et sa valeur ; touchée, elle mène ailleurs. @param {string} nom @param {string} valeur
 *  @param {(() => void) | null} geste */
function ligne(nom, valeur, geste) {
  const contenu = [h('span', null, t(nom)), h('span', null, geste ? `${valeur} ›` : valeur)];
  return geste ? h('button', { type: 'button', classe: 'listrow', geste }, contenu) : h('div', { classe: 'listrow' }, contenu);
}

/** Un interrupteur (5.7). @param {string} nom @param {boolean} allume @param {() => void} geste @param {boolean} inactif */
function interrupteur(nom, allume, geste, inactif) {
  return h('button', {
    type: 'button', classe: 'toggle', role: 'switch', 'aria-checked': allume ? 'true' : 'false', geste: inactif ? undefined : geste,
    'aria-disabled': inactif ? 'true' : null,
  }, h('span', null, t(nom)), h('i', { 'aria-hidden': 'true' }));
}

/** Un écran qui attend sa réponse. Avec la barre des onglets pour l'onglet Moi lui-même (« Moi, réduit », 23 décembre
 *  2026) : elle ne disparaît pas le temps d'une lecture. @param {string} nom @param {HTMLElement | null} [onglets] */
function attente(nom, onglets = null) {
  return ecran({ nom, onglets, corps: h('div', { 'aria-busy': 'true' }) });
}

/** Un champ de texte : son contenu vit dans la mémoire de l'écran, jamais dans le téléphone (P-11).
 *  @param {string} valeur @param {(v: string) => void} suivre @param {Record<string, string | number>} attributs */
function champ(valeur, suivre, attributs) {
  const e = h('input', { classe: 'champ', type: 'text', autocomplete: 'off', enterkeyhint: 'done', ...attributs });
  if (e instanceof HTMLInputElement) {
    e.value = valeur;
    e.addEventListener('input', () => suivre(e.value));
    e.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') e.blur(); });
  }
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// Les écrans

/** L'onglet Moi de l'étape 2 : le pseudo, et l'entrée des Réglages. @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletMoiEtape2(vue, g, onglets) {
  if (memoire.ou === 'effacer') return dessinerEffacer(vue, g);
  if (memoire.ou === 'efface') return dessinerEfface(vue, g);
  const r = memoire.reglages;
  if (r === null) {
    if (memoire.etatReglages === 'a_charger' && memoire.avis === null) void chargerReglages(g).then(() => g.rendre());
    return memoire.avis !== null ? ecran({ nom: 'moi', onglets, corps: [titre(C.onglets.moi), avis(memoire.avis)] }) : attente('moi', onglets);
  }
  if (memoire.ou === 'reglages') return dessinerReglages(vue, g, r, onglets);
  if (memoire.ou === 'pseudo') return dessinerPseudo(vue, g, r, onglets);
  if (memoire.ou === 'droits') return dessinerDroits(vue, g, onglets);
  if (memoire.ou === 'deconnexion') return dessinerDeconnexion(vue, g);
  return ecran({
    nom: 'moi', onglets,
    corps: [titre(C.onglets.moi), p(r.pseudo), ligne(R.titre, '', () => { aller('reglages'); g.rendre(); }), avis(memoire.avis)],
  });
}

/** 5.7. @param {Vue} vue @param {Gestes} g @param {Reglages} r @param {HTMLElement} onglets */
function dessinerReglages(vue, g, r, onglets) {
  const inactif = vue.occupe || memoire.occupe;
  const m = vue.message;
  // La porte web : le garde-fou de natif-web.js ; la phrase à la place de l'interrupteur (UX, porte-web-garde-fou-ux.md).
  // Après un refus, le chemin pour changer d'avis selon la fenêtre, onglet ou icône (ecrans/repondre.js).
  const blocMessage = !m.disponible ? null : [
    label(t(R.messageDe18h)),
    g.web && g.web.messageImpossible() ? p(t(W.message.impossible))
      : m.accord === 'refuse' && !m.abonne ? p(infosNommees(t(g.web ? phrasesDuMessage(g.web).refuse : REP.message.refuse)))
        : interrupteur(R.recevoirMessage, messageAllume(vue, r), () => basculerMessage(vue, g), inactif),
    m.avis !== null ? avis(infosNommees(m.avis)) : null,
  ];
  return ecran({
    nom: 'reglages', onglets,
    corps: [
      retour(R.retourMoi, () => { aller('moi'); g.rendre(); }),
      titre(R.titre),
      label(t(R.compte)),
      ligne(R.pseudo, r.pseudo, () => { memoire.nouveauPseudo = ''; aller('pseudo'); g.rendre(); }),
      ligne(R.connexion, t(R.voies[r.voie]), null),
      lien(R.deconnexion.lien, () => { aller('deconnexion'); g.rendre(); }),
      r.cercles.length > 0 ? [label(t(R.cercles)), h('div', { classe: 'listrow' }, h('span', null, r.cercles.map((c) => c.nom).join(' · ')))] : null,
      blocMessage,
      label(t(R.tesDonnees)),
      ligne(R.droits, '', () => { memoire.droits = null; aller('droits'); g.rendre(); void chargerDroits(g).then(() => g.rendre()); }),
      ligne(R.emporter.lien, '', () => {
        memoire.emporter = { ouvert: true, fichier: null, avis: null };
        g.rendre();
        void chargerLeFichier(g).then(() => g.rendre());
      }),
      interrupteur(R.mesures.interrupteur, r.mesures.compter, () => basculerMesures(g), inactif),
      small(t(r.mesures.compter ? R.mesures.allume : R.mesures.eteint)),
      r.finDuTest !== null ? small(remplir(R.duree, { date: r.finDuTest })) : null,
      label(t(R.signaler.rubrique)),
      ligne(R.signaler.lien, '', () => {
        memoire.signaler = { ouvert: true, avis: null };
        g.rendre();
        if (memoire.droits === null) void chargerDroits(g).then(() => g.rendre());
      }),
      // Le filet de la ligne « Signaler un problème » sépare déjà « Tout effacer » du reste, comme celui de « Connexion »
      // sépare « Me déconnecter » : pas de second filet.
      lien(R.toutEffacer, () => { memoire.depuis = 'reglages'; aller('effacer'); g.rendre(); }),
      small(t(R.dureeInactivite)),
      avis(memoire.avis),
    ],
    feuille: memoire.emporter.ouvert ? dessinerEmporter(vue, g) : memoire.signaler.ouvert ? dessinerSignaler(g) : null,
  });
}

/** La feuille « Emporter mes données ». @param {Vue} vue @param {Gestes} g */
function dessinerEmporter(vue, g) {
  const e = memoire.emporter;
  const fermer = () => { memoire.emporter = { ouvert: false, fichier: null, avis: null }; g.rendre(); };
  return feuille([
    titre(R.emporter.titre, 2),
    p(t(R.emporter.texte)),
    h('div', { 'aria-busy': e.fichier === null && e.avis === null ? 'true' : 'false' },
      btn1(R.emporter.bouton, () => partagerLeFichier(g), { inactif: vue.occupe || e.fichier === null, principal: false })),
    avis(e.avis),
  ], { fermer, nomFermer: C.boutons.retour, nom: R.emporter.titre });
}

/** L'adresse d'un e-mail vers le contact, avec son seul objet (sortie/juridique.md, 2.3, point 5). @param {string} contact */
export function adresseSignalement(contact) {
  return `mailto:${encodeURI(contact)}?subject=${encodeURIComponent(R.signaler.objet)}`;
}

/** La feuille « Signaler un problème » : l'adresse de contact, à copier, et un bouton qui ouvre un e-mail vers elle.
 *  Tant que `GET /api/droits` n'a pas répondu, une attente ; sans les blancs chez l'hébergeur, la phrase de N6. @param {Gestes} g */
function dessinerSignaler(g) {
  const S = R.signaler;
  const d = memoire.droits;
  const fermer = () => { memoire.signaler = { ouvert: false, avis: null }; g.rendre(); };
  const copier = (/** @type {string} */ contact) => {
    const fait = (/** @type {string} */ x) => { memoire.signaler.avis = x; g.rendre(); };
    try {
      navigator.clipboard.writeText(contact).then(() => fait(t(S.copiee)), () => fait(C.erreurs.neutre));
    } catch {
      // Pas de presse-papiers : l'adresse reste à l'écran, à recopier.
      fait(C.erreurs.neutre);
    }
  };
  /** @type {import('../composants.js').EnfantSimple[]} */
  let contenu;
  if (d === null) contenu = [h('div', { 'aria-busy': memoire.avis === null ? 'true' : 'false' }), avis(memoire.avis)];
  else if (d === 'indisponible') contenu = [p(t(R.n6.indisponible))];
  else {
    contenu = [
      p(remplir(S.adresse, { contact: d.contact })),
      h('a', { classe: 'btn1', href: adresseSignalement(d.contact) }, t(S.ecrire)),
      btn2(S.copier, () => copier(d.contact)),
      avis(memoire.signaler.avis),
    ];
  }
  return feuille([titre(S.titre, 2), p(t(S.texte)), ...contenu], { fermer, nomFermer: C.boutons.retour, nom: S.titre });
}

/** « Changer de pseudo ». @param {Vue} vue @param {Gestes} g @param {Reglages} r @param {HTMLElement} onglets */
function dessinerPseudo(vue, g, r, onglets) {
  const saisie = champ(memoire.nouveauPseudo, (v) => { memoire.nouveauPseudo = v; },
    { maxlength: 24, autocomplete: 'nickname', autocapitalize: 'words', spellcheck: 'false', placeholder: r.pseudo });
  return ecran({
    nom: 'reglages_pseudo', onglets,
    corps: [
      retour(C.boutons.retour, () => { aller('reglages'); g.rendre(); }),
      titre(R.changerPseudo.titre),
      h('label', { classe: 'field' }, t(R.changerPseudo.champ), saisie),
      small(t(R.changerPseudo.texte)),
      avis(memoire.avisChamp ?? memoire.avis),
    ],
    bas: btn1(R.changerPseudo.bouton, () => changerPseudo(g), { inactif: vue.occupe || memoire.occupe }),
  });
}

/** Le texte de N6, avec ses blancs : l'encadré « En bref », puis chaque partie. Le même dans les Réglages et dans la
 *  feuille « Qui, durée, droits » de la carte de consentement (entree.js) ; dans la feuille, dont le titre est déjà un
 *  h2, les parties sont des h3. `web` : la porte web (`g.web` présent), et elle seule, lit ses lignes de navigateur
 *  (`partiesDeN6`). @param {Droits} d @param {2 | 3} niveau @param {boolean} [web] */
export function texteDeN6(d, niveau = 2, web = false) {
  const N = R.n6;
  const blancs = { responsable: d.responsable, prenom: d.prenom, contact: d.contact };
  const partie = (/** @type {string} */ x) => (niveau === 2 ? titre(x, 2) : h('h3', { classe: 'ttl' }, t(x)));
  return [
    h('div', { classe: 'box' }, N.enBref.map((x) => p(remplir(x, blancs)))),
    ...partiesDeN6(web).flatMap((s) => [partie(s.titre), ...s.lignes.map((x) => p(remplir(x, blancs)))]),
  ];
}

/** Les parties de N6. Dans l'application : `REGLAGES.n6.sections`, telles quelles. Dans un navigateur (porte web) : les
 *  mêmes, avec les changements de `WEB.n6` (textes/web.js) : « ton iPhone » remplacé, deux lignes ajoutées.
 *  @param {boolean} web @returns {readonly { titre: string, lignes: readonly string[] }[]} */
export function partiesDeN6(web) {
  const N = R.n6;
  if (!web) return N.sections;
  const { remplacer, ajouts } = W.n6;
  return N.sections.map((s) => ({
    titre: s.titre,
    lignes: s.lignes.flatMap((x) => {
      const ligne = x.split(remplacer.de).join(remplacer.par);
      const ajout = ajouts.find((a) => a.partie === s.titre && x.startsWith(a.apres));
      return ajout ? [ligne, ajout.ligne] : [ligne];
    }),
  }));
}

/** N6 dans l'application, avec ses blancs (`GET /api/droits`). @param {Vue} _vue @param {Gestes} g @param {HTMLElement} onglets */
function dessinerDroits(_vue, g, onglets) {
  const d = memoire.droits;
  const N = R.n6;
  const haut = [retour(C.boutons.retour, () => { aller('reglages'); g.rendre(); }), titre(N.titre)];
  if (d === null) return ecran({ nom: 'droits', onglets, corps: [...haut, h('div', { 'aria-busy': memoire.avis === null ? 'true' : 'false' }), avis(memoire.avis)] });
  if (d === 'indisponible') return ecran({ nom: 'droits', onglets, corps: [...haut, p(t(N.indisponible))] });
  return ecran({ nom: 'droits', onglets, corps: [...haut, ...texteDeN6(d, 2, g.web !== undefined)] });
}

/** La confirmation de « Me déconnecter ». @param {Vue} vue @param {Gestes} g */
function dessinerDeconnexion(vue, g) {
  const inactif = vue.occupe || memoire.occupe;
  return ecran({
    nom: 'reglages_deconnexion', seul: true,
    corps: [titre(R.deconnexion.titre), p(t(g.web ? W.deconnexion : R.deconnexion.texte)), avis(memoire.avis)],
    bas: [
      btn1(R.deconnexion.confirmer, () => seDeconnecter(g), { inactif }),
      btn2(R.deconnexion.annuler, () => { aller('reglages'); g.rendre(); }, { inactif }),
    ],
  });
}

/** N14, la confirmation. @param {Vue} vue @param {Gestes} g */
function dessinerEffacer(vue, g) {
  const r = memoire.reglages;
  if (r === null) {
    if (memoire.etatReglages === 'a_charger' && memoire.avis === null) void chargerReglages(g).then(() => g.rendre());
    return memoire.avis !== null ? ecran({ nom: 'effacer', seul: true, corps: [titre(R.effacer.titre), avis(memoire.avis)] }) : attente('effacer');
  }
  const E = R.effacer;
  const inactif = vue.occupe || memoire.occupe;
  // Venu de l'écran d'arrêt ou du refus de la carte, « Annuler » y ramène : cet écran-là se dessine de nouveau.
  const annuler = () => { aller(memoire.depuis === 'reglages' ? 'reglages' : 'moi'); memoire.depuis = 'reglages'; g.rendre(); };
  return ecran({
    nom: 'effacer', seul: true,
    corps: [titre(E.titre), p(t(E.texte)), p(t(E.copies)), r.voie === 'apple' ? p(t(E.apple)) : null, avis(memoire.avis)],
    bas: [btn1(E.confirmer, () => toutEffacer(g), { inactif }), btn2(E.annuler, annuler, { inactif })],
  });
}

/** N14, après l'effacement : selon la voie et la révocation chez Apple. « Fermer » mène à N1. Refusé faute de session,
 *  le même écran dit « Rien n'a été effacé. » et comment faire (`rienEfface`) ; ou, après un envoi resté sans réponse,
 *  qu'on ne sait pas, et comment le savoir (`incertain`). @param {Vue} vue @param {Gestes} g */
function dessinerEfface(vue, g) {
  const E = R.effacer;
  const f = memoire.efface;
  const voie = f?.voie ?? null;
  const fermer = () => { oublier(); void g.actualiser(); };
  if (memoire.rienEfface) {
    const incertain = memoire.incertain;
    return ecran({
      nom: incertain ? 'efface_incertain' : 'rien_efface', seul: true,
      corps: incertain ? [titre(E.incertainTitre), p(t(E.incertainPhrase))] : [titre(E.rienEfface), p(t(E.sessionFinie))],
      bas: btn1(E.fermer, fermer, { inactif: vue.occupe }),
    });
  }
  return ecran({
    nom: 'efface', seul: true,
    corps: [
      titre(E.fait),
      voie === 'apple' ? p(t(f?.revoque ? E.appleRevoque : E.appleNonRevoque)) : null,
      voie === 'google' ? p(t(E.google)) : null,
      // La porte web : la ligne de l'icône, et seulement si elle est sur l'écran d'accueil.
      g.web ? (g.web.icone.installee() ? p(t(W.retirerIcone)) : null) : p(t(E.enDernier)),
    ],
    bas: btn1(E.fermer, fermer, { inactif: vue.occupe }),
  });
}

/** N14 depuis l'écran du refus d'une nouvelle carte (entree.js ; revue de Cohérence, écart 7) : un joueur inscrit qui
 *  refuse la carte peut toujours tout effacer, sans l'accepter. « Annuler » ramène au refus ; après l'effacement,
 *  « Fermer » mène à N1, comme depuis les Réglages. */
export function ouvrirToutEffacerDepuisLaCarte() {
  memoire.depuis = 'carte';
  aller('effacer');
}

/** Où en est N14 ouvert depuis le refus de la carte : sa confirmation, ce qui suit l'effacement, ou rien.
 *  @returns {'effacer' | 'efface' | null} */
export function toutEffacerDepuisLaCarte() {
  return memoire.depuis === 'carte' && (memoire.ou === 'effacer' || memoire.ou === 'efface') ? memoire.ou : null;
}

/** N14, dessiné par l'écran de la carte. @param {Vue} vue @param {Gestes} g */
export function dessinerToutEffacer(vue, g) {
  return memoire.ou === 'efface' ? dessinerEfface(vue, g) : dessinerEffacer(vue, g);
}

/** L'écran d'arrêt, « Elenchos s'arrête le … » (`fin_du_test`) : « Compris » le note comme vu, puis l'écran où l'on
 *  allait ; « Tout effacer dès maintenant » mène à N14. @type {Ecran} */
export const finDuTest = {
  dessiner(vue, g) {
    if (memoire.ou === 'effacer') return dessinerEffacer(vue, g);
    if (memoire.ou === 'efface') return dessinerEfface(vue, g);
    const c = vue.affichage.choix;
    const le = c.ecran === 'fin_du_test' ? c.le : '';
    const F = R.finDuTest;
    const compris = () => void geste(g, async () => {
      const x = await g.appeler('POST /api/vu', { objet: 'fin_du_test', cercle: null });
      if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
      await g.actualiser();
    });
    return ecran({
      nom: 'fin_du_test', seul: true,
      corps: [
        h('h1', { classe: 'ttl', tabindex: -1 }, remplir(F.titre, { date: le })),
        p(t(F.texte)),
        lien(F.toutEffacer, () => { memoire.depuis = 'fin_du_test'; aller('effacer'); g.rendre(); }),
        avis(memoire.avis),
      ],
      bas: btn1(F.compris, compris, { inactif: vue.occupe || memoire.occupe }),
    });
  },
};
