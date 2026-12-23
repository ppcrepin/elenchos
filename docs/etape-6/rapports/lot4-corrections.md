<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 4 : corrections de la revue

Les quatre points sont corrigés, un commit par point, par-dessus `0799cb5`, sans réécriture. Les deux `tsc`, `controle`, `build` et le socle entier passent : 755 sur 755. **Migration : non.**

Copie : `(copie du lot 4)`, branche `worktree-agent-aa5d7c0114f2af4a2`. Rien n'est poussé.

## Ce qui est fait

**1. Constat 1 : les anciens membres** (`3c84561`)
- Le serveur n'envoie plus leur nombre, seulement `'aucun'`, `'un'` ou `'plusieurs'`.
- La forme est celle de la question 2 du rapport : type `AnciensMembres`, même champ `anciensMembres`.
- Fichiers touchés : `jeu/src/contrat.ts`, `jeu/CONTRAT.md` 2.6 (la ligne de `POST /api/cercle/titres`) et `routes/cercles.ts`.
- Dans les tests, les attentes `0`, `1` et `2` sont devenues `'aucun'`, `'un'` et `'plusieurs'`.
- Le lot 5 doit adapter son écran et son faux serveur.

**2. Constat 2 : un seul lecteur des tempéraments**
- Fusions de la branche du lot 1 : d'abord `7d34eab` (commit `7c60373`), puis `bcede92` par-dessus (commit `63badbf`), sans conflit.
- `figerLesTemperaments` n'est pas touché : son corps est identique octet pour octet à celui de `bcede92`.
- La correction elle-même est dans le commit `ef70714` :
  - **Le lecteur.** `temperamentsDuCercle(c, cercle, membres)` reprend ma lecture : il ne lit rien si la liste est vide, garde la garde sur `depuis`, et rend des codes dans l'ordre du moteur.
  - **Ses appelants.** `sousLesVisages` l'appelle. `TEMPERAMENT_DU_NOM` et `codeDuTemperament` sont retirés.
  - **La personne.** `temperamentsDeLaPersonne` prend la même garde sur `depuis`.
  - **Les tests du lot 1** (ex-lignes 383-390 et 444-454) passent la liste de `membresDuCercle` par une petite aide, `sousUnVisage`.
  - **Un test neuf** dans `cercle-vu.test.ts` vérifie que Moi et Le Cercle disent la même chose. Le Tranché d'Inès est absent le dimanche à 17:59:59 et présent à 18h ; les tempéraments de Hugo portent le nom de leur cercle.

**3. Constat 4 : les cas A, B et C** (`7c41552`)
- Ils sont dans `cercle-vu.test.ts`, à partir d'une aide commune, `rienNeBouge` :
  - **A** : après 18h et le lendemain, réponse en retard comprise ;
  - **B** : un dimanche ;
  - **C** : la manche du jour de celui qui regarde, avec la carte de Marie.
- La série de textes va maintenant jusqu'au dimanche 22, comme chez le relecteur.

**4. Constat 8 : la petite correction** (`0522c18`)
- Le moteur (`sousLeVisage`) rend des codes, et `temperamentsDuCercle` s'appuie sur lui pour le partage et l'ordre. Le test du moteur suit (`tests/regles/journees.test.ts`, 2 lignes).
- `milliemes` et `curseurAffiche` vivent dans un fichier neuf, `jeu/src/serveur/curseurs.ts`. `cercles.ts` et `proche.ts` les lisent là : le cycle d'imports est cassé.
- `entree.ts` les réexporte, pour ne pas toucher à `moi.ts`, `emporter.ts` ni aux tests qui les importent.

## Commits
`3c84561`, `7c60373` (fusion), `63badbf` (fusion), `ef70714`, `7c41552`, `0522c18`.

## Vérifications (état final, PostgreSQL 16 jetable sur le port 55104, arrêté et effacé ensuite)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | propres |
| `npm run -s controle` | OK |
| `npm run -s build` | 179/179 |
| Socle entier | 755/755 (`(scratchpad de la session) lot4-r-socle.txt`) |
| `tests/regles` et `tests/interface` (le moteur a changé) | 147/147 |
| `cercle-vu.test.ts` | 28/28 (14 tests, chacun dans les deux modes) |

Les modes sont choisis fichier par fichier : 15 des 56 fichiers du socle font tourner les deux. `cercle-vu.test.ts` et `temperaments.test.ts` en font partie.

Pendant le travail, à chaque commit, je n'ai lancé que les deux `tsc` et les tests concernés. La suite complète n'a tourné que sur l'état final.

## Contre-épreuves
Chaque fois, une seule modification, puis annulée. Sorties dans `(scratchpad de la session) lot4-contre/`.

| # | Modification | Résultat |
|---|---|---|
| c12 | Le lecteur unique sans la garde sur `depuis` | « sous les visages » échoue |
| c13 | `temperamentsDeLaPersonne` sans la garde sur `depuis` | le test neuf de la personne échoue |
| c14 | Le lecteur attribue un tempérament de cercle à n'importe quel membre | « sous les visages » échoue |
| c15 | Les deux gardes de la règle 19 décalées d'un jour (J−1) | A, B, C, les barres, les réponses inversées et l'écran d'un proche échouent |
| c16 | Une manche pas encore révélée admise | C, l'écran d'un proche et le passage de 18h échouent |

## Lignes à fusionner dans les fichiers partagés
- **`jeu/CONTRAT.md` 2.6** : une ligne, celle de `POST /api/cercle/titres`.
- Le reste de la liste du rapport précédent est inchangé : `routes/index.ts`, `routes.ts`, `deviner.test.ts`, la liste `PAS_ENCORE_SERVIES` de `serveur-http.test.ts`, et `cercles.test.ts` (lignes 400 et 427).

## Changements de contrat
- **Fait** : `anciensMembres` vaut `'aucun' | 'un' | 'plusieurs'` (2.6 et `contrat.ts`).
- **Proposé, pas écrit** : ajouter au 2.10 et à la partie 3 la garde sur `depuis`, valable pour Le Cercle comme pour Moi.

## Textes `A_ECRIRE`
Aucun nouveau.

## Limites
- **Moi ne passe pas encore par la garde.** `routes/moi.ts` (`sesTemperaments`) a toujours sa propre requête, sans la garde sur `depuis`. Elle ne passe donc pas par `temperamentsDeLaPersonne` : c'est au lot 6 de l'y brancher.
- **Le lot 5** doit adapter son écran et son faux serveur à `'aucun' | 'un' | 'plusieurs'`.
- **Le constat 5** (Deviner doit appeler `portraitsVus`) reste pour l'intégration. **Les constats 3 et 6** partent en Game design. **Le constat 7** (pas de limite sur la liste des surprises) n'est pas traité.
- **Le calcul du lot 1 et la lecture du lot 4 n'ont pas tourné ensemble** : mes tests écrivent les tempéraments à la main dans la table.
- **Tests navigateur** : non lancés.

## Décisions touchées
- règle 4, R7, D-045 point 2 (les anciens membres)
- règle 13, P-26 (la garde sur `depuis`)
- règle 19 / D-010 lecture A, P-27 a (les cas A, B et C)
- règle 13 et R9 (le moteur rend des codes)
