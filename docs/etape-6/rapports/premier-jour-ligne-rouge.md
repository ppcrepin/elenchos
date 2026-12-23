# Ta journée et Moi : la ligne rouge refermée (Front-end)

*23 décembre 2026. Résumé en français par l'orchestrateur du rapport rendu. Branche `worktree-agent-adefecc82404ae7d7`, nouveau commit `c8572e4` par-dessus `167296a`, deux lignes de fin, rien de réécrit ni de poussé. Répond à `premier-jour-revue-fusion.md`.*

**La ligne rouge est refermée.** Au changement de session, le choix, la révélation ouverte et les envois en attente d'un joueur n'atteignent plus le suivant. Les quatre nouveaux tests passent avec la correction et échouent tous les quatre sans elle.

## 1. La ligne rouge
- `oublierRepondre()`, `oublierLaRevelation()` et `oublierDeviner()`, appelés par `oublierLaSession`. Chaque module compte les oublis de session : une lecture ou un geste parti sous l'ancienne session ne range rien ; un renvoi en attente ne part jamais sous la nouvelle (Répondre et Deviner). Même garde après chaque attente de la révélation (`chargerRevelation`, `chargerFiche`).
- Revue des autres modules de `public/` : deux autres endroits pouvaient remettre des données de l'ancien compte, gardés de la même façon. Réglages (interrupteur du message de 18h, compte des gestes, changement de pseudo, fichier « Emporter mes données », blancs de N6) ; Le Cercle (pari du miroir, Inviter). `app.js` : quand la session disparaît sans geste ici, l'abonnement de l'appareil au message de 18h est remis à zéro, comme à la déconnexion.
- Le défi et la création de compte (`entree.js`, `compte.js`) portent le parcours d'une même personne à travers ses changements de jeton : ils sont vidés à une connexion depuis l'accueil, et quand la session disparaît sans geste ici (deux états lus de suite comparés).
- Tests (`tests/navigateur/ta-journee.test.ts`) : les deux sondes du relecteur ; une réponse partie sans retour, jamais renvoyée pour le joueur suivant ; un geste de Deviner parti sans retour, même règle. Sans la correction : 0 sur 4. Les deux fichiers de sonde du relecteur, tels quels : 2 sur 2.

## 2. Focus de VoiceOver
Dans `rendre()`, si le titre avait le focus, le nouveau titre le reprend (tous les écrans ; `attendu` retiré de Moi). Le test retarde `GET /api/reglages` de 200 ms. `moi.test.ts` huit fois : 8 sur 8.

## 3 à 5
- `oublierLeCompte` remet `ou` à « moi », sauf sur l'écran de fin d'effacement.
- `changerJeton`, `rangerJeton` et `oublierJeton` oublient la session avant et après l'écriture du trousseau.
- `docs/etape-6/sortie/juridique.md` : note datée en tête pour Juridique (passages périmés ; première écriture de la ligne `vu` / `barre_pleine`, absente de « Ce qui est gardé »). Aucun mot de Juridique réécrit.

## Résultats

| Contrôle | Résultat |
|---|---|
| `tsc`, deux configurations | OK |
| `controle` | code 0 |
| Sans base | 154/154 |
| Interface et règles | 143/143 |
| Navigateur entier, base jetable | 207/207, 39 suites |
| Captures | « aucun défaut », identiques |

Socle avec base non relancé (aucun code serveur changé depuis 596/596).

## Encore ouvert
- Le défi garde sa mémoire quand il n'y a aucune session (lien ouvert avant la carte d'accord, position choisie, puis une autre personne touche le même lien sur le même iPhone).
- Une connexion par le parcours de compte (`rangerJeton`) ne renvoie pas l'abonnement de l'appareil au message de 18h.
- Rien vu sur un vrai iPhone ni avec VoiceOver réel.
