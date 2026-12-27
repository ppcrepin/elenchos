<!-- Rapport de Back-end (branche worktree-agent-aaee8ae2d00a0ad26, commit c1c77bc8, à intégrer après l'envoi à Apple), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Serveur : la panne de session comptée, le rapport de Back-end

## Branche et commit

- **Branche** : `worktree-agent-aaee8ae2d00a0ad26`. C'est la copie isolée `.claude/worktrees/agent-aaee8ae2d00a0ad26`.
- **Commit** : `c1c77bc8`, « Serveur : la panne de la lecture de session part nue ». Il part de `209586a1`.
- Rien n'est poussé. Je n'ai touché ni à `main` ni à la branche de travail.
- Ce commit est à intégrer après l'envoi à Apple, pas dans la version du lundi.

## Le défaut, mesuré cette fois

- La revue l'avait lu, je l'ai mesuré : la base des comptes en panne, un `GET /api/revelation` avec un jeton bien formé recevait un 500 de **56 320 octets**, à chaque demande.
- La cause : la lecture de la session se fait avant le limiteur. La marque « taille fixe » était déjà posée à ce moment-là. Aucun seau ne comptait donc cette panne.

## La correction choisie

Des deux corrections proposées par la revue, j'ai pris la seconde : cette panne part nue.

- **Le changement** (`jeu/src/serveur/serveur.ts`) : la ligne `suivi.tailleFixe = true` descend juste après `if (!passer(regles)) trop();`.
- **La règle, en une phrase** : un refus ne garde la taille de sa route qu'une fois la demande comptée par le limiteur.
- **Ce qui change** : seule la panne de la lecture de session. Entre l'ancienne et la nouvelle place, c'est la seule chose qui puisse lever une erreur. Elle part maintenant nue : 160 octets, `application/json`, `no-store`.
- **Ce qui ne change pas** : le 401, le corps illisible et la panne de la route restent bourrés. Le 429 reste nu.
- Dans `trop()`, `suivi.tailleFixe = false` reste nécessaire : le 429 de l'accord est levé après le limiteur. Un commentaire le dit.
- Les commentaires sont mis d'accord (en-tête de `TAILLES_FIXES`, type `Suivi`, gestionnaire d'erreur), avec renvoi à la revue du 27 décembre, constat 1.

**Pourquoi pas l'autre correction** (compter la demande dans les seaux sans session avant la lecture) :
- Les demandes avec session puiseraient dans le seau par client (300) et le seau commun (30 000). À 18h, des joueurs légitimes derrière une même adresse, ou tous ensemble, recevraient des 429.
- Même plafonnée, chaque panne coûterait encore 55 Kio.

**Elle ne trahit rien d'un joueur** : aucune session n'est encore lue, et pendant une panne tous les jetons, valides ou non, reçoivent la même réponse.

## Le test

Il est ajouté en dernier bloc de `jeu/tests/socle/taille-fixe-sans-base.test.ts`, qui tourne aussi dans `npm run build`.

- Le serveur est monté sur une fausse base des comptes dont chaque requête échoue.
- **Avec jeton**, trois demandes : chacune est un 500 nu, de moins de 1 Kio, sans espaces, `application/json`, `no-store`, avec `Access-Control-Allow-Origin`. La session est cherchée à chaque fois ; la route n'est jamais atteinte.
- **Sans jeton**, la demande est comptée, puis la route tombe en panne : 500 de 56 320 octets exactement, avec le type de taille fixe et `no-store, no-transform`.
- **Le journal** : quatre pannes sous `GET /api/revelation`, sans le jeton.
- **Avant la correction, il échoue** (« demande 1 : 56320 octets »). Je l'ai vérifié deux fois, la seconde en retirant le correctif puis en le remettant. **Après, il passe** : 12 sur 12 dans le fichier.

## La documentation

`jeu/DECISIONS-TECHNIQUES.md`, partie 1.18 :
- un cinquième tour est cité dans l'en-tête ;
- la panne de la lecture de session est ajoutée aux preuves du test sans base ;
- « une panne » devient « une panne de la route » ;
- une nouvelle puce dit la règle et ses chiffres.

`CONTRAT.md` ne change pas : sa partie 1.7 ne dit pas quels refus sont bourrés.

## Les contrôles, tous réussis

- `npx tsc -p tsconfig.json` et `npx tsc -p tsconfig.interface.json` : code de sortie 0.
- `npm run -s controle` : code de sortie 0, « Contrôle : OK ». La sortie est dans `(scratchpad) backend-414-controle.txt`.
- Les tests sans base, des règles et de l'interface : **500 sur 500**, aucun échec.
- **Avec une base PostgreSQL jetable** (port 54414, dossier neuf sous `/tmp`) :
  - `taille-fixe`, `serveur-http` et `limite-et-entree` : 32 sur 32 ;
  - les 36 fichiers du socle qui montent le serveur : **787 sur 787**, en 4 min 56.
- La base est arrêtée et son dossier effacé.

**Migration : non.** Aucun fichier de migration n'est touché, `0015-departs.sql` compris. Il ne faut pas non plus de nouvelle fabrication de l'application, et le calcul du portrait n'est pas touché.

## Limites

- **Le coût de la panne reste sans plafond en nombre** : chaque demande avec jeton tente encore une lecture de la base pendant la panne. Il est seulement ramené à 160 octets par réponse, comme le 429. Faire aussi compter ces pannes dans un seau serait un autre choix, à arbitrer à part, car il pèse sur les joueurs légitimes après la panne.
- **Le constat 2 (un plafond du 401 haut et non testé) et le constat 3 ne sont pas traités** : hors du brief.
- **Le test simule la panne** par une fausse base. Il ne coupe pas un vrai PostgreSQL : je n'ai pas observé un vrai délai de connexion du pool.
- **Je n'ai pas relu en entier `docs/decisions.md` ni `docs/projet.md`**, contrairement à ma fiche. J'ai lu la revue, la partie 1.18 et le code concerné : le changement est purement technique et ne touche aucune décision du journal.
- **Les dépendances** : j'ai copié le `jeu/node_modules` de la copie principale dans la copie isolée, pour faire tourner les tests. Le fichier de verrouillage est identique, et ce dossier est ignoré par git. Il y reste pour une relecture ; on peut l'effacer.
- **Les tests du navigateur n'ont pas tourné.**
- **Rien n'a été ouvert sous `jeu/textes/` ni `docs/essai/`.** Le contrôle lit lui-même le lot de textes, sans que je l'ouvre.
