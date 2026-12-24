<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La barre en cinq nuances et le dessin grec : l'avis de la direction artistique

Je lis le message du porteur comme vous, avec deux précisions :
- Son « dégradé » veut dire cinq nuances franches, une par réponse, et non un fondu continu le long de la barre. Avec un fondu, la couleur d'un morceau dépendrait de sa place dans la barre, et non de la réponse.
- Il demande que la longueur suive le nombre de personnes : c'est déjà le cas.

## 1. Les cinq nuances

**Les valeurs.** Les contrastes sont calculés avec la formule WCAG 2, celle de `couleurs.mjs`. Ils ne sont pas mesurés sur une capture : le constructeur doit les remesurer sur ses prises.

| Réponse | Nuance | Hex | Clarté (0 à 100) | Sur #362A1B (fond le plus clair, sous la lampe) | Sur #1C1612 (fond uni) |
|---|---|---|---|---|---|
| Très défavorable | miel 1 | #9A7640 | 52,1 | 3,35 | 4,30 |
| Défavorable | miel 2 | #B38A48 | 60,1 | 4,42 | 5,67 |
| Neutre | miel 3 | #CD9F51 | 68,3 | 5,77 | 7,40 |
| Favorable | miel 4, le miel du jeu | #E9B45A | 76,5 | 7,41 | 9,50 |
| Très favorable | miel 5 | #F2CF8E | 84,7 | 9,37 | 12,01 |

- **Une seule teinte.** Les cinq nuances gardent celle du miel (36 à 39° en teinte TSL). Seule la clarté change, par pas égaux. Le miel du jeu en est une, inchangée.
- **Des aplats seulement.** Ni fondu ni reflet dans un morceau : on croirait de l'or et du bronze, donc un classement.
- **Ce qui ne change pas.** Les fentes de 2 px couleur du fond. Les coins de 7 px. Le trait de 2 px en encre #F2ECE3, avec son liseré de 1 px en #1C1612, qui dépasse de 5 px.
- **Ce qui part.** Le liseré de Neutre de la variante B : miel 3 tient seul.
- **Le trait.** Sur miel 1, l'encre fait 3,55 pour 1. Sur miel 5, elle ne fait que 1,27 pour 1 : c'est le liseré qui dessine le trait (12 pour 1).
- **Le cercle coupé en deux** se voit maintenant sans l'aide des coins : de chaque côté du trait, deux nuances différentes.

**Le sens : le plus foncé à gauche (Très défavorable), le plus clair à droite (Très favorable).**
- Sur un fond sombre, l'œil lit « plus clair, c'est plus ». La barre se lit donc comme une quantité d'accord avec un texte, et non comme un jugement sur les gens. Le sens inverse obligerait à apprendre une règle à rebours.
- Le côté clair n'appartient à aucun camp. L'auteur est masqué. Être favorable, c'est soutenir un texte dont on ne connaît pas l'auteur, et c'est un autre texte le lendemain. L'Assemblée en adopte et en rejette au moins un tiers de chaque.
- Il n'y a qu'une teinte, sans chaud contre froid. Rien ne fait drapeau ni gauche contre droite, ce que craignait le porteur.
- Le plus foncé reste un miel éclairé (3,35 pour 1), pas une ombre. Les pas sont égaux : aucun bout ne ressort plus que l'autre.
- **Dit franchement : aucun sens n'est neutre.** Le clair attire l'œil. À parts égales, le côté favorable paraîtra un peu plus présent. Le trait et le nom dessous portent le résultat. C'est à tester.
- **Écarté : le miel au milieu, sur Neutre.** La couleur du jeu n'aurait alors aucun côté. Mais le clair ne peut guère dépasser le miel sans se confondre avec l'encre du trait. Les pas tomberaient à 6,75, trop proches sur un téléphone.
- **Conséquence :** le bouton « Suivant » a le même miel que Favorable. Je ne crois pas que cela trompe ; je le signale.

**L'écart entre voisines et le daltonisme.**
- **L'écart.** D'une nuance à la suivante, la clarté monte de 8,0 puis 8,2, 8,2 et 8,2. Le contraste entre deux voisines est de 1,32, 1,31, 1,28 et 1,26 pour 1. C'est moins que 3 pour 1, et c'est admis pour deux raisons :
  - la fente sépare les morceaux ;
  - la couleur ne porte jamais seule l'information : l'ordre est fixe, et il y a la légende, le nom sous le trait et la phrase de VoiceOver.
- **Le daltonisme.** Les nuances se séparent par la clarté seule, puisqu'elles ont une seule teinte. Le rouge-vert, le bleu-jaune et la vision sans couleur gardent donc l'ordre du plus sombre au plus clair. C'est un raisonnement, pas une simulation. Le constructeur passe les prises au simulateur de vision de Chromium : protanopie, deutéranopie, tritanopie, achromatopsie.
- **Le point faible : reconnaître une nuance seule quand ses voisines manquent.** Exemple : Défavorable avec seulement Très favorable. Les bouts et le miel se reconnaissent ; 2 contre 3, ou 3 contre 4, moins bien.
- **On ne peut pas faire mieux.** En bas, il faut 3 pour 1 au moins ; en haut, l'encre du trait bloque. Cinq nuances d'une seule teinte sur ce fond ne s'écartent pas davantage.
- **Les pièges de couleur.**
  - Miel 1 est un ocre foncé, pas un brun, couleur qui a un sens politique en France : il ne faut pas le foncer davantage.
  - Aucune nuance ne tourne vers l'orange ou le rouge (on retrouverait « rouge et jaune »), ni vers l'olive (le vert).
- **Où elles servent.** Seulement dans cette barre et sa légende. Les réponses ne prennent pas ces couleurs ailleurs : ni dans Répondre, ni dans Deviner, ni dans Moi.

## 2. Le dessin grec

**Le Colisée, à dire au porteur :**
- Le Colisée est romain. Il est à Rome et a été inauguré en l'an 80, sous l'empereur Titus.
- Il servait aux combats de gladiateurs et aux chasses d'animaux.
- La démocratie grecque, c'est Athènes, plus de cinq siècles plus tôt.
- Une arène montre un combat : c'est le contraire d'un jeu entre proches.

Note pour vous : on le lui a déjà dit en décembre, à propos de la version grecque de la vidéo. Le redire sans « comme je vous l'ai dit ».

**La place, commune aux trois dessins**
- **Où.** Sous le bloc du cercle : après le nom sous le trait, et après la légende si elle est dessous. Centré sur la largeur, le haut à 40 px du bloc. Plus près, il se lirait comme un signe attaché au nom du milieu.
- **Quand.** Il ne s'affiche que s'il reste au moins 112 px entre le bloc et le bouton : 40 px d'écart, 48 px de dessin, 24 px de marge. Sinon, il n'est pas dessiné, et rien ne défile.
  - Mon estimation, une fois la légende posée : il s'affiche dans les cas courants (environ 145 à 155 px libres) et disparaît au pire cas (environ 65 à 75 px).
  - Si un écran du soir ne peut pas l'afficher, aucun ne l'affiche : sinon il apparaîtrait sur un cercle et pas sur l'autre.
- **Comment.** Immobile, identique chaque soir quel que soit le résultat (jamais un vase plein ou vide), caché à VoiceOver.
- **Couleur.** Étain du soir #B8ACA2 : 6,3 pour 1 sur #362A1B, 8,1 pour 1 sur #1C1612. C'est une couleur de la palette, plus discrète que l'encre.
  - Jamais en miel ni dans l'une des cinq nuances : on y lirait une sixième réponse.
  - Jamais dans un rond : un signe grec en jaune, dans un rond, sur fond presque noir, c'est l'esthétique identitaire.
- **Ni dans l'en-tête, ni sur l'icône, ni dans le logo.** Ce n'est pas un second emblème.
- **Vidéo.** Seulement dans l'écran du téléphone, si l'avis du cercle entre dans le film (son scénario l'avait laissé dehors). À la taille de l'écran, jamais seul, jamais agrandi, jamais près de ἔλεγχος à la fin.

**A. L'amphore et le caillou (Recommandé)**
- **L'histoire, pour le porteur.** Le mot grec qui veut dire « voter » vient de psêphos, le caillou. Dans les tribunaux du peuple, à Athènes, chaque juré déposait le sien dans une amphore. L'assemblée, elle, votait surtout à main levée.
- **Pourquoi celui-là.**
  - C'est un objet de table, donc de La Tablée.
  - Il se lit « grec » d'un coup d'œil.
  - Le caillou dit le vote de chacun, sans bâtiment ni État.
  - Le caillou est un rond, comme les visages et le logo : c'est la forme propre au jeu.
- **Le dessin.** Une boîte de 40 × 48 px, axe à x = 20, tout est symétrique. Trait de 1,5 px en #B8ACA2, bouts et angles arrondis, sans remplissage sauf le caillou.
  1. **Le caillou**, plein, sans trait : `M17,3.2 C17,1.4 18.6,0.6 20.2,0.6 C22.2,0.6 23,1.8 23,3 C23,4.6 21.6,5.4 19.8,5.4 C18.2,5.4 17,4.6 17,3.2 Z`. Il fait environ 6 × 4,8 px, irrégulier exprès, pour ne pas faire pièce de monnaie.
  2. **La lèvre** : de (14,5 ; 9) à (25,5 ; 9).
  3. **Le col** : de (16 ; 9) à (17 ; 15), et de (24 ; 9) à (23 ; 15).
  4. **La panse et le pied**, en un tracé fermé (la fermeture dessine l'épaule) : `M17,15 C11,16 9,20 9,25 C9,34 13.5,40.5 17,43 L15.5,46 L24.5,46 L23,43 C26.5,40.5 31,34 31,25 C31,20 29,16 23,15 Z`.
  5. **La ligne du pied** : de (17 ; 43) à (23 ; 43).
  6. **Les anses** : `M16.3,11 C12,11 10.8,13.8 12.6,16.7` et `M23.7,11 C28,11 29.2,13.8 27.4,16.7`.
  - **Les proportions.** Le vase fait 37 px de haut et 22 px de large au plus. Sa partie la plus large est à 43 % de la hauteur. Le pied fait 9 px de large.
  - **Ce qu'il n'a pas** : ni frise, ni bande, ni personnage, ni or.
- **Les risques.**
  - Une urne peut faire « application pour voter », pendant la présidentielle.
  - Un rond qui tombe dans un pot peut faire tirelire.
  - Il peut faire musée ou restaurant grec.
  - J'avais écrit qu'une amphore tracée par programme reste « au niveau d'une icône de banque d'images ». C'était un défaut pour un plan de vidéo de 1080 px. Pour une icône de 48 px dans l'application, c'est le bon registre : je révise cette note pour cet écran.

**B. La chouette du soir**
- **Le dessin.** Une boîte de 36 × 48 px, trait de 1,5 px en étain.
  - Le corps : un œuf debout de 26 × 40 px, le haut aplati, sans aigrettes.
  - Les yeux : deux cercles de rayon 5, centrés en (13 ; 16) et (23 ; 16), avec des pupilles pleines de rayon 1,8.
  - Le bec : un V de (16,5 ; 21) à (18 ; 24) puis à (19,5 ; 21).
  - Les ailes : un arc de chaque côté.
  - Les pattes : deux traits de 3 px.
- **Pour.** C'est l'oiseau d'Athéna, sur les monnaies d'Athènes. Elle s'envole « à la tombée de la nuit », comme la révélation de 18h.
- **Pourquoi pas.**
  - Une application quotidienne avec une chouette, c'est Duolingo, connu pour ses rappels de chaque jour, comme notre message de 18h.
  - Deux grands yeux qui fixent le cercle, c'est un juge.
  - Elle évoque la sagesse d'école.
  - Son lien avec la démocratie est faible : elle dit Athènes, pas le vote.

**C. Les cailloux seuls**
- **Le dessin.** Sept ovales pleins en étain, de 5 à 11 px, un peu tournés, en grappe lâche de 48 × 20 px, la masse centrée.
  - Jamais trois alignés : on lirait « … », le menu ou le chargement.
  - Jamais empilés : on lirait le zen.
- **Pour.** Le plus sobre, le plus proche de La Tablée.
- **Pourquoi pas.**
  - Sans explication, personne n'y voit ni la Grèce ni le vote.
  - Sous une légende de petits morceaux, on peut les prendre pour une sixième entrée.
  - C'est le repli si l'amphore paraît trop présente.

**Écartés**
- **Le Colisée** : romain, et c'est une arène.
- **La colonnade, le temple, le fronton** : la façade du Palais-Bourbon, logo de l'Assemblée ; aussi les banques et les tribunaux. C'est l'institution.
- **La tribune de la Pnyx et le théâtre** : dessinés, c'est un hémicycle. La tribune seule se lit comme un podium.
- **Le tesson** : on y écrivait un nom pour bannir quelqu'un.
- **Une lettre grecque seule** : le φ est le logo de La France insoumise, le λ celui des identitaires.
- **Le laurier, l'olivier** : l'emblème de la République, et le vert.
- **Le casque, le bouclier** : l'imagerie identitaire.
- **La frise** : le porteur l'a écartée avec la version grecque de la vidéo, et elle ne dit pas la démocratie.

## 3. La légende : l'avis de la direction artistique

- **Les mots du jeu**, ceux de la liste de Répondre, de « Très défavorable » à « Très favorable ». Ce sont des réponses à un texte, pas des côtés.
- **Ce qu'elle ne montre jamais** : ni « pour », ni « contre », ni flèches, pouces, plus et moins, ou coches.
- **Cinq entrées égales, sur une seule ligne**, dans l'ordre de la barre, à espaces égaux. Neutre n'est pas mis à part. Sur deux lignes, la légende se couperait en deux camps.
- **Chaque entrée** : un petit morceau de la forme de ceux de la barre (20 × 8 px, coins de 2 px), et le mot dessous.
  - Le mot est en étain du soir, à 0,78 rem, avec la même graisse pour les cinq.
  - « Très » passe à la ligne au-dessus du reste si besoin.
  - Les mots ne prennent pas les nuances.
- **Toujours les cinq**, même les réponses absentes : c'est une clé, pas une donnée.
- **Pas juste au-dessus de la barre.** L'entrée Neutre tomberait sur le trait et nourrirait le contresens relevé par UX : « le milieu de la barre, c'est Neutre ». Plutôt sous le nom du milieu, à 16 px au moins, plus petite et plus pâle que lui.
- **Cachée à VoiceOver** : la phrase lue dit déjà tout.

## Décisions antérieures touchées

- **D-012**, « aucune couleur ne distingue une position d'une autre » : modifiée par le porteur, pour cette barre et sa légende seulement.
  - Tenus : « une seule teinte, jamais deux qui forment un drapeau », et rien qui évoque un parti (D-047, point 2).
  - Le reste du jeu garde la règle.
- **D-025**, « une seule teinte » pour la forme : tenu.
- **D-123** : le fond, l'encre, l'étain et le miel ne changent pas. La palette du soir gagne quatre nuances de miel, réservées à la barre.
- **D-011 et D-014** : l'écran de la révélation gagne une légende et un dessin, à la demande du porteur.
- **D-112** : tenu par la règle d'affichage du dessin, absent quand la place manque.
- **D-106**, rien d'animé : tenu.
- **D-050**, le logo et l'icône : inchangés.
- **D-086**, la fin de la vidéo : inchangée.
- **D-090, point 2** : la version grecque de la vidéo a été écartée.
  - Le dessin vit dans l'application. Il n'entrerait dans la vidéo qu'avec l'écran de l'avis du cercle, si cet écran y entre.
  - Ce sera à dire au porteur à ce moment-là.
- **Remplacés** (ce sont des propositions, pas des décisions) :
  - les mots « contre » et « pour » ;
  - le liseré de Neutre de la variante B ;
  - le refus, par UX, d'un dégradé d'un bout à l'autre ;
  - ma note « amphore : le musée », revue pour cet écran.

## Limites

- **Contrastes et daltonisme** : calculés, ni mesurés ni simulés. Le halo bouge avec la hauteur de l'écran. Il faut les remesurer en 375 × 667 et en 360 × 640.
- **La place** : l'estimation de 30 à 40 px pour la légende dépend du dessin qu'UX en fera.
- **Le dessin** : je n'ai pas vu l'amphore rendue. Il faut la regarder en taille 1, 2 et 3, et vérifier que le caillou se lit comme un caillou, pas comme un point ou une pièce.
- **Des faits cités de mémoire** :
  - le Colisée et Titus ;
  - le psêphos, et les amphores des tribunaux, d'après Aristote ;
  - le φ et le λ ;
  - la chouette de Duolingo ;
  - le logo de l'Assemblée, tel que votre brief le décrit.
- **La barre suppose les couleurs du soir.** Si elle s'affiche un jour aux couleurs du jour, il faudra une autre série de nuances. C'est une hypothèse.
- **Dans un cercle de trois**, chaque morceau est une personne, et sa nuance nomme maintenant sa réponse. C'est autant que les cinq rangées acceptées par D-025, mais plus que la variante A. Juridique devrait le savoir.
- **À tester avec cinq personnes qui n'ont jamais joué** :
  - un cercle coupé entre Très défavorable et Très favorable : « Ton cercle penchait-il d'un côté ? » (le côté clair est-il surévalué ?) ;
  - « Quelle réponse est ce morceau ? », sur Défavorable seul avec Très favorable (2 contre 3) ;
  - « Gauche foncée, droite claire : ça te fait penser à la politique ? » ;
  - « Ce petit dessin, ça te fait penser à quoi ? » Échec si la réponse est : tirelire, pot, restaurant, élection officielle.

Sources lues :
- docs/etape-6/rapports/avis-cercle-barre-maquettes.md
- docs/etape-6/rapports/avis-du-cercle-barre-ux.md
- docs/etape-6/video-grecque.md
- docs/etape-6/rapports/video-grecque-da.md
- docs/etape-6/rapports/video-nom-grec-da.md
- docs/etape-6/rapports/video-charte-visuelle.md
- docs/etape-6/rapports/couleurs-du-soir-question-da.md
- (scratchpad de la session) maquettes-barre-cumulative/barre.js
- (scratchpad de la session) maquettes-barre-cumulative/couleurs.mjs
- docs/decisions.md : D-012, D-025, D-047 à D-050, D-084 à D-093, D-098 à D-106, D-110 à D-112, D-123

Je n'ai pas relu en entier `projet.md`, `produit.md` et `vision.md` : seulement une recherche ciblée dans `projet.md`.
