# Revue de code : Ta journée et Moi réunis

*23 décembre 2026. Revue sur le modèle de relecture, recopiée par l'orchestrateur depuis le rapport rendu (le script de recopie n'a pas trouvé son titre). Branche `worktree-agent-adefecc82404ae7d7`, de `c6c7bc6` à `7808e7f` ; le commit `167296a` (mots des pages d'invitation) est arrivé après les passages et n'est pas relu ici. Chemins relatifs à `jeu/`. Aucun fichier modifié, rien poussé, `a-ne-pas-ouvrir/` non ouvert.*

**Verdict : OK avec corrections.** La fusion est propre et les constats des deux revues sont réglés, sauf deux : la ligne rouge (constat 1) et le focus de VoiceOver (constat 2).

**Bloque la fabrication de demain : le constat 1, et lui seul.** Deux sondes dans Chromium montrent des données de l'ancien compte à la personne suivante. Le défaut est antérieur à la branche, mais la purge de la branche ne le couvre pas.

## Contrôles

| Contrôle | Résultat |
|---|---|
| `tsc`, deux configurations | code 0 |
| `controle` | code 0, « Contrôle : OK » |
| Sans base (`*-sans-base`, interface, règles) | 297/297, « 0 mots encore à écrire » |
| Navigateur, base jetable, premier passage | 202/203 (constat 2) |
| Navigateur, second passage | 203/203 |
| `tests/navigateur/moi.test.ts` seul, huit passages | 4 échecs sur 8, toujours le même test |
| `tests/socle/moi.test.ts`, avec la base | 22/22 |

Base jetable arrêtée et effacée. Socle complet avec base non relancé. Sondes : `revue-sonde.test.ts` et `revue-sonde-focus.test.ts` (dossier de travail de la session).

## Constats

1. **La purge oublie Répondre, la révélation et Deviner : l'ancien compte se voit chez le suivant. À corriger avant la fabrication (ligne rouge).** `public/ecrans.js` l. 72 ; `public/ecrans/repondre.js` l. 78 et 134 ; `public/ecrans/revelation.js` l. 79, 148 et 209 ; `public/ecrans/deviner.js` l. 51.
   - (a) Un joueur choisit un avis sans valider, se déconnecte ; le suivant se connecte le même jour sur le même iPhone et trouve l'avis déjà choisi (gardé par identifiant de texte, le même pour tous).
   - (b) Un joueur a la révélation ouverte, sa session tombe ; le suivant se connecte et voit cette révélation (`revelationPrendLaMain()` reste vrai, l'état vaut `chargee`).
   - Restes non sondés : `memoire.enAttente` de Répondre (une réponse partie sans retour repartirait sous le jeton suivant) ; `memoire.rendu` de Deviner et la lecture en vol de `GET /api/revelation`, sans garde.
   - Correction : exporter `oublierRepondre()`, `oublierLaRevelation()` (avec un numéro de génération relu après chaque `await`) et `oublierDeviner()`, les appeler dans `oublierLaSession` ; ajouter les deux sondes comme tests.
2. **La reprise de VoiceOver sur le titre « Moi » ne tient pas ; test intermittent. Mineur pour le joueur.** `public/ecrans/moi.js` l. 192-200, `public/app.js` l. 87-97, `tests/navigateur/moi.test.ts` l. 541. Le dessin qui suit `GET /api/reglages` remplace l'écran et le focus retombe sur `body`. Correction : dans `rendre()`, redonner le focus au nouveau titre si l'ancien l'avait ; retarder `GET /api/reglages` de 200 ms dans le test.
3. **Une session perdue laisse l'onglet Moi sur le sous-écran d'avant. Mineur, aucune donnée montrée.** `public/ecrans/reglages.js` l. 101 : `if (memoire.ou !== 'efface') memoire.ou = 'moi'`.
4. **Ordre dans `changerJeton`. Mineur, théorique.** `public/app.js` l. 255-258 : rappeler `oublierLaSession()` après `client.changerJeton(jeton)`.
5. **`docs/etape-6/sortie/juridique.md` : passages périmés non signalés. Documentation.** L. 62, tableau 2.2 et question de test parlent encore de « l'écran du portrait » au futur. À transmettre à Juridique : la branche écrit pour la première fois la ligne `vu` / `barre_pleine`, que « Ce qui est gardé » de N6 ne cite pas.

## Vérifié, et qui tient
- **La purge, là où elle existe** : à chaque jeton rangé ou oublié et à chaque état relu qui n'est plus un compte ; lectures en vol gardées pour Moi, Réglages, Le Cercle, `POST /api/vu` et Aujourd'hui ; mémoire vidée dès le succès de « Tout effacer ».
- **La fusion** : toute ligne ajoutée de chaque côté se retrouve dans `03f7141` ; dans `harnais.ts`, une seule façon d'appliquer `echelle` gardée, qui fait la même chose.
- **Revue de « Ta journée »** : constats 1 à 7, 9a et 10 réglés et testés (le 8 n'était pas à traiter ici).
- **Revue de Moi** : constats 2, 3, 4, 6, 8, 9, 10 et 12 réglés et testés ; le 1 pour Moi et Réglages seulement ; le 7 non (constat 2).
- **Aucune marque `A_ECRIRE`** dans les mots.
- **VoiceOver** : la règle des états suit les mots d'UX à la lettre ; barre pleine en `aria-hidden`. Rien écouté sur un vrai iPhone.
- **Texte A de Juridique** mot pour mot dans `public/textes/reglages.js`, `juridique.md` (2.1) et sur `/confidentialite`.
- **Serveur** : `GET /api/moi` ne lit que le joueur de la session.
