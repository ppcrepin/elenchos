# D-122 et D-139 : les passages alignés

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 24 décembre 2026 (texte de son compte rendu, repris à la main). Travaux en cours, non relus.*

Cinq passages ont été modifiés dans quatre fichiers. Trois passages étaient déjà justes et n'ont pas été touchés. `docs/decisions.md` ne change pas.

Dans `docs/produit.md`, deux lignes ont été ajoutées au-dessus depuis D-122. Les l. 70, 120 et 235 de D-122 sont donc les l. 72, 122 et 237 d'aujourd'hui, vérifié au commit `f6683ce`.

## D-122

1. **`docs/produit.md`, l. 72** : déjà juste (alignée par `775cce4` et `d74bda6`).
2. **`docs/produit.md`, l. 122** :
   - avant : « … ; ta phrase de la semaine (règle 18, R2). » ;
   - après : « … ; ta phrase de la semaine, si quelque chose t'est révélé ce dimanche-là (règle 18, R2 ; D-122 point 1). »
3. **`docs/produit.md`, l. 237** : déjà juste.
4. **`docs/etape-6/donnees.md`, l. 410** : déjà juste.
5. **`docs/etape-6/donnees.md`, l. 459**, la note sous le tableau :
   - avant : « les tensions nettes disent les thèmes où l'avis est net, sans son sens, et seul le joueur les voit. » ;
   - après : « les tensions déjà annoncées par la phrase de la semaine disent des thèmes où l'avis est net, sans son sens, et seul le joueur les voit (D-122 point 2 ; D-126 point 5 c). »
   - Pourquoi pas le mot « curseur » : le tableau dit « tensions », avec les mots de Juridique. Et « les curseurs … seul le joueur les voit » serait faux, puisque le cercle voit les curseurs.

## D-139

6. **`docs/etape-6/sortie/juridique.md`, l. 172**, la ligne de « Quitter » : le texte de D-139 point 1, mot pour mot, sous le crochet de condition qui était déjà là.
7. **`docs/etape-6/sortie/juridique.md`, l. 196**, « Tes droits », 1re ligne : seul ajout, « , tant que quelqu'un y est encore ».
8. **`docs/etape-6/mots-etape2.md`, partie 16 (N14)** : les deux lignes deviennent une seule, le texte de D-139 point 3. La ligne à part du Pas de Côté est retirée.

## Ajouté par l'orchestrateur

- **`juridique.md`, l. 128.** La phrase « mot pour mot, le texte de `REGLAGES.n6` » était devenue fausse pour la l. 196. Elle reçoit une exception datée : le code recevra la ligne avec « Quitter » (D-139 point 4).
- **`mots-etape2.md`, la puce « Source » de N14** : « la phrase sur Le Pas de Côté attend l'étape 3 » passe au passé, avec la fusion dans le texte.

## Limites

- **Apostrophes droites** dans `juridique.md` et `mots-etape2.md`, comme ces fichiers le prévoient. Une recherche sur « quelqu’un » avec l'apostrophe courbe ne trouvera donc pas ces lignes.
- **Le code n'a pas encore la confirmation ni la ligne de « Tes droits » nouvelles** (`reglages.js` l. 111 et 260). L'intégration 3 les pose.
- **Rien de tout cela n'est relu.**
