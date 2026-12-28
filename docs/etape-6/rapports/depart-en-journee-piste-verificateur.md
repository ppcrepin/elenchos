<!-- Confirmation du Vérificateur sur la piste à chaque calcul, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La piste à chaque calcul : la confirmation du Vérificateur

**Confirmé sauf : (1) une borne à écrire maintenant : si le test d'égalité ne fait pas zéro sur le code de la branche après cette correction, la question va au porteur, sans troisième correction ; (2) quatre ajouts aux sept demandes ; (3) la ligne « D-187 sans délai » doit porter ses deux chiffres, pas le seul 13,9 %.**

## 1. L'article 13 est appliqué tel quel. Ce n'est pas encore un moment pour le porteur.

**« Sans règle nouvelle » : je confirme, sur description.**
- L'extension ne choisit ni quelle manche sauver ni où placer un proche. Elle fait rendre au moteur le même résultat, qu'il calcule une fois ou trois.
- Sans réponse qui arrive, rien ne change entre deux calculs. Qu'une ouverture déplace un proche dans une autre manche (famille 58) est un défaut de construction, pas un choix de jeu.
- « Une lecture ne fixe rien », « une ouverture ne fixe que ce qu'elle montre » et « la manche ouverte l'emporte » sont tenus. C'est la lettre de D-187 point 9.
- Le critère n'a pas bougé. Aucun chiffre du critère n'existe. La liste des familles est figée dans la branche (11 chaînes, seuil de dix atteint).

**Pourquoi pas le porteur maintenant.**
- Rien ne fusionne.
- Aucune règle ne change.
- La question serait mal formée sans le premier chiffre.

**Mais une borne manque.**
- L'article 13 dit « Back-end corrige et rejoue », sans dire combien de fois.
- C'est la seconde correction de C sur ce même défaut : la piste après le délai, puis la piste partout.
- Game design écrit lui-même ce que C coûte : des cartes perdues, un chemin de refus, « un moteur plus difficile à expliquer ».
- Texte à ajouter aux demandes à Back-end, en tête :

  « C'est la dernière correction de construction sur le test d'égalité. S'il ne fait pas zéro sur le code de la branche, sur les cinq lignes et au second compte, rien d'autre n'est construit : la question va au porteur, avec D-187 sans délai parmi les options. »

- Ce n'est pas une nouvelle version du critère. C'est l'article 13 avec son « ou » tranché d'avance, dans le sens sévère.

## 2. Les sept demandes : justes, à compléter de quatre lignes

Les sept sont les bonnes, dans le bon ordre. En particulier :
- la demande 4 (la version faussée « piste après le délai seulement », que le test doit prendre) ;
- la demande 5 (ne pas chercher à faire cesser le refus).

**À ajouter.**

- **a. Avant de construire**, Back-end écrit en une phrase à quoi le serveur reconnaît que « la journée est entièrement fixée ».
  - Le signe actuel (« toutes les places écrites sont dans des manches ouvertes, aucune nulle part ») est un indice, pas l'heure.
  - Cohérence compare cette phrase à D-187 point 2.
  - Game design dit ne pas l'avoir lu. Son « sans règle nouvelle » et le mien reposent dessus.
- **b. Dans la demande 2**, rejouer aussi les deux autres blocs de l'article 10 : le jour d'une entrée et le jour de la mise en ligne. Ce sont les cas où des places s'ajoutent hors du délai, donc ceux où la piste peut jouer « plus tard dans la journée ».
- **c. Juste après la demande 2, avant le moteur d'horaires** : V1 et V2 toujours prises, le cas fixe de Cohérence au même écran par les vraies routes. C'est court, et cela ferme la réserve de Cohérence avant d'investir dans la suite. Game design les dit « dus de toute façon », mais ils ne sont pas dans la liste.
- **d. Le coût à 18h.** Un calcul de toute la journée à chaque lecture pendant le délai tombe au pic. Back-end dit l'ordre de grandeur, et confirme que la correction C2 tient encore (pas de transaction d'écriture pendant le délai).

## 3. « D-187 sans délai, l'option simple » : juste d'y figurer, incomplet tel quel

**Elle doit figurer.** C'est la seule option sans chemin de refus propre au délai et sans calcul refait sur un résultat partiel. La proposer est honnête de la part de l'auteur de C.

**Le seul 13,9 % ne dit pas la comparaison.** D-187 point 9 donne deux paires de chiffres.

| Cas | C | D-187 sans délai | Avant D-187 |
|---|---|---|---|
| Aucune manche ouverte pendant le délai | 0 % | 13,9 % | 0 % |
| Une manche ouverte d'elle-même à 18h00:01 | 53,8 % | 67,7 % | 19,0 % |

- Le second cas est celui du joueur présent sur Deviner à 18h, d'après UX. L'avantage de C y est plus mince qu'au premier.
- Le porteur doit voir les deux lignes.

**Ces chiffres sont à refaire avant toute question.** Ils viennent des mondes d'avant, où des cercles de deux membres avaient une manche. La mesure 2 de Game design refait C. Il faut y ajouter D-187 sans délai et le code d'avant, sur les mêmes mondes.

**Texte proposé pour la ligne :**

« D-187 sans délai doit y figurer comme l'option simple, avec ses deux chiffres remesurés à côté de ceux de C (sans ouverture pendant le délai, et avec une manche ouverte à 18h00:01), et ce qu'elle évite : le refus propre au délai. »

**« Simple » n'est pas « recommandé ».** L'ordre des options se décide au premier chiffre, pas maintenant.

## Ce qui est correct, à ne pas retoucher

- Game design renverse sa propre demande (« après le délai seulement ») et le dit.
- « Le zéro vient d'une copie jetable » : il sera refait sur la branche.
- Les quatre mesures « pour comprendre, sans valeur de décision », tenues à part du critère.
- Back-end s'est arrêté au premier écart, sans rien forcer sur le refus.
- Les trois tests sont marqués « en attente de décision », pas désactivés.

## Décisions antérieures touchées

- **D-187 point 9** : la construction C change (la piste à chaque calcul tant que la journée n'est pas fixée). Sa lettre pour la règle 3 est à relire par Cohérence à l'inscription. La phrase « que C ne fait jamais refuser » est fausse : c'est maintenant montré par les vraies routes, avec des cercles valides.
- **D-187 point 2** : tenu, sous la borne à écrire (ajout a).
- **Texte unique, article 13** : appliqué, avec le « ou » tranché d'avance.
- **D-110 point 3, D-065 point 1, règle 3** : non touchés.

## Limites

- **Lu** : les deux rapports, en cinq minutes.
- **Pas lus** : le code, `leCalculUniqueTient`, la relecture de Cohérence. « Sans règle nouvelle » est mon jugement sur une description, comme celui de Game design.
- **Rien n'est mesuré avec réponse en vol.** L'extension peut y changer la perte ou le nombre de refus, dans un sens que personne ne connaît.
- **Le défaut vient de 11 chaînes sur 150 familles.** Un zéro y sera un zéro sur un petit échantillon.
- **Le test d'égalité tourne sur des suites d'ouvertures**, pas sur le moteur d'horaires complet, qui n'existe pas encore.
- **Un membre en pause est joué comme un proche sans réponse.** Si Marie voit la pause, elle sait déjà qu'il n'a pas répondu. Le modèle ne le distingue pas : c'est une limite dite, pas une fuite établie.
- **Rien n'a été vu dans un navigateur.** Ni H7 ni « Continuer » n'ont été joués par les vraies routes.
- **Second regard, pas regard indépendant.**
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-refus-piste-egalite.md
- docs/etape-6/rapports/depart-en-journee-piste-pendant-le-delai.md
