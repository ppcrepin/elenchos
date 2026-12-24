<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Vérificateur : le message d'après coup de D-119

**VERDICT : OK avec corrections mineures.** Le message est fidèle à D-119 et ne décide rien de réservé, mais deux phrases se contredisent pour un lecteur neuf et une dépense est minimisée.

**NOTE DE CLARTÉ : 7/10.** Il se lit d'une traite, mais la partie « panne » donne cinq règles de restauration avant de dire qu'aujourd'hui il vaut mieux ne pas restaurer.

Fichier relu : `(scratchpad de la session) message-d119-apres-coup.md`

## Les cinq points à établir

1. **Corrections de Cohérence : toutes appliquées.** C1 à C6 et F1 à F4 sont dans le texte, mot pour mot. Les renvois sont complétés (D-117 point 5, D-043 point 2, D-118 points 7, 9 m et 10 h, question 4 c).
2. **Exactitude : aucune phrase fausse.** Deux écarts de nuance, V1 et V2 ci-dessous. J'ai vérifié en plus deux points que Cohérence n'avait pas pu vérifier :
   - « le projet n'a pas de développeur » est bien dans D-043 point 2 ;
   - le registre « tenu chez vous » est bien dans `docs/etape-6/sortie/si-les-donnees-fuient.md`, ligne 23 (« Ouvrez une note datée, chez vous »).
3. **Clarté : 7/10.** Voir V1, V3, V4 et V6.
4. **Sur-promesses et D-102 point 3 : rien n'est décidé à la place du porteur.** La restauration, les deux gestes, la dépense, l'envoi à Apple et l'exception de la fuite lui restent. Seule réserve : V2.
5. **Règles des messages au porteur :**
   - « vous » : tenu, et les phrases du jeu restent en « tu » ;
   - aucun code dans le corps : tenu ;
   - une idée par phrase : tenu ;
   - le plus court possible : acceptable pour dix sujets, avec un doublon (F-a) ;
   - aucune question ouverte : une phrase garde un point d'interrogation (V5).

## Corrections à faire

**V1. « Commande unique » puis « pas de commande toute prête » se contredisent.**
- Le deuxième tiret dit « lancer une commande unique ». Le dernier dit « Il n'existe pas encore de commande toute prête ».
- Juridique (question 6) parle de l'outil qui enchaîne toute l'opération, pas de la commande des migrations, qui existe (D-119 point 1 d).
- À mettre : « Il n'existe pas encore d'outil pour la mener. »

**V2. « Peut-être une dépense » minimise.**
- Juridique, question 6, sur le développeur : « C'est une dépense : accord du porteur d'abord ». Seul le prix du support de l'hébergeur est « à vérifier ».
- À mettre, à la place de « Ce serait peut-être une dépense : elle resterait votre décision, prix dit d'abord. » : « Un développeur serait une dépense. Elle resterait votre décision, prix dit d'abord. »

**V3. Le tiret « Notre spécialiste du droit le dit franchement » passe en deuxième position.**
- C'est la seule consigne utile aujourd'hui en cas de panne : couper, ne rien restaurer.
- En dernier, le lecteur a déjà lu quatre règles d'une opération qu'on lui dit ensuite de ne pas tenter.
- Aucun mot ne change, hors V1 et V2. Les tirets suivants gardent leur ordre.

**V4. La règle de 18h30 n'a pas sa raison.**
- Le porteur peut renverser ce choix : il lui faut le pourquoi. Source : D-119 point 1 b (« il repartirait à tout le monde »).
- À mettre : « Si une restauration se termine entre 17h30 et 18h30, on attend 18h30 pour rouvrir le jeu. Sinon, le message de 18h pourrait partir deux fois. Le prix : si le jeu avait été arrêté avant 18h, personne ne reçoit le message de 18h ce soir-là. »

**V5. La fuite : enlever le point d'interrogation, et « code ».**
- « Faut-il une exception en cas de fuite de données ? » invite encore une réponse en texte libre.
- « Une décision vous revient » puis « Ce choix est le vôtre » se répètent.
- « Version du code » est moins clair que « version du jeu ».
- À mettre : « **Une décision vous revient.** J'ai retenu une règle : jamais de retour à l'ancienne version du jeu entre 17h30 et 18h30. Reste à savoir s'il faut une exception en cas de fuite de données. Je vous le demanderai en choix à cliquer. D'ici là, une fuite se traite en coupant le jeu, ce qui reste permis à toute heure. »

**V6. « Nomme ton cercle » : dire pourquoi il y arrive.**
- D-119 point 3 g ne vise que le compte sans cercle. Sans ce mot, le lecteur ne voit pas le lien avec le défi.
- À mettre : « Un proche relève votre défi par votre lien, et ce défi s'arrête en route. Il lira : « Ton défi s'arrête là. Il faudra une nouvelle invitation. » S'il n'a encore aucun cercle, il arrive sur l'écran « Nomme ton cercle » : la phrase s'y affichera aussi. Jusqu'ici, il pouvait y arriver sans un mot d'explication. »

## Retouches facultatives

- **F-a.** « Rien n'est mis en ligne. » (introduction) et « Rien de ceci n'est encore en ligne. » (partie « Dans le jeu ») disent la même chose. Les futurs « lira », « vaudra », « ignorera » suffisent : la seconde peut partir.
- **F-b.** « Refusé d'être compté » reste flou sans connaître le projet. Proposé, d'après Juridique, question 1 : « Par exemple, un proche qui a refusé, après la copie, que ses gestes soient comptés le serait de nouveau. »
- **F-c.** « Deux gestes sont sur votre compte » peut se lire « à faire maintenant ». Si c'est vrai (aucune source ne fixe de date), ajouter en fin de tiret : « Aucun n'est à faire aujourd'hui. »

## À vérifier par l'orchestrateur avant l'envoi

- **D-120 doit être écrite avant que le message parte.** Le registre « chez vous » et le tiret « dit franchement » ne sont pas dans D-119. D-102 point 1 veut le journal d'abord, le porteur ensuite. Les renvois gagnent alors « D-120 ».
- **« La nouvelle phrase » du serveur muet** suppose que le porteur a reçu le message de D-118. D-119 (« À aligner ») ne dit pas s'il est parti. Sinon, mettre : « Quand le serveur ne répond pas, tout le jeu dira la même phrase, et pas seulement le haut de l'écran : « Elenchos ne répond pas. Réessaie dans un moment. » »
- **« (suite) » dans le titre** suppose un premier message de la nuit. Je ne l'ai pas vérifié.

## Ce qui est correct, à ne pas retoucher

- Le premier tiret (la restauration reste sa décision).
- Le deuxième tiret, les deux gestes, tel que C1 l'a écrit.
- Les exemples du refus et du téléphone perdu : ce sont ceux de D-119 et de Juridique.
- Le tiret du registre, avec « Un avocat devra le confirmer ».
- La partie « Sur l'iPhone », entière.
- La phrase du tiers de seconde, « panneau monté du bas de l'écran » compris.
- « Chaque écran qui défile encore… un par un ».
- La phrase finale sur les choix à cliquer.
- Les renvois.

## Décisions antérieures touchées

Aucune n'est modifiée. Une est effleurée : « l'aide d'un développeur » touche D-043 point 2, où le porteur a écarté un développeur. Le message le présente comme l'avis de Juridique et laisse la décision au porteur : c'est correct.

## Limites et doutes

- **Lu :** D-119 en entier, D-102, D-043, l'avis de Juridique en entier, le rapport de Cohérence, et trois lignes de `si-les-donnees-fuient.md`.
- **Non lu :** `docs/projet.md`, `docs/vision.md` et le reste du journal, puisque le brief bornait les sources. Les lignes rouges (§9) ne sont donc contrôlées que par ce que D-119 en dit.
- **Non vérifié :** l'exemple du téléphone perdu suppose qu'on peut déconnecter un appareil à distance. Juridique le marque « à confirmer par Back-end ». Je le laisse, puisque D-119 et Juridique donnent tous deux cet exemple.
- **À tester avec le porteur :** comprend-il « copie de secours » et « après la copie » sans explication ?
- Second regard, pas regard indépendant : je partage une partie des angles morts des auteurs.
