// @ts-check
// L'onglet Aujourd'hui (CONTRAT.md, 2.8) : l'assemblage des étapes, comme `GET /api/aujourdhui` côté serveur
// (étape 2, travail 2-0 ; gardien : 2-0). Ce module va chercher Aujourd'hui, garde la réponse le temps de l'écran, et
// passe l'étape au module qui la dessine :
//   « deviner »       ecrans/deviner.js (2-5)
//   « repondre »      ecrans/repondre.js (2-6)
//   « en_attendant »  ecrans/repondre.js (2-6)
// Tant que le serveur ne sert pas encore Aujourd'hui (`introuvable` : ses parties ne sont pas construites), l'onglet
// montre l'écran provisoire d'un compte ; le temps de la demande, un écran vide, sans mot.
// La ligne « Finir / Revoir la révélation › » (E3) se pose ici, en haut des trois étapes, une seule fois pour toutes
// (ajout de 2-7 : ecrans/revelation.js, `ligneRevelation`).
// Ajouts du 23 décembre 2026 (docs/etape-6/rapports/premier-jour-direction-artistique.md, partie 1 ; premier-jour-ux.md,
// parties 2 et 4) : la frise du jour, commune aux trois étapes (`friseDuJour`) ; et ce que demande le point de l'onglet
// Aujourd'hui depuis Le Cercle et Moi (`journeeAFaire`, `chargerPourLePoint`).

import { ecran, h, repere } from '../composants.js';
import { POINT_ONGLET } from '../onglets.js';
import { TEXTES } from '../textes.js';
import { avancerBandeauCree } from './cercles.js';
import { avecLaLigneDuDefi, ecranDuDefiOuvert } from './compte.js';
import { dessinerDeviner } from './deviner.js';
import { dessinerEnAttendant, dessinerRepondre } from './repondre.js';
import { ligneRevelation } from './revelation.js';
import { provisoire } from './socle.js';

/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Aujourdhui} Aujourdhui */
/** @typedef {import('../../src/contrat.ts').Horloge} Horloge */

const { deviner: D } = TEXTES;

/** La dernière réponse d'Aujourd'hui, et le moment de sa réception (pour le compte à rebours, CONTRAT.md, partie 3). */
const memoire = {
  /** @type {{ aujourdhui: Aujourdhui, horloge: Horloge, recuA: number } | null} */
  reponse: null,
  pasEncoreServi: false,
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
  if (!r.joint) return false;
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
  }
  return false;
}

/** Va chercher Aujourd'hui, à chaque nouvel état. @param {Vue} _vue @param {Gestes} g */
export async function chargerAujourdhui(_vue, g) {
  avancerBandeauCree(true);
  const { r, derniere } = await demander(g);
  if (derniere && ranger(r)) await g.actualiser();
}

/** La session change (un jeton rangé, ou oublié) : rien de l'ancienne ne reste, et une réponse encore en route pour
 *  elle sera ignorée (P-11). */
export function oublierAujourdhui() {
  memoire.reponse = null;
  memoire.pasEncoreServi = false;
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
 * - pour 18h, la même règle que le compte à rebours (« Révélation dans… », « Nouveau texte dans… ») : sur En attendant,
 *   le serveur la donne ; sur Deviner, et sur Répondre quand il y avait à deviner, des cartes se révèlent ce soir
 *   (attente.ts) ; sinon, l'écran ne le sait pas encore, et « un nouveau texte », vrai chaque soir, ne promet rien.
 * @param {Aujourdhui} a
 */
export function friseDuJour(a) {
  const e = a.etape;
  const O = D.repere.objet;
  const rien = e.type === 'repondre'
    ? (e.rienADeviner === 'aujourd_hui' ? O.rien.aujourd_hui : O.rien.pour_l_instant)
    : (a.bandeau === 'cercle_incomplet' ? O.rien.pour_l_instant : O.rien.aujourd_hui);
  const soir = e.type === 'en_attendant'
    ? (e.compteARebours === 'revelation' ? O.revelation : O.nouveauTexte)
    : (e.type === 'deviner' || e.rienADeviner === null ? O.revelation : O.nouveauTexte);
  return repere(a.repere, D.repere, { objetRien: rien, objetSoir: soir });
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
  // Aujourd'hui pas encore là (l'ouverture, ou la phrase due, qui efface l'étape gardée) : un écran vide, sans mot,
  // marqué occupé pour VoiceOver, le temps de la demande ; ni l'étape d'avant, ni l'écran provisoire, qui n'est que pour
  // un serveur qui ne sert pas encore Aujourd'hui (UX, deja-membre-premier-dessin-ux.md, question 2).
  if (r === null && !memoire.pasEncoreServi) return ecran({ nom: 'aujourdhui', onglets, corps: [h('div', { 'aria-busy': 'true' })] });
  if (r === null) return avecLaLigneDuDefi(vue, g, provisoire(vue, g, { nom: 'aujourdhui', onglets }), false);
  const etape = r.aujourdhui.etape;
  const e = etape.type === 'deviner' ? dessinerDeviner(vue, g, r.aujourdhui, etape, onglets)
    : etape.type === 'repondre' ? dessinerRepondre(vue, g, r.aujourdhui, etape, onglets)
      : dessinerEnAttendant(vue, g, r.aujourdhui, etape, onglets);
  // En haut d'Aujourd'hui, jusqu'au 18h suivant (E3) : sur les trois étapes, pas sur leurs écrans de passage (la raison,
  // un refus après 18h, la réponse en retard).
  const ligne = r.aujourdhui.revoirRevelation;
  if (ligne !== null && ['deviner', 'repondre', 'en_attendant'].includes(e.dataset.ecran ?? '')) {
    e.querySelector('.corps')?.prepend(ligneRevelation(ligne, g));
  }
  return avecLaLigneDuDefi(vue, g, e, aJour);
}
