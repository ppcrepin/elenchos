// @ts-check
// Elenchos, la porte web (D-094 ; docs/etape-6/android-construction.md, C1 à C11). Le jumeau de public/natif.js pour un
// navigateur : un proche sur Android joue dans Chrome, à l'adresse du jeu suivie de /jouer/.
//
// Comment ce fichier remplace natif.js, sans toucher à l'application iPhone :
// - la page servie par le serveur à /jouer/ porte une table d'import (`<script type="importmap">`, C1) qui mène
//   /jouer/natif.js ici. Les modules communs de public/ importent toujours `./natif.js` : dans la page de /jouer/, c'est
//   ce fichier qu'ils reçoivent ; dans l'application, qui n'a pas cette table, c'est natif.js, inchangé ;
// - ce fichier vit dans web/, que `cap sync` ne recopie pas dans l'application : il n'y entre jamais ;
// - il ne teste jamais la présence du pont de Capacitor : c'est la page servie qui choisit la porte, pas le script (si le
//   pont manquait un jour sur l'iPhone, le jeton ne passerait pas en silence du trousseau au stockage du navigateur).
// Il rend chaque fonction de natif.js, avec la même forme (tests/navigateur/porte-web-forme.js le vérifie à la
// compilation), sauf `appareil`, qui dit ce que le navigateur dit de lui et rend en plus `web`, les gestes que seul un
// navigateur sait faire (le type `PorteWeb`, public/ecrans/type.js). Les écrans communs n'y entrent que par `g.web`,
// absent dans l'application.
//
// Ce que le navigateur garde (P-11) : le jeton de session, dans le stockage de l'adresse du jeu (`localStorage`) ; le
// temps d'aller chez Google et d'en revenir, le vérificateur et le but de la connexion (`sessionStorage`, 10 minutes au
// plus, effacés à la lecture, C6) ; une marque sans donnée, « l'icône a été proposée » ou « posée » (UX : une fois) ;
// une autre, « dans cette version du jeu, ce navigateur n'envoie pas ses messages par le service de Google » (le
// garde-fou d'`abonnement`), qui ne porte que la version de la page. Rien d'autre.
// Aucun script venu d'ailleurs ne tourne dans la page (règle de chargement stricte, C1) : c'est la seule protection du
// jeton, faute de trousseau. Rien de Google n'est chargé : la connexion est une navigation, après un toucher (P-10).

/** @typedef {import('../public/ecrans/type.js').PorteWeb} PorteWeb */
/** @typedef {import('../public/ecrans/type.js').GardeGoogle} GardeGoogle */
/** @typedef {import('../public/ecrans/type.js').RetourGoogle} RetourGoogle */
/** @typedef {import('../public/ecrans/type.js').AbonnementWeb} AbonnementWeb */
/** @typedef {import('../public/natif.js').AccordMessages} AccordMessages */
/** Ce que la page fait de l'appareil : `android`, le jeu ; `ordinateur`, N2, sans échange : un ordinateur, ou, sur
 *  Android, un navigateur reconnu où le jeu ne marcherait pas en entier (`horsDeChrome`) ; `iphone` et `ipad`,
 *  l'application.
 *  @typedef {'android' | 'ordinateur' | 'iphone' | 'ipad'} AppareilWeb */
/** @typedef {import('../public/ecrans/type.js').HorsDeChrome} HorsDeChrome */

/** Le préfixe des adresses du jeu dans le navigateur (C1, C2). */
const PORTEE = '/jouer/';
/** Les clés du stockage du navigateur : le jeton, la garde de Google, la marque de l'icône, la marque du garde-fou. */
const CLE_JETON = 'elenchos.jeton';
const CLE_GOOGLE = 'elenchos.google';
const CLE_ICONE = 'elenchos.icone';
const CLE_MESSAGE_IMPOSSIBLE = 'elenchos.message-impossible';
/** Le seul service d'envoi que le serveur accepte, celui de Chrome (src/serveur/message-web.ts, `HOTE_WEB` ; un test
 *  sans base vérifie qu'ils sont égaux). */
const SERVICE_DE_CHROME = 'fcm.googleapis.com';
/** La garde de Google vit 10 minutes au plus (C6). */
const DUREE_GARDE_MS = 10 * 60_000;
/** L'abonnement au service d'envoi de Chrome : refusé au bout de 20 secondes, comme le jeton d'appareil d'iOS. */
const DELAI_ABONNEMENT_MS = 20_000;
/** Le retrait de cet abonnement (déconnexion, « Tout effacer », le garde-fou) : abandonné au bout de 5 secondes. Le
 *  serveur a déjà retiré le sien, ou ne l'a jamais reçu (C7) ; « Me déconnecter » ne doit pas rester figé sur un réseau
 *  qui hésite (revue de la fusion, constat 8). */
const DELAI_DESABONNEMENT_MS = 5_000;
/** Un jeton de session, un jeton de lien, un code de retour de Google : base64url, 16 à 128 signes. */
const JETON = /^[A-Za-z0-9_-]{16,128}$/;
/** La page de Google, et elle seule (comme natif.js et ElenchosNatif.swift). */
const PAGE_GOOGLE = /^https:\/\/accounts\.google\.com\/[^#\s]{0,4000}$/;

// ---------------------------------------------------------------------------------------------------------------
// Les petits outils

/** Le stockage du navigateur peut manquer (navigation privée stricte, réglages) : on n'échoue jamais pour lui.
 *  @param {'local' | 'session'} sorte @returns {Storage | null} */
function stockage(sorte) {
  try {
    return sorte === 'local' ? globalThis.localStorage : globalThis.sessionStorage;
  } catch {
    return null;
  }
}

/** base64url sans remplissage. @param {Uint8Array} octets */
function b64url(octets) {
  let s = '';
  for (const o of octets) s += String.fromCharCode(o);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** base64url vers des octets ; null si ce n'en est pas. @param {string} texte @returns {Uint8Array<ArrayBuffer> | null} */
function octetsDe(texte) {
  if (!/^[A-Za-z0-9_-]+$/.test(texte)) return null;
  try {
    const brut = atob(texte.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (texte.length % 4)) % 4));
    return Uint8Array.from(brut, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

/** Le numéro de fabrication minimal en vigueur, écrit par le serveur dans la page (C1), ou 0 s'il manque. */
function fabricationDeLaPage() {
  const v = document.querySelector('meta[name="elenchos-fabrication-web"]')?.getAttribute('content') ?? '';
  return /^[0-9]{1,9}$/.test(v) ? Number(v) : 0;
}

/** La version de la porte, écrite par le serveur dans la page (C1, `versionDeLaPorte` : l'empreinte de tout ce qu'elle
 *  sert, qui change à chaque mise en ligne qui change un fichier), ou '' si elle manque. */
function versionDeLaPage() {
  const v = document.querySelector('meta[name="elenchos-version-web"]')?.getAttribute('content') ?? '';
  return /^[A-Za-z0-9_-]{1,64}$/.test(v) ? v : '';
}

/** Les navigateurs d'Android qui se nomment dans leur agent et ne sont pas Chrome. Chrome n'y écrit que « Chrome/ » et
 *  « Mobile Safari/ » ; ceux-ci y ajoutent leur nom. Firefox (et ses dérivés : Focus, Fennec, Iceraven, Mull) envoie ses
 *  messages par le service de Mozilla, que le serveur refuse ; les autres ne sont pas Chrome : leurs menus ne sont pas
 *  ceux que les mots du jeu décrivent, et leur service d'envoi n'est pas vérifié. Samsung Internet, Edge, Opera (et
 *  Opera Mini), Yandex, le navigateur de Xiaomi, celui de Huawei, UC Browser, DuckDuckGo, Silk (Amazon), celui d'Oppo
 *  (HeyTap), celui de Vivo, QQ Browser. Ceux qui se disent Chrome (Brave, Vivaldi, Kiwi) passent : si leur service
 *  d'envoi n'est pas celui de Google, le garde-fou d'`abonnement` le dit dans le bloc du message, et le jeu continue. */
const AUTRES_NAVIGATEURS = /Firefox\/|SamsungBrowser\/|EdgA\/|OPR\/|Opera Mini|YaBrowser\/|MiuiBrowser\/|HuaweiBrowser\/|UCBrowser\/|DuckDuckGo\/|Silk\/|HeyTapBrowser\/|VivoBrowser\/|QQBrowser\//;

/** Sur Android, un navigateur où le jeu ne marcherait pas en entier (revue de la fusion, constat 7 ; UX,
 *  porte-web-hors-chrome-ux.md et porte-web-garde-fou-ux.md, partie 3) : N2 y dit d'ouvrir la page dans Chrome
 *  (`WEB.horsDeChrome`), sans aucun échange. Jugé à l'agent seul, avant que le lien serve.
 *  - `messagerie` : la fenêtre intégrée d'une messagerie (Android WebView, « ; wv) » dans l'agent), où Google refuse
 *    la connexion et où le message de 18h n'existe pas ;
 *  - `navigateur` : un autre navigateur, reconnu à son agent (`AUTRES_NAVIGATEURS`).
 *  Les onglets de Chrome qu'ouvrent les messageries (« Custom Tabs », Google Messages par exemple) sont Chrome lui-même,
 *  avec son agent : ils passent. Ailleurs qu'Android : null (l'ordinateur a sa page, l'iPhone l'application).
 *  @returns {HorsDeChrome} */
function horsDeChrome() {
  const ua = navigator.userAgent;
  if (!/Android/.test(ua)) return null;
  if (/; wv\)/.test(ua)) return 'messagerie';
  if (AUTRES_NAVIGATEURS.test(ua)) return 'navigateur';
  return null;
}

/** Ce que le navigateur dit de lui. Un iPad récent se dit « Macintosh », mais il a un écran tactile (comme
 *  pages/invitation.js). @returns {AppareilWeb} */
function sorteDAppareil() {
  const ua = navigator.userAgent;
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ipad';
  if (/iPhone|iPod/.test(ua)) return 'iphone';
  if (/Android/.test(ua)) return horsDeChrome() === null ? 'android' : 'ordinateur';
  return 'ordinateur';
}

// ---------------------------------------------------------------------------------------------------------------
// L'appareil et la fabrication

/**
 * L'appareil, le numéro de fabrication de la page, et la porte web. Sur un iPhone ou un iPad, l'application attend
 * (`versLApplication`) ; sur un ordinateur, N2 (« se joue sur un téléphone ») ; sur Android, le jeu.
 * @returns {Promise<{ appareil: AppareilWeb, fabrication: number, web: PorteWeb }>}
 */
export async function appareil() {
  return { appareil: sorteDAppareil(), fabrication: fabricationDeLaPage(), web: PORTE_WEB };
}

// ---------------------------------------------------------------------------------------------------------------
// Le jeton de session : le stockage de l'adresse du jeu (pas de trousseau dans un navigateur)

/** @returns {Promise<string | null>} */
export async function lireJeton() {
  try {
    const j = stockage('local')?.getItem(CLE_JETON) ?? null;
    return j !== null && JETON.test(j) ? j : null;
  } catch {
    return null;
  }
}

/** Range le jeton, puis demande à Chrome de ne pas effacer ce stockage quand la place manque (sans rien montrer : Chrome
 *  décide seul, selon l'usage du site). @param {string} jeton */
export async function ecrireJeton(jeton) {
  if (!JETON.test(jeton)) throw new Error('trousseau');
  const s = stockage('local');
  if (s === null) throw new Error('trousseau');
  s.setItem(CLE_JETON, jeton);
  try {
    await navigator.storage?.persist?.();
  } catch { /* rien : le jeton reste rangé */ }
}

export async function effacerJeton() {
  stockage('local')?.removeItem(CLE_JETON);
}

/** Le navigateur est-il déconnecté (C6 ; D-109, point 3) ? Vrai seulement si le stockage se lit et ne range aucun
 *  jeton : une autre page l'a vidé (« Me déconnecter », « Tout effacer », ou le refus de son propre jeton, C6, limites).
 *  Un stockage absent ou qui refuse la lecture, une valeur qui n'est pas un jeton : faux, car une simple erreur de
 *  lecture ne déconnecte jamais une page. @returns {boolean} */
function navigateurDeconnecte() {
  try {
    const s = globalThis.localStorage;
    return s !== null && s !== undefined && s.getItem(CLE_JETON) === null;
  } catch {
    return false;
  }
}

/** Le jeton rangé retiré par une autre page, quand cette page peut encore l'entendre (C6 ; revue de code de D-109,
 *  constat 5) : l'événement `storage`, que le navigateur donne aux autres pages de la même adresse, pas à celle qui a
 *  changé le stockage. Deux pages visibles ensemble se suivent ainsi sans attendre un retour au premier plan, qui ne
 *  viendrait pas. Le rappel ne part que pour la clé du jeton (ou le stockage vidé d'un coup, `key` nul), et seulement si
 *  le navigateur se lit alors sans jeton (`navigateurDeconnecte`) : un jeton rangé à sa place ne fait rien suivre.
 *  @param {() => void} rappel */
function surJetonRetire(rappel) {
  window.addEventListener('storage', (e) => {
    if (e.key !== null && e.key !== CLE_JETON) return;
    if (navigateurDeconnecte()) rappel();
  });
}

// ---------------------------------------------------------------------------------------------------------------
// La connexion (CONTRAT.md 2.5 ; C6)

/** Un vérificateur neuf et son empreinte « S256 » : 32 octets tirés au hasard, puis leur SHA-256 (comme le module Swift).
 *  @returns {Promise<{ verificateur: string, defi: string }>} */
export async function verificateur() {
  const v = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const defi = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))));
  return { verificateur: v, defi };
}

/** Apple n'est pas offert sur cette porte (`voies.apple` faux, C5) : rien ne s'ouvre. @param {string} _nonce
 *  @returns {Promise<{ issue: 'jeton', jetonIdentite: string } | { issue: 'annule' } | { issue: 'echec' }>} */
export async function connexionApple(_nonce) {
  return { issue: 'echec' };
}

/**
 * La page entière part chez Google (une navigation, après le toucher : P-10). Google, puis notre serveur, la ramènent à
 * /jouer/connexion#code=… (C6) : la page redémarre, et `retourDeGoogle` lit ce code au démarrage. L'écran a rangé avant
 * le vérificateur et le but (`garderPourGoogle`). Cette promesse ne se résout donc que si la page revient sans être
 * rechargée, par le bouton « précédent » (le cache de Chrome) : la connexion est alors annulée, et la garde effacée.
 * @param {string} adresse la page de Google, rendue par `POST /api/connexion/debut`
 * @param {{ privee?: boolean }} [_o] sans effet dans un navigateur
 * @returns {Promise<{ issue: 'code', code: string } | { issue: 'annule' } | { issue: 'echec' }>}
 */
export function connexionGoogle(adresse, _o = {}) {
  if (!PAGE_GOOGLE.test(adresse)) return Promise.resolve({ issue: 'echec' });
  return new Promise((rendre) => {
    /** @param {PageTransitionEvent} e */
    const auRetour = (e) => {
      if (!e.persisted) return;
      window.removeEventListener('pageshow', auRetour);
      effacerGarde();
      rendre({ issue: 'annule' });
    };
    window.addEventListener('pageshow', auRetour);
    location.assign(adresse);
  });
}

/** « Tout effacer » d'un compte Apple : pas de feuille d'Apple dans un navigateur ; l'effacement part avec `apple: null`.
 *  @returns {Promise<{ issue: 'code', codeAutorisation: string } | { issue: 'annule' } | { issue: 'echec' }>} */
export async function autorisationApple() {
  return { issue: 'echec' };
}

function effacerGarde() {
  try {
    stockage('session')?.removeItem(CLE_GOOGLE);
  } catch { /* rien */ }
}

/** @param {GardeGoogle} garde */
function garderPourGoogle(garde) {
  const s = stockage('session');
  if (s === null) return;
  s.setItem(CLE_GOOGLE, JSON.stringify({ v: garde.verificateur, b: garde.but, o: garde.ouverte, e: Date.now() + DUREE_GARDE_MS }));
}

/** La garde lue, puis effacée ; null si elle manque, est illisible ou a plus de 10 minutes. @returns {GardeGoogle | null} */
function lireGarde() {
  const s = stockage('session');
  if (s === null) return null;
  const brut = s.getItem(CLE_GOOGLE);
  s.removeItem(CLE_GOOGLE);
  if (brut === null) return null;
  try {
    const g = /** @type {Record<string, unknown>} */ (JSON.parse(brut));
    if (typeof g.v !== 'string' || !/^[A-Za-z0-9_-]{43,128}$/.test(g.v) || (g.b !== 'creation' && g.b !== 'connexion')
      || typeof g.o !== 'boolean' || typeof g.e !== 'number' || Date.now() > g.e) return null;
    return { verificateur: g.v, but: g.b, ouverte: g.o };
  } catch {
    return null;
  }
}

/**
 * Au démarrage : la page revient-elle de chez Google (/jouer/connexion) ? Rend le code (ou null : refusé ou annulé chez
 * Google) et la garde (ou null : perdue, ou trop vieille). L'adresse redevient /jouer/, sans le code. Hors de ce retour,
 * une garde restée là (la page est revenue de Google sans le cache, par « précédent ») est effacée, et rien n'est rendu.
 * @returns {RetourGoogle | null}
 */
function retourDeGoogle() {
  if (location.pathname !== `${PORTEE}connexion`) {
    effacerGarde();
    return null;
  }
  const code = /^#code=([A-Za-z0-9_-]{16,128})$/.exec(location.hash)?.[1] ?? null;
  const garde = lireGarde();
  history.replaceState(null, '', PORTEE);
  return { code, garde };
}

// ---------------------------------------------------------------------------------------------------------------
// Le partage

/** La feuille de partage du téléphone, avec le texte (Chrome la donne au web). Après un échange avec le serveur, Chrome
 *  peut la refuser : `echec`, et l'écran passe à son repli (la copie). @param {string} texte
 *  @returns {Promise<'partage' | 'annule' | 'echec'>} */
export async function partager(texte) {
  if (texte.length < 1 || texte.length > 4000 || typeof navigator.share !== 'function') return 'echec';
  try {
    await navigator.share({ text: texte });
    return 'partage';
  } catch (e) {
    return e instanceof Error && e.name === 'AbortError' ? 'annule' : 'echec';
  }
}

/** Un fichier enregistré dans le téléphone (« Emporter mes données » : Chrome ne partage pas un fichier JSON). Rend faux
 *  si le navigateur ne sait pas. @param {string} nom @param {string} contenu */
function telecharger(nom, contenu) {
  try {
    const url = URL.createObjectURL(new Blob([contenu], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = nom;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Le message de 18h (C7) : l'accord de Chrome, le service worker (sw.js), l'abonnement au service d'envoi de Chrome

/** Le navigateur sait-il recevoir un message ? Sinon (une fenêtre de messagerie qui n'est pas Chrome), pas de bloc N10. */
function messagesPossibles() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && window.isSecureContext;
}

/** @param {string} p @returns {AccordMessages} */
function accordDe(p) {
  if (p === 'granted') return 'accorde';
  if (p === 'denied') return 'refuse';
  return 'a_demander';
}

/** Où en est l'accord de Chrome, sans rien demander. @returns {Promise<AccordMessages>} */
export async function accordMessages() {
  return messagesPossibles() ? accordDe(Notification.permission) : 'refuse';
}

/** Demande l'accord de Chrome. À n'appeler qu'après un toucher du joueur (CONTRAT.md 2.13). @returns {Promise<AccordMessages>} */
export async function demanderAccordMessages() {
  if (!messagesPossibles()) return 'refuse';
  return accordDe(await Notification.requestPermission());
}

/** Le jeton d'appareil d'Apple n'existe pas ici : l'abonnement web passe par `web.abonnement` (C7).
 *  @returns {Promise<string>} */
export function jetonAppareil() {
  return Promise.reject(new Error('jeton_appareil'));
}

/** Le service worker de la porte web : il reçoit le message et le toucher. @returns {Promise<ServiceWorkerRegistration>} */
async function serviceWorker() {
  await navigator.serviceWorker.register(`${PORTEE}sw.js`, { scope: PORTEE, updateViaCache: 'none' });
  return navigator.serviceWorker.ready;
}

/** Le garde-fou a jugé ce navigateur depuis l'ouverture de la page : vrai même si le stockage a refusé la marque. */
let messageImpossibleIci = false;

/**
 * Le message de 18h ne peut-il pas arriver dans ce navigateur ? Vrai si le garde-fou d'`abonnement` l'a jugé dans cette
 * version de la porte (la marque porte la version de la page), ou depuis l'ouverture de la page. Le bloc du message et
 * les Réglages le disent alors (`WEB.message.impossible`), sans bouton ni interrupteur ; aucun abonnement n'est demandé.
 * @returns {boolean}
 */
function messageImpossible() {
  if (messageImpossibleIci) return true;
  try {
    return stockage('local')?.getItem(CLE_MESSAGE_IMPOSSIBLE) === versionDeLaPage();
  } catch {
    return false;
  }
}

/** La marque du garde-fou part : un abonnement chez Google ; et, avec l'abonnement du navigateur (`desabonner`), à « Me
 *  déconnecter », à « Tout effacer », et quand une session disparaît sans geste et que la page retire cet abonnement (UX,
 *  porte-web-deconnexion-ux.md, partie 1 ; D-109, point 2). Règle : la marque part avec l'abonnement du navigateur. */
function oublierLaMarque() {
  messageImpossibleIci = false;
  try {
    stockage('local')?.removeItem(CLE_MESSAGE_IMPOSSIBLE);
  } catch { /* rien */ }
}

/** Deux clés égales, octet par octet. @param {ArrayBuffer | null} a @param {Uint8Array} b */
function memeCle(a, b) {
  if (a === null) return false;
  const x = new Uint8Array(a);
  return x.length === b.length && x.every((o, i) => o === b[i]);
}

/**
 * L'abonnement de ce navigateur au service d'envoi de Chrome, avec la clé publique du serveur (`message.cleWeb`, C5) :
 * l'adresse où envoyer et ses deux clés de chiffrement, à poster à `POST /api/abonnement/web`. Un abonnement fait avec
 * une autre clé est remplacé. Refusé au bout de 20 secondes.
 *
 * Le garde-fou (UX, porte-web-garde-fou-ux.md, partie 1 ; D-099, point 2, modifié) : un navigateur qui se dit Chrome,
 * mais dont l'adresse n'est pas chez Google, que le serveur refuserait (C7), ne laisse jamais le joueur sur un « oui »
 * muet, et le jeu reste entier. La marque d'abord (la version de la page ; si le stockage la refuse, le temps de la
 * page) ; puis l'abonnement retiré, sans l'attendre, 5 secondes au plus ; rien n'est envoyé au serveur. Le refus
 * `message_impossible` suit aussitôt : le bloc du message dit que le message ne peut pas arriver ici
 * (`messageImpossible`). Dans la même version, plus aucun abonnement n'est demandé : le jeu ne contacte pas sans cesse
 * un service d'envoi que le serveur refuse. À la version suivante, il réessaie une fois, seul, à l'ouverture (l'accord
 * de Chrome est déjà donné) ; chez Google, l'abonnement part au serveur, et la marque s'en va.
 * @param {string} cle @returns {Promise<AbonnementWeb>}
 */
async function abonnement(cle) {
  if (messageImpossible()) throw new Error('message_impossible');
  const octets = octetsDe(cle);
  if (octets === null || octets.length !== 65) throw new Error('cle_web');
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let minuterie;
  const delai = new Promise((_r, refuser) => { minuterie = setTimeout(() => refuser(new Error('abonnement_web')), DELAI_ABONNEMENT_MS); });
  try {
    const ab = await Promise.race([delai, (async () => {
      const reg = await serviceWorker();
      let a = await reg.pushManager.getSubscription();
      if (a !== null && !memeCle(a.options.applicationServerKey, octets)) {
        await a.unsubscribe();
        a = null;
      }
      return a ?? reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octets });
    })()]);
    const j = /** @type {PushSubscription} */ (ab).toJSON();
    const p256dh = j.keys?.p256dh;
    const auth = j.keys?.auth;
    if (typeof j.endpoint !== 'string' || typeof p256dh !== 'string' || typeof auth !== 'string') throw new Error('abonnement_web');
    if (hoteDe(j.endpoint) !== SERVICE_DE_CHROME) throw pasLeServiceDeChrome(/** @type {PushSubscription} */ (ab));
    oublierLaMarque();
    return { adresse: j.endpoint, cles: { p256dh, auth } };
  } finally {
    clearTimeout(minuterie);
  }
}

/** L'hôte d'une adresse, ou '' si elle est illisible. @param {string} adresse */
function hoteDe(adresse) {
  try {
    return new URL(adresse).hostname;
  } catch {
    return '';
  }
}

/** Le garde-fou d'`abonnement` : la marque posée d'abord, puis l'abonnement retiré, sans l'attendre. Rend le refus à
 *  lever. @param {PushSubscription} ab @returns {Error} */
function pasLeServiceDeChrome(ab) {
  messageImpossibleIci = true;
  try {
    stockage('local')?.setItem(CLE_MESSAGE_IMPOSSIBLE, versionDeLaPage());
  } catch { /* le stockage refuse : la marque vit le temps de la page, et la phrase s'affiche quand même (UX) */ }
  void retirerAbonnement(ab);
  return new Error('message_impossible');
}

/** Retire un abonnement de ce navigateur, celui qu'on donne ou celui de la portée du jeu. Abandonné, sans erreur, au
 *  bout de 5 secondes. @param {PushSubscription | null} [ab] */
async function retirerAbonnement(ab = null) {
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let minuterie;
  const delai = new Promise((rendre) => { minuterie = setTimeout(rendre, DELAI_DESABONNEMENT_MS); });
  try {
    await Promise.race([delai, (async () => {
      const a = ab ?? await (await navigator.serviceWorker.getRegistration(PORTEE))?.pushManager.getSubscription();
      await a?.unsubscribe();
    })()]);
  } catch { /* rien : le serveur n'a pas, ou plus, cet abonnement */ } finally {
    clearTimeout(minuterie);
  }
}

/** La page retire l'abonnement de ce navigateur : à « Me déconnecter », à « Tout effacer », et quand une session
 *  disparaît sans geste (app.js, `oublierJeton` et `retirerApresDisparition`). La marque du garde-fou part d'abord, puis
 *  l'abonnement, 5 secondes au plus ; le serveur retire déjà le sien (C7). Elle reste si la page ne retire rien, parce que
 *  le navigateur garde la session d'une autre page ou de l'icône (D-109, point 2). */
async function desabonner() {
  oublierLaMarque();
  if (!messagesPossibles()) return;
  await retirerAbonnement();
}

/** Le joueur a touché le message : sw.js ramène l'onglet et le prévient ; l'application relit l'état.
 *  @param {() => void} rappel */
export function surToucherMessage(rappel) {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('message', (e) => {
    const d = /** @type {unknown} */ (e.data);
    if (d !== null && typeof d === 'object' && /** @type {{ sorte?: unknown }} */ (d).sorte === 'toucher') rappel();
  });
  navigator.serviceWorker.startMessages();
}

// ---------------------------------------------------------------------------------------------------------------
// Le cycle de vie, et le lien d'invitation (C10)

/** Retour à l'onglet (`visibilitychange`), ou retour de la page par « précédent » (le cache de Chrome).
 *  @param {() => void} rappel */
export function surRetourPremierPlan(rappel) {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') rappel(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) rappel(); });
}

/**
 * Le lien d'invitation, venu de la page d'invitation (pages/invitation.js) dans l'adresse de la page :
 * /jouer/#lien={jeton} (C10). Il est lu, retiré de l'adresse (`history.replaceState`), puis donné à l'application sous la
 * forme qu'iOS lui donne : l'adresse du jeu suivie de /invitation#lien={jeton} (`jetonDuLien`, ecran.js). Le jeton n'est
 * jamais envoyé dans une adresse : ce qui suit « # » ne part pas au serveur. Même chose pour un lien arrivé l'onglet
 * ouvert (`hashchange`).
 * @param {(adresse: string) => void} rappel
 */
export function surAdresseRecue(rappel) {
  const lire = () => {
    const m = /^#lien=([^&#]*)$/.exec(location.hash);
    if (m === null) return;
    history.replaceState(null, '', location.pathname);
    const jeton = m[1] ?? '';
    if (JETON.test(jeton)) setTimeout(() => rappel(`${location.origin}/invitation#lien=${jeton}`), 0);
  };
  window.addEventListener('hashchange', lire);
  lire();
}

/** Un iPhone ou un iPad ouvre /jouer/ : la page d'invitation du serveur, qui dit d'installer Elenchos depuis l'App Store
 *  et de retoucher le lien (C2). Le lien, s'il y en a un, suit après « # ». */
function versLApplication() {
  const m = /^#lien=([A-Za-z0-9_-]{16,128})$/.exec(location.hash);
  location.replace(m !== null ? `/invitation#lien=${m[1]}` : '/invitation');
}

/** Recharger la page (« Une nouvelle version t'attend », C3). */
function recharger() {
  location.reload();
}

// ---------------------------------------------------------------------------------------------------------------
// L'icône sur l'écran d'accueil (UX : proposée une fois, à la fin de la première révélation)

/** @typedef {Event & { prompt: () => Promise<void>, userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }} DemandeInstallation */

/** La proposition d'installation que Chrome garde pour nous : le jeu la retient, pour que Chrome ne montre pas son
 *  bandeau de lui-même, au premier texte, avant que le jeu ait rien montré (UX). @type {DemandeInstallation | null} */
let installation = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installation = /** @type {DemandeInstallation} */ (e);
  });
  window.addEventListener('appinstalled', () => {
    installation = null;
    try {
      stockage('local')?.setItem(CLE_ICONE, 'installee');
    } catch { /* rien */ }
  });
}

/** Elenchos s'ouvre-t-il depuis son icône, dans la fenêtre de Chrome sans barre d'adresse ? Ce test décrit la fenêtre,
 *  pas le chemin d'entrée : un lien du jeu peut aussi s'ouvrir dans cette fenêtre, une fois l'icône posée. Les phrases du
 *  message de 18h le lisent (ecrans/repondre.js, `phrasesDuMessage`), et le refus du message dans les Réglages
 *  (ecrans/reglages.js) ; pas `ICONE.installee()`, vraie aussi dans un onglet
 *  une fois l'icône posée, où la barre d'adresse est là (recherche, chrome-depuis-l-icone-notifications.md, 1.5). */
function depuisLIcone() {
  return window.matchMedia('(display-mode: standalone)').matches;
}

const ICONE = Object.freeze({
  /** Chrome peut-il installer l'icône, et ne l'a-t-on encore jamais proposée sur ce téléphone ? */
  proposable() {
    if (installation === null || depuisLIcone()) return false;
    try {
      return stockage('local')?.getItem(CLE_ICONE) === null;
    } catch {
      return false;
    }
  },
  /** La proposition est faite : elle ne revient plus sur ce téléphone. */
  noterProposee() {
    try {
      const s = stockage('local');
      if (s !== null && s.getItem(CLE_ICONE) === null) s.setItem(CLE_ICONE, 'proposee');
    } catch { /* rien */ }
  },
  /** L'icône est-elle sur l'écran d'accueil ? Le jeu s'ouvre depuis elle, ou Chrome a dit l'avoir posée. */
  installee() {
    if (depuisLIcone()) return true;
    try {
      return stockage('local')?.getItem(CLE_ICONE) === 'installee';
    } catch {
      return false;
    }
  },
  /** « Ajouter » : la fenêtre de Chrome. @returns {Promise<'acceptee' | 'refusee' | 'indisponible'>} */
  async proposer() {
    const d = installation;
    if (d === null) return 'indisponible';
    installation = null;
    try {
      await d.prompt();
      const choix = await d.userChoice;
      return choix.outcome === 'accepted' ? 'acceptee' : 'refusee';
    } catch {
      return 'indisponible';
    }
  },
});

/** Les gestes que seul le navigateur sait faire (type `PorteWeb`, public/ecrans/type.js). @type {PorteWeb} */
const PORTE_WEB = Object.freeze({
  messagesPossibles, messageImpossible, abonnement, desabonner, navigateurDeconnecte, surJetonRetire, garderPourGoogle, retourDeGoogle, versLApplication,
  recharger, telecharger, horsDeChrome, depuisLIcone, icone: ICONE,
});
