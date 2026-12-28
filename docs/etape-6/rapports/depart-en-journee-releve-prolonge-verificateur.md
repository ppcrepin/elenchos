<!-- Vérificateur, le relevé prolongé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le relevé prolongé : le Vérificateur

**Verdict : la relance continue.** Rien dans l'état actuel du fichier ne justifie de l'arrêter. Une réserve de méthode : je n'ai pas pu lire le commit lui-même (voir Limites), donc deux points de la demande ne sont confirmés que par lecture du fichier tel qu'il est, pas par la différence.

## Ce que j'ai vérifié sur le fichier actuel

- **C, moteur, bilan.** Le fichier n'importe que `critere.ts`, `journee-du-serveur.ts`, `moteur-d-horaires.ts` et `deviner.ts`, sans rien y écrire de nouveau. Les deux ajouts sont après le calcul de `bilan(jj)` (ligne 439) : l'étiquette ligne 495, la boucle des dénominateurs lignes 511 à 522. Ils ne lisent que des structures déjà construites (`pertes`, `sorte`, `classes`). Le bilan rendu est `b` tel quel.
- **Relevés déjà rendus.** L'étiquette de (b) ajoute une classe à `rep1` seulement ; `Repartition` compte par classe, donc aucune classe existante ne bouge. `perte`, `r14`, `r15`, `r23`, `plans01` ne sont pas touchés. La somme (`sommeDuPassage`) écarte G3 (`sansG3`) et additionne les répartitions clé par clé : elle reçoit des clés en plus, rien d'autre.
- **Le compte de 39.** 4 cas × 3 versions × 4 populations = 48 ; « perte, visage montré » n'existe que pour R16, donc 3 cas × 3 versions = 9 en moins ; 39. Détail : 9 (R16 à R18, perte) + 3 (R19, perte) + 12 (R21) + 12 (R22) + 3 (visage montré). Les 39 noms sont distincts. Chaque famille écrit les 39, même vides (`''`). 150 × 39 = 5 850 : juste. Les empreintes restent 3 par famille, soit 450.
- **`g3` de `passage-lanceur.ts`.** Elle parcourt `Object.keys(x.releves.g3.denominateurs)` de la ligne de C (ligne 277) : toutes les clés sont lues sans changement. La ligne 1 annoncera 5 850 si tout est égal.
- **L'étiquette de (b).** `premières places : <classe> | <par le moment ou pas> | <dans ou hors de la référence> | sorte <sorte>`. Bien formée ; `sorte` est celle du monde `m` de la paire (ligne 490), dans la bonne boucle. Elle ne recouvre aucune clé existante.

## Défauts trouvés

1. **Les 9 noms d'avant : non confirmés par moi.** Le code donne `R16 | corrigée 2`, etc. (cas < 3, population « perte », sans suffixe). C'est cohérent avec ce que Back-end écrit, mais je n'ai pas vu l'ancien code. Sans effet sur la relance : G3 compare les trois constructions de ce passage entre elles. Cela ne compte que si quelqu'un rapproche les 9 anciennes clés du premier passage.
2. **Commentaire périmé (mineur).** Le commentaire du type `g3` (lignes 292 à 294) dit encore « les dénominateurs de R16, R17 et R18 (pertes) ». À corriger après la relance, pas pendant.
3. **Le test de G3 ne couvre pas les nouvelles clés (mineur).** `passage-sans-base.test.ts` (ligne 112) utilise une clé factice `R16|toutes`. Rien ne vérifie par test qu'une famille rend 39 clés ; seul le « 5 850 » de la première ligne de G3 le dira. À lire comme contrôle obligatoire : un autre nombre, la mesure n'est pas lue.

## Limites

- **Je n'ai pas lu le commit.** Je n'ai pas d'outil pour lancer `git show`, et aucune autre copie de l'ancien fichier n'existe dans le dépôt (ni dans `jeu/tests/socle/` de la copie principale, ni dans un autre worktree). « Seulement des clés ajoutées » et « les 9 clés gardent leur nom » reposent donc sur la lecture du fichier actuel et sur le rapport de Back-end, pas sur la différence. Si l'orchestrateur veut la certitude : vérifier que `git show HEAD --stat` ne touche que ce fichier et que le diff ne contient que les lignes 495 et 511 à 522. G1 repassée sur les 32 nouveaux fichiers de C confirmera de toute façon que le bilan n'a pas bougé.
- Rien exécuté ni compilé. Je n'ai pas vérifié les types à la compilation.
- Je n'ai pas mesuré la taille des lignes : les dénominateurs de R19 sont écrits paire par paire, les lignes seront plus longues. Hypothèse : sans conséquence.
- Pas relus pour tenir le temps : `docs/decisions.md`, `docs/projet.md`, `docs/vision.md`. Décisions touchées : aucune à ma lecture.
- Aucun fichier écrit ; aucun fichier de sortie du passage lu ; rien d'interdit ouvert.

Fichiers lus :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-lanceur.ts (extraits)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-sans-base.test.ts (lignes 95 à 122)
- docs/etape-6/rapports/depart-en-journee-deux-lignes-qui-restent-backend.md
