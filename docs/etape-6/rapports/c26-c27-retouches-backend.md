<!-- Back-end, 1er janvier 2027 : trois retouches de C22 et du lot inventé après la seconde revue, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

Les trois retouches sont faites et commitées dans l'arbre `(scratchpad) wt-c26`, branche `d197-c26-c27` : commit `c611d7bf`, par-dessus `3c96a99d`. Rien n'est poussé. Les 11 lignes de la table remplies par Contenu n'ont pas bougé.

**1. Un équivalent qui n'est pas un groupe du lot (N1)**
- Un tel équivalent est maintenant refusé, avec son propre motif « équivalent inconnu », une seule fois par identifiant. Il n'entre plus dans le compte comme un groupe de plus (`jeu/src/serveur/controles-textes.ts`, l.1159 à 1165).
- Les groupes connus sont ceux de la copie de l'open data quand elle est passée, sinon les lignes de groupes du fichier dans la législature du lot.
- Le test de forme de la table (`textes-sans-base.test.ts`, l.975) vérifiait déjà qu'aucun `actuelle` n'est un `precedente`. J'ai rendu ce point explicite, et ajouté que la table n'est pas vide.
- Le nouveau test du refus (l.988) couvre :
  - une faute de frappe sur deux lignes de la table : un seul constat ;
  - un organe de 2022-2024 pris pour un groupe d'aujourd'hui : refusé ;
  - avec la copie de l'open data : un équivalent absent de la copie est refusé ;
  - aucune « égalité des groupes » sur l'identifiant fautif.

**2. Le commentaire de la table** (l.1294)
- Il dit maintenant que la table est remplie par Contenu le 1er janvier 2027, depuis sa table de correspondance, tirée de sa copie des élus et des organes du 26 décembre 2026, et qu'elle est à refaire si cette copie change.
- Il rappelle aussi qu'un changement de la table demande une mise en ligne du code.
- J'ai mis FORMAT.md à jour de même (partie 4 et ligne C22), avec le nouveau refus.

**3. Le lot inventé par défaut refusé en local (N2).** Les dates ne changent pas ; trois endroits de `jeu/outils/lot-invente.ts` le disent désormais :
- l'en-tête (l.23) : le dernier vote tombe 41 jours avant le premier jour ; au premier jour par défaut (15 février 2027), le lot est refusé jusqu'au 5 janvier 2027 inclus (« vote après l'import »), et il faut alors donner un premier jour plus proche ;
- l'aide de la commande (l.141) dit la même chose ;
- après écriture (l.150), l'outil affiche la date du dernier vote et prévient que, importé ce jour-là ou avant, le lot est refusé.

**Commandes** (en premier plan, chacune sous une minute)
- `node --test "tests/socle/*-sans-base.test.ts"` : 326 tests, 326 passent, 0 échec (325 avant, plus le nouveau test).
- `npm run typer` : 0 erreur. `npm run typer:interface` : 0 erreur.
- `npm run controle` : OK. Vrai lot : 34 textes, OK, mêmes comptes qu'avant (C4 1 note, C16 6 confirmés, C17 4, C18 10, C22 1 note, C24 6 confirmés et 1 note, C27 2 notes).

**Migration : non.**

**Limite à connaître.** Sans copie de l'open data, ce qui est le cas de l'import du serveur, un équivalent doit être une ligne de groupes du fichier dans la législature du lot. Si un groupe d'aujourd'hui n'avait aucune raison dans les textes actuels du lot, Contenu ne pourrait pas ajouter sa ligne, refusée comme inutilisée, et son équivalent serait refusé. En pratique, le contrôle d'égalité entre groupes oblige déjà chaque groupe d'aujourd'hui à fournir des raisons.
