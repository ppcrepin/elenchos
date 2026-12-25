<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'annonce et la note de l'intégration 4 : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune ligne rouge n'est touchée et aucune décision du porteur n'est contredite. Il reste dix écarts : deux qui comptent dans l'annonce (1 et 2), une entrée à écrire au journal (3), et sept retouches. Les écarts 9 et 10 sont à vérifier avant de corriger.

## Les cinq points demandés

1. **Décisions modifiées sans le dire : une.** La fenêtre du dimanche est étendue à l'iPhone 25 sans entrée au journal, et l'annonce ne dit pas que c'est une règle de l'équipe (écarts 1 et 3). Le journal s'arrête à D-143.
2. **La phrase du plus petit iPhone : à la lettre.** Les cinq phrases de l'annonce sont celles de `docs/etape-6/rapports/fermer-colle-ux.md`, partie 3 b, que D-140 point 6 désigne. « L'écran du vote » doit rester tel quel. Seule réserve : la sixième phrase ajoutée (écart 8).
3. **Le mode d'accord : aligné.**
   - L'annonce dit « Votre « allez-y » vaudra pour les deux », puis « une question suivra : celle du moment ».
   - Le chemin dit la même chose en partie 1 (dimanche, ligne de la mise à jour) et en partie 6, geste 3.
   - D-102 point 2 n'est pas modifié : demander l'accord est plus prudent que l'accord par défaut, comme pour D-141 point 2.
   - « Vaudra aussi pour cet effacement » tient D-102 point 3.
4. **Les dates : justes.**
   - Premier jour le 22 décembre, donc jour 27 le 17 janvier et jours 28 à 30 les 18, 19 et 20 janvier.
   - Le 30 décembre plus 21 jours donne le 20 janvier : « jusqu'au mercredi 30 décembre » est juste.
   - Les jours de la semaine sont justes : D-141 point 4 dit le 25 un vendredi.
   - L'annonce, la note et le chemin (partie 2) concordent. La partie 1 du chemin n'a pas suivi (écart 10).
5. **Les quatre points « à confirmer » de Back-end (son rapport, partie 3) :**
   - **D-119 point 2 a, la version d'avant devient `5144f10` : confirmé.** C'est le même geste que D-140 point 1, par délégation. La troisième puce de la règle 1 est mot pour mot celle de D-140 point 1. Mais le journal ne le porte pas (écart 3).
   - **D-140 point 4, la puce retirée : confirmé.** La décision ne change pas. La limite visait un retour vers une version qui n'annonce pas les badges, et `5144f10` annonce les mêmes. La puce doit revenir dès qu'une version change le calcul ou l'annonce des badges : à écrire dans l'entrée (écart 3). C'est lu dans le code, pas joué (limite 7 de Back-end).
   - **D-140 point 2 pour l'iPhone 25 : ce n'est pas une lecture, c'est une extension.** D-140 point 2 dit « la première version qui montre la phrase de la semaine, celle-ci », c'est-à-dire celle de Chrome. Voir les écarts 1 et 3.
   - **« Les quatre mots y sont. » : tient sur le fond, étend la lettre.** Elle ne porte ni nombre de la vraie base ni capture, et D-120 point 2 admet « le nombre de migrations jouées ». Mais la liste de D-140 point 1 est fermée et ne la contient pas (écart 6).

## Les écarts

### Dans l'annonce

**1. La fenêtre du dimanche est dite trop large, et sans son statut.**
- Actuel : « Rien ne part du dimanche 18h au lundi 18h : c'est le soir de la phrase de la semaine. »
- Proposé : « Cette version ne part pas du dimanche 18h au lundi 18h : c'est le soir de la phrase de la semaine. C'est une règle que nous nous donnons ; vous pouvez la lever. »
- Pourquoi : « Rien » contredit le chemin, partie 4 (« Ne sont pas visés » : les deux réglages du lundi, une réparation qui suit) et partie 1 (« Un défaut vu le dimanche soir se répare le lundi matin »).
- Le statut manque : D-126 point 5 e et D-140 point 2 disent que le porteur peut la lever. L'annonce précédente le disait (« Nous lui étendons donc notre règle du dimanche »).
- Décisions touchées : D-126 point 5 e, D-140 point 2, D-075 point 2 (restreint une fois de plus), D-102 point 1 (dit au porteur).

**2. « Votre soir de jeu passe aussi au lundi » se contredit.**
- Actuel : « Si l'application n'est pas prête à 17h30, installez-la le lundi 28 après 18h. Votre soir de jeu passe aussi au lundi. »
- Le chemin, 3.1, définit le soir de jeu : « votre réponse avant 18h et la révélation », avec la version 25. Installée le lundi après 18h, la 25 ne peut pas porter la réponse d'avant 18h de ce lundi. Le soir de jeu tombe alors le mardi 29, et l'envoi le mercredi 30.
- Le chemin, partie 1, dit autre chose : « Si la version n'est pas dans TestFlight le dimanche vers 17h, votre soir de jeu passe au lundi. L'envoi recule alors d'un jour (mardi 29). » Il ne dit pas quand installer.
- Deux options :
  - **A (recommandée) : garder « le lundi après 18h », et dire le vrai coût.** « Si l'application n'est pas prête à 17h30, installez-la le lundi 28 après 18h. Votre soir de jeu passe alors au mardi 29. » Le chemin est à aligner (partie 1 ; partie 6, geste 3). C'est cohérent avec la prudence de la partie 4.
  - B : installer dès qu'elle est prête, jouer le lundi, envoyer le mardi. Cela suit la lettre du chemin, mais fait paraître la phrase d'un portrait flou à une relecture. C'est ce que la fenêtre veut éviter (limite 5 de Back-end).
- Le seuil de 17h30 et « après 18h » sont un arbitrage de l'orchestrateur, hors sources. Il est raisonnable, mais à inscrire (écart 3).
- Décisions touchées : D-140 point 2 ; chemin, parties 1, 3.1 et 4.

**7. « Vos proches l'auront à la sortie » (mineur).**
- Proposé : « Vos proches sur iPhone l'auront à la sortie. »
- Pourquoi : les proches sur Android jouent déjà dans Chrome (D-098 point 1 ; chemin, 9.7).

**8. La phrase ajoutée après celle d'UX (mineur).**
- Actuel : dans la même puce, après la phrase imposée, « Ce plus petit iPhone n'a été essayé que dans un navigateur réglé à sa taille. »
- Proposé : la sortir de la puce et la rattacher à « Rien n'a été vu sur un vrai iPhone ». La lettre de D-140 point 6 reste alors seule dans sa puce.
- À vérifier : que l'essai sur le simulateur en 320 × 568 n'a pas eu lieu. `fermer-colle-ux.md` le demandait « avant la version ». Sans preuve, c'est une hypothèse.

### Dans la note

**3. Cinq choix par délégation n'ont pas d'entrée au journal.**
- Actuel, dans les renvois de la note : « D-140 point 2, lu pour la première version qui montre à l'iPhone la phrase d'un portrait flou » ; « mise à jour pour `5144f10`, par délégation (D-102 point 1) ». Le rapport de Back-end le dit : « Ce n'est pas encore une entrée du journal. »
- Proposé : une entrée D-144, « décidé par délégation, renversable », avant l'envoi de l'annonce. Elle porte :
  - a) la lettre de D-119 point 2 a passe à `5144f10` ;
  - b) la fenêtre du dimanche est étendue à la version qui montre à l'iPhone 25 la phrase d'un portrait flou. Elle étend D-126 point 5 e et D-140 point 2, et restreint D-075 point 2 ;
  - c) un retour en arrière le dimanche soir, qui retire cette phrase des relectures de l'iPhone 25, est jugé acceptable en urgence, par analogie avec D-140 point 2, troisième tiret ;
  - d) la puce du badge non annoncé est retirée de la règle 1 tant que la version d'avant annonce les mêmes badges. D-140 point 4 tient ;
  - e) « Les quatre mots y sont. » entre dans la liste de D-140 point 1 ;
  - f) l'installation de la 25 hors de la fenêtre (écart 2).
- Dans les renvois de la note, remplacer « lu pour » par « étendu à », et citer la nouvelle entrée.
- Décisions touchées : D-102 point 1, D-119 point 2 a, D-126 point 5 e, D-140 points 1, 2 et 4, D-075 point 2.

**4. « C'est acceptable en urgence » est dit comme un fait.**
- Actuel, « Après un retour en arrière » : « C'est acceptable en urgence. »
- Proposé : « Nous le jugeons acceptable en urgence. »
- Pourquoi : D-140 point 2 ne le dit que pour Chrome (« L'équipe le juge acceptable en urgence »). Pour l'iPhone 25, c'est la lecture de Back-end, tant que D-144 n'existe pas.

**5. La version minimale est dite sans sa condition.**
- Actuel : « Elle passe à 25 le lundi matin, par un réglage, avec son guide. »
- Proposé : « Elle passe à 25 le lundi matin, par un réglage, avec son guide, une fois la 25 installée sur votre iPhone. »
- Pourquoi : chemin, 3.1 (« dès que la version 25 est installée sur votre iPhone : c'est une condition de Juridique ») et partie 1, lundi (« ce qu'elle attend : la version 25 installée »). Dans le cas de l'écart 2, la 25 n'est pas installée le lundi matin. Le réglage forcerait alors la mise à jour en pleine fenêtre.
- Décision touchée : D-141 point 1.

**6. « Les quatre mots y sont. » : la lettre de D-140 point 1 est étendue sans le dire.**
- Actuel, dans les renvois : « ce que le porteur écrit reste borné (D-048 ; D-120 point 2 ; D-140 point 1…) ».
- Proposé : « s'ajoute à la liste de D-140 point 1, par délégation (D-144 e) : ni nombre de la vraie base, ni capture ; le nombre de migrations jouées est admis par D-120 point 2 ».
- Pas de changement dans le corps de la note.

**9. L'ordre de `garde des badges` et de `pret` (mineur, à vérifier).**
- Actuel, « Les badges rares » : « Au démarrage, juste avant `pret`, le journal dit […] `garde des badges` ».
- D-141 point 5 consigne ce que le vrai journal a montré le 25 décembre : « `textes inchanges`, `pret`, `garde des badges` avec `1`, puis `horloge en marche` ». C'est l'ordre inverse.
- Back-end suit le code (`principal.ts`, l. 274 et 275). Je ne sais pas lequel est juste.
- Proposé : « Au démarrage, près de `pret` », sans ordre. Les quatre mots du contrôle ne sont pas touchés : leur ordre concorde avec D-141 point 5.

### Dans le chemin

**10. La partie 1 n'a pas suivi la partie 2 sur les textes (à corriger hors de ce livrable).**
- Actuel, partie 1 : « le texte du jour 28 s'il est entré au lot » ; « celui du jour 29 est en vérification, les suivants restent à écrire » ; échéances « le 3 janvier avec le lot d'aujourd'hui, le 4 avec le texte du jour 28 ». La partie 0, point 6, dit la même chose.
- Partie 2 : les jours 28, 29 et 30 « ont passé toutes leurs vérifications et sont entrés au lot ».
- Proposé : aligner la partie 0 et la partie 1 sur la partie 2. Avec le jour 30 en ligne, la marge de 14 jours tient jusqu'au 6 janvier.
- L'annonce suit la partie 2. Elle est juste si la partie 2 l'est.

## Ce qui tient, vérifié

- D-102 point 2 : la version est annoncée avec son contenu avant l'« allez-y ». La note garde « jamais entre 17h30 et 18h30 » et « ni pendant qu'Apple relit une version ». L'annonce ne les répète pas : ce n'est pas un écart, la note est jointe.
- D-102 point 3 et D-048 : l'envoi à Apple « reste votre geste ». L'effacement d'un compte créé par le lien est couvert par un « allez-y » explicite. Aucun nombre de la base ni aucune capture n'est demandé.
- D-120 point 2 et D-141 point 5, complément : « Ne nous envoyez aucune capture du journal » est gardé. Le nombre de cercles vides reste au porteur.
- D-126 point 5 e : la règle 4 de la note est fidèle (seuil ou constante, correction de texte, levée par le porteur).
- D-140 point 6 : filet, fondu et voile en sombre sont dits, et la phrase d'UX est dans l'annonce de l'iPhone.
- D-141 points 1 et 4 : le porteur seul, aucune version chez Apple, `5144f10` en ligne, 25 secondes de chevauchement.
- D-143 point 3 : la réparation part le dimanche 27. La note demande de dire tout retour avant l'envoi, comme le chemin (partie 1, lundi).
- D-082 : aucun code de décision dans le corps de l'annonce, renvois à la fin.
- Lignes rouges du §9 : rien ne les touche dans les deux textes.
- Vocabulaire : « phrase de la semaine », « cercle », « révélation », « portrait » sont tenus. Rien à signaler.

## Limites

- **Lecture partielle.** Je n'ai pas relu en entier `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu en entier D-048, D-102, D-140, D-141 et D-143 ; de D-120, le point 2 ; de D-126, l'en-tête et le point 5 e, et la règle des heures telle que `CLAUDE.md` la résume. Je n'ai pas relu la lettre de D-119 point 2, ni D-126 point 1 a (l'ordre de la règle 1) : je m'en tiens à ce que D-140 point 1 en dit.
- **Rien n'est vérifié dans le code.** Restent à vérifier sur le commit qui part :
  - les deux numéros à 25 (limite 1 de Back-end : ils valaient encore `null` sur `3d02df2`) ;
  - trois textes et non deux (limite 2 de Back-end) ;
  - la fin du défaut « le milieu » sur l'iPhone, que l'annonce affirme (« Les deux défauts […] partent avec elle ») ;
  - qu'un compte créé par le lien avant cette version est bien marqué par la réparation, ce que suppose « il sera effacé au bout de 30 jours ».
- **La question du moment n'est pas relue** : je ne l'ai pas vue. Les coûts d'un retard (mardi 29, mercredi 30) et la levée de la règle peuvent y être dits. L'écart 1 tient quand même : la phrase « Rien ne part » est fausse seule.
- **L'écart 9** oppose une trace du journal réel à la lecture du code. Je ne peux pas trancher.
- **Avec de vraies personnes** : rien de ce rapport ne le demande. Le test sur un SE de 2016, proposé par UX, reste dû.

Fichiers relus :
- `(scratchpad de la session)/annonce-integ4-jet2.md`
- `(scratchpad de la session)/annonce-integ3-jet8.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/rapports/note-mise-en-ligne-integration4-backend.md`
- `docs/etape-6/rapports/annonce-integration4-ux.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/rapports/fermer-colle-ux.md` (partie 3 b)
- `docs/decisions.md` (entrées citées)
