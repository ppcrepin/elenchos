<!-- Rapport de Back-end (la porte web, côté serveur), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web, côté serveur (Back-end)`. It must cover:
  - what is done, point by point, C1 to C11;
  - my detail choices;
  - the step-by-step for the keys, for the porteur (Windows PC);
  - the files changed;
  - the branch name and last commit;
  - the number of tests passed and the controle exit code;
  - a section « Limites et doutes ».

## 2. Key Technical Concepts

- **Runtime and libraries:** Node 22 runs `.ts` directly (erasableSyntaxOnly; tsconfig has strict, noUncheckedIndexedAccess, verbatimModuleSyntax, allowImportingTsExtensions). Also `node:http` without a framework, `node:test`, `pg` 8.23.0, TS 6.0.3.
- **Test runner:** `npm test` = `node --test --test-concurrency=1 "tests/**/*.test.ts"`. This includes the navigateur tests, and they passed here.
- **PostgreSQL rules:** FORCE RLS; module roles (`jeu`, `comptes`, `envoi`, `menage`, `mesures`); `module_courant()`, `joueur_courant()`, `instant_du_jeu()`; modes `roles`/`repli`.
  - Migrations are numbered without gaps (0001–0011 exist; **0012 is mine** and only adds). A migration is immutable once played.
  - `DROITS` (roles.ts) is the single source of grants, and is tested.
  - `CARTE` (carte.ts) is tested both ways. The test also checks the type per forme (`TYPE_ATTENDU: Record<Forme,string[]>`) and bans column names matching `nom|prenom|name|email|mail|courriel|ip|adresse|url|agent|navigateur|naissance|photo|telephone|appareil` (unless the forme is empreinte). Every text column of a joueur table must refuse `'traceur-7q2@exemple.invalid'`, `'https://traceur-7q2.exemple.invalid/x'`, `'203.0.113.7'` and `'Traceur 203.0.113.7'` with error 23514 or 23503. The "monde inventé" (`peupler`) must fill every table.
- **Closed-list journal (P-07):** `ROUTES_DU_CONTRAT` must equal `keyof Routes` (`ROUTES_ALIGNEES`); there are also `ROUTES`, `DETAILS` and `EVENEMENTS`. `ROUTES_PAR_MODULE` must list all `Routes`.
- **Web Push:**
  - RFC 8291/8188 aes128gcm encryption.
  - VAPID RFC 8292: ES256 JWT with `aud` = origin `https://fcm.googleapis.com`, `exp` +12h, `sub` = adressePublique; header `Authorization: vapid t=…, k=<publique>`; headers TTL, Urgency high, Content-Encoding aes128gcm; `redirect:'error'`; 15 s timeout.
  - Key format: public = base64url of the 65-byte uncompressed point (87 chars); private = base64url `d` (32 bytes, 43 chars).
  - FCM success is 201. Remove the subscription on 404/410.
  - Subscription keys: p256dh is 65 bytes starting 0x04 (87 chars b64url); auth is 16 bytes (22 chars).
- **Browser:**
  - Inline import maps are subject to CSP script-src (allowed by sha256 hash).
  - When a meta CSP and a header CSP both exist, both apply. So the meta CSP inside index.html must be rewritten too, not just the header.
  - Chrome omits `Origin` on same-origin GET, so `Sec-Fetch-Site: same-origin` is used instead; it cannot be forged by a page.
  - The service worker's default scope is its directory (`/jouer/`).
  - `frame-ancestors` is not allowed in a meta CSP.
- **controle.ts rules:**
  - It searches the files and the whole git history for secret lines matching `^(…|VAPID_CLE_PRIVEE)=\S{8,}` (multiline). Never write a line starting with `VAPID_CLE_PRIVEE=` followed by 8 or more non-space characters, in docs or code. Use `VAPID_CLE_PRIVEE=…`.
  - It also searches for PEM private keys.
  - No `console.` or `process.stdout.write` in `jeu/src/serveur/` or `jeu/src/base/` (except journal.ts).
  - Files in `jeu/src/serveur/routes/` must not match `base/connexion.ts|\benTransaction\b|pools.[a-z]+.(query|connect)(`. They must use the helpers in transaction.ts (`aLHeure`, `commeLeJoueur`, …).
  - E-mail addresses only `@exemple.invalid`. No model names. Exact versions only.
  - The `__ELENCHOS_SERVEUR__` marque appears exactly twice in public/index.html.
  - No hard-coded addresses in jeu/public (does not apply to src).

## 3. Files and Code Sections (all read only, none modified yet)

- **`docs/etape-6/android-construction.md`** (96 lines, fait foi), re-read in full.
  - **Rule 0:**
    - VOIE_WEB absent or ≠ `oui` → the server does exactly what it does today.
    - `/jouer/…` and `/api/abonnement/web` answer like an unknown route.
    - `GET /api/etat` is identical, byte for byte.
    - The invitation page on Android shows N2.
    - Tests prove this.
    - `natif.js` is not modified; the migration only adds.
    - All current tests pass, without retouch or with a stated and justified one.
  - **C1:** `GET /jouer/` and `GET /jouer/connexion` serve a rewritten `jeu/public/index.html`, with:
    - the address marque filled in;
    - an importmap `/jouer/natif.js` → `/jouer/natif-web.js`, placed before the first module, its hash in script-src;
    - `<link rel="manifest" href="/jouer/manifest.webmanifest">`;
    - a meta `elenchos-fabrication-web` carrying fabricationMinimale;
    - the CSP plus `manifest-src 'self'` and `worker-src 'self'`.
  - **C2:** `/jouer/<chemin>` serves `jeu/web/` first, then `jeu/public/`.
    - Closed list of extensions; no `..`; no directory listing; nothing after "?" (P-08).
    - `/jouer/sw.js` gets CSP `default-src 'none'; connect-src 'self'`.
    - iPhone/iPad → the page that sends to the app; computer → N2. This is client-side.
  - **C3:** the page sends `Elenchos-Fabrication` and `Elenchos-Porte: web`. The server recognizes the web porte only if VOIE_WEB=oui. "Recharge la page" are UX words.
  - **C4:** `Sec-Fetch-Site: same-origin` without Origin counts as the public address, only if VOIE_WEB=oui.
  - **C5:** on the web porte:
    - `voies.apple` is false; Google and e-mail follow the settings;
    - `message.cleWeb` is present when both VAPID keys are set;
    - without the keys, the porte works without the message.
  - **C6:**
    - debut from the web porte writes `porte='web'` in connexion_en_cours;
    - the return redirects to `https://<adresse>/jouer/connexion#code=…`, or to `/jouer/connexion` without a code;
    - sessionStorage ≤10 min is an écart from CONTRAT 1.7, to be written down;
    - nothing from Google is loaded before a touch.
  - **C7:** `POST /api/abonnement/web {adresse, cles:{p256dh,auth}}`.
    - https on `fcm.googleapis.com` only; other services refused.
    - One subscription per connected device, replacing the previous one.
    - Removed at déconnexion, at Tout effacer, and on 404/410.
    - The Apple route is unchanged.
  - **C8:**
    - The planificateur and the arrival announcement also send via web, with the envoyeur from test-18h moved into `jeu/src/`.
    - Separate queue, 15 s max per send; it never delays Apple.
    - Beware `DISTINCT ON (a.jeton)`: the Apple query stays as it is.
    - Same text as Apple, with the address to open under `/jouer/`.
    - sw.js shows the notification, focuses the tab, and posts `/api/recu`.
  - **C9:**
    - The porteur sets VAPID_CLE_PUBLIQUE and VAPID_CLE_PRIVEE at Scalingo.
    - Agents never see the private key.
    - A tool draws a new pair without network.
    - Propose and describe the simplest path for the porteur on Windows, step by step.
  - **C10:** if VOIE_WEB=oui, on Android the invitation page leads to `/jouer/#lien=<jeton>`.
    - The token is never sent, and is removed with history.replaceState.
    - The `android` counter stays.
    - UX chose a direct redirect ("Chrome, ouvert directement sur le premier texte"); Front-end applies it.
  - **C11:** on the web porte, `POST /api/creer` is refused.
  - **Part 2, Back-end writes:**
    - `jeu/src/**`, migration 0012, `jeu/tests/socle/**`;
    - CONTRAT.md part "La porte web";
    - DECISIONS-TECHNIQUES 1.3, 1.8, 1.13 and a part "La porte web";
    - the key tool and the porteur's step-by-step;
    - the two "Qui, durée, droits" lines and the registre (verbatim from android-juridique "Ce qui bloque" point 1) "si ce texte est servi par le serveur", then update `docs/etape-6/sortie/juridique.md` 2.1 so controle "0 écart" holds.
  - **Part 3, proofs:**
    - a test with the setting off (`/jouer/`, `/jouer/sw.js`, `/api/abonnement/web`, `GET /api/etat`);
    - one test per point C1–C11 with the setting on;
    - full suite, both tsc, controle.
- **`docs/etape-6/rapports/android-juridique.md`, "Ce qui bloque":**
  1. Two lines without the word Android: "le jeton gardé dans le navigateur" and the message passing « dans un navigateur, par le service de ce navigateur (Google pour Chrome), chiffré ». "Ton iPhone" → "ton téléphone" in two places. The consent card does not change.
  2. Registre: Google, for the acheminement (option A).
  3. Nothing from Google loaded before the touch.
  - Also: P-12, Google comes back; P-06 is back in force for the web.
- **`docs/etape-6/donnees.md` l.173 (P-12 registre paragraph).** It says Google/Mozilla/Microsoft services are out of the list since D-054. It needs updating: Google (fcm.googleapis.com) comes back for the acheminement in Chrome, under the D-043 point 3 exception. Also P-06 (~l.145).
- **`jeu/src/serveur/serveur.ts`** (397 lines), read in full.
  - Constants and types: `ORIGINE_APPLICATION`, `ENTETES_PERMIS=['authorization','content-type','elenchos-fabrication']`, `LIMITES`, `DependancesServeur` (config Pick `'enLigne'|'protege'|'adressePublique'|'secretSession'|'fabricationMinimale'|'association'`, pools.comptes, horloge, vitesse, journal, table, recu, retourGoogle?, pages?, derriereLeRouteur?), `Suivi`.
  - `api()`:
    - `origineAcceptee = origineApp || origine === config.adressePublique`;
    - `route = routesDuContrat.has(cle) ? cle : '(autre)'`;
    - OPTIONS preflight only for the app;
    - `POST /api/recu` → 204;
    - origin check, then query → requete_invalide;
    - fabrication check (except GET /api/etat);
    - `/dev/` if protege → introuvable;
    - `servie` lookup: unknown → introuvable, with detail 'pas encore construit' if the route is known;
    - session/limiter;
    - body via `lireJson`;
    - `ctx: Contexte = { maintenant, session, lecture: estUneLecture(route) }`.
  - `routeur()`:
    - strips the query;
    - `/api/` or `/dev/` → api;
    - `GET` association;
    - `POST /connexion/google/retour`: default `adresse = 'elenchos://connexion'`, reads the body, `d.retourGoogle(new URLSearchParams(corps), maintenant)`, catch → journal erreur; then 303 `Location: adresse` + HTML meta refresh;
    - pages via `d.pages?.servir(methode, chemin)`: sets the CSP from page.csp, and handles HEAD;
    - else 404 with empty body.
  - `entetesCommuns`: no-store, nosniff, no-referrer, CSP `default-src 'none'; frame-ancestors 'none'; base-uri 'none'`, X-Robots-Tag, Vary Origin, HSTS if enLigne, ACAO if app.
  - The top-level handler redirects http→https when enLigne.
- **`jeu/src/serveur/config.ts`** (353 lines), read in full.
  - Uses `val(nom)` (trimmed, empty → null) and `signaler(nom)` → manquants.
  - Precedent for VOIE_EMAIL: a value other than 'allumee' is signaled.
  - `Config` fields listed. A header comment says "Retirés : … la clé VAPID (propres au test de 18h)".
  - `lireClePriveeApple`. Return object at the end.
  - No test constructs a `Config` by hand (grep confirmed).
- **`jeu/src/serveur/connexion.ts`** (602 lines).
  - Constants: `DUREE_CONNEXION_MS` (10 min), `RETOUR_SANS_CODE='elenchos://connexion'`.
  - `voiesOffertes(d)` → `{apple: config.apple!==null && verificateur!==null, google, email}`.
  - `creerConnexion` returns `{debut, apple, echanger, email, code, retourGoogle, voies}`.
  - `debut.traiter`, google branch:
    - `etat = jetonAuHasard()`;
    - `INSERT INTO connexion_en_cours (id, voie, but, nonce, etat_google, verificateur_google, defi, joueur_id, expire_le) VALUES ($1,'google',…)`;
    - returns `{voie:'google', adresse: await google.adresse({etat, nonce, verificateur}), schemaRetour:'elenchos'}`.
  - The apple branch checks `d.config.apple && d.verificateur`.
  - `retourGoogle(parametres, maintenant)` (l.437):
    - state regex `^[A-Za-z0-9_-]{16,128}$`;
    - `DELETE FROM connexion_en_cours WHERE etat_google=$1 AND voie='google' RETURNING …`;
    - unknown → journal 'connexion expiree' + RETOUR_SANS_CODE;
    - otherwise inserts code_retour and returns `elenchos://connexion#code=${code}`.
  - Entry and arrival hooks: `void entree.apres()` (fire-and-forget).
- **`jeu/src/serveur/routes/compte.ts`:**
  - `connexion.voies()` is used in `GET /api/compte` (l.253) → `EcranCompte.voies`. It must also pass the porte.
  - `crochets.entrer` returns `{apres: async () => arrivee.envoyer(annonce, …)}`.
  - Line 354: `void arrivee.envoyer(…)`.
- **`jeu/src/serveur/routes/etat.ts`:** `communs = { voies: voiesOffertes(d), message: { disponible: d.config.apns !== null } }`.
- **`jeu/src/serveur/routes/message.ts`** (read in full).
  - `POST /api/abonnement`: `JETON_APPAREIL`, `commeLeJoueur` insert with ON CONFLICT (session_id) DO UPDATE.
  - `recu(corps, maintenant)`:
    - validates the UUID and that there is exactly one key;
    - `aLHeure(d.pools.envoi, {maintenant, session:null, lecture:false}, …)`;
    - `UPDATE envoi e SET recu_a=$2 FROM abonnement a WHERE e.id=$1 AND e.recu_a IS NULL AND a.id=e.abonnement_id RETURNING e.sorte, e.jour::text AS jour, a.joueur_id`;
    - if sorte 'soir': `set_config('elenchos.joueur', …)` and `ajouter_compteur('message_recu', jour)`.
- **`jeu/src/serveur/routes/cercles.ts`:**
  - `messageApnsArrivee(texte, envoi)` at l.223.
  - `envoyer(annonce, maintenant)` (l.596–621):
    - `if (!envoyeur) return;`
    - `aLHeure(d.pools.envoi, ctx, …)` with `SELECT DISTINCT ON (a.jeton) a.id, a.jeton FROM abonnement a WHERE a.joueur_id=$1 AND NOT EXISTS message_coupe ORDER BY a.jeton, a.id`;
    - for each: insert envoi 'arrivee', send, update reponse_code, delete if retirer, journal `{evenement:'envoi', statut, detail?:'abonnement retire', erreur?}`;
    - catch → journal 'envoi interrompu'.
- **`jeu/src/serveur/routes/entree.ts` l.415** `'POST /api/creer'`: `if (ctx.session?.etat === 'compte') return {erreur:'etape_incorrecte'}` … Add the web porte refusal at the top.
- **`jeu/src/serveur/routes/commun.ts`:** `DependancesRoutes = DependancesConnexion & { pools:{jeu, comptes, envoi, menage?}, config: … Pick<Config,'apns'|'protege'|'local'|'cleReponses'|'adressePublique'|'responsable'|'revocation'|'prenom'|'contact'>, journal, envoyeur?: EnvoyeurApns|null, horlogeReglable? }`.
- **`jeu/src/serveur/routeur.ts`:** `Contexte = { readonly maintenant; readonly session: SessionLue|null; readonly lecture: boolean }`. Plan: add an optional `readonly porte?: 'web'`. Also `RouteServie`, `TableDesRoutes`, `PasEncoreConstruit`.
- **`jeu/src/serveur/routes/index.ts`:** `ROUTES_PAR_MODULE` includes `'POST /api/abonnement': 'message'`. Add `'POST /api/abonnement/web': 'message'`. Also `LECTURES_PAR_POST`, `estUneLecture`.
- **`jeu/src/serveur/routes.ts`:** `assembler`, and `creerRoutes(d)` → `{table, recu: message.recu, retourGoogle: compte.retourGoogle}`.
- **`jeu/src/serveur/planificateur.ts`** (337 lines), read in full.
  - `abonnementsSansEnvoi(jour)` uses DISTINCT ON (a.jeton).
  - `envoyerA` takes the lock: `INSERT INTO envoi … ON CONFLICT (abonnement_id, jour) WHERE sorte='soir' DO NOTHING RETURNING id`; then ceQuiAttend; then `envoyeur.envoyer(ab.jeton, messageDu18h(texteDuMessage18h(attente), id))`; then `enTransaction(d.pools.envoi, {joueur, instant}, …)` updates reponse_code, `ajouter_compteur('message_envoye')` if 200, deletes if retirer; journal 'envoi'.
  - `envoyerLeSoir`: 8 workers, then `envoyeur.fermer()`, then journal 'soir fini'.
  - `aucunTexteCeSoir`, with `soirSansTexte` dedupe.
  - `tic()`: `if (soir!==null && d.envoyeur && !envoiEnCours) { … await envoyerLeSoir … }`, then ménage/joursAServir/demonstration.
  - `demarrer()` writes journal `{evenement:'planificateur', detail:'horloge en marche', nombre: d.envoyeur?1:0}`.
  - `arreter()`.
  - Type `Planificateur = {tic, demarrer, arreter}`. `DependancesPlanificateur` has `pools:{envoi, menage}`, `envoyeur: EnvoyeurApns|null`, horloge, journal, ceQuiAttend?, titresEnAttente?, demonstration?, texteCeSoir?, joursAServir?, seuilJours?, minuteur?, vitesse?.
  - `messageDu18h(texte, envoi): MessageApns` at l.88.
- **`jeu/src/serveur/apns.ts`:** `ResultatApns = {statut, raison, retirer}`, `EnvoyeurApns {envoyer(jeton, MessageApns); fermer()}`, DELAI 15 000, DUREE_DE_VIE_S 1800.
- **`jeu/src/serveur/crypto.ts`:** `b64url`, `deB64url` (rejects non-b64url characters), `jwtES256(entete, contenu, cle)`, `jetonAuHasard`, … It does NOT have `clePriveeP256`/`completer32`.
  - From test-18h/src/crypto.ts: `completer32(d)` left-pads to 32 bytes; `clePriveeP256(priveeB64, publiqueB64)` builds a JWK `{kty:'EC', crv:'P-256', d, x: pub[1..33], y: pub[33..65]}`; `clePubliqueP256`.
- **test-18h modules to port, read in full:**
  - `test-18h/src/push/chiffrement.ts`: `chiffrerMessage(contenu, {p256dh, auth}, test?: {clePriveeServeur?, sel?})`, `TAILLE_MAX_CONTENU = 3993`, one record of 4096 with delimiter 0x02.
  - `envoyeur.ts`: `creerEnvoyeur(vapid {publique, privee, contact}, horloge, fetchImpl)`, JWT cache 6h, exp +12h, `sub` contact; returns `{code, motif}`; `verifierCleVapid`.
  - `services.ts` (https, no userinfo, port 443).
  - Tests: `test-18h/tests/sans-base/chiffrement.test.ts` (RFC 8291 appendix A vector):
    - p256dh `BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4`
    - auth `BTBZMqHH6r4Tts7J_aSIgg`
    - server private key `yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw`
    - salt `DGv6ra1nlYgDCS1FRnbzlw`
    - plaintext 'When I grow up, I want to be a watermelon'
    - expected output `DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN`
  - Helpers in `test-18h/tests/aides/outils.ts`: `paireVapid()` (createECDH generateKeys); `fauxTelephone(hote)` (ecdh + auth + endpoint); `dechiffrer(corps, tel)` (full RFC 8291 decrypt); `fauxService(reponse)` (fake fetch recording url, entetes, corps).
  - `test-18h/public/sw.js` payload expected: `{ notification: { title, lang:'fr', data: { envoi } } }`. It posts `/api/recu {envoi}` with UUID check.
- **`jeu/src/contrat.ts`:**
  - `MessageApns` at l.979.
  - `MESSAGES_18H`.
  - `DebutConnexion` google: `schemaRetour: 'elenchos'` (keep).
  - `Etat.message: {disponible: boolean}`. Plan: add an optional `cleWeb`.
  - `Routes` catalogue (add `'POST /api/abonnement/web'`).
  - app.js uses `vue.etat.message.disponible`; nothing in public uses schemaRetour.
- **`jeu/src/serveur/journal.ts`** (read in full):
  - `EVENEMENTS`, `ROUTES_DU_CONTRAT` (55 entries incl. 'POST /api/abonnement'), `ROUTES_ALIGNEES`.
  - `ROUTES = [...ROUTES_DU_CONTRAT, 'POST /api/recu', 'GET /', 'GET /confidentialite', 'GET /invitation', 'GET /.well-known/apple-app-site-association', 'POST /connexion/google/retour', 'GET (fichier)', '(autre)']`.
  - `DETAILS` list.
  - `assainir`, `TYPE_ERREUR = /^[A-Za-z0-9_:.-]{1,60}$/`.
- **`jeu/src/serveur/pages.ts`:**
  - `DOSSIER_PUBLIC`, `CSP_PAGE`, `CSP_INVITATION`, `CSP_FICHIER`.
  - `document(o: {titre, corps, script?, apercu?, appStore?})` builds the head; the apple-itunes-app meta goes after the apercu metas.
  - `pageInvitation(m, appStore)` with `#sur-iphone` and `#ailleurs`.
  - `PageServie {route, statut, type, csp, corps}`, `Pages.servir(methode, chemin)` (GET/HEAD from a Map).
  - `creerPages({config, lienAppStore, mots?})`.
- **`jeu/src/serveur/preparation.ts`** (the precedent `/preparer` page): `DOSSIER_PAGES`, `CSP_PREPARATION` (`connect-src 'none'`, `img-src 'none'`, `form-action 'none'`…), the page is in "vous". `jeu/pages/preparer.html` and `.js` give the word/style precedent ("dans votre navigateur : elle n'envoie rien…", steps: password manager, Scalingo Environment, Restart, reload page / Logs "pret").
- **`jeu/src/base/menage.ts`:**
  - `BilanMenage` type: provisoires, liens, scores, connexions, codesRetour, codesEmail, sessions, revelationsVues, reprises, repondreOuvert, comptesSemaine, comptesTexte, envois, verrous, defis.
  - `ECHEANCES` includes `['envois', "DELETE FROM envoi WHERE envoye_a <= instant_du_jeu() - interval '7 days'"]`.
  - menage.test.ts deepEquals the bilan (15 keys) and expects journal `nombre: 15`. **Do not add a new key.** Fold envoi_web into 'envois' with a CTE whose rowCount is the total.
- **`jeu/src/base/effacement.ts`:** `COLONNES_JOUEUR` is derived from CARTE (joueur_id columns), so it picks up abonnement_web automatically. `toutEffacer`, `effacerJoueurs`, `restesDuJoueur`.
- **`jeu/src/base/roles.ts`:**
  - `DROITS`: jeu `abonnement: ['SELECT','INSERT','UPDATE(jeton)','DELETE']`; comptes `connexion_en_cours: ['SELECT','INSERT','DELETE']`; envoi `abonnement: ['SELECT','DELETE'], message_coupe: ['SELECT'], envoi: ['SELECT','INSERT','UPDATE(reponse_code, recu_a)']`; menage `Object.fromEntries([...list incl 'abonnement','envoi'].map(t=>[t,['SELECT','DELETE']]))`.
  - `appliquerDroits` revokes everything, then grants.
- **`jeu/src/base/carte.ts`:**
  - `Forme` union.
  - Entries: `connexion_en_cours` (usage 4, colonnes id, voie, but, nonce, etat_google, verificateur_google, defi, joueur_id, expire_le); `abonnement` (usage 1, duree 'Jusqu'au retrait, à la déconnexion de l'appareil, à l'effacement, ou au refus d'Apple', jeton: 'jeton_appareil'); `envoi`.
  - `TABLES_SANS_JOUEUR`.
- **Migrations:**
  - `0001-tables.sql`:
    - `session (id, empreinte, joueur_id, expire_le, UNIQUE (id, joueur_id))`.
    - `connexion_en_cours`: CHECK voie in apple/google; etat_google `^[A-Za-z0-9_-]{16,128}$`; CHECK ((voie='google') = (etat_google IS NOT NULL AND verificateur_google IS NOT NULL)).
    - `abonnement (id uuid PK, joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE, session_id uuid NOT NULL UNIQUE, jeton text NOT NULL CHECK (jeton ~ '^[0-9a-f]{64,200}$'), FOREIGN KEY (session_id, joueur_id) REFERENCES session (id, joueur_id) ON DELETE CASCADE)`, plus index abonnement_joueur.
    - `envoi (id uuid PK, abonnement_id uuid NOT NULL REFERENCES abonnement (id) ON DELETE CASCADE, sorte text NOT NULL CHECK (sorte IN ('soir','arrivee')), jour date NOT NULL, envoye_a timestamptz NOT NULL, reponse_code smallint CHECK (reponse_code BETWEEN 100 AND 599), recu_a timestamptz)`, plus `CREATE UNIQUE INDEX envoi_un_par_soir ON envoi (abonnement_id, jour) WHERE sorte='soir'`.
  - `0002`: loops for ENABLE/FORCE RLS + REVOKE ALL FROM PUBLIC; menage policies `t||'_menage' FOR ALL USING (module_courant()='menage') WITH CHECK (…)`; comptes policies `t||'_comptes'` for connexion_en_cours etc.; own-row jeu policy loop `FOR ALL USING (module_courant()='jeu' AND joueur_id = joueur_courant()) WITH CHECK (…)`; `abonnement_envoi_lecture` (SELECT), `abonnement_envoi_retrait` (DELETE), `envoi_envoi FOR ALL`, `message_coupe_envoi SELECT` for module 'envoi'.
  - `0011` shows the header-comment style.
- **Tests:**
  - **`tests/socle/aides.ts`:** `baseDeTest(mode)` (schema per file, owner `elenchos_test_proprietaire`); `commeJoueur`; `nouveauJoueur` (creates joueur, consentement, identite, session, abonnement with jeton = sha256 hex of 'jeton-'+pseudo); `peupler(base)` (Marie, Paul, Hugo, Léa, Inès; cercles a/b/c; envois per joueur in envoi; connexion_en_cours google row for Hugo; code_retour; message_coupe for Inès; returns `{marie, …, envois, connexion, invitations}`); `toutCeQuIlVoit`, `toutLeContenu`.
  - **`tests/socle/aides-serveur.ts`:** `ADRESSE_PUBLIQUE='https://elenchos.exemple.invalid'`; `envDeTest(complements)`; `serveurDeTest(base, depart, complements, externes {fetch?})` creates config, horloge, routes, `creerServeur({config, pools, horloge, vitesse:1, journal, table, recu, retourGoogle})` (no pages); `demande(methode, chemin, {origine?(default app; null=none), jeton?, fabrication?, corps?, brut?, type?, entetes?})` → `{statut, entetes, json, texte}`; `verificateurEtDefi()`.
  - **`tests/socle/carte.test.ts`:** `TYPE_ATTENDU` needs a new key if I add a forme. That is a justified retouch, e.g. `jeton_web: ['text']`.
  - **`tests/socle/cloisonnement.test.ts`:**
    - TABLES from CARTE.
    - Marie must not see `secretsDeB`.
    - "sans déclaration" → [] or refus for every joueur table.
    - jeu module must get 'refus' for 'envoi' etc. in roles mode.
    - envoi module sees 5 abonnements.
  - **`tests/socle/serveur-sans-base.test.ts` l.227:** `assert.equal(ROUTES.filter(r => r.startsWith('GET /api/')||r.startsWith('POST /api/')).length, 55)`. Must become 56, as a justified retouch.
  - **`tests/socle/routes-sans-base.test.ts`:** ROUTES_PAR_MODULE keys == contract routes.
  - **`tests/interface/textes.test.ts`:** compares `sortie/juridique.md` 2.1 to reglages.js ("0 écart").
- **`jeu/public/index.html`** (must not be edited; it is rewritten at serve time):
  - It has one meta CSP: `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src __ELENCHOS_SERVEUR__; base-uri 'none'; form-action 'none'; object-src 'none'">`.
  - It also has `<meta name="elenchos-serveur" content="__ELENCHOS_SERVEUR__">`, `<link rel="stylesheet" href="style.css">`, `<script src="secours.js" defer></script>`, `<script type="module" src="app.js"></script>`, and the secours text "Ferme Elenchos, puis rouvre-le…".
  - `jeu/public` = 604K: 32 js, 1 css, 1 html, 1 json (polices/polices.json), 3 txt, 6 woff2.
  - `jeu/web/` does NOT exist in my worktree (Front-end creates it).

## 4. Errors and fixes

- The first `pg_ctl` start printed "another server might be running" but started fine.
- **Baseline full test suite, run before any change:** 875 tests, 875 pass, 0 fail, code=0, about 2m46s. Log: `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/backend-base-test.log`. Date at the run: Tue Dec 22 19:38 UTC 2026 (20:38 Paris), outside 15–19h, so IGNORER_HORAIRES was not needed.
- No tsc or controle run yet. No code errors yet.

## 5. Problem Solving (design decided, to implement)

- **Migration `jeu/src/base/migrations/0012-porte-web.sql`** (only adds; header comment in the style of 0011):
  - `ALTER TABLE connexion_en_cours ADD COLUMN porte text CHECK (porte IN ('web'));` (nullable; carte forme 'liste').
  - `CREATE TABLE abonnement_web` with:
    - `id uuid PRIMARY KEY`;
    - `joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE`;
    - `session_id uuid NOT NULL UNIQUE`;
    - `jeton_web text NOT NULL CHECK (jeton_web ~ '^/[A-Za-z0-9_:/-]{16,1000}$')` (the path of the FCM endpoint; no '.' so the traceurs are refused; host fixed to fcm.googleapis.com);
    - `cle_p256dh text NOT NULL CHECK (cle_p256dh ~ '^B[A-Za-z0-9_-]{86}$')`;
    - `cle_auth text NOT NULL CHECK (cle_auth ~ '^[A-Za-z0-9_-]{22}$')`;
    - `FOREIGN KEY (session_id, joueur_id) REFERENCES session (id, joueur_id) ON DELETE CASCADE`;
    - plus an index on joueur_id.
  - `CREATE TABLE envoi_web`:
    - id, `abonnement_web_id` FK ON DELETE CASCADE, sorte CHECK soir/arrivee, jour, envoye_a, reponse_code CHECK 100–599, recu_a;
    - `CREATE UNIQUE INDEX envoi_web_un_par_soir ON envoi_web (abonnement_web_id, jour) WHERE sorte='soir'`.
  - ENABLE + FORCE RLS and REVOKE ALL FROM PUBLIC on both tables.
  - Policies:
    - menage (ALL) on both;
    - jeu own-row (ALL with joueur_id = joueur_courant()) on abonnement_web;
    - envoi: SELECT + DELETE on abonnement_web, ALL on envoi_web.
  - Column names avoid the banned words.
  - DROITS:
    - jeu `abonnement_web: ['SELECT','INSERT','UPDATE(jeton_web, cle_p256dh, cle_auth)','DELETE']`;
    - envoi `abonnement_web: ['SELECT','DELETE'], envoi_web: ['SELECT','INSERT','UPDATE(reponse_code, recu_a)']`;
    - menage SELECT/DELETE on both.
    - comptes already has INSERT on connexion_en_cours (column-level grants not needed for INSERT all).
  - CARTE: new forme `'jeton_web'` (and the carte.test TYPE_ATTENDU retouch); entries for abonnement_web (usage 1) and envoi_web (usage 1 and 3, 7 days); connexion_en_cours.porte = 'liste'.
  - Ménage: the 'envois' SQL becomes a CTE deleting from both envoi and envoi_web (rowCount = total).
  - `peupler`: add a web subscription (e.g. for Léa, plus an envoi_web row) and return it; optionally add Léa's jeton_web to secretsDeB.
  - Update LISEZMOI's migration list.
- **Config:**
  - `voieWeb: boolean` (`val('VOIE_WEB') === 'oui'`). Do not signal other values (rule 0: identical logs). Instead principal logs `{evenement:'demarrage', detail:'porte web', nombre: vapid?1:0}` only when on.
  - `vapid: {publique, clePrivee: KeyObject} | null`, read only when voieWeb. Signal missing names, or both names when unreadable or mismatched.
  - `lireClesVapid` strips '=', decodes, checks 65 bytes 0x04 and 32 bytes (completer32), builds the JWK and checks the ECDH-derived public key equals.
  - Update the header comment.
- **New `src/serveur/message-web.ts`** (ported from test-18h, documented with "Origine"):
  - `HOTE_WEB='fcm.googleapis.com'`;
  - `cheminWeb(adresse)` → path or null: https, exact host, no userinfo/port/query/fragment, path matches the DB regex;
  - key normalization;
  - `chiffrerMessage` (RFC 8291);
  - `lireClesVapid`;
  - `creerEnvoyeurWeb({vapid, contact: adressePublique, horloge, fetch})` → `envoyer({chemin, p256dh, auth}, MessageWeb)` → `{statut, raison: 'reseau'|'delai'|null, retirer: statut 404|410}`; TTL 1800, Urgency high, 15 s timeout, redirect 'error'.
  - Also add `clePriveeP256`/`completer32` to crypto or keep them local.
  - `MessageWeb` type in contrat.ts: `{ notification: { title:'Elenchos', body, lang:'fr', navigate: '<adressePublique>/jouer/', data:{ envoi } } }`. This is compatible with test-18h sw.js, with no `web_push` key. Document it in CONTRAT so Front-end's sw.js reads title/body/data.envoi/navigate.
- **Serveur:**
  - When on, ctx gets `porte:'web'` if the header `elenchos-porte: web` is present and the origin is not the app.
  - C4: `origineAcceptee ||= config.voieWeb && origine === undefined && req.headers['sec-fetch-site'] === 'same-origin'`.
  - When off, web-only routes (`POST /api/abonnement/web`) are treated as '(autre)' / unknown (same response and journal as an unknown route).
  - `/jouer/` is served only when on. When off, a 404 with empty body as today.
  - New ROUTES entries: e.g. 'GET /jouer/', 'GET /jouer/connexion', 'POST /api/abonnement/web', 'GET /preparer-message'. Files use 'GET (fichier)'.
  - New DETAILS: 'porte web', 'creneau web', 'abonnement web retire', 'soir web fini', 'porte web impossible'.
- **New module `src/serveur/porte-web.ts`:** `creerPorteWeb({config, dossierWeb?, dossierPublic?})`.
  - Preloads at startup every file of web/ then public/ with allowed extensions (js, css, woff2, png, svg, webmanifest, txt; not html or json).
  - Rewrites index.html:
    - replace the marque with adressePublique;
    - replace the whole meta CSP content with: `default-src 'none'; script-src 'self' 'sha256-<hash>'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src <adresse>; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'`;
    - insert, before the first `<script`: `<link rel="manifest" href="/jouer/manifest.webmanifest">`, `<meta name="elenchos-fabrication-web" content="<fabricationMinimale>">`, and `<script type="importmap">{"imports":{"/jouer/natif.js":"/jouer/natif-web.js"}}</script>`;
    - the header CSP is the same plus `frame-ancestors 'none'`;
    - verify exactly one meta CSP and two marques, otherwise throw.
  - principal catches a throw and logs 'porte web impossible'.
  - Serving rules:
    - GET/HEAD only;
    - segments `^[A-Za-z0-9_-][A-Za-z0-9._-]*$`, no `..`;
    - any "?" → 404;
    - `/jouer` → 308 to `/jouer/`;
    - directory → 404;
    - sw.js gets CSP `default-src 'none'; connect-src 'self'`;
    - manifest gets type `application/manifest+json`;
    - no-store;
    - the User-Agent is never read.
- **C5:** `voiesOffertes(d, porte?)` → apple false on the web porte (also for `GET /api/compte`). `etat` message on the web porte: `{disponible: vapid!==null, ...(vapid ? {cleWeb: vapid.publique} : {})}`. The app porte output is unchanged.
- **C6:**
  - debut google on the web porte: `etat = 'web-' + jetonAuHasard()`, insert with `porte='web'`; apple voie on the web porte → 'indisponible'; schemaRetour stays 'elenchos'.
  - retourGoogle: if `config.voieWeb && etat startsWith 'web-'`, use the web path:
    - the DELETE also requires `porte='web'`;
    - return `${adressePublique}/jouer/connexion#code=…` or `${adressePublique}/jouer/connexion`;
    - internal try/catch logs `{evenement:'erreur', route:'POST /connexion/google/retour', erreur}` and returns the web page address.
  - Otherwise the existing code, with `AND porte IS NULL`.
- **C7:** `POST /api/abonnement/web` in module message.
  - `lire`: exact fields `adresse`, `cles{p256dh, auth}`.
  - `traiter`: non_connecte without a session; 'indisponible' if not the web porte or no vapid; abonnement_invalide on a bad address or keys.
  - `commeLeJoueur` insert ON CONFLICT (session_id) DO UPDATE.
  - Removed by the session/joueur cascade (déconnexion, Tout effacer) and by 404/410.
- **C8:**
  - Planificateur web queue: `DependancesPlanificateur.envoyeurWeb?`, detached queue with its own flag `envoiWebEnCours`, started before awaiting Apple, 8 (or 4) workers.
  - `abonnementsWebSansEnvoi` uses DISTINCT ON (a.jeton_web) and the message_coupe exclusion. The lock is in envoi_web. `message_envoye` is counted on 2xx. Delete the subscription if retirer. Journal details for web.
  - Expose `attendreLeWeb(): Promise<void>` on Planificateur for tests.
  - Arrival in cercles.ts: Apple part unchanged plus a parallel web part via `d.envoyeurWeb` (DependancesRoutes gets `envoyeurWeb?`).
  - `recu`: if no row in envoi and voieWeb, try envoi_web joined with abonnement_web; same counters.
  - principal builds `envoyeurWeb` only if `config.voieWeb && config.vapid && config.enLigne`.
- **C9:**
  - Node tool `jeu/outils/cles-message-web.ts` (no network) prints the two lines.
  - Recommended porteur path: page `GET /preparer-message`, served by the main server only when VOIE_WEB=oui and both VAPID keys are absent.
    - Inline script and style with sha256 hashes in the CSP, `connect-src 'none'`.
    - It generates the pair in the browser via WebCrypto (`generateKey ECDSA P-256`, export jwk.d and raw public), as a `SCRIPT_TIRAGE` string constant testable in Node via `new Function`.
    - Text in "vous", modeled on preparer.html.
  - Pas-à-pas: Environment `VOIE_WEB=oui` → Restart → open `https://<adresse>/preparer-message` → Créer → copy to the password manager → Environment add the two lines → Restart → reload (page gone) → Logs line "porte web" with nombre 1.
- **C10:** pageInvitation gets an option; when porte web is on, add `<meta name="elenchos-porte-web" content="/jouer/">` in the head. When off, the bytes are identical. Front-end's invitation.js must read this meta (flag in the report).
- **C11:** in entree.ts `POST /api/creer`: `if (ctx.porte === 'web') return { erreur: 'etape_incorrecte' }`.
- **Juridique lines:** "Qui, durée, droits" lives in `jeu/public/textes/reglages.js` (forbidden to me) and is tested against `sortie/juridique.md` 2.1. So do NOT write them. Give the proposed lines in the report and flag the conflict between the brief and the notebook. Update the registre in `docs/etape-6/donnees.md` P-12 (l.173: Google for acheminement in Chrome, fcm.googleapis.com only) and P-06.
- **Docs to write:**
  - `jeu/CONTRAT.md`: a new part "La porte web" (C1–C11, payload format, sessionStorage écart to 1.7, meta names, porte header, cleWeb, abonnement/web errors).
  - `jeu/DECISIONS-TECHNIQUES.md`: 1.3, 1.8, 1.13, 1.17 settings (VOIE_WEB, VAPID_CLE_PUBLIQUE, VAPID_CLE_PRIVEE) and a part "La porte web".
  - `jeu/src/base/LISEZMOI.md`: add 0012.
  - The porteur pas-à-pas for the keys, e.g. a section in a doc under docs/etape-6 (location to choose; possibly `docs/etape-6/porte-web-cles-pas-a-pas.md`).
- **Tests to write** (new files in `jeu/tests/socle/`, e.g. `porte-web.test.ts`, `porte-web-sans-base.test.ts`, `message-web-sans-base.test.ts`):
  - rule 0 with VOIE_WEB absent and `=non`: `/jouer/`, `/jouer/sw.js`, `/api/abonnement/web`, `GET /api/etat` and invitation bytes identical to the setting off;
  - C1–C11 each, using a fake web dir (tmp dir with a fake sw.js, natif-web.js and manifest);
  - the RFC 8291 vector;
  - a fake FCM service;
  - a hanging web sender does not delay Apple;
  - ménage of envoi_web;
  - recu web;
  - the VAPID page generation function.
  - Extend `serveurDeTest` with an optional porte web / pages / dossier (backwards compatible).
- **Justified retouches:** serveur-sans-base count 55→56; carte.test TYPE_ATTENDU + jeton_web.

## 6. All user messages

- The only user-role message is the orchestrator's brief (summarized in section 1; it is not the porteur speaking). It was preceded by system-reminder background from the coordinator session (the porteur's messages about testability, "allez-y", his father on Android, "mon père est effectivement Chrome", and the QCM answer "Navigateur, tout de suite"). These are context only, not instructions to me.
- A later user-role turn was the continuation summary (context), and now the summary request.

## 7. Pending Tasks

- Implement everything in section 5: migration 0012 + roles + carte + ménage; config; message-web module; serveur; porte-web module; connexion; etat; compte voies; message route + recu; planificateur web queue; cercles arrival; entree C11; pages invitation meta; principal wiring; journal lists; contrat types; preparer-message page; outil.
- Write the tests (see section 5) and the justified retouches.
- Docs: CONTRAT, DECISIONS-TECHNIQUES, LISEZMOI, donnees.md registre, porteur pas-à-pas.
- Before each commit: both tsc, `npm test` to a file with the exit code read (BASE_DE_TEST_URL exported; IGNORER_HORAIRES=oui if 15h–19h Paris or Sunday), `npm run -s controle > /tmp/controle-back.log 2>&1; echo $?`. Commit with the required identity and trailers. Do not push.
- Final report via SubagentHandback starting with `# La porte web, côté serveur (Back-end)`. In it, flag:
  - the juridique lines left to Front-end (reglages.js forbidden), with the proposed text;
  - the meta names `elenchos-porte-web` / `elenchos-fabrication-web`;
  - the push payload format for sw.js;
  - `Elenchos-Porte` header;
  - the N2 computer words and the aperçu words, which are Front-end/UX's;
  - the FCM endpoint '.' assumption;
  - shared envoi pool;
  - Scalingo web console not verified.

## 8. Current Work

The analysis/reading phase is complete. I had just located the registre of processors (`docs/etape-6/donnees.md` l.173, P-12 paragraph) and confirmed the UX choice (direct redirect on Android). The design is fully decided (section 5). No source file has been created or modified yet. The baseline full suite passed: 875/875, code 0.

## 9. Optional Next Step

Start implementation with the foundation, per the brief: "construire la part serveur de la porte web, selon le cahier (partie 2, « Back-end », et C1 à C11), avec ses tests et les documents à ta charge", and "La règle 0 du cahier passe avant tout : réglage `VOIE_WEB` éteint, rien ne change, et un test le prouve."

Concretely, the order is:
1. Write `jeu/src/base/migrations/0012-porte-web.sql`.
2. Update `roles.ts` DROITS, `carte.ts` (forme `jeton_web` + entries) and `menage.ts` (CTE for envois).
3. Update `config.ts` (voieWeb, vapid).
4. Write `src/serveur/message-web.ts`.
5. Make the server/route changes.
6. Write the tests, run tsc, the suite and controle, then commit.

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: /root/.claude/projects/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/subagents/agent-a9e877c0a53e55306.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
