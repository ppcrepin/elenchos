# Lot 3, dixième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

**En bref**
- Les trois points demandés sont faits, un commit chacun, de `2d74070` à `13f48cc`, dans la copie du lot 3. Rien n'est poussé ni fusionné.
- Aucun code du jeu ne change : deux tests nouveaux, et des commentaires.
- Migration : non. Aucun fichier de migration n'est renommé ni changé.
- Vérifications de fin : tout passe.

## Les commits

| Commit | Point de la revue | Ce qui change |
|---|---|---|
| `2d74070` | (1) Constat 4 | Les tests de Wil et de Xavier (`phrase-semaine.test.ts`) |
| `7c780a8` | (2) Constat 3, la partie de ce tour | La migration de la lecture d'avant nommée sans numéro dans les commentaires |
| `13f48cc` | (3) Remarque 4 | Deux longues lignes d'en-têtes de tests coupées |

Fichiers changés sur le tour : `roles.ts`, `badges.ts`, `emporter.ts` (commentaires seuls), et trois fichiers de tests. Ni `regles/revelation.ts`, ni `contrat.ts`, ni aucun fichier partagé.

## 1. Constat 4 : seule la réponse en retard du dimanche compte (commit 1)

- **Wil**, la sonde de la revue :
  - les réponses de Théo, plus une sécurité au rang 43, le texte du dimanche, donnée à l'heure : W = 9,5, centre 0,48, la sécurité ;
  - la sécurité du rang 19 est marquée comme donnée en retard, le jour où ce texte se fermait ;
  - ce dimanche, aucune réponse en retard ;
  - lue à 18h05 : « la sécurité » ; relue à 21h : « la sécurité », redite ; la ligne gardée ne change pas.
- **Contre-épreuve B** : sans `x.jour === dimanche` (`badges.ts`, la recherche de la réponse en retard), la relecture de 21h passe à « Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité. ». Seul Wil tombe.
- **Xavier**, pour la contre-épreuve B bis. Le joueur à deux réponses en retard se construit simplement :
  - le dimanche 13 décembre (rang 57) porte sur la sécurité ;
  - les réponses de Théo (rangs 1 à 38, la liberté à 0,52), plus une sécurité au rang 47, marquée en retard : W = 9,5, centre 0,48, la sécurité, annoncée à 18h05 ;
  - sa réponse en retard au texte du dimanche, à 18h08, vers la sécurité : W = 10,5, centre 6,5 / 14,5 ;
  - sans elle seule, la sécurité, du même côté : relue à 21h, la phrase la redit ;
  - sans les deux réponses en retard, la liberté.
- **Contre-épreuve B bis** : le portrait qui retire toutes les réponses en retard, pas la seule du dimanche. La relecture de 21h n'a plus de phrase. Seul Xavier tombe.
- **Chaque test ne prend que sa contre-épreuve.**
  - Sous B, Xavier passe : quelle que soit la réponse en retard que la recherche prend, la sécurité reste du même côté.
  - Sous B bis, Wil passe : il n'a pas de réponse en retard ce dimanche, donc pas de second portrait.
- **Une aide de test** : `marquerEnRetard` pose `en_retard` sur une réponse déjà rangée, comme la sonde.
  - Ce ne peut être qu'une réponse du jour : la base refuse le contraire (contrainte de la table `reponse`).
  - C'est l'état qu'aurait laissé une réponse donnée de 18h à 18h10 le jour où ce texte se fermait.

## 2. Constat 3 : la migration de la lecture d'avant, sans numéro (commit 2)

- **Cinq commentaires** disaient « migration 0013 » pour la lecture d'avant. Ils disent maintenant « la migration de la lecture d'avant » :
  - `emporter.ts`, la lecture gardée dans l'export ;
  - `badges.ts`, en tête (la lecture gardée) et dans `phraseDuDimanche` (une ligne sans `nettes_avant`) ;
  - `roles.ts`, le commentaire de `portrait_dimanche` sur `nettes_avant` ;
  - `reglages.test.ts`, la lecture gardée sans celle d'avant.
- **Aucun fichier de migration n'est renommé, ni changé.** La migration de la lecture d'avant garde son en-tête « Migration 0013 » et son nom de fichier. Les numéros se fixent à l'intégration.
- Plus aucun « 0013 » dans `src`, `tests` et `outils`, hors des fichiers de migration.
- **Contre-épreuve** : aucune par un test, puisque seuls des commentaires changent. La preuve est d'une autre sorte :
  - le code hors commentaires est identique, fichier par fichier ;
  - le texte des commentaires est identique, hors le nom ;
  - les tests de `reglages` et de `droits` passent (33 sur 33), et le socle entier aussi.

## 3. Remarque 4 : deux longues lignes (commit 3)

- `versions-des-textes.test.ts` : la ligne de 138 signes est coupée, et les deux suivantes remises à la largeur.
- `phrase-semaine.test.ts` : la ligne de 124 signes est coupée, et les quatre suivantes remises à la largeur. Ces quatre lignes comprennent celles du commit 1.
- Le texte est vérifié identique dans les deux fichiers.

## Migration : non

- Aucun fichier de migration ne change sur le tour.
- La migration des versions est celle du neuvième tour (`958c377`).

## Vérifications de fin, sur `13f48cc`

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | OK et OK |
| Contrôle, sortie lue dans un fichier | 0, « Contrôle : OK » |
| Construction | 0, 180 sur 180 |
| Tests des règles | 107 sur 107 |
| `phrase-semaine` et `badges` | 52 sur 52 |
| Socle entier, en une part | 795 sur 795, en 217 secondes (793 au tour 9, plus Wil et Xavier) |

## Limites

- **Ce que je n'ai pas fait, comme demandé** : les constats 1 et 2, et les remarques 1, 2, 3, 5, 6 et 7. Ils vont à l'intégration ou à Back-end :
  - le conflit de `carte.ts` ;
  - le texte de Back-end dans `DECISIONS-TECHNIQUES.md` et dans la note de mise en ligne ;
  - la garde au démarrage ;
  - le renommage des deux migrations du lot 3, et l'en-tête fixé de celle des versions.
- **La lecture d'avant reste « 0013 » dans son propre fichier**, en-tête compris. C'est voulu : ni le nom ni le contenu d'une migration ne changent avant l'intégration. Après la fusion, ce numéro sera aussi celui de la coupure de `main`. Selon la revue, le serveur refuse alors de démarrer : l'oubli ne passerait pas en silence. Je ne l'ai pas rejoué.
- **Les réponses en retard de Wil et Xavier sont posées par la base, pas par le serveur.** Pour une réponse en retard d'un jour ancien, le serveur aurait dû tourner ce jour-là, de 18h à 18h10. La réponse en retard du dimanche de Xavier, elle, passe par le vrai serveur.
- **L'ordre de la recherche de la réponse en retard** n'est pas fixé (la requête n'a pas d'ordre). Le code n'en dépend pas, puisqu'il ne cherche que celle du dimanche, et le test de Xavier passe sous B quel que soit cet ordre.
- **Quelques lignes de 121 ou 122 signes restent** dans les en-têtes de ces tests, comme ailleurs dans les fichiers. Je n'ai coupé que les deux lignes que la revue nomme.
- **Je n'ai pas lancé le navigateur ni l'interface** : ils ne sont pas dans les vérifications de ce tour, et aucun fichier qu'ils lisent n'a changé.
- **Rien n'est vérifié avec de vraies personnes.**
- **Le ménage est fait.** La base jetable du port 55033 est arrêtée et son dossier effacé. La copie est propre : seul le lien `jeu/node_modules` n'est pas suivi. Aucun processus n'a tourné en arrière-plan.
