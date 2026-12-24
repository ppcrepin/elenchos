<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les noms de l'export après D-122 : l'avis de Juridique

## 1. Prêt à copier

### a. Les clés (`emporter.ts`, l. 297 à 301 et l. 331)

Un nouvel objet remplace `tensions_nettes_au_dernier_dimanche`, à la même place dans le fichier :

| Avant | Après | Contenu |
|---|---|---|
| `tensions_nettes_au_dernier_dimanche` | **`phrase_de_la_semaine`** | l'objet |
| `dimanche` | **`dimanche`** (inchangé) | colonne `jour` |
| `tensions` | **`tensions_deja_annoncees`** | colonne `nettes`, telle quelle |
| `tensions_la_fois_d_avant` | **`tensions_annoncees_avant_ce_dimanche`** | colonne `nettes_avant`, telle quelle |

Voici ce que lit le joueur (exemple inventé) :

```json
"phrase_de_la_semaine": {
  "dimanche": "2027-03-14",
  "tensions_deja_annoncees": ["entre la sécurité et la liberté", "entre la précaution et l’innovation"],
  "tensions_annoncees_avant_ce_dimanche": ["entre la sécurité et la liberté"]
}
```

Il faut garder deux listes.

### b. La phrase d'en-tête (`ENTETE`, l. 60, même place, après celle des comptes)

« « tensions_deja_annoncees » donne les tensions sur lesquelles ta phrase de la semaine a déjà dit « tu choisis le plus souvent… ». Le jeu les garde pour ne pas le redire. »

### c. La carte des données

`jeu/src/base/carte.ts`, l. 188, la `duree` de `portrait_dimanche` :

```
'Une ligne par joueur, mise à jour quand il ouvre une révélation du dimanche. Une tension annoncée (nettes) y reste tant que le compte existe, pour ne pas être annoncée deux fois. Celles d’avant le dimanche de la ligne (nettes_avant) ne servent que jusqu’au lundi 18h, et sont remplacées à la prochaine révélation du dimanche qu’il ouvre. Effacée avec le joueur'
```

`jeu/src/base/carte.ts`, l. 29 à 31 (la liste des données lisibles en clair) :

```
// - portrait_dimanche.nettes : les tensions que la phrase de la semaine a déjà annoncées au joueur (« tu choisis le
//   plus souvent… », règle 18, D-122 ; le nom de la colonne date d'avant), sans leur sens (une ligne par joueur) ;
//   portrait_dimanche.nettes_avant : celles qu'elle avait annoncées avant le dimanche de la ligne, même durée que la ligne ;
```

`docs/etape-6/donnees.md`, l. 410. Cette ligne remplace aussi celle que D-116 point 4 e consignait :

`| Tensions que la phrase de la semaine a déjà annoncées au joueur, et celles d'avant le dernier dimanche dont il a ouvert la révélation (deux fois huit bits, sans leur sens) | 1 | Scalingo | Une ligne par joueur, mise à jour quand il ouvre une révélation du dimanche. Une tension annoncée y reste tant que le compte existe, pour ne pas être annoncée deux fois. La liste d'avant ne sert que jusqu'au lundi 18h ; elle est remplacée à la prochaine révélation du dimanche qu'il ouvre | Règle 18 de `docs/etape-6/regles.md` ; D-122, point 2 ; liste d'avant : Game design, 23 décembre 2026 (`rapports/lecture-du-dimanche-game-design.md`) ; reste après le lundi 18h à peser dans l'analyse d'impact |`

`docs/etape-6/donnees.md`, l. 439 : remplacer « tensions nettes » par « tensions déjà annoncées par la phrase de la semaine ».

Je n'ai pas mis de numéro de migration : 0013 devient 0016 à l'intégration (D-116 point 4 e).

### d. À aligner aussi (le sens suffit, pas besoin du mot pour mot)

- `emporter.ts` :
  - l. 6, remplacer « ses tensions nettes » par « les tensions que sa phrase de la semaine a déjà annoncées » ;
  - l. 293 à 296, le commentaire de la clé ;
  - l. 58 et 59, la source : « Juridique, 24 décembre ».
- `badges.ts` :
  - l. 41 à 46, remplacer « remplacée le dimanche suivant » par « mise à jour », et « dans l'export, `tensions_la_fois_d_avant` » par « `tensions_annoncees_avant_ce_dimanche` » ;
  - l. 121 et 122, `portrait_dimanche.nettes` ne contient plus « les tensions nettes ».
- `jeu/CONTRAT.md`, 2.12.
- Les tests à changer :
  - `tests/socle/reglages.test.ts`, l. 195 et l. 215 à 219 ;
  - `tests/socle/badges.test.ts`, l. 609 à 614.
- Les tests du fichier à ajouter :
  - une tension annoncée, puis plus nette : elle reste dans `tensions_deja_annoncees` ;
  - un dimanche sans révélation : l'objet ne change pas ;
  - un premier dimanche qui donne « Cette semaine, … » : les deux listes sont vides ;
  - le cas de Lou : `tensions_annoncees_avant_ce_dimanche` vaut `[]`.

## 2. Raisons

**1. Les noms.**
- L'ancien nom de l'objet est faux de deux façons :
  - « nettes » : une tension annoncée qui cesse d'être nette reste dans la liste ;
  - « au dernier dimanche » : un dimanche sans révélation n'écrit rien (D-122 point 1), donc la date gardée est plus ancienne.
- `phrase_de_la_semaine` reprend le mot du produit (D-122 ; `produit.md` l. 120) et l'écran « Pour toi, cette semaine ».
- `annoncees` est le mot de la règle de D-122. Il est employé partout de la même façon.
- `avant_ce_dimanche` renvoie à la clé sœur `dimanche`.
- Je rejetais ce nom le 23 décembre, à cause du cas de Lou. Il devient exact avec le nouveau sens : avant son premier dimanche, rien n'était annoncé, et la liste est vide.

**2. Deux clés, pas une.**
- Le fichier doit donner tout ce que la base garde (art. 15 ; P-36).
- La base garde deux listes. Il en faut deux pour que la phrase reste la même jusqu'au lundi 18h (D-116 point 4 e).
- Deux options :
  - **Copier les deux listes telles quelles (Recommandé).** C'est la « reproduction fidèle et intelligible » que demande la Cour de justice (C-487/21, 4 mai 2023). Rien n'est à calculer, et rien ne peut disparaître sans bruit.
  - Une liste, plus « annoncées ce dimanche-là » (la différence des deux). Ce serait plus parlant. Mais c'est une transformation, et elle n'est complète que si la liste d'avant est toujours contenue dans l'autre. Il faudrait le prouver par un test.
- Une seule clé suffirait seulement si la base ne gardait qu'une liste. Si le constructeur garde plutôt « la tension annoncée ce dimanche-là », la seconde clé prend ce nom et ce contenu.

**3. La phrase d'en-tête.** « Annoncées » est un mot du jeu : aucun nom ne le porte seul (art. 12.1 et 15.3). La phrase cite les mots que le joueur a lus. Elle reste vraie dans tous les cas :
- « Cette semaine, … tu as le plus souvent choisi » n'entre pas dans la liste. Une formule abstraite comme « la phrase t'a dit ton côté » aurait été fausse pour elle.
- Au premier dimanche, la liste contient la tension annoncée, ou elle est vide.
- La phrase ne date rien. Elle reste donc vraie un dimanche sans révélation.
- Une tension annoncée qui cesse d'être nette : « a déjà dit » est au passé, et « pour ne pas le redire » explique pourquoi elle reste.
- La révélation refermée avant la phrase : j'ai écrit « a déjà dit », et non « t'a dit ». La phrase était dans sa révélation, même s'il ne l'a pas lue.

La seconde liste se comprend par son nom : je ne l'explique pas.

**4. La durée et le fond.**
- **La durée maximale ne change pas** : tant que le compte existe. « Qui, durée, droits » le dit déjà (« Combien de temps »).
- **Sa forme change.** Avant, la ligne était une photo, remplacée chaque dimanche. Maintenant, c'est une mémoire qui ne fait que grandir. Une tension annoncée reste jusqu'à l'effacement du compte. C'est justifié par le but (art. 5.1.e) : tant qu'il peut jouer, le jeu doit savoir ce qu'il a déjà dit. Le mot « remplacée » de l'ancienne carte devient trompeur : d'où les nouveaux mots.
- **La liste d'avant** ne change pas de régime (option A de D-116 point 4 e). Après le lundi 18h, elle n'apprend presque rien de plus : quelle tension le dernier dimanche a annoncée. L'option B reste pour l'analyse d'impact.
- **Le fond ne change pas** :
  - je traite toujours la donnée comme relevant de l'article 9, par prudence (arrêt OT, C-184/20, 1er août 2022) ;
  - la base légale est la même : l'accord explicite de la carte (art. 9.2.a) ;
  - le but est le même (usage 1). Ce n'est pas un nouveau traitement, et il ne faut aucun nouvel accord ;
  - la taille est la même, 2 × 8 bits, sans le côté ;
  - aucune date n'est gardée par tension, et aucune heure : D-066 point 4 tient ;
  - la phrase reste visible du seul joueur (D-122 ; D-115 point 24) ;
  - c'est une donnée dérivée : elle relève de l'article 15, pas de l'article 20 (lignes directrices du G29 sur la portabilité, WP242 rév. 01, 5 avril 2017).
- **« Même nature de donnée, pas plus » (D-122) : je le confirme**, avec une nuance. La liste ne se recalcule plus à partir des seules réponses : elle dépend des dimanches ouverts. Elle ne forme pas pour autant un journal des habitudes, puisqu'aucune tension n'est datée.
- **Le départ du dernier cercle** : aucune règle n'efface la liste, et le droit ne l'exige pas. Elle sert si le joueur revient.
- **« Qui, durée, droits »**, l. 157 : « les tensions sur lesquelles tes réponses sont nettes » devient un peu inexact. La ligne reste acceptable : l'article 13 ne demande pas les catégories de données collectées auprès du joueur. Le jour où elle passe au présent, je propose « sont devenues nettes » (un mot de plus, à mesurer, D-112). C'est à surveiller, pas bloquant.

**5. L'envoi à Apple.**
- Rien ne bloque du côté d'Apple :
  - l'étiquette « Sensitive Info », liée au compte, pour « App Functionality », couvre la donnée (`sortie/juridique.md`, l. 359) ;
  - « Tout effacer » efface la ligne (règle 5.1.1(v)) ;
  - rien n'est partagé.
- C'est notre propre condition qui bloque, la même qu'au 23 décembre. Les clés, la phrase d'en-tête et la carte doivent être vraies avant l'envoi, car la version envoyée est le jeu public (D-110).
- Avec l'ancien nom et l'ancienne phrase, le fichier dirait quelque chose de faux à chaque joueur qui le demande. Ce serait un manquement aux articles 12.1 et 15, et un motif de plainte à la CNIL.
- Il vaut mieux renommer dans le lot 3. Aucun fichier diffusé ne porte ces clés : sur `main`, aucun code n'écrit `portrait_dimanche`, et la clé y vaut toujours `null`. Changer la version du format n'est donc pas nécessaire.
- Condition : si une ligne écrite avec l'ancien sens existait à l'intégration, il faudrait la vider. Sinon, « déjà annoncées » serait faux pour elle. En principe il n'y en a aucune. C'est à confirmer par Back-end.
- Pour l'essai entre proches (le porteur, son compte de test, son père ; §11.4), ce n'est pas bloquant.

## 3. Décisions antérieures touchées

- **D-116 point 4 e**, comme D-122 le demande :
  - ses mots sont remplacés : le nom `tensions_la_fois_d_avant`, l'objet `tensions_nettes_au_dernier_dimanche`, la phrase d'en-tête et la ligne de `donnees.md` ;
  - sa phrase « « Qui, durée, droits » ne change pas » tient, sauf l'ajout facultatif d'un mot plus haut. S'il est fait, il touche cette lettre.
- **D-122** : appliquée, pas modifiée. Je lis « une tension est annoncée » comme définitif : elle n'est jamais remise en lice.
- **Tiennent** : D-066 point 4, P-36, D-102 point 3, D-115 point 24 et D-121.

## 4. Limites et doutes

- **Je n'ai pas vu la nouvelle logique**, en cours de construction. Mes mots supposent quatre choses :
  - une tension annoncée le reste ;
  - les colonnes gardent leur nom ;
  - la ligne s'écrit toujours à la première lecture ;
  - aucune colonne n'est ajoutée.

  Si le constructeur retire une tension qui cesse d'être nette, la phrase devient fausse : il faudrait écrire « … et qui le sont encore ». Une colonne de plus serait contraire à « pas plus » (D-122) et demanderait une nouvelle relecture.
- **La phrase d'en-tête cite la forme 1 de la règle 18.** Si ses mots changent, la phrase change avec eux. Le test de `reglages.test.ts` les lie déjà.
- **La clé `dimanche` peut tromper.** Sous `phrase_de_la_semaine`, on peut croire que le joueur a eu une phrase ce dimanche-là. C'est faux les dimanches sans phrase (forme 4), qui écrivent quand même la ligne. Si un essai montre la confusion, il faudra un nom plus long.
- **Le texte de la phrase n'est pas dans le fichier**, et je ne le juge pas nécessaire : il n'est pas gardé, et il se tire du portrait et des réponses, qui y sont déjà.
- **Hors droit, pour Game design s'il le juge utile.** Une tension annoncée d'un côté, puis devenue nette de l'autre, n'est plus jamais annoncée.
- **Sources citées de mémoire** : les lignes directrices 01/2022 du Comité européen de la protection des données (version finale adoptée le 28 mars 2023), les arrêts C-487/21 et C-184/20, et le document WP242. Le site de ce Comité (www.edpb.europa.eu) n'est pas joignable depuis cette session : il faut l'autoriser dans les réglages réseau pour vérifier. La recherche confirme seulement que ces lignes directrices existent, leur date, et qu'elles parlent d'une « copie non altérée ». C'est pourquoi je recommande la copie telle quelle.
- **Ce que j'ai lu** :
  - de `decisions.md` (617 Ko), seulement D-110 à D-114, D-115 points 22 à 24, D-116 point 4 et sa partie « En attente », la fin de D-120, D-121 et D-122 ;
  - je n'ai relu ni `projet.md` ni `vision.md`.
- **Une recherche a débordé du cadre du brief.** Elle portait sur tout le dossier `jeu` de la copie du lot 3, donc aussi sur `jeu/textes/` s'il y existe. Elle n'y a rien trouvé, et je n'ai rien lu de ce dossier.
- **Le reste du cadre est tenu** : aucun dossier `a-ne-pas-ouvrir` ouvert, aucune recherche sous `docs/essai/` ni dans `docs/` en entier, rien modifié.
- **À essayer avec de vraies personnes** : donner le fichier à quelqu'un qui ne connaît pas le jeu, et lui demander :
  - ce que veut dire `tensions_deja_annoncees` ;
  - s'il croit que son cercle a été prévenu ;
  - si les deux listes qui se recouvrent le gênent.

  Il faut aussi vérifier qu'une visionneuse de fichiers JSON ne range pas les clés dans l'ordre alphabétique.

**Fichiers lus** :
- (copie du lot 3) jeu/src/serveur/emporter.ts
- (copie du lot 3) jeu/src/serveur/badges.ts
- (copie du lot 3) jeu/src/regles/phrases.ts
- (copie du lot 3) jeu/src/base/carte.ts
- (copie du lot 3) jeu/tests/socle/badges.test.ts
- jeu/src/serveur/emporter.ts (`main`)
- docs/etape-6/donnees.md
- docs/etape-6/sortie/juridique.md
- docs/etape-6/rapports/phrase-semaine-deux-questions-game-design.md
- docs/etape-6/rapports/phrase-semaine-deux-questions-coherence.md
- docs/etape-6/rapports/lecture-d-avant-juridique.md

Sources :
- [Lignes directrices 01/2022 du Comité européen de la protection des données, page officielle](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012022-data-subject-rights-right-access_en)
- [Version finale (PDF)](https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202201_data_subject_rights_access_v2_en.pdf)
- [Résumé de Hogan Lovells](https://www.hoganlovells.com/en/publications/new-eu-guidance-on-gdpr-right-of-access-open-for-public-consultation)
