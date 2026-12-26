<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo en 40 secondes : le récit, l'avis d'UX

Ce que j'ai lu : ma définition et `CLAUDE.md` ; le récit de Game design ; mon découpage de la version 3 (`rapports/video-3-propositions-ux.md`) ; dans `docs/decisions.md`, D-084 à D-099, D-103, D-132 à D-135 et D-148 ; `docs/vision.md` ; les lignes 55 à 239 de `jeu/outils/video/scenario.js` ; quelques recherches par mots dans `video-loyers-fiche.md`, `onboarding.md` et `produit.md`. Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`, et je n'ai rien écrit.

**En bref**
- Le récit se comprend. Je le note **8 sur 10** : la boucle « répondre, deviner, 18h » se suit en une seule vision. Deux endroits font trébucher : le temps 2, trop chargé pour 7 s, et la dernière réplique, dont on peut se tromper d'auteur.
- Deux temps ne respectent pas mes règles de lecture, le 2 et le 4. Je propose deux retouches qui rendent presque tout ce temps. La vidéo dure alors **41,4 s sans « Fait pour l'iPhone. »**, au lieu des 39,5 s de Game design.
- La règle du décor tient, à trois exceptions près.
- J'approuve la fin « Alors, tu m'as deviné ? », à trois conditions de mise en scène.
- Je confirme le retrait de « Fait pour l'iPhone. ».
- Il suffit de deux questions sur le récit. Avec celle de la direction artistique, cela fait trois.

## 1. Le récit en sept temps

**Les règles appliquées** (D-085 point 1, mon rapport de la version 3) :
- les légendes : nombre de signes ÷ 17 + 0,5 s, et jamais moins de 1,5 s ;
- les textes du téléphone : le plus long de 1,5 s ou du nombre de signes ÷ 15, plus 0,5 s ;
- après un changement sans texte (un toucher, un geste), rien ne bouge pendant 0,8 s ;
- « C'était Inès. » et « Ça alors ! » restent 2 s chacun ;
- 0,9 s de silence avant le « ? ».

Les durées des gestes sont celles de la version 3.

**Les durées : celles de Game design, puis les miennes**

| Temps | Game design | Proposé | Pourquoi |
|---|---|---|---|
| 1. La question | 0,0 → 2,6 (2,6 s) | 0,0 → 3,1 (3,1 s) | Toi qui s'assoit prend 0,5 s, et ce geste n'était pas compté. |
| 2. Le texte du jour | 2,6 → 9,6 (7,0 s) | 3,1 → 11,1 (8,0 s) | Le titre demande 3,6 s de lecture après la légende. Avec « et ta raison », il faudrait 9,5 s. |
| 3. Les proches aussi | 9,6 → 13,4 (3,8 s) | 11,1 → 15,7 (4,6 s) | « Le lendemain… » passe ici, pendant le mélange, comme dans la vidéo actuelle. |
| 4. Le pari | 13,4 → 20,4 (7,0 s) | 15,7 → 21,8 (6,1 s) | Ce temps ne porte plus de légende longue. |
| 5. 18h | 20,4 → 29,9 (9,5 s) | 21,8 → 31,5 (9,7 s) | « Ça alors ! » doit avoir ses 2 s avant la sortie. |
| 6. Au dîner | 29,9 → 32,4 (2,5 s) | 31,5 → 34,3 (2,8 s) | La réplique vient après le geste d'Inès, pour qu'on voie qui parle. |
| 7. Le nom | 32,4 → 41,0 (8,6 s) | 34,3 → 41,4 (7,1 s) ; 43,0 avec la ligne iPhone | Le sens se lit en 3,2 s, puis l'image reste 1,0 s fixe. |

« C'était Inès. » tombe à 28,85 s, soit 70 % de la vidéo (71 % dans la version 3).

**Retouche 1, au temps 2.**
- Actuel : « Tu donnes ton avis, / et ta raison. », avec l'écran des raisons et le toucher sur une raison.
- Proposé : « Tu donnes ton avis. », avec le seul toucher sur « Favorable ».
- Pourquoi :
  - le récit lui-même fait de la raison un décor ;
  - le mot introduit une idée dont la vidéo ne se resert jamais ;
  - on gagne 1,5 s.
- Je n'ai trouvé aucune décision qui fixe cette légende, mais ma recherche n'a pas couvert tout le journal : Cohérence doit vérifier.
- Si Game design garde la raison, le temps 2 dure 9,5 s et la vidéo 42,9 s.

**Retouche 2, aux temps 3 et 4.**
- Actuel, au temps 4 : « Légendes : « Le lendemain, tu devines / qui a dit quoi. », puis « « Hugo, sûrement. » » ».
- Proposé :
  - au temps 3 : « Tes proches répondent aussi. », puis, pendant le mélange, « Le lendemain, tu devines / qui a dit quoi. » ;
  - au temps 4 : « « Hugo, sûrement. » » seulement.
- Pourquoi : on ne peut pas lire en même temps la légende (2,85 s) et les trois avis (2,9 s). Le mélange n'a pas de texte, donc il peut porter la légende. Les deux temps durent alors 10,7 s ensemble, contre 10,8 s chez Game design.

**Le découpage proposé** (en secondes)
- **Temps 1** :
  - la question est en place dès l'image 0 ; c'est souvent l'image d'aperçu dans une messagerie (hypothèse) ;
  - Toi s'assoit de 0,0 à 0,5 ;
  - la question est lisible jusqu'à 2,9, puis sort jusqu'à 3,1.
- **Temps 2** :
  - la légende entre à 3,1 et le téléphone de 3,4 à 4,0 ;
  - la légende est lisible jusqu'à 5,7 (2,62 s) ;
  - le titre « Prolonger de deux ans l'encadrement des loyers » se lit de 5,7 à 9,3 (46 signes, 3,57 s) ;
  - « Tu donnes ton avis. » entre à 9,3 ; le toucher sur « Favorable » tombe à 10,1 ; tout sort à 11,1 ;
  - la source du vote est visible de 3,4 à 11,1, soit 7,7 s. Cela dépasse les 5,7 s que demande la règle des légendes, et les 6,4 s qu'il faut pour un petit caractère.
- **Temps 3** :
  - la table paraît à 11,1 ; « Tes proches répondent aussi. » se lit de 11,3 à 13,45 ;
  - les trois cartes sont posées face cachée à 11,9, 12,1 et 12,3 ;
  - « Le lendemain… » entre à 13,7 et reste lisible jusqu'à 16,55 ;
  - le mélange va de 14,3 à 15,46 ; la table sort jusqu'à 15,7.
- **Temps 4** :
  - l'écran Deviner entre de 15,7 à 16,3 ;
  - les trois avis se lisent de 16,55 à 19,45 : 36 signes, lus d'un bloc. C'est une lecture nouvelle de ma règle ; appliquer le minimum de 1,5 s à chaque mot n'aurait pas de sens ;
  - « « Hugo, sûrement. » » entre à 19,45 ; Toi pose Hugo à 20,25 ; tout sort jusqu'à 21,8.
- **Temps 5** :
  - le soir tombe de 21,8 à 22,8 ; la légende entre à 22,2 et reste lisible jusqu'à 25,35 ;
  - le message arrive à 22,8, et on le touche à 25,35 ;
  - « Ton pari : Hugo. » se lit de 25,85 à 27,85 ;
  - la lampe va de 26,05 à 26,95, puis vient le silence ; le « ? » paraît à 27,85 ;
  - le retournement va de 27,98 à 28,61 ;
  - « C'était Inès. » paraît à 28,85, « Ça alors ! » à 29,25 ; la sortie se fait de 31,25 à 31,5.
- **Temps 6** :
  - la table du soir paraît à 31,5 ; Inès se tourne de 31,7 à 32,1 ;
  - la réplique entre à 32,0 et reste lisible jusqu'à 34,1 (27 signes, 2,09 s) ;
  - tout sort, étiquette comprise, à 34,3.
- **Temps 7** :
  - le logo reste seul de 34,3 à 35,8, puis ἔλεγχος seul jusqu'à 36,8 ;
  - le sens est lisible dès 37,2 et lu à 40,4 ;
  - l'image reste fixe jusqu'à 41,4.

## 2. La règle « seuls les mots courts se lisent »

**Actuel** : « Seuls les mots courts se lisent : les légendes, le titre du texte, les avis, les prénoms et les répliques. Les trois lignes du texte, les raisons et le message de 18h restent à l'écran comme décor : on voit qu'ils existent, on ne les lit pas. »

**Proposé** : « Se lisent : les légendes, le titre du texte, les avis, les prénoms, les répliques et l'heure. Le reste se voit sans se lire. À chaque instant, ce qui se lit est le plus grand, ou le dernier à bouger. La source du vote n'est pas du décor : c'est une mention, qui entre après la légende. »

Le titre fait 46 signes : ce n'est pas un « mot court ». La règle doit donc dire ce qui se lit, et non parler de longueur.

**Où la règle tient** : pour les trois lignes du texte, la ligne d'en-tête, les raisons sur les cartes et la fin du message de 18h. Le message en est un bon exemple : sa partie lisible répète la légende.

**Où un décor gêne**
1. **La source du vote**, placée en haut de l'image. Si elle entre avant la légende ou en même temps qu'elle, l'œil la lit en premier : 89 signes, avec l'issue du vote, et ce sont les deux premières secondes du texte qui y passent. Proposé : elle entre avec le téléphone, après la légende. Sa place, en haut, peut rester. Je n'ai pas vu à quel moment elle entre aujourd'hui. C'est à faire confirmer par Juridique.
2. **L'étiquette « Proches et réponses inventés. »**. Actuel : « l'étiquette […] entre au toucher sur « Favorable », vers 6,0 s ». Elle bouge donc au moment même du geste clé, et l'œil part vers elle. Proposé : « l'étiquette entre avec le téléphone, vers 3,4 s ». Elle couvre ainsi plus longtemps, et le mouvement du téléphone cache son entrée. Juridique doit confirmer.
3. **« raison cachée »** sur la troisième carte. Ces mots sont courts, donc ils se liront, et le terme n'est expliqué nulle part. C'est une gêne légère, et même utile : ils laissent deviner qu'on peut garder sa raison pour soi. À garder.

**La condition pour toutes les directions artistiques.**
- Un lecteur lent, par exemple un parent, essaie de tout lire et finit par dire « trop vite ». Il faut donc que le décor ait l'air d'un décor.
- Je recommande de recadrer : un léger rapprochement vers le mot à lire, qui laisse l'écran réel intact (condition 2 de Game design).
- Je déconseille de voiler le reste : cela transforme la vidéo en tutoriel d'application.

## 3. La fin

- **Actuel** : « Tes réponses restent / entre vous. »
- **Proposé** : « « Alors, tu m'as deviné ? » », au dîner, dit par Inès.

**Mon avis : d'accord avec Game design.**
- La scène est concrète, là où l'autre phrase est une assurance abstraite.
- Elle répond à la question d'ouverture.
- Elle annonce le défi que le proche recevra (« Tu crois me connaître ? »).
- Elle montre la discrétion au lieu de la dire : quatre personnes à une table, personne d'autre.

**Le reproche.**
- Les mots sont légers : « deviné » vient du jeu, ce n'est pas un jugement sur la relation.
- Le risque vient de l'image et du son. Si Inès a l'air déçue, ou si la musique retombe sur la question, on entend « tu ne me connais pas ».
- Je ne sais pas si le jeu montre à Inès que Toi avait parié sur Hugo. S'il ne le montre pas, sa question est sincère, et la scène est vraie.

**Trois conditions pour chaque direction**
1. Inès sourit, et Toi rit pendant la réplique : on voit la taquinerie.
2. On voit qui parle. « Hugo, sûrement. » était la pensée de Toi, avec les mêmes guillemets. La réplique d'Inès doit donc être placée près d'elle, sinon on l'attribue à Toi.
3. La musique reste chaude sur la question et ne s'arrête pas.

**L'écho « Ça alors ! » puis « Alors, » 2,5 s plus tard.**
- On peut le lire comme une reprise amusante, ou comme une maladresse. Je ne change rien sans essai.
- Si l'essai montre une confusion, le repli est de retirer « Ça alors ! » : le retournement et la musique portent déjà la surprise.

**La discrétion.**
- Je n'ai trouvé aucune phrase équivalente dans `onboarding.md` ni dans `produit.md`, avec une recherche par quelques mots seulement.
- La vision validée en a une : « rien ne sort du cercle ». Le porteur peut la mettre dans le message qui accompagne la vidéo, ce qui ne fait pas un second message dans la vidéo.

## 4. « Fait pour l'iPhone. »

- **Actuel** : « Mots : ἔλεγχος ; « Mettre à l'épreuve / ce qu'on croit savoir. » ; « Fait pour l'iPhone. » ».
- **Proposé** : ἔλEγχος, puis « Mettre à l'épreuve / ce qu'on croit savoir. », et rien d'autre.

**Je confirme le retrait.**
- Le père du porteur joue dans Chrome sur Android (D-094), et le porteur a dit « j'ai pas envie d'exclure ». Cette ligne lui dirait « pas pour toi ».
- Écrire « iPhone et Android » serait inexact : sur Android, on ne joue que dans Chrome et par un lien d'invitation (D-094 point 3, D-099). Ce serait aussi un second message.
- Le lien que le porteur envoie suffit pour savoir comment jouer.
- Les mots du porteur sur la fin ne parlaient que du mot grec et de son sens (D-086).
- La vidéo gagne 1,6 s.

## 5. Les questions au porteur

**La forme des questions de Game design**

| Question | En-tête | Libellés de 1 à 5 mots | Se lit seule | À corriger |
|---|---|---|---|---|
| 1 | « 40 secondes », 11 signes, conforme | 2 libellés de 6 mots, non conformes | Non : « deux choses » ne les nomme pas | Les durées, et « en remettre une », qui ne va pas avec l'option « Les deux » |
| 2 | « La fin », conforme | Conformes | Presque : « le nom » est flou | L'option recommandée ne dit pas ce qu'on perd |
| 3 | « iPhone », conforme | Conformes | Oui | « faut-il la garder ? » appelle mal la réponse « La retirer » |

**Il faut moins de questions.**
- La question 3 applique le vœu du porteur lui-même. Je propose de l'annoncer dans le message plutôt que de la poser : « La ligne « Fait pour l'iPhone. » sort de la fin : votre père joue sur Android, dans Chrome. Si vous voulez la garder, dites-le. »
- Si Cohérence juge qu'il faut un clic pour retirer une ligne de D-086, elle devient la quatrième question, la dernière.
- La question 1 perd l'option « Les deux » : elle contredit les 40 secondes, et trois options se lisent plus vite.

**Proposé, mot pour mot**

*Question « 40 secondes »* : « Pour tenir en 40 secondes, deux passages sortent : la phrase sur soi et la barre de l'avis du cercle. Faut-il en remettre un ? »
1. « Aucun (Recommandé) » : « Environ 41 secondes. Une seule histoire : deviner un proche, puis 18h. Le portrait et l'avis du cercle se découvrent dans le jeu. »
2. « La phrase sur soi » : « Environ 47 secondes. « Aujourd'hui, tu as fait passer l'État avant le privé. » après la réponse : la découverte de soi reste, mais c'est une deuxième histoire. »
3. « La barre du cercle » : « Environ 46 secondes. L'avis de tout le cercle, après la révélation : la fin arrive plus loin du moment fort. »

Les 47 secondes de l'option 2 comptent le retour de l'écran des raisons, puisque la phrase en découle.

*Question « La fin »* : « Juste avant le mot grec de la fin, quelle dernière scène ? »
1. « « Alors, tu m'as deviné ? » (Recommandé) » : « Au dîner, Inès le demande en souriant : la vidéo finit sur l'envie d'en parler. La phrase sur la discrétion sort. »
2. « « Tes réponses restent entre vous. » » : « Elle rassure sur la discrétion, mais la fin parle de prudence plutôt que d'envie de jouer. »

*Si la question iPhone est posée* : en-tête « iPhone » ; « À la fin, on retire « Fait pour l'iPhone. » ? »
1. « La retirer (Recommandé) » : « Votre père joue dans Chrome sur Android : sans cette ligne, personne ne se croit exclu. Le lien que vous enverrez suffit. »
2. « La garder » : « C'est la fin que vous aviez choisie, mais un proche sur Android peut croire qu'il ne peut pas jouer. »

**Où placer la question de la direction artistique**
- Un seul questionnaire de trois questions, dans cet ordre : « Direction » (9 signes), « 40 secondes », « La fin ».
- La direction vient en premier : c'est la demande du porteur, la plus lourde, et il vient de voir les planches. Les deux autres se répondent vite et valent quelle que soit la direction.
- Le message suit le même ordre :
  - l'histoire en sept lignes, commune à toutes les directions ;
  - les directions ;
  - ce qui sort de la vidéo ;
  - la fin.
- Pour la question « Direction » : les libellés sont les noms des directions, et chaque ligne dit ce qu'on voit et ce qu'on entend. Les noms sont à la Direction artistique : je n'en invente aucun.
- Autre possibilité : poser les deux questions du récit tout de suite, si les planches tardent. Je ne la recommande pas, parce qu'elle interrompt le porteur deux fois.

## Décisions antérieures touchées

- **D-085 point 1** : je garde les règles de lecture. J'y ajoute une lecture nouvelle, les trois avis lus d'un bloc ; Cohérence doit la confirmer.
- **D-085 point 1, D-086 point 3 et D-093** : la durée passe à environ 41,4 s, comme le dit Game design.
- **D-086 points 1 et 5** : la ligne iPhone sort.
- **D-103 point 3 et D-132 point 1** : l'étiquette entre plus tôt. Elle couvre davantage, mais son moment d'entrée change ; Juridique doit confirmer.
- **D-103 point 2** : la mention entre avec le téléphone. Sa place n'est fixée, à ma connaissance, que dans un rapport de Juridique que je n'ai pas lu.
- **D-004** : la vision ne dit pas qui prononce la réplique. La donner à Inès est un choix de mise en scène.
- **La légende « Tu donnes ton avis, / et ta raison. »** : aucune décision trouvée.

## Limites

1. **Les temps sont calculés, pas vus.** Les gestes sont ceux de la version 3. Une direction aux gestes plus lents, ou une musique qui impose ses accents, déplace des dixièmes de seconde.
2. **Le chiffre de 17 signes par seconde vient de ma mémoire**, et la lecture des trois avis d'un bloc est nouvelle. Les deux sont à observer pendant l'essai.
3. **Je n'ai pas tout lu** : ni tout le journal (j'ai lu D-084 à D-099, D-103, D-132 à D-135 et D-148), ni le rapport de Juridique sur les mentions, ni les propositions de la Direction artistique, ni `produit.md` et `onboarding.md` en entier, ni l'étendue de la délégation de D-102.
4. **Je ne sais pas si le jeu montre à Inès le pari de Toi.** Cela change la façon d'entendre la dernière réplique.
5. **À l'essai avec la famille**, une seule vision, avec le son. Avec quatre à six personnes, on a un signal, pas une mesure.
   - « Qui dit « Alors, tu m'as deviné ? » ? » C'est réussi si la réponse est Inès.
   - « Cette dernière phrase, tu l'entends comment ? » C'est un échec si la réponse est « elle est vexée ».
   - « Tu as eu le temps de lire ce qui comptait ? » C'est un échec si deux personnes disent « trop vite ».
   - On s'ajoute aux questions de Game design sur le sondage et sur qui voit les réponses.
6. **L'écho entre « Ça alors ! » et « Alors, »** n'est pas tranché. Seul l'essai le dira.

Fichiers :
- docs/etape-6/rapports/video-40s-recit-game-design.md
- docs/etape-6/rapports/video-3-propositions-ux.md
- jeu/outils/video/scenario.js
- docs/vision.md
- docs/decisions.md (D-085, D-086, D-093, D-094, D-103, D-132, D-135, D-148)
