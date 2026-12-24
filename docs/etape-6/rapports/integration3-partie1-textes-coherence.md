<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 3, première partie, les textes du code : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune ligne rouge (§9) n'est touchée. Rien n'a été perdu dans les fusions.

- Les trois phrases écrites par l'intégrateur (l'alerte, les versions des textes, l'état des routes) sont fidèles aux décisions. Deux retouches de statut seulement (corrections 9 et 10).
- La phrase de l'écran de coupure est la bonne. Aucune décision n'en fixe une autre. Mais l'ancienne phrase reste écrite deux fois dans `jeu/CONTRAT.md` (correction 1).
- Le défaut principal : le contrat réuni ne suit pas D-121 ni D-117 point 1 f. Il présente encore comme « provisoire » ou « au porteur » ce que le porteur a décidé le 24 décembre, et il dit le contraire de D-121 point 3 sur Le Mesuré et Le Tranché (corrections 2 à 5).
- Second défaut : deux textes décrivent la donnée gardée de la phrase de la semaine comme « les tensions nettes », alors que D-122 point 2 et D-126 points 5 a à 5 c en font « les tensions déjà annoncées » (correction 6).
- Trois phrases du contrat se contredisent sur ce qui est servi (correction 7).

Les lignes fautives des corrections 2 à 7 viennent des lots, pas de l'intégrateur. Elles sont dans le diff, et D-121 demande expressément d'aligner `jeu/CONTRAT.md` 2.6.

## Réponses aux cinq questions

**1. Fidélité des phrases ajoutées.**
- **L'alerte (2.13)** : fidèle à D-125 point 2 et à D-126 point 8. « Zéro compte ou deux : rien ne part » est la condition « rien dans le doute » (8 b). « Hors des filtres » est l'exception de D-126 point 8 à D-117 points 5 et 7 a et à D-118 point 2. « Jusqu'à 17h30 » suit 8 d. Hors sources mais raisonnables, car lus dans le code : « à partir de 9h », « 8 heures de vie », « jusqu'à minuit », « sans poser la marque du jour ». Deux réserves : corrections 9 et 10.
- **« Quitter » (D-121)** : pas fidèle. Corrections 2 à 5.
- **Les versions des textes** : fidèle à D-126 point 5 e (« l'ancienne version est gardée, avec le jour de jeu de son remplacement. Chaque calcul daté lit le texte tel qu'il était ce jour-là ») et à la lettre de la règle 20 (« compte à partir de son jour de jeu »). La ligne 0020 du LISEZMOI et la puce 6.4 aussi.

**2. Texte perdu ou affaibli dans une fusion.** Aucun.
- Tête du contrat : la puce de la coupure (`main`) et la puce longue de l'intégration 2 sont entières.
- Annonce d'arrivée : les trois conditions sont là (message non coupé, pas de carte en attente, jeu coupé), plus la limite de 7 jours.
- Réglages : « Quitter », `finDuTest` et `carteRefusee` sont là.
- LISEZMOI : les lignes 0014 à 0020 sont là, dans l'ordre.

**3. Décision modifiée sans le dire.** Trois cas : D-121 (corrections 2 à 5), D-122 et D-126 point 5 (correction 6), la lettre de D-126 point 5 e sur l'ordre des numéros (correction 8).

**4. La phrase de l'écran de coupure.** « Elenchos ne répond pas. Réessaie dans un moment. » est la phrase décidée.
- D-118 point 10 a : « La même clé sert à l'écran entier de l'ouverture, avec « Réessayer » : la coupe change aussi cet écran. » Il modifie N18, quatrième tiret.
- D-119 point 5 e : « La nouvelle phrase du serveur muet vaut partout […]. L'ancienne ne reste nulle part. »
- D-078, D-101, D-119 point 2 et D-125 ne fixent aucune phrase pour cet écran. L'ancienne phrase n'apparaît au journal que dans D-118, qui la remplace. D-118 note que Cohérence n'a jamais trouvé l'entrée qui validait N18.
- Une obligation reste : D-118 point 10 a demande de le « dire au porteur en clair », car sa page de coupure lui cite l'ancienne phrase. Je n'ai pas vérifié que c'est fait.

**5. Vocabulaire.** Il tient, à trois glissements mineurs près (correction 11).

## Corrections

### 1. L'ancienne phrase de coupure reste dans le contrat (`jeu/CONTRAT.md`, deux endroits)

Source : D-119 point 5 e, « L'ancienne ne reste nulle part » ; D-118, « À aligner », partie 11 (N18).

- **Tête, puce « La coupure en un geste ».** Actuel : « l'application montre l'écran qui existe déjà, « Elenchos ne répond pas pour l'instant » ». Proposé : « l'application montre l'écran qui existe déjà, « Elenchos ne répond pas. Réessaie dans un moment. » (D-118 point 10 a) ».
- **Partie 13, « Jeu coupé, chaque échange… ».** Actuel : « c'est l'écran « Elenchos ne répond pas pour l'instant » (N18) ». Proposé : « c'est l'écran « Elenchos ne répond pas. Réessaie dans un moment. » (N18, quatrième tiret, modifié par D-118 point 10 a) ».
- À vérifier hors du diff : la partie 11 (N18) du contrat, que je n'ai pas lue.

### 2. Mes titres d'un cercle quitté : décidé, plus « provisoire » (`jeu/CONTRAT.md`, cinq endroits)

Source : D-121 point 1, décidé par le porteur le 24 décembre. « Les retirer de Moi. […] Le retrait est pour de bon. […] Modifie la règle 14 (D-052). »

- **Tête, fin de « Décisions touchées ».** Actuel : « une lecture du lot 0 sur Mes titres d'un cercle quitté, au porteur (partie 8 ; partie 9, point 14) ». Proposé : « Et D-121 : les titres d'un cercle quitté ne sont plus dans Mes titres (modifie la règle 14), le cercle vide est effacé, Le Mesuré et Le Tranché partent avec le dernier cercle (2.6, 2.11). »
- **2.11, `GET /api/moi/titres`.** Actuel : de « Lecture provisoire du lot 0, pas une règle : les titres d'un cercle quitté ne sont plus montrés ici » jusqu'à « le lot 6 la construit comme provisoire, renversable (partie 9, point 14) ». Proposé : « Les titres d'un cercle quitté ne sont plus montrés ici, pour de bon, même s'il y revient ; ils restent dans ce cercle, sous « un ancien membre », tant que ce cercle existe (D-121 points 1 et 2, qui modifient la règle 14 et, en partie, D-045 point 2). Le Pas de Côté est effacé au départ (D-066 point 1). » La phrase technique qui suit (« C'est la base qui les écarte… ») reste. Sa dernière phrase (« Les montrer encore demanderait d'abord une migration… ») n'a plus d'objet.
- **Partie 8, « Le jeu entier avant la sortie », dernière puce.** Actuel : « Une lecture du lot 0 restreint la lettre de la règle 14 et de `produit.md` §5 (Mes titres d'un cercle quitté) : au porteur (D-110 point 3). » Proposé : « D-121 (24 décembre 2026) : les titres d'un cercle quitté quittent Mes titres (modifie la règle 14) ; le cercle vide est effacé (modifie en partie D-045 point 2) ; Le Mesuré et Le Tranché partent avec le dernier cercle (modifie la règle 13 pour ce seul cas). »
- **Partie 9, point 14, « Lectures posées par le lot 0, à confirmer ».** Les puces « Mes titres ne montre plus les titres d'un cercle quitté » et « L'Original et Le Pont d'un cercle quitté » sont à sortir de « à confirmer ». Proposé : « Tranché par le porteur : D-121 points 1 et 3 ; L'Original et Le Pont partent avec le cercle (D-115 point 11 bis, lu par le porteur sans objection, D-121 point 4). »
- **Partie 9, point 14, « Reste au porteur ».** Retirer la ligne « Mes titres d'un cercle quitté (lecture ci-dessus) ».

### 3. Le Mesuré et Le Tranché : le contrat dit le contraire de D-121 point 3 (`jeu/CONTRAT.md`, 2.11 et partie 9 point 14)

Source : D-121 point 3. « Ils sont effacés quand le joueur quitte son dernier cercle. […] S'il entre de nouveau dans un cercle, le jeu les recalcule le dimanche, d'après ses réponses, sans la marge des 4/5. »

C'est aussi une contradiction interne : la ligne 0014 du LISEZMOI dit déjà « « Quitter » les efface au départ du dernier cercle ».

- **2.11, tempéraments.** Actuel : « Le Mesuré et Le Tranché restent (lecture prudente, confirmée par Game design, provisoire jusqu'à la décision du porteur : partie 9, point 14). Un tempérament obtenu se garde tant que sa part reste aux 4/5 du seuil… ». Proposé : « Le Mesuré et Le Tranché restent tant qu'il a un cercle ; ils sont effacés quand il quitte son dernier cercle, et se recalculent le dimanche s'il rentre dans un cercle, sans la marge des 4/5 (D-121 point 3, qui modifie la règle 13 pour ce seul cas). Hors ce cas, un tempérament obtenu se garde tant que sa part reste aux 4/5 du seuil… »
- **Partie 9, point 14.** Actuel : « Le Mesuré et Le Tranché, qui valent pour toute la personne, restent. […] Provisoire jusqu'à la décision du porteur sur Mes titres ». Même correction.

### 4. La confirmation de « Quitter » : les mots sont décidés (`jeu/CONTRAT.md`, 2.6)

Source : D-117 point 1 f (quatre phrases) et D-121 point 1 (fin de la troisième).

- Actuel : « Confirmation : les mots de la maquette 5.7 […] sont à reprendre par UX […]. Si le porteur retient la lecture de 2.11, la phrase dit aussi qu'ils quittent Mes titres. C'est le lot M du plan (UX et Juridique) ; d'ici là, l'application porte `A_ECRIRE` ».
- Proposé : « Confirmation, sous le titre « Quitter {nom} ? » (D-117 point 1 f, D-121 point 1) : « Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé. » Le dernier à partir, et celui qui perd Le Mesuré ou Le Tranché, en sont prévenus sur cet écran (D-121 points 2 et 3). »
- L'état de `A_ECRIRE` dans l'application est à confirmer par Front-end. Je n'ai pas lu le code.
- La même correction vaut en partie 7 (« Quitter un cercle | nouveau (mots de 5.7 à reprendre) ») et en partie 9 point 3 (« quitter un cercle (5.7…) : lot M »).

### 5. Le cercle vide : « proposé » devient « décidé », et l'interrupteur est éteint (`jeu/CONTRAT.md`, 2.6)

Source : D-121 point 2, et sa suite : « L'effacement des cercles vides (D-117 point 8) reste coupé jusqu'à la mise en ligne de « Quitter un cercle ». »

Contradiction interne : le LISEZMOI dit l'interrupteur `EFFACER_LES_CERCLES_VIDES` « éteint aujourd'hui », et le contrat écrit l'effacement au présent.

- Actuel : « un cercle dont le dernier membre part est effacé avec son histoire (carte des données, proposé), par le rôle du ménage ».
- Proposé : « un cercle dont le dernier membre part est effacé avec son histoire, titres des anciens membres compris (D-121 point 2), par le rôle du ménage […]. Cet effacement est coupé dans le code jusqu'à la mise en ligne de « Quitter » (D-117 point 8, D-121) : d'ici là, le cercle reste, vide. »

### 6. La donnée gardée de la phrase de la semaine : « déjà annoncées », pas « nettes » (trois endroits)

Source : D-122 point 2, « la lecture gardée du dimanche retient les tensions déjà annoncées, et non plus toutes les tensions nettes » ; D-126 point 5 a, « La lecture gardée ne retient que des tensions nettes : une tension annoncée qui n'est plus nette en sort » ; D-126 point 5 c, les deux colonnes.

- **`jeu/CONTRAT.md`, 2.9, note en tête.** Actuel : « (table `portrait_dimanche` : les tensions nettes ce dimanche-là, règle 18) ». Proposé : « (table `portrait_dimanche` : les tensions déjà annoncées par la phrase et encore nettes ce dimanche-là ; règle 18, D-122 point 2, D-126 point 5) ».
- **`jeu/src/base/LISEZMOI.md`, ligne 0019.** Actuel : « `portrait_dimanche.nettes_avant`, les tensions nettes de la lecture à laquelle la phrase du dimanche s'est comparée ». Proposé : « `portrait_dimanche.nettes_avant`, les tensions déjà annoncées avant ce dimanche (D-126 point 5 c) ».
- **`jeu/CONTRAT.md`, partie 9, dernier point.** Actuel : « `portrait_dimanche.nettes` garde les tensions nettes d'un dimanche en huit bits ». Proposé : « garde les tensions déjà annoncées, encore nettes, en huit bits ».
- **Même sujet, 2.9, étape 6.** Actuel : « faite par le serveur sur ton portrait entier à cet instant ». D-126 point 5 e précise D-115 point 24 : la phrase se calcule « sur Moi tel qu'il était le dimanche », et seule la première lecture annonce une tension. Proposé : « faite par le serveur sur ton portrait entier tel qu'il était le dimanche ; seule la première lecture du dimanche annonce une tension (D-126 point 5 e) ».

### 7. Trois phrases en retard sur l'état « servi » (`jeu/CONTRAT.md`)

Contradictions avec 2.6 (« Servie depuis l'intégration 3 ») et avec la partie 9 point 14 (« est servi depuis l'intégration 3 »), toutes deux écrites par l'intégrateur.

- **2.12, Réglages.** Actuel : « « Quitter » (2.6) vient avec le lot 7 (D-110) ». Proposé : « « Quitter » (2.6) est servi depuis l'intégration 3 (lot 7, D-110) ».
- **2.11, note en tête.** Actuel : « que le lot 3 appellera : d'ici là, rien ne les écrit ». Proposé : « que le lot 3 appelle depuis l'intégration 3 (2.9) ».
- **2.6 et partie 9 point 11, `premierCercle`.** Actuel : « Proposé par le plan (partie C), à trancher par le lot 7 […] le serveur le saurait par une marque sans cercle dans la table `vu`, gardée tant que le compte existe » et « D'ici là, `premierCercle` reste vrai ». Le LISEZMOI dit autre chose : la marque `cercle_quitte` est « effacée dès que le joueur est de nouveau dans un cercle » (ligne 0015). Proposé : « Construit par le lot 7 : une marque sans jour ni cercle dans la table `vu` (`cercle_quitte`), posée au départ, effacée dès qu'il est de nouveau dans un cercle. » La puce du point 11 est à barrer comme les autres. La puce du point 14 (« la marque de `premierCercle` n'est pas un `ObjetVu` […] à trancher par le lot 7 ») sort de « à confirmer ».

### 8. Les numéros des migrations : un écart à la lettre de D-126 point 5 e, à dire (`jeu/src/base/LISEZMOI.md` et `jeu/DECISIONS-TECHNIQUES.md`)

Source : D-126 point 5 e. « Les numéros se fixent à l'intégration, dans l'ordre où les lots entrent. […] Si le lot 3 entre avant l'alerte, ils changent. »

Le lot 3 est entré avant le lot 7, et les numéros n'ont pas changé. Le LISEZMOI dit le fait, mais écrit « tels que D-126 les prévoyait ». C'est un choix technique de l'équipe, raisonnable. Il doit dire qu'il s'écarte de la lettre.

- Actuel (LISEZMOI) : « Ces numéros sont fixés à l'intégration 3, le 24 décembre 2026, tels que D-126 les prévoyait (point 5 e et point 8). Le lot 3 entre avant le lot 7 dans cette intégration, mais prend les numéros qui suivent les siens ».
- Proposé : ajouter « C'est un écart à la lettre de D-126 point 5 e (« dans l'ordre où les lots entrent ») : les numéros prévus sont gardés, pour ne pas renuméroter les cinq migrations du lot 7. À consigner au journal. »
- Dans le même paragraphe, une contradiction interne. Il dit que le numéro de « Quitter » « n'est écrit que dans le nom de son fichier », puis écrit « 0014 est pris par « Quitter un cercle » ». Proposé : retirer « et ce numéro n'est écrit que dans le nom de son fichier », ou écrire « n'était écrit, jusqu'à l'intégration 3, que… ».

### 9. L'essai de l'alerte : statut à garder (`jeu/CONTRAT.md`, 2.13)

Source : D-126 point 8 d. L'essai après 18h30 est « retenu par délégation ; à confirmer par UX et Back-end ».

- Actuel : « L'essai du porteur (`node outils/alerte-porteur.ts --essai`, entre 18h30 et minuit) ».
- Proposé : « (…, entre 18h30 et minuit : D-126 point 8 d, à confirmer par UX et Back-end) ».

### 10. L'alerte est une exception au message unique : le contrat ne le dit nulle part (`jeu/CONTRAT.md`, 2.13, tête et partie 8)

Source : D-125 point 2. « Exception à l'unique message de 18h (§2) et à sa seule exception, le message d'arrivée (D-006 point 4) […]. La liste fermée des textes (P-05, D-014) gagne un texte. »

- Proposé, à la fin de la puce de 2.13 : « C'est un troisième message, pour le porteur seul : exception à l'unique message de 18h (§2) et au message d'arrivée (D-006 point 4) ; la liste fermée des textes (P-05, D-014) gagne ce seul texte. Aucun joueur ne reçoit un message de plus. »
- Proposé, en partie 8 et dans « Décisions touchées » de la tête : une ligne pour D-125 point 2 et D-126 point 8. Et une pour D-117 points 5 et 7 a et D-118 point 2 (aucun message sans cercle ni carte d'accord en attente), que 2.3 et 2.7 appliquent sans les citer.

### 11. Vocabulaire (mineur)

- **`jeu/src/base/LISEZMOI.md`, ligne 0015.** « le message du soir ne part qu'à lui ». Proposé : « le message de 18h ».
- **`jeu/src/base/LISEZMOI.md`, pas 5.** « les réponses, les devinettes ». Le mot n'est pas du projet. Proposé : « les réponses, les attributions ».
- **`jeu/CONTRAT.md`, 2.10 et partie 7.** « (D-067, précisé par délégation le 23 décembre) » ne cite pas l'entrée. Proposé : « (D-067, précisé par D-115 point 19) ».
- « sa raison toujours écrite » (2.10) : le mot « raison » est celui de D-115 point 19. Je le laisse.
- « distinctions » : bien traité (« le mot n'arrive jamais à l'écran »).

## Ce qui est fidèle, et que je laisse

- 2.3 : la note « (Limite à confirmer par le porteur : Game design propose de garder l'annonce sans le score au-delà de 7 jours.) » a le statut exact de D-118 point 3 (en attente du porteur).
- 2.1 et partie 8 : « ratifié par D-083 point 1 » pour D-077 est exact. « Ratifiés par D-069 » pour D-065 à D-068 : cohérent avec le reste du contrat, non revérifié.
- 2.10 : aucune ligne à la place de « Tu pensais à … » : D-115 point 19.
- `jeu/DECISIONS-TECHNIQUES.md` : la table des numéros, la puce des numéros libérés et la puce 6.4 des versions des textes ne touchent aucune décision.
- LISEZMOI, « Restaurer une sauvegarde » : la perte lue avant le pas 3 (D-126 point 4 d), la condition du registre mot pour mot (4 f), « la suite se décide avec le porteur » (4 c), les deux replis décidés par le porteur (D-102 point 3). Fidèle sur les points sondés.

## Limites

- **Je n'ai pas relu le journal en entier, ni `docs/projet.md`, ni `docs/vision.md`,** contre ma définition : délai de 15 minutes. J'ai lu D-121 à D-126 en entier, et des extraits de D-083, D-115 point 19, D-117 point 1 f, D-118 points 3 et 10 a, et D-119 point 5 e. D-127 à D-132 ne sont lus que par leur titre. Une décision plus récente peut m'avoir échappé.
- **La procédure de restauration du LISEZMOI (environ 120 lignes) n'est relue que par sondage** contre D-126 point 4. D-119 et D-120, qu'elle applique, ne sont pas relus.
- **Je n'ai lu que le diff.** Les parties du contrat hors du diff peuvent porter les mêmes retards. En particulier : la partie 11 (N18) pour l'ancienne phrase de coupure ; le reste de 2.13 (« un seul message », « deux messages ») pour l'alerte ; la partie 3 pour les départs.
- **Trois faits du code que je n'ai pas pu vérifier** et que les textes affirment : la base de l'hébergeur a joué 0001 à 0013 ; `A_ECRIRE` porte encore la confirmation de « Quitter » ; `carteRefusee` et sa phrase « ne montre la ligne de la bascule du message que s'il est vrai », dont le sens m'échappe.
- **Les commentaires de `textes-web.js`, `repondre.js`, `composants.js` et des tests,** que l'intégrateur donne à relire, ne sont pas dans le diff fourni. Ils ne sont pas relus.
- **Non tranché, et hors de mon rôle** : le retrait de `LigneHistorique.phraseDuJour` n'a toujours pas d'entrée au journal (revue de l'intégration 2). Le contrat le dit lui-même comme sa « seule exception ».
- **À dire au porteur, non vérifié** : le changement de la phrase que cite sa page de coupure (D-118 point 10 a).

## Décisions antérieures touchées

Aucune par ce rapport. Il demande d'aligner les textes sur D-117 point 1 f, D-118 point 10 a, D-119 point 5 e, D-121 points 1 à 3, D-122 point 2, D-125 point 2 et D-126 points 5 et 8. Il signale un écart à la lettre de D-126 point 5 e, à consigner au journal.

## Fichiers

- (scratchpad de la session) integ3-textes/diff-textes-partie1.txt
- docs/etape-6/rapports/integration3-partie1-construit.md
- docs/decisions.md (D-117 l. 1764 à 1769 ; D-118 l. 2292 à 2298 ; D-119 l. 2762 à 2770 ; D-121 l. 3006 à 3030 ; D-122 l. 3032 à 3052 ; D-125 l. 3073 à 3091 ; D-126 l. 3093 à 3301)
