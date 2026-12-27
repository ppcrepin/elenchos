<!-- Revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la revue de code — complément après l'exécution des tests avec base

Ce complément s'ajoute à ma revue déjà rendue. Elle tient telle quelle, sauf les deux phrases corrigées ci-dessous.

## Ce que le fait nouveau change

- **Le test avec base est juste, et il passe.** Vous l'avez lancé sur `4599b405` : 1 471 tests, 1 470 réussis, 0 échec, 1 sauté (le même qu'avant). Ma relecture ligne à ligne (partie 3 de la revue) concluait qu'il était juste ; l'exécution va dans le même sens.
- **Deux phrases de ma revue sont à lire autrement :**
  - partie 3, « sans l'avoir lancé » : le test a maintenant tourné, lancé par vous ;
  - « Limites », première puce : « ni tests, ni base » reste vrai pour moi seul. Je n'ai toujours rien lancé moi-même.
- **Le verdict ne change pas.** Aucun bloquant pour la fusion ; les constats à corriger 1 à 5 restent entiers.

## Ce que cette exécution ne prouve pas

Les tests passent parce qu'ils ne jouent pas les cas des constats. Aucun des 1 471 tests ne couvre :

- un vote daté après le premier jour, inscrit sans erreur par l'outil puis refusé à l'import (constat 1) ;
- un texte servi corrigé dont la clé change, refusé à l'import pour « registre des entrées en retard » (constat 2) ;
- `--sautes` accepté par l'outil sur un registre lié, puis « sauté avant son jour » à l'import (constat 3) ;
- `importerAuDemarrage` lisant sur disque un fichier `"premierJour": null` ;
- l'import d'un lot de lancement de 31 puis 32 jours (le test avec base joue 60 et 63 jours).

La boucle du test sans base « Le serveur : aucun premier jour n'est comparé » reste faible : toutes les lignes concordent, donc elle passe quel que soit le jour.

## Limites

- Je n'ai pas vu la sortie des tests : je reprends vos chiffres.
- Le reste des limites de la revue tient. En particulier, je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, et `entrees.py` n'est pas vérifié.


---

<!-- Complément de la revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la revue de code — complément après l'exécution des tests avec base

Ce complément s'ajoute à ma revue déjà rendue. Elle tient telle quelle, sauf les deux phrases corrigées ci-dessous.

## Ce que le fait nouveau change

- **Le test avec base est juste, et il passe.** Vous l'avez lancé sur `4599b405` : 1 471 tests, 1 470 réussis, 0 échec, 1 sauté (le même qu'avant). Ma relecture ligne à ligne (partie 3 de la revue) concluait qu'il était juste ; l'exécution va dans le même sens.
- **Deux phrases de ma revue sont à lire autrement :**
  - partie 3, « sans l'avoir lancé » : le test a maintenant tourné, lancé par vous ;
  - « Limites », première puce : « ni tests, ni base » reste vrai pour moi seul. Je n'ai toujours rien lancé moi-même.
- **Le verdict ne change pas.** Aucun bloquant pour la fusion ; les constats à corriger 1 à 5 restent entiers.

## Ce que cette exécution ne prouve pas

Les tests passent parce qu'ils ne jouent pas les cas des constats. Aucun des 1 471 tests ne couvre :

- un vote daté après le premier jour, inscrit sans erreur par l'outil puis refusé à l'import (constat 1) ;
- un texte servi corrigé dont la clé change, refusé à l'import pour « registre des entrées en retard » (constat 2) ;
- `--sautes` accepté par l'outil sur un registre lié, puis « sauté avant son jour » à l'import (constat 3) ;
- `importerAuDemarrage` lisant sur disque un fichier `"premierJour": null` ;
- l'import d'un lot de lancement de 31 puis 32 jours (le test avec base joue 60 et 63 jours).

La boucle du test sans base « Le serveur : aucun premier jour n'est comparé » reste faible : toutes les lignes concordent, donc elle passe quel que soit le jour.

## Limites

- Je n'ai pas vu la sortie des tests : je reprends vos chiffres.
- Le reste des limites de la revue tient. En particulier, je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, et `entrees.py` n'est pas vérifié.
