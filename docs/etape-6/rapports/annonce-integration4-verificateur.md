<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'annonce de la version du dimanche, la note et D-144 : le rapport du Vérificateur

## Verdict

**OK avec corrections.** Une correction compte (la 1) : l'annonce promet l'effacement d'un compte que la réparation ne retrouve pas dans un cas. Les sept autres sont mineures. Rien ne renvoie aux spécialistes.

**Note de clarté : 7 sur 10.** L'annonce se lit d'une traite et chaque partie a un sujet. Elle fait environ 640 mots, pour 440 visés par UX, et dit deux fois le déroulé du dimanche.

## Ce que j'ai vérifié, affirmation par affirmation

| Affirmation | Constat | Preuve |
|---|---|---|
| La tête est `7c6355c` | Confirmé | Journal de l'arbre `integ4` : `a7ac65d` (numéros à 25), puis `7c6355c` (corrections de la revue) |
| Les deux numéros valent 25 | Confirmé dans l'arbre de travail | `jeu/src/serveur/routes/entree.ts` l. 93 ; `revelation.ts` l. 131 |
| « Les deux défauts… partent avec elle » | Tient, par déduction | L'application embarque `public/` (`capacitor.config.json`, `webDir`). Le défaut 1 est levé par le numéro 25 et l'écran sans curseur (revue des numéros, constat 5). Le défaut 2 venait des cinq rangées de l'ancien dessin ; la 25 porte la barre (`public/textes/revelation.js`, « le milieu du cercle », un seul trait) |
| « pour répondre, un écran par étape », nouveau sur l'iPhone | Tient, par déduction | « Répondre en trois écrans » est absent de `077b7c0`, plus récente que la fabrication 24 (`annonce-integration3-frontend.md`, parties 1 et 3 : « L'application iPhone actuelle garde l'ancien défi ») ; présent dans l'arbre (`public/textes/repondre.js` l. 11 à 17) |
| « tout compte créé par le lien… effacé au bout de 30 jours, quoi qu'il fasse » | Vrai pour un compte créé à partir de cette version | Migration 0022, déclencheur (l. 59 à 72) et en-tête, point 2 |
| « Si vous avez déjà créé un compte par ce lien… il sera effacé » | **Faux dans un cas** | Correction 1 |
| « Votre compte n'est pas touché, même si vous ouvrez ce lien en étant connecté » | Confirmé | Rapport du relecteur, cas 6 ; le déclencheur ne marque qu'un joueur provisoire (l. 65) |
| « Ses réponses pouvaient aussi entrer dans les chiffres d'ensemble » | Confirmé ; « chiffres d'ensemble » est une traduction raisonnable de « totaux » | Revue de la réparation, constat 1 ; 0022, l. 95 à 111 |
| Les dates et les jours | Justes | Jour 1 le 22 décembre, donc jours 28 à 30 les 18, 19 et 20 janvier ; 30 décembre plus 21 jours donne le 20 janvier ; le 27 est un dimanche, le 30 un mercredi |
| La phrase du plus petit iPhone | Mot pour mot | `fermer-colle-ux.md`, partie 3 b, l. 66 |
| Filet, fondu, voile, croix | Fidèles | `iphone1-finitions-construit.md`, parties A et B |

## Corrections

**1. Le compte déjà créé par le lien, s'il a déjà quitté son cercle de démonstration (annonce ; compte).**
- Actuel : « Si vous avez déjà créé un compte par ce lien, pour l'essayer, il sera effacé au bout de 30 jours. Votre « allez-y » vaudra aussi pour cet effacement. »
- Proposé :
  « - Si vous avez déjà créé un compte par ce lien, pour l'essayer, il sera effacé 30 jours après sa création. Votre « allez-y » vaudra aussi pour cet effacement.
  - Une exception : si ce compte a déjà quitté son cercle de démonstration, la réparation ne le retrouve pas. Il ne serait pas effacé. Si c'est le cas, dites-le-nous, sans nom ni détail : nous verrons la suite avec vous. »
- Raison : le bloc DO de 0022 (l. 77 à 91) ne marque que les vraies personnes encore dans un cercle de démonstration, ou liées à son lien.
  - L'en-tête le dit (point 4) : « Un relecteur qui a déjà quitté son cercle avant cette migration ne peut plus être retrouvé ».
  - Le rapport du relecteur aussi (« Limites », premier point) : « La suite se décide avec lui ».
  - Seul le porteur sait si un tel compte existe (D-048). Le chemin ne sait pas si le lien est déjà fait (limite 3).
  - « 30 jours après sa création » : le délai court depuis la naissance du premier cercle de démonstration (0022, l. 58), pas depuis la mise en ligne.

**2. « avant 17h » contre « vers 17h » (annonce).**
- Actuel : « Le dimanche 27 : le serveur avant 15h, pour que l'application arrive avant 17h. »
- Proposé : « Le dimanche 27 : le serveur avant 15h, pour que l'application arrive à temps, vers 17h. »
- Raison : l'introduction dit « vers 17h », la ligne suivante « notre message de 17h », le chemin « vers 17h » (partie 1). Une seule heure.

**3. Le cas « déjà répondu » ne dit pas l'envoi (annonce).**
- Actuel : « Si vous avez déjà répondu, dites-le-nous : votre soir de jeu passe au lundi 28. »
- Proposé : « Si vous avez déjà répondu, dites-le-nous : votre soir de jeu passe au lundi 28, et l'envoi à Apple au mardi 29. »
- Raison : la puce suivante donne l'envoi, celle-ci non. Le porteur lit en tête « le lundi 28 au soir ». Le chemin, partie 4 : « vous la jouez lundi, et l'envoi part mardi 29 ».

**4. « doit porter le numéro 25 » contredit la note (annonce).**
- Actuel : « D'ici là, ne lancez aucune fabrication dans GitHub : la nouvelle application doit porter le numéro 25. »
- Proposé : « D'ici là, ne lancez aucune fabrication dans GitHub : le numéro 25 est réservé à la nouvelle application. »
- Raison : la note jointe dit « Si TestFlight donne à la nouvelle version un numéro plus grand, 26 par exemple, rien ne change ». La revue des numéros le confirme (constat 6). Le texte proposé dit la précaution sans faire d'un 26 un échec.

**5. L'installation du lundi après 18h : dire que c'est la même règle (annonce).**
- Actuel : « Cette version ne part pas du dimanche 18h au lundi 18h : c'est le soir de la phrase de la semaine. C'est une règle que nous nous donnons ; vous pouvez la lever. »
- Proposé : « Cette version ne part pas, et la nouvelle application ne s'installe pas, du dimanche 18h au lundi 18h : c'est le soir de la phrase de la semaine. C'est une règle que nous nous donnons ; vous pouvez la lever. »
- Raison : D-144 f est décidé par délégation. La puce « installez-la le lundi 28 après 18h » se lit comme une consigne sans raison. Le porteur doit voir que c'est la même règle, et qu'il peut la lever (D-102 point 1).

**6. Le déroulé du dimanche est dit deux fois (annonce ; facultatif).**
- Actuel : l'introduction (« d'abord le serveur, avant 15h ; puis la nouvelle application… vers 17h »), puis la première puce de « Le moment ».
- Proposé : supprimer la première puce de « Le moment », et écrire dans l'introduction : « d'abord le serveur, avant 15h, pour que l'application arrive à temps ; ». La correction 2 tombe alors.
- Raison : le message doit être le plus court possible (D-082). C'est la seule coupe sans perte.

**7. Les renvois de la note datent d'avant les numéros à 25 (note).**
- Actuel : « lu sur la branche `integration-4`, tête `3d02df2` » ; « `entree.ts`, l. 92 » ; « `revelation.ts`, l. 130 » ; dernière ligne : « À relire par Cohérence et par le Vérificateur. »
- Proposé :
  - « lu sur la branche `integration-4`, tête `3d02df2` ; les deux numéros, écrits à 25 ensuite (`a7ac65d`), relus sur la tête qui part, `7c6355c` » ;
  - l. 93 et l. 131, et recaler les lignes de `connaitDefiArrete` et de `connaitPhraseSansCurseur` ;
  - dernière ligne : « Relue par Cohérence (`rapports/annonce-integration4-coherence.md`) et par le Vérificateur. »
- Raison : sur `3d02df2`, les deux numéros valaient `null` (rapport de Back-end, limite 1). Le renvoi doit nommer le commit où ce que dit la note est vrai. Le corps de la note ne change pas.

**8. D-144 : la relecture et la ligne due au porteur (journal).**
- Actuel : « Sources : … » sans relecture du Vérificateur ; « Dit au porteur après coup, dans l'annonce même : la fenêtre du dimanche… (b) ; le cas où l'application arrive après 17h30 (f) ; … »
- Proposé :
  - ajouter aux sources : « Relu par le Vérificateur (OK avec corrections, appliquées). » ;
  - écrire au point f, si la correction 5 est prise : « dit dans l'annonce comme la même règle, que le porteur peut lever » ;
  - ajouter une ligne, si la correction 1 est prise : « Un compte créé par le lien avant cette version et déjà sorti de son cercle de démonstration n'est pas retrouvé (0022, en-tête, point 4) : dit au porteur dans l'annonce ; la suite se décide avec lui (D-048, D-102 point 3). »
- Raison : fidélité et statut sont bons (voir plus bas). Il manque la trace de cette relecture, et la limite que l'annonce doit maintenant dire.

## D-144 : fidélité, statut, ligne due

- **Fidélité.** Les points a à f reprennent l'écart 3 de Cohérence. Le point f suit son option A (écart 2). La note porte les corrections 4, 5, 6 et 9 de Cohérence : « Nous le jugeons acceptable », « une fois la 25 installée », « près de `pret` », « étendu par D-144 ».
- **Statut.** « Décidé par délégation (D-102 point 1), renversable » : juste. Rien de D-102 point 3 n'est décidé à la place du porteur : l'envoi à Apple reste son geste, l'effacement passe par son « allez-y ».
- **Décisions touchées, dites.** D-119 point 2 a, D-126 point 5 e, D-140 points 1, 2 et 4, D-075 point 2. Aucune n'est modifiée sans le dire.
- **Ligne due au porteur.** Le point b est dit dans l'annonce, avec « vous pouvez la lever ». Le point e viendra avec le message d'envoi, et il doit y être. Le point f est dit, mais sans son statut (correction 5).

## Ce qui reste au porteur

- L'envoi à Apple : dit, « si vous le voulez ». Tenu.
- L'effacement : couvert par un « allez-y » explicite. Tenu, sous réserve de la correction 1.
- Ses comptes : aucune capture ni aucun nombre demandé ; les mots du contrôle viennent avec le message d'envoi, comme le chemin le dit. Tenu.

## Format

- « Vous » partout, « nous » partout.
- Aucun code de décision dans le corps ; les renvois sont à la fin.
- Une idée par phrase, sauf la puce du serveur et du numéro 25, qui se lit bien quand même.
- La question du moment suit l'annonce, après lecture. Je ne l'ai pas vue.

## Ce qui est correct, à ne pas retoucher

- La phrase du plus petit iPhone, seule dans sa puce.
- « Rien n'a été vu sur un vrai iPhone », placée dans la partie iPhone.
- La partie « Les textes » et ses dates.
- Les quatre premières puces de la réparation du relecteur.
- « Votre compte n'est pas touché, même si vous ouvrez ce lien en étant connecté. »
- Le corps de la note : la règle, le contrôle, « Après un retour en arrière », les cinq règles.

## Limites

- **Pas de lecture par git.** Je n'ai que la lecture de fichiers. J'ai lu l'arbre de travail `(copie de l'intégration 4)`, dont le journal dit la tête à `7c6355c` ; je n'ai pas pu prouver que l'arbre est propre. Je n'ai lu ni `38fffe7` ni `5144f10` : ce que j'en dis vient des rapports.
- **« Trois jours de textes » : non vérifié.** Je n'ai rien ouvert sous `jeu/textes/`. Le journal de l'arbre montre une seconde fusion de la branche de travail après `3d02df2`, ce qui va dans le sens du jour 30, sans le prouver. Back-end avait ce doute (limite 2). À confirmer par un compte sur `7c6355c` avant l'envoi : s'il n'y en a que deux, l'annonce (« Trois jours », « jusqu'au 20 janvier », « jusqu'au mercredi 30 ») et la note sont à corriger.
- **« N'a été essayé que dans un navigateur » : non prouvé.** Les rapports lus disent l'essai sur le simulateur « à faire ». Aucun ne dit qu'il n'a pas eu lieu depuis.
- **Les deux défauts et « un écran par étape »** sont établis par déduction, pas par un essai. Le premier vrai essai est la soirée du 27, comme l'annonce le dit.
- **Lecture partielle des sources.** Je n'ai pas lu `decisions.md` en entier, ni `projet.md`, ni `vision.md`. J'ai lu D-102, D-140, D-141 (en partie), D-143 et D-144. Les lignes rouges du §9 et les décisions écartées du §10 ne sont donc pas contrôlées une par une ; rien dans ces trois textes ne touche au jeu ni au portrait, et Cohérence les dit tenues.
- **Circuit.** L'annonce est passée par UX et Cohérence. La puce sur le compte du porteur touche à l'effacement de données : Juridique ne l'a pas relue sous cette forme. La correction 1 reprend une limite déjà écrite par l'auteur de la réparation, elle n'invente rien.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **Avec de vraies personnes.** Le test sur un SE de 2016 avec 3 à 5 personnes (le fondu, la feuille posée sur la carte) reste dû.

Fichiers relus :
- `(scratchpad de la session)/annonce-integ4-jet3.md`
- `(scratchpad de la session)/annonce-integ3-jet8.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/decisions.md` (D-102, D-140, D-141, D-143, D-144)
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/rapports/annonce-integration4-ux.md`
- `docs/etape-6/rapports/annonce-integration4-coherence.md`
- `docs/etape-6/rapports/note-mise-en-ligne-integration4-backend.md`
- `docs/etape-6/rapports/numeros-fabrication-25-revue-de-code.md`
- `docs/etape-6/rapports/relecteur-quitte-construit.md`
- `docs/etape-6/rapports/iphone1-finitions-construit.md`
- `docs/etape-6/rapports/fermer-colle-ux.md` (partie 3 b)
- `docs/etape-6/rapports/annonce-integration3-frontend.md`
- `(copie de l'intégration 4)/jeu/src/base/migrations/0022-relecteurs.sql`
- `(copie de l'intégration 4)/jeu/src/serveur/routes/entree.ts` et `revelation.ts` (les deux constantes)
- `(copie de l'intégration 4)/jeu/public/textes/repondre.js`, `(copie de l'intégration 4)/jeu/public/textes/revelation.js`, `(copie de l'intégration 4)/jeu/capacitor.config.json`
