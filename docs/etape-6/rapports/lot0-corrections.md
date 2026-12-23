<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 0 : corrections de la revue

## Ce qui est fait

J'ai fait les huit corrections demandées dans un seul commit, **`fd7e56c`**, par-dessus `2734213`. Aucun commit n'est réécrit et rien n'est poussé.

1. **Constat 1** (la limite des tests de la liste) :
   - **La limite** : une coquille qui lève `PasEncoreConstruit` répond toujours `introuvable`, et passe pourtant les trois tests une fois sa ligne retirée.
   - **Où elle est écrite** : dans le commentaire de `PAS_ENCORE_SERVIES` (`jeu/tests/socle/serveur-http.test.ts`) et au point 14 du contrat.
   - **La consigne qui suit** : le lot qui sert une route ajoute un test socle qui en obtient une vraie réponse, un statut 200 avec des données. Le commentaire dit aussi pourquoi un test commun ne suffit pas : sans session, la route répond `non_connecte` avant d'arriver à son traitement.
2. **Constat 2** : les trois règles sont ajoutées en tête de `jeu/DECISIONS-TECHNIQUES.md`.
   - Dans sa copie, un lot écrit sa migration sous le premier numéro libre, et le gardien la renumérote à la fusion.
   - Le numéro ne s'écrit nulle part ailleurs : ni dans le code, ni dans les tests, ni dans les commentaires.
   - Chaque lot dit « migration : oui ou non » dans son rapport, dès qu'il le sait.
3. **Constat 3** :
   - Le contrat et l'en-tête de `jeu/src/serveur/routes/quitter.ts` disent maintenant « la migration de Quitter (numéro : `DECISIONS-TECHNIQUES.md`, en tête) ».
   - Le point 14 n'écrit plus aucun numéro.
   - Au point 11, « décidé par le plan » devient « proposé par le plan du jeu entier (partie C), à trancher par le lot 7 ».
   - Une recherche dans `src` et `tests` ne trouve aucun numéro réservé.
4. **Constat 4** : la ligne « par pages, dans l'application (D-112) ; le serveur rend toute la liste » est ajoutée à trois endroits :
   - en 2.6, dans les titres passés ;
   - en 2.10, à « Voir tout » ;
   - en 2.11, dans l'historique.
5. **Constat 6** : la dernière puce du point 14 cite maintenant `portrait_dimanche.nettes`, qui garde les tensions nettes en huit bits (`src/base/migrations/0001-tables.sql`).
6. **Constat 7** : une ligne de commentaire au-dessus du test du journal dit qu'il dépend du test d'avant et qu'il échouerait lancé seul.
7. **`jeu/src/serveur/routes/etat.ts`, ligne 9** : le commentaire dit maintenant `premierCercle  quitter.ts (lot 7)`.
8. **Lecture 4** (Mes titres d'un cercle quitté) : au point 14, elle est « à faire trancher par le porteur, après Game design et Juridique ». J'ai ajouté le motif de la revue : la règle 14 dit que Le Sans-Faute vit « dans Mes titres », sans réserve. J'ai aussi changé la phrase de 2.11 dans le même sens, pour que les deux endroits ne se contredisent pas.

## Vérifications

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | OK | — |
| `npm run -s controle` | OK | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/lot0-controle-3.txt` |
| `serveur-http.test.ts` et `routes-sans-base.test.ts`, sur PostgreSQL 16 jetable (port 55100) | 23/23 | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/lot0-test-corrections.txt` |

La base est arrêtée et `/tmp/pg-lot0` est effacé.

## Lignes à fusionner

Les cinq fichiers changés, tous dans `fd7e56c` :
- `jeu/CONTRAT.md`
- `jeu/DECISIONS-TECHNIQUES.md`
- `jeu/src/serveur/routes/etat.ts`
- `jeu/src/serveur/routes/quitter.ts`
- `jeu/tests/socle/serveur-http.test.ts`

## Ce qui reste, hors de ce lot

- **`moi.ts`, lot 6** : il rend encore un `premierCercle` qui ne sert plus, et son en-tête cite des routes qui ne sont plus les siennes.
- **`cercles.ts`, lot 4** : l'en-tête est faux aux lignes 5 et 6 (constat 5), et aux lignes 34 à 36.
- **`src/base/LISEZMOI.md`, ligne 119, lot 7** : le paragraphe doit renvoyer à la réservation, sans recopier de numéro.

## Le reste du rapport

- `A_ECRIRE` posés : aucun.
- Migration : non.

**Limites**
- Les tests navigateur ne sont pas lancés : aucun fichier d'interface n'est touché.
- La relecture du contrat par Cohérence reste due.

**Décisions touchées**
- D-112 : la ligne sur les pages est reprise dans le contrat.
- D-110 point 3 : la lecture 4 monte au porteur.
- Aucune autre décision ne change.
