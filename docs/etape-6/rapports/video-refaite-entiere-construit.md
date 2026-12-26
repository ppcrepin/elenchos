<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, la vidéo entière : le rapport du constructeur

## Ce qui est fait

La vidéo entière est rendue : 41,675 s, 1250 images à 30 i/s, en 1080 × 1920. Elle est muette, avec une piste silencieuse ; la musique est à monter par vos soins.

- **La musique.** Le temps 0 de la vidéo correspond à 86,912 s de la piste guitare (carte `entiere-carte.json`, recopiée dans la page). La musique joue sans coupure.
- **Les huit parties de la synthèse** sont montées dans l'ordre : le vote, « Tes proches aussi. », l'extrait, huit à la table, la barre, le portrait, le nom, la mention.
- **Images d'essai regardées avant le rendu complet :**
  - l'image 0 (le vote) ;
  - la barre au « paf » ;
  - le portrait à 32,4 s ;
  - la dernière image.
- **Après le rendu**, j'ai aussi regardé :
  - la planche contact en cinq morceaux ;
  - les quatre images de la copie pour messagerie ;
  - des gros plans sur le gros plan de Marie, sur la sortie de la table et sur le cadre du bas.
- **Corrections faites après ces regards :**
  - **Le passage au logo maître.** Il différait jusqu'à 52 niveaux sur 255, sur l'anneau. L'anneau fermé est maintenant découpé dans l'image du fichier maître elle-même. Au moment de l'échange, l'écart restant est d'au plus 7 sur 255, sur les bords du dessin : invisible.
  - **La barre.** Des fils sombres apparaissaient entre deux gouttes de la même case quand la barre grossit. Elles se chevauchent maintenant d'un pixel.
  - **Le huitième rond.** La table partait avant qu'il soit posé. Elle part maintenant une double-croche plus tard, et plus vite (0,32 s). Le rail et la première goutte sont décalés pour ne plus croiser la table qui sort.
- **Les trois corrections du Vérificateur :**
  - **La cédille de « Ça alors ! ».** Le gros plan sur Marie passe de 1,25 à 1,20 et le cadre est recentré. La cédille est à environ 40 px au-dessus du bord doré.
  - **La marge d'Inès.** Son rond est à 72 px du bord droit ; le mot « Marie » de la carte est à 109 px du bord gauche.
  - **L'étiquette du soir.** La pastille est retirée : c'est un texte simple, avec un halo sombre.
- **Contrôles, tous passés :**
  - les 17 lectures sont OK ;
  - aucun chevauchement de textes ;
  - aucun rond qui en recouvre un autre (le portrait mis à part, où c'est voulu) ;
  - aucun écart de mise en page ;
  - le plus long intervalle sans début ni fin de geste fait 0,95 s (plafond 1,0 s) ;
  - les images fixes ne se suivent qu'à la carte de fin (au plus 0,83 s) ;
  - la dernière image est identique, pixel pour pixel, au logo maître rendu seul.

## Le minutage réel

| Partie | De | À | Repères |
|---|---|---|---|
| Le vote (M1–2) | 0,00 | 4,64 | vague 0,00 ; boucle du crayon 0,86–1,21 ; enfoncement 1,21 ; saut 1,79 ; chute des quatre 2,35 ; « Favorable » se retourne 2,86 ; vol sous Toi 3,44 ; Toi hoche la tête, le sujet sort et la caméra recule 4,04 |
| « Tes proches aussi. » (M3) | 4,51 | 7,04 | proches 4,95 / 5,25 / 5,55 ; deux mélanges 6,43 et 6,74 ; image 0 de l'extrait 7,036 |
| L'extrait (M4–10) | 7,04 | 23,99 | pari écrit 10,64 ; soulignement 11,84 ; deux hochements 12,45 ; 18:00 à 13,35 ; révélation 19,18 ; « Ça alors ! » 21,60 ; clin d'œil 22,94 ; recul 23,41 |
| Huit à la table | 23,55 | 24,46 | quatre ronds 23,55 / 23,70 / 23,84 / 23,99 ; la table sort 24,14–24,46 |
| La barre (M11–12) | 24,44 | 28,79 | gouttes 24,37–25,65 ; joints 25,80 ; paf 26,40 ; « Favorable » 27,48 ; reflet 28,19 |
| Le portrait (M13–14) | 28,79 | 33,00 | ligne 28,79 ; mots 28,96 ; trois soirs 29,40 / 30,00 / 30,60 ; proches 30,83 / 31,13 / 31,43 ; sourire 32,39 |
| Le nom (M14 T4–M18) | 33,00 | 41,675 | fusion 33,00 ; volet du mot 33,23 ; guillemets 33,60 ; image maître dès 33,70 ; ἔλεγχος 35,03 ; le sens 36,46 ; soulignement 37,80 ; « Fait pour l'iPhone. » 39,65 ; la lumière baisse 40,38–41,33 |

## Les lectures

Plancher = signes / 17 + 0,5 s ; le logo seul et ἔλεγχος seul ont un plancher fixé.

| Texte | Plancher | Lecture | Verdict |
|---|---|---|---|
| L'encadrement des loyers | 1,912 | 4,067 | OK |
| Tes proches aussi. | 1,559 | 2,000 | OK |
| Qui a dit quoi ? | 1,441 | 2,033 | OK |
| Hugo, sûrement. | 1,382 | 1,933 | OK |
| 18:00 | 0,794 | 1,200 | OK |
| C'était Marie. | 1,324 | 1,867 | OK |
| Ça alors ! | 1,088 | 1,700 | OK |
| « Inès » (carte) | 0,735 | 1,167 | OK |
| « Marie » (carte) | 0,794 | 5,100 | OK |
| Ton cercle | 1,088 | 1,500 | OK |
| Favorable (barre) | 1,029 | 1,167 | OK |
| La précaution · L'innovation | 2,147 | 3,900 | OK |
| Le logo seul | 1,500 | 1,567 | OK |
| ἔλεγχος seul | 1,000 | 1,133 | OK |
| Le sens | 2,912 | 2,967 | OK |
| Fait pour l'iPhone. | 1,618 | 1,867 | OK |
| La mention | 2,206 | 33,000 | OK |

## Les écarts au brief, et pourquoi

1. **« Ton cercle » est entier à M11 T2** (il commence 4 images avant), pas à T1. À T1, la table est encore en train de sortir.
2. **La table sort à M11 T1 + ¼ temps**, et non sur T1, pour que les huit soient vus ensemble. Le rail est décalé à T1 + ¾, et la première goutte tombe plus vite (0,22 s), pour ne rien croiser.
3. **Le retour aux places pour les huit.** Marie et Hugo regagnent leur place un demi-temps après Toi, quand la caméra a assez reculé. Plus tôt, le prénom de Marie sortait du cadre.
4. **Les trois zooms touchés.**
   - **Le suspense monte à 1,40, au lieu de 1,35.** À ce cadrage, le bord doré finit sous l'étiquette du bas.
   - **Le saut de Toi à la révélation passe de 80 à 55 px.** Son prénom reste ainsi au-dessus de la mention.
   - **Le gros plan sur Marie passe de 1,25 à 1,20**, recentré : c'est la correction de la cédille et de la marge d'Inès.
5. **Le portrait.** Les proches n'ont pas de prénom ; seul Toi garde le sien. Ils se serrent derrière Toi : Inès à gauche, Hugo à droite, Marie au-dessus.
6. **La barre suit le dessin validé, avec huit gouttes**, une par personne, qui se soudent en cinq morceaux.
7. **Le logo se construit avec les pièces du fichier maître** : l'anneau tracé, puis découpé dans l'image maître ; les guillemets qui glissent et se pincent ; le mot dévoilé par un volet. À M15 T1 + 0,1 s, l'image maître prend le relais. Le mot n'est jamais recomposé avec une police.
8. **Deux effets de lumière passent sur le logo, que le brief ne demandait pas :**
   - un reflet de 0,35 s à M15 T2 + ½ ;
   - un éclat qui fait le tour de l'anneau à M16 T3, pendant 0,45 s.

   Aucun n'est sur la dernière image. Si la règle du logo (« ni ombre, ni dégradé ») vaut aussi pour un effet passager, chacun se retire en une ligne.
9. **Sur le dernier accord, la lueur et le soulignement s'éteignent** en 0,95 s. Les 0,35 dernières secondes montrent la carte de fin seule, avec le logo maître exact.
10. **L'outil de contrôle a été ajusté.** Un texte en train de paraître, ou qui sort avec la table, est marqué « en transition, non contrôlé ». Le contrôle de ἔλεGχος mesure la boîte réelle du mot.

## Fichiers

Dans `(scratchpad) motion-video/` :
- la vidéo : `(scratchpad) motion-video/motion-video.mp4` (7,0 Mo) ;
- la copie pour messagerie : `(scratchpad) motion-video/motion-video-messagerie.mp4` (720 × 1280, 5,8 Mo) ;
- ses quatre images : `(scratchpad) motion-video/motion-messagerie-0s.png`, `-12s.png`, `-27s.png`, `-40s.png` ;
- la planche contact, une image toutes les 0,5 s : `(scratchpad) motion-video/motion-video-planche.png` ;
- les images d'origine de la planche : `(scratchpad) motion-video/motion-images/` ;
- le minutage : `(scratchpad) motion-video/motion-video-minutage.json` ;
- les sources :
  - `(scratchpad) motion-video/motion-video.html` ;
  - `(scratchpad) motion-video/motion-rendre.js` ;
  - `(scratchpad) motion-video/motion-verif.js`.

Les commandes se lancent avec `NODE_PATH=(outils node) node motion-rendre.js` suivi de `--video`, `--lectures` ou `--images t1,t2`.

Les fichiers de travail sont effacés. Rien n'est écrit dans le dépôt : `git status` est vide. `motion-extrait/` et les dossiers `-guitare*` et `-orchestre*` n'ont pas été touchés.

## Limites

- **Le bord doré traverse la mention** pendant la montée lente du suspense, de 18,6 à 19,0 s environ. Le texte reste dessus, avec son halo sombre, et se lit. Un zoom de 1,08 à 1,40 ne peut pas l'éviter.
- **Marie passe sur le mot « Marie » de la carte** pendant environ 0,2 s, quand elle rejoint sa place (vers 23,7–24,0 s).
- **La première goutte passe derrière « Ton cercle »** pendant qu'il paraît. Le titre étant encore transparent, elle se voit à travers pendant une image.
- **Les bords des halos du portrait** sont un peu marqués.
- **Le contrôle des ronds ne couvre pas le portrait**, où ils se chevauchent exprès. Les textes en transition ne sont pas contrôlés en position.
- **Ma vérification reste celle de l'auteur.** Le regard du Vérificateur, sur un autre modèle, reste à faire.
