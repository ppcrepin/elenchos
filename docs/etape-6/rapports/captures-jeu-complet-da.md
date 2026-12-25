<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Les captures de l'App Store : l'avis de la Direction artistique

J'ai vu les quatre captures, les deux options de la capture 1 et l'écran brut Le Cercle. J'ai lu le rapport de Front-end, les parties 2, 2.1 et 2.2 de la fiche, ainsi que D-012, D-014, D-110, D-112, D-114 et les §1, §5, §6 et §9. J'ai aussi lu les règles de hauteur de `jeu/public/style.css`. Je n'ai rien ouvert d'interdit.

## 1. L'écran de la capture 1 : le texte

**Je choisis l'écran du texte** (le réglage actuel, `ECRAN_DE_LA_CAPTURE_1 = 'texte'`). Mes raisons :
- **C'est la première image vue dans les résultats de recherche.** Une vraie carte de texte, avec un titre concret, explique le jeu d'un coup d'œil. C'est aussi l'image la plus posée et la moins partisane de la série.
- **C'est le seul écran qui tient la règle 6 de la partie 2.1.** Elle demande l'étiquette « Un vrai texte de l'Assemblée nationale » et la mention de l'IA. Ce sont elles qui prouvent la ligne forte, « un vrai texte ».
- **J'écarte l'écran de la raison.** Il perd l'étiquette et le texte. Surtout, une liste de quatre phrases avec une case choisie ressemble à un questionnaire de sondage. En pleine campagne, c'est l'image que le jeu doit éviter : la fiche refuse le mot « sondage ».
- **J'écarte l'écran de l'avis.** Cinq boutons sans texte, c'est l'écran qui en dit le moins.
- **J'écarte les deux écrans sur une image.** Côte à côte, chaque écran fait au plus 590 px de large : le texte de l'application tombe à la moitié de sa taille, illisible sur la page de l'App Store. Si on les superpose, un écran cache la moitié de l'autre. Une image doit porter une seule idée.

**Le prix de ce choix** : la petite ligne « Tu donnes ton avis, et ta raison. » ne correspond plus à l'écran. La fiche a déjà réglé un cas pareil pour la capture 3 : sa petite ligne a été retirée parce que l'écran ne montre ni le vote ni l'auteur. La même règle vaut ici, et le changement revient à UX (partie 3). La raison se voit dans la capture 2, entre guillemets sous « Favorable » : la série ne la perd pas.

## 2. Le portrait ou Le Cercle en vitrine : ni l'un ni l'autre pour la version 1.0

**Le portrait : non.**
- Huit grandes tensions de valeurs sur une page publique, pendant la campagne présidentielle, se lisent comme une boussole électorale. Cela vaut même pour le portrait de « Toi », que Juridique classe en deuxième position : ses libellés, comme « la sécurité » et « la liberté », restent visibles même quand les curseurs sont flous.
- Ce choix suit la ligne de la fiche : jusqu'au 2 mai 2027, le jeu ne se présente pas par le mot « politique » (partie 1, les mots-clés). Une image en dirait plus que le mot.
- La description nomme déjà le portrait. Le taire en image reste exact (partie 2.2).

**Le Cercle : non**, alors que Juridique le juge le plus sûr. Ma raison est visuelle, pas juridique :
- Les deux tiers bas de l'écran sont vides. Avec le cadrage de la partie 3, il en resterait encore environ la moitié (estimation).
- Ses titres sont petits et pâles : environ 7 points à l'œil sur la page de l'App Store (estimation).
- Il redit ce que dit déjà la capture 4, « entre proches » et « les titres ». La capture 4 le dit en grand, au moment de 18h.
- Une cinquième image plus faible que les quatre affaiblit la page.
- J'ajoute un mot à tester : « Le Mesuré » sous un visage peut se lire comme « modéré », donc « centriste », en campagne.

**À revoir après le second tour (2 mai 2027)**, avec une nouvelle version. Le candidat sera alors le portrait de « Toi », la partie la plus propre à ce jeu, aux conditions de Juridique (partie 2.2).

**Ligne proposée pour le porteur** (la partie 2.2 le demande, les images partent à son nom) : « Les images de l'App Store ne montrent pas le portrait. Pendant la campagne, il ressemblerait à un test politique. La description le présente. »

## 3. Les grands vides : prendre les écrans à la taille 414 × 736 et les montrer plus grands

**Pourquoi recadrer ne suffit pas.** Le contenu utile de chaque écran est presque carré : 430 points de large pour 260 à 400 de haut, sauf la capture 1, où la carte est centrée. La planche est 2,2 fois plus haute que large. Couper l'écran sous son contenu déplace le vide dans la planche, sans le supprimer. Couper au milieu fabriquerait un écran qui n'existe pas.

**Le seul levier honnête est la taille de l'écran capturé.** L'application reste telle quelle ; on la photographie sur un iPhone plus court.
- **Je retiens 414 × 736 points, la taille de l'iPhone 8 Plus**, un vrai iPhone.
- **J'écarte l'iPhone SE (375 × 667).** Sous 700 points de haut, la feuille de style resserre Répondre : le texte du jour perd son cadre, son filet et son fond (`style.css`, le repli de Répondre, autour de la ligne 649). La vitrine montrerait la version de repli, sans la carte qui fait l'identité de l'écran. À 736 points, aucune règle de hauteur ne joue : c'est la mise en page normale.
- **Le gain de taille.** Le texte de l'application grandit d'un quart : 2,77 pixels de planche par point, contre 2,22 aujourd'hui.

**Le vide qui reste, en part de la hauteur de l'écran.** C'est une estimation : j'ai retiré 196 points aux zones vides, en supposant que le haut et le bas de chaque écran gardent leur hauteur.

| Capture | Aujourd'hui (430 × 932) | En 414 × 736 |
|---|---|---|
| 1, le texte | 55 % (environ 250 points au-dessus et au-dessous de la carte) | 43 % (environ 155 points de chaque côté) |
| 2, Deviner | 45 % | 30 % |
| 3, la révélation | 66 % | 57 % |
| 4, les titres du dimanche | 68 % | 60 % |

**Les valeurs pour Front-end**

Dans `captures-app-store.ts`, pour les écrans bruts :
- Fenêtre de capture : **414 × 736 points**, `deviceScaleFactor` **3**. Les écrans bruts font donc 1242 × 2208 px (au lieu de 1290 × 2796).
- La taille vaut pour les quatre captures, et pour les options si l'outil les garde.
- Les contrôles actuels (rien ne déborde, cibles d'au moins 44 px, aucun « % ») tournent à cette taille.
- `ECRAN_DE_LA_CAPTURE_1` reste `'texte'`.

Dans `legendes-app-store.ts`, pour la planche :
- `PLANCHE` : 1290 × 2796, sans changement (le format d'Apple).
- `MARGE_ECRAN` : **72** (au lieu de 168). Donc `ECRAN_LARGEUR` = **1146**.
- `ECRAN_HAUTEUR` = 1146 × 736 / 414 = **2037**, arrondi. La proportion doit venir de l'écran brut, et non plus de la planche, comme le fait la formule actuelle.
- `ECRAN_HAUT` = 2796 − 72 − 2037 = **687**. Les marges des côtés et du bas restent égales.
- `ECHELLE` = 1146 / 414 = **2,768** pixels de planche par point. Le rayon (36 points), le filet (1 point) et les ombres (1 et 2 points, 6 et 16 points) restent exprimés en points. Ils donnent environ 100 px, 2,8 px, 2,8 et 5,5 px, 16,6 et 44,3 px.
- `LEGENDE_HAUT` : **160** (au lieu de 132). L'espace au-dessus du texte de la légende et l'espace entre la légende et l'écran sont alors à peu près égaux, autour de 200 px.
- Le reste de la légende ne change pas : marges de 96 px, ligne forte en 104 px (interligne 1,1), petite ligne en 62 px (interligne 1,3), écart de 30 px, `ECART` minimal de 72 px.
- Contrôle attendu : une légende sur trois lignes descend à environ 500 px, et l'écran commence à 687 px. Il reste environ 115 px de plus que l'écart minimal.

Si un écran déborde à 414 × 736 avec les vrais textes (peu probable : D-112 tient en 375 × 667), il faut revenir aux valeurs actuelles pour toute la série, jamais pour une seule image.

**Ce qui reste, dit franchement.** Sur les captures 3 et 4, le vide fait encore plus de la moitié de l'écran. C'est la scène du soir : à cette hauteur, le halo de lampe se place juste sous « Tu connais ton monde. » et sous « Le Devin : Camille ». Je l'accepte. Aucun levier honnête ne l'enlève sans toucher à l'application. Poser la légende dans ce vide ferait passer un texte de vitrine pour un texte du jeu.

**À montrer avant le circuit** : les quatre nouvelles images. Mes chiffres de vide sont calculés, pas vus.

## 4. Ce qui reste à UX, à Juridique et à l'orchestrateur

**UX**
- **Changer la petite ligne de la capture 1** pour qu'elle ne dise que ce que montre l'écran du texte. Je propose « Tu donnes ton avis. », que porte le bouton « Donner mon avis ». Autre choix possible : « Trois lignes, auteur masqué. Ton avis ? ». La ligne doit tenir sur une seule ligne à 62 px, soit environ 45 signes au plus.
- La nouvelle ligne se recopie dans `LEGENDES` (l'outil refuse de composer sinon).
- Il faut aussi corriger la phrase de la partie 2 de la fiche : « Les légendes 1 à 3 ne changent pas ».
- Aucune légende à écrire pour Le Cercle.

**Juridique**
- **Inscrire dans la partie 2.2** : ni portrait ni Le Cercle dans la vitrine de la version 1.0, à revoir après le 2 mai 2027 avec le portrait de « Toi ». La note sur la capture 4 (« Montrer de nouveau… ») suit.
- **Confirmer en une ligne** qu'un écran pris à la taille d'un iPhone 8 Plus, posé sur l'image du plus grand iPhone, reste fidèle à l'application. C'est la même application, sur un vrai iPhone ; sur le plus grand iPhone, le joueur verra plus d'espace vide.
- **La règle 6 de la partie 2.1 est tenue** : l'étiquette et la mention de l'IA restent à l'écran. Les vrais textes de Contenu doivent tenir sur 414 points de large ; le contrôle de l'outil le vérifie.
- **Pour une vitrine future** : « Le Mesuré » sous un visage.

**Orchestrateur**
- Il reste la ligne pour le porteur de la partie 2. On peut en ajouter une autre, au choix : « Les écrans des images sont pris sur un iPhone un peu plus court que le plus grand : ils sont moins vides et plus lisibles. Rien ne change dans le jeu. »
- Aucune question au porteur.

## Décisions antérieures touchées

Aucune entrée du journal. L'application ne change pas (D-112 tenue). L'univers et le système visuel ne changent pas (D-012, D-014).

En revanche, deux éléments de la partie 2 de la fiche changent : la petite ligne de la capture 1 et la clôture de la partie 2.2. La mise en page de la planche change aussi ; le Vérificateur l'avait jugée bonne le 22 décembre. Ces trois points repassent par Cohérence et le Vérificateur.

## Limites

- **Rien n'est vu à 414 × 736.** Les parts de vide sont calculées sur les images actuelles, en supposant que le haut et le bas des écrans gardent leur hauteur. À vérifier sur les nouvelles images, avec les vrais textes.
- **Je n'ai pas vu l'écran du portrait** : l'outil ne le produit pas. Mon « non » repose sur le principe et sur l'avis de Juridique, pas sur une image.
- **Les tailles d'affichage sur l'App Store** (environ 120 points de large par image dans les résultats de recherche, environ 240 sur la page du jeu) sont de mémoire, pas mesurées. Les règles d'Apple sur les captures aussi sont de mémoire : je n'en connais aucune qui exige la taille exacte de l'appareil, mais Juridique doit le confirmer.
- **Le rendu vient de Chromium**, pas de WebKit. Les polices peuvent différer un peu.
- **Les captures 3 et 4 gardent plus de la moitié de vide.** C'est assumé, pas résolu.
- **À tester avec de vraies personnes.** Montrer les quatre images dans une fausse page de l'App Store à cinq personnes qui ne connaissent pas le jeu, cinq secondes chacune, puis demander : « Que fait cette application ? », « Est-ce un jeu politique ? », « Qui a écrit ce texte ? ». Comparer les images actuelles et les nouvelles. Vérifier aussi que « Le Mesuré » ne se lit pas comme une étiquette politique.
- **Ce rapport n'est relu ni par Cohérence ni par le Vérificateur.** Il doit passer par eux avec le modèle de relecture fixé par D-071.

Fichiers cités : `docs/etape-6/sortie/fiche-app-store-textes.md`, `docs/etape-6/rapports/captures-jeu-complet-construit.md`, `jeu/outils/legendes-app-store.ts`, `jeu/public/style.css` (le repli de Répondre sous 700 points, autour de la ligne 649).
