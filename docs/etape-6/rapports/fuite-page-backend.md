<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La page « Si les données fuient » : l'avis de Back-end

J'ai lu le code de `jeu/`, qui est l'état de `main`. `restauration.ts` et `alerte.ts` en sont absents, ce qui va avec la version en ligne `077b7c0`. **Le code de l'intégration 3 me manque** : `restauration.ts`, `alerte.ts`, et `config.ts` à `11e8f21`. Sur ces points, je m'appuie sur des documents. Je le dis à chaque fois.

## 1. Les secrets que le tableau ne nomme pas

Tous les réglages lus par le code en ligne passent par `lireConfig` (`config.ts`). Trois autres sont lus ailleurs, et aucun n'est un secret : `PREMIER_JOUR`, `FICHIER_TEXTES` (`textes.ts`) et `LIEN_APP_STORE` (`pages.ts`). Les outils lancés chez Scalingo (`lien-coupure.ts` et les autres) passent eux aussi par `lireConfig`.

- **`VAPID_CLE_PRIVEE` manque au tableau.** Elle est lue dès que `VOIE_WEB` vaut `oui` (`config.ts`, l. 325 à 337), ce qui est le cas en ligne.
  - **Ce qu'elle permet.** La base garde, pour chaque abonnement de Chrome, de quoi envoyer un message : le chemin et les deux clés du navigateur (`message.ts`, l. 63 à 69). Le service worker affiche le titre et le texte qu'on lui envoie, jusqu'à 300 signes (`web/sw.js`, l. 97 à 117). Un toucher n'ouvre que `/jouer/`.
  - Sans la base, la clé seule n'ouvre rien. Avec la base, elle permet d'envoyer un faux message « Elenchos » à chaque joueur de Chrome.
  - **Ce qui casse si on la change.** Chaque navigateur reste abonné avec l'ancienne clé publique. À la prochaine ouverture du jeu, la page voit que la clé a changé : elle retire l'ancien abonnement, en prend un neuf et l'envoie au serveur, sans rien demander au joueur (`web/natif-web.js`, l. 433 à 438 ; `app.js`, l. 187 et 640 à 658). Le guide le dit aussi : « votre père n'aurait qu'à rouvrir le jeu une fois ».
  - Il n'existe pas de révocation, comme chez Apple. Tant qu'un joueur n'a pas rouvert le jeu, l'ancienne clé, avec la base, peut encore lui écrire.
- **`SCALEWAY_CLE_SECRETE`** n'est lue que si `VOIE_EMAIL` vaut `allumee` (`config.ts`, l. 305 à 322). La voie e-mail reste éteinte jusqu'au domaine (D-060 point 2). Il faudra lui ajouter une ligne ce jour-là, pas aujourd'hui.

**La ligne à ajouter** au tableau, après `GOOGLE_SECRET_CLIENT` :

> | `VAPID_CLE_PRIVEE`, avec `VAPID_CLE_PUBLIQUE` | Seule, elle n'ouvre rien. Avec la base, elle permet d'envoyer un faux message « Elenchos » aux joueurs de Chrome. Chez Scalingo, **Environment** ▲ : supprimez les deux réglages `VAPID_…`, puis **Restart** ▲. Suivez ensuite le guide « Allumer la version navigateur », étapes 2 à 4 : deux clés neuves sur `/preparer-message`, jamais sur `/preparer`. C'est l'exception à son « Ne créez pas d'autres clés ». Remplacez l'ancien fichier `elenchos-message-navigateur.txt`, et sa copie sur la clé USB. | Pas de message de 18h dans Chrome avant les clés neuves. Ensuite, chaque joueur de Chrome le retrouve dès qu'il rouvre le jeu, sans rien toucher. Jusque-là, qui a l'ancienne clé et la base peut encore lui écrire. L'iPhone ne change pas. |

D'après `coupure.ts` (l. 25), la coupure ne ferme que `/api/`. `/preparer-message` devrait donc s'ouvrir quand le jeu est coupé. Je ne l'ai pas essayé.

## 2. Supprimer les sessions

### a. Par où, aujourd'hui

Ni l'un ni l'autre tel quel. **Aucun chemin sûr n'existe sans une mise en ligne.**

- **Une ligne `scalingo run`** ne lance que du code déjà en ligne, et `toutDeconnecter` n'y est pas (rapport de Juridique, fait 5).
- **Une ligne SQL tapée dans la console de la base : à écarter.**
  - La table `session` est sous `FORCE ROW LEVEL SECURITY` (`0002-cloisonnement.sql`, l. 329 à 337). Depuis une console, le module vaut `aucun` (`module_courant`, l. 28 à 37).
  - Un `DELETE FROM session;` ne supprimerait donc rien, et répondrait « DELETE 0 ». Le porteur croirait que c'est fait.
  - Pour qu'il marche, il faut déclarer le module du ménage. Celui-ci peut effacer toutes les tables des joueurs (l. 344 à 355) : une faute de frappe efface des comptes.
  - C'est aussi contraire à D-048 et à D-120 point 2.
  - Même objection pour un `node -e` tapé à la main.
- **Un effacement lancé au démarrage du serveur : à écarter.** Il est irréversible, il est caché dans une mise en ligne, et il rejouerait à chaque redémarrage.

**Ce que je recommande pour plus tard**, si l'on garde ce geste : un petit outil, par exemple `outils/tout-deconnecter.ts` (nom provisoire). Il entre dans une mise en ligne. Le porteur le lance comme le lien de coupure :
`.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/tout-deconnecter.ts"`

- Ce qu'il fait : un seul `DELETE FROM session`, sous le module du ménage, dans une transaction. Les abonnements partent avec les sessions, d'Apple comme de Chrome (`0001-tables.sql`, l. 416 ; `0012-porte-web.sql`, l. 39).
- Il demande une confirmation.
- Il n'affiche que des comptes nommés, que le porteur note au registre sans nous les envoyer (D-126 point 4 f).
- Relancé, il supprime 0 : on peut le relancer sans danger.
- Un test sur une base d'essai vérifie qu'il ne touche ni aux comptes ni aux réponses.
- Coût : celui d'une commande chez Scalingo, 0 € pendant l'essai gratuit, moins d'un centime ensuite (partie 6 de la page). Il enveloppe `toutDeconnecter`, déjà construit et relu, donc peu de travail.
- Il ne change pas le calcul du portrait : la fenêtre du dimanche ne le concerne pas (D-126 point 5 e). Sa mise en ligne demande l'« allez-y » du porteur (D-075, D-102 point 2).

### b. Ce qu'il faut écrire au porteur d'ici là

**Rouvrir sans supprimer (recommandé).** Supprimer les sessions ne protège de rien de plus contre l'intrus.

- Une fois `SECRET_SESSION` changé, le serveur calcule l'empreinte de chaque jeton avec la nouvelle clé (`serveur.ts`, l. 329 à 331 ; `sessions.ts`, l. 63 à 71). Aucune ancienne ligne ne peut plus correspondre : toutes les anciennes sessions sont mortes.
- Les lignes qui restent ne font qu'une chose : le message de 18h part encore vers les anciens appareils. L'envoi ne lit ni la session ni le secret (`planificateur.ts`, l. 226 à 234 et 280 à 288).
- Le ménage efface ces sessions au plus tard 30 jours après (`menage.ts`, l. 57).
- Garder le jeu coupé jusqu'à ce que l'outil existe coûterait un à deux jours de jeu arrêté (écrire, relire, mettre en ligne), sans aucun gain de sécurité.
- Rouvrir sans supprimer n'efface rien. La décision d'effacer qui reviendrait au porteur (D-117 point 7 a, D-120) ne se pose donc pas.

**Le seul vrai défaut.** Sur un iPhone, un joueur se reconnecte puis touche « Me déconnecter ». L'ancienne ligne porte le même jeton d'appareil : le message de 18h continue sur cet iPhone, jusqu'à 30 jours. Dans Chrome, ce défaut n'existe pas. « Me déconnecter » retire l'abonnement du navigateur (`app.js`, l. 376 à 382), Google refuse ensuite l'ancienne adresse, et la ligne est retirée au premier envoi (`message-web.ts`, l. 262).

**Texte proposé pour la ligne `SECRET_SESSION`.**

- Colonne « Comment » : remplacer « **Puis supprimez les sessions** … et son coût. » par :
  > Une fois la clé changée, les anciennes sessions n'ouvrent plus rien : rouvrez le jeu sans les supprimer. Elles partent d'elles-mêmes en 30 jours au plus. D'ici là, le message de 18h part encore vers les anciens appareils : c'est lui qui portera l'avis aux joueurs (partie 4).
- Colonne « Ce qui casse » : remplacer « Sessions supprimées, plus personne ne reçoit… de la partie 4. » par :
  > Le message de 18h continue, même vers un appareil déconnecté ; le toucher ramène à l'accueil. Sur un iPhone, il continue aussi après « Me déconnecter », jusqu'à 30 jours.
- Partie 4, point 2 : retirer « Si les sessions ont été supprimées (…), il n'atteint que ceux qui se sont reconnectés depuis ».
- Limites : retirer « la suppression des sessions (aucune commande encore) ».

## 3. Après une reconnexion

**Oui, l'appareil se réabonne seul**, sur l'iPhone comme dans Chrome, si l'accord pour les notifications est toujours donné. Il faut seulement que le joueur se reconnecte lui-même, avec Apple ou Google.

- La connexion remet l'abonnement à zéro (`app.js`, l. 333 à 335). La relecture de l'état appelle ensuite `preparerMessage` (l. 187).
- Celle-ci lit l'accord sans rien demander (`natif.js`, l. 199 à 201, `checkPermissions`), puis renvoie le jeton d'appareil (`app.js`, l. 263 à 272 et 293 à 310).
- Dans Chrome, la page reprend l'abonnement que le navigateur a déjà, s'il a la même clé (`natif-web.js`, l. 433 à 438).

**Deux messages par soir : non.**

- Apple : l'envoi choisit une seule ligne par jeton d'appareil (`DISTINCT ON (a.jeton)`). Il saute aussi tout jeton qui a déjà reçu son envoi ce soir-là, quelle que soit la ligne (`planificateur.ts`, l. 226 à 234).
- Chrome : la même règle s'applique au chemin chez Google (l. 280 à 288).
- Le message d'arrivée suit la même règle (`routes/cercles.ts`, l. 619 et 652).
- Si le jeton a changé (application réinstallée), Apple refuse l'ancien, et sa ligne est retirée (planificateur, l. 16 et 269).

## 4. L'ordre : l'avis aux joueurs, puis la suppression, ou ne pas supprimer

**Mon avis technique : l'avis par le message de 18h d'abord.** Ensuite, supprimer, ou laisser le ménage le faire.

- Avant toute suppression, l'avis atteint tous les appareils encore abonnés, même déconnectés : l'envoi ne lit pas la session. Après, il n'atteint que ceux qui se sont reconnectés.
- La suppression n'apporte rien contre l'intrus (point 2 b). La faire d'abord prive l'avis de ses destinataires, pour aucun gain.
- Les deux demandent du code neuf en ligne : l'avis (partie 4, point 2) et l'outil. Ils peuvent partir dans la même mise en ligne. L'ordre ensuite : rouvrir, envoyer l'avis le soir même, puis, si l'on veut, supprimer.

**Un fait pour Juridique**, qui recommande de supprimer et de compter sur la communication publique (art. 34.3.c). Si je me souviens bien de l'article, il admet la communication publique quand prévenir chacun demanderait des efforts disproportionnés. Or le canal individuel existe et ne coûte rien, tant qu'on ne supprime pas. Ce n'est pas à moi d'en tirer la conclusion juridique.

**Un seul cas où la suppression sert :** si la base elle-même a pu être modifiée (la ligne du mot de passe de la base). Un intrus aurait alors pu rattacher son propre appareil à une session. Même dans ce cas, je supprimerais après l'avis : ce message n'est qu'un des six textes fixes.

## 5. `ALERTE_PORTEUR`

Je n'ai pas ce code : `alerte.ts` et `config.ts` à `11e8f21` manquent. Ce qui suit vient du plan de Back-end (`rapports/alerte-porteur-menage-backend.md`, l. 36 à 43) et de D-126 point 8. Ce plan est fait pour cela, mais je n'ai pas vérifié que le code le suit.

- **Sa valeur** : l'instant où le compte du porteur a été créé, au millième de seconde. Elle ne sert qu'à trouver le compte qui reçoit un texte fixe, sous le rôle du ménage. Avec zéro ou deux comptes trouvés, rien ne part.
- **Si elle fuit, elle n'ouvre rien.** Elle ne connecte personne, n'ouvre aucune session et ne lit rien. Il n'y a rien à changer, et elle ne peut d'ailleurs pas changer : c'est un fait du compte.
- **Ce n'est pas un secret d'accès, mais une donnée du porteur.** Avec une copie de la base, elle désigne son compte parmi les autres : son pseudo, ses cercles, et ses réponses si `CLE_REPONSES` est partie aussi.
- Seul le compte Scalingo permet de la changer. C'est déjà la ligne du geste 5.
- **Proposé, pour la liste « À laisser tels quels »** :
  > `ALERTE_PORTEUR` n'est pas un secret non plus : il n'ouvre rien. Mais il désigne votre compte : ne l'envoyez jamais, ni à nous ni ailleurs.

  Cela applique D-126 point 8 : sa valeur ne va ni au dépôt, ni à l'équipe.
- **À vérifier à la revue de l'intégration 3** : la valeur ne sert qu'à chercher le compte par sa date de création. Elle n'est jamais écrite au journal, et aucune adresse du serveur ne la renvoie.

## Décisions antérieures touchées

- **D-126, « À aligner », dernière puce**, et la note du dixième tour (`lot7-serveur-tour10-construit.md`, partie 5 : « il faut aussi supprimer les sessions »). Ma proposition des points 2 b et 4 remplace l'étape « supprimer les sessions avant de rouvrir » par « rouvrir sans supprimer ; supprimer seulement après l'avis, si l'on veut ». La note n'était pas une décision ; le point d'alignement en suit une, prise par délégation.
- **Tiennent** :
  - D-078 point 2 (l'avis par le message de 18h), qui y gagne ses destinataires ;
  - D-048 et D-120 point 2 (aucune ligne SQL à la main ; le porteur lance l'outil) ;
  - D-117 point 7 a et la lecture de D-120 : rien n'est effacé, donc aucune décision du porteur n'est demandée tant qu'on ne supprime pas ;
  - D-126 point 5 e (non concerné) et point 8 (appliqué) ;
  - D-075 et D-102 point 2, pour la mise en ligne de l'outil.

## Limites

- **Le code de l'intégration 3 me manque** (`restauration.ts`, `alerte.ts`, `config.ts` à `11e8f21`). Le point 5 et la forme de l'outil du point 2 a reposent sur des documents. Je n'ai pas lancé git : je tiens `jeu/` pour égal à `077b7c0` d'après D-129, sans pouvoir le vérifier.
- **Lu dans le code, rien n'a été exécuté.** En particulier, « DELETE 0 » sans module vient de ma lecture de `0002` (FORCE et règles). Je ne sais pas si l'utilisateur principal de la base chez Scalingo contourne ces règles ▲. S'il le fait, le piège change de forme, mais une ligne SQL à la main reste à écarter.
- **Chrome** :
  - une page restée ouverte ne se réabonne qu'une fois rechargée (`memoire.abonnementEnvoye`, `app.js`) ;
  - après un changement des clés, Google refuse les anciens abonnements par un code qui ne les retire pas : ils échouent chaque soir jusqu'à la réouverture, sans gêne pour le joueur. C'est ma lecture de la norme ; je n'ai pas vu le code exact de Google ▲.
- **Deux messages dans un même soir** restent possibles dans un seul cas : deux serveurs en même temps (une mise en ligne) et une reconnexion sur le même appareil entre 18h00 et 18h30. Le risque est négligeable, et il existe déjà pour deux comptes sur un même iPhone.
- **Une correction possible plus tard, plutôt que supprimer** : à l'abonnement, retirer les autres lignes du même joueur qui portent le même jeton d'appareil ou le même chemin chez Google. Elle ferme le défaut de « Me déconnecter » sur l'iPhone dès la reconnexion. Il faut lire avec Juridique si retirer un doublon compte comme « effacer pour de bon » (D-102 point 3).
- **Hors du brief**, d'après le plan de Back-end (l. 34) et D-068 : si `COMPTE_PORTEUR` est encore posé chez Scalingo, il ouvre un compte quand la base est vide. Après une base vidée par un intrus, la première connexion avec Apple prendrait ce compte. À retirer s'il est encore là ; je ne sais pas s'il l'est.
- **À tester avec de vraies personnes** :
  - un joueur déconnecté qui reçoit le message de 18h comprend-il qu'il doit se reconnecter ?
  - un joueur d'iPhone remarque-t-il le message qui continue après « Me déconnecter » ?
- **Règles tenues** : aucun fichier interdit ouvert, rien sous `jeu/textes/` ni `docs/essai/`. Les recherches ont visé des dossiers ou des fichiers nommés (`jeu/src/serveur`, `jeu/src/base/migrations`, `jeu/public`, `jeu/web`, `jeu/outils`, `docs/etape-6/sortie`, trois rapports nommés), jamais `jeu/` ni `docs/` en entier. Exception : un listage du seul premier niveau de `jeu/`, sans y entrer. Je n'ai lu de `docs/decisions.md` que D-126 à D-129, et pas `docs/projet.md` : le délai de 10 minutes ne permettait pas plus.

Fichiers cités : `docs/etape-6/sortie/si-les-donnees-fuient.md`, `jeu/src/serveur/config.ts`, `jeu/src/serveur/sessions.ts`, `jeu/src/serveur/planificateur.ts`, `jeu/src/serveur/routes/message.ts`, `jeu/public/app.js`, `jeu/web/natif-web.js`, `jeu/web/sw.js`, `jeu/src/base/migrations/0002-cloisonnement.sql`, `docs/etape-6/sortie/porte-web-allumer.md`, `docs/etape-6/rapports/alerte-porteur-menage-backend.md`.
