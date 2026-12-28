<!-- Vérificateur, la refonte des deux messages, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La refonte des deux messages : Vérificateur

**VERDICT : À reprendre, pour la seule partie 1 du message du point 9, et pour sa longueur ; OK avec corrections pour le message du point 8 et le QCM.** Le fond est exact et mes 18 corrections sont prises ou bien remplacées. Mais la partie 1 est plus longue que le brouillon rejeté, et mes coupes sûres ne la ramènent qu'à environ 1 400 mots.

**NOTE DE CLARTÉ : 6/10** pour le message du point 9 (le chapeau et les deux cas valent 8 ; du tableau à la fin, 5). **8/10** pour le message du point 8.

Fichiers :
- M9 = `docs/etape-6/message-premieres-secondes.md` (toute correction vaut aussi pour sa copie dans le rapport d'UX)
- M8 = `docs/etape-6/message-depart-en-journee.md`
- R = `docs/etape-6/rapports/depart-en-journee-premieres-secondes-refonte-ux.md` (le QCM)

---

## 1. Mes corrections 1 à 18

| N° | État | Avis |
|---|---|---|
| 1, 3, 5, 6, 7, 8, 13, 16, 17 | Faites | Rien à signaler. |
| 2 | Prise autrement (les deux cas côte à côte) | Acceptable et meilleur, sauf le mot du second cas (correction 3 ci-dessous). |
| 4 | Faite | 11 852 est bien dans le relevé (voir partie 2). |
| 9 | Prise autrement | Acceptable. « Situation par situation » vaut mieux que mon « essai par essai » : un seul mot pour l'unité. |
| 10, 11, 12 | Fondues avec Cohérence | Acceptables, sauf « pas toujours » (corrections 12 et 13). |
| 14, 15 | Fondues en une place | Acceptables. Le retrait sans remplacement de « au moins cinq jours » est juste. |
| 18 | Structure faite | La longueur visée n'est pas tenue (partie 3). |

Rien d'écarté à tort. Les quatre refus opposés au lecteur à l'aveugle sont justes : ordre de grandeur réel, coût en temps, retrait de la liste des coûts, retrait de l'écran d'attente.

## 2. Les ajouts d'UX

- **« Rien à deviner », puis des réponses** : le fait est sourcé (classement, « son arrivée se voit » ; D-187, « l'état d'un cercle pas encore ouvert peut changer »). Mais « Rien à deviner » entre guillemets se lit comme un texte de l'écran, et je ne peux pas le vérifier (`jeu/textes/` m'est interdit). À dire sans guillemets : corrections 5 et 8.
- **L'écran que le calcul unique ne donne jamais** : à retirer. C'est une déduction d'UX, pas un relevé. Dans le même tableau, « un proche proposé dans aucun cercle » compte 3 673 pour la correction avec délai, contre 1 427 pour ces écrans : le lecteur y verra une contradiction. Et D-187 note que la règle elle-même donne un tel écran le jour d'une entrée. Correction 7.
- **« Compte pour son portrait et l'avis du cercle »** : acceptable. La règle 6 (`docs/etape-6/regles.md`, l. 195) le dit d'une réponse en retard ; l'étendre à une réponse écrite avant 18h est une interprétation raisonnable.
- **Le second cas, « trouve sa place… Marie la devine »** : trop fort. Le relevé dit zéro perte sur des situations où la réponse « serait à deviner si elle était arrivée à 18h ». Correction 3.
- **« Pour les trois voies »** : confirmé pour trois mesures, pas pour « aucun de ces défauts ».
  - Le fichier « sans vol » est bien « sans vol ni tardive » (chiffres, l. 12).
  - Il donne zéro au chiffre 1 et aux deux comptes pour les trois constructions (l. 32), et zéro à R23 (l. 253).
  - La quatrième ligne du tableau (chiffre 4) n'y est pas relevée. Correction 4.
- **11 852** : confirmé par ma lecture. Chiffres, l. 207, ligne « R16 · R21 » de D-187 sans délai : 14 519, 14 318, 11 852. À côté, 9 812 (l. 189) et 0 (l. 225) sont exacts. La ligne de Back-end reste souhaitable, mais elle ne bloque plus.
- **Point 8, « elle n'apprend rien » et 1 448** : juste. D-187 point 9, « Le moteur d'horaires » : « 1 448 paires, toutes déjà sûres avant l'entrée » ; « Les deux cas, comptés » : « toutes leurs manches sautées », « aucune certitude nouvelle ». Deux retouches de mots : correction 10.

## 3. La longueur

**Elle ne peut pas partir ainsi.** Environ 1 640 mots, douze nombres et cinq mots à apprendre (monde, situation, tirage, calcul unique, règle d'arrêt), le jour où le porteur a écrit « c'est trop compliqué ».

**700 mots ne sont pas atteignables sans perdre un élément exigé.** Mon compte, à la main :

| Bloc à garder | Mots, environ |
|---|---|
| Le problème | 80 |
| L'exemple et les deux cas, dans les trois voies | 260 |
| Ce que chaque voie touche de ses décisions | 150 |
| La recommandation, ses deux critères et ses six coûts | 250 |
| La fin | 60 |
| **Total, sans aucun nombre** | **800** |

Mon plan d'une cinquantaine de lignes sous-estimait le cadre qu'un tableau exige : je le corrige ici.

**Niveau A : coupes sûres, que l'orchestrateur peut appliquer.** Ce sont les corrections 1 à 6 ci-dessous. Elles mènent à environ 1 400 mots. Rien n'est perdu : chaque phrase coupée est en partie 2 ou dite ailleurs en partie 1.

**Niveau B : ce qui justifie le retour à UX.** Passer le tableau et son cadre en partie 2, et le remplacer par quatre lignes en mots. La partie 1 n'a alors plus aucun nombre d'essai ni « calcul unique », et descend vers 1 200 mots.
- Texte proposé pour le bloc « Ce que nos essais montrent », à valider par UX et Game design :
  > Un programme a joué ces cas dans des mondes inventés : des joueurs fictifs comme Marie, avec leurs cercles, leurs proches et des réponses qui arrivent à des heures choisies.
  > Ses nombres disent où un défaut peut arriver, jamais à quelle fréquence chez de vrais joueurs. Ils sont tous en partie 2. En mots :
  > - premier cas : les trois voies peuvent perdre la réponse ; quand le cercle ouvert montre le visage de son auteur, les deux corrections la perdent ;
  > - second cas : la correction avec délai et le code d'avant ne perdent aucune réponse arrivée pendant ces 21 secondes ; la correction sans délai peut la perdre ;
  > - avec le code d'avant, un visage peut disparaître d'un cercle déjà ouvert, ou y apparaître ; avec les deux corrections, jamais dans nos essais.
  > Quand aucune réponse n'arrive après 18h, nos essais ne trouvent aucun de ces défauts, pour les trois voies.
- Sources de ce texte : 27 676 sur 27 676 dans tous les tirages pour les deux corrections (chiffres, l. 206, et la ligne de C) ; la première ligne de Game design, bornée ; R23.
- Les renvois « troisième ligne », « quatrième ligne », « deux premières lignes » et « sur cette ligne » (M9, l. 57, 58, 69, 71, 75) deviennent des renvois à la partie 2, point 3. C'est ce travail en cascade qui revient à UX.
- **Accords dus** : Game design n'a accepté de descendre que « les deux comptes, R23 en nombre, la phrase de la réponse tardive et le 9 812 ». Il doit dire en une ligne s'il accepte aussi les quatre lignes du tableau. Cohérence doit confirmer : le classement lie le chiffre 1 et le chiffre 4 à la décision. S'ils refusent, le désaccord se nomme et le niveau A part seul.

**Pour aller sous 1 000 mots, il faudrait perdre quelque chose. Je ne le recommande pas.**
- Réduire les six coûts à trois : c'est l'objection que Game design veut voir à côté de sa recommandation.
- Réduire le second cas à une phrase : c'est le seul endroit où le lecteur voit ce que la voie recommandée répare.

**Ce qui rend la longueur supportable sans rien perdre** : le chapeau « En bref », déjà là, et une ligne d'arrêt à la fin de la partie 1 (correction 6).

## 4. Le message du point 8

Juste, et assez court (environ 480 mots, six nombres).
- Les trois faits sont là et conformes à D-187 point 9 (« Confirmé par le Vérificateur, avec une borne de plus »).
- « 1 968 sur 5 904 » est exact, avec « ce n'est pas une fréquence ».
- 1 448 est exact, sur toutes les issues du tirage.
- Mes retouches 14 et 15 et le constat 2 de Cohérence sont pris : « sur une copie de travail », « ne partira pas sans votre choix », « il reste aussi des relectures », « une première question », « testée » retiré, la dernière ligne.
- Les deux messages ne se contredisent plus sur qui décide.
- Trois retouches de mots : corrections 9 à 11.

## 5. Le QCM

- Trois phrases au plus par option : tenu. L'option 1 reste longue (environ 85 mots), acceptable.
- Option recommandée en premier et marquée : tenu, aux deux questions.
- En-têtes : « Après 18h » (9 caractères), « Entrée » (6). Libellés de 3 à 5 mots. Tenu.
- Chaque question se comprend seule. « Votre réponse ne met rien en ligne » est dans la question 1. Rien ne se lit comme un accord de mise en ligne.
- Chaque option dit la décision qu'elle touche, y compris « Rien ce jour-là ».
- Un écart : « pas toujours respecté », trois fois. C'est un mot de fréquence, et le message dit « dans une partie de nos essais ». Correction 12.

## Règles de fond

- Tenues : mondes inventés ; aucun pourcentage ; aucun « souvent, rarement, en général, parfois ».
- R17 n'est jamais seul : sa ligne est suivie de celle de R18, et les deux noms sont aux renvois.
- Les journées sont aux renvois, « une option à la fois », « ne se comparent pas ».
- « Le code d'avant » est le seul nom. Ni « l'Assemblée » ni « texte de loi ». « Vous » partout.
- Seule réserve : « pas toujours » dans le QCM (correction 12).

---

## CORRECTIONS

**Niveau A, M9, partie 1**

**1.** M9, l. 21.
- Ancien : « Hugo y est, sans sa réponse : Marie ne la devinera pas. Si « Famille » ne montrait pas Hugo, sa réponse irait dans « Amis », pas encore ouvert. »
- Nouveau : « Hugo y est, sans sa réponse : Marie ne la devinera pas. »
- À déplacer en partie 2, sous le tableau du point 1 : « Dans l'exemple, si « Famille » ne montrait pas Hugo, sa réponse irait dans « Amis », pas encore ouvert. »

**2.** M9, l. 36.
- Ancien : « Les deux premières lignes portent sur le premier cas, qu'un visage d'auteur y soit montré ou non. Il compte 29 038 situations, les mêmes pour les trois voies, toutes construites pour qu'une réponse soit en route. Un pourcentage n'y aurait donc pas de sens. »
- Nouveau : « Les deux premières lignes portent sur le premier cas, que le visage de l'auteur y soit montré ou non. »
- Le reste est déjà en partie 2 (l. 91 et le tableau du point 1). Sans le total, plus de pourcentage à calculer.

**3.** M9, l. 26 et 28 (ajout d'UX trop fort).
- Ancien, l. 26 : « - Avec délai : la réponse de Hugo trouve sa place dans un cercle pas encore ouvert. Marie la devine. »
- Nouveau : « - Avec délai : la réponse de Hugo n'est pas perdue. Marie peut la deviner dans un cercle pas encore ouvert. »
- Ancien, l. 28 : « - Code d'avant : la réponse de Hugo trouve sa place. Marie la devine. »
- Nouveau : « - Code d'avant : la réponse de Hugo n'est pas perdue non plus. »

**4.** M9, l. 47 à 53.
- l. 47. Ancien : « Notre règle d'arrêt regarde la troisième ligne. La quatrième compare chaque situation à elle-même, sans regarder ce que le même écran apprendrait avec le calcul unique. » Nouveau : « La quatrième ligne compare chaque situation à elle-même, sans regarder ce que le même écran apprendrait avec le calcul unique. »
- l. 49 à 52 : supprimer « Trois choses encore, en mots (les nombres sont en partie 2) : » et ses trois puces. Elles sont dites ailleurs : la première au second cas et au second critère (l. 68), la deuxième au coût de la l. 72, la troisième au premier critère (l. 67).
  - **À confirmer en une ligne par Game design** : sa première ligne en mots vit alors dans le second cas et le second critère. S'il refuse, garder la seule première puce, en phrase.
- l. 53. Ancien : « Quand aucune réponse n'arrive après 18h, nos essais ne trouvent aucun de ces défauts, pour les trois voies. » Nouveau : « Quand aucune réponse n'arrive après 18h, la troisième ligne est à zéro pour les trois voies, et aucun visage ne bouge dans un cercle ouvert. »

**5.** M9, l. 58 à 62 et l. 74 à 75.
- l. 58. Ancien : « Elle exigeait zéro sur cette ligne, sur les cercles laissés sans rien à deviner et sur les proches proposés dans aucun cercle ; sinon, la décision vous revenait. » Nouveau : « Elle exigeait zéro sur cette ligne et sur deux autres comptes (partie 2) ; sinon, la décision vous revenait. »
- l. 58. Ancien : « la date des jours où la journée d'un joueur est fixée, annoncée dans « Emporter mes données ». » Nouveau : « la date des jours où la journée d'un joueur est fixée. »
- l. 58. Ancien : « Il posait cinq conditions ; il les dit remplies. » Nouveau : « Il posait cinq conditions (partie 2) ; il les dit remplies. »
- l. 60. Ancien : « il garde le défaut des départs, une réponse qui réapparaît chez quelqu'un qui l'a déjà vue et trahit son auteur avant 18h. C'est contraire à deux de vos règles : » Nouveau : « il garde le défaut des départs, contraire à deux de vos règles : »
- l. 61 : déplacer en partie 2, à la fin des notes du point 3 : « Nous n'avons pas trouvé comment ramener la correction avec délai à zéro sans règle nouvelle. C'est un raisonnement, pas une mesure. »
- l. 62. Ancien : « Une quatrième voie, un écran d'attente pendant ces 21 secondes, est écartée : il demanderait une nouvelle application, relue par Apple, et ne couvrirait pas celles déjà installées. » Nouveau : « Une quatrième voie, un écran d'attente pendant ces 21 secondes, est écartée (partie 2). »
- l. 74. Ancien : « un cercle pas encore ouvert peut changer sous les yeux de Marie, de « Rien à deviner » à des réponses, et ce changement peut la renseigner ; » Nouveau : « un cercle pas encore ouvert peut changer sous les yeux de Marie, et ce changement peut la renseigner ; »
- l. 75. Ancien : « situation par situation, les trois voies sont proches (quatrième ligne) : elle a surtout moins d'écrans que le calcul unique ne donne jamais ; » Nouveau : « situation par situation, les trois voies sont proches (quatrième ligne) ; »
- À ajouter aux notes du point 3 de la partie 2 : « La correction avec délai a surtout moins d'écrans que le calcul unique ne donne jamais (deuxième ligne). »

**6.** M9, après la l. 82 et avant le trait, ajouter : « Vous pouvez vous arrêter ici : la partie 2 ne sert qu'à vérifier. »

**M9, partie 2**

**7.** M9, l. 126.
- Ancien : « - « Un écran que le calcul unique ne donne jamais » : par exemple, un proche proposé dans aucun cercle alors qu'un de ses cercles a des réponses. Le calcul unique ne fait jamais cela. »
- Nouveau : « - « Un écran que le calcul unique ne donne jamais » : un écran qu'aucun tirage du calcul unique ne peut produire. »

**8.** M9, l. 127.
- Ancien : « - « Un changement vu en chemin » : par exemple, « Amis » affiche d'abord « Rien à deviner », puis des réponses. »
- Nouveau : « - « Un changement vu en chemin » : par exemple, « Amis », pas encore ouvert, n'a d'abord rien à deviner, puis reçoit des réponses. »

**M8**

**9.** M8, l. 38. Le message part seul, et « correction avec délai » n'y est pas encore défini.
- Ancien : « Trois faits, mesurés dans des mondes inventés pour l'essai, sur la seule « correction avec délai » du second message : »
- Nouveau : « Trois faits, mesurés dans des mondes inventés pour l'essai, sur une seule des deux corrections que présente le second message : »
- Le nom exact reste aux renvois (« mesurés sur C »).

**10.** M8, l. 40. « Situation » n'est pas défini dans ce message.
- Ancien : « n'est pas proposé dans « Cousins » (1 448 situations). Elle n'apprend rien : ses autres cercles avec lui n'avaient déjà rien à deviner ; »
- Nouveau : « n'est pas proposé dans « Cousins » (1 448 cas dans nos essais). Elle n'y apprend rien de nouveau : ses autres cercles avec lui n'avaient déjà rien à deviner ; »

**11.** M8, l. 39, pour le lecteur neuf. « Nous proposons qu'elle n'ait rien à deviner » est suivi de « 1 968 sur 5 904 n'ont rien à deviner ».
- Ancien : « 1 968 n'ont rien à deviner le jour de l'entrée ; ce n'est pas une fréquence ; »
- Nouveau : « 1 968 n'ont rien à deviner le jour de l'entrée, comme « Cousins » ; ce n'est pas une fréquence ; »
- **À confirmer par Back-end en une ligne** : « Cousins », dont les trois membres sont tous dans « Famille », est-il bien de ces 1 968 ? Sinon, ne rien changer.

**QCM (R)**

**12.** Les trois options de la question 1. Remplacer « pas toujours respecté » par les mots du message.
- Option 1. Ancien : « ne soit pas toujours respecté dans nos essais » Nouveau : « ne soit pas respecté dans une partie de nos essais »
- Option 2. Ancien : « n'est pas toujours respecté dans nos essais non plus » Nouveau : « n'est pas respecté non plus dans une partie de nos essais »
- Option 3. Ancien : « n'est pas toujours respecté non plus » Nouveau : « n'est pas respecté non plus dans une partie de nos essais »

**13.** Question 2, option « Rien ce jour-là ».
- Ancien : « sans rien lui apprendre de nouveau. »
- Nouveau : « sans rien lui apprendre de nouveau dans nos essais. »

**Niveau B** : le retour à UX décrit en partie 3. Ensuite, une passe du lecteur à l'aveugle sur la partie 1 seule, et un coup d'œil de Cohérence.

## CE QUI EST CORRECT (ne pas retoucher)

- Le chapeau « En bref », le problème, l'exemple, le premier cas.
- Les noms des trois voies ; « dans un tirage au moins » et « dans tous les tirages » à la place de « à coup sûr ».
- « Chaque ligne compte un défaut. Un nombre plus bas… », et la phrase sur la mesure du code d'avant.
- La recommandation : « pas une décision », les deux critères, « sans être à zéro », la condition de l'écran vide, les quatre phrases de fin.
- La partie 2, hors corrections 7 et 8, et les renvois : R17 avec R18, la phrase de Back-end mot pour mot, les journées une option à la fois.
- Le message du point 8, hors corrections 9 à 11.
- Le QCM : questions, ordre, en-têtes, libellés, décisions touchées.

## Décisions antérieures touchées

Aucune. Le niveau B s'écarte un peu plus du tableau de forme du classement (document d'équipe) et de mon propre plan, pour tenir D-082 ; il demande l'accord de Game design et de Cohérence.

## Limites et doutes

- Passe courte : je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md`. J'ai lu D-187 point 9 par extraits. Les lignes rouges (§9) ne sont pas contrôlées une par une.
- Les comptes de mots sont estimés à la main, à 10 % près.
- En partie 2, j'ai recoupé les nombres du point 1 et du point 2, et ceux du « reste de la perte » aux renvois. Le second tableau et les refus reposent sur ma passe précédente.
- Un point que je n'explique pas, en partie 2 : pour le code d'avant, « perdue dans tous les tirages » vaut 0 sur les 29 038 situations, mais 68 sur les 27 676 où le visage est montré. Les deux nombres sont dans le relevé (chiffres, l. 223 et 224). Un lecteur attentif y verra une contradiction : une ligne de Back-end serait utile, sans bloquer.
- « Rien à deviner » comme texte d'écran n'est pas vérifié.
- Le texte du niveau B n'est relu par personne d'autre que moi.
- À tester avec le lecteur à l'aveugle, sur la partie 1 seule : choisit-il en une lecture ; s'arrête-t-il de lui-même à la ligne d'arrêt ; lit-il « dans une partie de nos essais » comme une fréquence.

**Verdict en une ligne : À reprendre pour la seule partie 1 du message du point 9 (longueur : niveau A par l'orchestrateur, niveau B par UX avec l'accord de Game design et de Cohérence, puis le lecteur à l'aveugle) ; OK avec corrections pour le message du point 8 et le QCM.**
