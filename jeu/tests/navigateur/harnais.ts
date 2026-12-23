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

import { readFileSync } from 'node:fs';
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

/** Une demande vue par le répondeur : la route du contrat (« GET /api/etat »), le corps lu, la session envoyée. */
export type Demande = { route: string; corps: unknown; jeton: string | null };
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
  /** Facultatif, pour les captures (outils/captures-premier-jour.ts, 23 décembre 2026) : l'écran entier de l'iPhone
   *  (393 × 852 pour l'iPhone 15, 375 × 667 pour l'iPhone SE), à la place de la fenêtre de Safari de `taille`. Les
   *  tests ne s'en servent pas. */
  ecran?: { width: number; height: number };
  /** La densité de l'écran, à la place de celle de l'appareil (« Moi, réduit » et « Ta journée », 23 décembre 2026 :
   *  les captures pour le porteur, en 2×). */
  echelle?: number;
  /** Des remplacements dans un fichier de la page, pour essayer une variante d'une constante du code sans la changer
   *  (« Moi, réduit », 23 décembre 2026 : `VARIANTE_DE_MOI`, ecrans/moi.js). Chaque texte remplacé doit y être une
   *  fois exactement : sinon le fichier ne se sert pas, et le test échoue au lieu d'essayer autre chose. */
  remplacer?: readonly { readonly fichier: string; readonly de: string; readonly par: string }[];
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
  fermer(): Promise<void>;
};

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png',
};

/** Le navigateur des tests : Chromium, sauf pour la passe WebKit (passe-webkit.ts : `ELENCHOS_NAVIGATEUR=webkit`). */
export const NAVIGATEUR_PAR_DEFAUT: 'chromium' | 'webkit' = process.env.ELENCHOS_NAVIGATEUR === 'webkit' ? 'webkit' : 'chromium';

/** Un navigateur par fichier de test : l'ouvrir coûte une seconde. */
const navigateurs = new Map<string, Promise<Browser>>();
function navigateur(nom: 'chromium' | 'webkit'): Promise<Browser> {
  let b = navigateurs.get(nom);
  if (!b) {
    // Chromium sous Linux arrondit les chasses au pixel quand il applique le hinting ; sans, le rendu des polices
    // embarquées est géométrique, comme sur l'iPhone (repris de l'essai 2).
    b = (nom === 'chromium' ? chromium.launch({ args: ['--font-render-hinting=none'] }) : webkit.launch());
    navigateurs.set(nom, b);
  }
  return b;
}

export async function fermerLesNavigateurs(): Promise<void> {
  for (const b of navigateurs.values()) await (await b).close();
  navigateurs.clear();
}

/** Les octets d'un fichier de la page ; la page elle-même avec l'adresse du serveur à la place de sa marque ; un fichier
 *  avec les remplacements du test (`OptionsPage.remplacer`). */
function fichierDeLaPage(chemin: string, remplacer: OptionsPage['remplacer'] = []): { corps: Buffer; type: string } | null {
  const relatif = normalize(decodeURIComponent(chemin === '/' ? '/index.html' : chemin)).replace(/^[/\\]+/, '');
  if (relatif.startsWith('..') || relatif.includes(`${sep}..`)) return null;
  try {
    let corps = readFileSync(join(RACINE_PAGE, relatif));
    if (relatif === 'index.html') corps = Buffer.from(corps.toString('utf8').split('__ELENCHOS_SERVEUR__').join(ADRESSE));
    for (const r of remplacer.filter((x) => normalize(x.fichier) === relatif)) {
      const texte = corps.toString('utf8');
      if (texte.split(r.de).length !== 2) return null;
      corps = Buffer.from(texte.replace(r.de, r.par));
    }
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

/** Ouvre la page embarquée, comme l'application iPhone l'ouvrirait. */
export async function ouvrirPage(o: OptionsPage): Promise<PageOuverte> {
  const appareil = { ...TAILLES[o.taille ?? 'iphone15'] } as Record<string, unknown>;
  delete appareil.defaultBrowserType;
  if (o.ecran) { appareil.viewport = o.ecran; appareil.screen = o.ecran; }
  const contexte = await (await navigateur(o.navigateur ?? NAVIGATEUR_PAR_DEFAUT)).newContext({
    ...appareil, ...(o.echelle === undefined ? {} : { deviceScaleFactor: o.echelle }),
    locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: o.theme === 'sombre' ? 'dark' : 'light',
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
    const f = fichierDeLaPage(u.pathname, o.remplacer);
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
  return { page, contexte, demandes, refusees, erreurs, fermer: () => contexte.close() };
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

/** La frise du jour d'Aujourd'hui (23 décembre 2026 ; public/composants.js, `repere`) : la classe de chaque station, ce
 *  qui est écrit dans chaque rond (« 1 », « 2 », « – », vide pour la coche et pour 18h), et la phrase que lit
 *  VoiceOver, ses espaces ramenées à de simples espaces : celle de l'image (`role="img"`), qui ne contient que les
 *  stations. null s'il n'y a pas de frise à l'écran. */
export async function lireFrise(page: Page): Promise<{ stations: string[]; ronds: string[]; lu: string } | null> {
  const frise = page.locator('section.ecran .frise');
  if ((await frise.count()) === 0) return null;
  const image = frise.locator(':scope > [role="img"]');
  return {
    stations: await image.locator('.station').evaluateAll((l) => l.map((e) => e.className)),
    ronds: await image.locator('.rond-etape').evaluateAll((l) => l.map((e) => e.textContent ?? '')),
    lu: ((await image.getAttribute('aria-label')) ?? '').replace(/\s+/g, ' '),
  };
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
