<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le message sur le dessin des curseurs

## Verdict

**Compatible avec réserves.** Aucune ligne rouge du §9 n'est touchée, et la délégation tient. Dix corrections sont à faire avant l'envoi : trois dans le message, une dans le QCM, cinq dans l'entrée D-107, une dans l'en-tête du fichier. Quatre comptent vraiment : 1, 3, 4 et 6.

Relu : `/home/user/elenchos/docs/etape-6/message-curseurs.md`, contre les sources du brief. J'ai aussi ouvert quatre captures 2x (1, 4, 5 et 6).

## Réponses aux sept vérifications

**1. Décisions modifiées.** D-012, D-014, D-085 point 2 et D-104 point 4 sont dites. Quatre manques :
- **D-022 n'est pas citée.** Elle dit : « Les maquettes de la journée et de l'entrée (D-011, D-014) restent telles quelles ». L'écran 1.7 est un écran de l'entrée, et son dessin change.
- **3.3e est déjà modifié, pas « à suivre ».** Le point 1 de l'entrée inclut la « phrase de la semaine à la révélation », qui est l'écran 3.3e (revue de code, point 3). La même phrase dit ensuite « 3.3e et 4.3 suivront ». C'est une contradiction interne.
- **D-011 n'est pas citée.** « Le porteur veut être impliqué dans le choix du design. » La Direction artistique le relève dans son rapport (partie 2).
- **D-104 point 4 est modifiée deux fois, une seule est dite.** Elle écrit aussi « la question du dessin des curseurs vient après cette mise à jour ». Cette question n'est plus posée.

**2. Le message dit-il vrai ?**
- **« choisi en octobre » : vrai.** D-012 est rangée sous le 4 octobre 2026, avant D-017 (5 octobre).
- **La citation de D-084 : exacte, mais mal attribuée.** Le porteur a écrit : « on ne comprend pas la grosse barre dorée au milieu, il faut être plus précis ». Le message enchaîne « L'ancien dessin faisait croire "tu es au milieu". Vous l'aviez relevé ». Le porteur a relevé qu'il ne comprenait pas la barre. La lecture « tu es au milieu » vient de Game design et de la Direction artistique. Même glissement dans l'option 3 du QCM.
- **« la version qui suit celle de jeudi » : déduction fidèle, mais l'en-tête la contredit.** Elle suit D-100 point 1 et Game design (« n'entre pas dans la mise à jour de jeudi »). L'en-tête du fichier dit pourtant « après la mise à jour de ce soir », et le message B dit « ce soir ou jeudi ». Je ne sais pas laquelle est vraie.
- **« Pour qui joue chaque jour, c'est dans la première semaine » : prouvé pour un seul cas.** La resimulation donne 6 curseurs au jour 7 pour un joueur parti au premier jour du lot. Les proches entreront en cours de lot, et ce cas n'est pas simulé. Game design écrit d'ailleurs « vers le jour 7 ».
- **La ligne absente de la capture 6 : vrai.** Elle est visible sur 4 et 5, absente sur 6. Sur la capture 1, le troisième curseur (Précaution · Innovation) a bien sa tache au centre.
- **« Avant, elle restait au moins un mois » : le chiffre est vrai, le temps est faux.** Jour 30, 100 % des joueurs (resimulation, réponse 4). Mais cette règle n'a jamais été en ligne : elle arrive jeudi.

**3. Désaccords.**
- **Game design : sous-dit.** Le message écrit « proposait en plus ». Son rapport dit : « La trace fait partie de la recommandation. »
- **Direction artistique : le doute 5 d'UX est fondé.** Sa règle (« Aucune animation », « La perle quitte les curseurs ») est générale. Elle n'a pas lu la proposition de trace : le rapport de Game design n'est pas dans ses fichiers lus. Un de ses motifs est « le serveur n'envoie pas l'état de la veille », ce que la trace changerait justement. Sa position sur la trace n'est donc pas connue. « Un désaccord dans l'équipe » et « Désaccord nommé » en disent trop.
- **Un second écart n'est nommé nulle part.** Game design demandait que VoiceOver ne dise plus « entre les deux » à la largeur de départ. La Direction artistique écrit « Rien ne change » dans les mots, et le code construit ne change rien.

**4. D-082 : respecté.** Aucun code ni sigle dans le corps, les renvois sont à la fin. Le QCM ne vient que sur demande, ce qui va avec D-102 point 1. La longueur dépasse « une ligne » (D-102 point 1), mais D-011 et l'avis de la Direction artistique la justifient. La chasse aux phrases à deux idées revient au Vérificateur.

**5. Format du QCM : conforme.** En-tête de 8 signes, trois options, la recommandée en premier et marquée, une ligne par option. Seule l'option 3 est à corriger (correction 5).

**6. La durée : ne pas la traiter dans ce message.**
- La capture 4 montre « Il faut environ trois mois pour les premiers curseurs nets. » La capture 6 montre un curseur net « des semaines plus tard ». Les deux sont compatibles tant que « huit semaines » n'apparaît pas : il faut donc renommer les fichiers à l'envoi.
- Sur le fond, l'écart n'est pas établi. La règle 18 compte « environ trois mois à cinq réponses par semaine ». La « septième semaine » vient de joueurs simulés qui jouent chaque jour. Contenu n'a pas pu refaire le calcul sur le vrai lot (55 textes sur 56).
- Il relève du recalage de mi-bêta (D-052) et du point déjà ouvert dans `produit.md` sur le mot « curseurs nets » de 5.11. Je recommande un constat au journal (correction 10), sans question au porteur (D-009).

**7. La délégation : elle couvre, par D-102 point 1.**
- **La vision n'est pas touchée.** `docs/vision.md` ne décrit aucun dessin de curseur. La promesse (D-002) non plus.
- **`projet.md` §5 est respecté** : « une zone floue large [qui] se resserre à chaque réponse ».
- **D-085 point 2 réservait une question, mais D-102 est postérieure** et vise exactement ce cas : « là où l'équipe aurait posé un QCM ».
- **Il y a un précédent** : D-104 point 4 s'écarte déjà d'un écran validé, par délégation.
- **Trois conditions la tiennent**, à écrire dans l'entrée (correction 6) : la Direction artistique et Game design recommandent tous deux ce dessin ; le porteur le voit en captures avant l'envoi à Apple, qui reste à lui (D-102 point 3) ; le retour en arrière est offert.

## Corrections, mot pour mot

**Dans le message**

1. Section « Pourquoi », deux premières lignes. Remplacer par :
   - « L'ancien dessin faisait croire "tu es au milieu". »
   - « C'est lui que vous n'aviez pas compris dans la vidéo : "on ne comprend pas la grosse barre dorée au milieu". »

2. Section « Une ligne qui part plus tôt ». Remplacer les deux dernières lignes par :
   - « Elle part dès qu'un texte du jour ajoute un quatrième curseur. Dans nos simulations, pour qui joue chaque jour, c'est dans la première semaine. »
   - « Dans la version de jeudi, elle reste au moins un mois, pour tout le monde. »

3. Section « Un désaccord dans l'équipe ». Trois remplacements :
   - le titre devient « **Une proposition laissée de côté** » ;
   - la première ligne devient « Le spécialiste des règles du jeu recommandait aussi une "trace". » ;
   - la cinquième devient « Le spécialiste du visuel n'a pas lu cette proposition. Mais il a posé une règle qui l'écarte : ni mouvement ni perle sur un curseur. Pour lui, l'écran montre l'état du jour, rien de plus. »

4. Section « Quand vous le verrez » et en-tête du fichier : les accorder.
   - Si la mise à jour part jeudi, l'en-tête devient « Le message part après la mise à jour de jeudi ».
   - Si elle est partie ce soir, écrire « avec la version qui suit celle de ce soir » et « Ce soir, Moi garde encore l'ancien dessin. ».

**Dans le QCM**

5. Option 3. Remplacer la description par : « Le halo foncé au centre, puis un point ; c'est la "grosse barre dorée" que vous n'aviez pas comprise dans la vidéo. »

**Dans l'entrée D-107**

6. Point 1. Remplacer « **Modifie D-014** pour les écrans 1.7, 4.1 et 5.11 ; 3.3e et 4.3 suivront. » par :
   « **Modifie D-014** pour le dessin des curseurs des écrans 1.7, 4.1, 5.11 et 3.3e (les deux mots passent de 0,72 à 0,78 rem ; palette du soir : opacité de départ à 0,85) ; 4.3 suivra. **Élargit l'exception à D-022** pour le seul dessin des curseurs de 1.7, écran de l'entrée. **D-011** (le porteur choisit le design) : tenu par les captures avant et après et par le retour offert. Ne touche ni la promesse ni la vision (D-102 point 3) : `docs/vision.md` ne décrit pas ce dessin, et `projet.md` §5 (« une zone floue large [qui] se resserre ») est respecté. »

7. Point 1, même phrase. Remplacer « plus de perle » par « plus de perle sur un curseur (elle reste dans la barre) ».

8. Point 2. Remplacer « **Modifie D-104 point 4**, où la ligne restait jusqu'au jour 30. » par :
   « **Modifie D-104 point 4** deux fois : la ligne restait tant qu'une tension n'avait reçu aucune réponse (pour tous, au moins jusqu'au jour 30 du lot) ; et la question du dessin, annoncée « après cette mise à jour » et redite au porteur dans le message A (« ce sera juste après, à part »), n'est pas posée. »

9. Point 3. Le remplacer par :
   « **Proposition laissée de côté, positions nommées.** Game design recommandait aussi une « trace » (« La trace fait partie de la recommandation ») : le curseur de la dernière réponse s'allume un instant à l'ouverture de Moi, et une perle reste à côté jusqu'à la réponse suivante. La Direction artistique, qui écrivait en parallèle et n'a pas lu cette proposition, pose une règle générale qui l'écarte : aucune animation, « la perle quitte les curseurs ». Elle n'a pas été consultée sur la trace. L'orchestrateur la laisse de côté pour l'instant ; elle demanderait aussi un changement du serveur. Autre écart : Game design demandait que VoiceOver ne dise plus « entre les deux » à la largeur de départ ; la Direction artistique ne change pas les mots ; rien n'est changé. »

**Au journal et dans les renvois**

10. Trois ajouts :
   - Renvois du message : remplacer « l'entrée du journal qui inscrira ce choix (numéro à donner par l'orchestrateur) » par « D-107 », et « D-014 (1.7, 4.1, 5.11) » par « D-014 (1.7, 3.3e, 4.1, 5.11) ».
   - À l'envoi, renommer les captures 5 et 6 sans « huit-semaines », par exemple `5-moi-plus-tard-avant.png`.
   - Constat proposé : « Écart à suivre : l'écran dit "environ trois mois pour les premiers curseurs nets" (5.11, règle 18) ; Game design voit le premier curseur net "vers la septième semaine" chez des joueurs simulés qui jouent chaque jour. Non vérifié sur le vrai lot. À régler au recalage de mi-bêta (D-052). »

## Décisions touchées

- **Modifiées et dites** : D-012 (dessin des curseurs), D-014 (1.7, 4.1, 5.11), D-085 point 2, D-104 point 4 (la ligne).
- **Modifiées ou touchées, non dites** : D-022 (1.7), D-014 pour 3.3e, D-104 point 4 (la question annoncée), D-011.
- **Respectées** : D-002, D-026, D-038, D-081 point 5 et D-097 point 5 (sept ou huit tensions, toujours ouvert), D-100 (hors de la mise à jour de jeudi), D-103 point 1, les règles 16 à 19, les trois règles communes de D-012.
- **Numérotation** : D-106 n'est pas encore au journal. Elle est proposée dans `/home/user/elenchos/docs/etape-6/message-coupure.md` et doit être inscrite avant D-107.
- **Lignes rouges, statuts, vocabulaire** : rien à signaler. « Renversable » et « de côté pour l'instant » sont exacts.

## Limites

- Je n'ai lu de `decisions.md` que les entrées du brief et leurs voisines, et de `projet.md` et `produit.md` que le §5, le §9 et les règles 14 à 19.
- Je n'ai pas vu les captures 2 et 3, ni les versions sombres. Je me fie à UX pour elles.
- Je ne sais pas si le message A est parti, ni si la mise à jour part ce soir ou jeudi.
- La « première semaine » pour un proche qui entre en cours de lot reste à vérifier par Contenu : je n'ouvre pas le dossier caché.
- Le père dans Chrome pourrait voir le nouveau dessin dès la mise à jour du serveur, avant l'iPhone du porteur : la revue note que cinq fichiers servis changent. C'est à confirmer par Front-end, le message ne parle que de l'iPhone.
- La position réelle de la Direction artistique sur la trace ne peut être connue qu'en la lui demandant.
- À tester avec de vraies personnes : le porteur lit-il la bande large comme « pas encore tranché », ou encore comme une « barre dorée » ?
