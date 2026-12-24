# La vidéo avec la barre en cinq nuances : ce qui est fait

*Recopié par l'orchestrateur, d'après le rapport de Front-end du 24 décembre 2026. Relu depuis par la Direction artistique, Cohérence, Juridique et le Vérificateur. Le texte ci-dessous est laissé tel quel. Ses corrections sont dans `video-barre-coherence.md` (partie 2, point 8 ; parties 3 et 6) : « De 0 à 49,57 s » et non 50,00 ; l'étiquette est confirmée par Juridique ; la Direction artistique a vu les tailles ; l'écoute du porteur vient de D-085 point 5, pas de D-090 point 3, et se place après le circuit ; la règle « signes ÷ 17 » est une décision (D-085 point 1).*

*Front-end, 24 décembre 2026. Non relu par Cohérence ni par le Vérificateur. Personne n'a écouté le montage final : les chiffres sur la musique sont des mesures, pas une écoute.*

## 1. Le fichier

`(scratchpad de la session) video-cercle/elenchos-decouverte-barre.mp4`

- **Durée : 69,800 s**, soit 2 094 images. La vidéo livrée durait 61,80 s : c'est 8,00 s de plus.
- **Image** : 1080 × 1920, 30 images/s, H.264 High, 4:2:0, couleurs BT.709 marquées. **Son** : AAC 192 kb/s, 48 kHz, stéréo. Lecture immédiate (faststart).
- **Taille** : 10,1 Mo (10 076 987 octets). md5 `cc5bba1cd23e785a580ce8bbbbd1ea21`.
- **Niveau** : -16,0 LUFS intégrés, crête vraie à -5,7 dB, plage de 7,9 LU.
- **La chaîne est celle de la version 3 « Lumen »**, sans autre changement :
  1. `ecrans-video.ts` construit les écrans ;
  2. `monter-musique-lumen.py` monte la musique, avec `--retournement 46.433 --logo 61.067 --fin 69.8 --coupe2 114.439:130.26` ;
  3. `rendre.ts --version cercle --musique …` fait le rendu. Le niveau est réglé par un gain fixe (+2,9 dB), puis passe par le même limiteur. Le rendu a pris 287 s, au premier plan.
- **La musique est celle de l'extrait « deux mesures »** que le porteur a choisi. Avant le gain, le fichier est identique à l'octet au montage dont l'extrait a été tiré (md5 `2e69f25e…`). Le gain est de +2,9 dB, contre +3,2 dB pour l'extrait : la vidéo est 0,3 dB plus douce que ce qu'il a entendu.

**Images de contrôle**, dans le même dossier `…/scratchpad/video-cercle/` :
- `frontend-barre-images/image-056.00.png` : la barre entière, image fixe ;
- `frontend-planche-mp4.png` : six images tirées du MP4, de 49,9 à 57,9 s ;
- `frontend-planche-fin.png` : la fin ;
- `frontend-comparaison-018.png` : à 18 s, la vidéo livrée à gauche, et à droite l'écran d'attente tel qu'il est aujourd'hui dans l'application (partie 4, point 6).

## 2. Le découpage

**De 0 à 50,00 s, rien ne change.** Les images 0 à 1 487 sont identiques à la vidéo livrée : au moins 68,5 dB d'écart mesuré, soit la seule trace de l'encodage. Une seule différence : de 49,60 à 49,67 s, l'étiquette ne suit plus le téléphone qui sort.

**Le plan 10, l'avis du cercle**, de 50,00 à 58,00 s, suit le découpage d'UX (`rapports/video-avis-cercle-plan-8-secondes-ux.md`) :

| Moment | Temps (s) [image] | Geste |
|---|---|---|
| Le téléphone sort (inchangé) | 49,53 → 50,00 [1486 → 1500] | — |
| « Et l'avis du cercle. » entre | 49,77 [1493] | celui des légendes : 400 ms, montée de 16 px |
| **Premier temps** : la barre, son lit, son trait et « le milieu du cercle » | 50,13 [1504] → pleins à 50,43 [1513] | fondu de 300 ms, sur place |
| Immobile | 50,43 → 54,40 | — |
| **Second temps** : « entre Défavorable et Favorable » sous le trait | 54,40 [1632] → 54,60 [1638] | fondu de 200 ms, sur place |
| Immobile | 54,60 → 57,75 | — |
| Tout sort : la légende, la barre, le nom et l'étiquette | 57,75 → 58,00 [1733 → 1740] | fondu de 250 ms |

**Après 58,00 s**, tout est décalé de 240 images, sans autre changement. Les images de 58,00 à 69,80 s sont celles de la vidéo livrée de 50,00 à 61,80 s (55,8 dB en moyenne, l'écart de l'encodage) :
- « Tes réponses restent entre vous. » à 58,00 [1740] ;
- la table du soir à 58,20 [1746] ;
- la lampe s'éteint de 60,20 à 60,80 [1806 → 1824] ;
- le logo à 61,07 [1832] ;
- ἔλεγχος à 62,57 [1877] ;
- le sens à 63,57 [1907] ;
- « Fait pour l'iPhone. » à 67,20 [2016] ;
- la fin à 69,80 [2094].

**Le dessin de la barre** : celui des images validées, en grand, seul, sur le fond du soir.
- **Les cinq nuances** de D-130, la plus foncée à gauche :
  - Très défavorable #9A7640 ;
  - Défavorable #B38A48 ;
  - Neutre #CD9F51 ;
  - Favorable #E9B45A ;
  - Très favorable #F2CF8E.
- **La géométrie est celle du jeu**, à l'échelle de la piste du portrait (x 160 à 920, la largeur choisie par UX), soit ×2,22. Cela donne :
  - une barre de 62 px de haut, de y 916 à 978, aux coins de 16 px ;
  - des fentes de 4 px et un lit #1C1612 de 4 px, les 2 px du jeu à cette échelle ;
  - un trait de 4 px en encre, avec un liseré de 2 px couleur du fond, qui dépasse de 11 px ;
  - 16 px entre la barre et ses mots.
- **Les mots** ont, sur un téléphone qui affiche la vidéo en largeur, à peu près la taille de ceux du jeu :
  - « le milieu du cercle » en 36 px, en étain ;
  - le nom en gras 44 px, en encre.
- **Ni légende des nuances, ni dessin, ni la phrase « Ton cercle… »**, ni « contre » ni « pour ».
- **Les données sont calculées par les règles du jeu**, jamais recopiées : `avisDuCercle` sur les quatre réponses du téléphone. Les noms des positions sont ceux de l'application (`public/textes/commun.js`).

**Le cas montré est celui de ma préparation, gardé** : quatre réponses, une par personne ([1, 1, 0, 1, 1]). Il colle à la nouvelle barre :
- quatre des cinq nuances se voient, dans l'ordre du foncé au clair ;
- Neutre, absent, ne prend aucune place ;
- le trait tombe exactement dans la fente entre Défavorable et Favorable (x 538 à 542). C'est le cas « coupés en deux » des images validées, et le nom dit « entre Défavorable et Favorable » ;
- ce sont les réponses que le téléphone a montrées : Toi Favorable, Inès Très favorable, la carte 2 Défavorable, la carte 3 Très défavorable.

## 3. Les mesures

**Le temps de lecture de chaque texte.** Les règles sont celles d'UX : pour les légendes, signes ÷ 17, plus 0,5 s ; pour les textes du téléphone et de la fin, signes ÷ 15, plus 0,5 s. Le temps lisible va de la fin de l'entrée au début de la sortie. Table complète : `…/video-cercle/frontend-temps-de-lecture.txt`.

| Texte | Signes | Règle | Lisible | Écart |
|---|---|---|---|---|
| « Et l'avis du cercle. » (nouveau) | 20 | 1,68 s | 7,58 s (50,17 → 57,75) | +5,91 |
| « le milieu du cercle » (nouveau) | 19 | 1,62 s | 7,32 s (50,43 → 57,75) | +5,70 |
| « entre Défavorable et Favorable » (nouveau) | 30 | 2,26 s | 3,15 s (54,60 → 57,75) | +0,89 |
| La légende et « le milieu du cercle », lus à la suite avant le nom | 39 | 2,79 s | 4,23 s (50,17 → 54,40) | +1,44 |
| L'étiquette « Proches et réponses inventés. » | 29 | 2,43 s | 47,88 s (9,87 → 57,75) | — |
| **Titre du texte des loyers** | 46 | 3,57 s | 2,97 s | **-0,60** |
| **Raison de « Toi »** | 62 | 4,63 s | 3,43 s | **-1,20** |
| Toutes les autres légendes, de l'accroche à « Tes réponses restent entre vous. » | — | — | à leur règle ou au-dessus | +0,02 à +5,16 |
| Phrase du jour | 53 | 4,03 s | 4,77 s | +0,73 |
| « C'était Inès. » / « Ça alors ! » | 13 / 10 | 2,00 s | 2,42 / 2,02 s | +0,42 / +0,02 |
| Le sens du mot / « Fait pour l'iPhone. » | 41 / 19 | 3,23 / 2,00 s | 5,83 / 2,20 s | +2,60 / +0,20 |

Seuls le titre et la raison sont sous la règle, comme dans la vidéo livrée (partie 5).

**La place de chaque coupe sur la musique.** Les mesures sont faites sur la piste du MP4 lui-même. La ressemblance d'harmonie va de 0 (rien de commun) à 1 (la même), une seconde de chaque côté de la coupe.

| Repère de la musique | Temps (s) | Ce qu'on voit | Écart |
|---|---|---|---|
| **Coupe 1** (inchangée) | 13,83 | le plan du texte | ressemblance 0,62, comme dans la vidéo livrée |
| Reprise forte (inchangée) | 46,44 | fin du retournement de la carte, 46,43 | +0,01 |
| Premier temps de la mesure | 50,45 | la barre pleine, 50,43 | la barre est pleine 0,02 s avant |
| Deuxième, troisième, quatrième temps | 51,44 ; 52,42 ; 53,42 | barre immobile | — |
| Premier temps de la mesure suivante | 54,404 | le nom entre, 54,400 | 0,004 s |
| **Coupe 2** (nouvelle, deux mesures plus loin) | 58,34 | « Tes réponses restent entre vous. » est entrée à 58,00 ; la table entre à 58,20 | ressemblance 0,99 ; le niveau baisse d'environ 1 dB |
| Dernier grand coup | 60,33 | la lampe de la table s'éteint (60,20 → 60,80) | pendant |
| Accord du logo | 61,32 | le logo, 61,07 | +0,25 s, dans la tolérance de la Direction artistique (± 0,3 s) |
| Dernier accord doux | 67,19 | « Fait pour l'iPhone. », 67,20 | -0,01 s |
| Fondu | 68,90 → 69,70 | la fin, 69,80 | — |

Jusqu'à 50,27 s, la musique est identique à l'octet à celle de la vidéo livrée. La reprise forte, une montée sans attaque nette, n'est pas repérée sur la piste du MP4 : son temps vient de ma mesure précédente, sur ce même passage. Fichiers des mesures : `…/video-cercle/frontend-mesures-video.txt`, faites par `frontend-mesurer-video.py`.

**Les contrastes de la barre**, lus au pixel sur une image du MP4 décodée, à 56 s. Le grain du soir (2,5 %) et l'encodage les baissent un peu par rapport au calcul de la Direction artistique :

| Nuance | Mesuré | Calculé |
|---|---|---|
| Très défavorable | 4,13 | 4,30 |
| Défavorable | 5,47 | 5,67 |
| Favorable | 9,08 | 9,50 |
| Très favorable | 11,44 | 12,01 |

Tous restent au-dessus de 3 pour 1. Le trait fait 1,59 pour 1 sur Favorable : c'est son liseré qui le dessine, comme dans le jeu. Les mots, calculés : 8,07 pour 1 pour « le milieu du cercle », 15,25 pour 1 pour le nom.

**La mise en page** (`rendre.ts --controler`, `…/video-cercle/frontend-controle-barre.txt`) : aucun débordement.
- Le nom fait 539 px, pour une barre de 760.
- 9 px séparent « le milieu du cercle » du haut du trait, et 10 px le bas du trait du nom.
- 376 px séparent l'étiquette de la barre.

## 4. Ce qui s'écarte des décisions, ou demande une décision

1. **La durée passe à 69,80 s.** C'est ce que prévoit D-130 point 4, qui modifie D-085 point 1 (66 s). La durée de D-093 (61,80 s) change en conséquence.
2. **L'étiquette « Proches et réponses inventés. » va jusqu'à 58,00 s**, soit environ 48 s à l'écran. Elle reste en place quand le téléphone sort, au lieu de le suivre. C'est D-103 point 3, **à confirmer par Juridique**. La fiche de la vidéo dit encore 50,0 s et environ 40 s : elle est à corriger (je n'ai pas touché aux documents).
3. **« le milieu du cercle » et « entre … et … » ne sont pas encore dans l'application.** Ce sont les mots que le porteur a validés sur les images (D-130 point 1). Leur construction dans le jeu reste à faire (D-130 point 6). Ils sont donc écrits une seule fois, dans `ecrans-video.ts`, avec leur source. Quand le jeu les aura, l'outil devra les prendre dans ses textes. Le Vérificateur pourra alors comparer la barre avec la capture du jeu.
4. **Les chiffres du découpage d'UX qui datent d'avant la barre validée.** UX donnait une barre de 56 px, un trait qui dépasse de 16 px et un nom en 40 px. J'ai suivi le dessin validé, à l'échelle : 62 px, 11 px et 44 px. La position (x 160 à 920, y 916) et les temps sont ceux d'UX.
5. **Le lit est dessiné, mais il ne se voit pas dans la vidéo.** Derrière la barre, il n'y a que le fond uni du soir, sans le halo de la lampe du jeu. Le lit a la couleur de ce fond.
6. **Le plan de la phrase du jour (15,4 à 21 s) : un choix que j'ai fait.**
   - Depuis la vidéo livrée, l'écran d'attente de l'application a changé (`c6c7bc6`, du 23 décembre, travaux en cours). Il a gagné le titre « C'est fait pour aujourd'hui. », que D-116 g fait disparaître, et le lien « Voir mon portrait › ».
   - Dans la version « cercle », la feuille de style de la vidéo cache ces deux éléments. Le plan reste ainsi identique à celui que le porteur a vu.
   - L'autre choix : montrer l'écran tel qu'il est aujourd'hui. Il ajoute 47 signes à un plan qui n'a que 0,73 s de marge, et ce plan passerait sous la règle de lecture.
   - À savoir : la vidéo sans paramètre, si on la rendait de nouveau, montrerait ces deux éléments. Ce n'est pas dû à mes changements : c'est l'application qui a avancé.
7. **D-130 point 4 dit « sans dessin ni légende ».** J'ai lu « légende » comme la légende des nuances, sous la barre : elle est absente. La légende de la vidéo, « Et l'avis du cercle. », est là, comme le prévoit votre brief.
8. **D-090 point 3** : le porteur écoute le montage avant l'envoi à la famille. Puis le circuit : Cohérence, le Vérificateur et, pour l'étiquette, Juridique.

**Dans le dépôt**, quatre fichiers sont modifiés. Rien n'est commité.
- `jeu/outils/video/scenario.js` : le plan 10, le décalage de 240 images, l'étiquette, le contrôle de la barre. Tout est derrière `?version=cercle`.
- `jeu/outils/video/ecrans-video.ts` : la barre exportée sous la clé « video ».
- `jeu/outils/video/monter-musique-lumen.py` : le paramètre `--coupe2`.
- `jeu/outils/video/rendre.ts` : une ligne de mode d'emploi.

Ce qui a été vérifié :
- sans paramètre, et avec `--version grecque`, les images sont identiques au pixel à celles d'avant ces changements (17 images comparées) ;
- sans `--coupe2`, la musique est identique à l'octet à celle de la vidéo livrée ;
- `tsc` passe.

Les changements de `docs/decisions.md`, `docs/etape-6/regles.md` et `docs/produit.md` que montre `git status` ne sont pas de moi.

## 5. Les deux phrases du texte des loyers (à ne pas faire maintenant)

**La correction.** Il faut allonger les deux plans de leur manque, dans le plan du texte :
- **le titre** (46 signes) : +18 images, entre le toucher sur « Favorable » et le toucher sur « Suivant » ;
- **la raison** (62 signes) : +36 images, entre l'arrivée des raisons et le toucher sur « Valider ».

Le gain d'image est donc de **1,80 s** (54 images).

**Ce que cela coûte.**
- Ces 1,80 s tombent avant le retournement de la carte. Sans rien d'autre, tout ce qui suit glisse de 1,80 s par rapport à la musique : la carte ne se retourne plus sur la reprise forte.
- Ralentir la musique ne suffit pas : il faudrait ×0,960. Le script refuse tout ce qui sort de ±3 %.
- Il faut donc déplacer la coupe 1, à 13,83 s, et l'harmonie y est à remesurer.
  - **Avec une mesure entière (3,95 s)**, la mesure reste juste. La vidéo dure environ **73,8 s**, et il reste 2,15 s d'image à placer ailleurs (à UX de dire où).
  - **Avec deux temps (1,98 s)**, la vidéo dure environ **71,8 s**. Mais la coupe 1 tomberait au milieu d'une mesure. Cela risque de s'entendre, et c'est à mesurer.
- La phrase du jour a 0,73 s de trop. Les lui retirer ne change pas ce coût, puisque la musique ne se coupe que par temps entiers (0,99 s).
- Dans les deux cas, le porteur réécoute avant l'envoi.

## Limites

1. **Rien n'a été écouté** : ni la coupe 2 dans la vidéo, ni l'ensemble. Je ne peux que mesurer.
2. **Les attaques** sont repérées à 10 à 25 ms près, selon la finesse de la mesure (50,446 ou 50,457 s pour le premier temps). Les écarts du tableau sont donnés à cette précision.
3. **La barre sans son nom (près de 4 s) n'a pas été essayée** avec des personnes. Le repli d'UX : faire paraître le nom un temps plus tôt, à 53,40 s [1602].
4. **La taille des mots** de la barre (36 et 44 px) est mon choix, d'après la taille du texte du jeu sur un téléphone. La Direction artistique ne l'a pas vue.
5. **Les contrastes** sont lus sur une seule image, sur mon rendu. Un téléphone, ou la compression d'une messagerie, les changera un peu.
6. **Dans un cercle de quatre**, chaque morceau est une personne, et sa nuance dit maintenant sa réponse. Les proches sont inventés, mais la Direction artistique a demandé que Juridique le sache.
7. **Le texte « signes ÷ 17 »** est un chiffre d'UX, « de mémoire », non vérifié.
8. **La vidéo n'a pas été regardée sur un vrai téléphone**, ni envoyée par une messagerie.
