<!-- UX, les premières secondes après 18h : message et QCM, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : message et QCM, UX

## Le message

**Une seule retouche au message du point 8** (`docs/etape-6/message-depart-en-journee.md`), pour le raccorder au mien. Sa dernière ligne, « Dites-nous quand vous aurez lu : la question suivra. », devient : « Un second message suit, sur les premières secondes après 18h. » Je n'y change rien d'autre. Ce qui reste à y faire est dans les Limites, point 2.

Le texte qui suit part juste après le message du point 8, seul. Les questions viennent quand le porteur a dit qu'il a lu les deux messages.

```markdown
# Les premières secondes après 18h : une seconde question

Ce message suit celui sur les départs en cours de journée.
Il porte sur la même correction, dans les secondes qui suivent 18h.
Il y a trois options, aucune sans défaut. Le choix vous revient.

## Ce qui se passe à 18h

Avec la correction, le jeu fixe dans quel cercle un joueur verra chacun de ses proches, la première fois qu'il ouvre le jeu après 18h.
Mais une réponse écrite juste avant 18h peut n'arriver dans le jeu que quelques secondes après.
À 18h, quand le jeu est le plus chargé, cela peut prendre une vingtaine de secondes.
Si la journée se fixe avant, le jeu place ce proche comme s'il n'avait pas répondu.

Exemple. Marie a deux cercles, « Famille » et « Amis ». Hugo est dans les deux.
Hugo répond à 17h59. Sa réponse n'arrive dans le jeu qu'à 18h00 et 6 secondes.
Marie a le jeu ouvert à 18h, écran allumé.
À 18h00 et 1 seconde, sans qu'elle touche rien, le jeu lui ouvre « Famille » : des réponses à deviner, et des visages parmi lesquels choisir.
Le visage de Hugo est parmi eux.

## Les trois options

**La correction avec délai.** Pendant 21 secondes après 18h, le jeu attend les réponses encore en route avant de placer leurs auteurs.
« Famille » reste telle que Marie l'a vue : le visage de Hugo y reste, sans sa réponse.
Marie ne devinera pas cette réponse jusqu'au 18h suivant. Elle compte pour tout le reste, comme toute réponse écrite avant 18h.
Si « Famille » n'avait pas montré Hugo, sa réponse irait dans « Amis », et Marie la devinerait là.
Si aucun cercle ne s'ouvre pendant ces 21 secondes, nos essais ne perdent aucune réponse en route.
Il n'y a ni écran ni mot nouveau. Mais l'ordre où les réponses arrivent peut se voir.

**La correction sans délai.** Le jeu fixe tout dès 18h00 et 1 seconde.
Hugo est placé comme s'il n'avait pas répondu.
Sa réponse peut manquer jusqu'au 18h suivant, même si Marie n'a encore rien ouvert.

**Le code d'avant, celui du jeu en ligne.** Aucune correction : le jeu refait sa répartition à chaque nouvel affichage.
La réponse de Hugo peut encore apparaître dans « Amis ».
Mais son visage peut alors quitter « Famille », que Marie a déjà sous les yeux.

## Les chiffres

Nous avons joué la journée de Marie sur des situations inventées pour l'essai, pas sur de vrais joueurs.
Une situation, c'est un proche (ou un cercle, quand c'est dit) dans un monde inventé.
Un nombre dit où un cas peut arriver, jamais à quelle fréquence.
Le jeu tire au sort quelles réponses vont dans quel cercle. Une situation compte une fois, que le cas arrive pour un tirage ou pour tous.
Sur toutes les lignes, plus le nombre est bas, mieux c'est.

**Une réponse comme celle de Hugo n'est montrée dans aucun cercle, jusqu'au 18h suivant.**
Chaque situation : un proche dans au moins deux cercles du joueur, dont la réponse arrive pendant les 21 secondes, et qui serait à deviner si elle était arrivée à 18h.

| Ce qui se passe à 18h | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Un cercle s'ouvre seul à 18h00 et 1 seconde (sur 29 038) : la réponse peut être perdue | 27 676 | 28 636 | 24 930 |
| Même cas : elle l'est à coup sûr | 19 624 | 23 704 | 0 |
| À 18h00 et 1 seconde, aucun cercle n'a encore de réponses à deviner (sur 31 712) | 0 | 31 712 * | 0 |
| L'ouverture de 18h00 et 1 seconde se perd en route ; le cercle ne s'ouvre qu'après les 21 secondes (sur 29 038) | 0 | 7 728, dont 960 à coup sûr | 0 |

« Peut être perdue » : pour un tirage au moins. « À coup sûr » : pour tous les tirages.
\* Toutes à coup sûr. Ce cas est choisi exprès pour l'essai, et ce résultat était prévu d'avance.

**Une réponse qui arrive après les 21 secondes.** Sur les mêmes 30 375 situations dans les trois options, tous moments d'ouverture confondus, elle peut être perdue (un tirage au moins) dans 30 266 situations avec délai, 30 375 sans délai et 24 264 avec le code d'avant.
Elle l'est à coup sûr (tous les tirages) dans 14 149 situations sans délai, et dans aucune avec délai ni avec le code d'avant.
Ce « aucune » vaut tous moments confondus. Quand un cercle s'ouvre seul à 18h00 et 1 seconde, la correction avec délai la perd à coup sûr dans 9 812 situations sur 14 519 ; le code d'avant, dans aucune.

**Ce que Marie peut apprendre, et ce qui manque à sa journée.**
Vous avez décidé que le jeu ne montre jamais qui n'a pas répondu, ni qui a décroché.
Notre point de comparaison est « le calcul unique » : la répartition que le jeu ferait d'un seul coup, s'il avait déjà toutes les réponses écrites avant 18h.

| | Avec délai | Sans délai | Code d'avant |
|---|---|---|---|
| Ce que Marie voit lui apprend qu'un proche n'a pas répondu ; le calcul unique ne le lui apprendrait pas | 1 815 | 8 357 | 10 713 |
| … dont : ce qu'elle voit en dernier est un écran que le calcul unique ne donne jamais | 1 427 | 8 294 | 7 457 |
| … dont : c'est l'ordre d'arrivée des réponses qui la renseigne | 621 | 63 | 4 723 |
| La même chose, comparée monde par monde : le calcul unique, dans le même monde, laissait ce proche couvert | 11 012 | 11 289 | 13 168 |
| Un cercle n'a rien à deviner, alors que le calcul unique lui donnait des réponses (en cercles) | 49 783 | 61 449 | 19 259 |
| Un proche n'est proposé dans aucun cercle, alors qu'un de ses cercles a des réponses | 3 673 | 40 236 | 6 917 |
| Un visage quitte ou rejoint un cercle déjà ouvert | 0 | 0 | au moins 96 058 |

Les deux lignes « dont » ne s'additionnent pas.
Nous ne savons pas si ce sont les mêmes situations d'une option à l'autre.
Pour le code d'avant, le calcul unique fixe la journée, ce que ce code ne fait pas.

## Ce que chaque option ne tient pas

Aucune des trois ne respecte vos deux décisions dans tous nos essais : voyez la première ligne du second tableau.

**Avec délai.** Avant de mesurer, nous nous étions fixé une règle.
Elle exigeait zéro sur cette ligne, et sur les lignes « un cercle n'a rien à deviner » et « un proche n'est proposé dans aucun cercle ». Sinon, la décision vous revenait.
La correction avec délai n'est à zéro sur aucune des trois. La choisir, c'est lever cet arrêt.
Elle demande aussi une donnée de plus : pour chaque joueur, la date des jours où sa journée est fixée.
Une phrase de plus l'annonce dans « Emporter mes données ». Notre agent juridique la juge acceptable, sous conditions.

**Sans délai.** Nous avions écarté cette voie, avec cette raison : « une perte silencieuse, qui grossit avec le jeu ».

**Le code d'avant.** Il garde le défaut des départs : une réponse peut réapparaître chez quelqu'un qui l'a déjà vue, et lui dire qui l'a écrite avant 18h.
Cela va contre deux de vos règles : rien ne se révèle avant 18h, et on ne voit la réponse d'un proche qu'une fois par jour.
Le retrait d'un membre par le créateur du cercle, que vous avez retenu pour après la sortie, attend aussi cette correction.

Nous avons cherché à ramener la correction avec délai à zéro sans règle nouvelle. Nous n'avons pas trouvé. C'est un raisonnement, pas une mesure.

Une quatrième voie reste écartée : un écran d'attente pendant les 21 secondes.
Il laisserait jusqu'à 21 secondes d'écran vide à qui n'a pas de révélation à voir.
Il demanderait sans doute un mot nouveau et un passage chez Apple.
Il ne couvrirait pas les applications déjà installées.

## Deux faits de plus

Avec la correction avec délai, le jeu peut encore refuser d'ouvrir un cercle dans ces secondes, puis le présenter de nouveau.
Sur une application pas mise à jour, cela peut donner l'écran vide dont nous vous avons parlé le 28 décembre : ni deviner, ni répondre.
Le code d'avant peut aussi le donner ; la correction sans délai, non.
Avec l'application corrigée, nos essais n'en montrent aucun.

Tant que vous n'avez pas répondu, aucune correction ne part : le défaut des départs reste dans le jeu en ligne. Cet essai ne le mesure pas.

## Notre recommandation : la correction avec délai

C'est le jugement de notre agent chargé des règles du jeu, pas une décision. Le choix vous revient.
Il retient deux critères, et dit que ce choix est le sien :
- aucun visage ne quitte ni ne rejoint un cercle déjà ouvert, et le nombre de réponses n'y bouge pas ;
- aucune réponse en route n'est perdue quand aucun cercle ne s'ouvre pendant les 21 secondes.
C'est la seule des trois qui tient les deux.
Sur la première ligne du second tableau, elle est la plus basse des trois, sans être à zéro.
Son point faible, selon lui : comptées monde par monde, les trois sont proches (11 012, 11 289 et 13 168).
Ce qu'elle évite, ce sont des écrans que le calcul unique ne donne jamais (1 427, contre 8 294 et 7 457).

Ce qu'elle coûte, il le dit aussi :
- elle perd la réponse quand le cercle ouvert à 18h00 et 1 seconde montre déjà le visage de son auteur (à coup sûr dans 19 624 situations, contre 0 pour le code d'avant) ;
- elle laisse plus de cercles sans rien à deviner que le code d'avant (49 783 contre 19 259) ;
- une réponse arrivée après les 21 secondes peut y être perdue dans plus de situations qu'avec le code d'avant (30 266 contre 24 264) ;
- sur l'ordre d'arrivée des réponses, la correction sans délai a moins de situations (63 contre 621) ;
- c'est la plus complexe des trois : quatre mécanismes ajoutés l'un sur l'autre, et des ouvertures encore refusées.

Sa condition : que la correction de l'écran vide parte avant elle ou avec elle.
Vous l'avez ajoutée le 28 décembre : elle est déjà dans le jeu en ligne et dans la nouvelle application.

Votre réponse ne met rien en ligne. Rien ne part pendant la relecture d'Apple, et la mise en ligne attendra votre « allez-y ».

Dites-nous quand vous aurez lu les deux messages : les deux questions suivront ensemble.

---

*Renvois.*
- *Sources : D-187 point 9 (la règle, l'arrêt par l'article 13 du critère, « Le passage entier, classé », « La recommandation de Game design », « Les limites du passage ») et point 8 (même QCM, après l'envoi à Apple). Classement : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`. Chiffres : `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`, sauf mention contraire. Croisement et G3 prolongée : `docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md`.*
- *Noms : « la correction avec délai » = C ; « la correction sans délai » = D-187 sans délai ; « le code d'avant » = le code serveur d'avant D-187, celui du jeu en ligne, joué dans le modèle. « Situation » = paire (monde, proche) ; « en cercles » = paire (monde, manche). « Le calcul unique » : la règle 3 appliquée en un seul calcul, avec toutes les réponses fermées avant 18h ; on écrit « le calcul unique », jamais « la règle » (article 9). Une paire compte dès qu'un tirage la donne.*
- *Les décisions : « ne jamais montrer qui n'a pas répondu » = D-065 point 1 (ratifiée par D-069) ; « ni qui a décroché » = D-011. La règle d'arrêt : article 13 du texte unique (zéro au chiffre 1 et aux deux comptes de l'article 9). Le défaut des départs : D-187 point 1, contre la règle 3 (R8 ; `projet.md` §3) et D-010 point 1. Le retrait d'un membre : D-174. La correction de l'écran vide : D-188, point 11 (« L'ajouter ce matin »). La voie écartée et l'écran d'attente (construction A) : D-187 point 9, « Écartées ». D-102 point 1 ne joue pas. Une option recommandée ne vaut pas accord (D-110 point 3). V2 n'est pas parmi les options (retirée par Game design).*
- *Premier tableau, noms exacts : « Une manche ouverte à 18h00:01 » (R16) ; « Rien à ouvrir à 18h00:01 » (R17), toujours avec « Première ouverture reçue après le délai » (R18). 31 712 paires sur 31 712 : un sous-cas choisi par construction, prévu d'avance par Back-end.*
- *La réponse tardive, phrase de Back-end mot pour mot : « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. » « Les mêmes » tient à G3, vérifiée version par version, et à une lecture du code : le total est l'union des trois versions. Les paires perdues ne sont pas comparées. R16 · R21, à coup sûr : 9 812 sur 14 519 pour C, 0 pour le code d'avant.*
- *Le reste de la perte : R19 sur 60 750, peut être perdue 36 941 · 60 750 (14 149 à coup sûr) · 37 782. Visage montré (R16), sur 27 676 : à coup sûr 27 676 pour C et pour D-187 sans délai ; pour le code d'avant, 24 930 peut être perdue, 68 à coup sûr. Proches d'un seul cercle (R22) : C tient « rien ne change par rapport au code d'avant » en nombre de paires (R16 : 13 394 et 4 458 dans les trois ; R19 : 20 805), sauf R20 avec l'interface d'avant (17 paires pour C, 13 pour le code d'avant). D-187 sans délai ne la tient pas : 1 188 paires sur 20 726 (R18).*
- *Second tableau : chiffre 1 (R1), dont hors de la référence (R1), et la colonne « par le moment » (R7) ; chiffre 4 (R4, monde par monde, non bloquant) ; premier compte (R5) ; second compte (R6), qui vaut 3 253 pour C et 6 635 pour le code d'avant avec l'interface corrigée. R23 : un plancher pour le code d'avant. Il n'est rendu qu'en partie : on écrit « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas », pas « rien ne bouge ». Pour le code d'avant, 7 457 (R1) et 7 449 (R3) sont deux relevés distincts. Pour mémoire : chiffre 2, 9 464 · 8 399 · 15 971 (sa référence est D-187 sans délai elle-même : pour cette option, il la compare à elle-même) ; chiffre 3, 1 427 · 8 294 · 7 449.*
- *Les 44 familles (un cercle de quatre proches), à part, un fait de cause, jamais un argument : chiffre 1, 0 · 1 314 · 6 828 ; premier compte, 22 446 · 28 260 · 7 232 ; second compte, 912 · 20 736 · 3 888.*
- *Refus et écrans vides, en journées. Ils ne se comparent pas d'une option à l'autre et ne sont pas une fréquence. Refus par version : 7 387 287 · 4 992 562 · 1 538 267, sur 39 427 328 · 31 762 978 · 9 428 747 journées par version. Écrans vides : 0 · 0 · 0 avec l'interface corrigée ; 3 538 · 0 · 2 690 avec l'interface d'avant.*
- *Le reste ouvert de la correction avec délai. L'enregistrement plus long que le délai (la classe « première demande après 18h00:21 ») : 556 paires au chiffre 1 (sa part « vue finale ») ; 11 973 et 2 246 aux deux comptes (toute la classe). Relevé : les 556 sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive fasse la classe est une déduction. Le lien des deux comptes avec la tardive est une hypothèse. Non mesurés : le penchant sur l'auteur d'une carte arrivée tard, le double refus de la base, le dernier refus du jour.*
- *Le coût : les places (une ligne par proche et par jour) existent aussi sans délai. La marque (une date par jour) n'existe que dans C. Le code d'avant n'a ni l'une ni l'autre. Les quatre mécanismes : le délai, la piste, la piste à chaque calcul, la marque.*
- *Aucune fermeture sans règle nouvelle : D-187 point 9, suite 5, raisonnement sur les classes de R13 et non une mesure. La cinquième voie modifierait D-187 points 5 et 2.*
```

## Le QCM

Il se pose après le « J'ai lu » des deux messages, dans cet ordre : la question du point 9 d'abord, puis celle du point 8. La seconde n'a de sens que si l'une des deux corrections part (classement, ligne 13).

**Question 1 (point 9)**
- En-tête : **Après 18h**
- Question : « Une réponse écrite juste avant 18h peut n'arriver dans le jeu que quelques secondes après. Après la relecture d'Apple, laquelle de ces trois versions du jeu mettons-nous en ligne ? »
- **Correction avec délai (Recommandé)** : « Le jeu attend 21 secondes les réponses en route. Selon notre agent des règles du jeu, c'est la seule des trois où aucun visage ne quitte ni ne rejoint un cercle ouvert, et où aucune réponse en route ne se perd si rien ne s'ouvre pendant ces 21 secondes. En la choisissant, vous acceptez que vos deux décisions, ne jamais montrer qui n'a pas répondu ni qui a décroché, ne soient pas respectées dans tous nos essais. Vous levez aussi l'arrêt que nous nous étions fixé. Le jeu note une date de plus par joueur et par jour. »
- **Correction sans délai** : « Le jeu fixe la journée dès la première seconde après 18h, sans date de plus. C'est la voie que nous avions écartée : « une perte silencieuse, qui grossit avec le jeu ». Une réponse arrivée après 18h peut manquer même si rien n'est ouvert. Ne jamais montrer qui n'a pas répondu ni qui a décroché n'est pas respecté dans tous nos essais non plus. »
- **Le code d'avant** : « Aucune correction : le jeu en ligne reste tel quel. Le défaut des départs reste (une réponse peut révéler son auteur avant 18h), un visage peut quitter un cercle ouvert, et le retrait d'un membre attend. Ne jamais montrer qui n'a pas répondu ni qui a décroché n'est pas respecté dans tous nos essais non plus. »

**Question 2 (point 8)**, reprise de `docs/etape-6/message-depart-en-journee.md`, lignes 50 à 53. Seul ajout : le début de la question, « Si une correction des départs part (avec ou sans délai) : ».
- En-tête : **Entrée**
- Question : « Si une correction des départs part (avec ou sans délai) : Marie entre dans « Cousins », dont tous les membres sont déjà avec elle dans « Famille », après avoir ouvert le jeu ce jour-là. Que devine-t-elle dans « Cousins » ce jour-là ? »
- **Rien ce jour-là (Recommandé)** : « aucune réponse n'est vue deux fois, et elle joue dans « Cousins » dès le 18h suivant. »
- **Ce qu'elle n'a pas vu** : « elle joue dans « Cousins » dès le premier jour, avec les réponses pas encore vues, s'il en reste ; le jeu doit alors noter ce que chacun a déjà vu, une donnée de plus, que notre agent juridique n'a pas encore examinée. »

## Les chiffres et leurs sources

Les lignes « classement » renvoient à `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md` ; les lignes « chiffres », à `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md` ; les lignes « décisions », à `docs/decisions.md`.

**Au corps du message**
- « une vingtaine de secondes » : décisions, l. 4493.
- « 21 secondes » : décisions, l. 4502 (le délai construit).
- « 18h00 et 1 seconde », l'ouverture qui part seule écran allumé : décisions, l. 4500 ; classement, l. 93.
- « 18h00 et 6 secondes » : une heure d'arrivée d'une réponse en route dans le modèle (classement, l. 53). Elle sert d'illustration, ce n'est pas une mesure. « 17h59 » est aussi une illustration.
- Premier tableau, ligne 1 (R16) : 29 038 ; 27 676 · 28 636 · 24 930 (chiffres, l. 187, 205, 223 ; classement, l. 154 et 159).
- Ligne 2 (R16, à coup sûr) : 19 624 · 23 704 · 0 (mêmes lignes).
- Ligne 3 (R17) : 31 712 ; 0 · 31 712 · 0 (chiffres, l. 191, 209, 227 ; classement, l. 93 et 154).
- Ligne 4 (R18) : 29 038 ; 0 · 7 728, dont 960 · 0 (chiffres, l. 194, 212, 230 ; classement, l. 154).
- La réponse tardive : 30 375 ; 30 266 · 30 375 · 24 264 ; à coup sûr 14 149 pour la correction sans délai, 0 pour les deux autres (chiffres, l. 198, 216, 234 ; phrase de Back-end : croisement, l. 71 ; classement, l. 154).
- R16 · R21 : 9 812 sur 14 519 pour C, 0 pour le code d'avant (chiffres, l. 189 et 225 ; classement, l. 9, 124 et 130 ; décisions, l. 4581 et 4583).
- Second tableau :
  - 1 815 · 8 357 · 10 713 (chiffres, l. 48 ; classement, l. 83) ;
  - 1 427 · 8 294 · 7 457 (chiffres, l. 49 ; classement, l. 84) ;
  - 621 · 63 · 4 723 (chiffres, l. 64 ; classement, l. 85) ;
  - 11 012 · 11 289 · 13 168 (chiffres, l. 52 ; classement, l. 86 et 160) ;
  - 49 783 · 61 449 · 19 259 (chiffres, l. 53 ; classement, l. 87 et 161) ;
  - 3 673 · 40 236 · 6 917 (chiffres, l. 54 ; classement, l. 88 et 161) ;
  - 0 · 0 · au moins 96 058 (chiffres, l. 252 ; classement, l. 76, 158 et 181).
- La recommandation reprend ces nombres, avec 19 624 contre 0 (classement, l. 9 et 123), 49 783 contre 19 259, 30 266 contre 24 264, 63 contre 621, et 1 427 contre 8 294 et 7 457 (classement, l. 122 à 133).
- « quatre mécanismes » : décisions, l. 4535 ; classement, l. 133.
- Les écrans vides, le fait seulement : chiffres, l. 25 à 27 ; classement, l. 163.
- « le 28 décembre » (la correction de l'écran vide ajoutée) : décisions, l. 4625.

**Aux renvois**
- La phrase tardive mot pour mot : croisement, l. 71.
- R19 sur 60 750 : chiffres, l. 197, 215, 233.
- Le visage montré : chiffres, l. 188, 206, 224.
- R22 et R20 : chiffres, l. 238 à 241 et 249 ; classement, l. 155 et 216.
- Le second compte avec l'interface corrigée (3 253 et 6 635) : chiffres, l. 121 ; classement, l. 148.
- Les chiffres 2 et 3 : chiffres, l. 50 et 51 ; classement, l. 171.
- Les 44 familles : classement, l. 31, 49, 68, 70, 74 et 75.
- Les refus, les journées et les écrans vides : chiffres, l. 25 à 27 ; classement, l. 163.
- Le reste ouvert (556, 120, 11 973, 2 246) : classement, l. 52 et 165 ; chiffres, l. 144 à 146.
- 7 457 et 7 449 : classement, l. 90.

Aucun chiffre n'est recalculé. Aucun pourcentage n'apparaît.

## Limites

**1. Où je m'écarte du classement, et pourquoi**
- **La phrase de Back-end sur la réponse tardive** n'est pas mot pour mot au corps. Ses codes (R19, R21, C, D-187) n'ont pas leur place devant le porteur, « paires » devient « situations », et la phrase est coupée en deux. Les nombres et les mots « sur les mêmes 30 375 », « un tirage au moins », « tous les tirages » et « dans aucune » sont inchangés. La phrase exacte est aux renvois.
- **R16 · R21 (9 812 sur 14 519)** monte au corps, juste après « dans aucune ». Le classement le range parmi « les autres lignes de R21 », aux renvois. Mais Cohérence et le Vérificateur ont fait limiter ce « aucune » au compte « tous moments d'ouverture confondus » ; sans cette phrase, le corps induirait en erreur.
- **Le coût de la correction avec délai** est aussi au corps, et pas seulement dans le QCM et les renvois (ligne 3). Sans cela, la question apporterait un fait nouveau au moment du choix. Le Vérificateur demande aussi que ce coût figure à côté de l'option sans délai.
- **R23 est au corps**, dans le second tableau. C'est le premier critère de Game design, cité dans la recommandation.
- **Le début ajouté à la question 2** applique la déduction de Game design (classement, ligne 13). Elle reste à confirmer par le Vérificateur.
- **Le reste suit le tableau** : R17 et R18 côte à côte, sous des noms simples au corps et sous leurs noms exacts aux renvois ; le chiffre 4 sur la ligne voisine du chiffre 1 ; les 44 familles, les couples et les journées hors du corps.

**2. Le message du point 8 ne me paraît pas prêt, contrairement à ce que dit le brief**
- Son en-tête dit « Ne part pas en l'état ». Il y manque trois faits demandés par le Vérificateur :
  - 1 968 nouveaux cercles sautés sur 5 904, et non « un tiers » ;
  - un proche dont on sait déjà qu'il n'a pas répondu n'est pas proposé dans le nouveau cercle ;
  - le heurt avec la décision « ne jamais montrer qui n'a pas répondu ».
- Après l'ajout, ce message repasse par UX, Cohérence et le Vérificateur. Son option « Rien ce jour-là » ne dit pas non plus la décision qu'elle touche.
- Sa phrase « Il faut au moins cinq jours de travail » est dépassée : la correction est construite depuis le 28 décembre. Je propose « La correction est construite et testée ; elle attend vos réponses. »
- Je n'ai fait aucun de ces changements. Ils sortent de mon brief et doivent passer par le circuit.

**3. Ce que l'orchestrateur doit vérifier avant l'envoi**
- « Elle est déjà dans le jeu en ligne et dans la nouvelle application » : je l'ai lu dans la réponse du porteur au QCM « Correction » et dans la mise en ligne de 11h07 (décisions, l. 4625). Il faut confirmer, le jour de l'envoi, que l'application 28 est bien partie chez Apple.
- Les anciens pourcentages (point 6 du tableau) : si le porteur en a lu un, il faut ajouter une phrase datée, par exemple « Le [date], nous vous avions donné un autre chiffre ; celui-ci le remplace, mesuré autrement. » Je ne sais pas s'il en a lu un.
- Le Vérificateur appelait la correction sans délai « l'option simple ». S'il garde ce mot, le désaccord doit être nommé. Je n'emploie pas ce mot.

**4. Décisions touchées**
- Mon texte ne modifie aucune décision.
- Les options en touchent plusieurs :
  - **avec délai** : D-065 point 1 et D-011 ne sont pas respectées dans tous les essais ; l'arrêt de l'article 13 est levé ; elle suppose la condition de D-188, qui est remplie ;
  - **sans délai** : D-065 point 1 et D-011 ; elle reprend une voie écartée au point 9 ; la phrase sur les proches d'un seul cercle ne tient pas pour elle ;
  - **le code d'avant** : D-065 point 1 et D-011 ; D-010 point 1 et la règle 3, par le défaut des départs ; D-174 attend ; la correction des points 1 à 5 de D-187 est abandonnée.

**5. Clarté, franchement**
- Le message est long : deux tableaux et environ 35 nombres. La section des chiffres ne tient pas sur un écran de téléphone.
- Je n'ai pas pu faire plus court sans renvoyer aux renvois des nombres que le classement met au corps. Je ne recommande pas de couper les lignes « dont », ni la phrase sur 9 812 : ce sont elles qui rendent la comparaison honnête.
- À tester avant l'envoi, par une lecture à l'aveugle :
  - « situation » se lit-il comme une fréquence ?
  - « le calcul unique » se comprend-il en une lecture ?
  - la différence entre la première et la quatrième ligne du second tableau se comprend-elle ?

**6. Ce que j'ai lu**
- Ma définition.
- D-187 en entier (l. 4433 à 4601), D-188 (l. 4603 à 4627), D-082, D-010, D-011, D-065 et D-174.
- Le classement corrigé en entier, le message du point 8 et `message-defaut-ecran-vide.md`.
- Des extraits ciblés :
  - les chiffres du passage (l. 1 à 60, 135 à 158 et 170 à 256) ;
  - la ligne 71 du croisement ;
  - la définition de la perte (l. 84 à 111 et la liste des relevés) ;
  - les articles 4 à 9 du texte unique ;
  - la partie 5 de Cohérence sur le premier chiffre.

**7. Ce que je n'ai pas fait**
- Je n'ai pas lu en entier `decisions.md`, `projet.md` ni `vision.md` : 15 minutes ne suffisaient pas. C'est un écart à mon socle commun.
- Je n'ai pas lu les rapports `d187-point-9-coherence*` ni mes anciens rapports UX.
- Je n'ai écrit aucun fichier et lancé aucune commande. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, ni aucun rapport `tension-t-*`, ni rien dont le nom contient `a-ne-pas-ouvrir`.
