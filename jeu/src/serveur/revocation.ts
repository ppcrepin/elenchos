// La révocation chez Apple, à « Tout effacer » (CONTRAT.md, 2.12 ; D-065, rappel ; P-38 ; DECISIONS-TECHNIQUES 1.14).
// Étape 2, travail 2-9. Seulement `node:crypto` et `fetch` : aucune bibliothèque.
//
// Le chemin, vérifié le 20 décembre 2026 dans la documentation d'Apple (« Token validation », « Token revocation »,
// « Creating a client secret », TN3194) :
// 1. l'application ouvre la feuille d'Apple au toucher sur « Tout effacer » (natif.autorisationApple, travail 2-11) ;
//    elle rend un code d'autorisation, valable quelques minutes, une fois ;
// 2. le serveur l'échange : `POST https://appleid.apple.com/auth/token`, en formulaire, avec `client_id` (l'identifiant
//    de l'application), `client_secret` (un jeton ES256 signé par la clé « Se connecter avec Apple », plus bas), `code`
//    et `grant_type=authorization_code` ; sans `redirect_uri`, que la feuille native ne donne pas. Apple rend un jeton
//    de rafraîchissement, un jeton d'accès et un jeton d'identité ;
// 3. le serveur vérifie que ce jeton d'identité est bien celui du compte effacé : son identifiant (« sub »), passé par
//    la clé des identités, doit avoir l'empreinte que le compte avait (lue AVANT l'effacement). Un autre identifiant
//    Apple peut être ouvert sur l'iPhone : on ne révoque jamais le lien d'une autre personne. Le jeton vient d'Apple
//    par un échange direct en https : le serveur d'Apple est authentifié par TLS, ce qui tient lieu de la signature
//    (OpenID Connect Core 1.0, 3.1.3.7, point 6). On ne lit que l'émetteur, l'application visée et « sub » ;
// 4. le serveur demande la révocation : `POST https://appleid.apple.com/auth/revoke`, avec le jeton de rafraîchissement
//    (`token_type_hint=refresh_token`), ou le jeton d'accès s'il n'y en a pas. Une réponse 200 vaut révocation : Elenchos
//    quitte la liste « Se connecter avec Apple » du compte Apple ;
// 5. rien n'est gardé : ni le code, ni les jetons, ni « sub ». Le journal ne dit que l'issue et une raison d'une liste
//    fermée, jamais une réponse d'Apple.
//
// Un échec, à n'importe quelle étape (réglage absent, Apple muet ou refusant, autre compte), rend `revoque: false` : N14
// dit alors comment retirer Elenchos soi-même. Il ne bloque jamais l'effacement, déjà fait quand on arrive ici.

import type { KeyObject } from 'node:crypto';
import { EMETTEUR_APPLE } from './apple.ts';
import type { Config } from './config.ts';
import { deB64url, empreinteIdentite, jwtES256 } from './crypto.ts';

export const ADRESSE_JETON_APPLE = 'https://appleid.apple.com/auth/token';
export const ADRESSE_REVOCATION_APPLE = 'https://appleid.apple.com/auth/revoke';

/** Combien de temps vaut le secret client : il ne sert qu'à deux échanges, dans la même demande (Apple accepte six mois
 *  au plus). */
const VIE_DU_SECRET_S = 300;
const DELAI_MS = 10_000;
/** Le code d'autorisation que rend la feuille d'Apple : de 1 à 2 048 signes ASCII visibles (comme natif.js, 2-11). */
export const CODE_AUTORISATION = /^[\x21-\x7e]{1,2048}$/;

/** Pourquoi la révocation n'a pas eu lieu : une liste fermée, la seule chose qui aille au journal (champ `erreur`). */
export const RAISONS_REVOCATION = [
  'sans_reglage', 'code_illisible', 'injoignable', 'echange_refuse', 'reponse_illisible', 'autre_compte', 'revocation_refusee',
] as const;
export type RaisonRevocation = (typeof RAISONS_REVOCATION)[number];
export type IssueRevocation = { readonly revoque: true } | { readonly revoque: false; readonly raison: RaisonRevocation };

type ReglagesRevocation = { idEquipe: string; idCle: string; clePrivee: KeyObject; idApplication: string };

/** Le secret client d'Apple : un jeton ES256, `kid` la clé « Se connecter avec Apple », émis par l'équipe, pour
 *  `https://appleid.apple.com`, au nom de l'application (« Creating a client secret »). */
export function secretClientApple(r: ReglagesRevocation, maintenant: Date): string {
  const iat = Math.floor(maintenant.getTime() / 1000);
  return jwtES256({ kid: r.idCle, typ: 'JWT' }, { iss: r.idEquipe, iat, exp: iat + VIE_DU_SECRET_S, aud: EMETTEUR_APPLE, sub: r.idApplication }, r.clePrivee);
}

/** Le contenu d'un jeton d'identité, sans vérifier sa signature (étape 3 de l'en-tête) ; null s'il est illisible. */
function contenuDuJeton(jeton: unknown): Record<string, unknown> | null {
  if (typeof jeton !== 'string' || jeton.length > 8192) return null;
  const morceaux = jeton.split('.');
  if (morceaux.length !== 3 || !morceaux.every((m) => /^[A-Za-z0-9_-]+$/.test(m))) return null;
  try {
    const v: unknown = JSON.parse(deB64url(morceaux[1] as string).toString('utf8'));
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

async function formulaire(f: typeof fetch, adresse: string, champs: Record<string, string>): Promise<Response | null> {
  try {
    return await f(adresse, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
      body: new URLSearchParams(champs).toString(),
      redirect: 'error',
      signal: AbortSignal.timeout(DELAI_MS),
    });
  } catch {
    return null;
  }
}

export type DemandeRevocation = {
  readonly reglages: Config['revocation'];
  readonly cleIdentites: Buffer | null;
  /** Le code d'autorisation rendu par la feuille d'Apple. */
  readonly code: string;
  /** Les empreintes d'identité Apple du compte effacé, lues avant l'effacement (la voie `apple` de `identite`). */
  readonly empreintes: readonly string[];
  readonly maintenant: Date;
  /** `fetch`, remplaçable par les tests (un faux Apple). */
  readonly fetch?: typeof fetch;
};

/** Échange le code, vérifie que c'est le même compte Apple, puis révoque. Ne lève jamais : un échec rend sa raison. */
export async function revoquerChezApple(d: DemandeRevocation): Promise<IssueRevocation> {
  const r = d.reglages;
  if (r === null || d.cleIdentites === null) return { revoque: false, raison: 'sans_reglage' };
  if (!CODE_AUTORISATION.test(d.code)) return { revoque: false, raison: 'code_illisible' };
  if (d.empreintes.length === 0) return { revoque: false, raison: 'autre_compte' };
  const f = d.fetch ?? fetch;
  const secret = secretClientApple(r, d.maintenant);

  const echange = await formulaire(f, ADRESSE_JETON_APPLE, {
    client_id: r.idApplication, client_secret: secret, code: d.code, grant_type: 'authorization_code',
  });
  if (echange === null) return { revoque: false, raison: 'injoignable' };
  if (!echange.ok) return { revoque: false, raison: 'echange_refuse' };
  let corps: Record<string, unknown>;
  try {
    const v: unknown = await echange.json();
    if (!v || typeof v !== 'object' || Array.isArray(v)) return { revoque: false, raison: 'reponse_illisible' };
    corps = v as Record<string, unknown>;
  } catch {
    return { revoque: false, raison: 'reponse_illisible' };
  }
  const identite = contenuDuJeton(corps.id_token);
  const aud = identite?.aud;
  const pourNous = aud === r.idApplication || (Array.isArray(aud) && aud.length === 1 && aud[0] === r.idApplication);
  if (identite === null || identite.iss !== EMETTEUR_APPLE || !pourNous || typeof identite.sub !== 'string'
    || !/^[A-Za-z0-9._-]{1,255}$/.test(identite.sub)) {
    return { revoque: false, raison: 'reponse_illisible' };
  }
  const empreinte = empreinteIdentite(d.cleIdentites, 'identite', `apple:${identite.sub}`);
  if (!d.empreintes.includes(empreinte)) return { revoque: false, raison: 'autre_compte' };

  const rafraichissement = typeof corps.refresh_token === 'string' && corps.refresh_token.length > 0 ? corps.refresh_token : null;
  const acces = typeof corps.access_token === 'string' && corps.access_token.length > 0 ? corps.access_token : null;
  const jeton = rafraichissement ?? acces;
  if (jeton === null) return { revoque: false, raison: 'reponse_illisible' };
  const revocation = await formulaire(f, ADRESSE_REVOCATION_APPLE, {
    client_id: r.idApplication, client_secret: secret, token: jeton,
    token_type_hint: rafraichissement !== null ? 'refresh_token' : 'access_token',
  });
  if (revocation === null) return { revoque: false, raison: 'injoignable' };
  return revocation.status === 200 ? { revoque: true } : { revoque: false, raison: 'revocation_refusee' };
}
