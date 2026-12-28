<!-- UX, la partie 1 au niveau B, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

## 1. Le nouveau fichier `docs/etape-6/message-premieres-secondes.md`

```markdown
<!-- Version au niveau B, par UX, 28 décembre au soir : la partie 1 n'a plus aucun nombre d'essai ; le tableau et son cadre sont en partie 2. Elle suit le verdict du Vérificateur (`rapports/depart-en-journee-refonte-verificateur.md`, « À reprendre » pour la longueur de la partie 1), les constats 13 à 21 de Cohérence et sa confirmation du niveau B (`rapports/depart-en-journee-refonte-coherence.md`), la seconde réponse de Game design (`rapports/depart-en-journee-premieres-secondes-game-design-forme.md`), le lecteur à l'aveugle V (`rapports/depart-en-journee-premieres-secondes-lecteur-V.md`) et Back-end (`rapports/depart-en-journee-trois-verifications-backend.md`). Ne part pas en l'état : un coup d'œil de Cohérence, une passe du Vérificateur, puis le lecteur à l'aveugle sur la partie 1 seule. Il part après l'envoi à Apple, juste après le message du point 8 (`message-depart-en-journee.md`). Le QCM est dans le rapport d'UX de la refonte (`rapports/depart-en-journee-premieres-secondes-refonte-ux.md`) ; l'orchestrateur le retouche à part. -->

# Les premières secondes après 18h : une autre question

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

**Premier cas : Marie regarde le jeu à 18h.** À 18h00 et 1 seconde, sans qu'elle touche rien, le jeu ouvre de lui-même « Famille ». Le visage de Hugo est parmi les choix.
- Avec délai (le jeu attend 21 secondes avant de placer un proche dont la réponse n'est pas arrivée) : « Famille » reste telle que Marie l'a vue. Hugo y est, sans sa réponse : Marie ne la devinera pas.
- Sans délai (le jeu fixe tout dès la première ouverture du jeu après 18h, ici à 18h00 et 1 seconde) : Hugo est aussi dans « Famille », sans sa réponse.
- Code d'avant (le jeu en ligne, sans correction) : la réponse de Hugo peut apparaître dans « Amis ». Mais son visage peut disparaître de « Famille », sous les yeux de Marie.

**Second cas : Marie regarde le jeu, mais aucun cercle ne s'ouvre pendant les 21 secondes**, par exemple parce que le réseau perd la demande d'ouvrir « Famille ».
- Avec délai : la réponse de Hugo n'est pas perdue. Marie peut la deviner dans un cercle pas encore ouvert.
- Sans délai : la journée s'est fixée à 18h00 et 1 seconde, sans la réponse de Hugo. Elle peut manquer jusqu'au 18h suivant.
- Code d'avant : la réponse de Hugo n'est pas perdue non plus.

**Ce que nos essais montrent.**
Un programme a joué ces cas dans des mondes inventés, avec des joueurs fictifs comme Marie.
Ses nombres disent où un défaut peut arriver, jamais à quelle fréquence chez de vrais joueurs. Ils sont tous en partie 2.
Dans le premier cas, quand le cercle ouvert montre le visage de son auteur, les deux corrections perdent la réponse dans tous les tirages, c'est-à-dire quel que soit le tirage au sort qui répartit les réponses entre les cercles ; le code d'avant peut aussi la perdre.

**Ce que chaque voie ne tient pas.**
Vous avez décidé que le jeu ne montre jamais qui n'a pas répondu, ni qui a décroché du jeu.
Sur notre mesure, aucune des trois voies n'est à zéro : dans une partie de nos essais, ce que Marie voit lui apprend qu'un proche n'a pas répondu, alors que le même écran ne le lui apprendrait pas si toutes les réponses arrivaient à temps.
Si l'on compare plutôt, situation par situation, son écran à celui qu'elle aurait eu le même jour avec toutes les réponses à temps, les trois voies sont proches.
Quand aucune réponse n'arrive après 18h, nos essais ne trouvent aucun de ces défauts, pour les trois voies.
- Avec délai : avant de mesurer, nous nous étions fixé une règle d'arrêt : zéro sur cette mesure et sur deux autres comptes (partie 2). La correction avec délai n'est pas à zéro : notre règle l'a donc arrêtée, et la décision vous revient. La choisir, c'est accepter qu'elle parte malgré l'arrêt de la règle que nous nous étions fixée. Elle note aussi une date de plus par joueur et par jour (partie 2).
- Sans délai : c'est la voie que nous avions écartée, avec cette raison : « une perte silencieuse, qui grossit avec le jeu ».
- Code d'avant : il garde le défaut des départs, contraire à deux de vos règles : rien ne se révèle avant 18h, et on ne voit la réponse d'un proche qu'une fois par jour. Il laisse aussi en attente le retrait d'un membre par le créateur du cercle.
Une quatrième voie, un écran d'attente pendant ces 21 secondes, est écartée (partie 2).

**Notre recommandation : la correction avec délai.**
C'est le jugement de notre agent des règles du jeu, pas une décision : le choix vous revient.
Ses deux critères relèvent aussi de son jugement, pas d'un essai :
- aucun visage n'apparaît ni ne disparaît dans un cercle déjà ouvert, et le nombre de réponses n'y bouge pas ;
- aucune réponse arrivée pendant les 21 secondes n'est perdue quand aucun cercle ne s'ouvre pendant ce délai.
Dans nos essais, c'est la seule voie qui tient les deux. Sur notre mesure, elle est la plus basse, sans être à zéro ; situation par situation, elle est proche des deux autres.
Ce qu'elle coûte, il le dit aussi :
- elle perd la réponse dans le premier cas ; quand le code d'avant la garde, c'est en faisant disparaître le visage de son auteur d'un cercle déjà ouvert, ce que refuse le premier critère ;
- elle laisse un cercle sans rien à deviner dans plus de situations que le code d'avant ;
- une réponse arrivée après les 21 secondes peut être perdue dans plus de situations qu'avec le code d'avant, et dans tous les tirages si un cercle s'ouvre seul à 18h00 et 1 seconde ; pesé après coup, ce cas ne change pas sa recommandation ;
- un cercle pas encore ouvert peut changer sous les yeux de Marie et la renseigner, dans plus de situations que sans délai ;
- c'est la plus complexe des trois. Sur une application pas mise à jour, ou une page jamais rechargée, elle peut donner l'écran vide dont nous vous avons parlé le 28 décembre, comme le code d'avant.
Sa condition : que la correction de cet écran vide parte avant elle ou avec elle. Elle est remplie : cette correction est déjà dans le jeu en ligne et dans la nouvelle application.

Nous ne savons pas combien de vrais joueurs cela touchera : seul le jeu en marche le dira.
Tant que vous n'avez pas répondu, aucune correction ne part, et le défaut des départs reste en ligne ; nos essais ne mesurent pas ce défaut-là.
Votre réponse ne met rien en ligne : la mise en ligne attendra la fin de la relecture d'Apple et votre « allez-y ». D'ici là, vous pourrez revenir sur ce choix.
Ne répondez pas encore. Dites-nous quand vous aurez lu ce message et celui sur les départs : les deux questions viendront alors dans un seul questionnaire, celle-ci d'abord, puis celle sur l'entrée dans un nouveau cercle.

Vous pouvez vous arrêter ici : la partie 2 ne sert qu'à vérifier.

---

## Partie 2. Les chiffres, en entier

Cette partie donne tous nos chiffres, pour qui veut vérifier.
Un monde, c'est un joueur fictif comme Marie, avec ses cercles, ses proches et des réponses qui arrivent à des heures choisies. Les mondes sont inventés.
Une situation, c'est un proche dans un de ces mondes (ou un cercle, quand c'est dit). Une situation compte une fois.
« Sur … » donne le nombre de situations construites pour un cas, les mêmes pour les trois voies. Ce n'est pas un échantillon de vraies soirées : un pourcentage n'aurait pas de sens.
Le jeu tire au sort quelles réponses vont dans quel cercle ; nos essais jouent tous les tirages possibles. « Dans un tirage au moins » : le défaut arrive pour au moins un tirage au sort. « Dans tous les tirages » : il arrive quel que soit le tirage.
Chaque ligne compte un défaut. Un nombre plus bas veut dire moins de situations où il peut arriver, pas un défaut plus rare.
« Le calcul unique » sert de comparaison : la répartition que le jeu ferait d'un seul coup, s'il avait reçu à temps toutes les réponses écrites avant 18h.

**1. Une réponse en route n'est montrée dans aucun cercle, jusqu'au 18h suivant.**
Chaque situation : un proche dans au moins deux cercles du joueur, comme Hugo. Sa réponse arrive pendant les 21 secondes, et elle serait à deviner si elle était arrivée à 18h.

| Ce qui se passe à 18h | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Un cercle s'ouvre seul à 18h00 et 1 seconde, sur 29 038 : perdue dans un tirage au moins | 27 676 | 28 636 | 24 930 |
| Même cas : perdue dans tous les tirages | 19 624 | 23 704 | 0 |
| Même cas, quand ce cercle montre le visage de l'auteur, sur 27 676 : perdue dans tous les tirages | 27 676 | 27 676 | 68 (24 930 dans un tirage au moins) |
| À 18h00 et 1 seconde, aucun cercle n'a encore de réponses à deviner, sur 31 712 | 0 | 31 712 * | 0 |
| Le réseau perd la demande d'ouvrir un cercle à 18h00 et 1 seconde, et le cercle ne s'ouvre qu'après les 21 secondes, sur 29 038 | 0 | 7 728, dont 960 dans tous les tirages | 0 |

\* Toutes, dans tous les tirages. Ce cas est choisi exprès pour l'essai, et ce résultat était prévu d'avance. Il ne veut pas dire « toujours » : il décrit ce cas précis.

Dans l'exemple, si « Famille » ne montrait pas Hugo, sa réponse irait dans « Amis », pas encore ouvert.
Pour le code d'avant, 0 et 68 ne se contredisent pas. Dans ces 68 situations, la réponse est perdue dans tous les tirages où le cercle ouvert montre le visage de son auteur. Mais chacune la garde dans au moins un autre tirage, où ce visage n'est pas montré : elle n'est donc pas perdue « dans tous les tirages » à la deuxième ligne.
Une réponse que Marie ne devine pas compte quand même pour le portrait de son auteur et pour l'avis du cercle.

**2. Une réponse qui arrive après les 21 secondes.**
Sur les mêmes 30 375 situations pour les trois voies, tous moments d'ouverture confondus, elle peut être perdue (dans un tirage au moins) dans 30 266 situations avec délai, 30 375 sans délai et 24 264 avec le code d'avant.
Elle est perdue dans tous les tirages et à tous les moments d'ouverture dans 14 149 situations sans délai, et dans aucune avec délai ni avec le code d'avant.
Si l'on ne regarde qu'un moment, celui où un cercle s'ouvre seul à 18h00 et 1 seconde (sur 14 519 situations), elle est perdue dans tous les tirages dans 9 812 situations avec délai, dans 11 852 sans délai, et dans aucune avec le code d'avant.
Ces deux phrases ne se contredisent pas. Avec délai, la même réponse n'est pas perdue à d'autres moments d'ouverture : elle ne l'est donc pas « à tous les moments ».
Notre agent des règles du jeu n'avait pas pesé d'abord ce dernier cas. Pesé ensuite, il ne change pas sa recommandation : il va dans le même sens que la perte du point 1 (19 624 contre 0), déjà pesée, et ne touche aucun de ses deux critères.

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
- « Un écran que le calcul unique ne donne jamais » : un écran qu'aucun tirage du calcul unique ne peut produire.
- « Un changement vu en chemin » : par exemple, « Amis », pas encore ouvert, n'a d'abord rien à deviner, puis reçoit des réponses.
- La première ligne ne compte que ce que le même écran n'apprendrait pas avec le calcul unique. La quatrième compare chaque situation, tirage compris, à elle-même. C'est la première que regarde notre règle d'arrêt, écrite avant de mesurer.
- En partie 1, « notre mesure » est la première ligne. « Situation par situation » est la quatrième : l'écran de Marie y est comparé à celui que le calcul unique lui aurait donné le même jour.
- La règle d'arrêt exigeait zéro sur trois lignes : la première, celle des cercles sans rien à deviner, et celle des proches proposés dans aucun cercle.
- Pour le code d'avant, le calcul unique fixe la journée, ce que ce code ne fait pas : la mesure le juge sur une règle qu'il n'applique pas.
- Nous ne savons pas si ce sont les mêmes situations d'une voie à l'autre.
- « Au moins 96 058 » est un minimum : le programme ne voit pas tout.
- Avec les deux corrections, aucun visage n'apparaît ni ne disparaît dans un cercle ouvert, et le nombre de réponses n'y bouge pas. Un seul essai, construit à la main, vérifie quelles réponses y restent.
- Aucune des trois voies n'ajoute d'écran ni de mot.
- La correction avec délai a surtout moins d'écrans que le calcul unique ne donne jamais (deuxième ligne).
- Nous n'avons pas trouvé comment ramener la correction avec délai à zéro sans règle nouvelle. C'est un raisonnement, pas une mesure.

**4. Les refus d'ouverture et l'écran vide.**
Les trois voies peuvent refuser d'ouvrir un cercle ; leurs nombres ne se comparent pas (renvois).
Avec la correction avec délai, le jeu peut refuser d'ouvrir un cercle dans ces secondes, puis le présenter de nouveau.
Sur une application pas mise à jour, ou une page jamais rechargée, cela peut donner l'écran vide dont nous vous avons parlé le 28 décembre : ni deviner, ni répondre.
Le code d'avant peut aussi le donner. Pour la correction sans délai, nos essais n'en montrent aucun.
Avec l'application mise à jour, notre programme n'en compte aucun. Mais il ne joue pas le cas du 28 décembre : la réponse d'un proche qui arrive entre un refus et le nouvel affichage.
Ce cas reste à jouer avant toute mise en ligne de la correction avec délai. Dans un essai fait à part, sur ordinateur, aller sur Le Cercle puis revenir a levé l'écran vide.

**5. L'écran d'attente, écarté.**
Il laisserait jusqu'à 21 secondes d'attente, sans rien à l'écran, à qui n'a pas de révélation à voir.
Il demanderait sans doute un mot nouveau, et une nouvelle application, relue par Apple.
Il ne couvrirait pas les applications déjà installées.
Nous ne l'avons pas essayé : 21 secondes est la durée prévue, pas une mesure.

**6. La donnée de plus.**
La correction avec délai note, pour chaque joueur, la date des jours où sa journée est fixée. Elle sera dite dans « Emporter mes données ».
Les deux corrections notent l'une et l'autre, chaque jour, dans quel cercle chaque joueur voit chacun de ses proches (premier message). Le code d'avant ne note ni l'une ni l'autre.
Notre agent juridique, qui n'est pas avocat, juge cette date acceptable. Ses cinq conditions, qu'il dit remplies :
- la date seule, sans heure ;
- aucune trace dans les journaux du serveur ;
- sa présence ne dépend jamais de ce que fait un proche ;
- elle ne sert qu'à calculer la journée du joueur, jamais à une mesure ;
- elle s'efface avec le compte, en même temps que le reste de la note.

**7. Si Marie n'ouvre le jeu qu'après ces secondes**, la réponse de Hugo est déjà arrivée, pour les trois voies. C'est une déduction : nos essais ne jouent pas ce cas.

---

*Renvois.*
- *Sources : D-187 point 9 (la règle, l'arrêt par l'article 13 du critère, « Le reste ouvert, nommé », « Le passage entier, classé », « La recommandation de Game design », « Les limites du passage ») et point 8 (même QCM, après l'envoi à Apple). Classement : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`. Chiffres : `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`, sauf mention contraire. Croisement et G3 prolongée : `docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md`. Le chiffre 4 du code d'avant sans réponse en vol ni tardive, et 68 contre 0 : `docs/etape-6/rapports/depart-en-journee-trois-verifications-backend.md`, points 1 et 3. La forme en deux parties et le niveau B : Vérificateur (`docs/etape-6/rapports/depart-en-journee-refonte-verificateur.md`, partie 3), Game design (`docs/etape-6/rapports/depart-en-journee-premieres-secondes-game-design-forme.md`, seconde réponse), Cohérence (`docs/etape-6/rapports/depart-en-journee-refonte-coherence.md`, confirmation).*
- *Noms : « la correction avec délai » = C ; « la correction sans délai » = D-187 sans délai ; « le code d'avant » = le code serveur d'avant D-187, celui du jeu en ligne, joué dans le modèle ; « notre agent des règles du jeu » = Game design. « Situation » = paire (monde, proche) ; « en cercles » = paire (monde, manche). « Notre mesure » = chiffre 1 ; « deux autres comptes » = les deux comptes de l'article 9. « Situation par situation » = monde par monde, même tirage (chiffre 4). « Tirage » : une issue du tirage de la règle 3. « Le calcul unique » : la règle 3 appliquée en un seul calcul, avec toutes les réponses fermées avant 18h ; jamais « la règle » (article 9).*
- *Les décisions : « ne jamais montrer qui n'a pas répondu » = D-065 point 1, ratifiée par D-069 ; « ni qui a décroché » = D-011. La règle d'arrêt : article 13 du texte unique (chiffre 1 et les deux comptes de l'article 9) ; « notre règle l'a donc arrêtée » : Cohérence, constat 13 ; s'il retient C, le porteur lève cet arrêt (D-187 point 9, « La recommandation de Game design »). Le défaut des départs : D-187 point 1, contre la règle 3 (R8 ; `projet.md` §3) et D-010 point 1. Le retrait d'un membre par le créateur du cercle : D-174 ; la correction des départs le précède (D-187 point 7). « Quand le code d'avant la garde, c'est en faisant disparaître le visage de son auteur » : D-187 point 9, « Le reste ouvert, nommé » (« au prix d'un visage qui quittait une manche ouverte, ce que D-187 interdit »). « Ses deux critères relèvent aussi de son jugement » : classement, « À 90 secondes, à 18h » et Limites. « Pesé après coup » : classement, en-tête ; D-187 point 9, « La recommandation de Game design ». « Compte quand même » : D-187 point 9, lettre pour la règle 3 ; règle 6. La correction de l'écran vide, condition remplie : D-188 point 11. « D'ici là, vous pourrez revenir sur ce choix » : D-187 point 7 et titre (« renversable »). Un seul questionnaire, celle-ci d'abord : D-187 point 9 (« dans le même QCM que le point 8 ») ; ordre du QCM dans le rapport d'UX de la refonte. La voie écartée et l'écran d'attente (construction A) : D-187 point 9, « Écartées ». D-102 point 1 ne joue pas. Une option recommandée ne vaut pas accord (D-110 point 3). V2 n'est pas parmi les options.*
- *Premier tableau, noms exacts : « Une manche ouverte à 18h00:01 » (R16) ; « Rien à ouvrir à 18h00:01 » (R17), toujours avec « Première ouverture reçue après le délai » (R18). 31 712 paires sur 31 712 : un sous-cas choisi par construction, prévu d'avance par Back-end. Le visage montré, 68 pour le code d'avant : chiffres, l. 224 ; l'explication est celle de Back-end (« À coup sûr » se juge sur les tirages de la population ; ces 68 paires gardent leur carte dans au moins un tirage où le visage n'est pas montré).*
- *La réponse tardive, phrase de Back-end mot pour mot : « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. » « Les mêmes » tient à G3, vérifiée version par version, et à une lecture du code (le total est l'union des trois versions). Les paires perdues ne sont pas comparées. R16 · R21, à coup sûr : 9 812 sur 14 519 pour C, 11 852 pour D-187 sans délai (chiffres, l. 207, hors du classement), 0 pour le code d'avant.*
- *Le reste de la perte : R19 sur 60 750, peut être perdue 36 941 · 60 750 (14 149 à coup sûr) · 37 782. Proches d'un seul cercle (R22) : C tient « rien ne change par rapport au code d'avant » en nombre de paires (R16 : 13 394 et 4 458 dans les trois ; R19 : 20 805), sauf R20 avec l'interface d'avant (17 paires pour C, 13 pour le code d'avant). D-187 sans délai ne la tient pas : 1 188 paires sur 20 726 (R18).*
- *Second tableau : chiffre 1 (R1) ; dont hors de la référence (R1) ; dont par le moment (R7) ; chiffre 4 (R4, non bloquant) ; premier compte (R5) ; second compte (R6) : 3 253 pour C et 6 635 pour le code d'avant avec l'interface corrigée. R23 : un plancher pour le code d'avant ; rendu en partie, formule de l'équipe « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas ». Pour le code d'avant, 7 457 (R1) et 7 449 (R3) sont deux relevés distincts. Pour mémoire : chiffre 2, 9 464 · 8 399 · 15 971 (sa référence est D-187 sans délai elle-même) ; chiffre 3, 1 427 · 8 294 · 7 449. Sans réponse en vol ni tardive : zéro au chiffre 1, aux deux comptes et au chiffre 4 pour les trois constructions (chiffres, l. 32 ; pour C et D-187 sans délai, D-187 point 9 ; pour le chiffre 4 du code d'avant, `chiffre4.pairesSansVol` à 0, Back-end, trois vérifications, point 1), R23 à zéro (l. 253).*
- *Les 44 familles (un cercle de quatre proches), à part : un fait de cause, jamais un argument. Chiffre 1 : 0 · 1 314 · 6 828 ; premier compte : 22 446 · 28 260 · 7 232 ; second compte : 912 · 20 736 · 3 888.*
- *Refus et écrans vides, en journées, une option à la fois, pas une fréquence. Avec délai : 7 387 287 refus sur 39 427 328 journées par version. Sans délai : 4 992 562 sur 31 762 978. Code d'avant : 1 538 267 sur 9 428 747. Écrans vides : 0 dans les trois avec l'interface corrigée ; 3 538 avec délai et 2 690 avec le code d'avant, avec l'interface d'avant.*
- *Le reste ouvert de C. L'enregistrement plus long que le délai (classe « première demande après 18h00:21 ») : 556 paires au chiffre 1 (sa part « vue finale ») ; 11 973 et 2 246 aux deux comptes (toute la classe). Relevé : les 556 sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive fasse la classe est une déduction ; le lien des deux comptes avec la tardive est une hypothèse. Non mesurés : le penchant sur l'auteur d'une carte arrivée tard, le double refus de la base, le dernier refus du jour, et le complément (une réponse enregistrée entre un refus et sa relecture), écrit et pas encore joué.*
- *Le coût : les places existent aussi sans délai ; la marque n'existe que dans C ; « une date de plus par joueur et par jour » : les mots du QCM ; les cinq conditions : D-187 point 9, « La marque, avis de Juridique », tenues selon Juridique (« C1 à C5 tenus ») ; la phrase d'« Emporter mes données » n'est pas en ligne (D-187 point 9, « À faire avant la mise en ligne de C »). « La plus complexe des trois » : quatre mécanismes ajoutés l'un sur l'autre, le délai, la piste, la piste à chaque calcul, la marque. Aucune fermeture sans règle nouvelle : D-187 point 9, suite 5 (raisonnement sur les classes de R13). Une autre voie, laisser bouger une place pas encore montrée, modifierait D-187 points 5 et 2.*
```

## 2. Comptes de mots

Méthode : je compte les mots un à un. Les mots avec trait d'union ou apostrophe (« lui-même », « d'avant ») comptent pour un, et « 18h00 » pour un. Les signes isolés (« : », « ; », « « », « » », les tirets de liste) ne comptent pas. J'ai compté à la main, ligne par ligne, sans outil : la marge d'erreur est d'environ 1 %.

- **Partie 1**, du titre « Partie 1. L'essentiel » à la phrase d'arrêt : **environ 1 070 mots**. C'est sous le plafond de 1 100, mais au-dessus des 1 000 visés.
  - Le chapeau « En bref » et le titre du message, avant la partie 1, font environ 70 mots de plus.
  - Si l'on compte comme `wc -w`, chaque signe isolé compte : la partie 1 seule passe alors à environ 1 150. Si c'est ce compte-là qui fait foi, deux coupes la ramènent sous 1 100 :
    - la phrase « Il laisse aussi en attente le retrait d'un membre… » (14 mots) ; mais le QCM en parle ;
    - la puce « un cercle pas encore ouvert peut changer… » (22 mots) ; mais c'est une objection de Game design.
  - Je ne suis pas descendu à 1 000 sans perdre un élément exigé. Le Vérificateur le disait déjà, pour 1 000 comme pour sa propre estimation du niveau B, environ 1 200.
- **Fichier entier**, en-tête en commentaire et renvois compris : **environ 3 800 mots**. C'est une estimation par blocs, à 5 % près, pas un compte mot à mot :
  - partie 1 : environ 1 070 ;
  - partie 2 : environ 1 575 ;
  - renvois : environ 1 000 ;
  - en-tête, titre et chapeau : environ 180.

## 3. Ce que j'ai fait de chaque point

| Point | Ce que j'en ai fait |
|---|---|
| A1, texte du Vérificateur pour « Ce que nos essais montrent » | **Pris autrement.** La ligne du premier cas est gardée, avec la retouche de Game design mot pour mot. Deux puces sont retirées, car elles redisaient ce que la partie 1 dit déjà. Celle du second cas répétait l'exemple et le second critère : Game design accepte que sa ligne vive à ces deux endroits (sa réponse b). Celle des visages répétait le premier cas et le premier critère. La phrase de méthode est raccourcie. |
| A2, condition de Cohérence | **Pris.** Les deux phrases sont côte à côte sous « Ce que chaque voie ne tient pas » : « Sur notre mesure, aucune des trois voies n'est à zéro… », puis « Si l'on compare plutôt, situation par situation… proches ». La recommandation les redit côte à côte : « la plus basse, sans être à zéro ; situation par situation, elle est proche des deux autres ». Ainsi la mesure n'apparaît jamais sans la seconde phrase, comme Game design le demandait près de sa recommandation. |
| A3, mots à apprendre | **Pris.** « Calcul unique » n'est plus en partie 1. « Tirage » est expliqué à son premier emploi : « c'est-à-dire quel que soit le tirage au sort qui répartit les réponses entre les cercles ». « À coup sûr » n'est pas repris. « Règle d'arrêt » est expliquée dans la phrase où elle sert. « Situation » n'est plus défini en partie 1 : le mot s'y lit dans son sens courant, et sa définition passe en partie 2. |
| A4, « Quand aucune réponse n'arrive après 18h… » | **Pris, sans changer un mot, mais déplacé.** Je l'ai mise juste après les deux phrases sur la mesure. Ainsi « ces défauts » couvre aussi la mesure et le chiffre 4, ce que Back-end vient de confirmer. Le renvoi reçoit « et au chiffre 4 ». |
| Vérificateur 1 | **Pris.** L'hypothèse « si Famille ne montrait pas Hugo » passe en partie 2, sous le tableau du point 1. |
| Vérificateur 3 | **Pris** mot pour mot. |
| Vérificateur 5 | **Pris.** Le seul écart : « Il posait cinq conditions ; il les dit remplies » et l'avis de l'agent juridique passent en partie 2, point 6. La partie 1 garde une demi-ligne, comme V le demandait. Les autres puces de la correction 5 sont prises telles quelles. |
| Vérificateur 6 | **Pris** mot pour mot. |
| Vérificateur 7 et 8 | **Pris** mot pour mot. |
| Vérificateur 2 et 4 | **Couverts par le niveau B.** De la 2, rien ne reste en partie 1 ; le total 29 038 est en partie 2. Pour la 4 : la phrase « La quatrième compare… » est déjà dans les notes du point 3, et les « Trois choses encore » sont retirées. Sa nouvelle phrase pour la l. 53 est remplacée par A4. |
| Cohérence 13 | **Pris.** Sa phrase est reprise mot pour mot, puis « La choisir, c'est accepter qu'elle parte malgré l'arrêt de la règle que nous nous étions fixée », ce qui suit les mots du QCM (point E). |
| Cohérence 15 | **Pris.** Back-end confirme le zéro ; la phrase ne change pas, et le renvoi reçoit « et au chiffre 4 ». |
| Cohérence 16 | **Pris** : « une autre question ». |
| Cohérence 17 | **Pris**, et étendu à une ligne du tableau du point 1 en partie 2 : « Le réseau perd la demande d'ouvrir un cercle… ». C'est la même raison de vocabulaire, mais cette partie était protégée : à confirmer par Cohérence. |
| Cohérence 19 | **Pris** mot pour mot. |
| Cohérence 20 | **Pris autrement.** Sa source va aux renvois. La phrase « compte quand même » passe en partie 2, point 1 : elle vaut de la même façon pour les trois voies, donc elle n'aide pas à choisir. |
| Cohérence 21 | **Pris.** La l. 141 et la l. 152 sont faites. La l. 47 est sortie de la partie 1 ; les notes du point 3 citent déjà les trois lignes regardées. La l. 58 est prise en partie 2, point 6 (« Elle sera dite dans « Emporter mes données » »). Pour le nom de l'agent, je prends celui du QCM : « notre agent des règles du jeu ». |
| Back-end, point 3 (68 et 0) | **Pris**, en partie 2, point 1, en mots pour un lecteur. |
| C, pourquoi accepter la perte du premier cas | **Pris**, au premier coût : « quand le code d'avant la garde, c'est en faisant disparaître le visage de son auteur d'un cercle déjà ouvert, ce que refuse le premier critère ». |
| C, la fin | **Pris.** « Ne répondez pas encore » ; un seul questionnaire, après la lecture des deux messages ; « celle-ci d'abord, puis celle sur l'entrée dans un nouveau cercle » ; aucun ordinal. |
| C, « jeu ouvert » et « cercle ouvert » | **Pris.** Les titres disent « Marie regarde le jeu », et le jeu « ouvre de lui-même « Famille » ». |
| C, « il n'avait pas pesé… » | **Pris** : « pesé après coup, ce cas ne change pas sa recommandation ». Le détail passe en partie 2, point 2. |
| C, le retrait d'un membre | **Pris** et expliqué : « par le créateur du cercle », sous la forme « Il laisse aussi en attente… ». |
| C, « quatre mécanismes » | **Pris** : « la plus complexe des trois ». Les quatre sont nommés aux renvois. |
| C, « dit que ce choix est le sien » | **Pris** : « Ses deux critères relèvent aussi de son jugement, pas d'un essai ». |
| C, « Vous l'avez ajoutée » | **Pris** : « Elle est remplie : cette correction est déjà dans le jeu en ligne et dans la nouvelle application ». |
| C, ce que voit Marie | **Écarté : la source manque.** L'article 7 du critère donne bien des positions : « proposé nulle part » et « toutes ses manches sont sautées ». Mais aucune source ne donne d'exemple qui marche avec notre mesure. Pris comme exemple, « proposé nulle part » refait l'écart que la correction 7 du Vérificateur a retiré : son compte en partie 2 (3 673) est plus grand que celui de la mesure (1 815). Et « toutes ses manches sautées » apprendrait la même chose avec le calcul unique, ce que le lecteur verrait tout de suite. |
| D, ce qui était protégé | Touché seulement là où une correction l'exige : les titres et la phrase de l'ouverture du premier cas (le télescopage) ; « Ce choix pourra se revoir » (constat 19) ; la dernière phrase de fin (point C). Le chapeau « En bref » est inchangé. |
| E | **Pris.** « dans une partie de nos essais » ; « qu'elle parte malgré l'arrêt de la règle que nous nous étions fixée » ; « une date de plus par joueur et par jour » ; « notre agent des règles du jeu ». |

## 4. Les phrases nouvelles qu'aucune source ne porte mot pour mot, et d'où je les tire

1. « Marie regarde le jeu à 18h », « le jeu ouvre de lui-même « Famille » ». Sources : V (le télescopage), Cohérence 17, D-187 point 9 (l'interface ouvre une manche « d'elle-même »).
2. « c'est-à-dire quel que soit le tirage au sort qui répartit les réponses entre les cercles ». Sources : l'ancien M9, l. 35 et 92.
3. « alors que le même écran ne le lui apprendrait pas si toutes les réponses arrivaient à temps ». Source : le libellé du chiffre 1 dans l'ancien tableau, et le calcul unique (l. 37).
   - Limite : la phrase simplifie un point. Un écran absent du calcul unique compte aussi.
4. « Si l'on compare plutôt, situation par situation, son écran à celui qu'elle aurait eu le même jour avec toutes les réponses à temps, les trois voies sont proches ». Source : le classement, ligne 7 (« là où le calcul unique, dans le même monde, le laissait couvert ») et « Monde par monde, les trois options sont proches ».
5. La note de partie 2 qui fait le lien : « En partie 1, « notre mesure » est la première ligne… ». Même source que la phrase 4.
6. « quand le code d'avant la garde, c'est en faisant disparaître le visage de son auteur d'un cercle déjà ouvert, ce que refuse le premier critère ». Source : D-187 point 9, « Le reste ouvert, nommé ».
   - Limite : cette phrase date d'avant le passage entier, et Game design ne l'a pas signée sous cette forme. **Il devrait la confirmer en une ligne.**
7. « Ses deux critères relèvent aussi de son jugement, pas d'un essai ». Source : le classement (« c'est mon choix » ; Limites : « Ses deux critères sont choisis par moi »).
8. « pesé après coup, ce cas ne change pas sa recommandation », et la note du point 2 en partie 2. Sources : l'en-tête du classement et D-187 point 9.
9. « Il laisse aussi en attente le retrait d'un membre par le créateur du cercle ». Sources : le titre de D-174, D-187 point 7, et les décisions touchées du classement.
10. « Elle est remplie : cette correction est déjà dans le jeu en ligne et dans la nouvelle application ». Sources : D-188 point 11 et l'ancienne l. 77.
11. « Ne répondez pas encore. Dites-nous quand vous aurez lu… celle-ci d'abord, puis celle sur l'entrée dans un nouveau cercle ». Sources : D-082, D-187 point 9 (« dans le même QCM ») et l'ordre du QCM (rapport d'UX, l. 245).
12. En partie 2 :
    - la définition du monde reprend l'ancienne l. 33 ;
    - la phrase sur 68 et 0 reformule le point 3 de Back-end ;
    - « Notre agent juridique… juge cette date acceptable. Ses cinq conditions, qu'il dit remplies » reprend l'ancienne l. 58.

## Décisions antérieures touchées

Aucune.

## Limites et doutes

- Il faut tester la partie 1 seule avec le lecteur à l'aveugle, sur trois points :
  - comprend-il la différence entre « le même écran » et « celui qu'elle aurait eu le même jour » ;
  - calcule-t-il encore un rapport, alors qu'il n'y a plus de nombre ;
  - lit-il « Ne répondez pas encore » sans hésiter.
- Les coupes faites pour la longueur sont des choix de ma part. Cohérence et le Vérificateur devraient les confirmer : les deux puces retirées de « Ce que nos essais montrent », et la phrase « compte quand même » passée en partie 2.
- J'ai changé une ligne de la partie 2, qui était protégée : celle du réseau qui perd la demande, au tableau du point 1.
- Je n'ai relu en entier ni `decisions.md`, ni `projet.md`, ni `vision.md`. J'ai lu D-082 et D-187 points 8 et 9 en entier. Je n'ai écrit aucun fichier.
