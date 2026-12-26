<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo en 40 secondes : trois directions artistiques, l'avis de la Direction artistique

Lu : ma définition, `CLAUDE.md` et `docs/vision.md` en entier. Dans `docs/decisions.md` : D-001 à D-019, D-084 à D-094, D-128 à D-148, et les extraits de D-047, D-049, D-050, D-063, D-076, D-098 et D-103. Dans `docs/projet.md` : §1, §2, §3 et §9. J'ai lu aussi `video-lumen.md`, `message-video-barre-3.md`, `video-grecque.md`, `video-loyers-fiche.md`, `histoire-du-nom.md` et `docs/identite/logo/LISEZMOI.md`. Dans `docs/etape-6/rapports/` : mes quatre rapports `video-grecque-da.md`, `video-musique-tensions-da.md`, `video-nom-grec-da.md` et `video-barre-3-da.md`, plus `video-barre-3-refaite.md`. Dans `jeu/` : `scenario.js` (lignes 1-240), `polices.json`, les couleurs de `jeu/public/style.css` et les deux dossiers de polices.

Non lus, pour tenir le délai : `docs/produit.md` et le reste du journal. Rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.

## Ce qui vaut pour les trois directions

- **Les mots ne changent pas.** Ce sont ceux de `scenario.js`, de l'application et des décisions, typographiés comme la 1.0 (espace fine avant « ? » et « ! »). Le récit de Game design choisira lesquels restent. Les images clés ci-dessous prennent les mots actuels.
- **Les mentions restent dans les trois directions :**
  - la source du vote sur les plans du texte : « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 » / « Source : Assemblée nationale » ;
  - la ligne de l'écran réel, « Un vrai texte de l'Assemblée nationale · auteur masqué » ;
  - la légende « Chaque jour, / une proposition de loi. » ;
  - l'étiquette « Proches et réponses inventés. », de la première réponse de « Toi » jusqu'à la dernière réponse inventée à l'écran.
- **La fin reste celle qui est décidée :** le logo complet du soir, puis ἔλεγχος, puis « Mettre à l'épreuve / ce qu'on croit savoir. », puis « Fait pour l'iPhone. ».
  - Les mesures validées restent : le logo de x 150 à 930 et de y 700 à 814 ; ἔλεγχος en Alegreya 700, 64/74 px, en étain du soir #B8ACA2, de y 910 à 984 ; le sens en Alegreya Sans 400, 48/60 px, en lin du soir #F2ECE3.
  - Le logo vient toujours des fichiers maîtres, jamais d'une police.
- **Les zones sûres** (cadre de 1080 × 1920) :
  - textes entre y 120 et y 1720, car les commandes de la messagerie commencent vers y 1800 ;
  - marges de x 96 à 984 ;
  - aucun texte sous 30 px.
- **Aucune couleur de camp.**
  - Il n'y a qu'une teinte dans les trois : l'ocre et le miel du jeu, avec ses cinq nuances pour la barre si Game design la garde.
  - Pas de rouge, de rose, de bleu, de vert, d'orange vif ni de violet.
  - Jamais deux aplats égaux qui formeraient un drapeau. Par exemple, une moitié noire et une moitié jaune rappellent un drapeau militant.
- **Ce qui est exclu partout :** l'amphore (elle appartient à l'écran du soir du jeu, et la vidéo ne la montre pas), une urne, un hémicycle, une colonne, le Colisée, un dieu, Marianne, un drapeau.
- **Les proches restent des initiales**, jamais un visage.
- **Aucune dépense.** Polices sous licence libre, images du domaine public ou sous licence libre.

---

## A. Le Banquet (la Grèce antique)

### 1. L'idée
La table devient une coupe grecque. Le jour se dessine comme un vase à figures noires, le soir de 18h comme un vase à figures rouges.

- **Ce que cela fait ressentir :** une conversation du soir entre amis, un peu mystérieuse, lettrée sans être scolaire.
- **Ce qu'elle sacrifie :** la vitesse et l'humour. C'est la plus lente et la plus sérieuse des trois.

### 2. Pourquoi elle va avec le jeu
- **L'examen de Socrate ne se passe pas sur la place publique.** Chez Platon, dans le *Banquet*, des amis dînent ensemble et Socrate les questionne. C'est exactement « ton cercle ».
- **La coupe du banquet est ronde.** Les convives se la passaient de main en main. Le cercle des proches s'assoit sur son bord, comme autour de la table de La Tablée.
- **18h, c'est l'inversion des figures.** Vers 530 avant notre ère, les potiers d'Athènes ont inversé leur technique.
  - Avant : des figures noires sur l'argile.
  - Après : des figures couleur d'argile sur fond noir.
  - L'application fait déjà ce passage du jour au soir : encre brune sur lin le jour, miel sur brun presque noir le soir. La vidéo le montre comme un geste grec, et le mot ἔλεγχος de la fin devient une réponse, pas une surprise.
- **Ce qui la distingue de la tentative du 22 décembre :**
  - **La musique :** une flûte seule, sans pulsation ni percussion, au lieu d'« Epic ». C'est la voix unique de celui qui questionne, le contraire d'Age of Empires.
  - **La place du grec :** il donne la grammaire de toute la vidéo (matière, couleurs, passage au soir), au lieu d'une frise ajoutée sous une vidéo restée la même.
  - **Les images :** de vraies coupes antiques photographiées, au lieu d'un ornement dessiné.
  - **Le motif :** aucune frise à méandres. Elle risquait de faire restaurant, et un méandre est l'emblème d'un parti néonazi grec.
  - **Le thème :** le banquet entre amis, au lieu de la démocratie (agora, forum), qui aurait fait de l'institution le sujet.

### 3. Le regard
- **Palette** (contrastes calculés) :

| Rôle | Nom | Code | Contraste |
|---|---|---|---|
| Fond du jour | Argile | #EAC48C | — |
| Texte du jour, fond du soir | Vernis | #17120E | 11,3:1 sur argile |
| Petit texte du jour | Vernis doux | #4A3A2C | 6,6:1 sur argile |
| Accent du soir | Miel du jeu | #E9B45A | 9,9:1 sur vernis |
| Texte du soir | Lin du soir | #F2ECE3 | plus de 15:1 sur vernis |
| Petit texte du soir | Étain du soir | #B8ACA2 | 8,3:1 sur vernis |
| Fond de la fin | Soir du jeu | #1C1612 | celui du logo du soir |

  - **La teinte de l'argile.** Une vraie coupe attique tire vers l'orange-rouge. Ici, on la ramène à l'ocre du jeu, parce que l'orange est, à notre connaissance, la couleur du MoDem (groupe Les Démocrates). « Figure rouge » reste un mot de l'équipe, jamais un mot ni une couleur à l'écran.
- **Typographie :** celle de l'application, Alegreya et Alegreya Sans (licence libre OFL, déjà dans `jeu/public/polices/`). ἔλεγχος vient du fichier déjà prêt, `jeu/outils/video/polices/alegreya-700-grec.ttf`.
  - Échelle : légendes 64/74 px (Alegreya 700) ; texte des cartes 36 à 48 px (Alegreya Sans) ; mentions 30/38 px ; initiales 64 à 160 px (Alegreya italique 500).
  - Option écartée : GFS Didot pour le grec. Elle est plus « livre grec », mais elle casserait la rime avec le logo.
- **Textures :**
  - aucun grain, car la messagerie le détruit ;
  - le vernis noir attique est brillant : un léger halo au centre (dégradé rond de #221A14 vers #17120E) ;
  - deux filets horizontaux de vernis (8 px, puis 2 px, avec 8 px d'écart), comme les bandes peintes sous la frise d'un vase. Ils sont le seul ornement.
- **Images.** Trois photos au plus, toutes en deux couleurs (vernis → argile). Le passage en deux couleurs se fait une fois sur le fichier, pas au rendu. Une coupe photographiée sur fond clair et uni n'a pas besoin d'être détourée : le fond devient argile.
  - (a) Une coupe à vernis noir (*kylix*) vue de dessus, avec ses deux anses. Son médaillon central est uni ou décoré de palmettes, sans personnage. Elle sert de « table ».
  - (b) Une coupe à figures rouges vue de dessus, à un seul personnage (un musicien, par exemple). Elle paraît 2 s au début, pas plus.
  - (c) En réserve : une coupe à vernis noir vue de profil.
  - **Sources sûres (CC0, domaine public) :**
    - The Met, Open Access, département « Greek and Roman Art », recherche « kylix » ;
    - The Walters Art Museum ;
    - Cleveland Museum of Art, Open Access ;
    - Art Institute of Chicago (œuvres du domaine public).
  - **Sur Wikimedia Commons :** « Kylikes in the Louvre ». Beaucoup de photos y sont versées au domaine public par leurs auteurs (Jastrow, Bibi Saint-Pol), mais la licence est à vérifier fichier par fichier.
  - **Exclu :** le British Museum (licence non commerciale) et la photothèque du Louvre (droits réservés).
  - **Ce qu'on refuse sur les images :** dieux, guerriers, scènes érotiques, inscriptions lisibles, amphores. Jamais une figure antique à côté d'une initiale : elle ne représente aucun proche.
- **Mouvement et rythme :**
  - lents, sur le souffle de la flûte ;
  - un changement de plan à chaque respiration du morceau, avec des fondus par le vernis (250 à 400 ms) ;
  - la coupe (a) tourne sur elle-même, 6° en 4 s. Vue de dessus, elle est ronde, donc la rotation est crédible ;
  - léger rapprochement (2 % par seconde) ;
  - à 18h, l'inversion : le fond passe de l'argile au vernis en 1,0 s, pendant que les textes passent du vernis au lin et au miel ;
  - le retournement de la carte reste celui du jeu (19 images).

### 4. La musique
- **L'humeur :** une voix seule, modale, nocturne, avec des silences naturels. Le silence avant 18h n'a pas à être fabriqué.
- **Les instruments :** flûte seule, ou harpe ou lyre seule.
- **Cibles pour l'agent qui cherche les enregistrements :**
  1. **Debussy, *Syrinx*, L. 129 (1913), flûte seule, 2 min 30 à 3 min.** Debussy est mort en 1918. C'est la flûte de Pan, dans un mythe grec. À chercher : Musopen (domaine public ou CC0), Wikimedia Commons, IMSLP (onglet des enregistrements). Ma recommandation.
  2. **L'*Épitaphe de Seikilos* (Ier siècle), version instrumentale à la lyre ou à la harpe.** C'est la plus ancienne chanson complète connue, en grec. Elle dure à peu près une minute : à boucler, ou à garder pour la fin seulement. À chercher : Wikimedia Commons, licence à vérifier.
  3. **Satie, *Gymnopédie* n° 3 (1888), piano.** Le titre vient d'une fête de danse de la Grèce antique. À chercher : Musopen. Je prends la n° 3, et non la n° 1, entendue partout. Satie figure sur ma propre liste des « airs connus » à écarter (règle 1.2, maintenue par D-090 point 2) : la lever pour ce morceau serait un choix à dire au porteur.
  - **En réserve :** Gluck, « Danse des esprits bienheureux » (*Orphée et Eurydice*, 1774), flûte et cordes. Elle est belle, mais c'est la danse des morts aux Champs-Élysées : risque de mélancolie.

### 5. La place de l'application
- **Les écrans sont les vrais écrans, sans retouche,** dans le téléphone : le texte du jour, la réponse, Deviner.
- **Compatible avec l'application telle qu'elle est.** Les couleurs sont les siennes, le passage du jour au soir est le sien.
- Aucune évolution de l'application n'est nécessaire, ni avant ni après la sortie.

### 6. Les risques
- **Le musée, le documentaire, le cours d'histoire.** C'est aussi le risque « vieillot » de La Tablée, plus fort chez les 15-25 ans.
- **Le restaurant grec**, si l'argile tire vers le doré.
- **Des visages antiques** à l'écran, même petits.
- **Le banquet évoque le vin.** On ne le nomme ni ne le montre : on ne montre qu'une coupe.
- **La lisibilité.** Une photo en deux couleurs peut s'empâter après la messagerie. Contrôle : les deux anses doivent rester lisibles à bout de bras.
- **Syrinx peut paraître triste ou sensuelle** à certains.

### 7. Les quatre images clés
**A1 — Le texte du jour (jour, « figure noire »)**
- Fond argile #EAC48C, avec un vignetage rond jusqu'à #E2B97C dans les coins.
- y 120–196 : « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 » / « Source : Assemblée nationale ». Alegreya Sans 400, 30/38 px, vernis doux #4A3A2C, centré.
- y 236–384 : « Chaque jour, / une proposition de loi. ». Alegreya 700, 64/74 px, vernis #17120E, centré.
- Téléphone : corps vernis #17120E, 640 px de large (x 220–860), de y 440 à 1610, coins de 96 px. Il contient l'écran réel « 1-repondre » de la 1.0, couleurs du jour. Le titre « Prolonger de deux ans l'encadrement des loyers » est lisible ; les trois lignes sont là, à leur taille réelle.
- y 1650 et 1666 : deux filets vernis, de x 156 à 924, de 8 px puis 2 px.

**A2 — Deviner (jour)**
- Fond argile.
- Au centre, la photo (a) : la coupe à vernis noir vue de dessus, 880 px de diamètre, centrée en (540 ; 1060). Son intérieur noir forme la table.
- Sur la coupe, la carte du jeu : blanc #FFFFFF, double filet caramel #8A5714, 640 × 300 px, centrée en (540 ; 1060). Dessus :
  - « Très favorable », Alegreya Sans 700, 48 px, brou #2A211C ;
  - « Mieux vaut deux ans de plus qu'un arrêt sec, sans transition. », Alegreya Sans italique 400, 36/46 px.
- Sur le bord de la coupe, trois ronds de 132 px, fond lin #F2EEE8 et filet brou de 3 px, avec les initiales en Alegreya italique 500, 64 px :
  - M en (120 ; 1060) ;
  - H en (540 ; 580), entouré d'un anneau caramel de 8 px (le choix) ;
  - I en (960 ; 1060).
- y 236–310 : « « Hugo, sûrement. » », Alegreya 700, 64/74 px, vernis, centré. Avant, au même endroit : « Le lendemain, tu devines / qui a dit quoi. ».
- y 1660–1698 : « Proches et réponses inventés. », Alegreya Sans 400, 30 px, #4A3A2C, centré.

**A3 — 18h (soir, « figure rouge »)**
- Fond vernis #17120E. Halo rond depuis le centre de la coupe : miel à 22 % au centre, transparent à 520 px.
- La photo (a) est assombrie à 35 % sous le vernis. Son bord est redessiné par un anneau miel #E9B45A de 6 px, de 880 px de diamètre.
- y 236–384 : « À 18h, le cercle découvre / qui avait dit quoi. ». Alegreya 700, 64/74 px, lin du soir #F2ECE3.
- Au centre, la carte retournée : un rond de 300 px, fond noyer #29211B, anneau miel de 4 px, et « I » en Alegreya italique 500, 160 px, lin du soir.
- y 1300–1384 : « C'était Inès. », Alegreya 700, 72/84 px, lin du soir.
- y 1410–1476 : « Ça alors ! », Alegreya 700, 56 px, miel.
- M, H et I sur le bord de la coupe, en anneaux d'étain du soir #B8ACA2 ; celui de I est en miel. Aucun trait barré : une surprise n'est pas une erreur.
- y 1660 : l'étiquette en étain du soir #B8ACA2.

**A4 — La fin**
- Fond #1C1612.
- Aux places validées : le logo complet du soir, ἔλεGχος, puis le sens et « Fait pour l'iPhone. » comme aujourd'hui.
- Seul ajout : les deux filets du vase, en miel #E9B45A, à y 1600 (6 px) et y 1612 (2 px), de x 156 à 924.
- Aucune image antique sur ce plan : le mot grec suffit.

*(Dans A4, lire ἔλεγχος : le G latin est une faute de saisie.)*

---

## B. Les Petits Papiers

### 1. L'idée
C'est le jeu des petits papiers que toutes les familles connaissent, en version quotidienne, avec un vrai texte.

- **Ce que cela fait ressentir :** la complicité d'une soirée en famille, la malice, la chaleur.
- **Ce qu'elle sacrifie :** le grec et le prestige du nom. ἔλεγχος n'y arrive qu'à la fin, sans préparation.

### 2. Pourquoi elle va avec le jeu
- **C'est la mécanique du jeu, sans écran.** Chacun répond sur un papier plié, on mélange, puis on devine qui a écrit quoi. Un proche comprend en une seconde : « c'est les petits papiers, mais chaque jour ».
- **Le vrai texte de l'Assemblée** est la question posée à tous.
- **18h devient la lumière du soir** sur la feuille : les ombres s'allongent, et les papiers se retournent.
- **L'examen de Socrate y est en creux :** ta supposition est écrite au crayon, et elle se vérifie à 18h.
- **Une règle de sens :**
  - les réponses des proches sont imprimées, toutes pareilles, sans nom ;
  - seule ta supposition est manuscrite.
  - Ainsi la vidéo ne laisse pas croire qu'on reconnaît une écriture : dans le jeu, on choisit une réponse, on ne l'écrit pas.

### 3. Le regard
- **Palette :**

| Rôle | Nom | Code | Contraste |
|---|---|---|---|
| Fond | Papier | #F4F2ED | — |
| Fond à 18h | Papier du soir | #EFE6D6 | — |
| Papiers, jetons | Blanc | #FFFFFF | — |
| Texte | Graphite | #33302C | 11,7:1 sur papier ; 10,6:1 sur papier du soir |
| Petit texte | Graphite clair | #5F5B55 | 6,0:1 sur papier ; 5,4:1 sur papier du soir |
| Ta voix (« Ça alors ! ») | Caramel du jeu | #8A5714 | 5,4:1 sur papier ; 4,9:1 sur papier du soir |
| Objet seulement, jamais du texte | Miel du jeu (le crayon) | #E9B45A | 1,7:1 |
| Fin | Soir du jeu | #1C1612 | — |

  - Le gris, le blanc et l'ocre n'appartiennent à aucun camp.
  - Le crayon miel est un ocre chaud, loin du jaune fluo des gilets jaunes. Aucun autre jaune n'apparaît.
- **Typographie :**
  - légendes et papiers imprimés en Alegreya Sans 700 et 400 (déjà dans le dépôt) ;
  - la supposition et « Ça alors ! » en Caveat 700 (licence libre OFL, Google Fonts), à ajouter au dossier de la vidéo, gratuitement ;
  - échelle : légendes 64/76 px ; papiers 40 px, raisons 30/40 px ; écriture 72 à 84 px ; mentions 30/38 px ;
  - ἔλεγχος en Alegreya 700, à la fin, comme validé.
- **Textures et ombres :**
  - un papier à dessin à 6 % d'intensité, pris chez ambientCG (textures CC0) ;
  - c'est la seule direction avec de vraies ombres portées : les papiers ont une épaisseur ;
  - aucune image de musée : tout se dessine en CSS (papiers pliés avec leur pli, jetons ronds, crayon à facettes).
- **Mouvement et rythme :**
  - sur la pulsation de la musique, coupes franches ;
  - un papier se plie en 360 ms (le pliage actuel de la vidéo) ;
  - les papiers glissent et se mélangent à la main (deux coupes de 400 ms, comme aujourd'hui) ;
  - à 18h, les ombres passent en 1,0 s d'un décalage de (0 ; 6 px) à (−48 ; 24 px), comme un soleil bas, et un voile miel à 18 % entre par le coin haut droit ;
  - le papier se retourne (rotation de 180°, 19 images).

### 4. La musique
- **L'humeur :** légère, complice, malicieuse, avec une pulsation.
- **Les instruments :** piano à quatre mains, c'est-à-dire deux personnes au même clavier.
- **Cibles :**
  1. **Bizet, *Jeux d'enfants*, op. 22 (1871), piano à quatre mains : n° 9, « Colin-maillard ».** C'est un jeu où l'on devine qui l'on a attrapé. Je crois qu'il a pour sous-titre « Nocturne », un morceau du soir ; à vérifier. Bizet est mort en 1875. À chercher : Musopen, IMSLP. Ma recommandation.
  2. **Bizet, même recueil, n° 8, « Les Quatre Coins ».** Des enfants changent de place ; il rime avec le mélange des cartes.
  3. **Schumann, *Scènes d'enfants*, op. 15, n° 3, « Hasche-Mann » (colin-maillard), piano.** Une trentaine de secondes, vif. Seulement pour un passage, pas pour toute la vidéo.
  - **Écarté :** Mozart, Variations sur « Ah ! vous dirai-je, maman », K. 265. L'idée d'un thème et de ses variations est belle, mais l'air est enfantin et trop connu (ma règle 1.2).

### 5. La place de l'application
- Les vrais écrans paraissent dans un téléphone posé à plat sur la feuille (A1 de cette direction).
- Hors du téléphone, les cartes du jeu deviennent des papiers : c'est stylisé.
- **Compatible avec l'application telle qu'elle est.** Après la sortie, un proche pourrait s'étonner de ne pas trouver de papier dans le jeu : un écart de ton, pas un mensonge. Aucune évolution de l'application n'est nécessaire.

### 6. Les risques
- **L'urne. C'est le plus grave.** Des papiers pliés et anonymes qu'on jette dans un récipient, c'est un bulletin de vote. D'où ma règle : aucun récipient, ni bol ni chapeau. Les papiers restent sur la table et se mélangent à la main. À tester tout de même.
- **Enfantin, ou scolaire.** Un crayon et une « épreuve » évoquent le bac : le crayon disparaît avant la fin.
- **L'écriture manuscrite peut faire bon marché.**
- **La texture de papier peut faire des bandes** après la messagerie.
- **La parenté avec La Tablée :** c'est la plus proche de l'univers actuel.

### 7. Les quatre images clés
**B1 — Le texte du jour**
- Fond papier #F4F2ED, avec sa texture.
- y 120–196 : la source du vote, Alegreya Sans 400, 30/38 px, #5F5B55, centrée.
- y 236–388 : « Chaque jour, / une proposition de loi. ». Alegreya Sans 700, 64/76 px, graphite #33302C.
- Le téléphone posé à plat, tourné de −4°, 600 px de large, centré en (540 ; 1080), avec une ombre de 0 12 px 28 px en graphite à 22 %. Il contient l'écran réel « 1-repondre ».
- Le crayon miel #E9B45A, mine graphite, en diagonale à 28°, en bas à droite, à moitié hors du cadre (x 760–1140, y 1540–1640).

**B2 — Deviner**
- Fond papier.
- Au centre, en (540 ; 1060), un papier déplié : blanc, 680 × 300 px, tourné de −3°, avec un pli central d'1 px #E3DFD8 et une ombre portée. Dessus :
  - « Très favorable », Alegreya Sans 700, 44 px, graphite ;
  - « Mieux vaut deux ans de plus qu'un arrêt sec, sans transition. », Alegreya Sans italique 400, 30/40 px.
- Deux papiers encore pliés (300 × 120 px, tournés de 8° et −11°) en (300 ; 1400) et (800 ; 1380).
- Trois jetons ronds blancs de 132 px, avec une ombre, et les initiales en Alegreya italique 500, 64 px, graphite : M en (140 ; 1060), H en (540 ; 600), I en (940 ; 1060).
- Autour de H, un cercle tracé au crayon : une ellipse irrégulière de 4 px, en graphite.
- y 420–500 : « Hugo, sûrement. », en Caveat 700, 84 px, graphite, tourné de −3°.
- y 236–388 : la légende « Le lendemain, tu devines / qui a dit quoi. ».
- y 1660 : « Proches et réponses inventés. », Alegreya Sans 400, 30 px, #5F5B55.

**B3 — 18h**
- Fond papier du soir #EFE6D6, voile miel à 18 % depuis le coin haut droit, ombres longues de (−48 ; 24 px).
- y 236–388 : « À 18h, le cercle découvre / qui avait dit quoi. ».
- Le papier central s'est retourné. Son dos montre un rond de 200 px, filet graphite de 3 px, avec « I » en Alegreya italique 500, 120 px.
- y 1300–1384 : « C'était Inès. », Alegreya Sans 700, 72/84 px, graphite.
- y 1410–1490 : « Ça alors ! », en Caveat 700, 72 px, caramel #8A5714.
- Un second cercle au crayon entoure maintenant I. Celui de H reste : rien n'est barré.
- y 1660 : l'étiquette.

**B4 — La fin**
- La nuit est tombée : fond #1C1612, texture de papier à 4 %.
- Le logo du soir, ἔλεγχος, le sens et « Fait pour l'iPhone. », aux places validées.
- Aucun crayon, aucun papier.
- C'est ce passage à la nuit qui garde le « logo complet du soir ». Finir sur le papier clair demanderait le logo du jour, et changerait la décision sur la fin (D-086 point 1).

---

## C. Contrepoint

### 1. L'idée
Une question, des réponses : la vidéo est montée sur une fugue de Bach, où chaque proche entre comme une voix.

- **Ce que cela fait ressentir :** de l'esprit, de la vivacité, de la netteté. C'est un jeu d'intelligence, et un film d'aujourd'hui.
- **Ce qu'elle sacrifie :** la chaleur et la matière. Il n'y a ni table, ni objet, ni image.

### 2. Pourquoi elle va avec le jeu
- **Dans une fugue, une première voix expose le « sujet », puis les autres entrent tour à tour.** Leur entrée s'appelle « la réponse ». C'est le jeu, mot pour mot : un vrai texte, ta réponse, puis celles de tes proches.
- **Aucune voix ne s'oppose à une autre :** elles forment un tout. C'est le contraire d'une mise en scène du désaccord, qui est interdite.
- **18h, c'est la cadence finale,** quand toutes les voix se retrouvent.
- **L'examen de Socrate,** c'est l'écoute des voix l'une après l'autre.
- **C'est aussi la direction qui laisse le plus de place à l'application.**

### 3. Le regard
- **Palette :**

| Rôle | Nom | Code | Contraste |
|---|---|---|---|
| Fond | Blanc | #FAF9F6 | — |
| Texte | Encre | #111110 | 17,9:1 |
| Petit texte | Gris | #5F5C57 | 6,3:1 |
| Accent texte | Caramel du jeu | #8A5714 | 5,8:1 |
| Fond de 18h | Nuit | #121110 | — |
| Accent du soir | Miel du jeu | #E9B45A | 10:1 sur la nuit |
| Texte du soir | Lin du soir | #F2ECE3 | plus de 15:1 |
| Petit texte du soir | Étain du soir | #B8ACA2 | environ 8,5:1 |

  - Les voix sont des lignes, pas des couleurs : aucune couleur par proche ni par position.
  - Si Game design garde la barre, elle passe sur le fond de nuit, comme dans le jeu. Sur le blanc, la nuance la plus claire ne se verrait pas.
- **Typographie :**
  - Alegreya Sans 800 et 900 (licence libre OFL, même famille que le jeu, à ajouter depuis Google Fonts) pour les grands mots ;
  - Alegreya Sans 400 et 700 (déjà dans le dépôt) pour le reste ;
  - ἔλεγχος en Alegreya 700, pour la rime avec le logo ;
  - échelle : grands mots 110 à 140 px ; légendes 64 à 72 px ; texte des cartes 36 à 48 px ; mentions 30/38 px ;
  - toujours en minuscules et sans capitales d'affiche : ça éloigne l'air de tract.
- **Textures :** aucune. Le seul motif est le filet du jeu, devenu « ligne de voix » : un trait horizontal sans graduation ni repère, qui porte une personne, jamais une position.
- **Images :** aucune.
- **Mouvement et rythme :**
  - calé sur les entrées des voix, au temps près ;
  - les mots glissent de 24 px en 300 ms ;
  - coupes sèches, avec un fondu croisé de 30 à 80 ms ;
  - à 18h, le fond passe au noir en 0,8 s ;
  - le retournement reste celui du jeu (19 images).

### 4. La musique
- **L'humeur :** claire, curieuse, articulée, sans pathos.
- **L'instrument :** piano seul.
- **Cibles** (Bach est mort en 1750 ; les enregistrements de Kimiko Ishizaka sont versés au domaine public, CC0, à notre connaissance ; à confirmer sur la page de chaque fichier) :
  1. **Bach, *Le Clavier bien tempéré*, livre I, fugue n° 2 en ut mineur, BWV 847, à trois voix,** dans « The Open Well-Tempered Clavier ». Trois voix pour les trois proches de la vidéo. Le thème est vif. Elle finit, je crois, sur un accord majeur, une éclaircie qui irait avec « Ça alors ! » : à vérifier à l'écoute. Ma recommandation.
  2. **Bach, même livre, fugue n° 1 en ut majeur, BWV 846, à quatre voix,** même enregistrement. Quatre voix pour « Toi » et trois proches. Plus calme.
  3. **Bach, *Variations Goldberg*, l'aria ou la variation 3 (un canon : une voix répète l'autre),** dans « Open Goldberg Variations » (Ishizaka, CC0).

### 5. La place de l'application
- La plus grande des trois : les vrais écrans, à plat et nets, dans le téléphone.
- Les grands mots restent dans la famille de police du jeu.
- **Compatible avec l'application telle qu'elle est.** Aucune évolution n'est nécessaire.
- C'est aussi la base la plus naturelle pour une future vidéo publique, ou pour l'aperçu vidéo de la fiche App Store. Apple y demande, à notre connaissance, surtout des images de l'application elle-même.

### 6. Les risques
- **Froide, intellectuelle.** Bach peut évoquer l'église ou le conservatoire.
- **Le « film explicatif » en typographie animée,** un format très courant.
- **Des mots noirs en gras sur fond blanc peuvent faire tract ou affiche de campagne,** surtout s'ils sortaient de la famille. D'où les minuscules, la police humaniste, l'ocre et non le rouge.
- **Des lignes empilées peuvent se lire comme un graphique d'opinions.** D'où la règle : une ligne porte une personne, jamais une graduation.

### 7. Les quatre images clés
**C1 — Le texte du jour**
- Fond blanc #FAF9F6.
- y 120–196 : la source du vote, Alegreya Sans 400, 30/38 px, #5F5C57, alignée à gauche sur x 96.
- y 236–596 : « Chaque jour, » puis « une proposition / de loi. ». Alegreya Sans 900, 120/120 px, encre #111110, aligné à gauche sur x 96.
- y 640 : une ligne de voix de 4 px, en encre, de x 96 à 984.
- Le téléphone droit, 560 px de large (x 260–820), de y 700 à 1720, avec l'écran réel « 1-repondre ».

**C2 — Deviner**
- Fond blanc.
- y 200–360 : « Le lendemain, tu devines / qui a dit quoi. ». Alegreya Sans 800, 72/80 px, aligné à gauche.
- y 420–680 : la carte du jeu, 760 × 260 px, blanche, double filet caramel. Dessus :
  - « Très favorable », Alegreya Sans 700, 48 px ;
  - la raison d'Inès, Alegreya Sans italique 400, 36/46 px.
- Trois lignes de voix de 2 px, #CFCBC4, de x 240 à 984, à y 860, 1100 et 1340. Chaque ligne commence par un rond de 120 px (x 96–216), anneau encre de 3 px, initiale en Alegreya italique 500, 60 px : M, H, I.
- La ligne de H passe à 6 px, en encre, et son rond reçoit un anneau caramel de 8 px.
- y 1070–1130 : « « Hugo, sûrement. » », Alegreya Sans 700, 56 px, aligné à droite sur x 984.
- y 1660 : « Proches et réponses inventés. », Alegreya Sans 400, 30 px, #5F5C57.

**C3 — 18h**
- Fond de nuit #121110.
- y 200–344 : « À 18h, le cercle découvre / qui avait dit quoi. ». Alegreya Sans 800, 64/72 px, lin du soir #F2ECE3.
- Les trois lignes en étain du soir #B8ACA2, 2 px.
- Sur la ligne de I, la carte retournée : un rond de 200 px, anneau miel de 6 px, « I » en Alegreya italique 500, 110 px, lin du soir.
- À droite du rond, à partir de x 340 :
  - y 1180–1280 : « C'était Inès. », Alegreya Sans 900, 96/100 px, lin du soir ;
  - y 1300–1370 : « Ça alors ! », Alegreya Sans 700, 60 px, miel.
- La ligne de H reprend son trait normal : rien n'est barré.
- y 1660 : l'étiquette en étain du soir.

**C4 — La fin**
- Fond #1C1612.
- Le logo du soir, ἔλεγχος, le sens et « Fait pour l'iPhone. », aux places validées.
- À y 1560, une seule ligne miel de 2 px, de x 156 à 924 : les voix réunies.

---

## Décisions antérieures touchées
- **D-090 point 1 (la musique Lumen) :** remplacée, quelle que soit la direction. D-090 point 2 (ma règle 1.2) tient. Elle serait levée seulement si l'on prenait la *Gymnopédie* (A, option 3).
- **D-085 point 1 et D-130 point 4 (une durée d'environ 70 s) :** c'est le récit de Game design qui les change. Aucune direction ne touche les mots validés.
- **D-086 :**
  - le point 1 tient dans les trois. B ne le tient que par son passage à la nuit ; sans lui, il faudrait le logo du jour, donc changer ce point ;
  - le point 5 et D-093 (logo seul 1,50 s, ἔλεγχος seul 1,00 s, sens en 48/60 px) tiennent. Les calages sont à refaire sur la nouvelle musique.
- **D-091, D-103 point 3, D-132 point 1 et D-135 :** tenus. Les mentions et la légende restent.
- **D-012 :** aucune teinte nouvelle. Les fonds neutres de B (papier, graphite) et de C (blanc, encre, nuit) sont propres à la vidéo, comme D-085 point 2 l'a déjà fait pour les curseurs. Le retournement est gardé dans A et C. Dans B, c'est un papier qui se retourne, pour la vidéo seulement.
- **D-130 point 2 :** tenu. Aucune amphore. A montre une coupe, exprès.
- **D-047 et D-063 :** tenus. Ni dessinateur, ni dépense. Il faut ajouter des polices libres (Alegreya Sans 800 et 900 pour C, Caveat pour B) et, dans A, des photos sous CC0.
- **D-076 point 2 :** tenu. La vidéo reste dans la famille.

## Mon classement
1. **A, Le Banquet (Recommandé).** Elle répond à l'intuition grecque du porteur par une vraie idée : le banquet entre amis, et le passage du jour au soir que l'application fait déjà. Elle laisse l'application intacte, et sa flûte seule règle le défaut « Age of Empires ».
2. **C, Contrepoint :** la plus claire et la plus moderne. Ce serait ma recommandation pour une future vidéo publique.
3. **B, Les Petits Papiers :** la plus vite comprise en famille, mais la plus proche de l'univers actuel, et exposée au risque de l'urne.

## Limites
1. **Rien n'est dessiné, rendu ni écouté.** Les contrastes sont calculés, pas mesurés sur un rendu. Les coordonnées sont à contrôler par le constructeur sur le rendu en 1080 × 1920.
2. **Les licences sont à vérifier une par une, par Juridique :** chaque photo de A (même sur Commons), la texture de B, chaque enregistrement. Le domaine public d'un enregistrement ancien dépend de sa date de publication.
3. **Des faits de mémoire, à vérifier :**
   - le sous-titre « Nocturne » de « Colin-maillard » ;
   - l'accord majeur final de la fugue BWV 847 ;
   - la licence CC0 des enregistrements de Kimiko Ishizaka ;
   - l'orange du MoDem ;
   - la présence du grec étendu dans Alegreya Sans 800 et 900 (C ne s'en sert pas pour ἔλεγχος).
4. **Je ne sais pas s'il existe un bon enregistrement libre de *Syrinx*.** Sans lui, A passe à Seikilos ou à Satie, plus faibles.
5. **Le temps de lecture.** En 40 s, les trois lignes du texte ne peuvent pas tenir la règle de lecture (D-085 point 1). Les images montrent le titre lisible et les lignes comme preuve qu'il y a trois lignes, pas pour être lues. C'est à arbitrer avec Game design.
6. **À tester avec de vraies personnes,** une seule direction par personne :
   - « Raconte-moi le jeu en une phrase » (échec si la réponse parle d'abord de la Grèce, d'un musée, d'un quiz ou de politique) ;
   - « Ça t'a fait penser à quoi : un musée, un jeu de société, une pub, un clip politique ? » ;
   - pour B : « Les papiers pliés, ça t'évoque quoi ? » (échec : « un vote ») ;
   - pour C : « Ces lignes, c'était quoi ? » (échec : « un graphique ») ;
   - chez les 15-25 ans : « ça fait vieux ? » ;
   - « D'après toi, l'appli a-t-elle un avis sur les loyers ? ».
