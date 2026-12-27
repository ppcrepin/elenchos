<!-- Avis de Mouvement et de la direction artistique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le carton avant le logo, version fabriquée : l'avis de Mouvement et de la direction artistique

## En bref

- **Verdict : OK avec corrections.** Rien de bloquant. Deux points sont à corriger avant le nouveau test à l'aveugle, parce que chaque test consomme deux nouveaux spectateurs (D-173 point 2).
- **À corriger 1 : « Et toi-même ? » est collé aux visages.** Il est loin de la question qu'il prolonge et presque posé sur le chignon de Mamie. Je recommande de le placer sous la fille.
- **À corriger 2 : on ne voit pas les regards des proches.** Entre 38,0 et 38,5 s, je ne distingue aucun changement sur les images. Il faut que tout le visage bouge, pas seulement les yeux.
- **Le geste de la fille est accepté.** Il donne du sens au plan. Une seule retouche, mineure, sur le sourcil.
- **Le reste est bon** : le trait sous « crois » et sa rime avec « croit savoir », la typographie, la mention du bas, le passage au logo.

J'ai ouvert la planche et dix images : 37,5, 38, 38,5, 40, 41, 41,5, 42,5, 43 et 43,5 s.

## 1. Le bloc monté à 146 px (écart 1) : à corriger

Le constructeur a eu raison d'éviter le chevauchement. Mais la solution crée trois défauts.

- **La proximité est inversée.** À 41,5 s, j'estime environ 120 à 140 px de vide entre « tes proches ? » et « Et toi-même ? ». Entre « Et toi-même ? » et le chignon, il reste environ 45 px au repos, 15 px au pire selon le constructeur. L'œil rattache donc la ligne aux visages, comme une étiquette posée sur Mamie, et non à la question qu'elle prolonge.
- **L'image est trop chargée en haut.** Tout le texte tient entre 137 et 554 px. Entre le menton de la fille (vers 1 090 px) et la mention (vers 1 530 px), il reste environ 440 px vides.
- **La première ligne saute de 100 px.** Elle passe de la place du titre du portrait (246 px) à 146 px. C'est un saut léger, puisque le titre sort avant.

**Correction recommandée : « Et toi-même ? » sous la fille.**
- Les lignes 1 et 2 reviennent à `top` 246 px. C'est la place du titre, comme pour V2 : plus de saut.
- La ligne 3 passe à `top` 1 150 px, centrée, 84/100. Son haut de capitales est vers 1 174 px, sa ligne de base vers 1 234 px.
- Pourquoi c'est mieux :
  - la question sur les proches est au-dessus des proches, la question sur toi sous la fille, qui est « toi » ;
  - le geste de la fille à 41,40 s se fait juste au-dessus de sa ligne, donc les deux se lisent ensemble ;
  - l'image retrouve son équilibre ;
  - « Et toi-même ? » s'éloigne aussi de la ligne « tes proches » en haut.
- Contraintes à vérifier sur chaque image :
  - au moins 70 px entre l'encre du texte et le rond de la fille, halo compris ;
  - au moins 200 px jusqu'à la mention ;
  - entrée et sortie inchangées (sortie à 42,802 s, 0,20 s, 12 px vers le haut) ;
  - pendant la fusion, la fille monte vers l'anneau du logo (vers 760 px) : elle s'éloigne du texte, sans croisement.
- Le coût : un paramètre de position. Il faut refaire les segments C et D (environ 4 minutes) et relancer les contrôles de marges.

**Solution de repli, si l'on garde tout au-dessus.**
- `top` 146 px, mais l'écart entre les lignes 2 et 3 passe de 100 à 40 px : la ligne 3 commence à 386 px au lieu de 446.
- On obtient environ 64 px entre les deux questions et environ 100 px jusqu'au chignon (au moins 80 px sur l'image la plus serrée). La proximité est rétablie.
- Restent l'image chargée en haut et le saut de 100 px.

## 2. Les yeux levés, puis tournés vers la fille (écart 2) : l'idée est acceptée, à corriger

- **Le sens est juste.** Ils lèvent les yeux vers la question, puis se tournent vers la fille : « ils te regardent ». Cela prépare « Et toi-même ? ».
- **Mais on ne le voit pas.** Les ronds font environ 140 px de large. Bouger seulement les pupilles de quelques pixels ne se voit pas sur un téléphone.
- **Cela casse aussi le rythme.** Si ce geste ne se voit pas, le premier événement après l'entrée du texte (37,902 s) est le trait sous « crois » (39,613 s). Cela fait 1,71 s sans geste, au-dessus du seuil de 1,5 s.
- **Correction.**
  - À 37,902 s : les yeux, les sourcils, la bouche (et les lunettes de Mamie) des quatre proches montent de 8 px, en 0,15 s, avec le ressort du titre.
  - À 38,406 s : les mêmes traits glissent de 10 px vers le centre du visage de la fille. Chaque tête pivote de 6° vers elle ; cela se voit au casque et au chignon. Durée 0,20 s, ressort qui dépasse d'environ 10 %.
  - Les quatre partent l'un après l'autre, 2 images d'écart, du plus proche au plus éloigné. La vague se remarque mieux qu'un mouvement simultané.
- **Contrôle.** Sur la copie messagerie (720 × 1280), regardée à la taille d'un téléphone, le changement entre 38,3 et 38,8 s doit se voir sans comparer deux images côte à côte.

## 3. La fille ouvre les yeux et lève un sourcil (écart 3) : accepté, une retouche mineure

- **Le geste sert le sens.** C'est le moment où le texte dit « toi » : la fille nous regarde et nous renvoie la question. Elle relie aussi le portrait à celui qui regarde, ce qui répond au test prévu par D-177 point 6 (« le portrait de qui ? »).
- **Le placement est bon.** Il arrive un temps après le texte (41,401 s pour 40,797 s) : on lit, puis le visage répond. Il reste ensuite 1,2 s de pause voulue avant la fusion.
- **Le ton est juste.** Sourcil levé et petit sourire, c'est un défi amical. Il rime avec « Mettre à l'épreuve ».
- **Mineur : le sourcil se confond avec la frange.** À 41,5 s, le sourcil levé touche presque la frange : les deux se lisent comme un seul trait.
  - Garder au moins 8 px de fond entre le sourcil et la frange sur chaque image.
  - Lever le sourcil de 8 px avec 12° d'inclinaison.
  - Si la frange l'empêche, lever l'autre sourcil, du côté sans frange.
- **Mineur : l'ouverture des yeux.** Si elle se fait par un fondu des arcs vers les points, préférer ceci : les arcs s'aplatissent en 3 images, puis les points paraissent avec 1 image à 115 %. Un fondu de 0,25 s se lit mal comme un regard qui s'ouvre.
- **Ce geste est maintenant relu** par Mouvement et la direction artistique. Son effet (complicité ou air supérieur) reste à vérifier au test à l'aveugle.

## 4. Le trait sous « crois » : bon, rien à corriger

- La rime fonctionne : même courbe ondulée, même couleur lin du soir, même épaisseur rapportée à la taille du texte (6 px pour 84 px, comme le trait fin sous « croit savoir », voir 43,5 s).
- « Tu crois » puis « ce qu'on croit savoir » : c'est le même verbe, d'abord dans la question, puis dans la réponse.
- Le trait tombe sur un temps (39,613 s). Il fait relire la question avec un doute.
- Mineur : il passe à environ 25 px au-dessus du « t » de « tes ». Garder au moins 20 px pendant le ressort.
- Mineur, à vérifier : je suppose que le trait sous « croit savoir » se trace de gauche à droite. Celui sous « crois » doit aller dans le même sens.

## 5. Le rythme des 4,8 s ajoutées : bon, sous réserve du point 2

Les événements tombent sur les temps de la musique :
- mesure 15 : 1er temps, le regard ; 3e temps, le trait ;
- mesure 16 : 1er temps, « Et toi-même ? » ; 2e temps, la fille ; 4e temps, la fusion.

Les écarts entre deux gestes font de 0,5 à 1,2 s. Le rythme s'accélère vers la fusion : question, nuance, retournement, puis réponse.

- La première question reste seule 2,9 s. C'est long pour 32 signes, mais le trait à mi-chemin donne un sens à l'attente.
- Je suis d'accord avec le constructeur : ne pas avancer « Et toi-même ? » au 4e temps de la mesure 15.
- Ce rythme ne tient que si le regard de 38,406 s se voit (point 2).

## 6. La typographie : bonne, rien à corriger

- Alegreya 700, 84/100 px, lin du soir, centrée. Contraste de 13 à 15 pour 1.
- L'espace fine insécable avant chaque « ? » est bien là.
- La coupure « Tu crois connaître / tes proches ? » est juste.
- La hiérarchie avec le nom « Elenchos » (environ 140 px) tient.
- Garder « Et toi-même ? » à la même taille et à la même graisse : c'est le temps et la place qui font le retournement.

## 7. La mention du bas sous « tes proches » : mineur, garder telle quelle

- D-152 point 8 l'impose jusqu'au logo.
- Le risque que les deux phrases se lisent ensemble est faible :
  - environ 1 200 px séparent la mention de « tes proches » ;
  - elle est en petit, dans une autre police, à la même place depuis la première image.
- Avec la correction recommandée, « Et toi-même ? » s'intercale entre les deux, ce qui sépare encore la mention de « tes proches ».
- Une question à poser au test : « Qu'est-ce qui est inventé dans cette vidéo ? »

## 8. Le passage au logo : bon, rien à corriger

- À 42,5 s, tout est en place. À 43,0 s, le texte est sorti et le nom entre en volet.
- Pendant 0,2 s, les visages fondent dans l'anneau alors que les questions sont encore là. C'est l'intention du plan : la question, puis les proches deviennent le logo, puis la réponse.
- Le constructeur a vérifié que tout ce qui suit est identique au fil 4.

## 9. Mineur : deux points du rapport du constructeur sont déjà tranchés

- Rendre V2 ou V3 n'a plus lieu d'être : le porteur a choisi le carton de V1 (D-177 point 1).
- La question de la durée ne revient plus au porteur : D-177 point 3 lève la limite de 45 s pour cette vidéo.
- À signaler à Cohérence.

## Décisions antérieures touchées

Aucune.
- La correction recommandée garde ce que fixe D-177 : « Et toi-même ? » entre après, sur sa ligne (point 1) ; le carton à 37,80 s sur les visages ; la mention jusqu'à la fusion (point 5, D-152 point 8).
- Elle ne change que la place de la troisième ligne, que mon plan ne fixait pas pour trois lignes.
- D-173 point 2 tient : un nouveau test à l'aveugle, après ces corrections.

## Limites

- J'ai jugé sur des images de 540 px de large. Les écarts en pixels sont estimés à l'œil, à environ 10 px près. Le constructeur a mesuré 15 px au pire jusqu'au chignon ; j'en vois environ 45 au repos.
- Je n'ai vu la vidéo ni à vitesse réelle ni avec le son. La lisibilité des regards et du sourcil sur un téléphone se juge en mouvement.
- La version sous la fille n'est ni rendue ni mesurée. Le constructeur vérifie les écarts minimaux sur chaque image.
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md`, `docs/produit.md` ni `docs/vision.md`, faute de temps. J'ai lu D-176, D-177, mon plan et le rapport du constructeur. Cohérence couvre le reste.
- À tester avec de vraies personnes, sur un téléphone :
  - « Et toi-même ? » se lit-il comme la suite de la première question ?
  - Le regard de la fille se lit-il comme un défi amical ou comme un air supérieur ?
  - Voit-on les proches se tourner vers elle ?
  - Qu'est-ce qui est inventé ?

Fichiers lus :
- .claude/agents/direction-artistique.md
- docs/decisions.md (D-176, D-177)
- docs/etape-6/rapports/video-fin-message-mouvement.md
- docs/etape-6/rapports/video-fil5-constructeur.md
- (scratchpad) motion-fil5/planche-V1-fin.png
- (scratchpad) motion-fil5/images/ : fil5-V1-37.50s.png, fil5-V1-38.00s.png, fil5-V1-38.50s.png, fil5-V1-40.00s.png, fil5-V1-41.00s.png, fil5-V1-41.50s.png, fil5-V1-42.50s.png, fil5-V1-43.00s.png, fil5-V1-43.50s.png
