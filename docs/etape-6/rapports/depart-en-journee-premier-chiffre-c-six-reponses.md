<!-- Back-end, les six réponses sur le premier chiffre de C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le premier chiffre de C : les six réponses de Back-end

Je n'ai rien construit, et ni C ni le complément n'ont été rejoués. Je ne propose aucune correction de C. Aucun fichier du dépôt n'a changé (dernier commit `69cf1759`). Migration : non.

**Un écart à la consigne, à connaître d'abord.**
- Les fichiers gardés ne contiennent, par famille, que les totaux et cinq exemples, sans les écrans.
- Ils suffisent pour les questions 2 et 3, et pour la répartition par forme de la question 4.
- Pour nommer les six paires (question 1) et écrire les exemples (question 5), j'ai dû faire recalculer par le moteur, sans rien y changer, cinq familles légères entières : 128, 58, 138, 11 et 101, de 2 à 87 s chacune.
- **Chaque recalcul redonne exactement la ligne gardée de sa famille** (15 champs sur 15). Aucun chiffre du critère n'en sort, et le verdict ne bouge pas.
- Les répartitions sur la somme entière (horaire, version, sorte de monde, refus vu) demandent un passage complet de C. Je ne l'ai pas lancé ; j'en donne le coût à la fin.

## 1. Les 6 paires de genre 4
**Lesquelles.** Toutes sont dans l'ancienne version de l'interface, dans les horaires H4 a, H5 a, H5 bis a et H6 a, soit 4 groupes par famille.
- **Famille 11** (Amis = Léa, Zoé ; Famille = Hugo, Léa ; Club = Hugo, Paul, Zoé) : le proche est Paul, dans les mondes 326, 351 et 476. Dans ces mondes, Paul n'a pas répondu, Hugo est en vol, la réponse de Léa est en vol ou tardive, et Zoé a répondu avant 18h.
- **Famille 101** (Amis = Hugo, Paul, Zoé ; Famille = Léa, Zoé ; Club = Léa, Paul) : le proche est Hugo, dans les mondes 82, 107 et 108. Hugo n'a pas répondu, Léa est en vol ou tardive, Paul a répondu avant 18h et Zoé est en vol.

**Ce que voit Marie (famille 11, H4 a).**
- À 18h00:07, l'ouverture de Club est refusée.
- Elle joue Amis (1 carte, Zoé), puis Famille (1 carte, Léa).
- À 18h01, Club revient, et c'est l'écran vide.
- L'ancienne version ne relance pas une clé refusée : la manche de Club n'est jamais ouverte.
- Sa vue finale s'écrit donc « cartes » : une manche qui a des cartes, sans compte ni visages. Paul n'est que dans Club.
- Le genre ne le prévoit pas : Paul n'est montré nulle part, aucun de ses cercles n'a de cartes comptées, et ce cercle n'est pas « rien ». D'où le genre 4.
- La référence ne donne jamais cette vue finale : la certitude est donc « hors de la référence ».

**D'où vient l'écart avec « zéro par construction ».** J'avais supposé qu'à 18h01 chaque cercle éveillé est soit ouvert (« cartes/visages »), soit « rien ». C'est vrai pour la version corrigée, qui joue 0 écran vide dans le premier chiffre. C'est faux pour l'ancienne version quand l'écran vide dure jusqu'à la fin de l'horaire.

**Le défaut va plus loin que les 6 paires.**
- Dans les cinq familles recalculées, 20 certitudes sur 1 754 ont une vue finale qui garde une manche jamais ouverte : les 8 de genre 4, plus 12 rangées en genre 3.
- Toutes sont dans l'ancienne version ; aucune n'est dans les versions corrigées.
- Leur nombre sur la somme entière n'est pas dans les fichiers gardés.
- Comme le prévoit Game design, cela va au Vérificateur.

## 2. Le tirage commun (une ligne)
C et la référence sont joués dans le même appel, avec le même tirage. Chaque clé reçoit un seul ordre, sur tous les éléments que l'un ou l'autre y rencontre, et chacun lit cet ordre restreint à ses propres éléments. Une issue de la référence est donc partagée par toutes les issues de C qui ne diffèrent que sur des clés ou des éléments qu'elle ne rencontre pas. Cela donne 26,0 issues communes par situation, alors que la référence seule en a 4,1 (`toutesLesIssues`, `tests/regles/delai-au-hasard.ts` ; la boucle de `jouerLaFamille`, `tests/socle/critere.ts`, l.124 à 135).

## 3. « C rend exactement la référence » (une ligne)
Dans mon rapport, la phrase ne valait que pour le nombre de journées : la somme vérifie seulement les 356 802. L'égalité de la vue finale, journée par journée, est établie par le test d'égalité sur le moteur (`tests/socle/horaires-sans-base.test.ts`, l.268 à 301). Ce test porte sur les 150 familles, tous les horaires et les trois versions, et il passe sur `69cf1759`. Le rejeu par le lanceur sur cet univers rend en plus tous les chiffres à zéro.

## 4. La répartition des trois comptes bloquants
**Par forme de famille, sur la somme entière** (fichiers gardés) :

| Familles | Forme (proches par cercle) | Chiffre 1 : paires (groupes) | Premier compte | Second compte |
|---|---|---|---|---|
| 6 | 2 cercles, 4 proches (4+4) | 0 | 4 788 | 0 |
| 26 | 2 cercles, 4 proches (4+3 ou 3+4) | 0 | 12 558 | 624 |
| 12 | 2 cercles, 4 proches (4+2 ou 2+4) | 0 | 5 100 | 288 |
| **44** | **avec un cercle de quatre proches** | **0** | **22 446** | **912** |
| 23 | 2 cercles, 4 proches (3+2 ou 2+3) | 230 (1 656) | 2 070 | 322 |
| 9 | 2 cercles, 4 proches (3+3) | 72 (432) | 1 512 | 216 |
| 21 | 2 cercles, 3 proches (2+2) | 84 (1 008) | 588 | 126 |
| 25 | 2 cercles, 3 proches (3+2 ou 2+3) | 0 | 2 475 | 200 |
| 7 | 2 cercles, 3 proches (3+3) | 0 | 1 190 | 0 |
| 1 | 3 cercles, 3 proches (2+2+2) | 6 (21) | 248 | 9 |
| 4 | 3 cercles, 4 proches (2+2+2) | 318 (2 040) | 2 316 | 428 |
| 2 | 3 cercles, 4 proches (2+2+2), autre forme | 0 | 1 500 | 0 |
| 1 | 3 cercles, 4 proches (2+2+2), autre forme | 42 (270) | 264 | 14 |
| 15 | 3 cercles, 4 proches, neuf autres formes (2 ou 3 par cercle) | 1 063 (7 851) | 14 174 | 1 446 |
| **106** | **sans cercle de quatre proches** | **1 815 (13 278)** | **27 337** | **2 761** |

- **Les 44 familles qui ont un cercle de quatre proches ne donnent aucune paire au chiffre 1.** Elles donnent pourtant 22 446 paires au premier compte et 912 au second.
- Au sein d'une même forme, toutes les familles rendent un chiffre 1 non nul, ou aucune. Il est non nul dans 72 familles.
- Le premier compte est non nul dans les 150 familles, le second dans 135.

**Par horaire et fin, par version, par sorte de monde et nombre de proches en vol, avec ou sans refus** : ce n'est pas dans les fichiers gardés, et cela demande le passage complet chiffré à la fin. Un seul fait d'existence, qui touche la prémisse de Game design (« une ouverture refusée ne fixe rien ») :
- dans les cinq familles recalculées, **1 095 certitudes sur 1 754 naissent sans aucun refus vu par Marie** ;
- l'exemple 3 ci-dessous n'a même aucune ouverture pendant le délai.

Ce n'est pas une répartition.

## 5. Des exemples, tels que Marie les voit
Tous sont tirés des familles recalculées, avec la version corrigée relancée à 5 s, sauf le genre 4. Les heures se lisent après 18h. « Rien à deviner » est le « rien » du repère.

**Genre 1, exemple 1 (famille 138 ; Amis = Hugo, Paul, Zoé ; Famille = Léa, Paul ; Club = Hugo, Zoé ; H1 a).** Hugo n'a pas répondu ; Léa est en vol (06 ou 16) ou tardive ; Paul et Zoé ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Famille s'ouvre (1 carte ; visages Léa et Paul) ; Amis : Rien à deviner ;
  - à 18h01, Club s'ouvre (1 carte ; Zoé) ; Amis : toujours Rien à deviner.
- Ce qui devient sûr : Hugo n'a pas répondu. Il n'est montré nulle part, et Amis, où il est, n'a pas de carte.
- Ce que montrait la référence : Amis 1 carte (Hugo, Paul), Famille 1 (Léa), Club 1 (Zoé). Hugo y est un visage à côté de la carte de Paul. Hors de la référence ; aucun refus.

**Genre 1, exemple 2 (famille 101 ; H1 a).** Léa n'a pas répondu ; Hugo est en vol ou tardif ; Paul et Zoé ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Amis s'ouvre (1 carte ; Hugo, Zoé) ; Famille : Rien à deviner ;
  - à 18h01, Club s'ouvre (1 carte ; Paul).
- Ce qui devient sûr : Léa n'a pas répondu.
- Ce que montrait la référence : Amis 1 (Hugo), Famille 1 (Léa, Zoé), Club 1 (Paul). Léa y est couverte par la carte de Zoé. Hors de la référence ; aucun refus.

**Genre 2, exemple 3 (famille 128 ; Amis = Léa, Paul ; Famille = Hugo, Paul ; H1 b).** Hugo n'a pas répondu ; Léa est tardive (18h00:30) ; Paul n'a pas répondu, ou il est tardif.
- Elle voit :
  - à 18h00:01 et à 18h00:22, Rien à deviner partout ;
  - à 18h00:35, Amis s'ouvre (1 carte ; Léa) ;
  - Famille reste Rien à deviner jusqu'à 18h01.
- Ce qui devient sûr : Hugo n'a pas répondu.
- Ce que montrait la référence : quand Paul n'a pas répondu, Amis 1 (Léa, Paul) et Famille Rien à deviner ; quand Paul est tardif, Amis 1 (Léa) et Famille 1 (Hugo, Paul).
- Hors de la référence. Aucun refus, aucune ouverture pendant le délai : les places sont fixées par la lecture de 18h00:22, avant les réponses de 18h00:30.

**Genre 2, exemple 4 (famille 138 ; H1 a).** Léa n'a pas répondu ; Zoé est en vol ou tardive ; Hugo et Paul ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Amis s'ouvre (1 carte ; Paul) ; Famille : Rien à deviner ;
  - à 18h01, Club s'ouvre (2 cartes ; Hugo, Zoé).
- Ce qui devient sûr : Léa n'a pas répondu.
- Ce que montrait la référence : Famille 1 (Léa, Paul), avec Léa couverte par la carte de Paul. Hors de la référence ; aucun refus.

**Genre 3, exemple 5 (famille 58 ; Amis = Hugo, Paul ; Famille = Léa, Paul ; Club = Hugo, Léa ; H4 a).** Hugo n'a pas répondu ; Léa est en vol à 18h00:06 ; Paul a répondu avant 18h.
- Elle voit :
  - à 18h00:05, Famille a une manche ; Amis et Club : Rien à deviner ;
  - à 18h00:07, l'ouverture de Famille est refusée ; Amis s'ouvre (1 carte ; Paul) ;
  - à 18h01, Club s'ouvre (1 carte ; Hugo, Léa).
- Ce qui devient sûr : Hugo n'a pas répondu.
- Ce que montrait la référence : la même vue finale, dans le même monde et le même tirage. Dans cette famille, elle donne aussi cette vue quand Hugo a répondu. C'est la suite des écrans, avant et après la réponse de 18h00:06, qui le rend sûr : « par le moment ». Un refus est vu.

**Genre 3, exemple 6 (famille 138 ; H1 a).** Zoé n'a pas répondu ; Léa est en vol ou tardive ; Hugo et Paul ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Amis s'ouvre (1 carte ; Paul) ; Famille : Rien à deviner ;
  - à 18h01, Famille a maintenant une manche (1 carte ; Léa), puis Club s'ouvre (1 carte ; Hugo, Zoé).
- Ce qui devient sûr : Zoé n'a pas répondu.
- Ce que montrait la référence : la même vue finale, que la référence donne aussi quand Zoé a répondu. Par le moment ; aucun refus.

**Genre 4, exemples 7 et 8 : familles 11 et 101**, décrits en partie 1. La référence montrait par exemple, pour la famille 11 : Amis 1 (Léa), Famille 1 (Hugo), Club 1 (Paul, Zoé). Paul y est couvert.

**Hors de la référence, exemple 9 (famille 11 ; H1 a).** Hugo n'a pas répondu ; Zoé est en vol ou tardive ; Léa et Paul ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Amis s'ouvre (1 carte ; Léa) ; Famille : Rien à deviner ;
  - à 18h01, Club s'ouvre (2 cartes ; Hugo, Paul, Zoé).
- Ce qui devient sûr : Hugo n'a pas répondu (genre 3).
- Ce que montrait la référence : Amis 1 (Zoé) et Famille 1 (Hugo, Léa), ou Famille 1 (Léa) et Club 1 (Hugo, Paul). La vue de C n'existe jamais sous la référence. Aucun refus.

**Hors de la référence, exemple 10 (famille 101 ; H1 b).** Hugo n'a pas répondu ; Léa est tardive ; Paul et Zoé sont en vol.
- Elle voit :
  - à 18h00:22, Famille s'ouvre (1 carte ; Zoé) ;
  - à 18h01, Club s'ouvre (2 cartes ; Léa, Paul) ;
  - Amis : Rien à deviner tout du long.
- Ce qui devient sûr : Hugo n'a pas répondu (genre 2).
- Ce que montrait la référence : Amis 1 (Hugo, Paul) ou Amis 1 (Hugo, Zoé). Hugo y est couvert. Aucun refus.

**Par le moment, exemple 11 (famille 138 ; H1 b).** Paul n'a pas répondu ; Hugo et Léa sont en vol ; Zoé a répondu avant 18h.
- Elle voit :
  - à 18h00:01, Club s'ouvre (1 carte ; Hugo, Zoé) ;
  - à 18h00:22, Famille s'ouvre (1 carte ; Léa) ;
  - Amis : Rien à deviner tout du long.
- Ce qui devient sûr : Paul n'a pas répondu.
- Ce que montrait la référence : Amis 1 (Paul, Zoé), Famille 1 (Léa), Club 1 (Hugo). C'est aussi hors de la référence ; aucun refus.

**Par le moment, exemple 12 (famille 101 ; H1 a).** Hugo n'a pas répondu ; Léa est en vol ou tardive ; Paul et Zoé ont répondu avant 18h.
- Elle voit :
  - à 18h00:01, Famille s'ouvre (1 carte ; Léa, Zoé) ; Amis : Rien à deviner ;
  - à 18h01, Amis a une manche (1 carte ; Hugo, Paul) ; Club : Rien à deviner.
- Ce qui devient sûr : Hugo n'a pas répondu.
- Ce que montrait la référence : Amis 1 (Hugo, Paul), Famille 1 (Zoé), Club 1 (Léa). La vue de C existe sous la référence dans cette famille, et Hugo peut y avoir répondu. Aucun refus.

## 6. Ces cas se ferment-ils sans aucune des quatre choses ? **Non.**
Mon classement des 1 754 certitudes des cinq familles recalculées : c'est un constat sur ces familles, à vérifier sur la somme entière par le passage chiffré plus bas.

- **(a) Les cas « par le moment » : la vue finale est celle de la référence (570 certitudes ; 621 paires sur la somme entière).**
  - C'est ce qu'Aujourd'hui montre avant puis après l'enregistrement d'une réponse, après 18h, qui rend sûr.
  - Pour les fermer, Aujourd'hui ne doit plus changer quand une telle réponse s'enregistre. Il faut alors traiter la réponse selon l'heure où elle s'enregistre (chose 2), ou ne rien montrer qui en dépende jusque-là (l'écran d'attente, chose 4).
- **(b) Les cas où la vue finale n'existe pas sous la référence (1 184 certitudes ; 1 427 paires hors de la référence sur la somme entière).**
  - **Toutes** ont, dans chaque monde du groupe, une réponse enregistrée **après** la première fixation des places. Cette fixation vient d'une ouverture pendant le délai, d'un envoi de H6 reçu par le serveur, ou de la première demande après 18h00:21.
  - Les places suivent les réponses connues à cet instant. La réponse arrivée ensuite ne peut plus rien y changer, et les autres proches se placent autour (exemples 1, 2, 4 et 10).
  - Quand une manche ouverte a fixé ces places, retrouver la vue de la référence demande de changer cette manche (chose 1), ou de choisir où placer les autres pour ne laisser personne seul sans carte (chose 3).
- **Le seul sous-cas qui échappe aux quatre choses** : des places fixées par la première demande après le délai, sans qu'aucune manche ne les ait montrées (exemple 3). Le fermer demanderait qu'une place pas encore montrée puisse bouger.
  - Ce n'est pas l'une des quatre choses, mais c'est une modification de C : la règle « les places ne font que s'ajouter » (D-187 point 9). Je ne la propose pas.
  - Elle ne fermerait ni (a), ni les cas fixés par une ouverture.
- Je ne sais pas si D-187 sans délai ou le code d'avant ont ces cas sur ces mondes : ce n'est pas mesuré (voir ci-dessous).

## Le coût, sans rien lancer
Base de calcul : le passage de C a demandé 19 209 s de calcul (5,3 h) pour 118 281 984 journées, avec des morceaux de 459 à 1 419 s, quatre à la fois. Les familles les plus lourdes prennent environ 1 140 s chacune, au-delà de 10 minutes : elles se découpent par horaire. La référence, nécessaire au test de nouveauté, se calcule à part pour chaque famille, en quelques minutes en tout.
- **Les répartitions de la question 4, sur la somme entière** : un passage de C avec relevés, soit environ 5,3 h de calcul, environ 1,5 h avec quatre cœurs, en une dizaine de commandes de moins de 10 minutes. Il faut aussi y décider s'il faut lancer ce passage, puisque c'est un nouveau passage de C.
- **La perte remesurée sur les mêmes mondes** (C, D-187 sans délai, code d'avant) : un passage par construction. Le moteur connaît les auteurs des cartes montrées, mais ne les note pas : il faut un petit script de lecture, sans rien changer à C.
  - **C** : environ 5,3 h de calcul ; ce passage peut être partagé avec celui de la question 4.
  - **D-187 sans délai** : environ 1,1 fois C sur la seule situation mesurée (famille 2, H1 a : 252 807 journées, contre environ 224 000 extrapolées pour C), soit environ 6 h de calcul et 1,6 h avec quatre cœurs. C'est extrapolé d'une seule situation.
  - **Le code d'avant** : jamais mesuré sur ces mondes. Le plancher est celui de la référence, 18,7 millions de journées (environ 50 minutes). Un étalonnage sur deux familles, en moins de 10 minutes, donnerait le chiffre.
- **Les mêmes chiffres du critère pour D-187 sans délai et pour le code d'avant** : ils sortent des mêmes passages que la perte, sans coût de plus notable.
- **En tout**, environ 11 h de calcul, soit 3 h environ avec quatre cœurs, plus le code d'avant après son étalonnage.

## Fichiers
Les relevés des cinq familles sont gardés dans `(scratchpad) ` : `backend-q-famille-128.json`, `backend-q-famille-58.json`, `backend-q-famille-138.json`, `backend-q-famille-11.json` et `backend-q-famille-101.json`. Ils contiennent les certitudes, les écrans, les mondes et les vues de la référence. Les scripts jetables sont supprimés.

La base de test n'a été ni démarrée ni arrêtée. Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`.
