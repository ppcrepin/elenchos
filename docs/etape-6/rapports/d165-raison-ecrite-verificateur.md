<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-165, la raison écrite : le rapport du Vérificateur

**VERDICT : OK avec corrections.** L'entrée est fidèle aux quatre avis et je n'ai pas trouvé de fuite sur le papier. Mais elle affirme comme acquis ce que les avis donnent comme un raisonnement à vérifier, son point 2 porte un titre que son propre texte dément, et le point 5 touche le parcours d'un nouveau venu sans UX ni Game design.

**NOTE DE CLARTÉ : 6/10.** Chaque phrase est juste, mais un agent neuf ne sait pas, en sortant, ce qui est décidé, ce qui reste à choisir et qui construit quoi.

Relu : l'entrée D-165 de `docs/decisions.md` (lignes 4000 à 4020), contre les quatre avis, D-154 points 1 à 5, D-158 points 3, 5 et 7, D-102, et le point 7.4 de `raison-ecrite-lot3-corrections.md`.

## 1. Exactitude

**Textes d'écran : conformes mot pour mot.** Vérifiés un par un contre UX et Juridique :
- « Si cette phrase te blesse, blesse quelqu’un ou te semble illégale, signale-la. » (option A de Juridique) ;
- « Ne plus afficher les raisons écrites », « Pour toi seulement. Personne n’est prévenu. » ;
- « Elle disparaît tout de suite, pour tout le monde, sans être relue. », « sans que personne la lise » ;
- « C’est fait : tu ne vois plus les raisons écrites. », « Le réglage est dans Tes données › Raisons écrites. », « Les afficher de nouveau », « Fermer » ;
- « Ne plus voir les raisons écrites d’Inès » ;
- la phrase de la règle 11 et la correction de D-158 point 7.

**Divergences.**
1. **Point 5, « une marque, une phrase et une trace ».** La source dit « marque, phrase et retraits » (lot 3, 7.4). « Trace » n'y est pas.
2. **Point 1, quatrième tiret.** Le second état de la rangée d'Inès est résumé par « l'effet vient dès la prochaine manche ». Or le point 3 dit que l'effet est immédiat à la révélation. Et les mots d'UX manquent (« C’est fait : tu ne verras plus les raisons écrites d’Inès. », « Les revoir », « Fermer »).
3. **Point 1, hauteur.** « Tient sur l'iPhone SE » vient de l'estimation d'UX, faite avec sa ligne courte. La ligne retenue compte une ligne de plus, d'après Juridique, que seule la fusion rend. Sans fusion, l'estimation tient encore en 375 (environ 551 pt sur 607, mon calcul), avec moins de marge. UX notait déjà une marge presque nulle sur Chrome Android en 360 × 640.
4. **Point 4, en-tête : « précise D-158 point 5 ».** Pour l'échange, c'est une modification. D-158 point 5 disait « sa carte n'est jamais échangée », sans condition ; elle l'est désormais si la phrase est effacée avant le tirage. Game design écrit « précisé », mais la lettre change.
5. **Point 7 : « ni la promesse ni une règle de points ne change pour qui garde l'affichage ».** Cela laisse croire qu'une règle de points change pour qui coupe. C'est faux : le point 2 change ce que la carte montre, pas qui est juste.

## 2. Décisions modifiées

- D-154 point 4 : modification dite. Il manque le renvoi à D-154 point 12, qui fixe « `null` sur la carte à deviner » dans le plan de Back-end.
- D-158 point 5 : voir la divergence 4.
- Aucun QCM n'est dû : rien ne relève de D-102 point 3.
- **La ligne après coup est trop étroite.** D-102 point 1 veut que chaque choix délégué soit dit. Le point 7 n'annonce que le point 2. La feuille (point 1) et l'invité (point 5) sont aussi des choix que le porteur verra en jouant.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler, une par une. La mesure du point 6 reste un total interne, sans chiffre public ni lien avec un compte.

## 5. Sur-promesses

1. **Le titre du point 2, « L'affichage coupé ne coûte plus de point ».** Trois lignes plus bas : « le coût vient d'un réglage choisi ». Game design le dit lui-même dans son second avis : sans les phrases, on perd un indice, et deux « phrase masquée » ratées valent zéro point.
2. **« couper puis rallumer n'apprend rien »**, écrit comme un fait. UX et Game design disent tous deux que les fuites sont « un raisonnement », qui dépend de la façon dont le serveur construit une manche, et que Back-end vérifie. L'entrée a perdu cette réserve.
3. **« la révélation l'explique ».** Game design le croit et le met dans ses essais à faire.
4. **« Le frein contre le simple désaccord vient du contraste… »** : c'est une hypothèse, dans les deux avis.
5. **« il ferait hésiter une personne blessée »** : UX dit « peut ».
6. **Le seuil « une personne sur huit ».** Game design le donne comme « une proposition, pas une mesure ». L'entrée ne dit ni quel essai ni combien de personnes : sur huit testeurs, deux suffisent à le franchir.

## 6. Les fuites : les règles des points 2 et 3

**Sur le papier, je n'ai pas trouvé de contre-exemple.** Cas essayés, tous fermés si les deux règles sont lues ensemble :
- couper puis rallumer, avec un auteur masqué, une phrase retirée ou une phrase effacée : « aucune » dans les deux états ;
- masquer pendant une manche, puis couper : la carte d'Inès garde son texte, et devient « phrase masquée » comme les autres ;
- masquer avant 18h, puis « Revoir » après 18h : la carte reste « aucune » jusqu'à la manche suivante ;
- un retrait ou un effacement pendant qu'on a coupé : « phrase masquée » devient « aucune », ce qui n'apprend rien de plus que le texte qui disparaît chez les autres ;
- masquer à la révélation, cartes non retournées comprises : les points sont figés, rien à gagner ;
- hors manche : il y a toujours une manche ouverte ou une révélation ; aucun cas à part.

**Mais trois lectures littérales de l'entrée rouvrent la fuite.** Un agent neuf peut les faire.

1. **« Celle qu'il verrait avec l'affichage allumé » ne dit pas avec quels masques.** Exemple : à 18h02, Marie voit trois cartes à phrase. À 18h05, elle masque Inès à la révélation. Elle coupe l'affichage. Si le serveur calcule la carte avec le masque du moment, deux cartes deviennent « phrase masquée » et une devient « aucune » : c'est celle d'Inès. Il faut écrire que la carte se calcule avec les masques de la manche.
2. **« Revoir » ne doit pas effacer le masque d'une manche ouverte.** Si le serveur supprime la ligne du masque au toucher, la carte « aucune » d'Inès reprend son texte tout de suite. Le serveur doit garder le masque jusqu'à la fermeture de la manche (un masque daté, posé puis levé).
3. **« aucune carte déjà montrée » n'est pas la règle de Game design.** Il a écarté exprès la variante « tout de suite si le joueur n'a pas ouvert la manche », parce qu'elle oblige à retenir qui a vu quoi. « Déjà montrée » la réintroduit. La règle simple : aucune carte de la manche en cours, ouverte ou non.

**Deux conditions absentes de l'entrée.**
- **Les deux réglages vivent sur le serveur, par compte.** Gardés par appareil, deux téléphones montreraient les deux versions de la même manche. Juridique le suppose (son avis T6) sans l'avoir vérifié.
- **Ce que porte une carte « phrase masquée ».** « Seul le texte devient phrase masquée » laisse, à la lettre, le bouton « Signaler » et la rangée « Écrite par ce proche ». On pourrait alors faire effacer pour tous une phrase qu'on n'a pas lue. UX doit le dire. Les retirer ne trahit rien : toutes les cartes à phrase sont traitées pareil.

**Le mot « pour tout le monde » du point 3 trompe.** La coupure générale ne vaut pas pour tous les joueurs, elle vaut pour toutes les phrases d'un joueur. C'est le mot de Game design, mais un lecteur neuf bute.

## 7. La ligne « Si cette phrase te blesse, blesse quelqu’un ou te semble illégale, signale-la. »

**Compréhensible en une lecture, de 14 à 80 ans. Je la laisse, avec deux réserves.**
- **« te blesse, blesse »** : le mot doublé fait buter l'œil et ressemble à une coquille. Dans la ligne d'UX, le « ou » séparait les deux. C'est le seul accroc de lecture.
- **« te semble illégale » arrive en dernier, juste avant le bouton.** C'est le mot le plus abstrait des trois. Juridique note lui-même le risque : un adolescent qui se dit « je ne connais pas la loi ». Le « ou » le protège : il n'a qu'à se reconnaître dans « te blesse ».
- **Défaut de circuit.** Juridique écrit que ces mots d'écran reviennent à UX. Aucun avis d'UX ne porte sur la ligne à trois termes. Si UX veut lever le doublon, une piste : « Si cette phrase te blesse, blesse quelqu’un d’autre, ou te semble illégale, signale-la. » La longueur est à recompter.

## 8. Format et niveau d'exigence

- **Format** : rien à signaler ; aucune question au porteur, et c'est justifié.
- **Point 5, défaut de circuit.** Interdire la phrase à l'invité d'un défi touche les 90 premières secondes d'un nouveau venu. La seule source est l'auteur du lot 3, pour une raison de base de données. Ni UX (que voit l'invité : pas de champ, ou un refus ?) ni Game design (son premier contact en souffre-t-il ?) n'ont répondu. Le choix me paraît bon ; il lui manque l'écran.
- **Il manque un point « Reste ouvert ».** D-154, D-158 et D-164 en ont un. Ici, les réserves des avis ont disparu, dont l'heure exacte de coupure à 18h (Back-end), l'effacement au moment même du tirage, et l'audit de D-163 point 2 étendu à l'envoi de la mesure.
- **Le tableau des trois états de Game design** est la partie la plus utile pour le moteur. L'entrée ne dit pas où il est.
- **« peut se fondre »** : l'entrée ne tranche pas la fusion, alors que la hauteur en dépend.
- **Mots non définis** pour un agent neuf : « tirage », « fermeture des manches », « à 18h » (lequel ?), « voie C », « sans accord » (de qui ?).

## CORRECTIONS PROPOSÉES

**C1. Titre du point 2.** Remplacer « L'affichage coupé ne coûte plus de point » par :
> **Avec l'affichage coupé, la carte dit qu'il y a une phrase**

**C2. Point 2, après « …que là où il aurait envoyé le texte. »**, ajouter :
> La carte se calcule avec les masques de la manche (point 3), pas avec ceux du moment. Les deux réglages sont gardés sur le serveur, par compte, jamais par appareil.

**C3. Point 2.** Remplacer « et couper puis rallumer n'apprend rien » par :
> et couper puis rallumer ne doit rien apprendre (un raisonnement d'UX et de Game design ; Back-end le vérifie sur le serveur, point 8)

Et remplacer « la carte ne ment pas, le coût vient d'un réglage choisi, et la révélation l'explique » par :
> la carte ne ment pas, le coût vient d'un réglage choisi, et la révélation le montre (« phrase masquée », « C'était Inès. ») ; à essayer avec de vraies personnes

**C4. Point 3, en entier :**
> 3. **Une manche ouverte (précise D-142 point 2 et D-154 point 5).** Un réglage qui vise une personne (masquer, revoir) ne change aucune carte de la manche en cours, que le joueur l'ait déjà ouverte ou non : chaque manche garde, jusqu'à sa fermeture, les masques en vigueur à son tirage. L'effet vient à la manche suivante, et tout de suite à la révélation, où les noms sont déjà dits. Pour Back-end : « Revoir » n'efface donc pas le masque d'une manche ouverte. Seul peut changer une carte en cours ce qui ne vise pas une personne : un retrait ou un effacement (pour tous les joueurs), la coupure générale (pour toutes les phrases d'un joueur).

**C5. Point 1, premier tiret.** Remplacer « il ferait hésiter » par « il peut faire hésiter ». Remplacer la dernière phrase par :
> Le frein contre le simple désaccord doit venir du contraste entre « Son auteur en est prévenu » et « Personne n’est prévenu » (hypothèse, que le seuil ci-dessous met à l'épreuve). UX n'a pas relu la ligne à trois termes : elle la relit avec les mots finaux.

**C6. Point 1, deuxième tiret.** Remplacer « peut se fondre dans » par :
> se fond dans

et ajouter à la fin :
> La fusion est retenue : elle rend la ligne que la ligne d'invitation ajoute (compte de Juridique). UX choisit entre les deux fins.

Si l'équipe ne veut pas trancher, écrire au moins : « UX tranche avec les mots finaux. »

**C7. Point 1, quatrième tiret.** Remplacer « son second état dit que l'effet vient dès la prochaine manche (point 3 ; les mots sont à UX) » par :
> son second état reprend les mots d'UX (« C’est fait : tu ne verras plus les raisons écrites d’Inès. », « Le réglage est dans Tes données › Raisons écrites. », « Les revoir », « Fermer ») et gagne un complément : sur les cartes à deviner, l'effet vient à la prochaine manche (point 3 ; les mots sont à UX)

**C8. Point 1, hauteur.** Remplacer « Estimations, à mesurer. » par :
> Estimations d'UX, faites avant la ligne allongée ; à mesurer, Chrome sur Android en 360 × 640 compris.

**C9. Point 1, seuil.** Remplacer « **Seuil fixé avant l'essai** (Game design) : » par :
> **Seuil retenu avant l'essai** (une proposition de Game design, pas une mesure ; le nombre de personnes est à fixer avec l'essai) :

**C10. Point 4, en-tête.** Remplacer « précise D-158 point 5 et la lecture de D-041 » par :
> précise D-158 point 5 pour le hasard et le modifie pour l'échange d'une phrase effacée avant le tirage ; précise la lecture de D-041

**C11. Point 4, premier tiret**, ajouter en tête :
> Deux instants : le tirage (à 18h, quand le texte ferme) et la fermeture des manches (à 18h le lendemain).

Remplacer « un visage qui ferait juste à 18h » par « un visage qui ferait juste à la fermeture des manches ». Ajouter à la fin du deuxième tiret :
> Le tableau des trois états est dans l'avis de Game design (`raison-ecrite-trois-points-game-design.md`, partie 2). Masquer un auteur ou couper l'affichage ne change jamais l'état d'une réponse, ni un verdict, ni le hasard.

**C12. Point 5.** Remplacer « une marque, une phrase et une trace » par « une marque, une phrase et des retraits ». Ajouter à la fin :
> Ni UX ni Game design n'ont vu ce point : UX dit ce que voit l'invité, et Game design dit si son premier contact en souffre, avant la construction de cet écran.

**C13. Point 6.** Remplacer « est admise sans accord » par « est admise sans demander l'accord du joueur ». Ajouter à la fin :
> Les quatre conditions sont à remplir avant d'allumer la mesure ; l'audit des adresses de D-163 point 2 s'étend à cet envoi (Back-end).

**C14. Point 7.** Remplacer « Aucune question au porteur : ni la promesse ni une règle de points ne change pour qui garde l'affichage ; le point 2 lui est dit après coup, en une ligne, avec le prochain message sur la raison écrite. » par :
> Aucune question au porteur : la promesse ne change pas, et le point 2 change ce que la carte montre, pas qui est juste. Les points 1, 2 et 5 lui sont dits après coup, en une ligne chacun, avec le prochain message sur la raison écrite.

Ligne proposée pour le point 2, sans code ni sigle :
> « Si vous coupez l'affichage des phrases de vos proches, la carte dit maintenant qu'il y a une phrase, sans la montrer. Avant, elle la faisait passer pour une réponse sans phrase. »

**C15. Ajouter un point 8, « Reste ouvert, et qui construit ».**
> 8. **Reste ouvert, et qui construit.**
>    - **Back-end** vérifie sur le serveur que ni couper, ni rallumer, ni masquer, ni revoir ne change une seule carte d'une manière qui la désigne (points 2 et 3) ; il dit l'heure exacte où « avant la révélation » se coupe, et de quel côté tombe un effacement fait au moment même du tirage, le même dans tous les cercles. Il construit : la marque « il y a une phrase », les masques gardés jusqu'à la fermeture de la manche, l'état « effacée pendant la devinette », la liste figée des visages justes, le refus pour l'invité, la mesure.
>    - **UX** écrit les mots finaux de la feuille et de ses seconds états ; elle dit ce que porte une carte « phrase masquée » (le bouton « Signaler », la rangée « Écrite par ce proche »), ce que dit la liste après « Revoir », et ce que voit l'invité (point 5).
>    - **Juridique** écrit la ligne de « Ce qu'on compte ».
>    - **Game design** porte la précision dans `regles.md`, règle 11.
>    - **À essayer avec de vraies personnes** : les listes des quatre avis (« Limites »).

**C16.** Dans la phrase d'introduction, ajouter les verdicts de Cohérence et du Vérificateur, comme pour D-164.

## CE QUI EST CORRECT

À ne pas retoucher :
- tous les textes d'écran entre guillemets ;
- l'ordre de la feuille, « Annuler » en dernier, l'absence de confirmation, le second état qui reste jusqu'au toucher ;
- la règle unique du point 2 (la carte coupée est la carte allumée, texte remplacé), et le rappel que D-154 point 4 tient pour un auteur masqué ;
- le point 4 sur le fond : liste figée, un seul état nouveau, phrase de la règle 11, correction de D-158 point 7, tirage inchangé ;
- les quatre conditions de Juridique au point 6 ;
- l'absence de QCM, et la mention que D-126 point 5 e ne joue pas.

## Décisions antérieures touchées

Par ce rapport : aucune. Par l'entrée : D-154 points 4, 5 et 12, D-158 points 3, 5 et 7, D-142 point 2, la lecture de D-041. La divergence 4 (D-158 point 5, « modifie » et non « précise ») est à confirmer par Cohérence.

## Limites

- **Lecture partielle, pour tenir le temps.** Je n'ai lu en entier ni `decisions.md`, ni `projet.md` (seulement §9 et §10), ni `vision.md`, ni `produit.md`, ni `regles.md`. Je n'ai pas vérifié `jeu/CONTRAT.md`, 2.5, cité au point 5, ni la précision du 24 décembre de D-112.
- **Les fuites sont un raisonnement, comme chez UX et Game design.** Je n'ai lu aucun code du serveur. « Pas de contre-exemple sur le papier » ne vaut pas preuve : seule la vérification de Back-end, sur le serveur réel, ferme la question.
- **Mon calcul de hauteur (environ 551 pt)** additionne les estimations d'UX et la ligne de Juridique. Rien n'est mesuré.
- **Le jugement sur la ligne à trois termes est une lecture d'adulte.** Seul un essai avec un adolescent et une personne âgée dit si « blesse, blesse » et « te semble illégale » font buter.
- **Je n'ai pas vérifié le droit** cité par Juridique.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- **Consignes respectées** : rien écrit ; rien ouvert sous un dossier à ne pas ouvrir ; aucune recherche sous `jeu/textes/` ni `docs/essai/` ; chaque recherche visait un fichier exact.

Fichiers utiles :
- docs/decisions.md (D-165, lignes 4000 à 4020 ; D-154, ligne 3837 ; D-158, ligne 3900)
- docs/etape-6/rapports/raison-ecrite-trois-points-game-design.md
- docs/etape-6/rapports/raison-ecrite-quatre-reponses-game-design.md
- docs/etape-6/rapports/raison-ecrite-rangee-douce-ux.md
- docs/etape-6/rapports/raison-ecrite-feuille-signaler-juridique.md
- docs/etape-6/rapports/raison-ecrite-lot3-corrections.md (point 7.4, ligne 74)
