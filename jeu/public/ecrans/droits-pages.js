// @ts-check
// « Qui, durée, droits » en pages (D-115, point 2 ; mots-jeu-entier.md, partie 10.5) : une ouverture, puis chaque partie
// sur des écrans qu'on tourne. Le même dessin dans les Réglages (ecrans/reglages.js) et dans la feuille de la carte
// d'accord (ecrans/entree.js), avec ses blancs (`GET /api/droits`) et, dans un navigateur, les lignes de la porte web
// (`partiesDeN6`).
//
// - L'ouverture : le cadre « En bref », mot pour mot, puis les onze titres, à la suite, soulignés, séparés par « · ».
//   VoiceOver lit la rangée comme une liste nommée « Sommaire » ; les « · » ne sont pas lus. « Qui » et « Âge », plus
//   étroits que 44 points, ont une zone de toucher élargie sans changer l'écart qu'on voit.
// - Une partie : son titre, répété sur chacun de ses écrans, « 1 sur 2 » dessous si elle en prend plusieurs ; ses lignes,
//   jamais coupées entre deux écrans ; en bas, « ← Retour » à gauche (dès le deuxième écran) et « Suivant › » à droite
//   (sauf sur le dernier), les mots de `COMMUN.pages`. On tourne dans une partie, pas d'une partie à l'autre.
// - VoiceOver : sur le titre à l'ouverture d'une partie, sur la première ligne après un tour, et, revenu au sommaire, sur
//   le titre de la partie qu'on vient de lire, pour reprendre où l'on en était (Juridique,
//   qui-duree-droits-pages-juridique.md, 1.2, point 4).
// - La coupe se mesure sur le téléphone, pas dans le texte : la partie se dessine une fois entière, juste après le dessin
//   (app.js pose l'écran dans la page aussitôt, rien ne s'affiche entre les deux), chaque ligne est mesurée, puis
//   l'écran se redessine avec la coupe. La règle du garde-fou de D-112 : le contenu tient dans la hauteur visible, moins
//   24 px. Remesurée les polices prêtes et quand la fenêtre change de hauteur. Une ligne seule qui ne tient pas (le texte
//   agrandi) reste seule sur son écran, qui défile alors, en secours (D-112, point 3).
//
// Juridique a confirmé la forme dessinée (D-115, point 2 ; rapports/qui-duree-droits-pages-juridique.md), à une
// condition : les onze parties s'ouvrent.
// - `QDD_EN_PAGES` : faux, les Réglages et la carte gardent N6 d'un seul tenant ; vrai, cette forme. Allumé depuis
//   l'intégration 3, avec le texte de la partie 10.1 du fichier des mots ;
// - `PARTIES_CONSTRUITES` : les parties qui s'ouvrent, les onze. Jamais moins avec `QDD_EN_PAGES` vrai : un titre du
//   sommaire qui ne mène nulle part rendrait sa partie inaccessible (RGPD, articles 12.1 et 13 ; Juridique, 1.3 et 1.4).
//   tests/interface/textes.test.ts échoue sinon.

import { feuille, h, p, small, t } from '../composants.js';
import { TEXTES } from '../textes.js';
import { remplir } from '../typo.js';
import { partiesDeN6 } from './reglages.js';

/** @typedef {import('../../src/contrat.ts').Droits} Droits */
/** @typedef {import('../composants.js').EnfantSimple} EnfantSimple */
/**
 * Où en est une lecture : l'ouverture (`partie` null), ou une partie et son écran ; la coupe de chaque partie mesurée
 * (les débuts de ses écrans, puis le nombre de ses lignes ; `[]` le temps de la seconde mesure) ; la dernière partie lue ;
 * où poser la main après le prochain dessin (`sommaire` : sur le titre de la dernière partie lue).
 * @typedef {{ partie: number | null, ecran: number, coupes: Record<number, number[]>, lue: number | null,
 *   main: 'titre' | 'ligne' | 'sommaire' | null }} Lecture
 */

/** La forme en pages, à la place de N6 d'un seul tenant. Allumée à l'intégration 3, avec le texte de la partie 10.1 du
 *  fichier des mots (relue par Cohérence et par le Vérificateur), et « Quitter un cercle ». */
export const QDD_EN_PAGES = true;
/** Les parties qui s'ouvrent, dans l'ordre : les onze, condition de Juridique pour allumer `QDD_EN_PAGES`. */
export const PARTIES_CONSTRUITES = 11;

const { commun: C, reglages: R } = TEXTES;
/** La marge du garde-fou de D-112 (sans-defilement) : ce que l'écran garde sous son contenu. */
const MARGE = 24;

/** @returns {Lecture} */
export function nouvelleLecture() {
  return { partie: null, ecran: 0, coupes: {}, lue: null, main: null };
}

/** « ← Qui, durée, droits » depuis une partie : l'ouverture, la main sur le titre de la partie qu'on quitte.
 *  @param {Lecture} l */
export function revenirAuSommaire(l) {
  l.lue = l.partie;
  l.partie = null;
  l.ecran = 0;
  l.main = 'sommaire';
}

/** Les blancs de N6. @param {Droits} d */
const blancsDe = (d) => ({ responsable: d.responsable, prenom: d.prenom, contact: d.contact });

/** Ouvrir une partie depuis le sommaire : sa coupe se refait (le texte a pu changer de taille depuis).
 *  @param {Lecture} l @param {number} i @param {() => void} rendre */
function ouvrir(l, i, rendre) {
  delete l.coupes[i];
  l.partie = i;
  l.ecran = 0;
  l.main = 'titre';
  rendre();
}

/**
 * L'ouverture : l'« En bref », puis le sommaire. `haut` : ce qui vient avant, le retour (« ← Tes données ») dans les
 * Réglages, la rangée de « Fermer » et le titre dans la feuille.
 * @param {Lecture} l @param {Droits} d @param {boolean} web @param {() => void} rendre
 * @returns {EnfantSimple[]}
 */
export function ouverture(l, d, web, rendre) {
  const N = R.n6;
  const blancs = blancsDe(d);
  const sections = partiesDeN6(web);
  const point = () => h('span', { classe: 'point', 'aria-hidden': 'true' }, '·');
  return [
    h('div', { classe: 'box' }, N.enBref.map((x) => p(remplir(x, blancs)))),
    h('ul', { classe: 'sommaire-n6', role: 'list', 'aria-label': t(R.droitsPages.sommaire) }, sections.map((s, i) => {
      const nom = t(s.titre);
      // « Qui », « Âge » : la zone de toucher élargie à 44 points (style.css, `.etroit`).
      const etroit = [...s.titre].length <= 3 ? ' etroit' : '';
      const titre = i < PARTIES_CONSTRUITES
        ? h('button', { type: 'button', classe: `link${etroit}`, geste: () => ouvrir(l, i, rendre) }, nom)
        : h('span', { classe: 'a-construire' }, nom);
      return h('li', null, titre, i < sections.length - 1 ? point() : null);
    })),
  ];
}

/**
 * Un écran d'une partie : son titre (h1 dans les Réglages, h2 dans la feuille), « 1 sur 2 » s'il le faut, ses lignes ;
 * et ses gestes de page, à poser en bas (`bas` de l'écran, ou la fin de la feuille).
 * @param {Lecture} l @param {Droits} d @param {boolean} web @param {1 | 2} niveau @param {() => void} rendre
 * @returns {{ haut: EnfantSimple[], gestes: HTMLElement | null }}
 */
export function partie(l, d, web, niveau, rendre) {
  const i = l.partie ?? 0;
  const s = partiesDeN6(web)[i];
  if (s === undefined) return { haut: [], gestes: null };
  const blancs = blancsDe(d);
  const coupe = l.coupes[i];
  const total = s.lignes.length;
  // Pas encore mesurée : la partie entière, d'abord seule (tient-elle sur un écran ?), puis, sinon, avec la ligne
  // « 1 sur 2 » et « Suivant › », pour que la mesure compte leur place.
  const mesure = coupe === undefined || coupe.length === 0;
  const ecrans = coupe === undefined ? 1 : coupe.length === 0 ? 2 : coupe.length - 1;
  const n = mesure ? 0 : Math.min(l.ecran, ecrans - 1);
  const debut = mesure ? 0 : coupe[n] ?? 0;
  const fin = mesure ? total : coupe[n + 1] ?? total;
  const titre = h(niveau === 1 ? 'h1' : 'h2', { classe: 'ttl', tabindex: -1 }, t(s.titre));
  const lignes = s.lignes.slice(debut, fin).map((x, k) => {
    const e = p(remplir(x, blancs));
    e.setAttribute('data-ligne-n6', String(debut + k));
    if (k === 0) e.setAttribute('tabindex', '-1');
    return e;
  });
  const tourner = (/** @type {number} */ vers) => { l.ecran = vers; l.main = 'ligne'; rendre(); };
  const arriere = n > 0 ? h('button', { type: 'button', classe: 'link', 'data-page': 'precedente', geste: () => tourner(n - 1) }, t(C.pages.retour)) : null;
  const avant = n < ecrans - 1 ? h('button', { type: 'button', classe: 'link suite', 'data-page': 'suivante', geste: () => tourner(n + 1) }, t(C.pages.suivant)) : null;
  return {
    haut: [titre, ecrans > 1 ? small(remplir(R.droitsPages.page, { n: n + 1, total: ecrans })) : null, ...lignes],
    gestes: arriere || avant ? h('div', { classe: 'pages-n6' }, arriere, avant) : null,
  };
}

/**
 * La feuille de la carte, en pages : toujours de la même hauteur, la plus grande, pour que « Fermer » reste à la même
 * place d'un écran à l'autre (mots-jeu-entier.md, 10.5, point 4) : 85 % de l'écran ; sur les petits écrans (moins de
 * 660 px de haut, ou moins de 370 px de large et de 720 px de haut), tout l'écran sous la barre d'état moins une bande
 * de voile de 48 px (public/style.css ; Direction artistique, qdd-360x640-resserrement-da.md, voie A). Les gestes de page
 * en bas de la feuille, hors de ce qui défile, comme le bas d'un écran ; quand l'ouverture défile, la rangée de
 * « Fermer » reste en haut.
 * @param {EnfantSimple[]} contenu @param {HTMLElement | null} gestes @param {{ fermer: () => void, nomFermer: string, nom: string }} o
 */
export function feuilleEnPages(contenu, gestes, o) {
  const f = feuille(contenu, o);
  const cadre = f.querySelector('.feuille');
  if (cadre instanceof HTMLElement) {
    cadre.classList.add('feuille-n6');
    if (gestes !== null) cadre.append(gestes);
    suivreLesBords(cadre);
  }
  return f;
}

/** Ce qui suit les bords de la feuille dessinée en dernier ; une seule à la fois, la précédente n'est plus suivie.
 *  @type {ResizeObserver | null} */
let bordsSuivis = null;

/**
 * Les bords de la feuille quand elle défile (UX, fermer-colle-ux.md, 1 et 3 a ; D-140 point 6) : un filet sous la rangée
 * de « Fermer » dès que du contenu est passé dessous (`data-dessus`), un fondu en bas tant qu'il en reste à venir
 * (`data-dessous`). Au repos, et sur tout écran qui ne défile pas, ni l'un ni l'autre : la feuille des maquettes. Les
 * deux sont dessinés par la feuille (public/style.css), sur toute sa largeur, aux hauteurs mesurées ici (`--bas-rangee`,
 * `--bas-zone`) : la zone qui défile couperait ce qui dépasse d'elle. Le fondu n'est pas plus haut que ce qui reste à
 * défiler (`--reste`). Au défilement, seuls changent les deux marques et ce reste, lus sur la zone ; les hauteurs se
 * mesurent quand la zone ou ce qu'elle contient change de taille (les polices, la fenêtre, le texte agrandi), et la
 * rangée collée ne bouge pas en défilant (revue de code de la version iPhone, partie 1, constats 4 et 7). La zone
 * partie (la feuille fermée ou redessinée), son observateur s'arrête (même revue, constat 6).
 * @param {HTMLElement} cadre
 */
function suivreLesBords(cadre) {
  const zone = cadre.querySelector(':scope > .feuille-defile');
  if (!(zone instanceof HTMLElement)) return;
  const marquer = () => {
    const reste = zone.scrollHeight - zone.clientHeight - zone.scrollTop;
    cadre.style.setProperty('--reste', `${Math.max(0, reste)}px`);
    cadre.toggleAttribute('data-dessus', zone.scrollTop > 0);
    cadre.toggleAttribute('data-dessous', reste > 1);
  };
  /** @param {unknown} _ @param {ResizeObserver} [suivi] */
  const mesurer = (_, suivi) => {
    if (!zone.isConnected) {
      if (suivi !== undefined) suivi.disconnect();
      if (bordsSuivis === suivi) bordsSuivis = null;
      return;
    }
    const c = cadre.getBoundingClientRect();
    const z = zone.getBoundingClientRect();
    const rangee = zone.querySelector(':scope > .hd-n6');
    const basRangee = rangee instanceof HTMLElement ? rangee.getBoundingClientRect().bottom : z.top;
    cadre.style.setProperty('--bas-rangee', `${basRangee - c.top}px`);
    cadre.style.setProperty('--bas-zone', `${c.bottom - z.bottom}px`);
    marquer();
  };
  zone.addEventListener('scroll', marquer, { passive: true });
  if (bordsSuivis !== null) bordsSuivis.disconnect();
  bordsSuivis = null;
  if (typeof ResizeObserver !== 'function') { requestAnimationFrame(() => mesurer(null)); return; }
  bordsSuivis = new ResizeObserver(mesurer);
  bordsSuivis.observe(zone);
  for (const x of zone.children) bordsSuivis.observe(x);
}

/** La lecture dessinée en dernier, et sa zone, pour la remesurer quand la fenêtre change de taille.
 *  @type {{ l: Lecture, rendre: () => void, zone: string } | null} */
let derniere = null;
let fenetreSuivie = false;

/**
 * Juste après le dessin : la partie ouverte, pas encore coupée, se mesure et se coupe ; puis la main se pose (sur le
 * titre quand on ouvre une partie, sur la première ligne quand on tourne). `zone` : le sélecteur de ce qui ne doit pas
 * défiler, le corps de l'écran ou le contenu de la feuille.
 * @param {Lecture} l @param {() => void} rendre @param {string} zone
 */
export function apresLeDessin(l, rendre, zone) {
  derniere = { l, rendre, zone };
  suivreLaFenetre();
  const i = l.partie;
  queueMicrotask(() => {
    const z = document.querySelector(zone);
    if (!(z instanceof HTMLElement)) return;
    if (i === null) {
      sansPointEnFinDeRangee(z);
      if (document.fonts && document.fonts.status !== 'loaded') void document.fonts.ready.then(() => sansPointEnFinDeRangee(z));
    }
    const coupe = i === null ? null : l.coupes[i];
    if (i !== null && (coupe === undefined || coupe?.length === 0)) {
      const faite = mesurer(z, coupe === undefined);
      if (faite === null) return;
      l.coupes[i] = faite;
      // Mesurée avant les polices : remesurée quand elles sont prêtes.
      if (faite.length > 0 && document.fonts && document.fonts.status !== 'loaded') {
        void document.fonts.ready.then(() => { if (l.coupes[i] === faite) { delete l.coupes[i]; rendre(); } });
      }
      rendre();
      return;
    }
    poserLaMain(l, z);
  });
}

/** La hauteur que la zone peut montrer au plus : le corps, tel quel ; la feuille, qui grandit avec son contenu jusqu'à
 *  sa hauteur maximale, tendue le temps d'une lecture. @param {HTMLElement} z */
function hauteurVisible(z) {
  if (!z.matches('.feuille-defile')) return z.clientHeight;
  const avant = z.style.height;
  z.style.height = '100000px';
  const visible = z.clientHeight;
  z.style.height = avant;
  return visible;
}

/** La coupe d'une partie dessinée entière. Première mesure (`seule`, sans « 1 sur 2 » ni gestes) : `[0, total]` si tout
 *  tient sur un écran, sinon `[]`, pour la seconde mesure. Seconde mesure : les débuts de ses écrans, puis le nombre de
 *  ses lignes, autant de lignes par écran que la hauteur en laisse, une au moins.
 *  @param {HTMLElement} z @param {boolean} seule @returns {number[] | null} */
function mesurer(z, seule) {
  const lignes = [...z.querySelectorAll('[data-ligne-n6]')];
  const premiere = lignes[0];
  const derniereLigne = lignes[lignes.length - 1];
  const fin = z.lastElementChild;
  if (premiere === undefined || derniereLigne === undefined || fin === null) return null;
  const total = lignes.length;
  const haut = z.getBoundingClientRect().top - z.scrollTop;
  const visible = hauteurVisible(z);
  const contenu = fin.getBoundingClientRect().bottom - haut + (parseFloat(getComputedStyle(z).paddingBottom) || 0);
  if (seule) return contenu <= visible - MARGE + 1 ? [0, total] : [];
  // Ce qui précède la première ligne (le titre, « 1 sur 2 ») et ce qui suit la dernière (les gestes dans la feuille, le
  // bas du corps).
  const avant = premiere.getBoundingClientRect().top - haut;
  const apres = contenu - (derniereLigne.getBoundingClientRect().bottom - haut);
  const place = visible - MARGE - avant - apres;
  /** @type {number[]} */
  const coupe = [0];
  let debut = 0;
  while (debut < total) {
    const dessus = /** @type {Element} */ (lignes[debut]).getBoundingClientRect().top;
    let suite = debut + 1;
    while (suite < total && /** @type {Element} */ (lignes[suite]).getBoundingClientRect().bottom - dessus <= place + 1) suite += 1;
    coupe.push(suite);
    debut = suite;
  }
  return coupe;
}

/** Le sommaire va à la ligne entre deux titres : le « · » qui finirait une rangée s'efface (sa place reste, pour que les
 *  rangées ne bougent pas). @param {HTMLElement} z */
function sansPointEnFinDeRangee(z) {
  const titres = [...z.querySelectorAll('.sommaire-n6 > li')];
  titres.forEach((li, k) => {
    const point = li.querySelector('.point');
    const suivant = titres[k + 1];
    if (!(point instanceof HTMLElement) || suivant === undefined) return;
    point.style.visibility = '';
    point.style.visibility = /** @type {HTMLElement} */ (suivant).offsetTop > /** @type {HTMLElement} */ (li).offsetTop + 1 ? 'hidden' : '';
  });
}

/** @param {Lecture} l @param {HTMLElement} z */
function poserLaMain(l, z) {
  const main = l.main;
  l.main = null;
  if (main === null) return;
  const lue = main === 'sommaire' && l.lue !== null ? z.querySelectorAll('.sommaire-n6 > li')[l.lue]?.querySelector('button') : null;
  const cible = main === 'ligne' ? z.querySelector('[data-ligne-n6]') : lue ?? z.querySelector('h1, h2, h3');
  if (cible instanceof HTMLElement) cible.focus();
}

/** Quand la fenêtre change de taille (l'iPad tourné, Chrome sur Android), les coupes se refont, et les « · » du
 *  sommaire se replacent. Seulement si la lecture est encore à l'écran. Une seule écoute. */
function suivreLaFenetre() {
  if (fenetreSuivie) return;
  fenetreSuivie = true;
  let prevu = false;
  window.addEventListener('resize', () => {
    if (prevu) return;
    prevu = true;
    requestAnimationFrame(() => {
      prevu = false;
      if (derniere === null || document.querySelector(derniere.zone) === null) return;
      derniere.l.coupes = {};
      derniere.rendre();
    });
  });
}
