# Lot A, quatrième tour : les corrections, le dessin et les trois coupes

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

**En bref.**
- Tout ce que demandait le brief est construit, en quinze commits, un par sujet, à la suite de `485aa61`.
- Chaque changement de comportement a son test et sa contre-épreuve : 44 contre-épreuves (c139 à c182), toutes attrapées.
- Plus aucun écran mesuré ne défile, aux trois formats. Les deux plafonds de défilement des tests sont retirés.
- Trois points sont à porter plus loin : VoiceOver n'a pas de sortie sur quatre feuilles ; la phrase d'arrivée peut se perdre si l'application se ferme ; le filet de la bande touche le halo du rond 1 sans le chevaucher.
- Aucun fichier partagé n'est touché.

## 1. Les constats de la revue de code

| Sujet | Ce qui change | Commit | Contre-épreuves |
|---|---|---|---|
| Constat 1, l'ouverture d'une manche | Une ouverture qui a échoué pour de bon sort de la mémoire. Elle repart au premier dessin qui suit un nouveau chargement d'Aujourd'hui, jamais au redessin qui montre l'échec : pas de boucle. La clé est le jour de jeu du serveur : le jeudi suivant, l'application jamais fermée, la manche neuve s'ouvre. | `fd6875e` | c139 à c141 |
| Constat 2, trois noms qui se lisent pareil | « Marie-Christine », « Marie-Christelle » et « Marie-Christiane Durand » montraient trois fois « Marie-Chris… ». En dernier recours, la fenêtre autour de la lettre qui diffère se montre : « …Christine… », « …Christel… », « …Christian… ». | `5bf524e` | c142, c143 |
| Constat 3, « déjà joué » à deux noms | Deux pseudos de 24 capitales sans coupure : trois lignes aux trois formats, les deux noms restent. Le commentaire faux est corrigé. | `03ba6d2` | c144 |
| Remarque 5, la phrase de retour du défi | Elle n'est prise que quand Deviner dessine une manche, plus pendant le refus après 18h. | `1b68031` | c145 |
| Remarque 6 | Le commentaire de la garde de 0,6 s ne cite plus « Passer ». | `914c34f` | (commentaire) |
| Remarque 7, deux touchers rapides | Voir ci-dessous. | `b426b8a` | c147 à c152 |
| Remarque 8, « Passer » qui échoue | La carte n'est plus notée pour recevoir la main après un échec. | `2dce729` | c146 |

**Remarque 7 : deux touchers rapides sur une feuille.**
- Pendant 0,6 s après la fermeture d'une feuille qui monte du bas, l'écran entier ignore les touchers. Cela vaut quelle que soit la cause de la fermeture : « Choisir », le voile, un redessin.
- Rien ne se voit, rien n'est annoncé, le défilement reste libre. Le toucher arrêté ne prend pas non plus la main.
- La main revient sur le bouton qui a ouvert la feuille, jamais sur la barre des onglets. Après « Choisir », c'est « Devine aussi pourquoi », ou « Changer » quand la devinette s'écrit.
- Trois tests :
  - deux touchers sur « Choisir » en 375 × 667 : l'onglet ne change pas ;
  - deux touchers sur le voile en 393 × 852, sur « Passer » puis sur un visage : rien ne part ;
  - un toucher 0,6 s après marche.
- Onze tests existants touchaient juste après une feuille. Ils attendent maintenant la fin de la garde.

**Le voile « Fermer » et VoiceOver : ce que j'ai trouvé.**
- Le voile est un frère de la feuille, hors de la zone marquée « modale ».
- **Sur iPhone**, WebKit respecte cette marque : VoiceOver n'atteint pas le voile. Je le déduis de la règle de WebKit. Je n'ai pas pu le mesurer, faute de WebKit ici.
- **Dans Chrome** (mesuré dans l'arbre d'accessibilité), la marque n'est pas appliquée : le voile et tout l'écran sous la feuille restent atteignables.
- Conséquence sur iPhone : quatre feuilles n'ont aucune sortie pour qui utilise VoiceOver.
  - Relire : aucun bouton dedans.
  - Pourquoi : seulement « Choisir », inactif tant qu'on n'a rien choisi.
  - Emporter mes données et Signaler, dans les Réglages : leur seule sortie est « Retour », sur le voile.
- Deux feuilles ne sont pas concernées. Tes cercles se ferme en choisissant un cercle. La feuille de la notification a son propre « Fermer ».
- Proposition, non construite : poser la marque « modale » et le nom de la feuille sur le fond qui contient le voile et la feuille. Le voile serait alors dans la zone modale, pour 0 px.

## 2. Le dessin, d'après la Direction artistique

- **La carte passée** (`8cb753d`) :
  - les visages gardent l'aspect d'une carte vide, et un visage posé ailleurs reste à 0,35 ;
  - seule la raison passe en gris, par sa couleur et non par l'opacité ;
  - 0 px ; testé en clair et en sombre ; contre-épreuves c153 et c154.
- **8 px entre deux noms voisins, le nom collé à son rond** (`d92d550`) :
  - chaque nom prend 4 px de marge de chaque côté, et les 2 px entre le rond et le nom passent entre les rangées ;
  - la grille rend 2 px ;
  - des noms se coupent un peu plus tôt, comme la Direction artistique l'avait prévu : « Jean-Bapt… », « Anne-Sop… » ;
  - mesuré au moins 7,5 px entre voisins, et au plus 0,5 px entre le nom et son rond ; contre-épreuves c155 à c157.
- **La bande des états du système** (`450e534`) :
  - la ligne qui porte un état du système prend le dessin du bandeau : fond de carte et filet fin, d'un bord de l'écran à l'autre, peint hors du flux (0 px) ;
  - elle sert au réseau, à « Pas encore envoyé… », au serveur muet et à « Trop de demandes » ;
  - jamais à une ligne vide, jamais à une phrase du jeu ;
  - contre-épreuves c159 à c163.
- **Le filet et le halo du rond 1** (mesuré sur captures) :
  - à 3 px d'écart, le filet du bas chevauchait d'1 px l'anneau du rond 1 en tête de Deviner, en 375 × 667 et 360 × 640 ;
  - à 2 px, comme la Direction artistique le prévoyait dans ce cas, il ne chevauche plus ;
  - mais les deux se touchent bord à bord dans ces deux formats (0 px d'air). Il reste 2 px en 360 × 780 ;
  - la lueur douce du rond passe sous la bande partout. **À montrer à la Direction artistique.**

## 3. Les trois coupes d'UX

**Le serveur muet** (`fbf1c63`).
- Nouvelle phrase : « Elenchos ne répond pas. Réessaie dans un moment. »
- Elle tient sur une ligne aux deux largeurs. Testé en 375 × 667 et 360 × 640 : une ligne, ligne de l'en-tête à sa hauteur. Contre-épreuve c158.
- **Pour Cohérence :** la même clé est aussi le titre de l'écran entier de l'ouverture, celui qui a « Réessayer ». Cet écran change donc aussi.

**« Rien à deviner dans {nom} aujourd'hui. » dans la ligne d'avis** (`2c1ff0c`).
- La phrase prend la ligne d'avis réservée au-dessus du bouton, en gris et en italique.
- Elle paraît à chaque arrivée sur Deviner et reste d'une réponse à l'autre.
- Elle part au premier geste envoyé. L'ouverture de la manche n'en est pas un.
- Elle revient à l'arrivée suivante.
- Deux cercles vides donnent une seule phrase : « Rien à deviner dans Voisins et Club aujourd'hui. »
- Toujours sur une ligne. Un nom trop long se coupe seul avec « … », et VoiceOver lit le nom entier.
- Mesuré avec un nom de 40 signes, puis deux, aux deux largeurs : une ligne, et rien ne défile. La capture à deux noms de 40 signes montre « Les cousins de l… et Amis du club d… ».
- Contre-épreuves c164 à c170.

**« Tu as rejoint {nom}. » et « Ton cercle {nom} est créé. » dans la ligne de l'en-tête de l'attente** (`abe8b38`).
- Les deux phrases remplacent « Aujourd'hui · {jour} », à sa hauteur. Le titre reste pour VoiceOver, caché à l'œil.
- Le dessin est la voix du jeu : caramel, gras, sans bande ni filet.
- **Le gras tient :** un nom de 40 signes fait 293 px sur 328 sans « Revoir ». Le retour au poids 400 n'est pas nécessaire.
- « Revoir / Finir la révélation › » reste à droite, sur la même ligne de base (mesuré à l'égalité près). Le nom se coupe alors avec « … ».
  - Avec les marges du titre, la ligne grandissait d'1 px sous 660 px de haut.
  - La cible du lien déborde maintenant de 11,5 px de chaque côté, et la ligne garde 26 et 23 px aux quatre formats.
- Sur Répondre, le bandeau ne change pas : la coupe ne vise que l'attente.
- **Une correction au gabarit de la Direction artistique :** il écrivait `font: 700 0.85rem/inherit`, que les navigateurs refusent en entier. La règle pose donc la police, le poids, la taille et la hauteur de ligne une à une.
- **Ce qui se passe quand le message du réseau tient la ligne :**
  - la phrase n'est ni montrée ni notée vue ;
  - elle attend dans la mémoire de l'écran, et se montre au dessin suivant ;
  - elle se perd si l'application se ferme avant : c'est la limite connue (R4).
- Contre-épreuves c171 à c179.

## 4. L'ordre des lignes partagées, en une règle

La règle est écrite une seule fois dans le code (`0856acb`), et les deux lignes l'appliquent.
- **Ligne d'avis de Deviner** : le message d'un geste, puis la phrase de retour du défi, puis « Rien à deviner… ».
- **Ligne d'avis des écrans de passage** : le message d'un geste, puis le message du réseau.
- **Ligne de l'en-tête** : le message du réseau ou du serveur muet, puis la phrase d'arrivée ou de création, puis « Aujourd'hui · {jour} ».

Un test par conflit :

| Conflit | Test |
|---|---|
| geste avant retour | existant (deviner) |
| retour avant « Rien… » | nouveau |
| geste avant « Rien… » | nouveau |
| geste avant réseau, écran de passage | existant (la raison de Répondre) |
| réseau avant arrivée | nouveau |
| serveur muet avant arrivée, la phrase en attente non notée vue | nouveau |
| arrivée avant titre | nouveau |
| Deviner sans réseau : pas de conflit (réseau dans l'en-tête, « Rien… » dans la ligne d'avis) | nouveau |

- Contre-épreuves c180 et c181.
- Le mot est désormais « ligne de l'en-tête », celui de D-116 point 2 g, dans les commentaires et les noms de test.

## 5. La phrase d'accord de Chrome

- Le repli du commit `26d79e9` est défait (`3e43aef`). La phrase redevient celle de D-116 point 2 g : « Pas de relance. Ton téléphone va te demander ton accord. »
- En 360 × 640, elle prend deux lignes, et l'attente ne défile pas.
- Les tests suivent : le test 360 × 640, la partie complète dans Chrome, et la porte web contre le vrai serveur. Contre-épreuve c182.

## 6. Les mesures

Le chiffre est la place qui reste sous le contenu, en px. Un nombre négatif voudrait dire que l'écran défile.

| Écran | 375 × 667 | 360 × 640 | 360 × 780 |
|---|---|---|---|
| Deviner, pire cas, réponses 1 / 2 / 3, seul ou avec un, deux ou trois cercles vides, noms de 40 signes compris | 5 / 50 / 15 | 2 / 48 / 13 | 126 / 173 / 138 |
| Attente la plus chargée (1.13, « Revoir », un défi, le message), avec « Tu as rejoint Famille. » ou un nom de 40 signes et « Finir » | 28 | 6 | 123 |
| Attente, deux cercles aux noms de 40 signes, pseudos de 24 | 55 | 33 | 148 |

**Sous le serveur muet**, 500 mesures sur tous les écrans d'Aujourd'hui et du défi, à quatre formats :

| Écran | 375 × 667 | 360 × 640 | 360 × 780 |
|---|---|---|---|
| Deviner, réponse 1 | 5 | 2 | 126 |
| La raison de Répondre | 23 | 16 | 128 |
| La raison du défi | 7 | 0 | 106 |
| La révélation du défi | 31 | 19 | 141 |
| La réponse reprise | 35 | 11 | 133 |
| L'attente | 28 | 6 | 123 |

- Aucun écran ne défile, et la phrase est sur une ligne partout.
- La ligne de l'en-tête garde sa hauteur partout.
- Sur les six écrans du tableau, les chiffres sont les mêmes avec le réseau qu'avec le serveur muet : la phrase prend une place qui existait déjà.
- Le serveur muet ne coûte de la place que sur les écrans qui gardent le bandeau du haut : « Ton avis ? » de Répondre (37 px), le texte et l'avis du défi. Il y reste au moins 53 px.
- **Les plafonds sont retirés.** Deviner défilait de 23 et 12 px en 375 × 667, et de 25 et 15 px en 360 × 640. L'attente défilait de 8 et 11 px. Les deux tests exigent maintenant 0 px.
- **Le point le plus serré** : la raison du défi en 360 × 640, avec 0 px de reste. Elle ne défile pas.

## 7. La planche pour le porteur

- Cinq écrans en 375 × 667, à l'échelle 2, côte à côte, avec une courte légende sous chacun : `planche.png`, dans le dossier demandé, avec les cinq captures seules.
- Le contenu est ordinaire :
  - un cercle de quatre (Léa, Thomas, Hugo, Inès) ;
  - un texte de démonstration sans enjeu partisan, « Des bancs dans chaque parc » ;
  - la veille, « Une fontaine d'eau dans chaque gare ».
- Les écrans :
  1. Répondre, le premier écran ;
  2. Deviner, une réponse en cours, un visage posé ;
  3. Deviner, une réponse passée ;
  4. l'attente avec « Tu as rejoint Famille. » ;
  5. l'attente ordinaire.
- Aucun des cinq ne défile, et les vérifications communes passent.

## 8. Vérifications finales

- Types, les deux configurations : sans erreur.
- Contrôle : OK.
- Build : 179 tests sur 179.
- Suite du navigateur entière : 440 tests sur 440, le test instable connu de l'entrée compris.
- Les tests du socle avec base n'ont pas été relancés : aucun code du serveur n'a changé. Ceux sans base passent dans le build.
- La base de test jetable a servi aux tests contre le vrai serveur. Elle est arrêtée et effacée.

## 9. Ce qui reste à dire ou à trancher

- **VoiceOver sur les quatre feuilles sans sortie** (partie 1). Proposition à 0 px, non construite.
- **Le filet et le halo bord à bord** en 375 × 667 et 360 × 640 (partie 2). À montrer à la Direction artistique.
- **La phrase d'arrivée qui attend** se perd si l'application se ferme avant de la montrer (R4).
  - Pour « Ton cercle {nom} est créé. », rien ne la garde ailleurs.
  - Pour « Tu as rejoint {nom}. », elle n'est pas notée vue tant qu'elle attend. Ce qu'en fait le serveur ensuite n'est pas testé ici.
- **« Ça n'a pas marché »**, le message neutre d'un geste, ne porte pas la bande des états du système. Il n'est pas dans la liste de la Direction artistique, et je ne l'y ai pas ajouté.
- **La clé du serveur muet** sert aussi l'écran entier de l'ouverture, avec « Réessayer » (partie 3). À dire à Cohérence. Les documents qui citent l'ancienne phrase seront alignés à l'intégration.
- **Le test instable connu de l'entrée** (« le joueur inscrit : ni carte, sa réponse reprise… ») n'est pas touché. Il a passé seul trois fois sur trois.
- **Fichiers partagés** : aucun n'est touché. Ni `src/serveur/routes/index.ts`, ni `src/serveur/routes.ts`, ni `jeu/CONTRAT.md`, ni `jeu/DECISIONS-TECHNIQUES.md`, ni `tests/navigateur/harnais.ts`.
- Aucun mot nouveau à l'écran. Les phrases viennent des textes existants ou des décisions par délégation du brief.

## Les commits du tour

`fd6875e`, `5bf524e`, `03ba6d2`, `1b68031`, `2dce729`, `914c34f`, `b426b8a`, `8cb753d`, `d92d550`, `fbf1c63`, `450e534`, `2c1ff0c`, `abe8b38`, `0856acb`, `3e43aef`.
