<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'avis du cercle à l'écran : l'avis d'UX et de la direction artistique

## En bref

- **Oui, l'avis du cercle existe et il est construit.** À 18h, il s'affiche sur l'écran du vote, sous « Texte adopté. » : la ligne « Ton cercle, lui, l'aurait adopté. », puis un graphique en cinq rangées où « le milieu » est écrit.
- **Le porteur ne l'a jamais vu, et c'est normal.** Il faut trois réponses le même jour, et son cercle n'en a que deux, la sienne et celle de son père : le compte de test ne répond pas (D-111). Il ne le verra en vrai qu'avec un troisième proche qui répond. D'ici là, il faut lui montrer les captures.
- **Mon verdict.** Le principe est bon. La ligne est presque juste. Le dessin est propre, mais pas encore « joli ». La mention du milieu ne se comprend pas. Et quand on joue dans trois cercles, l'écran défile.

Sources lues : D-025, D-052 (règle 10), D-065 point 4, D-111, D-112, D-116 (2 h, 5 d), D-117 (c, d), D-123, D-014, D-012, `docs/produit.md` (§4 règle 10, §5, §6), le §9 du projet, `docs/vision.md`, et `docs/etape-6/mots-etape2.md` partie 15, d'où vient la forme actuelle (proposée par UX, jamais relue).

Code lu sur la branche de travail. Elle est au même commit que `origin/main` (`286605e`) :
- `jeu/public/ecrans/revelation.js`, l. 345-386 (le graphique) et 460-475 (l'écran du vote) ;
- `jeu/src/regles/revelation.ts`, l. 152-194 (`avisDuCercle`, et les trois lignes `PHRASES_AVIS`) ;
- `jeu/public/textes/revelation.js`, l. 32-46 ;
- `jeu/public/style.css`, l. 80-81 (la croix) et 280-288 (le graphique).

Captures : `(scratchpad de la session) captures-avis-cercle/images/`.

---

## 1. Où il paraît, avec quel poids, et se comprend-il en trois secondes ?

**Où.** Il est sur l'étape du vote, juste après les cartes. C'est la 4e étape sur 6, après 6 gestes, dans un cercle de quatre ou cinq. C'est la 3e sur 5, après 4 gestes, dans un cercle de trois. L'ordre suit D-011 : qui avait dit quoi, puis le vote, puis les auteurs.

**Le poids.** C'est la seule chose de l'écran qui parle des proches, et elle a le rang d'une note de bas de page.
- « Texte rejeté. » est le plus gros texte de l'écran (1,8 rem, serif gras). C'est le titre de l'étape, et VoiceOver le lit en premier.
- L'avis vient après un filet. Au-dessus, une étiquette en petites capitales grises (« FAMILLE »). La ligne elle-même est en texte courant (1 rem).
- Le graphique n'occupe que les deux tiers de la largeur. Une barre pour une réponse sur quatre fait environ 40 px.
- Sous le graphique, environ 110 px restent vides jusqu'à « Suivant ». Le grand bouton miel attire l'œil.

**Le remarque-t-on ?** On le voit, parce qu'il tient sur le même écran. Mais on le lit comme un ajout, et on touche « Suivant ». C'est une hypothèse, à mesurer (voir Limites).

**Le comprend-on en trois secondes, sans connaître le jugement majoritaire ?**
- **La ligne : oui, 8 sur 10.** Le conditionnel « l'aurait adopté » se comprend tout de suite : « si mon cercle avait voté ». Deux défauts, en partie 3.
- **La forme du graphique : oui, 7 sur 10.** On lit « combien ont dit quoi », comme dans un sondage.
- **« le milieu » : non, 3 sur 10.**
  - Le mot ne dit pas de quoi c'est le milieu.
  - Il est en italique gris de 12 px : c'est l'élément le plus faible de l'écran.
  - Quand le milieu est « Neutre » (capture 3, cercle de cinq), « le milieu » se pose à côté de la rangée du centre de l'échelle. Il se lit alors comme le nom de l'échelle, pas comme un résultat.
- **Le lien entre la ligne et le dessin n'est pas visible.**
  - Exemple : un cercle de cinq répond Très défavorable ×2, Favorable ×1, Très favorable ×2. La ligne dit « adopté ». La rangée « Favorable », en gras avec « le milieu », a la plus petite barre de l'écran.
  - Le joueur se demande alors pourquoi. Aucun mot ni aucun trait ne le lui dit.

## 2. Le dessin

### Est-il « joli » (demande du 8 octobre) ?

**Propre, pas encore joli.**

Ce qui est bon :
- une seule teinte, le miel sur le brun du soir (D-012) ;
- aucun chiffre ;
- des coins arrondis et des rails fins ;
- de bons contrastes.

Ce qui manque :
- **Il a la silhouette d'un sondage.** Les rangées avec leurs barres ressemblent au sondage d'une messagerie. Le scénario de la vidéo disait déjà de l'avis du cercle : « c'est l'élément qui ressemble le plus à un sondage ». La forme actuelle accentue ce défaut.
- **Il est petit et timide.** Les barres font 10 px de haut et n'utilisent pas toute la largeur. Une colonne d'environ 63 px est réservée sur les cinq rangées pour un mot qui n'en concerne qu'une.
- **Rien de La Tablée** : ni double filet, ni halo, ni la forme d'un objet de la table.
- **Rien n'y fait voir le jugement majoritaire.** C'est un histogramme : le milieu n'y est qu'un mot.

### Lit-on d'un coup la part de chaque position et la mention du milieu ?

La part de chaque position, oui. La mention du milieu, non (partie 1).

### Tient-il dans l'écran ?

- **Un seul cercle : oui** (mesures des captures).
  - En 375 × 667, l'étape tient en 528 px, soit environ 139 px de reste.
  - En 360 × 640, elle tient en 508 px, soit environ 132 px de reste. Ce format est sous le minimum de D-112, et il tient quand même.
  - « Très défavorable » tient sur une ligne en 360 de large (capture 2).
- **Trois cercles le même soir : non. C'est contraire à D-112.**
  - Les trois graphiques s'empilent sur une seule étape : 867 px pour 583 visibles.
  - L'avis n'arrive qu'à la 9e étape sur 11, après 16 gestes.
  - Le texte passe sous la croix. C'est sûr : la croix est posée par-dessus le corps qui défile (`position: absolute`, `style.css` l. 80-81), sans fond.
  - Il passe aussi sous la barre d'état. C'est vu sur la capture, qui n'a pas de zone sûre : à vérifier sur un vrai iPhone.
  - Autre perte : sur le bas de l'écran, le vote de l'Assemblée a disparu. « Ton cercle, lui, … » n'a plus rien à quoi s'opposer.
  - Avec deux cercles, D-116 h avait déjà mesuré 93 px de trop sur l'iPhone SE.

### Comment corriger le cas des trois cercles

1. **Mettre sur `main` l'écran par cercle**, déjà décidé et relu (D-116 point 2 h, lot 3, `2653901`). Sur `main`, `ecranVote` (l. 471) met encore tous les cercles sur la même étape.
   - Avec l'écran par cercle, chaque étape répète le vote, puis montre un seul cercle, repéré par « Famille · cercle 1 sur 3 » (D-116 5 d).
   - D-116 h a mesuré 115 px libres par écran.
   - La comparaison avec l'Assemblée reste sous les yeux à chaque cercle.
   - Ensuite, il faut mesurer le vote à un, deux et trois cercles, en 375 × 667 et en 360 × 640, en clair et en sombre. Le vérificateur d'écran doit ajouter ce cas à ses scénarios : il ne l'a pas attrapé.
2. **Sortir les points et la croix du corps qui défile.** Ils iraient dans un en-tête fixe, sur le fond de l'écran, comme le bouton du bas est déjà hors du corps.
   - Pourquoi : même corrigé, l'écran peut encore défiler quand le texte est agrandi (secours permis par D-112 point 3). Le texte ne doit plus passer sous la croix.
   - Repli moins cher : un disque de la couleur du fond derrière la croix.
   - Les deux sont à mesurer.
3. **Ce qui reste, et qui est voulu.** À trois cercles, le premier avis arrive toujours après 16 gestes, parce que l'ordre de D-011 met le vote après toutes les cartes. Je ne propose pas de le changer. C'est à mesurer (Limites).

### Le dessin que je recommande : l'escalier, avec le milieu tracé

Ce graphique de jugement majoritaire est déplié en rangées. Il se calcule avec les données déjà servies (`comptes`, `milieu`). Rien ne change côté serveur.

- Une rangée par position, dans l'ordre de Répondre. Le nom de la rangée du milieu reste en gras.
- **Chaque barre commence là où finit la précédente.** On range le cercle du plus défavorable au plus favorable, de gauche à droite. La longueur de chaque barre dit toujours la part de la position.
- **Un trait vertical au milieu de la largeur**, avec « le milieu » écrit au pied. Ce trait est le centre du cercle rangé, et non le centre de l'échelle.
  - La rangée que le trait traverse est la mention du jugement majoritaire. On le voit sans rien expliquer.
  - Quand le trait tombe entre deux barres (nombre pair, deux milieux de côtés opposés), on voit que le cercle n'a pas tranché.
  - Cela correspond exactement à la règle de `avisDuCercle`.
- **La Tablée** : le trait est un double filet miel très fin, l'écho du double filet des bandeaux, comme le pli d'une nappe. Les barres sont pleines, plus épaisses (14 px), et prennent toute la largeur. La colonne de « le milieu » disparaît.

Même données que la capture 1 (Défavorable ×1, Favorable ×2, Très favorable ×1) :

```
FAMILLE
Ton cercle, lui, l'aurait adopté.          ← second titre, Alegreya gras

Très défavorable  ┄┄┄┄┄┄┄┄┄┄┄┄║┄┄┄┄┄┄┄┄┄┄┄┄
Défavorable       ▬▬▬▬▬▬┄┄┄┄┄┄║┄┄┄┄┄┄┄┄┄┄┄┄
Neutre            ┄┄┄┄┄┄┄┄┄┄┄┄║┄┄┄┄┄┄┄┄┄┄┄┄
Favorable         ┄┄┄┄┄┄▬▬▬▬▬▬║▬▬▬▬▬▬┄┄┄┄┄┄   (nom en gras)
Très favorable    ┄┄┄┄┄┄┄┄┄┄┄┄║┄┄┄┄┄┄▬▬▬▬▬▬
                          le milieu
```

Cercle de quatre, Défavorable ×2 et Favorable ×2 : le trait passe exactement entre la fin de « Défavorable » et le début de « Favorable ». Les deux noms sont en gras, et la ligne dit que le cercle n'a pas tranché.

**Ce que coûte la place** (estimation, à mesurer) :
- la ligne en second titre : environ +3 px, ou +26 px si elle passe sur deux lignes ;
- des rangées de 26 px au lieu de 22 : +20 px ;
- le mot « le milieu » au pied du trait : +16 px ;
- au pire, environ +65 px, pour environ 105 à 115 px libres au-delà de la marge de 24 px.

Si la place manque, les rangées restent à 22 px.

**Écartés** :
- **Une barre unique en tranches.** C'est la forme habituelle du jugement majoritaire, mais avec une seule teinte, il faudrait écrire les noms dans des tranches trop étroites. Un dégradé distinguerait les positions par la couleur, ce que D-012 interdit.
- **Un rond par réponse.** Les ronds se comptent : ils écriraient « quatre réponses » sous un cercle de cinq, ce qu'évitent D-010 point 3 et D-025.
- **Un hémicycle.** C'est la tentation quand on dit « joli » et « Assemblée ». Mais il range les avis de gauche à droite comme des sièges de partis. C'est une ligne rouge de fait.
- **Copier les graphiques de la Primaire populaire de 2022** (barres colorées du rouge au vert, de mémoire, à vérifier). C'est le seul usage du jugement majoritaire que le grand public connaît en France, et il est marqué politiquement.

## 3. Les mots

**« Ton cercle, lui, l'aurait adopté. »** est clair. Je la garde. Deux défauts, tous deux réels et fréquents :

1. **« lui » quand le cercle rejoint l'Assemblée.** « Texte adopté. … Ton cercle, lui, l'aurait adopté. » : « lui » annonce un contraste qui ne vient pas, et on bute. Aucune des quatre captures ne montre ce cas, qui arrivera souvent.
   - Proposition, mot pour mot, seulement quand le côté du cercle est celui du vote :
     - « Ton cercle aussi l'aurait adopté. »
     - « Ton cercle aussi l'aurait rejeté. »
   - Quand ils diffèrent, la ligne ne change pas : « Ton cercle, lui, l'aurait adopté. » ou « … l'aurait rejeté. ».
2. **« était partagé » est faux quand tout le cercle a répondu « Neutre ».** Le code range « Neutre » dans « partagé » (`cote()` vaut 0 pour Neutre). Trois « Neutre » donnent donc « Ton cercle, lui, était partagé. ».
   - Proposition, mot pour mot, à la place de « Ton cercle, lui, était partagé. » : **« Ton cercle, lui, n'aurait pas tranché. »**
   - Elle est vraie dans tous les cas où « partagé » s'affiche : milieu neutre, ou deux milieux de côtés opposés. Elle reste au conditionnel, comme « l'aurait adopté ». Et elle ne met en scène aucun désaccord (§9).
   - Risque : l'écho avec « Le Tranché ».
   - Variante sans cet écho, plus lourde : « Ton cercle, lui, ne l'aurait ni adopté ni rejeté. »
   - La condition ne change pas. Seul le mot change.

**Faut-il une phrase de plus pour la mention du milieu ?**
- **Avec l'escalier : non.** Le mot « le milieu », déjà dans le jeu, passe au pied du trait. VoiceOver ne change pas (« Au milieu : Favorable. … »).
- **Repli, si un essai montre que le trait ne se comprend pas**, une légende sous le graphique, mot pour mot : « Ton cercle, rangé du plus défavorable au plus favorable. »
- **Si les rangées actuelles restent** : je n'ajoute pas de phrase. Aucune phrase courte n'explique la médiane dans un histogramme, et c'est la principale raison de passer à l'escalier.

## 4. Où d'autre voir le résultat du cercle, texte par texte

| Piste | Écran et place | Avis |
|---|---|---|
| « Revoir la révélation › » | En haut d'Aujourd'hui, jusqu'au 18h suivant (déjà construit) | Existe déjà. On peut revoir l'avis pendant 24 heures. Rien à faire. |
| Fiche d'un texte (5.4) | Après le vote, dans l'ordre de la révélation. En pratique, sur une page à part : la page 1 n'a que 10 à 66 px libres (D-117 d). Un bloc par cercle où l'on était à la fermeture. | **La seule bonne place, plus tard, et sous conditions** (ci-dessous). C'est elle qui répond à « pour chaque proposition ». |
| Historique (Moi) | La ligne « Favorable · révélé vendredi à 18h » | **Non.** Ta position et le verdict du cercle, ligne après ligne, forment un compte de « moi contre mon cercle » : un taux d'accord qui ne dit pas son nom, et un désaccord mis en scène (§9). La fiche, ouverte depuis l'historique, suffit. |
| Moi | Un résumé | **Non.** Moi parle de toi. « Ton cercle et l'Assemblée d'accord 7 fois sur 10 » serait un chiffre cumulé, avec une lecture « le peuple contre les élus ». |
| Le Cercle | La surprise de la semaine › « Voir le texte » | Rien à ajouter : elle mène à la fiche. |

**La condition de la fiche, qu'aucun document ne relève : rendre l'avis durable permet de déduire la réponse de qui part.**
- L'avis se recalcule avec les membres présents (règle 4 : les réponses de qui part partent avec lui).
- Exemple : Marie quitte un cercle de quatre. Le graphique de chaque texte passé perd une réponse. Qui se souvient de l'ancien graphique, ou l'a capturé, apprend la position de Marie texte par texte.
- Figer le graphique à 18h ne règle rien : il garderait les réponses de Marie après son départ, contre la règle 4 et le droit d'effacement.
- À la révélation, le risque existe déjà, mais seulement pendant 24 heures.
- Back-end, Game design et Juridique doivent trancher avant toute fiche. Il faut aussi la minimisation de D-025 et une demi-phrase de plus dans « Qui, durée, droits » (« À 18h, ton cercle voit aussi la répartition… »).

## 5. Recommandations, rangées

| # | Recommandation | Quand | Mot nouveau | Décision du porteur |
|---|---|---|---|---|
| 1 | L'écran par cercle sur `main` (D-116 h), puis la mesure à 1, 2 et 3 cercles, aux deux tailles | Avant la sortie, bloquant (D-112) | Non | Non : déjà décidé |
| 2 | Les points et la croix dans un en-tête fixe, sur le fond de l'écran | Avant la sortie | Non | Non |
| 3 | Plus de poids sans rien ajouter : la ligne en second titre, le graphique sur toute la largeur, la colonne de « le milieu » retirée, des barres plus épaisses | Avant la sortie | Non | Non. D-025 laisse la forme à UX et à la Direction artistique. Captures montrées au porteur (D-102 point 1). |
| 4 | L'escalier, avec le milieu tracé | Avant la sortie si la planche passe la relecture à temps ; sinon le n° 3 seul, et l'escalier juste après | Non : « le milieu » est déplacé | Possible par délégation. Je recommande un QCM, puisqu'il a demandé « joli » et veut choisir le dessin (D-011). |
| 5 | « aussi » quand le cercle rejoint l'Assemblée ; « n'aurait pas tranché » à la place de « était partagé » | Avant la sortie : deux lignes de serveur | Oui : trois lignes | Oui, recommandé : c'est sa phrase (D-025), et le sujet est ouvert en ce moment |
| 6 | Lui montrer les captures, avant et après | Tout de suite | Non | Non |
| 7 | L'avis sur la fiche du texte : la phrase seule, sur sa page | Plus tard, après Juridique et Back-end | Peut-être une étiquette | Oui : change « à la révélation seulement » (`produit.md` §5) |
| 8 | Un écran à part, « Et ton cercle ? » | Plus tard, seulement si la mesure montre que le n° 3 ne suffit pas | Oui | Non (par délégation), mais je le déconseille : on perd la comparaison avec l'Assemblée sous les yeux, et c'est un toucher de plus par cercle |

**QCM proposés** : sans codes, à envoyer quand le porteur a dit qu'il a lu (D-082).

- **« La phrase sous le vote »**
  - (Recommandé) Deux retouches : « aussi » quand ton cercle rejoint l'Assemblée, et « n'aurait pas tranché » à la place de « était partagé ». *Votre phrase reste, et elle devient vraie dans tous les cas.*
  - Une seule retouche : « n'aurait pas tranché ». *Corrige le cas faux, garde « lui » partout.*
  - Ne rien changer. *Votre phrase telle quelle ; elle est fausse quand tout le cercle a répondu « Neutre ».*
- **« Le dessin de l'avis du cercle »**
  - (Recommandé) L'escalier, avec le milieu tracé. *On voit d'un coup d'œil où tombe la moitié du cercle.*
  - Les rangées d'aujourd'hui, agrandies. *Plus simples pour compter, mais le milieu reste un mot à comprendre.*
- **« Revoir l'avis plus tard »** : à poser seulement après l'avis de Juridique et de Back-end.
  - (Recommandé) Sur la fiche du texte, la phrase seule. *Répond à « chaque proposition » en montrant le moins possible.*
  - Sur la fiche, la phrase et le graphique. *Tout l'avis, mais plus de risque dans les petits cercles.*
  - Seulement à la révélation, comme aujourd'hui. *Rien ne change.*

---

## Décisions antérieures touchées

- **D-025** : seulement la lettre de la ligne, si la recommandation 5 est retenue. La forme du graphique lui était laissée : l'escalier ne la modifie pas.
- **Règle 10** (D-052 ; `docs/produit.md` §4 et §5) : le mot « était partagé ». La condition ne change pas.
- **`docs/produit.md` §5**, « à la révélation seulement » : touché par la seule recommandation 7. Elle toucherait aussi la phrase de « Qui, durée, droits » sur la répartition.
- **Appliqués sans changement** : D-112, D-116 point 2 h et 5 d, D-011 (l'ordre), D-012 (une teinte), D-010 point 3, §9.
- **Remplacé** : la forme proposée dans `docs/etape-6/mots-etape2.md`, partie 15 (une proposition d'UX jamais relue, pas une décision).
- La recommandation 8, si elle venait, toucherait D-116 h et la lettre « le vote et, avec lui, l'avis » de `produit.md` §5.

## Limites

- **Rien n'est mesuré pour mes propositions.** Les coûts en pixels sont des estimations, tirées du CSS et des mesures des captures (528 px et 508 px). Je n'ai pas lu le code du lot 3 : l'écran par cercle est décrit d'après D-116.
- **La barre d'état** : le texte qui passe dessous est vu sur une capture sans zone sûre. À vérifier sur un vrai iPhone.
- **La lisibilité de l'escalier est une hypothèse.** Les barres n'ont plus la même origine, et on compare un peu moins bien leurs longueurs. À tester avec cinq personnes qui n'ont jamais joué, en montrant les rangées puis l'escalier :
  - « Qu'a pensé ton cercle ? »
  - « Pourquoi le jeu dit-il « adopté » ? », dans le cas où la plus grande barre n'est pas celle du milieu ;
  - « Que veut dire le trait ? »
- **« lui » qui fait buter** est un jugement d'oreille, à vérifier avec ces mêmes personnes. À observer aussi : « aussi » est-il lu comme une réussite, comme s'il fallait deviner l'Assemblée ?
- **L'écho de « n'aurait pas tranché » avec Le Tranché** n'est pas testé.
- **Plus de poids, c'est plus de visibilité** pour une répartition qui, dans un cercle de trois, se lit personne par personne (capture 4 : une barre par personne). D-025 l'a accepté, mais Juridique devrait savoir que le bloc grandit.
- **Découverte** : sous trois réponses, rien ne s'affiche, et c'est voulu. Un cercle de trois ne le verra qu'un soir sur deux (`produit.md`, constats de la simulation), et certains joueurs ne sauront jamais qu'il existe.
- **Mesures proposées en bêta** :
  - la part des révélations qui atteignent l'étape du vote, selon le nombre de cercles ;
  - la durée médiane de l'étape du vote, avec et sans avis (à confirmer par Juridique, comme la durée de l'écran de la raison, D-041).
- **La Primaire populaire** est citée de mémoire. Je n'ai ouvert aucun dossier interdit, et je n'ai fait aucune recherche sous `jeu/textes/`, sous `docs/essai/` ni dans `docs/` en entier.
