<!-- Rapport de la Direction artistique (vidéo, version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : propositions de la Direction artistique

## 1. Réponse

### 1. Les curseurs

**Ce que l'œil voit sur image-025.50.png**
1. **Il voit un objet, pas un doute.** Chaque zone est une barre pleine de 24 px. Le dégradé miel, caramel, miel lui donne un reflet de métal. On croit voir un lingot ou une barre de chargement.
2. **Le point le plus foncé est au centre de chaque zone.** L'œil le prend pour la réponse : « tu es pile au milieu ». C'est l'inverse du message, qui est « on ne sait pas encore ».
3. **Il n'y a pas de « où » à lire.** La zone couvre 87 à 95 % de la piste, donc la zone et la piste ne font qu'un. Un flou ne se comprend qu'à côté de quelque chose de net, et l'image n'a rien de net.
4. **Les trois curseurs sont identiques.** Le décalage de P (109 px) ne se voit pas, et trois objets identiques passent pour un ornement.
5. **Rien ne bouge.** La légende dit « jour après jour… se dessine », mais l'image est figée.

**Ce que le calcul permet** (règle 17, lu dans `constantes.ts` et `portrait.ts`, à confirmer par Game design)
- **La largeur** de la zone part de 95 % de la piste. Elle perd 8,75 points par réponse pondérée, et ne descend jamais sous 25 %. Même un curseur net reste une zone d'un quart de la piste : jamais un point.
- **Le centre** vaut (2 + réponses d'un côté) / (4 + nombre de réponses). Il ne touche jamais un bout : au plus 83 % après 8 réponses du même côté.
- **Un texte touche une seule tension** : chaque jour, un seul curseur bouge. Une réponse neutre, ou « tiraillée », ne fait rien bouger.

**Option A (recommandée) : « Le halo se resserre »**
- **Le dessin.**
  - La zone devient une bande unie, caramel, sans centre foncé ni reflet.
  - Ses bords s'adoucissent sur une largeur fixe de 16 px. On les voit, donc on lit la largeur.
  - Le trait de la piste passe par-dessus la bande.
  - Deux petites bornes (4 × 24 px) marquent les deux bouts de chaque piste. Pas de graduation, pas de repère au milieu.
  - Plus la zone est étroite, plus elle est dense : caramel à 72 % quand elle couvre 95 % de la piste (contraste de 3,0:1 sur le lin), à 100 % quand elle n'en couvre qu'un quart (5,3:1). C'est la lampe qu'on baisse sur la table (D-012) : la même lumière, plus concentrée.
- **Le mouvement, environ 4,0 s** (4,3 s en version 2).
  - Les trois curseurs paraissent ensemble, en 300 ms : P tel que T01 l'a laissé, S et L à 95 %.
  - Puis les jours défilent : onze pas, un seul curseur par pas.
  - Les trois premiers pas durent 300 ms, pour qu'on comprenne « un jour, un pas ». Les huit suivants durent 160 ms (5 images au moins).
  - L'état final reste au moins 0,9 s, puis tout sort en 250 ms.
- **Les valeurs** : réponses pleines, en % de la piste. Ordre des pas : S, P, P, S, P, P, S, P, P, S, P.
  - P : 28–100, 37–100, 45–100, puis un pas vers la précaution (41–92), puis 49–91, 56–90 et 62,5–87,5.
  - S, en alternance : 7–73, 11–89, 9–77, 20–80.
  - L ne bouge pas : 2,5–97,5.
- **L'image qui reste** montre trois stades d'un coup d'œil.
  - P est net, du côté d'Innovation, sans toucher le bout (x 635–825).
  - S est à moitié resserré, au milieu (x 312–768).
  - L est encore ouvert (x 179–901).
- **Ce que ça coûte.** Une table de pas et une interpolation dans `scenario.js`, un fond uni avec un masque pour les bords, deux bornes. Quelques heures, contrôle des images compris.
- **Ce que ça risque.**
  - Le dessin montre le chemin le plus rapide : huit réponses pleines sur la même tension, soit plusieurs semaines de jeu. Il ne dit aucune durée, et « jour après jour » reste vrai.
  - Il montre un resserrement que la 1.0 n'affiche pas encore.
  - Plus le curseur est précis, plus on peut lire « le jeu me fiche ».
  - Sur P, la bande fonce en allant vers Innovation : on pourrait croire que foncé veut dire bien. S, qui fonce en restant au milieu, montre que foncé veut dire sûr.
  - Il ne promet aucune précision au-delà du calcul : la bande finale fait un quart de la piste, le plancher du calcul.

**Option B : « Le halo, puis la perle »**
- Comme A. Au dernier pas, la bande de P se condense en la perle de la 1.0 (le point net des maquettes validées), à x 730. Un geste de plus, de 300 ms.
- **Pour :** c'est le dessin qu'aura l'application pour un curseur net (D-012).
- **Contre :** il suggère une précision que le calcul n'a pas. Le calcul dit « dans ce quart », la perle dit « ici ». Et un point sur un axe rappelle les boussoles politiques.

**Option C : « Un seul curseur, en grand »**
- P seul : mots à 56 px, piste de x 120 à 960, bande de 32 px, les huit états. Environ 0,7 s de moins.
- **Pour :** c'est le plus lisible en deux secondes.
- **Contre :** on perd « les différentes dimensions » que le porteur avait demandées. Une jauge seule se lit comme une note (« ton score d'innovation »).

### 2. La composition de la fin

**Ce qui tient sur l'image**
- La dernière image porte trois éléments, quatre au plus : le logo, une ligne à lire, « Fait pour l'iPhone. ».
- Sous le logo, une seule ligne à lire. C'est soit la promesse en petit, soit le sens du mot grec (version B), soit une ligne sur les valeurs. Jamais deux.
- **La hiérarchie.** La promesse est la seule phrase en grand (Alegreya 700, 72 px). Une phrase sur les valeurs de même taille, dans le même plan, se lirait comme la suite de la formule. C'est la greffe que D-002 a refusée pour « et pourquoi ». Elle va donc plus petite, ou dans un autre plan.

**F1 (recommandée) : « La promesse, puis toi »**
- Le plan 12 ne change pas : la promesse en grand, en deux temps.
- Plan 13 :
  - le logo ;
  - 200 ms plus tard, la ligne sur les valeurs, à la place de la promesse en petit (Alegreya Sans 40/52, lin du soir, 15,2:1, une ou deux lignes, y 910–1 014) ;
  - puis « Fait pour l'iPhone. ».
- On parle d'abord des proches (la promesse), puis de toi (les valeurs). Le « aussi » du porteur est respecté, et la promesse garde le premier rang.
- **Coût :** environ 0,5 à 0,8 s de plus, car cette ligne doit être lue, alors que la promesse en petit ne faisait que rappeler. Les mots sont à UX et à Game design.
- **Risque :** la version B perd sa place. Elle reste une variante à part, sans la ligne sur les valeurs, ou elle disparaît.

**F2 : « Une phrase sur les valeurs, en grand, après la promesse »**
- Le plan 12 ne change pas. La promesse sort entièrement, puis 300 ms de noir.
- La phrase sur les valeurs vient seule. Elle est plus petite que la promesse (Alegreya 700, 56/66) et en étain du soir (8,1:1), pour ne pas se lire comme sa troisième ligne.
- Puis le plan 13 de la version A.
- **Coût :** 3 à 3,5 s de plus après le sommet, alors que le porteur demande d'accélérer.
- **Risque :** même séparée, la phrase peut se lire comme la suite de la formule (D-002).

**F0 : « Ne rien changer à la fin »**
- La découverte des valeurs reste au plan 4b, avec des curseurs enfin lisibles. Coût nul.
- **Risque :** la demande du porteur n'est pas traitée là où il l'a posée.

Je ne propose pas de finir sur les valeurs à la place de la promesse. Ce serait toucher D-002, et UX compte « un test qui te dit tes valeurs » comme un échec à la question 1 posée à la famille.

### 3. La musique

**Ce que je lis dans les mesures.** La forme, les tonalités et la fin en majeur viennent de ma mémoire de la partition : à vérifier à l'oreille.
- La forme serait A, B, A', puis une coda. A en si bémol mineur, la partie centrale en ré bémol majeur, la fin en si bémol majeur.
- Les fins de phrase reviennent toutes les 16,5 s environ (0:17,75 ; 0:34,25 ; 0:50,75), avec une respiration au milieu de chaque phrase (0:08,75 ; 0:26,0 ; 0:43,0). Une mesure dure environ 4,1 s.
- De 0:52 à 1:11 : la partie la plus pleine de A (−4 dB à 0:56 et à 1:00). A finit sur une cadence vers 1:14,75.
- De 1:15 à 3:38 : la partie centrale. Son sommet va de 3:14 à 3:30 ; le plus fort du morceau est à 3:25.
- De 3:41 à 5:00 : le thème revient, puis la coda. Les dernières attaques sont à 5:23, 5:26 et peut-être 5:29. Silence à partir de 5:35,5.

**M1 (recommandé) : le début du morceau, puis sa fin, avec une seule coupe**

Repères : S est la dernière image du retournement, L la première image du logo, E la dernière image.

| Moment de la vidéo | Passage du nocturne |
|---|---|
| Image 0 | La première attaque (vers 0:00,8, à mesurer), sans fondu ou avec 0,2 s au plus |
| Le soir tombe (entre S − 9,1 et S − 7,7 s) | La respiration de 0:43, puis la reprise de 0:44,25 |
| De « la lampe est pleine » à S (1,6 s environ) | 0:50,4 → 0:52, la fin de la phrase 3 (−19 dB). La creuser encore de 8 à 10 dB, en 0,4 s |
| S | Le premier temps de la phrase 4, vers 0:52 |
| De S à S + h (h entre 4 et 5 s) | 0:52 → 0:56 ou 0:57 : « C'était Inès. », « Ça alors ! », avec le sommet à 0:56 |
| S + h | Fondu enchaîné de 0,8 s vers T, pris entre 5:15 et 5:18 |
| La table du soir, puis la promesse | La fin qui redescend, la respiration de 5:19 à 5:22, puis les derniers accords |
| L | Le dernier accord X, à 5:26 ou à 5:29 |
| De E − 1,7 s à E − 0,2 s | Fondu jusqu'au silence |
| Les 0,2 dernières secondes | Silence |

**Le recalage**
- **L'image suit la musique.** Sans coupe, S tombe entre 49,7 et 52,7 s, avec un étirement de 3 % au plus de 0 à S (la version 2 avait S à 51,93 s).
- Si UX veut S plus tôt : on coupe une mesure (environ 4,1 s) à la respiration de 0:26. S passe alors entre 45,7 et 48,5 s. L'accélération demandée se prend dans les autres plans.
- **La sortie.** T = X − (L − S − h). On choisit X et h pour que T tombe entre 5:15 et 5:18. À cet endroit, la fin a le même niveau que le sommet de A, et le fondu ne s'entend pas comme une chute. Cela marche si L − S est compris entre 12 et 19 s (15,6 s en version 2).
- **La tonalité.** Des deux côtés de la coupe, la même tonique : si bémol mineur, puis si bémol majeur. J'adapte ma règle 1.4 (« même tonalité ») en « même tonique ». La lumière du majeur arrive avec le logo.
- **Le niveau.** Le morceau va de −21 dB au début à −4 dB au sommet. Il faut resserrer d'environ 5 dB pour viser −22 LUFS au début et −12 au sommet (règle 1.5).

**M2 : le sommet au milieu du morceau, avec deux coupes**
- Le début du morceau jusqu'à 0:34,25.
- Un fondu vers la partie centrale vers 3:00. Il est caché par le passage de la table au téléphone, vers 33 s.
- Le soir tombe sur le calme de 3:06 et la reprise de 3:08. S tombe sur l'élan de 3:14,75. La sortie est la même que pour M1.
- **Pour :** le moment le plus fort du morceau, en majeur.
- **Contre :**
  - deux changements de tonalité aux coupes ;
  - une retenue à fabriquer, car il n'y a pas de respiration juste avant 3:14,75 ;
  - 20 dB d'écart à resserrer ;
  - un risque de grandiose pour un « Ça alors ! », qui est un sourire.

**Ce qui ne se juge qu'à l'oreille**
- La place exacte du premier temps de la phrase 4, à ±2 images. Une détection d'attaques à 10 ms près sur 0:50–0:54 et sur 5:20–5:32 rapprocherait ; le fichier `op9n1-8k.raw` suffit.
- Si 0:52 est une vraie arrivée, ou un simple gonflement au milieu d'une phrase.
- Si ce passage fort, en mineur, sonne comme de l'émerveillement ou comme un drame.
- Si les harmonies se heurtent pendant le fondu de 0,8 s.
- Laquelle des attaques est le dernier accord, et si la fin est bien en majeur.
- Si la respiration de 5:19 à 5:22, sous la promesse, sonne comme un silence voulu ou comme un trou.
- Le bruit de la salle au début, le rendu sur le haut-parleur d'un iPhone, et les défauts de l'étirement.

**Les trois questions que je propose au porteur**
1. **Les curseurs :**
   - « Ils se resserrent jour après jour » (Recommandé) ;
   - « Ils se resserrent, et le plus net devient un point » ;
   - « Un seul curseur, en grand ».
2. **La fin :**
   - « La promesse en grand, puis une ligne sur les valeurs sous le logo » (Recommandé) ;
   - « Une phrase sur les valeurs, en grand, après la promesse » ;
   - « Ne rien changer ».
3. **La musique, après écoute de la version 3 montée en M1 :**
   - « Garder ce sommet » (Recommandé) ;
   - « Essayer le passage du milieu ».

   Si le porteur ne doit répondre qu'une fois, remplacer cette question par celle que F1 rend nécessaire : garder la version B en variante, ou la retirer.

## 2. Décisions antérieures touchées

- **D-002 :** F1 et F0 la tiennent, la promesse reste dite en grand et mot pour mot. F2 ne la change pas, mais met une grande phrase juste après elle. Cohérence doit vérifier qu'elle ne se lit pas comme la greffe refusée par D-002.
- **D-012, et les maquettes 1.7, 4.1, 4.3 et 5.11 (D-014) :** le dessin validé est « caramel au centre » et « une perle marque le point net ».
  - Les options A et C le quittent, mais seulement dans la vidéo : c'est un dessin propre à la vidéo, à inscrire dans la partie 5 de la fiche.
  - Si l'application reprend ce dessin avec l'écran du portrait, ce que je recommanderai, cela modifiera D-012 et ces maquettes : ce sera une question au porteur, plus tard.
  - L'option B garde la perle.
- **D-075 point 1, et D-077 point 9 ratifié par D-083 :** rien n'est modifié. Mais la vidéo montrera un resserrement que la 1.0 n'affiche pas : c'est une promesse faite pour la mise à jour. La ligne 4 au porteur doit rester (« l'écran du portrait arrive avec une mise à jour »).
- **D-084 point 1 :** le porteur a levé ma règle 1.2. J'adapte aussi la règle 1.4 (même tonique). Ma liste 2.6, qui interdisait « une zone qui se resserre » et, pour l'option B, « un point net », est levée par cette proposition. Ce sont mes règles, pas des décisions.
- **D-049, version B :** avec F1, la ligne du sens du mot grec n'a plus sa place sur l'image finale.
- **Respectés :** D-070 (aucun autre texte n'est montré), D-081 point 5 (ni « Tradition · Changement » ni nombre de tensions), le §9 (aucun visage ni prénom près d'un curseur), D-063 (aucune dépense).

## 3. Limites et doutes

- **Je n'ai rien vu bouger et rien entendu.** Toute la partie musique repose sur des mesures de niveau et sur ma mémoire de la partition. Seul le porteur peut l'écouter.
- **Les valeurs des pas supposent des réponses pleines**, donc le chemin le plus court vers un curseur net. Game design doit les confirmer, ou proposer un chemin avec des demi-réponses, aux pas plus petits.
- **Un défaut de l'application, hors vidéo :** la perle qu'elle dessine pour un curseur net promet plus que le calcul, qui ne connaît qu'un quart de piste. À revoir avec Game design avant la mise à jour du portrait.
- **Accessibilité :** la bande va de 3,0:1 à 5,3:1 sur le lin. L'information est portée par la largeur et la place, jamais par la seule couleur.
- **À tester avec la famille :**
  - « Les lignes avec deux mots, qu'est-ce qui changeait ? » ;
  - « Ça t'a fait penser à un test, ou à une fiche sur toi ? » ;
  - si l'on entend « un test qui te dit tes valeurs » après la fin F1 ;
  - le son mis ou non, et la réaction au sommet.

Fichiers utiles :
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/src/regles/portrait.ts
- /home/user/elenchos/jeu/src/regles/constantes.ts
- /home/user/elenchos/jeu/public/style.css
- /home/user/elenchos/docs/maquettes/univers.html
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/chopin-analyse/creux-et-forts.txt
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/chopin-analyse/enveloppe-1s.txt
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/chopin-analyse/op9n1-8k.raw
