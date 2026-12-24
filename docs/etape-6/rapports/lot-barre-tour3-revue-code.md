<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La barre en cinq nuances, troisième tour : la revue de code

## 1. Verdict

**OK.** Les trois corrections demandées sont faites, et bien faites. Aucune correction bloquante. Trois remarques, dont une petite amélioration possible du test du contraste.

Relu : la branche `lot-barre`, de `f8d4430` (exclu) à `4f752f9` (inclus), trois commits, quatre fichiers, 109 lignes ajoutées et 11 retirées.

Migration : non.

## 2. Les vérifications

Toutes dans la sonde, une copie de `4f752f9`. Node 22.23.5 (le projet demande 22.24.0).

| Vérification | Résultat |
|---|---|
| `tsc` (serveur et tests) | 0 erreur |
| `tsc` (interface) | 0 erreur |
| Contrôle (sortie écrite dans un fichier, lue en entier) | OK, code 0. Il dit lui-même qu'il n'a pas lu l'historique : la sonde n'a pas de `.git`. |
| `build` | 180 sur 180 |
| Interface | 49 sur 49 |
| Navigateur, `avis-du-cercle.test.ts` | 12 sur 12, 1 sauté (celui des captures), 44 s |
| Base de données | Aucune n'a été demandée : je n'en ai pas monté. |

## 3. Les cinq points à vérifier

**1. La règle de `.avis-mots` : conforme, mot pour mot.**
- J'ai comparé octet par octet les trois lignes ajoutées dans `style.css` au bloc de l'avis de la Direction artistique : identiques, commentaire compris.
- Rien d'autre ne change dans `style.css` : une ligne retirée, trois ajoutées.
- La légende (`.avis-legende`) reste en étain.

**2. Le test du contraste : il mesure bien sous le mot, au seuil de 6, sur les deux tailles.**
- Il lit le fond sous « le milieu du cercle », le texte rendu transparent, en densité 2.
- Il lit une grille : un point tous les 2 px sur la largeur du texte, sur trois lignes. Il garde le rapport le plus faible.
- Il couvre six cercles, en 375 × 667 et en 360 × 640, dans la palette du soir.
- Il vérifie aussi que la couleur rendue est `#D8CEC4`.
- Mes mesures retrouvent celles du constructeur : 6,29 en 375 × 667, 6,49 en 360 × 640 ; au cœur du halo, 4,74 par le calcul.
- Une réserve, non bloquante : la grille ne touche pas tout à fait le point le plus faible. Voir la remarque 1.

**La contre-épreuve du constructeur suffit-elle ?** Oui pour le seuil, pas à elle seule pour la feuille de style.
- Ce qu'elle prouve : au même endroit, l'ancien étain donne 4,40 et 4,53. Le seuil de 6 sépare donc bien les deux couleurs.
- Ce qu'elle ne prouve pas : que le test tombe si quelqu'un change la couleur dans `style.css`. Mes deux contre-épreuves le prouvent (partie 5, A et A bis).
- Le constructeur se trompe sur un détail, dans ses limites. Il écrit qu'avec l'étain dans `style.css`, le test tomberait parce qu'il ne retrouve plus la règle. Ce n'est pas ce qui se passe : il tombe sur la couleur attendue, « `#B8ACA2` au lieu de `#D8CEC4` », ce qui est un message juste et lisible.

**3. Le test des quatre nuances : il tombe, cinq fois sur cinq.** Voir la partie 5. Deux esquives passent, comme prévu : voir la remarque 3.

**4. Le commentaire de `graphiqueDeLAvis` : conforme.**
- Il dit : « dessous, toujours un seul niveau (`motSousLeTrait`, D-134) ». C'est le texte demandé.
- Dans `jeu/public/`, il reste trois mentions de « entre », toutes pour dire « jamais « entre » » : `textes/revelation.js` ligne 47, `ecrans/revelation.js` lignes 403 et 441. Aucune ne décrit l'ancienne règle. La quatrième occurrence trouvée, « entre les deux » dans `composants.js`, parle des curseurs.

**5. Les deux captures : le mot reste discret.**
- « le milieu du cercle » est petit, en graisse normale, d'un gris chaud clair.
- « Neutre », dessous, est plus grand, en gras et en encre : il reste nettement devant.
- Le mot pèse à peu près comme la légende, ce que voulait la Direction artistique.
- Rien d'autre ne semble avoir bougé sur ces deux écrans. Je n'ai pas comparé pixel à pixel avec les captures du deuxième tour.

## 4. Constats et remarques

**Constat bloquant : aucun.**

**Remarques, non bloquantes.**

1. **La grille du test passe à côté du point le plus faible, de peu.**
   - Lieu : `jeu/tests/navigateur/avis-du-cercle.test.ts`, le script `POINTS`, lignes « mots ».
   - J'ai remplacé la grille par un balayage de tout le rectangle du mot : chaque pixel en largeur, 21 lignes de haut en bas.
   - Résultat : 6,20 au lieu de 6,29 en 375 × 667 ; 6,29 au lieu de 6,49 en 360 × 640. Le test passe encore.
   - La marge réelle au seuil de 6 est donc de 0,20, pas de 0,29.
   - Les points en plus sont surtout aux bords haut et bas de la ligne, où il y a peu ou pas d'encre. La grille du constructeur se défend donc.
   - Correction possible, à votre choix : balayer tout le rectangle. Le test ne dure pas plus longtemps de façon sensible.

2. **Un remplacement qui ne trouve pas son texte ne fait pas tomber le test tout seul.**
   - Lieu : `jeu/tests/navigateur/harnais.ts`, `fichierDeLaPage`. Ce code est d'avant ce tour.
   - Son commentaire dit : « le fichier ne se sert pas, et le test échoue ».
   - Vu dans ma contre-épreuve A : la feuille de style n'est plus servie, la page s'ouvre sans style, et aucune erreur n'est levée à ce moment-là. Ici, c'est l'attente sur la couleur qui rattrape.
   - Sans gravité pour ce lot. À regarder un jour dans le harnais.

3. **Le test des nuances cherche des écritures, pas des couleurs.**
   - Une teinte voisine écrite en `hsl()` passe.
   - La classe `avis-n1` posée sur un autre élément que la barre passe aussi : le test ne lit pas où les classes servent.
   - C'est une limite normale pour ce genre de test. Le constructeur dit déjà qu'il ne lit que `public/`.

**À savoir.**

4. Je confirme la limite du constructeur sur D-130 : l'image validée change d'un cran pour ce mot. La ligne au journal des décisions reste à écrire par l'orchestrateur.
5. Les lignes ajoutées et retirées par les trois commits ne portent ni secret, ni adresse, ni courriel.

## 5. Les contre-épreuves faites

Chacune : le fichier changé dans la sonde, le test vu, le fichier remis depuis `4f752f9`, puis `cmp`.

**Le contraste (4).**

| | Ce que j'ai changé | Ce qui tombe, et pourquoi |
|---|---|---|
| A | L'étain remis dans `style.css` (`color: var(--muted)`), le test intact | Le test tombe au premier cas : couleur lue `#B8ACA2`, attendue `#D8CEC4`. Il tombe sur la couleur, pas sur le contraste. |
| A bis | L'étain en dur dans `style.css`, et le test suit : même texte de règle, même couleur attendue | Le test tombe sur le contraste : « 375x667 famille : 4.40 ». C'est la preuve que le seuil de 6 mord, seul. |
| B | Le halo renforcé, de 0,38 à 0,50, la couleur du mot intacte | Le test tombe : « 375x667 famille : 5.06 ». Il mesure donc bien le fond réel sous le mot. |
| C | Le balayage complet du rectangle (dans le test, pas dans le code) | Rien ne tombe : 6,20 et 6,29. Voir la remarque 1. |

**Les quatre nuances (5 qui tombent, 2 esquives).**

| | Ce que j'ai changé | Résultat |
|---|---|---|
| N1 | `'#f2cf8e'`, en minuscules, ajouté à `composants.js` | Tombe, nomme `composants.js` |
| N2 | `.avis-n3, .ttl { background: #CD9F51; }` dans `style.css` | Tombe, nomme `.avis-n3, .ttl` |
| N3 | `:root { --essai: rgb(154 118 64 / 0.5); }` ajouté à `style.css` | Tombe, nomme `:root` |
| N4 | Les nuances de `.avis-n1` et `.avis-n2` échangées | Tombe sur « chacune dans sa règle » : `.avis-n1` |
| N5 | Une balise `<style>` avec `#CD9F51` dans `index.html` | Tombe, nomme `index.html` |
| E1 | `.ttl { color: hsl(38 55% 56%); }`, une teinte voisine | Passe (esquive attendue) |
| E2 | `avis-n1` ajoutée à la classe du mot sous le trait | Passe (esquive attendue) |

**Rangement.** Les 4 346 fichiers de la sonde comparés à `4f752f9` : 0 écart. La copie du lot n'a pas bougé : même commit, rien de modifié.

## 6. Migration : non

Aucun fichier du serveur ni de la base n'est touché.

## Limites

- **Chromium seulement.** Ni WebKit ni vrai iPhone. Le halo peut rendre un peu autrement ; la marge au seuil est de 0,20 à 0,29 selon la façon de mesurer.
- **Je n'ai lancé qu'un fichier du navigateur**, celui de l'avis du cercle, comme demandé. Ni les tests des règles, ni les vingt autres fichiers du navigateur, ni le socle avec base.
- **Les captures** : je les ai regardées à l'œil, sans mesure et sans les comparer à l'image validée.
- **Un écart à la consigne, à signaler.** Ma comparaison finale par `cmp` a parcouru tous les fichiers de la sonde, donc aussi ceux du dossier `a-ne-pas-ouvrir`. Leur contenu n'a été ni affiché ni lu par moi : seulement comparé octet par octet. Le contrôle du projet les lit aussi, c'est son rôle.
- **Node 22.23.5**, pas 22.24.0.
- **Le contrôle n'a pas lu l'historique git** dans la sonde. J'ai cherché à la main dans le diff des trois commits.
- **Même famille de regard que l'auteur** : un second regard, pas un regard indépendant.
- **Rangement.** Aucune base montée, donc rien à arrêter ; `(base jetable de la revue)` n'existe pas. `(copie de sonde de la revue)` est effacé. Aucun processus laissé. Je n'ai touché ni `(copie de l'intégration 3)` ni `(copie du lot 7 écrans)`.

Le rapport est aussi écrit ici : `(scratchpad de la session) rev61/rapport.md`
EOF
rm (copie de sonde de la revue)/jeu/node_modules && rm -rf (copie de sonde de la revue); ls (copie de sonde de la revue) (base jetable de la revue) 2>&1; ls (copie du lot de la barre)/jeu/node_modules | wc -l; git -C (copie du lot de la barre) status --short; pgrep -fa "chrom|postgres.*55061" | head -3
