<!-- Back-end, 1er janvier 2027 : corrections de C26 et C27 après la revue de code, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

J'ai traité les deux bloquants et toutes les remarques. La table d'équivalence des groupes est en place dans le code, mais vide : tant que Contenu ne l'a pas remplie, tout texte de 2022-2024 qui a une raison de groupe est refusé. Tests sans base : 325 sur 325. Rien n'est poussé.

Tout est dans l'arbre `(scratchpad) wt-c26`, branche `d197-c26-c27` :
- `9170d453` : la fusion de la branche de travail ;
- `61296368` : les corrections.

Les numéros de ligne sont ceux de ce commit. Fichiers touchés : `jeu/src/serveur/controles-textes.ts`, `jeu/src/serveur/textes.ts`, `jeu/outils/lot-invente.ts`, `jeu/textes/FORMAT.md`, et deux fichiers de tests sous `jeu/tests/socle/`.

**Les bloquants**
- **B1, un vote pas encore eu lieu.**
  - Quand le jour de l'import est connu, un vote daté de ce jour ou d'après est refusé, avec son propre motif « vote après l'import » (`controles-textes.ts`, l.1401).
  - Cela vaut avec ou sans premier jour, et un seul constat par texte.
  - Test avec les deux options ensemble, comme en production : `textes-sans-base.test.ts`, l.673. Ligne C26 de FORMAT.md (l.215) mise à jour.
  - Conséquence : les votes du lot inventé reculent encore de 16 jours (`lot-invente.ts`, l.73 ; de 41 à 140 jours avant le premier jour). Sinon le test « pause », qui importe 31 jours avant le premier jour, aurait été refusé.
  - J'ai rejoué en mémoire, sans base, les 10 paires (premier jour, jour d'import) des tests avec base : toutes passent. La ligne 329 de `textes.test.ts` donne toujours « vote trop proche du service ».
- **B2, la citation inventée.** Retirée, remplacée par « lecture de Back-end, qui précise D-080 point 4 » (`controles-textes.ts`, l.1367 ; FORMAT.md, l.271). J'ai vérifié les autres citations que j'avais écrites (D-080 point 1, « une à deux semaines après le vote », « dépassable plutôt que de laisser un soir vide ») : elles sont bien dans le journal.

**La lecture du cinquième, prête à inscrire**
> Dans un lot qui contient des votes de l'Assemblée précédente, le cinquième de votes de plus de 18 mois se compte sur les seuls textes de l'Assemblée actuelle, au numérateur comme au dénominateur (13 sur 69 sans vote de 2022-2024, 11 si 10 des 69 en sont). Un lot sans vote de 2022-2024 garde le compte de D-080 point 4, sur tout le lot importé, entrée et réserve comprises.

**Les remarques**
- **R1, la législature en liste fermée.** `scrutin.legislature` doit valoir 16, 17 ou 99 ; tout autre numéro est refusé (`controles-textes.ts`, l.1379 ; constantes l.1275).
  - Ce que j'ai trouvé sur le 99 : le lot inventé des tests est marqué `final`, pas `provisoire`, et un test avec base l'importe en ligne. Réserver 99 aux lots provisoires ou d'exemple aurait donc demandé de changer ce lot partout, sans pouvoir lancer les tests avec base.
  - J'ai choisi de refuser 99 en ligne (C31, « législature inventée », `textes.ts`, l.310), même dans un lot final. Hors ligne, 99 reste permis pour les tests.
  - Le vrai lot est entièrement en 17 (34 scrutins, 11 groupes) : l'import en ligne n'est pas touché.
  - Tests : `textes-sans-base.test.ts`, l.876 ; `textes.test.ts`, l.332, adapté mais pas lancé.
- **R2, un auteur dont le nom de groupe existe dans les deux Assemblées.** Toutes les lignes de ce nom dans sa chambre sont tenues pour employées (`controles-textes.ts`, l.1020). Test l.1009 ; le test « groupe inutilisé » est refait sur un nom qu'aucun auteur n'emploie.
- **R3, l'égalité entre groupes : la table d'équivalence proposée par Contenu.**
  - `EQUIVALENCES_DES_GROUPES` (l.1290) : une ligne par organe de groupe de 2022-2024, au format `{ precedente: 'PO…', actuelle: 'PO…' }`, avec le nom en commentaire. Un groupe renommé a deux lignes vers le même équivalent.
  - C22 compte chaque raison d'un texte de 2022-2024 pour le groupe équivalent, par son identifiant d'organe (l.1150).
  - Un groupe sans équivalent est refusé, sur tout texte de 2022-2024, réserve comprise (« groupe sans équivalent », l.1120).
  - Les tests passent une table inventée (l.954). Un autre test vérifie la forme de la table du code (l.975).
  - Contenu doit la remplir à partir de sa table, sans rien d'autre à changer.
- **R4, le test d'E11.** Il échoue maintenant si le contrôle est faux : aux rangs 1, 41 et 63, un vote du jour d'ouverture, du jour de jeu ou de trois jours après est refusé ; le vote au délai pile passe (l.659).
- **R6, la note d'un sur trois.** Règle choisie : le seuil reste 9, même sur un lot de moins de 28 textes du jour (l.1431). Un lot de 2 textes dont 1 marqué ne sonne pas. Sur un lot de 12 textes, 9 marqués ne sonnent pas, 10 sonnent. Écrit dans la ligne C27 de FORMAT.md.

**Les deux écarts relevés par Contenu**
- **(a) Le nom du groupe.** FORMAT.md, partie 4, l.96 et 97 :
  - la règle du nom actuel ne vaut plus que pour l'Assemblée actuelle ;
  - pour 2022-2024, c'est le nom à la date du vote, même si le groupe a été renommé pendant la législature ou après ; un tel groupe a deux lignes, une par organe ;
  - ce que compare C15 : le nom de chaque raison aux lignes de la législature du scrutin, et chaque ligne à l'organe de même identifiant dans la copie de l'open data ;
  - ce que compare C22 : jamais un nom, seulement l'identifiant d'organe. Les deux noms d'un groupe renommé comptent donc pour un seul groupe.
- **(b) L'apostrophe.**
  - Règle d'écriture : le fichier garde l'apostrophe droite, qu'il exige déjà (C2).
  - C15 tient l'apostrophe courbe de la copie pour l'apostrophe droite, et seulement cet écart (`controles-textes.ts`, l.1040 ; test l.321 ; FORMAT.md, partie 2 et ligne C15).
- **Les dates** (28 juin 2022, 9 juin 2024, 18 juillet 2024) ne changent pas. « De mémoire » est devenu « vérifiées par Contenu sur la copie de l'open data du 26 décembre 2026 » dans le code (l.1263) et dans FORMAT.md.

**Commandes** (premier plan, chacune sous une minute)
- `node --test "tests/socle/*-sans-base.test.ts"` : 325 tests, 325 passent, 0 échec. Le fichier des contrôles en a 75.
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur.
- `npm run controle` : OK.
- Vrai lot, comptes seuls, avec les premiers jours du 21 et du 22 décembre : 34 textes, OK, mêmes comptes qu'avant.

**Migration : non.** Seuls le code et la documentation changent.

**Doutes**
1. Les tests avec base n'ont pas tourné. Deux lignes de `textes.test.ts` sont adaptées à l'aveugle (l.329 et 332), et les imports ont seulement été rejoués en mémoire.
2. Pour trois vérifications de sûreté, j'ai fait passer le vrai lot et le lot inventé dans les contrôles par trois petits scripts du scratchpad (`backend-legislatures.ts`, `backend-sim-329.ts`, `backend-sim-imports.ts`). Ils n'affichent que des nombres et des noms de contrôles, jamais un contenu.
3. J'ai touché `textes.ts` (quatre lignes, le refus en ligne du 99), alors que l'autre agent travaille sur le serveur : un petit conflit de fusion est possible.
4. La fenêtre de la note compte 28 textes, pas 28 soirs : avec des soirs sans texte, elle couvre plus de quatre semaines. Je n'y ai pas touché.
5. D-197 point 1 dit « antérieur au jour où le texte s'ouvre », et le délai se compte jusqu'au jour de jeu (13 jours avant l'ouverture, ou 6 si le délai passe à 7). À faire confirmer avant de passer à 7.
