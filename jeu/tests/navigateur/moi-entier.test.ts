// « Moi en entier » (lot 6 du jeu entier, docs/etape-6/plan-jeu-entier-avant-sortie.md ; public/ecrans/moi.js) : les
// sous-onglets Portrait, Titres, Historique (maquettes 4.1, 5.2, 5.3), contre un répondeur, sans serveur :
// - aucune page ne défile (D-112) : Moi, Mes titres et l'historique tiennent dans la hauteur visible aux trois tailles
//   de l'écran entier (375 × 667, 393 × 852, 360 × 780), avec la taille de texte par défaut ; une liste qui ne tient
//   pas se montre par pages, chaque ligne une fois, dans l'ordre servi, et les gestes de page se voient ;
// - les tempéraments en tête du portrait (4.1 ; R9) : un seul avec sa ligne, plusieurs en liste (en gras jusqu'aux
//   deux-points, le même dans deux cercles écrit une fois), aucun sans boîte ; « Encore flous » avant le premier flou
//   quand des nets le précèdent ;
// - Mes titres (5.2) : « Tempérament : Le Pont (Famille) », ou plusieurs, chacun avec sa ligne de sens ; une ligne par
//   semaine, une par cercle dans la semaine, sans total (R7) ;
// - l'historique (5.3) : « Jeudi 3 avril · {titre} », « Favorable · révélé vendredi à 18h », sans la phrase du jour, la
//   mention d'un texte corrigé (règle 20) sous la réponse ; une ligne ouvre la fiche (5.4), dont « Retour » ramène à la
//   même page, la main sur la ligne touchée ;
// - les mots d'UX (docs/etape-6/mots-jeu-entier.md, parties 1, 3, 4, 9.1 et 16) ;
// - les sous-onglets : le courant marqué, la main posée sur lui ; Moi revient au portrait quand on quitte l'onglet ;
// - les échecs : le réseau coupé, un serveur qui ne sert pas encore ces routes ; rien de l'ancien compte au suivant.
// Données inventées (moi-donnees.ts).

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Etat, Fiche, Historique, MesTitres, Moi, Reglages } from '../../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande,
  type PageOuverte, type Taille,
} from './harnais.ts';
import { HISTORIQUE_DE_MARIE, MOI_DE_MARIE, MOI_DE_THOMAS, TEMPERAMENTS_DEUX_CERCLES, TEMPERAMENTS_PLUSIEURS, TITRES_DE_MARIE } from './moi-donnees.ts';

after(fermerLesNavigateurs);

type Page = import('playwright-core').Page;
const COMPTE = 'C'.repeat(43);
const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }, { id: 'c-amis', nom: 'Amis' }], message: { actif: true },
  mesures: { compter: true }, finDuTest: null,
};
const FICHE: Fiche = {
  id: 'T38', titre: 'Cantine gratuite en primaire', lignes: ['Une ligne.', 'Une autre ligne.', 'Une dernière ligne.'],
  taReponse: { position: 4, raison: 'aucune' }, revelation: { faite: false, quand: 'Le vote et les auteurs : jeudi à 18h' },
};
/** L'écran entier des téléphones du brief, en points (D-112 : de 375 × 667 aux grands écrans), avec ses zones sûres :
 *  l'île et la barre d'accueil de l'iPhone 15 (59 et 34 px), la barre d'état de l'iPhone SE (20 px), comme les
 *  captures (outils/captures-premier-jour.ts) ; pour l'Android de 360 px, la barre d'état et la barre des gestes, 24 px
 *  chacune (une estimation prudente : aucun appareil Android n'a encore été mesuré). */
const ECRANS: readonly { taille: Taille; ecran: { width: number; height: number }; zones: { top: number; bottom: number } }[] = [
  { taille: 'iphoneSE', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
  { taille: 'iphone15', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
  { taille: 'android360', ecran: { width: 360, height: 780 }, zones: { top: 24, bottom: 24 } },
];
const [SE, QUINZE] = ECRANS as [typeof ECRANS[number], typeof ECRANS[number]];

type Liste<T> = T | 'introuvable' | null | Promise<T | 'introuvable' | null>;
type Options = { moi?: () => Moi; titres?: () => Liste<MesTitres>; historique?: () => Liste<Historique>; etat?: () => Etat };

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown }[] = [];
  const liste = async <T>(f: () => Liste<T>) => {
    const r = await f();
    return r === null ? null : r === 'introuvable' ? erreur('introuvable', 404) : enveloppe(r);
  };
  const repondre = async (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(o.etat?.() ?? ETAT);
      case 'GET /api/moi': return enveloppe(o.moi?.() ?? MOI_DE_MARIE);
      case 'GET /api/moi/titres': return liste(o.titres ?? (() => TITRES_DE_MARIE));
      case 'GET /api/moi/historique': return liste(o.historique ?? (() => HISTORIQUE_DE_MARIE));
      case 'GET /api/reglages': return enveloppe(REGLAGES);
      case 'POST /api/fiche': return enveloppe({ ...FICHE, id: (d.corps as { texte: string }).texte });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre,
    combien: (route: string) => recus.filter((x) => x.route === route).length,
    corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
  };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const texte = async (page: Page, ou = 'section[data-ecran="moi"]') => m(await page.locator(ou).innerText());
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };
const courant = async (page: Page) => m(await page.locator('section[data-ecran="moi"] .subtabs [aria-current="page"]').innerText());

/** Ouvre l'application d'un compte, à la taille de l'écran entier, puis l'onglet Moi, chargé. */
async function versMoi(srv: ReturnType<typeof serveur>, ou: typeof ECRANS[number] = SE): Promise<PageOuverte> {
  const p = await ouvrirPage({ taille: ou.taille, ecran: ou.ecran, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
  const cdp = await p.contexte.newCDPSession(p.page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: ou.zones } as never);
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
  await attendreEcranCharge(p.page, 'moi');
  return p;
}

/** Touche un sous-onglet et attend sa liste. */
async function sousOnglet(page: Page, nom: 'Titres' | 'Historique'): Promise<void> {
  await page.locator('section[data-ecran="moi"] .subtabs button', { hasText: nom }).click();
  await page.locator('section[data-ecran="moi"] .subtabs [aria-current="page"]', { hasText: nom }).waitFor();
  await page.waitForSelector('section[data-ecran="moi"]:not(:has([aria-busy="true"]))');
}

/** Ce que le corps de Moi porte, et ce qu'il en montre. */
async function hauteurs(page: Page): Promise<{ contenu: number; visible: number }> {
  return await page.evaluate(`(() => { const c = document.querySelector('section[data-ecran="moi"] .corps');
    return { contenu: c.scrollHeight, visible: c.clientHeight }; })()`) as { contenu: number; visible: number };
}

/** Les lignes de la liste ouverte, page après page, chacune lue en entier ; et, pour chaque page, ce qui ne va pas :
 *  le corps qui défile, un défaut d'écran, un geste de page qu'on ne voit pas. On finit sur la dernière page. */
async function toutesLesPages(page: Page): Promise<{ lignes: string[]; pages: number; defauts: string[] }> {
  const lignes: string[] = [];
  const defauts: string[] = [];
  let pages = 0;
  for (let i = 0; i < 20; i += 1) {
    pages += 1;
    const d = await hauteurs(page);
    if (d.contenu > d.visible + 1) defauts.push(`page ${pages} : ${d.contenu} px pour ${d.visible}`);
    defauts.push(...(await verifierEcran(page)).map((x) => `page ${pages} : ${x}`));
    lignes.push(...(await page.locator('section[data-ecran="moi"] [data-ligne-de-page]').allInnerTexts()).map(m));
    const suivante = page.locator('section[data-ecran="moi"] [data-page="suivante"]');
    if (await suivante.count() === 0) break;
    const vue = await page.evaluate(`(() => { const b = document.querySelector('[data-page="suivante"]').getBoundingClientRect();
      return b.top >= 0 && b.bottom <= window.innerHeight; })()`);
    if (vue !== true) defauts.push(`page ${pages} : le geste de page ne se voit pas`);
    await suivante.click();
  }
  return { lignes, pages, defauts };
}

describe('Moi en entier : rien ne défile (D-112), aux trois tailles de l’écran entier', () => {
  for (const ou of ECRANS) {
    test(`${ou.ecran.width} × ${ou.ecran.height} : le portrait, Mes titres et l’historique tiennent, page par page`, async () => {
      const p = await versMoi(serveur(), ou);
      try {
        // Le portrait de trois mois : l'en-tête, les sous-onglets, le tempérament, les huit curseurs (par pages au besoin).
        const portrait = await toutesLesPages(p.page);
        assert.deepEqual(portrait.defauts, []);
        assert.equal(portrait.lignes.length, 8, 'les huit curseurs, chacun une fois');
        await sousOnglet(p.page, 'Titres');
        const titres = await toutesLesPages(p.page);
        assert.deepEqual(titres.defauts, []);
        assert.deepEqual(titres.lignes.map((l) => l.split(' ').slice(0, 4).join(' ')),
          TITRES_DE_MARIE.semaines.map((w) => m(w.semaine)), 'chaque semaine une fois, la plus récente d’abord');
        await sousOnglet(p.page, 'Historique');
        const historique = await toutesLesPages(p.page);
        assert.deepEqual(historique.defauts, []);
        assert.equal(historique.lignes.length, HISTORIQUE_DE_MARIE.lignes.length, 'chaque réponse une fois');
        HISTORIQUE_DE_MARIE.lignes.forEach((l, i) => assert.ok(historique.lignes[i]?.startsWith(m(`${l.quand} · ${l.titre}`)), `${i} : ${historique.lignes[i]}`));
        assert.ok(historique.pages > 1, 'treize réponses : plus d’une page');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('375 × 667 : une liste qui tient sans les gestes de page n’en prend pas (Mes titres de Marie, neuf semaines)', async () => {
    const p = await versMoi(serveur());
    try {
      await sousOnglet(p.page, 'Titres');
      assert.equal(await p.page.locator('[data-ligne-de-page]').count(), TITRES_DE_MARIE.semaines.length);
      assert.equal(await p.page.locator('[data-page]').count(), 0);
      const d = await hauteurs(p.page);
      assert.ok(d.contenu <= d.visible + 1, `${d.contenu} px pour ${d.visible}`);
    } finally {
      await p.fermer();
    }
  });

  test('375 × 667, Thomas le premier soir : tout sur une page, sans geste de page', async () => {
    const p = await versMoi(serveur({ moi: () => MOI_DE_THOMAS }));
    try {
      const d = await hauteurs(p.page);
      assert.ok(d.contenu <= d.visible + 1, `${d.contenu} px pour ${d.visible}`);
      assert.equal(await p.page.locator('[data-page]').count(), 0);
      assert.equal(await p.page.locator('.portrait .slider').count(), 3);
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi en entier : le portrait (4.1)', () => {
  test('un tempérament : « Ton tempérament : Le Pont (Famille). » et sa ligne, dans une boîte ; « Encore flous » avant le premier flou', async () => {
    const p = await versMoi(serveur(), QUINZE);
    try {
      const boite = p.page.locator('section[data-ecran="moi"] .box');
      assert.equal(await boite.count(), 1);
      assert.equal(m(await boite.innerText()), m('Ton tempérament : Le Pont (Famille). Souvent neutre quand le cercle se partage.'));
      assert.equal(m(await boite.locator('b').innerText()), m('Ton tempérament : Le Pont (Famille).'));
      // Les sous-onglets, sous l'en-tête : Portrait marqué, les deux autres à toucher.
      assert.deepEqual((await p.page.locator('.subtabs > *').allInnerTexts()).map(m), ['portrait', 'titres', 'historique']);
      assert.equal(await courant(p.page), 'portrait');
      assert.equal(await p.page.locator('.subtabs button').count(), 2);
      // « Encore flous » entre le dernier net et le premier flou (règle 19 : les nets d'abord).
      const ordre = await p.page.locator('section[data-ecran="moi"] .label, section[data-ecran="moi"] .slider').evaluateAll(
        (l) => l.map((e) => (e.classList.contains('label') ? 'label' : e.getAttribute('aria-label') ?? '')));
      assert.equal(ordre.length, 9, ordre.join(' | '));
      assert.equal(ordre[4], 'label');
      assert.match(m(ordre[3] ?? ''), / net/);
      assert.match(m(ordre[5] ?? ''), /encore flou/);
      contient(await texte(p.page), ['Encore flous']);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('plusieurs tempéraments : leur liste seule, en gras jusqu’aux deux-points, le même dans deux cercles écrit une fois ; aucun : pas de boîte, pas d’« Encore flous »', async () => {
    const p = await versMoi(serveur({ moi: () => ({ ...MOI_DE_MARIE, temperaments: TEMPERAMENTS_PLUSIEURS }) }), QUINZE);
    try {
      const boite = p.page.locator('section[data-ecran="moi"] .box');
      assert.equal(m(await boite.innerText()), m("Tes tempéraments : L'Original (Amis) · Le Pont (Famille) · Le Mesuré."));
      assert.equal(m(await boite.locator('b').innerText()), m('Tes tempéraments :'));
    } finally {
      await p.fermer();
    }
    const deux = await versMoi(serveur({ moi: () => ({ ...MOI_DE_MARIE, temperaments: TEMPERAMENTS_DEUX_CERCLES }) }), QUINZE);
    try {
      assert.equal(m(await deux.page.locator('section[data-ecran="moi"] .box').innerText()), m('Tes tempéraments : Le Pont (Famille, Amis) · Le Mesuré.'));
    } finally {
      await deux.fermer();
    }
    // Un seul tempérament, dans deux cercles : la forme d'un seul, avec sa ligne.
    const un = await versMoi(serveur({ moi: () => ({ ...MOI_DE_MARIE, temperaments: TEMPERAMENTS_DEUX_CERCLES.slice(0, 2) }) }), QUINZE);
    try {
      assert.equal(m(await un.page.locator('section[data-ecran="moi"] .box').innerText()),
        m('Ton tempérament : Le Pont (Famille, Amis). Souvent neutre quand le cercle se partage.'));
    } finally {
      await un.fermer();
    }
    const q = await versMoi(serveur({ moi: () => MOI_DE_THOMAS }));
    try {
      assert.equal(await q.page.locator('section[data-ecran="moi"] .box').count(), 0);
      assert.ok(!(await texte(q.page)).includes('encore flous'), 'aucun net : pas d’« Encore flous »');
    } finally {
      await q.fermer();
    }
  });
});

describe('Moi en entier : Mes titres (5.2)', () => {
  test('le tempérament, puis une ligne par semaine, « Le Devin, Le Fidèle · Famille », une ligne par cercle ; sans total', async () => {
    const srv = serveur();
    const p = await versMoi(srv, QUINZE);
    try {
      await sousOnglet(p.page, 'Titres');
      assert.equal(srv.combien('GET /api/moi/titres'), 1);
      contient(await texte(p.page), ['Tempérament : Le Pont (Famille)']);
      const lignes = (await p.page.locator('[data-ligne-de-page]').allInnerTexts()).map(m);
      assert.equal(lignes[0], m('Semaine du 26 mai Le Fidèle · Famille'));
      assert.equal(lignes[1], m('Semaine du 19 mai Le Devin · Famille Le Pas de Côté · Amis'), 'une ligne par cercle');
      assert.equal(lignes[2], m('Semaine du 12 mai Le Devin, Le Fidèle · Famille'));
      assert.equal(lignes[3], m('Semaine du 5 mai Le Sans-Faute · Amis'));
      // Aucun total, aucune comparaison (R7) : pas de « × », pas de nombre hors des dates.
      const tout = await texte(p.page);
      assert.ok(!tout.includes('×'));
      assert.ok(!/\d/.test(tout.replace(/semaine du \d+(er)? [a-zéû]+/g, '')), tout);
      assert.equal(await courant(p.page), 'titres');
      // La main sur le sous-onglet choisi : VoiceOver le lit.
      assert.equal(await p.page.evaluate('document.activeElement?.getAttribute("aria-current")'), 'page');
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('plusieurs tempéraments : « Tempéraments : », puis chacun sur sa ligne avec sa ligne de sens ; le même dans deux cercles écrit une fois', async () => {
    const titres: MesTitres = { ...TITRES_DE_MARIE, temperaments: [...TEMPERAMENTS_PLUSIEURS, { temperament: 'pont', cercle: 'Amis' }] };
    const p = await versMoi(serveur({ titres: () => titres }), QUINZE);
    try {
      await sousOnglet(p.page, 'Titres');
      const tete = p.page.locator('section[data-ecran="moi"] .corps > p').filter({ hasText: 'Tempéraments' });
      assert.deepEqual((await tete.innerText()).split('\n').map(m), [
        m('Tempéraments :'), m("L'Original (Amis) : souvent à contre-courant du cercle."),
        m('Le Pont (Famille, Amis) : souvent neutre quand le cercle se partage.'), m('Le Mesuré : souvent neutre.'),
      ]);
      assert.equal(m(await tete.locator('b').innerText()), m('Tempéraments :'));
    } finally {
      await p.fermer();
    }
    // Le cas le plus long, les quatre tempéraments, deux d'entre eux dans deux cercles : chaque page tient, sur chaque
    // écran, de 375 × 667 au plus grand (D-112), et toutes les semaines se lisent, page après page.
    const quatre: MesTitres = { ...TITRES_DE_MARIE, temperaments: [
      { temperament: 'original', cercle: 'Amis' }, { temperament: 'original', cercle: 'Famille' }, { temperament: 'pont', cercle: 'Famille' },
      { temperament: 'pont', cercle: 'Amis' }, { temperament: 'mesure', cercle: null }, { temperament: 'tranche', cercle: null },
    ] };
    for (const e of ECRANS) {
      const q = await versMoi(serveur({ titres: () => quatre }), e);
      try {
        await sousOnglet(q.page, 'Titres');
        const { lignes, pages, defauts } = await toutesLesPages(q.page);
        assert.deepEqual(defauts, [], e.taille);
        assert.equal(lignes.length, TITRES_DE_MARIE.semaines.length, e.taille);
        // Mesuré le 23 décembre 2026 : deux pages à 375 × 667 et sur l'Android de 360 × 780, une sur l'iPhone 15.
        assert.ok(pages >= 1 && pages <= 2, `${e.taille} : ${pages} pages`);
      } finally {
        await q.fermer();
      }
    }
  });

  test('aucun titre : « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. », sans liste ni geste de page', async () => {
    const p = await versMoi(serveur({ titres: () => ({ temperaments: [], semaines: [] }) }));
    try {
      await sousOnglet(p.page, 'Titres');
      assert.equal(await p.page.locator('[data-ligne-de-page]').count(), 0);
      assert.equal(await p.page.locator('[data-page]').count(), 0);
      contient(await texte(p.page), ['Pas encore de titre. Les titres sont annoncés le dimanche à 18h.']);
      assert.ok(!(await texte(p.page)).includes('tempérament'));
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi en entier : l’historique (5.3) et la fiche (5.4)', () => {
  test('une ligne par réponse : le jour et le titre, la position et la révélation, sans la phrase du jour ; la mention sous la réponse du texte corrigé seul', async () => {
    const p = await versMoi(serveur(), QUINZE);
    try {
      await sousOnglet(p.page, 'Historique');
      const ligne = (id: string) => p.page.locator(`[data-texte="${id}"]`);
      assert.equal(m(await ligne('T40').innerText()), m('Vendredi 4 avril · Permis de conduire dès 17 ans Défavorable'), 'pas encore révélé : la position seule');
      assert.equal(m(await ligne('T39').innerText()), m('Jeudi 3 avril · Caméras intelligentes dans les gares Favorable · révélé vendredi à 18h'));
      // Le serveur ne la rend plus (intégration 2) ; l'écran ne doit pas en inventer une.
      assert.ok(!(await texte(p.page)).includes(m('Aujourd’hui, tu')), 'la phrase du jour n’est pas dans la liste (mots, partie 4)');
      // Deux colonnes : la réponse à droite.
      const place = await ligne('T39').evaluate((e) => {
        const [gauche, droite] = [...e.children].map((x) => x.getBoundingClientRect());
        return { colonnes: e.children.length, reponseADroite: (droite?.left ?? 0) > (gauche?.right ?? 0) };
      });
      assert.deepEqual(place, { colonnes: 2, reponseADroite: true });
      // La mention, en petit, sous la réponse du texte sorti des portraits, dans sa colonne ; sous lui seul.
      assert.equal(m(await ligne('T37').innerText()), m('Mardi 1er avril · Éoliennes en mer près des côtes Neutre · révélé mercredi à 18h Texte corrigé après ta réponse.'));
      const sous = await ligne('T37').evaluate((e) => {
        const droite = e.children[1];
        const mention = droite?.querySelector('.small')?.getBoundingClientRect();
        const reponse = droite?.firstChild ? (() => { const r = e.ownerDocument.createRange(); r.selectNodeContents(droite.firstChild); return r.getBoundingClientRect(); })() : null;
        return mention !== undefined && reponse !== null && mention.top >= reponse.bottom - 1 && mention.right <= (droite?.getBoundingClientRect().right ?? 0) + 0.5;
      });
      assert.equal(sous, true, 'sous la réponse, dans sa colonne');
      assert.equal(await p.page.locator('[data-texte] .small').count(), 1, 'la mention sous le seul texte corrigé');
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('les textes d’entrée au bout, sous « Pour commencer · 4 mars », sans phrase du jour', async () => {
    const p = await versMoi(serveur(), QUINZE);
    try {
      await sousOnglet(p.page, 'Historique');
      const { lignes } = await toutesLesPages(p.page);
      assert.deepEqual(lignes.slice(-3), [
        m('Pour commencer · 4 mars · Caméras dans les transports en commun Favorable'),
        m('Pour commencer · 4 mars · Bourses au mérite pour les lycéens Défavorable'),
        m('Pour commencer · 4 mars · Nouveaux réacteurs nucléaires Neutre'),
      ]);
    } finally {
      await p.fermer();
    }
  });

  test('toucher une ligne ouvre sa fiche ; « Retour » ramène à l’historique, à la même page, la main sur la ligne touchée', async () => {
    const srv = serveur();
    const p = await versMoi(srv);
    try {
      await sousOnglet(p.page, 'Historique');
      // Page 2 : « Plus anciennes › » la tourne ; la main se pose sur sa première ligne (VoiceOver lit la page à partir
      // de là, mots-jeu-entier.md, 9.1) ; « ← Retour » paraît.
      await p.page.locator('[data-page="suivante"]').click();
      const premiere = p.page.locator('[data-ligne-de-page]').first();
      const id = await premiere.getAttribute('data-texte');
      assert.ok(id !== null && id !== 'T40', `page 2 : ${id}`);
      assert.equal(await p.page.evaluate('document.activeElement?.getAttribute("data-texte")'), id);
      assert.equal(m(await p.page.locator('[data-page="precedente"]').innerText()), m('← Retour'));
      await premiere.click();
      await attendreEcranCharge(p.page, 'fiche');
      assert.deepEqual(srv.corpsDe('POST /api/fiche'), [{ texte: id }]);
      await p.page.locator('section[data-ecran="fiche"]').getByRole('button', { name: /Retour/ }).click();
      await attendreEcran(p.page, 'moi');
      assert.equal(await p.page.locator('[data-ligne-de-page]').first().getAttribute('data-texte'), id, 'la même page');
      assert.equal(await courant(p.page), 'historique');
      await p.page.waitForFunction(`document.activeElement?.getAttribute('data-texte') === ${JSON.stringify(id)}`, null, { timeout: 2000 });
      assert.equal(srv.combien('GET /api/moi/historique'), 1, 'pas relue au retour');
      assert.deepEqual(p.erreurs, []);
    } finally {
      await p.fermer();
    }
  });

  test('les gestes de page : la suite seule sur la première page, « ← Retour » seul sur la dernière ; « Plus anciennes › » ou « Suivant › » ; la rangée garde sa hauteur', async () => {
    const p = await versMoi(serveur());
    try {
      /** Les gestes de la page vue, et la hauteur de leur rangée. */
      const gestes = async () => ({
        mots: (await p.page.locator('section[data-ecran="moi"] [data-page]').allInnerTexts()).map(m),
        hauteur: Math.round((await p.page.locator('section[data-ecran="moi"] .hd:has([data-page])').boundingBox())?.height ?? 0),
      });
      // Le portrait de Marie, en deux pages à 375 × 667 : les curseurs suivent les tensions, pas le temps.
      const p1 = await gestes();
      assert.deepEqual(p1.mots, [m('Suivant ›')]);
      const droite = await p.page.locator('[data-page="suivante"]').boundingBox();
      assert.ok(droite && droite.x + droite.width > 375 - 30, 'à droite, même seule');
      await p.page.locator('[data-page="suivante"]').click();
      const p2 = await gestes();
      assert.deepEqual(p2.mots, [m('← Retour')]);
      assert.equal(p2.hauteur, p1.hauteur);
      // Le premier curseur de la page reçoit la main (une ligne qui n'est pas un bouton : tabindex -1).
      assert.equal(await p.page.evaluate('document.activeElement?.hasAttribute("data-ligne-de-page") && document.activeElement.getAttribute("tabindex")'), '-1');
      await p.page.locator('[data-page="precedente"]').click();
      assert.deepEqual((await gestes()).mots, [m('Suivant ›')]);
      // L'historique : la suite seule sur la première page ; « ← Retour » d'abord ensuite ; seul sur la dernière.
      await sousOnglet(p.page, 'Historique');
      const h1 = await gestes();
      assert.deepEqual(h1.mots, [m('Plus anciennes ›')]);
      let derniere = h1;
      while (await p.page.locator('[data-page="suivante"]').count() > 0) {
        await p.page.locator('[data-page="suivante"]').click();
        derniere = await gestes();
        assert.equal(derniere.mots[0], m('← Retour'));
        assert.equal(derniere.hauteur, h1.hauteur);
      }
      assert.deepEqual(derniere.mots, [m('← Retour')]);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('quitter l’onglet et revenir : Moi se rouvre sur le portrait ; l’historique se relit à sa prochaine ouverture', async () => {
    const srv = serveur();
    const p = await versMoi(srv);
    try {
      await sousOnglet(p.page, 'Historique');
      await p.page.getByRole('button', { name: 'Le Cercle', exact: true }).click();
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendreEcranCharge(p.page, 'moi');
      assert.equal(await courant(p.page), 'portrait');
      await sousOnglet(p.page, 'Historique');
      assert.equal(srv.combien('GET /api/moi/historique'), 2);
      assert.equal(await p.page.locator('[data-ligne-de-page]').first().getAttribute('data-texte'), 'T40', 'à la première page');
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi en entier : les échecs', () => {
  for (const [cas, reponse, avisAttendu] of [
    ['le réseau coupé', null, 'ne répond pas'],
    ['un serveur qui ne sert pas encore la route', 'introuvable', 'pas marché'],
  ] as const) {
    test(`l’historique, ${cas} : l’en-tête, les sous-onglets et un avis, sans attente sans fin ; Mes titres s’ouvre`, async () => {
      const p = await versMoi(serveur({ historique: () => reponse }));
      try {
        await p.page.locator('section[data-ecran="moi"] .subtabs button', { hasText: 'Historique' }).click();
        await p.page.locator('section[data-ecran="moi"] .avis-ligne', { hasText: /\S/ }).waitFor();
        contient(await texte(p.page), ['Moi', 'Réglages', 'Portrait', 'Titres', avisAttendu]);
        assert.equal(await p.page.locator('[data-ligne-de-page]').count(), 0);
        assert.equal(await p.page.locator('[aria-busy="true"]').count(), 0, 'pas d’attente sans fin');
        await sousOnglet(p.page, 'Titres');
        assert.ok((await p.page.locator('[data-ligne-de-page]').count()) > 0);
        assert.ok(!(await texte(p.page)).includes(m(avisAttendu)), 'l’avis de l’historique ne suit pas');
        assert.deepEqual(p.erreurs.filter((e) => !e.includes('ERR_CONNECTION_FAILED') && !e.includes('Failed to fetch')), []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('une session perdue sur l’historique : rien de l’ancien compte au suivant, qui s’ouvre sur le portrait', async () => {
    let etat: Etat = ETAT;
    let historique: () => Liste<Historique> = () => HISTORIQUE_DE_MARIE;
    let lacher: () => void = () => {};
    const p = await versMoi(serveur({ etat: () => etat, historique: () => historique() }));
    try {
      await sousOnglet(p.page, 'Historique');
      contient(await texte(p.page), ['Caméras intelligentes dans les gares']);
      etat = { ...ETAT, session: 'aucune', parcours: { etape: 'dehors' } };
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await attendreEcran(p.page, 'accueil');
      // Une autre personne se connecte sur le même iPhone : son historique tarde.
      const tenue = new Promise<void>((r) => { lacher = r; });
      historique = async () => { await tenue; return { lignes: [] }; };
      etat = ETAT;
      await p.page.evaluate(`window.dispatchEvent(new Event('online'))`);
      await p.page.waitForSelector('section.ecran[data-ecran="aujourdhui"], section.ecran[data-ecran="moi"]');
      if (await p.page.locator('section.ecran[data-ecran="moi"]').count() === 0) {
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
      }
      assert.equal(await courant(p.page), 'portrait');
      await p.page.locator('section[data-ecran="moi"] .subtabs button', { hasText: 'Historique' }).click();
      await p.page.locator('section[data-ecran="moi"] .subtabs [aria-current="page"]', { hasText: 'Historique' }).waitFor();
      const pendant = await texte(p.page);
      assert.ok(!pendant.includes(m('Caméras')), `rien de l’ancien compte : « ${pendant} »`);
      lacher();
      await p.page.waitForSelector('section[data-ecran="moi"]:not(:has([aria-busy="true"]))');
      assert.equal(await p.page.locator('[data-ligne-de-page]').count(), 0);
    } finally {
      lacher();
      await p.fermer();
    }
  });
});
