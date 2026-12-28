<!-- Relecture de Cohérence, version C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 point 9, version C : la relecture de Cohérence

**Verdict : Compatible avec réserves.** La construction C ne contredit aucune décision antérieure et tient mieux le point 2 que la version retirée ; mes sept corrections sont tenues ; la nouvelle lettre se lit avec la version B à une incise près. Une phrase des tests dus dit autre chose que la lettre et que la règle 6 (correction 1) : c'est la seule réserve de fond.

## Mes sept corrections : état

| N° | Objet | État |
|---|---|---|
| 1 | Lettre de la règle 3 | Tenue : exception marquée, « enregistrée », « j'ouvre le jeu », sort de la réponse dit, emplacement juste. Une incise à ajouter (correction 2). |
| 2 | « inscrite à la fusion » | Tenue : « quand le délai est fusionné, pas avant (point 2) » ; le désaccord avec la seconde revue est nommé dans « Quand ». |
| 3 | Statut et conditions | Tenue : « en construction » ; la déduction de Game design est confirmée par Back-end (code et test) ; ma question à UX est caduque (la manche s'ouvre sans geste) ; tests listés. Reste : correction 5. |
| 4 | Renvoi D-115 point 22 | Tenue, aux points 8 et 9. |
| 5 | « rapproché » | Tenue ; les trois restes sont nommés, avec les chiffres de Back-end (16 %, 5 %). |
| 6 | Reste de D-187 | Tenue : point 5 (« tranché au point 9 »), « Décisions touchées », CONTRAT partie 3. |
| 7 | Vocabulaire | Tenue dans la règle et la lettre. Un glissement dans les tests dus (correction 1). |

## Ce qui tient

- **Point 2, première puce de la version B** (« rien n'apparaît dans une manche que j'ai ouverte ») : C la tient dès 18h00:00, même pour une manche ouverte d'elle-même. La version retirée la tenait au prix de toute la journée.
- **Règle 3, cinquième puce (D-065 point 1) et D-011** : un proche qui attend a son visage dans une seule manche ; s'il est montré dans la manche ouverte, il y reste. Rien ne distingue à l'écran un proche sans réponse d'un proche en cours d'enregistrement ; le test 6 le vérifie.
- **Règle 6** : non modifiée. « Peuvent être servies » (ajout du point 3) reste compatible avec « peut manquer ».
- **D-043, CONTRAT partie 3, D-010 point 1, lignes rouges du §9, D-126 point 5 e, point 6 (donnée)** : tenus, comme à ma première relecture. Aucune heure gardée.
- **Options écartées** : fidèles aux rapports. A et B sont écartées par leurs auteurs ou par Back-end ; « borner Répondre » reste dit comme relevant du porteur.
- **Fidélité** : chiffres et faits du point 9 conformes aux trois sources (13,9 % = 1 751 sur 12 604 ; 16 % et 5 % ; deux attentes de connexion).

## Corrections

**1. Tests dus : « une réponse enregistrée après le délai est une réponse en retard ». À réécrire : la phrase dit deux choses.**
- Règle 6 : une « réponse en retard » est fermée après 18h. Ici la réponse est fermée avant 18h. La lettre du même point dit d'ailleurs « comme toute réponse fermée avant 18h (règle 6) ».
- Sur le fond, deux sources se contredisent sur ce que devient cette réponse :
  - Game design, test 5 : « traitée comme une réponse en retard, rien ne bouge », donc jamais servie.
  - Back-end, seconde revue corrigée : une carte arrivée entre-temps « s'y montre aussi si sa place est un cercle dont la manche n'est pas encore ouverte » ; pour un proche d'un seul cercle, « sa réponse y est servie une fois enregistrée, sauf si la manche est déjà ouverte ». La version B dit pareil (deuxième puce : les cartes d'une manche pas encore ouverte se tirent « parmi ceux qui y ont leur place du jour »).
- La lettre (« peut donc manquer ») survit aux deux lectures. Le test, non.
- Correction proposée, mot pour mot : « une réponse fermée avant 18h et enregistrée après le délai ne déplace aucune place ; Back-end dit si elle est encore servie dans une manche pas encore ouverte où ce proche a sa place (version B, deuxième puce) ». Si la réponse est « jamais servie », c'est une perte de plus par rapport à la branche : à nommer dans « le reste ouvert », et « peut donc manquer […] ou après ces 21 secondes » devient « manque ».

**2. La lettre : une incise.** « Une manche ouverte pendant ces secondes garde ses cartes et ses visages » est sans limite de durée. La version B, deuxième puce, dit qu'un départ enlève « la carte et le visage de qui part », y compris dans une manche ouverte (règle 4). Lettre corrigée, mot pour mot (seul ajout : « , sauf départ (règle 4) ») :

> Une exception, dans les 21 premières secondes après 18h (décidé par délégation, D-187 point 9, renversable) : une réponse fermée avant 18h peut n'être enregistrée que quelques secondes après 18h. Pendant ces 21 secondes, un proche dont aucune réponse fermée avant 18h n'est encore enregistrée attend sa place du jour. Une manche ouverte pendant ces secondes garde ses cartes et ses visages, sauf départ (règle 4) : un proche qui attend et dont elle montre le visage y reçoit sa place à cet instant. Les autres proches qui attendent reçoivent leur place la première fois que j'ouvre le jeu après ces 21 secondes, parmi mes manches pas encore ouvertes, ou nulle part s'il n'en reste aucune. Ensuite, les puces ci-dessous valent pour eux aussi. La carte d'un proche peut donc manquer ce jour-là, si sa réponse est enregistrée après l'ouverture de la manche qui montre son visage, ou après ces 21 secondes ; sa réponse compte pour le reste, comme toute réponse fermée avant 18h (règle 6).

Lue avec les règles 6 et 8 : elle ne dit pas deux choses. La dernière phrase suffit face à « trois réponses possibles ou moins : toutes sont servies » (règle 8), comme à ma première relecture. « Fermée avant 18h » et « enregistrée » sont employés partout, jamais « à l'heure », « écrite » ni « visible ».

Trois dépendances à régler à l'inscription, sans changer la lettre aujourd'hui :
- **« la première fois que j'ouvre le jeu après ces 21 secondes »** : le joueur type de C a déjà le jeu ouvert à 18h00:01 ; il ne « l'ouvre » pas après. Back-end écrit les places à la lecture d'Aujourd'hui, à l'ouverture d'une manche et à chaque geste de Deviner. La phrase suit la réserve déjà inscrite au point 2 (« la première fois que le jeu me montre Aujourd'hui ») ; elle pèse plus ici que là-bas.
- **La préférence de Game design** (« une simple lecture pendant le délai ne fixe rien »), que le point 9 laisse à Back-end. Si elle est retenue, « un proche dont aucune réponse […] n'est encore enregistrée attend sa place » devient incomplet : tous les proches attendent, sauf ceux que la manche ouverte montre. La lettre devra suivre.
- **Règle 3, cinquième puce** : sa parenthèse « (pas de réponse, ou réponse en retard) » ne nomme pas ce troisième cas. Ajouter à l'inscription : « ou réponse fermée avant 18h et enregistrée trop tard, exception ci-dessous ».

**3. « Pourquoi l'équipe tranche » : « rien ne change » et « ce qu'on devine est rapproché » dans la même phrase.** Le point 8 distingue déjà les deux repères (« ce qu'on devine change par rapport au code »). Écrire : « par rapport aux règles validées, rien ne change sur les quatre termes ; par rapport au code, ce qu'on devine est rapproché des règles 3 et 6 ».

**4. Délégation : un précédent du point 8 à nommer.** Au point 8, le Vérificateur a jugé qu'une manche vide que la règle 3 aurait évitée touche « ce qu'on devine », donc le porteur. Le point 9 nomme, dans « le reste ouvert », 5 % de mondes avec moins de manches jouables qu'en un seul calcul : même nature. Je maintiens que la délégation est défendable (la perte ne tient qu'à quelques secondes, C la réduit face à la branche sans délai, et l'alternative qui la supprime est écartée pour d'autres raisons). Mais le point 9 doit le dire en une ligne, et la ligne au porteur après coup doit porter ce reste. Le Vérificateur en jugera.

**5. Confirmations dues, absentes du point 9.**
- Test 8 de Game design : « à confirmer par Front-end » (le chemin réel de l'interface) ; UX demande la même confirmation sur l'abandon à 15 secondes.
- UX : « ce que le joueur voit pour un proche dont la réponse est perdue (je suppose : un visage sans carte) ». Le test 3 le couvre ; le dire.

**6. « (chiffre final de Back-end) » est trop ferme.** Back-end écrit « 21 s couvriraient les deux » et « il faudrait environ 21 s » ; Game design, « 21 s, ou plus si Back-end le demande ». Écrire : « (chiffre à arrêter par Back-end) », comme le fait déjà la fin de la lettre (« suit le chiffre final »).

**7. Sources et relectures.** Le point 9 ne cite pas ma première relecture (`rapports/d187-point-9-coherence.md`), dont viennent la structure de la lettre et six de ses renvois, ni la passe du Vérificateur sur ce point, encore due. À ajouter à la ligne d'inscription de D-187.

## Décisions antérieures touchées

- **D-187 point 9, première version** : remplacée, et le point 9 le dit (auteur, raison, construction gardée « à ne pas appliquer »).
- **D-187 point 2 (version B) et point 4 a** : précisés, signalé. **Point 5** : touché, signalé.
- **Règle 3** : une exception de plus ; cinquième puce à compléter (correction 2). **Règle 8** : couverte par la dernière phrase de la lettre. **Règle 6** : tenue, sous réserve de la correction 1.
- **D-010 point 1, D-011, D-065 point 1, D-043, D-126 point 5 e, D-102 points 1 et 3, D-115 point 22, D-110 point 3** : tenus ou appliqués.
- **D-187 point 8** : précédent du Vérificateur à nommer (correction 4).

## Limites

- **Lecture partielle, en 10 minutes.** Lus : D-187 en entier (lignes 4433 à 4516), les règles 3 à 8 de `regles.md`, les deux rapports de choix en entier, la seconde revue corrigée (lignes 39 à 133), la ligne 634 du CONTRAT sur `main`. Ni `decisions.md`, ni `projet.md`, ni `vision.md`, ni `produit.md` relus en entier cette fois ; je m'appuie sur ma première relecture pour les décisions hors D-187.
- **Rien n'est vérifié dans le code**, et C n'est pas construite. La correction 1 oppose deux textes ; seul Back-end peut dire ce que fait le moteur.
- **CONTRAT, ligne des cartes** : Back-end dit l'avoir précisée sur la branche. Je n'ai lu que `main`, où elle dit encore « parmi les réponses enregistrées avant 18h00 ». La mention « devient inexacte » des « Décisions touchées » est peut-être déjà périmée : à vérifier sur la branche.
- **Le cas « nulle part s'il n'en reste aucune »** : je n'ai pas vérifié qu'il peut se produire, ni ce que D-011 en fait (un membre proposé dans aucune manche). Il existe déjà au point 5 (« ou nulle part ») ; je le laisse.
- **Juridique** : avis dû si les deux compteurs d'UX sont construits ; le point 9 le dit.
- **Non mesuré** : la fréquence de la carte perdue (deuxième ligne du tableau de Game design), que les 13,9 % ne chiffrent pas. À observer avec de vraies personnes : la part des réponses de la dernière minute, et celle des joueurs qui ont le jeu ouvert à 18h00:00 sans révélation.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers :
- docs/decisions.md (D-187, lignes 4433 à 4516 ; point 9, lignes 4493 à 4501)
- docs/etape-6/regles.md (règles 3 à 8, lignes 155 à 217)
- docs/etape-6/rapports/d187-point-9-coherence.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-choix-game-design.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-choix-ux.md
- docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md
- jeu/CONTRAT.md (ligne 634)
