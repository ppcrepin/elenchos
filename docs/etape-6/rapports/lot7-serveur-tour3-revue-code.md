<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, troisième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `085648b` (exclu) à `18e0c5f`, onze commits. Rien n'a été commité, poussé ni laissé modifié : chaque fichier touché pour une contre-épreuve est revenu à l'identique, le dépôt est propre.

## Verdict

**OK avec corrections.** Les neuf constats du second tour sont corrigés, J1 à J3 sont appliqués, et les 826 tests passent. Rien de bloquant. Quatre corrections sont à faire avant la mise en ligne de « Quitter » :

- un cas de restauration qui ramène un cercle effacé (constat 1) ;
- l'interrupteur des cercles vides, qu'aucun test ne tient éteint (constat 2) ;
- le message d'arrivée, qui part encore vers qui a refusé la carte (constat 3) ;
- l'ancien code qui redémarre fait plus de dégâts que le rapport ne le dit (constat 4).

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle` | 0 |
| `npm run -s build` | 201 sur 201 |
| Tout le socle, modes « roles » et « repli », PostgreSQL 16 jetable au port 55008 | 826 sur 826, 113 suites, 0 échec |
| Nettoyage | base arrêtée, son dossier effacé, aucun processus restant |

Le démarrage de la base et le socle ont tourné comme tâches de fond de l'outil, suivies jusqu'à leur fin.

## Les contre-épreuves

Chacune modifie le code, lance les tests visés dans les deux modes, puis rend le fichier.

| Sujet | Mutation | Résultat |
|---|---|---|
| Constat 1 | le rejeu ignore la place notée | détectée : 8 échecs (les trois cas de l'auteur et « un seul départ refait ») |
| Constat 2 (J1) | les anciens mots de la marque | détectée : 2 échecs |
| Constat 3 | `defi_arrete` servi à toute application | détectée : 3 échecs |
| Constat 4 | l'envoi retenu par Apple, sans la condition du cercle | détectée : 2 échecs |
| Constat 5 | « Tout effacer » sans la relecture des cercles | détectée : 2 échecs |
| Constat 6 | le ménage ne passe plus la liste déjà verrouillée | détectée : 2 échecs |
| Constat 7 | « Quitter » ignore l'interrupteur | détectée : 4 échecs |
| Constat 7 | le ménage ignore l'interrupteur, à un seul de ses deux endroits | non détectée, deux fois (114 tests passent) : les deux gardes se doublent. Les deux retirées ensemble : 6 échecs. Pas un défaut |
| Constat 7 | **la constante `EFFACER_LES_CERCLES_VIDES` mise à `true`** | **non détectée : 157 tests passent** (constat 2 plus bas) |
| Note 5 | sans le point de reprise | détectée : 2 échecs |
| J2 | la règle de lecture de la base ouverte à tous les joueurs | détectée : 4 échecs |
| J2 | la requête de l'export sans sa condition sur le joueur | non détectée (98 tests passent) : la règle de la base suffit seule, la condition la redouble. Pas un défaut |
| J2 | un accent retiré dans la phrase de la place | détectée : 2 échecs |
| J3 | sans le filtre à 18h, par le web | détectée : 2 échecs |
| J3 | sans le filtre à 18h, par Apple | détectée : 4 échecs |
| J3 | le déclencheur de l'accord n'efface plus la marque | détectée : 4 échecs |
| J3 | la marque posée aussi pour un joueur provisoire | détectée : 2 échecs |
| J3 | la marque posée sans accord antérieur | détectée : 2 échecs |
| J3 | le geste sans son verrou | détectée : 2 échecs (la marque reste après l'accord) |
| J3 | l'envoi retenu par le web, sans le filtre de la carte | détectée : 2 échecs |

Quatre épreuves montées par le relecteur, sur des bases inventées :

- **Un quatrième cas pour le rejeu**, dans les deux modes. Tout tient :
  - deux départs du même cercle par le même joueur : seul celui dont la copie contient la place est refait ;
  - une place notée qui est celle d'un autre joueur du cercle, ou celle du joueur dans un autre cercle : rien n'est retiré ;
  - un joueur que la copie ne contient pas : rien, sans erreur ;
  - un cercle dont le seul membre est parti : interrupteur éteint, le cercle reste vide ; rallumé, le ménage suivant l'efface ; allumé d'emblée, le rejeu l'efface.
- **Un cinquième cas, qui ne tient pas** : constat 1 plus bas.
- **Le joueur provisoire abonné**, dans les deux modes : à 18h, rien ne part vers lui, et la base lui refuse toute place.
- **L'ancien code sur la nouvelle base**, en mode « roles » : les droits du code d'avant le lot 7 (`92012aa`) appliqués à une base du troisième tour. Résultats au point 5 et au constat 4.

## Réponses aux sept points

1. **Les constats du second tour.** Tous corrigés, chacun avec une contre-épreuve détectée. Le rejeu ne retire que la place notée ; les trois cas de l'auteur tiennent, et quatre variantes de plus. Une cinquième échoue (constat 1).
2. **J3, la carte refusée.**
   - Le message de 18h ne part plus, ni par Apple ni par le web : les quatre requêtes du planificateur portent le filtre, avant le choix d'un abonnement par téléphone.
   - La marque part dans la transaction de l'accord. Tout accord s'écrit par une insertion (trois endroits : l'accord de l'entrée, le nouvel accord d'une session, l'accord repris quand un joueur provisoire rejoint son compte). Aucun ne déplace une ligne, donc le déclencheur passe toujours.
   - La course entre l'accord et le message se règle du côté sûr. Un accord donné juste après la lecture du soir : pas de message ce soir-là. Une marque posée juste après : un message de plus, une fois.
   - **Le joueur provisoire : l'auteur a raison.** Il ne reçoit aucun message : toutes les requêtes d'envoi exigent une place, et la base la lui refuse (EL006). Vérifié dans le code et par l'épreuve. Quand il devient un compte, ses sessions sont effacées et ses abonnements partent avec elles.
   - Un cas reste, étroit et raisonné : la carte change pendant le défi d'un provisoire. L'écran lui barre alors toute la suite tant qu'il n'a pas accepté (`jeu/public/ecran.js`, l. 113). Il ne devient donc pas un compte avec un accord périmé, sauf écran modifié.
   - Ce que J3 ne couvre pas : le message d'arrivée (constat 3).
3. **J2, l'export.**
   - Aucun identifiant : chaque ligne n'a que `jour`, `cercle` et `place`, les deux derniers en phrases fixes.
   - Seules les lignes du joueur sont lues : la règle de la base les limite, et la requête le redit.
   - Le test compare la ligne entière et la phrase de l'en-tête, mot pour mot.
4. **L'interrupteur à `false`.**
   - Il coupe bien le second temps de « Quitter », la passe du ménage et le rejeu des départs.
   - Il ne coupe ni « Tout effacer », ni l'effacement des provisoires, ni le rejeu des effacements.
   - Un cercle n'est effacé qu'à deux endroits du code : l'effacement des cercles vides, et le rangement d'un cercle de démonstration par la base.
   - Autre chemin trouvé : ce rangement efface un cercle de démonstration dès que sa dernière vraie personne le quitte, interrupteur éteint ou non. Il ne contient que des joueurs inventés.
   - Défaut : rien ne tient la constante éteinte (constat 2).
5. **L'ancien code sur la nouvelle base.** Confirmé par l'épreuve : le module de l'envoi est refusé sur `cloison_a_un_cercle` et `cloison_carte_refusee` (42501). Le tour de 18h du nouveau serveur finit sans rien envoyer et écrit « envoi interrompu » au journal.
   - Il y a pire que ce que dit le rapport : constat 4.
   - Aucune marque n'est oubliée : sous les anciens droits, l'accord efface toujours la marque (essayé).
   - Aucun départ n'est perdu : « Quitter » échoue en entier.
   - L'ancien serveur, lui, envoie le message à tous, y compris à qui a refusé la carte ou quitté son dernier cercle.
6. **Les verrous.** Aucun cycle trouvé.
   - Le rejeu prend les verrous de « Quitter », dans le même ordre : le cercle, la clé `'joueur:'`, puis les manches.
   - Le ménage prend tous ses cercles en une fois, en ordre croissant, et ne les reprend plus.
   - La clé nouvelle `'carte:'` est bien une feuille. Le geste ne prend rien après elle. Aucune transaction qui écrit un accord ne prend ensuite un verrou de cercle ou de joueur.
   - La révélation du dimanche : le lot 3 n'est pas dans cette branche, l'ordre est comparé à la lecture seulement. Le figeage prend les joueurs (classe 1811), puis les cercles, puis écrit, `portrait_dimanche` en dernier. Un départ attend le verrou du cercle sans rien tenir. « Tout effacer » prend ses cercles avant d'effacer le joueur. Aucun des deux ne prend la classe 1811.
7. **Ce que l'auteur n'a pas vu** : les constats 1 à 4. Aucun test vide trouvé.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Après une restauration, un cercle effacé par « Tout effacer » revient vide, et reste (interrupteur éteint).**
- Lieu : `jeu/src/serveur/restauration.ts`, l. 59 à 77 ; `jeu/src/base/effacement.ts`, l. 176 à 177.
- Reproduit. La copie contient le cercle avec Eve et Quentin. Dans la base perdue, Quentin l'avait quitté, puis Eve, restée seule, avait tout effacé : le cercle était parti avec elle.
  - Le rejeu des effacements efface Eve ; le cercle reste, puisque Quentin y est encore.
  - Le rejeu des départs retire Quentin ; le cercle est vide, et l'interrupteur éteint le laisse.
  - Résultat : un cercle effacé pour de bon dans la vraie base existe de nouveau, avec son nom et son histoire sans membre.
  - Interrupteur allumé, le rejeu l'efface (essayé).
- Correction proposée : au premier geste de la restauration, lire aussi la liste des numéros de cercles de la base en service. Après les deux rejeux, effacer tout cercle restauré, vide, absent de cette liste. Cela ne dépend pas de l'interrupteur : ces cercles avaient déjà été effacés. Ajouter le test.

**2. Rien ne tient l'interrupteur éteint.**
- Lieu : `jeu/src/base/effacement.ts`, l. 156 ; `jeu/tests/socle/quitter.test.ts`, l. 92 ; `jeu/tests/socle/menage.test.ts`, l. 21.
- La constante mise à `true`, 157 tests passent. Les tests l'allument en tête de fichier, ou la basculent eux-mêmes : aucun ne lit sa valeur livrée.
- Cet interrupteur garde un effacement réservé au porteur (D-102 point 3, D-115 point A). Une fusion ou une retouche peut l'allumer sans qu'aucun test le dise.
- Correction proposée : un test sans base qui exige `EFFACER_LES_CERCLES_VIDES === false`, avec la décision citée. Il se change le jour où le porteur répond.

**3. Le message d'arrivée part encore vers un compte qui a refusé la nouvelle carte.**
- Lieu : `jeu/src/serveur/routes/cercles.ts`, l. 611 à 613 (Apple) et 642 à 644 (web).
- Ces deux requêtes ne filtrent que « message coupé ». Un invitant qui a vu la nouvelle carte sans l'accepter reçoit « … est arrivé » quand son invité entre. Il ouvre le jeu et retombe sur la carte.
- C'est ce que J3 veut éviter. Juridique n'a parlé que du message de 18h : la question ne lui a pas été posée pour celui-ci.
- Correction proposée : faire trancher par Juridique. Si oui, ajouter `AND NOT cloison_carte_refusee(a.joueur_id, $2)` aux deux requêtes, avec un test.

**4. L'ancien code qui redémarre casse aussi le ménage et « Tout effacer » du nouveau serveur.**
- Lieu : `jeu/src/base/menage.ts`, l. 90 ; `jeu/src/base/effacement.ts`, l. 80 ; `jeu/src/serveur/routes/reglages.ts`, l. 198 à 220.
- Reproduit sous les droits de l'ancien code. Le module du ménage perd ses droits sur le journal des départs.
  - Le ménage de chaque jour échoue en entier (42501) : plus aucun provisoire échu, session ou échéance n'est effacé.
  - « Tout effacer » échoue à son second temps, deux fois. Le premier temps est déjà validé : le joueur a perdu toutes ses places et ce qui part avec elles, mais son compte reste, et rien n'est écrit dans aucun des deux journaux. La réponse est une erreur.
  - Tout se répare au redémarrage du nouveau serveur ; le joueur doit alors redemander l'effacement.
- Cela vaut depuis le second tour ; le rapport ne le dit pas.
- Correction proposée : l'écrire dans la consigne « l'ancien code ne démarre jamais après le nouveau » et dans le pas-à-pas de mise en ligne, avec le message de 18h. Le remède : redémarrer le nouveau serveur tout de suite après tout retour arrière.

### Remarques

- **La clé `'carte:'` n'est pas dans « L'ORDRE DES VERROUS »** (`jeu/src/base/effacement.ts`, l. 38 ; `jeu/src/base/migrations/0015-departs.sql`, l. 156). L'y écrire : prise après les cercles et la clé du joueur, jamais suivie d'un autre verrou.
- **Le test de l'export ne cherche pas le numéro de la place dans le fichier** (`jeu/tests/socle/quitter.test.ts`, l. 1586) : seulement le numéro et le nom du cercle. La comparaison de la ligne entière le couvre déjà ; l'ajouter coûte une ligne.
- **`PREMIERE_FABRICATION_DEFI_ARRETE` vaut `null`** (`jeu/src/serveur/routes/entree.ts`, l. 92). Tant qu'il n'est pas écrit, l'invité dont le défi s'arrête reçoit l'accueil dans l'application, sans « Effacer mes réponses ». Juridique en fait une condition de sortie : à lier par écrit à la fabrication des écrans du lot 7.
- **Les numéros de migration se croisent.** Le lot 3 porte un `0013-lecture-d-avant.sql` dans sa branche ; ce lot a 0013 à 0015. Le serveur refuse de démarrer sur deux fichiers du même numéro : l'intégration doit renuméroter, et le fera voir tout de suite.
- **Le rejeu, face à un interblocage détecté par la base** : « Quitter » n'est pas rejoué, contrairement à la lecture de la révélation du lot 3. Le joueur verrait une erreur, sans rien de corrompu. À essayer quand les deux lots seront fusionnés.
- **Les commits intermédiaires** des passages Z et AA n'ont pas tourné seuls, comme l'auteur le dit. Je ne les ai pas rejoués un par un.
- **À inscrire au journal des décisions** : D-029 précisé (pas de message après une carte refusée) ; D-115 point 14 précisé (la place quittée) ; la ligne de la carte des données à reprendre.

## Ce qui n'a pas été vérifié

- Le figeage du lot 3 avec ces départs : les branches ne sont pas fusionnées.
- L'ancien code réellement lancé : seuls ses droits ont été appliqués, par son propre fichier de droits. Le refus de démarrer du serveur du second tour n'a pas été rejoué.
- Les écrans, les tests du navigateur, l'hébergeur.
- Le constat 3 est lu dans le code, pas essayé.
- Second regard, pas regard indépendant.

## Migration

**Oui.** Aucun fichier nouveau : `0015-departs.sql` change dans la copie du lot (parties 1 et 5). Elle est sûre sur une base arrêtée à 0012 :
- une table neuve, deux déclencheurs, deux fonctions ;
- la contrainte de `vu` élargie, sans ligne existante à refuser ;
- `membre_avant_depart` remplacée par son corps d'origine plus une colonne ; aucune autre migration ne l'avait changée.
