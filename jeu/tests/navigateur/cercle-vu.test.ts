// Le cercle vu, côté écrans (lot 5 du jeu entier, D-110 ; public/ecrans/cercles.js), dans Chromium, avec un répondeur
// à la place du serveur, contre le contrat (CONTRAT.md, 2.6 et 2.10 ; `Cercle`, `Proche`, `TitresPasses`) :
// - toucher le visage d'un proche ouvre son écran (4.3) : la demande part avec le cercle et le membre ; ses
//   distinctions, la légende, les huit paires dans l'ordre du serveur, la tienne en bande (D-106), la sienne en
//   hachures ou en point creux ; « Ses surprises → » mène à ses surprises, chacune touchée ouvre la fiche (5.4) ;
// - « Titres des semaines passées → » (5.5) : une semaine par ligne, les anciens membres sans nom (D-045), par pages ;
// - « Où chacun se place → » : les huit barres, toujours dans le même ordre, les initiales des seuls curseurs nets ;
// - aucune page ne défile (D-112) : à 375 × 667, 393 × 852 et 360 × 780, chaque écran tient dans la hauteur visible ;
//   une liste qui ne tient pas se montre par pages qu'on tourne, sans perdre une ligne ni en répéter une.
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
/** L'écran de Hugo vu par Marie (maquette 4.3) : nets tous les deux d'abord (S, SR, P), puis l'ordre fixe. */
function hugoVuParMarie(n = 3): Proche {
  const surprises: Proche['surprises'][number][] = [
    { texte: { id: 'T12', titre: 'Cantine gratuite en primaire' }, reponse: { position: 2, raison: { rang: 1, texte: 'Ça coûte trop cher.' } }, tuPensais: PAUL },
    { texte: { id: 'T09', titre: 'Éoliennes en mer près des côtes' }, reponse: { position: 5, raison: 'aucune' }, tuPensais: THOMAS },
    { texte: { id: 'T07', titre: 'Uniforme à l’école publique' }, reponse: { position: 1, raison: { rang: 3, texte: 'Ce n’est pas le problème des élèves.' } }, tuPensais: null },
  ];
  for (let i = 3; i < n; i += 1) {
    surprises.push({ texte: { id: `T${30 + i}`, titre: `Texte inventé numéro ${i + 1} pour les pages` }, reponse: { position: 4, raison: { rang: 2, texte: 'Une raison inventée assez longue pour passer à la ligne.' } }, tuPensais: INES });
  }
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
  };
}

/** Les titres passés de la maquette 5.5, puis d'autres semaines inventées, pour les pages. */
function titresDeFamille(semaines = 3): TitresPasses {
  const jours = ['26 mai', '19 mai', '12 mai', '5 mai', '28 avril', '21 avril', '14 avril', '7 avril', '31 mars', '24 mars', '17 mars', '10 mars',
    '3 mars', '24 février', '17 février', '10 février', '3 février', '27 janvier'];
  const lignes: TitresPasses['semaines'][number]['lignes'][] = [
    [{ distinction: 'devin', titulaires: [HUGO], anciensMembres: 0 }, { distinction: 'mystere', titulaires: [INES], anciensMembres: 0 }, { distinction: 'fidele', titulaires: [MARIE], anciensMembres: 0 }],
    [{ distinction: 'devin', titulaires: [INES], anciensMembres: 0 }, { distinction: 'mystere', titulaires: [THOMAS], anciensMembres: 0 }, { distinction: 'fidele', titulaires: [HUGO], anciensMembres: 0 }],
    [{ distinction: 'devin', titulaires: [MARIE], anciensMembres: 0 }, { distinction: 'mystere', titulaires: [PAUL], anciensMembres: 0 }, { distinction: 'fidele', titulaires: [MARIE, HUGO], anciensMembres: 0 }],
  ];
  return {
    cercle: FAMILLE,
    semaines: jours.slice(0, semaines).map((j, i) => ({
      // Comme le serveur l'écrit (src/serveur/phrases.ts, `semaineDu`) : typographié, la date insécable.
      semaine: `Semaine du ${j.replace(' ', '\u00a0')}`,
      lignes: lignes[i] ?? [{ distinction: 'devin', titulaires: [THOMAS], anciensMembres: 1 }, { distinction: 'mystere', titulaires: [], anciensMembres: 1 },
        { distinction: 'fidele', titulaires: [PAUL, INES], anciensMembres: 0 }],
    })),
  };
}

/** Un serveur joué par le test : ce qu'il répond à chaque route, et ce qu'il a reçu. */
function serveur(o: { cercle?: Cercle; proche?: Proche | 'introuvable'; titres?: TitresPasses } = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  const cercle = o.cercle ?? cercleDeMarie();
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/cercles': return enveloppe<MesCercles>({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/cercle/voir': return enveloppe(cercle);
      case 'POST /api/proche': return o.proche === 'introuvable' ? erreur('introuvable', 404) : enveloppe(o.proche ?? hugoVuParMarie());
      case 'POST /api/cercle/titres': return enveloppe(o.titres ?? titresDeFamille());
      // La fiche elle-même est l'écran d'un autre lot (5.4) : ici, seulement qu'elle s'ouvre et qu'on en revient.
      case 'POST /api/fiche': return erreur('introuvable', 404);
      case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
      default: return erreur('introuvable', 404);
    }
  };
  return { repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps) };
}

/** Les trois hauteurs de D-112 que demande le lot : l'iPhone SE (2e et 3e générations), l'iPhone 15, un Android de 360 px.
 *  L'écran entier, à densité 1 (`ecran`, `echelle` : le harnais ne connaît que la fenêtre de Safari). */
const ECRANS = [{ width: 375, height: 667 }, { width: 393, height: 852 }, { width: 360, height: 780 }] as const;

async function ouvrir(srv: ReturnType<typeof serveur>, o: Partial<OptionsPage> = {}) {
  const p = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre, ...o });
  await p.page.waitForSelector('section.ecran[data-ecran="aujourdhui"]');
  await p.page.getByRole('button', { name: 'Le Cercle' }).click();
  await attendreEcranCharge(p.page, 'cercle');
  return p;
}

const texte = async (page: Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');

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
async function sansDefiler(page: Page, quoi: string): Promise<void> {
  // Les pages se règlent après le premier dessin (`tenirDansLEcran`, une fois les polices prêtes) : on attend qu'il
  // n'y ait plus rien à régler.
  await page.evaluate('document.fonts.ready.then(() => true)');
  await page.waitForTimeout(50);
  const d = await defile(page);
  assert.ok(d.corps <= 1, `${quoi} : le corps défile de ${d.corps} px`);
  assert.ok(d.page <= 1, `${quoi} : la page défile de ${d.page} px`);
}

/** Les lignes de toutes les pages d'une liste, en tournant avec « Suivant » jusqu'au bout. */
async function toutesLesPages(page: Page, ligne: string, quoi: string): Promise<string[][]> {
  const pages: string[][] = [];
  for (let i = 0; i < 20; i += 1) {
    await sansDefiler(page, `${quoi}, page ${i + 1}`);
    assert.deepEqual(await verifierEcran(page), [], `${quoi}, page ${i + 1}`);
    pages.push(await page.locator(ligne).allInnerTexts());
    const suivant = page.locator('.bas .btn2', { hasText: 'Suivant' });
    if ((await suivant.count()) === 0 || (await suivant.getAttribute('aria-disabled')) === 'true') return pages;
    const avant = await page.locator('section.ecran').textContent();
    await suivant.click();
    await attendre(async () => (await page.locator('section.ecran').textContent()) !== avant);
  }
  throw new Error(`${quoi} : plus de vingt pages`);
}

describe('L’écran d’un proche (4.3)', () => {
  test('toucher le visage de Hugo l’ouvre : le cercle et le membre partent, son titre de la semaine, les huit paires', async () => {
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
      for (const mot of ['← Le Cercle', 'Ses surprises →', 'Le Devin cette semaine', 'Le Tranché', 'Toi']) assert.ok(tout.includes(mot), `${mot} dans « ${tout} »`);
      // Les huit paires, dans l'ordre du serveur (nets tous les deux d'abord : S, SR, P ; puis l'ordre fixe).
      assert.deepEqual(await page.locator('.curseurs .curseur .poles span:first-child').allInnerTexts(),
        ['Sécurité', 'Solidarité collective', 'Précaution', 'Égalité', 'Tradition', 'Indépendance', 'État', 'Décision locale']);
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
      await page.getByRole('button', { name: 'Ses surprises →' }).click();
      await attendreEcranCharge(page, 'proche_surprises');
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Ses surprises');
      const lignes = await page.locator('.corps button.listrow').allInnerTexts();
      assert.deepEqual(lignes.map((l) => l.replace(/[ \n\t]+/g, ' ')), [
        'Cantine gratuite en primaire\u00a0: Défavorable, «\u00a0Ça coûte trop cher.\u00a0» Tu pensais à Paul',
        'Éoliennes en mer près des côtes\u00a0: Très favorable, aucune des quatre raisons Tu pensais à Thomas',
        'Uniforme à l’école publique\u00a0: Très défavorable, «\u00a0Ce n’est pas le problème des élèves.\u00a0» A_ECRIRE',
      ]);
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

  test('un proche qui n’est plus là (introuvable) : retour à Le Cercle, relu, sans message', async () => {
    const srv = serveur({ proche: 'introuvable' });
    const o = await ouvrir(srv);
    try {
      const avant = srv.corpsDe('POST /api/cercle/voir').length;
      await o.page.locator('.faces button.face[data-membre="m-hugo"]').click();
      await attendre(async () => srv.corpsDe('POST /api/proche').length === 1 && (await ecranAffiche(o.page)) === 'cercle'
        && srv.corpsDe('POST /api/cercle/voir').length > avant);
      await attendreEcranCharge(o.page, 'cercle');
      assert.ok(srv.corpsDe('POST /api/cercle/voir').length > avant, 'Le Cercle est relu');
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

describe('Les titres passés (5.5) et les barres (4.2)', () => {
  test('« Titres des semaines passées → » : une semaine par ligne, les anciens membres sans nom ; absent sans titres passés', async () => {
    const srv = serveur({ titres: titresDeFamille(4) });
    const o = await ouvrir(srv);
    try {
      const page = o.page;
      await page.getByRole('button', { name: 'Titres des semaines passées →' }).click();
      await attendreEcranCharge(page, 'titres_passes');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/titres'), [{ cercle: FAMILLE.id }]);
      assert.equal(await page.locator('section.ecran h1').innerText(), 'Titres des semaines passées');
      const lignes = (await page.locator('.corps .listrow').allInnerTexts()).map((l) => l.replace(/[ \n\t]+/g, ' '));
      assert.deepEqual(lignes, [
        'Semaine du 26\u00a0mai Devin\u00a0: Hugo\u00a0· Mystère\u00a0: Inès\u00a0· Fidèle\u00a0: Marie',
        'Semaine du 19\u00a0mai Devin\u00a0: Inès\u00a0· Mystère\u00a0: Thomas\u00a0· Fidèle\u00a0: Hugo',
        'Semaine du 12\u00a0mai Devin\u00a0: Marie\u00a0· Mystère\u00a0: Paul\u00a0· Fidèle\u00a0: Marie, Hugo',
        'Semaine du 5\u00a0mai Devin\u00a0: Thomas, un ancien membre\u00a0· Mystère\u00a0: un ancien membre\u00a0· Fidèle\u00a0: Paul, Inès',
      ]);
      assert.deepEqual(await verifierEcran(page), []);
      await page.getByRole('button', { name: '← Le Cercle' }).click();
      await attendreEcranCharge(page, 'cercle');
    } finally {
      await o.fermer();
    }
    const sans = await ouvrir(serveur({ cercle: cercleDeMarie({ titresPasses: false }) }));
    try {
      assert.equal(await sans.page.getByRole('button', { name: 'Titres des semaines passées →' }).count(), 0);
    } finally {
      await sans.fermer();
    }
  });

  test('« Où chacun se place → » : les huit barres dans l’ordre, les initiales des seuls nets, chacune lisible', async () => {
    const o = await ouvrir(serveur());
    try {
      const page = o.page;
      // Sur Le Cercle, plus de barres : elles ont leur page.
      assert.equal(await page.locator('section.ecran[data-ecran="cercle"] .barre-cercle').count(), 0);
      await page.getByRole('button', { name: 'Où chacun se place →' }).click();
      await attendreEcranCharge(page, 'cercle_barres');
      const pages = await toutesLesPages(page, '.corps .slider .poles span:first-child', 'les barres');
      assert.deepEqual(pages.flat(), ['Sécurité', 'Égalité', 'Solidarité collective', 'Précaution', 'Tradition', 'Indépendance', 'État', 'Décision locale']);
    } finally {
      await o.fermer();
    }
  });

  test('trois initiales serrées au même bout ne se recouvrent pas ; chacune garde sa place sur l’axe', async () => {
    const o = await ouvrir(serveur(), { ecran: { width: 375, height: 667 }, echelle: 1 });
    try {
      const page = o.page;
      await page.getByRole('button', { name: 'Où chacun se place →' }).click();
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

describe('Aucune page ne défile (D-112) : 375 × 667, 393 × 852, 360 × 780', () => {
  for (const ecran of ECRANS) {
    const nom = `${ecran.width} × ${ecran.height}`;
    test(`${nom} : Le Cercle, l’écran d’un proche, ses surprises par pages, les barres et les titres passés par pages`, async () => {
      const srv = serveur({ proche: hugoVuParMarie(9), titres: titresDeFamille(18) });
      const o = await ouvrir(srv, { ecran, echelle: 1 });
      try {
        const page = o.page;
        await sansDefiler(page, 'Le Cercle');
        assert.deepEqual(await verifierEcran(page), []);
        await page.locator('.faces button.face[data-membre="m-hugo"]').click();
        await attendreEcranCharge(page, 'proche');
        // Les huit paires tiennent ensemble, sans pages, dès 375 × 667.
        await sansDefiler(page, 'l’écran de Hugo');
        assert.equal(await page.locator('.curseurs .curseur').count(), 8);
        assert.equal(await page.locator('.bas').count(), 0);
        assert.deepEqual(await verifierEcran(page), []);
        await page.getByRole('button', { name: 'Ses surprises →' }).click();
        await attendreEcranCharge(page, 'proche_surprises');
        const surprises = await toutesLesPages(page, '.corps button.listrow > span:first-child', 'ses surprises');
        assert.ok(surprises.length >= 2, 'neuf surprises : plusieurs pages');
        assert.equal(surprises.flat().length, 9, 'aucune perdue, aucune répétée');
        assert.equal(new Set(surprises.flat()).size, 9);
        // « Précédente » ramène exactement à la page d'avant.
        const precedente = page.locator('.bas .btn2').first();
        await precedente.click();
        await attendre(async () => (await page.locator('.corps button.listrow').count()) === surprises.at(-2)!.length);
        assert.deepEqual(await page.locator('.corps button.listrow > span:first-child').allInnerTexts(), surprises.at(-2));
        await page.getByRole('button', { name: '← Hugo' }).click();
        await page.getByRole('button', { name: '← Le Cercle' }).click();
        await attendreEcranCharge(page, 'cercle');
        await page.getByRole('button', { name: 'Où chacun se place →' }).click();
        await attendreEcranCharge(page, 'cercle_barres');
        const barres = await toutesLesPages(page, '.corps .slider .poles span:first-child', 'les barres');
        assert.equal(barres.flat().length, 8);
        await page.getByRole('button', { name: '← Le Cercle' }).click();
        await page.getByRole('button', { name: 'Titres des semaines passées →' }).click();
        await attendreEcranCharge(page, 'titres_passes');
        // Un titre ne se coupe pas entre « Mystère : » et son nom : chacun tient sur une ligne (ils sont courts ici).
        const hauteurs = await page.locator('.corps .listrow > span:last-child > span').evaluateAll((l) => l.map((e) => e.getBoundingClientRect().height));
        assert.ok(hauteurs.length > 0 && hauteurs.every((x) => x < 30), `chaque titre sur une ligne : ${hauteurs.join(', ')}`);
        const titres = await toutesLesPages(page, '.corps .listrow > span:first-child', 'les titres passés');
        assert.ok(titres.length >= 2, 'dix-huit semaines : plusieurs pages');
        assert.equal(titres.flat().length, 18);
        assert.equal(titres.flat()[0], 'Semaine du 26\u00a0mai');
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});
