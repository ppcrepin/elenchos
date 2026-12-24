<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'annonce du jeu complet : les faits de Back-end

Tout vient de la lecture du code. Je n'ai rien exécuté et je n'ai touché à aucune base. Abréviations : « en ligne » = `(copie de la version en ligne, 077b7c0)/jeu/`, « nouvelle » = `(instantané de l’intégration 3, dfd20c8)/jeu/`. Les preuves sont au format fichier:ligne.

## 1. La table `portrait_dimanche`

**Pour l'annonce.** « La version en ligne aujourd'hui n'écrit jamais la mémoire de la phrase du dimanche. La nouvelle version sera la première à la remplir. »

**Preuve.**
- En ligne, dans `src/` et `outils/`, une seule requête nomme la table, et c'est une lecture : `src/serveur/emporter.ts:203` (`SELECT jour::text AS jour, nettes FROM portrait_dimanche …`).
- Il n'y a aucun `INSERT` ni `UPDATE`, ni dans le serveur, ni dans les outils, ni dans les migrations 0001 à 0013 :
  - la table est seulement créée : `src/base/migrations/0001-tables.sql:364-368` ;
  - puis mise sous cloisonnement : `0002-cloisonnement.sql:332, 349, 480`.
- Le droit d'écrire existe, mais aucun code ne s'en sert : `src/base/roles.ts:59`. En mode « repli », ces droits ne sont même pas posés (question 3).
- La nouvelle version est la première à y écrire : `src/serveur/badges.ts:330-341` (un `INSERT`, puis des `UPDATE`).
- **Versions passées.** Je ne peux lire que `077b7c0`.
  - Pour `4b35d26`, le journal des décisions dit que `jeu/` de `b2ca1f0` est identique à `4b35d26` (D-127 point 1). Il dit aussi qu'entre `b2ca1f0` et `077b7c0`, seuls trois fichiers changent : deux écrans et un test (D-129 point 1). Le serveur de `4b35d26` est donc le même, mais d'après le journal, pas d'après ma lecture.
  - Pour `38fffe7`, je n'ai rien lu.
  - Conclusion : la table est vide par construction, sauf si `38fffe7` y a écrit.

## 2. Les cercles déjà vides

**Pour l'annonce.** « D'après le code, un seul cas a pu laisser un cercle sans personne. Une personne seule dans un cercle lance « Tout effacer », et une panne coupe l'effacement en plein milieu. Ce cas est rare, et le code ne dit pas s'il est arrivé. Le nettoyage de la nouvelle version effacerait ce cercle, avec ce qui en restait. »

**Le cas trouvé : « Tout effacer » interrompu.** L'effacement se fait en deux temps (`src/serveur/routes/reglages.ts:174-188`) :
1. les places du joueur partent, sous le module du jeu (l. 176-180) ;
2. le joueur part, avec les cercles restés vides, sous le module du ménage (l. 181 ; `src/base/effacement.ts:49-51`).

Si le second temps échoue deux fois, ou si le serveur s'arrête entre les deux (un redémarrage pendant une mise en ligne, par exemple), la place a disparu et le cercle reste sans membre. Un nouveau « Tout effacer » ne le rattrape pas. La liste des cercles quittés est refaite vide à chaque demande (`reglages.ts:174`). Et `effacerJoueurs` ne regarde que les places actuelles et cette liste (`effacement.ts:42-44`).

**Les cas vérifiés, sans risque :**
- **Le départ d'un invité provisoire.** Un joueur provisoire n'est membre d'aucun cercle : la base le refuse (`0002-cloisonnement.sql:191-192`, EL006). L'effacer ne retire donc aucune place : nettoyage à 7 jours (`src/base/menage.ts:82-84`) ou suppressions dans `src/serveur/connexion.ts:257, 327`.
- **Le cercle de démonstration pour Apple.**
  - Il naît avec ses quatre membres inventés, dans la même transaction (`0009-demonstration.sql:163-177`).
  - Il part en entier dès qu'il n'y reste aucune vraie personne (`0009:269-286`, déclencheurs `290-304`).
  - Il n'est donc jamais sans membre.
- **Un cercle créé puis abandonné.** `POST /api/cercle` crée le cercle et la place du créateur dans la même transaction (`src/serveur/routes/cercles.ts:324-339`). Un lien de créateur n'a pas de cercle (`src/serveur/routes/entree.ts:430`). Aucun cercle n'existe avant une entrée.
- **« Quitter ».** Le serveur en ligne ne le sert pas : seul `GET /api/moi` est servi, les autres routes de Moi répondent « introuvable » (`src/serveur/routes/moi.ts:7-8`).
- **L'effacement du relecteur à 30 jours.** Il lit les places avant d'effacer et retire les cercles restés vides (`src/serveur/demonstration.ts:227` ; `effacement.ts:42-51`).

## 3. Le mode « repli »

**Pour l'annonce.** « Le jeu en ligne tourne dans un mode prévu pour un hébergeur qui ne permet pas de créer des comptes séparés dans la base. La nouvelle version garde ce mode, et aucun de ses sept changements de base ne demande plus que ce qu'il permet. »

**Preuve.**
- La production est bien en mode « repli » : le journal de démarrage l'a dit les deux fois (D-127 point 6, D-129 point 4).
- La nouvelle version garde ce mode :
  - le réglage est lu dans `src/serveur/config.ts:216-218` ;
  - les connexions utilisent `src/base/connexion.ts:61-66` ;
  - le démarrage passe par `src/base/installation.ts:23-28`.
- Aucune des migrations 0014 à 0020 ne contient `GRANT`, `CREATE/ALTER/SET ROLE`, `EXTENSION`, ni un rôle `elenchos_…` (recherche sur `src/base/migrations/`, aucun résultat).
- Elles ne font que des gestes du propriétaire des tables : table, fonction `SECURITY DEFINER`, déclencheur, règle de lecture, contrainte. La production en repli en a déjà joué de la même sorte. Exemple : le même retrait puis rajout de contrainte sur `vu` (`0010-reglages.sql:17-18` en ligne).
- 0017 marche dans les deux modes (`0017-sens-unique-des-liens.sql:14-15`). Le commentaire de 0020 dit « En mode « repli », rien ne casse. » (`0020:28`).
- **Bon à savoir.** Trois migrations préviennent qu'un ancien serveur qui redémarre retirerait des droits (`0015:38-40`, `0016:19-21`, `0020:24-27`). Cela ne vaut qu'en mode « roles » : en repli, les deux versions s'arrêtent avant de poser les droits (`installation.ts:26-28` dans les deux copies).

## 4. Le chevauchement pendant l'installation

**Pour l'annonce.** « Pendant les quelques secondes où l'ancienne version tourne encore sur la base déjà changée, aucune de ses écritures n'est refusée ni faussée, d'après le code. »

**Preuve, changement par changement.**
- **Durée.** La dernière fois, l'ancien conteneur s'est arrêté 25 secondes après le démarrage du nouveau (D-129 point 4). Les sept migrations passent en une seule transaction (nouvelle `src/base/migrations.ts:44-64`). Une demande de l'ancienne version sur une table touchée attend la fin de cette transaction ; elle n'est pas refusée. Je l'estime à une fraction de seconde, mais c'est une estimation.
- **`vu` (0014:33-37, 0015:158-161).** La liste des objets permis s'élargit. Les objets que l'ancienne version écrit restent permis. Les nouvelles contraintes ne visent que les deux objets nouveaux.
- **0015, les départs.**
  - Le nouveau déclencheur à l'entrée dans un cercle (`0015:69-78`) n'efface qu'une marque que l'ancienne version ne pose jamais.
  - Celui de l'accord (`0015:163-175`) prend son verrou en dernier et n'efface qu'une marque absente.
  - Le départ redéfini (`0015:93-110`) s'applique aussi au « Tout effacer » de l'ancienne version : le lien de l'invité qui part prend l'heure fixe du 1er janvier 1970 (l. 106). C'est le comportement voulu, pas une corruption.
  - L'ancien code lit cette heure sans se tromper : `routes/compte.ts:91, 131` (plus vieille que 7 jours), `routes/entree.ts:176` et `emporter.ts:207` (« servi »). `connexion.ts:196` et `entree.ts:210` ne voient pas la ligne, car l'invité y est vidé au même moment.
- **0017.** Le déclencheur ne refuse que sous le module du ménage (`0017:31-33`). Le ménage de l'ancienne version, sur les liens, ne fait que trois choses, toutes acceptées :
  - effacer des liens, ce que le déclencheur ne regarde pas (`menage.ts:51`) ;
  - vider des scores, ce qui est permis (`menage.ts:52-53`, `effacement.ts:45` ; `0017:38`) ;
  - vider l'invité par la clé étrangère, ce qui est permis (`0017:39`).
  L'ancien code ne remet jamais une heure de liaison à vide. Il n'écrit cette heure que sous le module du jeu (`entree.ts:336`), que le déclencheur laisse passer.
- **0018.** `'menage'` reste accepté (`0018:24`). L'ancien nettoyage efface aussi les vieilles marques d'alerte, comme le nouveau (`menage.ts:132`).
- **0019.** La colonne nouvelle peut rester vide. L'ancien code lit des colonnes nommées (`emporter.ts:203`) et n'écrit pas dans cette table.
- **0020.** L'ancien code ne lit ni n'écrit `texte_version`. Il n'importe les textes qu'à son démarrage (`principal.ts:155` en ligne), donc jamais pendant le chevauchement.

**Deux restes minimes**, seulement si un même joueur agit dans ces secondes-là :
- Il quitte un cercle sur le nouveau serveur, puis lance « Tout effacer » sur l'ancien. Sa ligne au journal des départs (des identifiants seulement) reste jusqu'au nettoyage à 35 jours, au lieu de partir tout de suite. Elle est sans effet après une restauration, car le rejeu saute les joueurs effacés (`src/base/LISEZMOI.md:163`, nouvelle).
- « Emporter mes données » servi par l'ancien serveur n'a pas les départs. Il montre la marque nouvelle sous son nom brut `cercle_quitte` (`0014:30-31`).

## 5. Une page Chrome restée ouverte sur l'ancienne version

**Pour l'annonce.** « Une page de Chrome restée ouverte sur l'ancienne version continue de jouer : le serveur ne la refuse pas. Deux écrans peuvent s'y figer jusqu'à ce qu'on recharge la page. Le premier est celui d'un invité pas encore inscrit dont le défi s'est arrêté. Le second est, du dimanche 18h au lundi 18h, la dernière étape de la révélation, quand la phrase de la semaine n'a pas de curseur. Recharger la page suffit. »

**Le serveur ne la refuse pas.**
- La liste des routes est identique dans les deux copies (`src/contrat.ts:1126-1223` en ligne, `1177-1276` nouvelle).
- La seule route dont la demande change accepte encore l'ancienne forme : `src/serveur/routes/revelation.ts:936-944`.
- Le contrôle de version ne refuse que si le numéro envoyé est plus petit que `FABRICATION_MINIMALE` (`src/serveur/serveur.ts:297-306`). Or la page envoie la valeur que le serveur y a écrite à son chargement (`src/serveur/porte-web.ts:135` ; `public/client.js:115` en ligne). Tant que ce réglage ne bouge pas, rien n'est refusé.

**Ce qu'elle lit mal.**
- **Un invité dont le défi s'est arrêté.** C'est une session provisoire, avec des réponses d'entrée et plus de défi.
  - Le nouveau serveur envoie toujours l'état `defi_arrete` à la version navigateur (`src/serveur/routes/entree.ts:98, 317`). Son commentaire suppose que la page tourne avec le code du serveur (l. 90-91) : c'est faux pour une page restée ouverte.
  - L'ancienne page ne connaît pas cet état : son aiguillage n'a pas de cas par défaut (`public/ecran.js:114-128` en ligne).
  - Le dessin plante alors sur `v.affichage.choix` (`public/app.js:130-131`), et l'écran ne se redessine plus.
- **La phrase de la semaine sans curseur.**
  - Le curseur peut maintenant être vide (`src/contrat.ts:848-850` nouvelle ; `revelation.ts:771`). L'ancien serveur n'envoyait jamais cette étape (aucune occurrence de `phrase_semaine` dans `src/serveur/` en ligne).
  - L'ancienne page appelle `curseur(e.curseur)` sans test (`public/ecrans/revelation.js:550`). Cette fonction lit `c.tension` (`public/composants.js:296`) et plante quand le curseur est vide.
  - La nouvelle page, elle, teste ce cas (`public/ecrans/revelation.js:850` nouvelle).
- **Le reste est ajouté sans casser.** Ce sont des champs facultatifs ou en plus, que l'ancienne page ignore : `contrat.ts:707, 713, 718, 866, 981` (nouvelle).
- **Recharger répare.** Le service worker ne garde rien en cache (`web/sw.js:11-12`).

**Leviers qui existent déjà.** Je n'en recommande aucun : le choix revient à l'équipe.
- Relever `FABRICATION_MINIMALE` ferait afficher « nouvelle version » avec un bouton pour recharger (`public/ecran.js:97`, `public/ecrans/socle.js:35-41`). Mais ce réglage vaut aussi pour les iPhone : toute fabrication plus ancienne devrait se mettre à jour.
- **Hypothèse à vérifier.** Le même plantage sur la phrase de la semaine guette une application iPhone fabriquée avant ce changement. Le serveur ne la protège que pour l'état `defi_arrete` (`entree.ts:85-100`), pas pour cette étape.

## 6. L'alerte d'un jour sans nettoyage, sans `ALERTE_PORTEUR`

**Pour l'annonce.** « Sans le réglage qui désigne votre compte, l'alerte ne part vers aucun téléphone. Le journal le dit au démarrage, puis chaque jour où le nettoyage échoue. »

**Preuve.**
- Sans le réglage, la recherche du compte s'arrête aussitôt (`src/serveur/alerte.ts:101`). Le serveur pose quand même la marque du jour, puis écrit une ligne et n'envoie rien (`alerte.ts:199-204`).
- Cela n'arrive qu'à partir de 9h, après un essai raté du nettoyage (`src/serveur/planificateur.ts:493-499`).
- **Au démarrage**, quand le réglage est absent (`src/serveur/principal.ts:117-120`), avant la ligne des migrations. Mot pour mot, au format du journal (`src/serveur/journal.ts:127-145`) :
  `{"evenement":"reglages","detail":"reglages incomplets","manquants":["ALERTE_PORTEUR"]}`
- **Un jour sans nettoyage réussi**, une fois par jour :
  `{"evenement":"alerte","detail":"alerte sans compte","manquants":["ALERTE_PORTEUR"]}`
- **Si le réglage est présent mais illisible**, son nom rejoint la liste générale des réglages manquants (`principal.ts:108` ; `config.ts:291-296`).
- **Utile pour le contrôle du porteur.** La base en ligne a joué 0001 à 0013 (`src/base/LISEZMOI.md:81`, nouvelle). On attend donc `{"evenement":"migration","detail":"migrations jouees","nombre":7}`, puis `{"evenement":"roles","detail":"repli"}` (`installation.ts:25-27`).

## 7. Node

**Pour l'annonce.** « Les deux versions demandent la même version de Node, 22.24.0, et aucun autre fichier ne la fixe. »

**Preuve.**
- `package.json:6-8` donne `"engines": { "node": "22.24.0" }` dans les deux copies.
- Ni `.node-version`, ni `.nvmrc`, ni `.tool-versions` dans l'une ou l'autre copie (recherche par nom).
- Le `Procfile` est le même : `web: node src/serveur/principal.ts`.

## Décisions antérieures touchées

Aucune. Un point de code est à signaler à la revue de l'intégration 3 : le commentaire de `entree.ts:90-91` suppose que la page navigateur tourne toujours avec le code du serveur. C'est faux pour une page restée ouverte (question 5).

## Limites

- **Versions passées.** Je n'ai lu ni `38fffe7` ni `4b35d26`. Pour `4b35d26`, je m'appuie sur le journal des décisions.
- **Comparaison des formats d'échange (question 5).** J'ai comparé la liste des routes en entier, et chaque type dont la longueur a changé. Les types de même longueur (`Etat`, `Aujourdhui`, `Moi`, `CarteRevelee`…) n'ont pas été relus mot à mot : un changement de même longueur m'aurait échappé. Je n'ai pas non plus comparé les mots affichés sous la barre de l'avis du cercle.
- **« Tout effacer » interrompu.** Le code ne dit pas si c'est arrivé. Le journal de Scalingo (sans donnée personnelle) le montrerait par une ligne `{"evenement":"effacement","erreur":…}`.
- **Attente pendant les migrations.** Une fraction de seconde, c'est une estimation, pas une mesure. Les 25 secondes de chevauchement viennent d'une seule observation.
- **Socle non suivi en entier.** Je n'ai pas lu en entier le journal des décisions, le document de projet ni la vision, seulement des passages ciblés (D-127 à D-139, et les recherches sur « repli » et `ALERTE_PORTEUR`).
- **Une règle du brief mal suivie.** Mes deux premiers listages (motif `*` sur `jeu/` de chaque copie) et la recherche de `.node-version` à la racine des copies n'étaient pas limités à un sous-dossier. Ce n'étaient que des noms de fichiers, aucun contenu. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **À essayer sur de vrais appareils :**
  - un onglet Chrome sur Android, ouvert avant une mise en ligne : Chrome le recharge-t-il de lui-même en revenant au premier plan ?
  - la fabrication iPhone installée chez les testeurs : connaît-elle une phrase de la semaine sans curseur ?

## Ajout de l'orchestrateur : les versions passées, pour `portrait_dimanche`

Lu par l'orchestrateur avec `git grep`, le 24 décembre au soir. Dans `38fffe7` et `4b35d26`, sous `jeu/`, les seules écritures dans `portrait_dimanche` sont dans les tests : `tests/socle/aides.ts` l. 263 et `tests/socle/totaux.test.ts` l. 148 et 153. Rien dans `src/` ni dans `outils/`. Aucune version mise en ligne n'a donc écrit dans cette table. Le compte que demande D-126 point 5 d est zéro par construction, établi par le code, sans lire la vraie base (D-048, D-120).
