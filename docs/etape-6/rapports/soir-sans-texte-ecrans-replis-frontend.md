<!-- Front-end, 2 janvier 2027 : le repli des mots d'avant (commit 57192b52), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

- **Commit** : `57192b52`, par-dessus `66e719e5`, dans l'arbre `wt-soir-ecrans`. Rien n'est poussé.
- **Ce qui change** : chaque mot nouveau du soir sans texte lu par un écran est vérifié (`composants.js`, `ecrans/aujourdhui.js`, `ecrans/repondre.js`, `ecrans/revelation.js`). S'il manque, l'écran fait comme si le champ n'était pas là.
- **Là où il y a une phrase d'avant, elle revient** : dans la frise, « Nouveau texte » et « Répondre : fait. » ; à la place de la phrase seule, « Nouveau texte à 18h, dans … » ; sur Répondre, la phrase du premier jour ; sur la fin de la révélation et la fin seule, « Et maintenant, la question d'aujourd'hui. » avec « Jouer ».
- **Là où l'état n'existait pas** (l'annonce, « Rien à répondre… », la ligne sous le compte à rebours) : rien ne s'affiche, comme avant. La carte garde son compte à rebours, jamais une ligne vide ni « undefined ».
- **Test ajouté** : les écrans d'aujourd'hui, servis avec les trois fichiers de mots de `335b6c77`, puis de `a888708f` (avant tout le travail sur ces écrans). Il couvre l'attente, Répondre, les deux fins et le refus. Le test lit ces fichiers dans l'historique git du dépôt.
- **Tests** : sans base 351 sur 351 ; `typer`, `typer:interface` 0 erreur ; `controle` OK ; interface 58 sur 58 ; navigateur `soir-sans-texte` 55 sur 55.
- J'ai touché des écrans communs, donc j'ai aussi relancé attente, Répondre, Deviner, révélation et ta journée : 224 sur 224.
- **Migration : non.**


---

<!-- Complément : le test sans historique git (commit ae09660d) ; il remplace la phrase sur l'historique git ci-dessus, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Les six fichiers de mots d'avant sont copiés tels quels sous `jeu/tests/navigateur/donnees/mots-d-avant/<commit>/textes/` (`a888708f` et `335b6c77`). Chacun porte en tête une ligne qui dit d'où il vient.
- Le test les lit maintenant sur le disque, sans `git show` ni `child_process`. Il marche donc dans un clone de profondeur 1.
- Tests : `soir-sans-texte` 55 sur 55, `typer` 0 erreur, `controle` OK.
