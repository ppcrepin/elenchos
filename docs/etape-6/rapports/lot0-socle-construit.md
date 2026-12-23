<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 0 : le socle — construit

## Ce qui est fait

- **Le registre** (`jeu/src/serveur/routes/index.ts`) a deux modules neufs :
  - `proche`, qui sert `POST /api/proche` (lot 4) ;
  - `quitter`, qui sert `POST /api/cercle/quitter` (lot 7).
  
  `POST /api/cercle/titres` passe du module `moi` au module `cercles` (lot 4). `TRAVAIL_DU_MODULE` donne : moi → lot 6, proche → lot 4, quitter → lot 7. L'en-tête du fichier dit pourquoi.
- **Les deux modules minimaux.** Chacun décrit en tête la seule forme que le branchement exige. Leurs tables sont vides, donc les deux routes répondent `introuvable`. Les lots 4 et 7 remplacent ces fichiers en entier.
  - `jeu/src/serveur/routes/proche.ts` : `creerProche(d: DependancesRoutes): { table: TableDuModule<'proche'> }`.
  - `jeu/src/serveur/routes/quitter.ts` : `creerQuitter(d, parties: { avantDepart: AvantDepart }): { table: TableDuModule<'quitter'>; premierCercle(c, ctx): Promise<boolean> }`. Sa partie `premierCercle` rend toujours vrai, comme avant.
- **Le branchement** (`jeu/src/serveur/routes.ts`) :
  - les deux modules sont créés et passés à `assembler` ;
  - `quitter` reçoit `deviner.avantDepart`, comme « Tout effacer » ;
  - la partie `premierCercle` de `GET /api/etat` vient maintenant de `quitter.premierCercle`, et non plus de `moi`.
- **Une seule liste des routes pas encore servies** (`jeu/tests/socle/serveur-http.test.ts`, constante `PAS_ENCORE_SERVIES`). Elle compte une route par ligne, avec son lot : proche, cercle/titres, moi/titres, moi/historique, cercle/quitter. Trois tests s'en servent :
  - un **test neuf** construit la vraie table et vérifie que le serveur sert toutes les autres routes `/api/` du contrat, et aucune de celles de la liste ;
  - le test des réponses `introuvable` parcourt la liste ;
  - le test du journal vérifie « pas encore construit » pour chaque route de la liste.
  
  Le lot qui sert une route retire sa ligne, et rien d'autre.
- **Les numéros de migration réservés** sont dans une courte section en tête de `jeu/DECISIONS-TECHNIQUES.md` :
  - 0013, la coupure ;
  - 0014, Quitter (sûre) ;
  - 0015, la pause ;
  - 0016, les tempéraments ;
  - 0017, le dimanche ;
  - 0018, le cercle vu.
  
  La section rappelle aussi qu'il ne faut aucun trou, et qu'un numéro inutilisé se libère.
- **Le contrat** (`jeu/CONTRAT.md`) est au niveau du jeu entier, d'après les types déjà dans `contrat.ts`, qui ne change pas :
  - **2.6, 2.9, 2.10 et 2.11** : chaque section s'ouvre sur ce qui est servi et ce qui reste à servir, lot par lot. Le détail suit les types : `BarreTension`, `LigneTitrePasse`, les étapes `badge` et `phrase_semaine`, `SurpriseProche`, `MesTitres`, `LigneHistorique`. Les erreurs de Quitter, des titres passés et de l'écran d'un proche sont écrites. Quitter suit le même ordre que « Tout effacer ».
  - **Partie 9** : trois points du point 11, déjà faits, sont barrés (ce qui attend à 18h, les titres avant le lundi 18h, le refus compté une fois). Le point sur `premierCercle` est mis à jour. Un point 14 neuf réunit le jeu entier : routes pas encore servies, qui écrit quoi, migrations, mots (lot M), lectures prudentes à confirmer, et la question des 7 ou 8 tensions.

## Les commits (dans la copie de travail, rien n'est poussé)

- `45ddfed` : le socle (code, test, réservation des migrations).
- `2734213` : le contrat.

## Vérifications

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc` (tsconfig.json et tsconfig.interface.json) | OK | — |
| `npm run -s controle` (avant chaque commit) | OK | `lot0-controle-1.txt`, `lot0-controle-2.txt` |
| `npm run -s build` | 179/179 | `lot0-build-1.txt`, `lot0-build-2.txt` |
| Tous les tests socle, PostgreSQL 16 jetable, port 55100 | 656/656, 2 min 9 s | `lot0-socle-1.txt` |
| Reprise ciblée après les contre-épreuves (serveur-http, routes-sans-base, deviner, lectures, garde-avant-18h) | 46/46 | `lot0-test-final.txt` |
| Tests navigateur | non lancés : aucun fichier d'interface touché | — |

Les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`. La base est arrêtée et `/tmp/pg-lot0` est effacé.

## Contre-épreuves

Le détail est dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/lot0-contre-epreuves.txt`. Chaque fichier a été remis par `git checkout` après l'essai.

1. `proche` sert sa route mais sa ligne reste dans la liste : le test neuf échoue, et les tests d'`introuvable` et du journal aussi.
2. La ligne `POST /api/proche` est retirée alors que la route n'est pas servie : le test neuf échoue.
3. `GET /api/moi`, qui est servie, est ajoutée à la liste : trois tests échouent.
4. `quitter.premierCercle` rend faux : le test `GET /api/etat` (`premierCercle: true`) échoue. C'est la preuve que l'état passe bien par le module `quitter`.

## Lignes à fusionner dans les fichiers partagés

- `routes/index.ts`, `routes.ts`, `CONTRAT.md`, la section de tête de `DECISIONS-TECHNIQUES.md` : tout est dans les deux commits.
- **Un fichier hors de mon lot, une seule ligne, nécessaire pour compiler** : `jeu/tests/socle/deviner.test.ts`, l'appel à `assembler` (vers la ligne 143). `proche: {}, quitter: {}` y est ajouté.
- **À corriger, sans que j'y aie touché** :
  - `jeu/src/serveur/routes/etat.ts`, ligne 9 : le commentaire dit encore `premierCercle  moi.ts (2-14)` ; il devrait dire `quitter.ts (lot 7)`.
  - `jeu/src/serveur/routes/moi.ts` (lot 6) : il rend encore un `premierCercle` qui ne sert plus, et son en-tête cite des routes qui ne sont plus à lui.
  - `jeu/src/serveur/routes/cercles.ts`, lignes 34 à 36 (lot 4) : l'en-tête renvoie encore les titres passés à « l'étape 3 ».
  - `jeu/src/base/LISEZMOI.md` (lot 7, après la coupure) : son paragraphe sur le gardien parle encore de l'ancien numéro réservé à `premierCercle` ; il devrait renvoyer à la réservation.

## Changements de contrat proposés (lectures prudentes, à confirmer)

Ils sont écrits dans le contrat, au point 14 de la partie 9 :
1. Les barres du Cercle placent ton propre curseur comme le voit le cercle, et non ton portrait entier. C'est ce que fait le moteur (`vueDuCercle` sur `portraitVu`). À confirmer par Game design (règle 19).
2. `POST /api/proche` sur son propre membre répond `introuvable` ; l'application ouvre Moi.
3. La marque de `premierCercle` est rangée dans la table `vu`, mais n'est pas un `ObjetVu` : l'application ne peut pas l'envoyer. À trancher par le lot 7 avec 0014. La table `vu` suit aujourd'hui la liste `OBJETS_VU` du contrat.
4. Mes titres ne montre plus les titres d'un cercle quitté : ils restent dans ce cercle, sous « un ancien membre ». Les règles ne disent rien. À confirmer par Game design et Juridique.

## `A_ECRIRE` posés

Aucun.

## Limites

- Le contrat n'est relu ni par Cohérence ni par le Vérificateur.
- Je n'ai pas vérifié que la fabrication minimale acceptée contient les écrans `badge` et `phrase_semaine`. Ils sont aiguillés depuis le 20 décembre 2026 : c'est au lot 3 de le vérifier.
- Le test neuf compare la table construite avec les réglages des tests. Une route servie seulement sous un autre réglage ne serait pas vue.
- Le lien `jeu/node_modules` est créé dans ma copie, comme le brief le demande. Git ne l'ignore pas, parce que c'est un lien : il ne faut pas faire `git add -A`.

## Décisions touchées

- D-110 points 1 et 2 : appliqués, socle du plan.
- D-102 point 1 : les lectures prudentes ci-dessus sont proposées, pas tranchées.
- D-045 point 2, D-066 point 1 : rappelés dans 2.6 et 2.9.
- D-104 point 4, D-106 point 2 : rappelés dans 2.11.
- D-081 point 5 (7 ou 8 tensions) : signalé comme touchant le contrat.
- Le contrat ne fait que grandir : aucun type n'a changé.
