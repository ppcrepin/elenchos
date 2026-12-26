<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Qui, durée, droits : les lignes posées, le rapport du Vérificateur

**VERDICT : OK avec corrections mineures.** Les six lignes posées sont celles du brouillon v3, au bon endroit. Rien n'est à changer dans les textes du jeu. Il reste deux contrôles à lancer avant la mise en ligne et une date à vérifier.

**NOTE DE CLARTÉ : 8/10.** Le rapport de l'auteur se lit d'une traite et ses limites sont dites franchement.

Je n'ai que la lecture : je n'ai lancé aucun test ni recalculé aucune empreinte. J'ai lu le diff et le fichier de la branche de travail (`.claude/worktrees/agent-a461c2c93c4585764/jeu/public/textes/reglages.js`). Le dépôt principal porte encore les anciennes lignes, ce qui est normal : le commit n'est pas poussé.

## Réponses aux quatre questions

### 1. Les lignes, la partie 2.1, la ligne d'en-tête

- **`reglages.js` : conforme.** Les six lignes comparées à l'œil au brouillon v3 sont identiques, avec des apostrophes typographiques.
  - 321 devient la ligne 322 du fichier, dans « Qui voit quoi ».
  - 347 et 348 deviennent 349 et 350, dans « Combien de temps », juste après les copies de secours et dans cet ordre.
  - 372 a, b et c deviennent 379 à 381 : elles ouvrent « Où, et chez qui », avant la ligne de l'App Store.
- **Partie 2.1 de `juridique.md` : fidèle.** Mêmes mots, mêmes places, apostrophes droites comme le reste de ce fichier.
- **Ligne d'en-tête : juste.** Chaque affirmation se retrouve dans les sources :
  - quatre lignes changées, la ligne de Scalingo devenue trois ;
  - les mots de Juridique, corrigés après Cohérence, le Vérificateur et UX ;
  - la condition de la taille fixe ;
  - « aucun accord à redonner », que la partie 4 du rapport de Juridique confirme (« Faut-il un nouvel accord des joueurs ? Non »), ce qui lève la réserve de D-163 point 1.
- **Un point à vérifier : la date.** L'en-tête et deux commentaires de test disent « 26 décembre », alors que le rapport de l'auteur est recopié le 27. Si le commit `62bc5574` est du 27, la date change aux trois endroits.

### 2. Les tests

Aucun test n'est affaibli.

- **`textes.test.ts`** : 76 devient 78 (une ligne devenue trois), et le début de la ligne qui suit le limiteur est mis à jour. Le contrôle de place reste entier.
- **`reglages.test.ts`** : l'extrait suit le texte et gagne « lui-même ». Il est aussi strict qu'avant.
- **Empreinte de `/confidentialite`** : elle devait changer, puisque la page affiche ces lignes. L'auteur dit avoir refait la page d'avant et retrouvé l'ancienne empreinte, ce qui est la bonne méthode ; je ne peux pas la refaire. L'ancienne empreinte ne figure plus nulle part ailleurs dans la branche, et la nouvelle fige toute la page, donc aussi les mots de 372 a, b et c.
- **Test de la porte web sur « ton iPhone »** (`textes.test.ts`, lignes 215 à 231) : il tient par construction. Seules les deux mêmes lignes portent « ton iPhone », et « un iPhone » n'est pas « ton iPhone ».
- **Manque** : `porte-web.test.ts`, `porte-web-serveur.test.ts` et les tests avec base n'ont pas été lancés. `porte-web-serveur.test.ts` lit « Qui, durée, droits » dans le navigateur, écran par écran, donc avec les lignes nouvelles.

### 3. « par exemple un iPhone » dans la porte web

**Acceptable tel quel. Aucun mot à changer avant la mise en ligne.**

- **Ce n'est pas faux.** La phrase donne un exemple de ce que le journal note ; elle ne dit pas que le lecteur a un iPhone. Juridique a fait remplacer « ton iPhone » parce que ces mots désignaient l'appareil du lecteur (`android-juridique.md`, « Ce qui bloque », point 1).
- **Il y a des précédents.** La porte web garde déjà « les réglages de leur iPhone » (ligne de l'App Store) et « ouvre les Réglages de l'iPhone » (Tes droits), acceptés par Juridique.
- **Les remplacements seraient pires.** « un téléphone Android » nomme Android, ce que `jeu/web/textes-web.js` (ligne 13) interdit. « un téléphone » ne dit plus rien. Il faudrait aussi une seconde règle de remplacement et un test changé, pour une phrase déjà exacte.
- **Si l'orchestrateur veut quand même un mot propre au navigateur**, ce sont les mots de Juridique : son avis est alors nécessaire, et la formule passe par UX. Je ne propose pas de texte.
- **La réserve d'UX reste ouverte** : que l'application envoie bien « iPhone » dans cet en-tête est à confirmer par Back-end sur une vraie ligne de journal.

### 4. Rien d'autre ne bouge

Confirmé sur le diff : cinq fichiers, soit `reglages.js` (quatre lignes devenues six, plus des commentaires), `juridique.md` (2.1 et l'en-tête) et trois tests. Aucune règle, aucun autre texte, ni la carte d'accord, ni `textes-web.js`, ni aucune migration.

## Les huit contrôles

1. **Exactitude** : rien à signaler, sauf la date à vérifier.
2. **Décisions modifiées** : aucune nouvelle. La modification de D-079 point 2 est déjà portée par D-163 point 1.
3. **Décisions écartées réintroduites** : rien à signaler.
4. **Lignes rouges** : rien à signaler. Les lignes disent plus qu'avant et ne promettent rien de neuf. « jamais ce qu'elle a répondu » ne tient qu'avec la taille fixe ; l'auteur dit que la branche la contient (`ba6d197e`), ce que je n'ai pas vérifié.
5. **Sur-promesses** : rien à signaler. « Il dit que la loi l'y oblige » attribue bien l'affirmation à Scalingo.
6. **Clarté** : déjà jugée sur la version 3, inchangée.
7. **Format** : rien à signaler.
8. **Niveau d'exigence et circuit** : le circuit est tenu pour les mots. La ligne d'en-tête écrite par l'auteur est relue ici ; Cohérence peut la voir avec le reste.

## Corrections proposées

1. **Avant la mise en ligne, lancer** `porte-web-serveur.test.ts`, `porte-web.test.ts` et les tests avec base, dont `porte-web-eteinte.test.ts`.
2. **Date** : si le commit est du 27, remplacer « 26 décembre » par « 27 décembre » à trois endroits :
   - « *Mis à jour le 27 décembre 2026 d'après D-163 (points 1 et 2).* » dans `juridique.md` ;
   - « Puis, le 27 décembre 2026, quatre lignes » dans `porte-web-eteinte-sans-base.test.ts` ;
   - « `/confidentialite` le 27 décembre » dans le même fichier.
   Sinon, ne rien toucher.
3. **Hors de cette pose, à inscrire comme suite** : deux documents décrivent encore le journal par « probablement l'adresse internet et l'heure ».
   - `docs/etape-6/donnees.md`, ligne 154.
   - `docs/etape-6/questions/avocat-consultation.txt`, ligne 16. D-163 point 1 prévoit de montrer les mots aux avocats : ce texte doit suivre avant de partir.

## Ce qui est correct

- Les six lignes, leur place, leurs apostrophes et l'insertion de `{prenom}`.
- La partie 2.1 et la ligne d'en-tête, à la date près.
- Les trois tests modifiés et leurs commentaires.
- Le choix de ne pas toucher « par exemple un iPhone ».
- Les commentaires de code qui renvoient à D-163 et à la condition de la taille fixe.

## Décisions antérieures touchées

Aucune par ce rapport.

## Limites

- **Lecture seule.** L'identité « à l'octet près », les 456 tests, l'empreinte et les 72 mesures sont les dires de l'auteur. Ma comparaison est faite à l'œil, sur le diff et sur le fichier de la branche.
- **Taille fixe.** Je n'ai pas vérifié que `ba6d197e` est bien dans la branche, ni qu'elle part en ligne avec ces lignes ou avant elles. C'est la condition du brouillon v3, à tenir à la mise en ligne.
- **Sources non relues en entier.** Par manque de temps, je n'ai relu ni `docs/projet.md` ni `docs/vision.md`. De `docs/decisions.md`, je n'ai lu que D-163.
- **Étiquette de confidentialité d'Apple** (D-158 point 7) : toujours pas relue contre ces lignes, ni par Juridique, ni par l'auteur, ni par moi.
- **Écrans.** Les mesures sont faites dans Chromium, pas sur un iPhone ni avec le texte agrandi. La question test d'UX, à trois choix, reste à poser à de vraies personnes.
- **Second regard, pas regard indépendant.** J'ai déjà relu la version 3 : je partage ses angles morts.
