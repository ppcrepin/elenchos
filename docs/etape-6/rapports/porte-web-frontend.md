<!-- Rapport de Front-end (la porte web, côté interface), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web, côté interface (Front-end)`. It must say:
  - what is done;
  - the detail choices, including C10;
  - what the harness simulates that must come from the real server;
  - the files changed;
  - the branch name and the last commit;
  - the number of tests passed and the exit code of the controle;
  - one or two captures of the web door at 360 px, with absolute paths;
  - a section « Limites et doutes ».

## 2. Key Technical Concepts

**The door is chosen at load time.**
- On the web, the server-rewritten `index.html` carries an import map: `{"imports":{"/jouer/natif.js":"/jouer/natif-web.js"}}`. The iPhone app has no import map and loads `natif.js`.
- Never test `globalThis.Capacitor` at runtime.
- Web-only files live in `jeu/web/` (not copied by `cap sync`).

**C1–C11 summary:**
- **C1:** `GET /jouer/` and `/jouer/connexion` serve `public/index.html`, rewritten as follows:
  - the `__ELENCHOS_SERVEUR__` mark is replaced (it appears twice: in the CSP and in `<meta name="elenchos-serveur">`);
  - the import map is placed before the first module, and its sha256 goes into `script-src`;
  - `<link rel="manifest" href="/jouer/manifest.webmanifest">` is added;
  - `<meta name="elenchos-fabrication-web" content="N">` carries the minimal build number;
  - the CSP gains `manifest-src 'self'; worker-src 'self'`.
- **C2:** `GET /jouer/<chemin>` serves `web/<chemin>` if it exists, else `public/<chemin>`.
  - Only a closed list of extensions passes; no `..`, no `?`.
  - `/jouer/sw.js` is served with the CSP `default-src 'none'; connect-src 'self'`.
  - An iPhone or iPad gets the page that sends to the app; a computer gets N2 ("se joue sur un téléphone").
- **C3:** every exchange sends the headers `Elenchos-Fabrication` and `Elenchos-Porte: web`. On this door, `mise_a_jour` is said as "recharge la page".
- **C4:** `Sec-Fetch-Site: same-origin` stands in for Origin. This is Back-end's part.
- **C5:** on the web, `voies.apple` is false, and `message` carries `cleWeb`, the VAPID public key.
- **C6:** Google connection:
  - `POST /api/connexion/debut` sent from the web records `porte='web'`;
  - the return goes to `https://<adresse>/jouer/connexion#code=…`, or to `/jouer/connexion` with no code;
  - the verifier and the purpose ("but") are kept in `sessionStorage`, 10 minutes at most, and erased on reading;
  - nothing from Google is loaded; the connection is a navigation after a tap.
- **C7:** `POST /api/abonnement/web` with `{ adresse, cles: { p256dh, auth } }`.
  - Only `https://fcm.googleapis.com` is accepted.
  - One subscription per device; it is removed at logout, by "Tout effacer", and on 404/410.
- **C8:** sending is server-side. The payload is the same text as Apple's, with the address to open under `/jouer/`. `sw.js` shows the notification, brings the tab back on tap, and POSTs `/api/recu`.
- **C9:** the VAPID keys are Back-end's.
- **C10:** with `VOIE_WEB=oui`, on Android, the invitation page leads to `/jouer/#lien=<jeton>`.
  - The token is never sent in a request, and is removed by `history.replaceState`.
  - The `android` counter stays.
- **C11:** the web is entered only by an invitation link or an open session. "Créer mon cercle" is not offered there.

**Other facts:**
- **Icon:** proposed once, at the end of the first revelation. On Android the order is accord first, then icon. The UX exception (icon at the countdown after a refusal) is NOT built.
- **Tooling:** `playwright-core` 1.63.0, Chromium 1243. Possible tools: `ServiceWorker.deliverPushMessage` (CDP), a faked `PushManager.prototype.subscribe`, `grantPermissions(['notifications'])`, `beforeinstallprompt`.
- **TypeScript:** JSDoc type-checking with `tsconfig.interface.json`, which includes only `public/**/*.js`, `pages/**/*.js` and `tests/navigateur/**/*.js`. `web/**/*.js` must be added. `moduleResolution: bundler`; `checkJs`; strict.
- **Controle (`outils/controle.ts`) checks:**
  - types for all `tsconfig*.json`;
  - secrets, including `VAPID_CLE_PRIVEE=` with a value;
  - e-mails only `@exemple.invalid`;
  - model names (coded regex);
  - no external measurement tool;
  - exact versions in `package.json`;
  - `public/index.html` must contain `__ELENCHOS_SERVEUR__` exactly twice;
  - **no hard-coded http(s) URL in `public/`** except localhost (fonts' OFL files excepted);
  - the texts control.
- **`tests/interface/textes.test.ts` asserts:**
  - the exact family list `['accueil','cercles','commun','compte','deviner','entree','pages','reglages','repondre','revelation']`; adding a `web` family needs a justified retouch of this list;
  - every word is a string, with no `%`, no double spaces, trimmed, and typography identical to the server's `phrases.ts`;
  - `'A_ECRIRE'` only in `textes/[a-z]+.js`.
- **A_ECRIRE blocks TestFlight builds**, so never use it (it would break rule 0).

## 3. Files and Code Sections (all read; NOTHING modified yet except the node_modules symlink)

- **`jeu/public/index.html`**
  - CSP meta: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src __ELENCHOS_SERVEUR__; base-uri 'none'; form-action 'none'; object-src 'none'`.
  - `<meta name="elenchos-serveur" content="__ELENCHOS_SERVEUR__">`, `style.css`, `secours.js` (defer), `<script type="module" src="app.js">`.
  - `#application`, plus `#secours` with its words.
- **`jeu/public/natif.js`** (must NOT be modified). Exports:
  - `appareil()` → `{appareil:'iphone'|'ipad'|'mac', fabrication}`;
  - `lireJeton`, `ecrireJeton`, `effacerJeton`;
  - `verificateur()` → `{verificateur, defi}`;
  - `connexionApple(nonce)`;
  - `connexionGoogle(adresse, {privee})`, which validates `^https://accounts\.google\.com/[^#\s]{0,4000}$` and returns `{issue:'code',code}|annule|echec`;
  - `autorisationApple()`;
  - `partager(texte)` → `'partage'|'annule'|'echec'` (texts of 1 to 4000 characters);
  - `accordMessages()`, `demanderAccordMessages()` → `'accorde'|'refuse'|'a_demander'`;
  - `jetonAppareil()` → hex token;
  - `surToucherMessage`, `surRetourPremierPlan`;
  - `surAdresseRecue(rappel)` (full URL).
  - Typedefs: `Appareil`, `AccordMessages`. It imports `codeDuRetourGoogle` from `./ecran.js`.
- **`jeu/public/app.js`**
  - `memoire` holds `{appareil, fabrication, etat, horloge, reseau, lien, onglet, abonnementEnvoye}` and `vue` holds `{etat, horloge, occupe, avis, message:{disponible, accord, abonne, avis}}`.
  - Functions: `actualiser()`; `connexionApple`/`connecter`; `preparerMessage()` (reads the accord; if `accorde` and not yet sent, calls `abonner(false)`); `recevoirMessage()` (`demanderAccordMessages`, then `abonner(true)`); `abonner(dire)` (`natif.jetonAppareil()`, then `POST /api/abonnement {jeton}`); `oublierLien`; `rangerJeton`; `oublierJeton`; `creerMonCercle` (`POST /api/creer`); `adresseRecue` (`jetonDuLien`).
  - `demarrer()`: on a Mac, counts `ipad`; otherwise calls `client.configurer({serveur, fabrication, jeton: await natif.lireJeton()})`, sets the listeners, and calls `actualiser()`. On error it calls `montrerSecours`.
  - Gestes: `{actualiser, rendre, appeler, choisirOnglet, connexionApple, recevoirMessage, messageErreur, oublierLien, rangerJeton, oublierJeton, creerMonCercle}`.
- **`jeu/public/client.js`**
  - `adresseServeur()` reads the meta, with the regex `^(https://[a-z0-9.-]+|http://localhost:[0-9]{2,5})$`.
  - `configurer({serveur, fabrication, jeton})`, `changerJeton`, `oublierJeton`, `fabricationMinimale()`.
  - `appeler(route, envoi)` is typed on `Routes` from `src/contrat.ts`. It sends `Elenchos-Fabrication` (and `Authorization`, `Content-Type`) with `credentials:'omit'`, `redirect:'error'`, and a 15 s timeout.
  - On `non_connecte` it erases the token.
  - It needs the `Elenchos-Porte: web` header added on the web porte.
- **`jeu/public/ecran.js`**
  - `choisirEcran(entree)`: line 1 is `if (entree.appareil === 'mac') return seul({ecran:'appareil'})`; then `mise_a_jour`, network, lien, carte, parcours.
  - Typedef `Appareil = 'iphone'|'ipad'|'mac'`.
  - `butConnexion`; `jetonDuLien(adresse)` with the regex `^(?:https://[a-z0-9.-]+|http://localhost:[0-9]{2,5})/invitation#lien=([^&#]*)$` and a JETON check of `^[A-Za-z0-9_-]{16,128}$`; `codeDuRetourGoogle` for `elenchos://connexion#code=`.
- **`jeu/public/ecrans.js`** maps each Choix to its screen module. **`jeu/public/ecrans/type.js`** has the typedefs for `Vue` (affichage, etat, horloge, occupe, avis, message) and `Gestes` (listed above).
- **`jeu/public/ecrans/socle.js`**
  - `appareil` screen: `C.appareil.titre`/`texte`. `miseAJour`: `C.miseAJour`.
  - `horsLigne`, `injoignable`, `chargement`.
  - `accueil`: `ecranDeConnexion(vue,g) ?? ecran({... bas: basDeLAccueil(vue,g)})`.
- **`jeu/public/ecrans/compte.js`** (read in full)
  - `memoire` (compte, etape, connexionOuverte, pseudo, pseudoAccepte, …).
  - `connecter(vue, g, voie)`: `pseudoDAbord`; `natif.verificateur()`; `POST /api/connexion/debut {voie, but, defi}`; for Google, `natif.connexionGoogle(d.adresse, {privee:true})`, then `POST /api/connexion/echanger {code, verificateur}`; then `apresConnexion`.
  - `apresConnexion` handles `connecte` (`rangerJeton`; for an invite in creation, `GET /api/rejoindre`, then the `rejoindre` step) and the other results: `compte_inconnu`, `connexion_echouee`, `refus_fournisseur`, `compte_organisation`, `pseudo_pris`, `cercle_complet`.
  - Exports: `ecranCompte`, `ecranRejoindre`, `meConnecter` (which calls `g.connexionApple()` if google and email are both false), `basDeLAccueil` (Créer mon cercle, creerAide, invitation line, J'ai déjà un compte), `ecranDeConnexion`, `ecranDuDefiOuvert`, `avecLaLigneDuDefi`.
  - `dessinerConnexion` shows the `A.creer` button when `memoire.compteInconnu`.
- **`jeu/public/ecrans/entree.js`**
  - `finEntree.dessiner`: `if (etape!=='suite' && bilan===null) attente; if (etape!=='suite') etape='bilan'`.
  - `finEntree.charger` loads the bilan when it is null.
  - `chargerLeBilan` sets `memoire.etape = 'bilan'` (line ~212).
  - `dessinerLeDefi`: `etape==='suite'` leads to `ecranRejoindre` (session compte) or `ecranCompte`.
  - Exports: `oublierLeDefi`, `ouvrirLeDefi`, `defiInscrit`, `lien`, `carte`, `entree`, `finEntree`.
- **`jeu/public/ecrans/repondre.js`**: `blocMessage(vue,g)` (N10) uses `R.message.explication`, `.bouton`, `.abonne`, `.refuse`, and `memoire.messageTouche`.
- **`jeu/public/ecrans/reglages.js`**
  - `toutEffacer` calls `natif.autorisationApple` for Apple accounts.
  - `partagerLeFichier`: Web Share with a JSON file, else `natif.partager` repli, else an avis. Chrome does not allow sharing `.json` files.
  - Message toggle; déconnexion uses `R.deconnexion.texte`; the effacé screen shows `E.enDernier`.
- **`jeu/public/ecrans/cercles.js`**: line 228, `small(t(I.iphoneSeulement))` on the Inviter screen.
- **`jeu/public/ecrans/revelation.js`**
  - `ecranFin(g)` (2.7f) shows `R.fin.texte`, `R.fin.sources`, and the `R.fin.jouer` button, which calls `quitter(g)`.
  - `fermer()` resets the memory.
- **Texts read:**
  - `accueil.js`;
  - `commun.js`: `miseAJour` = "Une nouvelle version t'attend" / "Pour continuer, mets à jour Elenchos depuis l'App Store. Tu ne perds rien de ce que tu as joué."; `appareil` = "Elenchos se joue sur iPhone" / …;
  - `compte.js`: `connexion.compteInconnuVoie` mentions « Créer mon cercle »; `compteOrganisation` ends "…, ou Apple."; `refusFournisseur` ends "ou choisir Apple."; `effacer.apres` = "Tu peux aussi supprimer l'application de ton iPhone.";
  - `repondre.js`: `message.explication` = "Chaque soir à 18h, un message : la révélation t'attend. Pas de relance. Ton iPhone va te demander ton accord."; `refuse` = "Pas de message, c'est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d'avis : Réglages de l'iPhone › Notifications › Elenchos.";
  - `reglages.js`: `deconnexion.texte` = "Sur cet iPhone, …"; `effacer.enDernier`; N6 mentions iPhone (N6 is Back-end/Juridique's);
  - `cercles.js`: `inviter.iphoneSeulement`;
  - `revelation.js`: `fin`;
  - `pages.js`: `PAGES.publique`, `horsIphone`, `sansApplication`, `apercu` ("Un jeu entre proches, sur iPhone : …").
- **`jeu/pages/invitation.js`**
  - An IIFE that detects iOS/iPad (including "Macintosh" with `maxTouchPoints > 1`), shows `#sur-iphone` or `#ailleurs`, and POSTs `/api/compteur {sorte}` with keepalive.
  - Today it never reads the address.
- **`jeu/src/serveur/pages.ts`** (Back-end's; do not modify)
  - It builds `/invitation` statically from the `PAGES` words, including `#sur-iphone` and `#ailleurs` (N2 from `horsIphone`).
  - `CSP_INVITATION` has `script-src 'self'; connect-src 'self'`.
- **`jeu/tests/navigateur/harnais.ts`**
  - It serves `public/` at `http://localhost:8099` through `contexte.route('**/*')`, replacing the mark in `index.html` only.
  - `/api/` and `/dev/` go to the responder (`Demande {route, corps, jeton}`), or to the real server with origin `capacitor://localhost`.
  - The context sets `serviceWorkers:'block'` and the fake bridge as an init script.
  - Exports: `TAILLES` (iphone15, iphoneSE), `ouvrirPage`, `attendreEcran`, `attendreEcranCharge`, `verifierEcran`, `enveloppe`, `erreur`, `ADRESSE`, `fermerLesNavigateurs`, `NAVIGATEUR_PAR_DEFAUT`.
- **`jeu/tests/navigateur/faux-pont.js`**: the fake Capacitor bridge.
- **Test fixtures worth reusing:**
  - `entree.test.ts`: lien, carte, three texts, bilan;
  - `compte.test.ts`: Google flow; `POST /api/connexion/debut` returns `{voie:'google', adresse:'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&scope=openid', schemaRetour:'elenchos'}`;
  - `repondre.test.ts`: `aRepondre`, `enAttendant`, N10;
  - `revelation.test.ts`: the `REVELATION` steps.
- **`pages-web.test.ts`**: uses the real server without a database for `/`, `/confidentialite` and `/invitation`. Android (Pixel 7) currently expects N2 "Elenchos se joue seulement sur iPhone ou iPad." with the `android` count; it must stay this way when the meta is absent.
- **`passe-webkit.ts`** replays `pages.test.ts` in WebKit. WebKit is NOT installed in `/opt/pw-browsers` (only chromium), so the pass likely only runs with `--chromium`.
- **`test-18h/public/sw.js`** is the model for `sw.js`:
  - install calls `skipWaiting`; activate calls `clients.claim`;
  - push reads `m.notification.title` and `m.notification.data.envoi` (UUID), calls `showNotification`, and sends `POST /api/recu {envoi}` (`credentials:'omit'`, one retry after 3 s);
  - it handles a proposed or declarative notification;
  - notificationclick closes the notification.
  - The test-18h payload: `{notification:{title, lang:'fr', data:{envoi}}}`, or the declarative form `{web_push:8030, mutable:true, notification:{…, navigate}}`.
  - The test-18h manifest is the model for `manifest.webmanifest`.
- **`jeu/src/serveur/routes/message.ts`**: `POST /api/recu` accepts only `{envoi: UUID}` and always answers 204. **`serveur.ts`**: the CORS allow-headers are `Authorization, Content-Type, Elenchos-Fabrication` (the web door is same-origin, so this does not matter).
- **`src/contrat.ts`**: `Etat.message: { disponible: boolean }`, with no `cleWeb` yet; `Voies {apple, google, email}`; the `MESSAGES_18H` list; `Routes` has no `POST /api/abonnement/web`, so calls need a cast until integration.

## 4. Errors and fixes
None so far.

## 5. Problem Solving: design decisions taken (not yet implemented)

**Files and structure**
- **`web/natif-web.js`**, self-contained, with no runtime import from `public/`. A runtime import such as `./ecran.js` would resolve to `/jouer/ecran.js`, but TypeScript would look for `web/ecran.js`.
  - It exports every `natif.js` function with compatible signatures.
  - `appareil()` returns `{appareil:'android'|'ordinateur'|'iphone'|'ipad', fabrication: <meta elenchos-fabrication-web>, …}`, cast wider in `app.js`.
  - Web-only helpers are exposed as an extras object (for example `porteWeb` or `web`), read in `app.js` through a typed cast from the module namespace. On the iPhone the object is absent, so the path is unchanged.
  - A type-conformity check file goes in `tests/navigateur/` (`typeof import('../../public/natif.js')`, excluding `appareil`).
- **`app.js`** passes the web helpers to screens as an optional `Gestes.web` (and/or an optional `Vue.porte`). Optional fields mean existing tests need no change.
- **`client.configurer`** gains `porte`; it sends `Elenchos-Porte: web`.
- **`tsconfig.interface.json`**: add `web/**/*.js`.

**natif-web.js functions**
- `lireJeton`, `ecrireJeton`, `effacerJeton` use `localStorage`; `ecrireJeton` also calls `navigator.storage.persist()`.
- `verificateur` uses WebCrypto.
- `connexionApple` and `autorisationApple` return `echec`.
- `partager` uses `navigator.share({text})`, giving `partage`, `annule` or `echec`.
- `accordMessages` maps `Notification.permission`; `demanderAccordMessages` calls `Notification.requestPermission()`.
- `jetonAppareil` rejects (it is not used on the web).
- `surToucherMessage` listens for a service-worker postMessage `{sorte:'toucher'}`.
- `surRetourPremierPlan` uses `visibilitychange` (visible) and `pageshow` (persisted).
- **`surAdresseRecue`** reads `#lien=<jeton>` once, removes it with `history.replaceState`, and calls `rappel(`${origin}/invitation#lien=${jeton}`)`. That is the shape iOS gives, so `app.js` and `jetonDuLien` stay unchanged.
- **`connexionGoogle`**:
  - it validates the address, then calls `location.assign`;
  - it resolves `annule` on a bfcache `pageshow`, and the saved state is erased in that case;
  - the helpers `garderPourGoogle({verificateur, but, pour, connexionOuverte})` (in `sessionStorage`, timestamped, 10 minutes) and `retourDeGoogle()` read `/jouer/connexion#code=…`, erase the saved state on reading, and `replaceState` to `/jouer/`.
- Other helpers:
  - `abonnement(cleWeb)`: `register('/jouer/sw.js', {scope:'/jouer/'})`, then `ready`, then `pushManager.subscribe({userVisibleOnly:true, applicationServerKey})`, returning `{adresse, cles}`;
  - `desabonner()`;
  - `messagesPossibles()`;
  - an icon helper that catches `beforeinstallprompt` early with `preventDefault`, plus `aProposer()` (not standalone, the event was captured, no localStorage flag) and `noterProposee()`;
  - `telecharger(nom, contenu)` (a blob with `<a download>`) for "Emporter mes données";
  - `versLApplication()`: `location.replace('/invitation' + hash)` for an iPhone or iPad in a browser.

**Behaviour in shared files (web branches only)**
- **`ecran.js`**: `Appareil` gains `'android'|'ordinateur'`; `'ordinateur'` leads to the `appareil` screen (web words).
- **`app.js` web branch**:
  - iPhone or iPad leads to `versLApplication`;
  - `message.disponible` requires `cleWeb` and `messagesPossibles()`;
  - `abonner` sends `POST /api/abonnement/web` (cast);
  - `recevoirMessage` shows the line "Rien ne s'est affiché ? …" if `requestPermission` is still pending after about 5 s;
  - `oublierJeton` also unsubscribes;
  - after the first `actualiser`, a Google return is handed to compte.js with `reprendreGoogle(...)`.
- **`compte.js` web branch**:
  - calls `garderPourGoogle` before navigating;
  - `reprendreGoogle` restores `connexionOuverte`, reloads `GET /api/compte` for a creation, then calls `echanger` and `apresConnexion`; with no code, or no valid saved state, it shows `K.connexion.expiree` or treats it as `annule`;
  - `meConnecter` on the web always opens "Retrouver ton compte";
  - `basDeLAccueil` on the web has no "Créer mon cercle" and no `creerAide` (C11);
  - no `creer` button after `compteInconnu`;
  - web words for `compteInconnuVoie`, `compteOrganisation` and `refusFournisseur`.
- **`entree.js`**: a small web addition, `reprendreALaSuite()` (sets `etape = 'suite'`). `finEntree.charger` must not load the bilan when `etape === 'suite'`; on the iPhone, etape is never 'suite' while the bilan is null, so its behaviour is identical.
- **`socle.js`**: web words for `appareil` and `miseAJour`, plus a "Recharger la page" button (word proposed by Front-end, to be flagged).
- **`repondre.js`**: web words for N10.
- **`reglages.js`**: web words for déconnexion and `enDernier`; the download fallback.
- **`cercles.js`**: no `iphoneSeulement` line on the web.
- **`revelation.js`**: icon proposal at 2.7f, once.
  - Words: "Pour revenir demain en un toucher, ajoute Elenchos à ton écran d'accueil." with the button "Ajouter" (secondary; "Jouer" stays the principal gesture).
  - Flag in localStorage; a per-revelation memory flag, reset in `fermer()`.

**Words**
- **New family `public/textes/web.js`** (`TEXTES.web`). This needs a retouch of the family list in `tests/interface/textes.test.ts`, to be stated and justified. Words:
  - "Ton téléphone va te demander ton accord.";
  - refusal: "…Pour changer d'avis : dans Chrome, touche l'icône à gauche de l'adresse, puis Notifications.";
  - "Rien ne s'est affiché ? Touche l'icône à gauche de l'adresse, puis Notifications.";
  - "Sur ce téléphone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. Rien n'est effacé.";
  - "Tu peux aussi retirer l'icône de ton écran d'accueil.";
  - ordinateur: "Elenchos se joue sur un téléphone." / "Ouvre ce lien sur le tien.";
  - mise à jour: "Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué.";
  - the icon words;
  - versions of the Apple / Créer mon cercle phrases with that part deleted.
  - Words not given by UX are flagged as proposed by Front-end.
- **Server page words** go as a new key in `pages.js` (for example `PAGES.voieWeb`: aperçu "Un jeu entre proches : …", page publique text, ordinateur N2). Back-end must use them when `VOIE_WEB=oui`.

**C10**
- **Choice: renvoi direct**, following UX (step 2 "Chrome, ouvert directement sur le premier texte"; "Page de refus : elle disparaît sur Android").
- `pages/invitation.js`: if `<meta name="elenchos-voie-web" content="oui">` is present (marker to be added by Back-end, simulated in tests) and the device is Android, it counts `android` (keepalive) and then calls `location.replace('/jouer/#lien=' + jeton)` when the token is valid, otherwise `/jouer/`.
- Without the meta, the behaviour is unchanged.

**web/ assets**
- `web/sw.js`: from test-18h, plus `body`, `navigate` (same-origin, under `/jouer/`, otherwise `/jouer/`), notificationclick focusing a `/jouer/` client with a postMessage or `openWindow`, and the `Elenchos-Porte: web` header on recu.
- Expected payload `{notification:{title, body, navigate, lang, data:{envoi}}}`, without `web_push`, to be told to Back-end.
- `web/manifest.webmanifest`:
  - start_url, scope and id `/jouer/`; display standalone;
  - background and theme colours `#F2EEE8` (light La Tablée background rgb(242,238,232));
  - icons 192, 512 and maskable, reduced from the iOS AppIcon in `ios/App/App/Assets.xcassets`, using whatever image tool exists (to be checked).

**Harness**
- A `porte: 'web'` option.
- Likely a real node HTTP server on localhost, so the service worker and `/api/recu` work, serving the rewritten page as in C1/C2 (with the sw.js CSP header).
- `serviceWorkers: 'allow'`; foreign origins blocked and recorded.
- Pixel 7 and a 360 px Android profile.
- Notifications granted; `PushManager.subscribe` faked through an init script, with endpoint `https://fcm.googleapis.com/fcm/send/…`.
- CDP `ServiceWorker.deliverPushMessage`.
- Google return simulated by navigating to `/jouer/connexion#code=…`.
- The responder simulates C5 (`voies.apple` false, `message.cleWeb`), C6 (`debut` and `echanger`) and C7 (`/api/abonnement/web`).

**Planned tests (new file, for example `tests/navigateur/porte-web.test.ts`)**
- A full game: link, carte, three texts, bilan, compte with Google navigation and return, the game, answer, N10 accord and subscription, push delivered to the SW (notification shown, `/api/recu` received), revelation, end with the icon proposal.
- Screen checks: 44 px, nothing overflows, every button named.
- Storage after the game: only the token (plus the icon flag) in localStorage, sessionStorage empty.
- Rule-0 tests: the iPhone path is unchanged (existing tests); `invitation.js` without the meta is unchanged; the computer gets N2; an iPhone in a browser is sent to `/invitation`; C11 (no "Créer mon cercle").
- Captures at 360 px saved to the scratchpad `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`.

## 6. Checks run so far
- `node --version` gives v22.23.5 (`package.json` asks for 22.24.0; it works).
- `/opt/pw-browsers` contains chromium-1243 and the headless shell only (no WebKit).
- Baseline `npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json` exits 0.
- Baseline `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node --test --test-concurrency=1 tests/navigateur/natif.test.ts tests/navigateur/pages-web.test.ts`, with output in the scratchpad (`front-base1.log`): code 0, 21 tests, 21 pass, 0 fail.
- The full suite, the controle and the WebKit pass have not been run yet.
- No database has been set up yet. It is probably not needed, since the planned tests use responders and the real server without a database.

## 7. All user messages
- One user-role message: the full Front-end brief summarized in section 1, with all its rules. These constraints remain binding:
  - do not touch `jeu/src/`, `jeu/tests/socle/` or `jeu/CONTRAT.md`;
  - `natif.js` is not modified;
  - the iPhone words do not change;
  - no word names Android;
  - never open `jeu/textes/a-ne-pas-ouvrir/` or `docs/essai/a-ne-pas-ouvrir*/`;
  - no real player data;
  - no model names in code or commits;
  - example names use « Hélène Dupré-Lœuvre » and `@exemple.invalid`;
  - do not use port 54329;
  - push nothing, touch no remote branch;
  - the commit format with the two trailer lines;
  - the pre-commit checks, with output to a file and the exit code read, never `| tail`.
- Earlier background messages from the coordinator, context only: the porteur's father uses Android/Chrome; the QCM answer was "Navigateur, tout de suite".

## 8. Pending Tasks
1. Implement:
   - `web/natif-web.js`, `web/sw.js`, `web/manifest.webmanifest` and the web icons (192, 512, maskable, reduced from the app icon);
   - `public/textes/web.js`, registered in `textes.js`, and the `PAGES` web keys;
   - the web branches in `app.js`, `client.js`, `ecran.js`, `ecrans/type.js` (optional fields), `ecrans/compte.js`, `ecrans/entree.js`, `ecrans/socle.js`, `ecrans/repondre.js`, `ecrans/reglages.js`, `ecrans/cercles.js` and `ecrans/revelation.js`;
   - `pages/invitation.js` (C10, direct redirect);
   - add `web/**/*.js` to `tsconfig.interface.json`.
2. Harness: the `porte: 'web'` mode (C1/C2 page rewrite and file serving, SW allowed, push fake, CDP delivery, Pixel 7 and 360 px profiles).
3. Tests:
   - the full web game (link to revelation, with the push delivered to the SW);
   - the off/no-meta proofs;
   - computer, iPhone-in-browser, C11 and Google-return/storage checks;
   - screen checks;
   - the retouch of `textes.test.ts` (family list);
   - a type-conformity check of natif-web against natif.js.
4. Run all checks:
   - both `tsc`;
   - the browser and interface tests (`npm run -s test:navigateur` and `node --test tests/interface/*.test.ts`), output to files, exit codes read;
   - the WebKit pass (`npm run -s passe-webkit`, likely failing for lack of WebKit; try `node tests/navigateur/passe-webkit.ts --chromium` and report it);
   - `npm run -s controle > /tmp/controle-front.log 2>&1; echo $?`.
5. Commit in the branch with the required author and trailers (no push).
6. Take one or two 360 px captures of the web door (absolute paths in the scratchpad).
7. Write the final report starting with `# La porte web, côté interface (Front-end)`, with every required section. It must list the simulations to be replaced at integration:
   - the C1/C2 page rewrite and `/jouer/` serving in the harness;
   - the C5 `voies`/`cleWeb`;
   - the C6 `debut`, return URL and `echanger`;
   - the C7 `/api/abonnement/web`;
   - the `elenchos-voie-web` meta on `/invitation`;
   - the `PAGES.voieWeb` words served by pages.ts;
   - the push payload format;
   - the `Routes` cast for `/api/abonnement/web` and the `cleWeb` cast.
   Deliver it via `SubagentHandback`.

## 9. Current Work
All the required reading and the exploration of the code are finished. A baseline test run passed (21/21) and the baseline `tsc` passed. No file has been created or edited yet; the only change is the node_modules symlink. The detailed design is in section 5. Before the summary I had just read `passe-webkit.ts`, `natif.test.ts`, `verifier-ecran.js` and `/opt/pw-browsers/network-process-on-tmp.sh`, and was about to start implementing.

## 10. Optional Next Step
Start implementing, following the brief: "construire la part interface de la porte web, selon le cahier (partie 2, « Front-end », et C1 à C11), avec ses tests".
1. Create `jeu/web/natif-web.js`, `jeu/web/sw.js` and `jeu/web/manifest.webmanifest`, and add `web/**/*.js` to `tsconfig.interface.json`.
2. Add `public/textes/web.js` and the web branches in `client.js`, `app.js` and `ecran.js`.
3. Extend `harnais.ts` with a `porte: 'web'` mode.
4. Write the full web-game test, then run `tsc`, the tests, and the controle.

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: /root/.claude/projects/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/subagents/agent-a0232b2511b38193b.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
