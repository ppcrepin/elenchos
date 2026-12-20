// La connexion avec Google, par la feuille du système de l'iPhone (CONTRAT.md, 2.5 ; DECISIONS-TECHNIQUES 1.14).
// Étape 2, travail 2-3 (20 décembre 2026). Origine : test-18h/src/connexion.ts (REPRIS : la bibliothèque oauth4webapi,
// certifiée OpenID et sans dépendance ; le flux « code d'autorisation » avec `state`, `nonce` et PKCE ; le retour par
// formulaire). Ce qui change pour l'application :
// - on ne demande QUE l'identifiant (`scope=openid`) : ni l'adresse, ni le nom, ni la photo (D-061 : « Apple et Google
//   ne fournissent que l'identifiant » ; P-03). test-18h demandait aussi l'adresse ;
// - l'adresse de retour est `{ADRESSE_PUBLIQUE}/connexion/google/retour`, en `response_mode=form_post` : le code de Google
//   n'apparaît jamais dans une adresse (P-08). La feuille du système la suit, puis notre serveur la mène à
//   `elenchos://connexion#code=…` (connexion.ts) ;
// - un compte Google d'organisation (Google Workspace : employeur, lycée) est refusé (P-41 ; règle 4 de Juridique,
//   `docs/onboarding.md`) : son jeton porte la revendication `hd`, le domaine de l'organisation. À VÉRIFIER sur un vrai
//   compte d'organisation : que `hd` est bien dans le jeton avec la seule portée `openid` (de mémoire, la documentation
//   de Google dit seulement « fourni si l'utilisateur appartient à une organisation ») ;
// - le jeton d'identité arrive directement de Google, sur une connexion chiffrée et vérifiée : OpenID Connect (partie
//   3.1.3.7, point 6) permet alors de ne pas en vérifier la signature. Tout le reste est vérifié par la bibliothèque :
//   émetteur, application visée, échéance, nonce ;
// - l'heure est celle du serveur à l'arrivée du retour (`maintenant`), pas celle de la machine : la bibliothèque juge
//   l'échéance du jeton avec l'écart entre les deux (`clockSkew`), pour que l'horloge accélérée du développement et les
//   tests restent justes.
// Rien de Google n'est chargé dans l'application avant le toucher (P-10) : elle n'ouvre la feuille que sur l'adresse que
// le serveur rend, après le toucher sur « Continuer avec Google ».

import * as oauth from 'oauth4webapi';

/** Valeurs de https://accounts.google.com/.well-known/openid-configuration (lues le 12 octobre 2026, test-18h). */
export const SERVEUR_GOOGLE: oauth.AuthorizationServer = {
  issuer: 'https://accounts.google.com',
  authorization_endpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  token_endpoint: 'https://oauth2.googleapis.com/token',
  jwks_uri: 'https://www.googleapis.com/oauth2/v3/certs',
};

export const CHEMIN_RETOUR_GOOGLE = '/connexion/google/retour';

export function adresseDeRetourGoogle(adressePublique: string): string {
  return `${adressePublique}${CHEMIN_RETOUR_GOOGLE}`;
}

/** Pourquoi un retour de Google ne donne pas d'identité : le joueur a refusé chez Google (ou Google a refusé), l'état
 *  ne correspond pas, ou le jeton n'a pas passé les vérifications (ou Google n'a pas répondu). */
export class RefusGoogle extends Error {
  override name = 'Error';
  readonly raison: 'refus_fournisseur' | 'etat' | 'jeton';
  constructor(raison: 'refus_fournisseur' | 'etat' | 'jeton') {
    super('retour de Google refusé');
    this.raison = raison;
  }
}

/** Ce que la connexion attend du retour : ce qu'elle a tiré au début (connexion_en_cours). */
export type AttenduGoogle = { readonly etat: string; readonly nonce: string; readonly verificateur: string };

/** Ce qu'on garde d'un retour réussi : l'identifiant chez Google (jamais gardé tel quel : connexion.ts n'en garde que
 *  l'empreinte, avec CLE_IDENTITES), et si le compte est celui d'une organisation. */
export type IdentiteGoogle = { readonly sub: string; readonly organisation: boolean };

export type ClientGoogle = {
  /** L'adresse de Google à ouvrir dans la feuille du système. */
  adresse(a: AttenduGoogle): Promise<string>;
  /** Le retour, par formulaire : vérifie l'état, échange le code (avec le vérificateur PKCE), vérifie le jeton, à l'heure
   *  du serveur `maintenant`. */
  retour(parametres: URLSearchParams, a: AttenduGoogle, maintenant: Date): Promise<IdentiteGoogle>;
};

export type OptionsGoogle = {
  idClient: string;
  secretClient: string;
  adressePublique: string;
  /** Remplaçable par les tests (un faux Google). */
  fetch?: typeof fetch;
};

export function creerClientGoogle(o: OptionsGoogle): ClientGoogle {
  const fetchImpl = o.fetch ?? fetch;
  const retour = adresseDeRetourGoogle(o.adressePublique);
  /** Le client, avec l'écart entre l'heure du serveur et celle de la machine, en secondes. */
  const client = (maintenant: Date): oauth.Client => ({
    client_id: o.idClient,
    [oauth.clockSkew]: Math.round((maintenant.getTime() - Date.now()) / 1000),
  });

  return {
    async adresse(a) {
      const u = new URL(SERVEUR_GOOGLE.authorization_endpoint as string);
      u.searchParams.set('client_id', o.idClient);
      u.searchParams.set('redirect_uri', retour);
      u.searchParams.set('response_type', 'code');
      u.searchParams.set('response_mode', 'form_post');
      u.searchParams.set('scope', 'openid');
      u.searchParams.set('state', a.etat);
      u.searchParams.set('nonce', a.nonce);
      u.searchParams.set('code_challenge', await oauth.calculatePKCECodeChallenge(a.verificateur));
      u.searchParams.set('code_challenge_method', 'S256');
      return u.toString();
    },

    async retour(parametres, a, maintenant) {
      const c = client(maintenant);
      let rappel: URLSearchParams;
      try {
        // On ne lit que ces champs ; les autres (portée, `authuser`, `hd`, `prompt`) sont ignorés.
        const utiles = new URLSearchParams();
        for (const nom of ['code', 'state', 'error', 'iss']) {
          const v = parametres.get(nom);
          if (v !== null) utiles.set(nom, v);
        }
        rappel = oauth.validateAuthResponse(SERVEUR_GOOGLE, c, utiles, a.etat);
      } catch (e) {
        throw new RefusGoogle(e instanceof oauth.AuthorizationResponseError ? 'refus_fournisseur' : 'etat');
      }
      try {
        const reponse = await oauth.authorizationCodeGrantRequest(
          SERVEUR_GOOGLE, c, oauth.ClientSecretPost(o.secretClient), rappel, retour, a.verificateur,
          { [oauth.customFetch]: fetchImpl, signal: AbortSignal.timeout(15_000) },
        );
        const resultat = await oauth.processAuthorizationCodeResponse(SERVEUR_GOOGLE, c, reponse, {
          expectedNonce: a.nonce,
          requireIdToken: true,
        });
        const r = oauth.getValidatedIdTokenClaims(resultat);
        if (!r || typeof r.sub !== 'string' || !/^[A-Za-z0-9._-]{1,255}$/.test(r.sub)) throw new RefusGoogle('jeton');
        // Un compte d'organisation porte le domaine de l'organisation (`hd`) ; un compte personnel ne le porte pas.
        const organisation = typeof r.hd === 'string' && r.hd.length > 0;
        return { sub: r.sub, organisation };
      } catch (e) {
        if (e instanceof RefusGoogle) throw e;
        throw new RefusGoogle('jeton');
      }
    },
  };
}
