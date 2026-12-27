<!-- Rapport de Front-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : Front-end

Les trois retouches sont faites, testées et commitées sur ma branche. Rien n'est poussé ni fusionné.

- **Branche** : `worktree-agent-a4f9dc1447b555a6f`
- **Dernier commit** : `6107cb24`
- **Migration : non.** `git diff` est vide sous `jeu/src/base/migrations` et `jeu/src/regles`, donc le calcul du portrait n'est pas touché.

## 1. Le garde-fou de l'écran 1.6 : le contrôle C33

**Ce qui change.** C33 est un nouveau contrôle, de sorte « bloquant, texte ». Il refuse au chargement un texte d'entrée dont l'écran 1.6 déborderait, sur les deux plus petits écrans :
- 375 × 667 dans l'application (zone sûre de 20 px en haut) ;
- 360 × 640 dans Chrome.

Le constat dit l'écran trop petit (`ou` = « 375 × 667 » ou « 360 × 640 »), avec le motif « écran 1.6 trop plein ». Comme pour les autres contrôles, aucune valeur du texte n'est écrite.

**Le calcul, sans navigateur.**
- Seuls quatre blocs de 1.6 viennent du lot :
  - la raison citée de l'invitant, à côté de son visage ;
  - la ligne datée ;
  - « Proposé par … » ;
  - « Ta raison, « … », était l'argument de … ».
- Ils sont composés par les vraies fonctions du serveur (`voteAffiche`, `proposePar`, `taRaison`, `typographier`), avec la plus longue raison de chaque côté.
- Le calcul les coupe en lignes comme le navigateur : à l'espace ordinaire, et après un trait d'union suivi d'une lettre. L'espace insécable et la fine ne coupent pas.
- Les largeurs sont celles des signes d'Alegreya Sans 400, mesurées dans Chromium. Il ajoute 0,2 % pour l'arrondi et ignore le crénage, ce qui compte large.
- La somme est comparée à la place mesurée dans Chromium, le reste de l'écran étant au plus chargé : 290 px en 375 × 667 et 287 px en 360 × 640 (arrondi au px inférieur de 290,05 et 287,05).

**Le calcul retrouve les trois chiffres mesurés, au pixel :**
- +3 px en 360 × 640 avec la ligne courte ;
- −17 px en 360 × 640 avec l'amendement retiré (156 signes) ;
- −10 px en 375 × 667 avec la plus longue forme permise (195 signes).

**Pourquoi un contrôle du lot plutôt qu'une coupe d'interface.**
- Les vrais textes tiennent, avec 49 à 72 px de marge. Couper des mots (le travail d'UX, sur des mots que le porteur a validés : D-180, D-183) ou resserrer encore l'écran changerait l'écran de tous les joueurs pour un cas qu'aucun ne voit.
- C33 dit exactement quand un texte à venir en aurait besoin. L'ordre de D-112 s'applique alors à ce texte : resserrer, couper, répartir.
- Limiter la seule ligne datée ne suffirait pas. Les noms de 60 signes et les groupes de 70 que C5 permet font déborder même avec la ligne courte (testé).
- C33 est bloquant parce que D-112 ne permet aucune exception sans le porteur.

**Fichiers**
- `jeu/src/serveur/controles-textes.ts` : la section C33, les fonctions exportées `lignesALEcran` et `hauteurDuLotSurLEntreeRevelee`, et `ECRANS_DE_L_ENTREE_REVELEE`, `LARGEURS`. C33 est aussi ajouté à `CONTROLES` et `MOTIFS`.
- `jeu/textes/FORMAT.md` : une ligne C33 en partie 7 B, et « 33 contrôles ».
- `jeu/outils/lot-invente.ts` : le commentaire passe à « 33 contrôles ».
- `jeu/tests/socle/textes-sans-base.test.ts` : `CONTROLES.length` passe à 33.
- Nouveau : `jeu/tests/socle/entree-place-sans-base.test.ts`, 7 tests sur des lots inventés :
  - les trois mesures ;
  - le lot inventé passe ;
  - le pire cas avec la ligne courte passe, et il est refusé en 360 × 640 avec l'amendement retiré ;
  - la plus longue forme permise est refusée dès 375 × 667 ;
  - un texte du jour n'est pas visé ;
  - les noms et les groupes au maximum de C5 sont refusés ;
  - avec une date illisible, C8 refuse et C33 se tait.
- Nouveau : `jeu/tests/navigateur/entree-place.test.ts`, qui vérifie dans Chromium, pour 5 textes inventés et sur les deux écrans :
  - le calcul ne compte jamais moins de lignes que l'écran, bloc par bloc ;
  - la place qu'il suppose existe vraiment ;
  - un texte qu'il accepte tient sans défiler ;
  - la table des largeurs est celle de la police servie.
- Ce test casse si le calcul compte trop court : avec une marge de 0,93, 2 sous-tests échouent (mutation faite, puis annulée).

## 2. Les deux noms renommés

`etLAssemblee` devient `etEnVrai` (« Et en vrai ? ») et `lAssemblee` devient `enVrai` (« En vrai »). Aucun mot servi ne change, et il ne reste aucune autre occurrence dans `src`, `public`, `tests` ni `outils`.

Fichiers : `jeu/public/textes/revelation.js`, `jeu/public/textes/entree.js`, `jeu/public/ecrans/revelation.js`, `jeu/public/ecrans/entree.js`.

## 3. `text-wrap: pretty` sur `.lines`

- `jeu/public/style.css` : la règle `.lines` gagne `text-wrap: pretty`, avec un commentaire qui renvoie à `captures-d180-da.md`, partie 4.
- Elle touche les trois lignes du résumé, sur quatre écrans :
  - Répondre (2.3) ;
  - le texte du défi (1.2) ;
  - la fiche (5.4) ;
  - la feuille « Relire » de Deviner.
- **Aucune ligne gagnée.** Sur 600 phrases inventées de 40 à 90 signes, à 51 largeurs de 250 à 400 px, soit 30 600 mises en page dans Chromium : 0 ligne gagnée, 0 perdue.
- Les tests de place de ces écrans repassent (résultats plus bas).

## Les contrôles, résultats exacts

| Contrôle | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, puis `-p tsconfig.interface.json` | 0, 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » ; `exemple.json` : 2 textes, OK ; `lot-test.json` (final) : 34 textes, OK |
| Tests sans base, `tests/regles`, `tests/interface` | 508 sur 508 (501 avant, plus les 7 nouveaux) |
| `legendes-app-store.test.ts` | 5 sur 5 |
| Navigateur `entree` | 110 sur 110 à la 2e passe. À la 1re, 109 sur 110 : le test de focus « la carte prend la main à son titre…, même lente » a dépassé 30 s ; isolé, il passe 3 fois sur 3. |
| Navigateur `porte-web` | 70 sur 70 |
| Navigateur `revelation` | 12 sur 12 |
| Navigateur `entree-place` (nouveau) | 3 sur 3 |
| Navigateur `reseau-place` | 11 sur 11 |
| Navigateur `repondre` | 34 sur 36, deux fois |

**Les deux chutes de `repondre` existaient déjà.** Ce sont deux tests au clavier, « chaque choix à la touche Espace, la main reste dessus », dans l'application et dans Chrome.
- Elles échouent quand tout le fichier tourne, et passent 3 fois sur 3 lancées seules.
- Elles échouent de la même façon avec la feuille de style d'origine, remise le temps d'un essai.
- Les deux autres changements ne touchent pas cet écran.
- C'est un défaut d'ordre entre les tests, à signaler à qui tient ce fichier.

Aucun test avec base n'a tourné.

## Décisions touchées

- D-112 est appliquée, pas modifiée.
- `FORMAT.md`, partie 7, gagne un contrôle : c'est une règle nouvelle pour Contenu. Un texte refusé se raccourcit (un nom, un groupe, une raison) ou ne sert pas à l'entrée.
- Ni Cohérence ni le Vérificateur n'ont relu.

## Limites

- **360 × 640 est plus strict que D-112.** Le plancher de D-112 est 375 × 667, et « 360 × 640 est sous le minimum » est une lecture de l'équipe. Pour ne garder que ce plancher, il suffit d'enlever une entrée de `ECRANS_DE_L_ENTREE_REVELEE`.
- **Chromium seulement.** Les largeurs viennent de la police et valent pour WebKit, mais la place est mesurée dans Chromium. WebKit n'a pas été vu.
- **Hors du lot, le pire cas est supposé, comme dans les autres tests de place.**
  - Le verdict supposé est « Tu connais ton monde. », le plus long des deux.
  - Le pseudo supposé est « Jean-Baptiste », sur une ligne. Un pseudo de 24 signes avec une position longue pourrait passer sur deux lignes (+23 px) : C33 ne le voit pas, et ce n'est pas une question de lot.
- **La raison écrite n'est pas couverte.** Le jour où elle est branchée, la raison de l'invitant sur 1.6 pourra être une phrase de joueur, que C33 ne voit pas.
- **Les autres écrans de la ligne datée ne sont pas couverts** : 2.7d à 18h et la fiche 5.4, pour les textes du jour. Le brief ne visait que 1.6.
- **Je n'ai vu que le verdict du vrai lot (« OK »)**, pas la marge de chaque vrai texte dans le calcul. Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/`.
- **`pretty` sur l'iPhone.** Safari ne connaît `pretty` que depuis iOS 26 : sur un iPhone plus ancien, rien ne change. « Aucune ligne gagnée » est prouvé sous Chromium seulement, sur des phrases inventées.
- **La capture 1 de l'App Store.** Si on la refait après ce changement, les lignes du résumé peuvent se couper autrement (c'est le but, « coûtent. »). L'image ne serait plus identique à celle que la Direction artistique a validée (empreinte `d106269b3fe24b6d`) : il lui faudra un nouveau regard. Les captures déjà envoyées ne changent pas.
- **Aucune assertion ne garde `pretty` sur `.lines`.** C'est le même manque que le constat B de la revue de code pour l'accueil.
- **`npm ci` a créé `jeu/node_modules` dans mon worktree.** Git l'ignore.
