// La porte web, sans base (D-094 ; CONTRAT.md, partie 12 ; docs/etape-6/android-construction.md, C1, C2, C5, C7 à C10) :
// - le chiffrement du message pour ce seul navigateur (RFC 8291) : l'exemple de la RFC, octet pour octet ; jamais de
//   message en clair (P-06) ;
// - le seul service permis (`https://fcm.googleapis.com`) ; les deux clés du navigateur à leur taille ;
// - les deux clés VAPID : lues, refusées, tirées sans réseau (l'outil, la page `/preparer-message`) ;
// - l'envoyeur web, contre un faux service : l'adresse, les en-têtes, le jeton VAPID signé, le contenu que le navigateur
//   déchiffre, 404 et 410 qui retirent, le délai de 15 secondes, pas de redirection ;
// - les réglages : VOIE_WEB éteint ne lit ni ne signale rien ; allumé, les clés manquantes ou fausses sont nommées ;
// - la page de C1, réécrite à partir de `public/index.html` ; les fichiers de C2 ; la marque de C10 sur la page
//   d'invitation, et la page d'invitation identique octet pour octet réglage éteint ; `/confidentialite` et sa partie du
//   navigateur, réglage allumé seulement (D-105, point 3), échappée comme les autres ; les mots du navigateur, vérifiés au
//   démarrage : un mot qui manque fait lever.
// Joué aussi au moment de la construction chez Scalingo (`npm run build`) : ni base, ni réseau, ni navigateur.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createECDH, createHash, randomBytes, randomUUID } from 'node:crypto';
import { appendFileSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { MESSAGES_18H, MESSAGES_ARRIVEE } from '../../src/contrat.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { assainir, ROUTES } from '../../src/serveur/journal.ts';
import {
  cheminDuService, chiffrerMessage, clesDuNavigateur, completer32, creerEnvoyeurWeb, DUREE_DE_VIE_WEB_S, HOTE_WEB, lireClesVapid, messageWeb,
  TAILLE_MAX_CONTENU, tirerClesVapid,
} from '../../src/serveur/message-web.ts';
import {
  creerPages, DOSSIER_PUBLIC, echapper, lireLesMots, lireLesMotsDuNavigateur, MARQUE_PORTE_WEB, pageConfidentialite, verifierLesMotsDuNavigateur,
} from '../../src/serveur/pages.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import {
  creerPorteWeb, CSP_SERVICE_WORKER, DOSSIER_WEB, FICHIERS_INDISPENSABLES, MARQUE_ADRESSE, pageDeLaPorteWeb, PorteWebImpossible, TABLE_D_IMPORT,
  versionDeLaPorte,
} from '../../src/serveur/porte-web.ts';
import { CSP_PREPARER_MESSAGE, FONCTION_TIRAGE, pagePreparerMessage, SCRIPT_PREPARER_MESSAGE } from '../../src/serveur/preparer-message.ts';
import { avecDossierWebDeTest, dechiffrer, fauxNavigateur, fauxServiceWeb, lireJetonVapid } from './aides-porte-web.ts';
import { ADRESSE_PUBLIQUE, envDeTest } from './aides-serveur.ts';

const JEU = join(import.meta.dirname, '..', '..');
const empreinteCsp = (t: string) => `'sha256-${createHash('sha256').update(t, 'utf8').digest('base64')}'`;

// --- Le chiffrement (RFC 8291, P-06) ----------------------------------------------------------------------------------

test('RFC 8291, annexe A : le message chiffré est identique, octet pour octet', () => {
  const sortie = chiffrerMessage(Buffer.from('When I grow up, I want to be a watermelon'), {
    p256dh: 'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4',
    auth: 'BTBZMqHH6r4Tts7J_aSIgg',
  }, {
    clePriveeServeur: Buffer.from('yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw', 'base64url'),
    sel: Buffer.from('DGv6ra1nlYgDCS1FRnbzlw', 'base64url'),
  });
  assert.equal(sortie.toString('base64url'),
    'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN');
});

test('le navigateur destinataire, et lui seul, lit le message ; deux envois diffèrent ; jamais en clair (P-06)', () => {
  const nav = fauxNavigateur();
  const autre = fauxNavigateur();
  const corps = chiffrerMessage(Buffer.from('{"t":"Trace7Q2-arrivee"}'), nav.cles);
  assert.equal(dechiffrer(corps, nav), '{"t":"Trace7Q2-arrivee"}');
  assert.ok(!corps.includes(Buffer.from('Trace7Q2')));
  assert.throws(() => dechiffrer(corps, autre));
  assert.notDeepEqual(chiffrerMessage(Buffer.from('x'), nav.cles), chiffrerMessage(Buffer.from('x'), nav.cles));
  // @ts-expect-error : appel volontairement incomplet
  assert.throws(() => chiffrerMessage(Buffer.from('x'), undefined), /P-06/);
  assert.throws(() => chiffrerMessage(Buffer.from('x'), { p256dh: 'AAAA', auth: 'AAAA' }), /P-06/);
  assert.throws(() => chiffrerMessage(Buffer.alloc(TAILLE_MAX_CONTENU + 1), nav.cles), /trop long/);
  assert.equal(chiffrerMessage(Buffer.alloc(TAILLE_MAX_CONTENU), nav.cles).length, 4096);
});

// --- L'abonnement (C7) ------------------------------------------------------------------------------------------------

test('C7 : seul le service de Chrome est permis, en https ; l’abonnement n’en garde que le chemin', () => {
  const nav = fauxNavigateur();
  assert.equal(cheminDuService(nav.adresse), nav.chemin);
  assert.equal(cheminDuService(`https://fcm.googleapis.com:443${nav.chemin}`), nav.chemin);
  assert.equal(cheminDuService('https://fcm.googleapis.com/wp/dGVzdC1qZXRvbi1kZS10ZXN0:APA91bTrace7Q2'), '/wp/dGVzdC1qZXRvbi1kZS10ZXN0:APA91bTrace7Q2');
  // La borne est celle de la base (migration 0012) : 1000 signes en tout, « / » compris.
  assert.equal(cheminDuService(`https://fcm.googleapis.com/${'a'.repeat(999)}`)?.length, 1000);
  assert.match(readFileSync(join(JEU, 'src', 'base', 'migrations', '0012-porte-web.sql'), 'utf8'), /char_length\(jeton_web\) <= 1000/);
  for (const refusee of [
    `http://fcm.googleapis.com${nav.chemin}`, // pas https
    `https://updates.push.services.mozilla.com/wpush/v2/${'a'.repeat(40)}`, // Firefox
    `https://wns2-par02p.notify.windows.com/w/?token=${'a'.repeat(40)}`, // Edge (Windows)
    `https://web.push.apple.com/${'a'.repeat(40)}`, // Safari
    `https://fcm.googleapis.com.exemple.invalid${nav.chemin}`, `https://exemple.invalid/fcm.googleapis.com${nav.chemin}`,
    `https://utilisateur${'@'}fcm.googleapis.com${nav.chemin}`, `https://fcm.googleapis.com:8443${nav.chemin}`,
    `https://fcm.googleapis.com${nav.chemin}?x=1`, `https://fcm.googleapis.com${nav.chemin}#x`,
    'https://fcm.googleapis.com/fcm/send/court', `https://fcm.googleapis.com/fcm/send/${'a'.repeat(1001)}`,
    `https://fcm.googleapis.com/${'a'.repeat(1000)}`, // 1001 signes en tout : un de plus que la base n'en garde
    `https://fcm.googleapis.com/fcm/send/traceur-7q2@exemple.invalid${'a'.repeat(20)}`, `https://fcm.googleapis.com/fcm/send/203.0.113.7${'a'.repeat(20)}`,
    `https://fcm.googleapis.com/fcm/../send/${'a'.repeat(30)}`, `https://fcm.googleapis.com/fcm/./send/${'a'.repeat(30)}`,
    `https://FCM.googleapis.com${nav.chemin}`, `https://fcm.googleapis.com.${nav.chemin}`, ` https://fcm.googleapis.com${nav.chemin}`,
    'pas une adresse', '',
  ]) {
    assert.equal(cheminDuService(refusee), null, refusee);
  }
});

test('C7 : les deux clés du navigateur, à leur taille exacte, avec ou sans « = »', () => {
  const nav = fauxNavigateur();
  assert.deepEqual(clesDuNavigateur(nav.cles.p256dh, nav.cles.auth), nav.cles);
  const avecRemplissage = { p256dh: Buffer.from(nav.cles.p256dh, 'base64url').toString('base64url') + '=', auth: nav.cles.auth + '==' };
  assert.deepEqual(clesDuNavigateur(avecRemplissage.p256dh, avecRemplissage.auth), nav.cles);
  const pub = nav.ecdh.getPublicKey();
  const compressee = createECDH('prime256v1');
  compressee.generateKeys();
  for (const [p, a] of [
    [b64url(pub.subarray(0, 64)), nav.cles.auth], // 64 octets
    [b64url(Buffer.concat([Buffer.from([5]), pub.subarray(1)])), nav.cles.auth], // ne commence pas par 4
    [b64url(Buffer.concat([pub.subarray(0, 64), Buffer.from([(pub[64] ?? 0) ^ 1])])), nav.cles.auth], // hors de la courbe
    [b64url(Buffer.concat([Buffer.from([4]), Buffer.alloc(64)])), nav.cles.auth], // le point nul
    [compressee.getPublicKey('base64url', 'compressed'), nav.cles.auth], // forme compressée
    [nav.cles.p256dh, b64url(randomBytes(15))], [nav.cles.p256dh, b64url(randomBytes(17))],
    [nav.cles.p256dh.replace(/.$/, '+'), nav.cles.auth], ['', ''], ['traceur-7q2@exemple.invalid', nav.cles.auth],
  ] as const) {
    assert.equal(clesDuNavigateur(p, a), null, `${p} ${a}`);
  }
});

// --- Les clés VAPID (C9) ----------------------------------------------------------------------------------------------

test('C9 : une paire tirée se relit ; une paire qui ne va pas ensemble, ou illisible, est refusée', () => {
  const p = tirerClesVapid();
  assert.match(p.publique, /^B[A-Za-z0-9_-]{86}$/);
  assert.match(p.privee, /^[A-Za-z0-9_-]{43}$/);
  const lue = lireClesVapid(p.publique, p.privee);
  assert.ok(lue);
  assert.equal(lue.publique, p.publique);
  assert.ok(lireClesVapid(`${p.publique}=`, ` ${p.privee} `), 'remplissage et espaces tolérés');
  const autre = tirerClesVapid();
  assert.equal(lireClesVapid(p.publique, autre.privee), null);
  assert.equal(lireClesVapid('illisible!', p.privee), null);
  assert.equal(lireClesVapid(p.publique, 'court'), null);
  assert.equal(lireClesVapid(p.privee, p.publique), null);
  // Une clé privée dont le premier octet est nul (31 octets dans certaines formes) est complétée.
  assert.deepEqual(completer32(Buffer.from([1, 2])), Buffer.concat([Buffer.alloc(30), Buffer.from([1, 2])]));
});

test('C9 : l’outil tire une paire neuve, sans réseau, que le serveur relit ; sa sortie ne porte que les deux lignes', () => {
  const source = readFileSync(join(JEU, 'outils', 'cles-message-web.ts'), 'utf8');
  assert.ok(!/fetch|node:http|node:https|node:net|node:dns/.test(source), 'aucun accès au réseau');
  const sortie = execFileSync(process.execPath, [join(JEU, 'outils', 'cles-message-web.ts')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const lignes = sortie.trimEnd().split('\n');
  assert.equal(lignes.length, 2);
  const [pub, priv] = lignes.map((l) => /^VAPID_CLE_(?:PUBLIQUE|PRIVEE)=([A-Za-z0-9_-]+)$/.exec(l)?.[1]);
  assert.ok(lignes[0]?.startsWith('VAPID_CLE_PUBLIQUE=') && lignes[1]?.startsWith('VAPID_CLE_PRIVEE='));
  assert.ok(pub && priv && lireClesVapid(pub, priv));
});

test('C9 : la page `/preparer-message` tire la paire dans le navigateur (le même WebCrypto que Node), sans rien échanger', async () => {
  const tirer = new Function(`${FONCTION_TIRAGE}\nreturn tirerLesCles;`)() as () => Promise<{ publique: string; privee: string }>;
  const p = await tirer();
  assert.ok(lireClesVapid(p.publique, p.privee), 'la paire de la page se relit comme celle de l’outil');
  const page = pagePreparerMessage().toString('utf8');
  assert.ok(page.includes(`<script>${SCRIPT_PREPARER_MESSAGE}</script>`));
  assert.ok(CSP_PREPARER_MESSAGE.includes(`script-src ${empreinteCsp(SCRIPT_PREPARER_MESSAGE)}`));
  const style = /<style>([\s\S]*?)<\/style>/.exec(page)?.[1] ?? '';
  assert.ok(CSP_PREPARER_MESSAGE.includes(`style-src ${empreinteCsp(style)}`));
  for (const d of ["default-src 'none'", "connect-src 'none'", "img-src 'none'", "form-action 'none'", "frame-ancestors 'none'"]) {
    assert.ok(CSP_PREPARER_MESSAGE.includes(d), d);
  }
  assert.ok(!/<script src|<link /.test(page), 'aucun fichier chargé');
  assert.ok(!/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|cookie/.test(SCRIPT_PREPARER_MESSAGE), 'rien de gardé, rien d’envoyé');
});

// --- L'envoyeur web (C8) ----------------------------------------------------------------------------------------------

test('C8 : l’envoi chez le service de Chrome : l’adresse, les en-têtes, le jeton VAPID signé, le contenu chiffré pour ce navigateur', async () => {
  const p = tirerClesVapid();
  const vapid = lireClesVapid(p.publique, p.privee);
  assert.ok(vapid);
  const horloge = horlogeReglable(new Date('2027-02-10T17:00:00Z'));
  const service = fauxServiceWeb();
  const envoyeur = creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: service.fetch });
  const nav = fauxNavigateur();
  const message = messageWeb(MESSAGES_18H[0], '9b0c1c55-3a49-4f0e-8a9d-5f7a5e0c1d2e', ADRESSE_PUBLIQUE);
  const r = await envoyeur.envoyer({ jetonWeb: nav.chemin, ...nav.cles }, message);
  assert.deepEqual(r, { statut: 201, raison: null, retirer: false });
  const d = service.demandes[0];
  assert.ok(d);
  assert.equal(d.url, nav.adresse);
  assert.equal(d.redirect, 'error');
  assert.equal(d.entetes.ttl, String(DUREE_DE_VIE_WEB_S));
  assert.equal(d.entetes.urgency, 'high');
  assert.equal(d.entetes['content-encoding'], 'aes128gcm');
  const jeton = lireJetonVapid(d.entetes.authorization ?? '');
  assert.equal(jeton.cle, p.publique);
  assert.equal(jeton.contenu.aud, 'https://fcm.googleapis.com');
  assert.equal(jeton.contenu.sub, ADRESSE_PUBLIQUE);
  const exp = Number(jeton.contenu.exp) - horloge.maintenant().getTime() / 1000;
  assert.ok(exp > 0 && exp <= 24 * 3600, 'valable moins de 24 heures');
  // Ce que le navigateur lit : le message, et rien d'autre.
  assert.deepEqual(JSON.parse(dechiffrer(d.corps, nav)), {
    notification: { title: 'Elenchos', body: MESSAGES_18H[0], lang: 'fr', navigate: `${ADRESSE_PUBLIQUE}/jouer/`, data: { envoi: '9b0c1c55-3a49-4f0e-8a9d-5f7a5e0c1d2e' } },
  });
  assert.ok(!d.corps.includes(Buffer.from('Elenchos')), 'rien en clair');
  // Tous les messages du jeu font la même taille chez le service : la longueur ne dit ni la forme du message de 18h,
  // ni la longueur d'un pseudo.
  const tailles = new Set<number>();
  for (const texte of [...MESSAGES_18H, 'Zoé a relevé ton défi.', `${'Maximilien-Alexandre'} a relevé ton défi. Devine ses réponses.`]) {
    const s2 = fauxServiceWeb();
    await creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: s2.fetch })
      .envoyer({ jetonWeb: nav.chemin, ...nav.cles }, messageWeb(texte, '9b0c1c55-3a49-4f0e-8a9d-5f7a5e0c1d2e', ADRESSE_PUBLIQUE));
    const corps = s2.demandes[0]?.corps as Buffer;
    tailles.add(corps.length);
    assert.equal(JSON.parse(dechiffrer(corps, nav)).notification.body, texte);
  }
  assert.deepEqual([...tailles], [86 + 1024 + 16]);
  // Le jeton se garde six heures, puis se refait.
  await envoyeur.envoyer({ jetonWeb: nav.chemin, ...nav.cles }, message);
  assert.equal(service.demandes[1]?.entetes.authorization, d.entetes.authorization);
  horloge.regler(new Date(horloge.maintenant().getTime() + 6 * 3_600_000 + 1000));
  await envoyeur.envoyer({ jetonWeb: nav.chemin, ...nav.cles }, message);
  assert.notEqual(service.demandes[2]?.entetes.authorization, d.entetes.authorization);
});

test('C7, C8 : 404 et 410 retirent l’abonnement ; un autre refus non ; le réseau coupé, le délai de 15 secondes', async () => {
  const p = tirerClesVapid();
  const vapid = lireClesVapid(p.publique, p.privee);
  assert.ok(vapid);
  const horloge = horlogeReglable(new Date('2027-02-10T17:00:00Z'));
  const nav = fauxNavigateur();
  const ab = { jetonWeb: nav.chemin, ...nav.cles };
  const msg = messageWeb(MESSAGES_18H[2], '9b0c1c55-3a49-4f0e-8a9d-5f7a5e0c1d2e', ADRESSE_PUBLIQUE);
  for (const [statut, attendu] of [
    [404, { statut: 404, raison: 'refus', retirer: true }], [410, { statut: 410, raison: 'refus', retirer: true }],
    [400, { statut: 400, raison: 'refus', retirer: false }], [403, { statut: 403, raison: 'refus', retirer: false }],
    [429, { statut: 429, raison: 'refus', retirer: false }], [500, { statut: 500, raison: 'refus', retirer: false }],
  ] as const) {
    const e = creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: fauxServiceWeb(() => statut).fetch });
    assert.deepEqual(await e.envoyer(ab, msg), attendu, String(statut));
  }
  const coupe = creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: (async () => { throw new TypeError('fetch failed'); }) as typeof fetch });
  assert.deepEqual(await coupe.envoyer(ab, msg), { statut: null, raison: 'reseau', retirer: false });
  // Un service qui ne répond jamais : abandonné au bout du délai (15 secondes en ligne ; 50 ms ici).
  const muet = (async (_u: unknown, init?: RequestInit) => new Promise<Response>((_r, rejeter) => {
    init?.signal?.addEventListener('abort', () => rejeter(init.signal?.reason));
  })) as typeof fetch;
  const lent = creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: muet, delaiMs: 50 });
  // Le minuteur du délai ne retient pas le programme (en ligne, le serveur le fait) : le test le retient le temps de l'envoi.
  const retenir = setInterval(() => {}, 10);
  try {
    assert.deepEqual(await lent.envoyer(ab, msg), { statut: null, raison: 'delai', retirer: false });
  } finally {
    clearInterval(retenir);
  }
  // Un chemin qui n'a pas la forme de la base n'est jamais envoyé.
  const service = fauxServiceWeb();
  const e = creerEnvoyeurWeb({ vapid, adressePublique: ADRESSE_PUBLIQUE, horloge, fetch: service.fetch });
  assert.equal((await e.envoyer({ ...ab, jetonWeb: '/../exemple.invalid' }, msg)).retirer, false);
  assert.equal(service.demandes.length, 0);
});

test('C8 : le contenu web, le même texte que pour Apple, l’adresse à ouvrir sous `/jouer/`, rien de personnel', () => {
  for (const texte of MESSAGES_18H) {
    const m = messageWeb(texte, '9b0c1c55-3a49-4f0e-8a9d-5f7a5e0c1d2e', ADRESSE_PUBLIQUE);
    assert.deepEqual(Object.keys(m.notification).sort(), ['body', 'data', 'lang', 'navigate', 'title']);
    assert.equal(m.notification.body, texte);
    assert.equal(m.notification.navigate, 'https://elenchos.exemple.invalid/jouer/');
    assert.ok(!('web_push' in m));
  }
});

// --- Les réglages (règle 0, C5, C9) -----------------------------------------------------------------------------------

test('règle 0 : VOIE_WEB absent ou autre que « oui », la porte est éteinte, et les clés VAPID ne sont ni lues ni signalées', () => {
  const p = tirerClesVapid();
  const base = lireConfig(envDeTest());
  for (const valeur of [undefined, '', 'non', 'Oui', 'OUI', 'vrai', '1', 'allumee']) {
    for (const cles of [{}, { VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: p.privee }, { VAPID_CLE_PUBLIQUE: 'illisible' }]) {
      const c = lireConfig(envDeTest({ VOIE_WEB: valeur, ...cles }));
      assert.equal(c.voieWeb, false, String(valeur));
      assert.equal(c.vapid, null);
      assert.deepEqual(c.manquants, base.manquants, 'rien de plus n’est signalé');
    }
  }
});

test('règle 0 : « oui » entouré d’espaces (un collage chez Scalingo) allume, comme tout réglage, dont les espaces sont retirés', () => {
  const p = tirerClesVapid();
  for (const valeur of [' oui ', 'oui ', ' oui', '\toui\n']) {
    const c = lireConfig(envDeTest({ VOIE_WEB: valeur, VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: p.privee }));
    assert.equal(c.voieWeb, true, JSON.stringify(valeur));
    assert.notEqual(c.vapid, null, JSON.stringify(valeur));
  }
});

test('C5, C9 : VOIE_WEB=oui lit les deux clés ; absentes, illisibles ou qui ne vont pas ensemble, elles sont nommées, et la porte marche sans message', () => {
  const p = tirerClesVapid();
  const autre = tirerClesVapid();
  const avec = (cles: Record<string, string | undefined>) => lireConfig(envDeTest({ VOIE_WEB: 'oui', ...cles }));
  const bonne = avec({ VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: p.privee });
  assert.equal(bonne.voieWeb, true);
  assert.equal(bonne.vapid?.publique, p.publique);
  assert.ok(!bonne.manquants.some((n) => n.startsWith('VAPID_')));
  assert.equal(bonne.peutDemarrer, true);
  for (const [cles, noms] of [
    [{}, ['VAPID_CLE_PUBLIQUE', 'VAPID_CLE_PRIVEE']],
    [{ VAPID_CLE_PUBLIQUE: p.publique }, ['VAPID_CLE_PRIVEE']],
    [{ VAPID_CLE_PRIVEE: p.privee }, ['VAPID_CLE_PUBLIQUE']],
    [{ VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: autre.privee }, ['VAPID_CLE_PUBLIQUE', 'VAPID_CLE_PRIVEE']],
    [{ VAPID_CLE_PUBLIQUE: 'illisible', VAPID_CLE_PRIVEE: p.privee }, ['VAPID_CLE_PUBLIQUE', 'VAPID_CLE_PRIVEE']],
  ] as const) {
    const c = avec(cles);
    assert.equal(c.voieWeb, true);
    assert.equal(c.vapid, null);
    assert.deepEqual(c.manquants.filter((n) => n.startsWith('VAPID_')).sort(), [...noms].sort(), JSON.stringify(cles));
    assert.equal(c.peutDemarrer, true, 'la porte marche sans message : le serveur démarre');
  }
});

test('le journal : les routes et les détails de la porte web sont dans ses listes fermées', () => {
  for (const r of ['GET /jouer/', 'GET /jouer/connexion', 'GET /preparer-message', 'POST /api/abonnement/web'] as const) {
    assert.ok((ROUTES as readonly string[]).includes(r), r);
    assert.equal(assainir({ evenement: 'requete', route: r }).route, r);
  }
  for (const d of ['porte web', 'porte web impossible', 'creneau web', 'arrivee web', 'abonnement web retire', 'soir web fini'] as const) {
    assert.equal(assainir({ evenement: 'envoi', detail: d }).detail, d, d);
  }
});

// --- La page (C1) et les fichiers (C2) --------------------------------------------------------------------------------

test('C1 : la page de l’application, réécrite pour le navigateur ; le reste, octet pour octet', () => {
  const source = readFileSync(join(DOSSIER_PUBLIC, 'index.html'), 'utf8');
  const { corps, csp } = pageDeLaPorteWeb(source, { adressePublique: ADRESSE_PUBLIQUE, fabricationMinimale: 7, version: 'v-Essai_7' });
  const page = corps.toString('utf8');
  assert.ok(!page.includes(MARQUE_ADRESSE), 'la marque est remplie');
  assert.ok(page.includes(`<meta name="elenchos-serveur" content="${ADRESSE_PUBLIQUE}">`));
  assert.ok(page.includes('<meta name="elenchos-fabrication-web" content="7">'));
  assert.ok(page.includes('<meta name="elenchos-version-web" content="v-Essai_7">'));
  assert.ok(page.includes('<link rel="manifest" href="/jouer/manifest.webmanifest">'));
  // La table d'import avant tout script, et son empreinte dans la règle de chargement.
  const tables = [...page.matchAll(/<script type="importmap">([^<]*)<\/script>/g)];
  assert.equal(tables.length, 1);
  assert.equal(tables[0]?.[1], TABLE_D_IMPORT);
  assert.equal(page.indexOf('<script'), page.indexOf('<script type="importmap">'));
  assert.ok(page.indexOf('<script type="importmap">') < page.indexOf('<script type="module"'));
  assert.deepEqual(JSON.parse(TABLE_D_IMPORT), { imports: { '/jouer/natif.js': '/jouer/natif-web.js', '/jouer/textes/web.js': '/jouer/textes-web.js' } });
  const directives = csp.split('; ');
  assert.ok(directives.includes(`script-src 'self' ${empreinteCsp(TABLE_D_IMPORT)}`), csp);
  assert.ok(directives.includes(`connect-src ${ADRESSE_PUBLIQUE}`));
  assert.ok(directives.includes("manifest-src 'self'") && directives.includes("worker-src 'self'"));
  assert.ok(directives.includes("default-src 'none'") && directives.includes("base-uri 'none'") && directives.includes("object-src 'none'"));
  assert.equal(page.split('http-equiv="Content-Security-Policy"').length, 2);
  assert.ok(page.includes(`<meta http-equiv="Content-Security-Policy" content="${csp}">`));
  // Le reste de la page est celui de l'application, l'adresse remplie.
  const rendue = page
    .replace(`<meta http-equiv="Content-Security-Policy" content="${csp}">`, 'CSP')
    .replace(`<link rel="manifest" href="/jouer/manifest.webmanifest">\n<meta name="elenchos-fabrication-web" content="7">\n<meta name="elenchos-version-web" content="v-Essai_7">\n<script type="importmap">${TABLE_D_IMPORT}</script>\n`, '');
  const attendue = source.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/, 'CSP').replaceAll(MARQUE_ADRESSE, ADRESSE_PUBLIQUE);
  assert.equal(rendue, attendue);
});

test('C1 : une page qui n’a pas la forme attendue fait refuser la porte web, jamais une page à moitié réécrite', () => {
  const source = readFileSync(join(DOSSIER_PUBLIC, 'index.html'), 'utf8');
  const o = { adressePublique: ADRESSE_PUBLIQUE, fabricationMinimale: 0, version: 'v1' };
  for (const fausse of [
    source.replace(MARQUE_ADRESSE, 'x'), // une marque
    source.replace('</head>', `<meta name="x" content="${MARQUE_ADRESSE}"></head>`), // trois
    source.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, ''), // pas de règle
    source.replace('</head>', `<meta http-equiv="Content-Security-Policy" content="default-src 'none'"></head>`), // deux
    source.replace(/script-src [^;]*; /, ''), // pas de script-src
    source.replace(/<script[^>]*><\/script>/g, ''), // pas de script
  ]) {
    assert.throws(() => pageDeLaPorteWeb(fausse, o), PorteWebImpossible);
  }
  assert.throws(() => pageDeLaPorteWeb(source, { ...o, adressePublique: 'https://x.invalid/"><script>' }), PorteWebImpossible);
  for (const version of ['', 'v"><script>', 'v 1', 'v'.repeat(65)]) {
    assert.throws(() => pageDeLaPorteWeb(source, { ...o, version }), PorteWebImpossible, version);
  }
});

test('C1 : la version de la porte (`elenchos-version-web`) suit ce qu’elle sert : la même pour les mêmes fichiers, une autre dès qu’un fichier change', () => {
  const config = lireConfig(envDeTest({ VOIE_WEB: 'oui' }));
  const version = (p: ReturnType<typeof creerPorteWeb>) =>
    /<meta name="elenchos-version-web" content="([A-Za-z0-9_-]{27})">/.exec(p.servir('GET', '/jouer/', false)?.corps.toString('utf8') ?? '')?.[1];
  const vraie = version(creerPorteWeb({ config }));
  assert.ok(vraie !== undefined);
  // Le garde-fou de natif-web.js la lit sous ce nom, avec la même forme.
  const natif = readFileSync(join(DOSSIER_WEB, 'natif-web.js'), 'utf8');
  assert.ok(natif.includes(`document.querySelector('meta[name="elenchos-version-web"]')`));
  assert.ok(natif.includes('return /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : \'\';'));
  // Deux démarrages sur les mêmes fichiers : la même version (aucune heure, aucun hasard), ni la fabrication minimale.
  assert.equal(version(creerPorteWeb({ config: { ...config, fabricationMinimale: config.fabricationMinimale + 5 } })), vraie);
  avecDossierWebDeTest((d) => {
    const avant = version(creerPorteWeb({ config, dossierWeb: d }));
    assert.equal(version(creerPorteWeb({ config, dossierWeb: d })), avant);
    assert.notEqual(avant, vraie, 'un autre dossier du navigateur, une autre version');
    // Un fichier du navigateur change (une mise en ligne qui corrige le garde-fou) : une autre version.
    appendFileSync(join(d, 'natif-web.js'), '\n// corrigé\n');
    assert.notEqual(version(creerPorteWeb({ config, dossierWeb: d })), avant);
  });
  // Un fichier de l'interface, de même : l'empreinte couvre tout ce que la porte sert, la page comprise.
  const html = readFileSync(join(DOSSIER_PUBLIC, 'index.html'), 'utf8');
  const fichiers = new Map([['app.js', Buffer.from('a')], ['natif-web.js', Buffer.from('b')]]);
  const base = versionDeLaPorte(html, fichiers);
  assert.match(base, /^[A-Za-z0-9_-]{27}$/);
  assert.equal(versionDeLaPorte(html, new Map([...fichiers].reverse())), base, 'l’ordre de lecture ne compte pas');
  assert.notEqual(versionDeLaPorte(html, new Map([...fichiers, ['app.js', Buffer.from('a2')]])), base);
  assert.notEqual(versionDeLaPorte(`${html} `, fichiers), base);
  assert.notEqual(versionDeLaPorte(html, new Map([['app.js', Buffer.from('a')], ['natif-web2.js', Buffer.from('b')]])), base, 'le chemin compte');
});

test('C2 : les fichiers, du navigateur d’abord, puis de l’application ; une liste fermée ; rien après « ? » ; la règle du service worker', () => {
  const p = tirerClesVapid();
  const config = lireConfig(envDeTest({ VOIE_WEB: 'oui', VAPID_CLE_PUBLIQUE: p.publique, VAPID_CLE_PRIVEE: p.privee, FABRICATION_MINIMALE: '3' }));
  const porte = avecDossierWebDeTest((d) => creerPorteWeb({ config, dossierWeb: d }));
  const page = porte.servir('GET', '/jouer/', false);
  assert.equal(page?.statut, 200);
  assert.equal(page?.route, 'GET /jouer/');
  assert.equal(porte.servir('GET', '/jouer/connexion', false)?.route, 'GET /jouer/connexion');
  assert.deepEqual(porte.servir('GET', '/jouer/connexion', false)?.corps, page?.corps);
  assert.ok(page?.csp.endsWith("; frame-ancestors 'none'"));
  // Les fichiers du navigateur, puis ceux de l'application ; un nom des deux : celui du navigateur.
  const sw = porte.servir('GET', '/jouer/sw.js', false);
  assert.equal(sw?.csp, CSP_SERVICE_WORKER);
  assert.equal(sw?.type, 'text/javascript; charset=utf-8');
  assert.equal(porte.servir('GET', '/jouer/manifest.webmanifest', false)?.type, 'application/manifest+json');
  assert.equal(porte.servir('GET', '/jouer/icones/icone-192.png', false)?.type, 'image/png');
  assert.match(porte.servir('GET', '/jouer/natif-web.js', false)?.corps.toString('utf8') ?? '', /fausse version web/);
  assert.match(porte.servir('GET', '/jouer/secours.js', false)?.corps.toString('utf8') ?? '', /faux secours du navigateur/);
  assert.deepEqual(porte.servir('GET', '/jouer/app.js', false)?.corps, readFileSync(join(DOSSIER_PUBLIC, 'app.js')));
  assert.deepEqual(porte.servir('GET', '/jouer/natif.js', false)?.corps, readFileSync(join(DOSSIER_PUBLIC, 'natif.js')));
  assert.equal(porte.servir('GET', '/jouer/ecrans/compte.js', false)?.statut, 200);
  assert.equal(porte.servir('GET', '/jouer/polices/alegreya-700.woff2', false)?.type, 'font/woff2');
  assert.equal(porte.servir('HEAD', '/jouer/app.js', false)?.statut, 200);
  // Jamais servi : une page autre que les deux de C1, un fichier caché, une extension hors liste, un dossier, `..`, « ? ».
  for (const chemin of ['/jouer/index.html', '/jouer/page.html', '/jouer/.cache.js', '/jouer/donnees.json', '/jouer/polices/polices.json',
    '/jouer/ecrans', '/jouer/ecrans/', '/jouer/../src/serveur/config.ts', '/jouer/%2e%2e/package.json', '/jouer/..', '/jouer//app.js',
    '/jouer/app.js/', '/jouer/inconnu.js', '/jouerapp.js', '/jouer/APP.JS']) {
    assert.equal(porte.servir('GET', chemin, false), null, chemin);
  }
  assert.equal(porte.servir('GET', '/jouer/app.js', true), null, 'rien après « ? »');
  assert.equal(porte.servir('GET', '/jouer/', true), null);
  assert.equal(porte.servir('POST', '/jouer/', false), null);
  assert.equal(porte.servir('PUT', '/jouer/sw.js', false), null);
  // `/jouer` mène à `/jouer/`.
  assert.equal(porte.servir('GET', '/jouer', false)?.statut, 308);
  assert.equal(porte.servir('GET', '/jouer', false)?.entetes.Location, '/jouer/');
  // Le navigateur garde les fichiers et redemande s'ils ont changé.
  const etiquette = sw?.entetes.ETag ?? '';
  assert.match(etiquette, /^"[A-Za-z0-9_-]{27}"$/);
  assert.equal(sw?.entetes['Cache-Control'], 'no-cache');
  assert.equal(porte.servir('GET', '/jouer/sw.js', false, etiquette)?.statut, 304);
  assert.equal(porte.servir('GET', '/jouer/sw.js', false, `W/${etiquette}`)?.statut, 304);
  assert.equal(porte.servir('GET', '/jouer/sw.js', false, '"autre"')?.statut, 200);
  // Les clés sont posées : la page qui les tire n'existe plus (C9).
  assert.equal(porte.servir('GET', '/preparer-message', false), null);
  const sansCles = avecDossierWebDeTest((d) => creerPorteWeb({ config: { ...config, vapid: null }, dossierWeb: d }));
  assert.equal(sansCles.servir('GET', '/preparer-message', false)?.csp, CSP_PREPARER_MESSAGE);
  assert.equal(sansCles.servir('GET', '/preparer-message', true), null);
});

test('C8 : chaque message que le serveur peut envoyer tient dans ce que lit le service worker (web/sw.js) : aucun ne tombe sur le repli', () => {
  const sw = readFileSync(join(DOSSIER_WEB, 'sw.js'), 'utf8');
  // Les bornes du service worker, lues dans son code : si elles changent, ce test le dit.
  assert.match(sw, /titre = texte\(n\.title, 80, TITRE\);/);
  assert.match(sw, /corps = texte\(n\.body, 300, TEXTE\);/);
  const pseudo = 'Hélène Dupré-Lœuvre-Abcd'; // 24 signes, le plus long pseudo permis
  assert.equal(pseudo.length, 24);
  const textes = [...MESSAGES_18H, ...MESSAGES_ARRIVEE.map((x) => x.replaceAll('{pseudo}', pseudo))];
  for (const texte of textes) {
    const m = messageWeb(texte, randomUUID(), ADRESSE_PUBLIQUE);
    assert.ok(m.notification.title.length <= 80 && m.notification.title.trim() !== '');
    assert.ok(m.notification.body.length <= 300, texte);
    assert.match(m.notification.data.envoi, /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
    const ouvrir = new URL(m.notification.navigate);
    assert.deepEqual([ouvrir.origin, ouvrir.pathname, ouvrir.search, ouvrir.hash], [ADRESSE_PUBLIQUE, '/jouer/', '', '']);
  }
});

test('C2 : le vrai dossier du navigateur (jeu/web/) : chaque fichier servi, avec son type ; `sw.js` avec sa règle ; la page choisit `natif-web.js`', () => {
  const config = lireConfig(envDeTest({ VOIE_WEB: 'oui' }));
  const porte = creerPorteWeb({ config });
  const attendus: [string, string][] = [
    ['sw.js', 'text/javascript; charset=utf-8'], ['natif-web.js', 'text/javascript; charset=utf-8'],
    ['textes-web.js', 'text/javascript; charset=utf-8'], ['manifest.webmanifest', 'application/manifest+json'],
    ['icones/icone-192.png', 'image/png'], ['icones/icone-512.png', 'image/png'], ['icones/icone-masquable-512.png', 'image/png'],
  ];
  for (const [fichier, type] of attendus) {
    const r = porte.servir('GET', `/jouer/${fichier}`, false);
    assert.equal(r?.statut, 200, fichier);
    assert.equal(r?.type, type, fichier);
    assert.deepEqual(r?.corps, readFileSync(join(DOSSIER_WEB, fichier)), fichier);
  }
  assert.equal(porte.servir('GET', '/jouer/sw.js', false)?.csp, "default-src 'none'; connect-src 'self'");
  assert.equal(CSP_SERVICE_WORKER, "default-src 'none'; connect-src 'self'");
  // Les icônes que nomme le manifeste sont toutes servies.
  const manifeste = JSON.parse(readFileSync(join(DOSSIER_WEB, 'manifest.webmanifest'), 'utf8')) as { icons: { src: string }[]; start_url: string; scope: string };
  for (const i of manifeste.icons) assert.equal(porte.servir('GET', i.src, false)?.statut, 200, i.src);
  assert.deepEqual([manifeste.start_url, manifeste.scope], ['/jouer/', '/jouer/']);
  // La page : la table d'import mène `natif.js` à `natif-web.js`, servi depuis jeu/web/ ; `natif.js` reste celui de l'iPhone.
  const page = porte.servir('GET', '/jouer/', false)?.corps.toString('utf8') ?? '';
  assert.ok(page.includes(TABLE_D_IMPORT));
  assert.deepEqual(porte.servir('GET', '/jouer/natif.js', false)?.corps, readFileSync(join(DOSSIER_PUBLIC, 'natif.js')));
  // De même pour les mots : `textes/web.js` reste le module vide de l'application ; la table mène à `textes-web.js`.
  assert.deepEqual(porte.servir('GET', '/jouer/textes/web.js', false)?.corps, readFileSync(join(DOSSIER_PUBLIC, 'textes', 'web.js')));
});

test('C2 : sans dossier du navigateur, ou sans l’un de ses fichiers indispensables, pas de porte (principal.ts démarre comme réglage éteint)', () => {
  const config = lireConfig(envDeTest({ VOIE_WEB: 'oui' }));
  assert.throws(() => creerPorteWeb({ config, dossierWeb: join(JEU, 'tests', 'socle', 'dossier-qui-n-existe-pas') }), PorteWebImpossible);
  assert.deepEqual([...FICHIERS_INDISPENSABLES], ['natif-web.js', 'textes-web.js', 'sw.js', 'manifest.webmanifest']);
  for (const manquant of FICHIERS_INDISPENSABLES) {
    avecDossierWebDeTest((d) => {
      rmSync(join(d, manquant));
      assert.throws(() => creerPorteWeb({ config, dossierWeb: d }), PorteWebImpossible, manquant);
    });
  }
  // Avec les quatre, la porte se monte. Aucun dossier de test ne reste.
  assert.equal(avecDossierWebDeTest((d) => creerPorteWeb({ config, dossierWeb: d })).servir('GET', '/jouer/', false)?.statut, 200);
});

test('D-094, point 2 : l’application n’embarque aucun mot du navigateur ; `textes/web.js` y est un module vide', async () => {
  const { WEB } = (await import(pathToFileURL(join(DOSSIER_PUBLIC, 'textes', 'web.js')).href)) as { WEB: object };
  assert.deepEqual(Object.keys(WEB), []);
  const { TEXTES } = (await import(pathToFileURL(join(DOSSIER_PUBLIC, 'textes.js')).href)) as { TEXTES: Record<string, unknown> };
  const feuilles = (o: unknown): string[] => (o !== null && typeof o === 'object' ? Object.values(o).flatMap(feuilles) : typeof o === 'string' ? [o] : []);
  const mots = feuilles(TEXTES);
  assert.ok(mots.length > 150);
  for (const mot of mots) assert.ok(!/Chrome|Android|Firefox|navigateur/.test(mot), mot);
  // Et les mots du navigateur, eux, sont bien là, dans jeu/web/.
  const { WEB: vrais } = (await import(pathToFileURL(join(DOSSIER_WEB, 'textes-web.js')).href)) as { WEB: Record<string, unknown> };
  assert.ok(Object.keys(vrais).includes('pages') && Object.keys(vrais).includes('horsDeChrome'));
});

test('le garde-fou du message de 18h : la page juge l’adresse d’envoi avec le même hôte que le serveur (C7)', () => {
  const natif = readFileSync(join(DOSSIER_WEB, 'natif-web.js'), 'utf8');
  const hotes = [...natif.matchAll(/^const SERVICE_DE_CHROME = '([^']+)';$/gm)].map((x) => x[1]);
  assert.deepEqual(hotes, [HOTE_WEB]);
  // Ce que le serveur refuse, la page le refuse aussi : une adresse de Mozilla, d'un autre hôte.
  assert.equal(cheminDuService('https://updates.push.services.mozilla.com/wpush/v2/gAAAAABnAbCdEfGhIjKlMnOp'), null);
});

// --- L'invitation (C10) -----------------------------------------------------------------------------------------------

test('C10 : la marque de la porte web sur la page d’invitation, réglage allumé ; éteint, la page est identique octet pour octet', async () => {
  const config = lireConfig(envDeTest());
  const sans = (await creerPages({ config, lienAppStore: null })).servir('GET', '/invitation');
  const eteinte = (await creerPages({ config, lienAppStore: null, porteWeb: false })).servir('GET', '/invitation');
  const allumee = (await creerPages({ config, lienAppStore: null, porteWeb: true })).servir('GET', '/invitation');
  assert.ok(sans && eteinte && allumee);
  assert.deepEqual(eteinte.corps, sans.corps);
  assert.ok(!sans.corps.toString('utf8').includes('porte-web'));
  const texte = allumee.corps.toString('utf8');
  assert.equal(texte.split(MARQUE_PORTE_WEB).length, 2);
  // Dans l'en-tête, avant `invitation.js` (qui attend, `defer`) : sur Android, la page est cachée avant d'être dessinée.
  assert.ok(texte.indexOf(MARQUE_PORTE_WEB) < texte.indexOf('<script src="/pages/invitation.js" defer></script>'));
  assert.ok(texte.indexOf('<script src="/pages/invitation.js" defer></script>') < texte.indexOf('</head>'));
  assert.ok(!/<script src="\/pages\/porte-web\.js"[^>]*(defer|async)/.test(texte));
  // Ses mots (WEB.pages) : l'aperçu sans « sur iPhone », N2 d'un ordinateur sans sa dernière ligne. Le reste, comme avant.
  for (const balise of ['og:description', 'description']) {
    const apercu = new RegExp(`<meta (?:name|property)="${balise}" content="([^"]*)">`).exec(texte)?.[1] ?? '';
    assert.ok(apercu.startsWith('Un jeu entre proches') && !apercu.includes('iPhone'), apercu);
  }
  assert.ok(sans.corps.toString('utf8').includes('sur iPhone'), 'éteint, l’aperçu d’avant');
  const ailleurs = /<section id="ailleurs" hidden>([\s\S]*?)<\/section>/.exec(texte)?.[1] ?? '';
  assert.equal(ailleurs.split('<p>').length - 1, 1, 'une ligne sous le titre');
  assert.ok(ailleurs.includes('se joue sur un téléphone') && ailleurs.includes('Ouvre ce lien sur le tien'), ailleurs);
  assert.ok(!texte.includes('tu ne peux pas jouer') && sans.corps.toString('utf8').includes('tu ne peux pas jouer'));
  const sansMots = (x: string) => x.replace(/<meta (name|property)="[a-z:]*description" content="[^"]*">/g, '').replace(/<section id="ailleurs" hidden>[\s\S]*?<\/section>/, '');
  assert.equal(sansMots(texte.replace(`\n${MARQUE_PORTE_WEB}`, '')), sansMots(sans.corps.toString('utf8')));
  assert.equal(allumee.csp, sans.csp, 'la règle de chargement ne change pas');
  // Le script, servi seulement réglage allumé : c'est celui de pages/porte-web.js, octet pour octet.
  const script = (await creerPages({ config, lienAppStore: null, porteWeb: true })).servir('GET', '/pages/porte-web.js');
  assert.deepEqual(script?.corps, readFileSync(join(JEU, 'pages', 'porte-web.js')));
  assert.equal(script?.type, 'text/javascript; charset=utf-8');
  assert.equal((await creerPages({ config, lienAppStore: null })).servir('GET', '/pages/porte-web.js'), null);
  // Les autres pages ne changent pas (`/confidentialite` gagne une partie : test suivant).
  for (const chemin of ['/', '/pages/invitation.js']) {
    assert.deepEqual((await creerPages({ config, lienAppStore: null, porteWeb: true })).servir('GET', chemin)?.corps,
      (await creerPages({ config, lienAppStore: null })).servir('GET', chemin)?.corps, chemin);
  }
});

test('`/confidentialite`, réglage allumé : la page d’avant, plus une partie à la fin, les deux lignes du navigateur mot pour mot ; éteint, la page d’avant, octet pour octet (D-105, point 3)', async () => {
  type Ajout = { partie: string; apres: string; ligne: string };
  const { WEB } = (await import(pathToFileURL(join(DOSSIER_WEB, 'textes-web.js')).href)) as {
    WEB: { pages: { confidentialite: { titre: string } }; n6: { ajouts: readonly Ajout[] } };
  };
  const config = lireConfig(envDeTest());
  const sans = (await creerPages({ config, lienAppStore: null })).servir('GET', '/confidentialite');
  const eteinte = (await creerPages({ config, lienAppStore: null, porteWeb: false })).servir('GET', '/confidentialite');
  const allumee = (await creerPages({ config, lienAppStore: null, porteWeb: true })).servir('GET', '/confidentialite');
  assert.ok(sans && eteinte && allumee);
  // Éteint, rien ne change (l'empreinte d'avant est tenue par porte-web-eteinte-sans-base.test.ts).
  assert.deepEqual(eteinte.corps, sans.corps);
  assert.deepEqual([allumee.statut, allumee.type, allumee.csp, allumee.route], [sans.statut, sans.type, sans.csp, sans.route]);
  // Allumé : la page d'avant, et une seule différence, une douzième partie juste avant la fin, dessinée comme les onze.
  const titre = WEB.pages.confidentialite.titre;
  const partie = `<section class="partie">\n<h2>${echapper(typographier(titre))}</h2>\n${
    WEB.n6.ajouts.map((a) => `<p>${echapper(typographier(a.ligne))}</p>`).join('\n')}\n</section>`;
  const avant = sans.corps.toString('utf8');
  assert.equal(avant.split('\n</main>').length, 2);
  assert.equal(allumee.corps.toString('utf8'), avant.replace('\n</main>', () => `\n${partie}\n</main>`));
  assert.equal(WEB.n6.ajouts.length, 2, 'les deux lignes de Juridique');
  // Les mots de l'iPhone, tous là, dans leur ordre, avant la partie du navigateur : rien n'en est retiré ni changé.
  const m = await lireLesMots();
  assert.equal(allumee.corps.toString('utf8').split('<section class="partie">').length - 1, m.confidentialite.sections.length + 1);
  assert.ok(avant.includes(echapper(typographier('Ce texte est aussi publié sur le site d’Elenchos : c’est la politique de confidentialité du jeu.'))));
  // C'est la politique de confidentialité que lit Apple : la partie ne nomme pas Android (règle 2.3.10 ; D-094, point 2).
  assert.ok(!/android/i.test(partie), partie);
  // En ligne, sans les blancs de N6 : 503, allumé comme éteint.
  const enLigne = await creerPages({ config: lireConfig(envDeTest({ CONTAINER: 'web-1' })), lienAppStore: null, porteWeb: true });
  assert.deepEqual([enLigne.servir('GET', '/confidentialite')?.statut, enLigne.servir('GET', '/confidentialite')?.corps.toString('utf8')], [503, 'Service indisponible.\n']);
});

test('`/confidentialite`, la partie du navigateur : son titre et ses lignes entrent échappés, comme les onze (revue de code du 27 décembre 2026, constat M2)', async () => {
  const page = pageConfidentialite(await lireLesMots(), { responsable: 'R', prenom: 'P', contact: 'C' }, { titre: '<b>&', lignes: ['<script>"'] })
    .toString('utf8');
  assert.ok(page.endsWith('<section class="partie">\n<h2>&lt;b&gt;&amp;</h2>\n<p>&lt;script&gt;&quot;</p>\n</section>\n</main>\n</body>\n</html>\n'), page.slice(-200));
  assert.ok(!page.includes('<b>') && !page.includes('<script>'), 'rien en clair');
});

test('les mots du navigateur, vérifiés au démarrage : un mot qui manque fait lever, `n6.retirer` absent compris (revue de code du 27 décembre 2026, constat A1)', async () => {
  type Objet = Record<string, unknown>;
  const { WEB } = (await import(pathToFileURL(join(DOSSIER_WEB, 'textes-web.js')).href)) as {
    WEB: Objet & { pages: Objet; n6: Objet & { ajouts: readonly Objet[] } };
  };
  // Les vrais mots passent, et ce sont eux que lit le démarrage (creerPages, porte allumée).
  assert.deepEqual(await lireLesMotsDuNavigateur(), verifierLesMotsDuNavigateur(WEB));
  const sansCle = (o: Objet, cle: string): Objet => Object.fromEntries(Object.entries(o).filter(([k]) => k !== cle));
  const n6 = (change: Objet): Objet => ({ ...WEB, n6: { ...WEB.n6, ...change } });
  const ajout0 = (change: (a: Objet) => Objet): Objet => n6({ ajouts: WEB.n6.ajouts.map((a, i) => (i === 0 ? change(a) : a)) });
  const cas: readonly [string, unknown][] = [
    ['n6.retirer absent', { ...WEB, n6: sansCle(WEB.n6, 'retirer') }],
    ['n6.retirer, pas une liste', n6({ retirer: { partie: 'Ce qu’on compte', debut: 'Sur un Mac' } })],
    ['une ligne à retirer sans partie', n6({ retirer: [{ debut: 'Sur un Mac' }] })],
    ['une ligne à retirer dont le début est vide', n6({ retirer: [{ partie: 'Ce qu’on compte', debut: '' }] })],
    ['une ligne à retirer qui n’est pas un objet', n6({ retirer: ['Sur un Mac'] })],
    ['n6.remplacer absent', { ...WEB, n6: sansCle(WEB.n6, 'remplacer') }],
    ['n6.remplacer.de vide', n6({ remplacer: { de: '', par: 'ton téléphone' } })],
    ['n6.remplacer.par, pas un texte', n6({ remplacer: { de: 'ton iPhone' } })],
    ['n6.remplacer.par vide', n6({ remplacer: { de: 'ton iPhone', par: '' } })],
    ['un ajout sans partie', ajout0((a) => sansCle(a, 'partie'))],
    ['un ajout sans `apres`', ajout0((a) => sansCle(a, 'apres'))],
    ['un ajout dont `apres` est vide', ajout0((a) => ({ ...a, apres: '' }))],
    ['un ajout dont la ligne est vide', ajout0((a) => ({ ...a, ligne: '' }))],
    ['aucun ajout', n6({ ajouts: [] })],
    ['le titre de la partie vide', { ...WEB, pages: { ...WEB.pages, confidentialite: { titre: '' } } }],
    ['n6 absent', sansCle(WEB, 'n6')],
    ['WEB absent', undefined],
  ];
  for (const [nom, W] of cas) assert.throws(() => verifierLesMotsDuNavigateur(W), /WEB\.pages, WEB\.n6\) sont incomplets/, nom);
  // Une liste vide à retirer reste permise : le navigateur n'en retire rien, sans lever.
  assert.doesNotThrow(() => verifierLesMotsDuNavigateur(n6({ retirer: [] })));
  // La levée suffit : creerPages, porte allumée, lève avec elle, et principal.ts démarre alors le jeu comme réglage
  // éteint (son `try` ; le vrai démarrage avec des mots illisibles : tests/socle/porte-web-eteinte.test.ts, avec une base).
});
