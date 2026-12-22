<!-- Rapport de Back-end (la porte web, côté serveur), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web, côté serveur (Back-end)

The server part of the porte web (C1 to C11) is built and committed. With `VOIE_WEB=oui`, the server serves the game at `/jouer/` for Chrome and sends the 18h message to the browser, encrypted for that browser alone.

With the setting off (absent, or any value other than `oui`), nothing changes for the iPhone. The rule-0 tests prove it. The proof was checked by forcing the porte on in the code: all 10 rule-0 tests then fail.

Checks:
- **Full suite:** `npm test` ran 922 tests, 922 passed, exit code 0 (875 before the change, 47 new).
- **Build-time tests:** `npm run build` ran 172 tests, all passed.
- **Type checks:** both `tsc` checks pass (`tsconfig.json` and `tsconfig.interface.json`).
- **Controle:** `npm run -s controle` exits with **code 0**, run after the commit, git history included.

Branch `worktree-agent-a9e877c0a53e55306`, last commit **`47b83b8` « La porte web, côté serveur (D-094) »**. Nothing pushed.

## Point by point
- **Rule 0.** The tests cover two servers, one with no setting and one with `VOIE_WEB=non` and keys set. On both:
  - `/jouer/`, `/jouer/sw.js`, `/preparer-message` and `POST /api/abonnement/web` give the same 404 as an unknown address, with the same headers, logged as « (autre ») with no detail;
  - `/api/etat` is identical, with or without web headers;
  - Google's return goes to `elenchos://`;
  - the invitation page has no web marker, and `/api/creer` works as before;
  - `recu` ignores the web table, and the scheduler has no web queue.
  - Apple's request is unchanged.
- **C1.** At startup, `index.html` is read and a single import map swaps `natif.js` for `natif-web.js`. An `index.html` of the wrong shape makes the game start as if the setting were off, with « porte web impossible » in the log.
- **C2.** Serves `jeu/web/` (wins) and `jeu/public/`, allowed file types only, with `Cache-Control: no-cache` plus ETag/304. `/jouer` redirects to `/jouer/` (308). Hidden files, `.html` and `.json` are never served.
- **C3.** The `Elenchos-Porte: web` header marks the web porte. Any other value, or the header coming from the app's origin, is `requete_invalide`.
- **C4.** A same-origin request without `Origin` is accepted when it carries `Sec-Fetch-Site: same-origin`. No CORS for the web.
- **C5.** On the web, only Google is offered; Apple answers `indisponible`.
- **C6.** The Google login records its porte, and its state is prefixed `web-`. The return goes to `/jouer/connexion#code=…`.
- **C7.** New route `POST /api/abonnement/web`:
  - only the Chrome address is accepted (canonical `https://fcm.googleapis.com/…`); browser keys off the P-256 curve are refused;
  - one subscription per session, replaced in place;
  - migration 0012 adds `connexion_en_cours.porte`, `abonnement_web` and `envoi_web`, under forced row-level security;
  - logout and « Tout effacer » cascade to both tables.
- **C8.** The 18h message and the arrival announcement also go by the web:
  - encryption per RFC 8291, checked byte for byte against the RFC's example; VAPID per RFC 8292 (ES256, valid 12 h, renewed every 6 h);
  - `TTL` 1800, urgency high, 15 s timeout, no redirects followed, response body never read; 404 or 410 removes the subscription;
  - a web queue separate from Apple's: a web service that hangs does not delay Apple (tested);
  - never twice the same evening; `recu` counts `message_recu` once; « Emporter mes données » includes the web rows.
- **C9.** A `/preparer-message` page (only while the keys are missing), and the tool `node outils/cles-message-web.ts`, both without network.
- **C10.** The marker `<meta name="elenchos-porte-web" content="/jouer/">` on the invitation page.
- **C11.** `POST /api/creer` answers `etape_incorrecte` on the web porte.
- **Data rules.** The night cleanup deletes web sends older than 7 days.
- **Documents:**
  - `jeu/CONTRAT.md`: a « En bref » bullet and part 12;
  - `jeu/DECISIONS-TECHNIQUES.md`: « En bref », 1.3, 1.8, 1.13, 1.17 (`VOIE_WEB`, `VAPID_CLE_PUBLIQUE`, `VAPID_CLE_PRIVEE`), and a part 6, « La porte web », with its own limits;
  - `docs/etape-6/donnees.md`: P-06 back in force for the web; P-12 puts the Chrome service back in the list (D-043 point 3, D-094);
  - `jeu/src/base/LISEZMOI.md`: migration 0012.

## My detail choices
- **Off routes** are logged « (autre) » with no detail, exactly like an unknown address.
- **Missing keys:** the porte works without the message. Startup names `VAPID_CLE_PUBLIQUE` and `VAPID_CLE_PRIVEE` in « reglages incomplets ».
- **Startup log line:** « porte web » with `"nombre":1` (keys read) or `"nombre":0`.
- **Only the path** of the subscription address is stored; the host is always `fcm.googleapis.com`. Accepted shape: `/…`, 16 to 1000 characters from `[A-Za-z0-9_:/-]`. An address that URL parsing would change is refused.
- **Column names** are `cle_publique` and `cle_auth`: the role parser rejects column names with digits.
- **`message_envoye`** is counted on a 2xx answer.
- **The web arrival announcement** goes in parallel with Apple's.
- **The VAPID `sub`** is the server's https address, so no e-mail address goes to Google.
- **The `web-` state prefix** is only a fallback if the stored connection is lost; the `porte` column decides.
- **Left as is:** the return scheme stays `elenchos`, and there is no `Service-Worker-Allowed` header (`sw.js` is under `/jouer/`).
- **Keys path for you:** the `/preparer-message` page rather than the command line. Agents never see the private key.

## The step-by-step for the keys (for the porteur, Windows PC)
It is in `docs/etape-6/porte-web-cles-pas-a-pas.md`: 15 minutes, free, nothing to install, outside 17h45–18h45. In short:
1. In Scalingo, **Environment** tab, add `VOIE_WEB=oui`, save, then **Restart**.
2. In **Logs**, check for « porte web » with « "nombre":0 » and the two VAPID names in « reglages incomplets ».
3. Open `https://<application>/preparer-message` in Chrome or Edge, click **Créer les deux clés**, then **Copier les deux lignes**.
4. Paste them into a password-manager entry « Elenchos message navigateur ».
5. Add both lines in **Environment**, save, then **Restart**.
6. Check: the page now gives a 404, and **Logs** shows « "nombre":1 ».
7. Write to the team: « Clés du message navigateur posées ».

The guide also covers what to do if something goes wrong and what never to do (never send a key, never create a second pair once accepted).

## Files changed
- **Created:**
  - `jeu/src/base/migrations/0012-porte-web.sql`
  - `jeu/src/serveur/message-web.ts`
  - `jeu/src/serveur/porte-web.ts`
  - `jeu/src/serveur/preparer-message.ts`
  - `jeu/outils/cles-message-web.ts`
  - `jeu/tests/socle/aides-porte-web.ts`
  - `jeu/tests/socle/porte-web-sans-base.test.ts` (18 tests)
  - `jeu/tests/socle/porte-web.test.ts` (29 tests)
  - `docs/etape-6/porte-web-cles-pas-a-pas.md`
- **Modified (`jeu/src/`):**
  - `contrat.ts`
  - `base/carte.ts`, `base/menage.ts`, `base/roles.ts`, `base/LISEZMOI.md`
  - `serveur/config.ts`, `connexion.ts`, `emporter.ts`, `journal.ts`, `pages.ts`, `planificateur.ts`, `principal.ts`, `routeur.ts`, `serveur.ts`
  - `serveur/routes/cercles.ts`, `commun.ts`, `compte.ts`, `entree.ts`, `etat.ts`, `index.ts`, `message.ts`
- **Modified (tests and documents):**
  - `jeu/tests/socle/aides.ts`, `aides-serveur.ts`, `carte.test.ts`, `cloisonnement.test.ts`, `serveur-sans-base.test.ts`
  - `jeu/CONTRAT.md`, `jeu/DECISIONS-TECHNIQUES.md`, `docs/etape-6/donnees.md`
- **Not touched:** `jeu/public/`, `jeu/web/`, `jeu/pages/`, `jeu/tests/navigateur/`. The tests use a fake `sw.js` and a fake `natif-web.js`.

## Limites et doutes
- **The privacy page could not be updated.** The « Qui, durée, droits » text is in `jeu/public/textes/reglages.js`, which I was not allowed to touch. I did not edit `docs/etape-6/sortie/juridique.md` 2.1 either. Front-end or the orchestrator must add the two lines and update 2.1. The lines must be taken word for word from `docs/etape-6/rapports/android-juridique.md` (« Ce qui bloque », point 1). Their substance:
  - the session token kept in the browser;
  - the message that reaches a browser through that browser's service (Google for Chrome), encrypted;
  - « ton iPhone » becoming « ton téléphone » in two places;
  - in the registre, Google for message delivery.
- **The invitation link:** Front-end must read the meta `elenchos-porte-web` in `invitation.js` to offer « Jouer dans le navigateur ».
- **The message format for `sw.js`:** the encrypted body is the `MessageWeb` JSON (`CONTRAT.md`, part 12, C8). `sw.js` must read it as is.
- **The `Elenchos-Porte: web` header:** Front-end's `natif-web.js` must send it on every API call.
- **Chrome's subscription address format** (no « . », 1000 characters at most) is written from memory. If Chrome changes it, new subscriptions are refused (`abonnement_invalide`, visible in the log), never wrongly accepted.
- **Changing the key pair:** Chrome then answers 403, which does not remove the old subscriptions. Each browser must re-subscribe when it reopens the game (Front-end).
- **Shared connection pool:** the web queue shares the send module's small pool (2 connections).
- **Files are read at startup:** a change in `jeu/web/` needs a restart.
- **Untested startup path:** the « porte web impossible », as if off, path in `principal.ts` has no automatic test, because it would need a malformed real `index.html`.
- **An edge case of Google's return:** if reading the request body fails, the user falls back to `elenchos://` instead of the web page.
- **Scalingo labels** in the step-by-step are from memory (marked ▲).
- **Not proven in real life:** no real Chrome, no real delivery by Google. The tests talk to a fake service. The first real proof will be the porteur's father.
- **Files of the excluded folder:** `controle` reads a file of `jeu/textes/a-ne-pas-ouvrir/` (texts check only). Nothing was copied from it.
