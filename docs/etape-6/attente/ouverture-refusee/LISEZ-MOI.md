# Une ouverture de manche refusée : en attente

*28 décembre 2026. Correction de l'interface (`public/ecrans/deviner.js`, une ligne) et deux tests du navigateur, sur une branche locale non poussée ; gardés ici, **sans être appliqués** : le changement ne part qu'avec une nouvelle fabrication de l'application, après la relecture d'Apple. Rapport : `rapports/ouverture-refusee-defaut-et-correction.md`.*

- Base : `e942694d`. Commits : `43d3d28c`, puis `bb446dba` (corrections de la revue : `rapports/ouverture-refusee-corrections-revue.md`), puis `97c86d8f` (un test seul : Répondre redevient accessible, `rapports/ouverture-refusee-repondre-accessible.md`), puis `9ac77636` (trois tests du geste qui débloque) et `8bfb9f80` (la correction de la seconde revue ; `rapports/ouverture-refusee-geste-et-seconde-correction.md`). Peut partir dès lundi 28 au matin si le porteur le choisit (D-188).
- Défaut du jeu en ligne : une ouverture refusée (`etape_incorrecte`) laisse Deviner vide pour la journée si la manche revient. Un troisième cas, côté serveur (Aujourd'hui calcule sans les curseurs des auteurs, l'ouverture avec), reste à Back-end.
- Pour l'appliquer plus tard : `git am docs/etape-6/attente/ouverture-refusee/*.patch`, sur une branche à part, puis `node --test --test-concurrency=1 tests/navigateur/deviner.test.ts`.
