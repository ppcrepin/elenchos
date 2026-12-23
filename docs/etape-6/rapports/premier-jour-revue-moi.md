# Revue de code : Moi, réduit

*23 décembre 2026. Revue sur le modèle de relecture (D-071) de la branche `worktree-agent-a6fff4d72242da6ce` (commit fcf6d7d). Recopié par l'orchestrateur depuis le rapport rendu (le script de recopie n'a pas trouvé son titre). Chemins relatifs à `jeu/`.*

**Verdict : OK avec corrections.** Le serveur est propre : aucune fuite, et le bilan d'entrée rend la même chose qu'avant. Les corrections sont dans l'écran : quatre « à corriger », dont une touche la ligne rouge des données (constat 1). Rien n'empêche de montrer la maquette au porteur. Les constats 1 à 4 sont à traiter avant la mise en ligne. La marque `A_ECRIRE` (constat 5) bloque la fabrication pour TestFlight.

## Ce qui a été lancé

| Contrôle | Résultat |
|---|---|
| `tsc` (deux projets) puis `npm run -s controle` | Code 0, « Contrôle : OK » |
| Les quatre fichiers du navigateur, ensemble | 60 sur 61 au premier passage, puis 61 sur 61 deux fois (constat 10) |
| Socle complet, PostgreSQL 16 jetable | 590 sur 590, dont les 16 de Moi ; base arrêtée, dossier effacé |
| Trois sondes dans Chromium, avec le harnais | Elles reproduisent les constats 1, 2 et 3 |

## Ce qui est vérifié et tient

- **Rien d'un autre joueur.** Curseurs et barre viennent de `reponse WHERE joueur_id = session`, déchiffrées avec la clé du joueur. Les tempéraments sont filtrés par `t.joueur_id = $1 OR m.joueur_id = $1` ; le test « Léa » le prouve.
- **Joueur provisoire** : `etape_incorrecte` (409) ; sans session, `non_connecte`. Testé.
- **Lecture sans écriture** : `GET /api/moi` n'écrit rien (base photographiée avant et après). Le journal ne porte que la route, le statut et la durée.
- **L'objet vu `barre_pleine`** : réservé à un compte à barre pleine sans cercle ; idempotent (index `vu_une_fois`, `ON CONFLICT DO NOTHING`) ; part avec le compte ; figure dans « Emporter mes données » (`emporter.ts`, lignes 215 et 317).
- **Bilan d'entrée** : code déplacé identique ligne pour ligne ; tests d'entrée du socle inchangés et verts. Nuance sans effet : `cleReponses()` est évaluée même sans réponse.

## Constats

1. **Le portrait de l'ancien compte s'affiche au compte suivant — à corriger (ligne rouge).** `public/ecrans/moi.js` l. 68 et 176 ; `public/ecrans/reglages.js` l. 95. La mémoire de Moi n'est vidée que par `oublier()` des Réglages. Une session perdue autrement (échue, effacée ailleurs, `non_connecte` vu par Aujourd'hui) ne vide rien : la personne suivante sur le même iPhone voit le pseudo et les curseurs du précédent. Correction : vider `memoire.moi` (et `memoire.reglages`, même défaut ancien) dès que `etat.session !== 'compte'`.
2. **Si `GET /api/moi` échoue, plus aucun chemin vers les Réglages — à corriger.** `public/ecrans/moi.js` l. 177. Une réponse illisible fait répondre 500 à chaque ouverture ; « Tout effacer », « Me déconnecter » et « Qui, durée, droits » deviennent inaccessibles. Correction : en erreur, dessiner l'en-tête avec « ⚙ Réglages », ou replier sur l'écran d'avant ; ajouter un test.
3. **La barre pleine peut être notée vue sans avoir été vue — à corriger.** `public/ecrans/moi.js` l. 93 à 97. `POST /api/vu` part dès la réponse, même si un sous-écran des Réglages est affiché ; deux `actualiser()` rapprochés la font clignoter ; `barreNotee` passe à vrai avant le succès de l'envoi. Correction : noter vue quand la ligne `barre_pleine` est vraiment dessinée ; `barreNotee` vrai seulement après `note: true` ; ne pas remplacer une barre pleine affichée par la relecture.
4. **« Qui, durée, droits » dit une chose fausse — à corriger avant la mise en ligne.** `public/textes/reglages.js` l. 175 (et la page publique `/confidentialite`) : « le reste arrive à l'écran avec une mise à jour ». Poser le texte A de Juridique, mettre à jour `sortie/juridique.md` (2.1) et le commentaire au-dessus de `n6`. À dire à Juridique : la branche écrit pour la première fois la ligne `vu` / `barre_pleine`.
5. **La marque `A_ECRIRE`** (`public/textes/moi.js` l. 18, `MOI.portrait.barreLue`) : VoiceOver lit « A_ECRIRE, image ». Bloquant pour la fabrication, pas pour la maquette. Mot à écrire par UX, sans chiffre (D-026).
6. **VoiceOver ne dit rien de la position des curseurs — à corriger avant la sortie (mots d'UX).** `public/composants.js` l. 270 ; `public/textes/commun.js` l. 65. Chaque curseur est une image nommée « Sécurité ou Liberté », sans état. Correction : une lecture par état (« encore flou », « plutôt vers Liberté », « net, vers Liberté »).
7. **VoiceOver perd sa place à la première ouverture — mineur.** `public/app.js` l. 92 à 97 ; l'écran d'attente de Moi n'a pas de titre. Mettre le titre « Moi » dans l'attente, ou reprendre la lecture sur le titre.
8. **Après « Tout effacer », le portrait reste en mémoire jusqu'à « Fermer » — mineur.** `public/ecrans/reglages.js` l. 264. Appeler les fonctions de `oublierAussi` dès que l'effacement a réussi.
9. **Petits écarts — mineur.** Pseudo en retard au retour des Réglages si une lecture est en cours ; avis hors ligne sous les huit curseurs (sous le bas de l'écran sur iPhone SE) ; variante « touches » sans tension touchée (cas improbable).
10. **Test intermittent — mineur.** `tests/navigateur/entree.test.ts` l. 463 : 2 échecs sur 15 sur la branche, 0 sur 8 sur la base. Cause probable : clic sur « Continuer » pendant `vue.occupe`. Attendre que le bouton soit actif.
11. **Ce que les tests ne prouvent pas.** Navigateur : erreur de `GET /api/moi` autre que `introuvable`, hors-ligne, mémoire vidée après déconnexion ou effacement, session perdue hors des Réglages, barre pleine lue depuis un sous-écran, échec de `POST /api/vu`. Socle : texte retiré des portraits (règle 20), compte sans réponse. Journal : le cas « réponse illisible ».
12. **À faire valider, pas des défauts.** Un texte retiré laisse sa tension « touchée » (règle pour Game design et le porteur). La phrase sous la barre change avec la variante, alors que la synthèse retient la même dans les deux cas (désaccord 5). Le pointillé et l'absence du rond à initiale s'écartent du dessin de la Direction artistique (à lui faire confirmer). Le commit ne porte pas les lignes d'attribution.

## Accessibilité, le reste

Rien vu sur un vrai iPhone ni avec VoiceOver réel. « ⚙ Réglages » : roue cachée à VoiceOver, zone de 44 px, tient sur iPhone SE. La barre n'est ni `progressbar` ni `<progress>`, comme demandé. Thème sombre et iPhone SE regardés : les huit curseurs tiennent tout juste sur SE, contrastes corrects.
