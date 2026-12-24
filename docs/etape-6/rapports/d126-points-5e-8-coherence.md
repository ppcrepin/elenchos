<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-126, les points 5 e et 8 : le rapport de Cohérence

**VERDICT : compatible avec réserves.**

Aucun choix de 5 e ni de 8 ne revient au porteur, à trois conditions :
- **L'Historique** n'est pas rouvert : la règle 20, validée, le tranche déjà (correction 1).
- **La fenêtre des mises en ligne** nomme D-075 point 2, qu'elle restreint, et laisse le porteur la lever (correction 2).
- **L'alerte étendue aux « jours bientot epuises »** va au porteur si elle est voulue (correction 8).

La promesse n'est pas touchée. Je n'ai pas relu le §9 dans cette passe ; dans ce que j'ai lu, l'alerte ne porte aucune donnée de joueur.

Je suis la lecture « lettre, pas fond » pour la règle 20, comme D-116 l'a fait pour les règles 9 et 18. Deux réserves : « pour le joueur, rien ne change » est faux dans un cas, et les trois avis cités n'ont pas lu la lettre finale (correction 3).

## Corrections

### 1. L'Historique est présenté comme ouvert : la règle 20 le tranche déjà

- **Actuel (5 e, « Laissées ouvertes »)** : « pour l'Historique, la version lue ou la version corrigée : à UX et Contenu, avant sa construction ; »
- **Source** : règle 20, `docs/etape-6/regles.md`, l. 359, validée par D-052 point 1 : « L'Historique montre ce que le joueur a lu, avec la mention prévue. »
- **Proposé** : « pour l'Historique, rien à trancher : la règle 20 dit « L'Historique montre ce que le joueur a lu, avec la mention prévue » (D-052 point 1). La table des versions le rend possible (Back-end). Restent à UX les mots de la mention. Montrer la version corrigée changerait la règle 20 sur le fond : la question irait au porteur (D-110 point 3) ; »
- **Raison** : le brouillon rouvre une décision du porteur sans le dire.

### 2. La fenêtre des mises en ligne : D-075 point 2 non cité, et un mot qui bloque les corrections

- **Actuel (5 e)** : « **Une mise en ligne qui change le calcul du portrait ne part pas du dimanche 18h au lundi 18h.** Règle de procédure, retenue par délégation (Back-end, second avis, partie 6 ; Game design). Elle s'ajoute aux règles de D-102 point 2, qu'elle rend plus strictes sans les assouplir. Le porteur en reçoit une ligne après coup. »
- **Sources** :
  - D-075 point 2, décision du porteur : « l'« allez-y » écrit du porteur, le jour même, suffit ».
  - Game design, avis final : « D-102 point 2 et la suspension de D-075 ».
  - Back-end, premier avis : « Un code qui change le calcul (par exemple le seuil de netteté ou une constante) ».
- **Proposé** : « **Une mise en ligne dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h.** Une correction de texte n'en est pas une : elle suit la règle 20 et passe le lundi matin (D-044 point 1). Règle de procédure, retenue par délégation (Back-end, second avis, partie 6 ; Game design). Elle s'ajoute aux règles de D-102 point 2. **Touche D-075 point 2**, décision du porteur : pendant la suspension, son « allez-y » du jour même suffisait, hors de 17h30–18h30. C'est une règle que l'équipe se donne pour ce qu'elle propose : le porteur peut la lever, pour une mise en ligne ou pour toutes. Le porteur en reçoit une ligne après coup, avant le premier dimanche où elle joue. »
- **Aussi** :
  - « Décisions du porteur touchées » : ajouter « D-075 point 2, restreint par la même fenêtre (5 e) ».
  - « À aligner » : ajouter « `CLAUDE.md`, « Pousser sur GitHub », le paragraphe de la suspension : la fenêtre de 5 e ».
- **Raisons** :
  - Décision du porteur touchée sans être nommée.
  - Une correction part avec une mise en ligne et change les portraits. Lue à la lettre, la phrase actuelle contredit « Un retrait passe aussi le lundi matin » et « D-044 point 1 tient ».

### 3. Règle 20 : « seule change l'heure », « rien ne change », et trois lectures attribuées à tort

**a. Lecture de l'équipe.**
- **Actuel** : « **5 e change aussi la lettre de la règle 20, pas son fond** : seule change l'heure à laquelle une correction compte (Contenu). »
- **Proposé** : « **5 e change aussi la lettre de la règle 20, pas son fond** : ce qui sort du portrait et ce qui demeure ne changent pas (Contenu). Ses heures non plus. Changent : le jour à partir duquel une correction compte, et ce qu'une correction `repondu` peut contenir. Un effet rare pour le joueur est dit en 5 e. »
- **Raisons** :
  - Contenu écrivait cette phrase pour l'option A, où l'heure changeait.
  - Avec la voie (c), 5 e écrit lui-même « La règle 20 garde ses heures » : les deux phrases se contredisent.
  - La ligne ajoutée sous « Erreur sur ce à quoi on a répondu » n'est pas une affaire d'heure.

**b. 5 e, « La lettre de la règle 20 ».**
- **Actuel** : « Pour le joueur, rien ne change. La règle 20 est validée par le porteur (D-052 point 1). Ce changement de lettre ne relève pas de ce qu'il se réserve (D-110 point 3, D-102 point 3) : lecture de Contenu, de Game design et de Back-end. Il en reçoit une ligne après coup, avant la mise en ligne du lot 3, et peut la renverser. »
- **Proposé** : « Pour le joueur, un seul effet, rare : après une correction faite un lundi après 18h, Le Pas de Côté de ce soir-là se calcule de la même façon dans tous ses cercles, sur le texte d'avant la correction. Aujourd'hui, il dépend de l'heure où chaque cercle ouvre sa révélation (Back-end, piège 1 ; raisonné sur le code, pas joué). La règle 20 est validée par le porteur (D-052 point 1). Ce changement de lettre ne relève pas de ce qu'il se réserve. Pour D-110 point 3 : lecture de Contenu, et de Game design sur l'option A, écartée depuis. Pour D-102 point 3 : lecture de Contenu et de Back-end. Aucun des trois n'a lu la lettre finale sous cet angle ; Cohérence suit cette lecture (`<fichier de ce rapport>`). Il en reçoit une ligne après coup, avec ce cas, avant la mise en ligne du lot 3, et peut la renverser. »
- **Sources** :
  - Back-end, premier avis : « l'orchestrateur juge si D-110 point 3 s'applique ».
  - Back-end, second avis : seulement « D-102 point 3 : rien n'en relève ».
  - Game design, avis final : « si l'option A est retenue ».
  - `CLAUDE.md` : une synthèse attribue chaque position.
- **Raison de fond** : dater le retrait par le jour de jeu change qui reçoit un badge rare dans un cas. C'est la réparation d'une incohérence, donc dans la délégation, mais cela se dit.

**c. Plan du message, point 1.**
- **Actuel** : « pour le joueur, rien d'autre ne change. »
- **Proposé** : « pour le joueur, presque rien d'autre ne change : après une correction, un badge rare se calcule de la même façon dans tous ses cercles. »

### 4. D-115 point 24 « tient » : à préciser

- **Actuel (5 e)** : « Tiennent (Game design) : la règle 6 de D-052 […] ; D-115 points 22 et 24 ; […] »
- **Sources** :
  - D-115 point 24 écarte « la phrase du dimanche calculée sur le portrait vu ».
  - D-116 et D-122 écrivent « calculée sur le portrait de Moi ».
  - Back-end, second avis, piège 4 : « Moi et la phrase peuvent différer quelques heures. »
- **Proposé**, à la suite de la ligne : « **Précise D-115 point 24** : la phrase reste calculée sur le portrait de Moi, jamais sur celui que voit le cercle, mais sur Moi tel qu'il était le dimanche. Après une correction du lundi matin, Moi la prend tout de suite, et la phrase relue garde le dimanche jusqu'au lundi 18h (Back-end, piège 4 ; déjà vrai après un retrait). »
- **Raison** : aucun des avis que j'ai lus ne dit « D-115 point 24 tient » pour la voie (c).

### 5. Le paragraphe « Quand » mêle deux calendriers

- **Actuel** : « s'appliquent hors de 15h–19h et jamais le dimanche, pour ne jamais croiser […] Une étiquette corrigée compte à partir de son jour de jeu »
- **Sources** :
  - `regles.md`, l. 105 : le jour de jeu va de 18h à 18h.
  - Back-end, second avis, partie 2 : l'interdiction du dimanche vaut pour « le jour civil de Paris ».
- **Proposé** : « s'appliquent hors de 15h–19h et jamais le dimanche, au calendrier, pour ne jamais croiser […] ». À soumettre à Contenu avec sa relecture.
- **Raison** : lu en jour de jeu, « jamais le dimanche » permettrait une correction le dimanche à 20h.
- **À noter** : « ni la révélation de 18h » est le mot de l'orchestrateur, pas celui de Back-end ni de Contenu. La relecture prévue de Contenu doit le couvrir, et Back-end, auteur de la clause, aussi.

### 6. Point 8 : l'alerte passe outre trois décisions pour le compte du porteur, sans le dire

- **Actuel** : « **Modifie** : aucune décision. »
- **Sources** :
  - D-117 point 7 a : « Après, aucune des six formes du message ne part. […] la liste reste fermée. »
  - Back-end, plan : « D-117 points 5 et 7 a, D-118 point 2 […] ces filtres ne s'appliquent pas à l'alerte seule ».
  - D-125 point 2 : « un chemin hors des filtres du message de 18h ».
- **Proposé** : « **Modifie** : aucune décision. **Exception, pour le seul compte du porteur, à D-117 points 5 et 7 a et à D-118 point 2** (pas de message sans cercle, ni après une carte d'accord refusée, ni message coupé) : D-125 point 2 la demande. Juridique : acceptable, parce que le message lui parle comme responsable du jeu, et à la condition « rien dans le doute » (8 b). Aucun joueur n'est concerné. **Applique D-120 point 3** (8 c). »
- **Aussi** : au tiret « Entrées par délégation », ajouter « D-117 points 5 et 7 a, D-118 point 2 et D-120 point 3 (8) ».

### 7. Point 8 c : « pas une violation » est une lecture de Juridique, à confirmer par l'avocat

- **Actuel** : « Pourquoi (Juridique) : un jour sans ménage n'est pas en soi une violation de données ; c'est un manquement à la durée de conservation. »
- **Source** : Juridique, limites : « « Pas une violation » est ma lecture. […] c'est une question pour l'avocat. » D-120 point 3 garde déjà « à confirmer par l'avocat ».
- **Proposé** : « Pourquoi (lecture de Juridique, à confirmer par l'avocat) : un jour sans ménage n'est pas en soi une violation de données ; c'est un manquement à la durée de conservation. »
- **Aussi** : dans « Ne décide pas », ligne des pannes, « les deux questions » devient « les trois questions », avec « un jour sans ménage est-il une violation ».
- **Raison** : le porteur écrira « Ce n'est pas une fuite » dans son registre sur cette seule lecture.

### 8. Point 8 : ce qui n'est pas décidé, ce que l'alerte ne voit pas, la source, l'alignement

**a. « Ne décide pas », un tiret de plus.**
- **Proposé** : « **l'alerte** : la ligne « jours bientot epuises » par la même voie (D-125 point 2 ; Back-end, partie 8). Ce serait un second texte et une raison de plus d'écrire au porteur, au-delà de l'exception qu'il a ouverte pour le seul ménage : la question va au porteur, avant le douzième tour si elle doit partager la migration. Un ménage réussi en partie (les cercles vides non effacés), que l'alerte ne voit pas : à Back-end. »
- **Raison** : D-125 point 2 est une exception du porteur au message unique (§2). L'étendre ne se délègue pas.

**b. Point 8, une ligne avant « Modifie ».**
- **Proposé** : « Ce que l'alerte ne voit pas (Back-end) : un serveur arrêté ; un jeu coupé toute la journée ; une base muette de 9h à 17h30 ; Apple ou Google en panne à la minute de l'envoi ; un ménage réussi en partie. Le porteur n'en connaît que le troisième cas (D-125 point 2). À dire dans le guide. »
- **Raison** : le titre « Un jour sans ménage réussi, le porteur reçoit le texte » promet plus que ce que le porteur a su en choisissant.

**c. Source du point 8.** Ajouter `alerte-porteur-menage-backend.md`. 8 b en reprend la date au millième et le test 9 ; l'en-tête en reprend la migration.

**d. « À aligner », deux lignes.**
- **Proposé** :
  - « le guide du réglage de l'alerte, à écrire (Back-end avec UX) : les conditions de 8 b, la ligne du registre (8 c), l'essai après 18h30, ce que l'alerte ne voit pas. Texte pour le porteur : il passe par le circuit ; »
  - « `docs/etape-6/donnees.md`, la ligne « l'alerte reste à construire » (D-119 point 6, D-125 point 2), à la construction. »

### 9. La « Source » et la « Lecture de l'équipe » : dire cette passe

- **Actuel (« Source »)** : « Cohérence relit 5 e et 8 avant l'inscription. »
- **Proposé** : « Cohérence a relu 5 e et 8 (`<fichier de ce rapport>`, compatible avec réserves ; corrections appliquées). »
- La phrase de la Lecture, « Cohérence l'admet dans la délégation à cette condition », reste juste pour la règle 18. Pour la règle 20, la correction 3 b la porte.

## Ce qui est correct, à ne pas retoucher

- **La règle finale et D-116 point 4 e** : la modification est dite, avec la phrase remplacée.
- **D-122 point 2** : « précise et ajoute à sa lettre », avec le cas de Hugo dit au porteur.
- **Tiennent bien** : D-044 point 1, D-066 point 4, et D-065 point 2, laissé suspendu.
- **Le texte de l'alerte** applique D-125 point 2 : un seul texte, titre fixe, les deux secours écartés pour la bonne raison.
- **Le « tu »** est signalé comme un choix.
- **Vocabulaire** : rien ne glisse. « Jour de jeu » est défini dans `regles.md`. « Nettoyage » pour « ménage » est assumé et expliqué.

## Limites

- **Non relus dans cette passe** : `docs/decisions.md` en entier, `docs/projet.md` (dont le §9) et `docs/vision.md`. C'est un écart à ma définition.
- **Lus** :
  - D-044, D-052, D-065, D-066, D-075, D-102, D-110, D-122, D-125 ;
  - D-116 point 4 e et sa « Lecture de l'équipe » ;
  - D-115 point 24, D-117 point 7 a, et la phrase de D-119 point 6 ;
  - la règle 20 et la définition du jour de jeu ;
  - les huit rapports cités et les deux du Vérificateur.
- **Cités d'après les avis, non lus** : D-117 point 5, D-118 point 2, D-120 point 3, D-115 point 22, et l'avis du matin de Game design (`deux-tensions-meme-dimanche-game-design.md`). S'il porte « D-115 point 24 tient », la correction 4 garde sa précision, mais pas sa raison.
- **Correction 3 b** : l'effet sur Le Pas de Côté vient du piège 1 de Back-end, raisonné sur le code et joué par personne. Je n'ai vu aucun code.
- **Correction 2** : le sens étroit de « change le calcul » est celui de Back-end. Si l'orchestrateur veut la fenêtre aussi pour les corrections, D-044 point 1 est touché, et la question va au porteur.
- **Longueur** : ces corrections allongent une entrée déjà longue. Je n'en juge pas.
- **À tester avec de vraies personnes** : rien de neuf.

Fichiers :
- (scratchpad de la session) d125-brouillon.md
- docs/decisions.md
- docs/etape-6/regles.md
- docs/etape-6/rapports/phrase-dimanche-regle-finale-game-design.md
- docs/etape-6/rapports/phrase-dimanche-relue-game-design.md
- docs/etape-6/rapports/phrase-dimanche-relue-backend.md
- docs/etape-6/rapports/corrections-lundi-matin-contenu.md
- docs/etape-6/rapports/corrections-lundi-backend-second-avis.md
- docs/etape-6/rapports/alerte-porteur-menage-texte-ux.md
- docs/etape-6/rapports/alerte-porteur-menage-juridique.md
- docs/etape-6/rapports/alerte-porteur-menage-backend.md
- docs/etape-6/rapports/d126-brouillon-verificateur.md
- docs/etape-6/rapports/d126-contre-relecture-verificateur.md
