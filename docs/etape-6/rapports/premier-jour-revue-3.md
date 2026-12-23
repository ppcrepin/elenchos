# Revue de code : les corrections de la seconde revue

*23 décembre 2026. Revue sur le modèle de relecture, recopiée et résumée par l'orchestrateur (l'outil de copie a échoué). Objet : `git diff c8572e4..7fd37a8`, worktree `agent-adefecc82404ae7d7`.*

**Verdict : OK. Ne bloque pas la fabrication de demain.** Les six constats sont corrigés, la ligne de N6 est à sa place, aucune correction ne casse le parcours d'une même personne.

Vérifications : constats 1 à 6 corrigés (lignes citées dans `public/app.js`, `public/ecrans.js`, `reglages.js`, `compte.js`, `entree.js`, `cercles.js`, `repondre.js`) ; quatre sondes sur `7fd37a8` et `c8572e4` (« C'est effacé. » puis « Fermer » ; défi avec un état relu qui tarde ; VoiceOver : le titre ne reprend plus la main après un choix ; abonnement de 18h) ; N6 mot pour mot dans `public/textes/reglages.js` l. 192, dans `juridique.md` l. 156 et sur `/confidentialite` (fabriquée, statut 200) ; huit contre-épreuves, chacune fait échouer le test attendu et lui seul ; rien d'autre ne change sur iPhone.

Constats mineurs, aucun ne bloque :
1. Un abonnement de l'ancienne session peut encore marquer la nouvelle, dans une fenêtre très étroite (`public/app.js` l. 268-284) : pas de message de 18h jusqu'à la prochaine ouverture à froid ; aucune fuite. Correction après la sortie : relire `memoire.jetons` dans `abonner` après l'attente.
2. Constat 6 : une seule des deux augmentations suffit aux tests ; le code est juste, la preuve incomplète.
3. « C'est effacé. » des Réglages n'est pas annoncé par VoiceOver ; ancien, hors du diff ; à voir avec UX après la sortie.

Tests : `tsc` (deux configurations) code 0 ; `controle` code 0 ; sans base 297/297 ; navigateur 221/221 (45 suites) ; base jetable arrêtée et effacée.
