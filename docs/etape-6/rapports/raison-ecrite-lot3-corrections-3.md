<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : les corrections après la troisième revue, le rapport de l'auteur

## En bref

Les six points demandés (D1, D3, D4, D5, D6, D8) sont corrigés, et tous les contrôles passent. D2 et D7 ne sont pas touchés, comme demandé : j'attends les réponses de Game design et de Juridique.

- Commit : `762dea06`, après `041a9b2d`, sur la branche `worktree-agent-a6cae35eec7c9b003`. Rien n'est poussé.
- Fichiers modifiés, sous `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/` :
  - `src/base/brouillons/0023-raison-ecrite.sql`
  - `src/base/brouillons/raison-ecrite.ts`
  - `tests/socle/raison-ecrite-base.test.ts`
- Le fichier reste dans le dossier des brouillons.

## Les corrections

**D1 et D8, la colonne.** Elle s'appelle maintenant `jamais_montree` et n'a plus de valeur par défaut. Chaque écriture la donne en toutes lettres : `demonstration_ecrire` écrit `false`. Le commentaire, la règle de lecture, la carte des données et les tests suivent le nouveau nom.

**D3, les routes du lot 4.** L'en-tête écrit leurs trois obligations :
- toute lecture de la phrase pour un autre que son auteur passe par la règle de lignes, au nom du lecteur. Une fonction qui la lirait sous le module interne revérifie la colonne, ainsi que le masque, l'affichage coupé, la fenêtre et le retard ;
- la colonne ne part jamais telle quelle vers l'écran. Ce qu'on en dit à l'auteur se décide avec UX, et rien n'est dit au relecteur dans son cercle de démonstration ;
- « Emporter mes données » : si la colonne y figure, et sous quels mots, se décide au lot 4.

**D4, deux tests et deux textes.**
- Test « aucun cercle » : la phrase s'écrit sans ligne de trace et jamais montrée. Elle reste cachée au proche d'un cercle rejoint ensuite.
- Test « entré de force » : un vrai joueur est posé à la main dans un cercle de démonstration. Il voit la marque, jamais la phrase du relecteur. C'est ce qui prouve que la règle ne dépend pas de la garde.
- Le commentaire de tête du fichier de test est mis à jour.
- La phrase de l'en-tête sur la garde est nuancée : la règle tient sans elle, seule la lecture produit en dépend. Si la garde est levée, D-167 se relit.

**D5, le journal de PostgreSQL.** Chaque passe tire un mot au hasard. Une requête en échec le porte en début de suite, et le test du journal l'exige avant tout le reste. Un journal d'une passe précédente ne suffit donc plus.

**D6, le rang de la ligne.** Au rejeu, un refus EL067 donne aussi le rang de la ligne, comme EL072, sans identifiant. Testé avec une durée de suspension hors bornes : « la base refuse la ligne 1 sur 6… ».

## La vérification que la troisième revue n'avait pas pu faire

J'ai retiré la condition `jamais_montree` de la règle de lecture, le temps d'une passe. Les quatre tests de D-167 échouent alors, dans les deux modes. J'ai remis le fichier, puis refait une passe complète, qui réussit.

## Contrôles

- Tests avec base : 51 sur 51, aucun sauté, trois passes, dans les deux modes.
  - Le serveur est à mon nom (un dossier temporaire), sur le port 54461, vérifié libre avant le démarrage.
  - Le journal du serveur était fourni : le mot témoin y est, ni la phrase ni aucun chiffré n'y figurent.
  - Le serveur est arrêté et son dossier effacé.
- Les deux vérifications de types : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base : 255 sur 255.
- Règles : 113 sur 113.
- `0015-departs.sql` intacte : `a7e0ce33…e8ea11`.
- Migration en ligne : non.

## Décisions antérieures touchées

Aucune n'est modifiée : D-167 est appliquée. Deux points restent à faire noter par Cohérence, comme la revue le dit :
- le cas « aucun cercle », que D-167 ne nomme pas ;
- le fait que la règle tient sans la garde de `jeu/CONTRAT.md` 2.16.

## Limites

- Le fichier se fige à la fusion, et D2 se tranche avant :
  - pour une phrase jamais montrée dans un vrai cercle, la réponse compte-t-elle comme une réponse sans phrase ?
  - Si oui, une information lisible par le proche doit aller sur la marque, et la marque se fige avec le fichier.
- D7 est encore ouvert : sur une divergence du journal, « Signaler » échoue et la phrase reste lisible.
- Le test « entré de force » pose le membre à la main, par l'administrateur de la base d'essai. Il prouve la règle de lecture, pas une route d'entrée.
- Le journal contrôlé est celui d'un PostgreSQL local aux réglages par défaut, pas celui de l'hébergeur.
