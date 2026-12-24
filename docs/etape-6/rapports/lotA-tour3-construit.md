# Lot A, troisième tour : les corrections de la revue

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Le rapport du deuxième tour a été remis. Il est dans le dossier de travail partagé, `lotA-tour2-rapport.md`. Un erratum est en tête : ses chiffres positifs de « reste » comptaient 8 px de trop, et ses chiffres négatifs sont justes.

Ce tour compte vingt et un commits après `6ebaec2`, sans réécriture. La revue de code peut porter sur les deuxième et troisième tours ensemble, jusqu'au dernier commit, `485aa61`.
- Aucun fichier partagé n'est touché (`routes/index.ts`, `routes.ts`, `CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, `harnais.ts`).
- Le serveur n'est pas touché, et il n'y a aucune migration.

**En bref.**
- Les constats 1 à 5, 7, 8 et 9 de la revue sont corrigés, chacun avec son test et une contre-épreuve.
- Les décisions déléguées sont construites : le réseau dans une place qui existe déjà, « déjà joué » sur deux lignes, la phrase courte de Chrome, « Passer » qui reste sur la carte, la phrase de retour du défi.
- Le branchement du lot 7 est fait derrière une garde. Il ne demande aucune retouche à l'intégration.
- Trois écrans défilent encore. Ils sont mesurés, et rien n'est coupé de mon chef :
  - Deviner, quand un autre cercle n'a rien à deviner : 23 px en 375 × 667, 25 en 360 × 640.
  - L'attente la plus chargée, avec la phrase du jour de 100 signes : 8 et 11 px.
  - Le serveur muet, avec ses mots actuels.

## 1. Les commits

| Commit | Sujet |
|---|---|
| `946926a` | Constat 2 a : « Revoir la révélation › » ne grandit plus l'en-tête |
| `b0dabd9` | Constat 8 : la réponse montrée de Deviner est gardée par texte d'hier et par cercle |
| `5a9427e` | Constat 1 : la garde de 0,6 s sur « Valider » (et d'abord « Passer ») de Deviner |
| `2e75b3c` | Constat 2 b : la ligne du défi n'est plus sur Deviner |
| `d2ce4a2` | Constat 2 c : « Tu as rejoint » et « Ton cercle est créé » attendent Répondre |
| `f7897f8` | Une carte passée se reprend jusqu'à « Valider » ; le commentaire faux est corrigé |
| `388c295` | « Passer » reste sur la carte, « Passée » prend sa place, sa garde part |
| `6c743e7` | Deviner reçoit la phrase de retour d'un défi arrêté, dans sa ligne d'avis |
| `9581232` | Constat 2 d : les visages en cinq colonnes, les noms coupés à la place réelle |
| `26d79e9` | La phrase d'accord de Chrome perd « te » et tient sur une ligne en 360 de large |
| `192952b` | La phrase « déjà joué » sur deux lignes au plus |
| `a6f4902` | Sans réseau, le message prend une place qui existe déjà |
| `e6dc5bf` | Constat 5 : les tests du « d'un bloc » mesurent le vrai contenu |
| `54ea7b6` | Constat 2 : le test de Deviner d'un bloc porte les états du tableau d'UX |
| `8efb52f` | Deviner prend la phrase de retour au lot 7, derrière une garde |
| `f2c253c` | Constat 9 : le titre en rappel sur deux lignes, la ligne d'hier coupée dans l'ordre |
| `0f24549` | Constat 3 : la carte d'accord prend la main à son titre, une fois chargée |
| `4e922e2` | Constat 7 : une carte changée en plein défi prend la garde |
| `1f0ceac` | Constat 4 : après un choix au clavier, la main reste sur le bouton choisi |
| `fa2932e` | Constat 9, suite : la ligne d'hier garde ses espaces d'avant |
| `485aa61` | Constat 5, suite : le commentaire de la vraie carte suit la mesure (commentaire seulement) |

Chaque commit dit ce qu'il change, ce qu'il mesure, ses tests et ses contre-épreuves. Ce rapport en reprend l'essentiel.

## 2. Ce qui change à l'écran

**Deviner.**
- « Revoir la révélation › » garde sa cible de 44 px sans grandir l'en-tête. La marge négative mesurée est de −9 px au-dessus et −14 px au-dessous. L'estimation de −9 px de chaque côté ne rendait que 14 px.
- « Valider » attend 0,6 s, grisé, chaque fois qu'il paraît sous le doigt. La garde se lève sur place, sans redessin : la main de VoiceOver reste sur le même bouton.
- La ligne du défi et les bandeaux « Tu as rejoint » et « Ton cercle est créé » ne s'affichent plus sur Deviner. Répondre ou l'attente les montrent.
- Les visages sont rangés en cinq colonnes égales, dans l'ordre d'arrivée. Le nom tient sur deux lignes au plus jusqu'à cinq visages, et sur une ligne au-delà, avec « … ».
  - Un mot n'est plus coupé d'une ligne à l'autre.
  - Deux noms coupés qui se liraient pareil sont coupés au milieu : « Marie-Ch…ne » et « Marie-Chr…le ».
- « Passer » ne change plus de réponse. « Passée » prend sa place, et la main y va. Une carte passée se reprend en posant un visage, jusqu'à « Valider ».
- La ligne du haut est faite de trois morceaux. Le titre se coupe d'abord ; le nom du cercle seulement s'il ne tient pas seul ; « 1 sur 2 » jamais. « Relire » reste entier.
- La phrase de retour d'un défi arrêté s'écrit dans la ligne d'avis, au-dessus du bouton. Elle part au premier geste envoyé, ou quand le joueur quitte Deviner.

**Répondre et le défi.**
- Sur « Ton avis ? » et sur l'avis du défi, le titre en rappel tient sur deux lignes au plus, puis « … ». Un titre de 60 signes s'y lit en entier.
- Ce changement revient sur un choix de la seconde maquette qui n'était pas décidé. Aucune décision n'est modifiée (lecture de Cohérence).

**L'attente.** La phrase « déjà joué » tient sur deux lignes au plus. Au-delà, à partir de trois noms, elle nomme le premier puis « et {n} autres ». Aucun mot n'est nouveau.

**Chrome.** La phrase d'accord devient « Pas de relance. Ton téléphone va demander ton accord. ». Elle tient sur une ligne en 360 de large : 286 px sur 296.

**Sans réseau.**
- Sur les trois étapes d'Aujourd'hui, « Pas de connexion. Elenchos réessaie tout seul. » prend la rangée de l'en-tête, sur une ligne.
  - Le titre reste lu par VoiceOver, caché à l'œil.
  - « Revoir la révélation › » s'en va, puisqu'il ne s'ouvrirait pas.
- Sur les écrans de passage, le message s'écrit dans la ligne d'avis déjà réservée : la raison, le pari, la révélation du défi et la réponse reprise.
- Ailleurs, le bandeau du haut reste, comme avant.

**Clavier, VoiceOver et TalkBack.**
- La carte d'accord donne la main à son titre une fois chargée. Avant, elle tombait sur la page.
- Après un choix (une position, une raison, un visage), la main reste sur le bouton choisi, même quand on retire un visage.
- Une carte d'accord changée en plein défi prend la même garde de 0,6 s. Un second toucher ne mène plus à « Non merci ».

**La réponse montrée de Deviner.** Elle était gardée par jour de la semaine. Elle l'est maintenant par texte d'hier et par cercle, et « Valider » efface sa mémoire.

## 3. Les mesures

Tous les chiffres sont l'espace vraiment libre, au-dessus de la marge intérieure du bas, en 375 × 667 / 360 × 640. Un chiffre négatif dit de combien l'écran défile.

### Deviner, les états du tableau d'UX

Le test porte les états du tableau, sur chaque réponse, la dernière avec un visage posé :
- le pire avec « Revoir », avec un défi, avec les deux, avec « Tu as rejoint Amis. », et sans réseau ;
- une manche ordinaire avec « Revoir » et un défi ;
- neuf visages ; sept visages ; six prénoms composés ; neuf pseudos de 24 signes.

**Tous tiennent aux deux tailles**, le bouton principal en bas, à 8 px des onglets.

- Le pire : réponse 1, 3 / 0 ; réponse 3, 13 / 11.
- Le pire avec « Revoir » et un défi : réponse 1, 3 / 0 (la ligne du défi est partie).
- Une manche ordinaire, raisons de 110 signes, « Revoir » et un défi : réponse 1, 50 / 48.
- Trois pseudos de 24 signes : 37 / 34.

**L'exception, à présenter au porteur** : le pire, quand un autre cercle n'a rien à deviner (la ligne « Rien à deviner dans… »), avec deux cercles comme avec trois. L'écran défile de :

| Réponse | 375 × 667 | 360 × 640 |
|---|---|---|
| 1 | 23 px | 25 px |
| 2 | 0 | 0 |
| 3 | 12 px | 15 px |

L'estimation d'UX était de 23 px. Le bouton principal se voit toujours. Le test tombe si l'écran défile davantage.

### La phrase de retour du défi, sur Deviner, au pire

| Où | Sans la phrase | Avec la phrase |
|---|---|---|
| La manche pas encore ouverte | 426 / 424 | 426 / 424 |
| Réponse 1 | 3 / 0 | 3 / 0 |
| Réponse 3, la dernière | 63 / 61 | 63 / 61 |

La phrase tient sur une ligne partout : sa ligne était déjà réservée. Elle part au premier geste, donc elle ne côtoie jamais « Devine aussi pourquoi ».

### Sans réseau

Le message prend une place qui existait déjà. Les chiffres sont les mêmes avec et sans réseau :
- Deviner, le pire : 3 / 0 et 13 / 11 ;
- le texte de Répondre, le plus chargé : 30 / 11 ;
- la raison de Répondre : 23 / 16 ;
- la raison du défi, le pire : 7 / 0 ; le pari : 24 / 25 ; la révélation du défi : 31 / 19 ; la réponse reprise : 35 / 11 ;
- l'attente : 38 états, au pixel près.

« Ton avis ? », le texte et l'avis du défi gardent le bandeau du haut, avec de la marge. « Ton avis ? » passe de 95 à 58 px libres et de 90 à 53. Le texte du défi, au pire, passe de 159 à 122 et de 135 à 98.

**Le serveur muet**, avec ses mots actuels (70 signes), prend la même place, mais sur deux lignes. Ces mots ne changent pas dans ce lot.

| Écran, au pire | En ligne | Serveur muet |
|---|---|---|
| Deviner, réponse 1 (la rangée passe de 26 à 34 px, de 23 à 34) | 3 / 0 | **−5 / −11** |
| Deviner, réponse 3 | 13 / 11 | 5 / 0 |
| Le texte de Répondre | 30 / 11 | 22 / 0 |
| La raison de Répondre | 23 / 16 | 2 / **−5** |
| La raison du défi | 7 / 0 | **−14 / −21** |
| Le pari du défi | 24 / 25 | 3 / 4 |
| La révélation du défi | 31 / 19 | 10 / **−2** |
| La réponse reprise | 35 / 11 | 14 / **−10** |
| L'attente, le plus chargé des 38 états | 28 / 26 | 20 / 15 |

Le texte et l'avis du défi gardent le bandeau du haut, sur deux lignes : 56 px de moins, sans défiler (le texte au pire, 103 / 79).

Une phrase d'une ligne réglerait tout, comme le montrent les chiffres sans réseau. C'est une question de mots, pour UX.

### L'attente : le cas de l'intégration 1, sur le nouvel écran

Le cas est celui de la consigne : Chrome, 360 × 640, l'explication courte, puis trois et neuf pseudos de 24 signes.

| Cas | Avec la règle des deux lignes | Sans elle |
|---|---|---|
| 3 pseudos de 24 | 171 libres | 150 |
| 9 pseudos de 24 | 171 | 129 |
| 3 pseudos de 24, « Revoir », un défi, le message | 121 | 100 |
| 9 pseudos de 24, « Revoir », un défi, le message | 121 | 79 |
| Aucun cercle de trois, trois cercles d'un pseudo de 24, le vote, « Revoir », un défi, le message | 29 | 8 |

- En 375 × 667, avec la règle : 173, 173, 123, 123 et 31.
- La phrase « déjà joué » prend 42 px, sur deux lignes. Sans la règle, elle prenait 63 px avec trois pseudos et 84 px avec neuf.
- L'intégration 1 mesurait l'ancien écran : il défilait de 90 px. Le nouvel écran laisse 171 px libres.

### L'attente : le vrai contenu (constat 5)

Les tests prennent maintenant :
- la phrase du jour la plus longue, 100 signes ;
- des noms de cercle de 40 signes ;
- des pseudos de 24 signes ;
- la vraie carte d'accord.

**Un cas défile, et rien n'est coupé de mon chef** : 1.13, « Tu as rejoint Famille. », le vote, le message à demander, un défi et la phrase de 100 signes.
- Il défile de 8 px en 375 × 667 et de 11 px en 360 × 640.
- C'est pareil avec un nom de cercle de 40 signes.
- Rien ne défile en 360 × 780 ni sur l'iPhone 15.
- Aucun bouton n'est sous le pli.

Un test le mesure : il tombe si l'écran défile davantage. La revue annonçait 8 à 11 px. Avec le serveur muet, il défilerait de 8 à 11 px de plus (non mesuré).

### La vraie carte d'accord

Elle tient en 360 × 640, en clair et en sombre : rien sous le pli. Il reste 51 px libres, et 69 en 375 × 667 (avec la zone sûre du haut, 20 px).

### Le titre en rappel (constat 9)

Le pire titre essayé fait 60 signes aux lettres larges : « Rémunération et statut des accompagnants d'élèves handicapés ».

| Écran | 375 × 667 | 360 × 640 | 360 × 780 | 393 × 852 |
|---|---|---|---|---|
| « Ton avis ? » | 95 (une ligne) | 70 (deux lignes) | 200 (deux lignes) | 207 (une ligne) |
| L'avis du défi | 175 (une ligne) | 128 (deux lignes) | | |

Deux lignes coûtent 20 px, comme UX l'estimait. Le titre de 60 signes des autres tests tient sur une ligne partout.

### La ligne d'hier (constat 9)

Un nom de cercle de 40 signes, le plafond, tient avec « 1 sur 2 ».
- Il reste 32 px du titre en 375 de large et 17 en 360 : on lit « · Hier : U… » ou « · … ».
- Le nom ne se coupe qu'au-delà du plafond. Le test le vérifie avec un nom de 82 signes.

## 4. Le branchement du lot 7

J'ai choisi la garde, la solution la plus simple.
- Aujourd'hui lit `prendreAvisDuRetour` par l'espace de noms du module (`import * as ecransDuCompte from './compte.js'`).
- Sur cette branche, la fonction vaut `undefined`, et rien ne se passe. Une fois le lot 7 fusionné, elle sert sans autre retouche, et il n'y a pas de garde à retirer.

Comment ça marche :
- `ongletAujourdhui` l'appelle avant de dessiner Deviner, et seulement Deviner. Sur Répondre et l'attente, le lot 7 écrit la phrase lui-même.
- La phrase rendue passe à `annoncerSurDeviner`. Deviner la garde (`memoire.retour`) pour ses dessins suivants, même quand la fonction rend `null`.
- `envoyer` l'efface au premier geste, sauf l'ouverture automatique de la manche.

`ecranDuDefiOuvert` et `avecLaLigneDuDefi` ne changent pas ici. Leurs nouvelles signatures arrivent avec le lot 7.

Le test sert `compte.js` avec la fonction telle que le lot 7 la décrit. Les mesures demandées sont dans la partie 3.

La clé d'essai `COMPTE.essaiDefiArrete` sert aux tests seulement. Elle peut partir à l'intégration, avec les tests qui la lisent, si le lot 7 fournit sa phrase.

## 5. À signaler

**Pour le porteur, comme exceptions au « d'un bloc ».** Deviner, quand un autre cercle n'a rien à deviner : 23 / 25 px. L'attente 1.13 la plus chargée : 8 / 11 px.

**Pour UX.**
- Les mots du serveur muet font défiler six écrans (partie 3).
- La ligne d'hier, avec un nom de 40 signes et « 1 sur 2 » : il reste « · … » du titre. C'est juste, mais peu élégant. On peut soit l'accepter, soit effacer le titre quand il ne reste que « … ».

**À dire au porteur après coup.**
- La phrase courte de Chrome modifie la lettre de D-116, point 2 g.
- La phrase « sous la bascule des Réglages » de D-116 n'existe pas sur cette branche. Elle lira la même clé quand elle viendra.

**Les limites connues.**
- « Ton cercle {nom} est créé » se perd si l'application se ferme avant Répondre. C'est la limite que nommait la consigne 4 du Vérificateur.
- Les écrans de la révélation de 18h n'ont pas de ligne d'avis : ils gardent le bandeau. J'ai lu « la révélation » de la liste d'UX comme celle du défi.

**À regarder plus tard (non corrigé).** La mémoire des ouvertures de manche de Deviner (`memoire.ouvertures`, deviner.js) est gardée par jour de la semaine et par cercle, comme l'était la réponse montrée.
- Lu dans le code, non essayé : une application restée ouverte une semaine, le même jour et sur le même cercle, n'enverrait pas l'ouverture de la manche. L'écran pourrait rester sur « pas encore ouverte ».
- Je propose de la garder par le jour du serveur (`horloge.bascule`). C'est une ligne, avec son test.

**Un écart avec la revue.** La revue n'a pas retrouvé mes 14 px sur la raison du défi après un envoi coupé : elle en a mesuré 36. Je ne l'ai pas remesuré ce tour-ci.

**Le test instable du joueur inscrit (constat 11).**
- Son correctif `9a93518` est sur la branche de l'intégration 1. Il dépend de `a951261`, et il arrivera avec l'intégration.
- Je n'y ai pas touché.
- Ce tour, il a échoué une fois dans la suite du défi (40 sur 41), puis passé une fois et échoué une fois, seul.

**« Passer ».** Rien d'autre n'est changé, garde comprise, en attendant un éventuel quatrième tour.

## 6. Captures

Les captures sont dans le dossier de travail partagé, `lotA-captures-t3/` :
- Deviner, le pire, en 375 × 667 et en 360 × 640, en ligne puis sans réseau : réponses 1 et 3 (`deviner-pire-r1-en-ligne-se.png`, `deviner-pire-r1-sans-reseau-a640.png`, etc.) ;
- une carte passée, pour la direction artistique (`deviner-carte-passee-se.png`, `-a640.png`) : les visages sont à 0,6 d'opacité, et rien n'est changé ;
- le défi sans réseau, en 375 × 667 et 360 × 640, sur chaque écran du parcours (`defi/`). Le plus utile : `defi-pire-raison-se-hors_ligne.png` et `defi-pire-raison-a640-hors_ligne.png`.

## 7. Vérifications finales

- Les types : `tsc` passe sur le projet et sur l'interface.
- Le contrôle passe : `npm run -s controle`, sortie lue dans un fichier.
- Le build passe : 179 sur 179.
- La suite complète des navigateurs, avec la base inventée : 420 tests sur 421. Le seul échec est le test instable du joueur inscrit (partie 5), auquel je ne touche pas.
- Le socle n'a pas été relancé : le serveur n'est pas touché.
- La base de test inventée est arrêtée, et son dossier est effacé.

Les contre-épreuves de ce tour vont de c73 à c138. Chaque commit cite les siennes, et chacune a fait tomber au moins un test. Quatre essais n'ont rien fait tomber ; ils sont restés hors des commits :
- c80 retirait la clé de la manche de la garde. Rien ne tombe, car la garde se relance déjà quand l'écran précédent quitte la page. c85, qui retire la relance elle-même, fait tomber un test.
- c94 retirait la hauteur réservée de « Passée ». Rien ne bouge sans elle : la règle de style était inutile, et je ne l'ai pas ajoutée.
- c95 retirait la main sur « Passée ». Le test a été renforcé, puis c97 a fait tomber un test.
- c136 retirait le rappel de la main sur le chemin `accord_requis`. app.js passe déjà la main au titre : le rappel était inutile, et il a été retiré avant le commit.
