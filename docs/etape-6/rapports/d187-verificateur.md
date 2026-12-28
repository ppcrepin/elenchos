<!-- Passe du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 : la passe du Vérificateur

**VERDICT : OK avec corrections.** Le fond est fidèle aux cinq rapports, et les deux textes de règle sont recopiés mot pour mot. Trois points ne peuvent pas partir tels quels : la ligne pour le porteur, le critère tronqué du point 7, et quelques « exactement », « jamais », « seul ».

**NOTE DE CLARTÉ : 6,5/10 pour l'entrée, 5/10 pour la ligne au porteur.** L'entrée est dense mais lisible pour qui connaît les règles. La ligne se lit bien, mais elle dit au présent une correction qui n'existe pas, et sa durée d'effacement se comprend de travers.

Fichier relu : `docs/decisions.md`, lignes 4433 à 4473. Sources : les cinq rapports `depart-en-journee-*` sous `docs/etape-6/rapports/`.

## 1. Exactitude

Conforme aux sources, vérifié :
- « 4 réussis, 6 échouent », deux modes, c et l'entrée en journée déduits du code.
- Les deux textes de règle du point 2, identiques à ceux de Game design (deux écarts, partie 2).
- Migration 0023, « environ 5 (4 à 6) », environ 34 heures, les quatre points de Juridique, les cinq tests de Juridique, les deux tests de Game design, les quatre passages repris.
- D-010 point 1 est bien paraphrasé.

Divergences :

- **E1, point 1, effet b.** L'entrée dit « un autre proche peut changer de cercle ». Le test observe autre chose : « Paul n'a de carte nulle part ce jour-là, et son visage n'est proposé nulle part ». Le changement de cercle est le mécanisme, déduit par Back-end (tableau, ligne « Effet b »). La phrase « confirmés par un test » couvre donc le résultat, pas le mécanisme.
- **E2, point 1.** L'attente du test sur b, et sur le visage de Hugo dans « Famille », est une lecture, pas la lettre de la règle (test, « Limites »). Game design l'a confirmée ensuite. L'entrée ne le dit pas.
- **E3, point 3 a.** « Le sommeil d'un cercle se fige déjà ainsi (règle 5) » : la règle 5 dit « à chaque 18h ». C'est le code qui fige à la première lecture à partir de 18h11 (Game design, deux écarts, 1 a).
- **E4, point 4, « relectures non comptées ».** Le tableau de Back-end compte « revue de code, corrections » dans les 5 jours. Ce qui n'est pas compté, c'est l'attente des relectures. L'estimation est aussi antérieure à l'avis de Juridique : la clé du fichier, la clé étrangère, les cinq tests de Juridique et les deux de Game design n'y sont pas.
- **E5, point 4, « il ne va jamais seul sur `main` ».** Back-end garde une variante : le test seul, marqué « à faire », si la correction attend au-delà de la relecture d'Apple (point 6 de son rapport). Or le point 6 de D-187 place la mise en ligne après cette relecture.
- **E6, point 5, clé étrangère.** Back-end écrit « elle porte sur le joueur seulement » et laisse le ménage effacer les lignes où le joueur est le proche (1.2). Juridique demande l'inverse (5 a). L'entrée suit Juridique avec « à confirmer par Back-end ». C'est un désaccord, à nommer dans la ligne finale en italique.
- **E7, point 5.** Juridique écrit « pas, à elle seule, une donnée de l'art. 9 », note un « indice de participation », et rappelle que ce n'est pas un avis d'avocat. L'entrée en fait « pas une donnée de l'art. 9 », sans les trois nuances.
- **E8, point 5, forme.** « Quatre points » est suivi de six puces. Les deux dernières (durée ; rien ne change chez Apple) ne font pas partie des quatre.
- **E9, « Décisions touchées ».** La règle 15 manque. Un joueur déjà inscrit qui rejoint un cercle peut y trouver une manche vide ce jour-là.

## 2. Décisions modifiées, et ce qui est délégable

- **D-102 point 3 : rien à signaler.** Ni dépense, ni compte, ni envoi, ni invitation, ni promesse. L'effacement par le ménage porte sur une note technique d'un jour, pas sur des données que le joueur perd.
- **D-110 point 3 : le point 7 cite le critère à moitié.** Il écrit « ni ce qui se révèle, ni qui reçoit un titre ». Depuis D-117, le journal l'emploie à quatre termes : « ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre » (lignes 1697, 2079, 2082, 2434, 3131). Les deux termes omis sont ceux que D-187 touche.
- **Pour le départ**, l'argument de Game design tient : la règle change ce qu'on devine par rapport au code, pas par rapport aux règles validées.
- **Pour l'entrée, il ne tient pas.** La règle 3 validée envoie un proche partagé « dans le cercle où son absence viderait la manche », pour éviter une manche vide. Avec D-187, le jour de l'entrée, la manche du nouveau cercle peut être vide. C'est un écart à la lettre de la règle 3, pas seulement au code.
- **Mon avis, à transmettre à Cohérence :** cela touche « ce qu'on devine ». La question devrait aller au porteur en QCM. Le QCM préparé par Game design est antérieur à ce coût et ne le nomme pas : il est à refaire.
- **Ce que demander coûte :** aucun retard de mise en ligne, puisque rien ne part pendant la relecture d'Apple. En revanche, la construction attendrait la réponse (point 7).
- **À défaut de QCM**, la ligne au porteur doit au moins nommer les deux coûts. Celle du brouillon n'en nomme aucun.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler. La note est le plan d'un joueur, lu par lui seul. Aucun désaccord n'est mis en scène, rien ne passe d'un cercle à un autre. Je m'appuie sur Juridique (partie 2) et sur la lecture de l'entrée : je n'ai pas relu le §9 moi-même.

## 5. Sur-promesses

- **S1, point 4, « il rend exactement le résultat d'aujourd'hui ».** C'est une intention de conception. Back-end : « Lecture seule, rien n'a été lancé. La conception n'est pas essayée. » C'est son test 1 qui doit le montrer.
- **S2, point 4, « quelques millisecondes ».** Ordre de grandeur de Back-end, « volumes non mesurés ».
- **S3, point 7, « le seul effet qu'un joueur peut voir ».** Faux à la lettre. Il y en a au moins deux autres : une carte de moins certains jours de départ (premier avis, « son seul coût », réduit par l'écart a, pas supprimé), et la différence entre deux joueurs qui comparent (point 3 de l'entrée elle-même).
- **S4, point 3, « C'est rare ».** Estimation de Game design, sans chiffre : les cercles simulés ne simulent ni les départs ni les joueurs de plusieurs cercles (premier avis, « Limites »).
- **S5, la ligne au porteur.** Quatre défauts :
  - « ne se refait plus », « le jeu note » : au présent, alors que rien n'est construit ni en ligne (environ 5 jours, puis après la relecture d'Apple).
  - « Chacun garde ce qu'il avait à deviner, moins les réponses de celui qui part » : faux dans trois cas.
    - Écart a : un joueur qui ouvre le jeu après le départ n'« avait » rien, et la réponse du partant lui est servie dans l'autre cercle.
    - Écart b : dans le cercle quitté, une manche pas encore ouverte se retire, avec parfois une autre carte à la place.
    - Si la place du partant était dans l'autre cercle, sa réponse y reste.
    - Game design dit la ligne « exacte telle quelle » ; je ne le suis pas sur ce point.
  - « effacée dans la nuit qui suit 18h » : le lecteur comprend « la nuit qui suit le moment où elle est notée », soit une dizaine d'heures. La réalité est environ 34 heures (Juridique, partie 1).
  - Aucun coût nommé, et pas de « Vous pouvez revenir sur ce choix », présent dans les lignes de D-185 et D-186.

## 6. Clarté pour un lecteur neuf

- Point 1 : « R8 », « la branche "son absence viderait la manche" se rejoue » ne se comprennent pas sans le code. E1 y remédie.
- Point 5 : voir E8.
- La ligne au porteur : « vos proches vous est proposé » met le porteur en joueur. Parler des joueurs.

## 7. Format

Rien à signaler sur l'entrée. Si la question va au porteur : le message part seul, le QCM suit quand il a dit avoir lu (D-082), option recommandée en premier.

## 8. Niveau d'exigence et circuit

- **UX n'a pas vu deux écrans que D-187 crée ou touche.**
  - Un joueur qui vient de relever le défi d'un nouveau cercle y lit « Rien à deviner dans ce cercle aujourd'hui ».
  - Ce que montre le repère pour une manche validée qu'un départ vide (Game design, premier avis, « Limites » : « revient à UX »).
  - L'entrée ne prévoit qu'une relecture des mots de la ligne par UX. À ajouter comme dû avant la fusion.
- Le reste est au niveau attendu : test du défaut d'abord, options écartées nommées, coût dit, conditions de Juridique listées.

## CORRECTIONS PROPOSÉES

**C1 (E1, E2), point 1.** Remplacer la phrase de l'effet b par :
« Effet b : un autre proche peut perdre sa carte du jour. Le test le montre : Paul n'a plus de carte nulle part, et son visage n'est proposé nulle part. Selon Back-end, qui le déduit du code, la branche « son absence viderait la manche » se rejoue et l'envoie dans une manche déjà ouverte. »
Et après « c est déduit du code » : « L'attente du test sur b, et sur le visage de Hugo, est une lecture de la règle ; Game design l'a confirmée. »

**C2 (E3), point 3 a.** Remplacer « Le sommeil d'un cercle se fige déjà ainsi (règle 5). » par :
« Le code fige déjà ainsi le sommeil d'un cercle, que la règle 5 dit jugé à 18h. »

**C3 (S4), point 3.** Remplacer « C'est rare (» par « Game design le juge rare, sans chiffre (».

**C4 (S1, S2), point 4.** Remplacer « sans places écrites, il rend exactement le résultat d'aujourd'hui » par :
« sans places écrites, il doit rendre le résultat d'aujourd'hui : c'est le premier test de la liste, la conception n'est pas encore essayée ».
Remplacer « quelques millisecondes ; » par « quelques millisecondes, ordre de grandeur non mesuré ; ».

**C5 (E4), point 4.** Remplacer « Environ 5 jours (4 à 6), relectures non comptées. » par :
« Environ 5 jours (4 à 6), revue de code comprise, attente des relectures non comptée. L'estimation est antérieure à l'avis de Juridique : ses quatre points, ses cinq tests et les deux tests de Game design s'y ajoutent, non chiffrés. »

**C6 (E5), point 4.** Remplacer « il ne va jamais seul sur `main`. » par :
« il ne va pas seul et rouge sur `main`. Variante de Back-end, si la correction attend longtemps : le fusionner seul, marqué « à faire ». »

**C7 (E7, E8), point 5.** Titre : « **La donnée (Juridique) : acceptable, ordinaire, pas, à elle seule, une donnée de l'art. 9.** » Ajouter après « jamais du contenu d'une réponse. » :
« Elle peut dire si un proche a répondu à temps : un indice de participation, pas une opinion. Juridique n'est pas avocat. »
Sortir les deux dernières puces de la liste des quatre points, sous un chapeau « Et aussi : ».

**C8 (point 7, S3).** Remplacer le point 7 à partir de « Selon Game design » par :
« Selon Game design, la règle précise la règle 3 sans en changer le fond ; elle est donc délégable. Le critère de D-115 point 22, tel que D-117 l'emploie, a quatre termes : ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre. Les deux derniers tiennent. Pour « ce qu'on devine », deux effets sont possibles : une carte de moins certains jours de départ (écart au code, pas aux règles validées), et une manche vide le jour de l'entrée dans un nouveau cercle (écart à la lettre de la règle 3, qui place un proche partagé là où son absence viderait la manche). **Cohérence juge si cela touche une règle du jeu (D-110 point 3)** ; le Vérificateur pense que oui pour le second. Si oui, la question va au porteur en QCM, après l'envoi à Apple, et rien n'est construit avant sa réponse. Le QCM de Game design est à refaire : il ne nomme pas la manche vide. »

**C9 (E9), « Décisions touchées ».** Ajouter : « **règle 15** (un joueur déjà inscrit qui rejoint un cercle), lue : sa manche peut être vide ce jour-là ».

**C10 (circuit), point 6 ou ligne finale.** Ajouter :
« Dû avant la fusion : UX relit l'écran « Rien à deviner dans ce cercle aujourd'hui » le jour d'une entrée, et ce que montre le repère pour une manche validée qu'un départ vide. »

**C11 (E6), ligne finale en italique.** Ajouter :
« Désaccord nommé : pour les lignes où le joueur est le proche, Back-end prévoyait le ménage, Juridique demande un effacement immédiat ; l'entrée suit Juridique, à confirmer par Back-end. »

**C12, la ligne pour le porteur, version finale** (mots à relire par UX) :

> « Nous avons trouvé un défaut du jeu ; il n'est pas encore corrigé. Aujourd'hui, quand un proche quitte un cercle en journée, sa réponse peut revenir dans un autre cercle, chez quelqu'un qui l'a déjà vue. Ce joueur peut alors savoir qui l'a écrite avant 18h. La correction est choisie. La partie du jour de chaque joueur se fixera la première fois qu'il ouvre le jeu à partir de 18h, et ne se refera plus jusqu'au 18h suivant. Un départ ne fera qu'enlever la réponse et le visage de celui qui part, dans le cercle qu'il quitte. Le prix : certains jours de départ, une carte de moins à deviner ; et, dans un cas que nous pensons rare, rien à deviner dans un cercle le jour où l'on y entre. Pour cela, le jeu notera chaque jour dans quel cercle chaque proche est proposé à chaque joueur, sans rien de ses réponses ; cette note sera effacée en moins de deux jours. Il faut environ cinq jours de travail, et rien ne sera mis en ligne pendant la relecture d'Apple. Vous pouvez revenir sur ce choix. »

- **Écart a :** la ligne est juste avec lui. Elle dit quand la journée se fixe, et ne dit plus « chacun garde ce qu'il avait ».
- **Si le QCM est retenu** (C8), la dernière phrase tombe et le QCM suit quand le porteur a dit avoir lu.
- **À confirmer avant l'envoi :** « Aujourd'hui » suppose que « Quitter un cercle » est dans la version en ligne ou envoyée à Apple. Je ne l'ai pas vérifié.

## CE QUI EST CORRECT (ne pas retoucher)

- Les deux textes de règle du point 2, et « à la fusion de la correction, pas avant ».
- Le point 3 b, les deux lectures des règles 4 et 6, et « ce qui se voit ».
- Le point 4 sur la migration, le journal des départs non réutilisé, D-126 point 5 e, le retrait (D-174).
- Le point 5 sur « Emporter mes données », les 34 heures, et « Moins de 24 heures ne s'écrit jamais ».
- Le point 6, y compris la limite du jour de la mise en ligne.
- Le titre « sous réserve de la relecture de Cohérence ».

## Décisions antérieures touchées par ce rapport

Aucune. Je signale que D-187 touche la lettre de la règle 3 (D-052) pour le jour de l'entrée, et la règle 15, au-delà de ce que son point 7 dit.

## Limites

- **Je n'ai pas lu `decisions.md` en entier** (environ 4 500 lignes, 20 minutes). Lus : D-187, D-185 (fin), D-186, D-010, D-011, D-065, D-078, D-082, D-102, D-110, D-115 points 21 et 22, D-174, et les emplois du critère de D-115 point 22 par recherche (8 résultats affichés, liste coupée). Lus aussi : les règles 3, 4, 5 et 15 de `regles.md`, et les cinq rapports en entier. Non lus : `projet.md`, `vision.md`, `produit.md`.
- **Le critère à quatre termes** est relevé dans des entrées déléguées, pas dans une décision du porteur. Sa portée revient à Cohérence.
- **« En moins de deux jours »** repose sur les 34 heures de Juridique et sur un ménage qui tourne chaque nuit. Si le ménage peut sauter une nuit, la phrase est fausse : à confirmer par Back-end.
- **Le commit du test (`c5b288ab`)** est sur une branche de worktree, « rien n'a été poussé » (rapport du test). Tant qu'il n'est pas poussé, la preuve du défaut n'existe que sur une machine. Je n'ai pas vérifié son état actuel.
- **Un doute non tranché.** Game design dit qu'un joueur qui a lu avant la mise en ligne « n'a pas de places » jusqu'au 18h suivant. La conception de Back-end ajoute des places à chaque lecture. Les deux se concilient peut-être ; à faire préciser par Back-end.
- **Rien n'est essayé** au-delà des effets a et b. Tout le reste de l'entrée est de la déduction, ce qu'elle dit le plus souvent.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **Interdits respectés.** Rien modifié ; rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`.
- **Avec de vraies personnes :** faire lire la ligne C12 à une personne qui ne connaît pas le jeu, puis lui demander ce qui change et ce que cela coûte.
