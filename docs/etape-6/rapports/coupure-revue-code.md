<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : la coupure en un geste

## Verdict

**OK avec corrections.** Le jeton, les droits de la base, le 503 et la règle 0 tiennent. Une correction est à faire avant la mise en ligne (constat 1) : l'envoi de 18h peut partir en entier jeu coupé. Les constats 2 à 4 sont à corriger aussi, mais ne bloquent pas, parce que le second geste (les conteneurs à 0) reste le filet.

Objet revu : commit `542b721`, worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. Rien n'a été modifié, commité ni poussé ; le worktree est propre.

## Ce qui a tourné

Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | OK | `tsc-serveur.txt` |
| `tsc` interface | OK | `tsc-interface.txt` |
| `controle` | OK | `controle.txt` |
| Suite sans base | 191/191 | `suite-sans-base.txt` |
| Socle complet, PostgreSQL 16 jetable | **652/653** (constat 5) | `suite-socle-complete.txt` |
| `coupure.test.ts` seul, 8 passes de suite | 8/8 | `coupure-test-repete.txt` |
| Page `/coupure` dans Chromium (essai de revue) | OK | `essai-page.mjs`, `essai-page.txt` |
| Planificateur arrêté pendant le tour de 18h (essai de revue) | **40 envois sur 40 partent** | `essai-18h.mjs`, `essai-18h.txt` |
| Fusion simulée, puis `tsc` ×2 et suite sans base sur l'arbre fusionné | aucun conflit, OK, 191/191 | `merge-tree.txt`, `fusion-*.txt` |

La base jetable (`/tmp/pg-revue-coupure`, hors du dépôt et hors du scratchpad, que l'utilisateur `postgres` ne peut pas lire) est arrêtée et effacée.

## Constats

Chemins relatifs à `jeu/` dans le worktree.

### 1. Moyenne, à corriger avant la mise en ligne : l'envoi de 18h peut partir en entier après la coupure
- **Où** : `src/serveur/planificateur.ts`, lignes 271 et 302 (`const g = generation`), et `tic`, vers la ligne 335.
- **Quoi** : la génération est prise à l'entrée de `envoyerLeSoir` et de `envoyerLeSoirParLeWeb`. Or le tour attend d'abord `aucunTexteCeSoir`, une lecture de la base. Si `arreter()` tombe pendant cette lecture, la file prend la nouvelle génération et envoie tout.
- **Preuve** : `essai-18h.txt`, 40 envois sur 40 partis après `planificateur.arreter()`, dans les deux variantes.
- **Portée** : la fenêtre est courte, le temps d'une lecture au tour de 18h00 ou au premier tour après un démarrage. Elle vaut aussi pour le second conteneur, arrêté par sa relecture. Aucune donnée ne sort, mais les joueurs reçoivent le message d'un jeu coupé, et le serveur lit et écrit en base pendant la coupure.
- **Le test existant ne le voit pas** : il coupe pendant le premier `envoyer`, donc après la prise de génération.
- **Correction** : prendre la génération au début de `tic()`, avant tout `await`, et la passer à `lancerLeWeb`, `envoyerLeSoir` et `envoyerLeSoirParLeWeb`. La revérifier juste avant `envoyeur.envoyer` dans `envoyerA` et `envoyerAWeb`. Ajouter le test « coupé pendant la lecture du texte du soir ».

### 2. Moyenne : un attaquant peut empêcher la coupure en vidant le seau commun du limiteur
- **Où** : `src/serveur/serveur.ts`, ligne 366 (`passer(sansSession(clientDe(req)))`) ; `LIMITES.sansSessionEnTout = 30_000`.
- **Quoi** : `POST /coupure` partage le seau « tous les clients » des demandes sans session. Environ 100 adresses à 300 demandes par quart d'heure le vident, et c'est trivial en IPv6, où chaque /64 compte pour un client. Le porteur reçoit alors 429, et la page dit « Ce lien ne marche pas ».
- **Correction** : donner à `POST /coupure` ses propres seaux, par client et en tout, qui ne comptent que les refus. Mieux : ne jamais refuser un jeton juste, en le comparant d'abord à l'empreinte que la relecture garde déjà en mémoire.

### 3. Faible : l'outil remplace l'ancien lien avant d'avoir vérifié le nouveau
- **Où** : `outils/lien-coupure.ts`, lignes 41 à 44, et le message générique ligne 95.
- **Quoi** : si la vérification échoue après l'`UPDATE` (connexion du module des comptes, par exemple), l'ancien lien est mort, le nouveau n'est pas affiché, et l'outil dit seulement « L'outil n'a pas pu faire ce geste. ». Le porteur croit garder un lien qui ne marche plus.
- **Correction** : lire l'ancienne empreinte et la remettre en cas d'échec. À défaut, écrire « Plus aucun lien ne vaut : refaites la ligne » et le dire dans `lien-coupure.md`.

### 4. Faible : la page de coupure peut rester muette
- **Où** : `pages/coupure.js`, lignes 46 à 68 ; `src/base/connexion.ts`, ligne 47 ; `src/serveur/coupure.ts`, `enFile`, ligne 214.
- **Quoi** : `fetch` n'a pas de délai, et le pool n'a pas de délai de requête (seulement un délai de connexion de 10 s). Une requête qui pend bloque la file de la coupure. La page ne montre alors que son titre, boutons éteints, au lieu de mener au second geste.
- **Correction** : `signal: AbortSignal.timeout(15000)` dans `fetch`, puis « Ce lien ne marche pas » ; un `query_timeout` sur les trois requêtes de `coupure.ts`.

### 5. Faible (test) : `coupure.test.ts` est instable, et une de ses preuves est faible
- **Où** : `tests/socle/coupure.test.ts`, lignes 176 et 216.
- **Quoi** : `lancer` rend dès qu'il lit « pret », et le test cherche aussitôt « horloge en marche », écrite juste après. Elle peut arriver dans le morceau suivant. Échec vu une fois sur la suite complète (`suite-socle-complete.txt`, ligne 914), puis 8 réussites sur 8 seul. Le rapport de l'auteur annonce 653/653.
- **Même défaut à l'envers** ligne 216 : « coupé : pas de planificateur » est vérifié trop tôt, et passerait même si la ligne arrivait ensuite.
- **Correction** : attendre un court instant, ou une demande servie, avant les deux assertions.

### 6. Faible : le jeton reste dans le `sessionStorage` et dans l'historique
- **Où** : `pages/coupure.js`, lignes 18 à 31 ; `CONTRAT.md`, partie 13.
- **`sessionStorage`** : le jeton y reste tant que l'onglet vit, lisible par toute page de la même origine dans cet onglet, donc par `/jouer/` (essai, point 8). Il n'est jamais effacé, même après un refus, et un fragment mal formé y est rangé tel quel. Il ne passe pas d'un onglet à l'autre (point 6).
- **Historique** : `replaceState` nettoie la barre d'adresse et le retour arrière. Je crois, sans l'avoir vérifié, que l'historique global du navigateur garde l'adresse d'origine, et que la synchronisation peut la porter ailleurs ; « le retire de l'historique » serait alors trop fort.
- **Même onglet** : sans écoute de `hashchange`, toucher de nouveau le lien dans le même onglet ne relance pas le script.
- **Correction** : garder le jeton en mémoire seulement (le lien est dans l'e-mail), ou l'effacer au refus et ne ranger qu'un jeton bien formé. Corriger la phrase du commentaire et du contrat.

### 7. Faible : ce qui est déjà en cours à la coupure se termine
- **Où** : `planificateur.ts`, `tic` ; `serveur.ts`, ligne 384 (`coupe` est lu une fois, à l'arrivée de la demande).
- **Quoi** : un ménage, des titres ou une démonstration déjà lancés vont au bout. Jusqu'à 8 envois Apple en vol aussi, plus ceux de la file web. Une demande d'API déjà aiguillée finit. C'est borné, mais « ne lit ni n'écrit plus aucune donnée » (en-tête de la migration 0013, contrat) n'est vrai qu'après ces fins.
- **Correction** : le dire dans le contrat et dans `si-les-donnees-fuient.md`. Pas de code.

## Ce qui est vérifié et tient

**1. Le jeton**
- **Entropie** : 32 octets de `randomBytes`, 43 signes base64url (`crypto.ts`, ligne 74).
- **Hachage et comparaison** : SHA-256 sans clé, `timingSafeEqual` sur les deux empreintes (`coupure.ts`, lignes 72 à 75). L'empreinte est redite dans le `WHERE` de l'écriture.
- **Aucune fuite**, dans Chromium (`essai-page.txt`) : jeton absent de toute adresse demandée, de tout en-tête et du journal, empreinte comprise. Pas de cookie, pas de `localStorage`. `Cache-Control: no-store` et `Referrer-Policy: no-referrer` sur la page, ses fichiers et la réponse. La page n'a aucun lien sortant et sa règle de chargement est `script-src 'self'; connect-src 'self'; frame-ancestors 'none'`.
- **Origine et CSRF** : une autre origine reçoit 403 avant toute lecture. Le jeton est dans le corps, sans cookie ni session : une page tierce ne peut rien faire sans le connaître.
- **Limiteur** : appliqué, mais voir le constat 2.

**2. Celui qui a le lien** : lire l'état et son heure, couper, rouvrir. `traiter` n'a que trois requêtes, toutes sur la table `coupure`. Aucune donnée de joueur.

**3. L'état coupé**
- **503 sans base** : le contrôle passe avant `api()`, donc avant l'origine, la session et le corps. Il couvre `/api/`, `/dev/`, la demande préalable, `POST /api/recu` et `POST /api/abonnement/web`. Le retour de Google n'appelle plus la base. Les pages de la porte web et les pages fixes sont faites au démarrage.
- **Le doute coupe** : `estCoupe = etat !== 'ouvert'`, et `principal.ts` lit avant d'écouter, sinon `exit(1)`. Après le démarrage, une relecture en panne garde le dernier état : un serveur ouvert reste ouvert, c'est le choix de la conception.
- **Redémarrage et deux serveurs** : vus avec le vrai `principal.ts` sur la base jetable.
- **Aucun doublon à la réouverture** : le verrou `INSERT … ON CONFLICT DO NOTHING` est pris avant chaque envoi, `envoiEnCours` empêche deux files, et `fermer()` laisse finir les envois en vol (`session.close()`).

**4. La migration 0013**
- **Mode « roles »** : `SELECT` et `UPDATE(coupe_depuis)` pour les comptes seulement, rien pour les autres modules.
- **Mode « repli »** : règles par module et déclencheur `EL013`.
- **Tests** : `droits.test.ts` et `cloisonnement.test.ts` passent dans les deux modes.
- **Base peuplée** : la migration ne fait qu'ajouter une table et sa ligne. Aucun `TRUNCATE` dans `src/` ni `outils/`.
- **Numéros** : la branche de travail s'arrête à `0012-porte-web.sql`, identique des deux côtés. 0013 est libre, et `carte.ts` et `roles.ts` se fusionnent sans heurt.

**5. Règle 0** : `git diff f5b6d1d 542b721 -- jeu/public jeu/web` est vide. Le test « octet pour octet » et le compte des 62 routes passent. Aucun chemin réussi d'avant ne posait `suivi.detail` : le journal d'un jeu ouvert ne change pas.

**6. L'outil** : il n'écrit que sur la sortie standard, jamais au journal ni dans un fichier. `--retirer` met l'empreinte à vide et le vérifie sous le module des comptes. Tout autre argument est refusé.

**7. La fusion à venir** : `git merge-tree --write-tree` entre cette branche et `claude/elenchos-project-clarification-pov5du` rend **zéro conflit**. L'arbre fusionné est la branche de travail plus exactement les 23 fichiers du commit. `roles.ts`, `carte.ts`, `serveur.ts`, `principal.ts`, `planificateur.ts` et `journal.ts` ne sont pas touchés par l'intégration du 24 au-delà de la porte web commune. Les routes ajoutées par l'intégration sont sous `/api/`, donc coupées d'office.

## Limites

- **Scalingo** : rien vu. Ni la ligne à taper, ni deux vrais conteneurs, ni ce que Scalingo garde de la sortie de la commande.
- **WebKit** : rien n'a tourné ici. La page `/coupure` n'a été essayée que dans Chromium, par mon script, alors que le porteur l'ouvrira d'abord dans Safari. Aucun test du dépôt ne l'ouvre dans un navigateur : c'est à ajouter, et à mettre dans `passe-webkit.ts`.
- **Suite navigateur** : non relancée, ni `npm run build` en entier (la suite sans base, qui en fait partie, l'a été).
- **Constats 2 et 4** : établis par lecture du code, sans essai de charge ni de base muette.
- **Messageries** : un service qui réécrit les liens verrait le jeton. Hors du code.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts de l'auteur.
- **Trace laissée** : `git merge-tree` a écrit un objet d'arbre non référencé dans le dépôt. Sans effet, et `git gc` le retirera.
- **Hors périmètre** : la porte web n'a pas été relue, et les trois documents (`si-les-donnees-fuient.md`, `lien-coupure.md`, contrat partie 13) n'ont été lus que pour leurs affirmations techniques.
