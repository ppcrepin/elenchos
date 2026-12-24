<!-- Avis d'UX (mise à jour : la barre cumulative), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'avis du cercle à l'écran : l'avis d'UX et de la direction artistique

*Mise à jour après la demande du porteur : une barre cumulative avec un trait médian. Elle remplace ma réponse précédente sur le dessin. L'escalier que je proposais est retiré, et les rangées ne sont pas refaites. Restent valables mes points sur les trois cercles (partie 4) et sur les mots de la ligne (partie 3).*

## 1. La demande, et ce qui la rend lisible en trois secondes

Le porteur demande une barre de bout en bout, en cinq morceaux, avec un trait médian : « on voit avec le trait médian où ça atterrit ». C'est la forme d'origine du jugement majoritaire, et c'est la bonne. Un point la rend fiable : **le trait ne bouge jamais**. Il est toujours au milieu de la barre, et ce sont les morceaux qui se déplacent. Le résultat se lit donc à un seul endroit.

**Le trait médian**
- Il est toujours au milieu de la largeur.
- Il fait 2 px de large, couleur encre, avec un liseré de 1 px couleur du fond. Ainsi il se voit sur le miel comme sur le brun. Il dépasse un peu au-dessus et au-dessous de la barre.
- Il tombe toujours là où le dit le calcul de `avisDuCercle`, sans exception :
  - **nombre impair de réponses** : le trait tombe toujours à l'intérieur d'un morceau, celui de la position du milieu ;
  - **nombre pair, deux milieux différents** : les réponses jusqu'au premier milieu font exactement la moitié. Le trait tombe donc pile sur la fente entre les deux morceaux. On voit le cercle coupé en deux, sans rien expliquer ;
  - **nombre pair, deux milieux égaux** : le trait tombe à l'intérieur de ce morceau.

**Le nom de la position du milieu**
- Sous le trait, centré, en gras : « Favorable ».
- Avec deux milieux : « entre Défavorable et Favorable ». Le cas le plus long, « entre Très défavorable et Très favorable », fait environ 250 px et tient en 328 px.
- **C'est la seule position nommée sur la barre, et elle est indispensable.** Sans elle, un nouveau joueur lit le centre de la barre comme le centre de l'échelle, donc « Neutre ». Or la barre range des personnes, pas une échelle. Le nom sous le trait défait ce contresens.

**Le nom des bouts**
- « contre » au-dessus du bout gauche, « pour » au-dessus du bout droit, en petit.
- Il faut les écrire : le jeu n'a aucun sens de lecture horizontal pour les positions, puisque la liste de Répondre est verticale.
- Pourquoi pas « Très défavorable » et « Très favorable » : ce serait faux dès que personne n'a répondu « Très ». Pourquoi pas « défavorable » et « favorable » : ce sont aussi des noms de positions, et on croirait que le premier morceau est « Défavorable ».
- « contre » et « pour » ne nomment qu'un sens. Ce sont les mots d'un vote, comme « l'aurait adopté ».

**Les morceaux étroits**
- Le problème ne se pose pas ici. Un cercle a au plus dix membres, et l'avis s'affiche dès trois réponses.
- Le plus petit morceau vaut donc 1/10 de la barre, soit environ 32 px en 360 de large, et 1/3 dans un cercle de trois.
- Aucun nom n'est écrit dans les morceaux.
- Une fente de 2 px, couleur du fond, sépare deux morceaux.
- Une position sans réponse ne prend aucune place, sans trace : la barre ne montre que ce qui existe.

**Les trois variantes** (choix de la direction artistique)
- **B, une seule teinte en intensités, mais symétrique : je la recommande.**
  - Trois intensités, pas cinq : les deux « Très » en miel plein, aux bouts ; « Défavorable » et « Favorable » en miel moyen ; « Neutre » en miel clair, au centre.
  - L'intensité dit la force d'un avis, et la même force a la même couleur des deux côtés. Aucun côté n'a donc sa couleur.
  - On voit d'un coup les avis tranchés aux bouts. Ce sont les mots du jeu : Le Tranché, Le Mesuré.
  - Un dégradé qui irait d'un bout à l'autre (clair « contre », foncé « pour ») est écarté : il donnerait plus de poids à un côté, et ferait thermomètre.
- **A, une seule teinte en morceaux : un repli honnête.** Elle respecte D-012 à la lettre. Mais on ne sait plus quel morceau est quelle position, sauf celui du milieu, nommé. Le « où ça atterrit » se lit ; le « comment le cercle se partage » se lit mal.
- **C, cinq couleurs : je la déconseille.**
  - Elle change D-012. C'est à décider par le porteur.
  - Les teintes à écarter, parce qu'elles évoquent un parti (rouge, rose, bleu marine, vert, orange vif, violet), ne laissent presque aucune suite de cinq couleurs.
  - Un passage du chaud au froid, ou du rouge au vert, juge les réponses et dessine des camps.
  - Elle demanderait aussi une légende de cinq entrées, donc de la place.

## 2. La phrase VoiceOver

C'est l'étiquette de la barre (`role="img"`). Elle reprend l'ordre déjà construit : le milieu, puis les parts sans nombre, puis les positions vides. Seul le début change : « du cercle » s'ajoute, pour dire que c'est le milieu des personnes et non celui de l'échelle.

- **Un milieu**, mot pour mot : « Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre. »
- **Deux milieux** : « Au milieu du cercle : entre Défavorable et Favorable. Le plus souvent : … »
- Avant la barre, VoiceOver lit déjà le nom du cercle, puis la ligne (« Ton cercle, lui, l'aurait adopté. »).
- Les petits mots « contre », « pour » et « le milieu du cercle » sont cachés à VoiceOver (`aria-hidden`), comme le dessin. Ils ne donnent rien de plus que la phrase.
- Change la clé `REVELATION.avis.lu.auMilieu` (« Au milieu : {positions}. » devient « Au milieu du cercle : {positions}. »). La forme à deux milieux demande la clé nouvelle « entre {premiere} et {seconde} ».

## 3. Les mots à l'écran

Seulement ceux-ci, de haut en bas :
1. Le nom du cercle en étiquette (« FAMILLE »), comme aujourd'hui. Avec plusieurs cercles, le repère de D-116 5 d.
2. La ligne, en second titre (Alegreya gras), et non plus en texte courant : c'est la seule chose de l'écran qui parle des proches. Mots : ceux de D-025, ou mes deux retouches de la réponse précédente, toujours à poser au porteur :
   - « Ton cercle aussi l'aurait adopté. » / « Ton cercle aussi l'aurait rejeté. », quand le cercle rejoint l'Assemblée ;
   - « Ton cercle, lui, n'aurait pas tranché. », à la place de « était partagé », qui est faux quand tout le cercle a répondu « Neutre ».
   - Avec la barre, cette dernière retouche va de pair avec le trait qui tombe « entre » deux morceaux.
3. Au-dessus de la barre, sur une ligne, en petit, sans capitales : « contre » à gauche, « le milieu du cercle » centré au-dessus du trait, « pour » à droite. Mots nouveaux : « contre », « pour », « le milieu du cercle » (« le milieu » existe déjà).
4. La barre et son trait.
5. Sous le trait, en gras : le nom de la position, ou « entre {A} et {B} » (mots nouveaux : « entre … et … »).

Rien d'autre : ni légende des intensités, ni chiffre.

À tester d'abord : « le milieu du cercle » peut-il partir sans perte ? Si cinq personnes comprennent le trait sans lui, on le coupe.

Wireframe en 360 × 640, un cercle de quatre (Défavorable ×1, Favorable ×2, Très favorable ×1). Légende pour l'équipe, pas pour l'écran : █ « Très », ▒ simple, ░ « Neutre ».

```
            ○ ○ ○ ● ○ ○                  ×      ← en-tête fixe
═══════════════════════════════════════
Le vélo remboursé pour aller au travail
Et l'Assemblée ?
Texte rejeté.
Le 14 mars 2025.
───────────────────────────────────────
FAMILLE
Ton cercle, lui, l'aurait adopté.          ← second titre

contre  le milieu du cercle    pour
▒▒▒▒▒▒▒▒ ▒▒▒▒▒▒▒▒┃▒▒▒▒▒▒▒▒ ████████
             Favorable

[              Suivant              ]
```

Deux cas de plus pour les maquettes :
```
Cercle de quatre, Défavorable ×2, Favorable ×2 (le trait tombe sur la fente)
▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒┃▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
  entre Défavorable et Favorable

Cercle de trois, Très défavorable, Défavorable, Favorable (« rejeté »)
███████████ ▒▒▒▒▒┃▒▒▒▒▒ ▒▒▒▒▒▒▒▒▒▒▒
            Défavorable
```

## 4. Mes conditions

**En 360 × 640, sans défiler**
- **La place.** Aujourd'hui, l'étape tient en 508 px pour 640, avec les cinq rangées (126 px). Le bloc de la barre (petits mots, barre de 20 px, nom du milieu) fait environ 65 px. La ligne en second titre coûte de 3 à 26 px, selon qu'elle passe ou non sur deux lignes. Gain estimé : de 35 à 60 px sur aujourd'hui. Estimation, pas mesure.
- **Conditions** :
  1. la barre prend toute la largeur utile (328 px en 360, 343 px en 375), et fait au moins 20 px de haut ;
  2. elle est mesurée au pire cas : un nom de cercle de 40 signes, un titre sur deux lignes, la ligne la plus longue (« Ton cercle, lui, n'aurait pas tranché. » sur deux lignes) et le nom le plus long sous le trait, en 360 × 640 et en 375 × 667, dans la palette du soir ;
  3. il reste au moins 24 px, la marge du vérificateur d'écran ;
  4. avec un texte agrandi (D-112 point 3), le défilement de secours reste possible ;
  5. les points et la croix passent dans un en-tête qui ne défile pas, avec le fond de l'écran. Sans cela, même en secours, le texte passe sous la croix (`style.css` l. 80-81).
- **Contraste**, pour un dessin qui porte du sens, il faut 3 pour 1 au moins :
  - chaque morceau doit l'atteindre contre le fond, ou avoir un liseré miel. Le miel clair de « Neutre » ne l'atteint sans doute pas seul ;
  - le trait doit l'atteindre sur le miel et sur le brun, grâce à son liseré.

**Trois cercles le même soir**
- **Un écran par cercle**, comme D-116 point 2 h l'a déjà décidé et relu (lot 3, `2653901`). Il est à mettre sur `main` avant la sortie : sur `main`, les trois avis s'empilent encore (867 px pour 583).
- Chaque étape répète le vote. Le joueur garde ainsi « Texte rejeté. » sous les yeux au-dessus de « Ton cercle, lui, … ». La hauteur est celle d'un seul cercle.
- **Écarté** : profiter de la barre, plus courte, pour mettre deux cercles sur un même écran. Ça tiendrait peut-être à deux, plus à trois. Le chemin changerait alors selon le nombre de cercles. Mieux vaut un écran par cercle, toujours.
- À mesurer : les 13 points de progression d'un soir à trois cercles tiennent sur une ligne en 360 (environ 180 px estimés). Le premier avis arrive toujours après 16 gestes : c'est l'ordre de D-011, inchangé.

**Les maquettes à montrer au porteur**, avec les mêmes données que les premières captures, pour qu'il compare :
- Famille, 4 réponses, « adopté », en 375 × 667 et en 360 × 640 ;
- Amis, 5 réponses, milieu « Neutre » ;
- Bureau, 3 réponses, « rejeté », trois tiers égaux ;
- un cercle de 4 coupé en deux, le trait sur la fente ;
- la 2e étape d'un soir à trois cercles.

Chaque fois, en A, B et C.

**QCM proposé**, après les maquettes, sans codes (D-082) :
- (Recommandé) Une seule couleur, plus foncée aux deux bouts. *On voit les avis tranchés et le milieu, sans couleur qui prenne parti.*
- Une seule couleur, en morceaux. *La plus neutre, mais on ne sait pas quel morceau est quelle position, sauf celui du milieu.*
- Cinq couleurs. *Plus faciles à distinguer, mais elles risquent d'évoquer des camps. Cela change la règle d'une seule couleur, que vous avez fixée.*

---

## Décisions antérieures touchées

- **D-025** : la forme était laissée à UX et à la Direction artistique. Le porteur la choisit lui-même : une barre cumulative avec un trait médian. C'est à inscrire comme sa décision.
- **D-012**, règle « aucune couleur ne distingue une position » : la variante A la tient à la lettre. La variante B symétrique touche sa lettre, puisque des intensités distinguent les positions, mais pas son but : aucun côté n'a sa couleur. Elle est à dire au porteur avec les maquettes. La variante C la modifie, et c'est au porteur de décider.
- **Remplacés** (des propositions, pas des décisions) : la forme en cinq rangées de `docs/etape-6/mots-etape2.md`, partie 15 ; le mot « le milieu » au bout d'une rangée ; la phrase VoiceOver « Au milieu : … » ; l'escalier de ma réponse précédente.
- **Mots nouveaux** : « contre », « pour », « le milieu du cercle », « entre {A} et {B} », « Au milieu du cercle : ».
- **Appliqués sans changement** : D-112, D-116 point 2 h et 5 d, D-011 (l'ordre), D-010 point 3, §9.
- **Toujours à poser au porteur**, indépendamment du dessin : « aussi » et « n'aurait pas tranché » (lettre de D-025 et de la règle 10, D-052).

## Limites

- **Rien n'est mesuré.** Les hauteurs sont des estimations, tirées des captures (508 px et 528 px) et du CSS. Je n'ai pas vu les maquettes de l'autre agent, ni le code du lot 3.
- **Le contresens principal est à tester** : lire le centre de la barre comme « Neutre ». Avec cinq personnes qui n'ont jamais joué : « Que veut dire le trait ? », « Pourquoi « Favorable » sous le trait ? », « Ton cercle était-il plutôt pour ou contre ? ». À faire en A, en B et en C, et avec et sans « le milieu du cercle ».
- **« contre » et « pour »** sont nouveaux et pas testés. Un lecteur pourrait aussi voir dans l'axe gauche-droite une gauche et une droite politiques. Je juge le risque faible, puisque « pour » change de camp selon l'auteur du texte, mais c'est à observer.
- **Le contraste de B** dans la palette du soir est à vérifier, surtout pour « Neutre ».
- **Dans un cercle de trois**, la barre montre chaque réponse, en trois tiers. C'était déjà vrai avec les rangées, et D-025 l'a accepté. Un dessin plus visible rend cette exposition plus nette : Juridique devrait le savoir.
- **La vidéo** : son scénario avait laissé l'avis du cercle hors du film, parce qu'il « ressemble le plus à un sondage ». Si le porteur veut l'y mettre, ce sera avec des données inventées et la ligne lisible à l'écran. C'est à reprendre avec la vidéo, pas ici.
