<!-- Rapport de Cohérence (relecture de la vidéo, version 1), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Relecture de la vidéo, version 1 (Cohérence)

## 1. Réponse

**Verdict : OK avec corrections** (dans mon format : compatible avec réserves). Une seule correction est bloquante, et c'est un défaut d'image, pas de fond. Aucune décision n'est modifiée sans le dire, aucune ligne rouge n'est franchie, la promesse est exacte.

### Corrections, de la plus grave à la plus légère

**1. Bloquante. Une carte sombre parasite reste posée sur l'écran Deviner, de 29,6 s à environ 36,2 s.**
- Ce qu'on voit (`cle-32.00.png`, vignettes 30 s à 35 s de `planche-2.png`) : une carte face cachée, en x 488-592, y 884-1027. Elle colle au visage d'Inès sur la carte 1 et mord sur le haut de la carte 2.
- Pourquoi c'est grave :
  - elle contredit la fiche, partie 4 : « la question, la règle et les trois cartes sont entières » ;
  - Inès est justement la bonne réponse de la carte 1 : un novice peut y lire un indice, ou une carte « posée sur Inès » ;
  - ce geste n'existe pas dans la 1.0.
- Cause probable, lue dans `/home/user/elenchos/jeu/outils/video/scenario.js` sans l'exécuter : `pliage(t)` (ligne 463) tourne tant que le téléphone est visible. Le calque `C.b` garde « 4-raison-choisie » jusqu'à ce qu'il reçoive « 6-deviner-hugo » (36,23 s). La carte du pliage est donc redessinée dès que le téléphone revient, à 29,6 s.
- Correction : borner le pliage au plan 4. En tête de `pliage(t)` : `if (t >= 23.77) { poser(carteJeu, 0); return; }`. Puis re-rendre et contrôler les images de 29,6 s à 36,3 s.

**2. Fiche, partie 6 (« Limites ») : dire ce que la vidéo ne montre pas de la révélation.**
- Écart : le plan 10 est coupé (arbitrage 3 du premier tour), mais la fiche ne le dit nulle part. Le tableau saute de 9 à 11 sans explication.
- Sources : `produit.md` §5, « Révélation de 18h » (attributions, puis le vote et l'avis du cercle, puis les auteurs) ; `vision.md` (« à 18h, on apprend ce qu'elle a voté ») ; D-075, point 1 (les titres du dimanche sont dans la 1.0).
- Correction, à ajouter en partie 6 : « La vidéo ne montre ni le vote de l'Assemblée, ni les auteurs, ni l'avis du cercle, ni les titres du dimanche : le plan 10 a été coupé (arbitrage 3 du premier tour). Elle ne dit rien de faux, elle s'arrête à la première carte. » Une ligne équivalente va au porteur à la livraison, avec les prénoms et le portrait (arbitrage 19).

**3. Fiche, arbitrage 9 : statut de l'icône.**
- Livrable : « l'icône du jour de l'application ».
- Sources : D-050 (« Restent des propositions, à confirmer à l'étape 6 : l'icône « jour » par défaut ») ; `jeu/DECISIONS-TECHNIQUES.md`, ligne 97 (« provisoire, à confirmer par la Direction artistique »).
- Correction : « l'icône « jour », celle que la 1.0 utilise à titre provisoire (D-050 : à confirmer) ». Rien à changer à l'image.

**4. Fiche, partie 5 : « et rien d'autre » est faux à la lettre.**
- La partie 4 dit que « Famille » et « Hier : … · Relire » sont hors de vue dans Deviner.
- Correction : ajouter en partie 5 « Dans Deviner, « Famille » et « Hier : … · Relire » ne sont pas retirés : ils sont hors de vue, l'écran étant montré défilé. »

**5. Fiche, partie 1 : l'étiquette.**
- Livrable : « du plan 3 au plan 9 : elle entre et sort avec lui ». Or le téléphone, donc l'étiquette, est absent de 23,77 s à 29,6 s (plans 5 et début du 6).
- Correction : « sur tous les plans où le téléphone est à l'image (plans 3-4 et 6 à 9) ».
- Sur le fond, c'est conforme : les cartes de la table ne portent aucun mot du texte.

**6. Hors vidéo, toujours pas fait (correction 26 du premier tour).**
- `/home/user/elenchos/docs/identite/logo/LISEZMOI.md`, lignes 3 et 11, dit encore « Dessin final proposé, à valider par le porteur » et « proposition de l'équipe ». D-050 a validé.
- À corriger à part, sans bloquer la vidéo.

### Ce que j'ai vérifié et qui est exact

**La promesse (D-002).**
- Mot pour mot, ponctuation comprise, aux plans 12 et 13 (`cle-66.00.png`).
- Une seule couleur, « a pensé ça » sur une même ligne.
- La phrase 2 est sur trois lignes à 72 px, contre « deux lignes au plus » de ma correction 13 : l'écart est dit et justifié (fiche, arbitrage 3).

**Le rendez-vous de 18h.**
- La notification est la forme validée par D-014, mot pour mot (`cle-41.50.png`). Aucun « la table est mise ».
- « À 18h, le cercle découvre qui avait dit quoi. » vient de D-049.

**La chronologie (C-006, lecture A, D-010).**
- Réponse à 12:30, Deviner « le lendemain » à 08:10, révélation à 18h le même jour : c'est exact.
- « La révélation d'hier » désigne bien le texte répondu la veille.
- L'ordre « tu réponds, puis tu devines » suit `vision.md`.

**Deviner.**
- Trois cartes, jamais la sienne : la réponse de « Toi » (Favorable, « Moins de camionnettes… ») n'y est pas.
- La carte à raison cachée vient en dernier (D-038).
- La règle du jumeau est visible (D-024), ainsi que « Une fois validé, tu ne peux plus changer. » (D-052).
- Hugo se grise sur les cartes 2 et 3 après le pari : chaque visage une fois.
- Sur la table, seules les trois cartes des proches se mélangent.

**La révélation (`cle-48.80.png`).**
- Rond « ? » du jeu, « Ton pari : Hugo. », « C'était Inès. », « Ça alors ! ».
- Aucun toucher sur « Suivant ».
- Palette du soir et une seule lampe (D-012). Sur la table du plan 11, la lueur arrive après la sortie du téléphone : jamais deux lueurs.

**Qui voit quoi, et les lignes rouges (§9).**
- « Tes réponses restent entre vous. » est fidèle à `vision.md` (« rien ne sort du cercle »).
- Les quatre cartes sont face cachée au plan 11 (`cle-53.50.png`) : aucun désaccord mis en scène.
- Aucun chiffre, aucun classement, aucune couleur par position, une seule teinte.
- Aucun député, aucun groupe, pas le mot « sondage », rien sur la campagne (D-076, point 2).

**L'App Store et Android.**
- Aucune promesse de sortie, aucune date.
- « Fait pour l'iPhone. » est la seule ligne ; le téléphone dessiné est un iPhone. Rien ne laisse croire à une version Android (D-054, D-083).

**Le texte inventé.**
- L'étiquette est là dès la première image où l'écran se lit (vignette 9 s) et reste au plan 8.
- La mention de l'IA et « · auteur masqué » sont visibles (D-044).
- `ecrans-video.ts` n'utilise que T01 et ne lit rien du lot caché.

**Le logo.**
- Version soir, une seule paire de guillemets (D-050). Pas de logo à l'ouverture, aucun visage à côté.

### Corrections de `video-coherence-1.md`

- **Faites** : 1 à 5, 7 à 12, 14 à 24.
- **Abandons dits et justifiés** :
  - 13, pour la promesse : trois lignes (fiche, arbitrage 3) ;
  - 16, pour les onglets : retirés (arbitrage 13 du premier tour, sur l'avis du Vérificateur) ;
  - « 18:00 » dans la barre d'état du plan 8 : aucune heure (fiche, arbitrage 4).
- **Sans objet** : 6 et 25.
- **Non faite** : 26, hors vidéo (correction 6 ci-dessus).

### Vocabulaire

- « Raison » dans « Tu donnes ton avis, et ta raison. » : ma définition signale ce glissement, mais c'est le mot du produit depuis D-010 (« Aucune de ces raisons », « raison cachée ») et celui de `vision.md` (« Sa raison »). Je le laisse.
- « Avis », « cercle », « révélation », « pari », « légende » : conformes.

### Hors sources

Hypothèses raisonnables, rien d'inventé sur le projet :
- le « ? » de l'accroche ;
- « famille ou amis » ;
- « jeudi », 12:30 et 08:10 ;
- le cercle nommé « Famille » ;
- l'ellipse du plan 7 : un seul pari, « Valider » jamais touché, et pourtant « Ton pari : Hugo. » le soir.

## 2. Décisions antérieures touchées

Aucune décision du porteur n'est modifiée.

Ce que la fiche change, elle le dit :
- des arbitrages d'équipe du premier tour (heure du plan 8, lignes de la promesse) ;
- un réglage de la 1.0 pour la vidéo seule (le rond se retourne en 600 ms au lieu de 450, textes agrandis).

Deux points ne sont pas dits et sont à corriger dans la fiche :
- le statut « à confirmer » de l'icône (D-050) : correction 3 ;
- la coupe du vote, des auteurs et de l'avis du cercle (`produit.md` §5, D-025) : correction 2.

## 3. Limites et doutes

- **Modèle.** D-071 fixe la relecture sur le modèle de relecture. Cette passe a tourné sur le modèle de relecture. À l'orchestrateur de dire si elle compte, comme au premier tour.
- **Images fixes.** Je n'ai pas jugé le mouvement : le pliage, le mélange, le retournement (jamais de « ? » à l'envers ?), la sortie de la lampe, le rythme. Je n'ai pas vu d'image entre 22,95 s et 24,60 s, là où la carte du pliage et la table se relaient.
- **Correction 1.** La cause est lue dans le code, pas exécutée. La fin exacte du défaut (vers 36,2 s) est à constater au re-rendu.
- **Les trois points en haut de la révélation.** Je n'ai pas vérifié que la 1.0 les affiche ainsi pour cette manche (doute 5 d'UX). Ils sortent de l'application elle-même, donc c'est probable.
- **« Aucun fichier de l'application n'est modifié ».** Je n'ai pas pu le contrôler : je n'ai pas accès à l'historique.
- **`produit.md`.** Lu par recherches ciblées (révélation, message de 18h), pas en entier.
- **« Fait pour l'iPhone. »** Le nom ressemble à celui d'un programme de licence d'Apple (doute 7 d'UX). Sans conséquence pour la famille ; à revoir si la vidéo circule plus loin.
- **À tester avec la famille** :
  - l'étiquette « Texte inventé » sous « un vrai texte » ;
  - la promesse lue après qu'on a vu donner un avis ;
  - « Tes réponses restent entre vous. » : comprend-on « seulement le cercle » ?

Fichiers relus :
- `/home/user/elenchos/docs/etape-6/video-fabrication.md`
- `/home/user/elenchos/jeu/outils/video/scenario.js`
- `/home/user/elenchos/docs/etape-6/rapports/video-coherence-1.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-verification-1.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-arbitrages-orchestrateur.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-decoupage.md` (en partie)
- `/home/user/elenchos/docs/decisions.md`
- `/home/user/elenchos/docs/vision.md`
- les quatre planches et six images clés de `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v1/`

Non ouverts : `video-charte-ajout.md`, `video-charte-visuelle.md`, `video-scenario.md`, `docs/projet.md`.
