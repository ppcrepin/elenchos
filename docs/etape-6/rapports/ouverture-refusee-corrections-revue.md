<!-- Les corrections de la revue, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture de manche refusée : les corrections de la revue

Les constats 5, 8 et 10 sont traités. Les constats 6 et 7 restent tels quels, comme demandé. Aucun mot à l'écran ne change.

## Constat 5 : les échecs gardés par cercle

**Le changement.** La case `ouvertureRatee` devient une table, `ouverturesRatees`. Elle associe à chaque cercle l'heure de l'Aujourd'hui chargé lors de son dernier échec (`jeu/public/ecrans/deviner.js`) :
- une ouverture qui part ne retire que l'entrée de son propre cercle ;
- `oublierDeviner` vide la table.

**Une table seule ne suffisait pas.** Je l'ai vérifié en la testant sans le point suivant : la relecture qui suit chaque refus compte comme un chargement neuf pour l'autre cercle. Deux cercles refusés tour à tour continuaient donc de se relancer, en boucle.

J'ai donc ajouté ce point : à chaque échec, les cercles déjà freinés sont repoussés eux aussi au chargement suivant. Résultat : au plus une ouverture par chargement et par cercle.

**Le test** (« deux cercles refusés tour à tour… »). Le serveur simulé passe à l'autre cercle à chaque refus :
- au démarrage, exactement deux ouvertures, Famille puis Amis ;
- au retour au premier plan, une seule de plus : Famille ;
- au retour suivant, Amis est accepté et la manche s'ouvre.

Le test échoue avec la case unique de `43d3d28c` et avec la table sans le report. Il passe avec la correction.

## Constat 8 : un test pour la garde de session

**Le test** (« la session change pendant la relecture d'un refus… »). Il se déroule ainsi :
1. La première ouverture est refusée.
2. Pendant la relecture d'Aujourd'hui, le test appelle `oublierDeviner()` dans la page, comme le fait `oublierLaSession`.
3. L'ouverture de la nouvelle session part et ne reçoit pas de réponse.
4. Au retour au premier plan, elle ne doit pas repartir avant son renvoi prévu.

Si l'on retire `&& pour === generation`, l'échec de l'ancienne session efface la marque de la nouvelle, et une troisième ouverture part : le test échoue (3 ouvertures au lieu de 2). Avec la garde, il passe.

Un premier jet de ce test passait aussi sans la garde. Il ne prouvait donc rien : le serveur simulé ouvrait la manche à la deuxième ouverture. Je l'ai corrigé avant de vérifier qu'il échoue bien sans la garde.

**Une nuance à la revue.** Le constat 8 parlait d'une ouverture retardée d'un chargement. Dans les parcours que j'ai suivis, l'effet observable est l'inverse : une ouverture de trop, envoyée pendant que la vraie attend son renvoi. Il faut un départ de session au mauvais moment pour le voir.

## Constat 10 : le chemin complet

Le fichier du serveur lu pour mon premier rapport est `jeu/src/serveur/routes/deviner.ts`.

## Le commit

`bb446dba`, au-dessus de `43d3d28c`, sur la branche `worktree-agent-a7ec140fd0072a6ce`. Rien n'a été poussé ni fusionné. Le message rappelle que le changement ne partira qu'avec une nouvelle fabrication de l'application, après la relecture d'Apple.

## Les contrôles

Lancés depuis `jeu/`, après la dernière modification :

| Contrôle | Résultat |
|---|---|
| Vérification des types (deux configurations) | 0 erreur |
| `npm run -s controle` | « Contrôle : OK » |
| Tests du socle, des règles et de l'interface | 501 sur 501 réussis |
| `tests/navigateur/deviner.test.ts` | 69 sur 69 réussis (67 + 2 nouveaux) |
| `ta-journee` et `aujourdhui-attente` (navigateur) | 99 sur 99 réussis |

Le lien vers `node_modules` a été retiré à la fin.

## Limites

- **La session y est simulée, pas changée pour de vrai.** Le test du constat 8 appelle `oublierDeviner()` directement dans la page, au lieu d'un vrai changement de compte : Aujourd'hui n'est pas oublié en même temps. Il vérifie la garde, pas tout le parcours de changement de session.
- **Le report allonge un peu l'attente.** Quand un cercle a déjà échoué et qu'un autre échoue ensuite, le premier attend un chargement de plus qu'avant. Cela ne crée pas de blocage : tout chargement plus récent le relance.
- **Le test du constat 5 reste un scénario simulé.** Je n'ai pas vérifié que la vraie répartition du serveur peut alterner deux cercles refusés ; la revue le disait aussi.
- **Toujours non testé un par un** (constat 9) : les refus `introuvable`, `non_connecte` et `mise_a_jour_requise` sur l'ouverture.
- **Le troisième cas reste à Back-end** (constat 6) : le serveur refuse l'ouverture toute la journée, et l'écran reste vide.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts
- Sorties des contrôles : (scratchpad) frontend-ouverture-tsc.txt, (scratchpad) frontend-ouverture-controle.txt, (scratchpad) frontend-ouverture-unitaires.txt, (scratchpad) frontend-ouverture-deviner.txt, (scratchpad) frontend-ouverture-autres-navigateur.txt
- Les essais sans correction : (scratchpad) frontend-ouverture-mutant-case.txt (la case unique), (scratchpad) frontend-ouverture-mutant-report.txt (la table sans le report), (scratchpad) frontend-ouverture-mutant-garde.txt (sans la garde de session)
