// @ts-check
// Le faux pont de Capacitor, pour Chromium (étape 2, travail 2-0 ; DECISIONS-TECHNIQUES 1.3 ; tenu à jour par 2-11) :
// posé sur `globalThis.Capacitor` avant tout script de la page, il a la forme du pont que l'application iOS injecte
// (`Capacitor.nativePromise`, `Capacitor.addListener` ; `native-bridge.js` de @capacitor/ios 8.5.3), et répond comme
// nos morceaux natifs (ElenchosNatif.swift) et les deux modules officiels (notifications, cycle de vie). Aucun code de
// test n'entre dans la page : ce script est donné au navigateur par le harnais (harnais.ts, `addInitScript`).
//
// Ses réglages viennent du harnais, dans `globalThis.__fauxPontReglages`, posé juste avant :
//   appareil            'iphone' | 'ipad' | 'mac'
//   fabrication         le numéro de fabrication
//   jeton               le jeton de session déjà dans le trousseau, ou null
//   accord              l'accord d'iOS pour les messages : 'granted' | 'denied' | 'prompt'
//   accordApresDemande  ce que rend la demande d'accord
//   connexion           la feuille d'Apple : { issue: 'jeton', jetonIdentite } | { issue: 'annule' } | { issue: 'echec' }
// Le test lit et agit par `globalThis.__fauxPont` : `appels` (« module.méthode », sans aucune valeur), `trousseau()`,
// `emettre(module, evenement, donnees)` (un message touché, le retour au premier plan, un lien reçu).

(() => {
  /** @typedef {{ issue: 'jeton', jetonIdentite: string } | { issue: 'annule' } | { issue: 'echec' }} FeuilleApple */
  /** @type {{ appareil: string, fabrication: number, jeton: string | null, accord: string, accordApresDemande: string, connexion: FeuilleApple }} */
  const r = Object.assign({
    appareil: 'iphone', fabrication: 1, jeton: /** @type {string | null} */ (null), accord: 'prompt', accordApresDemande: 'granted',
    connexion: /** @type {FeuilleApple} */ ({ issue: 'annule' }),
  }, /** @type {{ __fauxPontReglages?: object }} */ (globalThis).__fauxPontReglages ?? {});

  /** @type {string[]} */
  const appels = [];
  let trousseau = r.jeton;
  /** @type {Map<string, Set<(d: unknown) => void>>} */
  const ecoutes = new Map();

  /** @param {string} module @param {string} evenement @param {unknown} donnees */
  function emettre(module, evenement, donnees) {
    for (const f of ecoutes.get(`${module}.${evenement}`) ?? []) f(donnees);
  }

  /** base64url sans remplissage. @param {Uint8Array} octets */
  function b64url(octets) {
    let s = '';
    for (const o of octets) s += String.fromCharCode(o);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  /** Un refus natif, comme le pont le rend (un code court). @param {string} code */
  const refus = (code) => Object.assign(new Error(code), { code });

  /** @type {Record<string, (o: Record<string, unknown>) => Promise<unknown>>} */
  const natif = {
    'ElenchosNatif.appareil': async () => ({ appareil: r.appareil, fabrication: r.fabrication }),
    'ElenchosNatif.lireJeton': async () => (trousseau === null ? {} : { jeton: trousseau }),
    'ElenchosNatif.ecrireJeton': async (o) => {
      if (typeof o.jeton !== 'string' || !/^[A-Za-z0-9_-]{16,128}$/.test(o.jeton)) throw refus('trousseau');
      trousseau = o.jeton;
      return {};
    },
    'ElenchosNatif.effacerJeton': async () => { trousseau = null; return {}; },
    // Le vérificateur de PKCE « S256 » (CONTRAT.md, 2.5), comme le module Swift : 32 octets, puis leur empreinte.
    'ElenchosNatif.verificateur': async () => {
      const verificateur = b64url(crypto.getRandomValues(new Uint8Array(32)));
      const defi = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verificateur))));
      return { verificateur, defi };
    },
    'ElenchosNatif.connexionApple': async () => {
      if (r.connexion.issue === 'jeton') return { jetonIdentite: r.connexion.jetonIdentite };
      throw refus(r.connexion.issue);
    },
    'PushNotifications.checkPermissions': async () => ({ receive: r.accord }),
    'PushNotifications.requestPermissions': async () => { r.accord = r.accordApresDemande; return { receive: r.accord }; },
    'PushNotifications.register': async () => {
      setTimeout(() => emettre('PushNotifications', 'registration', { value: 'ab'.repeat(32) }), 0);
      return {};
    },
  };

  const pont = {
    /** @param {string} module @param {string} methode @param {Record<string, unknown>} [options] */
    nativePromise(module, methode, options = {}) {
      const nom = `${module}.${methode}`;
      appels.push(nom);
      const f = natif[nom];
      return f ? f(options) : Promise.reject(refus('inconnu'));
    },
    /** @param {string} module @param {string} evenement @param {(d: unknown) => void} rappel */
    addListener(module, evenement, rappel) {
      const cle = `${module}.${evenement}`;
      const l = ecoutes.get(cle) ?? new Set();
      l.add(rappel);
      ecoutes.set(cle, l);
      return { remove: async () => { l.delete(rappel); } };
    },
  };

  Object.defineProperty(globalThis, 'Capacitor', { value: pont, configurable: false, writable: false });
  Object.defineProperty(globalThis, '__fauxPont', {
    value: Object.freeze({ appels, trousseau: () => trousseau, emettre }), configurable: false, writable: false,
  });
})();
