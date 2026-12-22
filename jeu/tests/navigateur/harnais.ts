// Le harnais du navigateur (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.9 et 1.11). Origine : harnais/navigateur.js
// du second essai (le navigateur sans tête, l'outil qui sert lui-même les octets de la page et refuse toute autre
// requête), repris le 20 décembre 2026, le code seulement, réécrit pour l'application :
// - la page embarquée (public/) est servie par le harnais lui-même, à une adresse locale, avec l'adresse du serveur
//   posée à la place de sa marque, comme le fait ios/App/fixer-adresse.sh ; la page et l'API ont la même adresse : le
//   navigateur n'a pas de demande préalable à faire ;
// - les demandes `/api/` et `/dev/` vont à un répondeur du test (une fonction), ou au vrai serveur du jeu (`serveur`),
//   avec l'origine de l'application (`capacitor://localhost`) ; toute autre adresse est refusée et notée : c'est le
//   relevé du réseau (rien ne part ailleurs, P-09) ;
// - le faux pont de Capacitor (faux-pont.js) est posé avant tout script de la page ; rien d'autre n'y est ajouté, et la
//   règle de chargement de la page (CSP) n'est pas contournée ;
// - deux tailles (iPhone 15 et iPhone SE), en clair, en sombre et en palette du soir ; « Réduire les animations » au
//   choix ; Chromium ici, WebKit sur une machine macOS de GitHub (passe-webkit.ts).
// Les vérifications communes à chaque écran (`verifierEcran`) sont celles de l'essai 2 (plan-etape2.md, partie 3) :
// rien ne déborde, le geste principal se voit sans défiler, les zones de toucher font 44 px, chaque bouton a un nom lu
// par VoiceOver, aucun « % » ni classement à l'écran.
//
// Playwright : `playwright-core` 1.63.0, épinglé (package.json), dont le Chromium est le 1243. Les navigateurs ne sont
// pas dans le dépôt : `PLAYWRIGHT_BROWSERS_PATH` dit où ils sont (/opt/pw-browsers sur la machine de l'équipe).
//
// La porte web (D-094 ; docs/etape-6/android-construction.md, partie 2), réglage `porte: 'web'` : un proche qui joue
// dans Chrome, sans application. Pas de faux pont : la page est servie par un petit serveur du harnais, sur une vraie
// adresse locale (`http://localhost:port`, une par page ouverte), comme le serveur du jeu la servira (C1, C2) — la page
// réécrite avec sa table d'import, sa règle de chargement, son manifeste et sa marque de fabrication ; web/ puis
// public/ sous /jouer/ ; sw.js avec sa règle à lui. Le service worker y tourne pour de vrai : il reçoit le message par
// le protocole d'outils de Chromium (`livrerMessage`), l'affiche et prévient `POST /api/recu`. Ce qui n'existe pas ici
// est joué : l'abonnement au service d'envoi de Chrome (`PushManager.subscribe`, qui joindrait Google), la page de Google
// (`reglagesWeb.google` : elle renvoie à /jouer/connexion#code=…, comme le fera le serveur), la fenêtre d'accord de
// Chrome (`reglagesWeb.notifications`), et la page d'invitation du serveur avec VOIE_WEB=oui (`pageInvitationWeb`).
// Tout cela est à remplacer par le vrai serveur à l'intégration (compte rendu de Front-end). Deux tailles : le profil
// « Pixel 7 » et un Android de 360 px.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize, sep } from 'node:path';
import { chromium, devices, webkit, type Browser, type BrowserContext, type Page, type Route } from 'playwright-core';

export const RACINE_PAGE = join(import.meta.dirname, '..', '..', 'public');
/** L'adresse de la page et de l'API dans le harnais : celle que le simulateur accepte aussi (`http://localhost:port`). */
export const ADRESSE = 'http://localhost:8099';
export const ORIGINE_APPLICATION = 'capacitor://localhost';
const FAUX_PONT = readFileSync(join(import.meta.dirname, 'faux-pont.js'), 'utf8');
/** Les vérifications de chaque écran, jouées dans la page (verifier-ecran.js : une fonction, vérifiée avec les types du
 *  navigateur par tsconfig.interface.json). */
const VERIFIER_ECRAN = readFileSync(join(import.meta.dirname, 'verifier-ecran.js'), 'utf8').replace(/^\/\/.*$/gm, '').trim();

export const TAILLES = {
  /** iPhone 15 : 393 × 852 points, écran 3×. */
  iphone15: devices['iPhone 15'],
  /** iPhone SE (2e et 3e générations) : 375 × 667 points, écran 2×. Le plus petit iPhone qu'iOS 15 fait tourner. */
  iphoneSE: devices['iPhone SE'],
  /** La porte web : Pixel 7, 412 × 915, Chrome pour Android. */
  pixel7: devices['Pixel 7'],
  /** La porte web : un Android de 360 px de large (Galaxy S8, 360 × 740), la largeur la plus courante des petits Android. */
  android360: devices['Galaxy S8'],
  /** La porte web : un ordinateur (N2, C2). */
  ordinateur: devices['Desktop Chrome'],
} as const;
export type Taille = keyof typeof TAILLES;
export type Theme = 'clair' | 'sombre' | 'soir';

export type ReglagesPont = {
  appareil?: 'iphone' | 'ipad' | 'mac';
  fabrication?: number;
  jeton?: string | null;
  accord?: 'granted' | 'denied' | 'prompt';
  accordApresDemande?: 'granted' | 'denied';
  connexion?: { issue: 'jeton'; jetonIdentite: string } | { issue: 'annule' } | { issue: 'echec' };
  // Travail 2-11 (faux-pont.js) : la feuille d'Apple de « Tout effacer », la feuille du système (Google), la feuille de
  // partage, et le lien universel qui a lancé l'application.
  autorisation?: { issue: 'code'; codeAutorisation: string } | { issue: 'annule' } | { issue: 'echec' };
  google?: { issue: 'retour'; adresseRetour: string } | { issue: 'annule' } | { issue: 'echec' };
  partage?: 'partage' | 'annule' | 'echec';
  adresseAuLancement?: string | null;
};

/** Une demande vue par le répondeur : la route du contrat (« GET /api/etat »), le corps lu, la session envoyée ; sur la
 *  porte web, aussi les en-têtes qui la disent (`elenchos-porte`, `elenchos-fabrication`, `origin`, `sec-fetch-site`). */
export type Demande = { route: string; corps: unknown; jeton: string | null; entetes?: Readonly<Record<string, string>> };
/** Ce que rend un répondeur : un statut et un corps JSON, ou `null` pour un serveur muet (coupure). */
export type Repondeur = (d: Demande) => { statut: number; corps: unknown } | null | Promise<{ statut: number; corps: unknown } | null>;

export type OptionsPage = {
  taille?: Taille;
  theme?: Theme;
  navigateur?: 'chromium' | 'webkit';
  reduire?: boolean;
  pont?: ReglagesPont;
  /** Le répondeur du test, ou l'adresse d'un vrai serveur du jeu (`http://127.0.0.1:port`). */
  api: Repondeur | { serveur: string };
  /** La porte web : la page de /jouer/, dans Chrome, sans application (voir en tête). Le répondeur seulement. */
  porte?: 'web';
  web?: ReglagesWeb;
};

/** Les réglages de la porte web. */
export type ReglagesWeb = {
  /** L'adresse ouverte en premier, sous l'adresse locale : `/jouer/` par défaut ; `/invitation#lien=…` pour C10. */
  ouvrir?: string;
  /** La fabrication minimale écrite par le serveur dans la page (C1) ; 0 par défaut. */
  fabrication?: number;
  /** La fenêtre d'accord de Chrome : déjà accordé (`accordees`) ; à demander, puis accordé (`a_demander`, par défaut) ou
   *  refusé (`refusees`) ; ou jamais de réponse, la fenêtre réduite à une icône (`muettes`). */
  notifications?: 'accordees' | 'a_demander' | 'refusees' | 'muettes';
  /** La page de Google : elle mène à /jouer/connexion#code={code}, ou à /jouer/connexion sans code (`code: null`). */
  google?: { code: string | null };
  /** Une session déjà ouverte : le jeton, rangé d'avance dans le stockage de l'adresse du jeu. */
  jeton?: string;
};

export type PageOuverte = {
  page: Page;
  contexte: BrowserContext;
  /** Les demandes à l'API, dans l'ordre (« GET /api/etat »). */
  demandes: string[];
  /** Les adresses refusées : tout ce qui ne vient pas de la page ou de l'API. Doit rester vide. */
  refusees: string[];
  /** Les erreurs de la page et de la console. Doit rester vide. */
  erreurs: string[];
  /** La porte web : l'adresse locale de la page (`http://localhost:port`) ; `ADRESSE` sinon. */
  adresse: string;
  /** La porte web : les pages de Google ouvertes (la navigation simulée), dans l'ordre. */
  google: string[];
  fermer(): Promise<void>;
};

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

/** Le navigateur des tests : Chromium, sauf pour la passe WebKit (passe-webkit.ts : `ELENCHOS_NAVIGATEUR=webkit`). */
export const NAVIGATEUR_PAR_DEFAUT: 'chromium' | 'webkit' = process.env.ELENCHOS_NAVIGATEUR === 'webkit' ? 'webkit' : 'chromium';

/** Un navigateur par fichier de test : l'ouvrir coûte une seconde. */
const navigateurs = new Map<string, Promise<Browser>>();
function navigateur(nom: 'chromium' | 'webkit' | 'chromium-web'): Promise<Browser> {
  let b = navigateurs.get(nom);
  if (!b) {
    // Chromium sous Linux arrondit les chasses au pixel quand il applique le hinting ; sans, le rendu des polices
    // embarquées est géométrique, comme sur l'iPhone (repris de l'essai 2). La porte web prend le Chromium entier (le
    // « nouveau » sans tête) : la coquille sans tête refuse l'accord des messages, qu'il faut au service worker.
    b = nom === 'chromium' ? chromium.launch({ args: ['--font-render-hinting=none'] })
      : nom === 'chromium-web' ? chromium.launch({ channel: 'chromium', args: ['--font-render-hinting=none'] }) : webkit.launch();
    navigateurs.set(nom, b);
  }
  return b;
}

export async function fermerLesNavigateurs(): Promise<void> {
  for (const b of navigateurs.values()) await (await b).close();
  navigateurs.clear();
}

/** Les octets d'un fichier de la page ; la page elle-même avec l'adresse du serveur à la place de sa marque. */
function fichierDeLaPage(chemin: string): { corps: Buffer; type: string } | null {
  const relatif = normalize(decodeURIComponent(chemin === '/' ? '/index.html' : chemin)).replace(/^[/\\]+/, '');
  if (relatif.startsWith('..') || relatif.includes(`${sep}..`)) return null;
  try {
    let corps = readFileSync(join(RACINE_PAGE, relatif));
    if (relatif === 'index.html') corps = Buffer.from(corps.toString('utf8').split('__ELENCHOS_SERVEUR__').join(ADRESSE));
    return { corps, type: TYPES[extname(relatif)] ?? 'application/octet-stream' };
  } catch {
    return null;
  }
}

async function versLeServeur(serveur: string, route: Route): Promise<void> {
  const req = route.request();
  const u = new URL(req.url());
  const entetes: Record<string, string> = { origin: ORIGINE_APPLICATION };
  for (const nom of ['authorization', 'content-type', 'elenchos-fabrication']) {
    const v = req.headers()[nom];
    if (v !== undefined) entetes[nom] = v;
  }
  const corps = req.postDataBuffer();
  const r = await fetch(serveur + u.pathname, { method: req.method(), headers: entetes, ...(corps ? { body: corps } : {}), redirect: 'manual' });
  await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') ?? 'application/json' }, body: Buffer.from(await r.arrayBuffer()) });
}

/** Ouvre la page embarquée, comme l'application iPhone l'ouvrirait ; ou, avec `porte: 'web'`, la page de /jouer/. */
export async function ouvrirPage(o: OptionsPage): Promise<PageOuverte> {
  if (o.porte === 'web') return ouvrirPorteWeb(o);
  const appareil = { ...TAILLES[o.taille ?? 'iphone15'] } as Record<string, unknown>;
  delete appareil.defaultBrowserType;
  const contexte = await (await navigateur(o.navigateur ?? NAVIGATEUR_PAR_DEFAUT)).newContext({
    ...appareil, locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: o.theme === 'sombre' ? 'dark' : 'light',
    reducedMotion: o.reduire ? 'reduce' : 'no-preference', serviceWorkers: 'block', acceptDownloads: false,
  });
  const demandes: string[] = [];
  const refusees: string[] = [];
  const erreurs: string[] = [];
  await contexte.route('**/*', async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    if (u.origin !== ADRESSE) {
      refusees.push(`${req.method()} ${u.origin}`);
      return route.abort('blockedbyclient');
    }
    if (u.pathname.startsWith('/api/') || u.pathname.startsWith('/dev/')) {
      const nom = `${req.method()} ${u.pathname}`;
      demandes.push(nom);
      if ('serveur' in o.api) return versLeServeur(o.api.serveur, route);
      const auth = req.headers().authorization;
      let corps: unknown = null;
      try { corps = req.postData() ? JSON.parse(req.postData() ?? '') : null; } catch { corps = null; }
      const r = await o.api({ route: nom, corps, jeton: auth?.startsWith('Bearer ') ? auth.slice(7) : null });
      if (r === null) return route.abort('connectionfailed');
      return route.fulfill({ status: r.statut, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, body: JSON.stringify(r.corps) });
    }
    if (req.method() !== 'GET') return route.abort('blockedbyclient');
    const f = fichierDeLaPage(u.pathname);
    if (f === null) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ status: 200, headers: { 'content-type': f.type }, body: f.corps });
  });
  await contexte.addInitScript({ content: `globalThis.__fauxPontReglages = ${JSON.stringify(o.pont ?? {})};` });
  await contexte.addInitScript({ content: FAUX_PONT });
  const page = await contexte.newPage();
  page.on('pageerror', (e) => erreurs.push(`erreur de la page : ${e.message}`));
  // Une réponse d'erreur du contrat (un 404 `introuvable`, un 409…) fait écrire au navigateur « Failed to load
  // resource » : ce n'est pas une erreur de la page, c'est l'enveloppe d'erreur attendue.
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !m.text().startsWith('Failed to load resource: the server responded with a status of')) {
      erreurs.push(`console (${m.type()}) : ${m.text()}`);
    }
  });
  await page.goto(`${ADRESSE}/index.html`, { waitUntil: 'load' });
  if (o.theme === 'soir') await page.evaluate("document.documentElement.dataset.palette = 'soir'");
  return { page, contexte, demandes, refusees, erreurs, adresse: ADRESSE, google: [], fermer: () => contexte.close() };
}

/** Attend que l'écran nommé soit là (`data-ecran`, posé par composants.js). */
export async function attendreEcran(page: Page, nom: string): Promise<void> {
  await page.waitForSelector(`section.ecran[data-ecran="${nom}"]`, { timeout: 10_000 });
  // Les polices sont prêtes : le rendu final, pas celui des polices de remplacement.
  await page.evaluate('document.fonts.ready.then(() => undefined)');
}

/** Comme `attendreEcran`, l'écran chargé en plus. Plusieurs écrans montrent, le temps de leur lecture au serveur, une
 *  attente qui porte déjà leur nom (`aria-busy="true"` : ecrans/compte.js, entree.js, reglages.js). Pour lire ou vérifier
 *  l'écran lui-même ; `attendreEcran` seul dit seulement qu'on y est arrivé (réparation des tests de l'étape 2). */
export async function attendreEcranCharge(page: Page, nom: string): Promise<void> {
  await page.waitForSelector(`section.ecran[data-ecran="${nom}"]:not(:has([aria-busy="true"]))`, { timeout: 10_000 });
  await page.evaluate('document.fonts.ready.then(() => undefined)');
}

/**
 * Les vérifications communes à chaque écran (repris de l'essai 2) ; rend la liste des défauts, vide si tout va bien :
 * - rien ne déborde à droite (aucun défilement de côté, aucun élément visible au-delà du bord) ;
 * - le geste principal (`data-geste-principal`) se voit en entier sans défiler ;
 * - chaque zone qu'on touche fait au moins 44 × 44 px ;
 * - chaque bouton a un nom lu par VoiceOver (son texte, ou `aria-label`) ;
 * - aucun « % », aucun mot de classement dans le texte visible (§9).
 */
export async function verifierEcran(page: Page): Promise<string[]> {
  return page.evaluate(`(${VERIFIER_ECRAN})()`) as Promise<string[]>;
}

/** Une réponse du contrat, pour les répondeurs des tests : l'enveloppe `Reponse<T>`. */
export function enveloppe<T>(donnees: T, o: { fabricationMinimale?: number; instant?: string; bascule?: string } = {}) {
  return {
    statut: 200,
    corps: {
      ok: true, fabricationMinimale: o.fabricationMinimale ?? 0,
      horloge: { instant: o.instant ?? '2026-12-16T09:00:00.000Z', bascule: o.bascule ?? '2026-12-16T17:00:00.000Z', vitesse: 1 },
      donnees,
    },
  };
}

/** Une erreur du contrat. */
export function erreur(code: string, statut: number) {
  return { statut, corps: { ok: false, fabricationMinimale: 0, horloge: { instant: '2026-12-16T09:00:00.000Z', bascule: '2026-12-16T17:00:00.000Z', vitesse: 1 }, erreur: code } };
}

// ---------------------------------------------------------------------------------------------------------------
// La porte web (réglage `porte: 'web'`)

const RACINE_WEB = join(import.meta.dirname, '..', '..', 'web');
const RACINE_PAGES = join(import.meta.dirname, '..', '..', 'pages');
/** La table d'import de la page de /jouer/ (C1) : `natif.js` mène à `natif-web.js`. */
const TABLE_IMPORT = JSON.stringify({ imports: { '/jouer/natif.js': '/jouer/natif-web.js' } });
/** Les extensions servies sous /jouer/ (C2 : une liste fermée). */
const EXTENSIONS_WEB = new Set(['.js', '.css', '.woff2', '.png', '.webmanifest']);
/** La règle de chargement de sw.js (C2). */
export const CSP_SW = "default-src 'none'; connect-src 'self'";

/**
 * La page de /jouer/ telle que le serveur la servira (C1) : public/index.html, la marque de l'adresse remplie, la table
 * d'import avant le premier module et son empreinte dans `script-src`, le manifeste, la marque de fabrication, et
 * `manifest-src 'self'; worker-src 'self'`. JOUÉ PAR LE HARNAIS : à remplacer par la page du vrai serveur (Back-end).
 */
export function pageDuJeuWeb(adresse: string, fabrication: number): string {
  const empreinte = createHash('sha256').update(TABLE_IMPORT, 'utf8').digest('base64');
  let html = readFileSync(join(RACINE_PAGE, 'index.html'), 'utf8').split('__ELENCHOS_SERVEUR__').join(adresse);
  const remplacer = (avant: string, apres: string) => {
    if (html.split(avant).length !== 2) throw new Error(`index.html : « ${avant} » doit y être une fois`);
    html = html.replace(avant, apres);
  };
  remplacer("script-src 'self';", `script-src 'self' 'sha256-${empreinte}';`);
  remplacer("object-src 'none'\">", "object-src 'none'; manifest-src 'self'; worker-src 'self'\">");
  remplacer('<link rel="stylesheet" href="style.css">',
    `<link rel="manifest" href="/jouer/manifest.webmanifest">\n<meta name="elenchos-fabrication-web" content="${fabrication}">\n<link rel="stylesheet" href="style.css">`);
  remplacer('<script type="module" src="app.js"></script>', `<script type="importmap">${TABLE_IMPORT}</script>\n<script type="module" src="app.js"></script>`);
  return html;
}

/**
 * La page d'invitation du serveur avec VOIE_WEB=oui (C10) : celle d'aujourd'hui (src/serveur/pages.ts, `pageInvitation`),
 * avec les mots de la porte web (`WEB.pages` : l'aperçu sans « sur iPhone », N2 de l'ordinateur) et pages/porte-web.js
 * dans <head>, avant invitation.js. JOUÉ PAR LE HARNAIS : à remplacer par la page du vrai serveur (Back-end).
 */
export async function pageInvitationWeb(): Promise<string> {
  const { lireLesMots, pageInvitation } = await import('../../src/serveur/pages.ts');
  const { WEB } = (await import(new URL('../../public/textes/web.js', import.meta.url).href)) as {
    WEB: { pages: { description: string; ordinateur: { titre: string; ouvrir: string } } };
  };
  const m = await lireLesMots();
  const mots = { ...m, apercu: { ...m.apercu, description: WEB.pages.description },
    horsIphone: { titre: WEB.pages.ordinateur.titre, ouvrir: WEB.pages.ordinateur.ouvrir, sinon: '' } };
  const html = pageInvitation(mots, null).toString('utf8').replace('\n<p></p>\n', '\n');
  const avant = '<script src="/pages/invitation.js" defer></script>';
  if (html.split(avant).length !== 2) throw new Error('page d’invitation : le script attendu manque');
  return html.replace(avant, `<script src="/pages/porte-web.js"></script>\n${avant}`);
}

/** Un fichier de /jouer/ (C2) : web/ d'abord, puis public/ ; une liste fermée d'extensions, rien hors des deux dossiers. */
function fichierWeb(chemin: string): { corps: Buffer; type: string } | null {
  const relatif = normalize(chemin).replace(/^[/\\]+/, '');
  if (relatif === '' || relatif.startsWith('..') || relatif.includes(`${sep}..`) || !EXTENSIONS_WEB.has(extname(relatif))) return null;
  for (const racine of [RACINE_WEB, RACINE_PAGE]) {
    const f = join(racine, relatif);
    if (existsSync(f) && statSync(f).isFile()) return { corps: readFileSync(f), type: TYPES[extname(relatif)] ?? 'application/octet-stream' };
  }
  return null;
}

/** Le corps d'une demande. */
function lireCorps(req: IncomingMessage): Promise<string> {
  return new Promise((rendre, refuser) => {
    let c = '';
    req.setEncoding('utf8');
    req.on('data', (x: string) => { c += x; });
    req.on('end', () => rendre(c));
    req.on('error', refuser);
  });
}

/** Le petit serveur de la porte web : la page, ses fichiers, les pages du serveur, et l'API au répondeur. */
async function serveurWeb(o: { repondeur: Repondeur; fabrication: number; demandes: string[] }): Promise<{ serveur: Server; adresse: string }> {
  let adresse = '';
  const servir = async (req: IncomingMessage, res: ServerResponse) => {
    const brut = req.url ?? '/';
    const methode = req.method ?? 'GET';
    if (brut.includes('?')) { res.writeHead(400); res.end(); return; }
    const chemin = decodeURIComponent(brut);
    if (chemin.startsWith('/api/') || chemin.startsWith('/dev/')) {
      const nom = `${methode} ${chemin}`;
      o.demandes.push(nom);
      const texte = await lireCorps(req);
      let corps: unknown = null;
      try { corps = texte ? JSON.parse(texte) : null; } catch { corps = null; }
      const auth = req.headers.authorization;
      const entetes: Record<string, string> = {};
      for (const n of ['elenchos-porte', 'elenchos-fabrication', 'origin', 'sec-fetch-site', 'referer']) {
        const v = req.headers[n];
        if (typeof v === 'string') entetes[n] = v;
      }
      const r = await o.repondeur({ route: nom, corps, jeton: auth?.startsWith('Bearer ') ? auth.slice(7) : null, entetes });
      if (r === null) { req.socket.destroy(); return; }
      if (r.statut === 204) { res.writeHead(204); res.end(); return; }
      res.writeHead(r.statut, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(JSON.stringify(r.corps));
      return;
    }
    if (methode !== 'GET') { res.writeHead(405); res.end(); return; }
    if (chemin === '/jouer/' || chemin === '/jouer/connexion') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      res.end(pageDuJeuWeb(adresse, o.fabrication));
      return;
    }
    if (chemin === '/invitation') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': CSP_INVITATION_WEB, 'cache-control': 'no-store' });
      res.end(await pageInvitationWeb());
      return;
    }
    if (chemin === '/pages/pages.css' || chemin === '/pages/invitation.js' || chemin === '/pages/porte-web.js') {
      res.writeHead(200, { 'content-type': TYPES[extname(chemin)] ?? 'application/octet-stream' });
      res.end(readFileSync(join(RACINE_PAGES, chemin.slice('/pages/'.length))));
      return;
    }
    if (chemin.startsWith('/jouer/')) {
      const f = fichierWeb(chemin.slice('/jouer/'.length));
      if (f !== null) {
        const entetes: Record<string, string> = { 'content-type': f.type, 'cache-control': 'no-cache' };
        if (chemin === '/jouer/sw.js') entetes['content-security-policy'] = CSP_SW;
        res.writeHead(200, entetes);
        res.end(f.corps);
        return;
      }
    }
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('');
  };
  const serveur = createServer((req, res) => {
    servir(req, res).catch(() => { if (!res.headersSent) res.writeHead(500); res.end(); });
  });
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', () => r()));
  adresse = `http://localhost:${(serveur.address() as AddressInfo).port}`;
  return { serveur, adresse };
}

/** La règle de chargement de la page d'invitation (src/serveur/pages.ts), lue au premier usage. */
let CSP_INVITATION_WEB = '';

/** Les faux du navigateur, posés avant tout script de la page : l'abonnement au service d'envoi de Chrome (qui joindrait
 *  Google), et la fenêtre d'accord de Chrome. `globalThis.__porteWeb` les compte. */
function fauxDuNavigateur(notifications: NonNullable<ReglagesWeb['notifications']>): string {
  return `(() => {
  const compte = globalThis.__porteWeb = { abonnements: 0, desabonnements: 0, demandes: 0, installations: 0 };
  let actuel = null;
  const b64 = (o) => btoa(String.fromCharCode(...o)).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
  if (typeof PushManager !== 'undefined') {
    PushManager.prototype.subscribe = async function (o) {
      const cle = new Uint8Array(o.applicationServerKey);
      const fin = b64(crypto.getRandomValues(new Uint8Array(16)));
      const p256dh = b64(new Uint8Array(65).fill(4));
      const auth = b64(new Uint8Array(16).fill(7));
      const endpoint = 'https://fcm.googleapis.com/fcm/send/' + fin;
      actuel = {
        endpoint, options: { applicationServerKey: cle.buffer, userVisibleOnly: true },
        toJSON: () => ({ endpoint, expirationTime: null, keys: { p256dh, auth } }),
        unsubscribe: async () => { actuel = null; compte.desabonnements += 1; return true; },
      };
      compte.abonnements += 1;
      return actuel;
    };
    PushManager.prototype.getSubscription = async function () { return actuel; };
  }
  const reglage = ${JSON.stringify(notifications)};
  if (reglage !== 'accordees' && typeof Notification !== 'undefined') {
    let etat = 'default';
    Object.defineProperty(Notification, 'permission', { configurable: true, get: () => etat });
    Notification.requestPermission = () => {
      compte.demandes += 1;
      if (reglage === 'muettes') return new Promise(() => {});
      etat = reglage === 'a_demander' ? 'granted' : 'denied';
      return Promise.resolve(etat);
    };
  }
})();`;
}

/** Ouvre la page de la porte web (`porte: 'web'`). */
async function ouvrirPorteWeb(o: OptionsPage): Promise<PageOuverte> {
  if (typeof o.api !== 'function') throw new Error('la porte web se teste avec un répondeur');
  if (CSP_INVITATION_WEB === '') CSP_INVITATION_WEB = (await import('../../src/serveur/pages.ts')).CSP_INVITATION;
  const w = o.web ?? {};
  const demandes: string[] = [];
  const refusees: string[] = [];
  const erreurs: string[] = [];
  const google: string[] = [];
  const { serveur, adresse } = await serveurWeb({ repondeur: o.api, fabrication: w.fabrication ?? 0, demandes });
  const appareil = { ...TAILLES[o.taille ?? 'pixel7'] } as Record<string, unknown>;
  delete appareil.defaultBrowserType;
  const contexte = await (await navigateur('chromium-web')).newContext({
    ...appareil, locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: o.theme === 'sombre' ? 'dark' : 'light',
    reducedMotion: o.reduire ? 'reduce' : 'no-preference', serviceWorkers: 'allow', acceptDownloads: false,
  });
  await contexte.grantPermissions(['notifications'], { origin: adresse });
  // Rien ne part ailleurs que vers l'adresse du jeu ; la page de Google est jouée (elle renvoie au jeu, C6).
  await contexte.route((u) => u.origin !== adresse, async (route) => {
    const u = new URL(route.request().url());
    if (u.origin === 'https://accounts.google.com' && route.request().isNavigationRequest()) {
      google.push(u.href);
      const code = w.google === undefined ? 'g'.repeat(43) : w.google.code;
      const retour = `${adresse}/jouer/connexion${code === null ? '' : `#code=${code}`}`;
      return route.fulfill({ status: 200, headers: { 'content-type': 'text/html; charset=utf-8' },
        body: `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${retour}"><title>Google</title>` });
    }
    refusees.push(`${route.request().method()} ${u.origin}`);
    return route.abort('blockedbyclient');
  });
  await contexte.addInitScript({ content: fauxDuNavigateur(w.notifications ?? 'a_demander') });
  const page = await contexte.newPage();
  page.on('pageerror', (e) => erreurs.push(`erreur de la page : ${e.message}`));
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !m.text().startsWith('Failed to load resource: the server responded with a status of')) {
      erreurs.push(`console (${m.type()}) : ${m.text()}`);
    }
  });
  if (w.jeton !== undefined) {
    // Le stockage de l'adresse du jeu, rempli depuis un fichier de la même adresse, avant la page.
    await page.goto(`${adresse}/jouer/icones/icone-192.png`);
    await page.evaluate(`localStorage.setItem('elenchos.jeton', ${JSON.stringify(w.jeton)})`);
  }
  await page.goto(`${adresse}${w.ouvrir ?? '/jouer/'}`, { waitUntil: 'load' });
  if (o.theme === 'soir') await page.evaluate("document.documentElement.dataset.palette = 'soir'");
  return {
    page, contexte, demandes, refusees, erreurs, adresse, google,
    fermer: async () => {
      await contexte.close();
      await new Promise<void>((r) => serveur.close(() => r()));
    },
  };
}

/**
 * Le message de 18h, livré au service worker de /jouer/ par le protocole d'outils de Chromium (le service d'envoi de
 * Chrome n'est pas joignable ici) ; attend qu'il soit inscrit.
 */
export async function livrerMessage(o: PageOuverte, contenu: unknown): Promise<void> {
  const cdp = await o.contexte.newCDPSession(o.page);
  const portee = `${o.adresse}/jouer/`;
  let id: string | null = null;
  cdp.on('ServiceWorker.workerRegistrationUpdated', (e: { registrations: { registrationId: string; scopeURL: string; isDeleted: boolean }[] }) => {
    for (const r of e.registrations) if (r.scopeURL === portee && !r.isDeleted) id = r.registrationId;
  });
  await cdp.send('ServiceWorker.enable');
  const fin = Date.now() + 10_000;
  while (id === null) {
    if (Date.now() > fin) throw new Error('aucun service worker inscrit à /jouer/');
    await new Promise((r) => setTimeout(r, 50));
  }
  await cdp.send('ServiceWorker.deliverPushMessage', { origin: o.adresse, registrationId: id, data: JSON.stringify(contenu) });
  await cdp.detach();
}

/** Les notifications affichées par le service worker de /jouer/. */
export async function notificationsAffichees(o: PageOuverte): Promise<{ titre: string; texte: string; donnees: unknown }[]> {
  return o.page.evaluate(`navigator.serviceWorker.getRegistration('/jouer/')
    .then((r) => r ? r.getNotifications() : [])
    .then((l) => l.map((n) => ({ titre: n.title, texte: n.body, donnees: n.data })))`) as Promise<{ titre: string; texte: string; donnees: unknown }[]>;
}

/** Le toucher sur la notification, joué dans le service worker lui-même (un `notificationclick` ; Chromium ne laisse pas
 *  toucher une notification ici). */
export async function toucherLaNotification(o: PageOuverte): Promise<void> {
  const sw = o.contexte.serviceWorkers().find((w) => w.url() === `${o.adresse}/jouer/sw.js`);
  if (sw === undefined) throw new Error('aucun service worker à /jouer/sw.js');
  await sw.evaluate(`self.registration.getNotifications().then((l) => {
    if (l.length === 0) throw new Error('aucune notification');
    self.dispatchEvent(new NotificationEvent('notificationclick', { notification: l[0] }));
  })`);
}

/** Chrome propose d'installer l'icône (`beforeinstallprompt`) : un événement joué, dont la fenêtre rend `issue`. */
export async function proposerInstallation(page: Page, issue: 'accepted' | 'dismissed' = 'accepted'): Promise<void> {
  await page.evaluate(`(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true });
    e.prompt = async () => { globalThis.__porteWeb.installations += 1; };
    e.userChoice = Promise.resolve({ outcome: ${JSON.stringify(issue)}, platform: 'web' });
    window.dispatchEvent(e);
  })()`);
}
