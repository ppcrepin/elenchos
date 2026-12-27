// La règle 0 de la porte web, sans base, contre le serveur d'avant (D-094, point 2 ; docs/etape-6/android-construction.md,
// parties 0 et 3.1 ; revue de la fusion, constat 2). Réglage VOIE_WEB éteint (absent, « non », vide, « OUI »), les clés
// VAPID posées : les pages, leurs fichiers et le fichier d'association sont ceux d'avant, octet pour octet ; les adresses
// de la porte web n'existent pas ; les en-têtes de sécurité sont ceux d'avant.
//
// « Ceux d'avant » est écrit en clair : l'empreinte SHA-256 de chaque corps, et chaque en-tête, relevés sur le code
// d'avant la fusion (ce64baf, 23 décembre 2026), en local et en ligne. Changement voulu, dit ici : à l'intégration du
// 24 décembre, « Ta journée et Moi » est fusionnée avant la porte web, et change les mots de trois pages (`/` et
// `/invitation` : Elenchos « arrive bientôt sur l'App Store », D-098 ; `/confidentialite` : la phrase du portrait et la
// ligne « déjà vu » de N6). Leurs trois empreintes sont relevées de nouveau (RELEVER_AVANT=oui) sur cette fusion-là,
// sans la porte web (a5b30f0) ; tout le reste y est identique à ce64baf. Ce fichier passe tel quel sur ce code-là : il
// n'utilise que des modules qui existaient déjà, et la porte web seulement si elle existe (`porte-web.ts`, importé s'il
// est là, montée quand même, réglage éteint : elle ne doit pas être servie). Un changement voulu d'une page (ses mots,
// sa feuille de style) se fait ici aussi, en le disant ; un changement que la porte web ferait sans le vouloir fait
// échouer ce test. Changement voulu, dit ici : au lot 7 (écrans, 6298bb3), trois lignes de N6 prennent « Tes données › »
// dans leur chemin (D-115, point 3 ; mots-jeu-entier.md, partie 6.1). L'empreinte de `/confidentialite` est relevée de
// nouveau ; rien d'autre ne change dans la page (comparée ligne à ligne à celle de 593e3cf). Puis, à la phase 3 du lot 7,
// la 2e ligne de « Tes droits » est coupée en deux paragraphes, sans changer un mot (D-115, point 2) : relevée de
// nouveau, seule cette coupe change la page. Puis, à la phase 4, « Ce qui est gardé » reçoit, après la ligne de l'accord,
// celle de la marque de la carte refusée (reglages-aucun-message-ux.md, 3 ; reglages-aucun-message-juridique.md, 2) :
// relevée de nouveau, seule cette ligne change la page. Puis, à l'intégration 3 (troisième partie), N6 prend les lignes
// du jeu entier (mots-jeu-entier.md, partie 10.1) : relevée de nouveau ; la page, rendue avant et après, ne diffère que
// par des paragraphes de N6 (dix endroits, tous des lignes de la partie 10.1). Puis, le 26 décembre 2026, quatre lignes
// de N6 changent (D-163, points 1 et 2 ; sortie/juridique.md, 2.1) : la base ouverte aussi si la loi l'exige, le limiteur,
// le journal de l'hébergeur, et la ligne de Scalingo, devenue trois : relevée de nouveau ; la page d'avant, refaite avec
// les quatre lignes d'avant, retrouve l'ancienne empreinte, et seuls ces paragraphes diffèrent (quatre deviennent six).
// Puis, le 27 décembre 2026, la phrase de N1 et celle de l'aperçu ne nomment plus l'Assemblée (« tu votes sur une vraie
// proposition politique, puis tu devines ce qu’ont répondu tes proches » ; mot-assemblee-inventaire-ux.md, n° 16 et
// 17, mots de Juridique) : `/` et `/invitation` sont relevées de nouveau ; refaites avec les deux phrases d'avant de
// textes/pages.js, et rien d'autre, elles retrouvent leurs anciennes empreintes (ecc91990…, 02ef59af…), et
// `/confidentialite` ne change pas.
//
// Sans base : il tourne aussi dans `npm run build`, chez Scalingo, avant chaque installation. La partie qui demande une
// base (les 62 routes, les en-têtes des échanges, le vrai démarrage) est dans porte-web-eteinte.test.ts.

import assert from 'node:assert/strict';
import { createECDH, createHash, generateKeyPairSync, randomBytes } from 'node:crypto';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import type pg from 'pg';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';

const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
const ecdh = createECDH('prime256v1');
ecdh.generateKeys();
/** Deux clés VAPID lisibles : posées, elles ne doivent rien changer tant que le réglage est éteint. */
const VAPID = { VAPID_CLE_PUBLIQUE: b64url(ecdh.getPublicKey()), VAPID_CLE_PRIVEE: b64url(ecdh.getPrivateKey()) };

/** Les réglages : fixes pour tout ce qui entre dans une page (l'adresse, les blancs de N6, l'équipe d'Apple). */
function env(complements: Record<string, string | undefined>): NodeJS.ProcessEnv {
  const e: NodeJS.ProcessEnv = {
    ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.ppcrepin.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31',
    RESPONSABLE: 'Prénom Nom-E4', RESPONSABLE_PRENOM: 'Prénom-E4', RESPONSABLE_CONTACT: 'contact-e4@exemple.invalid', ...VAPID,
  };
  for (const [k, v] of Object.entries(complements)) {
    if (v === undefined) delete e[k];
    else e[k] = v;
  }
  return e;
}

/** Les quatre façons d'éteindre : seul « oui », en minuscules, allume. */
const ETEINTS: readonly [string, Record<string, string | undefined>][] = [
  ['absent', { VOIE_WEB: undefined }], ['« non »', { VOIE_WEB: 'non' }], ['vide', { VOIE_WEB: '' }], ['« OUI »', { VOIE_WEB: 'OUI' }],
];
const MODES: readonly [string, Record<string, string | undefined>][] = [['local', {}], ['en ligne', { CONTAINER: '1' }]];

// --- Ce qu'était le serveur avant la porte web (relevé sur ce64baf ; `/`, `/invitation` sur a5b30f0, puis le 27 décembre ; `/confidentialite` le 26 décembre)

const COMMUNS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex, nofollow', vary: 'Origin' };
const CSP_ECHANGES = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";
const CSP_PAGE = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'none'; script-src 'none'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'";
const CSP_INVITATION = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'none'; script-src 'self'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'";
const HSTS = { 'strict-transport-security': 'max-age=31536000' };
const page = (csp: string) => ({ ...COMMUNS, 'content-security-policy': csp, 'content-type': 'text/html; charset=utf-8' });
const fichier = (type: string) => ({ ...COMMUNS, 'content-security-policy': CSP_ECHANGES, 'content-type': type });

/** Chaque adresse servie avant : sa route au journal, son statut, ses en-têtes (sans ceux du transport ; en ligne,
 *  `Strict-Transport-Security` en plus), et l'empreinte SHA-256 de son corps, la même en local et en ligne. */
const AVANT: readonly { chemin: string; route: string; statut: number; entetes: Record<string, string>; empreinte: string }[] = [
  { chemin: '/', route: 'GET /', statut: 200, entetes: page(CSP_PAGE), empreinte: '013eda0bb28ba33f3a6fba8779ecbb708dbda800457633f71bd30de01038cfe6' },
  { chemin: '/confidentialite', route: 'GET /confidentialite', statut: 200, entetes: page(CSP_PAGE), empreinte: 'c380addd522ef4f4ed0511f933573d878f7ccbd10628d8809d6c553bf4ddf71d' },
  { chemin: '/invitation', route: 'GET /invitation', statut: 200, entetes: page(CSP_INVITATION), empreinte: 'c754ce1800a628323a2ccba7e26e25df19858554fa546a00de8604633440f12b' },
  { chemin: '/pages/pages.css', route: 'GET (fichier)', statut: 200, entetes: fichier('text/css; charset=utf-8'), empreinte: 'a61d8d4f05967fa503c91b25fcbb62b05899cf0bb68c74908990a52bc5b553ce' },
  { chemin: '/pages/invitation.js', route: 'GET (fichier)', statut: 200, entetes: fichier('text/javascript; charset=utf-8'), empreinte: '552c0c512b15d0dc1b8b7142024adf0622014f4f45b719215693b416d39edbde' },
  { chemin: '/polices/alegreya-700.woff2', route: 'GET (fichier)', statut: 200, entetes: fichier('font/woff2'), empreinte: 'adfe23802afbc25a0122b1298b0d0c59ba1d14e991044286550d66b3910a475d' },
  { chemin: '/polices/alegreya-sans-400.woff2', route: 'GET (fichier)', statut: 200, entetes: fichier('font/woff2'), empreinte: '6dea87b3f48b1f27810eea454e1f19969668c8844d3c3d9101708ebcf00db93e' },
  { chemin: '/polices/alegreya-sans-700.woff2', route: 'GET (fichier)', statut: 200, entetes: fichier('font/woff2'), empreinte: 'bf00f3ff909c8f38b0e97d74070c543c69c4d0768586cd3f2f6fd206a67c9b2d' },
  { chemin: '/polices/OFL-alegreya.txt', route: 'GET (fichier)', statut: 200, entetes: fichier('text/plain; charset=utf-8'), empreinte: 'f6f60d5d4cf4f4b1fc4e41353c897a2f5a16e6396c0cd8fa8bdfd2f4586a9a68' },
  { chemin: '/polices/OFL-alegreyasans.txt', route: 'GET (fichier)', statut: 200, entetes: fichier('text/plain; charset=utf-8'), empreinte: '0677891e6a143f297350d260ad766ad33bfc18ed5fa4f213acf648d6b597ec1a' },
  { chemin: '/.well-known/apple-app-site-association', route: 'GET /.well-known/apple-app-site-association', statut: 200, entetes: fichier('application/json'), empreinte: 'a07475a09b42a76171e7e364554078cc61b36ad89e65bdd557c41035eedf8f84' },
];
/** Ce qui n'existait pas avant, ni n'existe réglage éteint : des adresses inconnues (404 sans corps, « (autre) »). */
const INCONNUES = ['/jouer/', '/jouer', '/jouer/connexion', '/jouer/sw.js', '/jouer/natif-web.js', '/jouer/textes-web.js',
  '/jouer/manifest.webmanifest', '/jouer/app.js', '/jouer/textes/web.js', '/preparer-message', '/pages/porte-web.js', '/adresse-inconnue'];
/** Un téléphone Android dans Chrome, depuis la page du jeu : ce que la porte web verrait si elle répondait. */
const ANDROID = { 'user-agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', 'sec-fetch-site': 'same-origin' };
const TRANSPORT = new Set(['date', 'content-length', 'connection', 'keep-alive', 'transfer-encoding']);
const RELEVER = process.env.RELEVER_AVANT === 'oui';

type Rep = { statut: number; entetes: Record<string, string>; corps: Buffer };

/** Le serveur sans base, monté comme principal.ts le monte (les pages de la porte seulement réglage allumé) ; avec
 *  `porteMontee`, la porte web montée quand même, si elle existe. */
async function monter(e: NodeJS.ProcessEnv, porteMontee: boolean) {
  const config = lireConfig(e);
  const allumee = (config as { voieWeb?: boolean }).voieWeb === true;
  const lignes: string[] = [];
  const pages = await creerPages({ config, lienAppStore: null, ...(allumee ? { porteWeb: true } : {}) });
  const module = porteMontee ? await import('../../src/serveur/porte-web.ts').catch(() => null) : null;
  const porteWeb = module ? module.creerPorteWeb({ config }) : undefined;
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(new Date('2026-12-23T09:00:00Z')),
    vitesse: 1, journal: creerJournal((t) => lignes.push(t)), table: {}, recu: async () => {}, pages, ...(porteWeb ? { porteWeb } : {}),
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  const enLigne = e.CONTAINER !== undefined;
  const demande = (methode: string, chemin: string, entetes: Record<string, string> = {}): Promise<Rep> => new Promise((resoudre, rejeter) => {
    const h = { ...(enLigne ? { 'x-forwarded-proto': 'https', 'x-forwarded-for': '203.0.113.7' } : {}), ...entetes };
    const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: h }, (res) => {
      const morceaux: Buffer[] = [];
      res.on('data', (m: Buffer) => morceaux.push(m));
      res.on('end', () => resoudre({
        statut: res.statusCode ?? 0,
        entetes: Object.fromEntries(Object.entries(res.headers).filter(([k]) => !TRANSPORT.has(k)).map(([k, v]) => [k, String(v)])),
        corps: Buffer.concat(morceaux),
      }));
    });
    req.on('error', rejeter);
    req.end();
  });
  /** La route que le journal a écrite pour la dernière demande. */
  const derniereRoute = (): string | undefined => {
    for (let i = lignes.length - 1; i >= 0; i--) {
      const l = JSON.parse(lignes[i] as string) as { route?: string };
      if (l.route !== undefined) return l.route;
    }
    return undefined;
  };
  return { demande, derniereRoute, fin: () => new Promise<void>((r) => { s.close(() => r()); s.closeAllConnections(); }) };
}

const empreinte = (b: Buffer) => createHash('sha256').update(b).digest('hex');

test('règle 0, sans base : réglage éteint (absent, « non », vide, « OUI »), clés posées, les pages et leurs fichiers sont ceux d’avant, octet pour octet, avec leurs en-têtes ; la porte web n’existe pas', async () => {
  const releve: Record<string, unknown> = {};
  for (const [mode, enPlus] of MODES) {
    for (const [nom, reglage] of ETEINTS) {
      for (const porteMontee of [false, true]) {
        const ici = `${mode}, VOIE_WEB ${nom}${porteMontee ? ', porte montée quand même' : ''}`;
        const s = await monter(env({ ...enPlus, ...reglage }), porteMontee);
        try {
          const ajout = mode === 'en ligne' ? HSTS : {};
          for (const a of AVANT) {
            const r = await s.demande('GET', a.chemin);
            if (RELEVER) releve[`${mode} ${a.chemin}`] = { statut: r.statut, entetes: r.entetes, empreinte: empreinte(r.corps) };
            if (RELEVER) continue;
            assert.equal(r.statut, a.statut, `${ici} : ${a.chemin}`);
            assert.equal(s.derniereRoute(), a.route, `${ici} : ${a.chemin}`);
            assert.deepEqual(r.entetes, { ...a.entetes, ...ajout }, `${ici} : ${a.chemin}`);
            assert.equal(empreinte(r.corps), a.empreinte, `${ici} : ${a.chemin}`);
            // Le HEAD, sans corps : le même statut, sauf le fichier d'association, qui ne répond qu'à GET (avant aussi).
            const h = await s.demande('HEAD', a.chemin);
            const statutHead = a.chemin === '/.well-known/apple-app-site-association' ? 404 : a.statut;
            assert.deepEqual([h.statut, h.corps.length], [statutHead, 0], `${ici} : HEAD ${a.chemin}`);
          }
          for (const chemin of INCONNUES) {
            for (const entetes of [{}, ANDROID]) {
              const r = await s.demande('GET', chemin, entetes);
              if (RELEVER) releve[`${mode} ${chemin} 404`] = { statut: r.statut, entetes: r.entetes, longueur: r.corps.length };
              if (RELEVER) continue;
              assert.equal(r.statut, 404, `${ici} : ${chemin}`);
              assert.equal(r.corps.length, 0, `${ici} : ${chemin}`);
              assert.equal(s.derniereRoute(), '(autre)', `${ici} : ${chemin}`);
              assert.deepEqual(r.entetes, { ...COMMUNS, 'content-security-policy': CSP_ECHANGES, ...ajout }, `${ici} : ${chemin}`);
            }
          }
          if (RELEVER) continue;
          // La page d'invitation, lue : les mots de l'iPhone, un seul script, celui d'avant, rien de la porte web.
          const inv = (await s.demande('GET', '/invitation', ANDROID)).corps.toString('utf8');
          assert.match(inv, /<meta property="og:description" content="Un jeu entre proches, sur iPhone/, ici);
          assert.ok(inv.includes('Sinon, tu ne peux pas jouer.'), ici);
          assert.deepEqual([...inv.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]), ['<script src="/pages/invitation.js" defer>'], ici);
          for (const marque of ['porte-web', 'manifest', 'importmap', 'elenchos-fabrication-web', 'elenchos-version-web', '/jouer']) assert.ok(!inv.includes(marque), `${ici} : ${marque}`);
        } finally {
          await s.fin();
        }
      }
    }
  }
  if (RELEVER) console.log(JSON.stringify(releve, null, 1));
});
