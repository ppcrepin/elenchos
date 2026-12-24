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
import { etatDuSysteme, GARDE_FEUILLE_MS } from './composants.js';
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
  /** L'horloge du dernier état reçu, l'instant de sa réception (`recuA`) et celui de sa demande (`demandeA`), sur
   *  l'horloge monotone (`performance.now()`). Un état demandé avant qu'une réponse en change le contenu peut arriver
   *  après elle : `demandeA` le dit (ecrans/compte.js, `defiAffiche`).
   *  @type {{ horloge: import('../src/contrat.ts').Horloge, recuA: number, demandeA: number } | null} */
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
/** Le nom (`data-ecran`) du dernier écran dessiné. @type {string | null} */
let dernierEcran = null;
/** Le titre de l'écran affiché a déjà pris la main (`rendre`). */
let titrePose = false;

/** Le titre de l'écran a reçu la main, et personne n'a rien touché depuis : seul ce titre-là la reprend au dessin suivant.
 *  Sur iPhone, toucher un bouton ne lui donne pas le focus : sans cette marque, VoiceOver remonterait au titre à chaque
 *  choix (seconde revue de code du 23 décembre 2026, constat 2). */
let titreTenu = false;
document.addEventListener('focusin', (e) => {
  titreTenu = e.target instanceof HTMLElement && e.target.matches('#application h1, #application h2');
}, true);
for (const n of ['pointerdown', 'keydown', 'click']) document.addEventListener(n, () => { titreTenu = false; }, true);

/**
 * Deux touchers rapides sur « Choisir », ou sur le voile d'une feuille : le premier ferme la feuille, le second tombait
 * sur ce qu'elle couvrait, un onglet, un visage, « Passer » (deux-touchers-choisir-ux.md ; revue des tours 2 et 3 du lot
 * A, remarque 7). Pendant `GARDE_FEUILLE_MS` (0,3 s), l'écran entier ignore les touchers, l'écran suivant compris :
 * rien ne se voit, rien n'est annoncé, le défilement reste libre (seuls les touchers sont arrêtés, à leur entrée dans la
 * page). La garde part du toucher qui ferme la feuille, quand la feuille part pendant que ce toucher se traite (son
 * bouton, le voile, « Choisir ») ; sinon du moment où elle part (un redessin, ou la fin d'une attente du réseau ou du
 * partage après le toucher). La feuille part d'un coup, sans animation : la garde ne finit jamais avant sa disparition
 * (lotA-garde-arrivee-serveur-muet-ux.md, partie 1). Un toucher commencé pendant la garde est arrêté en entier, son
 * clic compris, même si le doigt se lève après elle.
 */
let gardeApresFeuille = 0;
/** Le dernier bouton touché, au doigt, au clavier ou avec VoiceOver : celui qui ouvre la feuille, s'il en ouvre une.
 *  @type {Element | null} */
let dernierTouche = null;
/** L'heure du toucher qui se traite, le temps de sa tâche (ses gestes et les dessins qu'ils font aussitôt).
 *  @type {number | null} */
let toucheEnCours = null;
/** L'heure d'un toucher commencé pendant la garde, jusqu'à son clic (un toucher dure moins d'une seconde).
 *  @type {number | null} */
let toucheArreteA = null;
document.addEventListener('pointerdown', () => {
  toucheArreteA = performance.now() < gardeApresFeuille ? performance.now() : null;
}, true);
// Un doigt posé pendant la garde, puis parti en défilement : le navigateur annule son toucher, qu'aucun clic ne suivra.
// Sa marque part avec lui ; sinon un clic sans doigt dans la seconde (clavier, VoiceOver) serait avalé (revue de code
// du cinquième tour du lot A, remarque 10).
document.addEventListener('pointercancel', () => { toucheArreteA = null; }, true);
document.addEventListener('click', (e) => {
  const maintenant = performance.now();
  const arrete = toucheArreteA !== null && maintenant - toucheArreteA < 1000;
  toucheArreteA = null;
  if (maintenant < gardeApresFeuille || arrete) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  dernierTouche = e.target instanceof Element ? e.target.closest('button, a') : null;
  toucheEnCours = maintenant;
  setTimeout(() => { toucheEnCours = null; }, 0);
}, true);
// Le toucher arrêté ne prend pas non plus la main : elle reste sur le bouton qui a ouvert la feuille.
document.addEventListener('mousedown', (e) => { if (performance.now() < gardeApresFeuille) e.preventDefault(); }, true);
// Échap ferme la feuille ouverte, comme son voile : le geste attendu d'une fenêtre modale au clavier, sur la porte web
// comme avec un clavier branché à l'iPhone (revue de code du cinquième tour du lot A, constat 2). C'est le voile qui est
// actionné, par un clic : la garde de 0,3 s part de lui, et la main revient au bouton qui a ouvert, comme au doigt.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || e.defaultPrevented) return;
  const voile = document.querySelector('#application .feuille-fond > .voile');
  if (!(voile instanceof HTMLElement)) return;
  e.preventDefault();
  voile.click();
});

/** Le bouton qui a ouvert la feuille montrée : sa marque (`data-ouvre`, que portent les boutons qui ouvrent une même
 *  feuille, comme « Devine aussi pourquoi » et « Changer »), sinon son nom et son rang parmi ceux du même nom.
 *  @type {{ marque: string | null, nom: string, rang: number } | null} */
let ouvreur = null;
/** La feuille partie, l'écran attend le sien, vide, et son bouton n'y est pas encore : un autre cercle choisi dans « Tes
 *  cercles » (ecrans/cercles.js, `choisirCercle` : l'écran attend le cercle choisi sans montrer l'autre ; lot 7 écrans).
 *  La main revient à ce bouton au premier dessin du même écran qui le porte, si rien n'a été touché entre-temps ; jusque
 *  là, l'écran vide ne la prend pas (intégration 3 : la règle de l'ouvreur du lot A, et l'attente du lot 7 écrans).
 *  @type {{ o: { marque: string | null, nom: string, rang: number }, nom: string } | null} */
let ouvreurAttendu = null;
for (const n of ['pointerdown', 'keydown']) document.addEventListener(n, () => { ouvreurAttendu = null; }, true);
/** Les boutons de l'écran, hors feuille. @param {HTMLElement} racine */
const boutonsHorsFeuille = (racine) => [...racine.querySelectorAll('button, a')].filter((x) => x.closest('.feuille-fond') === null);
/** @param {Element} b @param {HTMLElement} racine */
function repererOuvreur(b, racine) {
  const nom = nomDuChoix(b);
  return { marque: b.getAttribute('data-ouvre'), nom, rang: boutonsHorsFeuille(racine).filter((x) => nomDuChoix(x) === nom).indexOf(b) };
}
/** @param {NonNullable<typeof ouvreur>} o @param {HTMLElement} racine */
function retrouverOuvreur(o, racine) {
  // La marque peut passer à autre chose qu'un bouton : la ligne qui dit ce qu'a fait le bouton parti (ecrans/repondre.js,
  // `blocMessage`).
  const marques = o.marque === null ? [] : [...racine.querySelectorAll('[data-ouvre]')]
    .filter((x) => x.getAttribute('data-ouvre') === o.marque && x.closest('.feuille-fond') === null);
  const memes = boutonsHorsFeuille(racine).filter((x) => nomDuChoix(x) === o.nom);
  return marques[0] ?? memes[o.rang] ?? memes[0] ?? null;
}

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

/** Le nom d'un bouton de choix : son membre (un visage) et son nom lu. @param {Element} b */
const nomDuChoix = (b) => `${b.getAttribute('data-membre') ?? ''}|${b.getAttribute('aria-label') ?? b.textContent ?? ''}`;
/** Les boutons de choix de l'écran (`aria-pressed` : positions, raisons, visages). @param {HTMLElement} racine */
const boutonsDeChoix = (racine) => [...racine.querySelectorAll('button[aria-pressed]')];

/** Le bouton de choix qui a la main, s'il y en a un : son nom, et son rang parmi ceux du même nom. @param {HTMLElement} racine
 *  @returns {{ nom: string, rang: number } | null} */
function choixTenu(racine) {
  const b = document.activeElement;
  if (!(b instanceof HTMLElement) || !racine.contains(b) || !b.matches('button[aria-pressed]')) return null;
  const nom = nomDuChoix(b);
  return { nom, rang: boutonsDeChoix(racine).filter((x) => nomDuChoix(x) === nom).indexOf(b) };
}

/** Les boutons et les liens d'une feuille ouverte, voile compris. @param {Element} fond */
const gestesDeLaFeuille = (fond) => [...fond.querySelectorAll('button, a')];
/** Le bouton ou le lien de la feuille ouverte qui a la main, s'il y en a un : son nom, et son rang parmi ceux du même nom.
 *  @param {HTMLElement} racine @returns {{ nom: string, rang: number } | null} */
function gesteTenuDansLaFeuille(racine) {
  const b = document.activeElement;
  const fond = b instanceof HTMLElement && racine.contains(b) ? b.closest('.feuille-fond') : null;
  if (!(b instanceof HTMLElement) || fond === null || !b.matches('button, a')) return null;
  const nom = nomDuChoix(b);
  return { nom, rang: gestesDeLaFeuille(fond).filter((x) => nomDuChoix(x) === nom).indexOf(b) };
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
  // De même pour le titre d'une feuille ouverte, qui se redessine (« Emporter » quand le fichier est prêt, « Qui, durée,
  // droits » quand il arrive).
  const titreDeFeuilleAvant = racine.querySelector('.feuille-fond .feuille h2');
  const titreDeFeuilleActif = titreTenu && titreDeFeuilleAvant !== null && document.activeElement === titreDeFeuilleAvant;
  // Un bouton ou un lien de la feuille avait la main (« Copier l'adresse », « Préparer le fichier », au clavier) : le
  // redessin la lui rend, au même nom et au même rang, la feuille toujours là ; sans cela, elle tombait sur la page, sous
  // une feuille modale (revue de code du sixième tour du lot A, remarque 6). Sur iPhone, toucher ne donne pas la main :
  // rien ne change.
  const tenuDansLaFeuille = gesteTenuDansLaFeuille(racine);
  // Un choix (une position, une raison, un visage) avait la main, au clavier ou avec TalkBack : le redessin la lui rend,
  // sinon elle tomberait sur la page (revue de code du lot A, constat 4). Le même bouton se retrouve à son nom, au même
  // rang. Un écran qui change, ou un module qui donne ensuite la main à son titre, l'emporte. Sur iPhone, toucher ne
  // donne pas la main : rien ne change.
  const choix = choixTenu(racine);
  // Une feuille qui monte du bas : celui qui l'ouvre est noté ; quand elle part, la garde commence, et la main revient
  // à lui, jamais à la barre des onglets (deux-touchers-choisir-ux.md). Un bouton qui ouvre une feuille et avait la main
  // la garde au dessin suivant, ou la donne au bouton de même marque (« Devine aussi pourquoi », puis « Changer »).
  const avaitFeuille = racine.querySelector('.feuille-fond') !== null;
  const touche = dernierTouche !== null && racine.contains(dernierTouche) && dernierTouche.closest('.feuille-fond') === null
    ? repererOuvreur(dernierTouche, racine) : null;
  const actif = document.activeElement;
  // Un bouton ou un lien tient sa marque d'un dessin à l'autre. La ligne qui prend la marque d'un bouton parti (« C'est
  // fait. À 18h. », ecrans/repondre.js) ne la tient que pendant le geste qui l'a fait paraître (`messageEnCours`) : la
  // lui rendre à un redessin plus tard (un retour au premier plan) la ferait relire par VoiceOver (revue de code du
  // sixième tour du lot A, remarque 9).
  const ouvreurTenu = actif instanceof HTMLElement && racine.contains(actif) && actif.hasAttribute('data-ouvre')
    && (actif.matches('button, a') || messageEnCours) ? repererOuvreur(actif, racine) : null;
  racine.replaceChildren(dessiner(v, gestes));
  // Un titre à dix titulaires se serre avant d'être peint (D-112 ; ecrans/revelation.js).
  ajusterApresLeDessin();
  // L'état du système de la carte du soir reste jusqu'au toucher suivant, ou jusqu'à ce que le joueur quitte l'attente
  // (carte-du-soir-etat-systeme-ux.md) : l'attente quittée, il s'en va. Un redessin de l'attente le garde.
  const dessine = racine.querySelector('section.ecran')?.getAttribute('data-ecran') ?? null;
  if (dernierEcran === 'en_attendant' && dessine !== 'en_attendant' && etatDuSysteme(vue.message.avis)) vue.message.avis = null;
  dernierEcran = dessine;
  const aFeuille = racine.querySelector('.feuille-fond') !== null;
  const ouverte = !avaitFeuille && aFeuille;
  if (ouverte) ouvreur = touche;
  const fermee = avaitFeuille && !aFeuille;
  if (fermee) gardeApresFeuille = Math.max((toucheEnCours ?? performance.now()) + GARDE_FEUILLE_MS, performance.now());
  const nom = v.affichage.choix.ecran + (v.affichage.choix.ecran === 'jeu' ? `:${v.affichage.choix.onglet}` : '');
  // Le titre prend la main une fois par écran, au premier dessin qui en a un : un écran vide, sans titre (une attente),
  // la laisse au premier dessin qui a du contenu, même sous le même nom (UX, deja-membre-premier-dessin-ux.md, 2 ; lot 7
  // écrans). Les règles des feuilles, des choix et de l'ouvreur (lot A) passent avant ou après, comme avant cette règle :
  // seul un écran du même nom dont le titre n'a pas encore pris la main la lui donne de plus (intégration 3).
  const changeDEcran = nom !== ecranAffiche;
  if (changeDEcran) {
    ecranAffiche = nom;
    titrePose = false;
  }
  const titreAPoser = !titrePose || titreActif ? racine.querySelector('h1, h2') : null;
  // Une feuille paraît : la main va à son titre. Le reste de l'écran est inerte, le bouton qui l'a ouverte compris :
  // sans cela, la main tomberait sur la page, et le premier Tab sur « Fermer », le voile (revue de code du cinquième
  // tour du lot A, constat 1). Chaque feuille commence par son titre (composants.js, `feuille`). Il la garde quand la
  // feuille se redessine, tant que rien n'a été touché. L'écran est alors annoncé par sa feuille : quand elle part, la
  // main revient à celui qui l'a ouverte, pas au titre de l'écran.
  const titreDeLaFeuille = ouverte || (aFeuille && titreDeFeuilleActif) ? racine.querySelector('.feuille-fond .feuille h2') : null;
  if (titreDeLaFeuille instanceof HTMLElement) {
    titrePose = true;
    titreDeLaFeuille.focus({ preventScroll: true });
  } else if (aFeuille && tenuDansLaFeuille !== null) {
    const fond = racine.querySelector('.feuille-fond');
    const memes = fond === null ? [] : gestesDeLaFeuille(fond).filter((x) => nomDuChoix(x) === tenuDansLaFeuille.nom);
    const b = memes[tenuDansLaFeuille.rang] ?? memes[0];
    if (b instanceof HTMLElement) b.focus({ preventScroll: true });
  } else if (changeDEcran || titreActif || titreAPoser instanceof HTMLElement) {
    if (titreAPoser instanceof HTMLElement) {
      titrePose = true;
      titreAPoser.focus();
    }
  } else if (fermee || (!aFeuille && ouvreurTenu !== null)) {
    const o = fermee ? ouvreur : ouvreurTenu;
    const b = o !== null ? retrouverOuvreur(o, racine) : null;
    // L'écran attend le sien, vide (`ouvreurAttendu`) : la main ira au bouton quand il sera là.
    const attend = fermee && o !== null && !(b instanceof HTMLElement) && racine.querySelector('section.ecran [aria-busy="true"]') !== null;
    if (attend) ouvreurAttendu = { o, nom };
    // La feuille a mené ailleurs dans le même onglet (« + Créer un cercle » ouvre « Nomme ton cercle ») : son bouton n'est
    // plus là, la main va au titre, comme à un changement d'écran, jamais sur la page.
    const titre = fermee && !(b instanceof HTMLElement) && !attend ? racine.querySelector('h1, h2') : null;
    if (b instanceof HTMLElement) b.focus({ preventScroll: true });
    else if (titre instanceof HTMLElement) titre.focus();
  } else if (ouvreurAttendu !== null && ouvreurAttendu.nom === nom && !aFeuille) {
    const b = retrouverOuvreur(ouvreurAttendu.o, racine);
    // L'écran n'attend plus, et le bouton n'y est pas : le chargement a échoué (« Elenchos ne répond pas. »,
    // « Réessayer »). L'attente tombe, et la main va au titre de l'écran, jamais sur la page ; le cercle revenu plus tard
    // ne la donne pas au bouton (revue de la seconde partie de l'intégration 3, constat 3).
    const echoue = !(b instanceof HTMLElement) && racine.querySelector('section.ecran [aria-busy="true"]') === null;
    const titre = echoue ? racine.querySelector('h1, h2') : null;
    if (b instanceof HTMLElement || echoue) ouvreurAttendu = null;
    if (b instanceof HTMLElement) b.focus({ preventScroll: true });
    else if (titre instanceof HTMLElement) titre.focus();
  } else if (choix !== null) {
    const memes = boutonsDeChoix(racine).filter((x) => nomDuChoix(x) === choix.nom);
    const b = memes[choix.rang] ?? memes[0];
    if (b instanceof HTMLElement) b.focus({ preventScroll: true });
  }
  if (fermee) ouvreur = null;
  // Un autre écran, ou une feuille ouverte : le bouton attendu ne l'est plus.
  if (ouvreurAttendu !== null && (ouvreurAttendu.nom !== nom || aFeuille)) ouvreurAttendu = null;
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
  const demandeA = performance.now();
  const r = await client.appeler('GET /api/etat', null);
  // Le jeton a changé pendant la lecture : cet état est celui de l'ancien, et rien n'en est gardé. Le geste qui a
  // changé le jeton mène lui-même la suite (une relecture, ou son écran de fin, comme « C'est effacé. »). De même pour
  // une réponse demandée avant celle de l'état déjà rangé : plus ancienne que lui, elle n'en change rien (revue de la
  // phase 7 du lot 7 écrans, constat 2).
  if (jetons !== memoire.jetons || (memoire.horloge !== null && demandeA < memoire.horloge.demandeA)) {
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
    memoire.horloge = { horloge: r.reponse.horloge, recuA: performance.now(), demandeA };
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

/** Le geste « Recevoir le message de 18h » est en cours, de son toucher à son dernier dessin (`rendre`). */
let messageEnCours = false;

/** Le toucher sur « Recevoir le message de 18h » : la seule demande d'accord à iOS. */
async function recevoirMessage() {
  if (gestes.web) { await recevoirDansLeNavigateur(gestes.web); return; }
  if (vue.occupe) return;
  vue.occupe = true;
  messageEnCours = true;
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
    messageEnCours = false;
  }
}

/** Envoie le jeton d'appareil au serveur. @param {boolean} dire appelé par le geste (`recevoirMessage`) : montrer un
 *  avis en cas d'échec, et ne pas dessiner, puisque le `finally` du geste dessine déjà. Deux dessins de suite donnaient
 *  deux fois la main à « C'est fait. À 18h. » (revue de code du septième tour du lot A, constat 1). */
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
      // Un renvoi sans bruit qui réussit après une panne : la panne s'en va. La carte du soir ne la montre déjà plus au
      // succès ; les Réglages, sous l'interrupteur, la montreraient encore (revue de code du cinquième tour du lot A,
      // remarque 6 ; reglages.test.ts).
      vue.message.avis = null;
    } else if (dire) {
      vue.message.avis = messageErreur(r.reponse.erreur);
    }
  } catch {
    if (dire) vue.message.avis = C.erreurs.neutre;
  }
  if (!dire) rendre();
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
 *  lien arrivé plus tôt et pas encore ouvert. Rien n'est écrit dans le téléphone ; le jeton reste dans la mémoire du
 *  script, avec le suivi du défi venu de ce lien (ecrans/compte.js, `memoire.suivi`), jusqu'à la fin de la session ou
 *  la fermeture de l'application (revue de la phase 6, remarque 9). @param {string} adresse */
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
  messageEnCours = true;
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
    messageEnCours = false;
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
 *  l'abonnement envoyé. @param {PorteWeb} web @param {boolean} dire appelé par le geste (`recevoirDansLeNavigateur`) :
 *  montrer un avis en cas d'échec, et ne pas dessiner, comme `abonner`. */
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
      // La panne s'en va, comme dans `abonner`.
      vue.message.avis = null;
    } else if (dire) {
      vue.message.avis = messageErreur(r.reponse.erreur);
    }
  } catch {
    if (dire && !web.messageImpossible()) vue.message.avis = C.erreurs.neutre;
  }
  if (!dire) rendre();
}

demarrer().catch(montrerSecours);
