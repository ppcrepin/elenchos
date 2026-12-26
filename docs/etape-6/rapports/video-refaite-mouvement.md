<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite : le mouvement, le rythme et la musique, le rapport de Mouvement

**Ce que j'ai lu.** Ma définition, `CLAUDE.md`, `docs/produit.md` et `docs/vision.md` en entier. Dans le journal, D-002, D-012, D-085, D-086, D-090, D-091, D-103, D-128, D-130 à D-135, D-148 et D-149 (relue deux fois). J'ai lu aussi les deux rapports de la Direction artistique (`video-40s-directions-da.md`, `video-40s-planches-da.md`), le message `questions/video-40s-directions.md` et l'avis d'UX sur le récit. J'ai regardé les trois planches. Dans l'outil, j'ai lu `rendre.ts`, `video.html` et `moteur.js`, et survolé `scenario.js`, `partition.ts` et `monter-musique-lumen.py`. Je n'ai rien écrit, ni dans le dépôt ni ailleurs, et rien ouvert dans les dossiers interdits.

**Ce que je lis dans les mots du porteur, à confirmer par Game design.** « On voit la vie des autres » : je lis « l'avis des autres ». « On voit qui est le jugement » : je lis « quel est le jugement », c'est-à-dire la barre de l'avis du cercle, qui avait été retirée de la version à 40 s.

---

## 1. Le diagnostic

1. **C'étaient des diapositives, pas une vidéo.** Quatre images fixes en fondu sur 41 s, soit une image toutes les dix secondes. L'œil décroche après 1,5 s sans événement.
2. **Aucun geste ne provoquait le suivant.** On voyait des états (avant, après), jamais l'action qui fait passer de l'un à l'autre. Sans action, il n'y a pas d'histoire.
3. **Les personnages ne vivaient pas.** Des initiales immobiles ne peuvent pas être surprises, donc la surprise n'existait pas à l'écran.
4. **On lisait au lieu de voir.** Le premier plan était un téléphone plein de texte, avec une mention de scrutin au-dessus : l'accroche la plus faible possible.
5. **Les musiques ont été choisies pour leur sens, pas pour leur énergie** (un titre grec, « Colin-maillard », une fugue). C'était du piano seul, sans pulsation ni basse, en tempo libre : impossible de couper sur des temps. Hypothèse, à vérifier par la mesure : un piano enregistré bas et relevé à −16 LUFS par un limiteur perd ses attaques, ce qui peut expliquer le « vieux synthétiseur ».

## 2. La base visuelle, une seule : « La Tablée qui bouge »

**L'idée.** Une table ronde vue de dessus, où chacun a sa place : Toi en bas, M à gauche, H en haut, I à droite. Une caméra parcourt ce monde unique. Les places ne changent jamais, et c'est ce qui rend la surprise lisible : on sait où est assise Inès quand le trait saute vers elle.

**Ce que je garde, et pourquoi :**
- **De A, l'image A3.** Le passage du jour au soir, avec le halo de lampe sur la table, est la meilleure image des douze selon la Direction artistique, et c'est le passage que fait déjà l'application. Il devient l'événement de 18h, et il n'a lieu qu'une fois.
- **De A et de B, les ronds au bord de la table.** Le cercle des proches est un vrai cercle.
- **De B :**
  - les ronds blancs avec une ombre douce : des objets qu'on peut faire sauter ;
  - le cercle tracé au crayon autour de H : « des choses qui se dessinent », et le seul geste manuscrit ;
  - la règle de B : seule ta supposition est écrite à la main.
- **De C :**
  - la netteté ;
  - les grands mots pour les deux ou trois répliques fortes (« C'était Inès. », « Ça alors ! »), sans jamais composer une affiche.
- **Du jeu :**
  - la carte blanche à double filet caramel ;
  - le retournement en 19 images ;
  - la barre en cinq nuances.

**Ce que je jette :**
- le téléphone plein de texte : il ne paraît qu'une fois, pour le message de 18h ;
- les trois lignes du texte et la mention du scrutin ;
- la coupe grecque : la Direction artistique craignait elle-même qu'on y voie « une poêle », et elle fait musée ;
- le fond argile : la Direction artistique y signalait un risque d'orange de parti ;
- les papiers pliés : ils font penser à un bulletin ;
- les lignes de voix de C : elles se lisent comme un graphique ;
- le décor grec partout : le grec ne paraît qu'à la fin, avec ἔλεγχος (D-086) ;
- le piano classique.

**La palette.** Celle de La Tablée, sans ajout :
- **le jour** : fond lin #F2EEE8, encre brou #2A211C, caramel #8A5714, miel #E9B45A (le miel sur les objets seulement, jamais en texte sur le lin) ;
- **le soir** : fond #1C1612, noyer #29211B, lin du soir #F2ECE3, étain du soir #B8ACA2, miel ;
- **les cinq nuances de D-130**, dans la barre seulement.

Il n'y a aucune autre teinte. Une image au repos n'est jamais partagée en deux aplats égaux, noir et jaune.

**Les lettres :**
- les légendes en Alegreya 700, 64/74 px ;
- deux ou trois mots forts en Alegreya Sans 800, de 110 à 140 px. Cette graisse est à ajouter : licence libre OFL, gratuite ;
- ta supposition en Caveat 700, à ajouter (OFL) ;
- l'étiquette en 30 px, et aucun texte sous 30 px ;
- les textes restent entre y 120 et y 1720, et entre x 96 et x 984.

## 3. Le langage du mouvement : huit mouvements types

Les durées sont données à 30 images par seconde. Les courbes reprennent celles de `moteur.js` (entree, sortie, etat, douce). J'y ajoute un **ressort amorti**, réglé par sa fréquence f et son amortissement ζ. Le dépassement vaut e^(−πζ/√(1−ζ²)).

| # | Mouvement | Réglage | Ce qu'il veut dire |
|---|---|---|---|
| 1 | **Le pop** (apparition) : ronds, puces, cartes, mots courts | Taille de 0,6 à 1 ; ressort f 2,4 Hz, ζ 0,5, soit 16 % de dépassement, posé en 0,55 s ; opacité pleine en 4 images. Le geste part 4 images avant le temps, pour que son pic tombe dessus. | Quelqu'un arrive, une chose existe. |
| 2 | **La réaction** des ronds | Saut : écrasement (largeur 1,12, hauteur 0,88) en 3 images, détente et montée de 28 px, retombée sur un ressort f 3 Hz, ζ 0,35 (31 %), 0,4 s en tout. Rire : trois petits sauts de 10 px, un par croche. Haussement : bascule de ±10° en 0,5 s. Clin d'œil : inclinaison de 14° et retour en 0,45 s, avec une petite étincelle. Attente : flottement de ±3 px sur deux temps, décalé d'un rond à l'autre. | L'émotion ; le vivant. |
| 3 | **Le trait qui se dessine** | Tracé révélé à vitesse constante, environ 2 000 px/s, courbe douce aux deux bouts. Trait de 6 px, brou le jour et miel le soir. Léger tremblé : les points bougent de ±1,5 px toutes les deux images, selon un bruit fixé d'avance (aucun hasard au rendu). L'écriture « Hugo, sûrement. » est révélée par un masque qui suit la ligne, en 0,6 s. | Tu paries, tu choisis. |
| 4 | **Le vol** | Arc de Bézier dont le sommet monte de 15 % de la distance, 0,35 à 0,5 s, courbe entree. Rotation de −8° à 0°, ombre qui s'allonge en vol, arrivée sur un petit ressort (ζ 0,6). Traînée : deux copies à 25 % et 10 %, en retard d'une et de deux images. | Ta réponse part, celles des proches arrivent. |
| 5 | **La carte qui se retourne** | Élan de 0,15 s : la carte se soulève de 12 px, grandit à 1,04, son ombre double. Puis hésitation (deux oscillations de ±3° en 0,3 s, avant la grande révélation seulement), rotation de 180° en 19 images, perspective de 1 600 px, courbe etat, et atterrissage sur un ressort (ζ 0,6). La petite version, pour une réponse posée face cachée : 0,3 s, sans élan. | La vérité tombe. |
| 6 | **La barre et son trait, le « paf »** du porteur (D-135) | Huit puces volent, une par croche. Chaque morceau s'élargit sur un ressort à ζ 0,7 (5 %). Le trait du milieu tombe de 160 px en 0,2 s (courbe sortie), s'écrase deux images, et un anneau de poussière s'ouvre de 0 à 60 px en 0,3 s. Le mot sous le trait arrive en pop. Aucun chiffre. | Le cercle a tranché, et personne n'applaudit. |
| 7 | **L'éclat du titre** | La plaque vole, puis grandit de 0,3 à 1 et se redresse de −12° à 0°, sur un ressort f 2 Hz, ζ 0,4 (25 %). Dix rayons de 4 px jaillissent jusqu'à 110 px et s'effacent en 0,45 s. Un temps plus tard, un reflet en biais traverse la plaque en 0,35 s. | Bravo, on te reconnaît. |
| 8 | **Le soir qui tombe, et la caméra** | « 17:59 » roule vers « 18:00 » en 0,3 s. Un volet rond part de la notification et couvre l'image en 0,6 s (courbe etat) : la palette du jour devient celle du soir. Caméra : rapprochement lent de 1,00 à 1,04 sur chaque bloc ; passage rapide d'une place à l'autre en 0,3 s, avec une traînée. Coupes franches seulement aux ponctuations : le vote, 18h, la fin. | Le rendez-vous ; on avance. |

**Trois règles pour tous les mouvements :**
- **Les ronds réagissent à la devinette, jamais à l'avis.** Personne ne fronce les sourcils devant « Très favorable ». Personne ne saute quand la barre tombe.
- **Rien n'est barré.** Le pari faux n'a ni croix, ni secousse de « non » : le trait quitte H et saute vers I. Une surprise n'est pas une erreur (D-012).
- **Rien n'est vide.** Tout rond à l'écran flotte un peu. Seule la fin s'immobilise, et c'est voulu.

## 4. La grille du rythme

**Le tempo de travail est 120 battements par minute.** Un temps dure 0,5 s, soit exactement 15 images ; une mesure de quatre temps dure 2,0 s. Le découpage s'écrit en mesures et en temps, jamais en secondes : il se recale tout seul sur le tempo mesuré du morceau choisi.

**L'accroche, les deux premières secondes (une mesure).**
- **Recommandé, A, « le défi ».** L'image 0 est déjà complète, parce qu'elle sert souvent d'aperçu dans la messagerie (hypothèse d'UX) : la question en grand (Game design dira laquelle ; en 32 signes au plus, elle se lit à temps) et les quatre ronds autour de la table.
  - Au temps 1, la musique part et Toi saute.
  - Au temps 2, M saute ; au temps 3, H.
  - Au temps 4, I penche la tête et le « ? » rebondit.
  - À 2,0 s, la caméra plonge vers ta place : le vote commence.
  - Pourquoi : la première seconde parle des proches, pas d'un vote. Un écran de vote en ouverture se lit « appli politique ».
- **B, « le vote d'emblée ».** « Ton avis ? » et les cinq niveaux dès l'image 0, et un toucher à 1,5 s. C'est plus fidèle à « on vote d'abord », mais la première seconde y paraît politique.
- **C, « la fin d'abord ».** On ouvre sur la carte retournée, puis on revient en arrière. C'est fort, mais moins clair, et cela contredit « on vote d'abord ».

**La règle des événements.**
- Un petit événement à chaque temps (0,5 s) ou à chaque croche dans les cascades.
- Une idée nouvelle toutes les deux mesures (4 s).
- Aucun écart de plus de 1,0 s sans événement, sauf les respirations voulues.

**Le calage sur la musique :**
- les changements de plan et les grandes révélations tombent sur le temps 1 (grosse caisse, cymbale) ;
- les gestes vifs (touchers, pops) tombent sur les temps 2 et 4, là où frappent d'ordinaire les claquements de mains ;
- les entrées de texte tombent sur le temps 3 ;
- c'est le pic d'un ressort qu'on cale sur le temps, pas son départ ;
- les sorties prennent 0,25 s, pendant le dernier temps du bloc.

**Une lecture à la fois.** Une seule chose se lit à un moment donné, comme le demande UX ; le reste bouge sans texte. Les durées de lecture de D-085 (nombre de signes ÷ 17 + 0,5 s, au moins 1,5 s) servent de plancher.

**Les respirations voulues :**
- **juste avant la révélation** : un temps où tout s'arrête, sauf la carte qui hésite. C'est la pause du morceau s'il en a une ; sinon, on coupe un temps de silence au montage ;
- **après « Ça alors ! »** : deux mesures où seuls les ronds réagissent, pendant que la caméra recule doucement ;
- **la fin** : 0,5 à 1 s d'image fixe.

## 5. L'ossature : 21 mesures, environ 42 s à 120

Game design remplit les blocs. Les capacités de texte sont calculées à 120 avec la règle de D-085.

| Bloc | Mesures (secondes à 120) | Ce qui bouge | Place pour le texte |
|---|---|---|---|
| **0. L'accroche** | M1 (0–2) | Voir la partie 4. La question reste jusqu'à 2,5 s. | 32 signes |
| **1. On vote** | M2–M4 (2–8) | Plongée vers ta place ; la carte du texte tombe (vol et pop) avec son seul titre et, en 30 px, « Source : Assemblée nationale ». À 4,0, les cinq niveaux se déploient, une croche chacun, et l'étiquette « Proches et réponses inventés. » entre (fixe, en bas, pour qu'elle ne bouge pas au moment du choix). À 5,5, le toucher sur « Favorable » : la puce s'écrase, s'envole et se pose face cachée devant toi. De 6,5 à 7,5, M, H et I touchent à leur tour, et leurs cartes se posent face cachée devant eux, jamais dans un récipient. | Légende de 2,25 à 4,75 s (« Chaque jour, une proposition de loi. », les mots du porteur, D-135) ; « Ton avis ? » de 4,75 à 6 ; 25 signes de 6 à 8 |
| **2. Tu devines** | M5–M7 (8–14) | Les cartes glissent au centre et se mélangent (deux coupes de 0,4 s), puis se retournent face visible, une par croche, à 10,5. La caméra s'approche de « Très favorable », et les trois ronds se penchent tour à tour. À 12,0, le trait entoure H et « Hugo, sûrement. » s'écrit. À 13,0, un pointillé relie la carte à H. | 38 signes de 8 à 10,85 ; 21 signes de 12,25 à 14 |
| **3. 18h, la surprise** | M8–M11 (14–22) | Coupe franche sur l'écran verrouillé : « 18:00 » roule, la notification tombe et le téléphone vibre. Ses mots sont ceux du message validé (D-014) et servent de légende. À 15,5, le volet du soir. À 17,0, la carte se soulève et hésite ; un temps de silence. **À 18,0, sur le refrain, elle se retourne** : « I ». Le trait saute de H vers I en arc. « C'était Inès. » à 18,75 ; I saute de joie à 19,0 ; « Ça alors ! » à 19,5, avec une onde depuis Toi. De 20 à 22, H hausse les épaules, M rit, I fait son clin d'œil, et la caméra recule. | La notification se lit de 14,1 à 15,9 ; 16 signes de 16 à 17,5 ; deux répliques, 2 s chacune |
| **4. Le jugement du cercle** | M12–M14 (22–28) | Quatre ronds de plus paraissent au bord de la table, une croche chacun : le reste du cercle. De 23 à 25, huit puces volent vers la barre (répartition de D-135 : 1, 1, 1, 3, 2). À 25,0, le trait tombe, « paf ». « Favorable » arrive à 25,5 et se lit jusqu'à 27,5. Personne ne réagit. | 21 signes de 22 à 23,75 (« Et l'avis du cercle. ») |
| **5. Les valeurs du cercle** | M15–M16 (28–32) | Trois lignes de tension se dessinent, une par temps, avec un mot de valeur à chaque bout. Les ronds y glissent sur un ressort, un par temps, et leur halo se resserre (le flou qui se resserre, D-085 point 2). Toujours trois lignes ensemble, jamais une seule : une ligne seule avec des gens dessus se lit gauche-droite. | 25 signes de 28 à 30 |
| **6. Les titres du dimanche** | M17–M18 (32–36) | « Dimanche » se retourne. Le Devin vole vers M (éclat) à 33,0 ; Le Mystère vers I à 34,0, avec un clin d'œil, puisque c'est elle qui t'a surpris (à confirmer par Game design) ; Le Fidèle à 35,0. À 35,5, tous sautent. L'étiquette sort à 36,0. | 21 signes de 32 à 33,75 |
| **7. La fin** (D-086, D-093) | M19–M21 (36–42) | Coupe franche sur le soir, sur le dernier coup de la musique. Le logo complet du soir se dessine : l'anneau en 0,5 s, les guillemets en pop, le mot en volet. Le logo reste seul 1,5 s. ἔλεγχος entre à 37,5 (une lettre toutes les 40 ms) et reste seul 1,0 s. Le sens entre à 38,5 et se lit jusqu'à 42,0. Image fixe à la fin. | Fixé par D-086 ; « Fait pour l'iPhone. » ajoute une mesure (43 s) |

**La durée selon le tempo.** 21 mesures durent 45,0 s à 112, 42,0 s à 120 et 39,4 s à 128. Si un texte ne tient plus au tempo mesuré, le bloc gagne une mesure ; on ne raccourcit jamais un texte sans Game design. Au-dessus de 120, le logo garde ses 1,50 s (D-093) et prend quatre temps au lieu de trois.

## 6. Le cahier des charges de la musique, pour que le porteur choisisse

**Où chercher.** Sur Pixabay Music : gratuit, utilisable dans une vidéo, sans obligation de citer l'auteur (c'est la licence déjà retenue pour Lumen, D-063).

**Ce qu'il faut :**
- **Un tempo de 112 à 126**, idéalement 118 à 122. Si la page du morceau donne les « BPM », s'y fier. Sinon, le tempo est bon quand on tape du pied sans effort, ni en marchant, ni en courant.
- **Quatre temps par mesure, réguliers.** Ni valse, ni tempo libre.
- **Les instruments** :
  - une rythmique nette au premier plan : claquements de mains ou de doigts, petite batterie, tambourin ;
  - une basse qui marche ;
  - un ou deux instruments chaleureux : guitare acoustique, ukulélé, piano joué en accords (pas en solo classique), marimba, xylophone, cuivres légers, sifflement.
- **L'énergie** : 7 sur 10, joyeuse, en majeur, complice plutôt qu'enfantine.
- **La structure sur 40 s** :
  - la pulsation dès la première seconde ;
  - environ 14 s de groove léger ;
  - une montée ou une courte pause ;
  - un refrain plus plein vers 18 s, qui tombera sur la carte qui se retourne ;
  - une énergie tenue jusqu'à 36 s ;
  - une fin nette, un dernier coup, puis 3 s de résonance pour le logo.

  Un morceau de deux ou trois minutes convient : on y prend l'ouverture, le refrain et la fin.

**À éviter :**
- le piano seul et le classique ;
- l'orchestral épique ou cinématique, le « style Age of Empires » qu'il a lui-même écarté ;
- le lo-fi, trop mou ;
- l'électro à grosse chute, la trap ;
- le chiptune, le 8-bit et la synthwave : c'est littéralement le vieux synthétiseur ;
- les marches, fanfares et hymnes, qui évoquent un meeting ;
- les voix qui chantent des paroles (un « hey ! » passe) ;
- la musique de pub d'entreprise trop sucrée ;
- et jamais de musique fabriquée par l'outil : l'esquisse `musique.ts` reste abandonnée.

**Mots de recherche** : « upbeat acoustic », « playful indie pop », « happy claps », « feel good funk », « quirky fun », « positive groove », « indie folk summer », « groovy bass claps ». À fuir dans les étiquettes : « cinematic », « epic », « lofi », « 8-bit », « synthwave », « corporate », « ambient », « piano solo ».

**Le test d'écoute du porteur.** Six questions ; s'il en manque deux, on passe :
1. Ça bat dès la première seconde ?
2. Je hoche la tête sans y penser ?
3. Vers le premier tiers, ça décolle ?
4. Ça finit net ?
5. Il n'y a pas de paroles ?
6. Rien ne sonne jeu vidéo ancien ?

Il envoie deux ou trois liens, classés.

**Le calage sur le morceau choisi.** Un script de mesure, avec ffmpeg et numpy, tous deux présents :
- **Les attaques** : flux spectral en trois bandes (sous 150 Hz pour la grosse caisse ; de 2 à 8 kHz pour les claquements).
- **Le tempo** : autocorrélation entre 100 et 140, en vérifiant le double et la moitié.
- **Le temps 1 de chaque mesure** : la bande grave la plus forte tous les quatre temps, confirmée par le changement d'accord.
- **La carte des temps** : chaque temps est recalé sur l'attaque la plus proche, à ±40 ms près. Si les écarts entre temps varient de plus de 2 %, le montage suit la carte et non une grille.
- **Les parties** : le niveau par mesure situe le refrain et le dernier coup.
- **Le fichier de sortie** : tempo, premier temps, temps et mesures. Le découpage lit t(mesure, temps).

**Le montage du morceau.**
- Trois coupes au plus, sur des temps 1, avec la même harmonie de part et d'autre : c'est la méthode du montage de Lumen, qui exige une ressemblance d'au moins 0,95.
- Fondus de 20 à 40 ms entre les morceaux ; vitesse changée de 3 % au plus.
- Le refrain tombe sur le retournement, le dernier coup sur le logo.

**Le placement des images.** Chaque image forte tombe sur l'image du temps ou sur celle d'avant, jamais après : un son en retard sur l'image se remarque moins qu'un son en avance (ordre de grandeur de la recommandation ITU-R BT.1359, de mémoire).

**Le niveau.** −16 LUFS, crêtes à −1,5 dB, comme aujourd'hui. Un morceau pop déjà mastérisé se baisse au lieu d'être monté, donc le limiteur ne l'écrase plus.

**Option : six bruitages** (pop, souffle, carte, crayon, notification, scintillement), pris aussi sur Pixabay et mixés de 10 à 14 dB sous la musique. Ils font beaucoup pour le vivant, mais l'équipe ne peut pas les choisir sans les entendre : c'est au porteur de les prendre, après l'extrait, s'il le veut.

## 7. Le plan de fabrication

**Ce qui est simple** (réutilise `moteur.js` ou s'y ajoute en une fonction) :
- le ressort et le pop ;
- le vol en arc ;
- le retournement, qui existe déjà ;
- le volet du soir ;
- les chiffres qui roulent ;
- l'éclat ;
- la barre, déjà construite pour le plan 10 ;
- les légendes.

Le rendu de 1 300 images prend environ 7 à 13 min, d'après la vitesse actuelle (estimation).

**Ce qui coûte moyennement :**
- un nouveau fichier de scène à la place de `scenario.js`, construit sur un monde unique avec sa caméra, et écrit en mesures ;
- la bibliothèque de réactions (cinq réglages) ;
- le trait tremblé ;
- le logo qui se dessine depuis les tracés maîtres : à valider par la Direction artistique, la dernière image restant le fichier maître exact ;
- le script de mesure de la musique.

**Ce qui coûte cher :**
- une vraie écriture, trait après trait : il faut une police à trait unique sous licence libre, de la famille Hershey, à vérifier par Juridique. Repli : un masque qui balaie le Caveat, lisible de loin ;
- un vrai flou de bougé : je le remplace par la traînée ;
- surtout, les allers-retours d'écoute avec le porteur : le code est rapide, l'oreille ne peut être que la sienne.

**Un contrôle facile.** Réencoder en 720 × 1280 à environ 1,5 Mbit/s, comme une messagerie, pour vérifier les textes de 30 px et les bandes dans le halo.

**L'ordre :**
1. Le porteur choisit deux ou trois morceaux. En même temps, Game design écrit l'histoire et le constructeur fait la bibliothèque de mouvements sur une grille à 120.
2. On mesure les morceaux.
3. **L'extrait d'environ 10 s**, de « Qui a dit ça ? » à « Ça alors ! » (environ 10,5 à 20,5 s de l'ossature), rendu sur les deux morceaux préférés : la grille en mesures permet de le recaler sans rien redessiner. Il montre 7 des 8 mouvements types (tous sauf la barre et l'éclat) et une mini-histoire avec son retournement : le porteur juge à la fois « vivant » et « histoire ».
   - L'autre choix serait les 10 premières secondes (accroche, vote, proches) : elles comptent plus pour le premier regard, mais ne montrent que 4 mouvements sur 8.
4. Seulement après son accord, la vidéo entière.

## 8. Ce que le code rendu image par image n'atteint pas

- **Une illustration dessinée, des visages qui jouent, des mains réelles.** On n'a que des ronds qui sautent, penchent et tremblent. C'est suffisant pour la joie et la surprise, pas pour la finesse d'un regard.
- **Une vraie 3D, un flou de profondeur ou de bougé.** On a du 2,5D : des cartes qui tournent en perspective et des plans qui glissent.
- **Une musique écrite pour la vidéo.** On monte un morceau existant : aucun coup de musique là où le morceau n'en a pas, sauf par un bruitage.
- **Juger le son.** L'équipe ne peut rien écouter. Le calage est mesuré, pas ressenti. Le porteur seul dira si ça « groove ».
- **Une voix off naturelle.** Une voix de synthèse sonnerait faux. Il n'y en aura pas.
- **Le tracé d'une vraie écriture à la main**, avec la pression du crayon : seulement approché.

---

## Décisions touchées

- **D-090 point 1 (Lumen)** : remplacé par le morceau que choisira le porteur. D-090 point 2 (pas d'air connu) tient.
- **D-085 point 1** : la durée passe d'environ 70 s (déjà modifiée par D-130 point 4) à environ 42 s, comme le demande D-148. Ses règles de lecture servent de plancher.
- **D-085 point 2 et D-103 point 1** : le flou qui se resserre est repris au bloc 5. Le nom des tensions revient à Game design.
- **D-086 points 1 et 5, D-093** : le contenu et les durées de la fin tiennent. Le logo qui se dessine est une animation nouvelle, sans changer le dessin au repos : à valider par la Direction artistique. « Fait pour l'iPhone. » reste, puisque la question n'est pas posée (D-149 point 1) ; l'ossature marche avec ou sans cette ligne.
- **D-091 et D-002** : tenus. Aucune promesse écrite.
- **D-103 point 2** : **modifié si retenu**. Sur la carte du texte, seuls le titre et « Source : Assemblée nationale » restent ; la ligne « Adopté définitivement… · Scrutin n° 10062 » sort, suivant D-149. À confirmer par Juridique.
- **D-103 point 3 et D-132 point 1** : tenus. L'étiquette va de 4,0 à 36,0 s, fixe, et ne sort pas avant la barre. Les garde-fous du plan de la barre tiennent : aucun chiffre, aucun total.
- **D-133 à D-135** : tenus. Huit réponses, cinq nuances, « Favorable » sous le trait. La barre revient, d'après ma lecture de « qui est le jugement ». Si Game design retire les raisons, la mention « raison cachée » de la carte 3 (D-133 point 3) disparaît : à dire.
- **D-130 point 2** : tenu, aucune amphore. Point 4 : la barre passe sans légende de couleurs.
- **D-012 et D-128** : tenus. Une seule teinte, les cinq nuances dans la barre seulement, rien n'est barré.
- **D-014** : le texte de la notification est celui du message validé. Les écrans du jeu ne sont pas montrés : ce sont ses objets, en grand.
- **D-063 et D-076 point 2** : tenus. Aucune dépense, envoi à la famille seulement.
- **D-149 point 3** : suivi, avec l'extrait avant la vidéo entière.

## Limites

- **Rien n'est rendu, rien n'est entendu.** Les ressorts et les durées sont des valeurs de départ, à régler sur les premières images. Je n'ai vu les planches que sur un écran d'ordinateur.
- **Ma lecture du porteur** (« l'avis des autres », « quel est le jugement ») est une hypothèse. L'histoire de Game design peut déplacer les blocs ; l'ossature en mesures le permet.
- **La tension principale** : une grille à 0,5 s est vivante, mais peut paraître trop rapide à un parent. La parade est une seule lecture à la fois, et elle reste à vérifier.
- **Deux faits de mémoire** : la licence Pixabay (déjà retenue par l'équipe) et le seuil de synchronisation de la recommandation ITU-R BT.1359.
- **À tester avec cinq à huit personnes neuves**, sur leur téléphone, dans la messagerie, d'abord sans le son :
  - « Arrête-toi quand tu décroches », en notant la seconde ;
  - « Raconte-moi le jeu » ; réussi s'ils disent : on répond, on devine, la surprise de 18h ;
  - « Qui avait dit « Très favorable » ? » ; réussi : Inès ;
  - « Tu y jouerais avec qui ? » ;
  - « La musique, ça te fait quoi ? » ; échec : une pub de banque, un jeu vidéo ;
  - « Le jeu penche-t-il d'un côté ? » ;
  - « Les lignes avec les ronds dessus, c'était quoi ? » ; échec : la gauche et la droite ;
  - chez un parent : « C'est trop rapide ? » ; chez les 15-25 ans : « Ça fait vieux ? ».
