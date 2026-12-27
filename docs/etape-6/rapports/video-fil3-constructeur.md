<!-- Rapport du constructeur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La vidéo « Pas de politique à table », le milieu rendu lisible : le rapport du constructeur

La vidéo est faite. Elle dure 41,667 s (1250 images), avec la musique. J'ai appliqué le brief et les cinq messages de correction qui ont suivi :
- pas de promesse ;
- ni « Assemblée » ni « loi » à l'écran ;
- aucune position lisible chez un proche, sauf la carte de la chute ;
- « devinée » ;
- 45 s au plus ;
- la mention « Proposition, proches et réponses inventés. » ;
- une proposition en une seule phrase ;
- Mamie qui a voté « Contre ».

Cela m'a pris environ 90 minutes. Rien n'a été écrit dans le dépôt (`git status` est vide).

## Les fichiers
- La vidéo avec musique : `(scratchpad) motion-fil3/motion-fil3-entiere.mp4` (1080 × 1920)
- La muette : `(scratchpad) motion-fil3/motion-fil3-entiere-muette.mp4`
- La copie messagerie, avec le son : `(scratchpad) motion-fil3/motion-fil3-entiere-messagerie.mp4` (720 × 1280)
- Les planches du test : `(scratchpad) spectateur-nouvelle/planche-1.png`, `planche-2.png` et `planche-3.png`, dans le même dossier.
  - Chaque image porte l'heure exacte de la vidéo (images 0, 30, 60…).
  - La recette du brief (`fps=1`) prenait en fait l'image située environ 0,47 s après l'heure écrite. J'ai pris les images à l'heure exacte.
  - La planche 3 n'a que 10 cases : la vidéo s'arrête à 41,7 s.
- Les sources :
  - la page : `(scratchpad) motion-fil3/motion-fil3.html`, fabriquée par `motion-fil3-patch.py` à partir de motion-fil2, qui n'est pas modifié, et du code neuf `motion-fil3-neuf.js` ;
  - le rendu : `motion-fil3-rendre.js` ;
  - le son : `motion-fil3-son.py` ;
  - le choix des raccords de musique : `motion-fil3-raccord2.py`.
- Les segments sans perte (A à D) restent dans le dossier, pour réassembler la vidéo sans tout refaire.

## Le déroulé, avec les mots exacts à l'écran
- **0 à 6,7 s** : l'intro, inchangée.
  - « On parle politique ? », la table se fige, Tonton pousse le pain, la fille se dégonfle.
  - La mention en bas : « Proposition, proches et réponses inventés. », de la première image jusqu'à la fusion dans le logo (vers 37,4 s).
- **6,73 s** : le volet rond s'ouvre sur un gros plan : un téléphone tenu à deux mains.
  - À 6,93 s, la carte arrive à l'écran : « Interdire les écrans pendant les repas, à la cantine. » (une phrase, sur trois lignes de 54 px).
- **7,04 à 9,95 s** : « Chaque jour, une proposition politique. »
  - À 8,85 s, l'échelle paraît : cinq ronds identiques, « Contre » à gauche, « Pour » à droite.
- **10,05 à 18,36 s** : « Chacun vote, chez soi. »
  - **10,05 s** : le doigt de la fille entre et hésite sur le milieu.
  - **11,24 s** : il touche le 4e cran. Une seule marque, la même pour n'importe quelle position.
  - **11,84 s** : l'écran luit, le vote part.
  - **12,45 s** : le téléphone recule.
  - **13,05 s** : coupe chez la fille, une onde. On recule sur les cinq logis. Les cartes à cinq ronds, sans aucune marque, volent vers chacun (13,2 à 14,55 s).
  - **14,84 à 16,65 s** : le gros plan chez Mamie, gardé. Elle regarde sa carte, lève les yeux vers nous, un coin de sa bouche remonte, l'éclat passe. Elle touche sa carte, mais sa position ne se voit pas.
  - Puis Tonton (17,25 s), Papa (17,86 s) et le cousin (18,16 s) touchent leur carte.
- **18,46 à 21,96 s** : « Le lendemain, tu devines : qui a voté quoi ? »
  - **18,46 s** : le téléphone vibre.
  - **19,06 s** : une carte sort, sans nom. Elle porte « Contre », avec la première position marquée.
  - **19,64 s** : la fille regarde Tonton. À 20,25 s, elle pose la carte sous lui. À 20,85 s, elle hoche la tête.
  - **21,46 s** : « 17:59 » paraît sous la ligne de mots.
- **22,06 à 26,30 s** : « À 18h, tout se révèle. »
  - **23,27 s** : « 18:00 », la nuit tombe.
  - **23,99 s**, sur la reprise de la guitare : la carte vole de Tonton jusque chez Mamie et se retourne sur son visage, qui fait un clin d'œil.
  - **24,61 s** : Mamie fait un clin d'œil. À 25,22 s, la fille reste bouche bée. Elle rit à 26,40 s, puis Tonton, elle encore, et le cousin.
- **28,79 à 33,6 s** : le dimanche suivant. Mamie parle la première : « Alors, tu m'as devinée ? » (de 30,0 s à 33,6 s). La table rit.
- **33,6 à 38,4 s** : le portrait, « Et toi, ton portrait se dessine chaque soir. », avec « La précaution » et « L'innovation ». La fusion dans le logo commence à 37,2 s.
- **38,4 à 41,67 s** : la seconde moitié de la fin du logo de motion-fil2 : « Elenchos », « ἔλεγχος », « Mettre à l'épreuve ce qu'on croit savoir. », puis « Fait pour l'iPhone. » (entre 39 et 40 s). Le son s'éteint en fondu.

**Les lectures** (règle : signes ÷ 17 + 0,5 s) :

| Texte | Lu | Minimum demandé |
|---|---|---|
| « Chaque jour, une proposition politique. » | 2,9 s | 2,8 s |
| « Chacun vote, chez soi. » | 8,3 s | 1,8 s |
| « Le lendemain, tu devines : qui a voté quoi ? » | 3,5 s | 3,0 s |
| « À 18h, tout se révèle. » | 4,2 s | 1,8 s |
| La proposition | 5,5 s | 3,6 s |
| Le titre du portrait | environ 4 s | 3,2 s |

Chaque ligne de mots fait 8 mots au plus.

## Ce qui a changé
- **Les mots de chaque étape** :
  - en haut de l'image, entre 150 et 310 px, en 68 px (Alegreya, le ton lin) ;
  - « 17:59 » descend en dessous, à 326 px ;
  - la nuit est recadrée plus bas pour leur faire place ;
  - rien d'important ne passe sous la mention, qui reste à 1528 px, la marge de motion-fil2.
- **Le gros plan du téléphone** est neuf : la proposition, l'échelle à cinq crans de la même couleur, le vote de la fille. Seule la place de la marque change.
- **Les cartes « ? » montrent une échelle à cinq ronds**, sans aucune marque.
- **La réponse sans nom porte « Contre »** et la première position marquée. Elle a été agrandie à 132 × 168 px.
- **La mention** : nouveaux mots, 44 px au lieu de 30, plus claire.
- **Le portrait** a un nouveau titre, en 84 px.
- **La musique** est le son mélangé de motion-fil2, coupé à deux endroits :
  - huit temps (de 3,437 à 8,243 s) sont joués deux fois à 8,243 s ;
  - les huit temps de 33,6 à 38,406 s sont retirés de la fin du logo, pour tenir dans 45 s.
  - Il fallait couper par huit temps : l'harmonie du morceau tourne sur huit temps. Mesurée, la ressemblance aux deux raccords est de 0,95 et 0,99, alors qu'elle n'est que d'environ 0,75 pour une coupe de quatre temps.
  - Après le premier raccord, le geste et le temps restent calés comme dans motion-fil2.

## Les mesures du son (volumedetect)
- **La vidéo avec musique** : moyenne −18,5 dB, pic −6,4 dB. C'est −16,3 LUFS, avec une crête à −6,4 dBFS. motion-fil2 était à −18,0 dB de moyenne et −6,4 dB de pic.
- **La copie messagerie** : elle a du son, à −19,0 dB de moyenne et −7,0 dB de pic. Je l'ai baissée de 0,5 dB, parce qu'un premier encodage montait à −5,5 dB.
- **La muette** : −91 dB, comme il se doit.

## Ce que je n'ai pas pu faire, ou pas vérifié
- **Je n'ai regardé que des images fixes**, environ 70, jamais la vidéo à vitesse réelle.
- **Je n'ai pas écouté les deux raccords de musique.** Je les ai choisis par la mesure de l'harmonie.
- Je n'ai pas relancé les contrôles automatiques de motion-fil2 : la moustache, le recouvrement des ronds, le plus long moment sans geste.
- Cohérence et le Vérificateur n'ont rien relu.

## Limites
- **La fin du logo saute** : à 38,4 s, « ἔλεγχος » et « Mettre à l'épreuve… » apparaissent d'un coup au lieu de s'écrire l'un après l'autre. C'est le prix des 45 s. Garder la fin entière ferait 46,5 s.
- **La phrase d'exemple n'est pas celle du brief.** Il proposait « Les écrans seraient interdits pendant les repas, dans les cantines. » ; j'ai écrit « Interdire les écrans pendant les repas, à la cantine. », plus courte, pour tenir en une phrase lisible. Il reste à vérifier qu'elle ne ressemble à aucun texte du jeu. Game design doit aussi relire « Mamie vote Contre ».
- **Les mots de l'échelle** sont « Contre » et « Pour », comme dans le brief. Le jeu, lui, parle de « Défavorable », « Neutre » et « Favorable » : il faut trancher.
- **« Le lendemain » n'est dit que par les mots.** L'image reste dans la même nuit.
- **Les cinq ronds des petites cartes sont tout petits en plan large**, environ 12 px. On ne les lit bien qu'au gros plan de Mamie.
- **Deux recouvrements de passage** : la mention passe sur le bord de la pièce de Mamie pendant son gros plan, et sur la table de la fille pendant un recul de caméra, vers 17 s.
- **La fille vote au 4e cran, à la vue de tous**, comme le permettait la correction.
- **Les gestes posés pendant le gros plan du téléphone** n'ont pas été relus par la Direction artistique.
