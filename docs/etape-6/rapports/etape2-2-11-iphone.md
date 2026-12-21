## Rapport 2-11, premier temps : les morceaux natifs de l'iPhone

*20 décembre 2026. Front-end, avec Back-end. Non relu (Cohérence, puis Vérificateur). Rien n'est commité.*

**État.** Les quatre morceaux natifs sont écrits : la feuille du système pour Google, le lien universel et son fichier d'association, le code d'Apple pour « Tout effacer », et le partage natif. `navigator.share` ne suffit pas dans l'application (raison au point 1 des lectures). Il n'y a pas de compilateur Swift ici. Le Swift a été écrit avec soin, puis passé à un analyseur de grammaire Swift (tree-sitter), qui ne trouve aucune erreur. Cet analyseur ne vérifie pas les types : seul le prochain passage de `app-simulateur.yml` prouvera que le code compile.

### Ce qui est fait, fichier par fichier

**L'iPhone (`jeu/ios/`)**
- **`App/App/ElenchosNatif.swift`** : trois méthodes nouvelles s'ajoutent à celles de l'étape 1 :
  - `connexionGoogle { adresse, privee }` → `{ adresseRetour }`. Elle passe par ASWebAuthenticationSession. Sur iOS 17.4 et après, elle prend le nouvel initialiseur `callback: .customScheme("elenchos")` ; avant, l'ancien, qu'Apple déclare obsolète seulement à partir d'iOS 27.3. Elle n'ouvre que `https://accounts.google.com/…` (sans nom d'utilisateur, mot de passe, port ni « # ») ; toute autre adresse est refusée avec le code `requete`, sans rien ouvrir. Elle ne rend que `elenchos://connexion#…`, sans « ? », 512 signes au plus. `privee` règle `prefersEphemeralWebBrowserSession` ;
  - `autorisationApple {}` → `{ codeAutorisation }` : la même feuille d'Apple que la connexion, sans nonce, sans nom ni adresse, qui rend le code d'autorisation (1 à 2 048 signes ASCII visibles) ;
  - `partager { texte }` → `{}` : UIActivityViewController, avec le texte seul (1 à 4 000 signes). Rien de ce que l'application peut faire avec les contacts n'est ouvert. Si la feuille est fermée sans rien envoyer, le refus est `annule`.
  - La feuille d'Apple est factorisée (`FeuilleApple.Attendu` : le jeton ou le code). L'ancre des feuilles est une seule fonction. Une seule feuille de chaque sorte à la fois : une seconde demande reçoit `echec`. Aucune valeur ne va dans les journaux.
- **`App/App/App.entitlements`** : le droit `com.apple.developer.associated-domains` = `applinks:$(ELENCHOS_HOTE)`.
- **`App/App.xcodeproj/project.pbxproj`** : `ELENCHOS_HOTE = "$(ELENCHOS_SERVEUR:file)"` dans les deux configurations du projet. C'est la partie de l'adresse après le dernier « / », donc l'hôte, tiré de la seule source `ios/adresse-serveur.txt`.
- **`App/fixer-adresse.sh`** : la fabrication est refusée si `ELENCHOS_HOTE` n'est pas l'hôte de `ELENCHOS_SERVEUR`. Cela vaut aussi pour le simulateur, qui prouvera donc l'opérateur `:file`. Essayé ici sur cinq cas (bon, vide, faux, simulateur bon, simulateur vide).
- **`App/App/SceneDelegate.swift`** : un commentaire seulement, qui était faux. Le retour de Google ne passe pas par `openURLContexts` : la feuille le rend directement, et le schéma `elenchos` n'est déclaré nulle part (Info.plist inchangé).
- `npx cap sync ios` ne change rien d'autre au projet (vérifié).

**Le serveur**
- **`src/serveur/association.ts`** (nouveau) : le fichier d'association, `{"applinks":{"details":[{"appIDs":["{APPLE_ID_EQUIPE}.{APPLE_ID_APPLICATION}"],"components":[{"/":"/invitation"}]}]}}`. Il ne porte aucune donnée de joueur ni aucun secret.
- Il est servi à `GET /.well-known/apple-app-site-association`, en 200, `application/json`, sans redirection ni cookie, avec les en-têtes communs. Sans l'équipe ou l'application : 404 sans corps.

**L'interface**
- **`public/natif.js`** : quatre fonctions nouvelles :
  - `connexionGoogle(adresse, { privee })` → `{ issue: 'code', code }`, `annule` ou `echec`. Elle refuse elle-même une adresse qui n'est pas celle de Google, et lit le code par `codeDuRetourGoogle` ;
  - `autorisationApple()` → `{ issue: 'code', codeAutorisation }`, `annule` ou `echec` ;
  - `partager(texte)` → `'partage' | 'annule' | 'echec'` ;
  - `surAdresseRecue(rappel)`, qui écoute `App.appUrlOpen`.
- **`public/app.js`** : la place réservée à 2-11 est remplie. `adresseRecue` ne garde que le jeton (`jetonDuLien`), le range dans `memoire.lien`, redessine et charge. Toute autre adresse est ignorée. L'écoute se pose au démarrage, avant le premier `actualiser()`.

**Les tests**
- **`tests/navigateur/faux-pont.js`**, tenu à jour :
  - les trois méthodes, avec les mêmes refus que le Swift ;
  - `appUrlOpen` gardé jusqu'à la première écoute, comme `retainUntilConsumed` de Capacitor (`adresseAuLancement`) ;
  - `regler()` et `partages()`.
  - `partage` vaut `'echec'` par défaut : l'écran passe alors à son repli, et les tests de 2-4 restent justes.
- **`tests/interface/natif.test.ts`** (12 tests, sans navigateur) :
  - ce que l'interface tire de chaque feuille ;
  - les adresses refusées sans appel au natif ;
  - le lien gardé puis donné une fois ;
  - le Swift, le faux pont et `natif.js` ont exactement les mêmes neuf méthodes ;
  - le schéma `elenchos` est absent d'Info.plist ;
  - le droit `applinks`, le réglage du projet et la vérification du script vont ensemble.
- **`tests/socle/association-sans-base.test.ts`** (5 tests). Il entre dans le script `build` de Scalingo, avec les autres tests sans base. Il vérifie :
  - le contenu mot pour mot (liste fermée) ;
  - les en-têtes, le journal et l'adresse suivie d'une question ;
  - en ligne, derrière le routeur en https ;
  - le 404 sans l'équipe ou sans l'application ;
  - `GET` seul.
- **`tests/navigateur/natif.test.ts`** (2 tests, Chromium) :
  - un lien qui lance l'application mène à l'écran « lien » ;
  - un lien reçu plus tard aussi ;
  - cinq autres adresses ne changent rien.

**Cloisonnement et 18h.** Aucune route `/api/` n'est ajoutée. La seule navigation nouvelle ne lit ni session ni base, et rend une liste fermée sans donnée de joueur. Le test du contenu mot pour mot tient lieu du test « un membre d'un autre cercle ne reçoit rien » et du test de date.

### Fichiers communs touchés, chaque fois au plus petit
- `src/serveur/config.ts` : un champ, `association: { idEquipe, idApplication } | null`, tiré des réglages existants `APPLE_ID_EQUIPE` et `APPLE_ID_APPLICATION`. Aucun réglage nouveau chez Scalingo. Une autre session (2-2) écrit dans le même fichier en même temps, pour `responsable` : nos deux ajouts coexistent.
- `src/serveur/serveur.ts` : `'association'` ajouté au `Pick` de la config, et une branche pour le fichier d'association, à la place que 2-0 avait laissée aux navigations (avant le 404).
- `public/app.js` : la place réservée à 2-11 (un import, une fonction, une ligne au démarrage).
- `tests/navigateur/harnais.ts` : quatre champs facultatifs dans `ReglagesPont`.
- `contrat.ts` et `journal.ts` ne sont pas touchés : la route du fichier d'association était déjà dans la liste du journal. Aucune migration.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : OK (« Contrôle : OK »). Le lot provisoire `lot-test.json` porte ses constats habituels, sans effet sur le contrôle du code.
- `IGNORER_HORAIRES=oui npm test`, avec la base d'essai : **494 tests, 492 réussis, 2 échecs, qui ne viennent pas de ce travail** :
  - `tests/socle/carte.test.ts:66`, « le monde inventé doit remplir defi_en_cours » : il vient de la migration `0007-defi.sql` qu'une autre session est en train d'écrire. Le brief réservait 0007 à 2-10 ;
  - `tests/socle/lectures.test.ts:51`, « aucune lecture ne doit faire une erreur du serveur » : une route `/api/` en cours d'écriture par une autre session répond 5xx. Ce travail n'ajoute aucune route `/api/`.
- Mes 19 tests nouveaux passent ; le script `build` (tests sans base) : 108 sur 108.
- Non joués : la passe WebKit (elle demande macOS) et la compilation du Swift (elle demande le workflow).

### `A_ECRIRE`
Aucun ajouté. Les trois feuilles sont celles d'iOS, avec ses propres mots. Les mots de N14 autour de la feuille d'Apple restent à 2-9 et à UX.

### Lectures tranchées en construisant (à faire relire)
1. **Le partage natif est ajouté : `navigator.share` ne suffit pas.**
   - WebKit refuse `navigator.share` sans un toucher en cours. Ce toucher est perdu après un `fetch` (WebKit, bogues 197779 et 225559 ; échecs selon la vitesse du réseau sur iOS 15.4).
   - Or 2-4 appelle la feuille après `await POST /api/inviter` : le premier toucher tomberait presque toujours dans le repli.
   - La copie a la même exigence de toucher. En plus, `cercles.js` rend `'copie'` même quand l'écriture a échoué : l'écran dirait « copié » à tort.
   - La feuille native ne dépend d'aucun toucher.
2. **La feuille du système n'ouvre que `accounts.google.com`.** Le contrat dit bien que `adresse` est « l'adresse de Google ». Si 2-3 devait ouvrir une autre page, il faudrait changer le Swift et refaire une fabrication.
3. **La feuille de Google est partagée par défaut** (`privee` faux). C'est la proposition de Front-end ; UX la tranche (CONTRAT 9, point 7).
   - Partagée : un seul toucher si le joueur est déjà connecté à Google dans Safari. Mais iOS montre d'abord son alerte, « … souhaite utiliser « google.com » pour se connecter », qui parle de partager des informations ; un joueur méfiant peut s'y arrêter.
   - Privée : pas d'alerte, mais il faut taper son adresse, son mot de passe, et souvent un second code.
4. **Le fichier d'association ne filtre que le chemin `/invitation`, pas « # »**. Un lien sans jeton ouvre l'application, qui l'ignore. Toutes les autres pages restent dans Safari.
5. **Le fichier d'association est écrit ici, alors que le plan rangeait cette navigation dans 2-10** : le brief de l'orchestrateur me l'a confié. 2-10 garde les autres pages.
6. **L'hôte des liens universels est tiré de l'adresse par `$(ELENCHOS_SERVEUR:file)`.** L'opérateur `:file` est documenté par Apple (WWDC 2021, « Explore advanced project configuration in Xcode »). Son effet sur une adresse « https://hôte » n'est prouvé que par le prochain passage du simulateur. `fixer-adresse.sh` refuse la fabrication s'il se trompe. La parade est prête (plus bas).
7. **La feuille d'Apple de « Tout effacer » ne porte pas de nonce.** Le code ne s'échange qu'avec notre secret signé.
8. **Un lien universel est accepté quel que soit son hôte** (`jetonDuLien`) : iOS ne donne à l'application que les liens de ses domaines associés.

### Ce que les travaux suivants doivent savoir
- **2-3 (Google)** :
  - le geste : `const f = await natif.connexionGoogle(debut.reponse.donnees.adresse)`. Sur `annule`, rien n'est envoyé. Sur `{ issue: 'code', code }`, envoyer `POST /api/connexion/echanger { code, verificateur }` ;
  - `POST /connexion/google/retour` doit répondre par une redirection (303) vers `elenchos://connexion#code={code}`, avec un code `[A-Za-z0-9_-]{16,128}`, 512 signes au plus en tout ;
  - ce `POST` vient de `accounts.google.com` (formulaire de Google, avec son origine) : ne pas y appliquer le contrôle d'origine des routes `/api/` ;
  - non vérifié (CONTRAT 9, point 1) : que la feuille intercepte une redirection qui répond à un `POST`. Repli si ce n'est pas le cas : une page 200 avec `<meta http-equiv="refresh" content="0;url=elenchos://connexion#code=…">` ;
  - dans les tests du navigateur : `pont: { google: { issue: 'retour', adresseRetour } }`.
- **2-9 (« Tout effacer »)** :
  - pour un compte Apple seulement, `natif.autorisationApple()` au toucher de confirmation. Envoyer `apple: { codeAutorisation }` sur `code`, `apple: null` sinon. Les autres comptes n'ouvrent pas la feuille ;
  - côté serveur, de mémoire, à vérifier chez Apple : `POST https://appleid.apple.com/auth/token` (`client_id` = l'identifiant de l'application, `client_secret` = un jeton ES256 signé par `APPLE_CLE_CONNEXION`, `grant_type=authorization_code`, `code`), puis `POST https://appleid.apple.com/auth/revoke`, avec le jeton de rafraîchissement ;
  - proposé : ne révoquer que si le `sub` du jeton rendu a l'empreinte du compte effacé (un autre identifiant Apple peut être sur l'iPhone) ;
  - dans les tests : `pont: { autorisation: … }`.
- **2-2 (l'écran « lien »)** : `memoire.lien` est rempli par app.js. Il faut un geste pour l'effacer une fois `POST /api/lien` fait (par exemple `oublierLien` dans `Gestes`, type.js et app.js), sinon l'écran « lien » reste. `tests/navigateur/natif.test.ts` attend `data-ecran="lien"` : il suit si l'écran change de nom.
- **2-4 (le partage), changement proposé dans `public/ecrans/cercles.js`**, que je n'ai pas fait parce que ce n'est pas mon fichier. Ajouter `import * as natif from '../natif.js';`, et en tête de `partager(texte)` :
  ```js
  // La feuille native d'abord (travail 2-11) : WebKit refuse `navigator.share` sans un toucher en cours, perdu pendant
  // `POST /api/inviter`. Sans elle (`echec`), le partage du web, puis la copie.
  const feuille = await natif.partager(texte);
  if (feuille !== 'echec') return feuille;
  ```
  Les tests de 2-4 restent justes, puisque le faux pont rend `echec` par défaut. Un test de plus : `pont: { partage: 'partage' }`, puis `__fauxPont.partages()`. Corriger aussi le `'copie'` rendu quand la copie a échoué.
- **2-10** : le fichier d'association est déjà servi ; les autres pages se branchent à côté, dans `serveur.ts`.

### Au prochain passage de `app-simulateur.yml` (à lancer par l'orchestrateur), regarder
1. « réussi : fabrication ». C'est la première compilation de ASWebAuthenticationSession (les deux initialiseurs, sous `#available(iOS 17.4, *)`), de `.customScheme`, de UIActivityViewController, de `FeuilleApple.Attendu` et de `ancreDeFeuille`.
2. « avertissements dans nos fichiers : » doit rester vide. Si un avertissement sur l'acteur principal apparaît dans `ancreDeFeuille`, remettre son corps dans chaque `presentationAnchor`, comme à l'étape 1, qui compilait sans avertissement.
3. Aucune ligne « error: Elenchos : ELENCHOS_HOTE … » : elle prouve que `$(ELENCHOS_SERVEUR:file)` donne bien l'hôte. Si elle apparaît, appliquer la parade ci-dessous aux deux workflows.
4. « juste : le projet iOS du dépôt est celui que donne cap sync » (vérifié ici), les deux captures inchangées, les deux « juste » du faux serveur.
5. Ce passage ne prouve ni les feuilles, ni le lien, ni le partage : seul l'iPhone le peut.

### Changements de workflow (texte exact ; je n'ai pas touché `.github/`)
- **`app-testflight.yml`, étape « Vérification de ce qui a été fabriqué »**, après la ligne `verifier "connexion avec Apple" …` :
  ```sh
          verifier "liens universels : le domaine du serveur" "$(lire "$RUNNER_TEMP/ipa/droits-app.plist" com.apple.developer.associated-domains:0)" "applinks:${adresse#https://}"
          verifier "liens universels : un seul domaine" "$(lire "$RUNNER_TEMP/ipa/droits-app.plist" com.apple.developer.associated-domains:1)" ""
  ```
- **La parade, seulement si le point 3 échoue**, ou pour ne plus dépendre de `:file` :
  - `app-simulateur.yml` : remplacer `CODE_SIGNING_ALLOWED=NO ELENCHOS_SERVEUR="$FAUX_SERVEUR"` par `CODE_SIGNING_ALLOWED=NO ELENCHOS_SERVEUR="$FAUX_SERVEUR" ELENCHOS_HOTE="${FAUX_SERVEUR#*://}"` ;
  - `app-testflight.yml` (étape « Archive ») : remplacer `ELENCHOS_SERVEUR="$adresse"` par `ELENCHOS_SERVEUR="$adresse" ELENCHOS_HOTE="${adresse#https://}"`.

### Avant le prochain passage de `app-testflight.yml` : un geste du porteur
Sur developer.apple.com, dans Certificates, Identifiers & Profiles, puis Identifiers, ouvrir `io.github.ppcrepin.elenchos`. Dans Capabilities, cocher **Associated Domains** (aucun réglage), puis Save et Confirm. C'est le point 3 de « Ce que vous faites » du plan (5 minutes).
- Sans cette case, l'export peut échouer : le profil n'aurait pas le droit des liens universels. `-allowProvisioningUpdates` l'ajoute peut-être de lui-même, mais ce n'est pas vérifié.
- Ordre sur l'iPhone : le serveur qui sert le fichier d'association doit être en ligne avant l'installation de la fabrication. Le réseau d'Apple lit et garde ce fichier, puis le relit de lui-même, avec un délai que nous ne connaissons pas.

### Textes à mettre à jour par leur gardien (proposés)
- **DECISIONS-TECHNIQUES 1.3**, « Les morceaux Swift » : remplacer les deux « place marquée » par ce qui est fait.
  - La feuille d'Apple de « Tout effacer » rend un code d'autorisation.
  - La feuille du système n'ouvre que `accounts.google.com` et rend `elenchos://connexion#…`.
  - Ajouter : « la feuille de partage de l'iPhone (UIActivityViewController), parce que WebKit refuse `navigator.share` après un échange avec le serveur ».
  - Le droit `applinks:$(ELENCHOS_HOTE)`, tiré de `adresse-serveur.txt` et vérifié par `fixer-adresse.sh`.
- **DECISIONS-TECHNIQUES 1.15** : la vérification de l'IPA porte aussi les liens universels (si la ligne ci-dessus est ajoutée).
- **DECISIONS-TECHNIQUES 1.17** : aucun réglage nouveau chez Scalingo. Le fichier d'association lit `APPLE_ID_EQUIPE` et `APPLE_ID_APPLICATION`. `ELENCHOS_HOTE` est un réglage de fabrication, tiré de l'adresse.
- **CONTRAT, partie 4**, liste des morceaux Swift : ajouter « la feuille de partage ».

### Limites
- Le Swift n'est relu que par un analyseur de grammaire et par moi. La compilation, puis l'iPhone, diront le reste. Sur l'iPhone, il reste à prouver :
  - le « # » qui arrive avec le lien universel ;
  - le retour de Google par formulaire puis redirection ;
  - la révocation chez Apple, puis Elenchos absent de « Se connecter avec Apple » dans les Réglages de l'iPhone ;
  - l'aperçu du lien dans Messages.
- Le deuxième temps de 2-11 n'est pas fait ici : le premier passage réel de `app-testflight.yml`, et le groupe des testeurs extérieurs sans distribution automatique. Tous deux attendent vos gestes chez Apple et GitHub.

*Sources consultées le 20 décembre 2026 (lues comme des données) :*
- Apple, ASWebAuthenticationSession : `init(url:callback:completionHandler:)`, iOS 17.4 et après ; `init(url:callbackURLScheme:completionHandler:)`, obsolète à partir de 27.3.
- WebKit, bogues 197779, 225559 et 216913 : Web Share et le toucher en cours.
- Capacitor 8.5.3 (`node_modules`) : `CAPSceneDelegateProxy.swift` et `AppPlugin.swift`, pour `appUrlOpen` gardé jusqu'à son écoute.
- WWDC 2021, session 10210 : les opérateurs des réglages de fabrication.

### Compilation sur un Mac de GitHub, 21 décembre 2026
Essai `app-simulateur.yml` n° 2, lancé par le porteur, sur le commit e2841d5 : **réussi**. Fabrication réussie, aucun avertissement dans nos fichiers Swift, simulateur iPhone 17 sous iOS 26.5, deux captures prises. Trois « juste » : le projet iOS du dépôt est bien celui que donne `cap sync` ; l'application demande l'état au serveur à chaque ouverture ; l'en-tête `Elenchos-Fabrication` arrive. Les captures restent sur GitHub trois jours ; elles n'ont pas pu être téléchargées d'ici, le site de stockage étant refusé par le réseau de la session. Ce qui reste à prouver sur un vrai iPhone est inchangé (liste ci-dessus).
