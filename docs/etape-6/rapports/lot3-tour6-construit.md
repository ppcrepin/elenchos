# Lot 3, sixième tour : un curseur devenu net par dimanche, et les mots de l'export

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- **Point 1, rien un dimanche sans révélation : toujours vrai.** Rien n'a été retouché.
- **Point 2, un curseur devenu net par dimanche : construit.**
- **Les mots de Juridique pour l'export : appliqués, mot pour mot.**
- **La limite de Juridique : corrigée.** Une relecture du même dimanche refait aussi le tri de la liste d'avant. Elle a un test et deux contre-épreuves.
- **Migration : non.**
- **Tout est vert :**
  - le socle entier : 774 sur 774 ;
  - la suite du navigateur entière : 339 sur 339 ;
  - les deux tests de la suite du navigateur qui exigent la base ne passent qu'avec elle (voir les vérifications).
- **Un point de transition à trancher :** les lignes gardées avant ce changement (voir les limites, point 1).

## Les commits

Quatre commits, à la suite de `d484bf6`. Rien n'est poussé ni fusionné.

1. `9f132e8` : D-122, point 2. La lecture gardée retient les tensions déjà annoncées.
2. `b8b9e72` : les mots de Juridique dans l'export, la carte des données et les commentaires.
3. `f297609` : la limite de Juridique. La relecture du même dimanche refait aussi le tri de la liste d'avant.
4. `b1f7b31` : les dates dans les commentaires du nouveau fichier de tests.
   - Elles étaient en avance de deux semaines : le jour 36 du lot est le 22 novembre, pas le 8.
   - Seuls des commentaires changent.
   - Le message du commit 3 porte les mêmes dates fausses. Il faut y lire « sécurité annoncée le 22 novembre, égalité le 29 ». Il n'est pas réécrit.

**Ce qui n'est pas touché :**
- aucun fichier partagé : ni l'index des routes, ni `routes.ts`, ni le contrat, ni les décisions techniques, ni le harnais ;
- ni `style.css`, ni `composants.js` ;
- aucune migration ;
- ni `donnees.md`, ni le point 2.12 du contrat : ils se font à l'intégration.

## La règle, pour le journal (phrase exacte)

> Une tension est annoncée dès qu'une lecture du dimanche a montré sa phrase. La lecture gardée ne retient que des tensions nettes : une tension annoncée qui n'est plus nette en sort à la lecture gardée suivante ; redevenue nette, elle est annoncée de nouveau.

## Ce qui est construit

### Point 1 : rien un dimanche sans révélation

C'est toujours vrai.
- La route n'écrit la lecture gardée que pour une révélation qui a une autre étape.
- Le test de Lou passe toujours.
- Le nouveau test de Bea le montre aussi. Le 6 décembre, elle n'a pas de révélation. Sa ligne ne change pas, et la tension qui attendait (sécurité) est annoncée le dimanche ouvert suivant, le 13.

### Point 2 : une tension annoncée par dimanche

- **Les tensions en lice** sont les tensions nettes pas encore annoncées.
  - Un curseur net de centre exactement 1/2 n'en fait pas partie.
  - Elles passent avant le résumé « Cette semaine, … ».
- **L'ordre n'a pas changé :** la plus éloignée de 1/2, puis le plus grand W, puis l'ordre des tensions.
- **Une tension en lice qui n'est pas choisie** reste en lice les dimanches suivants.
- **La première lecture d'un dimanche garde la ligne**, même avant 18h11, phrase ou non.
- **Une relecture du même dimanche** se compare aux mêmes tensions d'avant : la phrase reste la même.
  - Une exception : le joueur répond en retard, jusqu'à 18h10.
  - La tension que montre alors la nouvelle phrase est annoncée elle aussi.
  - Aucune des deux n'est redite le dimanche suivant.

### Une tension annoncée, puis perdue

Prenons Cléo dans les tests :
- **29 novembre :** sa tradition est nette. Elle est annoncée.
- **30 novembre :** un texte sort des portraits. La tradition n'est plus nette. Sa ligne n'est pas réécrite avant le dimanche suivant.
- **6 décembre :** elle ouvre sa révélation. La tradition sort de la ligne, et des deux listes de l'export.
- **13 décembre :** elle a répondu à un nouveau texte, la tradition est de nouveau nette. La phrase dit de nouveau « tu choisis le plus souvent… ». Ce n'est pas une redite : c'est ce que dit la journée J10 des règles. La tradition revient dans la liste.

### Ce que contient chaque clé de l'export

L'objet s'appelle `phrase_de_la_semaine`. Il est à la place de l'ancien, et l'ancienne clé `tensions_la_fois_d_avant` a disparu.

- **`dimanche` :** le dimanche de la dernière révélation du dimanche que le joueur a ouverte.
- **`tensions_deja_annoncees` :** les tensions sur lesquelles sa phrase de la semaine lui a déjà dit « tu choisis le plus souvent… ». Elles étaient encore nettes à la dernière lecture gardée de ce dimanche.
- **`tensions_annoncees_avant_ce_dimanche` :** parmi elles, celles qui avaient été annoncées avant ce dimanche.
  - La liste est vide au premier dimanche.
  - Elle vaut null pour une ligne écrite avant la migration 0013.

Les textes de Juridique sont copiés mot pour mot, depuis son rapport :
- la phrase d'en-tête, juste après celle des comptes ;
- la durée de la ligne dans la carte des données ;
- le commentaire de la carte.

Les commentaires d'`emporter.ts` et de `badges.ts` sont alignés sur le sens. Les noms des colonnes (`nettes`, `nettes_avant`) ne changent pas.

### La limite de Juridique : corrigée

**Le problème.** Une correction d'étiquette peut tomber entre le dimanche 18h et le lundi 18h. Si le joueur relit ensuite, la relecture retirait la tension de la liste des annoncées, mais jamais de la liste d'avant. « Parmi elles » pouvait alors être faux.

**La correction.** Une relecture du même dimanche retire maintenant une tension qui n'est plus nette des deux listes.
- Elle ne nomme la colonne `nettes_avant` que dans ce cas.
- La relecture ordinaire ne la nomme toujours pas, et n'a pas besoin de son droit.

**Sans ce droit, dans ce cas rare**, l'écriture échoue sans rien casser :
- la révélation est servie ;
- la ligne reste telle quelle ;
- le journal reçoit une ligne.

C'est le test de Fanny. Le 29 novembre au soir, une de ses réponses de sécurité sort de son portrait :
- sans le droit : même phrase, ligne inchangée, une ligne au journal ;
- avec le droit : même phrase, et sécurité sort des deux listes.

## Les vérifications

Le socle entier et la suite du navigateur entière ont tourné au premier plan, sur le commit 3 (`f297609`), avec la base jetable du port 55033. Le commit 4 ne change que des commentaires.

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | OK |
| Contrôle | 0 |
| Construction | 0 |
| Tests sans base | 180 sur 180 |
| Socle entier | 774 sur 774, en 161 secondes (767 au tour 5, plus 7 tests neufs) |
| Suite du navigateur entière, avec la base | 339 sur 339, en 249 secondes |
| Tests des règles | 105 sur 105 (deux fichiers y ont changé) |
| Tests de l'interface | 42 sur 42 |
| Nouveau fichier de tests, sur le commit 4 | 7 sur 7 |
| Typage, contrôle, construction et tests sans base, sur le commit 4 | OK |

**La suite du navigateur et la base.** Lancée d'abord sans base, elle a donné 331 réussis et 8 annulés. Les 8 sont dans les deux fichiers qui tournent contre le vrai serveur. Ces fichiers exigent une base et refusent de se sauter. Relancée avec la base, elle a donné 339 sur 339.

**Le nouveau fichier de tests compte sept tests :**
- **Ada :** deux tensions nettes la même semaine, l'une le 22 novembre, l'autre le 29. Puis « Cette semaine, … », sans redite.
- **Bea :** trois tensions d'un coup, une par dimanche, dans l'ordre de la règle. Un dimanche sans révélation au milieu ne fait rien avancer, et l'export ne change pas.
- **Cléo :** une tension annoncée, puis plus nette, puis de nouveau nette. L'export suit chaque étape : encore dans la liste avant le dimanche ouvert, puis hors des deux listes, puis de retour.
- **Dina :** un curseur de centre exactement 1/2 n'entre pas en lice. Il y entre quand il s'en écarte.
- **Éli :** une réponse en retard le même dimanche fait annoncer une seconde tension. Aucune des deux n'est redite.
- **Fanny :** la limite de Juridique (voir plus haut).
- **Gil :** un premier dimanche qui donne « Cette semaine, … ». Les deux listes sont vides.

Les autres tests changent avec les noms de l'export :
- **`reglages.test.ts` :** la clé, la phrase d'en-tête, et la ligne écrite sans la liste d'avant ;
- **`badges.test.ts` :** pour Lou, la liste d'avant vaut [] ; pour Marie, elle contient sécurité.

## Les contre-épreuves

Neuf contre-épreuves. Pour chacune, une garde est cassée, puis le fichier est restauré, et la restauration est vérifiée octet par octet. Chacune est prise.

| N° | La garde cassée | Ce qui échoue |
|---|---|---|
| 1 | Toutes les nettes comptées comme annoncées (l'ancien comportement) | Ada, Bea et Dina. Sans les vérifications de la ligne, Ada reçoit « Cette semaine, … » le 29 novembre au lieu de l'égalité, qui n'est jamais dite : c'est le défaut que corrige D-122. |
| 2 | Plus de tri sur les tensions encore nettes | Cléo. Sa ligne du 6 décembre garde la tradition. Sans les vérifications de la ligne, elle n'a plus de phrase le 13 décembre, au lieu de la tradition annoncée de nouveau. |
| 3 | Une relecture du même dimanche qui oublie ce qui était déjà annoncé | Éli. Sans les vérifications de la ligne, l'égalité est redite le 29 novembre. |
| 4 | Le centre exactement 1/2 admis | Dina, qui reçoit une phrase le 22 novembre. |
| 5 | L'ordre inversé | Ada, Bea et Éli. |
| 6 | Une ligne écrite un dimanche sans révélation | Bea. Sans les vérifications de la ligne, sécurité, annoncée en silence le 6 décembre, n'est jamais dite : le 13, elle reçoit « Cette semaine, … ». |
| 7 | Plus de tri de la liste d'avant à la relecture | Fanny : sa liste d'avant garde sécurité. |
| 8 | Une relecture qui nomme toujours `nettes_avant` | Le test du droit retiré, dans `badges.test.ts`. La relecture ordinaire aurait besoin du droit. |
| 9 | La liste d'avant de l'export lue dans la colonne `nettes` | Bea, Cléo et Fanny. |

**Quand elles ont tourné :**
- les contre-épreuves 1 à 6, sur le fichier avant l'ajout des tests de l'export ; ces gardes n'ont pas changé depuis ;
- les contre-épreuves 7 à 9, sur l'état final.

**Ce qui n'a pas de contre-épreuve propre :**
- **Le cas de Gil (deux listes vides).** Aucune garde plausible ne le distingue : sans tension nette, toute variante écrit des listes vides.
- **La tradition encore présente chez Cléo entre la perte et le dimanche suivant.** L'export ne fait que copier la ligne. Je n'ai pas cassé de garde qui recalcule la liste ce jour-là.

## Migration : non

Les colonnes sont les mêmes, et la donnée est de même nature : des noms de tensions, sans leur sens. Seul change ce que dit la colonne `nettes`. La carte des données le dit maintenant, sans changer ses colonnes.

## Les limites, et ce qui n'a pas été vérifié

1. **Les lignes gardées avant ce changement. C'est à trancher.**
   - Une ligne écrite avant ce changement compte toutes ses tensions nettes comme annoncées.
   - Supposons que deux tensions sont devenues nettes la même semaine, avant la mise en ligne. Celle qui n'a pas été dite ne sera jamais annoncée. En échange, il n'y a pas de redite.
   - Une migration ne peut pas savoir quelle tension a été montrée.
   - Seuls sont concernés les joueurs qui ont déjà une ligne gardée à la mise en ligne. Je n'ai pas regardé combien ils sont.
2. **Une perte et un retour entre deux lectures gardées.**
   - Une tension peut cesser d'être nette, puis le redevenir, entre deux dimanches que le joueur ouvre.
   - La lecture gardée suivante la trouve nette et encore annoncée : elle n'est pas annoncée de nouveau.
   - La donnée ne voit que les lectures gardées. Ce cas n'est pas testé.
3. **Une tension annoncée qui change de côté.**
   - Elle reste nette, mais passe de l'autre côté de 1/2. Elle n'est jamais annoncée de nouveau, puisque la donnée ne garde pas le côté.
   - Juridique l'a relevé pour Game design. C'est une question de règle, pas un défaut du code.
4. **Le cas rare de la limite de Juridique, si le droit manque.**
   - Le cas : le même dimanche, une tension d'avant n'est plus nette, et le droit sur `nettes_avant` manque (un code d'avant qui a démarré après celui-ci).
   - L'écriture échoue, et la ligne reste telle quelle jusqu'à la suivante. Ce jour-là, le fichier peut lister une tension qui n'est plus nette.
   - « Parmi elles » reste vrai.
5. **Une correction entre le lundi 18h et le dimanche ouvert suivant.**
   - La ligne n'est pas réécrite avant ce dimanche-là.
   - L'en-tête de Juridique dit « encore nettes au dimanche indiqué », et cela reste vrai. C'est testé avec Cléo.
6. **Deux premières lectures au même instant**, de part et d'autre d'une réponse en retard. C'est la limite E, reprise des tours d'avant. Aucun vrai blocage entre deux écritures n'a été essayé.
7. **Le départage par W n'est pas isolé dans le socle.** Les tests de l'ordre couvrent l'écart à 1/2 (Bea) et l'ordre des tensions (Ada). Aucun ne couvre le W seul.
8. **Une limite de Game design, reprise.** Un joueur peut refermer la révélation avant de voir la phrase, puis ne pas la rouvrir. Sa tension compte quand même comme annoncée.
9. **Les documents laissés à l'intégration.** `donnees.md` et le point 2.12 du contrat ne sont pas touchés. Ma recherche n'y trouve aucune des anciennes clés.
10. **Pas d'essai sur un vrai téléphone, ni sur des données réelles.**
