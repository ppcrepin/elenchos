// @ts-check
// Les petits blocs de La Tablée (étape 2, travail 2-0 ; gardien : 2-0). Origine : le haut d'`interface.js` du second
// essai (docs/essai/a-ne-pas-ouvrir-2/outillage/page/ : outils du DOM et « Blocs du téléphone »), repris le 20 décembre
// 2026, le code seulement, réécrit en modules typés : ils lisent une réponse du serveur au lieu du socle, du moteur et
// du calendrier de l'essai. Les classes sont celles de style.css.
//
// Les règles de l'essai, gardées :
// - tout se dessine avec `createElement` et `textContent`, jamais `innerHTML` (DECISIONS-TECHNIQUES 1.2) ;
// - chaque bouton a un nom lu par VoiceOver (son texte, ou `aria-label` pour un rond) ; une zone qu'on touche fait au
//   moins 44 px (style.css) ;
// - les mots viennent de textes/ et passent par la typographie (typo.js) ; aucun bloc n'invente un mot ;
// - aucun bloc n'écrit un pourcentage ni un classement : les places d'un curseur passent par le style, pas par le texte.
// Les mots qu'un bloc affiche lui sont toujours passés : un bloc ne lit pas textes/ lui-même, sauf les mots communs
// (positions, tensions, « Aucune de ces raisons », réseau).
//
// Un écran : `ecran({ corps, bas, onglets, croix, feuille, bandeau })`. Le geste principal porte
// `data-geste-principal` : le harnais vérifie qu'il se voit sans défiler (tests/navigateur/).

import { COMMUN } from './textes/commun.js';
import { remplir, typographier } from './typo.js';

/** @typedef {import('../src/contrat.ts').Visage} Visage */
/** @typedef {import('../src/contrat.ts').RaisonAffichee} RaisonAffichee */
/** @typedef {import('../src/contrat.ts').ChoixRaison} ChoixRaison */
/** @typedef {import('../src/contrat.ts').Position} Position */
/** @typedef {import('../src/contrat.ts').CurseurAffiche} CurseurAffiche */
/** @typedef {import('../src/contrat.ts').CodeTension} CodeTension */
/** @typedef {import('../src/contrat.ts').Horloge} Horloge */
/** @typedef {import('../src/contrat.ts').Repere} Repere */
/** @typedef {Node | string | null | undefined | false} EnfantSimple */
/** @typedef {EnfantSimple | readonly (EnfantSimple | readonly EnfantSimple[])[]} Enfant */
/**
 * Les attributs d'un élément : `classe`, `geste` (le toucher), puis tout attribut HTML (`aria-…`, `data-…`, `role`…).
 * Une valeur null, undefined ou false n'est pas posée ; true pose l'attribut vide.
 * @typedef {{ classe?: string, geste?: () => void } & Record<string, string | number | boolean | null | undefined | (() => void)>} Attributs
 */

// ---------------------------------------------------------------------------------------------------------------
// Les outils du DOM

/** @param {HTMLElement} e @param {Enfant} c */
function ajouter(e, c) {
  if (c === null || c === undefined || c === false) return;
  if (Array.isArray(c)) { for (const x of c) ajouter(e, x); return; }
  if (typeof c === 'string') { e.appendChild(document.createTextNode(c)); return; }
  e.appendChild(/** @type {Node} */ (c));
}

/**
 * Un élément. Exemple : `h('div', { classe: 'box' }, h('span', null, 'Texte'))`.
 * @param {string} balise
 * @param {Attributs | null} [attributs]
 * @param {...Enfant} enfants
 * @returns {HTMLElement}
 */
export function h(balise, attributs, ...enfants) {
  const e = document.createElement(balise);
  for (const [k, v] of Object.entries(attributs ?? {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'classe') e.className = String(v);
    else if (k === 'geste') e.addEventListener('click', /** @type {() => void} */ (v));
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, String(v));
  }
  for (const c of enfants) ajouter(e, c);
  return e;
}

/** Un mot fixe, typographié. @param {string} s */
export const t = (s) => typographier(s);

// ---------------------------------------------------------------------------------------------------------------
// L'écran

/**
 * Le titre de l'écran : il reçoit le focus à chaque changement d'écran, et VoiceOver le lit.
 * @param {string} texte @param {1 | 2} [niveau]
 */
export function titre(texte, niveau = 1) {
  return h(niveau === 1 ? 'h1' : 'h2', { classe: 'ttl', tabindex: -1 }, t(texte));
}

/**
 * Un écran entier : le corps qui défile, le bas (le geste principal), la barre des onglets, la croix des révélations,
 * une feuille au-dessus, et un bandeau en haut (le réseau, N18).
 * @param {{ corps: Enfant, bas?: Enfant, onglets?: HTMLElement | null, croix?: { nom: string, geste: () => void } | null,
 *   feuille?: HTMLElement | null, bandeau?: HTMLElement | null, nom?: string, seul?: boolean }} o
 */
export function ecran(o) {
  const e = h('section', { classe: `ecran${o.onglets ? ' avec-onglets' : ''}`, 'data-ecran': o.nom ?? null },
    o.bandeau ?? null,
    h('div', { classe: `corps${o.seul ? ' seul' : ''}` }, o.corps));
  const bas = Array.isArray(o.bas) ? o.bas.filter((x) => x) : o.bas ? [o.bas] : [];
  if (bas.length > 0) e.appendChild(h('div', { classe: 'bas' }, bas));
  if (o.onglets) e.appendChild(o.onglets);
  if (o.croix) e.appendChild(h('button', { type: 'button', classe: 'croix', 'aria-label': t(o.croix.nom), geste: o.croix.geste }, '×'));
  if (o.feuille) e.appendChild(o.feuille);
  return e;
}

// ---------------------------------------------------------------------------------------------------------------
// Les boutons

/** La garde d'un geste qui paraît sous le doigt : pendant ce temps après son arrivée, il est grisé et ne répond pas,
 *  par exemple au second de deux touchers rapides. Une seule valeur pour la carte d'accord du défi (defi-carte-accord-ux.md,
 *  point 1, condition 6) et pour « Valider » de Deviner, à l'arrivée sur la dernière réponse (revue de code du lot A,
 *  constat 1 ; lotA-revue-reponses-ux.md, 1). « Passer » n'en a plus : il reste sur sa réponse, rien ne paraît sous le
 *  doigt (passer-reste-sur-la-carte-ux.md, point 7). Les deux la reprennent quand une feuille qui les couvrait se ferme :
 *  « Valider » après « Relire » ou « Pourquoi », les boutons de la carte après « Qui, durée, droits »
 *  (lotA-garde-arrivee-serveur-muet-ux.md, partie 1). */
export const GARDE_CARTE_MS = 600;
/** La garde de l'écran entier après la fermeture d'une feuille qui monte du bas (app.js) : le second toucher d'un double
 *  toucher arrive en moins de 0,3 s, le seuil d'Android ; un geste voulu vient après (lotA-garde-arrivee-serveur-muet-ux.md,
 *  partie 1). Aucun signe. */
export const GARDE_FEUILLE_MS = 300;

/**
 * Le bouton principal (noir). `principal` : c'est le geste principal de l'écran (le harnais vérifie qu'il se voit).
 * @param {string} texte @param {() => void} geste @param {{ inactif?: boolean, principal?: boolean }} [o]
 */
export function btn1(texte, geste, o = {}) {
  return h('button', { type: 'button', classe: 'btn1', geste: o.inactif ? undefined : geste, 'aria-disabled': o.inactif ? 'true' : null,
    'data-geste-principal': o.principal === false ? null : true }, t(texte));
}

/** Le bouton secondaire (cerné). @param {string} texte @param {() => void} geste @param {{ inactif?: boolean }} [o] */
export function btn2(texte, geste, o = {}) {
  return h('button', { type: 'button', classe: 'btn2', geste: o.inactif ? undefined : geste, 'aria-disabled': o.inactif ? 'true' : null }, t(texte));
}

/** Un lien souligné (un bouton : il ne quitte jamais l'application). @param {string} texte @param {() => void} geste */
export function lien(texte, geste) {
  return h('button', { type: 'button', classe: 'link', geste }, t(texte));
}

/** « ← Retour » (maquettes). @param {string} texte @param {() => void} geste */
export function retour(texte, geste) {
  return h('button', { type: 'button', classe: 'plain back', geste }, t(`← ${texte}`));
}

// ---------------------------------------------------------------------------------------------------------------
// Les textes

/** @param {string} classe @param {Enfant} contenu */
const bloc = (classe, contenu) => h('div', { classe }, contenu);
/** Le bandeau à double filet caramel (« Défi de Thomas · Texte 1 sur 3 »). @param {string} s */
export const band = (s) => bloc('band', s);
/** La bannière (« Il faut trois joueurs pour deviner. »), une phrase ou des paragraphes. @param {Enfant} s */
export const banner = (s) => h('div', { classe: 'banner', role: 'status' }, s);
/** @param {string} s */ export const label = (s) => bloc('label', s);
/** @param {string} s */ export const q = (s) => bloc('q', s);
/** @param {Enfant} s */ export const p = (s) => h('p', { classe: 'p' }, s);
/** @param {string} s */ export const small = (s) => bloc('small', s);
/** @param {string} s */ export const big = (s) => bloc('big', s);
/** @param {string} s */ export const huge = (s) => bloc('huge', s);
export const rule = () => h('hr', { classe: 'rule' });
/** Une boîte (« Ta phrase du jour »). @param {Enfant} contenu */
export const boite = (contenu) => bloc('box', contenu);
/** Les trois lignes d'un texte. @param {readonly string[]} l */
export const lignes = (l) => h('div', { classe: 'lines' }, l.map((x) => h('span', null, x)));
/** Les phrases d'un état du système (N18). Le critère : une phrase en est une si elle n'apparaîtrait jamais quand le
 *  réseau, le serveur et l'envoi marchent (lotA-bande-details-da.md, partie 1). Ce sont « Pas de connexion… », le
 *  serveur muet, « Pas encore envoyé… » (et sa reprise), « Trop de demandes… » et « Ça n'a pas marché ». Posées dans une
 *  ligne qui existe, aux places que la Direction artistique a dessinées (la ligne de l'en-tête d'Aujourd'hui, la ligne
 *  d'avis d'Aujourd'hui, du défi et des écrans de passage), elles prennent le dessin du bandeau, `.reseau-sur-place`
 *  (lotA-captures-da.md, partie 2) ; ailleurs, la même phrase garde le dessin ordinaire de sa ligne. Jamais une phrase
 *  du jeu (« Tu as rejoint… », « Rien à deviner… », la phrase de retour du défi), jamais une ligne vide. */
const PHRASES_DU_SYSTEME = new Set([COMMUN.reseau.bandeau, COMMUN.reseau.injoignable, COMMUN.reseau.pasEnvoye,
  COMMUN.reseau.pasEnvoyeReessaie, COMMUN.erreurs.tropDeDemandes, COMMUN.erreurs.neutre].flatMap((s) => [s, typographier(s)]));
/** Une phrase d'un état du système (`PHRASES_DU_SYSTEME`). @param {string | null} s */
export const etatDuSysteme = (s) => s !== null && PHRASES_DU_SYSTEME.has(s);
/**
 * Une ligne d'avis, lue par VoiceOver dès qu'elle change. `bande` : la ligne est à une place que la Direction artistique
 * a dessinée (Aujourd'hui, le défi, un écran de passage) ; un état du système y prend le dessin du bandeau. Ailleurs (la
 * carte du soir, une feuille, l'entrée, le compte, les Réglages, les cercles, Moi), la ligne reste nue : la bande
 * pleine largeur déborderait d'une carte arrondie, ou serait rognée par la zone qui défile d'une feuille (revue de code
 * du quatrième tour du lot A, constat 1). `s` peut aussi être un nœud (la phrase du message de 18h avec ⓘ nommé,
 * `infosNommees`, ecrans/repondre.js) : seule une phrase peut être un état du système (intégration 3).
 * @param {Enfant} s @param {{ bande?: boolean }} [o]
 */
export const avis = (s, o = {}) => h('p', {
  classe: o.bande === true && typeof s === 'string' && etatDuSysteme(s) ? 'avis-ligne reseau-sur-place' : 'avis-ligne',
  role: 'status',
}, s ?? '');

// ---------------------------------------------------------------------------------------------------------------
// La liste des cinq positions, les raisons

/**
 * Une liste de choix, un seul pressé.
 * @template {string | number} V
 * @param {readonly { valeur: V, libelle: string, ecart?: boolean }[]} liste
 * @param {V | null} choisie
 * @param {(v: V) => void} choisir
 * @param {string} [nom] le nom du groupe, lu par VoiceOver
 */
export function choix(liste, choisie, choisir, nom) {
  return h('div', { classe: 'opts', role: 'group', 'aria-label': nom ?? null }, liste.map((x) => h('button', {
    type: 'button', classe: `opt${x.ecart ? ' gap' : ''}`, 'aria-pressed': choisie === x.valeur ? 'true' : 'false',
    geste: () => choisir(x.valeur),
  }, t(x.libelle))));
}

/** Les cinq positions, de Très défavorable à Très favorable. @param {Position | null} choisie @param {(p: Position) => void} choisir */
export function positions(choisie, choisir) {
  const l = COMMUN.positions.map((libelle, i) => ({ valeur: /** @type {Position} */ (i + 1), libelle }));
  return choix(l, choisie, choisir);
}

/** Le nom d'une position. @param {Position} p */
export const nomPosition = (p) => COMMUN.positions[p - 1] ?? '';

/** Une raison citée en fin de ligne : entre guillemets, ponctuation gardée. @param {string} texte */
export const raisonCitee = (texte) => t(`« ${texte} »`);

/**
 * Les quatre raisons dans l'ordre d'affichage, puis « Aucune de ces raisons », un peu à part.
 * @param {readonly RaisonAffichee[]} raisons @param {ChoixRaison | null} choisie @param {(r: ChoixRaison) => void} choisir
 */
export function raisons(raisons, choisie, choisir) {
  /** @type {{ valeur: ChoixRaison, libelle: string, ecart?: boolean }[]} */
  const l = raisons.map((r) => ({ valeur: r.rang, libelle: `« ${r.texte} »` }));
  l.push({ valeur: 'aucune', libelle: COMMUN.aucuneRaison, ecart: true });
  return choix(l, choisie, choisir);
}

// ---------------------------------------------------------------------------------------------------------------
// Les visages et les ronds de serviette (E7)

/**
 * Un visage : le rond (une ou deux lettres) et le pseudo dessous. Touchable s'il a un geste : son nom pour VoiceOver est
 * le pseudo, le rond lui-même n'est pas lu.
 * @param {Visage} v
 * @param {{ taille?: 'S' | 'L' | null, pose?: boolean, grise?: boolean, geste?: () => void, legendes?: readonly string[],
 *   sansNom?: boolean }} [o]
 */
export function visage(v, o = {}) {
  const touchable = o.geste !== undefined;
  return h(touchable ? 'button' : 'div', {
    type: touchable ? 'button' : null, classe: `face${o.taille ? ` ${o.taille}` : ''}`,
    'aria-pressed': touchable ? (o.pose ? 'true' : 'false') : null, 'aria-disabled': o.grise ? 'true' : null,
    'aria-label': touchable ? v.pseudo : null, geste: o.grise ? undefined : o.geste, 'data-membre': v.id,
  },
  h('span', { classe: 'dot', 'aria-hidden': 'true' }, v.rond),
  o.sansNom ? null : h('span', { classe: 'nom' }, v.pseudo),
  (o.legendes ?? []).map((l) => h('span', { classe: 'cap' }, t(l))));
}

/** Une rangée de visages, dans l'ordre donné (le serveur range par ordre d'arrivée, E10). @param {Enfant} liste */
export const visages = (liste) => h('div', { classe: 'faces' }, liste);

// ---------------------------------------------------------------------------------------------------------------
// La feuille qui monte du bas (2.2, « Relire »)

/**
 * Une feuille, avec son voile. La marque « modale » et le nom sont sur le fond qui porte les deux : le voile, nommé
 * « Fermer » ou « Retour », est dans la zone modale, et VoiceOver l'atteint, sur iPhone, même dans une feuille sans
 * bouton pour la fermer (revue de code du quatrième tour du lot A, constat 3). Le reste de l'écran devient inerte :
 * `isolerLaFeuille`.
 * @param {Enfant} contenu @param {{ fermer: () => void, nomFermer: string, nom?: string }} o
 */
export function feuille(contenu, o) {
  return h('div', { classe: 'feuille-fond', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.nom ? t(o.nom) : null },
    h('button', { type: 'button', classe: 'voile', 'aria-label': t(o.nomFermer), geste: o.fermer }),
    h('div', { classe: 'feuille' },
      h('div', { classe: 'grab', 'aria-hidden': 'true' }),
      h('div', { classe: 'feuille-defile' }, contenu)));
}

/**
 * Sous une feuille ouverte, le reste de l'écran est inerte (`inert`) : ni le doigt, ni le clavier, ni TalkBack, ni
 * VoiceOver n'y atteignent « Valider » ou les onglets ; seuls la feuille et son voile restent. Chrome ne tient pas
 * compte de `aria-modal` seul (même constat 3). Rien à retirer à la fermeture : chaque dessin refait l'écran entier, et
 * un écran sans feuille n'a rien d'inerte, quelle que soit la façon dont la feuille est partie. Appelé par `dessiner`
 * (ecrans.js), après le message du réseau, qui peut ajouter un bandeau en haut.
 * @param {HTMLElement} e l'écran
 */
export function isolerLaFeuille(e) {
  const fond = e.querySelector(':scope > .feuille-fond');
  if (fond === null) return;
  for (const x of e.children) if (x !== fond) x.setAttribute('inert', '');
}

// ---------------------------------------------------------------------------------------------------------------
// Les bandeaux

/** Le bandeau du réseau (N18) : en haut, lu par VoiceOver dès qu'il apparaît. @param {'hors_ligne' | 'injoignable'} sorte */
export function bandeauReseau(sorte) {
  return h('div', { classe: 'bandeau-reseau', role: 'status', 'aria-live': 'polite' }, phraseDuReseau(sorte));
}

/** @param {'hors_ligne' | 'injoignable'} sorte */
const phraseDuReseau = (sorte) => t(sorte === 'hors_ligne' ? COMMUN.reseau.bandeau : COMMUN.reseau.injoignable);

/*
 * L'ORDRE DES DEUX LIGNES PARTAGÉES, une seule règle (revue de Cohérence du quatrième tour du lot A, partie 2) : quand
 * deux phrases veulent la même ligne, la première de la liste la prend, les autres attendent.
 * - La ligne d'avis de Deviner : le message d'un geste (« Pas encore envoyé… », « Trop de demandes… »), puis la phrase
 *   de retour du défi, puis « Rien à deviner dans {nom} aujourd'hui. » (ecrans/deviner.js, `ligneDAvis`).
 * - La ligne d'avis des écrans de passage : le message d'un geste, puis le message du réseau (`placerLeReseau`).
 * - La ligne de l'en-tête des trois étapes : le message du réseau ou du serveur muet (`placerLeReseau`), puis « Tu as
 *   rejoint {nom}. » ou « Ton cercle {nom} est créé. », sur l'attente (ecrans/cercles.js, `ligneArrivee`), puis
 *   « Aujourd'hui · {jour} ».
 * Sur Deviner sans réseau, rien ne se dispute : le message du réseau est dans l'en-tête, « Rien à deviner… » dans la
 * ligne d'avis. Les états du système portent le dessin du bandeau (`.reseau-sur-place`), jamais les phrases du jeu.
 */

/** Les trois étapes d'Aujourd'hui : le message du réseau y prend la ligne de l'en-tête. */
const RESEAU_DANS_L_EN_TETE = Object.freeze(['deviner', 'repondre', 'en_attendant']);
/** Les écrans de passage sans en-tête : la raison de Répondre et celle du défi, le pari, la révélation du défi, et la
 *  réponse reprise du défi. Le message y prend la ligne d'avis. */
const RESEAU_DANS_L_AVIS = Object.freeze(['raison', 'entree_raison', 'entree_pari', 'entree_revele', 'entree_reprise']);

/**
 * Le message du réseau (N18), à une place qui existe déjà, sans en ajouter (derniers-defilements-ux.md, partie 3) :
 * - sur les trois étapes d'Aujourd'hui, il prend la ligne de l'en-tête, à sa hauteur : il remplace « Aujourd'hui ·
 *   {jour} », qui reste dans la page pour VoiceOver, caché à l'œil, et « Revoir / Finir la révélation › », qui ne
 *   s'ouvrirait pas sans réseau ; tout revient avec le réseau ;
 * - sur les écrans de passage sans en-tête, il s'écrit dans la ligne d'avis réservée au-dessus du bouton ; si un geste
 *   a échoué, « Pas encore envoyé… » garde la place ;
 * - ailleurs, le bandeau en haut, comme avant.
 * Le serveur muet (`injoignable`) prend la même place. Le bouton principal n'est jamais caché.
 * @param {HTMLElement} e l'écran dessiné @param {'hors_ligne' | 'injoignable'} sorte
 */
export function placerLeReseau(e, sorte) {
  const nom = e.dataset.ecran ?? '';
  const hd = e.querySelector(':scope > .corps > .hd');
  if (RESEAU_DANS_L_EN_TETE.includes(nom) && hd !== null) {
    hd.querySelector(':scope > .hd-titre')?.classList.add('cache-a-l-oeil');
    for (const l of hd.querySelectorAll(':scope > .rouvrir')) l.remove();
    hd.append(h('p', { classe: 'reseau-entete reseau-sur-place', role: 'status', 'aria-live': 'polite' }, phraseDuReseau(sorte)));
    return;
  }
  const ligne = RESEAU_DANS_L_AVIS.includes(nom) ? e.querySelector('.avis-ligne') : null;
  if (ligne !== null) {
    if ((ligne.textContent ?? '') === '') {
      ligne.textContent = phraseDuReseau(sorte);
      ligne.classList.add('reseau-sur-place');
    }
    return;
  }
  e.insertBefore(bandeauReseau(sorte), e.firstChild);
}

/** La ligne « Finir la révélation › » ou « Revoir la révélation › » (E3). @param {string} texte @param {() => void} geste */
export function rouvrir(texte, geste) {
  return h('button', { type: 'button', classe: 'rouvrir', geste }, t(texte));
}

// ---------------------------------------------------------------------------------------------------------------
// Le curseur flou, le curseur net (règle 17 ; maquettes 1.7, 4.1, 4.3, 5.11)

/** Une place d'affichage, en millièmes, en part de la largeur (CSS seulement). @param {number} m */
const part = (m) => `${Math.max(0, Math.min(1000, m)) / 10}%`;

/**
 * Ce que VoiceOver lit d'un curseur seul (premier-jour-ux-voiceover-curseurs.md, partie 1) : son nom, puis son état,
 * choisi dans cet ordre : sans réponse (`touche` faux, dans Moi seulement) ; flou ou net, « entre les deux » si le centre
 * vaut exactement 500 (la phrase du dimanche, règle 18, ne met à part que ce cas : aucun seuil inventé), sinon « vers »
 * le pôle du côté du centre. Ni chiffre ni largeur (D-026).
 * @param {CurseurAffiche & { touche?: boolean }} c @param {string} pole0 @param {string} pole1
 */
function curseurLu(c, pole0, pole1) {
  const E = COMMUN.curseurEtats;
  const pole = c.centre > 500 ? pole1 : pole0;
  const etat = c.touche === false ? E.pasDeReponse
    : c.centre === 500 ? (c.net ? E.netEntre : E.flouEntre)
      : remplir(c.net ? E.netVers : E.flouVers, { pole });
  return remplir(COMMUN.curseurLuEtat, { nom: remplir(COMMUN.curseurLu, { pole0, pole1 }), etat });
}

/** Les deux bornes de la largeur d'un curseur, en millièmes (règle 17 : `largeurPlafond` 19/20 et `largeurPlancher`
 *  1/4, src/regles/constantes.ts) : la largeur d'un curseur sans réponse pondérée, et celle d'un curseur net. Si le
 *  recalage de mi-bêta les change, ces deux nombres suivent : tests/interface/curseur.test.ts les compare au moteur. */
export const LARGEUR_DE_DEPART = 950;
export const LARGEUR_NETTE = 250;

/**
 * La densité de la bande, de 0 (la plus large, 950) à 1 (la plus étroite, 250), tirée de la largeur seule, jamais du
 * côté : sinon un pôle aurait une teinte plus forte que l'autre (Direction artistique, 1.1 A). La feuille de style en
 * fait l'opacité, avec le départ de la palette (style.css, `.bande`). Arithmétique d'affichage (CONTRAT.md 1.1).
 * @param {number} largeur en millièmes
 */
export function densite(largeur) {
  return Math.max(0, Math.min(1, (LARGEUR_DE_DEPART - largeur) / (LARGEUR_DE_DEPART - LARGEUR_NETTE)));
}

/**
 * Un curseur : ses deux mots, sa piste et sa bande, « la lampe qu'on baisse » (option A de la Direction artistique,
 * docs/etape-6/rapports/curseurs-dessin-direction-artistique.md, 1.1 A ; D-102, 24 décembre 2026 ; style.css,
 * `.curseur`). Le dessin ne lit que ce que le serveur envoie (`CurseurAffiche`, en millièmes, et `touche` dans Moi) :
 * - sans réponse (`touche` faux, dans Moi seulement) : le trait en pointillé, sans bande ;
 * - touché, quelle que soit la réponse, Neutre comprise (au bilan et en 3.3e, `touche` n'existe pas : touché) : le trait
 *   plein, et une bande de sa largeur, centrée, rognée contre la borne, jamais décalée ; d'autant plus dense qu'elle est
 *   étroite (`densite`) ; aux bords adoucis tant qu'elle est floue, francs quand elle est nette. Jamais un point : la
 *   perle a quitté les curseurs (elle reste sur la barre et sur le rond de 18h).
 * VoiceOver lit son nom et son état (`curseurLu`), sans aucun mot changé par ce dessin. Avec deux marques (4.3, toi et
 * un proche), le nom seul : leur lecture reste à écrire. La marque du proche (`creux`, `marqueDuProche`) est gardée,
 * sa piste est la nouvelle : à régler avec l'écran d'un proche.
 * @param {CurseurAffiche & { touche?: boolean }} c @param {{ creux?: boolean, autre?: CurseurAffiche | null }} [o]
 */
export function curseur(c, o = {}) {
  const [pole0, pole1] = COMMUN.tensions[c.tension];
  const vide = c.touche === false;
  /** @param {CurseurAffiche} x */
  const bande = (x) => {
    const g = x.centre - x.largeur / 2;
    const d = x.centre + x.largeur / 2;
    const classes = ['bande', x.net ? 'net' : null, g <= 0 ? 'rogne-g' : null, d >= 1000 ? 'rogne-d' : null];
    const e = h('span', { classe: classes.filter((k) => k !== null).join(' ') });
    e.style.left = part(g);
    e.style.width = part(Math.min(1000, d) - Math.max(0, g));
    e.style.setProperty('--densite', String(x.net ? 1 : densite(x.largeur)));
    return e;
  };
  /** La marque d'un proche (4.3) : ses hachures et son point creux sont gardés, mais sa piste est la nouvelle, dont le
   *  trait et les bornes passent par-dessus (`.piste::after`) ; avant, le trait passait dessous (`.track::before`), et
   *  le point creux serait maintenant barré. À régler avec l'écran d'un proche (Direction artistique, partie 2), que
   *  rien ne montre encore. @param {CurseurAffiche} x */
  const marqueDuProche = (x) => {
    if (x.net) {
      const e = h('span', { classe: 'pt hollow' });
      e.style.left = part(x.centre);
      return e;
    }
    const g = Math.max(0, x.centre - x.largeur / 2);
    const d = Math.min(1000, x.centre + x.largeur / 2);
    const e = h('span', { classe: 'haze rev' });
    e.style.left = part(g);
    e.style.width = part(d - g);
    return e;
  };
  const marque = vide ? null : o.creux === true ? marqueDuProche(c) : bande(c);
  const lu = o.autre ? t(COMMUN.curseurLu.replace('{pole0}', pole0).replace('{pole1}', pole1)) : curseurLu(c, pole0, pole1);
  return h('div', { classe: 'slider curseur', role: 'img', 'aria-label': lu },
    h('div', { classe: 'poles', 'aria-hidden': 'true' }, h('span', null, t(pole0)), h('span', null, t(pole1))),
    h('div', { classe: vide ? 'piste vide' : 'piste' }, marque, o.autre ? marqueDuProche(o.autre) : null));
}

// ---------------------------------------------------------------------------------------------------------------
// Le repère de la journée : la frise du jour (D-038 redessiné, 23 décembre 2026)
// Dessin : docs/etape-6/rapports/premier-jour-direction-artistique.md, partie 1 ; mots et lecture de VoiceOver :
// premier-jour-ux.md, partie 2. Trois stations, Deviner, Répondre, Révélation (ou Nouveau texte), avec « 18h » dans le
// troisième rond (docs/etape-6/rapports/aujourdhui-revu-ux-da.md, parties 1.2 et 1.3). Elle ne se touche jamais :
// l'étape suivante ne s'ouvre qu'après « Valider » (produit.md, le repère). Sa hauteur est la même sur tous les écrans
// d'Aujourd'hui.

/** La ligne d'objet sous chaque verbe (« les réponses d'hier », « le texte du jour », « la révélation »). Arbitrage du
 *  23 décembre 2026 : le verbe seul, `false`. La variante reste dans le code pour être montrée : `true` la pose
 *  (capture docs/etape-6/captures/premier-jour/repondre-variante-objets.png). */
export const FRISE_LIGNE_OBJET = false;

/**
 * Les mots de la frise (textes/deviner.js, `DEVINER.repere`), avec l'objet de Deviner sans rien à deviner, le mot de la
 * troisième station et son objet déjà choisis par l'écran (`objetRien`, `soir`, `objetSoir`), et, un soir sans texte où
 * rien ne se révèle, `sansTexte` (le mot « Pas de texte » est alors dans `soir`).
 * @typedef {{ deviner: string, repondre: string, soir: string, heure: string,
 *   objet: { deviner: string, repondre: string, fait: string, rien: { aujourd_hui: string } },
 *   lu: { debut: string, etape: string, soir: string, rien: string, fait: string, enCours: string, aVenir: string,
 *     rienRepondre: string, soirSansTexte: string } }} MotsFrise
 */

/**
 * La frise du jour, puis, avec plusieurs cercles, la ligne « Famille ✓ · Amis » (classe `.steps`, d'avant). Chaque
 * station porte l'état du contrat (`Repere.deviner`, `Repere.repondre`) ; la troisième, `soir`, plus `prochaine` une fois
 * Répondre fait et Deviner hors cours : c'est 18h qui s'allume, jamais en même temps que Deviner (le lendemain du dernier
 * jour, sans texte, Répondre vaut « fait » quand il reste à deviner : revue de code du 23 décembre 2026, constat 4).
 * Un seul rond allumé à la fois : celui de maintenant ; jusque-là, le troisième reste creux, comme une étape à venir.
 * Dans le rond : « 1 », « 2 », la coche une fois fait (dessinée par le style), « – » sans rien à deviner (jamais barré),
 * « 18h » pour la troisième station ; sous lui, « Révélation » ou « Nouveau texte » (`objets.soir`).
 * VoiceOver lit une phrase à la place des stations, comme une image (`role="img"`, que VoiceOver ne saute pas, à la
 * différence d'un groupe sans rien de lisible dedans : constat 7) : « Ta journée. Deviner : fait. Répondre : en cours.
 * Révélation à 18h. » La ligne des cercles reste hors de l'image, lue comme du texte.
 *
 * Le soir sans texte (D-198 point 5 ; dessin : soir-sans-texte-frise-da.md, parties 2 et 4), deux champs facultatifs du
 * repère, qu'une réponse plus ancienne n'a pas (la frise d'avant, alors, sans rien de changé) :
 * - `rienARepondre` : un jour de jeu sans texte à répondre. La station Répondre prend l'état `rien`, le même dessin que
 *   Deviner sans rien (« – » dans un rond en tirets, jamais barré, verbe en gris, filets doubles de part et d'autre),
 *   et VoiceOver lit « Rien à répondre. », jamais « fait » ni « à venir ». Le serveur envoie alors `repondre: 'fait'` :
 *   pour l'allumage du rond de 18h, `rien` compte comme `fait` (partie 2, le point de code) ;
 * - `objets.sansTexte` (l'écran le tire de `soirSansTexte`, quand rien ne se révèle) : sous le rond de 18h, le mot
 *   « Pas de texte » (`objets.soir`, choisi par l'écran), et VoiceOver lit « Pas de nouveau texte à 18h. » ; le rond
 *   ne s'allume jamais ;
 * - `objets.tirets` (l'attente seulement, avec `sansTexte`) : le rond en tirets gris de 2 px, « 18h » gardé dedans, le
 *   mot en gris, sans halo : sur l'attente, l'écran sait que rien n'arrive à 18h pour ce joueur. Sur Répondre, il ne
 *   sait pas encore ce qui se révèle : le rond reste creux, à double filet, le mot à l'encre, comme « Nouveau texte » ;
 *   seul le mot change (soir-sans-texte-trois-reponses-da.md, partie 1 ; revue de code, constat 4). Aucune couleur
 *   nouvelle.
 * @param {Repere} r
 * @param {MotsFrise} mots
 * @param {{ objetRien: string, soir: string, objetSoir: string, sansTexte?: boolean, tirets?: boolean }} objets
 */
export function repere(r, mots, objets) {
  /** @param {string} etat */
  const etatLu = (etat) => (etat === 'en_cours' ? mots.lu.enCours : etat === 'fait' ? mots.lu.fait : mots.lu.aVenir);
  /** @param {string} verbe @param {string} etat */
  const phrase = (verbe, etat) => remplir(mots.lu.etape, { verbe, etat });
  // L'état dessiné de Répondre : `rien` un jour de jeu sans texte, sinon celui du contrat. Sans les mots du soir sans
  // texte (un fichier de mots d'avant, dans Chrome, pendant le chevauchement d'une mise en ligne : seconde revue de
  // code, constat 6), la frise d'avant : « Répondre : fait. », « Nouveau texte à 18h. ».
  const repondre = r.rienARepondre === true && typeof mots.lu.rienRepondre === 'string' ? 'rien' : r.repondre;
  const sansTexte = objets.sansTexte === true && typeof mots.lu.soirSansTexte === 'string';
  const tirets = sansTexte && objets.tirets === true;
  const lu = [
    t(mots.lu.debut),
    r.deviner === 'rien' ? t(mots.lu.rien) : phrase(mots.deviner, etatLu(r.deviner)),
    repondre === 'rien' ? t(mots.lu.rienRepondre) : phrase(mots.repondre, etatLu(repondre)),
    // « Révélation à 18h. » (ou « Nouveau texte à 18h. ») : le mot de la station est choisi par l'écran ; un soir sans
    // texte où rien ne se révèle, « Pas de nouveau texte à 18h. ».
    sansTexte ? t(mots.lu.soirSansTexte) : remplir(mots.lu.soir, { quoi: objets.soir, heure: mots.heure }),
  ].join(' ');
  // Fait : le rond reste vide, la coche est dessinée par le style (style.css, `.station.fait .rond-etape::before`).
  /** @param {string} etat @param {string} chiffre */
  const rond = (etat, chiffre) => (etat === 'fait' ? null : etat === 'rien' ? '–' : chiffre);
  /** @param {string} etat @param {string} mot */
  const objet = (etat, mot) => (etat === 'fait' ? mots.objet.fait : etat === 'rien' ? objets.objetRien : mot);
  // La ligne d'objet de Répondre sans texte (masquée tant que `FRISE_LIGNE_OBJET` vaut `false`) : « rien aujourd'hui ».
  const objetRepondre = repondre === 'rien' ? mots.objet.rien.aujourd_hui : objet(repondre, mots.objet.repondre);
  /** @param {string} classe @param {Enfant} dans @param {string} verbe @param {string} ligne */
  const station = (classe, dans, verbe, ligne) => h('li', { classe: `station ${classe}` },
    h('span', { classe: 'rond-etape' }, dans),
    h('span', { classe: 'verbe' }, t(verbe)),
    FRISE_LIGNE_OBJET ? h('span', { classe: 'objet' }, t(ligne)) : null);
  // Le rond de 18h s'allume quand Répondre est fait, ou sans texte à répondre, et que Deviner n'est plus en cours ;
  // jamais le soir où il dit « Pas de texte ».
  const soirAllume = (repondre === 'fait' || repondre === 'rien') && r.deviner !== 'en_cours' && !sansTexte;
  return h('div', { classe: 'frise' },
    h('div', { classe: 'frise-dessin', role: 'img', 'aria-label': lu }, h('ol', { classe: 'frise-etapes', 'aria-hidden': 'true' },
      station(r.deviner, rond(r.deviner, '1'), mots.deviner, objet(r.deviner, mots.objet.deviner)),
      station(repondre, rond(repondre, '2'), mots.repondre, objetRepondre),
      // La troisième station porte l'heure dans son rond, et ce qui arrive sous le rond (« Révélation »).
      station(tirets ? 'soir sans-texte' : soirAllume ? 'soir prochaine' : 'soir', t(mots.heure), objets.soir, objets.objetSoir))),
    r.cercles.length > 0 ? h('div', { classe: 'steps' }, r.cercles.map((c, i) => h('span', { classe: c.etat },
      t(`${i > 0 ? '· ' : ''}${c.nom}${c.etat === 'fait' ? ' ✓' : ''}`)))) : null);
}

// ---------------------------------------------------------------------------------------------------------------
// Le compte à rebours (CONTRAT.md, partie 3)

/**
 * Le temps qui reste avant `horloge.bascule`, en millisecondes : `(bascule − instant) / vitesse`, moins le temps écoulé
 * depuis la réception de la réponse, mesuré par l'horloge monotone. Jamais l'heure du téléphone (R10).
 * @param {Horloge} horloge @param {number} ecouleMs
 */
export function tempsRestantMs(horloge, ecouleMs) {
  const brut = (Date.parse(horloge.bascule) - Date.parse(horloge.instant)) / horloge.vitesse;
  return Math.max(0, brut - ecouleMs);
}

/** Heures et minutes, arrondies à la minute au-dessus : « 0 h 01 » jusqu'à la dernière seconde, jamais « 0 h 00 »
 *  avant l'heure. @param {number} ms */
export function heuresMinutes(ms) {
  const minutes = Math.ceil(ms / 60_000);
  return { h: Math.floor(minutes / 60), mm: String(minutes % 60).padStart(2, '0') };
}

/**
 * Le compte à rebours : « Révélation à 18h, dans 9 h 48 ». Il se met à jour chaque seconde, tant qu'il est dans la
 * page, et appelle `aZero` une fois, à zéro : l'application redemande alors l'état (CONTRAT.md, partie 3). `recuA` : le
 * `performance.now()` de la réception de la réponse qui porte `horloge`.
 * @param {string} gabarit « Révélation à 18h, dans {h} h {mm} » @param {Horloge} horloge @param {number} recuA @param {() => void} aZero
 */
export function compteARebours(gabarit, horloge, recuA, aZero) {
  const e = h('div', { classe: 'rebours', role: 'timer' });
  let fini = false;
  const maj = () => {
    const reste = tempsRestantMs(horloge, performance.now() - recuA);
    const { h: heures, mm } = heuresMinutes(reste);
    e.textContent = typographier(gabarit.replace('{h}', String(heures)).replace('{mm}', mm));
    if (reste <= 0 && !fini) { fini = true; aZero(); }
  };
  maj();
  // L'écran est redessiné en entier à chaque changement : un compte à rebours qui n'est plus dans la page s'arrête.
  const minuterie = setInterval(() => {
    if (!e.isConnected) { clearInterval(minuterie); return; }
    maj();
  }, 1000);
  return e;
}

/**
 * La minuterie du compte à rebours, sans compte à rebours à l'écran : posée sur `e`, elle appelle `aZero` une fois, à
 * `horloge.bascule`, par la même règle (jamais l'heure du téléphone), et s'arrête quand `e` n'est plus dans la page.
 * Pour l'attente d'un soir sans texte où rien ne se révèle : « Pas de nouveau texte à 18h. » y prend la place du compte
 * à rebours, et l'écran doit se relire à 18h comme les autres ; sinon la phrase resterait après 18h, et désignerait le
 * soir suivant (D-198 point 7 ; soir-sans-texte-ux-final.md, partie 1, « Pour Front-end »).
 * @template {HTMLElement} E
 * @param {E} e @param {Horloge} horloge @param {number} recuA @param {() => void} aZero
 * @returns {E}
 */
export function relireALaBascule(e, horloge, recuA, aZero) {
  let fini = false;
  const voir = () => {
    if (fini || tempsRestantMs(horloge, performance.now() - recuA) > 0) return;
    fini = true;
    aZero();
  };
  voir();
  const minuterie = setInterval(() => {
    if (!e.isConnected || fini) { clearInterval(minuterie); return; }
    voir();
  }, 1000);
  return e;
}
