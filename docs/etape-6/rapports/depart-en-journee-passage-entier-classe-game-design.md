<!-- Game design, le passage entier classé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le passage entier, classé : Game design

## En une ligne

Sur la somme entière, aucune paire de C ne se ferme sans l'une des quatre choses écartées ou réservées au porteur, ou sans la cinquième voie, et il n'existe aucune classe « autre ». Ma recommandation tient donc : la question va au porteur. Les chiffres y ajoutent un fait qu'elle doit dire : aucune des trois constructions n'est à zéro, pas même le jeu en ligne.

## Le classement

**Règles de lecture.**
- Tous les nombres sont des paires. Pour le chiffre 1 et le second compte, une paire est (monde, proche). Pour le premier compte, c'est (monde, manche).
- Une paire peut tomber dans plusieurs classes, donc les classes ne s'additionnent pas.
- Je ne donne ni les groupes ni les couples : ils ne se comparent pas d'une construction à l'autre. Ils sont dans le rapport de Back-end.
- Sources : R13 (ce qui a écrit les premières places, croisé avec « par le moment » et « hors de la référence »), puis R7, R8, R10 et R12.
- Les comptes des cinq familles recalculées sont remplacés par ceux de la somme entière. Je ne les cite plus.

**Deux causes, d'après le premier classement de Back-end** (six réponses, partie 6) :
- **Cause « moment ».** Une carte arrive après un écran qui ne la montrait pas. Seules deux choses la ferment : la chose 2 (traiter une réponse selon l'heure où elle est enregistrée) ou la chose 4 (l'écran d'attente).
- **Cause « vue finale ».** Des places sont fixées avant qu'une réponse soit enregistrée, et la vue finale s'écarte du calcul unique.
  - Si une manche ouverte a fixé ces places, il faut la chose 1 (changer une manche ouverte) ou la chose 3 (une règle nouvelle qui choisit quelle manche vider).
  - Si aucune manche ne les montrait encore, il faut la cinquième voie : laisser bouger une place pas encore montrée. Elle modifie D-187 point 5, et selon moi aussi la lettre du point 2 (« aucun proche ne passe d'un de mes cercles à un autre »).

**C, chiffre 1 : 1 815 paires, dont 1 427 hors de la référence et 621 par le moment.** Les 44 familles y valent 0 : tout le tableau tient dans les 106 autres.

| Ce qui a fixé les premières places | Par le moment, vue finale connue de la référence | Par le moment et hors de la référence | Hors de la référence seulement | Ce qui le fermerait |
|---|---|---|---|---|
| Une ouverture pendant le délai | 346 | 127 | 878 | moment : chose 2 ou 4 ; vue finale : chose 1 ou 3 ; les 127 demandent les deux |
| Un envoi de H6 reçu par le serveur | 53 | 0 | 462 | moment : chose 2 ou 4 ; vue finale : chose 1, ou une variante de la cinquième voie (voir plus bas) |
| La première demande après 18h00:21 | 289 | 0 | 556 | moment : chose 2 ou 4 ; vue finale : cinquième voie si rien n'était montré, sinon chose 1 ou 3 |
| Autre | 0 | 0 | 0 | rien à classer |

**C, les deux comptes de l'article 9 : premier compte 49 783 paires, second compte 3 673 (3 253 avec l'interface corrigée).**

| Ce qui a fixé les premières places | Premier compte | Second compte | Ce qui le fermerait |
|---|---|---|---|
| Une ouverture pendant le délai | 43 428 | 1 579 | chose 1 ou 3 |
| Un envoi de H6 reçu | 27 559 | 399 | chose 1, ou une variante de la cinquième voie |
| La première demande après 18h00:21 | 11 973 | 2 246 | cinquième voie si rien n'était montré ; sinon chose 1 ou 3 |
| Autre | 0 | 0 | rien à classer |

Les deux comptes ne sont pas découpés en 44 et 106 dans R13. D'après R8 : 22 446 et 912 paires dans les 44 familles, 27 337 et 2 761 dans les 106 autres.

**Quatre faits qui tranchent ma question 6 :**
1. **Dans la classe « première demande après 18h00:21 », la réponse arrivée après les places est forcément une réponse tardive (18h00:30).** Les réponses en vol sont enregistrées à 18h00:06 ou 18h00:16, donc avant la fin du délai (article 1). C'est « un enregistrement plus long que le délai », déjà inscrit au reste ouvert de C. C'est une déduction, pas un relevé.
2. **La cinquième voie fermerait au mieux une partie de cette seule classe.** Il resterait au moins les 878 paires « ouverture pendant le délai, hors de la référence » et toute la cause « moment » (621 paires). Aucune voie sans règle nouvelle ne mène C à zéro. La seconde suite de l'article 13 n'existe pas, sur la somme entière comme sur les cinq familles.
3. **Les refus n'y sont pour rien.** 1 554 paires du chiffre 1 ont un couple sans aucun refus vu (R12). Avec chaque version corrigée de l'interface, le chiffre 1 vaut 1 815 (R10). Réparer les refus ne fermerait rien, et le défaut du genre 4 ne porte pas le verdict.
4. **H6, une nuance.** « Un envoi de H6 reçu » est le monde où l'ouverture de 18h00:01 a atteint le serveur, mais où Marie n'a pas reçu la réponse. Elle ne voit la manche qu'au renvoi de 18h00:17 (tableau des horaires du texte unique). Changer cette manche avant 18h00:17 ne se verrait pas. Mais cela contredit « une manche ouverte pendant ce délai garde ses cartes et ses visages », la règle de C : c'est une variante de la cinquième voie, pas une fermeture sans règle nouvelle. C'est ma lecture ; Back-end la confirme en une ligne.

**D-187 sans délai.** Une seule source de premières places : la première demande.
- Elle vient en général à 18h00:01, avant tout enregistrement d'une réponse en vol.
- Chiffre 1 : 8 357 paires, dont 63 par le moment (vue finale connue de la référence) et 8 294 hors de la référence seulement. Les 44 familles en donnent 1 314, les 106 autres 7 043.
- Genres : genre 1, 0 ; genre 2 (« toutes ses manches sont sautées »), 8 282 ; genre 3, 75.
- Premier compte : 61 449 (28 260 dans les 44 familles, 33 189 dans les autres). Second compte : 40 236 (20 736 et 19 500).
- Pour mémoire, car elle n'est pas candidate à une fermeture : ces cas viennent de l'absence de délai. Les fermer voudrait dire ajouter un délai (c'est-à-dire C, avec ses propres cas), ou prendre la cinquième voie, ou la chose 1 ou 4.

**Le code d'avant.** Il n'écrit pas de places, donc la source des places est « sans objet ».
- Chiffre 1 : 10 713 paires, dont 4 621 par le moment (vue connue de la référence), 183 par le moment et hors de la référence, 7 449 hors de la référence seulement. Les 44 familles en donnent 6 828, les 106 autres 3 885.
- Premier compte : 19 259 (7 232 et 12 027). Second compte : 6 917, soit 6 635 avec l'interface corrigée (3 888 et 3 029).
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

**Ce que le classement montre, en une phrase utile au message.** Une réponse qui s'enregistre après un écran qui ne la montrait pas n'a que trois sorts :
- elle est perdue : c'est surtout D-187 sans délai (R17, 31 712 paires sur 31 712, toujours avec R18 ; voir plus bas) ;
- son arrivée se voit : c'est C (621 paires par le moment), et plus encore le code d'avant (4 723) ;
- rien ne s'affiche avant qu'elle arrive : c'est l'écran d'attente, écarté.

## La recommandation

**En une ligne.** Elle ne change pas : la question va au porteur. Les chiffres changent son cadre : on ne peut plus opposer C à un jeu en ligne qui tiendrait D-065 point 1.

**Pourquoi elle tient.**
- Le classement couvre toutes les paires (aucune classe « autre »). Chaque classe demande une des quatre choses ou la cinquième voie, et la cinquième voie ne mène pas à zéro.
- La borne de la quatrième couche pèse toujours : une cinquième couche suivie d'un rejeu, c'est le cycle qu'elle voulait arrêter.
- L'article 13 ne s'applique qu'à C, et son verdict ne bouge pas. Les chiffres des deux autres constructions éclairent les options ; ils ne jugent pas C.

**Ce qui change.**
1. **Je remplace ma phrase retirée « ce n'est pas né avec C » par une phrase mesurée.** Sur ces mondes, les trois constructions donnent des certitudes « il n'a pas répondu » nouvelles par rapport au calcul unique : 1 815, 8 357 et 10 713 paires. On ne sait pas si ce sont les mêmes paires : aucun relevé ne les recoupe. Ce n'est pas un argument pour C sous l'article 13. Mais le message ne peut plus présenter le jeu en ligne comme s'il était à zéro.
2. **D-187 sans délai, que le Vérificateur appelait « l'option simple », fait pire que C sur presque tout.**
   - Elle est au-dessus de C sur le chiffre 1, sur les deux comptes et sur la perte (R17 et R18, R19).
   - Elle ne tient pas la phrase « pour les proches d'un seul cercle, rien ne change » : 1 188 paires.
   - Elle ne fait mieux que C que sur trois points : le chiffre 2 (8 399 contre 9 464), aucun écran vide avec l'interface d'avant la correction (C en a 3 538), et un coût moindre (pas de marque).
3. **Le code d'avant fait mieux que C sur deux points.**
   - Les manches sautées : 19 259 contre 49 783.
   - La carte perdue à coup sûr quand une manche s'ouvre à 18h00:01 : 0 contre 19 624.
   - Il fait pire sur le chiffre 1, le second compte et R23. Il garde aussi le défaut des départs, qui va contre D-010 point 1.

**Une recommandation nouvelle, à faire passer par le circuit : l'option à mettre en premier dans le QCM.** Je propose « Garder C (Recommandé) », à une condition : la correction de l'interface de D-188 part avant C ou avec lui. Si le porteur ne la retient pas, la mise en ligne de C lui est posée, comme déjà inscrit.
- **À 90 secondes, à 18h.** C est la seule option mesurée qui réunit deux choses : aucun visage ne bouge dans une manche ouverte (R23 à 0, avec la réserve plus bas), et aucune carte en vol n'est perdue quand rien n'est ouvert (R17 et R18 à 0). En échange, il saute plus de manches que le code d'avant, et il perd la carte quand la manche ouverte à 18h00:01 montre le visage de son auteur (R16).
- **À une semaine.** Une carte perdue ou une manche sautée coûte une devinette, pas un titre : la réponse compte pour le reste (règle 6).
- **À trois mois.** Le rendez-vous de 18h ne tient sans pression sociale que si personne ne peut savoir qui n'a pas répondu (D-011, D-065 point 1). Sur le chiffre qui bloque, C est la plus basse des trois, sans être à zéro.
- **L'objection la plus forte, à écrire dans le message.** Monde par monde (chiffre 4), les trois options sont proches : 11 012, 11 289 et 13 168. C ne fait pas apprendre moins de choses que le jeu en ligne dans le monde du joueur. Il évite surtout des écrans que le calcul unique ne donnerait jamais. S'y ajoutent ses quatre couches et ses refus.
- **Le code d'avant n'est pas une option stable.** Le défaut de « Quitter » reste en ligne, et D-174 attend.

## Les chiffres dus pour chaque option

**Règles de forme pour toute la question :**
- On compare en paires seulement. Les couples et les journées ne se comparent jamais d'une option à l'autre. Ils peuvent figurer dans les renvois, pour une option à la fois, avec la mention « pas une fréquence ».
- Jamais de pourcentage. Jamais « souvent », « rarement », « rare ».
- On écrit « dans x paires sur y, la carte peut être perdue (un tirage au moins) » et « dans z paires sur y, elle l'est à coup sûr (tous les tirages) ». UX traduit « paire » en mots simples (« un proche, dans un monde inventé ») sans que cela se lise comme une fréquence.
- R17 n'est jamais cité seul : toujours avec R18, sous leurs deux noms.
- Les 44 familles ne vont pas dans le corps du message, et ne servent jamais d'argument. Elles vont dans les renvois.
- On donne les totaux toutes versions de l'interface confondues. La valeur avec l'interface corrigée va dans les renvois quand elle diffère : second compte, 3 253 pour C et 6 635 pour le code d'avant.
- « Rien ne se voit à l'écran » est remplacé par : « aucun écran ni mot nouveau ; mais l'ordre où les cartes arrivent peut se voir » (621, 63 et 4 723 paires par le moment).
- La source de chaque chiffre est `depart-en-journee-passage-entier-chiffres.md`, sauf mention contraire.

| N° | Ligne de Cohérence | Chiffres dus (C · D-187 sans délai · code d'avant) | Où | Forme |
|---|---|---|---|---|
| 1 | La perte remesurée | Une manche ouverte à 18h00:01 (R16), sur 29 038 paires : peut être perdue 27 676 · 28 636 · 24 930 ; à coup sûr 19 624 · 23 704 · 0. Sans ouverture pendant le délai, sous ses deux noms : « Rien à ouvrir à 18h00:01 » (R17, sur 31 712) : 0 · 31 712 (toutes à coup sûr) · 0 ; « Première ouverture reçue après le délai » (R18, sur 29 038) : 0 · 7 728 (960 à coup sûr) · 0. À côté, la réponse tardive sur tous les horaires (R19 et R21, sur 30 375) : 30 266 · 30 375 (14 149 à coup sûr) · 24 264. Dans les renvois : R19 sur 60 750 : 36 941 · 60 750 (14 149 à coup sûr) · 37 782 ; le cas où le visage est montré (27 676 à coup sûr pour C et pour D-187 sans délai ; 24 930 et 68 pour le code d'avant) ; les autres lignes de R21 ; les 44 familles | Corps : R16, R17 et R18, et la ligne R21. Renvois : le reste | La forme x/y et z/y ; les couples seulement dans les renvois, pour une option à la fois |
| 2 | D-187 sans délai parmi les options | Les chiffres de la ligne 1, ceux de la comparaison en paires, et dans les renvois la phrase des proches d'un seul cercle, fausse pour elle : 1 188 paires sur 20 726, dans le cas « Première ouverture reçue après le délai » | QCM : son statut d'option écartée et sa raison citée. Corps : le tableau | « Une perte silencieuse… » se cite comme la raison donnée alors, pas comme une description : elle a aussi 63 paires par le moment. « Simple » n'est pas « recommandé » |
| 3 | Le coût de C | Pas de chiffre mesuré. Les places (une ligne par proche et par jour) existent aussi dans D-187 sans délai. La marque (une date par jour) n'existe que dans C. Chacune a une phrase dans « Emporter mes données » | La ligne de C dans le QCM ; renvois | Pas « rien ne se voit » ; voir les règles de forme |
| 4 | L'écran d'attente, présenté comme écarté | Aucun : il n'a pas été joué. Ne citer aucun chiffre mesuré. Les 21 secondes sont la longueur prévue, pas une mesure | Corps, une phrase | Écarté, avec ses raisons |
| 5 | « Revenir en arrière » dit lequel | Le code d'avant : les chiffres de la ligne 1 et du tableau, plus R23 (96 058 paires où un visage quitte ou rejoint une manche ouverte ; un plancher). Le défaut des départs : ce passage ne le mesure pas, il faut le dire. D-187 sans délai : ligne 2 | QCM : deux options distinctes | Le défaut des départs en mots simples, sans chiffre |
| 6 | Le chiffre tel qu'il est | Remplacé par la ligne R16 : à coup sûr, 19 624 pour C contre 0 pour le code d'avant ; peut être perdue, 27 676 contre 24 930, sur 29 038. Les quatre anciens chiffres sont retirés, sans comparaison. Si le porteur en a lu un, une phrase datée le dit | Corps | La forme x/y |
| 7 | Le chiffre 4 | 11 012 · 11 289 · 13 168 | Corps, à côté du chiffre 1 et de la perte (article 8 point 4, lu « avec la perte remesurée ») | En mots : « ce qu'on voit rend sûr qu'un proche n'a pas répondu, là où le calcul unique, dans le même monde, le laissait couvert ». Ne jamais montrer le chiffre 1 sans lui |
| 8 | « Le calcul unique », jamais « la règle » | Premier compte : 49 783 · 61 449 · 19 259, en paires (monde, manche), unité à dire. Second compte : 3 673 · 40 236 · 6 917, en paires (monde, proche) | Corps : le tableau | « Une manche que le calcul unique garde » |
| 9 | Mondes inventés, la rareté ne se plaide pas | Aucun chiffre. Ajouter : un cas compte une fois, qu'il arrive dans un tirage ou dans tous | Corps, une phrase | Pas une fréquence |
| 10 | C refuse encore | Refus, par version : 7 387 287 · 4 992 562 · 1 538 267. Ce sont des journées, qui ne se comparent pas (39 427 328 · 31 762 978 · 9 428 747 journées par version). Écrans vides : 0 · 0 · 0 avec l'interface corrigée ; 3 538 · 0 · 2 690 avec l'interface d'avant | Corps : le fait seulement (C refuse ; avec l'interface d'avant, l'écran vide existe sous C comme dans le jeu en ligne). Renvois : les nombres | Le fait existe ; les nombres ne se comparent pas |
| 11 | V2 n'est pas parmi les options | Aucun | Aucun | Aucune |
| 12 | Le reste ouvert de C | L'enregistrement plus long que le délai : la classe « première demande après 18h00:21 » (845 · 11 973 · 2 246 pour C) et R21. La carte perdue quand le visage est montré : 27 676 sur 27 676 à coup sûr. Le penchant sur l'auteur, le double refus et le dernier refus du jour : non mesurés | Renvois | « Non mesuré » écrit comme tel |
| 13 | Les trois faits du point 8 | Repris, pas refaits : 1 968 nouveaux cercles sur 5 904 ; 1 448 paires, toutes déjà sûres avant l'entrée | Le même QCM, deuxième question | Je propose « 1 968 sur 5 904 » plutôt que « un tiers », dans l'esprit de C4. C'est au Vérificateur d'en juger, la formule étant la sienne. Ce sont des chiffres de D-187 tel que construit alors ; pour D-187 sans délai, ils ne sont pas mesurés à part. **Cette question n'existe que si le porteur choisit C ou D-187 sans délai** : avec le code d'avant, elle tombe. UX ordonne le QCM en conséquence |
| 14 | La forme | Aucun | Aucun | Un message qui se lit seul, puis le QCM après l'envoi à Apple |

Une ligne de plus, qui découle des règles mais n'est pas inscrite : tant que le porteur n'a pas répondu, le défaut des départs reste en ligne. Ce passage ne le mesure pas. R23 ne sert pas à le chiffrer : il mesure un autre déclencheur, l'enregistrement d'une réponse, pas un départ.

Les chiffres 2 et 3 (« pour mémoire ») vont dans les renvois : 9 464 · 8 399 · 15 971 et 1 427 · 8 294 · 7 449. Attention : la référence du chiffre 2 est D-187 sans délai elle-même, avec les réponses en vol tenues pour enregistrées (article 8). Pour cette option, le chiffre 2 la compare donc à elle-même, et il faut le dire.

## Les limites de Back-end

Aucune n'empêche de conclure.

- **R23 n'est rendu qu'en partie.** Le moteur voit les visages et le nombre de cartes, pas une carte remplacée par une autre.
  - Cela ne joue ni sur l'article 13 ni sur le classement.
  - Pour C et D-187 sans délai, la question écrit « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas », pas « rien ne bouge ».
  - Pour le code d'avant, 96 058 est un plancher.
  - Une ligne de Back-end est due avant le message : un test de la branche vérifie-t-il quelles cartes restent dans une manche ouverte, et pas seulement leur nombre ?
- **R24 vaut zéro partout.** Je m'étais trompé en l'attendant dans les 44 familles.
  - L'hypothèse de Back-end tient par raisonnement, sans essai. Dans les formes 4+4, 4+3 et 4+2, le cercle de quatre proches en partage au moins deux avec l'autre cercle. La règle 3 en donne au moins un à l'autre manche, donc le calcul unique ne met jamais quatre réponses dans une manche.
  - Un indice va dans le même sens : sous D-187 sans délai, les 1 188 paires de R22 sont toutes dans ces familles. Cela laisse penser que cette construction met parfois quatre réponses dans une manche, ce que le calcul unique ne fait pas.
  - Conséquence : C1 n'exclut rien sur ces mondes, et la perte serait la même sans lui.
- **G3 est partielle pour R19 à R22 et pour le cas du visage montré.** Ces dénominateurs ne sont égaux qu'en nombre.
  - Ils ne dépendent que des mondes, des horaires, du calcul unique et du plan de 18h00:01, et G3 a vérifié ce dernier. Ils devraient donc être identiques, mais ce n'est pas prouvé.
  - Ces lignes se comparent avec la mention « dénominateurs égaux en nombre ».
  - Je recommande, sans en faire une condition, qu'un script de lecture (permis) les compare paire par paire avant le message.
- **Le genre 4 est maintenant borné sur la somme entière.**
  - R14 donne, pour C, 6 paires en genre 1, 21 en genre 3 et 6 en genre 4, donc au plus 33 paires. Pour le code d'avant, au plus 108. Tout est dans l'interface d'avant la correction.
  - R15 compte 30 manches de C dans le premier compte, et 120 pour le code d'avant.
  - Avec l'interface corrigée, le chiffre 1 vaut 1 815 (R10), et R14 y vaut 0.
  - Le seul écart non séparé est celui du second compte entre versions : 420 paires pour C, 282 pour le code d'avant. Une part peut venir de ce défaut, une autre de vrais écrans vides.
  - « Étendue inconnue » ne vaut plus que pour ce reste.
- **Deux autres limites, sans effet sur la conclusion.** R13 n'est pas découpé en 44 et 106 familles. Les couples de R19 sont des journées, qui comptent chaque horaire.

## Décisions touchées

- **Aucune décision n'est modifiée.** L'article 13, le critère, C et le moteur restent tels quels.
- **À signaler à Cohérence et à l'orchestrateur : la correction en italique de D-187, « Décisions touchées », ligne du point 9.** Elle dit : « D-011 et D-065 point 1 sont tenus dans le jeu, puisque C n'est pas en ligne ». Sur la même mesure et les mêmes mondes, le jeu en ligne donne 10 713 paires au chiffre 1. Je propose : « tenus au sens où C n'est pas en ligne ; sur la même mesure, le code en ligne n'est pas à zéro non plus (10 713 paires, mondes inventés) ».
- **D-187 point 9, « Pour les proches d'un seul cercle, rien ne change par rapport au code d'avant ».** C la tient : R22 est égal en paires dans les quatre cas. D-187 sans délai ne la tient pas (1 188 paires). On ne la reprend pas pour elle.
- **Ma définition signée.** L'attente de R24 dans les 44 familles était fausse ; la définition ne change pas.
- **Mes propres textes.** « Ce n'est pas né avec C » est remplacé par la phrase mesurée de la partie « La recommandation ».
- **La recommandation de C pour le QCM est nouvelle.** C'est un jugement de ma part, pas une décision : elle ne touche rien tant que le porteur n'a pas répondu.
- **Lignes rouges (§9) :** aucune n'est touchée.

## Limites

- **Ce que j'ai lu :**
  - D-187 en entier et le début de D-188 ;
  - `projet.md` §9 ;
  - les chiffres du passage ;
  - ma définition signée et ma lecture du premier chiffre ;
  - les six réponses et le tableau corrigé de Back-end ;
  - la lecture de Cohérence ;
  - les articles 1 et 4 à 9 et 13 du texte unique.
- **Ce que je n'ai pas lu en entier**, pour tenir le temps : `decisions.md`, `projet.md` hors §9, `vision.md`, le code, les fichiers de la somme, l'avenant.
- **Le lien entre une classe et la chose qui la fermerait est un raisonnement, pas une mesure.** Back-end l'a fait sur cinq familles ; je l'étends aux classes de R13. R13 dit ce qui a fixé les places, pas ce qui fermerait le cas.
- **Ma lecture de H6** (une ouverture fixée par le serveur, que Marie ne voit qu'à 18h00:17) vient du tableau des horaires. Back-end doit la confirmer.
- **Une paire compte dès qu'un tirage la donne.** Comparer les options en paires dit où le cas peut arriver, pas à quelle fréquence.
- **Ma recommandation de C est un jugement.** Son point faible est le chiffre 4, à peu près le même pour les trois options.
- **Les mondes sont inventés.** Aucun compte n'est une fréquence. À observer avec de vraies personnes :
  - combien de joueurs ont Deviner ouvert à 18h00:01 avec deux cercles servis ;
  - combien de réponses fermées avant 18h s'enregistrent après, et combien après 18h00:21 ;
  - combien d'ouvertures le réseau perd dans les 21 secondes.
- **Ce que je n'ai pas fait :**
  - je n'ai écrit aucun fichier, lancé aucun calcul ni utilisé aucun réseau ;
  - je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`, ni rien dont le nom contient `a-ne-pas-ouvrir`.

Fichiers lus :
- .claude/agents/game-design.md
- docs/decisions.md (l. 4420 à 4619)
- docs/projet.md (§9 et §10)
- docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md
- docs/etape-6/rapports/depart-en-journee-perte-et-releves-definitive.md
- docs/etape-6/rapports/depart-en-journee-premier-chiffre-c-game-design.md
- docs/etape-6/rapports/depart-en-journee-premier-chiffre-c-coherence.md
- docs/etape-6/rapports/depart-en-journee-premier-chiffre-c-six-reponses.md
- docs/etape-6/rapports/depart-en-journee-premier-chiffre-c-tableau-corrige.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md (articles 1, 4 à 9, 13, et le tableau des horaires)
