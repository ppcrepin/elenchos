// @ts-check
// L'étape Deviner d'Aujourd'hui : 2.1, 2.2, 5.8, et le refus `manche_fermee` (CONTRAT.md, 2.8). Travail 2-5 : seul
// auteur de ce fichier pendant l'étape 2. Les mots : textes/deviner.js et textes/commun.js ; le repère de la journée :
// `repere` (composants.js), la frise du jour depuis le 23 décembre 2026, posée par `friseDuJour` (ecrans/aujourdhui.js). ecrans/aujourdhui.js appelle `dessinerDeviner` quand `Aujourdhui.etape.type` vaut
// « deviner ».
//
// Le serveur calcule tout (CONTRAT.md, 1.1) : la manche, l'ordre des cartes, la carte « qui et pourquoi » en dernier,
// les visages proposés. L'écran montre, et envoie chaque geste dès qu'il est fait : le brouillon est gardé par le
// serveur (règle 9). Chaque geste rend le nouvel Aujourd'hui, gardé ici le temps de l'écran.
// - Une manche pas encore ouverte (`ouverte: false`) s'ouvre au moment où l'écran la montre (`POST /api/deviner/ouvrir`,
//   R10) : c'est ce geste qui fait exister ses cartes.
// - Toucher un visage le pose sur la carte ; le toucher de nouveau le retire. Un visage posé ailleurs est grisé (une
//   personne par réponse, D-024 : la ligne de la règle le dit). « Passer » laisse la carte vide, sans changer de réponse :
//   « Passée » prend sa place (passer-reste-sur-la-carte-ux.md). Jusqu'à « Valider », un visage posé sur une carte passée
//   la reprend, et « Passer » revient (règle 9 : la manche est un brouillon ; garde-passer-game-design.md).
// - Sur la carte « qui et pourquoi », « Devine aussi pourquoi » n'apparaît qu'une fois le visage posé (D-038) ; il
//   ouvre la feuille 2.2.
// - « Valider » fige la manche (règle 9), avec sa ligne dessous (D-052) ; la suite est la manche suivante, ou Répondre.
// - 18h ferme la manche telle qu'elle est : un geste refusé (`manche_fermee`) montre le refus, puis « Continuer » relit
//   l'état (la révélation).
// - Rien à l'écran ne dit qui a répondu, ni laquelle était inattendue, ni si un choix est juste (maquette 2.1).
// - Depuis le 24 décembre 2026 (D-112, D-114, point 2 ; aujourdhui-revu-ux-da-2.md, partie 1.5), une réponse par
//   écran, chaque jour et sur tous les téléphones : « Réponse suivante », puis « Valider » sur la dernière. La rangée
//   des réponses, sous la question, montre sur chaque écran la position de chaque réponse, puis l'initiale du proche
//   posé (« – » si elle est passée) : la forme de la manche, qui fait déduire la dernière (onboarding.md). Un toucher
//   sur une réponse de la rangée y mène.
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : le dernier Aujourd'hui rendu par un geste, la
// feuille ouverte et la raison choisie dans la feuille, un geste parti sans réponse (N18), le refus après 18h, et la
// réponse montrée dans chaque manche.

import {
  avis, btn1, btn2, ecran, feuille, GARDE_CARTE_MS, h, label, lien, lignes, nomPosition, q, raisonCitee, small, t, titre, visage,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { derniereReponse, friseDuJour } from './aujourdhui.js';
import { bandeauIncomplet } from './cercles.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').Horloge} Horloge */
/** @typedef {import('../../src/contrat.ts').EtapeDeviner} EtapeDeviner */
/** @typedef {Extract<EtapeDeviner, { ouverte: true }>} MancheOuverte */
/** @typedef {import('../../src/contrat.ts').CarteADeviner} CarteADeviner */
/** @typedef {import('../../src/contrat.ts').RangRaison} RangRaison */
/** @typedef {import('../../src/contrat.ts').CodeErreur} CodeErreur */
/** @typedef {'POST /api/deviner/ouvrir' | 'POST /api/deviner/poser' | 'POST /api/deviner/pourquoi' | 'POST /api/deviner/passer' | 'POST /api/deviner/valider'} RouteDeviner */

const { commun: C, deviner: D, repondre: R } = TEXTES;

/** Un geste parti sans réponse est renvoyé une fois, au retour du réseau, ou au bout de ce délai (N18). */
const RENVOI_MS = 15_000;

const memoire = {
  /** Le dernier Aujourd'hui rendu par un geste de Deviner, et le moment de sa réception (horloge monotone).
   *  @type {{ aujourdhui: Aujourdhui, horloge: Horloge, recuA: number } | null} */
  rendu: null,
  /** La feuille ouverte : la raison de la carte « qui et pourquoi » (2.2), ou « Relire » le texte d'hier.
   *  @type {null | { sorte: 'pourquoi', carte: string, choisie: RangRaison | null } | { sorte: 'relire' }} */
  feuille: null,
  /** Les manches dont l'ouverture est partie (une fois par manche et par écran), sous « jour du serveur:cercle ».
   *  @type {Set<string>} */
  ouvertures: new Set(),
  /** Les ouvertures qui ont échoué pour de bon (son renvoi sans réponse, une erreur affichée, ou un refus qui fait
   *  relire l'état), par cercle : l'heure de l'Aujourd'hui chargé au dernier échec. Chacune repart au premier dessin qui
   *  suit un nouveau chargement (le réseau revenu, le retour au premier plan, un aller-retour d'onglet), jamais au
   *  redessin qui montre l'échec : pas de boucle. Une table, pas une case : un refus dans un cercle ne lève pas le frein
   *  d'un autre (revue de code de l'ouverture refusée, constat 5). @type {Map<string, number>} */
  ouverturesRatees: new Map(),
  /** 18h est passé pendant un geste : le refus, montré jusqu'à « Continuer ». */
  ferme: false,
  /** Un geste est en cours : les boutons attendent. */
  occupe: false,
  /** Un geste parti sans réponse (N18), renvoyé une fois. @type {null | { route: RouteDeviner, envoi: any, renvoye: boolean }} */
  enAttente: null,
  /** L'avis, au-dessus du bouton. @type {string | null} */
  avis: null,
  /** La phrase de retour, dans la même ligne quand `avis` est vide : « Ton défi s'arrête là… », posée par l'écran du
   *  défi arrêté pendant qu'il était ouvert (`annoncerSurDeviner`), et le dernier écran de Deviner qui l'a montrée.
   *  @type {null | { phrase: string, ecran: HTMLElement | null }} */
  retour: null,
  /** La réponse montrée, par manche (« texte d'hier:cercle »), à partir de 0 ; « Valider » efface l'entrée de sa
   *  manche. @type {Map<string, number>} */
  pages: new Map(),
  /** L'arrivée sur la réponse montrée, d'où part la garde de « Valider » : la manche, la réponse, le moment, et le
   *  dernier écran dessiné (s'il a quitté la page, l'écran se rouvre).
   *  @type {null | { cle: string, n: number, a: number, ecran: HTMLElement | null }} */
  arrivee: null,
  /** La carte que « Passer » vient de passer : au dessin qui montre « Passée », la main y va. @type {string | null} */
  passeeAFocaliser: null,
  /** « Rien à deviner dans {nom} aujourd'hui. », dans la ligne d'avis : elle paraît à chaque arrivée sur Deviner, reste
   *  d'une réponse à l'autre, part au premier geste envoyé. `parti` : un geste l'a renvoyée depuis l'arrivée ; `ecran` :
   *  le dernier écran de Deviner dessiné (s'il a quitté la page, c'est une nouvelle arrivée).
   *  @type {{ parti: boolean, ecran: HTMLElement | null }} */
  rien: { parti: false, ecran: null },
};

/** La levée de la garde, à sa fin. */
let minuterieGarde = 0;

/** La fin de la garde : les gestes gardés se lèvent sur place, sans redessin, pour que la main de VoiceOver et de
 *  TalkBack reste sur le bouton (Vérificateur, réponses d'UX à la revue du lot A, consigne 1). Chaque geste gardé
 *  porte sa fin (`data-garde`) ; s'il en reste un plus tardif, la levée se reprogramme. */
function leverLaGarde() {
  minuterieGarde = 0;
  let suivante = Infinity;
  for (const b of document.querySelectorAll('section.ecran [data-garde]')) {
    const fin = Number(b.getAttribute('data-garde'));
    if (fin <= performance.now() + 1) {
      b.removeAttribute('data-garde');
      b.removeAttribute('aria-disabled');
    } else suivante = Math.min(suivante, fin);
  }
  if (suivante !== Infinity) programmerLaLevee(suivante);
}

/** @param {number} fin */
function programmerLaLevee(fin) {
  window.clearTimeout(minuterieGarde);
  minuterieGarde = window.setTimeout(leverLaGarde, Math.max(0, Math.ceil(fin - performance.now())) + 10);
}

/** Un geste gardé jusqu'à `fin` : grisé, avec le style ordinaire des gestes inactifs, et sans effet ; son propre geste
 *  vérifie l'heure. Un geste déjà inactif pour une autre raison reste tel quel. @param {HTMLElement} e @param {number} fin */
function garder(e, fin) {
  if (fin <= performance.now() || e.getAttribute('aria-disabled') === 'true') return e;
  e.setAttribute('aria-disabled', 'true');
  e.setAttribute('data-garde', String(fin));
  return e;
}

/** Le nombre d'oublis de la session : un geste parti pour l'ancienne ne range rien, et ne repart jamais, sous le jeton
 *  de la suivante. */
let generation = 0;

/** La session change, ou n'est plus un compte (ecrans.js, `oublierLaSession` ; revue de code du 23 décembre 2026,
 *  constat 1) : ni l'Aujourd'hui rendu par un geste (les cartes des proches), ni la feuille, ni le geste en route. */
export function oublierDeviner() {
  generation += 1;
  memoire.rendu = null;
  memoire.feuille = null;
  memoire.ouvertures = new Set();
  memoire.ouverturesRatees = new Map();
  memoire.ferme = false;
  memoire.occupe = false;
  memoire.enAttente = null;
  memoire.avis = null;
  memoire.pages = new Map();
  memoire.arrivee = null;
  memoire.passeeAFocaliser = null;
  memoire.retour = null;
  memoire.rien = { parti: false, ecran: null };
}

/**
 * La phrase de retour d'un défi arrêté pendant qu'il était ouvert, quand Aujourd'hui s'ouvre sur Deviner (D-117, point
 * 3 d ; defi-arrete-sur-deviner-ux.md) : Aujourd'hui la prend au lot 7 (`prendreAvisDuRetour`, rendue une fois)
 * avant de dessiner Deviner, et l'écrit ici (ecrans/aujourdhui.js). Elle s'écrit dans la ligne d'avis, au-dessus du bouton, sur une ligne. Elle reste avec
 * « Réponse suivante », la rangée et « Relire », pendant l'ouverture de la manche et au retour au premier plan ; elle
 * part au premier geste envoyé (poser un visage, « Passer », « Choisir », « Valider ») ou quand le joueur quitte
 * Deviner. Aucune minuterie. Le message d'un geste prend sa place. @param {string} phrase
 */
export function annoncerSurDeviner(phrase) {
  memoire.retour = { phrase, ecran: null };
}

/**
 * La ligne d'avis de Deviner, une phrase à la fois, dans cet ordre (lotA-coupes-retouches-coherence.md, partie 2) : le
 * message d'un geste (« Pas encore envoyé… », « Trop de demandes… »), puis la phrase de retour du défi, puis « Rien à
 * deviner dans {nom} aujourd'hui. ». VoiceOver lit la phrase de retour une fois, à l'arrivée : la ligne paraît vide,
 * puis la reçoit, comme une ligne d'état qui change ; les dessins suivants la portent déjà. @param {Aujourdhui} a
 */
function ligneDAvis(a) {
  const r = memoire.retour;
  if (memoire.avis !== null) return avis(memoire.avis, { bande: true });
  if (r === null) {
    const vides = memoire.rien.parti ? [] : a.repere.cercles.filter((c) => c.etat === 'rien');
    return vides.length > 0 ? ligneRien(vides.map((c) => c.nom)) : avis(null);
  }
  if (r.ecran !== null) return avis(r.phrase);
  const e = avis(null);
  window.setTimeout(() => { if (e.isConnected && e.textContent === '') e.textContent = r.phrase; }, 50);
  return e;
}

/**
 * « Rien à deviner dans {nom} aujourd'hui. » pour une manche vidée (règle 3), dans la ligne d'avis réservée au-dessus du
 * bouton : 0 px (lotA-trois-defilements-ux.md, cas 2). Deux cercles vides, une seule phrase, les noms joints par
 * `REPONDRE.attente.et` (« Rien à deviner dans Voisins et Club aujourd'hui. »). Toujours sur une ligne : un nom trop
 * long se coupe seul avec « … », comme dans la ligne d'hier ; VoiceOver lit le nom entier. En gris et en italique, la
 * voix du « rien » de la frise (lotA-deux-coupes-da.md, cas 2). @param {readonly string[]} noms
 */
function ligneRien(noms) {
  const MARQUE = '\u0000';
  const lies = noms.length > 1 ? remplir(R.attente.et, { premiers: '\u0001', dernier: '\u0002' }) : '\u0001';
  const phrase = remplir(D.rienDans, { nom: lies.replace('\u0001', MARQUE + '\u0001' + MARQUE).replace('\u0002', MARQUE + '\u0002' + MARQUE) });
  // Les espaces aux bords des morceaux deviennent insécables : dans une ligne en `flex`, une espace en bord de morceau
  // disparaîtrait.
  const morceaux = phrase.split(MARQUE).filter((x) => x !== '').map((x) => (x === '\u0001' || x === '\u0002'
    ? h('span', { classe: 'rien-nom' }, noms[x === '\u0001' ? 0 : 1] ?? '')
    : h('span', null, x.replace(/^ | $/g, '\u00a0'))));
  return h('p', { classe: 'avis-ligne rien', role: 'status' }, morceaux);
}

/** Après le dessin d'un écran de Deviner : la phrase de retour s'y est montrée ; s'il quitte la page pour un autre que
 *  Deviner, elle part. @param {HTMLElement} vu */
function retourMontre(vu) {
  if (memoire.retour !== null) memoire.retour.ecran = vu;
  memoire.rien.ecran = vu;
}

/** Le plus récent des deux : l'Aujourd'hui que l'onglet a chargé, ou celui qu'un geste vient de rendre.
 *  @param {Aujourdhui} a */
function aJour(a) {
  const charge = derniereReponse();
  if (memoire.rendu !== null && (charge === null || memoire.rendu.recuA > charge.recuA)) return memoire.rendu.aujourdhui;
  return a;
}

/** Les erreurs d'un geste qui disent que l'écran n'est plus à jour : on relit l'état (CONTRAT.md, partie 6). */
const A_RELIRE = new Set(['deja_validee', 'carte_inconnue', 'visage_non_propose', 'visage_deja_pose', 'pourquoi_sans_visage',
  'introuvable', 'etape_incorrecte', 'non_connecte', 'mise_a_jour_requise', 'rien_a_deviner']);

/**
 * Un geste de Deviner : il part, et son Aujourd'hui remplace l'écran. Sans réponse (pas de réseau), il est renvoyé une
 * fois, tel quel ; le serveur ne fait pas de doublon (CONTRAT.md, 1.7). Si le renvoi échoue aussi, les gestes se
 * touchent de nouveau, sous « Pas encore envoyé. Réessaie quand le réseau revient. ».
 * @param {Gestes} g @param {RouteDeviner} route @param {any} envoi @param {boolean} [renvoi]
 */
async function envoyer(g, route, envoi, renvoi = false) {
  if (memoire.occupe && !renvoi) return;
  memoire.occupe = true;
  memoire.avis = null;
  // La phrase de retour et « Rien à deviner… » partent au premier geste du joueur ; l'ouverture de la manche n'en est
  // pas un.
  if (route !== 'POST /api/deviner/ouvrir') {
    memoire.retour = null;
    memoire.rien.parti = true;
  }
  const pour = generation;
  // Un « Passer » qui échoue ne garde pas sa carte notée : la main n'ira pas sur « Passée » plus tard, à contretemps
  // (revue des tours 2 et 3, remarque 8).
  const passerRate = () => { if (route === 'POST /api/deviner/passer') memoire.passeeAFocaliser = null; };
  g.rendre();
  try {
    const r = await g.appeler(route, envoi);
    // La session a changé pendant le geste : rien n'est rangé, rien ne repart.
    if (pour !== generation) return;
    if (!r.joint) {
      memoire.enAttente = { route, envoi, renvoye: renvoi };
      // Le renvoi a échoué aussi : les gestes se touchent de nouveau, et rien ne repart tout seul.
      memoire.avis = renvoi ? C.reseau.pasEnvoyeReessaie : C.reseau.pasEnvoye;
      if (!renvoi) attendreLeReseau(g);
      else if (route === 'POST /api/deviner/ouvrir') ouvertureRatee(envoi.cercle);
      if (renvoi) passerRate();
      return;
    }
    memoire.enAttente = null;
    if (r.reponse.ok) {
      // La manche validée ne se rouvre plus : sa réponse montrée s'efface (revue de code du lot A, constat 8).
      if (route === 'POST /api/deviner/valider') {
        for (const c of [...memoire.pages.keys()]) if (c.endsWith(`:${envoi.cercle}`)) memoire.pages.delete(c);
      }
      const a = /** @type {Aujourdhui} */ (r.reponse.donnees);
      if (a.etape.type !== 'deviner') {
        // Plus rien à deviner : la suite (Répondre, En attendant) est un autre écran. L'état est relu en entier.
        memoire.rendu = null;
        memoire.feuille = null;
        await g.actualiser();
        return;
      }
      memoire.rendu = { aujourdhui: a, horloge: r.reponse.horloge, recuA: performance.now() };
      return;
    }
    const code = r.reponse.erreur;
    passerRate();
    if (code === 'manche_fermee') {
      memoire.ferme = true;
      memoire.feuille = null;
      focaliserTitre();
      return;
    }
    if (A_RELIRE.has(code)) {
      memoire.rendu = null;
      memoire.feuille = null;
      await g.actualiser();
      // Une ouverture refusée ainsi a échoué, comme une ouverture sans réponse : après cette relecture, et pas avant, elle
      // sort des ouvertures parties. Si Aujourd'hui présente encore la manche, elle repart une fois au premier dessin qui
      // suit le chargement d'après, jamais au redessin de cette relecture-ci : pas de boucle. Sans cela, l'écran restait
      // vide, sans mot ni geste, jusqu'à la fermeture de l'application (depart-en-journee-18h-pile-frontend.md, 2 b).
      if (route === 'POST /api/deviner/ouvrir' && pour === generation) ouvertureRatee(envoi.cercle);
      return;
    }
    memoire.avis = g.messageErreur(code);
    if (route === 'POST /api/deviner/ouvrir') ouvertureRatee(envoi.cercle);
  } finally {
    if (pour === generation) memoire.occupe = false;
    g.rendre();
  }
}

/**
 * L'ouverture d'une manche a échoué pour de bon : elle sort des ouvertures parties, pour repartir au premier dessin qui
 * suit un nouveau chargement d'Aujourd'hui. Sans cela, l'écran restait vide, sans geste, jusqu'à la fermeture de
 * l'application (revue de code des tours 2 et 3 du lot A, constat 1). @param {string} cercle
 */
function ouvertureRatee(cercle) {
  for (const c of [...memoire.ouvertures]) if (c.endsWith(`:${cercle}`)) memoire.ouvertures.delete(c);
  const recuA = dernierAujourdhui();
  // Les autres cercles déjà freinés attendent aussi le chargement d'après : sans cela, deux cercles refusés tour à tour
  // se relanceraient l'un l'autre, la relecture de chaque refus comptant comme un chargement neuf pour l'autre.
  for (const [c, a] of memoire.ouverturesRatees) memoire.ouverturesRatees.set(c, Math.max(a, recuA));
  memoire.ouverturesRatees.set(cercle, recuA);
}

/** L'heure du dernier Aujourd'hui reçu : chargé par l'onglet, ou rendu par un geste réussi (seconde revue de code,
 *  constat 1 : une manche refusée qui revient par la réponse de « Valider » s'ouvre sans rechargement). Le frein d'un
 *  échec porte cette même heure : un refus ne relance donc rien tant qu'aucun Aujourd'hui plus récent n'est venu. */
function dernierAujourdhui() {
  return Math.max(derniereReponse()?.recuA ?? 0, memoire.rendu?.recuA ?? 0);
}

/** Le jour de jeu du serveur : sa prochaine bascule (18h, heure de Paris), lue dans la réponse qui a servi l'écran ; le
 *  jour de la semaine revient chaque semaine (constat 1). @param {Vue} vue @param {Aujourdhui} a */
function jourDuServeur(vue, a) {
  const h = (memoire.rendu !== null && memoire.rendu.aujourdhui === a ? memoire.rendu.horloge : null)
    ?? derniereReponse()?.horloge ?? vue.horloge?.horloge ?? null;
  return h !== null ? h.bascule : a.jour;
}

/** Le renvoi automatique d'un geste parti sans réponse : au retour du réseau, ou au bout de 15 secondes. @param {Gestes} g */
function attendreLeReseau(g) {
  const pour = generation;
  let fait = false;
  const renvoyer = () => {
    if (fait) return;
    fait = true;
    window.removeEventListener('online', renvoyer);
    const x = memoire.enAttente;
    if (x !== null && !x.renvoye && pour === generation) void envoyer(g, x.route, x.envoi, true);
  };
  window.addEventListener('online', renvoyer);
  setTimeout(renvoyer, RENVOI_MS);
}

/** Après un dessin qui change d'écran sans changer d'onglet, le focus sur le titre (VoiceOver le lit). */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1, section.ecran h2');
    if (e instanceof HTMLElement) e.focus();
  });
}

/** D'une réponse à l'autre, le focus sur la question (« À qui est cette réponse ? ») : VoiceOver la lit, puis la
 *  rangée, puis la réponse. */
function focaliserQuestion() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h2.q');
    if (e instanceof HTMLElement) e.focus();
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Les morceaux de l'écran

/** L'en-tête « Aujourd'hui · jeudi » (le jour est donné par le serveur). @param {Aujourdhui} a */
function entete(a) {
  return h('div', { classe: 'hd' }, h('h1', { classe: 'hd-titre', tabindex: -1 }, remplir(D.entete, { jour: a.jour })));
}

/** « Famille », ou « Amis · 2 sur 2 » quand il y a plusieurs manches (5.8). @param {EtapeDeviner} e */
function nomDeLaManche(e) {
  return e.total > 1 ? remplir(D.cercleRang, { nom: e.cercle.nom, rang: e.rang, total: e.total }) : e.cercle.nom;
}

/**
 * « Famille · 1 sur 2 · Hier : {titre} », en trois morceaux que le CSS coupe dans l'ordre : le titre d'abord, le nom du
 * cercle seulement s'il ne tient pas seul, « 1 sur 2 » jamais (revue de code du lot A, constat 9). Les mots, ceux de
 * `cercleRang` et `hier` ; chaque « · » ouvre le morceau qu'il annonce, précédé d'une espace insécable, comme quand la
 * ligne était d'un bloc : les espaces ne changent pas.
 * @param {MancheOuverte} e
 */
function ligneDHier(e) {
  // « {nom} · {rang} sur {total} » sans le nom : «  · 1 sur 2 », l'espace de tête insécable.
  const rang = e.total > 1 ? remplir(D.cercleRang, { nom: '', rang: e.rang, total: e.total }).replace(/^\s*/, '\u00a0') : null;
  return h('span', { classe: 'hier-ligne' },
    h('span', { classe: 'hier-cercle' }, e.cercle.nom),
    rang !== null ? h('span', { classe: 'hier-rang' }, rang) : null,
    h('span', { classe: 'hier-titre' }, `\u00a0· ${remplir(D.hier, { titre: e.texteHier.titre })}`));
}

/** La ligne d'une carte : « Défavorable · « … » », « Neutre · aucune des quatre raisons », « Très favorable · raison
 *  cachée » (2.1 ; E10). @param {CarteADeviner} k */
function ligneDeLaCarte(k) {
  const raison = k.raison === 'cachee' ? t(C.raisonCachee) : k.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(k.raison.texte);
  return remplir(C.ligneReponse, { position: t(nomPosition(k.position)), raison });
}

/**
 * Une carte (2.1), seule sur son écran (D-114, point 2 ; aujourdhui-revu-ux-da-2.md, partie 1.5) : la position en
 * tête, « Passer » à droite sur la même rangée (« Passée » à sa place une fois la carte passée, à la même hauteur : un
 * texte, pas un geste) ; la raison dessous ; sur la carte « qui et pourquoi », « Devine aussi
 * pourquoi », puis la devinette sur une ligne et « Changer » ; les visages, plus petits au-delà de cinq. VoiceOver lit
 * toujours la ligne entière (« Défavorable · « … » ») sur la rangée des visages. Quand la rangée existe, la carte pointe
 * vers son rond : une languette caramel sur son double filet (`pointe`, sa place dans `data-i` et `data-n`, lues par
 * style.css : la politique de sécurité refuse les styles écrits dans la page).
 * @param {Gestes} g @param {MancheOuverte} m @param {CarteADeviner} k @param {boolean} inactif
 * @param {number} n la place de la réponse dans la manche, à partir de 0
 */
function carte(g, m, k, inactif, n) {
  const ailleurs = new Set(m.cartes.filter((x) => x.id !== k.id && x.pose !== null).map((x) => x.pose));
  const ligne = ligneDeLaCarte(k);
  const choisie = k.raison === 'cachee' && k.pourquoi !== null ? (m.raisonsHier ?? []).find((r) => r.rang === k.pourquoi) ?? null : null;
  const faces = m.proposes.map((v) => visage(v, {
    taille: m.proposes.length > 5 ? 'S' : null,
    pose: k.pose === v.id,
    grise: ailleurs.has(v.id),
    geste: () => { if (!inactif) void envoyer(g, 'POST /api/deviner/poser', { carte: k.id, visage: k.pose === v.id ? null : v.id }); },
  }));
  const ouvrirPourquoi = () => { memoire.feuille = { sorte: 'pourquoi', carte: k.id, choisie: k.pourquoi }; g.rendre(); };
  const raisonSeule = k.raison === 'cachee' ? t(C.raisonCachee) : k.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(k.raison.texte);
  const pointe = m.cartes.length > 1;
  return h('div', {
    classe: `guess${k.passee ? ' passee' : ''}${pointe ? ' pointe' : ''}`, 'data-carte': k.id,
    'data-i': pointe ? String(n) : null, 'data-n': pointe ? String(m.cartes.length) : null,
  },
    h('div', { classe: 'tete-reponse' },
      h('span', { classe: 'pos' }, t(nomPosition(k.position))),
      k.passee ? passee(k) : lien(D.passer, () => {
        if (inactif) return;
        memoire.passeeAFocaliser = k.id;
        void envoyer(g, 'POST /api/deviner/passer', { carte: k.id });
      })),
    h('div', { classe: `ans${typeof k.raison === 'string' ? ' sans-citation' : ''}` }, raisonSeule),
    // Les deux boutons qui ouvrent la feuille portent la même marque : après « Choisir », la main revient à « Devine aussi
    // pourquoi », puis passe à « Changer » quand la devinette s'écrit (app.js, `ouvreur` ; deux-touchers-choisir-ux.md).
    choisie !== null
      ? h('div', { classe: 'why-ligne' }, h('span', { classe: 'why' }, remplir(D.taDevinette, { raison: raisonCitee(choisie.texte) })),
        marquer(lien(D.changerPourquoi, () => { if (!inactif) ouvrirPourquoi(); }), k))
      : k.raison === 'cachee' && k.pose !== null ? marquer(btn2(D.devineAussi, ouvrirPourquoi, { inactif }), k) : null,
    h('div', { classe: `faces${m.proposes.length > 5 ? ' une-ligne' : ''}`, role: 'group', 'aria-label': ligne }, faces));
}

/** La marque des boutons qui ouvrent la feuille « Pourquoi, d'après toi ? » d'une carte. @param {HTMLElement} b
 *  @param {CarteADeviner} k */
function marquer(b, k) {
  b.setAttribute('data-ouvre', `pourquoi:${k.id}`);
  return b;
}

/** Deux noms coupés se lisent pareil : le même début, ou le même à une lettre près à la fin (« Jean-Ba… », « Jean-Be… »).
 *  @param {string} a @param {string} b */
function seConfondent(a, b) {
  if (a === b) return true;
  if (!a.endsWith('…') || !b.endsWith('…')) return false;
  const [x, y] = [a.slice(0, -1), b.slice(0, -1)];
  return x.slice(0, -1) === y.slice(0, -1) || x.startsWith(y) || y.startsWith(x);
}

/**
 * Les noms sous les visages de Deviner, coupés à la place réelle (lotA-revue-reponses-ux.md, 2 d ; Vérificateur,
 * consigne 3 ; garde-passer-game-design.md, point 3) : un nom qui ne tient pas (deux lignes au plus jusqu'à cinq
 * visages, une au-delà) se coupe par la fin, avec « … » ; si deux noms coupés se lisent pareil, ils se coupent au milieu
 * pour garder leur fin (« Marie-C…ine », « Marie-C…tte ») ; si la différence est au milieu et que la place manque, la
 * fenêtre autour de la lettre qui diffère se montre (« …hristine… », « …hristell… »). VoiceOver lit toujours le pseudo
 * entier (`aria-label`).
 * Mesuré dans la page : appelé une fois l'écran posé, et de nouveau quand les polices sont prêtes.
 * @param {HTMLElement} racine
 */
function couperLesNoms(racine) {
  for (const groupe of racine.querySelectorAll('.guess .faces')) {
    const noms = /** @type {HTMLElement[]} */ ([...groupe.querySelectorAll('.face > .nom')]);
    const pleins = noms.map((n) => [...(n.parentElement?.getAttribute('aria-label') ?? n.textContent ?? '')]);
    // Le nom déborde s'il prend plus de lignes que permis, ou si une lettre sort de sa place sans la marge de 4 px de
    // chaque côté (lotA-captures-da.md, partie 3) : sinon « … » tomberait dans la marge, contre le nom voisin.
    const deborde = (/** @type {HTMLElement} */ n) => {
      if (n.scrollHeight > n.clientHeight + 0.5) return true;
      const s = getComputedStyle(n);
      const bord = n.getBoundingClientRect().left + n.clientLeft;
      const [gauche, droite] = [bord + parseFloat(s.paddingLeft), bord + n.clientWidth - parseFloat(s.paddingRight)];
      const r = document.createRange();
      r.selectNodeContents(n);
      return [...r.getClientRects()].some((x) => x.width > 0 && (x.left < gauche - 0.5 || x.right > droite + 0.5));
    };
    const essayer = (/** @type {HTMLElement} */ n, /** @type {string} */ s) => { n.textContent = s; return !deborde(n); };
    /** Le plus long début qui tient avec « … », puis les `fin` dernières lettres s'il en faut ; null si, avec cette
     *  fin, même une lettre de début ne tient pas. @param {number} i @param {number} fin @returns {string | null} */
    const couper = (i, fin) => {
      const n = noms[i]; const plein = pleins[i];
      if (n === undefined || plein === undefined) return null;
      const queue = fin > 0 ? plein.slice(-fin).join('') : '';
      const avec = (/** @type {number} */ k) => `${plein.slice(0, k).join('').replace(/[\s-]+$/, '')}…${queue}`;
      let [bas, haut] = [1, Math.max(1, plein.length - fin - 1)];
      while (bas < haut) {
        const k = Math.ceil((bas + haut) / 2);
        if (essayer(n, avec(k))) bas = k; else haut = k - 1;
      }
      return fin > 0 && !essayer(n, avec(bas)) ? null : avec(bas);
    };
    /** La fenêtre autour de la lettre qui distingue le nom de ses voisins : elle commence aussi tôt que la place le
     *  permet (la première lettre qui diffère d'un voisin, `pire`, y reste toujours) et finit une lettre après la dernière
     *  qui diffère (`bout`), avec « … » de chaque côté coupé ; null si elle ne tient pas. @param {number} i @param {number} pire @param {number} bout
     *  @returns {string | null} */
    const fenetre = (i, pire, bout) => {
      const n = noms[i]; const plein = pleins[i];
      if (n === undefined || plein === undefined) return null;
      const fin = Math.min(bout, plein.length - 1);
      const avec = (/** @type {number} */ d) => {
        const milieu = plein.slice(d, fin + 1).join('').replace(/^[\s-]+/, '').replace(/[\s-]+$/, '');
        return `${d > 0 ? '…' : ''}${milieu}${fin + 1 < plein.length ? '…' : ''}`;
      };
      // Le début le plus à gauche qui tient : plus il recule, plus la fenêtre est large.
      let [bas, haut] = [0, Math.min(pire, fin)];
      if (!essayer(n, avec(haut))) return null;
      while (bas < haut) {
        const d = Math.floor((bas + haut) / 2);
        if (essayer(n, avec(d))) haut = d; else bas = d + 1;
      }
      // Elle commence de préférence au début d'un mot (« …Christel… » plutôt que « …ie-Christel… »).
      for (let d = bas; d <= Math.min(pire, fin); d += 1) if (d === 0 || /[\s-]/.test(plein[d - 1] ?? '')) return avec(d);
      return avec(bas);
    };
    const prefixe = (/** @type {string[]} */ x, /** @type {string[]} */ y) => { let k = 0; while (k < x.length && k < y.length && x[k] === y[k]) k += 1; return k; };
    const vus = noms.map((n, i) => (essayer(n, (pleins[i] ?? []).join('')) ? null : couper(i, 0)));
    const parLaFin = [...vus];
    // Les noms coupés qui se lisent pareil, par groupes (deux noms d'un groupe se confondent, de proche en proche).
    /** @type {number[][]} */
    const groupes = [];
    vus.forEach((a, i) => {
      if (a === null) return;
      const lies = groupes.filter((gr) => gr.some((j) => seConfondent(vus[j] ?? '', a)));
      const uni = [...lies.flat(), i];
      for (const gr of lies) groupes.splice(groupes.indexOf(gr), 1);
      groupes.push(uni);
    });
    const distincts = (/** @type {number[]} */ gr) => !gr.some((i) => gr.some((j) => i < j && seConfondent(vus[i] ?? '', vus[j] ?? '')));
    for (const gr of groupes.filter((x) => x.length > 1)) {
      // D'abord coupés au milieu, la fin allongée d'une lettre à la fois jusqu'à ce qu'ils se distinguent.
      const plusLong = Math.max(0, ...gr.map((i) => (pleins[i]?.length ?? 0) - 2));
      let distingues = false;
      for (let fin = 1; !distingues && fin <= plusLong; fin += 1) {
        const essai = gr.map((i) => couper(i, fin));
        if (essai.some((x) => x === null)) break;
        gr.forEach((i, x) => { vus[i] = essai[x] ?? null; });
        distingues = distincts(gr);
      }
      // En dernier recours, quand la différence est au milieu et que la place manque (revue des tours 2 et 3, constat 2) :
      // la fenêtre autour de la première lettre qui diffère, « …hristine… », « …hristell… ».
      if (!distingues) {
        const essai = gr.map((i) => {
          const avec = gr.filter((j) => j !== i).map((j) => prefixe(pleins[i] ?? [], pleins[j] ?? []));
          return fenetre(i, Math.min(...avec), Math.max(...avec) + 1);
        });
        if (essai.every((x) => x !== null)) {
          gr.forEach((i, x) => { vus[i] = essai[x] ?? null; });
          distingues = distincts(gr);
        }
      }
      // Sinon, ils gardent leur coupe par la fin ; les ronds et VoiceOver les distinguent encore.
      if (!distingues) for (const i of gr) vus[i] = parLaFin[i] ?? null;
    }
    noms.forEach((n, i) => { n.textContent = vus[i] ?? (pleins[i] ?? []).join(''); });
  }
}

/** « Passée », à la place de « Passer » : un texte, que VoiceOver et TalkBack lisent ; la main y va quand « Passer »
 *  vient de passer cette carte (passer-reste-sur-la-carte-ux.md, point 4). La rangée de tête garde ses 44 px
 *  (`.tete-reponse`) : ni la raison ni les visages ne bougent (point 3). @param {CarteADeviner} k */
function passee(k) {
  const e = h('span', { classe: 'small passee-mot', tabindex: -1 }, t(D.passee));
  if (memoire.passeeAFocaliser === k.id) {
    memoire.passeeAFocaliser = null;
    requestAnimationFrame(() => { if (e.isConnected) e.focus(); });
  }
  return e;
}

/**
 * La rangée des réponses de la manche (D-114, point 2), sous la question, sur chaque écran : pour chaque réponse, sa
 * position, puis l'initiale du proche posé dans le rond de serviette, « – » si la réponse est passée, un rond vide tant
 * que rien n'est posé : une place encore libre à table. Ni chiffre ni halo, pour ne pas imiter la frise du jour
 * (docs/etape-6/rapports/repondre-deviner-construits-ux-da.md, point 1) : la réponse montrée a son nom en gras, son rond
 * à l'encre, et la carte pointe vers elle (`carte`, la languette). Un toucher mène à une autre réponse. Une colonne par réponse, égales :
 * la position n'est jamais coupée, au besoin elle passe sur deux lignes, et l'initiale reste dans son rond (si les deux
 * ne tenaient pas, la position des réponses pas encore posées passerait avant tout). VoiceOver lit « Réponse 1 sur 3 :
 * Favorable, Hugo ».
 * @param {MancheOuverte} m @param {number} courante @param {(i: number) => void} aller
 */
function rangee(m, courante, aller) {
  return h('nav', { classe: 'rangee', 'aria-label': t(D.question) }, m.cartes.map((k, i) => {
    const v = k.pose === null ? null : m.proposes.find((x) => x.id === k.pose) ?? null;
    const position = t(nomPosition(k.position));
    const etat = v !== null ? v.pseudo : k.passee ? t(D.page.passee) : t(D.page.aPoser);
    return h('button', {
      type: 'button', classe: `page${i === courante ? ' courante' : ''}${v !== null ? ' posee' : ''}${k.passee ? ' passee' : ''}`,
      'aria-current': i === courante ? 'step' : null,
      'aria-label': remplir(D.page.lu, { n: i + 1, total: m.cartes.length, position, etat }),
      geste: () => aller(i),
    },
    h('span', { classe: 'pos-page', 'aria-hidden': 'true' }, position),
    h('span', { classe: 'rond-page', 'aria-hidden': 'true' }, v !== null ? v.rond : k.passee ? '–' : ''));
  }));
}

/** La feuille 2.2 : « Pourquoi, d'après toi ? », les quatre raisons d'hier, « Choisir ».
 *  @param {Gestes} g @param {MancheOuverte} m @param {{ carte: string, choisie: RangRaison | null }} f */
function feuillePourquoi(g, m, f) {
  const fermer = () => { memoire.feuille = null; g.rendre(); };
  const raisons = m.raisonsHier ?? [];
  return feuille([
    titre(D.feuillePourquoi, 2),
    h('div', { classe: 'opts', role: 'group', 'aria-label': t(D.feuillePourquoi) }, raisons.map((r) => h('button', {
      type: 'button', classe: 'opt', 'aria-pressed': f.choisie === r.rang ? 'true' : 'false',
      geste: () => { f.choisie = r.rang; g.rendre(); },
    }, raisonCitee(r.texte)))),
    btn1(C.boutons.choisir, () => {
      if (f.choisie === null) return;
      const raison = f.choisie;
      memoire.feuille = null;
      void envoyer(g, 'POST /api/deviner/pourquoi', { carte: f.carte, raison });
    }, { inactif: f.choisie === null || memoire.occupe }),
  ], { fermer, nomFermer: C.boutons.fermer, nom: D.feuillePourquoi });
}

/** « Relire » : le texte d'hier, dans une feuille (2.1). @param {Gestes} g @param {MancheOuverte} m */
function feuilleRelire(g, m) {
  const fermer = () => { memoire.feuille = null; g.rendre(); };
  return feuille([label(t(C.etiquetteTexte)), titre(m.texteHier.titre, 2), lignes(m.texteHier.lignes), small(t(C.mentionIA))],
    { fermer, nomFermer: C.boutons.fermer, nom: m.texteHier.titre });
}

// ---------------------------------------------------------------------------------------------------------------
// L'écran

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} charge @param {EtapeDeviner} _etape @param {HTMLElement} onglets
 *  @param {() => string | null} [prendreLeRetour] la phrase de retour du défi, si le lot 7 en a une à donner */
export function dessinerDeviner(vue, g, charge, _etape, onglets, prendreLeRetour = () => null) {
  if (memoire.ferme) return dessinerFerme(g, onglets);
  const a = aJour(charge);
  if (a.etape.type !== 'deviner') {
    // Le geste a rendu une autre étape alors que l'onglet n'est pas encore relu : on relit, et l'on attend.
    memoire.rendu = null;
    void g.actualiser();
    return ecran({ nom: 'deviner', onglets, corps: [entete(a), h('div', { 'aria-busy': 'true' })] });
  }
  const e = a.etape;
  // Le joueur a quitté Deviner (un autre onglet) depuis que la phrase de retour s'est montrée : elle part.
  if (memoire.retour !== null && memoire.retour.ecran !== null && !memoire.retour.ecran.isConnected) memoire.retour = null;
  // Une arrivée sur Deviner : « Rien à deviner… » reparaît.
  if (memoire.rien.ecran === null || !memoire.rien.ecran.isConnected) memoire.rien.parti = false;
  // La phrase de retour du défi (lot 7) n'est prise qu'ici, quand une manche se dessine : ni le refus après 18h ni
  // l'attente d'une étape changée ne la notent vue sans la montrer (revue des tours 2 et 3, remarque 5).
  const phrase = prendreLeRetour();
  if (phrase !== null) annoncerSurDeviner(phrase);
  if (!e.ouverte) {
    // R10 : la manche n'existe qu'à l'ouverture de son écran. Elle s'ouvre maintenant, une fois par jour du serveur et
    // par cercle ; après un échec pour de bon, de nouveau, une fois l'Aujourd'hui rechargé (`ouvertureRatee`).
    const cle = `${jourDuServeur(vue, a)}:${e.cercle.id}`;
    const ratee = memoire.ouverturesRatees.get(e.cercle.id);
    const recharge = ratee === undefined || dernierAujourdhui() > ratee;
    if (!memoire.ouvertures.has(cle) && !memoire.occupe && recharge) {
      memoire.ouvertures.add(cle);
      memoire.ouverturesRatees.delete(e.cercle.id);
      void envoyer(g, 'POST /api/deviner/ouvrir', { cercle: e.cercle.id });
    }
    const attente = ecran({
      nom: 'deviner', onglets,
      corps: [entete(a), friseDuJour(a), bandeauIncomplet(a), label(nomDeLaManche(e)), h('div', { 'aria-busy': 'true' }), ligneDAvis(a)],
    });
    retourMontre(attente);
    return attente;
  }
  // Un geste parti sans réponse fige la manche jusqu'à l'unique renvoi ; s'il échoue aussi, les gestes se touchent de
  // nouveau, comme « Valider » dans Répondre et le bouton du défi (N18) : sans cela, la manche restait figée sous une
  // ligne qui promettait un renvoi déjà passé.
  const inactif = vue.occupe || memoire.occupe || (memoire.enAttente !== null && !memoire.enAttente.renvoye);
  // Une réponse par écran (D-114, point 2) : la réponse montrée est gardée par manche, sous son texte d'hier et son
  // cercle. Pas sous le jour : « jeudi » revient chaque semaine, et une application restée ouverte sept jours rouvrait
  // la manche sur sa dernière réponse, « Valider » sous le doigt (revue de code du lot A, constat 8). « Réponse
  // suivante » et la rangée y mènent ; « Passer » reste sur la réponse (passer-reste-sur-la-carte-ux.md).
  const cle = `${e.texteHier.id}:${e.cercle.id}`;
  const total = e.cartes.length;
  const n = Math.min(memoire.pages.get(cle) ?? 0, Math.max(0, total - 1));
  const aller = (/** @type {number} */ i) => { memoire.pages.set(cle, i); g.rendre(); focaliserQuestion(); };
  const derniere = n >= total - 1;
  // La garde (`GARDE_CARTE_MS`, celle de la carte d'accord ; revue de code du lot A, constat 1 ; lotA-revue-reponses-ux.md,
  // 1) : un geste de lecture (« Réponse suivante ») et le seul geste qui ne se défait pas (« Valider ») sont au même
  // endroit. Chaque fois que « Valider » paraît sous le doigt, il attend, grisé : à l'arrivée sur la dernière réponse
  // (par « Réponse suivante » ou la rangée), à l'ouverture d'une manche d'une seule réponse (juste après le « Valider »
  // de la précédente), et quand l'écran se rouvre sur la dernière réponse. « Passer » ne change plus de réponse : il n'a
  // plus de garde (passer-reste-sur-la-carte-ux.md, point 7). La garde part de l'arrivée, pas de chaque dessin : poser
  // un visage ne la relance pas. Une feuille qui couvrait « Valider » (« Relire », « Pourquoi ») et se ferme le fait
  // paraître sous le doigt : il reprend sa garde, grisé (lotA-garde-arrivee-serveur-muet-ux.md, partie 1).
  // Elle se lève sur place, sans redessin (`leverLaGarde`).
  const f = memoire.feuille;
  const feuilleOuverte = f === null ? null
    : f.sorte === 'relire' ? feuilleRelire(g, e)
      : e.cartes.some((k) => k.id === f.carte) ? feuillePourquoi(g, e, f) : null;
  const ar = memoire.arrivee;
  const feuillePartie = feuilleOuverte === null && ar !== null && ar.ecran !== null && ar.ecran.isConnected
    && ar.ecran.querySelector(':scope > .feuille-fond') !== null;
  if (ar === null || ar.cle !== cle || ar.n !== n || (ar.ecran !== null && !ar.ecran.isConnected) || (derniere && feuillePartie)) {
    memoire.arrivee = { cle, n, a: performance.now(), ecran: null };
  }
  const arrivee = /** @type {NonNullable<typeof memoire.arrivee>} */ (memoire.arrivee);
  const fin = arrivee.a + GARDE_CARTE_MS;
  if (fin > performance.now()) programmerLaLevee(fin);
  const k = e.cartes[n];
  const vu = ecran({
    nom: 'deviner',
    onglets,
    corps: [
      entete(a),
      friseDuJour(a),
      // Ni « Tu as rejoint {nom}. » ni « Ton cercle {nom} est créé. » : ils attendent Répondre ou l'attente (revue de code
      // du lot A, constat 2 ; lotA-revue-reponses-ux.md, 2 c). Le premier n'est pas noté vu ici : le serveur le redonne
      // jusqu'à ce qu'il s'affiche.
      bandeauIncomplet(a),
      // Le cercle et le texte d'hier sur une ligne ; la question, la rangée des réponses, puis la réponse, seule.
      h('div', { classe: 'small hier' }, ligneDHier(e), h('span', { 'aria-hidden': 'true' }, '·'),
        lien(D.relire, () => { memoire.feuille = { sorte: 'relire' }; g.rendre(); })),
      h('h2', { classe: 'q', tabindex: -1 }, t(D.questionUne)),
      total > 1 ? rangee(e, n, aller) : null,
      k !== undefined ? carte(g, e, k, inactif, n) : null,
      // La règle (D-024) sous la première réponse ; elle reste vraie pour les suivantes, qui ne la répètent pas.
      n === 0 ? h('div', { classe: 'small regle-deviner' }, t(D.regle)) : null,
    ],
    // Le bouton principal au même endroit sur chaque écran du chemin : le dernier du bas, à 8 px des onglets ; la ligne
    // de « Valider », puis la ligne d'avis (vide, elle garde sa place), au-dessus de lui, lues avant le geste
    // (règle 9 ; repondre-deviner-construits-ux-da.md, point 2).
    bas: derniere ? [
      small(t(D.apresValider)),
      ligneDAvis(a),
      garder(btn1(C.boutons.valider, () => { if (performance.now() >= fin) void envoyer(g, 'POST /api/deviner/valider', { cercle: e.cercle.id }); }, { inactif }), fin),
    ] : [
      ligneDAvis(a),
      btn1(D.suivante, () => aller(n + 1), { inactif: vue.occupe }),
    ],
    feuille: feuilleOuverte,
  });
  arrivee.ecran = vu;
  retourMontre(vu);
  // La coupe des noms se mesure une fois l'écran dans la page : juste après ce dessin, et quand les polices sont prêtes.
  queueMicrotask(() => { if (vu.isConnected) couperLesNoms(vu); });
  if (document.fonts && document.fonts.status !== 'loaded') void document.fonts.ready.then(() => { if (vu.isConnected) couperLesNoms(vu); });
  return vu;
}

/** Le refus après 18h : la manche s'est fermée telle qu'elle était ; « Continuer » relit l'état. @param {Gestes} g
 *  @param {HTMLElement} onglets */
function dessinerFerme(g, onglets) {
  return ecran({
    nom: 'manche_fermee', onglets, seul: true,
    corps: [titre(D.mancheFermee)],
    bas: btn1(C.boutons.continuer, () => {
      memoire.ferme = false;
      memoire.rendu = null;
      memoire.ouvertures.clear();
      void g.actualiser();
    }),
  });
}
