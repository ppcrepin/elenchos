<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Direction artistique : où va la bande, et trois détails

**Ce que j'ai lu :**
- ma définition, `CLAUDE.md`, D-112 et D-118 ;
- mes deux rapports, `lotA-deux-coupes-da.md` et `lotA-captures-da.md` ;
- la revue du quatrième tour, le rapport du constructeur et `couleurs-du-soir-question-da.md`.

J'ai regardé `planche.png`, `1-repondre.png`, `2-deviner-en-cours.png`, `4-attente-arrivee.png` et `5-attente.png`. Je n'ai pas lu le code de la copie du lot A : les noms de classes et de variables viennent de mon rapport précédent et du `style.css` de la branche principale. Je n'ai modifié aucun fichier.

## 1. « Ça n'a pas marché » prend la bande

**Ma recommandation : oui, partout où la bande existe.**
- C'est le système qui parle : il dit qu'un geste n'a pas abouti.
- Sans bande, la phrase aurait le dessin d'une phrase du jeu (l'encre, en romain), celui de la phrase de retour du défi. Elle se lirait comme une nouvelle de la partie.
- Deux échecs voisins, « Pas encore envoyé… » avec la bande et « Ça n'a pas marché » sans, feraient croire à deux gravités différentes.

**La règle exacte.**
- Le critère : une phrase prend la bande si elle n'apparaîtrait jamais quand le réseau, le serveur et l'envoi marchent.
- Prennent la bande :
  - « pas de connexion » ;
  - « Pas encore envoyé… » ;
  - le serveur muet ;
  - « Trop de demandes » ;
  - « Ça n'a pas marché ».
- Ne la prennent jamais :
  - les phrases du jeu (« Tu as rejoint… », « Ton cercle… est créé. », « Rien à deviner… », « Ton défi s'arrête là… », la phrase de retour) ;
  - une ligne vide.
- Les lieux sont seulement ceux où la bande est déjà posée :
  - la ligne de l'en-tête de Deviner, de Répondre et de l'attente ;
  - la ligne d'avis de Deviner et celle des écrans de passage, défi compris.
- Ailleurs, la même phrase garde le dessin ordinaire de sa ligne : l'encre du lieu, en romain, sans bande.
- L'ordre de passage ne change pas : « Ça n'a pas marché » est un message de geste (D-118 point 10 g).
- Pour Front-end : la liste des états du système gagne cette phrase, avec sa contre-épreuve (« Ça n'a pas marché » sans la bande).

**Les valeurs.** Le dessin est celui des questions 4 et 5.

**Hauteur.** 0 px : la bande est peinte hors du flux.

## 2. La carte sombre du soir : sans bande, à l'encre claire

**Ma recommandation : oui, la phrase s'affiche sans bande, sur le fond sombre de la carte, à l'encre claire de la carte, en romain.**
- L'encre claire est le dessin ordinaire de la ligne d'avis, transposé dans la carte.
- C'est déjà la couleur du titre et du texte du bouton : aucune couleur nouvelle.
- Elle se distingue de la petite phrase grise. Le gris dit une note qui ne change pas. L'encre dit ce qui vient d'arriver, et qu'il faudra refaire le geste.
- Pas de miel : c'est la couleur du rendez-vous (le compte à rebours, le bord du bouton). Une panne en miel se lirait comme une promesse.
- Pas d'italique : c'est la voix de l'état du jour et de la phrase du jour.
- Pas de gras : dans la carte, le gras appartient au titre. Une petite ligne en gras ferait concurrence au bouton.
- La couleur ne porte pas l'information : ce sont les mots qui disent la panne, et VoiceOver les lit dès qu'ils paraissent.

**Les valeurs.**
- Couleur : l'encre claire de la carte, #F2ECE3.
- Police : Alegreya Sans, romain, poids 400.
- Taille : celle de « Pas de relance… », 0,85 rem (13,6 px), avec son interligne.
- Alignement : centrée, comme tout le texte de la carte.
- Contrastes calculés sur la couleur unie, pour un seuil de 4,5:1 :
  - thème clair, sur le brou #1C1612 : 15,2:1 ;
  - thème sombre, sur le noyer #29211B : 13,5:1.
- La lueur de miel ne descend pas jusqu'au bas de la carte. Sur capture, le gris de cette ligne mesurait 8,07:1, sa valeur à plat.
- Si le porteur choisit un jour les couleurs du jour pour cette carte (la question reste ouverte), la même règle donne l'encre #2A211C sur blanc, à 15,8:1. Rien n'est à redessiner si la règle passe par la variable de la carte.

```css
/* La carte du soir : un état du système s'y écrit sans bande,
   à l'encre de la carte, en romain, à la taille de sa petite phrase, centré. */
.soiree .avis-ligne.{etat-systeme} { color: var(--ink); font-style: normal; font-weight: 400;
  font-size: 0.85rem; text-align: center; }
```
- `{etat-systeme}` est la marque que le code pose sur les états du système, ici sans la bande. Si d'autres phrases passent par cette ligne (« C'est fait. À 18h. », le refus), elles gardent leur dessin. Le moyen revient à Front-end.
- Dans la carte, `--ink` serait l'encre claire posée par la ligne de palette de la carte. Je le déduis du rapport sur les couleurs du soir, sans avoir lu le code.

**Hauteur.** Elle dépend de la place que le code donne à la phrase, et je ne l'ai pas lue.
- Si la phrase prend la ligne de « Pas de relance… » le temps de son affichage, elle coûte 0 px, ou rend une ligne. Elle a 48 signes, contre 53 pour la phrase de l'iPhone et 56 pour celle de Chrome.
- Si elle s'ajoute sous cette ligne, elle coûte environ 20 px (13,6 × 1,45, calculé) :
  - l'attente la plus chargée tient encore en 375 × 667, où il reste 28 px ;
  - elle défilerait d'environ 14 px en 360 × 640, où il reste 6 px.
- Dans ce second cas, la plus petite retouche est de donner à la phrase la ligne de « Pas de relance… ». C'est ce qui a été fait pour la ligne des 5 secondes dans les Réglages (D-118 point 6 d). C'est un choix de place : il revient à UX.
- Un test doit le mesurer : la carte, le serveur muet après le toucher, en 375 × 667 et en 360 × 640, en clair et en sombre.

## 3. 7,5 px entre deux noms : accepté

**Ma recommandation : j'accepte 7,5 px, et je recommande de ne pas serrer, même si rien ne défile.**
- Les 8 px servent à une chose : que deux noms voisins ne se lisent jamais comme une seule légende.
- Il faut pour cela un écart nettement plus grand qu'une espace entre deux mots, environ 3 px à cette taille (estimé). 7,5 px suffisent.
- Un demi-pixel fait un seul pixel physique sur l'iPhone SE : il ne se voit pas.
- Chromium et WebKit n'arrondissent pas la largeur des textes de la même façon. Un test serré à 8,0 dans Chromium ne prouverait rien de plus pour l'iPhone, et il serait fragile.
- Serrer couperait les noms un peu plus tôt, pour un gain que personne ne verra.

**Les valeurs.**
- Dessin : `padding-inline: 4px` de chaque côté du nom, inchangé.
- Test : au moins 7,5 px entre deux noms voisins, au plus 0,5 px entre le nom et son rond.
- La règle se lit : « 8 px dessinés, 7,5 px mesurés au moins ».

**Hauteur.** 0 px. Serrer pourrait faire passer un nom sur deux lignes, quand il y a cinq visages ou moins. Ce n'est pas mesuré.

## 4. Le filet et le halo : pas bord à bord

**Ma recommandation : bord à bord, non ; 2 px d'air, oui.**
- Un rond qui touche une ligne en un point se lit comme un accident, pas comme un choix. L'œil s'y arrête.
- Un chevauchement net se lit, un écart net aussi. Un contact, non.
- C'est un état passager, mais c'est celui où le joueur s'inquiète. L'écran doit y paraître tenu.
- 2 px d'air suffisent : c'est ce que garde déjà 360 × 780, et cela fait 4 pixels physiques sur l'iPhone SE.
- La lueur douce qui passe sous la bande est juste : la bande est posée au-dessus du jeu. Je la garde.
- Le même contact vaut pour le rond allumé de Répondre et pour celui de 18h sur l'attente : même place, même halo. La retouche les couvre aussi.

**La plus petite retouche : coller le filet du bas à la ligne.**
- La bande garde ses 2 px de fond au-dessus du texte, et n'en a plus au-dessous.
- Le filet du bas passe de 2 à 3 px sous la ligne à 0 à 1 px. Il remonte de 2 px.
- L'air entre le filet et le halo devient 2 px en 375 × 667 et en 360 × 640, et 4 px en 360 × 780.
- Dans la ligne d'avis, cela rend aussi 2 px de lin avant le bouton : 7 px au moins au lieu de 5.
- Le texte se trouve 1 px sous le milieu de la bande : à vérifier sur capture, mais je l'attends invisible.
- À vérifier aussi sur capture : au moins 3 px entre le bas des jambages (le « p » de « répond ») et le filet.
- Sinon, garder 1 px de fond au-dessous : il resterait 1 px d'air, que j'accepte encore.

Le CSS est commun avec la question 5.

**Hauteur.** 0 px : tout est peint hors du flux.

## 5. Les côtés du filet sur un écran large : oui, une règle

**Ma recommandation : une règle en une phrase, la bande n'a jamais de côtés.**
- Sur un téléphone, les côtés du contour sortent de l'écran.
- Sur un écran plus large que la colonne du jeu (tablette, ordinateur, grand Android dans Chrome), ils se verraient.
- Fermée sur quatre côtés, la bande devient une boîte. Elle ressemble alors à un champ à remplir : c'est le défaut déjà vu dans la feuille.
- La bande va d'un bord à l'autre de la colonne du jeu, et s'y arrête net, filets compris.
- J'écarte une bande sur toute la largeur de la fenêtre : elle risque de faire défiler la page de côté, et elle sortirait de la colonne du jeu.

**Les valeurs.** Le contour (`outline`) part. Les deux filets deviennent deux ombres décalées, l'une vers le haut, l'autre vers le bas, et une ombre décalée n'a pas de côtés.

```css
/* Un état du système posé dans une ligne : une bande, jamais une boîte (D-118 10 d).
   Filets en haut et en bas seulement ; 2 px de fond au-dessus, aucun au-dessous (de l'air pour le halo). */
.reseau-sur-place {
  margin-inline: calc(-1 * var(--gouttiere)); padding-inline: var(--gouttiere);
  background: var(--fill); color: var(--ink);
  outline: none;
  box-shadow:
    0 -2px 0 var(--fill),   /* 2 px de fond au-dessus du texte */
    0 -3px 0 var(--line),   /* le filet du haut, 1 px visible */
    0  1px 0 var(--line);   /* le filet du bas, 1 px, collé à la ligne */
}
```
- La première ombre se peint par-dessus la deuxième : du filet du haut, il ne reste qu'1 px.
- Une ombre extérieure ne se peint jamais sous la boîte : rien ne change sous le texte.
- Les couleurs et les épaisseurs restent celles d'aujourd'hui, en clair comme en sombre.

**Hauteur.** 0 px.

## Décisions antérieures touchées

- D-118 point 10 d (la bande) est précisé. La liste gagne « Ça n'a pas marché ». Le filet se dessine en haut et en bas seulement, celui du bas collé à la ligne. N18 tient : sans rouge, lu par VoiceOver, sans jamais cacher le bouton principal.
- D-118 point 10 f (la règle commune) est précisé par le critère de la question 1, et par la règle pour les autres lieux : l'encre du lieu, en romain.
- D-118 point 10 e (« au moins 8 px ») est précisé dans sa lettre : « 8 px dessinés, 7,5 px mesurés ».
- D-012 tient : aucune couleur nouvelle.
- D-112 tient pour les questions 1, 3, 4 et 5, à 0 px. Pour la question 2, il faut mesurer : si la phrase s'ajoute sous la petite ligne, l'attente défilerait en 360 × 640.
- La question des couleurs du soir sur l'attente (D-116, « Ne décide pas ») n'est pas touchée : le dessin de la question 2 suit l'une ou l'autre réponse.
- D-014 (1.13, et les écrans qui portent la bande) : ce sont des détails de dessin de plus, dans le cadre déjà ouvert par D-118 point 10 h.

## Limites et doutes

- Je n'ai pas lu le code du lot A. Front-end doit confirmer les noms `.soiree`, `.avis-ligne`, `.reseau-sur-place`, ainsi que `--ink` comme encre de la carte.
- Aucune capture ne montre la bande, la carte en panne ni le thème sombre. Les contrastes sont calculés à plat.
- Les « environ 14 px » de la question 2 et les « environ 3 px » de la question 3 sont des calculs, pas des mesures.
- Le mode « couleurs forcées » de Windows efface les ombres : la bande y perdrait ses filets, et le texte resterait lisible. Ce mode n'existe pas sur un téléphone.
- **Un écart à la consigne.**
  - J'ai lancé une recherche de fichiers sur tout le scratchpad (motif `**/public/style.css`) pour trouver le CSS du lot A.
  - Elle n'a rendu que des chemins, et je n'ai ouvert aucun de ces fichiers.
  - J'ai aussi listé le seul dossier `(scratchpad de la session) lotA-planche-porteur/`, pour trouver le nom exact des captures 2 à 4.
- À tester avec de vraies personnes :
  - Dans la carte du soir, voit-on la panne écrite à l'encre claire, et comprend-on qu'il faudra retoucher le bouton ?
  - La bande se lit-elle comme un état passager du jeu, et pas comme un champ ou une alerte ?
