<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

*Note de l'orchestrateur, 24 décembre 2026 : les exemples « entre … et … » de ce rapport sont dépassés. Depuis D-134, un seul niveau s'écrit toujours sous le trait, et VoiceOver dit « Au milieu du cercle : {niveau}. » (D-136 point 3). Le rapport est gardé tel quel, comme trace.*

# La barre en cinq nuances : la légende, l'avis d'UX

Je lis la demande du porteur comme l'orchestrateur, avec une précision. Sa phrase « c'est pas pour et contre » retire les deux mots, et il ne demande pas d'autres mots aux bouts de la barre. Il cite les réponses dans plusieurs ordres : rien n'indique qu'il faille retourner la barre, qui garde « Très défavorable » à gauche.

## 1. Montrer les cinq réponses sans défiler

**Les noms sont ceux de Répondre, mot pour mot** : « Très défavorable », « Défavorable », « Neutre », « Favorable », « Très favorable ».
- Majuscule au début, jamais abrégés, jamais coupés.
- Une espace insécable dans les deux « Très … ».
- Source : `POS`, dans `docs/maquettes/maquettes-finales.html`, ligne 248. Ce sont aussi les noms de `barre.js`.

**La légende** (le constructeur l'applique telle quelle) :
- **Place** : 14 px sous le nom du milieu, alignée sur le bord gauche de la barre.
- **Une entrée** : une pastille, puis le nom.
  - La pastille fait 14 × 10 px, avec des coins d'un quart de sa hauteur, comme les morceaux.
  - Elle est peinte exactement comme son morceau : même nuance, et même liseré s'il y en a un.
  - 6 px entre la pastille et le nom, 16 px entre deux entrées.
  - Aucun cadre autour d'une entrée : elle ne doit pas ressembler à un bouton.
- **Ordre** : celui de la barre, de gauche à droite, de « Très défavorable » à « Très favorable ». Jamais l'ordre des parts.
- **Lignes** : trois entrées au plus par ligne, et une entrée ne se coupe jamais. Avec le texte agrandi, les entrées passent à la ligne d'elles-mêmes.
- **Texte** : le style des petits mots (0,78 rem, couleur secondaire, interligne 1,2), sans gras. Le gras reste au nom sous le trait. Contraste d'au moins 4,5 pour 1 sur le fond réel.
- **Rien n'est mis en valeur** : ni l'entrée du milieu (le nom sous le trait le dit déjà), ni la réponse du joueur (règle 10).

**Les mesures, estimées**, à 12,5 px :
- La ligne de trois la plus large (Très défavorable, Défavorable, Très favorable) fait environ 307 px. Elle tient dans 328.
- Quatre entrées font au moins 343,4 px : elles ne tiennent ni dans 328 ni dans 343. La règle « trois au plus » donne donc la même coupe sur les deux téléphones.
- Une ligne de légende coûte environ 29 px, deux lignes environ 50 px.
- Retirer « contre » et « pour » ne rend aucune place : leur ligne reste, pour « le milieu du cercle ».
- Place libre en bas, aujourd'hui 186 px (375 × 667) et 179 px (360 × 640). Elle passe à 136 et 129 px avec deux lignes.
- Au pire cas mesuré (111 et 104 px), il resterait 61 et 54 px avec deux lignes. C'est au-dessus des 24 px demandés.

**Les formes écartées** :
- **Cinq colonnes égales sur toute la largeur.** « Neutre » tombe pile sous le trait, juste sous le nom du milieu. C'est le contresens principal : lire le centre de la barre comme « Neutre ». De plus, cinq cases égales se lisent comme une seconde barre.
- **Les noms dans les morceaux, ou au-dessus.** Un morceau peut ne faire que 32 px, alors que « Très défavorable » en demande environ 83.
- **La légende au-dessus de la barre.** Chaque nom semble nommer le morceau juste en dessous, ce qui est faux.
- **Une liste verticale, comme Répondre.** Elle prend 105 à 115 px, et au pire cas l'écran défilerait.
- **Une petite échelle où seuls les deux bouts sont nommés.** Les trois nuances du milieu seraient à reconnaître à l'œil.

## 2. Toutes les réponses, ou seulement celles du cercle

**Je recommande seulement celles du cercle.** Une réponse que personne n'a donnée ne prend aucune place dans la barre, et n'est pas dans la légende.
- **L'ordre suffit à lire la légende.** Le premier morceau est la première entrée, le deuxième morceau la deuxième, et ainsi de suite. La nuance confirme.
- **Reconnaître une nuance parmi cinq d'une même couleur n'est pas fiable** pour deux nuances voisines. Sous le halo, le fond change de clarté le long de la barre, et les nuances semblent changer avec lui. C'est pire au soleil et pour une vue faible.
- **Une règle déjà en usage dans le jeu** : « la forme ne passe jamais par la seule couleur » (`docs/etape-6/mots-etape2.md`, partie 14).
- **La légende montre ce que montre la barre**, rien de plus.
- **Quand tout le cercle a donné la même réponse**, la légende n'a qu'une entrée. Elle reste quand même : même place et même règle chaque soir.
- **Ce qu'on perd** : à l'écran, on ne voit plus les réponses absentes. VoiceOver les dit toujours.

## 3. « le milieu du cercle »

**Je le garde.** Il reste seul sur sa ligne, centré au-dessus du trait, avec les mêmes mots.
- Cela ne coûte rien : la ligne existe déjà.
- C'est le seul mot qui dit ce que marque le trait : le milieu des personnes, pas celui de l'échelle. La légende nomme les nuances, mais ne dit rien du trait.
- Le test reste celui prévu : si cinq personnes qui n'ont jamais joué comprennent le trait sans lui, on le coupe.

## 4. VoiceOver

**La phrase ne change pas.** Mot pour mot : « Au milieu du cercle : Favorable. Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. Aucune réponse : Très défavorable, Neutre. » Avec deux milieux : « Au milieu du cercle : entre Défavorable et Favorable. … »
- Elle nomme déjà chaque réponse donnée, par ordre de part, et chaque réponse absente. La légende n'y ajoute rien.
- La légende est cachée à VoiceOver (`aria-hidden`), comme les petits mots, le nom sous le trait et le dessin.

## 5. La vidéo

**La vidéo se passe de la légende**, qu'elle dure 4 ou 8 secondes. Je compte avec la règle de lecture (nombre de signes ÷ 17, plus 0,5 s), sur les données de la vidéo : quatre réponses, pas de Neutre. La légende fait alors 50 signes.

| Moment | Ce qui s'affiche | Temps demandé | Temps disponible | Tient ? |
|---|---|---|---|---|
| 8 s, premier temps | « Et l'avis du cercle. », la barre, le trait, « le milieu du cercle » | 2,79 s | 3,97 s | oui |
| 8 s, premier temps | la même chose, avec la légende | 5,74 s | 3,97 s | non |
| 8 s, second temps | « entre Défavorable et Favorable » | 2,26 s | 3,15 s | oui |
| 8 s, second temps | le nom, avec la légende | 5,21 s | 3,15 s | non |
| 4 s, tout d'un coup | « Et l'avis du cercle. » et le nom | 3,44 s | 4 s | de justesse |
| 4 s, tout d'un coup | avec « le milieu du cercle » | 4,56 s | 4 s | non : ces mots sortent |
| 4 s, tout d'un coup | avec la légende | 6,4 s ou plus | 4 s | non |

- **On ne perd rien.** Le film dit qu'un cercle a un avis, et où tombe son milieu : le nom sous le trait le dit. C'est le jeu qui apprend quel morceau est quelle réponse.
- « contre » et « pour » sortent aussi du premier temps du plan de 8 s.

## 6. Les mots

- **Disparaissent** : « contre » et « pour », à l'écran et dans la vidéo.
- **Nouveaux** : aucun. La légende reprend les cinq noms de Répondre, sans titre : ni « Légende », ni « Les réponses ».
- **Restent** : « le milieu du cercle », « entre {A} et {B} », et pour VoiceOver « Au milieu du cercle : ».
- Des quatre mots nouveaux annoncés au porteur, il en reste deux : « le milieu du cercle » et « entre … et … ».

## 7. Recommandation et variante

**Recommandé** : sous le nom du milieu, une légende alignée à gauche. Une pastille et un nom pour chaque réponse donnée dans le cercle, dans l'ordre de la barre, trois au plus par ligne. Une ligne jusqu'à trois réponses, deux lignes au-delà.

**Variante qui vaut d'être testée** : toujours les cinq réponses, dans l'ordre. Une réponse absente garde son nom, avec une pastille vide (le liseré seul).
- Pour : la même image chaque soir, apprise une fois. Les cinq nuances du porteur sont toujours visibles. On lit encore par l'ordre : les pastilles pleines sont les morceaux.
- Contre : toujours deux lignes, environ 50 px. Cinq noms à parcourir pour deux ou trois morceaux. La pastille vide ne doit pas ressembler à la nuance la plus claire, ce que doit garantir la direction artistique.
- À préférer si le test montre que des joueurs cherchent les réponses absentes.

**Dessins en 360 × 640.** Pour l'équipe seulement : les chiffres 1 à 5 sont les cinq nuances, de Très défavorable à Très favorable ; [n] est une pastille.
```
FAMILLE
Ton cercle, lui, l'aurait adopté.
           le milieu du cercle
22222222 44444444┃44444444 55555555
              Favorable

[2] Défavorable  [4] Favorable  [5] Très favorable

[              Suivant              ]
```
```
Cinq réponses, une par position
           le milieu du cercle
111111 222222 333┃333 444444 555555
                Neutre

[1] Très défavorable  [2] Défavorable  [3] Neutre
[4] Favorable  [5] Très favorable
```
```
Tout le cercle Favorable
           le milieu du cercle
44444444444444444┃44444444444444444
              Favorable

[4] Favorable
```

## Décisions antérieures touchées

- **D-128, points 1 et 5** : appliqués. Cette légende est celle que demande le point 5.
- **D-012** : déjà modifié par D-128 pour cette barre. La légende reprend les nuances de la barre, sans couleur nouvelle. « Jamais deux teintes » tient.
- **D-112** : tenu, en estimation (au moins 54 px libres au pire cas). Le défilement de secours reste possible pour le texte agrandi (point 3).
- **Règle 10 (D-052)** : la réponse du joueur n'est jamais marquée, ni dans la barre ni dans la légende. Toujours aucun chiffre.
- **D-025** : la répartition se lit comme avec les rangées, que D-025 acceptait. Rien de plus n'est montré.
- **D-116** : tenu aux points 1 b (bouton au même endroit), 2 h (un écran par cercle) et 5 d (le repère).
- **D-103, point 2** (ni la phrase ni le vote dans la vidéo) : tenu.
- **Propositions remplacées**, qui n'étaient pas des décisions :
  - dans mon avis précédent, « contre » et « pour » aux bouts, et « ni légende des intensités » (« ni chiffre » tient) ;
  - le premier temps du plan de 8 s ;
  - « quatre mots nouveaux », dans le message au porteur.
- **Non touchées** : les deux questions sur la phrase au-dessus de la barre (« aussi », « n'aurait pas tranché »).

## Limites

- **Rien n'est mesuré.**
  - Les largeurs sont estimées pour Alegreya Sans à 12,5 px, en supposant 1 rem = 16 px. Je les ai calées sur la seule mesure connue : environ 250 px pour « entre Très défavorable et Très favorable ».
  - À mesurer en 360 × 640 et en 375 × 667, au pire cas avec cinq réponses (deux lignes de légende), dans la palette du soir.
- **Je n'ai pas vu les cinq nuances** de la direction artistique. Si deux nuances voisines se confondent, l'ordre sauve la légende, mais pas la barre seule.
- **Le sens du dégradé** (quel bout est le plus vif) peut faire pencher la barre d'un côté. J'avais écarté un dégradé de bout en bout pour cette raison. D-128 l'a choisi, et la légende n'y change rien. À observer.
- **À tester avec cinq personnes qui n'ont jamais joué**, pour la recommandation et pour la variante, au soleil et avec un écran peu lumineux :
  - « Montre-moi le morceau Défavorable » (critère : 4 personnes sur 5 en moins de 5 s) ;
  - « Que veut dire le trait ? » ;
  - le contresens « le centre = Neutre », surtout quand « Neutre » est dans la légende ;
  - le trait avec et sans « le milieu du cercle ».
- **Pour Juridique** : dans un cercle de trois, la légende écrit les réponses données, comme le faisaient les rangées. Elle ne montre rien de plus, mais plus nettement.
- **Dans la vidéo**, sans légende et sans « contre » ni « pour », on ne sait pas quel bout est quel avis. Le nom sous le trait porte le sens. À vérifier avec la question déjà prévue : « Ton cercle était-il plutôt pour ou contre ? ».

Sources lues : `docs/decisions.md` (D-010, D-011, D-012, D-025, D-112, D-116, D-123 à D-128), `docs/projet.md`, `docs/produit.md` (règles 7 à 18), `docs/etape-6/mots-etape2.md` (parties 14 et 15), `docs/etape-6/message-barre-cercle.md`, `docs/etape-6/rapports/video-avis-cercle-plan-8-secondes-ux.md`, les deux rapports du brief, les deux planches, et `(scratchpad de la session) maquettes-barre-cumulative/barre.js` (taille des petits mots).
