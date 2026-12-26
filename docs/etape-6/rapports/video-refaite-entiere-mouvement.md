<!-- Avis de Mouvement, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, la vidéo entière : le découpage de Mouvement

**Ce que j'ai lu.** Ma définition. Dans le journal : D-085, D-086, D-091, D-103, D-128 à D-135, D-149, D-150 et D-151, plus D-087 à D-093 au passage. L'histoire de Game design, mon rapport de départ, le rapport du constructeur sur l'extrait v3, sa carte des temps (`carte.json`) et son minutage. La planche de la guitare, les relectures de la v2 (Mouvement, Direction artistique, UX, Cohérence) et celle du Vérificateur sur la v3. La carte des temps du morceau (`upbeat-temps.json`). Je n'ai rien écrit. Je n'ai rien ouvert dans les dossiers interdits. Je n'ai cherché que dans des dossiers nommés.

**En bref.**
- La vidéo dure **41,90 s** (1 257 images) : 16 mesures de 2,41 s, puis la résonance du dernier accord.
- La musique a deux coupes-collages.
  - La première quitte le début du morceau après trois mesures. Elle entre dans le passage calme cinq mesures avant la reprise, là où commence l'extrait.
  - La seconde tombe à la fin de la première phrase de la reprise (125,318 s du morceau).
- L'extrait entre en entier (mesures 4 à 10). La reprise, donc la carte « Marie », tombe à 19,405 s. Deux petits gestes remplissent le pari tenu, et la fin de l'extrait devient une transition.
- Avant l'extrait : le vote (2 mesures), puis « Tes proches aussi. » (1 mesure).
- Après l'extrait :
  - une enveloppe de 15 temps (9,0 s) pour la barre, le temps qui passe et le portrait ;
  - puis le nom et son sens, de 33,22 s à la fin.
- L'enveloppe ne peut pas grandir : la musique y termine sa phrase, et les durées du nom sont fixées. Chaque choix de Game design s'y paie au temps près (partie 4).

---

## 1. Le passage de la musique

**La grille utilisée.**
- Le relevé met le premier temps des mesures sur les temps 2, 6, 10… du fichier (1,718 s, 4,110 s…).
- L'extrait compte ses mesures à partir de 93,948 s, et sa révélation tombe sur un premier temps à 106,092 s. Ce sont les temps 156 et 176 du fichier : sa grille est décalée de deux temps par rapport au relevé. Le premier son du morceau (0,488 s, temps 0) tombe lui aussi sur cette grille.
- Je garde la grille de l'extrait, celle que le porteur a aimée.
- Toutes mes coupes relient des temps de rang 0, 4, 8, etc. Elles gardent donc leur place dans la mesure, quelle que soit la bonne grille. Si c'est celle du relevé, mes « premiers temps » sont des troisièmes temps, qui sont eux aussi des temps forts.

**Le montage.**

| Partie | Dans le morceau | Dans la vidéo | Ce qu'on y voit |
|---|---|---|---|
| 1 | 0,448 → 7,709 s (temps 0 à 11, 3 mesures), fondu d'entrée de 10 ms | 0,000 → 7,261 s | le vote, puis « Tes proches aussi. » |
| 2 | 93,948 → 125,318 s (temps 156 à 207, 13 mesures) | 7,261 → 38,631 s | l'extrait (93,95 → 110,25 s du morceau, intact), la barre, le portrait, le début du nom ; la reprise à 106,092 s = 19,405 s |
| 3 | E1 : l'accord final collé ; E2 : 125,318 → 128,587 s en fondu | 38,631 → 41,900 s | le sens, « Fait pour l'iPhone. » |

**La coupe 1 (vidéo 7,261 s).**
- On sort au temps 12 du fichier (7,709 s), le premier temps de la 4e mesure du morceau. On entre au temps 156 (93,948 s), qui est la 4e mesure du premier groupe de quatre du passage calme (86,912 → 96,363 s).
- La phrase continue donc : les mesures 1 à 3 viennent du début, la 4e du calme. Puis vient le second groupe calme (96,363 → 106,092 s), puis la reprise.
- Le fondu dure 30 ms, à puissance constante. Il commence 15 ms avant chacune des deux attaques, pour garder l'attaque d'arrivée.
- La chute d'énergie (de −12 à environ −14,5 dB) tombe avec « Qui a dit quoi ? » : on passe de « faire » à « se demander ».
- **Contrôle à faire.** La ressemblance des accords doit être d'au moins 0,95 (la règle du montage de Lumen) entre la mesure que l'oreille attend (7,709 → 10,101 s) et celle qu'elle entend (93,948 → 96,363 s). Mon hypothèse : le calme reprend la même suite d'accords, plus dépouillée.
- **Repli si le contrôle échoue.** On coupe entre deux débuts de groupe : sortie à 10,101 s, entrée à 96,363 s. La reprise reste vers 19,38 s et la durée ne change pas. Mais le vote gagne une mesure et l'extrait en perd une : il faudrait le remonter, ce que j'éviterais.

**La fin.**
- La phrase où l'on finit : la première phrase de huit mesures de la reprise, de 106,092 à 125,318 s. Sa dernière mesure (122,903 → 125,318 s) porte ἔλεγχος et l'entrée du sens. À 125,318 s, une nouvelle phrase commencerait.
- **Contrôle à faire.** La mesure qui part de 125,318 s doit ressembler à celle qui part de 106,092 s (même accord). C'est ce qui confirme qu'une phrase s'y termine.
- **E1, recommandée si la mesure le permet.**
  - À 125,318 s, on colle l'accord final du morceau : la dernière attaque de la fin calme, entre 145 et 164 s. Elle reste à relever : le relevé s'arrête à 142,1 s.
  - Fondu de 30 ms. On laisse sonner l'accord, puis un fondu de sortie de 0,8 s (41,10 → 41,90 s) garantit le silence.
  - Trois conditions :
    - une ressemblance d'au moins 0,95 avec la mesure de 125,318 s ;
    - aucune autre attaque dans les 3,3 s qui suivent ;
    - un accord encore audible au bout de 2,5 s (au-dessus de −40 dB par rapport à son attaque).
- **E2, repli.** Pas de collage : on garde 125,318 → 128,587 s.
  - Le fondu part de 0 dB à 125,318 s et arrive au silence à 41,90 s, en courbe exponentielle (environ −6 dB après 1 s, −20 dB après 2,4 s).
  - Le premier temps de 125,318 s sonne en entier : c'est le dernier coup.

**Le niveau.** −16 LUFS, crêtes à −1,5 dB, comme pour l'extrait. On baisse le morceau, on ne le limite pas.

**La carte des temps pour le constructeur.** Pour les mesures 1 à 3, v = t − 0,448 (temps 0 à 11 du fichier). Pour les mesures 4 à 17, v = t − 86,687 (temps 156 à 208). La mesure 4 de la vidéo est la mesure 1 de l'extrait : on ajoute 3 aux numéros de mesure de l'extrait, et 7,261 s à ses instants.

| Mesure | T1 | T2 | T3 | T4 | Dans le morceau |
|---|---|---|---|---|---|
| 1 | 0,040 | 0,667 | 1,270 | 1,874 | 0,488 |
| 2 | 2,454 | 3,058 | 3,662 | 4,266 | 2,902 |
| 3 | 4,869 | 5,473 | 6,054 | 6,657 | 5,317 |
| 4 | 7,261 | 7,865 | 8,468 | 9,072 | 93,948 |
| 5 | 9,676 | 10,256 | 10,860 | 11,464 | 96,363 |
| 6 | 12,067 | 12,671 | 13,275 | 13,879 | 98,754 |
| 7 | 14,482 | 15,063 | 15,667 | 16,270 | 101,169 |
| 8 | 16,874 | 17,478 | 18,081 | 18,685 | 103,561 |
| 9 | 19,405 | 20,032 | 20,636 | 21,216 | 106,092 (reprise) |
| 10 | 21,820 | 22,424 | 23,027 | 23,631 | 108,507 |
| 11 | 24,212 | 24,815 | 25,419 | 26,023 | 110,899 |
| 12 | 26,626 | 27,230 | 27,834 | 28,414 | 113,313 |
| 13 | 29,018 | 29,622 | 30,225 | 30,829 | 115,705 |
| 14 | 31,433 | 32,037 | 32,617 | 33,221 | 118,120 |
| 15 | 33,825 | 34,428 | 35,032 | 35,636 | 120,512 |
| 16 | 36,216 | 36,820 | 37,424 | 38,027 | 122,903 |
| 17 | 38,631 | — | — | — | 125,318 ou l'accord final ; fin à 41,900 |

## 2. Les temps de l'histoire : ce qui change pour tenir dans le style

**Temps 1 · Le vote (mesures 1 et 2, de 0 à 4,87 s).**
- **L'image forte.** On voit Toi en grand, à sa place, avec les cinq avis posés devant lui sur la table et le sujet en haut. L'image est complète dès l'image 0, parce qu'elle sert d'aperçu dans la messagerie, comme pour l'extrait. Le choix tombe à 1,27 s.
- Ce qui change par rapport à Game design :
  - Le sujet n'est pas tapé lettre à lettre. Il est là dès l'image 0, pour l'aperçu et pour sa lecture (1,91 s).
  - Il n'y a pas de pouce : le style n'a pas de mains. Le toucher, c'est l'onde miel qui part de l'avis choisi, le même signe que dans l'extrait.
  - Les quatre bandes de raisons restent, sur une mesure, sans mots.
  - L'avis ne « se plie » pas en carte : il se retourne, comme les cartes du jeu. Une feuille pliée ferait penser à un bulletin.
  - La carte de Toi se glisse sous son rond, pas au centre de la table. La table ne porte donc que les trois cartes des proches, comme dans l'extrait.
  - « Proches et réponses inventés. » est là dès l'image 0. D-103 point 3 l'exige au plus tard au choix de Toi.
- Le bord de la table, s'il est visible, traverse l'image d'un côté à l'autre. Jamais un demi-disque fermé.

**Temps 2 · Tes proches aussi (mesure 3, de 4,87 à 7,26 s).**
- La caméra recule et révèle la table : on était à la place de Toi, on voit le cercle entier.
- Marie, Hugo et Inès paraissent un par un, et chacun pulse : eux aussi répondent. Leurs cartes partent face cachée vers le centre, puis deux échanges les mélangent.
- Le plan finit exactement sur l'image 0 de l'extrait : même cadrage, mêmes places, trois cartes face cachée.

**Temps 3 à 5 · Le pari, 18h, la surprise : l'extrait (mesures 4 à 10, de 7,26 à 24,21 s).**
- Il est repris tel quel, sans rien couper.
  - Ses cinq mesures avant la révélation sont exactement les cinq mesures calmes qui précèdent la reprise, et chacune est déjà réglée sur les planchers de lecture.
  - En retirer une ferait perdre soit le bon pari sur Inès (le « un, deux » de la blague), soit le passage à 18h.
- Ce qui change :
  1. « Qui a dit quoi ? » entre à 7,13 s au lieu d'être là dès l'image 0. Il peut être remplacé par la question d'ouverture (partie 4).
  2. Le pari tenu reçoit deux gestes (partie 5).
  3. La fin. Le clin d'œil de Marie est tenu jusqu'à 23,56 s, comme dans l'extrait. Puis, au lieu de couper :
     - « Ça alors ! » sort ;
     - la boucle autour de Hugo s'efface en 0,3 s ;
     - la caméra recule.

     La boucle ne suit donc plus Hugo après la surprise. Cohérence et le Vérificateur craignaient qu'elle se lise comme la marque d'une erreur.
  4. Les trois détails du Vérificateur (partie « Pour le constructeur »).
- Deux éléments de Game design ne sont pas repris :
  - la nuit qui passe avant le pari : une mesure de plus, que l'enveloppe ne permet pas ;
  - « 18h. Qui avait dit quoi ? », déjà remplacé par « 18:00 » et « C'était Marie. » (D-150 point 2).

**Temps 6 · Ton cercle (mesures 11 et 12, ou 11 et la moitié de 12).**
- La table sort par le haut et la barre reste seule sur le fond du soir. Aucun visage n'est à l'écran : personne ne réagit à un avis.
- Les gouttes tombent d'en haut, d'où était la table : elles viennent de tout le cercle, de personne en particulier. Elles se rangent de la plus foncée, à gauche (Très défavorable), à la plus claire (D-130 point 1).
- Le « paf » tombe sur un premier temps fort, le mot sur le temps fort suivant : c'est l'ordre de D-130 point 4.

**Temps 7 · Avec le temps (mesures 13 et 14).**
- **Je fonds le temps qui passe dans le portrait.** Trois soirs donnent trois resserrements. À chaque temps, l'anneau miel de 18h (celui qui fait le tour de la table dans l'extrait) fait le tour de Toi, et son halo se resserre d'un pas.
  - Une seule idée : chaque soir, ton portrait se précise.
  - Économie : deux temps.
  - Les soleils de Game design passeraient sur un fond de soir. L'anneau de 18h, le spectateur l'a déjà vu.
- Aucun clignotement de tout l'écran entre le jour et le soir. Trois flashs par seconde sur une grande surface sont un risque pour les personnes photosensibles.
- Les proches se posent sur la ligne comme Game design le décrit : tous au milieu, en partie superposés, aucun trait entre eux.
- La ligne n'est jamais à la hauteur de la barre, et l'une ne se transforme pas en l'autre. Une coupe franche les sépare, pour qu'aucune nuance d'avis ne se lise comme une valeur.

**Temps 8 · Le nom (de 33,22 s à la fin).**
- Les quatre ronds glissent au centre et se fondent dans l'anneau du logo, qui se trace : le cercle devient le nom. La mention des proches inventés sort avec eux.
- Ensuite viennent le logo seul, ἔλεγχος seul, le sens, puis « Fait pour l'iPhone. », aux durées de D-086 et D-093.
- Le dernier accord tombe pendant le sens, et la lumière de la lampe suit l'accord.

## 3. Le découpage, mesure par mesure

Rappels pour toutes les mesures :
- Les instants sont en secondes de vidéo. « T1½ » veut dire le milieu entre T1 et T2.
- Le pic d'un ressort tombe sur le temps. Un texte qui « entre » commence son apparition (pop) 4 images avant, pour être entier sur le temps.
- Les textes restent entre y 120 et y 1720, et entre x 96 et x 984. Aucun ne descend sous 30 px.
- Les mesures 11 à 14 sont montrées avec le **remplissage A** (8 réponses, sans titre). Le remplissage B suit le tableau.

| Mesure | Ce qui bouge | Texte en haut | Sur le temps fort |
|---|---|---|---|
| **1** (0,00–2,45) | Image 0 complète, palette du jour : le sujet ; les cinq avis en cartes blanches à double filet caramel, dans l'ordre de l'écran du jeu ; Toi en grand (environ 240 px), qui lève les yeux ; la mention en bas. T1 (0,04) : la vague, les cinq avis gonflent de 4 % l'un après l'autre en double-croches, et les yeux de Toi suivent. T2 (0,67) : Toi hésite, tête penchée de 6°, yeux vers « Défavorable », puis « Favorable », puis retour (0,3 s). T3 (1,27) : le toucher, « Favorable » s'enfonce deux images, rebondit (ressort, 16 %) et une onde miel part ; Toi sourit. T4 (1,87) : les quatre autres tombent et s'effacent ; « Favorable » glisse vers le centre. | « L'encadrement des loyers », dès l'image 0 | T1 : la vague. T3 : le choix. |
| **2** (2,45–4,87) | T1 (2,45) : « Favorable » se pose au centre, et quatre bandes de raisons sans mots s'ouvrent en éventail, en double-croches. T2 (3,06) : une bande s'allume d'un filet miel, les trois autres tombent. T3 (3,66) : l'avis et sa raison se retournent en une carte (0,3 s, sans élan), et l'on voit son dos. T4 (4,27) : la carte vole vers Toi et se glisse sous son rond ; Toi hoche la tête ; le sujet sort ; la caméra commence à reculer (0,6 s). | Le sujet, jusqu'à 4,27 | T1 : l'éventail. T3 : la carte. |
| **3** (4,87–7,26) | T1 (4,87) : fin du recul, la table entière vue de dessus, cadrée comme l'image 0 de l'extrait. T1½ (5,17) : Marie paraît à sa place et pulse ; T2 (5,47) Hugo, puis T2½ (5,76) Inès. Leurs cartes partent face cachée vers le centre et s'y posent à 5,76, 6,05 et 6,36. T4 (6,66) et T4½ (6,96) : deux échanges de cartes, qui finissent à 7,26. | « Tes proches aussi. », de 4,87 à 6,88 ; « Qui a dit quoi ? » entre à 7,13 | T1 : la table. T3 : les cartes. |
| **4** (7,26–9,68) | Extrait, mesure 1, inchangée : les cartes se retournent (7,26, 7,56, 7,86) ; le trait part de Toi et entoure Inès ; Inès se pose au T4 (9,07). Au T1, la musique entre dans le passage calme (coupe 1). | « Qui a dit quoi ? », de 7,26 à 9,31 | T1 : la première carte. |
| **5** (9,68–12,07) | Extrait, mesure 2 : Marie se pose (T1) ; la boucle va à Hugo ; Toi hésite (10,08) ; Hugo se pose (T3, 10,86) ; « Hugo, sûrement. » s'écrit de 10,86 à 11,36. | « Hugo, sûrement. », dès 10,86 | T1 : Marie. T3 : Hugo. |
| **6** (12,07–14,48) | **Nouveau.** T1 (12,07) : le crayon souligne « sûrement » d'un trait brou de 6 px (0,25 s). T2 (12,67) : Toi lève les yeux vers Hugo et hoche deux fois la tête, sûr de lui ; Hugo reste neutre. **Puis l'extrait** : T3 (13,28), le pari sort, « clac », la caméra revient ; « 17:59 » (13,58) roule vers « 18:00 » au T4 (13,88) ; le volet du soir (14,36). | « Hugo, sûrement. » jusqu'à 13,28 ; « 17:59 », puis « 18:00 » | T1 : le soulignement. T3 : le clac. |
| **7** (14,48–16,87) | Extrait, mesure 4 : les quatre s'allument (pic au T2, 15,06) ; le filet miel fait le tour de la table ; « 18:00 » sort (15,37) ; la carte d'Inès se soulève (T3) et se retourne : « Inès » au T4 (16,27) ; Inès saute, Toi est content. | « 18:00 », jusqu'à 15,37 | T2 : l'allumage. T4 : « Inès ». |
| **8** (16,87–19,41) | Extrait, mesure 5 : tous regardent la carte de Hugo, qui a le trac (T1) ; l'ellipse, « Défavorable » avance (17,54) ; Toi glisse vers la carte et la carte hésite (T3, 18,08) ; le suspense (18,69 → 19,41). | — | T1 : les regards. T3 : l'hésitation. |
| **9** (19,41–21,82) | Extrait, mesure 6, sur la reprise : la carte se retourne sur « Marie » (T1, 19,41) ; coup de caméra ; Hugo surpris ; Toi recule d'un bond ; recul de la caméra (T3, 20,64) ; Hugo hausse les épaules et regagne sa place ; Marie vole sur sa carte (21,52). | « C'était Marie. », de 19,52 à 21,52 | T1 : la révélation. |
| **10** (21,82–24,21) | Extrait, mesure 7 : « Ça alors ! », les éclats, les rires (T1) ; Marie regarde le spectateur (22,73) ; les autres se figent ; la caméra monte sur Marie ; clin d'œil (T3, 23,03 → 23,29), tenu jusqu'à 23,56. **Nouveau** : T4 (23,63), « Ça alors ! » sort, la boucle de Hugo s'efface, et la caméra recule et monte (0,58 s) ; la table sort par le haut ; les ronds reprennent leur flottement en sortant. | « Ça alors ! », de 21,95 à 23,63 | T1 : « Ça alors ! ». T3 : le clin d'œil. |
| **11** (24,21–26,63) | **A.** T1 : le rail vide de la barre se trace (0,3 s). T2 à T4 : huit gouttes tombent d'en haut, une par double-croche (24,82 → 25,87), et se rangent de la plus foncée, à gauche, à la plus claire (Très défavorable 1, Défavorable 1, Neutre 1, Favorable 3, Très favorable 2). T4 (26,02) : les joints entre gouttes de même nuance se ferment sur un ressort ; il reste cinq morceaux. | « Ton cercle », de 24,21 à 26,02 | T1 : le titre. T2 : la première goutte. |
| **12** (26,63–29,02) | **A.** T1 (26,63) : le « paf », le trait du milieu tombe de 160 px en 0,2 s, s'écrase deux images, et un anneau de poussière s'ouvre ; la caméra avance lentement (1,00 → 1,05). T3 (27,83) : « Favorable » se pose sous le trait. T4 (28,41) : une lueur traverse la barre. | « Favorable » sous le trait, de 27,83 à 29,02 | T1 : le paf. T3 : le mot. |
| **13** (29,02–31,43) | **A.** Coupe franche. T1 : la ligne se trace en 0,3 s, sans toucher la hauteur de la barre ; Toi est au-dessus, et son halo couvre 80 % de la ligne. T1½ : les deux mots paraissent aux bouts. T2, T3 et T4 (29,62 ; 30,23 ; 30,83) : trois soirs ; à chaque temps, l'anneau de 18h fait le tour de Toi et son halo se resserre (60 %, puis 40 %, puis 25 % : une bande, jamais un point, D-085 point 2). | « La précaution » · « L'innovation », dès 29,45 (Game design) | T1 : la ligne. T3 : le deuxième soir. |
| **14** (31,43–33,83) | **A.** T1, T1½ et T2 (31,43 ; 31,74 ; 32,04) : Inès, Hugo et Marie descendent d'en haut et se posent sur la ligne avec leur halo, tous au milieu, en partie superposés ; Toi les regarde l'un après l'autre. T3 (32,62) : Toi sourit (le temps libre du remplissage A). T4 (33,22) : les quatre ronds glissent au centre et se fondent dans l'anneau du logo, qui se trace (jusqu'à 33,52) ; le mot entre en volet (33,45 → 33,66) ; les mots de la ligne et la mention sortent avec eux. | Les mots de la ligne, jusqu'à 33,22 | T1 : Inès. T4 : la fusion. |
| **15** (33,83–36,22) | Le logo est entier à 33,66. T1 (33,83) : les guillemets claquent (3 images). T2½ (34,73) : un reflet traverse le logo (0,35 s). De 35,25 à 35,53, ἔλεγχος s'écrit lettre à lettre (7 lettres, 40 ms chacune). | Le logo seul, de 33,66 à 35,25 ; ἔλεγχος seul, de 35,53 à 36,69 | T1 : le claquement. |
| **16** (36,22–38,63) | T1 (36,22) : une lueur court sur ἔλεγχος. T2 (36,82) : le sens, en 48/60 px (D-086 point 5) ; la seconde ligne vient trois images après la première. T4 (38,03), **option d'écho** : le crayon souligne « croit savoir » d'un trait lin de 6 px. | Le sens, entier dès 36,92 | T2 : le sens. T4 : le soulignement. |
| **17** et la résonance (38,63–41,90) | T1 (38,63) : le dernier accord ; la lumière de la lampe monte de 8 % en 0,6 s. « Fait pour l'iPhone. » est entier à 40,00 : son entrée commence à 39,87, une fois le sens lu (D-086 point 5). De 40,6 à la fin, la lumière baisse avec l'accord. Fin à 41,90 s. | « Fait pour l'iPhone. », de 40,00 à 41,90 | T1 : le dernier accord. |

**Le remplissage B (4 réponses et un titre), mesures 11 à 14.**

| Mesure | Ce qui bouge | Texte en haut | Sur le temps fort |
|---|---|---|---|
| 11 | T1 : le rail se trace. De T2 à T2¾ : quatre gouttes en double-croches (Défavorable, Favorable, Favorable, Très favorable). T3 (25,42) : les deux Favorable se fondent et le trait tombe, « paf ». La caméra avance ensuite lentement. | « Ton cercle », de 24,21 à 26,12 | T3 : le paf. |
| 12 | T1 (26,63) : « Favorable » sous le trait. T2 : la lueur traverse la barre. T3 (27,83) : coupe franche, la ligne et Toi ; T3½ : les deux mots ; T4 (28,41) : le premier soir. | « Favorable », de 26,63 à 27,83 ; les mots de la ligne dès 28,26 | T1 : le mot. T3 : la ligne. |
| 13 | T1 et T2 : le deuxième et le troisième soir. T3, T3½ et T4 (30,23 ; 30,53 ; 30,83) : Inès, Hugo et Marie se posent sur la ligne. | Les mots de la ligne | T1 : le deuxième soir. T3 : Inès. |
| 14 | T1 (31,43) : la plaque « Le Mystère » vole sous Marie, avec son éclat. T2 : Marie salue. T2½ : les autres sautillent ; ils réagissent à la devinette, pas à un avis. T3 : un reflet passe sur la plaque. T4 : la fusion dans le logo. | « Le Mystère », de 31,43 à 33,22 | T1 : le titre. |

**Les lectures** (le plancher est le nombre de signes ÷ 17 + 0,5 s, D-085 point 1). Le constructeur doit les mesurer à l'image près avec son mode de lecture.

| Texte | Signes | Plancher | Entier à l'écran | Marge |
|---|---|---|---|---|
| L'encadrement des loyers | 24 | 1,91 s | 0,00 → 4,27 | 2,36 |
| Tes proches aussi. | 18 | 1,56 | 4,87 → 6,88 | 0,45 |
| Qui a dit quoi ? | 16 | 1,44 | 7,26 → 9,31 | 0,61 |
| Hugo, sûrement. | 15 | 1,38 | 11,36 → 13,28 | 0,53 |
| 18:00, « Inès », « Marie », C'était Marie. | — | — | celles de l'extrait (1,20 ; 1,17 ; 4,27 ; 1,87) | toutes tenues |
| Ça alors ! | 10 | 1,09 | 21,95 → 23,63 | 0,59 |
| Ton cercle | 10 | 1,09 | A : 24,21 → 26,02 ; B : → 26,12 | 0,72 / 0,82 |
| Favorable (sous le trait) | 9 | 1,03 | A : 27,83 → 29,02 ; B : 26,63 → 27,83 | 0,15 / 0,18 |
| La précaution · L'innovation | 28 | 2,15 | A : dès 29,45 ; B : dès 28,26 ; jusqu'à 33,22 | plus de 1,6 |
| Le Mystère (B) | 10 | 1,09 | 31,43 → 33,22 | 0,70 |
| Le logo seul (D-086 point 5) | — | 1,50 | 33,66 → 35,25 | 0,09 |
| ἔλεγχος seul (D-093) | 7 | 1,00 | 35,53 → 36,69 | 0,16 |
| Mettre à l'épreuve / ce qu'on croit savoir. | 41 | 2,91 | 36,92 → 39,87 avant l'entrée suivante, puis jusqu'à la fin | 0,04 |
| Fait pour l'iPhone. | 19 | 1,62 | 40,00 → 41,90 | 0,28 |

## 4. Les choix ouverts : ce que chacun coûte

**L'enveloppe.**
- Elle compte 15 temps (9,01 s), de la mesure 11 temps 1 (24,21 s) à la mesure 14 temps 4 (33,22 s), où commence le logo.
- Elle est fixe pour deux raisons. Elle se termine dans une phrase musicale qui finit à 38,63 s. Et le nom a besoin de 8,7 s à partir de 33,22 s, avec les durées de D-086 et D-093.
- Ajouter une mesure de musique ferait soit sortir de la phrase, soit passer à plus de 44 s.

| Élément | Temps | Secondes | Remarque |
|---|---|---|---|
| La barre, 8 réponses | 8 | 4,83 | cinq nuances, le paf sur un T1, le mot sur le T3 ; elle apporte une information nouvelle, le reste du cercle |
| La barre, 4 réponses | 6 | 3,62 | trois nuances ; elle redit ce que la révélation a montré ; c'est la barre de D-133 point 3 |
| Le portrait sur une ligne nommée, avec les trois proches | 6 | 3,62 | 4 temps pour la ligne et les trois soirs, 2 pour les proches |
| Le même, sans les proches | 4 | 2,41 | on perd « le cercle et ses valeurs », que le porteur cite |
| Deux lignes pâles de plus, sans mots | 0 | 0 | elles se tracent en double-croches avec la première ; leurs halos se resserrent moins |
| Deux lignes de plus, avec leurs mots | +6 | +3,62 | quatre mots de plus à lire : ne tient pas |
| « Ton portrait se dessine » | +3 | +1,81 | une lecture à part, qui ne peut pas recouvrir les mots de la ligne |
| Les soleils à part, avant le portrait | +2 | +1,21 | au lieu des trois soirs fondus dans le resserrement |
| Le titre « Le Mystère » sous Marie | 3 | 1,81 | demande Marie à l'écran, donc les proches sur la ligne |
| « Dimanche » en plus du titre | +2 | +1,21 | ne tient dans aucun remplissage |
| Un badge rare, « Le Pas de Côté », sur Toi | 3 | 1,81 | à la place du titre, pas en plus |

**Les remplissages qui tiennent en 15 temps.**
- **A** : 8 réponses, plus le portrait avec les proches (14 temps), plus 1 temps libre.
- **B** : 4 réponses, plus le portrait avec les proches, plus un titre ou un badge.
- **C** : 4 réponses, plus le portrait avec les proches, plus « Ton portrait se dessine ».
- **D** : 8 réponses, plus la ligne de Toi seule, plus le badge de Toi ou « Ton portrait se dessine ».
- Ne tiennent dans aucun cas : trois lignes nommées ; « Dimanche » ; un titre et un badge ensemble.

**La question d'ouverture et l'écho avec la fin.**

| Option | Coût | Remarque |
|---|---|---|
| Garder « Qui a dit quoi ? » | 0 | l'écho ne passe que par le crayon |
| « Tu crois les connaître ? » à la même place (24 signes) | 0 | plancher de 1,91 s pour une place de 2,05 s : 4 images de marge |
| « Tu crois connaître tes proches ? » à la même place (32 signes) | 0 s, mais un travail de mise en page | plancher de 2,38 s : la question doit rester jusqu'à 9,64 s ; la montée de caméra de l'extrait (à 9,37 s) ne doit plus pousser Hugo dans la zone du texte avant |
| Une question avant le vote | +1 mesure, soit 44,3 s | hors de la cible ; ou bien le vote tombe à une mesure, et le choix arrive après 3 s au lieu de 1,27 s, ce qui contredit « on commence par le vote » |
| L'écho par le crayon : le trait sous « sûrement » (mesure 6) revient sous « croit savoir » (mesure 16) | 0 | marche avec les quatre options ; la Direction artistique doit valider ce trait sur l'image de fin |

**Une dépendance hors de ces choix.**
- Si « Fait pour l'iPhone. » sortait de la fin, la vidéo finirait vers 40,2 s.
- On pourrait aussi décaler le nom de 3 temps : l'enveloppe passerait alors à 18 temps.
- Cette question est celle d'UX, puis du porteur (D-086 point 1), pas celle de Game design.

## 5. Les reproches à ne pas refaire

**Le pari tenu** (de 11,36 à 13,28 s, près de 2 s immobiles dans l'extrait).
- Deux gestes, à la mesure 6 :
  - au T1 (12,07), le crayon souligne « sûrement » ;
  - au T2 (12,67), Toi regarde Hugo et hoche deux fois la tête.
- Le plus long intervalle sans geste tombe à 0,71 s.
- On ne lit rien de plus, et Hugo reste neutre, comme UX l'avait demandé.

**Aucun intervalle de plus de 1,0 s sans le début ou la fin d'un geste.** Les plus longs :

| Où | Intervalle | Ce qui bouge pendant |
|---|---|---|
| Mesure 9, l'image du gag | 0,80 s (19,84 → 20,64) | la surprise de Hugo et de Toi ; durée voulue par UX |
| Mesure 12, après le paf | 0,77 s | la caméra avance |
| Mesure 15, le logo seul | 0,81 s | le reflet suit |
| Mesure 16, le sens | 0,91 s | la lecture ; le soulignement suit |
| La résonance | 0,77 s, puis une baisse continue de la lumière | — |

- Sans l'option d'écho, le sens resterait 1,71 s sans geste. Il faudrait alors un reflet sur ἔλεγχos au T4 de la mesure 16.
- La seule immobilité voulue est la dernière : 0,3 s d'image fixe, pendant que l'accord s'éteint.

**Il se passe quelque chose entre les plans.**
- Chaque plan naît d'un geste du plan d'avant : le recul qui révèle la table, les cartes qui volent, le recul après le clin d'œil, les ronds qui deviennent le logo.
- Il n'y a qu'une coupe franche, entre la barre et le portrait.

**Les règles de l'extrait tiennent.**
- Rien n'est barré.
- Les ronds réagissent à la devinette, jamais à un avis : aucun visage n'est à l'écran pendant la barre.
- Les cinq nuances n'apparaissent que dans la barre.
- Aucun récipient, aucune fente, aucune feuille pliée.

**Aucun clignotement de tout l'écran.** Le volet du soir n'a lieu qu'une fois, et les anneaux sont petits et lents (1,7 par seconde).

## Pour le constructeur

**Prolonger la page.**
- Utiliser la carte des 65 temps de la partie 1, et décaler l'extrait de 3 mesures (+7,261 s).
- Garder la règle de l'extrait : un geste dure au plus sa durée à 120, ou au plus le même nombre de temps sur la carte ; une attente s'étire avec la carte.
- La musique est montée à part. La page rend la vidéo muette, et les deux sont réunies à la fin.

**Ce qui se reprend de l'extrait.** Les visages et leurs réactions, le crayon, le vol, le retournement, le pop, le volet, l'anneau miel, les éclats et l'onde.

**Ce qui est simple à faire.**
- Les cinq avis et la vague, l'éventail et la petite carte.
- La ligne et les halos : une largeur sur un ressort.
- Les mots, le soulignement, les reflets et la lumière de la fin.

**Ce qui coûte un peu plus.**
- Le recul de la mesure 3, qui doit finir exactement sur l'image 0 de l'extrait.
- La barre, à reprendre de l'ancien outil, avec le dessin validé.
- La fusion des ronds dans l'anneau du logo. La dernière image doit être le fichier maître exact, à valider par la Direction artistique.
- ἔλεγχος lettre à lettre, par un masque : un vrai tracé coûterait cher.

**Les contrôles.**
- Le mode de lecture sur les 17 textes.
- Le contrôle « ronds qui se recouvrent ».
- Un contrôle nouveau : aucun intervalle de plus de 1,0 s sans début ni fin de geste.
- La copie pour la messagerie (720 × 1280).

**À corriger en passant (Vérificateur).**
- La cédille de « Ça alors ! » touche le filet doré de la table.
- Inès est à 35 px du bord droit pendant le gros plan.
- La pastille sous l'étiquette coupe le filet doré.

**Le rendu.** 1 257 images, environ 7 à 13 minutes (estimation de mon rapport de départ).

## Décisions antérieures touchées

- **D-085 point 1** : la durée passe à 41,90 s, comme le proposait déjà Game design. La règle de lecture tient (tableau de la partie 3).
- **D-085 point 2** : tenu, une bande d'un quart, jamais un point. Le nom « La précaution · L'innovation » est celui de Game design : il **modifierait D-103 point 1** s'il est retenu.
- **D-086 point 1** : tenu (le logo, ἔλεγχος, le sens, « Fait pour l'iPhone. »).
  - **Point 3** : la durée change.
  - **Point 5** : tenu. Le logo reste seul 1,59 s, le sens est en 48/60 px, et « Fait pour l'iPhone. » entre après le sens lu. Le calage se fait sur les temps de la guitare.
  - Deux animations s'ajoutent sans changer l'image finale : la fusion des ronds et le soulignement en option. Elles sont à valider par la Direction artistique.
- **D-093** : tenu (ἔλεγχos seul 1,16 s). La durée change.
- **D-091 et D-002** : tenus, la promesse n'est jamais écrite.
- **D-090 point 1** : déjà modifié par D-151 point 2.
- **D-103 point 2 et D-135 point 1** : la mention du vote, la source, la ligne de l'application et « Chaque jour, une proposition de loi. » sortent, comme chez Game design.
  - D-135 point 1 était une demande du porteur ; D-149 point 2 (« pas le détail du texte ni de l'Assemblée ») la remplace en partie.
  - C'est à confirmer par Juridique, et à dire au porteur.
- **D-103 point 3 et D-132 point 1** : tenus, la mention est là de l'image 0 à 33,47 s, après la barre et le portrait.
- **D-130 point 4** : **modifié pour la durée.** La barre passe de 8 s à 4,8 s (8 réponses) ou à 3,6 s (4 réponses). L'ordre (la barre et son trait, puis le mot) tient, sans légende ni dessin.
- **D-135 point 2** : tenu avec 8 réponses. Avec 4 réponses, la barre reviendrait à celle de D-133 point 3, ce qui **modifierait D-135 point 2**, un choix de l'équipe, renversable.
- **D-134** : tenu, un seul mot sous le trait, « Favorable ».
- **D-150** : les points 1 et 3 tiennent. Le point 2 tient si « Qui a dit quoi ? » reste ; sinon la question remplace un texte de l'extrait, ce que D-150 prévoyait. Le point 4 est résolu, puisque la vidéo commence par le vote.
- **D-151, D-012, D-128 et D-014** : tenus. Pour D-014, seul « 18:00 » paraît, comme dans l'extrait.
- **Mon rapport de départ** (ce n'est pas une décision) :
  - l'ouverture « le défi » cède la place au vote (D-149) ;
  - la grille à 120 cède la place à la carte de la guitare ;
  - « toujours trois lignes » devient un choix laissé à Game design, dont le coût est donné en partie 4.

## Limites

- **Rien entendu, rien vu bouger.** Les coupes sont choisies d'après la place dans la phrase. Elles doivent passer les mesures de ressemblance, puis l'oreille du porteur.
- **La grille est incertaine de deux temps** (le relevé ou l'extrait). Mes coupes n'en dépendent pas. Deux indices, hors de mes coupes :
  - le calme commence à 85,705 s, un troisième temps dans ma grille ;
  - le temps qui précède la reprise dure 0,72 s au lieu de 0,60 s (il est déjà dans l'extrait).
- **La fin E1 dépend d'une mesure qui n'existe pas encore** : le relevé s'arrête à 142,1 s. E2 ne dépend de rien.
- **41,90 s, c'est le haut de la cible**, et l'enveloppe est pleine. Tout ajout doit être payé ailleurs.
- **Trois marges sont minces** : le sens (0,04 s), le logo seul (0,09 s) et « Favorable » (0,15 s). Le mode de lecture doit les confirmer à l'image près.
- **Les trois soirs sont une hypothèse.** Je ne sais pas s'ils se lisent comme « le temps qui passe ».
- **Les mesures 3 et 11 sont denses.** Un parent peut les trouver rapides.
- **Le premier écran** peut se lire comme celui d'une « appli politique ».
- **Le plafond reste celui de la Direction artistique** : 7 sur 10 avec ces outils, pas le niveau d'un studio d'animation.
- **Lecture partielle des sources.** Je n'ai pas relu en entier le journal, `docs/projet.md`, `docs/produit.md` ni `docs/vision.md`, contrairement à ce que demande ma définition. Le brief limitait la lecture aux entrées citées.
- **À tester avec cinq personnes qui ne connaissent pas le jeu**, sur leur téléphone, dans la messagerie, d'abord sans le son :
  - « Arrête-toi quand tu décroches », en notant la seconde ;
  - « Le premier écran, il parle de quoi ? » (guetter « élection », « politique ») ;
  - « Qu'avait parié le joueur ? » (attendu : Hugo) et « Qui avait dit Défavorable ? » (attendu : Marie) ;
  - « La barre te dit quoi ? » (guetter « un sondage ») ;
  - « Les anneaux qui reviennent, tu as compris quoi ? » ;
  - « Les ronds sur la ligne ? » (guetter « la gauche et la droite ») ;
  - « Le trait sous « croit savoir », tu l'as vu ? » ;
  - chez un parent, « C'est trop rapide ? » ;
  - « Tu y jouerais avec qui ? ».

**Fichiers lus :**
- .claude/agents/motion.md
- docs/decisions.md (entrées citées)
- docs/etape-6/rapports/video-refaite-histoire-game-design.md
- docs/etape-6/rapports/video-refaite-mouvement.md
- docs/etape-6/rapports/video-refaite-extrait-v3-construit.md
- docs/etape-6/rapports/video-refaite-extrait-v2-mouvement.md, -v2-da.md, -v2-ux.md, -v2-coherence.md
- docs/etape-6/rapports/video-refaite-extrait-v3-verificateur.md
- (scratchpad) motion-extrait-guitare-v3/motion-extrait-planche.png
- (scratchpad) motion-extrait-guitare-v3/carte.json
- (scratchpad) motion-extrait-guitare-v3/motion-extrait-minutage.json
- (scratchpad) musique-porteur-4/upbeat-temps.json
