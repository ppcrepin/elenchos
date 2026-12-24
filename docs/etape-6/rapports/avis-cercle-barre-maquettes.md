# La barre cumulative de l'avis du cercle : les maquettes

*Recopié par l'orchestrateur, d'après le rapport du constructeur des maquettes du 24 décembre 2026. Travaux en cours, non relus.*

## Les planches et les images

Tout est dans `(scratchpad de la session) maquettes-barre-cumulative/images/`.

**Planches**
- `(scratchpad de la session) maquettes-barre-cumulative/images/planche-A.png`
- `(scratchpad de la session) maquettes-barre-cumulative/images/planche-B.png`
- `(scratchpad de la session) maquettes-barre-cumulative/images/planche-C.png`
- `(scratchpad de la session) maquettes-barre-cumulative/images/planche-comparaison.png` : les trois variantes, cas 1 puis cas 5.
- `(scratchpad de la session) maquettes-barre-cumulative/images/planche-gros-plans.png` : la zone de l'avis seule, trois variantes × six cas. Je l'ai ajoutée parce que c'est là que les différences se voient.

**Images** (deviceScaleFactor 2), avec V = A, B ou C :
```
(scratchpad de la session) maquettes-barre-cumulative/images/V-1-famille-quatre-adopte-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-1-famille-quatre-adopte-360x640.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-3-amis-cinq-partage-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-4-bureau-trois-rejete-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-5-video-quatre-partage-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-6-voisins-quatre-coupe-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-7-trois-cercles-cercle-1-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-7-trois-cercles-cercle-2-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-7-trois-cercles-cercle-3-375x667.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-8-pire-cas-360x640.png
(scratchpad de la session) maquettes-barre-cumulative/images/V-9-voisins-tous-favorables-375x667.png
```
- Mesures : `(scratchpad de la session) maquettes-barre-cumulative/images/mesures.json`. Ce sont 72 prises : chaque cas, chaque variante, en 375 × 667 et en 360 × 640.
- Scripts, dans le même dossier : `barre.js` (le dessin), `maquettes.mts` (la scène et les mesures), `planches.mts` et `couleurs.mjs`. La scène est celle de `captures.mts` : la vraie application, contre le faux serveur des tests. La vraie règle `avisDuCercle` calcule l'avis. Le bloc des rangées est ensuite remplacé dans la page.

**Les cas**
- Les cas 1 à 5 sont ceux du brief.
- Cas 6 : Défavorable ×2 et Favorable ×2.
- Cas 7 : les trois écrans d'un soir à trois cercles, avec « Famille · cercle 1 sur 3 », « Amis · cercle 2 sur 3 » et « Bureau · cercle 3 sur 3 ». On a 13 points, et le premier avis vient après 16 gestes. Sur `main`, les cercles s'empilent encore sur un seul écran. J'ai donc donné à chaque cercle sa propre étape de vote, ce que fait le lot 3. C'était simple à monter.
- Pire cas, mesuré en plus : la condition 2 d'UX, avec un titre sur deux lignes, la ligne du vote la plus longue (un amendement), un nom de cercle de 42 signes avec le repère, et le nom le plus long sous le trait (« entre Très défavorable et Très favorable »), en 360 × 640.
- Cas 9, ajouté : tout le cercle répond Favorable. Il sert à comparer avec le cas 6 (voir les écarts).

## Le dessin appliqué (celui d'UX et de la direction artistique)

- **Les mots.** Le nom du cercle en étiquette. Puis la ligne « Ton cercle, lui, … » en second titre (`.ttl`, Alegreya gras). Au-dessus de la barre, en petit, sans capitales : « contre », « le milieu du cercle » et « pour ». Sous le trait, en gras, le nom du milieu, ou « entre Défavorable et Favorable ». Aucun chiffre, aucun pourcentage, aucun total.
- **La barre.** Elle prend toute la largeur : 343 px en 375, 328 px en 360. Elle fait 28 px de haut. Une fente de 2 px couleur du fond sépare deux morceaux. Une position sans réponse ne prend aucune place.
- **Le trait.** Il fait 2 px, couleur encre, avec un liseré de 1 px du fond. Il dépasse de 5 px au-dessus et au-dessous de la barre. Il est mesuré au milieu exact dans les 72 prises. En nombre impair, il tombe dans le morceau du milieu. Sur deux milieux, il tombe sur la fente (cas 5, 6 et pire cas).
- **VoiceOver.** L'étiquette de la barre (`role="img"`) reprend mot pour mot la phrase d'UX, par exemple : « Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre. » Avec deux milieux : « Au milieu du cercle : entre Défavorable et Favorable. … ». Les petits mots et le nom sous le trait sont cachés à VoiceOver.

**Mes écarts, et leur raison**
1. **Des coins de 7 px aux morceaux** (raison forte). Avec des coins à peine arrondis, le trait sur la fente et le trait dans un morceau donnent la même image au pixel près. La fente fait 2 px du fond, et le liseré du trait fait aussi 1 px du fond de chaque côté. En A, et en B quand les deux moitiés ont la même intensité, « Défavorable ×2, Favorable ×2 » se dessinait donc comme « Favorable ×4 ». Avec des coins de 7 px, on voit deux morceaux qui se touchent au trait : comparez les deux dernières colonnes de la planche des gros plans. L'indice reste discret, et les mots sous le trait portent le sens. La phrase d'UX « on voit le cercle coupé en deux, sans rien expliquer » n'est donc vraie qu'en partie, sauf en C.
2. **Le « miel clair » de Neutre, en B.** Je l'ai rendu par un fond pâle, à environ 25 % du miel, avec un liseré miel de 1 px. Un miel pâle tirant vers le crème ferait de Neutre le morceau le plus lumineux de la barre, à l'inverse de l'intention.
3. **Le mot du QCM proposé par UX est faux dans la palette du soir.** Pour B, UX écrit « plus foncée aux deux bouts ». Sur le fond brun, les deux « Très » sont les morceaux les plus vifs, pas les plus foncés. Je propose « plus vive aux deux bouts » ; c'est le titre des planches.

## Les variantes

Aucune ne défile, dans aucun cas ni aucune taille. Les 72 prises donnent `scrollHeight` = `clientHeight` pour le corps et pour la page, sans défaut à la vérification d'écran ni erreur. La place libre en bas est la même dans les trois variantes : 186 px en 375 × 667 et 179 px en 360 × 640. Au pire cas, il reste 111 px et 104 px, loin des 24 px qu'UX demande.

Les contrastes sont mesurés contre le fond le plus clair relevé près de la barre, sous le halo de la lampe (#362A1B).

- **A. Une seule couleur, en morceaux séparés.** Le miel partout, des fentes entre les morceaux. On lit où tombe le trait, et en combien de morceaux le cercle se partage. On ne sait pas quel morceau est quelle position, sauf celui du milieu, nommé. Dans le cas 1, Défavorable ressemble à Très défavorable. Contraste 7,4 pour 1. Respecte D-012 à la lettre.
- **B. Une seule couleur, plus vive aux deux bouts.** C'est elle qui est symétrique : les deux « Très » en miel plein (#E9B45A, 7,4 pour 1), Défavorable et Favorable en miel moyen (#A27D42, 3,7 pour 1), Neutre en miel pâle cerclé de miel (fond 1,3 pour 1, liseré 7,4 pour 1). On voit d'un coup les avis tranchés aux bouts et le neutre « creux ». Les deux côtés ont la même couleur. **Mon jugement de direction artistique** : B touche la lettre de « aucune couleur ne distingue une position d'une autre », puisque l'intensité sépare « Très », simple et Neutre. Elle ne touche pas son but : aucun côté, contre ou pour, n'a sa couleur. Il n'y a qu'une teinte, et aucun drapeau. C'est à dire au porteur.
- **C. Cinq couleurs.** Bleu canard côté « contre » (#69B2BF, #668E95), gris de lin au milieu (#7E7974), ocre côté « pour » (#9F7F64, #D29661). Les contrastes vont de 3,2 pour 1 (le gris, le plus faible) à 5,8 pour 1. **Elle modifie D-012**, une décision du porteur.
  - Pourquoi cette palette : j'ai écarté toute la liste d'UX (rouge, rose, bleu marine, vert, orange vif, violet). J'ai écarté aussi le brun, à cause de son sens politique en France et de sa ressemblance avec le fond. J'ai écarté le bleu ardoise, parce qu'avec l'ocre il forme le bleu et jaune de l'Ukraine. Le milieu est gris, et non blanc, pour ne pas former de drapeau à trois bandes.
  - Ce qu'elle garde de mauvais : une opposition du froid et du chaud qui dessine deux camps (l'objection d'UX tient). Un bleu canard que certains liront vert, ou bleu. Un ocre proche du miel du bouton « Suivant », que le côté « pour » partagerait. Une ressemblance lointaine avec l'Irlande. J'ai essayé une palette olive et lilas ; elle est écartée, car le vert et le violet sont sur la liste.

## Ma recommandation : B

- **En trois secondes.** Dans les trois variantes, l'œil prend la ligne en titre, puis le trait, puis le nom dessous. B ajoute, sans légende, comment le cercle s'est partagé : des avis tranchés, modérés ou neutres. A ne le montre pas. C le montre mieux, mais en deux camps colorés.
- **Dans la vidéo, 3 à 4 s.** B reste dans l'univers du soir, en miel sur brun, et se lit comme un seul objet avec un trait. C est la plus voyante, mais elle ressemble le plus à un sondage, ce que le scénario de la vidéo voulait éviter. A passe aussi, mais elle est plate.
- **VoiceOver.** C'est la même phrase pour les trois, celle d'UX, mot pour mot. La couleur n'y change rien. Rien ne départage les variantes ici.
- **Le coût, en estimation.**
  - Pour A et B, c'est le même travail : réécrire `graphiqueDeLAvis` (environ 40 lignes) et environ 12 lignes de CSS. Il faut aussi les clés de texte nouvelles (« contre », « pour », « le milieu du cercle », « entre {A} et {B} », « Au milieu du cercle : ») et la ligne en `.ttl`.
  - Les tests touchés sont dans un seul fichier, à deux endroits (`tests/navigateur/revelation.test.ts`).
  - Il n'y a rien à changer au serveur ni au contrat : `comptes` et `milieu` sont déjà envoyés.
  - B ajoute deux nuances de miel, et non une teinte nouvelle.
  - C coûte le même code, plus la décision du porteur et une vérification de la palette avec de vraies personnes.

## Décisions antérieures touchées

- **D-025** : la forme était laissée à UX et à la direction artistique. Le porteur la choisit : la barre cumulative et son trait médian. C'est à inscrire comme sa décision.
- **D-012**, « aucune couleur ne distingue une position d'une autre » : A la respecte. B en touche la lettre, pas le but ; c'est à dire au porteur. C la modifie : c'est au porteur de trancher, et C ajoute cinq couleurs à l'univers.
- **Remplacés**, et ce sont des propositions, pas des décisions : les cinq rangées de `docs/etape-6/mots-etape2.md` partie 15, « le milieu » au bout d'une rangée, et la phrase VoiceOver « Au milieu : … ». S'ajoutent aussi les mots nouveaux listés plus haut.
- **Tenues** : D-112, rien ne défile, mesuré ; D-123, les couleurs du soir sont inchangées ; D-116 point 5 d, le repère ; D-011, aucun chiffre. Les longueurs laissent toujours compter les réponses dans un petit cercle, comme avant, ce que D-025 accepte.
- **D-116 point 2 h** (un écran par cercle) est simulé, pas construit sur `main`.

## Limites

- Tout est rendu dans Chromium, ni WebKit ni un vrai iPhone, et avec la taille de texte par défaut. Le texte agrandi n'est pas essayé (D-112 point 3).
- Les contrastes dépendent du halo, qui bouge avec la hauteur de l'écran. Je les ai mesurés sur les prises.
- Les associations de C (partis, drapeaux) viennent de mon seul jugement, non vérifié auprès de vraies personnes. La lecture par les daltoniens n'est pas simulée.
- À tester avec cinq personnes qui n'ont jamais joué :
  - le contresens principal : lire le centre de la barre comme « Neutre » ;
  - « le milieu du cercle » ;
  - « contre » et « pour », qu'on pourrait lire comme une gauche et une droite politiques ;
  - l'indice des coins dans les cas « coupé en deux ».
- Plus visible, la barre montre plus nettement la réponse de chacun dans un cercle de trois. En B, les avis « Très » ressortent. Juridique devrait le savoir.
- Il reste environ 180 px vides en bas. La barre pourrait passer à 32 px pour la vidéo ; je ne l'ai pas tranché. L'animation de la vidéo n'est pas dessinée.
- Les données sont inventées. Aucun fichier du dépôt n'est modifié ; `git status` est vide.
