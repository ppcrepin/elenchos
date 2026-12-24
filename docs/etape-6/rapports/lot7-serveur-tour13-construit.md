# Lot 7 serveur, treizième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Point de départ : `ce31cf2`, la revue du douzième tour (`docs/etape-6/rapports/lot7-serveur-tour12-revue-code.md`).
Six commits, un par point, rien de poussé ni de fusionné. Les remarques 1, 5, 6 et 7 ne sont pas traitées, comme demandé.

## Les commits

| Commit | Point | Fichiers |
|---|---|---|
| `3691f42` | Constat 1 : le commentaire de la migration de l'alerte | `jeu/src/base/migrations/0018-alerte-au-porteur.sql` |
| `0a20b99` | Constat 2 : « le compte est lu avant la marque » | `jeu/tests/socle/alerte.test.ts` |
| `568da5d` | Remarque 2 : la connexion jetée après une erreur | `jeu/tests/socle/alerte.test.ts` |
| `38fd516` | Remarque 4 : « alerte sans envoyeur » | `jeu/src/serveur/alerte.ts`, `jeu/src/serveur/journal.ts`, les deux tests de l'alerte |
| `837e395` | Constat 3 : le branchement au démarrage | `jeu/tests/socle/alerte-sans-base.test.ts` |
| `03f8c13` | Remarque 3 : les commentaires de l'alerte | `jeu/src/serveur/alerte.ts` |

Le script de vérification passe sur chacun des six commits, pris seul : les deux tsc, le contrôle et le build.
Le build compte 209 tests jusqu'à `38fd516`, puis 210.

## Les points

### 1. Constat 1 : le commentaire de la migration (`3691f42`)

L'ancien texte disait : « Le verrou est celui du ménage, repris tel quel […] par une seule requête ». C'était faux.

Le nouveau texte, lignes 5 à 9 :

> Le verrou suit celui du ménage : une ligne de `tache_du_jour`, prise avant l'envoi, dans une courte transaction qui attend la fin d'un ménage en cours, 4 secondes au plus (`poserLaMarque`), et seulement s'il n'y a ce jour-là ni ménage réussi ni marque de l'alerte.

C'est la phrase de la revue, avec deux changements :
- j'ai ajouté « 4 secondes au plus », que le brief demande et que la phrase de la revue n'avait pas ;
- « repris tel quel » devient « suit » : la marque n'est plus prise comme celle du ménage.

Rien d'autre ne change : ni la table, ni les droits, ni le contrôle.
L'empreinte de la migration des départs est la même avant et après.

Contre-épreuve : aucune. Le changement ne porte que sur un commentaire.

### 2. Constat 2 : le compte est lu avant la marque (`0a20b99`)

Nouveau test, joué dans les deux modes : « le compte et ses appareils sont lus avant la marque ».

Le montage :
- le module de l'envoi ne répond pas : un groupe de connexions commuté refuse tout, avec `ECONNREFUSED` ;
- celui du ménage répond ;
- l'alerte passe par le planificateur, le 3 novembre 2026.

Ce que le test attend :
- à 9h, une ligne `{ evenement: 'alerte', erreur: 'ECONNREFUSED' }`, aucune marque, et rien n'est envoyé ;
- à 9h15, le module de l'envoi revenu, l'alerte part vers l'appareil du porteur, et la marque est posée.

Contre-épreuve Q6 : poser la marque avant de lire le compte. Le test tombe dans les deux modes, sur « aucune marque : la lecture a échoué avant ». Le fichier est ensuite remis à l'identique.

### 3. Constat 3 : le branchement de l'alerte au démarrage (`837e395`)

**La méthode choisie : lire `principal.ts`.** Le dépôt teste déjà ainsi :
- `alerte-sans-base.test.ts` lit le commentaire de `typeErreur` dans `journal.ts` ;
- `porte-web-sans-base.test.ts` lit l'outil des clés et la page.

**Pourquoi pas un vrai démarrage**, comme `coupure.test.ts` ? En local, le serveur n'a jamais d'envoyeur d'Apple : il faut être en ligne pour en avoir un. Un démarrage ne verrait donc pas l'alerte branchée sans cet envoyeur, et P2 passerait.

Ce que le test vérifie :
- les arguments de `creerAlerte`, comparés un par un à la liste attendue, commentaires retirés et blancs réduits :
  - les groupes de connexions de l'envoi et du ménage ;
  - `creeLe: config.alertePorteur` ;
  - l'envoyeur ;
  - le journal ;
  - la porte web, sous `config.voieWeb && envoyeurWeb` ;
- l'appel au planificateur, qui reçoit `alerte: alerte.verifier`, le même envoyeur et la même porte web, mot pour mot ;
- l'envoyeur : celui d'Apple, `creerEnvoyeurApns`, le seul nommé ainsi dans le fichier, jamais réaffecté ;
- l'import de `creerAlerte`.

Le test est dans `alerte-sans-base.test.ts`. Il est donc aussi joué au build : 210 tests au lieu de 209.

Quatre contre-épreuves, qui font toutes tomber le test. Le fichier est remis à l'identique après chacune.

| Contre-épreuve | Ce qui change | Ce qui casse |
|---|---|---|
| P1 | `alerte: alerte.verifier` retiré du planificateur | le test, sur « le planificateur reçoit « alerte: alerte.verifier » » |
| P2 | `envoyeur: null` passé à l'alerte | la liste des arguments de l'alerte |
| En plus | la porte web retirée de l'alerte | la même liste |
| En plus | `creeLe: null` | la même liste |

### 4. Remarque 2 : la connexion jetée après une erreur (`568da5d`)

Le cas « plus de 4 s » tourne désormais avec un groupe d'une seule connexion du ménage, comme dans `principal.ts`.

Après l'erreur `55P03`, un ménage passe par ce même groupe, le 28 novembre 2026. Le test attend :
- un bilan ;
- la ligne `menage` de ce jour-là.

Le groupe est fermé à la fin du test.

Contre-épreuve Q7 : rendre la connexion au lieu de la jeter. Le test tombe dans les deux modes, avec `25P02`, « current transaction is aborted » : le ménage suivant échoue. Le fichier est remis à l'identique.

### 5. Remarque 4 : un serveur sans envoyeur (`38fd516`)

Avant, un serveur sans envoyeur d'Apple et sans porte web écrivait « alerte sans appareil » dans le journal. Il écrit maintenant `{ evenement: 'alerte', detail: 'alerte sans envoyeur' }`, comme le dit déjà l'essai.

- La ligne ne porte qu'un nom, jamais une valeur.
- Le mot s'ajoute à la liste fermée du journal, avec son commentaire.
- La règle « un nom, jamais une valeur » tient toujours.

Les tests suivent :
- le test du journal, dans `alerte-sans-base.test.ts`, contient le nouveau mot ;
- dans `alerte.test.ts`, le cas « sans envoyeur » attend « alerte sans envoyeur ».

Un cas s'ajoute pour que « alerte sans appareil » reste tenu : un compte inventé, avec envoyeur mais sans aucun appareil. Il attend « alerte sans appareil », et rien n'est envoyé.

Deux contre-épreuves. Les fichiers sont remis à l'identique après chacune.
- Retirer la nouvelle branche : le test tombe dans les deux modes, la ligne redevenant « alerte sans appareil ».
- Retirer le mot de la liste fermée : le test du journal tombe.

### 6. Remarque 3 : la fausse alerte rare (`03f8c13`)

Aucun code ne change : ce sont deux commentaires de `jeu/src/serveur/alerte.ts`.

**Le constat.** « Si le ménage réussit, rien ne part » ne vaut que pour un ménage déjà commencé quand l'alerte pose sa marque.

Un ménage commencé après peut encore réussir ce jour-là, alors que l'alerte est déjà partie. Ce ménage peut tourner :
- sur ce serveur : le ménage retente un quart d'heure plus tard, et la marque de l'alerte ne l'arrête pas ;
- sur un autre serveur.

Cette fausse alerte reste rare, et c'est le choix de 9h qui la rend rare. Le ménage du jour peut tourner dès 4 heures du matin. À 9h, il n'a toujours pas réussi.

**Les commentaires corrigés :**
- en tête du fichier, au point « la marque » ;
- au-dessus de `poserLaMarque` : la phrase « s'il réussit, elle est là, et rien ne part » y est maintenant bornée.

La migration ne contredit pas ce constat : je ne l'ai pas changée pour ce point.

## Migration : oui

Seul le commentaire de la migration de l'alerte au porteur change (point 1).
- Son effet sur la base est le même : seul son texte change, donc aussi son empreinte.
- C'est permis tant qu'aucune base ne l'a jouée : le fichier n'existe que sur cette branche.

Aucune nouvelle migration. L'empreinte de la migration des départs n'a pas bougé : `a7e0ce33…41e8ea11`.

## Le LISEZMOI

Aucune ligne n'est touchée. Aucune de ses phrases n'est devenue fausse :
- sa ligne sur la migration de l'alerte ne dit rien de la manière dont la marque est prise ;
- il ne cite pas les mots du journal.

Aucun fichier partagé n'est touché.

## Les vérifications de fin, sur `03f8c13`

| Vérification | Résultat |
|---|---|
| tsc, les deux configurations | OK |
| Contrôle | OK. Sortie écrite dans `lot7-ctl13.txt`, puis lue : « Contrôle : OK (types, secrets…, textes) » |
| Build | 210 sur 210 |
| Interface | 43 sur 43 |
| Règles | 105 sur 105 |
| Socle, les deux modes, en deux parts | 408 puis 604 : 1012 sur 1012 |
| Navigateur, en deux parts | 140 puis 165 : 305 sur 305 |
| Empreinte de la migration des départs | identique |

Le socle compte 3 tests de plus qu'au douzième tour : celui du constat 2, dans les deux modes, et celui du constat 3. La remarque 2 et la remarque 4 complètent des tests existants.

Ce tour-ci, le test du navigateur qui échouait parfois (« le joueur inscrit ») est passé.

La base jetable :
- elle a tourné au premier plan, sur le port 55107 ;
- elle est arrêtée et effacée ;
- aucun processus détaché ;
- je n'ai touché à aucun processus qui n'était pas à moi.

## Limites

- **Le constat 3 lit le fichier sans le jouer.** Le test tient ce que `principal.ts` passe, mot pour mot.
  - Une réécriture équivalente le ferait tomber à tort, par exemple `envoyeur: envoyeur` ou un autre ordre. Il faudrait alors le mettre à jour.
  - Il ne joue pas un vrai démarrage en ligne : en local, aucun envoyeur d'Apple n'existe.
  - Le comportement de l'alerte, avec ses envoyeurs, reste tenu par `alerte.test.ts`.
- **La remarque 2 est tenue avec un groupe d'une seule connexion**, comme celui du ménage dans `principal.ts`. Avec un groupe plus grand, une connexion abîmée pourrait ne pas être reprise, et le test ne la verrait pas. C'est pour cela qu'il en fixe une seule.
- **La fausse alerte rare de la remarque 3 reste possible**, seulement mieux décrite. Aucune règle ne la ferme ; la fermer serait un nouveau choix, pas une correction.
- **Les contre-épreuves sont faites une à une.** Je n'ai pas cherché d'autres mutations que celles nommées ici.
