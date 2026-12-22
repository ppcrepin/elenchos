# La vidéo de découverte : fiche de fabrication (orchestrateur, 22 décembre 2026)

Cette fiche réunit le découpage d'UX (`rapports/video-decoupage.md`) et l'ajout à la charte de la Direction artistique (`rapports/video-charte-ajout.md`). Elle dit ce qui a été construit, les arbitrages entre les deux, et ce qui a été mesuré. Elle s'appuie sur la charte (`rapports/video-charte-visuelle.md`), le scénario (`rapports/video-scenario.md`), les deux relectures (`rapports/video-verification-1.md`, `rapports/video-coherence-1.md`) et les premiers arbitrages (`rapports/video-arbitrages-orchestrateur.md`).

Le code est dans `jeu/outils/video/` :
- `ecrans-video.ts` capture les écrans de la 1.0, construits par l'application elle-même, avec le texte inventé T01 de `jeu/textes/exemple.json` ;
- `video.html`, `moteur.js` et `scenario.js` dessinent l'image du temps t, sans horloge ni hasard ;
- `rendre.ts` fait les images (au double de la taille, puis réduites) et la vidéo (H.264, 1 080 × 1 920, 30 images par seconde, couleurs BT.709, piste son muette).

## 1. Ce que montre la vidéo, en 67,5 secondes

| Plan | De → à (s) | Ce qu'on voit | Légende |
|---|---|---|---|
| 1 | 0,00 → 4,00 | La table vue de dessus, Marie, Hugo, Inès, une place vide | « Tu crois connaître tes proches ? » (accroche, une ligne) |
| 2 | 4,00 → 8,50 | Le rond « Toi » se pose à la place vide | « Un jeu avec ton cercle : / famille ou amis. » |
| 3 | 8,50 → 15,80 | Le téléphone : l'écran Répondre de la 1.0, 12:30 | « Chaque jour, un vrai texte / de l'Assemblée nationale. » |
| 4 | 15,80 → 23,77 | Toucher « Favorable », « Suivant », la deuxième raison, « Valider ». La raison choisie se plie en carte. | « Tu donnes ton avis, / et ta raison. » |
| 5 | 23,77 → 27,17 | La table, la carte de « Toi » déjà posée ; une carte face cachée devant Marie, Hugo, Inès | « Tes proches aussi. » |
| 6 | 27,17 → 35,30 | Les trois cartes des proches se mélangent (deux coupes) ; puis le téléphone : Deviner, 08:10 | « Le lendemain, tu devines / qui a dit quoi. » |
| 7 | 35,30 → 38,20 | Toucher Hugo sur la carte 1 | « « Hugo, sûrement. » » |
| 8 | 38,20 → 44,20 | Le soir tombe ; l'écran verrouillé de 18h ; la notification glisse | « À 18h, le cercle découvre / qui avait dit quoi. » |
| 9 | 44,20 → 51,80 | Toucher la notification ; la révélation de la 1.0 ; la lampe s'allume ; toucher le « ? » ; « C'était Inès. », « Ça alors ! » | aucune |
| 11 | 51,80 → 55,80 | La table du soir, éclairée, les quatre cartes face cachée ; la lampe s'éteint | « Tes réponses restent / entre vous. » |
| 12 | 55,80 → 63,90 | La promesse, en deux temps | « Le jeu ne demande pas / ce que tu penses. » puis « Il demande qui, / dans ton cercle, / a pensé ça. » |
| 13 | 63,90 → 67,50 | Le logo du soir, la promesse en petit, la dernière ligne | « Fait pour l'iPhone. » |

L'étiquette « Texte inventé / pour l'exemple » est au coin haut droit du téléphone, du plan 3 au plan 9 : elle entre et sort avec lui.

## 2. Les temps : pourquoi 67,5 s et pas 66,5 s

Les temps sont ceux du découpage d'UX, décalés par les gestes que la Direction artistique a dessinés après lui :
- le pliage de la réponse en carte finit le plan 4 1,17 s plus tard (le toucher sur « Valider » reste à 21,60) ;
- la carte de « Toi » arrive avec la table, au lieu de se poser après : le plan 5 rend 0,50 s ;
- le mélange en deux coupes dure 0,33 s de plus que la place réservée.

Le décalage vaut donc +0,67 s pendant le plan 5 et +1,00 s du plan 6 à la fin. Toutes les durées de lecture du découpage sont gardées. La vidéo reste sous les 70 s. Le moment fort (toucher sur le « ? » à 47,00, « C'était Inès. » à 48,00) tombe vers 70 % de la vidéo, comme dans le découpage.

## 3. Les arbitrages entre le découpage et l'ajout à la charte

1. **Le mot « Toi » est dans le rond, rien dessous** (Direction artistique), et non sous le rond (UX). Le rond n'est jamais vide, il ne ressemble donc jamais au symbole du logo ; et « Toi » n'est pas un prénom de plus.
2. **L'étiquette tient sur deux lignes**, 296 × 104 px, à cheval sur le coin haut droit du téléphone (Direction artistique), et non sur une ligne (UX). Sur une ligne, elle couvrait l'heure ou la croix de la révélation.
3. **La phrase 2 de la promesse tient sur trois lignes**, coupées aux virgules (contestation 2 d'UX), à 72 px comme la phrase 1 (Direction artistique). La mesure le permet : la ligne la plus longue des deux phrases fait 670 px pour 952. Le bloc est centré sur y = 910, le milieu de la zone sûre : phrase 1 de y 676 à 844, phrase 2 de y 892 à 1 144.
4. **Aucune heure dans la barre d'état de l'écran verrouillé** (Direction artistique), et non un fondu de 08:10 à 18:00 (UX) : c'est ce que fait l'iPhone, et l'écran verrouillé affiche déjà « 18:00 » en grand. 08:10 s'efface avec Deviner ; 18:00 revient avec la révélation.
5. **« À qui sont ces réponses ? » est agrandi à 44 px** (Direction artistique), et son sens est aussi redit par la légende du plan 6 (lecture d'UX, contestation 3).
6. **L'étiquette reste au plan 8** : UX et la Direction artistique le demandent tous deux.
7. **La lampe du plan 11 est retenue.** Elle s'éteint de 54,70 à 55,50, puis la table sort, de 55,50 à 55,80.
8. **Le rond se retourne en 600 ms**, comme le découpage, et non en 450 ms comme dans la 1.0 : un novice doit voir le geste.
9. **L'icône de la notification** est l'icône du jour de l'application (`docs/identite/logo/svg/elenchos-icone-jour.svg`).
10. **Les questions à la famille** sont les quatre d'UX. Les trois questions en plus de la Direction artistique ne sont pas retenues : quatre questions suffisent pour un premier retour, et la question « Qu'est-ce qui t'a gêné ? » recueille déjà ce que les cartes sombres ou la table éclairée pourraient évoquer.

## 4. Ce qui a été mesuré dans le navigateur

- **L'accroche** tient sur une ligne : 926 px pour 952.
- **Les légendes** font toutes moins de 880 px par ligne.
- **Le titre de Répondre**, à 44 px, tient sur une ligne. UX en attendait deux.
- **Deviner.** À 22 px, la raison de la carte 2 passait sur trois lignes et la carte 3 sortait de l'écran. La solution de repli de la Direction artistique est appliquée : les raisons des trois cartes passent à 21 px (42 px dans la vidéo). L'écran est montré défilé de 72 pt, sans mouvement : la question, la règle et les trois cartes sont entières ; la carte 3 finit 12 pt au-dessus du bas de la zone qui défile (il en fallait 8). « Famille » et « Hier : … · Relire » sont au-dessus, hors de vue, comme sur un vrai téléphone qu'on a fait défiler.
- **La croix de la révélation** est en x 837-925, y 486-574 : elle ne touche ni l'étiquette ni la pastille.
- **La notification** fait 212 px de haut, sur deux lignes de texte.

## 5. Ce qui n'est pas dans la 1.0 et appartient à la vidéo seule

La table, les ronds, les cartes, le pliage, le mélange, l'étiquette, l'écran verrouillé, les légendes, la promesse et le logo. Les agrandissements de texte et l'épaisseur des doubles filets ne valent que dans la vidéo. Aucun fichier de l'application n'est modifié.

Ce qui est retiré des écrans de la 1.0, et rien d'autre : l'en-tête, le repère de la journée et la barre d'onglets. La mention de l'IA, « · auteur masqué » et la règle de Deviner restent visibles.

## 6. Limites

- Le grain du soir (2,5 %) peut disparaître à la recompression de WhatsApp. Le porteur s'envoie la vidéo d'abord, pour voir ce qu'en fait la messagerie.
- Les prénoms sont inventés. Le portrait n'est pas montré : il vient plus tard.
