<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Troisième revue de la passe WebKit

## Verdict

**OK avec corrections.** Je n'ai obtenu aucun faux « réussi » : 0 sur 200 lancements des gros faux fichiers, 0 sur 330 lancements des petits. Les corrections demandées sont mineures ; une seule compte pour qui fusionne (constat 1).

Commit relu : `34454b7`, dans une copie détachée (`/tmp/revue-pw3`), retirée à la fin. Rien n'est modifié, commité ni poussé dans le dépôt.

## Ce qui a tourné

| Quoi | Résultat | Sortie (sous `…/scratchpad/revue-webkit-3/`) |
|---|---|---|
| `tsc -p tsconfig.json` | code 0, aucune ligne | `tsc.txt` |
| `tsc -p tsconfig.interface.json` | code 0, aucune ligne | `tsc-interface.txt` |
| `npm run -s controle` | code 0, « Contrôle : OK » | `controle.txt` |
| Passe dans Chromium (préinstallé) | 13 et 6 tests, « réussi : passe chromium, 19 tests », code 0, 8,5 s, rien sur la sortie d'erreur | `passe-chromium.txt` |
| Passe sans option, ici (pas de WebKit) | « échoué : WebKit ne s'ouvre pas ; aucun test lancé », code 1 | `passe-webkit-ici.txt` |
| 60 faux fichiers, un tour | 6 « réussi », tous légitimes ou connus (voir plus bas) ; aucun processus restant | `faux-tous-1.tsv` |
| 54 petits faux fichiers, 5 tours | même verdict aux 5 tours pour chacun | `faux-petits-5.tsv` |
| 5 gros faux fichiers (3000 tests), 40 tours | aucun faux « réussi » | `faux-gros-40.tsv` |
| Résumés de l'outil de test, 10 fichiers | le résumé du fichier est bien suivi des seuls événements de l'outil | `sonde-resume.txt` |
| `arreterLesRestes` : voisin, petit-enfant, signal | voir constats 3 à 5 | `sonde-arret.txt` |
| Fusion simulée avec la branche de la coupure (`a426f1d`) | fusion sans conflit ; « échoué : coupure.test.ts, 15 tests au lieu de 6 dans Chromium » | `fusion-passe-chromium.txt` |

Chemin complet du dossier : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-webkit-3/`.

Les faux fichiers : les 40 de la deuxième revue (retrouvés, dont `p07g` et `c26b`), les deux de l'auteur (`h`, `hb`) et 18 à moi (`n01` à `n18`). Ils tournent avec une copie de la passe où seuls changent le dossier, la liste, les deux délais et le chemin de Playwright (`passe-copie.diff`).

## Réponses aux quatre questions

### 1. Un faux « réussi » est-il encore possible ? Je n'en ai trouvé aucun.

- **`p07g`** (3000 tests, puis un rangement en échec), 40 tours : 40 « échoué ». 19 fois, le compte rendu était coupé, et la passe l'a dit.
- **`c26b`** (3000 tests qui passent), 40 tours : 22 « réussi », 18 « échoué » pour compte rendu coupé. C'est l'erreur dans le bon sens.
- **`c26`, `n16`, `n17`** (3000 tests, puis un test en échec, un test sauté, un rangement en échec au niveau du fichier) : 40 « échoué » chacun.
- **Jamais de « N tests au lieu de »** sur les 200 gros lancements. Quand le résumé du fichier arrive, le compte est donc entier : le témoin suffit, le nombre attendu ne l'a jamais rattrapé.
- **Cas en échec, comme il faut** : test ou groupe sauté, sauté en cours de route, « à faire » ; sous-test sauté ; préparation ou rangement en échec, à tous les niveaux ; processus tué par lui-même ; `process.exit(0)` dans un test ou dans un rangement ; rejet hors test ; fichier bloqué, avec serveur sourd au signal d'arrêt (3,5 à 4 s pour un délai de 3 s) ; fichier qui ne se charge pas.
- **Les six « réussi »** : `p13`, `c26b`, `n12` (du bruit sur la sortie), `n14` (un groupe vide à côté de deux tests), `n18` (un petit-enfant détaché), tous légitimes ; et `c17c`, l'erreur après le dernier test, que l'en-tête annonce.
- **Flux réordonné** : sans effet. La passe cumule des drapeaux, l'ordre ne change pas le verdict.
- **Résumé d'un autre fichier** : la passe ne lance qu'un fichier par processus, et compare le chemin.
- **La preuve de l'auteur tient.** J'ai relu le code de l'outil de test : le résumé du fichier est son dernier envoi avant la fermeture, puis le processus s'arrête.

### 2. `arreterLesRestes`

- **Il ne tue que les enfants directs de la passe.** Ni le processus parent, ni un voisin (essayé : un `sleep` lancé à côté survit), ni le serveur ou le navigateur d'un autre.
- **Le navigateur de `h` et `hb`** s'arrête de lui-même quand son fichier est tué : aucun restant.
- **macOS** : `ps -A -o pid= -o ppid=` est une forme que le `ps` de macOS accepte. Je ne l'ai pas lancé sur un Mac.
- Ses limites sont dans les constats 3 à 5.

### 3. Les nombres attendus

- L'erreur dit bien le nombre à mettre : « 15 tests au lieu de 6 dans Chromium ».
- Le 14 de WebKit ne se lit qu'après un passage sur le Mac ; ici, je ne l'ai que par déduction (15 moins le test de la porte web).
- Pour qui fusionne, ce n'est pas assez clair : constat 1.

### 4. Le workflow

- **Droits** : `contents: read` seul, `persist-credentials: false`, aucun secret, aucun environnement.
- **Départ** : `workflow_dispatch` seul. Il ne peut pas partir tout seul.
- **`mise-en-ligne` et Apple** : il ne peut toucher ni à l'un ni à l'autre. Il ne pousse rien et n'a aucune clé.
- **Durée** : 30 minutes pour le travail, 25 pour la passe ; la passe prend au pire 12 minutes (deux fichiers, 5 + 1 minute chacun).
- **Machine** : `macos-26` ou `macos-26-intel`, un choix fermé, vérifié par l'étape « Machine ». L'entrée ne va dans aucun script, seulement dans une variable.
- **Node** : 22.24.0, comme `package.json` et les autres workflows.
- **Ce commit** n'y change que des lignes de commentaire.

## Constats

### 1. La fusion de la coupure passera sans conflit, et rien ne dira que le nombre est faux avant le Mac
- **Gravité** : moyenne. Faux « échoué », jamais faux « réussi ».
- **Lieu** : `jeu/tests/navigateur/passe-webkit.ts`, liste `FICHIERS` (lignes 51 à 54) ; `coupure.test.ts`.
- **Ce que j'ai vu** : la fusion de `34454b7` avec `a426f1d` se fait sans conflit. Aucun contrôle habituel ne lance la passe : son nom n'est pas en `.test.ts`, et `controle` ne la joue pas. Le premier passage sur le Mac sortira donc rouge, pour un nombre.
- **Correction** :
  - mettre `{ webkit: 14, chromium: 15 }` dans le commit de fusion, et lancer l'essai à blanc dans Chromium avant de pousser ;
  - ajouter une ligne en tête de `coupure.test.ts` et de `pages.test.ts` : « un test ajouté ou retiré : mettre à jour `FICHIERS` dans `passe-webkit.ts` » ;
  - allonger le message : « 15 tests au lieu de 6 : si c'est voulu, mettre à jour `FICHIERS` dans passe-webkit.ts ».

### 2. Le nombre de WebKit ne se vérifie que sur le Mac
- **Gravité** : faible.
- **Lieu** : `FICHIERS`, champ `webkit`.
- **Ce que j'ai vu** : l'essai à blanc ne vérifie que le nombre de Chromium. Un 14 mal déduit coûte un passage sur le Mac.
- **Correction** : aucune dans le code. Le dire dans le commentaire de `FICHIERS` : « le nombre de WebKit est celui de Chromium moins les tests réservés à Chromium ».

### 3. La passe arrêtée par un signal laisse ses processus en vie
- **Gravité** : faible. Sans effet sur GitHub, qui nettoie la machine.
- **Lieu** : `passe-webkit.ts`, fin du fichier ; `arreterLesRestes` n'est appelé qu'après chaque fichier.
- **Ce que j'ai vu** : la passe reçoit le signal d'arrêt pendant `hb`. Elle sort avec le code 143. 34 secondes après, le processus du fichier et son navigateur tournent toujours ; je les ai arrêtés moi-même. Plus personne ne compte leur délai. Le processus 14751 est de cette famille.
- **Correction** : à la réception de `SIGINT` ou `SIGTERM`, appeler `arreterLesRestes`, puis sortir avec le code 1.

### 4. Un petit-enfant qui garde la sortie du fichier bloque la passe, délai et filet compris
- **Gravité** : faible. Aucun des deux vrais fichiers ne lance un tel processus ; Playwright donne ses propres tuyaux au navigateur.
- **Lieu** : `rejouer`, la boucle sur le flux.
- **Ce que j'ai vu** : `n07` lance un `sleep 20` qui hérite de la sortie. Délai de 3 secondes, filet de 2 : la passe a rendu la main au bout de 20,8 secondes, quand le `sleep` a fini. Avec un processus sans fin, elle attendrait les 25 minutes de l'étape, sans ligne « échoué ». Le workflow serait rouge quand même.
- **Correction** : le dire dans l'en-tête, à côté de ce que la passe ne voit pas. Ou une minuterie propre à la passe, qui écrit « échoué » et sort au bout du délai plus le filet.

### 5. « Tout processus qu'il a laissé en vie » promet trop
- **Gravité** : information.
- **Lieu** : en-tête de la passe, ligne 24 ; commentaire d'`arreterLesRestes`.
- **Ce que j'ai vu** : seuls les enfants directs sont arrêtés. Le petit-enfant détaché de `n18` a survécu. C'est le bon choix pour ne toucher à personne d'autre ; c'est le texte qui est trop large.
- **Correction** : écrire « le processus du fichier, s'il vit encore ; pas ce qu'il a lancé lui-même ».

### 6. Un rangement de groupe en échec ne tient qu'à un seul événement
- **Gravité** : information.
- **Lieu** : `rejouer`, lignes 149 à 152.
- **Ce que j'ai vu** : pour `p07`, `c07` et `n05`, les deux résumés disent `success=true` et `failed: 0`. Seul l'événement d'échec du groupe signale la panne. Le nombre attendu ne la rattraperait pas : cet événement ajoute un au compte, donc sans lui le compte tombe juste. Le témoin de fin est la seule garde. Elle tient, puisque la coupure enlève toujours la fin.
- **Correction** : aucune d'obligatoire. Garder cette phrase dans l'en-tête, pour que personne ne retire le témoin en croyant le nombre suffisant.

### 7. La ligne de co-auteur du commit
- **Gravité** : information, déjà dite à la deuxième revue.
- **Lieu** : message du commit `34454b7`.
- **Ce que j'ai vu** : elle porte un nom de modèle qui n'est pas celui que la session impose pour ses commits. Le contenu des deux fichiers n'en porte aucun, et `controle` passe.
- **Correction** : à trancher par l'orchestrateur ; ne pas réécrire l'historique.

## Limites

- Rien n'a tourné dans WebKit ni sur macOS. Tout est mesuré sur Linux, avec Node 22.23.5 ; le workflow fixe 22.24.0.
- Sur macOS, les tuyaux entre processus sont plus petits. Un compte rendu coupé y est peut-être plus fréquent, donc un faux « échoué » aussi. Les vrais fichiers écrivent peu (19 à 27 Ko d'après l'auteur) ; je ne l'ai pas remesuré.
- Je n'ai pas vérifié que le WebKit de Playwright s'arrête seul quand son fichier est tué, comme le fait Chromium ici.
- Je ne sais pas fabriquer un flux coupé au milieu avec sa fin intacte. Je conclus du code de l'outil de test qu'il n'arrive pas, je ne l'ai pas prouvé par essai.
- Le 15 de Chromium vient de la branche `a426f1d` ; je n'ai pas vérifié que c'est bien l'état « après la cinquième revue ».
- Je n'ai pas vérifié que les empreintes des deux actions correspondent aux versions annoncées, ni que la machine `macos-26` existe chez GitHub.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier pour cette revue, limitée à un outil de test.
- Mes écarts, pour être complet :
  - `git merge-tree` a écrit un objet d'arbre non référencé dans le dépôt, pour simuler la fusion. Aucune branche ni aucun fichier ne change.
  - Une de mes commandes a affiché les lignes de commande de navigateurs d'autres sessions. Je n'y ai pas touché.
  - Un essai à moi (`coupure.test.ts` avec WebKit, hors de la passe) est resté bloqué ; j'ai arrêté mes deux processus.
- Le processus 14751 tourne toujours ; je n'y ai pas touché. Il ne reste aucun processus à moi.
- Décisions antérieures touchées : aucune.
