<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure : corrections de la troisième revue

Les constats 1 et 2 de la troisième revue sont corrigés, chacun avec ses contre-épreuves, et toutes les vérifications demandées passent. Le travail est sur la branche `worktree-agent-a34609761a0e70fdb`, dans `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. La tête est `4cf8924` et l'arbre est propre. Je n'ai rien fusionné ni poussé.

Le rapport de revue n'existait pas encore quand votre message est arrivé. J'ai commencé avec les sorties d'essai de la revue, puis je l'ai lu en entier dès qu'il est apparu, avant d'écrire le code.

## Commits, depuis `27715ff`

- `1335f95` : le code et les tests des constats 1 et 2.
- `4cf8924` : le contrat, partie 13, « Les délais », et DECISIONS-TECHNIQUES, partie 7.

## Constat 1 : une échéance d'ensemble par geste

Le changement est dans `jeu/src/serveur/coupure.ts`.

- **L'échéance** : 8 secondes (`DELAI_GESTE_COUPURE_MS`), prises à l'arrivée du geste dans `traiter`. L'attente dans la file compte.
- **L'attente d'une connexion du pool compte aussi.** Elle est bornée au temps qui reste. Une connexion arrivée trop tard est rendue au pool dès qu'elle arrive.
- **Si l'échéance est passée avant `COMMIT`** : le geste lève et la connexion est fermée, donc rien n'est validé.
- **Un geste validé avant l'échéance** répond en 5 secondes au plus. 8 + 5 restent sous les 15 secondes de la page.
- **Pour les tests**, l'échéance s'abaisse par `delaiGesteMs`.
- **Le contrat dit maintenant** qu'un geste donné pour échoué ne s'applique pas ensuite, sauf dans un cas : la base valide, puis sa réponse se perd.

## Constat 2 : la relecture après un échec

- Une relecture ne suit plus que l'échec de l'écriture. L'échec de la lecture ou un faux jeton n'en demandent plus.
- Une seule relecture attend son tour à la fois.

## Constat 3

Rien n'a changé, comme demandé.

## Tests sans base, et contre-épreuves

J'ai ajouté deux tests dans `coupure-sans-base.test.ts`. Pour chaque contre-épreuve, la correction est retirée seule dans une copie, puis remise.

| Correction retirée | Résultat |
|---|---|
| L'échéance | Le geste lent (100 ms par aller-retour, échéance à 350 ms) est validé : le test échoue |
| La borne sur la connexion | Le geste ne finit jamais : Node annule le test, et le reste du fichier avec |
| Le tri des échecs (l'ancienne relecture après tout échec) | 61 requêtes au lieu de 31, avec 30 faux « couper » sur une base en panne |
| « Une seule à la fois » | 11 lectures au lieu de 7, avec 5 gestes dont l'écriture échoue |

Les tests vérifient aussi deux choses :
- un geste arrivé derrière une lecture qui tarde échoue à l'échéance ;
- une connexion arrivée trop tard est rendue intacte au pool.

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc` serveur | code 0 |
| `tsc` interface | code 0 |
| `controle` | OK |
| `build` | 201/201 |
| Socle `coupure`, `coupure-sans-base`, `planificateur`, `planificateur-sans-base` | 46/46 |
| `tests/navigateur/coupure.test.ts` | 6/6 |

Le socle a tourné sur une base jetable PostgreSQL 16, dans `/tmp/pg-backend-coupure-3`, port 54977. Elle est arrêtée et effacée ; le port est libre.

## Limites

- Le constat 1 n'est essayé que sur une fausse base ralentie, pas sur une vraie base lente.
- La relecture après une validation dont la réponse se perd reste la seule exception au « un geste donné pour échoué ne s'applique pas ensuite ».
- Je n'ai pas relancé le socle complet ni la suite navigateur complète.

Les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` : les fichiers `backend-r3-*.txt` (par exemple `backend-r3-final-socle.txt`), et les contre-épreuves dans `backend-r3-contre-*.txt`.
