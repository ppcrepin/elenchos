<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Passe WebKit de la coupure : construite

**Branche** : `worktree-agent-a13b23409fe9f6931`, tête `7abae770807e16d9647538ff26ccce01a66cabe1`. Rien n'est poussé.

## Commits
- `d79fd40` : fusion de `worktree-agent-a34609761a0e70fdb` (tête `27715ff`). Ses parents sont `a24c064` et `27715ff`. J'ai seulement remplacé le message de fusion par défaut, sur ce commit local jamais poussé. Je n'ai touché ni à l'autre arbre de travail ni à sa branche.
- `7abae77` : « Passe WebKit de la coupure : le workflow app-passe-webkit.yml, et un résultat par fichier ».

## Ce qui était déjà fait
La branche de la coupure envoyait déjà `coupure.test.ts` à la passe WebKit (`passe-webkit.ts`). Je n'ai pas eu à l'ajouter.

**Aucune base PostgreSQL n'est nécessaire.**
- `tests/navigateur/coupure.test.ts` fait tourner le vrai serveur sur une fausse base en mémoire.
- `pages.test.ts` remplace le serveur par un répondeur.
- Les tests de la coupure qui exigent une base sont dans `tests/socle/coupure.test.ts`. Ils n'ouvrent pas de navigateur et n'ont rien à faire dans une passe WebKit.
- Aucun test ne manque. Je n'ai lancé aucune base.

## Ce que j'ai changé
**1. `jeu/tests/navigateur/passe-webkit.ts`** (le journal de la maison)
- Il vérifie d'abord que le navigateur s'ouvre : « juste : WebKit 26.6 s'ouvre ». Sinon il écrit « échoué » et ne lance aucun test.
- Il lance chaque fichier seul, l'un après l'autre, et écrit pour chacun « réussi » ou « échoué », puis « - en échec : nom du test ». Ainsi, un écran du socle en échec dans WebKit ne cache pas le résultat de la coupure.
- Comptent comme un échec : un fichier sans aucun test, un test sauté, un fichier arrêté au bout de 10 minutes.

**2. `.github/workflows/app-passe-webkit.yml`**
- Lancement manuel seulement, `permissions: contents: read`, aucun secret, rien de téléversé.
- `runs-on` vient d'un choix en entrée : `macos-26` par défaut, ou `macos-26-intel`.
- Les mêmes empreintes que `test-18h.yml` : checkout v7.0.1 et setup-node v7.0.0, Node 22.24.0.
- Délais : 30 minutes pour tout le travail, 25 pour l'étape de la passe, 10 par fichier.
- Deux contrôles avant les tests :
  - la machine est bien macOS 26, en arm64 ou en x86_64 selon le choix ;
  - Playwright va bien prendre le WebKit construit pour cette machine (`webkit-mac-26-arm64` ou `webkit-mac-26`). Il le vérifie avant de le télécharger, d'après ce qu'annonce `install --dry-run`. C'est la leçon de l'essai, où Playwright 1.56.1 avait posé sur macOS 26 le WebKit de macOS 15.
- Les sorties de l'installation et des tests sont tues.
- L'en-tête, en français, dit ce que la passe prouve et ce qu'elle ne prouve pas, dont « WebKit sur macOS n'est pas Safari sur iOS ».

## Ce que la passe couvre dans WebKit (18 tests)
- `pages.test.ts`, 13 tests : les deux tailles d'iPhone, les trois palettes, les écrans du socle, le cadre du jeu.
- `coupure.test.ts`, 5 tests :
  - **les joueurs face au jeu coupé** : l'écran entier « Elenchos ne répond pas pour l'instant », puis le jeu rouvert, où « Réessayer » mène à l'accueil ; et le bandeau quand le jeu est coupé pendant la partie ;
  - **la page /coupure** : le jeton quitte l'adresse et reste pour l'onglet ; couper, puis recharger ; un lien refusé efface le jeton ; un lien touché de nouveau pendant une demande ; un serveur muet donne « Ce lien ne marche pas » au bout de 15 secondes.

## Ce qu'elle ne couvre pas
- Un vrai iPhone : ni Safari sur iOS, ni le navigateur intégré de l'application. Le natif y est joué par un faux pont.
- **La page /coupure à la taille d'un iPhone.** Ses tests l'ouvrent dans une fenêtre d'ordinateur de 1280 × 720. Je n'ai pas ajouté de test, parce que `coupure.test.ts` est en revue sur l'autre branche.
- La porte web : son test ne tourne que dans Chromium.
- Le vrai Scalingo et la vraie base.

## Vérifications faites ici
Tout est passé ; chaque sortie est dans un fichier.
- **Essai à blanc dans Chromium** : 13 et 6 tests, 19 en tout, réussi. `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-passe-chromium.txt`. Avant mes changements : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-passe-chromium-avant.txt`.
- **Les deux `tsc`** : 0 erreur. `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-tsc.txt` et `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-tsc-interface.txt`.
- **`npm run -s controle`** : « Contrôle : OK ». `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-controle.txt`.
- **`npm run -s build`** : 199 tests, 0 en échec. `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-build.txt`.
- **La passe en mode WebKit ici**, sans WebKit installé : elle s'arrête proprement sur « échoué : WebKit ne s'ouvre pas ». `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-passe-webkit-ici.txt`.
- **Les cas d'échec du journal**, sur de faux tests : un test en échec, un test sauté, un fichier qui ne se charge pas, un fichier vide, un dépassement du délai. Aucun processus n'est resté ouvert. Dossier : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-essai-echecs/`.
- **Le workflow** :
  - le YAML se lit, et `shellcheck` ne relève rien dans ses scripts ;
  - le contrôle de la machine, joué avec de faux `sw_vers` et `uname`, accepte les deux bons cas et refuse les deux mauvais ;
  - le contrôle du WebKit refuse celui de Linux (`webkit-ubuntu-24.04`), sans rien télécharger.
- Aucun nom de modèle dans les deux fichiers.

## Ce qu'il faudra regarder au premier lancement sur GitHub
1. Le journal attendu :
   - `juste : macOS 26.x, arm64…`
   - `juste : … (webkit-mac-26-arm64)`
   - `juste : WebKit 26.6 s'ouvre (Playwright 1.63.0)`
   - `réussi : pages.test.ts, 13 tests dans WebKit`
   - `réussi : coupure.test.ts, 5 tests dans WebKit`
   - `réussi : passe webkit, 18 tests`

   Il faut bien 5 pour la coupure, et non 6 : la porte web n'y tourne pas.
2. **`pages.test.ts` n'a jamais tourné dans WebKit, lui non plus.** Un échec de ce fichier ne dit rien de la coupure : il faut lire la ligne de chaque fichier.
3. Les points où WebKit peut différer de Chromium :
   - **`localhost`** : dans les tests de /coupure, le serveur n'écoute que sur 127.0.0.1, et le navigateur ouvre `http://localhost:port` ;
   - **les messages de la console** : WebKit y écrit les erreurs de réseau, alors que le harnais ne filtre que « Failed to load resource: the server responded with a status of » ;
   - **les polices sur l'iPhone SE**, pour le contrôle « rien ne déborde » ;
   - **l'horloge simulée**, pour le test des 15 secondes.
4. Sur `macos-26-intel`, le WebKit x64 n'a jamais été téléchargé. S'il manque chez Playwright, le journal dira « échoué : installation de WebKit ».
5. Un échec ne donne que le nom du test, jamais la raison : c'est la règle du journal. Pour comprendre un échec, il faudrait un mode de diagnostic, que je n'ai pas construit.

## Limites
- Rien n'a tourné dans WebKit, ni sur macOS, et le workflow lui-même n'a jamais tourné. Ce qui dépend de GitHub (`runs-on` pris dans l'entrée, `sw_vers`, l'image) n'est que simulé. Je n'avais pas `actionlint` ici.
- Je n'ai changé aucun document. Les phrases qui disent « pas encore dans le navigateur de l'iPhone » (`jeu/CONTRAT.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md`) restent vraies même après un succès. Si la passe réussit, elles pourront ajouter qu'elle a tourné dans WebKit sur macOS.
- Aucune décision antérieure n'est touchée.
- J'ai laissé dans l'arbre de travail un lien `jeu/node_modules` vers les bibliothèques du dépôt principal (même `package-lock.json`). Il n'est pas commité, comme dans les autres arbres de travail ; il ne faut pas l'ajouter par un `git add -A`.
