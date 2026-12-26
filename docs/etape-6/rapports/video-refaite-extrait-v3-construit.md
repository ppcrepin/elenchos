<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, l'extrait animé, version 3 : le rapport du constructeur

**Fichiers** (dossier `(scratchpad) motion-extrait/`) :
- `(scratchpad) motion-extrait/motion-extrait.mp4` : 1080 × 1920, H.264, yuv420p, BT.709, 30 images/s. 406 images, 13,53 s à 120. Elle est muette, avec une piste aac vide, et le moov est en tête du fichier.
- `(scratchpad) motion-extrait/motion-extrait-messagerie.mp4` : la copie pour la messagerie (720 × 1280, 406 images).
- `(scratchpad) motion-extrait/motion-extrait-planche.png` : la planche contact, une image toutes les 0,5 s.
- `(scratchpad) motion-extrait/motion-extrait-minutage.json` : la table de minutage.
- `(scratchpad) motion-extrait/motion-messagerie-4-5s.png` et `(scratchpad) motion-extrait/motion-messagerie-10-5s.png` : les deux images fixes de la copie messagerie.
- `(scratchpad) motion-extrait/motion-images/` : 28 images.
- Les sources : `(scratchpad) motion-extrait/motion-extrait.html`, `(scratchpad) motion-extrait/motion-rendre.js` et `(scratchpad) motion-extrait/motion-verif.js`.
- La v2 est conservée avec le suffixe `-v2` : vidéo, page, script, planche, minutage, copie messagerie, images fixes, et le dossier `motion-images-v2/`.
- `motion-extrait-guitare/` et `motion-extrait-orchestre/` n'ont pas été touchés. Rien n'a été écrit dans le dépôt : `git status` est vide.

**Commandes** (à lancer dans ce dossier, avec `NODE_PATH=(outils node)`) :
- `node motion-rendre.js --lectures [--bpm N | --temps carte.json] [--detail]`
- `node motion-verif.js [--bpm N | --temps …]`
- `node motion-rendre.js --video [--bpm N | --temps …]`

Attention : `--video` avec une carte écrase les fichiers de ce dossier. Copiez le dossier avant.

## Ce qui a changé

- **A. Le plancher de lecture.**
  - L'ordre des poses est maintenant Inès, puis Marie, puis Hugo en dernier.
  - « Hugo, sûrement. » s'écrit en 0,5 s, puis plus rien ne bouge (seules les respirations de fond restent) pendant 1,5 s à 120.
  - La suite est décalée de deux temps.
  - Il y a un nouveau mode `--lectures`.
- **B. Gestes et attentes.**
  - Chaque geste part sur son temps et dure min(sa durée à 120, le même nombre de temps sur la carte).
  - Les attentes, elles, s'étirent avec la carte.
- **C. L'image du gag.**
  - Hugo reste 1,0 s sur la carte « Marie », de 10,0 à 11,0 s.
  - Sa surprise vient 2 images après l'atterrissage. Il regarde Marie un demi-temps après (10,25 s).
  - Toi réagit 3 images après l'atterrissage.
  - Le recul de la caméra part à 11,0 s.
- **D. Le plan du suspense.**
  - La carte est centrée vers y 760 à l'écran.
  - Toi glisse de 260 px vers la carte, tête levée.
  - Marie et Inès viennent se pencher sur la carte, nettes et entières dans le cadre. On voit trois têtes penchées, plus Hugo sur la carte.
- **E. L'hésitation de Toi.**
  - Ses yeux vont vers « Défavorable », puis « Favorable », puis reviennent, en 0,3 s (de 2,35 à 2,65 s). Sa bouche reste neutre.
  - Hugo reste neutre dans sa boucle.
- **F. La boucle au crayon.**
  - Sur une carte claire, c'est un trait brou de 7,5 px.
  - Sur le fond du soir, c'est un trait lin de 7 px.
  - Il n'y a aucun bord et aucun décalage : la boucle suit le visage de Hugo jusqu'à la fin.
- **G. La fin.**
  - La carte « Marie » redescend au centre, en gardant sa taille et son inclinaison. Inès revient à sa place.
  - 8 éclats miel de 18 × 5 px, à bouts ronds, tombent en 0,5 s.
  - Les trois autres se figent à 13,0 s. La caméra passe de 1,00 à 1,25 sur Marie en 8 images.
  - Marie fait le clin d'œil de la planche d'essai, avec ses joues. On coupe 8 images après le début de la tenue, œil fermé.
- **H. Les visages.**
  - Les ronds sur une carte font 156 px. Les yeux font au moins 14 × 19 px. La bouche a un trait de 7 px.
  - Le jour, chaque rond a un contour brou de 2 px à 25 %.
  - Les joues sont à 45 % le soir et 35 % le jour.
  - L'étirement du rire est plafonné à 8 %.
- **I. Les deux petits signes.**
  - Autour de Toi, il y a maintenant un seul cercle entier, miel, de 3 px à 25 %, qui s'élargit et s'efface.
  - La ligne de base du pari est à y 290.
- **Ajouts.**
  - Un nouveau contrôle, « ronds qui se recouvrent ». Il a révélé qu'Inès traversait Hugo en allant vers la grande carte. Elle passe maintenant à gauche de lui, et aucun rond n'en couvre un autre à aucune image.
  - L'étiquette du soir est posée sur une pastille aux bords fondus, de la couleur du fond. Sans elle, le chant doré de la table barrait le texte dans le gros plan.

## Minutage réel à 120 (13,53 s)

| Instant | Ce qui se passe |
|---|---|
| 1,50 s | Inès se pose |
| 1,65 s | « Qui a dit quoi ? » sort |
| 2,00 s | Marie se pose |
| 2,35 à 2,65 s | Toi hésite |
| 3,00 s | Hugo se pose ; le pari s'écrit de 3,00 à 3,50 s |
| 3,50 à 5,00 s | Le pari est tenu |
| 5,25 s | 17:59 |
| 5,80 s | 18:00 |
| vers 6,5 s | Le soir |
| 7,50 s | « Inès » paraît |
| 9,0 à 10,0 s | Le suspense |
| 10,00 s | « Marie » paraît |
| 11,00 s | La caméra recule |
| 11,75 s | Marie se pose sur sa carte |
| 12,00 s | « Ça alors ! » et les éclats |
| 13,00 s | Les trois autres se figent, la caméra monte sur Marie |
| 13,27 s | L'œil de Marie est fermé |
| 13,53 s | Coupe |

## Lectures (signes ÷ 17 + 0,5 s ; mesurées à l'image près)

| Texte | Plancher | À 120 (13,53 s) | Guitare, 99 bpm (16,30 s) | 136 (12,00 s) |
|---|---|---|---|---|
| Qui a dit quoi ? | 1,441 | 1,667 OK | 2,000 OK | 1,467 OK |
| Hugo, sûrement. | 1,382 | 1,500 OK | 1,933 OK | **1,367 NON** (une image) |
| 18:00 | 0,794 | 0,967 OK | 1,200 OK | 0,833 OK |
| C'était Marie. | 1,324 | 1,567 OK | 1,867 OK | 1,400 OK |
| Ça alors ! | 1,088 | 1,400 OK | 1,600 OK | 1,267 OK |
| « Inès » (carte) | 0,735 | 0,933 OK | 1,167 OK | 0,867 OK |
| « Marie » (carte) | 0,794 | 3,633 OK | 4,267 OK | 3,300 OK |

Sur les trois cartes : aucun chevauchement de textes, aucun rond qui en recouvre un autre, aucun écart de mise en page.

## Pures attentes (doublables sans rien ralentir)

- Ce sont les temps 7 à 8, 8 à 9 et 9 à 10 (de 3,50 à 5,00 s à 120) : la tenue du pari. Ce sont les seules.
- Aucun intervalle ne fait bouger la seule caméra.
- Tous les autres intervalles contiennent un geste ou une attente qui bouge, comme la montée de la carte ou le suspense. Le détail est dans `--lectures --detail`.
- Pour la carte orchestre : doubler l'un de ces trois intervalles règle le NON à 136. Je l'ai essayé sur une carte à 136 avec le temps 8 à 9 doublé : le pari tient alors 1,800 s, toutes les lectures sont OK, et la vidéo dure 12,45 s.

## Écarts et pourquoi

- **Le figé est à 13,0 s et non à 12,0 s à 120.** Tout ce qui suit le pari est décalé de deux temps, à cause du plancher de lecture (point A). La durée totale reste dans la fourchette demandée de 13,5 à 14 s.
- **Les vols sont calés sur leur atterrissage, pas sur leur départ.** C'est la pose qui tombe sur le temps, quelle que soit la carte.
- **Le retour de Toi.** À la révélation, il fait un saut de recul de 80 px. Pendant le recul de la caméra, il rejoint ensuite le bord de la table (y 1410) et non sa place (y 1530). Un retour complet sous le gros plan à 1,35 le mettait sur l'étiquette du bas et le sortait du cadre.
- **Hugo et Toi finissent de 110 à 120 px plus près de la carte.** Sinon, la montée à 1,25 sur Marie ne tient pas entre « Ça alors ! » et l'étiquette.
- **La carte finit à x 526 et non 540,** pour qu'Inès, à sa place (985), ne la touche pas.
- **Le petit texte de position est centré sur le prénom de la carte,** et la colonne du prénom est décalée de 20 px. Ainsi « Marie » reste dans les marges à 1,25.
- **La tenue du clin d'œil avant la coupe dure 8 images (0,267 s),** le nombre entier d'images le plus proche de 0,25 s.
- **L'écriture du pari est en 96 px,** soit 70 px de hauteur de capitale. À 84 px, la capitale ne faisait que 61 px.
- **La boucle est bicolore quand elle chevauche le bord de la grande carte le soir.** Elle est brou sur la carte et lin hors de la carte. C'est la règle F appliquée des deux côtés du bord.
- **Pour l'hésitation, les yeux visent deux points fixes :** la gauche de « Défavorable » et la droite de « Favorable ». Les deux cartes sont à la verticale de Toi : visé au centre, le regard ne bougeait presque pas.
- **« Ça alors ! » ne sort pas : la coupe le termine.**
- **Les clignements sont maintenant calés sur la grille.**

## Limites

- **La tenue du pari est le plus long moment immobile.** Elle dure 1,5 s à 120 et 1,93 s sur la guitare, avec seulement le flottement, les clignements et le tremblé du crayon. C'est ce qui est demandé, mais c'est là que l'œil peut s'ennuyer.
- **Sur une carte plus rapide que 120, les gestes sont comprimés** au nombre de temps qui leur revient. À 136, un vol de 0,38 s passe à 0,34 s. Sur une carte plus lente, ils gardent leur vivacité et ce sont les attentes qui s'allongent.
- **La mesure de lecture compte le temps où le texte est entier, opaque et à sa taille.** C'est une présence à l'écran, pas une lecture vérifiée par une personne.
- **L'extrait est muet :** l'accord avec la musique ne passe que par la carte des temps.
- **Mes relectures visuelles ne remplacent pas le circuit.** Il manque encore Cohérence et Vérificateur, sur le modèle de relecture.
