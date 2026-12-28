<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la bonne issue selon Game design

> **Repris par Game design le 28 décembre 2026** (`depart-en-journee-deux-ecarts-game-design.md`, partie 2) sur quatre passages : la journée « se fixe à ta première ouverture à partir de 18h », pas « se tire à 18h » ; « les autres cartes tirées à 18h restent » est retiré ; la carte « qui et pourquoi » manque seulement dans une manche déjà ouverte ; l'option « tirer une autre carte » est retirée. La règle en vigueur est celle de D-187.

**En bref.**
- Une seule règle répond aux cinq questions : **ta journée se tire à 18h, et un départ ne peut qu'en retirer quelque chose.** Le départ retire la carte et le visage de celui qui part, dans le cercle qu'il quitte. Il n'ajoute rien, ne remplace rien, et ne fait passer personne d'un cercle à un autre. La règle vaut pour tous les joueurs, celui qui part compris.
- Ce n'est pas une règle nouvelle. C'est la lettre de la règle 6 (« les cartes sont tirées à 18h »), lue avec les règles 3, 4 et 8. Le jeu juge déjà à 18h, pour toute la journée, le sommeil d'un cercle (règle 5) et les membres que compte l'avis du cercle (D-065 point 4 : ceux de la fermeture, moins ceux qui sont partis). Seule la répartition de la règle 3 bouge encore après un départ.
- Elle confirme les deux lectures du test : la carte et le visage de Hugo restent absents de « Famille » ; la carte de Paul reste servie dans « Famille ».
- Son seul coût : certains jours de départ, une carte de moins. Le joueur connaît déjà ces jours-là : ce sont ceux où un proche n'a pas répondu.
- Elle est délégable (D-102 point 1), parce qu'elle fait obéir le code à des règles déjà validées. Rien de neuf ne revient au porteur. La forme du retrait lui revenait déjà (D-174 point 2).

## La règle proposée

Texte à ajouter à la règle 3 de `docs/etape-6/regles.md`, puis de `docs/produit.md`. C'est une précision. Elle n'ajoute aucun mot à l'écran.

> **Un départ ne refait pas ta journée.** Ta journée se tire à 18h, sur les membres de tes cercles à la fermeture du texte : quelles réponses tu devines, dans quel cercle, et quels visages y sont proposés. Jusqu'au 18h suivant, un départ ne fait qu'enlever : la carte et le visage de qui part, dans le cercle qu'il quitte (règle 4). Il n'ajoute ni carte ni visage, n'en remplace aucun, et ne fait passer aucun proche d'un de tes cercles à un autre. De même pour qui part : ses proches ne lui sont pas resservis dans ses autres cercles ce jour-là.

**Pourquoi c'est la bonne règle.**
- **Un jeu du jour se joue sur une grille fixe.** C'est ce qui fait durer les jeux du jour : la grille ne change pas en cours de journée, quoi qu'il arrive aux autres joueurs. Ici, la grille se tire à 18h, et la vie du cercle ne peut plus qu'en retirer quelque chose.
- **Une règle pour cinq cas.** Elle règle d'une seule phrase les effets a, b et c, le côté du partant et le départ après 18h. L'option écartée demande une règle par cas.
- **Elle ferme la porte du retrait.** Back-end l'a montré : la parade de la validation (valider la manche de celui qui retire) fige le cercle du retrait, pas l'autre cercle commun. Avec cette règle, l'autre cercle ne bouge plus, et la parade suffit.

**Ce qu'elle fait au joueur.**
- **À 90 secondes** : il ne voit jamais deux fois la même réponse. Aucun visage ne surgit dans une manche, aucune carte ne disparaît d'un autre cercle.
- **À une semaine** : un départ ne donne de point gratuit à personne, ni pour Le Devin, ni au partant. Rien ne compte contre Le Sans-Faute : une carte vidée par un départ ne compte déjà pas contre lui (règle 4), et un jour sans carte ne compte ni pour ni contre (R7).
- **À trois mois** : « chacun une fois par jour » reste vrai, sans exception. Personne n'apprend à se servir d'un départ, ni plus tard d'un retrait.

**Option écartée : refaire ce que personne n'a encore vu.**
- Après un départ, le jeu referait tout ce que le joueur n'a pas encore ouvert. Le joueur garderait une carte de plus, dans les cas rares où il n'avait encore rien ouvert.
- Il faudrait définir « vu » : la page Aujourd'hui, la manche ouverte, ou la carte affichée ?
- Il faudrait aussi garder jusqu'à 18h la trace de ce que chacun a vu. Back-end l'a dit : c'est une donnée nouvelle, qui demande l'avis de Juridique.
- Il faudrait suivre aussi les visages vus, sinon l'effet c revient par là (point 3).
- Le gain est d'une carte, un jour de départ, chez quelques joueurs. Il ne vaut pas une règle à quatre cas.

## Le décor des exemples

Les prénoms, les cercles et les cartes sont inventés. On est le mercredi : on devine les réponses au texte du mardi.
- « Amis » : Marie, Hugo, Léa.
- « Famille » : Marie, Hugo, Paul, Thomas.
- Marie est entrée dans « Amis » en premier : elle joue « Amis », puis « Famille » (règle 3).

## 1. Effet a : ce qui a été servi le reste-t-il ?

**Recommandation : oui, pour toute la journée.** Le plan n'est pas figé le matin, mais à 18h la veille, quand la journée commence.
- **La carte du partant, dans une manche validée.** Elle disparaît, sans compter ni juste ni fausse, et n'est pas remplacée (règle 4).
  - La manche reste validée, donc « faite ».
  - Une carte où son visage était posé redevient vide. Vide à 18h, elle est passée, sans compter contre Le Sans-Faute (règle 4).
  - Si la manche n'a plus aucune carte, 18h n'y montre aucune attribution, et sa révélation commence au vote, comme pour une manche sans cartes (lecture de la règle 10).
- **Dans une manche encore à ouvrir, dans le cercle quitté.** Sa carte n'y est plus. Les autres cartes tirées à 18h restent, sans nouveau tirage. Une manche vidée ainsi est sautée : « Rien à deviner dans ce cercle aujourd'hui » (règle 3).
- **Dans une manche encore à ouvrir, dans un autre cercle commun**, deux cas :
  - si sa place du jour était dans ce cercle, il y reste servi : il ne l'a pas quitté ;
  - si sa place du jour était dans le cercle quitté, il n'est servi nulle part ce jour-là, et son visage n'est pas proposé dans l'autre cercle. Le lendemain, tout redevient normal.

**Exemple.**
- Mardi à 18h, le tirage place Hugo dans « Amis » pour Marie.
- Mercredi à 10h, Marie ouvre « Amis » et voit deux cartes, celle de Léa et celle de Hugo. Elle pose les visages, puis valide.
- À 11h, Hugo quitte « Amis ». Sa carte en disparaît, et il reste la carte de Léa, déjà validée. Si Marie avait posé le visage de Hugo sur la carte de Léa, cette carte redevient vide, et à 18h elle sera passée.
- À midi, Marie ouvre « Famille » : les cartes de Paul et de Thomas, et leurs deux visages. Elle n'y trouve ni la réponse de Hugo, ni son visage.
- Jeudi, Hugo est servi ou proposé dans « Famille » comme n'importe quel membre.

**Option écartée : le plan qui se refait** (le code d'aujourd'hui). Marie retrouve dans « Famille » la réponse vue dans « Amis », avec le visage de Hugo. Elle a un point sûr, et « une fois par jour » est rompu.

**Décisions touchées** : aucune. Le point applique les règles 3, 4, 6 et 8 à la lettre. Pour le visage, voir D-011 plus bas.

## 2. Effet b : une carte prévue et jamais montrée, servie ailleurs ou perdue ?

**Recommandation : ni l'une ni l'autre. Elle reste servie là où le tirage de 18h l'a mise.**
- Un départ ne déplace personne : Paul garde sa place du jour, dans « Famille ».
- « Servi une fois » veut dire exactement une fois, pas « au plus une fois ». La règle 3 envoie un proche « dans le cercle où son absence viderait la manche » : elle veut qu'il soit servi. D-065 point 1 lui donne une place même sans réponse, pour que son absence ne se voie pas.
- Aucune des deux options du brief ne tient :
  - « perdue », c'est servie zéro fois ;
  - « servie ailleurs » est impossible dans une manche déjà ouverte, qui garde ses cartes (règle 9) ; dans une manche encore à ouvrir, c'est l'option écartée au point 1.
  - Seule la troisième voie, « là où elle était prévue », tient « une fois » dans tous les cas.
- La seule carte qui se perd, c'est celle du partant dans le cercle qu'il quitte. C'est l'effet de la règle 4, pas une perte causée par le jeu.

**Exemple** (le décor change pour ce point : « Amis » compte Marie, Hugo et Paul ; « Famille », Marie, Paul et Thomas).
- Mardi à 18h, le tirage place Paul dans « Famille ». « Amis » ne sert que la carte de Hugo.
- Mercredi à 10h, Marie ouvre « Amis » et voit une carte, celle de Hugo.
- À 11h, Hugo quitte « Amis », qui n'a plus de carte.
- À midi, Marie ouvre « Famille » : les cartes de Paul et de Thomas, comme prévu à 18h.

**Options écartées.**
- **« Perdue »** (le code d'aujourd'hui). « Famille » ne sert plus que Thomas, et le visage de Paul n'est proposé nulle part. Marie peut croire que Paul n'a pas répondu. C'est un signe faux, et c'est le genre de signe que D-010 point 3 interdit (« quand un proche décroche, rien de visible »).
- **« Servie dans Amis »** : la manche est ouverte, et rien ne s'y ajoute (point 3).

**Décisions touchées** : aucune. Le test attend déjà ce résultat : une carte de Paul ce jour-là.

## 3. Effet c : un visage peut-il apparaître dans une manche déjà ouverte ?

**Recommandation : non, jamais. Le joueur ne voit rien changer, sauf le départ lui-même.**
- Les visages proposés dans une manche se fixent à 18h, comme ses cartes. Un départ en retire un (règle 4), il n'en ajoute aucun.
- Le visage qui surgit n'est pas qu'une gêne. Il trahit qu'un proche n'a pas répondu, ce que D-065 point 1 et D-011 veulent cacher.

**Exemple.**
- Hugo n'a pas répondu au texte du mardi. Le tirage de D-065 a placé son visage dans « Amis » pour Marie. Dans « Famille », son visage n'est pas proposé.
- Mercredi à 10h, Marie ouvre « Famille » : les cartes de Paul et de Thomas, deux visages.
- À 11h, Hugo quitte « Amis ».
- **Avec la règle**, rien ne bouge dans « Famille » : Marie y voit toujours deux visages. Que Hugo ait répondu (point 1) ou non, elle voit le même écran, Hugo absent de « Famille ». Elle ne peut rien en déduire.
- **Avec le code d'aujourd'hui**, le visage de Hugo apparaît dans « Famille », sans carte. Dans un cercle de quatre, toutes les réponses sont servies. Marie en déduit que Hugo n'a pas répondu hier.

**Option écartée : le visage apparaît tant que la manche n'est pas validée.** Il trahit la même chose, et il change la partie de qui a déjà posé ses visages.

**Décisions touchées** : la lettre de D-011, de la même façon que R8 la touchait déjà (voir plus bas).

## 4. Le côté du partant : ses proches lui sont-ils resservis ailleurs ?

**Recommandation : non, pas ce jour-là.**
- Sa journée s'est tirée à 18h, comme celle des autres. Sa manche du cercle quitté part avec lui (Back-end). Ses autres manches gardent ce que le tirage leur avait donné.
- Sinon, quitter un cercle deviendrait un moyen de revoir une réponse avec son visage, donc de gagner un point sûr. Avec le retrait, c'est le membre retiré qui en profiterait, sans l'avoir voulu.

**Exemple.**
- Mardi à 18h, le tirage place Marie dans « Amis » pour Hugo.
- Mercredi à 10h, Hugo ouvre « Amis » et voit les cartes de Marie et de Léa.
- À 11h, il quitte « Amis ».
- À midi, il ouvre « Famille » : les cartes de Paul et de Thomas, et leurs deux visages. Il n'y trouve ni la réponse de Marie, ni son visage.
- Jeudi, Marie lui est servie ou proposée dans « Famille » comme les autres membres.

**Option écartée : les lui resservir là où il reste, s'il ne les a pas vus.** Elle a le même coût que l'option écartée du point 1, au profit d'un joueur qui vient de partir.

**Décisions touchées** : aucune.

## 5. Un départ après 18h, et la raison montrée en prime

**Recommandation : après 18h, on est déjà dans le jour suivant.** La règle s'applique à la manche qui commence, et D-067 à celle qui vient de se fermer. Il n'y a rien de nouveau à décider.

**La manche qui vient de se fermer, révélée à 18h.**
- Une carte où son visage était posé garde son verdict et son point, sans montrer le pari (D-067).
- Sa propre carte part avec lui (règle 4) : elle sort de la révélation et de « Revoir la révélation ». Le point du jour quitte l'écran, celui de la semaine reste (règle 4, « scores figés »).
- **La raison en prime.** Si sa carte était la carte « qui et pourquoi », la ligne « Sa raison : « … » » part avec elle. Une raison cachée trouvée sur cette carte reste comptée pour départager Le Devin, comme le point. C'est une lecture de Game design : la règle 4 garde ce qui est déjà gagné sur une carte révélée, mais ne nomme pas la raison cachée.

**La manche qui commence, tirée à 18h, quand il était encore membre.**
- Sa carte disparaît du cercle quitté et n'est pas remplacée. Il n'est pas servi dans un autre cercle commun, et aucun visage n'est ajouté (points 1 à 4).
- Si sa carte était la carte « qui et pourquoi », la manche n'en a pas ce jour-là (règle 4 : elle n'est pas remplacée). Le joueur connaît déjà ce cas : c'est celui d'un jour où toutes les raisons sont « aucune » (règle 9).

**Exemple.**
- Mercredi à 18h05, Marie ouvre sa révélation. Dans « Amis », la carte « qui et pourquoi » est celle de Hugo, et Marie avait trouvé Hugo et sa raison. Elle gagne 1 point et une raison cachée trouvée.
- À 18h30, Hugo quitte « Amis ».
- À 21h, Marie revoit la révélation. La carte de Hugo n'y est plus, ni sa raison. Son point et sa raison trouvée restent dans les comptes de la semaine.
- Ensuite, Marie ouvre la manche suivante, tirée à 18h. Dans « Amis », elle n'a que la carte de Léa : celle de Hugo est partie avec lui. Dans « Famille », rien ne change.

**Options écartées.**
- **Garder sa carte à la révélation jusqu'au 18h suivant, sans le nommer.** Sa réponse resterait sous les yeux d'un cercle qu'il a quitté, contre le « sur-le-champ » de la règle 4. D-067 a déjà refusé « un ancien membre ».
- **Tirer une autre carte « qui et pourquoi »** dans la manche qui commence. Si Marie a déjà ouvert la manche, une raison qu'elle a lue deviendrait cachée. Si elle ne l'a pas ouverte, c'est un cas de plus, pour aucun gain.

**La raison en prime, en journée.** C'est l'effet a appliqué à la carte « qui et pourquoi ». Dans le code d'aujourd'hui, la carte du partant peut revenir dans l'autre cercle. Marie y gagne la personne. Elle peut gagner aussi la raison cachée, si la carte, ordinaire dans « Amis », revient comme carte « qui et pourquoi ». Avec la règle du point 1, la carte ne revient pas, et il ne reste rien à régler.

## Ce que la même règle couvre aussi

- **Le joueur qui entre dans un nouveau cercle en journée.** Sa manche s'ajoute et se joue tout de suite (règle 15 ; J10). Un proche qui a déjà sa place dans la journée du joueur n'y est ni servi ni proposé : la règle ne fait passer personne d'un cercle à un autre. À vérifier par Back-end. Il cite un commentaire du code (« si les cercles du joueur changent dans la journée […] le plan peut changer »), et dit que les visages se recalculent.
- **La branche différée du retrait, si le porteur la retient** (D-174 ; réponse 3 des six réponses de Game design). Le membre sort à 18h, avant que la journée suivante se tire : elle se tire sans lui, et il n'y a rien à retirer en journée. La branche immédiate suit la règle, comme « Quitter ».
- **Une clé changée en journée** (D-078, « dit, pas décidé »). La règle dit ce qu'il faut obtenir : la journée ne bouge pas. C'est à Back-end de dire si la correction couvre aussi ce cas.

## Délégable, ou au porteur

**Délégable (D-102 point 1) : tout ce rapport.**
- La règle proposée. Elle fait obéir le code aux règles 3, 4, 6 et 8 et à D-065 point 1, déjà validées (D-052, D-069). Le cas a un précédent, D-115 point 21 : la règle disait une chose, le code en faisait une autre, et Back-end a corrigé avec un test.
- Les cinq issues qui en découlent. « Pas de nouveau tirage dans le cercle quitté » et « pas de nouvelle carte « qui et pourquoi » » sont la lettre de la règle 4.
- La lecture du point 5 sur la raison cachée trouvée, qui précise la règle 4.
- Le circuit : Cohérence, puis le Vérificateur, sur le modèle de relecture fixé par D-071. Ensuite, une ligne au porteur, après coup. Ligne proposée, aux règles de D-082 :
  > « Quand un proche quitte un cercle dans la journée, la partie du jour des autres ne se refait plus. Chacun garde ce qu'il avait à deviner, moins les réponses de celui qui part. Avant, une réponse déjà vue pouvait revenir dans un autre cercle. »

**Au porteur (D-110 point 3) : rien de neuf.**
- Selon le critère de D-115 point 22, repris par D-117, la règle ne change ni ce qui se révèle, ni qui reçoit un titre.
- Elle change ce qu'on devine par rapport au code, pas par rapport aux règles validées. Lecture de Game design : ce n'est donc pas « toucher une règle du jeu ».
- La forme du retrait reste au porteur (D-174 point 2). Cette règle n'en est qu'une pièce, qui sert aussi « Quitter » dès maintenant.
- Si Cohérence lit le critère sur le code (« une carte de moins certains jours » changerait ce qu'on joue), voici le QCM prêt, sans codes ni sigles :
  - En-tête : **Départ en journée**
  - Question : « Quand un proche quitte un cercle dans la journée, la partie du jour des autres change-t-elle ? »
  - **Elle ne change pas (Recommandé)** : chacun garde ce qu'il avait à deviner, moins les réponses de celui qui part. Personne ne voit deux fois une réponse, aucun visage n'apparaît, mais il y a parfois une carte de moins ce jour-là.
  - **Elle se refait pour ce qui n'a pas été vu** : une carte de plus dans des cas rares. Mais le jeu doit noter jusqu'à 18h ce que chacun a vu, c'est une donnée de plus, et chaque cas se règle à part.

**À Juridique, sans décision du porteur.** Back-end dit ce qu'il faut garder jusqu'à 18h pour tenir la règle. Si c'est une donnée nouvelle, il faut une ligne de Juridique. La règle recommandée n'a besoin ni d'une réponse, ni de ce que chacun a vu.

## Décisions antérieures touchées

- **Règle 3 (R8, D-030 ; validée par D-052) : précisée, sans changer de fond.** La répartition se juge à 18h pour la journée. Le texte proposé s'y ajoute, et `docs/produit.md` règle 3 suit.
- **D-065 point 1 (ratifié par D-069) : tenu.** Il redevient vrai après un départ (effet c).
- **D-011 (« tous les autres membres sont proposés ») : sa lettre est touchée, comme R8 la touchait déjà.** Après son départ d'« Amis », Hugo n'est plus dans deux cercles de Marie, et pourtant son visage reste absent de « Famille » jusqu'à 18h. Ce n'est pas une quatrième exception : c'est l'exception de R8, jugée à 18h pour la journée. Elle est fidèle au but de D-011 : sans elle, l'effet c montre qui n'a pas répondu.
- **Règle 4 (D-052) : appliquée à la lettre** (« disparaît », « n'est pas remplacée »). Elle est précisée sur un point : une raison cachée trouvée sur la carte d'un membre parti après 18h reste comptée. C'est une lecture de Game design.
- **Règles 6 et 8 : tenues** (« les cartes sont tirées à 18h » ; « moins celles que la règle 3 envoie dans un autre cercle »).
- **D-010 point 1 (lecture A) : tient avec la parade de la validation**, dès que l'effet a est fermé. C'est la réponse au doute de Back-end.
- **D-010 point 3 (« rien de visible » quand un proche décroche) : redevient vrai** (effets b et c).
- **D-067 : tenu, sans changement**, pour la manche close.
- **D-174 et les six réponses de Game design sur le retrait.** La réponse 2 (valider la manche de celui qui retire) devient suffisante. La branche différée de la réponse 3 n'a plus d'effet en journée.
- **§3** (« n'est proposée qu'une fois par jour » ; « scores et titres déjà attribués restent figés ») : tenu. **§9** : tenu, aucun désaccord n'est mis en scène.
- **Le test** (`docs/etape-6/rapports/depart-en-journee-test-defaut.md`) : ses deux lectures sont confirmées, et ses attentes restent justes.

## Limites

- **Ce que j'ai lu.**
  - En entier : ma définition, `CLAUDE.md`, les deux rapports du brief, `docs/etape-6/regles.md`, `docs/vision.md`, et les sections 1 à 10 de `docs/projet.md`.
  - Dans `docs/decisions.md` (environ 4 400 lignes) : la liste des titres, et en entier D-010, D-011, D-023, D-024, D-030, D-038, D-039, D-045, D-062, D-065 à D-069, D-078, D-102, D-110, D-121 et D-174, plus D-115 points 11 à 16, 21 et 22. Je n'ai pas lu le reste en entier.
  - Dans `docs/produit.md` : les règles 3 à 11 et l'écran Deviner.
  - Aussi : `docs/etape-6/rapports/retirer-un-membre-game-design-six-reponses.md` et `docs/etape-6/rapports/heure-du-depart-juridique.md`.
  - Une recherche sur `docs/` excluait `docs/essai/` et les rapports `tension-t-*`, et aucun résultat n'en est venu. Je n'ai rien ouvert sous `jeu/textes/`.
- **Ce sont des déductions, pas des tests.** Le test existant vérifie a et b. Il manque des tests, dans l'ordre de la liste « non testé » du test : l'effet c, le côté du partant, la carte « qui et pourquoi » qui part, le départ après 18h, et l'entrée du joueur dans un nouveau cercle en journée.
- **Le coût est estimé, pas mesuré.** Pour perdre une carte, il faut un départ en journée, un proche commun aux deux cercles, et que sa place du jour soit dans le cercle quitté. Je n'ai pas de chiffre : les cercles simulés ne simulent ni les départs, ni les joueurs de plusieurs cercles (`regles.md`, section 9).
- **Ce que la règle ne ferme pas.** Dans le cercle quitté lui-même, le joueur voit une carte disparaître, ou aucune. Il peut en tirer qui l'avait écrite, ou que le partant n'avait pas de carte. Exemple : Marie a vu le visage de Hugo dans « Amis », un cercle de trois. Hugo part et aucune carte ne disparaît : elle peut en déduire qu'il n'avait pas répondu. C'est le coût de tout départ, déjà accepté (règle 4 ; limites des six réponses). On ne le fermerait qu'en gardant la réponse du partant, ce qui est contraire à la règle 4.
- **Une manche validée que le départ vide.** Le jeu doit la montrer comme faite. Ce que montre le repère (« fait », ou l'étape qui disparaît, comme dans le test) revient à UX.
- **Constat pour Cohérence.** L'en-tête et la section 8 de `regles.md` disent encore que D-065, D-066 et D-067 ne sont « pas validés par le porteur » et sont « renversables ». D-069 les a ratifiés le 26 novembre.
- **Avec de vraies personnes**, il n'y a rien d'utile à tester : le cas est trop rare pour un questionnaire. À suivre en bêta : les signalements qui parlent d'un proche « disparu » de Deviner un jour de départ.

---

*Complément demandé par l'orchestrateur, recopié mot pour mot (28 décembre 2026).*

## Retirer un membre : deux trous

*Les deux réponses précisent l'option recommandée de la question 1, « Selon l'ancienneté ». Elles ne valent que si le porteur la retient. Elles sont délégables (D-102 point 1). Prénoms et dates inventés.*

**1. Le septième jour : il sort au 18h suivant.**
- **La règle, en jours du calendrier, à l'heure de Paris :**
  - le jour où le membre entre dans le cercle compte comme le premier, quelle que soit l'heure ;
  - pendant ses sept premiers jours, s'il est retiré, il sort tout de suite ;
  - à partir du huitième jour, il sort au 18h suivant ;
  - autrement dit : entré un lundi, il sort tout de suite jusqu'au dimanche inclus, puis au 18h suivant à partir du lundi d'après.
- Un membre arrivé « il y a exactement 7 jours » en est à son huitième jour. Il sort donc au 18h suivant.
- **Ce qui s'aligne :**
  - « depuis moins de 7 jours » (question 1) et l'écran d'UX (« arrivé depuis 7 jours ou plus ») disent déjà cela ;
  - seule la ligne de Juridique change : « depuis plus de 7 jours » devient « depuis 7 jours ou plus ». Une forme plus claire serait « après tes sept premiers jours dans un cercle ». Les mots reviennent à Juridique et à UX.
- **Pourquoi des jours du calendrier :**
  - sept jours de suite contiennent toujours un dimanche, et un seul ;
  - la raison du seuil tient donc : au plus les titres d'un dimanche, aucun tempérament, aucun Pas de Côté ;
  - l'heure d'arrivée ne sert à rien, et le changement d'heure ne déplace pas la borne.
- **Le prix, dit franchement :** compté en heures, le seuil va de six à sept jours selon l'heure d'arrivée. Pour le jeu, cela ne change rien.
- **Exemple.** Bastien entre dans « Cousins » le lundi 11 janvier 2027 à 21h50.
  - Dimanche 17 janvier à 23h30, son septième jour : Nadia le retire, et il sort tout de suite.
  - Lundi 18 janvier à 0h10, son huitième jour : il sortirait le lundi 18 à 18h, et Nadia pourrait annuler jusque-là.

**2. Les 24 heures : on les compte depuis le départ, pas depuis la demande.**
- **La règle :**
  - les 24 heures partent du moment où le membre sort : au geste pour un départ immédiat, à 18h pour un départ différé ;
  - tant qu'un retrait attend 18h, aucun autre retrait n'est possible ;
  - le créateur peut annuler le retrait qui attend. Une demande annulée ne compte pas (six réponses, réponse 4).
- **Ce que cela garantit :**
  - deux départs par retrait sont toujours séparés d'au moins 24 heures ;
  - il y a donc toujours un 18h entre eux ;
  - chaque révélation voit au plus un départ par retrait, jamais deux.
- Avec l'option « Tout de suite », la demande et le départ se confondent : la règle ne change rien.
- **Exemple :**
  - jeudi 14 janvier 2027 à 18h05, Nadia demande à retirer Sarah, dans « Cousins » depuis deux mois. Sarah sortira le vendredi 15 à 18h ;
  - vendredi 15 à 9h, Bastien entre par un lien transféré. Nadia ne peut pas le retirer. Elle le pourra le samedi 16 à 18h, ou tout de suite si elle annule la demande pour Sarah ;
  - vendredi 15 à 18h, Sarah sort. Samedi 16 à 20h, Nadia retire Bastien, arrivé la veille, et il sort tout de suite ;
  - il y a eu un départ autour de la révélation du vendredi et un autour de celle du samedi.
- **Option écartée : compter depuis la demande.**
  - Nadia aurait pu retirer Bastien dès le vendredi 15 à 18h06.
  - Le cercle aurait vu tomber deux visages à six minutes d'écart, autour de la même révélation.
  - C'est la scène que le frein doit empêcher (§9, aucune mise en scène du désaccord).
- **Le coût :**
  - un inconnu entré pendant l'attente peut rester jusqu'à 33 heures (ici, du vendredi 9h au samedi 18h) ;
  - c'est rare ;
  - l'annulation d'une invitation l'évite en amont, et le créateur peut annuler sa demande.

**3. Ce que change ma réponse au défaut du départ en journée.**
- **Les mots de la promesse de la question 1 ne changent pas. Avec la correction, elle devient vraie.** Sans la correction, elle est fausse dans un cas :
  - Nadia a ouvert « Cousins » sans valider et y voit la carte de Karim ;
  - Karim est entré dans « Cousins » il y a trois jours. Il est aussi dans « Famille » avec Nadia, qu'elle n'a pas encore ouverte ;
  - Nadia retire Karim. « Cousins » est validée, mais la réponse de Karim revient dans « Famille », avec son visage ;
  - elle a obtenu un point sûr grâce au retrait.
  - Avec la règle « un départ ne refait pas ta journée », la réponse de Karim ne revient pas.
- **Il faut les deux.** La validation protège la manche du cercle d'où l'on retire. La règle protège les autres cercles. Aucune des deux ne suffit seule. La phrase des limites du message (« La validation de la question 1 ne tient pleinement qu'une fois ce défaut corrigé ») reste juste.
- **Branche différée : je me range à l'avis de Juridique, pas de validation.**
  - Le membre sort à 18h, avant le compte, et la journée suivante se tire sans lui. Il n'y a pas de départ en journée, donc rien à protéger.
  - Je retire ma position « dans les deux cas » (six réponses, réponse 2 et question 1 réécrite).
  - La question 1 dit déjà « si le départ est immédiat » : ses mots restent bons. La ligne « Game design n'a pas encore tranché » des limites du message peut tomber.

**Décisions antérieures touchées.**
- Aucune décision du porteur.
- La ligne de Juridique sur la demande gardée jusqu'à 18h change de mots : « 7 jours ou plus ».
- Je retire une position de mes six réponses : la validation dans la branche différée.
- La forme du retrait reste au porteur (D-174 point 2).

**Limites.**
- **L'héritier du droit.** Le frein suit la personne qui retire (Juridique), pas le cercle. Si le créateur part pendant les 24 heures et que le droit passe à un autre membre (question 4), deux retraits peuvent tomber à moins de 24 heures. Il faut pour cela que le créateur quitte le cercle juste après un retrait. C'est rare, et je l'accepte.
- **Les départs voulus.** Le frein ne limite pas ceux qui quittent le cercle d'eux-mêmes. Un retrait et un départ volontaire peuvent tomber autour de la même révélation. Le cercle ne distingue pas l'un de l'autre.
- **Le seuil de 7 jours** reste un repère, pas une mesure. En bêta, on suivra la part des retraits qui visent un membre dans ses sept premiers jours (mesure 3 d'UX).
- **Rien n'est testé**, ni par le code, ni avec de vraies personnes.
