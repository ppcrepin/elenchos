// L'interface face à un jeu coupé (D-102 ; CONTRAT.md, partie 13 ; src/serveur/coupure.ts). Le vrai serveur du jeu
// (creerServeur), sans base : la ligne de la coupure est une fausse base en mémoire, les routes de l'API une petite
// table qui sert l'état. Rien de la page n'a changé pour la coupure (règle 0) : ces tests vérifient que l'écran déjà là
// (« Elenchos ne répond pas. Réessaie dans un moment. », N18) est celui que voit un joueur quand le serveur répond 503 en
// texte nu.
// - l'application (la page embarquée, comme dans l'iPhone) : ouverte jeu coupé, l'écran entier « injoignable »,
//   puis le jeu rouvert, « Réessayer » mène à l'accueil ; coupé pendant la partie, le bandeau ;
// - la porte web (Chrome, sans application ; Chromium seulement, jamais dans la passe WebKit) : la page de /jouer/
//   reste servie, et elle montre le même écran.
// - la page /coupure elle-même (revue de code de la coupure, constats 4 et 6 ; les mots d'UX, coupure-mots-ux.md,
//   réponses 1 et 2) : le jeton quitte l'adresse, reste pour l'onglet, est effacé au refus ; « Un instant… » à
//   l'ouverture et dans le bouton touché ; un serveur muet donne « Ce lien n'a pas marché. » et quoi faire au bout de
//   15 secondes ; « Rouvrir le jeu » demande une confirmation, dans la page, et « Non » ne demande rien au serveur ; à
//   la taille d'un iPhone (375 × 667, 320 × 568), rien ne déborde, les boutons font 44 px au moins, et après « Couper »,
//   un second toucher à l'endroit du bouton ne rouvre jamais le jeu ; deux touchers sur le lien « Rouvrir le jeu », ou
//   deux touchers larges juste sous lui (Chromium seulement), n'atteignent jamais « Oui » ; un geste dépassé est relu
//   sans dépasser un geste plus récent, et la relecture donne le focus à la phrase de l'état ; rendue par le cache du
//   navigateur, la page relit l'état (Chromium seulement).
// Rejoué dans WebKit, sur macOS, par passe-webkit.ts (les tests de l'application et ceux de la page /coupure).
// Un test ajouté ou retiré : mettre à jour `FICHIERS` dans `passe-webkit.ts`.

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, describe, test } from 'node:test';
import type pg from 'pg';
import { chromium, devices, webkit, type Browser, type Page, type Route } from 'playwright-core';
import type { Etat } from '../../src/contrat.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { creerCoupure, empreinteDuLienDeCoupure, MOTS_COUPURE, type Coupure } from '../../src/serveur/coupure.ts';
import { b64url, jetonAuHasard } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { tirerClesVapid } from '../../src/serveur/message-web.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { typographier } from '../../src/serveur/phrases.ts';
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

// La phrase du serveur muet, celle du lot A (textes/commun.js, `injoignable` ; D-118 point 10 a ; intégration 3 :
// l'ancienne phrase, sur deux lignes, ne reste nulle part, D-119 point 5 e).
const BANDEAU = 'Elenchos ne répond pas. Réessaie dans un moment.';

describe('l’application face à un jeu coupé : l’écran « Elenchos ne répond pas », rien de plus', () => {
  test('ouverte jeu coupé : l’écran entier ; le jeu rouvert, « Réessayer » mène à l’accueil', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrirPage({ taille: 'iphoneSE', api: { serveur: m.adresse } });
    try {
      await attendreEcran(o.page, 'injoignable');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.ok((await o.page.locator('section.ecran').innerText()).includes(BANDEAU));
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
        assert.ok((await o.page.locator('section.ecran').innerText()).includes(BANDEAU));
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
// Jamais de `waitForFunction` sur une chaîne : Playwright la relit par `eval` à chaque essai, et la page l'interdit
// (`script-src 'self'`) ; le test échouait dès que la condition n'était pas vraie au premier essai (intégration 1). Un
// sélecteur (`locator(…).waitFor()`) n'en a pas besoin ; une fonction n'est lue qu'une fois, au premier essai, que la page laisse passer.

describe('la page /coupure, dans le navigateur', () => {
  let navigateur: Browser | null = null;
  /** Une page, et ce qu'elle demande à `POST /coupure` (les actions, dans l'ordre) ; `iphone` : un iPhone SE, à cette
   *  taille d'écran (toucher, rendu mobile). */
  const ouvrir = async (iphone?: { width: number; height: number }) => {
    navigateur ??= await (NAVIGATEUR_PAR_DEFAUT === 'webkit' ? webkit.launch() : chromium.launch());
    const appareil = iphone ? { ...devices['iPhone SE'], viewport: iphone, screen: iphone } as Record<string, unknown> : {};
    delete appareil.defaultBrowserType;
    const contexte = await navigateur.newContext({ ...appareil, locale: 'fr-FR', timezoneId: 'Europe/Paris' });
    const page = await contexte.newPage();
    const erreurs: string[] = [];
    const actions: string[] = [];
    const fenetres: string[] = [];
    page.on('pageerror', (e) => erreurs.push(String(e)));
    page.on('request', (r) => {
      if (r.method() === 'POST' && new URL(r.url()).pathname === '/coupure') actions.push(String((JSON.parse(r.postData() ?? '{}') as { action?: unknown }).action));
    });
    // Aucune fenêtre du système (`confirm`, `alert`) : la confirmation est dans la page.
    page.on('dialog', (d) => { fenetres.push(d.type()); void d.dismiss(); });
    return { page, erreurs, actions, fenetres, fermer: () => contexte.close() };
  };
  after(async () => { await navigateur?.close(); });
  const visible = (page: Page, id: string) => page.locator(`#${id}`).isVisible();
  const texte = (page: Page, id: string) => page.locator(`#${id}`).innerText();
  const focus = (page: Page) => page.evaluate('document.activeElement && document.activeElement.id') as Promise<string | null>;
  const mot = (m: string) => typographier(m);
  /** Retient les demandes `POST /coupure` d'une action, jusqu'à `lacher()`. */
  const retenir = async (page: Page, action: string) => {
    const retenues: Route[] = [];
    await page.route('**/coupure', (route) => {
      if (route.request().method() === 'POST' && (route.request().postData() ?? '').includes(`"action":"${action}"`)) {
        retenues.push(route);
        return undefined;
      }
      return route.continue();
    });
    return {
      /** Attend qu'une demande soit retenue. */
      arrivee: async () => {
        const limite = Date.now() + 5_000;
        while (retenues.length === 0) {
          if (Date.now() > limite) throw new Error(`aucune demande « ${action} »`);
          await new Promise((r) => setTimeout(r, 10));
        }
      },
      lacher: async () => { for (const r of retenues.splice(0)) await r.continue(); await page.unroute('**/coupure'); },
      /** Les demandes retenues échouent (réseau coupé). */
      echouer: async () => { for (const r of retenues.splice(0)) await r.abort('failed'); await page.unroute('**/coupure'); },
      nombre: () => retenues.length,
    };
  };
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
      await o.page.locator('#couper[disabled]').waitFor({ state: 'attached' });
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

  test('le même lien touché de nouveau pendant « couper » : seule la dernière demande change l’écran ; le geste dépassé, qu’il aboutisse ou échoue, fait relire l’état ; un lien mal formé touché entre-temps garde l’erreur (cinquième revue, constat 3)', async () => {
    for (const suite of ['aboutit', 'echoue', 'malForme'] as const) {
      const m = await monter({ coupe: false, etat: etat({}) });
      const o = await ouvrir();
      try {
        await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
        await o.page.locator('#ouvert').waitFor();
        // Ce que l'écran montre, pris à chaque changement : une erreur, même un instant, se verrait.
        await o.page.evaluate(`window.vus = []; new MutationObserver(() => {
          for (const id of ['attente', 'ouvert', 'coupe', 'refuse']) if (!document.getElementById(id).hidden && window.vus.at(-1) !== id) window.vus.push(id);
        }).observe(document.getElementById('etats'), { attributes: true, subtree: true, attributeFilter: ['hidden'] })`);
        // « Couper », retenu en chemin, puis le même lien touché de nouveau : la relecture passe devant.
        const geste = await retenir(o.page, 'couper');
        await o.page.getByRole('button', { name: mot(MOTS_COUPURE.couper) }).click();
        await geste.arrivee();
        if (suite === 'malForme') {
          // Un lien abîmé, touché pendant « couper » : l'erreur, sans demande ; la réponse de « couper » ne la change pas.
          await toucherDeNouveau(o.page, 'pas-un-jeton');
          await o.page.locator('#refuse').waitFor();
          await geste.lacher();
          await new Promise((r) => setTimeout(r, 400));
          assert.equal(await visible(o.page, 'refuse'), true, 'l’erreur reste');
          assert.deepEqual(o.actions, ['lire', 'couper'], 'aucune relecture avec un autre lien');
          assert.equal(await texte(o.page, 'couper'), mot(MOTS_COUPURE.couper), 'les boutons sont rendus');
          assert.deepEqual(await o.page.evaluate('window.vus') as string[], ['refuse']);
          continue;
        }
        await toucherDeNouveau(o.page, m.jeton);
        await o.page.locator('#ouvert').waitFor();
        assert.equal(m.coupure.estCoupe(), false, suite);
        // Le geste dépassé finit : sa réponse ne change rien, puis une relecture montre le vrai état.
        if (suite === 'aboutit') await geste.lacher();
        else await geste.echouer();
        const attendu = suite === 'aboutit' ? 'coupe' : 'ouvert';
        const limite = Date.now() + 5_000;
        while (o.actions.length < 4 && Date.now() < limite) await new Promise((r) => setTimeout(r, 20));
        await o.page.locator('body:has(#couper:not([disabled])):has(#rouvrir:not([disabled]))').waitFor({ state: 'attached' });
        assert.equal(await visible(o.page, attendu), true, suite);
        // La relecture, à la place du geste : la phrase de l'état prend le focus (sixième revue, constat 3).
        assert.equal(await focus(o.page), suite === 'aboutit' ? 'depuis' : 'phrase-ouvert', suite);
        assert.equal(m.coupure.estCoupe(), suite === 'aboutit', suite);
        assert.deepEqual(o.actions, ['lire', 'couper', 'lire', 'lire'], `${suite} : une relecture, une fois`);
        const vus = await o.page.evaluate('window.vus') as string[];
        assert.ok(!vus.includes('refuse'), `${suite} : jamais « Ce lien n’a pas marché. » : ${vus.join(', ')}`);
        assert.deepEqual(vus, suite === 'aboutit' ? ['attente', 'ouvert', 'coupe'] : ['attente', 'ouvert'], suite);
        assert.equal(await range(o.page), m.jeton, suite);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
        await m.fin();
      }
    }
  });

  test('« couper » touché deux fois autour d’une relecture : la relecture d’un geste dépassé attend le geste plus récent, qui montre sa réponse ; elle échoue, l’écran la garde (sixième revue, constat 2, cas A)', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#ouvert').waitFor();
      await o.page.evaluate(`window.vus = []; new MutationObserver(() => {
        for (const id of ['attente', 'ouvert', 'coupe', 'refuse']) if (!document.getElementById(id).hidden && window.vus.at(-1) !== id) window.vus.push(id);
      }).observe(document.getElementById('etats'), { attributes: true, subtree: true, attributeFilter: ['hidden'] })`);
      // Désormais, chaque demande est retenue en chemin, puis lâchée ou coupée à la main, dans l'ordre du cas A.
      const demandes: Route[] = [];
      await o.page.route('**/coupure', (route) => (route.request().method() === 'POST' ? void demandes.push(route) : route.continue()));
      const attendre = async (n: number) => {
        const limite = Date.now() + 5_000;
        while (demandes.length < n) {
          if (Date.now() > limite) throw new Error(`${demandes.length} demandes au lieu de ${n}`);
          await new Promise((r) => setTimeout(r, 15));
        }
      };
      const bouton = (id: string) => o.page.evaluate(`[document.getElementById('${id}').disabled, document.getElementById('${id}').textContent]`) as Promise<[boolean, string]>;
      // 1. « Couper » part, et traîne.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.couper) }).click();
      await attendre(1);
      // 2. Le même lien, touché de nouveau : la relecture dit « ouvert », et rend les boutons.
      await toucherDeNouveau(o.page, m.jeton);
      await attendre(2);
      await demandes[1]!.continue();
      await o.page.locator('#couper:not([disabled])').waitFor({ state: 'attached' });
      // 3. « Couper », une seconde fois.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.couper) }).click();
      await attendre(3);
      // 4. Le premier « couper » échoue : pas de relecture tant que le second est en route ; il garde « Un instant… ».
      await demandes[0]!.abort('failed');
      await new Promise((r) => setTimeout(r, 300));
      assert.equal(demandes.length, 3, 'aucune relecture ne dépasse le second « couper »');
      assert.deepEqual(await bouton('couper'), [true, mot(MOTS_COUPURE.attente)]);
      // 5. Le second « couper » réussit : sa réponse s'affiche, puis l'état est relu, une fois.
      await demandes[2]!.continue();
      await o.page.locator('#coupe').waitFor();
      assert.equal(m.coupure.estCoupe(), true);
      await attendre(4);
      // 6. Cette relecture échoue : l'écran garde la réponse du serveur, et rend les boutons.
      await demandes[3]!.abort('failed');
      await o.page.locator('#rouvrir:not([disabled])').waitFor({ state: 'attached' });
      await new Promise((r) => setTimeout(r, 200));
      assert.equal(await visible(o.page, 'coupe'), true, 'le jeu est coupé, et la page le dit');
      const vus = await o.page.evaluate('window.vus') as string[];
      assert.deepEqual(vus, ['attente', 'ouvert', 'coupe'], `jamais « Ce lien n’a pas marché. » : ${vus.join(', ')}`);
      assert.deepEqual(o.actions, ['lire', 'couper', 'lire', 'couper', 'lire']);
      assert.equal(demandes.length, 4);
      assert.equal(await range(o.page), m.jeton, 'un échec du réseau ne retire pas le lien');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('« Oui » dépassé par le lien touché de nouveau, la question rouverte : la relecture montre le jeu ouvert, et sa phrase prend le focus (sixième revue, constat 3, cas B)', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#coupe').waitFor();
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
      await new Promise((r) => setTimeout(r, 600));
      // « Oui », retenu en chemin ; le même lien, touché de nouveau : la relecture dit « coupé ».
      const geste = await retenir(o.page, 'rouvrir');
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrirOui) }).click();
      await geste.arrivee();
      await toucherDeNouveau(o.page, m.jeton);
      await o.page.locator('#coupe').waitFor();
      await o.page.locator('#rouvrir:not([disabled])').waitFor({ state: 'attached' });
      // La question, rouverte : elle a le focus.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
      assert.equal(await focus(o.page), 'question');
      // « Oui » aboutit : sa réponse ne compte pas ; la relecture montre le jeu ouvert, et sa phrase prend le focus.
      await geste.lacher();
      await o.page.locator('#ouvert').waitFor();
      await o.page.locator('#couper:not([disabled])').waitFor({ state: 'attached' });
      assert.equal(m.coupure.estCoupe(), false);
      assert.equal(await focus(o.page), 'phrase-ouvert', 'le focus ne se perd pas avec la question');
      assert.deepEqual(o.actions, ['lire', 'rouvrir', 'lire', 'lire']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  // Le retour par le cache du navigateur (sixième revue, constat 4). Playwright l'éteint (`--disable-back-forward-cache`),
  // et la coquille sans tête de Chromium aussi : ce test prend le Chromium entier, sans ce réglage. Les réponses du
  // serveur disent `no-store`, et Chromium ne garde pas une telle page : le test retire l'en-tête, pour faire comme
  // Safari, qui garderait la page (non vérifié). Chromium seulement : jamais dans la passe WebKit.
  if (NAVIGATEUR_PAR_DEFAUT === 'chromium') {
    test('rendue par le cache du navigateur (le bouton retour), la page relit l’état, comme à l’ouverture : plus de question ouverte, ni d’état ancien (sixième revue, constat 4 ; Chromium)', async () => {
      const m = await monter({ coupe: true, etat: etat({}) });
      const nav = await chromium.launch({ channel: 'chromium', ignoreDefaultArgs: ['--disable-back-forward-cache'] });
      try {
        const page = await (await nav.newContext({ locale: 'fr-FR', timezoneId: 'Europe/Paris' })).newPage();
        const erreurs: string[] = [];
        const actions: string[] = [];
        page.on('pageerror', (e) => erreurs.push(String(e)));
        page.on('request', (r) => {
          if (r.method() === 'POST' && new URL(r.url()).pathname === '/coupure') actions.push(String((JSON.parse(r.postData() ?? '{}') as { action?: unknown }).action));
        });
        await page.route('**/coupure', async (route) => {
          const r = await route.fetch();
          const entetes = { ...r.headers() };
          delete entetes['cache-control'];
          await route.fulfill({ response: r, headers: entetes });
        });
        await page.goto(`${m.adresse}/coupure#${m.jeton}`);
        await page.locator('#coupe').waitFor();
        // La question ouverte, puis le jeu rouvert ailleurs ; une marque, que seule la page gardée par le cache aura.
        await page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
        await page.evaluate("window.marque = 'gardée'; window.retours = []; addEventListener('pageshow', (e) => window.retours.push(e.persisted))");
        await m.coupure.traiter({ jeton: m.jeton, action: 'rouvrir' });
        assert.equal(m.coupure.estCoupe(), false);
        await page.goto('data:text/html,<p>ailleurs</p>');
        // Une page rendue par le cache ne refait pas « load » : on attend seulement le retour.
        await page.goBack({ waitUntil: 'commit' });
        await page.waitForFunction(() => (globalThis as { retours?: unknown }).retours !== undefined, undefined, { timeout: 5_000 }).catch(() => undefined);
        assert.equal(await page.evaluate('window.marque'), 'gardée', 'la page a été rendue par le cache, pas rechargée');
        assert.deepEqual(await page.evaluate('window.retours'), [true]);
        await page.locator('#ouvert').waitFor({ timeout: 5_000 });
        assert.equal(await page.locator('#confirmation').isVisible(), false, 'plus de question ouverte');
        assert.deepEqual(actions, ['lire', 'lire'], 'l’état est relu une fois, au retour');
        assert.equal(m.coupure.estCoupe(), false);
        assert.deepEqual(erreurs, []);
      } finally {
        await nav.close();
        await m.fin();
      }
    });
  }

  test('un serveur qui ne répond pas : « Un instant… » pendant 15 secondes, puis « Ce lien n’a pas marché. » et quoi faire', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.clock.install();
      // L'échange de la coupure ne répond jamais.
      await o.page.route('**/coupure', (route) => (route.request().method() === 'POST' ? undefined : route.continue()));
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#couper[disabled]').waitFor({ state: 'attached' });
      await o.page.clock.runFor(14_000);
      for (const id of ['ouvert', 'coupe', 'refuse']) assert.equal(await visible(o.page, id), false, id);
      assert.equal(await texte(o.page, 'attente'), mot(MOTS_COUPURE.attente));
      await o.page.clock.runFor(1_000);
      await o.page.locator('#refuse').waitFor({ timeout: 5_000 });
      assert.equal(await visible(o.page, 'attente'), false);
      // L'erreur, sur trois lignes : l'essai a échoué ; quoi faire ; le geste de secours.
      assert.deepEqual(await o.page.locator('#refuse p').allInnerTexts(),
        [MOTS_COUPURE.refuse, MOTS_COUPURE.refuseReessayer, MOTS_COUPURE.refuseSecours].map(mot));
      assert.equal(await range(o.page), m.jeton, 'le jeton reste : une nouvelle tentative le reprend');
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('« Un instant… » : à l’ouverture, puis à la place du texte du bouton touché ; le bouton retrouve son texte', async () => {
    const m = await monter({ coupe: false, etat: etat({}) });
    const o = await ouvrir();
    try {
      const lecture = await retenir(o.page, 'lire');
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await lecture.arrivee();
      // À l'ouverture : « Un instant… » sous le titre, et rien d'autre.
      assert.equal(await texte(o.page, 'attente'), mot(MOTS_COUPURE.attente));
      for (const id of ['ouvert', 'coupe', 'refuse']) assert.equal(await visible(o.page, id), false, id);
      await lecture.lacher();
      await o.page.locator('#ouvert').waitFor();
      assert.equal(await visible(o.page, 'attente'), false);
      // Après un toucher : le bouton touché dit « Un instant… », à sa place, éteint.
      const geste = await retenir(o.page, 'couper');
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.couper) }).click();
      await geste.arrivee();
      assert.equal(await texte(o.page, 'couper'), mot(MOTS_COUPURE.attente));
      assert.equal(await visible(o.page, 'ouvert'), true, 'l’état reste affiché pendant l’attente');
      await geste.lacher();
      await o.page.locator('#coupe').waitFor();
      assert.equal(m.coupure.estCoupe(), true);
      // Chaque bouton a retrouvé son texte, et s'allume de nouveau.
      for (const [id, attendu] of [['couper', MOTS_COUPURE.couper], ['rouvrir', MOTS_COUPURE.rouvrir], ['oui', MOTS_COUPURE.rouvrirOui], ['non', MOTS_COUPURE.rouvrirNon]] as const) {
        assert.equal(await o.page.locator(`#${id}`).textContent(), mot(attendu), id);
        assert.equal(await o.page.evaluate(`document.getElementById('${id}').disabled`), false, id);
      }
      // Le lien touché de nouveau dans le même onglet : « Un instant… » revient, le temps de relire.
      const relecture = await retenir(o.page, 'lire');
      await toucherDeNouveau(o.page, m.jeton);
      await o.page.locator('#attente').waitFor();
      assert.equal(await visible(o.page, 'coupe'), false);
      await relecture.lacher();
      await o.page.locator('#coupe').waitFor();
      assert.deepEqual(o.actions, ['lire', 'couper', 'lire']);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('« Rouvrir le jeu » : la question prend la place du lien, dans la page ; « Non » ne demande rien ; « Oui » rouvre', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#coupe').waitFor();
      // La condition se lit avant le geste : au-dessus du lien.
      const ordre = await o.page.evaluate("[...document.querySelectorAll('#coupe > p, #coupe > button')].map((e) => e.id || e.textContent)") as string[];
      assert.deepEqual(ordre, ['depuis', mot(MOTS_COUPURE.coupeSuite), 'rouvrir']);
      // Les états sont annoncés à VoiceOver.
      assert.equal(await o.page.evaluate("document.getElementById('etats').getAttribute('aria-live')"), 'polite');
      for (const id of ['attente', 'ouvert', 'coupe', 'refuse']) {
        assert.equal(await o.page.evaluate(`document.getElementById('${id}').parentElement.id`), 'etats', id);
      }
      // « Rouvrir le jeu » : rien n'est demandé ; la question, « Oui », « Non », à la place du lien.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
      await o.page.locator('#confirmation').waitFor();
      assert.equal(await visible(o.page, 'rouvrir'), false, 'la question prend la place du lien');
      assert.equal(await texte(o.page, 'question'), mot(MOTS_COUPURE.rouvrirQuestion));
      assert.equal(await focus(o.page), 'question', 'VoiceOver lit la question');
      assert.deepEqual(o.actions, ['lire']);
      // « Non, le laisser coupé » : retour à l'état coupé, sans rien demander au serveur.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrirNon) }).click();
      assert.equal(await visible(o.page, 'confirmation'), false);
      assert.equal(await visible(o.page, 'rouvrir'), true);
      assert.equal(await focus(o.page), 'rouvrir');
      await new Promise((r) => setTimeout(r, 300));
      assert.deepEqual(o.actions, ['lire'], '« Non » ne demande rien au serveur');
      assert.equal(m.coupure.estCoupe(), true);
      // « Oui, rouvrir le jeu » : « Un instant… » à sa place, puis le jeu est ouvert. « Oui » ne répond qu'une
      // demi-seconde après l'apparition de la question (cinquième revue, constat 1).
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
      const geste = await retenir(o.page, 'rouvrir');
      await new Promise((r) => setTimeout(r, 600));
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrirOui) }).click();
      await geste.arrivee();
      assert.equal(await texte(o.page, 'oui'), mot(MOTS_COUPURE.attente));
      assert.equal(await o.page.evaluate("document.getElementById('non').disabled"), true, 'pas de « Non » pendant la demande');
      await geste.lacher();
      await o.page.locator('#ouvert').waitFor();
      assert.equal(m.coupure.estCoupe(), false);
      assert.deepEqual(o.actions, ['lire', 'rouvrir']);
      // Le bouton touché a disparu avec son bloc : la phrase du nouvel état prend le focus (cinquième revue, constat 4).
      assert.equal(await focus(o.page), 'phrase-ouvert');
      // Coupé de nouveau : l'état coupé revient avec le lien, sans la question.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.couper) }).click();
      await o.page.locator('#coupe').waitFor();
      assert.equal(await focus(o.page), 'depuis');
      assert.equal(await visible(o.page, 'rouvrir'), true);
      assert.equal(await visible(o.page, 'confirmation'), false);
      // Un geste qui échoue : l'erreur prend le focus.
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrir) }).click();
      const echec = await retenir(o.page, 'rouvrir');
      await new Promise((r) => setTimeout(r, 600));
      await o.page.getByRole('button', { name: mot(MOTS_COUPURE.rouvrirOui) }).click();
      await echec.arrivee();
      await echec.echouer();
      await o.page.locator('#refuse').waitFor();
      assert.equal(await focus(o.page), 'phrase-refuse');
      assert.deepEqual(o.fenetres, [], 'aucune fenêtre du système');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('« Oui » ne répond pas pendant une demi-seconde après l’apparition de la question ; ensuite, si (cinquième revue, constat 1)', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrir();
    try {
      await o.page.clock.install();
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#coupe').waitFor();
      // Le lien, puis « Oui », dans le même instant : « Oui » ne fait rien.
      await o.page.evaluate("document.getElementById('rouvrir').click(); document.getElementById('oui').click()");
      await o.page.clock.runFor(400);
      await o.page.evaluate("document.getElementById('oui').click()");
      await new Promise((r) => setTimeout(r, 300));
      assert.deepEqual(o.actions, ['lire'], 'aucun « rouvrir » avant la demi-seconde');
      assert.equal(await visible(o.page, 'confirmation'), true, 'la question reste');
      assert.equal(await texte(o.page, 'oui'), mot(MOTS_COUPURE.rouvrirOui), '« Oui » ne change pas d’aspect');
      assert.equal(await o.page.evaluate("document.getElementById('oui').disabled"), false);
      // Une demi-seconde passée : « Oui » rouvre.
      await o.page.clock.runFor(150);
      await o.page.evaluate("document.getElementById('oui').click()");
      await o.page.locator('#ouvert').waitFor();
      assert.deepEqual(o.actions, ['lire', 'rouvrir']);
      assert.equal(m.coupure.estCoupe(), false);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  test('à 320 px, la police grasse est chargée dès l’ouverture : « Oui » ne bouge pas quand la question apparaît (cinquième revue, constat 2)', async () => {
    const m = await monter({ coupe: true, etat: etat({}) });
    const o = await ouvrir({ width: 320, height: 568 });
    try {
      // La police grasse retenue 400 ms, comme sur un réseau lent.
      const grasse: string[] = [];
      await o.page.route('**/polices/alegreya-sans-700.woff2', async (route) => {
        grasse.push('demandee');
        await new Promise((r) => setTimeout(r, 400));
        await route.continue();
      });
      const arrivee = o.page.waitForResponse((r) => r.url().endsWith('/polices/alegreya-sans-700.woff2'), { timeout: 5_000 });
      await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
      await o.page.locator('#coupe').waitFor();
      // Jeu coupé, rien de gras n'est à l'écran : la police vient quand même, avant la question.
      assert.equal((await arrivee).status(), 200);
      assert.deepEqual(grasse, ['demandee']);
      await new Promise((r) => setTimeout(r, 100));
      // La question, et la place de « Oui » dans le même instant, puis une fois tout chargé.
      const tout = await o.page.evaluate("document.getElementById('rouvrir').click(); document.getElementById('oui').getBoundingClientRect().top") as number;
      await o.page.evaluate('document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))');
      await new Promise((r) => setTimeout(r, 300));
      const ensuite = await o.page.evaluate("document.getElementById('oui').getBoundingClientRect().top") as number;
      assert.equal(ensuite, tout, `« Oui » : ${tout} px, puis ${ensuite} px`);
      assert.deepEqual(grasse, ['demandee'], 'une seule demande de la police');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
      await m.fin();
    }
  });

  // Ce qui déborde de l'écran, et les boutons de moins de 44 px, dans l'état affiché. En texte : le typage du serveur
  // n'a pas « dom ».
  const MESURER = `(() => {
    const w = document.documentElement.clientWidth;
    const hors = [];
    if (document.documentElement.scrollWidth > w) hors.push('page : ' + document.documentElement.scrollWidth + ' > ' + w);
    for (const e of document.querySelectorAll('main, main *')) {
      const r = e.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      const nom = e.id || e.tagName + ' « ' + (e.textContent || '').slice(0, 30) + ' »';
      if (r.left < -0.5 || r.right > w + 0.5) hors.push(nom + ' : ' + r.left + '…' + r.right);
      if (e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1) hors.push(nom + ' : texte coupé');
    }
    const petits = [];
    for (const b of document.querySelectorAll('button')) {
      const r = b.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.width < 44 || r.height < 44) petits.push(b.id + ' : ' + r.width + ' × ' + r.height);
    }
    return { hors, petits };
  })()`;
  /** Le bouton entier est à l'écran, sans défiler. */
  const aLEcran = (page: Page, id: string) => page.evaluate(`(() => {
    const r = document.getElementById('${id}').getBoundingClientRect();
    return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= document.documentElement.clientWidth;
  })()`) as Promise<boolean>;

  for (const ecran of [{ width: 375, height: 667 }, { width: 320, height: 568 }]) {
    test(`à la taille d’un iPhone, ${ecran.width} × ${ecran.height} : rien ne déborde, les boutons font 44 px au moins ; après « Couper », un second toucher à l’endroit du bouton ne rouvre jamais le jeu`, async () => {
      const m = await monter({ coupe: false, etat: etat({}) });
      const o = await ouvrir(ecran);
      const verifier = async (etatAffiche: string) => {
        const { hors, petits } = await o.page.evaluate(MESURER) as { hors: string[]; petits: string[] };
        assert.deepEqual(hors, [], `${etatAffiche} : rien ne déborde`);
        assert.deepEqual(petits, [], `${etatAffiche} : 44 px au moins`);
      };
      try {
        // « Un instant… », à l'ouverture.
        const lecture = await retenir(o.page, 'lire');
        await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
        await lecture.arrivee();
        await verifier('attente');
        await lecture.lacher();
        // Le jeu ouvert : le bouton est à l'écran sans défiler.
        await o.page.locator('#ouvert').waitFor();
        await verifier('ouvert');
        assert.equal(await aLEcran(o.page, 'couper'), true, 'le bouton se voit sans défiler');
        const boite = await o.page.locator('#couper').boundingBox();
        assert.ok(boite !== null);
        const centre = { x: boite.x + boite.width / 2, y: boite.y + boite.height / 2 };
        // Couper, et un second toucher nerveux au même endroit pendant la réponse : le bouton est éteint.
        const geste = await retenir(o.page, 'couper');
        await o.page.touchscreen.tap(centre.x, centre.y);
        await geste.arrivee();
        await verifier('« Un instant… » dans le bouton');
        await o.page.touchscreen.tap(centre.x, centre.y);
        assert.equal(geste.nombre(), 1, 'un seul « couper »');
        await geste.lacher();
        await o.page.locator('#coupe').waitFor();
        await verifier('coupé');
        // Puis des touchers partout où était le bouton, tout de suite, puis une demi-seconde après : rien ne rouvre.
        const points: { x: number; y: number }[] = [];
        for (const fx of [0.05, 0.25, 0.5, 0.75, 0.95]) {
          for (const fy of [0.1, 0.5, 0.9]) points.push({ x: boite.x + boite.width * fx, y: boite.y + boite.height * fy });
        }
        for (const tour of [1, 2]) {
          for (const p of points) await o.page.touchscreen.tap(p.x, p.y);
          if (tour === 1) await new Promise((r) => setTimeout(r, 500));
        }
        await new Promise((r) => setTimeout(r, 300));
        assert.equal(await visible(o.page, 'coupe'), true);
        assert.equal(await visible(o.page, 'confirmation'), false, 'à l’endroit du bouton, il n’y a que du texte');
        assert.equal(m.coupure.estCoupe(), true, 'le jeu reste coupé');
        assert.deepEqual(o.actions, ['lire', 'couper'], 'ni « rouvrir », ni un second « couper »');
        // La question : elle aussi tient dans l'écran, et « Oui » se voit sans défiler.
        await o.page.locator('#rouvrir').tap();
        await o.page.locator('#confirmation').waitFor();
        await verifier('la question');
        assert.equal(await aLEcran(o.page, 'oui'), true, '« Oui » se voit sans défiler');
        await o.page.locator('#non').tap();
        // L'erreur, sur trois lignes.
        await toucherDeNouveau(o.page, jetonAuHasard());
        await o.page.locator('#refuse').waitFor();
        await verifier('l’erreur');
        assert.deepEqual(o.actions, ['lire', 'couper', 'lire']);
        assert.deepEqual(o.fenetres, []);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
        await m.fin();
      }
    });

    test(`à la taille d’un iPhone, ${ecran.width} × ${ecran.height} : deux touchers sur chaque point du lien « Rouvrir le jeu », tout de suite ou à une demi-seconde d’écart, n’atteignent jamais « Oui » (cinquième revue, constat 1)`, async () => {
      const m = await monter({ coupe: true, etat: etat({}) });
      const o = await ouvrir(ecran);
      try {
        await o.page.clock.install();
        await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
        await o.page.locator('#coupe').waitFor();
        const lien = await o.page.locator('#rouvrir').boundingBox();
        assert.ok(lien !== null);
        // Chaque point du lien, de 2 px en 2 px en hauteur, à gauche, au milieu, à droite.
        const points: { x: number; y: number }[] = [];
        for (let y = lien.y + 1; y < lien.y + lien.height; y += 2) {
          for (const fx of [0.1, 0.5, 0.9]) points.push({ x: lien.x + lien.width * fx, y });
        }
        assert.equal(points.length, 66);
        for (const ecart of ['tout de suite', 'une demi-seconde après']) {
          for (const p of points) {
            await o.page.touchscreen.tap(p.x, p.y);
            if (ecart !== 'tout de suite') await o.page.clock.runFor(600);
            await o.page.touchscreen.tap(p.x, p.y);
            await new Promise((r) => setTimeout(r, 60));
            assert.deepEqual(o.actions, ['lire'], `${ecart}, en (${Math.round(p.x)}, ${Math.round(p.y)}) : aucun « rouvrir »`);
            // La question ouverte par le premier toucher se referme, sans rien demander.
            await o.page.evaluate("document.getElementById('confirmation').hidden || document.getElementById('non').click()");
          }
        }
        assert.equal(m.coupure.estCoupe(), true, 'le jeu reste coupé');
        // Pourquoi : la question couvre la place du lien, et « Oui » commence 40 px plus bas.
        await o.page.locator('#rouvrir').tap();
        const q = await o.page.locator('#question').boundingBox();
        const b = await o.page.locator('#oui').boundingBox();
        assert.ok(q !== null && b !== null);
        assert.ok(q.y <= lien.y + 0.5 && q.y + q.height >= lien.y + lien.height - 0.5, `la question couvre le lien : ${JSON.stringify({ lien, q })}`);
        assert.ok(b.y - (lien.y + lien.height) >= 39.5, `« Oui » à ${b.y - (lien.y + lien.height)} px sous le lien`);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
        await m.fin();
      }
    });

    // Un toucher large (un doigt, pas une pointe) : le navigateur l'ajuste vers le bouton le plus proche. Le rayon du
    // toucher passe par le protocole de Chromium : ce test n'a pas sa place dans la passe WebKit.
    if (NAVIGATEUR_PAR_DEFAUT === 'chromium') {
      test(`à la taille d’un iPhone, ${ecran.width} × ${ecran.height} : deux touchers larges (rayon de 20 px), à 600 ms d’écart, dans la bande sous le lien « Rouvrir le jeu », n’atteignent jamais « Oui » (sixième revue, constat 1 ; Chromium)`, async () => {
        const m = await monter({ coupe: true, etat: etat({}) });
        const o = await ouvrir(ecran);
        try {
          await o.page.clock.install();
          await o.page.goto(`${m.adresse}/coupure#${m.jeton}`);
          await o.page.locator('#coupe').waitFor();
          await o.page.evaluate('document.fonts.ready.then(() => true)');
          const lien = await o.page.locator('#rouvrir').boundingBox();
          assert.ok(lien !== null);
          await o.page.evaluate("document.getElementById('rouvrir').click()");
          const oui = await o.page.locator('#oui').boundingBox();
          assert.ok(oui !== null);
          await o.page.evaluate("document.getElementById('non').click()");
          const cdp = await o.page.context().newCDPSession(o.page);
          const toucher = async (x: number, y: number) => {
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, radiusX: 20, radiusY: 20 }] });
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          };
          // La bande : du bas du lien jusqu'au haut de « Oui », un peu au-delà de chaque côté ; à gauche du lien, en
          // son milieu, et à sa droite.
          const bas = lien.y + lien.height;
          let points = 0;
          let questions = 0;
          const colonnes: number[] = [8, lien.x + lien.width / 2, lien.x + lien.width + 8, lien.x + lien.width + 23];
          for (let y = Math.floor(bas - 10); y <= Math.ceil(oui.y + 8); y += 1) {
            for (const x of colonnes) {
              points += 1;
              await toucher(x, y);
              await o.page.clock.runFor(600);
              await toucher(x, y);
              await new Promise((r) => setTimeout(r, 20));
              assert.deepEqual(o.actions, ['lire'], `en (${Math.round(x)}, ${y}) : aucun « rouvrir »`);
              if (await o.page.evaluate("!document.getElementById('confirmation').hidden && (document.getElementById('non').click(), true)")) questions += 1;
            }
          }
          // Le toucher large ouvre bien la question depuis le dessous du lien : la bande est la bonne.
          assert.ok(questions > 0 && points > 150, `${questions} questions ouvertes sur ${points} points`);
          assert.equal(m.coupure.estCoupe(), true);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
          await m.fin();
        }
      });
    }
  }
});
