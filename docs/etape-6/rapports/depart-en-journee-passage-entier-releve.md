<!-- Back-end, le relevé du passage entier, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le passage entier : les quatre lignes et le relevé écrit

Aucun passage n'est lancé, et aucun chiffre du passage n'a été lu. Les contrôles ci-dessous ne comparent que des lignes à d'autres lignes. Le commit `f12a0ffc` est sur ma branche de copie, `worktree-agent-a3a475c18f7932cfa`, et rien n'est poussé. `main` et la branche de travail n'ont pas été touchées. Migration : non. La base de test n'a été ni démarrée ni arrêtée.

## 1. Les cinq lignes de la garde G0 bis, avant tout chiffre
1. **Le compte des couples de la perte : oui, le moteur le rend.**
   - Le relevé note, à chaque couple, deux choses : si le calcul unique sert la carte, d'après les auteurs de ses cartes ; et si la construction la sert, d'après les auteurs des cartes de ses manches ouvertes.
   - Il compte « c couples sur d » par cas et par version. Le compte ne porte que sur les couples où le calcul unique sert la carte.
   - Les couples sont ceux du passage de la construction jouée. Leur nombre ne se compare donc pas d'une construction à l'autre.
2. **Une manche sert trois cartes au plus : oui.**
   - Au-delà de trois, `servirLaJournee` lève une erreur (`src/regles/cartes.ts`, ligne 423 ; la limite est dans `constantes.ts`, ligne 45).
   - Quand quatre réponses vont dans une même manche, le tirage en choisit trois. Je n'attends donc R24 que dans les 44 familles.
3. **Les trois constructions se jouent dans le même appel que le calcul unique : oui.**
   - Dans `jouerLaFamille`, chaque issue du tirage joue la construction et le calcul unique dans la même fonction, avec le même tirage.
   - C, D-187 sans délai et le code d'avant ne diffèrent que par le nom de construction donné à cette fonction.
4. **Ce que j'attends de R17 sous D-187 sans délai : tout, exactement**, dans chaque version : x = z = y, et c = d. C'est déduit du code :
   - sous D-187 sans délai, le serveur se croit à 18h00:21 dès la première demande. À 18h00:01, il écrit donc toutes les places, avec les seules réponses déjà enregistrées ;
   - dans R17, aucun cercle n'a de carte à ce moment-là. Un proche partagé sans réponse servie n'est alors proposé nulle part (règle 3, `repartirVisages`), et sa place du jour devient « nulle part » ;
   - quand sa réponse en vol arrive, elle n'est servie nulle part. La réponse tardive (R21) suit le même sort.
   - Un petit monde fait à la main le vérifie dans les tests. C'est un contrôle de la prévision, pas une condition.
5. **Les relevés que le moteur ne sait pas donner sans changer :**
   - **R23, pour les cartes.** Le moteur écrit les cartes d'une manche à son ouverture et ne les change plus, comme les routes. Les départs (une carte vidée, règle 4) ne sont pas joués. Une carte ne peut donc ni quitter une manche ouverte ni y entrer. R23 mesure les visages, et vérifie seulement que le nombre de cartes ne bouge pas.
   - **Une méthode de lecture, à faire juger.** Le moteur ne rend pas quatre choses : les auteurs des cartes servies, le plan d'une manche jamais ouverte, le plan de 18h00:01, et les visages demande après demande.
     - Le script de lecture les obtient en enveloppant quatre méthodes de `Journee` (`lire`, `ouvrir`, `composerSansEcrire`, `vueSansEcrire`), dans son seul processus. Chacune appelle l'originale et rend exactement ce qu'elle rend.
     - Aucun fichier du moteur ne change, et la garde G1 le vérifie.
     - Si le Vérificateur juge que c'est changer le moteur, la règle C11 s'applique : R13, R16 à R22, R24, R23 et les plans de G3 ne sont pas rendus. Le compte des couples manquerait alors aussi, et le passage attendrait le Vérificateur.

**Le changement de définition (C1, C2) ne change pas le coût.**
- C1 compare au calcul unique, qui est déjà joué dans le même appel.
- C2 ne demande le plan que lorsqu'une manche à cartes reste fermée, ce qui est rare.
- Tous les relevés ensemble coûtent au plus 9 %. Sur la famille 2 sous le code d'avant, le passage prend 150 s, contre 138 s à l'étalonnage.

## 2. Ce qui est écrit
Tous les fichiers sont dans `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/`.
- **`critere.ts`** : le rappel facultatif dans `jouerLaFamille`, appelé à chaque couple. Ce que rend la fonction ne change pas.
- **`passage-releves.ts`** : le relevé.
  - La perte de R16 à R22 et R24, par cas, par version et toutes versions réunies, avec à part les paires dont le visage est montré.
  - R5 et R6 avec leurs couples, R8, les répartitions R9 à R13, R14, R15, R23, et les données de G3.
  - R5 et R6 sont comparés au bilan à chaque famille ; un écart arrête tout.
- **`passage-lanceur.ts`** :
  - le découpage : les six familles lourdes seules (2, 6, 54, 78, 118, 122), puis 26 morceaux d'au plus 476 s sous C mesuré ;
  - la vérification qui refuse un passage incomplet, et G1 (les quinze champs, famille par famille, arrêt au premier écart) ;
  - la somme, qui affiche d'abord ce qui doit se dire avant tout autre chiffre (R20, R23, R24), puis G2, les chiffres R1 à R7 et les relevés ;
  - G3 : les dénominateurs comparés paire par paire, et les plans de 18h00:01 comparés monde par monde ;
  - R8 reprend les 22 lignes du tableau corrigé, et les 44 familles sont données à part.
- **`passage-entier.ts`** : la ligne de commande.
- **`passage-cout-de-c.json`** : les temps de C mesurés famille par famille, qui servent au découpage.
- **`passage-sans-base.test.ts`** : cinq tests sur de petits mondes faits à la main, sans aucun chiffre de C.

## 3. Les contrôles
- **Contrôles d'usage du dépôt :**
  - `npx tsc -p tsconfig.json` et `npx tsc -p tsconfig.interface.json` : 0 erreur ;
  - `npm run -s controle` : OK ;
  - tests sans base (`tests/socle/*-sans-base.test.ts`) : 356 tests, 355 réussis, 0 échec, 1 « à faire », celui d'avant (le jour d'une entrée) ;
  - `tests/regles` : 162 tests, 161 réussis, 0 échec, 1 « à faire ».
- **La somme gardée de D-187 sans délai, sur les mondes sans réponse en vol ni tardive** : rejouée en 84 s, elle redonne les quinze champs. Le chiffre 1 et les deux comptes sont à zéro, comme l'exige G2.
- **La famille 72 sous les trois constructions :**
  - sous C, elle redonne sa ligne gardée, champ par champ ;
  - sous D-187 sans délai, elle redonne la ligne de l'essai du 28 décembre ;
  - sous le code d'avant, elle donne 15 366 journées, comme à l'étalonnage.
- **En plus :** les familles 59 et 66 sous C redonnent aussi leur ligne gardée, et la famille 2 sous le code d'avant redonne ses 906 768 journées.
- **Mémoire :** 451 Mo pour la famille 66 (0,96 million de journées). Une famille lourde sous C, avec 7,1 millions de journées, devrait demander environ 3,3 Go ; c'est une estimation.

## 4. Le lancement
Toutes les commandes se lancent depuis `.claude/worktrees/agent-a3a475c18f7932cfa/jeu`. On note S = le scratchpad de la session.

**La commande d'un morceau i, de 1 à 32, avec NN le numéro sur deux chiffres (01 à 32) :**
- `node tests/socle/passage-entier.ts C tous i/32 S/backend-passage-c-NN.jsonl`
- `node tests/socle/passage-entier.ts sans-delai tous i/32 S/backend-passage-sansdelai-NN.jsonl`
- `node tests/socle/passage-entier.ts avant tous i/32 S/backend-passage-avant-NN.jsonl`

`node tests/socle/passage-entier.ts --morceaux` liste les familles de chaque morceau.

**Les durées attendues, quand quatre morceaux tournent à la fois :**

| Morceaux | C | D-187 sans délai | Code d'avant |
|---|---|---|---|
| 1 à 6 (familles lourdes) | 20 à 21 min chacun | presque autant | environ 2,5 min |
| 7 à 32 | 8,6 min au plus | un peu moins ou autant | moins |

- **Les morceaux 1 à 6, sous C et sous D-187 sans délai, dépassent 10 minutes.** Ils sont à autoriser.
- **Pas plus de deux morceaux lourds à la fois**, pour la mémoire.

**Quatre files par construction, chacune lancée en tâche de fond.** Pour C :
- `for i in 1 2 3 7 8 9; do node tests/socle/passage-entier.ts C tous $i/32 S/backend-passage-c-$(printf %02d $i).jsonl; done`
- `for i in 4 5 6 10 11 12; do …même ligne…; done`
- `for i in $(seq 13 22); do …; done`
- `for i in $(seq 23 32); do …; done`

Pour les deux autres constructions, les files sont les mêmes, avec `sans-delai` et `backend-passage-sansdelai-`, puis `avant` et `backend-passage-avant-`. Le passage de C prend environ 1 h 30, celui de D-187 sans délai à peu près autant, et celui du code d'avant environ 30 minutes.

**Les sommes, dans l'ordre de lecture :**
- G1, puis la somme de C :
  `node tests/socle/passage-entier.ts --somme C tous 32 S/backend-passage-c-*.jsonl --gardee S/backend-critere-c-tous-*.jsonl > S/backend-passage-c-somme.txt`
  Si G1 n'est pas tenue, la commande refuse et ne somme rien.
- `--somme sans-delai tous 32 S/backend-passage-sansdelai-*.jsonl > S/backend-passage-sansdelai-somme.txt`
- `--somme avant tous 32 S/backend-passage-avant-*.jsonl > S/backend-passage-avant-somme.txt`
- `--g3 S/backend-passage-c-*.jsonl -- S/backend-passage-sansdelai-*.jsonl -- S/backend-passage-avant-*.jsonl > S/backend-passage-g3.txt`
- La seconde phrase de G2 est déjà jouée (`S/backend-ctl-sansvol-sansdelai.jsonl`). Pour lui donner le nom du passage, cette commande la rejoue en 84 s : `sans-delai sans-vol 1/1 S/backend-passage-sansdelai-sansvol.jsonl`.

## 5. Limites
- La lecture par enveloppe des quatre méthodes est à faire juger par le Vérificateur (ligne 5 ci-dessus).
- La mémoire d'une famille lourde est estimée, pas mesurée : aucune ne tient en moins de 10 minutes sous C.
- Le classement R13 n'a pas été essayé sur les familles figées, pour ne lire aucun chiffre avant le passage. Une classe imprévue y sortirait sous le nom « autre ».
- Les fichiers `S/backend-ctl-*` contiennent des relevés. Ils ne sont pas à lire séparément, puisque la liste interdit de lire un chiffre morceau par morceau.
