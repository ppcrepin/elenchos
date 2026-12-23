# Intégration 1 : le correctif de l'entrée fusionné

*Recopié par l'orchestrateur, d'après le rapport de l'intégrateur. Les chemins de la machine sont retirés.*

La porte est franchie : trois passages complets de la suite du navigateur, chacun à 390 sur 390, sans aucun échec. Le test `entree.test.ts:437` a passé chaque fois.

La branche `integration-1-porte-web` a pour tête `69591f4`. Rien n'est poussé ; la branche de travail et `main` ne sont pas touchées.

## Les deux commits

- **`9891558`, la fusion du correctif de l'entrée** (`worktree-agent-aebf3f674d0e4a042`, tête `9a93518`, avec ses trois commits `d1ca7ec`, `a951261` et `9a93518`) :
  - aucun conflit, l'historique n'est pas réécrit ;
  - `compte.js` est changé des deux côtés, mais à des endroits séparés ;
  - `finirRejoindre` appelle maintenant `g.oublierLien()`, et cette fonction est restée la même (`memoire.lien = null`).
- **`69591f4`, le commentaire de `coupure.test.ts`, dans un commit à part.** Il dit maintenant : « une fonction n'est lue qu'une fois, au premier essai, que la page laisse passer ».

## Les vérifications, sur `69591f4`

| Vérification | Résultat |
|---|---|
| tsc, serveur et interface | 0 erreur |
| `controle` | « Contrôle : OK », code de retour 0, lu directement |
| `build` | 201 sur 201 |
| socle, dans les deux modes (rôles et repli) | 689 sur 689 |
| interface | 43 sur 43 |
| navigateur, passage 1 | 390 sur 390 |
| navigateur, passage 2 | 390 sur 390 |
| navigateur, passage 3 (machine chargée) | 390 sur 390 |
| passe WebKit, essai à blanc dans Chromium | réussi, 33 tests |

Il y a 390 tests au lieu de 389 : le correctif ajoute celui de l'obstacle de Rejoindre. Les deux tests du joueur inscrit ont réussi aux trois passages.

## État laissé

- La base jetable de l'intégration 1 reste en marche (port 55111), pour la suite.
- La branche d'intégration porte la branche de travail jusqu'à `b0efb99` ; les commits suivants de la branche de travail ne sont que de la documentation.
