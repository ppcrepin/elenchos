// @ts-check
// Le point d'entrée de l'application (étape 1, travail E ; étape 2, travail 2-0) : il lit l'appareil et le trousseau,
// demande l'état au serveur, choisit l'écran (ecran.js) et redessine tout à chaque changement (ecrans.js ;
// DECISIONS-TECHNIQUES 1.2 et 1.3).
//
// Ce que fait ce fichier, et rien de plus :
// - la mémoire de l'application : le dernier état reçu, l'issue du dernier échange (le réseau, N18), l'onglet ouvert,
//   le lien d'invitation qui vient d'arriver ;
// - relire l'état à l'ouverture, au retour au premier plan, au toucher d'un message, au retour du réseau, et après
//   chaque geste qui le change (CONTRAT.md, 2.1) ;
// - les gestes communs : la connexion avec Apple (CONTRAT.md, 2.5), et l'accord d'iOS pour le message de 18h,
//   demandé seulement après un toucher (2.13), puis le jeton d'appareil envoyé, et renvoyé à chaque ouverture.
// Chaque écran a ses propres gestes, dans son module (ecrans/). Rien n'est gardé dans le téléphone, sauf le jeton de
// session dans le trousseau (P-11) ; aucune trace écrite.
// Le lien universel reçu d'iOS (travail 2-11 ; `natif.surAdresseRecue`) se lit avec `jetonDuLien` (ecran.js) et se
// range dans `memoire.lien` ; l'écran « lien » le consomme (2-2). Toute autre adresse est ignorée (CONTRAT.md, partie 4).

import * as client from './client.js';
import { butConnexion, choisirEcran, jetonDuLien } from './ecran.js';
import { charger, dessiner, oublierLaSession, oublierLeParcours, oublierLesFinsDEffacement } from './ecrans.js';
import * as natif from './natif.js';
import { TEXTES } from './textes.js';

/** @typedef {import('./ecran.js').ReponseEtat} ReponseEtat */
/** @typedef {import('./ecran.js').Reseau} Reseau */
/** @typedef {import('./ecrans/type.js').Vue} Vue */
/** @typedef {import('./ecrans/type.js').Gestes} Gestes */
/** @typedef {import('./onglets.js').Onglet} Onglet */
/** @typedef {import('../src/contrat.ts').CodeErreur} CodeErreur */

const C = TEXTES.commun;
const K = TEXTES.compte.connexion;

// Le signal attendu par secours.js : le script a démarré.
document.documentElement.dataset.demarre = 'oui';

const memoire = {
  /** @type {import('./ecran.js').Appareil} */
  appareil: 'iphone',
  fabrication: 0,
  /** La dernière réponse de `GET /api/etat` qui a abouti. @type {ReponseEtat | null} */
  etat: null,
  /** @type {{ horloge: import('../src/contrat.ts').Horloge, recuA: number } | null} */
  horloge: null,
  /** @type {Reseau} */
  reseau: 'ok',
  /** Le jeton d'un lien d'invitation qui vient d'arriver, pas encore ouvert. @type {string | null} */
  lien: null,
  /** @type {Onglet} */
  onglet: 'aujourdhui',
  /** Le jeton d'appareil a été envoyé depuis l'ouverture de l'application. */
  abonnementEnvoye: false,
  /** La session que disait le dernier état relu, sous le jeton actuel ; null juste après un jeton rangé (inconnue). Si
   *  l'état suivant en dit une autre sans geste d'ici, la session a disparu (échue, effacée ailleurs).
   *  @type {'aucune' | 'provisoire' | 'compte' | null} */
  sessionVue: null,
  /** Compte les changements de jeton (rangé ou oublié), avant l'écriture du trousseau et encore après : un état lu sous
   *  l'ancien jeton n'est pas gardé (seconde revue de code du 23 décembre 2026, constat 6). */
  jetons: 0,
};

/** @type {Omit<Vue, 'affichage'>} */
const vue = {
  etat: null,
  horloge: null,
  occupe: false,
  avis: null,
  message: { disponible: false, accord: null, abonne: false, avis: null },
};

/** @type {string | null} */
let ecranAffiche = null;

/** Le titre de l'écran a reçu la main, et personne n'a rien touché depuis : seul ce titre-là la reprend au dessin suivant.
 *  Sur iPhone, toucher un bouton ne lui donne pas le focus : sans cette marque, VoiceOver remonterait au titre à chaque
 *  choix (seconde revue de code du 23 décembre 2026, constat 2). */
let titreTenu = false;
document.addEventListener('focusin', (e) => {
  titreTenu = e.target instanceof HTMLElement && e.target.matches('#application h1, #application h2');
}, true);
for (const n of ['pointerdown', 'keydown', 'click']) document.addEventListener(n, () => { titreTenu = false; }, true);

function affichage() {
  return choisirEcran({
    appareil: memoire.appareil,
    fabrication: memoire.fabrication,
    fabricationMinimale: client.fabricationMinimale(),
    etat: memoire.etat,
    reseau: memoire.reseau,
    lien: memoire.lien,
    onglet: memoire.onglet,
  });
}

/** @returns {Vue} */
function vueEntiere() {
  vue.etat = memoire.etat !== null && memoire.etat.ok ? memoire.etat.donnees : null;
  vue.horloge = memoire.horloge;
  vue.message.disponible = vue.etat !== null && vue.etat.message.disponible;
  return { ...vue, affichage: affichage() };
}

function rendre() {
  const racine = document.getElementById('application');
  if (!racine) return;
  const v = vueEntiere();
  // Le titre de l'écran avait la main (VoiceOver le lisait), et rien n'a été touché depuis (`titreTenu`) : le nouveau
  // dessin la lui rend, sinon elle partirait avec l'écran remplacé (revue de code du 23 décembre 2026, constat 2 ; tous
  // les écrans). Après un choix, la main reste où le doigt l'a laissée (seconde revue, constat 2).
  const titreAvant = racine.querySelector('h1, h2');
  const titreActif = titreTenu && titreAvant !== null && document.activeElement === titreAvant;
  racine.replaceChildren(dessiner(v, gestes));
  const nom = v.affichage.choix.ecran + (v.affichage.choix.ecran === 'jeu' ? `:${v.affichage.choix.onglet}` : '');
  if (nom !== ecranAffiche || titreActif) {
    ecranAffiche = nom;
    const titre = racine.querySelector('h1, h2');
    if (titre instanceof HTMLElement) titre.focus();
  }
}

/** Le message d'une erreur commune (CONTRAT.md, partie 6). @param {CodeErreur} code */
function messageErreur(code) {
  return code === 'trop_de_demandes' ? C.erreurs.tropDeDemandes : C.erreurs.neutre;
}

/** Relit l'état, puis ce que l'écran montre : à l'ouverture, au retour au premier plan, après un message touché,
 *  après une connexion, au retour du réseau. */
async function actualiser() {
  vue.occupe = true;
  rendre();
  const jetons = memoire.jetons;
  const r = await client.appeler('GET /api/etat', null);
  // Le jeton a changé pendant la lecture : cet état est celui de l'ancien, et rien n'en est gardé. Le geste qui a
  // changé le jeton mène lui-même la suite (une relecture, ou son écran de fin, comme « C'est effacé. »).
  if (jetons !== memoire.jetons) {
    vue.occupe = false;
    rendre();
    return;
  }
  if (r.joint && r.reponse.ok) {
    // Une session échue, effacée ailleurs ou refusée : rien de l'ancien compte ne reste à l'écran du suivant (P-11).
    // Disparue sans geste d'ici, elle emporte aussi le parcours en cours, et l'abonnement de l'appareil sera renvoyé à
    // la prochaine connexion (comme `oublierJeton`).
    const session = r.reponse.donnees.session;
    const avant = memoire.sessionVue;
    memoire.sessionVue = session;
    if (session === 'aucune') oublierLesFinsDEffacement();
    if (avant !== null && avant !== 'aucune' && session !== avant) {
      oublierLaSession({ parcours: true });
      memoire.abonnementEnvoye = false;
      vue.message.abonne = false;
    } else if (session !== 'compte') oublierLaSession();
    memoire.etat = r.reponse;
    memoire.horloge = { horloge: r.reponse.horloge, recuA: performance.now() };
    memoire.reseau = 'ok';
  } else {
    memoire.reseau = navigator.onLine ? 'injoignable' : 'hors_ligne';
  }
  vue.occupe = false;
  rendre();
  await charger(vueEntiere(), gestes);
  rendre();
  if (vue.etat !== null && vue.etat.session === 'compte') await preparerMessage();
}

/** @param {Onglet} o */
function choisirOnglet(o) {
  memoire.onglet = o;
  rendre();
  void charger(vueEntiere(), gestes).then(rendre);
}

// ---------------------------------------------------------------------------------------------------------------
// La connexion avec Apple (CONTRAT.md 2.5)

async function connexionApple() {
  if (vue.occupe) return;
  vue.occupe = true;
  vue.avis = null;
  rendre();
  try {
    vue.avis = await connecter();
  } catch {
    vue.avis = C.erreurs.neutre;
  } finally {
    vue.occupe = false;
    rendre();
  }
}

/** La connexion, de bout en bout. Rend l'avis à montrer, ou null. Le vérificateur ne vit que dans cette fonction. */
async function connecter() {
  const { verificateur, defi } = await natif.verificateur();
  const debut = await client.appeler('POST /api/connexion/debut', { voie: 'apple', but: butConnexion(memoire.etat), defi });
  if (!debut.joint) return C.reseau.injoignable;
  if (!debut.reponse.ok) return apresErreur(debut.reponse.erreur);
  if (debut.reponse.donnees.voie !== 'apple') return C.erreurs.neutre;

  const feuille = await natif.connexionApple(debut.reponse.donnees.nonce);
  if (feuille.issue === 'annule') return null;
  if (feuille.issue === 'echec') return C.erreurs.neutre;

  const fin = await client.appeler('POST /api/connexion/apple', { jetonIdentite: feuille.jetonIdentite, verificateur });
  if (!fin.joint) return C.reseau.injoignable;
  if (!fin.reponse.ok) {
    if (fin.reponse.erreur === 'connexion_expiree') return K.expiree;
    return apresErreur(fin.reponse.erreur);
  }
  const resultat = fin.reponse.donnees;
  switch (resultat.etat) {
    case 'connecte':
      await changerJeton(resultat.jeton);
      await actualiser();
      return null;
    case 'compte_inconnu':
      return K.compteInconnu;
    case 'connexion_echouee':
      return K.echouee;
    default:
      // Les autres refus (cercle complet, pseudo pris, refus de Google…) ont leurs écrans avec 2-3.
      return C.erreurs.neutre;
  }
}

/** Après une erreur du contrat : relire l'état quand l'étape a changé, sinon un message. @param {CodeErreur} code */
async function apresErreur(code) {
  if (code === 'etape_incorrecte' || code === 'non_connecte' || code === 'mise_a_jour_requise') {
    await actualiser();
    return null;
  }
  return messageErreur(code);
}

// ---------------------------------------------------------------------------------------------------------------
// Le message de 18h (CONTRAT.md 2.13)

/** Pour un compte : lire l'accord d'iOS, sans rien demander ; s'il est déjà donné, renvoyer le jeton d'appareil une
 *  fois par ouverture (iOS peut le changer). */
async function preparerMessage() {
  if (!vue.message.disponible) return;
  try {
    vue.message.accord = await natif.accordMessages();
  } catch {
    vue.message.accord = 'a_demander';
  }
  rendre();
  if (vue.message.accord === 'accorde' && !memoire.abonnementEnvoye) await abonner(false);
}

/** Le toucher sur « Recevoir le message de 18h » : la seule demande d'accord à iOS. */
async function recevoirMessage() {
  if (vue.occupe) return;
  vue.occupe = true;
  vue.message.avis = null;
  rendre();
  try {
    vue.message.accord = await natif.demanderAccordMessages();
    if (vue.message.accord === 'accorde') await abonner(true);
  } catch {
    vue.message.avis = C.erreurs.neutre;
  } finally {
    vue.occupe = false;
    rendre();
  }
}

/** Envoie le jeton d'appareil au serveur. @param {boolean} dire montrer un avis en cas d'échec */
async function abonner(dire) {
  try {
    const jeton = await natif.jetonAppareil();
    const r = await client.appeler('POST /api/abonnement', { jeton });
    if (!r.joint) {
      if (dire) vue.message.avis = C.reseau.injoignable;
    } else if (r.reponse.ok) {
      memoire.abonnementEnvoye = true;
      vue.message.abonne = true;
    } else if (dire) {
      vue.message.avis = messageErreur(r.reponse.erreur);
    }
  } catch {
    if (dire) vue.message.avis = C.erreurs.neutre;
  }
  rendre();
}

/** Le lien reçu a été ouvert jusqu'au bout de ce qu'il donne (travail 2-2) : l'écran « lien » le rend, et l'état choisit
 *  de nouveau l'écran. Rien n'en reste dans le téléphone. */
function oublierLien() {
  memoire.lien = null;
}

/** Ranger le jeton d'un compte retrouvé par l'accueil (la connexion d'ici, `connecter`) : ce que les écrans gardaient de
 *  l'ancienne session s'efface, parcours compris (`oublierLaSession`, ecrans.js), avant le jeton rangé, et encore après :
 *  rien de lu pendant l'écriture du trousseau ne reste (revue de code du 23 décembre 2026, constat 4). @param {string} jeton */
async function changerJeton(jeton) {
  oublierLaSession({ parcours: true });
  memoire.sessionVue = null;
  memoire.jetons += 1;
  await client.changerJeton(jeton);
  memoire.jetons += 1;
  oublierLaSession({ parcours: true });
  // Un abonnement de l'appareil par session : il repart pour celle-ci (seconde revue de code, constat 4).
  memoire.abonnementEnvoye = false;
  vue.message.abonne = false;
}

/** Ranger le jeton d'une session neuve pour le parcours qui la demande (la session provisoire du défi, travail 2-2 ; le
 *  compte créé ou retrouvé, 2-3) : la même chose, sauf le parcours lui-même, qui continue. @param {string} jeton */
async function rangerJeton(jeton) {
  oublierLaSession();
  memoire.sessionVue = null;
  memoire.jetons += 1;
  await client.changerJeton(jeton);
  memoire.jetons += 1;
  oublierLaSession();
  memoire.abonnementEnvoye = false;
  vue.message.abonne = false;
}

/** Oublier la session (après « Tout effacer » ou la déconnexion, travail 2-9) : le jeton part de la mémoire et du
 *  trousseau, et l'abonnement de cet appareil sera renvoyé à la prochaine connexion. */
async function oublierJeton() {
  oublierLaSession();
  memoire.sessionVue = 'aucune';
  memoire.jetons += 1;
  await client.oublierJeton();
  memoire.jetons += 1;
  oublierLaSession();
  memoire.abonnementEnvoye = false;
  vue.message.abonne = false;
}

/** « Créer mon cercle », à l'accueil (revue de code du 21 décembre 2026, A1 ; D-075) : le serveur tire un lien de
 *  créateur (`POST /api/creer`), que l'écran « lien » ouvre aussitôt, comme un lien reçu ; le parcours du créateur suit
 *  (onboarding.md, parcours de Thomas). Le jeton ne vit que dans la mémoire du script (P-11). */
async function creerMonCercle() {
  if (vue.occupe) return;
  vue.occupe = true;
  vue.avis = null;
  rendre();
  /** @type {string | null} */
  let jeton = null;
  try {
    const r = await client.appeler('POST /api/creer', null);
    if (!r.joint) vue.avis = C.reseau.injoignable;
    else if (r.reponse.ok) jeton = r.reponse.donnees.jeton;
    else vue.avis = messageErreur(r.reponse.erreur);
  } catch {
    vue.avis = C.erreurs.neutre;
  } finally {
    vue.occupe = false;
  }
  if (jeton === null) {
    rendre();
    return;
  }
  memoire.lien = jeton;
  rendre();
  await charger(vueEntiere(), gestes);
  rendre();
}

/** @type {Gestes} */
const gestes = {
  actualiser, rendre, appeler: client.appeler, choisirOnglet, connexionApple, recevoirMessage, messageErreur, oublierLien, rangerJeton,
  oublierJeton, creerMonCercle,
};

// ---------------------------------------------------------------------------------------------------------------
// Le lien d'invitation reçu d'iOS (CONTRAT.md, 2.2 et partie 4)

/** Une adresse donnée par iOS : seul un lien `…/invitation#lien={jeton}` est retenu, par son jeton ; il remplace un
 *  lien arrivé plus tôt et pas encore ouvert. Rien n'est gardé dans le téléphone. @param {string} adresse */
function adresseRecue(adresse) {
  const jeton = jetonDuLien(adresse);
  if (jeton === null) return;
  // Sans session, un lien touché de nouveau repart du texte, rien de choisi : l'iPhone a pu changer de main (seconde
  // revue de code du 23 décembre 2026, constat 3). Avec une session, le parcours en cours est celui de son titulaire.
  if (vue.etat === null || vue.etat.session === 'aucune') oublierLeParcours();
  memoire.lien = jeton;
  rendre();
  void charger(vueEntiere(), gestes).then(rendre);
}

// ---------------------------------------------------------------------------------------------------------------
// Le démarrage

function montrerSecours() {
  const application = document.getElementById('application');
  const secours = document.getElementById('secours');
  if (application) application.hidden = true;
  if (secours) secours.hidden = false;
}

async function demarrer() {
  const infos = await natif.appareil();
  memoire.appareil = infos.appareil;
  memoire.fabrication = infos.fabrication;
  // Sur un Mac, N2 et le compteur (qui compte le Mac sous « ipad », CONTRAT.md 2.1). Sur un iPad, le jeu démarre comme
  // sur l'iPhone (ecran.js, ligne 1 du tableau) : rien n'est compté.
  if (memoire.appareil === 'mac') {
    rendre();
    const serveur = client.adresseServeur();
    if (serveur) {
      client.configurer({ serveur, fabrication: memoire.fabrication, jeton: null });
      await client.appeler('POST /api/compteur', { sorte: 'ipad' });
    }
    return;
  }
  const serveur = client.adresseServeur();
  if (!serveur) throw new Error('adresse_serveur');
  client.configurer({ serveur, fabrication: memoire.fabrication, jeton: await natif.lireJeton() });
  natif.surRetourPremierPlan(() => void actualiser());
  natif.surToucherMessage(() => void actualiser());
  natif.surAdresseRecue(adresseRecue);
  window.addEventListener('online', () => void actualiser());
  window.addEventListener('offline', () => { memoire.reseau = 'hors_ligne'; rendre(); });
  await actualiser();
}

demarrer().catch(montrerSecours);
