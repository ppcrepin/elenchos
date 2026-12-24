<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 12 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, commits `b4dd67a`, `cd0992b`, `dd66948` après `b2d94b1`. Je n'ai rien modifié, commité ni poussé : la copie est propre, seul `jeu/node_modules` reste non suivi.

## Verdict

**À reprendre**, pour un seul point, court à corriger. La règle nouvelle crée un écran figé, vide, sans « Réessayer » (constat 1). C'est exactement ce que la précision 2 dit empêcher. Le défaut n'existait pas à la phase 11. Tout le reste tient : le test S3 est stable, les cinq cas et la remarque 1 passent, chaque garde a un test qui mord.

## Les vérifications

Toutes à `dd66948`, au premier plan. Base jetable au port 55051.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle`, sortie dans un fichier, lue | code 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | code 0, 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle, avec la base | 794 sur 794, 167 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, 272 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 320 sur 320, 308 s |

Le navigateur compte bien 565 tests.

## Les contre-épreuves

Dans `(copie de sonde de la revue)`, sur les dix tests de Le Cercle. Après chacune, `cercles.js` est rendu et `cmp` le dit identique à celui de `(copie du lot 7 écrans)`.

| Ce qui est retiré | Ce qui tombe |
|---|---|
| Rien (témoin) | rien, 10 sur 10 |
| L. 395, l'échec de la liste noté pour la dernière lecture seulement | S3 |
| L. 418, l'échec du cercle noté pour la dernière lecture seulement | (c) |
| L. 406, la liste déjà rangée par une lecture plus récente | la remarque 1 |
| L. 430, `lecture < cercleRange` | (d) |
| L. 430, `choisi !== memoire.choisi` | (e), Famille arrivée avant Amis |
| L. 432, la panne effacée au cercle rangé | (b) |
| Tout `cercles.js` remis à `b2d94b1` | (a) et (b) |
| L. 449, « jamais de panne sur un cercle déjà à l'écran » | aucun des dix ; mais le test de la l. 295 de `reglages.test.ts` tombe (70 sur 71 sur `reglages`, `cercles`, `cercle-vu`) |

Les huit résultats que j'ai rejoués confirment ceux de l'auteur. La dernière ligne est une contre-épreuve à moi : la garde sur laquelle repose la précision 2 est bien couverte, par un test plus ancien.

## Les réponses

**1. Les deux précisions.**
- **La précision 1 est juste.** Sonde Z2, dans les deux ordres : B range la liste, la réponse d'Amis de A se range quand même, l'échec de B ne l'efface pas. Final : « Amis ▾ ».
- **La précision 2 est juste dans son exemple, fausse dans sa promesse.** Son exemple (sonde Z3) finit bien sur la panne avec « Réessayer », qui marche. Mais « la dernière lecture laisse toujours un état final » est faux : voir le constat 1.
- **Une panne qui reste alors que la bonne réponse est arrivée : je n'en ai trouvé aucune**, ni en sonde ni à la lecture.
- **Un cercle affiché qui n'est plus le choisi : aucun.**

**2. Les cinq cas et la remarque 1.** Rejoués : 10 sur 10 au témoin, puis 12 séries jouées quatre à la fois, 108 tests, 0 échec.

**3. Le constat 1 de la phase 11 : stable.**
- Le test S3 seul : 10 passages à la suite, 16 quatre à la fois, 24 huit à la fois. 50 passages, 0 échec.
- Les autres tests n'ont pas la même faiblesse. `chargerReglages` (`reglages.js`, l. 218) ne lit la liste qu'une fois par retour. Les tests (a) à (e) et la remarque 1 ne quittent jamais Le Cercle : aucune lecture d'un autre écran ne peut être retenue à la place.

**4. Les sous-écrans : non touchés.**
- Joué pour un proche (sondes P1 et P2), avec deux lectures en cours. L'écran du proche reste. Au retour, Le Cercle montre la réponse récente, pas la vieille.
- Inviter et les titres : lus dans le code seulement. Ils sortent avant la prise de numéro, comme le proche.

**5. Les contre-épreuves** : neuf, ci-dessus. La sonde est effacée.

**6. Ce que le rapport ne dit pas** : voir la fin.

## Les constats

**1. Un écran figé, vide, sans « Réessayer ».**
- Lieu : `jeu/public/ecrans/cercles.js`, l. 407 à 409, avec la l. 418.
- Ce qui ne va pas : une liste dépassée qui se range efface la panne notée par la dernière lecture. Si sa lecture du cercle échoue ensuite, personne ne note plus rien : elle n'est pas la dernière.
- Ce que vit le joueur (sonde Z1) :
  1. il choisit Amis sur un réseau lent (lecture A, liste en attente) ;
  2. un retour au premier plan relance une lecture (B), qui échoue : « Elenchos ne répond pas », avec « Réessayer » ;
  3. la liste de A arrive : la panne s'efface ;
  4. le cercle de A échoue : l'écran reste vide, en attente, sans titre ni « Réessayer ».
- Preuve : état final relevé `h1: null, busy: true`, boutons : les trois onglets seulement. Même résultat avec une erreur 500 (Z1bis).
- Issue : toucher l'onglet Le Cercle relance une lecture, et Amis s'affiche. Ce n'est donc pas sans issue, mais rien ne l'indique.
- Même défaut avec « pas encore servi » (sonde Z5) : B répond « introuvable », la liste de A arrive, le cercle de A échoue. Écran vide au lieu de « Bientôt ici ».
- Nouveau dans cette phase : à `b2d94b1`, la liste dépassée était jetée, et la panne restait (lu dans le code ; ma sonde n'y a pas rendu de relevé).
- La règle demandée, prise à la lettre, a le même trou : il ne vient pas des deux précisions.
- Étroit : deux lectures en cours, et deux échecs dans cet ordre.
- Correction proposée, **essayée en sonde** : une liste dépassée range la liste, mais ne touche ni la panne ni « pas encore servi ». Seul le cercle rangé les efface.
  - l. 407 à 409 : mettre `memoire.pasEncoreServi = false` et l'effacement de la panne sous `if (lecture === derniere)` ;
  - après la l. 431 : ajouter `memoire.pasEncoreServi = false;`.
- Résultat de l'essai : Z1 et Z1bis finissent sur la panne avec « Réessayer », Z5 sur « Bientôt ici ». Les sondes Z2, Z3, Z4 et P1 gardent le même état final. `reglages`, `cercles` et `cercle-vu` : 71 sur 71.
- Il manque un test pour ce cas : la sonde Z1 peut servir de base.
- Gravité : moyenne.

## Les remarques

**1. Une réponse ancienne remplace un « introuvable » plus récent** (sonde Z4). B répond « introuvable » : « Bientôt ici ». La liste ancienne de A arrive et réussit : « Famille ▾ ». Défendable, mais le rapport n'en parle pas. À trancher : laisser, ou le dire.

**2. Quatre tests concluent sur « rien n'a bougé en 300 ms »** : (a), (d), (e) et la remarque 1. Sur une machine très chargée, ils passeraient à tort plutôt que de tomber. Les contre-épreuves montrent qu'ils mordent en charge normale. Rien à corriger maintenant.

## Ce que le rapport ne dit pas

- Le constat 1, et la phrase fausse qui le couvre : « la dernière lecture laisse toujours un état final ».
- La remarque 1.
- « `cercles.js`, de 28 lignes » : 21 ajoutées et 7 retirées.
- Le reste est exact : les lignes 395, 406, 418, 430, 432 et 1180 à 1182 ; les tests aux lignes 197, 503 et 604 ; 565 tests ; aucun mot nouveau à l'écran.

## Migration : non

Les commits ne touchent que `jeu/public/ecrans/cercles.js` et `jeu/tests/navigateur/reglages.test.ts`.

## Limites

- Rien sur un vrai téléphone, pas de passe WebKit, VoiceOver non écouté.
- Les sondes retiennent les réponses du faux serveur : le délai réel de 15 s n'est pas joué.
- La correction proposée est essayée sur trois fichiers du navigateur, pas sur la suite entière.
- La sonde Z1 jouée sur le code de la phase 11 a bouclé sans fin (elle attendait une demande que ce code n'envoie pas). J'ai arrêté ses deux processus. L'absence du défaut à la phase 11 est donc lue, pas jouée.
- Inviter et les titres, la reconnexion et le changement de session : lus, pas joués.
- La base est arrêtée ; `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés. Une autre base (port 55107) et un Chromium d'un autre travail tournent sur la machine : je n'y ai pas touché.
- Mes sorties sont dans `(scratchpad de la session) rev51/`. Les sondes : `(scratchpad de la session) rev51/sonde.test.ts`. Leurs relevés : `sonde1.txt`, `sonde2.txt` et `sonde-corrige.txt`, au même endroit.

Renvois : revue de la phase 11, constats 1 et 2, remarque 1 ; rapport `docs/etape-6/rapports/lot7-ecrans-phase12-construit.md`.
