# Revue de code : lot 4, le cercle vu (serveur)

*Recopié par l'orchestrateur.*

## Verdict

**OK avec corrections.** Je n'ai trouvé aucune fuite, ni avant 18h ni hors du cercle, y compris dans les cas que l'auteur ne testait pas. Deux corrections sont à faire avant la fusion : la forme des anciens membres (constat 1) et le lecteur unique des tempéraments (constat 2).

## Ce qui a tourné

J'ai travaillé sur une copie détachée de `0799cb5`, avec une base jetable PostgreSQL 16 sur le port 55001. La copie est retirée, la base arrêtée et son dossier effacé. Rien n'est modifié, commité ni poussé dans le dépôt.

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc -p tsconfig.json` | propre | `tsc-serveur.txt` |
| `tsc -p tsconfig.interface.json` | propre | `tsc-interface.txt` |
| `npm run -s controle` | OK | `controle.txt` |
| `npm run -s build` | 179/179 | `build.txt` |
| Socle complet | 683/683, 293 s | `socle.txt` |
| Mes cas inventés (5 tests, deux modes de la base) | 10/10 | `revue-cas-inventes.txt` |
| Mesure du coût | faite | `revue-cout.txt`, `revue-cout-10x180.txt` |
| Contre-épreuves : 6 rejouées, 3 inventées | toutes conformes | `contre/` |
| Tests navigateur | non lancés | — |

Tout est dans le scratchpad de la session (`revue-lot4/`). Mes deux fichiers de test y sont aussi, prêts à être repris : `revue-lot4.test.ts` et `revue-cout.test.ts`.

## Constats

| # | Gravité | Lieu | Ce que j'ai vu | Correction |
|---|---|---|---|---|
| 1 | Moyenne | `jeu/src/contrat.ts` (`LigneTitrePasse`, l. 615-619) ; `jeu/src/serveur/routes/cercles.ts` (`titresPassesDuCercle`) ; `jeu/CONTRAT.md` 2.6 | Le serveur envoie le nombre exact d'anciens membres par ligne. Sortie réelle : `{"distinction":"fidele","titulaires":[Marie],"anciensMembres":2}`. Les mots retenus disent « plusieurs », mais le nombre reste lisible dans la réponse, par exemple dans Chrome sur Android. | N'envoyer que « aucun », « un » ou « plusieurs ». Forme exacte à la question 2. |
| 2 | Moyenne | `routes/cercles.ts` (`sousLesVisages`) et, sur le lot 1, `jeu/src/serveur/temperaments.ts` (`temperamentsDuCercle`, l. 209) | La même table a deux lecteurs. Celui du lot 1 n'a ni la garde sur `depuis` ni celle des non-membres, et seuls ses tests l'appellent. | Un seul lecteur. Détail à la question 4. |
| 3 | Basse | Écran d'un proche et barres (`CurseurAffiche`, règle 19) | Le curseur d'un proche bouge chaque soir à 18h, au millième près. En comparant deux soirs, on lit le pôle et le poids de la réponse qu'il a révélée ce soir-là, même si sa carte ne m'a pas été servie (cercles de cinq et plus, réponses en retard). Ce n'est pas une fuite avant 18h, et c'est bien la lecture A telle qu'elle est écrite. | Rien dans ce lot. À dire franchement à Game design et à Juridique. |
| 4 | Basse | `jeu/tests/socle/cercle-vu.test.ts` | Les réponses inversées ne couvrent que le jeudi à 10h et à 17:59:59. Rien après 18h, rien un dimanche, rien avec la manche du jour de celui qui regarde. Le code tient dans ces cas. | Reprendre mes cas A, B et C dans le test du lot. |
| 5 | Basse | `routes/cercles.ts` (`portraitsVus`, l. 272) et `routes/deviner.ts` (`lireCurseursVus`, l. 206) | La même lecture du portrait vu est écrite deux fois, avec le même filtre à J−2. La règle 8 demande que ce soit le même curseur. | Après la fusion, faire appeler `portraitsVus` par Deviner. |
| 6 | Basse | `routes/proche.ts`, surprises | D-067 retire le pari de la révélation quand la personne désignée part. L'écran d'un proche le garde pour toujours, sous « un ancien membre ». C'est conforme au contrat 2.10 et aux mots, mais cela dit encore que la réponse du partant différait. | Rien dans le code. À faire confirmer par Game design. |
| 7 | Basse | `routes/proche.ts` | La liste des surprises n'a pas de limite : 42 ko dans mon pire cas, à six mois. | Rien pour la sortie. Une limite plus tard. |
| 8 | Cosmétique | `routes/cercles.ts` | `TEMPERAMENT_DU_NOM` retraduit en codes les noms que rend le moteur. Et `cercles.ts` et `entree.ts` s'importent l'un l'autre, pour `milliemes`. | Faire rendre des codes au moteur ; sortir `milliemes` dans un fichier commun. |

## Réponses aux huit questions

### 1. La règle 19

**Les deux gardes tiennent**, dans tous les cas demandés.

- **Le principe.** Pendant le jour de jeu D, la requête ne lit que l'entrée et les textes jusqu'à D−2, et le moteur écarte encore le reste. Les deux partent de la même heure, celle que le serveur déclare aussi à la base.
- **Au changement de jour** (mon cas A). J'ai mesuré le 19 à 18:00:00, 18:04 et 18:10:01, puis le 20 à 10h et à 17:59:59. J'ai essayé six variantes des réponses de Marie, au texte tout juste fermé et au texte ouvert. Ce que reçoivent Paul, Hugo et Inès reste identique, octet pour octet. Le 20 à 18h, la barre change.
- **Une réponse en retard.** C'est le même cas : une réponse posée à 18:04 porte sur le texte qui vient de fermer. Sa révélation est encore à 24 heures.
- **Un dimanche** (mon cas B). Samedi 18h, dimanche 10h et 17:59:59 : identiques. Dimanche 18h, 18:09 et lundi 17:59:59 : le texte du dimanche ne passe pas, alors que les titres et les tempéraments tombent. Le texte du samedi se révèle bien le dimanche à 18h.
- **Le cas inventé** (mon cas C). Aujourd'hui, Paul a une manche avec la carte de Marie. Je fais varier ensemble la réponse de Marie, le visage posé et le verdict écrit en base : faux, juste, jumeau ou passe. Avant 18h, ce que reçoit Paul ne change pas d'un octet. À 18h, la surprise apparaît si le verdict est « faux », et seulement dans ce cas.
- **Les changements d'heure** (mon cas D). Le 18h du programme et celui de la base coïncident les 25 octobre 2026, 28 mars 2027 et 31 octobre 2027.
- **Le test de l'auteur, rejoué** : il passe, et il échoue quand on retire les deux gardes.

### 2. Une fuite par la forme

- **L'ordre.** Partout l'ordre d'arrivée ou la date. Rien ne trahit une réponse.
- **L'absence.** Une surprise n'existe pas avant 18h. Un Pas de Côté effacé peut faire disparaître une semaine entière des titres passés : c'est l'effet voulu par D-066.
- **La pause.** Le lot 4 ne lit la pause nulle part, sauf dans le bandeau du lot 2. Les barres, les distinctions et l'écran d'un proche ne changent pas pour un membre en pause.
- **Le nombre d'anciens membres.** Oui, le serveur ne doit envoyer qu'une de trois valeurs. Forme proposée, en gardant le nom du champ :

```ts
/** Jamais leur nombre : un nombre aide à deviner qui (règle 4, R7). */
export type AnciensMembres = 'aucun' | 'un' | 'plusieurs';
export type LigneTitrePasse = {
  readonly distinction: Titre | Badge;
  readonly titulaires: readonly Visage[];
  readonly anciensMembres: AnciensMembres;
};
```

- Côté serveur : `n === 0 ? 'aucun' : n === 1 ? 'un' : 'plusieurs'`.
- À mettre à jour ensuite : `CONTRAT.md` 2.6, le faux serveur et l'écran du lot 5, et les attentes du test (`0`, `1`, `2` deviennent `'aucun'`, `'un'`, `'plusieurs'`).
- Ce qu'on peut encore deviner : la différence entre « un » et « plusieurs », donc le fait qu'une seule personne est partie. C'est la limite acceptée par D-045.

### 3. Les surprises

- **Oui** : seulement mes manches dans ce cercle, après leur 18h, sur les cartes au verdict « faux ».
- **Oui** : la redistribution est la même fonction du moteur, appelée avec les mêmes arguments qu'à la révélation.
- **Oui** : pour une personne partie, l'écran reçoit `tuPensais: null`, avec le texte et la réponse du proche, et rien d'autre. Voir le constat 6.

### 4. Les tempéraments

**Un seul lecteur, dans `jeu/src/serveur/temperaments.ts`**, le fichier qui écrit la table. Il reprend le code du lot 4.

- **Ce qu'il fait.** `temperamentsDuCercle(c, cercle, membres)` reçoit la liste rendue par `membresDuCercle`. Si la liste est vide, il ne lit rien. Il garde la garde sur `depuis` et rend des codes, dans l'ordre du moteur.
- **À retirer.**
  - le corps actuel de `temperamentsDuCercle` du lot 1 (jointure sur `membre`, sans aucune garde) ;
  - dans `cercles.ts`, la requête des tempéraments de `sousLesVisages` : il appellera le lecteur ;
  - `TEMPERAMENT_DU_NOM`.
- **À corriger.**
  - Les tests du lot 1 qui appellent ce lecteur (`temperaments.test.ts`, l. 383-390 et 444-454) doivent lui passer la liste des membres.
  - Ajouter la même garde sur `depuis` à `temperamentsDeLaPersonne`, pour que Moi et Le Cercle disent la même chose.
- **Au minimum, si le temps manque** : supprimer `temperamentsDuCercle` du lot 1 et ses blocs de test.
- **À savoir.** Le calcul du lot 1 refuse d'écrire avant le dimanche 18h. La garde sur `depuis` est donc une seconde sécurité. Elle ne sert que si l'horloge recule, ou si le lot 3 préparait un jour le calcul d'avance. Elle ne protège pas d'une perte de tempérament.

### 5. Les non-membres et le cloisonnement

- **Un autre cercle : non.** Les trois routes passent par `maPlace` et répondent `introuvable`. Hugo est membre des deux cercles : depuis « Amis », il ne lit pas un membre de « Famille ».
- **Un invité lié : non.** La base lui laisse lire la place de la personne qui l'invite ; `membresDuCercle` rend alors une liste vide. Sans cette garde, le test échoue.
- **Rien d'un autre cercle sous un visage.** Ma contre-épreuve inventée (la requête des titres sans son cercle) fait échouer le test dans les deux modes.
- En mode « repli », seules les gardes du serveur tiennent. Elles sont aussi testées dans ce mode.

### 6. Le coût

Mesure sur ma machine, base en local, 60 appels à la suite.

| Cas | Le Cercle | Écran d'un proche | Titres passés | Repère : Moi |
|---|---|---|---|---|
| 8 membres, 60 textes | 34 ms (p95 : 67) | 35 ms (p95 : 54) | 6 ms | 16 ms |
| 10 membres, 180 textes | 64 ms (p95 : 107) | 84 ms (p95 : 124) | 5 ms | 17 ms |

- Le déchiffrement seul pèse 2 ms pour 504 réponses. Le reste vient des requêtes et de la lecture des textes.
- Huit appels de Le Cercle lancés ensemble : 164 ms en tout.
- **Acceptable pour la sortie.** Le coût croît avec l'âge du cercle. À revoir vers six mois, pas avant.

### 7. Les cinq changements de contrat

| # | Lecture | Avis | Au porteur ? |
|---|---|---|---|
| 1 | Sur les barres, mon curseur est celui que voit le cercle | Bonne : les mêmes barres pour tous. Effet visible : un curseur peut être net dans Moi et encore flou dans Le Cercle pendant un ou deux jours. | À dire au point d'étape, sans QCM |
| 2 | Un tempérament n'apparaît qu'après le 18h de son dimanche | Bonne, conforme au contrat 1.4 | Non |
| 3 | Titres passés : seulement les semaines closes, chaque badge dans sa semaine, aucune semaine vide | Bonne. Effet visible : la semaine tout juste close est à la fois sous les visages et dans les titres passés. À compléter par la forme « aucun, un, plusieurs ». | À dire au point d'étape, sans QCM |
| 4 | Soi-même : `introuvable` ; définition d'une surprise | Bonne, conforme aux règles 19 et 11 | Non |
| 5 | Rien pour un non-membre | Bonne, pure sécurité | Non |

Aucune ne modifie une décision du porteur : ce sont des précisions, à confirmer par Game design et UX. Aucune ne demande de QCM.

### 8. Les contre-épreuves

Chaque fois, une seule modification dans la copie, puis annulée. Lancées sur le test de l'auteur et sur mes cas.

| # | Modification | Résultat |
|---|---|---|
| 1 (rejouée) | Les deux gardes de la règle 19 retirées | Échec : barres, réponses inversées, écran d'un proche, et mes cas A, B, C |
| 2 (rejouée) | Le filtre SQL seul retiré | Passe : le moteur tient seul |
| 3 (rejouée) | La garde du moteur seule retirée | Passe : la requête tient seule |
| 4 (rejouée) | Sans la garde sur `depuis` | Échec : « sous les visages » |
| 6 (rejouée) | Une manche pas encore révélée admise | Échec : écran d'un proche, passage de 18h, mon cas C |
| 11 (rejouée) | Sans la garde des non-membres | Échec : l'invité lié |
| Inventée 1 | Les deux gardes décalées d'un jour (J−1 au lieu de J−2) | Échec : mêmes tests que la 1 |
| Inventée 2 | La requête des titres sous les visages, sans filtre sur le cercle | Échec : « sous les visages », dans les deux modes |
| Inventée 3 | Sur l'écran d'un proche, son portrait entier au lieu du portrait vu | Échec : réponses inversées, écran d'un proche, mes cas A, B, C |

Les résultats de l'auteur sont confirmés pour les six contre-épreuves rejouées.

## Mes limites

- **La fusion n'est pas testée.** Le test du lot écrit les tempéraments à la main dans la table. Le calcul du lot 1 et la lecture du lot 4 n'ont jamais tourné ensemble, ni avec les lots 0 et 5.
- **Le coût** est mesuré sur ma machine, pas chez l'hébergeur, et sans la charge de 18h.
- **Le lot 2** (pause, bandeau) n'est pas relu ici : je n'ai lu que ce que le lot 4 en appelle.
- **Contre-épreuves 5, 7, 8, 9 et 10** de l'auteur : non rejouées.
- **Tests navigateur** : non lancés.
- **Lecture des sources** : j'ai lu les décisions, les règles et les parties demandées, pas `docs/decisions.md` ni `docs/projet.md` en entier.
- **Le constat 3** est un raisonnement sur la forme des données, pas une mesure sur de vrais joueurs.
