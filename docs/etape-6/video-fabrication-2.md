# La vidéo de découverte, version 2 : fiche de fabrication (orchestrateur, 22 décembre 2026)

La version 1 est décrite par `video-fabrication.md`. Le porteur l'a jugée « très bonne » et a demandé trois choses : une musique qui donne des frissons, liée au jeu ; montrer les différentes dimensions, les tensions ; des plans qui s'enchaînent plus vite. Il a aussi proposé de dire, dans une des versions, ce que veut dire le mot Elenchos, avec un petit dessin grec, au début ou à la fin. Il a demandé de voir d'abord la vidéo sans musique : cette version n'en a pas (la piste son est muette). La musique est traitée à part : le morceau de la Direction artistique ne lui a pas plu, et il a demandé des enregistrements libres de nocturnes de Chopin (échange du 22 décembre) ; quatre lui ont été proposés et attendent son choix. C'est sa demande ; elle s'écarte de la règle de la Direction artistique qui écarte les airs connus (`video-musique-tensions-da.md`, 1.2) : les nocturnes proposés sont parmi les moins connus.

Cette fiche réunit :
- le découpage d'UX, version 2 (`rapports/video-decoupage-2.md`), qui fixe les temps ;
- la direction musicale et le passage des tensions de la Direction artistique (`rapports/video-musique-tensions-da.md`), et son complément sur le mot grec (`rapports/video-nom-grec-da.md`) ;
- les faits de Game design sur le portrait et la phrase du jour (`rapports/video-tensions-game-design.md`) ;
- les corrections des relectures de la version 1 (`rapports/video-coherence-2.md`, `rapports/video-verification-2.md`).

Le code est dans `jeu/outils/video/`. `scenario.js` est réécrit pour la version 2 ; `rendre.ts` prend `--version B` ; `ecrans-video.ts` capture en plus l'écran « En attendant 18h » de la 1.0, avec la phrase du jour calculée par le moteur de la 1.0 ; `polices/` porte les sept lettres grecques de la version B.

## 1. Ce que montre la vidéo, en 70,5 secondes

| Plan | De → à (s) | Ce qu'on voit | Légende |
|---|---|---|---|
| 1 | 0,00 → 3,00 | La table vue de dessus, Marie, Hugo, Inès, une place vide | « Tu crois connaître tes proches ? » (accroche, une ligne) |
| 2 | 3,00 → 5,90 | Le rond « Toi » se pose à la place vide | « Un jeu avec ton cercle. » |
| 3 | 5,90 → 11,20 | Le téléphone : l'écran Répondre de la 1.0, 12:30 | « Chaque jour, un vrai texte / de l'Assemblée nationale. » |
| 4 | 11,20 → 17,67 | Toucher « Favorable », « Suivant », la première raison, « Valider » | « Tu donnes ton avis, / et ta raison. » |
| 4b | 17,67 → 27,60 | Temps 1 : l'écran « En attendant 18h » de la 1.0, avec la phrase du jour « Aujourd'hui, tu as fait passer l'innovation avant la précaution. » Temps 2, hors du téléphone : trois curseurs flous, Précaution · Innovation, Sécurité · Liberté, Décision locale · Décision nationale | temps 1 : aucune ; temps 2 : « Jour après jour, / ton portrait se dessine. » |
| 5 | 27,60 → 31,00 | La table, la carte de « Toi » déjà posée ; une carte face cachée devant Marie, Hugo, Inès | « Tes proches répondent aussi. » |
| 6 | 31,00 → 39,90 | Les trois cartes des proches se mélangent (deux coupes) ; puis le téléphone : Deviner, 08:10 | « Le lendemain, tu devines / qui a dit quoi. » |
| 7 | 39,90 → 42,80 | Toucher Hugo sur la carte 1 | « « Hugo, sûrement. » » |
| 8 | 42,80 → 48,40 | Le soir tombe ; l'écran verrouillé de 18h ; la notification glisse | « À 18h, le cercle découvre / qui avait dit quoi. » |
| 9 | 48,40 → 55,70 | Toucher la notification ; la révélation de la 1.0 ; la lampe s'allume ; toucher le « ? » ; « C'était Inès. », « Ça alors ! » | aucune |
| 11 | 55,70 → 59,50 | La table du soir, éclairée, les quatre cartes face cachée ; la lampe s'éteint | « Tes réponses restent / entre vous. » |
| 12 | 59,50 → 67,50 | La promesse, en deux temps | « Le jeu ne demande pas / ce que tu penses. » puis « Il demande qui, / dans ton cercle, / a pensé ça. » |
| 13 | 67,50 → 70,50 | Le logo du soir, la promesse en petit, la dernière ligne | « Fait pour l'iPhone. » |

Il n'y a pas de plan 10 : le plan du vote de l'Assemblée a été coupé après la première relecture. La vidéo ne dit pas qu'on apprend à 18h ce que l'Assemblée a voté.

L'étiquette « Texte inventé / pour l'exemple » est au coin haut droit du téléphone, sur tous les plans où il est à l'image (plans 3, 4, 4b temps 1, puis 6 à 9) : elle entre et sort avec lui.

**Version B (variante, 73,7 s).** Au plan 13, sous le logo, à la place de la promesse en petit : le mot grec ἔλεγχος, en étain du soir, puis son sens, « Mettre à l'épreuve / ce qu'on croit savoir. », puis « Fait pour l'iPhone. ». Le sens est un fragment, mot pour mot, du texte validé de l'écran du compte (D-049). La promesse reste dite en grand au plan 12. UX recommande d'envoyer la version A à la famille, la B en variante : 3 s de plus au moment où le porteur demande d'aller plus vite, et deux idées sur la dernière image au lieu d'une.

## 2. Ce qui change depuis la version 1

- **Les réponses.** « Toi » choisit la première raison, « Une ville qui n'essaie rien prend du retard. », qui penche vers l'innovation : la phrase du jour nomme alors les deux valeurs. Inès garde « Très favorable », mais prend la deuxième raison, « Moins de camionnettes, ce sont des rues moins encombrées. » : c'est elle qu'on devine au plan 7.
- **La phrase du jour** n'est pas écrite à la main : `ecrans-video.ts` la fait calculer par le moteur de la 1.0 (`phraseDuJour`, puis `typographier`), sur le texte inventé T01 et la réponse de « Toi ». L'écran est celui que la 1.0 montre après « Valider », sans « Déjà joué aujourd'hui » (personne n'a encore joué). Le compte à rebours dit « Révélation dans 5 h 30 », en accord avec 12:30 dans la barre d'état.
- **Les curseurs** sont un dessin propre à la vidéo, comme la table. La 1.0 n'a pas d'écran du portrait : il arrive avec une mise à jour. Ses seuls curseurs sont les trois de l'esquisse du bilan d'entrée, qui ne sont pas montrés. Leurs zones floues sont celles que Game design a calculées sur la seule réponse de « Toi » à T01 : de 16,9 % à 100 % pour Précaution · Innovation, de 2,5 % à 97,5 % pour les deux autres. Aucun point, aucun chiffre, aucune flèche ; la vidéo ne dit jamais combien il y a de tensions.
- **Plus de pliage** de la raison en carte : la phrase du jour prend sa place, et la carte de « Toi » est déjà sur la table au plan 5.
- **Des gestes plus courts** et des légendes plus brèves (plan 2 : « Un jeu avec ton cercle. » ; plan 5 : « Tes proches répondent aussi. »).
- **La vidéo dure pourtant 3 s de plus** que la version 1 (70,5 s contre 67,5 s). Chaque plan repris est plus court ou égal, sauf le plan 6 (+0,8 s) ; le passage sur la phrase du jour et les curseurs ajoute 9,9 s. Le moment fort (toucher sur le « ? » à 51,20, « C'était Inès. » à 52,20) tombe vers 73 % de la vidéo.

## 3. Les arbitrages entre les rapports

1. **Les temps sont ceux d'UX ; les gestes, ceux de la Direction artistique, plus courts, glissés dans ces temps.** Chaque entrée commence à l'image d'UX ; chaque sortie finit à l'image d'UX, sauf le décalage du point 3. Légende : entrée 400 ms (montée de 16 px), sortie 250 ms ; téléphone : entrée 600 ms (montée de 96 px), sortie 450 ms ; table : 400 et 250 ms ; passage d'écran 360 ms ; soir 1 000 ms ; lampe de l'écran 900 ms ; lampe de la table 600 ms ; logo 700 ms. Un geste plus court laisse chaque texte lisible un peu plus longtemps que ce qu'UX a compté.
2. **Pas de pliage** (UX), et non un pliage raccourci (Direction artistique). La raison d'UX : « La 1.0 passe directement de « Valider » à l'écran 2.5. Plier la réponse avant aurait ajouté une étape que la 1.0 n'a pas. » L'orchestrateur ajoute que deux gestes de suite sur la même réponse ralentiraient le plan 4.
3. **Le mélange de la Direction artistique** : glissement de 360 ms, puis deux coupes de 400 ms, sans pause (sous 200 ms par trajet, les cartes sautent). Il dépasse de 160 ms la réserve d'UX : la table sort à 32,95 et le téléphone entre à 33,20 au lieu de 33,10. Le temps de lecture de la carte 1 n'y perd rien.
4. **Le retournement dure 19 images** (Direction artistique, correction 6 du Vérificateur), à partir de l'image 1 540 d'UX ; sous 8 px de haut, le rond vu par la tranche est masqué.
5. **« Suivant » s'atténue à 60 %** pendant que la lampe s'allume (Direction artistique), et non à 45 % (proposition du Vérificateur, correction 3) : à 60 %, le texte garde un contraste de 4,2:1.
6. **Une seule heure à l'image** (correction 4 du Vérificateur) : 12:30 pendant Répondre et la phrase du jour ; 08:10 pendant Deviner, effacée de 42,50 à 42,80 avec la légende 7, avant le soir ; aucune heure sur l'écran verrouillé, qui affiche « 18:00 » en grand ; 18:00 revient avec la révélation.
7. **La phrase du jour à 26 px dans la page** (52 px dans la vidéo, UX), et non 22 px (44 px, Direction artistique), avec l'équilibrage des lignes de la Direction artistique : elle tient sur les deux lignes que celle-ci visait, « Aujourd'hui, tu as fait passer / l'innovation avant la précaution. ». « Ta phrase du jour », au-dessus de la phrase, passe de 11,8 à 14 px (28 px, le plafond d'UX), et non 16 px (Direction artistique).
8. **Les raisons à 21 px dans la page** (42 px), le repli d'UX : à 22 px, la dernière passait sous la barre de « Valider ». L'écran des raisons est montré défilé de 20 pt, sans mouvement, pour que « Ta réponse sera définitive. » soit entière.
9. **Version B : la composition d'UX** (le sens du mot reste dans l'image finale, à la place de la promesse en petit), et non celle de la Direction artistique (le mot et son sens sortent, puis la promesse en petit entre). L'image finale a quatre éléments, comme en version A ; la Direction artistique déconseillait d'en mettre cinq, ce qui n'est pas le cas. Son autre objection tient : en version B, la promesse n'est plus sous le logo ; elle n'est dite qu'au plan 12.
10. **La police du grec.** Les polices du jeu ne portent pas le grec. La version B utilise Alegreya 700, tirée de la même source que les polices du jeu (Google Fonts, même commit, empreinte du fichier source identique à celle que `jeu/public/polices/polices.json` donne), réduite aux sept lettres du mot ; licence SIL OFL, jointe. Aucun dessin en plus du mot : ni colonnade (elle rappellerait la façade de l'Assemblée), ni reflet, ni tracé lettre à lettre. Le porteur proposait un petit dessin grec : la version B n'en a pas, le mot écrit en grec en tient lieu (Direction artistique). Un dessin figuratif demanderait un graphiste, donc une dépense à lui soumettre. Le début est écarté par UX et par la Direction artistique : la première image sert de vignette dans la messagerie, et la question « Tu crois connaître tes proches ? » doit venir en premier.

## 4. Ce qui a été mesuré dans le navigateur

- **L'accroche** tient sur une ligne : 926 px pour 952. **Les légendes** font toutes moins de 880 px par ligne (la plus longue, « Tes proches répondent aussi. », 767 px).
- **Les raisons** tiennent chacune sur deux lignes au plus ; la dernière finit 24 px au-dessus de la barre de « Valider ».
- **La phrase du jour** tient sur deux lignes ; le compte à rebours est dessous, entier.
- **Les curseurs** : les mots des deux bouts ne se touchent jamais ; le plus petit écart, entre « Décision locale » et « Décision nationale », fait 136 px.
- **Deviner** : comme en version 1, les trois cartes sont entières ; leurs réponses font deux, deux et une ligne.
- **Le mot grec** est dessiné par sa police (contrôle `document.fonts.check`), 200 px de large.
- **La croix de la révélation** est en x 837-925, y 486-574 : elle ne touche ni l'étiquette ni la pastille. **La notification** fait 212 px de haut.
- **Dans la vidéo encodée** (H.264, BT.709) : fond du jour lu #F1ECE7 pour #F2EEE8 ; fond du soir lu #1B1613 et #1A1512 pour #1C1612, soit 2 au plus par composante. Version A : 2 115 images ; version B : 2 211.
- **Le retournement**, contrôlé image par image de 1 539 à 1 560 : ellipse nette aux images 1 549 et 1 550, « I » entier à 1 559.
- **Contrastes, calculés** (rapport de luminance) : légendes du jour et mots des curseurs, 13,6:1 ; légendes du soir et promesse, 15,2:1 ; mot grec et « Fait pour l'iPhone. », 8,1:1 ; étiquette, 6,2:1 le jour et 7,1:1 le soir ; « Suivant » à 60 %, 4,2:1.

## 5. Ce qui n'est pas dans la 1.0 et appartient à la vidéo seule

La table, les ronds, les cartes, le mélange, les curseurs du plan 4b, l'étiquette, l'écran verrouillé, les légendes, la promesse, le logo et, en version B, le mot grec et son sens. Ne valent que dans la vidéo : les agrandissements de texte, l'épaisseur des doubles filets, « Suivant » atténué à 60 %, le retournement en 633 ms (450 ms dans la 1.0) avec le rond masqué sous 8 px, l'entrée en deux temps de « C'était Inès. » puis « Ça alors ! », et la lueur de la révélation, la même que celle de la 1.0, qui s'allume peu à peu (dans la 1.0, elle est là dès l'ouverture). Aucun fichier de l'application n'est modifié.

Ce qui est retiré des écrans de la 1.0, et rien d'autre : l'en-tête, le repère de la journée et la barre d'onglets. La mention de l'IA, « · auteur masqué » et la règle de Deviner restent visibles. Deux écrans sont montrés défilés, sans mouvement, comme un vrai téléphone qu'on a fait défiler : dans Deviner, « Famille » et « Hier : … · Relire » ne sont pas retirés, ils sont hors de vue ; dans l'écran des raisons, de même pour le haut de la page.

L'icône de la notification est l'icône « jour », celle que la 1.0 utilise à titre provisoire (D-050 : à confirmer).

## 6. Limites

- **La vidéo ne montre ni le vote de l'Assemblée, ni les auteurs, ni l'avis du cercle, ni les titres du dimanche** : le plan 10 a été coupé. Elle ne dit rien de faux, elle s'arrête à la première carte.
- **Les curseurs sont dessinés pour la vidéo.** L'écran du portrait arrive avec une mise à jour ; la phrase du dimanche n'est pas dans la 1.0 et n'est pas montrée.
- Les prénoms sont inventés, le texte aussi ; on ne voit pas de vote.
- **T01 est joué comme un texte du jour.** Dans le lot d'exemple, T01 est un texte d'entrée, et la 1.0 ne donne pas de phrase du jour aux textes d'entrée. La phrase montrée est celle qu'aurait un texte du jour.
- Le grain du soir (2,5 %) peut disparaître à la recompression de WhatsApp. La lisibilité des textes du téléphone, de l'étiquette et des doubles filets après la messagerie n'est pas mesurée : le porteur s'envoie la vidéo d'abord, pour voir ce qu'en fait la messagerie.
- **Hors vidéo, à signaler au Front-end** (Direction artistique) : sur l'écran du compte de la 1.0, ἔλεγχος s'affiche probablement dans une police de secours, les polices du jeu n'ayant pas le grec. Correction séparée, qui ne touche pas la vidéo.
- La musique n'est pas posée. Les points où elle devra se caler sont dans le découpage d'UX (partie 6) et les règles de montage dans le rapport de la Direction artistique (partie 1).
