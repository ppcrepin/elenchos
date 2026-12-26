<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la cinquième revue, courte

**Verdict : prêt après corrections.** Le défaut majeur (D1) est fermé, à la lecture. Il reste un défaut mineur, nouveau (N1), et une phrase d'en-tête à compléter. Je n'ai pas pu lancer les tests avec base : ce verdict repose sur la lecture, le contrôle de types et les six tests sans base.

Code relu : `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`, commit `398c3e65`. « SQL » désigne `src/base/brouillons/0023-raison-ecrite.sql`, « TS » `src/base/brouillons/raison-ecrite.ts`, « Test » `tests/socle/raison-ecrite-base.test.ts`.

## Contrôles lancés

- **Contrôle de types** (`npx tsc -p tsconfig.json`) : passe, sans sortie.
- **Tests du brouillon sans base** : 6 sur 6.
- **Tests avec base : non lancés.** Ma commande unique (port vérifié, dossier un dossier temporaire, démarrage, tests, arrêt, effacement) a été refusée en bloc par un garde-fou de l'outil, à cause de l'effacement du dossier. Il interdit de contourner ce refus. Sans effacement possible, je n'ai pas démarré de serveur : la consigne voulait tout dans la même commande.
- Aucun serveur PostgreSQL démarré, aucun dossier créé sous `/tmp`, aucun autre PostgreSQL touché.
- `git status` du worktree : vide, sur `398c3e65`.

## 1. D1 : fermé

Je n'ai trouvé aucun chemin où la phrase reste lisible après un signalement ou un effacement réussi.

- **« Signaler »** (SQL 636-644) : la marque d'abord, puis la phrase, telle que le lecteur la voit. Si elle est là, le cœur est appelé, retrait ou non. Sinon, « déjà retirée » s'il y a un retrait, « introuvable » autrement.
- **« Effacer ma phrase »** (SQL 669-679) : même ordre, sans la marque. L'auteur voit toujours sa phrase, donc le cœur est toujours atteint.
- **Le cœur** (SQL 543-544, 552) : une ligne ou un retrait déjà là vaut divergence. La phrase est effacée sans condition, et le retrait s'écrit s'il manque.
- **« Signaler » rend « déjà retirée » avec la phrase encore en base** dans un seul cas : ce lecteur ne la lit plus lui-même (l'auteur n'est plus son proche). Il ne peut donc pas la signaler depuis son écran. Ce n'est pas un trou.
- **Les deux tests** (Test 508 et 530) jouent le bon état : phrase présente, retrait posé à la main, « le proche ne la lit plus », second appel « déjà retirée ».

## 2. D5 : la règle est juste ; je recommande de la garder telle quelle

**La règle** (SQL 574-582) : une ligne « un lecteur » ne compte que si le retrait de sa phrase dit « un lecteur » et le même jour.

- **Chemins normaux** : le cœur écrit la ligne et le retrait avec le même jour et la même origine (SQL 546 et 556). Le rejeu non divergent aussi (SQL 744 et 764). Aucune ligne légitime ne perd son compte.
- **Le marquage de la suspension** (SQL 579-582) porte la même condition que le compte : pas d'écart entre les deux.
- **Pas de trou évident.** Une précision sur le cas (a), plus bas.

**Les deux cas hors règle.**

- **Cas (a)** : acceptable. Un vrai lecteur a vraiment signalé la phrase, et cela compte une fois, comme sans l'anomalie. L'auteur n'y perd rien.
- **Le cas (a) est un peu plus large que l'en-tête ne le dit.** Le jour du retrait est le plus tardif d'aujourd'hui et de la dernière ligne de l'auteur (SQL 539). Une ligne étrangère datée d'un jour à venir reçoit donc elle aussi un retrait qui lui ressemble, et compte. L'effet est le même : une fois, pour un vrai signalement.
- **Le même cas existe à l'envers** : un retrait « un lecteur » déjà là, du jour même, sans ligne. La ligne s'écrit du même jour, et compte une fois.
- **Cas (b)** : acceptable, couvert par la procédure. Il faut deux incidents empilés : un journal abîmé non corrigé, puis une restauration depuis une copie plus ancienne que le retrait. L'effet est un retrait compté sur les trois, et une origine fausse lue par l'auteur dans son retrait.

**Recommandation : garder la règle telle quelle, sans la marque « ne compte pas ».**
Justification : la marque coûte un format de fichier, un rejeu et une revue de plus, et retouche la ligne que D-169 point 4 dit de ne pas réécrire, pour couvrir un vrai signalement compté une fois (a) et un double incident que la procédure couvre déjà (b).

Deux conditions à ce choix :
- l'en-tête dit le cas (a) en entier (correction 2) ;
- Juridique et Cohérence relisent une phrase de D-169 point 4. « Ce retrait ne compte pas » n'est pas vrai mot pour mot dans le cas (a). L'origine fausse lue par l'auteur dans le cas (b) leur est dite aussi.

La porte reste ouverte : la marque est une colonne en plus, qui peut venir par une migration ultérieure si Juridique tient à la lettre.

## 3. D2, D3, D4 : un défaut mineur, nouveau

**N1. Au rejeu, une ligne divergente dont la base n'a pas la ligne bloque la vérification, pour toujours. Mineur, à corriger avant le gel.** Trouvé à la lecture, pas sondé.

- Où : SQL 720-741 ; TS 364-367.
- Le cas : la copie a la réponse et un retrait d'une autre origine ou d'un autre jour, mais pas de ligne au journal. C'est l'état de D1, vu du rejeu.
- Le rejeu rend « divergent » : la phrase part, le retrait reste, et la ligne ne s'écrit pas.
- `verifierLesRetraits` compte alors cette ligne comme « revenue », parce que la ligne manque (TS 366). Elle rend `ok: false`, et rejouer n'y change rien.
- L'en-tête promet l'inverse (SQL 146) : « Des lignes divergentes ne bloquent pas la réouverture ».
- Le cœur, lui, écrit la ligne quand elle manque (SQL 546). Le rejeu ne fait donc pas encore « comme le cœur ».
- Aucun test ne joue ce cas : dans Test 1055 et 1075, la ligne de la base existe toujours.
- Avec la règle de D5, la ligne ajoutée contredit le retrait déjà là : elle ne compte jamais.

**Le reste tient, à la lecture.**
- **D2** : la comparaison des suspensions (SQL 721) laisse passer un vide d'un côté, et la branche normale le traite sans refus. Deux suspensions différentes donnent « divergent ».
- **D2, côté programme** (TS 337-347) : le rang et le code, jamais le message.
- **D3** : EL068 en tête des deux déclencheurs (SQL 355 et 417), avant toute lecture. Les effacements ne passent pas par ces déclencheurs : « Tout effacer » n'est pas touché.
- **D4** : les totaux suivent l'ordre du cœur, et rejouer deux fois ne compte rien de plus (Test 1066-1068).

## 4. Corrections, mot pour mot

**Correction 1 (N1).** SQL, entre les lignes 725 et 726, avant `DELETE FROM raison_ecrite_texte` :

```sql
      -- La ligne d'abord, si elle manque, comme le cœur : elle contredit le retrait déjà là, et ne compte donc jamais.
      INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES (p_joueur, p_texte, p_retiree_le, p_par)
        ON CONFLICT (joueur_id, texte_id) DO NOTHING;
      GET DIAGNOSTICS n = ROW_COUNT; fait := n > 0;
```

Puis, SQL 727, remplacer `fait := n > 0;` par `fait := fait OR n > 0;`.

Commentaires à accorder :
- SQL 91-92, SQL 692-694 et TS 320 : « la phrase part, la ligne et le retrait s'écrivent s'ils manquent, et rien d'autre ».
- SQL 693-694 : « ni la ligne de la base ni la suspension ne changent » devient « une ligne déjà là et la suspension ne changent pas ».

Test à ajouter, dans Test après la ligne 1082 : un joueur avec sa réponse, sa phrase, un retrait « son auteur » posé à la main et aucune ligne ; rejouer une ligne « un lecteur » ; attendre « divergent », la phrase partie, la ligne écrite, puis `verifierLesRetraits` sur un journal qui porte cette ligne : `{ ok: true, retraitsRevenus: 0 }`.

**Correction 2 (en-tête, cas (a)).** SQL 72-73, remplacer :

> (a) une ligne « un lecteur » datée du jour même où un lecteur signale la phrase dit exactement ce que le cœur aurait écrit ;

par :

> (a) une ligne « un lecteur » datée du jour que le cœur donne au retrait (le jour même où un lecteur signale la phrase, ou un jour à venir si c'est la dernière ligne de l'auteur), ou un retrait « un lecteur » de ce jour-là déjà là sans ligne, dit exactement ce que le cœur aurait écrit ;

## Décisions antérieures touchées

- **D-169 point 4** : « ce retrait ne compte pas vers la suspension » n'est pas appliqué à la lettre dans le cas (a). Ma recommandation le laisse ainsi, et demande une phrase de précision à Juridique et Cohérence. Je ne modifie rien moi-même.
- **D-169 point 5** : la correction 1 fait écrire au rejeu la ligne manquante. Cela précise « ni la ligne » du rapport de l'auteur, dans le sens de la voie retenue (ne pas dépendre de la discipline de la procédure).
- D-161 et D-163 : non touchées.

## Limites

- **Les tests avec base n'ont pas tourné chez moi.** Les 61 sur 61 de l'auteur ne sont pas confirmés par cette revue. À relancer par quelqu'un qui peut effacer son dossier temporaire.
- **N1 et l'élargissement du cas (a) viennent de la lecture seule**, sans sonde. La correction 1 n'a pas été jouée.
- Je n'ai rejoué aucune mutation.
- De `decisions.md`, j'ai lu D-169 points 3 à 5 et les titres de D-161 et D-163, pas le fichier entier ; je n'ai pas relu `projet.md`. La revue était cadrée à vingt minutes.
- Je n'ai lu ni les routes, ni le moteur, ni `restauration.ts`. Qu'un proche puisse lire une phrase sans avoir de carte pour la signaler se jugera au lot 4.
- Les états abîmés ne viennent d'aucun chemin normal, d'après ma lecture : seule une main sur la base y mène.
- Je partage une partie des angles morts de l'auteur et des quatre premières revues : mêmes sources, même famille de modèle.
- Fichiers de travail : `(scratchpad) revue-lot3-5-tsc.txt` et `(scratchpad) revue-lot3-5-sans-base.txt`.
