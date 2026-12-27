<!-- Rapport du constructeur (Front-end), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : les corrections après relecture, le rapport du constructeur

Les cinq corrections sont faites, en un seul commit. Tous les tests passent, y compris celui de bout en bout dans Chrome (A2), lancé sur une base jetable.

## Le commit

- Le commit est `9d8469f9`, sur la branche `worktree-agent-a726d8010a191762b`, juste après `41514cf0`. Il est dans le worktree `.claude/worktrees/agent-a726d8010a191762b`.
- Rien n'est poussé. Je n'ai touché ni l'arbre principal, ni `main`, ni `mise-en-ligne`.
- Le worktree est propre : le lien vers `node_modules` est retiré.
- Pas de migration.
- Cinq fichiers changent, tous sous `jeu/` : `web/textes-web.js`, `CONTRAT.md`, `src/serveur/pages.ts`, `tests/socle/porte-web-sans-base.test.ts` et `tests/interface/textes.test.ts`.

## Ce qui change

**1. Le titre** (`WEB.pages.confidentialite.titre`, dans `web/textes-web.js`)
- Avant : « Dans un navigateur ».
- Après : « Si tu joues dans un navigateur ».
- Les deux commentaires (dans `textes-web.js` et dans `CONTRAT.md`, C10) disaient « proposé par Front-end, à relire par Juridique et UX ». Ils disent maintenant « retenu après Juridique et UX (27 décembre) », avec le titre retenu et la raison en une ligne : la page se lit elle-même dans un navigateur, et le « si » dit à qui la partie s'adresse.
- Le commentaire de `textes-web.js` renvoie aussi aux deux rapports. Il garde la trace de la forme écartée, « Dans Chrome, sur Android ».
- Le mot « ici » de la ligne du jeton ne change pas. Aucun autre mot ne change.

**2. A1, la vérification des mots au démarrage** (`src/serveur/pages.ts`)
- Avant : `lireLesMotsDuNavigateur` ne vérifiait que `WEB.pages` et les lignes de `WEB.n6.ajouts`.
- Après : la vérification passe dans une fonction séparée, `verifierLesMotsDuNavigateur(W)`. `lireLesMotsDuNavigateur()` importe le fichier puis l'appelle, et sa signature ne change pas.
- La fonction exige désormais :
  - `n6.retirer` : une liste d'objets dont `partie` et `debut` sont des textes non vides ;
  - `n6.remplacer.de` : un texte non vide ; `n6.remplacer.par` : un texte ;
  - chaque ajout : `partie`, `apres` et `ligne` non vides ;
  - le titre de la partie : un texte non vide.
- Si un mot manque, la fonction lève une erreur (« les mots de web/textes-web.js (WEB.pages, WEB.n6) sont incomplets »). Le `try` de `principal.ts` démarre alors le jeu comme réglage éteint.
- J'ai été un peu plus strict que le brief sur trois points, avec une raison chacun :
  - `de` doit être non vide : un `de` vide couperait chaque ligne lettre par lettre ;
  - `apres` doit être non vide : un `apres` vide ajouterait la ligne après chaque ligne de sa partie ;
  - la ligne d'un ajout doit être non vide : sinon un paragraphe vide s'affiche.
- J'ai gardé une liste `retirer` vide comme permise : rien n'est alors retiré, et le code du navigateur ne lève pas. Le nombre exact de lignes retirées reste vérifié par `textes.test.ts`.
- Un nouveau test sans base essaie seize cas, dont `retirer` absent. Il vérifie aussi que les vrais mots passent et que la lecture au démarrage rend la même chose.

**3. M1** (`porte-web-sans-base.test.ts`)
- Avant : `avant.replace('\n</main>', `…`)`.
- Après : `avant.replace('\n</main>', () => `…`)`.

**4. M2, un test direct de l'échappement**
- Le test appelle `pageConfidentialite(m, blancs, { titre: '<b>&', lignes: ['<script>"'] })`.
- Il attend une page qui finit exactement par `<h2>&lt;b&gt;&amp;</h2>` puis `<p>&lt;script&gt;&quot;</p>`, écrits en clair, et qui ne contient ni `<b>` ni `<script>`.

**5. M5** (`textes.test.ts`, test « N6 dans un navigateur »)
- Nouvelle vérification : dans le navigateur, chaque partie de N6 garde au moins une ligne.

**Contre-épreuves**, faites puis défaites (les fichiers sont revenus à l'identique, vérifié par `git diff --stat`) :
- sans la vérification de `retirer`, le test A1 échoue sur « n6.retirer absent » ;
- avec un titre non échappé, le test M2 échoue ;
- avec une quatrième ligne retirée qui vide la partie « Âge », le test M5 échoue sur « « Âge » garde au moins une ligne ».

## Les commandes et leurs résultats

- `npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle` : code 0, « Contrôle : OK ». La sortie est dans `(scratchpad) frontend2-controle.txt`.
- `node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 499 tests, 499 réussis, 0 échec (497 avant, plus les deux nouveaux). La sortie est dans `(scratchpad) frontend2-tests.txt`.
- Dans Chromium, `node --test --test-concurrency=1 tests/navigateur/droits-pages.test.ts` : 30 réussis sur 30. La sortie est dans `(scratchpad) frontend2-droits-pages.txt`.
- **A2**, `tests/navigateur/porte-web-serveur.test.ts` contre le vrai serveur, avec une base PostgreSQL 16 jetable (créée avec `initdb`, démarrée avec `pg_ctl -w start` sur le port 54337, en local) : **6 réussis sur 6, 0 échec**, en 21 secondes.
  - Les deux tailles d'Android sont couvertes, chacune du lien au message de 18h, avec « Qui, durée, droits » parcouru partie par partie. Sur cet écran, le test vérifie que rien ne parle du Mac, de l'App Store ni du relecteur d'Apple.
  - Les quatre autres cas : un ordinateur devant l'invitation, un iPhone, « Retrouver ton compte », et un serveur sans les clés VAPID.
  - La sortie est dans `(scratchpad) frontend2-porte-web-serveur.txt`.
- En plus, sur la même base : `tests/socle/porte-web-eteinte.test.ts`, qui fait le vrai démarrage avec des mots du navigateur illisibles et vérifie que le jeu démarre réglage éteint : 4 réussis sur 4.
- La base est arrêtée (`pg_ctl stop`) et son dossier effacé. Elle n'a contenu aucune donnée de joueur : seulement les pseudos inventés des tests.
- Après les derniers changements, qui ne touchent qu'un commentaire et l'intitulé d'un cas de test, j'ai relancé `tsc` et le fichier `porte-web-sans-base.test.ts` : 27 réussis sur 27.

## Limites

- **La base n'était pas dans le scratchpad.** PostgreSQL refuse de tourner en root, et l'utilisateur `postgres` ne peut pas entrer dans le scratchpad, réservé à root. J'ai donc mis la base dans un dossier temporaire neuf (`frontend2-pg-…`), comme le fait `jeu/src/base/LISEZMOI.md`. Ce dossier est effacé.
- **Les suites complètes ont tourné avant les deux dernières retouches.** Ces retouches ne touchent qu'un commentaire et un intitulé de test. Après elles, seuls `tsc` et le fichier de test concerné ont été relancés.
- **La chaîne complète pour « retirer absent » est prouvée en deux morceaux.** Le test sans base prouve que la vérification lève. `porte-web-eteinte.test.ts` prouve que le vrai démarrage passe en réglage éteint quand les mots sont illisibles. Je n'ai pas fait un vrai démarrage avec un fichier sans `retirer`.
- **La page `/confidentialite`, réglage allumé, n'a été rendue dans aucun navigateur.** UX demande de vérifier que le titre de 30 signes tient sur un petit écran. Le test de bout en bout n'ouvre pas cette page.
- **Juridique pose cinq conditions avant de lever sa réserve.** Ce commit fait le titre et le test de bout en bout. Il reste trois conditions :
  - la relecture de Cohérence et du Vérificateur, sur ce commit ;
  - la mise en ligne, hors de la relecture d'Apple ;
  - une personne qui ouvre la page en ligne et y lit la douzième partie.
- **La fusion sur la branche de travail n'est pas faite** (constat A3 de la revue). Après elle, il faudra relancer les tests.
- **Le mot « Assemblée » reste dans `WEB.pages.description`** (« un vrai texte de l'Assemblée »), selon votre consigne de ne pas changer les mots. Le porteur a redemandé de ne plus mentionner « l'Assemblée ». Ce texte est l'aperçu du lien d'invitation, réglage allumé, et passerait par UX.
- Je n'ai relu ni `docs/decisions.md`, ni `projet.md`, ni `vision.md` en entier : le travail ne touche ni le produit ni la vision. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Le contrôle, lui, lit ces textes, comme d'habitude.
