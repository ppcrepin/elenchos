<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : D-116 et D-117

## VERDICT : OK avec corrections

Les deux entrées peuvent entrer au journal une fois corrigés quatre points bloquants, tous en texte de remplacement. Les deux messages sont exacts à quelques phrases près, mais trop longs pour partir tels quels : coupes proposées plus bas. Rien ne demande de retour aux spécialistes, sauf deux questions déjà chez UX (l'organisation des Réglages, la phrase de Chrome).

## NOTE DE CLARTÉ

- Message de D-116 : 5/10. Exact, mais 57 lignes ; les deux remarques du porteur sont noyées au milieu.
- Message de D-117 : 6/10. Bon début (« À lire en premier »), puis 40 lignes de détails de même poids.
- Avec les versions proposées : 8/10 environ.

## Méthode et limites

- Pas d'outil `diff` ni d'accès à git : j'ai comparé les versions d'avant et d'après à la lecture, et jugé les statuts sur les rapports seulement. Aucun commit n'est vérifié.
- Lu en entier : les deux brouillons et leurs états d'avant, les deux rapports de Cohérence, D-102 à D-115, D-010 à D-014, D-022, D-029, D-082, `projet.md` §9 et §10, `vision.md`, les règles 9, 15, 18 et 20, et sept rapports (lot A, lot 7 écrans, revues du lot 3 et du lot 7 serveur au second tour, mesure des deux nettes, quatre derniers défilements). Le reste par recherche ciblée.
- `docs/produit.md` et `docs/onboarding.md` ne sont pas relus en entier.
- Aucun dossier interdit ouvert, aucun fichier modifié.

## Ce que l'orchestrateur a changé après Cohérence

Six endroits, tous lus :
- D-116, l. 41 et l. 120 : « coupe demandée à UX » devient « coupe trouvée, décidée par délégation ».
- D-116, message, l. 333 à 336.
- D-117, l. 66 : « (suite) » décidé.
- D-117, l. 133 : « Pas de relance. » compris.
- D-117, l. 135 : le repli ne suffit pas, mesures du lot 7.
- D-117, l. 148 : renvoi à D-116.

Ces ajouts créent cinq des constats ci-dessous (B1, B2, C1, C2, C3). Ils décident aussi cinq mots nouveaux que Cohérence n'a pas vus.

---

## Constats bloquants

**B1. D-116, l. 41 et message l. 333 à 336 : un défilement connu n'est plus dit au porteur.**
- Brouillon : « aucune exception à présenter si la mesure le confirme » ; message : « L'équipe a trouvé une coupe pour chacun ».
- Source : `quatre-derniers-defilements-ux.md`, « Limites et doutes » : « Même avec une ligne, la réponse 1 de Deviner défilerait alors d'environ 34 px » quand le téléphone est vraiment hors ligne. Et : « Rien n'est mesuré. »
- Le vrai hors-ligne est le cas ordinaire d'un envoi qui échoue. C'est le bloquant 2 de Cohérence qui revient, adouci.
- Autre écart : « qui tiennent alors » vaut pour 3, 7 et 13 px libres, sous la marge de 24 px.
- Correction, l. 41 : remplacer « aucune exception à présenter si la mesure le confirme » par « Calculé, non mesuré ; les quatre états tiendraient avec 3 à 13 px libres, sous la marge de 24 px. Sans aucun réseau, le bandeau s'ajoute et Deviner défilerait encore d'environ 34 px (estimé) : exception probable à D-112 point 1, à présenter au porteur si la mesure la confirme. »
- Correction du message : voir la version proposée.

**B2. D-117, point 2 et message l. 387 à 390 : un repli présenté comme la solution, alors qu'il est mesuré insuffisant.**
- La l. 135 le dit. Le reste de l'entrée ne suit pas :
  - l. 126 : « Estimé, non mesuré » ;
  - l. 137 : « rien n'est mesuré » ;
  - l. 189 : « 556 px sur 583 au repos (mesuré, D-115 point 3) » ;
  - l. 203 : « D-112 (sur estimation) » parmi ce qui tient.
- Source : `lot7-ecrans-construit.md`, écran 1 :
  - au repos, +62 px sur l'iPhone SE, +30 avec le premier resserrement du lot A ;
  - pire cas, environ 62 px de trop après les trois étapes ;
  - Réglages ouverts depuis le refus, +29 px avec trois cercles.
- Le message décrit le repli sans dire que les Réglages débordent déjà au repos, contre la règle du porteur.
- Corrections :
  - l. 126 et 137 : remplacer par « Mesuré par le lot 7 (`rapports/lot7-ecrans-construit.md`, écran 1) : voir plus bas. »
  - l. 135 : remplacer « 30 px au niveau 1 » par « 62 px de trop avec la mise en page actuelle, 30 avec le premier resserrement du lot A », et ajouter « La mesure de D-115 point 3 (556 sur 583) n'est pas retrouvée sur l'écran construit. »
  - l. 189 : remplacer la phrase par « Mesuré (lot 7) : l'écran du refus, 332 px sur 587 ; les Réglages ouverts depuis le refus dépassent de 29 px avec trois cercles de 40 signes, et de 9 px après un départ. Ils suivent l'organisation demandée à UX (point 2). »
  - l. 203 : retirer D-112 de « Tiennent ».
  - « Ne décide pas » : ajouter « l'organisation des Réglages qui tienne sur l'iPhone SE, demandée à UX, et, faute de mieux, l'exception à présenter au porteur (point 2) ».
  - Message : voir la version proposée.

**B3. D-117, l. 117 et message l. 385 : une phrase décidée, que le constructeur dit fausse.**
- Brouillon : « dans Chrome, touche l'icône à gauche de l'adresse, puis Notifications », avec « peut-être faux […] à vérifier par Front-end » (l. 137).
- Source : `lot7-ecrans-construit.md`, « Phase 2 non faite » : le manifeste porte `"display": "standalone"` ; « « touche l'icône à gauche de l'adresse » est faux dans ce mode », y compris « la phrase courte proposée pour Chrome refusé ».
- C'est le mode de l'icône, celui du père.
- Correction, l. 117 : ajouter « Non retenue en l'état : fausse quand le jeu s'ouvre par son icône (lot 7). Retour à UX ; d'ici là, cette phrase n'est pas construite. » ; l. 137 : remplacer « est peut-être faux » par « est faux ».

**B4. D-116, message l. 342, et entrée l. 182 et 191 : « une fois, et une seule » est contredit par le point B de la même entrée.**
- Brouillon, l. 191 : « la règle promet que chaque tension devenue nette est dite ». Message : « Si un de vos curseurs est devenu net, elle le dit une fois, et une seule. »
- Sources :
  - règle 18, `regles.md` l. 326 : « S'il y en a plusieurs : la plus éloignée de 1/2 » ; la règle ne promet pas « chaque » ;
  - `mesure-deux-nettes-meme-semaine.md` : 25 % des tensions devenues nettes ne sont jamais annoncées chez les assidus ;
  - la limite de la l. 203 (révélation refermée avant la phrase) en perd d'autres.
- Autre défaut : « ne se répète plus » décrit un défaut qui n'a jamais atteint le porteur. Il est né au premier tour du lot 3.
- Corrections :
  - l. 182 : « chaque curseur devenu net et choisi par la phrase est dit une fois, et une seule ; les limites sont plus bas (point B, révélation refermée) » ;
  - l. 191 : « Le fond tient : une tension devenue nette se dit au dimanche qui suit, même après une semaine sans phrase ; à plusieurs, la règle n'en dit qu'une (point B). » ;
  - message : voir la version proposée.

---

## Constats à corriger

**C1. D-116, l. 282, l. 6 et l. 10 : listes périmées depuis l'ajout des coupes.**
- L. 282 dit encore « les deux coupes demandées à UX […] et, faute de coupe, les exceptions ». La l. 41 les dit trouvées et décidées.
- Correction, l. 282 : « l'exception à D-112 pour l'envoi qui échoue sans aucun réseau, si la mesure la confirme (point 1 b) ».
- L. 10 : ajouter « au lot A, second tour, d'après l'orchestrateur, sans rapport : les deux coupes des points 1 b et 2 g ».
- L. 6 : ajouter « sauf ces deux coupes ».

**C2. D-116, l. 120 : « Précise les maquettes 1.13 et 5.4 ».**
- Source : le rapport d'UX rattache 5.4 à l'étiquette « (suite) » de la fiche, qui est dans D-117.
- Correction : « Précise la maquette 1.13 (D-014) ». Porter 5.4 dans D-117, l. 78.

**C3. D-117, l. 61 contre l. 66 : « Aucun mot n'est nouveau », puis « Les quatre raisons (suite) » décidé.**
- Correction, l. 61 : « Un seul mot nouveau : « (suite) », quand les raisons se partagent (clé `REVELATION.fiche.quatreRaisonsSuite`, à relire) ».
- Ajouter la clé à « À aligner ».

**C4. « À aligner » de D-116 : les mots des coupes manquent.**
- Source : rapport d'UX, « Décisions antérieures touchées » : les mots N18 (`docs/etape-6/contenu-test.md`, l. 299 ; `jeu/CONTRAT.md`, l. 889) et `repondre.test.ts`, l. 495, « doivent suivre ».
- Ajouter aussi `COMMUN.reseau.pasEnvoye`, la seconde clé (« Réessaie quand le réseau revient. ») et `COMMUN.erreurs.tropDeDemandes`.

**C5. En-têtes des deux entrées : « Relue par Cohérence, ses constats sont appliqués ».**
- Les ajouts de l'orchestrateur sont postérieurs à cette relecture.
- Correction : ajouter « Ajouts postérieurs à Cohérence, vus par le seul Vérificateur : les coupes des points 1 b et 2 g (D-116) ; « (suite) » et les mesures du lot 7 (D-117). »

**C6. D-117, l. 97 : « L'écran tient : 495 points sur 531 dans le pire cas ».**
- Source : `lot7-ecrans-construit.md`, écran 2 : « Je ne retrouve pas le « 495 sur 531 » d'UX. » Tel qu'il part (A et C éteints), il tient avec 25 px de marge sur l'iPhone SE. Avec A et C allumés, il dépasse de 112 px (98 resserré).
- Correction : « Mesuré (lot 7) : tel qu'il part, A et C éteints, l'écran tient (25 px de marge sur l'iPhone SE). Avec les lignes de A et de C, il dépasse de 112 px : à régler si le porteur les retient. »
- À porter dans le message des trois questions de D-115.

**C7. D-117, l. 11, 205 et 206 : « sans rapport » et « estimé » sont périmés.**
- Le rapport existe (`lot7-ecrans-construit.md`), et la l. 135 le cite.
- Correction, l. 11 : « non relus ; rapport : `rapports/lot7-ecrans-construit.md` » pour 1 f, 2 a, 4 a, 4 b et 4 c.
- Correction, l. 205 : « Mesuré (lot 7) : 5.1, 305 px au repos, 326 avec une erreur ; Réglages sans cercle, 539 sur 647 ; clavier simulé seulement. »
- Correction, l. 206 : l'essai depuis 5.1 est fait en test navigateur (cinq gestes, fichier emporté compris). Restent le simulateur et le vrai clavier.

**C8. D-116, l. 108, et message l. 322 : la ligne des Réglages.**
- Source : lot 7 : elle fait dépasser l'état le plus chargé de 171 px (137 resserré).
- Correction, l. 108 : ajouter « Mesuré par le lot 7 : elle ne tient pas dans l'état le plus chargé. Elle attend l'organisation des Réglages (D-117 point 2). »
- L. 11 : retirer « au lot 7 » de « À construire ».
- Message : retirer la l. 322.

**C9. D-117, l. 340 : « les deux fonctions du lot 3 ».**
- D-116, l. 11, dit une seule, `ceQueLeJoueurAVu`.
- Correction : « de la fonction `ceQueLeJoueurAVu` du lot 3 ».

**C10. D-116, message : la donnée nouvelle n'est pas dite.**
- L'entrée l'appelle « Une donnée de plus, sur les opinions », traitée comme une donnée de l'article 9 par prudence (l. 193 et 194).
- D-102 point 1 demande que chaque choix soit dit. Le message de D-117 le fait pour ses deux données.
- Correction : une ligne, dans la version proposée.

**C11. D-116, point 4 a, la reprise (l. 156 à 161).**
- Elle change où le joueur reprend, sur le seul avis du relecteur de code. Ni UX ni Game design ne sont cités : défaut de circuit, léger.
- La règle ne parle que de « titres ». Elle ne dit rien d'un soir de semaine, où l'étape marquée est une carte.
- Correction : ajouter « UX et Game design non consultés ; hors dimanche, la reprise repart au début de la révélation (à confirmer par le lot 3) », ou faire confirmer en une ligne par UX.

**C12. D-117, message l. 370 : « Une vérification empêche ».**
- L'entrée la dit non relue, sur une branche à part, avec deux limites (l. 278).
- Correction : « Une vérification est prête : elle bloque… ».

---

## Remarques

- **R1.** D-117, l. 21 : « Deux décisions du porteur sont modifiées ». S'y ajoutent, dans leur lettre : la règle 20, `produit.md` §5 (Historique) et D-014. L'entrée le dit point par point ; la l. 21 gagnerait à écrire « sur le fond ».
- **R2.** D-117, point 7 a : D-029 est un arbitrage personnel du porteur, pris contre Game design. La délégation le couvre, et le message le dit avec « Vous pouvez la refuser ». Je rejoins Cohérence. Le QCM qu'elle a rédigé reste la voie la plus sûre si l'orchestrateur hésite.
- **R3.** D-116, point A : « rien n'en va en ligne » ne dit pas ce que cela retient. L'entrée devrait dire si le lot 3 peut partir sans A, et ce que fait la version en ligne ce dimanche-là.
- **R4.** D-116, l. 203 : la révélation refermée avant la phrase perd aussi une tension devenue nette. C'est de même nature que le point B : à dire dans le message de B.
- **R5.** Le rapport d'UX compte un autre défilement, hors des deux entrées : `compteOrganisation`, 9 px. Il mérite une ligne sous « Ne décide pas » de D-117, à côté du Compte par e-mail.
- **R6.** « Trop de demandes. Réessaie dans un quart d'heure. » : la durée n'est vérifiée dans aucune source lue.
- **R7.** D-116, point B : le QCM « reste à écrire », alors que le message l'annonce « à part ». Sans gravité, si l'ordre d'envoi est tenu.
- **R8.** Mots à expliquer une fois dans les messages : « curseur net », « cercle qui dort », « défi ».

---

## Les huit contrôles

1. **Exactitude.** Vingt-six citations vérifiées mot pour mot, toutes justes :
   - journal : D-102 point 3, D-110 point 3, D-112 point 1, D-114 point 2, D-115 points 6, 8, 13 et 22, D-115 « D'ici là, A et C sont neutralisés », D-010 question 2, D-029, D-052 point 1 ;
   - règles 9, 18 (deux fois) et 20 ;
   - rapports : la phrase « Moi en tête », `message-d114.md`, les mots de la mesure, Game design sur la marge, les 53 %, « continuous prompting », « non revérifié », les chiffres du lot A, de la revue du lot B et d'UX pour le dimanche, les constats 3, 7 et 8 de la revue du lot 7.
   - Les écarts sont B2, B3, B4, C2, C6 et C7 : des faits périmés par le rapport du lot 7, pas des citations fausses.
2. **Décisions modifiées.** Toutes dites, avec le bon verbe. Seule exception : les mesures de D-115 points 3 et 16, contredites par le lot 7 sans que ce soit écrit (B2, C6).
3. **Écarté (§10).** Rien n'est réintroduit.
4. **Lignes rouges (§9).** Passées une par une, aucune touchée.
   - La mesure du point B porte sur des joueurs inventés, en interne.
   - « Thomas, Léa et Zoé ont déjà joué. » ne montre rien hors des cercles du joueur.
   - La ligne du défi arrêté ne dit ni cause ni pseudo.
5. **Sur-promesses.** B1, B4, C12. Dans le message de D-116, « Elle évite de fermer par réflexe » est une hypothèse d'UX, à écrire « Elle est là pour… ».
6. **Clarté.** Voir la note et les versions proposées.
7. **Format.** « vous », aucun code ni sigle, pas de QCM dans le message : tenu. D-102 point 1 demande « une ligne » par choix : non tenu en longueur.
8. **Niveau d'exigence.** Un expert ne signerait pas :
   - un repli « décidé » que la mesure dit insuffisant (B2) ;
   - une phrase d'écran connue fausse (B3) ;
   - deux messages de 100 lignes au total pour un porteur qui a demandé court.
   - Le reste est au niveau : désaccords nommés, limites écrites, tests à faire avec de vraies personnes.

## Délégation : ce qui relève du porteur

- **Rien de décidé ne relève de D-102 point 3.** Aucune dépense, aucun geste sur un compte, aucune invitation, aucun effacement définitif. Le point 8 de D-117 coupe le seul effacement nouveau, et l'abonnement est gardé aux points 5 et 7 a.
- **D-110 point 3.** Les règles 9, 15, 18 et 20 sont touchées dans leur lettre seulement, et c'est dit.
- **Les points A et B de D-116 sont les bons.**
- **À ajouter aux points réservés :**
  - l'exception probable du hors-ligne (B1) ;
  - l'organisation des Réglages (B2) ;
  - le débordement de « Quitter » si A et C sont retenus (C6).

## Contradictions entre les deux entrées

Trois : C8, C9, et la ligne des Réglages dite « à construire au lot 7 » d'un côté, « revient à UX » de l'autre. Le reste est aligné : point 2 g, bouton de 5.10, place de la ligne du défi, mots « Pas de relance. ».

---

## CORRECTIONS PROPOSÉES : les deux messages

### Message de D-116 (57 lignes ramenées à 21)

> Voici d'autres choix faits pour vous cette nuit, sur l'écran du jour et le dimanche soir. Tout peut être défait : il suffit de le dire. Rien n'est encore sur votre téléphone. Les images jointes montrent les écrans.
>
> *Vos deux remarques d'hier soir*
> - « 18h » ne disait rien. Sous le troisième rond, on lit maintenant « Révélation ». L'heure reste dans le rond, et les trois ronds sont à égale distance.
> - L'écran d'attente était lourd. Il tient en une carte : « Qui avait dit quoi ? », puis le compte à rebours. Dessous viennent votre phrase du jour et les proches qui ont déjà joué.
> - Une limite : après 18h, « Révélation » désigne celle du lendemain, et rien ne le dit. C'est à vérifier avec de vrais joueurs.
>
> *Répondre et Deviner*
> - Les deux défauts annoncés sont corrigés : le vide sous le texte du jour, et les deux rangées de ronds qui se ressemblaient.
> - Le bouton principal est au même endroit sur ces écrans, tout en bas.
> - « Une fois validé, tu ne peux plus changer. » passe au-dessus du bouton : on la lit avant de toucher. Vous l'aviez validée dessous.
> - Sous « Recevoir le message de 18h », une ligne prévient : « Pas de relance. Ton iPhone va te demander ton accord. » Sur le téléphone de votre père, elle nomme Chrome. Un refus dans cette fenêtre est définitif.
> - Quelques mots changent de forme ou de place, par exemple « À qui est cette réponse ? », ou « Passer » en haut de la carte. Les images les montrent.
> - Vous aviez demandé d'attendre la bêta pour changer le dessin. Ces retouches passent avant, comme les précédentes.
>
> *Ce qui défile encore, contre votre règle*
> - Sur le plus petit iPhone, deux cas défilaient encore un peu : l'attente avec plusieurs cercles de moins de trois joueurs, et un envoi qui échoue.
> - L'équipe a raccourci les phrases en cause. C'est en construction, pas encore mesuré.
> - Un cas restera sans doute : sans aucun réseau, un bandeau s'ajoute, et l'écran défilerait encore un peu. Si la mesure le confirme, on vous présentera l'exception.
>
> *La révélation et le dimanche soir*
> - Le Sans-Faute et Le Fidèle disaient « sept jours ». C'est faux une semaine où un jour n'a pas de texte. Ils disent maintenant « Une semaine sans erreur, sans rien passer. » et « a répondu à chaque texte cette semaine ».
> - Avec plusieurs cercles, le vote de l'Assemblée se montre un cercle par écran, avec un repère : « Famille · cercle 1 sur 2 ».
> - La phrase de la semaine vous dit quand un curseur de votre portrait devient net. Si cela arrive une semaine où vous n'avez pas eu de phrase, elle le dit le dimanche suivant.
> - Pour cela, le jeu garde une donnée de plus : sur quels curseurs vos réponses étaient nettes, sans dire de quel côté. Elle figure dans les données qu'on peut emporter.
> - Une limite, rare : une réponse en retard, entre 18h et 18h10, peut faire gagner Le Fidèle. Il apparaît alors sous le visage sans avoir été annoncé.
>
> *Le texte des droits*
> - La phrase sur le portrait commence par Moi : « Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu'à la révélation de 18h, un ou deux jours plus tard. » L'avertissement que vous avez lu suit, inchangé.
>
> *Trois questions vous arrivent à part*
> - Les couleurs de la carte de l'écran d'attente.
> - La phrase de la semaine, un dimanche où rien ne se révèle pour un joueur.
> - La phrase de la semaine, quand deux curseurs deviennent nets la même semaine : elle n'en dit qu'un.

Lignes retirées, parce que les images les montrent ou qu'elles ne changent rien pour lui : 303 à 305 (fondues), 317, 318, 322, 323, 325 à 328, 340, 341, 349, 351.

### Message de D-117 (45 lignes ramenées à 20)

> Voici d'autres choix faits pour vous, sur le reste du jeu. Tout peut être défait : il suffit de le dire. Rien n'est encore sur votre téléphone.
>
> *À lire en premier*
> - Un joueur qui quitte son dernier cercle ne voit plus que l'écran où l'on nomme un cercle. Il n'avait aucun moyen d'y effacer son compte, sauf à créer d'abord un cercle. Apple refuserait probablement l'application pour cela.
> - Une ligne « Réglages › » s'ajoute en bas de cet écran. Elle ouvre tous les réglages, dont « Tout effacer ».
> - Les réglages débordent encore sur le plus petit iPhone, contre votre règle. Un rangement est prévu : les petits titres « Compte » et « Cercles » partent d'abord. Il ne suffit pas dans tous les cas. L'équipe cherche mieux, et rien ne va en ligne avant.
>
> *Deux cas où le message de 18h s'arrête*
> - Un joueur sans cercle ne le reçoit plus : il lui annoncerait une question à laquelle il ne peut pas répondre. Il revient dès qu'il a de nouveau un cercle.
> - Aucune règle ne disait ce qu'il reçoit. L'équipe n'y a pas vu une règle du jeu à vous soumettre. Dites-le si vous lisez autrement.
> - Un joueur qui n'accepte pas une nouvelle version de l'accord ne le reçoit plus non plus, pour ne pas insister. Le jeu garde une petite marque pour s'en souvenir. Le message reprend dès qu'il accepte.
> - Vous aviez choisi que le message continue même quand un joueur ne joue plus. C'est la seule exception à ce choix. Vous pouvez la refuser.
>
> *Ce que le jeu garde*
> - Quand quelqu'un quitte un cercle, le jeu note à part lequel et quel jour, pendant 35 jours. On vous avait dit quatre semaines environ. Cette note sert à refaire le départ après une panne. Chacun la retrouve dans les données qu'il peut emporter, et dans le texte des droits.
> - Une vérification est prête : elle bloque une mise en ligne qui changerait la carte d'accord par mégarde. Sans elle, une simple retouche redemanderait l'accord de tous.
>
> *Des pages qu'on tourne, pour ne pas défiler*
> - Sur l'écran d'un proche, ses surprises ont leur page, ouverte par « Ses surprises › ». Vous aviez validé qu'elles soient sur cet écran : elles n'y tiennent pas sans défiler.
> - Dans l'historique, la phrase du jour n'apparaît plus : on la lit le jour même. Vous aviez validé qu'elle y figure : vous pouvez la reprendre.
> - La fiche d'un texte se lit en plusieurs pages quand elle est longue. Rien n'est retiré.
> - Dans Moi, avec plusieurs tempéraments, le portrait ne donne que leurs noms. Leur sens se lit dans Mes titres.
>
> *Des mots*
> - Avant de quitter un cercle, l'écran demande « Quitter Famille ? ». Il dit, en phrases courtes, ce que deviennent les réponses, le visage et les titres. L'écran pour tout effacer le dit avec les mêmes mots.
> - Un joueur déjà inscrit peut relever le défi d'un autre cercle. Si ce défi s'arrête, une ligne le lui dit une fois : « Ton défi s'arrête là. Pour entrer, il faudra une nouvelle invitation. » Avant, elle disparaissait sans un mot.
> - Le reste est plus petit : quelques mots des réglages, le bouton « Inviter un proche », un peu de place gardée en bas des pages.
>
> *En attendant vos réponses*
> - Les trois questions sur « Quitter un cercle » restent les vôtres. D'ici là, le jeu n'efface aucun cercle vidé par des départs.
> - Deux points iront à l'avocat. Ils vous seront présentés à part.

Lignes retirées ou fondues : 353, 354, 380, 384, 385 (la phrase de Chrome est fausse, B3), 388 à 390 (remplacées par la ligne honnête sur les Réglages), 398 et 399 (trop juridiques pour ce message, renvoyées à part), 402.

---

## CE QUI EST CORRECT (ne pas retoucher)

- La lecture de D-102 point 3 et de D-110 point 3 dans les deux entrées, six cas cités mot pour mot.
- Les points A et B de D-116, leur raison d'attendre, et le QCM de A.
- Les verbes « modifie la lettre », « fait exception », « précise », partout où Cohérence les avait demandés.
- Les désaccords nommés et attribués : UX et Direction artistique contre l'orchestrateur, UX contre Game design, UX contre Juridique.
- La ligne « Moi en tête », mot pour mot celle de Juridique.
- Les statuts du lot A et du lot 3, conformes aux rapports.
- Le point 8 de D-117 et les quatre verrous avant « Quitter ».
- Les sections « À lire en premier » et les phrases « Vous aviez validé… », « Vous pouvez la refuser », « Dites-le si vous lisez autrement ».

## Décisions antérieures touchées par cette relecture

Aucune de mon fait. Je signale que les mesures inscrites dans D-115 points 3 et 16 sont contredites par le lot 7 : à écrire dans D-117 (B2, C6).

## Fichiers

- le brouillon de D-116 (scratchpad de la session)
- le brouillon de D-117 (scratchpad de la session)
- `docs/etape-6/rapports/lot7-ecrans-construit.md` (source de B2, B3, C6, C7, C8)
- `docs/etape-6/rapports/quatre-derniers-defilements-ux.md` (source de B1, C2, C3, C4)
- `docs/etape-6/rapports/mesure-deux-nettes-meme-semaine.md` et `docs/etape-6/regles.md`, l. 326 (source de B4)
- `docs/decisions.md` (D-102, l. 924 ; D-112, l. 1013 ; D-115, l. 1055)
