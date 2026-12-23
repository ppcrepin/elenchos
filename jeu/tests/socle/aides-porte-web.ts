// Les aides des tests de la porte web (D-094 ; CONTRAT.md, partie 12) : un faux navigateur abonné (ses deux clés), le
// déchiffrement de ce qu'il reçoit (RFC 8291), un faux service de Chrome, et un dossier de faux fichiers du navigateur
// (`jeu/web/` est écrit par Front-end : les tests n'en dépendent pas).
// Origine : test-18h/tests/aides/outils.ts (`fauxTelephone`, `dechiffrer`, `fauxService`), 12 octobre 2026, repris.
// Les clés sont tirées pour l'occasion, à chaque test : aucune clé réelle (D-048).

import { createDecipheriv, createECDH, createPublicKey, generateKeyPairSync, hkdfSync, randomBytes, randomUUID, sign, verify } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { b64url } from '../../src/serveur/crypto.ts';

/** Un faux navigateur abonné au service de Chrome : son adresse, ses deux clés, et de quoi déchiffrer. */
export function fauxNavigateur(trace = 'Trace7Q2') {
  const ecdh = createECDH('prime256v1');
  ecdh.generateKeys();
  const auth = randomBytes(16);
  const chemin = `/fcm/send/nav${trace}-${randomUUID().replaceAll('-', '')}:APA91b${'x'.repeat(60)}`;
  return {
    ecdh, auth, chemin,
    adresse: `https://fcm.googleapis.com${chemin}`,
    cles: { p256dh: b64url(ecdh.getPublicKey()), auth: b64url(auth) },
  };
}
export type FauxNavigateur = ReturnType<typeof fauxNavigateur>;

/** Ce que le navigateur lit (RFC 8291) : lève si ce n'est pas pour lui. */
export function dechiffrer(corps: Buffer, nav: { ecdh: ReturnType<typeof createECDH>; auth: Buffer }): string {
  const sel = corps.subarray(0, 16);
  const longueurCle = corps.readUInt8(20);
  const cleServeur = corps.subarray(21, 21 + longueurCle);
  const chiffre = corps.subarray(21 + longueurCle);
  const secret = nav.ecdh.computeSecret(cleServeur);
  const info = Buffer.concat([Buffer.from('WebPush: info\0', 'latin1'), nav.ecdh.getPublicKey(), cleServeur]);
  const ikm = Buffer.from(hkdfSync('sha256', secret, nav.auth, info, 32));
  const cek = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: aes128gcm\0', 'latin1'), 16));
  const nonce = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: nonce\0', 'latin1'), 12));
  const d = createDecipheriv('aes-128-gcm', cek, nonce);
  d.setAuthTag(chiffre.subarray(chiffre.length - 16));
  const clair = Buffer.concat([d.update(chiffre.subarray(0, chiffre.length - 16)), d.final()]);
  let fin = clair.length - 1;
  while (fin >= 0 && clair[fin] === 0) fin -= 1;
  if (clair[fin] !== 2) throw new Error('délimiteur absent');
  return clair.subarray(0, fin).toString('utf8');
}

export type DemandeRecue = { url: string; entetes: Record<string, string>; corps: Buffer; redirect: RequestInit['redirect'] };

/** Un faux service de Chrome : note chaque demande, répond par le code voulu. */
export function fauxServiceWeb(reponse: (url: string) => number = () => 201) {
  const demandes: DemandeRecue[] = [];
  const faux = (async (entree: string | URL | Request, init?: RequestInit) => {
    const url = String(entree);
    const entetes: Record<string, string> = {};
    new Headers(init?.headers).forEach((v, k) => { entetes[k] = v; });
    demandes.push({ url, entetes, corps: Buffer.from(init?.body as Uint8Array), redirect: init?.redirect });
    return new Response(null, { status: reponse(url) });
  }) as typeof fetch;
  return { fetch: faux, demandes };
}

/** Le jeton VAPID d'un en-tête `Authorization: vapid t=…, k=…`, vérifié avec la clé `k` : rend son contenu. */
export function lireJetonVapid(entete: string): { contenu: Record<string, unknown>; cle: string } {
  const m = /^vapid t=([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+), k=([A-Za-z0-9_-]{87})$/.exec(entete);
  if (!m || !m[1] || !m[2]) throw new Error('en-tête VAPID illisible');
  const [e, c, s] = m[1].split('.') as [string, string, string];
  const pub = Buffer.from(m[2], 'base64url');
  const cle = createPublicKey({
    key: { kty: 'EC', crv: 'P-256', x: b64url(pub.subarray(1, 33)), y: b64url(pub.subarray(33, 65)) }, format: 'jwk',
  });
  const entete2 = JSON.parse(Buffer.from(e, 'base64url').toString('utf8')) as Record<string, unknown>;
  if (entete2.alg !== 'ES256') throw new Error('algorithme');
  if (!verify('sha256', Buffer.from(`${e}.${c}`), { key: cle, dsaEncoding: 'ieee-p1363' }, Buffer.from(s, 'base64url'))) {
    throw new Error('signature fausse');
  }
  return { contenu: JSON.parse(Buffer.from(c, 'base64url').toString('utf8')) as Record<string, unknown>, cle: m[2] };
}

/** Un dossier de faux fichiers du navigateur, comme `jeu/web/` : le service worker, la version web de `natif.js`, ses
 *  mots, le manifeste, une icône, un fichier qui remplace celui de l'interface (`secours.js`), et des fichiers qui ne doivent
 *  jamais être servis (une page, un fichier caché, une extension hors liste). */
export function dossierWebDeTest(): string {
  const d = mkdtempSync(join(tmpdir(), 'elenchos-porte-web-'));
  writeFileSync(join(d, 'sw.js'), "// faux service worker\nself.addEventListener('push', () => {});\n");
  writeFileSync(join(d, 'natif-web.js'), '// fausse version web de natif.js\nexport const porte = "web";\n');
  writeFileSync(join(d, 'textes-web.js'), '// faux mots du navigateur\nexport const WEB = {};\n');
  writeFileSync(join(d, 'manifest.webmanifest'), JSON.stringify({ name: 'Elenchos', start_url: '/jouer/', scope: '/jouer/', display: 'standalone' }));
  writeFileSync(join(d, 'secours.js'), '// faux secours du navigateur\n');
  mkdirSync(join(d, 'icones'));
  writeFileSync(join(d, 'icones', 'icone-192.png'), Buffer.from('89504e470d0a1a0a', 'hex'));
  writeFileSync(join(d, 'page.html'), '<!doctype html><title>jamais</title>');
  writeFileSync(join(d, '.cache.js'), '// caché');
  writeFileSync(join(d, 'donnees.json'), '{}');
  return d;
}

/** La porte (ou toute autre chose) faite sur un dossier de `dossierWebDeTest`, puis le dossier effacé : la porte lit ses
 *  fichiers une fois, à sa création, et les sert de la mémoire (porte-web.ts, C2). */
export function avecDossierWebDeTest<T>(faire: (dossier: string) => T): T {
  const d = dossierWebDeTest();
  try {
    return faire(d);
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
}

/** Un faux Google (le point d'échange des codes, `https://oauth2.googleapis.com/token`) : `preparer` lui donne un code et
 *  ce que son jeton d'identité dira (`nonce`, `sub`). Ajouté à l'intégration pour les tests du navigateur contre le vrai
 *  serveur (tests/navigateur/porte-web-serveur.test.ts) ; le même que celui de porte-web.test.ts. */
export function fauxGoogle(horloge: () => Date, idClient: string) {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const codes = new Map<string, Record<string, unknown>>();
  const jeton = (rev: Record<string, unknown>) => {
    const t = Math.floor(horloge().getTime() / 1000);
    const contenu = { iss: 'https://accounts.google.com', aud: idClient, iat: t, exp: t + 600, ...rev };
    const m = `${b64url(Buffer.from(JSON.stringify({ alg: 'RS256', kid: 'g1', typ: 'JWT' })))}.${b64url(Buffer.from(JSON.stringify(contenu)))}`;
    return `${m}.${b64url(sign('sha256', Buffer.from(m), privateKey))}`;
  };
  const faux: typeof fetch = async (entree, init) => {
    const url = entree instanceof Request ? entree.url : String(entree);
    const corps = init?.body === undefined || init.body === null ? '' : String(init.body);
    if (url === 'https://oauth2.googleapis.com/token') {
      const rev = codes.get(new URLSearchParams(corps).get('code') ?? '');
      if (!rev) return new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400, headers: { 'content-type': 'application/json' } });
      return new Response(JSON.stringify({ access_token: 'a', token_type: 'Bearer', expires_in: 3600, id_token: jeton(rev) }),
        { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return new Response('', { status: 404 });
  };
  return { fetch: faux, preparer: (code: string, rev: Record<string, unknown>) => codes.set(code, rev) };
}
