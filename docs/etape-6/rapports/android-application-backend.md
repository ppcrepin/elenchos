<!-- Back-end, 1er janvier 2027 : une application Android sur Google Play, côté serveur, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Ce qui change côté serveur**

Légende : **[code]** = lu dans le dépôt, avec le fichier ; **[mémoire]** = ce que je sais sans l'avoir vérifié aujourd'hui, à contrôler dans la documentation de Google avant d'écrire quoi que ce soit au porteur.

**0. Un choix à faire avant tout le reste.** Deux façons de faire une « vraie application Android » donnent deux travaux serveur très différents.

- **A. Emballer la version Chrome (« Trusted Web Activity », TWA).** C'est une application Google Play qui ouvre `/jouer/` dans Chrome, plein écran, sans barre d'adresse.
  - [mémoire] Elle partage le stockage de Chrome et reçoit le message web par Chrome, qui le lui délègue.
  - Côté serveur, il ne reste presque que `assetlinks.json` : environ 1 à 2 jours.
  - Google ne lit pas le contenu du message : P-06 tient, comme aujourd'hui.
- **B. Une application Capacitor, comme sur l'iPhone.** [code] Le projet a Capacitor 8.5.3 et `@capacitor/push-notifications`, mais seulement `@capacitor/ios` (`jeu/package.json`).
  - Tout ce qui suit dans cette partie 1 sert cette voie : environ 7 à 10 jours côté serveur.

**Ma recommandation côté serveur : A.** C'est le moins de code nouveau, le moins de secrets et le moins de données chez Google. Elle tient aussi seule le passage de Chrome à l'application. Elle est à confronter à l'étude de Front-end, qui juge l'application elle-même.

Le détail de B, point par point.

**1.1 Le message de 18h par Firebase Cloud Messaging (FCM)**
- [code] Deux envoyeurs existent.
  - Apple (`apns.ts`) : HTTP/2, modules de Node seulement, durée de vie de 30 minutes, retrait sur 410, jamais de retrait en masse sur « BadDeviceToken ».
  - Le web (`message-web.ts`) : le seul hôte permis est `fcm.googleapis.com`, et le message est chiffré pour le seul navigateur (RFC 8291), donc Google ne peut pas le lire.
  - La file web est séparée de celle d'Apple : son propre verrou `envoi_web_un_par_soir` et ses ouvriers (`planificateur.ts`, lignes 44 à 50). Le déduplicage se fait par jeton.
- À ajouter :
  - un troisième envoyeur, `fcm.ts`, avec les seuls modules de Node, sans la grosse bibliothèque `firebase-admin` ;
  - une table `abonnement_android` (la migration ne fait qu'ajouter, comme le demande D-094 point 2) et une route `POST /api/abonnement/android` ;
  - une troisième file à part, avec son verrou par soir. Une panne de Google n'arrête qu'elle.
- [mémoire] Le fonctionnement de FCM HTTP v1 :
  - l'envoi se fait par `POST https://fcm.googleapis.com/v1/projects/{projet}/messages:send`, un appel par appareil (l'envoi groupé ancien a été retiré) ;
  - l'autorisation passe par un jeton OAuth d'une heure, obtenu avec un compte de service (signature RS256, portée `firebase.messaging`) ;
  - les réglages du message : `android.priority: HIGH`, `android.ttl: "1800s"` ;
  - les refus : 404 `UNREGISTERED` retire l'abonnement ; 400 `INVALID_ARGUMENT` et 403 `SENDER_ID_MISMATCH` ne retirent rien (un mauvais réglage effacerait tout, même prudence qu'avec Apple) ; 429 et 5xx se réessaient jusqu'à 18h30.
- Le pic de 18h : prendre le jeton OAuth vers 17h55, pas à 18h00 pile. Le quota [mémoire] est d'environ 600 000 messages par minute et par projet, très au-delà du besoin.
- La mesure « message reçu » (D-005 condition 2, D-066 point 4) :
  - [code] sur l'iPhone, l'extension appelle `POST /api/recu`, sans origine ;
  - [mémoire] sur Android, un message de type « notification » reçu en arrière-plan est affiché par le système sans passer par le code de l'application : aucun reçu ne serait compté ;
  - il faut donc un message de type « données », affiché par un service natif qui appelle `/api/recu`. Cela change la forme de l'envoi côté serveur. C'est à décider avec Front-end.
- À mettre à jour partout où les abonnements sont lus [code] : `planificateur.ts`, le message d'arrivée (`routes/cercles.ts` l. 768), `alerte.ts`, `emporter.ts` (l. 253), `restauration.ts` (rejeu des appareils), l'effacement, les listes fermées de `journal.ts`.

**1.2 La connexion Google depuis l'application**
- [code] Le flux actuel (`google.ts`, `connexion.ts`) :
  - le serveur mène tout l'échange, avec un client « web » (`GOOGLE_ID_CLIENT`, `GOOGLE_SECRET_CLIENT`), la seule portée `openid`, le retour par formulaire et PKCE ;
  - un compte d'organisation est refusé (revendication `hd`) ;
  - le jeton de Google n'est pas vérifié par signature, parce qu'il arrive directement de Google (lignes 14 à 16) ;
  - au retour, le serveur mène vers `elenchos://connexion#code=…`, ou vers `/jouer/connexion` quand l'état commence par « web- ».
- **Option B1 (recommandée) : le même flux, dans l'onglet de connexion de Chrome** (Custom Tab, ou « Auth Tab » [mémoire : Chrome 132 et suivants]).
  - Pas d'identifiant client Android, pas de nouvelle vérification de jeton.
  - Même politique que l'iPhone : rien de Google avant le toucher (P-10), l'identifiant seul (P-03).
  - Risque [mémoire] : Chrome peut bloquer un renvoi vers `elenchos://` qui ne suit pas directement un geste du joueur. À essayer sur un vrai téléphone.
- **Option B2 : Credential Manager (« Se connecter avec Google » natif).**
  - Il faut un identifiant client Android, lié au nom du paquet et aux empreintes SHA-1 de la clé de signature de Google Play et de la clé d'envoi.
  - Le serveur reçoit un jeton de l'application : il doit en vérifier la signature avec les clés publiques de Google, l'émetteur, l'application visée (`aud` = le client web), `azp`, le nonce et `hd`.
  - Environ 2 jours, et la feuille de Google montre les comptes du téléphone.
- [mémoire] L'identifiant `sub` de Google est le même pour un compte, quel que soit le client : un joueur connecté dans Chrome retrouve donc son compte dans l'application.

**1.3 Les liens d'invitation ouverts par l'application**
- [code] `association.ts` sert `/.well-known/apple-app-site-association` pour le seul chemin `/invitation`. Le paquet est `io.github.ppcrepin.elenchos` (`capacitor.config.json`). Sur Android, la page d'invitation mène aujourd'hui à `/jouer/#lien=…` (`CONTRAT.md`, C10).
- À ajouter : `GET /.well-known/assetlinks.json`, en `application/json`, en https, sans redirection. Son contenu : la relation `delegate_permission/common.handle_all_urls`, le paquet, et les empreintes SHA-256 (clé de signature de Google Play, plus la clé d'envoi pour les essais). Rien de secret. Sans ces réglages, l'adresse répond 404, comme pour Apple.
- [mémoire] Le filtre côté Android porte sur le chemin. Ce qui suit « # » arrive à l'application sans passer par le serveur : P-08 tient. Le fichier sert aussi à la voie A.
- Il est lié à l'hôte, aujourd'hui celui de Scalingo (D-194 point 5). Un changement de domaine (D-057) demande les deux fichiers et deux nouvelles fabrications.

**1.4 La reconnaissance de l'appareil**
- [code] Une seule origine est admise pour l'application, `capacitor://localhost` (`serveur.ts` l. 63 et 336). La porte web est `Elenchos-Porte: web`, refusée depuis l'origine de l'application (l. 365 à 369).
- [mémoire] Capacitor Android envoie `Origin: https://localhost`. Il faut :
  - l'admettre dans le contrôle CORS ;
  - passer `Contexte.porte` de `'web' | undefined` à `'web' | 'android' | undefined`, reconnu par l'origine.
- Chaque endroit qui teste la porte demande alors une décision pour Android [code] :
  - `voiesOffertes` : Apple est caché sur le web (`connexion.ts` l. 141 et 409) ;
  - `routes/entree.ts` l. 107 et 445, `routes/revelation.ts` l. 145, `routes/etat.ts` l. 50 ;
  - `POST /api/creer`, refusé sur le web (C11).
- L'application tirée d'un magasin devrait offrir « Créer mon cercle », comme D-077 point 1. C'est une décision de produit, pas la mienne.

**1.5 La version minimale pour deux applications**
- [code] Aujourd'hui, un seul entier, `FABRICATION_MINIMALE` (`config.ts` l. 276). Il est comparé à l'en-tête `Elenchos-Fabrication` (`serveur.ts` l. 372 à 380), renvoyé dans chaque réponse (l. 315 et 474), et écrit dans la page web (`porte-web.ts` l. 135).
- Les numéros d'Apple (28) et d'Android (le `versionCode`) sont indépendants. Recommandé : un réglage `FABRICATION_MINIMALE_ANDROID`, choisi selon la porte, et le bon nombre renvoyé à chaque appareil. Sinon, une application Android lirait le nombre de l'iPhone.
- L'autre voie, aligner les deux numérotations, est fragile : je la déconseille.

**2. Passer de Chrome à l'application sans perdre son compte**
- **Voie A** : [mémoire] l'application partage le stockage de Chrome pour cette adresse. La session et l'abonnement au message restent les mêmes : rien à faire, et pas de double message. À vérifier sur un vrai téléphone.
- **Voie B**, pour un joueur déjà connecté avec Google dans Chrome :
  - dans l'application, il touche « Continuer avec Google » et revient dans son compte [code : une identité déjà liée ramène au compte et y fond le joueur provisoire, D-194 point 1]. La session de Chrome reste valable.
  - Il recevrait alors deux messages à 18h, un par Chrome et un par l'application : le déduplicage se fait par jeton, et les deux jetons diffèrent.
  - Recommandé : quand l'application s'abonne, le serveur retire les abonnements web du même joueur. Le cas rare perdu : un second appareil Android dans Chrome. Les mots sont à faire par UX.
- **Voie B**, pour un joueur provisoire, pas encore connecté :
  - [code] le lien déjà servi répond `deja_servi` sur un autre appareil (`routes/entree.ts` l. 22). Il ne peut donc pas repartir du même lien dans l'application.
  - Recommandé : le faire se connecter dans Chrome d'abord.
  - L'autre voie, un lien de transfert à usage unique (10 minutes, gardé par son empreinte), coûte environ 1 jour : à ne faire que si le besoin se voit.

**3. Réglages, secrets et coûts (posés par le porteur, jamais leur valeur à l'équipe, D-048, D-102 point 3)**

Chez Scalingo :
- pour la voie A, seulement `ANDROID_EMPREINTES_SIGNATURE` (publique) ;
- pour la voie B :
  - `VOIE_ANDROID` : un interrupteur. Absent, le serveur fait exactement ce qu'il fait aujourd'hui (la « règle 0 » de D-094 point 2) ;
  - `FCM_COMPTE_SERVICE` : le fichier de clé du compte de service, collé tel quel. **Secret.** Avec la base, il permet d'envoyer un faux message « Elenchos » à tous les joueurs Android. Il entre au tableau « Si les données fuient », comme la clé VAPID (D-137 point 2) ;
  - `FABRICATION_MINIMALE_ANDROID` ;
  - `ANDROID_EMPREINTES_SIGNATURE` (publique) ;
  - peut-être `LIEN_GOOGLE_PLAY`, comme `LIEN_APP_STORE`, si UX veut l'afficher ;
  - aucun identifiant client Android avec l'option B1.

Chez Google, pour la voie B :
- un projet Firebase (offre gratuite « Spark »), avec l'application Android ; le fichier `google-services.json` va dans la fabrication ;
- restreindre sa clé d'interface dans Google Cloud : ce fichier finit dans l'application, et le dépôt est public ;
- activer l'interface « Firebase Cloud Messaging API (V1) » ;
- un compte de service dédié avec le seul rôle d'envoi FCM, et sa clé créée, puis effacée du PC une fois collée chez Scalingo ;
- [mémoire] une règle d'organisation peut interdire de créer la clé ; un Gmail personnel n'a pas d'organisation.

Dans la Play Console, pour les deux voies :
- le compte développeur, avec vérification d'identité ;
- la signature par Google Play ; la clé d'envoi est gardée par le porteur et posée dans les secrets de GitHub ;
- la fiche « Sécurité des données », la classification du contenu, le public visé, les instructions d'accès pour le relecteur (le lien de relecture de `lien-relecture.ts`).

Coûts [mémoire, à vérifier] :
- compte Google Play : environ 25 dollars, une fois (D-063 : l'accord du porteur d'abord) ;
- FCM et Firebase Spark : gratuits ;
- Scalingo : rien de plus ;
- fabrication Android : machine Linux de GitHub, gratuite pour un dépôt public.

**Le coût en temps, risque n°1** [mémoire] : un compte Play personnel créé après novembre 2023 doit faire un test fermé avec au moins 12 testeurs, inscrits pendant 14 jours de suite, avant de pouvoir publier. Cela vaut pour les deux voies. Si c'est bien le cas, il faut 12 Android dans l'entourage et au moins deux semaines.

**4. Confidentialité**
- **La page des données** (N6 et `/confidentialite`) gagne une partie « application » :
  - l'identifiant d'appareil chez Google (le jeton FCM), gardé tant que la session vit, effacé avec le compte ;
  - Google achemine et peut lire le texte du message, un texte fixe sans rien de personnel (P-05), comme Apple sur l'iPhone. P-06 ne tient pas pour cette voie ;
  - Google sait qu'Elenchos est installé.
  - Le titre ne doit pas nommer Android : Apple lit cette page (D-094 point 2, `CONTRAT.md` C10, D-175). Juridique écrit, et le registre est à compléter.
- **La fiche « Sécurité des données »** de Google Play. Ma proposition, à trancher par Juridique [mémoire pour les catégories de Google] :
  - déclarées « collectées », sans partage : un prestataire qui agit pour nous n'est pas un partage ;
  - les identifiants de l'utilisateur ;
  - « opinions politiques ou religieuses » (les réponses) ;
  - les interactions dans l'application (les comptes de D-066, sauf refus) ;
  - les autres contenus créés par l'utilisateur (la raison écrite, quand elle sera en service) ;
  - les identifiants d'appareil (le jeton FCM) ;
  - le pseudo (« nom » chez Google ?) et les contacts (le graphe social, comme Apple, D-194), à trancher aussi ;
  - chiffré pendant le transfert : oui ; effacement possible : oui.
- **Une adresse web pour demander l'effacement du compte** [mémoire] : Google Play l'exige en dehors de l'application. La page publique peut porter cette partie.
- **Les données qui passent par Google** :
  - voie A : rien de plus qu'aujourd'hui dans Chrome ;
  - voie B : la connexion (déjà le cas), le jeton FCM, l'identifiant d'installation Firebase, le texte et l'heure du message, l'installation.
  - Condition P-10 : couper l'initialisation automatique de FCM [mémoire : elle tire un jeton au démarrage], aucune mesure d'audience de Firebase ni outil de rapport d'erreurs, et le jeton demandé seulement au toucher de « Recevoir le message de 18h ». À contrôler en écoutant le trafic d'un vrai téléphone.
- **Lignes rouges (§9)**. Une contrainte à vérifier par un test : le contenu envoyé à Google ne contient que l'une des six formes de `MESSAGES_18H` et le numéro d'envoi, jamais un mot d'un cercle (« rien ne sort du cercle »). Aucun agrégat nouveau ; les statistiques de la Play Console ne sont vues que du porteur.

**5. Effort, risques, décisions touchées**

Effort côté serveur, revues comprises, hors application :
- voie A : 1 à 2 jours ;
- voie B :
  - envoyeur FCM : 2 jours ;
  - table, route, file, et les cinq modules qui lisent les abonnements : 2 à 3 jours ;
  - la porte Android, CORS et la double version minimale : 1 jour ;
  - la connexion : 0,5 jour (B1) ou 2 jours (B2) ;
  - `assetlinks.json` : 0,5 jour ;
  - au total, 7 à 10 jours.
- Rien ne part en ligne avant la réponse d'Apple (D-163, D-181 point 6). `main` reste bon à mettre en ligne pour l'iPhone, avec le réglage absent (D-094 point 2).

Risques :
- le test fermé de 14 jours ;
- le double message à 18h ;
- le renvoi de Google vers l'application (B1) ;
- aucune mesure « reçu » sur Android si le message est de type « notification » ;
- FCM qui parle à Google avant le toucher ;
- les économies de batterie de certains fabricants, qui retardent les messages ;
- le changement de domaine ;
- deux versions minimales à tenir pour un porteur qui a trouvé le réglage d'alerte « trop compliqué » (D-189) ;
- [mémoire, pour Juridique] une règle de Google Play sur les applications qui donnent des informations publiques (mention de la source, sans lien avec l'institution) ;
- [mémoire, voie A] des critères de qualité de Chrome, comme l'ouverture hors ligne.

**Décisions antérieures touchées**
- **D-094** : « une application Android sur Google Play » était une option non retenue ; il faut une nouvelle décision du porteur. Le point 2 (garde-fous, `natif.js` inchangé) est à reprendre. Le point 3 (exception à D-077 point 1, limitée au navigateur) ne couvre pas un magasin : avec la voie A, il faut le lever ou prévoir une entrée pour le relecteur ; avec la voie B, D-077 point 1 s'appliquerait.
- **D-005** : la phase 2 et sa condition 2 (mesurer « reçu »).
- **D-054 point 3** et **D-077 point 2** : « l'iPhone seulement » s'étend.
- **D-099** : la voie A dépend de Chrome, ce qui est cohérent.
- **D-063** : 25 dollars.
- **D-048**, **D-102 point 3** et **D-137 point 2** : les secrets et la page des fuites.
- **D-175**, **D-094 point 2** et C10 : la page des données, sans nommer Android.
- **D-061 / P-03**, **P-05**, **P-06**, **P-10**, **D-043 point 3** : Juridique doit dire si ce point couvre un message que Google peut lire.
- **D-066 point 4**.
- **D-145**, **D-189 point 4** et **D-126 point 5 e** : la version minimale en double.
- **D-057** : le domaine.
- **D-035**, **D-057 point 3** et **D-147** : Google seul sur Android jusqu'à l'e-mail.
- **D-094 point 4**, **D-075 point 1** et **D-083 point 3** : les jours de travail seraient pris sur les mises à jour d'après la sortie (hypothèse).

**Si l'orchestrateur veut poser le choix au porteur (QCM « Android »)**
- « Emballer la version Chrome » (Recommandé) : le jeu qui tourne déjà, sur Google Play ; le joueur garde son compte sans rien faire ; 1 à 2 jours côté serveur.
- « Comme l'application iPhone » : plus proche de l'iPhone ; 7 à 10 jours côté serveur ; chaque joueur de Chrome se reconnecte une fois.

**Limites et doutes**
- Tout ce qui est marqué [mémoire] est non vérifié aujourd'hui, en particulier : l'origine `https://localhost`, le partage du stockage par la voie A, la règle des 12 testeurs sur 14 jours, les 25 dollars, l'adresse d'effacement, les catégories de la fiche, l'initialisation automatique de FCM.
- J'ai lu `decisions.md` par parties (D-001 à D-005, D-094, D-141, D-189 à D-194, D-063, D-077, D-083, D-098, D-099, D-102, D-108) et le §9 de `projet.md`, pas ces deux fichiers en entier.
- Rien n'est essayé. À tester sur de vrais téléphones Android (celui du porteur, puis 2 ou 3 proches) :
  - le lien d'invitation qui ouvre l'application ;
  - le retour de Google ;
  - la session gardée (voie A) ;
  - un seul message à 18h ;
  - le reçu compté ;
  - l'arrivée sur un téléphone Xiaomi ou Samsung en économie de batterie.

Fichiers lus : `jeu/src/serveur/config.ts`, `serveur.ts`, `google.ts`, `connexion.ts`, `association.ts`, `porte-web.ts`, `apns.ts`, `message-web.ts`, `planificateur.ts`, `routes/message.ts` (tous sous `jeu/src/serveur/`), `jeu/capacitor.config.json`, `jeu/package.json`, `jeu/CONTRAT.md` (C10, C11).
