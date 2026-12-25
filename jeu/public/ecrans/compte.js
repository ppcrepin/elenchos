// @ts-check
// Les écrans du compte (CONTRAT.md, 2.5) : 1.8 (N7, avec « Pourquoi Elenchos ? »), la voie e-mail et 1.9, N15 (second
// moment), « Effacer mes réponses », « Retrouver ton compte » (depuis N1 et N13), Rejoindre (règle 15), et la ligne
// d'Aujourd'hui « Défi de {pseudo} à finir › » avec le défi qu'elle rouvre. Travail 2-3 : seul auteur de ce fichier
// pendant l'étape 2. Les mots : textes/compte.js. Les blocs : composants.js.
//
// Où ces écrans se placent (aucun n'est un `Choix` de ecran.js : ce sont des suites d'écrans existants) :
// - 1.8, N15 et 1.9 suivent le bilan d'un joueur provisoire (`fin_entree`, ecrans/entree.js : l'étape « suite ») ;
//   Rejoindre suit le bilan d'un joueur inscrit, au même endroit ;
// - « Retrouver ton compte » prend la place de N1 (`accueil`, ecrans/socle.js) quand le joueur a touché « Me connecter »
//   (N1, N13, 5.14). N1 garde son seul bouton « Se connecter avec Apple » tant qu'Apple est la seule voie (c'est ce que
//   voit le relecteur d'Apple, plan-etape2.md, 2-3) ; avec Google ou l'e-mail, il montre « Me connecter » (lecture
//   proposée : un compte Google doit pouvoir se retrouver depuis un iPhone neuf) ;
// - la ligne du défi se pose en tête d'Aujourd'hui (ecrans/aujourdhui.js) ; touchée, le défi d'un joueur inscrit s'y
//   ouvre à la place de l'onglet (ecrans/entree.js, `defiInscrit`), jusqu'à Rejoindre.
//
// La connexion, de bout en bout, avec le vérificateur dans la seule mémoire de ce module, le temps de l'échange (P-11) :
// - Apple : `POST /api/connexion/debut`, la feuille d'Apple, `POST /api/connexion/apple` ;
// - Google : `POST /api/connexion/debut`, la feuille du système, PRIVÉE (mots-etape2.md, partie 8 : pas d'alerte
//   d'iOS, rien ne reste dans Safari), qui rend le code de retour, puis `POST /api/connexion/echanger` ;
// - l'e-mail : `POST /api/compte/email`, puis le code, `POST /api/compte/code`, avec l'adresse gardée le temps de
//   l'écran. Le bouton n'apparaît que si `voies.email` est vrai : avec le domaine seulement (étape 4).
// En création, le pseudo part d'abord (`POST /api/compte/pseudo`) : un pseudo pris dans le cercle se dit sous le champ,
// avant toute feuille. Un compte retrouvé depuis un défi (la fusion, CONTRAT.md, 2.5) mène tout droit à Rejoindre.
//
// La porte web (D-094 ; docs/etape-6/android-construction.md, C5, C6, C11), quand `g.web` est là, et seulement alors :
// - Google n'est pas une feuille, mais la page entière qui part chez Google et revient à /jouer/connexion#code=… : la
//   page redémarre, et ce module a tout oublié. Le vérificateur, le but et l'écran d'où le joueur est parti attendent
//   donc dans le stockage de la session du navigateur, 10 minutes au plus, effacés à la lecture (`g.web.garderPourGoogle`,
//   puis `preparerLeRetourDeGoogle` et `finirLeRetourDeGoogle`, appelés par app.js au démarrage) ;
// - Apple n'est pas offert (`voies.apple` faux) : Google est alors le bouton principal ; « Me connecter » ouvre toujours
//   « Retrouver ton compte » ;
// - « Créer mon cercle » n'est pas offert (C11) : ni sur l'accueil, ni après un compte inconnu ; les phrases qui le
//   nomment, ou qui nomment Apple, prennent leurs mots de la porte web (textes/web.js).

import { avis, btn1, btn2, ecran, h, lien, p, retour, rule, small, t, titre } from '../composants.js';
import * as natif from '../natif.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
// Aujourd'hui importe ce module : le cycle ne sert qu'à l'appel, jamais au chargement des modules.
import { oublierAujourdhui } from './aujourdhui.js';
import { defiInscrit, lienAffiche, oublierLeDefi, ouvrirLeDefi, reprendreALaSuite } from './entree.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').EcranCompte} EcranCompte */
/** @typedef {import('../../src/contrat.ts').EcranRejoindre} EcranRejoindre */
/** @typedef {import('../../src/contrat.ts').ResultatConnexion} ResultatConnexion */
/** @typedef {import('../../src/contrat.ts').CodeErreur} CodeErreur */
/** @typedef {import('../../src/contrat.ts').Voies} Voies */
/** @typedef {'voies' | 'adresse' | 'code' | 'effacer' | 'efface' | 'rejoindre'} Etape */
/** Comment finit le défi venu d'un lien (`conclureLeDefiDuLien`) : arrêté, dit par un écran, ou sans rien à dire.
 *  @typedef {'arret' | 'dit' | 'muet'} FinDuLien */
/** Un lien dont ce téléphone a conclu le défi : les cercles de la fin (null sans relevé), et si la phrase est à redire
 *  au lien retouché. @typedef {{ readonly cercles: readonly string[] | null, readonly redire: boolean }} LienConclu */
/** @typedef {import('./type.js').RetourGoogle} RetourGoogle */

const { commun: C, compte: K, accueil: A, web: W } = TEXTES;

const memoire = {
  /** `GET /api/compte`. @type {EcranCompte | null} */
  compte: null,
  /** `injoignable` : la demande n'a pas abouti, sans réponse ou refusée ; l'écran dit pourquoi et attend « Réessayer »
   *  (`ecranInjoignable`). @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
  etatCompte: 'a_charger',
  /** La phrase de ce refus, titre de cet écran : la sienne, pas l'avis des gestes, que d'autres échanges posent aussi
   *  (revue de la seconde partie de l'intégration 3, constat 4). @type {string | null} */
  refusCompte: null,
  /** @type {Etape} */
  etape: 'voies',
  /** « Retrouver ton compte » est ouvert (depuis N1, N13). */
  connexionOuverte: false,
  /** Le pseudo tapé ; celui que le serveur a accepté. */
  pseudo: '',
  /** @type {string | null} */
  pseudoAccepte: null,
  /** L'adresse tapée, puis celle à laquelle le code est parti (la mémoire du script seulement, P-11). */
  adresse: '',
  /** @type {string | null} */
  adresseEnvoyee: null,
  code: '',
  /** Rejoindre : l'écran, le pseudo nouveau tapé, et le refus à l'envoi qui prend tout l'écran. @type {EcranRejoindre | null} */
  rejoindre: null,
  /** `injoignable`, comme pour `etatCompte`. @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
  etatRejoindre: 'a_charger',
  nouveauPseudo: '',
  /** @type {'lien_expire' | 'cercle_complet' | 'trois_cercles' | null} */
  refusRejoindre: null,
  /** « Rejoindre » est parti sans réponse (« Pas encore envoyé ») : le serveur a peut-être fait entrer le joueur. Un
   *  refus « étape incorrecte » au toucher suivant ne dit alors plus rien de la fin (revue des phases 3 et 4, 1). */
  rejoindreSansReponse: false,
  /** Le défi d'un joueur inscrit, ouvert depuis la ligne d'Aujourd'hui. */
  defiOuvert: false,
  /** Le défi qui s'arrête (D-117 point 3 ; UX, defi-arrete-sur-deviner-ux.md), dans la mémoire du script seulement : rien
   *  n'est gardé sur le téléphone, sinon le jeton (P-11). `oublier` n'y touche pas ; la fin de la session, si
   *  (`oublierLeSuiviDuDefi`). Voir `suivreLeDefi`. */
  suivi: {
    /** Aujourd'hui a vu un défi dans l'état. */
    defi: false,
    /** Ce téléphone sait déjà pourquoi ce défi finit : rejoint, ou « Ce lien ne marche plus » de Rejoindre montré. */
    finConnue: false,
    /** Le défi a fini pendant qu'il était ouvert, sans être rejoint (D-117 point 3 d). */
    ouvert: false,
    /** La ligne : à montrer, montrée sur cet affichage d'Aujourd'hui (jusqu'au premier geste), montrée sur 5.1 (de
     *  même), ou rien. @type {'due' | 'montree' | 'nommer' | null} */
    ligne: /** @type {'due' | 'montree' | 'nommer' | null} */ (null),
    /** La phrase passée à Deviner, en attendant qu'il la prenne (`prendreAvisDuRetour`). @type {string | null} */
    avisRetour: /** @type {string | null} */ (null),
    /** Les cercles du joueur (leurs identifiants), relevés la dernière fois qu'Aujourd'hui a vu le défi : un état relu
     *  qui le porte, un relevé (`GET /api/cercles`). null tant qu'aucun relevé n'est revenu. @type {readonly string[] | null} */
    cercles: /** @type {readonly string[] | null} */ (null),
    /** L'état relu (`Vue.horloge.recuA`) dont le relevé des cercles est parti : un seul par état. @type {number | null} */
    releveA: /** @type {number | null} */ (null),
    /** Chaque départ du défi, et chaque fin de session, change ce numéro : une réponse revenue après n'y touche plus. */
    tour: 0,
    /** Le défi d'un joueur inscrit venu d'un lien (UX, defi-arrete-lien-rangee-ux.md, question 1), qui se joue sous
     *  l'écran du lien jusqu'à Rejoindre : le jeton du lien, et les cercles relevés à l'ouverture du défi, puis au
     *  chargement de Rejoindre (null tant qu'aucun relevé n'est revenu). null hors de ce défi, et dès que sa fin est
     *  conclue (`conclureLeDefiDuLien`). @type {{ readonly jeton: string, cercles: readonly string[] | null } | null} */
    lien: /** @type {{ readonly jeton: string, cercles: readonly string[] | null } | null} */ (null),
    /** Les liens dont ce téléphone a conclu la fin du défi, chacun avec les cercles de la fin et si la phrase est à
     *  redire : vrai si elle a été dite, ou si un écran a dit la fin (« Ce lien ne marche plus » de Rejoindre) ; faux
     *  sinon (rejoint, une fin inconnue, un relevé coupé). Retouché, un tel lien que le serveur dit « inconnu » ne mène
     *  jamais à « Ce lien ne marche pas » : Aujourd'hui, avec la phrase si elle est à redire et qu'aucun cercle n'est
     *  nouveau depuis (`lienDuDefiConclu`). @type {Map<string, LienConclu>} */
    liens: /** @type {Map<string, LienConclu>} */ (new Map()),
    /** L'instant (`performance.now()`) où ce téléphone a conclu la fin d'un défi qu'il jouait, venu d'un lien ou ouvert
     *  depuis Aujourd'hui : un état demandé avant ne fait pas revenir ce défi à l'écran (`defiAffiche`). */
    concluA: -Infinity,
  },
  /** L'avis général, et celui qui se lit sous le champ. @type {string | null} */
  avis: null,
  /** « Retrouver ton compte » n'a trouvé aucun compte (`compte_inconnu`, Apple ou Google) : l'avis dit « touche « Créer
   *  mon cercle » », et le bouton est alors sous lui (version publique, D-075). */
  compteInconnu: false,
  /** @type {string | null} */
  avisChamp: null,
  occupe: false,
  /** « Effacer mes réponses » refusé faute de session (`non_connecte`) : l'écran de fin dit « Rien n'a été effacé. », ou
   *  qu'on ne sait pas (`incertain`). Il vit et s'oublie avec cet écran (`oublier`). */
  rienEfface: false,
  /** Un envoi de « Effacer mes réponses » est resté sans réponse, ou revenu en erreur du serveur
   *  (`effacementPeutEtreFait`) : l'effacement a pu se faire, et un refus faute de session qui suit ne prouve plus rien
   *  (revue de code de « Rien n'a été effacé », constat 1). Il s'oublie avec le parcours (`oublier`). */
  sansReponse: false,
  /** Le refus est venu après un envoi resté sans réponse, ou revenu en erreur du serveur : l'écran de fin dit qu'on ne
   *  sait pas. */
  incertain: false,
};

/** Une connexion faite par l'accueil, ou une session disparue sans geste d'ici (ecrans.js, `oublierLaSession`, avec le
 *  parcours) : rien de la connexion ou de la création en cours de l'ancienne personne ne reste (revue de code du
 *  23 décembre 2026, constat 1). */
export function oublierLaConnexion() {
  oublier();
}

/** Le nombre de sessions rangées : un effacement revenu après une nouvelle session ne montre rien (constat 3). */
let nouvellesSessions = 0;

/** L'état relu ne connaît plus de session (app.js, `actualiser`) : « C'est effacé. » du parcours de compte, laissé sans
 *  « Fermer », ne revient pas au défi suivant (seconde revue de code du 23 décembre 2026, constat 1). Un refus reste
 *  jusqu'à « Fermer » (revue de code de « Rien n'a été effacé », constat 2 ; reglages.js, `oublierLaFinDEffacement`).
 *  Une nouvelle session rangée (`nouvelleSession`, app.js, `changerJeton` et `rangerJeton`) emporte l'écran de fin, quel
 *  qu'il soit : il ne se montre jamais à un joueur reconnecté ; et un effacement encore en route pour l'ancienne session
 *  n'y montrera rien (revue de code de « Rien n'a été effacé », constat 3). @param {{ nouvelleSession?: boolean }} [o] */
export function oublierLaFinDEffacement(o = {}) {
  if (o.nouvelleSession) {
    nouvellesSessions += 1;
    memoire.sansReponse = false;
  }
  if (memoire.etape === 'efface' && (o.nouvelleSession || !memoire.rienEfface)) oublier();
}


/** Un refus d'effacer gardé jusqu'à « Fermer », quand l'état relu mène à l'accueil (ecrans.js, `accueilOuRefus`) :
 *  son écran, ou null. @param {Vue} vue @param {Gestes} g @returns {HTMLElement | null} */
export function refusGarde(vue, g) {
  return memoire.etape === 'efface' && memoire.rienEfface ? dessinerEfface(vue, g) : null;
}

/** Tout oublier : le compte est créé, le cercle rejoint, ou la connexion fermée. */
function oublier() {
  Object.assign(memoire, {
    compte: null, etatCompte: 'a_charger', refusCompte: null, etape: 'voies', connexionOuverte: false, pseudo: '', pseudoAccepte: null, adresse: '',
    adresseEnvoyee: null, code: '', rejoindre: null, etatRejoindre: 'a_charger', nouveauPseudo: '', refusRejoindre: null, defiOuvert: false,
    rejoindreSansReponse: false, avis: null, compteInconnu: false, avisChamp: null, occupe: false, rienEfface: false, sansReponse: false, incertain: false,
  });
}

/** Le titre reçoit le focus à chaque changement d'écran dans ce module (app.js ne le fait qu'au changement de choix). */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1, section.ecran h2');
    if (e instanceof HTMLElement) e.focus();
  });
}

/** @param {Etape} etape */
function aller(etape) {
  memoire.etape = etape;
  memoire.avis = null;
  memoire.compteInconnu = false;
  memoire.avisChamp = null;
  focaliserTitre();
}

/** Un geste de ce module : les boutons attendent, puis l'écran se redessine. @param {Gestes} g @param {() => Promise<void>} f */
async function geste(g, f) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  memoire.avis = null;
  memoire.compteInconnu = false;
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

/** Un champ de texte : sa valeur suit la frappe dans la mémoire, sans redessiner l'écran (le champ garderait mal sa
 *  saisie) ; « OK » sur le clavier le ferme. @param {string} valeur @param {(v: string) => void} suivre
 *  @param {Record<string, string | number>} attributs */
function champ(valeur, suivre, attributs) {
  const e = h('input', { classe: 'champ', type: 'text', autocomplete: 'off', enterkeyhint: 'done', ...attributs });
  if (e instanceof HTMLInputElement) {
    e.value = valeur;
    e.addEventListener('input', () => suivre(e.value));
    e.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') e.blur(); });
  }
  return e;
}

/** Un champ, ce qui l'accompagne, puis l'avis qui se lit dessous (un pseudo pris, un code faux), serrés ensemble.
 *  @param {...HTMLElement} elements */
function blocDuChamp(...elements) {
  return h('div', { classe: 'field' }, elements, avis(memoire.avisChamp));
}

/** Un titre qui porte une adresse : il se coupe n'importe où plutôt que de déborder. @param {string} texte @param {string} id */
function titreLong(texte, id) {
  const e = h('h1', { classe: 'ttl', tabindex: -1, id }, texte);
  e.style.overflowWrap = 'anywhere';
  return e;
}

/** @param {string} nom */
function attente(nom) {
  return ecran({ nom, corps: [h('div', { 'aria-busy': 'true' }), avis(memoire.avis)] });
}

/** Le chargement de l'écran est resté sans réponse, ou refusé : la phrase du réseau (ou celle du refus, `phrase`) et
 *  « Réessayer », comme l'écran du lien (ecrans/entree.js). Rien n'est redemandé avant le toucher : remis « à charger »,
 *  l'écran relançait la demande à chaque dessin, des centaines de fois par seconde (revue du huitième tour de
 *  l'intégration 1, constat 1 ; revue de la phase 7 du lot 7 écrans, constat 1). Un refus du serveur, une erreur ou
 *  « trop de demandes », prend le même écran : sans lui, l'attente restait occupée, sans bouton, pour toujours (revue de
 *  la phase 8 du lot 7 écrans, remarque 1). Les deux branches avaient corrigé la même boucle ; l'intégration 3 garde
 *  celle-ci, la phrase en titre comme sur les autres écrans entiers, et y reporte le refus du lot 7 écrans.
 *  @param {Vue} vue @param {Gestes} g @param {string} nom @param {() => void} recharger
 *  @param {string} [phrase] */
function ecranInjoignable(vue, g, nom, recharger, phrase = C.reseau.injoignable) {
  return ecran({
    nom, seul: true, corps: [h('h1', { classe: 'ttl', tabindex: -1 }, t(phrase))],
    bas: btn1(C.reseau.reessayer, () => { recharger(); g.rendre(); }, { inactif: vue.occupe }),
  });
}

/** Après une erreur du contrat qui dit que l'étape a changé : tout relire. @param {Gestes} g */
async function relire(g) {
  oublierLeDefi();
  oublier();
  await g.actualiser();
}

/** Les voies offertes : celles de l'écran du compte, sinon celles de l'état. @param {Vue} vue @returns {Voies} */
function voies(vue) {
  return memoire.compte?.voies ?? vue.etat?.voies ?? { apple: true, google: false, email: false };
}

// ---------------------------------------------------------------------------------------------------------------
// Les échanges

/** `GET /api/compte`. @param {Gestes} g */
async function chargerLeCompte(g) {
  const r = await g.appeler('GET /api/compte', null);
  memoire.etatCompte = 'charge';
  if (!r.joint) { memoire.refusCompte = C.reseau.injoignable; memoire.etatCompte = 'injoignable'; return; }
  // Un refus (une erreur du serveur, « trop de demandes ») : sa phrase, et « Réessayer », comme sans réponse (revue de la
  // phase 8 du lot 7 écrans, remarque 1 : l'écran restait occupé, sans bouton, pour toujours).
  if (!r.reponse.ok) { memoire.refusCompte = g.messageErreur(r.reponse.erreur); memoire.etatCompte = 'injoignable'; return; }
  memoire.compte = r.reponse.donnees;
  if (memoire.pseudo === '' && r.reponse.donnees.pseudo !== null) {
    memoire.pseudo = r.reponse.donnees.pseudo;
    memoire.pseudoAccepte = r.reponse.donnees.pseudo;
  }
}

/** L'écran du compte se charge une fois, en se dessinant. @param {Gestes} g */
function assurerLeCompte(g) {
  if (memoire.etatCompte !== 'a_charger') return;
  memoire.etatCompte = 'en_cours';
  void chargerLeCompte(g).then(() => g.rendre());
}

/** En création, le pseudo d'abord (`POST /api/compte/pseudo`) ; rend vrai s'il est accepté. @param {Gestes} g */
async function pseudoDAbord(g) {
  if (memoire.compte?.but !== 'creation') return true;
  const pseudo = memoire.pseudo.normalize('NFC').replace(/\s+/g, ' ').trim();
  if (pseudo !== '' && pseudo === memoire.pseudoAccepte) return true;
  const r = await g.appeler('POST /api/compte/pseudo', { pseudo });
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return false; }
  if (r.reponse.ok) {
    memoire.pseudoAccepte = pseudo;
    return true;
  }
  const code = r.reponse.erreur;
  if (code === 'pseudo_pris') memoire.avisChamp = remplir(K.pseudoPris, { pseudo });
  else if (code === 'pseudo_invalide') memoire.avisChamp = t(K.pseudoInvalide);
  else if (code === 'etape_incorrecte' || code === 'non_connecte') await relire(g);
  else memoire.avis = g.messageErreur(code);
  return false;
}

/** Le but de la connexion en cours : la création à la fin du défi, sinon la connexion. */
function but() {
  return memoire.compte?.but === 'creation' && !memoire.connexionOuverte ? 'creation' : 'connexion';
}

/** Une voie touchée : Apple ou Google, de bout en bout. @param {Vue} vue @param {Gestes} g @param {'apple' | 'google'} voie */
async function connecter(vue, g, voie) {
  await geste(g, async () => {
    memoire.avisChamp = null;
    if (!(await pseudoDAbord(g))) return;
    const { verificateur, defi } = await natif.verificateur();
    const b = but();
    const debut = await g.appeler('POST /api/connexion/debut', { voie, but: b, defi });
    if (!debut.joint) { memoire.avis = C.reseau.injoignable; return; }
    if (!debut.reponse.ok) {
      const code = debut.reponse.erreur;
      if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise') { await relire(g); return; }
      memoire.avis = g.messageErreur(code);
      return;
    }
    const d = debut.reponse.donnees;
    /** @type {import('../client.js').Resultat<ResultatConnexion>} */
    let fin;
    if (d.voie === 'apple') {
      const feuille = await natif.connexionApple(d.nonce);
      if (feuille.issue === 'annule') return;
      if (feuille.issue === 'echec') { memoire.avis = C.erreurs.neutre; return; }
      fin = await g.appeler('POST /api/connexion/apple', { jetonIdentite: feuille.jetonIdentite, verificateur });
    } else {
      // La porte web : la page va partir chez Google ; ce qu'il faut au retour attend dans le navigateur (C6).
      if (g.web) g.web.garderPourGoogle({ verificateur, but: b, ouverte: memoire.connexionOuverte });
      // La feuille privée (mots-etape2.md, partie 8).
      const feuille = await natif.connexionGoogle(d.adresse, { privee: true });
      if (feuille.issue === 'annule') return;
      if (feuille.issue === 'echec') { memoire.avis = C.erreurs.neutre; return; }
      fin = await g.appeler('POST /api/connexion/echanger', { code: feuille.code, verificateur });
    }
    await apresConnexion(vue, g, fin, voie);
  });
}

/**
 * Ce que dit la fin d'une connexion, par n'importe quelle voie.
 * @param {Vue} vue @param {Gestes} g
 * @param {{ joint: false } | { joint: true, reponse: import('../../src/contrat.ts').Reponse<ResultatConnexion> }} fin
 * @param {'apple' | 'google' | 'email'} voie
 */
async function apresConnexion(vue, g, fin, voie) {
  if (!fin.joint) { memoire.avis = C.reseau.injoignable; return; }
  if (!fin.reponse.ok) {
    const code = fin.reponse.erreur;
    if (code === 'connexion_expiree') { memoire.avis = t(K.connexion.expiree); return; }
    if (code === 'code_faux') { memoire.avisChamp = t(K.code.faux); return; }
    if (code === 'code_expire') { memoire.avisChamp = t(K.code.expire); return; }
    if (code === 'trop_essais') { memoire.avisChamp = t(K.code.tropEssais); return; }
    if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise') { await relire(g); return; }
    memoire.avis = g.messageErreur(code);
    return;
  }
  const r = fin.reponse.donnees;
  switch (r.etat) {
    case 'connecte': {
      await g.rangerJeton(r.jeton);
      // Un invité qui retrouve son compte (la fusion) : son défi l'attend, Rejoindre tout de suite.
      if (memoire.compte?.but === 'creation' && memoire.compte.pour === 'invite' && !memoire.connexionOuverte) {
        const rj = await g.appeler('GET /api/rejoindre', null);
        if (rj.joint && rj.reponse.ok) {
          memoire.rejoindre = rj.reponse.donnees;
          memoire.etatRejoindre = 'charge';
          aller('rejoindre');
          return;
        }
      }
      oublierLeDefi();
      oublier();
      await g.actualiser();
      return;
    }
    case 'compte_inconnu':
      memoire.avis = voie === 'email' ? t(K.connexion.echouee) : remplir(K.connexion.compteInconnuVoie, { voie: K.connexion.nomsDesVoies[voie] });
      // La porte web : la phrase sans « Créer mon cercle », qui n'y est pas offert (C11).
      if (g.web && voie !== 'email') memoire.avis = remplir(W.connexion.compteInconnuVoie, { voie: K.connexion.nomsDesVoies[voie] });
      memoire.compteInconnu = voie !== 'email';
      return;
    case 'connexion_echouee': memoire.avis = t(K.connexion.echouee); return;
    case 'refus_fournisseur': memoire.avis = t(g.web ? W.connexion.refusFournisseur : K.connexion.refusFournisseur); return;
    case 'compte_organisation': memoire.avis = t(g.web ? W.connexion.compteOrganisation : K.connexion.compteOrganisation); return;
    case 'pseudo_pris':
      memoire.pseudoAccepte = null;
      aller('voies');
      memoire.avisChamp = remplir(K.pseudoPris, { pseudo: memoire.pseudo });
      return;
    case 'cercle_complet':
      if (memoire.compte !== null) memoire.compte = { ...memoire.compte, cercleComplet: true };
      aller('voies');
      return;
  }
  void vue;
}

/** La voie e-mail : le pseudo d'abord, puis le champ de l'adresse. @param {Gestes} g */
async function allerAdresse(g) {
  await geste(g, async () => {
    memoire.avisChamp = null;
    if (!(await pseudoDAbord(g))) return;
    aller('adresse');
  });
}

/** `POST /api/compte/email` : le code part ; rend vrai s'il est parti. @param {Gestes} g @param {string} adresse */
async function demanderUnCode(g, adresse) {
  const r = await g.appeler('POST /api/compte/email', { adresse });
  if (!r.joint) { memoire.avis = C.reseau.injoignable; return false; }
  if (r.reponse.ok) return true;
  const code = r.reponse.erreur;
  if (code === 'adresse_invalide') memoire.avisChamp = t(K.adresse.invalide);
  else if (code === 'trop_de_codes') memoire.avisChamp = t(K.code.tropDeCodes);
  else if (code === 'etape_incorrecte' || code === 'non_connecte') await relire(g);
  else memoire.avis = g.messageErreur(code);
  return false;
}

/** « Recevoir mon code ». @param {Gestes} g */
async function recevoirLeCode(g) {
  await geste(g, async () => {
    memoire.avisChamp = null;
    const adresse = memoire.adresse.trim();
    if (adresse === '') return;
    if (await demanderUnCode(g, adresse)) {
      memoire.adresseEnvoyee = adresse;
      memoire.code = '';
      aller('code');
    }
  });
}

/** « Renvoyer le code ». @param {Gestes} g */
async function renvoyerLeCode(g) {
  await geste(g, async () => {
    memoire.avisChamp = null;
    if (memoire.adresseEnvoyee !== null && (await demanderUnCode(g, memoire.adresseEnvoyee))) memoire.avis = t(K.code.nouveauEnvoye);
  });
}

/** « Valider » le code : `POST /api/compte/code`. @param {Vue} vue @param {Gestes} g */
async function validerLeCode(vue, g) {
  await geste(g, async () => {
    memoire.avisChamp = null;
    const code = memoire.code.replace(/\s/g, '');
    if (memoire.adresseEnvoyee === null || !/^[0-9]{6}$/.test(code)) { memoire.avisChamp = t(K.code.faux); return; }
    const fin = await g.appeler('POST /api/compte/code', { code, adresse: memoire.adresseEnvoyee });
    await apresConnexion(vue, g, fin, 'email');
  });
}

/** Une erreur revenue de `POST /api/tout-effacer` après laquelle l'effacement a pu se faire, comme après un envoi resté
 *  sans réponse : `erreur_serveur`, un défaut survenu pendant le travail du serveur (src/serveur/serveur.ts). Par
 *  exemple, la base perdue au moment de valider : l'effacement est fait, mais le serveur ne le sait pas ; son second
 *  passage (routes/reglages.ts) échoue sur la même panne, et il répond 500. Le refus faute de session qui suit ne
 *  prouve alors plus rien : l'effacement emporte la session. `indisponible` n'est pas dans le contrat de cette route
 *  (CONTRAT.md, 2.12) : compté par prudence. Les autres refus (trop de demandes, requête invalide, origine refusée,
 *  mise à jour requise) viennent avant le travail de la route. La phrase de l'écran de fin reste vraie si rien n'était
 *  effacé : un joueur provisoire s'efface de lui-même 7 jours après sa création (src/base/menage.ts), et un compte
 *  retrouve son compte avec « J'ai déjà un compte ». Les quatre chemins de l'effacement s'en servent (compte.js,
 *  entree.js, defi-arrete.js, reglages.js ; revue des écrans de l'intégration 3, partie 4, constat 2).
 *  @param {string} erreur */
export function effacementPeutEtreFait(erreur) {
  return erreur === 'erreur_serveur' || erreur === 'indisponible';
}

/** « Effacer » (mots-etape2.md, partie 18) : `POST /api/tout-effacer`, accepté en session provisoire (CONTRAT.md, 2.12 ;
 *  route du travail 2-9). Le jeton part ensuite, du trousseau et de la mémoire (`oublierJeton`, 2-9). Sert à l'écran du
 *  compte (1.8) et à « Ce cercle est complet » (N15). @param {Gestes} g */
async function effacerMesReponses(g) {
  await geste(g, async () => {
    const pour = nouvellesSessions;
    const r = await g.appeler('POST /api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
    // Revenu après une nouvelle session : la réponse est celle de l'ancienne, rien n'en est montré (constat 3).
    if (pour !== nouvellesSessions) return;
    if (!r.joint) { memoire.sansReponse = true; memoire.avis = C.reseau.injoignable; return; }
    if (!r.reponse.ok) {
      if (r.reponse.erreur === 'non_connecte') {
        // La session provisoire avait pris fin avant le toucher : le serveur a refusé avant tout effacement, et le jeton
        // est déjà oublié (client.js), si bien que « Ça n'a pas marché » reviendrait à chaque essai. Le jeton part comme
        // dans entree.js, puis l'écran de fin le dit, dans la même forme que « C'est effacé. » (avis de Juridique et d'UX,
        // docs/etape-6/rapports/tout-effacer-session-morte.md ; CONTRAT.md, 2.12). Après un envoi resté sans réponse,
        // l'effacement a pu se faire : l'écran le dit (revue de code, constat 1).
        const incertain = memoire.sansReponse;
        await g.oublierJeton();
        memoire.rienEfface = true;
        memoire.incertain = incertain;
        aller('efface');
        return;
      }
      if (effacementPeutEtreFait(r.reponse.erreur)) memoire.sansReponse = true;
      memoire.avis = g.messageErreur(r.reponse.erreur);
      return;
    }
    await g.oublierJeton();
    aller('efface');
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Rejoindre

/** `GET /api/rejoindre`. `lien` : celui du défi (`finirRejoindre`). @param {Gestes} g @param {string | null} lien */
async function chargerRejoindre(g, lien) {
  const r = await g.appeler('GET /api/rejoindre', null);
  memoire.etatRejoindre = 'charge';
  if (!r.joint) { memoire.etatRejoindre = 'injoignable'; return; }
  if (!r.reponse.ok) {
    // Comme pour « Rejoindre » : seul « étape incorrecte » (ou la session partie) dit le défi fini. Un refus passager
    // (« trop de demandes ») le laisse en cours, comme un obstacle : retour sur Aujourd'hui, avec sa ligne (revue de la
    // phase 6, remarque 5).
    const code = r.reponse.erreur;
    const fini = code === 'etape_incorrecte' || code === 'non_connecte';
    await finirRejoindre(g, lien, !fini ? 'reste' : memoire.rejoindreSansReponse ? 'inconnue' : 'arrete');
    return;
  }
  memoire.rejoindre = r.reponse.donnees;
  // Venu d'un lien : les cercles se relèvent de nouveau, Rejoindre chargé (UX, defi-arrete-lien-rangee-ux.md, 3).
  releverLesCerclesDuLien(g);
}

/** Le défi est fini (rejoint, ou plus rien à rejoindre), ou laissé en cours (un obstacle) : tout oublier, lien compris,
 *  puis relire l'état. Un joueur inscrit venu par un lien le garde jusqu'ici (ecrans/entree.js) : gardé, il se
 *  rouvrirait, et le serveur dirait « Tu es déjà dans {cercle} … L’ouvrir ne change rien. » au joueur qui vient d'entrer. `lien` :
 *  celui du défi, que l'écran montrait au geste, avant l'échange (`lienAffiche`) ; seul lui part. Un autre lien, touché
 *  pendant l'échange, reste, et s'ouvre ensuite (revue de code de l'intégration 1, constat 5).
 *  `fin` : `rejoint`, ou `dit` (« Ce lien ne marche plus » montré) : le joueur sait, la ligne du défi arrêté ne
 *  le lui redit pas ; `inconnue` : plus rien à rejoindre, mais « Rejoindre » était parti sans réponse, et le joueur est
 *  peut-être entré : mieux vaut se taire qu'une phrase fausse (revue des phases 3 et 4, 1) ; `arrete` : plus rien à
 *  rejoindre, il s'est arrêté pendant qu'il était ouvert (D-117 point 3 d) ; `reste` : un obstacle, ou un refus passager
 *  de l'ouverture de Rejoindre, le laisse en cours ;
 *  rien, après « Effacer mes réponses » d'un joueur provisoire, qui n'a pas de défi suivi. Les marques ne se posent que
 *  sur un défi qu'Aujourd'hui suit : posées sans lui (Rejoindre ouvert tout droit, après une connexion), elles
 *  resteraient pour le défi suivant (revue, 6). @param {Gestes} g @param {string | null} lien
 *  @param {'rejoint' | 'dit' | 'inconnue' | 'arrete' | 'reste'} [fin] */
async function finirRejoindre(g, lien, fin) {
  const s = memoire.suivi;
  // Une fin que ce téléphone connaît : un état demandé avant cet instant porte encore ce défi, il ne le remontre pas
  // (`defiAffiche`). Pas pour l'arrêt : Aujourd'hui doit voir le défi partir dans l'état relu, d'où vient sa phrase ;
  // vu partir dans l'état d'avant, la phrase irait sur l'étape d'avant, que l'onglet montre encore.
  if (fin === 'rejoint' || fin === 'dit' || fin === 'inconnue') s.concluA = performance.now();
  // Venu d'un lien, sa fin se conclut ici, avant le premier dessin d'Aujourd'hui (`conclureLeDefiDuLien`).
  if (s.lien !== null && fin !== undefined && fin !== 'reste') await conclureLeDefiDuLien(g, fin === 'arrete' ? 'arret' : fin === 'dit' ? 'dit' : 'muet');
  if (s.defi && (fin === 'rejoint' || fin === 'dit' || fin === 'inconnue')) s.finConnue = true;
  if (s.defi && fin === 'arrete') s.ouvert = true;
  oublierLeDefi();
  oublier();
  // Venu d'un lien, le défi d'un joueur inscrit se joue sous l'écran du lien, jusqu'ici : le lien a servi, il s'oublie.
  // Gardé, l'état relu le rouvrirait (`POST /api/lien`), et le serveur répondrait sur ce lien-là : « Tu es déjà dans
  // {cercle} » à celui qui vient d'entrer, « Un défi à la fois » devant un obstacle, le lien échu redit, ou « lien
  // illisible » pour un défi arrêté (D-115, point 18). Sans lien (Rejoindre ouvert depuis Aujourd'hui), rien ne change.
  g.oublierLien(lien);
  await g.actualiser();
}

/** « Rejoindre » : `POST /api/rejoindre`, avec le pseudo gardé (null) ou le nouveau. `lien` : celui du défi
 *  (`finirRejoindre`). @param {Gestes} g @param {string | null} lien */
async function rejoindre(g, lien) {
  const e = memoire.rejoindre;
  if (e === null) return;
  await geste(g, async () => {
    memoire.avisChamp = null;
    const nouveau = e.pseudoPris ? memoire.nouveauPseudo.normalize('NFC').replace(/\s+/g, ' ').trim() : null;
    if (nouveau === '') return;
    const r = await g.appeler('POST /api/rejoindre', { pseudo: nouveau });
    if (!r.joint) { memoire.avis = C.reseau.pasEnvoye; memoire.rejoindreSansReponse = true; return; }
    if (r.reponse.ok) { await finirRejoindre(g, lien, 'rejoint'); return; }
    const code = r.reponse.erreur;
    if (code === 'pseudo_pris') memoire.avisChamp = nouveau === null ? remplir(K.rejoindre.pseudoPris, { pseudo: e.pseudo })
      : remplir(K.rejoindre.nouveauPris, { pseudo: nouveau });
    else if (code === 'pseudo_invalide') memoire.avisChamp = t(K.pseudoInvalide);
    else if (code === 'lien_expire' || code === 'cercle_complet' || code === 'trois_cercles') { memoire.refusRejoindre = code; focaliserTitre(); }
    else if (code === 'etape_incorrecte' || code === 'non_connecte') await finirRejoindre(g, lien, memoire.rejoindreSansReponse ? 'inconnue' : 'arrete');
    else memoire.avis = g.messageErreur(code);
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Les écrans

/** « Pourquoi Elenchos ? » (D-049) : le titre et le mot grec, puis deux paragraphes (histoire-du-nom.md). */
function nomDuJeu() {
  return h('section', { 'aria-label': t(K.nom.titre), classe: 'apres' },
    h('p', { classe: 'p' }, h('b', null, t(K.nom.titre)), ' ', h('span', { classe: 'small', lang: 'grc' }, K.nom.grec)),
    K.nom.paragraphes.map((x) => p(t(x))));
}

/** Les boutons des voies : Apple d'abord, le plus visible (règle 4.8 d'Apple), puis Google, puis l'e-mail. `apple` :
 *  l'intitulé du bouton d'Apple, un des trois qu'Apple accepte. @param {Vue} vue @param {Gestes} g @param {string} [apple] */
function boutonsDesVoies(vue, g, apple = K.voies.apple) {
  const v = voies(vue);
  const inactif = vue.occupe || memoire.occupe;
  // La porte web, sans Apple : Google, seul ou avec l'e-mail, devient le bouton principal (UX : « seul bouton »).
  const google = g.web && !v.apple ? btn1 : btn2;
  return h('div', { classe: 'voies' },
    v.apple ? btn1(apple, () => void connecter(vue, g, 'apple'), { inactif }) : null,
    v.google ? google(K.voies.google, () => void connecter(vue, g, 'google'), { inactif }) : null,
    v.email ? btn2(K.voies.email, () => void allerAdresse(g), { inactif }) : null);
}

/** 1.8 (N7), en création : la phrase d'entrée, le pseudo, la ligne du compte personnel, les voies, puis le nom du jeu et
 *  « Effacer mes réponses » (mots-etape2.md, partie 7). @param {Vue} vue @param {Gestes} g @param {EcranCompte} c */
function dessinerCreation(vue, g, c) {
  const phrase = c.pour === 'invite' ? remplir(K.pourquoi.invite, { pseudo: c.invitant?.pseudo ?? '' }) : t(K.pourquoi.createur);
  const saisie = champ(memoire.pseudo, (v) => { memoire.pseudo = v; }, { maxlength: 24, autocomplete: 'nickname', autocapitalize: 'words' });
  return ecran({
    nom: 'compte',
    corps: [
      // La phrase d'entrée, lue la première (la maquette 1.8 l'écrit en paragraphe) : c'est le titre de l'écran.
      h('h1', { classe: 'p', tabindex: -1 }, phrase),
      blocDuChamp(h('label', { classe: 'field' }, t(K.champPseudo), saisie), small(t(K.aidePseudo))),
      p(t(K.comptePerso)),
      boutonsDesVoies(vue, g),
      avis(memoire.avis ?? vue.avis),
      rule(),
      nomDuJeu(),
      lien(K.effacer.lien, () => { aller('effacer'); g.rendre(); }),
    ],
  });
}

/** « Retrouver ton compte » (mots-etape2.md, 11 b). Le bouton d'Apple y dit « Se connecter avec Apple » (`ACCUEIL.apple`,
 *  un des trois intitulés d'Apple ; mots d'UX, sortie-mots.md, partie 4). Si aucun compte n'est lié à la voie touchée,
 *  « Créer mon cercle » vient sous l'avis qui le nomme (`COMPTE.connexion.compteInconnuVoie`) : le même geste que sur
 *  l'accueil, sans revenir en arrière. @param {Vue} vue @param {Gestes} g */
function dessinerConnexion(vue, g) {
  return ecran({
    nom: 'connexion',
    corps: [
      retour(C.boutons.retour, () => { oublier(); g.rendre(); }),
      titre(K.retrouver.titre),
      p(t(K.retrouver.texte)),
      boutonsDesVoies(vue, g, A.apple),
      avis(memoire.avis ?? vue.avis),
      memoire.compteInconnu && !g.web ? btn2(A.creer, () => { oublier(); g.creerMonCercle(); }, { inactif: vue.occupe || memoire.occupe }) : null,
    ],
  });
}

/** La voie e-mail : le champ de l'adresse (maquette 1.8). @param {Vue} vue @param {Gestes} g */
function dessinerAdresse(vue, g) {
  const saisie = champ(memoire.adresse, (v) => { memoire.adresse = v; },
    { type: 'email', maxlength: 254, autocomplete: 'email', autocapitalize: 'none', inputmode: 'email', spellcheck: 'false' });
  return ecran({
    nom: 'compte_adresse',
    corps: [
      retour(C.boutons.retour, () => { aller('voies'); g.rendre(); }),
      blocDuChamp(h('label', { classe: 'field' }, t(K.adresse.champ), saisie)),
      avis(memoire.avis),
    ],
    bas: btn1(K.adresse.recevoir, () => void recevoirLeCode(g), { inactif: vue.occupe || memoire.occupe }),
  });
}

/** 1.9 : le code (CONTRAT.md, partie 11). @param {Vue} vue @param {Gestes} g */
function dessinerCode(vue, g) {
  const saisie = champ(memoire.code, (v) => { memoire.code = v; },
    { maxlength: 6, inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9]*', 'aria-labelledby': 'titre-du-code' });
  return ecran({
    nom: 'compte_code',
    corps: [
      retour(C.boutons.retour, () => { aller('adresse'); g.rendre(); }),
      titreLong(memoire.adresseEnvoyee === null ? t(K.code.envoye) : remplir(K.code.envoyeA, { adresse: memoire.adresseEnvoyee }), 'titre-du-code'),
      blocDuChamp(saisie),
      lien(K.code.renvoyer, () => void renvoyerLeCode(g)),
      small(t(K.code.rienRecu)),
      avis(memoire.avis),
    ],
    bas: btn1(C.boutons.valider, () => void validerLeCode(vue, g), { inactif: vue.occupe || memoire.occupe }),
  });
}

/** N15, second moment : le cercle s'est rempli pendant l'entrée. @param {Vue} vue @param {Gestes} g @param {EcranCompte} c */
function dessinerComplet(vue, g, c) {
  return ecran({
    nom: 'compte_complet', seul: true,
    corps: [
      titre(K.complet.titre),
      p(remplir(K.complet.texte, { pseudo: c.invitant?.pseudo ?? '' })),
      p(t(K.complet.effaceesDans7Jours)),
      lien(K.complet.lesEffacer, () => { aller('effacer'); g.rendre(); }),
      avis(memoire.avis ?? vue.avis),
    ],
  });
}

/** « Effacer tes réponses ? » (mots-etape2.md, partie 18). Pour un créateur, la phrase sans lien (version publique,
 *  D-075 ; mots d'UX, sortie-mots.md, partie 4) : vraie qu'il soit venu de « Créer mon cercle » ou d'un lien du porteur,
 *  et sans drapeau en mémoire, qu'iOS perdrait en fermant l'application (la session provisoire, elle, dure 7 jours).
 *  @param {Vue} vue @param {Gestes} g @param {EcranCompte | null} c */
function dessinerEffacer(vue, g, c) {
  const inactif = vue.occupe || memoire.occupe;
  return ecran({
    nom: 'compte_effacer',
    corps: [titre(K.effacer.titre), p(t(c?.pour === 'createur' ? K.effacer.createurSansLien : K.effacer.invite)), avis(memoire.avis)],
    bas: [
      btn1(K.effacer.effacer, () => void effacerMesReponses(g), { inactif }),
      btn2(K.effacer.annuler, () => { aller('voies'); g.rendre(); }, { inactif }),
    ],
  });
}

/** Après l'effacement : « Fermer » mène à N1. Refusé faute de session, le même écran dit « Rien n'a été effacé. »
 *  (`rienEfface`) ; ou, après un envoi resté sans réponse, « C'est effacé, ou ça le sera. » (`incertain`).
 *  @param {Vue} vue @param {Gestes} g */
function dessinerEfface(vue, g) {
  if (memoire.rienEfface) {
    const incertain = memoire.incertain;
    return ecran({
      nom: incertain ? 'compte_efface_incertain' : 'compte_rien_efface', seul: true,
      corps: incertain ? [titre(K.effacer.incertainTitre), p(t(K.effacer.incertainPhrase))] : [titre(K.effacer.rienEfface), p(t(K.effacer.effaceesQuandMeme))],
      bas: btn1(K.effacer.fermer, () => { void finirRejoindre(g, lienAffiche(vue)); }, { inactif: vue.occupe }),
    });
  }
  return ecran({
    nom: 'compte_efface', seul: true,
    // La porte web : la ligne de l'icône, et seulement si elle est sur l'écran d'accueil.
    corps: [titre(K.effacer.fait), g.web ? (g.web.icone.installee() ? p(t(W.retirerIcone)) : null) : p(t(K.effacer.apres))],
    bas: btn1(K.effacer.fermer, () => { void finirRejoindre(g, lienAffiche(vue)); }, { inactif: vue.occupe }),
  });
}

/** Une page d'obstacle de Rejoindre : un titre, une phrase, « Continuer ». @param {Vue} vue @param {Gestes} g
 *  @param {string} nom @param {string} titreTexte @param {string[]} lignes @param {() => void} suite */
function pageObstacle(vue, g, nom, titreTexte, lignes, suite) {
  return ecran({
    nom, seul: true,
    corps: [h('h1', { classe: 'ttl', tabindex: -1 }, titreTexte), ...lignes.map((x) => p(x)), avis(memoire.avis)],
    bas: btn1(C.boutons.continuer, suite, { inactif: vue.occupe || memoire.occupe }),
  });
}

/** Rejoindre (règle 15 ; mots-etape2.md, partie 6), ses obstacles et ses refus. @param {Vue} vue @param {Gestes} g */
function dessinerRejoindre(vue, g) {
  // Le lien du défi, s'il en a un : celui que l'écran montre, pris avant chaque échange (constat 5).
  const lien = lienAffiche(vue);
  if (memoire.rejoindre === null) {
    if (memoire.etatRejoindre === 'injoignable') return ecranInjoignable(vue, g, 'rejoindre', () => { memoire.etatRejoindre = 'a_charger'; });
    if (memoire.etatRejoindre === 'a_charger') {
      memoire.etatRejoindre = 'en_cours';
      void chargerRejoindre(g, lien).then(() => g.rendre());
    }
    return attente('rejoindre');
  }
  const e = memoire.rejoindre;
  const R = K.rejoindre;
  const invitant = e.invitant.pseudo;
  const refus = memoire.refusRejoindre;
  // « Ce lien ne marche plus » dit déjà la fin : la ligne du défi arrêté ne la redit pas (D-117 point 3, « une fois »).
  // Les autres obstacles laissent le défi en cours.
  const continuer = () => void finirRejoindre(g, lien, refus === 'lien_expire' ? 'dit' : 'reste');
  if (refus === 'lien_expire') return pageObstacle(vue, g, 'rejoindre_expire', t(R.lienExpire.titre), [remplir(R.lienExpire.texte, { invitant })], continuer);
  if (e.obstacle === 'trois_cercles' || refus === 'trois_cercles') {
    return pageObstacle(vue, g, 'rejoindre_trois_cercles', t(R.troisCercles.titre), [remplir(R.troisCercles.texte, { invitant })], continuer);
  }
  if (e.obstacle === 'cercle_complet' || refus === 'cercle_complet') {
    return pageObstacle(vue, g, 'rejoindre_complet', t(K.complet.titre), [remplir(K.complet.texte, { pseudo: invitant })], continuer);
  }
  // Déjà membre (une fusion dans un compte qui y était) : « Continuer » arrête le défi (`POST /api/rejoindre`).
  if (e.obstacle === 'deja_membre') {
    return pageObstacle(vue, g, 'rejoindre_deja_membre', remplir(R.dejaMembre.titre, { invitant }), [t(R.dejaMembre.texte)], () => void rejoindre(g, lien));
  }
  const inactif = vue.occupe || memoire.occupe;
  /** @type {(HTMLElement | null)[]} */
  const corps = [h('h1', { classe: 'ttl', tabindex: -1 }, remplir(R.titre, { invitant }))];
  if (!e.pseudoPris) corps.push(p(remplir(R.sousTonPseudo, { pseudo: e.pseudo })));
  else {
    corps.push(p(remplir(R.pseudoPris, { pseudo: e.pseudo })));
    corps.push(blocDuChamp(h('label', { classe: 'field' }, t(R.champ),
      champ(memoire.nouveauPseudo, (v) => { memoire.nouveauPseudo = v; }, { maxlength: 24, autocomplete: 'nickname', autocapitalize: 'words' })),
    small(remplir(R.remplacera, { pseudo: e.pseudo }))));
  }
  corps.push(e.pseudoPris ? null : avis(memoire.avisChamp), avis(memoire.avis));
  return ecran({ nom: 'rejoindre', corps, bas: btn1(R.bouton, () => void rejoindre(g, lien), { inactif }) });
}

// ---------------------------------------------------------------------------------------------------------------
// Ce que les autres écrans prennent ici

/**
 * L'écran du compte, après le bilan d'un joueur provisoire (ecrans/entree.js, étape « suite ») : 1.8, ou N15 si le
 * cercle s'est rempli, la voie e-mail et 1.9, « Effacer mes réponses » ; puis Rejoindre, si la connexion a retrouvé un
 * compte (la fusion).
 * @param {Vue} vue @param {Gestes} g @returns {HTMLElement}
 */
export function ecranCompte(vue, g) {
  if (memoire.etape === 'rejoindre') return dessinerRejoindre(vue, g);
  if (memoire.etape === 'efface') return dessinerEfface(vue, g);
  assurerLeCompte(g);
  const c = memoire.compte;
  if (c === null && memoire.etatCompte === 'injoignable') {
    return ecranInjoignable(vue, g, 'compte', () => { memoire.avis = null; memoire.refusCompte = null; memoire.etatCompte = 'a_charger'; },
      memoire.refusCompte ?? C.reseau.injoignable);
  }
  if (c === null) return attente('compte');
  if (memoire.etape === 'effacer') return dessinerEffacer(vue, g, c);
  if (memoire.etape === 'adresse') return dessinerAdresse(vue, g);
  if (memoire.etape === 'code') return dessinerCode(vue, g);
  if (c.cercleComplet) return dessinerComplet(vue, g, c);
  if (c.but !== 'creation') {
    // Le serveur ne voit plus de défi fini (deux appareils, un lien disparu) : rien à créer ici.
    memoire.avis = C.erreurs.neutre;
    return attente('compte');
  }
  return dessinerCreation(vue, g, c);
}

/** Rejoindre, après le bilan d'un joueur inscrit (ecrans/entree.js, étape « suite »). @param {Vue} vue @param {Gestes} g */
export function ecranRejoindre(vue, g) {
  return dessinerRejoindre(vue, g);
}

/** « Me connecter » (N1, N13, 5.14) : avec Apple pour seule voie, la feuille d'Apple tout de suite (comme à l'étape 1) ;
 *  sinon, « Retrouver ton compte ». À appeler une fois le lien rendu (`g.oublierLien`). @param {Vue} vue @param {Gestes} g */
export function meConnecter(vue, g) {
  const v = vue.etat?.voies;
  // La porte web n'a pas la feuille d'Apple : toujours « Retrouver ton compte ».
  if (v !== undefined && !v.google && !v.email && !g.web) { g.rendre(); g.connexionApple(); return; }
  oublier();
  memoire.connexionOuverte = true;
  focaliserTitre();
  g.rendre();
}

/** Le bas de N1 (ecrans/socle.js), version publique (D-075 ; revue de code A1) : « Créer mon cercle », le geste
 *  principal, et ce qui attend le créateur ; la ligne de l'invité ; puis « J'ai déjà un compte », qui ouvre « Retrouver
 *  ton compte » quelles que soient les voies (mots d'UX : textes/accueil.js, qui donne cet ordre).
 *  @param {Vue} vue @param {Gestes} g */
export function basDeLAccueil(vue, g) {
  // La porte web : on n'y entre que par un lien d'invitation ou une session ouverte (C11 ; D-094, point 3).
  if (g.web) {
    return [
      p(t(A.invitation)),
      btn2(A.dejaUnCompte, () => { oublier(); memoire.connexionOuverte = true; focaliserTitre(); g.rendre(); }, { inactif: vue.occupe }),
    ];
  }
  return [
    btn1(A.creer, g.creerMonCercle, { inactif: vue.occupe }),
    small(t(A.creerAide)),
    p(t(A.invitation)),
    btn2(A.dejaUnCompte, () => { oublier(); memoire.connexionOuverte = true; focaliserTitre(); g.rendre(); }, { inactif: vue.occupe }),
  ];
}

/** « Retrouver ton compte », à la place de N1, s'il est ouvert ; null sinon. La voie e-mail y a ses deux écrans.
 *  @param {Vue} vue @param {Gestes} g @returns {HTMLElement | null} */
export function ecranDeConnexion(vue, g) {
  if (!memoire.connexionOuverte) return null;
  if (memoire.etape === 'adresse') return dessinerAdresse(vue, g);
  if (memoire.etape === 'code') return dessinerCode(vue, g);
  return dessinerConnexion(vue, g);
}

/**
 * La porte web, au démarrage, avant le premier état : la page revient de chez Google (`g.web.retourDeGoogle`, C6).
 * L'écran d'où le joueur est parti revient, pour que rien d'autre ne passe sous ses yeux : « Retrouver ton compte », ou
 * l'écran du compte après le bilan (la création). Sans garde, on ne sait pas d'où il venait : `finirLeRetourDeGoogle` le
 * déduit de l'état. @param {RetourGoogle} retour
 */
export function preparerLeRetourDeGoogle(retour) {
  oublier();
  const garde = retour.garde;
  if (garde === null) return;
  memoire.connexionOuverte = garde.ouverte;
  if (!garde.ouverte && garde.but === 'creation') reprendreALaSuite();
}

/**
 * La porte web, le premier état lu : le code de Google s'échange avec le vérificateur gardé (`POST /api/connexion/
 * echanger`), puis la connexion finit comme sur l'iPhone (`apresConnexion`). Sans code (Google n'a rien rendu : la page
 * revient sans « #code= »), le refus neutre, comme l'iPhone quand la feuille revient sans code ; sans garde (plus de 10
 * minutes, ou perdue), « La connexion à ton compte a pris trop de temps ».
 * @param {Vue} vue @param {Gestes} g @param {RetourGoogle} retour
 */
export async function finirLeRetourDeGoogle(vue, g, retour) {
  const garde = retour.garde;
  if (garde === null) {
    // D'où venait-il ? Le bilan fini d'un joueur provisoire : l'écran du compte ; sinon, « Retrouver ton compte ».
    if (vue.affichage.choix.ecran === 'fin_entree') reprendreALaSuite();
    else memoire.connexionOuverte = vue.affichage.choix.ecran === 'accueil';
  }
  if (retour.code === null || garde === null) {
    memoire.avis = retour.code === null ? C.erreurs.neutre : t(K.connexion.expiree);
    focaliserTitre();
    g.rendre();
    return;
  }
  const code = retour.code;
  await geste(g, async () => {
    // En création, l'écran du compte d'abord : la fin de la connexion en a besoin (un invité qui retrouve son compte).
    if (!garde.ouverte && garde.but === 'creation' && memoire.compte === null) await chargerLeCompte(g);
    const fin = await g.appeler('POST /api/connexion/echanger', { code, verificateur: garde.verificateur });
    await apresConnexion(vue, g, fin, 'google');
  });
}

/** Le défi d'un joueur inscrit, ouvert depuis la ligne d'Aujourd'hui, à la place de l'onglet ; null s'il ne l'est pas.
 *  `etape` : l'étape d'Aujourd'hui que l'onglet va dessiner, et si elle est celle de l'état relu (`aJour`) ; null tant
 *  qu'Aujourd'hui n'a pas répondu. @param {Vue} vue @param {Gestes} g
 *  @param {{ type: 'deviner' | 'repondre' | 'en_attendant', aJour: boolean } | null} etape @returns {HTMLElement | null} */
export function ecranDuDefiOuvert(vue, g, etape) {
  if (memoire.defiOuvert && (vue.etat?.session !== 'compte' || vue.etat.defi === null)) {
    // Arrêté pendant qu'il était ouvert (un geste refusé) : Aujourd'hui revient, avec la phrase (D-117 point 3 d).
    memoire.defiOuvert = false;
    if (memoire.suivi.defi) memoire.suivi.ouvert = true;
  }
  suivreLeDefi(vue, g);
  // Arrêté pendant qu'il était ouvert, et Aujourd'hui revient sur Deviner : la phrase lui est passée avant qu'il se
  // dessine (`prendreAvisDuRetour`). Seulement sur l'étape de l'état relu : celle d'avant, que l'onglet montre le temps
  // de la demande, est presque toujours Répondre ou l'attente, d'où le défi s'est ouvert. Répondre et l'attente la
  // montrent à la place de la ligne du défi (`avecLaLigneDuDefi`) (UX, defi-arrete-sur-deviner-ux.md, 1).
  const s = memoire.suivi;
  if (etape !== null && etape.aJour && etape.type === 'deviner' && s.ligne === 'due' && s.ouvert && s.avisRetour === null) s.avisRetour = t(K.ligneDefi.arrete);
  if (!memoire.defiOuvert) return null;
  return defiInscrit.dessiner(vue, g);
}

/** Le défi qui s'arrête (D-117 point 3 e), à chaque dessin d'Aujourd'hui : le téléphone garde en mémoire qu'Aujourd'hui
 *  voyait un défi ; s'il disparaît de l'état sans que ce téléphone en connaisse la fin (rejoint, ou « Ce lien ne marche
 *  plus » montré), et sans que le joueur soit entré dans un nouveau cercle, la ligne est due, une fois. Un nouveau défi
 *  efface une ligne pas encore montrée.
 *  Le nouveau cercle (UX, reglages-derniers-pixels-ux.md, point 5) : un défi rejoint sur un autre appareil, ou dans
 *  l'autre fenêtre du même téléphone, ou dont la réponse s'est perdue. L'état ne porte pas les cercles : ils se relèvent
 *  par `GET /api/cercles`, une lecture qui ne change rien, une fois par état relu tant que le défi est là, puis une fois à
 *  son départ. Un identifiant que le dernier relevé n'avait pas : pas de phrase ; on compare les identifiants, pas leur
 *  nombre (un cercle quitté et un autre rejoint en gardent le nombre). Sans relevé revenu, avant ou au départ, la fin
 *  est inconnue : rien n'est dit. @param {Vue} vue @param {Gestes} g */
function suivreLeDefi(vue, g) {
  const s = memoire.suivi;
  if (vue.etat === null || vue.etat.session !== 'compte' || vue.affichage.choix.ecran !== 'jeu') return;
  // `finConnue` et `ouvert` ne s'usent qu'au départ du défi : un dessin de l'état d'avant, le défi encore là, ne les
  // efface pas.
  if (defiAffiche(vue) !== null) {
    Object.assign(s, { defi: true, ligne: null, avisRetour: null });
    const lu = vue.horloge?.recuA ?? null;
    if (lu !== s.releveA) { s.releveA = lu; void releverLesCercles(g, s.tour); }
    return;
  }
  if (!s.defi) return;
  s.defi = false;
  s.tour += 1;
  const avant = s.cercles;
  Object.assign(s, { cercles: null, releveA: null });
  if (s.finConnue) { s.finConnue = false; s.ouvert = false; return; }
  void conclureLeDepart(g, avant, s.tour);
}

/** Les identifiants des cercles du joueur ; null sans réponse ou sur un refus (ici, rien ne relit l'état : il relancerait
 *  ce relevé, en boucle). @param {Gestes} g @returns {Promise<readonly string[] | null>} */
async function lesCercles(g) {
  const l = await g.appeler('GET /api/cercles', null);
  return l.joint && l.reponse.ok ? l.reponse.donnees.cercles.map((c) => c.id) : null;
}

/** Le relevé des cercles, le défi présent. Un relevé qui échoue garde le précédent. @param {Gestes} g @param {number} tour */
async function releverLesCercles(g, tour) {
  const ids = await lesCercles(g);
  const s = memoire.suivi;
  if (ids !== null && s.tour === tour && s.defi) s.cercles = ids;
}

/** Le défi parti, sa fin inconnue de ce téléphone : la phrase, s'il n'y a aucun cercle nouveau depuis le dernier relevé.
 *  @param {Gestes} g @param {readonly string[] | null} avant @param {number} tour */
async function conclureLeDepart(g, avant, tour) {
  const s = memoire.suivi;
  const apres = avant === null ? null : await lesCercles(g);
  if (s.tour !== tour || s.defi) return;
  if (apres === null || apres.some((id) => !avant?.includes(id))) { s.ouvert = false; return; }
  s.ligne = 'due';
  g.rendre();
}

/** Le défi de l'état, sauf dans un état demandé avant que ce téléphone conclue la fin du défi qu'il jouait (`concluA`) :
 *  c'est celui de ce défi, fini. Sans cela, le premier dessin d'Aujourd'hui, fait avec l'état d'avant (app.js,
 *  `actualiser`), le remontrerait (« Défi de Thomas à finir › »), le suivrait, et l'état relu le verrait partir : une
 *  seconde fin, peut-être une phrase après un défi rejoint. De même pour un état demandé pendant « Rejoindre » (un retour
 *  au premier plan), arrivé après sa réponse : c'est l'instant de la demande qui compte, pas celui de l'arrivée (revue de
 *  la phase 6, constat 1). @param {Vue} vue @returns {import('../../src/contrat.ts').DefiEnCours | null} */
function defiAffiche(vue) {
  const d = vue.etat?.defi ?? null;
  return d !== null && (vue.horloge?.demandeA ?? -Infinity) < memoire.suivi.concluA ? null : d;
}

/** Le défi d'un joueur inscrit s'ouvre par un lien (ecrans/entree.js, `ouvrirLeLien`) : ce téléphone le suit jusqu'à sa
 *  fin, sous l'écran du lien, et relève ses cercles (UX, defi-arrete-lien-rangee-ux.md, question 1, 3). @param {Gestes} g
 *  @param {string} jeton */
export function suivreLeDefiDuLien(g, jeton) {
  memoire.suivi.lien = { jeton, cercles: null };
  releverLesCerclesDuLien(g);
}

/** Le relevé des cercles du défi venu d'un lien : à son ouverture, puis au chargement de Rejoindre. Un relevé qui
 *  échoue garde le précédent ; revenu après la fin du défi, ou après un autre lien, il ne compte plus. @param {Gestes} g */
function releverLesCerclesDuLien(g) {
  const l = memoire.suivi.lien;
  if (l === null) return;
  void lesCercles(g).then((ids) => { if (ids !== null && memoire.suivi.lien === l) l.cercles = ids; });
}

/** La fin du défi venu d'un lien, que ce téléphone apprend (UX, defi-arrete-lien-rangee-ux.md, question 1) : Rejoindre
 *  fini (rejoint, « Ce lien ne marche plus » de Rejoindre, sa réponse perdue, le défi arrêté), la réponse au premier
 *  texte qui dit le lien mort (N13), ou le lien qui ne se rouvre plus (`lienDuDefiConclu`). `arret` : le défi s'est
 *  arrêté, et ce téléphone ne sait rien d'autre. Les cercles se relèvent alors de nouveau : si aucun n'est nouveau
 *  depuis les relevés d'avant, la phrase est due, et Aujourd'hui la montre dès son premier dessin (D-117 point 3 d ;
 *  D-118 7 b, 7 c, 7 d et 9 c) ; sans cercle, l'état mène à 5.1, qui la montre sous son titre (UX,
 *  defi-arrete-lien-cinq-questions-ux.md, question 1). Sans relevé, avant ou après, rien n'est dit. `dit` : un écran a dit la fin ; `muet` : le joueur est sans doute entré, ou la
 *  fin est inconnue. Aujourd'hui suivait peut-être ce défi (un obstacle l'y avait laissé) : sa fin est conclue ici, une
 *  fois. Le lien est gardé jusqu'à la fin de la session, avec les cercles de la fin, et si la phrase est à redire au
 *  lien retouché : dite ici, ou la fin dite par un écran (UX, defi-arrete-lien-cinq-questions-ux.md, 3 a).
 *  @param {Gestes} g @param {FinDuLien} fin */
async function conclureLeDefiDuLien(g, fin) {
  const s = memoire.suivi;
  const l = s.lien;
  if (l === null) return;
  s.lien = null;
  s.concluA = performance.now();
  const avant = s.defi && s.cercles !== null ? s.cercles : l.cercles;
  const tour = s.tour;
  const apres = fin === 'arret' && avant !== null ? await lesCercles(g) : null;
  if (s.tour !== tour) return;
  const phrase = avant !== null && apres !== null && apres.every((id) => avant.includes(id));
  // Les cercles de la fin : ceux du relevé de l'arrêt ; pour une fin dite par un écran, ceux relevés avant.
  s.liens.set(l.jeton, phrase && apres !== null ? { cercles: apres, redire: true }
    : fin === 'dit' && avant !== null ? { cercles: avant, redire: true } : { cercles: null, redire: false });
  Object.assign(s, { defi: false, finConnue: false, ouvert: false, ligne: null, avisRetour: null, cercles: null, releveA: null, tour: s.tour + 1 });
  if (phrase) direLaPhrase();
}

/** La phrase du défi arrêté, due au prochain Répondre, à la prochaine attente ou au prochain Deviner (comme un défi
 *  arrêté pendant qu'il était ouvert) ; l'étape d'Aujourd'hui gardée part : le premier dessin est celui de l'étape
 *  relue, qui la porte, jamais l'étape d'avant, sans elle (UX, defi-arrete-lien-rangee-ux.md, question 1, « Quand »). */
function direLaPhrase() {
  Object.assign(memoire.suivi, { ligne: 'due', ouvert: true, avisRetour: null });
  oublierAujourdhui();
}

/** Le serveur dit d'un lien que le joueur est déjà dans son cercle (ecrans/entree.js, `ouvrirLeLien`) : le défi de ce
 *  lien, s'il le suivait, se conclut comme rejoint (entré sur un autre appareil) ; sans phrase, ni maintenant, ni au
 *  lien retouché (UX, deja-membre-premier-dessin-ux.md, question 1). @param {Gestes} g @param {string} jeton */
export async function lienDejaRejoint(g, jeton) {
  const s = memoire.suivi;
  if (s.lien !== null && s.lien.jeton === jeton) { await conclureLeDefiDuLien(g, 'muet'); return; }
  if (s.liens.has(jeton)) s.liens.set(jeton, { cercles: null, redire: false });
}

/** Le serveur dit « inconnu » d'un lien (ecrans/entree.js, `ouvrirLeLien`) : est-ce celui d'un défi que ce téléphone
 *  jouait ? Le défi en cours : sa fin se conclut maintenant, comme un arrêt. Un défi déjà conclu : la phrase revient si
 *  elle est à redire, et qu'un relevé des cercles n'en montre aucun nouveau depuis la fin (UX,
 *  defi-arrete-lien-rangee-ux.md, question 1, « Le lien retouché » ; defi-arrete-lien-cinq-questions-ux.md, 3).
 *  Vrai : l'écran du lien s'efface pour Aujourd'hui, jamais « Ce lien ne marche pas ». @param {Gestes} g
 *  @param {string} jeton @returns {Promise<boolean>} */
export async function lienDuDefiConclu(g, jeton) {
  const s = memoire.suivi;
  if (s.lien !== null && s.lien.jeton === jeton) { await conclureLeDefiDuLien(g, 'arret'); return true; }
  const garde = s.liens.get(jeton);
  if (garde === undefined) return false;
  const fin = garde.cercles;
  if (!garde.redire || fin === null) return true;
  // Un cercle nouveau depuis la fin (une autre invitation acceptée, ici ou ailleurs) : pas de phrase ; sans relevé,
  // rien non plus (UX, defi-arrete-lien-cinq-questions-ux.md, 3 b).
  const tour = s.tour;
  const ids = await lesCercles(g);
  if (s.tour === tour && ids !== null && ids.every((id) => fin.includes(id))) direLaPhrase();
  return true;
}

/** La réponse au premier texte dit le lien mort (N13, ecrans/entree.js) : la fin est dite, rien d'autre ne le sera.
 *  @param {Gestes} g @param {string} jeton */
export function finDuLienDite(g, jeton) {
  if (memoire.suivi.lien?.jeton === jeton) void conclureLeDefiDuLien(g, 'dit');
}

/** Pour Deviner (le lot A, à l'intégration) : la phrase du défi arrêté pendant qu'il était ouvert, quand Aujourd'hui
 *  revient sur Deviner (D-117 point 3 d ; UX, defi-arrete-sur-deviner-ux.md, 1 et 2). Deviner l'appelle en se dessinant,
 *  avant de poser sa ligne d'avis : elle rend la phrase une fois, puis null ; la phrase est alors vue, et ne revient ni
 *  sur Répondre ni sur l'attente. Ce qu'elle devient ensuite est à Deviner : elle reste jusqu'au premier geste envoyé,
 *  survit à l'ouverture de la manche, part quand le joueur quitte Deviner. @returns {string | null} */
export function prendreAvisDuRetour() {
  const s = memoire.suivi;
  const x = s.avisRetour;
  if (x === null) return null;
  Object.assign(s, { avisRetour: null, ligne: null, ouvert: false });
  return x;
}

/** La fin de la session (ecrans.js, `oublierLaSession`) : rien du défi suivi ne passe à la personne suivante. */
export function oublierLeSuiviDuDefi() {
  const s = memoire.suivi;
  Object.assign(s, { defi: false, finConnue: false, ouvert: false, ligne: null, avisRetour: null, cercles: null, releveA: null, tour: s.tour + 1,
    lien: null, liens: new Map(), concluA: -Infinity });
}

/** « Ton défi s’arrête là… », à la place de la ligne du défi, sur Répondre et l'attente (D-117 point 3 a et b) : même
 *  forme, sans « › » ni geste ; montrée au premier de ces écrans qu'affiche Aujourd'hui, elle y reste jusqu'au premier
 *  geste du joueur, comme le bandeau « Un défi à la fois », puis part. Sur Deviner, elle attend Répondre ou l'attente,
 *  sauf si Deviner l'a prise (`prendreAvisDuRetour`). Jamais sur l'étape d'avant l'état relu (`aJour` faux) : elle y
 *  serait vue un instant, puis perdue si l'étape nouvelle est Deviner. @param {HTMLElement} e @param {boolean} aJour
 *  @returns {HTMLElement} */
function avecLaLigneDeLArret(e, aJour) {
  const s = memoire.suivi;
  if ((s.ligne !== 'due' && s.ligne !== 'montree') || !['repondre', 'en_attendant'].includes(e.dataset.ecran ?? '')) return e;
  if (s.ligne === 'due' && !aJour) return e;
  if (s.ligne === 'due') montrerLaPhrase('montree');
  return poserEnTete(e, h('p', { classe: 'rouvrir ligne-arrete', 'data-ligne': 'defi_arrete' }, t(K.ligneDefi.arrete)));
}

/** La phrase due, montrée ici (`ou`) : elle y reste jusqu'au premier geste du joueur, n'importe où, puis part au dessin
 *  suivant. Le geste est capturé avant d'agir, car il redessine. @param {'montree' | 'nommer'} ou */
function montrerLaPhrase(ou) {
  Object.assign(memoire.suivi, { ligne: ou, ouvert: false, avisRetour: null });
  const partir = () => {
    document.removeEventListener('click', partir, true);
    if (memoire.suivi.ligne === ou) memoire.suivi.ligne = null;
  };
  document.addEventListener('click', partir, true);
}

/** 5.1 du parcours, un compte sans cercle (UX, defi-arrete-lien-cinq-questions-ux.md, question 1) : « Ton défi s’arrête
 *  là… », sous le titre, à la place de « Tu n’es plus dans aucun cercle… » ; montrée au premier dessin où elle est due,
 *  elle part comme sur Répondre (`montrerLaPhrase`). Rien n'est gardé pour plus tard : Répondre et Deviner ne la montrent
 *  pas ensuite. Jamais sur le 5.1 de « Créer » (ecrans/cercles.js, `dessinerNommer`). @returns {HTMLElement | null} */
export function phraseDeLArretSurNommer() {
  const s = memoire.suivi;
  if (s.ligne === 'due') montrerLaPhrase('nommer');
  if (s.ligne !== 'nommer') return null;
  return h('p', { classe: 'p', 'data-ligne': 'defi_arrete' }, t(K.ligneDefi.arrete));
}

/** Une ligne en tête de Répondre et de l'attente : sous l'en-tête, qui porte à sa droite la ligne de la révélation (E3 ;
 *  ecrans/aujourdhui.js, depuis le 24 décembre 2026, lot A) ; sans en-tête (l'écran provisoire), sous la ligne de la
 *  révélation s'il y en a une, sinon en premier. @param {HTMLElement} e @param {HTMLElement} ligne @returns {HTMLElement} */
function poserEnTete(e, ligne) {
  const corps = e.querySelector('.corps');
  if (corps === null) return e;
  const avant = corps.querySelector(':scope > .hd') ?? corps.querySelector(':scope > .rouvrir');
  if (avant !== null) avant.after(ligne);
  else corps.insertBefore(ligne, corps.firstChild);
  return e;
}

/** La ligne « Défi de {pseudo} à finir › » (mots-etape2.md, partie 5), posée en tête de Répondre et de l'attente
 *  (`poserEnTete`) ; sans défi, celle du défi arrêté, s'il y a lieu. Rend l'écran. `aJour` : l'étape dessinée est celle
 *  de l'état relu. @param {Vue} vue @param {Gestes} g @param {HTMLElement} e @param {boolean} aJour */
export function avecLaLigneDuDefi(vue, g, e, aJour) {
  const c = vue.affichage.choix;
  const defi = c.ecran === 'jeu' && defiAffiche(vue) !== null ? c.defi : null;
  if (defi === null) return avecLaLigneDeLArret(e, aJour);
  // Sur Répondre, l'attente et l'écran provisoire, pas sur leurs écrans de passage (comme la ligne de la révélation,
  // ecrans/aujourdhui.js). Plus sur Deviner : elle y coûtait 50 px sur un écran qui n'en a plus, et le défi, trois
  // textes dans un autre cercle, couperait la manche ; Répondre vient juste après, et l'invitation vaut 7 jours (revue de
  // code du lot A, constat 2 ; lotA-revue-reponses-ux.md, 2 b, qui modifie D-117, point 3 a) ; le défi ne s'ouvre que
  // depuis Répondre ou l'attente (UX, defi-arrete-sur-deviner-ux.md).
  if (!['repondre', 'en_attendant', 'aujourdhui'].includes(e.dataset.ecran ?? '')) return e;
  const ligne = h('button', {
    type: 'button', classe: 'rouvrir', 'aria-label': remplir(K.ligneDefi.lu, { pseudo: defi.invitant.pseudo }),
    'data-ligne': 'defi',
    geste: () => {
      memoire.defiOuvert = true;
      g.rendre();
      void ouvrirLeDefi(vue, g);
    },
  }, remplir(K.ligneDefi.texte, { pseudo: defi.invitant.pseudo }));
  return poserEnTete(e, ligne);
}
