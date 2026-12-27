// @ts-check
// Les écrans des Réglages (CONTRAT.md, 2.12 ; partie 9, point 11). Travail 2-9 : seul auteur de ce fichier pendant
// l'étape 2. Les mots : textes/reglages.js. Les blocs : composants.js.
//
// - L'onglet Moi de l'étape 2, réduit au pseudo et à l'entrée des Réglages (plan-etape2.md, partie 1). Depuis « Moi,
//   réduit » (23 décembre 2026), ecrans/moi.js dessine le portrait et n'appelle plus cet écran que si le serveur ne sert
//   pas encore `GET /api/moi` (`introuvable`) ; il prend ici `sousEcranDeMoi`, `ouvrirReglages` et `oublierAussi` ;
// - 5.7, les Réglages, en deux écrans (D-112 ; D-115, point 3 ; mots-jeu-entier.md, partie 6.1) :
//   - « Réglages », une seule forme, la même dans tous les états, sans intitulé (UX, reglages-qui-tiennent-ux.md,
//     point 1) : le pseudo et « Changer de pseudo » ; la rangée de la connexion (« Connexion : Apple », « Me
//     déconnecter » à droite) ; la rangée des cercles, avec « Changer · Créer · Quitter » ; le message de 18h, coupé ou
//     rallumé pour tous ses appareils (D-029), et sa ligne d'accord tant que l'accord n'a jamais été demandé ; « Tes
//     données › », avec la trace de la date d'arrêt s'il y en a une ; « Signaler un problème » (sortie/juridique.md, 2.3,
//     point 5) ; « Tout effacer » (N14) ;
//   - « Tes données » : la date de l'arrêt du jeu, s'il y en a une, en première ligne ; « Qui, durée, droits » (N6) ;
//     « Emporter mes données » (P-36) ; « Compter mes gestes dans les totaux » (D-066, point 3), avec sa ligne ; la durée
//     de 12 mois sans ouverture (D-045) ;
//   - N6 d'un seul tenant, ou, le réglage `QDD_EN_PAGES` allumé (ecrans/droits-pages.js ; D-115, point 2), en pages :
//     l'ouverture (`droits`) et les parties (`droits_partie`) ;
//   « Changer » ouvre la feuille « Tes cercles » (5.6) et « Créer » mène à 5.1, sur l'onglet Le Cercle
//   (ecrans/cercles.js) ; à trois cercles, « Créer » est grisé (`GET /api/cercles`, `peutCreer`) ;
// - « Quitter un cercle » (mots-jeu-entier.md, partie 6.2 ; D-115, point 16 ; UX, reglages-qui-tiennent-ux.md, point
//   3) : avec plusieurs cercles, la feuille « Quel cercle quitter ? » ; puis la confirmation, sur un écran seul, qui dit
//   ce qui part : les tempéraments de ce cercle, lus par `POST /api/cercle/voir` avant que « Quitter » soit touchable
//   (l'écran ne cache pas une perte), et toujours la ligne des invitations. `POST /api/cercle/quitter` ; s'il reste un cercle, les Réglages avec « Tu as quitté le
//   cercle. » ; sinon, l'état relu mène à 5.1 (`nommer_cercle`, `premierCercle` faux). Les lignes des points A et C de
//   D-115, retenus par le porteur (D-121 points 2 et 3), se montrent : `QUITTER_POINT_A`, `QUITTER_POINT_C` ;
// - les Réglages hors de l'onglet Moi, sans onglets (droits-sans-cercle-ux.md ; droits-sans-cercle-juridique.md ;
//   cinq-ecarts-construits-ux.md, point 4) : la ligne « Réglages › » (`ligneReglages`) sur 5.1 du parcours (un compte
//   sans cercle n'a pas d'onglet Moi) et sur le refus d'une nouvelle carte (un compte garde ses droits sans accepter) ;
//   l'écran d'où l'on vient les dessine à sa place (`reglagesHorsOnglets`) ; « ← Retour » y ramène. Sans cercle, pas
//   de rangée des cercles ; depuis le refus, « Quitter » seul, et l'on revient toujours à ces Réglages après ;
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

import { avis, btn1, btn2, ecran, feuille, h, lien, p, retour, small, t, titre } from '../composants.js';
import * as natif from '../natif.js';
import { ouvrirCreerUnCercle, ouvrirTesCercles } from './cercles.js';
import { effacementPeutEtreFait } from './compte.js';
import { QDD_EN_PAGES, apresLeDessin, nouvelleLecture, ouverture, partie, revenirAuSommaire } from './droits-pages.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { infosEnMots, infosNommees } from './repondre.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('../../src/contrat.ts').Reglages} Reglages */
/** @typedef {import('../../src/contrat.ts').Droits} Droits */
/** @typedef {import('../../src/contrat.ts').ToutEfface} ToutEfface */
/** @typedef {import('../../src/contrat.ts').FichierDonnees} FichierDonnees */
/** @typedef {import('../../src/contrat.ts').CercleCourt} CercleCourt */
/** @typedef {import('../../src/contrat.ts').Distinction} Distinction */
/** @typedef {'moi' | 'reglages' | 'tes_donnees' | 'pseudo' | 'droits' | 'deconnexion' | 'effacer' | 'efface' | 'quitter'} Vue2 */
/** « Quitter un cercle » : la feuille du choix ouverte ou non ; le cercle à quitter ; ce que le joueur tient dans ce
 *  cercle (`POST /api/cercle/voir`, sa ligne `moi`), null tant que ce n'est pas lu ; s'il y est seul (la liste des
 *  membres, en pause compris, ne contient que lui) ; ses autres cercles, relus en même temps (`GET /api/cercles`), null
 *  tant que ce n'est pas lu : « dernier cercle » se dit d'eux, pas des Réglages chargés avant (un cercle créé ou rejoint
 *  ailleurs entre-temps ; revue de la phase 5, remarque 13).
 *  @typedef {{ choisir: boolean, cercle: CercleCourt | null, miennes: readonly Distinction[] | null, seul: boolean,
 *    autres: readonly CercleCourt[] | null }} Quitter */
/** @type {Quitter} */
const SANS_QUITTER = Object.freeze({ choisir: false, cercle: null, miennes: null, seul: false, autres: null });
/** La feuille « Emporter mes données » : ouverte ou non, le fichier quand il est prêt, un avis.
 *  @typedef {{ ouvert: boolean, fichier: FichierDonnees | null, avis: string | null }} Emporter */
/** La feuille « Signaler un problème » : ouverte ou non, un avis (l'adresse copiée, ou la panne de `GET /api/droits`).
 *  Chaque ouverture et chaque fermeture en pose un nouvel objet (`chargerDroits` y reconnaît son ouverture).
 *  @typedef {{ ouvert: boolean, avis: string | null }} Signaler */

const { commun: C, reglages: R, repondre: REP, compte: K, web: W, cercles: CE, revelation: RV } = TEXTES;

/** Les lignes de la confirmation de « Quitter » des points A et C de D-115 : faux, elles ne s'affichent pas. Le point A :
 *  un cercle dont le dernier membre part est effacé ; l'écran le dit au joueur seul dans le cercle
 *  (`REGLAGES.quitter.texteVide`, `gardeVide`, `gardeSeulVide`). Le point C : Le Mesuré et Le Tranché partent avec le
 *  dernier cercle (`dernierTemperament`, `dernierTemperaments`, à la place de la ligne du cercle). Le porteur a retenu
 *  les deux (D-121 points 2 et 3 : « Le dernier à partir en est prévenu sur l'écran de départ », « L'écran de départ le
 *  prévient ») : allumés avec la version qui met « Quitter » en ligne, en même temps que l'effacement des cercles vides
 *  du serveur (`EFFACER_LES_CERCLES_VIDES`, src/base/effacement.ts) ; le serveur efface déjà Le Mesuré et Le Tranché au
 *  départ du dernier cercle (routes/quitter.ts). */
export const QUITTER_POINT_A = true;
export const QUITTER_POINT_C = true;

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
  /** `GET /api/cercles`, lu avec les Réglages : peut-il créer un cercle (faux à trois cercles) ? null tant que le serveur
   *  ne l'a pas dit : « Créer » reste alors touchable, et 5.1 dit « Trois cercles au plus. » si le serveur refuse.
   *  @type {boolean | null} */
  peutCreer: null,
  /** `GET /api/droits` : les blancs de N6, ou `indisponible`. @type {Droits | 'indisponible' | null} */
  droits: null,
  /** « Qui, durée, droits » en pages : où en est la lecture (ecrans/droits-pages.js). */
  lecture: nouvelleLecture(),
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
  /** Un envoi de `POST /api/tout-effacer` est resté sans réponse (le réseau, ou une réponse perdue), ou revenu en erreur
   *  du serveur (compte.js, `effacementPeutEtreFait`) : l'effacement a pu se faire, et un refus faute de session qui
   *  suit ne prouve plus que rien n'est effacé (revue de code de « Rien n'a été
   *  effacé », constat 1). Il vaut pour la session qui a envoyé, et s'oublie avec elle (`oublierLeCompte`). */
  sansReponse: false,
  /** Le refus est venu après un envoi resté sans réponse, ou revenu en erreur du serveur : l'écran de fin dit qu'on ne
   *  sait pas. */
  incertain: false,
  /** « Quitter un cercle ». @type {Quitter} */
  quitter: SANS_QUITTER,
  /** Les Réglages ouverts hors de l'onglet Moi, sans onglets (droits-sans-cercle-ux.md ; cinq-ecarts-construits-ux.md,
   *  point 4) : depuis 5.1 du parcours (`nommer`), ou depuis le refus d'une nouvelle carte (`refus`) ; `finir` : ce que
   *  l'écran d'où l'on vient oublie quand la session part d'ici (la déconnexion, l'effacement). null : dans Moi.
   *  @type {{ depuis: 'nommer' | 'refus', finir: () => void } | null} */
  horsOnglets: null,
  /** La ligne des 5 secondes déjà annoncée à la lecture d'écran (`annonceDesCinqSecondes`) ; null quand elle n'est pas
   *  là. @type {string | null} */
  cinqSecondesLue: null,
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
  // Un sous-écran des Réglages (le pseudo, « Tout effacer ? », « Quitter … ? »…) ne reste pas ouvert pour la session suivante ; l'écran de
  // fin d'un effacement, si (revue de code du 23 décembre 2026, constat 3).
  if (memoire.ou !== 'efface') memoire.ou = 'moi';
  memoire.reglages = null;
  memoire.etatReglages = 'a_charger';
  memoire.peutCreer = null;
  memoire.quitter = SANS_QUITTER;
  memoire.emporter = { ouvert: false, fichier: null, avis: null };
  memoire.nouveauPseudo = '';
  memoire.avisChamp = null;
  memoire.sansReponse = false;
  memoire.cinqSecondesLue = null;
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
  memoire.lecture = nouvelleLecture();
  memoire.signaler = { ouvert: false, avis: null };
  memoire.avis = null;
  memoire.efface = null;
  memoire.rienEfface = false;
  memoire.incertain = false;
  const h0 = memoire.horsOnglets;
  memoire.horsOnglets = null;
  if (h0 !== null) h0.finir();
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

/** `GET /api/reglages`, et `GET /api/cercles` pour « Créer » (5.6 : grisé à trois cercles). @param {Gestes} g */
async function chargerReglages(g) {
  const pour = generation;
  memoire.etatReglages = 'en_cours';
  const [r, l] = await Promise.all([g.appeler('GET /api/reglages', null), g.appeler('GET /api/cercles', null)]);
  if (pour !== generation) return;
  // Sans réponse de `GET /api/cercles`, ce qu'on savait reste ; rien n'est relu en boucle.
  if (l.joint && l.reponse.ok) memoire.peutCreer = l.reponse.donnees.peutCreer;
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
  memoire.horsOnglets = null;
  aller('reglages');
  g.rendre();
}

/**
 * La ligne « Réglages › », hors de l'onglet Moi : la même que celle de Moi (`REGLAGES.titre`, 44 points), sur 5.1 du
 * parcours et sur le refus d'une nouvelle carte (droits-sans-cercle-ux.md, 1.1 ; droits-sans-cercle-juridique.md,
 * questions 1 et 4). Elle ouvre les Réglages entiers, sans onglets ; « ← Retour » ramène à l'écran d'où l'on vient, tel
 * qu'on l'a laissé (le nom tapé sur 5.1 reste). Les Réglages sont relus : sans cercle, la rangée des cercles n'y est pas,
 * et « Tout effacer ? » prend sa variante, d'après ce que rend le serveur.
 * @param {Gestes} g @param {'nommer' | 'refus'} depuis @param {() => void} [finir]
 */
export function ligneReglages(g, depuis, finir = () => {}) {
  const e = ligne(R.titre, '', () => {
    memoire.horsOnglets = { depuis, finir };
    memoire.reglages = null;
    memoire.etatReglages = 'a_charger';
    memoire.peutCreer = null;
    memoire.depuis = 'reglages';
    aller('reglages');
    g.rendre();
  });
  e.classList.add('vers-reglages');
  return e;
}

/** D'où sont ouverts les Réglages hors de l'onglet Moi, s'ils le sont : l'écran d'où l'on vient (cercles.js, entree.js)
 *  les dessine à sa place (`dessinerReglagesHorsOnglets`). @returns {'nommer' | 'refus' | null} */
export function reglagesHorsOnglets() {
  return memoire.horsOnglets !== null && memoire.ou !== 'moi' ? memoire.horsOnglets.depuis : null;
}

/** Les Réglages hors de l'onglet Moi, et ce qui en part, sans onglets. @param {Vue} vue @param {Gestes} g */
export function dessinerReglagesHorsOnglets(vue, g) {
  return ongletMoiEtape2(vue, g, null);
}

/** Le retour en haut des Réglages : « ← Moi » dans l'onglet ; hors de lui, « ← Retour », vers l'écran d'où l'on vient
 *  (droits-sans-cercle-ux.md, 1.2). @param {Gestes} g */
function retourDesReglages(g) {
  if (memoire.horsOnglets === null) return retour(R.retourMoi, () => { aller('moi'); g.rendre(); });
  return retour(C.boutons.retour, () => { memoire.horsOnglets = null; aller('moi'); g.rendre(); });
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

/** Le nombre d'ouvertures de N6 (« Qui, durée, droits », depuis « Tes données ») : une demande partie pour une ouverture
 *  ne dit pas sa panne à la suivante, qui attend encore la sienne. */
let ouverturesN6 = 0;

/** `GET /api/droits`, pour N6 (`depuis` : `droits`) et pour la feuille « Signaler un problème » (`signaler`). Sans
 *  réponse, la panne ne se dit que là où elle se lit, et seulement à l'ouverture qui l'a demandée :
 *  - N6 : dans son avis (`memoire.avis`), s'il est encore à l'écran, ouvert par le même geste ;
 *  - la feuille : dans son avis à elle (`memoire.signaler.avis`), si c'est encore la même ouverture, et qu'elle attend
 *    les blancs. Rouverte après « indisponible », elle garde sa phrase pendant qu'elle redemande (constat 3).
 *  Le joueur revenu à « Tes données » ou aux Réglages, ou qui a fermé la feuille, n'y lit pas « Elenchos ne répond
 *  pas. » sans rien qui l'explique (revue des écrans de l'intégration 3, partie 3, constat 2). La feuille et l'écran ne
 *  partagent plus d'avis : une panne lue dans la feuille ne reste pas sous les rangées des Réglages, et la feuille
 *  rouverte ne montre pas l'ancienne panne pendant que sa demande est en route (revue des écrans de l'intégration 3,
 *  partie 4, constat 1). Les blancs venus, d'une demande plus ancienne que celle qui a échoué, la panne de la feuille
 *  s'efface : elle ne reste pas sous l'adresse (relecture des corrections de la partie 4, constat B ; N6, lui, ne dessine
 *  son avis que pendant l'attente). @param {Gestes} g @param {'droits' | 'signaler'} depuis */
async function chargerDroits(g, depuis) {
  const pour = generation;
  const n6 = ouverturesN6;
  const feuille = memoire.signaler;
  const d = await lireDroits(g);
  if (pour !== generation) return;
  if (d === null) {
    if (depuis === 'droits' && memoire.ou === 'droits' && n6 === ouverturesN6) memoire.avis = C.reseau.injoignable;
    if (depuis === 'signaler' && memoire.signaler === feuille && feuille.ouvert && memoire.droits === null) feuille.avis = C.reseau.injoignable;
    return;
  }
  memoire.droits = d;
  // Seule la panne part : la phrase d'une copie (« Adresse copiée », ou son échec) reste.
  if (memoire.signaler.avis === C.reseau.injoignable) memoire.signaler.avis = null;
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
      if (effacementPeutEtreFait(x.reponse.erreur)) memoire.sansReponse = true;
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

/** « Quitter » de la rangée des cercles : avec un seul cercle, sa confirmation tout de suite ; avec plusieurs, la feuille
 *  « Quel cercle quitter ? » d'abord (mots-jeu-entier.md, partie 6.2). @param {Gestes} g @param {Reglages} r */
function ouvrirQuitter(g, r) {
  const seul = r.cercles.length === 1 ? r.cercles[0] : undefined;
  if (seul) { commencerQuitter(g, seul); return; }
  memoire.quitter = { ...SANS_QUITTER, choisir: true };
  g.rendre();
}

/** La confirmation de « Quitter {nom} ? », puis ce que le joueur tient dans ce cercle : ses tempéraments s'y lisent
 *  (`POST /api/cercle/voir`, la ligne `moi`), L'Original et Le Pont de ce cercle, Le Mesuré et Le Tranché de la personne.
 *  @param {Gestes} g @param {CercleCourt} cercle */
function commencerQuitter(g, cercle) {
  memoire.quitter = { ...SANS_QUITTER, cercle };
  aller('quitter');
  g.rendre();
  void lireCeQuiPart(g, cercle).then(() => g.rendre());
}

/** Ce qui part avec ce cercle, et les autres cercles du joueur, lus ensemble : « Quitter » attend les deux.
 *  @param {Gestes} g @param {CercleCourt} cercle */
async function lireCeQuiPart(g, cercle) {
  const pour = generation;
  const [x, l] = await Promise.all([g.appeler('POST /api/cercle/voir', { cercle: cercle.id }), g.appeler('GET /api/cercles', null)]);
  if (pour !== generation || memoire.ou !== 'quitter' || memoire.quitter.cercle?.id !== cercle.id) return;
  if (!x.joint || !l.joint) { memoire.avis = C.reseau.injoignable; return; }
  for (const r of [x.reponse, l.reponse]) {
    if (r.ok) continue;
    if (r.erreur === 'non_connecte') { await g.actualiser(); return; }
    memoire.avis = g.messageErreur(r.erreur);
    return;
  }
  if (!x.reponse.ok || !l.reponse.ok) return;
  const { membres } = x.reponse.donnees;
  const moi = membres.find((m) => m.moi);
  // Seul : la liste ne contient que lui. Les membres en pause y sont (routes/cercles.ts, `membresDuCercle`) : ils
  // comptent dans « Personne d’autre » (Juridique, reglages-qui-tiennent-juridique.md, 4).
  memoire.quitter = { ...memoire.quitter, miennes: moi ? moi.distinctions : [], seul: moi !== undefined && membres.every((m) => m.moi),
    autres: l.reponse.donnees.cercles.filter((c) => c.id !== cercle.id) };
}

/** « Quitter » de la confirmation : `POST /api/cercle/quitter`. S'il reste un cercle, les Réglages, avec « Tu as quitté
 *  {nom}. », et la liste relue ; sinon, l'état relu mène à 5.1. Sur un refus, l'état est relu (le cercle a pu partir
 *  entre-temps), et les Réglages disent le message. @param {Gestes} g @param {Reglages} r */
function quitter(g, r) {
  const { cercle, autres } = memoire.quitter;
  if (cercle === null || autres === null) return;
  void geste(g, async () => {
    const pour = generation;
    const x = await g.appeler('POST /api/cercle/quitter', { cercle: cercle.id, confirmation: 'quitter' });
    if (pour !== generation) return;
    if (!x.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!x.reponse.ok) {
      if (x.reponse.erreur === 'non_connecte') { await g.actualiser(); return; }
      aller('reglages');
      memoire.quitter = SANS_QUITTER;
      memoire.avis = g.messageErreur(x.reponse.erreur);
      await g.actualiser();
      return;
    }
    // Les cercles qui restent : ceux relus avec la confirmation, pas ceux des Réglages chargés avant.
    const reste = autres;
    memoire.quitter = SANS_QUITTER;
    // Hors de l'onglet Moi (le refus d'une nouvelle carte), on revient toujours à ces Réglages, jamais sur 5.1 ni sur
    // Le Cercle ; sans cercle, la rangée des cercles disparaît (UX, cinq-ecarts-construits-ux.md, point 4, condition 2).
    if (reste.length === 0 && memoire.horsOnglets === null) {
      // Plus aucun cercle : l'état relu donne 5.1 (`nommer_cercle`). Moi repart de son premier écran le jour où un
      // cercle revient.
      aller('moi');
      memoire.reglages = null;
      memoire.etatReglages = 'a_charger';
      await g.actualiser();
      return;
    }
    // La liste se met à jour tout de suite ; l'état relu relit les Réglages (`chargerMoi`), et « Créer » avec eux.
    memoire.reglages = { ...r, cercles: reste };
    memoire.peutCreer = null;
    aller('reglages');
    memoire.avis = t(R.quitter.fait);
    await g.actualiser();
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

/** Un interrupteur (5.7). `o.ligne` : une deuxième ligne, en petit, sous son nom, dans la même rangée ; VoiceOver la lit
 *  comme sa description, après son état (UX, reglages-qui-tiennent-ux.md, point 2). `o.id` : celui de la rangée, dont
 *  le nom et la ligne tirent les leurs.
 *  @param {string} nom @param {boolean} allume @param {() => void} geste @param {boolean} inactif
 *  @param {{ ligne: string, id: string } | null} [o] */
function interrupteur(nom, allume, geste, inactif, o = null) {
  const attributs = {
    type: 'button', classe: 'toggle', role: 'switch', 'aria-checked': allume ? 'true' : 'false', geste: inactif ? undefined : geste,
    'aria-disabled': inactif ? 'true' : null,
  };
  if (o === null) return h('button', attributs, h('span', null, t(nom)), h('i', { 'aria-hidden': 'true' }));
  const idNom = `${o.id}-nom`;
  const idLigne = `${o.id}-ligne`;
  return h('button', { ...attributs, classe: 'toggle a-deux-lignes', 'aria-labelledby': idNom, 'aria-describedby': idLigne },
    h('span', { classe: 'toggle-textes' }, h('span', { id: idNom }, t(nom)), h('span', { classe: 'small', id: idLigne }, infosNommees(t(o.ligne)))),
    h('i', { 'aria-hidden': 'true' }));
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

/** L'onglet Moi de l'étape 2 : le pseudo, et l'entrée des Réglages. @param {Vue} vue @param {Gestes} g @param {HTMLElement | null} onglets */
export function ongletMoiEtape2(vue, g, onglets) {
  if (memoire.ou === 'effacer') return dessinerEffacer(vue, g);
  if (memoire.ou === 'efface') return dessinerEfface(vue, g);
  const r = memoire.reglages;
  if (memoire.ou === 'quitter' && r !== null) return dessinerQuitter(vue, g, r);
  if (r === null) {
    if (memoire.etatReglages === 'a_charger' && memoire.avis === null) void chargerReglages(g).then(() => g.rendre());
    // Hors de l'onglet Moi : le titre des Réglages et leur retour, le temps de la lecture ou de son échec.
    if (memoire.horsOnglets !== null) {
      return ecran({ nom: 'reglages', corps: [retourDesReglages(g), titre(R.titre), memoire.avis !== null ? avis(memoire.avis) : h('div', { 'aria-busy': 'true' })] });
    }
    return memoire.avis !== null ? ecran({ nom: 'moi', onglets, corps: [titre(C.onglets.moi), avis(memoire.avis)] }) : attente('moi', onglets);
  }
  if (memoire.ou === 'reglages') return dessinerReglages(vue, g, r, onglets);
  if (memoire.ou === 'tes_donnees') return dessinerTesDonnees(vue, g, r, onglets);
  if (memoire.ou === 'pseudo') return dessinerPseudo(vue, g, r, onglets);
  if (memoire.ou === 'droits') return dessinerDroits(vue, g, onglets);
  if (memoire.ou === 'deconnexion') return dessinerDeconnexion(vue, g);
  return ecran({
    nom: 'moi', onglets,
    corps: [titre(C.onglets.moi), p(r.pseudo), ligne(R.titre, '', () => { memoire.horsOnglets = null; aller('reglages'); g.rendre(); }), avis(memoire.avis)],
  });
}

/** La rangée des cercles (mots-jeu-entier.md, partie 6.1) : leurs noms, séparés par « · », et « Changer · Créer ·
 *  Quitter ». VoiceOver lit « Tes cercles : Famille, Amis » (le titre de 5.6, `CERCLES.mesCercles.titre` ; UX,
 *  cinq-ecarts-construits-ux.md, point 4), puis « Changer de cercle », « Créer un cercle », « Quitter un cercle » ; les
 *  « · » ne sont pas lus. À trois cercles, « Créer » est grisé, sans ligne en dessous, et VoiceOver lit « Créer un
 *  cercle. Trois cercles au plus. » (`lu.creer`, puis `CERCLES.mesCercles.troisAuPlus` : aucun mot neuf). Hors de
 *  l'onglet Moi, « Quitter » seul : « Changer » et « Créer » mèneraient au jeu, sans onglets ni accord (même point 4) ;
 *  cachés, pas grisés. @param {Gestes} g @param {Reglages} r */
function rangeeDesCercles(g, r) {
  const L = R.cerclesLiens;
  const point = () => h('span', { 'aria-hidden': 'true' }, ' · ');
  const creer = memoire.peutCreer !== false;
  const noms = h('span', { classe: 'noms-cercles' },
    h('span', { 'aria-hidden': 'true' }, r.cercles.map((c) => c.nom).join(' · ')),
    h('span', { classe: 'lu-seul' }, `${t(`${CE.mesCercles.titre} :`)} ${r.cercles.map((c) => c.nom).join(', ')}`));
  if (memoire.horsOnglets !== null) {
    return h('div', { classe: 'listrow rangee-cercles' }, noms,
      h('span', { classe: 'liens-cercles' },
        h('button', { type: 'button', classe: 'link', 'aria-label': t(L.lu.quitter), geste: () => ouvrirQuitter(g, r) }, t(L.quitter))));
  }
  return h('div', { classe: 'listrow rangee-cercles' },
    noms,
    h('span', { classe: 'liens-cercles' },
      h('button', { type: 'button', classe: 'link', 'aria-label': t(L.lu.changer), geste: () => ouvrirTesCercles(g) }, t(L.changer)),
      point(),
      h('button', {
        type: 'button', classe: 'link etroit', 'aria-disabled': creer ? null : 'true',
        'aria-label': creer ? t(L.lu.creer) : `${t(L.lu.creer)}. ${t(CE.mesCercles.troisAuPlus)}`,
        geste: creer ? () => ouvrirCreerUnCercle(g) : undefined,
      }, t(L.creer)),
      point(),
      h('button', { type: 'button', classe: 'link', 'aria-label': t(L.lu.quitter), geste: () => ouvrirQuitter(g, r) }, t(L.quitter))));
}

/** La ligne des 5 secondes, si c'est elle que porte l'avis du message (app.js, `recevoirDansLeNavigateur`) :
 *  `rienAffiche`, ou `rienAfficheIcone` une fois les mots de l'intégration 1 là, typographiée ou non ; null sinon.
 *  @param {Gestes} g @param {string | null} s @returns {string | null} */
function ligneDesCinqSecondes(g, s) {
  if (!g.web || s === null) return null;
  const mots = /** @type {Readonly<Record<string, unknown>>} */ (W.message);
  for (const k of ['rienAffiche', 'rienAfficheIcone']) {
    const x = mots[k];
    if (typeof x === 'string' && (s === x || s === t(x))) return s;
  }
  return null;
}

/** L'annonce de la ligne des 5 secondes, une fois, quand elle vient, sans prendre la main (UX,
 *  reglages-derniers-pixels-ux.md, point 3) : une ligne d'avis hors de la vue, au premier dessin qui la porte ; aux
 *  dessins suivants, rien (chaque dessin remplace l'écran : la ligne, reposée, serait relue). Elle reste ensuite la
 *  description de l'interrupteur. Partie, elle sera de nouveau annoncée si elle revient. Le signe ⓘ y est dit en mots
 *  (`infosEnMots`). @param {string | null} cinq */
function annonceDesCinqSecondes(cinq) {
  if (cinq === null) { memoire.cinqSecondesLue = null; return null; }
  if (memoire.cinqSecondesLue === cinq) return null;
  memoire.cinqSecondesLue = cinq;
  return h('p', { classe: 'lu-seul', role: 'status' }, infosEnMots(t(cinq)));
}

/** Le refus du message de 18h, dans les Réglages d'un navigateur : dans un onglet, par l'icône à gauche de l'adresse ;
 *  dans la fenêtre de l'icône, qui n'en a pas, par l'icône Elenchos de l'écran d'accueil. `depuisLIcone`, jamais
 *  `icone.installee()`, vraie aussi dans un onglet une fois l'icône posée. Derrière sa garde : pendant le chevauchement
 *  d'une mise en ligne, une page peut prendre ces écrans avec le `natif-web.js` d'avant, qui ne l'exporte pas ; elle
 *  retombe sur la phrase de l'onglet (la même garde que `phrasesDuMessage`, ecrans/repondre.js). Le signe ⓘ y prend
 *  son nom pour la lecture d'écran par `infosNommees` (ecrans/repondre.js), seule depuis l'intégration 3. @param {import('./type.js').PorteWeb} web */
function refusDuNavigateur(web) {
  return typeof web.depuisLIcone === 'function' && web.depuisLIcone() ? W.reglages.messageRefuseIcone : W.reglages.messageRefuse;
}

/** 5.7, la page principale (D-115, point 3) : « Tout effacer », « Pseudo » et « Signaler un problème » y restent
 *  toujours (Juridique). @param {Vue} vue @param {Gestes} g @param {Reglages} r @param {HTMLElement | null} onglets */
function dessinerReglages(vue, g, r, onglets) {
  const inactif = vue.occupe || memoire.occupe;
  const m = vue.message;
  // Le message de 18h, sans intitulé (D-115, point 3), en phrases courtes, propres aux Réglages (UX,
  // reglages-qui-tiennent-ux.md, points 1 et 2 ; N10 garde les siennes dans Aujourd'hui) :
  // - la porte web : le garde-fou de natif-web.js, en petit, à la place de l'interrupteur ;
  // - refusé : en petit, sans geste, à la place de l'interrupteur. Dans un navigateur, la forme courte, selon la fenêtre :
  //   dans un onglet, par l'icône à gauche de l'adresse ; dans celle de l'icône, par l'icône Elenchos, ⓘ nommé pour la
  //   lecture d'écran (`refusDuNavigateur` ; UX, reglages-derniers-pixels-ux.md, point 1) ;
  // - jamais demandé : l'interrupteur, avec la ligne qui prévient de la demande d'accord, dans sa rangée ;
  // - la ligne des 5 secondes (Chrome n'a rien montré : app.js, `recevoirDansLeNavigateur`) : la deuxième ligne de la
  //   rangée, à la place de la ligne d'accord, mot pour mot (UX, reglages-derniers-pixels-ux.md, point 3 ; les Réglages
  //   seuls, Aujourd'hui garde la sienne). La demande est faite : « va te demander » se contredirait avec elle. Annoncée
  //   une fois, sans prendre la main, puis description de l'interrupteur (`annonceDesCinqSecondes`). Elle part sur une
  //   réponse de Chrome (app.js), « à demander » comprise : la ligne d'accord revient alors ;
  // - la nouvelle carte refusée : l'interrupteur reste tel qu'il l'a mis, allumé et actif ; allumé, sa deuxième ligne dit
  //   que le message ne part pas tant que la carte attend (UX, reglages-carte-refusee-ux.md, reglages-aucun-message-ux.md).
  //   Elle se lit sur `Reglages.carteRefusee` (CONTRAT.md, 2.12, du lot 7 serveur) : la marque posée par l'écran de la
  //   carte (ecrans/entree.js, `marquerLaCarte`) et l'accord pas à jour, la règle même qui retient les messages ; jamais
  //   sur l'état seul, qui ne dit pas si la marque est posée (revue des phases 3 et 4, constat 2). Absent (le contrat de
  //   cette branche, un serveur plus ancien), il se lit faux. Les Réglages se relisent à chaque ouverture de Moi et à
  //   chaque nouvel état (`chargerMoi`) : l'accord donné, la ligne part (CONTRAT.md, 2.12 : « il relit les Réglages
  //   après l'accord »). Éteint, elle part ; rallumé, elle revient. La ligne
  //   d'accord ne se montre qu'interrupteur éteint, celle-ci qu'allumé : jamais les deux.
  const allume = messageAllume(vue, r);
  const impossible = g.web ? g.web.messageImpossible() : false;
  const refuse = m.accord === 'refuse' && !m.abonne;
  const cinq = !impossible && !refuse ? ligneDesCinqSecondes(g, m.avis) : null;
  const ligneCinq = cinq === null ? null : { ligne: cinq, id: 'message-18h' };
  const ligneAccord = m.accord === 'a_demander' && !m.abonne ? { ligne: g.web ? W.reglages.messageAccord : R.messageAccord, id: 'message-18h' } : null;
  const carteRefusee = /** @type {Reglages & { readonly carteRefusee?: boolean }} */ (r).carteRefusee === true;
  const ligneCarte = carteRefusee && allume ? { ligne: R.messageCarte, id: 'message-18h' } : null;
  // L'interrupteur, ou la phrase qui le remplace : une rangée (`rangee-phrase`, style.css) ; la ligne d'avis du message
  // et l'annonce des 5 secondes, hors du bloc des rangées.
  const phrase = (/** @type {import('../composants.js').Enfant} */ x) => h('div', { classe: 'small rangee-phrase' }, x);
  const rangeeMessage = !m.disponible ? null
    : impossible ? phrase(t(W.reglages.messageImpossible))
      : refuse ? phrase(g.web ? infosNommees(t(refusDuNavigateur(g.web))) : t(R.messageRefuse))
        : interrupteur(R.recevoirMessage, allume, () => basculerMessage(vue, g), inactif, ligneCinq ?? ligneAccord ?? ligneCarte);
  return ecran({
    nom: 'reglages', onglets,
    corps: [
      retourDesReglages(g),
      titre(R.titre),
      // Les sept rangées, en un bloc sans écart, séparées par leur seul filet (Direction artistique,
      // reglages-rangees-ecrans-seuls-da.md, question 1 ; style.css, `.rangees`). Une seule forme, dans tous les états :
      // ni « Compte » ni « Cercles » (UX, reglages-qui-tiennent-ux.md, point 1). Rien d'autre n'y entre.
      h('div', { classe: 'rangees' },
        ligne(R.pseudo, r.pseudo, () => { memoire.nouveauPseudo = ''; aller('pseudo'); g.rendre(); }),
        rangeeDeLaConnexion(g, r),
        r.cercles.length > 0 ? rangeeDesCercles(g, r) : null,
        rangeeMessage,
        ligneTesDonnees(g, r),
        ligne(R.signaler.lien, '', () => {
          memoire.signaler = { ouvert: true, avis: null };
          g.rendre();
          // Pas encore lus, ou « indisponible » (429 et 500 compris, `lireDroits`) : la feuille redemande à chaque
          // ouverture, comme celle de la carte (entree.js, `ouvrirDroits`), pour que « Réessaie dans un moment » marche
          // (revue des écrans de l'intégration 3, partie 3, constat 3).
          if (memoire.droits === null || memoire.droits === 'indisponible') void chargerDroits(g, 'signaler').then(() => g.rendre());
        }),
        // Le filet de la ligne « Signaler un problème » sépare déjà « Tout effacer » du reste, comme celui de « Connexion »
        // sépare « Me déconnecter » : ni écart ni second filet.
        lien(R.toutEffacer, () => { memoire.depuis = 'reglages'; aller('effacer'); g.rendre(); })),
      m.disponible && m.avis !== null && cinq === null ? avis(infosNommees(m.avis)) : null,
      m.disponible ? annonceDesCinqSecondes(cinq) : null,
      avis(memoire.avis),
    ],
    feuille: memoire.signaler.ouvert ? dessinerSignaler(g) : memoire.quitter.choisir ? dessinerChoixQuitter(g, r) : null,
  });
}

/** La rangée de la connexion (UX, reglages-qui-tiennent-ux.md, point 1) : « Connexion : Apple » à gauche, « Me
 *  déconnecter » à droite, construite comme la rangée des cercles : pas de marge en hauteur, le lien lui donne ses 44
 *  px. @param {Gestes} g @param {Reglages} r */
function rangeeDeLaConnexion(g, r) {
  return h('div', { classe: 'listrow rangee-connexion' },
    h('span', { classe: 'voie' }, remplir(R.connexionVoie, { voie: t(R.voies[r.voie]) })),
    h('span', { classe: 'liens-cercles' }, lien(R.deconnexion.lien, () => { aller('deconnexion'); g.rendre(); })));
}

/** « Tes données › », et, si la date d'arrêt est montrée, sa trace en valeur : « Jusqu’au 30 septembre », le jour et le
 *  mois seuls (la date entière est la première ligne de la sous-page). VoiceOver lit « Tes données, jusqu’au 30
 *  septembre » (Juridique, reglages-qui-tiennent-juridique.md, 1). « Tes données » n'est jamais raccourci.
 *  @param {Gestes} g @param {Reglages} r */
function ligneTesDonnees(g, r) {
  const ouvrir = () => { aller('tes_donnees'); g.rendre(); };
  if (r.finDuTest === null) return ligne(R.tesDonnees, '', ouvrir);
  // « 31 mars 2027 » (`Reglages.finDuTest`, écrit par le serveur) : sans l'année.
  const jusquAu = remplir(R.donneesJusquAu, { date: r.finDuTest.replace(/[\s\u00a0\u202f]\d{4}$/, '') });
  const lu = `${t(R.tesDonnees)}, ${jusquAu.charAt(0).toLowerCase()}${jusquAu.slice(1)}`;
  return h('button', { type: 'button', classe: 'listrow', 'aria-label': lu, geste: ouvrir },
    h('span', null, t(R.tesDonnees)), h('span', { classe: 'jusqu-au' }, `${jusquAu} ›`));
}

/** La feuille « Quel cercle quitter ? » (mots-jeu-entier.md, partie 6.2) : les cercles en choix, comme 5.6.
 *  @param {Gestes} g @param {Reglages} r */
function dessinerChoixQuitter(g, r) {
  const fermer = () => { memoire.quitter = SANS_QUITTER; g.rendre(); };
  return feuille([
    titre(R.quitter.choisir, 2),
    h('div', { classe: 'opts', role: 'group', 'aria-label': t(R.quitter.choisir) },
      r.cercles.map((c) => h('button', { type: 'button', classe: 'opt', geste: () => commencerQuitter(g, c) }, c.nom))),
  ], { fermer, nomFermer: C.boutons.fermer, nom: R.quitter.choisir });
}

/** « L’Original et Le Pont » : les noms, dans l'ordre de la règle 13, joints comme `enUneListe` (« et » de
 *  `REVELATION.avis.lu.et`). @param {readonly string[]} noms */
function enUneListe(noms) {
  if (noms.length <= 1) return noms[0] ?? '';
  return remplir(RV.avis.lu.et, { premieres: noms.slice(0, -1).join(', '), derniere: noms[noms.length - 1] ?? '' });
}

/** Une ligne de tempéraments, au singulier ou au pluriel, ou rien s'il n'en tient aucun.
 *  @param {readonly Distinction[]} miennes @param {readonly ('original' | 'pont' | 'mesure' | 'tranche')[]} lesquels
 *  @param {string} un @param {string} plusieurs */
function ligneTemperaments(miennes, lesquels, un, plusieurs) {
  const noms = lesquels.filter((x) => miennes.includes(x)).map((x) => t(C.temperaments[x]));
  if (noms.length === 0) return null;
  return noms.length === 1 ? p(remplir(un, { temperament: noms[0] ?? '' })) : p(remplir(plusieurs, { temperaments: enUneListe(noms) }));
}

/** La confirmation de « Quitter » (mots-jeu-entier.md, partie 6.2 ; D-115, point 16), sur un écran seul, comme « Tout
 *  effacer ? ». Tant que ce qui part n'est pas lu, une attente : « Quitter » n'est jamais touchable avant que l'écran
 *  dise tout. Si la lecture échoue, le message, et « Quitter » reste inactif ; « Annuler » ramène aux Réglages.
 *  @param {Vue} vue @param {Gestes} g @param {Reglages} r */
function dessinerQuitter(vue, g, r) {
  const Q = R.quitter;
  const { cercle, miennes, autres } = memoire.quitter;
  const inactif = vue.occupe || memoire.occupe;
  const annuler = () => { memoire.quitter = SANS_QUITTER; aller('reglages'); g.rendre(); };
  const bas = [
    btn1(Q.confirmer, () => quitter(g, r), { inactif: inactif || miennes === null || autres === null }),
    btn2(Q.annuler, annuler, { inactif }),
  ];
  if (cercle === null) return ecran({ nom: 'quitter', seul: true, corps: [avis(memoire.avis)], bas });
  // Le nom du cercle n'est jamais retouché par la typographie : `remplir`, sans `titre`, qui la repasserait.
  const haut = h('h1', { classe: 'ttl', tabindex: -1 }, remplir(Q.titre, { nom: cercle.nom }));
  if (miennes === null || autres === null) {
    return ecran({ nom: 'quitter', seul: true, corps: [haut, h('div', { 'aria-busy': memoire.avis === null ? 'true' : 'false' }), avis(memoire.avis)], bas });
  }
  const dernierCercle = autres.length === 0;
  // Le point A, au joueur seul dans le cercle : le cercle est effacé, et il ne reste rien où revenir.
  const vide = QUITTER_POINT_A && memoire.quitter.seul;
  // Le point C, au départ du dernier cercle, s'il tient Le Mesuré ou Le Tranché : une seule ligne, avec tous ses
  // tempéraments, dans l'ordre de la règle 13, à la place de la ligne du cercle, jamais en plus.
  const tousPartent = QUITTER_POINT_C && dernierCercle && (miennes.includes('mesure') || miennes.includes('tranche'));
  return ecran({
    nom: 'quitter', seul: true,
    corps: [
      haut,
      p(t(vide ? Q.texteVide : Q.texte)),
      tousPartent ? ligneTemperaments(miennes, ['original', 'pont', 'mesure', 'tranche'], Q.dernierTemperament, Q.dernierTemperaments)
        : ligneTemperaments(miennes, ['original', 'pont'], Q.temperament, Q.temperaments),
      p(t(Q.invitations)),
      p(t(dernierCercle ? (vide ? Q.gardeSeulVide : Q.gardeSeul) : (vide ? Q.gardeVide : Q.garde))),
      avis(memoire.avis),
    ],
    bas,
  });
}

/** 5.7, la sous-page « Tes données » (D-115, point 3), retour « Réglages » : la bascule des gestes garde sa ligne juste
 *  dessous, sur le même écran ; l'éteindre est un seul toucher, sans confirmation (Juridique, partie 6.1).
 *  @param {Vue} vue @param {Gestes} g @param {Reglages} r @param {HTMLElement | null} onglets */
function dessinerTesDonnees(vue, g, r, onglets) {
  const inactif = vue.occupe || memoire.occupe;
  return ecran({
    nom: 'tes_donnees', onglets,
    corps: [
      retour(R.titre, () => { aller('reglages'); g.rendre(); }),
      titre(R.tesDonnees),
      // La date d'arrêt, s'il y en a une, en première ligne : à côté de « Emporter mes données », là où le joueur agit
      // (UX, reglages-qui-tiennent-ux.md, point 1 ; Juridique, reglages-qui-tiennent-juridique.md, 1).
      r.finDuTest !== null ? small(remplir(R.duree, { date: r.finDuTest })) : null,
      ligne(R.droits, '', () => {
        memoire.droits = null;
        memoire.lecture = nouvelleLecture();
        ouverturesN6 += 1;
        aller('droits');
        g.rendre();
        void chargerDroits(g, 'droits').then(() => g.rendre());
      }),
      ligne(R.emporter.lien, '', () => {
        memoire.emporter = { ouvert: true, fichier: null, avis: null };
        g.rendre();
        void chargerLeFichier(g).then(() => g.rendre());
      }),
      interrupteur(R.mesures.interrupteur, r.mesures.compter, () => basculerMesures(g), inactif),
      small(t(r.mesures.compter ? R.mesures.allume : R.mesures.eteint)),
      small(t(R.dureeInactivite)),
      avis(memoire.avis),
    ],
    feuille: memoire.emporter.ouvert ? dessinerEmporter(vue, g) : null,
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
  // Les blancs attendus : l'attente, ou la panne de cette ouverture (`chargerDroits`), jamais celle de l'écran derrière.
  if (d === null) contenu = [h('div', { 'aria-busy': memoire.signaler.avis === null ? 'true' : 'false' }), avis(memoire.signaler.avis)];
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

/** « Changer de pseudo ». @param {Vue} vue @param {Gestes} g @param {Reglages} r @param {HTMLElement | null} onglets */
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
 *  mêmes, avec les changements de `WEB.n6` (textes/web.js) : trois lignes retirées (le Mac, l'App Store, le relecteur
 *  d'Apple), « ton iPhone » remplacé, deux lignes ajoutées.
 *  @param {boolean} web @returns {readonly { titre: string, lignes: readonly string[] }[]} */
export function partiesDeN6(web) {
  const N = R.n6;
  if (!web) return N.sections;
  const { retirer, remplacer, ajouts } = W.n6;
  return N.sections.map((s) => ({
    titre: s.titre,
    lignes: s.lignes.flatMap((x) => {
      if (retirer.some((r) => r.partie === s.titre && x.startsWith(r.debut))) return [];
      const ligne = x.split(remplacer.de).join(remplacer.par);
      const ajout = ajouts.find((a) => a.partie === s.titre && x.startsWith(a.apres));
      return ajout ? [ligne, ajout.ligne] : [ligne];
    }),
  }));
}

/** N6 dans l'application, avec ses blancs (`GET /api/droits`). En pages (`QDD_EN_PAGES`, D-115 point 2) : l'ouverture,
 *  « ← Tes données », puis les parties, « ← Qui, durée, droits » ; sinon d'un seul tenant, « ← Retour ».
 *  @param {Vue} _vue @param {Gestes} g @param {HTMLElement | null} onglets */
function dessinerDroits(_vue, g, onglets) {
  const d = memoire.droits;
  const N = R.n6;
  if (QDD_EN_PAGES) return dessinerDroitsEnPages(g, onglets);
  const haut = [retour(C.boutons.retour, () => { aller('tes_donnees'); g.rendre(); }), titre(N.titre)];
  if (d === null) return ecran({ nom: 'droits', onglets, corps: [...haut, h('div', { 'aria-busy': memoire.avis === null ? 'true' : 'false' }), avis(memoire.avis)] });
  if (d === 'indisponible') return ecran({ nom: 'droits', onglets, corps: [...haut, p(t(N.indisponible))] });
  return ecran({ nom: 'droits', onglets, corps: [...haut, ...texteDeN6(d, 2, g.web !== undefined)] });
}

/** « Qui, durée, droits » en pages (ecrans/droits-pages.js) : l'ouverture (`droits`) ou une partie (`droits_partie`).
 *  @param {Gestes} g @param {HTMLElement | null} onglets */
function dessinerDroitsEnPages(g, onglets) {
  const d = memoire.droits;
  const N = R.n6;
  const l = memoire.lecture;
  const rendre = () => g.rendre();
  const versTesDonnees = retour(R.tesDonnees, () => { aller('tes_donnees'); g.rendre(); });
  if (d === null) return ecran({ nom: 'droits', onglets, corps: [versTesDonnees, titre(N.titre), h('div', { 'aria-busy': memoire.avis === null ? 'true' : 'false' }), avis(memoire.avis)] });
  if (d === 'indisponible') return ecran({ nom: 'droits', onglets, corps: [versTesDonnees, titre(N.titre), p(t(N.indisponible))] });
  const web = g.web !== undefined;
  if (l.partie === null) {
    apresLeDessin(l, rendre, 'section.ecran[data-ecran="droits"] > .corps');
    return ecran({ nom: 'droits', onglets, corps: [versTesDonnees, titre(N.titre), ...ouverture(l, d, web, rendre)] });
  }
  const x = partie(l, d, web, 1, rendre);
  apresLeDessin(l, rendre, 'section.ecran[data-ecran="droits_partie"] > .corps');
  return ecran({
    nom: 'droits_partie', onglets,
    corps: [retour(N.titre, () => { revenirAuSommaire(l); g.rendre(); }), ...x.haut],
    bas: x.gestes,
  });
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
    // Sans cercle, d'après ce que rend le serveur et non l'écran d'où l'on vient : la phrase sans le visage ni les titres
    // « dans tes cercles » (droits-sans-cercle-ux.md, 1.2 ; Juridique, question 3).
    corps: [titre(E.titre), p(t(r.cercles.length === 0 ? E.texteSansCercle : E.texte)), p(t(E.copies)), r.voie === 'apple' ? p(t(E.apple)) : null, avis(memoire.avis)],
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
