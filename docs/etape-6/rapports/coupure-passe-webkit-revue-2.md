<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Seconde revue : la passe WebKit

## Verdict

**À reprendre, sur un point précis.** Oui, un faux « réussi » est possible. Je l'ai obtenu 7 fois sur 15 sur un gros faux fichier, et jamais sur un fichier de la taille des vrais (0 sur 200).

Le reste tient : les six corrections sont faites, le journal ne fuit pas, le workflow est sûr, et rien ne change pour le jeu.

Commit relu : `4e273e0`, dans une copie détachée (`/tmp/revue-pw2`), retirée à la fin. Rien n'est modifié, commité ni poussé.

## Ce qui est vérifié et juste

- **Essai à blanc dans Chromium** : 13 et 6 tests, 19 en tout, réussi, code 0, en 6 secondes.
- **`npm run -s build`** : 199 tests, 0 en échec, code 0.
- **Les vrais fichiers, cinq fois chacun** : toujours 13 et 6, flux complet.
- **Cas bien comptés en échec** sur mes faux tests :
  - un sous-test en échec sous un parent, attendu ou non ;
  - un test sauté, sauté en cours de route, ou « à faire », même s'il passe ;
  - un `before`, un `beforeEach` ou un `afterEach` en échec ;
  - un `after` en échec, dans un groupe ou au niveau du fichier, tant que son événement arrive ;
  - un fichier qui ne se charge pas (syntaxe, erreur au chargement, import introuvable), un fichier vide, un groupe vide ;
  - un test au délai dépassé, un fichier bloqué (3,5 secondes pour un délai de 3), une promesse jamais tenue ;
  - un processus tué, un `process.exit(0)` dans un test, une erreur hors test pendant les tests ;
  - un `test.only` : les autres tests tournent quand même.
- **Le filet** : « abandonné par la passe au bout de 2 secondes », sans processus restant.
- **Un `test:summary` absent** donne bien un échec : `succes` vaut faux par défaut.
- **Le journal** : aucune des chaînes plantées dans les messages d'erreur, les raisons de saut et les noms d'erreur ne sort. La passe n'écrit rien sur sa sortie d'erreur. Une pile forgée ne fait sortir qu'un numéro de ligne.
- **Le workflow** : le commit n'y change que cinq lignes de commentaire. Restent `workflow_dispatch` seul, `contents: read`, aucun secret, aucune entrée dans un script, `persist-credentials: false`.
- **Règle 0** : trois fichiers touchés, ceux annoncés. Dans `harnais.ts`, seul un commentaire change. `passe-webkit.ts` n'est pris par aucun motif `*.test.ts`.

## Constats

### 1. Avec `forceExit`, la fin du flux d'événements peut se perdre, et la passe dit « réussi »
- **Gravité** : haute sur le principe, faible en probabilité pour les deux fichiers actuels.
- **Lieu** : `jeu/tests/navigateur/passe-webkit.ts`, fonction `rejouer`, l'appel de `run()` et la condition de la ligne 143.
- **Ce que j'ai vu** :
  - 3000 faux tests qui passent sont annoncés « réussi : 2963 tests ». Sur 10 lancements, 5 perdent entre 9 et 35 tests. Sans `forceExit`, aucun n'en perd.
  - Le `test:summary` d'ensemble dit quand même `success=true`, avec le nombre tronqué. Il ne protège donc pas.
  - Un test en échec dont l'événement se perd reste un échec : le processus du fichier sort en erreur, et la passe écrit « le fichier entier, erreur ». Vu 3 fois sur 10.
  - Un `after` en échec ne fait pas sortir le processus en erreur : son code de sortie est 0. Si son événement se perd, plus rien ne le signale. Sur 3000 tests suivis d'un groupe dont l'`after` casse, la passe d'origine écrit « réussi » 7 fois sur 15.
- **Portée réelle** :
  - Sur de petits fichiers, je n'ai vu aucune perte : 0 sur 200 pour 13 tests, 0 sur 200 pour un `after` en échec en fin de fichier.
  - `coupure.test.ts` se termine justement par un groupe avec un `after` qui ferme le navigateur. C'est le dernier événement du fichier, le plus exposé.
  - Tout est mesuré sur Linux. Sur macOS, je ne sais pas.
- **Correction** : exiger le résumé propre au fichier, c'est-à-dire un `test:summary` dont `data.file` vaut le chemin. Il est présent dans tous les flux complets et absent de tous les flux coupés que j'ai vus.
  - Essayée dans ma copie : plus aucun faux « réussi » sur 30 lancements. Les flux coupés donnent « échoué : …, mais l'outil de test s'est arrêté en erreur ».
  - Elle est stricte : sur un gros fichier, elle peut dire « échoué » alors que tout a passé (vu une fois sur 15). C'est le bon sens de l'erreur.
- **En complément** : fixer le nombre attendu par fichier, 13 pour les pages, 5 dans WebKit et 6 dans Chromium pour la coupure. L'en-tête du workflow les annonce déjà.

### 2. Un groupe sauté n'est pas compté
- **Gravité** : moyenne.
- **Lieu** : `passe-webkit.ts`, ligne 117, `if (groupe) continue;`.
- **Ce que j'ai vu** : `describe.skip(…)` ou `describe(…, { skip: true }, …)` avec deux tests dedans, plus un test ailleurs, donne « réussi : 1 test ». L'en-tête de la passe promet qu'un test sauté compte comme un échec.
- **Portée réelle** : aucun `skip` dans les deux fichiers aujourd'hui.
- **Correction** : ne passer le groupe que s'il n'est ni sauté ni « à faire ». Essayée : « suite sautee (c03.test.ts:2, sauté) », échoué. Le nombre attendu du constat 1 le couvre aussi.

### 3. Le type « avant ou après les tests » ne sort jamais
- **Gravité** : faible.
- **Lieu** : `passe-webkit.ts`, `typeDEchec`, `case 'hookFailure'`.
- **Ce que j'ai vu** : l'outil de test donne `hookFailed`, pas `hookFailure`. Mes six cas de préparation ou de rangement en échec sortent tous en « erreur ». Ils sont bien comptés en échec ; seul le mot est faux.
- **Correction** : `case 'hookFailed'`. C'est le cas que l'auteur disait ne pas avoir essayé.

### 4. Un `process.exit(0)` pendant un test en cours donne « réussi »
- **Gravité** : faible.
- **Lieu** : `rejouer`, même condition.
- **Ce que j'ai vu** : un test fini, un second en cours, puis `process.exit(0)` : « réussi : 1 test ».
- **Portée réelle** : il faut qu'un fichier de tests appelle lui-même `process.exit(0)`. Aucun ne le fait.
- **Correction** : celle du constat 1 le règle. Essayée : échoué.

### 5. Une erreur lancée après le dernier test n'est pas vue
- **Gravité** : information.
- **Lieu** : conséquence de `forceExit`.
- **Ce que j'ai vu** : une erreur levée 100 ms après la fin du dernier test : « réussi : 2 tests ». Le processus est déjà arrêté. La même erreur pendant un autre test donne bien un échec.
- **Correction** : aucune. À dire dans l'en-tête de la passe.

### 6. La ligne de co-auteur du commit
- **Gravité** : information.
- **Lieu** : message du commit `4e273e0`.
- **Constat** : elle porte un nom de modèle, différent de celui que la session impose pour ses commits. À vérifier par l'orchestrateur ; le contenu des trois fichiers n'en porte aucun.

## Limites

- Rien n'a tourné dans WebKit ni sur macOS. La perte d'événements est mesurée sur Linux, avec Node 22.23.5 ; le workflow fixe Node 22.24.0.
- Le faux « réussi » n'est obtenu que sur un fichier de 3000 tests. Je ne sais pas le produire à la taille des vrais fichiers, et je ne peux pas l'exclure sur une autre machine.
- Le témoin proposé (le résumé du fichier) tient sur 50 flux observés environ. Je n'ai pas lu le code de l'outil de test pour prouver qu'il est toujours le dernier événement du fichier.
- Je n'ai pas relu `coupure.test.ts` ni `pages.test.ts` pour eux-mêmes, ni refait les contrôles `tsc`, `controle` et `shellcheck` : le commit ne touche aucun script du workflow.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier pour cette revue, limitée à un outil de test.
- Un processus ancien, qui n'est pas le mien, tourne encore : le 14751, `node --test-force-exit --test-timeout=4000 … tests/navigateur/coupure.test.ts`. Je n'y ai pas touché.
- Décisions antérieures touchées : aucune.

Toutes les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-passe-webkit-2/` :
- `passe-chromium.txt` : l'essai à blanc ;
- `build.txt` ;
- `faux-tous.txt` : la passe sur chacun des 37 faux tests ;
- `faux-filet.txt` ;
- `sonde-types.txt` : les types d'échec bruts ;
- `sonde-pertes.txt` et `sonde-pertes-2.txt` : les pertes d'événements et les codes de sortie ;
- `sonde-fin-de-flux.txt` : le témoin de flux complet, et les vrais fichiers cinq fois ;
- `essai-correction.txt` : la passe d'origine contre la passe corrigée ;
- `fuites.txt` ;
- `diff-workflow.txt` ;
- `faux-tests/` : les faux tests, les deux sondes, et la copie corrigée `passe-corrigee.ts`.
