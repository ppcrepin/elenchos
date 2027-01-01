<!-- Front-end, 1er janvier 2027 : une application Android sur Google Play, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Ce qu'on réutilise**

Légende. [lu] : lu aujourd'hui dans le dépôt. [mémoire] : ce que je sais d'Android et de Google Play, sans l'avoir vérifié aujourd'hui. Je n'ai ni accès au web ni outil pour lancer une commande.

**Le choix qui commande tout.** Il y a deux façons de faire une vraie application Android.
- **A. Emballer la porte web** (une « activité web de confiance », TWA) [mémoire]. C'est une petite application Android. Elle ouvre `https://<hôte>/jouer/` dans Chrome, en plein écran et sans barre d'adresse, dès que le serveur prouve qu'elle lui appartient (`/.well-known/assetlinks.json`). C'est la voie que Google recommande pour publier une application web sur le Play Store. Outils : Bubblewrap et `android-browser-helper`.
- **B. Capacitor Android**, le jumeau de l'application iPhone. C'est la voie que suppose le brief.
- **Je recommande A.** Elle reprend tel quel le jeu déjà en ligne dans Chrome, message de 18h compris. Elle ne touche à rien de l'application iPhone et garde la session des joueurs de Chrome. B double le travail natif, ajoute Firebase et casse la continuité des sessions.

**Réutilisé tel quel, dans les deux cas** [lu]
- Tous les écrans et les textes de `jeu/public/`.
- Le serveur et ses règles.
- La connexion Google du serveur, avec PKCE (`connexion.ts`, `google.ts`).
- Le lien de relecture (`jeu/outils/lien-relecture.ts`) : il peut servir aux relecteurs de Google comme à ceux d'Apple.
- Les icônes 192, 512 et masquable de `jeu/web/icones/`, et l'icône 1024 de l'iPhone comme source.
- La couleur de fond `#F2EEE8` (manifeste ; `FondLancement` sur iOS).

**Pièce par pièce (équivalents de `ElenchosNatif.swift`)**

| Pièce | A. Emballage de la porte web | B. Capacitor Android (à écrire) |
|---|---|---|
| Coquille | Projet Gradle généré une fois par Bubblewrap, dans un dossier à part. Aucun fichier de `jeu/public/` n'y est copié. | `@capacitor/android` 8.5.3, aligné sur `ios` [lu : `package.json`]. `cap add android` ; partie `android` de `capacitor.config.json` ; `app:copier` pour les deux plateformes. Bouton retour d'Android (`backButton`) et affichage bord à bord imposé [mémoire] : des changements dans `jeu/public/`, donc embarqués aussi dans l'iPhone. |
| Appareil, numéro de fabrication | Déjà fait : `natif-web.js` rend `android` et le numéro de la page [lu, l. 135 et 147]. | Méthode Kotlin `appareil` qui rend `android` et le `versionCode`. `natif.js` change : aujourd'hui, toute valeur inconnue y devient `iphone` [lu, l. 60]. |
| Rangement du jeton | Le stockage de Chrome pour l'adresse du jeu (`localStorage`, clé `elenchos.jeton`), comme aujourd'hui [lu, l. 17 et 39]. Pas de coffre matériel. C'est le niveau déjà accepté pour Chrome. | Une clé AES-GCM non exportable dans le Keystore d'Android, et le jeton chiffré rangé dans les préférences. Le tout est exclu des sauvegardes, comme `ThisDeviceOnly` sur iOS [lu, l. 303]. La bibliothèque `EncryptedSharedPreferences` est dépréciée [mémoire]. Différence avec l'iPhone : le jeton disparaît à la désinstallation [mémoire], alors que le trousseau d'iOS le garde (D-194). |
| Vérificateur | WebCrypto, déjà fait. | `SecureRandom` et SHA-256, en base64url. Trivial. |
| Apple | Aucun (`voies.apple` faux, C5) [lu]. | Aucun non plus. « Tout effacer » envoie `apple: null`, un chemin qui existe déjà [lu]. |
| Google | Déjà fait. La page entière va chez Google, qui la ramène à `/jouer/connexion#code=…` (C6) [lu]. | Un onglet Chrome (Custom Tab), parce que Google refuse les pages intégrées [lu, commentaire Swift l. 12]. Sur Android, n'importe quelle application peut déclarer le schéma `elenchos://` : PKCE protège le code, mais un retour par un lien `https` vérifié vaut mieux [mémoire]. Il faut alors changer le serveur (une adresse de retour de plus). Écartée pour l'instant : la feuille native de Google (Credential Manager). Elle demanderait un client Android chez Google et une route qui vérifie un jeton d'identité. |
| Message de 18h | Déjà fait : Web Push vers `fcm.googleapis.com`, avec `Urgency: high` [lu : `message-web.ts`, l. 250]. Chrome affiche les messages au nom de l'application (délégation des notifications) ; Android 13 et plus demande une autorisation, que la bibliothèque gère [mémoire]. | `@capacitor/push-notifications` passe sur Android par Firebase [mémoire]. Il faut un projet Firebase et `google-services.json`. Le jeton Firebase n'est pas hexadécimal : `natif.js` le refuserait (`^[0-9A-Fa-f]{16,400}$`) [lu, l. 229]. Il faut aussi un canal et une petite icône monochrome. Côté serveur : un nouvel envoyeur FCM v1, avec la clé d'un compte de service posée chez Scalingo (un secret de plus), une migration et une file à part. La mesure « reçu » demande du code natif. |
| Liens d'invitation | `assetlinks.json` servi par le serveur. Aujourd'hui, il ne sert que le fichier d'Apple (`association.ts`) [lu]. Un filtre vérifié sur `/invitation` et `/jouer/`. À vérifier : que la fin `#lien=…` survit au passage dans Chrome. | Le même `assetlinks.json` et le même filtre. L'écoute `appUrlOpen` existe déjà dans `natif.js` [lu, l. 262]. |
| Partage | Déjà fait : `navigator.share` de Chrome, avec le repli par copie [lu, l. 307]. | La page intégrée d'Android n'a pas `navigator.share` [mémoire]. Il faut une méthode Kotlin `partager` (la feuille de partage d'Android), sans accès aux contacts. |
| Origine des requêtes | Même adresse que le serveur : rien à changer. | Le serveur n'accepte que `capacitor://localhost` [lu : `serveur.ts`, l. 63]. Sur Android, l'origine est `https://localhost` [mémoire] : à ajouter. |
| Version minimale | La marque `elenchos-fabrication-web`, comme aujourd'hui. | `FABRICATION_MINIMALE` est un seul nombre [lu : `CONTRAT.md`, l. 116-118]. Il faut une règle par plateforme, et un écran de mise à jour qui mène au Play Store (mots d'UX). |
| Icône, écran de lancement | Dans les deux cas : une icône adaptative (le dessin sur fond `#F2EEE8`, marge de sécurité), une couche monochrome (icônes à thème d'Android 13), une petite icône de notification blanche, l'icône 512 × 512 de la fiche et une bannière 1024 × 500 [mémoire]. L'écran de lancement d'Android 12 et plus ne montre que l'icône sur une couleur [mémoire] : c'est cohérent avec l'iPhone. Travail de Direction artistique, le logo étant typographique (D-049, D-050). | Idem. |

**Ce que A demande en plus** :
- `assetlinks.json` derrière un réglage, sur le modèle de `VOIE_WEB` (règle 0).
- Une page hors ligne dans `sw.js`, qui n'a aujourd'hui aucun gestionnaire de réseau [lu]. Sans elle, la page d'erreur de Chrome s'affiche dans l'application.
- Les mots de la page d'invitation sur Android (UX).
- Forcer Chrome dans le lanceur si le navigateur par défaut est un autre (D-099).
- Le cas « Créer mon cercle » (partie 5).

La proposition d'ajouter l'icône se cache sans doute d'elle-même : la porte teste `display-mode: standalone` [lu, l. 578], à vérifier.

**2. Les joueurs déjà dans Chrome**

- **Avec A**
  - L'application tourne dans Chrome et partage son stockage pour l'adresse du jeu [mémoire]. Même jeton, même abonnement : le joueur installe et se retrouve connecté, sans rien refaire.
  - À vérifier en premier sur un vrai téléphone : sous Android 13 et plus, l'autorisation des notifications passe à l'application. Le joueur devra peut-être la redonner une fois.
  - Celui qui a déjà posé l'icône de Chrome aura deux icônes. UX dit s'il faut retirer l'ancienne. Le manifeste peut désigner l'application du Play Store (`related_applications`) [mémoire].
  - La phrase de « Me déconnecter » (« Sur ce téléphone… », D-109) reste vraie, puisque le stockage est commun.
- **Avec B**
  - Le stockage n'est pas partagé. Le joueur se reconnecte une fois avec Google dans l'application. Une identité Google déjà liée ramène dans le même compte [lu : D-193 point 5 bis].
  - Sur la porte, tous les comptes sont Google : Apple y est éteint et l'e-mail n'existe pas encore [lu].
  - Un joueur encore provisoire (défi joué, sans compte) doit finir dans Chrome, sinon ses réponses d'entrée restent 7 jours sur le serveur, puis partent (D-061).
  - Deux sessions sur le même téléphone, Chrome et l'application, donnent deux messages de 18h. La phrase de D-109 devient fausse. Il faut une règle de Back-end et des mots d'UX.
- **La porte web reste ouverte : je le recommande dans les deux cas.**
  - L'invité joue son défi tout de suite, sans rien installer (l'esprit de D-005).
  - Elle sert aussi ceux qui refusent le Play Store.
  - Avec A, c'est le même code. Avec B, c'est un second chemin Android à entretenir.

**3. Jusqu'au Play Store, côté fabrication**

- **Sans Mac : oui.** Android se fabrique sur Linux [mémoire].
- **Ici, dans ce conteneur**
  - Ce que j'ai vu : un JDK 21 (`/usr/lib/jvm/java-21-openjdk-amd64`) et Gradle 8.14.9 (`/opt/gradle-8.14.9`). Aucun SDK Android dans les emplacements habituels (`/opt/android*`, `/usr/lib/android-sdk`, `/usr/local`, `/root/Android*`).
  - Fabriquer ici demanderait d'installer le SDK et de joindre les dépôts Maven de Google. Le réseau de l'équipe filtre déjà des adresses : il ne joint pas celle du jeu (D-175 point 5). Je ne l'ai pas essayé.
  - Même si cela marche, la version signée ne doit pas se faire ici : la clé d'envoi serait sous les yeux des agents (D-048). Ici : au mieux une version de débogage et des tests.
- **La version signée** se fabrique sur une machine Linux de GitHub, gratuite pour un dépôt public [mémoire ; c'est déjà le cas des Mac, D-095]. La clé d'envoi est dans les secrets de GitHub, comme les clés d'Apple [lu : `app-testflight.yml`].
- **Signature** [mémoire]
  - Pour une nouvelle application, le format est un paquet AAB et la signature par Google (Play App Signing).
  - L'équipe ne tient qu'une clé d'envoi. Perdue, Google la remplace en quelques jours.
  - Recommandé : elle naît chez le porteur, avec un outil guidé sur son PC (il faut Java), et va dans les secrets de GitHub ; il en garde une copie hors ligne. La créer dans l'équipe touche D-048 : c'est à lui de le dire.
  - `assetlinks.json` porte l'empreinte SHA-256 du certificat de Google et celle de la clé d'envoi. Ces empreintes sont publiques, pas des secrets : elles peuvent entrer dans le dépôt.
- **Envoi** : avec A, la coquille change rarement. Le porteur envoie l'AAB à la main, depuis GitHub. Avec B, chaque changement d'écran refait l'application : un compte de service pour l'API de Google deviendrait utile, avec un secret et des gestes de plus.
- **Tests sur un vrai téléphone**
  - Le porteur a un Android (D-194). Sa marque et sa version d'Android sont inconnues.
  - Installation par le test interne du Play Store : jusqu'à 100 personnes, disponible en quelques minutes, sans relecture [mémoire].
  - Ce qu'on essaie : le lien ouvre l'application ; la connexion Google ; le message de 18h arrive au nom de l'application ; le partage ; le hors ligne ; un passage avec TalkBack ; un écran de 360 px.
  - Un émulateur sur une machine Linux de GitHub est possible pour les captures [mémoire, à vérifier]. Pas ici.
- **Ce que le porteur fait sur Google Play** [mémoire, sauf mention]
  - Créer un compte développeur personnel : 25 $ une fois. Le prix est cité dans `docs/etape-5-choix.md` et dans les rapports Android de décembre [lu] ; à revoir sur la page de paiement (D-063).
  - Vérifier son identité (pièce d'identité, téléphone, e-mail). Un compte personnel neuf doit aussi prouver qu'il a un vrai téléphone Android, par l'application Play Console. Cela prend quelques jours.
  - Le nom du développeur et une adresse de contact sont publics : son adresse personnelle, par D-076 point 4. Il déclare ne pas être un professionnel au sens du DSA (D-076 point 3).
  - Créer l'application. Le nom du paquet est définitif : `io.github.ppcrepin.elenchos`, comme sur iOS [lu].
  - La fiche : nom, description courte (80 signes), longue (4 000), icône, bannière, captures Android aux formats de Google. Les captures d'iPhone ne passeront sans doute pas telles quelles.
  - Le contenu de l'application :
    - l'adresse de la politique de confidentialité ;
    - la fiche de sécurité des données : les opinions politiques y ont une case, à remplir avec Juridique ;
    - un chemin d'effacement du compte dans l'application et une page web pour le demander ;
    - le questionnaire de classification (IARC) ;
    - le public visé (Juridique proposait « 16-17 ans » et « 18 ans et plus ») ;
    - aucune publicité ;
    - les consignes d'accès pour les relecteurs (le lien de relecture) ;
    - la France seule (D-077 point 10).
  - **Le test fermé.** Un compte personnel créé après le 13 novembre 2023 doit faire un test fermé avec au moins 12 testeurs, inscrits sans interruption pendant les 14 derniers jours (20 avant décembre 2024). Ensuite, il demande l'accès à la production, avec un questionnaire sur le test. Google répond en une semaine environ. Le test interne ne compte pas. La règle est aussi dans `android-juridique.md` et citée avec sa page d'aide dans `docs/etape-5-choix.md`, l. 500 [lu]. Un compte d'organisation y échappe, mais demande une structure et un numéro D-U-N-S : pas maintenant (D-042).
  - La publication reste son geste (D-102 point 3).

**4. Effort, risques, ordre**

**Effort (jours d'équipe, relectures comprises)**
- **A : 6 à 8 jours.**
  - Coquille et lanceur : 1.
  - Serveur (`assetlinks.json` derrière un réglage, tests) : 0,5 à 1.
  - Porte web (page hors ligne, invitation, création de cercle) : 1,5.
  - Fabrication sur GitHub : 1.
  - Tests et protocole du vrai téléphone : 1.
  - Juridique, UX et guides du porteur : 1 à 2.
  - Revue : 1.
- **B : 14 à 20 jours.**
  - Coquille : 1,5.
  - Module Kotlin : 2 à 3.
  - `natif.js` et sa garde pour l'iPhone : 1.
  - Firebase et l'envoyeur FCM v1 côté serveur : 4 à 5.
  - Origine, version minimale et retour de Google : 1.
  - Passage des joueurs de Chrome : 1.
  - Fabrication : 1.
  - Tests : 2.
  - Juridique (le SDK Firebase) et revues : 2.
  - C'est plus que les 8 à 10 jours donnés le 22 décembre pour un test interne seul. J'y ajoute le passage des joueurs, la publication, le retour de Google par un lien vérifié et la mesure « reçu ».

**Calendrier.** Pour A, le code n'est pas le chemin critique : ce sont les délais de Google. Vérification du compte (quelques jours), puis 14 jours de test fermé, puis environ une semaine pour l'accès à la production, puis la relecture. Cela fait **4 à 6 semaines après l'ouverture du compte**, si les 12 testeurs sont trouvés vite.

**Risques de A**
- L'autorisation des notifications passe de Chrome à l'application : à essayer d'abord.
- Le navigateur par défaut n'est pas Chrome (Samsung) : il faut alors forcer Chrome, peut-être 0,5 jour de code.
- La fin `#lien=` doit survivre au passage.
- Deux icônes pour ceux qui ont déjà celle de Chrome.
- Le jeton est moins protégé que dans un coffre matériel (niveau actuel de Chrome).
- La règle de Google sur les applications qui ne seraient qu'un site : risque faible pour un jeu complet [mémoire].

**Risques de B** : Firebase et sa déclaration, un secret de plus, l'envoyeur neuf, les doubles messages, une application de plus à refaire à chaque version.

**Risque commun : le nom de domaine.** L'application, ses liens et le stockage de Chrome sont liés à l'adresse (`elenchos.osc-fr1.scalingo.io`). Si `elenchos.fr` doit venir (D-057 point 2, D-060 point 2), mieux vaut avant la publication sur Android. Après, il faudra une nouvelle version et une reconnexion.

**Risque commun : les 12 testeurs.** Il faut 12 vraies personnes avec un Android, pendant 14 jours. Les proches ont déjà eu du mal avec TestFlight (D-098).

**Ordre par rapport à la V2 iPhone**
1. **Maintenant, pendant la relecture d'Apple.** Rien ne part en ligne (D-163, D-181 point 6). Le porteur tranche et, s'il le veut, ouvre le compte (25 $) : c'est ce qui lance les délais de Google. L'équipe construit la coquille et la fabrication, et écrit le code du serveur sans le mettre en ligne.
2. **Après la réponse d'Apple.** Le serveur part avec `assetlinks.json` ; test interne sur le téléphone du porteur.
3. **Puis le test fermé de 14 jours, en parallèle de la V2 iPhone** (fin janvier, D-142 point 6, D-147). A ne touche pas à l'application iPhone et reçoit les nouveautés de la V2 par la mise en ligne du serveur.
4. **Production vers la mi-février.** C'est une hypothèse, à rapprocher de la surcouche présidentielle (§11.7).

Avec B, il faut le faire après l'envoi de la V2 à Apple : B change `natif.js`, `package.json` et `capacitor.config.json`, que la fabrication iOS utilise. La production viendrait vers mars.

**5. Décisions touchées ; ce qui revient au porteur**

**Décisions touchées**
- **D-054 point 3** (« pas de compte Google Play ») : tombe.
- **D-005**, tel que D-054 l'a modifié (l'App Store seul) : les deux boutiques reviennent, pas en même temps ; le §11.8 suit.
- **D-094 point 1** : tient, et la porte web reste ouverte. Point 2 (règle 0) : appliqué.
- **D-094 point 3** (pas de « Créer mon cercle » dans le navigateur, ratifié par D-105 point 1) : entre en conflit avec le Play Store. Sans création de cercle, quelqu'un qui télécharge ne peut rien faire, et Google refuserait sans doute, comme le disait D-077 point 1 pour Apple. Avec A, il faut distinguer l'application de Chrome (fragile) ou lever l'exception pour toute la porte web. Juridique d'abord, puis le porteur.
- **D-099** : A doit tourner dans Chrome.
- **D-109** : tient avec A ; sa phrase devient fausse avec B.
- **D-035 et D-057 point 3** : pas d'Apple sur Android, et l'e-mail quand D-147 viendra.
- **D-043 point 3 et P-12** : l'acheminement par Google est déjà admis ; B ajoute le SDK Firebase, à relire par Juridique.
- **D-076 points 1, 3 et 4, D-077 point 10** : à reporter sur Google Play.
- **D-163** : la page publique que lit Apple ne doit pas nommer Android (règle 2.3.10, D-175) ; les lignes sur Google Play passent par Juridique.
- **D-057 point 2 et D-060 point 2** : le domaine, avant la publication.
- **D-195 point 4** : appliquée.

**Ce qui revient au porteur** (D-063, D-048, D-102 point 3)
- Le choix entre A et B.
- La dépense de 25 $.
- L'ouverture et la vérification du compte, avec sa pièce d'identité et son téléphone Android.
- La clé d'envoi : chez lui ou dans l'équipe.
- La fiche, la sécurité des données, la classification et le public visé, remplis avec nos textes.
- L'envoi du premier AAB et la lecture de l'empreinte de signature.
- Le recrutement des 12 testeurs et leurs adresses.
- La demande d'accès à la production.
- La publication.
- Le domaine, s'il doit venir avant.

**QCM proposé** (après un message seul, sans codes, D-082)
- « Comment faire l'application Android ? »
  - « L'emballage de la version Chrome (Recommandé) » : le jeu qui tourne déjà sur Android, sans rien changer à l'iPhone, et les joueurs de Chrome gardent leur compte.
  - « Une application comme celle de l'iPhone » : environ trois semaines de travail de plus, avec un service de Google en plus pour le message de 18h.
  - « Rester dans Chrome pour l'instant » : rien à payer, rien à faire ; pas de présence sur le Play Store.
- « Ouvrir le compte Google Play maintenant (25 $, une fois) ? »
  - « Oui, maintenant (Recommandé) » : les délais de Google, environ trois à quatre semaines, commencent tout de suite.
  - « Après la réponse d'Apple » : rien ne se paie avant, mais la sortie sur Android recule d'autant.

**Limites et doutes**

- Tous les faits [mémoire] sont à vérifier sur les pages de Google avant le message au porteur : prix, test fermé, preuve du téléphone, cibles de version d'Android, délais, délégation des notifications, choix du navigateur dans le lanceur, règle sur les applications qui ne seraient qu'un site. Je n'ai pas eu accès au web.
- Rien n'a été essayé : ni fabrication, ni émulateur, ni téléphone. Personne dans l'équipe n'a d'Android ; le premier vrai essai se fera sur le téléphone du porteur.
- Mes jours sont des estimations. Back-end doit donner les siens pour le serveur (`assetlinks.json` en A ; FCM v1 en B).
- À tester avec de vraies personnes :
  - le message de 18h arrive-t-il au nom de l'application après l'installation, faut-il redonner l'accord ;
  - les économiseurs de batterie de certaines marques ;
  - combien de joueurs de Chrome installent l'application, et combien restent dans Chrome ;
  - si le message au nom de l'application est compris ;
  - si 12 proches restent inscrits 14 jours.
- Les mots (invitation, deux icônes, mise à jour) viennent d'UX ; je n'en ai écrit aucun.

**Fichiers lus** :
- `.claude/agents/frontend.md`
- `CLAUDE.md`
- `docs/decisions.md` : en-tête, D-005, D-035, D-043, D-054 à D-064, D-076, D-077, D-094 à D-109, D-124, D-141, D-147, D-175, D-190 à D-195
- `docs/projet.md` (§9, §11)
- `docs/vision.md`
- `docs/etape-6/android-construction.md`
- `docs/etape-6/rapports/android-frontend.md`
- `jeu/capacitor.config.json`
- `jeu/package.json`
- `jeu/ios/App/App/ElenchosNatif.swift`
- `jeu/ios/App/App/AppDelegate.swift`
- `jeu/ios/App/App/App.entitlements`
- `jeu/public/natif.js`
- `jeu/web/natif-web.js` (extraits)
- `jeu/web/manifest.webmanifest`
- `jeu/DECISIONS-TECHNIQUES.md` (partie 6)
- par recherche : `jeu/CONTRAT.md`, `jeu/src/serveur/serveur.ts`, `jeu/src/serveur/message-web.ts`, `jeu/src/serveur/association.ts`, `.github/workflows/app-testflight.yml`

Rien n'a été écrit. Aucun fichier interdit n'a été ouvert.
