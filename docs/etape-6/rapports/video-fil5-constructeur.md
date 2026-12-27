<!-- Rapport du constructeur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le carton avant le logo : la fabrication, le rapport du constructeur

V1 est rendue en entier : 46,467 s, 1 394 images, avec la musique. Les trois fichiers sont faits : avec musique, muette, et messagerie. V2 et V3 se rendent par le même paramètre. Je les ai vérifiées sur trois images chacune et avec les contrôles de la page, sans rendu complet.

Rien n'est écrit dans le dépôt (`git status` vide). `motion-fil4` n'est pas modifié (même empreinte md5 pour `motion-fil4.html`). Il m'a fallu environ 70 minutes, au lieu des 45 visées.

## Ce qui est fait

- **Le paramètre.** `motion-fil5.html?carton=V1|V2|V3` (V1 par défaut). Il est fabriqué par `motion-fil5-patch.py`, à partir d'une copie de motion-fil4 et du module `motion-fil5-carton.js`.
- **Le principe.** À 37,802 s, le temps de l'histoire s'arrête sur la fusion pendant une mesure (72 images) ou deux (144 images).
  - Le titre, la ligne, les deux mots et les halos sortent en 0,10 s.
  - Les cinq visages restent et continuent de flotter. Leur flottement revient à sa phase exacte, donc aucun saut au raccord.
  - La mention reste.
  - Puis tout reprend comme dans le fil 4, décalé : la fusion, la mention qui sort avec elle (0,25 s), le mot en volet, le même fondu de 9 images, la même fin du logo.
- **Preuve que le reste n'a pas bougé** (empreintes image par image) :
  - les images 0 à 1 134 de V1 sont identiques au fil 4 ;
  - les images 1 290 à 1 393 sont identiques aux images 1 146 à 1 249 du fil 4, fondu compris.
  - Seules les images 1 135 à 1 289 sont neuves.
- **La typographie** est celle du titre du portrait : Alegreya 700, 84/100 px, lin du soir, centrée.
  - L'entrée : opacité pleine en 0,06 s, échelle de 0,90 à 1 sur le ressort du titre.
  - La sortie : 0,20 s, en montant de 12 px, à partir de la fusion + 0,20 s.
  - Une espace fine insécable avant chaque « ? », comme dans les autres textes de la vidéo.
- **Le trait sous « crois ».** Lin du soir, 6 px, bouts ronds, tracé en 0,30 s. C'est la courbe du soulignement de « croit savoir » à la fin.
- **Pas de clin d'œil de Mamie.**

## Trois écarts au plan, à faire relire

1. **V1 commence à 146 px, et non à 246.** Avec trois lignes et une ligne vide à 246 px, « Et toi-même ? » descendait jusqu'à 646 px. Le chignon de Mamie est vers 570 px : le texte l'aurait recouvert. Le bloc est donc monté d'une ligne. Il garde le même centre que le titre du portrait. Le texte s'étend de 137 à 554 px, à environ 15 px au-dessus du chignon. V2 et V3, sur deux lignes, sont à 246 px.
2. **Les proches regardent déjà la fille dans le fil 4.** Pour que leur regard vers elle se voie, les cinq lèvent d'abord les yeux vers le texte quand il paraît, puis les proches les tournent vers la fille sur le temps suivant.
3. **Les yeux de la fille sont fermés en arcs** (son expression « contente »). Un regard ne se verrait pas. Pour le geste qui accompagne « Et toi-même ? » en V1, elle ouvre les yeux, nous regarde et lève un sourcil. C'est son expression « sûre d'elle » de la fin d'après-midi, sourcil un peu plus haut. Ce geste est de moi : personne ne l'a relu.

## Les instants exacts

**V1** : « Tu crois connaître / tes proches ? », une ligne vide, puis « Et toi-même ? ». Deux mesures, 1 394 images, 46,467 s.
- 37,802 s : le titre, la ligne, les mots et les halos sortent (0,10 s).
- 37,902 s : la question paraît ; les cinq lèvent les yeux vers elle (0,15 s).
- 38,406 s (1er temps de la mesure 15) : les quatre proches tournent les yeux vers la fille (0,20 s).
- 39,613 s (3e temps) : le trait sous « crois » (0,30 s).
- 40,797 s (1er temps de la mesure 16) : « Et toi-même ? » paraît.
- 41,401 s : la fille ouvre les yeux vers nous, un sourcil levé (0,25 s).
- 42,602 s : la fusion ; la mention sort avec elle.
- 42,802 à 43,002 s : le texte sort ; le mot entre en volet à 42,832 s.
- Le fondu va des images 1 292 à 1 300 (43,07 à 43,33 s). La fin du logo est entière dès 43,367 s.

Pourquoi « Et toi-même ? » arrive au 1er temps de la mesure 16 :
- chaque question occupe ainsi une mesure ;
- la première question reste seule 2,9 s, et la règle lui en demande 2,38 ;
- « Et toi-même ? » reste 1,97 s, et la règle en demande 1,26.
- Au 4e temps de la mesure 15 (40,20 s), la première question aurait été rejointe avant d'avoir eu son temps de lecture. Le changement ne tient qu'à un paramètre.

**V2** : « Tu crois connaître / tes proches ? ». Une mesure, 1 322 images, 44,067 s.
- 37,802 s : la sortie du titre ; 37,902 s : la question, les yeux levés.
- 38,406 s : les proches regardent la fille.
- 39,009 s : le trait.
- 40,202 s : la fusion.
- 40,402 à 40,602 s : le texte sort ; le mot à 40,432 s.
- Le fondu va des images 1 219 à 1 228 (40,63 à 40,93 s).

**V3** : « Tu crois te connaître ? » puis « Et connaître tes proches ? ». Deux mesures, 1 394 images, 46,467 s.
- 38,406 s : la 1re ligne ; tous lèvent les yeux ; la fille ouvre les yeux, un sourcil levé.
- 39,009 s : la 2e ligne ; les proches regardent la fille.
- 40,217 s : le trait.
- 41,401 s : la fille nous regarde.
- 42,602 s : la fusion ; le texte sort de 42,802 à 43,002 s.
- **V3 passe à 80 px.** À 84 px, sa 2e ligne mesure 878 px pour 888 utiles. Mais au dépassement du ressort d'entrée, elle atteint 892 px : elle sortait de 2 px des marges pendant 3 images (39,23 à 39,30 s). La règle est donc appliquée à la plus grande largeur. À 80 px, la ligne fait 836 px, et 850 au plus fort du ressort.

## La musique

- **Deux mesures (V1, V3)** : `motion-fil5-son-2m.wav`. La couture de 38,4 s a disparu.
  - De 13,049 s à la fin, c'est la source décalée de 4,806 s, sans un échantillon d'écart.
  - La source s'arrête à 41,661 s : les 6 ms sont rognées.
  - Il reste la seule couture de 8,243 s, identique au fil 4.
  - La fusion (source 37,796 s) tombe 37 ms après l'attaque du temps 63. Dans le fil 4, elle tombait 35 ms après l'attaque du temps 55 : c'est le même calage.
- **Une mesure (V2)** : `motion-fil5-son-1m.wav`. La couture est à 40,806 s et saute quatre temps (60 à 63).
  - La carte des temps place le temps 60 à 35,991 s. Elle est arrondie à environ 23 ms près.
  - Les attaques détectées donnent : temps 60 à 35,959 s, temps 64 à 38,364 s. Couper la sortie à 36,000 s met donc les deux côtés à la même distance de leur attaque (41 et 42 ms).
  - La grille régulière de Mouvement (36,00 s) était juste.
  - Après la couture, c'est le son du fil 4 décalé de 2,400 s, à l'échantillon près : la fin du logo garde son calage.
  - Le rythme à la couture : l'attaque du temps 59 est à 40,171 s, celle du temps 64 à 40,765 s, soit 0,594 s. Dans la source, du temps 59 au temps 60 : 0,595 s.
- **Les mesures de la couture de 40,806 s :**

| Mesure | Couture de 40,806 s (V2) | Couture de 38,406 s (fil 4) |
|---|---|---|
| Marche (rapport) | 0,86 | 1,02 |
| Attaque | entière, à −18 ms, +12,1 dB en 2 ms | la même |
| Pic | −7,4 dBFS | −7,4 dBFS |
| Attaques voisines | −7,0 au plus fort | — |

La couture est cachée sous le fondu du logo.

## Les contrôles de V1

- **Durée et images** : 1 394 images, 46,467 s pour les trois fichiers. La vidéo et le son commencent à 0.
- **Synchronisation** : le son décodé des deux mp4 est en corrélation à 0 échantillon de décalage avec le son monté, mesuré à 5, 20, 40 et 44 s.
- **Le son** :

| Fichier | Moyenne | Pic |
|---|---|---|
| La vidéo avec musique | −18,2 dB | −6,3 dB |
| La copie messagerie | −18,7 dB | −7,0 dB |
| La muette | −91 dB | −91 dB |

  La vidéo avec musique est à −16,1 LUFS.
- **Aucun texte qui déborde** : 367 lignes vues image par image, de 37,7 à 43,1 s, aucun écart.
  - Le texte est entre x 219 et 861, y 137 et 554.
  - Il est rendu à 84 px au repos, de 78 à 85 px pendant le ressort.
- **Le contraste**, cœur des lettres contre le fond, mesuré à 38,2, 41,5 et 42,7 s : de 13,8 à 15,2 pour 1, et 13,0 pour 1 au pire.
- **La lecture** :
  - la question est lisible de 37,967 à 42,833 s (4,87 s) ;
  - « Et toi-même ? » de 40,867 à 42,833 s (1,97 s) ;
  - le tout fait 46 signes, la règle en demande 3,21 s.
- **La mention** est entière sur chaque image jusqu'à la fusion. Elle commence à sortir à l'image de 42,633 s.
- **Le plus long moment sans geste** : 1,007 s (de 38,61 à 39,61 s). V2 : 0,893 s. V3 : 0,951 s.
- **Les autres textes** : V2 est lisible 2,467 s (la règle en demande 2,38). V3 : 4,37 s et 3,73 s (la règle en demande 3,44). Ni V2 ni V3 ne sortent des marges.
- **Les images** : je les ai regardées (planche de 33 à 46 s, et les essais en pleine taille). Je n'ai pas vu la vidéo à vitesse réelle.

## Les fichiers

Tout est dans `(scratchpad) motion-fil5/`.

Les vidéos de V1 :
- `(scratchpad) motion-fil5/motion-fil5-V1-entiere.mp4` (1080 × 1920, avec musique)
- `(scratchpad) motion-fil5/motion-fil5-V1-entiere-muette.mp4`
- `(scratchpad) motion-fil5/motion-fil5-V1-entiere-messagerie.mp4` (720 × 1280)
- `(scratchpad) motion-fil5/motion-fil5-V1-maitre.mkv` (sans perte)

Les images :
- une toutes les 0,5 s de 33 à 46 s : `(scratchpad) motion-fil5/images/fil5-V1-<instant>s.png` (540 px de large) ;
- la planche : `(scratchpad) motion-fil5/planche-V1-fin.png` ;
- V2 et V3 : `(scratchpad) motion-fil5/images/V2-38.70.png`, `V2-39.50.png`, `V2-40.45.png`, `V3-38.70.png`, `V3-40.60.png`, `V3-41.80.png` (1080 × 1920) ;
- la planche de V2 et V3 : `(scratchpad) motion-fil5/planche-V2-V3.png`.

Les sources :
- `(scratchpad) motion-fil5/motion-fil5-patch.py`
- `(scratchpad) motion-fil5/motion-fil5-carton.js`
- `(scratchpad) motion-fil5/motion-fil5.html`
- `(scratchpad) motion-fil5/motion-fil5-rendre.js` (segments A à D)
- `(scratchpad) motion-fil5/motion-fil5-monter.sh` (le fondu, puis les trois mp4)
- `(scratchpad) motion-fil5/motion-fil5-son.py`

Les contrôles :
- `(scratchpad) motion-fil5/motion-fil5-verif.js` et `verif-V1.json`, `verif-V2.json`, `verif-V3.json` ;
- `motion-fil5-contraste.py`, `motion-fil5-mesure-son.py`, `motion-fil5-onsets.py`, `motion-fil5-attaques.py`, dans le même dossier.

Une correction de montage : la recette du fondu du fil 4 (xfade) est reproduite à l'identique. Mais seul, xfade arrêtait la vidéo à 1 301 images. Le fondu est donc monté à part, puis recollé.

## Ce qui reste

- **Rendre V2 ou V3 après le choix du porteur.** Environ 4 minutes. Les segments A et B ne dépendent pas du carton : on copie `motion-fil5-V1-seg-A.mkv` et `-seg-B.mkv` sous le nom de la variante. Puis :
  - `node motion-fil5-rendre.js --carton V2 --segment C` et `--segment D`, en parallèle ;
  - `bash motion-fil5-monter.sh V2 1` (pour V3 : `bash motion-fil5-monter.sh V3 2`).
- **La relecture.** UX, la Direction artistique et Mouvement relisent les trois écarts ci-dessus. Puis Cohérence et le Vérificateur, avec le modèle de relecture (D-071). Puis le nouveau test à l'aveugle (D-173 point 2).
- **La durée.** V1 et V3 font 46,47 s, au-dessus de 45 s : la question revient au porteur (D-173 point 3). V2 fait 44,07 s.
- **Le message d'envoi.** La phrase qui demande d'écouter les raccords est à ajuster (D-173 point 5) : avec deux mesures, il ne reste qu'un raccord, à 8,2 s ; avec une, le second est à 40,8 s.

## Limites

- **Personne n'a écouté** la couture de 40,806 s, ni la guitare de 33,6 à 38,4 s de la source, désormais jouée en entier en V1 et V3. Le jugement repose sur la mesure seule.
- **V1 est jugée sur des images arrêtées**, jamais à vitesse réelle.
- **La détection d'attaques varie selon la méthode** (de 30 à 50 ms dans ce mélange dense). Le choix de 36,000 s s'appuie sur leur cohérence entre elles, à 1 ms près.
- **V2 et V3 ne sont vérifiées que dans la page** : trois images chacune, plus la lecture, les marges et les gestes. Ni leur son ni leur montage n'ont été rendus en vidéo.
- **Le doute de Mouvement reste** : la mention « proches […] inventés » est à l'écran sous « Tu crois connaître tes proches ? » jusqu'à la fusion (D-152 point 8). Les deux phrases peuvent se lire ensemble.
- **« Et toi-même ? » est à environ 15 px au-dessus du chignon de Mamie.** C'est lisible sur l'image, mais serré. La Direction artistique devrait le voir.
