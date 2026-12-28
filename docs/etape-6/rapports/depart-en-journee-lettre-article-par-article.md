<!-- Back-end, la lettre figée article par article, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : la lettre figée, article par article

Ce rapport complète celui sur le modèle. J'ai lu la lettre figée (quatorze articles) et le fichier des précisions dans son état actuel, second ajout compris (points 6 à 8). Je n'ai rien construit ni commité : la branche reste à `d989e160`.

**En bref.** Neuf articles se construisent tels quels : 1, 2, 4, 5, 6, 8, 9, 13 et 14. Cinq ne se construisent qu'en partie, ou pas encore : 3, 7, 10, 11 et 12. Je ne les ai pas adaptés. Le coût est tenable sans réduire les familles.

## Article par article

**Article 1, les mots : oui.**
- **Les cinq cas** se jouent comme des enregistrements à heure fixe.
- **Un fait à savoir.** Avec ces horaires, Marie ne fait aucune demande entre 18h00:21 et 18h01.
  - Le cas « enregistrée à 18h00:30 » donne donc exactement les mêmes écrans que le cas « 18h00:16 ». Ce sont des mondes de plus, pas un comportement de plus.
  - Une réponse enregistrée après le calcul d'après le délai n'est donc jamais jouée.
- **Les tirages qui changent ce que le critère compte :**
  - le placement des proches partagés et celui des visages ;
  - le choix des cartes, quand quatre réponses vont dans une même manche (trois cartes au plus).
- **Les tirages qui ne changent rien au compte :** celui de la carte « qui et pourquoi » et celui de l'ordre des cartes. Ils ne touchent ni le nombre de cartes ni les visages ; les jouer ne ferait que doubler des couples.
- **La référence** (le calcul unique du moteur, sans places) : oui.

**Article 2, ce que Marie voit, avec le point 8 : oui.**
- Chaque ouverture est relevée : ce qu'elle montre, « rien à ouvrir », ou « refusée ».
- Chaque lecture relève l'état de chaque cercle dans le repère d'Aujourd'hui : à venir, en cours, fait, rien. Le rang et le total de l'étape s'en déduisent ; je le vérifierai à la construction.
- Puis la vue finale, à 18h01.
- Après un refus, Marie voit la lecture suivante.

**Article 3, avec les points 6 et 7 : pas encore.**
- **Les ouvertures.** Elles suivent ce que l'interface peut envoyer d'après la dernière lecture. Il me faut la liste écrite de Front-end (condition du point 6). Sans elle, je ne sais pas quelle ouverture envoyer.
- **La seconde manche.** Elle ne s'ouvre qu'après une validation de Marie. La validation est jouable pendant le délai, puisqu'un geste n'y écrit rien. Mais pour « deux manches à 18h00:01 », la lettre ne dit pas quand Marie valide la première.
- **Le nombre d'horaires.** Je lis quatre jeux d'heures :
  - une ouverture à 18h00:01 ;
  - deux ouvertures à 18h00:01 ;
  - ouverture à 18h00:01, lecture à 18h00:10, ouverture à 18h00:12 ;
  - lecture à 18h00:05, ouverture à 18h00:07.

  Si « une ou deux » ne forme qu'un horaire, cela en fait trois plus celui du point 7. À confirmer.
- **Le quatrième horaire est utile.** Il place le cas « 18h00:06 » entre la lecture et l'ouverture. C'est exactement la fenêtre du vrai refus.

**Article 4, la certitude : oui.** Les groupes restent dans une famille et un horaire, sur toutes les combinaisons et tous les tirages.

**Article 5, avec les précisions 1 et 2 : oui.**

**Article 6, ce qui bloque : oui.**

**Article 7, les genres : en partie.**
- Se calculent tels quels :
  - « Il n'a pas répondu », genres 1, 2 et 4 ;
  - « Il a répondu », genres 1 à 3. Le modèle connaît l'auteur de chaque carte dans chaque couple : il distingue bien une carte servie d'une réponse placée.
- Ne se calcule pas tel quel : « il n'a pas répondu », genre 3, « par élimination dans une manche montrée ».
  - Le modèle voit qu'une certitude tient, pas par quel raisonnement elle tient.
  - Il faut un test observable. Le plus littéral : « son visage est dans une manche montrée ». Mais ce test rangerait aussi en genre 3 une fuite par le moment, celle de V3. Il mêlerait deux genres.
  - À fixer par Game design avant le chiffre.

**Article 8, les quatre chiffres : oui.** Le chiffre 2 serait refait comme dans mon second rapport, sur les nouveaux mondes et tous les tirages :
- l'écran : les ouvertures et la vue finale, sans les lectures d'Aujourd'hui ni les refus ;
- la référence : D-187 sans délai, les réponses en vol tenues pour enregistrées, sur son propre chemin d'ouvertures.

**Article 9, avec la précision 5 : oui.** L'unité n'est pas dite. Je prendrais celle de l'article 8, à confirmer : zéro reste zéro de toute façon.

**Article 10, le test d'égalité : en partie.**
- Se construit :
  - sans réponse en vol ni tardive, la vue finale de C égale au calcul unique, dans tous les mondes, tous les tirages et tous les horaires (peu coûteux) ;
  - le second compte de l'article 9 à zéro.
- **Le jour d'une entrée : non.** « Le calcul unique » n'y est pas défini.
  - Sur toute la journée avec le nouveau cercle, il peut y placer un proche qui a déjà sa place, ce que D-187 interdit. Le test échouerait alors à cause de la règle, pas de la construction.
  - Avec le nouveau cercle privé des proches déjà placés (dernière puce de D-187), il se construit.
  - Les mondes de l'entrée ne sont pas définis non plus : le nouveau cercle, l'heure de l'entrée, les manches déjà ouvertes.
- **Le jour de la mise en ligne : se construit**, mais sans mondes définis (quelles manches sont ouvertes avant, et quand).
  - On rejoue le chemin du serveur : des manches ouvertes par l'ancien code, puis la première lecture après la mise en ligne, qui écrit les places.
  - La mise en ligne ne tombe jamais dans le délai : jamais de 17h30 à 18h30. La piste n'y joue donc pas, et le test porte sur le code tel qu'il est.

**Article 11, les contrôles plantés : en partie.**
- V1 et V2 : oui.
- Le cas fixe par les vraies routes : oui, il est déjà construit. Il faut y ajouter les lectures d'Aujourd'hui de l'article 2.
- **D-187 sans délai à zéro : la lettre ne dit pas sur quels mondes.**
  - Sur les seuls mondes sans réponse en vol, c'est zéro par construction.
  - Calculé comme le chiffre 1 selon la précision 3 (les certitudes sur tous les mondes, seuls comptés les mondes sans réponse en vol), ce n'est pas zéro par construction. D-187 sans délai perd ou déplace des réponses en vol, ce qui change quels mondes partagent un écran avec un monde sans réponse en vol. Je ne sais pas si le compte est nul.
- V3 : voir l'article 12.

**Article 12, V3, avec la précision 4 : en partie.**
- À l'ouverture, ne montrer que les cartes et les visages enregistrés : cela se construit si « les cartes » sont celles de cette manche dans la vue finale de la référence. C'est ce que montre l'exemple, mais la lettre ne le dit pas en mots.
- Ce que V3 montre dans Aujourd'hui pendant le délai n'est pas défini. Or, selon le point 6, les ouvertures envoyées en dépendent. V3 ne se construit donc pas tel quel.

**Article 13, avec la précision 3 : oui.** Ce ne sont que des comptes.

**Article 14, l'ordre des travaux : oui.** S'y ajoute, avant le rejeu, la liste de Front-end du point 6.

## Le coût : cinq cas par proche, tous les tirages, plusieurs horaires

Mesuré sur le modèle actuel, au premier horaire :
- **Mondes :** 150 familles (69 avec 3 proches, 81 avec 4), soit 59 250 mondes à cinq cas par horaire.
- **Couples (monde, tirage) pour C :**
  - environ 309 000 par horaire avec les tirages du placement et des visages, soit 5,2 par monde ;
  - au plus 1,36 million si l'on énumère aussi tous les ordres du choix des cartes. Le vrai chiffre est proche du premier : ces tirages ne comptent que quand quatre réponses vont dans une même manche.
- **Un rejeu :** 0,086 ms. Une énumération complète refait un peu de travail : environ 1,5 fois plus.
- **Par façon et par horaire :** de 40 secondes à 3 minutes environ.

Ce qu'il faut multiplier :
- les façons : C avec la piste, V1, V2, V3, et D-187 sans délai (contrôle, et référence du chiffre 2). Le calcul unique de la référence coûte peu ;
- quatre ou cinq horaires ;
- jusqu'à trois chemins d'interface selon le point 6 : l'application installée, la version corrigée, Chrome.

**Au total :** de 15 minutes à 2 h 30 de calcul, en passes de moins de 10 minutes. La mémoire reste bornée, puisqu'un groupe ne sort pas d'une famille et d'un horaire. Il n'y a pas besoin de réduire les familles, sauf au plus haut : si les trois chemins diffèrent et qu'il faut énumérer tous les choix de cartes, on réduirait les familles comme le dit l'article 14. Le test d'égalité, sans réponse en vol, prend quelques secondes.

## Limites

- **Le coût est extrapolé** du modèle actuel et de son premier horaire, pas mesuré sur le modèle construit. Les lectures et les validations ajoutées rendront chaque rejeu un peu plus long.
- **L'équivalence des cas « 18h00:16 » et « 18h00:30 »** ne vaut que pour ces horaires.
- **Je n'ai lu ni la note de Game design sur les ouvertures et le refus,** ni ses deux confirmations, ni de liste de Front-end. Je ne m'appuie que sur la lettre et sur les précisions.
