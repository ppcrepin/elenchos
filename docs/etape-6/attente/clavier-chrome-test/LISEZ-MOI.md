# Le test du clavier de Répondre dans Chrome : en attente

*28 décembre 2026. La correction (le test seul ; `public/` ne change pas) vit sur une branche locale qui n'est pas poussée ; elle est gardée ici sous forme de correctif, **sans être appliquée** : elle n'entre pas dans la version du lundi 28, et attend la fin de la relecture d'Apple. Rapport : `rapports/clavier-chrome-cause-et-correction.md`.*

- Base : `68d25a86`. Commit : `cf2985bb`.
- Pour l'appliquer plus tard : `git am docs/etape-6/attente/clavier-chrome-test/*.patch`, sur une branche à part, puis `node --test --test-concurrency=1 tests/navigateur/repondre.test.ts` plusieurs fois.
