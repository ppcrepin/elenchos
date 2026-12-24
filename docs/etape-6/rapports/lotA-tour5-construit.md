# Lot A, cinquième tour : la bande à ses places, les feuilles modales, la garde de 0,3 s, la carte du soir, la phrase d'arrivée

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Parti de `3e43aef`, onze commits, un par sujet. Rien n'est poussé. Aucun fichier partagé n'est touché (ni les deux fichiers de routes, ni le contrat, ni les décisions techniques, ni le harnais).

**Migration : non.**

## 1. Les commits

| Sujet | Commit | Ce qui change | Contre-épreuves |
|---|---|---|---|
| Constat 1, la bande | `7c545fc` | La bande n'est plus qu'un réglage de la ligne d'avis. Elle est demandée aux seules places dessinées : Aujourd'hui, le défi, les lignes des écrans de passage. Elle n'apparaît ni dans la carte du soir ni dans les feuilles. | c183 à c188 |
| Constat 2, « Tes cercles » | `cbb998a` | Le bouton « {cercle} ▾ » porte sa marque : la main y revient après le choix, même quand son nom change. Une phrase du rapport du quatrième tour est corrigée (partie 5). | c189 |
| Constat 3, les feuilles modales | `c7a9b78` | La marque de fenêtre modale et le nom passent sur le fond qui porte le voile et la feuille. Le reste de l'écran est rendu inerte tant qu'une feuille est ouverte. Les six feuilles du composant commun sont testées dans l'arbre d'accessibilité de Chromium. | c190 à c192 |
| Remarque 8 | `659f575` | L'annotation de type égarée est retirée. La frise est appelée par son nom, partout. | aucune : renommage seul |
| Remarque 7 (annulée par l'additif) | `de1ed6f` | Rien n'est serré. La règle est écrite en commentaire : « 8 px dessinés, 7,5 px mesurés au moins ». | aucune : commentaire seul |
| A, la garde après une feuille | `35e2c51` | La garde passe à 0,3 s, sur tout l'écran, sans signe. Elle part du toucher qui ferme la feuille, ou du début d'une fermeture seule. « Valider » reprend sa garde grisée de 0,6 s ; la carte d'accord reprend la sienne quand « Qui, durée, droits » se ferme. | c193 à c197 |
| A, la suite | `598d5bc` | Après « + Créer un cercle », la main va au titre « Nomme ton cercle ». Avant, elle restait sur la page. | c198 |
| D, la bande | `901765e` | « Ça n'a pas marché » prend la bande, aux places de bande seules. Le critère est écrit en commentaire. La bande est redessinée comme la Direction artistique le demande : deux ombres, plus de côtés, le filet du bas collé à la ligne. | c199, c200 |
| E, la carte du soir | `052383e` | La règle de l'additif sur la carte du soir (partie 4). Un abonnement réussi efface désormais la panne. | c201 à c208, c211 |
| B, la phrase d'arrivée | `8fc1871` | Le test, contre le vrai serveur (partie 5). | c209, c210 |
| B, la suite | `ada2061` | Le commentaire de la phrase d'arrivée dit la limite telle que le test l'a trouvée. Le code ne change pas. | aucune : commentaire seul |

## 2. Les vérifications

- **Les types** : les deux vérifications passent.
- **L'outil de contrôle** : « Contrôle : OK ».
- **La construction** : elle passe.
- **La suite entière**, base d'essai comprise : 1 257 tests sur 1 257, aucun sauté. Le test instable de l'entrée (« le joueur inscrit : ni carte, sa réponse reprise… ») a passé cette fois. Plus tôt dans le tour, il avait échoué une fois sur trois, comme avant.
- **Les passes partielles** de ce tour :
  - Deviner, Le Cercle, l'entrée, Ta journée, les Réglages : 163 sur 163, deux fois ;
  - l'attente, Répondre, la porte web, les Réglages, les pages, la place du réseau : 181 sur 181 ;
  - Deviner seul : 59 sur 59 ;
  - la place du réseau seule : 9 sur 9.

## 3. Les contre-épreuves

Chacune casse le code exprès et vérifie qu'un test échoue. Elles sont toutes prises.

| | Le code cassé | Tests en échec |
|---|---|---|
| c183 | la bande partout | 3/3 |
| c184 | la bande dans la carte du soir (test du premier commit) | 2/2 |
| c185 | la bande dans une feuille | 1/1 |
| c186 | Deviner sans bande | 1/1 |
| c187 | la raison sans bande | 1/1 |
| c188 | le pari du défi sans bande | 1/1 |
| c189 | « Tes cercles » sans sa marque | 1/1 |
| c190 | pas d'inerte | 6/7 |
| c191 | la marque modale sur la feuille, pas sur le fond | 6/7 |
| c192 | l'inerte qui reste après la fermeture | 7/7 |
| c193 | la garde à 0,6 s | 2/2 |
| c194 | « Valider » sans sa garde reprise | 1/1 |
| c195 | la carte d'accord sans sa garde reprise | 1/1 |
| c196 | un toucher commencé pendant la garde, non arrêté | 1/1 |
| c197 | sans garde | 4/6 |
| c198 | sans le titre après la feuille | 1/1 |
| c199 | « Ça n'a pas marché » sans bande | 1/1 |
| c200 | la bande en boîte | 6/9 |
| c201 | la panne chassée par un renvoi sans bruit | 4/4 |
| c202 | la phrase de l'iPhone après son oui | 4/4 |
| c203 | plus de bouton après la panne | 4/4 |
| c204 | la ligne pas vidée au toucher | 2/2 |
| c205 | la main perdue | 4/4 |
| c206 | la panne qui ne décrit pas le bouton | 4/4 |
| c207 | la panne qui reste quand on quitte l'attente | 2/2 |
| c208 | la carte sans le dessin de la phrase | 4/4 |
| c209 | la phrase d'arrivée notée vue pendant qu'elle attend | 1/1 |
| c210 | le serveur qui oublie ce qui a été vu | 1/1 |
| c211 | la bande remise dans la carte du soir (nouveaux tests) | 4/4 |

## 4. La carte du soir (point E)

**La règle construite.**
- Une panne prend la ligne de « Pas de relance… ». Une panne, c'est « Elenchos ne répond pas. Réessaie dans un moment. », « Pas de connexion… » ou « Ça n'a pas marché ».
- Le bouton reste au-dessus de la ligne, pour réessayer.
- La ligne n'a pas de bande. Elle est à l'encre de la carte, en romain 400, 0,85 rem, centrée.
- La phrase reste jusqu'au toucher suivant, ou jusqu'à ce que le joueur quitte l'attente. Il n'y a pas de minuterie. Ni le compte à rebours ni un renvoi sans bruit ne la chassent.
- Au toucher suivant, la ligne se vide. Puis elle dit ce qui est vrai :
  - la phrase de l'iPhone, si son accord reste à demander ;
  - rien, si l'iPhone a déjà dit oui. La ligne vide garde sa hauteur.
- Ensuite vient « C'est fait. À 18h. », ou de nouveau la panne.
- La même règle vaut dans Chrome, avec « Ton téléphone ».
- La panne devient la description du bouton, et la main reste sur lui.

**Les tests**, aux formats iPhone SE et Android 360 × 640, en clair et en sombre :
- la panne : une ligne, rien ne défile, la carte ne grandit pas ;
- la description du bouton, lue dans l'arbre d'accessibilité ;
- la phrase qui reste au compte à rebours et au redessin ;
- la ligne vide quand l'iPhone a déjà dit oui ;
- le succès après l'échec ;
- le second échec, relu ;
- l'attente quittée.

**Les mesures.**
- La panne tient sur une ligne. Elle fait 268,6 px :
  - à 360 de large, la place est de 296 px ; il reste 27 px ;
  - à 375, la place est de 311 px.
- La ligne fait 19,7 px de haut.
- La carte ne grandit pas, elle raccourcit :
  - iPhone SE : de 161,9 à 157,9 px ;
  - Android 360 × 640 : de 181,6 à 157,9 px, car la phrase de Chrome tenait sur deux lignes.

**Une conséquence à signaler.** Le bouton reste maintenant visible pendant l'essai, grisé sur iPhone. Avant, il disparaissait au toucher. Sans cela, la main ne pourrait pas rester sur lui après une panne : il disparaîtrait sous la sélection de VoiceOver.

**À vérifier et dire : l'iPhone a dit oui, mais le serveur n'a rien enregistré.**
- La phrase de l'iPhone n'est pas fausse : elle n'est pas montrée. Avant tout toucher, la carte n'a ni bouton ni phrase (test « l'iPhone a dit oui, mais le serveur n'a rien enregistré »).
- Le renvoi sans bruit part à chaque ouverture.
- La limite : le joueur ne voit rien qui lui dise que le message n'est pas réglé. Il n'a aucun moyen de réessayer lui-même, en dehors de rouvrir l'application. Je n'ai rien construit là-dessus.

## 5. La phrase d'arrivée qui attend (point B)

**La question.** Une phrase « Tu as rejoint {nom}. » jamais montrée revient-elle au chargement suivant, après une fermeture de l'application ?

**La réponse : oui.** Le serveur la renvoie tant que l'écran ne l'a pas notée vue. Rien n'est gardé dans le téléphone. La perte ne vaut que pour « Ton cercle {nom} est créé. ».

**Le test**, contre le vrai serveur, sur une base inventée :
1. Un invité est entré aujourd'hui et a répondu au texte du jour : il est sur l'attente.
2. Le réseau tombe pendant que le jour arrive. Le message du réseau tient la ligne de l'en-tête. La phrase attend, ni montrée ni notée vue. L'application se ferme.
3. Rouverte, le réseau revenu : la phrase revient, et elle est notée vue une fois.
4. Rouverte encore : elle ne revient plus.

**Ce que j'ai trouvé au passage.**
- **La phrase n'attend que sur l'attente** (et sur Deviner, où elle ne s'affiche jamais). Sur Répondre, elle s'affiche dans le corps de l'écran, même sous le message du réseau, et elle est notée vue.
- **Une erreur du test de bout en bout existant, corrigée dans ce fichier.**
  - Le serveur de ce test n'avait pas la clé avec laquelle l'outil chiffre les réponses des joueurs inventés.
  - Le jour échouait donc (erreur 500), et l'onglet restait sur « Bientôt ici ».
  - Le test existant « le jeu et ses onglets » passait quand même : il n'attend que l'écran provisoire. Il ne vérifie toujours pas l'écran du jour ; je ne l'ai pas changé.
- **Pour l'équipe** : la limite écrite au journal (une phrase « qui se perd si l'application se ferme avant ») est à préciser. Elle vaut pour « Ton cercle {nom} est créé. », pas pour « Tu as rejoint {nom}. ».

## 6. Le serveur muet : peut-on réessayer ? (point C)

La phrase reste la nouvelle phrase partout. Je n'ai rien construit.

- **L'écran de la révélation injoignable** : il a « Réessayer ».
  - Essayé : le serveur se tait une fois, puis « Réessayer » ouvre la révélation.
  - Aucun test du dépôt ne le couvrait. L'essai a été fait par un test provisoire, retiré ensuite.
- **L'écran du lien** : il a « Réessayer ».
  - Essayé de la même façon : le premier texte du défi s'ouvre ensuite.
- **L'écran injoignable général** : il a « Réessayer ». Un test existe déjà.
- **Ce qui manque : la fiche d'un texte.** Quand le serveur se tait, elle n'a que « Retour ». D'après le code, la rouvrir la recharge, mais rien ne le dit au joueur. Je ne l'ai pas fait tourner.

## 7. La bande (point D) : les mesures

- **L'air entre le filet et le halo du rond 1** :
  - Deviner : 2 / 2 / 4 px aux trois formats (375 × 667, 360 × 640, 360 × 780) ;
  - Répondre et l'attente : 52 / 52 / 56 px, dans un état qui a une ligne de défi.
  - Le seuil de 2 px est tenu partout.
- **L'air sous les jambages** :
  - ligne de l'en-tête : 6,5 / 5,33 / 6,33 px ;
  - ligne d'avis : 4,0 / 4,33 / 4,33 px.
  - C'est toujours 3 px ou plus : la bande ne garde pas de fond en plus sous la ligne.
- **Entre la bande et le bouton** : 7 px de fond.

## 8. La planche du porteur, refaite

Cinq écrans en 375 × 667, échelle 2, une légende sous chacun. Aucun ne défile, et chacun passe les vérifications d'écran. Les écrans 1 à 3 et 5 passent au mercredi, comme l'écran 4.

**L'écran 3 suit l'écran 2.**
- Hugo, posé à la première réponse, apparaît pâli à la réponse suivante, qui est passée.
- Opacités mesurées sur cette réponse : Thomas 1, Hugo 0,35, Inès 1.

**L'écran 4 vient du vrai parcours, et non d'un état composé à la main.**
- Le décor : un vrai serveur, sur une base inventée. Les textes d'hier et d'aujourd'hui y prennent ceux de la planche, les bancs et la fontaine.
- Le parcours :
  1. Thomas invite Léa.
  2. Léa ouvre le lien dans l'application, accepte la carte, fait les trois textes du défi.
  3. Elle crée son compte avec Apple.
  4. Le serveur la mène d'abord à Deviner, car son cercle a joué hier. Elle devine, elle valide.
  5. Puis vient Répondre, qui lui dit « Tu as rejoint Famille. ». C'est l'écran 4.
- Sa légende : « Léa, entrée aujourd'hui par le défi de Thomas, sur le vrai parcours : Deviner fait, Répondre lui dit « Tu as rejoint Famille. » ».

**Pourquoi Répondre, et non plus l'attente.**
- La revue jugeait peu vraisemblable un nouveau venu dont l'attente montre Deviner fait et « Qui avait dit quoi ? ».
- C'est pourtant exactement l'attente que le vrai parcours donne à Léa.
- Ce qui était faux, c'est la phrase d'arrivée sur cette attente. La phrase s'est déjà montrée sur Répondre et y a été notée vue. L'attente de Léa ne l'a donc pas.
- À la lecture du code, sans l'avoir fait tourner : la phrase prend la ligne de l'en-tête de l'attente pour un joueur qui a déjà joué ce jour-là et qui rejoint un autre cercle. Même chose pour « Ton cercle {nom} est créé. » chez un créateur qui a déjà joué.
- L'attente réelle de Léa est gardée à part, pour qui voudrait la voir.

**Vu en passant, non étudié.** Sur ce parcours, après la création du compte avec Apple, l'application demande « Rejoindre ». Le serveur répond que l'étape n'est pas la bonne, puis l'application relit l'état. Rien ne se voit à l'écran.

## 9. Ce qui n'a pas été vérifié

- **À essayer sur un vrai iPhone avec VoiceOver avant la sortie** :
  - les feuilles modales : la marque sur le fond et le reste de l'écran inerte ;
  - l'annonce de la panne dans la carte du soir, et la main qui reste sur le bouton.
  - L'UX le note : l'annonce peut se perdre si elle part pendant que la fenêtre d'iOS se ferme, ou être lue deux fois.
- **WebKit n'a pas tourné** ici ; tout est mesuré dans Chromium. TalkBack n'a pas été essayé sur un vrai téléphone.
- **À l'ouverture d'une feuille**, la main est sur la page, pas dans la feuille. Je ne l'ai pas changé : ce n'était pas demandé.
- **Aucune touche Échap** ne ferme une feuille. Ce n'était pas demandé.
- **Une feuille qui se ferme après une attente** (« Emporter », après la feuille de partage) est traitée comme une fermeture seule : la garde part de sa disparition. C'est plus strict que la lettre de la règle.
- **Le test instable de l'entrée** n'est pas touché, comme demandé.
- **La planche** n'a pas été relue par la Direction artistique.
