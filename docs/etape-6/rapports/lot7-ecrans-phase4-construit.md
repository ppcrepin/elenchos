# Lot 7 écrans, phase 4 : les Réglages qui tiennent

*Recopié par l'orchestrateur, d'après le rapport du lot 7 (écrans) du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- La page principale des Réglages a une seule forme, la même dans tous les états. Avec le resserrement du lot A, elle tient sans défiler sur l'iPhone SE, dans Chrome à 375 × 667, sur l'iPhone 15 et sur Android à 360 × 780, dans chaque état du tableau d'UX.
- Les trois points serrés d'UX, mesurés :
  - trois cercles de 40 signes sur l'iPhone SE : 11 px sous le budget, le chiffre d'UX ;
  - la ligne d'accord : une ligne, sans repli ;
  - « Quitter » : 15 px sous le budget dans le pire cas.
- **À 360 × 640, la page ne tient pas dans tous les cas.** Avec un contenu ordinaire (un pseudo court, deux cercles courts), elle tient dans les trois états du message de 18h du navigateur. Avec les noms les plus longs, elle dépasse de 12 px au repos et jusqu'à 76 px avec la ligne des 5 secondes. Je n'ai rien coupé : chiffres et détail en partie 3, UX tranchera.
- **Deux autres dépassements** :
  - le pire cas avec la ligne des 5 secondes dépasse aussi dans Chrome à 375 × 667, de 19 px ;
  - « Quitter », dans son pire cas, dépasse de 12 px à 360 × 640.
- **Écart avec le brief** : le garde-fou de Chrome fait deux lignes, pas une, à 375 comme à 360. UX l'avait compté ainsi. Aucun mot changé.
- La ligne de la carte refusée est construite avec la nouvelle phrase. Elle fait deux lignes partout et coûte 16 px. La page tient, avec 32 à 99 px de reste aux trois petites tailles.
- La ligne de la marque est dans « Ce qui est gardé ».
- « Ton défi s’arrête là. Il faudra une nouvelle invitation. » est construite. Le côté Deviner attend le lot A, avec une interface simple (partie 6).
- Toutes les vérifications passent. Je n'ai rien poussé ni fusionné. Le serveur est intact ; deux tests du socle changent. La base jetable est arrêtée et effacée.
- Migration : non.

Cinq commits sur `lot-7-ecrans`, à la suite de `34e705f` :

| Commit | Sujet |
|---|---|
| `07a3ba9` | « Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer. » |
| `b42fb46` | La page principale, la ligne d'accord, la trace de la date, « Quitter », la ligne de la carte refusée, et leurs garde-fous |
| `44cd8a3` | La ligne de la marque dans « Ce qui est gardé » |
| `cde4afb` | « Ton défi s’arrête là » |
| `e39241c` | Les garde-fous du navigateur : repos, refus, ligne des 5 secondes |

**Comment lire les chiffres.**
- Le budget est la hauteur visible moins 24 px, la règle de non-défilement.
- Le « reste » est le budget moins le contenu. Positif, il reste de la place. Négatif, la page dépasse.
- Tout est mesuré dans Chromium, au niveau 1 de taille du texte.
- Deux colonnes :
  - la feuille de style de la branche ;
  - la même avec le resserrement du lot A (marges de 8 px, écart de 8 px entre les blocs, 6 px sous 660 px de haut). Ses règles exactes sont posées par le test, car il n'est pas encore dans la branche.
- UX a fait ses calculs avec ce resserrement.

## 1. La page principale, une seule forme

Construit comme UX l'a dessiné :
- « Compte » et « Cercles » ne s'affichent plus. Les clés `REGLAGES.compte`, `cercles` et `connexion` sont retirées.
- La rangée « Connexion : {voie} » porte « Me déconnecter » à droite (`REGLAGES.connexionVoie`).
  - Elle est construite comme la rangée des cercles : 45 px de haut, et le lien donne les 44 px.
  - VoiceOver lit « Connexion : Apple », puis le lien.
- Le refus de l'iPhone est en petit, sans geste, en deux lignes au plus (`REGLAGES.messageRefuse`). Un test le vérifie.
- Le garde-fou de Chrome est en petit, à la place de l'interrupteur (`WEB.reglages.messageImpossible`).
  - **Il fait deux lignes (39 px), à 375 comme à 360 de large.** Le brief disait « en une » ; UX l'avait compté comme deux lignes.
  - Je n'ai changé aucun mot.
- **Le refus dans Chrome n'est pas construit**, comme demandé.
  - Il garde la phrase d'avant, en taille normale.
  - Le code porte la marque « À REVOIR ».
  - La clé `WEB.reglages.messageRefuse`, citée par UX, n'existe pas.
- La date d'arrêt est la première ligne de « Tes données ».
- **La trace de la date** (Juridique, point 1) :
  - Elle est construite : « Jusqu’au 30 septembre › », en valeur de la rangée « Tes données », jour et mois seulement (`REGLAGES.donneesJusquAu`).
  - VoiceOver lit « Tes données, jusqu’au 30 septembre ».
  - Elle tient sur une ligne partout (rangée de 44 px), y compris avec « 1er septembre » sur l'iPhone SE. Je l'ai donc gardée.

**Les états du tableau d'UX, page principale, avec le lot A** (contenu en px, puis reste)

| État | iPhone SE | Chrome 375 × 667 | Android 360 × 780 | Android 360 × 640 |
|---|---|---|---|---|
| Au repos | 496 (63) | 496 (83) | 496 (196) | 478 (74) |
| Trois cercles de 40 | 548 (**11**) | 548 (31) | 569 (123) | 551 (1) |
| Pire cas : trois cercles de 40, pseudo de 24 signes larges, « Code par e-mail » | 548 (11) | 548 (31) | 582 (110) | 564 (**−12**) |
| « Tu as quitté le cercle. », deux cercles de 40 | 528 (31) | 528 (51) | 542 (150) | 524 (28) |
| iPhone, message refusé | 544 (15) | — | — | — |
| Chrome, message refusé (la phrase d'avant) | — | 574 (5) | 631 (61) | 613 (**−61**) |
| Garde-fou de Chrome | — | 544 (35) | 578 (114) | 560 (**−8**) |
| Date d'arrêt (la trace) | 548 (11) | 548 (31) | 582 (110) | 564 (**−12**) |
| Date et iPhone refusé (le pire cas d'UX) | 544 (15) | — | — | — |
| Accord jamais demandé, sa ligne dans la rangée | 548 (11) | 548 (31) | 599 (93) | 581 (**−29**) |

- Les mêmes états avec la date d'arrêt en plus donnent les mêmes chiffres : la trace ne prend aucune hauteur.
- Sur l'iPhone 15, tous les états ont au moins 131 px de reste.
- Les chiffres de l'iPhone SE sont ceux qu'UX avait calculés, à 1 px près.
- « Tes données », avec la date en première ligne et les gestes éteints, garde au moins 159 px de reste partout.
- **Sans le lot A**, la page dépasse :
  - sur l'iPhone SE, de 11 à 15 px (trois cercles de 40, pire cas, iPhone refusé, date, accord jamais demandé) ;
  - dans Chrome à 375 × 667, de 21 px (Chrome refusé, avec la phrase d'avant).
- Le resserrement du lot A est donc nécessaire.

**La ligne d'accord** (iPhone : « Pas de relance. Ton iPhone va te demander ton accord. » ; Chrome : « … Ton téléphone … »)
- Elle est la deuxième ligne de la rangée de l'interrupteur, seulement si l'accord n'a jamais été demandé. VoiceOver la lit comme description.
- Elle fait une ligne, et la rangée garde ses 44 px, sur l'iPhone SE, dans Chrome à 375 et sur l'iPhone 15. Le repli d'UX n'a pas servi.
- À 360 de large, dans le navigateur, elle fait deux lignes (rangée de 60 px). UX l'avait admis.

## 2. La ligne de la carte refusée et la ligne de la marque

**La ligne de la carte refusée** : « Aucun message du jeu tant que tu n’as pas accepté la nouvelle carte d’accord. » (`REGLAGES.messageCarte`, dans l'application comme dans Chrome).
- Elle est la deuxième ligne de la rangée de l'interrupteur, en petit, en gris, sans « › » ni soulignement, sans geste propre.
- Elle vient si l'accord n'est pas à jour et que l'interrupteur est allumé, d'après l'état que l'écran connaît. Elle ne vient jamais avec la ligne d'accord.
- Un toucher sur la rangée bascule l'interrupteur, comme avant : la ligne part, puis revient au rallumage. Aucun appel ne parle de la carte.
- Tests : elle vient dans cet état, l'interrupteur allumé ; elle part quand on l'éteint ; elle est absente si l'accord est à jour ; elle n'est jamais avec la ligne d'accord.

**Mesure** (les Réglages ouverts depuis le refus, pire cas : trois cercles de 40, pseudo de 24 signes larges), avec la nouvelle phrase :

| Taille | Branche | Lot A |
|---|---|---|
| iPhone SE 375 × 667 | 570 pour 623 (53) | 544 (79) |
| Chrome 375 × 667 | 570 pour 643 (73) | 544 (99) |
| Chrome 360 × 640 | 584 pour 616 (32) | 540 (76) |
| Android 360 × 780 | 584 pour 756 (172) | 558 (198) |

- La ligne fait deux lignes partout et coûte 16 px. UX comptait 17 px de coût et 31 à 78 px de reste.
- Aucune page ne défile.
- Ces chiffres sont les mêmes qu'avec l'ancienne phrase : la nouvelle fait aussi deux lignes.

**La ligne de la marque**
- Elle est dans « Ce qui est gardé », juste après la ligne de l'accord, mot pour mot : « Si tu n’as pas accepté une nouvelle carte d’accord, une marque qui le dit, pour ne plus t’envoyer de message. Elle est effacée dès que tu acceptes la carte. »
- N6 passe à 70 lignes ; le test qui les compte le dit, et vérifie la place de la ligne.
- La page /confidentialite porte la ligne au même endroit. C'est son seul changement. Son empreinte est relevée de nouveau dans le test de la règle 0, avec une note.
- Les onze parties en pages passent toujours leur garde-fou avec cette ligne (suite du navigateur entière).
- Je n'ai touché ni à la ligne « L’annonce de ton arrivée… » ni à l'intitulé de l'interrupteur.

## 3. Dans le navigateur à 360 × 640 : repos, refus, ligne des 5 secondes

Réponse à la mesure de l'intégration 1.
- L'ancien écran y faisait 880 px au repos pour 576 visibles.
- La forme unique fait 523 px au repos avec un contenu ordinaire, et 479 avec le lot A.

J'ai mesuré deux variantes du refus et de la ligne des 5 secondes :
- celles de l'onglet, que ma copie porte ;
- celles de Chrome ouvert depuis l'icône (`refuseIcone`, `rienAfficheIcone`). Je les ai lues sur la branche de l'intégration et posées le temps de la mesure, puis j'ai remis le fichier. Rien n'est commité.

**Ici, le cas le plus long est le refus de l'onglet** :
- Le refus fait 4 lignes à 360 (93 px) dans l'onglet, et 3 lignes (70 px) depuis l'icône.
- La ligne des 5 secondes fait 2 lignes (42 px) dans les deux cas.
- Les chiffres ci-dessous prennent donc le refus de l'onglet.

**Budget : 552 px** (576 visibles). Contenu, puis reste :

| Contenu | État | Branche | Lot A |
|---|---|---|---|
| Ordinaire | Repos | 523 (30) | 479 (74) |
| Ordinaire | Refus | 571 (**−19**) | 527 (25) |
| Ordinaire | Ligne des 5 secondes | 591 (**−39**) | 543 (10) |
| Pire cas | Repos | 608 (**−56**) | 564 (**−12**) |
| Pire cas | Refus | 657 (**−105**) | 613 (**−61**) |
| Pire cas | Ligne des 5 secondes | 676 (**−124**) | 628 (**−76**) |

- Depuis l'icône, le refus coûte 23 px de moins :
  - ordinaire avec le lot A, 504 (48) ;
  - pire cas avec le lot A, 590 (−38).
- **Avec le lot A et un contenu ordinaire, la forme unique tient dans les trois états.**
- **Dans le pire cas, elle dépasse dans les trois états**, même au repos.
- À 375 × 667 dans Chrome, avec le lot A : le pire cas tient au repos (31) et au refus (5), mais **dépasse de 19 px avec la ligne des 5 secondes**. Sans le lot A, il dépasse de 47 px.

**Ce qui prend la place**, pire cas, lot A, ligne des 5 secondes (628 px pour 552) :

| Bloc | Hauteur |
|---|---|
| Marges du corps (8 + 8) et dix écarts de 6 px | 76 |
| « ← Moi » | 44 |
| Titre « Réglages » | 34 |
| Pseudo de 24 signes larges, sur deux lignes | 58 |
| « Connexion : Code par e-mail » et « Me déconnecter » | 45 |
| **Trois cercles de 40 signes, sur huit lignes** | **117** |
| L'interrupteur, avec la ligne d'accord sur deux lignes | 60 |
| Ligne des 5 secondes, deux lignes | 42 |
| « Tes données », « Signaler un problème », « Tout effacer » | 3 × 44 |
| La ligne d'avis du bas, vide | 21 |

Faits utiles à UX, sans proposition de ma part :
- Les trois cercles de 40 prennent 72 px de plus que deux cercles courts, le pseudo large 14 de plus. Ce sont eux qui font dépasser le pire cas.
- Pendant les 5 secondes, la ligne d'accord reste dans la rangée de l'interrupteur. Les deux lignes se suivent : « Pas de relance. Ton téléphone va te demander ton accord. », puis « Rien ne s’est affiché ? … ».
- Le refus de Chrome est encore la phrase d'avant, en taille normale (93 px). Une phrase de deux lignes en petit ferait environ 39 px, comme le garde-fou. C'est une estimation, pas une mesure.
- La ligne d'avis du bas est réservée même vide (21 px, plus un écart), pour que VoiceOver annonce ce qui s'y écrit. Elle existait avant cette phase.

**Garde-fous ajoutés** (avec le lot A) :
- à 360 × 640, les trois états du contenu ordinaire ;
- la ligne des 5 secondes du contenu ordinaire à 375 × 667 et à 360 × 780 ;
- le pire cas avec la ligne des 5 secondes à 360 × 780.

Contre-épreuve : sans le lot A, les deux cas de 360 × 640 qui doivent échouer (refus, ligne des 5 secondes) échouent. Les cas qui dépassent n'ont pas de garde-fou ; ils sont dans le tableau.

## 4. « Quitter », derrière les points A et C

Les deux points restent éteints. Ce qui est construit :
- **Point A, seul dans le cercle** :
  - le joueur est « seul » si `POST /api/cercle/voir` ne liste que lui ;
  - le texte devient `texteVide`, mot pour mot celui de Juridique : « Personne d’autre n’est dans ce cercle : il est effacé, avec ses titres. Tes réponses restent dans ton compte. » ;
  - la dernière ligne devient `gardeVide` (« Ton compte, ton portrait et tes autres cercles restent. ») ou, pour le dernier cercle, `gardeSeulVide` (« Ton compte et ton portrait restent. »).
- **Point C, le dernier cercle** : `dernierTemperament` ou `dernierTemperaments` remplace la ligne du cercle, avec tous les tempéraments qui partent. Exemple : « Le Mesuré et Le Tranché partent avec ton dernier cercle. »
- `invitations` est raccourcie : « Tes invitations pour ce cercle ne marchent plus. »
- `dernier` est retiré.
- **Les membres en pause comptent.** Un test du socle vérifie que `cercle/voir` les liste, vu par un autre membre et par le membre en pause lui-même. Le joueur n'est donc pas « seul » si un membre en pause reste.

**Mesure**, nom de cercle de 42 signes larges (contenu, puis reste ; budget de 507 sur l'iPhone SE) :

| Cas | iPhone SE, branche | iPhone SE, lot A | 360 × 640, branche | 360 × 640, lot A |
|---|---|---|---|---|
| D'autres restent, dernier cercle, quatre tempéraments, A et C allumés (le pire) | 506 (**1**) | 492 (15) | 536 (**−36**) | 512 (**−12**) |
| Seul, dernier cercle, quatre tempéraments | 436 (71) | 422 (85) | 467 (33) | 443 (57) |
| Seul, un autre cercle reste | 413 (94) | 399 (108) | 444 (56) | 420 (80) |
| Tel qu'il part (A et C éteints) | 483 (24) | 469 (38) | 513 (**−13**) | 489 (11) |

- Dans Chrome à 375 × 667, sur l'iPhone 15 et sur Android à 360 × 780, tout tient, avec au moins 21 px de reste.
- UX comptait 11 px de reste ; j'en mesure 15 avec le lot A.
- **Sans le lot A, le pire cas n'a qu'1 px de reste sur l'iPhone SE.** Il passe le garde-fou, qui tolère 1 px.
- Un garde-fou couvre le pire cas, ses trois formes, en clair et en sombre, sur l'iPhone SE.
- **Non construit (Juridique, point 4, la course)** : la demande ne dit pas encore au serveur que l'écran montrait le joueur seul. Si quelqu'un part entre la lecture et « Quitter », le texte peut être faux. Je le laisse à l'intégration avec le serveur.

## 5. L'entrée qui s'arrête

`ENTREE.defiArrete.texte` : « Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer. » La reprise ne change pas.

## 6. « Ton défi s’arrête là »

`COMPTE.ligneDefi.arrete` : « Ton défi s’arrête là. Il faudra une nouvelle invitation. »

**Quand elle vient**
- Le défi disparaît de l'état sans que ce téléphone en connaisse la fin.
- Elle se montre une fois, à la place de la ligne du défi, sur Répondre ou sur l'attente, puis part au premier geste du joueur.
- La ligne du défi ne va plus sur Deviner.

**Quand elle ne vient pas** : quand ce téléphone connaît la fin, c'est-à-dire si le joueur a rejoint, ou si Rejoindre a déjà dit « Ce lien ne marche plus ». Ce second cas est un choix de ma part : la fin a été dite une fois, la phrase ne la redit pas. À confirmer par UX.

**Le cas où le défi s'arrête pendant qu'il est ouvert, et Aujourd'hui revient sur Deviner**
- La phrase est passée à Deviner par `prendreAvisDuRetour()`, exportée par `ecrans/compte.js`.
- Elle rend la phrase une seule fois, puis `null`. Prise, la phrase est marquée vue : elle ne revient ni sur Répondre ni sur l'attente.
- Si Deviner ne la prend pas (cette branche, sans le lot A), Répondre ou l'attente la montrent ensuite.
- **Ce que le lot A doit faire** :
  - appeler `prendreAvisDuRetour()` avant de dessiner Deviner ;
  - garder lui-même la phrase pour ses dessins suivants, car elle n'est rendue qu'une fois ;
  - la montrer en ligne d'avis au-dessus du bouton.
- **Deux signatures changent dans `aujourdhui.js`**, à reporter à la fusion :
  - `ecranDuDefiOuvert(vue, g, etape)` reçoit l'étape d'Aujourd'hui et si elle est à jour ;
  - `avecLaLigneDuDefi(vue, g, e, aJour)` reçoit le même « à jour ».
- **Pourquoi « à jour »** : le temps de relire l'état, Aujourd'hui montre l'étape d'avant, presque toujours Répondre. Sans cette condition, la phrase était vue un instant sur l'ancien Répondre, puis perdue pour Deviner. La contre-épreuve le montre : sans elle, le test de Deviner échoue.
- À tester par le lot A, côté Deviner, avec la phrase : le pire cas à 375 × 667 et à 360 × 640, à la première et à la dernière réponse, et quand la manche n'est pas encore ouverte.

**Limites**
- Le suivi vit dans la mémoire du script : rien n'est gardé sur le téléphone. Il est perdu si l'application est relancée, sur un autre appareil ou après une réinstallation. La phrase ne vient alors pas. Il est aussi oublié à la fin de la session.
- **Un défi rejoint depuis un autre appareil ferait venir la phrase à tort.** Ce téléphone voit le défi disparaître sans connaître la fin. Seul l'état du serveur pourrait dire pourquoi le défi part.

## Pour l'intégration

1. Le resserrement du lot A : quand il sera dans la feuille de style, retirer `LOT_A` de `reglages-tiennent.test.ts`. Le test vérifiera alors la feuille elle-même.
2. `prendreAvisDuRetour()` et les deux signatures d'Aujourd'hui (partie 6).
3. Le refus dans Chrome, la forme courte et la variante de l'icône : à construire quand UX aura tranché. Le code porte la marque « À REVOIR ».
4. « Quitter » : la course (Juridique, point 4) ; puis allumer A et C quand le porteur l'aura décidé.
5. Les clés retirées : `REGLAGES.compte`, `cercles`, `connexion`, `quitter.dernier`.
6. **À aligner, sans blocage** : `docs/etape-6/sortie/juridique.md` compte toujours 69 lignes à N6, sans la ligne de la marque. Je n'y ai pas touché.
7. L'empreinte de /confidentialite changera encore avec le texte de la partie 10.1.

## Notes visuelles

- La rangée de l'interrupteur n'a pas de filet en bas. C'était déjà le cas avant ce changement.
- Avec deux lignes, l'interrupteur est centré en hauteur sur le bloc, comme dans iOS.
- Les noms de cercles de 40 signes se coupent dans la rangée existante, par exemple au milieu de « Lyon-Est ».
- Le vérificateur d'écran ne relève aucun défaut.

## Les vérifications, toutes lancées à la fin

| Vérification | Résultat |
|---|---|
| Vérification des types, deux configurations | OK |
| `controle`, lu en entier | OK (lancé deux fois, la seconde après le dernier commit) |
| `build` | 179 sur 179 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur entière, les 27 fichiers, en deux moitiés | 437 sur 437 |
| Les six garde-fous du navigateur ajoutés ensuite, avec leur fichier | 43 sur 43 |
| Socle, avec une base jetable | 792 sur 792 |

- Côté serveur, deux tests du socle changent :
  - un test ajouté, les membres en pause listés par `cercle/voir` ;
  - l'empreinte de /confidentialite.
- La base jetable est arrêtée et son dossier effacé.

## Limites

- Tout est mesuré dans Chromium. Rien n'a été vu sur un vrai iPhone ni sur un vrai Android.
- Le resserrement du lot A est posé par les tests, pas par la feuille de la branche.
- Les variantes de Chrome depuis l'icône ne sont mesurées que dans les Réglages, et seulement le temps de la mesure.
