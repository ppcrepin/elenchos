<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes, le registre d'entrée : D3 défait et dernières corrections, le rapport de l'auteur

## En bref
Les trois demandes sont faites, en deux commits locaux après `2ceb7efd`, sur la branche `textes-formes-a-l-entree` (worktree `.claude/worktrees/agent-ad2b82bed56b78c07`). Rien n'est poussé.
- Aucun verdict des 70 cas communs existants ne change.
- Deux cas nouveaux, 72 en tout : la sonde de D3 acceptée sous la condition C, et un second cas que C refuse.
- Migration : non. Rien ne change sous `src/base`, `src/regles` ni dans `portrait.ts`.

## Les commits
- `3e467f7b` : D3 défait, et les deux cas communs.
- `b3ad8ec9` : C1, C2 et C3, mot pour mot.

## 1. D3 défait, D4 gardé
Défait, de `8ccba4cb` (fichier `src/serveur/controles-textes.ts`) :
- la condition « un rang depuis sa ligne » du décalage ordinaire. La règle redevient « à un rang au plus de son rang d'entrée, ou comble la case » ;
- le texte du refus revient à celui d'avant : « déplacement déclaré qui n'est ni un décalage d'un rang depuis son rang d'entrée ni un échange déclaré » ;
- le commentaire. Il dit maintenant que seule compte la distance au rang d'entrée, comme le journal (D-166 point 1, précisé le 26 décembre) ;
- la phrase sur D3 dans l'en-tête de `outils/controle-textes.ts`.

Gardé intact :
- le second décalage après un retrait : un rang de plus que sa ligne, dans le sens du premier ;
- toute la partie D4 : la chaîne de décalages déclarés jusqu'à la case, et le refus de la sonde de la revue.

## 2. Les deux cas communs
Fichier : `jeu/tests/socle/c21-cas-communs.json`.

**`8-decalage-de-l-autre-cote` : accepté.** C'est la sonde de D3.
- T08 est entré au rang 5, puis a été décalé au rang 4 (sa ligne). Il passe au rang 6.
- T07 revient au rang 4, son rang d'entrée. T09 passe du rang 6 au rang 5.
- Les trois décalages sont déclarés, et C les accepte. Verdict : rien.
- J'ai déclaré aussi les deux voisins. Sans cela, T09 bougerait de deux rangs sans déclaration et serait rejugé. Le registre en mémoire aurait alors deux lignes au rang 6, que la clé `entrees` du fichier ne peut pas écrire (voir les limites).

**`8-decalage-de-l-autre-cote-refuse` : refusé par C.**
- Le même mouvement, avec « Tramways » sur T08 (adopté) et aux rangs 7, 9 et 32 (adoptés). Seul T08 est déclaré.
- Avec lui, la fenêtre [5..32] passe d'un écart de un (3 adoptés) à un écart de deux (4 adoptés pour 0 rejeté). C refuse : « décalage déclaré qui fait monter un écart de forme ».
- Verdict :
  - les notes « rejugée » de T07, T09 et T08 ;
  - T08 bloqué à la fenêtre 1 ;
  - la note « écart de deux » à la fenêtre 5.

Contre la règle de D3 (le code de `2ceb7efd`) :
- le cas accepté verrait la déclaration de T08 refusée, et T08 rejugé ;
- le cas refusé le serait pour une autre raison, avec le même verdict de C21.

Le test sans base vérifie aussi deux choses : la sonde exacte de la revue passe, avec sa ligne au rang 6 et son rang d'entrée 5 ; à deux rangs du rang d'entrée, le décalage est toujours refusé.

## 3. C1, C2, C3
- **C1** : `tests/socle/lancement-sans-base.test.ts`, lignes 175 et 178, remplacées par le texte donné.
- **C2** : `tests/socle/textes-sans-base.test.ts`, ligne 793, remplacée par le texte donné.
- **C3** : les deux lignes ajoutées après « à déclarer sauté). », dans l'en-tête de `outils/controle-textes.ts`. La suite de la ligne 26 passe à la ligne suivante.

## Les contrôles
- tsc : 0 sur `tsconfig.json` et sur `tsconfig.interface.json`.
- Tests sans base : 479 sur 479, et encore 479 sur 479 sous une horloge décalée au 18 février 2027 à 17h10 UTC.
- `npm run -s controle` : 0, sortie dans un fichier.
- Avec base, `textes-entrees` et `textes` : 40 sur 40, sur une base neuve à mon nom (un dossier temporaire).
  - Le port 54397 a été vérifié libre avant le lancement.
  - Après, la base est arrêtée et effacée, et aucun processus ne reste.
- Instantané de l'ancien chemin : identique (24 verdicts).
- Le lien `jeu/node_modules` est retiré ; `git status` est vide.

## À reporter dans FORMAT.md, partie 7 (fichier non ouvert)
- Retirer la phrase prévue « Un décalage est à un rang de sa ligne… ».
- Écrire à la place : un décalage se compte depuis le rang d'entrée seul. Il peut passer de l'autre côté de ce rang en une déclaration, sous la condition C.
- Le second décalage après un retrait reste d'un rang depuis sa ligne, dans le même sens, par une chaîne de décalages jusqu'à la case.
- Le reste de ce que j'avais proposé tient.

## Limites
- **Une limite de la clé `entrees` des cas communs.** Elle donne le registre après déclaration. Elle ne peut pas écrire un registre en mémoire où deux lignes ont le même rang. Exemple : un texte déclaré prend le rang d'un texte déplacé sans déclaration.
  - Dans l'outil, ce registre n'est jamais écrit tel quel : l'inscription réécrit toutes les lignes depuis le lot.
  - Mais un cas commun de ce genre serait illisible par un outil qui ne rejoue pas la déclaration. J'ai donc construit les deux cas pour l'éviter.
- **Le cas refusé ne refuse que T08.** Ses deux voisins ne sont pas déclarés : ils sont rejugés, et passent. Un refus partiel dans une chaîne toute déclarée créerait le doublon décrit au point précédent.
- **Une seule horloge décalée cette fois**, le 18 février 2027, sur les tests sans base. Les tests avec base n'ont tourné qu'à l'heure réelle.
- **Les risques d'exploitation de la troisième relecture ne sont pas du code** et restent à écrire dans la procédure de mise en ligne : la valeur de `PREMIER_JOUR` confirmée par le porteur avant le socle, et le journal lu après la mise en ligne.
