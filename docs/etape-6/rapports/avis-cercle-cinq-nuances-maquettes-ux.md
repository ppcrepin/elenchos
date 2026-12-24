<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

*Note de l'orchestrateur, 24 décembre 2026 : les exemples « entre … et … » de ce rapport sont dépassés. Depuis D-134, un seul niveau s'écrit toujours sous le trait, et VoiceOver dit « Au milieu du cercle : {niveau}. » (D-136 point 3). Le rapport est gardé tel quel, comme trace.*

# La barre en cinq nuances, sur les maquettes : UX, et le message au porteur

## 1. Les deux légendes : mon avis

**Mon avis ne change pas. Je recommande toujours la légende 1. Les rendus le confirment, avec une concession réelle à la direction artistique.**

**Ce que les rendus confirment :**
- **La lecture par l'ordre.** Dans un cercle de trois à cinq, il manque presque toujours des réponses.
  - Avec la légende 2, il faut alors reconnaître la nuance de chaque morceau. Or l'écart entre deux voisines est de 1,26 à 1,32 pour 1 (mesuré).
  - Une petite pastille, posée plus bas sur un fond plus sombre, ne paraît pas de la même nuance que son grand morceau. Pour « Très défavorable », la pastille fait 3,29 pour 1, et le morceau descend à 2,80.
  - Avec la légende 1, le premier morceau va toujours avec le premier nom.
- **Une fausse correspondance par colonnes.** La légende 2 occupe toute la largeur de la barre, à espaces égaux. Elle se lit comme une seconde barre, colonne par colonne.
  - Exemple, la famille (planche 1, gros plan) : trois des cinq noms tombent sous un morceau qui n'est pas le leur.
  - « Très défavorable » est sous le morceau Défavorable. « Défavorable » et « Neutre » sont sous le morceau Favorable.
- **« Neutre » sous le trait.** Dans la légende 2, « Neutre » tombe pile sous le trait, juste sous « Favorable ». C'est le contresens qu'on a relevé : « le milieu de la barre, c'est Neutre ». Pour la direction artistique, une légende plus petite et plus pâle suffit à l'éviter. C'est à tester.
- **La place.** La légende 2 coûte 58 px, contre 29 ou 50 pour la légende 1. En 360 × 640, il ne reste au dessin que 8,8 px au-dessus de son seuil : une ligne de plus ailleurs, et il disparaît de tout le soir.

**Ce que la légende 2 fait mieux, franchement :**
- Elle est plus belle. Elle est la même chaque soir. Elle montre les cinq nuances que le porteur a demandées.
- **La direction artistique a raison sur un point.** Quand le cercle a donné quatre ou cinq réponses, la légende 1 tient sur deux lignes. Et avec les noms entiers, la coupure tombe forcément entre les deux côtés : « Très défavorable, Défavorable, Neutre », puis « Favorable, Très favorable ». Quatre entrées ne tiennent jamais sur une ligne en 360. Ces deux lignes peuvent se lire comme deux camps.
  - Le risque est faible : c'est une liste dans l'ordre de lecture, d'une seule couleur.
  - C'est à tester.
  - Si le test le confirme, une retouche existe : les seules réponses données, sur une rangée, avec la pastille au-dessus du nom et « Très » au-dessus, comme dans la légende 2. Elle prendrait environ 306 px de large.

**Si le porteur choisit la 2**, une retouche ôte son défaut principal : une réponse absente garde son nom, mais sa pastille est vide (le liseré seul). On lit alors de nouveau par l'ordre. C'est à lui montrer avant de construire. Le défaut de « Neutre » sous le trait reste.

## 2. La phrase de VoiceOver

La règle actuelle reste, sauf quand toutes les réponses données ont la même part. Trois lettres, dans cet ordre :

1. **Une seule réponse dans le cercle** : « Toutes les réponses : {A}. ». La partie « Aucune réponse : … » est alors omise, car la phrase la contient déjà.
   - Exemple : « Au milieu du cercle : Favorable. Toutes les réponses : Favorable. »
2. **Plusieurs réponses, toutes à parts égales** : « À parts égales : {A, B et C}. », dans l'ordre de la barre, sans « à égalité ». Puis « Aucune réponse : … » s'il y a lieu.
   - Exemple : « Au milieu du cercle : Neutre. À parts égales : Très défavorable, Défavorable, Neutre, Favorable et Très favorable. »
   - Exemple : « Au milieu du cercle : entre Défavorable et Favorable. À parts égales : Défavorable et Favorable. Aucune réponse : Très défavorable, Neutre, Très favorable. »
3. **Sinon, rien ne change** : « Le plus souvent : Favorable ; puis Défavorable et Très favorable, à égalité. »

Deux formules nouvelles pour VoiceOver : « Toutes les réponses : » et « À parts égales : ». Aucun mot ne change à l'écran.

## 3. Le message au porteur, prêt à envoyer

> # L'avis du cercle : la barre en cinq nuances
>
> Trois images jointes. Mes questions suivront quand vous aurez lu.
>
> **1. La barre** (image 1)
>
> Une seule couleur, l'ocre du jeu, en cinq nuances : une par réponse. La plus foncée, à gauche, c'est « Très défavorable ». La plus claire, à droite, « Très favorable ». La longueur d'un morceau suit le nombre de proches qui ont donné cette réponse. Le trait du milieu reste, avec dessous la réponse où il tombe. « contre » et « pour » disparaissent. L'écran ne défile toujours pas.
>
> La nuance la plus foncée sera peut-être éclaircie, pour rester lisible, si la direction artistique le décide.
>
> **2. La légende** (image 2)
>
> Elle dit quelle nuance va avec quelle réponse. Deux façons de l'écrire :
> - **Légende 1** : seulement les réponses données dans le cercle, dans l'ordre de la barre. Le premier morceau va avec le premier nom. Elle change d'un cercle à l'autre.
> - **Légende 2** : toujours les cinq réponses, la même chaque soir. Mais il faut reconnaître chaque nuance, et deux nuances voisines se ressemblent.
>
> Le spécialiste des écrans recommande la 1. La direction artistique préfère la 2. Je vous recommande la 1. Les images 1 et 3 montrent la légende 2 : ce n'est pas un choix.
>
> **3. Le petit dessin** (image 3)
>
> Le Colisée est romain, et c'était une arène de combats : la direction artistique propose donc trois dessins grecs.
> - **A, l'amphore et le caillou.** À Athènes, dans les tribunaux du peuple, chaque juré votait en déposant un caillou dans une amphore.
> - **B, la chouette.** L'oiseau d'Athéna, sur les pièces d'Athènes.
> - **C, les cailloux.** Le plus discret.
>
> Ce sont des propositions : rien n'est construit dans le jeu avant votre choix.
>
> **4. La phrase et la musique**
>
> Ce sont les deux questions de mon précédent message. Vous aimez la musique : il reste à choisir l'extrait, donc la durée de la vidéo.
>
> ---
>
> *Renvois.* Votre réponse de midi : D-128 (points 1, 2, 4 et 5). Une seule couleur, et la règle qu'elle modifie : D-012. L'avis du cercle : D-025. Aucun défilement : D-112 ; un écran par cercle : D-116 point 2 h. La phrase : la règle 10 (`docs/etape-6/regles.md`, D-052 point 1) ; une règle du jeu revient au porteur : D-110 point 3. La musique et la durée : D-085 point 1, D-093 ; le message précédent : `docs/etape-6/message-barre-cercle.md`. Sources : `docs/etape-6/rapports/avis-cercle-cinq-nuances-dessin-da.md`, l'avis d'UX sur la légende (24 décembre), le rapport du constructeur des maquettes (24 décembre).

Le corps fait environ 290 mots, à mon compte.

## 4. Le QCM, mot pour mot (envoyé quand le porteur a dit qu'il a lu)

1. En-tête « La légende » — « Quelle légende sous la barre de l'avis du cercle ? »
   - « La légende 1 (Recommandé) » : On lit sans comparer les nuances : le premier morceau va avec le premier nom. C'est l'avis du spécialiste des écrans.
   - « La légende 2 » : La même chaque soir, avec les cinq nuances. Mais deux nuances voisines se ressemblent. C'est l'avis de la direction artistique.
2. En-tête « Le dessin » — « Quel petit dessin grec sous l'avis du cercle ? »
   - « A, l'amphore et le caillou (Recommandé) » : Le vote à Athènes, avec un objet de table. Il se lit grec d'un coup d'œil.
   - « B, la chouette » : L'oiseau d'Athéna. Mais une chouette dans un jeu de tous les jours fait penser à Duolingo.
   - « C, les cailloux » : Le plus discret. Mais sans explication, on n'y voit ni la Grèce ni le vote.
   - « Aucun dessin » : Le plus sobre : rien sous la légende.
3. En-tête « La phrase » — « Retoucher la phrase au-dessus de la barre, « Ton cercle, lui, … » ? »
   - « Seulement « aussi » (Recommandé) » : « Ton cercle aussi l'aurait adopté. » quand il pense comme l'Assemblée. Garde « était partagé », que vous aviez validé en octobre.
   - « Les deux retouches » : « aussi », et « n'aurait pas tranché » à la place de « était partagé », partout. C'est ce que proposent ceux qui dessinent les écrans.
   - « Ne rien changer » : Les trois formes d'octobre, telles quelles.
4. En-tête « La musique » — « Quel extrait de musique pour la vidéo avec la barre ? »
   - « L'extrait « deux mesures » (Recommandé) » : La musique enchaîne sans changer d'accord, et la barre a 8 secondes. La vidéo passe de près de 62 à près de 70 secondes, au-delà des 66 choisies.
   - « L'extrait « une mesure » » : La vidéo passe à 66 secondes. Mais la musique change d'accord d'un coup à la coupe.
   - « L'extrait « actuel » » : Rien ne s'allonge. Mais le texte de l'Assemblée devient trop rapide à lire, et la carte quitte la reprise forte.

Les questions 3 et 4 sont recopiées sans changement de la partie « Hors message » du message précédent. Les en-têtes font 9 à 10 signes. Les libellés font 1 à 5 mots, sans compter « (Recommandé) ».

## Limites

- **L'avis de la direction artistique d'aujourd'hui m'est inconnu** (vous le lui demandez en parallèle).
  - Si elle se range à la 1, remplacez les trois phrases d'attribution par : « Le spécialiste des écrans et la direction artistique recommandent la 1. »
  - Dans le QCM, la justification de la légende 2 perd alors sa dernière phrase.
  - « Je vous recommande la 1 » est votre arbitrage, pas le mien : à confirmer.
- **Les planches poussent vers la légende 2.** Les planches 1 et 3 ne montrent qu'elle, et le porteur la voit bien plus souvent que la 1. La phrase « ce n'est pas un choix » corrige en partie. Le mieux serait de refaire la planche 1 avec la légende 1, ou avec les deux.
- **Les faits grecs** (le caillou des jurés, le mot « voter » qui en vient) sont cités de mémoire par la direction artistique. Je les crois justes, mais le Vérificateur doit les revoir. Les risques des dessins (urne, tirelire, bouton de couvercle, Duolingo) n'ont été vus par personne d'extérieur.
- **La vidéo n'est pas dans le message.** Mon avis précédent l'en prive de légende. Si l'équipe le retient, ajoutez une phrase au point 4 : « Dans la vidéo, la barre passe sans légende : on n'aurait pas le temps de la lire. » Il faudra alors couper ailleurs pour rester sous 300 mots.
- **À tester avec cinq personnes qui n'ont jamais joué**, sur les deux légendes :
  - « Montre-moi le morceau Défavorable », sur la famille (critère : 4 personnes sur 5 en moins de 5 s) ;
  - « Que veut dire le trait ? », pour voir si « Neutre » sous le trait trompe ;
  - pour la légende 1 sur deux lignes : « Ça te fait penser à deux camps ? ».
- **La lettre de VoiceOver** n'est entendue par personne. Elle n'a été vérifiée que sur les cas des maquettes.

Fichiers lus : `docs/etape-6/rapports/avis-cercle-cinq-nuances-dessin-da.md`, `(scratchpad de la session) maquettes-barre-cumulative/rapport-v2.md`, les quatre planches de `(scratchpad de la session) maquettes-barre-cumulative/images-v2/`, `docs/etape-6/message-barre-cercle.md`, `docs/decisions.md` (D-128), et `docs/etape-6/message-d114.md` (pour la façon de nommer un spécialiste au porteur).
