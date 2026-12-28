<!-- Game design, le passage entier classé, version corrigée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le passage entier, classé, version corrigée : Game design

*Quatre retouches de mots de l'orchestrateur, d'après la relecture du Vérificateur sur cette version (`depart-en-journee-passage-entier-classe-corrige-verificateur.md`, OK avec corrections) : « peut la perdre » ; « parmi les lignes comparées ici » ; « plus de paires au premier compte » ; la note sur 4 723. Rien d'autre n'est changé.*

*Mise à jour de Game design après la relance (le croisement exact et G3 prolongée, `depart-en-journee-croisement-et-g3-prolongee-backend.md`). Changent : les sources, le fait 1, quatre phrases de la recommandation, une règle de forme, les lignes 1, 2 et 12 des chiffres dus, les limites de Back-end, une ligne des décisions touchées, et la trace. Aucun chiffre n'est recalculé.*

*Relu ensuite par Cohérence (`depart-en-journee-classement-mis-a-jour-coherence.md`, compatible avec réserves) et par le Vérificateur (`depart-en-journee-classement-mis-a-jour-verificateur.md`, OK avec corrections). L'orchestrateur a appliqué leurs corrections : « aucune à coup sûr » borné à la ligne « tous les horaires », avec le cas d'une manche ouverte à 18h00:01 (9 812 sur 14 519 pour C, aucune pour le code d'avant) ; les deux comptes de la ligne 12 restent une hypothèse ; ce que les sommes ne disent pas, au fait 1 ; la réserve du total toutes versions ; R20 pour R22 ; deux traces. Consulté ensuite, Game design dit ce cas d'une manche ouverte à 18h00:01 « pas pesé » dans sa recommandation, et la maintient : il va dans le même sens que la perte de R16 (19 624 contre 0), déjà pesée, et ne touche aucun de ses deux critères (R23 à 0 ; « Rien à ouvrir à 18h00:01 » (R17) avec « Première ouverture reçue après le délai » (R18) à 0).*

## En une ligne

Sur la somme entière, il n'existe aucune classe « autre ». Pour aucune classe, l'équipe n'a trouvé de fermeture sans l'une des quatre choses écartées ou réservées au porteur, ou sans la cinquième voie. C'est un raisonnement sur les classes de R13, pas une mesure. Ma recommandation tient donc : la question va au porteur. Les chiffres y ajoutent un fait que la question doit dire : aucune des trois constructions n'est à zéro, pas même le code d'avant, celui du jeu en ligne.

## Le classement

**Règles de lecture.**
- **Le code d'avant**, ici et partout : le code serveur d'avant D-187, celui du jeu en ligne, joué dans le modèle. Je n'emploie pas d'autre nom.
- Tous les nombres sont des paires. Pour le chiffre 1 et le second compte, une paire est (monde, proche). Pour le premier compte, c'est (monde, manche).
- Une paire peut tomber dans plusieurs classes, et dans deux colonnes d'une même ligne. Ni les classes ni les colonnes ne s'additionnent.
- Je ne donne ni les groupes ni les couples : ils ne se comparent pas d'une construction à l'autre. Ils sont dans le rapport de Back-end.
- Sources : R13 (ce qui a écrit les premières places, croisé avec « par le moment » et « hors de la référence »), puis R7, R8, R10 et R12, les deux lignes rendues par Back-end (`depart-en-journee-deux-lignes-backend.md`), puis le croisement exact et G3 prolongée (`depart-en-journee-croisement-et-g3-prolongee-backend.md`).
- Les comptes des cinq familles recalculées sont remplacés par ceux de la somme entière. Je ne les cite plus.

**Deux causes, d'après le premier classement de Back-end** (six réponses, partie 6) :
- **Cause « moment ».** Une carte arrive après un écran qui ne la montrait pas. Seules deux choses la ferment : la chose 2 (traiter une réponse selon l'heure où elle est enregistrée) ou la chose 4 (l'écran d'attente).
- **Cause « vue finale ».** Des places sont fixées avant qu'une réponse soit enregistrée, et la vue finale s'écarte du calcul unique.
  - Si une manche ouverte a fixé ces places, il faut la chose 1 (changer une manche ouverte) ou la chose 3 (une règle nouvelle qui choisit quelle manche vider). Pour le serveur, la classe H6 en fait partie (fait 4).
  - Si aucune manche ne les montrait encore, il faut la cinquième voie : laisser bouger une place pas encore montrée. Elle modifie D-187 point 5, et aussi la lettre du point 2 (« aucun proche ne passe d'un de mes cercles à un autre ») ; Cohérence le confirme.

**C, chiffre 1 : 1 815 paires, dont 1 427 hors de la référence et 621 par le moment.** Les 44 familles y valent 0 : tout le tableau tient dans les 106 autres.

| Ce qui a fixé les premières places | Toute la classe | Par le moment, vue finale connue de la référence | Par le moment et hors de la référence | Hors de la référence seulement | Ce qui le fermerait |
|---|---|---|---|---|---|
| Une ouverture pendant le délai | 1 121 | 346 | 127 | 878 | moment : chose 2 ou 4 ; vue finale : chose 1 ou 3 ; les 127 demandent les deux |
| Un envoi de H6 reçu par le serveur (H6 et H6 bis) | 503 | 53 | 0 | 462 | moment : chose 2 ou 4 ; vue finale : chose 1, car le serveur ne distingue pas ce monde de H1 ; une variante de la cinquième voie demanderait un mécanisme nouveau (fait 4) |
| La première demande après 18h00:21 | 845 | 289 | 0 | 556 | moment : chose 2 ou 4 ; vue finale : cinquième voie si rien n'était montré, sinon chose 1 ou 3 |
| Autre | 0 | 0 | 0 | 0 | rien à classer |

**C, les deux comptes de l'article 9 : premier compte 49 783 paires, second compte 3 673 (3 253 avec l'interface corrigée).**

| Ce qui a fixé les premières places | Premier compte | Second compte | Ce qui le fermerait |
|---|---|---|---|
| Une ouverture pendant le délai | 43 428 | 1 579 | chose 1 ou 3 |
| Un envoi de H6 reçu (H6 et H6 bis) | 27 559 | 399 | chose 1 pour le serveur ; une variante de la cinquième voie demanderait un mécanisme nouveau (fait 4) |
| La première demande après 18h00:21 | 11 973 | 2 246 | cinquième voie si rien n'était montré ; sinon chose 1 ou 3 |
| Autre | 0 | 0 | rien à classer |

Les deux comptes ne sont pas découpés en 44 et 106 dans R13. D'après R8 : 22 446 et 912 paires dans les 44 familles, 27 337 et 2 761 dans les 106 autres.

**Quatre faits qui tranchent ma question 6 :**
1. **La classe « première demande après 18h00:21 », pour sa cause « vue finale » (556 paires).** Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé.
   - **La déduction.** Les réponses en vol sont enregistrées à 18h00:06 ou 18h00:16, donc avant la fin du délai (article 1). La réponse arrivée après les places est donc la tardive (18h00:30). C'est « un enregistrement plus long que le délai », déjà inscrit au reste ouvert de C.
   - **Ce que le relevé ajoute.** Pour 436 de ces paires, le monde n'a aucune réponse en vol : dans le modèle, la tardive y est la seule réponse enregistrée après 18h. Pour les 120 autres, la déduction ne repose que sur les heures.
   - **Ce que les sommes ne disent pas.** Elles ne disent pas à qui est la réponse tardive : au proche de la certitude, ou à un autre proche. Elles ne disent pas non plus à quelle seconde ces places ont été écrites. La déduction suppose qu'elles l'ont été avant 18h00:30. À 18h00:30 ou plus tard, la tardive est déjà enregistrée, et ce fait ne s'applique pas tel qu'il est écrit (Back-end).
   - **Pour les 289 paires « par le moment » de cette classe, ce n'est pas établi.** Le relevé confirme cette prudence : 202 sont dans un monde avec une réponse en vol (174 en vol seulement, 28 avec les deux). Marie a pu y voir quelque chose pendant le délai, avec une réponse en vol. Les 87 autres sont dans un monde avec une tardive seulement.
   - **Le croisement ne porte que sur le chiffre 1.** Les deux comptes de cette classe (11 973 et 2 246) ne sont pas croisés avec la sorte de monde.
   - Source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 1.
2. **La cinquième voie fermerait au mieux une partie de la classe « première demande après 18h00:21 ».** La classe H6 ne s'y ajoute qu'avec un mécanisme nouveau (fait 4). Il resterait au moins les 878 paires « ouverture pendant le délai, hors de la référence » et toute la cause « moment » (621 paires). L'équipe n'a trouvé aucune voie sans règle nouvelle qui mène C à zéro. C'est un raisonnement sur les classes de R13, pas une mesure. La suite « on le ferme sans règle nouvelle » de l'article 13 n'a donc pas été trouvée, ni sur la somme entière, ni sur les cinq familles.
3. **Les refus ne portent pas le verdict.** 1 554 paires sur 1 815 ont un couple sans aucun refus vu (R12). Les 261 autres n'apparaissent qu'avec un refus vu, sans qu'un relevé dise si le refus en est la cause. Réparer les refus ne fermerait pas les 1 554. Avec chaque version corrigée de l'interface, le chiffre 1 vaut 1 815 (R10). Le défaut du genre 4 ne porte pas le verdict.
4. **H6, lu et confirmé par Back-end, avec deux corrections.**
   - **Ce qui est confirmé.** La classe « un envoi de H6 reçu » est le monde où l'ouverture de 18h00:01 a atteint le serveur, mais où Marie n'a pas reçu la réponse. Elle ne voit les cartes et les visages de cette manche qu'au renvoi.
   - **Première correction.** La classe contient H6 et H6 bis. Le renvoi arrive à 18h00:17 dans H6, et à 18h00:31 dans H6 bis. 18h00:31 vient après la fin du délai (18h00:21) et après la réponse tardive (18h00:30). Changer cette manche avant le renvoi ne se verrait pas. Les chiffres de la classe (503 · 27 559 · 399) ne sont pas séparés entre H6 et H6 bis.
   - **Seconde correction.** À 18h00:01, le serveur reçoit les mêmes demandes que dans H1, où Marie a vu la manche. Une règle « changer la manche tant que Marie ne l'a pas vue » toucherait donc aussi H1. Pour le serveur, c'est la chose 1. Pour en faire une variante de la cinquième voie, il faudrait un mécanisme nouveau : l'appareil confirmerait au serveur « j'ai affiché la manche ».

**D-187 sans délai.** Une seule source de premières places : la première demande.
- Dans le tableau des horaires, la première demande vient à 18h00:01, sauf dans H4 (18h00:05) et dans H7 bis (18h00:07). C'est ma lecture du tableau, pas un relevé.
- Chiffre 1 : 8 357 paires, dont 63 par le moment (vue finale connue de la référence) et 8 294 hors de la référence seulement. Les 44 familles en donnent 1 314, les 106 autres 7 043.
- Genres : genre 1, 0 ; genre 2 (« toutes ses manches sont sautées »), 8 282 ; genre 3, 75.
- Premier compte : 61 449 (28 260 dans les 44 familles, 33 189 dans les autres). Second compte : 40 236 (20 736 et 19 500).
- Pour mémoire, car elle n'est pas candidate à une fermeture : ces cas viennent de l'absence de délai. Les fermer voudrait dire ajouter un délai (c'est-à-dire C, avec ses propres cas), prendre la cinquième voie, ou la chose 1 ou 4.

**Le code d'avant.** Il n'écrit pas de places, donc la source des places est « sans objet ».
- Chiffre 1 : 10 713 paires, dont 4 621 par le moment (vue connue de la référence), 183 par le moment et hors de la référence, 7 449 hors de la référence seulement. Les 44 familles en donnent 6 828, les 106 autres 3 885.
- Premier compte : 19 259 (7 232 et 12 027). Second compte : 6 917 (3 888 et 3 029), soit 6 635 avec l'interface corrigée.
- R23 : dans 96 058 paires, un visage quitte ou rejoint une manche ouverte. C'est un plancher.
- Une seule chose le fermerait : fixer la journée, c'est-à-dire D-187 (C ou D-187 sans délai), qui a ses propres cas.

**La comparaison, en paires** (la seule unité qui se compare d'une construction à l'autre) :

| | C | D-187 sans délai | Code d'avant |
|---|---|---|---|
| Chiffre 1 | 1 815 | 8 357 | 10 713 |
| dont hors de la référence | 1 427 | 8 294 | 7 457 |
| colonne « par le moment » | 621 | 63 | 4 723 |
| Chiffre 4, monde par monde | 11 012 | 11 289 | 13 168 |
| Premier compte | 49 783 | 61 449 | 19 259 |
| Second compte | 3 673 | 40 236 | 6 917 |

Pour le code d'avant, 7 457 (R1) et 7 449 (R3 et R13) sont deux relevés distincts, pas une erreur. De même, 4 723 (R7) n'est pas la somme de 4 621 et de 183 (R13) : ces colonnes ne s'additionnent pas.

**Ce que le classement montre, en une phrase utile au message.** Une réponse qui s'enregistre après un écran qui ne la montrait pas n'a que trois sorts :
- **elle est perdue.** Avec une manche ouverte à 18h00:01, les trois constructions peuvent la perdre (R16). Sans ouverture pendant le délai, seule D-187 sans délai peut la perdre. Le cas « Rien à ouvrir à 18h00:01 » (R17) donne 31 712 paires sur 31 712 : c'est un sous-cas choisi par construction, prévu d'avance par Back-end. Le cas « Première ouverture reçue après le délai » (R18) donne 7 728 paires sur 29 038. C et le code d'avant y sont à 0 ;
- **son arrivée se voit** : 621 paires « par le moment » pour C, 63 pour D-187 sans délai, 4 723 pour le code d'avant ;
- **rien ne s'affiche avant qu'elle arrive** : c'est l'écran d'attente, écarté.

## La recommandation

**En une ligne.** Elle ne change pas : la question va au porteur. Les chiffres changent son cadre. On ne peut plus opposer C au code d'avant, celui du jeu en ligne, comme si ce code tenait D-065 point 1 à zéro sur cette mesure.

**Pourquoi elle tient.**
- Le classement couvre toutes les paires (aucune classe « autre »). Pour aucune classe, l'équipe n'a trouvé de fermeture sans une des quatre choses ou la cinquième voie (raisonnement, pas mesure). Par le même raisonnement, la cinquième voie ne mène pas à zéro.
- La borne de la quatrième couche pèse toujours : une cinquième couche suivie d'un rejeu, c'est le cycle qu'elle voulait arrêter.
- L'article 13 ne s'applique qu'à C, et son verdict ne bouge pas. Les chiffres des deux autres constructions éclairent les options ; ils ne jugent pas C.

**Ce qui change.**
1. **Je remplace ma phrase retirée « ce n'est pas né avec C » par une phrase mesurée.**
   - Sur ces mondes, les trois constructions donnent des certitudes « il n'a pas répondu » nouvelles par rapport au calcul unique : 1 815, 8 357 et 10 713 paires.
   - On ne sait pas si ce sont les mêmes paires : aucun relevé ne les recoupe.
   - Le code d'avant est mesuré contre une référence qui contient « Ma journée ne se refait pas », une règle que ce code n'applique pas.
   - Ce n'est pas un argument pour C sous l'article 13. Mais le message ne peut plus présenter le code d'avant comme s'il était à zéro. Il dit le fait ; il n'écrit pas « D-065 n'est pas tenu en ligne ».
2. **D-187 sans délai, que le Vérificateur appelait « l'option simple », a plus de paires que C sur le chiffre 1, sur les deux comptes et sur la perte.**
   - La perte : R16 (28 636 et 23 704 contre 27 676 et 19 624) ; R17 avec R18 ; R19 et R21, sur les mêmes 30 375 paires (30 375, dont 14 149 à coup sûr, contre 30 266, dont aucune).
   - Elle ne tient pas la phrase « pour les proches d'un seul cercle, rien ne change » : 1 188 paires sur 20 726 (R22).
   - Parmi les lignes comparées ici, elle a moins de paires que C, ou n'a pas le cas, sur trois points :
     - la colonne « par le moment » : 63 contre 621 ;
     - les écrans vides : elle n'en joue aucun ; C en joue avec l'interface d'avant (3 538 journées, nombre qui ne se compare pas) ;
     - le coût : elle n'a pas de marque.
   - Le chiffre 2 (8 399 contre 9 464) n'est pas un de ces points : sa référence est D-187 sans délai elle-même (article 8). Il va aux renvois avec cette mention.
3. **Le code d'avant a moins de paires que C sur quatre points.**
   - Les manches sautées : 19 259 contre 49 783.
   - La carte perdue à coup sûr quand une manche s'ouvre à 18h00:01 : 0 contre 19 624.
   - La carte qui peut être perdue dans ce même cas : 24 930 contre 27 676.
   - La réponse tardive, sur tous les horaires (R19 et R21) : 24 264 contre 30 266, sur les mêmes 30 375 paires. Sur cette ligne, aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre. Dans le cas « Une manche ouverte à 18h00:01 » (R16) : 0 contre 9 812 à coup sûr, sur 14 519.
   - Les deux ont des écrans vides avec l'interface d'avant (2 690 et 3 538). Ce sont des journées, qui ne se comparent pas.
   - Il a plus de paires que C sur le chiffre 1 (10 713), le chiffre 4 (13 168), la colonne « par le moment » (4 723), le second compte (6 917) et R23 (96 058, un plancher). Il garde aussi le défaut des départs, contre la règle 3 et D-010 point 1.

**Une recommandation nouvelle, à faire passer par le circuit : l'option à mettre en premier dans le QCM.** Je propose « Garder C (Recommandé) », à une condition : la correction de l'interface de D-188 part avant C ou avec lui. Si le porteur ne la retient pas, la mise en ligne de C lui est posée, comme déjà inscrit. « Garder » ne doit pas se lire « garder ce qui est en ligne » : l'option dit que C n'est pas en ligne.
- **Ce que l'option C doit dire, et c'est l'objection la plus forte.** C est l'option que la règle de l'équipe a arrêtée : 1 815 paires au chiffre 1, 49 783 et 3 673 aux deux comptes, là où zéro était exigé (article 13). La choisir, c'est lever cet arrêt. C'est aussi accepter que D-065 point 1 (décision du porteur depuis D-069) et D-011 ne soient pas tenus à zéro par C sur cette mesure (1 815 paires, mondes inventés).
- **À 90 secondes, à 18h.** Je retiens deux critères, et c'est mon choix : aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas (R23 à 0) ; et aucune carte en vol n'est perdue quand rien n'est ouvert (R17 et R18 à 0). Sur ces deux critères, C est la seule des trois options mesurées qui les tient tous les deux. En échange, il a plus de paires que le code d'avant au premier compte (49 783 contre 19 259). Il perd aussi la carte quand la manche ouverte à 18h00:01 montre le visage de son auteur (R16). Et, sur tous les horaires, la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires. Sur cette ligne, aucune ne l'est à coup sûr, ni pour C ni pour le code d'avant. Dans le cas « Une manche ouverte à 18h00:01 » (R16), C la perd à coup sûr dans 9 812 paires sur 14 519, le code d'avant dans aucune.
- **À une semaine.** Une carte perdue ou une manche sautée coûte une devinette, donc peut-être un point. Les règles des titres ne changent pas, et la réponse compte pour le reste (règle 6).
- **À trois mois.** Selon moi, le rendez-vous de 18h ne tient que si le jeu ne montre jamais qui n'a pas répondu (D-065 point 1), ni qui a décroché (D-011). Sur le chiffre qui bloque, C est la plus basse des trois, sans être à zéro. Sur la colonne « par le moment », la plus basse est D-187 sans délai (63 contre 621).
- **L'objection du chiffre 4, à écrire dans le message.** Monde par monde, les trois options sont proches : 11 012, 11 289 et 13 168 paires. C ne fait apprendre qu'à peine moins que le code d'avant, en paires. Il évite surtout des écrans que le calcul unique ne donnerait jamais. S'y ajoutent ses quatre couches et ses refus.
- **Chaque option dit la décision du porteur qu'elle touche** (voir « Décisions touchées »).
- **Le code d'avant n'est pas une option stable.** Le défaut de « Quitter » reste en ligne, contre la règle 3 et D-010 point 1, et D-174 attend.

## Les chiffres dus pour chaque option

Ce tableau sert de référence à UX. Ce n'est pas un texte pour le porteur.

**Règles de forme pour toute la question :**
- On compare en paires seulement. Les couples et les journées ne se comparent jamais d'une option à l'autre. Ils peuvent figurer dans les renvois, pour une option à la fois, avec la mention « pas une fréquence ».
- Jamais de pourcentage. Jamais « souvent », « rarement », « rare », « en général », « parfois ».
- On écrit « dans x paires sur y, la carte peut être perdue (un tirage au moins) » et « dans z paires sur y, elle l'est à coup sûr (tous les tirages) ». UX traduit « paire » en mots simples (« un proche, dans un monde inventé ») sans que cela se lise comme une fréquence.
- R17 n'est jamais cité seul : toujours avec R18, sous leurs deux noms. « 31 712 paires sur 31 712 » reçoit toujours « un sous-cas choisi par construction, prévu d'avance par Back-end ».
- La mention « dénominateurs égaux en nombre » ne s'emploie plus. G3 prolongée montre les dénominateurs de R19, R21, R22 et du visage montré identiques paire par paire dans les trois constructions (5 850 dénominateurs, zéro écart). On peut écrire « sur les mêmes y paires ». Pour un total toutes versions (30 375 en est un), « les mêmes » tient à G3 version par version et à une lecture du code (le total est l'union des trois versions), pas à une comparaison directe. On n'écrit pas que les paires perdues sont les mêmes : les numérateurs ne sont pas comparés.
- Les 44 familles ne vont pas dans le corps du message et ne servent jamais d'argument. Elles vont dans les renvois.
- On donne les totaux toutes versions de l'interface confondues. La valeur avec l'interface corrigée va dans les renvois quand elle diffère : au second compte, 3 253 pour C et 6 635 pour le code d'avant.
- « Rien ne se voit à l'écran » est remplacé par : « aucun écran ni mot nouveau ; mais l'ordre où les cartes arrivent peut se voir » (621, 63 et 4 723 paires par le moment).
- La source de chaque chiffre est `depart-en-journee-passage-entier-chiffres.md`, sauf mention contraire.

| N° | Ligne de Cohérence | Chiffres dus (C · D-187 sans délai · code d'avant) | Où | Forme |
|---|---|---|---|---|
| 1 | La perte remesurée | Une manche ouverte à 18h00:01 (R16), sur 29 038 paires : peut être perdue 27 676 · 28 636 · 24 930 ; à coup sûr 19 624 · 23 704 · 0. Sans ouverture pendant le délai, sous ses deux noms : « Rien à ouvrir à 18h00:01 » (R17, sur 31 712) : 0 · 31 712 (toutes à coup sûr ; un sous-cas choisi par construction, prévu d'avance par Back-end) · 0 ; « Première ouverture reçue après le délai » (R18, sur 29 038) : 0 · 7 728 (960 à coup sûr) · 0. La réponse tardive sur tous les horaires (R19 et R21, sur 30 375) : 30 266 · 30 375 (14 149 à coup sûr) · 24 264. Aussi : R19 sur 60 750 : 36 941 · 60 750 (14 149 à coup sûr) · 37 782 ; le cas où le visage est montré (27 676 à coup sûr pour C et pour D-187 sans délai ; 24 930 et 68 pour le code d'avant) ; les autres lignes de R21 ; les 44 familles | Corps : R16, R17 et R18, puis la ligne R19 et R21. Renvois : tout le reste, sans la mention « dénominateurs égaux en nombre ». La ligne R19 et R21 monte au corps : Back-end a montré ses dénominateurs identiques paire par paire, version par version, la condition posée ; pour le total toutes versions, par lecture du code | La forme x/y et z/y ; pour R19 et R21, la phrase de Back-end, mot pour mot (source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 2) : « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. » ; les couples seulement dans les renvois, pour une option à la fois |
| 2 | D-187 sans délai parmi les options | Les chiffres de la ligne 1 et ceux de la comparaison en paires. Dans les renvois, la phrase des proches d'un seul cercle, fausse pour elle : 1 188 paires sur 20 726 (R22), dans le cas « Première ouverture reçue après le délai » | QCM : son statut d'option écartée et sa raison citée. Corps : le tableau | « Une perte silencieuse… » se cite comme la raison donnée alors, pas comme une description : elle a aussi 63 paires par le moment. « Simple » n'est pas « recommandé ». Si le Vérificateur maintient « l'option simple », le désaccord se nomme |
| 3 | Le coût de C | Pas de chiffre mesuré. Les places (une ligne par proche et par jour) existent aussi dans D-187 sans délai. La marque (une date par jour) n'existe que dans C. Chacune a une phrase dans « Emporter mes données ». Le code d'avant n'a ni places ni marque | La ligne de C dans le QCM ; renvois | Pas « rien ne se voit » ; voir les règles de forme |
| 4 | L'écran d'attente, présenté comme écarté | Aucun : il n'a pas été joué. Ne citer aucun chiffre mesuré. Les 21 secondes sont la longueur prévue, pas une mesure | Corps, une phrase | Écarté, avec ses raisons |
| 5 | « Revenir en arrière » dit lequel | Le code d'avant : les chiffres de la ligne 1 et du tableau, plus R23 (96 058 paires où un visage quitte ou rejoint une manche ouverte ; un plancher). Le défaut des départs : ce passage ne le mesure pas, il faut le dire. D-187 sans délai : ligne 2 | QCM : deux options distinctes | Le défaut des départs en mots simples, sans chiffre |
| 6 | Le chiffre tel qu'il est | Remplacé par la ligne R16 : à coup sûr, 19 624 pour C contre 0 pour le code d'avant ; peut être perdue, 27 676 contre 24 930, sur 29 038. Les quatre anciens chiffres sont retirés, sans comparaison. Si le porteur en a lu un, une phrase datée le dit | Corps | La forme x/y |
| 7 | Le chiffre 4 | 11 012 · 11 289 · 13 168 | Corps, à côté du chiffre 1 et de la perte (article 8 point 4, lu « avec la perte remesurée ») | En mots : « ce qu'on voit rend sûr qu'un proche n'a pas répondu, là où le calcul unique, dans le même monde, le laissait couvert ». Ne jamais montrer le chiffre 1 sans lui |
| 8 | « Le calcul unique », jamais « la règle » | Premier compte : 49 783 · 61 449 · 19 259, en paires (monde, manche), unité à dire. Second compte : 3 673 · 40 236 · 6 917, en paires (monde, proche) | Corps : le tableau | « Une manche que le calcul unique garde » |
| 9 | Mondes inventés, la rareté ne se plaide pas | Aucun chiffre. Ajouter : un cas compte une fois, qu'il arrive dans un tirage ou dans tous | Corps, une phrase | Pas une fréquence |
| 10 | C refuse encore | Refus, par version : 7 387 287 · 4 992 562 · 1 538 267. Ce sont des journées, qui ne se comparent pas (39 427 328 · 31 762 978 · 9 428 747 journées par version). Écrans vides : 0 · 0 · 0 avec l'interface corrigée ; 3 538 · 0 · 2 690 avec l'interface d'avant, en journées | Corps : le fait seulement. C refuse. Avec l'interface d'avant, cela donne Deviner vide et Répondre inaccessible sur une application non mise à jour (D-188). L'écran vide existe aussi dans le code d'avant. Renvois : les nombres | Le fait existe ; les nombres ne se comparent pas |
| 11 | V2 n'est pas parmi les options | Aucun | Aucun | Aucune |
| 12 | Le reste ouvert de C | L'enregistrement plus long que le délai : la classe « première demande après 18h00:21 ». Pour C : 556 paires au chiffre 1 (sa part « vue finale ») ; 11 973 au premier compte et 2 246 au second (toute la classe, car ces comptes n'ont pas de colonne « par le moment ») ; et R21 (sa ligne sur tous les horaires est au corps, ligne 1). Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé. Les deux comptes ne sont pas croisés avec la sorte de monde : leur lien avec la tardive reste une hypothèse, pas un relevé (source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 1). La carte perdue quand le visage est montré : 27 676 sur 27 676 à coup sûr. Le penchant sur l'auteur, le double refus et le dernier refus du jour : non mesurés | Renvois | « Relevé », « déduction », « hypothèse » et « non mesuré » écrits comme tels |
| 13 | Les trois faits du point 8 | Repris, pas refaits : 1 968 nouveaux cercles sautés sur 5 904 ; 1 448 paires, toutes déjà sûres avant l'entrée ; la dernière puce du point 2 se heurte, pour ces proches, à la cinquième puce de la règle 3 (D-065 point 1, décision du porteur) | Le même QCM, deuxième question | « 1 968 sur 5 904 », pas « un tiers » (le Vérificateur retire sa formule). Ce sont des chiffres de D-187 tel que construit alors ; pour D-187 sans délai, ils ne sont pas mesurés à part. J'en déduis que cette question n'existe que si le porteur choisit C ou D-187 sans délai, et qu'elle tombe avec le code d'avant. D-187 dit seulement « dans le même QCM que le point 8 » : c'est une déduction, à confirmer par le Vérificateur. UX ordonne le QCM en conséquence |
| 14 | La forme | Aucun | Aucun | Un message qui se lit seul, puis le QCM après l'envoi à Apple |

Une ligne de plus découle des règles, sans être inscrite. Tant que le porteur n'a pas répondu, le défaut des départs reste en ligne. Ce passage ne le mesure pas. R23 ne sert pas à le chiffrer : il mesure un autre déclencheur, l'enregistrement d'une réponse, pas un départ.

Les chiffres 2 et 3 (« pour mémoire ») vont dans les renvois : 9 464 · 8 399 · 15 971 et 1 427 · 8 294 · 7 449. Attention : la référence du chiffre 2 est D-187 sans délai elle-même, avec les réponses en vol tenues pour enregistrées (article 8). Pour cette option, le chiffre 2 la compare donc à elle-même, et il faut le dire.

## Les limites de Back-end

Aucune n'empêche de conclure.

- **R23 n'est rendu qu'en partie.** Le moteur voit les visages et le nombre de cartes, pas une carte remplacée par une autre.
  - Cela ne joue ni sur l'article 13 ni sur le classement.
  - La ligne due est rendue. Un test vérifie quelles cartes restent dans une manche ouverte : il lit en base l'auteur de chaque carte, par les vraies routes (`tests/socle/places-du-jour.test.ts`, l. 1214). Mais il porte sur un seul cas construit, avec un départ. Les tests qui parcourent les mondes ne comptent que le nombre de cartes et les visages. Back-end n'a pas lancé ce test et ne dit pas qu'il passe.
  - Pour C et D-187 sans délai, la question écrit donc « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas », pas « rien ne bouge ». Back-end confirme que cette formule reste la bonne.
  - Pour le code d'avant, 96 058 est un plancher.
- **H6 : la ligne due est rendue** (fait 4). La classe contient H6 bis. Pour le serveur, la fermer serait la chose 1. Son partage entre H6 et H6 bis n'est pas connu.
- **R24 vaut zéro partout.** Je m'étais trompé en l'attendant dans les 44 familles.
  - L'hypothèse de Back-end tient par raisonnement, sans essai. Dans les formes 4+4, 4+3 et 4+2, le cercle de quatre proches en partage au moins deux avec l'autre cercle. La règle 3 en donne au moins un à l'autre manche. Le calcul unique ne met donc jamais quatre réponses dans une manche.
  - Un indice va dans le même sens. Sous D-187 sans délai, les 1 188 paires de R22 sont toutes dans ces familles. Cela laisse penser que cette construction peut mettre quatre réponses dans une manche, ce que le calcul unique ne fait pas.
  - Conséquence : C1 n'exclut rien sur ces mondes, et la perte serait la même sans lui.
- **G3 est prolongée, et elle tient.** Les dénominateurs de R19, R21, R22 et du visage montré sont identiques paire par paire dans les trois constructions, comme ceux de la perte de R16 à R18 : 5 850 dénominateurs (39 par famille) et 450 ensembles de plans, zéro écart.
  - La condition posée est remplie. La mention « dénominateurs égaux en nombre » tombe, et la ligne R19 et R21 monte au corps.
  - Le total toutes versions n'est pas comparé directement. C'est l'union des trois versions, d'après la lecture du code par Back-end. Il est donc identique, mais cela tient à une lecture du code, pas à une comparaison.
  - G3 ne compare ni les numérateurs ni les couples. Elle dit que les paires comptées sont les mêmes, pas que les paires perdues le sont. Pour R22, « égal en paires » reste une égalité en nombre (voir « Décisions touchées »).
- **Le croisement de la classe « première demande après 18h00:21 » avec la sorte de monde est rendu**, pour le chiffre 1 seulement.
  - Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé.
  - Des 289 paires « par le moment », 202 sont dans un monde avec une réponse en vol.
  - Les deux comptes (11 973 et 2 246) ne sont pas croisés : leur lien avec la tardive reste une hypothèse.
  - Le fait 1 et la ligne 12 disent donc « relevé » pour la sorte de monde, et « déduction » pour le lien avec la tardive.
- **Le genre 4 est maintenant borné sur la somme entière.**
  - R14 donne, pour C, 6 paires en genre 1, 21 en genre 3 et 6 en genre 4, donc au plus 33 paires. Pour le code d'avant, au plus 108. Tout est dans l'interface d'avant la correction.
  - R15 compte 30 manches de C dans le premier compte, et 120 pour le code d'avant.
  - Avec l'interface corrigée, le chiffre 1 vaut 1 815 (R10), et R14 y vaut 0.
  - Le seul écart non séparé est celui du second compte entre versions : 420 paires pour C, 282 pour le code d'avant. Une part peut venir de ce défaut, une autre de vrais écrans vides.
  - « Étendue inconnue » ne vaut plus que pour ce reste.
- **Deux autres limites, sans effet sur la conclusion.** R13 n'est pas découpé en 44 et 106 familles. Les couples de R19 sont des journées, qui comptent chaque horaire.

## Décisions touchées

- **Ce rapport ne modifie aucune décision.** L'article 13, le critère, C et le moteur restent tels quels.
- **Ma recommandation ne décide rien, mais elle touche deux décisions du porteur s'il la retient.**
  - D-102 point 1 ne joue pas ici : chaque option touche une décision du porteur ou une option réservée (D-187 point 9). Une option recommandée ne vaut pas accord (D-110 point 3).
  - Si le porteur retient C, il accepte que D-065 point 1 (sa décision depuis D-069) et D-011 ne soient pas tenus à zéro par C sur cette mesure (1 815 paires, mondes inventés). Il lève aussi l'arrêt de l'article 13. L'option le dit.
- **Chaque option dit ce qu'elle touche :**
  - **Garder C** : D-065 point 1 et D-011 (1 815 paires) ; l'arrêt de l'article 13 levé ; la condition de D-188.
  - **D-187 sans délai** : D-065 point 1 et D-011 (8 357 paires) ; elle reprend une option écartée par D-187 point 9 ; la phrase « pour les proches d'un seul cercle, rien ne change » n'est pas tenue (1 188 paires).
  - **Le code d'avant** : D-065 point 1 et D-011 (10 713 paires) ; il garde le défaut du point 1, contre la règle 3 et D-010 point 1 ; il laisse D-174 en attente ; il renonce à la correction du départ décidée par délégation (D-187 points 1 à 5).
  - D-187 points 7 et 8 et D-188 ne sont pas touchés : la condition sur la correction de l'interface reprend les mots inscrits.
- **L'italique de D-187, « Décisions touchées », ligne du point 9.** Je retire ma proposition (« tenus au sens où… ») : elle gardait un « tenus » que la mesure ne soutient plus, et elle perdait la moitié sur C. Je reprends le texte de Cohérence, avec l'ajout du Vérificateur (la référence contient « Ma journée ne se refait pas », règle que le code d'avant n'applique pas). C'est la version que je lis aujourd'hui dans D-187.
- **D-187 point 9, « Pour les proches d'un seul cercle, rien ne change par rapport au code d'avant ».** C la tient en nombre : R22 donne, pour C et pour le code d'avant, le même nombre de paires dans les quatre cas, sur les mêmes paires comptées (G3 prolongée). Dans R16 et R19, ce nombre n'est pas nul (13 394 et 20 805), et les paires perdues elles-mêmes ne sont pas comparées. R20 fait exception dans R19, avec l'interface d'avant la correction : 17 paires pour C, 13 pour le code d'avant. D-187 sans délai ne la tient pas (1 188 paires). On ne la reprend pas pour elle. L'italique de D-187 dit maintenant « en nombre de paires ».
- **Ma définition signée.** L'attente de R24 dans les 44 familles était fausse ; la définition ne change pas.
- **Mes propres textes.** « Ce n'est pas né avec C » est remplacé par la phrase mesurée de la partie « La recommandation ».
- **Lignes rouges (§9) :** aucune n'est touchée.

## Limites

- **Ce que j'ai lu pour cette version :**
  - ma définition d'agent ;
  - ma première version, les deux relectures et les deux lignes de Back-end, en entier ;
  - D-187 points 8 et 9 (`decisions.md`, l. 4486 à 4599), dont la partie inscrite aujourd'hui (suite 5, l'italique corrigé) ;
  - l'article 13 et le tableau des horaires du texte unique ;
  - R13 et R17-R18 dans les chiffres du passage.
- **Ce que je n'ai pas lu en entier**, pour tenir le temps : `decisions.md`, `projet.md`, `vision.md`, le code, les fichiers de la somme, l'avenant. Pour §9, je m'appuie sur ma lecture de la première version ; rien de ce qui change ici ne touche une ligne rouge. Je cite D-011, D-069, D-110 et D-174 d'après D-187 et les deux relecteurs.
- **Le lien entre une classe et la chose qui la fermerait est un raisonnement, pas une mesure.** Back-end l'a fait sur cinq familles ; je l'étends aux classes de R13. R13 dit ce qui a fixé les places, pas ce qui fermerait le cas.
- **Des deux faits laissés en hypothèse, l'un est relevé et l'autre l'est en partie** (`depart-en-journee-croisement-et-g3-prolongee-backend.md`).
  - L'égalité paire par paire des dénominateurs de R19, R21, R22 et du visage montré est relevée.
  - La sorte de monde des 289 et des 556 paires est relevée, pour le chiffre 1 seulement.
  - Une déduction reste : la tardive serait celle qui fait la classe. Elle suppose les places écrites avant 18h00:30, et les sommes ne disent pas cette seconde.
- **Les totaux de classe du premier tableau** (1 121, 503, 845) sont recopiés de R13, pas recalculés. C'est un ajout de cette version : il est à relire.
- **Les exceptions H4 et H7 bis** viennent de ma lecture du tableau des horaires, pas d'un relevé.
- **Le mécanisme où l'appareil confirme « j'ai affiché la manche »** demanderait sans doute, selon moi, une nouvelle version de l'application, donc un passage chez Apple. C'est une hypothèse, à confirmer par Back-end et Front-end si cette voie est un jour envisagée.
- **Une paire compte dès qu'un tirage la donne.** Comparer les options en paires dit où le cas peut arriver, pas à quelle fréquence.
- **Ma recommandation de C est un jugement.** Ses deux critères sont choisis par moi. Son point faible est le chiffre 4, proche pour les trois options.
- **Les mondes sont inventés.** Aucun compte n'est une fréquence. À observer avec de vraies personnes :
  - combien de joueurs ont Deviner ouvert à 18h00:01 avec deux cercles servis ;
  - combien de réponses fermées avant 18h s'enregistrent après, et combien après 18h00:21 ;
  - combien d'ouvertures le réseau perd dans les 21 secondes, et combien de renvois arrivent après 18h00:21.
- **Ce que je n'ai pas fait :**
  - je n'ai écrit aucun fichier, lancé aucun calcul ni utilisé aucun réseau ;
  - je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`, ni rien dont le nom contient `a-ne-pas-ouvrir`.

Fichiers lus :
- .claude/agents/game-design.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-verificateur.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-coherence.md
- docs/etape-6/rapports/depart-en-journee-deux-lignes-backend.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md (R13, R14-R15, R17-R18)
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md (article 1, article 13, tableau des horaires)
- docs/decisions.md (l. 4486 à 4599)
- docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md (pour la mise à jour après la relance)

## Ce que j'ai repris

**Là où les deux relecteurs proposent des mots différents :**
- **La « seconde suite » de l'article 13** : je prends les mots du Vérificateur (« la suite "on le ferme sans règle nouvelle" »), pas « première branche » de Cohérence. Citer la lettre de l'article évite un ordinal, et c'est un ordinal qui avait causé l'erreur. Je l'écris avec la réserve de sa correction 3 : « n'a pas été trouvée ».
- **« En général à 18h00:01 »** : je prends la forme de Cohérence (« Dans les horaires joués, elle vient à 18h00:01, sauf… »). Je refuse les exceptions du Vérificateur (« sauf H4 et les horaires douteux ») : H6 a une demande à 18h00:01, que Back-end confirme. Je nomme H4 et H7 bis, d'après le tableau, comme ma lecture.
- **« Parfois quatre réponses »** devient « peut mettre » (Cohérence).
- **« Fait pire que C sur presque tout »** devient « a plus de paires que C sur… » (Vérificateur), et j'emploie la même forme pour le code d'avant.
- **« C ne fait pas apprendre moins »** devient « à peine moins, en paires » (Cohérence), avec les nombres à côté. La phrase d'origine contredisait 11 012 contre 13 168.
- **L'italique de D-187** : le texte de Cohérence, avec l'ajout du Vérificateur sur « Ma journée ne se refait pas ». C'est la version déjà inscrite. Je retire la mienne.
- **Les points où D-187 sans délai fait mieux** : le chiffre 2 sort de la liste (Vérificateur 7), contre les quatre points de Cohérence (réserve 3), car sa référence est cette option elle-même. J'ajoute « par le moment » (Cohérence 3) et l'écran vide en journées (Vérificateur 8). Il reste trois points.
- **La ligne 12** : le fond du Vérificateur (556, hypothèse) dans la forme de Cohérence (des nombres nommés, sans « · »). J'ajoute que 11 973 et 2 246 portent sur toute la classe.
- **L'objection pour l'option C** : la phrase du Vérificateur (correction 6) fondue avec la réserve 1 de Cohérence. Les 1 815 paires sont rattachées à D-065 point 1 et à D-011. Les deux comptes ne sont rattachés qu'à l'arrêt de l'article 13.
- **« Ne tient sans pression sociale que si »** : les mots des sources, comme le demande Cohérence (« ne jamais montrer qui n'a pas répondu », « qui a décroché »), précédés de « selon moi », comme le demande le Vérificateur.

**Le Vérificateur, repris sans changement :** 1 (les refus, phrase reprise mot pour mot) ; 2 (le fait 1 limité aux 556, et les 289 non établis) ; 3 (« l'équipe n'a pas trouvé », dans « En une ligne », le fait 2 et « Pourquoi elle tient ») ; 6 (les deux critères dits miens ; chaque option dit sa décision) ; 8 (écrans vides en journées) ; 9 (la mention de « 31 712 sur 31 712 ») ; 11 (« 1 968 sur 5 904 »). Et sa ligne « le script (d) est une condition » : reprise, dans les mots du brief.

**Le Vérificateur, dépassé par Back-end :**
- 4, seconde retouche (« et de la classe H6 si ma lecture est confirmée ») : Back-end répond que, pour le serveur, H6 relève de la chose 1. La cinquième voie ne la ferme qu'avec un mécanisme nouveau. J'écris donc « la classe "première demande après 18h00:21" » seule, avec un renvoi au fait 4.
- 5 (« (hypothèse) » dans les deux tableaux) : remplacé par la réponse de Back-end (chose 1 ; variante possible seulement avec un mécanisme nouveau). J'ajoute H6 bis et son renvoi à 18h00:31.

**Cohérence, reprise sans changement :** 1 (la recommandation touche deux décisions du porteur ; texte repris presque mot pour mot) ; 5, première partie (« peut-être un point ; les règles des titres ne changent pas ») ; 8 (un seul nom, « le code d'avant », défini une fois) ; 9 (ligne 10 : Répondre inaccessible ; ligne 13 : le troisième fait nommé ; ligne 3 : ni places ni marque ; la parenthèse déplacée vers 6 917) ; 10 (la question du point 8 écrite comme une déduction, à confirmer par le Vérificateur) ; la remarque sur « Garder » (l'option dit que C n'est pas en ligne).

**Cohérence, repris en partie :** 4. Je prends 24 930 contre 27 676, 24 264 contre 30 266 (alors avec « dénominateurs égaux en nombre » ; la mention est tombée après la relance), le chiffre 4 et « par le moment ». Je refuse « les écrans vides, 2 690 contre 3 538 » comme point où le code d'avant fait mieux : ce sont des journées, qui ne se comparent pas (Vérificateur 8, et ma propre règle de forme). J'écris seulement que les deux en ont.

**Back-end :**
- Ligne 1 (H6) : le fait 4 est réécrit, et la colonne « Ce qui le fermerait » corrigée dans les deux tableaux.
- Ligne 2 (les cartes d'une manche ouverte) : elle est dans les limites de Back-end ; la formule est gardée.
- Le croisement exact et G3 prolongée (`depart-en-journee-croisement-et-g3-prolongee-backend.md`) :
  - le fait 1 et la ligne 12 prennent mot pour mot la rédaction proposée par Back-end ; j'ajoute au fait 1 seulement, d'après sa partie « Ce que les sommes ne disent pas », la condition des places écrites avant 18h00:30 ;
  - la mention « dénominateurs égaux en nombre » tombe partout ;
  - la ligne R19 et R21 monte au corps, dans la phrase exacte de Back-end, sans un mot changé ;
  - j'ajoute que les numérateurs ne sont pas comparés (sa partie « Ce que G3 n'établit pas »).

**Ajouts de ma part, à relire :**
- les totaux de classe de R13 dans le premier tableau (1 121, 503, 845), recopiés, pas recalculés ;
- la règle « les colonnes d'une même ligne ne s'additionnent pas » ;
- la note sur 7 457 et 7 449 ;
- l'hypothèse qu'un mécanisme « j'ai affiché la manche » passerait par Apple ;
- après la relance : la phrase sur la tardive dans « À 90 secondes, à 18h » ; les nombres de R19 et R21 dans la perte de D-187 sans délai ; « C la tient en nombre » pour R22.

Aucun chiffre n'a été recalculé.
