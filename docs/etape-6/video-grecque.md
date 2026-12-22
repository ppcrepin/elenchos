# Vidéo, proposition 2 : la version grecque

*22 décembre 2026. Demande du porteur : deux propositions différentes ; la 1, « Echoes of Lumen » sur la vidéo actuelle (envoyée, « J'aime bien Lumen ») ; la 2, « quelque chose d'un peu plus épique » avec « Epic » de Viacheslav Starostin, et la vidéo « revue juste un tout petit peu » avec une touche grecque (« démocratie grecque… un forum, enfin le Colisée… ou un dieu grec… à quelques moments »). Avis des trois spécialistes : `rapports/video-grecque-game-design.md`, `rapports/video-grecque-ux.md`, `rapports/video-grecque-da.md`. Relectures : à venir (Cohérence, puis Vérificateur).*

## 1. Ce que disent les trois avis, et où ils divergent

**Ce sur quoi les trois s'accordent.**
- Aucun dieu, ni forum, ni Colisée, ni agora, ni temple, ni laurier, ni lettre grecque isolée. Le forum et le Colisée sont romains ; une arène met en scène un combat ; une place publique dit le contraire de « entre vous » ; une couronne dit un classement. (Game design, UX, Direction artistique.)
- La fin ne change pas (D-086) ; la promesse reste hors de la vidéo ; le texte inventé reste le seul (D-070).
- La musique doit être retenue sous tout ce qu'on lit, se taire pendant l'attente du « ? », éclater à la fin du retournement de la carte, redescendre sous « Tes réponses restent entre vous. ».

**Où ils divergent.**
- **Une image grecque avant la fin ?**
  - Game design : non. Le grec n'a de sens qu'après « Ça alors ! », quand le mot ἔλεγχος le nomme ; il ne recommande aucune image grecque, et la seule place possible serait avec le nom, ce qui toucherait D-086.
  - UX : oui, en décor seulement, à trois places possibles, de la plus sûre à la moins sûre : une figure qui passe pendant la seconde où le soir tombe (38,33 à 39,33 s) ; un décor sur le bord de la table, qui revient trois fois ; des gradins au-dessus de la légende de l'Assemblée. S'il n'en faut que deux : la figure et la table.
  - Direction artistique : oui, une seule : une frise grecque sous la table, qui entre et sort avec elle. Elle écarte toute figure (un dieu qui regarde la table est un juge ; hors d'atteinte par programme ; « Age of Mythology »).
- **La musique avant le soir.** Game design : l'épique ne monte qu'à partir du soir (38,33 s). UX et Direction artistique : en retrait sous la lecture, un peu plus présente quand la table revient (24,33 à 29,40 s), sans éclat.
- **Le méandre.** UX le signale comme l'emblème d'un parti d'extrême droite grec, à vérifier ; la Direction artistique le reprend avec des bornes (jamais un motif seul, jamais dans un carré ni un rond, jamais pivoté, une seule frise).

**Ce que l'orchestrateur a retenu.**
- La frise de la Direction artistique, qui est aussi la place « table » d'UX : deux avis sur trois s'y rejoignent. **C'est contre l'avis de Game design**, qui préférait aucune image grecque avant la fin ; le porteur le sait par le message.
- Pas de figure au soir (UX) : la Direction artistique et Game design l'écartent, et une figure demande un dessinateur (D-047), donc une dépense (D-063).
- Pas de gradins sur la légende de l'Assemblée : UX la donne comme la moins sûre, la Direction artistique y voit le clip de campagne.
- La musique suit le plan commun, avec le calendrier de Game design pour la montée (à partir de 38,33 s).

## 2. Ce qui a été fait

**La frise** (`jeu/outils/video/scenario.js`, `--version grecque`). Le dessin de la Direction artistique (partie 2), à la lettre : une grecque simple, un trait continu de 4 px, douze motifs de 64 × 48 px, de x 156 à 924 et y 1 602 à 1 650 (axes), en étain le jour (#6B5F57) et en étain du soir la nuit (#B8ACA2). Elle fait partie de la table : elle entre et sort avec elle, ne bouge jamais seule. À l'écran de 0 à 5,20 s, de 24,33 à 29,40 s et de 50,20 à 53,07 s. Contrôle de mise en page : 90 px sous le rond « Toi », 150 px au-dessus des commandes de la messagerie. Sans le paramètre, la vidéo est inchangée.

**La musique** (`jeu/outils/video/monter-musique-epic.py`). Le morceau est plein et presque constant ; les creux sont fabriqués par le volume, sans changer la vitesse :
- de 0 à 44,77 s, le corps du morceau depuis 0:39,20 : il entre en 1,6 s, reste en retrait sous la lecture (-11 à -12 dB par rapport au sommet), un peu plus présent quand la table revient (-9 dB), puis monte avec le soir (de -10,5 à -3 dB, de 38,33 à 44,55 s), le léger creux du morceau tombant là et compensé ;
- silence de 44,77 à 46,21 s : l'attente du « ? » et les deux premiers tiers du retournement (45,80 à 46,43 s) ;
- le début du morceau : son souffle sur les 0,24 dernières secondes du retournement, son grand coup (le plus fort du morceau) à 46,45 s, juste après la dernière image du retournement (46,43 s) ; il redescend à partir de 48,8 s, jusqu'à -10 dB à l'entrée de « Tes réponses restent entre vous. » (50,0 s), et s'efface pendant que la lampe s'éteint (52,20 s) ;
- la fin du morceau : son dernier coup à 53,10 s, une image après l'entrée du logo ; il s'éteint de lui-même pendant qu'on lit le sens du mot (à -40 dB vers 57 s) ; fondu sur la dernière seconde.
- Pour un haut-parleur de téléphone : coupe sous 30 Hz, graves baissés de 4 dB sous 110 Hz.
- Niveau : sommet à -11 LUFS (3 s glissantes), entrée vers -21 LUFS, ensemble à -18,4 LUFS, crête à -1,5 dB. La version Lumen est à -16 LUFS : celle-ci est plus contrastée, donc plus basse en moyenne.

**Le fichier** : `elenchos-decouverte-v3-grecque.mp4`, 61,20 s, 1080 × 1920.

## 3. Décisions antérieures touchées

- **D-084 point 1 et D-085 point 5** (le nocturne de Chopin, le montage M1) : remplacés dans cette proposition par « Epic », à la demande du porteur ; le choix entre les deux propositions reste le sien, et il sera inscrit au journal.
- **Les règles de musique de la Direction artistique** (`rapports/video-musique-tensions-da.md`, 1.2 : ni bande-annonce, ni cuivres, ni timbales, ni chœur) : levées pour cette version par le choix du porteur, comme D-084 point 1 a levé celle des airs connus.
- **La règle de la Direction artistique qui écartait la frise** (`rapports/video-nom-grec-da.md`) : reprise par la Direction artistique elle-même, avec ses bornes. Ce n'était pas une décision du porteur.
- **D-012 (La Tablée)** : le dessin de la table change pour la vidéo seulement, comme D-085 point 2 pour les curseurs ; une seule teinte, déjà dans la palette, aucune couleur par position, rien qui évoque un parti (les bornes du méandre).
- **D-086** : tenue à l'image près (mêmes temps, même fin) ; seul le calage sur les accords de Chopin (point 5) disparaît, les 1,50 s du logo seul restent.
- **D-063** : aucune dépense ; le morceau vient de Pixabay, choisi par le porteur.
- **D-076 point 2** (lancement discret) : inchangé ; mais si cette version circule hors de la famille, elle peut passer pour un clip de campagne (UX, limite 4 ; Direction artistique, partie 7).

## 4. Limites

1. **Rien n'a été écouté.** Le montage est calé par mesure (attaques, niveaux), pas à l'oreille.
2. **Les graves.** 60 à 80 % de l'énergie du morceau est sous 150 Hz ; un haut-parleur d'iPhone en rend peu. Baisser les graves de 4 dB aide, sans changer la nature du morceau.
3. **La frise peut faire « restaurant grec » ou « musée »** (Direction artistique, limite 4), ou passer inaperçue (UX, limite 2). Un trait de 4 px fait environ 1,4 px sur un iPhone ; repli prévu : 6 px.
4. **L'héroï-comique peut ne pas se voir** : certains prendront l'épique au premier degré (Direction artistique, limite 3).
5. **Pour comparer les deux propositions devant la famille** (Game design, UX, Direction artistique) : « Raconte-moi le jeu en une phrase » (échec si la réponse parle d'abord de la Grèce, d'histoire, d'un quiz ou de politique) ; « Pourquoi s'appelle-t-il comme ça ? » ; « Ça ressemblait à un jeu vidéo, à un film, ou à de la politique ? » ; « Laquelle te donne envie d'y jouer ce soir à 18h ? » ; qui a regardé jusqu'au bout.

## 5. Le message au porteur

> **La version grecque**
>
> La voici. Elle garde tout de la vidéo actuelle : les mêmes images, la même durée (61 secondes), la même fin. Deux choses changent : la musique, « Epic », et une frise grecque sous la table, qui revient trois fois.
>
> Pourquoi une frise, et pas un dieu, un forum ou le Colisée ? Le forum et le Colisée sont romains, pas grecs. Un dieu qui regarde la table aurait l'air d'un juge, alors que le jeu ne juge personne. Et des dieux sur une musique épique, c'est justement l'effet « Age of Empires » que vous craigniez.
>
> La frise dit « grec » en un coup d'œil, sans rien montrer d'officiel. Elle fait de la table une table grecque. Dans un dialogue de Platon, le *Banquet*, des amis dînent ensemble et Socrate interroge celui qui les reçoit : c'est l'esprit du jeu. Le mot grec de la fin arrive ainsi comme une réponse.
>
> La musique est forte du début à la fin. J'y ai fabriqué des creux. Elle entre doucement et reste en retrait quand on lit. Elle se tait pendant l'attente, éclate quand la carte se retourne, puis frappe une dernière fois sur le logo et s'éteint.
>
> Trois limites. J'ai calé la musique par mesure, sans l'écouter. Elle est très riche en graves : sur le haut-parleur d'un iPhone, elle sonnera plus maigre qu'au casque, même si j'ai un peu baissé les graves. Enfin, la frise peut faire penser à un restaurant grec ; le spécialiste du jeu préférait ne rien montrer de grec avant la fin.
>
> Dites-moi ce que vous en pensez, et laquelle des deux versions vous préférez pour la famille.
>
> *Renvois : D-012, D-063, D-084, D-085, D-086 ; `docs/etape-6/video-grecque.md`, `docs/etape-6/rapports/video-grecque-*.md`.*
