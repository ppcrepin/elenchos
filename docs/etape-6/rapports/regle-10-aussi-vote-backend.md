<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La ligne « aussi » et un vote corrigé : l'avis de Back-end

**Ce que j'ai lu.**
- Ma définition et `CLAUDE.md`.
- Dans le journal : D-126 point 5 e, puis D-128 à D-131.
- Les avis de Contenu et de Cohérence, partie 4 de chacun, et la règle 20 de `regles.md` (l. 356-368).
- Sur `main` : `routes/revelation.ts`, `textes.ts`, `phrases.ts`, `regles/revelation.ts`, `public/ecrans/revelation.js`.
- Dans la copie du lot 3 : la migration 0014, `textes.ts`, `badges.ts`, `regles/types.ts`, `routes/revelation.ts` et `CONTRAT.md`.

## 1. Sur `main` : oui, la révélation relue montre le vote corrigé

- **Une révélation n'est jamais gardée.** Le serveur la recalcule à chaque demande (`calculer`, `routes/revelation.ts` l. 378). L'écran la redemande à chaque ouverture (`public/ecrans/revelation.js` l. 170).
- **Le texte n'a qu'une ligne en base.** `texteDuJour` (l. 386) lit cette ligne de la table `texte` (`textes.ts` l. 409-414).
- **Une correction du vote est permise sur un texte déjà ouvert.** C'est un erratum `revele` : le contrôle C30 laisse changer le vote, l'auteur et les groupes des députés (`textes.ts` l. 211-229).
- **L'import écrase alors la ligne** (`ON CONFLICT … DO UPDATE`, l. 326-332). L'ancien vote n'est gardé nulle part.
- **Le vote affiché vient de cette ligne** : `voteAffiche(texte.vote)` (l. 463).
- **Quand la correction devient visible.** Après la mise en ligne seulement, car l'import ne se fait qu'au démarrage du serveur (`principal.ts` l. 155).
- **Un écran resté ouvert** garde ce qu'il a reçu, le vote et la ligne ensemble. Il change à l'ouverture suivante.
- **La ligne « aussi » n'est pas encore construite.** `PHRASES_AVIS` n'a que les trois phrases avec « lui » (`regles/revelation.ts` l. 154-158). `avisDuCercle` ne reçoit pas le vote. Aujourd'hui, la ligne ne dépend donc pas du vote.

## 2. Avec le lot 3 : l'ancien vote est gardé, mais aucun calcul ne le lit

- **Le vote fait partie de ce qui est gardé.** À chaque correction d'un texte ouvert, de toute sorte, l'import copie la ligne entière dans `texte_version`, datée par `remplacee_le` (`textes.ts` l. 390-395). Les erreurs sur le vote sont donc comprises. Le `contenu` copié contient le vote (migration 0014, l. 30-39).
- **Les calculs datés n'y prennent que l'étiquette.** Ils passent par `texteAu` (`badges.ts` l. 146-150). Elle rend la tension, le sens et les pôles des raisons, rien d'autre (`regles/types.ts` l. 38-47) : ni vote, ni auteur.
- **La révélation lit le vote d'aujourd'hui.** Dans la copie du lot 3, `voteAffiche(texte.vote)` lit toujours la ligne de `texte` (`routes/revelation.ts` l. 596 et 687). La fiche du texte fait de même (l. 1026).
- **Seuls Le Pas de Côté et la phrase du dimanche lisent la version du jour**, et seulement l'étiquette (`badges.ts` l. 233).
- **La réponse : la révélation montre le vote corrigé**, comme sur `main`.
- **La phrase citée n'est pas dans `CONTRAT.md`** de la copie. Elle est dans D-126 point 5 e et dans les commentaires du code (`textes.ts` l. 26-34 ; `badges.ts` l. 7-10 et 19-30 ; migration 0014, l. 9-11). Partout, elle ne vise que l'étiquette et le retrait, c'est-à-dire ce qui touche les portraits.
- **Un piège pour qui construira « aussi ».**
  - Le commentaire de `textes.ts` (l. 31-34) dit : « Tout calcul daté (un jour de jeu passé) lit ses textes par `texteAu` ».
  - Il nomme ce qui lit la version d'aujourd'hui : Moi, l'export, Deviner, la phrase du jour. L'affichage de la révélation n'y est pas.
  - Le constructeur pourrait donc lire le vote par `texteAu`.
  - À ajouter au commentaire, au lot 3 : « Ce qu'on apprend à 18h (le vote, les auteurs, les députés) s'affiche toujours dans la version d'aujourd'hui, à la révélation comme sur la fiche. »

## 3. Ma recommandation : la ligne suit le vote enregistré, à chaque lecture

**Cette voie est la juste, et c'est aussi celle qui coûte le moins.**

**Pourquoi elle est juste.**
- L'écran montre le vote qu'on sait vrai.
- La fiche dit « Corrigé le … » pour ce même vote : la révélation et la fiche disent la même chose.
- Le code fait déjà ainsi pour le vote, l'auteur et les députés. Rien ne change de nature.

**Pourquoi la seconde voie ne l'est pas.**
- Datés tous les deux, le vote et la ligne s'accordent entre eux.
- Mais une correction faite un lundi à 20h ne compte qu'à partir du mardi (D-126 point 5 e).
- Jusqu'au mardi 18h, la révélation du lundi montrerait donc un vote qu'on sait faux. La fiche, elle, montrerait le vote corrigé avec son erratum. Deux écrans du même soir se contrediraient.
- Pour l'éviter, il faudrait dater aussi la fiche, puis l'auteur et les députés. Ce serait changer le fond de la règle 20 : la question irait au porteur (D-110 point 3).

**Ce que coûte chaque voie.**
- **La ligne qui suit le vote enregistré** : presque rien de plus que la construction de D-130.
  - La ligne reçoit l'issue du vote, `texte.vote.issue`. C'est le champ même qui écrit « Texte adopté. » ou « Texte rejeté. » (`phrases.ts` l. 189 et 213).
  - Une dizaine de lignes et deux tests. Aucune migration, aucune donnée nouvelle, aucune lecture de plus.
- **Le vote et la ligne datés** : environ un à deux jours, plus une question au porteur.
  - Il faut d'abord fusionner le lot 3, sans lequel l'ancien vote n'existe pas.
  - Puis il faut une lecture datée des champs affichés, dans la révélation, la fiche et l'entrée (`routes/entree.ts` l. 327), avec leurs tests et une revue.

**Les contraintes à écrire pour la construction, chacune vérifiable par un test.**
1. Le vote affiché et la ligne viennent du même objet `texte`, lu une seule fois, dans le même calcul. Ils partent ensemble dans l'étape `vote` (`routes/revelation.ts` l. 463). Même un écran resté ouvert ne peut alors pas les montrer en désaccord.
2. La ligne n'est jamais rangée en base. Si la révélation devait un jour être figée, le vote serait figé avec elle, au même endroit.
3. La ligne ne lit jamais le vote par `texteAu`.
4. Deux tests :
   - une correction fait passer le vote de « adopté » à « rejeté » ; la révélation relue montre « Texte rejeté. » puis « Ton cercle, lui, l'aurait adopté. » ;
   - pour chaque milieu possible et les deux issues, « aussi » porte toujours le verbe de l'issue, et « lui » toujours l'autre.

## 4. La phrase de Cohérence : vraie sur le fond, deux mots à reprendre

> « Le vote n'est pas daté par version : la révélation affiche le vote enregistré à chaque lecture, et la ligne de l'avis du cercle avec lui. »

**Sans le lot 3 (`main`) : vraie.**
- Il n'existe pas de versions.
- La révélation lit le seul vote enregistré, à chaque ouverture.
- Pour la ligne, la phrase dit ce que la construction devra faire : aujourd'hui, la ligne ne dépend pas du vote (partie 1).

**Avec le lot 3 : vraie sur ce que lit la révélation, mais deux mots sont inexacts.**
- « pas daté par version » : l'ancien vote est bien gardé, et daté, dans `texte_version` (partie 2). Ce qui n'existe pas, c'est sa lecture par version. Un constructeur pourrait croire que le vote n'y est pas, ou qu'il faut l'en retirer.
- « le vote enregistré » : avec les versions, plusieurs votes sont enregistrés. Il faut dire lequel.

**Texte proposé :**
> « Le vote ne se lit jamais par version : à chaque lecture, la révélation affiche le dernier vote enregistré, et la ligne de l'avis du cercle le suit (première puce). »

**Variante, si Cohérence veut couvrir toute la première puce** (« le vote, un auteur, une date ») :
> « Ce qu'on apprend à 18h ne se lit jamais par version : à chaque lecture, la révélation et la fiche affichent le dernier vote et les derniers auteurs enregistrés, et la ligne de l'avis du cercle suit ce vote (première puce). »

Les deux textes sont vrais avec et sans le lot 3.

*Décisions touchées : aucune n'est modifiée.*
- *Confirme D-131 point 2.*
- *Précise la lettre de la règle 20, l. 368 (D-052 point 1 ; D-126 point 5 e), sans en changer le fond.*
- *La mention « à confirmer par Back-end » de la l. 357 peut tomber.*

## Limites

- **J'ai lu le code, je ne l'ai pas fait tourner.** Aucun test n'a été lancé : tout est raisonné sur le code.
- **Lectures partielles.** Du journal, je n'ai lu que D-126 point 5 e et D-128 à D-131. Je n'ai lu ni `projet.md` ni `vision.md`. Une décision qui parlerait du vote corrigé avec d'autres mots m'aurait échappé.
- **Un écart à la consigne.**
  - Une de mes recherches a porté sur tout `jeu/` dans la copie du lot 3, en ne listant que des noms de fichiers.
  - Elle n'a listé aucun fichier sous `jeu/textes/`, et je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`.
  - Toutes mes autres recherches nommaient le dossier exact.
- **Non vérifié.**
  - J'ai vérifié que l'écran web redemande la révélation à chaque ouverture. Je suppose que l'application iPhone se sert des mêmes fichiers (`public/natif.js`), sans l'avoir vérifié.
  - Je n'ai pas cherché si le message de 18h cite le vote.
- **Pour le joueur, un effet rare et muet.**
  - Une révélation relue après une correction peut changer de vote, et passer de « aussi » à « lui ».
  - La fiche le dit par « Corrigé le … », la révélation ne dit rien.
  - Faut-il aussi la ligne d'erratum à la révélation ? C'est une question pour UX et Contenu, que je ne tranche pas. À essayer avec de vraies personnes si le cas paraît assez fréquent.
- **Les numéros de ligne** sont ceux de `main` et de la copie du lot 3, lus le 24 décembre. Ils bougeront à l'intégration.

**Fichiers**
- `jeu/src/serveur/routes/revelation.ts` (l. 378, 386, 460-463)
- `jeu/src/serveur/textes.ts` (l. 211-229, 326-332, 409-414)
- `jeu/src/serveur/phrases.ts` (l. 189, 207-214)
- `jeu/src/regles/revelation.ts` (l. 154-194)
- `(copie du lot 3) jeu/src/base/migrations/0014-versions-des-textes.sql`
- `(copie du lot 3) jeu/src/serveur/textes.ts` (l. 26-34, 158-214, 377-404)
- `(copie du lot 3) jeu/src/serveur/badges.ts` (l. 7-30, 143-150, 233)
- `(copie du lot 3) jeu/src/serveur/routes/revelation.ts` (l. 596, 684-687, 1026)
- `docs/etape-6/regles.md` (l. 357, 368)
