// Les pages web du serveur (CONTRAT.md, 2.14 ; DECISIONS-TECHNIQUES 1.3 : « des pages fixes, en HTML écrit à la main,
// avec un seul petit script pour la page d'invitation »). Étape 2, travail 2-10.
// - `GET /` : la page publique, N1 dans sa variante web ;
// - `GET /confidentialite` : « Qui, durée, droits » (N6), la politique de confidentialité que lit Apple, avec les mêmes
//   blancs que `GET /api/droits` (RESPONSABLE, RESPONSABLE_PRENOM, RESPONSABLE_CONTACT) ;
// - `GET /invitation` : la page d'invitation quand l'application n'est pas là (2.2). Sur un iPhone, les trois gestes
//   (installer Elenchos depuis l'App Store, revenir à la conversation, toucher de nouveau le lien) ; ailleurs, N2. Ses balises d'aperçu sont fixes, sans pseudo (1.1). Son script (pages/invitation.js) ne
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
// Sortie sur l'App Store (D-075, 21 décembre 2026). Le bouton « Installer Elenchos » mène à la page d'Elenchos dans
// l'App Store, réglage LIEN_APP_STORE (facultatif : il n'existe qu'une fois l'application publiée) ; sans lui, pas de
// bouton, et la phrase de repli `sansApplication.chercher` si les mots l'ont (sinon le geste 1 tel quel). Cette phrase
// dit qu'Elenchos arrive bientôt sur l'App Store : un invité qui l'y cherchait ne le trouvait pas
// (docs/etape-6/rapports/premier-jour-ux.md, partie 1), et les proches sur iPhone attendent la sortie (D-098). Les pages
// ne nomment jamais TestFlight (D-075, le choix du 21 décembre, revenu avec D-098). Seuls les mots changent
// (public/textes/pages.js) : rien ici ne dépend de ce qu'ils disent. La page publique suit la même règle : sans
// LIEN_APP_STORE, `publique.invitationTestflight` si les mots l'ont, à la place de `publique.invitation` (le nom de la
// clé est resté). Avec lui, la balise `apple-itunes-app` (le bandeau de Safari) sur `/` et `/invitation`. Sur `/`, une ligne
// de contact, `publique.contact` avec `{contact}` (RESPONSABLE_CONTACT), si les mots l'ont.
// La porte web (D-094 ; CONTRAT.md, partie 12, C10), réglage VOIE_WEB allumé seulement, sur la page d'invitation :
// - dans `<head>`, avant `invitation.js` et sans `defer`, le script `pages/porte-web.js` (Front-end), servi seulement
//   alors : sur Android, il cache la page, laisse `invitation.js` compter la visite, puis mène à `/jouer/#lien=<jeton>`.
//   `invitation.js` ne change pas, et ne lit toujours jamais l'adresse (P-29) ;
// - les mots de la porte web (`WEB.pages`, web/textes-web.js, mots d'UX) : l'aperçu du lien sans « sur iPhone », et
//   N2 d'un ordinateur, « Elenchos se joue sur un téléphone. » Le reste de la page ne change pas.
// Et sur `/confidentialite` (D-105, point 3 ; Juridique, docs/etape-6/rapports/partager-chrome-juridique.md, partie 2) :
// après les onze parties de `REGLAGES.n6`, inchangées, une douzième, `WEB.pages.confidentialite` pour son titre et les
// deux lignes de `WEB.n6.ajouts`, mot pour mot, celles que le joueur lit dans le navigateur. Ainsi la ligne « Ce texte
// est aussi publié sur le site d'Elenchos » est vraie pour lui aussi.
// Réglage éteint, chaque page est exactement celle d'avant, octet pour octet, et `/pages/porte-web.js` n'existe pas.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Config } from './config.ts';
import type { Route } from './journal.ts';
import { typographier } from './phrases.ts';
import { DOSSIER_PAGES } from './preparation.ts';

/** Le dossier de l'interface embarquée : les mots (textes/pages.js) et les polices. */
export const DOSSIER_PUBLIC = join(import.meta.dirname, '..', '..', 'public');

/** La page d'Elenchos dans l'App Store, que donne App Store Connect une fois l'application publiée : le réglage
 *  LIEN_APP_STORE, saisi par le porteur chez l'hébergeur, de la forme `https://apps.apple.com/app/id<numéro>` (avec ou
 *  sans le pays et le nom, comme Apple les écrit : `https://apps.apple.com/fr/app/elenchos/id<numéro>`). Une
 *  navigation, pas un chargement : la règle de chargement de la page ne la concerne pas. */
const FORME_LIEN_APP_STORE = /^https:\/\/apps\.apple\.com\/(?:[a-z]{2}\/)?app\/(?:[a-z0-9-]{1,60}\/)?id([0-9]{6,12})$/;

/** La porte web sur la page d'invitation (C10) : le script qui mène Android au jeu, dans `<head>`, avant `invitation.js`,
 *  sans `defer` (il cache la page avant qu'elle se dessine). C'est sa seule marque. */
export const MARQUE_PORTE_WEB = '<script src="/pages/porte-web.js"></script>';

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

/** Le lien de l'App Store et le numéro d'Elenchos qu'il porte (pour la balise `apple-itunes-app`). */
export type LienAppStore = { readonly adresse: string; readonly id: string };
export type ReglagesPages = { readonly lienAppStore: LienAppStore | null; readonly manquants: readonly string[] };

/** Le réglage des pages : LIEN_APP_STORE, facultatif (il n'existe qu'une fois l'application publiée) ; absent ou
 *  illisible, il est signalé par son NOM, et le bouton « Installer Elenchos » n'apparaît pas. LIEN_TESTFLIGHT n'est
 *  plus lu (D-075). */
export function lireReglagesPages(env: NodeJS.ProcessEnv): ReglagesPages {
  const v = env.LIEN_APP_STORE?.trim() ?? '';
  const id = FORME_LIEN_APP_STORE.exec(v)?.[1];
  return id !== undefined ? { lienAppStore: { adresse: v, id }, manquants: [] } : { lienAppStore: null, manquants: ['LIEN_APP_STORE'] };
}

// --- Les mots (public/textes/pages.js) -------------------------------------------------------------------------------

type Section = { readonly titre: string; readonly lignes: readonly string[] };
export type MotsDesPages = {
  /** `contact` : facultatif, avec `{contact}` (RESPONSABLE_CONTACT). */
  readonly publique: {
    readonly titre: string; readonly texte: string; readonly invitation: string; readonly droits: string; readonly contact?: string;
    /** Facultatif : `invitation` sans LIEN_APP_STORE (« arrive bientôt », comme le geste 1 de la page d'invitation). */
    readonly invitationTestflight?: string;
  };
  readonly horsIphone: { readonly titre: string; readonly ouvrir: string; readonly sinon: string };
  readonly sansApplication: {
    readonly titre: string; readonly testflight: string; readonly boutonTestflight: string; readonly elenchos: string;
    readonly boutonElenchos: string; readonly revenir: string;
    /** Facultatif : le geste 1 sans LIEN_APP_STORE (« Elenchos arrive bientôt sur l'App Store »), sans bouton. */
    readonly chercher?: string;
  };
  readonly apercu: { readonly titre: string; readonly description: string };
  /** N6 : `REGLAGES.n6` (public/textes/reglages.js). */
  readonly confidentialite: {
    readonly titre: string; readonly enBref: readonly string[]; readonly sections: readonly Section[]; readonly miseEnFormeUX: string;
  };
};
/** Les mots des pages sur la porte web (web/textes-web.js), réglage VOIE_WEB allumé seulement : `description` remplace
 *  celle de l'aperçu de la page d'invitation, `ordinateur` remplace N2 sur un ordinateur (`WEB.pages`) ;
 *  `confidentialite`, la partie que `/confidentialite` gagne à la fin : son titre (`WEB.pages.confidentialite`) et ses
 *  lignes, celles que le navigateur ajoute à N6 (`WEB.n6.ajouts`, dans leur ordre). */
export type MotsDuNavigateur = {
  readonly description: string;
  readonly ordinateur: { readonly titre: string; readonly ouvrir: string };
  readonly confidentialite: Section;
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
  const facultatifs = (o: unknown, cles: readonly string[]): boolean =>
    typeof o === 'object' && o !== null && cles.every((k) => (o as Record<string, unknown>)[k] === undefined || typeof (o as Record<string, unknown>)[k] === 'string');
  if (!p || !textes(p.publique, ['titre', 'texte', 'invitation', 'droits']) || !facultatifs(p.publique, ['contact', 'invitationTestflight'])
    || !facultatifs(p.sansApplication, ['chercher']) || !textes(p.horsIphone, ['titre', 'ouvrir', 'sinon'])
    || !textes(p.sansApplication, ['titre', 'testflight', 'boutonTestflight', 'elenchos', 'boutonElenchos', 'revenir'])
    || !textes(p.apercu, ['titre', 'description']) || !n6 || !textes(n6, ['titre', 'miseEnFormeUX']) || !liste(n6.enBref)
    || !Array.isArray(n6.sections) || n6.sections.length === 0 || !n6.sections.every((s) => textes(s, ['titre']) && liste(s.lignes))) {
    throw new Error('pages : les mots de public/textes/pages.js ou de REGLAGES.n6 sont incomplets');
  }
  return { ...p, confidentialite: n6 };
}

/** Les mots du navigateur (D-094, point 2 : hors de ce que l'application embarque ; web/textes-web.js). */
export const MOTS_DU_NAVIGATEUR = join(import.meta.dirname, '..', '..', 'web', 'textes-web.js');

/** Les mots de la porte web pour les pages (`WEB.pages`, et les lignes de `WEB.n6.ajouts`), lus seulement réglage
 *  VOIE_WEB allumé, vérifiés par `verifierLesMotsDuNavigateur` : un mot qui manque fait lever, et principal.ts démarre
 *  alors le jeu comme réglage éteint. */
export async function lireLesMotsDuNavigateur(): Promise<MotsDuNavigateur> {
  return verifierLesMotsDuNavigateur(((await import(pathToFileURL(MOTS_DU_NAVIGATEUR).href)) as { WEB?: unknown }).WEB);
}

/** Vérifie `WEB` (web/textes-web.js) et rend ce que les pages en lisent. Vérifie aussi ce que seul le navigateur en lit,
 *  sans garde (`partiesDeN6`, public/ecrans/reglages.js ; revue de code du 27 décembre 2026, constat A1) : `n6.retirer`
 *  (une liste ; vide, rien n'est retiré), `n6.remplacer`, chaque ajout. Sans cela, le serveur démarrerait porte allumée,
 *  et dans Chrome « Qui, durée, droits » lèverait. Non vides : le titre (sinon un `<h2>` vide), chaque ligne ajoutée, et
 *  chaque texte cherché dans une ligne (un début `''` irait à toutes les lignes de sa partie ; un `de` vide couperait
 *  chaque ligne lettre par lettre). Ce que disent les mots, et où ils vont, est tenu par tests/interface/textes.test.ts. */
export function verifierLesMotsDuNavigateur(W: unknown): MotsDuNavigateur {
  const champ = (o: unknown, cle: string): unknown => typeof o === 'object' && o !== null ? (o as Record<string, unknown>)[cle] : undefined;
  const texte = (o: unknown, cle: string): boolean => typeof champ(o, cle) === 'string';
  const plein = (o: unknown, cle: string): boolean => texte(o, cle) && (champ(o, cle) as string).length > 0;
  const pages = champ(W, 'pages');
  const n6 = champ(W, 'n6');
  const retirer = champ(n6, 'retirer');
  const remplacer = champ(n6, 'remplacer');
  const ajouts = champ(n6, 'ajouts');
  if (!texte(pages, 'description') || !texte(champ(pages, 'ordinateur'), 'titre') || !texte(champ(pages, 'ordinateur'), 'ouvrir')
    || !plein(champ(pages, 'confidentialite'), 'titre')
    || !Array.isArray(retirer) || !retirer.every((r) => plein(r, 'partie') && plein(r, 'debut'))
    || !plein(remplacer, 'de') || !texte(remplacer, 'par')
    || !Array.isArray(ajouts) || ajouts.length === 0 || !ajouts.every((a) => plein(a, 'partie') && plein(a, 'apres') && plein(a, 'ligne'))) {
    throw new Error('pages : les mots de web/textes-web.js (WEB.pages, WEB.n6) sont incomplets');
  }
  const w = pages as Omit<MotsDuNavigateur, 'confidentialite'> & { confidentialite: { titre: string } };
  return {
    description: w.description, ordinateur: w.ordinateur,
    confidentialite: { titre: w.confidentialite.titre, lignes: (ajouts as readonly { ligne: string }[]).map((a) => a.ligne) },
  };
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

function document(o: { titre: string; corps: string; script?: boolean; apercu?: { titre: string; description: string }; appStore?: LienAppStore | null;
  porteWeb?: boolean }): Buffer {
  const apercu = (o.apercu
    ? `\n<meta property="og:type" content="website">\n<meta property="og:title" content="${mot(o.apercu.titre)}">\n<meta property="og:description" content="${mot(o.apercu.description)}">\n<meta name="description" content="${mot(o.apercu.description)}">`
    : '') + (o.appStore ? `\n<meta name="apple-itunes-app" content="app-id=${echapper(o.appStore.id)}">` : '');
  return Buffer.from(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
<title>${mot(o.titre)}</title>${apercu}
<link rel="stylesheet" href="/pages/pages.css">${o.porteWeb ? `\n${MARQUE_PORTE_WEB}` : ''}${o.script ? '\n<script src="/pages/invitation.js" defer></script>' : ''}
</head>
<body>
<main id="application" class="page">
${o.corps}
</main>
</body>
</html>
`, 'utf8');
}

/** La page publique (N1). `contact` : RESPONSABLE_CONTACT, pour la ligne `publique.contact` si les mots l'ont. Sans
 *  LIEN_APP_STORE, la ligne d'installation dit qu'Elenchos arrive bientôt (`invitationTestflight`, si les mots l'ont),
 *  comme la page d'invitation (revue de code du 23 décembre 2026, constat 9a ; D-098). */
export function pagePublique(m: MotsDesPages, o: { contact?: string | null; appStore?: LienAppStore | null } = {}): Buffer {
  const n1 = m.publique;
  const invitation = o.appStore ? n1.invitation : n1.invitationTestflight ?? n1.invitation;
  const contact = n1.contact !== undefined && o.contact ? `\n<p>${remplir(n1.contact, { contact: o.contact })}</p>` : '';
  return document({
    titre: n1.titre, apercu: m.apercu, appStore: o.appStore ?? null,
    corps: `<h1>${mot(n1.titre)}</h1>
<p class="chapeau">${mot(n1.texte)}</p>
<p>${mot(invitation)}</p>
<p><a class="lien" href="/confidentialite">${mot(n1.droits)}</a></p>${contact}`,
  });
}

/** « Qui, durée, droits » (N6), avec ses blancs. `web` : la partie du navigateur (`MotsDuNavigateur.confidentialite`),
 *  réglage VOIE_WEB allumé seulement, après les onze de `REGLAGES.n6`, dessinée comme elles (en tête) ; null, la page
 *  d'avant, octet pour octet. */
export function pageConfidentialite(m: MotsDesPages, blancs: { responsable: string; prenom: string; contact: string },
  web: Section | null = null): Buffer {
  const n6 = m.confidentialite;
  const enBref = n6.enBref.map((x) => `<p>${remplir(x, blancs)}</p>`).join('\n');
  const sections = [...n6.sections, ...(web === null ? [] : [web])].map((s) =>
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
 *  choisit). Ses balises d'aperçu sont fixes. Le seul bouton, « Installer Elenchos », mène à l'App Store
 *  (LIEN_APP_STORE) ; sans ce réglage, pas de bouton, et le geste 1 dit qu'Elenchos arrive bientôt (`chercher` ; D-098).
 *  `web` : les mots de la porte web, réglage VOIE_WEB allumé seulement (C10, en tête) ; null, la page d'avant. */
export function pageInvitation(m: MotsDesPages, appStore: LienAppStore | null, web: MotsDuNavigateur | null = null): Buffer {
  const s = m.sansApplication;
  const n2 = web === null ? m.horsIphone : { ...web.ordinateur, sinon: null };
  const bouton = (adresse: string, nom: string) =>
    `<a class="btn1" href="${echapper(adresse)}" rel="noreferrer noopener">${mot(nom)}</a>`;
  const installer = appStore !== null ? `<li><p>${mot(s.testflight)}</p>\n${bouton(appStore.adresse, s.boutonTestflight)}</li>`
    : `<li><p>${mot(s.chercher ?? s.testflight)}</p></li>`;
  return document({
    titre: m.apercu.titre, apercu: web === null ? m.apercu : { ...m.apercu, description: web.description }, script: true, appStore,
    porteWeb: web !== null,
    corps: `<section id="sur-iphone">
<h1>${mot(s.titre)}</h1>
<ol class="gestes">
${installer}
<li><p>${mot(s.elenchos)}</p></li>
<li><p>${mot(s.revenir)}</p></li>
</ol>
</section>
<section id="ailleurs" hidden>
<h1>${mot(n2.titre)}</h1>
<p>${mot(n2.ouvrir)}</p>${n2.sinon === null ? '' : `\n<p>${mot(n2.sinon)}</p>`}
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

/** Les blancs de N6 qui manquent en ligne, par le nom de leur réglage, dans l'ordre : ce qui fait répondre 503 à
 *  `/confidentialite`. Le démarrage les nomme dans le journal (principal.ts ; revue de code, seconde passe, F3), jamais
 *  leur valeur. En local, rien ne manque : des blancs visibles les remplacent. */
export function blancsDeN6Manquants(c: Pick<Config, 'enLigne' | 'responsable' | 'prenom' | 'contact'>): string[] {
  if (!c.enLigne) return [];
  return ([['RESPONSABLE', c.responsable], ['RESPONSABLE_PRENOM', c.prenom], ['RESPONSABLE_CONTACT', c.contact]] as const)
    .filter(([, v]) => v === null).map(([nom]) => nom);
}

/** Les pages, faites une fois, au démarrage. `config` : en ligne, sans les trois blancs de N6, `/confidentialite`
 *  répond 503, comme `GET /api/droits` répond `indisponible` ; en local, des blancs visibles les remplacent.
 *  `porteWeb` : vrai seulement réglage VOIE_WEB allumé (C10 : la page d'invitation avec son script et ses mots, et
 *  `/pages/porte-web.js` ; `/confidentialite` avec la partie du navigateur). */
export async function creerPages(o: {
  readonly config: Pick<Config, 'enLigne' | 'responsable' | 'prenom' | 'contact'>; readonly lienAppStore: LienAppStore | null;
  readonly mots?: MotsDesPages; readonly porteWeb?: boolean;
}): Promise<Pages> {
  const m = o.mots ?? (await lireLesMots());
  const web = o.porteWeb === true ? await lireLesMotsDuNavigateur() : null;
  const c = o.config;
  const blancs = blancsDeN6Manquants(c).length > 0 ? null : {
    responsable: c.responsable ?? BLANCS_LOCAUX.responsable, prenom: c.prenom ?? BLANCS_LOCAUX.prenom, contact: c.contact ?? BLANCS_LOCAUX.contact,
  };
  const html = 'text/html; charset=utf-8';
  const pages = new Map<string, PageServie>([
    ['/', { route: 'GET /', statut: 200, type: html, csp: CSP_PAGE, corps: pagePublique(m, { contact: c.contact ?? (c.enLigne ? null : BLANCS_LOCAUX.contact), appStore: o.lienAppStore }) }],
    ['/confidentialite', blancs === null
      ? { route: 'GET /confidentialite', statut: 503, type: 'text/plain; charset=utf-8', csp: CSP_FICHIER, corps: Buffer.from(CORPS_INDISPONIBLE) }
      : { route: 'GET /confidentialite', statut: 200, type: html, csp: CSP_PAGE, corps: pageConfidentialite(m, blancs, web?.confidentialite ?? null) }],
    ['/invitation', { route: 'GET /invitation', statut: 200, type: html, csp: CSP_INVITATION, corps: pageInvitation(m, o.lienAppStore, web) }],
  ]);
  // Lus une fois : un fichier manquant arrête le démarrage, au lieu d'une page sans style.
  for (const [chemin, f] of Object.entries(FICHIERS)) {
    pages.set(chemin, { route: 'GET (fichier)', statut: 200, type: f.type, csp: CSP_FICHIER, corps: readFileSync(join(f.dossier, f.fichier)) });
  }
  // La porte web (C10) : son script, seulement réglage allumé ; éteint, cette adresse n'existe pas.
  if (web !== null) {
    pages.set('/pages/porte-web.js', {
      route: 'GET (fichier)', statut: 200, type: 'text/javascript; charset=utf-8', csp: CSP_FICHIER, corps: readFileSync(join(DOSSIER_PAGES, 'porte-web.js')),
    });
  }
  return {
    servir(methode, chemin) {
      if (methode !== 'GET' && methode !== 'HEAD') return null;
      return pages.get(chemin) ?? null;
    },
  };
}
