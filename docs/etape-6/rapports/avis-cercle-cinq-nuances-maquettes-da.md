<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La barre en cinq nuances, sur les maquettes : la direction artistique

Mes réponses sur les trois points :
1. Je garde les cinq nuances, et je mets sous la barre un fond sombre qui la protège du halo.
2. Je redessine l'amphore, plus grande, avec un caillou qui tombe au lieu d'un bouton de couvercle.
3. Je change d'avis sur la légende : je recommande maintenant la légende 1.

## 1. Le contraste de « Très défavorable »

**Je choisis votre deuxième piste : affaiblir le halo, mais seulement sous la barre.** La barre est posée sur un « lit » :
- un rectangle de la couleur du fond, #1C1612 ;
- il dépasse de 3 px tout autour de la barre, avec des coins de 10 px ;
- il ne prend aucune place : il déborde dans les marges.

Les fentes montrent alors ce même fond. Chaque morceau n'a plus pour voisin que ce lit : son contraste ne dépend plus ni du halo, ni de la hauteur de l'écran, ni de la place de la barre.

**Les cinq nuances ne changent pas.** Contrastes recalculés avec la formule de `couleurs.mjs` :

| Réponse | Hex | Sur le lit #1C1612 | Sur #4D3C24 (ce que le lit recouvre) |
|---|---|---|---|
| Très défavorable | #9A7640 | 4,30 | 2,54 |
| Défavorable | #B38A48 | 5,67 | 3,34 |
| Neutre | #CD9F51 | 7,40 | 4,36 |
| Favorable | #E9B45A | 9,50 | 5,61 |
| Très favorable | #F2CF8E | 12,01 | 7,09 |

- **Le lit lui-même** fait 1,69 pour 1 sur #4D3C24 et 1,28 sur #362A1B. On le voit un peu sous la partie la plus claire du halo, et presque pas ailleurs.
- **La légende.** Ses petits morceaux reçoivent un lit de 2 px, pour la même raison : aujourd'hui, le plus foncé fait 3,29 pour 1, au ras du seuil.
- **Le trait, les coins et les 5 px de dépassement** ne changent pas. Le liseré du trait se fond dans le lit.

**Pourquoi pas les deux autres pistes :**
- **Retoucher la série.** Pour faire 3 pour 1 sur #4D3C24, la nuance la plus foncée devrait monter à une clarté d'environ 58.
  - Les pas entre nuances tomberaient de 8,2 à 6,2 si le miel du jeu reste dans la série, ou à 7,5 sans lui.
  - Reconnaître une nuance seule, déjà le point faible, deviendrait plus difficile.
  - La série casserait de nouveau au prochain halo plus clair.
- **Affaiblir le halo lui-même.** La lampe éclaire le cercle : c'est l'ambiance de l'écran. Une correction du halo dépendrait aussi de la hauteur de l'écran.
- **Garder tel quel.** La répartition n'est écrite nulle part à l'écran : la phrase de VoiceOver ne sert qu'aux personnes qui ne voient pas. Le seuil de 3 pour 1 vaut donc pour la barre.

## 2. L'amphore

**Ce qui ne va pas.**
- Le haut forme une boîte : la lèvre plate en haut, et la ligne de l'épaule en bas.
- Avec le caillou juste au-dessus, dans l'axe, on lit un pot à couvercle et son bouton.
- Le dessin est trop petit.

**Ce que je corrige.**
- L'embouchure devient une ellipse ouverte : on la voit d'un peu au-dessus.
- La ligne de l'épaule disparaît.
- Le caillou monte, avec un vide égal à sa hauteur, et il est penché : il tombe dans le vase au lieu de le fermer.
- Le dessin passe à 56 px de haut, et l'écart au-dessus de lui passe de 40 à 32 px. La règle reste à 112 : 32 + 56 + 24.

**Le tracé.** Boîte de 44 × 56 px (viewBox 0 0 44 56), axe vertical à x = 22. Trait de 1,75 px en étain #B8ACA2, bouts et angles arrondis. Aucun remplissage, sauf le caillou.
1. **Le caillou**, plein, sans trait, d'environ 6,8 × 5,4 px, tourné de −12° autour de (22 ; 3,6) : `M18.6,3.9 C18.6,1.9 20.3,0.9 22.2,0.9 C24.4,0.9 25.4,2.2 25.4,3.6 C25.4,5.4 23.8,6.3 21.8,6.3 C20,6.3 18.6,5.4 18.6,3.9 Z`
2. **L'embouchure**, en trait : une ellipse de centre (22 ; 15), de rayons 6 et 2,2.
3. **Le contour**, un tracé ouvert, sans fermeture : `M17.6,16.5 L18.6,22.5 C12.5,23.3 9,26.5 9,31.5 C9,40.5 14,47 19.5,50.5 L18,54.5 L26,54.5 L24.5,50.5 C30,47 35,40.5 35,31.5 C35,26.5 31.5,23.3 25.4,22.5 L26.4,16.5`
4. **Le haut du pied** : `M19.5,50.5 L24.5,50.5`
5. **Les anses** : `M18,18.5 C12.5,18.5 10.3,20.8 12.6,24.6` et `M26,18.5 C31.5,18.5 33.7,20.8 31.4,24.6`

**Les proportions :**
- la panse fait 26 px de large ;
- le vase fait environ 42 px de haut, de l'embouchure au pied ;
- la panse est la plus large à 45 % de la hauteur ;
- le pied fait 8 px de large en bas et 5 px en haut ;
- le vide sous le caillou fait environ 5 px.

**La place.** Le haut de la boîte est à 32 px sous la légende, centré. Le dessin ne s'affiche que s'il reste au moins 112 px sur tous les écrans du soir.

**La chouette (B).** Le tracé du constructeur me convient : on la lit tout de suite. Ma réserve porte sur le sujet, pas sur le dessin. Ses grands yeux ronds font justement mascotte, et donc Duolingo. Si elle était choisie : même boîte de 56 px de haut, trait de 1,75 px.

**Les cailloux (C).** Le tracé ne me convient pas.
- Un gros ovale entouré de petits se lit comme l'empreinte d'une patte.
- À la taille de l'écran, ce sont des points épars.

S'ils étaient choisis :
- sept cailloux de tailles proches, de 8 à 11 px de large, le plus grand au plus 1,4 fois le plus petit ;
- aucun au centre plus gros que les autres ;
- 1,5 à 3 px entre deux, comme une poignée posée sur la table ;
- une grappe d'environ 48 × 20 px.

## 3. Les deux légendes

**Mon avis change : je recommande la légende 1**, celle qui ne montre que les réponses données.
- **Elle retire la tâche la plus faible de la barre** : reconnaître une nuance seule parmi cinq voisines. Avec la légende 1, on relie trois morceaux à trois petits morceaux, dans le même ordre. Quand Défavorable est seul avec Très favorable, il n'y a plus à distinguer 2 de 3. Avec la légende 2, l'œil compare chaque morceau aux cinq nuances, qui ne diffèrent que de 1,3 pour 1.
- **Elle part du bord gauche.** « Neutre » ne tombe donc jamais sous le trait, ni sous le nom du milieu. La légende 2 nourrissait le contresens « le milieu de la barre, c'est Neutre ».
- **Rendue, la légende 2 a deux défauts :**
  - les deux « Très » posés au-dessus grandissent les bouts, qui redeviennent deux pôles ;
  - écrite sur une ligne, avec 10,5 px entre deux entrées, elle se lit comme une phrase.
- **Elle coûte moitié moins de place** : 29 ou 50 px au lieu de 58. La marge du dessin en 360 passe de 8,8 à 16,8 px au-dessus du seuil.

**Ce que j'avais objecté, et qui ne tient plus :**
- « toujours les cinq, c'est une clé » : la clé utile est celle des morceaux présents ;
- « deux lignes, c'est deux camps » : c'était vrai pour une légende centrée et symétrique. Ici, on lit une liste dans l'ordre de lecture, et la coupure tombe après Neutre, pas au milieu.

**Conditions pour la légende 1 :**
- l'ordre de la barre ;
- les mots en étain, jamais dans les nuances ;
- des petits morceaux de la forme de ceux de la barre, avec leur lit de 2 px ;
- alignée à gauche, jamais centrée.

## Limites

- **Je n'ai pas vu le lit rendu.** Sous le halo le plus clair, il peut faire « rail » de barre de progression. Si c'est le cas, le passer à 2 px : le contraste reste de 4,30 pour 1.
- **Je n'ai pas vu la nouvelle amphore rendue.** À regarder en taille 1, 2 et 3 :
  - l'ellipse doit se lire ouverte ;
  - le caillou doit se lire comme un caillou qui tombe, et non comme un bouton, une pièce ou une tirelire.
- **Les contrastes du tableau sont calculés**, pas mesurés : à remesurer sur les prises.
- **Le changement d'avis sur la légende** est le mien. UX répond en parallèle.
- **Le découpage en trois puis deux**, quand les cinq réponses sont présentes, est à observer avec de vraies personnes.
- **Décisions touchées :**
  - le lit change un peu l'écran de la révélation validé (D-014) sous la barre ;
  - la palette du soir (D-012, D-123) ne change pas.

Fichiers lus :
- (scratchpad de la session) maquettes-barre-cumulative/rapport-v2.md
- (scratchpad de la session) maquettes-barre-cumulative/images-v2/planche-1-trois-cercles.png
- (scratchpad de la session) maquettes-barre-cumulative/images-v2/planche-2-deux-legendes.png
- (scratchpad de la session) maquettes-barre-cumulative/images-v2/planche-3-trois-dessins.png
- (scratchpad de la session) maquettes-barre-cumulative/images-v2/planche-equipe-daltonisme-legende-dessins.png
