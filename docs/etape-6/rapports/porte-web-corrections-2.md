# Porte web : seconde série de corrections (Front-end)

*23 décembre 2026. Recopié par l'orchestrateur depuis le rapport rendu. Commit `8d66f77` sur `a3c8d26`, branche `worktree-agent-af0b18a1040e285f5`, deux lignes de fin, rien de poussé. Répond à `rapports/porte-web-revue-corrections.md`.*

1. **Le test du repli voit maintenant le réglage remis à faux** (`jeu/tests/socle/porte-web-eteinte.test.ts`). La demande proposée par la revue (`OPTIONS /api/etat` avec `elenchos-porte`) répond 403 réglage allumé comme éteint : elle ne départage rien, elle est remplacée, et le test le dit en commentaire. Trois demandes qui ne tiennent qu'au réglage, attendues comme réglage éteint : `GET /api/etat` sans Origin avec `sec-fetch-site: same-origin` → 403 ; `GET /api/etat` depuis l'application avec `Elenchos-Porte: web` → 200 ; `POST /api/abonnement/web` → 404. Sonde : sans la ligne `config = { ...config, voieWeb: false, vapid: null }` (`principal.ts:194`), le test échoue avec `[200, 400, 400]` au lieu de `[403, 200, 404]` ; ligne remise, `git diff` vide sur `principal.ts`.
2. **Guide, limite 13** : « 2 connexions, pour 16 envois en parallèle ».
3. **Guide, puce sur D-094**, mot pour mot : « Aucun mot affiché ne reste dans l'application. Il y reste des commentaires et des noms de code qui nomment Chrome ou Android, jamais montrés. » C'est aussi la formule juste pour le constat 6 du rapport précédent.
4. **`jeu/public/textes/web.js`** : l'en-tête dit que `tsc` ne voit pas une lecture sans garde, puis « Toute lecture hors de `g.web` casse l'écran sur iPhone. » Seul ce fichier de `jeu/public/` est touché, par ce commentaire seul.
5. **Dossiers temporaires** : `avecDossierWebDeTest` (`aides-porte-web.ts`) crée, monte la porte, efface ; il remplace les trois emplois de `porte-web-sans-base.test.ts` ; `porte-web.test.ts` efface le sien. Zéro dossier nouveau après les tests. Les 77 dossiers laissés par les passages d'avant ne sont pas effacés.

**Vérifications, toutes en code 0** : `tsc` (deux configurations) ; `controle` OK ; tests de la porte avec base 119/119 ; tests de la porte dans Chromium 22/22 ; `npm run build` 177/177. Base jetable arrêtée et effacée.
