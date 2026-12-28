<!-- Lecteur à l'aveugle V, l'essentiel refait, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Lecteur à l'aveugle V : les premières secondes après 18h, l'essentiel

J'ai lu un seul fichier, une fois, puis répondu aux questions 1 à 4 de mémoire ; j'ai relu ensuite pour les questions 5 à 8.

## Après une seule lecture

### 1. Le problème
Une réponse écrite juste avant 18h peut arriver dans le jeu quelques secondes après 18h (jusqu'à une vingtaine). Si le jeu a déjà fixé la journée du joueur, ce proche est rangé comme s'il n'avait pas répondu : sa réponse ne sera pas devinée, et l'écran peut trahir qu'il « n'a pas répondu », ce que j'ai interdit.

### 2. Les trois voies
- **Avec délai** : le jeu attend 21 secondes avant de placer un proche dont la réponse n'est pas arrivée. Elle coûte : la réponse reste perdue si le cercle ouvert tout seul à 18h montrait déjà le visage de son auteur, davantage de cercles sans rien à deviner, la plus grande complexité, une donnée de plus enregistrée, et il faut passer outre une règle que l'équipe s'était fixée.
- **Sans délai** : tout est fixé dès la première ouverture après 18h. Elle coûte : une réponse en retard peut manquer jusqu'au lendemain 18h, même quand rien n'était encore ouvert (« une perte silencieuse, qui grossit avec le jeu »).
- **Code d'avant** : on ne corrige rien. Les réponses en retard trouvent plus souvent leur place, mais des visages apparaissent ou disparaissent sous les yeux du joueur, et le « défaut des départs » reste, contraire à deux de mes règles.

### 3. La recommandation
La correction avec délai. C'est la seule voie qui tient deux critères à la fois : rien ne bouge dans un cercle déjà ouvert, et aucune réponse arrivée pendant les 21 secondes n'est perdue quand aucun cercle ne s'est ouvert. C'est aussi la plus basse sur la mesure « l'écran apprend qu'un proche n'a pas répondu », sans être à zéro.

### 4. Mon choix
Je choisirais **avec délai**.

- **Pourquoi** : le code d'avant viole des règles que j'ai posées, et le sans-délai a été écarté par l'équipe avec une raison que je comprends.
- **Suis-je capable de choisir ?** Oui, mais par confiance et par élimination, pas grâce au tableau.
- **Ce qui me gêne** : sur les deux premières lignes du tableau, la voie recommandée fait nettement moins bien que le code d'avant (19 624 pertes certaines contre 0). Le texte le reconnaît, mais ne me dit pas pourquoi je dois l'accepter.
- **Ce qui me déroute** : le début me demande de choisir, la fin me dit d'attendre d'avoir lu « les deux messages » pour qu'on me pose « les deux questions ». Je ne sais pas si je dois répondre maintenant.

## Après relecture

### 5. Passages non compris ou compris de travers

**Les termes que vous avez signalés**

- **« situation »** : « Un nombre compte des situations, c'est-à-dire un proche dans un de ces mondes. » J'ai compris « un proche chez un joueur fictif ». Mais la phrase suivante, « chaque situation est jouée avec tous les tirages possibles », en fait un objet qu'on rejoue. À la première lecture, j'avais pris « situation » pour « cas de figure ».
- **« dans un tirage au moins » et « dans tous les tirages »** : compris seulement à la relecture, comme « perdue si le hasard tombe mal » contre « perdue à coup sûr ». Le mot « tirage » n'est expliqué que par une demi-phrase, « Le jeu tire au sort quelles réponses vont dans quel cercle ». Écrire « peut être perdue, selon le hasard » et « perdue à coup sûr » m'aurait suffi.
- **« le calcul unique »** : la définition est claire, « la répartition que le jeu ferait d'un seul coup, s'il avait reçu à temps toutes les réponses ». Je l'ai compris comme le jeu idéal. Mais son emploi dans le tableau me perd : « devant le même écran, le calcul unique ne le lui apprendrait pas ». Un calcul devant un écran, je ne vois pas.
- **Troisième et quatrième lignes** : non compris, c'est le point le plus obscur du message.
  - « La même chose, situation par situation : dans la même situation, le calcul unique ne permettait pas de le savoir », puis « La quatrième compare chaque situation à elle-même, sans regarder ce que le même écran apprendrait avec le calcul unique ».
  - « Comparer une situation à elle-même » ne me dit rien.
  - Je devine que la troisième ligne demande si le jeu idéal pourrait un jour montrer cet écran, et la quatrième s'il l'aurait montré ce jour-là. C'est une supposition.
  - Les nombres de la quatrième ligne sont bien plus grands, et l'avantage de la voie recommandée y disparaît (11 012 contre 11 289). Je ne sais donc pas laquelle des deux lignes dit la vérité sur ma règle.
- **« situation par situation »** dans la liste des coûts : « elle a surtout moins d'écrans que le calcul unique ne donne jamais ». Phrase incomprise, même relue trois fois.

**Autres passages**

- « Un nombre plus bas veut dire moins de situations où il peut arriver, pas un défaut plus rare. » Si ce n'est pas plus rare, je ne vois pas en quoi plus bas est mieux.
- « Pour le code d'avant, la mesure le compare à une journée fixée, ce qu'il ne fait pas. » Je ne sais pas si la mesure est injuste envers le code d'avant, ni dans quel sens.
- « Notre règle d'arrêt regarde la troisième ligne. » L'expression arrive sous le tableau et n'est expliquée que onze lignes plus bas.
- « Second cas : le jeu est ouvert, mais aucun cercle ne s'ouvre ». « Jeu ouvert » et « cercle ouvert » se télescopent. Je n'avais pas saisi d'emblée que, dans le premier cas, le jeu ouvre un cercle tout seul.
- « Si "Famille" ne montrait pas Hugo, sa réponse irait dans "Amis", pas encore ouvert. » Cette hypothèse, glissée au milieu de l'exemple, m'a fait perdre le fil.
- « une réponse arrivée après les 21 secondes peut y être perdue dans plus de situations qu'avec le code d'avant, et dans tous les tirages quand un cercle s'ouvre seul à 18h00 et 1 seconde ; il n'avait pas pesé ce dernier cas d'abord, et maintient son jugement ». Trop dense. Je retiens seulement « il y a un cas qu'il avait oublié », ce qui m'inquiète plus que ça ne m'informe.
- « Sa condition : que la correction de cet écran vide parte avant elle ou avec elle. Vous l'avez ajoutée le 28 décembre ». Le « l' » désigne-t-il la condition ou la correction ? La condition est-elle déjà remplie ? Je crois que oui.
- « Le retrait d'un membre, retenu pour après la sortie, attend aussi. » Je ne sais pas de quoi il s'agit.
- « Il retient deux critères, et dit que ce choix est le sien » : je ne vois pas ce que cette précision change pour moi.
- « quatre mécanismes ajoutés l'un sur l'autre » : non nommés. Je retiens seulement « compliqué ».
- Le titre « une seconde question » et la fin « les deux questions, ensemble » : je ne sais pas quelle est la première.

### 6. Nombres pris pour une fréquence, ou tentation de pourcentage

- **29 038** : dès qu'on me donne le total, je calcule. 27 676 sur 29 038 fait environ 95 %, et 19 624 fait environ deux tiers. Le texte dit « un pourcentage n'y aurait donc pas de sens », mais c'est lui qui fournit le dénominateur. J'ai eu en tête « la réponse est perdue deux fois sur trois ».
- **1 815 contre 8 357 et 10 713** : j'ai aussitôt pensé « cinq à six fois moins souvent », donc en fréquence, malgré l'avertissement.
- **0** pour le code d'avant, deuxième ligne : lu comme « n'arrive jamais ».
- **« une vingtaine [de secondes] quand le jeu est le plus chargé »** et **21 secondes** : seuls chiffres qui semblent venir du vrai jeu. Rien ne dit d'où ils viennent, ni combien de réponses arrivent après les 21 secondes.

Les mises en garde sont répétées trois fois, et je les ai pourtant enjambées à chaque nombre. Le tableau avec des mots (« le plus », « le moins », « jamais ») m'aurait mieux protégé que les chiffres.

### 7. Ce que j'aurais sauté, et ce qui manque

**Retirable sans m'empêcher de choisir**

- Le paragraphe « Ce que nos essais montrent » : cinq lignes de méthode à ramener à deux phrases (« essais sur des joueurs inventés ; les nombres disent où un défaut peut arriver, pas combien de fois »).
- La quatrième ligne du tableau, la phrase « La quatrième compare chaque situation à elle-même… », et la puce « situation par situation, les trois voies sont proches… ». Si cette ligne change le jugement, il faut le dire en une phrase claire ; sinon, elle va en partie 2.
- Les « Trois choses encore, en mots » : les trois puces sont redites dans la recommandation (deux critères, puis coûts). Je garderais seulement la phrase finale « Quand aucune réponse n'arrive après 18h… aucun de ces défauts ».
- « Pour le code d'avant, la mesure le compare à une journée fixée, ce qu'il ne fait pas. »
- Dans la puce « Avec délai » de « Ce que chaque voie ne tient pas » : la donnée de plus et l'avis de l'agent juridique. Une demi-ligne suffit, le reste en partie 2.
- « C'est un raisonnement, pas une mesure. », « et dit que ce choix est le sien », « il n'avait pas pesé ce dernier cas d'abord, et maintient son jugement ».
- La puce sur le cercle qui passe de « Rien à deviner » à des réponses, et la dernière phrase de la puce « c'est la plus complexe », pourraient se fondre en une ligne.
- « Le retrait d'un membre… attend aussi. »

**Ce qui manque**

- Un tableau en mots : trois voies, et pour chacune ce que le joueur gagne, ce qu'il perd, quelle règle est enfreinte. Je l'ai reconstitué moi-même.
- Une phrase qui explique pourquoi accepter que la voie recommandée perde plus de réponses que le code d'avant dans le premier cas.
- Un ordre de grandeur réel, même grossier : quelle part des réponses est écrite dans la dernière minute, et combien de joueurs ont le jeu ouvert à 18h pile.
- Ce que Marie voit concrètement quand Hugo est là « sans sa réponse », et en quoi cela lui apprend qu'il n'a pas répondu. C'est le cœur de ma règle et ce n'est jamais montré.
- Ce que veut dire en pratique « passer outre la règle d'arrêt » : est-ce grave, est-ce un précédent ?
- Le temps et le risque de chaque voie, et si l'attente a un coût, puisque le défaut des départs reste en ligne.
- Une consigne nette à la fin : dois-je répondre maintenant, ou attendre l'autre message ? Et quelle est l'autre question ?

### 8. Note, longueur, temps

- **Clarté : 6/10.** L'en-tête « En bref », l'exemple Marie et Hugo et la recommandation avec ses coûts sont bons et honnêtes. Le tableau et son appareil (situations, tirages, calcul unique, troisième et quatrième lignes) font chuter la note.
- **Longueur : trop long pour un « essentiel ».** Environ un tiers pourrait partir.
- **Temps** : à peu près 8 à 9 minutes pour la première lecture, au lieu des 6 visées, dont au moins 2 bloquées sur le tableau et les deux phrases qui le suivent. La relecture a pris 4 à 5 minutes de plus.
