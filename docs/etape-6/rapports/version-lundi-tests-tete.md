<!-- Rapport de Back-end, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La version de lundi après la fusion Chrome : les tests sur la tête, le rapport de Back-end

**En bref : aucun test n'échoue et aucun n'est annulé.** Le seul test sauté l'est exprès : il attend une variable qui écrit des captures d'écran, et je ne l'ai pas réglée. Les migrations sont inchangées, et l'empreinte de `0015-departs.sql` est la bonne.

## Le point de départ, et un fait à savoir

- Au départ, `git status` était propre, sur la branche `claude/elenchos-project-clarification-pov5du`, au commit `afea2078`. C'était à 13:09:23 UTC.
- **La tête a bougé pendant ma passe.** Six commits sont arrivés entre 13:09:30 et 13:16 UTC (`f37d1b82` à `5a6b39ee`). La tête est maintenant `5a6b39ee`.
- Ces six commits ne touchent que `docs/` : `git diff afea2078 HEAD -- jeu/` est vide. Aucun des onze fichiers qu'ils modifient n'est lu par un test. Les tests ont donc tourné sur un `jeu/` identique à celui de `afea2078`.
- Pour les commandes 5 et 6, j'ai écrit `afea2078` à la place de `HEAD`. Le résultat est le même avec `HEAD`.

## 1. Les types et le contrôle

| Commande | Résultat | Durée |
|---|---|---|
| `npx tsc -p tsconfig.json` | code 0 | 11 s |
| `npx tsc -p tsconfig.interface.json` | code 0 | 3 s |
| `npm run -s controle` (sortie redirigée, sans `tail`) | code 0 | 19 s |

`controle` ne compte pas de tests. Il se termine par : « Contrôle : OK (types, secrets dans les fichiers et l'historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes) ».

## 2. Les tests sans base

`node --test tests/socle/*-sans-base.test.ts tests/regles/*.test.ts tests/interface/*.test.ts` : 35 fichiers.
- **499 réussis, 0 échoué, 0 annulé, 0 sauté, en 16 s.**
- **`tests/regles/raison-ecrite-invariance.test.ts` en fait partie et passe.** Ses deux tests réussissent : « 200 mondes… ont les empreintes du moteur d'avant (9d62615e) » et « deux réponses sans marque sont identiques comme avant… sur les 625 paires ».

## 3. Le socle avec une base

- **La base :** une PostgreSQL 16.16 jetable, montée sous l'utilisateur `postgres` avec `initdb`. Son dossier était un dossier temporaire neuf hors du scratchpad, `un dossier temporaire (effacé)`. Elle a démarré avec `pg_ctl -w start` sur le port 54341, vérifié libre avant. Ni `nohup` ni `setsid`.
- **Les variables :** `BASE_DE_TEST_URL`, trouvée dans `jeu/src/base/LISEZMOI.md` et `tests/socle/aides.ts`. J'ai réglé aussi `JOURNAL_DE_POSTGRES` sur le journal de la base. Sans elle, un test de `raison-ecrite-base.test.ts` est sauté exprès : avec elle, il tourne et passe.
- **Sans `IGNORER_HORAIRES` :** tout a tourné entre 14h09 et 14h45, heure de Paris, et la garde des horaires n'a fait échouer aucun test.
- **La commande :** `node --test --test-concurrency=1` sur `tests/socle/*.test.ts`, soit les 83 fichiers, sans-base compris, comme la dernière fois. Trois lots par ordre alphabétique ; j'ai vérifié qu'ils couvrent exactement les 83 fichiers.

| Lot | Réussis | Échoués | Annulés | Sautés | Durée |
|---|---|---|---|---|---|
| fichiers 1 à 28 | 467 | 0 | 0 | 0 | 165 s |
| fichiers 29 à 56 | 301 | 0 | 0 | 0 | 87 s |
| fichiers 57 à 83 | 698 | 0 | 0 | 0 | 180 s |
| **Total du socle avec base** | **1 466** | **0** | **0** | **0** | **432 s** |

**Le nouveau total est de 1 466 tests, tous réussis.** La dernière fois, il y avait 1 463 tests : 1 462 réussis et 1 sauté (le test du journal).
- J'ai comparé les noms des tests avec les sorties de la dernière fois, restées dans le scratchpad : il y a exactement **trois tests de plus**, tous dans `porte-web-sans-base.test.ts`.
  - « `/confidentialite`, la partie du navigateur : son titre et ses lignes entrent échappés, comme les onze (…constat M2) »
  - « `/confidentialite`, réglage allumé : la page d'avant, plus une partie à la fin… ; éteint, la page d'avant, octet pour octet (D-105, point 3) »
  - « les mots du navigateur, vérifiés au démarrage : un mot qui manque fait lever, `n6.retirer` absent compris (…constat A1) »
- Il y a **quatre réussis de plus** : ces trois tests, plus le test du journal, qui tourne cette fois au lieu d'être sauté.
- Le test du journal passe : ni la phrase ni ses chiffrés ne sont dans le journal de PostgreSQL.

## 4. Le navigateur (Chromium)

| Commande | Base | Réussis | Échoués | Annulés | Sautés | Durée |
|---|---|---|---|---|---|---|
| `tests/navigateur/droits-pages.test.ts` | sans | 30 | 0 | 0 | 0 | 84 s |
| `tests/navigateur/porte-web-serveur.test.ts` | avec | 6 | 0 | 0 | 0 | 20 s |
| `tests/socle/porte-web-eteinte.test.ts` | avec | 4 | 0 | 0 | 0 | 5 s |
| Lot A : `aujourdhui-attente` à `curseurs` (8 fichiers) | avec | 181 | 0 | 0 | 1 | 338 s |
| Lot B : `defi-arrete-lien` à `droits-sans-cercle` (8 fichiers) | avec | 255 | 0 | 0 | 0 | 288 s |
| Lot C : `entree` à `reglages-tiennent` (9 fichiers) | avec | 358 | 0 | 0 | 0 | 475 s |
| Lot D1 : `reglages`, `repondre`, `reseau-place`, `revelation` | avec | 117 | 0 | 0 | 0 | 122 s |
| Lot D2 : `rien-efface`, `session-suivante`, `ta-journee` | avec | 105 | 0 | 0 | 0 | 117 s |
| **Total de `tests/navigateur/` (34 fichiers)** | | **1 052** | **0** | **0** | **1** | **1 444 s** |

- Le total de 1 053 tests compte `droits-pages`, `porte-web-serveur` et les 32 autres fichiers. `porte-web-eteinte` est à part : il est dans le socle, et déjà compté au point 3.
- Les quatre lots A à D couvrent exactement les 32 fichiers restants ; j'ai vérifié la couverture.
- **Le test sauté :** « les captures des images validées, dans le jeu construit (si ELENCHOS_CAPTURES) », dans `avis-du-cercle.test.ts`. Il est sauté exprès sans `ELENCHOS_CAPTURES`. Je ne l'ai pas réglée, parce qu'elle produit des captures et que je ne devais rien écrire.

## 5. Les migrations

- `git diff --quiet 462b647 afea2078 -- jeu/src/base/migrations/` affiche : **« aucune migration »**.
- SHA-256 de `jeu/src/base/migrations/0015-departs.sql` : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`. **Il commence bien par `a7e0ce33e5b0866b`.**

## 6. Ce qui change dans le jeu depuis `9cdb6eb`

`git diff --stat 9cdb6eb afea2078 -- jeu/` : 8 fichiers, 203 lignes ajoutées, 34 retirées.
- `jeu/CONTRAT.md` (6)
- `jeu/public/ecrans/reglages.js` (6)
- `jeu/src/serveur/pages.ts` (66)
- `jeu/web/textes-web.js` (30)
- `jeu/tests/interface/textes.test.ts` (33)
- `jeu/tests/navigateur/droits-pages.test.ts` (6)
- `jeu/tests/navigateur/porte-web-serveur.test.ts` (2)
- `jeu/tests/socle/porte-web-sans-base.test.ts` (88)

Aucun fichier sous `src/base/` ne change, ni sous `src/regles/`.

## Rangement

- La base est arrêtée avec `pg_ctl -m fast stop` (« server stopped »), et son dossier est effacé.
- Il ne reste aucun processus de l'utilisateur `postgres`, et le port 54341 est libre.
- Je n'ai modifié, commité ni poussé aucun fichier du dépôt, et `git status` est vide.
- Aucune base réelle, aucune donnée de joueur, aucun compte. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.

Les sorties sont dans `(scratchpad) ` :
- le contrôle et les tests sans base : `(scratchpad) backend-tete-controle.txt`, `(scratchpad) backend-tete-sans-base.txt` ;
- le socle : `(scratchpad) backend-tete-socle-lot1.txt`, `(scratchpad) backend-tete-socle-lot2.txt`, `(scratchpad) backend-tete-socle-lot3.txt` ;
- le navigateur : `(scratchpad) backend-tete-nav-droits-pages.txt`, `(scratchpad) backend-tete-porte-web-serveur.txt`, `(scratchpad) backend-tete-porte-web-eteinte.txt`, puis `(scratchpad) backend-tete-nav-lot1.txt`, `(scratchpad) backend-tete-nav-lot2.txt`, `(scratchpad) backend-tete-nav-lot3.txt`, `(scratchpad) backend-tete-nav-lot4a.txt`, `(scratchpad) backend-tete-nav-lot4b.txt` ;
- la comparaison des noms : `(scratchpad) backend-tete-noms-avant.txt`, `(scratchpad) backend-tete-noms-apres.txt` ;
- une copie du journal de la base jetable, qui ne contient que des données inventées : `(scratchpad) backend-tete-journal-postgres.log`.

## Limites

- **La tête a bougé pendant la passe**, de `afea2078` à `5a6b39ee`, mais seulement dans `docs/`. Les tests valent pour le `jeu/` de `afea2078`, qui est aussi celui de `5a6b39ee`.
  - Le contrôle a lu l'historique git pendant que ces commits arrivaient. Il a donc vu un état intermédiaire de l'historique, pas exactement `afea2078`.
- **Tout a tourné par lots, pas d'un seul bloc.** Chaque fichier tourne dans son propre processus, avec son propre schéma : le découpage ne devrait rien changer, mais ce n'est pas la commande d'un seul tenant.
  - Mes lots du socle (28, 28, 27 fichiers) ne coupent pas aux mêmes endroits que la dernière fois (30, 30, 23). Seuls les totaux se comparent.
- **`JOURNAL_DE_POSTGRES` était réglée pendant tout le socle.** C'est un écart à la dernière passe, où elle ne l'était pas : c'est ce qui fait passer le test du journal de « sauté » à « réussi ».
- **L'avertissement de la bibliothèque `pg` revient,** dans le troisième lot du socle : « Calling client.query() when the client is already executing a query is deprecated ». Il n'est pas nouveau et ne fait échouer aucun test. Il faudra le traiter avant de passer à `pg` 9.
- **La passe WebKit n'a pas tourné** (`passe-webkit.ts`), seulement Chromium. Les captures d'écran (`ELENCHOS_CAPTURES`) n'ont pas tourné non plus.
- **La base n'est pas celle de Scalingo :** PostgreSQL 16.16 locale, avec les réglages du journal par défaut.
- **Une seule heure réelle :** dimanche entre 14h09 et 14h45 à Paris. Un défaut qui ne se montrerait qu'à une autre heure ne serait pas vu ici.
- **Le lot C du navigateur a pris 475 s,** près de 8 minutes : c'est le plus proche de la limite de dix minutes. La prochaine fois, il vaut mieux le couper en deux.
