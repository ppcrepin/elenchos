<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, dixième tour : la revue de code

Copie du lot A, commit `dc77b3c` sur `86fca95`. Relecture sur un autre modèle que celui du constructeur.

## Verdict

**OK.** Le commit ne touche que le fichier de test, les deux corrections font ce qu'elles disent, et les trois contre-épreuves sont prises. Aucun constat ; cinq remarques, dont aucune ne bloque.

## Les vérifications

Sur `dc77b3c`, dans la sonde (archive du commit), au premier passage.

| Vérification | Résultat |
|---|---|
| Le diff `86fca95..dc77b3c` | un seul fichier, `jeu/tests/navigateur/aujourdhui-attente.test.ts`, 13 lignes ajoutées, 10 retirées |
| Types, les deux configurations | code 0, code 0 |
| Contrôle, dans la sonde (sortie dans un fichier, lue en entier) | code 0, « Contrôle : OK » ; l'historique git n'y est pas lu, la sonde n'a pas de dépôt |
| Contrôle, dans la copie du lot A (lecture seule, historique compris) | code 0, « Contrôle : OK » |
| Construction | code 0, 179 sur 179 |
| Le fichier de l'attente d'Aujourd'hui, cinq fois de suite | 81 sur 81, cinq fois (159, 211, 241, 208 et 226 s) |
| Navigateur, part 1 (5 fichiers) | 58 sur 58 (41 s) |
| Navigateur, part 2 (5 fichiers) | 149 sur 149 (216 s) |
| Navigateur, part 3 (5 fichiers, base jetable au port 55053) | 106 sur 106 (106 s) |
| Navigateur, part 4 (5 fichiers) | 89 sur 89 (133 s) |

- Navigateur : 81 + 58 + 149 + 106 + 89 = **483**, comme le rapport. Aucun test sauté ni annulé.
- Mes parts ne sont pas celles du constructeur ; le total est le même.
- **Le diff ne touche aucun code du jeu et aucun mot à l'écran.** Il change deux commentaires, deux titres de test, deux messages d'assertion, et trois lignes de test.
- Interface, règles et socle ne sont pas relancés : aucun code ne change, et le brief ne les demandait pas.
- La machine était chargée par d'autres sessions pendant mes passes. Les durées sont plus longues que celles du rapport ; les résultats, identiques.

## Les contre-épreuves

Dans la sonde, une à la fois, sur les huit tests de la borne. Après chacune, le fichier est rendu par copie et comparé avec `cmp` : identique à chaque fois.

| | Ce que j'ai cassé | Résultat |
|---|---|---|
| c258 | la 429 ne remet plus le compte à zéro (l. 97) | **prise** : la variante « le réseau revenu » tombe, 4 demandes au lieu de 5 ; la variante « Réessayer » passe |
| c259 | « Réessayer » ne remet plus le compte à zéro (l. 230) | **prise** : le test de la même tâche tombe, 5 au lieu de 7 ; les deux anciens tests « toujours refusé » tombent aussi |
| c256 | « Réessayer » ajoute deux relectures au lieu de remettre à zéro | **prise** : la variante « Réessayer » de la 429 tombe, 7 au lieu de 5 ; le test de la même tâche passe, comme le dit le rapport |
| la mienne, 1 | le réseau revenu remet le compte à zéro | **pas prise** : 8 sur 8, puis 81 sur 81 sur le fichier entier (remarque 1) |
| la mienne, 2 | une réponse dépassée par une demande plus récente n'est plus ignorée (l. 120) | **pas prise** : 8 sur 8 (remarque 2) |

- Ma première casse est bien active. Je l'ai sondée : à la borne, le réseau revenu seul donne 4 demandes sur le code sain, et 6 avec la casse.
- Les trois chiffres du rapport (4, 5, 7) sont ceux que j'obtiens.

## Les points de la revue précédente

**Constat 1 : traité.**
- Le second clic est remplacé par `window.dispatchEvent(new Event('online'))`, dans la même fonction que le clic. Le titre et le commentaire le disent.
- **Le cas est possible.** « Réessayer » et le retour du réseau appellent tous deux `actualiser` (`jeu/public/app.js`, l. 632 et 678). Rien n'empêche la seconde relecture de partir pendant la première. Dans un vrai navigateur, les deux événements arrivent dans deux tâches voisines, pas dans la même ; l'effet est identique, puisque la première lecture de l'état est encore en route.
- **Il garde ce qu'il gardait** : deux lectures de l'état partent, et quatre demandes de plus de chaque suffisent avant la panne (7 en tout). Il garde aussi la remise à zéro par « Réessayer » (c259). Une nuance à la remarque 2.
- Le commentaire ajoute, à raison, qu'un double toucher au doigt ne peut pas arriver.

**Remarque 1 : traitée.**
- Le test de la 429 est joué deux fois, par une boucle sur `['le réseau revenu', 'Réessayer']`. Les deux variantes partagent tout, sauf le geste après la 429.
- La variante « le réseau revenu » garde seule la remise à zéro par la 429 (c258 : elle tombe, l'autre passe).
- La variante « Réessayer » garde le compte des demandes après ce geste (c256 : elle tombe, seule).
- Les deux font donc ce qu'elles disent.

**Remarque 2 : traitée.** Dans `jeu/public/ecrans/aujourdhui.js` à `dc77b3c` : la déclaration est à la ligne 68, la remise à la coupure à la ligne 93, celle de toute réponse qui n'est pas un refus à la ligne 97, celle de « Réessayer » à la ligne 230. Les quatre numéros sont exacts.

**Remarque 3 : traitée.** J'ai refait la fusion fichier par fichier, sans rien écrire dans un dépôt (`git merge-file -p` sur des copies), contre la branche du lot 7 écrans à `12565df`.
- `app.js` : **trois conflits**, les déclarations (un : `dernierEcran` contre `titrePose`) et `rendre` (deux). `actualiser` fusionne seul. C'est ce que dit la note.
- `ecrans/aujourdhui.js` : trois conflits, l'en-tête, la ligne d'import et `ongletAujourdhui`. Exact.
- `entree.test.ts` 5, `compte.js` 2, `entree.js` 6, `reglages.test.ts` 2, `style.css` 1 : exacts.
- Le fichier de test de ce tour fusionne sans conflit.

**Remarque 4 : traitée.** Le point 6 de la note présente désormais la réécriture comme une hypothèse de l'auteur.

**Remarque 5 : traitée.** C'est le point 0 de la note. Il est juste, et je peux le préciser (remarque 3).

## Les constats

Aucun.

## Les remarques

**1. Rien ne garde que le retour du réseau, à la borne, ne rend pas de relectures.**
- **Ce qui manque** : sur le code sain, à la borne, le réseau revenu fait partir une seule demande de chaque, puis la panne reste. Si le retour du réseau remettait le compte à zéro, il en partirait trois à chaque fois. Aucun des 81 tests du fichier ne le voit.
- **La portée** : faible. Même cassé, le compte reste borné à trois demandes par retour du réseau.
- **Le test possible** : la panne de la borne (3 demandes), puis `online` seul ; attendre 4 de chaque, et la panne. Joué dans la sonde : 4 sur le code sain, 6 avec la casse.

**2. Le test de la même tâche ne prouve pas, à lui seul, « un seul compte, partagé ».**
- Dans l'ordre habituel des réponses, la première des deux lectures d'Aujourd'hui est dépassée par la seconde, et elle est ignorée (`derniere`, l. 120). Une seule chaîne compte alors ses relectures.
- Ma seconde casse retire cette garde : le test passe encore, car le compte partagé borne le total. À l'inverse, un compte par chaîne passerait aussi tant que la garde est là. Ce second point est un raisonnement, je ne l'ai pas joué.
- Le test tient donc par deux protections, et n'en isole aucune. Le titre peut rester ; le commentaire pourrait dire « quatre demandes de plus, pas six ».

**3. Le point 0 de la note de fusion peut être plus précis.** Lu dans la fusion, non joué.
- La garde du lot 7 écrans, dans `actualiser`, ignore un état demandé avant celui déjà rangé.
- Trois des quatre tests de la borne ne font jamais partir deux lectures de l'état en même temps. Leurs comptes ne devraient pas bouger.
- **Le test de la même tâche est le seul exposé.** Si les deux réponses de l'état arrivent dans l'ordre des demandes, rien ne change : 7. Si elles se croisent, la plus ancienne est ignorée, et il part 6 demandes, pas 7.
- Après la fusion, le compte de ce test dépendra donc de l'ordre d'arrivée. Ce n'est pas le cas aujourd'hui. À rejouer plusieurs fois à l'intégration, pas une seule.

**4. Une ligne du rapport est incomplète.** Pour c259, le rapport dit que le test de la même tâche tombe. Avec ma casse, les deux anciens tests « toujours refusé » tombent aussi (ils touchent « Réessayer » à la borne). Sans conséquence.

**5. Les pauses fixes.** La variante nouvelle ajoute environ 5 s au fichier, qui en compte maintenant près de 25 pour les tests de la borne. Le rapport le dit pour la méthode, pas pour la durée.

## Migration : non

Ni code du serveur, ni fichier de base, ni code du jeu : un fichier de test.

## Limites

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. Tout est joué dans Chromium, contre un faux serveur.
- La fusion avec le lot 7 écrans n'est pas faite. J'ai compté les conflits fichier par fichier, sur des copies, contre `12565df` ; cette branche bouge encore. Les remarques 2 (compte par chaîne) et 3 sont des lectures, pas des essais.
- Mes casses suivent la description du rapport, pas les fichiers du constructeur.
- La stabilité est mesurée sur cinq passes du fichier, sur cette machine, chargée.
- **Un écart à la consigne** : ma première passe du fichier a dépassé le délai de l'outil, qui l'a passée en arrière-plan de lui-même. Elle s'est finie seule (81 sur 81) ; rien d'autre n'a tourné en même temps de mon fait. Les passes suivantes ont tourné au premier plan.
- Sous `docs/`, je n'ai lu que les deux rapports demandés. Je n'ai donc relu ni le journal des décisions ni le document de projet.
- La sonde est effacée. La base est arrêtée, et son dossier effacé. La copie relue est sur `dc77b3c`, sans changement. Rien n'est commité ni poussé.
- Le rapport est aussi écrit dans `(scratchpad de la session) rev53/rapport.md`. Mes sorties sont dans le même dossier, `(scratchpad de la session) rev53/` : `ce-*.txt` pour les contre-épreuves, `stab-*.txt` pour la stabilité, `sonde-*.txt` pour ma sonde, `nav1.txt` à `nav4.txt`, `controle.txt`, `controle-copie.txt` et `build.txt` pour les vérifications, et `fusion/` pour les copies de la fusion.
