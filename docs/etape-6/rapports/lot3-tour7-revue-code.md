<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 3, septième tour : la revue de code

## Verdict : OK avec corrections

La règle est construite comme elle est écrite, et l'écriture atomique est juste. Deux constats, dont aucun ne demande de toucher au code avant la réponse de Back-end : l'écart à la règle que Game design vient de corriger (le côté qui change), et une course que l'écriture ne couvre pas, à écrire dans les limites.

## Les vérifications

Toutes sur `f876566`, dans la copie, avec la base jetable du port 55040.

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | 0 et 0 |
| Contrôle (fichier lu) | 0, « Contrôle : OK » |
| Construction | 0, 180 sur 180 |
| Tests des règles | 106 sur 106 |
| Tests de l'interface | 42 sur 42 |
| Socle entier | 779 sur 779, en 139 secondes |
| Navigateur, en deux parts | 174 + 165 = 339 sur 339, à la première passe |
| Contre-épreuves refaites | 6 sur 9, toutes prises |
| Migrations touchées par le tour | aucune |

## La règle, cas par cas

| Cas | Ce que fait le code | Tenu |
|---|---|---|
| Première lecture | Annonce une tension, écrit la ligne (`badges.ts`, l. 280 à 285) | Oui |
| Relecture jusqu'au lundi 18h | Redit la tension du jour si elle est encore nette, n'ajoute rien (`phrases.ts`, l. 94 à 96) | Oui (Éli) |
| Réponse en retard | La tension rendue nette attend le dimanche suivant | Oui (Éli, Hugo, Léa) |
| Plus nette à la relecture | Sort des deux listes ; aucune autre n'est annoncée | Oui (Kim) |
| Plus nette, lue, puis nette de nouveau le même soir | Pas redite ce soir-là, annoncée de nouveau le dimanche suivant | Oui (Olga, et ma sonde 2) : voir la remarque 1 |
| Deux premières lectures au même instant | La seconde attend, puis n'écrit rien | Oui (ma sonde, cas 4) ; la limite 4 du rapport est exacte |
| Centre exactement à 1/2 | Pas redite, reste annoncée | Oui, par le test des règles pures seul |
| Tension qui change de côté | Redite, du côté d'aujourd'hui | Construit comme le rapport le dit ; contraire à la règle corrigée (constat 1) |

## L'écriture atomique

**Le raisonnement.** Après la première lecture, plus rien n'écrit la ligne par valeur :
- les deux écritures de première lecture ne font plus rien (`ON CONFLICT DO NOTHING`, et `WHERE jour < $2`, que la base revérifie après l'attente) ;
- les deux écritures de relecture sont des masques (« retirer ces bits »). Deux masques donnent le même résultat dans les deux ordres, et rejouer un masque ne change rien.

Il en découle :
- **Aucune tension ne revient**, puisque personne n'ajoute.
- **« Parmi elles » tient.** Le masque simple ne retire que la tension du jour ; il ne part que si toute la liste d'avant, telle que lue, est nette, et cette liste ne peut que rétrécir.
- **L'ordre « la ligne, puis les réponses » sert.** Une relecture qui voit une tension dans la ligne a lu ses réponses après la validation de la lecture qui l'a écrite.
- **Les transactions sont en READ COMMITTED**, le réglage par défaut : aucun autre niveau n'est demandé dans `transaction.ts`. Le raisonnement en dépend.

**Le test : une vraie course**, entre deux transactions ouvertes en même temps, sur une table de même forme. À chaque fois, la seconde écriture attend bien la première.

| Cas | Départ (nettes, avant) | Résultat |
|---|---|---|
| Masque simple et masque double, dans les deux ordres | 7, 6 | 4, 4 dans les deux ordres |
| Deux écritures par valeur (le tour 6) | 7, 6 | 5 : le retrait de la première est perdu |
| Deux premières lectures | ligne du dimanche d'avant | la seconde touche 0 ligne |
| Masque double sur une liste d'avant absente | 7, absente | 4, absente |

**Ce que j'ai trouvé qui passe à travers** : une seule suite, au constat 2. Elle ne casse ni « parmi elles » ni « une relecture n'ajoute rien ».

## Constats

**1. Le côté qui change : le code redit la tension de l'autre côté. Écart à la règle corrigée par Game design.**
- Fichier : `jeu/src/regles/phrases.ts`, l. 94 à 96 ; `jeu/src/serveur/badges.ts`, l. 255 à 261.
- Ce qui ne va pas : à la relecture, la tension du jour est redite dès qu'elle est nette et hors du milieu exact. Rien ne regarde le côté. La phrase est écrite d'après le portrait de la relecture : elle peut dire « la sécurité » trois heures après « la liberté ».
- La règle corrigée (`phrase-dimanche-relue-game-design.md`) : dans ce cas, la tension n'est pas redite, et elle reste annoncée.
- Preuve : lecture du code ; le rapport du constructeur le dit lui-même (« le côté qui change »). Aucun test ne couvre ce cas, dans un sens ou dans l'autre.
- Correction : aucune proposée, elle attend Back-end.
- **Les autres chemins qu'une réponse en retard, avant le lundi 18h :**
  - **Une correction d'étiquette** (règle 20, erratum « etiquette »). Elle change `sens` et `pole` sur place, sans date, et tout calcul refait la voit. L'en-tête de `badges.ts` (l. 19 à 22) le dit : « Faite un lundi à 10h, elle peut changer la phrase du dimanche, relue avant 18h. » Une garde qui compare « avec et sans la réponse en retard » ne la voit pas.
  - **Un texte sorti des portraits, si le retrait est daté du dimanche même**, après la première lecture (`badges.ts`, l. 113 à 116 ; `textes.ts`, l. 319 à 325). Un retrait fait le lundi est daté du lundi : la phrase du dimanche ne le voit pas.
  - Je n'en vois pas d'autre. Aucune route n'efface ni ne modifie une réponse. L'entrée se fait une fois, avant tout cercle.
- Un fait pour Back-end : la colonne `reponse.en_retard` existe (`routes/repondre.ts`, l. 309). Elle marque toute réponse en retard, lue avant ou après la première lecture.

**2. Un retrait décidé sur une vue périmée arrive après une relecture qui a redit la tension. Mineur, à écrire dans les limites.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 279 à 293.
- Le scénario, sur une tension annoncée à 18h05 :
  1. elle cesse d'être nette ;
  2. une relecture A le voit et prépare son retrait ;
  3. elle redevient nette ;
  4. une relecture B la redit au joueur, et n'écrit rien ;
  5. l'écriture de A arrive et la retire.
- Résultat : la ligne ne la porte plus, alors que le joueur vient de la relire. Elle lui est annoncée de nouveau le dimanche suivant.
- Preuve : ma sonde 1, sur le modèle du test de Jo. Relecture B : « Entre sécurité et liberté… », ligne à 1. Après l'écriture de A : ligne à 0. Le dimanche suivant : la même phrase, de nouveau.
- Gravité : il faut une perte et un retour de netteté pendant la durée de deux demandes du même joueur. En pratique, deux corrections coup sur coup. Le dommage est une redite.
- Le rapport dit « le prix disparaît » : c'est vrai pour une tension qui revient, pas pour celle-ci, qui part à tort.
- Correction : l'écrire dans les limites du rapport et dans le commentaire de `badges.ts` (l. 266 à 276). Pas de code : le fermer demanderait un verrou sur la ligne dès sa lecture.

## Remarques

1. **La phrase du soir dépend des relectures faites entre-temps.** Une tension annoncée à 18h05 cesse d'être nette, puis le redevient le même soir. Sans relecture entre les deux, elle est redite. Avec une relecture entre les deux, elle ne l'est plus, et revient le dimanche suivant (ma sonde 2 ; Olga). C'est conforme à la règle écrite. À faire confirmer par Game design avec les deux autres choix.
2. **Le test d'Ivo ne met pas en scène une relecture.** Sa lecture A lit la ligne du dimanche d'avant : c'est une première lecture, dont l'écriture ne fait rien. Le test garde bien l'ordre des lectures (contre-épreuve 3 prise), mais son titre et le rapport parlent d'un retrait.
3. **Le milieu exact à la relecture n'a pas de test dans le socle.** Seul le test des règles pures le garde (contre-épreuve 5).
4. **Le test d'Ivo dépend du texte d'une requête** (`/FROM reponse r JOIN texte/`). Le rapport le dit, et le test échoue net si elle change.
5. **Remarque a du tour 6** : le commentaire proposé pour la migration 0013 est fidèle au code, y compris « relue le même dimanche, elle n'annonce aucune tension ».

## Les constats du tour 6, un par un

| Tour 6 | Dit fait | Vérifié |
|---|---|---|
| Constat 1 (lignes anciennes) | Limite réécrite | Oui, dans le rapport ; le comptage reste à l'intégration |
| Constat 2 (deux tensions le même dimanche) | Règle construite | Oui |
| Constat 3 (écriture atomique) | Fait | Oui, voir plus haut |
| Constat 4 (sans le droit) | Écrit dans les limites | Oui, et dans `badges.ts`, l. 272 à 274 |
| Remarque a | Texte fourni, pas posé | Oui, la migration est intacte |
| Remarque b | `roles.ts` | Oui, l. 59 à 62 |
| Remarque c | Comparaison à l'essai | Oui ; le test exige plus de 20 écarts parcourus |
| Remarque d | Test des règles pures | Oui, `journees.test.ts`, l. 1007 |

## Les contre-épreuves refaites

Six sur neuf. Après chacune, la copie de sonde est restaurée et son diff est vide.

| N° | Ce que j'ai cassé | Ce qui tombe |
|---|---|---|
| 2 | La relecture choisit comme une première lecture | Éli, Kim, Léa, Rémi, Hugo, Olga, et le test des règles pures |
| 3 | La ligne lue après les réponses | Ivo |
| 4 | Une écriture par valeur | Jo |
| 5 | La tension du jour redite au milieu exact | Le test des règles pures, seul |
| 6 | Deux tensions du jour : la première annoncée | Rémi |
| 7 | Une liste d'avant absente comptée vide | Rémi |

Je n'ai pas refait les 1, 8 et 9.

## Le test instable « le joueur inscrit »

**Il ne vient pas de ce tour.** Deux preuves :
- **Il échoue aussi sur `b1f7b31`, le commit d'avant le tour.** Fichier `entree.test.ts` lancé en entier trois fois : un échec, le même (10 secondes dépassées en attendant l'écran « Rejoindre », l. 437).
- **Aucun fichier du tour n'est chargé par ce test.** J'ai suivi ses imports par programme : 18 fichiers, aucun des huit que le tour change. Le test parle à un serveur joué par le test, pas au vrai. Le tour ne touche ni `web`, ni `public`, ni `pages`, ni `tests/navigateur`.

Les chiffres :

| Commit | Le test seul, 8 fois | Le fichier entier, 3 fois |
|---|---|---|
| `b1f7b31` | 0 échec | 1 échec |
| `f876566` | 2 échecs | 0 échec |

Je ne l'ai pas corrigé.

## Migration : non

- Le tour ne touche aucun fichier de migration : le diff de `jeu/src/base/migrations` est vide.
- **`0015-departs.sql` n'existe pas dans cette copie**, qui s'arrête à `0013-lecture-d-avant.sql`.
- Sur la branche `worktree-agent-a965df2bf9248881a`, lue par `git show`, son empreinte est toujours `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, celle relevée au tour 6.

## Limites

- **Ma vraie course porte sur les requêtes, pas sur la route.** Elle se joue sur une table de même forme, avec les textes des quatre écritures recopiés. Les sondes 1 et 2 passent par le vrai code, mais pas à pas, comme Ivo et Jo.
- **Le constat 1 est lu dans le code, pas rejoué.** Je n'ai pas construit un joueur dont le centre passe de l'autre côté.
- **Les chemins du constat 1** viennent de ma lecture de `badges.ts`, `textes.ts` et `routes/repondre.ts`. Je n'ai pas lu la règle 20 dans `regles.md`, ni aucun fichier de `docs/` hors ceux nommés au brief et l'avis de Game design.
- **Contre-épreuves 1, 8 et 9 : pas refaites.**
- **Le test instable : 11 passes par commit**, c'est peu. La cause n'est pas cherchée.
- **La base de production** : le comptage de `portrait_dimanche` reste à faire à l'intégration.
- **Un incident de session.** La seconde part du navigateur est passée en arrière-plan : le système l'y a mise à l'arrivée du message du coordinateur, je ne l'ai pas lancée ainsi. Elle a fini normalement (165 sur 165), et j'ai attendu sa fin avant toute sonde.
- **Le ménage est fait.** La base est arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés, mes fichiers de travail aussi. La copie est intacte, sur `f876566`, sans diff. Rien n'est commité ni poussé.
