// Le message de 18h dans un navigateur (porte web, D-094 ; CONTRAT.md, partie 12, C7 à C9 ; DECISIONS-TECHNIQUES 1.13
// et partie 6). Construit le 22 décembre 2026.
// Origine : test-18h/src/push/chiffrement.ts, envoyeur.ts et services.ts (12 octobre 2026, « REPRIS pour le vrai jeu »),
// et les clés P-256 sous forme web de test-18h/src/crypto.ts (`completer32`, `clePriveeP256`), retirées du jeu le
// 16 octobre 2026 et reprises ici. Repris tels quels :
// - le chiffrement du message pour ce seul navigateur (RFC 8291, sur RFC 8188, codage « aes128gcm »), vérifié par
//   l'exemple chiffré de la RFC 8291 (annexe A), rejoué octet pour octet par les tests : Google l'achemine sans pouvoir
//   le lire (P-06, de nouveau en vigueur pour le web) ;
// - la signature de l'envoi par le jeton VAPID (RFC 8292, ES256) : `aud` est l'origine du service, `sub` l'adresse
//   publique du jeu (jamais une adresse e-mail), refait au bout de 6 heures, valable 12 heures ;
// - une demande en urgence « haute », 30 minutes de vie (au-delà, le message serait « manqué » : la même borne que le
//   rattrapage du planificateur et que le message d'Apple), sans redirection, 15 secondes au plus. L'alerte au porteur
//   d'un jour sans ménage (alerte.ts) demande 8 heures de vie, par l'option `dureeDeVieS`, comme chez Apple.
// Changé :
// - un seul service permis, celui de Chrome : `https://fcm.googleapis.com` (C7 ; Juridique, rapports/android-juridique.md).
//   L'abonnement n'en garde que le chemin (`jeton_web`, migration 0012) : l'hôte ne peut pas changer ;
// - le résultat a la forme de celui d'Apple (apns.ts) : le code HTTP, une raison d'une liste fermée, et `retirer`, vrai
//   quand le service répond 404 ou 410 (abonnement inconnu ou expiré, C7). Aucun autre refus ne retire rien ;
// - le contenu est `MessageWeb` (contrat.ts) : le même texte que pour Apple, l'adresse à ouvrir sous `/jouer/`, le
//   numéro d'envoi tiré au hasard.
// Rien du joueur dans le journal : ni chemin, ni clé, ni contenu. Ce module n'écrit rien lui-même.

import { createCipheriv, createECDH, createPrivateKey, hkdfSync, randomBytes, type KeyObject } from 'node:crypto';
import type { MessageWeb } from '../contrat.ts';
import { b64url, deB64url, jwtES256 } from './crypto.ts';
import type { Horloge } from './horloge.ts';

/** Le seul service d'acheminement permis : celui de Chrome (Google). */
export const HOTE_WEB = 'fcm.googleapis.com';
/** Le chemin d'une adresse du service (`jeton_web`) : la même forme que la base (migration 0012), 1000 signes au plus
 *  EN TOUT, « / » compris (`char_length(jeton_web) <= 1000`). Un signe de plus passerait ici et ferait refuser la ligne
 *  par la base : une erreur 500, et la ligne recopiée dans le journal de la base (P-07). */
export const FORME_JETON_WEB = /^\/[A-Za-z0-9_:/-]{16,999}$/;
/** La clé publique d'un navigateur (65 octets, forme non compressée) et son secret (16 octets), en base64url. */
export const FORME_P256DH = /^B[A-Za-z0-9_-]{86}$/;
export const FORME_AUTH = /^[A-Za-z0-9_-]{22}$/;

/** La durée de vie d'un message chez le service : il n'est plus livré après (18h30 pour le message de 18h). */
export const DUREE_DE_VIE_WEB_S = 30 * 60;
const DELAI_REQUETE_MS = 15_000;
/** Le jeton VAPID : refait au bout de 6 heures, valable 12 heures (le service en refuse un de plus de 24 heures). */
const RENOUVELLEMENT_VAPID_MS = 6 * 3_600_000;
const VALIDITE_VAPID_S = 12 * 3600;

/** Un abonnement, tel que la base le garde : le chemin chez le service, et les deux clés du navigateur. */
export type AbonnementWeb = { readonly jetonWeb: string; readonly p256dh: string; readonly auth: string };

/** Les raisons d'un échec, liste fermée : la demande n'a pas abouti (`reseau`), ou pas dans les 15 secondes (`delai`) ;
 *  ou le service a refusé (`refus`, le code HTTP dit lequel). */
export type RaisonWeb = 'reseau' | 'delai' | 'refus';
/** `statut` : le code HTTP du service, null si la demande n'a pas abouti. `retirer` : l'abonnement est inconnu ou
 *  expiré (404, 410) : le planificateur le retire. */
export type ResultatWeb = { statut: number | null; raison: RaisonWeb | null; retirer: boolean };

/** `dureeDeVieS` : la durée de vie du message chez le service, en secondes ; absente, `DUREE_DE_VIE_WEB_S` (30 minutes). */
export type OptionsEnvoiWeb = { readonly dureeDeVieS?: number };

export type EnvoyeurWeb = { envoyer(abonnement: AbonnementWeb, message: MessageWeb, options?: OptionsEnvoiWeb): Promise<ResultatWeb> };

/** Le réglage des deux clés VAPID, lu par config.ts : la clé publique telle que la page la donne au navigateur
 *  (`applicationServerKey`), et la clé privée, qui signe. */
export type ClesVapid = { readonly publique: string; readonly clePrivee: KeyObject };

// --- Les clés -------------------------------------------------------------------------------------------------------

/** Un texte base64url, avec ou sans « = » de remplissage ; null s'il est illisible. */
function octets(texte: string): Buffer | null {
  try {
    return deB64url(texte.replace(/=+$/, ''));
  } catch {
    return null;
  }
}

/** La clé privée d'une forme web (« d », 32 octets ; 31 si son premier octet était nul) complétée à 32 octets. */
export function completer32(d: Buffer): Buffer {
  return d.length > 0 && d.length < 32 ? Buffer.concat([Buffer.alloc(32 - d.length), d]) : d;
}

/** Les deux clés VAPID (VAPID_CLE_PUBLIQUE, VAPID_CLE_PRIVEE) : la clé publique, 65 octets en forme non compressée, et
 *  la clé privée, 32 octets, en base64url (la forme que tire `outils/cles-message-web.ts` ou la page
 *  `/preparer-message`). Rend null si l'une est illisible, ou si la clé publique n'est pas celle de la clé privée. */
export function lireClesVapid(publique: string, privee: string): ClesVapid | null {
  const pub = octets(publique.trim());
  const d = octets(privee.trim());
  if (pub === null || d === null) return null;
  const d32 = completer32(d);
  if (pub.length !== 65 || pub[0] !== 4 || d32.length !== 32) return null;
  try {
    const ecdh = createECDH('prime256v1');
    ecdh.setPrivateKey(d32);
    if (!ecdh.getPublicKey().equals(pub)) return null;
    const clePrivee = createPrivateKey({
      key: { kty: 'EC', crv: 'P-256', d: b64url(d32), x: b64url(pub.subarray(1, 33)), y: b64url(pub.subarray(33, 65)) },
      format: 'jwk',
    });
    return { publique: b64url(pub), clePrivee };
  } catch {
    return null;
  }
}

/** Une paire neuve, tirée sur cette machine, sans réseau (l'outil `outils/cles-message-web.ts`, les tests). */
export function tirerClesVapid(): { publique: string; privee: string } {
  const e = createECDH('prime256v1');
  e.generateKeys();
  return { publique: b64url(e.getPublicKey()), privee: b64url(completer32(e.getPrivateKey())) };
}

// --- L'abonnement ---------------------------------------------------------------------------------------------------

/** Le chemin d'une adresse d'abonnement donnée par le navigateur, si elle est permise : `https://`, sur la seule
 *  `fcm.googleapis.com`, sans identifiants, sans port autre que 443, sans rien après « ? » ni « # », et telle quelle
 *  (une adresse que la lecture changerait, `..` ou majuscules dans l'hôte, est refusée). Rend null sinon. */
export function cheminDuService(adresse: string): string | null {
  if (adresse.length > 1100) return null;
  let u: URL;
  try {
    u = new URL(adresse);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' || u.username !== '' || u.password !== '' || (u.port !== '' && u.port !== '443')) return null;
  if (u.hostname !== HOTE_WEB || u.search !== '' || u.hash !== '' || adresse.includes('?') || adresse.includes('#')) return null;
  if (adresse !== `https://${HOTE_WEB}${u.pathname}` && adresse !== `https://${HOTE_WEB}:443${u.pathname}`) return null;
  return FORME_JETON_WEB.test(u.pathname) ? u.pathname : null;
}

/** Les deux clés d'un abonnement, ramenées à leur forme sans « = » ; null si l'une est illisible ou de mauvaise taille
 *  (la clé publique : 65 octets qui commencent par 4, un point de la courbe P-256 ; le secret : 16 octets). Une clé qui
 *  n'est pas un point de la courbe ferait échouer chaque envoi, soir après soir : elle est refusée tout de suite,
 *  comme le faisait l'essai d'octobre (un chiffrement à blanc). */
export function clesDuNavigateur(p256dh: string, auth: string): { p256dh: string; auth: string } | null {
  if (p256dh.length > 100 || auth.length > 30) return null;
  const pub = octets(p256dh);
  const secret = octets(auth);
  if (pub === null || secret === null || pub.length !== 65 || pub[0] !== 4 || secret.length !== 16) return null;
  try {
    const essai = createECDH('prime256v1');
    essai.generateKeys();
    essai.computeSecret(pub);
  } catch {
    return null;
  }
  const sortie = { p256dh: b64url(pub), auth: b64url(secret) };
  return FORME_P256DH.test(sortie.p256dh) && FORME_AUTH.test(sortie.auth) ? sortie : null;
}

// --- Le chiffrement (RFC 8291) --------------------------------------------------------------------------------------

/** Pour les tests seulement : imposer la clé éphémère et le sel de l'exemple de la RFC. */
export type ReglagesDeTest = { clePriveeServeur?: Buffer; sel?: Buffer };

const TAILLE_ENREGISTREMENT = 4096;
export const TAILLE_MAX_CONTENU = 3993; // 4096 - 86 (en-tête) - 16 (étiquette) - 1 (délimiteur)
/** La taille du clair de chaque envoi, délimiteur et remplissage compris (RFC 8188, 2 ; RFC 8291, 4) : tous les
 *  messages du jeu font alors la même taille chez le service. Sans cela, la longueur du chiffré dit à Google laquelle
 *  des six formes du message de 18h part (qui a une révélation qui l'attend, qui n'a rien), et la longueur du pseudo
 *  de l'annonce d'arrivée. Un contenu plus long (aucun aujourd'hui : un texte de 300 signes au plus) part sans
 *  remplissage. */
export const TAILLE_DU_CLAIR = 1024;

/** Chiffre un contenu pour le seul navigateur dont ce sont les clés. Refuse (lève) sans clés lisibles : jamais de
 *  message en clair (P-06). */
export function chiffrerMessage(contenu: Buffer, cles: { p256dh: string; auth: string }, test: ReglagesDeTest = {}, tailleDuClair = 0): Buffer {
  if (!cles || typeof cles.p256dh !== 'string' || typeof cles.auth !== 'string') {
    throw new Error('envoi refusé : pas de clés de chiffrement (P-06)');
  }
  const clePubliqueNavigateur = octets(cles.p256dh);
  const secretAuth = octets(cles.auth);
  if (clePubliqueNavigateur === null || secretAuth === null || clePubliqueNavigateur.length !== 65 || clePubliqueNavigateur[0] !== 4
    || secretAuth.length !== 16) {
    throw new Error('envoi refusé : clés de chiffrement illisibles (P-06)');
  }
  if (contenu.length > TAILLE_MAX_CONTENU) throw new Error('message trop long');

  const ecdh = createECDH('prime256v1');
  if (test.clePriveeServeur) ecdh.setPrivateKey(test.clePriveeServeur);
  else ecdh.generateKeys();
  const clePubliqueServeur = ecdh.getPublicKey();
  const secretPartage = ecdh.computeSecret(clePubliqueNavigateur);
  const sel = test.sel ?? randomBytes(16);

  // RFC 8291, partie 3.4 : « WebPush: info » || 0x00 || clé du navigateur || clé du serveur.
  const infoCle = Buffer.concat([Buffer.from('WebPush: info\0', 'latin1'), clePubliqueNavigateur, clePubliqueServeur]);
  const ikm = Buffer.from(hkdfSync('sha256', secretPartage, secretAuth, infoCle, 32));
  // RFC 8188, parties 2.2 et 2.3.
  const cek = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: aes128gcm\0', 'latin1'), 16));
  const nonce = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: nonce\0', 'latin1'), 12));

  // Un seul enregistrement : le contenu, puis le délimiteur 0x02 (dernier enregistrement), puis des zéros jusqu'à
  // `tailleDuClair` (le remplissage, que le navigateur retire ; 0 : sans remplissage, comme l'exemple de la RFC).
  const clair = Buffer.concat([contenu, Buffer.from([2]), Buffer.alloc(Math.max(0, tailleDuClair - contenu.length - 1))]);
  const chiffreur = createCipheriv('aes-128-gcm', cek, nonce);
  const chiffre = Buffer.concat([chiffreur.update(clair), chiffreur.final(), chiffreur.getAuthTag()]);

  const entete = Buffer.alloc(16 + 4 + 1);
  sel.copy(entete, 0);
  entete.writeUInt32BE(TAILLE_ENREGISTREMENT, 16);
  entete.writeUInt8(clePubliqueServeur.length, 20);
  return Buffer.concat([entete, clePubliqueServeur, chiffre]);
}

// --- Le contenu -----------------------------------------------------------------------------------------------------

/** Le contenu d'un message web (`MessageWeb`, contrat.ts) : le même texte que pour Apple, l'adresse à ouvrir au toucher
 *  (`/jouer/`, sur l'adresse publique), le numéro d'envoi tiré au hasard. Rien de personnel, sauf le pseudo de
 *  l'annonce d'arrivée (P-05), et le tout chiffré pour ce seul navigateur (P-06). */
export function messageWeb(texte: string, envoi: string, adressePublique: string): MessageWeb {
  return { notification: { title: 'Elenchos', body: texte, lang: 'fr', navigate: `${adressePublique}/jouer/`, data: { envoi } } };
}

// --- L'envoi --------------------------------------------------------------------------------------------------------

export type OptionsEnvoyeurWeb = {
  vapid: ClesVapid;
  /** L'adresse publique du jeu (`sub` du jeton VAPID : une adresse https, jamais une adresse e-mail). */
  adressePublique: string;
  horloge: Horloge;
  /** Remplaçable par les tests (un faux service). */
  fetch?: typeof fetch;
  /** 15 secondes par défaut ; plus court dans les tests. */
  delaiMs?: number;
};

export function creerEnvoyeurWeb(o: OptionsEnvoyeurWeb): EnvoyeurWeb {
  const fetchImpl = o.fetch ?? fetch;
  const audience = `https://${HOTE_WEB}`;
  let jeton: { valeur: string; cree: number } | null = null;

  function jetonVapid(): string {
    const maintenant = o.horloge.maintenant().getTime();
    if (jeton && maintenant - jeton.cree < RENOUVELLEMENT_VAPID_MS) return jeton.valeur;
    const t = Math.floor(maintenant / 1000);
    const valeur = jwtES256({ typ: 'JWT' }, { aud: audience, exp: t + VALIDITE_VAPID_S, sub: o.adressePublique }, o.vapid.clePrivee);
    jeton = { valeur, cree: maintenant };
    return valeur;
  }

  return {
    async envoyer(abonnement, message, options = {}) {
      if (!FORME_JETON_WEB.test(abonnement.jetonWeb)) return { statut: null, raison: 'refus', retirer: false };
      const corps = chiffrerMessage(Buffer.from(JSON.stringify(message), 'utf8'), abonnement, {}, TAILLE_DU_CLAIR);
      let reponse: Response;
      try {
        reponse = await fetchImpl(`${audience}${abonnement.jetonWeb}`, {
          method: 'POST',
          headers: {
            TTL: String(options.dureeDeVieS ?? DUREE_DE_VIE_WEB_S),
            Urgency: 'high',
            'Content-Encoding': 'aes128gcm',
            'Content-Type': 'application/octet-stream',
            Authorization: `vapid t=${jetonVapid()}, k=${o.vapid.publique}`,
          },
          body: corps,
          redirect: 'error',
          signal: AbortSignal.timeout(o.delaiMs ?? DELAI_REQUETE_MS),
        });
      } catch (e) {
        const nom = e && typeof e === 'object' && 'name' in e && typeof e.name === 'string' ? e.name : '';
        return { statut: null, raison: nom === 'TimeoutError' ? 'delai' : 'reseau', retirer: false };
      }
      // Le corps de la réponse n'est jamais lu : il ne sert à rien, et pourrait porter n'importe quoi.
      await reponse.body?.cancel().catch(() => undefined);
      const statut = reponse.status;
      return { statut, raison: statut >= 300 ? 'refus' : null, retirer: statut === 404 || statut === 410 };
    },
  };
}
