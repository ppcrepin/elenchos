<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Passe WebKit : le témoin de fin de fichier

Le faux « réussi » ne sort plus. Sur 30 tours, le cas de la revue (`p07g`, 3000 tests puis un rangement en échec) a donné 30 fois « échoué ». La passe fait toujours 19 tests sur 19 dans Chromium. Rien n'est poussé.

**Branche** `worktree-agent-a13b23409fe9f6931`, tête `34454b7a51dc36d71f5881e3483d7967159cb004`. Un commit a été ajouté au-dessus de `4e273e0`, avec l'identité et les deux lignes de fin demandées. Il touche deux fichiers :
- `jeu/tests/navigateur/passe-webkit.ts`
- `.github/workflows/app-passe-webkit.yml` (l'en-tête seulement)

`coupure.test.ts` n'a pas été touché, et la branche de la coupure n'a pas été refusionnée.

## Les corrections
- **1, le témoin de fin.** Un « réussi » exige maintenant trois choses :
  - le résumé propre au fichier (`test:summary` dont `data.file` vaut le chemin) ;
  - le compte rendu global en succès ;
  - le nombre de tests attendu.
  - Les nombres attendus sont dans la liste `FICHIERS`, en tête de la passe :
    ```ts
    { fichier: 'pages.test.ts', attendus: { webkit: 13, chromium: 13 } },
    { fichier: 'coupure.test.ts', attendus: { webkit: 5, chromium: 6 } },
    ```
    C'est la ligne de `coupure.test.ts` à mettre à jour à la fusion.
  - Nouveaux messages : « 6 tests au lieu de 5 » et « …, mais le compte rendu de l'outil de test s'est arrêté avant la fin ». Le premier a été essayé sur les vrais fichiers avec un nombre volontairement faux : « échoué », comme attendu.
  - J'ai lu le code de l'outil de test de Node 22, que Node garde en lui. À la fin d'un fichier, il écrit le résumé puis ferme le compte rendu, puis le processus s'arrête. Ce résumé est donc bien le dernier événement du fichier, ce que la revue ne pouvait pas prouver. Un flux tronqué perd sa fin d'abord, donc d'abord ce résumé.
- **2.** Un groupe sauté ou « à faire » compte comme un échec. Il compte aussi pour un dans le nombre de tests, d'où « 1 en échec sur 2 tests » pour le premier faux fichier de la revue (`c03`).
- **3.** `case 'hookFailed'` : « avant ou après les tests » sort enfin.
- **5.** L'en-tête dit qu'une erreur lancée après le dernier test d'un fichier n'est pas vue : `forceExit` arrête le processus avant. La même erreur pendant un test est bien vue.
- **En plus, non demandé.** Un test bloqué qui garde en vie un serveur ou une minuterie survit au signal d'arrêt de l'outil de test.
  - La raison : Playwright intercepte ce signal pour fermer ses navigateurs, sans arrêter le processus. Je l'ai lu dans son code.
  - Sans correction, la passe ne se terminait jamais : elle a été tuée au bout de 20 secondes, alors qu'elle avait tout écrit.
  - Désormais, après chaque fichier, la passe arrête les processus qu'il a laissés (`arreterLesRestes`, avec `ps`, qui marche sur macOS comme sur Linux).
  - C'est le cas de `coupure.test.ts`, qui lance un vrai serveur dans son processus.
  - Mon commit précédent `4e273e0` affirmait le contraire : je le dis dans le nouveau message, sans réécrire l'historique.
- **L'en-tête du workflow** renvoie à la liste `FICHIERS` au lieu de répéter les nombres.

## Le rejeu des faux tests
J'ai rejoué 42 faux fichiers, 30 tours chacun, avec un délai de 3 secondes. Ce sont les 40 de la revue (dont les deux gros de 3000 tests) et deux à moi : un test bloqué navigateur ouvert, avec ou sans minuterie. Je l'ai fait deux fois, avant et après le dernier changement ; voici le rejeu final :
- `p07g` : 30 « échoué » sur 30. Dans 9 tours, la fin du compte rendu s'était perdue ; la passe l'a dit.
- `c26b`, 3000 tests qui passent : 21 « réussi » et 9 « échoué » parce que le compte rendu était coupé. C'est voulu : plutôt un échec de trop qu'un faux succès.
- Les autres fichiers donnent le même verdict à chaque tour.
- Les deux seuls autres « réussi » sont attendus : `p13`, et `c17c`, l'erreur après le dernier test que la passe ne peut pas voir.
- Aucun processus restant, aucun dépassement de délai, aucune sortie d'erreur, aucun message d'erreur dans les lignes.

## Les vérifications
- Essai à blanc dans Chromium, 3 fois : 13 et 6 tests, « réussi : passe chromium, 19 tests », code 0.
- Ici, sans WebKit : « échoué : WebKit ne s'ouvre pas ; aucun test lancé ».
- Les deux `tsc` : code 0.
- `controle` : OK, avant et après le commit.
- `build` : 199 tests, 0 en échec.

## Les processus
Il ne reste aucun des miens.

Le 14751 n'est pas à moi, et je n'y ai pas touché. Son dossier de travail est un dossier de la revue (`scratchpad/revue-faux/jeu`), aujourd'hui supprimé. Il est probablement resté pour la raison du point « En plus » : un test bloqué survit au signal d'arrêt.

## Limites
- Rien n'a tourné dans WebKit ni sur macOS. Tout a tourné sur Linux, avec Node 22.23.5 ; le workflow fixe Node 22.24.0.
- Sur un très gros fichier, la règle stricte peut dire « échoué » alors que tout a passé. Les vrais fichiers écrivent environ 27 Ko (`pages`) et 19 Ko (`coupure`) d'événements, contre 6,5 Mo pour celui de 3000 tests.
- Le nombre attendu pour `coupure.test.ts` (5 dans WebKit, 6 dans Chromium) sera faux dès que les nouveaux tests seront fusionnés : à mettre à jour à la fusion.

Décisions antérieures touchées : aucune.

Tous les fichiers sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` :
- `frontend-temoin-rejeu-30-final.tsv` et `frontend-temoin-rejeu-30-final-bilan.txt` (le rejeu final)
- `frontend-temoin-rejeu-30.tsv` et `frontend-temoin-rejeu-30-bilan.txt` (le premier rejeu)
- `frontend-temoin-faux-tous.txt` (un tour, en détail)
- `frontend-temoin-ordre.txt` (ce qui suit le résumé du fichier)
- `frontend-temoin-nombre-attendu.txt` (le nombre volontairement faux)
- `frontend-temoin-passe-chromium-1.txt`, `-2.txt`, `-3.txt` et `frontend-temoin-passe-webkit-ici.txt`
- `frontend-temoin-tsc.txt` et `frontend-temoin-tsc-interface.txt`
- `frontend-temoin-controle.txt` et `frontend-temoin-controle-apres-commit.txt`
- `frontend-temoin-build.txt`
- Les copies et faux fichiers sont dans le dossier `frontend-temoin/` ; le code de l'outil de test de Node lu pour la preuve, dans `frontend-node-source/`.
