<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-126, brouillon : le rapport de Cohérence

## Verdict : compatible avec réserves

Le brouillon ne contredit aucune décision du porteur et ne touche aucune ligne rouge du §9. Il ne peut pas être inscrit tel quel, pour quatre raisons :

1. **Le point 4 est périmé.** Le rapport `lot7-serveur-tour10-construit.md` existe. Le dixième tour est construit (six commits, non relu, rien de poussé), et ce qu'il construit diffère du brouillon sur quatre points, dont le mot « effacer ».
2. **Le point 5 d décide d'avance de vider une table de données de joueurs.** C'est la réserve de D-102 point 3, « sans exception ». Le cas n'est pas attendu : il suffit de ne pas le décider.
3. **Le point 5 e peut rester dans la délégation, mais pas dans les mots du brouillon.** Il ajoute à la lettre de D-122, et le brouillon écrit le contraire.
4. **Plusieurs statuts ne viennent d'aucun rapport**, ou sont contredits par un fichier.

## Le point 5 e : délégation ou QCM ?

**Réponse : délégation, à trois conditions.** Deux écoles s'opposent.

- **Délégation (recommandé).** La phrase modifiée, « Seule exception : le joueur a lui-même répondu en retard entre-temps », vient de D-116 point 4 e, décidé par délégation. D-116 range déjà ce point parmi les règles changées « dans leur lettre, pas dans leur fond » (l. 1347). Pour le cas d'Éli, 5 e applique le choix du porteur : « Chaque tension devenue nette a son dimanche », option « les deux le même dimanche » non retenue (D-122 point 2). Garder le code construit irait contre ce choix. Le lot 3 n'est pas en ligne, et il attend l'« allez-y » du porteur (D-122, « Ce qui en découle ») : aucun joueur ne verra cette règle avant qu'il l'ait lue.
- **QCM.** D-110 point 3 garde au porteur « ce qui toucherait une règle du jeu ». Cohérence a écrit pour le point A de D-116 : « Retirer ce que la lettre validée donnait touche une règle du jeu » (l. 1590). Or, dans le cas de Hugo (un résumé à 18h05, une réponse en retard, une relecture le soir), la lettre de D-122, « dès qu'une lecture du dimanche a montré sa phrase », donnait l'annonce le soir même. 5 e la repousse d'une semaine. Je ne retiens pas cette voie : l'annonce est repoussée, pas retirée ; le cas est rare et ne peut pas être essayé avec de vraies personnes (Game design, limite 7) ; le porteur a demandé de ne trancher que les choix importants.

Les trois conditions :
- la correction 8 (dire que la lettre de D-122 reçoit un ajout) ;
- la correction 9 (la lecture de l'équipe) ;
- le porteur le lit dans le message d'après coup, avec le cas de Hugo, et au plus tard dans l'annonce de la mise en ligne du lot 3.

Si l'orchestrateur préfère la lecture stricte, le QCM de Game design est prêt et compatible avec le journal.

**Le point 5 b reste dans la délégation.** Il suit la dernière ligne de J10 (`docs/etape-6/regles.md`, l. 850, et non l. 840 comme le disent les « Limites »). La tension qui sort de la donnée gardée est une donnée dérivée qui se réduit, et Juridique y est favorable. Ce n'est pas « effacer pour de bon » au sens de D-102 point 3.

## Corrections

**1. État, lot 7 serveur (statut inexact).**
- Brouillon : « Le dixième tour est en cours (point 4) » ; « Demandés : 4 (lot 7 serveur, dixième tour, en cours) » ; « Demandées au dixième tour, en cours » ; « Restent les quatre corrections du point 4, demandées au dixième tour ».
- Source : `lot7-serveur-tour10-construit.md`, « Six commits, rien de poussé », « Travaux en cours, non relus ».
- Texte proposé, dans « État » : « lot 7 serveur : neuvième tour (`a51b9ac`) construit et relu, OK avec corrections (`lot7-serveur-tour9-revue-code.md`), avec une migration nouvelle, `0016-score-du-defi.sql`. Le dixième tour est construit, non relu : six commits après `a51b9ac`, rien de poussé (`lot7-serveur-tour10-construit.md`). »
- Dans la liste des statuts : « Construit, non relu : 4 (lot 7 serveur, dixième tour). »
- Ajouter ce rapport aux sources du point 4 et aux renvois.

**2. Point 4 d : le lien est fermé, pas effacé.**
- Brouillon : « au pas 3, on efface ceux qui sont ouverts dans la copie » ; dans la lecture de l'équipe, « Le lien servi depuis la copie, effacé au pas 3 (4 d) […] la sorte de ligne que le ménage efface déjà ».
- Source : tour 10, partie 4 : « chaque lien de la liste encore ouvert est fermé comme servi : c'est le geste du départ […] il ne rouvre, ne relie, ni ne crée rien ».
- Texte proposé pour le titre de 4 d : « **Un lien servi depuis la copie est refermé : au pas 1, on lit la liste des numéros des liens servis ; au pas 3, chaque lien de cette liste encore ouvert est fermé comme servi, sans désigner personne.** »
- Ajouter : « Un droit de plus pour le ménage : modifier l'heure de liaison d'un lien (`roles.ts`, sans migration). Une liste de plus, des numéros de liens, au régime de la liste des choix (D-120 point 1, conditions 1 à 3). Aucune règle écrite ne couvre les liens : D-120 nomme cinq choix. À faire confirmer par Juridique. »

**3. Point 4 d : la perte est plus large que ce que dit le brouillon.**
- Brouillon : « Ce qu'on perd : l'invitant doit envoyer un nouveau lien. »
- Source : tour 10, scène de Nadia et « Pour Juridique » : « Fermer un lien coûte à la personne qui l'avait pris de bonne foi ».
- Texte proposé : « Ce qu'on perd : la personne qui avait pris le lien de bonne foi après la copie n'est plus désignée par lui. Si son défi était en cours, sa réponse suivante est refusée et le ménage retire son défi : elle demande un autre lien. Le pas 5 nomme cette perte. »
- C'est le point de l'entrée le plus proche de « ce qui efface pour de bon ». Il reste dans la délégation : la restauration elle-même est une décision du porteur (D-119, D-120 point 2), le ménage applique sa règle habituelle, et le pas 5 le dit au porteur avant de rouvrir. À dire dans le message d'après coup, et à Juridique.

**4. Un choix construit au dixième tour manque à l'entrée : les scores déjà lus.**
- Brouillon, « Ne décide pas » : « l'annonce lue depuis la copie, qui revient (une liste des liens dont le score est encore en base…) ».
- Source : tour 10, commit `49ed44e` : « chaque score absent de la liste est effacé, comme le ferait la lecture de l'annonce ; le miroir part avec lui ».
- Ce choix est construit sans entrée au journal. D-120, « Ne décide pas », le nommait comme la seule perte qui va « vers le plus ».
- Texte proposé, en 4 e : « **e. Une annonce lue depuis la copie ne revient pas.** Au pas 3, le score d'un défi déjà lu dans la base perdue est effacé, et son miroir avec lui, comme le fait la lecture de l'annonce. Lecture de l'équipe : c'est rétablir un effacement que le geste de l'invitant avait déjà fait (D-120 point 1 ; même lecture que le rejeu des départs, D-119). Juridique n'a pas été consulté. Construit, non relu (dixième tour, `49ed44e`). **Met à jour D-120, « Ne décide pas »**, premier et deuxième tirets. »
- Retirer cette perte de « Ne décide pas » ; y garder l'entrée dans un cercle et le joueur provisoire.

**5. Point 4 c : trois écarts avec ce qui est construit.**
- « Le pas 1 compte quatre lectures » : le tour 10 en compte cinq, et le pas 3 sept. Texte proposé : « Le pas 1 compte cinq lectures, avec la liste des liens ; le pas 3 en reçoit sept. »
- « Le LISEZMOI dira comment on en sort (sa forme : « Ne décide pas ») » : c'est construit. Texte proposé : « Le repli ne sert plus que faute de liste, comme le prévoit D-120 point 1, condition 8. Le LISEZMOI ne le permet plus « si le rejeu des choix refuse ». Après le repli, la vérification conclut. **Change la procédure du neuvième tour ; aucune décision n'est modifiée.** » Retirer la ligne correspondante de « Ne décide pas ».
- « on s'arrête, et la suite se décide avec le porteur ; un développeur ne vient que si le porteur en appelle un » : le LISEZMOI construit dit « on s'arrête, et on appelle un développeur », deux fois. Il contredit D-120 point 2 (« seulement si le porteur en appelle un », une dépense, D-063 ; D-043 point 2). Texte à ajouter : « Le LISEZMOI du dixième tour écrit encore « on appelle un développeur ». À corriger avant sa relecture : « on s'arrête, et la suite se décide avec le porteur » (D-120 point 2). »

**6. Lot 7 serveur, « Ne décide pas » et « À aligner » : trois lignes déjà faites.**
- `SECRET_SESSION`, « À écrire à côté de ce secret » : fait (`d7bef9d`, non relu).
- La table des migrations du LISEZMOI : faite (`d7bef9d`, `fb49c1b`, non relu).
- À ajouter à « À aligner » : « `docs/etape-6/sortie/si-les-donnees-fuient.md`, page du porteur, dit « Le message de 18h continue » sans l'étape « supprimer les sessions » ; `jeu/DECISIONS-TECHNIQUES.md`, l. 154 (tour 10, partie 5). La page du porteur repasse par le circuit. »

**7. Point 5 d : ne pas décider d'avance de vider la table.**
- Brouillon : « Si l'intégration en trouvait une, la table serait vidée, comme Juridique le demande. Décidé par délégation, renversable. »
- Sources : D-102 point 3, « ce qui efface pour de bon des données de joueurs », « sans exception ». Un effacement fait n'est pas renversable. La revue du lot 3 : « Ce choix ne se pose que si le comptage n'est pas zéro », et « aucune voie n'est propre ». Le brouillon note lui-même un écart à « Pas de redite » de D-122 point 2.
- Texte proposé : « **d. Pas de migration des lignes gardées avant ce changement : il n'en existe aucune en ligne.** Avant la mise en ligne du lot 3, l'intégration compte les lignes de `portrait_dimanche` et écrit le compte à son rapport. Zéro est attendu. **Si le compte n'est pas zéro, on s'arrête : rien n'est vidé, et le lot 3 ne part pas. La question va au porteur (D-102 point 3), avec la recommandation de vider la table (Juridique) et ce que cela coûte : chaque tension déjà dite à ces joueurs l'est de nouveau, une par dimanche.** »
- Retirer en conséquence, dans la lecture de l'équipe, le tiret « La table des phrases vidée… » et « Le point 5 d ne change rien à ce qu'on joue… ».
- Corriger aussi le résumé du point 5 : « si l'intégration en trouvait une, la question irait au porteur ».

**8. Point 5 e : « sans toucher à sa lettre » est inexact.**
- Brouillon : « **Précise D-122 point 2, sans toucher à sa lettre** ».
- Source : D-122 point 2, « Une tension est annoncée dès qu'une lecture du dimanche a montré sa phrase. » 5 e réserve la forme 1 à la première lecture.
- Texte proposé : « **Précise D-122 point 2 et ajoute à sa lettre**, comme le point b : la forme 1 de la règle 18 ne vaut qu'à la première lecture du dimanche. « Dès qu'une lecture du dimanche » se lit « dès que la première lecture du dimanche ». Ce qui change pour un joueur : après un résumé lu à 18h05 et une réponse en retard, une relecture le soir n'annonce plus la tension ; elle vient le dimanche suivant (cas de Hugo). D-122 est une décision du porteur : la précision lui est dite, avec ce cas, au plus tard dans l'annonce de la mise en ligne du lot 3. Le porteur peut la renverser. »
- Le point 5 a doit porter une seule lettre. Texte proposé pour la règle : « Seule la première lecture du dimanche annonce une tension : elle est annoncée dès que cette lecture a montré sa phrase. La lecture gardée ne retient que des tensions nettes : une tension annoncée qui n'est plus nette en sort à la lecture gardée suivante ; redevenue nette, elle est annoncée de nouveau. » Puis la lettre de Game design du point e.

**9. Lecture de l'équipe : trois phrases à reprendre.**
- « Aucun point de cette entrée ne décide ce qui en relève » : vrai seulement après la correction 7.
- « Les points 5 b et 5 e touchent la règle 18 […] ni l'un ni l'autre ne change la règle » : texte proposé : « **Les points 5 b et 5 e changent la lettre de la règle 18, pas son fond** (lecture de D-116 pour son point 4 e). 5 b suit la dernière ligne de J10, validée par D-052 point 1. 5 e modifie une phrase décidée par délégation (D-116 point 4 e) et sert le fond choisi par le porteur en D-122 ; il retarde d'une semaine une annonce dans le cas de Hugo. Cohérence l'admet dans la délégation à cette condition : le porteur le lit avant la mise en ligne du lot 3. »
- « Décisions du porteur touchées : D-122 point 2, précisé (5 b et 5 e) » : écrire « précisé, avec un ajout à sa lettre ».

**10. Statuts venus du seul brief : les marquer.**
- Aucun rapport n'existe pour le septième tour du lot A, le septième tour du lot 3 ni le neuvième tour de l'intégration 1 (cherché par nom dans `docs/etape-6/rapports/`).
- Texte proposé, à chaque endroit, sur le modèle de D-119 : « demandé par l'orchestrateur ; aucun rapport encore ». Cela vaut pour « Le septième tour est en cours (point 7) », « Un septième tour est demandé (point 5 e) », « Un neuvième tour est demandé (point 2) », « lot 7 écrans, phase 8 », et pour les en-têtes des points 5 e et 7.
- Point 5 d, « lu dans le code par l'orchestrateur » : garder cette mention telle quelle. La revue ne le dit que pour `main` à son heure.

**11. La note de mise en ligne : deux statuts.**
- Brouillon, 1 d : « l'exception en cas de fuite est dite comme une question posée au porteur […] (« À aligner ») », et « À aligner » : « la phrase sur la question en attente est remplacée par la réponse du porteur ».
- Source : le fichier `docs/etape-6/sortie/note-mise-en-ligne.md`, lu aujourd'hui, dit déjà : « le porteur a répondu le 24 décembre, pas d'exception (D-125, point 1) ». Seul « entrée au journal à venir » reste à aligner.
- Conséquence : soit la note a changé après `ec8e005`, soit le fichier n'est pas commité. Dans les deux cas, « à `ec8e005`, dans `4b35d26` : c'est la version qui partira » est à vérifier, et le commit à nommer.
- La note est un texte pour le porteur. D-119 point 2 a exige « fait et relu » avant qu'elle parte. Le brouillon dit de `ec8e005` : « personne ne les a relus après coup ». Texte proposé pour le statut du point 1 : « c (sa forme) et d : faits après la revue, avec les mots de Cohérence ; non relus. **La note ne part pas au porteur avant la passe du Vérificateur** (circuit ; D-119 point 2 a ; D-124 point 2, « relue »). »

**12. Point 2 a : « celle de Chrome (D-124) ».**
- D-124 porte sur la phrase du message de 18h refusé depuis l'icône. Aucun rapport lu ne dit que `4b35d26` la contient.
- Texte proposé : « Elle part avec la prochaine mise en ligne, celle de la porte web (`4b35d26`), une fois annoncée (D-102 point 2). » Garder le renvoi à D-124 seulement si la phrase de l'icône est bien dans cette version.

**13. Point 6 : « Modifie » devient « consigné par D-125 ».**
- Brouillon : « **Modifie « À présenter au porteur » de D-120** » et « **de D-119** ».
- Source : D-125 point 3, entrée du porteur plus récente, dit déjà les deux (« dit au porteur pour information, sans question » ; « La question viendra au porteur prix en main »). Pas de contradiction, mais une entrée par délégation ne « modifie » pas ce qu'une entrée plus récente a déjà fixé.
- Texte proposé : « Déjà consigné par D-125 point 3. Cette entrée n'y ajoute que la raison du retrait et la suite. »

**14. Point 7 b : « Tient » ne peut pas s'écrire pour D-120 point 9.**
- Brouillon : « Tient, à vérifier par Cohérence : D-120 point 9 ».
- Source : D-120 point 9, deux conditions : l'écran « est vraiment vide », et « VoiceOver se pose sur le titre du premier écran qui a du contenu ». 7 b pose la main sur un titre pour VoiceOver seul, sur une attente sans contenu.
- Texte proposé : « **Touche la lettre de D-120 point 9**, décidé par délégation : quand l'attente précède la phrase du défi arrêté, la main se pose sur le titre « Aujourd'hui » de l'attente, et non sur le premier écran qui a du contenu. À faire juger par UX, qui a posé ces conditions, avant la construction. »

**15. Point 3 d : nommer D-014.**
- Ajouter : « Touche D-014 (écran 1.13) pour un état du bouton, comme D-119 point 5 b. » Hypothèse raisonnable ; le brouillon le relève lui-même.

**16. Point 5, « Ne décide pas », première ligne de la phrase de la semaine.**
- La perte et le retour entre deux lectures gardées sont un écart à la lettre de J10 (« Si L redevient net un jour, la phrase du dimanche dira de nouveau… »). Texte proposé, à la fin de la ligne : « Écart à la lettre de J10 pour ce seul cas, non décidé ici. »

## Lignes rouges et vocabulaire

- **§9** : aucune touchée. Le point 4 d protège « Rien ne sort du cercle » : un tiers lisait les réponses de l'invitant.
- **Vocabulaire** : rien ne glisse dans l'entrée. Pour le message au porteur, le mot à employer est « curseur », celui des deux questions qu'il a lues le matin (D-116, point B), et non « tension ».

## La longueur

Cible : environ 5 000 mots. Ce qui peut sortir sans perte, parce qu'un rapport le porte :

- **Point 1 a** : le texte entier de la règle 1. Renvoyer à la note, à son commit. Garder l'ordre des puces, « Écarté » et « Gardé tel quel ».
- **Point 2** : les mesures (182, 571, 439, 543, 110 à 148), la sonde, la liste des fichiers non relus. Garder la règle, les trois codes, « ne l'attend pas » et sa raison.
- **Point 3** : pour chaque lettre, le défaut et le « pourquoi » tiennent en une phrase avec le renvoi à la revue. Garder la règle, la décision touchée, le statut, la limite.
- **Point 4** : à réécrire d'après le tour 10, donc plus court ; le « pourquoi » de 4 d en trois lignes.
- **Point 5 e** : un seul exemple (il y en a deux, presque identiques) ; les options écartées en une ligne chacune ; les tests au rapport de Game design.
- **Point 6** : dix lignes. Le prix détaillé est dans `prix-repetition-restauration.md` et dans D-125 point 3 ; les raisons d'UX sont dans le message du matin.
- **« Ce que les mêmes rapports font avancer »** : retirer les citations des revues, garder l'état par point.
- **« Ne décide pas »** : retirer la ligne « sans suite » de l'intégration 1 (dont le message du commit `f62e1f7`), et les lignes faites au tour 10. Garder ce qui attend quelqu'un de nommé.
- **Renvois de fin** : la liste des rapports répète les « Source » de chaque point. Une des deux suffit.

À ne pas couper : les lettres fixées mot pour mot (5 a, 5 c, 5 e), chaque « Modifie / Précise / Tient », la lecture de l'équipe.

## Le message au porteur, après coup

Ce n'est qu'un plan : le message n'est pas écrit, je ne peux juger que le plan contre D-082.

- **Sans codes ni numéros** : respecté.
- **« Le plus court possible »** : non. Six rubriques, une quinzaine de choix. D-102 point 1 demande « une ligne » par choix dit. Les détails d'écran (Échap, la main, les feuilles) peuvent tenir en une phrase commune.
- **« Se lit sans connaître le projet »** : « feuille », « restauration », « un lien qui avait servi », « serveur » sont à redire en mots courants. À confier à UX.
- **L'ordre** : commencer par ce qui touche une décision du porteur, la phrase de la semaine. Puis ce qu'il doit savoir avant la mise en ligne : un défaut connu reste dans la version de Chrome.
- **L'exemple de 5 e est trop étroit.** « qu'une seconde tension devient nette » ne dit pas le cas de Hugo. Texte proposé : « Le dimanche, si vous répondez en retard après avoir lu votre révélation et qu'un curseur devient net, il sera annoncé le dimanche suivant, jamais le même soir. C'est une précision de votre choix de ce matin. Vous pouvez revenir dessus. »
- **Il manque** : la perte de la correction 3 (une personne qui avait pris un lien doit en demander un autre après une restauration).
- **Le circuit** : le plan dit « rédigé après la relecture de cette entrée ». Le message est lui-même un livrable : il passe par Cohérence et le Vérificateur.
- **La seconde boucle** doit aussi figurer dans l'annonce de la mise en ligne (D-102 point 2), qui est un autre message.

## Points à poser au porteur plutôt qu'à décider par délégation

- **Aucun aujourd'hui.**
- **Un, sous condition** : vider `portrait_dimanche`, seulement si le compte de l'intégration n'est pas zéro (correction 7).
- **5 e** : délégation, aux trois conditions dites plus haut. QCM de Game design en réserve si l'orchestrateur choisit la lecture stricte de D-110 point 3.
- Restent au porteur, comme le brouillon le dit : la répétition, prix en main ; « qui appelle-t-on ? » ; restaurer sans les journaux ; la nouvelle version pour l'iPhone.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections 7, 8, 9 et 14 changent la façon dont le brouillon nomme D-102 point 3, D-122 point 2 et D-120 point 9.

## Ce que je n'ai pas pu vérifier

- **Le journal en entier et `docs/projet.md` en entier** : non lus. Lus : D-082, D-102, D-110 à D-113, D-116 (lecture de l'équipe, point 4 e, points A et B), D-119 (état, lecture, points 2 et 5), D-120 à D-125, le §9, la règle 18 et J10 de `regles.md`. `docs/vision.md` et `docs/produit.md` : non lus.
- **D-052 point 1** (« tout est validé »), D-115, D-117, D-118, D-006, D-078, D-101 : cités par le brouillon, non relus.
- **Les rapports non lus** : `integration1-tour7-*`, `integration1-tour8-construit.md`, `lotA-tour5-*`, `lotA-tour6-construit.md`, `lot3-tour6-construit.md`, `lot7-serveur-tour9-construit.md`, les deux avis de Juridique, `prix-repetition-restauration.md`, les deux relectures du message du matin, `note-mise-en-ligne-tour8-coherence.md` (parcouru par recherche seulement). Du rapport `lot7-serveur-tour9-revue-code.md`, seuls le point 10 et les constats sont lus. Les citations des points 3, 5 c et 6 ne sont donc pas vérifiées mot pour mot.
- **Les commits** : je n'ai pas accès à git. `ec8e005`, `4b35d26`, ce qui est sur `main`, et l'état commité de la note ne sont pas vérifiés (correction 11).
- **Le code** : rien lu. La lecture de `38fffe7` et `4b35d26` pour `portrait_dimanche` reste celle de l'orchestrateur.
- **Lus et vérifiés contre le brouillon** : `deux-tensions-meme-dimanche-game-design.md`, `lot3-tour6-revue-code.md`, `lotA-tour6-revue-code.md`, `integration1-tour8-revue-code.md`, `lot7-serveur-tour10-construit.md`, la note. Les points 2, 5 e, 7 et la règle 1 de la note y sont fidèles, aux corrections près.
- **À essayer avec de vraies personnes** : rien de neuf par rapport au brouillon. Le cas de 5 e ne peut pas l'être.

Fichiers :
- `(scratchpad de la session) d125-brouillon.md`
- `docs/decisions.md` (D-102, l. 924 ; D-110, l. 993 ; D-116, l. 1347, 1509 et 1590 ; D-120, l. 2832 ; D-122, l. 3032 ; D-125, l. 3073)
- `docs/etape-6/rapports/lot7-serveur-tour10-construit.md`
- `docs/etape-6/rapports/deux-tensions-meme-dimanche-game-design.md`
- `docs/etape-6/rapports/lot3-tour6-revue-code.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/regles.md` (l. 325 à 329, l. 850)
