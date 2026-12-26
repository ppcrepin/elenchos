<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, l'extrait animé, version 2 : le rapport du constructeur

Tous les fichiers sont dans `(scratchpad) motion-extrait/`. Je n'ai rien écrit dans le dépôt (`git status` est vide).

**Vidéo :**
- `(scratchpad) motion-extrait/motion-extrait.mp4`
- copie messagerie : `(scratchpad) motion-extrait/motion-extrait-messagerie.mp4`

**Page source et scripts :**
- `(scratchpad) motion-extrait/motion-extrait.html`
- `(scratchpad) motion-extrait/motion-rendre.js`
- `(scratchpad) motion-extrait/motion-verif.js` (vérification image par image)

**Images à vérifier :**
- planche contact : `(scratchpad) motion-extrait/motion-extrait-planche.png`
- les 26 images en pleine taille : `(scratchpad) motion-extrait/motion-images/`
- les deux images de la copie messagerie : `(scratchpad) motion-extrait/motion-messagerie-3-5s.png` et `(scratchpad) motion-extrait/motion-messagerie-10-5s.png`
- minutage : `(scratchpad) motion-extrait/motion-extrait-minutage.json`

La version 1 est gardée avec le suffixe `-v1` (vidéo, page, planche, script, minutage, et les deux images de la copie messagerie de la v1).

## Les visages, d'abord

J'ai fait l'image d'essai avant tout le reste.
- **Premier essai :** il faisait émoticône bon marché (grosse bouche noire, joues partout). Fichier : `(scratchpad) motion-extrait/motion-visages-essai-1.png`.
- **Simplification :** les bouches sont plus petites et moins creusées. Les joues n'apparaissent que dans le rire et la joie. Tout le visage tourne avec le regard.
- **Image retenue :** `(scratchpad) motion-extrait/motion-visages-essai.png`.
- **Deux expressions ajoutées** aux cinq demandées : « content » (Toi, à 7,15 s) et « malice » (Marie, après la révélation).

## Ce qui a changé

Les points 0 à 8 de la synthèse sont appliqués :
- **Les personnes :** visages, clignements de 4 images, prénoms entiers dans une étiquette lin. Toi a un rond de 196 px à double filet et bat une fois à 1 s.
- **Le cadre est rempli :** table de 1000 px, ronds à cheval sur le bord.
- **Le texte :** une seule ligne, toujours en haut, une phrase à la fois.
- **L'image 0 est complète**, et les cartes se retournent sur des croches.
- **La boucle :** elle reste sur Hugo jusqu'au bout, passe en lin du soir le soir, et Hugo reste un temps entier sur la carte « Marie ».
- **Les cartes retournées** gardent leur position en petit, en haut à gauche.
- **Trois cadrages de caméra**, plus le coup et le recul.
- **La fin :** rapprochement, sept éclats, quatre rires à 45 px, clin d'œil de Marie.
- **La matière :** dégradé, grain, chant et ombres le jour ; lampe, ombres rayonnantes, ronds lin du soir, coins assombris et filet miel le soir.
- **Supprimés :** la barre grise, les points du tampon et les cercles des places vides. Le verrou est devenu un « clac » des cartes.

**Les verres :** essayés sur deux images (`motion-images/motion-image-verres-03.60.png` et `-07.60.png`), puis écartés. Ils se lisent comme des jetons ou des places vides et font concurrence aux visages.

## Le minutage réel (120 bpm, 12,5 s)

| Instant | Ce qui se passe |
|---|---|
| 0 / 0,25 / 0,5 s | Les trois cartes se retournent |
| 1,0 s | Toi bat, le trait part |
| 1,6 à 2,3 s | La caméra passe à 1,15 |
| 2,0 s | Inès se pose (M2 T1) |
| 2,05 s | La boucle va sur Hugo |
| 2,3 s | Hugo hésite |
| 3,0 s | Hugo se pose (M2 T3) |
| 3,0 à 3,8 s | « Hugo, sûrement. » s'écrit |
| 3,5 s | Marie se pose |
| 4,0 s | Clac (M3 T1) |
| 4,4 à 5,2 s | La caméra revient à 1,00 |
| 4,56 s | « 17:59 » |
| 5,0 s | Il roule vers « 18:00 » |
| 5,4 à 6,0 s | Le volet |
| 6,0 s | Allumage et filet de lumière (M4 T1) |
| 7,0 s | « Inès » paraît (M4 T3) |
| 8,55 s | L'ellipse : « Inès » est resté lisible 1,55 s |
| 8,55 à 9,0 s | La caméra cadre la carte (1,08) |
| 9,0 à 10,0 s | Montée lente jusqu'à 1,35 |
| 10,0 s | « Marie » atterrit (M6 T1), coup de caméra |
| 10,1 s | Toi surpris, l'onde part |
| 10,12 s | « C'était Marie. » |
| 10,25 à 10,7 s | La caméra recule |
| 10,5 s | Hugo hausse les épaules et rentre |
| 10,62 à 11,0 s | Marie vole sur la carte |
| 11,43 s | « Ça alors ! » |
| 11,5 / 11,75 / 12,0 s | Les rires |
| 12,03 s | Marie regarde le spectateur |
| 12,15 à 12,42 s | Le clin d'œil |
| 12,5 s | Coupe |

## Écarts à la synthèse, et pourquoi

- **Durée : 12,5 s.**
- **La grande carte est plus petite et placée plus haut :** 719 × 186 au lieu d'environ 760 × 220, posée à y 815 et inclinée de 1,5°. Centrée, elle couvrait Marie et Inès. Le prénom « Marie » mesure tout de même 120 px.
- **Les positions en petit sont en gris #6B5F57**, le gris discret du jeu, lisible sur lin du soir. L'étain était trop pâle sur la carte claire.
- **La carte « Marie » se retourne en 12 images au lieu de 19.** Avec 19 images, le prénom se lisait 0,3 s avant l'atterrissage et Toi réagissait en retard.
- **Le soir, la boucle lin du soir garde un fin bord brou.** Sans lui, elle disparaît sur les cartes et les ronds clairs.
- **L'onde est faite de deux arcs au-dessus de Toi**, et non d'anneaux complets : un anneau complet traversait l'étiquette du bas.
- **La caméra :**
  - Le zoom du pari est ancré en bas à gauche, pour garder Marie et Toi dans le cadre.
  - Le coup grossit autour d'un point situé entre la carte et Toi, pour que le prénom de Toi ne touche pas l'étiquette.
  - Pendant le gros plan, Inès et Marie, sur les côtés, sont floues et leurs prénoms s'effacent. Ils reviennent à 10,5 s, avant le vol de Marie.
- **Inès et Marie ne clignent plus après 8,4 s** : elles rient ou font le clin d'œil, et leurs clignements tombaient en même temps que ceux des autres.

## Vérifications

- **Format :** H.264, 1080 × 1920, yuv420p, 30 images/s, 375 images, 12,5 s, lecture immédiate (les données de lecture sont en tête du fichier). La copie messagerie fait 720 × 1280 à 1,46 Mbit/s.
- **Mise en page, sur les 375 images :**
  - jamais deux textes en haut à la fois ;
  - tous les textes restent dans x 96–984 et y 120–1720, et font au moins 30 px ;
  - aucun prénom ne touche l'étiquette du bas.
- **Mouvement :**
  - aucune image n'est identique à la précédente ; la plus calme change 685 pixels (en 270 × 480) ;
  - le plus grand écart entre deux débuts d'événements est de 0,88 s, de 3,12 à 4,0 s, pendant que « Hugo, sûrement. » s'écrit encore.
- **Lisibilité au gros plan (10,0–10,1 s) :** « Défavorable » 52 px, « Marie » environ 170 px, l'étiquette de Hugo 56 px, tout dans les marges.
- **Recalage :** il fonctionne. `--bpm 118` donne 12,71 s, une carte des temps mesurée donne 12,7 s, sans aucun écart de mise en page.

## Corrigé après vérification

- **Prénoms coupés au bord :** pendant le gros plan et le vol de retour, les prénoms de Marie et d'Inès sortaient du cadre. Ils s'effacent maintenant.
- **Marge gauche pendant le zoom du pari :** le prénom de Marie la franchissait. La caméra mélange désormais l'échelle et le déplacement, si bien que chaque point va en ligne droite. Les étiquettes de côté sont rapprochées de la table de 66 px.
- **Bas de l'écran :** le coup de caméra, la dérive lente et le battement de Toi poussaient son prénom sur l'étiquette du bas. Les cadrages sont corrigés et l'étiquette de Toi remontée de 7 px.
- **Chevauchement :** « Hugo, sûrement. » et « 17:59 » se recouvraient sur 2 images. Ils sont séparés.
- **Montée de la caméra :** elle était finie avant le suspense. Elle est maintenant coupée en deux, cadrage puis montée lente.
- **Vol de retour d'Inès :** il passait sur la carte de Hugo. L'arc part de l'autre côté.
- **Clignements :** quatre tombaient dans le même quart de seconde vers 11 s. Ils sont étalés.
- **Dernière image :** l'œil de Marie était à moitié fermé et gris. Le clin d'œil est nettoyé (l'œil s'aplatit, puis l'arc prend sa place) et avancé, pour que la vidéo finisse sur l'œil rouvert, avec l'éclat.

## Limites

- **Les visages restent proches d'une émoticône**, par nature. Il faut les juger en mouvement, de préférence avec quelqu'un qui ne connaît pas le projet.
- **La vidéo est muette.** Le rythme est écrit sur une grille à 120 et se recale en une commande, mais « drôle » et « entraînant » ne se jugent pas sans son.
- **Inès et Marie sont floues et sans prénom pendant environ 1,9 s** (de 8,6 à 10,5 s) : c'est le prix du gros plan.
- **Le rendu HTML a ses limites :** pas de vrai flou de mouvement (deux disques fantômes pendant les vols), et le retournement des cartes est une rotation plate.
- **Je n'ai pas regardé la vidéo jouée à vitesse réelle.** J'ai vérifié des images fixes, la planche et les mesures image par image. Le ressenti du rythme reste à juger en lecture.
