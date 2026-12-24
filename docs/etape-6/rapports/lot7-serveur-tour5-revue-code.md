<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, cinquième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `d9a91ab` (exclu) à `272bd16`, sept commits. Rien n'a été commité ni poussé. La copie est propre sur `272bd16` ; seul reste le lien `jeu/node_modules`, non suivi.

## Verdict

**OK avec corrections.** Les quatre gardes du dernier geste tiennent, chacune avec un test qui mord. `carteRefusee` suit le filtre des messages dans les quatre cas. La migration 0015 n'a pas bougé. Rien ne bloque la fusion : aucun outil n'appelle encore le dernier geste.

Six corrections restent. Les trois premières sont à faire avant que l'outil de restauration existe.

1. Trois erreurs de bonne foi sur les listes effacent encore un cercle en service, et le passage à blanc ne permet pas de les voir.
2. La coupure du jeu ne survit pas à la restauration : le pas 0 du LISEZMOI promet ce que la base ne tient pas.
3. La vérification du geste 4 ne montre plus un cercle revenu vide ; le rapport de l'auteur dit le contraire.
4. En 6.4, un des trois signes n'est pas celui que le serveur écrit.
5. Le contrat dit encore deux fois une borne inexacte (2.7, et « au plus 7 jours »).
6. Le LISEZMOI ne se suit pas sans développeur.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, dans un fichier | 0 (« Contrôle : OK ») |
| `npm run -s build`, sans variable | 0 ; 202 tests sur 202, 13 suites |
| `npm run -s build`, avec `IGNORER_HORAIRES=oui` | 0 ; 202 sur 202 |
| `npm run -s test:socle`, PostgreSQL 16 jetable, port 55015 | 853 sur 853, 121 suites, 0 échec, 247 secondes |
| Nettoyage | base arrêtée, dossier effacé, aucun processus restant, fichiers de sonde retirés |

- Les deux modes tournent dans la même commande : chaque suite avec base se joue en « roles », puis en « repli ».
- Mes chiffres sont ceux de l'auteur : 853 et 202.
- Le socle a tourné comme tâche de fond de l'outil, suivie jusqu'à sa fin.
- Seul l'état final a tourné, pas les sept commits un par un.

## Les contre-épreuves

Chacune casse le code, lance les tests visés dans les deux modes, puis rend le fichier à l'identique.

| Sujet | Mutation | Résultat |
|---|---|---|
| Restauration | la garde du module ne lève plus | détectée : le test « sous le seul module du ménage » échoue, 2 modes |
| Restauration | la liste vide n'est plus refusée | détectée : le test de la liste vide échoue, 2 modes |
| Restauration | la comparaison avec la liste confirmée est retirée | détectée : le test de la liste confirmée échoue, 2 modes |
| Restauration | la condition « habité dans la copie » est retirée | détectée : le test des cercles habités et celui de la liste vide échouent, 2 modes |
| Restauration | la condition « absent de la liste en service » est retirée | détectée, mais par le seul test d'Eve et Quentin (voir remarques) |
| `carteRefusee` | calculé sur la marque seule | détectée : « quatre cas » échoue (Xena), 2 modes |
| `carteRefusee` | calculé sur l'accord seul | détectée : « quatre cas » échoue (Yann), 2 modes |
| Marque | sans `ON CONFLICT` | détectée : 4 échecs, dont le test des appels simultanés |
| Marque | sans le verrou « carte: » | détectée : le test de l'accord donné au même instant échoue, 2 modes |
| Message d'arrivée | sans le filtre d'Apple | détectée : 6 échecs (Apple, Eva, Noe ; 2 modes) |
| Message d'arrivée | sans le filtre du web | détectée : 6 échecs (web, Eva, Noe ; 2 modes) |

Cinq sondes du relecteur, sur une base inventée, dans les deux modes, retirées ensuite :

| Sonde | Ce qui arrive |
|---|---|
| Liste « en service » tronquée d'un seul numéro | le cercle manquant, vide et en service, est visé puis effacé |
| Les deux listes échangées | un cercle déjà vide dans la copie, encore en service, est visé puis effacé |
| Numéros collés avec une espace, des guillemets, des accolades, ou sans tirets | plus rien ne correspond ; le cercle vide en service est visé |
| Le geste lancé sur une base non restaurée | il tourne, et vise le cercle vide absent de la liste |
| Cercles habités lus après les rejeux | rien n'est visé ; le cercle disparu reste, vide ; le passage à blanc du geste 4 ne rend rien |

## Réponses aux sept points

**1. Le dernier geste de la restauration.**

- **Les quatre gardes tiennent.** Chacune a son test et sa contre-épreuve mord. Sous les cinq autres modules, les deux lectures et les deux temps lèvent une erreur. La garde lit `module_courant()`, la fonction des règles elles-mêmes.
- **Une suite de gestes de bonne foi efface encore un cercle en service.** J'en ai reproduit trois : constat 1.
  - Le point commun : la liste « en service » est non vide, mais fausse.
  - Le cercle effacé à tort est toujours un cercle vide, gardé par l'interrupteur éteint. Aucune place de joueur ne part.
  - La garde « habité dans la copie » ne protège que les cercles déjà vides dans la copie. Un cercle vidé par « Quitter » après la copie reste exposé.
  - Le passage à blanc montre bien le cercle. Mais il montre des numéros tirés au hasard : l'opérateur n'a rien à quoi les comparer.
- **Les cas sûrs, vérifiés par le raisonnement et par les sondes :**
  - le geste 1 sauté : liste vide, refusée ;
  - la liste « en service » lue après la restauration : rien n'est visé ;
  - une vieille liste « en service » : sur-ensemble, rien d'effacé à tort ;
  - les cercles habités lus sur la base perdue, ou après les rejeux : rien n'est visé ;
  - des rejeux partiels : moins de cercles vides, rien d'effacé à tort ;
  - un cercle créé entre le passage à blanc et l'effacement : il n'est dans aucune liste de la copie, donc jamais visé ;
  - une entrée dans un cercle visé au même instant : le geste recalcule, verrouille, puis n'efface que si le cercle est encore vide.
- **Le LISEZMOI ne se suit pas sans développeur.** Il le dit lui-même : l'outil n'existe pas. Les étapes ambiguës sont au constat 6.
- **La limite « Atelier revient vide » est juste, mais pas sans suite.**
  - Juste : lue après les rejeux, la liste des cercles habités ne contient plus aucun cercle vide. Le geste ne vise alors rien du tout, pas seulement « Atelier ».
  - Sans danger pour les cercles en service : rien n'est effacé à tort.
  - Mais le rapport dit « la vérification du geste 4 le montre ». C'est faux depuis `272bd16` : la vérification ne regarde plus que les cercles de la liste 2. Reproduit : constat 3.
  - Le cercle revenu garde son histoire, alors qu'un « Tout effacer » l'avait effacé. Rien ne l'efface ensuite : l'interrupteur est éteint.

**2. `carteRefusee`.**

- **Il suit le filtre dans tous les cas.** Le test compare, pour quatre joueurs, la route, la règle attendue et `cloison_carte_refusee` appelée sous le module de l'envoi au même instant. Les deux moitiés de la règle sont les mêmes requêtes, avec la même borne d'heure.
- **Entre les deux lectures du calcul**, un accord validé donne « faux », ce qui est juste. Aucun enchaînement ne donne « vrai » à tort.
- **Il ne lit que les lignes du joueur** : sa marque et ses accords, par son numéro de session, sous le module du jeu. La troisième table lue est la carte d'accord, un contenu public.
- **Le champ facultatif ne trompe pas.** Un ancien serveur ne l'envoie pas et ne retient aucun message : « faux » est exact. L'écran actuel ne contrôle pas la liste des clés des Réglages : une clé de plus ne le casse pas.
- **La route de la marque supporte les appels répétés et simultanés.** Trois appels à la fois puis un quatrième : une seule ligne, `{ note: true }` chaque fois. Sans `ON CONFLICT`, ou sans le verrou, un test échoue.
- L'écran n'envoie pas encore la marque et ne lit pas encore le champ. Vérifié dans `public/`.

**3. Les phrases du contrat.**

- **2.3, la phrase technique** : exacte, comparée au geste `carte`. Deux réserves de forme :
  - « quand `cercle` n'est pas null, elle répond `introuvable` » : sans session, elle répond d'abord `non_connecte` ;
  - le cas « `cercle` non null » n'a aucun test pour l'objet `carte`.
- **2.3, la phrase de Juridique sur l'annonce** : identique à sa citation, au caractère près, comparée par programme. L'ancienne phrase a disparu. La note du porteur la suit.
- **2.4** : « au plus tard 7 jours après la liaison du lien ». La liaison est bien `lie_le`, écrit à la première réponse du défi. Le ménage et les règles de lecture comptent depuis lui.
- **« Au plus 7 jours » n'est pas exact au mot près** (2.3 et 2.4). Le score part au premier ménage qui suit le septième jour, à 4h. L'annonce peut donc vivre 7 jours et presque 24 heures. Plus si le ménage échoue ou si le jeu est coupé.
- **2.12** : exact. Deux réserves :
  - « `{ note: true }` à chaque fois » n'est vrai que tant que l'accord n'est pas à jour ; ensuite, `introuvable` ;
  - « l'écran ne montre… il renvoie la marque » décrit un écran pas encore construit.
- **2.7 : confirmé.** La phrase exacte, ligne 320 :
  > et toujours dans `Etat.annonces`, avec son cercle, à l'écran, avec le score (texte de D-011, `AnnonceArrivee.texte`), jusqu'à `POST /api/vu { objet: 'annonces' }`, qui efface aussi le score en base (2.4).

**4. 6.4 de `DECISIONS-TECHNIQUES.md`.** J'ai fait écrire les lignes par le journal du serveur lui-même.

| Signe écrit en 6.4 | Ce que le serveur écrit | Verdict |
|---|---|---|
| `{"evenement":"erreur","detail":"envoi interrompu","erreur":"42501"}` | `{"evenement":"erreur","erreur":"42501","detail":"envoi interrompu"}` | **faux, l'ordre des champs est inversé** |
| `"route":"POST /api/cercle/quitter","statut":500` | `{"evenement":"erreur","route":"POST /api/cercle/quitter","statut":500,…,"erreur":"42501"}` | exact |
| `{"evenement":"effacement","erreur":"42501"}` | identique | exact |
| `{"evenement":"menage","erreur":"42501"}` | identique | exact |

- Une recherche du premier signe, copié tel quel, ne trouve rien au journal.
- « Le ménage en échec, chaque jour » : il est retenté tous les quarts d'heure, de 4h à 17h30. La ligne revient donc des dizaines de fois par jour.
- La phrase sur l'ancien serveur seul est exacte.

**5. Les tests d'arrivée.** Ils sont indépendants.

- Chacun des quatre passe seul, dans les deux modes. Les deux tests des Réglages aussi.
- Chacun a ses propres invitants, cercles et invités, et ne lit que ses messages.
- Deux liens restent, sans effet aujourd'hui :
  - le journal est commun, et trois tests vérifient qu'il ne contient aucun « envoi interrompu » : un échec d'envoi dans un test ferait échouer les suivants ;
  - le test de Noe ne règle pas l'horloge, à l'inverse de ce que dit le rapport ; il n'en a pas besoin.
- Les tests d'Eva et de Noe n'ont pas de témoin positif à eux. Les mutations les font quand même échouer.

**6. La migration 0015.** Elle n'a pas bougé. Son SHA-256 est `a7e0ce33…41e8ea11`, le même à `d9a91ab`, à `272bd16` et sur le disque. Tout le dossier des migrations est identique aux deux commits.

**7. Ce que l'auteur n'a pas vu** : les constats 1 à 4.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Une liste « en service » fausse mais non vide efface encore un cercle en service.**
- Lieu : `jeu/src/serveur/restauration.ts`, `cerclesVises` et la fonction `en` ; `jeu/src/base/LISEZMOI.md`, geste 3.
- Ce qui arrive, reproduit dans les deux modes :
  - une liste tronquée d'un numéro fait effacer ce cercle, s'il est vide et habité dans la copie ;
  - les deux listes échangées font effacer un cercle déjà vide dans la copie, celui que la quatrième garde devait protéger ;
  - des numéros mal collés (espace, guillemets, accolades, sans tirets) ne correspondent plus à rien, sans erreur.
- Le passage à blanc ne l'arrête pas : « on les relit » ne dit pas contre quoi.
- Le geste tourne aussi sur une base qui n'a pas été restaurée.
- Correction proposée :
  - refuser tout numéro qui n'a pas la forme d'un identifiant ;
  - faire rendre par chaque lecture une liste étiquetée (sa sorte, son nombre, son empreinte), et n'accepter que cela : l'échange et la troncature deviennent impossibles ;
  - refuser, sauf demande expresse, si un cercle encore habité après les rejeux est absent de la liste « en service » : c'est le signe d'une liste fausse ;
  - faire rendre au passage à blanc des nombres qu'un humain peut juger : cercles de la copie, cercles en service, cercles visés ;
  - un test par cas.

**2. La coupure du jeu ne survit pas à la restauration.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 0 ; en-tête de `restauration.ts` ; `jeu/CONTRAT.md`, partie 13 ; migration 0013.
- L'état « coupé » est une ligne de la base. La restauration remplace toute la base, cette ligne comprise.
- La copie a été prise jeu ouvert. Dès le geste 2, le jeu se rouvre donc tout seul, en dix secondes.
- Entre la restauration et les rejeux, les joueurs effacés existent de nouveau. Ils peuvent se connecter. Le message de 18h peut leur partir. Le ménage peut tourner.
- L'empreinte du lien revient aussi à celle de la copie. Un lien refait depuis ne marche plus.
- Aucun effacement à tort n'en découle : le dernier geste recalcule et verrouille. Mais « le laisser coupé jusqu'après le geste 4 » est faux.
- Lu dans le code et le contrat, non rejoué.
- Correction proposée : arrêter les serveurs pendant toute l'opération, ou recouper aussitôt après la restauration, avant tout rejeu. Dire que le lien de la copie est celui qui vaut. Ajouter un pas « rouvrir le jeu » après le geste 4.

**3. La vérification du geste 4 ne voit plus un cercle revenu vide.**
- Lieu : `jeu/src/base/LISEZMOI.md`, geste 4 (commit `272bd16`) ; rapport de l'auteur, « Une limite ».
- Si les cercles habités sont lus après les rejeux, le dernier geste ne vise rien. Les cercles disparus reviennent, vides, avec leur histoire.
- Le geste 4 ne cherche que les cercles présents dans la liste 2. Il ne rend donc rien, et l'opérateur croit que tout est fait.
- Reproduit dans les deux modes.
- Correction proposée : lire au geste 2 deux listes, les cercles habités et les cercles déjà vides dans la copie. Au geste 4, tout cercle vide absent de la liste « en service » doit être dans la liste des « déjà vides » ; sinon, le dire.

**4. En 6.4, le signe de l'envoi interrompu n'est pas celui du journal.**
- Lieu : `jeu/DECISIONS-TECHNIQUES.md`, 6.4 ; `jeu/src/serveur/journal.ts`, `assainir`.
- Le journal écrit toujours `erreur` avant `detail`. La ligne de 6.4 les inverse.
- « Chaque jour », pour le ménage, se lit comme une ligne par jour : il y en a une tous les quarts d'heure.
- Correction proposée : écrire `{"evenement":"erreur","erreur":"42501","detail":"envoi interrompu"}`, et « tous les quarts d'heure, de 4h à 17h30 ».
- La note de mise en ligne n'est toujours pas touchée dans cette branche. Le constat 4 du quatrième tour n'est donc corrigé qu'à moitié.

**5. Deux bornes inexactes dans le contrat.**
- Lieu : `jeu/CONTRAT.md`, 2.7 (ligne 320), 2.3 et 2.4.
- 2.7 dit « jusqu'à `POST /api/vu` », sans borne. Correction proposée : ajouter « , au plus 7 jours après la liaison du lien (2.4) ».
- « Au plus 7 jours » est court d'un jour au pire. Correction proposée, à valider par Juridique puisque la phrase est la sienne : « au premier ménage qui suit le septième jour ». Ou bien borner aussi la lecture de l'annonce à 7 jours, dans le code.

**6. Le LISEZMOI ne se suit pas pas à pas par un non-développeur.**
- Lieu : `jeu/src/base/LISEZMOI.md`, « Restaurer une sauvegarde ».
- Aucune commande n'existe : chaque geste est un nom de fonction. Le texte dit que l'outil viendra.
- Les étapes ambiguës :
  - « le dernier geste » désigne la fin du geste 3, alors qu'il existe un geste 4 ;
  - « sous le rôle propriétaire », « sous le module du ménage » : rien ne dit comment s'y mettre ;
  - « les garder hors de la base » : ni où, ni sous quelle forme, alors que ce sont des numéros de joueurs ;
  - « restaurer la copie » : ni comment, ni serveurs arrêtés ou non ;
  - « on les relit » : contre quoi ;
  - « sauf demande expresse » : le nom de l'option n'est pas donné ;
  - « chaque partant n'est plus dans le cercle qu'il a quitté » : aucun geste nommé pour le vérifier ;
  - la réouverture du jeu n'est pas un pas.
- Correction proposée : garder ce texte comme référence pour développeur, et le dire en tête. Écrire le pas-à-pas du porteur avec l'outil, une commande par pas.

### Remarques

- **Aucun des quatre tests indépendants ne garde la condition « absent de la liste en service ».** Seul le test d'Eve et Quentin la garde, et il dépend des tests qui le précèdent : lancé seul, il échoue.
- **La raison « un cercle déjà vide n'a pas pu être effacé en service » tient à l'interrupteur éteint.** Le jour où il s'allume, la phrase du LISEZMOI et du code devient fausse. Sans danger : le cercle reviendrait vide, et le ménage l'effacerait.
- **`enServiceVide: true` avec une liste non vide** est accepté sans rien dire.
- **2.12 parle de l'écran au présent.** Marquer « à construire par Front-end ».
- **L'écran garde les Réglages en mémoire.** Après l'accord, il devra les relire, sinon la ligne reste affichée. Pour Front-end.
- **Le rapport de l'auteur dit que chaque test d'arrivée règle son horloge.** Celui de Noe ne le fait pas.
- **Le journal des départs ne garde que 35 jours.** Une copie plus vieille ramène des partants que rien ne rejoue. Déjà connu, hors de ce tour.

## Ce qui n'a pas été vérifié

- Les sept commits un par un : seul l'état final a tourné.
- Une vraie restauration avec le jeu coupé : le constat 2 est lu, non rejoué.
- Les signes de 6.4 sous les droits d'un ancien serveur : j'ai vérifié la forme des lignes, pas rejoué la panne. D'où part l'erreur `42501` est lu dans le code.
- Le cas « `cercle` non null » de la route de la marque : lu, sans test.
- L'ordre inverse des quatre tests d'arrivée : je les ai lancés un par un, pas retournés.
- Les écrans, les tests du navigateur, la fusion avec `main` et avec le lot 3.
- La note de mise en ligne : je n'ai vérifié que son absence dans les sept commits.
- L'estimation de l'option de Game design, et la question du miroir à trois membres.
- Second regard, pas regard indépendant.

## Migration : non

Aucun fichier de migration ne change. L'empreinte de `0015-departs.sql` est celle du quatrième tour.
