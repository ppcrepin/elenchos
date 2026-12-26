<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Direction B, Les Petits Papiers : les quatre images clés, le rapport du constructeur

Les quatre images et la planche sont rendues. Je les ai regardées une par une, puis corrigées : les cercles au crayon mordaient sur les jetons H et I. Le contrôle automatique des boîtes de texte ne signale aucun texte qui sorte des zones sûres (y 120 à 1720, x 96 à 984, 30 px au moins). La seule exception est l'heure de la barre d'état, dans le téléphone (point 4 plus bas). Je n'ai rien écrit dans le dépôt (`git status` est vide) et je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.

## Les fichiers

- `(scratchpad) planche-B/planche-B-1.png` : B1, le texte du jour (1080 × 1920)
- `(scratchpad) planche-B/planche-B-2.png` : B2, Deviner
- `(scratchpad) planche-B/planche-B-3.png` : B3, 18h
- `(scratchpad) planche-B/planche-B-4.png` : B4, la fin
- `(scratchpad) planche-B/planche-B.png` : la planche, 1080 × 1984. Elle contient la grille 2 × 2 à demi-taille (1080 × 1920) sous un bandeau « B · Les Petits Papiers » de 64 px, avec les repères B1 à B4 et des joints de 2 px.
- Les sources :
  - `(scratchpad) planche-B/planche-B-rendre.js` (`node planche-B-rendre.js` refait tout) ;
  - `planche-B-1.html` à `planche-B-4.html` et `planche-B-planche.html`, dans le même dossier.
- La police et sa licence :
  - `(scratchpad) planche-B/planche-B-caveat-latin-700-normal.woff2` ;
  - `(scratchpad) planche-B/planche-B-OFL-caveat.txt`.

Réutilisés sans modification : l'écran `1-repondre.png`, les polices du dépôt (Alegreya Sans 400, 700 et italique 400 ; Alegreya italique 500 ; `alegreya-700-grec.ttf`), le logo `elenchos-logo-complet-soir.svg`, et les mentions copiées mot pour mot depuis `ecrans.json`.

## Ce qui vient de l'extérieur

Une seule chose : **Caveat 700**.
- Source : le paquet npm `@fontsource/caveat`, version 6.0.0, pris sur registry.npmjs.org par `npm pack`, sans aucun script lancé.
  - Archive `fontsource-caveat-6.0.0.tgz`, sha256 `dbc4cf8040083f3a75821bccc5a56f42470c0ad447528bd75ac541bbc8721623` ; intégrité npm `sha512-F2+7r93mjaowUUAqIDzuvBhBnp58Tfu1HXWZVerpLK+f5qehEAUOVgeZuIqDxPvfQw2gVgDRUFsu016P8G/0zQ==`.
  - Fichier utilisé : `files/caveat-latin-700-normal.woff2`, sha256 `0a134599e3c3ed3d04a70e548fa19769ff9373987df03d823abb748f5b108635`.
  - Le paquet est rangé à part, dans `(scratchpad) planche-B/telechargement/`.
- Licence : champ npm `license = 'OFL-1.1'`. Le fichier `LICENSE`, recopié en entier, commence ainsi, mot pour mot : « Copyright 2014 The Caveat Project Authors (https://github.com/googlefonts/caveat) / This Font Software is licensed under the SIL Open Font License, Version 1.1. »

Tout le reste est dessiné en CSS et en SVG, sans fichier extérieur :
- la texture de papier ;
- le téléphone ;
- le crayon ;
- les papiers, les jetons et les cercles au crayon.

La texture est un bruit fractal SVG en graphite. Mesurée sur B1, elle s'écarte au plus de 5,3 % de la couleur du papier, et l'assombrit en moyenne d'environ 1 %. Sur B4, des grains couleur lin à 4 %.

## Ce qui s'écarte de la description de la DA, et pourquoi

1. **B2 : les deux autres papiers sont ouverts et montrent « Défavorable » et « Favorable ».** La DA les voulait encore pliés.
   - Pourquoi : au temps 4, le récit demande que les trois avis se lisent, et « Défavorable » est un garde-fou de Juridique.
   - On y lit seulement l'avis, au-dessus du pli, sans la raison. Le pli ne passe sous aucun mot, pour ne jamais faire « barré ».
2. **Le papier central mesure 620 × 300 px au lieu de 680 × 300 (B2, B3).** À 680, il chevauchait de 6 px les jetons M et I, placés là où la DA les met. À 620, il reste 23 px de chaque côté.
3. **B3 : les deux petits papiers ont disparu.** « C'était Inès. » et « Ça alors ! » occupent leur place (y 1300 à 1490). La DA ne les mentionne pas en B3.
4. **Le téléphone de B1.**
   - Je l'ai construit sur le modèle de celui de la vidéo validée, réduit à 600 px de large : corps de 600 × 1068, coins de 91 px, bord de 10 px, en graphite #33302C, la couleur de B.
   - L'écran est affiché sans son en-tête « Aujourd'hui · jeudi », sans sa frise et sans sa barre d'onglets, comme dans la vidéo validée (`scenario.js` les cache). Il commence donc à « Un vrai texte de l'Assemblée nationale · auteur masqué ». Le fichier PNG n'est pas modifié : il est seulement recadré à l'affichage.
   - J'ai ajouté une barre d'état comme dans la vidéo : la pastille noire et l'heure « 12:30 ». Réduite avec le reste, l'heure fait 25 px, sous la règle des 30 px. Je la compte comme un texte de l'écran, au même titre que ses trois lignes (environ 20 px), qui sont du décor selon le récit.
5. **Le crayon.**
   - La pointe est en (728 ; 1726). Le crayon monte à 28° vers le bord droit, qu'il croise vers y 1540 ; environ la moitié de ses 820 px sort du cadre.
   - Le cadre que donne la DA (x 760 à 1140, y 1540 à 1640) ne tient pas avec 28° et un crayon à moitié dehors : il donnerait 200 px de haut, pas 100. Il fallait aussi passer sous le coin du téléphone.
   - Sa pointe descend vers y 1735, sous la limite de 1720. Cette limite vaut pour les textes, et le crayon est un objet.
   - Pas de gomme au bout, car elle serait rose, une couleur interdite.
   - Couleurs : les facettes sont le miel éclairci (#F0CB8C) et le miel assombri (#C59A51), donc la même teinte. Le bois est beige (#E7D3AE et #D9C29A) : c'est ma seule couleur ajoutée, neutre.
6. **« Hugo, sûrement. » est écrit sans guillemets**, comme dans la DA. C'est une écriture à la main. Le récit et la vidéo actuelle l'écrivent avec « ». C'est à trancher.
7. **Les ombres et la lumière.**
   - Le jour : une ombre de contact, plus un décalage de (0 ; 6 px). Le soir : (−48 ; 24 px). Le téléphone : 0 12 px 28 px à 22 %.
   - Le voile miel de B3 vaut 18 % dans le coin haut droit, puis 0 vers le bas à gauche. Il passe sur les objets mais sous les mots, pour ne pas teinter les textes.
8. **Les cercles au crayon** sont des ellipses irrégulières de 4 px, ouvertes, qui dépassent leur point de départ. Celui de I est décalé de 6 px vers la droite pour ne pas toucher le papier central.
9. **La planche fait 1984 px de haut, et non 1920.** Les quatre images à demi-taille remplissent exactement 1080 × 1920, donc le bandeau s'ajoute au-dessus.
10. **B4 reprend exactement les places de `scenario.js`.**
    - Logo en (150 ; 700), 780 × 114 ; ἔλεγχος en haut à 910 ; le sens à 1004 ; « Fait pour l'iPhone. » à 1200, en 40/52, étain du soir.
    - J'ai gardé « Fait pour l'iPhone. ». La DA et la décision en vigueur la gardent, même si le récit propose de la retirer (sa question 3).

## Limites

1. **B3 ne montre pas l'écran réel de la révélation.** Le récit l'exige pour le temps 5, avec « Ton pari : Hugo. » lisible. La description de B3 par la DA ne l'a pas, donc je ne l'ai pas dessiné. C'est un écart entre la DA et le récit, à arbitrer : par exemple, le téléphone pourrait paraître juste avant que le papier se retourne.
2. **Ce sont des images fixes.** Le pliage, le mélange, le retournement et l'allongement des ombres ne sont pas essayés.
3. **Rien n'a été vérifié après passage par une messagerie.** Le risque de bandes sur la texture et sur le voile demeure, comme les traits fins de Caveat après compression.
4. **Caveat est une police.** Dans une vidéo, deux lettres identiques seront dessinées à l'identique : c'est le risque « bon marché » que la DA nomme. La version latine de Caveat n'a pas l'espace fine de « Ça alors ! » : celle d'Alegreya Sans la remplace. Les cercles au crayon sont calculés, pas tracés à la main.
5. **Les contrastes ne sont pas mesurés sur le rendu.** Je me fie à ceux de la DA ; le voile miel ne passe presque pas sous les textes.
6. **Mes lectures.** J'ai lu `CLAUDE.md`, D-148, les deux rapports sources, `LISEZMOI.md` du logo et les passages utiles de `scenario.js` et `video.html`. Je n'ai lu ni `docs/projet.md` ni le reste du journal des décisions.
7. **Aucune relecture n'a eu lieu.** Cohérence et Vérificateur restent à faire.
8. **La planche fait 1080 × 1984.** Les planches A et C peuvent avoir un autre format ; à harmoniser avant de les montrer côte à côte.
