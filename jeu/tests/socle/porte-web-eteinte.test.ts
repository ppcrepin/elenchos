// La règle 0 de la porte web, contre le serveur d'avant (D-094, point 2 ; docs/etape-6/android-construction.md,
// parties 0 et 3.1). Réglage VOIE_WEB absent, le serveur répond comme avant la porte web : les mêmes routes, la même
// page d'invitation, les mêmes en-têtes de sécurité.
//
// Les tests de la règle 0 de porte-web.test.ts comparent le serveur éteint à lui-même et à une adresse inconnue. Ceux-ci
// le comparent à ce qu'il était avant la porte web, écrit en clair : le nombre de routes servies, les mots de l'iPhone
// sur la page d'invitation, et chaque en-tête de chaque sorte de réponse. Ces valeurs ont été relevées sur le code d'avant
// la fusion (ce64baf, 23 décembre 2026), et ce fichier passe tel quel sur ce code-là : il n'utilise que des modules qui
// existaient déjà, et la porte web seulement si elle existe (`porte-web.ts`, importé s'il est là).
//
// Le serveur est monté comme principal.ts le monte (les pages avec la porte web seulement réglage allumé), puis une
// seconde fois avec la porte web montée quand même, réglage éteint : elle ne doit pas être servie. Un changement voulu
// d'une de ces valeurs se fait ici aussi, en le disant ; un changement que la porte web ferait sans le vouloir fait
// échouer ce test.

import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import { creerVerificateurApple } from '../../src/serveur/apple.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal, ROUTES } from '../../src/serveur/journal.ts';
import { creerPages, lireLesMots, pageInvitation } from '../../src/serveur/pages.ts';
import { creerRoutes } from '../../src/serveur/routes.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';
import { fauxServiceDeCles } from './aides-apple.ts';
import { baseDeTest, MARDI_MIDI, type BaseDeTest } from './aides.ts';
import { ADRESSE_PUBLIQUE, CLE_APPLE, envDeTest } from './aides-serveur.ts';

/** Ce qui n'existe que porte web allumée (CONTRAT.md, partie 12) : réglage éteint, une adresse inconnue. */
const ROUTES_DE_LA_PORTE_WEB = ['POST /api/abonnement/web', 'GET /jouer/', 'GET /jouer/connexion', 'GET /preparer-message'];
/** Avant la porte web, le journal connaissait 62 routes, sans « (autre) » ni « GET (fichier) » (relevé sur ce64baf). */
const ROUTES_SERVIES_AVANT = 62;

// Les en-têtes d'avant, écrits en clair (relevés sur ce64baf). Les en-têtes de transport (date, longueur, connexion)
// ne sont pas comparés.
const CSP_ECHANGES = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";
const CSP_PAGE = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'none'; script-src 'none'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'";
const CSP_INVITATION = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'none'; script-src 'self'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'";
const COMMUNS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex, nofollow', vary: 'Origin' };
const JSON_ = 'application/json; charset=utf-8';
const HTML = 'text/html; charset=utf-8';
const APP = 'capacitor://localhost';
const HSTS = { 'strict-transport-security': 'max-age=31536000' };

type Rep = { statut: number; entetes: Record<string, string>; texte: string };
type Options = { origine?: string | null; corps?: string; type?: string; entetes?: Record<string, string> };
type Serveur = { demande: (m: string, ch: string, o?: Options) => Promise<Rep>; journal: string[]; fin: () => Promise<void> };
const TRANSPORT = new Set(['date', 'content-length', 'connection', 'keep-alive', 'transfer-encoding']);

/** Le serveur, monté comme principal.ts le monte. `porteMontee` : la porte web montée quand même (si elle existe). */
async function monter(base: BaseDeTest, complements: Record<string, string | undefined>, porteMontee: boolean): Promise<Serveur> {
  const enLigne = complements.CONTAINER !== undefined;
  const config = lireConfig(envDeTest(complements));
  const lignes: string[] = [];
  const journal = creerJournal((t) => lignes.push(t));
  const horloge = horlogeReglable(new Date(MARDI_MIDI));
  const cles = fauxServiceDeCles(() => [CLE_APPLE]);
  const verificateur = config.apple ? creerVerificateurApple({ audience: config.apple.idApplication, horloge, fetch: cles.fetch }) : null;
  const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi'), menage: base.module('menage') };
  const { table, recu, retourGoogle } = creerRoutes({ pools, config, verificateur, journal, horlogeReglable: horloge });
  const allumee = (config as { voieWeb?: boolean }).voieWeb === true;
  const pages = await creerPages({ config, lienAppStore: null, ...(allumee ? { porteWeb: true } : {}) });
  // La porte web n'existe pas dans le code d'avant : importée seulement si elle est là.
  const module = porteMontee ? await import('../../src/serveur/porte-web.ts').catch(() => null) : null;
  const porteWeb = module ? module.creerPorteWeb({ config }) : undefined;
  const serveur = creerServeur({ config, pools, horloge, vitesse: 1, journal, table, recu, retourGoogle, pages, ...(porteWeb ? { porteWeb } : {}) });
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r));
  const port = (serveur.address() as AddressInfo).port;
  const demande = (methode: string, chemin: string, o: Options = {}): Promise<Rep> => new Promise((resoudre, rejeter) => {
    // En ligne, derrière le routeur de Scalingo : https, et l'adresse du client.
    const entetes: Record<string, string> = { ...(enLigne ? { 'x-forwarded-proto': 'https', 'x-forwarded-for': '203.0.113.7' } : {}), ...o.entetes };
    const origine = o.origine === undefined ? APP : o.origine;
    if (origine !== null) entetes.origin = origine;
    if (o.corps !== undefined) entetes['content-type'] = o.type ?? 'application/json';
    const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
      const morceaux: Buffer[] = [];
      res.on('data', (m: Buffer) => morceaux.push(m));
      res.on('end', () => resoudre({
        statut: res.statusCode ?? 0,
        entetes: Object.fromEntries(Object.entries(res.headers).filter(([k]) => !TRANSPORT.has(k)).map(([k, v]) => [k, String(v)])),
        texte: Buffer.concat(morceaux).toString('utf8'),
      }));
    });
    req.on('error', rejeter);
    if (o.corps !== undefined) req.write(o.corps);
    req.end();
  });
  return { demande, journal: lignes, fin: () => new Promise<void>((r) => { serveur.close(() => r()); serveur.closeAllConnections(); }) };
}

/** La route que le journal a écrite pour la dernière demande. */
const derniereRoute = (s: Serveur): string | undefined => {
  for (let i = s.journal.length - 1; i >= 0; i--) {
    const l = JSON.parse(s.journal[i] as string) as { route?: string };
    if (l.route !== undefined) return l.route;
  }
  return undefined;
};

describe('la règle 0 de la porte web, contre le serveur d’avant (VOIE_WEB absent)', () => {
  let base: BaseDeTest;
  const serveurs: [string, Serveur][] = [];

  before(async () => {
    base = await baseDeTest('roles');
    serveurs.push(['comme principal.ts', await monter(base, {}, false)]);
    serveurs.push(['porte web montée quand même', await monter(base, {}, true)]);
  });
  after(async () => {
    for (const [, s] of serveurs) await s.fin();
    await base?.fin();
  });

  test('les mêmes routes : chacune des 62 d’avant est servie sous son nom ; celles de la porte web sont des adresses inconnues', async () => {
    const routes = ROUTES.filter((r) => r !== '(autre)' && r !== 'GET (fichier)');
    for (const [nom, s] of serveurs) {
      const servies: string[] = [];
      for (const r of routes) {
        const [methode, chemin] = r.split(' ') as [string, string];
        const page = !chemin.startsWith('/api/') && !chemin.startsWith('/dev/');
        const o: Options = chemin === '/connexion/google/retour'
          ? { origine: 'https://accounts.google.com', corps: 'code=x&state=y', type: 'application/x-www-form-urlencoded' }
          : { ...(page ? { origine: null } : {}), ...(methode === 'POST' ? { corps: chemin === '/api/recu' ? '{"envoi":"00000000-0000-4000-8000-000000000000"}' : '{}' } : {}) };
        const rep = await s.demande(methode, chemin, o);
        const ecrite = derniereRoute(s);
        if (ROUTES_DE_LA_PORTE_WEB.includes(r)) {
          assert.equal(ecrite, '(autre)', `${nom} : ${r}`);
          assert.equal(rep.statut, 404, `${nom} : ${r}`);
        } else {
          assert.equal(ecrite, r, `${nom} : ${r}`);
          servies.push(r);
        }
      }
      assert.equal(servies.length, ROUTES_SERVIES_AVANT, nom);
    }
  });

  test('la même page d’invitation : celle de l’iPhone, octet pour octet, sans rien de la porte web', async () => {
    const mots = await lireLesMots();
    const attendue = pageInvitation(mots, null).toString('utf8');
    for (const [nom, s] of serveurs) {
      const r = await s.demande('GET', '/invitation', { origine: null });
      assert.equal(r.statut, 200, nom);
      assert.equal(r.texte, attendue, nom);
      // Les mots de l'iPhone : l'aperçu « sur iPhone », et N2 en trois lignes, « tu ne peux pas jouer » compris.
      assert.ok(mots.apercu.description.includes('sur iPhone'));
      assert.match(r.texte, /<meta property="og:description" content="Un jeu entre proches, sur iPhone/);
      assert.ok(r.texte.includes('Sinon, tu ne peux pas jouer.'), nom);
      // Un seul script, celui d'avant ; rien de la porte web.
      assert.deepEqual([...r.texte.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]), ['<script src="/pages/invitation.js" defer>'], nom);
      for (const marque of ['porte-web', 'manifest', 'importmap', 'elenchos-fabrication-web', '/jouer']) {
        assert.ok(!r.texte.includes(marque), `${nom} : ${marque}`);
      }
      assert.equal((await s.demande('GET', '/pages/porte-web.js', { origine: null })).statut, 404, nom);
    }
  });

  test('les mêmes en-têtes de sécurité, sur chaque sorte de réponse, en local et en ligne', async () => {
    const enLigne = await monter(base, { CONTAINER: '1' }, true);
    try {
      const echange = (ici: Record<string, string>) => ({ ...COMMUNS, 'content-security-policy': CSP_ECHANGES, ...ici });
      const cas: [string, string, Options, number, Record<string, string>][] = [
        ['GET', '/api/etat', {}, 200, echange({ 'access-control-allow-origin': APP, 'content-type': JSON_ })],
        ['GET', '/api/etat', { origine: ADRESSE_PUBLIQUE }, 200, echange({ 'content-type': JSON_ })],
        // L'en-tête de la porte web, de l'application ou de l'adresse publique : ignoré.
        ['GET', '/api/etat', { entetes: { 'elenchos-porte': 'web' } }, 200, echange({ 'access-control-allow-origin': APP, 'content-type': JSON_ })],
        ['GET', '/api/etat', { origine: ADRESSE_PUBLIQUE, entetes: { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' } }, 200, echange({ 'content-type': JSON_ })],
        // Sans `Origin`, refusé, avec ou sans `Sec-Fetch-Site`.
        ['GET', '/api/etat', { origine: null }, 403, echange({ 'content-type': JSON_ })],
        ['GET', '/api/etat', { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } }, 403, echange({ 'content-type': JSON_ })],
        ['GET', '/api/compte', { origine: 'https://ailleurs.invalid' }, 403, echange({ 'content-type': JSON_ })],
        ['POST', '/api/abonnement/web', { corps: '{}' }, 404, echange({ 'access-control-allow-origin': APP, 'content-type': JSON_ })],
        // La demande préalable de l'application ; celle qui demande l'en-tête de la porte web est refusée.
        ['OPTIONS', '/api/etat', { entetes: { 'access-control-request-method': 'GET', 'access-control-request-headers': 'authorization, content-type, elenchos-fabrication' } }, 204,
          echange({ 'access-control-allow-origin': APP, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'Authorization, Content-Type, Elenchos-Fabrication', 'access-control-max-age': '600' })],
        ['OPTIONS', '/api/etat', { entetes: { 'access-control-request-method': 'GET', 'access-control-request-headers': 'elenchos-porte' } }, 403, echange({ 'content-type': JSON_ })],
        // Les pages, leurs fichiers, les adresses inconnues (celles de la porte web comprises).
        ['GET', '/', { origine: null }, 200, { ...COMMUNS, 'content-security-policy': CSP_PAGE, 'content-type': HTML }],
        ['GET', '/confidentialite', { origine: null }, 200, { ...COMMUNS, 'content-security-policy': CSP_PAGE, 'content-type': HTML }],
        ['GET', '/invitation', { origine: null }, 200, { ...COMMUNS, 'content-security-policy': CSP_INVITATION, 'content-type': HTML }],
        ['HEAD', '/invitation', { origine: null }, 200, { ...COMMUNS, 'content-security-policy': CSP_INVITATION, 'content-type': HTML }],
        ['GET', '/pages/pages.css', { origine: null }, 200, echange({ 'content-type': 'text/css; charset=utf-8' })],
        ['GET', '/pages/invitation.js', { origine: null }, 200, echange({ 'content-type': 'text/javascript; charset=utf-8' })],
        ['GET', '/polices/alegreya-700.woff2', { origine: null }, 200, echange({ 'content-type': 'font/woff2' })],
        ...['/adresse-inconnue', '/jouer/', '/jouer', '/jouer/connexion', '/jouer/sw.js', '/jouer/natif-web.js', '/jouer/manifest.webmanifest',
          '/jouer/app.js', '/preparer-message', '/pages/porte-web.js'].map((ch) => ['GET', ch, { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } }, 404, echange({})] as [string, string, Options, number, Record<string, string>]),
      ];
      for (const [nom, s, ajout] of [...serveurs.map(([n, x]) => [n, x, {}] as const), ['en ligne', enLigne, HSTS] as const]) {
        for (const [methode, chemin, o, statut, entetes] of cas) {
          // En ligne, sans les blancs de N6, `/confidentialite` répond 503 (avant comme après) : la page publique suffit.
          if (nom === 'en ligne' && chemin === '/confidentialite') continue;
          const r = await s.demande(methode, chemin, o);
          assert.equal(r.statut, statut, `${nom} : ${methode} ${chemin} ${JSON.stringify(o)}`);
          assert.deepEqual(r.entetes, { ...entetes, ...ajout }, `${nom} : ${methode} ${chemin} ${JSON.stringify(o)}`);
        }
      }
    } finally {
      await enLigne.fin();
    }
  });
});
