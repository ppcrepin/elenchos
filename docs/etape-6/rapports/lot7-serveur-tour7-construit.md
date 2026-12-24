# Lot 7 serveur, septième tour : la restauration datée et rejouée sans perte

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Source : `docs/etape-6/rapports/lot7-serveur-tour6-revue-code.md` (verdict « OK avec corrections », rien de bloquant).
Point de départ : `244f29f`. Onze commits, un par sujet, dans la copie de travail. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.

**Migration : non.** Aucune correction n'en exigeait. Le dossier des migrations ne change pas, la 0015 non plus.

## Les commits

| Commit | Sujet | Ce qui change |
|---|---|---|
| `f4e5878` | Constat 1 | Le rejeu des effacements reçoit la liste « en service » et laisse vide un cercle qui s'y trouve, quel que soit l'interrupteur. La vérification rend `effacesEnService` : un cercle des listes de la copie, dans la liste « en service », absent de la base. Test « Solo » et contre-épreuve. Commentaire de `effacement.ts` (l. 20-24) : le rejeu emporte aussi le cercle. |
| `7112bf2` | Constat 2 | LISEZMOI, pas 2 : jouer les migrations et les droits avec le code en service (`npm run migrer`), serveurs arrêtés, entre la lecture des listes de la copie et les rejeux. Test sur une copie d'avant la migration des départs. |
| `bc22519` | Remarque (journaux) | Les deux journaux sont étiquetés comme les listes (sorte, nombre, empreinte). Ils sont refusés s'ils sont coupés, retouchés, échangés ou mal recopiés. Les deux rejeux et les gardes communes les vérifient. |
| `b9f2d0b` | Constat 3 | La date de lecture entre dans l'étiquette et dans l'empreinte. Une lecture du pas 1 faite après les listes de la copie est refusée, comme une lecture faite plus de deux heures avant. Le passage à blanc rend les dates (`lectures`). Sans demande expresse, il refuse quand aucun cercle de la copie n'est dans la liste « en service » (demande `aucunCercleCommun`, refusée aussi sans objet). |
| `fab941e` | Constat 4 | Cinquième nombre `dejaPartis`. Règle exacte dans le LISEZMOI : sans demande, `absentsDuService` = `vises` + `dejaPartis`. Un test. |
| `eb07c5c` | Constat 5 | La vérification rend `habitesHorsService`, avec les numéros. `ok` est faux sans la demande. Le refus des demandes sans objet passe dans les gardes communes : la vérification les refuse, comme l'effacement. |
| `a786b3e` | Constat 7 | Texte et code des demandes expresses (détail plus bas). |
| `03ea48a` | Constat 6 | LISEZMOI : la réouverture, « restaurer quand même », la version du code, la machine, l'arrêt vérifié (détail plus bas). Test de la branche sans la liste « en service ». |
| `c9eaaf4` | Constat 8 | La phrase de 2.4, alignée dans deux autres lieux (détail plus bas). |
| `ef8dfb6` | Remarques | Test des 7 jours à la milliseconde. En-tête de `quitter.test.ts`. |
| `0c0ea81` | Relecture | Le LISEZMOI relu (pas 0, 1, 3 et 5) : quatre phrases rendues exactes. Détail plus bas. |

## Constat 6, ce qui est écrit (LISEZMOI, « Restaurer une sauvegarde »)

- **Pas 5.** « Ne pas rouvrir le jeu de 17h30 à 18h30 », heure de Paris.
  - Écrit : de 18h00 à 18h30, le serveur qui démarre rattrape le message de 18h. Si le message était parti avant l'arrêt, une copie plus ancienne n'a pas les lignes du verrou du soir, et il repartirait à tout le monde.
  - La demi-heure d'avant : écrit comme la fenêtre où le ménage non plus ne tourne jamais. Je n'ai pas trouvé d'autre raison vraie.
- **Pas 1, « restaurer quand même »** (seulement si le porteur le décide) :
  - avec les journaux, sans la liste : les rejeux, sans l'effacement des cercles disparus ni la vérification ;
    - le rejeu des effacements reçoit alors la liste de la copie elle-même et ne laisse partir aucun cercle ;
    - les cercles effacés depuis la copie reviennent, vides, et restent tant que l'interrupteur est éteint ;
    - les restes de chaque joueur effacé se vérifient un par un ;
    - un test le joue ;
  - sans les journaux : des personnes effacées reviennent. Écrit « À décider avec le porteur et Juridique avant de rouvrir ». Rien n'est décidé.
- **La version du code.** Les gestes se lancent depuis la version en service, la même que celle qui redémarre. Aucune installation et aucun retour en arrière pendant l'opération.
- **Pas 0, vérifier qu'aucun serveur ne tourne**, de deux façons :
  - chez l'hébergeur, la liste des conteneurs ne montre aucun `web` ;
  - dans la base, sous le rôle propriétaire, avant toute autre connexion, `pg_stat_activity` ne compte aucune autre connexion du même rôle. Sinon, on s'arrête, et trois colonnes disent d'où elles viennent.
  - Le second moyen est essayé sur la base jetable, dans les deux modes : une connexion tenue par un module se voit, puis disparaît à l'arrêt.
- **La machine de l'opération** garde le fichier des listes et des journaux jusqu'au pas 5. Ce ne doit pas être une machine éphémère.

**Proposition, non faite : restaurer aussi le verrou du soir.** Cela empêcherait le message en double dans le code, à peu de frais.
- Au pas 1, lire les abonnements qui ont déjà, ce soir, une ligne d'envoi du soir (application et web), sous le module des envois. Ce serait une liste étiquetée de plus.
- Avant le pas 5, réinsérer pour ces abonnements, s'ils sont dans la copie, les lignes du soir avec leur heure d'origine. L'index « un par soir » ferait le reste.
- Coût : une lecture, une insertion, un test. Pas de migration.
- À trancher : ces lignes paraîtraient dans « Emporter mes données », comme les vraies.

## Constat 7, ce qui est fait

- **Texte** (LISEZMOI, pas 3, et commentaire des demandes) :
  - chaque demande fait continuer sur une liste que le geste juge suspecte ; les autres cercles vides absents de cette liste seront effacés ;
  - l'interrupteur est éteint aujourd'hui, donc `videsHorsService` n'a aucun cas ordinaire ;
  - ce qu'il faut vérifier avant chaque demande : l'âge de la copie pour `habitesHorsService`, la position de l'interrupteur depuis la copie pour `videsHorsService`. Pour les deux autres : que la base perdue n'avait plus de cercle, ou que la liste vient bien d'elle.
- **Code** :
  - les refus donnent les numéros des cercles en cause ;
  - chaque refus qui a sa demande la nomme, et renvoie au LISEZMOI avant de la donner ;
  - `videsHorsService` est refusée tant que l'interrupteur est éteint. Le refus sans demande le dit alors, sans proposer de demande.
- **Test ajouté** : `videsHorsService` sans objet, refusée par les deux temps et par la vérification. Puis, l'interrupteur éteint, refusée même avec son cas. Chaque garde a sa contre-épreuve.

## Constat 8 : à faire relire par Juridique

Aucune phrase de Juridique n'est touchée. Quatre lieux sont à faire relire :

1. `jeu/CONTRAT.md`, 2.4, ligne 210. La phrase de la revue, telle quelle, remplace « …, au plus tard 7 jours après la liaison du lien. ». La phrase suivante, « Sans compte, il part avec le joueur provisoire. », reste.
2. `jeu/CONTRAT.md`, « Les durées proposées », ligne 848. « 7 jours au plus après la liaison » devient : « score d'entrée effacé dès que l'invitant a vu l'annonce, sinon au premier ménage qui suit les 7 jours après la liaison (l'annonce et le miroir ne se montrent plus à l'invitant dès ces 7 jours) ».
3. `jeu/src/base/carte.ts`, la durée du miroir, ligne 125, alignée.
4. **En plus de la demande** : `jeu/src/base/carte.ts`, ligne 119, la durée du score d'entrée. Elle disait la même chose inexacte, dans la même carte, et je l'ai alignée aussi.

**Non touché** : `docs/etape-6/donnees.md`, ligne 413 (le registre des données), dit encore « 7 jours au plus après la liaison du lien ». C'est à aligner par qui en a la charge.

**La phrase nouvelle est maintenant vérifiée par un test.** À l'instant exact des 7 jours, sans ménage :
- le fichier « Emporter mes données » de l'invitée donne encore son score ;
- celui de l'invitant ne le donne pas.

**Lignes changées dans les fichiers partagés** : `jeu/CONTRAT.md`, lignes 210 et 848 seulement. Aucune autre ligne d'un fichier partagé ne change (`routes/index.ts`, `routes.ts`, `DECISIONS-TECHNIQUES.md`, `harnais.ts`). Rien sous `public/`.

**Les numéros de migration** : les lignes 848 du CONTRAT, 119 et 125 de la carte en portaient déjà un. Je les ai gardés tels quels. Aucun texte nouveau n'en écrit.

## Remarques de la revue

- **Le test des 7 jours** juge maintenant à la milliseconde d'avant (l'annonce et le miroir se lisent) et à l'instant exact (plus rien ne se lit).
- **L'en-tête de `quitter.test.ts`** décrit la restauration telle qu'elle est.
- **Les journaux étiquetés** : c'est fait (`bc22519`). Le coût était faible.
- **La borne large de `absentsDuService`** : la règle exacte du constat 4 la double. Sans demande, l'égalité est stricte.
- **Les dossiers temporaires « elenchos-porte-web-… »** : ma passe du socle en a sans doute laissé aussi. Je ne les ai pas cherchés, car la règle interdit de fouiller le dossier temporaire commun.

## Les choix et les limites, dits franchement

- **Le seuil de deux heures.** Les deux pas se suivent, serveurs arrêtés, avec la seule restauration entre eux : quelques minutes pour une base de cette taille. Deux heures laissent de quoi la faire lentement, ou deux fois. Elles refusent quand même le fichier d'une opération précédente.
  - Le seuil est serré parce qu'un refus n'efface rien, alors qu'une liste trop vieille acceptée efface un cercle en service pour de bon.
  - Il ne se compare pas à l'heure du geste : après le pas 2, la base perdue n'existe plus, et la liste « en service » ne se relit pas.
- **Le rejeu des effacements garde un cercle en service, quel que soit l'interrupteur.** Interrupteur allumé, le ménage l'efface ensuite, comme il l'aurait fait en service.
- **Limite.** Le rejeu des départs ne reçoit pas la liste « en service ».
  - *Erratum de l'orchestrateur (24 décembre 2026) : cette limite est corrigée au huitième tour, et le cas n'était pas rare. Voir `lot7-serveur-tour8-construit.md`, encadré « Limite, corrigée au huitième tour ».*
  - Interrupteur allumé, il efface un cercle qu'il vide, même si ce cercle est dans la liste.
  - Ce cas n'arrive que si, en service, le second temps de « Quitter » avait échoué.
  - La vérification le dirait (`effacesEnService`).
- **La numérotation des pas (0 à 5) est gardée.** L'étape des migrations est un second paragraphe du pas 2.
- **Le contrôle de la forme des lignes d'un journal recoupe en partie l'empreinte.** Sans lui, le test le détecte encore, par l'empreinte. Sa contre-épreuve mord, mais pas par son propre message.

## Vérifications

| Vérification | Résultat |
|---|---|
| Chaque commit seul, sur une copie extraite : tsc ×2, `controle`, build | 11 sur 11 : tout à 0, build 202 tests sans base |
| Le socle entier sur l'état final, deux modes (base jetable, port 55107) | 897 sur 897, 0 échec, 213 s |
| Tests du navigateur | Non lancés : `public/` n'est pas touché |
| Base jetable | Créée par moi, arrêtée, son dossier effacé |

**36 contre-épreuves, toutes mordantes.** Chacune retire ou fausse une garde, puis remet le fichier à l'identique.

| Groupe | Nombre | Ce qu'on retire ou fausse |
|---|---|---|
| Constat 1 | 2 | le cercle gardé ; `ok` qui ignore `effacesEnService` |
| Constat 2 | 1 | l'étape des migrations sautée |
| Journaux étiquetés | 8 | empreinte, nombre, sorte, forme, doublons, et la vérification dans chacun des deux rejeux et dans les gardes communes |
| Constat 3 | 10 | la date hors de l'empreinte ; « lue après » ; le seuil retiré ; le seuil + 1 ms ; `>=` ; une date toujours lisible ; `aucunCercleCommun` et son « sans objet » ; une date fausse dans `lectures` ; la confirmation par numéros |
| Constat 4 | 1 | `dejaPartis` forcé à 0 |
| Constat 5 | 3 | `ok` sans `habitesHorsService` ; le champ vidé ; le « sans objet » à la vérification |
| Constat 7 | 5 | le « sans objet » de `videsHorsService` ; le refus interrupteur éteint ; les numéros retirés de chacun des deux refus ; le message qui propose la demande interrupteur éteint |
| Constat 6 | 1 | la branche sans la liste : le cercle gardé retiré |
| 7 jours | 5 | `>=` pour l'annonce, puis pour le miroir ; 7 jours + 30 s ; 7 jours − 1 ms ; le fichier de l'invitée borné à 7 jours |

## Ce qui n'a pas été vérifié

- Chez l'hébergeur : la commande qui liste les conteneurs. Je ne sais pas non plus si les outils de l'hébergeur tiennent des connexions sous le rôle de l'application, ce qui fausserait le compte de `pg_stat_activity`. Le compte n'est essayé que sur la base jetable.
- Le message de 18h renvoyé après une réouverture entre 18h00 et 18h30 : lu dans le code, non rejoué.
- La borne des 7 jours sous un fuseau qui change d'heure : la base d'essai est en temps universel.
- Qu'aucune autre route ne rende le score entre les 7 jours et le ménage. J'ai lu le code : l'annonce et le miroir sont bornés, le bilan d'entrée d'un compte aussi. Le bilan d'un joueur provisoire n'est pas suivi.
- La branche « sans les journaux » : il n'y a rien à tester, c'est une décision.
- La relecture de Juridique sur les quatre lieux du constat 8.
- La fusion avec `main`.
