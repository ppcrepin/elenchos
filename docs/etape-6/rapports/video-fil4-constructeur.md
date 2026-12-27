<!-- Rapport du constructeur (Mouvement), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La vidéo « Pas de politique à table », la passe de corrections : le rapport du constructeur

La vidéo corrigée est faite. Elle dure 41,667 s (1 250 images), la même durée que motion-fil3, avec la musique. Les dix corrections sont faites, la dixième en partie : la bulle de la chute faisait déjà plus de 48 px.

Rien n'a été écrit dans le dépôt : `git status` est vide. motion-fil3 n'a pas été modifié. Il m'a fallu environ 95 minutes, au lieu des 80 prévues.

## Les fichiers

Tout est dans `(scratchpad) motion-fil4/` :
- `motion-fil4-entiere.mp4` : 1080 × 1920, avec la musique ;
- `motion-fil4-entiere-muette.mp4` : piste son muette ;
- `motion-fil4-entiere-messagerie.mp4` : 720 × 1280, avec le son ;
- `motion-fil4-maitre.mkv` : la version sans perte, d'où sortent les trois vidéos et les images.

Les planches du test sont dans `(scratchpad) sp-c/` et `(scratchpad) sp-d/`, fichiers `1.png`, `2.png` et `3.png` :
- les deux dossiers sont identiques à l'octet près (même empreinte md5) ;
- 1 200 × 2 132 px, une grille de 4 × 4, des cases de 300 px de large ;
- une image par seconde, prise à l'heure exacte (images 0, 30, 60…), l'heure écrite en haut à gauche ;
- la planche 3 n'a que 10 cases remplies (32 à 41 s) ; les 6 autres sont noires.

Les images en pleine taille (540 px de large) sont dans `(scratchpad) motion-fil4/images/` : `fil4-16.00s.png`, `fil4-17.60s.png`, `fil4-18.20s.png`, `fil4-19.20s.png`, `fil4-20.50s.png`, `fil4-24.80s.png`, `fil4-25.50s.png`, `fil4-27.00s.png`, `fil4-34.50s.png`, `fil4-38.40s.png`. Je les ai toutes regardées en pleine taille. Des images de contrôle en 1080 × 1920 sont dans `essais/` (`e-<instant>.png`).

Les sources, dans le même dossier :
- `motion-fil4-patch.py` et `motion-fil4-neuf.js` fabriquent `motion-fil4.html` à partir d'une copie de motion-fil3.html ;
- `motion-fil4-rendre.js` : le rendu, en segments A, B et C ;
- `motion-fil4-son.py` : le son ;
- les contrôles : `motion-fil4-mesure-son.py`, `motion-fil4-verif.js`, `motion-fil4-doigts.js`, `motion-fil4-verif-moustache.js`, `motion-fil4-contraste.js` et `motion-fil4-contraste.py`.

## Les corrections, une par une

**1. Les doigts des proches ne touchent aucun cran : fait.**
- Pour Mamie, Tonton, Papa et le cousin, la main arrive par en dessous. Elle se pose sur le bord bas de la carte, sous la rangée de ronds, puis repart par en dessous.
- Au toucher, toute la carte s'éclaire : un voile miel sur toute la carte et un halo autour. C'est la même lueur pour tous, elle ne dit rien de la position.
- Seul le téléphone de la fille porte une marque sur un cran.
- Contrôle automatique, une image tous les 1/120 s entre 13,0 et 18,4 s, avec la mesure à l'écran. Le plus petit écart entre la main et le rond le plus proche :

| Proche | Main visible | Plus petit écart |
|---|---|---|
| Mamie | 15,94 à 16,40 s | 14 px, à 16,21 s |
| Tonton | 17,14 à 17,60 s | 10 px |
| Papa | 17,74 à 18,20 s | 13 px |
| Le cousin | 18,07 à 18,40 s | 13 px |

- Aucun contact. Le rond le plus proche est toujours le 3e, celui du milieu, sous lequel la main passe.
- Preuves : `images/fil4-16.00s.png` (Mamie), `fil4-17.60s.png` (la main de Tonton repart, celle de Papa arrive), `fil4-18.20s.png` (le cousin), et `essais/e-16.10.png` et `e-17.30.png` (une carte éclairée).

**2. La carte à deviner se lit : fait.**
- À 19,06 s, elle sort du téléphone et vient en grand au centre : environ 305 × 388 px à l'écran.
  - « Contre » est rendu à 78–81 px.
  - Le 1er rond est plein, environ 32 px de diamètre.
- Elle tient au centre jusqu'à 19,64 s.
- De 19,64 à 20,70 s, elle rétrécit et va d'un seul trait se poser sous Tonton, pendant que la fille le regarde.
  - C'est un écart avec motion-fil3 : elle ne passe plus par la table, à côté du téléphone.
  - Raison : sur la planche, à une image par seconde, 19,0 s tombe avant son arrivée. Ainsi, à 20,0 s, elle est encore grande, « Contre » à environ 49 px.
- Aucune seconde ajoutée.
- L'onde qui marquait son arrivée sur la table est retirée.
- Preuves : `images/fil4-19.20s.png`, `fil4-20.50s.png`, et `essais/e-20.00.png`.

**3. La révélation dit qui et quoi : fait, avec la bulle.**
- À 23,99 s, la carte quitte Tonton, vole chez Mamie, se retourne et grandit jusqu'à 1,45 fois sa taille.
- Sa face est redessinée : le visage de Mamie (chignon, lunettes, clin d'œil), « Contre » dessous, et l'échelle avec le 1er rond plein.
  - « Contre » est lisible de 24,30 à 28,77 s, à 33–60 px.
  - La carte reste chez Mamie jusqu'à la coupe de 28,79 s.
- Sous Tonton, la place vide reste en pointillé clair (5 px) d'environ 23,99 à 25,5 s, puis s'efface jusqu'à 25,84 s.
- J'ai jugé que la place vide ne suffisait pas sur une image arrêtée. J'ai donc ajouté près de la fille sa bulle « C’était Mamie ! » :
  - même écriture et même crayon que les bulles du jour ;
  - elle paraît à 25,28 s et reste jusqu'à 28,79 s ;
  - rendue à 50–60 px, lisible 3,4 s (il en faut 1,4 s).
- Pas de croix, pas de pénalité : la fille rit ensuite comme avant.
- Preuves : `images/fil4-24.80s.png` (la carte chez Mamie, la place vide sous Tonton), `fil4-25.50s.png` (les deux, plus la bulle) et `fil4-27.00s.png`.

**4. La mention n'est jamais recouverte : fait, par les deux moyens.**
- **Le recadrage.**
  - Le gros plan de Mamie remonte de 150 px.
  - Le téléphone de 13,0 s rétrécit vers le centre.
  - Dans tous les plans fixes, rien d'important ne descend sous 1 470 px (contrôle image par image).
- **Il reste deux mouvements de caméra** : l'aller vers Mamie (14,90 à 15,4 s) et le retour (16,65 à 17,17 s). On y voit les autres proches, la fille et son téléphone passer sous 1 470 px : 69 images en tout.
  - C'est inévitable dans un zoom vers le haut de l'image.
  - Pendant le gros plan, ils sont hors de l'image ou à peine visibles tout en bas, sous le voile.
- **Le voile** : il couvre la nuit, de 12,95 à 28,79 s.
  - Il reprend la couleur du fond, qui s'assombrit à 18:00. Il passe de 0 à 92 % entre 1 440 et 1 500 px, puis reste à 92 % jusqu'en bas.
  - Il est posé sous les coins assombris, l'heure, les mots et la mention : il ne se voit que sur ce qui passe dessous.
- **Contraste mesuré**, cœur des lettres contre fond médian, sur des images rendues avec et sans la mention :
  - sur le crème (0,5 ; 3,0 ; 5,5 ; 29,5 ; 31,0 ; 33,3 s) : 8,9 pour 1, et 8,7 pour 1 au pire ;
  - la nuit : 9,5 à 11,3 pour 1 ;
  - au pire 7,3 pour 1, à 15,0 s, quand le visage de la fille passe sous le voile.
- Une seule teinte par fond suffit. Les mots et la place de la mention (1 528 px) ne changent pas.
- Preuves : `sp-c/1.png` (15 s), `sp-c/2.png` (16 et 17 s), `images/fil4-16.00s.png`.

**5. La proposition plus courte : fait.**
- « Interdire les écrans à la cantine. », sur deux lignes, rendue à 56 px.
- La carte descend de 50 px dans l'écran du téléphone.
- Preuve : `sp-c/1.png`, de 7 à 12 s.

**6. Le titre et le curseur du portrait : fait.**
- Le titre devient « Vote après vote, / ton portrait se dessine. », en 84 px, lisible 4,0 s.
- Le halo de la fille se resserre comme avant, et son centre glisse de 100 px vers « La précaution », en trois temps (−30, −65, −100 px) : il finit à x 440, sur une ligne qui va de 160 à 920.
- Son visage reste au centre. Le déplacer collait sa mèche à la moustache de Papa, comme dans motion-fil2.
- Les halos et les visages des proches restent au milieu.
- Preuves : `images/fil4-34.50s.png`, `sp-c/3.png` (36 et 37 s).

**7. Le logo à 38,4 s : fait.**
- Un fondu enchaîné remplace la coupe franche.
- La dernière image entièrement du fil 4 est la 1 147e (38,23 s). Les images 1 148 à 1 156 mêlent les deux, à moitié chacune à 38,40 s. La 1 157e (38,57 s) est entièrement la fin de motion-fil2.
- Cela fait 9 images mêlées. Le calage de la fin est vérifié : écart nul aux deux bouts.
- La durée ne change pas.
- Preuve : `images/fil4-38.40s.png` : « ἔλεγχος » et la devise apparaissent à moitié.

**8. Les deux raccords de musique : faits, et mesurés.** Le détail est plus bas. En bref, j'ai déplacé les deux fondus. Dans motion-fil3, au raccord de 38,4 s, le fondu tombait sur l'attaque du temps, qui était coupée. Elle est maintenant jouée entière.

**9. Les contrôles automatiques de motion-fil2 : relancés.** Les résultats sont plus bas. La moustache et les ronds sont bons. Il reste un trou de 1,51 s sans geste, hérité de motion-fil3.

**10. Les choix bon marché.**
- **Fait** : les pouces passent devant le cadre du téléphone, qu'ils mordent de 20 px, au ton lin avec un fin contour. Le doigt passe au même ton lin. À 11,24 s, il ne couvre pas « Pour ». Preuve : `essais/e-11.30.png`.
- **Fait** : le téléphone de 13,0 s va vers le centre. Il finit à la taille et à la place du téléphone de la scène qui suit (y 850), ce qui fait un raccord net. Preuve : `essais/e-13.00.png`.
- **Pas touché** : « Alors, tu m’as devinée ? » est déjà rendu à 58–59 px, mesure prise dans la page. L'estimation de 36–40 px venait d'une vignette ; la police manuscrite a de petites lettres.

## Le déroulé, avec les mots exacts

- **0 à 6,7 s** : l'intro, inchangée. « On parle politique ? »
  - La mention « Proposition, proches et réponses inventés. » est là dès la première image et jusqu'à 37,8 s.
- **6,73 s** : le volet s'ouvre. À 6,93 s, la carte paraît : « Interdire les écrans à la cantine. »
- **7,04 à 9,95 s** : « Chaque jour, une proposition politique. »
  - À 8,85 s, l'échelle paraît : cinq ronds identiques, « Contre » à gauche, « Pour » à droite.
- **10,05 à 18,36 s** : « Chacun vote, chez soi. »
  - 10,05 s : le doigt entre.
  - 11,24 s : il touche le 4e cran.
  - 11,84 s : l'écran luit.
  - 12,45 à 13,05 s : le téléphone rétrécit vers le centre.
  - 13,05 s : on est chez la fille. Les cartes à cinq ronds volent vers les proches (13,2 à 14,55 s).
  - 14,84 à 16,65 s : le gros plan chez Mamie, remonté. À 16,05 s, elle touche le bord bas de sa carte, qui s'éclaire puis repart.
  - Même geste pour Tonton (17,25 s), Papa (17,86 s) et le cousin (18,16 s).
- **18,46 à 21,96 s** : « Le lendemain, tu devines : qui a voté quoi ? »
  - 18,46 s : le téléphone vibre.
  - 19,06 s : la carte « Contre » paraît en grand, au centre, et y reste jusqu'à 19,64 s.
  - 19,64 à 20,70 s : elle rétrécit et se pose sous Tonton.
  - 20,85 s : la fille hoche la tête.
  - 21,46 s : « 17:59 ».
- **22,06 à 26,30 s** : « À 18h, tout se révèle. »
  - 23,27 s : « 18:00 », la nuit tombe.
  - 23,99 s : la carte va chez Mamie. Elle montre son visage et « Contre ». La place vide reste en pointillé sous Tonton jusqu'à environ 25,5 s.
  - 24,61 s : Mamie fait un clin d'œil.
  - 25,22 s : la fille reste bouche bée. À 25,28 s, sa bulle : « C’était Mamie ! »
  - 26,40 s : elle rit, puis Tonton, puis elle encore, puis le cousin.
- **28,79 à 33,6 s** : le dimanche suivant. « Alors, tu m’as devinée ? » (de 30,0 à 33,6 s).
- **33,6 à 38,4 s** : « Vote après vote, ton portrait se dessine. », avec « La précaution » et « L’innovation ». Le halo de la fille glisse vers « La précaution ». La fusion dans le logo commence à 37,8 s.
- **38,27 à 38,53 s** : le fondu enchaîné.
- **Jusqu'à 41,67 s** : la fin de motion-fil2, inchangée : « Elenchos », « ἔλεγχος », « Mettre à l’épreuve ce qu’on croit savoir. », « Fait pour l’iPhone. »

Toutes les phrases à l'écran tiennent la règle de lecture. Les tailles, rendues image par image :

| Texte | Taille rendue |
|---|---|
| Les quatre phrases d'étape | 66–69 px |
| « 17:59 » et « 18:00 » | 112 px |
| « La précaution » et « L’innovation » | 56 px |
| La mention | 44 px |

Le contrôle des marges (96 à 984 px en largeur, 120 à 1 720 px en hauteur) ne trouve aucun écart. Il ne signale des textes sous 30 px que pendant les transitions : quand le téléphone rétrécit (12,8 s), et quand la carte paraît ou se retourne (19,1 et 24,2 s).

## Les mesures du son

**Le niveau (volumedetect) :**

| Fichier | Moyenne | Pic |
|---|---|---|
| La vidéo avec musique | −18,5 dB | −6,3 dB |
| La copie messagerie | −19,0 dB | −7,0 dB |
| La muette | −91 dB | −91 dB |

- La vidéo avec musique est à −16,3 LUFS, avec une crête à −6,3 dBFS. Le pic du son monté est à 31,78 s, hors des raccords.
- La copie messagerie a bien du son. Elle est baissée de 0,5 dB, comme dans motion-fil3.

**Les raccords.** Le montage du son est le même que dans motion-fil3, et le calage avec l'image ne change pas. Seule change la place des deux fondus : 14 ms à puissance constante, entre 48 et 34 ms avant le temps. C'est le creux juste avant l'attaque.
- **Pourquoi** : dans motion-fil3, au raccord de 38,4 s, l'attaque du morceau qui entre commence vers −30 ms, avant le fondu, qui l'a donc coupée.
- **Pourquoi pas juste avant l'attaque** : un fondu de −34 à −20 ms faisait monter le pic à −4,9 dBFS, parce qu'il additionnait deux attaques. Je l'ai écarté.
- **Sur un temps** : les raccords restent sur les temps 14 et 64 de la carte de la guitare.

Mesures sur le son monté :
- **Raccord de 8,243 s.**
  - Aucune marche : le plus grand saut d'un échantillon vaut 0,47 fois les sauts ordinaires de la seconde voisine.
  - L'attaque est entière, à −2 ms, +12,6 dB en 2 ms (+7,9 dB seulement dans motion-fil3).
  - Pic : −11,3 dBFS, sous les attaques voisines (au plus fort −7,9).
- **Raccord de 38,406 s.**
  - Aucune marche : rapport 1,02.
  - L'attaque est entière, à −18 ms, +12,1 dB en 2 ms (9,5 dB dans motion-fil3).
  - Pic : −7,4 dBFS, le niveau de cette même attaque dans le son d'origine (−7,4), à peine sous les attaques voisines (au plus fort −7,0).
- Les mêmes mesures, sur le son décodé du mp4, donnent les mêmes résultats à 0,4 dB près.

## Les contrôles automatiques

Les deux premiers scripts de motion-fil2 suivaient le temps de l'histoire. Je les ai réécrits en temps de vidéo (`motion-fil4-verif.js`) ; le script de la moustache a seulement changé de page.
- **La moustache de Papa**, sur 1 268 visages : le plus petit écart entre la bouche et la barre est de 4,5 unités, à 33,37 s. La barre dépasse l'écart des yeux d'au moins 11,2 unités, à 20,17 s. Ce sont les valeurs de motion-fil2.
- **Le recouvrement des ronds** : aucun.
- **L'écart entre le « e » et le « ? »** : 13 px dans les deux bulles.
- **Le plus long moment sans geste, de 0 à 38,4 s** : environ 1,51 s, de 7,34 à 8,85 s.
  - Le script affiche 1,36 s, en comptant le soupir de la fille, caché sous le gros plan.
  - Pendant ce temps, on lit la phrase d'étape et la proposition ; le téléphone s'approche à peine et les pouces bougent.
  - Ce trou était déjà dans motion-fil3. Je ne l'ai pas comblé : l'échelle est calée sur le temps 15.
  - Les suivants durent 0,91 s (de 9,15 à 10,05 s, et de 22,36 à 23,27 s), puis 0,60 s au plus.

## Décisions touchées

- **D-160 point 3 et D-172 point 3** (« tous au milieu ») : le curseur de la fille penche vers « La précaution », comme l'a tranché l'orchestrateur. Les proches restent au milieu.
- **D-086 point 1 et D-172 point 4** (la fin du logo) : il en reste toujours la moitié, mais elle arrive par un fondu.
- **D-173 point 3** :
  - « C’était Mamie ! » est un texte nouveau à l'écran : UX doit le relire ;
  - la nouvelle proposition doit être revérifiée par Contenu.
- **D-173 point 2** : toute retouche de l'image fait refaire le test à l'aveugle, avec de nouveaux spectateurs.

## Limites

- **Je n'ai regardé que des images arrêtées**, une centaine, jamais la vidéo à vitesse réelle.
- **Personne n'a écouté les deux raccords** : ils ne sont jugés que sur la mesure.
- **Ce que voit la planche** : à 19,0 s, la carte à deviner n'est pas encore là, elle paraît à 19,06 s. On la voit en grand seulement à 20,0 s.
- **Le trou de 1,51 s sans geste** (7,34 à 8,85 s) est à la limite de la règle du mouvement. Il est hérité de motion-fil3.
- **Pendant les deux mouvements de caméra vers Mamie**, des visages passent sous la mention. Le voile les couvre à 92 %. Sur l'image de 15,0 s, le visage de la fille se devine sous la mention, qui reste à 7,3 pour 1.
- **Le voile assombrit tout le bas de l'image la nuit.** C'est invisible sur le fond de nuit, mais ce n'est plus le recadrage seul qui était préféré.
- **Les éléments neufs n'ont été relus ni par la Direction artistique ni par UX** : la face redessinée de la carte de Mamie, plus petite que l'ancienne ; la place vide en pointillé ; la bulle ; la lueur des cartes ; les pouces, qui peuvent encore ressembler à des boutons.
- **Le visage de la fille reste au centre du portrait** : seul son halo penche. Une fois les halos des proches posés, l'ensemble ne penche plus que d'environ 40 px vers la gauche.
- **Rien n'a été relu.** Ni Cohérence, ni le Vérificateur (avec le modèle de relecture, D-071), ni un nouveau test à l'aveugle n'ont vu cette version.
