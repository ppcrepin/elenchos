<!-- Le geste essayé, et la correction de la seconde revue, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture refusée : le geste qui débloque, essayé

**Verdict : sur `main`, recharger la page dans Chrome débloque, et rouvrir l'application aussi. Les deux ont été essayés dans le navigateur. Si le serveur refuse encore à la réouverture, le joueur retrouve le même écran vide, et rien ne repart.**

Commit `9ac77636` (tests seuls, au-dessus de `97c86d8f`). Aucun code de l'application ne change. Fichier : `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts`, trois tests « bloqué, … ».

Le scénario de départ est celui du test précédent : une ouverture refusée, puis Aujourd'hui relu présente encore la même manche. On attend que l'écran soit vide et que l'ouverture soit partie une seule fois.

1. **Recharger la page, dans Chrome (porte web, jeton gardé dans le stockage) : oui, ça débloque.**
   - L'ouverture repart une fois (2 au total).
   - La manche s'ouvre, et « Valider » mène à Répondre.
   - La réponse du jour part.
2. **Quitter pour de bon, puis rouvrir.** La simulation : la page est fermée, puis une page neuve s'ouvre, avec le même faux pont et le même jeton dans le trousseau. Le résultat est le même qu'au point 1.
   - **Ce que la simulation prouve.** Le blocage ne vit que dans la mémoire du script. Une page neuve qui retrouve la session repart d'elle-même.
   - **Ce qu'elle ne prouve pas pour un vrai iPhone.** Que balayer l'application dans le sélecteur tue bien la vue web et la relance de zéro. Je ne l'ai vu ni sous Capacitor, ni sous iOS, ni sur l'appareil.
3. **Le serveur refuse encore à la réouverture : le même écran vide.**
   - Une seule nouvelle ouverture part, et rien ne repart ensuite.
   - On voit « Aujourd’hui · jeudi », la frise, « Famille » et une zone d'état vide. Aucun bouton, aucun message.
   - VoiceOver lit : titre « Aujourd’hui · jeudi » ; image « Ta journée. Deviner : en cours. Répondre : à venir. Révélation à 18h. » ; « Famille » ; une zone d'état ; les trois onglets.
   - Résultat identique avec la correction : c'est le troisième cas, côté serveur.

Chiffres : 3 sur 3 sur `main` et 3 sur 3 avec la correction ; les types (`tsc`) donnent 0 erreur ; le contrôle du dépôt est OK.

## Limites
- Rien n'a tourné sur un iPhone, sous Capacitor ni dans WebKit.
- Le serveur était simulé (un répondeur).
- Le rechargement et la réouverture sont des gestes que le joueur doit penser à faire. Le jeu ne les lui suggère pas.

---

# Une ouverture de manche refusée : la correction de la seconde revue

**Verdict : le constat 1 est corrigé, test rouge avant puis vert. Le remède proposé par la revue rouvrait une boucle ; le mien ne la rouvre pas. Les constats 7 et 8 sont faits, ainsi que les points (a) et (b). Tout était fini à 04h16, heure de Paris.**

Commit `8bfb9f80`, au-dessus de `9ac77636`, sur la branche `worktree-agent-a7ec140fd0072a6ce`. Rien n'a été poussé. Depuis `main` (`e942694d`), le diff complet ne touche que deux fichiers :
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js`, 36 lignes changées ;
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts`.

**Constat 1.**
- **Le raisonnement de la revue est confirmé par un test.** Famille est refusée ; Amis s'ouvre et le joueur la valide ; la réponse de « Valider » présente Famille, pas encore ouverte. Ce test était rouge sur `bb446dba` comme sur `main` : rien ne partait.
- **Le remède appliqué.** Le frein et sa levée lisent maintenant la même heure : celle du dernier Aujourd'hui reçu, qu'il vienne d'un chargement ou de la réponse d'un geste réussi (`dernierAujourdhui()`). Avec lui, le test passe : Famille s'ouvre, sans nouvelle lecture d'Aujourd'hui.
- **Le remède tel que la revue le proposait rouvre une boucle.** Il ne changeait que la levée.
  - Certains refus ne remettent pas à zéro l'Aujourd'hui rendu par un geste : `trop_de_demandes`, `erreur_serveur`, une ouverture restée sans réponse. Après l'un d'eux, l'Aujourd'hui du geste était plus récent que le frein, et l'ouverture repartait aussitôt.
  - Mesuré avec des refus `trop_de_demandes` répétés : 923 envois en 2 secondes avec ce remède, 3 avec le mien.
  - Le test « …refusée de nouveau (`trop_de_demandes`) après « Valider » : pas de boucle » est rouge avec le remède de la revue et vert avec le mien.
- **Pas de nouvelle boucle avec le mien.** Un refus ne relance jamais rien par lui-même. Il faut un Aujourd'hui plus récent, chargé ou rendu par un geste, et cela donne au plus une ouverture par cercle. Le test des deux cercles reste vert.

**(a) Le refus `mise_a_jour_requise` sur l'ouverture.**
- **Ce réglage peut produire ce refus.** Dans `jeu/src/serveur/serveur.ts`, lignes 371 à 380, toute demande autre que `GET /api/etat` reçoit ce refus (code 426) si son en-tête `Elenchos-Fabrication` est sous `FABRICATION_MINIMALE` (`config.ts`, ligne 277). `POST /api/deviner/ouvrir` comprise.
- **Quand.** Un joueur est sur Deviner au moment où le serveur redémarre avec la nouvelle valeur. Toute enveloppe d'après porte la nouvelle minimale.
- **Ce que voit le joueur, testé dans le navigateur, sur `main` et avec la correction (2 sur 2 dans les deux cas).**
  - Dans l'application : l'écran « Une nouvelle version t’attend », puis « Pour continuer, mets à jour Elenchos depuis l’App Store. Tu ne perds rien de ce que tu as joué. ».
  - Dans Chrome : le même titre, puis « Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué. », avec le bouton « Recharger la page ».
  - Une seule ouverture part, et aucune boucle, même après un retour au premier plan.
  - J'ai vérifié que la page envoie bien sa fabrication dans l'en-tête de l'ouverture.

**(b) La fabrication, lue.**
- **Dans l'application iPhone : embarqué.** `jeu/capacitor.config.json` a `"webDir": "public"`. La fabrication TestFlight (`.github/workflows/app-testflight.yml`, ligne 222) lance `npx cap sync ios`, qui copie tout `jeu/public/` dans `ios/App/App/public` (ignoré par git, `jeu/ios/.gitignore`). `public/ecrans/deviner.js` est donc embarqué, depuis le commit sur lequel la fabrication est lancée. `ecrans.js` l'importe (ligne 26).
- **Dans Chrome : servi.** `jeu/src/serveur/porte-web.ts` (C2, `fichiersDe`, parcours récursif) sert `/jouer/<chemin>` depuis `jeu/web/` s'il y existe, sinon depuis `jeu/public/`. `jeu/web/` n'a pas de dossier `ecrans/` : c'est bien `public/ecrans/deviner.js` qui est servi.
- **Quand le changement arrive dans Chrome.** Les fichiers sont lus une fois, au démarrage du serveur, et partent en `no-cache` avec ETag. Le service worker ne garde rien en cache. Une page déjà ouverte garde l'ancien code jusqu'à son rechargement.

**Constat 7.** Dans mes tests (celui de Répondre et les nouveaux), les délais fixes de 100 ms et 700 ms sont remplacés par l'attente de l'état voulu : la réponse affichée (`aria-current`), puis la fin de la garde de « Valider » (`aria-disabled` retiré). Je n'ai pas touché les délais des tests plus anciens.

**Constat 8.** Le test de la garde de session agit maintenant à la première lecture d'Aujourd'hui qui suit la réponse au refus, et non plus à la deuxième lecture comptée. Retirer `&& pour === generation` le fait toujours échouer (3 ouvertures au lieu de 2).

**Chiffres sur `8bfb9f80`.**

| Contrôle | Résultat |
|---|---|
| Types (`tsc`, deux configurations) | 0 erreur |
| `npm run -s controle` | OK |
| Tests unitaires (socle, règles, interface) | 501 sur 501 |
| `deviner.test.ts` | 77 sur 77 |
| `ta-journee` et `aujourdhui-attente` | 99 sur 99 |

Aucun test sauté. Les sorties sont dans `(scratchpad) ` :
- `frontend-ouverture-deviner-revue2.txt`, `frontend-ouverture-autres-revue2.txt`, `frontend-ouverture-unitaires-revue2.txt`, `frontend-ouverture-controle-revue2.txt`, `frontend-ouverture-tsc-revue2.txt` ;
- les essais rouges : `frontend-ouverture-valider-rouge.txt`, `frontend-ouverture-valider-main.txt`, `frontend-ouverture-boucle-remede-revue.txt`, `frontend-ouverture-boucle-remede-revue-repete.txt`, `frontend-ouverture-c8-mutant-garde.txt` ;
- les essais de `mise_a_jour_requise` : `frontend-ouverture-maj-main.txt`, `frontend-ouverture-maj-corrige.txt`.

Le lien `node_modules` est retiré, et l'arbre de travail est propre.

## Limites
- **Aucune de ces suites n'a tourné sur l'arbre exact qui part** (avec D-187, s'il y est). D-188 l'exige avant l'ajout.
- **Rien n'a été vu dans WebKit ni sur un iPhone.** Le serveur était simulé partout. Pour `mise_a_jour_requise`, l'enveloppe est construite comme celle du serveur réel (lue dans `serveur.ts`), mais le vrai serveur n'a pas tourné.
- **Le point (b) vient d'une lecture.** Je n'ai lancé ni `cap sync` ni une fabrication.
- **Les tests plus anciens du fichier gardent leurs délais fixes.**
- **Le troisième cas, côté serveur** (un refus toute la journée), laisse toujours Répondre inaccessible, avec ou sans cette correction.
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans les rapports `tension-t-*`.
