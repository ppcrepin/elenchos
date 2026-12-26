<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo en 40 secondes : le récit, l'avis de Game design

Ce que j'ai lu :
- ma définition, `CLAUDE.md`, `docs/projet.md`, `docs/vision.md`, `docs/produit.md` (§1 à §4) ;
- `docs/decisions.md` : D-001 à D-020, D-084 à D-106, D-128 à D-135, D-147, D-148, plus une recherche du mot « vidéo » sur tout le journal ;
- les documents du brief ; en plus, `video-loyers-fiche.md`, `rapports/video-barre-3-refaite.md`, `rapports/video-3-propositions-ux.md` (le découpage), `rapports/video-clivant-juridique.md` et `jeu/outils/video/scenario.js`.

Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`. Je n'ai rien écrit.

## 1. Ce que la vidéo doit faire comprendre

Trois idées, une par moment de la journée :
1. **Chaque jour, une vraie proposition de loi : tu donnes ton avis, et tes proches aussi.**
2. **Le lendemain, tu paries sur qui a dit quoi.** C'est la promesse, montrée en action et jamais écrite (D-091).
3. **À 18h, tout le cercle découvre en même temps.** C'est le rendez-vous, et la surprise.

L'histoire tient en trois répliques : un pari (« Hugo, sûrement. »), un retournement (« C'était Inès. »), une émotion (« Ça alors ! »). Tout le reste sert ces trois répliques.

Le reste, on peut le laisser deviner. Le joueur le découvre dans le jeu, sans que la vidéo l'ait promis :
- la raison : dite d'un mot, vue sur les cartes, jamais expliquée ; la raison cachée non plus ;
- le portrait et la phrase du jour : le jeu les montre dès la fin de l'entrée, et dans Moi (D-104 point 1) ;
- l'avis du cercle, le vote et les auteurs démasqués, au premier soir ; le vote de ce texte est déjà dans la mention ;
- les titres du dimanche, les 24 heures pour répondre, l'entrée par le défi.

## 2. Le récit en 41 secondes

Il y a sept temps.
- **Les durées** suivent les règles de lecture d'UX : signes ÷ 17 + 0,5 s pour les légendes ; 15 signes par seconde pour les mots du téléphone ; 2 s chacun pour « C'était Inès. » et « Ça alors ! ». UX les recale à l'image près, et la musique peut les déplacer de quelques dixièmes.
- **Le cercle inventé** est celui d'avant la barre : Toi et trois proches, Marie, Hugo et Inès.
- **Les réponses** sont celles de la fiche : Toi Favorable (raison 1), Inès Très favorable (raison 2), une carte Défavorable, une carte Favorable à raison cachée.
- **La typographie** est celle de la 1.0.

**Une règle pour couper le détail.** Seuls les mots courts se lisent : les légendes, le titre du texte, les avis, les prénoms et les répliques. Les trois lignes du texte, les raisons et le message de 18h restent à l'écran comme décor : on voit qu'ils existent, on ne les lit pas.

**Temps 1. La question** : 0,0 → 2,6 s (2,6 s)
- On voit une table, avec Marie, Hugo et Inès à leur place. Toi vient s'asseoir à la quatrième.
- Mots : « Tu crois connaître tes proches ? »

**Temps 2. Le texte du jour** : 2,6 → 9,6 s (7,0 s)
- On voit le texte du jour, tel que le jeu le montre. Toi touche « Favorable », puis une raison. La liste des raisons passe sans être lue ; « Suivant » et « Valider » peuvent ne pas être montrés.
- Légendes : « Chaque jour, / une proposition de loi. », puis « Tu donnes ton avis, / et ta raison. »
- Lisibles dans le jeu : « Prolonger de deux ans l'encadrement des loyers » et « Favorable ». La ligne d'en-tête, « Un vrai texte de l'Assemblée nationale · auteur masqué », reste à l'écran (D-135 point 1).
- Mentions :
  - la source du vote reste pendant tout le temps 2 : « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 » / « Source : Assemblée nationale ». Elle est entièrement visible environ 6 s ; la règle de lecture demande 5,7 s ;
  - l'étiquette « Proches et réponses inventés. » entre au toucher sur « Favorable », vers 6,0 s.

**Temps 3. Les proches aussi** : 9,6 → 13,4 s (3,8 s)
- On voit la table, hors du téléphone. Marie, Hugo et Inès posent chacun leur réponse, face cachée, et les réponses se mélangent.
- Mots : « Tes proches répondent aussi. »

**Temps 4. Le pari** : 13,4 → 20,4 s (7,0 s)
- On voit Deviner : trois réponses, trois visages. Toi pose Hugo sur la première.
- Légendes : « Le lendemain, tu devines / qui a dit quoi. », puis « « Hugo, sûrement. » »
- Lisibles : « Très favorable », « Défavorable », « Favorable », et les prénoms Marie, Hugo, Inès.
- La carte « Défavorable » doit se lire : elle montre que le cercle n'est pas unanime (garde-fou de Juridique, D-135 point 2).

**Temps 5. 18h** : 20,4 → 29,9 s (9,5 s)
- On voit le soir tomber, puis 18:00 et le message du jeu. Vient la révélation : un silence, puis la carte se retourne (vers 26,6 → 27,2 s) sur Inès.
- Légende : « À 18h, le cercle découvre / qui avait dit quoi. »
- Lisibles : « 18h. Qui avait dit quoi ? » (le début du message), « Ton pari : Hugo. », « C'était Inès. », « Ça alors ! »
- C'est le sommet de la vidéo : il garde toute sa place, 9,5 s sur 41.

**Temps 6. Au dîner** : 29,9 → 32,4 s (2,5 s)
- On voit la table, le soir, avec ses quatre places. Inès se tourne vers Toi. La scène se passe hors du téléphone : le jeu n'a pas de messagerie, il ne faut pas en promettre une.
- Mots : « « Alors, tu m'as deviné ? » ». C'est la dernière phrase de `docs/vision.md`, validée (D-004).
- L'étiquette sort à la fin de ce temps, avec les proches inventés. La règle de D-132 point 1 tient : l'étiquette reste tant qu'une réponse inventée est à l'écran.

**Temps 7. Le nom** : 32,4 → 41,0 s (8,6 s)
- On voit le logo seul 1,5 s, puis ἔλεγχος seul 1 s, puis son sens, puis la dernière ligne (D-086 point 1, D-093).
- Mots : ἔλεγχος ; « Mettre à l'épreuve / ce qu'on croit savoir. » ; « Fait pour l'iPhone. ». Sans cette dernière ligne (question 3), la vidéo dure environ 39,5 s.

**Ce que le récit demande à chaque direction artistique.** Ce sont des conditions de jeu, pas de style :
1. Les objets du jeu restent reconnaissables : un texte, un avis, des réponses cachées, des cartes et des visages, 18h, une carte qui se retourne.
2. Le temps 5 montre l'écran réel de la révélation. Le proche doit le retrouver le premier soir ; sinon, sa première révélation sonnera comme un « c'est tout ? ». Cela découle de D-148 point 4 : on ne touche pas à l'application.
3. La musique :
   - elle reste légère jusqu'au soir et monte à 18h ;
   - elle se retient avant le retournement et culmine sur lui ;
   - elle se résout sur une note claire au logo ;
   - jamais de coup sombre sur « C'était Inès. » : une surprise n'est pas une faute (D-012).
4. Aucune image de vote, d'assemblée, de foule, de combat ou de podium. Pour la Grèce, on prend la question de Socrate, pas le vote d'Athènes (`rapports/video-grecque-game-design.md`). Le dîner a son équivalent grec, le banquet. C'est un fait d'histoire générale, que je n'ai pas vérifié dans les sources du projet.

## 3. Ce qui tombe, ce qui reste

| Plan actuel | Temps | Sort | Pourquoi |
|---|---|---|---|
| 1. « Tu crois connaître tes proches ? » | 0,0 → 2,7 | Reste | Tout le reste répond à cette question. |
| 2. « Un jeu avec ton cercle. » | 2,7 → 5,2 | Tombe ; Toi s'assoit au temps 1 | La table et la question disent déjà « un jeu entre proches ». |
| 3. « Chaque jour, une proposition de loi. » | 5,2 → 8,9 | Reste | Ce sont les mots du porteur (D-135). Seul le titre du texte se lit. |
| 4. « Tu donnes ton avis, et ta raison. » | 8,9 → 15,4 | Reste, en 4 s environ au lieu de 6,5 | Deux touchers au lieu de quatre ; les raisons passent sans être lues. |
| 4b. La phrase du jour, puis les curseurs | 15,4 → 24,3 | Tombe (9 s) | C'est une deuxième histoire, celle de soi, dans une vidéo qui en raconte une. Il y avait une phrase de 53 signes et six mots de curseurs à lire. Le jeu montre le portrait dès l'entrée. |
| 5. « Tes proches répondent aussi. » | 24,3 → 27,4 | Reste | Sans ce plan, on ne sait pas d'où viennent les réponses à deviner. |
| 6. Le mélange, « Le lendemain, tu devines… » | 27,4 → 36,0 | Reste, plus court | Les raisons des cartes deviennent du décor ; les avis se lisent. |
| 7. « Hugo, sûrement. » | 36,0 → 38,3 | Reste | C'est le pari ; sans lui, pas de surprise. Les plans 6 et 7 passent ensemble de 11 s à 7 s. |
| 8. Le soir, 18:00, le message | 38,3 → 43,2 | Reste | C'est le rendez-vous, ce qui fera penser au jeu à 17h55. |
| 9. La révélation | 43,2 → 50,0 | Reste entière | C'est le sommet. |
| 10. L'avis du cercle, la barre | 50,0 → 58,0 | Tombe (8 s) | Une seconde révélation après « Ça alors ! » l'affaiblit et retarde le nom de 8 s. Une barre d'avis peut aussi faire croire à un sondage, risque déjà nommé depuis que la promesse est sortie de la vidéo. Elle reste dans le jeu. |
| 11. « Tes réponses restent entre vous. » | 58,0 → 61,1 | Remplacé par « Alors, tu m'as deviné ? » (question 2) | Voir la partie 5. |
| La fin : le nom et son sens | 61,1 → 69,8 | Reste telle quelle (question 3 pour la dernière ligne) | C'est le choix du porteur : une seule conclusion, liée au nom. |

**Franchement : 40 secondes coûtent deux idées auxquelles le porteur tient.**
- **La découverte de soi.** Il l'avait demandée : « L'idée est aussi de découvrir son système de valeurs » (D-084 point 4).
  - La fin choisie la sous-entendait grâce au plan 4b. Sans ce plan, elle ne la porte plus (`video-3-conclusion.md`, partie 5, limite 2).
  - C'est la récompense du long terme. Le jeu la montre dès la fin de l'entrée, dans les deux minutes, mais la vidéo n'en dit plus rien.
- **L'avis du cercle.** Le porteur l'a façonné lui-même pour la vidéo : le cercle qui penche, « ça tombe sur un favorable » (D-133, D-135).
- **Moins grave :**
  - la raison n'est plus qu'un mot de légende et un décor sur les cartes ;
  - avec l'option recommandée à la question 2, la ligne qui rassure sur la discrétion sort.

Rien ne tombe de la boucle elle-même : répondre, deviner et 18h restent entiers. La question 1 permet de remettre l'une ou l'autre des deux idées.

## 4. Les décisions touchées

**Ce que le récit garde**
- **D-002 et D-091** : la promesse reste hors de la vidéo, et mot pour mot ailleurs. Le temps 4 la montre en action sans l'écrire.
- **D-086 points 1 et 5, et D-093** : le logo seul 1,50 s, ἔλεγχος seul 1,00 s, le sens, puis « Fait pour l'iPhone. » une fois le sens lu (sauf réponse contraire à la question 3).
- **D-135 point 1** : « Chaque jour, / une proposition de loi. », et la ligne de l'application sur l'écran du texte.
- **D-098 point 3** : le texte des loyers.
- **D-076 point 2** : la vidéo reste pour la famille seulement.
- **D-103 point 2** : la source du vote sur le plan du texte, le temps de la lire.
- **D-103 point 3 et la règle de D-132 point 1** : l'étiquette dès la première réponse de Toi, tant qu'une réponse inventée est à l'écran.
- **Les garde-fous de Juridique** (précision sous D-133 point 3 ; D-135 point 2) : la carte « Défavorable » se lit, aucune phrase n'oppose deux proches, « Ton cercle aussi l'aurait adopté. » reste hors de la vidéo.
- **D-085 point 1**, pour la règle de lecture des légendes.
- **D-130 point 2** : la vidéo ne montre pas l'amphore. Une direction grecque qui voudrait des cailloux dans un vase au temps 3 changerait ce point : il faudrait alors le dire.
- **D-148 point 4** : rien ne touche l'application.

**Ce qu'il change si le porteur suit les options recommandées.** C'est à inscrire au journal après sa réponse ; jusque-là, D-148 point 3 maintient l'existant.
- **La durée** passe de 69,80 s à environ 41 s. Cela modifie D-085 point 1, et D-130 point 4 avec sa précision (D-086 point 3 et D-093 pour la durée).
- **La règle de lecture des mots du téléphone** (15 signes par seconde, D-085 point 1) ne vaut plus que pour les mots courts.
  - Les trois lignes du texte, les raisons et le message de 18h deviennent du décor.
  - La question restée due de D-132 point 4 devient sans objet : elle portait sur les deux phrases du texte des loyers trop longues pour cette règle.
- **Le portrait** : la vidéo ne montre plus ni la phrase du jour ni les curseurs.
  - D-085 point 2 et D-103 point 1 (les curseurs de la vidéo, « État · Privé ») deviennent sans objet.
  - La vidéo ne répond plus à D-084 point 4.
  - D-106 (le dessin des curseurs dans le jeu) ne change pas.
- **La barre** :
  - D-130 point 4 (la barre de 8 s et l'extrait « deux mesures ») tombe ;
  - D-133 point 3, D-134 point 6 et D-135 point 2 (le cercle qui penche, les huit réponses, les cinq nuances dans la vidéo) deviennent sans objet ;
  - le cercle inventé revient à quatre membres, et le raccourci de Deviner disparaît (trois visages pour sept proches, D-135 point 2). Avec quatre joueurs, trois visages, c'est exactement le jeu ;
  - D-128, D-130 points 1 à 3 et D-134 points 1 à 5, qui concernent le jeu, ne changent pas.
- **L'étiquette** sortait avec la barre, à 58 s ; elle sort maintenant à la fin du dîner, vers 32,4 s. La règle de D-132 point 1 tient, seul son temps change. D-132 point 2 (l'écran d'attente de la vidéo) devient sans objet.
- **La musique** : le montage de D-090 et de D-130 point 4 ne tient plus sur ces temps. D-148 rouvre de toute façon la question de la musique. Les deux points d'ancrage sont le retournement (vers 26,9 s) et le logo (32,4 s).
- **« Tes réponses restent entre vous. »** n'est dans aucune décision : c'est un mot d'UX. La remplacer ne touche aucun choix du porteur. « Alors, tu m'as deviné ? » vient de la vision validée (D-004) : aucun mot nouveau n'entre dans la vidéo.
- **La lecture de l'équipe sous D-086 point 1** tient : la fin répond à la question d'ouverture. Sa part « soi » reposait sur le plan 4b et tombe avec lui.
- **Question 3** : si le porteur retire « Fait pour l'iPhone. », cela modifie D-086 points 1 et 5 pour cette ligne. Cette ligne date d'avant D-094 (un proche sur Android joue dans Chrome) : elle est déjà en décalage avec le jeu, quelle que soit la réponse.

## 5. Le point fort de fin

**Le moment fort : « Alors, tu m'as deviné ? », au dîner, 2,5 s après « Ça alors ! ». Puis le nom.**

Pourquoi ce moment donne envie d'essayer avec ses proches :
- **Le jeu sort de l'écran.** La récompense n'est pas un score, c'est une conversation à table. Un proche peut s'imaginer la vivre dès ce soir.
- **Le spectateur en sait plus qu'Inès.** Il sait que Toi s'est trompé. On sourit, et personne n'a tort : Toi et Inès étaient du même côté, et une surprise n'est pas une faute (D-012).
- **On pense aux siens.** On se dit : « Moi, je l'aurais deviné. » C'est exactement l'envie qu'on cherche.
- **Ce moment rime avec le défi qui suit.** Le proche recevra du porteur « Tu crois me connaître ? » (`docs/onboarding.md`). La vidéo finit sur la même question, posée par quelqu'un d'autre : on passe de la vidéo au jeu sans couture.
- **Le nom arrive 2,5 s après le sommet, au lieu de 14 s.** Aujourd'hui, la barre et la ligne sur la discrétion séparent « Ça alors ! » du logo. Avec ce récit, « Mettre à l'épreuve ce qu'on croit savoir » nomme ce que le spectateur vient de vivre, pendant que l'émotion dure.

Ce qu'il ne fait pas :
- Il n'écrit pas la promesse (D-091) : il la montre une dernière fois en action.
- Ce n'est pas un second message, mais une réplique entre guillemets, comme « Hugo, sûrement. ». La seule conclusion reste le nom et son sens : c'est la demande du porteur d'un seul message (D-085 point 3, D-086).
- Il n'oppose personne (§9).

Ce qu'il fait au joueur :
- **À 90 secondes** : il reçoit le défi et devine celui qui l'envoie. La vidéo promettait de deviner un proche : c'est fait dans les deux minutes.
- **À une semaine** : le rendez-vous de 18h tient chaque soir, comme promis. Le portrait et l'avis du cercle arrivent en plus, sans avoir été promis : c'est une bonne surprise, pas un écart.
- **À trois mois** : rien de ce que montre la vidéo n'a vieilli, puisqu'elle n'a promis aucun curseur net.

Options écartées :
- Finir sur « Tu crois me connaître ? » à la place du sens du nom : plus direct, mais cela retire le sens du nom, choisi par le porteur (D-086).
- Finir sur « Ce soir, 18h. » : la phrase devient fausse pour qui regarde la vidéo à 21h.

## Questions pour le porteur (QCM)

À poser par l'orchestrateur après le message, quand le porteur a dit qu'il l'a lu. Elles sont écrites sans codes (D-082).

**Question 1**, en-tête « 40 secondes » : « Pour tenir en 40 secondes, deux choses sortent de la vidéo. Faut-il en remettre une ? »
1. « Aucune, 41 secondes (Recommandé) » : une seule histoire, deviner un proche puis 18h. Le portrait et l'avis du cercle se découvrent dans le jeu.
2. « La phrase sur soi, 45 secondes » : « Aujourd'hui, tu as fait passer l'État avant le privé. » juste après la réponse. La découverte de soi reste, mais c'est une deuxième idée.
3. « La barre du cercle, 46 secondes » : l'avis de tout le cercle à 18h. Elle retarde le nom après le moment fort.
4. « Les deux, 50 secondes » : tout ce qui compte pour vous reste, mais on s'éloigne de vos 40 secondes.

**Question 2**, en-tête « La fin » : « Juste avant le nom, quelle dernière scène ? »
1. « « Alors, tu m'as deviné ? » (Recommandé) » : au dîner, Inès pose la question. Le jeu finit en conversation, avec une phrase de votre vision.
2. « « Tes réponses restent entre vous. » » : elle rassure sur la discrétion, mais la fin parle alors de confidentialité plus que d'envie.

**Question 3**, en-tête « iPhone » : « La dernière ligne, « Fait pour l'iPhone. » : faut-il la garder ? » C'est à faire confirmer par UX.
1. « La retirer (Recommandé) » : votre père joue dans Chrome sur Android. Sans cette ligne, la vidéo n'exclut personne, et le lien que vous enverrez suffit.
2. « La garder » : c'est la fin que vous aviez choisie, mais les proches sur Android peuvent croire qu'ils ne peuvent pas jouer.

## Limites

1. **Je n'ai pas lu tout le journal des décisions.** Il fait 795 Ko : j'ai lu les entrées citées plus haut et cherché « vidéo » partout. Une entrée qui touche la vidéo sans employer ce mot a pu m'échapper. Cohérence devrait vérifier.
2. **Les durées sont calculées, pas vues.** Rien n'a été monté ni écouté. UX fixe les images exactes.
3. **La source du vote** est entièrement visible environ 6 s, alors que deux légendes passent en même temps. Juridique doit confirmer que c'est « le temps de la lire ». Autre point : elle donne l'issue du vote avant que Toi réponde, alors que le jeu la cache jusqu'à 18h. Ce petit écart existe depuis D-103 point 2 ; c'est à Juridique d'en juger.
4. **« Alors, tu m'as deviné ? » peut s'entendre comme un reproche** (« tu ne me connais pas »). À tester avec la question « Cette dernière phrase, tu l'entends comment ? ». C'est un échec si la réponse est « elle est vexée ».
5. **Sans le portrait ni la ligne sur la discrétion, deux risques grandissent** : « c'est un sondage » et « on va nous ficher ». À tester avec la famille : une seule vision, avec le son, sans un mot d'introduction, puis les mêmes questions dans les mêmes mots :
   - « Raconte-moi le jeu en une phrase. » C'est réussi si la réponse parle de deviner, des proches et de 18h ; c'est un échec sur « sondage », « quiz » ou « test » ;
   - « Est-ce un sondage ? » et « Qui voit tes réponses ? » ;
   - « Tu aurais envie d'y jouer avec qui ? ». C'est réussi si la personne cite quelqu'un.

   La famille est indulgente : avec quatre à six personnes, on a un signal, pas une mesure.
6. **Une direction qui redessinerait les écrans du jeu** montrerait une application qui n'existe pas (D-148 point 4), et le premier soir décevrait. Je n'ai vu aucune des trois directions.
7. **L'entrée par le défi révèle tout de suite**, pas à 18h. La vidéo raconte la boucle de tous les jours ; le proche ne vit son premier 18h que le lendemain de son entrée. Je pense que ce décalage ne gêne pas, mais ce n'est pas vérifié.
8. **La réaction du porteur à la perte de la barre** est inconnue. Il l'avait façonnée trois fois pour cette vidéo : il faut le lui dire en clair, ce que fait la question 1.

Fichiers utiles :
- jeu/outils/video/scenario.js
- docs/etape-6/video-loyers-fiche.md
- docs/etape-6/rapports/video-3-propositions-ux.md
- docs/etape-6/rapports/video-clivant-juridique.md
- docs/etape-6/rapports/video-grecque-game-design.md
- docs/vision.md
- docs/onboarding.md
- docs/decisions.md (D-084 à D-093, D-130 à D-135, D-148)
