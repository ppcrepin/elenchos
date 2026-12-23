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
// geste d'ouverture de la révélation (2-7) ; « Voir mon portrait », caché jusqu'à Moi (étape 3).

import {
  avis, banner, boite, btn1, btn2, compteARebours, ecran, h, label, lignes, nomPosition, p, positions, q, raisons, repere,
  retour, small, t, visage, visages,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { derniereReponse } from './aujourdhui.js';
import { bandeauArrivee, bandeauIncomplet, ouvrirInviter } from './cercles.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').EtapeRepondre} EtapeRepondre */
/** @typedef {import('../../src/contrat.ts').EtapeEnAttendant} EtapeEnAttendant */
/** @typedef {import('../../src/contrat.ts').EnvoiReponseDuJour} EnvoiReponseDuJour */
/** @typedef {import('../../src/contrat.ts').Position} Position */
/** @typedef {import('../../src/contrat.ts').ChoixRaison} ChoixRaison */

const { commun: C, repondre: R, deviner: DV, web: W } = TEXTES;

/** Le plafond de la durée de la raison (contrat.ts, `EnvoiDureeRaison`). */
const DUREE_MAX = 600;
/** Une réponse qui n'est pas partie est renvoyée une fois, au retour du réseau, ou au bout de ce délai (N18). */
const RENVOI_MS = 15_000;

const memoire = {
  /** Le texte dont on garde le choix ; un autre texte remet tout à zéro. @type {string | null} */
  texte: null,
  /** @type {'position' | 'raison'} */
  ecran: 'position',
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
  /** L'avis sous le bouton. @type {string | null} */
  avis: null,
  /** Un geste de ce module est en cours : ses boutons attendent. */
  occupe: false,
  /** Le joueur a touché « Recevoir le message de 18h » pendant cette ouverture : on lui dit ce qui s'est passé. */
  messageTouche: false,
  /** La bascule pour laquelle le compte à rebours a déjà relu l'état (une fois par bascule, jamais en boucle). */
  zeroPour: /** @type {string | null} */ (null),
};

function oublierLeChoix() {
  memoire.ecran = 'position';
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
  g.rendre();
  try {
    await f();
  } finally {
    memoire.occupe = false;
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

/** L'en-tête « Aujourd'hui · jeudi » (le jour est donné par le serveur). @param {Aujourdhui} a */
function entete(a) {
  return h('div', { classe: 'hd' }, h('h1', { classe: 'hd-titre', tabindex: -1 }, remplir(DV.entete, { jour: a.jour })));
}

/** Le repère de la journée (D-038), avec le mot de Deviner quand il n'y a rien à deviner (mots-etape2.md, partie 14).
 *  @param {Aujourdhui} a @param {'pour_l_instant' | 'aujourd_hui'} rien */
function repereDuJour(a, rien) {
  return repere(a.repere, { deviner: DV.repere.deviner, repondre: DV.repere.repondre, fait: DV.repere.fait, rienHier: R.repereRien[rien], lu: DV.repere.lu });
}

// ---------------------------------------------------------------------------------------------------------------
// 2.3, 1.12, 5.12 : le texte du jour et la position ; 2.4 : la raison

/** Signale au serveur que l'écran Répondre de ce texte s'affiche (règle 6), une fois. Un texte déjà fermé : l'état est
 *  relu (la révélation, ou le texte suivant). @param {Gestes} g @param {string} texte */
async function signaler(g, texte) {
  const r = await g.appeler('POST /api/repondre/ouvrir', { texte });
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
  return memoire.ecran === 'raison' && memoire.position !== null
    ? dessinerRaison(vue, g, a, etape, onglets, memoire.position)
    : dessinerPosition(vue, g, a, etape, onglets);
}

/** Le mot du repère quand il n'y a rien à deviner : « rien aujourd'hui » sur 5.12, « rien pour l'instant » sur 1.12
 *  (mots-etape2.md, partie 14). @param {EtapeRepondre} etape @returns {'pour_l_instant' | 'aujourd_hui'} */
const rienDe = (etape) => (etape.rienADeviner === 'aujourd_hui' ? 'aujourd_hui' : 'pour_l_instant');

/** 2.3 (1.12, 5.12) : le texte, puis « Ton avis ? ». @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a
 *  @param {EtapeRepondre} etape @param {HTMLElement} onglets */
function dessinerPosition(vue, g, a, etape, onglets) {
  const x = etape.texte;
  // Sur 5.12, le repère dit « rien aujourd'hui » et la bannière part ; sur 1.12, elle reste (mots-etape2.md, partie 14).
  const bandeau = etape.rienADeviner === 'pour_l_instant' || etape.rienADeviner === 'pour_l_instant_moins_de_trois'
    ? banner(t(R.rien[etape.rienADeviner])) : null;
  return ecran({
    nom: 'repondre',
    onglets,
    corps: [
      entete(a),
      repereDuJour(a, rienDe(etape)),
      bandeauArrivee(a, g),
      bandeau,
      label(t(C.etiquetteTexte)),
      h('h2', { classe: 'ttl' }, x.titre),
      lignes(x.lignes),
      // N4, la mention IA : sous les trois lignes, avant « Ton avis ? », jamais repliée (mots-etape2.md, partie 9).
      small(t(C.mentionIA)),
      q(t(R.tonAvis)),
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

/** 2.4 : la raison, puis « Valider ». @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a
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
      fige ? null : retour(R.changerPosition, () => { memoire.ecran = 'position'; memoire.raison = null; memoire.avis = null; g.rendre(); }),
      // Le repère, Répondre en cours (mots-etape2.md, partie 14).
      repereDuJour(a, rienDe(etape)),
      small(remplir(R.rappelAvis, { titre: x.titre, position: t(nomPosition(position)) })),
      h('h2', { classe: 'q', tabindex: -1 }, t(R.quaPese)),
      raisons(x.raisons, memoire.raison, (r) => { if (!fige && !occupe) { memoire.raison = r; g.rendre(); } }),
      small(t(R.definitive)),
    ],
    bas: [
      btn1(C.boutons.valider, () => void valider(g, x.id), { inactif: memoire.raison === null || occupe || attend }),
      avis(memoire.avis),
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
    const r = await g.appeler('POST /api/repondre', envoi);
    if (!r.joint) {
      memoire.enAttente = { envoi, secondes, renvoyee: renvoi };
      memoire.avis = C.reseau.pasEnvoye;
      if (!renvoi) attendreLeReseau(g);
      return;
    }
    memoire.enAttente = null;
    if (r.reponse.ok) {
      // La durée d'une réponse prise (P-40) ; son échec ne change rien pour le joueur.
      await g.appeler('POST /api/duree-raison', { secondes });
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
  let fait = false;
  const relancer = () => {
    if (fait) return;
    fait = true;
    window.removeEventListener('online', relancer);
    clearTimeout(minuterie);
    const x = memoire.enAttente;
    if (x !== null && memoire.texte === x.envoi.texte) void envoyer(g, x.envoi, x.secondes, true);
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

/** N10, le bloc du message de 18h, au compte à rebours (D-005, condition 1 ; CONTRAT.md, 2.13) : le bouton tant que
 *  l'accord d'iOS n'est pas demandé ; après un toucher, ce qui s'est passé. Rien sinon : pas de relance.
 *  @param {Vue} vue @param {Gestes} g */
function blocMessage(vue, g) {
  const m = vue.message;
  if (!m.disponible) return null;
  // La porte web : « ton téléphone », et le chemin de Chrome après un refus (textes/web.js). Le garde-fou de
  // natif-web.js : le message ne peut pas arriver dans ce navigateur ; la phrase après le toucher, puis plus de bloc,
  // comme après un refus (UX, porte-web-garde-fou-ux.md).
  const explication = g.web ? W.message.explication : R.message.explication;
  const refuse = g.web ? W.message.refuse : R.message.refuse;
  const impossible = g.web ? g.web.messageImpossible() : false;
  if (memoire.messageTouche) {
    const dit = impossible ? W.message.impossible : m.abonne ? R.message.abonne : m.accord === 'refuse' ? refuse : explication;
    return boite([label(t(R.message.titre)), p(t(dit)), avis(m.avis)]);
  }
  if (impossible || m.accord !== 'a_demander' || m.abonne) return null;
  return boite([
    label(t(R.message.titre)),
    p(t(explication)),
    btn2(R.message.bouton, () => { memoire.messageTouche = true; g.recevoirMessage(); }, { inactif: vue.occupe }),
    avis(m.avis),
  ]);
}

/** « Déjà joué aujourd'hui : » et les visages ; avec plusieurs cercles, un groupe par cercle, sous son nom. Rien si
 *  personne n'a joué (E10). @param {Aujourdhui} a @param {EtapeEnAttendant} etape */
function dejaJoue(a, etape) {
  if (etape.dejaJoue.length === 0) return null;
  const plusieurs = a.repere.cercles.length > 0;
  return [
    small(t(R.attente.dejaJoue)),
    ...etape.dejaJoue.map((groupe) => h('div', { role: 'group', 'aria-label': plusieurs ? groupe.cercle : null },
      plusieurs ? label(groupe.cercle) : null,
      visages(groupe.visages.map((v) => visage(v, { taille: 'S' }))))),
  ];
}

/** @param {Vue} vue @param {Gestes} g @param {Aujourdhui} a @param {EtapeEnAttendant} etape @param {HTMLElement} onglets */
export function dessinerEnAttendant(vue, g, a, etape, onglets) {
  const recu = derniereReponse() ?? vue.horloge;
  const incomplet = a.bandeau === 'cercle_incomplet';
  const gabarit = etape.compteARebours === 'revelation' ? R.attente.revelationDans : R.attente.nouveauTexteDans;
  const aZero = () => {
    // Une fois par bascule : une horloge déjà passée (une réponse ancienne, le serveur muet) ne relit pas en boucle.
    const bascule = recu?.horloge.bascule ?? null;
    if (bascule === null || memoire.zeroPour === bascule) return;
    memoire.zeroPour = bascule;
    void g.actualiser();
  };
  return ecran({
    nom: 'en_attendant',
    onglets,
    corps: [
      entete(a),
      // Sans texte ce jour-là (avant le premier jour du calendrier), ni repère ni phrase : rien n'est « fait ».
      etape.phraseDuJour !== null ? repereDuJour(a, incomplet ? 'pour_l_instant' : 'aujourd_hui') : null,
      bandeauArrivee(a, g),
      etape.phraseDuJour !== null ? boite([label(t(R.attente.phraseDuJour)), p(etape.phraseDuJour)]) : null,
      recu !== null ? compteARebours(gabarit, recu.horloge, recu.recuA, aZero) : null,
      dejaJoue(a, etape),
      bandeauIncomplet(a),
      blocMessage(vue, g),
    ],
    // 1.13 : tant qu'aucun cercle n'a trois membres, « Inviter un proche » ; 2.5 n'a pas de bouton principal.
    bas: incomplet ? btn1(R.attente.inviter, () => ouvrirInviter(g, null, 'aujourdhui'), { inactif: vue.occupe }) : null,
  });
}
