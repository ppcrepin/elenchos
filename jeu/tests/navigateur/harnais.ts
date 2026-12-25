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
// dans Chrome, sans application. Pas de faux pont : la page est celle du serveur du jeu, sur une vraie adresse locale
// (`http://localhost:port`), en deux modes :
// - `api: { serveur }` : le vrai serveur du jeu, réglage VOIE_WEB allumé, à cette adresse, qui est aussi son adresse
//   publique. Le navigateur lui parle directement : la page, ses fichiers, l'invitation, le retour de Google et l'API ;
// - `api: répondeur` : un petit serveur du harnais, une adresse par page ouverte, qui sert la page, ses fichiers et la
//   page d'invitation par les modules du vrai serveur (src/serveur/porte-web.ts et pages.ts, réglage allumé), avec ses
//   en-têtes ; seule l'API va au répondeur du test.
// Le service worker y tourne pour de vrai : il reçoit le message par le protocole d'outils de Chromium (`livrerMessage`),
// l'affiche et prévient `POST /api/recu`. Trois choses seulement sont jouées, faute de Google et de Chrome pour Android
// ici : l'abonnement au service d'envoi de Chrome (`PushManager.subscribe`, qui joindrait Google ; avec de vraies clés
// P-256 si le test les donne, `reglagesWeb.abonnement`), la page de connexion de Google (`reglagesWeb.google` : elle
// renvoie au jeu, par le formulaire de Google avec le vrai serveur), et la fenêtre d'accord de Chrome
// (`reglagesWeb.notifications`). Deux tailles : le profil « Pixel 7 » et un Android de 360 px.

import { readFileSync } from 'node:fs';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize, sep } from 'node:path';
import { chromium, devices, webkit, type Browser, type BrowserContext, type Page, type Route } from 'playwright-core';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerPorteWeb } from '../../src/serveur/porte-web.ts';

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
  /** iPhone SE de première génération, celui du profil « iPhone SE » de Playwright : 320 × 568 points, écran 2×. Le
   *  plus petit iPhone qu'iOS 15, la version minimale de l'application, fait tourner (l'iPhone SE de 2e et 3e
   *  générations fait 375 × 667 : profil « iPhone SE (3rd gen) »). */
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
  /** Le temps d'une écriture du trousseau, en millisecondes (faux-pont.js). */
  ecritureLente?: number;
  /** L'écriture du trousseau échoue, après ce temps (faux-pont.js). */
  ecritureRefusee?: boolean;
};

/** Une demande vue par le répondeur : la route du contrat (« GET /api/etat »), le corps lu, la session envoyée ; sur la
 *  porte web, aussi les en-têtes qui la disent (`elenchos-porte`, `elenchos-fabrication`, `elenchos-ecrans`, `origin`,
 *  `sec-fetch-site`). */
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
  /** Facultatif, pour les captures (outils/captures-premier-jour.ts, 23 décembre 2026) : l'écran entier de l'iPhone
   *  (393 × 852 pour l'iPhone 15, 375 × 667 pour l'iPhone SE), à la place de la fenêtre de Safari de `taille`. Les
   *  tests ne s'en servent pas. Pas avec `porte: 'web'` (refusé, voir `ouvrirPage`). */
  ecran?: { width: number; height: number };
  /** L'horloge simulée de Playwright, posée avant le chargement de la page : le temps y coule comme d'habitude, et le test
   *  l'avance d'un coup (`page.clock.runFor`), au lieu d'attendre une minuterie en temps réel. */
  horloge?: boolean;
  /** La densité de l'écran, à la place de celle de l'appareil (« Moi, réduit » et « Ta journée », 23 décembre 2026 :
   *  les captures pour le porteur, en 2×). Pas avec `porte: 'web'`. */
  echelle?: number;
  /** Des remplacements dans un fichier de la page, pour essayer une variante d'une constante du code sans la changer
   *  (« Moi, réduit », 23 décembre 2026 : `VARIANTE_DE_MOI`, ecrans/moi.js). Chaque texte remplacé doit y être une
   *  fois exactement : sinon le fichier ne se sert pas, et le test échoue au lieu d'essayer autre chose. Pas avec
   *  `porte: 'web'` : la page de /jouer/ est servie par les modules du vrai serveur, sans remplacement. */
  remplacer?: readonly { readonly fichier: string; readonly de: string; readonly par: string }[];
  /** La porte web : la page de /jouer/, dans Chrome, sans application (voir en tête), au vrai serveur ou au répondeur. */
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
   *  refusé (`refusees`) ; ou jamais de réponse, la fenêtre réduite à une icône (`muettes`) ; ou une réponse que le test
   *  donne quand il veut (`retenues`) : `repondreALAccord(page, 'granted' | 'denied' | 'default')`. « default » est la
   *  réponse du bandeau de Chrome 155 ignoré (recherche, chrome-depuis-l-icone-notifications.md, 1.4). */
  notifications?: 'accordees' | 'a_demander' | 'refusees' | 'muettes' | 'retenues';
  /** La fenêtre de l'icône de l'écran d'accueil, sans barre d'adresse : `matchMedia('(display-mode: standalone)')` y
   *  répond vrai (natif-web.js, `depuisLIcone`). Chromium n'émule pas ce mode (essayé par son protocole,
   *  `Emulation.setEmulatedMedia`, le 24 décembre 2026 : accepté, sans effet) : le faux le pose avant la page. */
  depuisLIcone?: boolean;
  /** Une porte web sans `depuisLIcone` dans ses gestes (`PorteWeb`), comme le natif-web.js d'avant : la page reçoit
   *  /jouer/natif-web.js sans lui (revue de la phase 5 du lot 7 écrans, remarque 7 ; public/ecrans/reglages.js,
   *  `refusDuNavigateur`). La fonction reste dans le module, qui s'en sert lui-même. */
  sansDepuisLIcone?: boolean;
  /** La page de Google. Avec le répondeur : elle mène à /jouer/connexion#code={code}, ou à /jouer/connexion sans code
   *  (`code: null`), comme le serveur. Avec le vrai serveur : elle lit l'adresse que le serveur a faite (`state`, `nonce`,
   *  `redirect_uri`), demande au test le code à rendre (`preparer`, qui le donne au faux Google du serveur ; null : le
   *  joueur a refusé ; `{ state, code }` : un autre état, celui d'une connexion perdue), et le poste au serveur, comme
   *  Google (`response_mode=form_post`). */
  google?: { code: string | null }
    | { preparer: (q: { state: string; nonce: string }) => string | null | { state: string; code: string | null } };
  /** Une session déjà ouverte : le jeton, rangé d'avance dans le stockage de l'adresse du jeu. */
  jeton?: string;
  /** D'autres clés rangées d'avance dans ce stockage (la marque du garde-fou d'une version passée, par exemple). */
  stockage?: Record<string, string>;
  /** L'agent du navigateur, à la place de celui de l'appareil : la fenêtre intégrée d'une messagerie, Firefox. */
  agent?: string;
  /** L'abonnement que rend le faux `PushManager.subscribe` : de vraies clés P-256 (tests/socle/aides-porte-web.ts,
   *  `fauxNavigateur`), pour que le vrai serveur les accepte et que le test déchiffre le message. Sans lui, des clés
   *  inventées, que seul le répondeur accepte. */
  abonnement?: { adresse: string; cles: { p256dh: string; auth: string } };
  /** Le retrait de l'abonnement (`unsubscribe`) ne répond jamais : un réseau qui hésite. Il est compté quand même. */
  desabonnementMuet?: boolean;
  /** Les pages de ce contexte n'entendent pas l'événement `storage` (porte-web.test.ts, `deuxPages`) : un écouteur posé
   *  avant chaque page, le premier à la cible, l'arrête. */
  sourdeAuStockage?: boolean;
  /** Un `natif-web.js` d'une version passée, qui n'a pas encore ces gestes : le chevauchement d'une mise en ligne, où une
   *  page prend les écrans d'après avec le pont d'avant (revue des corrections de l'intégration 1, constat A). Le vrai
   *  fichier est servi, ces gestes retirés de `PORTE_WEB` au chargement. Un nom que le pont d'aujourd'hui n'a pas fait
   *  lever le fichier : la page ne se dessine pas, et le test échoue au lieu d'essayer autre chose. Une liste vide, qui
   *  ne retirerait rien, est refusée avant d'ouvrir quoi que ce soit (revue du troisième tour, remarque 4). */
  sansLesGestes?: readonly string[];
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
  /** La porte web : les en-têtes de chaque demande à l'API, dans l'ordre de `demandes` (le vrai serveur ; le répondeur
   *  les reçoit dans `Demande.entetes`). */
  entetes: Record<string, string>[];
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

/** Les options de la seule page embarquée : la porte web ne les lit pas. */
const HORS_PORTE_WEB = ['remplacer', 'ecran', 'echelle'] as const;

/** Ouvre la page embarquée, comme l'application iPhone l'ouvrirait ; ou, avec `porte: 'web'`, la page de /jouer/. Une
 *  option de la seule page embarquée avec `porte: 'web'` est refusée avant d'ouvrir quoi que ce soit : ignorée, elle
 *  ferait passer un test qui n'a pas essayé ce qu'il croit (revue de code de l'intégration du 24 décembre 2026,
 *  constat 4). */
export async function ouvrirPage(o: OptionsPage): Promise<PageOuverte> {
  if (o.porte === 'web') {
    const ignorees = HORS_PORTE_WEB.filter((nom) => o[nom] !== undefined);
    if (ignorees.length > 0) throw new Error(`harnais : ${ignorees.join(', ')} ne vaut pas avec porte: 'web'`);
    return ouvrirPorteWeb(o);
  }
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
  if (o.horloge) await page.clock.install();
  await page.goto(`${ADRESSE}/index.html`, { waitUntil: 'load' });
  if (o.theme === 'soir') await page.evaluate("document.documentElement.dataset.palette = 'soir'");
  return { page, contexte, demandes, refusees, erreurs, adresse: ADRESSE, google: [], entetes: [], fermer: () => contexte.close() };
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

// ---------------------------------------------------------------------------------------------------------------
// La porte web (réglage `porte: 'web'`)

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

/** Le petit serveur de la porte web, avec un répondeur : la page, ses fichiers et les pages du serveur par les modules du
 *  vrai serveur (porte-web.ts, pages.ts, réglage VOIE_WEB allumé), écrits avec les en-têtes de serveur.ts ; l'API au
 *  répondeur. */
async function serveurWeb(o: { repondeur: Repondeur; fabrication: number; demandes: string[] }): Promise<{ serveur: Server; adresse: string }> {
  let adresse = '';
  let porte: ReturnType<typeof creerPorteWeb> | null = null;
  const pages = await creerPages({ config: { enLigne: false, responsable: null, prenom: null, contact: null }, lienAppStore: null, porteWeb: true });
  /** Les en-têtes de serveur.ts (`entetesCommuns`), puis la règle de chargement de la réponse. */
  const ecrire = (res: ServerResponse, methode: string, r: { statut: number; type: string | null; csp: string; corps: Buffer; entetes?: Record<string, string> }) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', r.csp);
    for (const [nom, valeur] of Object.entries(r.entetes ?? {})) res.setHeader(nom, valeur);
    res.writeHead(r.statut, r.type === null ? {} : { 'Content-Type': r.type, 'Content-Length': String(r.corps.length) });
    res.end(methode === 'HEAD' || r.corps.length === 0 ? undefined : r.corps);
  };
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
      for (const n of ['elenchos-porte', 'elenchos-fabrication', 'elenchos-ecrans', 'origin', 'sec-fetch-site', 'referer']) {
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
    const etiquette = req.headers['if-none-match'];
    const web = porte?.servir(methode, chemin, false, typeof etiquette === 'string' ? etiquette : undefined) ?? null;
    if (web !== null) { ecrire(res, methode, web); return; }
    const page = pages.servir(methode, chemin);
    if (page !== null) { ecrire(res, methode, page); return; }
    res.writeHead(404);
    res.end();
  };
  const serveur = createServer((req, res) => {
    servir(req, res).catch(() => { if (!res.headersSent) res.writeHead(500); res.end(); });
  });
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', () => r()));
  adresse = `http://localhost:${(serveur.address() as AddressInfo).port}`;
  // La page est réécrite pour cette adresse, qui est l'adresse publique du serveur joué (C1).
  porte = creerPorteWeb({ config: { adressePublique: adresse, fabricationMinimale: o.fabrication, vapid: null } });
  return { serveur, adresse };
}

/** Les faux du navigateur, posés avant tout script de la page : l'abonnement au service d'envoi de Chrome (qui joindrait
 *  Google), et la fenêtre d'accord de Chrome. `globalThis.__porteWeb` les compte, et garde la clé d'envoi reçue (`cle`). */
function fauxDuNavigateur(notifications: NonNullable<ReglagesWeb['notifications']>, abonnement: ReglagesWeb['abonnement'] | undefined, muet: boolean): string {
  return `(() => {
  const compte = globalThis.__porteWeb = { abonnements: 0, desabonnements: 0, demandes: 0, installations: 0, cle: null, repondre: null };
  const donne = ${JSON.stringify(abonnement ?? null)};
  const muet = ${JSON.stringify(muet)};
  let actuel = null;
  const b64 = (o) => btoa(String.fromCharCode(...o)).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
  if (typeof PushManager !== 'undefined') {
    PushManager.prototype.subscribe = async function (o) {
      const cle = new Uint8Array(o.applicationServerKey);
      compte.cle = b64(cle);
      const fin = b64(crypto.getRandomValues(new Uint8Array(16)));
      const p256dh = donne ? donne.cles.p256dh : b64(new Uint8Array(65).fill(4));
      const auth = donne ? donne.cles.auth : b64(new Uint8Array(16).fill(7));
      const endpoint = donne ? donne.adresse : 'https://fcm.googleapis.com/fcm/send/' + fin;
      actuel = {
        endpoint, options: { applicationServerKey: cle.buffer, userVisibleOnly: true },
        toJSON: () => ({ endpoint, expirationTime: null, keys: { p256dh, auth } }),
        unsubscribe: async () => {
          compte.desabonnements += 1;
          if (muet) return new Promise(() => {});
          actuel = null;
          return true;
        },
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
      if (reglage === 'retenues') {
        return new Promise((r) => { compte.repondre = (x) => { etat = x; compte.repondre = null; r(x); }; });
      }
      etat = reglage === 'a_demander' ? 'granted' : 'denied';
      return Promise.resolve(etat);
    };
  }
})();`;
}

/** Échappe un texte pour un attribut HTML. */
const attribut = (x: string) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Ouvre la page de la porte web (`porte: 'web'`), au vrai serveur (`api: { serveur }`) ou au répondeur. */
async function ouvrirPorteWeb(o: OptionsPage): Promise<PageOuverte> {
  const w = o.web ?? {};
  if (w.sansLesGestes !== undefined && w.sansLesGestes.length === 0) throw new Error('harnais : sansLesGestes vide ne retire rien');
  const demandes: string[] = [];
  const entetes: Record<string, string>[] = [];
  const refusees: string[] = [];
  const erreurs: string[] = [];
  const google: string[] = [];
  const reel = typeof o.api === 'function' ? null : o.api.serveur;
  const joue = reel === null ? await serveurWeb({ repondeur: o.api as Repondeur, fabrication: w.fabrication ?? 0, demandes }) : null;
  const adresse = reel ?? (joue as { adresse: string }).adresse;
  const appareil = { ...TAILLES[o.taille ?? 'pixel7'] } as Record<string, unknown>;
  delete appareil.defaultBrowserType;
  if (w.agent !== undefined) appareil.userAgent = w.agent;
  const contexte = await (await navigateur('chromium-web')).newContext({
    ...appareil, locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: o.theme === 'sombre' ? 'dark' : 'light',
    reducedMotion: o.reduire ? 'reduce' : 'no-preference', serviceWorkers: 'allow', acceptDownloads: false,
  });
  await contexte.grantPermissions(['notifications'], { origin: adresse });
  // Au vrai serveur, le relevé des demandes à l'API (celles du service worker comprises) est fait ici.
  if (reel !== null) {
    contexte.on('request', (req) => {
      const u = new URL(req.url());
      if (u.origin !== adresse || !(u.pathname.startsWith('/api/') || u.pathname.startsWith('/dev/'))) return;
      demandes.push(`${req.method()} ${u.pathname}`);
      const e: Record<string, string> = {};
      entetes.push(e);
      void req.allHeaders().then((h) => {
        for (const n of ['elenchos-porte', 'elenchos-fabrication', 'elenchos-ecrans', 'origin', 'sec-fetch-site', 'authorization']) if (h[n] !== undefined) e[n] = h[n];
      });
    });
  }
  // Rien ne part ailleurs que vers l'adresse du jeu ; la page de Google est jouée (elle renvoie au jeu, C6).
  await contexte.route((u) => u.origin !== adresse, async (route) => {
    const u = new URL(route.request().url());
    if (u.origin === 'https://accounts.google.com' && route.request().isNavigationRequest()) {
      google.push(u.href);
      const g = w.google;
      if (g !== undefined && 'preparer' in g) {
        // Le vrai serveur : le formulaire que Google poste à l'adresse de retour (`response_mode=form_post`).
        const q = u.searchParams;
        const rendu = g.preparer({ state: q.get('state') ?? '', nonce: q.get('nonce') ?? '' });
        const { state, code } = rendu !== null && typeof rendu === 'object' ? rendu : { state: q.get('state') ?? '', code: rendu };
        const champs = code === null ? { error: 'access_denied', state } : { code, state, scope: 'openid' };
        const entrees = Object.entries(champs).map(([k, v]) => `<input type="hidden" name="${k}" value="${attribut(v)}">`).join('');
        return route.fulfill({ status: 200, headers: { 'content-type': 'text/html; charset=utf-8' },
          body: `<!doctype html><meta charset="utf-8"><title>Google</title><form method="post" action="${attribut(q.get('redirect_uri') ?? '')}">${entrees}</form><script>document.forms[0].submit()</script>` });
      }
      const code = g === undefined ? 'g'.repeat(43) : 'code' in g ? g.code : null;
      const retour = `${adresse}/jouer/connexion${code === null ? '' : `#code=${code}`}`;
      return route.fulfill({ status: 200, headers: { 'content-type': 'text/html; charset=utf-8' },
        body: `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${retour}"><title>Google</title>` });
    }
    refusees.push(`${route.request().method()} ${u.origin}`);
    return route.abort('blockedbyclient');
  });
  if (w.sansLesGestes !== undefined) {
    const noms = JSON.stringify(w.sansLesGestes);
    await contexte.route((u) => u.origin === adresse && u.pathname === '/jouer/natif-web.js', async (route) => {
      const r = await route.fetch();
      const corps = await r.text();
      const debut = 'const PORTE_WEB = Object.freeze({';
      if (corps.split(debut).length !== 2) {
        erreurs.push(`harnais : « ${debut} » doit être une fois exactement dans natif-web.js`);
        return route.fulfill({ status: 500, body: '' });
      }
      // `Object.freeze({ … });` devient `((o) => { … })({ … });` : la fin du fichier ne change pas.
      const retire = `const PORTE_WEB = ((o) => { for (const n of ${noms}) { if (!(n in o)) throw new Error('harnais : pas de geste ' + n); delete o[n]; } return Object.freeze(o); })({`;
      return route.fulfill({ response: r, body: corps.replace(debut, retire) });
    });
  }
  await contexte.addInitScript({ content: fauxDuNavigateur(w.notifications ?? 'a_demander', w.abonnement, w.desabonnementMuet === true) });
  if (w.depuisLIcone) {
    await contexte.addInitScript({ content: `(() => {
  const vrai = window.matchMedia.bind(window);
  window.matchMedia = (q) => {
    const r = vrai(q);
    if (String(q).replace(/\\s+/g, '') !== '(display-mode:standalone)') return r;
    return Object.create(r, { matches: { value: true }, media: { value: String(q) } });
  };
})();` });
  }
  if (w.sourdeAuStockage) await contexte.addInitScript({ content: "addEventListener('storage', (e) => e.stopImmediatePropagation(), true)" });
  if (w.sansDepuisLIcone) {
    const de = 'horsDeChrome, depuisLIcone, icone: ICONE,';
    await contexte.route((u) => u.origin === adresse && u.pathname === '/jouer/natif-web.js', async (route) => {
      const r = await route.fetch();
      const texte = await r.text();
      // Le texte remplacé y est une fois exactement : sinon rien ne se sert, et le test échoue.
      if (texte.split(de).length !== 2) return route.abort('failed');
      return route.fulfill({ response: r, body: texte.replace(de, 'horsDeChrome, icone: ICONE,') });
    });
  }
  const page = await contexte.newPage();
  const rangees = { ...(w.jeton === undefined ? {} : { 'elenchos.jeton': w.jeton }), ...w.stockage };
  if (Object.keys(rangees).length > 0) {
    // Le stockage de l'adresse du jeu, rempli depuis un fichier de la même adresse, avant la page. L'image, ouverte comme
    // une page, reçoit la règle de chargement du serveur (rien n'y est permis) : Chromium écrit alors à la console qu'il
    // n'a pas pu poser le style de sa visionneuse. Ce n'est pas la page du jeu : la console n'est écoutée qu'après.
    await page.goto(`${adresse}/jouer/icones/icone-192.png`);
    for (const [cle, valeur] of Object.entries(rangees)) await page.evaluate(`localStorage.setItem(${JSON.stringify(cle)}, ${JSON.stringify(valeur)})`);
  }
  page.on('pageerror', (e) => erreurs.push(`erreur de la page : ${e.message}`));
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !m.text().startsWith('Failed to load resource: the server responded with a status of')) {
      erreurs.push(`console (${m.type()}) : ${m.text()}`);
    }
  });
  await page.goto(`${adresse}${w.ouvrir ?? '/jouer/'}`, { waitUntil: 'load' });
  if (o.theme === 'soir') await page.evaluate("document.documentElement.dataset.palette = 'soir'");
  return {
    page, contexte, demandes, refusees, erreurs, adresse, google, entetes,
    fermer: async () => {
      await contexte.close();
      if (joue !== null) await new Promise<void>((r) => joue.serveur.close(() => r()));
    },
  };
}

/**
 * Le message de 18h, livré au service worker de /jouer/ par le protocole d'outils de Chromium (le service d'envoi de
 * Chrome n'est pas joignable ici) ; attend qu'il soit inscrit.
 */
export async function livrerMessage(o: PageOuverte, contenu: unknown): Promise<void> {
  // Un texte (le message déchiffré tel que le serveur l'a écrit) part tel quel ; un objet, en JSON.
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
  await cdp.send('ServiceWorker.deliverPushMessage', { origin: o.adresse, registrationId: id, data: typeof contenu === 'string' ? contenu : JSON.stringify(contenu) });
  await cdp.detach();
}

/** La réponse de la fenêtre d'accord, avec `notifications: 'retenues'` : attend que la page l'ait demandée, puis la donne. */
export async function repondreALAccord(page: Page, etat: 'granted' | 'denied' | 'default'): Promise<void> {
  await page.waitForFunction('typeof globalThis.__porteWeb.repondre === "function"');
  await page.evaluate(`globalThis.__porteWeb.repondre(${JSON.stringify(etat)})`);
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
