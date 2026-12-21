## Réparation des tests rouges après 2-8, 2-9 et 2-10

*21 décembre 2026. Back-end et Front-end. Non relu (Cohérence, puis Vérificateur). Rien n'est commité. Je n'ai lu aucun texte du lot. Les règles suivies sont celles des lectures de Game design (`etape2-lectures-gd.md`), qui font foi.*

**État.** Les cinq échecs signalés sont réparés. En les cherchant, j'en ai trouvé deux autres de la même famille, qui n'apparaissaient pas à chaque passage, et un trou dans le code : la correction 5 (Le Fidèle à Rejoindre) n'était pas branchée. Tout est corrigé. **Trois passages complets de suite : 793 tests sur 793.**

### Les échecs, un par un

**1. `tests/socle/compte.test.ts:255`, « Apple : l'invité devient un compte… son arrivée s'annonce à Thomas » (modes `roles` et `repli`).**
- **Cause.** Dans ce test, le cercle « Famille » a déjà deux membres, Thomas et Paul. Marie y entre donc en **troisième**. Depuis la correction 1 de Game design (`cercles.ts`, `noter`), l'arrivée du troisième membre lance le cercle : pas de message, pas d'annonce à l'écran, et le score du défi s'efface aussitôt (`produit.md` §5, maquettes 1.10 et 1.15). Le test attendait encore l'ancienne règle.
- **Qui a tort : le test.**
- **Correction** (le test seul) :
  - le titre suit la règle ;
  - Thomas n'a aucune annonce (`annonces` vaut `[]`) ;
  - le score de Marie est effacé (`score_entree` vide).

  L'annonce du **deuxième** membre, faite par le même crochet d'entrée, reste vérifiée au test suivant (Zoé, deuxième membre de « Duo », avec son miroir).

**2. `tests/socle/compte.test.ts:568`, « Rejoindre, pour un joueur inscrit… » (deux modes).**
- **Cause.** C'est la même que pour le 1, et non la correction 5. Le cercle « Autre-C3 » a deux membres, Hugo et un homonyme. Inès y entre donc en troisième, et le test attendait une annonce vers Hugo.
- **Qui a tort : le test.**
- **Correction du test** : aucune annonce vers Hugo pour ce cercle, et le score d'Inès est effacé.
- **Mais le code avait aussi un trou, au regard de la correction 5.** Une réponse déjà donnée au texte encore ouvert doit compter aussi pour Le Fidèle du cercle où l'on entre. Or `routes/compte.ts` (2-3) n'appelait pas `compterLaReponseDejaDonnee`. Le rapport 2-8 avait laissé ces deux lignes à 2-3, et personne ne les avait ajoutées.
  - **Le code a tort ici.** J'ai ajouté l'appel juste après `insererPlace`, dans les deux entrées : l'invité devenu compte (`crochets.entrer`) et `POST /api/rejoindre`. J'ai aussi ajouté un import, et trois lignes en tête du fichier pour dire pourquoi.
  - **Le test le vérifie maintenant par la vraie route.** Inès répond au texte du jour le matin, puis rejoint « Autre-C3 ». Sa ligne de la semaine y vaut `textes_repondus = 1`.
  - J'ai retiré les deux appels pour contrôler : le test échoue alors dans les deux modes.

**3 et 4. `tests/navigateur/reglages.test.ts:86` et `:89`, « l'onglet Moi de l'étape 2, puis les Réglages (5.7) » : « Moi » introuvable.**
- **Cause : une course dans le test, pas une erreur du code.**
  - En s'ouvrant, l'onglet Moi lit `GET /api/reglages`. Pendant cette lecture, il montre une attente, un bloc `aria-busy="true"` sans texte, qui porte déjà le nom d'écran « moi » (`ecrans/reglages.js`, `attente`).
  - `attendreEcran(page, 'moi')` rend la main dès qu'un écran de ce nom existe. Le test vérifiait donc parfois l'attente, puis lisait un texte vide.
  - Joué seul, le test passe. Avec les trois palettes de l'iPhone SE jouées à la suite, il échouait à presque chaque passage.
- Les écrans de 2-2 et 2-3 font de même (`ecrans/entree.js` et `ecrans/compte.js`, `attente`). C'est un choix constant de l'interface. **C'est le test qui a tort.**

**5. Deux échecs de la même famille, absents de la liste.**
- `tests/navigateur/entree.test.ts:97` (2-2) : la carte d'accord (1.3) attend `GET /api/accord` sous le nom « entree_carte ». Le test échouait sur « Avant ta première réponse » dans 4 passages sur 6, joué seul.
- `tests/navigateur/compte.test.ts:104` (2-3) : l'écran 1.8 attend `GET /api/compte` sous le nom « compte ». Il a échoué dans 5 cas sur 6 lors d'un passage complet.

**La correction de 3, 4 et 5, faite une seule fois.**
- J'ai d'abord essayé de rendre `attendreEcran` strict partout. Cela cassait sept tests qui veulent seulement savoir qu'on est arrivé sur un écran dont leur faux serveur ne sert jamais les données. Je l'ai retiré.
- `tests/navigateur/harnais.ts` reçoit à la place une fonction nouvelle, `attendreEcranCharge`. Elle attend l'écran nommé **sans** bloc `aria-busy="true"`. `attendreEcran` ne change pas.
- Dans les trois fichiers concernés (`reglages`, `entree`, `compte`), la fonction locale `verifie` l'utilise. Vérifier une attente n'avait pas de sens. Pendant l'essai de la version stricte, tous les appels à `verifie` de tous les tests du navigateur passaient avec elle.
- Deux lectures faites juste après un `attendreEcran` seul passent aussi à `attendreEcranCharge`, parce qu'elles passaient par hasard sur l'attente :
  - `entree.test.ts:180` : « aucune position cochée », un compte qui vaut 0 sur l'attente ;
  - `reglages.test.ts:296` : « Apple va te demander » absent, une absence vraie sur l'attente.

### Fichiers touchés
- **Code** : `jeu/src/serveur/routes/compte.ts` (2-3) : deux appels à `compterLaReponseDejaDonnee`, l'import, trois lignes d'en-tête.
- **Tests** :
  - `jeu/tests/socle/compte.test.ts` : les deux tests, la ligne du Fidèle ;
  - `jeu/tests/navigateur/harnais.ts` (fichier commun de 2-0, ajout seulement) : `attendreEcranCharge` ;
  - `jeu/tests/navigateur/reglages.test.ts`, `entree.test.ts` et `compte.test.ts` : l'import, `verifie`, et les deux lectures ci-dessus.
- **Non touchés** : `contrat.ts`, `journal.ts`, `routes.ts`, `carte.ts`, `roles.ts`, `CONTRAT.md`. Aucune migration.

### Résultats exacts
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ».
- `IGNORER_HORAIRES=oui npm test`, avec `BASE_DE_TEST_URL=postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable` :
  - **passage 1 : 793 sur 793, 0 échec** (120 suites, code de sortie 0) ;
  - **passage 2 : 793 sur 793, 0 échec** ;
  - **passage 3 : 793 sur 793, 0 échec**.
- **Avant les corrections du navigateur**, avec seulement celles des tests du socle, deux passages complets de suite :
  - le premier : 792 sur 793 (la carte de 2-2) ;
  - le second : 788 sur 793 (cinq cas de 1.8).
- **Après**, les trois fichiers du navigateur ont été joués quatre fois à la suite : 52 sur 52 à chaque fois. Le cas qui échouait presque toujours (les iPhone SE à la suite) passe trois fois sur trois.
- **Non joués** : la passe WebKit, qui demande macOS (`:has()` y est pris en charge depuis Safari 15.4, mais c'est à prouver par cette passe), et l'iPhone.

### Décisions antérieures touchées
- **Aucune.**
- La réparation applique les corrections 1 et 5 de Game design : l'annonce pour le deuxième membre seulement, et Le Fidèle à l'entrée dans un cercle (lecture C, encore à ratifier).

### Ce que les travaux suivants doivent savoir
- **Pour un test du navigateur qui lit ou vérifie un écran qui charge ses données**, utiliser `attendreEcranCharge` (ou le `verifie` du fichier). `attendreEcran` seul dit seulement qu'on est arrivé sur l'écran. Les autres fichiers du navigateur ne sont pas modifiés. Sur six passages complets, je n'y ai vu aucun échec de cette sorte.
- **À ranger par 2-9 (rien de cassé).** À l'ouverture, l'onglet Moi demande `GET /api/reglages` deux fois. La première demande vient de `chargerMoi`, que lance `ecrans.js` (`charger`) ; la seconde, de `ongletMoiEtape2`, quand la mémoire dit `a_charger`. C'est sans effet pour le joueur.
- **Gardien du contrat (2-0)** : ce que 2-8 demandait déjà pour CONTRAT 2.7 (le troisième membre lance le cercle, sans message) reste à écrire. La correction 5 est maintenant branchée aux trois entrées : créer un cercle, l'invité devenu compte, et Rejoindre.
- **Rapport 2-9** : il attribuait les échecs de `compte.test.ts` à 2-10. C'était inexact. Ils venaient de la correction 1, comme le rapport 2-10 l'avait vu.

### Limites
- La course du navigateur dépend de la vitesse de la machine. Trois passages verts de suite montrent la correction, sans garantie absolue sur une machine plus lente. Le délai de 10 secondes de `attendreEcranCharge` reste le même que celui de `attendreEcran`.
- Le test du Fidèle à Rejoindre écrit la réponse du matin d'Inès par l'outil des tests (`repondre` d'`aides.ts`), pas par `POST /api/repondre`. Seule l'entrée passe par la vraie route.
