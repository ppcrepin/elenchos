<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 13 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, commits `da18252` et `12565df` après `dd66948`. Je n'ai rien modifié, commité ni poussé : la copie est propre (seul `jeu/node_modules` reste non suivi), `HEAD` est toujours `12565df`.

## Verdict

**OK avec corrections.** Le constat 1 de la phase 12 est corrigé, sans effet de bord trouvé. Les quatre tests mordent, y compris en charge. Aucun constat bloquant. L'autre écran vide existe bien, mais il est ancien, étroit, et se quitte seul : il est à corriger dans une phase suivante, pas ici. Les corrections demandées tiennent en deux commentaires inexacts et un test manquant.

## Les vérifications

Toutes sur une copie de sonde à `12565df`, au premier plan, base jetable au port 55056.

| Vérification | Résultat |
|---|---|
| `tsc` du serveur, `tsc` de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, puis lu | 0, « Contrôle : OK » (sans l'historique git : la copie est une archive) |
| `reglages.test.ts` (témoin) | 41 sur 41, 37 s |
| `cercles`, `cercle-vu`, `quitter` | 57 sur 57 |
| Les quatre nouveaux tests, 10 passages à la suite | 40 sur 40 |
| Les mêmes, 16 passages joués huit à la fois | 64 sur 64 |

Je n'ai pas rejoué le socle ni le navigateur entier.

## Les contre-épreuves

Sur `reglages.test.ts` entier (41 tests). Après chacune, `cercles.js` est remis et `cmp` le dit identique à celui de `(copie du lot 7 écrans)`.

| Variante de `cercles.js` | Ce qui tombe |
|---|---|
| Le fichier de la phase 12 (`dd66948`) | 3 : Z1, Z1bis, Z5 |
| La garde « dernière lecture » retirée (l. 411) | 3 : les mêmes |
| L'effacement de « pas encore servi » au cercle rangé retiré (l. 442) | 1 : Z4 |
| Le fichier de la phase 12, huit passages joués à la fois | 3 sur 4 à chacun des huit passages |

Les trois premières lignes confirment le tableau du constructeur.

## Les réponses

**1. Le constat 1 est corrigé.**
- Seule la dernière lecture efface la panne et « pas encore servi » à la liste (`cercles.js`, l. 411 à 415). Une lecture ancienne ne les efface qu'en rangeant son cercle (l. 442 et 443).
- La main revient au titre aux deux mêmes endroits qu'en phase 12 : elle suit l'effacement de la panne. Sonde à moi : la panne à l'écran, la main sur « Réessayer », la liste ancienne arrive (la main ne bouge pas), puis son cercle réussit : « Amis ▾ », la main sur le titre.
- Effet de bord : aucun trouvé, ni à la lecture ni en sonde. Le cas « la dernière lecture range la liste, puis une lecture plus récente part » reste sain : la plus récente note toujours son propre échec.

**2. Les tests prouvent ce qu'ils disent, avec une réserve.**
- Z1, Z1bis et Z5 tombent sur le code de la phase 12 avec exactement l'état fautif (`h1: null, occupe: true`). Z4 tombe sans la l. 442.
- **Réserve : la première vérification de Z1, Z1bis et Z5 ne mord pas.** Sur le code de la phase 12, « la liste ancienne rangée » passe : l'écran n'est pas redessiné entre la liste et le cercle. Seule la seconde, après les 300 ms, voit le défaut (remarque 2).
- **Les 300 ms.** Le risque va dans un seul sens : sur une machine très lente, le test passerait à tort ; il ne peut pas tomber à tort. Huit passages à la fois : le défaut de la phase 12 est vu à chaque fois. Pour Z1 et Z1bis, le clic sur « Réessayer » qui suit est une preuve positive, sans délai. Z5 n'a que l'attente. Ni fragile ni trompeur en charge normale.

**3. L'autre écran vide.**
- **C'est vrai.** `cercles.js`, l. 420 : `if (choisi === null) { memoire.cercle = null; return; }`. Le dessin tombe alors sur la l. 1144 : vide et occupé. Mes sondes :
  - une lecture seule, liste vide : `h1: null, occupe: true`, boutons : les trois onglets ;
  - Famille à l'écran, échec de la lecture récente, liste ancienne vide : même état ;
  - la panne à l'écran, liste ancienne vide : la panne et « Réessayer » restent (effet de la correction de cette phase).
- **Le joueur ne peut pas l'atteindre sur un seul téléphone** (lu dans le code, pas joué) :
  - l'état du jeu compte les places du joueur dans la même table que la liste (`src/serveur/routes/etat.ts`, l. 71 et 72 ; `routes/cercles.ts`, l. 220). Sans cercle, l'état dit `nommer_cercle`, et l'écran « nommer un cercle » remplace les onglets (`public/ecran.js`, l. 122 à 124) ;
  - après « Quitter » sur le dernier cercle, les Réglages relisent l'état (`reglages.js`, l. 474 à 481) ;
  - une place ne part que par un geste du joueur lui-même (« Quitter », « Tout effacer ») : personne ne peut le retirer d'un cercle.
- **Il reste un chemin étroit** : le joueur quitte son dernier cercle sur un autre appareil, celui-ci resté ouvert sur Le Cercle. Toucher l'onglet, choisir un cercle, ou un « introuvable » d'Inviter, d'un proche ou des titres (l. 343, 790, 978) relit la liste sans relire l'état. L'écran reste alors vide. Je n'ai pas vérifié que deux appareils peuvent tenir le même compte en même temps.
- **Il se quitte seul** : le retour au premier plan, le retour du réseau ou un message touché relisent l'état (`app.js`, l. 469 à 472), qui mène à « nommer un cercle ». Toucher de nouveau l'onglet Le Cercle n'y suffit pas (`choisirOnglet`, l. 207, ne relit pas l'état).
- **Pas bloquant pour cette phase.** Le défaut est antérieur aux lectures croisées et hors du constat à corriger. À mettre à la suite (remarque 1).

**4. Le commentaire de `chargerCercle` dit vrai, à une phrase près.**
- Le commentaire de la remarque 1 (l. 435 à 439) est exact : Z4 le joue mot pour mot, et la l. 442 est bien la seule ligne qui porte ce comportement.
- Le commentaire de la l. 408 dit qu'une lecture ancienne « range la liste, mais pas l'écran ». C'est faux pour une liste vide : la l. 420 efface le cercle à l'écran (ma deuxième sonde). Voir la remarque 3.

## Les constats

Aucun.

## Les remarques

**1. L'écran vide sur une liste vide.** `jeu/public/ecrans/cercles.js`, l. 420 et l. 1144. Détail dans la réponse 3. Piste, **non essayée** : sur une liste vide, montrer la panne avec « Réessayer », qui relit l'état et mène à « nommer un cercle ». Deux pièges :
- ne pas relire l'état depuis le chargement : cela le relancerait en boucle (commentaire de la l. 399) ;
- `noterLaPanne` ne note rien tant qu'un cercle est à l'écran, et la l. 420 vient de l'effacer : l'ordre compte. Une liste ancienne vide ne devrait pas effacer un cercle affiché.

**2. La première vérification des trois tests du constat ne prouve rien.** `jeu/tests/navigateur/reglages.test.ts`, l. 643 et l. 664 (« la liste ancienne rangée »). Elle passe aussi sur le code fautif. À retirer, ou à dire dans le commentaire du test.

**3. Deux commentaires à mettre à jour.** `cercles.js`, l. 408 à 410 : « mais pas l'écran » est faux pour une liste vide. L. 1187 à 1190, le commentaire des compteurs : il ne dit pas que `derniere` décide aussi de l'effacement à la liste (le constructeur le signale).

**4. Un chemin de la correction sans test.** La panne à l'écran, la liste ancienne arrive, puis son cercle réussit : la panne part, la main va au titre. Ma sonde le montre juste. Le test (b) ne le couvre pas : la liste de sa lecture ancienne est rangée avant l'échec. Z4 le couvre pour « Bientôt ici » seulement.

**5. Z5 conclut sur l'attente fixe seule.** `reglages.test.ts`, l. 666 et 667. Même réserve que la remarque 2 de la phase 12. Rien à corriger maintenant.

**6. Le rapport de la phase 12 dans le dépôt garde la phrase fausse.** `docs/etape-6/rapports/lot7-ecrans-phase12-construit.md`, l. 33, signalé par le constructeur. Je ne l'ai pas vérifié ni touché.

## Ce que le rapport du constructeur dit, et que je confirme

- Les chiffres : `cercles.js` +15 −4, `reglages.test.ts` +70.
- Les trois contre-épreuves que j'ai rejouées.
- L'autre écran vide, dans ses deux cas.
- Sa supposition (« l'état du jeu envoie ailleurs le joueur qui quitte son dernier cercle ») est juste.

## Migration : non

Les deux commits ne touchent que `jeu/public/ecrans/cercles.js` et `jeu/tests/navigateur/reglages.test.ts`.

## Limites

- Rien sur un vrai téléphone, pas de passe WebKit, VoiceOver non écouté.
- Le socle, les règles, l'interface, le build et le navigateur entier ne sont pas rejoués : seulement `reglages`, `cercles`, `cercle-vu` et `quitter` (98 tests).
- Le contrôle a tourné sur une archive : l'historique git n'y est pas lu.
- L'accès à l'écran vide est lu dans le code, pas joué sur le vrai serveur. Je n'ai pas vérifié que deux appareils tiennent le même compte en même temps, ni ce que fait l'onglet Aujourd'hui pour un joueur sans cercle dont l'état est périmé.
- Mes sondes retiennent les réponses du faux serveur des tests, dont l'état dit toujours « jeu » : la sortie par la relecture de l'état est donc lue, pas jouée.
- La piste de la remarque 1 n'est pas essayée.
- Les contre-épreuves du constructeur sur les deux gardes de la phase 12 ne sont pas rejouées.
- La base est arrêtée ; `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés. Mes sorties sont dans `(scratchpad de la session) rev56/` (`temoin.txt`, `phase12.txt`, `sans-garde.txt`, `sans-effacement.txt`, `sonde.txt`, `stab-*.txt`, `autres.txt`, `controle.txt`). Le fichier de sonde a été effacé avec la copie.
- le dépôt porte quatre fichiers modifiés sous `jeu/outils/video/` : ils viennent d'un autre travail, je n'y ai pas touché.

Renvois : revue de la phase 12, constat 1, remarques 1 et 2 ; rapport `docs/etape-6/rapports/lot7-ecrans-phase13-construit.md`.
