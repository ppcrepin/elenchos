<!-- Back-end, 1er janvier 2027 : corrections du soir sans texte après la revue, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

Tout est dans le commit `1917a686`, posé sur votre fusion `a888708f`, dans l'arbre `(scratchpad) wt-soir`, branche `d198-soir-sans-texte`. Rien n'est poussé.

**Constat 1 : deux comptes sur un même appareil** (`jeu/src/serveur/planificateur.ts`)
- Un soir sans texte, les abonnements à qui rien ne se révèle sont maintenant écartés dans la requête elle-même, avant le choix d'un abonnement par appareil. C'est fait pour Apple et pour le web (`AND a.id <> ALL($3::uuid[])`).
- Ainsi, le compte qui n'a rien ne masque plus l'autre : celui qui a quelque chose à révéler est lu au réveil suivant.
- Test sans base ajouté (`tests/socle/soir-sans-texte-sans-base.test.ts`) : deux comptes sur un même iPhone et un même navigateur, le premier sans rien, le second avec des cartes. Un seul message part par appareil, avec le bon texte, jamais deux fois. La fausse base du test rejoue maintenant l'exclusion puis le choix par appareil, comme la vraie requête.

**Constat 2 : le commentaire du gel** (`jeu/src/serveur/textes.ts`)
- Il reprend maintenant mot pour mot la règle et l'exemple de `FORMAT.md` : importé mardi 10h, le texte du jeudi 18h est servi ; importé mardi 17h45, il est sauté, et celui du vendredi est servi.

**Constat 3 : la répétition avant une mise en ligne de textes**
- L'outil `jeu/outils/controle-textes.ts` prend deux options nouvelles : `--mise-en-ligne AAAA-MM-JJTHH:MM` (heure de Paris) et `--lot-en-ligne <le lot servi aujourd'hui | aucun>`.
  - Tout le contrôle se fait à l'heure prévue.
  - L'outil rejoue le calcul des textes sautés de l'import, sans base, et écrit deux listes : les sautés attendus et ceux que le registre déclare.
  - Il échoue si ces deux listes diffèrent (l'import serait refusé).
  - Il échoue aussi si l'heure tombe entre 17h15 et 18h05 et qu'un texte change de sort selon que l'import arrive avant ou après 17h30 ou 18h.
- Ma lecture de la règle « un texte dans les deux soirs à venir » : le texte concerné est en fait celui du soir d'après, puisque le gel avance d'un jour à 17h30. Je l'ai donc défini comme « un texte dont le sort dépend de l'heure exacte ».
- Tests sans base ajoutés, dans `gel-des-soirs-sans-base.test.ts` : la répétition donne le même compte que l'import lui-même ; la fenêtre ; la ligne de commande (registre juste, registre faux, déclaration trop tôt, options mal données, base vide).
- `jeu/textes/FORMAT.md` :
  - partie 7 : le geste de répétition et la ligne « jamais entre 17h15 et 18h05 pour un lot dont un texte tombe dans les deux soirs à venir » ;
  - partie 10 : le cas rare du retrait qui défige demain soir, avec la conduite à tenir.
- Cette conduite : n'importer aucun allongement avant 17h30 ce jour-là, et ne rien changer au registre.
  - Avec le registre, tout import avant 17h30 est refusé (« texte servi déclaré sauté »), redémarrage compris. C'est sans effet sur le jeu, qui garde son calendrier.
  - Après 17h30, le gel reprend ce soir-là, et l'import suivant passe. Le blocage dure donc au plus jusqu'à 17h30 le jour même, pas indéfiniment.
- Limite de la répétition : elle déduit le calendrier de la base du lot en ligne et de son registre. Un retrait urgent doit donc figurer dans ce lot, sinon elle se trompe.

**Constat 4 : les valeurs vraies, testées avec base** (écrits sans avoir pu tourner, à signaler comme tels)
- `repondre.test.ts` : la ligne d'hier est retirée le temps du test, puis remise.
  - Marie, membre de longue date : `pour_l_instant` et `hierSansTexte: true`.
  - Ugo, arrivé du jour : `false`.
  - Zoé, dans un cercle de deux : `false`.
  - Ligne remise : `aujourd_hui` et `false`.
- `revelation.test.ts` : la révélation du dimanche rend `sansTexte: true` une fois la ligne du lundi retirée, puis `false` une fois remise.
- Une correction à la revue : le calendrier de ce test ne s'arrête pas au dimanche. Le lot inventé couvre 63 jours, d'où le retrait temporaire de la ligne.

**Constat 5 : les cas communs de C21**
- Deux cas ajoutés, avec la clé `jourDuGel`, écrite seulement quand le cas en a une.
  - `saute-fige-par-le-gel` : contrôlé à 17h59, le texte déclaré sauté est accepté ; attendu : aucun constat.
  - `saute-hors-du-gel` : contrôlé trois jours de jeu trop tôt ; attendu : « sauté avant son jour ».
- `tests/socle/c21-cas-communs.json` est régénéré (74 cas). L'en-tête du fichier explique la clé. Le rejeu depuis le fichier passe.
- Je n'ai pas ouvert le dossier caché : l'outil Python de Contenu n'a pas été lancé sur ces cas. Sans la clé, il rendrait « sauté avant son jour » sur le premier cas, donc il échouerait.
- Ce qu'il doit apprendre (à transmettre) :
  1. Lire la clé facultative `jourDuGel` (« AAAA-MM-JJ »).
  2. Pour un texte déclaré sauté (ligne `saute`) dont le jour n'est pas encore ouvert au jour de jeu de l'import : l'accepter, sans le juger ni le compter, si le jour de jeu du texte (premier jour + rang) vient au plus 2 jours après `jourDuGel`. Sinon, bloquant « sauté avant son jour ».
  3. Sans la clé, la règle d'avant.
  4. Lancé sur un vrai lot, son outil calcule lui-même `jourDuGel` : le jour de jeu une demi-heure après l'heure du contrôle.

**Constats 7 et 8**
- Constat 7 : écrit dans les limites de `jeu/DECISIONS-TECHNIQUES.md` (partie 8.3), avec le cas rare du retrait qui défige demain soir.
- Constat 8, journal : c'était simple et sûr, c'est fait.
  - L'échec de lecture de ce qui attend un joueur, un soir sans texte, n'écrit plus qu'une ligne par soir et par file.
  - L'échec de lecture du calendrier : une ligne par soir dans le créneau de 18h, une par jour avant.
  - Le soir ordinaire ne change pas : `porte-web.test.ts` compte ses lignes « creneau web ».
  - Le test sans base vérifie les deux cas.
- La remarque sur le nombre « rien a reveler », à relire par Juridique, est notée dans les limites.

**Résultats des commandes** (premier plan)
- `node --test "tests/socle/*-sans-base.test.ts"` : 348 tests (345 + 3), 27 suites, 348 réussis, 0 échec, en 10,4 s.
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur.
- `npm run controle` : OK.

**Migration : non.**

**Ce qui reste ouvert**
- Aucun test avec base n'a tourné ici. À lancer en premier : `lancement`, `attente`, `repondre`, `revelation`, puis `npm run test:socle` et `npm run test:navigateur`.
- Le risque relevé par la revue dans `attente.test.ts` (le compteur « message envoyé » compté deux fois) ne touche aucun test : aucun ne lit ce compteur.
- L'outil Python de Contenu doit apprendre `jourDuGel` (les points 1 à 4 ci-dessus) avant le premier sauté déclaré.
- Constat 6 (les entrées du journal des décisions) : chez vous. Il couvre l'heure de la règle d'exploitation de D-166 point 3, les deux lectures de D-198 point 2, et la phrase de D-198 point 8 à changer : « un soir vide ne se rattrape que jusqu'à l'avant-veille 17h30 ».
- Constat 9, tailles fixes : rien à faire. Aujourd'hui garde 133 octets de marge, et le test sans base dira quand un champ la dépasse.
