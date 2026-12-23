# Lot 1 : le verrou du cercle

*Recopié par l'orchestrateur. Commit `bcede92`, par-dessus `7d34eab`, branche `worktree-agent-a58b9c6f06bcee349`.*

`figerLesTemperaments` prend désormais le verrou du cercle, celui de « Quitter », avant toute lecture. Un départ et un figeage en même temps ne font plus échouer le figeage et ne laissent aucune ligne du partant. **Migration : non.**

## Ce qui a changé

**Dans `jeu/src/serveur/temperaments.ts`.**
- Le verrou se prend juste après les contrôles faits sans la base (forme de l'identifiant, dimanche) : `pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))`.
- La clé est celle de `quitter.ts` du lot 7 et du déclencheur d'entrée (`membre_avant_entree`). L'identifiant est écrit sous sa forme canonique (`::uuid::text`). Pour un identifiant en minuscules, la clé est identique à celle du lot 7.
- Aucun verrou de joueur n'est pris. L'ordre « le cercle, puis le joueur » reste donc respecté pour qui en prend un ensuite.
- Effet : un départ ou une entrée dans le cercle attend la fin du figeage, ou le figeage attend la leur. Puis le figeage relit les membres.
- L'en-tête porte une garantie 5 qui le dit, avec une consigne pour l'appelant (voir plus bas, pour le lot 3).

**Dans `jeu/tests/socle/temperaments.test.ts`.** Deux cas, joués dans les deux modes. Le départ y est rejoué en SQL comme le fait `quitter.ts` du lot 7, car sa route n'est pas dans cette copie : verrou du cercle, verrou du joueur, tempéraments de la personne s'il s'agit de son dernier cercle, puis sa place.
- **Le départ d'abord, laissé ouvert.** Le figeage l'attend, se termine sans erreur et n'écrit rien du partant. Le Mesuré qu'il tenait est effacé par le départ.
- **Le figeage d'abord, laissé ouvert.** Il a déjà écrit le Tranché du partant. Le départ l'attend, puis efface cette ligne.
- Dans les deux cas, aucune ligne du partant ne reste.

## Vérifications

Toutes les sorties sont dans le scratchpad de la session (`lot1-verrou-*.txt`). La base jetable du port 55101 est arrêtée et son dossier supprimé.

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 erreur |
| `tsc -p tsconfig.interface.json` | 0 erreur |
| `npm run -s controle` (avant et après le commit) | OK |
| `npm run -s build` | 179 sur 179 |
| Test du lot (port 55101) | 64 sur 64, puis 3 nouvelles fois 64 sur 64 |

## Contre-épreuves

- **Sans le verrou**, les deux cas échouent dans les deux modes.
  - Le départ d'abord : le figeage est refusé par la base, avec l'erreur `42501`. C'est le constat de la revue, reproduit.
  - Le figeage d'abord : le départ ne l'attend pas.
- **Les 26 contre-épreuves précédentes**, rejouées, échouent toujours toutes. Une fois le module rétabli, les 64 tests passent.

## Pour le lot 3 : un risque d'interblocage, vérifié

Le cas : avant d'appeler `figerLesTemperaments`, dans la même transaction, `titresDuCercle` écrit un titre qui désigne un membre pendant que ce membre part. Alors les deux transactions s'attendent mutuellement :
- le départ tient le verrou du cercle et attend la ligne du titre ;
- le figeage attend le verrou du cercle.

Vérifié par un essai jetable, non commité. La base coupe l'interblocage (`40P01`) et c'est le départ qui échoue : le joueur verrait son « Quitter » refusé une fois.

La correction : prendre le même verrou au début de la branche qui fige, avant d'écrire les titres. Ce verrou peut se reprendre sans risque dans la même transaction. Dans l'essai, avec cette correction, il n'y a plus d'erreur.

## Pour le lot 7

`quitter.ts` accepte un identifiant de cercle en majuscules (`NUMERO` autorise `A-Z`) et calcule la clé du verrou sur le texte tel quel. Un identifiant en majuscules donne une autre clé que celle de l'entrée et celle du figeage : le verrou ne protège plus. Prendre `$1::uuid::text`, ou refuser les majuscules, corrige cela.

## Ce qui n'est pas touché

Aucun fichier partagé, aucune route, aucune règle de la base, aucun mot à l'écran. Aucune décision modifiée : le lot applique toujours la règle 13.
