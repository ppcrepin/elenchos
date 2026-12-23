# Intégration 1 : la version Chrome et l'effacement

*Recopié par l'orchestrateur.*

**En bref.** Les quatre travaux sont réunis sans aucun conflit de texte, et aucune logique n'est incompatible. Toutes les vérifications passent, sauf une : la première passe navigateur donne 387 sur 388. L'échec vient d'un défaut des tests de la coupure, qui dépend du minutage. Il existait déjà à `bd332f8`, la fusion ne l'a pas créé (« Ce qui reste », point 1). La seconde passe donne 388 sur 388.

## La branche
- **Branche :** `integration-1-porte-web`, dans un dossier temporaire gardé pour la revue.
- **Tête :** `9747d9f` (`9747d9f7a5d08c45df6a898f706cc52f49d61c73`), partie de `8989a5e`.
- Rien n'est poussé. Je n'ai touché ni à la branche de travail ni à `main`.
- La branche de travail a avancé pendant mon travail, jusqu'à `48400ec`. Ces commits ne contiennent que de la documentation, rien sous `jeu/`.

## Les commits de fusion
Chacun est fait par `git merge --no-ff`, sans réécrire l'historique. Les quatre têtes sont incluses.
1. `832cd87` : la coupure (`bd332f8`).
2. `c0331c3` : la déconnexion de la version Chrome, D-109 (`015509f`).
3. `947263f` : « Rien n'a été effacé » (`e386fe1`).
4. `9747d9f` : la passe WebKit (`026379f`), avec le changement de `FICHIERS`.

## Les conflits et leur résolution
**Aucun conflit de texte.** J'ai relu chaque fichier changé des deux côtés.

- **Fusion 1.** Aucun recouvrement.
- **Fusion 2.**
  - Les fichiers de la coupure restent ceux de `bd332f8`, comme demandé.
  - Seul `CONTRAT.md` est changé des deux côtés, dans des parties distinctes : C6 pour la déconnexion, partie 13 pour la coupure.
- **Fusion 3.** Les fichiers propres à « Rien n'a été effacé » sont intacts. Quatre recouvrements :
  - **`app.js`.** Un côté change `changerJeton` et `rangerJeton`. L'autre change `actualiser`, `oublierJeton`, `retirerApresDisparition` et `suivreLaDeconnexion`. Le seul risque était le compteur `memoire.jetons`, que D-109 fait maintenant avancer. Il est écarté : la garde de la réponse tardive de « Tout effacer » compte ses propres sessions (`nouvellesSessions`).
  - **`CONTRAT.md`** : la partie 2.12 et la partie 6 d'un côté, C6 de l'autre.
  - **`DECISIONS-TECHNIQUES.md`** : une puce ajoutée en 6.3.
  - **`porte-web.test.ts`** : le test de « Tout effacer » attend maintenant l'écran `rien_efface`, et les attentes de D-109 sont gardées.
- **Fusion 4.** Ajouté dans le commit de fusion, comme la troisième revue de la passe le demandait :
  - `FICHIERS` donne à la coupure `{ webkit: 16, chromium: 20 }`, au lieu de 5 et 6.
  - Le commentaire de `FICHIERS` et l'en-tête de la passe nomment les quatre tests réservés à Chromium, au lieu de la seule porte web.
  - En tête de `coupure.test.ts`, la ligne « mettre à jour `FICHIERS` dans `passe-webkit.ts` », comme dans `pages.test.ts`.
- **Les nombres `{ webkit: 16, chromium: 20 }` sont justes.**
  - 20 dans Chromium, mesurés par l'essai à blanc.
  - 16 en mode WebKit, comptés sans lancer de navigateur, avec un faux module de test. Les quatre absents sont la porte web, le retour par le cache, et le toucher large aux deux tailles.
- **Aucun test perdu.** Comparés aux quatre têtes, 14 titres de test manquent dans l'arbre fusionné. Tous ont été renommés par la branche la plus récente du fichier.

## Les vérifications
Toutes sur `9747d9f`, avec `IGNORER_HORAIRES=oui` et une PostgreSQL 16 jetable (port 55111). Les fichiers sont dans le scratchpad de la session, sous `integ1/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc -p tsconfig.json` | code 0, aucune ligne | `tsc-serveur.txt` |
| `tsc -p tsconfig.interface.json` | code 0, aucune ligne | `tsc-interface.txt` |
| `npm run -s controle` | « Contrôle : OK », code 0 | `controle.txt` |
| `npm run -s build` | 201 sur 201 | `build.txt` |
| Socle entier, modes « roles » et « repli » | 689 sur 689, aucun sauté | `socle.txt` |
| `tests/interface` | 43 sur 43 | `interface.txt` |
| Suite navigateur, 1re passe | 387 sur 388 : `coupure.test.ts:357` (cas A) | `navigateur.txt` |
| Suite navigateur, 2e passe | 388 sur 388 | `navigateur-2.txt` |
| `coupure.test.ts` seul, 6 tours | 4 à 20 sur 20, 2 en échec (ligne 339) | `coupure-seul-1.txt` à `-6.txt` |
| Même fichier corrigé, dans une copie jetable, 6 tours | 6 à 20 sur 20 | `correctif-coupure-1.txt` à `-6.txt` |
| Sonde de la règle de sécurité, 3 tours par cas | voir « Ce qui reste », point 1 | `sonde-csp.txt` |
| Passe WebKit, essai à blanc dans Chromium | 13 et 20 tests, « réussi : passe chromium, 33 tests », code 0 | `passe-chromium-avant-commit.txt` |
| Comptage des tests de la coupure | 20 en mode Chromium, 16 en mode WebKit | `comptage-coupure-chromium.txt`, `comptage-coupure-webkit.txt` |
| Règle de l'ancien code, deux modes, avec témoin | voir plus bas | `ancien-code-*.log` |

L'essai à blanc a tourné sur l'arbre de travail juste avant le commit 4, au contenu identique.

Rangement : la base est arrêtée et son dossier effacé. Le lien `node_modules` est retiré, et l'arbre est propre. Aucun processus à moi ne reste.

## Migration
**Oui : `0013-coupure.sql`, et elle seule.** Le numéro était libre : la dernière migration de `8989a5e` est `0012`. Les fichiers `0001` à `0012` sont identiques octet pour octet entre les deux arbres.

## La règle de l'ancien code
**La méthode, celle du lot 7.**
- Trois phases, chacune dans son propre processus :
  1. le nouveau code installe la base, crée 4 joueurs inventés, fabrique le lien de coupure et coupe le jeu ;
  2. l'ancien code démarre sur cette base ;
  3. le nouveau code redémarre, rouvre le jeu, puis le schéma est effacé.
- L'ancien code est une copie de `8989a5e`, dans le scratchpad, sans le dossier `a-ne-pas-ouvrir`.
- C'est le vrai `installerBase` et les vraies routes, sur la vraie base.
- Joué dans les deux modes, avec un témoin où le nouveau code joue aussi la phase du milieu.
- Script : (scratchpad de la session) `integ1/ancien-code/integ1-ancien-code.ts`.

**Ce qu'on voit :**
- **Aucune migration rejouée.** Le nouveau code en joue 13, l'ancien 0. Le registre des migrations (numéro, nom, empreinte, instant) est identique avant et après.
- **Les écrans de l'ancien code répondent.**
  - `/api/etat`, `/api/cercles`, `/api/reglages`, `/api/moi`, `/api/aujourdhui` et « Emporter mes données » répondent 200, pour deux joueurs.
  - « Voir le cercle » répond 200, le ménage passe, et « Tout effacer » répond 200.
- **En mode « roles », le danger écrit en 6.4 se voit.**
  - Après le démarrage de l'ancien code, le module des comptes est refusé sur `coupure` (erreur 42501).
  - Les tables de `0012` gardent leurs droits : l'ancien code les connaît.
  - Au redémarrage, le nouveau code rend les droits. Il trouve le jeu toujours coupé, puis le rouvre.
  - Le témoin ne perd aucun droit.
- **En mode « repli »,** rien ne se perd.

## Ce qui reste
1. **Le test intermittent de `coupure.test.ts`.**
   - Le défaut est déjà dans `bd332f8`. Le serveur, la page de coupure et ce test sont identiques à `bd332f8`, à une ligne de commentaire près.
   - **La cause :** 7 attentes `waitForFunction("…")` écrites en chaîne, sur la page `/coupure` (lignes 276, 339, 384, 400, 429, 436 et 502).
     - Playwright relit une chaîne par `eval` à chaque nouvel essai.
     - La règle de sécurité de la page (`script-src 'self'`) refuse ce `eval` dès que la condition n'est pas vraie au premier essai.
   - **La sonde le confirme, 3 tours par cas :**
     - une chaîne échoue 3 fois sur 3 ;
     - une fonction passe 3 fois sur 3 ;
     - une chaîne déjà vraie au premier essai passe aussi 3 fois sur 3.
   - **La correction, que je n'ai pas appliquée :** passer une fonction, ou attendre par `locator('#couper:not([disabled])').waitFor()`, ce qui se type sans ajouter les types du navigateur. La forme en fonction est vérifiée à l'exécution, pas par `tsc`.
   - **À corriger avant le passage sur le Mac :** la passe WebKit rejoue ce fichier, et y donnerait de faux « échoué ». Je n'ai pas vérifié que WebKit refuse ce `eval` de la même façon.
2. **L'ancien code ignore la coupure.**
   - `8989a5e` n'a aucun code de coupure.
   - Dans l'essai, avec le jeu coupé en base, l'ancien serveur a répondu 200 partout. Mais le serveur de test du nouveau code ne monte pas non plus la coupure : le constat vient de la lecture du code, pas d'une comparaison.
   - Conséquence : un retour à `8989a5e`, ou un ancien conteneur qui redémarre, sert le jeu même coupé.
   - La note de mise en ligne dit « Le jeu, lui, reste dans son dernier état, ouvert ou coupé ». Ce n'est vrai que pour le nouveau conteneur. C'est à écrire.
3. **La limite F de D-109, dans C6 (« Tout effacer » en cours d'envoi pendant une déconnexion), ne dit toujours pas ce que l'écran montre.** À la lecture du code fusionné, il dit « Rien n'a été effacé. », ce qui est alors vrai. Aucun test ne le joue.
4. **La branche de travail est à `48400ec`.** Il faudra la fusionner avant d'intégrer : ce n'est que de la documentation.

## Mes limites
- **Rien n'a tourné** dans WebKit, sur un iPhone, ni dans un vrai Chrome Android. Le 16 de WebKit est compté, pas joué.
- **L'ancien code** a tourné par le serveur de test, comme au lot 7, et non par `principal.ts`. La base est une PostgreSQL 16 locale, pas celle de Scalingo.
- **Les recouvrements de `app.js`** sont validés par lecture et par les suites existantes. Aucun test n'a été ajouté pour leurs combinaisons.
- **Le diagnostic du test intermittent** repose sur 6 tours et une sonde, sur une machine dont la charge allait de 2 à 20.
- Node 22.23.5 est installé, pour 22.24.0 demandé.
- Je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir » ; `controle` lit lui-même le lot.
- C'est un second regard, pas un regard indépendant.

Décisions antérieures touchées : aucune.
