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
//   autorisation        la feuille d'Apple de « Tout effacer » : { issue: 'code', codeAutorisation } | { issue: 'annule' }
//                       | { issue: 'echec' }
//   google              la feuille du système : { issue: 'retour', adresseRetour } | { issue: 'annule' } | { issue: 'echec' }
//   partage             la feuille de partage : 'partage' | 'annule' | 'echec' ; par défaut 'echec', comme sans feuille
//                       native : l'écran passe alors à son repli (Web Share, puis la copie)
//   adresseAuLancement  l'adresse qui a lancé l'application (un lien universel), ou null : comme dans l'application,
//                       elle est gardée jusqu'à la première écoute de `App.appUrlOpen`, puis donnée une fois
//   ecritureLente       le temps, en millisecondes, d'une écriture du trousseau (0 par défaut) : pour toucher un lien
//                       pendant qu'une session s'y range (revue du quatrième tour de l'intégration 1, constat 2)
//   ecritureRefusee     l'écriture du trousseau échoue, après ce temps, sans rien écrire (faux par défaut) : pour la
//                       garde de l'avis d'un geste (revue du cinquième tour de l'intégration 1, constat 3)
// Le test lit et agit par `globalThis.__fauxPont` : `appels` (« module.méthode », sans aucune valeur), `trousseau()`,
// `emettre(module, evenement, donnees)` (un message touché, le retour au premier plan, un lien reçu),
// `regler(reglages)`, qui change en cours de test ce que rendront les feuilles, et `partages()`, les textes passés à la
// feuille de partage (le message d'invitation, pour que le test le relise).
// Comme ElenchosNatif.swift (travail 2-11) : la feuille du système refuse toute adresse qui n'est pas la page de Google
// (`requete`) ; un lien reçu sans personne pour l'écouter est gardé (`retainUntilConsumed` du module du cycle de vie).

(() => {
  /** @typedef {{ issue: 'jeton', jetonIdentite: string } | { issue: 'annule' } | { issue: 'echec' }} FeuilleApple */
  /** @typedef {{ issue: 'code', codeAutorisation: string } | { issue: 'annule' } | { issue: 'echec' }} FeuilleAutorisation */
  /** @typedef {{ issue: 'retour', adresseRetour: string } | { issue: 'annule' } | { issue: 'echec' }} FeuilleSysteme */
  /** @type {{ appareil: string, fabrication: number, jeton: string | null, accord: string, accordApresDemande: string,
   *   connexion: FeuilleApple, autorisation: FeuilleAutorisation, google: FeuilleSysteme, partage: string,
   *   adresseAuLancement: string | null, ecritureLente: number, ecritureRefusee: boolean }} */
  const r = Object.assign({
    appareil: 'iphone', fabrication: 1, jeton: /** @type {string | null} */ (null), accord: 'prompt', accordApresDemande: 'granted',
    connexion: /** @type {FeuilleApple} */ ({ issue: 'annule' }),
    autorisation: /** @type {FeuilleAutorisation} */ ({ issue: 'annule' }),
    google: /** @type {FeuilleSysteme} */ ({ issue: 'annule' }),
    partage: 'echec',
    adresseAuLancement: /** @type {string | null} */ (null),
    ecritureLente: 0,
    ecritureRefusee: false,
  }, /** @type {{ __fauxPontReglages?: object }} */ (globalThis).__fauxPontReglages ?? {});

  /** @type {string[]} */
  const appels = [];
  /** @type {string[]} */
  const partages = [];
  let trousseau = r.jeton;
  /** @type {Map<string, Set<(d: unknown) => void>>} */
  const ecoutes = new Map();
  /** Les événements gardés jusqu'à leur première écoute, comme `retainUntilConsumed` de Capacitor. */
  const GARDES = new Set(['App.appUrlOpen']);
  /** @type {Map<string, unknown[]>} */
  const gardes = new Map();
  if (r.adresseAuLancement !== null) gardes.set('App.appUrlOpen', [{ url: r.adresseAuLancement }]);

  /** @param {string} module @param {string} evenement @param {unknown} donnees */
  function emettre(module, evenement, donnees) {
    const cle = `${module}.${evenement}`;
    const l = ecoutes.get(cle);
    if ((l === undefined || l.size === 0) && GARDES.has(cle)) {
      gardes.set(cle, [...(gardes.get(cle) ?? []), donnees]);
      return;
    }
    for (const f of l ?? []) f(donnees);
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
      if (r.ecritureLente > 0) await new Promise((fin) => setTimeout(fin, r.ecritureLente));
      if (r.ecritureRefusee) throw refus('trousseau');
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
    'ElenchosNatif.autorisationApple': async () => {
      if (r.autorisation.issue === 'code') return { codeAutorisation: r.autorisation.codeAutorisation };
      throw refus(r.autorisation.issue);
    },
    'ElenchosNatif.connexionGoogle': async (o) => {
      const adresse = typeof o.adresse === 'string' ? o.adresse : '';
      let page = null;
      try { page = new URL(adresse); } catch { page = null; }
      if (adresse.length > 4096 || page === null || page.protocol !== 'https:' || page.hostname !== 'accounts.google.com'
        || page.username !== '' || page.password !== '' || page.port !== '' || adresse.includes('#')) throw refus('requete');
      if (r.google.issue === 'retour') return { adresseRetour: r.google.adresseRetour };
      throw refus(r.google.issue);
    },
    'ElenchosNatif.partager': async (o) => {
      if (typeof o.texte !== 'string' || o.texte.length < 1 || o.texte.length > 4000) throw refus('requete');
      if (r.partage === 'partage') { partages.push(o.texte); return {}; }
      throw refus(r.partage);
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
      const premiere = l.size === 0;
      l.add(rappel);
      ecoutes.set(cle, l);
      // Comme le pont : une première écoute reçoit aussitôt, mais pas dans le même tour, ce qui avait été gardé.
      const retenus = premiere ? gardes.get(cle) : undefined;
      if (retenus !== undefined) {
        gardes.delete(cle);
        setTimeout(() => { for (const d of retenus) rappel(d); }, 0);
      }
      return { remove: async () => { l.delete(rappel); } };
    },
  };

  Object.defineProperty(globalThis, 'Capacitor', { value: pont, configurable: false, writable: false });
  Object.defineProperty(globalThis, '__fauxPont', {
    value: Object.freeze({
      appels, trousseau: () => trousseau, emettre, partages: () => [...partages],
      /** @param {Partial<typeof r>} reglages */
      regler: (reglages) => { Object.assign(r, reglages); },
    }), configurable: false, writable: false,
  });
})();
