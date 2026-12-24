# Lot 3, quatrième tour : la revue de code

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

Branche `worktree-agent-a0d6cf56d761456b4`, de `0fb7f09` (exclu) à `7a797b6`, quatre commits.

## Verdict : OK avec corrections

A, B, F et C tiennent, et mes contre-épreuves le confirment. Rien de bloquant, aucun changement de code demandé. Il reste un test à ajouter pour C (constat H) et une limite à écrire (constat I).

## Les vérifications

Sur `7a797b6`, avec une base jetable au port 55009 :

| Vérification | Résultat |
|---|---|
| `tsc`, les deux configurations | 0 erreur |
| `controle` | code 0 (« Contrôle : OK ») |
| `build` (tests sans base) | 180 sur 180 |
| Socle complet | 767 sur 767, aucun annulé ni sauté |

Non lancées : les suites navigateur. Ce tour ne touche aucun fichier d'interface.

## Les contre-épreuves

Huit, chacune sur `badges.test.ts` entier (32 tests), le code remis après chacune. Sept prises, une non.

| Point | Ce que j'ai cassé | Résultat |
|---|---|---|
| A | La mise à jour du même dimanche réécrit aussi `nettes_avant`, avec les `nettes` d'avant elle | Prise : le test du droit retiré |
| B | Plus de relance au point de reprise de la ligne | Prise : le test de la ligne |
| F | La relance aussi au rejeu, sur la ligne | Prise : le test de la ligne |
| F | La relance aussi au rejeu, sur les tempéraments | Prise : le test des tempéraments |
| F | Le drapeau `rejeu` vrai dès la première lecture | Prise : les deux tests (ligne et tempéraments) |
| C | L'ancienne présence (tout Pas de Côté tenu pour présent) | Prise : le test de la marque |
| C | `pasDeCoteIci` rempli de tous les cercles | Prise : le test de la marque |
| C | Un Pas de Côté gardé jamais tenu pour présent | **Non prise** : 32 sur 32, et 767 sur 767 au socle complet (constat H) |

## Les quatre points à établir

1. **A et B tiennent.** Les deux contre-épreuves demandées font échouer chacune son test.
2. **F est conforme à ce qui a été décidé.**
   - **Le drapeau.** `rejeu` n'est lu qu'à deux endroits : `revelation.ts` l. 391 (tempéraments) et l. 757 (ligne). Seul le second calcul de la seconde lecture le reçoit. Le planificateur ne le passe pas : il relance toujours.
   - **Les 500.** Les écritures des titres et du Pas de Côté ne sont derrière aucun point de reprise et ne lisent pas le drapeau. Le test à deux échecs sur Le Pas de Côté passe toujours (l. 1329 du fichier de tests). Pour les titres de la semaine, c'est établi à la lecture, sans test propre.
   - **Le journal.** La ligne écrite est `temperaments:<code>` ou `lecture_gardee:<code>`, et `rejouee:<code>` pour le rejeu. `typeErreur` ne rend qu'un code ou un nom de classe, jamais le message.
   - **La transaction.** Le retour au point de reprise se fait avant la décision d'avaler ou de relancer. Rien d'écrit dans le point de reprise ne reste. Pour les tempéraments, le test le montre : titres figés, tempérament d'avant intact, réponse 200. La ligne est une seule requête, la dernière de la transaction.
   - **Non essayé :** un interblocage réel. Les tests le simulent par un déclencheur.
3. **C est juste, et dans le sens sûr.**
   - **Le calcul.** `pasDeCoteIci` reprend la condition exacte de l'affichage : membre à la fermeture du texte, ou cartes devinées. Un cercle quitté puis retrouvé n'a ni l'un ni l'autre, donc il en sort.
   - **Sans les badges.** Le calcul ne dépend pas de `badges` : il vaut dans la lecture sans écriture du signal d'étape.
   - **Aucun verrou nouveau.** C'est un ensemble construit en mémoire.
   - **Le sens interdit.** Je n'ai trouvé aucun cas où un badge est cru vu à tort. `pasDeCoteIci` contient toujours les cercles où Le Pas de Côté se montre vraiment. Une marque écartée par C était donc déjà tenue pour absente par « vu », qui recalcule les vrais badges. C ne change que le moment où la marque cède, jamais ce que « vu » en conclut.
4. **Ce que l'auteur n'a pas vu :** les constats H à K. Aucune régression trouvée.

## Les constats

### Bloquant

Aucun.

### À corriger

**H. La moitié « à son rang » de C n'a aucun test.**
- Où : `jeu/src/serveur/routes/revelation.ts`, l. 961 ; le test est dans `jeu/tests/socle/badges.test.ts`, l. 262.
- Ce qui arrive : si la condition est réduite à `ici.has(id)`, tout passe. Un Pas de Côté gardé n'est alors jamais tenu pour présent.
- L'effet de cette variante : un signal arrivé en désordre (deux « Suivant » rapides) fait reculer la marque d'un Pas de Côté vers celui d'un cercle d'avant. C'est le sens sûr, mais c'est ce que la règle « la marque ne recule pas » interdit.
- Correction : dans le test de C, après la marque posée sur le badge de P2, signaler un Pas de Côté d'un cercle de rang inférieur encore montré. Vérifier que la marque reste sur P2. Il faut pour cela un troisième cercle, ou signaler P1 avant le départ dans un second scénario.

### Remarques

**I. Reste de C : un Pas de Côté dont le titulaire est parti, dans un cercle resté.**
- Où : `revelation.ts`, l. 961.
- Ce qui arrive : le cercle est dans `pasDeCoteIci`, mais l'étape n'existe plus. La marque garde son rang au signal, alors que « vu » la place avant tous les cercles. Les badges des cercles de rang inférieur, remontrés par la reprise, ne la remplacent pas et restent « non vus » jusqu'au premier titre ou à « fin ».
- C'est le sens sûr, et le même défaut que C en plus étroit. Le fermer demanderait de calculer les badges dans le signal d'étape.
- Correction : l'écrire comme limite dans le commentaire des l. 956 à 959.

**J. Le drapeau dit « seconde lecture », pas « ce point a déjà échoué ».**
- Où : `revelation.ts`, l. 391 et 757.
- Ce qui arrive : si la première lecture tombe sur un titre (23503) et que le rejeu rencontre son premier interblocage sur les tempéraments, celui-ci est avalé sans avoir été rejoué. Les tempéraments restent alors ceux de la semaine d'avant jusqu'au dimanche suivant, puisque la prise ne se refait pas.
- C'est conforme à F (« au rejeu, rien ne fait tomber le dimanche »). À ajouter aux limites de l'auteur, qui ne décrit que le cas de deux échecs au même point.

**K. Le test des tempéraments vérifie moins que son message.**
- Où : `badges.test.ts`, l. 938.
- L'assertion « le code, sans identifiant » ne cherche que `temperaments:40P01`. Elle ne vérifie ni 23503, ni l'absence d'identifiant. Le test de la ligne, lui, vérifie les deux codes et les trois absences.
- Correction : compter la ligne par code, comme pour la ligne, et reprendre la boucle sur l'identifiant, le pseudo et le cercle.

## Ce qui n'a pas été vérifié

- Les suites navigateur.
- Un interblocage réel (voir F).
- Deux échecs sur les titres de la semaine : lu, pas essayé.

## Migration : non

Ce tour n'ajoute et ne modifie aucune migration.

La base est arrêtée et son dossier effacé. La copie est propre sur `7a797b6`. Rien n'est commité ni poussé.
