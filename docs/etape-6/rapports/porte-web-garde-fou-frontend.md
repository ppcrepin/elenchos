# Porte web : le garde-fou corrigé (Front-end)

*23 décembre 2026. Recopié par l'orchestrateur depuis le rapport rendu. Commit `974d0d6` sur `fcf1f6e`, branche `worktree-agent-af0b18a1040e285f5`, rien de poussé.*

1. **Garde-fou** (constats 1 et 2 de la revue, avis d'UX suivi à la lettre) : le jeu ne ferme plus. Marque `elenchos.message-impossible` posée d'abord (elle ne porte que la version de la page), abonnement retiré sans attente (5 s au plus, `retirerAbonnement`), rien envoyé au serveur ; le bloc du message et les Réglages montrent la phrase d'UX ; si le stockage refuse, la même phrase, le temps de la page. Version suivante : le serveur écrit `<meta name="elenchos-version-web">`, empreinte de `index.html` et des fichiers servis (`versionDeLaPorte`, `src/serveur/porte-web.ts`) ; un essai par version. « Me déconnecter » et « Tout effacer » retirent la marque (`desabonner`).
2. **`WEB.horsDeChrome`** : `sansMessage` retiré ; la phrase devient `WEB.message.impossible` ; type, `socle.js`, commentaires, `natif-web.js`, `CONTRAT.md` (C1, C2) mis à jour ; les quatre autres textes inchangés.
3. **Tests** : cinq tests remplacent l'ancien (toucher avec retrait qui ne répond jamais : phrase en moins de 3 s ; stockage refusé ; accord déjà donné, réouvertures, version suivante, « Tout effacer » ; version suivante chez Google ; jeu entier jouable) ; un test serveur sur la version.
4. Constats 5 et 6 faits.
5. **Guide** : alignements d'UX ; message au père et cinq questions mot pour mot ; limite 11 retirée ; D-099 point 2 cité comme modifié.
6. **Règle 0** : fichiers de `jeu/public/` touchés : `app.js` (`abonnerLeNavigateur`, navigateur seul), `ecrans/repondre.js` et `ecrans/reglages.js` (une branche `g.web` chacun), `ecrans/socle.js`, `ecrans/type.js` (types).

**Vérifications** : `tsc` et `controle` code 0 ; suite navigateur de la porte 78/78 ; iPhone `repondre.test.ts` 20/20, `reglages.test.ts` 20/20 ; suite entière 229/229 ; serveur avec base 172/172 ; `npm run build` 179/179. Contre-épreuves : chaque test échoue sans sa ligne, règle 0 comprise.

**Limite** : vu dans Chromium seulement, avec un faux service d'envoi ; l'adresse réelle chez Google reste écrite de mémoire.
