# La barre en cinq nuances, troisième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot de la barre du 24 décembre 2026. Travaux en cours, non relus.*

Les cinq corrections demandées sont faites et toutes les vérifications passent. « le milieu du cercle » mesure maintenant 6,29 pour 1 au plus faible, au-dessus du seuil de 6.

Branche `lot-barre`, dossier `(copie du lot de la barre)`. Trois commits au-dessus de `f8d4430`. Aucune poussée, aucune fusion. L'outil de la vidéo de `main` n'a pas été touché.

Migration : non.

| Commit | Sujet |
|---|---|
| `bde1587` | (14) Le commentaire de `graphiqueDeLAvis` ne parle plus de « entre … et … » |
| `b52b6f5` | (15) « le milieu du cercle » en `#D8CEC4`, et le test qui mesure sous le mot |
| `4f752f9` | (16) Un test garde les quatre nuances nouvelles dans la barre |

## 1. Le commentaire (commit 14)

- En tête de `graphiqueDeLAvis` (`jeu/public/ecrans/revelation.js`), le commentaire dit maintenant : « dessous, toujours un seul niveau (`motSousLeTrait`, D-134) ».
- Le code ne change pas.

## 2. La couleur de « le milieu du cercle » (commit 15)

- Dans `jeu/public/style.css`, la règle `.avis-mots` est remplacée par le texte de la Direction artistique, mot pour mot, commentaire compris.
- La couleur passe de l'étain à `#D8CEC4`. La taille, la graisse et la place ne changent pas.
- La légende reste en étain.

## 3. Le test du contraste (commit 15)

- Le test mesure maintenant sous « le milieu du cercle » lui-même, le texte rendu transparent.
  - Il lit une grille de points sur la largeur du texte : un point tous les 2 px, sur trois lignes.
  - La lecture se fait en densité 2.
  - Il couvre chaque écran du vote de six cercles : famille, bureau, voisins, cousins, le pire cas et le soir mixte.
  - Il tourne en 375 × 667 et en 360 × 640, dans la palette du soir.
- Le test vérifie aussi que la couleur rendue est bien `#D8CEC4`.
- Seuil : 6 pour 1. Résultats :

| Écran | `#D8CEC4`, au plus faible | Ancien étain, au même endroit |
|---|---|---|
| 375 × 667 | 6,29 (le pire cas : 8,00 ; le soir mixte : 6,89) | 4,40 |
| 360 × 640 | 6,49 (le pire cas : 8,26 ; le soir mixte : 6,95) | 4,53 |

- Contrôle par le calcul. Le cœur du halo est le fond du soir couvert à 38 % par le miel, soit `#6A522D`.
  - `#D8CEC4` y donne 4,74, au-dessus de 4,5.
  - L'ancien étain y donne 3,31.
- Contre-épreuve : le test relit chaque cas avec l'ancien étain (`var(--muted)`, rendu `#B8ACA2`). Il vérifie que le rapport passe sous 6 partout : au plus faible 4,40 en 375 × 667, 4,53 en 360 × 640. Avec l'ancienne couleur, la condition « 6 au moins » serait donc fausse, et le test tomberait.
- L'ancienne mesure de la légende reste en place : la légende est toujours en étain. Elle mesure 7,90.

## 4. Les nuances restent dans la barre (commit 16)

- Un nouveau test, dans `jeu/tests/interface/avis-du-cercle.test.ts`, couvre les quatre nuances nouvelles : `#9A7640`, `#B38A48`, `#CD9F51` et `#F2CF8E`.
  - Il les cherche en hexadécimal, majuscules ou minuscules, et en `rgb()`.
  - Dans `style.css`, elles ne doivent apparaître que dans les règles `.avis-n1` à `.avis-n5`, chacune dans la sienne.
  - Elles ne doivent apparaître dans aucun autre fichier de `public/` : scripts, page, mots.
  - Le miel `#E9B45A` reste hors du test.
- Contre-épreuves :
  - J'ai ajouté `.label { color: #B38A48; }` au vrai `style.css` : le test tombe et nomme `.label`. Le fichier a été rétabli ensuite.
  - Dans le test lui-même :
    - une nuance reprise dans une autre règle est vue ;
    - une nuance reprise en `rgb()` dans un `@media` est vue ;
    - une nuance écrite dans un commentaire ne compte pas.

## 5. Les captures, 375 × 667, après la retouche

- `(scratchpad de la session) lot-barre-captures-tour3/voisins-375x667.png`
- `(scratchpad de la session) lot-barre-captures-tour3/neutre-375x667.png`

Ce que montrent les deux captures :
- « le milieu du cercle » est un peu plus clair qu'au deuxième tour, et reste en retrait du mot en gras dessous.
- Rien d'autre ne bouge.

## 6. Vérifications finales

Base jetable sur le port 55121, au premier plan ; arrêtée et supprimée à la fin. Le socle n'a pas été rejoué : rien ne touche le serveur.

| Vérification | Résultat |
|---|---|
| `tsc` (serveur et tests) | 0 erreur |
| `tsc` (interface) | 0 erreur |
| `controle` (sortie dans un fichier, puis lue) | OK |
| `build` | 180 sur 180 |
| Interface | 49 sur 49 |
| Règles | 113 sur 113 |
| Navigateur, part 1 (10 fichiers) | 158 sur 159, 1 min 58 s. Le test à part est celui des captures, lancé seul ensuite. |
| Navigateur, part 2 (11 fichiers) | 193 sur 193, 2 min 15 s |

Le premier passage de la part 1 a eu un échec : `entree.test.ts`, « le joueur inscrit… ». Il a attendu 10 s l'écran « rejoindre ».
- C'est le même test qui avait déjà échoué ainsi au premier tour, puis réussi en le relançant.
- Il ne touche pas à l'avis du cercle.
- Relancé seul, il passe : 25 sur 25.
- La part 1 entière, relancée, passe aussi : c'est le résultat du tableau.

## Limites

- **La contre-épreuve du contraste est faite dans le test**, en relisant l'ancien étain au même endroit. Je n'ai pas remis l'ancienne couleur dans `style.css` pour relancer le test, et cela ne marcherait pas proprement. Le test retrouve la règle par son texte exact, `color: #D8CEC4`, pour rendre le mot transparent. Avec l'ancienne couleur, il ne la trouverait plus, et tomberait pour cette raison-là, pas pour le contraste.
- **Les mesures viennent de Chromium.** Sur un iPhone, le halo peut rendre un peu autrement. La marge au seuil de 6 est de 0,29 en 375 × 667. La Direction artistique demande aussi de regarder le mot sur un vrai téléphone, à côté de l'image validée.
- **`#D8CEC4` est écrit en dur**, comme les cinq nuances. Cela suppose que l'écran du vote se lit toujours dans la palette du soir.
- **Le réglage « Augmenter le contraste »** n'est pas traité pour ce mot. La Direction artistique le note.
- **L'image validée change d'un cran pour ce mot** (D-130 point 1). La Direction artistique pense que cela mérite une ligne dans le journal des décisions. Je ne touche pas à `docs/`.
- **Le test des nuances ne lit que `public/`.** Une nuance recopiée ailleurs, par exemple dans les outils de la vidéo, ne le ferait pas tomber.
- **Le test d'entrée peut échouer de temps en temps**, sur une attente de 10 s. C'est le deuxième tour où il échoue ainsi.
- **L'outil de la vidéo de `main`** reste à corriger à l'intégration, comme convenu.
