# Vidéo, proposition 2 : la version grecque

*22 décembre 2026. Demande du porteur (D-089) : deux propositions différentes. La 1 : « Echoes of Lumen » sur la vidéo actuelle (montage : `jeu/outils/video/monter-musique-lumen.py` ; envoyée sans passer par les relectures, sur son « Envoie-moi dès que l'un des deux est prêt » : un écart au circuit, signalé par le Vérificateur, limite 4 ; si le porteur la choisit, elle est relue avant de partir à la famille ; réponse : « J'aime bien Lumen, j'attends la version grecque »). La 2 : « quelque chose d'un peu plus épique » avec « Epic » de Viacheslav Starostin, « mais là, peut-être, ça fait un peu Age of Empire », et la vidéo à « revoir juste un tout petit peu » avec une touche grecque (« démocratie grecque… un forum, enfin le Colisée… ou un dieu grec… à quelques moments »). Avis des trois spécialistes : `rapports/video-grecque-game-design.md`, `rapports/video-grecque-ux.md`, `rapports/video-grecque-da.md`. Relu par Cohérence (`rapports/video-grecque-coherence.md` : compatible avec réserves ; écarts 1 à 16 traités ici) ; passe du Vérificateur (`rapports/video-grecque-verification.md`) : OK avec corrections, faites.*

## 1. Ce que disent les trois avis, et où ils divergent

**Ce sur quoi ils s'accordent, et dans quelle mesure.**
- Ni forum, ni Colisée, ni agora, ni laurier, ni lettre grecque isolée. Le forum et le Colisée sont romains (les trois). Une arène, c'est un combat (UX, Direction artistique) ou une foule qui juge (Game design). Une place publique dit le contraire de « entre vous » (les trois). Une couronne désigne un vainqueur (Game design, UX).
- Aucun dieu qui regarde ou qui juge (les trois). Game design et la Direction artistique écartent tout dieu. UX garde une figure qui passe au soir, où le « dieu grec » du porteur aurait « un rôle naturel » (plus bas).
- Temples et colonnes : écartés par Game design et la Direction artistique. UX écarte la colonnade autour de la table et le vrai Palais Bourbon.
- La fin garde son contenu et son ordre (D-086, point 1) ; le texte inventé reste le seul (D-070). Game design demande un seul changement de temps dans la fin : ἔλεγχος seul environ une seconde, au lieu de 0,40 s (D-086, point 5, décision d'équipe).
- La musique : en retrait sous ce qu'on lit, retenue avant le retournement, forte à la révélation (les trois). UX et la Direction artistique demandent un vrai silence pendant l'attente du « ? », l'éclat à la fin du retournement (46,43 s) et une redescente sous « Tes réponses restent entre vous. ». Game design demande qu'elle « se retienne », qu'elle éclate sur « C'était Inès. » (46,67 s) et qu'elle se résolve « sur une note claire », jamais sur « un coup sombre de défaite ».

**Où ils divergent.**
- **Une image grecque avant la fin ?**
  - Game design : non. Le grec n'a de sens qu'après « Ça alors ! », quand le mot ἔλεγχος le nomme ; il ne recommande aucune image grecque, et la seule place possible serait avec le nom, ce qui toucherait D-086.
  - UX : oui, à trois places possibles, de la plus sûre à la moins sûre : une figure qui passe pendant la seconde où le soir tombe (38,33 à 39,33 s) ; un décor sur le bord de la table, qui revient trois fois ; des gradins au-dessus de la légende de l'Assemblée. S'il n'en faut que deux : la figure et la table.
  - Direction artistique : oui, une seule : une frise grecque sous la table, qui entre et sort avec elle. Elle écarte toute figure (un dieu qui regarde la table est un juge ; hors d'atteinte par programme ; « Age of Mythology »). Sa préférence : la proposition 1, « plus fidèle à La Tablée ».
- **La musique avant le soir.** UX : en retrait sous la lecture ; le retour de la table (24,33 s) et le mélange (27,97 s) « peuvent monter un peu, sans éclater » ; la tension monte à partir de « Hugo, sûrement. » (36,03 s). Direction artistique : un début bas, ni coup ni montée sous « un vrai texte de l'Assemblée » ; elle ne dit rien du retour de la table. Game design : légère jusqu'au soir (38,33 s), sans tambours sous le mélange des cartes ni sous « Hugo, sûrement. ».
- **Le méandre.** UX le signale comme l'emblème d'un parti d'extrême droite grec, fait à vérifier ; la Direction artistique le reprend avec des bornes (jamais un motif seul, jamais dans un carré ni un rond, jamais pivoté, une seule frise). Vérification faite (partie 3).

**Ce que l'orchestrateur a retenu.**
- La frise de la Direction artistique, aux trois moments de la place « table » d'UX. Les deux avis se rejoignent sur le moment, pas sur le dessin : UX pensait à un décor sur le bord de la table, la Direction artistique pose une frise à méandres dessous. **C'est contre l'avis de Game design**, qui préférait aucune image grecque avant la fin ; le porteur le sait par le message.
- Pas de figure au soir (UX) : la Direction artistique et Game design l'écartent, et une figure demande un dessinateur (D-047), donc une dépense, que seul le porteur peut décider (D-063). Le message le lui dit.
- Pas de gradins sur la légende de l'Assemblée : UX la donne comme la moins sûre, la Direction artistique y voit le clip de campagne.
- La musique reste en retrait au retour de la table et pendant le mélange des cartes (Game design ; UX le permettait sans le demander), et ne monte qu'à partir du soir (Game design).
- Le temps de ἔλεγχος seul reste à 0,40 s : la demande de Game design (environ une seconde) n'est pas appliquée dans cette version, dont la fin est celle de la version 3, à l'image près. Elle reste ouverte pour la version que le porteur choisira.

## 2. Ce qui a été fait

**La frise** (`jeu/outils/video/scenario.js`, derrière `?version=grecque` ; au rendu, `rendre.ts --version grecque`). Le dessin de la Direction artistique (partie 2), à la lettre : une grecque simple, un trait continu de 4 px, douze motifs de 64 × 48 px, de x 156 à 924 et y 1 602 à 1 650 (axes), en étain le jour (#6B5F57) et en étain du soir la nuit (#B8ACA2). Elle fait partie de la table : elle entre et sort avec elle, ne bouge jamais seule. À l'écran de 0 à 5,20 s, de 24,33 à 29,40 s et de 50,20 à 53,07 s. Contrôle de mise en page : 90 px sous le rond « Toi » et 150 px au-dessus des commandes, mesurés aux axes (88 et 148 px bord à bord ; minimum demandé : 80 px). Sans le paramètre, la vidéo est inchangée : le changement du scénario ne contient que la frise et la lecture du paramètre (vérifié sur le diff du commit 31fe384).

**La musique** (`jeu/outils/video/monter-musique-epic.py`). Le morceau d'origine est plein et presque constant ; les creux sont fabriqués par le volume, sans changer la vitesse :
- de 0 à 44,77 s, le corps du morceau depuis 0:39,20 : il entre en 1,6 s, puis reste en retrait sous tout ce qu'on lit, retour de la table et mélange des cartes compris (volume réglé à -11 puis -12 dB, le grand coup étant à 0) ; il monte avec le soir (de -10,5 à -3 dB, de 38,33 à 44,55 s), le léger creux du morceau tombant là et compensé ;
- silence de 44,77 à 46,21 s : l'attente du « ? » et les deux premiers tiers du retournement (45,80 à 46,43 s) ;
- le début du morceau : son souffle sur les 0,24 dernières secondes du retournement, son grand coup (le plus fort du morceau) à 46,45 s, juste après la dernière image du retournement (46,43 s) ; il redescend à partir de 48,8 s : environ -7 dB à l'entrée de « Tes réponses restent entre vous. » (50,0 s), -10 dB à 50,30 s, -20 dB à 52,20 s quand la lampe s'éteint, puis il s'efface jusqu'à 53,10 s ;
- la fin du morceau : son dernier coup à 53,10 s, une image après l'entrée du logo ; il s'éteint de lui-même pendant qu'on lit le sens du mot (à -40 dB vers 57 s) ; fondu sur la dernière seconde ;
- pour un haut-parleur de téléphone : coupe sous 30 Hz, graves baissés de 4 dB sous 110 Hz ;
- niveau : sommet à -11 LUFS (3 s glissantes), entrée et lecture vers -21 LUFS, ensemble à -18,7 LUFS, crête à -1,5 dB. La version Lumen est à -16 LUFS : celle-ci est plus contrastée, donc plus basse en moyenne. Au mixage : +7,15 dB, puis un limiteur à 0,84.

**Le fichier** : `elenchos-decouverte-v3-grecque.mp4`, 61,20 s, 1080 × 1920.

## 3. Décisions antérieures touchées

- **D-084 point 1 et D-085 point 5** (le nocturne de Chopin, le montage M1) : remplacés dans cette proposition par « Epic », proposé par le porteur ; le choix entre les deux propositions reste le sien, et il sera inscrit au journal.
- **Les règles de musique de la Direction artistique** (`rapports/video-musique-tensions-da.md`, 1.2 : ni bande-annonce, ni cuivres, ni timbales, ni chœur) : mises de côté pour cette proposition, parce que le porteur a lui-même proposé « Epic » ; elles ne seront levées que s'il choisit cette version (à inscrire alors, comme D-084 point 1 pour les airs connus).
- **La règle de la Direction artistique qui écartait la frise** (`rapports/video-nom-grec-da.md`) : reprise par la Direction artistique elle-même, avec ses bornes ; la vérification qu'elle demandait si la frise revenait est faite (point suivant). Ce n'était pas une décision du porteur.
- **D-012 et D-047, « rien qui évoque un parti »** : tenu. Vérifié sur pièces le 22 décembre : le drapeau le plus répandu d'Aube dorée, parti néonazi grec, est rouge, avec **un seul** méandre noir bordé de blanc, au dessin et aux couleurs qui rappellent la croix gammée (Flags of the World, page du parti sur crwflags.com ; Wikipédia, « Golden Dawn (Greece) »). La frise de la vidéo s'en écarte sur chaque point : une bande continue de douze motifs, jamais un motif seul, ni carré ni rond, pas pivotée, en étain sur lin ou sur brou, sans rouge ni noir.
- **D-012, le dessin de la table** : il change pour la vidéo seulement, comme D-085 point 2 pour les curseurs ; une seule teinte, déjà dans la palette de la 1.0, aucune couleur par position.
- **D-012, le ton « chaleureux, complice, posé »** : l'épique s'en écarte, pour la vidéo seulement (Game design ; la Direction artistique juge la proposition 1 « plus fidèle à La Tablée »).
- **D-012, « Surprise n'est pas une erreur »** : le grand coup tombe à la révélation du pari faux. Sa place suit UX et la Direction artistique ; personne ne l'a écouté (partie 4, limite 1).
- **D-086** : tenue à l'image près (mêmes temps, même fin) ; seul le calage sur les accords de Chopin (point 5) disparaît, les 1,50 s du logo seul restent. La promesse reste hors de la vidéo **sous réserve de la question encore due au porteur** (D-086, point 2), posée avec celle du choix de la version. La question d'une seconde version avec une autre fin (point 4) n'a pas été posée. Lecture de l'équipe : la demande des deux propositions la remplace, et l'option « Les deux, pour comparer » en tient lieu. À inscrire comme telle avec la réponse à « Version » ; le porteur peut la rouvrir.
- **D-063** : aucune dépense ; le morceau vient de Pixabay, proposé par le porteur. La figure au soir, qui demanderait un dessinateur, est laissée à sa décision.
- **D-076 point 2** (lancement discret) : inchangé ; mais si cette version circule hors de la famille, elle peut passer pour un clip de campagne (UX, limite 4 ; Direction artistique, partie 7). Le message le dit.

## 4. Limites

1. **Rien n'a été écouté.** Le montage est calé par mesure (attaques, niveaux), pas à l'oreille. En particulier, personne ne sait si le grand coup posé sur la révélation sonne comme une fête ou comme une défaite. Or avoir parié sur Hugo n'est pas une faute (D-012 ; condition de Game design).
2. **Les graves.** 60 à 80 % de l'énergie du morceau est sous 150 Hz ; un haut-parleur d'iPhone en rend peu. Baisser les graves de 4 dB aide, sans changer la nature du morceau.
3. **La frise peut faire « restaurant grec » ou « musée »** (Direction artistique, limite 4), ou s'effacer à l'envoi (Direction artistique, limite 2) : un trait de 4 px fait environ 1,4 px sur un iPhone ; repli prévu : 6 px.
4. **L'héroï-comique peut ne pas se voir** : certains prendront l'épique au premier degré (Direction artistique, limite 3).
5. **Pour comparer les deux propositions devant la famille** :
   - le protocole de Game design : chacun ne voit d'abord qu'une version, une personne sur deux la 1 ;
   - « Raconte-moi le jeu en une phrase » (échec si la réponse parle d'abord de la Grèce, d'histoire, d'un quiz ou de politique) (les trois) ;
   - « Pourquoi s'appelle-t-il comme ça ? » (UX, Direction artistique) ;
   - « La frise sous la table, ça t'a fait penser à quoi ? » (Direction artistique ; échec : restaurant, musée, jeu vidéo) ;
   - « Ça ressemblait à un jeu vidéo, à un film, ou à de la politique ? » (Direction artistique) ;
   - « Laquelle te donne envie d'y jouer ce soir à 18h ? » (Game design) ; qui a regardé jusqu'au bout (UX).
6. **Le volume fausse la comparaison.** La version Lumen est plus forte en moyenne (-16 contre -18,7 LUFS ; l'entrée de la grecque est vers -21). À volume égal du téléphone, la grecque paraît plus faible au début, puis plus forte au grand coup. À dire à qui compare.

## 5. Le message au porteur

> **La version grecque**
>
> La voici. C'est la vidéo actuelle : même déroulé, même durée (61 secondes), même fin. Deux choses changent : la musique, « Epic », et une frise grecque sous la table, qu'on voit trois fois.
>
> Votre idée y est : du grec, à quelques moments. Pourquoi une frise, plutôt qu'un forum, le Colisée ou un dieu ? Une arène montre un combat. Une place publique montre une foule. Le jeu, lui, se joue entre proches, sans affrontement. Le forum et le Colisée viennent d'ailleurs plutôt de Rome. Un dieu qui regarde la table aurait l'air d'un juge, alors que le jeu ne juge personne. Sur une musique épique, il accentuerait aussi l'effet « Age of Empires » dont vous parliez. Un dieu qui ne ferait que passer, quand le soir tombe, resterait possible. Il faudrait un dessinateur, donc une dépense : je ne l'ai pas engagée sans vous. Si vous y tenez, dites-le-moi : je vous donnerai un prix d'abord.
>
> La frise dit « grec » en un coup d'œil, sans rien montrer d'officiel. Elle fait de la table une table grecque, comme dans le *Banquet* de Platon, où des amis réfléchissent ensemble autour d'un repas. Le mot grec de la fin n'arrive plus par surprise : la frise l'a annoncé.
>
> Le morceau d'origine est fort du début à la fin. J'y ai fabriqué des creux. La musique entre doucement et reste en retrait quand on lit. Elle se tait pendant l'attente, éclate quand la carte se retourne, puis frappe une dernière fois sur le logo et s'éteint.
>
> Trois choses à savoir. Je ne peux pas écouter la musique. Je l'ai placée d'après des relevés de volume : personne ne l'a entendue avant vous. Écoutez surtout le grand coup, quand la carte se retourne. Il doit sonner comme une bonne surprise, pas comme une défaite. La musique est aussi très riche en graves : sur le haut-parleur d'un iPhone, elle sonnera plus maigre qu'au casque. Enfin, la frise peut faire penser à un restaurant grec.
>
> Un point vérifié : un parti grec d'extrême droite a pour emblème un seul motif de cette famille, noir sur rouge. La frise de la vidéo est une longue bande continue, dans les couleurs du jeu : ni le dessin ni les couleurs ne sont les mêmes.
>
> Les avis étaient partagés. Le spécialiste du jeu préférait ne rien montrer de grec avant la fin. La direction artistique préfère la première version, plus proche de l'ambiance du jeu. Deux spécialistes notent aussi qu'avec cette musique, la vidéo pourrait passer pour un clip politique si elle sortait de la famille.
>
> Dites-moi quand vous avez regardé et écouté les deux versions. Je vous poserai alors deux questions : laquelle montrer à votre famille, et si la promesse du jeu doit revenir dans la vidéo.
>
> *Renvois : D-002, D-012, D-047, D-063, D-070, D-076, D-084, D-085, D-086, D-089 ; `docs/etape-6/video-grecque.md`, `docs/etape-6/rapports/video-grecque-*.md`.*

## 6. Les questions, posées quand le porteur a dit qu'il a vu les deux versions

**En-tête « Version »** — « Quelle version de la vidéo montrer à votre famille ? »
1. **Lumen (Recommandé)** : la plus proche de l'ambiance du jeu, selon la direction artistique ; elle n'a pas le côté « clip politique » que deux spécialistes craignent dans l'autre.
2. **La version grecque** : plus épique, avec la frise ; plus loin de l'ambiance du jeu, et à garder dans la famille.
3. **Les deux, pour comparer** : la moitié de vos proches commence par l'une, l'autre moitié par l'autre ; on obtient un indice, pas une mesure, sur celle qui fait le mieux comprendre le jeu.

**En-tête « Promesse »** — « La phrase « Le jeu ne demande pas ce que tu penses… » doit-elle revenir dans la vidéo ? »
1. **Non, la laisser dehors (Recommandé)** : elle reste sur l'écran d'accueil de l'application et sur sa fiche de l'App Store ; la vidéo garde un seul message à la fin.
2. **Oui, la remettre** : la promesse en grand, puis le nom seul ; le sens du mot sort alors, la vidéo passe à 66 secondes et la musique est à recaler.

*Note de l'orchestrateur : la réponse à « Version » est inscrite au journal ; elle tranche D-084 point 1 et D-085 point 5 (la musique), et, pour la version grecque, la levée des règles de musique de la Direction artistique (partie 3). La demande de Game design sur ἔλεγχος (environ une seconde seul) est appliquée ensuite à la version choisie, si le porteur ne s'y oppose pas ; elle allonge la vidéo d'environ 0,6 s, ce qui touche D-086 point 3 (61,20 s), et le message qui l'accompagne le dit.*
