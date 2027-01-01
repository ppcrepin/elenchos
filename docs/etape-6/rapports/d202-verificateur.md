<!-- Vérificateur, 1er janvier 2027 : D-202, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : OK avec corrections.** Le fond est fidèle aux trois rapports et le statut par délégation tient. Restent une référence fausse (D-125 pour D-102 point 2), une promesse trop forte (« ne peut plus être démentie »), un désaccord non nommé, et des corrections de code adoptées sans seconde revue.

**Note de clarté : 6/10.** Les faits sont justes, mais un lecteur neuf bute sur « sauté », « registre », « verrou », « défige » et « allongement », jamais définis, et les points 1 et 2 disent deux fois la même règle.

Je n'ai pas relu `decisions.md` et `projet.md` en entier (délai de 7 minutes), seulement D-202 et les décisions citées. Je n'ai pas vu le code : la branche `d198-soir-sans-texte` n'est pas dans le dépôt.

## 1. Exactitude

Vérifié et juste :
- **L'exemple du mardi.** Dernier texte mercredi 18h : import mardi 10h, jeudi servi ; import mardi 17h45, jeudi sauté et vendredi servi. J'ai refait le calcul, il tombe juste et concorde avec le rapport Back-end et le constat 2 de la revue.
- **La demi-heure.** Le gel se compte depuis le jour de jeu 30 minutes plus tard, donc il bascule à 17h30 ; « prudence, non mesure » est dans le rapport.
- **Les deux jours de tolérance.** Un sauté pas encore ouvert est accepté jusqu'à deux jours de jeu après le jour du gel.
- **La fenêtre 17h15-18h05** et les deux causes d'échec de la répétition.
- **L'avant-veille à 17h30**, la série de soirs vides, les deux lectures de D-198 point 2, les corrections du point 5, le point 7.

Divergences :
- **a. Point 3, « Elle s'ajoute à D-125 (rien de 17h30 à 18h30) ».** D-125 point 1 porte sur le retour en arrière en cas de fuite. La règle des mises en ligne est D-102 point 2, et D-166 point 3 la cite ainsi.
- **b. Point 3, « écrit dans `jeu/textes/FORMAT.md` ».** Dans le dépôt, `FORMAT.md` ne contient ni le gel ni le cas rare, et sa ligne 173 renvoie encore à l'ancienne règle de D-166 point 3. Ce n'est vrai que sur la branche locale.
- **c. Point 1, « (D-075, D-164) ».** D-164 point 1 définit bien le texte sauté. Dans les dix premières lignes de D-075 que j'ai lues (titre et point 1), je n'ai pas trouvé la règle du jour ouvert vide. La référence vient du rapport Back-end ; à confirmer par Cohérence ou à retirer.
- **d. L'exemple de 17h45 tombe dans l'heure interdite de D-102 point 2.** L'exemple est juste comme calcul, mais un lecteur neuf croira qu'on met en ligne à 17h45. En pratique, la répétition n'ajoute que le quart d'heure de 17h15 à 17h30.
- **e. La revue date les soirs vides « vers la mi-février ».** D-201 les avance au 21 ou 22 janvier. D-202 ne reprend pas l'erreur, mais ne fait pas le lien avec D-201 point 6.

## 2. Décisions modifiées

- **D-166 point 3** : dit. Il manque ce qui tient et ce qui change (l'échéance était « avant 18h » le soir même).
- **D-198 point 8** : une phrase prévue pour le porteur est remplacée, sans le mot « modifie ».
- **D-198 point 2, les deux « lectures »** : elles s'écartent de la lettre. La lettre dit « La lecture du jour est gardée » et « rien ne lui part ». La revue l'écrit elle-même (« au lieu de »). Le choix est bon ; il faut le nommer comme D-200 point 1 le fait.
- **D-102 point 2, D-125, D-164 point 3, D-029, D-043** : tenus.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler sur ce que j'ai lu (§9 non relu). Aucune donnée de joueur nouvelle ; le nombre au journal part bien vers Juridique.

## 5. Sur-promesses

- **Point 1, « ne peut donc plus être démentie par un import ».** Le point 3 décrit lui-même l'exception : un retrait qui vide ce soir défige demain soir, alors que demain soir a déjà été annoncé vide. Un allongement importé ce jour-là avant 17h30 démentirait l'annonce (sans registre ; avec registre, l'import est refusé). Le rapport Back-end dit « sans avoir été annoncé » ; pour un soir déjà annoncé vide, le risque est l'inverse. C'est mon raisonnement, à faire confirmer par Back-end.
- **Point 4, « donc rien ne part deux fois »** : affirmé par la revue en lecture seule, testé sans base seulement. Ajouter « testé sans base ».

## 6. Clarté

Voir la note. Le point 2 répète la règle du point 1 avant de donner l'exemple ; l'exemple devrait venir en premier.

## 7. Format

Rien à signaler. Aucune question au porteur, et c'est juste (contrôle 8).

## 8. Niveau d'exigence et circuit

- **Le statut par délégation tient.** Rien ne touche D-102 point 3 ni D-110 point 3 : ni dépense, ni compte, ni envoi à Apple, ni promesse, ni règle du jeu, ni effacement. Ce sont des règles d'exploitation, comme D-166 point 3.
- **Aucune question au porteur : juste.** La seule qui pourrait naître, déclarer des soirs vides d'avance, est bien renvoyée à la question du rythme.
- **« Le reste ne lui est pas dit » frotte avec D-102 point 1** (« dite au porteur après coup, en une ligne »). Le précédent de D-166 point 5 le permet, mais il faut l'écrire.
- **Désaccord non nommé.** La revue demandait « jamais entre 17h15 et 18h05 pour un lot dont un texte tombe dans les deux soirs à venir ». Back-end a codé plus étroit : « un texte dont le sort dépend de l'heure exacte ». D-202 retient Back-end sans le dire. D'après le rapport de corrections, `FORMAT.md` partie 7 porte encore la phrase de la revue : deux formulations pour une règle.
- **Défaut de circuit 1 : pas de seconde revue de code.** Le verdict était « à fusionner après corrections ». Les corrections ajoutent un outil neuf et une lecture propre à Back-end. D-200 point 4 avait eu sa seconde revue.
- **Défaut de circuit 2 : ni Contenu ni Game design n'ont vu l'entrée.** Or le gel change la procédure de Contenu, et D-164 point 1 fait relire par Game design le choix de tout texte sauté avant l'import.
- **Défaut de circuit 3 : aucun rapport de Cohérence sur D-202** (`rapports/d202*` n'existe pas), et l'entrée n'a pas sa ligne finale « Inscrit par l'orchestrateur. Relu par… ».
- **Ce qu'un expert ajouterait : le coût en textes.** `FORMAT.md` ligne 166 dit qu'un sauté est un vrai texte placé à un rang. Le rapport Back-end dit que le lot épuisé importé le 31 saute « 3 jours et non 2 ». Chaque reprise tardive brûle donc un texte de plus, alors que les textes manquent (D-196, D-201). Hypothèse à confirmer par Contenu : un sauté peut-il resservir à un autre rang ?
- **Non consigné** : la confirmation due par D-198 point 7 sur le joueur en pause. Le rapport y répond (« la pause ne filtre rien »).

## Corrections proposées (prêtes à coller)

**C1. Point 3**, remplacer « Elle s'ajoute à D-125 (rien de 17h30 à 18h30). » par :
« Elle s'ajoute à « jamais de mise en ligne de 17h30 à 18h30 » (D-102 point 2, rappelé par D-166 point 3) et à D-125 point 1 (pas de retour en arrière dans ces heures). En pratique, elle ajoute le quart d'heure de 17h15 à 17h30. »

**C2. Point 1**, remplacer « ne peut donc plus être démentie par un import. » par :
« n'est donc plus démentie par un import, sauf dans le cas rare du point 3. »

**C3. Point 3**, remplacer la dernière phrase par :
« Cas rare, écrit sur la branche dans `jeu/textes/FORMAT.md` (partie 10) : un retrait qui vide ce soir retire le gel de demain soir, alors que demain soir a pu être annoncé vide. Ce jour-là, aucun lot plus long n'est mis en ligne avant 17h30, et rien ne change au registre ; après 17h30, le gel reprend. »

**C4. Point 3**, ajouter après « selon l'heure exacte » :
« Désaccord nommé : la revue demandait le créneau interdit pour tout lot dont un texte tombe dans les deux soirs à venir ; Back-end l'a limité au texte dont le sort dépend de l'heure (retenu). `FORMAT.md`, partie 7, prend cette formulation. »

**C5. Point 2**, remplacer la première phrase par :
« **La règle d'exploitation de D-166 point 3 change d'heure** (modifie D-166 point 3, règle que l'équipe se donne). Avant : l'import d'un texte du soir même devait finir avant 18h. Désormais, l'échéance est 17h30 et elle tombe un soir plus tôt : c'est la règle du point 1. Le reste de D-166 point 3 tient. »
Et après l'exemple, ajouter :
« (17h45 est pris pour le calcul : aucune mise en ligne n'a lieu à cette heure, D-102 point 2. Le cas réel est une mise en ligne lancée vers 17h20 dont l'import finit après 17h30.) »

**C6. Point 4**, remplacer le titre par :
« **Deux choix qui s'écartent de la lettre de D-198 point 2** (« la lecture du jour est gardée » ; « rien ne lui part »), dans son sens (Back-end ; la revue les juge bons) : »
Et remplacer « donc rien ne part deux fois » par « donc rien ne part deux fois (testé sans base) ».

**C7. Point 6**, remplacer par :
« **Dit au porteur, dans les messages courts de D-198 point 8 (modifie D-198 point 8 sur une phrase)** : « l'annonce qu'un import tardif peut démentir » devient « Un soir sans texte, une fois annoncé, reste sans texte. Pour l'éviter, le texte doit être en ligne l'avant-veille avant 17h30. » Le reste ne lui est pas dit à part : ce sont des règles d'exploitation de l'équipe, comme celle de D-166 point 3 ; l'annonce de la version (D-102 point 2) dira ce qui n'a pas été testé avec base. Il peut revenir sur chacune (D-102 point 1). »

**C8. Point 7**, ajouter :
« Une seconde revue de code des corrections (commit `1917a686`), avant la fusion. Contenu relit la règle du point 2 et le geste de répétition ; Game design garde la relecture de tout texte sauté avant l'import (D-164 point 1). Contenu dit ce que le gel coûte en textes (un texte sauté de plus par reprise tardive : hypothèse) et si un texte sauté peut resservir. Le code doit être en ligne avant le premier soir vide, dès le 21 ou 22 janvier (D-201 point 6). Confirmé par Back-end : un joueur en pause peut deviner, la pause ne filtre rien (D-198 points 3 et 7). »

**C9. Mots à définir à leur première apparition** :
- point 1 : « sauté (rangé au lot, jamais montré aux joueurs) » ;
- point 2 : « le registre (la liste des textes entrés, que l'import compare à la base) » ;
- point 4 : « le verrou (la ligne `envoi` qui marque qu'un message est parti) », définition déduite du rapport, à confirmer par Back-end ;
- point 3 : « allongement » devient « lot plus long » (déjà fait dans C3).

**C10. Point 1** : faire confirmer « D-075 » par Cohérence ; sinon écrire « (D-164 point 1) » seul.

**C11. Fin de l'entrée**, une fois Cohérence passée :
« *Inscrit par l'orchestrateur. Relu par Cohérence (`rapports/d202-coherence.md`, …) et par le Vérificateur (`rapports/d202-verificateur.md`, OK avec corrections : le statut par délégation tient) ; corrections appliquées.* »

## Ce qui est correct (ne pas retoucher)

- L'exemple du mardi et la conséquence « avant 17h30 l'avant-veille ».
- « Seule l'absence est figée » et sa raison.
- Le renvoi de la déclaration d'avance à la question du rythme.
- « La marge d'une demi-heure est une prudence, non une mesure. »
- Le point 5 en entier, limite écrite et renvoi à Juridique compris.
- « Migration : non » et la liste des tests avec base jamais lancés.
- Le statut « par délégation (D-102 point 1), renversable » et l'absence de question au porteur.

## Décisions antérieures touchées

D-166 point 3 (modifiée, dit) ; D-198 point 8 (une phrase modifiée, à dire) ; D-198 point 2 (deux écarts à la lettre, à nommer) ; D-198 point 7 (appliquée) ; D-102 point 2 (référence à rétablir) ; D-164 point 1 (relecture de Game design à rappeler).

## Limites et doutes

- Le raisonnement de C2 et C3 (annonce démentie dans le cas rare) et le coût en textes sont des déductions à partir des rapports et de `FORMAT.md`, pas des faits lus dans le code.
- À tester avec de vraies personnes : les deux questions du rapport Back-end, inchangées (l'annonce de la veille est-elle vue par qui ne répond pas ; le message sans « la question d'aujourd'hui » se comprend-il).

Fichiers lus :
- `docs/decisions.md` (D-202 lignes 4809-4819 ; D-102, D-110, D-125, D-164, D-166, D-198 à D-201)
- `docs/etape-6/rapports/soir-sans-texte-backend.md`
- `docs/etape-6/rapports/soir-sans-texte-revue-de-code.md`
- `docs/etape-6/rapports/soir-sans-texte-corrections-backend.md`
- `jeu/textes/FORMAT.md` (lignes 164-174)
