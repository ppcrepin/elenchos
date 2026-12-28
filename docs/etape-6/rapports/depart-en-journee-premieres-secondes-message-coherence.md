<!-- Cohérence, les premières secondes après 18h, message et QCM, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h, message et QCM : Cohérence

**Verdict : compatible avec réserves.** Le message et le QCM ne modifient aucune décision et ne franchissent aucune ligne rouge (§9). Douze retouches sont dues avant l'envoi : trois de fond (constats 1 à 3), neuf de mots ou de statut.

Fichiers relus :
- M = `docs/etape-6/message-premieres-secondes.md` (numéros de ligne de ce fichier) ;
- R = `docs/etape-6/rapports/depart-en-journee-premieres-secondes-message-ux.md` (le QCM et les Limites). Toute retouche de M vaut aussi pour la copie du message dans R.

## Constats

**1. L'écran vide avec l'application corrigée : le zéro est dit trop large.** (statut inexact)
- Fichier : M, l. 110.
- Ancien : « Avec l'application corrigée, nos essais n'en montrent aucun. »
- Nouveau : « Avec l'application corrigée, cet essai n'en compte aucun. Mais il ne joue pas le cas dont nous vous avons parlé le 28 décembre : la réponse d'un proche qui s'enregistre entre un refus et la relecture. Ce cas reste à jouer avant toute mise en ligne de la correction avec délai. Un aller-retour d'onglet lève alors l'écran vide. »
- Décisions : D-187 point 9 (un essai dans Chromium a donné l'écran vide avec l'interface corrigée, « levé par un aller-retour d'onglet » ; le complément bloquant, le sixième cas, « n'est pas joué » ; « dans le modèle, la version corrigée ne joue jamais l'écran vide ») ; D-188 point 10 (« le cas sera rejugé avant sa mise en ligne »).
- À ajouter aussi à M, l. 151, liste « Non mesurés » : « le complément (une réponse enregistrée entre un refus et sa relecture), écrit et pas encore joué ».

**2. Le message du point 8 contredit celui-ci sur qui décide.** (réponse à la question 6)
- Ce qu'UX dit du message du point 8 est conforme : D-187 point 9 (puce « Confirmé par le Vérificateur, avec une borne de plus ») écrit qu'il « ne part pas sans trois faits », et le classement (ligne 13) veut « 1 968 sur 5 904 », pas « un tiers ». « Au moins cinq jours » est bien dépassé (D-187 point 5, « Construite le 28 décembre »).
- UX a manqué un quatrième point. Fichier : `docs/etape-6/message-depart-en-journee.md`, l. 18.
  - Ancien : « Nous avons choisi la correction. Vous pouvez revenir sur ce choix. »
  - Nouveau : « Nous avons construit une correction. Elle n'est pas en ligne, et elle ne partira pas sans votre choix : c'est l'objet du second message. »
  - Décision : D-187, titre (« sauf […] l'adoption de C (point 9) ») et point 9 (« D-102 point 1 ne joue plus » ; « Tant que le porteur n'a pas tranché, la correction du départ ne part pas »). Sans cette retouche, deux messages envoyés coup sur coup disent « nous avons choisi » puis « le choix vous revient » sur « la même correction ».
- Même fichier, l. 32. Ancien : « Une question vous revient : » Nouveau : « Une première question vous revient : ».
- La phrase de remplacement d'UX (R, l. 240). Ancien : « La correction est construite et testée ; elle attend vos réponses. » Nouveau : « La correction est construite ; elle n'est pas en ligne et attend vos réponses. » Raison : « testée » dépasse l'état (complément non joué, passe du Vérificateur due sur la construction, D-187 point 9).
- À ajouter à la reprise du message du point 8 : ses trois faits sont mesurés sur la correction avec délai seule ; « pour D-187 sans délai, ils ne sont pas mesurés à part » (classement, ligne 13). Le début ajouté à la question 2, « (avec ou sans délai) », l'exige.
- La retouche de la dernière ligne proposée par UX (R, l. 7) est compatible, mais elle passe par le même circuit que le reste de ce message : elle n'est pas « la seule retouche ».

**3. La question 1 se lit comme un accord de mise en ligne.** (contradiction interne)
- Fichier : R, l. 171.
- Ancien : « Après la relecture d'Apple, laquelle de ces trois versions du jeu mettons-nous en ligne ? »
- Nouveau : « Laquelle de ces trois versions du jeu retenez-vous pour l'après-relecture d'Apple ? Votre réponse ne met rien en ligne. »
- Décisions : D-187 point 7 (« avec l'« allez-y » du porteur ») ; D-102 point 2. Le message dit lui-même, l. 135 : « Votre réponse ne met rien en ligne. »

**4. « Dès la première seconde après 18h » contredit le message et la règle.** (contradiction interne)
- Fichier : R, l. 173. Ancien : « Le jeu fixe la journée dès la première seconde après 18h, sans date de plus. » Nouveau : « Le jeu fixe la journée dès la première ouverture après 18h, sans attendre les réponses en route et sans date de plus. »
- Fichier : M, l. 31. Ancien : « Le jeu fixe tout dès 18h00 et 1 seconde. » Nouveau : « Le jeu fixe tout dès la première ouverture : ici, à 18h00 et 1 seconde. »
- Décision : D-187 point 4 a (« à la première ouverture à partir de 18h, pas à 18h pile ») ; M, l. 11, le dit déjà ainsi.

**5. La réponse tardive, cercle ouvert à 18h00 et 1 seconde : une option manque.**
- Fichier : M, l. 62. Ancien : « la correction avec délai la perd à coup sûr dans 9 812 situations sur 14 519 ; le code d'avant, dans aucune. » Nouveau : « la correction avec délai la perd à coup sûr dans 9 812 situations sur 14 519 ; la correction sans délai, dans 11 852 ; le code d'avant, dans aucune. »
- Même ajout à M, l. 146 (« R16 · R21, à coup sûr »).
- Source : `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`, l. 207 (non recalculé). Décision : D-187 point 9, « les chiffres […] y sont dus pour chaque option ».

**6. Ce coût manque à la liste de la recommandation, avec son statut.**
- Fichier : M, après l. 128. Ajouter une puce : « quand un cercle s'ouvre seul à 18h00 et 1 seconde, une réponse arrivée après les 21 secondes y est perdue à coup sûr dans 9 812 situations sur 14 519, contre aucune pour le code d'avant ; il n'avait pas pesé ce cas d'abord, et il maintient son jugement ; ».
- Décision : D-187 point 9, « La recommandation de Game design » (« n'avait pas été pesé ; Game design juge qu'il ne change pas sa recommandation ») ; classement, « À 90 secondes ». M, l. 125, annonce « Ce qu'elle coûte, il le dit aussi ».

**7. « Dans tous nos essais » : portée ambiguë, et la borne du zéro manque.**
- Fichier : M, l. 84. Ancien : « Aucune des trois ne respecte vos deux décisions dans tous nos essais : voyez la première ligne du second tableau. » Nouveau : « Sur cette mesure, aucune des trois n'est à zéro : dans une partie de nos essais, vos deux décisions ne sont pas respectées. Voyez la première ligne du second tableau. Quand aucune réponse n'arrive après 18h, les deux corrections sont à zéro. »
- Fichier : R, l. 172, 173 et 174. Ancien : « ne soient pas respectées dans tous nos essais » / « n'est pas respecté dans tous nos essais non plus ». Nouveau : « ne soient pas toujours respectées dans nos essais » / « n'est pas toujours respecté dans nos essais non plus ».
- Décisions : D-187, « Décisions touchées », italique du point 9 (« ne sont pas tenus […] telle que mesurée ») et ligne « tenus » (zéro sans réponse en vol ni tardive, 356 802 journées) ; classement (« sur cette mesure » ; le message « dit le fait ; il n'écrit pas « D-065 n'est pas tenu en ligne » »). L'ancien texte peut se lire « violées à chaque essai ». Pour le code d'avant, la phrase de M, l. 80, porte bien la réserve sur la référence : à garder.

**8. « Quitter un cercle » a déjà un sens dans ces deux messages.** (vocabulaire ; réponse à la question 3)
- Fichiers : M, l. 37, 76 et 118 ; R, l. 172 et 174.
- Ancien : « Un visage quitte ou rejoint un cercle déjà ouvert » ; « aucun visage ne quitte ni ne rejoint un cercle déjà ouvert » ; « son visage peut alors quitter « Famille » » ; « un visage peut quitter un cercle ouvert ».
- Nouveau : « Un visage disparaît d'un cercle déjà ouvert, ou y apparaît » ; « aucun visage n'apparaît ni ne disparaît dans un cercle déjà ouvert » ; « son visage peut alors disparaître de « Famille » » ; « un visage peut disparaître d'un cercle ouvert ».
- Décision : D-187 points 1 et 2 et règle 4 : « quitter un cercle » est le départ d'un membre, et le message du point 8 l'emploie ainsi. La formule de D-187 dit « une manche ouverte » ; en traduisant « manche » par « cercle », le mot « quitter » se heurte au départ. L'option « Le code d'avant » du QCM met les deux sens dans la même phrase.
- Le reste du vocabulaire est fidèle et constant : « la correction avec délai » (C), « la correction sans délai » (D-187 sans délai), « le code d'avant » (nom unique du classement), « le calcul unique » (jamais « la règle »). « Situation » pour une paire et « en cercles » pour (monde, manche) sont sans risque : la définition de M, l. 42 à 44, suit la consigne du classement.

**9. Une unité glisse dans la recommandation.**
- Fichier : M, l. 127. Ancien : « elle laisse plus de cercles sans rien à deviner que le code d'avant (49 783 contre 19 259) ; » Nouveau : « elle laisse un cercle sans rien à deviner dans plus de situations que le code d'avant (49 783 contre 19 259, en cercles) ; ».
- Décision : classement, ligne 8 (« en paires (monde, manche), unité à dire »).

**10. Deux « non » et « encore » qui comparent ce qui ne se compare pas.** (règle de forme ; réponse à la question 4)
- Fichier : M, l. 109. Ancien : « Le code d'avant peut aussi le donner ; la correction sans délai, non. » Nouveau : « Le code d'avant peut aussi le donner. Pour la correction sans délai, nos essais n'en montrent aucun. »
- Fichier : M, l. 107. Ancien : « Avec la correction avec délai, le jeu peut encore refuser d'ouvrir un cercle dans ces secondes, puis le présenter de nouveau. » Nouveau : « Les trois options peuvent refuser d'ouvrir un cercle ; ces nombres ne se comparent pas. Avec la correction avec délai, le jeu peut le refuser dans ces secondes, puis le présenter de nouveau. »
- Fichier : M, l. 150. Ancien : « Refus par version : 7 387 287 · 4 992 562 · 1 538 267, sur 39 427 328 · 31 762 978 · 9 428 747 journées par version. » Nouveau : « Refus par version, une option à la fois : avec délai, 7 387 287 sur 39 427 328 journées ; sans délai, 4 992 562 sur 31 762 978 ; code d'avant, 1 538 267 sur 9 428 747. »
- Décision : classement, règles de forme (« pour une option à la fois ») et ligne 10 ; D-187 point 9 (les trois refusent).
- Le reste des règles de forme est tenu : mondes inventés dits, aucun pourcentage, aucun « souvent / rarement / en général / parfois » ; R17 toujours à côté de R18, noms simples au corps et noms exacts aux renvois (interprétation raisonnable de « sous leurs deux noms », imposée par D-082) ; « 31 712 sur 31 712 » avec sa mention ; les 44 familles aux renvois seulement ; aucun couple au corps ; le chiffre 1 jamais sans le chiffre 4.

**11. L'option « Le code d'avant » ne nomme pas vos règles ; l'option C présente un relevé comme un avis.**
- Fichier : R, l. 174. Ancien : « Le défaut des départs reste (une réponse peut révéler son auteur avant 18h), » Nouveau : « Le défaut des départs reste, contre deux de vos règles (rien ne se révèle avant 18h ; un proche n'est vu qu'une fois par jour), ».
  - Décision : D-187 point 9 (« Chaque option du QCM dit la décision du porteur qu'elle touche (pour le code d'avant, D-010 point 1, et D-174 qui attend) »).
- Fichier : R, l. 172. Ancien : « Selon notre agent des règles du jeu, c'est la seule des trois où aucun visage ne quitte ni ne rejoint un cercle ouvert, et où aucune réponse en route ne se perd si rien ne s'ouvre pendant ces 21 secondes. » Nouveau : « Dans nos essais, c'est la seule des trois qui tient les deux critères retenus par notre agent des règles du jeu : aucun visage n'apparaît ni ne disparaît dans un cercle ouvert, et aucune réponse en route ne se perd si rien ne s'ouvre pendant ces 21 secondes. »
  - Raison : les zéros sont un relevé ; le choix des critères est le jugement (classement, « c'est mon choix »).
- Fichier : R, l. 173. Ancien : « C'est la voie que nous avions écartée : « une perte silencieuse… » » Nouveau : « C'est la voie que nous avions écartée, avec cette raison : « une perte silencieuse, qui grossit avec le jeu ». »
  - Décision : classement, ligne 2 (« se cite comme la raison donnée alors, pas comme une description »). M, l. 92, le fait déjà bien.

**12. Trois retouches de mots.**
- M, l. 90. Ancien : « Notre agent juridique la juge acceptable, sous conditions. » Nouveau : « Notre agent juridique, qui n'est pas avocat, la juge acceptable ; ses cinq conditions sont tenues dans la construction. » Décision : D-187 point 6 (« qui n'est pas avocat ») et point 9 (« C1 à C5 tenus »).
- M, l. 108. Ancien : « Sur une application pas mise à jour, » Nouveau : « Sur une application pas mise à jour, ou une page jamais rechargée, ». Décision : D-188 point 5 ; D-187 point 9 (« les pages Chrome jamais rechargées »).
- M, l. 153. Ancien : « La cinquième voie modifierait D-187 points 5 et 2. » Nouveau : « Une autre voie, laisser bouger une place pas encore montrée, modifierait D-187 points 5 et 2. » Raison : le corps appelle « quatrième voie » l'écran d'attente ; « cinquième » n'y est pas définie.

## Réponses aux six questions, en bref

1. **Décisions.** Aucune n'est modifiée par le texte. Chaque option nomme ce qu'elle touche, sauf le manque du constat 11.
   - Avec délai : D-065 point 1 et D-011, l'arrêt de l'article 13, la donnée de plus, la condition de D-188 : dits, en mots simples.
   - Sans délai : D-065 point 1 et D-011, la voie écartée : dits.
   - Code d'avant : D-065 point 1 et D-011, D-174 : dits ; D-010 point 1 et la règle 3 : dits au corps, pas dans l'option.
   - « Vous avez décidé » pour D-065 point 1 est exact depuis D-069.
2. **Statuts.** Relevé, déduction, hypothèse et non mesuré sont écrits comme tels aux renvois. « Le choix vous revient », « un jugement, pas une décision » et « un raisonnement, pas une mesure » sont fidèles. Écarts : constats 1, 6, 7, 10 et 11.
3. **Vocabulaire.** Fidèle et constant, sauf les constats 8 et 9.
4. **Règles de forme.** Tenues, sauf le constat 10.
5. **Ordre et début ajouté.** Conformes au classement, ligne 13 (« Le même QCM, deuxième question » ; « UX ordonne le QCM en conséquence ») et à D-187 point 9 (« dans le même QCM que le point 8 »). Le début ajouté applique une déduction de Game design « à confirmer par le Vérificateur » : UX le dit, et ce statut doit rester jusqu'à cette confirmation.
6. **Message du point 8.** Ce qu'UX en dit est conforme à D-187 ; il y manque le constat 2.

## Décisions antérieures touchées

Aucune par mes corrections. Elles alignent le texte sur D-187 (points 4 a, 6, 7 et 9), D-188 (points 5 et 10), D-102 point 2 et le classement.

## Limites et doutes

- Je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md` : c'est un écart à mon socle. J'ai lu D-187 et D-188 en entier, D-010, D-011, D-065, D-069, D-082, D-174, le §9, le classement corrigé, le message du point 8 et des extraits des chiffres. D-110 point 3 et D-102 sont cités d'après D-187 et CLAUDE.md.
- Je n'ai pas relu les quatorze lignes de la partie 5 de mon rapport antérieur ; j'ai jugé sur le tableau du classement, qui les reprend.
- Je n'ai pas revérifié tous les nombres ; ceux que j'ai recoupés (R16 à R19, R21, R23, le second tableau) sont exacts.
- Constat 7 : « les deux corrections sont à zéro sans réponse après 18h » vient de D-187 (G2 et le premier chiffre). Je n'ai pas de relevé du chiffre 1 du code d'avant sur ces mondes : ne pas l'étendre à lui.
- À confirmer par l'orchestrateur avant l'envoi, comme UX le demande : que l'application 28 est partie chez Apple, et si le porteur a lu un des quatre anciens pourcentages.
- À tester avec un lecteur à l'aveugle : « disparaît d'un cercle ouvert » se comprend-il sans le mot « manche » ; « situation » se lit-il comme une fréquence.

**Verdict : compatible avec réserves.**
