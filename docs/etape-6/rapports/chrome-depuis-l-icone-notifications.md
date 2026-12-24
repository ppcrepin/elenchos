<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Chrome depuis l'icône : où changer d'avis sur le message de 18h

**En bref**
- Depuis l'icône, le jeu s'ouvre dans une fenêtre de Chrome sans barre d'adresse. Les deux phrases y sont donc fausses.
- Sur Android 13 et suivants, l'interrupteur qui compte est celui de l'appli Elenchos, dans les réglages d'Android. Chrome renvoie lui-même vers lui : il affiche « Géré par Elenchos ». Sur Android 10 à 12, l'interrupteur est le réglage du site, dans Chrome.
- Une fois l'icône posée, sur Android 13 et suivants, c'est le réglage de l'appli qui s'applique, dans l'onglet comme dans l'icône.
- Après un refus, la page ne peut plus redemander.
- Le test `display-mode: standalone` est le bon critère, et `natif-web.js` l'a déjà (`depuisLIcone`).
- Ce que je recommande : deux phrases « icône » avec ⓘ, choisies par ce test. Les phrases actuelles restent pour l'onglet.

**D'où viennent les faits.** Le réseau de cette session refuse web.dev, developer.chrome.com, chromium.googlesource.com et support.google.com. Pour lire ces pages en entier, il faut ajouter ces hôtes aux réglages réseau de la session. J'ai donc utilisé deux choses :
- les extraits du moteur de recherche ;
- le code source de Chromium, lu directement sur son miroir GitHub, branche principale au 23 décembre 2026 (commit e8462527).

Le code est la source la plus solide sur le comportement. Il ne dit ni les libellés exacts des menus de chaque fabricant, ni ce que fait le serveur de Google qui fabrique l'appli installée (on l'appelle une « WebAPK »).

## 1. Les faits

### 1.1 Quelle fenêtre s'ouvre depuis l'icône
- **Sourcé.** L'icône est une vraie appli Android : elle apparaît dans la liste des applis et dans les réglages. Elle charge Chrome dans une fenêtre « presque sans interface », sans barre d'adresse, sans onglets ni autres commandes du navigateur (`components/webapps/docs/android_architecture.md`). `"standalone"` dans le manifeste devient le mode `STANDALONE` (`WebApkIntentDataProviderFactory.java`).
- **Sourcé, mais pas vu sur un téléphone.** Tant que le jeu est au premier plan, Chrome pose une notification permanente avec deux boutons, « Partager » et « Ouvrir dans Chrome » (`WebappActionsNotificationManager.java`).
- **Déduit.** C'est le moteur et le profil de Chrome, mais sans barre d'adresse et sans menu ⋮. Cas à part : si le joueur a choisi « Créer un raccourci », ou si Chrome n'a pas pu fabriquer l'appli, l'icône ouvre un onglet normal. La barre d'adresse est alors là, et la phrase actuelle est juste.

### 1.2 Où changer l'autorisation
**Android 13 et suivants : les deux chemins mènent au même interrupteur, celui d'Android. Android 10 à 12 : seulement dans Chrome.**

Ce que dit le code :
- **À chaque ouverture depuis l'icône,** Chrome lit l'autorisation de notifications de l'appli dans Android et l'applique au site. Cela ne se fait qu'à partir d'Android 13 (`NotificationPermissionUpdater.onWebApkLaunch`, qui s'arrête plus tôt avant Android 13). Le code le dit lui-même : « the APKs notification status takes precedence » (`NotificationChannelPreserver.java`).
- **La demande d'accord.** À partir d'Android 13, si une appli est installée pour le site, la fenêtre d'accord n'est plus celle de Chrome : c'est celle d'Android, au nom d'Elenchos (`notification_permission_context.cc`, `DecidePermission` ; `NotificationPermissionRequestActivity.java`). L'appli déclare l'autorisation de notifications et vise Android 15 (`targetSdkVersion 35`).
- **Dans les réglages de Chrome,** la ligne Notifications du site devient non modifiable. Elle dit « Géré par Elenchos » (c'est la traduction française officielle). La toucher ouvre la page Notifications de l'appli dans Android (`SingleWebsiteSettings.java`, `setupAppDelegatePreference`). Le panneau qu'ouvre l'icône à gauche de l'adresse, dans un onglet, utilise la même page, donc il renvoie au même endroit (`PageInfoPermissionsController.java`).
- **Un raccourci « Paramètres des sites »** est prévu à l'appui long sur l'icône (`ManageDataLauncherActivity.java`, libellé français vérifié). Il n'apparaît que si un drapeau posé à la fabrication de l'appli est allumé, et ce choix revient au serveur de Google : je ne sais pas s'il l'est. Une analyse d'un tiers l'a vu en 2024 (CCL).
- **Avant Android 13,** Chrome ne passe pas par l'appli : c'est le réglage du site dans Chrome qui compte. Cela rejoint web.dev : « Permissions will still be managed through Chrome. Users will be able to edit them in Chrome settings. » Cet extrait est antérieur à Android 13.

Le chemin dans Android (extraits de l'aide Android de Google) : appui long sur l'icône, puis ⓘ « Infos sur l'appli », puis Notifications. Google prévient que les libellés varient selon le fabricant. Depuis Android 14, l'appui long ne donne plus d'accès direct aux notifications ; l'entrée ⓘ reste (Phonandroid).

### 1.3 Un refus dans l'onglet vaut-il pour l'icône, et l'inverse ?
**Sourcé.** C'est le même site, dans le même profil de Chrome. Le code dit que l'autorisation de notifications vaut quelle que soit la fenêtre (« notification permissions apply regardless of activity state », `InstalledWebappPermissionManager.java`). La décision dépend du site, pas de la fenêtre.

**Déduit du code :**
- **Android 10 à 12 :** il n'y a qu'un réglage, dans Chrome. Un refus dans l'onglet vaut dans l'icône, et l'inverse.
- **Android 13 et suivants, une fois l'icône ouverte une fois :** l'interrupteur de l'appli s'applique aux deux fenêtres. Un refus dans l'icône vaut dans l'onglet. Une demande faite dans l'onglet montre la fenêtre d'Android au nom d'Elenchos.
- **Android 13 et suivants, refus donné dans l'onglet avant de poser l'icône :** à la première ouverture depuis l'icône, ce refus est remplacé par l'état de l'appli, « à demander », car l'appli n'a jamais demandé (`WebApkServiceImplWrapper.checkNotificationPermission` rend « ASK »). Le jeu remontrerait donc le bouton. Le réglage de l'appli passe avant le réglage normal de Chrome dans l'ordre de priorité (`content_settings_enums.mojom`).

### 1.4 La page peut-elle redemander après un refus ?
**Non.**
- **Sourcé.** Chrome regarde d'abord si le joueur a déjà décidé, ou si le site est mis en pause : « Check the content setting to see if the user has already made a decision, or if the origin is under embargo. If so, respect that decision. » (`permission_context_base.cc`). `Notification.requestPermission` rend alors « denied » tout de suite, sans fenêtre (web.dev ; MDN).
- **Dans l'icône, sur Android 13 et suivants,** un seul refus dans la fenêtre d'Android suffit pour que Chrome note « bloqué ».
- **Pourquoi.** Pour qu'un site ne harcèle pas le joueur : seul le joueur revient sur son choix, dans les réglages.
- **La pause automatique.** Si le joueur ferme la fenêtre 3 fois, ou l'ignore 4 fois, Chrome bloque le site 7 jours. Avec la petite fenêtre, c'est 2 fois ignorée, et 1 fois fermée pour la forme discrète (`permission_decision_auto_blocker.cc`).
- **Chrome 155,** sorti début octobre 2026, change la fenêtre dans un onglet : c'est un petit bandeau qui disparaît s'il est ignoré. `requestPermission` rend alors « default », pas un refus. Chrome propose de s'abonner plus tard depuis le panneau de l'icône à gauche de l'adresse. Sources : extraits du blog de Chrome et de la presse.

### 1.5 La page sait-elle qu'elle est dans l'icône ?
- **Sourcé.** web.dev (« Learn PWA, detection ») conseille `matchMedia('(display-mode: standalone)')`. Chromium donne le mode `STANDALONE` à cette fenêtre. Les bugs connus de ce test concernent Firefox pour Android et iOS, pas Chrome.
- **Déduit.** Le test est fiable pour notre besoin, car il décrit la fenêtre (pas de barre d'adresse), pas le chemin d'entrée. Une fois l'icône posée, un lien du jeu (une invitation, le message de 18h) peut aussi s'ouvrir dans la fenêtre de l'appli. Les WebAPK reçoivent les liens de leur portée.
- **Piège.** Ne pas utiliser `icone.installee()` : elle est vraie aussi dans un onglet une fois l'icône posée, alors que la barre d'adresse y est.
- **Non vérifié** sur un vrai téléphone.

## 2. Les mots

Les signes sont comptés espaces et ponctuation compris.

| Phrase | Texte | Signes | Écart |
|---|---|---|---|
| `refuse` actuel | (inchangé) | 165 | — |
| **`refuse`, icône (Recommandé)** | `Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.` | 161 | −4 |
| `rienAffiche` actuel | (inchangé) | 81 | — |
| **`rienAffiche`, icône (Recommandé)** | `Rien ne s’est affiché ? Garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.` | 90 | +9 |
| `refuse`, Android 10 à 12 (si le raccourci existe) | `… Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche « Paramètres des sites », puis Notifications.` | 184 | +19 |
| `rienAffiche`, Android 10 à 12 | `Rien ne s’est affiché ? Garde le doigt sur l’icône Elenchos, touche « Paramètres des sites », puis Notifications.` | 113 | **+32, au-delà de la limite** |
| « Les deux cas », `refuse` | `… Pour changer d’avis : touche l’icône à gauche de l’adresse, ou garde le doigt sur l’icône Elenchos et touche ⓘ. Puis Notifications.` | 204 | **+39** |
| « Les deux cas », `rienAffiche` | `Rien ne s’est affiché ? Touche l’icône à gauche de l’adresse, ou garde le doigt sur l’icône Elenchos et touche ⓘ. Puis Notifications.` | 133 | **+52** |

- **Les phrases « icône »** sont exactes sur Android 13 et suivants. Elles sont fausses dans l'icône sur Android 10 à 12, où l'interrupteur est celui de Chrome. Elles confirment l'hypothèse d'UX (`porte-web-hors-chrome-ux.md`, point 4) pour Android 13 et suivants.
- **La variante Android 10 à 12** ne marche que si le raccourci existe, à vérifier sur un téléphone. Pour `rienAffiche`, elle ne mènerait nulle part : une fenêtre ignorée laisse le site « à demander », et la page de Chrome cache alors la ligne Notifications (`SingleWebsiteSettings.java`). Je n'ai pas de phrase `rienAffiche` fiable pour l'icône sur Android 10 à 12.
- **La version « les deux cas » est déconseillée.** Elle est trop longue et met deux « icônes » dans une phrase. Surtout, aucun chemin n'est vrai à la fois dans un onglet sans icône posée (il n'y a pas d'appli Elenchos dans Android) et dans la fenêtre de l'icône (pas de barre d'adresse). Le code doit choisir.
- **Les phrases actuelles restent justes dans un onglet**, sur toutes les versions. Sur Android 13 et suivants avec l'icône posée, il y a un écran de plus : « Géré par Elenchos », qui ouvre la page d'Android. Petit doute : dans le panneau du site, Notifications est sous une ligne « Autorisations », dont le sous-titre dit par exemple « Notifications bloquées ». C'est sans doute suivable, à vérifier.

**Comment le code choisirait.**
- Ajouter `depuisLIcone()` (déjà dans `natif-web.js`) aux gestes de la porte web (`PORTE_WEB`). Quand il est vrai, prendre `W.message.refuseIcone` ou `rienAfficheIcone` aux trois endroits qui choisissent : `repondre.js` (bloc du message), `reglages.js` (Réglages) et `app.js`. Dans `app.js`, la ligne posée au bout de 5 s est effacée en la comparant à la phrase : il faut comparer à celle qui a vraiment été posée.
- Si on garde la variante Android 10 à 12, lire la version d'Android avec `navigator.userAgentData.getHighEntropyValues(['platformVersion'])`. Depuis Chrome 110, l'agent dit toujours « Android 10 ». L'appel est asynchrone et peut être refusé : se replier alors sur la phrase Android 13.

**D'autres phrases parlent-elles de l'adresse ?**
- **Dans `textes-web.js`,** seules `message.refuse` et `message.rienAffiche` parlent de la barre d'adresse.
- `horsDeChrome.secours` et `horsDeChrome.navigateur` parlent de « la barre de recherche de Chrome » et de « l'adresse de cette page ». Elles ne s'affichent que dans un autre navigateur ou dans la fenêtre d'une messagerie, jamais dans l'icône : elles ne sont pas touchées.
- `connexion.compteOrganisation` (« ton adresse Gmail ») et `n6` (« l'adresse technique ») parlent d'autres adresses.
- **Le reste de `jeu/web/`** (`natif-web.js`, `sw.js`, le manifeste) n'a aucun texte à l'écran sur la barre d'adresse.
- **Hors de `jeu/web/`, à mettre à jour avec les mots :** `tests/navigateur/porte-web.test.ts` (lignes 841 et 852) vérifie les deux phrases mot pour mot. Le guide du porteur, `docs/etape-6/sortie/porte-web-allumer.md` (étape 5 et point 14), reprend le geste de la barre d'adresse.
- **Une phrase voisine à garder telle quelle.** `message.explication` (« Ton téléphone va te demander ton accord. ») est juste dans tous les cas. La variante « Chrome va te demander ton accord » (`accord-message-prevenir-ux.md`) serait fausse dans l'icône sur Android 13 et suivants, et même dans un onglet une fois l'icône posée : la fenêtre est celle d'Android, au nom d'Elenchos.

## 3. Hors brief, deux points à signaler
1. **Un « oui » donné dans l'onglet pourrait se perdre quand on pose l'icône** (Android 13 et suivants). C'est déduit du code, à tester en premier.
   - À la première ouverture depuis l'icône, le site prend l'état de l'appli : « à demander ».
   - Chrome retire l'abonnement aux messages d'un site dont l'autorisation cesse d'être « accordée » (`push_messaging_service_impl.cc`, `OnContentSettingChanged`).
   - Le jeu remontrerait le bouton au compte à rebours. Mais un joueur qui a dit oui la veille pourrait l'ignorer, et rater 18h.
2. **Le bandeau de Chrome 155 qui expire, dans un onglet.** `requestPermission` rend « default ». Le jeu efface alors « Rien ne s'est affiché ? » et montre l'explication sans bouton (`repondre.js`, `memoire.messageTouche`). Sur cet écran, le joueur n'a plus de geste possible ; seul l'interrupteur des Réglages reste. À montrer à UX.

## 4. Décisions antérieures touchées
Aucune n'est modifiée.
- Ce sont des mots d'UX : les nouvelles phrases passent par UX, puis par le circuit.
- D-094, point 2, est respecté : aucun mot ne nomme Android. ⓘ et « Paramètres des sites » sont ce que l'écran montre.
- Le point 14 de `porte-web-allumer.md` est éclairci. web.dev et la documentation de Chromium ne se contredisent pas : la phrase de web.dev date d'avant Android 13, et la délégation à l'appli existe depuis Android 13.

## 5. Limites, et ce qu'il faut tester sur le téléphone du père
- **D'abord, la version d'Android de son téléphone.** C'est elle qui décide quelle phrase est vraie.
- **Après avoir allumé l'interrupteur dans Android,** le jeu verra-t-il le changement ? Chrome relit l'interrupteur au lancement de l'appli. Revenir dans un jeu resté ouvert pourrait ne pas suffire. Si c'est le cas, ajouter « Puis rouvre Elenchos. » : `refuse` passerait à 183 signes (+18) et `rienAffiche` à 112 (+31, au-delà).
- **Le raccourci « Paramètres des sites »** existe dans le code ; je ne sais pas s'il est allumé.
- **Les libellés varient selon le fabricant** (Pixel, Samsung…).
- **Le signe ⓘ** : vérifier qu'il s'affiche dans la police du jeu, et ce qu'en lit le lecteur d'écran.
- **Trois essais à faire :**
  1. Dans l'icône, refuser la fenêtre d'Android, suivre la phrase, puis vérifier que le message de 18h arrive.
  2. Refuser dans un onglet, poser l'icône, l'ouvrir : le bouton revient-il ?
  3. Accepter dans un onglet, poser l'icône, l'ouvrir : le message de 18h arrive-t-il encore ?

Aucun fichier du dépôt n'a été modifié. La copie de travail de Chromium, faite dans le dossier temporaire, a été effacée.

**Sources**
- Chromium, miroir GitHub, commit e8462527 (23 décembre 2026), adresse de base : https://github.com/chromium/chromium/blob/e8462527e457c4a20080baada4a61f68917ce6c3/
  - Documentation : `components/webapps/docs/android_architecture.md` et `android_registration_and_permissions.md`.
  - Délégation à l'appli : `chrome/android/java/src/org/chromium/chrome/browser/browserservices/permissiondelegation/` (`NotificationPermissionUpdater.java`, `InstalledWebappPermissionManager.java`, `NotificationChannelPreserver.java`).
  - Demande d'accord : `chrome/browser/notifications/notification_permission_context.cc`.
  - Côté appli installée : `chrome/android/webapk/shell_apk/` (`AndroidManifest.xml`, `WebApkServiceImplWrapper.java`, `NotificationPermissionRequestActivity.java`, `ManageDataLauncherActivity.java`) et ses traductions françaises.
  - Fenêtre de l'appli : `chrome/android/java/src/org/chromium/chrome/browser/webapps/` (`WebApkServiceClient.java`, `WebApkIntentDataProviderFactory.java`, `WebappActionsNotificationManager.java`).
  - Réglages et panneau du site : `components/browser_ui/site_settings/android/.../SingleWebsiteSettings.java`, `components/browser_ui/strings/android/site_settings.grdp` (+ traduction française), `components/page_info/android/.../PageInfoPermissionsController.java`.
  - Refus et pause automatique : `components/permissions/permission_context_base.cc`, `permission_decision_auto_blocker.cc`, `permission_util.cc`.
  - Priorité des réglages : `components/content_settings/core/common/content_settings_enums.mojom`.
  - Abonnement aux messages : `chrome/browser/push_messaging/push_messaging_service_impl.cc`.
- [web.dev, WebAPKs on Android](https://web.dev/articles/webapks) (extrait)
- [web.dev, Learn PWA : detection](https://web.dev/learn/pwa/detection) (extrait)
- [web.dev, codelab Notifications](https://web.dev/articles/codelab-notifications-get-started) (extrait)
- [Chrome, Lighter notification prompts on Android](https://developer.chrome.com/blog/notification-prompts-android) (extrait)
- [Chrome, user-agent reduction (Android)](https://developer.chrome.com/blog/user-agent-reduction-android-model-and-version) (extrait)
- [gHacks, sortie de Chrome 155](https://www.ghacks.net/2026/10/07/google-releases-chrome-155-with-247-security-fixes-four-of-them-rated-critical/)
- [Aide Android, Contrôler les notifications](https://support.google.com/android/answer/9079661?hl=fr) (extrait)
- [Aide Chrome, notifications sur Android](https://support.google.com/chrome/answer/3220216?co=GENIE.Platform%3DAndroid) (extrait)
- [CCL, When is an app not an app?](https://www.cclsolutionsgroup.com/post/when-is-an-app-not-an-app-investigating-webapks-on-android)
- [Phonandroid, Android 14 et l'appui long](https://www.phonandroid.com/?p=2559874)
- [MDN, Notification.requestPermission](https://developer.mozilla.org/en-US/docs/Web/API/Notification/requestPermission)
