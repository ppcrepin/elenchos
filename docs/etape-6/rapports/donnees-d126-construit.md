<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La carte des données suit D-126 : ce qui est changé

J'ai modifié un seul fichier, `docs/etape-6/donnees.md` : 4 lignes changées, rien d'autre. Pas de commit. Rien n'a été écrit dans `(copie de l’intégration 3)`, qui n'a été lu qu'au commit `78be31b` avec `git show` et `git grep`, sur des dossiers précis.

Les lignes n'ont pas bougé : 399, 410, 413 et 439.

## 1. Ligne 410 : la phrase de la semaine (Juridique, texte « 5 c »)

- **Texte actuel** : `| Tensions nettes au dernier dimanche (huit bits, sans leur sens) | 1 | Scalingo | Une seule lecture, remplacée chaque dimanche | Règle 18 de `docs/etape-6/regles.md` |`
- **Nouveau texte**, mot pour mot : `| Tensions que la phrase de la semaine a déjà annoncées au joueur, encore nettes au dernier dimanche dont il a ouvert la révélation, et parmi elles celles annoncées avant ce dimanche (deux fois huit bits, sans leur sens) | 1 | Scalingo | Une ligne par joueur, réécrite à chaque révélation du dimanche qu'il ouvre ; une tension qui n'est plus nette en sort à cette réécriture. La liste d'avant ne sert que jusqu'au lundi 18h. Sans nouvelle révélation ouverte, la ligne reste jusqu'à l'effacement du compte | Règle 18 de `docs/etape-6/regles.md` ; D-122, point 2, et sa lecture retenue par délégation le 24 décembre 2026 ; liste d'avant : Game design, 23 décembre 2026 (`rapports/lecture-du-dimanche-game-design.md`) ; reste après le lundi 18h à peser dans l'analyse d'impact |`
- **Source** : `docs/etape-6/rapports/noms-export-d122-juridique-suite.md`, partie 1. C'est le texte que D-126 point 5 c retient (« suite de Juridique »). Il remplace celui de la première réponse.
- **Accord avec le code** : il dit la même chose que `jeu/src/base/carte.ts` l. 196-197 et que `badges.ts` l. 330-341, à `78be31b`. Le fichier rendu au joueur, `emporter.ts` l. 75, porte déjà la phrase d'en-tête mot pour mot.

## 2. Ligne 439 : les données en clair (Juridique, texte « 5 c »)

- **Texte actuel** : « … badge Pas de Côté ; tempéraments ; tensions nettes ; comptes de la semaine et par texte | »
- **Nouveau texte** : « … badge Pas de Côté ; tempéraments ; tensions déjà annoncées par la phrase de la semaine ; comptes de la semaine et par texte | »
- **Source** : `noms-export-d122-juridique.md`, partie 1 c. La suite dit que cette ligne ne change pas par rapport à la première réponse.

## 3. Ligne 413 : le lien servi (Juridique, texte 9)

- **Texte actuel** : « Le lien servi reste tant que le cercle existe ; … »
- **Nouveau texte** : « Le lien servi reste tant que l'invitant est dans le cercle ; … »
- **Source** : `liens-servis-restauration-juridique.md`, partie 4, texte 9.
- **Ce que le code confirme**, lu à `78be31b` :
  - `0001-tables.sql` l. 181-199 : la table des liens porte `FOREIGN KEY (invitant_membre_id, cercle_id) REFERENCES membre (id, cercle_id) ON DELETE CASCADE`. La ligne du lien part donc avec la place de l'invitant, à son départ comme à son effacement : sa place part aussi avec lui (`membre.joueur_id … ON DELETE CASCADE`).
  - Aucune migration de 0002 à 0020 ne change cette clé.
  - `menage.ts` l. 62 : le ménage n'efface un lien servi que s'il s'agit d'un lien de créateur.
  - `0015-departs.sql` (`membre_avant_depart`) : au départ de l'invité, le lien reste ; il ne désigne plus personne et sa date de liaison est ramenée au 1er janvier 1970.
  - Un test le dit : `jeu/tests/socle/defi-arrete.test.ts`, l. 2-3 et 155. Thomas quitte le cercle, et le lien servi qui avait fait entrer Marie disparaît. Je l'ai lu, pas lancé.

## 4. Ligne 399 : « l'alerte reste à construire »

- **Texte actuel** : « … et sa durée est notée (Juridique, 24 décembre 2026 ; l'alerte reste à construire, proposé). »
- **Nouveau texte** : « … et sa durée est notée, au registre, une ligne par jour de message (Juridique, 24 décembre 2026 ; D-126, point 8 c). L'alerte qui le prévient est construite et relue, pas encore en ligne (intégration 3, lue à `78be31b`) : un texte fixe, sur les seuls appareils du compte du porteur, une fois ce jour-là, entre 9h et 17h30. Ce compte est désigné par le réglage `ALERTE_PORTEUR`, que le porteur pose chez Scalingo, jamais en base ni dans le dépôt, jamais transmis à l'équipe ; il contient l'instant de création du compte du porteur. L'alerte ne voit pas tous les jours sans ménage : l'absence de message ne prouve pas que le ménage est passé (D-125, point 2 ; D-126, point 8 ; guide du porteur : `docs/etape-6/sortie/alerte-du-nettoyage.md`, pas encore relu par le Vérificateur). »
- **Sources** :
  - D-126 point 8 c pour le registre. Point 8 b pour la condition de Juridique : la ligne de la carte qui se met à jour dit « l'instant de création du compte du porteur ».
  - Le code, à `78be31b` : `jeu/src/serveur/alerte.ts` (en-tête), `0018-alerte-au-porteur.sql`, `carte.ts` l. 268.
  - Les revues : `lot7-serveur-tour12-revue-code.md` et `integration3-partie2-revue-code.md`, toutes deux « OK avec corrections ».
  - Le guide, sur son statut.
- J'ai retiré « proposé » : D-125 point 2 et D-126 point 8 l'ont décidé.

## 5. D-137 : rien à changer

`donnees.md` ne parle nulle part de supprimer les sessions en cas de fuite. P-02, ligne 120, dit seulement « changer les clés », ce qui va avec D-137. La ligne « Session » (415) ne parle pas de fuite.

## Pour l'intégrateur : `jeu/CONTRAT.md` 2.12, « Emporter mes données »

- **Texte actuel** (à `78be31b`, ligne 487) : « Il contient tout ce que la base garde sous son identifiant (compte, accords, cercles, réponses ouvertes, devinettes, titres, tempéraments, portrait recalculé, tensions nettes, comptes de la semaine, liens envoyés, défi en cours, « déjà vu », réglages, appareils, envois du message, verrous de mesure : migration 0010). »
- **Texte proposé** : « Il contient tout ce que la base garde sous son identifiant (compte, accords, cercles, réponses ouvertes, devinettes, titres, tempéraments, portrait recalculé, tensions déjà annoncées par la phrase de la semaine (`phrase_de_la_semaine` : `dimanche`, `tensions_deja_annoncees`, `tensions_annoncees_avant_ce_dimanche`, copiées telles quelles de `portrait_dimanche`, 2.9 ; Juridique, 24 décembre 2026, D-126 point 5 c), comptes de la semaine, liens envoyés, défi en cours, « déjà vu », réglages, appareils, envois du message, verrous de mesure : migration 0010). »
- **Pourquoi cette forme** : Juridique dit qu'ici « le sens suffit » (première réponse, 1 d). Je reprends les mots de la ligne 439 et les noms des clés que sert `emporter.ts` l. 324-333. La partie 2.9 (l. 382) porte déjà « les tensions déjà annoncées par la phrase et encore nettes ce dimanche-là ». C'est la seule mention de « tensions nettes » dans la partie 2.12.

## Limites

- **Ce qui reste écrit autrement ailleurs** :
  - `jeu/src/base/carte.ts` l. 129, à `78be31b`, dit encore « Servi : tant que le cercle existe ». C'est le même écart que le texte 9 : il est à aligner par l'intégrateur. Je n'y ai pas touché.
  - La note sous le tableau de `donnees.md` (« Pourquoi les données en clair le restent ») dit encore « les tensions nettes disent les thèmes où l'avis est net ». C'est toujours vrai, mais ce n'est plus le mot de la ligne 439. Juridique ne l'a pas demandé, donc je l'ai laissé.
- **Ce qui n'a pas été rejoué** :
  - Le texte de Juridique pour la ligne 410 a été écrit avant la règle finale de 5 e. Je l'ai seulement comparé au code de `78be31b`, où il tient. Juridique ne l'a pas relu sous 5 e.
  - Je n'ai lancé aucun test : j'ai tout lu, rien joué.
- **L'alerte** :
  - La branche `integration-3` porte un commit plus récent que `78be31b` : `252a858`, « l'outil de l'alerte ne reconnaît Scalingo qu'à ses trois marques ». Il répond sans doute à la correction que la revue de la seconde partie demande avant la mise en ligne de l'outil. Je ne l'ai pas lu.
  - Je n'ai pas ajouté au tableau la marque de l'alerte (`tache_du_jour`, « alerte_menage » : sans joueur, 7 jours). C'est une donnée technique, comme le verrou du ménage, qui n'y figure pas non plus. `carte.ts` la porte déjà.
- **Ce que je n'ai pas touché** : la colonne des sources de la ligne 413, qui cite déjà « Juridique, 24 décembre 2026 », et la date de mise à jour en tête de la partie 4.
- **Le circuit** : ces changements ne sont passés ni par Cohérence ni par le Vérificateur. Le document s'adresse en partie au porteur, en « vous » : s'il lui est remis, le circuit s'applique.
- **Le cadre** : je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`. Je n'ai fait aucune recherche sur `docs/` ou `jeu/` en entier : les recherches dans le code ont porté sur `jeu/src/base/migrations`, `jeu/src/serveur`, `jeu/src/base/menage.ts`, `jeu/src/base/carte.ts`, `jeu/CONTRAT.md` et `jeu/tests/socle`.
