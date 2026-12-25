# Intégration 3, partie 4 : rapport

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 25 décembre 2026.*

Copie `(copie de l’intégration 3)`, branche `integration-3`, partie de `a60aed4`. Rien n'est poussé.

- **Tête finale : `6c33a7e`** (la seconde fusion de la branche des écrans, tête `1d5aa42`).
- **Migration : oui.** Une seule, nouvelle : `0021-jours-des-badges.sql`, créée sur décision du coordinateur. Aucune autre n'est créée ni modifiée (`git diff a60aed4 --stat -- jeu/src/base/migrations` ne montre que l'ajout de ce fichier, 38 lignes).
- **Nombre de migrations : 21 fichiers, 0001 à 0021.** `main` et `mise-en-ligne` (sur GitHub) en ont 13 (0001 à 0013) : cette version en ajoute **8** (0014 à 0021). L'empreinte de `0015-departs.sql` est inchangée : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.
- **La ligne de journal des cercles vides**, mot pour mot : `{"evenement":"menage","detail":"cercles vides effaces","nombre":N}`. C'est la deuxième des trois lignes du ménage, après « provisoire efface », avant « echeances effacees » (`journaliser`, `src/base/menage.ts`). Interrupteur éteint, elle dit 0. Si l'effacement des cercles vides a échoué, elle cède la place à une ligne « cercles vides non effaces » par panne, avec son `erreur`. « echeances effacees » ne compte plus les cercles vides.
- **Les nombres de la fabrication : encore `null`, tous les deux.** `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR` (`src/serveur/routes/revelation.ts`) et `PREMIERE_FABRICATION_DEFI_ARRETE` (`src/serveur/routes/entree.ts`) valent `null`. Ils s'écrivent au départ de la fabrication iPhone qui porte ces écrans (`DECISIONS-TECHNIQUES.md`, 1.10).

## En bref

1. Les corrections des relectures du serveur et des textes : faites, une par commit (partie déjà rendue, rappelée en section 1).
2. Les badges rares d'avant la mise en ligne : **une table, `jour_des_badges`, à la place de la date du premier démarrage.** La règle tient maintenant aussi après un retour arrière et après une installation qui échoue après ses migrations. La parade à la main disparaît.
3. « Vu annoncé » : branché, puis corrigé après sa revue. Les titres passés suivent la forme A de D-140 point 7 ; la fuite du constat 1 est fermée ; la marque n'est plus lue quand rien n'en dépend ; les remarques a à e sont faites.
4. La branche des écrans : récupérée une seconde fois (`1d5aa42`) et fusionnée, sans conflit.
5. Série entière, `tsc` sur les deux configurations, `controle` et `build` : tout passe (tableau en section 5).

## Les commits, depuis `a60aed4`

| Commit | Thème |
|---|---|
| `0caa917` | Ménage : la ligne de journal des cercles vides (revue du serveur, constat 1) |
| `8867b4d` | Contrat : `defi_arrete` dans la table de 2.1 (constat 3) ; trois phrases de 2.6 et 2.12 |
| `851b4f0` | Carte des données : la ligne `invitation` (remarque c) |
| `7093d34` | Révélation : la phrase sans curseur seulement si l'option vaut `true` (remarque d) |
| `1ef752f` | Fabrication : les deux numéros dans la liste du départ d'une fabrication iPhone (remarque e) |
| `7141705` | Commentaires : écarts 2, 3, 4 et 7 de Cohérence |
| `914e71e` | Carte : « Qui, durée, droits » se rouvre toujours sur l'« En bref » (revue des écrans, constat 1) |
| `61aa7e4` | Vu annoncé : branché |
| `8d2fb2f` | Badges rares : première forme, par la date `jouee_le` (remplacée par `64d3710`) |
| `c727734` | Fusion de la branche des écrans (`5ead064` à `8c798a7`) |
| `5c1a196` | Badges rares : le test du démarrage dans la marge (première forme) |
| `64d3710` | **Badges rares : la table des jours des badges (migration)**, à la place de la date du premier démarrage |
| `b2098ac` | **Titres passés : forme A** (constat 2), et la fuite du Pas de Côté du dimanche fermée (constat 1) ; remarques a et e |
| `9a1d3d6` | **Vu annoncé : la marque lue seulement s'il le faut** (constat 3) |
| `97990ba` | Vu annoncé : remarques b, c et d |
| `6c33a7e` | Fusion de la branche des écrans, seconde récupération (`b191c58` à `1d5aa42`) |

## 1. Rappel des corrections déjà rendues

- Revue du serveur : constat 1 (la ligne de journal, en tête), constat 3 (`defi_arrete` en 2.1), remarques c, d et e. Le message de `851b4f0` renvoie à la « partie 9 » du contrat au lieu de la partie 8 ; le contenu est juste, le message n'est pas réécrit.
- Cohérence sur les textes : écarts 1 à 7 appliqués.
- Revue des écrans, ma part : constat 1 (`914e71e`). Le reste a été fait par le second agent, dans sa branche.

## 2. Les badges rares d'avant la mise en ligne : la table des jours des badges

**Ce qui est tenu.** La lettre de l'avis de Game design et de D-140 point 4 : Le Pas de Côté d'un texte n'est écrit que si la révélation de ce texte a commencé à 18h sous une version qui le calcule ; Le Sans-Faute, que si la révélation de son dimanche l'a fait. C'est vrai à la mise en ligne, après un retour arrière, et après une installation qui échoue après ses migrations.

**La forme : la piste du coordinateur, gardée telle quelle.** Je n'ai pas trouvé de forme plus sûre. Pourquoi elle tient :
- C'est une **preuve positive** : un jour n'a de badges que si un serveur de cette version l'a servi. L'ancienne version n'écrit jamais la ligne, donc tout jour qu'elle a servi en reste sans badge. Aucune date à faire reculer, aucun geste.
- **La table** : une ligne par jour de jeu, la date seule, rien d'un joueur. La base refuse une ligne écrite avant 18h ce jour-là (à l'heure déclarée du serveur), et toute écriture par un autre module que le ménage. Les lignes ne se changent ni ne s'effacent.
- **Qui l'écrit** : le planificateur, au premier tour après 18h, sous le module du ménage, si ce serveur tourne depuis 17h45 au plus tard ce jour-là (`creerNoteDuJourDesBadges`). Une fois par jour. Une panne va au journal (`{"evenement":"erreur","erreur":…}`) et se retente au tour suivant ; elle ne retarde ni le message de 18h, ni le ménage.
- **Qui la lit** : chaque calcul de badge rare, partout (la révélation, le planificateur et son rattrapage, les titres du dimanche, « des titres ce soir »), par `badgesDuJour` (`src/serveur/badges.ts`). Un serveur qui tourne depuis 17h45 au plus tard ce jour-là n'a pas besoin de la lire : il sert ce 18h lui-même (`serveurDu18h`).
- **La borne de `jouee_le` est retirée.** La table la rend redondante, et elle était moins sûre (elle ne reculait pas). `src/base/installation.ts` revient à son état d'avant.
- **Le redémarrage autour de 18h** : un serveur démarré entre 17h45 et son premier tour après 18h perd les badges du jour. C'est accepté (« un badge en moins vaut mieux qu'un badge muet »).
- En ligne seulement (`CONTAINER`) : en local et dans les tests, aucune garde. La garde passe par les dépendances des routes, où elle est obligatoire (`gardeDesBadges`, comme `estCoupe`).

**Les tests** (`tests/socle/jours-des-badges.test.ts`, 14 tests, par le vrai serveur HTTP ; et un dans `planificateur.test.ts`) :
- la mise en ligne le mardi 29 décembre à 10h, le scénario daté de l'avis (rien pour les révélations du 25 au 28, ni pour Le Sans-Faute de la semaine close le 27 ; Léa, qui a touché « Finir » sous l'ancienne version, ne voit rien nulle part ; mardi 18h, Le Pas de Côté de Paul ; dimanche 3 janvier, Le Sans-Faute de Sami sur la semaine entière) ; et à 20h ;
- **une installation qui échoue après ses migrations** (jouées le lundi à 10h, réussie le mardi à 10h) : rien pour lundi ;
- **un retour arrière qui enjambe un 18h** : la nouvelle version sert lundi, l'ancienne mardi, la nouvelle de nouveau mercredi : rien pour mardi, ni au planificateur, ni à la lecture, ni dans ce que voit Paul ; de même pour un dimanche (Le Sans-Faute) ;
- **un redémarrage autour de 18h** : à 17h50, les badges du jour sont perdus ; à 18h03, après la note de 18h00, ils restent ;
- le dimanche à 17h50 : ni badge, ni « des titres ce soir » pour un Sans-Faute seul ;
- la règle de la base : une ligne refusée à 17h59, et refusée au module du jeu ;
- dans le vrai planificateur : la ligne écrite au premier tour après 18h, pas avant ; une panne va au journal, et le ménage passe quand même.

**Neuf contre-épreuves**, chacune restaurée et vérifiée par `cmp` :

| Ce qui est retiré | Ce qui tombe |
|---|---|
| la garde toujours ouverte | 12 tests sur 14 |
| la lecture de la ligne | 3 (les deux redémarrages, la ligne qui fait foi) |
| la marge de 17h45 (18h à la place) | 4 |
| la garde du seul Pas de Côté | 10 |
| la garde du seul Sans-Faute | 11 |
| la garde de « des titres ce soir » | 1 |
| la preuve avant d'écrire la ligne | 12 |
| l'appel de la note dans le planificateur | 1 (planificateur) |
| la règle « jamais avant 18h » de la base | 1 |

**Ce qui suit.**
- La carte des données : la table, sans donnée de joueur (`TABLES_SANS_JOUEUR`, avec `texte_version` et `coupure`, gardées). « Emporter mes données » : rien, elle ne porte rien d'un joueur.
- Les droits (`src/base/roles.ts`) : lecture pour le jeu ; lecture et ajout pour le ménage.
- `CONTRAT.md` 2.9, étape 4 ; `DECISIONS-TECHNIQUES.md` : la table des numéros (0021), 1.5 réécrit, **la parade à la main retirée de la partie 5** (remplacée par la limite du redémarrage autour de 18h), une puce en 6.4 pour cette table ; `src/base/LISEZMOI.md`. En passant : 1.5 disait « 38 tables » ; la carte en a 48 (47 avant cette migration). Corrigé.

**La question des réponses en retard** (rappel, rien de changé) : une réponse en retard ne crée pas de Pas de Côté après « Finir ». Elle porte sur le texte qui ferme ce soir-là, révélé le lendemain ; Le Pas de Côté du soir porte sur le texte de la veille. Le Fidèle a ce cas : c'est la limite connue de 18h00 à 18h11.

## 3. Vu annoncé : les corrections de sa revue

**Constat 1 et constat 2 (forme A, D-140 point 7)** — `b2098ac`. Le filtre des titres passés est celui de la revue :
`l.jour < vu.jour || (vu.semaine(cercle, dimancheDeLaSemaine(l.jour)) && vu.annonce(cercle, l.jour, l.sorte))`.
- Une ligne d'un jour d'avant le jour révélé entre à 18h, quand elle quitte les visages : un badge déjà vu ne quitte plus Le Cercle.
- Une ligne du jour révélé (le dimanche) entre une fois vue annoncée elle-même, et sa semaine aussi, ou au 18h suivant. La fuite est fermée : Thomas, arrêté au dernier titre de « Famille », ne lit plus Le Pas de Côté de Marie que sa révélation n'annonçait pas.
- Le petit écart est écrit dans `CONTRAT.md` 2.9 (avec un exemple) et dans l'en-tête de `titresPassesDuCercle` : Le Pas de Côté gagné ce dimanche peut paraître sous le visage quelques minutes avant d'entrer dans les titres passés. 2.11 dit qu'un badge de la semaine passe aussitôt des visages aux titres passés le dimanche à 18h.
- Tests : le badge de jeudi dans les titres passés le dimanche à 18h02, avant la révélation, puis à chaque étape ; les lignes du dimanche seulement une fois vues ; Thomas (le test de la remarque e) ; le Pas de Côté d'Inès dans `cercle-vu.test.ts`, maintenant là dès le dimanche 18h.
- Quatre contre-épreuves, toutes tombent : sans le jugement de chaque ligne (Thomas tombe) ; sans la forme A (4 tests) ; l'ancien filtre (4) ; sans l'attente de la semaine, c'est-à-dire sans le petit écart (le test de Marie tombe).
- Les renvois : aucun « D-122 point 4 » n'est écrit dans le code ni le contrat. Les « D-122 » qui restent parlent de la phrase de la semaine, à bon droit. Le texte nouveau cite D-116 point 4 a et b.

**Constat 3 : choisi, le code.** La marque ne se lit que s'il reste une ligne du jour révélé à juger — `9a1d3d6`.
- `vuALaDemande` (`routes/revelation.ts`) reçoit les jours des lignes à juger. Si aucune n'est du jour révélé, la marque ne change aucune réponse : avant ce jour, vu ; après, pas vu. Rien ne se recalcule. Sinon, la révélation se lit une fois au plus par demande : Le Cercle la partage entre sous les visages et les titres passés.
- Pourquoi c'est sûr : une ligne du jour révélé oubliée dans la liste ne fuirait pas, elle serait cachée jusqu'au 18h suivant ; et les contre-épreuves montrent que chaque liste est tenue par un test.
- Branché partout : Le Cercle, la route des titres passés, l'écran d'un proche (ses distinctions ; ses surprises, seulement s'il en reste une du soir à juger), Mes titres.
- Test : vendredi soir, aucune lecture, et les mêmes réponses qu'en lisant toujours ; dimanche soir, une seule lecture pour Le Cercle entier, et les mêmes réponses.
- Sept contre-épreuves, toutes tombent : lire toujours ; ne jamais lire (7 tests) ; sans mémoire ; chacune des quatre listes vidée (visages, titres passés, proche, Mes titres).
- Ce qui reste : un recalcul par demande les soirs où une ligne du jour révélé existe (les dimanches, et les soirs de Pas de Côté).

**Remarques.** a : « l'étape vue la plus avancée » (D-116 point 4 a) dans l'en-tête de `routes/cercles.ts` et dans `CONTRAT.md` 2.9 (`reprise`). b : le commentaire de `proche.ts` dit « une fois passée l'étape de sa carte ». c : une ligne, `Exclude<Annonce, 'titres'>`. d : la révélation est obligatoire pour Le Cercle, l'écran d'un proche et Moi ; les tests qui les créent seuls passent par `avecSaRevelation`. e : le test de Thomas.

## 4. La branche des écrans

- Première fusion : `c727734` (`5ead064` à `8c798a7`).
- Seconde récupération : tête `1d5aa42`, huit commits de plus (`b191c58`, `3e1a04a`, `4a2c7b1`, `c660781`, `e776ecd`, `c267e4d`, `bc458aa`, `1d5aa42`). Fusionnée en `6c33a7e`, **sans conflit**. Elle ne touche pas `jeu/src/` (9 fichiers : écrans, style, quatre tests du navigateur). Migration : non.

## 5. Vérifications

Sur la tête finale `6c33a7e`, base jetable du port 55066 (relancée après le redémarrage du conteneur), `IGNORER_HORAIRES=oui`, `--test-concurrency=1`, chaque part sous 595 s.

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 erreur |
| `tsc -p tsconfig.interface.json` | 0 erreur |
| `build` | code 0 ; 217 sur 217 |
| `controle` | code 0 : « Contrôle : OK (types, secrets dans les fichiers et l'historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes). » Aucun « git absent ». |
| L'historique lu par `controle` | sa commande (`git log -p --all …`) rend le code 0, sans rien sur la sortie d'erreur. Elle contient les huit commits fusionnés la seconde fois (`b191c58` à `1d5aa42`), la fusion `6c33a7e` et mes quatre commits de cette fin de partie. 1 641 commits en tout. |
| Règles et interface | 168 sur 168 (4 s) |
| Socle, part a (26 fichiers) | 437 sur 437 (153 s) |
| Socle, part b (24 fichiers, dont `jours-des-badges`) | 227 sur 227 (60 s) |
| Socle, part c (24 fichiers) | 599 sur 599 (125 s) |
| Navigateur A | 140 sur 141, et 1 sauté par condition (les captures, si `ELENCHOS_CAPTURES`) (227 s) |
| Navigateur B | 150 sur 150 (225 s) |
| Navigateur C | 167 sur 167 (201 s) |
| Navigateur, `entree` seul | 110 sur 110 (207 s) |
| Navigateur D | 161 sur 161 (182 s) |
| Navigateur E | 198 sur 198 (210 s) |
| Navigateur F | 117 sur 117 (128 s) |
| « le joueur inscrit… », le test instable | 3 passes de plus : le filtre par nom n'a pas pris, et `entree` a tourné en entier, 110 sur 110 chaque fois. Le test a donc passé 4 fois sur 4 |
| Les 74 fichiers du socle et les 34 du navigateur | tous dans les listes, vérifié |
| Aucun test sauté, désactivé ni affaibli | vérifié, sauf le saut conditionnel ci-dessus, comme avant |
| `0015-departs.sql` | empreinte inchangée |
| Migrations | 21 fichiers ; seul `0021-jours-des-badges.sql` est ajouté depuis `a60aed4` |
| Nettoyage | base arrêtée, `(base jetable de l’intégration)` effacé ; `(copie de l’intégration 3)` gardé, arbre propre |

## 6. Limites

- **Un redémarrage entre 17h45 et le premier tour après 18h perd les badges rares du jour.** Accepté par délégation. Juste avant, le message de 18h a pu annoncer des titres pour un Sans-Faute seul, calculé par le serveur qui s'est arrêté.
- **Le chevauchement de deux versions, en mode « roles »** : un serveur d'avant cette migration qui démarre pendant que le nouveau tourne retire leurs droits sur la table. Le nouveau échoue alors (42501) sur toute révélation d'un jour d'avant son démarrage, et sur ce qui en dépend, jusqu'à son redémarrage (`DECISIONS-TECHNIQUES.md`, 6.4). C'est la même consigne que pour les autres tables nouvelles.
- **Le branchement dans `principal.ts`** (la garde en ligne, la note au planificateur) n'est vu par aucun test, comme `estCoupe` : c'est le typage qui l'impose pour la garde ; la note est une dépendance facultative du planificateur.
- **Remarques c et e de la revue des écrans**, telles quelles (`derniere` jamais vidée dans `droits-pages.js` ; le chevauchement de `client.js` pendant une installation).
- **Un test sauté par condition**, comme avant : « les captures des images validées, dans le jeu construit (si ELENCHOS_CAPTURES) ».
- **La nuance des liens de créateur et de relecture** dans la carte des données : non écrite.
- **Le message de `851b4f0`** dit « partie 9 » au lieu de « partie 8 » : non réécrit.
- **Un redémarrage du conteneur** pendant la partie a arrêté la base jetable, après la fin des sept contre-épreuves de `vuALaDemande` (toutes restaurées, vérifié ligne par ligne). Je l'ai relancée sur le même port, puis j'ai tout repassé.
