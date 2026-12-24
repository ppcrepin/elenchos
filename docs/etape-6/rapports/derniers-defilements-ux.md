<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les derniers défilements : les réponses d'UX

Ce rapport s'ajoute au premier (la revue du lot A), déjà rendu. Les chiffres suivent l'erratum du lot A : les restes positifs sont baissés de 8 px, les défilements ne changent pas. Tous les gains sont calculés, rien n'est mesuré.

## 1. L'attente, trois pseudos de 24 signes : la phrase « déjà joué » sur trois lignes

**Je recommande une coupe, sans mot nouveau.** La phrase « déjà joué » ne dépasse jamais deux lignes. Si les noms la font passer à trois, elle ne nomme que le premier, puis « et {n} autres » :
« Marie-Charlotte Dupontel et 2 autres ont déjà joué. »

- Les clés existent déjà : `R.attente.etAutres` (« {premiers} et {n} autres ») avec le premier nom seul, puis `dejaJouePlusieurs`.
- La règle ne joue qu'à partir de trois noms. Deux noms de 24 signes tiennent toujours en deux lignes, donc n vaut au moins 2 et il ne faut pas de singulier.
- Elle vaut pour toutes les lignes « déjà joué », y compris « Famille · … » dans les cercles de trois ou plus.
- Le seuil se fixe sur la place réelle : le Front-end mesure la ligne. Un nombre de signes ne suffit pas, car la place dépend du nombre de ronds (de un à cinq) et de la largeur de l'écran.
- On ne perd que des noms en toutes lettres. Les ronds montrent encore leurs initiales. Aucun pseudo n'est modifié.
- **Gain : 21 px.** Sur l'iPhone SE, le défilement de 8 px devient 13 px libres. En 360 × 640 dans Chrome, il faut aussi le point 2 : −33 → +8.
- **Erreur de ma part, à corriger** : D-116 (point 2 g) reprend mon estimation, « deux lignes, il reste 14 px ». C'était faux. Les ronds prennent 96 px de large, et la phrase passe sur trois lignes.

## 2. La phrase d'accord dans Chrome

**Je recommande le repli de 53 signes, sans la coupe de la Direction artistique :**
« Pas de relance. Ton téléphone va demander ton accord. »

- La coupe de la Direction artistique seule ne laisse que 1,2 px d'avance. Le rendu du texte peut varier d'autant entre Chromium sur un ordinateur et Chrome sur un vrai Android : c'est fragile.
- Le repli retire « te », soit environ 15 px. Il laisse 10 à 15 px d'avance (calculé). Le sens ne change pas : « ton accord » dit déjà à qui l'on demande.
- La coupe de la Direction artistique reste en réserve, si un vrai Android montre encore deux lignes.
- Clé : `message.explication` dans `jeu/web/textes-web.js`. La même phrase va sous la bascule des Réglages dans Chrome (D-116, point 2 g).
- La phrase de l'iPhone ne change pas : elle tient sur une ligne (282 px sur 311).
- **Effet en 360 × 640** :
  - un cercle de moins de trois, le plus chargé : 15 px de défilement deviennent 5 px libres ;
  - trois pseudos de 24 signes : −33 → −13, puis +8 avec le point 1 ;
  - l'attente à plusieurs cercles : 4 px redeviennent 24.
- Ce repli modifie la lettre de D-116, point 2 g. Il est à dire au porteur après coup (D-102).

## 3. Le vrai hors-ligne

**Je recommande que le message du réseau prenne une place qui existe déjà, sans en ajouter.** Ni bandeau superposé, ni bandeau plus court seul.

- **a. Sur les trois étapes d'Aujourd'hui** (Deviner, le texte de Répondre, l'attente), « Pas de connexion. Elenchos réessaie tout seul. » prend la rangée de l'en-tête, à sa hauteur (26 px). Il remplace « Aujourd'hui · {jour} » et « Revoir / Finir la révélation › ».
  - C'est ce que font Telegram et WhatsApp, qui écrivent « Connexion… » à la place du titre.
  - « Revoir » charge la révélation sur le serveur (`ouvrirRevelation`, revelation.js, l. 146-153). Sans réseau, elle ne s'ouvre pas : on ne perd rien d'utile.
  - Le titre reste dans la page pour VoiceOver, caché à l'œil seulement. Tout revient avec le réseau.
- **b. Sur les écrans sans en-tête** (la raison de Répondre et celle du défi, le pari, la révélation et la réponse reprise du défi), le message s'écrit dans la ligne d'avis déjà réservée, au-dessus du bouton : 0 px. Si un geste échoue, « Pas encore envoyé… » prend sa place. C'est le point 2 e de mon premier rapport.
- **Le résultat.** Le hors-ligne coûte 0 px au lieu de 37. Chaque écran retrouve la hauteur qu'il a avec le réseau :
  - Deviner, le pire : réponse 1, de −34 / −37 à 3 / 0 ; réponse 3, de −23 / −25 à 13 / 11 ;
  - la raison du défi, le pire : de −30 / −37 à 7 / 0 ;
  - la raison de Répondre : de −13 / −20 à 23 / 16 ;
  - le texte de Répondre, le plus chargé : de −25 / −47 à 12 / 11 (avec « Revoir » corrigé) ;
  - l'attente, le plus chargé, et les trois pseudos : tiennent avec les points 1 et 2.
- **Écartés :**
  - Le bandeau superposé cache ce qui est en haut. Sur les écrans de passage, ce serait « Changer », un geste.
  - Le bandeau plus court seul : il tient déjà sur une ligne, et retirer ses marges ne gagne qu'environ 16 px sur 37. Deviner défilerait encore de 18 px.
- Le dessin revient à la Direction artistique et au Front-end. Il faut vérifier que les écrans du défi ont bien une ligne d'avis.
- **Si cette mise en page n'est pas retenue : exception à présenter au porteur.** « Sans réseau, le bandeau qui le dit fait défiler les écrans les plus chargés, de 2 à 52 px. »

## 4. `injoignable` sur la révélation du défi (−2 px en 360 × 640)

**Je recommande une coupe :** « Elenchos ne répond pas. Réessaie dans un moment. » (48 signes, une ligne ; mots nouveaux, à relire). La clé est `COMMUN.reseau.injoignable`.

- Je remplace la proposition de mon premier rapport (« Réessaie plus tard. »). « Dans un moment » garde l'idée d'une attente courte, comme « quelques minutes ». Et 48 signes tiennent sur une ligne en 360 de large, puisque la phrase de 55 signes « Pas encore envoyé… » y tient déjà.
- **Gain : 21 px partout où elle s'affiche.**
  - La révélation du défi, le pire : de −2 à +19 en 360 × 640, et de 10 à 31 sur l'iPhone SE.
  - La carte d'accord : 70 / 51.
  - Le Compte d'un invité retrouve sa marge.
  - Le bandeau du Cercle passe de 56 à 37 px.

## 5. La marge de 24 px non tenue, sans défilement

**C'est acceptable, à une condition : vérifier sur un vrai iPhone SE.**

- La ligne d'erreur ne change pas la hauteur, parce que sa place est réservée (D-115, point 10). Les restes de 3 / 0 px (Deviner, réponse 1), 13 / 11 (réponse 3) et 7 / 0 (raison du défi) sont donc la place du pire cas lui-même, avec ou sans erreur.
- Le risque est ailleurs. Sur un vrai téléphone, une raison de 110 signes peut se couper à un autre mot et prendre une ligne de plus : 21 px, donc l'écran défile.
- Il n'y a plus rien à couper sans retirer un élément décidé : la frise, la question, la règle de D-024, ou la ligne réservée de D-115. Les noms sur une ligne (point 2 d de mon premier rapport) peuvent rendre jusqu'à 14 px à Deviner.
- **Si un vrai iPhone SE défile, ce pire cas va au porteur comme exception** (D-112, point 3).
- En 360 × 640, sous le minimum de D-112, ces 0 px suffisent. La raison de Répondre en 360 × 640 (16 px) est dans le même cas : elle tient. L'attente à 4 px revient à 24 px avec le point 2.

## 6. Le Compte avec l'e-mail allumé, sur l'iPhone SE

**Rien à faire dans la 1.0. Le jour où la voie s'allume, l'option A, déjà recommandée.**

- La voie e-mail est éteinte aujourd'hui. D-117 (« Ne décide pas ») fait de ce dépassement une condition de son allumage. Personne ne voit donc cet écran aujourd'hui.
- L'option A replie « Pourquoi Elenchos ? » en une ligne « Pourquoi Elenchos ? › », qui ouvre une feuille. Il resterait environ 97 px, et 76 avec une erreur de deux lignes. Avec le point 4, `injoignable` ne prend plus qu'une ligne. Le refus du compte d'organisation reste sur deux lignes : sa raison est demandée par Juridique.
- L'option B (des mots en moins) ne laisserait que 5 à 6 px. L'écran défilerait encore d'environ 15 px avec une erreur de deux lignes.
- L'option A touche D-049, point 2 : il faudra le dire au porteur le jour de l'allumage. Sans elle, c'est une exception.

## Décisions antérieures touchées

- **D-116, point 2 g** :
  - une seconde règle pour « et {n} autres » (point 1) ; E10 tient ;
  - la phrase de Chrome, sur l'attente et dans les Réglages (point 2), à dire au porteur après coup ;
  - la rangée de l'en-tête, hors ligne (point 3).
- **N18** (la place du bandeau du réseau) et **E3** (« Revoir / Finir », caché sans réseau) : point 3. C'est la mise en page que D-116 (point 1 b) laissait à trancher à part. D-115, point 10 tient, et la ligne réservée gagne un usage.
- **`COMMUN.reseau.injoignable`** : mots nouveaux, à faire passer par le circuit (point 4).
- **D-117 (« Ne décide pas »)** et **D-049, point 2** : le jour où la voie e-mail s'allume (point 6).
- **Exceptions à présenter au porteur (D-112, point 3)** : aucune si les points 1 à 4 sont retenus. Il y en a trois sous condition :
  - le hors-ligne, si le point 3 n'est pas retenu ;
  - le pire cas de Deviner et de la raison du défi, si un vrai iPhone SE défile ;
  - le Compte avec l'e-mail, sans l'option A.

## Limites et doutes

- Tout est calculé, à partir des chiffres corrigés et du CSS. La mise en page du hors-ligne n'est ni dessinée ni mesurée.
- La règle des deux lignes du point 1 demande une mesure à l'écran. Ce n'est pas un seuil fixe.
- À tester avec de vraies personnes :
  - Hors ligne, voit-on le message à la place du titre ?
  - « et 2 autres » frustre-t-il un joueur qui cherche un nom ?
  - « dans un moment » fait-il réessayer trop tôt ?
- Fichiers lus en plus : `docs/etape-6/rapports/lotA-tour2-construit.md` (avec l'erratum), `docs/etape-6/rapports/lotB-tour2-construit.md` (Cas 3 et alentours), D-117 (« Ne décide pas »), `revelation.js` (l. 141-154). Aucun fichier modifié, aucun dossier interdit ouvert.
