// @ts-check
// L'onglet Aujourd'hui (CONTRAT.md, 2.8) : l'assemblage des étapes, comme `GET /api/aujourdhui` côté serveur
// (étape 2, travail 2-0 ; gardien : 2-0). Ce module va chercher Aujourd'hui, garde la réponse le temps de l'écran, et
// passe l'étape au module qui la dessine :
//   « deviner »       ecrans/deviner.js (2-5)
//   « repondre »      ecrans/repondre.js (2-6)
//   « en_attendant »  ecrans/repondre.js (2-6)
// Tant que le serveur ne sert pas encore Aujourd'hui (`introuvable` : ses parties ne sont pas construites), l'onglet
// montre l'écran provisoire d'un compte ; le temps de la demande, un écran vide, sans mot. Quand Aujourd'hui ne vient pas (le serveur muet, ou une erreur), et que rien
// n'en est su, il montre l'état du système, « Elenchos ne répond pas. Réessaie dans un moment. », avec « Réessayer »,
// comme les autres écrans entiers (revue de code du cinquième tour du lot A, remarque 7).
// La ligne « Finir / Revoir la révélation › » (E3) se pose ici, en haut des trois étapes, une seule fois pour toutes
// (ajout de 2-7 : ecrans/revelation.js, `ligneRevelation`).
// Ajouts du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-direction-artistique.md, partie 1 ; premier-jour-ux.md,
// parties 2 et 4) : la frise du jour, commune aux trois étapes (`friseDuJour`) ; et ce que demande le point de l'onglet
// Aujourd'hui depuis Le Cercle et Moi (`journeeAFaire`, `chargerPourLePoint`). Le 24 décembre (lot A ;
// docs/etape-6/rapports/aujourdhui-revu-ux-da.md, parties 1.3 et 1.4) : la troisième station dit « Révélation » ou
// « Nouveau texte », « 18h » dans son rond ; la ligne de la révélation passe à droite de l'en-tête.

import { btn1, ecran, h, repere, titre } from '../composants.js';
import { POINT_ONGLET } from '../onglets.js';
import { TEXTES } from '../textes.js';
import { avancerBandeauCree } from './cercles.js';
import * as ecransDuCompte from './compte.js';
import { avecLaLigneDuDefi, ecranDuDefiOuvert } from './compte.js';
import { dessinerDeviner } from './deviner.js';
import { dessinerEnAttendant, dessinerRepondre } from './repondre.js';
import { ligneRevelation } from './revelation.js';
import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').Horloge} Horloge */

const { deviner: D, commun: C } = TEXTES;

/** La dernière réponse d'Aujourd'hui, et le moment de sa réception (pour le compte à rebours, CONTRAT.md, partie 3). */
const memoire = {
  /** @type {{ aujourdhui: Aujourdhui, horloge: Horloge, recuA: number } | null} */
  reponse: null,
  pasEncoreServi: false,
  /** La dernière demande d'Aujourd'hui n'a pas abouti : la phrase qui le dit, celle du serveur muet (le serveur n'a pas
   *  répondu, a répondu par une panne, ou a refusé Aujourd'hui trop de fois à la suite, `chargerAujourdhui`), ou celle
   *  de trop de demandes (revue de code du sixième tour du lot A, remarque 5) ; null si elle a abouti. Sans réponse
   *  gardée, l'onglet le dit ; avec une, le dernier état connu reste.
   *  @type {string | null} */
  panne: null,
  /** Le serveur a refusé Aujourd'hui (`etape_incorrecte`, `non_connecte`) : la réponse gardée n'est plus sûre, le point
   *  de l'onglet s'éteint jusqu'à la prochaine réponse. Sans réseau, rien ne change : le dernier état connu reste. */
  refuse: false,
  /** Le moment (horloge monotone) de la dernière demande d'Aujourd'hui revenue, quelle qu'en soit l'issue : le point de
   *  l'onglet ne redemande rien tant que l'état n'a pas été relu depuis. @type {number | null} */
  demandeA: null,
  /** Le numéro de la dernière demande partie : une réponse arrivée après une demande plus récente est ignorée (les
   *  réponses se rangent dans l'ordre des demandes, pas dans celui de leur arrivée). */
  numero: 0,
  /** Les demandes encore en route. */
  enRoute: 0,
};

/** Les relectures de l'état demandées par l'onglet après un refus d'Aujourd'hui, à la suite, depuis la dernière réponse
 *  qui n'était pas un refus (`ranger`) ou le dernier « Réessayer » (`enPanne`). Hors de `memoire` : un état relu qui
 *  n'est pas celui d'un compte oublie Aujourd'hui (`oublierAujourdhui`), et le compte repartirait de zéro.
 *  Le compte ne repart pas quand l'état relu mène ailleurs (l'accueil après une session échue, un autre onglet, un
 *  autre écran) : il repart à la réponse suivante d'Aujourd'hui qui n'est pas un refus. Avec un serveur cohérent, cela
 *  ne change rien : revenir en jeu donne une réponse normale (revue de code du huitième tour du lot A, remarque 1). */
let relectures = 0;
/** Les relectures permises à la suite. Un serveur cohérent n'en demande qu'une (une étape changée, ou une session
 *  échue, entre l'état et Aujourd'hui) ; un serveur incohérent, qui refuse Aujourd'hui quand l'état dit « en jeu », en
 *  demandait sans fin (revue de code du septième tour du lot A, remarque 3 : 250 demandes en 2,5 s). */
const RELECTURES = 2;

/** Une demande d'Aujourd'hui, numérotée. `derniere` : aucune autre n'est partie depuis (la seule à ranger).
 *  @param {Gestes} g */
async function demander(g) {
  const n = ++memoire.numero;
  memoire.enRoute++;
  try {
    const r = await g.appeler('GET /api/aujourdhui', null);
    memoire.demandeA = performance.now();
    return { r, derniere: n === memoire.numero };
  } finally {
    memoire.enRoute--;
  }
}

/** Range une réponse d'Aujourd'hui, qu'elle vienne de l'onglet ou du point. Rend vrai si l'état est à relire (un refus).
 *  @param {Awaited<ReturnType<typeof demander>>['r']} r */
function ranger(r) {
  if (!r.joint) {
    memoire.panne = C.reseau.injoignable;
    relectures = 0;
    return false;
  }
  memoire.panne = null;
  if (r.reponse.ok || (r.reponse.erreur !== 'etape_incorrecte' && r.reponse.erreur !== 'non_connecte')) relectures = 0;
  if (r.reponse.ok) {
    memoire.reponse = { aujourdhui: r.reponse.donnees, horloge: r.reponse.horloge, recuA: performance.now() };
    memoire.pasEncoreServi = false;
    memoire.refuse = false;
  } else if (r.reponse.erreur === 'introuvable') {
    memoire.reponse = null;
    memoire.pasEncoreServi = true;
  } else if (r.reponse.erreur === 'etape_incorrecte' || r.reponse.erreur === 'non_connecte') {
    memoire.refuse = true;
    return true;
  } else {
    memoire.panne = r.reponse.erreur === 'trop_de_demandes' ? C.erreurs.tropDeDemandes : C.reseau.injoignable;
  }
  return false;
}

/** Va chercher Aujourd'hui, à chaque nouvel état. Un refus relit l'état, `RELECTURES` fois à la suite au plus ; au-delà,
 *  l'onglet montre la panne, celle du serveur muet, avec « Réessayer » (`enPanne`) : la réponse gardée n'est plus sûre
 *  (`refuse`), et l'onglet ne la montre plus. @param {Vue} _vue @param {Gestes} g */
export async function chargerAujourdhui(_vue, g) {
  avancerBandeauCree(true);
  const { r, derniere } = await demander(g);
  if (!derniere || !ranger(r)) return;
  if (relectures < RELECTURES) {
    relectures += 1;
    await g.actualiser();
    return;
  }
  memoire.reponse = null;
  memoire.pasEncoreServi = false;
  memoire.panne = C.reseau.injoignable;
}

/** La session change (un jeton rangé, ou oublié) : rien de l'ancienne ne reste, et une réponse encore en route pour
 *  elle sera ignorée (P-11). */
export function oublierAujourdhui() {
  memoire.reponse = null;
  memoire.pasEncoreServi = false;
  memoire.panne = null;
  memoire.refuse = false;
  memoire.demandeA = null;
  memoire.numero++;
}

/** La dernière réponse reçue (pour les modules des étapes : le compte à rebours, la ligne de la révélation). */
export function derniereReponse() {
  return memoire.reponse;
}

// ---------------------------------------------------------------------------------------------------------------
// La frise du jour, sur les trois étapes (23 décembre 2026)

/**
 * La frise d'un Aujourd'hui : `repere` (composants.js), avec les mots de textes/deviner.js. Les lignes d'objet ne se
 * montrent que dans la variante (`FRISE_LIGNE_OBJET`) ; leurs mots sont choisis ici :
 * - sans rien à deviner, « rien aujourd'hui » sur 5.12, « rien pour l'instant » sur 1.12 et 1.13 (mots-etape2.md,
 *   partie 14) ;
 * - pour la troisième station, « Révélation » ou « Nouveau texte » (et leurs objets), la même règle que le compte à
 *   rebours (« Révélation à 18h… », « Nouveau texte à 18h… ») : sur En attendant, le serveur la donne ; sur Deviner, et
 *   sur Répondre quand il y avait à deviner, des cartes se révèlent ce soir (attente.ts) ; sinon, l'écran ne le sait pas
 *   encore, et « Nouveau texte », vrai chaque soir, ne promet rien ;
 * - un soir sans texte (`Repere.soirSansTexte`, D-198 point 5), « Pas de texte » partout où elle dirait « Nouveau
 *   texte » ; « Révélation » reste là où elle est vraie. Le rond en tirets gris sur l'attente seulement ; sur Répondre,
 *   le rond creux de « Nouveau texte » (soir-sans-texte-trois-reponses-da.md, partie 1). Sans le champ (une réponse
 *   plus ancienne), comme avant.
 * Le jour de jeu sans texte à répondre (`Repere.rienARepondre`), la station Répondre est dessinée par `repere`.
 * @param {Aujourdhui} a
 */
export function friseDuJour(a) {
  const e = a.etape;
  const O = D.repere.objet;
  const rien = e.type === 'repondre'
    ? (e.rienADeviner === 'aujourd_hui' ? O.rien.aujourd_hui : O.rien.pour_l_instant)
    : (a.bandeau === 'cercle_incomplet' ? O.rien.pour_l_instant : O.rien.aujourd_hui);
  const revele = e.type === 'en_attendant' ? e.compteARebours === 'revelation' : (e.type === 'deviner' || e.rienADeviner === null);
  // Sans le mot (un fichier de mots d'avant, dans Chrome, pendant le chevauchement d'une mise en ligne : seconde revue de
  // code, constat 6), « Nouveau texte », comme sans le champ.
  const sansTexte = !revele && a.repere.soirSansTexte === true && typeof D.repere.soirSansTexte === 'string';
  return repere(a.repere, D.repere, {
    objetRien: rien,
    soir: revele ? D.repere.soir : sansTexte ? D.repere.soirSansTexte : D.repere.soirSansRevelation,
    objetSoir: revele ? O.revelation : sansTexte ? (O.sansTexte ?? O.nouveauTexte) : O.nouveauTexte,
    sansTexte,
    // Les tirets et le gris sur l'attente seulement : sur Répondre, le rond creux, seul le mot change (constat 4).
    tirets: e.type === 'en_attendant',
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Le point de l'onglet Aujourd'hui (23 décembre 2026 ; premier-jour-ux.md, partie 4)

/** Deviner ou Répondre attend : le point de l'onglet s'allume. Rien de su, rien d'allumé ; une fois Répondre fait
 *  (En attendant), il s'éteint. Il ne dit jamais rien d'un jour passé sans jouer (D-010 point 3, D-029). */
export function journeeAFaire() {
  if (memoire.refuse) return false;
  const type = memoire.reponse?.aujourdhui.etape.type;
  return type === 'deviner' || type === 'repondre';
}

/**
 * Depuis Le Cercle et Moi : Aujourd'hui, pour le point de l'onglet, une fois par état relu (à l'ouverture, au retour au
 * premier plan, après un geste), jamais à chaque dessin ; si une demande est revenue depuis le dernier état, ou si une
 * autre est encore en route, rien. Une demande de lecture seule (`GET /api/aujourdhui` ne marque rien comme vu). Le
 * dessin de l'onglet ouvert ne l'attend pas (ecrans.js). Un refus éteint le point, sans relire l'état : ce n'est pas
 * l'onglet ouvert (relire l'état depuis ici relancerait la demande, en boucle) ; un silence laisse le dernier état connu.
 * @param {Vue} vue @param {Gestes} g
 */
export async function chargerPourLePoint(vue, g) {
  avancerBandeauCree(false);
  if (!POINT_ONGLET || memoire.enRoute > 0) return;
  if (memoire.demandeA !== null && vue.horloge !== null && memoire.demandeA >= vue.horloge.recuA) return;
  const { r, derniere } = await demander(g);
  if (derniere) ranger(r);
}

/**
 * La phrase de retour d'un défi arrêté pendant qu'il était ouvert (D-117, point 3 d ; defi-arrete-sur-deviner-ux.md),
 * prise au lot 7 : `prendreAvisDuRetour()` (ecrans/compte.js, sur sa branche) la rend une fois, puis null, et la marque
 * vue. Absente de cette branche jusqu'à l'intégration : lue par l'espace de noms du module, elle vaut `undefined`, et
 * rien ne se passe ; une fois fusionnée, elle sert sans autre retouche.
 * @returns {string | null}
 */
function prendreLeRetourDuDefi() {
  const prendre = /** @type {{ prendreAvisDuRetour?: unknown }} */ (/** @type {unknown} */ (ecransDuCompte)).prendreAvisDuRetour;
  if (typeof prendre !== 'function') return null;
  const phrase = prendre();
  return typeof phrase === 'string' && phrase !== '' ? phrase : null;
}

/**
 * Aujourd'hui n'est pas venu, et rien n'en est su : l'état du système (celui du serveur muet, ou de trop de demandes),
 * et « Réessayer », qui relit l'état, puis
 * Aujourd'hui (socle.js, `injoignable`, avec la barre des onglets : Le Cercle et Moi restent). Le message du réseau,
 * quand il est là, est seul à se voir : le titre reste pour VoiceOver, comme sur les trois étapes. Sans cela, hors
 * ligne, « Pas de connexion. Elenchos réessaie tout seul. » et « Elenchos ne répond pas. Réessaie dans un moment. » se
 * voyaient ensemble, et se contredisaient (revue de code du sixième tour du lot A, constat 1). « Réessayer » reste.
 * @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets
 */
function enPanne(vue, g, onglets) {
  const e = ecran({
    nom: 'aujourdhui', onglets,
    corps: [titre(memoire.panne ?? C.reseau.injoignable)],
    // « Réessayer » rend ses relectures à l'onglet (`chargerAujourdhui`).
    bas: btn1(C.reseau.reessayer, () => { relectures = 0; void g.actualiser(); }, { inactif: vue.occupe }),
  });
  if (vue.affichage.bandeau !== null) e.querySelector('h1')?.classList.add('cache-a-l-oeil');
  return e;
}

/**
 * Aujourd'hui pas encore là (l'ouverture) : un écran vide, sans mot, marqué occupé, le temps de la demande ; jamais
 * l'écran provisoire, qui n'est que pour un serveur qui ne sert pas encore Aujourd'hui (revue de code du sixième tour du
 * lot A, constat 2 ; le même écran que celui du lot 7 écrans). Il a un titre, pour VoiceOver seul : le nom de l'onglet,
 * « Aujourd'hui ». La main s'y pose, puis passe au titre de l'étape quand elle arrive (app.js, `titreTenu`).
 * @param {HTMLElement} onglets
 */
function enChargement(onglets) {
  const nom = titre(C.onglets.aujourdhui);
  nom.classList.add('cache-a-l-oeil');
  return ecran({ nom: 'aujourdhui', onglets, corps: [nom, h('div', { 'aria-busy': 'true' })] });
}

/** @param {Vue} vue @param {Gestes} g @param {HTMLElement} onglets */
export function ongletAujourdhui(vue, g, onglets) {
  // Le défi d'un joueur inscrit, ouvert par la ligne « Défi de {pseudo} à finir › », prend la place de l'onglet jusqu'à
  // Rejoindre ; la ligne se pose sous celle de la révélation (ajout de 2-3 : ecrans/compte.js).
  // L'étape est-elle celle de l'état relu ? Le temps de la demande, l'onglet montre celle d'avant (ecrans/compte.js, le
  // défi qui s'arrête).
  const r = memoire.reponse;
  const aJour = r !== null && vue.horloge !== null && r.recuA >= vue.horloge.recuA;
  const defi = ecranDuDefiOuvert(vue, g, r === null ? null : { type: r.aujourdhui.etape.type, aJour });
  if (defi !== null) return defi;
  // Aujourd'hui n'est pas venu (le serveur muet, ou une erreur), et rien n'en est su : l'état du système et « Réessayer »
  // (lot A). Puis, Aujourd'hui pas encore là (l'ouverture, ou la phrase due, qui efface l'étape gardée) : l'écran vide du
  // lot A, `enChargement`, le temps de la demande ; ni l'étape d'avant, ni l'écran provisoire, qui n'est que pour un
  // serveur qui ne sert pas encore Aujourd'hui (UX, deja-membre-premier-dessin-ux.md, question 2). Aucun des trois n'est
  // l'étape de l'état relu : la ligne du défi s'y pose sans être à jour (`false`), comme sur l'écran provisoire du lot 7
  // écrans (revue de code du huitième tour du lot A, partie 4 ; intégration 3).
  if (r === null && memoire.panne !== null && !memoire.pasEncoreServi) return avecLaLigneDuDefi(vue, g, enPanne(vue, g, onglets), false);
  if (r === null && !memoire.pasEncoreServi) return enChargement(onglets);
  if (r === null) return avecLaLigneDuDefi(vue, g, provisoire(vue, g, { nom: 'aujourdhui', onglets }), false);
  const etape = r.aujourdhui.etape;
  // La phrase de retour du défi, sur Deviner seulement (ailleurs, le lot 7 l'écrit lui-même) : Deviner la prend quand il
  // dessine une manche, et la garde pour ses dessins suivants (`annoncerSurDeviner`).
  const e = etape.type === 'deviner' ? dessinerDeviner(vue, g, r.aujourdhui, etape, onglets, prendreLeRetourDuDefi)
    : etape.type === 'repondre' ? dessinerRepondre(vue, g, r.aujourdhui, etape, onglets)
      : dessinerEnAttendant(vue, g, r.aujourdhui, etape, onglets);
  // En haut d'Aujourd'hui, jusqu'au 18h suivant (E3) : sur les trois étapes, pas sur leurs écrans de passage (la raison,
  // un refus après 18h, la réponse en retard). À droite, sur la ligne de l'en-tête : une rangée de 44 px de moins sur
  // chaque étape, de 18h au 18h suivant (aujourdhui-revu-ux-da.md, partie 1.4) ; sans en-tête, en haut, comme avant.
  const ligne = r.aujourdhui.revoirRevelation;
  if (ligne !== null && ['deviner', 'repondre', 'en_attendant'].includes(e.dataset.ecran ?? '')) {
    const hd = e.querySelector('.corps > .hd');
    const l = ligneRevelation(ligne, g);
    if (hd !== null) hd.append(l); else e.querySelector('.corps')?.prepend(l);
  }
  return avecLaLigneDuDefi(vue, g, e, aJour);
}
