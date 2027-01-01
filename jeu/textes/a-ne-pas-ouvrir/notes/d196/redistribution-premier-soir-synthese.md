<!-- Contenu, 1er janvier 2027 : repousser le premier soir vide (synthèse rendue à l'orchestrateur ; interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Ce que j'ai trouvé.** La règle de priorité ne trouve aucun texte neuf pour les premières cases sans candidat. Ces cases (jours 32, 34, 36, 37, 39) sont toutes des amendements adoptés. Hors de la tension S, exclue par le plafond, le stock adopté n'offre rien :
- **SO sens 1** : aucun candidat.
- **SO sens 0** : ferait un bloquant C23, car SO est déjà à 4 contre 3 sur 56 jours.
- **EP au jour 32** : collerait au jour 33, déjà EP (C24).
- **EM et T** : aucun texte neuf.

Le seul levier qui recule le premier trou est une permutation. On avance des cases qui ont déjà un candidat, et le trou part plus tard. Aucun compte ne bouge, et la sorte de chaque jour reste celle du tirage (vérifiée identique pour chaque case échangée).

**Ce que je propose, dans l'ordre : la version 4, puis la version 5 si Game design l'accepte.**
- **Version 4 : rotation de trois cases.**
  - Jour 32 : de P1 à EM1. Candidat : 3492, venu du jour 52, déjà lu, sous condition de son sort final.
  - Jour 39 : de P0 à P1, sans candidat.
  - Jour 52 : de EM1 à P0, sans candidat.
  - Une simple permutation entre les jours 32 et 52 est écartée : elle fait grandir l'écart de sens de P sur les fenêtres qui partent du jour 1 (de 1 à 2), ce que D-097 point 3 interdit.
  - **Premier soir vide : jour 34**, le 23 ou le 24 janvier selon le premier jour (21 ou 22 décembre). Gain : deux soirs.
- **Version 5 : la version 4, plus un échange entre les jours 34 et 44.**
  - Jour 34 : de L0 à S0. Candidat : 1985 (repli 5720), venu du jour 44, lu dans la tension et le sens.
  - Jour 44 : de S0 à L0, sans candidat.
  - **Premier soir vide : jour 35**, le 24 ou le 25 janvier. Gain : trois soirs.
- **Limite.** Avec le stock seul, le premier soir vide ne peut pas dépasser le jour 36 (le 25 ou le 26 janvier). Le jour 35 n'y arrive que si une piste parmi les rejetés, encore à chercher, le remplit (en EP sens 1, il passerait sans bloquant). Les jours 36 et 37 n'ont rien hors S dans le stock.
- **Repli plus sûr.** Échanger seulement les jours 32 et 33 : premier soir vide au jour 33, sans question sur les budgets.
- **Ébauches des essais** : aucune n'est utilisée.

**Contrôles.** Je les ai lancés sur des copies de la table, jamais sur la vraie.
- `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`), versions 4 et 5 : 34 textes, 0 bloquant, 49 à confirmer. Les contrôles sont les mêmes que ceux du dépôt, hors en-têtes, et le lot est identique.
- Tensions sur 56 jours : inchangées (S 7, SR 10, EP 9, SO 7, P 7, L 7, EM 5, T 4).
- Sens par tension sur 56 jours (E9) : inchangés.
- Plus grand écart de sens sur les fenêtres qui partent du jour 1 : il ne grandit pour aucune tension, et celui d'EM baisse de 2 à 1.
- Jamais deux jours de suite la même tension : aucun constat.
- `npm run -s controle` : OK. `table.json` et `table.md` : inchangés. Aucun commit, aucun dossier des essais ouvert.

**Ce que Game design doit juger :**
1. Une permutation compte-t-elle comme une redistribution au sens de D-196 point 1 ?
2. Le plafond interdit-il d'avancer de dix jours une case S sans en ajouter (version 5) ? Si la version 5 passe, la case entre au paquet A des lectures à l'aveugle, et l'ébauche d'essai qui sert de dernier recours pour ce S0 suit au jour 34.
3. Deux textes du même budget deux soirs de suite (jours 32 et 33). L'écart de 14 jours entre textes d'un budget était une prudence de l'équipe, pas une décision. Le plafond de quatre tient. À vérifier à l'écriture : aucun député avec une raison les deux soirs (D-073 point 8).
4. 1985 deviendrait le deuxième texte de son dossier, quatre jours après le premier. Aucune règle d'écart ne s'applique à un deuxième texte, et le lot a déjà des écarts d'un jour. Son vote a plus de 18 mois et compte dans le cinquième.
5. Le prix : le nombre de soirs vides ne change pas. Les trous descendent aux jours 39, 44 et 52. Cela laisse plus de temps à l'Assemblée précédente et aux votes de janvier, mais ces jours restent à remplir.

**Sous condition, avant toute entrée au lot :**
- le sort final de 3492 et de 3534 (D-073 point 7). Sans lui, la version 4 ne gagne qu'un soir ;
- les quatre vérifications (D-071) sur chaque fiche écrite.

**Fichiers**, dans le dossier caché :
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/redistribution-premier-soir-contenu.md` (le détail) ;
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/table-redistribution-v4.json` ;
- `jeu/textes/a-ne-pas-ouvrir/notes/d196/table-redistribution-v5.json`.

Copies, repli, sorties et contrôles dans `(scratchpad) contenu-41/redis/`.
