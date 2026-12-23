<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 4 : le cercle vu, serveur — construit

**Migration : non.** Le numéro réservé 0018 n'a pas servi.

## Ce qui est fait
Copie : `(copie du lot)`, branche `worktree-agent-aa5d7c0114f2af4a2`.

**Le Cercle (`routes/cercles.ts`)**
- **Les huit barres.** Elles sont calculées par `vueDuCercle` sur le portrait que voit le cercle : l'entrée et les seules réponses déjà révélées (règle 19, lecture A).
  - Cela vaut pour chaque membre, le joueur compris. Moi et l'écran d'un proche (« toi ») gardent le portrait entier.
  - Deux gardes indépendantes : la requête ne lit pas les textes après J−2, et `portraitVu` les écarte encore.
- **Sous les visages.** On trouve les titres et badges de la semaine, puis les tempéraments.
  - L'ordre et le partage viennent du moteur (`sousLeVisage`) : L'Original et Le Pont de ce cercle, Le Mesuré et Le Tranché de la personne.
  - Un tempérament ne s'affiche qu'une fois passé le 18h du dimanche dont il date (`depuis`). C'est cohérent avec le lot 1, qui écrit `depuis` = ce dimanche.
- **Les titres passés.** Ils sont servis par `POST /api/cercle/titres` (nouvelle route) et par `Cercle.titresPasses`, avec le moteur `titresPasses`.
  - Seules les semaines closes y sont, de la plus récente à la plus ancienne.
  - Chaque ligne donne les titulaires présents dans l'ordre d'arrivée et le nombre d'anciens membres.
  - Ni la surprise, ni un total.
- **Fonctions partagées, exportées** pour `proche.ts` : `membresDuCercle`, `portraitsVus`, `barresDuCercle`, `sousLesVisages`, `titresPassesDuCercle`, `visageDe`.

**L'écran d'un proche (`routes/proche.ts`, écrit en entier, module « proche »)**
- Il donne ses distinctions et les huit paires de curseurs : d'abord celles où les deux curseurs sont nets, puis l'ordre fixe.
- Il donne ses surprises, de la plus récente à la plus ancienne :
  - seulement les manches où je devinais, une fois révélées ;
  - avec la même redistribution que la révélation entre cartes identiques ;
  - `tuPensais: null` si la personne posée est partie.

**Points demandés en cours de route**
- **Lot 2 fusionné** (`f0eebd9`, commit `d673196`). Ses trois lignes sont gardées mot pour mot : l'import de `membresActifs` et les deux bandeaux.
- **En-tête de `cercles.ts` corrigé.** Les lignes 5-7 et 34-36 ne renvoient plus à l'étape 3 ni au module « moi ». Le commentaire « « actif » vaut ici « membre » » est remplacé par la règle réelle : le bandeau compte les membres hors pause, tout le reste compte les membres.
- **Constat 5 de la revue du lot 1.** `membresDuCercle` rend une liste vide si le joueur déclaré n'est pas membre. Tout le cercle vu part de cette liste ; `sousLesVisages` et `titresPassesDuCercle` ne lisent rien sans membre. Le test prouve que la base laisse bien un invité lié lire la place de celle qui l'invite.
  - Je n'appelle pas `temperamentsDuCercle` du lot 1 : je lis la table moi-même par `sousLeVisage`, comme le brief le demandait. Je n'ai donc pas fusionné le lot 1.
- **Les deux lectures du lot 0** sont écrites dans un test :
  - sur les barres, mon curseur est celui que voit le cercle ;
  - `POST /api/proche` sur soi-même répond `introuvable`.
- **Chaque route servie a son test socle** avec une vraie réponse (statut 200 et données).

## Commits
- `b79e65e` Lot 4 : le cercle vu, côté serveur
- `d673196` Fusion du lot 2 dans le lot 4 (conflits résolus)
- `1de8b32` Lot 4 : l'en-tête de routes/cercles.ts dit la pause du lot 2
- `0799cb5` Lot 4 : rien du cercle vu pour qui n'en est pas membre

Rien n'est poussé. Le lien `jeu/node_modules` n'est pas commité.

## Vérifications (état final)
| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsconfig.interface.json` | propres |
| `npm run -s controle` | OK (sortie : `(scratchpad de la session) lot4-controle-3.txt`) |
| `npm run -s build` | 179/179 |
| Socle complet, PostgreSQL 16 sur le port 55104 | 683/683 (`(scratchpad de la session) lot4-socle-2.txt`) |
| Nouveau test `jeu/tests/socle/cercle-vu.test.ts` | 20/20 : 10 tests, dans les deux modes de la base |
| Tests navigateur | non lancés (aucun touché ; `bout-en-bout` n'ouvre pas Le Cercle) |

PostgreSQL est arrêté et `/tmp/pg-lot4` supprimé.

Ce que couvre le nouveau test :
- les barres ;
- les réponses inversées : 5 variantes des réponses de Marie aux deux textes pas encore révélés, des sorties identiques à l'octet près pour Paul, Hugo et Inès à 10h et à 17:59:59, puis un changement à 18h ;
- les distinctions, et le Tranché encore absent avant son dimanche ;
- les titres passés, « un ancien membre » et le Pas de Côté d'un partant effacé ;
- l'écran d'un proche, et la surprise du jour qui n'arrive qu'à 18h ;
- les refus, l'invité lié et le traceur d'un autre cercle ;
- les lectures sans effet.

## Contre-épreuves
Chaque fois, une seule modification est faite, puis annulée. Sorties dans `(scratchpad de la session) lot4-contre/`.

| # | Modification | Résultat |
|---|---|---|
| 1 | Les deux gardes de la règle 19 ôtées (portrait entier) | les barres, les réponses inversées et l'écran d'un proche échouent |
| 2 | Le filtre SQL seul ôté | passe : le moteur tient seul |
| 3 | `portraitVu` seul ôté | passe : la requête tient seule |
| 4 | Sans la garde sur la date `depuis` | les distinctions échouent |
| 5 | La semaine en cours admise dans les titres passés | les titres passés échouent |
| 6 | Une manche pas encore révélée admise | l'écran d'un proche et le passage de 18h échouent |
| 7 | La manche d'un autre devineur admise | l'écran d'un proche échoue |
| 8 | Sans la redistribution | l'écran d'un proche et le passage de 18h échouent |
| 9 | Son propre visage admis | les refus échouent |
| 10 | Les paires de curseurs dans l'ordre fixe seulement | l'écran d'un proche échoue |
| 11 | Sans la garde des non-membres | le test de l'invité lié échoue : Nina recevait la place de Marie |

## Lignes à fusionner dans les fichiers partagés
- **`routes/index.ts`** :
  - `'moi', 'proche', 'dev',`
  - `proche: 'lot 4'`
  - `'POST /api/cercle/titres': 'cercles'`
  - `'POST /api/proche': 'proche'`
  - À la fusion, prendre la version du lot 0, qui contient déjà ces entrées et « quitter ».
- **`routes.ts`** :
  - `import { creerProche } from './routes/proche.ts';`
  - `const proche = creerProche(d);`
  - `proche: proche.table,` dans l'assemblage
- **`tests/socle/deviner.test.ts`, ligne 143** : `proche: {}`. Le lot 0 a la même chose, plus `quitter: {}`.
- **`tests/socle/serveur-http.test.ts`** : à la fusion avec le lot 0, ôter de `PAS_ENCORE_SERVIES` les lignes `'POST /api/proche'` et `'POST /api/cercle/titres'`. Ma retouche locale de la liste des 404 n'est alors plus utile.
- **`tests/socle/cercles.test.ts`, lignes 400 et 427** : nouveau titre du test, et `[c.barres.length, c.titresPasses, …]` vaut `[8, true, true, false]`. Le lot 7 touche aussi ce test.
- **Conflits probables avec le lot 1 : aucun.** Ses deux fichiers sont neufs.

## Changements de contrat proposés
1. **2.6, `barres`.** « Le curseur de chaque membre, le joueur compris, est celui que voit le cercle (règle 19). Dans Moi et pour « toi » sur l'écran d'un proche, c'est le portrait entier. »
2. **2.6 et 2.10, `distinctions`.** « Un tempérament n'apparaît qu'après le 18h du dimanche dont il date (`depuis`). »
3. **2.6, titres passés.**
   - Seulement les semaines closes, jusqu'au dernier dimanche dont le 18h est passé.
   - Un badge est rangé dans la semaine du jour où il s'annonce, et n'y entre qu'à la clôture de cette semaine.
   - Titulaires présents dans l'ordre d'arrivée ; anciens membres comptés ligne par ligne.
   - Une semaine sans ligne n'est pas listée. `Cercle.titresPasses` est vrai s'il existe au moins une semaine close avec une ligne.
4. **2.10, `POST /api/proche`.**
   - Sur soi-même : `introuvable`.
   - Une surprise vient d'une manche où le joueur devinait, révélée, dont une carte comptée pour ce proche après la redistribution porte le verdict « faux ».
5. **Pour un joueur non membre du cercle** : rien du cercle vu (`introuvable`).

## Textes `A_ECRIRE`
Aucun côté serveur. « Tu pensais à un ancien membre » est au front ; `CONTRAT.md` le liste déjà.

## Limites
- **Lectures prudentes à confirmer :** les points 1 à 5 ci-dessus, la règle ne les disant pas mot pour mot.
- **Deux lecteurs de la table des tempéraments :** le mien et `temperamentsDuCercle` du lot 1, qui n'a pas la garde sur `depuis`. Il en faudrait un seul : à arbitrer à la fusion.
- **Coût :** chaque Le Cercle déchiffre toutes les réponses déjà visibles de ses membres. C'est acceptable à 8 membres, mais non mesuré.
- **Commits :** les contrôles ont été relancés après la fusion et la correction de l'en-tête, pas avant ces deux commits. Ils sont verts sur l'état final.

## Décisions touchées
- règle 19 / D-010 (lecture A), P-27 a, P-26
- R9, règle 13, R7, R4 / règle 11
- D-045 point 2, D-066 point 1, D-067
- R12 / D-024, D-081 (les huit tensions), règle 20, règle 5 (via le lot 2)
- E3 (son propre visage ouvre Moi)
