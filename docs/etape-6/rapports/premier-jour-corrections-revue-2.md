# La ligne rouge : corrections de la seconde revue (Front-end)

*23 décembre 2026. Recopié par l'orchestrateur depuis le rapport rendu. Commit `7fd37a8` sur `c8572e4`, branche `worktree-agent-adefecc82404ae7d7`, rien de poussé.*

1. **Constat 1** : `oublierLaFinDEffacement` dans `reglages.js`, `compte.js`, `entree.js` ; `oublierLesFinsDEffacement` (`ecrans.js`) ; appel dans `actualiser` quand `session === 'aucune'`. Sondes A et B devenues tests, plus un test pour l'étape `efface` du défi.
2. **Constat 2** : `titreTenu` (posé au `focusin` d'un titre, remis à faux par `pointerdown`, `keydown`, `click`) ; test de trois choix par `element.click()`.
3. **Constat 3** : correction recommandée ; `oublierLeParcours()` dans `adresseRecue` sans session.
4. **Constat 4** : `abonnementEnvoye` et `vue.message.abonne` à faux à la fin de `rangerJeton` et `changerJeton`.
5. **Constat 5** : quatre gardes `generation` (`creerCercle` ; deux dans `envoyerInvitation` ; `repondre.js`).
6. **Constat 6** : compteur `memoire.jetons` augmenté avant et après l'écriture du trousseau dans `changerJeton`, `rangerJeton`, `oublierJeton`, relu dans `actualiser` ; pas de seconde relecture (elle aurait effacé « C'est effacé. »).
7. **Juridique** : la ligne « Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois. » dans `REGLAGES.n6` (avec le commentaire) et dans `juridique.md` 2.1 ; les cinq autres passages de `juridique.md` réécrits mot pour mot ; test N6 de 67 à 68 lignes ; `/confidentialite` lit la même source.

**Tests** : `tsc` (deux configurations) code 0 ; `controle` code 0 ; interface et règles 143/143 ; sans base 154/154 ; navigateur entier 221/221 (45 suites, 14 nouveaux tests dans `tests/navigateur/session-suivante.test.ts`) ; socle avec base 596/596 ; nouveaux tests et `moi.test.ts` 40/40 trois fois ; captures identiques à l'octet. Contre-épreuves : chaque ligne retirée fait échouer son test (limite : pour le constat 6, retirer une seule des deux augmentations ne se voit pas).

**À savoir** : la correction du constat 3 reste une précaution (aucun chemin actuel n'y mène sans lien neuf ni connexion) ; l'onglet ouvert passe d'une personne à la suivante (pas une donnée) ; « C'est effacé. » des Réglages après un retour au premier plan est laissé tel quel, à voir avec UX après la sortie.
