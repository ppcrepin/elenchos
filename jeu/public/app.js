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
//
// La porte web (D-094 ; docs/etape-6/android-construction.md). Dans la page servie à /jouer/, `natif.js` est
// web/natif-web.js (la table d'import de la page, C1) : son `appareil` rend aussi `web`, les gestes du navigateur.
// L'application prend alors un autre démarrage (`demarrerDansLeNavigateur`), et quelques gestes une branche à eux, en
// tête de fonction (`if (gestes.web)`) : le chemin de l'iPhone, dessous, ne change pas. Dans l'application, `web`
// n'existe pas, et rien de ce qui suit « porte web » ne s'exécute.

import * as client from './client.js';
import { butConnexion, choisirEcran, jetonDuLien } from './ecran.js';
import { charger, dessiner, oublierLaSession, oublierLeParcours, oublierLesFinsDEffacement } from './ecrans.js';
import { finirLeRetourDeGoogle, preparerLeRetourDeGoogle } from './ecrans/compte.js';
import { phrasesDuMessage, rendreLeBoutonDuMessage } from './ecrans/repondre.js';
import { ajusterApresLeDessin, oublierUneRevelationPassee } from './ecrans/revelation.js';
import * as natif from './natif.js';
import { TEXTES } from './textes.js';

/** @typedef {import('./ecran.js').ReponseEtat} ReponseEtat */
/** @typedef {import('./ecran.js').Reseau} Reseau */
/** @typedef {import('./ecrans/type.js').Vue} Vue */
/** @typedef {import('./ecrans/type.js').Gestes} Gestes */
/** @typedef {import('./onglets.js').Onglet} Onglet */
/** @typedef {import('../src/contrat.ts').CodeErreur} CodeErreur */
/** @typedef {import('./ecran.js').Appareil} Appareil */
/** @typedef {import('./ecrans/type.js').PorteWeb} PorteWeb */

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
  /** La porte web : la demande d'accord à Chrome attend sa réponse. */
  accordEnCours: false,
  /** La porte web : le retrait de l'abonnement du navigateur, après une session disparue (`retirerApresDisparition`),
   *  tant qu'il n'est pas fini ; un abonnement demandé entre-temps l'attend (`abonnerLeNavigateur`).
   *  @type {Promise<void> | null} */
  retrait: null,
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
  // La porte web : le message suit la clé d'envoi du serveur (C5) et ce que sait le navigateur.
  if (gestes.web) vue.message.disponible = vue.etat !== null && cleWeb(vue.etat) !== null && gestes.web.messagesPossibles();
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
  // Un titre à dix titulaires se serre avant d'être peint (D-112 ; ecrans/revelation.js).
  ajusterApresLeDessin();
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
  /** La session a disparu sans geste d'ici : sur la porte web, l'abonnement du navigateur part, l'écran dessiné. */
  let disparue = false;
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
      disparue = true;
    } else if (session !== 'compte') oublierLaSession();
    memoire.etat = r.reponse;
    memoire.horloge = { horloge: r.reponse.horloge, recuA: performance.now() };
    // Une révélation chargée avant le dernier 18h se ferme ; l'état dit s'il en ouvre une autre (ecrans/revelation.js).
    oublierUneRevelationPassee(r.reponse.horloge);
    memoire.reseau = 'ok';
  } else {
    memoire.reseau = navigator.onLine ? 'injoignable' : 'hors_ligne';
  }
  vue.occupe = false;
  rendre();
  // La porte web : l'état rangé et l'écran dessiné, l'abonnement du navigateur part, sans faire attendre l'écran. Dans
  // l'application, `web` n'existe pas : rien ne part.
  if (disparue && gestes.web) retirerApresDisparition(gestes.web, jetons, memoire.sessionVue === 'aucune');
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
  if (gestes.web) { await recevoirDansLeNavigateur(gestes.web); return; }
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
  if (gestes.web) { await abonnerLeNavigateur(gestes.web, dire); return; }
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
 *  de nouveau l'écran. Rien n'en reste dans le téléphone. `attendu` : le lien que le geste a ouvert, pris avant son
 *  échange ; seul celui-là part. Un autre lien, touché pendant l'échange, reste, et s'ouvre à son tour (revue de code de
 *  l'intégration 1, constat 5). @param {string | null} attendu */
function oublierLien(attendu) {
  if (memoire.lien === attendu) memoire.lien = null;
}

/** Ranger le jeton d'un compte retrouvé par l'accueil (la connexion d'ici, `connecter`) : ce que les écrans gardaient de
 *  l'ancienne session s'efface, parcours compris (`oublierLaSession`, ecrans.js), avant le jeton rangé, et encore après :
 *  rien de lu pendant l'écriture du trousseau ne reste (revue de code du 23 décembre 2026, constat 4). @param {string} jeton */
async function changerJeton(jeton) {
  // L'écran de fin d'un effacement, même un refus gardé jusqu'à « Fermer », n'est pas celui de la nouvelle session
  // (revue de code de « Rien n'a été effacé », constat 3).
  oublierLesFinsDEffacement({ nouvelleSession: true });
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
  oublierLesFinsDEffacement({ nouvelleSession: true });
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
 *  trousseau, et l'abonnement de cet appareil sera renvoyé à la prochaine connexion. `toutLeNavigateur` : « Me
 *  déconnecter », touché et confirmé (D-109 ; C6). Dans l'application, il ne change rien (règle 0).
 *  @param {{ toutLeNavigateur?: boolean }} [o] */
async function oublierJeton(o = {}) {
  const ici = client.jetonActuel();
  const toutLeNavigateur = o.toutLeNavigateur === true;
  // La porte web, « Me déconnecter » : le jeton rangé, lu avant qu'il parte, pour fermer aussi sa session au serveur
  // s'il n'est pas celui de cette page (revue de code de D-109, constat 4). Dans l'application, rien n'est lu.
  const range = toutLeNavigateur && gestes.web ? await natif.lireJeton().catch(() => null) : null;
  oublierLaSession();
  memoire.sessionVue = 'aucune';
  memoire.jetons += 1;
  await client.oublierJeton({ toutLeNavigateur });
  memoire.jetons += 1;
  oublierLaSession();
  memoire.abonnementEnvoye = false;
  vue.message.abonne = false;
  // La porte web : l'abonnement de ce navigateur part aussi (le serveur a retiré le sien, C7), et la marque du garde-fou
  // avec lui (`desabonner`). « Me déconnecter » le retire toujours : le geste vaut pour tout le navigateur, et
  // `client.oublierJeton` vient d'effacer le jeton rangé, quel qu'il soit. Sans ce geste, pas si le stockage range le
  // jeton d'une autre session, comme dans `retirerApresDisparition` : après un `non_connecte`, `client.oublierJeton`
  // laisse celui d'un autre onglet ou de l'icône installée, et l'abonnement est le sien. Dans l'application, `web`
  // n'existe pas : rien n'est lu.
  if (gestes.web) {
    // Une seconde fermeture, avec ce jeton : elle ne fait pas attendre l'écran, et le serveur répond `ok` même si la
    // session n'existe plus. L'autre page suit à son retour, comme sans elle (C6).
    if (range !== null && range !== ici) void client.appeler('POST /api/deconnexion', null, { jeton: range });
    const reste = toutLeNavigateur ? null : await natif.lireJeton().catch(() => null);
    if (reste === null || reste === ici) await gestes.web.desabonner().catch(() => undefined);
  }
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
  // La porte web : web/natif-web.js rend aussi ses gestes ; natif.js, jamais.
  const web = /** @type {{ web?: PorteWeb }} */ (infos).web;
  if (web) { await demarrerDansLeNavigateur(/** @type {{ appareil: Appareil, fabrication: number }} */ (infos), web); return; }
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

// ---------------------------------------------------------------------------------------------------------------
// La porte web (D-094 ; docs/etape-6/android-construction.md, C1 à C11) : rien de ce qui suit ne tourne dans
// l'application.

/** Chrome peut réduire sa fenêtre d'accord à une petite icône dans la barre d'adresse : au bout de ce temps sans
 *  réponse, la ligne qui dit où toucher (UX). */
const RIEN_AFFICHE_MS = 5000;

/** La clé publique d'envoi du serveur (C5 : `message.cleWeb`, posée quand les deux clés VAPID le sont), ou null.
 *  `natif-web.js` vérifie ses 65 octets avant de la donner à Chrome. @param {import('../src/contrat.ts').Etat} etat */
function cleWeb(etat) {
  return etat.message.cleWeb ?? null;
}

/**
 * Le démarrage dans un navigateur. Un iPhone ou un iPad : la page d'invitation du serveur, qui mène à l'application
 * (C2). Un ordinateur : N2, sans échange. Android : comme l'application, avec la porte web dans chaque échange (C3),
 * puis, si la page revient de chez Google, la fin de la connexion (C6).
 * @param {{ appareil: Appareil, fabrication: number }} infos @param {PorteWeb} web
 */
async function demarrerDansLeNavigateur(infos, web) {
  gestes.web = web;
  memoire.appareil = infos.appareil;
  memoire.fabrication = infos.fabrication;
  if (infos.appareil === 'iphone' || infos.appareil === 'ipad') {
    web.versLApplication();
    return;
  }
  if (infos.appareil === 'ordinateur') {
    rendre();
    return;
  }
  const serveur = client.adresseServeur();
  if (!serveur) throw new Error('adresse_serveur');
  // Lu avant tout : l'adresse redevient /jouer/, sans le code.
  const google = web.retourDeGoogle();
  if (google !== null) preparerLeRetourDeGoogle(google);
  client.configurer({ serveur, fabrication: memoire.fabrication, jeton: await natif.lireJeton(), porte: 'web' });
  natif.surRetourPremierPlan(() => void auPremierPlan(web));
  // Une page qui entend le stockage se vider (deux pages visibles ensemble, par exemple) suit tout de suite, si elle tient
  // encore un jeton (C6 ; revue de code de D-109, constat 5). Une page sans jeton (l'accueil, une connexion en cours) ne
  // bouge pas. Le pont en ligne avant l'intégration 1 (`38fffe7`) n'a pas ce geste : pendant le chevauchement d'une mise
  // en ligne, une page peut le prendre avec cet app.js ; elle ne suit alors pas, comme avant (revue du troisième tour de
  // l'intégration 1, constat 1).
  if (typeof web.surJetonRetire === 'function') web.surJetonRetire(() => { if (client.jetonActuel() !== null) void suivreLaDeconnexion(); });
  natif.surToucherMessage(() => void actualiser());
  natif.surAdresseRecue(adresseRecue);
  window.addEventListener('online', () => void actualiser());
  window.addEventListener('offline', () => { memoire.reseau = 'hors_ligne'; rendre(); });
  await actualiser();
  if (google !== null) await finirLeRetourDeGoogle(vueEntiere(), gestes, google);
}

/** « Recevoir le message de 18h », dans un navigateur : l'accord de Chrome, puis l'abonnement. L'écran ne se fige pas en
 *  attendant Chrome, qui peut ne jamais répondre si sa fenêtre est réduite. Au bout de 5 secondes, la ligne qui dit où
 *  toucher, celle de l'onglet ou celle de l'icône (`phrasesDuMessage`) ; elle part à la réponse, comparée à la phrase
 *  vraiment posée. Une réponse « à demander » (le bandeau de Chrome ignoré) rend le bouton du bloc (UX,
 *  message-18h-depuis-l-icone-ux.md, point 4). @param {PorteWeb} web */
async function recevoirDansLeNavigateur(web) {
  if (memoire.accordEnCours) return;
  memoire.accordEnCours = true;
  vue.message.avis = null;
  rendre();
  const posee = phrasesDuMessage(web).rienAffiche;
  const rien = setTimeout(() => { vue.message.avis = posee; rendre(); }, RIEN_AFFICHE_MS);
  try {
    vue.message.accord = await natif.demanderAccordMessages();
    clearTimeout(rien);
    if (vue.message.avis === posee) vue.message.avis = null;
    if (vue.message.accord === 'a_demander') rendreLeBoutonDuMessage();
    if (vue.message.accord === 'accorde') await abonnerLeNavigateur(web, true);
  } catch {
    vue.message.avis = C.erreurs.neutre;
  } finally {
    clearTimeout(rien);
    memoire.accordEnCours = false;
    rendre();
  }
}

/**
 * Une session disparue sans geste d'ici (échue, effacée depuis un autre appareil) : le serveur a retiré son abonnement
 * avec elle (C7), et celui du navigateur part aussi, comme à « Me déconnecter » (revue de code de l'intégration du 24
 * décembre 2026, constat 3). Si l'état la dit `aucune`, le jeton rangé, s'il est encore celui de cette page, part
 * d'abord : c'est la règle du `non_connecte` (C6 ; revue de code de D-109, constat 1). Une autre page qui tenait une
 * autre session suit alors, au lieu de jouer sans message de 18h. Le jeton mort part aussi de la mémoire de la page,
 * dans tous les cas : plus aucune demande ne le porte. Une session qui change de sorte sous le même jeton
 * (`provisoire`, puis `compte`, puis `provisoire` si l'entrée d'un invité est refusée) vit : son jeton reste. L'état est déjà rangé et l'écran dessiné : le retrait, 5 secondes au
 * plus, ne les fait pas attendre ; un abonnement demandé entre-temps attend sa fin (`memoire.retrait`). Rien ne part
 * (revue des corrections, constats A et B) :
 * - si le jeton a changé ici depuis la lecture de l'état : la nouvelle session mène sa suite, son abonnement compris ;
 * - si le stockage du navigateur range un autre jeton que celui de cette page : un autre onglet, ou l'icône installée,
 *   y a ouvert une session. Ils partagent le stockage, le service worker et donc l'abonnement, qui est le sien.
 * @param {PorteWeb} web @param {number} jetons le compte des jetons à la lecture de l'état
 * @param {boolean} morte l'état lu dit `aucune` : le jeton ne vaut plus rien
 */
function retirerApresDisparition(web, jetons, morte) {
  const ici = client.jetonActuel();
  const retrait = (memoire.retrait ?? Promise.resolve()).then(async () => {
    const range = await natif.lireJeton().catch(() => null);
    if (jetons !== memoire.jetons) return;
    if (morte && ici !== null) {
      if (range === ici) await natif.effacerJeton().catch(() => undefined);
      // Le jeton mort part aussi de la mémoire de la page (seconde revue de code de D-109, constat E) : plus aucune
      // demande ne le porte, et une page sans jeton ne suit plus rien. Même si le stockage range celui d'une autre
      // session, qui reste. Pas si une nouvelle session est arrivée pendant l'effacement.
      if (jetons === memoire.jetons && client.jetonActuel() === ici) {
        client.lacherJeton();
        memoire.jetons += 1;
      }
    }
    if (range !== null && range !== ici) return;
    await web.desabonner();
  }).catch(() => undefined);
  memoire.retrait = retrait;
  void retrait.then(() => { if (memoire.retrait === retrait) memoire.retrait = null; });
}

/** Le retour au premier plan, dans un navigateur (C6 ; D-109, point 3). Un « Me déconnecter » dans une autre page (un
 *  onglet, la fenêtre de l'icône) a pu vider le stockage : si cette page tient encore une session et que le stockage se
 *  lit sans ranger aucun jeton, elle la quitte aussi (`suivreLaDeconnexion`). Sinon, l'état relu, comme dans
 *  l'application. Une erreur de lecture du stockage ne déconnecte jamais (`navigateurDeconnecte`). Le pont d'avant
 *  l'intégration 1 n'a pas ce geste (voir `demarrerDansLeNavigateur`) : l'état est alors relu, comme avant.
 *  @param {PorteWeb} web */
async function auPremierPlan(web) {
  if (client.jetonActuel() !== null && typeof web.navigateurDeconnecte === 'function' && web.navigateurDeconnecte()) await suivreLaDeconnexion();
  else await actualiser();
}

/**
 * Le navigateur est déconnecté, et cette page tient encore une session (à son retour au premier plan, ou tout de suite si
 * elle entend le stockage se vider, `surJetonRetire`) : elle fait ce que ferait sa prochaine ouverture à froid, qui ne
 * trouverait aucun jeton. L'écran du jeu part tout de suite (l'état oublié : l'écran d'attente, puis
 * l'accueil ; sans réseau, l'écran du réseau, jamais le jeu) ; la session est fermée au serveur si possible, sans faire
 * attendre l'écran, avec le jeton que la page vient d'oublier. Rien n'est touché dans le stockage, ni l'abonnement du
 * navigateur, ni la marque du garde-fou : la page qui a vidé le stockage s'en est chargée, et une autre a pu y ranger
 * depuis une nouvelle session.
 */
async function suivreLaDeconnexion() {
  // Ceinture (revue de code de D-109, constat 3) : `actualiser`, plus bas, oublie déjà ce que les écrans gardent de la
  // session ; le parcours (le défi, la connexion) est oublié plus tard par un lien touché sans session (`adresseRecue`),
  // par « J'ai déjà un compte », ou par la connexion suivante (`changerJeton`). Ici, il part avant tout toucher.
  oublierLaSession({ parcours: true });
  memoire.sessionVue = 'aucune';
  // Une lecture de l'état partie avec l'ancien jeton, et revenue après celle-ci, est écartée (`actualiser`) : sans cette
  // ligne, le jeu revient à l'écran d'une page sans jeton (test « une lecture de l'état partie avec l'ancien jeton »).
  memoire.jetons += 1;
  const jeton = client.lacherJeton();
  memoire.etat = null;
  // Ceinture : `changerJeton` et `rangerJeton` les remettent aussi à zéro à chaque nouvelle session, et rien ne les lit
  // à l'accueil.
  memoire.abonnementEnvoye = false;
  vue.message.abonne = false;
  // Ceinture : le premier dessin d'`actualiser` le fait aussi, dans le même tour. Le jeu quitte l'écran avant tout
  // échange, même si `actualiser` change un jour.
  rendre();
  if (jeton !== null) void client.appeler('POST /api/deconnexion', null, { jeton });
  await actualiser();
}

/** L'abonnement de ce navigateur, envoyé au serveur (C7) ; renvoyé à chaque ouverture, comme le jeton d'iOS. Le
 *  garde-fou de natif-web.js (un abonnement hors de chez Google) n'est pas un échec : le bloc du message le dit, sans
 *  avis (`messageImpossible`). Un retrait en cours (`retirerApresDisparition`) se finit d'abord : sinon il emporterait
 *  l'abonnement envoyé. @param {PorteWeb} web @param {boolean} dire montrer un avis en cas d'échec */
async function abonnerLeNavigateur(web, dire) {
  const cle = vue.etat !== null ? cleWeb(vue.etat) : null;
  try {
    if (cle === null) throw new Error('cle_web');
    if (memoire.retrait !== null) await memoire.retrait;
    const r = await client.appeler('POST /api/abonnement/web', await web.abonnement(cle));
    if (!r.joint) {
      if (dire) vue.message.avis = C.reseau.injoignable;
    } else if (r.reponse.ok) {
      memoire.abonnementEnvoye = true;
      vue.message.abonne = true;
    } else if (dire) {
      vue.message.avis = messageErreur(r.reponse.erreur);
    }
  } catch {
    if (dire && !web.messageImpossible()) vue.message.avis = C.erreurs.neutre;
  }
  rendre();
}

demarrer().catch(montrerSecours);
