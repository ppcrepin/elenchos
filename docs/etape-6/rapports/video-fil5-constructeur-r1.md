<!-- Rapport du constructeur de la vidéo, correction r1, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le carton avant le logo, corrigé : le rapport du constructeur

V1 a été corrigée en un seul tour, puis rendue en entier (r1). Toutes les mesures portent sur l'image elle-même. Deux corrections s'écartent du brief, chiffres à l'appui :
- « Et toi-même ? » est à 1210 px, pas à 1150.
- C'est le sourcil gauche qui se lève, pas le droit.

La version précédente (r0) est conservée telle quelle. Rien n'a été écrit dans le dépôt.

## 1. La place de « Et toi-même ? »

- **Lignes 1 et 2.** Elles sont revenues à top 246 px, sans saut. Boîtes y 237–455, x 219–861.
- **Ligne 3, « Et toi-même ? ».** Elle forme son propre groupe, centré (x 297–783), en Alegreya 700 84/100.
  - Entrée sur le temps 60 (40,797 s), sur le même ressort que le titre.
  - Sortie à 42,802 s, en 0,20 s, 12 px vers le haut.
- **1150 ne tenait pas.** L'encre commençait à y 1170. Le halo de la fille descend jusqu'à y 1143 (seuil : un pixel qui change de 2/255 quand on cache les visages). L'écart n'était donc que de 23 px.
- **Valeur retenue : top 1210 px.** L'encre du texte va de y 1226 à 1288. Mesuré sur chaque image de 40,77 à 43,03 s, fusion comprise :
  - au moins 83 px jusqu'au halo de la fille (au plus serré : image 1241) ;
  - au moins 236 px jusqu'à la mention (encre dès y 1524) ;
  - le texte ne croise les visages sur aucune image.
- **Plage possible : 1197 à 1246.** Au-dessous, l'écart avec le halo passe sous 70 px ; au-dessus, l'écart avec la mention passe sous 200 px. J'ai pris 1210 pour rester près de la fille, avec 13 px de réserve.

## 2. Le regard des proches

- **Le mécanisme.** Les traits de chaque proche (yeux, sourcils, bouche, lunettes de Mamie, moustache de Papa) sont regroupés et se déplacent d'un bloc. La tête pivote avec la rotation qui existe déjà pour le rond, donc le casque et le chignon tournent aussi.
- **À 37,902 s, la montée.** Le bloc monte de 8 px sur le ressort du titre. Il atteint 8 px à 0,16 s, culmine à 9,3 px à 0,24 s, puis revient à 8 px.
- **Depuis 38,406 s, la rotation vers la fille.** Le ressort est un peu plus vif (3,1 Hz, amortissement 0,59) : la cible est atteinte à 0,14 s et le sommet, à +10,1 %, tombe à 0,20 s.
  - Ordre de départ, du plus proche au plus éloigné : Papa 38,406, Tonton 38,473, cousin 38,539, Mamie 38,606 s.
  - À distance égale (179 px pour Papa et Tonton, 293 px pour le cousin et Mamie), j'ai pris de gauche à droite.
- **Ma lecture de « 10 px ».** Le bloc finit à 10 px de sa position de repos, vers le centre du visage de la fille. Depuis la position levée, il parcourt donc environ 18 px. Décalages finaux (x, y) :
  - Papa (+3,9 ; +9,2), Tonton (−3,9 ; +9,2) ;
  - cousin (+1,5 ; +9,9), Mamie (−1,5 ; +9,9).
- **Sens de la rotation (6°).** Le haut de la tête penche vers la fille : Papa et le cousin dans le sens des aiguilles d'une montre, Tonton et Mamie dans l'autre.
- **Pendant la fusion.** Ces états restent jusqu'à ce que les visages se fondent dans l'anneau. C'est un changement par rapport à r0, où le regard revenait au fil 4 en 0,2 s.
- **Contrôle sur la copie messagerie (720×1280).** À 38,3 s, les traits sont en haut ; à 38,8 s, ils sont en bas, tournés vers la fille, et les têtes penchent.
  - Sur l'image de 38,8 s prise seule, Papa et Tonton regardent nettement la fille.
  - Le cousin et Mamie se lisent moins, parce qu'ils sont à moitié cachés.

## 3. La fille

- **Le sourcil droit ne tenait pas l'écart.** Levé de 8 px et incliné de 12°, il restait à 9,1 px de la frange à pleine taille. Mais il tombait à 3,1 px pendant la fusion, quand le visage rétrécit.
- **J'ai donc levé le sourcil gauche,** comme prévu dans ce cas. Il monte de 8 px et s'incline de 12°, le bout extérieur vers le haut, en 0,20 s à partir de 41,401 s.
  - Il reste à au moins 39,5 px de la frange à pleine taille, et à 17,4 px au plus petit de la fusion.
- **Le sourcil droit, qui n'est plus levé,** reste à 18,2 px à pleine taille. Sur l'image 1284 il descend à 7,4 px, mais la fille n'y est plus qu'à 6 % d'opacité et à demi-taille.
- **La bouche** garde le sourire en coin du geste accepté.
- **L'ouverture des yeux, sans fondu :**
  - images 1243, 1244 et 1245 (41,433 à 41,500 s) : les arcs s'aplatissent (1/3, 2/3, puis plats) ;
  - image 1246 : les points paraissent à 115 % ;
  - image 1247 : ils sont à 100 % et regardent droit devant.

## 4. Le trait sous « crois »

- Sur les images 1189 à 1285, il reste au moins 38 px entre l'encre du trait et celle de la ligne 2 (le « t » de « tes » compris).
- Le trait n'a pas de ressort à lui. Le ressort du titre est fini depuis 1,7 s quand le trait commence (39,613 s).
- Il se trace de gauche à droite, comme le soulignement de « croit savoir » (vérifié dans `motion-video.html`).

## 5. Le passage de musique que le fil 4 sautait

- Il joue de **38,406 à 43,212 s** de la vidéo. C'est la source 33,600 → 38,406, décalée de 4,806 s.
- La déduction d'UX (« de 38 à 43 s ») est juste à 0,4 s près au début et à 0,2 s près à la fin.
- Il commence au moment où les proches se tournent. À 43,212 s reprend la musique de fin du fil 4, celle du logo.

## Les contrôles refaits

- **Images.** 1 394 images, 46,467 s.
  - Les images 0 à 1134 sont identiques au fil 4.
  - Les images 1290 à 1393 sont identiques aux images 1146 à 1249 du fil 4.
  - Seules les images 1138 à 1289 diffèrent de r0, c'est-à-dire le carton.
- **Marges :** aucun dépassement. Texte de x 219 à 861 et de y 237 à 1318.
- **Contraste :** 14,0:1 au pire, à 38,2, 41,5 et 42,7 s.
- **Lecture :**
  - la question est lisible de 37,967 à 42,833 s, soit 4,87 s (la règle demande 2,4 s) ;
  - « Et toi-même ? » est lisible de 40,867 à 42,833 s, soit 1,97 s (la règle demande 1,3 s).
- **Plus long moment sans geste :** 1,001 s, de 41,601 s (fin du geste de la fille) à 42,602 s (fusion).
- **Mention :** entière jusqu'à la fusion ; elle commence à s'effacer à 42,633 s.
- **Synchronisation :** aucun décalage, à 0 échantillon près, à 5, 20, 40 et 44 s, pour la version musique comme pour la messagerie.
- **Niveaux :** le son n'a pas changé depuis r0.

| Fichier | Moyenne | Crête |
|---|---|---|
| Version musique | −18,2 dB | −6,3 dB |
| Messagerie | −18,7 dB | −7,0 dB |
| Muette | −91 dB | −91 dB |

La version musique mesure −16,1 LUFS.

## Fichiers

Tous dans `(scratchpad) motion-fil5/`.

**Les vidéos :**
- `(scratchpad) motion-fil5/motion-fil5-V1-r1-entiere.mp4`
- `(scratchpad) motion-fil5/motion-fil5-V1-r1-entiere-muette.mp4`
- `(scratchpad) motion-fil5/motion-fil5-V1-r1-entiere-messagerie.mp4`
- `(scratchpad) motion-fil5/motion-fil5-V1-r1-maitre.mkv`

**Pour regarder :**
- la planche : `(scratchpad) motion-fil5/planche-V1-r1-fin.png`
- les 27 images, toutes les 0,5 s de 33 à 46 s : `(scratchpad) motion-fil5/images/fil5-V1-r1-33.00s.png` à `(scratchpad) motion-fil5/images/fil5-V1-r1-46.00s.png`
- le contrôle messagerie : `(scratchpad) motion-fil5/essais/r1-mess-crops.png` et `(scratchpad) motion-fil5/essais/r1-mess-pleins.png`
- l'ouverture des yeux : `(scratchpad) motion-fil5/essais/r1-fille-yeux.png`
- le sourcil : `(scratchpad) motion-fil5/essais/r1-fille-zoom.png`

**Les sources r1 :**
- `(scratchpad) motion-fil5/motion-fil5-carton-r1.js`
- `(scratchpad) motion-fil5/motion-fil5-patch-r1.py`
- `(scratchpad) motion-fil5/motion-fil5-r1.html`
- `(scratchpad) motion-fil5/motion-fil5-rendre-r1.js`
- les segments `(scratchpad) motion-fil5/motion-fil5-V1-r1-seg-A.mkv` à `(scratchpad) motion-fil5/motion-fil5-V1-r1-seg-D.mkv`

**Les contrôles :**
- `(scratchpad) motion-fil5/motion-fil5-verif-r1.js` et son résultat `(scratchpad) motion-fil5/verif-r1-V1.json`
- `(scratchpad) motion-fil5/motion-fil5-ecarts-r1.js` et `(scratchpad) motion-fil5/motion-fil5-ecarts-r1.py`
- `(scratchpad) motion-fil5/motion-fil5-contraste-r1.py`, avec les images `(scratchpad) motion-fil5/contraste/r1-*`

**Conservé de r0, inchangé :** `(scratchpad) motion-fil5/motion-fil5-V1-entiere.mp4` (et ses deux autres versions), `(scratchpad) motion-fil5/motion-fil5-carton.js` et `(scratchpad) motion-fil5/motion-fil5.html`. Le fil 4 n'a pas été touché (empreinte du fichier identique).

## Limites

- **Le halo est mesuré large.** Je compte tout pixel qui change d'au moins 2/255. Le bord que l'œil voit est plus près du rond, donc les 83 px sont un minimum.
- **« Glisser de 10 px » est une interprétation.** J'ai compté 10 px depuis la position de repos. Si la relecture voulait 10 px depuis la position levée, les traits finiraient à environ 2 px du repos, et le regard ne se verrait presque plus.
- **Le sens de la rotation est un choix,** le haut de la tête vers la fille. Il est à confirmer.
- **Le contrôle messagerie est mon jugement visuel.** Sur l'image seule, le cousin et Mamie, à moitié cachés, se lisent moins que Papa et Tonton.
- **Le geste accepté change de côté.** C'est maintenant le sourcil gauche qui se lève. Mouvement et la direction artistique devraient le regarder.
- **Deux changements par rapport à r0 que le brief ne demandait pas :**
  - aucun retour des regards pendant la fusion ;
  - le regard de la fille passe face à nous d'un coup, au moment où paraissent les points, au lieu de glisser en 0,25 s.
- **Personne n'a encore relu r1.** Ni Cohérence ni le Vérificateur ne l'ont vu ; aucun fichier n'est parti au porteur.
- **Le dépôt.** `git status` montre des changements dans `docs/` : `decisions.md`, les documents de l'App Store et de nouveaux rapports. Aucun ne vient de moi, et aucune vidéo, image ni musique n'y est entrée.
