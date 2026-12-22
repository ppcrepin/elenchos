<!-- Rapport de Direction artistique (complément : le mot grec), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Direction musicale et passage des tensions (Direction artistique)

## Complément : le mot grec, à ajouter au rapport déjà remis

Je réponds ici à l'idée du porteur : dire dans la vidéo ce que veut dire Elenchos, avec un petit dessin grec. Le rapport déjà remis ne change pas.

## (1) Réponse au brief

**Mon avis.** Le dessin, oui. Dans la version principale, non : je le propose en version B, à la fin, jamais au début. Trois raisons :
- **La fin n'a qu'un rôle :** faire retenir la promesse. Socrate serait une troisième idée.
- **Le temps :** il ajoute environ 2,5 à 3 s, alors que le porteur demande d'aller plus vite.
- **La 1.0 le fait déjà :** elle explique le nom à la création du compte (D-049).

Au début, ce serait pire. Un mot grec en première image dit « cours » avant de dire « jeu ». Et le sens du nom ne se comprend qu'après la révélation. UX choisit la place et les mots. S'il choisit le début, les règles sont les mêmes, avec les couleurs du jour.

### 1. Le dessin : le mot ἔλεγχος lui-même, en Alegreya 700, sans autre image

Pourquoi ce mot :
- c'est le sens du nom, pas un décor « Grèce » ;
- la 1.0 le montre (écran du compte, D-049) : la vidéo ne promet rien de plus ;
- l'alphabet grec se reconnaît d'un coup d'œil (λ, γ, χ, ς). On voit du grec, sans cliché ;
- le « Elenchos » du logo est tracé en Alegreya 700 (`logo-final.html`, l. 275 : les guillemets sont « un cran plus gras que le mot »). Le même dessin de lettres dans deux alphabets se lit comme un seul nom ;
- le seul ornement est celui que le mot porte déjà : l'esprit doux et l'accent sur le ἔ.

Les pistes écartées :

| Piste | Pourquoi non |
|---|---|
| Frise en méandre | Cliché : restaurant grec, vaisselle, marque de luxe. Sans rapport avec l'examen. Un méandre seul dans un carré est aussi l'emblème d'Aube dorée, parti néonazi grec. |
| Colonne, temple, fronton | La façade du Palais Bourbon est une colonnade sous un fronton : c'est l'institution, que la charte écarte. |
| Profil au trait, façon vase | Hors d'atteinte par programme (point 2). Ce serait un visage dans un jeu où les personnes n'ont que des initiales. |
| Buste de Socrate | Un visage, et le souvenir du bac de philo. |
| Coupe du Banquet | Elle rime avec la table, mais Socrate meurt en buvant la ciguë dans une coupe. |
| Tesson d'ostracisme | Un vote pour exclure quelqu'un en écrivant son nom : l'inverse du jeu, et une urne. |
| Chouette, laurier, olivier | La sagesse scolaire. Les branches rappellent les emblèmes officiels, dont celui de la République. L'olivier est vert. |
| Casque, bouclier, lambda | L'imagerie identitaire : un λ jaune dans un cercle. |
| Papyrus, rouleau, amphore | Le musée. |

**Une règle à cause du λ :** le mot reste entier.
- On n'isole jamais une lettre et on n'en grossit aucune.
- Ni le mot ni une lettre ne vont dans un rond.
- Jamais de miel : un λ jaune dans un cercle, sur un fond presque noir, c'est l'emblème identitaire. Or c'est notre palette du soir.

### 2. Ce qui se fait par programme, sans défaut

| Dessin | Faisable ? |
|---|---|
| Le mot, en police ou en tracés | Oui, sans réserve. C'est de la composition de texte, pas de l'illustration. |
| Frise en méandre | Oui, c'est une grille. Mais elle est écartée pour son sens. |
| Silhouette de colonne, de coupe ou d'amphore | Seulement au niveau d'une icône de banque d'images. |
| Profil humain au trait | **Hors d'atteinte.** Il faut la main d'un dessinateur : les proportions, un trait qui s'épaissit et s'affine, l'œil, les lèvres. Par programme, on obtient une caricature. Si le porteur en veut un, c'est un travail de graphiste (D-047), et le coût passe par lui (D-063). |
| Le mot écrit trait à trait | Sans calligraphe, le geste sonne faux. La charte l'interdit déjà. |

### 3. La police du grec

**Aucune des six polices du jeu n'a les sept lettres.** Leur inventaire (`polices.json`, champ « couverts », identique pour les six) s'arrête au latin : U+0020–007E, U+00A0–017F, des ponctuations, l'euro et une flèche. Il manque le grec (U+0370–03FF) et le grec étendu (U+1F00–1FFF), où se trouve ἔ.

Les sept caractères : ἔ U+1F14, λ U+03BB, ε U+03B5, γ U+03B3, χ U+03C7, ο U+03BF, ς U+03C2.

**Aucune autre police du dépôt ne convient.** Selon `polices.json`, les copies sous `docs/essai/` sont les mêmes fichiers réduits ; je ne les ai pas ouvertes. La seule autre police du dépôt est une police d'icônes d'un outil de test.

**À prendre : Alegreya 700, tirée du même fichier source que le jeu.**
- Le fichier : `Alegreya[wght].ttf` de Google Fonts. Le commit (7085eb89…) et l'empreinte (ba5564…cf12) figurent dans `polices.json`. Contrôler l'empreinte garantit que le grec a le même dessin que les lettres du jeu.
- Alegreya contient le grec étendu (`histoire-du-nom.md`, partie 6).
- La licence est la même (OFL), c'est gratuit, et ce n'est pas une image. Rien n'est chargé du réseau au moment du rendu.

**Deux façons de l'utiliser.** Je recommande la première :
1. Convertir le mot une seule fois en tracés, comme les lettres du logo (`LISEZMOI.md`, l. 9), en gardant l'espacement de la police. Le rendu ne dépend alors d'aucune police.
2. Ou faire un fichier réduit aux sept caractères, graisse fixée à 700, rangé dans le dossier de la vidéo.

**Le texte du mot :** le copier de `jeu/public/textes/compte.js`, ligne 35. On a ainsi les mêmes caractères que la 1.0 : un ἔ d'un seul caractère, ni un έ moderne, ni un ε suivi d'accents.

**Je change ma charte.** Elle disait « Alegreya Sans complète ». Je prends Alegreya 700, pour la rime avec le logo. En romain : en français, l'usage est de ne pas mettre en italique un mot écrit dans un autre alphabet.

**À contrôler sur le rendu :**
- aucune lettre de secours ;
- l'esprit et l'accent bien posés sur le ε ;
- le ς final ;
- l'espace entre λ et ε, et entre γ et χ.

**À signaler à Front-end, hors de mon brief.** Pour la même raison, l'écran du compte de la 1.0 affiche probablement ἔλεγχος dans une police de secours, peut-être deux pour un seul mot. Le mot y est en Alegreya Sans (classe `.small`). Or `histoire-du-nom.md` (l. 28 et 71) prévoyait Alegreya droite et l'ajout du grec étendu. À vérifier sur une capture d'iPhone. La correction tiendrait en sept caractères ajoutés aux polices réduites.

### 4. Composition et mouvement (version B, plan 13, le soir)

Un temps « le nom » s'insère au début du plan 13. Ensuite vient l'image finale déjà validée.

**Positions :**
- **Le logo complet du soir :** inchangé, x 150–930, y 700–814.
- **ἔλεγχος :** Alegreya 700, 64/74 px, étain du soir #B8ACA2 (8,1:1), centré sur x 540, ligne y 910–984. Largeur environ 230 px, à mesurer. Le vide de 96 px sous le logo est tenu.
- **La glose d'UX :** un fragment du texte de D-049, mot pour mot. Alegreya Sans 400, 40/52 px, lin du soir #F2ECE3 (15,2:1), centrée, 880 px au plus, une ou deux lignes, à partir de y 1 000.
- Le grec est le dessin, en étain ; la glose est le texte à lire, en lin.
- **Ensuite, au même endroit :** la promesse en petit (y 910–1 014), puis « Fait pour l'iPhone. » (y 1 078–1 130), comme validé.

**Le mouvement**, au rythme plus rapide :
1. Le logo entre : fondu et montée de 16 px, en 700 ms.
2. 200 ms plus tard, ἔλεγχos entre : fondu et montée de 16 px, en 400 ms.
3. 150 ms plus tard, la glose entre de la même façon.
4. Tenue : au moins 1,6 s, selon la règle de lecture d'UX.
5. Le mot et sa glose sortent ensemble, en fondu de 250 ms, sans bouger. Le logo reste immobile.
6. 150 ms plus tard, la promesse en petit entre, puis la dernière ligne.

Coût : environ 2,5 à 3 s.

**Jamais :**
- le mot tracé trait à trait, ou lettre à lettre ;
- un passage du grec au latin lettre par lettre ;
- un reflet doré, une lueur, une rotation ;
- des guillemets autour du grec (D-050 n'en veut qu'une paire) ;
- le mot sur la même ligne que le logo.

**Si UX veut garder le grec dans l'image finale**, les positions seraient :
- grec : y 910–984 ;
- glose : y 1 000–1 052 ;
- promesse : y 1 148–1 252 ;
- dernière ligne : y 1 316–1 368.

Je ne le recommande pas. L'image finale aurait cinq éléments, et la promesse ne serait plus sous le logo.

**La musique en version B :** le plan 13 dure environ 3 s de plus. Le dernier accord doit tenir plus longtemps, ou se poser sur l'entrée de la promesse en petit.

## (2) Décisions antérieures touchées

Aucune décision du porteur n'est modifiée.
- **D-049 :** le texte du nom est validé pour l'écran du compte. Pour la vidéo, on en prend un fragment, mot pour mot. Ma charte (partie 6) interdit de reformuler une phrase validée.
- **D-050 et `LISEZMOI.md` :** le logo est inchangé, sa zone de protection respectée, et il n'y a pas de seconde paire de guillemets.
- **D-012 :** une seule teinte. Le grec n'est ni en caramel ni en miel.
- **D-047 et D-063 :** aucun dessin figuratif sans graphiste, ni sans l'accord du porteur sur le coût. La police est gratuite.
- **Ma charte, partie 2,** disait « pas de ἔλεγχος » et ne recommandait pas de le montrer. Je la change : le mot est permis en version B, en Alegreya 700. La règle « aucune lettre grecque seule » tient et vaut aussi pour le λ. L'interdit des caractères absents des fichiers a une exception : ces sept caractères, tirés de la même source.

## (3) Limites et doutes

- **Les polices :** je n'ai pas pu ouvrir les fichiers eux-mêmes, qui sont compressés. L'absence du grec repose sur `polices.json` ; sa présence dans Alegreya, sur `histoire-du-nom.md`.
- **Le dessin des lettres :** je n'ai pas vu le grec d'Alegreya 700 à 64 px. Il faut en juger sur un rendu avant de fixer la taille, entre 56 et 72 px.
- **WhatsApp :** sa recompression peut empâter l'esprit et l'accent du ἔ.
- **Le risque principal :** le ton « cours de philo », surtout chez les plus jeunes (`histoire-du-nom.md`, test 4).
- **Les emblèmes cités :** Aube dorée et le λ identitaire, je les cite de mémoire. Le principe est sûr ; à revérifier si la frise ou le λ revenaient.
- **À tester avec la famille,** si la version B est montrée :
  - « Pourquoi le jeu s'appelle-t-il comme ça ? » (`histoire-du-nom.md`, test 2) ;
  - « Le mot grec t'a plu, t'a agacé, ou rien ? »

Fichiers consultés :
- /home/user/elenchos/jeu/public/polices/polices.json
- /home/user/elenchos/jeu/public/textes/compte.js
- /home/user/elenchos/jeu/public/ecrans/compte.js
- /home/user/elenchos/jeu/public/style.css
- /home/user/elenchos/docs/histoire-du-nom.md
- /home/user/elenchos/docs/identite/logo/LISEZMOI.md
- /home/user/elenchos/docs/maquettes/logo-final.html
- /home/user/elenchos/docs/etape-6/rapports/video-charte-visuelle.md
- /home/user/elenchos/docs/etape-6/rapports/video-charte-ajout.md
- /home/user/elenchos/docs/etape-6/rapports/video-decoupage.md
