<!-- Rapport de UX (découpage, version 2), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Découpage de la vidéo, version 2 (UX)

J'ai relu les sources suivantes :
- ma définition, le contexte commun et `CLAUDE.md` ;
- `docs/decisions.md` jusqu'à D-083, en particulier D-049 pour le texte du nom ;
- `docs/projet.md`, `docs/produit.md` et `docs/vision.md` ;
- pour la version 1 : le découpage, la fiche de fabrication, les deux relectures et l'ajout à la charte ;
- `scenario.js` et `ecrans-video.ts`, que je trouve déjà mis à jour pour la version 2 : captures `4b-attente` et `4c-attente-deja-joue`, Toi sur la première raison, Inès sur la deuxième ;
- les écrans et les styles de la 1.0 cités dans le brief ;
- le rapport de Game design sur les tensions.

Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` ni sous `docs/essai/`. Je n'ai modifié aucun fichier.

## (1) Réponse au brief

### 0. L'essentiel

- **La vidéo dure 70,50 s, soit 2 115 images.**
  - Tous les plans de la version 1 sont plus courts ou de même durée, sauf le plan 6.
  - Sans le passage ajouté, la même histoire tiendrait en 61 s environ, au lieu de 67,5 s. Le passage prend 9,93 s.
  - Je ne descends pas sous 67,5 s sans retirer un élément. Les options sont en partie 5.
- **Le passage sur les tensions devient un plan 4b, juste après « Valider ».**
  - Premier temps : l'écran « En attendant 18h » de la 1.0, avec la phrase du jour.
  - Second temps : trois curseurs dessinés pour la vidéo.
- **Je suis Game design :** « Toi » choisit la première raison, Inès la deuxième.
- **Trois changements par rapport à la version 1 :**
  - le pliage de la réponse en carte disparaît ;
  - la légende 2 devient « Un jeu avec ton cercle. » ;
  - la légende 5 devient « Tes proches répondent aussi. ».
- **Le nom Elenchos ne va jamais au début.** À la fin, je le mets en version B : elle dure 3,2 s de plus.
- **Une question à la famille change :** celle sur 18h laisse sa place à une question sur ce que le jeu dit de toi.

### 1. Conventions

**Temps**
- La vidéo tourne à 30 images par seconde. L'image n commence à n/30 s.
- Chaque temps est donné en secondes, avec deux décimales, puis en numéro d'image entre crochets. C'est le numéro qui fait foi.
- Un plan commence à l'image où son premier élément entre. Il finit quand ses sorties sont finies (fin exclue).
- Les plans gardent leurs numéros de la version 1. Le plan ajouté s'appelle 4b.
- Correction 7 du Vérificateur, mot pour mot :
  - « Il n'y a pas de plan 10 : le plan du vote de l'Assemblée a été coupé après la première relecture. »
  - « La vidéo ne dit pas qu'on apprend à 18h ce que l'Assemblée a voté. »

**Gestes : les durées de la charte, inchangées**

| Geste | Images |
|---|---|
| Légende | 15 à l'entrée, 9 à la sortie |
| Téléphone | 27 à l'entrée, 18 à la sortie |
| Table | 15 à l'entrée, 9 à la sortie |
| Toucher | anneau de 12 ; l'état change 4 images après, en 6 |
| Passage d'écran | 14 |
| Soir | 45 |
| Lampe de l'écran | 36 |
| Lampe de la table | 24 |
| Retournement | 18 |
| Logo | 24 |

- **Mélange.** Je réserve 30 images (1,00 s), au lieu des 40 dessinées pour la version 1. Si la Direction artistique garde 1,33 s, tout ce qui suit glisse de 10 images.
- **Pliage.** Il n'y en a plus (partie 10, point 1).
- **Pause.** Après chaque changement qui compte, rien ne bouge pendant 1,2 s. La version 1 faisait déjà deux exceptions, que je garde :
  - le silence de 0,9 s avant le « ? » ;
  - la sortie de la table juste après le mélange.

**Légendes**
- Elles vont dans la zone y = 200 à 352, sur deux lignes au plus.
- Les lignes ne se coupent qu'aux « / ».
- Chaque légende passe par `typographier`.

**Écrans**
- Ce sont les HTML de `ecrans-video.ts`, dans cet ordre : 1-repondre, 2-repondre-favorable, 3-raison, 4-raison-choisie, **4b-attente** (nouveau), 5-deviner, 6-deviner-hugo, 7-revelation-fermee, 8-revelation-ouverte.
- Je prends 4b-attente, sans « Déjà joué aujourd'hui ». Je n'utilise pas 4c-attente-deja-joue.
- On retire l'en-tête, le repère de la journée et la barre d'onglets, et rien d'autre.

**Réponses**
- « Toi » : Favorable, première raison.
- Inès : Très favorable, deuxième raison.

### 2. Le tableau des plans

#### 2a. Vue d'ensemble

| Plan | Début → fin (s) | Images | Sorte | Écrans de la 1.0 | Barre d'état | Étiquette | Palette |
|---|---|---|---|---|---|---|---|
| 1 | 0,00 → 3,00 | 0 → 90 | table | — | — | non | jour |
| 2 | 3,00 → 5,90 | 90 → 177 | table | — | — | non | jour |
| 3 | 5,90 → 11,20 | 177 → 336 | téléphone | 1-repondre | 12:30 | oui, avec le téléphone | jour |
| 4 | 11,20 → 17,67 | 336 → 530 | téléphone | 1-repondre → 2-repondre-favorable → 3-raison → 4-raison-choisie | 12:30 | oui | jour |
| **4b** | 17,67 → 27,60 | 530 → 828 | téléphone jusqu'à 23,60, puis dessin des curseurs (jamais ensemble) | 4b-attente | 12:30 | oui, sort avec le téléphone | jour |
| 5 | 27,60 → 31,00 | 828 → 930 | table | — | — | non | jour |
| 6 | 31,00 → 39,90 | 930 → 1197 | table jusqu'à 33,10, puis téléphone | 5-deviner | 08:10 | oui, dès 33,10 | jour |
| 7 | 39,90 → 42,80 | 1197 → 1284 | téléphone | 5-deviner → 6-deviner-hugo | 08:10, effacée de 42,50 à 42,80 | oui | jour |
| 8 | 42,80 → 48,40 | 1284 → 1452 | téléphone | 6-deviner-hugo → écran verrouillé (dessin, pas une image de la 1.0) | aucune heure ; « 18:00 » en grand sur l'écran verrouillé | oui, version soir | jour → soir de 42,80 à 44,30 |
| 9 | 48,40 → 55,70 | 1452 → 1671 | téléphone | → 7-revelation-fermee → 8-revelation-ouverte | 18:00 | oui, sort avec le téléphone | soir ; lampe de l'écran dès 49,10 |
| 11 | 55,70 → 59,50 | 1671 → 1785 | table du soir | — | — | non | soir ; lampe de la table éteinte de 58,40 à 59,20 |
| 12 | 59,50 → 67,50 | 1785 → 2025 | plein | — | — | non | soir, sans lampe |
| 13 | 67,50 → 70,50 | 2025 → 2115 | plein | — | — | non | soir ; logo version soir |

#### 2b. Les mots exacts, avec les coupes

| Plan | Texte | Place |
|---|---|---|
| 1 | Tu crois connaître tes proches ? | accroche, une ligne |
| 1, 2, 5, 6 (jusqu'à 33,10), 11 | Marie · Hugo · Inès | sous les ronds |
| 2, 5, 6, 11 | Toi | dans le rond |
| 2 | **Un jeu avec ton cercle.** | légende, une ligne (changée) |
| 3 | Chaque jour, un vrai texte / de l'Assemblée nationale. | légende |
| 3, 4, 4b (temps 1), 6 à 9 | Texte inventé / pour l'exemple | étiquette, sur deux lignes |
| 4 | Tu donnes ton avis, / et ta raison. | légende |
| 4b, temps 1 | (aucune légende) | c'est le téléphone qui parle |
| 4b, temps 2 | **Jour après jour, / ton portrait se dessine.** | légende (nouvelle) |
| 4b, temps 2 | Précaution … Innovation ; Sécurité … Liberté ; Décision locale … Décision nationale | les deux bouts de chaque curseur : sans article, la première valeur à gauche |
| 5 | **Tes proches répondent aussi.** | légende, une ligne (changée) |
| 6 | Le lendemain, tu devines / qui a dit quoi. | légende |
| 7 | « Hugo, sûrement. » | légende |
| 8 | À 18h, le cercle découvre / qui avait dit quoi. | légende |
| 9 | (aucune légende) | — |
| 11 | Tes réponses restent / entre vous. | légende |
| 12 | Le jeu ne demande pas / ce que tu penses. | plein, phrase 1 |
| 12 | Il demande qui, / dans ton cercle, / a pensé ça. | plein, phrase 2 |
| 13 | Le jeu ne demande pas ce que tu penses. / Il demande qui, dans ton cercle, a pensé ça. | sous le logo, 40 px |
| 13 | Fait pour l'iPhone. | sous la promesse |
| 13, version B | ἔλεγχος, puis « Mettre à l'épreuve / ce qu'on croit savoir. » | à la place de la promesse en petit (partie 8) |

#### 2c. Les événements, plan par plan

**Plan 1, table**
- 0,00 [0] : l'image 0 est composée, rien n'entre. On voit :
  - la table vue de dessus ;
  - les ronds M, H, I, avec « Marie », « Hugo », « Inès » ;
  - la place vide, côté spectateur ;
  - l'accroche.
- 2,70 [81] : l'accroche sort (jusqu'à 3,00 [90]).

**Plan 2, table**
- 3,00 [90] : la légende entre (jusqu'à 3,50 [105]).
- 3,70 [111] : le rond « Toi » se pose à la place vide (réservé jusqu'à 4,20 [126]).
- 5,60 [168] : la légende et la table sortent ensemble (jusqu'à 5,90 [177]).

**Plan 3, téléphone**
- 5,90 [177] : la légende entre (jusqu'à 6,40 [192]).
- 6,20 [186] : le téléphone entre (jusqu'à 7,10 [213]), avec 1-repondre, 12:30 et l'étiquette.
- 10,90 [327] : la légende sort (jusqu'à 11,20 [336]). Le titre de Répondre reste lisible jusqu'à 13,67.

**Plan 4, téléphone**
- 11,20 [336] : la légende entre (jusqu'à 11,70 [351]).
- 12,00 [360] : toucher sur « Favorable », la quatrième rangée.
  - 12,13 [364] : l'écran devient 2-repondre-favorable. Fini à 12,33 [370].
- 13,53 [406] : toucher sur « Suivant ».
  - 13,67 [410] : passage vers 3-raison, fini à 14,13 [424]. Les raisons sont à 44 px (partie 4).
- 15,33 [460] : toucher sur la première raison, « « Une ville qui n'essaie rien prend du retard. » ».
  - 15,47 [464] : l'écran devient 4-raison-choisie. La raison passe en couleurs inversées et « Valider » passe au brou. Fini à 15,67 [470].
- 17,20 [516] : la légende sort (jusqu'à 17,50 [525]). La zone des légendes est vide quand on touche « Valider ».
- 17,53 [526] : toucher sur « Valider ».

**Plan 4b, la phrase du jour, puis le portrait**
- 17,67 [530] : passage vers 4b-attente (jusqu'à 18,13 [544]). La barre d'état reste à 12:30.
- De 18,13 à 23,00 : rien ne bouge, et la zone des légendes reste vide.
- 23,00 [690] : le téléphone sort avec l'étiquette (jusqu'à 23,60 [708]).
- 23,30 [699] : la légende entre (jusqu'à 23,80 [714]). Elle commence quand le téléphone est à moitié sorti.
- 23,60 [708] : les trois curseurs paraissent (réservé jusqu'à 24,40 [732]). La Direction artistique choisit le geste :
  - « Précaution » et « Innovation » viennent de la phrase ;
  - puis Sécurité · Liberté et Décision locale · Décision nationale.
- 27,30 [819] : la légende et les curseurs sortent ensemble (jusqu'à 27,60 [828]).

**Plan 5, table**
- 27,60 [828] : la table du jour entre avec les quatre ronds, la carte de « Toi » déjà posée (jusqu'à 28,10 [843]).
- 27,80 [834] : la légende entre (jusqu'à 28,30 [849]).
- Une carte face cachée se pose devant Marie à 28,60 [858], devant Hugo à 28,80 [864], devant Inès à 29,00 [870]. Réservé ; la dernière finit à 29,50 [885].
- 30,70 [921] : la légende sort (jusqu'à 31,00 [930]). La table reste.

**Plan 6, table puis téléphone**
- 31,00 [930] : la légende entre (jusqu'à 31,50 [945]).
- 31,80 [954] : mélange des cartes de Marie, Hugo et Inès. Celle de « Toi » ne bouge pas (réservé jusqu'à 32,80 [984]).
- 32,80 [984] : la table sort (jusqu'à 33,10 [993]).
- 33,10 [993] : le téléphone entre (jusqu'à 34,00 [1020]). Il porte 5-deviner, 08:10, l'étiquette et la carte 1 agrandie :
  « Très favorable · « Moins de camionnettes, ce sont des rues moins encombrées. » »
- De 34,00 à 39,60 : rien ne bouge.
- 39,60 [1188] : la légende sort (jusqu'à 39,90 [1197]).

**Plan 7, téléphone**
- 39,90 [1197] : « « Hugo, sûrement. » » entre (jusqu'à 40,40 [1212]).
- 40,70 [1221] : toucher sur le visage « Hugo » de la carte 1.
  - 40,83 [1225] : l'écran devient 6-deviner-hugo. Fini à 41,03 [1231].
- 42,50 [1275] : la légende sort (jusqu'à 42,80 [1284]). Dans le même geste, **08:10 s'efface** : à l'image 1284, l'heure est à zéro.

**Plan 8, téléphone**
- 42,80 [1284] : le soir tombe (jusqu'à 44,30 [1329]).
  - L'écran verrouillé remplace Deviner.
  - La barre d'état n'affiche aucune heure.
  - L'étiquette passe en version soir.
  - Aucune lueur.
- 44,00 [1320] : la légende entre (jusqu'à 44,50 [1335]).
- 44,80 [1344] : la notification glisse (réservé jusqu'à 45,30 [1359]).
- 48,10 [1443] : la légende sort (jusqu'à 48,40 [1452]).

**Plan 9, téléphone, sans légende**
- 48,40 [1452] : toucher sur la notification.
- 48,53 [1456] : passage vers 7-revelation-fermee, lueur à 0, jusqu'à 49,00 [1470]. 18:00 revient dans la barre d'état avec l'écran.
- 49,10 [1473] : la lampe s'allume (jusqu'à 50,30 [1509]).
- De 50,30 à 51,20 : rien ne bouge. C'est le silence.
- 51,20 [1536] : toucher sur le rond « ? ».
- 51,33 [1540] : le rond se retourne (jusqu'à 51,93 [1558]). Il est vu par la tranche vers 51,63 [1549].
- 52,20 [1566] : « C'était Inès. » entre (jusqu'à 52,67 [1580]).
- 52,60 [1578] : « Ça alors ! » entre (jusqu'à 53,07 [1592]).
- De 53,07 à 55,10 : rien ne bouge.
- 55,10 [1653] : le téléphone sort avec sa lampe et l'étiquette (jusqu'à 55,70 [1671]).

**Plan 11, table du soir**
- 55,70 [1671] : la légende entre (jusqu'à 56,20 [1686]).
- 56,00 [1680] : la table du soir entre, éclairée, avec quatre cartes face cachée (réservé jusqu'à 56,50 [1695]).
- 58,40 [1752] : la lampe de la table s'éteint (jusqu'à 59,20 [1776]).
- 58,90 [1767] : la légende sort (jusqu'à 59,20 [1776]).
- 59,20 [1776] : la table sort (jusqu'à 59,50 [1785]).

**Plan 12, plein**
- 59,50 [1785] : la phrase 1 entre (jusqu'à 60,00 [1800]).
- 63,20 [1896] : la phrase 2 entre sous la phrase 1 (jusqu'à 63,70 [1911]).
- 67,20 [2016] : les deux phrases sortent (jusqu'à 67,50 [2025]).

**Plan 13, plein (version A)**
- 67,50 [2025] : le logo du soir entre (jusqu'à 68,30 [2049]).
- 67,60 [2028] : la promesse en petit entre (jusqu'à 68,10 [2043]).
- 67,90 [2037] : « Fait pour l'iPhone. » entre (jusqu'à 68,40 [2052]).
- De 68,40 à 70,50, l'image finale reste fixe. La dernière image porte le numéro 2114.

### 3. Le passage sur les tensions (plan 4b)

**Où il tombe : entre « Valider » (17,53) et « Tes proches répondent aussi. » (27,80).** Je suis d'accord avec Game design, pour ces raisons :
- **C'est l'ordre de la 1.0 :** « Valider » mène à cet écran. Rien n'est monté. L'ordre d'apparition est l'ordre de besoin.
- **C'est le moment où le jeu répond à ce qu'on vient de faire :** la raison qu'on vient de toucher devient une valeur.
- **Pas avant la réponse :** quand on répond, la tension est cachée (règle 16).
- **Pas après la révélation :** on croirait que 18h révèle des valeurs, et « C'était Inès. » ne serait plus le sommet.
- **Pas à la fin :** « ton portrait » juste avant « Le jeu ne demande pas ce que tu penses » se contredirait.
- **Le concret d'abord :** ta phrase, puis le principe, le portrait.

**Temps 1, de 17,67 à 23,60, dans le téléphone : l'écran 2.5 « En attendant 18h » de la 1.0 (capture 4b-attente)**

Il n'y a pas de légende. Quand le jeu parle, la légende se tait, comme au plan 9.

```
                                   ┌ Texte inventé ┐
┌──────────────────────────────────┤ pour l'exemple├┐
│ 12:30                            └───────────────┘│
│  ┌──────────────────────────────────────────────┐ │
│  │ TA PHRASE DU JOUR            (décor, 23,7 px)│ │
│  │ Aujourd'hui, tu as fait passer               │ │
│  │ l'innovation avant la         (à lire, 52 px)│ │
│  │ précaution.                                  │ │
│  └──────────────────────────────────────────────┘ │
│  Révélation dans 5 h 30     (1.0, 57,6 px, en passant) │
│                                                   │
│                     (vide)                        │
└───────────────────────────────────────────────────┘
```

- La page coupe les lignes de la phrase elle-même. Trois lignes sont probables, à mesurer.
- L'écran n'a pas de « Déjà joué aujourd'hui » : personne n'a encore joué.
- Il n'a pas non plus de bandeau, ni de bloc du message de 18h (l'accord est déjà donné), ni de bouton.

**Temps 2, de 23,30 à 27,60, hors du téléphone : un dessin propre à la vidéo, comme la table**

```
y 200–352      Jour après jour,
               ton portrait se dessine.

               ░░░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒   flou de 17 % à 100 %
               Précaution            Innovation

               ░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░   flou de 2,5 % à 97,5 %
               Sécurité                 Liberté

               ░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░
               Décision locale   Décision nationale
```

- Le dessin suit le curseur de la 1.0, agrandi.
- Les zones floues sont celles que Game design a calculées, sur la seule réponse à T01.
- Aucun point, aucun chiffre, aucune flèche.
- Une seule teinte : les deux bouts sont à la même encre, en palette du jour.
- Les mots des curseurs font au moins 44 px.
- La vidéo n'écrit jamais « huit » ni « sept », et ne montre ni Tradition · Changement, ni le portrait des proches, ni la phrase du dimanche (le serveur de la 1.0 ne l'envoie pas).

**Ce qu'il faut agrandir à 44 px : voir la partie 4.**
- la phrase du jour ;
- les raisons de 3-raison et 4-raison-choisie.

### 4. Les textes à lire dans le téléphone

La taille « vidéo » est la taille de la page, multipliée par 2.

| Écran | Texte | Dans la 1.0 | Vidéo | Traitement |
|---|---|---|---|---|
| 1-repondre | « Robots de livraison sur les trottoirs » | 20,8 px | 44 px | comme en version 1 |
| 3-raison, 4-raison-choisie | les raisons et « Aucune de ces raisons » | 16 px | **44 px** | **nouveau.** La première raison est à lire, les autres en passant. Toutes à la même taille. Repli : 21 px dans la page (42 px). Mesurer que la liste et « Valider » tiennent. |
| idem | « Qu'est-ce qui a le plus pesé ? » | — | 1.0 | décor : la légende 4 dit « et ta raison » |
| 4b-attente | « Ta phrase du jour » | 11,8 px | 23,7 px | décor. La Direction artistique peut monter à 28 px, jamais au niveau de la phrase. |
| 4b-attente | la phrase | 16 px | **52 px** | **agrandie à 26 px dans la page**, jamais sous 22 px. Elle doit rester le texte qui domine l'écran. On ne touche pas au compte à rebours. |
| 4b-attente | « Révélation dans 5 h 30 » | 28,8 px | 57,6 px | à lire en passant. L'horloge de la capture doit dire 12 h 30, et c'est déjà le cas. |
| 5-deviner, 6-deviner-hugo | carte 1, 78 signes | 14,7 px | 42 px | comme les cartes de la version 1 (21 px dans la page). Si elle passe sur trois lignes, la carte 3 peut passer sous le bord. La carte 2 doit rester au-dessus de y = 1620 avec son « H ». |
| 7 et 8-revelation | la carte d'Inès, désormais « Moins de camionnettes… » | 16 px | comme en version 1 | à reconnaître |

### 5. Durée et temps de lecture

**Durée : 70,50 s.** Le moment fort, du toucher sur le « ? » (51,20) à « C'était Inès. » (52,20), tombe à 73–74 % de la vidéo.

| Plan | 1 | 2 | 3 | 4 | 4b | 5 | 6 | 7 | 8 | 9 | 11 | 12 | 13 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Version 1 fabriquée | 4,00 | 4,50 | 7,30 | 7,97 | — | 3,40 | 8,13 | 2,90 | 6,00 | 7,60 | 4,00 | 8,10 | 3,60 | 67,50 |
| Version 2 | 3,00 | 2,90 | 5,30 | 6,47 | 9,93 | 3,40 | 8,90 | 2,90 | 5,60 | 7,30 | 3,80 | 8,00 | 3,00 | 70,50 |

Pourquoi ces durées :
- **Les plans 1, 2, 3, 8, 9 et 13 perdent leurs moments immobiles.** Le plan 1 ne garde que la lecture de l'accroche (correction 5). Le plan 3 passe de 5,8 s à 3,8 s sans mouvement.
- **Le plan 2 suit la légende raccourcie** (gain de 1,2 s).
- **Le plan 4 perd le pliage et la sortie du téléphone**, mais gagne le temps de lire la raison touchée.
- **Le plan 6 s'allonge de 0,8 s,** parce que la carte 1 passe de 65 à 78 signes. C'est le prix de la raison d'Inès.
- **Au plan 13, « Fait pour l'iPhone. » entre avec le logo.**

**Comment je compte**
- La règle est celle de la version 1 : le plus grand de 1,5 s et de (signes ÷ 15), plus 0,5 s.
- « Visible » va de la fin de l'entrée au début de la sortie.

| Texte | Signes | Règle (s) | Visible (s) | Marge |
|---|---|---|---|---|
| Accroche | 32 | 2,63 | 0,00–2,70 | +0,07 |
| « Un jeu avec ton cercle. » | 23 | 2,03 | 3,50–5,60 | +0,07 |
| Légende 3 | 52 | 3,97 | 6,40–10,90 | +0,53 |
| Titre de Répondre, lu après la légende 3 | 37 | 2,97 | lu de 10,37 à 13,34 ; passage à 13,67 | +0,33 |
| Étiquette | 28 | 2,37 | 7,10–23,00 | large |
| Légende 4 | 33 | 2,70 | 11,70–17,20 | +2,80 |
| Première raison | 44 | 3,43 | 14,13–17,67 | +0,11 |
| Phrase du jour | 64 | 4,77 | 18,13–23,00 | +0,10 |
| « Jour après jour, / ton portrait se dessine. » | 41 | 3,23 | 23,80–27,30 | +0,27 |
| Mots des curseurs Sécurité et Décision (en passant) | 15 + 33 | 3,7 si on les lisait | 24,40–27,30, dont 0,27 s après la légende | à lire en passant (partie 10, point 6) |
| « Tes proches répondent aussi. » | 28 | 2,37 | 28,30–30,70 | +0,03 |
| Légende 6 | 40 | 3,17 | 31,50–39,60 | +4,93 |
| Carte 1 | 78 | 5,70 | 34,00–39,90 avant « Hugo, sûrement. » ; 8,80 s jusqu'au soir | +0,20 |
| « Hugo, sûrement. » | 19 | 2,00 | 40,40–42,50 | +0,10 |
| Légende 8 | 45 | 3,50 | 44,50–48,10 | +0,10 |
| « Ton pari : Hugo. » | 16 | 2,00 | 49,00–51,20 | +0,20 |
| « C'était Inès. » | 13 | 2,00 | 52,67–55,10 | +0,43 |
| « Ça alors ! » | 10 | 2,00 | 53,07–55,10 | +0,03 |
| Légende 11 | 32 | 2,63 | 56,20–58,90 | +0,07 |
| Promesse, phrase 1 seule | 39 | 3,10 | 60,00–63,20 | +0,10 |
| Promesse, phrase 2 | 44 | 3,43 | 63,70–67,20 | +0,07 |
| « Fait pour l'iPhone. » | 19 | 2,00 | 68,40–70,50 | +0,10 |

Deux chevauchements, du même ordre qu'en version 1 :
- « Hugo, sûrement. » entre 0,2 s avant que la carte 1 soit lue en entier, si on la lit juste après la légende 6.
- La légende 4b commence à entrer pendant la sortie du téléphone.

**Pour passer sous 67,5 s, il faut retirer un élément**

| Option | Ce qu'on retire | Durée | Ce qu'on perd |
|---|---|---|---|
| **A (recommandée)** | rien | 70,50 s | — |
| A1 | « Toi » reprend la deuxième raison, Inès la première, comme en version 1 | 67,63 s | la phrase à deux valeurs (on lirait « Tu as penché vers l'innovation. »), et le lien entre ta raison et la valeur. Les trois curseurs restent. |
| A2 | les curseurs (temps 2 du plan 4b) | 66,50 s | les « différentes dimensions » et le mot « portrait » |

Je recommande A :
- Le porteur demandait d'aller plus vite **entre les plans**. C'est fait partout.
- Les 3 s en plus paient les deux choses qu'il a demandées : une tension nommée par ses deux valeurs, et plusieurs dimensions.
- Si « pas plus long que la version 1 » suffit, A1 garde les dimensions.
- Si l'on tient strictement à moins de 67,5 s, c'est A2.

### 6. Les points de calage de la musique (pour la Direction artistique)

| Point | Ce qu'on voit | Temps [images] | Proposition | Peut bouger de |
|---|---|---|---|---|
| Début | l'image 0, qui sert de vignette | 0,00 [0] | entrée douce, sans coup fort : beaucoup ouvriront la vidéo le son fort | — |
| (facultatif) Le jeu répond | toucher « Valider », puis la phrase lisible | 17,53 [526] → 18,13 [544] | une première couleur, discrète | 0 |
| (facultatif) Les curseurs | ils paraissent | 23,60 [708] → 24,40 [732] | — | 0 |
| **Le soir tombe** | lin → soir, écran verrouillé | 42,80 [1284] → 44,30 [1329] | la bascule dure tout le fondu | +∞ / −0,10 |
| La notification | elle glisse | 44,80 [1344] | **aucun son de notification réaliste** | — |
| Entrée dans le moment fort | toucher sur la notification, la révélation s'ouvre | 48,40 [1452] ; écran à 49,00 [1470] | — | — |
| La lampe | elle s'allume | 49,10 [1473] → 50,30 [1509] | la musique s'amincit | — |
| **Le silence** | rien ne bouge, puis toucher sur le « ? » | 50,30 [1509] → 51,20 [1536] | quasi-silence : une note qui s'éteint plutôt qu'un blanc total | le toucher : −0,20 / +∞ |
| **Le retournement** | « ? » → « I », vu par la tranche à 51,63 [1549] | 51,33 [1540] → 51,93 [1558] | **l'accent à 51,93 [1558]**, quand le « I » est entier (autre choix : 52,20) | lié au toucher |
| **« C'était Inès. »** | puis « Ça alors ! » | 52,20 [1566] → 52,67 [1580] ; 52,60 [1578] → 53,07 [1592] | l'accent s'épanouit : de l'émerveillement, jamais un son d'erreur ni de victoire | lié au toucher |
| La retombée | la lampe de la table s'éteint | 58,40 [1752] → 59,20 [1776] | descente | — |
| **La promesse arrive** | phrase 1, puis phrase 2 | 59,50 [1785] ; 63,20 [1896] | le thème entier sur la phrase 1, une relance sur la phrase 2 | + seulement |
| **La fin** | le logo, puis l'image fixe | 67,50 [2025] → 68,30 [2049] ; dernière image 2114, fin à 70,50 | l'accord final se pose avec le logo, puis s'éteint avant la dernière image, sans coupure | + seulement |

- En version B (partie 8), la fin passe à 73,70 [2211], dernière image 2210.
- Si un point doit tomber sur un temps de la musique, dites-le-moi. Chaque marge est indiquée. Un retard allonge la vidéo d'autant.
- Rien du sens ne passe par le son.

### 7. Les corrections du Vérificateur

- **4, une seule heure à l'image.**
  - 08:10 s'efface de 42,50 à 42,80, en même temps que « Hugo, sûrement. » sort.
  - À l'image 1284, la première du soir, elle est à zéro.
  - En version 1, elle s'effaçait **pendant** l'apparition de l'écran verrouillé : c'est la cause du défaut.
  - Il n'y a toujours aucune heure dans la barre d'état de l'écran verrouillé. 18:00 revient avec la révélation, à partir de 48,53.
- **5, le plan 1 :** il dure 3,00 s, et l'accroche sort à 2,70.
- **7 :** les deux phrases sont en partie 1, mot pour mot.
  - Le vote de l'Assemblée n'apparaît nulle part, l'écran 9-vote compris.
  - Note pour la correction 6 : le rond vu par la tranche tombe maintenant vers 51,63 [1549].
- **8, les lignes à dire au porteur, une par point, en français courant :**
  1. « Marie, Hugo et Inès sont des prénoms inventés. Si l'un de vos proches en porte un, dites-le, on le change. »
  2. « Le texte sur les robots de livraison est inventé pour l'exemple. »
  3. « La vidéo ne montre pas le vote de l'Assemblée. »
  4. « Les trois curseurs sont dessinés pour la vidéo. Dans l'application, l'écran du portrait arrive avec une mise à jour. »
  5. « Elle dure 70 secondes : chaque passage va plus vite, mais celui sur les valeurs en ajoute dix. » (seulement si A est retenue)
  6. « Envoyez-la d'abord à vous-même, pour voir ce que la messagerie en fait, avec et sans le son. »
  7. Si la version B part aussi : « Une seconde version finit sur le sens du mot Elenchos. Elle dure trois secondes de plus. »
  8. Puis les questions à la famille (partie 9).

### 8. Le nom Elenchos

**Au début : je le déconseille franchement.**
- La première image est la vignette dans la messagerie. Un mot grec et un dessin antique y annoncent un cours ou un musée, pas un jeu entre proches.
- « Tu crois connaître tes proches ? » est la question qui donne envie de regarder. Elle doit venir en premier.
- Ordre de besoin : le sens du nom ne sert qu'une fois le nom vu, et le nom n'apparaît qu'au logo.

**À la fin, sous le logo : c'est la bonne place.**
- Il répond à la question que pose le logo (« Ça veut dire quoi ? »), au moment où elle se pose.
- Il referme la boucle ouverte par l'accroche : « Tu **crois connaître**… » au début, « …ce qu'on **croit savoir** » à la fin.
- **La promesse reste la dernière phrase forte,** en grand au plan 12, dans les deux versions.
- En version B, le sens du nom prend la place de la promesse en petit sous le logo, qui ne faisait que répéter le plan 12. C'est une légende du logo, pas une troisième grande phrase.

**Les mots, tirés de D-049, proposition A**
- Le mot grec ἔλεγχος : décor, en Alegreya, à l'encre secondaire du soir, comme sur l'écran du compte.
- Puis : **« Mettre à l'épreuve / ce qu'on croit savoir. »** (41 signes, 3,23 s). C'est ce que je recommande :
  - c'est le sens, mot pour mot, du texte validé ;
  - les lettres grecques et le dessin disent déjà « grec ».
- Variante avec Socrate : « L'examen de Socrate : / mettre à l'épreuve ce qu'on croit savoir. » (63 signes, 4,70 s, 1,5 s de plus). Socrate est la source, et il faut le connaître pour que son nom parle.

**Le plan 13 en version B**
- 67,50 [2025] : le logo entre, avec ἔλεGχος et le dessin (jusqu'à 68,30 [2049]).
- 67,90 [2037] : le sens du mot entre (jusqu'à 68,40 [2052]).
- 68,20 [2046] : « Fait pour l'iPhone. » entre (jusqu'à 68,70 [2061]).
- Fin à 73,70 [2211]. On lit le sens de 68,40 à 71,63, puis la dernière ligne jusqu'à 73,63, soit +0,07 s de marge.

**Ce que ça coûte**
- 3,2 s de plus, soit 73,70 s ; 75,2 s avec Socrate.
- La fin après le moment fort passe de 18,3 s à 21,5 s.

**Ma recommandation : la version A pour l'envoi à la famille, la B en variante.**
- 3 s de plus, au moment où le porteur demande d'aller plus vite.
- Deux idées sur la dernière image au lieu d'une.
- La 1.0 explique déjà le nom à la création du compte.
- Le risque « cours de philo » chez les plus jeunes n'a pas été testé (D-049).

**Pour le dessin (Direction artistique)**
- Une seule teinte, plus petit que le rond du logo.
- À mon avis, pas de colonnade : la façade de l'Assemblée est un portique à colonnes, et le dessin la rappellerait.

### 9. Les questions à la famille, quatre au plus

**Comment les poser**
- La personne regarde la vidéo une fois, comme elle l'aurait fait d'elle-même, avec ou sans le son.
- On pose les questions **vidéo fermée**, pour que la dernière image ne souffle pas les réponses. On n'explique rien avant.
- Une personne à la fois. On note les réponses mot pour mot.
- On note aussi, sans le demander :
  - si le son était mis ;
  - les pauses ou les retours en arrière, et à quel endroit ;
  - la réaction au retournement.

**Les quatre questions**
1. « Raconte-moi ce jeu en une phrase. »
   - Elle n'a pas passé si la réponse ressemble à : « on vote sur des lois », « un sondage », « un test qui te dit tes valeurs ».
2. « Qu'est-ce qui t'a gêné, s'il y a quelque chose ? »
   - Ce qu'on écoute : un parti, un côté, « ça me fiche », « trop vite », « ça fait vieux », la musique.
   - Notez l'âge.
3. **« Après ta réponse, qu'est-ce que le jeu te dit sur toi ? »** C'est la nouvelle question. Elle remplace « Que se passe-t-il à 18h ? », que la vidéo dit clairement à deux endroits.
   - Ce qu'on attend : « ce que j'ai fait passer en premier », « mon portrait se dessine ».
   - Elle n'a pas passé si on entend : « si j'ai raison », « une note », « de quel bord je suis ».
4. « Qui voit tes réponses ? »
   - Ce qu'on attend : seulement le cercle.

**Sur la musique,** je ne pose pas de question : en famille, on répond « elle est belle » par gentillesse. Le son mis ou non, la réaction au retournement et la question 2 en disent plus.

S'il faut s'en tenir à trois, retirez la question 4 : le plan 11 la dit mot pour mot.

### 10. Ce que je fais autrement que la version 1 ou que Game design

1. **Le pliage disparaît.**
   - La 1.0 passe directement de « Valider » à l'écran 2.5. Plier la réponse avant aurait ajouté une étape que la 1.0 n'a pas.
   - Le lien entre la carte et la réponse tient désormais à deux choses : la carte de « Toi » déjà posée sur la table, comme en version 1, puis « Tes proches répondent aussi. ».
   - Game design parlait encore d'une « carte pliée qui porte la première raison ».
2. **La légende 5 devient « Tes proches répondent aussi. ».**
   - Après « ton portrait se dessine », « Tes proches aussi. » se lirait « ils ont un portrait aussi ».
   - Ce serait promettre le portrait des proches, que Game design écarte.
3. **La légende 2 devient « Un jeu avec ton cercle. ».**
   - L'accroche dit déjà « tes proches », et la table montre qui ils sont.
   - Gain : 1,2 s. Si l'on revient aux mots de la version 1, la vidéo prend 1,2 s de plus.
4. **Les raisons passent à 44 px.** Sans cela, le lien entre « Une ville qui n'essaie rien… » et « l'innovation avant la précaution » ne se fait pas.
5. **Je réserve 1,0 s au mélange.** La Direction artistique tranche.
6. **Temps 2 : les mots Sécurité et Décision se lisent en passant.**
   - Ils sont à l'écran 2,9 s, mais la légende prend la plupart de ce temps.
   - On voit qu'il y a d'autres paires ; on ne les lit pas forcément en entier.
   - Game design prévoyait 4 s pour ce temps ; j'en mets 4,3.
7. **Le passage dure 9,93 s,** et non les 8 à 9 s de Game design : c'est ma règle de lecture.
8. **Légende 4b :** je prends la seconde proposition de Game design, plus courte de 0,4 s. L'autre (« … tes réponses / dessinent ton portrait. ») est la phrase de la carte d'accord de la 1.0. Les deux disent vrai.
9. **Je n'ajoute pas « Déjà joué aujourd'hui ».** Game design le laissait au choix. Il ferait lire 2 s de plus et tirerait l'œil loin de la phrase.

Pour le reste, je suis Game design : la place du passage, les raisons de Toi et d'Inès, les trois tensions, aucun nombre, ni Tradition · Changement, ni phrase du dimanche, ni portrait des proches.

## (2) Décisions antérieures touchées

**Aucune décision du porteur n'est modifiée.** Le découpage applique :
- D-002 : la promesse intacte, dernière grande phrase dans les deux versions ;
- D-012 : une seule teinte, aucune couleur par valeur ;
- D-014 : les mots de la notification ;
- D-049 : « le cercle découvre qui avait dit quoi » ;
- D-054 et D-083 : l'iPhone seulement ;
- D-075, point 1 : l'écran du portrait vient avec une mise à jour, d'où la ligne 4 au porteur ;
- D-076, point 2 : rien sur la campagne ;
- D-077, point 9, ratifié par D-083 : l'esquisse à l'entrée ;
- D-081, point 5, laissé ouvert : aucun nombre, pas de Tradition · Changement ;
- §9 ;
- D-082 : les lignes au porteur.

**D-049, le texte du nom.** La version B n'en reprend qu'un extrait. Le texte de l'écran du compte ne change pas. Ce n'est pas une modification, mais Cohérence doit confirmer que le sens est gardé.

**Ce qui touche le travail de l'équipe** (des choix de détail, D-062, point 5, comme le dit Game design) :
- la fiche de fabrication : le pliage retiré, le mélange plus court, la ligne de l'iPhone qui entre avec le logo, et en version B la promesse en petit remplacée ;
- le découpage de la version 1 : les légendes 2 et 5, les raisons de Toi et d'Inès, la taille des raisons, la façon de poser les questions (plus « sans le son » imposé).

## (3) Limites et doutes

1. **La durée dépasse la cible.** 70,5 s, c'est plus long que 67,5 s. Je ne descends pas plus bas sans passer sous ma règle de lecture. Les options sont en partie 5.
2. **Des mesures restent à faire dans le navigateur :**
   - les raisons à 44 px : est-ce que la liste et « Valider » tiennent ?
   - la phrase à 52 px : sur combien de lignes ?
   - la carte 1 à 78 signes : la carte 3 avait 12 pt de marge ;
   - les mots des curseurs à 44 px ;
   - les légendes 4b et 5 : moins de 880 px par ligne.
3. **La promesse brouillée.** On vient de lire « ton portrait » et l'on lit ensuite « Le jeu ne demande pas ce que tu penses ». C'est le premier risque de clarté. La question 1 le mesurera.
4. **Sans le pliage,** le lien entre la carte et la réponse tient à la seule table du plan 5. C'est à observer.
5. **Le compte à rebours** (57,6 px, en gras) peut tirer l'œil loin de la phrase. Si la Direction artistique le constate, elle agrandit la phrase jusqu'à 28 px dans la page.
6. **On cherchera peut-être le portrait** dans l'application sans le trouver avant la mise à jour. La ligne 4 au porteur et le bilan d'entrée le préviennent.
7. **T01 est un texte d'entrée** dans le lot d'exemple, et la 1.0 ne donne pas de phrase du jour pour les textes d'entrée. La vidéo le joue comme un texte du jour. C'est invisible pour le spectateur.
8. **Je ne juge pas la musique.** Mes points de calage sont des temps d'image. Le silence « qui donne des frissons » n'existe qu'au son.
9. **Le nom.** La version B ne dit pas comment se prononce Elenchos, et le risque « scolaire » n'a pas été testé.
10. **Le seuil de 44 px et la règle des 15 signes par seconde** sont des estimations prudentes. Elles restent à vérifier sur l'iPhone du porteur, après passage dans la messagerie.

**À tester avec de vraies personnes :**
- les quatre questions ;
- les pauses sur les curseurs, signe d'un temps trop court ou d'une lecture « gauche-droite » ;
- le son mis ou non ;
- la réaction au retournement ;
- la compréhension de « Un jeu avec ton cercle. ».

Comme la première fois, le porteur s'envoie d'abord la vidéo à lui-même.

Fichiers utiles :
- `/home/user/elenchos/docs/etape-6/rapports/video-decoupage.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-tensions-game-design.md`
- `/home/user/elenchos/docs/etape-6/video-fabrication.md`
- `/home/user/elenchos/jeu/outils/video/scenario.js`
- `/home/user/elenchos/jeu/outils/video/ecrans-video.ts`
