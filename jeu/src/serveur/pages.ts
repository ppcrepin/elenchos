// Les pages web du serveur (CONTRAT.md, 2.14 ; DECISIONS-TECHNIQUES 1.3 : « des pages fixes, en HTML écrit à la main,
// avec un seul petit script pour la page d'invitation »). Étape 2, travail 2-10.
// - `GET /` : la page publique, N1 dans sa variante web ;
// - `GET /confidentialite` : « Qui, durée, droits » (N6), la politique de confidentialité que lit Apple, avec les mêmes
//   blancs que `GET /api/droits` (RESPONSABLE, RESPONSABLE_PRENOM, RESPONSABLE_CONTACT) ;
// - `GET /invitation` : la page d'invitation quand l'application n'est pas là (2.2). Sur un iPhone, les trois gestes de
//   TestFlight ; ailleurs, N2. Ses balises d'aperçu sont fixes, sans pseudo (1.1). Son script (pages/invitation.js) ne
//   lit jamais le jeton (ce qui suit « # ») et n'envoie que `POST /api/compteur { sorte }`. Quand l'application est là,
//   iOS l'ouvre à la place de cette page (le fichier d'association, association.ts, travail 2-11) ;
// - leurs fichiers : la feuille de style et le script (pages/), trois polices de l'application (public/polices/) et leurs
//   licences (SIL OFL 1.1).
// Les mots sont ceux de l'application : public/textes/pages.js (gardien 2-10) pour N1, N2 et l'invitation, et
// public/textes/reglages.js (`REGLAGES.n6`, gardien 2-9) pour N6, la seule version de ce texte (CONTRAT.md, 1.6). Ils
// sont lus une fois, au démarrage, typographiés comme dans l'application (phrases.ts), échappés, et les pages sont faites
// une fois pour toutes : rien n'y dépend de la demande.
// Les règles, tenues par serveur.ts et ci-dessous : aucun cookie ; `Referrer-Policy: no-referrer` ; une règle de
// chargement stricte (rien d'ailleurs, P-09 : ni script, ni police, ni image ; le script et l'échange avec le serveur, pour
// la page d'invitation seulement) ; `X-Robots-Tag: noindex` ; rien ne se lit après « ? » (P-08).

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Config } from './config.ts';
import type { Route } from './journal.ts';
import { typographier } from './phrases.ts';
import { DOSSIER_PAGES } from './preparation.ts';

/** Le dossier de l'interface embarquée : les mots (textes/pages.js) et les polices. */
export const DOSSIER_PUBLIC = join(import.meta.dirname, '..', '..', 'public');

/** TestFlight dans l'App Store (l'application d'Apple pour les versions de test ; son numéro : à vérifier sur un iPhone,
 *  au premier passage, comme les autres chemins d'Apple). Une navigation, pas un chargement : la règle de chargement de
 *  la page ne la concerne pas. */
export const TESTFLIGHT_DANS_L_APP_STORE = 'https://apps.apple.com/app/testflight/id899247664';

/** Le lien public du test dans TestFlight, que donne App Store Connect une fois la relecture d'Apple passée : le
 *  réglage LIEN_TESTFLIGHT, saisi par le porteur chez l'hébergeur. */
const FORME_LIEN_TESTFLIGHT = /^https:\/\/testflight\.apple\.com\/join\/[A-Za-z0-9]{8,12}$/;

/** Les règles de chargement : rien d'ailleurs. Le script et l'échange avec le serveur, pour la page d'invitation seule. */
export const CSP_PAGE = [
  "default-src 'none'", "style-src 'self'", "font-src 'self'", "img-src 'none'", "script-src 'none'", "connect-src 'none'",
  "form-action 'none'", "frame-ancestors 'none'", "base-uri 'none'",
].join('; ');
export const CSP_INVITATION = CSP_PAGE.replace("script-src 'none'", "script-src 'self'").replace("connect-src 'none'", "connect-src 'self'");
/** Les fichiers des pages (feuille de style, script, polices) n'ont rien à charger. */
const CSP_FICHIER = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";

/** Le corps d'une page qui ne peut pas être servie (les blancs de N6 manquent en ligne) : neutre, comme celui du mode
 *  préparation (preparation.ts). */
export const CORPS_INDISPONIBLE = 'Service indisponible.\n';

/** Les blancs de N6 tant qu'ils ne sont pas réglés, en local seulement (comme la carte de consentement, accord.ts). */
const BLANCS_LOCAUX = { responsable: '[Prénom Nom]', prenom: '[Prénom]', contact: '[adresse e-mail]' } as const;

export type ReglagesPages = { readonly lienTestflight: string | null; readonly manquants: readonly string[] };

/** Le réglage des pages : LIEN_TESTFLIGHT, facultatif (il n'existe qu'après la relecture d'Apple) ; absent ou illisible,
 *  il est signalé par son NOM, et le bouton « Installer Elenchos » n'apparaît pas. */
export function lireReglagesPages(env: NodeJS.ProcessEnv): ReglagesPages {
  const v = env.LIEN_TESTFLIGHT?.trim() ?? '';
  return v !== '' && FORME_LIEN_TESTFLIGHT.test(v) ? { lienTestflight: v, manquants: [] } : { lienTestflight: null, manquants: ['LIEN_TESTFLIGHT'] };
}

// --- Les mots (public/textes/pages.js) -------------------------------------------------------------------------------

type Section = { readonly titre: string; readonly lignes: readonly string[] };
export type MotsDesPages = {
  readonly publique: { readonly titre: string; readonly texte: string; readonly invitation: string; readonly droits: string };
  readonly horsIphone: { readonly titre: string; readonly ouvrir: string; readonly sinon: string };
  readonly sansApplication: {
    readonly titre: string; readonly testflight: string; readonly boutonTestflight: string; readonly elenchos: string;
    readonly boutonElenchos: string; readonly revenir: string;
  };
  readonly apercu: { readonly titre: string; readonly description: string };
  /** N6 : `REGLAGES.n6` (public/textes/reglages.js). */
  readonly confidentialite: {
    readonly titre: string; readonly enBref: readonly string[]; readonly sections: readonly Section[]; readonly miseEnFormeUX: string;
  };
};

/** Les mots, lus des modules de l'interface tels qu'ils sont (le serveur n'a pas les types du navigateur : chargés,
 *  puis vérifiés champ par champ ; un mot qui manque arrête le démarrage, au lieu d'une page à trous). */
export async function lireLesMots(): Promise<MotsDesPages> {
  const charger = async (fichier: string) => (await import(pathToFileURL(join(DOSSIER_PUBLIC, 'textes', fichier)).href)) as Record<string, unknown>;
  const p = (await charger('pages.js')).PAGES as Omit<MotsDesPages, 'confidentialite'> | undefined;
  const n6 = ((await charger('reglages.js')).REGLAGES as { n6?: MotsDesPages['confidentialite'] } | undefined)?.n6;
  const textes = (o: unknown, cles: readonly string[]): boolean =>
    typeof o === 'object' && o !== null && cles.every((k) => typeof (o as Record<string, unknown>)[k] === 'string');
  const liste = (l: unknown): boolean => Array.isArray(l) && l.length > 0 && l.every((x) => typeof x === 'string');
  if (!p || !textes(p.publique, ['titre', 'texte', 'invitation', 'droits']) || !textes(p.horsIphone, ['titre', 'ouvrir', 'sinon'])
    || !textes(p.sansApplication, ['titre', 'testflight', 'boutonTestflight', 'elenchos', 'boutonElenchos', 'revenir'])
    || !textes(p.apercu, ['titre', 'description']) || !n6 || !textes(n6, ['titre', 'miseEnFormeUX']) || !liste(n6.enBref)
    || !Array.isArray(n6.sections) || n6.sections.length === 0 || !n6.sections.every((s) => textes(s, ['titre']) && liste(s.lignes))) {
    throw new Error('pages : les mots de public/textes/pages.js ou de REGLAGES.n6 sont incomplets');
  }
  return { ...p, confidentialite: n6 };
}

// --- Le HTML ---------------------------------------------------------------------------------------------------------

/** Échappe un texte pour le HTML (contenu et attributs). */
export function echapper(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Un mot fixe, typographié comme dans l'application, puis échappé. */
function mot(s: string): string {
  return echapper(typographier(s));
}

/** Un gabarit (« … tenu par {responsable}. ») : le texte est typographié, les valeurs entrent telles quelles, jamais
 *  retouchées (comme un pseudo, typo.js), puis tout est échappé. Une variable inconnue reste visible. */
export function remplir(gabarit: string, valeurs: Readonly<Record<string, string>>): string {
  return gabarit.split(/(\{[a-zA-Z]+\})/).map((morceau) => {
    const nom = /^\{([a-zA-Z]+)\}$/.exec(morceau)?.[1];
    return nom !== undefined && nom in valeurs ? echapper(valeurs[nom] as string) : mot(morceau);
  }).join('');
}

function document(o: { titre: string; corps: string; script?: boolean; apercu?: { titre: string; description: string } }): Buffer {
  const apercu = o.apercu
    ? `\n<meta property="og:type" content="website">\n<meta property="og:title" content="${mot(o.apercu.titre)}">\n<meta property="og:description" content="${mot(o.apercu.description)}">\n<meta name="description" content="${mot(o.apercu.description)}">`
    : '';
  return Buffer.from(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
<title>${mot(o.titre)}</title>${apercu}
<link rel="stylesheet" href="/pages/pages.css">${o.script ? '\n<script src="/pages/invitation.js" defer></script>' : ''}
</head>
<body>
<main id="application" class="page">
${o.corps}
</main>
</body>
</html>
`, 'utf8');
}

/** La page publique (N1). */
export function pagePublique(m: MotsDesPages): Buffer {
  const n1 = m.publique;
  return document({
    titre: n1.titre, apercu: m.apercu,
    corps: `<h1>${mot(n1.titre)}</h1>
<p class="chapeau">${mot(n1.texte)}</p>
<p>${mot(n1.invitation)}</p>
<p><a class="lien" href="/confidentialite">${mot(n1.droits)}</a></p>`,
  });
}

/** « Qui, durée, droits » (N6), avec ses blancs. */
export function pageConfidentialite(m: MotsDesPages, blancs: { responsable: string; prenom: string; contact: string }): Buffer {
  const n6 = m.confidentialite;
  const enBref = n6.enBref.map((x) => `<p>${remplir(x, blancs)}</p>`).join('\n');
  const sections = n6.sections.map((s) =>
    `<section class="partie">\n<h2>${mot(s.titre)}</h2>\n${s.lignes.map((x) => `<p>${remplir(x, blancs)}</p>`).join('\n')}\n</section>`).join('\n');
  return document({
    titre: n6.titre,
    corps: `<p><a class="lien" href="/">${mot(m.publique.titre)}</a></p>
<h1>${mot(n6.titre)}</h1>
<section class="partie chapeau">
${enBref}
</section>
${sections}`,
  });
}

/** La page d'invitation, sans l'application : les trois gestes sur un iPhone (montrés d'abord), N2 ailleurs (le script
 *  choisit). Ses balises d'aperçu sont fixes. */
export function pageInvitation(m: MotsDesPages, lienTestflight: string | null): Buffer {
  const s = m.sansApplication;
  const n2 = m.horsIphone;
  const bouton = (adresse: string, nom: string) =>
    `<a class="btn1" href="${echapper(adresse)}" rel="noreferrer noopener">${mot(nom)}</a>`;
  return document({
    titre: m.apercu.titre, apercu: m.apercu, script: true,
    corps: `<section id="sur-iphone">
<h1>${mot(s.titre)}</h1>
<ol class="gestes">
<li><p>${mot(s.testflight)}</p>
${bouton(TESTFLIGHT_DANS_L_APP_STORE, s.boutonTestflight)}</li>
<li><p>${mot(s.elenchos)}</p>${lienTestflight === null ? '' : `\n${bouton(lienTestflight, s.boutonElenchos)}`}</li>
<li><p>${mot(s.revenir)}</p></li>
</ol>
</section>
<section id="ailleurs" hidden>
<h1>${mot(n2.titre)}</h1>
<p>${mot(n2.ouvrir)}</p>
<p>${mot(n2.sinon)}</p>
</section>`,
  });
}

// --- Le service --------------------------------------------------------------------------------------------------------

export type PageServie = {
  /** Pour le journal (liste fermée, journal.ts). */
  readonly route: Route;
  readonly statut: number;
  readonly type: string;
  readonly csp: string;
  readonly corps: Buffer;
};
export type Pages = { servir(methode: string, chemin: string): PageServie | null };

/** Les fichiers des pages : leur adresse, leur source et leur type. */
const FICHIERS: Readonly<Record<string, { dossier: string; fichier: string; type: string }>> = {
  '/pages/pages.css': { dossier: DOSSIER_PAGES, fichier: 'pages.css', type: 'text/css; charset=utf-8' },
  '/pages/invitation.js': { dossier: DOSSIER_PAGES, fichier: 'invitation.js', type: 'text/javascript; charset=utf-8' },
  '/polices/alegreya-700.woff2': { dossier: join(DOSSIER_PUBLIC, 'polices'), fichier: 'alegreya-700.woff2', type: 'font/woff2' },
  '/polices/alegreya-sans-400.woff2': { dossier: join(DOSSIER_PUBLIC, 'polices'), fichier: 'alegreya-sans-400.woff2', type: 'font/woff2' },
  '/polices/alegreya-sans-700.woff2': { dossier: join(DOSSIER_PUBLIC, 'polices'), fichier: 'alegreya-sans-700.woff2', type: 'font/woff2' },
  '/polices/OFL-alegreya.txt': { dossier: join(DOSSIER_PUBLIC, 'polices'), fichier: 'OFL-alegreya.txt', type: 'text/plain; charset=utf-8' },
  '/polices/OFL-alegreyasans.txt': { dossier: join(DOSSIER_PUBLIC, 'polices'), fichier: 'OFL-alegreyasans.txt', type: 'text/plain; charset=utf-8' },
};

/** Les pages, faites une fois, au démarrage. `config` : en ligne, sans les trois blancs de N6, `/confidentialite`
 *  répond 503, comme `GET /api/droits` répond `indisponible` ; en local, des blancs visibles les remplacent. */
export async function creerPages(o: {
  readonly config: Pick<Config, 'enLigne' | 'responsable' | 'prenom' | 'contact'>; readonly lienTestflight: string | null;
  readonly mots?: MotsDesPages;
}): Promise<Pages> {
  const m = o.mots ?? (await lireLesMots());
  const c = o.config;
  const blancs = c.responsable !== null && c.prenom !== null && c.contact !== null
    ? { responsable: c.responsable, prenom: c.prenom, contact: c.contact }
    : c.enLigne ? null : { responsable: c.responsable ?? BLANCS_LOCAUX.responsable, prenom: c.prenom ?? BLANCS_LOCAUX.prenom, contact: c.contact ?? BLANCS_LOCAUX.contact };
  const html = 'text/html; charset=utf-8';
  const pages = new Map<string, PageServie>([
    ['/', { route: 'GET /', statut: 200, type: html, csp: CSP_PAGE, corps: pagePublique(m) }],
    ['/confidentialite', blancs === null
      ? { route: 'GET /confidentialite', statut: 503, type: 'text/plain; charset=utf-8', csp: CSP_FICHIER, corps: Buffer.from(CORPS_INDISPONIBLE) }
      : { route: 'GET /confidentialite', statut: 200, type: html, csp: CSP_PAGE, corps: pageConfidentialite(m, blancs) }],
    ['/invitation', { route: 'GET /invitation', statut: 200, type: html, csp: CSP_INVITATION, corps: pageInvitation(m, o.lienTestflight) }],
  ]);
  // Lus une fois : un fichier manquant arrête le démarrage, au lieu d'une page sans style.
  for (const [chemin, f] of Object.entries(FICHIERS)) {
    pages.set(chemin, { route: 'GET (fichier)', statut: 200, type: f.type, csp: CSP_FICHIER, corps: readFileSync(join(f.dossier, f.fichier)) });
  }
  return {
    servir(methode, chemin) {
      if (methode !== 'GET' && methode !== 'HEAD') return null;
      return pages.get(chemin) ?? null;
    },
  };
}
