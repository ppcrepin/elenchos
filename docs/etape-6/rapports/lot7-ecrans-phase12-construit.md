# Lot 7 écrans, phase 12 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie : `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, sur `b2d94b1` (fin de la phase 11). Trois commits, un par sujet. Rien n'est poussé, fusionné ni réécrit. `git status` est propre, à part le lien `jeu/node_modules`, non suivi comme au départ.

| Commit | Sujet |
|---|---|
| `b4dd67a` | Constat 1. Le test des deux « Changer » attend la lecture des Réglages avant de retenir. |
| `cd0992b` | Constat 2. Une réponse reçue pour le cercle choisi se range, même dépassée. |
| `dd66948` | Remarque 1. Un test pour une liste des cercles dépassée qui réussit. |

Deux fichiers changent : `cercles.js`, de 28 lignes, et `reglages.test.ts`. Aucun mot nouveau à l'écran.

## À lire d'abord : deux écarts avec la règle demandée

J'ai construit la règle du constat 2 avec deux précisions. Sans elles, la règle reproduisait le défaut qu'elle corrige, ou laissait un écran sans issue. Je les décris ici sans attendre votre accord, pour que vous puissiez les refuser.

**1. « Déjà rangé » se compte à part pour la liste des cercles et pour le cercle.**
- Avec un seul compteur, le défaut du constat 2 revenait par une autre porte. Exemple :
  1. la lecture A attend la réponse d'Amis ;
  2. la lecture B, plus récente, range la liste des cercles ;
  3. la réponse d'Amis arrive : elle serait jetée, puisque B « a déjà rangé » ;
  4. si la lecture d'Amis par B échoue ensuite, l'écran reste sur « Elenchos ne répond pas », alors que la réponse d'Amis est arrivée.
- Avec deux compteurs, la réponse d'Amis se range, car aucune lecture plus récente n'a rangé de cercle.

**2. Un échec de la dernière lecture se note même si une lecture plus ancienne a rangé la liste depuis son départ.** La clause « si rien n'a été rangé depuis son départ » est tenue autrement, par la garde qui existait déjà : jamais de panne sur un cercle déjà à l'écran.
- Prise à la lettre, la clause laissait un écran vide, occupé, sans issue. Exemple :
  1. A range la liste ;
  2. B, la dernière lecture, échoue ; l'échec n'est pas noté, puisque A a rangé quelque chose depuis le départ de B ;
  3. la lecture du cercle par A échoue ensuite, mais A n'est pas la dernière lecture ; son échec n'est pas noté non plus.
- Personne ne note la panne, et l'écran attend pour toujours.
- Avec ma variante, la dernière lecture laisse bien un état final : le cercle, la panne avec « Réessayer », « pas encore servi », ou la sortie de la session. *Corrigé en phase 13, d'après le constructeur :* j'avais écrit qu'elle le laisse « toujours », et c'était faux. Une liste plus ancienne, rangée après elle, effaçait cette panne ou « pas encore servi ». Si son cercle échouait ensuite, l'écran restait vide, occupé, sans « Réessayer » (revue de la phase 12, constat 1, corrigé par `da18252`).
- Le prix à payer est le cas (b) ci-dessous : la panne peut se montrer un instant, puis le cercle la remplace quand la réponse lente arrive.

## 1. Constat 1 : le test S3 était instable

**La cause, confirmée par lecture.** Les Réglages lisent eux aussi `GET /api/cercles` à chaque retour par Moi (`reglages.js`, l. 218, en même temps que `GET /api/reglages`). Si cette lecture arrivait au faux serveur après le passage en « retenir », elle était retenue à la place de celle de « Changer ».

**La correction (test seul).** Avant de passer en « retenir », le test attend que les deux lectures des Réglages soient arrivées au serveur. Il compte pour cela les `GET /api/reglages` et les `GET /api/cercles` reçus. Le code de l'application ne change pas.

**La stabilité.**

| Série | Passages | Échecs |
|---|---|---|
| Le test S3 seul, à la suite | 14 | 0 |
| Le test S3 seul, quatre à la fois (`xargs -P 4`) | 16 | 0 |
| Les neuf autres tests de Le Cercle en échec ou croisé (phases 9 et 10, (a) à (e), remarque 1), quatre séries à la fois | 12 séries, 108 tests | 0 |

Avant la correction, je n'avais pas reproduit l'échec : 0 sur 12 passages, quatre à la fois. La revue en avait vu 2 sur 33.

**Les autres tests ont-ils la même faiblesse ? Non.**
- Le test « Amis reste » ne retient que la lecture d'un cercle (`POST /api/cercle/voir`), que les Réglages ne font pas.
- Les tests des phases 9 et 10 ne retiennent rien. Ils coupent toute lecture de la liste, puis rendent toutes les suivantes, et la lecture des Réglages n'entre dans aucune de leurs assertions.

## 2. Constat 2 : une lecture réussie était jetée quand la suivante échouait

**La règle construite**, dans `chargerCercle` (`jeu/public/ecrans/cercles.js`).
- **Les échecs.** Un échec, coupure ou refus, ne se note que s'il vient de la dernière lecture partie (l. 395 pour la liste, l. 418 pour le cercle). Il ne se note jamais sur un cercle déjà à l'écran : c'est la garde de `noterLaPanne`. Une lecture plus ancienne ne touche donc ni la panne, ni la demande de feuille.
- **La liste reçue** se range, sauf si une lecture partie après elle en a déjà rangé une (l. 406 : `if (lecture < listeRangee) return;`).
- **Le cercle reçu** se range s'il est encore le cercle choisi, et si aucune lecture partie après elle n'a déjà rangé un cercle (l. 430 : `if (choisi !== memoire.choisi || lecture < cercleRange) return;`). Rangé après une panne, il l'efface, et la main va à son titre (l. 432).
- **Les compteurs** sont trois : `derniere`, `listeRangee` et `cercleRange` (l. 1180 à 1182).
- **La demande de feuille** reste gardée comme aux phases 10 et 11. Seul `noterLaPanne` y touche, et seulement pour la dernière lecture. Une lecture dépassée qui range ne la touche pas non plus.

**Les tests.** Ils sont dans `reglages.test.ts`, à partir de la l. 503. Ils utilisent une aide nouvelle, `leCercleQuiRetient` (l. 197) : Le Cercle est ouvert sur Famille, et le test retient les réponses qu'il veut, puis les rend dans l'ordre qu'il veut. Dans les cas (a) à (d), le joueur choisit Amis sur un réseau lent (la lecture A), puis un retour au premier plan relance une lecture (B).
- (a) La réponse d'Amis arrive, puis l'échec de B : Amis reste.
- (b) L'échec de B arrive, puis la réponse d'Amis : Amis remplace la panne. Même si la main de VoiceOver était sur « Réessayer », elle va au titre du cercle.
- (c) L'échec de A, puis la réponse de B : Amis, et la panne ne se montre jamais entre les deux (un relevé de chaque titre dessiné le vérifie).
- (d) La réponse de B, puis celle de A : la réponse de B reste.
- (e) Famille est relue en retard, et Amis est choisi entre-temps. Le test se joue dans les deux ordres : la réponse de Famille arrive après celle d'Amis (c'est l'ancien test « Amis reste », qu'il remplace), ou avant elle. Dans les deux cas, l'écran montre Amis, et Famille ne s'affiche jamais.

Les tests S3, de la phase 9 et de la phase 10 passent toujours.

## 3. Remarque 1 : une réussite dépassée à la première attente

Le test est dans `reglages.test.ts`, l. 604, sous le titre « deux relectures de la liste ; la récente rangée, l'ancienne arrivée ensuite : « Tes cercles » propose la récente ».
- Deux retours au premier plan lancent deux lectures de la liste.
- La liste de la seconde lecture est rangée.
- La liste de la première arrive ensuite. Elle est plus ancienne, et ne compte qu'un cercle. Elle ne range rien.
- « Tes cercles » propose Famille et Amis.

## Les contre-épreuves

Chaque garde est retirée seule, puis les dix tests de Le Cercle sont joués. Après chaque contre-épreuve, `cercles.js` est rendu, et `cmp` le dit identique.

Les dix tests : phase 9, phase 10, S3, (a), (b), (c), (d), les deux (e), et la remarque 1.

| Ce qui est retiré | Ce qui tombe |
|---|---|
| Rien (témoin) | rien |
| Tout `cercles.js` remis à la phase 11 (`b2d94b1`) | (a) et (b) : le défaut du constat 2 |
| L'échec de la liste noté seulement pour la dernière lecture (l. 395) | S3 |
| L'échec du cercle noté seulement pour la dernière lecture (l. 418) | (c) : la panne se montre entre les deux |
| La liste déjà rangée par une lecture plus récente (l. 406) | la remarque 1 : Famille seule dans la feuille |
| Le cercle déjà rangé par une lecture plus récente (l. 430) | (d) : « Amis, la vieille réponse » remplace la récente |
| Le cercle encore le choisi (l. 430) | (e), Famille arrivée avant Amis : Famille se montre un instant |
| La panne effacée et la main posée au cercle rangé (l. 432) | (b) : la main reste perdue |
| La garde de `noterLaPanne` (phase 9) | phase 9 : « la feuille ne revient pas » |
| La condition de `enPanne` (phase 10) | phase 10 et S3 : une feuille vide |

Chaque garde a donc au moins un test qui tombe sans elle. Pour la ligne de la panne effacée, la première version du test (b) passait sans elle : la main revenait au titre par `rendre` (`app.js`). Il pose désormais la main sur « Réessayer » avant que la réponse d'Amis arrive, et il tombe sans la garde.

## Les vérifications

Toutes ont tourné au premier plan, après le dernier commit (`dd66948`). La base jetable était au port 55114 ; elle est arrêtée, et `(base jetable du lot)` est effacé.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | 0 ; 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle, avec la base | 794 sur 794, en 176 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, en 255 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 320 sur 320, en 265 s |
| Navigateur, seconde part, une deuxième fois | 320 sur 320, en 286 s |

La suite du navigateur compte 565 tests. Elle en comptait 559 à la phase 11 : l'ancien « Amis reste » est remplacé par (e), et sept tests sont ajoutés, soit (a), (b), (c), (d), (e) dans ses deux ordres et la remarque 1.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

## Ce que je n'ai pas pu vérifier

- Rien sur un vrai téléphone, pas de passe WebKit, et VoiceOver n'est pas écouté.
- Le vrai délai de 15 s du client n'est pas joué : les tests retiennent les réponses du faux serveur.
- Je n'ai pas reproduit moi-même l'échec du test S3 avant sa correction. La stabilité repose sur les 30 passages sans échec, et sur la cause lue dans le code.
- Les sous-écrans (Inviter, un proche, les titres) gardent leurs propres lectures, non numérotées. C'est lu dans le code, pas joué.
- La fusion avec le lot A n'est pas tentée : `chargerCercle`, `noterLaPanne` et `enPanne` y seront à reprendre à la main.
- La version en ligne n'est pas mesurée.
