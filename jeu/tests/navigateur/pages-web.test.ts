// Les pages web du serveur dans Chromium (travail 2-10 ; src/serveur/pages.ts ; pages/ ; CONTRAT.md, 2.14), servies
// par le vrai serveur (sans base : une page n'en lit rien), aux tailles iPhone 15 et iPhone SE, en clair et en sombre :
// - les vérifications de chaque écran du harnais (rien ne déborde, zones de toucher de 44 px, chaque lien a un nom,
//   aucun « % ») ; les polices du serveur chargées ; le fond de La Tablée ;
// - le relevé du réseau : rien ne part ailleurs que vers notre serveur (P-09) ;
// - la page d'invitation : sur un iPhone ou un iPad (qui joue en mode iPhone, D-077 point 2), même quand l'iPad se dit
//   « Macintosh », les trois gestes ; sur un Android ou un ordinateur, Mac compris, N2 ; et la seule demande qu'elle fait,
//   `POST /api/compteur { sorte }`, sans le jeton du lien, qui n'est envoyé nulle part ;
// - sans le réglage LIEN_APP_STORE (avant la sortie sur l'App Store), le geste 1 dit qu'Elenchos arrive bientôt sur
//   l'App Store, sans bouton, et la page publique aussi ; aucune ne nomme TestFlight (D-098 ; mots d'UX du 23 décembre
//   2026, docs/etape-6/rapports/invitation-avant-sortie-ux.md).
// Exige Chromium (PLAYWRIGHT_BROWSERS_PATH) ; ces tests ne sont jamais sautés.

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { chromium, devices, type Browser } from 'playwright-core';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';
import { verifierEcran } from './harnais.ts';

const JETON = 'J'.repeat(20) + 'trace' + 'K'.repeat(18);

describe('les pages web dans Chromium (2-10)', () => {
  let navigateur: Browser;
  let adresse = '';
  let adresseSansLien = '';
  let fermer: () => Promise<void> = async () => {};

  before(async () => {
    const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
    const config = lireConfig({
      ADRESSE_PUBLIQUE: 'http://127.0.0.1', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
      SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
      APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.ppcrepin.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
      APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
      FIN_DU_TEST: '2027-03-31', RESPONSABLE: 'Prénom Nom-N9', RESPONSABLE_PRENOM: 'Prénom-N9', RESPONSABLE_CONTACT: 'contact-n9@exemple.invalid',
    });
    // Deux serveurs : avec LIEN_APP_STORE (après la sortie), et sans (avant la sortie, le cas du 23 décembre 2026).
    const demarrer = async (lienAppStore: { adresse: string; id: string } | null) => {
      const pages = await creerPages({ config, lienAppStore });
      const s = creerServeur({
        config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(new Date('2027-02-10T11:00:00Z')),
        vitesse: 1, journal: creerJournal(() => {}), table: {}, recu: async () => {}, pages,
      });
      await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
      return { adresse: `http://127.0.0.1:${(s.address() as AddressInfo).port}`, fermer: () => new Promise<void>((r) => { s.close(() => r()); s.closeAllConnections(); }) };
    };
    const avec = await demarrer({ adresse: 'https://apps.apple.com/app/id1234567890', id: '1234567890' });
    const sans = await demarrer(null);
    adresse = avec.adresse;
    adresseSansLien = sans.adresse;
    fermer = async () => { await avec.fermer(); await sans.fermer(); };
    navigateur = await chromium.launch({ args: ['--font-render-hinting=none'] });
  });
  after(async () => {
    await navigateur?.close();
    await fermer();
  });

  /** Ouvre une page du serveur sur un appareil ; relève tout ce qui part, et les demandes à `POST /api/compteur`. */
  async function ouvrir(chemin: string, appareil: keyof typeof devices, sombre = false, pointsDeToucher?: number, base = adresse) {
    const d = { ...devices[appareil] } as Record<string, unknown>;
    delete d.defaultBrowserType;
    const contexte = await navigateur.newContext({ ...d, locale: 'fr-FR', colorScheme: sombre ? 'dark' : 'light', serviceWorkers: 'block' });
    // Un iPad récent se dit « Macintosh » dans Safari ; seul son écran tactile le distingue d'un Mac.
    if (pointsDeToucher !== undefined) {
      await contexte.addInitScript(`Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => ${pointsDeToucher} });`);
    }
    const refusees: string[] = [];
    const demandes: string[] = [];
    const compteurs: unknown[] = [];
    const erreurs: string[] = [];
    await contexte.route('**/*', async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      demandes.push(req.url());
      if (u.origin !== base) {
        refusees.push(`${req.method()} ${u.origin}`);
        return route.abort('blockedbyclient');
      }
      if (u.pathname === '/api/compteur') {
        compteurs.push({ methode: req.method(), corps: JSON.parse(req.postData() ?? 'null'), cookie: req.headers().cookie ?? null });
        return route.fulfill({ status: 200, headers: { 'content-type': 'application/json' }, body: '{"ok":true}' });
      }
      return route.continue();
    });
    const page = await contexte.newPage();
    page.on('pageerror', (e) => erreurs.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
    await page.goto(base + chemin, { waitUntil: 'load' });
    await page.evaluate('document.fonts.ready.then(() => undefined)');
    return { page, refusees, demandes, compteurs, erreurs, fin: () => contexte.close() };
  }

  for (const appareil of ['iPhone 15', 'iPhone SE'] as const) {
    for (const sombre of [false, true]) {
      for (const chemin of ['/', '/confidentialite', `/invitation#lien=${JETON}`]) {
        test(`${chemin.split('#')[0]}, ${appareil}, ${sombre ? 'sombre' : 'clair'} : rien ne déborde, 44 px, nos polices, rien d’ailleurs`, async () => {
          const o = await ouvrir(chemin, appareil, sombre);
          try {
            assert.deepEqual(await verifierEcran(o.page), []);
            assert.equal(await o.page.evaluate(`document.fonts.check('700 16px "Alegreya"') && document.fonts.check('400 16px "Alegreya Sans"')`), true);
            assert.equal(await o.page.evaluate('getComputedStyle(document.body).backgroundColor'), sombre ? 'rgb(28, 22, 18)' : 'rgb(242, 238, 232)');
            assert.deepEqual(o.refusees, []);
            assert.deepEqual(o.erreurs, []);
            assert.ok(!o.demandes.some((x) => x.includes('trace')), 'le jeton ne part jamais');
          } finally {
            await o.fin();
          }
        });
      }
    }
  }

  for (const [nom, appareil, points] of [
    ['un iPhone', 'iPhone 15', undefined],
    ['un iPad', 'iPad Pro 11', undefined],
    ['un iPad qui se dit « Macintosh »', 'Desktop Safari', 5],
  ] as const) {
  test(`la page d’invitation sur ${nom} : les trois gestes, la visite comptée « iphone_sans_application », sans le jeton`, async () => {
    const o = await ouvrir(`/invitation#lien=${JETON}`, appareil, false, points);
    try {
      assert.deepEqual(await verifierEcran(o.page), []);
      // `readyState` à « complete » : l'événement `load` est passé. Pas `waitForFunction` sur une chaîne : la page interdit
      // `eval` (`script-src 'self'`), que Playwright demande à chaque essai d'une chaîne (intégration 1).
      await o.page.waitForLoadState('load');
      for (let i = 0; i < 50 && o.compteurs.length === 0; i++) await o.page.waitForTimeout(20);
      assert.equal(await o.page.locator('#sur-iphone').isVisible(), true);
      assert.equal(await o.page.locator('#ailleurs').isVisible(), false);
      assert.equal(await o.page.locator('#sur-iphone ol > li').count(), 3);
      assert.deepEqual(await o.page.evaluate("[...document.querySelectorAll('#sur-iphone a.btn1')].map((a) => a.getAttribute('href'))"),
        ['https://apps.apple.com/app/id1234567890']); // D-075 : la page d'Elenchos dans l'App Store, plus de TestFlight
      assert.deepEqual(o.compteurs, [{ methode: 'POST', corps: { sorte: 'iphone_sans_application' }, cookie: null }]);
      assert.equal(await o.page.evaluate('document.cookie'), '');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fin();
    }
  });
  }

  // Le Mac (Safari, sans écran tactile) est un ordinateur : N2. `ipad` ne compte plus que l'application ouverte sur un Mac.
  for (const [appareil, sorte, points] of [['Pixel 7', 'android', undefined], ['Desktop Chrome', 'ordinateur', undefined], ['Desktop Safari', 'ordinateur', 0]] as const) {
    test(`la page d’invitation sur ${appareil}${points === 0 ? ' (un Mac)' : ''} : N2, la visite comptée « ${sorte} »`, async () => {
      const o = await ouvrir(`/invitation#lien=${JETON}`, appareil, false, points);
      try {
        for (let i = 0; i < 50 && o.compteurs.length === 0; i++) await o.page.waitForTimeout(20);
        assert.equal(await o.page.locator('#sur-iphone').isVisible(), false);
        assert.equal(await o.page.locator('#ailleurs').isVisible(), true);
        // L'iPad joue en mode iPhone (D-077, point 2) : N2 le nomme.
        assert.match(await o.page.locator('#ailleurs h1').innerText(), /^Elenchos se joue seulement sur iPhone ou iPad\.$/);
        assert.ok((await o.page.locator('#ailleurs').innerText()).replace(/\s+/g, ' ').includes('Tu en as un ? Ouvre ce lien dessus.'));
        assert.equal(await o.page.locator('#ailleurs a, #ailleurs button').count(), 0, 'aucun bouton, aucune promesse');
        assert.deepEqual(o.compteurs, [{ methode: 'POST', corps: { sorte }, cookie: null }]);
        assert.deepEqual(o.refusees, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fin();
      }
    });
  }

  for (const appareil of ['iPhone 15', 'iPhone SE'] as const) {
    for (const sombre of [false, true]) {
      test(`sans LIEN_APP_STORE, ${appareil}, ${sombre ? 'sombre' : 'clair'} : le geste 1 dit « arrive bientôt », sans bouton ni TestFlight ; rien ne déborde`, async () => {
        const o = await ouvrir(`/invitation#lien=${JETON}`, appareil, sombre, undefined, adresseSansLien);
        try {
          assert.deepEqual(await verifierEcran(o.page), []);
          const gestes = (await o.page.locator('#sur-iphone ol > li').allInnerTexts()).map((x) => x.replace(/\s+/g, ' '));
          assert.equal(gestes.length, 3);
          assert.equal(gestes[0], 'Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Ce lien vaut 7 jours : s’il ne marche plus une fois Elenchos installé, demandes-en un nouveau à qui te l’a envoyé.');
          assert.ok(!(await o.page.locator('body').innerText()).toLowerCase().includes('testflight'), 'aucun mot ne nomme TestFlight (D-098)');
          assert.equal(await o.page.locator('#sur-iphone a').count(), 0, 'aucun lien : rien à installer encore');
          assert.equal(await o.page.locator('meta[name="apple-itunes-app"]').count(), 0);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fin();
        }
      });
    }
  }

  test('sans LIEN_APP_STORE, la page publique dit « arrive bientôt », comme la page d’invitation, sans TestFlight ; rien ne déborde sur iPhone SE', async () => {
    const o = await ouvrir('/', 'iPhone SE', false, undefined, adresseSansLien);
    try {
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = (await o.page.locator('body').innerText()).replace(/\s+/g, ' ');
      assert.ok(tout.includes('Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé.'), tout);
      // Ce visiteur n'a pas de lien : rien sur les 7 jours ; et ni TestFlight ni « s'installe depuis l'App Store », faux.
      assert.ok(!tout.includes('7 jours') && !tout.toLowerCase().includes('testflight') && !tout.includes('s’installe depuis l’App Store'), tout);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fin();
    }
  });

  test('les pages sans script ne demandent rien au serveur que leurs fichiers', async () => {
    for (const chemin of ['/', '/confidentialite']) {
      const o = await ouvrir(chemin, 'iPhone 15');
      try {
        await o.page.waitForTimeout(100);
        assert.deepEqual(o.compteurs, []);
        for (const d of o.demandes) assert.match(new URL(d).pathname, /^(\/|\/confidentialite|\/pages\/pages\.css|\/polices\/[a-z0-9-]+\.woff2)$/, d);
      } finally {
        await o.fin();
      }
    }
  });
});
