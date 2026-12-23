<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 1 : corrections de la revue

Les trois corrections demandées sont faites. Elles sont dans un commit par-dessus `5e4061b`, sans réécriture d'historique. **Migration : non.** Aucune route servie, aucun fichier partagé touché.

## Ce qui est corrigé

**Constat 1 : la garde du dimanche suivant** (`jeu/src/serveur/temperaments.ts`).
- `figerLesTemperaments` refuse désormais, sans rien écrire, une heure déclarée au dimanche suivant 18h ou après. Le message est « le dimanche suivant est déjà révélé ».
- Un dimanche se fige donc entre ce dimanche 18h et le dimanche suivant 18h, ce dernier instant exclu. J'ai choisi d'exclure 18h00 pile, car le dimanche suivant est révélé à cet instant-là.
- La phrase est ajoutée à la garantie 1 de l'en-tête.
- Le test reprend le cas du relecteur : le dimanche d'avant, figé ce dimanche à 18h10. Il ajoute ce dimanche figé le dimanche suivant à 18h00. Les deux sont refusés et la table ne change pas. À 17h59:59 le dimanche suivant, le figeage passe et ne change rien.

**Constat 2 : les quatre cas manquants** (`jeu/tests/socle/temperaments.test.ts`).
- **Première réponse plus ancienne que la fenêtre.** Le joueur a répondu au jour − 58, pas au jour − 56. Il obtient Le Tranché. C'est le cas 1 du relecteur.
- **Deux tempéraments tenus, un seul perdu.** Côté personne, c'est le cas 2 du relecteur : il garde Le Tranché, avec son « depuis », et perd Le Mesuré. Je l'ai aussi ajouté côté cercle : un membre tenait L'Original et Le Pont, il garde L'Original et perd Le Pont. Ainsi les deux effacements sont couverts.
- **Arrivée à 18h00 pile.** Deux bornes sont testées :
  - un membre entré à 18h00 pile le jour d'un texte ne compte pas sur ce texte (le joueur « N » du cas « Arrivée », avant à 19h) ;
  - un membre entré au dimanche 18h00 pile n'entre pas dans la taille du cercle (le joueur « Z » du cas « Dimanche », avant le lundi à 10h).
- **Une réponse qui ne s'ouvre pas.** Elle est chiffrée avec une autre clé. Le figeage lève une erreur et n'écrit rien. Sans ce refus, il aurait écrit un Original.

Le test compte maintenant 60 tests, dans les deux modes de la base.

**Lectures C, E et F** (`jeu/src/regles/temperaments.ts`). Trois lignes sont ajoutées au commentaire du moteur, sous « Lectures de l'appelant » :
- « sur un texte, seuls comptent les membres qui l'étaient à sa fermeture (18h, le jour du texte) » ;
- « pour la personne, la première réponse est celle au premier texte du jour, jamais une réponse d'entrée » ;
- « le figeage se fait chaque dimanche, même si le cercle a dormi ».

J'ai aussi corrigé la phrase du moteur qui décrit son entrée (« membres actuels du cercle, déjà membres à sa fermeture »). Sinon le moteur se contredisait. Aucune règle du moteur n'a changé : ses 56 tests passent.

## Commit

`7d34eab` — « Lot 1 : corrections de la revue de code (tempéraments) ». Il porte sur trois fichiers : le module, le test et le commentaire du moteur. Rien n'est poussé, et le lien `jeu/node_modules` reste hors commit.

## Vérifications

Les sorties sont dans `(scratchpad de la session) `.

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc -p tsconfig.json` | 0 erreur | `lot1-corr-tsc.txt` |
| `tsc -p tsconfig.interface.json` | 0 erreur | `lot1-corr-tsc-interface.txt` |
| `npm run -s controle`, avant et après le commit | OK | `lot1-corr-controle.txt`, `lot1-corr-controle-apres-commit.txt` |
| `npm run -s build` | 179 sur 179 | `lot1-corr-build.txt` |
| Test du lot (base jetable, port 55101, deux modes) | 60 sur 60 | `lot1-corr-test-lot.txt` |
| Test du lot avec les tests du moteur | 116 sur 116 | `lot1-corr-socle.txt` |

La base jetable est arrêtée, et son dossier `/tmp/pg-lot1` est supprimé.

## Contre-épreuves

J'ai rejoué les 26 mutations : les 20 de départ, et 6 nouvelles, dont les 4 que la revue avait trouvées non détectées. Toutes font échouer le test. Une fois le module rétabli, les 60 tests passent.

Le script est `…/scratchpad/lot1-contre-epreuves.py`. Le résultat est dans `…/scratchpad/lot1-corr-contre-epreuves.txt`.

| Mutation | Test qui la prend |
|---|---|
| Première réponse cherchée seulement dans la fenêtre | première réponse plus ancienne que la fenêtre |
| Un tempérament perdu emporte l'autre | deux tenus, un perdu ; et la marge de L'Original |
| Arrivée à 18h00 pile comptée sur le texte | lecture C, 18h00 pile |
| Réponse illisible sautée en silence | réponse qui ne s'ouvre pas |
| Arrivée au dimanche 18h00 pile comptée dans la taille | lecture B, 18h00 pile |
| Sans le refus au dimanche suivant | refus au dimanche suivant |

## À transmettre au lot 3

La nouvelle garde lève une erreur. Le lot 3 ne doit donc appeler `figerLesTemperaments` que pour le dernier dimanche révélé. Si `titresDuCercle` fige un dimanche plus ancien, par exemple à la lecture d'une révélation passée jamais figée, il doit sauter l'appel. Sinon, c'est la révélation qui tombe. Cela s'ajoute au constat 4 de la revue.

## Limites

- Je n'ai pas relancé les tests voisins (moi, cloisonnement, revelation). Ils ne touchent aucun des trois fichiers, et ils passaient au premier rapport.
- Les constats 3 à 8 ne sont pas traités ici, comme demandé.

## Décisions touchées

Aucune n'est modifiée. Les lectures C, E et F sont maintenant écrites dans le commentaire du moteur ; vous les inscrirez dans la règle 13.
