*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

# Lot 3, quatrième tour : les derniers tests

## En bref

- Quatre commits, à la suite de `0fb7f09`. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.
- A et B : les deux tests qui manquaient sont écrits, chacun avec sa contre-épreuve.
- F (décidé par délégation) : au rejeu, une erreur des tempéraments ou de la ligne est avalée. La révélation du dimanche ne tombe plus pour elles. Ce point remplace le « deux fois : 500 » demandé en B, pour ces deux points de reprise seulement.
- C : la correction proposée est prise. Elle tient en quelques lignes, sans calcul de plus ni verrou nouveau.
- D : le commentaire est corrigé. E : la limite est écrite. G : rien à faire, noté pour l'intégration.
- Aucun fichier partagé, aucune migration, aucun mot à l'écran.
- Vérifications : types sans erreur (deux configurations), `controle` sans erreur, build sans erreur, 180 sur 180 sans base. Socle complet : 767 sur 767 (765 au tour précédent, plus les deux nouveaux tests).

| Commit | Point | Ce qu'il fait |
|---|---|---|
| `f3ecfb9` | A | « Jamais `nettes_avant` » le même dimanche a son test. |
| `959f844` | D et E | Un commentaire en retard ; la limite des deux lectures au même instant. |
| `3803399` | B et F | La relance au point de reprise de la ligne a son test ; au rejeu, ces erreurs sont avalées. |
| `7a797b6` | C | La marque restée sur Le Pas de Côté d'un cercle retrouvé cède aux autres badges. |

Fichiers touchés : `jeu/src/serveur/routes/revelation.ts`, `jeu/src/serveur/badges.ts` (un commentaire), `jeu/tests/socle/badges.test.ts`.

B et F sont dans le même commit. Ils portent sur les mêmes points de reprise, et le test de B, à deux échecs, attend ce que F décide.

## A. « Jamais `nettes_avant` », le même dimanche

- **Le test.** Dans le test du droit retiré, après la première lecture (ligne à `nettes` 1, `nettes_avant` 0), les tensions nettes changent le même dimanche, puis la ligne est relue.
- **Comment les faire changer.** Une réponse d'Olga est retirée de la base : W passe de 8 à 7, et sécurité / liberté n'est plus nette. Elle est rendue ensuite. Je n'ai pas pris de réponse en retard : elle ne fait qu'ajouter, et une seule ne rend pas une autre tension nette.
- **Ce qui est vérifié**, avec le droit toujours retiré :
  - la ligne passe (`nettes` 0, puis 1) ;
  - `nettes_avant` reste 0 ;
  - aucune ligne `lecture_gardee` n'est écrite.
- **Contre-épreuve** (la mise à jour réécrit aussi `nettes_avant`, avec les `nettes` d'avant elle) : le test échoue. Sans le droit, cette écriture tombe en 42501, et la ligne ne passe pas. Avec le droit, `nettes_avant` vaudrait 1.
- Sur le code d'avant, le test passe : c'est un test, sans changement de code.

## B. La relance au point de reprise de la ligne

- **Le montage**, le même que pour les tempéraments. Un déclencheur d'essai sur `portrait_dimanche` fait échouer l'écriture de la ligne de Rania, avec le code voulu, autant de fois que voulu. À 18h05, rien d'autre ne s'écrit : la ligne seule.
- **Une fois, pour 40P01 puis 23503** : 200 après un rejeu, la ligne gardée, et rien au journal de la ligne.
- **Contre-épreuve** (sans la relance) : la ligne n'est pas gardée, et le test échoue.
- **Deux fois** : voir F.

## F. Au rejeu, rien ne fait tomber la révélation du dimanche

- Au rejeu de `GET /api/revelation`, une erreur des tempéraments ou de la ligne est avalée, comme avant le troisième tour, 40P01 et 23503 compris.
  - La révélation est servie.
  - Le journal reçoit le code, sans identifiant : `temperaments:40P01`, `lecture_gardee:23503`…
- Un drapeau `rejeu` descend de la route à `calculer`, puis à la prise des titres. Il ne sert qu'aux deux points de reprise.
- Le rejeu des autres écritures ne change pas : pour les titres ou Le Pas de Côté, deux échecs donnent toujours 500 (le test du constat 3 le vérifie encore).
- **Ce qui change par rapport à B.** Le relecteur demandait, à deux échecs, « 500 après un seul rejeu ». F le remplace pour ces deux points de reprise : deux échecs donnent 200 après un seul rejeu.
- **Tests**, pour chaque code :
  - la ligne, deux fois : 200, un rejeu, la ligne pas gardée, le code au journal. Ni l'identifiant, ni le pseudo, ni le cercle n'y figurent.
  - les tempéraments, deux fois : 200, un rejeu, les tempéraments d'avant restent, les titres se figent, et le code va au journal.
- **Contre-épreuves** (la relance aussi au rejeu) : 500, et chacun des deux tests échoue.

## C. La marque restée sur Le Pas de Côté d'un cercle retrouvé

**Choix : la correction est prise.** Elle tient en peu de code et ne prend aucun verrou nouveau.
- `calculer` rend `pasDeCoteIci`, les cercles où Le Pas de Côté peut se montrer. Ce sont ceux où l'avis se montre : membre à la fermeture du texte, ou cartes devinées. Le calcul ne demande aucun badge, et vaut donc aussi dans la lecture sans écriture de `POST /api/revelation/etape`.
- Le signal ne tient pour présent qu'un Pas de Côté d'un de ces cercles. Sinon, la marque se place avant tous les cercles, comme une étape absente.

**Le test.**
- Le Pas de Côté de Quentin se révèle jeudi dans P1 et P2.
- Rina s'arrête sur celui de P1. Elle quitte P1, puis y revient le même soir.
- Elle passe ensuite sur celui de P2 : la marque y va, et « vu » le compte.
- **Contre-épreuve** (l'ancienne présence) : la marque reste sur P1, et le test échoue.

## D. Le commentaire en retard

`revelation.ts`, au-dessus de `titresFigeables` : la lecture de la phrase ne se fige plus avec les titres. Le commentaire dit maintenant qu'elle se garde dès 18h.

Restent en retard, pour l'intégration, comme dit au tour précédent :
- `jeu/src/base/carte.ts`, l. 188 : la durée de `portrait_dimanche` ;
- `jeu/src/base/roles.ts`, l. 59 : le commentaire des droits ;
- les commentaires des migrations 0001 (l. 362) et 0013. Leur empreinte est vérifiée au démarrage : ils attendent la renumérotation de 0013.

## E. La limite

Écrite dans `badges.ts`, au-dessus des trois écritures :
- deux premières lectures se font au même instant, de part et d'autre d'une réponse en retard du joueur ;
- celle qui a vu la réponse ne trouve plus de ligne d'avant, et n'écrit rien ;
- ses `nettes` attendent la lecture suivante ; sans elle, la tension est redite le dimanche suivant ;
- le cas tient en quelques millisecondes.

## G. Le coût à 18h le dimanche

Rien à faire. À noter pour la mesure de charge de l'intégration, avec le constat 9 de la seconde revue :
- dès 18h le dimanche, la première lecture de chaque joueur calcule la révélation deux fois : un calcul sans écrire, puis le même, qui écrit sa ligne ;
- avant le troisième tour, c'était à partir de 18h11 seulement, comme le note la revue. C'est le prix de la lecture gardée dès 18h.

## À l'intégration

- **Contrat 2.9** : les deux lignes proposées au tour précédent tiennent toujours. Ce tour n'en ajoute pas. Le contrat dit que `reprise` rend « la dernière étape vue », sans décrire comment la marque se place : C le rend plus juste sans le changer.
- **Les commentaires en retard** : voir D.
- **La mesure de charge** : voir G.
- **Migration** : aucune.

## Vérifications

Sur `7a797b6`, avec une base jetable au port 55103 :
- vérification des types, les deux configurations : sans erreur ;
- `controle` : sans erreur ;
- build : sans erreur, tests sans base 180 sur 180 ;
- socle complet, rôles et repli : 767 sur 767, aucun annulé ni sauté. C'est 765, plus le test de la ligne (B et F) et celui de la marque (C) ; A est dans un test qui existait.

Le fichier `badges.test.ts` compte 32 tests. Chaque contre-épreuve a tourné sur le fichier entier, et le code a été remis en place après chacune. Chaque commit a passé les types, `controle`, le build et les tests sans base. Le fichier `badges.test.ts` entier a tourné avant le commit A (30 sur 30), avant B et F (31 sur 31) et sur l'état final (32 sur 32). D et E, des commentaires seulement, n'ont passé que les types, `controle` et le build.

## Limites

- **F** retire une protection. Au rejeu, un interblocage sur la ligne laisse la ligne non gardée, avec une redite possible le dimanche suivant. Sur les tempéraments, il laisse ceux de la semaine d'avant. Dans les deux cas, la révélation est servie.
- **A** fait changer les tensions nettes en retirant une réponse de la base. Dans le jeu, elles ne changent le même dimanche que par une réponse en retard du joueur, ou par une correction d'étiquette.
- **E** est écrite, pas fermée.
