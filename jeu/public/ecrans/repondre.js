// @ts-check
// Les étapes Répondre et En attendant d'Aujourd'hui : 1.12, 1.13, 2.3, 2.4, 2.5, 5.12 ; le bloc N10 à sa place ;
// le refus `texte_ferme` ; la réponse en retard (CONTRAT.md, 2.8 et 2.13). Travail 2-6 : seul auteur de ce fichier
// pendant l'étape 2. Les mots : textes/repondre.js (l'en-tête et le repère : textes/deviner.js, 2-5) ; le compte à
// rebours : `compteARebours` (composants.js), qui ne lit jamais l'heure du téléphone. ecrans/aujourdhui.js appelle ces
// fonctions selon `Aujourdhui.etape.type`. 5.10 (le cercle qui dort) vient avec la pause et le sommeil, à l'étape 3.
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : le texte en cours, la position et la raison
// choisies mais pas encore envoyées, l'heure (monotone) d'affichage de l'écran de la raison, les textes dont l'écran
// Répondre a déjà été signalé au serveur, l'issue d'une réponse (refusée après 18h, ou prise en retard), une réponse
// qui n'est pas partie faute de réseau (N18), et si le joueur a touché « Recevoir le message de 18h ».
//
// L'ordre des échanges, à « Valider » : `POST /api/repondre`, puis, si la réponse est prise, `POST /api/duree-raison`
// (le serveur ne compte que la durée d'une réponse donnée, une fois), puis l'état relu (`GET /api/etat`, puis
// `GET /api/aujourdhui`).
// Ce qui attend d'autres travaux : la ligne « Finir / Revoir la révélation › » (`revoirRevelation`), qui demande un
// geste d'ouverture de la révélation (2-7).
//
// Ajouts du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-ux.md, partie 2 ; premier-jour-direction-artistique.md,
// partie 1) : la frise du jour à la place du repère en mots (ecrans/aujourdhui.js, `friseDuJour`) ; sur 5.12, la
// phrase « Rien à deviner aujourd'hui. » revient (la frise n'a plus de mots pour le dire) ; « Voir mon portrait › »
// sous la phrase du jour (il ouvre Moi) ; sur 1.13, la raison d'inviter sous « Il faut trois joueurs pour deviner. ».
// Le 24 décembre (lot A ; D-114, point 1), Répondre passe en trois écrans, chaque jour et sur tous les téléphones : le
// texte (`repondre`), l'avis (`avis`), la raison (`raison`, sans la frise).
// Le 24 décembre aussi (docs/etape-6/rapports/aujourdhui-revu-ux-da.md, parties 1.4 à 1.6), l'attente de 18h passe
// de sept blocs à quatre : la frise ; la carte du soir (la question de ce qui se révèle, `EtapeEnAttendant.ceSoir`, le
// compte à rebours, le message de 18h) ; la phrase du jour ; qui a déjà joué, en une phrase. La bannière de 1.12 et
// 5.12 devient une ligne simple.
// Le 1er janvier 2027 (D-198 points 4 et 5 ; soir-sans-texte-ux-final.md ; soir-sans-texte-frise-da.md), le soir sans
// texte, par des champs facultatifs du serveur : sur l'attente, la frise et « Rien à répondre… » un jour sans texte, et
// dans la carte du soir l'annonce de la veille ou « Pas de nouveau texte à 18h. » ; sur Répondre, « Rien à deviner : pas
// de texte hier. ». Sans ces champs, les écrans d'avant.

import {
  avis, boite, btn1, btn2, compteARebours, ecran, etatDuSysteme, h, label, lien, lignes, nomPosition, p, positions, raisons,
  relireALaBascule, retour, small, t,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { derniereReponse, friseDuJour } from './aujourdhui.js';
import { bandeauArrivee, ligneArrivee, ouvrirInviter } from './cercles.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('./type.js').PorteWeb} PorteWeb */
/** @typedef {import('../composants.js').Enfant} Enfant */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').EtapeRepondre} EtapeRepondre */
/** @typedef {import('../../src/contrat.ts').EtapeEnAttendant} EtapeEnAttendant */
/** @typedef {import('../../src/contrat.ts').EnvoiReponseDuJour} EnvoiReponseDuJour */
/** @typedef {import('../../src/contrat.ts').Position} Position */
/** @typedef {import('../../src/contrat.ts').ChoixRaison} ChoixRaison */

const { commun: C, repondre: R, deviner: DV, cercles: M, web: W } = TEXTES;

/** Le plafond de la durée de la raison (contrat.ts, `EnvoiDureeRaison`). */
const DUREE_MAX = 600;
/** Une réponse qui n'est pas partie est renvoyée une fois, au retour du réseau, ou au bout de ce délai (N18). */
const RENVOI_MS = 15_000;

const memoire = {
  /** Le texte dont on garde le choix ; un autre texte remet tout à zéro. @type {string | null} */
  texte: null,
  /** L'écran du jour : le texte, puis l'avis, puis la raison, chacun le sien (D-112 ; D-114, point 1).
   *  @type {'texte' | 'position' | 'raison'} */
  ecran: 'texte',
  /** @type {Position | null} */
  position: null,
  /** @type {ChoixRaison | null} */
  raison: null,
  /** `performance.now()` à l'affichage de l'écran de la raison. */
  debutRaison: 0,
  /** Les textes dont l'écran Répondre a été signalé (`POST /api/repondre/ouvrir`, une fois par texte). */
  signales: new Set(/** @type {string[]} */ ([])),
  /** L'issue d'une réponse, montrée une fois. @type {null | { sorte: 'ferme' } | { sorte: 'retard', phrase: string }} */
  issue: null,
  /** Une réponse partie sans réponse du serveur (N18) : le choix reste, et il est renvoyé une fois.
   *  @type {null | { envoi: EnvoiReponseDuJour, secondes: number, renvoyee: boolean }} */
  enAttente: null,
  /** L'avis, au-dessus du bouton. @type {string | null} */
  avis: null,
  /** Un geste de ce module est en cours : ses boutons attendent. */
  occupe: false,
  /** Le joueur a touché « Recevoir le message de 18h » pendant cette ouverture : on lui dit ce qui s'est passé. Une
   *  réponse « à demander » le remet à faux (`rendreLeBoutonDuMessage`). */
  messageTouche: false,
  /** La bascule pour laquelle le compte à rebours a déjà relu l'état (une fois par bascule, jamais en boucle). */
  zeroPour: /** @type {string | null} */ (null),
};

/** Le nombre d'oublis de la session : une réponse partie pour l'ancienne ne range rien, et ne repart jamais, sous le
 *  jeton de la suivante. */
let generation = 0;

/** La session change, ou n'est plus un compte (ecrans.js, `oublierLaSession` ; revue de code du 23 décembre 2026,
 *  constat 1) : rien du choix, des signalements ni de la réponse en route de l'ancienne ne reste. */
export function oublierRepondre() {
  generation += 1;
  memoire.texte = null;
  oublierLeChoix();
  memoire.debutRaison = 0;
  memoire.signales = new Set();
  memoire.occupe = false;
  memoire.messageTouche = false;
  memoire.zeroPour = null;
}

function oublierLeChoix() {
  memoire.ecran = 'texte';
  memoire.position = null;
  memoire.raison = null;
  memoire.issue = null;
  memoire.enAttente = null;
  memoire.avis = null;
}

/** Un geste de ce module : les boutons attendent, puis l'écran se redessine. @param {Gestes} g @param {() => Promise<void>} f */
async function geste(g, f) {
  if (memoire.occupe) return;
  memoire.occupe = true;
  const pour = generation;
  g.rendre();
  try {
    await f();
  } finally {
    if (pour === generation) memoire.occupe = false;
    g.rendre();
  }
}

/** Après un dessin, le focus sur le titre de l'écran (VoiceOver le lit) : l'onglet ne change pas, l'application ne le
 *  fait donc pas d'elle-même (app.js). */
function focaliserTitre() {
  requestAnimationFrame(() => {
    const e = document.querySelector('section.ecran h1, section.ecran h2');
    if (e instanceof HTMLElement) e.focus();
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Les morceaux communs aux écrans d'Aujourd'hui

/** L'en-tête « Aujourd'hui · jeudi » (le jour est donné par le serveur). Sur l'attente, une phrase d'arrivée peut
 *  prendre sa ligne (`ligneArrivee`) : le titre reste alors pour VoiceOver, caché à l'œil.
 *  @param {Aujourdhui} a @param {HTMLElement | null} [arrivee] */
function entete(a, arrivee = null) {
  return h('div', { classe: 'hd' },
    h('h1', { classe: arrivee === null ? 'hd-titre' : 'hd-titre cache-a-l-oeil', tabindex: -1 }, remplir(DV.entete, { jour: a.jour })),
    arrivee);
}

// ---------------------------------------------------------------------------------------------------------------
// 2.3, 1.12, 5.12 : le texte du jour et la position ; 2.4 : la raison

/** Signale au serveur que l'écran Répondre de ce texte s'affiche (règle 6), une fois. Un texte déjà fermé : l'état est
 *  relu (la révélation, ou le texte suivant). @param {Gestes} g @param {string} texte */
async function signaler(g, texte) {
  const pour = generation;
  const r = await g.appeler('POST /api/repondre/ouvrir', { texte });
  if (pour !== generation) return;
  if (!r.joint) { memoire.signales.delete(texte); return; }
  if (!r.reponse.ok && ['texte_ferme', 'etape_incorrecte', 'non_connecte', 'mise_a_jour_requise'].includes(r.reponse.erreur)) {
    oublierLeChoix();
    await g.actualiser();
  }
}

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a @param {EtapeRepondre} etape @param {HTMLElement} onglets */
export function dessinerRepondre(vue, g, a, etape, onglets) {
  const texte = etape.texte;
  if (memoire.texte !== texte.id) {
    memoire.texte = texte.id;
    oublierLeChoix();
  }
  if (memoire.issue !== null) return dessinerIssue(vue, g, onglets, memoire.issue);
  if (!memoire.signales.has(texte.id)) {
    memoire.signales.add(texte.id);
    void signaler(g, texte.id);
  }
  if (memoire.ecran === 'raison' && memoire.position !== null) return dessinerRaison(vue, g, a, etape, onglets, memoire.position);
  return memoire.ecran === 'position' ? dessinerPosition(vue, g, a, etape, onglets) : dessinerTexte(vue, g, a, etape, onglets);
}

/** 2.3 (1.12, 5.12), le premier des trois écrans : le texte seul, puis « Donner mon avis ». Le chemin est le même tous
 *  les jours, sur tous les téléphones (D-114, point 1 ; aujourdhui-revu-ux-da-2.md, partie 1.5) : le texte a son temps,
 *  lu avant d'être jugé. @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a @param {EtapeRepondre} etape
 *  @param {HTMLElement} onglets */
function dessinerTexte(vue, g, a, etape, onglets) {
  const x = etape.texte;
  // La phrase au-dessus du texte quand il n'y a rien à deviner, sans boîte depuis le 24 décembre 2026 : la frise dit
  // déjà « rien », avec son rond en tirets (aujourdhui-revu-ux-da.md, partie 1.1). Un seul bandeau, jamais deux
  // (`bandeauIncomplet` n'est pas sur Répondre). Les mots suivent mots-jeu-entier.md, partie 7 (décision de
  // l'orchestrateur du 23 décembre 2026) :
  // - un cercle de moins de trois membres (`pour_l_instant_moins_de_trois`) : « Il faut trois joueurs pour deviner. »,
  //   le mot de 5.10 et 5.13, à la place de la phrase de la maquette 1.12 (« … dès que vous serez trois… ») ;
  // - le cercle qui dort (règle 5 ; trois membres ou plus, moins de trois actifs ; lot 2 de la pause et du sommeil) :
  //   « Rien à deviner aujourd'hui. », quel que soit le `rienADeviner` reçu. Le serveur le dit sans champ à lui, par
  //   `bandeau` (« cercle incomplet », compté sur les membres actifs depuis le lot 2) avec un `rienADeviner` qui n'est
  //   pas `pour_l_instant_moins_de_trois` (compté sur les membres). « Il faut trois joueurs » y serait faux, un cercle
  //   de quatre peut dormir ; « à 18h, ton cercle pourra te deviner » aussi, sans réveil il n'y a pas de manche ;
  // - le jour de jeu qui suit un jour sans texte, pour qui était déjà membre d'un cercle lancé (`hierSansTexte`, avec
  //   `pour_l_instant` ; D-198 point 5) : « Rien à deviner : pas de texte hier. », à la place de la phrase du premier
  //   jour ; le cercle qui dort et le cercle de moins de trois gardent la leur. Sans le champ, comme avant ;
  // - sinon, 1.12 (`pour_l_instant`) et 5.12 (`aujourd_hui`), revenue le 23 décembre 2026 (premier-jour-ux.md, partie 2).
  const r = etape.rienADeviner;
  const dort = a.bandeau === 'cercle_incomplet' && r !== null && r !== 'pour_l_instant_moins_de_trois';
  const mot = r === null ? null : r === 'pour_l_instant_moins_de_trois' ? M.cercle.incomplet : dort ? R.rien.aujourd_hui
    : r === 'pour_l_instant' && etape.hierSansTexte === true && typeof R.rien.hier_sans_texte === 'string' ? R.rien.hier_sans_texte : R.rien[r];
  const bandeau = mot === null ? null : h('p', { classe: 'small rien-a-deviner' }, t(mot));
  return ecran({
    nom: 'repondre',
    onglets,
    corps: [
      entete(a),
      friseDuJour(a),
      bandeauArrivee(a, g),
      bandeau,
      h('div', { classe: 'texte-du-jour' },
        label(t(C.etiquetteTexte)),
        h('h2', { classe: 'ttl', tabindex: -1 }, x.titre),
        lignes(x.lignes),
        // N4, la mention IA : sous les trois lignes, avant « Ton avis ? » (l'écran suivant), jamais repliée
        // (mots-etape2.md, partie 9).
        small(t(C.mentionIA))),
    ],
    bas: btn1(R.donnerAvis, () => { memoire.ecran = 'position'; g.rendre(); focaliserTitre(); }, { inactif: vue.occupe }),
  });
}

/** 2.3, le deuxième écran : « Ton avis ? » et les cinq positions, sous le titre en rappel. Un écran de passage, comme la
 *  raison : ni la ligne de la révélation, ni celle du défi (E3 ; ecrans/aujourdhui.js, compte.js : elles ne vont que sur
 *  `repondre`). @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a @param {EtapeRepondre} etape
 *  @param {HTMLElement} onglets */
function dessinerPosition(vue, g, a, etape, onglets) {
  const x = etape.texte;
  return ecran({
    nom: 'avis',
    onglets,
    corps: [
      retour(R.relireTexte, () => { memoire.ecran = 'texte'; g.rendre(); focaliserTitre(); }),
      friseDuJour(a),
      h('p', { classe: 'small titre-rappel' }, x.titre),
      h('h2', { classe: 'q', tabindex: -1 }, t(R.tonAvis)),
      positions(memoire.position, (pos) => { memoire.position = pos; g.rendre(); }),
    ],
    bas: btn1(C.boutons.suivant, () => {
      if (memoire.position === null) return;
      memoire.ecran = 'raison';
      memoire.debutRaison = performance.now();
      g.rendre();
      focaliserTitre();
    }, { inactif: memoire.position === null || vue.occupe }),
  });
}

/** 2.4, le troisième écran : la raison, puis « Valider ». Un écran de passage, sans la frise (D-104, point 2, modifié par
 *  D-114) : l'avis en rappel et « Changer » sur une rangée ; « Ta réponse sera définitive. » juste au-dessus de
 *  « Valider », comme la ligne de Deviner, puis la ligne d'avis : le bouton est le dernier du bas, au même endroit sur
 *  chaque écran du chemin (règle 9 ; repondre-deviner-construits-ux-da.md, point 2 ; maquettes 2.4 et 1.4).
 *  @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a
 *  @param {EtapeRepondre} etape @param {HTMLElement} onglets @param {Position} position */
function dessinerRaison(vue, g, a, etape, onglets, position) {
  const x = etape.texte;
  // Une réponse partie sans réponse : le choix reste affiché et ne peut plus changer (N18). « Valider » attend le
  // renvoi automatique, puis, s'il échoue aussi, se touche de nouveau.
  const fige = memoire.enAttente !== null;
  const attend = memoire.enAttente !== null && !memoire.enAttente.renvoyee;
  const occupe = vue.occupe || memoire.occupe;
  return ecran({
    nom: 'raison',
    onglets,
    corps: [
      h('div', { classe: 'rappel' },
        h('span', null, remplir(R.rappelAvisCourt, { position: t(nomPosition(position)) })),
        fige ? null : lien(R.changer, () => { memoire.ecran = 'position'; memoire.raison = null; memoire.avis = null; g.rendre(); focaliserTitre(); })),
      h('h2', { classe: 'q', tabindex: -1 }, t(R.quaPese)),
      raisons(x.raisons, memoire.raison, (r) => { if (!fige && !occupe) { memoire.raison = r; g.rendre(); } }),
    ],
    bas: [
      small(t(R.definitive)),
      avis(memoire.avis, { bande: true }),
      btn1(C.boutons.valider, () => void valider(g, x.id), { inactif: memoire.raison === null || occupe || attend }),
    ],
  });
}

/** « Valider » : la réponse, puis la durée de la raison. @param {Gestes} g @param {string} texte */
async function valider(g, texte) {
  const { position, raison } = memoire;
  if (position === null || raison === null) return;
  const secondes = memoire.enAttente?.secondes
    ?? Math.min(DUREE_MAX, Math.max(0, Math.round((performance.now() - memoire.debutRaison) / 1000)));
  await envoyer(g, { texte, position, raison }, secondes, false);
}

/** @param {Gestes} g @param {EnvoiReponseDuJour} envoi @param {number} secondes @param {boolean} renvoi */
async function envoyer(g, envoi, secondes, renvoi) {
  await geste(g, async () => {
    memoire.avis = null;
    const pour = generation;
    const r = await g.appeler('POST /api/repondre', envoi);
    // La session a changé pendant l'envoi : rien n'est rangé, rien ne repart (ni la durée, ni un renvoi).
    if (pour !== generation) return;
    if (!r.joint) {
      memoire.enAttente = { envoi, secondes, renvoyee: renvoi };
      // Le renvoi a échoué aussi : « Valider » se touche de nouveau, et rien ne repart tout seul.
      memoire.avis = renvoi ? C.reseau.pasEnvoyeReessaie : C.reseau.pasEnvoye;
      if (!renvoi) attendreLeReseau(g);
      return;
    }
    memoire.enAttente = null;
    if (r.reponse.ok) {
      // La durée d'une réponse prise (P-40) ; son échec ne change rien pour le joueur.
      await g.appeler('POST /api/duree-raison', { secondes });
      // La session a changé pendant l'envoi de la durée : rien de cette réponse ne s'affiche pour la suivante.
      if (pour !== generation) return;
      const retard = r.reponse.donnees.enRetard;
      if (retard !== null) {
        memoire.issue = { sorte: 'retard', phrase: retard.phraseDuJour };
        focaliserTitre();
        return;
      }
      oublierLeChoix();
      await g.actualiser();
      return;
    }
    const code = r.reponse.erreur;
    if (code === 'texte_ferme') {
      memoire.issue = { sorte: 'ferme' };
      focaliserTitre();
      return;
    }
    // Déjà répondu (un renvoi, un second appareil), une autre étape, la carte à revoir, la session : l'état relu mène
    // à l'écran qui convient (CONTRAT.md, partie 6).
    if (['deja_repondu', 'etape_incorrecte', 'accord_requis', 'non_connecte', 'mise_a_jour_requise'].includes(code)) {
      oublierLeChoix();
      await g.actualiser();
      return;
    }
    memoire.avis = g.messageErreur(code);
  });
}

/** Le renvoi, une fois : au retour du réseau, ou au bout de `RENVOI_MS` si le téléphone croit en avoir (le serveur ne
 *  répondait pas). Après un second échec, « Valider » se touche de nouveau. @param {Gestes} g */
function attendreLeReseau(g) {
  const pour = generation;
  let fait = false;
  const relancer = () => {
    if (fait) return;
    fait = true;
    window.removeEventListener('online', relancer);
    clearTimeout(minuterie);
    const x = memoire.enAttente;
    if (x !== null && pour === generation && memoire.texte === x.envoi.texte) void envoyer(g, x.envoi, x.secondes, true);
  };
  window.addEventListener('online', relancer);
  const minuterie = setTimeout(relancer, RENVOI_MS);
}

/** Le refus après 18h, ou la réponse prise en retard : une fois, puis « Continuer » vers la révélation (l'état relu).
 *  @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets @param {{ sorte: 'ferme' } | { sorte: 'retard', phrase: string }} issue */
function dessinerIssue(vue, g, onglets, issue) {
  const continuer = btn1(C.boutons.continuer, () => void geste(g, async () => {
    oublierLeChoix();
    await g.actualiser();
  }), { inactif: vue.occupe || memoire.occupe });
  if (issue.sorte === 'ferme') {
    return ecran({ nom: 'texte_ferme', onglets, corps: h('h1', { classe: 'ttl', tabindex: -1 }, t(R.texteFerme)), bas: continuer });
  }
  return ecran({
    nom: 'en_retard',
    onglets,
    corps: [
      h('h1', { classe: 'ttl', tabindex: -1 }, t(R.enRetard.titre)),
      p(t(R.enRetard.texte)),
      boite([label(t(R.attente.phraseDuJour)), p(issue.phrase)]),
    ],
    bas: continuer,
  });
}

// ---------------------------------------------------------------------------------------------------------------
// 2.5, 1.13 : en attendant 18h

/** Le signe ⓘ des phrases de l'icône (textes-web.js, `refuseIcone`, `rienAfficheIcone`). */
const SIGNE_INFOS = 'ⓘ';

/** Les phrases du message de 18h dans le navigateur qui disent où changer d'avis : dans un onglet, par l'icône à gauche
 *  de l'adresse ; dans la fenêtre de l'icône, qui n'en a pas, par l'icône Elenchos de l'écran d'accueil (UX,
 *  message-18h-depuis-l-icone-ux.md, point 1). `depuisLIcone`, pas `icone.installee()`, vraie aussi dans un onglet une
 *  fois l'icône posée. Aux trois endroits qui les posent : le bloc (ici), les Réglages (ecrans/reglages.js) et la ligne
 *  des 5 secondes (app.js).
 *  Pendant le chevauchement d'une mise en ligne, une page peut prendre ces écrans avec le pont en ligne avant
 *  l'intégration 1 (`38fffe7`), qui n'a pas `depuisLIcone` : sans la garde, le dessin de l'attente levait, et l'écran
 *  restait figé sur le précédent (revue des corrections de l'intégration 1, constat A ; revue du troisième tour,
 *  constat 1, pour les deux autres gestes qui lui manquent, gardés dans app.js). Le jeu retombe alors sur les phrases de
 *  l'onglet.
 *  `rienAffiche` est typographiée ici : la ligne des 5 secondes est posée telle quelle, comme tout avis, et le « ? »
 *  pouvait passer seul à la ligne (revue des corrections de l'intégration 1, remarque 7). Seule l'espace qui le précède
 *  change, en fine insécable. @param {PorteWeb} web */
export function phrasesDuMessage(web) {
  const icone = typeof web.depuisLIcone === 'function' && web.depuisLIcone();
  return {
    refuse: icone ? W.message.refuseIcone : W.message.refuse,
    rienAffiche: t(icone ? W.message.rienAfficheIcone : W.message.rienAffiche),
  };
}

/**
 * Ce que dit la ligne du message après le toucher, ou null s'il n'y a rien à dire (le bouton reste) : le navigateur qui
 * ne peut pas (`impossible`), « C'est fait. À 18h. », ou le refus, dont la phrase suit la fenêtre dans le navigateur
 * (onglet ou icône, comme `phrasesDuMessage`). `sansRendezVous` (la carte dit « Pas de nouveau texte à 18h. » seule) :
 * les formes sans la phrase qui renvoie à 18h (`…SansRendezVous` ; soir-sans-texte-phrase-du-refus-ux.md, partie 2).
 * Sans la clé courte, la phrase d'avant : dans le navigateur, une page chargée pendant le chevauchement d'une mise en
 * ligne peut tenir cet écran avec un fichier de mots d'avant (les deux serveurs répondent ; seconde revue de code,
 * constat 6). Sans DOM : testée hors du navigateur (tests/interface/message-soir-sans-texte.test.ts).
 * @param {{ repondre: typeof R.message, web: typeof W.message }} mots
 * @param {PorteWeb | undefined} web @param {Pick<Vue['message'], 'abonne' | 'accord'>} m @param {boolean} sansRendezVous
 * @returns {string | null}
 */
export function ditApresLeToucher(mots, web, m, sansRendezVous) {
  const impossible = web ? web.messageImpossible() : false;
  if (!impossible && !m.abonne && m.accord !== 'refuse') return null;
  /** @param {string | undefined} court @param {string} long */
  const selon = (court, long) => (sansRendezVous && typeof court === 'string' ? court : long);
  if (impossible) return selon(mots.web.impossibleSansRendezVous, mots.web.impossible);
  if (m.abonne) return selon(mots.repondre.abonneSansRendezVous, mots.repondre.abonne);
  if (!web) return selon(mots.repondre.refuseSansRendezVous, mots.repondre.refuse);
  const icone = typeof web.depuisLIcone === 'function' && web.depuisLIcone();
  return icone ? selon(mots.web.refuseIconeSansRendezVous, mots.web.refuseIcone) : selon(mots.web.refuseSansRendezVous, mots.web.refuse);
}

/** Un texte où le signe ⓘ porte son nom pour la lecture d'écran, « Infos sur l’appli » (TalkBack lirait « i cerclé »,
 *  ou rien ; UX, même rapport, point 1). Sans le signe, le texte tel quel : les mots du navigateur ne sont lus que s'il y
 *  est, jamais sur l'iPhone, où ils sont vides. @param {string | null} s @returns {Enfant} */
export function infosNommees(s) {
  if (s === null || !s.includes(SIGNE_INFOS)) return s;
  const nom = W.message.infos;
  return s.split(SIGNE_INFOS).flatMap((morceau, i) =>
    i === 0 ? [morceau] : [h('span', { role: 'img', 'aria-label': nom }, SIGNE_INFOS), morceau]);
}

/** Le même texte pour une ligne lue seule, hors de la vue (`lu-seul`, ecrans/reglages.js) : le signe ⓘ remplacé par son
 *  nom, en mots, « Infos sur l’appli », que la lecture d'écran dit de même. Une image dans cette ligne, posée sur une
 *  seule ligne de 1 px de large, sortait de l'écran à droite (tests/navigateur/verifier-ecran.js ; intégration 3, la
 *  ligne des 5 secondes de l'icône). @param {string} s @returns {string} */
export function infosEnMots(s) {
  return s.includes(SIGNE_INFOS) ? s.split(SIGNE_INFOS).join(W.message.infos) : s;
}

/** Une réponse « à demander » après le toucher : le bandeau de Chrome ignoré, ou une fenêtre fermée sans réponse. Rien
 *  n'est décidé : le bloc revient à son état d'avant le toucher, l'explication et le bouton, sans mot nouveau (UX,
 *  message-18h-depuis-l-icone-ux.md, point 4 ; avant, l'explication sans bouton, une impasse). Ce n'est pas une
 *  relance : rien ne s'ouvre sans un nouveau toucher. Appelé par app.js. */
export function rendreLeBoutonDuMessage() {
  memoire.messageTouche = false;
}

/** N10, le bloc du message de 18h, au compte à rebours (D-005, condition 1 ; CONTRAT.md, 2.13) : le bouton tant que
 *  l'accord d'iOS n'est pas demandé, puis sa phrase, qui prévient de la fenêtre (« Pas de relance. Ton iPhone va te
 *  demander ton accord. ») et que VoiceOver lit avec le bouton, comme sa description ; après un toucher,
 *  ce qui s'est passé. Rien sinon : pas de relance. Dans la carte du soir, sans titre ni cadre : le rendez-vous et le
 *  moyen de ne pas le manquer, ensemble (aujourdhui-revu-ux-da.md, partie 1.4).
 *
 *  Un état du système (le serveur muet, « Pas de connexion… », « Ça n'a pas marché ») prend la ligne de la phrase, sous
 *  le bouton, qui reste pour réessayer (carte-du-soir-etat-systeme-ux.md) :
 *  - sans bande, à l'encre claire de la carte, en romain, centré (lotA-bande-details-da.md, partie 2) ; rien ne s'ajoute
 *    en hauteur ;
 *  - il reste jusqu'au toucher suivant sur le bouton, qui vide la ligne (app.js, `recevoirMessage`), ou jusqu'à ce que le
 *    joueur quitte l'attente (app.js, `rendre`) ; aucune minuterie, et le compte à rebours ne le chasse pas ;
 *  - au toucher suivant, la ligne dit ce qui est vrai : la phrase de l'iPhone si son accord reste à demander, rien si
 *    l'iPhone a déjà dit oui (la ligne vide garde sa hauteur) ; puis « C'est fait. À 18h. », ou de nouveau l'état du
 *    système ;
 *  - VoiceOver le lit quand il paraît (la ligne d'avis), et il devient la description du bouton ; la main reste sur le
 *    bouton (sa marque `data-ouvre`, app.js).
 *
 *  Dans le navigateur, la phrase du refus suit la fenêtre (`phrasesDuMessage`), et ⓘ y porte son nom, comme dans la
 *  ligne d'avis (`infosNommees`). Une réponse « à demander » (le bandeau de Chrome ignoré) rend le bouton
 *  (`rendreLeBoutonDuMessage`) : rien ne s'ouvre sans un nouveau toucher (intégration 3, les deux côtés gardés).
 *
 *  `sansRendezVous` : la carte dit « Pas de nouveau texte à 18h. » seule, rien ne part ce soir-là pour ce joueur ; après
 *  le toucher, « C'est fait. » sans « À 18h. » (D-198 point 5), et le refus ou le navigateur qui ne peut pas, sans la
 *  phrase qui renvoie à la révélation de 18h (`…SansRendezVous` ; soir-sans-texte-phrase-du-refus-ux.md, partie 2).
 *  @param {Vue} vue @param {Gestes} g @param {boolean} [sansRendezVous] */
function blocMessage(vue, g, sansRendezVous = false) {
  const m = vue.message;
  if (!m.disponible) return null;
  // La porte web : « ton téléphone », et le chemin pour changer d'avis après un refus, selon la fenêtre (textes/web.js,
  // `phrasesDuMessage`). Le garde-fou de natif-web.js : le message ne peut pas arriver dans ce navigateur ; la phrase
  // après le toucher, puis plus de bloc, comme après un refus (UX, porte-web-garde-fou-ux.md).
  const explication = g.web ? W.message.explication : R.message.explication;
  const impossible = g.web ? g.web.messageImpossible() : false;
  const panne = memoire.messageTouche && etatDuSysteme(m.avis);
  const dit = memoire.messageTouche ? ditApresLeToucher({ repondre: R.message, web: W.message }, g.web, m, sansRendezVous) : null;
  if (dit !== null) {
    // Ce qui s'est passé (« C'est fait. À 18h. », le refus, ou le navigateur qui ne peut pas) prend la ligne d'annonce
    // de la carte, que VoiceOver lit quand elle paraît, et la main du bouton parti : la ligne porte sa marque (app.js,
    // `retrouverOuvreur`). Sans cela, la main tombait sur la page (revue de code du cinquième tour du lot A, constat 4).
    // Elle ne la prend qu'à son apparition, pas aux redessins suivants (app.js, `ouvreurTenu`). Le dessin ne change pas :
    // celui de la petite phrase de la carte.
    const ligne = h('p', { classe: 'p', role: 'status', tabindex: -1, 'data-ouvre': 'message-18h' }, infosNommees(t(dit)));
    return h('div', { classe: 'soiree-message' }, ligne, avis(etatDuSysteme(m.avis) ? null : infosNommees(m.avis)));
  }
  if (!memoire.messageTouche && (impossible || m.accord !== 'a_demander' || m.abonne)) return null;
  // La ligne sous le bouton, qui le décrit (aria-describedby) : VoiceOver la lit avec lui, avant le toucher
  // (accord-message-prevenir-ux.md, partie 1.2).
  /** @type {HTMLElement} */
  let ligne;
  if (panne) {
    ligne = avis(m.avis);
    ligne.classList.add('etat-du-systeme');
  } else if (m.accord === 'accorde') {
    // L'iPhone a déjà dit oui : il ne redemandera pas, la phrase serait fausse. La ligne, vide, garde sa hauteur.
    ligne = small('\u00a0');
    ligne.setAttribute('aria-hidden', 'true');
  } else ligne = small(t(explication));
  ligne.setAttribute('id', 'message-explication');
  // Le bouton prend la main à son toucher : sur iPhone, toucher ne la donne pas, et elle ne pourrait ni rester sur lui
  // pendant l'essai, ni passer à la ligne qui dit ce qui s'est passé.
  const bouton = btn2(R.message.bouton, () => { memoire.messageTouche = true; bouton.focus({ preventScroll: true }); g.recevoirMessage(); }, { inactif: vue.occupe });
  if (m.accord !== 'accorde' || panne) bouton.setAttribute('aria-describedby', 'message-explication');
  bouton.setAttribute('data-ouvre', 'message-18h');
  return h('div', { classe: 'soiree-message' }, bouton, ligne, panne ? null : avis(infosNommees(m.avis)));
}

/** Les noms de qui a déjà joué, dans l'ordre du serveur : « Hugo », « Hugo et Inès », « Hugo, Inès et Paul » ; plus
 *  de quatre : « Hugo, Inès, Paul et 3 autres ». Un pseudo n'est jamais retouché. @param {readonly string[]} n */
function listeDesNoms(n) {
  if (n.length === 1) return n.join('');
  if (n.length > 4) return remplir(R.attente.etAutres, { premiers: n.slice(0, 3).join(', '), n: n.length - 3 });
  return remplir(R.attente.et, { premiers: n.slice(0, -1).join(', '), dernier: n.slice(-1).join('') });
}

/**
 * Une phrase « déjà joué », sur deux lignes au plus (derniers-defilements-ux.md, partie 1) : si les noms la font passer à
 * trois, elle ne nomme que le premier, puis « et {n} autres » (« Marie-Charlotte Dupontel et 2 autres ont déjà joué. »).
 * La règle ne joue qu'à partir de trois noms. Avec deux, les deux noms restent, quitte à prendre trois lignes : c'est le
 * cas de deux pseudos de 24 capitales sans espace ni trait d'union (mesuré en 375 et en 360 de large) ; deux pseudos de 24
 * signes ordinaires tiennent en deux lignes. Le seuil se mesure à la place réelle, qui dépend du nombre de ronds et de
 * la largeur de l'écran : une fois la phrase dans la page, et de nouveau quand les polices sont prêtes. Aucun pseudo n'est retouché ; les ronds gardent leurs initiales.
 * @param {readonly string[]} noms @param {(phrase: string) => string} habiller la phrase avec le nom du cercle s'il le faut
 */
function phraseDejaJoue(noms, habiller) {
  const dire = (/** @type {string} */ liste) => habiller(remplir(noms.length === 1 ? R.attente.dejaJoueUn : R.attente.dejaJouePlusieurs, { noms: liste }));
  const pleine = dire(listeDesNoms(noms));
  const p = h('p', { classe: 'p' }, pleine);
  if (noms.length < 3) return p;
  const courte = dire(remplir(R.attente.etAutres, { premiers: noms[0] ?? '', n: noms.length - 1 }));
  const mesurer = () => {
    if (!p.isConnected) return;
    p.textContent = pleine;
    if (lignesDe(p) > 2) p.textContent = courte;
  };
  queueMicrotask(mesurer);
  if (document.fonts && document.fonts.status !== 'loaded') void document.fonts.ready.then(mesurer);
  return p;
}

/** Le nombre de lignes qu'occupe le texte d'un élément. @param {HTMLElement} el */
function lignesDe(el) {
  const r = document.createRange();
  r.selectNodeContents(el);
  return new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size;
}

/** Qui a déjà joué (E10), un groupe par cercle, dans l'ordre d'entrée : les ronds, petits, sur une rangée (cinq au
 *  plus, cachés à VoiceOver), puis une phrase qui dit les noms (« Hugo et Inès ont déjà joué. ») ; avec plusieurs
 *  cercles, son nom en tête (« Famille · Hugo et Inès ont déjà joué. »). Jamais qui n'a pas joué ; rien si personne n'a
 *  joué (aujourdhui-revu-ux-da.md, parties 1.4 et 1.5).
 *  Quand aucun cercle n'a trois membres (`cercle_incomplet`), une seule ligne : les ronds côte à côte, une seule phrase,
 *  sans nom de cercle (« Thomas, Léa et Zoé ont déjà joué. ») ; un cercle de deux n'a qu'un proche, et le joueur sait
 *  lequel (quatre-derniers-defilements-ux.md, cas 1 a). Un même pseudo n'y est nommé qu'une fois. L'écran ne peut pas
 *  reconnaître un même proche d'un cercle à l'autre : son identifiant change de cercle en cercle (P-01), et son pseudo
 *  n'est unique que dans un cercle (E7). Deux homonymes de deux cercles sont donc nommés une fois : la phrase reste
 *  vraie. @param {Aujourdhui} a @param {EtapeEnAttendant} etape */
function dejaJoue(a, etape) {
  if (etape.dejaJoue.length === 0) return null;
  if (a.bandeau === 'cercle_incomplet' && etape.dejaJoue.length > 1) {
    const vus = new Set();
    const visages = etape.dejaJoue.flatMap((groupe) => groupe.visages).filter((v) => !vus.has(v.pseudo) && vus.add(v.pseudo));
    const noms = visages.map((v) => v.pseudo);
    return h('div', { classe: 'deja' },
      h('span', { classe: 'pile', 'aria-hidden': 'true' }, visages.slice(0, 5).map((v) => h('span', { classe: 'dot' }, v.rond))),
      phraseDejaJoue(noms, (phrase) => phrase));
  }
  const plusieurs = a.repere.cercles.length > 0;
  return etape.dejaJoue.map((groupe) => {
    const noms = groupe.visages.map((v) => v.pseudo);
    return h('div', { classe: 'deja' },
      h('span', { classe: 'pile', 'aria-hidden': 'true' }, groupe.visages.slice(0, 5).map((v) => h('span', { classe: 'dot' }, v.rond))),
      phraseDejaJoue(noms, (phrase) => (plusieurs ? remplir(R.attente.parCercle, { cercle: groupe.cercle, phrase }) : phrase)));
  });
}

/** Le nom d'un jour du serveur (« jeudi », en minuscules, comme `Aujourdhui.jour`) avec sa majuscule : « Jeudi ».
 *  @param {string} jour */
function majuscule(jour) {
  return jour.charAt(0).toLocaleUpperCase('fr-FR') + jour.slice(1);
}

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a @param {EtapeEnAttendant} etape @param {HTMLElement} onglets */
export function dessinerEnAttendant(vue, g, a, etape, onglets) {
  const recu = derniereReponse() ?? vue.horloge;
  const incomplet = a.bandeau === 'cercle_incomplet';
  const gabarit = etape.compteARebours === 'revelation' ? R.attente.revelationA : R.attente.nouveauTexteA;
  const aZero = () => {
    // Une fois par bascule : une horloge déjà passée (une réponse ancienne, le serveur muet) ne relit pas en boucle.
    const bascule = recu?.horloge.bascule ?? null;
    if (bascule === null || memoire.zeroPour === bascule) return;
    memoire.zeroPour = bascule;
    void g.actualiser();
  };
  // Quatre blocs (aujourdhui-revu-ux-da.md, partie 1.4) :
  // 1. la frise, qui dit « fait, fait » et allume le rond de 18h ;
  // 2. la carte du soir (style.css, `.soiree`) : la question de ce qui se révèle, le compte à rebours, le message de 18h ;
  // 3. la phrase du jour, sans boîte ni étiquette, et « Voir mon portrait › » ;
  // 4. qui a déjà joué, en une phrase.
  // La question vient du serveur (`ceSoir`, la règle de ce qui se révèle, E1) : « Qui avait dit quoi ? » pour des
  // cartes, « Adopté ou rejeté ? » pour le vote ; aucune pour les titres seuls, ni les soirs « Nouveau texte ».
  // Sans le champ (un serveur d'avant le 24 décembre 2026), aucune : l'écran ne devine pas ce qu'il ne sait pas.
  const accroche = etape.ceSoir === 'cartes' ? R.attente.accroche.cartes : etape.ceSoir === 'vote' ? R.attente.accroche.vote : null;
  // Le soir sans texte (D-198 points 4 et 5 ; soir-sans-texte-ux-final.md, parties 1 et 3 ; dessin :
  // soir-sans-texte-frise-da.md, partie 4). Des champs facultatifs : sans eux (une réponse plus ancienne), l'écran
  // d'avant, sans rien de changé.
  // - Un jour de jeu sans texte à répondre (`rienARepondre`) : la frise, même sans phrase du jour (Répondre en tirets),
  //   puis juste dessous « Rien à répondre… », dans le style de « Rien à deviner… » sur Répondre : « le prochain texte
  //   s'ouvre à 18h » seulement si le 18h qui vient a un texte et que la carte dit « Révélation à 18h, dans … » ;
  //   « pour l'instant » dans tous les autres cas.
  // - Aucun texte à ce 18h (`soirSansTexte`) : si quelque chose se révèle, « Pas de nouveau texte à 18h. » s'ajoute sous
  //   le compte à rebours, en petit ; sinon, elle prend sa place, dans son style sans question, sans rôle « timer », et
  //   garde sa minuterie (l'écran se relit à 18h). Après l'abonnement, « C'est fait. » sans « À 18h. ».
  // - La veille du premier soir vide d'une série (`annonceSansTexte`) : « Jeudi à 18h, pas de nouveau texte. » sous le
  //   compte à rebours, en petit. Jamais avec la précédente : l'une suppose un texte à ce 18h, l'autre aucun.
  //
  // Un fichier de mots d'avant (Chrome, pendant le chevauchement d'une mise en ligne : les deux serveurs répondent, et
  // une page peut recevoir cet écran avec les mots d'avant) n'a pas les clés du soir sans texte : l'écran fait alors comme
  // sans le champ, la phrase d'avant, jamais `undefined` ni une ligne vide (seconde revue de code, constat 6).
  // Ainsi : ni frise ni « Rien à répondre… » sans phrase du jour ; « Nouveau texte à 18h, dans … » à la place de la
  // phrase seule ; ni annonce ni « Pas de nouveau texte à 18h. » sous le compte à rebours ; « C'est fait. À 18h. ».
  const rienARepondre = a.repere.rienARepondre === true && typeof R.attente.rienARepondre?.pourLInstant === 'string'
    && typeof R.attente.rienARepondre.aDixHuit === 'string';
  const sansTexte = a.repere.soirSansTexte === true && typeof R.attente.pasDeNouveauTexte === 'string';
  const seul = sansTexte && etape.compteARebours === 'nouveau_texte';
  // Une annonce sans jour lisible (le serveur envoie toujours les deux champs) ne casse pas l'attente : pas de ligne
  // (revue de code, constat 5).
  const annonce = !sansTexte && typeof a.annonceSansTexte?.jour === 'string' && typeof R.attente.annonceVeille === 'string' ? a.annonceSansTexte : null;
  const ligneDeLaCarte = seul ? null
    : sansTexte ? t(R.attente.pasDeNouveauTexte)
      : annonce !== null ? remplir(R.attente.annonceVeille, { Jour: majuscule(annonce.jour) }) : null;
  /** @type {HTMLElement | null} */
  let rendezVous = null;
  if (seul) {
    // Sans horloge (`recu` nul), la phrase reste, sans minuterie : elle vient de la réponse qui dessine cet écran, et
    // elle est vraie à cet instant ; sans elle, la carte n'aurait plus rien à dire. Le compte à rebours, lui, ne peut pas
    // se calculer sans horloge, d'où son absence. Aucun chemin connu n'y mène : `derniereReponse()` tient la réponse
    // d'Aujourd'hui qui a servi au dessin (revue de code, constat 6). Le retour au premier plan relit l'état (app.js).
    const phrase = h('div', { classe: 'rebours' }, t(R.attente.pasDeNouveauTexte));
    rendezVous = recu !== null ? relireALaBascule(phrase, recu.horloge, recu.recuA, aZero) : phrase;
  } else if (recu !== null) rendezVous = compteARebours(gabarit, recu.horloge, recu.recuA, aZero);
  return ecran({
    nom: 'en_attendant',
    onglets,
    corps: [
      // « Tu as rejoint {nom}. » ou « Ton cercle {nom} est créé. » dans la ligne de l'en-tête, sauf quand le message du
      // réseau la tient (cercles.js, `ligneArrivee`).
      entete(a, ligneArrivee(a, g, vue.affichage.bandeau !== null)),
      // Sans texte ce jour-là et sans le champ qui le dit (une réponse plus ancienne), ni frise, ni phrase : rien n'est
      // « fait ». La carte du soir reste seule.
      etape.phraseDuJour !== null || rienARepondre ? friseDuJour(a) : null,
      rienARepondre ? h('p', { classe: 'small rien-a-repondre' },
        t(a.repere.soirSansTexte !== true && etape.compteARebours === 'revelation' ? R.attente.rienARepondre.aDixHuit : R.attente.rienARepondre.pourLInstant)) : null,
      h('section', { classe: `soiree${accroche === null ? ' sans-accroche' : ''}` },
        accroche !== null ? h('h2', { classe: 'accroche' }, t(accroche)) : null,
        rendezVous,
        ligneDeLaCarte !== null ? h('p', { classe: 'ligne-du-soir' }, ligneDeLaCarte) : null,
        blocMessage(vue, g, seul)),
      // « Voir mon portrait › » mène à Moi, où le portrait se montre (premier-jour-ux.md, partie 2).
      etape.phraseDuJour !== null
        ? h('div', { classe: 'phrase-du-jour' }, h('p', { classe: 'p' }, etape.phraseDuJour), lien(R.attente.voirPortrait, () => g.choisirOnglet('moi')))
        : null,
      dejaJoue(a, etape),
    ],
    // 1.13 : tant qu'aucun cercle n'a trois membres, « Inviter un proche », avec sa raison juste au-dessus, sans boîte.
    // Elle est vraie : tout invité devine d'abord les trois réponses d'entrée de qui l'invite (règle 15 ; routes/entree.ts,
    // le défi). Dans un cercle qui dort (5.10), « Il faut trois joueurs pour deviner. » seule : la raison parle à qui
    // n'a jamais invité (cinq-ecarts-construits-ux.md, point 5). Le serveur distingue les deux cas comme pour Répondre
    // (`moinsDeTrois` ; D-115 point 9). Avec plusieurs cercles, la phrase seule aussi : « tes 3 premières réponses » ne
    // dit plus de quel cercle on parle (`nombreDeCercles` ; quatre-derniers-defilements-ux.md, cas 1 b). Sans ces
    // champs, la raison reste. 2.5 n'a pas de bouton principal.
    bas: incomplet ? [
      h('p', { classe: 'small raison-inviter' }, etape.moinsDeTrois === false || (etape.nombreDeCercles ?? 1) > 1
        ? t(M.cercle.incomplet) : `${t(M.cercle.incomplet)} ${t(R.attente.inviterRaison)}`),
      btn1(R.attente.inviter, () => ouvrirInviter(g, null, 'aujourdhui'), { inactif: vue.occupe }),
    ] : null,
  });
}
