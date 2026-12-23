// L'interface face à un jeu coupé (D-102 ; CONTRAT.md, partie 13 ; src/serveur/coupure.ts). Le vrai serveur du jeu
// (creerServeur), sans base : la ligne de la coupure est une fausse base en mémoire, les routes de l'API une petite
// table qui sert l'état. Rien de la page n'a changé pour la coupure (règle 0) : ces tests vérifient que l'écran déjà là
// (« Elenchos ne répond pas pour l'instant », N18) est celui que voit un joueur quand le serveur répond 503 en texte nu.
// - l'application (la page embarquée, comme dans l'iPhone) : ouverte jeu coupé, l'écran entier « injoignable »,
//   puis le jeu rouvert, « Réessayer » mène à l'accueil ; coupé pendant la partie, le bandeau ;
// - la porte web (Chrome, sans application ; Chromium seulement, jamais dans la passe WebKit) : la page de /jouer/
//   reste servie, et elle montre le même écran.
// - la page /coupure elle-même (revue de code de la coupure, constats 4 et 6) : le jeton quitte l'adresse, reste pour
//   l'onglet, est effacé au refus ; un serveur muet donne « Ce lien ne marche pas » au bout de 15 secondes.
// Rejoué dans WebKit, sur macOS, par passe-webkit.ts (les tests de l'application et ceux de la page /coupure).

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, describe, test } from 'node:test';
import type pg from 'pg';
import { chromium, webkit, type Browser, type Page, type Route } from 'playwright-core';
import type { Etat } from '../../src/contrat.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { creerCoupure, empreinteDuLienDeCoupure, type Coupure } from '../../src/serveur/coupure.ts';
import { b64url, jetonAuHasard } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { tirerClesVapid } from '../../src/serveur/message-web.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerPorteWeb } from '../../src/serveur/porte-web.ts';
import type { TableDesRoutes } from '../../src/serveur/routeur.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';
import { attendreEcran, fermerLesNavigateurs, NAVIGATEUR_PAR_DEFAUT, ouvrirPage, verifierEcran } from './harnais.ts';

after(fermerLesNavigateurs);

const MIDI = instantParis('2026-12-23', 12, 0);
const etat = (e: Partial<Etat>): Etat => ({
  session: 'aucune', parcours: { etape: 'dehors' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, ...e,
});

type Monte = { adresse: string; coupure: Coupure; jeton: string; fin(): Promise<void> };

/** Le vrai serveur, sans base, jeu coupé ou ouvert au départ ; `porteWeb` : réglage VOIE_WEB=oui, à son adresse locale. */
async function monter(o: { coupe: boolean; etat: Etat; porteWeb?: boolean }): Promise<Monte> {
  // L'adresse d'abord : la porte web l'écrit dans ses pages, et n'accepte que les demandes de cette origine.
  const reserve = http.createServer();
  await new Promise<void>((r) => reserve.listen(0, '127.0.0.1', r));
  const port = (reserve.address() as AddressInfo).port;
  await new Promise<void>((r) => reserve.close(() => r()));
  const adresse = `http://localhost:${port}`;
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const vapid = tirerClesVapid();
  const config = lireConfig({
    ADRESSE_PUBLIQUE: adresse, DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile', PORT: String(port),
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.ppcrepin.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31',
    RESPONSABLE: 'Prénom Nom-K1', RESPONSABLE_PRENOM: 'Prénom-K1', RESPONSABLE_CONTACT: 'contact-k1@exemple.invalid',
    ...(o.porteWeb ? { VOIE_WEB: 'oui', VAPID_CLE_PUBLIQUE: vapid.publique, VAPID_CLE_PRIVEE: vapid.privee } : {}),
  });
  const jeton = jetonAuHasard();
  const ligne = { coupe_depuis: o.coupe ? new Date(MIDI.getTime() - 60_000) : null, empreinte_lien: empreinteDuLienDeCoupure(jeton) };
  const rendre = (rows: unknown[]) => ({ rows, rowCount: rows.length });
  // Les deux gestes passent par une transaction (coupure.ts) ; ici, chaque écriture s'applique aussitôt.
  const requete = async ({ text: texte, values: v = [] }: { text: string; values?: unknown[] }) => {
    if (texte.startsWith('SELECT')) return rendre([{ ...ligne }]);
    if (!texte.startsWith('UPDATE')) return rendre([]);
    const vise = texte.includes('$2') ? v[1] : v[0];
    if (vise !== ligne.empreinte_lien) return rendre([]);
    ligne.coupe_depuis = texte.includes('coalesce') ? (ligne.coupe_depuis ?? (v[0] as Date)) : null;
    return rendre([{ ...ligne }]);
  };
  const pool = { query: requete, connect: async () => ({ query: requete, release() {} }) } as unknown as Pick<pg.Pool, 'query' | 'connect'>;
  const journal = creerJournal(() => {});
  const horloge = horlogeReglable(MIDI);
  const coupure = creerCoupure({ pool, journal, horloge });
  await coupure.lire();
  // L'état seulement ; toute autre route : `introuvable`, comme une route pas encore construite (pages.test.ts).
  const table = { 'GET /api/etat': { lire: () => ({}), traiter: async () => ({ donnees: o.etat }) } } as unknown as TableDesRoutes;
  const pages = await creerPages({ config, lienAppStore: null, ...(o.porteWeb ? { porteWeb: true } : {}) });
  const s = creerServeur({
    // Une session lue : aucune (la fausse table de l'état ne la regarde pas).
    config, pools: { comptes: { query: async () => rendre([]) } as unknown as pg.Pool }, horloge, vitesse: 1, journal, table, pages, coupure,
    recu: async () => {}, retourGoogle: async () => 'elenchos://connexion',
    ...(o.porteWeb ? { porteWeb: creerPorteWeb({ config }) } : {}),
  });
  await new Promise<void>((r) => s.listen(port, '127.0.0.1', r));
  return { adresse, coupure, jeton, fin: () => new Promise<void>((r) => { coupure.arreter(); s.close(() => r()); s.closeAllConnections(); }) };
}

const BANDEAU = 'Elenchos ne répond pas pour l’instant. Réessaie dans quelques minutes.';

describe('l’application face à un jeu coupé : l’écran « Elenchos ne répond pas pour l’instant », rien de plus', () => {
  test('ouverte jeu coupé : l’écran entier ; le jeu rouvert, « Réessayer » mène à l’accueil', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrirPage({ taille: 'iphoneSE', api: { serveur: m.adresse } });
    try {
      await attendreEcran(o.page, 'injoignable');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.ok((await o.page.locator('section.ecran').innerText()).includes('Elenchos ne répond pas pour l’instant'));
      assert.deepEqual(o.demandes, ['GET /api/etat']);
      assert.equal((await m.coupure.traiter({ jeton: m.jeton, action: 'rouvrir' })).statut, 200);
      await o.page.getByRole('button', { name: 'Réessayer' }).click();
      await attendreEcran(o.page, 'accueil');
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('coupé pendant la partie : le bandeau, au-dessus, sans cacher le geste principal', async () => {
    const m = await monter({ coupe: false, etat: etat({ session: 'compte', parcours: { etape: 'jeu' } }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: { serveur: m.adresse } });
    try {
      await attendreEcran(o.page, 'aujourdhui');
      assert.equal((await m.coupure.traiter({ jeton: m.jeton, action: 'couper' })).statut, 200);
      // Le retour du réseau fait relire l'état (N18) : le serveur coupé répond 503.
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await o.page.waitForSelector('.bandeau-reseau');
      assert.equal(await o.page.locator('.bandeau-reseau').innerText(), BANDEAU);
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual(o.refusees, []);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });
});

// La porte web tourne dans Chromium (Chrome pour Android) : elle n'a pas sa place dans la passe WebKit.
if (NAVIGATEUR_PAR_DEFAUT === 'chromium') {
  describe('la porte web face à un jeu coupé (Chromium)', () => {
    test('la page de /jouer/ reste servie, et montre le même écran ; le jeu rouvert, « Réessayer » mène à l’accueil', async () => {
      const m = await monter({ coupe: true, etat: etat({ voies: { apple: false, google: true, email: false } }), porteWeb: true });
      const o = await ouvrirPage({ porte: 'web', taille: 'pixel7', api: { serveur: m.adresse } });
      try {
        await attendreEcran(o.page, 'injoignable');
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.ok((await o.page.locator('section.ecran').innerText()).includes('Elenchos ne répond pas pour l’instant'));
        assert.equal((await m.coupure.traiter({ jeton: m.jeton, action: 'rouvrir' })).statut, 200);
        await o.page.getByRole('button', { name: 'Réessayer' }).click();
        await attendreEcran(o.page, 'accueil');
        assert.deepEqual(o.refusees, []);
      } finally {
        await o.fermer();
        await m.fin();
      }
    });
  });
}

// --- La page /coupure dans un navigateur (revue de code de la coupure, constats 4 et 6) -------------------------------
// Rejouée dans WebKit par passe-webkit.ts, comme le reste de ce fichier : c'est Safari que le porteur ouvrira.

describe('la page /coupure, dans le navigateur', () => {
  let navigateur: Browser | null = null;
  const ouvrir = async () => {
    navigateur ??= await (NAVIGATEUR_PAR_DEFAUT === 'webkit' ? webkit.launch() : chromium.launch());
    const contexte = await navigateur.newContext();
    const page = await contexte.newPage();
    const erreurs: string[] = [];
    page.on('pageerror', (e) => erreurs.push(String(e)));
    return { page, erreurs, fermer: () => contexte.close() };
  };
  after(async () => { await navigateur?.close(); });
  const visible = (page: Page, id: string) => page.locator(`#${id}`).isVisible();
  // Sans « dom » dans le typage du serveur : ce qui tourne dans la page s'écrit en texte.
  const range = (page: Page) => page.evaluate("sessionStorage.getItem('elenchos-coupure')") as Promise<string | null>;
  const toucherDeNouveau = (page: Page, fragment: string) => page.evaluate(`location.hash = ${JSON.stringify(fragment)}`);

  test('le lien : le jeton quitte l’adresse, reste pour l’onglet ; couper, recharger ; un lien refusé efface le jeton', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#ouvert').waitFor();
      assert.equal(o.page.url(), `${m.adresse}/coupure`, 'le jeton a quitté la barre d’adresse');
      assert.equal(await range(o.page), m.jeton);
      await o.page.getByRole('button', { name: 'Couper le jeu maintenant' }).click();
      await o.page.locator('#coupe').waitFor();
      assert.match(await o.page.locator('#depuis').innerText(), /^Le jeu est coupé depuis 12\u00a0h\u00a000\.$/);
      assert.equal(m.coupure.estCoupe(), true);
      // Rechargée (Safari recharge un onglet laissé de côté) : l'état revient sans redemander le lien.
      await o.page.reload();
      await o.page.locator('#coupe').waitFor();
      assert.equal(await visible(o.page, 'refuse'), false);
      // Le lien touché de nouveau dans le même onglet, mais faux (un lien retiré) : refusé, et le jeton n'est plus gardé.
      await toucherDeNouveau(o.page, jetonAuHasard());
      await o.page.locator('#refuse').waitFor();
      assert.equal(o.page.url(), `${m.adresse}/coupure`);
      assert.equal(await range(o.page), null, 'le jeton refusé est effacé');
      await o.page.reload();
      await o.page.locator('#refuse').waitFor();
      // Un fragment mal formé n'est jamais rangé.
      await o.page.goto(`${m.adresse}/coupure#pas-un-jeton`);
      await o.page.locator('#refuse').waitFor();
      assert.equal(await range(o.page), null);
      // Le bon lien, touché de nouveau dans le même onglet : l'état revient.
      await toucherDeNouveau(o.page, m.jeton);
      await o.page.locator('#coupe').waitFor();
      assert.equal(await range(o.page), m.jeton);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('le lien touché de nouveau pendant une demande : la réponse de l’ancienne n’efface pas le nouveau jeton et ne change pas l’écran (seconde revue, constat G)', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      // Un lien faux (un lien retiré), touché d'abord : sa demande est retenue en chemin.
      const faux = jetonAuHasard();
      let retenue: Route | null = null;
      await o.page.route('**/coupure', (route) => {
        if (route.request().method() === 'POST' && (route.request().postData() ?? '').includes(faux)) {
          retenue = route;
          return undefined;
        }
        return route.continue();
      });
      await o.page.goto(`${m.adresse}/coupure#${faux}`);
      await o.page.waitForFunction("document.getElementById('couper').disabled");
      assert.equal(await range(o.page), faux);
      // Le bon lien, touché pendant ce temps : l'état revient.
      await toucherDeNouveau(o.page, m.jeton);
      await o.page.locator('#ouvert').waitFor();
      assert.equal(await range(o.page), m.jeton);
      // La demande de l'ancien lien arrive enfin : 403.
      assert.ok(retenue !== null);
      const refus = o.page.waitForResponse((r) => (r.request().postData() ?? '').includes(faux));
      await (retenue as Route).continue();
      assert.equal((await refus).status(), 403);
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(await visible(o.page, 'ouvert'), true, 'l’écran reste celui du nouveau lien');
      assert.equal(await visible(o.page, 'refuse'), false);
      assert.equal(await range(o.page), m.jeton, 'le nouveau jeton reste gardé');
      assert.equal(await o.page.evaluate("document.getElementById('couper').disabled"), false, 'les boutons restent rendus');
      // Et il coupe.
      await o.page.getByRole('button', { name: 'Couper le jeu maintenant' }).click();
      await o.page.locator('#coupe').waitFor();
      assert.equal(m.coupure.estCoupe(), true);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('un serveur qui ne répond pas : rien pendant 15 secondes, puis « Ce lien ne marche pas »', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.clock.install();
      // L'échange de la coupure ne répond jamais.
      await o.page.route('**/coupure', (route) => (route.request().method() === 'POST' ? undefined : route.continue()));
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.waitForFunction("document.getElementById('couper').disabled");
      await o.page.clock.runFor(14_000);
      for (const id of ['ouvert', 'coupe', 'refuse']) assert.equal(await visible(o.page, id), false, id);
      await o.page.clock.runFor(1_000);
      await o.page.locator('#refuse').waitFor({ timeout: 5_000 });
      assert.equal(await range(o.page), m.jeton, 'le jeton reste : une nouvelle tentative le reprend');
    } finally {
      await o.fermer();
      await m.fin();
    }
  });
});
