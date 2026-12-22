<!-- Rapport de la Direction artistique (ajout à la charte de la vidéo), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Ajout à la charte visuelle de la vidéo (Direction artistique)

J'ai relu ma définition, `CLAUDE.md`, `docs/decisions.md` (jusqu'à D-083), `docs/projet.md`, `docs/produit.md` et `docs/vision.md`. J'ai aussi relu les quatre rapports sur la vidéo et `jeu/public/style.css` en entier. J'ai regardé les six écrans, la planche, le HTML des écrans (`ecrans.json`) et `jeu/public/polices/polices.json`. Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` ni sous `docs/essai/`.

Toutes les mesures en points (pt) viennent du calcul de `style.css`, recoupé sur les images 3× à ±3 pt près. La règle de conversion vaut partout : **x vidéo = 147 + 2 × x pt ; y vidéo = 478 + 2 × y pt.**

## (1) Réponse au brief

### 1. Le téléphone

**Le facteur : 2, le même partout.** L'écran de la 1.0 fait 786 px de large dans la vidéo. C'est le plus grand facteur qui laisse tenir le téléphone entre la zone des légendes et le bas du cadre.

**La hauteur de l'écran de la 1.0 : 393 × 674 pt**, soit 786 × 1 348 px. Le contenu se met en page sur 393 × 674 pt, puis s'affiche au double par `zoom: 2`.

**Le cadre, dans l'image de 1 080 × 1 920 :**

| Élément | x | y | Taille | Détail |
|---|---|---|---|---|
| Corps | 133–947 | 384–1 880 | 814 × 1 496 | brou, angles de 124 px |
| Écran | 147–933 | 398–1 866 | 786 × 1 468 | angles de 110 px |
| Barre d'état | 147–933 | 398–478 | 786 × 80 (40 pt) | fond de l'écran (lin le jour, `#1C1612` le soir) |
| Pastille | 450–630 | 412–464 | 180 × 52 | brou, rayon 26 |
| Heure | centre x 297 | centre y 438 | 34 px | Alegreya Sans 700, brou ou lin du soir |
| Écran de la 1.0 | 147–933 | 478–1 826 | 786 × 1 348 | zoom 2 |
| Bande d'accueil | 147–933 | 1 826–1 866 | 786 × 40 | fond de l'écran |
| Indicateur d'accueil | 420–660 | 1 842–1 852 | 240 × 10 | rayon 5 ; brou à 30 % le jour, lin du soir à 30 % le soir |

- La barre d'état et la pastille sont au-dessus de l'écran de la 1.0. Dans la vidéo, les marges de sécurité de l'iPhone valent 0. Le contenu commence donc sous la barre, avec la marge de 12 pt de `.corps`.
- La bande d'accueil est sous l'écran de la 1.0. Sans elle, l'indicateur couvrirait le bas des boutons « Suivant » et « Valider ».
- Ombres, contour du soir, pas de détail réaliste : comme dans la charte.

**Ce qui est retiré, et rien d'autre.**
- L'en-tête `.hd`.
- Le repère de la journée : le `div[role="group"]` qui contient `.steps`, et pas seulement `.steps`. Un `div` vide garderait un intervalle de 10 pt.
- La barre d'onglets `.tabbar`.
- La classe `avec-onglets` reste, avec sa marge basse de 8 pt.

**Les réglages propres à la vidéo**, en px CSS de la 1.0 avant le zoom :

| Sélecteur (`style.css`) | Réglage | Dans la vidéo | Raison |
|---|---|---|---|
| `[data-ecran="repondre"] .ttl` (l. 100) | `font-size: 22px` | 44 px | « Robots de livraison sur les trottoirs », à lire. Reste sur une ligne (environ 318 pt pour 361). |
| `[data-ecran="deviner"] h2.q` (l. 103) | `font-size: 22px; margin-block: 13.28px` | 44 px | « À qui sont ces réponses ? ». La marge reste celle d'un titre de 16 px. |
| `[data-ecran="deviner"] .guess .ans` (l. 139) | `font-size: 22px`, sur les trois cartes | 44 px | La raison de la carte 1. Les trois cartes restent égales, comme dans le jeu. |
| `[data-ecran="revelation_attribution"] .small` (l. 104) | `font-size: 22px` | 44 px | « Ton pari : Hugo. » |
| `[data-ecran="revelation_attribution"] .apres .p` (l. 106) | `font-size: 22px` | 44 px | « Ça alors ! » |
| `[data-ecran="revelation_attribution"] h1.p` (l. 106) | `font-size: 22px` | 44 px | Hiérarchie : sinon « Ton pari » serait plus grand que la réponse. Même taille que la carte 1 au plan 7, et c'est la même carte. |
| `.dot, .rond-face` (l. 124, 186) | `border-width: 4.5px` | 9 px | Doubles filets en multiple de 3. À 8 px, les deux traits sortent inégaux. |

- « C'était Inès. » ne change pas : 28,8 pt, soit 57,6 px.
- Le rond de la révélation ne change pas : 64 pt, soit 128 px. La perspective du jeu (600 px) tient au zoom sans réglage.

**Est-ce que ça tient dans la hauteur ?** Écrans sans en-tête, sans repère, sans onglets, avec les agrandissements :

| Écran | Hauteur | Dans 674 pt ? | Défilement |
|---|---|---|---|
| Répondre | 566 pt | oui | aucun |
| La raison | 607 pt | oui | aucun |
| Deviner | 754 pt (691 sans agrandissement) | non, 80 pt de trop | voir ci-dessous |
| Révélation | 415 pt | oui | aucun |

Sans agrandissement, Deviner déborde déjà de 17 pt. Le bas de la carte 3 serait coupé de quelques points, ce qui ressemble à une erreur.

**Deviner est donc montré déjà défilé, sans mouvement**, pendant les plans 6 et 7 :
- le haut de la zone visible tombe 8 pt au-dessus de la boîte de texte de « À qui sont ces réponses ? » (environ 78,5 pt de défilement) ;
- la question, la ligne de la règle et les trois cartes entières sont visibles ;
- « Famille » et « Hier : … · Relire » sont au-dessus, hors de vue. C'est un état réel de l'écran, pas un retrait.

Contrôle à faire au navigateur : la carte 3 entière, à 8 pt au moins du bas de la zone qui défile. Si le contrôle échoue :
- d'abord, retirer l'agrandissement de `h2.q` (la légende redit l'idée) ;
- si la carte 2 passe sur trois lignes à 22 px (c'est à la limite : environ 340 pt pour 341), mettre `.guess .ans` à 21 px sur les trois cartes. Voir la partie 7.

**Positions utiles** (calculées, à mesurer) :
- **Répondre**
  - étiquette « Un vrai texte… · auteur masqué » : y 502–536 ;
  - titre : y 556–611 ;
  - trois lignes : y 631–825 ;
  - mention de l'IA : y 845–884 ;
  - « Ton avis ? » : y 904–951 ;
  - rangées de 88 px, tous les 100 px, de y 971 à 1 459 (« Favorable » : y 1 271–1 359) ;
  - « Suivant » : y 1 714–1 810.
- **La raison**
  - « ← Changer ma position » : y 502–590 (la flèche ← est dans les polices) ;
  - question : y 696–742 ;
  - raison 2, celle qu'on touche : x 179–901, y 889–1 022, centre (540, 956) ;
  - « Ta réponse sera définitive. » : y 1 443–1 483 ;
  - « Valider » : y 1 656–1 752.
- **Deviner, défilé**
  - question : y 494–558 ;
  - règle : y 584–663 ;
  - carte 1 : y 683–984 ; sa raison : y 715–843 ; rond H au centre (347, 893) ;
  - carte 2 : y 1 004–1 305 ; rond H au centre (347, 1 214) ;
  - carte 3 : y 1 325–1 562 ;
  - « Valider » : y 1 600–1 696, autorisé sous 1 620 puisque c'est un bouton.
- **Révélation**
  - bandeau : y 570–631 ;
  - réponse : y 651–779 ;
  - « Ton pari : Hugo. » : y 799–863 ;
  - rond : x 179–307, y 883–1 011, centre (243, 947) ;
  - « C'était Inès. » : y 1 031–1 097 ;
  - « Ça alors ! » : y 1 117–1 181 ;
  - croix : x 837–925, y 486–574 ;
  - centre de la lueur : (540, 990) ;
  - « Suivant » : y 1 714–1 810.

**L'écran verrouillé du plan 8.** L'application ne le construit pas. Je le dessine d'après la maquette 2.6, en palette du soir :
- fond `#1C1612` sur tout l'écran, barre d'état sans heure ;
- « jeudi » : Alegreya Sans 400, 28/40 px, étain du soir, centré, y 518–558 ;
- « 18:00 » : Alegreya Sans 700, 112 px, interligne 1, chiffres à chasse fixe, lin du soir, centré, y 570–682 ;
- notification : noyer, rayon 28, filet 2 px du soir, x 175–905, à partir de y 760, marges intérieures de 24 px ;
  - icône du jour de 64 px (rayon 14, filet 2 px) en x 199–263, y 784–848 ;
  - « Elenchos · maintenant » : Alegreya Sans 700, 26 px, étain du soir, à x 283, centré sur y 816 ;
  - message validé : Alegreya Sans 400, 32/44 px, lin du soir, dès y 860, sur deux lignes probablement (la carte grandit si c'est trois) ;
- la notification entre en montant de 48 px avec un fondu (500 ms, courbe d'entrée) ;
- le toucher se fait au centre de la notification.

**Le toucher, au facteur 2.**
- Un anneau de 4 px : brou à 55 % le jour, lin du soir à 60 % le soir.
- Il apparaît à 88 px de diamètre, puis se resserre à 64 px.
- Sur le rond de la révélation : 160 px, puis 136 px.
- Il est centré sur le texte touché, le rond ou le bouton. Durées inchangées.

### 2. Les plans table

**La table.**
- Un disque de 600 px, centre (540, 1 040), soit x 240–840, y 740–1 340.
- Le jour : assiette `#FFFFFF`, filet de 3 px `rgba(42,33,28,0.18)`, sans ombre.
- Le soir : noyer `#29211B`, filet de 3 px `rgba(242,236,227,0.18)`.
- Le cercle est dessiné par la table. Pas de filet entre les ronds : un anneau qui relie quatre points ferait schéma de réseau.
- On dessine toujours la table entière, les places à 90°. Trois ronds sur un demi-arc, face à une place seule, se liraient comme un hémicycle.

**Les ronds.**
- 144 px, assis hors de la table, comme des chaises.
- Double filet de 12 px (4/4/4).
- Initiale en Alegreya italique 500, 60 px.
- Prénom dessous en Alegreya Sans 400, 44/52 px, en brou comme dans la 1.0 (`.face` est en encre), centré, 12 px sous le rond.
- Le jour : intérieur assiette, filet et initiale brou.
- Le soir : le traitement des grands visages de la 1.0 (l. 132) : fond `#F2EEE8`, filet et initiale `#2A211C`, ombre `0 22px 54px rgba(0,0,0,0.45)`. Les prénoms passent en lin du soir.

| Place | Centre du rond | Rond | Prénom (boîte) |
|---|---|---|---|
| Marie (gauche) | (140, 1 040) | x 68–212 | y 1 124–1 176 |
| Hugo (haut) | (540, 580) | y 508–652 | y 664–716 |
| Inès (droite) | (940, 1 040) | x 868–1 012 | y 1 124–1 176 |
| Toi (bas) | (540, 1 440) | y 1 368–1 512 | aucun |

**Le rond de « Toi ».**
- Le même rond, avec le mot « Toi » à l'intérieur, en Alegreya italique 500, 52 px. Rien dessous.
- Il n'est jamais vide, donc jamais le symbole du logo.
- Au plan 1, la place est vide : rien n'y est dessiné, ni cercle en pointillés ni rond creux. La table symétrique suffit à montrer le manque.

**La carte face cachée.**
- 104 × 144 px, rayon 14, toujours droite (jamais tournée).
- Le dos : brou `#2A211C`, avec un double filet intérieur de 9 px (3/3/3) en lin à 50 %, à 10 px du bord, rayon intérieur 6.
- Le jour : ombre `0 2px 4px` et `0 12px 32px`, `rgba(42,33,28,0.09)`.
- Le soir : même dos, plus un filet extérieur de 3 px `rgba(242,236,227,0.18)`, ombre `rgba(0,0,0,0.4)`.
- La carte reste sombre le soir. Une carte claire se lirait « retournée ».
- Aucun mot, aucun signe, aucune couleur de position, à aucun plan.
- Les places, toutes à 200 px du centre de la table :

| Carte | Centre |
|---|---|
| Marie | (340, 1 040) |
| Hugo | (540, 840) |
| Inès | (740, 1 040) |
| Toi | (540, 1 240) |

**Le pliage, fin du plan 4, dans le téléphone.** La rangée choisie est déjà brou, comme le dos des cartes : la réponse devient la carte.
1. Le toucher sur « Valider ».
2. Tout l'écran s'efface (300 ms), sauf la raison choisie.
3. Son texte s'efface (200 ms).
4. Le rectangle, sans texte, passe de 722 × 133 px à 104 × 144 px. Son centre reste en (540, 956) et son rayon passe de 24 à 14 (450 ms, courbe de passage d'écran).
5. Le double filet intérieur apparaît (200 ms). On tient 300 ms.
6. Le téléphone sort, avec la carte.
7. La table entre, la carte déjà devant « Toi ».

C'est un objet de la vidéo, pas un élément d'interface.

**La pose d'une carte, au plan 5.**
- Fondu, avec un glissement de 24 px vers sa place, depuis le côté du proche (400 ms, courbe d'entrée).
- Ordre : Marie, puis Hugo, puis Inès, à 200 ms d'écart.
- « Toi » se pose au plan 2 de la même façon, en montant de 24 px.

**Le mélange, au plan 6.**
1. Les trois cartes des proches glissent ensemble en ligne droite, sur la table seulement (450 ms, courbe de passage). Elles forment une pile, en (534, 1 034), (540, 1 040) et (546, 1 046), chaque nouvelle carte au-dessus.
2. La carte de « Toi » ne bouge pas.
3. Deux coupes :
   - la carte du dessus sort de 144 px vers la droite (220 ms), passe dessous, puis revient à la place du bas (220 ms) ; les deux autres montent d'un cran de 6 px ;
   - puis la même chose vers la gauche.
4. Puis la table sort tout entière, pile comprise. Le téléphone entre ensuite, avec les trois cartes dans Deviner.

On n'échange jamais trois cartes en rang : ce serait le bonneteau.

**Entrées et sorties.** Jamais la table et le téléphone ensemble : l'un commence quand l'autre a fini.

| Geste | Durée | Mouvement |
|---|---|---|
| Table qui sort | 300 ms, courbe de sortie | fondu et montée de 48 px |
| Table qui entre | 500 ms, courbe d'entrée | fondu et descente de 48 px |
| Téléphone qui entre (chaque fois) | 900 ms | montée de 120 px et fondu |
| Téléphone qui sort (chaque fois) | 600 ms | descente de 120 px et fondu |

- L'image 0 est déjà composée : table, trois ronds, prénoms, accroche.
- Aucune lueur sur la table de jour.

### 3. L'étiquette « Texte inventé pour l'exemple »

- **Forme**
  - Rectangle de 296 × 104 px, rayon 10, en x 744–1 040, y 380–484.
  - Il est à cheval sur le coin haut droit du corps : 93 px dépassent à droite, 4 px au-dessus.
  - Il ne touche ni la pastille, ni l'heure, ni la croix de la révélation, ni le haut du contenu de la 1.0.
  - Il est loin des 1 620 px du bas, au-dessus de tout ce qui défile.
- **Texte**
  - Deux lignes, alignées à gauche : « Texte inventé » / « pour l'exemple ».
  - Alegreya Sans 700, 40/42 px.
  - Marges : 22 px à gauche et à droite, 10 px en haut et en bas.
  - Apostrophe courbe.
- **Le jour** : fond assiette `#FFFFFF`, texte étain `#6B5F57` (6,2:1), filet 2 px `rgba(42,33,28,0.18)`, ombre `0 2px 4px rgba(42,33,28,0.12), 0 8px 20px rgba(42,33,28,0.16)`.
- **Le soir** : fond noyer `#29211B`, texte étain du soir `#B8ACA2` (7,1:1), filet 2 px `rgba(242,236,227,0.18)`, ombre `0 8px 20px rgba(0,0,0,0.5)`. Il bascule avec « le soir tombe » (1 500 ms).
- **Il appartient au téléphone** : il entre et sort avec lui, par les mêmes gestes.
- **Ce qui l'éloigne d'un badge du jeu** : il déborde du corps du téléphone ; son rayon est de 10 px (24 à 28 px pour le jeu à l'écran) ; il n'a ni double filet, ni teinte d'accent, ni capitales.

### 4. Légendes, promesse et logo

**Les légendes.**
- Zone de y 200 à 352.
- Alegreya 700, 64/74 px, deux lignes au plus, centrées.
- 880 px de large au plus (x 100–980), soit environ 34 signes par ligne. J'ai mesuré environ 0,385 cadratin par signe sur les écrans.
- Ancrées en bas : la dernière ligne finit à y 352. Une ligne occupe y 278–352 ; deux lignes, y 204–352.
- Le jour en brou (13,6:1), le soir en lin du soir (15,2:1).
- « Hugo, sûrement. » prend le même style, entre guillemets.
- **L'accroche du plan 1** : 72/84 px, une seule ligne, y 268–352. C'est la vignette, elle mérite une marche de plus.
- Entrée : fondu et montée de 24 px (500 ms). Sortie : fondu (300 ms). Sauf à l'image 0.

**Plan 12, la promesse.**
- Alegreya 700, 72/84 px, lin du soir, une seule couleur, centrée, 952 px de large au plus.
- Les positions finales sont fixées dès le début, sans décalage quand la phrase 2 arrive :
  - phrase 1 : « Le jeu ne demande pas » / « ce que tu penses. », y 718–886 ;
  - phrase 2, 48 px plus bas : « Il demande qui, dans ton cercle, » / « a pensé ça. », y 934–1 102.
- Si « Il demande qui, dans ton cercle, » dépasse 952 px à la mesure, passer à 68 px. « a pensé ça » reste sur une ligne.

**Plan 13, la dernière image.**
- Logo complet du soir, 780 × 114 px, x 150–930, y 700–814.
- Promesse recomposée, sans transformation : Alegreya Sans 400, 40/52 px, lin du soir, une ligne par phrase, y 910–1 014.
- La dernière ligne choisie par UX : Alegreya Sans 400, 40/52 px, étain du soir (8,1:1), y 1 078–1 130.
- Le bloc est centré sur y 915, milieu de la zone sûre.
- 96 px de vide sous le logo (le `LISEZMOI.md` demande 43 px), 120 px au moins ailleurs.

### 5. La lampe au plan 11 : acceptée

C'est l'image la plus juste de « rien ne sort du cercle » : la table éclairée, le reste dans le noir.

- **Le dégradé** : le miel du jeu, recentré sur la table. `radial-gradient(circle 900px at 540px 1020px, rgba(233,180,90,0.38), transparent 60%)`.
  - Il s'annule à 540 px du centre. Il couvre les ronds et les prénoms, pas la légende : à y 352, on est à 668 px.
- **Les couches**, du fond vers le haut : fond du soir, table, lueur, puis cartes, ronds et prénoms. Les cartes restent sombres sur la table éclairée.
- **Elle ne s'allume pas une seconde fois.**
  - Le téléphone sort d'abord, sa lueur avec lui.
  - La table du soir entre ensuite d'un seul fondu de 500 ms, lueur comprise et déjà pleine. On ne voit jamais deux lueurs.
- **Elle s'éteint** en 800 ms, courbe `cubic-bezier(0.45, 0, 0.55, 1)`, avant que la table sorte et avant la promesse.
- Le grain fixe du soir s'applique.

### 6. Les lignes de la charte qui changent

| Où | Ancienne ligne | Nouvelle ligne |
|---|---|---|
| Principe | « La vidéo a deux sortes de plans » | « trois sortes : pleins, table, téléphone ; la table et le téléphone ne sont jamais à l'image ensemble » |
| Principe | « Ce qu'il faut lire est dans le sous-titre. Le téléphone, lui, montre. » | « Ce qu'il faut lire est dans la légende, ou dans le téléphone à 44 px au moins. » |
| 1, Assiette | « Cartes, options, intérieur des ronds de visage, notification de jour » | « Cartes, options, intérieur des ronds de visage, table du jour, étiquette du jour » |
| 1, Brou | « Texte, corps du téléphone, filets des ronds… anneau de toucher » | ajouter « pastille, prénoms sous les visages, dos des cartes de la table » |
| 1, Étain | « Texte secondaire, prénoms sous les visages, étiquettes » | « Texte secondaire, texte de l'étiquette « Texte inventé pour l'exemple » » |
| 1, Noyer | « Cartes du soir, notification de 18h » | ajouter « table du soir, étiquette du soir » |
| 1, Lueur | « dégradé circulaire centré à 50 % de la largeur et 42 % de la hauteur… Le halo de la révélation, rien d'autre » | « celle de la ligne 63, posée par la 1.0 sur la zone qui défile de la révélation, dont seule l'opacité s'anime ; au plan 11, le même miel recentré sur la table (partie 5) » |
| 1, Rond de la révélation | « Le rond « ? » (lignes 186 et 187) » | ajouter « et les ronds de la table du soir (ligne 132) » |
| 1, Filet du soir | « Contour du téléphone le soir » | ajouter « bords de la table, des cartes et de l'étiquette le soir » |
| 1, Règles | « Les écrans de l'application sont toujours dans la palette du jour, sauf la révélation. » | « … sauf l'écran verrouillé de 18h et la révélation. » |
| 2, tableau | « Sous-titre principal… 64 / 74 px… environ 26 signes par ligne » | « Légende… 64/74 px, 880 px de large au plus, environ 34 signes ; accroche 72/84 px, une ligne » |
| 2, tableau | « Plan plein (accroche, promesse) \| Alegreya 700 \| 80 / 92 px \| Brou » | « Promesse \| Alegreya 700 \| 72/84 px, deux lignes par phrase \| Lin du soir » |
| 2, tableau | « Ligne sous le logo de fin \| … 40 px \| Étain, ou étain du soir » | « 40/52 px, étain du soir ; et la promesse sous le logo, 40/52 px, lin du soir » |
| 2 | « Pour la promesse, je propose : la première phrase en étain, la seconde en brou. » | « La promesse est d'une seule couleur, le lin du soir. » |
| 2 | « Tailles dans le téléphone. C'est environ le double… pour un écran de 672 px de large » et son tableau | « Dans le téléphone, les tailles de `style.css` × 2 (écran de 786 px), plus les réglages nommés de la partie 1 » ; le tableau et la ligne « 2 sur 3 » sont retirés |
| 2 | « Heure de la barre d'état \| — \| 26 px » | « 34 px » |
| 2, Minimums | « tout texte à lire dans le téléphone : 30 px au moins » | « 44 px au moins » |
| 3 | « Logo complet de 780 px… Centre placé à 46 % de la hauteur, vers y = 880… Si la vidéo finit le soir, version soir. » | « Version du soir, x 150–930, y 700–814 ; 96 px de vide dessous, 120 px ailleurs » |
| 3 | « Ouverture, au choix d'UX… » | supprimée (pas de logo à l'ouverture) |
| 4 | « (Recommandé) Un téléphone dessiné… et des plans pleins pour les titres et le logo. » | « … des plans table et des plans pleins » |
| 4 | « Corps : 700 × 1440 px… y de 400 à 1840… 104 px » ; « Bordure… écran de 672 × 1412 px… 90 px » | les valeurs du tableau de la partie 1 |
| 4 | « Pastille du haut : 196 × 56 px, brou, à 22 px du haut de l'écran. » | « 180 × 52 px, à 14 px du haut de l'écran (x 450–630, y 412–464) » |
| 4 | « Barre d'état : l'heure seule… 26 px… (08:10, puis 18:00) » | « 34 px, centre (297, 438) ; 12:30, puis 08:10, puis 18:00 ; aucune heure sur l'écran verrouillé » |
| 4 | « Indicateur d'accueil : … 200 × 8 px, brou à 30 %. » | « 240 × 10 px dans une bande de 40 px sous l'écran de la 1.0 ; lin du soir à 30 % le soir » |
| 4 | « Zone des sous-titres : de y = 120 à y = 352… entre y = 120 et y = 1800 » | « Légendes de y 200 à 352 ; tout texte à lire entre 200 et 1 620 ; dessous, du décor et des boutons » |
| 4 | « L'intérieur de l'écran : marges de 36 px… rond de la révélation : 176 px, double filet de 15 px, « ? » et initiale à 80 px. » | « La 1.0 au facteur 2 : marges de 32 px, rangées de 88 px au moins, ronds des cartes de 68 px, rond de la révélation de 128 px, doubles filets de 9 et 12 px, « ? » à 54 px » |
| 4 | « On retire le secondaire (« Relire », la ligne de date) quand la place manque. » | « On ne retire que l'en-tête, le repère de la journée et les onglets. L'étiquette et le pliage sont hors de l'interface. » |
| 4, Toucher | « Un anneau de 3 px… 72 px… 56 px » | « 4 px, 88 puis 64 px ; 160 puis 136 px sur le rond » |
| 5 | « Aucun glissement de plus de 48 px. » | ajouter « sauf le téléphone (120 px) et les cartes, sur la table seulement (210 px au plus) » |
| 5, tableau | « Entrée du téléphone (une fois) » ; « Sortie du téléphone (avant la fin) \| 600 ms \| Sortie \| — » | « (chaque fois) » ; « descente de 120 px et fondu » ; et les gestes de table de la partie 2 |
| 5, tableau | « l'heure passe de 08:12 à 18:00 par un fondu de 200 ms » | « Deviner fait place à l'écran verrouillé ; l'heure 08:10 s'efface, l'horloge dit 18:00 » |
| 5 | (aucune ligne) | ajouter « L'image 0 est déjà composée : aucun fondu d'ouverture. » |
| 5, signature 2 et 7 | « Ton pari : Paul. » ; « C'était Hugo. » | « Ton pari : Hugo. » ; « C'était Inès. » |
| 5, signature 3 | « Le rond est au centre de la lumière, à 42 % de la hauteur de l'écran, vers y = 1007. » | « Lueur du jeu, centre (540, 990) ; le rond reste à sa place dans la 1.0, à gauche, centre (243, 947), dans la lumière sans en être le centre. » |
| 5, signature 6 | « perspective d'environ 1 650 px » | « la perspective du jeu, inchangée (600 px, soit 1 200 px à l'écran) » |
| 5 | « La lumière reste dans l'écran ; elle ne déborde pas autour du téléphone… Elle s'éteint en 800 ms avant le plan de fin. Le rond se retourne deux fois au plus… » | « Tant que le téléphone est là, la lumière reste dans l'écran et part avec lui. Au plan 11, la même lueur éclaire la table, puis s'éteint en 800 ms avant la promesse. Le rond se retourne une seule fois. » |
| 6 | « lueur ou halo ailleurs que la lampe, ou halo qui déborde du téléphone » | « une lueur avant le plan 9 ; deux lueurs à l'image » ; ajouter « trois ronds en arc sans la table entière ; trois cartes échangées en rang » |
| 6 | « un texte du lot du jeu : seulement les textes fictifs des maquettes » | « seulement le texte T01 du lot d'exemple » |
| 8 | « 1. Je n'ai rien vu. » ; doutes 5 et 6 | « J'ai vu les écrans de la 1.0, aucune image de la vidéo. » ; les doutes 5 et 6 sont réglés par les arbitrages |

### 7. Ce que je conteste

- **L'arbitrage 10, sous condition.** Si la raison de la carte 2 passe sur trois lignes à 22 px, je demande 21 px (42 px) pour les trois cartes plutôt qu'une carte 3 coupée.
  - Ma raison : une carte rognée de quelques points ressemble à une erreur de fabrication. Les 44 px sont eux-mêmes une estimation (vérification, point 3).
  - Ma source : ma mesure de la carte 2, environ 340 pt pour 341 pt de place.
- **Une précision sur l'arbitrage 9, pas une contestation.** Je propose de garder l'étiquette au plan 8. Le téléphone reste à l'image du plan 7 au plan 9 : la retirer cinq secondes puis la remettre ferait un clignotement.
- **Une précision sur l'arbitrage 13 et le point 15 du Vérificateur.** Deviner montré défilé cache « Famille » et « Hier : … · Relire » sans les retirer. Les trois éléments à ne jamais retirer restent visibles. À vous de dire si cela vous convient.

Sur le reste des arbitrages, rien à contester.

## (2) Décisions antérieures touchées

Aucune n'est modifiée.

- La table, les cartes, le pliage, l'étiquette et l'écran verrouillé sont des objets de la vidéo, pas de l'application.
- Les réglages de taille et de filet ne valent que dans la vidéo. Ils sont prévus par l'arbitrage 10 et ne changent ni la 1.0, ni les maquettes de D-014.
- La charte s'appuie sur :
  - l'univers La Tablée (D-012) ;
  - le rond « ? » du jeu (D-014, E10) ;
  - la promesse figée (D-002) ;
  - le logo (D-050) ;
  - le jeu réservé à l'iPhone (D-054) ;
  - le lancement discret (D-076, point 2).

## (3) Limites et doutes

1. **Rien n'est encore vu en vidéo.**
   - Images clés à relire : l'image 0, le plan 5 avec ses quatre cartes, la pile du plan 6, Deviner défilé avec l'étiquette, le rond à 89° et à 91°, la table du soir éclairée, la dernière image.
   - Les coupes de ligne à 22 px et la ligne 2 de la promesse sont des estimations, à mesurer.
2. **L'étiquette est à 28 px de la dernière ligne des légendes.** Elle peut se lire comme une suite de la légende. À juger sur l'image.
3. **`style.css` agit sur `html`, `body` et `:root[data-palette]`.** Il faut placer l'écran de la 1.0 dans son propre document, sinon il change aussi le fond de la vidéo. Question de fabrication, pas de dessin.
4. **Le rond de la révélation fait 128 px**, contre 176 dans la charte. Le moment fort est plus discret, mais fidèle au jeu.
5. **Ce que peuvent évoquer les cartes sombres mélangées.**
   - Un dépouillement de vote, ou un tour de cartes.
   - La table ronde éclairée, dans le noir : une séance de spiritisme.
   - Je juge ces risques faibles, mais ils sont à vérifier.
6. **À demander à la famille, en plus des questions déjà prévues :**
   - « Les cartes sombres sur la table, c'était quoi pour vous ? »
   - « Le rond « Toi », qui est-ce ? »
   - « Avez-vous lu l'étiquette du téléphone ? »

Fichiers relus : `/home/user/elenchos/jeu/public/style.css`, `/home/user/elenchos/jeu/public/polices/polices.json`, `/home/user/elenchos/docs/maquettes/maquettes-finales.html` (écran 2.6), et les écrans et `ecrans.json` de `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/ecrans/`.
