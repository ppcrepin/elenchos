<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Direction C, Contrepoint : les quatre images clés, le rapport du constructeur

Les quatre images et la planche sont dessinées. Je les ai regardées une par une. Rien ne déborde : les textes hors téléphone tiennent entre x 96 et 984 et entre y 120 et 1720, et aucun n'a moins de 30 px. Je n'ai rien écrit dans le dépôt (`git status` vide). Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, ni `jeu/textes/`, ni `docs/essai/`.

## Les fichiers

- `(scratchpad) planche-C/planche-C-1.png` : le texte du jour.
- `(scratchpad) planche-C/planche-C-2.png` : Deviner.
- `(scratchpad) planche-C/planche-C-3.png` : 18h.
- `(scratchpad) planche-C/planche-C-4.png` : la fin.
- `(scratchpad) planche-C/planche-C.png` : les quatre réduites de moitié, en grille 2 × 2 de 1080 × 1920.
- Le script qui refait tout : `(scratchpad) planche-C/planche-C-rendre.js` (`node planche-C-rendre.js`).
- Les pages HTML : `(scratchpad) planche-C/planche-C-1.html` à `planche-C-4.html`, et `planche-C.html` pour la grille.
- Le relevé des positions des textes et des polices chargées : `(scratchpad) planche-C/planche-C-controle.txt`.

Ce qui est réutilisé sans modification :
- l'écran `1-repondre.png` ;
- les polices de `jeu/public/polices/` et `alegreya-700-grec.ttf` ;
- le logo `docs/identite/logo/svg/elenchos-logo-complet-soir.svg` ;
- les mentions, prises dans `ecrans.json` (clé « video »).

## Ce qui vient de l'extérieur

- **Ce que c'est :** Alegreya Sans 800 et 900, en woff2, dans les sous-ensembles latin et latin étendu.
- **Où je l'ai pris :** le paquet npm `@fontsource/alegreya-sans`, version 6.0.0, à l'adresse `https://registry.npmjs.org/@fontsource/alegreya-sans/-/alegreya-sans-6.0.0.tgz`.
- **Empreinte vérifiée :** elle est égale à celle annoncée par le registre, `sha512-+HagFmZWHBMlJZOAxfVX1iSoqzj+ihSvZwKOr2+qo1Z3rkgBPQ4HJwW1TSflBWZ9kkaTl3C6byodlB/zKXk5eA==`.
- **Licence :** le paquet déclare `"license": "OFL-1.1"`. Son fichier LICENSE commence ainsi, mot pour mot : « Copyright 2013 The Alegreya Sans Project Authors (https://github.com/huertatipografica/Alegreya-Sans) / This Font Software is licensed under the SIL Open Font License, Version 1.1. »
- **Licence recopiée :** `(scratchpad) planche-C/polices/planche-C-OFL-alegreya-sans.txt`. Ce texte est identique, octet pour octet, à `jeu/public/polices/OFL-alegreyasans.txt`, déjà dans le dépôt.
- **Fichiers gardés**, dans `(scratchpad) planche-C/polices/` :
  - `planche-C-alegreya-sans-latin-800.woff2`
  - `planche-C-alegreya-sans-latin-ext-800.woff2`
  - `planche-C-alegreya-sans-latin-900.woff2`
  - `planche-C-alegreya-sans-latin-ext-900.woff2`
- **Où est le reste :** le paquet brut et son contenu sont dans `telechargement-fontsource/` et `telechargement-extrait/`, à part du script. Le paquet n'a pas été installé : il a été seulement décompressé, et aucun de ses scripts n'a tourné.
- **Un fait que la Direction artistique notait comme à vérifier :** le paquet contient aussi le grec étendu en 800 et 900. C ne s'en sert pas.

## Ce qui s'écarte de la description de la Direction artistique, et pourquoi

1. **C2 : « « Hugo, sûrement. » » est 50 px plus bas que prévu.**
   - La description le place de y 1070 à 1130, alignée à droite. La ligne de H, épaisse de 6 px, passe à y 1100 : elle aurait traversé le milieu des mots, et on les aurait lus comme barrés.
   - Je l'ai posée sous la ligne, de y 1120 à 1180, toujours calée à droite sur x 984.
   - La règle que j'en tire : les mots s'écrivent sous la ligne, comme les paroles sous la portée d'une partition. J'ai appliqué la même règle en C3.
2. **C3 : « C'était Inès. » et « Ça alors ! » sont plus bas que prévu.**
   - Prévu : de y 1180 à 1280 et de y 1300 à 1370. La ligne de I, à y 1340, aurait coupé « Ça alors ! ».
   - Les lignes devaient rester à leur place de C2, pour que l'image de 18h se forme sur celle de Deviner. J'ai donc déplacé les mots sous la ligne de I : « C'était Inès. » de y 1388 à 1488 et « Ça alors ! » de y 1508 à 1578, toujours à partir de x 340.
   - Le rond de 200 px est sur la ligne de I, de x 96 à 296, centré sur y 1340. La ligne reprend à x 320, après le rond.
   - Les ronds de M et de H prennent l'étain du soir, anneau et lettre : la description ne disait rien de leur couleur la nuit.
3. **C1 : dans le téléphone, l'écran du jeu est montré coupé en haut et en bas.**
   - La description donne au téléphone 560 × 1020 px. L'écran complet du jeu est plus haut que large dans un autre rapport (1179 × 2478) : il n'y entrerait pas en entier.
   - J'ai repris le cadrage de la vidéo déjà validée, qui cache déjà l'en-tête, la frise et la barre d'onglets. On voit donc l'image de « Un vrai texte de l'Assemblée nationale · auteur masqué » jusqu'à « Suivant ». Le titre se lit, les trois lignes sont là.
   - La forme du téléphone reprend celle de la vidéo validée, réduite à 0,688. Je l'ai fait en encre, sans ombre, et sans l'heure : à cette taille, elle aurait eu moins de 30 px.
4. **C2 : une ombre légère sous la carte.** Une carte blanche sur le fond blanc #FAF9F6 ne se voyait pas. J'ai repris l'ombre de la carte du jeu. Les guillemets « » de la raison sont ceux de l'application.
5. **La planche n'a pas de bandeau de titre.** Les quatre images, réduites exactement de moitié, remplissent déjà les 1080 × 1920. Un filet gris de 2 px sépare les images, posé sur leurs bords, où il n'y a rien.

## Limites

- **La ligne de C1 ne porte personne.** La règle de la direction dit qu'une ligne porte toujours une personne, or la ligne sous « de loi. » n'en porte aucune. Je l'ai dessinée comme décrite : c'est à la Direction artistique de trancher.
- **« « Hugo, sûrement. » » pourrait se lire comme une phrase de Hugo.** Elle est posée sur sa ligne, alors que c'est ton pari. C'est un risque de sens, à tester.
- **Ces images ne remplissent pas trois demandes du récit de Game design :**
  - l'écran réel de la révélation et « Ton pari : Hugo. » au temps 18h ;
  - les trois cartes lisibles dans Deviner, dont « Défavorable », un garde-fou de Juridique ;
  - « Fait pour l'iPhone. ».
  Je suis la description de la Direction artistique. Pour la dernière ligne, rien n'est tranché : le récit propose de la retirer, et la question n'a pas encore été posée au porteur. La vidéo entière devra montrer les écrans réels.
- **Les lignes grises de M et de I sont très pâles** : contraste de 1,54:1 sur le blanc. Elles risquent de s'effacer après la compression de la messagerie. À contrôler sur un vrai téléphone. Les contrastes des textes, calculés sur les codes rendus, sont ceux de la Direction artistique (de 6,3:1 à 17,9:1).
- **Dans le téléphone de C1, les textes de l'écran font moins de 30 px.** C'est inévitable à 560 px de large, et c'était déjà le cas dans la vidéo validée. Le titre se lit ; les trois lignes servent de décor, comme le récit le prévoit.
- **Ce sont des images fixes.** Je n'ai vérifié ni le mouvement (le glissement de 24 px, le passage à la nuit en 0,8 s), ni la musique.
