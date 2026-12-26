// @ts-check
// Elenchos, étape 1 (coquille). Les échanges avec le serveur (CONTRAT.md 1.7 ; DECISIONS-TECHNIQUES.md 1.3).
//
// - L'adresse du serveur est fixée à la fabrication : la balise `elenchos-serveur` de index.html, remplie par
//   `ios/App/fixer-adresse.sh` à partir du réglage ELENCHOS_SERVEUR. La règle de chargement de la page (CSP) ne permet
//   les échanges qu'avec cette adresse.
// - Trois en-têtes : `Authorization: Bearer {jeton}` s'il y a une session, `Elenchos-Fabrication`, `Content-Type` sur
//   un POST. Jamais de cookie, jamais rien dans l'adresse (P-08).
// - Toute réponse est une enveloppe `Reponse<T>` ; le client retient la plus récente `fabricationMinimale`.
// - Les demandes qui portent une réponse, une raison ou un pari partent avec un corps de taille fixe (`TAILLES_DES_DEMANDES`,
//   DECISIONS-TECHNIQUES.md, 1.18), comme les réponses du serveur.
// - Un jeton refusé (`non_connecte`) est effacé du trousseau (CONTRAT.md, partie 6). Sur la porte web, le stockage est
//   commun aux onglets et à l'icône installée : le jeton rangé n'est effacé que s'il est encore celui que la demande a
//   envoyé (C6). « Me déconnecter » l'efface, quel qu'il soit (`oublierJeton`, `toutLeNavigateur` ; D-109).
// - La porte web (D-094 ; docs/etape-6/android-construction.md, C3) : dans la page servie à /jouer/, un quatrième
//   en-tête, `Elenchos-Porte: web`, et `Elenchos-Fabrication` porte le numéro écrit par le serveur dans la page ; depuis
//   l'intégration 3, un cinquième, `Elenchos-Ecrans`, la génération des écrans de la page (`GENERATION_DES_ECRANS_WEB`).
//   Dans l'application, `porte` n'est pas donné : rien ne change.

import * as natif from './natif.js';

/** @typedef {import('../src/contrat.ts').Routes} Routes */
/** @typedef {import('../src/contrat.ts').CodeErreur} CodeErreur */
/**
 * @template T
 * @typedef {import('../src/contrat.ts').Reponse<T>} Reponse
 */
/**
 * Le résultat d'un échange : `joint` faux si rien n'est revenu (pas de réseau, serveur muet, réponse illisible).
 * @template T
 * @typedef {{ joint: false } | { joint: true, reponse: Reponse<T> }} Resultat
 */

const DELAI_MS = 15000;

/** La génération des écrans de la porte web (en-tête `Elenchos-Ecrans`, CONTRAT.md, partie 12, C3). Une page restée
 *  ouverte sur une version d'avant ne l'envoie pas : le serveur ne lui sert que ce que ses écrans savent montrer
 *  (`defi_arrete`, la phrase de la semaine sans curseur). Elle monte d'un cran quand des écrans de la porte apprennent à
 *  montrer un état ou une forme nouvelle que le serveur garde pour eux ; jamais elle ne descend. L'application ne
 *  l'envoie pas : son numéro de fabrication en tient lieu. */
const GENERATION_DES_ECRANS_WEB = 1;

/** Les demandes de taille fixe (DECISIONS-TECHNIQUES.md, 1.18, « Les demandes ») : celles dont le corps porte une
 *  réponse, une raison ou un pari, et l'étape de la révélation où l'on est. Sans elle, sa longueur dirait « aucune » ou
 *  une raison, si un visage est posé ou retiré, et la sorte de l'étape (une attribution, le vote, quel badge ou quel
 *  titre), à quiconque voit passer la demande. Le corps part complété par des espaces jusqu'à la taille de sa route, ou
 *  jusqu'à son multiple suivant. Les espaces après le JSON sont du JSON valide : le serveur lit un corps complété comme
 *  un corps nu (celui d'une fabrication d'avant). Chaque taille est le plus grand corps que le serveur accepte, arrondi
 *  au Kio supérieur ; tests/socle/taille-fixe-sans-base.test.ts le vérifie. Liste fermée.
 *  @type {Readonly<Partial<Record<keyof Routes, number>>>} */
export const TAILLES_DES_DEMANDES = Object.freeze({
  'POST /api/repondre': 1024,
  'POST /api/entree/repondre': 1024,
  'POST /api/miroir/parier': 1024,
  'POST /api/revelation/etape': 1024,
  'POST /api/deviner/poser': 1024,
  'POST /api/deviner/pourquoi': 1024,
});

/**
 * Le corps d'un POST : le JSON de l'envoi ; pour une route de `TAILLES_DES_DEMANDES`, suivi d'espaces jusqu'à sa taille.
 * Exemple : `{"texte":"T06","position":3,"raison":"aucune"}` et `{"texte":"T06","position":5,"raison":2}` partent tous
 * deux en 1 024 octets.
 * @param {keyof Routes} route
 * @param {unknown} envoi
 * @returns {string}
 */
export function corpsDeLaDemande(route, envoi) {
  const json = JSON.stringify(envoi ?? {});
  const taille = TAILLES_DES_DEMANDES[route];
  if (taille === undefined) return json;
  const octets = new TextEncoder().encode(json).length;
  return json + ' '.repeat(Math.max(1, Math.ceil(octets / taille)) * taille - octets);
}

/** @type {{ serveur: string, fabrication: number, jeton: string | null, fabricationMinimale: number | null, porte: 'web' | null }} */
const etat = { serveur: '', fabrication: 0, jeton: null, fabricationMinimale: null, porte: null };

/**
 * L'adresse du serveur écrite dans la page à la fabrication, ou null si elle manque (marque non remplacée).
 * @returns {string | null}
 */
export function adresseServeur() {
  const balise = document.querySelector('meta[name="elenchos-serveur"]');
  const adresse = balise ? balise.getAttribute('content') ?? '' : '';
  return /^(https:\/\/[a-z0-9.-]+|http:\/\/localhost:[0-9]{2,5})$/.test(adresse) ? adresse : null;
}

/** @param {{ serveur: string, fabrication: number, jeton: string | null, porte?: 'web' }} reglages */
export function configurer(reglages) {
  etat.serveur = reglages.serveur;
  etat.fabrication = reglages.fabrication;
  etat.jeton = reglages.jeton;
  etat.porte = reglages.porte ?? null;
}

/** Range un nouveau jeton (connexion réussie) : dans le trousseau d'abord, puis pour les échanges suivants. @param {string} jeton */
export async function changerJeton(jeton) {
  await natif.ecrireJeton(jeton);
  etat.jeton = jeton;
}

/** Oublie le jeton de session, dans la mémoire du script et dans le trousseau (après « Tout effacer » ou la
 *  déconnexion, travail 2-9) : les échanges suivants partent sans session. Sur la porte web, une page qui n'a plus de
 *  jeton (un `non_connecte` l'a déjà oublié, voir `appeler`) n'efface rien : le jeton rangé, s'il y en a un, est celui
 *  d'un autre onglet ou de l'icône installée. Avec `toutLeNavigateur` (« Me déconnecter », touché et confirmé), le jeton
 *  rangé part, quel qu'il soit, depuis n'importe quelle page (C6 ; D-109). Dans l'application, le trousseau part dans
 *  tous les cas, comme avant (règle 0). @param {{ toutLeNavigateur?: boolean }} [o] */
export async function oublierJeton(o = {}) {
  const avant = etat.jeton;
  etat.jeton = null;
  if (etat.porte === 'web' && avant === null && o.toutLeNavigateur !== true) return;
  await natif.effacerJeton().catch(() => {});
}

/** La porte web, une page qui suit la déconnexion du navigateur (app.js, `suivreLaDeconnexion` ; C6) : elle oublie son
 *  jeton dans la mémoire du script seulement, sans toucher au stockage, et le rend, pour fermer sa session au serveur
 *  (`appeler`, option `jeton`). Rien ne l'appelle dans l'application. @returns {string | null} */
export function lacherJeton() {
  const jeton = etat.jeton;
  etat.jeton = null;
  return jeton;
}

/** Le jeton de session que cette page envoie, ou null. La porte web le compare à celui que range le stockage du
 *  navigateur, qu'un autre onglet a pu changer (app.js, `retirerApresDisparition`). */
export function jetonActuel() {
  return etat.jeton;
}

/** La plus récente `fabricationMinimale` reçue, ou null avant le premier échange. */
export function fabricationMinimale() {
  return etat.fabricationMinimale;
}

/** @param {unknown} v @returns {v is Reponse<unknown>} */
function estEnveloppe(v) {
  if (v === null || typeof v !== 'object') return false;
  const e = /** @type {Record<string, unknown>} */ (v);
  return typeof e.ok === 'boolean' && typeof e.fabricationMinimale === 'number' && typeof e.horloge === 'object'
    && (e.ok ? 'donnees' in e : typeof e.erreur === 'string');
}

/**
 * Un échange du contrat. Exemple : `appeler('POST /api/abonnement', { jeton })`.
 * @template {keyof Routes} R
 * @param {R} route
 * @param {Routes[R]['envoi']} envoi `null` pour un GET
 * @param {{ jeton?: string }} [o] `jeton` : celui à envoyer à la place de celui de la page, déjà oublié par elle (la
 *   porte web, `lacherJeton`). Un refus ne touche alors ni à la page, ni au stockage. Dans l'application, rien ne le donne.
 * @returns {Promise<Resultat<Routes[R]['recu']>>}
 */
export async function appeler(route, envoi, o = {}) {
  const [methode, chemin] = route.split(' ');
  if (!etat.serveur || (methode !== 'GET' && methode !== 'POST') || !chemin) return { joint: false };

  /** @type {Record<string, string>} */
  const entetes = { 'Elenchos-Fabrication': String(etat.fabrication) };
  const jetonEnvoye = o.jeton ?? etat.jeton;
  if (jetonEnvoye) entetes.Authorization = `Bearer ${jetonEnvoye}`;
  if (methode === 'POST') entetes['Content-Type'] = 'application/json';
  if (etat.porte === 'web') {
    entetes['Elenchos-Porte'] = 'web';
    entetes['Elenchos-Ecrans'] = String(GENERATION_DES_ECRANS_WEB);
  }

  const arret = new AbortController();
  const minuterie = setTimeout(() => arret.abort(), DELAI_MS);
  /** @type {unknown} */
  let corps;
  try {
    const reponse = await fetch(etat.serveur + chemin, {
      method: methode,
      headers: entetes,
      body: methode === 'POST' ? corpsDeLaDemande(route, envoi) : undefined,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      signal: arret.signal,
    });
    corps = await reponse.json();
  } catch {
    return { joint: false };
  } finally {
    clearTimeout(minuterie);
  }
  if (!estEnveloppe(corps)) return { joint: false };

  etat.fabricationMinimale = corps.fabricationMinimale;
  // `o.jeton === undefined` est une ceinture (revue de code de D-109, constat 3) : le jeton donné à part est déjà oublié
  // par la page, donc jamais égal à `etat.jeton`. Elle tient la promesse de l'option si un appel la donnait autrement.
  if (!corps.ok && corps.erreur === 'non_connecte' && o.jeton === undefined && jetonEnvoye !== null && etat.jeton === jetonEnvoye) {
    etat.jeton = null;
    // Sur la porte web, un autre onglet, ou l'icône installée, a pu ranger le jeton d'une nouvelle session pendant que
    // cette page gardait l'ancien : il reste. Dans l'application, le trousseau n'est qu'à elle : il part, comme avant
    // (règle 0 ; corrections de la revue des constats du 24, le jeton rangé).
    if (etat.porte !== 'web' || (await natif.lireJeton().catch(() => null)) === jetonEnvoye) await natif.effacerJeton().catch(() => {});
  }
  return { joint: true, reponse: /** @type {Reponse<Routes[R]['recu']>} */ (corps) };
}
