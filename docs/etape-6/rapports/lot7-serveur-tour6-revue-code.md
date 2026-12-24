<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, sixième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `272bd16` (exclu) à `244f29f`, cinq commits. Rien n'a été commité ni poussé. La copie est propre sur `244f29f` ; seul reste le lien `jeu/node_modules`, non suivi.

## Verdict

**OK avec corrections.** Les six constats du cinquième tour sont corrigés, et les cinq sondes ne passent plus. Rien ne bloque la fusion : aucun outil n'appelle encore ces gestes.

Huit corrections restent. Les quatre premières sont à faire avant que l'outil de restauration existe.

1. Le rejeu des effacements efface encore un cercle en service, sans garde, et la vérification dit « en ordre ».
2. Une copie plus vieille que la dernière migration fait échouer les rejeux, serveurs arrêtés.
3. Une liste « en service » intacte mais ancienne passe toutes les gardes et fait effacer un cercle en service.
4. Le LISEZMOI donne une règle de lecture des nombres qui est fausse dans le cas le plus courant.
5. La vérification ne dit pas un cercle habité absent de la liste « en service ».
6. Le pas 5 n'est pas complet.
7. Le texte des demandes expresses rassure à tort, et une des gardes n'a pas de test.
8. La formulation proposée pour 2.4 n'est pas exacte, et deux autres lieux disent la même borne.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, dans un fichier | 0 (« Contrôle : OK ») |
| `npm run -s build`, sans variable | 0 ; 202 tests sur 202, 13 suites |
| `npm run -s build`, avec `IGNORER_HORAIRES=oui` | 0 ; 202 sur 202 |
| `npm run -s test:socle`, PostgreSQL 16 jetable, port 55018 | 875 sur 875, 123 suites, 0 échec, 212 secondes, code 0 |
| Empreinte de la migration 0015 | `a7e0ce33…41e8ea11`, identique à `d9a91ab`, `272bd16`, `244f29f` et sur le disque |
| Nettoyage | base arrêtée, dossier effacé, aucun processus restant, fichiers de sonde retirés |

- Les deux modes tournent dans la même commande : chaque suite avec base se joue en « roles », puis en « repli ».
- Mes chiffres sont ceux de l'auteur : 875 et 202.
- Le socle a tourné comme tâche de fond de l'outil, suivie jusqu'à sa fin.
- Seul l'état final a tourné, pas les cinq commits un par un.

## Les contre-épreuves et les sondes

**Contre-épreuves.** Chacune casse le code, lance les tests visés dans les deux modes, puis rend le fichier à l'identique.

| Garde retirée | Résultat |
|---|---|
| la sorte attendue | détectée : sonde 2 |
| l'empreinte | détectée : sonde 1, liste vide fabriquée |
| le nombre | détectée : sonde 1, nombres du passage à blanc |
| la forme d'un identifiant | détectée : sonde 3 |
| le cercle habité hors service | détectée |
| le cercle déjà vide hors service | détectée : 2 tests |
| « absent de la liste en service » dans la cible | détectée : 5 tests, dont le test indépendant |
| « habité dans la copie » dans la cible | détectée |
| la confirmation | détectée |
| `habitesHorsService` sans objet | détectée |
| **`videsHorsService` sans objet** | **non détectée : 30 tests sur 30 passent** |
| un cercle de la base absent des listes | détectée |
| `enServiceVide` avec une liste non vide | détectée |
| le module du ménage | détectée |
| les rejeux pas faits | détectée : 2 tests |
| `ok` qui ignore `videsDeLaCopieHorsService` | détectée : 2 tests |
| la borne de 7 jours de l'annonce | détectée |
| la borne de 7 jours du miroir | détectée |
| la borne de l'annonce, `>=` au lieu de `>` | non détectée (le test juge à une minute près) |
| la borne de l'annonce, 7 jours et 30 secondes | non détectée (même raison) |
| `cercle` non null pour l'objet `carte` | détectée : le test de Vic |

**Sondes**, sur une base inventée, dans les deux modes, retirées ensuite.

| Sonde | Ce qui arrive |
|---|---|
| 1. Liste « en service » tronquée : numéros seuls, nombre refait, tableau nu | refusée trois fois ; rien n'est effacé |
| 2. Listes échangées, dans les trois sens ; étiquette changée à la main | refusées ; rien n'est effacé |
| 3. Numéros mal collés : espace, saut de ligne, guillemets, accolades, sans tirets, majuscules, virgule, un nombre ; `nombre` en texte | refusés ; rien n'est effacé |
| 4. Base non restaurée, vraies listes lues à la suite | rien n'est visé |
| 5. Cercles habités lus après les rejeux | refusé ; la vérification rend le cercle dans `videsDeLaCopieHorsService`, `ok` faux |
| Un aller-retour par JSON des listes | accepté, comme attendu |
| Onze demandes expresses mal écrites ou en trop | dix refusées ; `{}` acceptée, comme attendu |
| **Liste « en service » intacte, mais lue avant la naissance d'un cercle** | **le cercle, en service, est visé puis effacé ; vérification `ok`** |
| **« Quitter » puis « Tout effacer », vraie sauvegarde et vraie restauration** | **le cercle, vide et en service, est effacé par le rejeu des effacements ; vérification `ok`** |
| **« Tout effacer » d'un membre seul, vraie restauration, sans demande** | **`absentsDuService` vaut 1 et `vises` vaut 0** |
| **Cercle habité absent de la liste « en service », vérification seule** | **`ok` vrai** |
| **Copie d'avant la migration des départs** | **les deux rejeux échouent : `42P01`, la table `depart` n'existe pas** |
| Listes lues trop tard, avec `videsHorsService` | accepté ; rien n'est visé ; vérification `ok` ; le cercle revient vide |
| La borne de 7 jours, à −1, 0 et +1 milliseconde | à −1 ms l'annonce se lit et le ménage n'efface rien ; à 0 et +1 ms, l'inverse |

## Réponses aux huit points

**1. Les constats 1 à 6, et les cinq sondes.**

- **Constat 1 : corrigé.** Les sondes 1 à 3 sont refusées. La sonde 4 ne vise plus rien avec de vraies listes.
- **Constat 2 : corrigé**, par l'arrêt des serveurs. Voir le point 3.
- **Constat 3 : corrigé.** La sonde 5 est refusée, et la vérification le dit.
- **Constat 4 : corrigé.** Voir le point 6.
- **Constat 5 : corrigé dans le code.** Il reste des mots à reprendre : point 5.
- **Constat 6 : corrigé.** Le LISEZMOI se dit référence pour un développeur, et les huit ambiguïtés sont levées.
- **D'autres suites de gestes effacent encore un cercle en service.** J'en ai reproduit deux.
  - Le rejeu des effacements : constat 1. C'est la procédure suivie à la lettre.
  - Une liste « en service » intacte mais ancienne : constat 3.
  - Dans les deux cas, le cercle effacé est vide. Aucune place de joueur ne part.
- **Les cas sûrs, vérifiés par le raisonnement :**
  - un journal coupé ou ancien : moins de rejeux, donc moins de cercles vides, rien d'effacé à tort ; mais des partants reviennent, et la vérification ne le voit pas (limite dite par l'auteur) ;
  - la liste « en service » lue après la restauration : rien n'est visé ;
  - les listes de la copie lues sur la base perdue : refusé, ou rien n'est visé ;
  - une demande donnée au passage à blanc et oubliée à l'effacement : l'effacement refait tout et refuse.

**2. Les demandes expresses.**

- **Mal écrite, en trop, ou sans son cas : refusée.** Vérifié sur onze formes : `null`, un tableau, une casse fausse, `"true"`, `1`, `false`, `undefined`, une clé inconnue, les trois ensemble.
- **Une exception de test** : rien ne garde le refus de `videsHorsService` sans objet. Le code le refuse ; un retrait de la garde passerait.
- **La vérification ne refuse pas une demande sans objet.** Elle accepte `habitesHorsService` et `videsHorsService` sans leur cas.
- **Le texte ne pousse pas à la légèreté, mais il rassure à tort.** Constat 7.
  - Il dit de chaque demande : « Ces cercles ne sont jamais visés. » C'est vrai de ces cercles.
  - Il ne dit pas l'essentiel : la demande fait continuer sur une liste que le geste vient de juger suspecte. Les autres cercles vides absents de cette liste seront effacés.
  - Le message de refus donne lui-même le nom de la demande. Le réflexe sera de l'ajouter.
  - Le refus donne un nombre, pas les numéros. On ne peut pas chercher pourquoi sans interroger la base à la main.
  - Le texte ne dit pas que l'interrupteur est éteint aujourd'hui. `videsHorsService` n'a donc aujourd'hui aucun cas ordinaire.
  - Avec `videsHorsService`, des listes lues trop tard passent, et la vérification dit `ok`.

**3. Arrêter les serveurs pendant toute l'opération.**

- **Le choix est juste.** Le jeu n'a qu'un conteneur (`Procfile` : `web`). Arrêté, rien n'écrit : ni échange, ni planificateur, ni ménage. Recouper après la restauration laisserait dix secondes d'ouverture.
- **Il a un coût que l'auteur n'a pas vu.** C'est le serveur qui joue les migrations et donne les droits, à son démarrage. Arrêté, personne ne le fait : constat 2.
- **Rallumer : dit, mais court.** « `web` à 1 conteneur, même taille, avec le code qui tournait avant l'arrêt, jamais un plus ancien. »
  - Avec un seul conteneur relancé, l'ordre ne se pose pas : c'est le code installé qui démarre.
  - Le texte ne dit pas de n'installer ni de revenir en arrière pendant l'opération.
  - Il ne dit pas depuis quelle version du code le développeur lance les gestes. Une version où l'interrupteur serait allumé effacerait, au rejeu des départs, des cercles vides encore en service.
- **Le pas 5 n'est pas complet** : constat 6.
  - Le verrou « un message par soir » est une ligne de la base. La copie ne l'a pas. Rouvrir entre 18h00 et 18h30 renvoie le message de 18h à tout le monde. Lu dans le code, non rejoué.
  - Le pas 0 dit « vérifier qu'aucun ne tourne », sans dire comment.
  - Le fichier des listes doit survivre du pas 1 au pas 5. Sur une machine éphémère, il se perd, et les journaux avec lui, pour de bon après le pas 2. Le texte ne le dit pas.

**4. S'arrêter si une lecture du pas 1 échoue.**

- **Cohérent partout.** Le LISEZMOI (pas 1), l'en-tête de `restauration.ts` (pas 1) et le contrat (partie 13, qui n'en parle pas) ne se contredisent pas. Plus aucun texte ne dit l'ancienne règle.
- **Mais la branche n'est pas écrite.** « Restaurer quand même se décide avec le porteur » : si le porteur dit oui, rien ne dit quels gestes restent possibles.
  - Avec les journaux et sans la liste : les rejeux se font, pas l'effacement ni la vérification.
  - Sans les journaux : des personnes effacées reviennent. C'est une question pour Juridique.
- Une base qui ne répond plus est le cas le plus probable d'une restauration. Cette branche sera donc la plus suivie.
- La règle reste à confirmer par le porteur, comme le dit l'auteur.

**5. Les bornes de 7 jours.**

- **Même instant que le ménage, à la milliseconde.** La lecture exige `lie_le > instant_du_jeu() - interval '7 days'`. Le ménage efface à `lie_le <= instant_du_jeu() - interval '7 days'`. Les deux se complètent exactement. Sondé à −1, 0 et +1 ms.
- **Pas d'écart de fuseau.** Aucun module ne règle son fuseau : tous prennent celui de la base. Les deux expressions sont les mêmes mots. Non rejoué sous un fuseau à changement d'heure.
- **Rien d'autre ne lit l'annonce ni le miroir.** `annonces()` sert `GET /api/etat`. `miroirEnCours` sert `GET /api/miroir` et `POST /api/miroir/parier`. Vérifié par une recherche dans le serveur.
- **« Emporter mes données » non borné : juste.** Le fichier doit dire ce que la base garde. Le borner cacherait une donnée encore gardée.
- **La formulation proposée pour 2.4 n'est pas exacte** : constat 8.
  - « Il ne se lit plus » est faux pour l'invité : son fichier le donne jusqu'au ménage.
  - Elle perd « dès que l'invitant a vu l'annonce », si elle remplace la phrase.
  - « Au passage suivant du ménage (4h) » : le ménage passe de 4h à 17h30, et peut échouer.

**6. 6.4 de `DECISIONS-TECHNIQUES.md`.** J'ai fait écrire les lignes par le journal du serveur.

| Signe écrit en 6.4 | Ce que le serveur écrit | Verdict |
|---|---|---|
| `{"evenement":"erreur","erreur":"42501","detail":"envoi interrompu"}` | identique | exact |
| `"route":"POST /api/cercle/quitter","statut":500` | `{"evenement":"erreur","route":"POST /api/cercle/quitter","statut":500,…,"erreur":"42501"}` | exact |
| `{"evenement":"effacement","erreur":"42501"}` | identique | exact |
| `{"evenement":"menage","erreur":"42501"}` | identique | exact |

- « Tous les quarts d'heure, de 4h à 17h30 » : exact (`MENAGE_REESSAI_MS`, 15 minutes ; créneau de 4h à 17h30).
- La note de mise en ligne n'est pas touchée dans cette branche, comme le dit l'auteur.

**7. La migration 0015.** Elle n'a pas bougé. Son SHA-256 est `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`. Aucun fichier du dossier des migrations ne change entre les deux commits.

**8. Ce que l'auteur n'a pas vu** : les constats 1 à 5, et le message de 18h du constat 6.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Le rejeu des effacements efface un cercle encore en service.**
- Lieu : `jeu/src/serveur/restauration.ts`, `rejouerLesEffacements` et `verifierLaRestauration` ; `jeu/src/base/effacement.ts`, `effacerJoueurs`.
- La scène, reproduite avec une vraie sauvegarde, dans les deux modes :
  - la copie contient « Solo », dont Ana est la seule membre ;
  - depuis, Ana quitte « Solo » : interrupteur éteint, le cercle reste, vide, en service ;
  - puis Ana efface tout : « Solo » reste, puisqu'elle n'y est plus ;
  - la liste « en service » contient « Solo ».
- Restaurée, la copie remet Ana dans « Solo ». Le rejeu des effacements l'efface comme un « Tout effacer » fait depuis le cercle : « Solo » part avec elle.
- Aucune garde ne joue : ce n'est pas l'effacement des cercles disparus. La vérification rend `ok` vrai.
- Le journal ne peut pas le savoir : « Tout effacer » retire les lignes de départ du joueur.
- Le cas demande que tous les membres du cercle dans la copie aient été effacés depuis. Le cercle perdu est vide, et aucun lien n'y mène. C'est pourtant ce que l'interrupteur garde pour le porteur.
- Ce défaut date d'avant ce tour.
- Correction proposée :
  - donner la liste « en service » au rejeu des effacements, qui laisse vide un cercle qui s'y trouve, interrupteur éteint ;
  - faire dire à la vérification tout cercle des listes de la copie, présent dans la liste « en service », absent de la base ;
  - un test, avec cette scène.

**2. Une copie plus vieille que la dernière migration bloque la procédure.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 2 et 3.
- Le serveur joue les migrations et donne les droits à son démarrage. Serveurs arrêtés, personne ne le fait.
- Reproduit sur une base amenée juste avant la migration des départs : les listes de la copie se lisent, puis les deux rejeux échouent (`42P01`).
- Rien n'est abîmé : chaque rejeu échoue en entier. Mais l'opérateur est arrêté, base restaurée, sans pas écrit pour continuer. Démarrer le serveur pour migrer rouvrirait le jeu avant les rejeux.
- Le cas est probable : une restauration suit souvent une mise en ligne.
- Correction proposée : un pas entre la lecture des listes de la copie et les rejeux, « jouer les migrations et les droits avec le code en service » (`npm run migrer`), et un test sur une base d'avant la migration.

**3. Une liste « en service » intacte mais ancienne fait effacer un cercle en service.**
- Lieu : `jeu/src/serveur/restauration.ts`, `etiqueter` et `lesListesEtLaBase`.
- L'étiquette dit la sorte, le nombre et l'empreinte. Elle ne dit ni quand ni sur quelle base la liste a été lue.
- Reproduit : la liste est lue ; un cercle naît ensuite, entre dans la copie, puis est quitté. Avec cette vieille liste, il est visé, effacé, et la vérification dit `ok`.
- Le cas : le fichier d'une opération précédente, abandonnée avant le pas 5, repris par erreur le lendemain.
- La garde « cercle habité hors service » ne l'arrête que si un autre cercle né entre-temps est encore habité.
- Correction proposée :
  - dater chaque liste dans son étiquette, et mettre la date dans l'empreinte ;
  - refuser une liste « en service » lue après les listes de la copie, ou trop ancienne ;
  - rendre les dates au passage à blanc ;
  - refuser, sauf demande, si aucun cercle de la copie n'est dans la liste « en service » : c'est la liste d'une autre base.

**4. La règle de lecture des nombres est fausse dans le cas le plus courant.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 3 ; `restauration.ts`, `cerclesVises` ; rapport de l'auteur (« vrai par construction »).
- Le texte dit : « sans demande expresse, `vises` est égal à `absentsDuService` : sinon le geste aurait refusé ».
- `absentsDuService` compte des numéros des listes. `vises` compte des cercles de la base. Un cercle que le rejeu a déjà effacé est dans le premier, pas dans le second.
- Reproduit avec une vraie restauration : un membre seul efface tout depuis la copie. Sans aucune demande : `absentsDuService` 1, `vises` 0.
- L'opérateur lit alors « un nombre qui étonne : on s'arrête ». Une fausse alerte dans le cas ordinaire apprend à ne plus regarder les nombres.
- Correction proposée : rendre un cinquième nombre, les cercles des listes absents du service et déjà partis avec les rejeux. Écrire : `absentsDuService` = `vises` + ce nombre, sans demande. Un test.

**5. La vérification ne dit pas un cercle habité absent de la liste « en service ».**
- Lieu : `restauration.ts`, `verifierLaRestauration`.
- L'effacement refuse ce cas, sauf `habitesHorsService`. La vérification, elle, rend `ok` vrai, sans demande. Reproduit.
- Si l'effacement des cercles disparus est sauté, la vérification ne le rattrape que pour les cercles vides.
- Elle accepte aussi les deux demandes sans leur cas.
- Correction proposée : un champ `habitesHorsService` (les numéros), `ok` faux sans la demande, et le même refus des demandes sans objet que l'effacement.

**6. Le pas 5, « Rouvrir le jeu », n'est pas complet.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 0, 1 et 5.
- Rouvrir entre 18h00 et 18h30 renvoie le message de 18h : la copie n'a pas les lignes du soir (`planificateur.ts`, en-tête). Correction proposée : « ne pas rouvrir de 17h30 à 18h30 », ou dire ce qu'on accepte.
- La branche « restaurer quand même » du pas 1 n'est pas écrite. Correction proposée : l'écrire, ou dire qu'elle reste à écrire avec Juridique.
- Rien ne dit depuis quelle version du code lancer les gestes. Correction proposée : « la version en service, la même que celle qui redémarre ».
- Rien ne dit de n'installer ni de revenir en arrière pendant l'opération.
- Rien ne dit comment vérifier qu'aucun serveur ne tourne.
- Rien ne dit que la machine de l'opération doit garder son fichier jusqu'au pas 5.

**7. Les demandes expresses : un texte qui rassure à tort, une garde sans test.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 3 ; `restauration.ts`, `cerclesVises` et `DemandesExpresses` ; `jeu/tests/socle/quitter.test.ts`.
- Correction proposée pour le texte :
  - dire, pour chaque demande : « elle fait continuer sur une liste que le geste juge suspecte ; les autres cercles vides absents de cette liste seront effacés » ;
  - dire que l'interrupteur est éteint aujourd'hui, donc que `videsHorsService` n'a aucun cas ordinaire ;
  - dire quoi vérifier avant : l'âge de la copie pour `habitesHorsService`, la position de l'interrupteur depuis la copie pour `videsHorsService`.
- Correction proposée pour le code :
  - rendre dans le refus les numéros des cercles en cause, pas seulement leur nombre ;
  - refuser `videsHorsService` quand l'interrupteur est éteint, ou le dire dans le message.
- Ajouter le test de `videsHorsService` sans objet : la contre-épreuve ne fait rien tomber.

**8. La phrase proposée pour 2.4, et deux autres lieux.**
- Lieu : `jeu/CONTRAT.md`, 2.4 (ligne 210) et « Les durées proposées » (ligne 848) ; `jeu/src/base/carte.ts`, la durée du miroir (ligne 125).
- Les trois disent « 7 jours au plus après la liaison ». En base, le score et le miroir restent jusqu'au ménage suivant.
- Correction proposée pour 2.4, à faire relire par Juridique : « Il s'efface dès que l'invitant a vu l'annonce (`POST /api/vu { objet: 'annonces' }`). Sinon, 7 jours après la liaison du lien, l'annonce et le miroir ne se montrent plus à l'invitant, et le score s'efface au premier ménage qui suit (à partir de 4h). D'ici là, seul le fichier « Emporter mes données » de l'invité le donne encore. »
- Aligner les deux autres lieux sur cette phrase.

### Remarques

- **Le test des 7 jours juge à une minute près.** Une borne à `>=`, ou à 7 jours et 30 secondes, passe. Ajouter l'instant exact et la milliseconde d'avant.
- **`absentsDuService` a une borne très large.** Trois fois le nombre des effacements, joueurs provisoires compris : avec cinquante provisoires effacés, la borne vaut 150. Elle n'aide pas à voir une liste fausse.
- **L'en-tête de `quitter.test.ts`** parle encore du « dernier geste » et de ses quatre gardes. Il ne dit ni les listes étiquetées ni les demandes.
- **Le rapport de l'auteur compte 26 contre-épreuves, toutes mordantes.** C'est vrai des 26. Une 27e garde existe sans test (constat 7).
- **`src/base/effacement.ts`, lignes 21 et 22**, dit que l'effacement rejoué « emporte les places ». Il emporte aussi le cercle (constat 1).
- **Les journaux ne sont pas étiquetés.** L'auteur le dit. Un journal coupé laisse revenir des partants sans que la vérification le voie. Les étiqueter comme les listes coûterait peu.
- **Les tests du socle laissent des dossiers temporaires** « elenchos-porte-web-… » dans le dossier temporaire du système. Je ne les ai pas effacés : je ne peux pas distinguer les miens de ceux d'un autre.

## Ce qui n'a pas été vérifié

- Les cinq commits un par un : seul l'état final a tourné.
- Le message de 18h renvoyé après une réouverture entre 18h00 et 18h30 : lu dans le code, non rejoué.
- La borne de 7 jours sous un fuseau à changement d'heure : la base d'essai est en UTC.
- « Emporter mes données » donne le score après 7 jours et avant le ménage : lu dans le code, non rejoué.
- Les cercles de démonstration dans une restauration : la base les range elle-même au départ de leur dernière vraie personne ; je n'ai pas suivi ce chemin.
- Chez l'hébergeur : l'arrêt des conteneurs, l'outil de restauration serveurs arrêtés, la réouverture.
- Les droits d'une copie restaurée en mode « roles » quand elle est plus vieille que le code : seule la table manquante est rejouée.
- Les phrases de Juridique en 2.3 : je n'ai pas vérifié leur citation au caractère près ce tour-ci.
- Les textes publics sur les durées, et tout ce qui est sous `docs/` hors des deux rapports lus.
- Les écrans, les tests du navigateur, la fusion avec `main`.
- Second regard, pas regard indépendant.

## Migration : non

Aucun fichier de migration ne change. L'empreinte de `0015-departs.sql` est celle du cinquième tour.
