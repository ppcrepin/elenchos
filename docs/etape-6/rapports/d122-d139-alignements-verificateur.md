<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-122 et D-139, les passages alignés : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures.** Les passages disent ce que disent D-122, D-139 et D-121, sans promettre plus. Deux précisions restent à faire sur l'« allumage » : une à la l. 411 de `donnees.md`, une à la partie 16 de `mots-etape2.md`.

**Note de clarté : 8/10.** Les textes pour le joueur se lisent d'un trait. Les notes internes (l. 128 de `juridique.md`, l. 410 et 459 de `donnees.md`) sont denses mais exactes.

## Réponses aux trois questions

- **Chaque passage est-il exact, sans sur-promesse ?** Oui.
  - `juridique.md`, l. 172 : c'est le texte de D-139 point 1, mot pour mot, aux apostrophes près. Le crochet porte maintenant les deux conditions de D-139 point 4.
  - `juridique.md`, l. 196 : le seul ajout est celui de D-139 point 2.
  - `juridique.md`, l. 128 : l'exception est fidèle à D-139 point 4.
  - `mots-etape2.md`, l. 320 : c'est le texte de D-139 point 3, mot pour mot. Les l. 34, 337 et 399 ne se contredisent plus.
  - `donnees.md`, l. 459 : « des thèmes », « seul le joueur lit cette phrase » et le renvoi à D-126 points 5 b et 5 c sont justes. La l. 410 dit la même chose.
- **`produit.md`, l. 122, est-elle fidèle à D-122 ?** Oui.
  - D-122 nomme ce passage dans son « À aligner » et dit qu'il modifie la règle 18.
  - L'ajout « si quelque chose t'est révélé ce dimanche-là » reprend le point 1, sans plus.
  - Il s'accorde avec la l. 237 du même fichier et avec `regles.md`, l. 346 (« Un dimanche sans révélation ne garde rien »).
  - Le point 2 de D-122 (une tension par dimanche) n'a pas à figurer à cette ligne : D-122 dit que l'écran ne change pas.
- **`donnees.md`, l. 411, est-elle juste ?** Oui sur le fond, avec une précision (correction 1).
  - D-121 point 2 est bien une décision du porteur : « Effacer le cercle vide », avec toute son histoire.
  - D-121, « Ce qui en découle » : l'effacement « reste coupé jusqu'à la mise en ligne de « Quitter un cercle ». Il s'allume avec elle, pas avant. »
  - Le mot « allumé » peut se lire comme « déjà en marche ». Or seul le chemin de « Tout effacer » efface déjà le cercle qu'il laisse vide (D-117 point 8, 1re puce) ; les deux chemins nouveaux sont encore coupés.

## Corrections

**1. `docs/etape-6/donnees.md`, l. 411, colonne source.**
- Actuel : « cercle vide : D-121 point 2, décidé, allumé avec « Quitter » »
- Proposé : « cercle vide : D-121 point 2, décidé ; déjà vrai après « Tout effacer » (D-117 point 8), et pour « Quitter » et le ménage quotidien à la mise en ligne de « Quitter », pas avant »
- Pourquoi : la colonne de durée dit au présent « un cercle sans membre est effacé avec son histoire ». Tant que « Quitter » n'est pas en ligne, ce n'est vrai que pour un des trois chemins.

**2. `docs/etape-6/mots-etape2.md`, l. 320, le renvoi en fin de ligne.**
- Actuel : « (D-139 point 3) »
- Proposé : « (D-139 point 3 ; posé dans l'application avec « Quitter », D-139 point 4) »
- Pourquoi : `juridique.md`, l. 128, dit que l'application porte encore l'ancienne forme. La partie 16 ne le dit pas. Un constructeur qui la lit seule pourrait poser la phrase avant « Quitter », ce que D-139 point 4 exclut.

Rien d'autre à changer.

## Ce qui est correct, à ne pas retoucher

- `produit.md`, l. 122.
- `juridique.md`, l. 128, 172 et 196.
- `donnees.md`, l. 459, y compris le choix de « tensions » plutôt que « curseur ».
- `mots-etape2.md`, l. 34, 337 et 399.

## Décisions antérieures touchées

Aucune. Les passages appliquent D-122 et D-139 ; aucun ne modifie une décision sans le dire. Aucune ligne rouge n'est touchée, et rien d'écarté n'est réintroduit.

## Limites

- **Sources lues en partie.** En six minutes, j'ai lu D-121, D-122, D-139, D-117 points 1 g et 8, et les passages avec leur voisinage. Je n'ai relu en entier ni `decisions.md`, ni `projet.md`, ni `vision.md`, et je n'ai pas ouvert D-126 point 5 : je le connais par la l. 410 de `donnees.md` et par le rapport de Cohérence.
- **Les « avant » ne sont pas contrôlés.** Je n'ai pas d'outil pour lire l'historique. Le décalage de deux lignes dans `produit.md` et le commit `f6683ce` reposent sur le rapport de l'auteur.
- **Le code n'est pas lu.** « D'ici là, l'application dit l'ancienne forme » (`juridique.md`, l. 128) et l'état de l'interrupteur `EFFACER_LES_CERCLES_VIDES` reposent sur les décisions et le rapport.
- **`regles.md`, règle 18.** Je n'ai vu que les l. 346 et 410, qui portent D-122. La lettre de la règle (l. 337) n'est pas relue.
- **Hors périmètre, vu en passant.** `juridique.md`, l. 186, dit qu'après 12 mois le compte est effacé « comme avec « Tout effacer » ». D-139 point 5 laisse ouvert le cercle que cet effacement laisserait vide. Ce n'est pas bloquant : cet effacement n'est pas construit.
- **Reste des « À aligner » de D-139**, hors de ce livrable et non lu : `mots-jeu-entier.md` (parties 6.3, 12, 13) et `sortie/echeances.md`.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.

Fichiers :
- `docs/decisions.md` (D-117 point 8 l. 1984, D-121 l. 3008, D-122 l. 3034, D-139 l. 3545)
- `docs/produit.md`
- `docs/etape-6/donnees.md`
- `docs/etape-6/sortie/juridique.md`
- `docs/etape-6/mots-etape2.md`
- `docs/etape-6/regles.md`
- `docs/etape-6/rapports/d122-d139-alignements.md`
- `docs/etape-6/rapports/d122-d139-alignements-coherence.md`
