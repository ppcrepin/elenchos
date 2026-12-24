<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-122 et D-139, les passages alignés : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les cinq passages disent ce que les décisions disent. Aucune décision n'est modifiée sans le dire, et aucune ligne rouge n'est touchée. Quatre écarts mineurs restent, dont un seul est une contradiction dans un fichier (`mots-etape2.md`).

## Ce qui est fidèle

- **`docs/produit.md`, l. 122.** Le changement est permis : D-122 nomme ce passage dans son « À aligner » (l. 120, devenue l. 122) et dit lui-même qu'il modifie la règle 18. L'ajout « si quelque chose t'est révélé ce dimanche-là » reprend D-122 point 1, sans plus. Il s'accorde avec les l. 72 et 237 du même fichier. Rien d'autre ne change dans le document validé.
- **`donnees.md`, l. 459.** La note reprend les mots des l. 410 et 439 du même tableau. « des thèmes » au lieu de « les thèmes » est juste : les tensions annoncées ne sont qu'une partie des tensions nettes (une par dimanche, D-122 point 2).
- **« Tensions » plutôt que « curseur » : le choix est juste.** La donnée gardée est une liste de tensions, sans leur sens. D-122 point 2 dit « les tensions déjà annoncées », et D-126 point 5 c nomme la clé `tensions_deja_annoncees`. Le curseur, lui, est la place du joueur sur une tension, et le cercle le voit (`produit.md`, règle 19).
- **`juridique.md`, l. 172.** Le texte est celui de D-139 point 1, mot pour mot, aux apostrophes près.
- **`juridique.md`, l. 196.** Le seul ajout est celui de D-139 point 2, à la bonne place.
- **`juridique.md`, l. 128.** L'exception est fidèle à D-139 point 4 : les trois textes partent avec « Quitter ».
- **`mots-etape2.md`, l. 320.** Le texte est celui de D-139 point 3, mot pour mot. La puce « Source » (l. 337) cite bien D-117 point 1 g, puis D-139 point 3.
- **Lignes laissées telles quelles, à raison.** `produit.md`, l. 110 et 116 (« y restent », sans limite) : D-139 point 6 dit que le §5 tient. `juridique.md`, l. 157 (« les tensions sur lesquelles tes réponses sont nettes ») : D-126 point 5 c dit que « Qui, durée, droits » ne change pas.

## Les écarts

**1. `mots-etape2.md`, l. 34 et l. 399 contredisent la partie 16 (contradiction interne).**
La partie 16 porte maintenant la phrase sur Le Pas de Côté. Deux lignes du même fichier disent encore qu'elle n'y est pas.
- L. 34, texte actuel : « **N14 : la phrase sur Le Pas de Côté sort de la confirmation** tant que ce badge n'existe pas, c'est-à-dire jusqu'à l'étape 3 (partie 16). »
- Proposé : « **N14 : la phrase sur Le Pas de Côté sortait de la confirmation** tant que ce badge n'existait pas. Depuis, elle est fondue dans le texte (D-117 point 1 g, puis D-139 point 3 ; partie 16). »
- L. 399, texte actuel : « N14 : les mots « à finaliser » sont finalisés, et la phrase sur Le Pas de Côté attend l'étape 3 ; »
- Proposé : « N14 : les mots « à finaliser » sont finalisés ; la phrase sur Le Pas de Côté, d'abord reportée à l'étape 3, est fondue dans le texte (D-117 point 1 g, puis D-139 point 3) ; »

**2. `juridique.md`, l. 172 : le crochet ne dit pas toute la condition.**
- Texte actuel : « [Quand « Quitter un cercle » est dans l'application] »
- Source, D-139 point 4 : « la ligne de « Quitter » n'est vraie qu'avec l'effacement des cercles vides allumé ».
- Proposé : « [Quand « Quitter un cercle » est dans l'application, avec l'effacement des cercles vides allumé (D-139 point 4)] »
- Poids : faible. D-139 point 4 fait partir les deux ensemble. Mais le crochet seul laisserait poser la ligne sans l'interrupteur.

**3. `donnees.md`, l. 459 : le renvoi est incomplet.**
- Texte actuel : « (D-122 point 2 ; D-126 point 5 c) »
- « où l'avis est net » ne tient que par D-126 point 5 b (une tension qui n'est plus nette sort de la donnée gardée). La l. 410 cite d'ailleurs 5 b et 5 c.
- Proposé : « (D-122 point 2 ; D-126 points 5 b et 5 c) »

**4. `donnees.md`, l. 459 : « seul le joueur les voit » est à préciser (observation).**
- Ce que seul le joueur voit, c'est la phrase (D-122, « Ce qui en découle » : « la phrase reste visible du seul joueur »). Qu'une tension soit nette, le cercle le voit par le curseur (`produit.md`, règle 19).
- Les mots existaient avant l'alignement, et le nouveau texte est plus exact que l'ancien. Ce n'est pas un écart créé par l'auteur.
- Proposé, si on y touche : « … sans son sens, et seul le joueur lit cette phrase ».

## Limites

- **Pas de « avant » vérifié.** Je n'ai lu que l'état actuel des fichiers. Les « avant » viennent du rapport de l'auteur. Je n'ai pas d'outil pour lire l'historique : le décalage de deux lignes dans `produit.md` et le commit `f6683ce` ne sont pas contrôlés. Les trois passages sur la phrase de la semaine sont bien aux l. 72, 122 et 237.
- **Sources non relues en entier.** En 8 minutes, j'ai lu D-122, D-139, D-126 point 5 et les passages touchés avec leur voisinage. Je n'ai pas relu tout le journal ni `projet.md`. Une contradiction avec une décision que je n'ai pas ouverte reste possible.
- **Le code n'est pas lu.** La phrase de la l. 128, « d'ici là, l'application dit l'ancienne forme », repose sur le rapport (`reglages.js`, l. 260). Je ne l'ai pas contrôlée.
- **Le reste des « À aligner » n'est pas dans ce livrable.** D-122 nomme aussi `regles.md`, règle 18. D-139 nomme aussi `mots-jeu-entier.md` (parties 6.3, 12, 13) et `sortie/echeances.md`. Une recherche montre que « tant que quelqu'un » ou « D-139 » y figurent déjà (13 lignes et 1 ligne), mais pas dans `regles.md` ; je n'ai lu aucun de ces trois fichiers.
- **Vu en passant, hors périmètre.** `donnees.md`, l. 411, donne « cercle vide : proposé » comme source, alors que D-121 (décision du porteur) efface le cercle vide. Je n'ai pas lu D-121 en entier : à contrôler, pas à corriger sur ma seule parole.

Fichiers : `docs/decisions.md` (D-122 l. 3034, D-126 point 5 l. 3215, D-139 l. 3545), `docs/produit.md`, `docs/etape-6/donnees.md`, `docs/etape-6/sortie/juridique.md`, `docs/etape-6/mots-etape2.md`, `docs/etape-6/rapports/d122-d139-alignements.md`.
