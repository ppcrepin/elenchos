# La barre en cinq nuances : les maquettes, troisième série

*Recopié par l'orchestrateur, d'après le rapport du constructeur des maquettes du 24 décembre 2026. Travaux en cours, non relus.*

Atelier : `(scratchpad de la session) maquettes-barre-cumulative/`. Rien n'a été touché dans le dépôt, ni dans `images/` (série 1) ou `images-v2/` (série 2). Proches et réponses inventés.

## Ce qui a changé

- **La légende 1 partout.** La légende 2 n'apparaît plus nulle part. La légende 1 suit les conditions de la direction artistique :
  - les réponses données, dans l'ordre de la barre, trois au plus par ligne ;
  - les mots en étain (#B8ACA2) ;
  - des pastilles de 14 × 10 aux coins de 2,5, soit le même rapport que les morceaux (28 de haut, coins de 7), chacune sur un lit de 2 px ;
  - alignée à gauche.
- **Le lit sous la barre.** Le lit est un fond #1C1612 sous la barre, aux coins de 7 px plus l'épaisseur du lit. Il ne prend pas de place : la place libre est la même qu'en série 2 (156,8 et 149,8). Il a été essayé en 3 et en 2 px. **Gardé : 2 px** (voir plus bas). Le trait, ses coins et son dépassement de 5 px ne changent pas.
- **A, l'amphore.** Les tracés exacts de la direction artistique, 44 × 56, trait de 1,75. Le haut du dessin est à 32 px sous la légende ; l'écart mesuré est de 32,0 sur toutes les prises. La règle de place reste 112.
- **B, la chouette.** Elle passe à 42 × 56 : la boîte de 36 × 48 est agrandie, et le trait de 1,5 rend 1,75.
- **C, les cailloux.** Ils sont redessinés :
  - sept cailloux de 11 ; 10,5 ; 10 ; 9,6 ; 9,2 ; 8,6 et 8 px de large (le plus grand fait 1,375 fois le plus petit) ;
  - le plus grand au bout droit, aucun gros au centre ;
  - chaque caillou à 1,50 à 2,92 px de son plus proche voisin ;
  - une grappe de 46,1 × 19,0 ;
  - aucun trio aligné.

  Vérifié par `essais-v3/cailloux-v3-verif.mjs`.
- **En passant : la phrase de VoiceOver.** Les deux formules d'UX y sont appliquées : « Toutes les réponses : … » et « À parts égales : … ». Cela ne change aucune image.

## Les mesures

**Défilement.** Les 38 prises, 20 vues en daltonisme et 16 gros plans, en 375 × 667 et 360 × 640 :
- aucune capture ne défile, ni en hauteur ni en largeur ;
- le contrôle des écrans trouve 0 défaut et la page 0 erreur ;
- le trait est exactement au milieu partout.

**Place libre sans dessin.**

| Légende | 375 × 667 | 360 × 640 |
|---|---|---|
| Sur une ligne | 156,8 | 149,8 |
| Sur deux lignes | 135,8 | 128,8 |

Avec un dessin, il reste encore :

| Dessin | Légende | 375 × 667 | 360 × 640 |
|---|---|---|---|
| A ou B | sur une ligne | 68,8 | 61,8 |
| A ou B | sur deux lignes | 47,8 | 40,8 |
| C | sur une ligne | 104,8 | 97,8 |

Du bas du dessin au bouton, il y a au moins 60,8.

**Pire cas.** Le soir le plus serré tient sans défiler, mais sans place pour le dessin. Sur ses trois écrans, la place libre est :

| Taille | Cercle 1 | Cercle 2 | Cercle 3 |
|---|---|---|---|
| 375 × 667 | 81,7 | 60,7 | 98,8 |
| 360 × 640 | 74,7 | 53,7 | 91,8 |

Le minimum du soir est donc de 60,7 et 53,7, soit 51,3 et 58,3 de moins que les 112. Aucun écran de ce soir-là n'a de dessin.

**Contrastes**, sur les couleurs lues au pixel :
- **Chaque nuance sur le lit : 4,30 / 5,67 / 7,40 / 9,50 / 12,01.** Ces valeurs sont identiques dans les 38 prises : famille, bureau, voisins, pire cas, deux tailles, deux lits.
  - Le lit, les fentes et le lit des pastilles sont lus #1C1612 partout (une seule lecture à #1C1511).
  - Ce sont exactement les chiffres calculés par la direction artistique.
- **Le lit sur le halo le plus clair qui le borde.**
  - Il vaut 1,72 en 375 (sur #4E3D24) et 1,68 à 1,69 en 360.
  - Dans le pire cas, la barre est plus bas, sous un halo plus sombre : 1,24 à 1,36.
- **Le reste.**
  - La légende en étain sur son fond : 6,18 à 8,07.
  - Le dessin sur son fond : 7,20 à 7,90.
  - Le trait sur son morceau est inchangé (1,61 sur « Favorable ») ; son liseré : 9,50.

**Daltonisme**, refait avec le lit de 2 px, sur la famille et les cousins, aux deux tailles :
- l'ordre est gardé dans les quatre simulations, pour la barre et pour les pastilles ;
- deux nuances voisines sont à 1,24 à 1,33 l'une de l'autre ;
- la nuance la plus sombre sur le lit simulé est à 4,03 au pire (protanopie).

## Le lit, vu de près

On le regarde sous le halo le plus clair, sur le bureau et les voisins en 375, en gros plans pris quatre fois plus fins.

- **En 3 px, oui, il fait rail.** Le lit forme une petite capsule sombre qui contient la barre, plus épaisse que les fentes (3 contre 2). On y lit un rail de curseur, discret mais réel.
- **En 2 px, le rail disparaît.** Le lit a exactement la largeur des fentes. Le sombre autour des morceaux et entre eux devient un seul joint, comme entre les tesselles d'une mosaïque.

Gardé : **2 px**, sur toutes les planches du porteur. Le passage à 2 px ne change aucun contraste, puisque la nuance touche le lit dans les deux cas.

## L'amphore, franchement

Elle est regardée seule en taille 1, 2 et 3, agrandie au pixel près, puis sur l'écran.

- **L'ouverture se lit ouverte aux trois tailles.**
  - En taille 2 et 3, c'est une ellipse nette et creuse.
  - En taille 1, c'est un anneau aplati, presque un rectangle, mais le creux sombre se voit.
- **Le caillou se lit comme un caillou qui va tomber dedans.** C'est un ovale plein, penché, sans bord, dans l'axe, à 5 px au-dessus de l'ouverture. C'est l'ouverture visible qui change tout : en série 2, il faisait bouton de couvercle.
- **Ni bouton, ni pièce, ni tirelire.**
  - Pas un bouton : ni trous, ni bord.
  - Pas une tirelire : ni fente, ni cochon.
  - Pas une pièce : ni rond parfait, ni tranche, ni or. Je ne la vois pas.
- **Le seul reste : la taille 1.** Le caillou n'y est qu'une tache ronde de 7 × 5 pixels ; cette taille est rare sur les téléphones d'aujourd'hui.
- **Sur l'écran**, l'amphore reste discrète.

**Les deux autres dessins.**
- B, à 56 px, est le plus présent des trois, à cause des yeux.
- C ne fait plus empreinte de patte : quatre cailloux en haut, trois en bas, en quinconce. À taille réelle, c'est une petite poignée de points.

## La planche 3 et sa quatrième colonne

La colonne « Sans dessin » tient. Les quatre colonnes gardent 375 de large, et la planche fait 1 603 × 1 668 : encore en portrait, de 65 px. Elle est donc ajoutée.

Le prix : sur un téléphone, toute la planche paraît un quart plus petite qu'avec trois colonnes. La version à trois colonnes reste dans les essais : `(scratchpad de la session) maquettes-barre-cumulative/essais-v3/planche-3-trois-colonnes-essai.png`.

## Les images

Toutes sont dans `(scratchpad de la session) maquettes-barre-cumulative/images-v3/`.

**Les planches** (portrait, deviceScaleFactor 2) :
- `(scratchpad de la session) maquettes-barre-cumulative/images-v3/planche-1-trois-cercles.png` : famille, bureau, voisins coupés, avec le dessin A, plus un gros plan de la famille ;
- `(scratchpad de la session) maquettes-barre-cumulative/images-v3/planche-2-cinq-reponses.png` : « Quand les cinq réponses sont là », les cousins, avec un gros plan ;
- `(scratchpad de la session) maquettes-barre-cumulative/images-v3/planche-3-trois-dessins.png` : A, B, C et « Sans dessin », avec le gros plan de chacun ;
- `(scratchpad de la session) maquettes-barre-cumulative/images-v3/planche-equipe-v3.png` : le lit en 3 et 2 px, les contrastes sur le lit, le daltonisme avec le lit, l'amphore en taille 1, 2 et 3.

**Les autres images**, dans `images-v3/` :
- **Les prises**, nommées `{dessin}-lit{2|3}-{cas}-{taille}.png` (38 fichiers) :
  - `A-lit2` sur les huit cas ; pour les trois cercles et le pire cas, écran par écran (`-cercle-k`) ;
  - `B-lit2`, `C-lit2` et `sans-dessin-lit2` sur la famille ;
  - `A-lit3` sur la famille, le bureau, les voisins et les cousins, pour comparer.
- `daltonisme/{vision}-A-lit2-{1-famille…|10-cousins…}-{taille}.png` : 20 fichiers.
- `gros-plans/A-lit{2|3}-{famille|bureau|voisins|cousins}-{taille}-x4.png` : 16 fichiers.
- `dessins/amphore-taille-{1,2,3}.png`.
- `mesures.json`, et son résumé `(scratchpad de la session) maquettes-barre-cumulative/images-v3-resume.txt`.

**Les outils**, dans l'atelier :
- `barre-v3.js`, `maquettes-v3.mts`, `planches-v3.mts` et `resume-v3.mjs` ;
- dans `essais-v3/` : `cailloux-v3.mjs`, `cailloux-v3-verif.mjs`, `amphore-tailles.mts` et `dessins-zoom.mts`.
