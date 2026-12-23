// « Moi en entier » (lot 6 du jeu entier, docs/etape-6/plan-jeu-entier-avant-sortie.md ; public/ecrans/moi.js) : les
// sous-onglets Portrait, Titres, Historique (maquettes 4.1, 5.2, 5.3), contre un répondeur, sans serveur :
// - aucune page ne défile (D-112) : Moi, Mes titres et l'historique tiennent dans la hauteur visible aux trois tailles
//   de l'écran entier (375 × 667, 393 × 852, 360 × 780), avec la taille de texte par défaut ; une liste qui ne tient
//   pas se montre par pages, chaque ligne une fois, dans l'ordre servi, et les gestes de page se voient ;
// - les tempéraments en tête du portrait (4.1 ; R9) : un seul avec sa ligne, plusieurs en liste, aucun sans boîte ;
//   « Encore flous » avant le premier flou quand des nets le précèdent ;
// - Mes titres (5.2) : « Tempérament : Le Pont (Famille) », une ligne par semaine, une par cercle dans la semaine, sans
//   total (R7) ;
// - l'historique (5.3) : « Jeudi 3 avril · {titre} », « Favorable · révélé vendredi à 18h », la phrase du jour, la
//   mention d'un texte corrigé (règle 20) sous elle ; une ligne ouvre la fiche (5.4), dont « Retour » ramène à la même
//   page, la main sur la ligne touchée ;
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
import { HISTORIQUE_DE_MARIE, MOI_DE_MARIE, MOI_DE_THOMAS, TEMPERAMENTS_PLUSIEURS, TITRES_DE_MARIE } from './moi-donnees.ts';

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
    const suivante = page.locator('section[data-ecran="moi"] [data-page="suivante"]:not([aria-disabled])');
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
      assert.equal(m(await boite.innerText()), m('Ton tempérament : Le Pont (Famille). Souvent au centre quand le cercle est divisé.'));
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

  test('plusieurs tempéraments : leur liste, L’Original et Le Pont avec leur cercle ; aucun : pas de boîte, pas d’« Encore flous »', async () => {
    const plusieurs = serveur({ moi: () => ({ ...MOI_DE_MARIE, temperaments: TEMPERAMENTS_PLUSIEURS }) });
    const p = await versMoi(plusieurs, QUINZE);
    try {
      // La phrase au pluriel est à écrire par UX : d'ici là, la boîte le dit, sans ligne de description.
      assert.equal(m(await p.page.locator('section[data-ecran="moi"] .box').innerText()), 'a_ecrire');
    } finally {
      await p.fermer();
    }
    // Avec une phrase essayée à sa place (remplacée dans le fichier servi), la liste se lit, dans l'ordre servi.
    const essai = await ouvrirPage({ taille: QUINZE.taille, ecran: QUINZE.ecran, pont: { jeton: COMPTE, accord: 'granted' }, api: plusieurs.repondre,
      remplacer: [{ fichier: 'textes/moi.js', de: "plusieurs: 'A_ECRIRE',", par: "plusieurs: 'Tes tempéraments : {temperaments}.'," }] });
    try {
      await attendreEcran(essai.page, 'aujourdhui');
      await essai.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendreEcranCharge(essai.page, 'moi');
      assert.equal(m(await essai.page.locator('section[data-ecran="moi"] .box').innerText()),
        m("Tes tempéraments : L'Original (Amis) · Le Pont (Famille) · Le Mesuré."));
    } finally {
      await essai.fermer();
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

  test('aucun titre : la ligne d’attente (à écrire par UX), sans liste ni geste de page', async () => {
    const p = await versMoi(serveur({ titres: () => ({ temperaments: [], semaines: [] }) }));
    try {
      await sousOnglet(p.page, 'Titres');
      assert.equal(await p.page.locator('[data-ligne-de-page]').count(), 0);
      assert.equal(await p.page.locator('[data-page]').count(), 0);
      assert.ok(!(await texte(p.page)).includes('tempérament'));
    } finally {
      await p.fermer();
    }
  });
});

describe('Moi en entier : l’historique (5.3) et la fiche (5.4)', () => {
  test('une ligne par réponse : le jour et le titre, la position et la révélation, la phrase du jour ; la mention sous le texte corrigé seul', async () => {
    const p = await versMoi(serveur(), QUINZE);
    try {
      await sousOnglet(p.page, 'Historique');
      const ligne = (id: string) => p.page.locator(`[data-texte="${id}"]`);
      assert.equal(m(await ligne('T40').innerText()), m('Vendredi 4 avril · Permis de conduire dès 17 ans Aujourd’hui, tu as fait passer la précaution avant l’innovation. Défavorable'),
        'pas encore révélé : la position seule');
      assert.equal(m(await ligne('T39').innerText()), m('Jeudi 3 avril · Caméras intelligentes dans les gares Aujourd’hui, tu as fait passer la sécurité avant la liberté. Favorable · révélé vendredi à 18h'));
      // La phrase du jour sous les deux colonnes ; la colonne de la réponse reste à droite.
      const place = await ligne('T39').evaluate((e) => {
        const [gauche, phrase, droite] = [...e.children].map((x) => x.getBoundingClientRect());
        return {
          phraseSous: (phrase?.top ?? 0) >= Math.max(gauche?.bottom ?? 0, droite?.bottom ?? 0) - 1,
          reponseADroite: (droite?.left ?? 0) > (gauche?.right ?? 0),
        };
      });
      assert.deepEqual(place, { phraseSous: true, reponseADroite: true });
      // La mention sous la phrase du texte sorti des portraits, et sous lui seul (les mots sont à écrire par UX).
      const corrige = await ligne('T37').locator('div.small').allInnerTexts();
      assert.deepEqual(corrige.map(m).slice(1), ['a_ecrire']);
      for (const id of ['T40', 'T39', 'T38', 'T36']) assert.equal(await ligne(id).locator('div.small').count(), 1, id);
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
      // Page 2 : le geste « page suivante » la tourne, et celui de la page d'avant s'ouvre.
      await p.page.locator('[data-page="suivante"]').click();
      // La main reste sur le geste touché (VoiceOver lit la page suivante à partir de là) ; la page d'avant s'allume.
      assert.equal(await p.page.evaluate('document.activeElement?.getAttribute("data-page")'), 'suivante');
      const premiere = p.page.locator('[data-ligne-de-page]').first();
      const id = await premiere.getAttribute('data-texte');
      assert.ok(id !== null && id !== 'T40', `page 2 : ${id}`);
      assert.equal(await p.page.locator('[data-page="precedente"]:not([aria-disabled])').count(), 1);
      await premiere.click();
      await attendreEcranCharge(p.page, 'fiche');
      assert.deepEqual(srv.corpsDe('POST /api/fiche'), [{ texte: id }]);
      await p.page.getByRole('button', { name: /Retour/ }).click();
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
