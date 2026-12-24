<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Une alerte, puis le nettoyage le même jour : l'avis de Juridique

Lu : `docs/etape-6/sortie/alerte-du-nettoyage.md`, D-125 point 2, D-126 point 8, la carte des données (`docs/etape-6/donnees.md`, l. 399) et les durées affichées aux joueurs (`jeu/public/textes/reglages.js`). Lu le 24 décembre 2026.

## 1. Le registre : la ligne prévue suffit. Pas de seconde ligne.

**Qualification.** Le nettoyage de la nuit n'est pas passé à son heure. Pendant quelques heures, des données sont restées au-delà de leur durée. C'est le même manquement à la durée de conservation (RGPD, art. 5.1 e), en plus court. Ce n'est toujours pas une violation de données au sens de l'art. 4.12. Cette lecture reste à confirmer par l'avocat, comme le prévoient D-126 point 8 c et « Ne décide pas ».

**La ligne prévue reste vraie, mot pour mot.** « N'est pas passé » parle de la nuit. « Des données sont restées plus longtemps que prévu » est exact, même pour trois heures.

**Une seconde ligne ferait plus de mal que de bien :**
- elle casse la règle « une ligne par jour de message : leur nombre dit la durée ». Deux lignes pour un jour se liraient comme deux jours ;
- pour trouver l'heure, le porteur devrait relire les journaux chez Scalingo. C'est un geste de plus, sur une page qui contient des données, avec le risque d'une capture ;
- le registre doit permettre au porteur de prouver qu'il respecte la règle (art. 5.2). Il lui faut la date, la nature et la suite donnée. Le jour suffit pour cela. L'heure exacte n'est pas exigée.

**Solution.** Une ligne par jour de message, sans rien ajouter. Si l'équipe connaît l'heure de passage, par exemple parce qu'elle a relancé le nettoyage, elle la garde dans ses propres notes de travail. Ces notes ne contiennent aucune donnée de joueur. Cela ne demande aucun geste au porteur.

**Niveau : à traiter avant la relecture du guide.** Rien de bloquant.

## 2. Le guide : oui, une phrase

Sans cette phrase, le porteur risque de croire sa ligne fausse, et de la rayer ou d'en ajouter une. Elle va dans la liste « Ensuite : », en premier :

> - Si le nettoyage passe plus tard ce jour-là, parce que nous avons réparé ou que le jeu a réessayé seul, gardez votre ligne telle quelle. N'en ajoutez pas : un jour de message, une ligne.

J'ai écarté le mot « essai », que le guide réserve à l'essai du soir. La consigne « écrivez-nous dans la journée » ne change pas. Même si le jeu a réussi tout seul, l'équipe a besoin du mot pour connaître la cause.

## 3. Les durées promises aux joueurs : rien ne change

**Ce qu'on a promis.** L'écran dit des durées en jours ou en mois : « au bout de 7 jours », « 12 mois ». La carte des données dit comment on les applique : chaque durée est une échéance, et la donnée part au premier nettoyage qui suit, « moins de 24 heures plus tard en temps normal ». La loi demande de dire la durée ou la façon de la calculer (art. 13.2 a). Un effacement par passage chaque nuit, avec une marge, est une façon courante et admise de tenir une durée.

**L'effet du retard.** Au pire, une donnée part environ un jour et demi après son échéance au lieu d'un jour. Exemple : l'échéance tombe à 4h05, le nettoyage du lendemain échoue, puis passe à 17h. Sur 35 jours ou sur 12 mois, c'est négligeable. Sur la durée la plus courte, 7 jours, cela fait une demi-journée de plus, une fois. La promesse n'est pas trahie sur le fond. L'écart est exceptionnel, il est repéré, réparé dans la journée et noté au registre. Les données qui doivent cesser de servir à l'instant exact ne changent pas non plus : leur ligne de la carte le dit, par exemple le score du défi.

**Ce qui compterait vraiment, c'est la répétition sans trace.** Ce sont les cinq cas où aucun message ne part, et qui manqueront au registre. Quelques heures de retard, repérées, ne comptent pas autant.

**Solution.** Aucun texte à changer pour les joueurs. Aucun message à leur envoyer. La phrase de la carte « en temps normal » couvre déjà ce cas.

**Niveau : à surveiller.**

## Décisions touchées

Aucune n'est modifiée.
- D-126 point 8 c est appliqué tel quel. La phrase du guide en précise un cas sans toucher à sa lettre.
- D-119 point 6 (« sa durée est notée ») : je lis que noter le jour suffit. C'est une lecture, à confirmer par l'avocat avec les trois questions déjà prévues.
- La phrase du guide est un texte pour le porteur. Elle passe par le circuit : Cohérence, puis le Vérificateur.

## Limites

- C'est un avis de juriste, pas d'avocat. Je n'ai pas vérifié en ligne la doctrine récente de la CNIL sur les effacements différés.
- Un point à vérifier par Back-end, que je n'ai pas lu dans le code. Une invitation de plus de 7 jours est-elle refusée dès son échéance, ou seulement une fois effacée ? Dans le second cas, tout retard du nettoyage laisse le lien ouvert plus longtemps. Ce lien montre les réponses de l'invitant hors du cercle (D-006 point 3, §9). C'est alors un cas à part, plus grave qu'un simple retard. La question existe aussi en temps normal, mais le retard l'allonge.
- Même question pour le délai de 12 mois. Si le joueur ouvre le jeu entre l'échéance et le nettoyage, son compte reste en place et le compteur repart de zéro. Ce cas existe déjà en temps normal. Il ne crée pas de risque pour le joueur, mais la phrase « ton compte est effacé » serait alors un peu plus large que ce qui arrive.
- À tester avec le porteur : après une alerte suivie d'une réparation le même jour, laisse-t-il sa ligne telle quelle sans qu'on le lui rappelle ?
