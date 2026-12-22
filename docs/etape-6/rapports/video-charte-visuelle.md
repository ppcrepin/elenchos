<!-- Rapport de la Direction artistique, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Charte visuelle de la vidéo de découverte d'Elenchos (Direction artistique)

## Le principe

La vidéo, c'est La Tablée qui bouge. Le jour est en lin et brou, le soir en brou et miel. Il n'y a qu'une lumière, la lampe de 18h, et qu'un seul geste marquant, le rond « ? » qui se retourne.

La vidéo a deux sortes de plans :
- les **plans pleins** : titres, promesse, logo ;
- les **plans téléphone** : l'application.

Ce qu'il faut lire est dans le sous-titre. Le téléphone, lui, montre.

---

## 1. Palette

Aucune couleur nouvelle. Toutes les valeurs viennent de la feuille de style réelle du jeu, `/home/user/elenchos/jeu/public/style.css`. Les noms viennent de `/home/user/elenchos/docs/maquettes/univers.html`, ligne 279, et de `/home/user/elenchos/docs/identite/logo/LISEZMOI.md`, lignes 27 et 28.

**Jour** (`style.css`, lignes 26 et 27) :

| Nom | Valeur | Rôle dans la vidéo | Contraste sur le lin |
|---|---|---|---|
| Lin | `#F2EEE8` | Fond de la vidéo le jour ; fond de l'écran du téléphone | — |
| Assiette | `#FFFFFF` | Cartes, options, intérieur des ronds de visage, notification de jour | — |
| Brou | `#2A211C` | Texte, corps du téléphone, filets des ronds, fond du bouton principal, état choisi, anneau de toucher | 13,6:1 |
| Étain | `#6B5F57` | Texte secondaire, prénoms sous les visages, étiquettes | 5,3:1 |
| Caramel | `#8A5714` | Seule teinte d'accent le jour : double filet en haut des cartes, guillemets du logo, barres | 5,3:1 (6,1:1 sur blanc) |
| Miel | `#E9B45A` | Le jour, seulement à l'intérieur du halo d'un curseur (ligne 159) | 1,6:1 : jamais en texte ni en trait sur le lin |
| Filet | `rgba(42,33,28,0.18)` | Bords des options, séparateurs | — |
| Ombre | `rgba(42,33,28,0.09)` | Ombres des cartes | — |
| Texte du bouton | `#F2EEE8` sur brou | Bouton principal | 13,6:1 |

**Soir** (lignes 37 et 38). Il vaut de « 18h » jusqu'à la fin de la révélation :

| Nom | Valeur | Rôle | Contraste sur le soir |
|---|---|---|---|
| Soir | `#1C1612` | Fond de la vidéo et de l'écran | — |
| Noyer | `#29211B` | Cartes du soir, notification de 18h | — |
| Lin du soir | `#F2ECE3` | Texte | 15,2:1 (13,5:1 sur le noyer) |
| Étain du soir | `#B8ACA2` | Texte secondaire | 8,1:1 |
| Miel | `#E9B45A` | Accent du soir : bouton principal (texte `#1C1612`, 9,5:1), guillemets du logo du soir | 9,5:1 |
| Lueur de la lampe | dégradé circulaire centré à 50 % de la largeur et 42 % de la hauteur, de `rgba(233,180,90,0.38)` au transparent à 60 % | Le halo de la révélation, rien d'autre (ligne 63) | — |
| Rond de la révélation | fond `#F2EEE8`, initiale et double filet `#2A211C`, ombre `rgba(0,0,0,0.45)` | Le rond « ? » (lignes 186 et 187) | — |
| Filet du soir | `rgba(242,236,227,0.18)` | Contour du téléphone le soir | — |

**Règles d'usage :**
- Le caramel ne s'utilise jamais le soir : il y tombe à 2,9:1. Le soir, l'accent est le miel.
- Le fond de la vidéo est toujours un aplat. Pas de dégradé de fond, pas de texture.
- Ni noir pur, ni blanc pur en fond. Le blanc ne sert qu'aux cartes.
- Les écrans de l'application sont toujours dans la palette du jour, sauf la révélation. On ne montre jamais le mode sombre de l'iPhone.
- J'ai calculé les contrastes à la main. Un script doit les recompter.

---

## 2. Typographie

**Les polices.** On prend celles du dépôt, pas Google Fonts. Ce sont les mêmes fichiers que dans l'application, empreintes comprises (`polices.json`). Elles se chargent sans réseau et le rendu ne varie pas d'une capture à l'autre.

Dossier : `/home/user/elenchos/jeu/public/polices/`. Il y a exactement six fichiers :
- `alegreya-700.woff2` : titres, verdicts, le « ? » du rond ;
- `alegreya-italique-500.woff2` : initiales des ronds ;
- `alegreya-italique-700.woff2` : initiales sur les curseurs ;
- `alegreya-sans-400.woff2` : texte courant ;
- `alegreya-sans-700.woff2` : boutons, position, heure ;
- `alegreya-sans-italique-400.woff2` : la raison devinée, seulement.

Les licences (OFL-alegreya.txt et OFL-alegreyasans.txt) sont à côté. Pour charger les polices, l'agent de fabrication reprend les six déclarations de police de `style.css` (lignes 17 à 22), en mode d'affichage bloquant, avec l'option qui interdit les faux gras et faux italiques (ligne 44). Il n'y a pas d'Alegreya romain normal : aucune autre graisse n'existe.

**Les glyphes absents.** D'après `/home/user/elenchos/jeu/public/polices/polices.json` (lignes 8 à 17), les polices du dépôt n'ont pas :
- le grec (donc pas ἔλεγχος) ;
- la flèche vers la droite → ;
- les signes ✓, ◎, ●, ○ et ▾ ;
- le trait d'union insécable (U+2011).

Ces signes se dessinent en formes simples, ou on s'en passe. Si le scénario veut le mot grec, une seule voie : Alegreya Sans complète depuis Google Fonts, pour ce mot seul, en vérifiant le rendu. Je ne recommande pas de le montrer.

Typographie française : espace fine insécable (U+202F) avant « ! ? ; : » et à l'intérieur des guillemets. Elle est présente dans les fichiers.

**Tailles hors du téléphone**, pour un cadre de 1080 × 1920 :

| Élément | Police | Taille / interligne | Couleur |
|---|---|---|---|
| Sous-titre principal | Alegreya 700 | 64 / 74 px, 2 lignes au plus, centré, environ 26 signes par ligne | Brou, ou lin du soir |
| Complément | Alegreya Sans 400 | 40 / 52 px | Étain, ou étain du soir |
| Plan plein (accroche, promesse) | Alegreya 700 | 80 / 92 px | Brou |
| Ligne sous le logo de fin | Alegreya Sans 400 | 40 px | Étain, ou étain du soir |

Pour la promesse, je propose : la première phrase en étain, la seconde en brou. La hiérarchie dit alors « pas ceci, mais cela », sans toucher aux mots (qui restent figés).

**Tailles dans le téléphone.** C'est environ le double de l'application, pour un écran de 672 px de large :

| Élément | Dans le jeu (`style.css`) | Dans la vidéo |
|---|---|---|
| Corps : lignes, options | 16 px (lignes 44, 106, 116) | 32 / 44 px, Alegreya Sans 400 |
| Petit texte | 13,6 px (ligne 104) | 28 px, étain, jamais pour une information clé |
| Étiquette en capitales | 11,8 px (ligne 99) | 24 px, interlettrage 0,06 em, étain, décor seulement |
| En-tête | 20,8 px (ligne 92) | 40 px, Alegreya 700 |
| Titre du texte | 20,8 px (ligne 100) | 44 / 52 px, Alegreya 700 |
| Phrase en grand (« C'était Hugo. ») | 28,8 px (ligne 108) | 60 / 68 px, Alegreya 700 |
| Très grand (« 2 sur 3 ») | 48 px (ligne 109) | 128 px, Alegreya 700, chiffres à chasse fixe |
| Position sur une carte | 14,7 px gras (ligne 139) | 30 px, Alegreya Sans 700 |
| Raison devinée | 13,6 px italique (ligne 140) | 28 px, Alegreya Sans italique 400 |
| Prénom sous un visage | 11,5 px (ligne 122) | 26 px |
| Bouton principal | 16 px gras, 48 de haut, rayon 12 (ligne 71) | 32 px gras, 96 de haut, rayon 24 |
| Heure de la barre d'état | — | 26 px, Alegreya Sans 700 |

**Minimums.** Sur un iPhone, la vidéo s'affiche à environ 0,36 fois sa taille. 32 px dans la vidéo font donc à peu près 11,5 points sur le téléphone, le minimum d'Apple. D'où :
- aucun texte sous 22 px, et seulement pour du décor ;
- tout texte à lire dans le téléphone : 30 px au moins ;
- hors du téléphone : 40 px au moins.

---

## 3. Le logo

**Les fichiers** (D-050, une seule paire de guillemets) :
- jour : `/home/user/elenchos/docs/identite/logo/svg/elenchos-logo-complet-jour.svg`, sur le lin ;
- soir : `/home/user/elenchos/docs/identite/logo/svg/elenchos-logo-complet-soir.svg`, sur `#1C1612`.

On n'utilise jamais les fichiers `…-deux-paires-…` : c'est l'option non retenue.

**Où et à quelle taille :**
- **Plan de fin, obligatoire.** Logo complet de 780 px de large, environ 114 px de haut (le dessin est 6,86 fois plus large que haut). Centre placé à 46 % de la hauteur, vers y = 880. Au moins 120 px de vide autour ; la règle demande 27 px pour le symbole et 43 px pour le mot. Si la vidéo finit le soir, version soir.
- **Ouverture, au choix d'UX.** Le même logo de jour à 780 px, ou le mot seul (`/home/user/elenchos/docs/identite/logo/svg/elenchos-mot-jour.svg`) à 360 px de large au-dessus de l'accroche.
- **Icône dans la notification de 18h.** `/home/user/elenchos/docs/identite/logo/svg/elenchos-icone-jour.svg` à 64 px, angles arrondis de 14 px, avec un filet de 2 px dans la couleur des filets pour que le lin ne se fonde pas dans la carte (`LISEZMOI.md`, ligne 59). Sous 48 px, prendre `elenchos-icone-petite-taille-jour.svg`.

**Le mouvement du logo :** un fondu avec une montée de 24 px, en 800 ms. Rien d'autre :
- on n'anime aucune partie seule ;
- on n'écarte pas les guillemets, même un instant ;
- le rond ne tourne pas ;
- on ne dessine pas le logo trait par trait (`LISEZMOI.md`, lignes 42 à 52).

**À ne pas faire :**
- un logo en filigrane dans un coin pendant toute la vidéo ;
- le symbole à côté d'un rond de visage : son rond d'encre se confond avec celui d'un proche (`LISEZMOI.md`, ligne 52) ;
- recomposer le mot avec une police : toujours partir des fichiers.

---

## 4. Le téléphone à l'écran

**Les trois options :**
- **(Recommandé) Un téléphone dessiné pour tous les moments de l'application, et des plans pleins pour les titres et le logo.** Une personne qui découvre comprend tout de suite que c'est une application de téléphone, et les sous-titres ont leur place au-dessus.
- **Tout en plein cadre.** On lit mieux, mais la vidéo se confond avec l'application, et les sous-titres doivent passer sur l'interface.
- **Un téléphone qui sort en bas du cadre.** Plus grand, mais on perd le bas de l'écran (le bouton principal, les onglets), qui montre le geste.

**Le cadre retenu :**
- **Corps** : 700 × 1440 px, centré (x de 190 à 890, y de 400 à 1840). Couleur brou `#2A211C`. Angles arrondis de 104 px.
- **Bordure** : 14 px. Elle laisse un écran de 672 × 1412 px, aux angles arrondis de 90 px.
- **Pastille du haut** : 196 × 56 px, brou, à 22 px du haut de l'écran. Elle suffit à dire « iPhone », ce qui est exact : le jeu est réservé à l'iPhone (D-054).
- **Pas de détail réaliste** : ni boutons sur les côtés, ni logo Apple, ni reflets.
- **Barre d'état** : l'heure seule, à gauche (Alegreya Sans 700, 26 px). Elle raconte la journée (08:10, puis 18:00), comme dans les maquettes.
- **Indicateur d'accueil** : en bas de l'écran, une barre de 200 × 8 px, brou à 30 %.
- **Ombre le jour** : deux couches, `0 2px 6px rgba(42,33,28,0.12)` et `0 36px 80px rgba(42,33,28,0.18)`.
- **Le soir** : le brou du corps disparaît sur le fond `#1C1612`. On ajoute un contour de 2 px dans la couleur des filets du soir, et l'ombre `0 36px 80px rgba(0,0,0,0.5)`.
- **Zone des sous-titres** : de y = 120 à y = 352, avec 64 px de marge de chaque côté. Tout ce qui compte reste entre y = 120 et y = 1800 : sur WhatsApp, les commandes se superposent en haut et en bas de la vidéo.

**L'intérieur de l'écran :**
- marges de 36 px, rythme vertical par multiples de 8 px ;
- cartes : fond blanc, rayon 28 px, double filet caramel de 12 px en haut, ombres `0 2px 4px` et `0 12px 30px` dans la couleur d'ombre du jour ;
- options : rayon 24 px, 84 px de haut, filet de 2 px ;
- ronds de visage : 84 px avec un double filet de 9 px, initiale à 36 px ; grand rond : 144 px, double filet de 12 px, initiale à 64 px ;
- rond de la révélation : 176 px, double filet de 15 px, « ? » et initiale à 80 px.

L'épaisseur des doubles filets doit être un multiple de 3 (9, 12 ou 15 px). Sinon, les deux traits sortent inégaux, et la compression de WhatsApp les efface.

**Ressembler aux maquettes sans les copier :**
- On garde l'ordre des éléments des écrans validés (`/home/user/elenchos/docs/maquettes/maquettes-finales.html` : 2.1, 2.3, 2.6, 2.7a…).
- On garde leurs phrases mot pour mot, et leurs prénoms et textes fictifs.
- On retire le secondaire (« Relire », la ligne de date) quand la place manque.
- On n'ajoute rien qui n'y figure pas : pas de bouton, de badge ni de couleur en plus.
- Un choix se marque comme dans le jeu : visage rempli en brou et initiale en lin ; option sur fond brou et texte en lin. Jamais par une couleur.

**Le toucher.** Un anneau de 3 px, brou à 55 % le jour, lin du soir à 60 % le soir. Il apparaît à 72 px de diamètre en 120 ms, puis se resserre à 56 px en s'effaçant, en 280 ms. L'état change au moment où l'anneau est au plus visible. Ni main, ni doigt, ni curseur de souris.

---

## 5. Mouvement

**Principes :**
- Une seule chose bouge à la fois. Le sous-titre entre d'abord ; le geste dans le téléphone suit 300 ms plus tard.
- Après chaque changement qui compte, on attend au moins 1,2 s.
- Rien ne bouge en boucle : pas de pulsation, pas de clignotement.
- Pas de rebond ni de dépassement.
- Aucun glissement de plus de 48 px.
- Pas de zoom au-delà de la taille réelle sur du texte. Si un détail doit se lire, on le remet en page en grand au lieu de l'agrandir.
- Temps de lecture d'un sous-titre : le plus grand de 1,5 s et du nombre de signes divisé par 15, plus 0,5 s. Par exemple, 42 signes donnent 3,3 s.

**Le vocabulaire :**

| Geste | Durée | Courbe | Usage |
|---|---|---|---|
| Entrée | 500 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Sous-titres, plans pleins : fondu et montée de 24 px ; décalage de 100 ms entre éléments d'un plan plein |
| Sortie | 300 ms | `cubic-bezier(0.55, 0, 1, 0.45)` | Fondu seul |
| Changement d'état | 200 ms | `cubic-bezier(0.65, 0, 0.35, 1)` | Position choisie, visage rempli |
| Passage d'écran | 450 ms | `cubic-bezier(0.65, 0, 0.35, 1)` | Le contenu se fond en glissant de 48 px vers la gauche ; le cadre du téléphone ne bouge pas |
| Défilement (une fois par écran au plus) | 700 ms | `cubic-bezier(0.65, 0, 0.35, 1)` | — |
| Entrée du téléphone (une fois) | 900 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Montée de 120 px et fondu |
| Sortie du téléphone (avant la fin) | 600 ms | Sortie | — |
| Le soir tombe (une fois) | 1 500 ms | `cubic-bezier(0.45, 0, 0.55, 1)` | Fond lin vers soir ; l'heure passe de 08:12 à 18:00 par un fondu de 200 ms |
| Logo | 800 ms | Entrée | — |

**La signature, une seule fois dans la vidéo : « la lampe s'allume, le rond se retourne ».** On compte le temps depuis le toucher (t) sur le message de 18h. Le message garde ses mots validés (D-014) : « 18h. Qui avait dit quoi ? La révélation d'hier t'attend, et la question d'aujourd'hui. »

1. De 0 à 0,35 s : l'anneau de toucher.
2. De 0,20 à 0,65 s : l'écran verrouillé fait place à la carte fermée (fondu de 450 ms) : le bandeau, la réponse, « Ton pari : Paul. » et le rond « ? ».
3. De 0,65 à 1,85 s : la lampe s'allume, avec la lueur du jeu (`style.css`, ligne 63), de 0 à 100 % en 1 200 ms, courbe `cubic-bezier(0.45, 0, 0.55, 1)`. Le rond est au centre de la lumière, à 42 % de la hauteur de l'écran, vers y = 1007.
4. De 1,85 à 2,45 s : rien ne bouge. C'est l'attente.
5. À 2,45 s : l'anneau de toucher sur le rond.
6. De 2,60 à 3,20 s : le rond se retourne sur son axe horizontal, dans le même sens que le jeu (`style.css`, ligne 185). Durée 600 ms au lieu de 450, parce que le spectateur ne touche pas lui-même. Courbe `cubic-bezier(0.65, 0, 0.35, 1)`, perspective d'environ 1 650 px (même rapport que les 600 px du jeu pour un rond de 64 px).
7. Vers 3,45 s : « C'était Hugo. » entre (fondu et montée de 16 px, 450 ms). Vers 3,80 s : « Ça alors ! » entre de la même façon.
8. Puis on tient au moins 2 s.

La lumière reste dans l'écran ; elle ne déborde pas autour du téléphone. Elle ne palpite pas. Elle s'éteint en 800 ms avant le plan de fin. Le rond se retourne deux fois au plus dans la vidéo, et seule la première fois est montrée en entier.

C'est le rond « ? » du jeu et des maquettes finales qui se retourne. Ce n'est pas le marque-place plié de la planche des univers.

---

## 6. Ce qu'il faut éviter

**Couleurs :**
- rouge, bleu (marine, roi, ciel), vert, orange vif, violet, rose ;
- une seconde teinte à côté du caramel ou du miel ; trois couleurs en rang (un drapeau) ;
- un fond miel plein ; une rangée de barres miel qui ressemblerait à un graphique de soirée électorale ;
- une couleur pour « juste » et « faux » : « Ça alors ! » et « Tu connais ton monde. » ont la même couleur ;
- une couleur pour une position ou pour une personne. L'information n'est jamais portée par la couleur seule.

**Symboles :**
- hémicycle, Palais Bourbon, Marianne, drapeau, cocarde (les doubles anneaux restent d'une seule couleur), urne, bulletin qui tombe dans une fente, « A voté », balance, écharpe tricolore ;
- les emblèmes de partis : rose, poing, flamme, tournesol, et la lettre grecque φ (symbole de La France insoumise). Donc aucune lettre grecque isolée en décor.

**Effets :**
- lueur ou halo ailleurs que la lampe, ou halo qui déborde du téléphone ;
- reflets d'objectif, particules, confettis ;
- zoom brusque, panoramique filé, transition floue, effet de panne, néon ;
- verre dépoli à la manière d'iOS 26, dégradé de fond, texture de bois ou de lin ;
- téléphone qui tourne ou penche, plusieurs téléphones, mains ;
- texte tapé lettre à lettre, horloge qui tourne, compteur qui défile.

**Contenu :**
- photos ou avatars de personnes : des initiales seulement ;
- une « famille-type » : on dessine une table, pas une famille ;
- de vrais députés ou de vrais groupes ;
- un texte du lot du jeu : seulement les textes fictifs des maquettes ;
- des points comparés entre proches, un classement ;
- la présidentielle, 2027, un candidat (D-076, lancement discret) ;
- le badge officiel de l'App Store tant que l'application n'y est pas ;
- des emoji ;
- une phrase validée reformulée : la promesse, le message de 18h, les verdicts.

**Typographie :**
- une autre police, de faux gras ou de faux italiques ;
- des titres en capitales ;
- un glyphe absent des fichiers (voir partie 2) ;
- le nom « Elenchos » recomposé avec une police.

---

## 7. Le rendu en MP4

**La capture :**
- 30 images par seconde exactement : l'image n tombe à n/30 s, et 60 s font 1 800 images.
- Fenêtre de 1080 × 1920. Mieux : la capturer en double définition (2160 × 3840), puis réduire au moment de l'encodage. Les doubles filets et le rond qui tourne s'en trouvent plus nets.
- Captures en PNG, jamais en JPEG.
- Navigateur lancé avec le profil de couleur sRGB forcé, le lissage des lettres sans calage, et les barres de défilement cachées.
- Playwright est déjà dans le dépôt (`/home/user/elenchos/jeu/node_modules/playwright-core`). Garder cette version.

**Les risques connus, et comment les éviter :**
1. **Polices pas encore chargées.** Les premières images partiraient en Georgia ou en Trebuchet. Il faut :
   - charger les six fichiers avant l'image 0, puis attendre que toutes les polices soient prêtes ;
   - vérifier chaque police une par une, et arrêter tout si l'une manque ;
   - faire afficher une fois, avant la capture, tous les textes de la vidéo, dans un bloc caché ;
   - contrôler par un script que chaque signe des textes est bien dans les fichiers (`polices.json`, ligne 8).
2. **Animations calées sur l'horloge réelle.** Cela donne des images saccadées ou différentes d'une capture à l'autre. Tout doit se calculer à partir du temps de l'image, sans horloge réelle. Il faut couper toutes les transitions CSS, dont celle du rond reprise du jeu (`style.css`, ligne 184). Aucun hasard.
3. **Flou.**
   - Ne jamais agrandir un texte par une transformation ; au repos, aucune transformation ne doit rester.
   - Positions finales en pixels entiers.
   - Pas de filtre de flou.
   - Attendre que les images SVG soient décodées avant l'image 0.
   - Cacher le curseur de saisie et les contours de sélection : le contour caramel du jeu (`style.css`, ligne 46) ne doit jamais apparaître.
4. **Bandes dans les dégradés.** Le halo de la lampe sur `#1C1612`, et les grandes ombres, font des anneaux en 8 bits, aggravés par la compression. Il faut :
   - pendant les scènes du soir, un grain fixe : la même image de bruit gris, sur tout le cadre, à 2 ou 3 % d'opacité, identique à chaque image ;
   - à l'encodage, une qualité élevée et un réglage qui ménage les zones sombres ;
   - un réglage vérifié sur une image test : le grain ne se voit pas, les anneaux disparaissent.
5. **Retournement en 3D.** Dans un navigateur sans écran, le dessin peut se tromper. Vérifier les images à 0°, 89°, 91° et 180° : à 91°, le « ? » ne doit pas apparaître à l'envers. Sinon, repli en 2D : le rond s'écrase en hauteur, son contenu change, puis il reprend sa hauteur. À l'œil, c'est presque identique.
6. **Couleurs décalées.** Encoder en H.264, en 4:2:0 sur 8 bits, avec la conversion et les marques de couleur BT.709. Taux d'images constant, réglage pour une lecture immédiate. Contrôle : sur une image décodée du MP4, le lin doit donner environ (242, 238, 232) et le soir environ (28, 22, 18), à 3 près.

---

## Décisions antérieures touchées

Aucune n'est modifiée.

La charte s'appuie sur :
- l'univers La Tablée, ses trois règles et sa palette (D-012) ;
- les maquettes et les phrases validées (D-014) ;
- la promesse figée (D-002) ;
- le logo à une seule paire de guillemets (D-050), avec son `LISEZMOI.md` ;
- le jeu réservé à l'iPhone (D-054) ;
- le lancement discret (D-076, point 2).

Trois réglages sont propres à la vidéo et ne changent rien au jeu : le fond de la vidéo qui passe du lin au soir, des tailles environ doublées, et un retournement en 600 ms au lieu de 450.

Une incohérence à signaler à Cohérence : l'en-tête de `LISEZMOI.md` dit encore « Dessin final proposé, à valider par le porteur ». Or D-050 l'a validé.

---

## 8. Limites et doutes

1. **Je n'ai rien vu.** Toutes les valeurs sont calculées, aucune n'a été regardée. Il faut faire relire des images clés en PNG : l'ouverture, chaque moment tenu, le rond à mi-retournement. Je peux les lire si on me les donne.
2. **WhatsApp recompresse les vidéos.** Le texte à 30 px et les doubles filets peuvent s'y brouiller. À tester : le porteur s'envoie la vidéo à lui-même sur son iPhone, avant de l'envoyer à sa famille, en qualité « HD » ou en fichier. Les limites de taille de WhatsApp sont à vérifier.
3. **La neutralité de la palette n'a jamais été testée hors de l'équipe.** Le miel peut rappeler le jaune d'une coalition sur les graphiques électoraux. Et la famille des bruns porte, en France, la « peste brune ». C'est atténué : le brou se lit comme un noir chaud, le caramel ne sert qu'en filets. Cette vidéo sera le premier regard extérieur sur la palette.
4. **Le risque « vieillot » pour les 15-25 ans (D-012).** Un rythme calme peut l'aggraver.
5. **Le portrait n'est pas dans la première version (D-075).** Si le scénario montre des curseurs, il faut le dire, ou s'en tenir à l'esquisse de l'entrée. C'est à UX de trancher.
6. **Un proche sur Android ne pourra pas jouer (D-054).** Le téléphone dessiné se lit comme un iPhone. Le plan de fin pourrait le dire ; c'est à UX de trancher.
7. **Le grain fixe peut ne pas survivre** à la recompression de WhatsApp.

**Questions à poser à la famille**, côté visuel :
- En une phrase, à quoi sert l'application ?
- Une couleur ou une image vous a-t-elle fait penser à un parti ?
- Un texte était-il trop petit ou trop rapide ?
- Pour les plus jeunes : est-ce que ça fait « vieux » ?
