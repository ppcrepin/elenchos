<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 11 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, commit `b2d94b1` après `93f835f`. Je n'ai rien modifié, commité ni poussé : la copie est propre, seul `jeu/node_modules` reste non suivi.

## Verdict

**OK avec corrections.** La garde de numéro fait ce qu'elle annonce, et les quatre tests mordent. Mais le test nouveau de la sonde S3 est instable : il est tombé une fois dans ma suite complète (constat 1). Et la garde jette aussi une lecture réussie quand la suivante échoue (constat 2).

## Les vérifications

Toutes sur `b2d94b1`, au premier plan.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | code 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | code 0, 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle, base jetable au port 55048 | 794 sur 794, 158 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, 239 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | **313 sur 314**, code 1, 302 s |

- Le test tombé est celui de la sonde S3 (`reglages.test.ts`, l. 405) : « Tes cercles » n'arrive pas en 30 s (l. 438). Voir le constat 1.
- Le navigateur compte bien 559 tests.
- La base est arrêtée ; `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés.

## Les contre-épreuves

Dans `(copie de sonde de la revue)`, sur les quatre tests de Le Cercle en échec. Après chacune, `cercles.js` est rendu et `cmp` le dit identique à celui de `(copie du lot 7 écrans)`.

| Ce qui est retiré | Phase 9 (liste muette) | Phase 10 (panne ancienne) | S3 (deux « Changer ») | Amis reste |
|---|---|---|---|---|
| Rien (témoin) | passe | passe | passe | passe |
| La garde de numéro (`depassee` réduite à `pour !== generation`) | passe | passe | tombe : la feuille n'arrive pas (30 s) | tombe : « Famille ▾ » au lieu d'« Amis ▾ » |
| La garde de `noterLaPanne` (l. 441) | tombe : « la feuille ne revient pas » | passe | passe | passe |
| La condition de `enPanne` (l. 1094) | passe | tombe : une feuille vide relevée | tombe : la feuille trouvée vide | passe |

Les neuf résultats de l'auteur sont confirmés.

## Les réponses

1. **La garde de numéro : oui.**
   - La sonde S3 passe avec la garde et tombe sans elle.
   - Une lecture ancienne qui réussit après le choix d'un autre cercle ne range plus rien : Amis reste.
2. **Ce que la garde pourrait casser.**
   - **Une lecture unique ne se croit jamais dépassée.** Le numéro est pris au départ, et seul un autre départ le dépasse. Le reste de la suite du navigateur passe.
   - **Les sous-écrans : inchangés.** Inviter, un proche et les titres sortent avant la prise de numéro (l. 384 à 387). Une lecture principale déjà partie reste donc la dernière et se range comme avant. C'est lu dans le code, pas joué.
   - **Premier plan, reconnexion, changement de session : rien de cassé.** Chaque relecture de l'état relance `chargerCercle`, qui prend un numéro neuf. `oublierLeCercle` ne remet pas `derniere` à zéro, et n'en a pas besoin. C'est lu dans le code, sauf le retour au premier plan, joué par ma sonde A.
   - **Aucun écran figé trouvé.** La dernière lecture finit toujours par ranger le cercle, noter la panne, ou sortir de la session. Mais elle peut noter une panne alors que la bonne réponse est arrivée : c'est le constat 2.
3. **Les tests des phases 9, 10 et 11 mordent** : voir les contre-épreuves. Celui de S3 est instable (constat 1).

## Les constats

**1. Le test de la sonde S3 est instable.**
- Lieu : `jeu/tests/navigateur/reglages.test.ts`, l. 414 à 419 (`changer`), appelé l. 429 et 433.
- Ce qui ne va pas : le test passe en mode « retenir » dès que l'écran des Réglages est là. Or les Réglages lisent eux aussi `GET /api/cercles` (`reglages.js`, l. 218), à chaque retour par Moi. Si cette lecture arrive au faux serveur après le passage en « retenir », elle est retenue à la place de celle de « Changer ». La vraie seconde lecture est alors retenue en troisième et jamais rendue.
- Preuve :
  - un échec dans la suite complète (l. 438, 30 s) ;
  - un échec sur 8 dans la sonde, test joué seul, avec 3 lectures retenues au lieu de 2 ;
  - ensuite 24 passages sans échec, dont 12 joués quatre à la fois.
- Fréquence : 2 échecs sur 33 passages chez moi.
- Correction proposée, non essayée : avant de passer en « retenir », attendre que la lecture des Réglages soit arrivée au serveur. Par exemple, compter les `GET /api/cercles` reçus (`srv.routes()`) : 3 avant le premier « Changer », 5 avant le second.
- Gravité : moyenne. Le code n'est pas en cause, mais un test qui tombe une fois sur quinze fera douter de la suite.

**2. Une lecture réussie est jetée quand la suivante échoue.**
- Lieu : `jeu/public/ecrans/cercles.js`, l. 392, 394 et 413.
- Ce qui ne va pas : une lecture dépassée s'arrête même si elle rapporte le bon cercle, et la dernière lecture peut échouer.
- Ce que vit le joueur : il choisit Amis sur un réseau lent. L'application revient au premier plan, ce qui relance une lecture, et celle-ci échoue. La réponse d'Amis arrive, mais l'écran reste sur « Elenchos ne répond pas ». « Réessayer » le sort de là.
- Preuve (sonde A) : avec la garde, l'écran reste en échec après l'arrivée d'Amis. Sans la garde, il montre « Amis ▾ » avec ses trois membres.
- C'est nouveau dans ce commit, mais étroit : il faut deux lectures en cours et l'échec de la plus récente.
- Correction proposée, non essayée :
  - un échec ne se note que pour la dernière lecture, comme aujourd'hui ;
  - une réussite se range si aucune lecture plus récente n'a déjà rangé, et si son cercle est encore le cercle choisi.
- Gravité : faible. On peut aussi l'accepter et le dire dans le rapport.

## Les remarques

**1. Le test « Amis reste » ne joue que la seconde attente.** La lecture retenue est celle du cercle choisi (l. 413). Une réussite dépassée à la première attente (l. 394) n'a pas de test propre ; S3 y joue seulement l'échec.

## Ce que le rapport ne dit pas

- Les constats 1 et 2 ci-dessus. Le rapport annonce 314 sur 314 : possible, puisque le test passe le plus souvent.
- La phrase « Seule la plus récente range ce qu'elle reçoit » est exacte, mais son revers manque : si la plus récente échoue, rien de ce qui est reçu n'est rangé.
- Le reste est exact :
  - deux fichiers, 94 lignes ajoutées et 5 retirées ;
  - les lignes 390, 392, 394, 413 et 1168 ;
  - les tests aux lignes 405 et 450 ;
  - aucun mot nouveau à l'écran ;
  - la remarque 1 de la phase 10 est bien laissée à UX.

## Migration : non

Le commit ne touche que `jeu/public/ecrans/cercles.js` et `jeu/tests/navigateur/reglages.test.ts`.

## Limites

- Rien sur un vrai téléphone, pas de passe WebKit, VoiceOver non écouté.
- Les sondes retiennent les réponses du faux serveur : le délai réel de 15 s du client n'est pas joué.
- Les deux corrections proposées ne sont pas essayées.
- L'échec de la suite complète n'a pas de relevé des routes. Je le rattache au constat 1 par sa ligne et son délai, identiques à l'échec relevé dans la sonde.
- Les sous-écrans, la reconnexion et le changement de session sont lus dans le code, pas joués.
- Le port 55114 de la base de l'auteur n'est pas vérifiable.
- Aucune fusion avec le lot A n'est tentée, et la version en ligne n'est pas mesurée.
- Mes sorties de travail sont dans `(scratchpad de la session) rev48/`. Le fichier des sondes a disparu avec la copie de sonde.

Renvois : revue de la phase 10, constat 1 et remarque 1 ; rapport `docs/etape-6/rapports/lot7-ecrans-phase11-construit.md`.
