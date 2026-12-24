# Lot 3, troisième tour : la revue de code

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

Branche `worktree-agent-a0d6cf56d761456b4`, de `0b3b455` (exclu) à `0fb7f09`, neuf commits.

## Verdict : OK avec corrections

Les constats de la seconde revue sont corrigés dans le code, et la règle du dimanche est tenue. Deux protections annoncées par l'auteur n'ont pourtant aucun test : mes contre-épreuves les cassent sans rien faire échouer (constats A et B). Ce sont deux tests à ajouter, sans changement de code. Rien de bloquant.

## Les vérifications

Sur `0fb7f09`, avec une base jetable au port 55006 :

| Vérification | Résultat |
|---|---|
| `tsc`, les deux configurations | 0 erreur |
| `controle` | code 0 (« Contrôle : OK ») |
| `build` (tests sans base) | 180 sur 180 |
| Socle complet, rôles et repli | 765 sur 765 |

Non lancées : les suites navigateur. Ce tour ne touche aucun fichier d'interface.

## Les cinq points à établir

1. **Chaque constat est-il corrigé ?** Oui pour 1, 2, 4, 5, 6, 7 et 10. Les constats 3, 8 et 9 restent ouverts, comme l'auteur le dit (renumérotation et contrat à l'intégration, rien pour le coût).
2. **La règle du dimanche.** Tenue.
   - La première lecture garde la ligne dès 18h, avec ou sans phrase.
   - Les lectures suivantes n'écrivent que `nettes`, par une requête qui ne nomme pas `nettes_avant`.
   - Seul `GET /api/revelation` écrit. Ni le planificateur ni « vu annoncé » ne touchent la ligne.
3. **Point de reprise, relance et verrous.** Cohérent.
   - L'écriture de la ligne est la dernière de la transaction. Aucun verrou ne se prend après elle.
   - Quand seule la phrase est à écrire, aucun verrou de joueur ni de cercle n'est pris : la ligne seule.
   - 40P01 et 23503 remontent des deux points de reprise, après le retour au point, et la lecture se rejoue une fois.
   - Au planificateur, l'erreur est attrapée cercle par cercle, et le cercle se reprend au passage suivant.
4. **L'export.** La clé est `tensions_la_fois_d_avant`. La phrase d'en-tête est celle de Juridique, placée juste après celle des comptes. Seul écart : l'apostrophe typographique de « s’est », comme dans les autres entrées. Passées par `typographier`, les deux phrases sont identiques.
5. **Ce que l'auteur n'a pas vu.** Les constats A à F ci-dessous.

## Les contre-épreuves

Douze, chacune sur les fichiers de test entiers, le code remis après chacune. Dix prises, deux non.

| Constat | Ce que j'ai cassé | Résultat |
|---|---|---|
| 1 | L'écriture n'a lieu qu'à partir de 18h11 | Prise : 13 échecs, dont Nora et les deux Hugo |
| 1 | Plus de mise à jour le même dimanche | Prise : Hugo, le cas rare |
| 1 | La mise à jour du même dimanche réécrit aussi `nettes_avant` (avec les `nettes` d'avant elle) | **Non prise** : 48 sur 48 (constat A) |
| 2 | Le point de reprise relance toute erreur | Prise : le test du droit retiré |
| 2 | Le point de reprise de la ligne avale aussi 40P01 et 23503 | **Non prise** : 48 sur 48 (constat B) |
| 4 | La marque d'une étape absente placée après tous les cercles | Prise : 3 échecs |
| 5 | La marque sans vérifier que l'étape est présente | Prise : « retrouvé le même soir » et le test unitaire |
| 5 | L'ancienne reprise | Prise : les deux cas de Nina et le test unitaire |
| 6 | Plus de relance dans les tempéraments | Prise |
| 10 | L'ancien nom de la clé | Prise : Lou, et l'export dans les deux modes |
| 10 | La phrase d'en-tête changée de quelques mots | Prise, dans les deux modes |
| 10 | La clé donne `nettes` au lieu de `nettes_avant` | Prise : Lou |

## Les constats

### Bloquant

Aucun.

### À corriger

**A. « Jamais `nettes_avant` » n'est tenu par aucun test.**
- Où : `jeu/tests/socle/badges.test.ts`, l. 1056 (Hugo, le cas rare) et l. 1070 (le droit retiré) ; la requête gardée est dans `jeu/src/serveur/badges.ts`, l. 257.
- Ce qui arrive : dans le test de Hugo, la ligne vaut `nettes` 0 et `nettes_avant` 0 avant la mise à jour. Une variante qui réécrit `nettes_avant` y remet donc 0, et l'assertion « nettes seules, jamais nettes_avant » passe.
- L'effet réel de cette variante : pour un joueur dont la ligne a `nettes` différent de `nettes_avant` (Lou : 1 et 0), une réponse en retard ferait changer la phrase à la troisième lecture.
- L'auteur écrit aussi que la mise à jour du même dimanche ne demande pas le droit sur `nettes_avant`. Le test du droit retiré ne l'essaie pas.
- Correction : dans le test du droit retiré, après la première lecture (ligne 1 et 0), faire changer `nettes` le même dimanche et relire. Vérifier que la ligne passe, que `nettes_avant` reste 0 et qu'aucune ligne `lecture_gardee:42501` n'est écrite. Ce seul ajout tient les deux promesses.

**B. La relance de 40P01 et 23503 au point de reprise de la ligne n'a pas de test.**
- Où : `jeu/src/serveur/routes/revelation.ts`, l. 745 à 754.
- Ce qui arrive : sans la relance (l. 752), tout passe. Un interblocage sur la ligne serait alors avalé et la ligne pas gardée, d'où une redite possible le dimanche suivant.
- Correction : le même montage que pour les tempéraments, avec un déclencheur d'essai sur `portrait_dimanche`. Une erreur 40P01 puis 23503, une fois : 200 après un rejeu, la ligne gardée. Deux fois : 500 après un seul rejeu.

### Remarques

**C. Une marque restée sur Le Pas de Côté d'un cercle quitté puis retrouvé ne bouge plus jusqu'à « fin » ou jusqu'au premier titre.**
- Où : `revelation.ts`, l. 953.
- Ce qui arrive : `POST /api/revelation/etape` tient toute étape `…-pas_de_cote` pour présente. La marque du cercle retrouvé garde alors le dernier rang, et les badges des autres cercles ne la remplacent pas.
- Vérifié sur la fonction seule : `remplaceLaMarque` rend `false` pour les badges de B et de C, `true` pour « fin ».
- Effet : les Pas de Côté de B et de C restent « non vus » après avoir été montrés, et la reprise repart au premier badge à chaque ouverture. C'est le sens sûr : rien n'est cru vu à tort.
- Correction proposée : faire rendre par `calculer` les cercles où Le Pas de Côté peut se montrer (membre à la fermeture du texte, ou cartes devinées), et ne tenir pour présente qu'une marque d'un de ces cercles. Sinon, l'écrire comme limite.

**D. Un commentaire en retard.**
- Où : `revelation.ts`, l. 133 : « Le Sans-Faute, la lecture de la phrase et les tempéraments se figent avec eux. »
- La lecture de la phrase ne se fige plus avec les titres. Retirer ces mots.
- Avec ceux que l'auteur a déjà relevés : `carte.ts` l. 187, `roles.ts` l. 59, l'en-tête de la migration 0013.

**E. Deux premières lectures en même temps, autour d'une réponse en retard (lu, pas essayé).**
- Où : `badges.ts`, l. 254-255.
- Ce qui arrive : deux appareils lisent au même instant. L'un a calculé avant la réponse en retard et écrit la ligne. L'autre, calculé après, affiche la tension devenue nette, mais sa requête ne trouve plus `jour < dimanche` et n'écrit rien. La ligne garde les anciennes `nettes` jusqu'à la lecture suivante.
- Effet : sans réouverture, cette tension est redite le dimanche suivant. Le cas tient en quelques millisecondes.
- Correction : aucune maintenant, ou une ligne dans les limites.

**F. Une erreur 23503 qui reviendrait à chaque fois ferait tomber la révélation du dimanche.**
- Où : `revelation.ts`, l. 390 et 752.
- Ce qui arrive : avant ce tour, toute erreur des tempéraments était avalée. Maintenant 23503 remonte, se rejoue une fois, puis répond 500.
- Je n'ai trouvé aucun chemin qui la rende répétée : les membres sont relus au rejeu. C'est une protection de moins, pas un défaut connu.
- Correction possible : au rejeu, avaler comme avant.

**G. Le coût à 18h le dimanche.**
- Où : `revelation.ts`, l. 902 à 906.
- La première lecture de chaque joueur calcule maintenant deux fois dès 18h, et plus seulement à partir de 18h11. À surveiller avec le constat 9 de la seconde revue.

## Ce qui n'a pas été vérifié

- Les suites navigateur.
- Un interblocage réel avec les départs du lot 7 : les branches ne sont pas fusionnées, l'ordre est comparé à la lecture.
- Les remarques E et F : lues, pas reproduites.
- Le contrat 2.9 et la carte des données ne sont pas touchés par ce tour, comme l'auteur le dit.

## Migration : non

Ce tour n'ajoute et ne modifie aucune migration. La 0013 du lot reste à renuméroter en 0016 à l'intégration, avec son en-tête à mettre à jour (18h11, `tensions_comparees`, « remplacée chaque dimanche »).

La base est arrêtée et son dossier effacé. La copie est propre sur `0fb7f09`. Rien n'est commité ni poussé.
