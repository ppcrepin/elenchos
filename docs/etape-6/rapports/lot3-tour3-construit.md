*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

# Lot 3, troisième tour : corrections de la seconde revue

## En bref

- Neuf commits, à la suite de `0b3b455` : un par constat, et trois pour les points de Juridique sur le constat 10. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.
- Constats 1, 2, 4, 5 et 6 : corrigés, chacun avec son test et sa contre-épreuve. Constat 7 : un commentaire seulement, avec la limite écrite.
- Constat 8 : une ligne proposée pour le contrat 2.9. Le fichier n'est pas touché.
- Constat 10 : la clé de l'export renommée, et sa phrase ajoutée à l'en-tête, avec les mots de Juridique. Le commentaire de `badges.ts` est aligné.
- Constat 3 : pas de renumérotation. Constat 9 : rien, comme la revue le propose.
- Aucun fichier partagé n'est touché, ni aucune migration. Pas de mot neuf à l'écran.
- Vérifications finales, sur le dernier commit : tout passe (détail plus bas).

## Les commits

| Commit | Constat | Ce qu'il fait |
|---|---|---|
| `cbecc21` | 4 | Le test de la marque d'un cercle quitté. |
| `75e5363` | 5 | La marque et la reprise d'un cercle quitté, ou quitté puis retrouvé. |
| `468b861` | 6 | Un interblocage pendant les tempéraments fait rejouer la lecture. |
| `df5ca61` | 7 | « Tel qu'il était » corrigé ; la limite des corrections d'étiquette écrite. |
| `b55f93c` | 1 | La lecture de la phrase se garde dès la première lecture du dimanche. |
| `994f21f` | 2 | Cette écriture passe derrière un point de reprise. |
| `f9b04e7` | 10 | `tensions_comparees` devient `tensions_la_fois_d_avant`. |
| `078923d` | 10 | La phrase d'en-tête de Juridique, mot pour mot. |
| `0fb7f09` | 10 (Juridique, point 3) | Le commentaire de `badges.ts` suit la règle nouvelle. |

Fichiers touchés : `jeu/src/serveur/badges.ts`, `jeu/src/serveur/routes/revelation.ts`, `jeu/src/serveur/emporter.ts`, et quatre fichiers de test (`badges.test.ts`, `revelation.test.ts`, `revelation-sans-base.test.ts`, `reglages.test.ts`, dans `jeu/tests/socle/`).

## Constat 1 : la phrase ne se répète plus

**La règle** (Game design, voie du relecteur, décidée par délégation) :
- La première lecture qui montre la révélation du dimanche garde la ligne (`jour`, `nettes`, `nettes_avant`). C'est vrai dès 18h, même avant 18h11, et aussi un dimanche sans phrase.
- Les lectures suivantes du même dimanche mettent à jour `nettes` seulement, et seulement si elles ont changé. Elles ne touchent jamais `nettes_avant`.

**Le code.**
- `phraseDuDimanche` (`badges.ts`) ne fait plus d'écriture. Elle rend celle à faire, ou rien.
  - Sans ligne : une insertion, sans effet si une autre lecture l'a faite en même temps.
  - Une ligne d'un dimanche d'avant : elle passe à ce dimanche.
  - La ligne de ce dimanche : `nettes` seules, si elles ont changé.
  - Rien sinon. Une lecture relue n'écrit donc rien, et « les lectures ne changent rien » tient.
- La route l'écrit dans la lecture qui fige, dès 18h. Elle n'attend plus 18h11. La voie du planificateur n'est pas utilisée.

**Les tests**, sur les textes sécurité / liberté du décor :

| Cas | Ce que le test vérifie | Contre-épreuve |
|---|---|---|
| Nora : lu à 18h05, jamais rouvert | Le dimanche suivant : « Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité. » | Code d'avant : la même phrase qu'au dimanche d'avant revient (« Entre sécurité et liberté, tu choisis le plus souvent la sécurité. »). |
| Malik : lu à 18h05, une réponse au texte du lundi à 20h, rouvert à 21h | La même phrase à 21h, mot pour mot, curseur compris. Le dimanche suivant, « Cette semaine, … », pas de redite. | Code d'avant : passe aussi, comme Game design l'annonce. Variante fautive (la ligne du même dimanche prise comme lecture d'avant) : la phrase change à 21h. |
| Hugo : réponse en retard à 18h08, ouvert à 18h09 | Sa première lecture compte sa réponse (la tension devenue nette). Le dimanche suivant, pas de redite. | Code d'avant : la redite. |
| Hugo, le cas rare : lu à 18h05, réponse en retard à 18h08, pas rouvert | La ligne gardée à 18h05 ne tient pas la tension. Le dimanche suivant : « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. » Rien n'est perdu. | Variante fautive (le dimanche d'avant recalculé avec toutes les réponses) : la tension n'est jamais dite. Code d'avant : le test échoue plus tôt, la ligne n'étant pas gardée à 18h05. |
| Hugo, le cas rare, rouvert à 21h (Game design, même partie) | À 21h, la phrase dit déjà la tension, et `nettes` seules ont changé (`nettes_avant` reste vide). Le dimanche suivant, pas de redite. | Variante fautive (pas de mise à jour le même dimanche) : `nettes` reste vide à 21h. |

Avec le code d'avant, quatre autres tests du fichier échouent aussi. Ce sont des suites : le premier test s'arrête plus tôt. Le même essai, sans le nouveau bloc, donne les mêmes échecs.

**Le test qui fixait « avant 18h11, rien ne se garde ».** Il a changé ainsi, dans quatre tests :
- Lou, le 8 novembre (`badges.test.ts`). Avant : à 18h05, la ligne devait être vide (« avant 18h11, rien ne se garde »). Maintenant, sa première lecture à 18h05 garde la ligne : le 8 novembre, sécurité / liberté nette, comparée à l'arrivée (rien de net). À 18h11 et jusqu'au lundi 17h59, la ligne ne change plus, et la phrase non plus.
- Marie, le 25 octobre : même changement (la ligne vide à 18h05 devient la ligne du 25 octobre).
- Marie, le 1er novembre à 18h05 : la ligne passe au 1er novembre dès 18h05. Le titre du test le dit : la lecture de la phrase s'écrit avec Le Pas de Côté, seul Le Sans-Faute attend 18h11.
- J7 (`revelation.test.ts`), à 18:10:59 : « ni la lecture de la phrase » devient la ligne de ce dimanche, sans tension nette. À 18h11, elle ne change pas.

## Constat 2 : un droit retiré ne fait plus tomber la révélation

- L'écriture de la lecture gardée passe derrière un point de reprise, comme les tempéraments.
- En cas d'échec, la révélation est servie, titres et Pas de Côté compris. La ligne ne bouge pas, et le journal reçoit une ligne sans identifiant : `lecture_gardee:42501`.
- Relue, la phrase reste la même, et l'écriture se retente.
- Un interblocage ou une place effacée remonte et fait rejouer la lecture, comme au constat 6.
- La première ligne d'un joueur et la mise à jour du même dimanche ne demandent pas le droit sur `nettes_avant`. Seul le passage d'un dimanche à l'autre le demande.

**Le test** tourne en mode rôles, avec le droit retiré pour de vrai (`REVOKE UPDATE (nettes_avant)`, rendu à la fin) :
1. Sans ligne, la première lecture la garde quand même.
2. Le dimanche suivant à 18h15, la ligne ne passe pas. La révélation répond 200 avec la même phrase, les titres sont figés, et une ligne va au journal.
3. Relue à 18h20 : la même phrase, et un nouvel essai.
4. Le droit rendu, à 18h30 : la ligne passe à ce dimanche, et la phrase ne change pas.
5. Les lignes du journal ne contiennent ni l'identifiant, ni le pseudo, ni le cercle.

**Contre-épreuves :**
- Sans le point de reprise : 500.
- Avec l'ancienne requête unique (`INSERT … ON CONFLICT DO UPDATE SET … nettes_avant`) : même la première ligne ne se garde pas. C'est l'essai de la revue.

## Constat 3 : rien

Pas de renumérotation de 0013. Le commentaire d'en-tête de la migration est maintenant en retard sur trois points :
- il dit que la ligne passe au dimanche « dès que sa phrase se fige (18h11) » ;
- il nomme `tensions_comparees` ;
- il dit « remplacée avec elle chaque dimanche ».

Je ne l'ai pas touché : changer une migration change son empreinte. Le mieux est de le corriger à la renumérotation, qui réécrit le fichier de toute façon.

## Constat 4 : le test de la marque d'un cercle quitté

- **Le scénario.** Nina est dans trois cercles, A, B et C, chacun avec un titre figé. Elle s'arrête sur le titre de B, puis quitte B.
- **Ce que le test vérifie.** Les titres de A et de C ne sont pas « vus ». A le devient quand Nina y passe, puis C.
- **Contre-épreuve** (celle de la revue : la marque d'un cercle quitté placée après tous les cercles) : A et C passent pour vus, et le test échoue.
- Sur le code d'avant, le test passe. La protection existait, aucun test ne la tenait.

## Constat 5 : quitter puis rentrer le même soir

**La marque.**
- Toute marque dont l'étape n'est plus dans la révélation du moment se place avant tous les cercles de sa sorte. Avant, seule celle d'un cercle quitté était placée ainsi.
- Un cercle quitté puis retrouvé le même soir passe au dernier rang. Sa marque, restée à l'ancien rang, faisait voir les titres des cercles d'avant lui.
- La lecture de `POST /api/revelation/etape` ne calcule pas Le Pas de Côté. Le sien s'y prend donc à son rang, comme avant.

**La reprise** (décidée par délégation, D-115 point 22).
- Quand le cercle de l'étape marquée n'a plus aucune étape dans la révélation, la reprise repart au premier écran de la même sorte : le premier titre du premier cercle.
- C'est vrai pour un cercle quitté comme pour un cercle retrouvé.
- Revoir un titre déjà vu ne coûte rien ; en sauter un serait une fuite.

**Tests**, chacun avec sa contre-épreuve. Dans les deux cas, aucun titre de C n'est compté vu sans avoir été montré.
- Quitter seulement : la reprise repart au titre de A.
- Quitter A puis y rentrer le même soir : A n'a plus d'étape ce soir-là. La reprise repart au titre de B, et ni B ni C ne sont vus d'avance.
- Contre-épreuves :
  - l'ancienne place de la marque, sans vérifier que l'étape est encore là : le cas « rentrer le même soir » échoue (B et C vus d'avance), ainsi que le test unitaire ;
  - l'ancienne reprise : les deux cas échouent, ainsi que le test unitaire ;
  - la marque placée après tous les cercles : les deux cas échouent, ainsi que le test unitaire.

**L'ancienne règle, mot pour mot, et où elle était écrite.**
- La phrase est : « Un cercle quitté : ses attributions sont parties ; on reprend au vote. » Elle n'était écrite que dans un commentaire de test, avec son assertion : `jeu/tests/socle/revelation-sans-base.test.ts`, l. 44 et 45 avant ce tour (la reprise attendue : `'vote'`).
- Elle n'est ni dans un fichier de décisions, ni dans `mots-jeu-entier.md`.
- La règle générale est écrite à deux endroits :
  - le contrat 2.9 : « Si l'étape a disparu (un départ, règle 4), le serveur donne la suivante. » ;
  - `docs/etape-6/rapports/etape2-2-7-revelation.md`, point 8 : « Une étape disparue se remplace par la suivante, ou par la dernière s'il n'y en a plus après. »
- Ce qui change, pour le journal : la reprise d'un cercle quitté ne repart plus au vote, mais à la première attribution, ou au premier titre, du premier cercle. Le vote venait après les attributions de tous les cercles, et sautait donc celles des cercles d'après le cercle quitté. Le test unitaire attend maintenant la première attribution du premier cercle.
- Ligne proposée pour le contrat 2.9, à la suite de la phrase citée : « Si le cercle de l'étape n'a plus aucune étape dans la révélation (un cercle quitté, ou quitté puis retrouvé le même soir), le serveur repart au premier écran de la même sorte : la première attribution, ou le premier titre, du premier cercle. »

## Constat 6 : les tempéraments rejouent un interblocage

- Dans le point de reprise des tempéraments, 40P01 et 23503 remontent maintenant. La transaction s'annule, et `GET /api/revelation` se rejoue entière, une fois. Au planificateur, le cercle se reprend au passage suivant.
- Toute autre erreur reste avalée, comme avant (revue du lot 1, constat 4).
- **Test.** Un déclencheur d'essai fait échouer le retrait d'un tempérament qu'Oscar ne mérite plus.
  - 40P01 ou 23503, une fois : la lecture est rejouée et répond 200. Le tempérament est retiré, et rien ne va au journal des tempéraments.
  - Deux fois : 500, après un seul rejeu.
  - 22012 : 200. Le tempérament d'avant reste, les titres se figent, et une ligne va au journal.
- **Contre-épreuve** (sans la relance) : le test échoue. Rien n'est rejoué, le tempérament reste, et une ligne va au journal.
- Le test se place après « figé, le dimanche ne change plus ». Placé avant, son cas « autre erreur » ajoutait une ligne au compte que ce test vérifie (« la prise ne se refait pas »). Il lit donc le lundi à 10h30, quand la révélation est encore celle du dimanche.

## Constat 7 : « tel qu'il était »

- Le commentaire de `badges.ts` disait qu'un calcul refait plus tard rend toujours le même résultat. C'est vrai pour un texte sorti des portraits, dont le retrait est daté. Ce n'est pas vrai pour une correction d'étiquette (règle 20) : elle change le sens et les pôles sur place, sans date.
- La limite est écrite :
  - faite un lundi à 10h, une correction d'étiquette peut changer la phrase du dimanche, relue avant 18h ;
  - le rattrapage du planificateur peut écrire un Pas de Côté que la révélation n'a jamais annoncé ;
  - la fermer demanderait de dater les corrections d'étiquette.
- Le commentaire de `texteAu` le dit aussi. Commentaires seulement.

## Constat 8 : la ligne proposée pour le contrat 2.9

Je n'ai pas touché `CONTRAT.md`. À l'intégration, la première sous-puce de « Reprendre là où on l'avait laissée (E3) » deviendrait :

> À chaque étape affichée, l'application envoie `POST /api/revelation/etape { etape, jour }` (l'`id` de l'étape, et `jour`, celui de la révélation affichée, `Revelation.jour`), et `'fin'` à l'écran 2.7f. Une application d'avant cette version n'envoie que `{ etape }` : le signal vaut alors pour la révélation du moment. `jour` deviendra obligatoire quand plus aucune application d'avant cette version ne tournera ; d'ici là, depuis une telle application, une révélation restée ouverte à travers 18h peut encore marquer « fin » sur la suivante.

Les types (`contrat.ts`) ont déjà `jour?` dans cette route : rien à changer de ce côté.

## Constat 10 : la clé de l'export

- `tensions_comparees` devient `tensions_la_fois_d_avant`. Le reste ne change pas : `null` quand la colonne est nulle, `[]` quand la comparaison s'est faite à l'arrivée. Les tests sont mis à jour.
- L'en-tête (`lire_ce_fichier`) reçoit, juste après l'entrée des comptes, la phrase de Juridique, mot pour mot :
  « « tensions_la_fois_d_avant » donne les tensions sur lesquelles tes réponses étaient nettes au précédent dimanche que le jeu a gardé, ou à ton arrivée. La phrase sur ton portrait, à la révélation du dernier dimanche, s'est comparée à elles. »
  - Un test vérifie qu'elle suit celle des comptes. Contre-épreuve (la phrase retirée) : il échoue.
- Le commentaire de `badges.ts` disait encore « une seule lecture, remplacée chaque dimanche ». Il dit maintenant, avec les mots de Juridique : une ligne par joueur, remplacée le dimanche suivant où il ouvre la révélation, sinon gardée jusqu'à l'effacement du compte ; la lecture comparée ne sert que jusqu'au lundi 18h, et part avec la ligne.
- `docs/etape-6/donnees.md` n'est pas touché.

## Vérifications finales

Sur le dernier commit (`0fb7f09`), sur la base jetable :
- vérification des types, les deux configurations : sans erreur ;
- `controle` : sans erreur (« Horaires : règle suspendue jusqu'à la sortie (D-075). ») ;
- build : sans erreur ; tests sans base : 180 sur 180 ;
- le socle complet, les deux modes (rôles et repli) compris : 765 tests sur 765 ;
- suites navigateur : `dimanche-soir` 51 sur 51, `revelation` 12 sur 12, `curseurs` 20 sur 20.

Avant chaque commit : les types, `controle`, le build et les tests sans base, plus les fichiers du socle concernés. Chaque contre-épreuve a tourné sur le fichier entier, et le code a été remis en place après chacune.

## Pour l'intégration

- **Le journal des décisions**, à écrire par l'orchestrateur :
  - la précision de la règle 18 (garder dès la première lecture ; Game design note que celle de C n'a pas encore d'entrée) ;
  - la reprise d'un cercle sans étape ;
  - le nom de la clé et la phrase d'en-tête ;
  - la ligne de Juridique pour la carte des données.
- **La même formule ancienne** (« une seule ligne… remplacée chaque dimanche ») reste ailleurs, et doit suivre la carte des données :
  - dans `jeu/src/base/carte.ts`, l. 188, la durée de `portrait_dimanche` ;
  - dans le commentaire des droits, `jeu/src/base/roles.ts`, l. 59 ;
  - dans les commentaires des migrations 0001 (l. 362) et 0013, à ne pas toucher (leur empreinte) sauf à la renumérotation de 0013.
- **Le contrat 2.9** : la ligne du constat 8 et celle de la reprise (constat 5). Aucun fichier partagé n'est touché dans ce tour.
- **« Vu annoncé »** n'est toujours pas branché, comme prévu par la revue.

## Limites

- **La révélation refermée avant la phrase** : c'est le cas accepté par Game design en C. La lecture est gardée, et la phrase « devenue nette » est perdue si le joueur ne rouvre pas.
- **Deux tensions devenues nettes la même semaine** : la phrase n'en dit qu'une, et l'autre ne sera jamais dite. C'est un défaut plus ancien, à mesurer d'abord. Le changer toucherait la lettre de la règle 18.
- **Le cas rare de Hugo** est raisonné, et tenu par un test, jamais observé.
- **Sous les droits d'un code d'avant** (constat 2), la ligne d'un joueur ne passe pas d'un dimanche à l'autre tant que ces droits durent. Chaque lecture le retente et laisse une ligne au journal. Si cela durait au-delà du lundi 18h, ce dimanche-là ne serait jamais gardé. Le dimanche suivant se comparerait alors à une lecture plus ancienne, et la redite reviendrait une fois pour ce joueur.
- **La marque** (constat 5) : une étape disparue d'un cercle qui reste se place aussi avant les cercles de sa sorte, par exemple un titre qui perd son titulaire. Cela peut faire revoir un titre comme non vu, jamais l'inverse.
- **Les corrections d'étiquette** (constat 7) : la limite est écrite, pas fermée.
