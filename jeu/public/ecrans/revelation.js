// @ts-check
// La révélation de 18h, les badges rares, les titres du dimanche, la phrase de la semaine, la fiche d'un texte : 2.7a à
// 2.7f, 3.2, 3.3a à 3.3e, 5.4 (CONTRAT.md, 2.9 ; E3, E10 ; D-011, D-024, D-025, D-067, D-112 ; R5, R6). Travail 2-7 ;
// les badges, la phrase et le vote en plusieurs écrans : lot 3 du jeu entier. Le temps de
// la révélation, la palette du soir (`data-palette="soir"` sur <html>, style.css), posée en entrant et ôtée en sortant.
// Les mots : textes/revelation.js. Les blocs : composants.js.
//
// Le parcours (maquettes 2.6 à 2.7f, 3.1 à 3.3d) :
// - à la première ouverture après 18h, l'état dit `revelationAOuvrir` : l'application montre la révélation, à sa
//   reprise (ecran.js, ligne 10). Ce module la charge (`GET /api/revelation`), note qu'elle est vue (`POST /api/vu`), et
//   la garde ensuite à l'écran jusqu'à sa fin ou à la croix, même quand l'état relu ne la demande plus ;
// - ensuite, la ligne en haut d'Aujourd'hui (« Finir la révélation › », « Revoir la révélation › », E3) la rouvre :
//   `ouvrirRevelation(g, sorte)`, posée par ecrans/aujourdhui.js. « Finir » reprend à la dernière étape vue ; « Revoir »,
//   au début ;
// - une étape à la fois, dans l'ordre que donne le serveur. Chaque étape montrée est signalée
//   (`POST /api/revelation/etape`), puis « fin » à 2.7f. Une étape tient d'un bloc (D-112), sauf le vote avec plusieurs
//   avis : un écran par cercle, le vote en tête de chacun (audit du défilement, 23 décembre 2026 : deux avis débordent
//   de 73 px sur l'iPhone SE ; maquette UX/DA, aujourdhui-revu-ux-da-2.md, 1.5). Ces écrans portent l'identifiant du
//   vote : la reprise revient au premier ; les points en comptent un par écran ;
// - une carte s'ouvre fermée et se retourne d'un toucher sur son rond « ? » (E10). « Suivant », sur une carte encore
//   fermée, la retourne d'abord : on ne passe jamais une carte sans l'avoir vue ;
// - la croix et « Jouer » ramènent à Aujourd'hui (l'état relu) ; « Le texte et ses sources » et « Voir le texte »
//   ouvrent la fiche (5.4), dont « ← Retour » ramène à la révélation.
// La fiche s'ouvre aussi d'ailleurs (Le Cercle, l'historique de Moi) : `ouvrirFiche(g, texte, retour)`, où `retour`,
// s'il est donné, est appelé quand « ← Retour » la ferme (l'historique y revient à sa page).
//
// Ce que ce module garde, dans la mémoire du script seulement (P-11) : la révélation reçue, l'étape montrée, la carte
// retournée ou non, la dernière étape signalée ; la fiche ouverte. Rien d'autre.
//
// Lectures tranchées en construisant (Front-end, à faire relire par UX) : la mise en page de chaque verdict suit les
// maquettes (2.7a : « C'était … » en grand, puis « Ça alors ! » ; 2.7b : le verdict seul en grand quand le pari est
// juste ; 2.7c : « Tu avais passé. », puis « C'était … ») et regles.md, J2, pour le jumeau (le verdict, « C'était … »,
// puis « … avait répondu la même chose. ») ; la carte d'un membre parti après 18h (D-067) se lit comme 2.7a, sans
// pari. L'avis du cercle : une barre en cinq nuances d'un seul miel, sans chiffre, le milieu écrit (D-128, D-130).

import {
  band, big, boite, btn1, btn2, curseur, ecran, h, label, lien, lignes, nomPosition, p, q, raisonCitee, retour, rouvrir, rule,
  small, t, visage, visages,
} from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';

/** @typedef {import('./type.js').Ecran} Ecran */
/** @typedef {import('./type.js').Vue} Vue */
/** @typedef {import('./type.js').Gestes} Gestes */
/** @typedef {import('../../src/contrat.ts').Revelation} Revelation */
/** @typedef {import('../../src/contrat.ts').EtapeRevelation} EtapeRevelation */
/** @typedef {import('../../src/contrat.ts').CarteRevelee} CarteRevelee */
/** @typedef {import('../../src/contrat.ts').AvisCercle} AvisCercle */
/** @typedef {import('../../src/contrat.ts').Fiche} Fiche */
/** @typedef {import('../../src/contrat.ts').IdTexte} IdTexte */
/** @typedef {import('../../src/contrat.ts').ReponseAffichee} ReponseAffichee */
/** @typedef {import('../../src/contrat.ts').Visage} Visage */
/** @typedef {import('../../src/contrat.ts').Position} Position */

const { commun: C, revelation: R, web: W } = TEXTES;

const memoire = {
  /** La révélation tient l'écran du jeu (ouverte par l'état, ou par la ligne d'Aujourd'hui). */
  ouverte: false,
  /** `auto` : ouverte par l'état (à sa reprise) ; `finir` : à sa reprise ; `revoir` : au début. @type {'auto' | 'finir' | 'revoir'} */
  mode: /** @type {'auto' | 'finir' | 'revoir'} */ ('auto'),
  /** @type {'a_charger' | 'en_cours' | 'chargee' | 'injoignable' | 'rien'} */
  etat: /** @type {'a_charger' | 'en_cours' | 'chargee' | 'injoignable' | 'rien'} */ ('a_charger'),
  /** `rien` seulement : l'enveloppe de `rien_a_reveler` dit qu'aucun texte ne s'est ouvert au dernier 18h (`sansTexte`). */
  rienSansTexte: false,
  /** @type {Revelation | null} */
  revelation: null,
  /** Le 18h qui suivait son chargement (`horloge.bascule` de la réponse, l'heure du serveur, jamais celle du téléphone) :
   *  un état relu après lui dit qu'elle est d'hier (`oublierUneRevelationPassee`). @type {string | null} */
  jusquA: /** @type {string | null} */ (null),
  /** Les écrans de la révélation reçue (`ecransDe`) : une étape, un écran, sauf le vote à plusieurs avis.
   *  @type {readonly EcranDeRevelation[]} */
  ecrans: /** @type {readonly EcranDeRevelation[]} */ ([]),
  /** L'écran montré ; `ecrans.length` : la fin (2.7f). */
  index: 0,
  /** La carte montrée est retournée. */
  retournee: false,
  /** La dernière étape signalée au serveur, pour ne pas la signaler deux fois de suite. @type {string | null} */
  signalee: null,
  /** Le focus est à poser sur l'écran qui vient (une étape nouvelle, ou la carte retournée). @type {'titre' | 'apres' | null} */
  focus: /** @type {'titre' | 'apres' | null} */ (null),
  /** Refermée par la croix ou « Jouer » : tant que l'état n'est pas relu (`vue.occupe`), l'état d'avant, qui la demandait
   *  encore, ne la rouvre pas. */
  refermee: false,
  /** La fiche ouverte (5.4). « ← Retour » ramène à ce qui était dessous : la révélation, ou l'onglet ; puis appelle
   *  `retour`, s'il a été donné à l'ouverture.
   *  @type {{ texte: IdTexte, etat: 'a_charger' | 'en_cours' | 'chargee' | 'injoignable' | 'refus', fiche: Fiche | null, retour: (() => void) | null } | null} */
  fiche: null,
  /** La porte web : la proposition de l'icône, à la fin de cette révélation (`montree`), puis après le toucher sur
   *  « Ajouter » (`touchee`) ; `non` sinon. Elle ne se fait qu'une fois par téléphone (`g.web.icone`). */
  icone: /** @type {'non' | 'montree' | 'touchee'} */ ('non'),
};

/** Le nombre d'oublis de la session : une révélation ou une fiche lue pour l'ancienne ne se range pas pour la suivante. */
let generation = 0;

/** La session change, ou n'est plus un compte (ecrans.js, `oublierLaSession` ; revue de code du 23 décembre 2026,
 *  constat 1) : la révélation et la fiche de l'ancienne se ferment, sans rien garder, et la palette du soir part. */
export function oublierLaRevelation() {
  generation += 1;
  fermer();
  memoire.mode = 'auto';
  memoire.index = 0;
  memoire.retournee = false;
  memoire.focus = null;
  memoire.refermee = false;
  paletteDuSoir(false);
}

/** L'état relu (au retour au premier plan, au toucher d'un message, au retour du réseau : app.js, `actualiser`) donne
 *  l'heure du serveur. Si elle a passé le 18h qui suivait le chargement de la révélation, celle-ci est d'hier : elle se
 *  ferme, avec la fiche ouverte par-dessus, sans rien garder, et l'état décide s'il en ouvre une autre (E3). Marie
 *  l'avait rouverte à 17h58 : de retour à 18h05, elle voit celle du jour, pas la fin de celle d'hier (revue du lot 3,
 *  constat 2). @param {import('../../src/contrat.ts').Horloge} horloge */
export function oublierUneRevelationPassee(horloge) {
  if (memoire.jusquA === null || Date.parse(horloge.instant) < Date.parse(memoire.jusquA)) return;
  fermer();
  memoire.mode = 'auto';
  memoire.index = 0;
  memoire.retournee = false;
  memoire.focus = null;
  memoire.refermee = false;
  paletteDuSoir(false);
}

/** Vrai si ce module tient l'écran du jeu : la révélation ouverte, ou une fiche (ecrans.js le demande avant l'onglet). */
export function revelationPrendLaMain() {
  return memoire.ouverte || memoire.fiche !== null;
}

// ---------------------------------------------------------------------------------------------------------------
// La palette du soir : posée par ce module le temps de la révélation, ôtée dès qu'un autre écran la remplace. Elle n'est
// jamais ôtée si quelqu'un d'autre l'a posée (le harnais des tests, par exemple).

/** @type {{ poseeIci: boolean, veille: MutationObserver | null }} */
const palette = { poseeIci: false, veille: null };

/** @param {boolean} soir */
function paletteDuSoir(soir) {
  const html = document.documentElement;
  if (soir) {
    if (html.dataset.palette !== 'soir') {
      html.dataset.palette = 'soir';
      palette.poseeIci = true;
    }
    if (palette.veille === null && typeof MutationObserver !== 'undefined') {
      const racine = document.getElementById('application');
      if (racine) {
        const veille = new MutationObserver(() => {
          if (document.querySelector('[data-revelation]')) return;
          paletteDuSoir(false);
          veille.disconnect();
          palette.veille = null;
        });
        veille.observe(racine, { childList: true });
        palette.veille = veille;
      }
    }
  } else if (palette.poseeIci) {
    delete html.dataset.palette;
    palette.poseeIci = false;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Ouvrir, charger, avancer, fermer

/** La ligne « Finir la révélation › » ou « Revoir la révélation › » (E3), pour le haut d'Aujourd'hui.
 *  @param {'finir' | 'revoir'} sorte @param {Gestes} g */
export function ligneRevelation(sorte, g) {
  return rouvrir(R.rouvrir[sorte], () => ouvrirRevelation(g, sorte));
}

/** Rouvre la révélation depuis Aujourd'hui (E3). @param {Gestes} g @param {'finir' | 'revoir'} sorte */
export function ouvrirRevelation(g, sorte) {
  memoire.ouverte = true;
  memoire.mode = sorte;
  memoire.etat = 'a_charger';
  memoire.revelation = null;
  memoire.fiche = null;
  g.rendre();
  void chargerRevelation(g).then(() => g.rendre());
}

/** Ouvre la fiche d'un texte (5.4) : depuis la révélation, ou d'ailleurs (la surprise de la semaine dans Le Cercle,
 *  l'historique de Moi). `retour` : appelé quand « ← Retour » ferme la fiche, juste avant que l'écran se redessine (par
 *  exemple, l'historique y remet sa page) ; sans lui, on retrouve simplement ce qui était dessous.
 *  @param {Gestes} g @param {IdTexte} texte @param {(() => void) | null} [retour] */
export function ouvrirFiche(g, texte, retour = null) {
  memoire.fiche = { texte, etat: 'a_charger', fiche: null, retour };
  memoire.focus = 'titre';
  g.rendre();
  void chargerFiche(g).then(() => g.rendre());
}

/** @param {Gestes} g */
async function chargerRevelation(g) {
  if (memoire.etat !== 'a_charger') return;
  memoire.etat = 'en_cours';
  const pour = generation;
  const r = await g.appeler('GET /api/revelation', null);
  if (pour !== generation) return;
  if (!r.joint) {
    memoire.etat = 'injoignable';
    return;
  }
  if (!r.reponse.ok) {
    if (r.reponse.erreur === 'rien_a_reveler') {
      // Rien à révéler (18h vient de passer, ou un départ a tout emporté) : la fin, sans rien d'autre ; « Jouer » relit
      // l'état. Jamais de nouvelle demande d'elle-même, pour ne pas tourner en rond.
      memoire.etat = 'rien';
      memoire.rienSansTexte = r.reponse.sansTexte === true;
      memoire.revelation = null;
      memoire.ecrans = [];
      memoire.index = 0;
      return;
    }
    if (r.reponse.erreur === 'non_connecte') {
      fermer();
      await g.actualiser();
      return;
    }
    memoire.etat = 'injoignable';
    return;
  }
  const rev = r.reponse.donnees;
  memoire.revelation = rev;
  memoire.jusquA = r.reponse.horloge.bascule;
  memoire.ecrans = ecransDe(rev);
  memoire.etat = 'chargee';
  const reprise = memoire.mode === 'revoir' || rev.reprise === null ? -1 : memoire.ecrans.findIndex((x) => x.etape.id === rev.reprise);
  memoire.signalee = null;
  aller(Math.max(0, reprise), g, false);
  // La première ouverture après 18h (E3) : la base note « vu », sans heure, et compte le soir même (D-066, point 4).
  void g.appeler('POST /api/vu', { objet: 'revelation', cercle: null });
}

/** @param {Gestes} g */
async function chargerFiche(g) {
  const f = memoire.fiche;
  if (f === null || f.etat !== 'a_charger') return;
  f.etat = 'en_cours';
  const pour = generation;
  const r = await g.appeler('POST /api/fiche', { texte: f.texte });
  if (pour !== generation || memoire.fiche !== f) return;
  if (!r.joint) f.etat = 'injoignable';
  else if (r.reponse.ok) { f.fiche = r.reponse.donnees; f.etat = 'chargee'; } else f.etat = 'refus';
}

/** Les écrans d'une révélation : une étape, un écran, sauf le vote avec plusieurs avis, qui en prend un par cercle
 *  (D-112 ; la maquette gardait l'avis montré à part, `avisMontre`, remis à zéro dans `aller` : ici, c'est l'écran).
 *  @typedef {{ etape: EtapeRevelation, avis: number }} EcranDeRevelation
 *  @param {Revelation} rev @returns {EcranDeRevelation[]} */
function ecransDe(rev) {
  return rev.etapes.flatMap((etape) => (etape.type === 'vote' && etape.avis.length > 1
    ? etape.avis.map((_x, avis) => ({ etape, avis }))
    : [{ etape, avis: 0 }]));
}

/** Montre l'écran `i` (ou la fin), carte fermée, et signale son étape au serveur (E3), avec le jour de la révélation :
 *  le serveur ne garde pas le signal d'une révélation d'hier (revue du lot 3, constat 2). @param {number} i
 *  @param {Gestes} g @param {boolean} [rendre] */
function aller(i, g, rendre = true) {
  const rev = memoire.revelation;
  if (rev === null) return;
  const n = memoire.ecrans.length;
  memoire.index = Math.min(Math.max(0, i), n);
  memoire.retournee = false;
  memoire.focus = 'titre';
  const id = memoire.index < n ? (memoire.ecrans[memoire.index]?.etape.id ?? null) : 'fin';
  if (id !== null && id !== memoire.signalee) {
    memoire.signalee = id;
    void g.appeler('POST /api/revelation/etape', { etape: id, jour: rev.jour });
  }
  if (rendre) g.rendre();
}

function fermer() {
  memoire.ouverte = false;
  memoire.revelation = null;
  memoire.jusquA = null;
  memoire.ecrans = [];
  memoire.etat = 'a_charger';
  memoire.fiche = null;
  memoire.signalee = null;
  memoire.icone = 'non';
}

/** La croix, « Jouer » : retour à Aujourd'hui, l'état relu (la révélation vue ne s'ouvre plus d'elle-même). @param {Gestes} g */
function quitter(g) {
  fermer();
  memoire.refermee = true;
  paletteDuSoir(false);
  void g.actualiser();
}

/** L'état demande la révélation (E3 : la première ouverture après 18h) : elle s'ouvre, à sa reprise. Juste après la croix,
 *  l'état d'avant la demande encore, le temps d'être relu : elle ne se rouvre pas pour autant. Rend vrai si l'écran
 *  attend l'état relu. @param {Vue} vue */
function ouvertureParLEtat(vue) {
  if (vue.affichage.choix.ecran !== 'revelation') {
    if (!vue.occupe) memoire.refermee = false;
    return false;
  }
  if (memoire.ouverte) return false;
  if (memoire.refermee && vue.occupe) return true;
  memoire.refermee = false;
  memoire.ouverte = true;
  memoire.mode = 'auto';
  memoire.etat = 'a_charger';
  return false;
}

/** Retourne la carte montrée, sur place (l'animation de style.css ; sans animation si l'iPhone les réduit), puis pose le
 *  focus sur ce qu'elle révèle, pour que VoiceOver le lise. @param {HTMLElement | null} ecranRevele */
function retourner(ecranRevele) {
  if (memoire.retournee) return;
  memoire.retournee = true;
  const e = ecranRevele ?? document.querySelector('section[data-revelation]');
  if (!(e instanceof HTMLElement)) return;
  e.querySelector('.rond')?.classList.add('retourne');
  const recto = e.querySelector('.rond-recto');
  if (recto instanceof HTMLButtonElement) { recto.disabled = true; recto.setAttribute('aria-hidden', 'true'); recto.tabIndex = -1; }
  const apres = e.querySelector('.apres');
  if (apres instanceof HTMLElement) {
    apres.classList.remove('cache');
    apres.removeAttribute('aria-hidden');
    const premier = apres.querySelector('[data-focus]');
    if (premier instanceof HTMLElement) premier.focus();
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Les mots d'une carte

/** Une raison dans une phrase : entre guillemets, sans son point final (« parce que « … » »). @param {string} texte */
const citeeDansPhrase = (texte) => t(`« ${texte.endsWith('.') ? texte.slice(0, -1) : texte} »`);

/** « Défavorable · « … » », « Très favorable · raison cachée », « Neutre · aucune des quatre raisons » (2.7a, E10).
 *  @param {CarteRevelee} c */
function ligneDeLaCarte(c) {
  const raison = c.raison === 'cachee' ? t(C.raisonCachee) : c.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(c.raison.texte);
  return remplir(C.ligneReponse, { position: t(nomPosition(c.position)), raison });
}

/** @param {ReponseAffichee} r */
function ligneDeReponse(r) {
  return remplir(C.ligneReponse, {
    position: t(nomPosition(r.position)), raison: r.raison === 'aucune' ? t(C.aucuneDansUneLigne) : raisonCitee(r.raison.texte),
  });
}

/** « Ton pari : Paul. », « Ton pari : Thomas, parce que « … ». », « Tu avais passé. » ; rien pour un membre parti après
 *  18h (D-067). @param {CarteRevelee} c */
function ligneDuPari(c) {
  if (c.pari === 'parti') return null;
  if (c.pari === null) return small(t(R.tuAvaisPasse));
  return small(c.pari.pourquoi === null
    ? remplir(R.tonPari, { pseudo: c.pari.visage.pseudo })
    : remplir(R.tonPariPourquoi, { pseudo: c.pari.visage.pseudo, raison: citeeDansPhrase(c.pari.pourquoi.texte) }));
}

/** Ce que la carte retournée révèle (2.7a à 2.7c ; D-024, D-067, R5). @param {CarteRevelee} c */
function ceQuiSeRevele(c) {
  const cetait = remplir(R.cetait, { pseudo: c.auteur.pseudo });
  const grand = (/** @type {string} */ s) => h('div', { classe: 'big', tabindex: -1, 'data-focus': true }, s);
  const verdict = c.verdict === 'juste' || c.verdict === 'jumeau' ? t(R.verdicts.juste)
    : c.verdict === 'juste_et_raison' || c.verdict === 'jumeau_et_raison' ? t(R.verdicts.juste_et_raison) : t(R.verdicts.faux);
  /** @type {(HTMLElement | null)[]} */
  let lignesRevelees;
  if (c.verdict === 'passe') lignesRevelees = [grand(cetait)];
  else if (c.verdict === 'faux') lignesRevelees = [grand(cetait), p(verdict)];
  else if (c.pari === 'parti') lignesRevelees = [grand(cetait), p(verdict)];
  else if (c.verdict === 'jumeau' || c.verdict === 'jumeau_et_raison') {
    lignesRevelees = [grand(verdict), p(cetait), c.pari === null ? null : p(remplir(R.jumeau, { pseudo: c.pari.visage.pseudo }))];
  } else lignesRevelees = [grand(verdict)];
  if (c.saRaison !== null) lignesRevelees.push(p(remplir(R.saRaison, { raison: raisonCitee(c.saRaison.texte) })));
  return lignesRevelees;
}

/** Le rond « ? » qui se retourne sur le rond de l'auteur (E10 ; style.css). @param {CarteRevelee} c @param {() => void} geste */
function rondQuiSeRetourne(c, geste) {
  const retourne = memoire.retournee;
  return h('div', { classe: `rond${retourne ? ' retourne' : ''}` },
    h('div', { classe: 'rond-interieur' },
      h('button', {
        type: 'button', classe: 'rond-face rond-recto', 'aria-label': t(R.retourner), geste, disabled: retourne,
        'aria-hidden': retourne ? 'true' : null, tabindex: retourne ? -1 : null,
      }, '?'),
      h('div', { classe: 'rond-face rond-verso', 'aria-hidden': 'true' }, c.auteur.rond)));
}

// ---------------------------------------------------------------------------------------------------------------
// L'avis du cercle (D-025 ; règle 10 ; D-128 ; D-130)

/** « A », « A et B », « A, B et C ». @param {readonly string[]} noms */
function enUneListe(noms) {
  if (noms.length <= 1) return noms[0] ?? '';
  return remplir(R.avis.lu.et, { premieres: noms.slice(0, -1).join(', '), derniere: noms[noms.length - 1] ?? '' });
}

/**
 * Ce que VoiceOver lit de la barre, d'une phrase (la lettre d'UX, avis-cercle-cinq-nuances-maquettes-ux.md, partie 2 ;
 * D-130 point 5 ; après D-134, UX et Game design, voiceover-barre-d134-ux.md, partie 2) : « Au milieu du cercle :
 * Neutre. », le mot écrit sous le trait (`motSousLeTrait`, jamais recalculé à part), jamais « entre » ; puis, sans
 * nombre :
 * - une seule réponse dans le cercle : « Toutes les réponses : Favorable. », sans « Aucune réponse : … » ;
 * - plusieurs réponses, toutes à parts égales : « À parts égales : Défavorable et Favorable. », dans l'ordre de la
 *   barre, puis « Aucune réponse : … » s'il y a lieu ;
 * - sinon : « Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. », puis « Aucune réponse :
 *   … » s'il y a lieu. À égalité, les réponses se lisent dans l'ordre de Répondre.
 * Le mot du milieu s'entend donc toujours une seconde fois : dans les parts s'il a un morceau sur la barre, dans
 * « Aucune réponse » sinon (un niveau juste au milieu des deux réponses, ou Neutre entre deux réponses que deux
 * niveaux séparent).
 * @param {AvisCercle} a
 */
export function avisLu(a) {
  const nom = (/** @type {number} */ i) => t(nomPosition(/** @type {Position} */ (i + 1)));
  const mot = motSousLeTrait(a.milieu);
  const debut = remplir(R.avis.lu.auMilieu, { milieu: mot === null ? '' : nom(mot - 1) });
  const donnees = a.comptes.flatMap((n, i) => (n > 0 ? [i] : []));
  const vides = a.comptes.flatMap((m, i) => (m === 0 ? [nom(i)] : []));
  const aucune = vides.length > 0 ? remplir(R.avis.lu.aucune, { positions: vides.join(', ') }) : null;
  if (donnees.length === 1) return [debut, remplir(R.avis.lu.toutes, { position: nom(/** @type {number} */ (donnees[0])) })].join(' ');
  const parts = [...new Set(a.comptes.filter((n) => n > 0))].sort((p1, p2) => p2 - p1);
  if (parts.length === 1) {
    return [debut, remplir(R.avis.lu.partsEgales, { positions: enUneListe(donnees.map(nom)) }), aucune].filter((l) => l !== null).join(' ');
  }
  const groupes = parts.map((n, k) => {
    const ceux = a.comptes.flatMap((m, i) => (m === n ? [nom(i)] : []));
    const liste = ceux.length > 1 ? remplir(R.avis.lu.egalite, { positions: enUneListe(ceux) }) : enUneListe(ceux);
    return k === 0 ? liste : remplir(R.avis.lu.puis, { positions: liste });
  });
  return [debut, remplir(R.avis.lu.plusSouvent, { groupes: t(groupes.join(' ; ')) }), aucune].filter((l) => l !== null).join(' ');
}

/** Le nom d'une réponse, de 0 (Très défavorable) à 4 (Très favorable), ses espaces insécables : « Très favorable » ne
 *  se coupe jamais (UX, avis-cercle-cinq-nuances-legende-ux.md, point 1). @param {number} i */
const nomInsecable = (i) => t(nomPosition(/** @type {Position} */ (i + 1))).replace(/ /g, '\u00a0');

/**
 * Le mot sous le trait quand les deux réponses du milieu diffèrent (un nombre pair de réponses), pour chacune des dix
 * paires « a-b » (a < b ; 1 Très défavorable … 5 Très favorable) : toujours un seul des cinq niveaux, jamais « entre …
 * et … » (D-134 point 4). Un niveau juste au milieu des deux, c'est lui (D-133 point 1 ; D-134 point 1) ; deux réponses
 * voisines, ou que deux niveaux séparent, le plus prudent, le plus près de Neutre (D-134 points 2 et 3). Le même tableau
 * est dans la règle 10 (src/regles/revelation.ts, `MOT_DU_MILIEU`), d'où la ligne « Ton cercle… » suit le mot (D-134
 * point 5) ; tests/interface/avis-du-cercle.test.ts vérifie que les deux disent la même chose.
 * @type {Readonly<Record<string, Position>>}
 */
export const MOT_DU_MILIEU = Object.freeze({
  // Voisines : la plus près de Neutre.
  '1-2': 2, '2-3': 3, '3-4': 3, '4-5': 4,
  // Un niveau juste au milieu.
  '1-3': 2, '2-4': 3, '3-5': 4, '1-5': 3,
  // Deux niveaux entre elles : Neutre (lecture de l'équipe, renversable : D-134 point 3).
  '1-4': 3, '2-5': 3,
});

/**
 * Le mot sous le trait, d'après le milieu de l'avis (règle 10) : la réponse où tombe le trait, ou, entre deux réponses,
 * celle que donne `MOT_DU_MILIEU`. Sans effet de bord ni texte : l'écran l'écrit (`nomDuMilieu`), VoiceOver le dit
 * (`avisLu`). Le trait, lui, reste au milieu de la barre (D-134 ; règle 10).
 * @param {readonly Position[]} milieu @returns {Position | null}
 */
export function motSousLeTrait(milieu) {
  const [x, y] = milieu;
  if (x === undefined) return null;
  if (y === undefined || y === x) return x;
  const [a, b] = x < y ? [x, y] : [y, x];
  return MOT_DU_MILIEU[`${a}-${b}`] ?? null;
}

/** Sous le trait : le mot de `motSousLeTrait`, ses espaces insécables. @param {AvisCercle} a */
function nomDuMilieu(a) {
  const mot = motSousLeTrait(a.milieu);
  return mot === null ? '' : nomInsecable(mot - 1);
}

/**
 * La barre de l'avis du cercle (D-128 ; D-130 points 1 et 5 ; les images validées, docs/etape-6/captures/barre-cinq-nuances/) :
 * - un morceau par réponse donnée dans le cercle, dans l'ordre de Répondre : Très défavorable à gauche, la nuance la plus
 *   foncée ; Très favorable à droite, la plus claire. Sa longueur : le nombre de proches qui ont donné cette réponse,
 *   sans chiffre. Une réponse que personne n'a donnée ne prend aucune place. Aucun morceau n'est la réponse du joueur
 *   (règle 10) ;
 * - entre deux morceaux, une fente de 2 px ; sous la barre, un lit de la couleur du fond, qui la déborde de 2 px et se
 *   voit dans les fentes (style.css) ;
 * - le trait, au milieu de la barre : autant de proches de chaque côté. Au-dessus, « le milieu du cercle » ; dessous,
 *   toujours un seul niveau (`motSousLeTrait`, D-134).
 * VoiceOver lit le bloc d'une phrase (`avisLu`) ; ce qu'il montre lui est caché.
 * @param {AvisCercle} a
 */
function graphiqueDeLAvis(a) {
  const total = a.comptes.reduce((x, y) => x + y, 0);
  const barre = h('div', { classe: 'avis-barre', 'aria-hidden': 'true' });
  let avant = 0;
  a.comptes.forEach((n, i) => {
    if (n === 0 || total === 0) return;
    // Les bords du morceau tombent aux parts cumulées ; chaque fente se prend à moitié sur ses deux voisins.
    const gauche = avant === 0 ? 0 : 1;
    const droite = avant + n === total ? 0 : 1;
    const m = h('span', { classe: `avis-morceau avis-n${i + 1}`, 'data-position': i + 1 });
    m.style.left = `calc(${(avant / total) * 100}% + ${gauche}px)`;
    m.style.width = `calc(${(n / total) * 100}% - ${gauche + droite}px)`;
    barre.append(m);
    avant += n;
  });
  barre.append(h('span', { classe: 'avis-trait' }));
  return h('div', { classe: 'avis', role: 'img', 'aria-label': avisLu(a) },
    h('div', { classe: 'avis-mots', 'aria-hidden': 'true' }, t(R.avis.leMilieuDuCercle)),
    barre,
    h('div', { classe: 'avis-nom', 'aria-hidden': 'true' }, nomDuMilieu(a)),
    legendeDeLAvis(a));
}

/**
 * La légende de la barre (D-130 point 1 : la légende 1 ; UX, avis-cercle-cinq-nuances-legende-ux.md, point 1 ; conditions
 * de la Direction artistique, avis-cercle-cinq-nuances-maquettes-da.md, partie 3) : seulement les réponses données dans
 * le cercle, dans l'ordre de la barre (le premier morceau va avec le premier nom), alignée à gauche. Chaque entrée : une
 * pastille peinte comme son morceau, puis le nom, en étain. Trois entrées au plus par rangée : une rangée jusqu'à trois
 * réponses, deux au-delà. Rien n'y est mis en valeur, ni le milieu ni la réponse du joueur (règle 10). Cachée à
 * VoiceOver, avec le reste du bloc : la phrase lue nomme déjà chaque réponse.
 * @param {AvisCercle} a
 */
function legendeDeLAvis(a) {
  const donnees = a.comptes.flatMap((n, i) => (n > 0 ? [i] : []));
  /** @type {HTMLElement[]} */
  const rangees = [];
  for (let k = 0; k < donnees.length; k += 3) {
    rangees.push(h('div', { classe: 'avis-rangee' }, donnees.slice(k, k + 3).map((i) =>
      h('span', { classe: 'avis-entree', 'data-position': i + 1 }, h('span', { classe: `avis-pastille avis-n${i + 1}` }), nomInsecable(i)))));
  }
  return h('div', { classe: 'avis-legende', 'aria-hidden': 'true' }, rangees);
}

// ---------------------------------------------------------------------------------------------------------------
// Le dessin sous la légende (D-130 points 2 et 5 ; UX, avis-cercle-dessin-sous-le-seuil-ux.md)

const SVG = 'http://www.w3.org/2000/svg';

/** Un élément SVG. @param {string} balise @param {Record<string, string | number>} attributs */
function svg(balise, attributs) {
  const e = document.createElementNS(SVG, balise);
  for (const [k, v] of Object.entries(attributs)) e.setAttribute(k, String(v));
  return e;
}

/**
 * L'amphore et le caillou, le vote des jurés d'Athènes (D-130 point 2). Les tracés exacts de la Direction artistique
 * (avis-cercle-cinq-nuances-maquettes-da.md, partie 2) : une boîte de 44 × 56, un trait de 1,75 px en étain, bouts et
 * angles arrondis, aucun remplissage sauf le caillou, penché de −12° autour de (22 ; 3,6), qui tombe dans l'embouchure
 * ouverte. Immobile, le même chaque soir quel que soit l'avis. Caché aux lecteurs d'écran : il n'a rien à dire. Caché
 * aussi tant que la place n'est pas mesurée (`dessinSiLaPlace`).
 */
function dessinGrec() {
  /** @param {string} d */
  const trace = (d) => svg('path', { class: 'avis-trace', d });
  const s = svg('svg', { viewBox: '0 0 44 56', width: 44, height: 56 });
  s.append(
    svg('path', { class: 'avis-caillou', transform: 'rotate(-12 22 3.6)',
      d: 'M18.6,3.9 C18.6,1.9 20.3,0.9 22.2,0.9 C24.4,0.9 25.4,2.2 25.4,3.6 C25.4,5.4 23.8,6.3 21.8,6.3 C20,6.3 18.6,5.4 18.6,3.9 Z' }),
    svg('ellipse', { class: 'avis-trace', cx: 22, cy: 15, rx: 6, ry: 2.2 }),
    trace('M17.6,16.5 L18.6,22.5 C12.5,23.3 9,26.5 9,31.5 C9,40.5 14,47 19.5,50.5 L18,54.5 L26,54.5 L24.5,50.5 C30,47 35,40.5 35,31.5 C35,26.5 31.5,23.3 25.4,22.5 L26.4,16.5'),
    trace('M19.5,50.5 L24.5,50.5'),
    trace('M18,18.5 C12.5,18.5 10.3,20.8 12.6,24.6'),
    trace('M26,18.5 C31.5,18.5 33.7,20.8 31.4,24.6'),
  );
  return h('div', { classe: 'avis-dessin', 'aria-hidden': 'true', hidden: true }, s);
}

/** La place que demande le dessin sous la légende : 32 px d'écart, 56 px de dessin, 24 px de marge (D-130 point 5). */
export const PLACE_DU_DESSIN = 112;

/** La place libre au bas du corps de l'écran, sous son dernier bloc visible ; négative si l'écran défile. Elle ne dépend
 *  pas du défilement. @param {HTMLElement} corps */
function placeLibre(corps) {
  const blocs = [...corps.children].filter((x) => x instanceof HTMLElement && !x.hidden);
  const bas = Math.max(...blocs.map((x) => x.getBoundingClientRect().bottom)) + corps.scrollTop;
  return corps.getBoundingClientRect().bottom - parseFloat(getComputedStyle(corps).paddingBottom) - bas;
}

/**
 * Le dessin suit l'avis du cercle : il n'est que sur un écran du vote qui montre un avis, jamais sans lui (UX,
 * avis-cercle-dessin-sous-le-seuil-ux.md, point 1). Il ne s'affiche que s'il reste 112 px libres sous la légende sur
 * tous les écrans du vote de ce soir qui ont un avis, un par cercle ; sinon, aucun ne le montre : il n'apparaît jamais
 * sur un cercle et pas sur l'autre (D-130 point 5). Un cercle sous le seuil n'a pas d'avis (le serveur ne l'envoie pas) :
 * il ne compte pas (UX, même avis, point 2). Juste après le dessin de l'écran, avant qu'il soit peint
 * (`ajusterApresLeDessin`), le dessin caché, la place se mesure avec ce qui change d'un cercle à l'autre (le repère, la
 * ligne, la barre et sa légende), posé tour à tour à la place de celui de l'écran, puis remis. Si les polices ne sont
 * pas encore chargées, le dessin reste caché jusqu'à ce qu'elles le soient, puis la place se mesure.
 * @param {HTMLElement} dessin @param {readonly HTMLElement[]} ici ce que montre l'écran
 * @param {readonly (readonly HTMLElement[])[]} tous la même chose pour chaque cercle du soir qui a un avis, `ici` compris
 */
function dessinSiLaPlace(dessin, ici, tous) {
  const mesurer = () => {
    const corps = dessin.closest('.corps');
    if (!(corps instanceof HTMLElement) || !corps.isConnected) return;
    dessin.hidden = true;
    const places = tous.map((autre) => {
      if (autre === ici) return placeLibre(corps);
      autre.forEach((x, i) => ici[i]?.replaceWith(x));
      const place = placeLibre(corps);
      ici.forEach((x, i) => autre[i]?.replaceWith(x));
      return place;
    });
    dessin.hidden = !(Math.min(...places) >= PLACE_DU_DESSIN);
  };
  aAjuster.push(() => {
    if (document.fonts.status === 'loaded') mesurer();
    else void document.fonts.ready.then(mesurer);
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Les écrans

/** Les points de progression (maquettes) : un par écran, et la fin. @param {number} total @param {number} i */
function points(total, i) {
  return h('div', { classe: 'dots', 'aria-hidden': 'true' }, Array.from({ length: total }, (_x, k) => h('i', k === i ? { classe: 'on' } : null)));
}

/** Un écran de la révélation : sous la lampe (palette du soir), la croix, les points, le geste principal.
 *  @param {Gestes} g @param {{ nom: string, corps: readonly Morceau[], bas?: HTMLElement | null }} o */
function ecranDuSoir(g, o) {
  const total = memoire.revelation === null ? 1 : memoire.ecrans.length + 1;
  const e = ecran({
    nom: o.nom,
    corps: aplatir([points(total, Math.min(memoire.index, total - 1)), ...o.corps]),
    bas: o.bas ?? null,
    croix: { nom: C.boutons.fermer, geste: () => quitter(g) },
  });
  e.setAttribute('data-revelation', '');
  return e;
}

/** Un morceau d'écran : un élément, un texte, rien, ou une suite de morceaux (deux niveaux au plus).
 *  @typedef {HTMLElement | string | null} Simple
 *  @typedef {Simple | readonly (Simple | readonly Simple[])[]} Morceau */

/** Les morceaux, à plat, dans l'ordre (composants.js n'imbrique les enfants que sur deux niveaux).
 *  @param {readonly Morceau[]} m @returns {Simple[]} */
function aplatir(m) {
  /** @type {Simple[]} */
  const sortie = [];
  /** @param {unknown} x */
  const poser = (x) => {
    if (Array.isArray(x)) for (const y of x) poser(y);
    else sortie.push(/** @type {Simple} */ (x));
  };
  poser(m);
  return sortie;
}

/** Le titre d'une étape : le premier texte de l'écran, qui reçoit le focus (VoiceOver le lit en premier).
 *  @param {string} classe @param {import('../composants.js').Enfant} contenu */
const titreDEtape = (classe, contenu) => h('h1', { classe, tabindex: -1 }, contenu);

/** @param {Gestes} g @param {Extract<EtapeRevelation, { type: 'attribution' }>} e */
function ecranAttribution(g, e) {
  const rev = /** @type {Revelation} */ (memoire.revelation);
  const c = e.carte;
  const retourne = memoire.retournee;
  const surLeRond = () => retourner(null);
  /** @type {(HTMLElement | null)[]} */
  const apres = [...ceQuiSeRevele(c)];
  if (e.points !== null) {
    apres.push(rule(), small(remplir(e.points.aujourdhui > 1 ? R.pointsPluriel : R.points, { n: e.points.aujourdhui, semaine: e.points.semaine })));
  }
  return ecranDuSoir(g, {
    nom: 'revelation_attribution',
    corps: [
      band(remplir(R.bandeau, { nom: e.cercle.nom, titre: rev.texte?.titre ?? '' })),
      titreDEtape('p', h('b', null, ligneDeLaCarte(c))),
      ligneDuPari(c),
      visages([rondQuiSeRetourne(c, surLeRond)]),
      h('div', { classe: `apres${retourne ? '' : ' cache'}`, 'aria-hidden': retourne ? null : 'true' }, apres),
    ],
    bas: btn1(C.boutons.suivant, () => {
      if (!memoire.retournee) retourner(null);
      else aller(memoire.index + 1, g);
    }),
  });
}

/** 2.7d : le vote, et l'avis de chaque cercle (un graphique par cercle, jamais additionnés : D-025). Avec plusieurs
 *  cercles, un écran par cercle, le vote en tête de chacun, et le repère « Famille · cercle 1 sur 2 » (maquette UX/DA,
 *  aujourdhui-revu-ux-da-2.md, 1.5 ; D-112 ; ses mots : mots-dimanche-soir-ux.md, point 4). « Suivant » montre l'avis du cercle suivant, puis passe aux auteurs.
 *  @param {Gestes} g @param {Extract<EtapeRevelation, { type: 'vote' }>} e @param {number} rang l'avis montré */
function ecranVote(g, e, rang) {
  const rev = /** @type {Revelation} */ (memoire.revelation);
  /** Ce qui change d'un écran du vote à l'autre : le repère, la ligne (en second titre, au-dessus de la barre, comme sur
   *  les images validées par D-130 ; UX, avis-du-cercle-barre-ux.md), la barre et sa légende. Rien pour un vote sans
   *  avis (aucun cercle au seuil de trois réponses : règle 10). @param {number} k @returns {HTMLElement[]} */
  const duCercle = (k) => {
    const x = e.avis[k];
    if (x === undefined) return [];
    const nom = e.avis.length > 1 ? remplir(R.avisDuCercle, { nom: x.cercle.nom, n: String(k + 1), total: String(e.avis.length) }) : x.cercle.nom;
    return [label(nom), h('p', { classe: 'ttl' }, x.avis.ligne), graphiqueDeLAvis(x.avis)];
  };
  const ici = duCercle(rang);
  // Le dessin suit l'avis : sans avis, ni dessin, ni rien à sa place (dessinSiLaPlace).
  const dessin = ici.length === 0 ? null : dessinGrec();
  if (dessin !== null) dessinSiLaPlace(dessin, ici, e.avis.map((_x, k) => (k === rang ? ici : duCercle(k))));
  return ecranDuSoir(g, {
    nom: 'revelation_vote',
    corps: [
      rev.texte === null ? null : band(rev.texte.titre),
      q(t(R.etLAssemblee)),
      titreDEtape('big', e.vote.titre),
      small(e.vote.ligne),
      ici.length === 0 ? null : [rule(), ...ici, dessin],
    ],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** 2.7e : les auteurs. @param {Gestes} g @param {Extract<EtapeRevelation, { type: 'auteurs' }>} e */
function ecranAuteurs(g, e) {
  const rev = /** @type {Revelation} */ (memoire.revelation);
  return ecranDuSoir(g, {
    nom: 'revelation_auteurs',
    corps: [
      rev.texte === null ? null : band(rev.texte.titre),
      titreDEtape('p', e.auteurTexte),
      e.taRaison === null ? null : [rule(), p(e.taRaison)],
    ],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** « Marie », « Marie et Hugo », « Marie, Inès et Paul ». @param {readonly Visage[]} v */
const noms = (v) => enUneListe(v.map((x) => x.pseudo));

/** Les visages des titulaires : un seul, en grand et sans nom (3.3a) ; plusieurs, avec leur nom (3.3c).
 *  @param {readonly Visage[]} v */
const visagesDes = (v) => visages(v.map((x) => visage(x, { taille: 'L', sansNom: v.length === 1 })));

/**
 * Un titre ou un badge à plusieurs titulaires tient sans défiler (D-112). Les maquettes (3.2, 3.3a à 3.3c) montrent
 * deux et trois titulaires, en grand et nommés ; Le Fidèle et Le Sans-Faute peuvent en avoir dix, aux pseudos de
 * 24 lettres. Tant que la page défilerait, elle se serre, un cran après l'autre, avant d'être peinte : les visages
 * petits et sans nom (le titre les nomme tous), puis le titre à la taille d'un titre d'écran, puis plus de visages. Le
 * premier cran qui tient reste : dix pseudos courts gardent la forme des maquettes. Rien n'est retiré que le titre ne
 * dise. Mesuré juste après le dessin, avant toute image : `rendre` (app.js) remplace l'écran d'un coup, puis appelle
 * `ajusterApresLeDessin` (revue du lot 3, constat 9) ; si les polices n'étaient pas encore chargées, mesuré de nouveau
 * une fois qu'elles le sont, depuis la forme des maquettes.
 * @param {HTMLElement} rangee les visages @param {HTMLElement} titre
 */
function tenirSansDefiler(rangee, titre) {
  /** Le cran `n` (0 : la maquette), posé sur l'écran tel qu'il est. @param {number} n */
  const cran = (n) => {
    for (const f of rangee.querySelectorAll('.face')) {
      f.classList.toggle('L', n < 1);
      f.classList.toggle('S', n >= 1);
    }
    for (const x of rangee.querySelectorAll('.nom')) if (x instanceof HTMLElement) x.hidden = n >= 1;
    titre.classList.toggle('big', n < 2);
    titre.classList.toggle('ttl', n >= 2);
    if (n >= 3) rangee.remove();
    else if (!rangee.isConnected) titre.before(rangee);
  };
  const ajuster = () => {
    const corps = titre.closest('.corps');
    if (!(corps instanceof HTMLElement) || !corps.isConnected) return;
    for (let n = 0; n <= 3; n++) {
      cran(n);
      if (corps.scrollHeight <= corps.clientHeight) return;
    }
  };
  aAjuster.push(() => {
    ajuster();
    if (document.fonts.status !== 'loaded') void document.fonts.ready.then(ajuster);
  });
}

/** Les écrans dessinés à serrer (`tenirSansDefiler`), en attendant d'être dans la page. @type {(() => void)[]} */
const aAjuster = [];

/** Juste après le dessin (app.js, `rendre`) : serre ce qui vient d'être dessiné, avant que l'image soit peinte. Un écran
 *  dessiné puis remplacé sans être posé n'est pas mesuré (`ajuster` le voit hors de la page). */
export function ajusterApresLeDessin() {
  for (const f of aAjuster.splice(0)) f();
}

/** Les titulaires et le titre d'un titre ou d'un badge, qui tiennent sans défiler (`tenirSansDefiler`).
 *  @param {readonly Visage[]} v @param {string} texte @returns {[HTMLElement, HTMLElement]} */
function titulairesEtTitre(v, texte) {
  const rangee = visagesDes(v);
  const titre = titreDEtape('big', texte);
  if (v.length > 1) tenirSansDefiler(rangee, titre);
  return [rangee, titre];
}

/** 3.3a à 3.3c : un titre de la semaine, avec au moins un titulaire (R6). @param {Gestes} g
 *  @param {Extract<EtapeRevelation, { type: 'titre' }>} e */
function ecranTitre(g, e) {
  const T = R.titres;
  return ecranDuSoir(g, {
    nom: 'revelation_titre',
    corps: [
      label(remplir(T.etiquette, { nom: e.cercle.nom })),
      ...titulairesEtTitre(e.titulaires, remplir(T.titreEtNoms, { titre: t(C.titres[e.titre]), noms: noms(e.titulaires) })),
      p(t(T[e.titre][e.titulaires.length > 1 ? 'plusieurs' : 'un'])),
    ],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** 3.3d : la surprise de la semaine, qui mène à la fiche du texte. @param {Gestes} g
 *  @param {Extract<EtapeRevelation, { type: 'surprise_semaine' }>} e */
function ecranSurprise(g, e) {
  const T = R.titres;
  return ecranDuSoir(g, {
    nom: 'revelation_surprise',
    corps: [
      label(remplir(T.surpriseDuCercle, { nom: e.cercle.nom })),
      titreDEtape('big', e.texte.titre),
      p(t(T.surpriseTexte)),
      lien(T.voirLeTexte, () => ouvrirFiche(g, e.texte.id)),
    ],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** 3.2 : un badge rare, Le Pas de Côté (le soir de la révélation du texte) ou Le Sans-Faute (le dimanche, avant les
 *  titres). Une seule étiquette, « Badge rare » avec le nom du cercle : à plusieurs cercles, elle dit lequel, et le Pas
 *  de Côté d'un mardi n'est pas un des « titres de la semaine ». Un titulaire : son visage en grand, sans nom ;
 *  plusieurs (règle 14 : « plusieurs le même soir sont possibles ») : leurs visages avec leur nom, et le pluriel ;
 *  serrés s'il le faut pour ne pas défiler (`tenirSansDefiler`).
 *  @param {Gestes} g @param {Extract<EtapeRevelation, { type: 'badge' }>} e */
function ecranBadge(g, e) {
  const B = R.badge;
  const plusieurs = e.titulaires.length > 1;
  const badge = t(C.badges[e.badge]);
  return ecranDuSoir(g, {
    nom: 'revelation_badge',
    corps: [
      label(remplir(B.etiquetteDuCercle, { nom: e.cercle.nom })),
      ...titulairesEtTitre(e.titulaires, plusieurs ? remplir(B.decrochentPlusieurs, { noms: noms(e.titulaires), badge })
        : remplir(B.decroche, { pseudo: noms(e.titulaires), badge })),
      p(t(e.badge === 'sans_faute' ? B.sansFaute : plusieurs ? B.pasDeCotePlusieurs : B.pasDeCote)),
    ],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** 3.3e : la phrase de la semaine, pour soi seul, et son curseur ; sans curseur quand la phrase ne parle d'aucune
 *  tension (le portrait encore flou, règle 18). @param {Gestes} g
 *  @param {Extract<EtapeRevelation, { type: 'phrase_semaine' }>} e */
function ecranPhrase(g, e) {
  return ecranDuSoir(g, {
    nom: 'revelation_phrase',
    corps: [label(t(R.phraseSemaine)), titreDEtape('big', e.phrase), e.curseur === null ? null : curseur(e.curseur)],
    bas: btn1(C.boutons.suivant, () => aller(memoire.index + 1, g)),
  });
}

/** 2.7f : la fin. Une révélation qu'aucun texte ne suit (`Revelation.sansTexte`, D-198 point 5) : « Pas de nouveau
 *  texte après cette révélation. », vraie jusqu'au 18h suivant, et « Continuer » à la place de « Jouer », le même geste
 *  (Aujourd'hui, qui mène à Deviner quand une manche attend). Sans révélation (`rien_a_reveler`) et sans texte au
 *  dernier 18h (`sansTexte` dans l'enveloppe) : « Pas de nouveau texte pour l'instant. », avec « Continuer ». Sans le
 *  champ (une réponse plus ancienne), la fin d'avant. @param {Gestes} g */
function ecranFin(g) {
  const texte = memoire.revelation?.texte ?? null;
  // Sans le mot (un fichier de mots d'avant, dans Chrome, pendant le chevauchement d'une mise en ligne : seconde revue
  // de code, constat 6), la fin d'avant, « Et maintenant, la question d'aujourd'hui. » et « Jouer », comme sans le champ.
  const rienSansTexte = memoire.etat === 'rien' && memoire.rienSansTexte && typeof R.fin.rienSansTexte === 'string';
  const sansTexte = (memoire.revelation?.sansTexte === true && typeof R.fin.sansTexte === 'string') || rienSansTexte;
  return ecranDuSoir(g, {
    nom: 'revelation_fin',
    corps: [
      titreDEtape('big', t(rienSansTexte ? R.fin.rienSansTexte : sansTexte ? R.fin.sansTexte : R.fin.texte)),
      texte === null ? null : lien(R.fin.sources, () => ouvrirFiche(g, texte.id)),
      propositionDeLIcone(g),
    ],
    bas: btn1(sansTexte ? C.boutons.continuer : R.fin.jouer, () => quitter(g)),
  });
}

/**
 * La porte web : l'icône sur l'écran d'accueil, proposée une fois, à la fin de la première révélation (UX : il vient de
 * voir ce que vaut le rendez-vous, et l'icône lui sert dès le lendemain ; l'accord du message est venu avant). Seulement
 * si Chrome sait la poser ; la proposition est notée dès qu'elle se montre : elle ne revient pas, même sans toucher.
 * « Jouer » (« Continuer » quand aucun texte ne suit) reste le geste principal. « Ajouter » ouvre la fenêtre de Chrome ;
 * la proposition s'efface ensuite.
 * @param {Gestes} g @returns {HTMLElement | null}
 */
function propositionDeLIcone(g) {
  const web = g.web;
  if (!web || memoire.revelation === null || memoire.icone === 'touchee') return null;
  if (memoire.icone === 'non') {
    if (!web.icone.proposable()) return null;
    web.icone.noterProposee();
    memoire.icone = 'montree';
  }
  return boite([
    p(t(W.icone.texte)),
    btn2(W.icone.ajouter, () => {
      memoire.icone = 'touchee';
      g.rendre();
      void web.icone.proposer();
    }),
  ]);
}

/** Le temps du chargement, ou sans réseau. @param {Gestes} g */
function ecranAttente(g) {
  if (memoire.etat === 'injoignable') {
    return ecranDuSoir(g, {
      nom: 'revelation',
      corps: [titreDEtape('p', t(C.reseau.injoignable))],
      bas: btn1(C.reseau.reessayer, () => { memoire.etat = 'a_charger'; g.rendre(); void chargerRevelation(g).then(() => g.rendre()); }),
    });
  }
  return ecranDuSoir(g, { nom: 'revelation', corps: [h('div', { 'aria-busy': 'true' })] });
}

/** 5.4 : la fiche d'un texte. Avant la révélation, le texte et ta réponse seulement, sans lien officiel (P-26).
 *  @param {Gestes} g */
function ecranFiche(g) {
  const f = /** @type {NonNullable<typeof memoire.fiche>} */ (memoire.fiche);
  const F = R.fiche;
  const revenir = () => {
    memoire.fiche = null;
    memoire.focus = 'titre';
    f.retour?.();
    g.rendre();
  };
  const haut = retour(C.boutons.retour, revenir);
  if (f.fiche === null) {
    const corps = f.etat === 'injoignable' ? [haut, titreDEtape('p', t(C.reseau.injoignable))]
      : f.etat === 'refus' ? [haut, titreDEtape('p', t(C.erreurs.neutre))] : [haut, h('div', { 'aria-busy': 'true' })];
    return ecran({ nom: 'fiche', corps });
  }
  const x = f.fiche;
  const r = x.revelation;
  /** @type {HTMLElement | null} */
  let scrutin = null;
  if (r.faite) {
    // La page officielle du scrutin s'ouvre dans Safari : l'application ne quitte jamais son adresse (CONTRAT.md, 1.7).
    scrutin = h('a', { classe: 'btn1', href: r.lienScrutin, target: '_blank', rel: 'noopener noreferrer', referrerpolicy: 'no-referrer',
      'data-geste-principal': true }, t(F.scrutin));
  }
  return ecran({
    nom: 'fiche',
    corps: aplatir([
      haut,
      titreDEtape('ttl', x.titre),
      small(r.quand),
      lignes(x.lignes),
      small(t(C.mentionIA)),
      x.taReponse === null ? null : p([h('b', null, t(F.taReponse)), ' ', ligneDeReponse(x.taReponse)]),
      r.faite ? [
        p([h('b', null, t(F.vote)), ' ', r.vote.titre]),
        small(r.vote.ligne),
        p(r.auteurTexte),
        r.erratum === null ? null : p(r.erratum),
        label(t(F.quatreRaisons)),
        r.raisons.map((x2) => h('div', { classe: 'listrow' }, h('span', null, raisonCitee(x2.texte)), h('span', null, x2.depute))),
      ] : null,
    ]),
    bas: scrutin,
  });
}

/** L'écran de l'étape montrée. @param {Gestes} g */
function ecranDeLEtape(g) {
  const rev = memoire.revelation;
  if (memoire.etat === 'rien') return ecranFin(g);
  if (rev === null || memoire.etat !== 'chargee') return ecranAttente(g);
  const x = memoire.ecrans[memoire.index];
  if (x === undefined) return ecranFin(g);
  const e = x.etape;
  switch (e.type) {
    case 'attribution': return ecranAttribution(g, e);
    case 'vote': return ecranVote(g, e, x.avis);
    case 'auteurs': return ecranAuteurs(g, e);
    case 'titre': return ecranTitre(g, e);
    case 'surprise_semaine': return ecranSurprise(g, e);
    case 'badge': return ecranBadge(g, e);
    case 'phrase_semaine': return ecranPhrase(g, e);
  }
}

/** Pose le focus, une fois l'écran dans la page (après `replaceChildren`, app.js) : le titre d'une étape nouvelle. */
function poserLeFocus() {
  if (memoire.focus !== 'titre') return;
  memoire.focus = null;
  queueMicrotask(() => {
    const titre = document.querySelector('section.ecran h1');
    if (titre instanceof HTMLElement) titre.focus();
  });
}

/** La révélation, à sa reprise (`GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/vu`) ; la fiche (5.4).
 *  @type {Ecran} */
export const revelation = {
  dessiner(vue, g) {
    if (ouvertureParLEtat(vue)) return ecran({ nom: 'chargement', corps: h('div', { 'aria-busy': 'true' }) });
    const fiche = memoire.fiche !== null;
    const e = fiche ? ecranFiche(g) : ecranDeLEtape(g);
    paletteDuSoir(!fiche);
    poserLeFocus();
    return e;
  },
  async charger(vue, g) {
    if (ouvertureParLEtat(vue)) return;
    if (memoire.fiche !== null) await chargerFiche(g);
    else if (memoire.ouverte) await chargerRevelation(g);
  },
};
