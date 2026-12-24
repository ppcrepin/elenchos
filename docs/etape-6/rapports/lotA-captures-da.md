<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Direction artistique : Aujourd'hui, carte passée, sans réseau, visages

J'ai regardé les 32 captures : Deviner en 375 × 667 et en 360 × 640, et le défi sans réseau. Sur la branche principale, j'ai lu le `style.css` du dépôt, pas celui de la copie du lot A, que je n'ai pas cherchée. Les classes sont donc nommées par leur rôle. Les pixels sont mesurés à l'œil sur les captures, à 1 px près.

## 1. La carte passée

**Ce qui va.** « Passée » est à la place de « Passer », gris, droit, sans soulignement : on lit un état, pas un lien. Le « – » dans le rond de la rangée suffit à repérer la carte de loin. Le titre de la position reste à l'encre.

**Ce qui ne va pas.**
- **Les visages à 0,6 parlent la langue des boutons inactifs.** Dans ce système, l'inactif s'écrit par l'opacité : 0,4 pour les boutons, 0,35 pour un visage posé ailleurs. À 0,6, les visages disent « fermé ». Ce sont pourtant les seuls gestes qui reprennent la carte. Game design et UX ont raison.
- **C'est aussi une faute d'accessibilité.** Calcul à la main, en clair : les prénoms gris à 0,6 tombent à 2,6:1 sur le blanc de la carte, sous le seuil de 4,5. La raison à 0,6 tombe à 4,2:1, sous le seuil aussi. En sombre, la raison passe (5,8:1).
- **La différence disparaît entre libre et pris.** Hugo, posé ailleurs, tombe à 0,35 × 0,6 ≈ 0,21. On ne le voit presque plus, et on ne le distingue plus bien des visages libres.
- Le rapport dit que seuls les visages sont à 0,6. Sur la capture, la raison est estompée aussi.

**La règle.** On estompe ce qu'on lit, jamais ce qu'on touche.
- Les visages gardent l'aspect qu'ils ont sur une carte encore vide. Un visage posé ailleurs reste à 0,35, comme sur les autres cartes.
- Seule la raison passe en gris, par sa couleur et non par l'opacité. Contraste : 6,2:1 en clair, 7,1:1 en sombre.
- Ne changent pas : le titre (encre, gras), « Passée », la languette, le rond « – ». « Devine aussi pourquoi », s'il est présent, ne change pas non plus : c'est un geste.
- Remplacer la règle actuelle `.guess.passee … { opacity: 0.6 }` par :
```css
/* Une carte passée : on estompe ce qu'on lit, jamais ce qu'on touche. */
.guess.passee .faces { opacity: 1; }
.guess.passee .{raison} { opacity: 1; color: var(--muted); } /* le texte entre guillemets */
```
- Coût : 0 px.

## 2. Le message sans réseau

**Ce qui va.**
- Il se lit : une ligne aux deux largeurs, encre sur lin, environ 14:1.
- Il ne fait pas peur : pas de rouge (D-012), pas d'icône, et des mots calmes.
- En tête d'Aujourd'hui, rien d'important ne se perd :
  - l'onglet souligné nomme toujours l'écran, et la frise reste ;
  - « Revoir la révélation › » ne s'ouvrirait pas ;
  - le jour, « jeudi », est la seule vraie perte, et elle est mineure.
- Dans la ligne d'avis, il ne cache rien : cette ligne était vide.

**Ce qui ne va pas.**
- **Il a l'air d'une phrase du jeu.** Même police, même taille, et à l'encre, donc plus visible que les phrases grises du jeu.
  - Sur la réponse reprise du défi, il suit « Elle vaut aussi pour ce défi. » et se lit comme la phrase suivante.
  - Sur la révélation du défi, il se lit comme la fin de la révélation.
  - En tête de Deviner, il se lit comme un sous-titre qui aurait remplacé le titre.
- **Un même état a deux dessins.** Sur le texte et l'avis du défi, c'est une bande blanche avec un filet. Ailleurs, c'est une ligne nue. Le joueur doit apprendre deux signes pour une seule chose.
- **Il semble expliquer le bouton grisé**, sur la raison et le pari du défi : « Pas de connexion », juste au-dessus de « Valider » grisé. Or le bouton est grisé parce que rien n'est choisi.
- Quand « Pas encore envoyé… » le remplace, plus rien ne montre un état du réseau. UX l'avait déjà relevé.

**La correction.** Donner aux deux places le dessin du bandeau : fond de carte et filet fin, d'un bord de l'écran à l'autre. Le dessin est peint hors du flux, donc la ligne garde sa hauteur.
- Une bande pleine largeur ne ressemble pas à une option de réponse : les options sont des cartouches blancs en retrait, aux coins arrondis.
- La même règle sert à « Pas encore envoyé… », au serveur muet et à « Trop de demandes ».
- Elle ne sert pas aux phrases du jeu, comme la phrase de retour d'un défi.
- Une ligne vide ne porte pas la classe : sinon, une bande blanche vide s'afficherait.
```css
/* Un état du système posé dans une ligne existante : le dessin du bandeau (N18), peint hors du flux. */
.reseau-sur-place {
  margin-inline: calc(-1 * var(--gouttiere)); padding-inline: var(--gouttiere);
  background: var(--fill); color: var(--ink);
  box-shadow: 0 0 0 3px var(--fill);       /* 3 px d'air au-dessus et au-dessous, sans hauteur */
  outline: 1px solid var(--line); outline-offset: 3px;   /* le filet ; les côtés sortent de l'écran */
}
```
- La peinture déborde de 4 px. Les écarts voisins font 8 à 10 px (`.bas`, `.corps`), donc il reste au moins 4 px de lin avant le bouton.
- À vérifier sur capture : en tête d'Aujourd'hui, le filet du bas ne doit pas toucher le halo du rond 1. S'il le touche, passer l'ombre et le décalage à 2 px.
- Coût : 0 px.

## 3. Les visages en cinq colonnes

**Ce qui va.**
- Les colonnes sont égales, les ronds sont alignés, et la colonne du milieu tombe sous celle de la rangée.
- La dernière rangée reste alignée à gauche, sur les colonnes. Il faut la garder ainsi, et ne pas la centrer.
- Les initiales restent entières. La coupe « Jean-Baptis… » se lit bien, sur une ligne, avec le vrai signe « … ».

**Ce qui ne va pas.**
- **Deux noms longs se touchent.** Entre « Jean-Baptiste » et « Anne-Sophie », il reste environ 7 px en 375 de large et environ 5 px en 360, à peine plus qu'une espace. L'œil lit « Jean-Baptiste Anne-Sophie » comme une seule légende.
- **Le nom flotte entre deux ronds.** Il est à environ 4 px de son rond et à 4,5 à 7,5 px du rond de la rangée suivante, les jambages compris. Le nom appartient mal à son visage.

**La correction.**
```css
/* 8 px au moins entre deux noms voisins, pris dans la colonne. */
.guess .faces .cap { padding-inline: 4px; box-sizing: border-box; max-width: 100%; }
/* Le nom colle à son rond : les 2 px du visage passent entre les rangées. */
.guess .faces .face { row-gap: 0; }
.guess .faces { row-gap: calc(/* écart actuel */ + 2px); }
```
- Coût en hauteur : −2 px sur la grille.
- La coupe faite par le script, au milieu, doit mesurer la largeur du nom sans ses 8 px de marge. Sinon le « … » tombe dans la marge.
- Ce que ça coûte en mots, estimé : « Jean-Baptiste » se coupe aussi en 375, et « Anne-Sophie » en 360. Je l'assume : un nom coupé sous ses initiales vaut mieux que deux noms entiers lus comme un seul.

## Décisions antérieures touchées

- D-116, point 2 c (« Passée ») : tient.
- D-116, point 1 b : il laissait la mise en page du cas sans réseau « à trancher à part ». Ceci en est la part de la Direction artistique.
- N18 : le dessin du bandeau s'étend aux places en ligne. Le bandeau lui-même ne change pas.
- D-012 : tient. Aucune couleur, police ni taille nouvelle.
- D-112 : tient. 0 px ajouté, 2 px rendus sur la grille.
- D-014 (2.1, 5.8) : déjà touchée par le lot A pour la grille. Mes retouches restent dedans.

## Limites et doutes

- Je n'ai pas lu le CSS de la copie du lot A. Les contrastes sont calculés à la main, à partir des variables de la palette.
- Je n'ai vu ni Répondre ni l'attente sans réseau, ni le mode sombre, ni la coupe au milieu, ni les noms sur deux lignes (cinq visages ou moins).
- Le débord peint (ombre et contour) est à vérifier sur un vrai iPhone, car les captures viennent de Chromium.
- À tester avec de vraies personnes :
  - Sur une carte passée, touche-t-on un visage pour la reprendre ?
  - La bande du réseau se lit-elle comme un état, ni comme un bouton ni comme une alerte ?
  - Un nom coupé après 8 ou 9 lettres, avec ses initiales, se reconnaît-il dans un vrai cercle ?
- Les captures n'ont pas été modifiées, et j'ai recopié de leurs textes seulement les phrases du jeu, aucun texte politique. Captures regardées : `(scratchpad de la session) lotA-captures-t3/`.
