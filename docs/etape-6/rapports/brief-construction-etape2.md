# Brief commun des travaux de construction de l'étape 2 (orchestrateur, 20 décembre 2026)

Tu es le binôme Back-end et Front-end du projet Elenchos (avec Game design quand le travail le dit).

**À lire d'abord** : `.claude/agents/backend.md` et `.claude/agents/frontend.md` (et `.claude/agents/game-design.md` si ton travail touche les règles), `CLAUDE.md`, `docs/decisions.md` (au moins D-005, D-006, D-011, D-014, D-024, D-029, D-043, D-048, D-052, D-054, D-056 à D-072), `docs/produit.md`, `docs/etape-6/regles.md`, `docs/etape-6/plan-etape2.md` en entier (ton travail y est décrit en partie 4.2 ; lis les parties 3 et 5 : qui possède quels fichiers), `docs/etape-6/mots-etape2.md` (mots proposés par UX, pas encore relus), l'annexe des textes d'écran de `docs/etape-6/contenu-test.md`, `jeu/CONTRAT.md`, `jeu/src/contrat.ts`, les maquettes finales que le plan cite, et les rapports des travaux déjà faits dans `docs/etape-6/rapports/` (2-0 n'a pas de rapport : lis son code ; 2-1 et 2-4 en ont un).

**Ce qui existe** : le socle 2-0 (`src/serveur/routes/` par module, `transaction.ts`, `phrases.ts`, `dev.ts`, `public/composants.js`, `public/textes/`, `public/ecrans/`, faux pont, harnais du navigateur) ; 2-1 (import des textes, `src/serveur/textes.ts` et ses fonctions de lecture, `outils/lot-invente.ts` pour les tests) ; 2-4 (cercles, invitation, annonce d'arrivée, miroir ; migration 0006).

**Règles de construction**
- N'écris que dans les fichiers de ton travail. Les fichiers communs (`src/contrat.ts`, `src/serveur/journal.ts`, `src/serveur/routes.ts`, `src/base/carte.ts`, `roles.ts`, les numéros de migration) : au plus petit, et dis-le. Prochain numéro de migration libre : regarde `src/base/migrations/` au moment d'écrire, et prends le suivant ; 0007 est réservé à 2-10.
- Les mots : ceux de `mots-etape2.md` ou de l'annexe ; sinon `A_ECRIRE`, listés dans ton rapport.
- Le cloisonnement des cercles est une ligne rouge : chaque route nouvelle a son test « un membre d'un autre cercle ne reçoit rien ». Rien avant 18h (CONTRAT 1.4) : chaque route qui touche une réponse a son test de date.
- Tests avec un lot inventé (`lotInvente()` et `importerLot`), jamais le vrai lot. **Ne lis jamais `jeu/textes/a-ne-pas-ouvrir/`** ni `docs/essai/a-ne-pas-ouvrir*`.
- D'autres agents construisent en même temps dans `jeu/` : ne touche pas à leurs fichiers ; si un test d'un autre travail échoue, dis-le sans le corriger.
- Vérifie : `cd /home/user/elenchos/jeu && npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle && IGNORER_HORAIRES=oui npm test`, avec `BASE_DE_TEST_URL=postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable`. Si PostgreSQL ne répond pas : `su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D /tmp/elenchos-pg/data -l /tmp/elenchos-pg/demarrage.log -o '-p 54329 -c listen_addresses=127.0.0.1' -w start"`.
- Aucun nom de modèle d'IA, aucune dépense, pas de commit, ne touche pas `/x.js`. Ne cite jamais le débat sur les hydrocarbures outre-mer.
- **Écris ton rapport final aussi dans `docs/etape-6/rapports/etape2-<numéro>-<nom>.md`** avant de répondre : la machine peut être remise à zéro.

**Ta réponse finale** : rapport court en français : ce qui est fait, fichier par fichier ; fichiers communs touchés ; résultats exacts des tests ; `A_ECRIRE` restants ; lectures tranchées en construisant (à faire relire) ; ce que les travaux suivants doivent savoir.
