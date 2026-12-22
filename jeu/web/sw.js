// @ts-check
// Le service worker de la porte web (D-094 ; docs/etape-6/android-construction.md, C7 et C8), servi à /jouer/sw.js,
// portée /jouer/, avec la règle de chargement `default-src 'none'; connect-src 'self'` (C2). Repris de l'essai
// d'octobre (test-18h/public/sw.js), pour Chrome :
// - chaque message reçu s'affiche (Chrome retire l'accord à qui reçoit sans afficher), avec le texte que le serveur
//   envoie, le même que pour Apple ;
// - à l'arrivée, il prévient le serveur (`POST /api/recu`), avec le seul numéro d'envoi, tiré au hasard : ni l'heure du
//   téléphone, ni rien d'autre ; un second essai trois secondes plus tard si le réseau hésite ;
// - au toucher, il ramène l'onglet du jeu s'il est ouvert, et le prévient (`{ sorte: 'toucher' }` : l'application relit
//   l'état, web/natif-web.js, `surToucherMessage`) ; sinon, il ouvre l'adresse du message, sous /jouer/.
// Il ne garde rien, ne met rien en cache, et n'intercepte aucune demande (pas d'écouteur `fetch`) : la page se charge
// toujours du serveur, et une version nouvelle s'y lit au chargement suivant.
//
// Le contenu reçu : `MessageWeb` (src/contrat.ts ; CONTRAT.md, partie 12, C8), fait par le serveur
// (src/serveur/message-web.ts, `messageWeb`), déchiffré par Chrome avant d'arriver ici :
//   { "notification": { "title": "Elenchos", "body": "…", "lang": "fr", "navigate": "<adresse publique>/jouer/",
//     "data": { "envoi": "<uuid>" } } }
// `navigate` est l'adresse entière ; seule son origine et son chemin sous /jouer/ comptent (`adresseAOuvrir`). Un
// titre de plus de 80 signes, un texte de plus de 300, ou un contenu illisible : le message de repli s'affiche.
// La forme déclarative de Safari (`web_push`, essai d'octobre) n'est pas lue par Chrome ; ce script lit la même clé
// `notification`, que la forme la porte ou non.

// Les types du service worker ne sont pas dans ceux de la page (tsconfig.interface.json) : ce qui sert ici, écrit à la main.
/** @typedef {{ waitUntil: (p: Promise<unknown>) => void }} Evenement */
/** @typedef {Evenement & { data: { json: () => unknown } | null }} EvenementMessage */
/** @typedef {Evenement & { notification: { close: () => void, data: unknown } }} EvenementToucher */
/** @typedef {{ url: string, focus: () => Promise<unknown>, postMessage: (m: unknown) => void }} Fenetre */
/**
 * @typedef {{
 *   addEventListener: ((n: 'install' | 'activate', f: (e: Evenement) => void) => void)
 *     & ((n: 'push', f: (e: EvenementMessage) => void) => void)
 *     & ((n: 'notificationclick', f: (e: EvenementToucher) => void) => void),
 *   skipWaiting: () => Promise<void>,
 *   location: { origin: string },
 *   clients: {
 *     claim: () => Promise<void>,
 *     matchAll: (o: { type: 'window', includeUncontrolled: boolean }) => Promise<readonly Fenetre[]>,
 *     openWindow: (adresse: string) => Promise<unknown>,
 *   },
 *   registration: { scope: string, showNotification: (titre: string, o: NotificationOptions) => Promise<void> },
 * }} Travailleur
 */

const sw = /** @type {Travailleur} */ (/** @type {unknown} */ (self));

const PORTEE = '/jouer/';
const FORME_ENVOI = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Le titre et le texte de repli : un contenu illisible s'affiche quand même (sinon Chrome retire l'accord). */
const TITRE = 'Elenchos';
const TEXTE = '18h. La question d’aujourd’hui t’attend.';

sw.addEventListener('install', () => {
  void sw.skipWaiting();
});

sw.addEventListener('activate', (e) => {
  e.waitUntil(sw.clients.claim());
});

/** Un texte court du contenu, ou le repli. @param {unknown} v @param {number} max @param {string} repli */
function texte(v, max, repli) {
  return typeof v === 'string' && v.trim() !== '' && v.length <= max ? v : repli;
}

/** L'adresse à ouvrir : sur notre adresse, sous /jouer/, sans rien après « ? » ; sinon /jouer/. @param {unknown} v */
function adresseAOuvrir(v) {
  if (typeof v !== 'string') return PORTEE;
  try {
    const u = new URL(v, sw.location.origin);
    return u.origin === sw.location.origin && u.pathname.startsWith(PORTEE) && u.search === '' ? u.pathname + u.hash : PORTEE;
  } catch {
    return PORTEE;
  }
}

/** Prévient le serveur de la réception ; un second essai trois secondes plus tard si le réseau hésite. @param {unknown} envoi */
async function signalerReception(envoi) {
  if (typeof envoi !== 'string' || !FORME_ENVOI.test(envoi)) return;
  for (let essai = 0; essai < 2; essai += 1) {
    try {
      const r = await fetch('/api/recu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Elenchos-Porte': 'web' },
        body: JSON.stringify({ envoi }),
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      });
      if (r.ok) return;
    } catch {
      // réseau indisponible : on réessaie une fois
    }
    await new Promise((fin) => setTimeout(fin, 3000));
  }
}

sw.addEventListener('push', (e) => {
  let titre = TITRE;
  let corps = TEXTE;
  let ouvrir = PORTEE;
  /** @type {unknown} */
  let envoi = null;
  try {
    const m = /** @type {{ notification?: Record<string, unknown> } | null} */ (e.data ? e.data.json() : null);
    const n = m !== null && typeof m === 'object' ? m.notification : undefined;
    if (n !== undefined && n !== null && typeof n === 'object') {
      titre = texte(n.title, 80, TITRE);
      corps = texte(n.body, 300, TEXTE);
      ouvrir = adresseAOuvrir(n.navigate);
      const d = /** @type {{ envoi?: unknown } | null | undefined} */ (n.data);
      envoi = d !== null && typeof d === 'object' ? d.envoi : null;
    }
  } catch {
    // contenu illisible : on affiche quand même le message de repli
  }
  e.waitUntil(Promise.all([
    sw.registration.showNotification(titre, { body: corps, lang: 'fr', data: { ouvrir } }),
    signalerReception(envoi),
  ]));
});

/** Au toucher : l'onglet du jeu, ramené et prévenu ; sinon, une fenêtre neuve sur l'adresse du message. */
sw.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const d = /** @type {{ ouvrir?: unknown } | null} */ (e.notification.data);
  const ouvrir = adresseAOuvrir(d !== null && typeof d === 'object' ? d.ouvrir : null);
  e.waitUntil((async () => {
    const fenetres = await sw.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const jeu = fenetres.find((f) => {
      try {
        const u = new URL(f.url);
        return u.origin === sw.location.origin && u.pathname.startsWith(PORTEE);
      } catch {
        return false;
      }
    });
    if (jeu !== undefined) {
      // Prévenir d'abord : si Chrome refuse de ramener l'onglet, il relit quand même l'état.
      jeu.postMessage({ sorte: 'toucher' });
      await jeu.focus().catch(() => undefined);
      return;
    }
    await sw.clients.openWindow(ouvrir);
  })());
});
