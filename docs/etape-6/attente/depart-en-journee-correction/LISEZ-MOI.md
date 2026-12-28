# La correction du départ en journée (D-187) : en attente

*28 décembre 2026. Le code de Back-end vit sur une branche locale qui n'est pas poussée ; ses cinq commits sont gardés ici sous forme de correctifs, **sans être appliqués** : ils attendent la fin de la relecture d'Apple, une revue de code, et la réponse du porteur sur le jour d'une entrée (D-187 point 8). Rapport : `rapports/depart-en-journee-correction-construite.md`.*

- Base : `68d25a86`. Dernier commit : `055c670f` (les deux derniers correctifs, 0006 et 0007, sont les corrections de la revue de code : `rapports/depart-en-journee-corrections-revue.md`). Le premier correctif est le test rouge (le même que `attente/depart-en-journee-test/`, qu'il remplace).
- **Migration : oui** (0023, `place_du_jour` ; le brouillon de la raison écrite passe à 0024). `0015-departs.sql` ne change pas.
- Pour les appliquer plus tard : `git am docs/etape-6/attente/depart-en-journee-correction/*.patch`, sur une branche à part, puis les contrôles (tsc, contrôle, tests sans base et avec base).
