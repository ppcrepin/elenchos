# Le registre des entrées lié au serveur (C21, sans premier jour) : en attente

*28 décembre 2026. Le code de Back-end vit sur une branche locale qui n'est pas poussée ; le conteneur est jetable. Ses cinq commits sont gardés ici sous forme de correctifs, **sans être appliqués** : ils attendent la fin de la relecture d'Apple (D-181 point 6, D-102 point 2, D-163). Décision : D-185. Revues : `rapports/c21-registre-sans-premier-jour-revue-de-code.md` à `-revue-de-code-4.md` (prête à fusionner après la relecture d'Apple).*

- Base : `2030cbb0` (D-184). Dernier commit : `66547e99`.
- Pour les appliquer plus tard : `git am docs/etape-6/attente/registre-sans-premier-jour/*.patch`, sur une branche à part, puis les contrôles (tsc, contrôle, tests sans base et avec base).
- Migration : non.
