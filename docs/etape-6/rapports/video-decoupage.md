<!-- Rapport d'UX (découpage unique de la vidéo), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Découpage de fabrication unique de la vidéo (UX)

J'ai lu en entier ma définition, `CLAUDE.md`, `docs/decisions.md` (jusqu'à D-083), `docs/projet.md`, `docs/vision.md`, le scénario, les deux relectures, la charte et les arbitrages. J'ai regardé les images 1 à 8 et `ecrans.json`, et vérifié les mots et les tailles dans `jeu/public/style.css`, `jeu/public/typo.js`, `jeu/public/textes/` et `jeu/src/contrat.ts` (lignes 981 et 993). Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` ni sous `docs/essai/`.

## (1) Réponse au brief

### 0. Conventions (à lire avant le tableau)

**Temps**
- 30 images par seconde. L'image n commence à n/30 s.
- Chaque temps est donné en secondes (deux décimales) et en numéro d'image, entre crochets. Le numéro fait foi. Tous les débuts tombent sur une image entière.
- Un plan commence à l'image où son premier élément commence à entrer. Il finit quand ses sorties sont finies (fin exclue).
- Il n'y a pas de plan 10 (coupé, arbitrage 3). Les numéros restent ceux des arbitrages.

**Durées des gestes**
- Ce sont celles de la charte, arrondies à l'image :
  - entrée d'un texte : 15 images ; sortie : 9 ;
  - toucher : l'anneau dure 12 images, et l'état change 4 images après le début du toucher, en 6 images ;
  - passage d'écran : 14 ;
  - entrée du téléphone : 27 ; sortie : 18 ;
  - le soir tombe : 45 ;
  - la lampe s'allume en 36 et s'éteint en 24 ;
  - retournement : 18 ; logo : 24.
- La table n'est pas encore dans la charte. Je réserve 15 images à son entrée et 9 à sa sortie. Ses gestes ont des fenêtres marquées « réservé », dans lesquelles la Direction artistique dessine le geste.
- Si la Direction artistique change une durée, les débuts ne bougent pas. On revérifie seulement les temps de lecture de la partie 4.
- Après chaque changement qui compte, 1,2 s passent sans mouvement avant le geste suivant. C'est déjà vérifié dans les temps ci-dessous.

**Légendes**
- Elles vont dans la zone y = 200 à 352, sur deux lignes au plus.
- Les coupes de ligne sont forcées aux « / », et nulle part ailleurs.
- Chaque chaîne passe par `typographier` de `jeu/public/typo.js`, la fonction de la 1.0 : apostrophe courbe, espace fine insécable avant ? ! ;, espace insécable avant : et », et après «.

**Écrans**
- Ce sont les HTML tirés. Les images 1 à 6 perdent l'en-tête, le repère de la journée et la barre d'onglets. Rien d'autre n'est retiré, donc « Relire », « Passer », « ← Changer ma position », « Valider » et les petites lignes restent.
- Les écrans 7 et 8 n'ont rien à retirer.

**Table**
- De gauche à droite : Marie, Hugo, Inès, dans l'ordre des visages des cartes. « Toi » est du côté du spectateur.
- Ainsi, Hugo est au milieu sur la table comme sur la carte.

### 1. Le tableau des plans

#### 1a. Vue d'ensemble

| Plan | Début → fin (s) | Images | Sorte | Écrans de la 1.0 | Barre d'état | Étiquette | Palette |
|---|---|---|---|---|---|---|---|
| 1 | 0,00 → 4,00 | 0 → 120 | table | — | — | non | jour |
| 2 | 4,00 → 8,50 | 120 → 255 | table | — | — | non | jour |
| 3 | 8,50 → 15,80 | 255 → 474 | téléphone | 1-repondre | 12:30 | oui, dès 8,80 | jour |
| 4 | 15,80 → 22,60 | 474 → 678 | téléphone | 1-repondre → 2-repondre-favorable → 3-raison → 4-raison-choisie | 12:30 | oui, sort avec le téléphone | jour |
| 5 | 22,60 → 26,50 | 678 → 795 | table | — | — | non | jour |
| 6 | 26,50 → 34,30 | 795 → 1029 | table jusqu'à 28,60, puis téléphone (jamais ensemble) | 5-deviner | 08:10 | oui, dès 28,60 | jour |
| 7 | 34,30 → 37,20 | 1029 → 1116 | téléphone | 5-deviner → 6-deviner-hugo | 08:10 | oui | jour |
| 8 | 37,20 → 43,20 | 1116 → 1296 | téléphone | 6-deviner-hugo → écran verrouillé (dessiné d'après la maquette 2.6 ; ce n'est pas une image de la 1.0) | 08:10 → 18:00 | oui, passe en version soir | jour → soir de 37,20 à 38,70 ; aucune lueur |
| 9 | 43,20 → 50,80 | 1296 → 1524 | téléphone | écran verrouillé → 7-revelation-fermee → 8-revelation-ouverte | 18:00 | oui, sort avec le téléphone | soir ; lampe dans l'écran dès 43,90 |
| 11 | 50,80 → 54,80 | 1524 → 1644 | table | — | — | non | soir ; lueur sur la table si la DA la retient, éteinte de 54,00 à 54,80 |
| 12 | 54,80 → 62,90 | 1644 → 1887 | plein | — | — | non | soir, sans lampe ; une seule couleur, lin du soir |
| 13 | 62,90 → 66,50 | 1887 → 1995 | plein | — | — | non | soir, sans lampe ; logo version soir |

#### 1b. Les mots exacts, avec les coupes

| Plan | Texte | Place |
|---|---|---|
| 1 | Tu crois connaître / tes proches ? | accroche (voir la note) |
| 1 à 6, 11 | Marie · Hugo · Inès | sous les ronds de la table |
| 2 à 6, 11 | Toi | sous le rond de « Toi » |
| 2 | Un jeu avec ton cercle : / famille ou amis. | légende |
| 3 | Chaque jour, un vrai texte / de l’Assemblée nationale. | légende |
| 3, 4, 6 à 9 | Texte inventé pour l’exemple | étiquette, une ligne, 40 px |
| 4 | Tu donnes ton avis, / et ta raison. | légende |
| 5 | Tes proches aussi. | légende |
| 6 | Le lendemain, tu devines / qui a dit quoi. | légende |
| 7 | « Hugo, sûrement. » | légende |
| 8 | À 18h, le cercle découvre / qui avait dit quoi. | légende |
| 9 | (aucune légende) | — |
| 11 | Tes réponses restent / entre vous. | légende |
| 12 | Le jeu ne demande pas / ce que tu penses. | plein, phrase 1 |
| 12 | Il demande qui, / dans ton cercle, / a pensé ça. | plein, phrase 2, sous la 1 |
| 13 | Le jeu ne demande pas ce que tu penses. / Il demande qui, dans ton cercle, a pensé ça. | sous le logo, 40 px, une phrase par ligne |
| 13 | Fait pour l’iPhone. | sous la promesse |

Notes :
- **Accroche.** À 80 px, ses deux lignes font 184 px et ne tiennent pas dans la zone des légendes, qui fait 152 px. La Direction artistique choisit :
  - soit 64 px, dans la zone des légendes ;
  - soit 80 px, plus bas, au-dessus de la table, toujours entre y = 200 et 1620.
- **Plan 2, sans virgule.** Le Vérificateur gardait la virgule de « Un jeu quotidien, avec… ». Sans « quotidien », elle se lit comme une hésitation. « Chaque jour », au plan 3, dit déjà le quotidien.
- **Plan 13.** L'ordre de haut en bas est : logo, promesse, dernière ligne. Le bloc entier reste au-dessus de y = 1620.

#### 1c. Les événements, plan par plan

**Plan 1, table**
- 0,00 [0] : l'image 0 est déjà composée, rien n'entre. On voit la table vue de dessus, les ronds M, H, I avec « Marie », « Hugo », « Inès », une place vide côté spectateur, et l'accroche.
- 3,70 [111] : l'accroche sort (jusqu'à 4,00).

**Plan 2, table**
- 4,00 [120] : la légende entre (jusqu'à 4,50).
- 4,80 [144] : le rond de « Toi » se pose à la place vide, avec « Toi » dessous (réservé jusqu'à 5,30).
- 5,60 [168] : si la Direction artistique dessine le cercle par un filet, le filet relie les quatre ronds (réservé jusqu'à 6,40). Sinon, rien ne se passe.
- 8,20 [246] : la légende et la table sortent ensemble (jusqu'à 8,50).

**Plan 3, téléphone**
- 8,50 [255] : la légende entre (jusqu'à 9,00).
- 8,80 [264] : le téléphone entre (jusqu'à 9,70), avec 1-repondre et 12:30. L'étiquette entre avec lui, dans le même geste.
- De 9,70 à 15,50 : rien ne bouge. C'est le temps de lire la légende, l'étiquette et le titre.
- 15,50 [465] : la légende sort (jusqu'à 15,80).

**Plan 4, téléphone**
- 15,80 [474] : la légende entre (jusqu'à 16,30).
- 16,60 [498] : toucher sur la rangée « Favorable », la quatrième.
  - 16,73 [502] : l'écran devient 2-repondre-favorable. La rangée se remplit d'encre et « Suivant » passe du gris au brou. Fini à 16,93 [508].
- 18,20 [546] : toucher sur « Suivant ».
  - 18,33 [550] : passage d'écran vers 3-raison, fini à 18,80 [564].
- 20,00 [600] : toucher sur « « Moins de camionnettes, ce sont des rues moins encombrées. » », la deuxième raison.
  - 20,13 [604] : l'écran devient 4-raison-choisie et « Valider » passe au brou. Fini à 20,33 [610].
- 21,60 [648] : toucher sur « Valider ».
- 22,00 [660] : le téléphone sort avec l'étiquette (jusqu'à 22,60).
- 22,30 [669] : la légende sort (jusqu'à 22,60).

**Plan 5, table**
- 22,60 [678] : la table du jour entre avec les quatre ronds (jusqu'à 23,10).
- 23,10 [693] : une carte face cachée se pose devant « Toi » (réservé jusqu'à 23,60).
- 23,60 [708] : la légende entre (jusqu'à 24,10).
- 24,40 [732], 24,60 [738] et 24,80 [744] : une carte face cachée se pose devant Marie, puis Hugo, puis Inès (réservé, la dernière finit à 25,30).
- 26,20 [786] : la légende sort (jusqu'à 26,50). La table reste.

**Plan 6, table puis téléphone**
- 26,50 [795] : la légende entre (jusqu'à 27,00).
- 27,30 [819] : les cartes de Marie, Hugo et Inès glissent au centre et se mélangent. La carte de « Toi » ne bouge pas (réservé jusqu'à 28,30).
- 28,30 [849] : la table sort (jusqu'à 28,60). La légende reste.
- 28,60 [858] : le téléphone entre (jusqu'à 29,50), avec 5-deviner, 08:10, l'étiquette et la carte 1 agrandie (voir la partie 2).
- De 29,50 à 34,00 : rien ne bouge. C'est le temps de lire la carte 1.
- 34,00 [1020] : la légende sort (jusqu'à 34,30).

**Plan 7, téléphone**
- 34,30 [1029] : la légende « « Hugo, sûrement. » » entre (jusqu'à 34,80).
- 35,10 [1053] : toucher sur le visage « Hugo » (rond « H ») de la carte « Très favorable · « Une ville qui n’essaie rien prend du retard. » ».
  - 35,23 [1057] : l'écran devient 6-deviner-hugo. Le rond H se remplit d'encre, et Hugo se grise sur les cartes 2 et 3. Fini à 35,43 [1063].
- 36,90 [1107] : la légende sort (jusqu'à 37,20).

**Plan 8, téléphone**
- 37,20 [1116] : le soir tombe (jusqu'à 38,70).
  - Le fond passe du lin au soir.
  - Dans le téléphone, 6-deviner-hugo laisse place à l'écran verrouillé, en fondu.
  - L'heure passe de 08:10 à 18:00 par un fondu, de 37,90 [1137] à 38,10 [1143].
  - L'étiquette passe en version soir.
  - Aucun rond ne s'éclaire, aucune lueur.
- 38,70 [1161] : la légende entre (jusqu'à 39,20).
- 39,50 [1185] : la notification glisse (réservé jusqu'à 40,00).
  - Titre : « Elenchos ».
  - Texte : « 18h. Qui avait dit quoi ? La révélation d’hier t’attend, et la question d’aujourd’hui. »
  - Sur l'écran verrouillé, l'heure seule, sans date.
- 42,90 [1287] : la légende sort (jusqu'à 43,20).

**Plan 9, téléphone ; la zone des légendes reste vide**
- 43,20 [1296] : toucher sur la notification.
- 43,33 [1300] : passage d'écran vers 7-revelation-fermee, avec la lueur à 0 %. Fini à 43,80 [1314].
- 43,90 [1317] : la lampe s'allume dans l'écran, de 0 à 100 % (jusqu'à 45,10).
- 46,00 [1380] : toucher sur le rond « ? ».
- 46,13 [1384] : le rond se retourne (jusqu'à 46,73) : « ? » devient « I ».
- 47,00 [1410] : « C’était Inès. » entre (jusqu'à 47,47).
- 47,40 [1422] : « Ça alors ! » entre (jusqu'à 47,87). L'écran est alors 8-revelation-ouverte.
- De 47,87 à 50,20 : rien ne bouge.
- 50,20 [1506] : le téléphone sort avec sa lampe et l'étiquette (jusqu'à 50,80).

**Plan 11, table du soir**
- 50,80 [1524] : la légende entre (jusqu'à 51,30).
- 51,10 [1533] : la table du soir entre (réservé jusqu'à 51,60).
  - On voit les quatre ronds avec leurs prénoms, et une carte face cachée devant chacun, sans aucun signe.
  - La lueur de la lampe éclaire la table, si la Direction artistique la retient.
- 54,00 [1620] : la légende sort (jusqu'à 54,30). La lampe s'éteint et la table s'efface (jusqu'à 54,80).

**Plan 12, plein**
- 54,80 [1644] : la phrase 1 entre (jusqu'à 55,30).
- 58,50 [1755] : la phrase 2 entre sous la phrase 1, qui reste (jusqu'à 59,00).
- 62,60 [1878] : les deux phrases sortent ensemble (jusqu'à 62,90).

**Plan 13, plein**
- 62,90 [1887] : le logo complet, version soir, entre (jusqu'à 63,70).
- 63,00 [1890] : la promesse, recomposée à 40 px, entre sous le logo (jusqu'à 63,50).
- 63,70 [1911] : « Fait pour l’iPhone. » entre (jusqu'à 64,20).
- De 64,20 à 66,50 : l'image finale reste fixe 2,30 s. La dernière image porte le numéro 1994.

### 2. Les textes à lire dans le téléphone

La colonne « 1,71 » donne la taille dans la vidéo au facteur uniforme de l'arbitrage.

| Écran (plans) | Texte | Dans la 1.0 | À 1,71 | Traitement |
|---|---|---|---|---|
| 1-repondre (3, début du 4) | « Robots de livraison sur les trottoirs » | 20,8 px | 35,6 px | **agrandi**, 44 px au moins ; il passera sur deux lignes |
| 5-deviner, 6-deviner-hugo (6, 7) | carte 1 : « Très favorable · « Une ville qui n’essaie rien prend du retard. » » | 14,7 px gras | 25,2 px | **agrandi**, 44 px au moins. La rangée de visages de cette carte suit le même facteur. |
| idem | « À qui sont ces réponses ? » | 16 px | 27,4 px | **redit dans la légende**, par le sens : « Le lendemain, tu devines qui a dit quoi. » C'est la correction du Vérificateur (point 3), faite pour ça. Le texte reste en décor, sans agrandissement. |
| idem | « Hugo » sous le visage touché de la carte 1 | 11,5 px | 19,7 px | **à reconnaître**, pas à lire : le mot vient d'être lu dans la légende. Il suit le facteur de la carte 1, soit environ 34 px. |
| écran verrouillé (8) | texte de la notification | — | — | **redit dans la légende** : « qui avait dit quoi » est repris mot pour mot. Le texte reste en décor. |
| 7, 8-revelation (9) | « Ton pari : Hugo. » | 13,6 px | 23,3 px | **agrandi**, 44 px au moins |
| idem | « C’était Inès. » | 28,8 px | 49,2 px | déjà au-dessus de 44 px. Il doit rester nettement le plus grand texte de l'écran : s'il faut, la DA l'agrandit aussi. |
| idem | « Ça alors ! » | 16 px | 27,4 px | **agrandi**, 44 px au moins |
| idem | « Très favorable · « Une ville… » » | 16 px gras | 27,4 px | **à reconnaître**. Je recommande la même taille qu'aux plans 6 et 7 : on voit tout de suite que c'est la même phrase. Si cela ne tient pas, il reste en décor, et « Ton pari : Hugo. » fait le lien. |

Tout le reste de l'écran est du décor : les trois lignes, la mention de l'IA, « · auteur masqué », les rangées, les raisons, la règle de Deviner, les cartes 2 et 3, le bandeau.

Deux contraintes viennent de ces agrandissements :
- **Carte 2.** Elle doit rester au-dessus de y = 1620, avec son rond « H », pour qu'on voie Hugo se griser. Si la place manque, c'est le bas de l'écran (la carte 3, « Valider ») qui passe sous le bord, comme un écran pas encore défilé. On ne réduit jamais la carte 1.
- **Étiquette.** Elle doit être lue juste après la légende. Les coins du bas du téléphone sont sous y = 1620. Elle va donc à un coin du haut ; la DA choisit lequel, en évitant l'heure et la croix « × » de la révélation.

### 3. La dernière ligne

**« Fait pour l’iPhone. »**
- C'est un fait aujourd'hui, et ce sera encore vrai après la sortie. Il ne dépend ni d'Apple ni d'une date (D-075).
- C'est ce qu'un proche sur Android doit savoir (D-054, D-083).
- Les mots sont déjà relus : la fiche App Store dit « fait pour l’iPhone » (`docs/etape-6/sortie/fiche-app-store-textes.md`, ligne 71).
- « Bientôt sur iPhone. » annonce une date. C'est déjà faux pour les proches qui sont dans TestFlight, et ce le sera pour tous le jour de la sortie.

### 4. Durée et temps de lecture

**Durée totale : 66,50 s, soit 1 995 images.** C'est sous les 70 s. Le moment fort va du toucher sur le rond (46,00) à « C’était Inès. » (47,00), soit 69 à 71 % de la vidéo. C'est dans la fenêtre du Vérificateur (de 0:44 à 0:51).

| Plan | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 12 | 13 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Base du Vérificateur | 4,5 | 5 | 7 | 7 | 3 | 6 | 6 | 5 | 7 | 3,5 | 7,5 | 4,5 | 66 |
| Ce découpage | 4,0 | 4,5 | 7,3 | 6,8 | 3,9 | 7,8 | 2,9 | 6,0 | 7,6 | 4,0 | 8,1 | 3,6 | 66,5 |

Pourquoi ces écarts :
- Le plan 6 porte maintenant le mélange et la lecture de la carte 1, que la base mettait dans le zoom du plan 7.
- Le plan 7 ne garde que la pensée et un toucher.
- Le plan 8 donne à sa légende ses 3,5 s avant le toucher.
- Le plan 12 donne à chaque phrase de la promesse son temps.
- Les plans 1, 2 et 13 perdent leur fin immobile.

**Comment je compte**
- Les signes comptent tout, espaces et ponctuation compris.
- Règle : le plus grand de 1,5 s et de signes ÷ 15, plus 0,5 s. Elle redonne bien les 3,3 s de l'exemple de la charte pour 42 signes.
- « Visible » va de la fin de l'entrée au début de la sortie.

| Texte | Signes | Règle (s) | Visible (s) | Marge |
|---|---|---|---|---|
| Accroche | 32 | 2,63 | 3,70 | +1,07 |
| Légende 2 | 41 | 3,23 | 3,70 | +0,47 |
| Légende 3 | 52 | 3,97 | 6,50 | +2,53 |
| Légende 4 | 33 | 2,70 | 6,00 | +3,30 |
| Légende 5 | 18 | 2,00 | 2,10 | +0,10 |
| Légende 6 | 40 | 3,17 | 7,00 | +3,83 |
| Légende 7 | 19 | 2,00 | 2,10 | +0,10 |
| Légende 8 | 45 | 3,50 | 3,70 | +0,20 |
| Légende 11 | 32 | 2,63 | 2,70 | +0,07 |
| Promesse, phrase 1 (seule) | 39 | 3,10 | 3,20 (7,30 en tout) | +0,10 |
| Promesse, phrase 2 | 44 | 3,43 | 3,60 | +0,17 |
| « Fait pour l’iPhone. » | 19 | 2,00 | 2,30 | +0,30 |
| Étiquette (plan 3, écran lisible dès 9,70) | 28 | 2,37 | 12,30 | +9,93 |
| Titre dans l'écran | 37 | 2,97 | 8,63 | +5,66 |
| Carte 1 | 65 | 4,83 | 7,70 | +2,87 |
| « Ton pari : Hugo. », avant le retournement | 16 | 2,00 | 2,20 | +0,20 |
| « C’était Inès. » | 13 | 2,00 | 2,73 | +0,73 |
| « Ça alors ! » | 10 | 2,00 | 2,33 | +0,33 |

La promesse du plan 13 n'est pas comptée : elle a déjà été lue au plan 12.

**Charge par plan.** Le plan 3 est le plus dense : 117 signes, soit 9,3 s à la règle. Il tient parce que le titre et l'étiquette restent visibles pendant le début du plan 4.

### 5. Ce que je conteste ou précise dans les arbitrages

1. **Arbitrage 9 : l'étiquette reste aussi au plan 8.**
   - Je propose une règle simple : l'étiquette fait partie du téléphone. Elle entre et sort avec lui, donc elle reste du plan 6 au plan 9.
   - Raison : une étiquette qui sort puis revient 5 s plus tard se lit comme un événement. Elle tirerait l'œil juste avant le moment fort.
   - Sources : arbitrage 1 (le téléphone entre et sort toujours de la même façon) ; charte, partie 5 (une seule chose bouge à la fois) ; contrôle 7 du Vérificateur (l'étiquette à la même place partout).
2. **Arbitrage 16 : la phrase 2 de la promesse sur trois lignes, à 80 px.**
   - D'après mes estimations, « deux lignes par phrase » est impossible à 72 px sans couper « dans ton cercle ». La coupe « Il demande qui, dans ton cercle, / a pensé ça. » met 32 signes sur la première ligne : il faudrait environ 64 px, la taille d'une légende.
   - Même si la mesure montre que deux lignes tiennent à 72 px, je garde les trois lignes. Les coupes tombent sur les virgules, ce qui est le rythme de lecture de la phrase. « dans ton cercle » tient seul sur sa ligne. « a pensé ça » reste sur une même ligne.
   - Source : ce sont les coupes du Vérificateur (point 13).
3. **Arbitrage 10 : « À qui sont ces réponses ? » est redit par le sens.**
   - Il n'est pas redit mot pour mot : c'est la légende du plan 6 qui porte son sens.
   - C'est ma lecture de « redits dans la légende ». À confirmer par Cohérence.
4. **Charte, partie 2, pas un arbitrage : les espaces.**
   - La charte met une espace fine dans les guillemets. La 1.0 y met une insécable (`typo.js`, ligne 78).
   - Je suis la 1.0, pour que « « Hugo, sûrement. » » ressemble à la carte qu'il commente.

Rien d'autre.

### 6. Les questions à poser à la famille

Elles se posent après un seul visionnage, sans le son, avant toute explication, à une personne à la fois. On note la réponse mot pour mot. J'en propose quatre, pas trois : l'arbitrage 19 ajoute une question ouverte à la place de « une couleur vous a-t-elle fait penser à un parti ? ». Je la mets en deuxième, pour que les questions précises ne la soufflent pas.

1. « Raconte-moi ce jeu en une phrase. »
   - C'est le test de la promesse.
   - Elle n'a pas passé si la réponse ressemble à « on vote sur des lois », « c'est un sondage » ou « on dit ce qu'on pense de la politique ».
2. « Qu'est-ce qui t'a gêné, s'il y a quelque chose ? »
   - On recueille sans rien souffler : un parti, un côté, « ça fait vieux », « trop petit », « trop vite ».
   - Notez l'âge de la personne.
3. « Que se passe-t-il à 18h ? »
   - Attendu : on découvre qui avait dit quoi.
4. « Qui voit tes réponses ? »
   - Attendu : seulement le cercle.

En plus, sans poser de question : notez qui a mis sur pause ou revu un passage, et lequel.

S'il faut s'en tenir à trois, retirez la question 3 : c'est le message que la vidéo dit le plus clairement.

## (2) Décisions antérieures touchées

Aucune. Le découpage applique :
- D-002 : la promesse mot pour mot, d'une seule couleur, jamais reformulée ;
- D-012 : les deux palettes, une seule lampe à la révélation, aucune couleur par position ;
- D-014 : les phrases validées, avec le message de 18h de `contrat.ts`, ligne 993 ;
- D-049 : « le cercle découvre qui avait dit quoi » ;
- D-054 et D-083 : l'iPhone seulement ;
- D-075 : rien que la 1.0, aucune date promise ;
- D-076, point 2 : rien sur la campagne ;
- §9 : aucun chiffre, aucun désaccord mis en scène, des cartes face cachée.

Ni le mot « sondage », ni rien sur la présidentielle.

Ce qui touche les arbitrages de l'orchestrateur (et non les décisions du porteur) : deux précisions (points 1 et 3 de la partie 5) et une contestation (point 2).

## (3) Limites et doutes

1. **Mesures estimées.** Les coupes, les largeurs et les hauteurs sont des estimations. La ligne 1 du plan 3 fait 26 signes, à la limite de la charte : à mesurer. Si elle déborde, on réduit les marges de côté pour cette légende. On ne coupe jamais ailleurs.
2. **Seuil de 44 px.** C'est une estimation du Vérificateur, à valider sur l'iPhone du porteur, dans la messagerie, après recompression. « Hugo » à environ 34 px est un pari sur la reconnaissance d'un mot déjà lu.
3. **Place du rond.** Dans la 1.0, le rond « ? » est à gauche, sous « Ton pari ». Il n'est pas au centre de la lumière, comme le suppose la charte (partie 5, 42 % de la hauteur). La DA doit garder la place de la 1.0, ou dire qu'il s'agit d'un réglage.
4. **Décor sous le plancher de la charte.** Au facteur 1,71, deux décors tombent sous les 22 px de la charte : l'étiquette « Un vrai texte… » (environ 20 px) et les prénoms des cartes 2 et 3 (environ 20 px). C'est à la DA de trancher.
5. **Points de la révélation.** Les trois points en haut de la révélation disent « une carte, puis deux écrans ». Il faut vérifier que la 1.0 affiche bien cela pour cette manche. C'est du décor, mais le Vérificateur compare.
6. **Moments immobiles.** Rien ne bouge pendant 3,7 s (plan 1), 5,8 s (plan 3) et 4,5 s (plan 6). C'est du temps de lecture, mais la vidéo peut paraître lente. À observer : quelqu'un a-t-il voulu avancer ?
7. **« Fait pour l’iPhone. »** De mémoire, « Made for iPhone » est le nom d'un programme de licence d'Apple pour les accessoires. Ici, c'est du texte simple, sans badge, déjà dans la fiche App Store. Risque faible, à vérifier si la vidéo circule au-delà de la famille.
8. **Risque de clarté principal.** On voit donner un avis, puis on lit « ne demande pas ce que tu penses ». Seule la famille le tranchera.
9. **Hypothèses non vérifiées.**
   - La vignette est la première image.
   - Les zones couvertes par les lecteurs sont des hypothèses.
   - La règle des 15 signes par seconde est prudente.

À tester avec de vraies personnes : les questions de la partie 6. Faites d'abord l'envoi au porteur lui-même, sur son iPhone.
