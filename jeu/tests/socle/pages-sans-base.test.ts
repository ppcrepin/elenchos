// Les pages web du serveur (travail 2-10 ; src/serveur/pages.ts ; public/textes/pages.js ; pages/ ; CONTRAT.md,
// 2.14), sans base : une page ne lit ni session ni table. Ce qui est vérifié :
// - la page publique (N1), « Qui, durée, droits » (N6) et la page d'invitation, avec leurs mots, typographiés comme ceux
//   de l'application ; les trois blancs de N6 ; en ligne sans eux, 503, comme `GET /api/droits` ;
// - aucun cookie, `Referrer-Policy: no-referrer`, la règle de chargement stricte : rien d'ailleurs (P-09), le script et
//   l'échange avec le serveur pour la page d'invitation seulement ; rien lu après « ? » (P-08) ;
// - les balises d'aperçu fixes, sans pseudo ; la page d'invitation ne lit pas le jeton : son script ne touche jamais
//   l'adresse de la page, et n'envoie que `POST /api/compteur { sorte }` ;
// - le journal ne dit que la route. Une page ne porte aucune donnée de joueur, ce qui tient d'office le cloisonnement
//   des cercles et « rien avant 18h » (les mots sont des mots fixes, les blancs sont des réglages du porteur).

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import { test } from 'node:test';
import type pg from 'pg';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import {
  blancsDeN6Manquants, creerPages, CSP_INVITATION, CSP_PAGE, echapper, lireLesMots, lireReglagesPages, remplir, type LienAppStore, type MotsDesPages,
} from '../../src/serveur/pages.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { DOSSIER_PAGES } from '../../src/serveur/preparation.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';

// La page d'Elenchos dans l'App Store (D-075 : plus de TestFlight), un numéro inventé.
const LIEN_AS: LienAppStore = { adresse: 'https://apps.apple.com/app/id1234567890', id: '1234567890' };
const DROITS = { RESPONSABLE: 'Prénom Nom-Q4', RESPONSABLE_PRENOM: 'Prénom-Q4', RESPONSABLE_CONTACT: 'contact-q4@exemple.invalid' };

function env(complements: Record<string, string | undefined> = {}): NodeJS.ProcessEnv {
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const e: NodeJS.ProcessEnv = {
    ADRESSE_PUBLIQUE: 'https://elenchos.exemple.invalid', DATABASE_URL: 'postgresql://inutile@127.0.0.1:1/inutile',
    SECRET_SESSION: b64url(randomBytes(32)), CLE_REPONSES: b64url(randomBytes(32)), CLE_IDENTITES: b64url(randomBytes(32)),
    APPLE_ID_EQUIPE: 'ABCDE12345', APPLE_ID_APPLICATION: 'io.github.ppcrepin.elenchos', APPLE_ID_CLE_MESSAGES: 'KEY1234567',
    APPLE_CLE_MESSAGES: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'),
    FABRICATION_MINIMALE: '0', FIN_DU_TEST: '2027-03-31', ...DROITS,
  };
  for (const [k, v] of Object.entries(complements)) {
    if (v === undefined) delete e[k];
    else e[k] = v;
  }
  return e;
}

/** Le serveur sans base, avec ses pages. */
async function serveur(e: NodeJS.ProcessEnv, lienAppStore: LienAppStore | null = LIEN_AS) {
  const lignes: string[] = [];
  const config = lireConfig(e);
  const pages = await creerPages({ config, lienAppStore });
  const s = creerServeur({
    config, pools: { comptes: null as unknown as pg.Pool }, horloge: horlogeReglable(new Date('2026-12-21T09:00:00Z')),
    vitesse: 1, journal: creerJournal((t) => lignes.push(t)), table: {}, recu: async () => {}, pages,
  });
  await new Promise<void>((r) => s.listen(0, '127.0.0.1', r));
  const port = (s.address() as AddressInfo).port;
  const demande = (methode: string, chemin: string, entetes: Record<string, string> = {}) =>
    new Promise<{ statut: number; entetes: http.IncomingHttpHeaders; corps: Buffer; texte: string }>((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => {
          const corps = Buffer.concat(morceaux);
          resoudre({ statut: res.statusCode ?? 0, entetes: res.headers, corps, texte: corps.toString('utf8') });
        });
      });
      req.on('error', rejeter);
      req.end();
    });
  return { config, lignes, demande, fin: () => new Promise<void>((r) => { s.close(() => r()); s.closeAllConnections(); }) };
}

/** Les adresses que la page charge (feuilles, scripts, images, polices…) et celles où elle mène (liens). */
function adresses(html: string): { charge: string[]; mene: string[] } {
  const charge = [...html.matchAll(/<(?:link|script|img|iframe|source|video|audio)\b[^>]*\b(?:href|src)="([^"]*)"/g)].map((m) => m[1] as string);
  const mene = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1] as string);
  return { charge, mene };
}

test('les trois pages : 200, en HTML ; sans cookie ; sans référent ; leur règle de chargement ; ni robots ni cache', async () => {
  const s = await serveur(env());
  try {
    for (const [chemin, csp] of [['/', CSP_PAGE], ['/confidentialite', CSP_PAGE], ['/invitation', CSP_INVITATION]] as const) {
      const r = await s.demande('GET', chemin);
      assert.equal(r.statut, 200, chemin);
      assert.equal(r.entetes['content-type'], 'text/html; charset=utf-8');
      assert.equal(r.entetes['set-cookie'], undefined);
      assert.equal(r.entetes['referrer-policy'], 'no-referrer');
      assert.equal(r.entetes['content-security-policy'], csp);
      assert.equal(r.entetes['x-content-type-options'], 'nosniff');
      assert.equal(r.entetes['x-robots-tag'], 'noindex, nofollow');
      assert.equal(r.entetes['cache-control'], 'no-store');
      assert.equal(r.entetes['access-control-allow-origin'], undefined);
      assert.match(r.texte, /^<!doctype html>\n<html lang="fr">/);
      assert.ok(r.texte.includes('<meta name="referrer" content="no-referrer">'));
      // Rien ne se charge d'ailleurs : seulement nos fichiers, par une adresse relative à la page.
      const { charge } = adresses(r.texte);
      assert.ok(charge.length >= 1);
      for (const a of charge) assert.match(a, /^\/(pages|polices)\/[a-z0-9.-]+$/, `${chemin} charge ${a}`);
      // Le HEAD : les mêmes en-têtes, sans corps.
      const h = await s.demande('HEAD', chemin);
      assert.deepEqual([h.statut, h.corps.length, h.entetes['content-length']], [200, 0, String(r.corps.length)]);
    }
    // Seule la page d'invitation a un script ; les autres n'en exécutent aucun.
    assert.ok(CSP_PAGE.includes("script-src 'none'") && CSP_PAGE.includes("connect-src 'none'"));
    assert.ok(CSP_INVITATION.includes("script-src 'self'") && CSP_INVITATION.includes("connect-src 'self'"));
    for (const csp of [CSP_PAGE, CSP_INVITATION]) {
      for (const regle of ["default-src 'none'", "img-src 'none'", "form-action 'none'", "frame-ancestors 'none'", "base-uri 'none'", "font-src 'self'"]) {
        assert.ok(csp.includes(regle), regle);
      }
      assert.ok(!/https?:|\*|unsafe/.test(csp), csp);
    }
    // Le journal ne dit que la route.
    const routes = s.lignes.map((l) => JSON.parse(l) as { route?: string }).map((l) => l.route);
    assert.ok(routes.includes('GET /') && routes.includes('GET /confidentialite') && routes.includes('GET /invitation'));
  } finally {
    await s.fin();
  }
});

test('les fichiers des pages : la feuille de style, le script, trois polices et leurs licences ; rien d’autre ; une autre méthode, 404', async () => {
  const s = await serveur(env());
  try {
    for (const [chemin, type] of [['/pages/pages.css', 'text/css; charset=utf-8'], ['/pages/invitation.js', 'text/javascript; charset=utf-8'],
      ['/polices/alegreya-700.woff2', 'font/woff2'], ['/polices/alegreya-sans-400.woff2', 'font/woff2'], ['/polices/alegreya-sans-700.woff2', 'font/woff2'],
      ['/polices/OFL-alegreya.txt', 'text/plain; charset=utf-8'], ['/polices/OFL-alegreyasans.txt', 'text/plain; charset=utf-8']] as const) {
      const r = await s.demande('GET', chemin);
      assert.deepEqual([r.statut, r.entetes['content-type']], [200, type], chemin);
      assert.equal(r.entetes['set-cookie'], undefined);
    }
    // Les polices que la feuille de style demande sont celles que le serveur sert, et rien ne vient d'ailleurs.
    const css = (await s.demande('GET', '/pages/pages.css')).texte;
    const urls = [...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
    assert.deepEqual(urls, ['/polices/alegreya-700.woff2', '/polices/alegreya-sans-400.woff2', '/polices/alegreya-sans-700.woff2']);
    assert.ok(!/@import|https?:/.test(css));
    for (const chemin of ['/pages/', '/pages/preparer.html', '/polices/polices.json', '/public/textes/pages.js', '/textes/pages.js', '/index.html',
      '/pages/../src/serveur/pages.ts', '/polices/alegreya-italique-500.woff2']) {
      assert.equal((await s.demande('GET', chemin)).statut, 404, chemin);
    }
    for (const methode of ['POST', 'PUT', 'DELETE', 'OPTIONS']) assert.equal((await s.demande(methode, '/')).statut, 404, methode);
  } finally {
    await s.fin();
  }
});

test('la page publique (N1) : ses mots, typographiés ; le lien vers « Qui, durée, droits » ; ses balises d’aperçu', async () => {
  const m = await lireLesMots();
  const s = await serveur(env());
  try {
    const r = (await s.demande('GET', '/')).texte;
    assert.ok(r.includes(`<h1>Elenchos</h1>`));
    assert.ok(r.includes(echapper(typographier(m.publique.texte))));
    assert.ok(r.includes(echapper(typographier('Elenchos s’installe depuis l’App Store. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé.'))));
    // Avec LIEN_APP_STORE, la page ne nomme jamais TestFlight.
    assert.ok(!r.toLowerCase().includes('testflight'));
    assert.ok(r.includes(`<a class="lien" href="/confidentialite">Qui, durée, droits</a>`));
    assert.deepEqual(adresses(r).mene, ['/confidentialite']);
    assert.ok(r.includes(`<meta property="og:title" content="Elenchos">`));
    // « J'ai déjà un compte » n'a pas de sens sur le web : il n'y est pas.
    assert.ok(!r.includes('compte'));
  } finally {
    await s.fin();
  }
});

test('« Qui, durée, droits » (N6) : le texte de l’application, en entier, ses trois blancs ; en ligne sans eux, 503 ; en local, des blancs visibles', async () => {
  const m = await lireLesMots();
  const s = await serveur(env());
  try {
    const r = (await s.demande('GET', '/confidentialite')).texte;
    assert.ok(r.includes(`<h1>Qui, durée, droits</h1>`));
    // Le texte de l'application (`REGLAGES.n6`, la seule version de N6), en entier, dans son ordre.
    const blancs = { responsable: DROITS.RESPONSABLE, prenom: DROITS.RESPONSABLE_PRENOM, contact: DROITS.RESPONSABLE_CONTACT };
    let depuis = 0;
    for (const ligne of [...m.confidentialite.enBref, ...m.confidentialite.sections.flatMap((x) => [x.titre, ...x.lignes])]) {
      const i = r.indexOf(remplir(ligne, blancs), depuis);
      assert.ok(i > depuis, ligne);
      depuis = i;
    }
    for (const section of m.confidentialite.sections) assert.ok(r.includes(`<h2>${echapper(typographier(section.titre))}</h2>`), section.titre);
    assert.ok(r.includes(`publié à titre personnel par ${DROITS.RESPONSABLE}.`));
    assert.ok(r.includes(`${DROITS.RESPONSABLE_PRENOM} a les clés du jeu`));
    assert.equal(r.split(DROITS.RESPONSABLE_CONTACT).length - 1, 6, 'le contact, partout où N6 le demande (En bref, Qui, Ce qui est gardé, Tes droits, Les textes, Mentions légales : juridique.md, 2.1)');
    // Aucune note de travail, aucun crochet ni blanc restés dans le texte.
    assert.ok(!/\[|\]|\{[a-zA-Z]+\}|UX|Juridique|à vérifier/.test(r.replace(/<[^>]+>/g, '')), 'notes de travail');
    // Les corrections d'UX pour la mise en forme (mots-etape2.md, partie 20) : sans marque de genre.
    for (const bout of ['Tu seras prévenu', 'Si tu t’es connecté', 'celle qui t’a invité']) assert.ok(!r.includes(bout), bout);
    assert.ok(r.includes(echapper(typographier('on te prévient dans le jeu au moins un mois avant.'))));
    // Seul lien : la page publique.
    assert.deepEqual(adresses(r).mene, ['/']);
  } finally {
    await s.fin();
  }
  // En ligne (un conteneur de l'hébergeur), sans un des trois blancs : 503, neutre, comme `GET /api/droits`.
  for (const manque of Object.keys(DROITS)) {
    const enLigne = await creerPages({ config: lireConfig(env({ CONTAINER: 'web-1', [manque]: undefined })), lienAppStore: null });
    const p = enLigne.servir('GET', '/confidentialite');
    assert.deepEqual([p?.statut, p?.corps.toString('utf8')], [503, 'Service indisponible.\n'], manque);
    assert.equal(enLigne.servir('GET', '/')?.statut, 200);
    // Ce que le démarrage nomme dans le journal (F3) : exactement le réglage qui manque, la même règle que le 503.
    assert.deepEqual(blancsDeN6Manquants(lireConfig(env({ CONTAINER: 'web-1', [manque]: undefined }))), [manque]);
  }
  assert.deepEqual(blancsDeN6Manquants(lireConfig(env({ CONTAINER: 'web-1' }))), []);
  assert.equal((await creerPages({ config: lireConfig(env({ CONTAINER: 'web-1' })), lienAppStore: null })).servir('GET', '/confidentialite')?.statut, 200);
  assert.deepEqual(blancsDeN6Manquants(lireConfig(env({ RESPONSABLE: undefined, RESPONSABLE_PRENOM: undefined, RESPONSABLE_CONTACT: undefined }))), [],
    'en local, rien ne manque : des blancs visibles');
  // En local, sans eux : des blancs visibles, comme la carte de consentement.
  const local = await creerPages({ config: lireConfig(env({ RESPONSABLE: undefined, RESPONSABLE_PRENOM: undefined, RESPONSABLE_CONTACT: undefined })), lienAppStore: null });
  const texte = local.servir('GET', '/confidentialite')?.corps.toString('utf8') ?? '';
  for (const blanc of ['[Prénom Nom]', '[Prénom]', '[adresse e-mail]']) assert.ok(texte.includes(blanc), blanc);
});

test('la page d’invitation : les trois gestes et N2, ses balises d’aperçu fixes, sans pseudo ; elle ne lit pas le jeton', async () => {
  const m = await lireLesMots();
  const s = await serveur(env());
  try {
    // Le jeton est après « # » : il n'arrive jamais au serveur. Ce qui suit « ? » n'est pas lu : la même page.
    const r = await s.demande('GET', '/invitation');
    const avecQuestion = await s.demande('GET', '/invitation?lien=trace-q4');
    assert.equal(avecQuestion.texte, r.texte);
    assert.ok(!r.texte.includes('trace-q4'));
    assert.ok(r.texte.includes('<section id="sur-iphone">') && r.texte.includes('<section id="ailleurs" hidden>'));
    assert.ok(r.texte.includes(`<h1>${echapper(typographier(m.horsIphone.titre))}</h1>`));
    assert.ok(r.texte.includes(echapper(typographier(m.horsIphone.sinon))));
    assert.ok(r.texte.includes('<script src="/pages/invitation.js" defer></script>'));
    // La seule navigation hors du site : la page d'Elenchos dans l'App Store (D-075 : plus de TestFlight) ; et le
    // bandeau de Safari, par son numéro.
    assert.deepEqual(adresses(r.texte).mene, [LIEN_AS.adresse]);
    assert.ok(r.texte.includes('<meta name="apple-itunes-app" content="app-id=1234567890">'));
    assert.ok(!r.texte.toLowerCase().includes('testflight'));
    // L'aperçu : les mots de N1, fixes ; aucun pseudo possible, la page ne dépend de rien.
    assert.ok(r.texte.includes(`<meta property="og:title" content="Elenchos">`));
    assert.ok(r.texte.includes(`<meta property="og:description" content="${echapper(typographier(m.apercu.description))}">`));
  } finally {
    await s.fin();
  }
  // Sans LIEN_APP_STORE (avant la publication) : ni bouton ni bandeau ; la phrase de repli si les mots l'ont, sinon le
  // geste 1 tel quel.
  const sans = await creerPages({ config: lireConfig(env()), lienAppStore: null });
  const sansTexte = sans.servir('GET', '/invitation')?.corps.toString('utf8') ?? '';
  assert.deepEqual(adresses(sansTexte).mene, []);
  assert.ok(!sansTexte.includes('apple-itunes-app') && !sansTexte.includes('class="btn1"'));
  assert.ok(sansTexte.includes(echapper(typographier(m.sansApplication.chercher ?? m.sansApplication.testflight))));
  // Tant que l'application n'est pas sur l'App Store, le geste 1 dit qu'elle y arrive bientôt, et ne nomme jamais
  // TestFlight : les proches sur iPhone attendent la sortie (D-098 ; invitation-avant-sortie-ux.md).
  assert.ok(sansTexte.includes(echapper(typographier('Elenchos arrive bientôt sur l’App Store.'))));
  assert.ok(!sansTexte.toLowerCase().includes('testflight'));
  // La page publique aussi (revue de code du 23 décembre 2026, constat 9a) : « arrive bientôt », plus « s'installe
  // depuis l'App Store », qui serait faux, ni TestFlight.
  const sansPublique = sans.servir('GET', '/')?.corps.toString('utf8') ?? '';
  assert.ok(m.publique.invitationTestflight !== undefined);
  assert.ok(sansPublique.includes(echapper(typographier(m.publique.invitationTestflight))));
  assert.ok(!sansPublique.includes(echapper(typographier(m.publique.invitation))));
  assert.ok(!sansPublique.includes('apple-itunes-app') && !sansPublique.toLowerCase().includes('testflight'));
  const avecRepli: MotsDesPages = { ...m, sansApplication: { ...m.sansApplication, chercher: 'Cherche Elenchos dans l’App Store.' } };
  const repli = (await creerPages({ config: lireConfig(env()), lienAppStore: null, mots: avecRepli })).servir('GET', '/invitation')?.corps.toString('utf8') ?? '';
  assert.ok(repli.includes(echapper(typographier('Cherche Elenchos dans l’App Store.'))));
  assert.ok(!repli.includes(echapper(typographier(m.sansApplication.testflight))));
  // Le script ne lit jamais l'adresse de la page, ni ce qu'elle garde ; il n'envoie que la sorte, à notre serveur.
  const script = readFileSync(join(DOSSIER_PAGES, 'invitation.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  for (const interdit of ['location', 'hash', 'URL', 'href', 'document.cookie', 'localStorage', 'sessionStorage', 'indexedDB', 'referrer:']) {
    assert.ok(!script.includes(interdit), interdit);
  }
  assert.deepEqual([...script.matchAll(/fetch\('([^']+)'/g)].map((x) => x[1]), ['/api/compteur']);
  assert.ok(script.includes("JSON.stringify({ sorte })"));
  assert.ok(script.includes("credentials: 'omit'"));
});

test('LIEN_APP_STORE : la forme d’Apple, avec ou sans pays et nom ; absent ou autre chose, signalé par son nom ; LIEN_TESTFLIGHT n’est plus lu', () => {
  assert.deepEqual(lireReglagesPages({ LIEN_APP_STORE: LIEN_AS.adresse }), { lienAppStore: LIEN_AS, manquants: [] });
  assert.deepEqual(lireReglagesPages({ LIEN_APP_STORE: ' https://apps.apple.com/fr/app/elenchos/id1234567890 ' }),
    { lienAppStore: { adresse: 'https://apps.apple.com/fr/app/elenchos/id1234567890', id: '1234567890' }, manquants: [] });
  for (const v of [undefined, '', 'http://apps.apple.com/app/id1234567890', 'https://apps.apple.com/app/id1234567890?x=1',
    'https://exemple.invalid/app/id1234567890', 'https://apps.apple.com/app/id"><script>', 'https://testflight.apple.com/join/AbCd1234']) {
    assert.deepEqual(lireReglagesPages(v === undefined ? {} : { LIEN_APP_STORE: v }), { lienAppStore: null, manquants: ['LIEN_APP_STORE'] }, String(v));
  }
  assert.deepEqual(lireReglagesPages({ LIEN_TESTFLIGHT: 'https://testflight.apple.com/join/AbCd1234' }), { lienAppStore: null, manquants: ['LIEN_APP_STORE'] });
});

test('la page publique : la ligne de contact (`publique.contact`, RESPONSABLE_CONTACT) si les mots l’ont ; le bandeau de Safari avec LIEN_APP_STORE', async () => {
  const m = await lireLesMots();
  const avecContact: MotsDesPages = { ...m, publique: { ...m.publique, contact: 'Une question ? Écris à {contact}.' } };
  const page = async (mots: MotsDesPages, e: NodeJS.ProcessEnv, lien: LienAppStore | null) =>
    (await creerPages({ config: lireConfig(e), lienAppStore: lien, mots })).servir('GET', '/')?.corps.toString('utf8') ?? '';
  const r = await page(avecContact, env({ CONTAINER: 'web-1' }), LIEN_AS);
  assert.ok(r.includes(`<p>${echapper(typographier('Une question ? Écris à '))}${DROITS.RESPONSABLE_CONTACT}.</p>`), r);
  assert.ok(r.includes('<meta name="apple-itunes-app" content="app-id=1234567890">'));
  // En ligne sans le contact : pas de ligne ; sans la clé dans les mots : pas de ligne ; sans le lien : pas de bandeau.
  assert.ok(!(await page(avecContact, env({ CONTAINER: 'web-1', RESPONSABLE_CONTACT: undefined }), null)).includes('Écris à'));
  const sansCle = await page(m, env(), null);
  assert.ok(!sansCle.includes(DROITS.RESPONSABLE_CONTACT) || m.publique.contact !== undefined);
  assert.ok(!sansCle.includes('apple-itunes-app'));
});

test('les gabarits : le texte typographié, les valeurs jamais retouchées, tout échappé', () => {
  assert.equal(remplir('Tenu par {responsable}. Contact : {contact}.', { responsable: 'Ana <b>', contact: "x'y@exemple.invalid" }),
    'Tenu par Ana &lt;b&gt;. Contact\u00a0: x&#39;y@exemple.invalid.');
  assert.equal(remplir('{inconnu} ?', {}), '{inconnu}\u202f?');
  assert.equal(echapper('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
});
