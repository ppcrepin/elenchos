<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, onzième tour : la revue de code

Copie `(copie du lot 7 serveur)`, de `d7bef9d` (exclu) à `fd8b5c2`, dix-sept commits. Je n'ai rien modifié, commité ni poussé : à la fin, `git status` ne montre que `jeu/node_modules`, `git diff` est vide, HEAD est `fd8b5c2`.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion.

- Le déclencheur tient les trois écritures permises sur les modifications d'un lien, dans les deux modes.
- Il ne tient pas les créations : en mode « repli », le ménage peut encore rouvrir un lien en l'effaçant puis en le recréant (constat 1, joué).
- Le repli des liens n'efface que ce qu'il doit.
- Les tests mordent : 25 contre-épreuves jouées, dont 23 attendues tombent et 1 ne tombe pas (R6, remarque 1).
- Quatre corrections portent sur le LISEZMOI (constats 2 à 5).

## Les vérifications, à `fd8b5c2`

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, puis `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle`, sorti dans un fichier puis lu | 0, « Contrôle : OK », historique git compris (lancé dans la copie relue, en lecture seule) |
| `npm run -s build` | 0 ; 202 sur 202, 13 suites |
| Socle entier, PostgreSQL 16 jetable, port 55044, les deux modes | 965 sur 965, code 0, en deux parts (379 en 1 min 49, 586 en 2 min 14) |
| Navigateur | 305 sur 305, code 0, en deux parts (87, puis 218) |
| Empreinte de `0015-departs.sql` | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Migrations existantes | intactes : sous `jeu/src/base/migrations/`, le diff n'ajoute que 0017 |
| Nettoyage | base arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` effacés |

Mes parts du socle ne sont pas coupées comme celles de l'auteur (364 et 601). Le total est le même.

## Réponses aux six points

**1. La migration 0017.**

- **Les trois écritures permises passent, et aucune autre modification.** Sonde sur base jetable, dans les deux modes :

| Écriture tentée sous le ménage | « roles » | « repli » |
|---|---|---|
| Rouvrir un lien fermé (heure à vide) | refusé par le déclencheur | refusé par le déclencheur |
| Fermer et changer l'échéance d'un même geste | refusé par les droits | refusé par le déclencheur |
| Donner un score, même 0 | refusé par le déclencheur | refusé par le déclencheur |
| Désigner un invité, changer la sorte ou l'empreinte | refusé par les droits | refusé par le déclencheur |
| Fermer en écrivant 1970 dans un autre fuseau | passe (même instant) | passe |
| Retirer l'invité à la main | refusé par les droits | passe (c'est la troisième écriture permise) |
| Effacer une place d'invité (le départ met 1970 depuis une vraie heure) | passe, sous la cloison | passe |
| Effacer le joueur désigné (clé étrangère) | passe | passe |
| **Créer un lien ouvert neuf, avec un score de 3** | refusé par les droits | **passe** |
| **Effacer un lien fermé puis le recréer ouvert, même empreinte** | refusé par les droits | **passe : le lien est rouvert** |
| Changer son module en « cloison », puis rouvrir | refusé | passe |

  - Les deux lignes en gras sont le constat 1.
  - La dernière est la limite générale du mode « repli », déjà écrite au LISEZMOI (ligne 61).
- **L'ancien serveur sur une base qui a 0017 : joué.**
  - J'ai pris le code de `d7bef9d`, posé 0017 et sa ligne dans la table des migrations, puis relancé l'installation de l'ancien code, pour chaque base de test.
  - Le déclencheur reste en place et actif, dans les deux modes.
  - Le socle entier de l'ancien code donne 949 sur 951.
  - Les deux échecs sont un même test, dans les deux modes, sans rapport avec la sonde : `score-defi-emporter.test.ts` fouille les sources et trouve le nom de sa lecture dans le LISEZMOI. `fb49c1b`, premier commit de la plage, le corrige.
  - Le raisonnement de l'auteur est donc confirmé.
- **Les colonnes.** La table a onze colonnes, et le déclencheur les couvre toutes.

**2. Le repli des liens.** Oui.
- `effacerLesLiensOuverts` (`jeu/src/serveur/restauration.ts`, l. 925 à 930) est une seule suppression : les liens de sorte « invite » jamais liés.
- Le défi en cours part par la clé étrangère.
- Le test compare avant et après les liens servis, les scores, et les liens de créateur et de relecture.
- Six contre-épreuves, R1 à R6 : cinq mordent, une non (remarque 1).

**3. Les secrets et le numéro donné comme jeton.** Les deux tests mordent.
- Secrets : la carte lue sur les liens fait tomber le test. Sans le contrôle d'égalité, il tombe encore, sur « la liste ne contient pas… ». Sans la clause ajoutée, il passe. C'est bien elle qui mord.
- Numéro : le filtre de forme du serveur laisse passer les trois formes essayées, qui vont donc jusqu'à l'empreinte. Un serveur qui dit « ouvert » au numéro avec tirets, ou à sa forme en base64url, fait tomber le test.

**4. Les scènes.** Elles jouent ce que le rapport dit.
- Défi en cours : 3 sur 3, score revenu à 1, effacé, puis 2 sur 3 au bilan et à l'annonce, Léa prévenue deux fois.
- Défi fini : Inès rentre sans lien, aucune annonce, aucun miroir, aucun score dans son fichier.
- Lien de relecture : il revient, ni la vérification ni le rejeu ne le voient, l'outil le retire.
- Lien de créateur : fermé, puis effacé par le ménage à l'échéance.
- Thomas, Nina et Hugo : les entrées, les trois paris du miroir et « vu » passent par les routes. Une nuance : remarque 3.
- L'outil de relecture, serveurs arrêtés : rejoué par moi, sur une base installée par `outils/migrer.ts` (17 migrations, mode « repli »), sans serveur. Il fabrique un lien, puis `--retirer` le retire.

**5. Les textes du LISEZMOI.**
- **Repris mot pour mot de Juridique : oui**, pour les textes 2 (pas 3, l. 187), 3 (pas 3, l. 195, et pas 5, l. 223), 4 (registre, l. 228), 5 (relecture, l. 220) et 6 (nombres, l. 212). L'auteur n'y a fait que des ajouts : le nom de la fonction, des renvois, des phrases à la suite.
- **Exacts par rapport au code : pas tous.** Voir les constats 1, 3, 4 et 5.
- **À faire relire par Cohérence et le Vérificateur**, sans que je les réécrive :
  - l. 113, la phrase qui explique « la suite se décide avec le porteur » ;
  - l. 187, les deux phrases ajoutées après le texte de Juridique ;
  - l. 194 et 195, les fins de paragraphe ajoutées ;
  - l. 210, le pas 4 réécrit ;
  - l. 215 à 218, les entrées perdues et le défi en cours ;
  - l. 220, la façon de lancer l'outil ;
  - l. 221, la limite de la carte. Je l'ai recoupée avec `enregistrerLaCarte` et la règle de l'accord à jour : elle est exacte ;
  - l. 223 et 224, la branche sans liste ;
  - l. 25, la ligne de la table, et l. 236, le paragraphe des numéros.

**6. Ce que le rapport ne dit pas.**
- Le déclencheur ne regarde pas les créations (constat 1). Le rapport dit « avant chaque écriture d'un lien ».
- Le LISEZMOI écrit que 0018 est gardé pour l'alerte au porteur. Le rapport écrit que 0018 reste libre (constat 2).
- Le repli efface aussi les liens jamais servis déjà échus, et aucun test ne le fixe (remarque 1).
- La plage compte dix-sept commits. Le rapport en liste seize : `fb49c1b` est celui du tour d'avant.
- Le test de la phrase du registre : je ne l'ai pas trouvé non plus sous `jeu/tests`, `jeu/src` ni `jeu/outils`.

## Les contre-épreuves

25 jouées, chacune seule, sur une copie de sonde. Après chacune, le fichier est rendu à l'identique, comparé octet par octet. « 2 » veut dire les deux modes.

| Garde cassée | Échecs | Tests qui tombent |
|---|---|---|
| **Déclencheur.** T1 : pas de déclencheur | 2 | le sens unique |
| T2 : sans la clause de l'heure | 2 | le sens unique |
| T3 : sans la clause du score | 2 | le sens unique |
| T4 : l'invité vers vide refusé | 1, « repli » seul | le sens unique (comme l'auteur le dit) |
| T5 : sans la clause des autres colonnes | 1, « repli » seul | le sens unique (en « roles », les droits refusent déjà) |
| T6 : 1970 accepté aussi depuis une vraie heure | 2 | le sens unique |
| T7 : toute heure acceptée depuis vide | 2 | le sens unique |
| T8 : la garde refuse à tous les modules | 20 | presque tout |
| **Repli.** R1 : sans regarder la sorte | 4 | le repli, puis le numéro comme jeton |
| R2 : efface aussi les liens servis | 4 | les mêmes |
| R3 : ferme au lieu d'effacer | 2 | le repli |
| R4 : sans la garde du module | 2 | le repli |
| R5 : efface aussi les scores | 4 | le repli, puis le numéro |
| **R6 : épargne les liens jamais servis déjà échus** | **0** | aucun (remarque 1) |
| **Secrets.** S1 : la carte lue sur les liens | 6 | le test des secrets, et les scènes d'Olga |
| S2 : S1, sans le contrôle d'égalité | 6 | les mêmes ; le test des secrets tombe sur « la liste ne contient pas… » |
| S3 : S2, sans la clause ajoutée | 4 | les scènes d'Olga seules ; le test des secrets passe |
| **Numéro.** N1 : « ouvert » pour un numéro avec tirets | 2 | le numéro comme jeton |
| N2 : « ouvert » pour sa forme en base64url | 2 | le même |
| **Scènes.** V1 : le rejeu efface tous les scores | 4 | Thomas, Nina, Hugo ; puis la relecture |
| V2 : il n'en efface aucun | 6 | Thomas, Nina, Hugo ; défi en cours ; défi fini |
| E1 : il épargne le score d'une invitée pas entrée | 4 | défi en cours ; défi fini |
| C1 : il ne ferme que les liens d'invitation | 2 | lien de créateur |
| C2 : le ménage n'efface plus un lien de créateur servi | 2 | lien de créateur |
| D1 : l'outil ne retire pas le lien de relecture | 2 | lien de relecture |

T5 à T8, R5, R6 et N2 ne sont pas dans la liste de l'auteur.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Le déclencheur ne regarde pas les créations : en mode « repli », le ménage peut rouvrir un lien.**
- Lieu : `jeu/src/base/migrations/0017-sens-unique-des-liens.sql`, l. 44 (`BEFORE UPDATE`), et son commentaire l. 13 (« avant chaque écriture d'un lien »).
- Ce qui ne va pas :
  - En « repli », la règle du ménage vaut pour toute écriture, création comprise (`0002-cloisonnement.sql`, l. 352).
  - Le ménage peut donc créer un lien ouvert avec un score.
  - Il peut aussi effacer un lien fermé et le recréer ouvert, avec la même empreinte. Qui en garde l'adresse lirait de nouveau les trois réponses de l'invitant.
  - C'est le scénario même que la migration veut fermer.
- Preuve : les deux lignes en gras du tableau du point 1, jouées. En « roles », les droits refusent (`42501`).
- Les textes en disent plus que le code :
  - la migration, l. 13 ;
  - le LISEZMOI, l. 25 (« toute écriture d'un lien autre que ») et l. 187 (« n'accepte sur un lien que deux écritures », « dans les deux modes ») ;
  - `jeu/src/base/roles.ts`, l. 137 à 139 ;
  - le rapport.
- Aucun code actuel du ménage ne crée de lien : les seules créations sont dans `routes/cercles.ts`, `routes/entree.ts`, les outils du porteur et la démonstration.
- Correction proposée : le déclencheur `BEFORE INSERT OR UPDATE`, qui refuse sous le ménage toute création. Une ligne au test, et la contre-épreuve.
- Où l'écrire : dans le fichier 0017 lui-même si aucune base ne l'a jouée, ce que la branche non fusionnée laisse penser. Sinon, dans une migration nouvelle. Au choix de Back-end et du gardien des numéros.
- À défaut : écrire la limite dans la migration et au LISEZMOI, et retirer « toute écriture ».

**2. Le numéro 0018 : le LISEZMOI et le rapport se contredisent.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 236 : « **0018 est gardé pour l'alerte au porteur**, qui viendra plus tard ». Le rapport : « Le numéro 0018 reste libre ».
- Cette phrase est nouvelle dans ce tour. Je n'ai pas cherché sa source dans `docs/`, qui m'est interdit.
- Correction proposée : le coordinateur dit laquelle des deux vaut, et l'autre est alignée. Le constat 1 peut demander ce numéro.

**3. Le pas 5 nomme deux cas plus larges que ce que le code fait.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 218 : « un défi en cours à l'heure de la copie, fini, entré et annoncé depuis ».
  - Le score ne repart de 0 que si la base perdue ne l'avait plus : l'annonce **lue** depuis, ou effacé par le ménage, une arrivée qui ne s'annonce pas, un départ.
  - Annoncé sans être lu, le score est dans la liste, le rejeu le garde (`restauration.ts`, l. 810 et 811), et rien n'est faux.
  - La scène jouée est bien celle de l'annonce lue.
  - Correction proposée : « fini, entré, et dont l'annonce a été lue depuis ».
- Lieu : l. 216 : « celle qui avait accepté la carte par ce lien avant la copie sans finir son défi ».
  - Le cas de la scène (Nadia) est : la carte acceptée avant la copie, la **première réponse** après.
  - Avec une première réponse avant la copie, le lien est déjà lié, et c'est la ligne 217 qui vaut.
  - Correction proposée : « sans y avoir encore répondu, et qui y a répondu depuis ».

**4. Le pas 4 peut faire arrêter à tort après la carte.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 210 : « On fait ce geste […] puis on vérifie de nouveau. […] ou si `ok` reste faux, on s'arrête ».
- Le scénario, lu dans le code et le LISEZMOI, non joué :
  - seule la carte manque, et `carteEnService` est faux ;
  - on range la carte ;
  - la seconde vérification compte alors les marques de la carte qui manquent (`refusPasRetablis`), que la première ne comptait pas (l. 207 le dit) ;
  - `ok` reste faux, et le texte dit de s'arrêter ;
  - or le geste attendu est le rejeu des choix.
- Correction proposée : « on recommence tant que la vérification nomme un geste du pas 3 pas encore fait ; si `ok` reste faux après eux tous, on s'arrête ».

**5. « Le repli » ne dit plus lequel, depuis qu'il y en a deux.**
- Lieu : `jeu/src/base/LISEZMOI.md`, l. 194 (« **Le repli, une décision du porteur…** », « le repli ne sert pas ») et l. 224 (« si le porteur ne décide pas le repli »). Les deux parlent de « tout déconnecter ».
- Lieu : l. 223. Après « sans ce repli : … », la phrase enchaîne « les annonces lues depuis reviennent […] ; les refus posés depuis la copie sont perdus ». On lit que ces pertes dépendent du repli des liens. Elles valent avec comme sans lui.
- Correction proposée : nommer chaque fois « le repli "tout déconnecter" » ; à la ligne 223, mettre les pertes communes avant l'alternative.

### Remarques

1. **Le repli efface aussi les liens jamais servis déjà échus.**
   - Le commentaire du code le dit (« ouverts ou échus »). Le texte de Juridique et le LISEZMOI disent « encore ouverts ».
   - Aucun test ne fixe l'un ou l'autre : R6 passe.
   - Sans danger : un lien échu ne s'ouvre plus, et le ménage l'efface.
   - Mais le nombre noté au registre compte ces liens. À dire en une phrase, ou à fixer par une ligne de test.
2. **« Que deux écritures »** (l. 187, texte de Juridique repris mot pour mot). La base en accepte une troisième, que l'auteur ajoute juste après, et l'effacement d'un lien, que le ménage fait chaque jour. À faire accorder par Juridique ou Cohérence. Par exemple : « ne laisse modifier sur un lien que… ».
3. **« Entièrement par le serveur »** (rapport, scène de Thomas, Nina et Hugo). Les comptes, les cercles et les réponses d'entrée de Thomas sont posés par les aides du test. Les entrées par lien, le miroir et la lecture passent par les routes. Le titre du test est juste ; le mot du rapport est un peu large.
4. **« Passé ce délai, elle demande un autre lien »** (l. 217) et **« elle repart de "Créer mon cercle" »** (l. 216). Aucune scène ne les joue. L'auteur le dit pour la seconde.
5. **`effacerLesLiensOuverts` n'a pas d'autre garde que le module.** Elle efface toutes les invitations en attente, même hors d'une restauration, même quand la liste des liens existe. Aucun outil ne l'appelle encore. À retenir pour l'outil de restauration : il ne la proposera que dans la branche sans liste.
6. **La liste des colonnes du déclencheur est écrite à la main.** Une colonne ajoutée plus tard à la table serait libre pour le ménage en « repli ». Une ligne de test qui compare la liste aux colonnes de la table le verrait.
7. **Avec le repli des liens**, la personne dont l'entrée est perdue voit un lien inconnu, pas « déjà servi ». Les lignes 215 et 216 ne décrivent que le rejeu. Détail.
8. **L'ordre des tests compte**, et l'auteur le dit. Trois contre-épreuves font tomber un test voisin par l'état partagé (R1, R2, R5 et le numéro ; V1 et la relecture). Sans conséquence, mais un échec se lira deux fois.

## Migration : oui, 0017

`jeu/src/base/migrations/0017-sens-unique-des-liens.sql`, seule migration ajoutée ; aucune autre n'est changée. Le constat 1, s'il est retenu, change ce fichier ou demande le numéro suivant. Le constat 2 dit que ce numéro n'est pas clair.

## Limites

- **Les dix-sept commits un par un** : non rejoués. Seul l'état final a tourné.
- **Un écart avec la consigne.** Le contrôle lancé sur ma copie de sonde, sans git, ne lit pas l'historique. Je l'ai donc relancé dans la copie relue, après avoir vérifié qu'il n'écrit rien. Résultat 0, arbre inchangé.
- **L'ancien serveur** : j'ai joué son installation, son ménage et tout son socle sur une base qui a 0017. Je n'ai pas joué un ancien et un nouveau serveur tournant en même temps sur la même base.
- **Le test « accepter la carte » pour un numéro** : je n'ai cassé que la route du lien (N1, N2), pas celle de la carte.
- **Le constat 4** : lu, non joué.
- **Rien chez l'hébergeur**, rien sur un vrai iPhone. La commande `scalingo … run node outils/lien-relecture.ts --retirer` n'est pas essayée ; l'outil seul l'est.
- **`docs/`** : je n'y ai lu que les quatre rapports demandés. Je n'ai donc pas recoupé les renvois aux décisions (D-071, D-102, D-120) ni la source de « l'alerte au porteur ».
- **D'autres processus tournent sur la machine** : une autre revue, sur le port 55045. Ils ne sont pas à moi et je n'y ai pas touché.
- **Second regard, pas regard indépendant.**

Mes sorties de travail sont dans `(scratchpad de la session) rev44/`. Les fichiers à ouvrir en premier :
- `(scratchpad de la session) rev44/sonde-declencheur.txt`
- `(scratchpad de la session) rev44/mut-T.txt`
- `(scratchpad de la session) rev44/mut-R.txt`
- `(scratchpad de la session) rev44/mut-S.txt`
- `(scratchpad de la session) rev44/ancien-socle-2.txt`
