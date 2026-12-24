<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Vérificateur : D-118 et son message

**VERDICT : OK avec corrections.** L'entrée est exacte et ne tranche rien de ce qui revient au porteur. Le message est juste, mais trop long, et l'essentiel (l'exception à son choix, le désaccord) est au milieu.

**NOTE DE CLARTÉ :** entrée 7/10 (dense, mais structurée et utilisable demain par un agent) ; message 6/10 (chaque phrase est claire, mais 47 puces en 12 parties, pour un lecteur qui doit d'abord répondre à trois questions).

## Ce que j'ai vérifié

**Corrections de Cohérence : les 14 de l'entrée et les 7 du message sont faites, sans dégât autour.** Deux écarts, tous deux acceptables :
- Correction 8 : Cohérence demandait de passer la borne sous « À construire », faute de rapport. L'orchestrateur garde « En construction », avec « demandé par l'orchestrateur ; rapport à venir ». Aucun rapport de sixième tour n'existe dans `docs/etape-6/rapports/`. La source est dite : je laisse.
- Correction 12 : « à poser au porteur à part » au lieu de « posées ». C'est mieux que le texte de Cohérence, et conforme à D-116 (« pas encore posée », journal l. 1618).

**Exactitude : rien de faux trouvé sur ce que j'ai contrôlé.**
- Citations vérifiées à la source, toutes exactes :
  - D-102 point 3, D-110 point 3, D-006 point 4 ;
  - D-117 points 3 a, 3 e, 7 a et sa lecture de l'équipe ;
  - D-116 point 2 g (l. 1434) et point 4 a ;
  - la règle 9 (`regles.md`, l. 218) ;
  - N18 (`jeu/CONTRAT.md`, l. 886 à 891 et l. 146) ;
  - Juridique : « une donnée nouvelle… », « une question de jeu… » ;
  - Game design : les deux citations ;
  - Back-end : « mais c'est au porteur de trancher » ;
  - la revue du lot 7 : « 7 jours et presque 24 heures », « pas de régression » ;
  - Direction artistique : « On estompe ce qu'on lit… » ;
  - Cohérence : « Ce sont des mots et du dessin » ;
  - les deux phrases d'UX sur la carte refusée, et la confirmation de Juridique (« effacée »).
- Numéros de point vérifiés, tous justes :
  - D-102 points 1 et 3, D-110 point 3, D-112 points 1 et 3 ;
  - D-114 points 2, 3 et 7 ;
  - D-115 points 3, 6, 10, 16, 18 et 22, et A, B, C ;
  - D-116 points 1 b, 2 c, 2 d, 2 e, 2 g, 4 a, 4 e ;
  - D-117 points 2 a, 2 b, 2 d, 3 a, 3 b, 3 d, 3 e, 6, 7 a, 7 c.
- Chiffres vérifiés :
  - les contrastes de la Direction artistique (6,2 / 7,1 / 2,6 ; 5,3 / 8,1 / 9,5) ;
  - 53 et 30 px, 102 signes, −19 vers +13, −12 vers +23 ;
  - 48, 56 et 70 signes ; 26 px ; −8 / −11 vers +19 / +16 ;
  - 171 px ; 8 et 12 px à la fusion ;
  - le coût de Back-end (dix fichiers, huit tests, trois réécrits, une journée) ;
  - les commits du lot A et du lot 3 cités.
- Le seuil de 660 px (point 6 f) : l'entrée suit la Direction artistique contre la parenthèse d'UX. La maquette le confirme (`aujourdhui-revu-ux-da-2.md`, l. 189).

**Ce qui reste au porteur : rien n'est tranché.**
- Le désaccord du point 3 : trois positions attribuées, « D-118 ne tranche pas », le comportement actuel reste.
- A, B et C de D-115 : dans « Ne décide pas », variantes éteintes.
- D-112 : la ligne imposée est dans « Ne décide pas », mot pour mot (l. 303) : « D-118 ne décide aucune exception à D-112 : chaque écran qui défile encore sera présenté au porteur, un par un. »

**Décisions du porteur touchées : dites justement.** D-006 point 4 par une exception (fond), la règle 9 dans sa lettre, D-014 et D-022 dans le dessin, D-029 non touché de nouveau.

**Lignes rouges, décisions écartées :** rien à signaler, d'après le journal seulement.

## Corrections

### L'entrée (`d118-brouillon.md`)

**1. L. 3 et l. 325 : le statut de relecture est périmé.**
- Ce qui ne va pas : « Cette entrée elle-même n'est pas relue (brouillon). » et « (brouillon, non relu) » seront faux une fois collés.
- Remplacement, l. 3 : « **Relue par Cohérence (`d118-coherence.md`, compatible avec réserves), puis par le Vérificateur (OK avec corrections) ; les corrections des deux sont appliquées.** »
- Remplacement, l. 325 : remplacer « (`message-d118-apres-coup.md`, brouillon, non relu) ; sa version relue prendra place ici » par le texte du message relu, comme D-117 l'a fait.

**2. L. 15 à 18 : la lecture de D-110 point 3 ne dit rien des points 2, 4 et 5.**
- Ce qui ne va pas : D-117 l'avait dit pour ses règles sur le message (journal, l. 1693). Ici, les points 2 et 4 ne sont lus que sous D-102 point 3.
- Ajout, après la l. 16 : « Les points 2 et 4 sont des règles sur les messages, et le point 5 une date notée : ils ne changent ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre (critère de D-115 point 22). Le point 2 touche pourtant un choix du porteur, D-006 point 4 : dit plus bas. »

**3. L. 170 : « que le porteur a lus ».**
- Ce qui ne va pas : aucune source ne dit que le message de D-117 est parti, ni qu'il a été lu. D-117 est du 24 décembre, la même nuit. L'orchestrateur seul le sait.
- Remplacement, sûr dans les deux cas : « **Modifie les mots de D-117 point 3**, que le message de D-117 cite au porteur. »
- Si le message de D-117 n'est pas encore parti : corriger la phrase dans ce message, et retirer la puce du message de D-118 (correction 9).

**4. Point 11 a (l. 271 à 276) : aucun avis de Game design n'est cité pour le prix.**
- Ce qui ne va pas : le choix F vient du rapport de construction (`lot3-tour4-construit.md`, F). Il change ce que le joueur lit (phrase redite, tempérament en retard). D-116 point 4 a disait dans le même cas « UX et Game design non consultés ».
- Ajout, après « Limites écrites… » : « Aucun avis de Game design n'est cité pour ce prix : à lui montrer. »

**5. L. 300 : « les membres en pause comptent dans « seul » » se lit comme un choix.**
- Source : c'est un constat de construction (`lot7-ecrans-phase4-construit.md`, l. 191 ; `lot7-ecrans-phases3-4-revue-code.md`, l. 133).
- Remplacement : « d'après le code, les membres en pause comptent dans « seul » (constat de la revue, non décidé ici) ».

### Le message (`message-d118-apres-coup.md`)

**6. Trop long, et l'essentiel est au milieu.** Oui, il est trop long pour un porteur qui se réveille. Ordre et coupes proposés (numéros de ligne du fichier) :
- L. 5 : inchangée.
- Puis un titre « *À lire en premier* », avec les l. 27 à 30, inchangées.
- Puis « *Un désaccord : une question vous arrivera à part* », l. 33 à 38 (avec la correction 7).
- Puis « *Deux phrases changent* » : l. 18 et 19, puis l. 22 (avec les corrections 8 et 9).
- Puis « *Deviner* » : l. 8 à 11, et les l. 12 à 14 remplacées par une seule : « Trois lignes ne prennent plus de place sur Deviner : « Défi de Marie à finir › » et « Tu as rejoint Famille. » attendent l'écran suivant ; « Rien à deviner dans Amis aujourd'hui. » passe au-dessus du bouton. »
- L. 17 : garder la première phrase, sous « Deviner », et couper la seconde. Elle devient : « Sans réseau, le message ne pousse plus l'écran vers le bas. »
- « *Les réglages* » : l. 41 ; les l. 42 et 43 fondues en « Pour cela, les titres « Compte » et « Cercles » sont partis, et la date où le jeu s'arrête est passée dans « Tes données ». » ; l. 46. Couper les l. 44 et 45.
- « *Le dimanche soir* » : l. 53 et 54, inchangées.
- Couper les l. 23, 24, 49, 50, 57 à 60, et les remplacer par une ligne : « Le reste est plus petit : quelques mots des réglages et de l'écran « Ce lien ne marche plus » ; « Revoir la révélation », qui ne grandit plus le haut de l'écran ; le titre sur deux lignes dans « Ton avis ? » ; « et 3 autres » quand trop de noms ont déjà joué ; le refus d'un compte d'employeur ou d'école, en deux lignes ; la place notée au départ d'un cercle, et son jour, celui de Paris. »
- L. 61 : inchangée, à la suite.
- « *Ce qui défile encore* » : les l. 64 et 65 fondues en « Les coupes de cette nuit sont calculées, pas mesurées. D'après le calcul, il en resterait surtout sur des téléphones Android plus petits que le plus petit iPhone. » ; l. 66 inchangée.
- L. 69 à 72 : inchangées.
- Résultat : environ 30 puces au lieu de 47. Chaque choix reste dit, comme D-102 point 1 le demande.

**7. L. 34 : « Aujourd'hui, il ne voit de Marie… ».**
- Ce qui ne va pas : « Aujourd'hui » est aussi le nom d'un écran du jeu. La phrase se lit de travers.
- Remplacement : « Tel que le jeu est construit, il ne voit de Marie que son visage dans le cercle. »

**8. L. 19 : « C'est celle que cite votre page sur les coupures. »**
- Ce qui ne va pas : la page n'en cite que le début (`coupure-mots-ux.md`, l. 75 : « Les joueurs liront « Elenchos ne répond pas pour l'instant ». »).
- Remplacement : « Votre page sur les coupures en cite le début. Elle sera mise à jour. »

**9. L. 22 : « Vous aviez lu « Pour entrer, … » ».**
- Même doute que la correction 3.
- Remplacement, sûr dans les deux cas : « Le message précédent annonçait « Pour entrer, il faudra une nouvelle invitation. ». »

**10. L. 10 : « Un double toucher ne valide plus une manche par erreur. »**
- Ce qui ne va pas : promesse absolue. La garde dure 0,6 seconde, et le point 9 est « construit, non relu ».
- Remplacement : « Cela évite qu'un double toucher valide une manche par erreur. »

**11. L. 58, si elle est gardée : « tient sur deux lignes, au lieu d'être coupé ».**
- Ce qui ne va pas : le titre est encore coupé au-delà de deux lignes (point 9 h ; `lotA-revue-reponses-ux.md`, l. 96).
- Remplacement : « Le titre rappelé sur « Ton avis ? » a deux lignes, au lieu d'une. »

## Le message et D-082 : ce qui tient

- Aucun code, numéro, sigle ni nom de fichier dans le corps ; les renvois sont à la fin.
- En « vous ». Aucune question.
- L'exception est dite, avec « Vous pouvez la refuser. », dans les mots du message de D-117.
- Le désaccord est nommé, les trois positions sont attribuées, la question est annoncée.
- Rien de faux par rapport à l'entrée, hors les corrections 8, 10 et 11.

## Ce qui est correct, à ne pas retoucher

- Le point 3 en entier : cas, positions, « D-118 ne tranche pas », la note du contrat.
- La ligne imposée de « Ne décide pas », et le rappel de la l. 13.
- Les l. 20 à 22 (D-029, D-006 point 4, D-014 et D-022).
- La l. 24 (« une lecture de l'équipe, pas un fait ») et la l. 65 du message, qui ne dit pas que 360 × 640 est hors de la règle.
- « par exemple « Jusqu'au 30 septembre » », « sept jours au plus, parfois moins », « mesuré, mais pas encore sur un vrai téléphone ».
- « ce qui est rare » (l. 53 du message) et « comme dans les réglages d'un téléphone » (l. 44) : interprétations raisonnables.

## Décisions antérieures touchées par ce rapport

Aucune.

## Limites et doutes

- **Non lus** : `docs/projet.md` et `docs/vision.md`, hors des fichiers permis. Les lignes rouges sont jugées d'après le journal.
- **Non vérifié** :
  - les têtes de branche de la l. 5 de l'entrée, hors lot A, lot B et lot 3 ;
  - les rapports J2 et J3 de Juridique ;
  - les points 6 c, 7 et 11 d à 11 f au-delà de leurs mots ;
  - `docs/etape-6/contenu-test.md` et `mots-etape2.md`.
- **Point 8** : le lot A a construit le repli sans « te », qui tient sur une ligne à 360 de large (286 px sur 296, `lotA-tour3-construit.md`, l. 67). D-116 prévoyait deux lignes pour la phrase gardée. La garder est conforme au journal ; la mesure à 360 de large reste due.
- **Le cas du point 3 ne peut pas arriver avant la réponse du porteur** : rien n'est en ligne, et aucune nouvelle carte n'est prévue pour la sortie. C'est une lecture, pas un fait vérifié.
- **À tester avec de vraies personnes** : rien de neuf ; les essais nommés par les rapports restent dus.
- Aucun fichier modifié. Aucun dossier `a-ne-pas-ouvrir` ouvert. Recherches limitées aux fichiers permis.

Fichiers relus :
- `(scratchpad de la session) d118-brouillon.md`
- `(scratchpad de la session) message-d118-apres-coup.md`
- `(scratchpad de la session) message-d118-avant-coherence.md`
- `docs/etape-6/rapports/d118-coherence.md`
- `docs/decisions.md`
