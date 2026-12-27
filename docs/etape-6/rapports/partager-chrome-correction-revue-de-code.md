<!-- Revue de code (Front-end, modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction, la revue de code

Revue en lecture seule du commit `41514cf0` (base `b1d18c0e`). Aucun constat bloquant. Trois constats « à corriger » avant la mise en ligne, six mineurs. Je n'ai lancé aucun test et aucune commande git : tout vient de la lecture.

Chemins : le code relu est sous `.claude/worktrees/agent-a726d8010a191762b/jeu/` (noté `jeu/` ci-dessous).

## Réponses aux sept questions

**1. Réglage éteint, pages octet pour octet : oui.**
- `jeu/src/serveur/pages.ts` l. 319 : `web` vaut `null` sauf `porteWeb === true`.
- l. 329 : `pageConfidentialite(m, blancs, null)`. À la l. 236, `[...n6.sections, ...[]]` donne les onze mêmes parties, dans le même ordre, avec le même balisage.
- `/`, `/invitation` et les fichiers ne sont pas touchés par le diff.
- L'empreinte de `/confidentialite` dans `jeu/tests/socle/porte-web-eteinte-sans-base.test.ts` l. 87 (`c380addd…`) est la même dans le worktree et sur la branche de travail.
- Le repli de `principal.ts` (l. 208-213) remet `pagesDeLaPorte` à `null` et refait les pages sans `porteWeb` (l. 266).

**2. iPhone, `partiesDeN6` : rien ne change, ni mot ni comportement.**
- `jeu/public/ecrans/reglages.js` l. 1067 : `if (!web) return N.sections;` reste avant la lecture de `W.n6` (l. 1068). Le module vide `public/textes/web.js` n'est donc jamais lu sur l'iPhone.
- `public/textes/reglages.js` n'est pas dans le diff.
- Le fichier `reglages.js` change d'octets (un commentaire, une ligne de code dans la branche du navigateur), comme le constructeur le dit.

**3. `lireLesMotsDuNavigateur` : un mot manquant fait lever, et le serveur ne casse pas.**
- L'erreur (ou un `import` qui échoue) est prise par le `try` de `principal.ts` l. 204-213, et le jeu démarre comme réglage éteint.
- `W?.n6?.ajouts` ne peut pas lever lui-même.
- Mais la vérification ne couvre pas tout ce que le navigateur lit : constat A1.

**4. Échappement : correct.**
- Le titre passe par `mot()` (typographie puis `echapper`), les lignes par `remplir()` (l. 237), comme les onze parties. Aucun texte n'entre dans le HTML sans échappement.
- Les deux lignes n'ont pas d'accolade, donc `remplir` ne remplace rien.
- Le test ne le prouve pas vraiment : constat M2.

**5. Lignes repérées par leur début : pas de mauvaise ligne aujourd'hui ; le silence est possible à l'exécution, tenu seulement par un test.**
- Les trois débuts correspondent à `public/textes/reglages.js` l. 331, 383 et 387, avec la bonne partie et les apostrophes typographiques.
- Aucun ne chevauche les débuts des ajouts (l. 298 et 384).
- Le nombre de parties ne change pas, donc les indices de `droits-pages.js` (l. 91 et 115) restent bons.
- Si l'iPhone réécrit une de ces lignes ou un titre de partie, le navigateur ne retire plus rien, sans erreur ni journal. Seul `jeu/tests/interface/textes.test.ts` (l. 229-244) le dit. C'est suffisant si ce test tourne avant chaque mise en ligne.

**6. Les tests : pour l'essentiel oui.** Quatre faiblesses : A2, M1, M2, M3.

**7. Fusion sur la tête de la branche de travail : sans conflit de texte probable, non prouvé.** Voir A3.

## Bloquant

Aucun.

## À corriger

**A1. `lireLesMotsDuNavigateur` ne vérifie ni `n6.retirer` ni `n6.remplacer`.** `jeu/src/serveur/pages.ts` l. 155-159.
- `partiesDeN6(true)` les lit sans garde (`jeu/public/ecrans/reglages.js` l. 1068, 1072, 1073).
- Si `retirer` manque ou n'est pas une liste, le serveur démarre porte allumée, et dans Chrome l'écran « Qui, durée, droits » et la feuille de la carte d'accord lèvent une erreur (`retirer.some` sur `undefined`).
- La promesse « un mot manquant fait démarrer comme réglage éteint » n'est donc pas tenue pour ces mots. Le trou existait pour `remplacer` ; ce commit l'élargit avec `retirer`.
- Correction : vérifier au même endroit que `retirer` est une liste d'objets à `partie` et `debut` textes, que `remplacer.de` et `remplacer.par` sont des textes, et que chaque ajout a aussi `partie` et `apres`.
- Au passage : un titre vide (`''`) passe la vérification et donnerait un `<h2>` vide ; exiger une longueur non nulle.

**A2. Le seul test de bout en bout dans Chrome n'a pas tourné.** `jeu/tests/navigateur/porte-web-serveur.test.ts` l. 323-324.
- Le constructeur le dit : il demande une base.
- C'est la seule preuve que les trois lignes sont absentes de l'écran réel, servi par le vrai serveur avec la table d'import.
- À lancer avant la mise en ligne. À la lecture, la vérification est juste : `texte()` passe par `m()`, les comparaisons sont en minuscules, et le texte parcourt les onze parties, écran par écran.

**A3. La fusion n'est pas une avance rapide, et rien ne l'a rejouée.**
- La branche de travail `claude/elenchos-project-clarification-pov5du` est à `710737cc`, la base du commit est `b1d18c0e`. Je n'ai pas pu vérifier que l'une descend de l'autre.
- Dans l'arbre de travail principal, les sept fichiers portent, aux endroits touchés, les lignes d'avant du diff, aux numéros attendus :
  - `pages.ts` l. 35 et 144 ;
  - `reglages.js` l. 1064 ;
  - `textes.test.ts` l. 226 ;
  - `droits-pages.test.ts` l. 93 ;
  - `porte-web-sans-base.test.ts` l. 570 ;
  - `CONTRAT.md` l. 1100 ;
  - `textes-web.js` l. 145.
- Un conflit de texte est donc peu probable.
- `TYPE_TAILLE_FIXE` : `serveur.ts` l. 148, 299 et 310 sont identiques des deux côtés. Le commit ne touche ni `serveur.ts` ni les routes à taille fixe. `/confidentialite` est servie par `pages.ts` avec son propre type : aucun effet croisé.
- Aucun test de la branche de travail ne compare `/confidentialite` porte allumée à porte éteinte, hors la boucle que ce commit corrige.
- À faire après la fusion : rejouer les 497 tests sans base, les deux `tsc`, `npm run controle` et A2. Un test ajouté sur la tête depuis `b1d18c0e` m'échapperait.

## Mineur

**M1. Remplacement par une chaîne dans le test.** `jeu/tests/socle/porte-web-sans-base.test.ts` l. 597 : `avant.replace('\n</main>', …)`. Un `$` dans un mot futur (`$&`, `$1`) fausserait l'attendu. Passer une fonction : `replace('\n</main>', () => …)`.

**M2. L'échappement n'est pas éprouvé.** Même test, l. 594-595.
- L'attendu est construit avec `echapper(typographier(…))`, les fonctions du code.
- Les mots réels n'ont ni `<`, ni `&`, ni guillemet droit.
- Le test prouve la place et le balisage, pas l'échappement.
- Ajouter un cas direct : `pageConfidentialite(m, blancs, { titre: '<b>&', lignes: ['<script>"'] })`, attendu écrit en clair.

**M3. L'égalité « éteint » du nouveau test ne prouve rien seule.** Même test, l. 585-589 : `eteinte.corps` et `sans.corps` sortent du même chemin de code. La vraie preuve est l'empreinte de `porte-web-eteinte-sans-base.test.ts`, citée en commentaire. Rien à changer, mais le titre du test promet plus que cette ligne.

**M4. Ordre implicite.** `jeu/tests/interface/textes.test.ts` l. 239-241 : `retirees[0..2]` suppose l'ordre de `WEB.n6.retirer`. Un réordonnancement casserait le test sans défaut réel. Sans gravité.

**M5. Partie vidée.** Si une quatrième ligne retirée vidait un jour une partie, le navigateur montrerait un titre seul. Aucun test sans base ne l'interdit ; seul `droits-pages.test.ts` (une ligne au moins par écran) le verrait, dans Chromium. Une assertion `lignes.length >= 1` par partie dans `textes.test.ts` coûte une ligne.

**M6. Copie de la logique dans l'aide de test.** `jeu/tests/navigateur/droits-pages.test.ts`, `versLeNavigateur` (hunk du diff, l. 105-112) recopie `partiesDeN6`. Ce test prouve la mise en pages, pas le retrait. La forme existait déjà ; le retrait est tenu par `textes.test.ts`.

## Ce qui est bien fait

- Le retrait est testé sur la ligne brute, avant le remplacement, et il rend `[]` : une ligne retirée ne peut pas porter d'ajout. Le test tient le compte exact (−3 +2).
- `pageConfidentialite` garde un troisième paramètre à `null` par défaut : les appelants existants ne changent pas.
- Le serveur ne recopie aucun mot : la douzième partie lit `WEB.n6.ajouts`, donc le site et le navigateur ne peuvent pas diverger.
- Aucun mot n'est inventé hors du titre « Dans un navigateur », signalé comme à relire par Juridique et UX.

## Décisions antérieures touchées

Aucune par cette revue. Le commit applique D-105 point 3 et respecte D-094 point 2 (aucun mot du navigateur dans l'application, aucun mot ne nomme Android).

## Limites

- Lecture seule : aucun test lancé, aucune commande git. Les chiffres du constructeur (497 tests, contrôle OK) ne sont pas revérifiés.
- La question 7 repose sur la comparaison, à la main, des lignes touchées dans l'arbre de travail principal. J'ai supposé que cet arbre est propre et à `710737cc`. Je n'ai pas le contenu de « la version de lundi » au-delà de `TYPE_TAILLE_FIXE`.
- Je n'ai pas vérifié si la fabrication de l'application iPhone relève une empreinte de `jeu/public/`. Si oui, `reglages.js` la change, sans changer ce que l'iPhone montre.
- La page allumée n'a été rendue dans aucun navigateur (débordement, contrastes), ni par le constructeur ni par moi. À regarder sur un vrai téléphone : le titre « Dans un navigateur » suivi d'une ligne qui commence par les mêmes mots, et le mot « ici » lu sur le site. Ce sont des questions d'UX et de Juridique, pas de code.
- Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, dans le temps visé de dix minutes ; les décisions citées viennent du diff et du rapport du constructeur.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
