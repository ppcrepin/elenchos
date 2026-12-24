// Le cercle vu, côté écrans (lot 5 du jeu entier, D-110 ; public/ecrans/cercles.js), dans Chromium, avec un répondeur
// à la place du serveur, contre le contrat (CONTRAT.md, 2.6 et 2.10 ; `Cercle`, `Proche`, `TitresPasses`) :
// - toucher le visage d'un proche ouvre son écran (4.3) : la demande part avec le cercle et le membre ; ses
//   distinctions, la légende, les huit paires dans l'ordre du serveur, la tienne en bande (D-106), la sienne en
//   hachures ou en point creux, et ce que VoiceOver en lit ; « Ses surprises › » (jamais sans surprise) mène à ses
//   surprises, chacune touchée ouvre la fiche (5.4), sans ligne de pari quand la personne désignée est partie (D-067) ;
//   une réponse lente pour un autre proche est écartée ; deux soirs de suite, rien ne signale que son portrait a bougé ;
// - « Titres des semaines passées › » (5.5) : une semaine par ligne, les anciens membres sans nom ni nombre (D-045),
//   jamais pour Le Pas de Côté (D-066) ;
// - « Où chacun se place › » : les huit barres, toujours dans le même ordre, les initiales des seuls curseurs nets, et
//   ce que VoiceOver lit de chacune ;
// - les pages (mots-jeu-entier.md, 9.1) : la suite seule sur la première, « ← Retour » seul sur la dernière, jamais un
//   geste grisé ; « ← Retour » remontre exactement la page d'avant ; la main de VoiceOver sur la première ligne ;
// - aucune page ne défile (D-112) : à six tailles, de 360 × 640 à 393 × 852, barre d'état ôtée comprise, chaque écran
//   tient dans la hauteur visible, et de nouveau quand la fenêtre change de hauteur.
// Chaque écran passe aussi les vérifications communes (rien ne déborde, 44 px, un nom pour chaque bouton, aucun « % »).
// Les données sont inventées (règle commune des lots : aucune donnée réelle de joueur).

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Page } from 'playwright-core';
import type { Cercle, CodeTension, CurseurAffiche, Etat, MesCercles, Proche, TitresPasses } from '../../src/contrat.ts';
import { attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type OptionsPage } from './harnais.ts';

after(fermerLesNavigateurs);

const etat = (e: Partial<Etat> = {}): Etat => ({
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, ...e,
});
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const MARIE = v('m-marie', 'Marie', 'M');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');
const PAUL = v('m-paul', 'Paul', 'P');
const THOMAS = v('m-thomas', 'Thomas', 'T');
const ORDRE: CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
const NBSP = '\u00a0';
const FINE = '\u202f';
/** « ← Retour » : la typographie lie la flèche au mot (typo.js). */
const RETOUR = `←${NBSP}Retour`;

/** Le cercle de la maquette 4.2, début juin : Marie le regarde. Huit barres, dans l'ordre des tensions. */
function cercleDeMarie(o: Partial<Cercle> = {}): Cercle {
  const m = (visage: typeof MARIE, distinctions: Cercle['membres'][number]['distinctions'], moi = false) => ({ visage, moi, distinctions });
  return {
    cercle: FAMILLE,
    membres: [m(HUGO, ['devin']), m(INES, ['mystere']), m(MARIE, ['fidele', 'pont'], true), m(PAUL, ['original']), m(THOMAS, [])],
    surpriseSemaine: { id: 'T05', titre: 'Permis de conduire dès 17 ans' },
    barres: ORDRE.map((tension, i) => ({
      tension,
      // Des curseurs nets serrés au même bout (règle 14 : un curseur net penche franchement), pour les lignes d'initiales.
      nets: i === 0 ? [{ membre: INES.id, centre: 400 }, { membre: HUGO.id, centre: 680 }, { membre: MARIE.id, centre: 800 }]
        : i === 1 ? [{ membre: MARIE.id, centre: 150 }, { membre: HUGO.id, centre: 160 }, { membre: THOMAS.id, centre: 170 }, { membre: INES.id, centre: 900 }]
          : i % 2 === 0 ? [{ membre: HUGO.id, centre: 250 }, { membre: THOMAS.id, centre: 500 }] : [],
      flous: i === 0 ? [THOMAS.id, PAUL.id] : i % 2 === 0 ? [PAUL.id, INES.id, MARIE.id] : [HUGO.id, INES.id, MARIE.id, PAUL.id, THOMAS.id].slice(0, 2 + (i % 3)),
    })),
    lance: true, complet: false, bandeau: null, titresPasses: true, ...o,
  };
}

const c = (tension: CodeTension, net: boolean, centre: number, largeur: number): CurseurAffiche => ({ tension, net, centre, largeur });
/** Une surprise inventée, courte ou longue (trois lignes sur un iPhone), pour les pages aux lignes inégales. */
const surpriseInventee = (i: number, longue: boolean): Proche['surprises'][number] => ({
  texte: { id: `T${30 + i}`, titre: longue ? `Texte inventé numéro ${i + 1} pour les pages` : `Texte ${i + 1}` },
  reponse: { position: 4, raison: { rang: 2, texte: longue ? 'Une raison inventée assez longue pour passer à la ligne.' : 'Non.' } },
  tuPensais: INES,
});
/** L'écran de Hugo vu par Marie (maquette 4.3) : nets tous les deux d'abord (S, SR, P), puis l'ordre fixe. */
function hugoVuParMarie(n = 3, o: Partial<Proche> = {}): Proche {
  const surprises: Proche['surprises'][number][] = [
    { texte: { id: 'T12', titre: 'Cantine gratuite en primaire' }, reponse: { position: 2, raison: { rang: 1, texte: 'Ça coûte trop cher.' } }, tuPensais: PAUL },
    { texte: { id: 'T09', titre: 'Éoliennes en mer près des côtes' }, reponse: { position: 5, raison: 'aucune' }, tuPensais: THOMAS },
    { texte: { id: 'T07', titre: 'Uniforme à l’école publique' }, reponse: { position: 1, raison: { rang: 3, texte: 'Ce n’est pas le problème des élèves.' } }, tuPensais: null },
  ];
  for (let i = 3; i < n; i += 1) surprises.push(surpriseInventee(i, true));
  return {
    cercle: FAMILLE, visage: HUGO, distinctions: ['devin', 'tranche'],
    curseurs: [
      { toi: c('S', true, 780, 250), lui: c('S', true, 680, 250) },
      { toi: c('SR', true, 200, 250), lui: c('SR', true, 320, 250) },
      { toi: c('P', true, 760, 250), lui: c('P', true, 250, 250) },
      { toi: c('EM', false, 500, 800), lui: c('EM', false, 400, 700) },
      { toi: c('T', true, 300, 250), lui: c('T', false, 450, 600) },
      { toi: c('SO', false, 600, 500), lui: c('SO', true, 820, 250) },
      { toi: c('EP', false, 450, 900), lui: c('EP', false, 520, 950) },
      { toi: c('L', true, 500, 250), lui: c('L', false, 440, 400) },
    ],
    surprises: surprises.slice(0, n),
    ...o,
  };
}
/** L'écran d'Inès, pour la réponse lente : d'autres curseurs, aucune surprise. */
const inesVueParMarie = (): Proche => hugoVuParMarie(0, {
  visage: INES, distinctions: ['mystere'], curseurs: ORDRE.map((t) => ({ toi: c(t, false, 500, 800), lui: c(t, true, 900, 250) })),
});

type Ligne = TitresPasses['semaines'][number]['lignes'][number];
/** Les titres passés de la maquette 5.5, puis une semaine avec d'anciens membres et les deux badges, puis d'autres
 *  semaines inventées, pour les pages. */
function titresDeFamille(semaines = 3): TitresPasses {
  const jours = ['26 mai', '19 mai', '12 mai', '5 mai', '28 avril', '21 avril', '14 avril', '7 avril', '31 mars', '24 mars', '17 mars', '10 mars',
    '3 mars', '24 février', '17 février', '10 février', '3 février', '27 janvier'];
  const l = (distinction: Ligne['distinction'], titulaires: Ligne['titulaires'], anciensMembres: Ligne['anciensMembres'] = 'aucun'): Ligne =>
    ({ distinction, titulaires, anciensMembres });
  const lignes: Ligne[][] = [
    [l('devin', [HUGO]), l('mystere', [INES]), l('fidele', [MARIE])],
    [l('devin', [INES]), l('mystere', [THOMAS]), l('fidele', [HUGO])],
    [l('devin', [MARIE]), l('mystere', [PAUL]), l('fidele', [MARIE, HUGO])],
    // Le Pas de Côté avec un ancien membre : le serveur ne doit pas l'envoyer (D-066, point 1) ; l'écran l'ignore.
    [l('devin', [THOMAS], 'un'), l('mystere', [], 'plusieurs'), l('fidele', [PAUL, INES]), l('sans_faute', [INES]), l('pas_de_cote', [HUGO], 'un'),
      l('pas_de_cote', [], 'plusieurs')],
  ];
  return {
    cercle: FAMILLE,
    semaines: jours.slice(0, semaines).map((j, i) => ({
      // Comme le serveur l'écrit (src/serveur/phrases.ts, `semaineDu`) : typographié, la date insécable.
      semaine: `Semaine du ${j.replace(' ', NBSP)}`,
      lignes: lignes[i] ?? [l('devin', [THOMAS], 'un'), l('mystere', [], 'un'), l('fidele', [PAUL, INES])],
    })),
  };
}

/** Un serveur joué par le test : ce qu'il répond à chaque route, et ce qu'il a reçu. `proche` se lit au moment de la
 *  demande (un test peut le changer en route) ; `lent` retient la réponse d'un membre. */
function serveur(o: { cercle?: Cercle; proche?: Proche | 'introuvable' | ((membre: string) => Proche | 'introuvable'); titres?: TitresPasses; lent?: { membre: string; ms: number } } = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  const cercle = o.cercle ?? cercleDeMarie();
  const etatDuServeur = { proche: o.proche };
  const repondre = async (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/cercles': return enveloppe<MesCercles>({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/cercle/voir': return enveloppe(cercle);
      case 'POST /api/proche': {
        const membre = String((d.corps as { membre?: unknown } | null)?.membre);
        if (o.lent?.membre === membre) await new Promise((r) => setTimeout(r, o.lent?.ms));
        const p = typeof etatDuServeur.proche === 'function' ? etatDuServeur.proche(membre) : etatDuServeur.proche;
        return p === 'introuvable' ? erreur('introuvable', 404) : enveloppe(p ?? hugoVuParMarie());
      }
      case 'POST /api/cercle/titres': return enveloppe(o.titres ?? titresDeFamille());
      // La fiche elle-même est l'écran d'un autre lot (5.4) : ici, seulement qu'elle s'ouvre et qu'on en revient.
      case 'POST /api/fiche': return erreur('introuvable', 404);
      case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, etatDuServeur, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
}

/**
 * Les hauteurs de D-112, l'écran entier, à densité 1 (`ecran`, `echelle` : le harnais ne connaît que la fenêtre de
 * Safari) : l'iPhone SE (2e et 3e générations) sans puis avec sa barre d'état (20 points) ; l'iPhone 15 entier, puis
 * sans ses zones sûres (59 et 34 points) ; un Android de 360 px, puis une fenêtre de Chrome sur un petit Android.
 * `huitEnsemble` : les huit paires de l'écran de Hugo (un titre, un tempérament) tiennent sur une seule page.
 */
const ECRANS = [
  { width: 375, height: 667, huitEnsemble: true },
  { width: 375, height: 647, huitEnsemble: true },
  { width: 393, height: 852, huitEnsemble: true },
  { width: 393, height: 759, huitEnsemble: true },
  { width: 360, height: 780, huitEnsemble: true },
  { width: 360, height: 640, huitEnsemble: true },
] as const;

async function ouvrir(srv: ReturnType<typeof serveur>, o: Partial<OptionsPage> = {}) {
  const p = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre, ...o });
  await p.page.waitForSelector('section.ecran[data-ecran="aujourdhui"]');
  await p.page.getByRole('button', { name: 'Le Cercle' }).click();
  await attendreEcranCharge(p.page, 'cercle');
  return p;
}

const texte = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
const sansBlancs = (s: string) => s.replace(/[ \n\t]+/g, ' ');

/** Le corps de l'écran défile-t-il ? (D-112 : jamais.) La page entière non plus. */
const defile = async (page: Page) => await page.evaluate(`(() => {
  const corps = document.querySelector('section.ecran > .corps');
  const racine = document.scrollingElement;
  return {
    corps: corps === null ? -1 : corps.scrollHeight - corps.clientHeight,
    page: racine === null ? 0 : racine.scrollHeight - racine.clientHeight,
  };
})()`) as { corps: number; page: number };

/** Attend qu'une condition lue dans la page devienne vraie (la page refuse qu'on y évalue un texte qui attend : on lit,
 *  on attend, on relit ; cercles.test.ts). */
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const ecranAffiche = async (page: Page) => await page.evaluate("document.querySelector('section.ecran')?.dataset.ecran ?? null") as string | null;
const focusSur = async (page: Page) => await page.evaluate('document.activeElement?.tagName ?? null') as string | null;
/** Le texte de l'élément qui a la main, et s'il est la première ligne de sa page. */
const mainSur = async (page: Page) => await page.evaluate(`(() => {
  const e = document.activeElement;
  return e === null ? null : { premiere: e.hasAttribute('data-premiere-ligne'), texte: (e.innerText || e.getAttribute('aria-label') || '').replace(/[ \\n\\t]+/g, ' ') };
})()`) as { premiere: boolean; texte: string } | null;
async function sansDefiler(page: Page, quoi: string): Promise<void> {
  // Les pages se règlent après le premier dessin (`tenirDansLEcran`, une fois les polices prêtes) : on attend qu'il
  // n'y ait plus rien à régler.
  await page.evaluate('document.fonts.ready.then(() => true)');
  await page.waitForTimeout(50);
  const d = await defile(page);
  assert.ok(d.corps <= 1, `${quoi} : le corps défile de ${d.corps} px`);
  assert.ok(d.page <= 1, `${quoi} : la page défile de ${d.page} px`);
}

/** Les gestes de page montrés en bas, dans l'ordre ; aucun n'est jamais grisé. */
async function gestesDePage(page: Page): Promise<string[]> {
  const gestes = page.locator('.bas .pages button');
  assert.equal(await page.locator('.bas [aria-disabled]').count(), 0, 'aucun geste grisé');
  return await gestes.allInnerTexts();
}

/** Les lignes de toutes les pages d'une liste, en tournant avec `suite` jusqu'au bout. Sur chaque page : rien ne défile,
 *  les gestes sont ceux de mots-jeu-entier.md 9.1, et, après une page tournée, la main est sur la première ligne. */
async function toutesLesPages(page: Page, ligne: string, suite: string, quoi: string): Promise<string[][]> {
  const pages: string[][] = [];
  for (let i = 0; i < 20; i += 1) {
    await sansDefiler(page, `${quoi}, page ${i + 1}`);
    assert.deepEqual(await verifierEcran(page), [], `${quoi}, page ${i + 1}`);
    const lignes = (await page.locator(ligne).allInnerTexts()).map(sansBlancs);
    pages.push(lignes);
    const gestes = await gestesDePage(page);
    if (i > 0) {
      const main = await mainSur(page);
      assert.ok(main?.premiere === true, `${quoi}, page ${i + 1} : la main sur la première ligne (${JSON.stringify(main)})`);
    }
    const derniere = !gestes.includes(suite);
    if (i === 0 && derniere) { assert.deepEqual(gestes, [], `${quoi} : une seule page, aucun geste`); return pages; }
    assert.deepEqual(gestes, i === 0 ? [suite] : derniere ? [RETOUR] : [RETOUR, suite], `${quoi}, page ${i + 1}`);
    if (derniere) return pages;
    const avant = await page.locator('section.ecran').textContent();
    await page.locator('.bas .pages button', { hasText: suite }).click();
    await attendre(async () => (await page.locator('section.ecran').textContent()) !== avant);
  }
  throw new Error(`${quoi} : plus de vingt pages`);
}

/** Revient page par page avec « ← Retour » : chaque page revient exactement telle qu'elle était à l'aller. */
async function revenirPageParPage(page: Page, ligne: string, pages: string[][], quoi: string): Promise<void> {
  for (let i = pages.length - 2; i >= 0; i -= 1) {
    const avant = await page.locator('section.ecran').textContent();
    await page.locator('.bas .pages button', { hasText: RETOUR }).click();
    await attendre(async () => (await page.locator('section.ecran').textContent()) !== avant);
    await sansDefiler(page, `${quoi}, retour à la page ${i + 1}`);
    assert.deepEqual((await page.locator(ligne).allInnerTexts()).map(sansBlancs), pages[i], `${quoi} : la page ${i + 1} revient telle quelle`);
    assert.equal((await mainSur(page))?.premiere, true, `${quoi}, retour à la page ${i + 1} : la main sur la première ligne`);
  }
}

describe('L’écran d’un proche (4.3)', () => {
  test('toucher le visage de Hugo l’ouvre : le cercle et le membre partent, ses distinctions, les huit paires, leur lecture', async () => {
    const srv = serveur();
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      // VoiceOver lit le pseudo puis ses distinctions ; pas de « choisi » (fait pour Deviner).
      const hugo = page.locator('.faces button.face[data-membre="m-hugo"]');
      assert.equal(await hugo.getAttribute('aria-pressed'), null);
      await page.getByRole('button', { name: 'Hugo Le Devin' }).click();
      await attendreEcranCharge(page, 'proche');
      assert.deepEqual(srv.corpsDe('POST /api/proche'), [{ cercle: FAMILLE.id, membre: HUGO.id }]);
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Hugo');
      await attendre(async () => (await focusSur(page)) === 'H1');
      const tout = await texte(page);
      for (const mot of ['← Le Cercle', 'Ses surprises ›', 'Toi']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // Ses distinctions jointes par « · » comme sous les visages de 4.2, chacune d'un bloc ; « cette semaine » après un titre.
      assert.equal(sansBlancs(await page.locator('.faceline .small').first().innerText()), `Le Devin cette semaine${NBSP}· Le Tranché`);
      assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.faceline .small:first-of-type > span')].map((e) => getComputedStyle(e).display)`),
        ['inline-block', 'inline-block']);
      // L'ordre de lecture : « Ses surprises › » vient après la tête du proche (dessiné en haut à droite).
      const ordre = await page.evaluate(`[...document.querySelectorAll('section.ecran .corps button, section.ecran .corps h1')].map((e) => e.innerText.trim())`) as string[];
      assert.deepEqual(ordre.slice(0, 3), [`←${NBSP}Le Cercle`, 'Hugo', 'Ses surprises ›']);
      // Les huit paires, dans l'ordre du serveur (nets tous les deux d'abord : S, SR, P ; puis l'ordre fixe).
      assert.deepEqual(await page.locator('.curseurs .curseur .poles span:first-child').allInnerTexts(),
        ['Sécurité', 'Solidarité collective', 'Précaution', 'Égalité', 'Tradition', 'Indépendance', 'État', 'Décision locale']);
      // Ce que VoiceOver lit d'une paire (mots-jeu-entier.md, 2 et 15.1).
      const lues = await page.locator('.curseurs .curseur').evaluateAll((l) => l.map((e) => e.getAttribute('aria-label')));
      assert.equal(lues[0], `Sécurité ou Liberté${NBSP}: toi, net, vers Liberté${FINE}; Hugo, net, vers Liberté.`);
      assert.equal(lues[3], `Égalité ou Mérite${NBSP}: toi, encore flou, entre les deux${FINE}; Hugo, encore flou, plutôt vers Égalité.`);
      // La tienne est la bande de D-106 ; la sienne, un point creux quand il est net, des hachures quand il est flou.
      assert.equal(await page.locator('.curseurs .curseur .bande').count(), 8);
      assert.equal(await page.locator('.curseurs .curseur .pt.hollow').count(), 4);
      assert.equal(await page.locator('.curseurs .curseur .haze.rev').count(), 4);
      // Le trait de la piste ne barre pas le point creux : il passe devant lui.
      assert.equal((await page.locator('.curseurs .pt.hollow').first().getAttribute('style'))?.includes('z-index: 1'), true);
      // Aucun chiffre d'accord, aucun nombre de surprises (D-010).
      assert.ok(!/\d/.test(tout.replace('17 ans', '')), `aucun chiffre dans « ${tout} »`);
      assert.deepEqual(await verifierEcran(page), []);
      await page.getByRole('button', { name: '← Le Cercle' }).click();
      await page.waitForSelector('section.ecran[data-ecran="cercle"] .faces');
      await attendre(async () => (await focusSur(page)) === 'H1');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('ses surprises : la raison toujours écrite, « Tu pensais à … », une surprise touchée ouvre la fiche, puis le retour', async () => {
    const srv = serveur();
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(page, 'proche');
      await page.getByRole('button', { name: 'Ses surprises ›' }).click();
      await attendreEcranCharge(page, 'proche_surprises');
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Ses surprises');
      const lignes = await page.locator('.corps button.listrow').allInnerTexts();
      assert.deepEqual(lignes.map(sansBlancs), [
        `Cantine gratuite en primaire${NBSP}: Défavorable, «${NBSP}Ça coûte trop cher.${NBSP}» Tu pensais à Paul`,
        `Éoliennes en mer près des côtes${NBSP}: Très favorable, aucune des quatre raisons Tu pensais à Thomas`,
        // La personne désignée a quitté le cercle : le pari n'est plus montré, aucune ligne à sa place (D-067).
        `Uniforme à l’école publique${NBSP}: Très défavorable, «${NBSP}Ce n’est pas le problème des élèves.${NBSP}»`,
      ]);
      assert.deepEqual(await page.locator('.corps button.listrow').evaluateAll((l) => l.map((e) => e.children.length)), [2, 2, 1]);
      // Seule dans sa ligne, elle garde l'allure des autres surprises : à gauche, de la couleur du texte, pas en gris.
      const allure = `(i) => { const e = document.querySelectorAll('.corps button.listrow')[i].firstElementChild; const s = getComputedStyle(e);
        return [s.color, s.textAlign]; }`;
      assert.deepEqual(await page.evaluate(`(${allure})(2)`), await page.evaluate(`(${allure})(0)`));
      // Ce que VoiceOver lit de la surprise sans pari : le texte et la réponse, rien d'autre.
      assert.equal(sansBlancs(await page.locator('.corps button.listrow').nth(2).evaluate((e) => e.textContent ?? '')),
        `Uniforme à l’école publique${NBSP}: Très défavorable, «${NBSP}Ce n’est pas le problème des élèves.${NBSP}»`);
      assert.ok(!(await texte(page)).includes('ancien membre'));
      assert.equal(await page.locator('.bas').count(), 0, 'trois surprises tiennent : pas de pages');
      assert.deepEqual(await verifierEcran(page), []);
      await page.locator('.corps button.listrow').first().click();
      await attendreEcranCharge(page, 'fiche');
      assert.deepEqual(srv.corpsDe('POST /api/fiche'), [{ texte: 'T12' }]);
      await page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcranCharge(page, 'proche_surprises');
      await page.getByRole('button', { name: '← Hugo' }).click();
      await attendreEcranCharge(page, 'proche');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un proche sans surprise : ni « Ses surprises › », ni rien à sa place', async () => {
    const o = await ouvrir(serveur({ proche: hugoVuParMarie(0) }));
    try {
      await o.page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(o.page, 'proche');
      assert.equal(await o.page.locator('.curseurs .curseur').count(), 8);
      assert.equal(await o.page.getByRole('button', { name: /Ses surprises/ }).count(), 0);
      assert.ok(!(await texte(o.page)).includes('surprise'));
    } finally {
      await o.fermer();
    }
  });

  test('une réponse lente est écartée : celle de Hugo, quitté avant qu’elle arrive, ne touche pas l’écran d’Inès', async () => {
    // Hugo a quitté le cercle : sa réponse, lente, est `introuvable`. Arrivée sur l'écran d'Inès, elle ne doit ni le
    // fermer, ni le remplacer.
    const srv = serveur({ proche: (membre) => (membre === INES.id ? inesVueParMarie() : 'introuvable'), lent: { membre: HUGO.id, ms: 700 } });
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await page.waitForSelector('section.ecran[data-ecran="proche"]');
      await page.getByRole('button', { name: '← Le Cercle' }).click();
      await page.locator('.faces button.face[data-membre="m-ines"]').click();
      await attendreEcranCharge(page, 'proche');
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Inès');
      // La réponse pour Hugo arrive maintenant.
      await page.waitForTimeout(1000);
      assert.equal(await ecranAffiche(page), 'proche');
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Inès');
      assert.equal(await page.locator('.curseurs .curseur .pt.hollow').count(), 8, 'les curseurs d’Inès, nets tous les huit');
      assert.deepEqual(srv.corpsDe('POST /api/proche'), [{ cercle: FAMILLE.id, membre: HUGO.id }, { cercle: FAMILLE.id, membre: INES.id }]);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('relu sans plus aucune surprise depuis la page 2 des surprises : le portrait, depuis le début', async () => {
    const srv = serveur({ proche: hugoVuParMarie(9) });
    const o = await ouvrir(srv, { ecran: { width: 375, height: 667 }, echelle: 1 });
    try {
      const page = o.page;
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(page, 'proche');
      await page.getByRole('button', { name: 'Ses surprises ›' }).click();
      await attendreEcranCharge(page, 'proche_surprises');
      await page.locator('.bas .pages button', { hasText: 'Plus anciennes ›' }).click();
      await page.locator('.bas .pages button', { hasText: RETOUR }).waitFor();
      srv.etatDuServeur.proche = hugoVuParMarie(0);
      // Le retour au premier plan relit l'état, puis l'écran ouvert.
      await page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await attendre(async () => (await ecranAffiche(page)) === 'proche');
      await attendreEcranCharge(page, 'proche');
      await sansDefiler(page, 'le portrait relu');
      assert.deepEqual(await page.locator('.curseurs .curseur .poles span:first-child').allInnerTexts(),
        ['Sécurité', 'Solidarité collective', 'Précaution', 'Égalité', 'Tradition', 'Indépendance', 'État', 'Décision locale']);
      assert.equal(await page.locator('.bas').count(), 0);
    } finally {
      await o.fermer();
    }
  });

  test('deux soirs de suite, son portrait a bougé : rien ne le signale, ni animation, ni « nouveau », ni l’état d’hier', async () => {
    // Juridique (curseur-proche-juridique.md 1.2, condition 1 ; CONTRAT.md 2.10) : rien ne rend la comparaison facile.
    // Ses huit curseurs nets, à des places propres à chaque soir (« 61.3% » n'existe que le premier soir).
    const soirs = [[613, 287, 233, 177, 341, 829, 151, 371], [641, 263, 219, 193, 357, 811, 167, 389], [659, 251, 207, 121, 313, 847, 139, 397]];
    const soir = (k: number): Proche => hugoVuParMarie(3, { curseurs: hugoVuParMarie().curseurs.map((x, i) => ({ toi: x.toi, lui: c(x.lui.tension, true, soirs[k]![i]!, 250) })) });
    const srv = serveur({ proche: soir(0) });
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      const places = (k: number) => soirs[k]!.map((m) => `${m / 10}%`);
      /** Ce que la page montre et garde du portrait de Hugo, après le dessin d'un soir. */
      const verifier = async (k: number, quoi: string) => {
        await attendre(async () => (await page.locator('.curseurs .pt.hollow').evaluateAll((l) => l.map((e) => (e as unknown as { style: { left: string } }).style.left)))
          .join() === places(k).join());
        const lu = await page.evaluate(`(() => {
          const ecran = document.querySelector('section.ecran');
          const marques = [...ecran.querySelectorAll('.curseurs *')];
          const attributs = [...ecran.querySelectorAll('*')].flatMap((e) => [...e.attributes].filter((a) => a.name !== 'style').map((a) => a.name + '=' + a.value));
          const stockage = [localStorage, sessionStorage].flatMap((s) => Object.keys(s).map((c) => c + '=' + s.getItem(c)));
          return {
            animations: document.getAnimations().length,
            transitions: marques.filter((e) => getComputedStyle(e).transitionDuration.split(',').some((d) => parseFloat(d) > 0)).length,
            animees: marques.filter((e) => getComputedStyle(e).animationName !== 'none').length,
            mots: ecran.innerText + ' ' + attributs.join(' '),
            page: document.documentElement.outerHTML,
            stockage: stockage.join(' '),
          };
        })()`) as { animations: number; transitions: number; animees: number; mots: string; page: string; stockage: string };
        assert.equal(lu.animations, 0, `${quoi} : aucune animation en cours`);
        assert.equal(lu.transitions, 0, `${quoi} : aucune transition CSS sur les marques`);
        assert.equal(lu.animees, 0, `${quoi} : aucune animation CSS sur les marques`);
        assert.doesNotMatch(lu.mots, /nouve|\bnew\b|r[ée]cent|prev|pr[ée]c[ée]d|avant|hier|delta|bougé|moved|trace|histori/i, `${quoi} : rien ne dit « nouveau »`);
        // L'état des soirs d'avant n'est gardé nulle part : ni dans la page, ni dans le stockage du navigateur.
        for (const j of [0, 1, 2].filter((j) => j < k)) {
          for (const x of places(j)) assert.ok(!lu.page.includes(x), `${quoi} : la place ${x} du soir ${j + 1} n'est plus dans la page`);
          for (const m of soirs[j]!) assert.ok(!lu.stockage.includes(String(m)), `${quoi} : ${m} du soir ${j + 1} n'est pas gardé`);
        }
      };
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(page, 'proche');
      await verifier(0, 'le premier soir');
      // Le lendemain, après 18h : il rouvre l'écran de Hugo.
      await page.getByRole('button', { name: '← Le Cercle' }).click();
      await attendreEcranCharge(page, 'cercle');
      srv.etatDuServeur.proche = soir(1);
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(page, 'proche');
      await verifier(1, 'le deuxième soir, écran rouvert');
      // Le soir suivant, l'écran est resté ouvert : le retour au premier plan le redessine sur place.
      srv.etatDuServeur.proche = soir(2);
      await page.evaluate(`globalThis.__fauxPont.emettre('App', 'resume', {})`);
      await verifier(2, 'le troisième soir, redessiné sur place');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('un proche qui n’est plus là (introuvable) : retour à Le Cercle, relu, sans message', async () => {
    const srv = serveur({ proche: 'introuvable' });
    const o = await ouvrir(srv);
    try {
      const avant = srv.corpsDe('POST /api/cercle/voir').length;
      await o.page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendre(async () => srv.corpsDe('POST /api/proche').length === 1 && (await ecranAffiche(o.page)) === 'cercle'
        && srv.corpsDe('POST /api/cercle/voir').length > avant);
      await attendreEcranCharge(o.page, 'cercle');
      assert.equal(await o.page.locator('.avis').count(), 0);
    } finally {
      await o.fermer();
    }
  });

  test('toucher l’onglet Le Cercle depuis l’écran d’un proche ramène à Le Cercle', async () => {
    const o = await ouvrir(serveur());
    try {
      await o.page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(o.page, 'proche');
      await o.page.locator('.tabbar [data-onglet="cercle"]').click();
      await attendreEcranCharge(o.page, 'cercle');
    } finally {
      await o.fermer();
    }
  });
});

describe('Les pages (mots-jeu-entier.md, 9.1)', () => {
  test('trois pages aux lignes inégales : « ← Retour » remontre exactement chaque page d’avant, la main sur sa première ligne', async () => {
    // Six surprises courtes, puis huit longues : la première page en tient plus que les suivantes.
    const surprises = [...Array.from({ length: 6 }, (_, i) => surpriseInventee(i, false)), ...Array.from({ length: 8 }, (_, i) => surpriseInventee(6 + i, true))];
    const o = await ouvrir(serveur({ proche: hugoVuParMarie(0, { surprises }) }));
    try {
      const page = o.page;
      await page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendreEcranCharge(page, 'proche');
      await page.getByRole('button', { name: 'Ses surprises ›' }).click();
      await attendreEcranCharge(page, 'proche_surprises');
      const ligne = '.corps button.listrow > span:first-child';
      const pages = await toutesLesPages(page, ligne, 'Plus anciennes ›', 'ses surprises');
      assert.ok(pages.length >= 3, `au moins trois pages : ${pages.map((p) => p.length).join(', ')}`);
      assert.ok((pages[0]?.length ?? 0) > (pages[1]?.length ?? 0), 'la première page, aux lignes courtes, en tient plus');
      assert.equal(pages.flat().length, 14, 'aucune perdue');
      assert.equal(new Set(pages.flat()).size, 14, 'aucune répétée');
      await revenirPageParPage(page, ligne, pages, 'ses surprises');
      assert.deepEqual(await gestesDePage(page), ['Plus anciennes ›'], 'revenu à la première page : la suite seule');
    } finally {
      await o.fermer();
    }
  });

  test('la fenêtre change de hauteur : la page se remesure, sans défiler, et en montre de nouveau plus quand elle grandit', async () => {
    const o = await ouvrir(serveur({ titres: titresDeFamille(18) }), { ecran: { width: 393, height: 852 }, echelle: 1 });
    try {
      const page = o.page;
      await page.getByRole('button', { name: 'Titres des semaines passées ›' }).click();
      await attendreEcranCharge(page, 'titres_passes');
      await sansDefiler(page, 'en 393 × 852');
      const grande = await page.locator('.corps .listrow').count();
      await page.setViewportSize({ width: 393, height: 600 });
      await attendre(async () => (await page.locator('.corps .listrow').count()) < grande);
      await sansDefiler(page, 'en 393 × 600');
      await page.setViewportSize({ width: 393, height: 852 });
      await attendre(async () => (await page.locator('.corps .listrow').count()) === grande);
      await sansDefiler(page, 'de nouveau en 393 × 852');
    } finally {
      await o.fermer();
    }
  });
});

describe('Les titres passés (5.5) et les barres (4.2)', () => {
  test('« Titres des semaines passées › » : une semaine par ligne, les anciens membres sans nom ni nombre, jamais pour Le Pas de Côté', async () => {
    const srv = serveur({ titres: titresDeFamille(4) });
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      await page.getByRole('button', { name: 'Titres des semaines passées ›' }).click();
      await attendreEcranCharge(page, 'titres_passes');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/titres'), [{ cercle: FAMILLE.id }]);
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Titres des semaines passées');
      const lignes = (await page.locator('.corps .listrow').allInnerTexts()).map(sansBlancs);
      const d = (s: string) => s.replace(/ : /g, `${NBSP}: `).replace(/ · /g, `${NBSP}· `);
      assert.deepEqual(lignes, [
        `Semaine du 26${NBSP}mai ${d('Devin : Hugo · Mystère : Inès · Fidèle : Marie')}`,
        `Semaine du 19${NBSP}mai ${d('Devin : Inès · Mystère : Thomas · Fidèle : Hugo')}`,
        `Semaine du 12${NBSP}mai ${d('Devin : Marie · Mystère : Paul · Fidèle : Marie, Hugo')}`,
        // « Pas de Côté : Hugo », sans l'ancien membre que le serveur n'aurait pas dû envoyer ; la ligne qui n'avait que
        // d'anciens membres n'est pas écrite.
        `Semaine du 5${NBSP}mai ${d('Devin : Thomas, un ancien membre · Mystère : plusieurs anciens membres · Fidèle : Paul, Inès · Sans-Faute : Inès · Pas de Côté : Hugo')}`,
      ]);
      assert.deepEqual(await verifierEcran(page), []);
      await page.getByRole('button', { name: '← Le Cercle' }).click();
      await attendreEcranCharge(page, 'cercle');
    } finally {
      await o.fermer();
    }
    const sans = await ouvrir(serveur({ cercle: cercleDeMarie({ titresPasses: false }) }));
    try {
      assert.equal(await sans.page.getByRole('button', { name: 'Titres des semaines passées ›' }).count(), 0);
    } finally {
      await sans.fermer();
    }
  });

  test('« Où chacun se place › » : les huit barres dans l’ordre, les initiales des seuls nets, ce que VoiceOver en lit', async () => {
    const o = await ouvrir(serveur());
    try {
      const page = o.page;
      // Sur Le Cercle, plus de barres : elles ont leur page.
      assert.equal(await page.locator('section.ecran[data-ecran="cercle"] .barre-cercle').count(), 0);
      await page.getByRole('button', { name: 'Où chacun se place ›' }).click();
      await attendreEcranCharge(page, 'cercle_barres');
      // Ce que VoiceOver lit des barres de la première page (mots-jeu-entier.md, 15.2, point 1).
      const lues = await page.locator('.corps .barre-cercle').evaluateAll((l) => l.map((e) => [e.getAttribute('role'), e.getAttribute('aria-label'), e.getAttribute('aria-hidden')]));
      assert.deepEqual(lues[0], ['img', `De Sécurité à Liberté${NBSP}: Inès, vers Sécurité${FINE}; Hugo et Marie, vers Liberté.`, null]);
      // « De » s'élide devant une voyelle (intégration 2) : « D’Égalité », jamais « De Égalité ».
      assert.deepEqual(lues[1], ['img', `D’Égalité à Mérite${NBSP}: Marie, Hugo et Thomas, vers Égalité${FINE}; Inès, vers Mérite.`, null]);
      assert.deepEqual(lues[2], ['img', `De Solidarité collective à Responsabilité individuelle${NBSP}: Hugo, vers Solidarité collective${FINE}; Thomas, entre les deux.`, null]);
      // Sans curseur net, rien n'est lu.
      assert.deepEqual(lues[3], [null, null, 'true']);
      const pages = await toutesLesPages(page, '.corps .slider .poles span:first-child', 'Suivant ›', 'les barres');
      assert.deepEqual(pages.flat(), ['Sécurité', 'Égalité', 'Solidarité collective', 'Précaution', 'Tradition', 'Indépendance', 'État', 'Décision locale']);
    } finally {
      await o.fermer();
    }
  });

  test('trois initiales serrées au même bout ne se recouvrent pas ; chacune garde sa place sur l’axe', async () => {
    const o = await ouvrir(serveur(), { ecran: { width: 375, height: 667 }, echelle: 1 });
    try {
      const page = o.page;
      await page.getByRole('button', { name: 'Où chacun se place ›' }).click();
      await attendreEcranCharge(page, 'cercle_barres');
      const boites = await page.locator('.corps .slider').nth(1).locator('.ini').evaluateAll((l) => l.map((e) => {
        const r = e.getBoundingClientRect();
        return { x: r.left + r.width / 2, g: r.left, d: r.right, h: r.top, b: r.bottom, rond: e.textContent };
      }));
      assert.equal(boites.length, 4);
      for (let i = 0; i < boites.length; i += 1) {
        for (let j = i + 1; j < boites.length; j += 1) {
          const a = boites[i]!;
          const b = boites[j]!;
          const recouvre = a.g < b.d && b.g < a.d && a.h < b.b && b.h < a.b;
          assert.ok(!recouvre, `${a.rond} et ${b.rond} se recouvrent`);
        }
      }
      // Marie (150), Hugo (160), Thomas (170) : trois lignes, chacun au-dessus de son centre.
      const piste = await page.locator('.corps .slider').nth(1).locator('.track').evaluate((e) => { const r = e.getBoundingClientRect(); return { g: r.left, l: r.width }; });
      for (const [rond, centre] of [['M', 150], ['H', 160], ['T', 170], ['I', 900]] as const) {
        const x = boites.find((b) => b.rond === rond)!.x;
        assert.ok(Math.abs(x - (piste.g + (piste.l * centre) / 1000)) < 1, `${rond} à sa place`);
      }
    } finally {
      await o.fermer();
    }
  });
});

describe('Aucune page ne défile (D-112), de 360 × 640 à 393 × 852', () => {
  for (const ecran of ECRANS) {
    const nom = `${ecran.width} × ${ecran.height}`;
    test(`${nom} : Le Cercle, l’écran d’un proche, ses surprises par pages, les barres et les titres passés par pages`, async () => {
      const srv = serveur({ proche: hugoVuParMarie(9), titres: titresDeFamille(18) });
      const o = await ouvrir(srv, { ecran: { width: ecran.width, height: ecran.height }, echelle: 1 });
      try {
        const page = o.page;
        await sansDefiler(page, 'Le Cercle');
        assert.deepEqual(await verifierEcran(page), []);
        await page.locator('.faces button.face[data-membre="m-hugo"]').click();
        await attendreEcranCharge(page, 'proche');
        const paires = await toutesLesPages(page, '.curseurs .curseur .poles span:first-child', 'Suivant ›', 'l’écran de Hugo');
        assert.equal(paires.flat().length, 8, 'les huit paires, aucune perdue');
        assert.equal(paires.length === 1, ecran.huitEnsemble, `les huit paires ${ecran.huitEnsemble ? 'tiennent ensemble' : 'passent sur des pages'} : ${paires.map((p) => p.length).join(', ')}`);
        if (paires.length > 1) await revenirPageParPage(page, '.curseurs .curseur .poles span:first-child', paires, 'l’écran de Hugo');
        await page.getByRole('button', { name: 'Ses surprises ›' }).click();
        await attendreEcranCharge(page, 'proche_surprises');
        const surprises = await toutesLesPages(page, '.corps button.listrow > span:first-child', 'Plus anciennes ›', 'ses surprises');
        assert.ok(surprises.length >= 2, 'neuf surprises : plusieurs pages');
        assert.equal(surprises.flat().length, 9, 'aucune perdue');
        assert.equal(new Set(surprises.flat()).size, 9, 'aucune répétée');
        await revenirPageParPage(page, '.corps button.listrow > span:first-child', surprises, 'ses surprises');
        await page.getByRole('button', { name: '← Hugo' }).click();
        await page.getByRole('button', { name: '← Le Cercle' }).click();
        await attendreEcranCharge(page, 'cercle');
        await page.getByRole('button', { name: 'Où chacun se place ›' }).click();
        await attendreEcranCharge(page, 'cercle_barres');
        const barres = await toutesLesPages(page, '.corps .slider .poles span:first-child', 'Suivant ›', 'les barres');
        assert.equal(barres.flat().length, 8);
        await page.getByRole('button', { name: '← Le Cercle' }).click();
        await page.getByRole('button', { name: 'Titres des semaines passées ›' }).click();
        await attendreEcranCharge(page, 'titres_passes');
        // Un titre ne se coupe pas entre « Mystère : » et son nom : chacun tient sur une ligne (ils sont courts ici).
        const hauteurs = await page.locator('.corps .listrow > span:last-child > span').evaluateAll((l) => l.map((e) => e.getBoundingClientRect().height));
        assert.ok(hauteurs.length > 0 && hauteurs.every((x) => x < 30), `chaque titre sur une ligne : ${hauteurs.join(', ')}`);
        const titres = await toutesLesPages(page, '.corps .listrow > span:first-child', 'Plus anciennes ›', 'les titres passés');
        assert.ok(titres.length >= 2, 'dix-huit semaines : plusieurs pages');
        assert.equal(titres.flat().length, 18);
        assert.equal(titres.flat()[0], `Semaine du 26${NBSP}mai`);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});
