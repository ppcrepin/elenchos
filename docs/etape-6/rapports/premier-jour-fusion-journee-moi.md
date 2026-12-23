# Ta journée et Moi, réunis : corrections et fusion (Front-end)

*23 décembre 2026. Résumé en français par l'orchestrateur du rapport rendu (le script de recopie n'a pas trouvé son titre). Branche `worktree-agent-adefecc82404ae7d7`, dernier commit `7808e7f`, rien de poussé. Les commits de l'auteur portent les deux lignes de fin ; celui de la branche Moi (`fcf6d7d`) n'en a pas, et n'a pas été réécrit.*

## Commits, dans l'ordre
- `62882a4` : corrections de la revue de « Ta journée » (constats 1, 2, 4 à 7, 9a, 10), et mots d'UX sur la page d'invitation (TestFlight).
- `03f7141` : fusion `--no-ff` de « Moi, réduit » (`fcf6d7d`), les deux côtés gardés.
- `790d30c` : phrase de VoiceOver pour la barre ; texte A de Juridique dans « Qui, durée, droits ».
- `7de1dd6` : captures, dont `moi-portrait-depuis-lien.png`.
- `6d65837` : corrections de la revue de Moi (constats 1 à 4 et 6 à 12), et mots d'UX pour VoiceOver sur les curseurs.
- `7808e7f` : une ligne d'avis vide ne pousse plus le portrait vers le bas ; captures de la variante « touches » refaites.

## Conflits de fusion
- `jeu/public/style.css` : deux blocs ajoutés en fin de fichier ; les deux gardés (« Ta journée », puis Moi).
- `jeu/tests/navigateur/harnais.ts` : deux options `echelle` ; une seule gardée (celle de Moi), avec `ecran` et `remplacer`.
- `textes.js` fusionné sans conflit.

## Corrections de la revue de Moi
- **Constat 1 (ligne rouge)** : quand l'état relu n'est plus un compte, ou que le jeton change, l'application oublie l'ancienne session : mémoires d'Aujourd'hui, du Cercle, de Moi et des Réglages vidées ; une lecture partie pour l'ancienne session ne range rien pour la suivante. Une sonde le prouve : sans la correction, le nouveau test montre le pseudo et les curseurs de Thomas à la personne suivante.
- **Constat 2** : en erreur ou hors ligne, l'en-tête et « ⚙ Réglages » restent, et les Réglages s'ouvrent.
- **Constat 3** : la barre pleine n'est notée vue qu'une fois dessinée, et seulement après `note: true` ; une relecture ne remplace jamais une barre pleine affichée ; elle disparaît quand on quitte l'onglet.
- **Constat 4** : texte A de Juridique dans `docs/etape-6/sortie/juridique.md` (2.1) et au-dessus de `n6`.
- **Constat 6** : VoiceOver lit chaque curseur avec son état, mots d'UX exacts (« Sécurité ou Liberté : encore flou, plutôt vers Liberté ») ; dans Moi, au bilan d'entrée et à l'écran du dimanche.
- **Constat 7** : l'écran d'attente a le titre « Moi », et VoiceOver y reprend la lecture.
- **Constat 8** : après « Tout effacer », le portrait quitte la mémoire dès que l'effacement a réussi.
- **Constat 9** : pseudo changé visible au retour des Réglages ; avis hors ligne sous le pseudo ; variante « touches » sans tension touchée : les huit curseurs.
- **Constat 10** : le test attend que « Continuer » soit actif avant de cliquer.
- **Constat 12** : la même phrase sous la barre dans les deux variantes.
- **Mots d'UX pour VoiceOver** : barre pleine en `aria-hidden` ; `barreLuePleine` et `pasEncoreFormeCourte` retirés.
- **Tests ajoutés (constat 11)** : navigateur (erreur et hors-ligne de Moi ; mémoire vidée après « Me déconnecter », « Tout effacer » et une session perdue hors des Réglages ; barre pleine lue Réglages ouverts ; échec puis reprise de `POST /api/vu` ; noms lus par VoiceOver ; focus sur le titre) ; socle (compte sans réponse ; texte retiré des portraits ; réponse illisible qui donne `erreur_serveur` sans pseudo ni identifiant au journal).

## Résultats (code final)

| Contrôle | Résultat |
|---|---|
| `tsc`, deux configurations | OK |
| `controle` | code 0, « Contrôle : OK » |
| Suite du navigateur, base jetable | 203/203, 38 suites |
| Socle (`IGNORER_HORAIRES=oui`) | 596/596, 70 suites |
| Interface et règles | 143/143, « 0 mots encore à écrire » |
| Tests relancés après la dernière retouche | 76/76 |
| Captures | « aucun défaut » ; seules `moi-touches*.png` ont changé |

Base jetable arrêtée et effacée.

## Notes
- Au-delà du brief : la même purge couvre la mémoire du Cercle (cercles, cercle choisi, sous-écrans, miroir, bandeau « créé »), avec une garde par numéro de lecture ; les Réglages aussi.
- À dire à Juridique : la branche écrit pour la première fois la ligne `vu` / `barre_pleine`.
- L'écran 4.3 (deux marques) n'est pas couvert par la règle de VoiceOver.
- Page `/` : « cette invitation » se lit mal pour un visiteur sans invitation ; gardé tel quel. Le relecteur d'Apple verra la phrase sur TestFlight tant que le lien App Store n'est pas posé.
- Outil de la vidéo : sélecteur fixé à `.hote .frise` (`jeu/outils/video/scenario.js`).
- Non testé : un changement de session sur Aujourd'hui même.
- Rien vu sur un vrai iPhone ni avec VoiceOver réel.
