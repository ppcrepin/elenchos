# Cohérence : la question des couleurs du soir

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

## VERDICT : compatible avec réserves

Deux corrections bloquantes avant l'envoi (1 et 2), quatre mineures. Rien ne touche une ligne rouge (§9). Les règles de D-012 tiennent : aucune couleur nouvelle, aucune couleur ne distingue une position.

Limite de ma relecture : je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, seulement les entrées citées par le brief, plus D-104 point 2, D-102 et D-110. Je n'ai pas vu la branche du lot A : j'ai lu `style.css` et la maquette 2.5 dans la copie de travail courante.

## 1. Bloquant. « Réservées à la révélation » est faux à la lettre

**Livrable**, « Décisions touchées » : « D-012 (« La Tablée ») : la palette du soir était réservée à la révélation. » Message, ligne 5 : « Les couleurs du soir restent alors réservées à la révélation, à 18h. »

**Sources.**
- D-012 dit seulement : « révélation de 18h en palette du soir ». Le mot « réservée » n'y est pas.
- Depuis D-104 point 2, le rond de 18h de la frise porte déjà ces couleurs, toute la journée. `jeu/public/style.css`, l. 186-187 : « 18h : un rond du soir et sa perle de miel », fond `--soir-fond` (#1C1612), trait miel. Le rapport d'UX le dit lui-même (1.1) : « le disque sombre de « 18h » ».

Le porteur a donc déjà sous les yeux du brun foncé et du miel avant 18h. La phrase de l'option 2 n'est vraie que parce que l'auteur a aussi changé le rond (point 2).

**Corrections, mot pour mot.**
- Message, ligne 5 : « Les couleurs du soir sont alors gardées pour la révélation, à 18h. »
- « Décisions touchées », D-012 : « **D-012** (« La Tablée ») : il met la révélation de 18h en palette du soir, sans dire que cette palette lui est réservée. Le rond de 18h de la frise la porte déjà (D-104 point 2). La question porte sur son extension à la carte de l'attente. »

## 2. Bloquant. Le rond de 18h suit le choix, et ni le message ni le QCM ne le disent

**Livrable** : le message et le QCM ne parlent que du « bloc ». Or les images de droite montrent aussi un rond de 18h changé, blanc à l'encre, et le rapport écrit : « Si le porteur choisit l'option 2, il ne suffit pas de retirer la ligne du bloc. Il faut aussi changer le rond de 18h. »

**Sources.**
- Brouillon de D-116, « Ne décide pas » : « les couleurs du soir sur l'écran d'attente, **et celles du rond de 18h allumé** : une question au porteur ». Point 2 a : « Ses couleurs attendent une question au porteur ».
- D-104 point 2 et `style.css` l. 187 : le rond brun et miel est le dessin en place.

L'option 2 telle qu'elle est montrée revient donc sur le dessin d'un rond déjà construit, sans que ce soit dit. Une réponse « Non » déciderait le rond en silence.

**Corrections, mot pour mot.**
- Message, une ligne de plus après la ligne 5 : « Dans les deux cas, le rond de 18h, au-dessus, suit le même choix : brun foncé et miel à gauche, clair à droite. »
- QCM, description de l'option 2 : « La carte garde une lueur dorée, et le rond de 18h devient clair ; les couleurs du soir sont gardées pour la révélation. »
- QCM, description de l'option 1 : « Un avant-goût de 18h, sur la carte et sur le rond de 18h. »
- « Décisions touchées », à ajouter : « **D-104 point 2** : le rond de 18h. L'option 2 change son dessin, aujourd'hui brun foncé et miel. Son nouveau dessin est un choix de la Direction artistique, qui n'est dans aucune source. »

## 3. Les images : honnêtes, avec une chose à dire

- Elles correspondent à la description, option par option et thème par thème. Rien n'y avantage l'option recommandée de façon visible.
- La lueur n'a pas la même force des deux côtés : 30 % à gauche, 22 % à droite. C'est la valeur de repli du code, et le rapport le dit. « Légère » dans le message est juste.
- Le rond de l'option 2 est une invention raisonnable : il reprend le dessin du rond « en cours » (`style.css` l. 175). Elle est déclarée dans le rapport, mais pas au porteur : le point 2 le corrige.
- La phrase sur le thème sombre est vraie sur la planche : seuls changent le filet de la carte, le bord du bouton et le trait du rond.
- Les titres de la planche (« Couleurs du soir (recommandé) », « Couleurs du jour, lueur de miel ») ne sont pas les libellés du QCM (« Oui, les couleurs du soir (Recommandé) », « Non, les couleurs du jour »). « À gauche » et « À droite » suffisent à faire le lien. À aligner si la planche est refaite.

## 4. La question est-elle bien celle du porteur ?

Elle peut lui être posée, mais rien ne l'y oblige.
- **Rien ne la réserve** : elle n'est ni dans la liste de D-102 point 3, ni dans D-110 point 3 (règle du jeu ou promesse). Les précédents de dessin sont passés par délégation, avec des captures et le retour offert : D-104 point 2, D-106, D-114.
- **Ce qui plaide pour la poser** : D-012 est un choix du porteur lui-même, entre trois univers. D-115 (« Ne décide pas : les couleurs du soir sur l'attente ») et le brouillon de D-116 l'annoncent comme une question. Le message de D-116 la lui promet : « Trois questions vous arrivent à part ».

Les deux voies sont compatibles. Si l'orchestrateur la tranche par délégation, il faut le dire dans D-116 et retirer la ligne « Les couleurs de la carte de l'écran d'attente » de son message, qui deviendrait « Deux questions ». Si elle part, elle doit dire que l'option recommandée est déjà construite (point 5).

## 5. Mineur. Le message ne dit ni ce qu'il touche, ni l'état de la branche

D-082 demande les renvois à la fin, sans codes dans le corps. Le message n'en a aucun. La maquette validée 2.5 n'a pas de bloc aux couleurs du soir (vérifié dans `docs/maquettes/maquettes-finales.html`, l. 365).

**Correction, deux lignes à la fin du message :**
« La version en préparation porte les couleurs de gauche. Rien n'est en ligne. »
« Ce choix touche l'univers que vous avez choisi, La Tablée, et l'écran d'attente des maquettes validées, qui était aux couleurs du jour. »

## 6. Mineur. Vocabulaire

- **« bloc » contre « carte ».** Le brouillon de D-116 dit « une carte du soir », et son message au porteur dit « Il tient en une carte » et « Les couleurs de la carte de l'écran d'attente ». Le porteur lira les deux messages. Correction : « la carte qui annonce 18h » partout dans le message et le QCM. En-tête du QCM : « Carte de 18h ».
- **« miel » puis « dorée ».** Ligne 2 : « brun foncé et miel » ; ligne 4 : « une légère lueur dorée ». D-012 dit « miel ». Correction, ligne 4 : « avec une légère lueur de miel ». Même mot dans le QCM.

## 7. Mineur. Hors sources

- « sur le bloc qu'il voit en premier » (message et QCM) : aucune source ne le mesure. Le rapport d'UX dit « le seul bloc fort de l'écran ». Correction : « sur la seule carte forte de l'écran ».
- « (Recommandé) » : la recommandation est celle d'UX et de la Direction artistique (rapport, partie 4). Fidèle.

## 8. Décisions modifiées

- **Signalées** : D-012, D-014 (2.5, 1.13). D-115 est bien cité comme ne décidant pas.
- **Non signalées** : D-104 point 2, pour le rond (point 2). À ajouter aussi aux « Décisions touchées » : D-011 (le porteur choisit le design, tenu par cette question) et D-022 (l'exception s'élargit, comme au brouillon de D-116).
- **D-112** : tenu, d'après les mesures du rapport (0 px sous l'écran sur les quatre images). **D-114 point 7** : non touché ; les couleurs n'y sont pas listées, ce que dit le brouillon de D-116.

## 9. À reporter dans le brouillon de D-116

« Ne décide pas » y écrit : « Le rond de 18h allumé n'est pas vérifié dans le code. » Le livrable le vérifie : fond brou, trait et chiffres en miel, et un test l'attend (`aujourdhui-attente.test.ts`, `rgb(28, 22, 18)`). Phrase proposée : « Le rond de 18h allumé porte les mêmes couleurs sur la branche (fond brou, trait et chiffres en miel), d'après `rapports/couleurs-du-soir-question-da.md`. »

## Contradictions internes, lignes rouges, statuts

- Contradictions internes : une seule, celle du point 2 (le rapport dit que le rond change, la question ne le dit pas).
- Lignes rouges : aucune touchée.
- Statuts : exacts. La question est présentée comme ouverte, et l'option 1 comme recommandée, pas comme décidée.

## Fichiers

- `docs/etape-6/rapports/couleurs-du-soir-question-da.md`
- la planche d'images (scratchpad de la session, `da-soiree-captures/planche.png`)
- le brouillon final de D-116 (scratchpad de la session)
- `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md`
- `docs/decisions.md` (D-012, D-014, D-082, D-102, D-104, D-110, D-112, D-114, D-115)
- `jeu/public/style.css` (l. 175, 186-191, 332-334)
- `docs/maquettes/maquettes-finales.html` (l. 365)
