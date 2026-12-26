// La règle 0 de la porte web, contre le serveur d'avant, avec une base (D-094, point 2 ; docs/etape-6/android-construction.md,
// parties 0 et 3.1 ; revue de la fusion, constat 2). Réglage VOIE_WEB absent, le serveur répond comme avant la porte web.
//
// Les tests de la règle 0 de porte-web.test.ts comparent le serveur éteint à lui-même et à une adresse inconnue. Ceux-ci
// le comparent à ce qu'il était avant la porte web, écrit en clair, relevé sur le code d'avant la fusion (ce64baf,
// 23 décembre 2026) :
// - les routes : chacune des 62 d'avant est servie sous son nom ; celles de la porte web sont des adresses inconnues ;
// - les en-têtes des échanges (`/api/`), de leurs refus et de la demande préalable, en local et en ligne ;
// - le vrai démarrage : `node src/serveur/principal.ts`, sur une base neuve qu'il installe, comme chez Scalingo. Son
//   journal ne dit rien du web, et les adresses de la porte répondent 404. Un témoin, réglage allumé, montre que ce test
//   voit la différence (il ne tourne que si la porte existe).
// Les pages, leurs fichiers et leurs en-têtes, octet pour octet et sans base : porte-web-eteinte-sans-base.test.ts.
//
// Ce fichier passe tel quel sur ce64baf : il n'utilise que des modules qui existaient déjà, et la porte web seulement si
// elle existe (`porte-web.ts`, importé s'il est là). Le serveur des deux premiers tests est monté comme principal.ts le
// monte, puis une seconde fois avec la porte web montée quand même, réglage éteint : elle ne doit pas être servie. Un
// changement voulu d'une de ces valeurs se fait ici aussi, en le disant ; un changement que la porte web ferait sans le
// vouloir fait échouer ce test.

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { creerPool } from '../../src/base/connexion.ts';
import { creerVerificateurApple } from '../../src/serveur/apple.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal, ROUTES } from '../../src/serveur/journal.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerRoutes } from '../../src/serveur/routes.ts';
import { creerServeur, TYPE_TAILLE_FIXE } from '../../src/serveur/serveur.ts';
import { fauxServiceDeCles } from './aides-apple.ts';
import { baseDeTest, MARDI_MIDI, PROPRIETAIRE_DE_TEST, urlDeTest, type BaseDeTest } from './aides.ts';
import { ADRESSE_PUBLIQUE, CLE_APPLE, envDeTest } from './aides-serveur.ts';

/** Ce qui n'existe que porte web allumée (CONTRAT.md, partie 12) : réglage éteint, une adresse inconnue. */
const ROUTES_DE_LA_PORTE_WEB = ['POST /api/abonnement/web', 'GET /jouer/', 'GET /jouer/connexion', 'GET /preparer-message'];
/** Les deux routes de la coupure en un geste (D-102, après la porte web) : ces serveurs de test n'ont pas de coupure
 *  (dépendance absente), elles y sont des adresses inconnues, comme avant. Que la coupure servie, jeu ouvert, ne
 *  change rien au reste : coupure-sans-base.test.ts (« règle 0 »). */
const ROUTES_DE_LA_COUPURE = ['GET /coupure', 'POST /coupure'];
/** Avant la porte web, le journal connaissait 62 routes, sans « (autre) » ni « GET (fichier) » (relevé sur ce64baf). */
const ROUTES_SERVIES_AVANT = 62;

// Les en-têtes d'avant, écrits en clair (relevés sur ce64baf). Les en-têtes de transport (date, longueur, connexion)
// ne sont pas comparés.
const JEU = join(import.meta.dirname, '..', '..');
const CSP_ECHANGES = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";
const COMMUNS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex, nofollow', vary: 'Origin' };
const JSON_ = 'application/json; charset=utf-8';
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
  const { table, recu, retourGoogle } = creerRoutes({ pools, config, verificateur, journal, horlogeReglable: horloge, gardeDesBadges: null, estCoupe: () => false });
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
        if (ROUTES_DE_LA_PORTE_WEB.includes(r) || ROUTES_DE_LA_COUPURE.includes(r)) {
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

  test('les mêmes en-têtes de sécurité sur les échanges, leurs refus et la demande préalable, en local et en ligne', async () => {
    const enLigne = await monter(base, { CONTAINER: '1' }, true);
    try {
      const echange = (ici: Record<string, string>) => ({ ...COMMUNS, 'content-security-policy': CSP_ECHANGES, ...ici });
      // `GET /api/etat` a une taille fixe (serveur.ts, `TAILLES_FIXES`) : son type et `no-transform` ; ses refus d'avant
      // le limiteur (l'origine) partent nus.
      const fixe = (ici: Record<string, string>) => echange({ ...ici, 'cache-control': 'no-store, no-transform', 'content-type': TYPE_TAILLE_FIXE });
      const cas: [string, string, Options, number, Record<string, string>][] = [
        ['GET', '/api/etat', {}, 200, fixe({ 'access-control-allow-origin': APP })],
        ['GET', '/api/etat', { origine: ADRESSE_PUBLIQUE }, 200, fixe({})],
        // L'en-tête de la porte web, de l'application ou de l'adresse publique : ignoré.
        ['GET', '/api/etat', { entetes: { 'elenchos-porte': 'web' } }, 200, fixe({ 'access-control-allow-origin': APP })],
        ['GET', '/api/etat', { origine: ADRESSE_PUBLIQUE, entetes: { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' } }, 200, fixe({})],
        // Sans `Origin`, refusé, avec ou sans `Sec-Fetch-Site`.
        ['GET', '/api/etat', { origine: null }, 403, echange({ 'content-type': JSON_ })],
        ['GET', '/api/etat', { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } }, 403, echange({ 'content-type': JSON_ })],
        ['GET', '/api/compte', { origine: 'https://ailleurs.invalid' }, 403, echange({ 'content-type': JSON_ })],
        ['POST', '/api/abonnement/web', { corps: '{}' }, 404, echange({ 'access-control-allow-origin': APP, 'content-type': JSON_ })],
        // La demande préalable de l'application ; celle qui demande l'en-tête de la porte web est refusée.
        ['OPTIONS', '/api/etat', { entetes: { 'access-control-request-method': 'GET', 'access-control-request-headers': 'authorization, content-type, elenchos-fabrication' } }, 204,
          echange({ 'access-control-allow-origin': APP, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'Authorization, Content-Type, Elenchos-Fabrication', 'access-control-max-age': '600' })],
        ['OPTIONS', '/api/etat', { entetes: { 'access-control-request-method': 'GET', 'access-control-request-headers': 'elenchos-porte' } }, 403, echange({ 'content-type': JSON_ })],
        // Les adresses de la porte web, avec ses en-têtes : inconnues (les pages : porte-web-eteinte-sans-base.test.ts).
        ...['/jouer/', '/jouer/natif-web.js', '/preparer-message'].map((ch) => ['GET', ch, { origine: null, entetes: { 'sec-fetch-site': 'same-origin' } }, 404, echange({})] as [string, string, Options, number, Record<string, string>]),
      ];
      for (const [nom, s, ajout] of [...serveurs.map(([n, x]) => [n, x, {}] as const), ['en ligne', enLigne, HSTS] as const]) {
        for (const [methode, chemin, o, statut, entetes] of cas) {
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

// --- Le vrai démarrage ------------------------------------------------------------------------------------------------

/** Un port libre de la machine (comme `portLibre` d'aides-serveur.ts, qui n'existait pas avant la porte web). */
async function portLibre(): Promise<number> {
  const s = http.createServer();
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  await new Promise<void>((r) => s.close(() => r()));
  return port;
}

/** `node src/serveur/principal.ts`, en local, sur une base neuve qu'il installe lui-même (ses migrations, ses rôles,
 *  le lot inventé de textes/exemple.json), avec les trois clés du serveur tirées au hasard. Rendu quand il dit « pret »,
 *  ou qu'il s'arrête, ou au bout de 60 secondes. */
async function demarrer(reglages: Record<string, string>, avantLeServeur: readonly string[] = []) {
  const racine = creerPool(urlDeTest(), {}, { max: 1 });
  await racine.query(`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${PROPRIETAIRE_DE_TEST}') THEN
      CREATE ROLE ${PROPRIETAIRE_DE_TEST} LOGIN CREATEROLE NOSUPERUSER NOBYPASSRLS;
    END IF; END $$`);
  const nom = `demarrage_${randomBytes(5).toString('hex')}`;
  await racine.query(`CREATE DATABASE ${nom} OWNER ${PROPRIETAIRE_DE_TEST}`);
  const u = new URL(urlDeTest());
  u.pathname = `/${nom}`;
  u.username = PROPRIETAIRE_DE_TEST;
  u.password = '';
  const port = await portLibre();
  const cle = () => randomBytes(32).toString('base64url');
  const enfant = spawn(process.execPath, [...avantLeServeur, join(JEU, 'src', 'serveur', 'principal.ts')], {
    cwd: JEU, stdio: ['ignore', 'pipe', 'pipe'],
    env: { PATH: process.env.PATH ?? '', DATABASE_URL: u.toString(), PORT: String(port), SECRET_SESSION: cle(), CLE_REPONSES: cle(), CLE_IDENTITES: cle(), ...reglages },
  });
  let sortie = '';
  enfant.stdout.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  enfant.stderr.on('data', (m: Buffer) => { sortie += m.toString('utf8'); });
  const debut = Date.now();
  while (!sortie.includes('"detail":"pret"') && enfant.exitCode === null && Date.now() - debut < 60_000) await new Promise((r) => setTimeout(r, 100));
  const lignes = () => sortie.split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as { evenement?: string; detail?: string; nombre?: number; manquants?: string[]; route?: string });
  /** Par défaut un GET de page, comme le navigateur l'envoie ; sinon la méthode et les en-têtes donnés, seuls. */
  const demande = (chemin: string, o: { methode?: string; entetes?: Record<string, string> } = {}) => new Promise<{ statut: number; texte: string }>((resoudre, rejeter) => {
    const req = http.request({ host: '127.0.0.1', port, method: o.methode ?? 'GET', path: chemin, headers: o.entetes ?? { 'sec-fetch-site': 'same-origin' } }, (res) => {
      const morceaux: Buffer[] = [];
      res.on('data', (m: Buffer) => morceaux.push(m));
      res.on('end', () => resoudre({ statut: res.statusCode ?? 0, texte: Buffer.concat(morceaux).toString('utf8') }));
    });
    req.on('error', rejeter);
    req.end();
  });
  return {
    lignes, demande,
    async fin() {
      if (enfant.exitCode === null) {
        const fini = new Promise((r) => enfant.once('exit', r));
        enfant.kill('SIGTERM');
        await fini;
      }
      await racine.query(`DROP DATABASE ${nom} WITH (FORCE)`);
      await racine.end();
    },
  };
}

/** Tout ce que le journal dit du web, à son démarrage comme ensuite (porte, envois par Chrome). */
const DETAILS_DU_WEB = ['porte web', 'porte web impossible', 'creneau web', 'soir web fini', 'arrivee web', 'abonnement web retire'];
const ADRESSES_DE_LA_PORTE = ['/jouer/', '/jouer/connexion', '/jouer/natif-web.js', '/jouer/textes-web.js', '/jouer/sw.js', '/preparer-message', '/pages/porte-web.js'];

test('le vrai démarrage (principal.ts, base neuve), réglage éteint : rien du web au journal, les adresses de la porte en 404, la page d’invitation sans sa marque ; allumé (témoin), le contraire', async () => {
  const porteExiste = await import('../../src/serveur/porte-web.ts').then(() => true, () => false);
  const cas: [string, Record<string, string>, boolean][] = [['absent', {}, false], ...(porteExiste ? [['« oui » (témoin)', { VOIE_WEB: 'oui' }, true] as [string, Record<string, string>, boolean]] : [])];
  for (const [nom, reglages, allume] of cas) {
    const p = await demarrer(reglages);
    try {
      const avant = p.lignes();
      assert.ok(avant.some((l) => l.evenement === 'demarrage' && l.detail === 'pret'), `${nom} : ${JSON.stringify(avant.filter((l) => l.evenement === 'demarrage'))}`);
      for (const chemin of ADRESSES_DE_LA_PORTE) {
        const r = await p.demande(chemin);
        assert.equal(r.statut, allume ? 200 : 404, `${nom} : ${chemin}`);
      }
      const invitation = await p.demande('/invitation');
      assert.equal(invitation.statut, 200, nom);
      assert.equal(invitation.texte.includes('/pages/porte-web.js'), allume, nom);
      await new Promise((r) => setTimeout(r, 300)); // la dernière ligne écrite
      const lignes = p.lignes();
      const duWeb = lignes.filter((l) => l.detail !== undefined && DETAILS_DU_WEB.includes(l.detail));
      const clesNommees = lignes.flatMap((l) => l.manquants ?? []).filter((m) => m.startsWith('VAPID_'));
      if (allume) {
        assert.deepEqual(duWeb.map((l) => [l.detail, l.nombre]), [['porte web', 0]], nom);
        assert.deepEqual([...new Set(clesNommees)].sort(), ['VAPID_CLE_PRIVEE', 'VAPID_CLE_PUBLIQUE'], nom);
      } else {
        assert.deepEqual(duWeb, [], nom);
        assert.deepEqual(clesNommees, [], nom);
        // Chaque adresse de la porte s'est écrite « (autre) », comme une adresse inconnue.
        const routes = lignes.filter((l) => l.route !== undefined).map((l) => l.route);
        assert.ok(routes.filter((r) => r === '(autre)').length >= ADRESSES_DE_LA_PORTE.length, JSON.stringify(routes));
        assert.ok(!routes.some((r) => r === 'GET /jouer/' || r === 'GET /preparer-message' || r === 'GET /jouer/connexion'), JSON.stringify(routes));
      }
    } finally {
      await p.fin();
    }
  }
});

test('le vrai démarrage, réglage allumé, les mots du navigateur illisibles : « porte web impossible », et le jeu démarre comme réglage éteint (revue de la fusion, constat 1)', async (t) => {
  if (!(await import('../../src/serveur/porte-web.ts').then(() => true, () => false))) {
    t.skip('pas de porte web dans ce code');
    return;
  }
  // Un crochet de chargement fait échouer l'import de web/textes-web.js, comme un fichier abîmé par une retouche : les
  // pages de la porte (la page d'invitation et ses mots, C10) ne peuvent pas se faire.
  const crochet = `export async function resolve(s, c, n) { if (s.endsWith('/web/textes-web.js')) throw new Error('abime'); return n(s, c); }`;
  const avant = `import { register } from 'node:module'; register(${JSON.stringify(`data:text/javascript,${encodeURIComponent(crochet)}`)});`;
  const p = await demarrer({ VOIE_WEB: 'oui' }, ['--import', `data:text/javascript,${encodeURIComponent(avant)}`]);
  try {
    const lignes = p.lignes();
    assert.ok(lignes.some((l) => l.evenement === 'demarrage' && l.detail === 'pret'), JSON.stringify(lignes.filter((l) => l.evenement === 'demarrage')));
    const duWeb = lignes.filter((l) => l.detail !== undefined && DETAILS_DU_WEB.includes(l.detail)).map((l) => l.detail);
    assert.deepEqual(duWeb, ['porte web impossible']);
    for (const chemin of ADRESSES_DE_LA_PORTE) assert.equal((await p.demande(chemin)).statut, 404, chemin);
    // Ce qui ne tient qu'au réglage (`config.voieWeb`), et pas aux pages de la porte : si le repli ne remettait pas le
    // réglage à faux, une demande sans `Origin` venue de la page serait acceptée, l'en-tête de la porte serait lu (et
    // refusé depuis l'application), et la route de l'abonnement par Chrome existerait. Réglage éteint, les trois répondent
    // comme avant : ce sont des cas de la règle 0, plus haut. (La demande préalable qui annonce `Elenchos-Porte` répond
    // 403 réglage allumé comme éteint : la page de la porte, sur la même adresse, n'en fait jamais ; elle ne départage rien.)
    const statuts = [
      (await p.demande('/api/etat', { entetes: { 'sec-fetch-site': 'same-origin' } })).statut,
      (await p.demande('/api/etat', { entetes: { origin: APP, 'elenchos-porte': 'web' } })).statut,
      (await p.demande('/api/abonnement/web', { methode: 'POST', entetes: { origin: APP, 'content-type': 'application/json' } })).statut,
    ];
    assert.deepEqual(statuts, [403, 200, 404], 'GET /api/etat sans Origin ; GET /api/etat, Elenchos-Porte, depuis l’application ; POST /api/abonnement/web');
    const invitation = await p.demande('/invitation');
    assert.equal(invitation.statut, 200);
    assert.ok(!invitation.texte.includes('/pages/porte-web.js'));
    assert.match(invitation.texte, /<meta property="og:description" content="Un jeu entre proches, sur iPhone/);
  } finally {
    await p.fin();
  }
});
