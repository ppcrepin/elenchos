<!-- UX, la refonte des deux messages, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

*Note de l'orchestrateur (28 décembre au soir) : les copies ci-dessous sont celles de la refonte. Les versions de référence sont désormais `docs/etape-6/message-premieres-secondes.md`, `docs/etape-6/message-depart-en-journee.md` et `docs/etape-6/qcm-premieres-secondes-et-depart.md`, retouchées d'après les relectures (`depart-en-journee-refonte-verificateur.md`, `depart-en-journee-refonte-coherence.md`).*

# Les premières secondes après 18h, la refonte : UX

## Le message du point 9

Il est prêt à copier. La partie 1 compte environ 55 lignes sans les lignes vides, et un seul tableau de quatre lignes.

```markdown
# Les premières secondes après 18h : une seconde question

**En bref**
- Le problème : une réponse écrite juste avant 18h peut arriver dans le jeu quelques secondes après, trop tard pour être devinée.
- Notre recommandation : la correction avec délai, qui attend ces réponses 21 secondes. Elle ne règle pas tout.
- Ce que nous vous demandons : choisir entre trois voies, quand vous aurez lu. Rien ne peut partir avant la fin de la relecture d'Apple.

## Partie 1. L'essentiel

Ce message suit celui sur les départs en cours de journée.
La correction des départs fixe, à la première ouverture du jeu après 18h, dans quel cercle chaque joueur verra chacun de ses proches jusqu'au 18h suivant.
Mais une réponse écrite juste avant 18h peut n'arriver dans le jeu que quelques secondes après : une vingtaine quand le jeu est le plus chargé.
Si la journée se fixe avant, ce proche est placé comme s'il n'avait pas répondu.

**L'exemple.** Marie a deux cercles, « Famille » et « Amis ». Hugo est dans les deux.
Hugo répond à 17h59, mais sa réponse n'arrive dans le jeu qu'à 18h00 et 6 secondes.

**Premier cas : le jeu de Marie est ouvert à 18h.** À 18h00 et 1 seconde, sans qu'elle touche rien, il lui ouvre « Famille ». Le visage de Hugo est parmi les choix.
- Avec délai (le jeu attend 21 secondes avant de placer un proche dont la réponse n'est pas arrivée) : « Famille » reste telle que Marie l'a vue. Hugo y est, sans sa réponse : Marie ne la devinera pas. Si « Famille » ne montrait pas Hugo, sa réponse irait dans « Amis », pas encore ouvert.
- Sans délai (le jeu fixe tout dès la première ouverture, ici à 18h00 et 1 seconde) : Hugo est aussi dans « Famille », sans sa réponse.
- Code d'avant (le jeu en ligne, sans correction) : la réponse de Hugo peut apparaître dans « Amis ». Mais son visage peut disparaître de « Famille », sous les yeux de Marie.

**Second cas : le jeu est ouvert, mais aucun cercle ne s'ouvre pendant les 21 secondes**, par exemple parce que le réseau perd la première ouverture.
- Avec délai : la réponse de Hugo trouve sa place dans un cercle pas encore ouvert. Marie la devine.
- Sans délai : la journée s'est fixée à 18h00 et 1 seconde, sans la réponse de Hugo. Elle peut manquer jusqu'au 18h suivant.
- Code d'avant : la réponse de Hugo trouve sa place. Marie la devine.

Une réponse que Marie ne devine pas compte quand même pour le portrait de Hugo et pour l'avis du cercle.

**Ce que nos essais montrent.**
Un programme a joué ces cas dans des mondes inventés : un monde, c'est un joueur fictif comme Marie, avec ses cercles, ses proches et des réponses qui arrivent à des heures choisies.
Un nombre compte des situations, c'est-à-dire un proche dans un de ces mondes. Il dit où un défaut peut arriver, jamais à quelle fréquence chez de vrais joueurs.
Le jeu tire au sort quelles réponses vont dans quel cercle : chaque situation est jouée avec tous les tirages possibles.
Les deux premières lignes portent sur le premier cas, qu'un visage d'auteur y soit montré ou non. Il compte 29 038 situations, les mêmes pour les trois voies, toutes construites pour qu'une réponse soit en route. Un pourcentage n'y aurait donc pas de sens.
« Le calcul unique » sert de comparaison : la répartition que le jeu ferait d'un seul coup, s'il avait reçu à temps toutes les réponses écrites avant 18h.

| | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Premier cas : la réponse peut être perdue, dans un tirage au moins | 27 676 | 28 636 | 24 930 |
| Premier cas : elle est perdue dans tous les tirages | 19 624 | 23 704 | 0 |
| Ce que Marie voit lui apprend qu'un proche n'a pas répondu ; devant le même écran, le calcul unique ne le lui apprendrait pas | 1 815 | 8 357 | 10 713 |
| La même chose, situation par situation : dans la même situation, le calcul unique ne permettait pas de le savoir | 11 012 | 11 289 | 13 168 |

Chaque ligne compte un défaut. Un nombre plus bas veut dire moins de situations où il peut arriver, pas un défaut plus rare.
Notre règle d'arrêt regarde la troisième ligne. La quatrième compare chaque situation à elle-même, sans regarder ce que le même écran apprendrait avec le calcul unique.

Trois choses encore, en mots (les nombres sont en partie 2) :
- quand aucun cercle ne s'ouvre pendant les 21 secondes, la correction avec délai et le code d'avant ne perdent aucune réponse arrivée pendant ces 21 secondes ; la correction sans délai peut la perdre ;
- la correction avec délai laisse un cercle sans rien à deviner dans plus de situations que le code d'avant ;
- avec le code d'avant, un visage peut disparaître d'un cercle déjà ouvert, ou y apparaître ; avec les deux corrections, jamais dans nos essais.
Quand aucune réponse n'arrive après 18h, nos essais ne trouvent aucun de ces défauts, pour les trois voies.

**Ce que chaque voie ne tient pas.**
Vous avez décidé que le jeu ne montre jamais qui n'a pas répondu, ni qui a décroché du jeu.
Sur notre mesure, aucune des trois voies n'est à zéro : dans une partie de nos essais, ce que Marie voit lui apprend qu'un proche n'a pas répondu (troisième ligne). Pour le code d'avant, la mesure le compare à une journée fixée, ce qu'il ne fait pas.
- Avec délai : avant de mesurer, nous nous étions fixé une règle d'arrêt. Elle exigeait zéro sur cette ligne, sur les cercles laissés sans rien à deviner et sur les proches proposés dans aucun cercle ; sinon, la décision vous revenait. Elle n'est pas à zéro : la choisir, c'est passer outre cette règle. Elle note aussi une donnée de plus, la date des jours où la journée d'un joueur est fixée, annoncée dans « Emporter mes données ». Notre agent juridique, qui n'est pas avocat, la juge acceptable. Il posait cinq conditions ; il les dit remplies.
- Sans délai : c'est la voie que nous avions écartée, avec cette raison : « une perte silencieuse, qui grossit avec le jeu ».
- Code d'avant : il garde le défaut des départs, une réponse qui réapparaît chez quelqu'un qui l'a déjà vue et trahit son auteur avant 18h. C'est contraire à deux de vos règles : rien ne se révèle avant 18h, et on ne voit la réponse d'un proche qu'une fois par jour. Le retrait d'un membre, retenu pour après la sortie, attend aussi.
Nous n'avons pas trouvé comment ramener la correction avec délai à zéro sans règle nouvelle. C'est un raisonnement, pas une mesure.
Une quatrième voie, un écran d'attente pendant ces 21 secondes, est écartée : il demanderait une nouvelle application, relue par Apple, et ne couvrirait pas celles déjà installées.

**Notre recommandation : la correction avec délai.**
C'est le jugement de notre agent chargé des règles du jeu, pas une décision : le choix vous revient.
Il retient deux critères, et dit que ce choix est le sien :
- aucun visage n'apparaît ni ne disparaît dans un cercle déjà ouvert, et le nombre de réponses n'y bouge pas ;
- aucune réponse arrivée pendant les 21 secondes n'est perdue quand aucun cercle ne s'ouvre pendant ce délai.
Dans nos essais, c'est la seule voie qui tient les deux. Sur la troisième ligne du tableau, elle est la plus basse, sans être à zéro.
Ce qu'elle coûte, il le dit aussi :
- elle perd la réponse quand le cercle ouvert à 18h00 et 1 seconde montre déjà le visage de son auteur (deux premières lignes) ;
- elle laisse un cercle sans rien à deviner dans plus de situations que le code d'avant ;
- une réponse arrivée après les 21 secondes peut y être perdue dans plus de situations qu'avec le code d'avant, et dans tous les tirages quand un cercle s'ouvre seul à 18h00 et 1 seconde ; il n'avait pas pesé ce dernier cas d'abord, et maintient son jugement ;
- un cercle pas encore ouvert peut changer sous les yeux de Marie, de « Rien à deviner » à des réponses, et ce changement peut la renseigner ; la correction sans délai a moins de ces situations ;
- situation par situation, les trois voies sont proches (quatrième ligne) : elle a surtout moins d'écrans que le calcul unique ne donne jamais ;
- c'est la plus complexe : quatre mécanismes ajoutés l'un sur l'autre. Sur une application pas mise à jour, ou une page jamais rechargée, elle peut donner l'écran vide dont nous vous avons parlé le 28 décembre, comme le code d'avant.
Sa condition : que la correction de cet écran vide parte avant elle ou avec elle. Vous l'avez ajoutée le 28 décembre : elle est déjà dans le jeu en ligne et dans la nouvelle application.

Nous ne savons pas combien de vrais joueurs cela touchera : seul le jeu en marche le dira.
Tant que vous n'avez pas répondu, aucune correction ne part, et le défaut des départs reste en ligne ; nos essais ne mesurent pas ce défaut-là.
Votre réponse ne met rien en ligne : la mise en ligne attendra la fin de la relecture d'Apple et votre « allez-y ». Ce choix pourra se revoir.
Quand vous aurez lu les deux messages, dites-le-nous : nous vous poserons alors les deux questions, ensemble.

---

## Partie 2. Les chiffres, en entier

Cette partie donne tous nos chiffres, pour qui veut vérifier.
Les règles sont celles de la partie 1 : les mondes sont inventés, et une situation est un proche dans un de ces mondes (ou un cercle, quand c'est dit).
Une situation compte une fois.
« Sur … » donne le nombre de situations construites pour un cas, les mêmes pour les trois voies. Ce n'est pas un échantillon de vraies soirées : un pourcentage n'aurait pas de sens.
« Dans un tirage au moins » : le défaut arrive pour au moins un tirage au sort. « Dans tous les tirages » : il arrive quel que soit le tirage.

**1. Une réponse en route n'est montrée dans aucun cercle, jusqu'au 18h suivant.**
Chaque situation : un proche dans au moins deux cercles du joueur, comme Hugo. Sa réponse arrive pendant les 21 secondes, et elle serait à deviner si elle était arrivée à 18h.

| Ce qui se passe à 18h | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Un cercle s'ouvre seul à 18h00 et 1 seconde, sur 29 038 : perdue dans un tirage au moins | 27 676 | 28 636 | 24 930 |
| Même cas : perdue dans tous les tirages | 19 624 | 23 704 | 0 |
| Même cas, quand ce cercle montre le visage de l'auteur, sur 27 676 : perdue dans tous les tirages | 27 676 | 27 676 | 68 (24 930 dans un tirage au moins) |
| À 18h00 et 1 seconde, aucun cercle n'a encore de réponses à deviner, sur 31 712 | 0 | 31 712 * | 0 |
| Le réseau perd l'ouverture de 18h00 et 1 seconde, et le cercle ne s'ouvre qu'après les 21 secondes, sur 29 038 | 0 | 7 728, dont 960 dans tous les tirages | 0 |

\* Toutes, dans tous les tirages. Ce cas est choisi exprès pour l'essai, et ce résultat était prévu d'avance. Il ne veut pas dire « toujours » : il décrit ce cas précis.

**2. Une réponse qui arrive après les 21 secondes.**
Sur les mêmes 30 375 situations pour les trois voies, tous moments d'ouverture confondus, elle peut être perdue (dans un tirage au moins) dans 30 266 situations avec délai, 30 375 sans délai et 24 264 avec le code d'avant.
Elle est perdue dans tous les tirages et à tous les moments d'ouverture dans 14 149 situations sans délai, et dans aucune avec délai ni avec le code d'avant.
Si l'on ne regarde qu'un moment, celui où un cercle s'ouvre seul à 18h00 et 1 seconde (sur 14 519 situations), elle est perdue dans tous les tirages dans 9 812 situations avec délai, dans 11 852 sans délai, et dans aucune avec le code d'avant.
Ces deux phrases ne se contredisent pas. Avec délai, la même réponse n'est pas perdue à d'autres moments d'ouverture : elle ne l'est donc pas « à tous les moments ».

**3. Ce que Marie peut apprendre, et ce qui manque à sa journée.**

| | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Ce que Marie voit lui apprend qu'un proche n'a pas répondu ; devant le même écran, le calcul unique ne le lui apprendrait pas | 1 815 | 8 357 | 10 713 |
| … dont : ce qu'elle voit en dernier est un écran que le calcul unique ne donne jamais | 1 427 | 8 294 | 7 457 |
| … dont : c'est un changement vu en chemin qui la renseigne | 621 | 63 | 4 723 |
| La même chose, situation par situation : dans la même situation, le calcul unique ne permettait pas de le savoir | 11 012 | 11 289 | 13 168 |
| En cercles : un cercle n'a rien à deviner, alors que le calcul unique lui donnait des réponses | 49 783 | 61 449 | 19 259 |
| Un proche n'est proposé dans aucun cercle, alors qu'un de ses cercles a des réponses | 3 673 | 40 236 | 6 917 |
| Un visage disparaît d'un cercle déjà ouvert, ou y apparaît | 0 | 0 | au moins 96 058 |

- Les deux lignes « dont » se recoupent : elles ne s'additionnent pas.
- « Un écran que le calcul unique ne donne jamais » : par exemple, un proche proposé dans aucun cercle alors qu'un de ses cercles a des réponses. Le calcul unique ne fait jamais cela.
- « Un changement vu en chemin » : par exemple, « Amis » affiche d'abord « Rien à deviner », puis des réponses.
- La première ligne ne compte que ce que le même écran n'apprendrait pas avec le calcul unique. La quatrième compare chaque situation, tirage compris, à elle-même. C'est la première que regarde notre règle d'arrêt, écrite avant de mesurer.
- La règle d'arrêt exigeait zéro sur trois lignes : la première, celle des cercles sans rien à deviner, et celle des proches proposés dans aucun cercle.
- Pour le code d'avant, le calcul unique fixe la journée, ce que ce code ne fait pas : la mesure le juge sur une règle qu'il n'applique pas.
- Nous ne savons pas si ce sont les mêmes situations d'une voie à l'autre.
- « Au moins 96 058 » est un minimum : le programme ne voit pas tout.
- Avec les deux corrections, aucun visage n'apparaît ni ne disparaît dans un cercle ouvert, et le nombre de réponses n'y bouge pas. Un seul essai, construit à la main, vérifie quelles réponses y restent.
- Aucune des trois voies n'ajoute d'écran ni de mot.

**4. Les refus d'ouverture et l'écran vide.**
Les trois voies peuvent refuser d'ouvrir un cercle ; leurs nombres ne se comparent pas (renvois).
Avec la correction avec délai, le jeu peut refuser d'ouvrir un cercle dans ces secondes, puis le présenter de nouveau.
Sur une application pas mise à jour, ou une page jamais rechargée, cela peut donner l'écran vide dont nous vous avons parlé le 28 décembre : ni deviner, ni répondre.
Le code d'avant peut aussi le donner. Pour la correction sans délai, nos essais n'en montrent aucun.
Avec l'application corrigée, cet essai n'en compte aucun. Mais il ne joue pas le cas du 28 décembre : la réponse d'un proche qui arrive entre un refus et le nouvel affichage.
Ce cas reste à jouer avant toute mise en ligne de la correction avec délai. Dans un essai fait à part, sur ordinateur, aller sur Le Cercle puis revenir a levé l'écran vide.

**5. L'écran d'attente, écarté.**
Il laisserait jusqu'à 21 secondes d'attente, sans rien à l'écran, à qui n'a pas de révélation à voir.
Il demanderait sans doute un mot nouveau, et une nouvelle application, relue par Apple.
Il ne couvrirait pas les applications déjà installées.
Nous ne l'avons pas essayé : 21 secondes est la durée prévue, pas une mesure.

**6. La donnée de plus.**
La correction avec délai note, pour chaque joueur, la date des jours où sa journée est fixée.
Les deux corrections notent déjà, chaque jour, dans quel cercle chaque joueur voit chacun de ses proches (premier message). Le code d'avant ne note ni l'une ni l'autre.
Les cinq conditions de notre agent juridique :
- la date seule, sans heure ;
- aucune trace dans les journaux du serveur ;
- sa présence ne dépend jamais de ce que fait un proche ;
- elle ne sert qu'à calculer la journée du joueur, jamais à une mesure ;
- elle s'efface avec le compte, en même temps que le reste de la note.

**7. Si Marie n'ouvre le jeu qu'après ces secondes**, la réponse de Hugo est déjà arrivée, pour les trois voies. C'est une déduction : nos essais ne jouent pas ce cas.

---

*Renvois.*
- *Sources : D-187 point 9 (la règle, l'arrêt par l'article 13 du critère, « Le passage entier, classé », « La recommandation de Game design », « Les limites du passage ») et point 8 (même QCM, après l'envoi à Apple). Classement : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`. Chiffres : `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`, sauf mention contraire. Croisement et G3 prolongée : `docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md`.*
- *Noms : « la correction avec délai » = C ; « la correction sans délai » = D-187 sans délai ; « le code d'avant » = le code serveur d'avant D-187, celui du jeu en ligne, joué dans le modèle. « Situation » = paire (monde, proche) ; « en cercles » = paire (monde, manche). « Situation par situation » = monde par monde, même tirage (chiffre 4). « Le calcul unique » : la règle 3 appliquée en un seul calcul, avec toutes les réponses fermées avant 18h ; jamais « la règle » (article 9).*
- *Les décisions : « ne jamais montrer qui n'a pas répondu » = D-065 point 1, ratifiée par D-069 ; « ni qui a décroché » = D-011. La règle d'arrêt : article 13 du texte unique (chiffre 1 et les deux comptes de l'article 9). Le défaut des départs : D-187 point 1, contre la règle 3 (R8 ; `projet.md` §3) et D-010 point 1. Le retrait d'un membre : D-174. La correction de l'écran vide : D-188 point 11. La voie écartée et l'écran d'attente (construction A) : D-187 point 9, « Écartées ». D-102 point 1 ne joue pas. Une option recommandée ne vaut pas accord (D-110 point 3). V2 n'est pas parmi les options.*
- *Premier tableau, noms exacts : « Une manche ouverte à 18h00:01 » (R16) ; « Rien à ouvrir à 18h00:01 » (R17), toujours avec « Première ouverture reçue après le délai » (R18). 31 712 paires sur 31 712 : un sous-cas choisi par construction, prévu d'avance par Back-end.*
- *La réponse tardive, phrase de Back-end mot pour mot : « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. » « Les mêmes » tient à G3, vérifiée version par version, et à une lecture du code (le total est l'union des trois versions). Les paires perdues ne sont pas comparées. R16 · R21, à coup sûr : 9 812 sur 14 519 pour C, 11 852 pour D-187 sans délai (chiffres, l. 207, hors du classement), 0 pour le code d'avant.*
- *Le reste de la perte : R19 sur 60 750, peut être perdue 36 941 · 60 750 (14 149 à coup sûr) · 37 782. Proches d'un seul cercle (R22) : C tient « rien ne change par rapport au code d'avant » en nombre de paires (R16 : 13 394 et 4 458 dans les trois ; R19 : 20 805), sauf R20 avec l'interface d'avant (17 paires pour C, 13 pour le code d'avant). D-187 sans délai ne la tient pas : 1 188 paires sur 20 726 (R18).*
- *Second tableau : chiffre 1 (R1) ; dont hors de la référence (R1) ; dont par le moment (R7) ; chiffre 4 (R4, non bloquant) ; premier compte (R5) ; second compte (R6) : 3 253 pour C et 6 635 pour le code d'avant avec l'interface corrigée. R23 : un plancher pour le code d'avant ; rendu en partie, formule de l'équipe « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas ». Pour le code d'avant, 7 457 (R1) et 7 449 (R3) sont deux relevés distincts. Pour mémoire : chiffre 2, 9 464 · 8 399 · 15 971 (sa référence est D-187 sans délai elle-même) ; chiffre 3, 1 427 · 8 294 · 7 449. Sans réponse en vol ni tardive : zéro au chiffre 1 et aux deux comptes pour les trois constructions (chiffres, l. 32), R23 à zéro (l. 253).*
- *Les 44 familles (un cercle de quatre proches), à part : un fait de cause, jamais un argument. Chiffre 1 : 0 · 1 314 · 6 828 ; premier compte : 22 446 · 28 260 · 7 232 ; second compte : 912 · 20 736 · 3 888.*
- *Refus et écrans vides, en journées, une option à la fois, pas une fréquence. Avec délai : 7 387 287 refus sur 39 427 328 journées par version. Sans délai : 4 992 562 sur 31 762 978. Code d'avant : 1 538 267 sur 9 428 747. Écrans vides : 0 dans les trois avec l'interface corrigée ; 3 538 avec délai et 2 690 avec le code d'avant, avec l'interface d'avant.*
- *Le reste ouvert de C. L'enregistrement plus long que le délai (classe « première demande après 18h00:21 ») : 556 paires au chiffre 1 (sa part « vue finale ») ; 11 973 et 2 246 aux deux comptes (toute la classe). Relevé : les 556 sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive fasse la classe est une déduction ; le lien des deux comptes avec la tardive est une hypothèse. Non mesurés : le penchant sur l'auteur d'une carte arrivée tard, le double refus de la base, le dernier refus du jour, et le complément (une réponse enregistrée entre un refus et sa relecture), écrit et pas encore joué.*
- *Le coût : les places existent aussi sans délai ; la marque n'existe que dans C ; les cinq conditions : D-187 point 9, « La marque, avis de Juridique », tenues selon Juridique (« C1 à C5 tenus »). Les quatre mécanismes : le délai, la piste, la piste à chaque calcul, la marque. Aucune fermeture sans règle nouvelle : D-187 point 9, suite 5 (raisonnement sur les classes de R13). Une autre voie, laisser bouger une place pas encore montrée, modifierait D-187 points 5 et 2.*
```

## Le message du point 8

Il remplace `docs/etape-6/message-depart-en-journee.md` en entier. Le corps reste court : trois faits de plus, quatre phrases retouchées, une ligne de fin.

```markdown
<!-- Message au porteur, à envoyer après l'envoi à Apple (D-187 point 8). Il part seul, suivi du message des premières secondes ; les deux questions suivent quand le porteur a dit qu'il a lu les deux (D-082).
En-tête pour l'équipe, que le porteur ne lit pas :
- Base : la ligne du Vérificateur (`rapports/d187-verificateur.md`, C12), le QCM de Cohérence (`rapports/d187-coherence.md`, partie 1), les mots d'UX (`rapports/depart-en-journee-message-ux.md`) avec les corrections M1 à M4 (`rapports/d187-verificateur-2.md`) et le dernier coup d'œil (`rapports/d187-verificateur-3.md`).
- Refonte du 28 décembre (UX), d'après `rapports/depart-en-journee-premieres-secondes-message-verificateur.md` (corrections 14 et 15, partie 6) et `…-coherence.md` (constat 2) : les trois faits dus (D-187 point 9, « Confirmé par le Vérificateur, avec une borne de plus ») ; « 1 968 sur 5 904 », pas « un tiers » ; 1 448 situations (toutes les issues du tirage), pas 1 121 ; faits mesurés sur C seule (classement, ligne 13) ; « une première question » ; la dernière ligne ; « il arrive qu'un joueur » devient « un joueur peut ».
- À confirmer par Back-end avant l'envoi : le ménage tourne chaque nuit (« s'efface dans la nuit qui suit »).
- Repasse par Cohérence et le Vérificateur avec le message des premières secondes. -->

# Un départ en cours de journée : un défaut, sa correction, une première question

Nous avons trouvé un défaut dans le jeu. Il est dans la version en ligne et n'est pas encore corrigé.

Dans le jeu, on devine qui a écrit chaque réponse. Les noms ne se révèlent qu'à 18h.
Le défaut : quand un proche quitte un cercle (un de ses groupes de proches) en journée, sa réponse peut réapparaître dans un autre cercle, chez quelqu'un qui l'a déjà vue.
Ce joueur peut alors savoir qui l'a écrite, avant 18h.
Un test le confirme.

Nous avons construit une correction, sur une copie de travail.
Elle n'est pas en ligne, et elle ne partira pas sans votre choix : c'est l'objet du second message. Il reste aussi des relectures.
Chaque jour, quand un joueur ouvre le jeu pour la première fois à partir de 18h, le jeu fixe dans quel cercle il verra chacun de ses proches.
Ensuite, aucun proche ne change de cercle jusqu'au 18h suivant.
Un départ ne fera plus qu'enlever, dans le cercle quitté, la réponse de celui qui part et son visage parmi les choix.
Le prix : le jour d'un départ, un joueur peut avoir une réponse de moins à deviner.

Pour cela, le jeu notera chaque jour, pour chaque joueur, dans quel cercle il voit chacun de ses proches.
Cette note ne contient aucune réponse.
Elle sert jusqu'au 18h suivant, puis s'efface dans la nuit qui suit.
Notre agent juridique, qui n'est pas avocat, la juge acceptable.

Rien ne sera mis en ligne pendant la relecture d'Apple.

Une première question vous revient : le jour où l'on entre dans un nouveau cercle.
Exemple : Marie est dans le cercle « Famille » avec Hugo, Paul et Thomas.
Tous trois sont aussi dans un autre cercle, « Cousins », et y invitent Marie.
Ce jour-là, Marie a déjà ouvert le jeu : elle devine déjà leurs réponses dans « Famille ».
Les lui montrer aussi dans « Cousins » lui ferait voir deux fois la même réponse.
Nous proposons qu'elle n'ait rien à deviner dans « Cousins » ce jour-là, et qu'elle y joue dès le 18h suivant.

Trois faits, mesurés dans des mondes inventés pour l'essai, sur la seule « correction avec délai » du second message :
- sur 5 904 nouveaux cercles de trois proches, construits pour ce cas, 1 968 n'ont rien à deviner le jour de l'entrée ; ce n'est pas une fréquence ;
- un proche dont Marie sait déjà qu'il n'a pas répondu n'est pas proposé dans « Cousins » (1 448 situations). Elle n'apprend rien : ses autres cercles avec lui n'avaient déjà rien à deviner ;
- cela se heurte à votre décision « ne jamais montrer qui n'a pas répondu », qui veut que le visage d'un tel proche soit proposé dans un des cercles de Marie qui ont des réponses.

L'autre voie : lui montrer dans « Cousins » les seules réponses qu'elle n'a pas encore vues. Le jeu devrait alors noter ce que chacun a déjà vu : une donnée de plus, que notre agent juridique n'a pas encore examinée.
Nos deux relecteurs ne s'accordent pas sur qui décide. Pour l'un, c'est un détail de règle, donc à nous ; pour l'autre, cela change ce qu'on devine, donc à vous.
Dans le doute, nous vous le demandons.

Un second message suit, sur les premières secondes après 18h.

*Renvois : la décision et ses désaccords (D-187 points 1 à 8) ; rien ne se révèle avant 18h (D-010 point 1) ; un proche servi une fois par jour (règle 3) ; ce qui vous revient (D-110 point 3 ; D-102 point 1 ne joue plus, D-187 point 9) ; les deux relecteurs : Cohérence (à nous), le Vérificateur (à vous). Les trois faits : D-187 point 9, « Les deux cas, comptés » (1 968 sur 5 904 ; un nouveau cercle de deux proches dort ce jour-là) et « Le moteur d'horaires » (1 448 paires sur toutes les issues du tirage, toutes déjà sûres avant l'entrée) ; le heurt : la cinquième puce de la règle 3 (D-065 point 1, ratifiée par D-069) ; mesurés sur C, pas à part sur D-187 sans délai (classement, ligne 13). Le défaut et son test : `docs/etape-6/rapports/depart-en-journee-test-defaut.md` ; la note du jour : `docs/etape-6/rapports/depart-en-journee-juridique.md`.*
```

## Le QCM

Il se pose après le « J'ai lu » des deux messages : la question du point 9, puis celle du point 8.

**Question 1**
- En-tête : **Après 18h**
- Question : « Une réponse écrite juste avant 18h peut n'arriver dans le jeu que quelques secondes après. Laquelle de ces trois voies retenez-vous pour après la relecture d'Apple ? Votre réponse ne met rien en ligne. »
- **Correction avec délai (Recommandé)** : « Le jeu attend 21 secondes les réponses en route, et note une date de plus par joueur et par jour. Dans nos essais, c'est la seule voie qui tient les deux critères de notre agent des règles du jeu : aucun visage n'apparaît ni ne disparaît dans un cercle ouvert, et aucune réponse arrivée pendant ces 21 secondes ne se perd si rien ne s'ouvre. Vous acceptez que « ne jamais montrer qui n'a pas répondu, ni qui a décroché du jeu » ne soit pas toujours respecté dans nos essais, et vous passez outre la règle que nous nous étions fixée. »
- **Correction sans délai** : « Le jeu fixe la journée dès la première ouverture après 18h, sans attendre les réponses en route et sans date de plus. C'est la voie que nous avions écartée, avec cette raison : « une perte silencieuse, qui grossit avec le jeu ». « Ne jamais montrer qui n'a pas répondu, ni qui a décroché du jeu » n'est pas toujours respecté dans nos essais non plus. »
- **Le code d'avant** : « Aucune correction : le défaut des départs reste, contre deux de vos règles (rien ne se révèle avant 18h ; on ne voit la réponse d'un proche qu'une fois par jour). Un visage peut disparaître d'un cercle ouvert, et le retrait d'un membre attend. Sur notre mesure, qui suppose une journée fixée, « ne jamais montrer qui n'a pas répondu, ni qui a décroché du jeu » n'est pas toujours respecté non plus. »

**Question 2**
- En-tête : **Entrée**
- Question : « Si une correction des départs part (avec ou sans délai) : Marie entre dans « Cousins », dont tous les membres sont déjà avec elle dans « Famille », après avoir ouvert le jeu ce jour-là. Que devine-t-elle dans « Cousins » ce jour-là ? »
- **Rien ce jour-là (Recommandé)** : « Aucune réponse n'est vue deux fois, et elle joue dans « Cousins » dès le 18h suivant. Un proche dont elle sait déjà qu'il n'a pas répondu n'y est pas proposé : cela se heurte à votre décision « ne jamais montrer qui n'a pas répondu », sans rien lui apprendre de nouveau. »
- **Ce qu'elle n'a pas vu** : « Elle joue dans « Cousins » dès le premier jour, avec les réponses pas encore vues, s'il en reste. Le jeu doit alors noter ce que chacun a déjà vu : une donnée de plus, que notre agent juridique n'a pas encore examinée. »

## Ce que j'ai pris de chaque relecture

**Vérificateur**
- **1** (« Amis », pas encore ouvert) : **pris**, dans le premier cas.
- **2** (borner « en route ») : **pris autrement**. Les deux cas côte à côte remplacent les deux phrases : la borne « arrivée pendant ces 21 secondes » est dans la ligne en mots de Game design et dans le second critère ; « même si aucun cercle ne s'est encore ouvert » devient le second cas, option sans délai.
- **3** (« plus bas, mieux ») : **pris** mot pour mot.
- **4** (11 852) : **pris**, en partie 2 et aux renvois. Ce nombre vient du relevé brut, pas du classement : Back-end doit le confirmer.
- **5** (agent juridique) : **pris**, de préférence à Cohérence 12. « Il les dit remplies » attribue le constat à l'agent juridique, et deux phrases courtes se lisent mieux.
- **6** (19 624 mal rattaché) : **pris**. En partie 1, la puce renvoie aux deux premières lignes sans nombre ; la partie 2 donne le cas du visage montré (27 676 sur 27 676) sur sa propre ligne.
- **7** (le second critère) : **pris**.
- **8** (« surtout moins d'écrans ») : **pris**, sans nombre en partie 1 ; les nombres sont en partie 2.
- **9** : **pris autrement**.
  - « Sur notre mesure » est pris, fondu avec Cohérence 7 (« dans une partie de nos essais »), comme vous le demandiez.
  - La réserve sur le code d'avant est dite en clair (« la mesure le compare à une journée fixée, ce qu'il ne fait pas »), car le lecteur n'a pas compris l'ancienne phrase.
  - « Ne permettait pas de le savoir » est pris.
  - « Essai par essai » est écarté, au profit de « situation par situation » : l'unité s'appelle déjà « situation », et le lecteur confondait déjà situation et essai. Un second mot pour la même chose l'aurait égaré.
- **10, 11, 12** (les options du QCM) : **pris autrement**, fondus avec Cohérence 4, 7, 8 et 11, en trois phrases au plus par option.
- **13** (la question 1) : **pris**, avec la dernière phrase de Cohérence 3 (« Votre réponse ne met rien en ligne »). Le mot « voies » vient de lui.
- **14 et 15** (le message du point 8) : **pris autrement**, en une seule place. J'ai gardé la formule de Cohérence (« ne partira pas sans votre choix »), qui dit mieux l'enjeu. J'y ai ajouté « sur une copie de travail » et « il reste aussi des relectures », du Vérificateur. « Il faut au moins cinq jours de travail » est retiré sans remplacement, pour ne pas dire deux fois la même chose.
- **16** (l'écran d'attente) : **pris** en partie 2. La partie 1 n'en garde que la raison principale.
- **17** (l'en-tête visible) : **sans objet** pour mes textes. Le point 8 garde son en-tête caché.
- **18** (le plan en deux parties) : **pris**, avec les deux lignes de Game design. L'ordre du chapeau change : le lecteur demandait un résumé en tête.

**Cohérence**
- **1** (le zéro de l'écran vide) : **pris** en partie 2, et ajouté aux « Non mesurés » des renvois. « Aller-retour d'onglet » devient « aller sur Le Cercle puis revenir », les mots du message du 28 décembre que le porteur a lus.
- **2** : **pris** en entier : la phrase sur qui décide, « une première question », « testée » retiré, les faits mesurés sur C seule, la dernière ligne.
- **3** (la question 1) : **pris**, avec le Vérificateur 13.
- **4** (« première ouverture ») : **pris**, dans l'option 2 et dans le premier cas (« dès la première ouverture, ici à 18h00 et 1 seconde »).
- **5** (11 852) : **pris**.
- **6** (le coût de la réponse tardive, et son statut) : **pris**, fondu avec la seconde ligne de Game design (« il n'avait pas pesé ce dernier cas d'abord, et maintient son jugement »).
- **7** : **pris** (« dans une partie de nos essais » ; « pas toujours respecté » dans le QCM). Une extension, à confirmer : j'écris « pour les trois voies » quand aucune réponse n'arrive après 18h. Cohérence ne l'étendait pas au code d'avant faute de relevé, mais le relevé existe : les chiffres disent zéro au chiffre 1 et aux deux comptes « pour les trois constructions » (l. 32), et zéro à R23 sans réponse en vol ni tardive (l. 253).
- **8** (« disparaît », « apparaît ») : **pris** partout.
- **9** (l'unité) : **pris**. En partie 2, « En cercles » ouvre la ligne, car le lecteur avait manqué le changement d'unité.
- **10** (les refus) : **pris** (une option à la fois, « ne se comparent pas », « nos essais n'en montrent aucun »).
- **11** : **pris** (les règles nommées dans l'option 3 ; les zéros donnés comme un relevé, les critères comme un jugement ; « avec cette raison »).
- **12** : « ou une page jamais rechargée » **pris** ; « une autre voie, laisser bouger une place… » **pris** ; la phrase de l'agent juridique **prise du Vérificateur** (voir 5).

**Lecteur à l'aveugle**
- Ce que j'ai fait pour lui :
  - le résumé en trois lignes ;
  - l'exemple suivi dans les trois voies, en deux cas, dont celui où la voie recommandée l'emporte ;
  - « monde inventé » défini ;
  - les définitions avant le tableau ;
  - « le reste » devenu « son portrait et l'avis du cercle » (règle 6, `regles.md`, l. 195) ;
  - « décroché du jeu » ;
  - « passer outre cette règle » au lieu de « lever cet arrêt » ;
  - les conditions de l'agent juridique, en partie 2 ;
  - « nos essais ne mesurent pas ce défaut-là » ;
  - la différence entre la troisième et la quatrième ligne ;
  - un exemple concret d'« un changement vu en chemin » ;
  - la contradiction apparente entre « aucune » et 9 812, expliquée en partie 2 ;
  - « Ce choix pourra se revoir » ;
  - ce qu'on lui demande, et quand.
- Sa demande d'un second exemple où Marie n'a pas le jeu ouvert est donnée en partie 2, comme une déduction : nos essais ne jouent pas ce cas.
- **Écarté**, avec la raison :
  - un ordre de grandeur réel : nous n'en avons pas, et le message le dit franchement ;
  - le coût en temps de chaque voie : il n'est pas dans les sources ;
  - retirer la liste des coûts : c'est l'objection la plus forte, que Game design veut voir à côté de la recommandation ;
  - retirer l'écran d'attente : le classement le garde au corps ; il tient en une ligne.
- **Le pourcentage et « à coup sûr », comment je l'empêche :**
  - « sur 29 038 » sort des lignes du tableau. Il est dit une fois, avant le tableau, avec sa raison : ces situations sont toutes construites pour qu'une réponse soit en route, donc un pourcentage n'aurait pas de sens.
  - « À coup sûr » devient « dans tous les tirages », et « peut être perdue » devient « dans un tirage au moins ». Les deux mots renvoient au tirage au sort de l'essai, défini juste avant, et non aux joueurs.
  - En partie 2, la même règle ouvre la section. La ligne 31 712 reçoit « ne veut pas dire toujours », et « au moins 96 058 » reçoit « un minimum ».
  - Rien n'est perdu : les nombres et leurs totaux restent tous.

**Game design**
- Ses deux lignes en mots : **prises**.
- La première est bornée comme vous le demandiez (« aucune réponse arrivée pendant ces 21 secondes »).
- La seconde est dans la liste des coûts, avec « dans tous les tirages » au lieu de « à coup sûr ».

## Limites

- **La longueur.** La partie 1 compte environ 55 lignes sans les lignes vides : c'est un peu plus qu'« une cinquantaine ». Pour descendre, il faudrait retirer le second cas ou une puce de coût. Je ne le recommande pas : le second cas est celui qui montre ce que la voie recommandée répare.
- **Mes ajouts, à faire vérifier :**
  - l'exemple « « Rien à deviner », puis des réponses », pour la cause « moment » (Game design) ;
  - l'exemple d'écran que le calcul unique ne donne jamais (un proche proposé dans aucun cercle) : c'est ma déduction de la règle 3, cinquième puce ;
  - « compte pour son portrait et l'avis du cercle » : je l'ai lu dans la règle 6 sur les réponses en retard, et je l'étends à une réponse fermée avant 18h ;
  - « Hugo trouve sa place dans un cercle pas encore ouvert », dans le second cas : il ne la trouve que si un tel cercle a des réponses ;
  - « pour les trois voies », sans réponse arrivée après 18h (Cohérence 7) ;
  - 11 852 (Back-end) ;
  - « cela se heurte à votre décision », au point 8 : je dis aussi « elle n'apprend rien », ce que les 1 448 paires « toutes déjà sûres avant l'entrée » soutiennent.
- **À confirmer par l'orchestrateur avant l'envoi :** que l'application 28 est partie chez Apple ; si le porteur a déjà lu un des anciens pourcentages ; que le ménage tourne chaque nuit (point 8).
- **Décisions touchées :** aucune par mes textes. Les options touchent :
  - **avec délai** : D-065 point 1 et D-011 ; l'arrêt de l'article 13 ; la condition de D-188, remplie ;
  - **sans délai** : D-065 point 1 et D-011 ; une voie écartée au point 9 ;
  - **le code d'avant** : D-065 point 1 et D-011 ; D-010 point 1 et la règle 3 ; D-174 ; les points 1 à 5 de D-187.
  - La question 2 touche la cinquième puce de la règle 3 (D-065 point 1).
  - Le plan en deux parties s'écarte du tableau de forme du classement. Game design l'accepte pour les nombres et garde ses deux lignes.
- **À tester par un lecteur à l'aveugle**, sur la partie 1 seule :
  - choisit-il ?
  - lit-il encore « 29 038 » comme un pourcentage ?
  - comprend-il « situation par situation » et « le calcul unique » ?
- **Ce que j'ai lu :** les quatre relectures en entier, la règle 3 (cinquième puce) et la règle 6 dans `regles.md`, et, de mon premier passage, D-187, D-188, le classement et les chiffres.
- **Ce que je n'ai pas fait :** je n'ai pas lu en entier `decisions.md`, `projet.md` ni `vision.md`. Je n'ai écrit aucun fichier et lancé aucune commande. Je n'ai rien ouvert d'interdit.
