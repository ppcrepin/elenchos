// La porte web : le jeu dans un navigateur, à l'adresse `/jouer/` (D-094, 22 décembre 2026 ; CONTRAT.md, partie 12,
// C1, C2 et C9 ; docs/etape-6/android-construction.md). Un proche qui n'a pas d'iPhone joue dans Chrome, avec
// l'interface même de l'application (`jeu/public/`), et les quelques fichiers propres au navigateur (`jeu/web/` :
// `natif-web.js`, `sw.js`, le manifeste, les icônes), écrits par Front-end.
//
// Montée par principal.ts seulement si VOIE_WEB vaut « oui » ; réglage éteint, aucune de ces adresses n'existe : elles
// répondent comme une adresse inconnue (404 sans corps), et le journal les écrit « (autre) » (serveur.ts).
//
// C1. LA PAGE. `GET /jouer/` et `GET /jouer/connexion` (le retour de Google, C6) servent `jeu/public/index.html`,
// réécrit une fois, au démarrage, sans toucher au fichier :
// - la marque de l'adresse (`__ELENCHOS_SERVEUR__`, deux fois : la règle de chargement et `elenchos-serveur`) remplie
//   avec l'adresse publique, comme le fait le harnais des tests du navigateur ;
// - juste avant le premier script, le manifeste (`/jouer/manifest.webmanifest`), la marque `elenchos-fabrication-web`
//   (le numéro de fabrication minimal en vigueur : la page l'envoie dans `Elenchos-Fabrication`, C3), la marque
//   `elenchos-version-web` (la version de la porte, `versionDeLaPorte` : l'empreinte de tout ce qu'elle sert, qui
//   change dès qu'un fichier change ; le garde-fou du message de 18h y lit « la version suivante », web/natif-web.js),
//   et une table d'import qui mène `/jouer/natif.js` à `/jouer/natif-web.js` : l'interface importe `./natif.js` ; dans le
//   navigateur, c'est la version web qui répond, sans que `natif.js` change. Elle mène de même `/jouer/textes/web.js`
//   (dans l'application, un module vide) à `/jouer/textes-web.js`, les mots du navigateur : ils vivent dans `jeu/web/`,
//   hors de ce que l'application embarque (D-094, point 2 ; revue de la fusion, constat 6) ;
// - la règle de chargement de la page, celle de `index.html` telle quelle, plus l'empreinte de la table d'import dans
//   `script-src`, `manifest-src 'self'` et `worker-src 'self'`. La même règle part aussi en en-tête, avec
//   `frame-ancestors 'none'` (qu'une règle écrite dans la page ne peut pas porter) : les deux s'appliquent ensemble.
// Une page qui n'a pas la forme attendue (pas exactement deux marques, pas exactement une règle de chargement, pas de
// `script-src`, pas de script) fait lever `PorteWebImpossible` : principal.ts l'écrit au journal et le jeu démarre sans
// la porte web, comme réglage éteint. L'application de l'iPhone n'en dépend jamais.
//
// C2. LES FICHIERS. `GET /jouer/<chemin>` sert `jeu/web/<chemin>` s'il existe, sinon `jeu/public/<chemin>`, lus une
// fois au démarrage (un fichier ajouté ensuite n'existe pas avant le redémarrage). Seulement une liste fermée
// d'extensions (`TYPES`) ; des noms faits de lettres, de chiffres, de « - », « _ » et « . », jamais un nom qui commence
// par « . » (ni `..`, ni fichier caché) ; aucune liste de dossier ; rien après « ? » (P-08 : 404, sans lire). Une page
// HTML n'est servie que par les deux adresses de C1. `/jouer/sw.js`, le service worker, a sa propre règle :
// `default-src 'none'; connect-src 'self'` (il prévient `POST /api/recu`, rien d'autre). Ni le serveur ni la page ne
// lisent l'agent du navigateur (User-Agent) : c'est le script de la page qui choisit ce qu'il montre sur un iPhone ou
// un ordinateur (C2, Front-end).
// Les fichiers et la page partent avec `Cache-Control: no-cache` et une empreinte (`ETag`) : le navigateur les garde,
// mais redemande à chaque ouverture si le fichier a changé (304 sinon). Rien de personnel n'y est jamais : ce sont les
// fichiers du jeu, les mêmes pour tous. Les échanges (`/api/`) restent `no-store`.
//
// C9. LA PAGE DES CLÉS (`GET /preparer-message`, preparer-message.ts) : seulement tant que les deux clés VAPID ne sont
// pas lues.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import type { Config } from './config.ts';
import type { Route } from './journal.ts';
import { DOSSIER_PUBLIC } from './pages.ts';
import { CSP_PREPARER_MESSAGE, pagePreparerMessage } from './preparer-message.ts';

/** Le dossier des fichiers propres au navigateur (Front-end) : `natif-web.js`, `sw.js`, le manifeste, les icônes. */
export const DOSSIER_WEB = join(import.meta.dirname, '..', '..', 'web');
/** La racine de la porte web. */
export const RACINE_WEB = '/jouer/';
/** La marque de l'adresse du serveur dans `index.html` (CONTRAT.md, partie 4). */
export const MARQUE_ADRESSE = '__ELENCHOS_SERVEUR__';
/** La table d'import de C1 : son texte exact, dont l'empreinte va dans `script-src`. */
export const TABLE_D_IMPORT = '{"imports":{"/jouer/natif.js":"/jouer/natif-web.js","/jouer/textes/web.js":"/jouer/textes-web.js"}}';
/** Les fichiers de `jeu/web/` sans lesquels la page ne joue pas : la version web de `natif.js`, les mots du navigateur
 *  (la table d'import y mène), le service worker, le manifeste. */
export const FICHIERS_INDISPENSABLES = ['natif-web.js', 'textes-web.js', 'sw.js', 'manifest.webmanifest'] as const;
/** La règle de chargement du service worker (C2). */
export const CSP_SERVICE_WORKER = "default-src 'none'; connect-src 'self'";
/** Les fichiers de la porte (polices, scripts, feuille de style) n'ont rien à charger eux-mêmes. */
const CSP_FICHIER = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";

/** La liste fermée des extensions servies, et leur type. */
export const TYPES: Readonly<Record<string, string>> = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
};
/** Un segment de chemin permis : pas de « . » au début (ni `..`, ni fichier caché), rien d'autre que ces signes. */
const SEGMENT = /^[A-Za-z0-9_-][A-Za-z0-9._-]{0,99}$/;

export class PorteWebImpossible extends Error {
  override name = 'PorteWebImpossible';
}

/** Ce que serveur.ts écrit : le statut, le type, la règle de chargement, les en-têtes en plus, le corps. */
export type ReponseWeb = {
  readonly route: Route;
  readonly statut: number;
  readonly type: string | null;
  readonly csp: string;
  readonly entetes: Readonly<Record<string, string>>;
  readonly corps: Buffer;
};
export type PorteWeb = {
  /** La réponse d'une adresse de la porte web, ou null si elle n'en est pas une (serveur.ts répond alors 404).
   *  `question` : l'adresse portait « ? ». `siAucuneEmpreinte` : l'en-tête `If-None-Match`. */
  servir(methode: string, chemin: string, question: boolean, siAucuneEmpreinte?: string): ReponseWeb | null;
};

const empreinteCsp = (texte: string): string => `'sha256-${createHash('sha256').update(texte, 'utf8').digest('base64')}'`;
const etiquette = (corps: Buffer): string => `"${createHash('sha256').update(corps).digest('base64url').slice(0, 27)}"`;

/** La version de la porte (C1) : l'empreinte de la page de l'application et de chaque fichier servi, avec son chemin,
 *  en 27 signes base64url. Elle change dès qu'un fichier servi change, est ajouté ou retiré (une mise en ligne qui
 *  change le jeu). La page la lit dans la marque `elenchos-version-web` : le garde-fou du message de 18h
 *  (web/natif-web.js) ne réessaie qu'une fois par version (UX, porte-web-garde-fou-ux.md, partie 1). */
export function versionDeLaPorte(html: string, fichiers: ReadonlyMap<string, Buffer>): string {
  const h = createHash('sha256').update('index.html\0').update(html, 'utf8');
  for (const relatif of [...fichiers.keys()].sort()) {
    h.update(`\0${relatif}\0`).update(createHash('sha256').update(fichiers.get(relatif) ?? Buffer.alloc(0)).digest());
  }
  return h.digest('base64url').slice(0, 27);
}

/** La page de C1 et sa règle de chargement, à partir du texte de `index.html`. Lève `PorteWebImpossible` si la page
 *  n'a pas la forme attendue. */
export function pageDeLaPorteWeb(html: string, o: { adressePublique: string; fabricationMinimale: number; version: string }): { corps: Buffer; csp: string } {
  if (!/^https?:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?$/.test(o.adressePublique)) throw new PorteWebImpossible('adresse publique');
  if (!Number.isInteger(o.fabricationMinimale) || o.fabricationMinimale < 0) throw new PorteWebImpossible('fabrication');
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(o.version)) throw new PorteWebImpossible('version');
  if (html.split(MARQUE_ADRESSE).length !== 3) throw new PorteWebImpossible('marque de l’adresse');
  const regles = [...html.matchAll(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/g)];
  const regle = regles[0];
  if (regles.length !== 1 || regle === undefined || regle[1] === undefined) throw new PorteWebImpossible('règle de chargement');
  const directives = regle[1].replaceAll(MARQUE_ADRESSE, o.adressePublique).split(';').map((x) => x.trim()).filter((x) => x !== '');
  const iScript = directives.findIndex((x) => x === 'script-src' || x.startsWith('script-src '));
  if (iScript < 0 || directives.some((x) => /^(manifest-src|worker-src|frame-ancestors)( |$)/.test(x))) {
    throw new PorteWebImpossible('règle de chargement');
  }
  directives[iScript] = `${directives[iScript]} ${empreinteCsp(TABLE_D_IMPORT)}`;
  directives.push("manifest-src 'self'", "worker-src 'self'");
  const csp = directives.join('; ');
  const premierScript = html.indexOf('<script');
  if (premierScript < 0 || premierScript < regle.index) throw new PorteWebImpossible('script');
  const ajout = `<link rel="manifest" href="${RACINE_WEB}manifest.webmanifest">
<meta name="elenchos-fabrication-web" content="${o.fabricationMinimale}">
<meta name="elenchos-version-web" content="${o.version}">
<script type="importmap">${TABLE_D_IMPORT}</script>
`;
  const page = html.slice(0, premierScript).replace(regle[0], `<meta http-equiv="Content-Security-Policy" content="${csp}">`)
    + ajout + html.slice(premierScript);
  return { corps: Buffer.from(page.replaceAll(MARQUE_ADRESSE, o.adressePublique), 'utf8'), csp };
}

/** Les fichiers d'un dossier, par leur chemin relatif (« ecrans/compte.js »), s'ils passent la liste fermée. Un dossier
 *  absent n'a aucun fichier. */
function fichiersDe(dossier: string): Map<string, string> {
  const trouves = new Map<string, string>();
  const parcourir = (ici: string, prefixe: string): void => {
    let noms: string[];
    try {
      noms = readdirSync(ici);
    } catch {
      return;
    }
    for (const nom of noms.sort()) {
      if (!SEGMENT.test(nom)) continue;
      const complet = join(ici, nom);
      const s = statSync(complet);
      if (s.isDirectory()) parcourir(complet, `${prefixe}${nom}/`);
      else if (s.isFile() && TYPES[extname(nom)] !== undefined) trouves.set(`${prefixe}${nom}`, complet);
    }
  };
  parcourir(dossier, '');
  return trouves;
}

/** La porte web, faite une fois, au démarrage. `dossierWeb`, `dossierPublic` : remplaçables par les tests. */
export function creerPorteWeb(o: {
  readonly config: Pick<Config, 'adressePublique' | 'fabricationMinimale' | 'vapid'>;
  readonly dossierWeb?: string;
  readonly dossierPublic?: string;
}): PorteWeb {
  const dossierPublic = o.dossierPublic ?? DOSSIER_PUBLIC;
  // Les fichiers sans lesquels la page ne peut pas jouer : absents (un dossier `web/` qui manque à une livraison), la
  // porte n'est pas montée, et principal.ts démarre le jeu comme réglage éteint (revue de la fusion, constat 4).
  const duNavigateur = fichiersDe(o.dossierWeb ?? DOSSIER_WEB);
  const manquant = FICHIERS_INDISPENSABLES.find((f) => !duNavigateur.has(f));
  if (manquant !== undefined) throw new PorteWebImpossible(`fichier du navigateur : ${manquant}`);
  // Ceux du navigateur d'abord : ils l'emportent sur ceux de l'interface du même nom. Tous lus avant la page, qui porte
  // leur version.
  const fichiers = new Map([...fichiersDe(dossierPublic), ...duNavigateur]);
  const corpsDes = new Map([...fichiers].map(([relatif, complet]) => [relatif, readFileSync(complet)] as const));
  const html = readFileSync(join(dossierPublic, 'index.html'), 'utf8');
  const page = pageDeLaPorteWeb(html, {
    adressePublique: o.config.adressePublique, fabricationMinimale: o.config.fabricationMinimale, version: versionDeLaPorte(html, corpsDes),
  });
  const reponsePage = (route: Route): ReponseWeb => ({
    route, statut: 200, type: 'text/html; charset=utf-8', csp: `${page.csp}; frame-ancestors 'none'`,
    entetes: { 'Cache-Control': 'no-cache', ETag: etiquette(page.corps) }, corps: page.corps,
  });
  const reponses = new Map<string, ReponseWeb>([
    [RACINE_WEB, reponsePage('GET /jouer/')],
    [`${RACINE_WEB}connexion`, reponsePage('GET /jouer/connexion')],
  ]);
  for (const [relatif, corps] of corpsDes) {
    reponses.set(`${RACINE_WEB}${relatif}`, {
      route: 'GET (fichier)', statut: 200, type: TYPES[extname(relatif)] ?? null,
      csp: relatif === 'sw.js' ? CSP_SERVICE_WORKER : CSP_FICHIER,
      entetes: { 'Cache-Control': 'no-cache', ETag: etiquette(corps) }, corps,
    });
  }
  const preparer: ReponseWeb = {
    route: 'GET /preparer-message', statut: 200, type: 'text/html; charset=utf-8', csp: CSP_PREPARER_MESSAGE, entetes: {},
    corps: pagePreparerMessage(),
  };

  return {
    servir(methode, chemin, question, siAucuneEmpreinte) {
      if (methode !== 'GET' && methode !== 'HEAD') return null;
      // La page des clés : tant qu'elles ne sont pas lues (C9).
      if (chemin === '/preparer-message') return o.config.vapid === null && !question ? preparer : null;
      if (chemin === '/jouer') {
        return question ? null : {
          route: 'GET /jouer/', statut: 308, type: null, csp: CSP_FICHIER, entetes: { Location: RACINE_WEB }, corps: Buffer.alloc(0),
        };
      }
      if (!chemin.startsWith(RACINE_WEB) || question) return null;
      const segments = chemin.slice(RACINE_WEB.length).split('/');
      if (chemin !== RACINE_WEB && !segments.every((s) => SEGMENT.test(s))) return null;
      const r = reponses.get(chemin) ?? null;
      if (r === null) return null;
      // Le fichier n'a pas changé : 304, sans corps (RFC 9110, 13.1.2).
      if (siAucuneEmpreinte !== undefined && siAucuneEmpreinte.split(',').map((x) => x.trim().replace(/^W\//, '')).includes(r.entetes.ETag ?? '')) {
        return { ...r, statut: 304, type: null, corps: Buffer.alloc(0) };
      }
      return r;
    },
  };
}
