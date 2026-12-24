# Lot 3, cinquième tour : un test et trois limites

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- Trois commits, à la suite de `7a797b6`. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.
- H : la moitié « à son rang » de C a son test, avec sa contre-épreuve.
- I et J : les deux limites sont écrites dans les commentaires de `revelation.ts`, et reprises ici.
- K : le test des tempéraments compte la ligne par code et vérifie l'absence d'identifiant, comme le test de la ligne.
- Aucun changement de code du jeu : des tests et des commentaires. Aucun fichier partagé, aucune migration, aucun mot à l'écran.
- Vérifications : types sans erreur (deux configurations), `controle` sans erreur, build sans erreur, 180 sur 180 sans base, `badges.test.ts` 32 sur 32, socle complet 767 sur 767.

| Commit | Point | Ce qu'il fait |
|---|---|---|
| `6cef91a` | H | La moitié « à son rang » de C a son test. |
| `83582a7` | I et J | Deux limites écrites. |
| `d484bf6` | K | Le test des tempéraments vérifie ce que dit son message. |

Fichiers touchés : `jeu/tests/socle/badges.test.ts` (H, K), `jeu/src/serveur/routes/revelation.ts` (I, J, commentaires seulement).

## H. Un Pas de Côté encore montré garde son rang

- **Le montage.** J'ai pris un troisième cercle plutôt qu'un second scénario : le test de C garde son déroulé, avec une étape de plus.
  - P0 est le premier cercle de Rina. Le Pas de Côté de Quentin y reste montré tout le soir.
  - Avant le départ de Rina, trois badges : P0, P1, P2. Après son retour dans P1, deux : P0, P2.
- **Le test.** Après la marque posée sur le badge de P2, un signal en désordre arrive sur celui de P0, d'un rang plus bas. La marque reste sur P2.
- **Contre-épreuve** (la présence réduite à `ici.has(id)`) : la marque recule sur P0, et le test échoue.

## I. Le Pas de Côté d'un titulaire parti, dans un cercle resté

Écrite au-dessus du test de présence, dans le signal d'étape :
- le cercle est dans `pasDeCoteIci`, mais l'étape n'existe plus ;
- la marque garde son rang au signal, alors que « vu » la place avant tous les cercles ;
- les badges des cercles d'avant, remontrés par la reprise, ne la remplacent pas : ils restent « non vus » jusqu'au premier titre ou à « fin » ;
- c'est le sens sûr. Le fermer demanderait de calculer les badges dans le signal d'étape.

## J. Un premier échec sur un titre, puis un premier interblocage au rejeu

Écrite au-dessus du point de reprise des tempéraments :
- le drapeau `rejeu` dit « seconde lecture », pas « ce point a déjà échoué » ;
- une première lecture tombe sur un titre (23503), puis le rejeu rencontre son premier interblocage sur les tempéraments : celui-ci est avalé sans avoir été rejoué ;
- les tempéraments restent alors ceux de la semaine d'avant jusqu'au dimanche suivant, puisque la prise ne se refait pas ;
- la ligne de la phrase a le même cas, en plus court : la lecture suivante du joueur la réécrit. Cela vaut pour une lecture jusqu'au lundi 18h, la fin de la révélation du dimanche. Sans elle, la tension peut être redite le dimanche suivant. C'est la limite F du tour précédent, précisée.

## K. Le test des tempéraments

- La ligne se compte à son code, pour chaque essai : `temperaments:40P01`, `temperaments:23503`, `temperaments:22012`.
- L'assertion seule sur 40P01 est retirée. À la place, aucune ligne des tempéraments ne doit porter :
  - l'identifiant ou le pseudo de Nina et d'Oscar ;
  - le cercle ;
  - la place d'Oscar ;
  - le tempérament.
- **Contre-épreuves :**
  - 23503 écrit sous le code 40P01 : le compte par code échoue ;
  - une ligne de plus qui porte le cercle dans `erreur` : l'absence échoue. Quatre autres tests échouent avec elle : ils comptent les lignes des tempéraments, et le mutant en écrit deux.
- Une première version de cette contre-épreuve mettait le cercle dans un champ à part. Le journal retire tout champ qu'il ne connaît pas : rien n'a fui, et le test passait à raison.

## Vérifications

Sur `d484bf6`, avec une base jetable au port 55103 :
- vérification des types, les deux configurations : sans erreur ;
- `controle` : sans erreur ;
- build : sans erreur, et 180 sur 180 pour les tests sans base ;
- `badges.test.ts` entier : 32 sur 32 ;
- socle complet, rôles et repli : 767 sur 767, aucun annulé ni sauté. Le nombre ne change pas : H et K complètent des tests qui existaient.

Chaque contre-épreuve a tourné sur `badges.test.ts` entier, et le code a été remis en place après chacune. Chaque commit a passé les types, `controle`, le build et les tests sans base. `badges.test.ts` a aussi tourné sur l'état du commit H (32 sur 32).

La base jetable est arrêtée et effacée.

## Limites et suite

- I et J sont écrites, pas fermées.
- Aucun changement au contrat ni aux décisions techniques. Ce qui reste pour l'intégration est inchangé depuis le tour précédent :
  - les deux lignes du contrat 2.9 ;
  - les commentaires en retard de `jeu/src/base/carte.ts` (l. 188), de `jeu/src/base/roles.ts` (l. 59) et des migrations 0001 et 0013 ;
  - la mesure de charge du dimanche à 18h.
- Migration : aucune.
