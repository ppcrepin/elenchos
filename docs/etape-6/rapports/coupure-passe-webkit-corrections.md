<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Passe WebKit : corrections de la revue

Les six corrections sont faites, contre-épreuve comprise. Toutes les vérifications passent.

**Branche** : `worktree-agent-a13b23409fe9f6931`, tête `4e273e0b257bf280f94258a88b868fe063dc91c8`. Rien n'est poussé. Je n'ai pas touché à `coupure.test.ts` ni refusionné la branche de la coupure.

**Commits de la branche**
- `d79fd40` : la fusion de la coupure (inchangé).
- `7abae77` : le workflow et la passe (inchangé).
- `4e273e0` : « Passe WebKit : corrections 1 à 6 de la revue de code ». Il touche `jeu/tests/navigateur/passe-webkit.ts`, `.github/workflows/app-passe-webkit.yml` et `jeu/tests/navigateur/harnais.ts`.

## Les corrections
**1. Fichier bloqué.**
- Chaque fichier tourne par `run()` avec `forceExit: true` et 5 minutes de délai.
- J'ai vérifié que `forceExit` passe bien `--test-force-exit` au processus du fichier, et que la passe, elle, continue.
- Un filet abandonne le fichier une minute plus tard.
- Les délais non entiers s'écrivent en secondes (« arrêté au bout de 4 secondes »).

**2. Fuite d'un message d'erreur.** La passe ne lit plus le texte TAP, mais les événements `test:pass`, `test:fail` et `test:summary` de `run()`. Aucun message d'erreur n'est lu.

**3. Panne de la passe elle-même.**
- Un `try` d'ensemble écrit « échoué : la passe s'est arrêtée en erreur ».
- `playwright-core` est importé à l'intérieur de ce `try`.
- Le navigateur de la vérification est fermé dans un `finally`. Si sa fermeture échoue, la passe ne dit plus qu'il ne s'ouvre pas.

**4. En-tête du workflow.** Il parle maintenant des « lignes écrites par la passe ». Il dit aussi ce que GitHub montre de lui-même : chaque script, ses variables, les lignes des actions. Il donne les délais : 5, 25 et 30 minutes.

**5. Lieu et type de chaque échec.**
- Format : `- en échec : nom (coupure.test.ts:137, assertion)`.
- La ligne est la première de ce fichier dans les lignes « at » de la pile, prise après le message de l'erreur. À défaut, la passe donne la ligne où le test est déclaré.
- Les types : assertion, délai d'attente (erreur `TimeoutError` de Playwright), délai, erreur, annulé, abandonné, avant ou après les tests, sauté, à faire.

**6. `harnais.ts`.** Seul le commentaire de `TAILLES.iphoneSE` change : 320 × 568, l'iPhone SE de première génération. iOS 15, la version minimale de l'application (`IPHONEOS_DEPLOYMENT_TARGET = 15.0`), le fait tourner.

## Contre-épreuve sur de faux tests (1, 2 et 3)
Sortie : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-contre-epreuve.txt`. Faux tests : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-contre-epreuve/`.

- **Correction 2.**
  - Un test dont le message contient « not ok 7 - FUITE /Users/runner/secret » et un faux cadre « a.test.ts:999 » donne seulement `fuite (a.test.ts:11, erreur)`, sa vraie ligne.
  - Aucune des chaînes « secret », « FUITE », « 999 » ou « Timeout 10000 » n'apparaît dans la sortie.
- **Correction 5.**
  - Une vraie assertion donne `a.test.ts:6, assertion`.
  - Une fausse erreur `TimeoutError` donne « délai d'attente ».
  - Un test sauté, un test « à faire », un fichier qui ne se charge pas et un fichier vide sont tous comptés en échec.
- **Correction 1.** Un faux test bloqué, navigateur ouvert, rend la main à 4 secondes. La passe entière, cinq fichiers, a pris 5 secondes, sans aucun processus restant. Le filet donne « abandonné par la passe au bout de 2 secondes ».
- **Correction 3.**
  - Un `package.json` introuvable donne « échoué : la passe s'est arrêtée en erreur ».
  - Un import de Playwright impossible donne la même ligne.
  - Une fermeture du navigateur qui échoue laisse quand même « juste : … s'ouvre ».

## Vérifications
Chaque sortie est dans un fichier.

| Vérification | Résultat | Fichier |
|---|---|---|
| Essai à blanc dans Chromium | 13 et 6 tests, 19 en tout, réussi | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-passe-chromium.txt` |
| Mode WebKit ici, sans WebKit | « échoué : WebKit ne s'ouvre pas » | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-passe-webkit-ici.txt` |
| `tsc -p tsconfig.json` | 0 erreur | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-tsc.txt` |
| `tsc -p tsconfig.interface.json` | 0 erreur | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-tsc-interface.txt` |
| `npm run -s controle` | « Contrôle : OK » | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-controle.txt` |
| `npm run -s build` | 199 tests, 0 en échec | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-revue-build.txt` |

Le YAML du workflow se lit toujours, et les trois fichiers ne contiennent aucun nom de modèle.

## Limites
- Rien n'a encore tourné dans WebKit ni sur macOS.
- `forceExit` avec `run()` n'est essayé qu'avec Node 22.23.5. Le workflow fixe Node 22.24.0.
- Deux points sont essayés sur une fausse erreur seulement, pas sur une vraie erreur de Playwright venue du processus du fichier :
  - le type « délai d'attente », qui suppose que la classe `TimeoutError` arrive jusqu'à la passe ;
  - la ligne tirée de la pile. Sans cadre du fichier de test, la passe donne la ligne où le test est déclaré.
- Le cas « avant ou après les tests » (un `before` ou un `after` qui échoue) n'a pas été essayé.
- Si le message d'une erreur ne se retrouve pas tel quel dans sa pile, la passe lit toute la pile. Elle ne garde toujours que les lignes « at », et n'écrit qu'un numéro de ligne.
- D'autres agents faisaient tourner en même temps `porte-web.test.ts` et `coupure.test.ts`. Je n'ai pas touché à leurs processus. Aucun processus de mes essais n'est resté.
- Hors de la correction demandée, j'ai laissé deux commentaires de `harnais.ts` :
  - celui de l'iPhone 15 dit 393 × 852, qui est la taille de l'écran ; la fenêtre de Playwright fait 393 × 659 ;
  - celui de l'option `ecran` donne encore « 375 × 667 pour l'iPhone SE ».
- Le lien `jeu/node_modules` reste non commité dans l'arbre de travail.
