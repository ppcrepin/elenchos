<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : la passe WebKit de la coupure

## Verdict

**OK avec corrections.** La sécurité du workflow et la règle 0 sont tenues, sans réserve. Rien n'impose une correction avant le premier lancement : aucun défaut ne peut donner un faux « réussi ». Je recommande pourtant de corriger le constat 1 avant : deux lignes, et un fichier bloqué coûte 10 minutes au lieu de 11, sans processus orphelin.

Commit relu : `7abae77`, dans une copie détachée, retirée à la fin. Rien n'est modifié, commité ni poussé.

## Ce qui est vérifié et juste

**1. Sécurité du workflow**
- Le seul déclencheur est `workflow_dispatch`, avec `permissions: contents: read`.
- Aucun secret, aucun téléversement, et `persist-credentials: false`.
- Les empreintes sont celles de `test-18h.yml`, caractère pour caractère : checkout `3d3c42e5…` (v7.0.1), setup-node `82076278…` (v7.0.0), Node 22.24.0, `package-manager-cache: false`.
- `runs-on` vient d'une entrée `type: choice` à deux valeurs : `macos-26` et `macos-26-intel`.
- Aucune entrée n'est écrite dans un script. Les quatre `${{ }}` sont dans `runs-on` et dans des blocs `env:` ; les scripts lisent `"$MACHINE"` entre guillemets.
- `shellcheck` ne relève rien sur les quatre scripts.

**2. Contrôles avant les tests**
- J'ai rejoué le contrôle du WebKit avec le vrai `install --dry-run` de Playwright 1.63.0, en lui faisant croire à quatre plateformes. Il accepte `webkit-mac-26-arm64` sur `macos-26` et `webkit-mac-26` sur `macos-26-intel`. Il refuse les six autres combinaisons, dont le WebKit de macOS 15 (la leçon de l'essai) et celui de Linux.
- Le contrôle se fait avant le téléchargement. Il est plus strict que celui de `essai-passe-webkit.yml`, qui constatait après l'installation sans rien refuser.
- Le `sed` est compatible avec celui de macOS.

**3. Lancement et cas d'échec**
- L'essai à blanc dans Chromium donne 13 et 6 tests, 19 en tout, réussi, en 7 secondes.
- Sans WebKit ici, la passe écrit « échoué : WebKit ne s'ouvre pas ; aucun test lancé » et sort en erreur.
- Sur de faux tests, sont bien comptés comme échecs : un test en échec, un test sauté, un test « à faire », un fichier qui ne se charge pas, un fichier vide.
- Un nom de test qui contient « # SKIP » n'est pas pris pour un test sauté.
- Le chemin du dossier est bien retiré des noms.

**4. Règle 0**
- Le commit ne touche que les deux fichiers annoncés.
- `passe-webkit.ts` n'est pris par aucun motif `*.test.ts`.
- `npm run build` donne 199 tests, 0 en échec. Les deux `tsc` et `npm run controle` passent.

## Constats

### 1. Un fichier bloqué n'est pas arrêté par l'outil de test, et laisse un processus orphelin
- **Gravité** : moyenne.
- **Lieu** : `jeu/tests/navigateur/passe-webkit.ts`, fonction `rejouer` et le commentaire de `DELAI_PAR_FICHIER_MS`.
- **Ce que j'ai vu** : avec un faux test qui ouvre un navigateur et ne rend jamais la main, délai réglé à 4 secondes, l'outil de test note bien le dépassement à 4 secondes, mais ne s'arrête pas. La passe n'a rendu la main qu'à 64 secondes, par le délai de secours. Le processus du fichier est resté vivant, rattaché au processus 1 ; je l'ai arrêté moi-même.
- **Écart avec le rapport de l'auteur**, qui dit « aucun processus n'est resté ouvert ».
- **Conséquences sur GitHub** :
  - un fichier bloqué coûte 11 minutes et non 10 ;
  - son WebKit tourne encore pendant le fichier suivant ;
  - le pire cas atteint le délai de l'étape : 3 minutes d'ouverture du navigateur au plus, puis deux fois 11 minutes, soit 25. L'étape serait alors annulée sans aucune ligne « échoué ».
- **Correction** : ajouter `--test-force-exit` aux arguments de `node --test`. Essayé ici : le faux test bloqué rend la main en 4 secondes, sans orphelin, et les vrais fichiers donnent toujours 13 et 6 tests réussis. Corriger aussi la ligne du journal, qui écrirait « 0.0666… minutes » pour un délai non entier (sans effet avec 10 minutes).
- **En complément** : passer le délai de l'étape à 28 minutes, ou le délai par fichier à 5 minutes. Les deux fichiers prennent 7 secondes dans Chromium.

### 2. Une ligne d'un message d'erreur peut entrer dans le journal
- **Gravité** : faible.
- **Lieu** : `passe-webkit.ts`, le filtre `/^\s*not ok \d+ - /`.
- **Ce que j'ai vu** : le filtre lit aussi l'intérieur des blocs de diagnostic. Un faux test dont le message d'erreur contenait la ligne « not ok 7 - FUITE /Users/runner/secret » a fait écrire « - en échec : FUITE /Users/runner/secret ».
- **Portée réelle** : il faut qu'un message d'erreur contienne une ligne de cette forme exacte. Les messages viennent des assertions, qui citent des textes d'écran et de console. C'est très improbable, mais la promesse « rien d'autre ne peut fuiter » n'est pas tenue à la lettre.
- **Correction** : ignorer les lignes situées entre `---` et `...`. Mieux : lire les événements de l'outil de test (`run()` de `node:test`, événements `test:fail`) plutôt que son texte.

### 3. Une panne de la passe elle-même ne laisse aucune ligne
- **Gravité** : faible.
- **Lieu** : `passe-webkit.ts`, niveau principal ; workflow, étape « Passe WebKit » (`2> /dev/null`).
- **Constat** : si le script casse avant d'écrire (lecture de `package.json`, import de `playwright-core`), l'étape est rouge et le journal vide. Dans `ouvrirLeNavigateur`, si `close()` échoue après un lancement réussi, le navigateur reste ouvert et la passe dit « ne s'ouvre pas ».
- **Correction** : entourer le tout d'un `try` qui écrit « échoué : la passe s'est arrêtée en erreur », et fermer le navigateur dans un `finally`.

### 4. Le journal de GitHub montre quand même des chemins du runner
- **Gravité** : information.
- **Lieu** : workflow, blocs `env:` des deux dernières étapes.
- **Constat** : GitHub affiche de lui-même, en tête de chaque étape, le script et ses variables, dont `PLAYWRIGHT_BROWSERS_PATH` avec le chemin du dossier temporaire. Les actions checkout et setup-node écrivent aussi leurs chemins. `essai-passe-webkit.yml` faisait de même.
- **Correction** : aucune. Dans l'en-tête, préciser « les lignes écrites par la passe ».

### 5. Aucun moyen de comprendre un échec
- **Gravité** : faible, mais probablement utile dès le premier lancement.
- **Lieu** : workflow et `passe-webkit.ts`.
- **Constat** : `essai-passe-webkit.yml` avait une case « diagnostic ». Ici, un échec ne donne que le nom du test.
- **Correction proposée**, sans rien dire des contenus : écrire pour chaque échec le fichier et la ligne de l'assertion (« coupure.test.ts:137 ») et le type d'échec (assertion, délai). Je ne l'ai pas essayée.

### 6. « iPhone SE » fait 320 × 568 dans Playwright
- **Gravité** : information, hors du commit.
- **Lieu** : `jeu/tests/navigateur/harnais.ts`, `TAILLES.iphoneSE`.
- **Constat** : le commentaire annonce 375 × 667. Playwright 1.63.0 donne 320 × 568, l'iPhone SE de première génération. Les tests sont donc plus sévères qu'annoncé. À corriger dans le commentaire, ou prendre « iPhone SE (3rd gen) ».

## Le premier lancement

**Avant même de lancer**
- Le workflow doit être sur la branche par défaut pour apparaître dans l'onglet Actions.
- Il suppose `coupure.test.ts` sur cette branche : `7abae77` repose sur la fusion `d79fd40` de la branche de la coupure, encore en revue.
- Pousser un fichier de workflow exige un droit particulier du jeton.

**Ce qui risque d'échouer, du plus probable au moins probable**
1. **`pages.test.ts`, sur la console.** Le harnais compte comme erreur tout message de niveau erreur ou avertissement, sauf « Failed to load resource: the server responded with a status of ». WebKit écrit des avertissements que Chromium n'écrit pas. Neuf des treize tests exigent une console vide.
2. **Les polices.** `document.fonts.ready` est connu pour se résoudre trop tôt dans WebKit. Le contrôle `document.fonts.check` et les mesures de `verifierEcran` (débordement, 44 px) à 320 px de large peuvent en dépendre.
3. **`localhost` contre 127.0.0.1**, pour les trois tests de la page /coupure. Risque faible : macOS retombe d'habitude sur 127.0.0.1.
4. **Le corps des demandes retenues** (`postData()`), pour le test du lien touché de nouveau. Si WebKit ne le donnait pas, le test échouerait sur « retenue ».
5. **Le WebKit x64 de `macos-26-intel`**, jamais téléchargé.

Un échec de 1 ou 2 ne dirait rien de la coupure : le résultat par fichier, bien conçu, le montre. Sans le constat 5, il faudra pourtant un second lancement pour en savoir plus.

## Limites

- Rien n'a tourné dans WebKit ni sur macOS, et le workflow n'a jamais tourné. Les risques du premier lancement sont des hypothèses tirées de la lecture, pas des observations.
- Je n'avais pas `actionlint`. Le YAML est lu par un analyseur, et les scripts passés à `shellcheck`.
- Je n'ai pas pu vérifier sur GitHub que les étiquettes `macos-26` et `macos-26-intel` et les deux empreintes existent. Elles sont identiques à celles des workflows déjà dans le dépôt (`app-simulateur.yml`, `app-testflight-manuelle.yml`, `test-18h.yml`).
- La correction `--test-force-exit` est essayée avec Node 22.23.5 et Chromium ; le workflow fixe Node 22.24.0.
- Je n'ai pas relu `coupure.test.ts` ni `harnais.ts` pour eux-mêmes : ils ne sont pas dans le commit.
- Décisions antérieures touchées : aucune.

Toutes les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-passe-webkit/` :
- `passe-chromium.txt`
- `passe-webkit-ici.txt`
- `shellcheck.txt`
- `etape-2.sh` à `etape-5.sh`
- `dry-run-linux.txt`
- `dry-run-simule.txt`
- `faux-cas1.txt`
- `faux-cas2.txt`
- `faux-cas2-tap-brut.txt`
- `faux-cas2-force-exit.txt`
- `force-exit-vrais-tests.txt`
- `build.txt`
- `tsc.txt`
- `controle.txt`
