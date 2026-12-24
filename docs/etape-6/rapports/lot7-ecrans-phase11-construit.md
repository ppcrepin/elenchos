# Lot 7 écrans, phase 11 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie : `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, sur `93f835f` (fin de la phase 10). Un commit : `b2d94b1`. Rien n'est poussé, fusionné ni réécrit. `git status` est propre ; seul le lien `jeu/node_modules` reste non suivi, comme au départ.

Deux fichiers changent : 94 lignes ajoutées, 5 retirées. Le code tient en une dizaine de lignes de `cercles.js`, commentaires compris ; le reste, ce sont les deux tests. Aucun mot nouveau à l'écran.

## Le constat 1 de la revue de la phase 10

**Le défaut.** Une ancienne relecture de Le Cercle, encore en attente, pouvait échouer après une relecture plus récente. Elle effaçait alors la demande de « Tes cercles » posée après elle. Exemple : le joueur touche deux fois « Changer » ; la première lecture expire après le second toucher. Il arrivait sur Famille, sans la feuille.

**La correction**, dans `jeu/public/ecrans/cercles.js`, telle que proposée par la revue :
- les lectures de `chargerCercle` sont numérotées. Le compteur `derniere` (l. 1168) est déclaré à côté de `generation`, le compteur des sessions ;
- chaque lecture prend son numéro au départ : `const lecture = ++derniere;` (l. 390) ;
- après chacune des deux attentes (la liste des cercles, puis le cercle choisi), une lecture dépassée s'arrête (l. 392, 394 et 413). Elle s'arrête aussi si elle date d'une ancienne session, comme avant :
  ```js
    const depassee = () => pour !== generation || lecture !== derniere;
    …
    if (depassee()) return;
  ```

Une lecture dépassée ne touche donc plus ni la panne, ni la demande de feuille, ni le cercle. Seule la plus récente range ce qu'elle reçoit.

**Une lecture dépassée qui réussit**, comme vous le demandiez. Il n'y avait aucune garde pour ce cas : seule l'ancienne session en avait une (`generation`). Exemple : Famille est à l'écran, et une relecture de fond attend la réponse de Famille. Le joueur choisit Amis, qui arrive. La réponse de Famille, arrivée ensuite, remplaçait Amis : l'écran montrait Famille alors qu'Amis était choisi. La même garde couvre désormais ce cas, et un test le joue.

**Ce qui ne change pas.** Les sous-écrans (Inviter, l'écran d'un proche, les titres) ont leur propre lecture, et leur propre garde (`memoire.sous !== s`). Ils ne prennent pas de numéro. Une lecture principale déjà partie avant leur ouverture se range donc comme avant.

## Les tests

Dans `jeu/tests/navigateur/reglages.test.ts`. Le répondeur du test peut maintenant retenir une réponse (une promesse que le test résout).

1. **La sonde S3 de la revue** (l. 405), sous le titre « une panne ancienne, deux « Changer » de suite ; la première lecture échoue en retard, la seconde réussit : « Tes cercles », avec les deux cercles » :
   - Le Cercle est ouvert pendant que la liste est muette, puis le joueur va dans Moi, Réglages ;
   - premier « Changer » : la lecture de la liste est retenue ;
   - retour aux Réglages, second « Changer » : la seconde lecture est retenue aussi ;
   - la première échoue (une coupure), puis la seconde réussit ;
   - attendu : « Tes cercles » avec Famille et Amis, deux lectures retenues seulement, et l'écran passe le vérificateur.
2. **Une lecture dépassée qui réussit** (l. 450), sous le titre « une relecture de Famille en retard, Amis choisi entre-temps : Amis reste ». Famille est à l'écran, et un retour au premier plan relit Famille, dont la réponse est retenue. Le joueur choisit Amis par le titre, puis la réponse de Famille arrive. Le titre reste « Amis ».

## Les contre-épreuves

Les quatre tests de Le Cercle en échec sont joués à chaque fois. Après chaque contre-épreuve, `cercles.js` est rendu, et `cmp` le dit identique.

| Ce qui est retiré | Phase 9 (liste muette) | Phase 10 (panne ancienne) | S3 (deux « Changer ») | Amis reste |
|---|---|---|---|---|
| La garde de numéro (`depassee` réduite à `pour !== generation`) | passe | passe | **tombe** : la feuille n'arrive pas | **tombe** : « Famille ▾ » au lieu d'« Amis ▾ » |
| La garde de `noterLaPanne` (phase 9) | **tombe** : « la feuille ne revient pas » | passe | passe | passe |
| La condition de `enPanne` (phase 10) | passe | **tombe** : une feuille vide posée un instant | **tombe** : une feuille vide | passe |

Sans la garde de numéro, les deux tests nouveaux tombent. Les tests des phases 9 et 10 tombent toujours sans leurs gardes.

## Pas fait, comme demandé

La remarque 1 de la revue va à UX : une feuille demandée et jamais vue surgit au retour par la barre des onglets.

## Les vérifications

Toutes ont tourné au premier plan, après le commit `b2d94b1`. La base jetable était au port 55114 ; elle est arrêtée, et `(base jetable du lot)` est effacé.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | 0 ; 181 sur 181 |
| Interface (`tests/interface/*.test.ts`) | 47 sur 47 |
| Règles (`tests/regles/*.test.ts`) | 105 sur 105 |
| Socle (`tests/socle/*.test.ts`), avec la base | 794 sur 794, en 161 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, en 248 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 314 sur 314, en 279 s |

La suite du navigateur compte 559 tests : les 557 de la phase 10, plus les deux de cette phase.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

## Ce que je n'ai pas pu vérifier

- Rien sur un vrai téléphone, pas de passe WebKit, et VoiceOver n'est pas écouté.
- Le vrai délai de 15 s du client n'est pas joué : les tests retiennent les réponses du faux serveur, puis les rendent dans l'ordre voulu.
- La fusion avec le lot A n'est pas tentée. `chargerCercle`, `noterLaPanne` et `enPanne` y seront à reprendre à la main, avec les tests de Le Cercle en échec.
- La version en ligne n'est pas mesurée.
