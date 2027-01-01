<!-- Cohérence, 1er janvier 2027 : le message sur les pistes de la V2, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**VERDICT : Compatible avec réserves.** Le message ne décide rien et ne franchit aucune ligne rouge, mais cinq corrections sont à faire avant l'envoi (constats 1 à 5) : une phrase contredit une promesse faite aux joueurs, et deux idées touchent des règles validées sans le dire.

Fichier relu : `docs/etape-6/message-pistes-v2.md`

## A. À corriger avant l'envoi

**1. Section 6 : « Nous lirons chaque semaine les signalements et les avis de l'App Store. »**
- Problème : contredit la source et une promesse du jeu. Les signalements arrivent sur l'adresse personnelle du porteur (D-076 point 4), et ils portent un nom.
- Source : `avis-premiers-joueurs-ux.md`, contrainte 1 (« L'équipe ne lit jamais un e-mail ou un avis brut », page « Où, et chez qui » : « rien qui porte ton nom ne va à une IA ») ; partie C point 3 (« lus par le porteur chaque semaine ») ; canal 4 (« transmis sans le pseudo de son auteur »).
- Correction : « Vous lisez chaque semaine les signalements et les avis de l'App Store. Vous nous en dites l'essentiel, sans nom ni pseudo. »

**2. Section 6 : « Chaque lundi, envoyez-nous quatre lignes : ce qui a bloqué… »**
- Problème : la condition qui protège la même promesse manque.
- Source : UX, partie C point 4 (« sans prénom, sans réponse, sans opinion »).
- Correction : « Chaque lundi, envoyez-nous quatre lignes, sans prénom, sans réponse, sans opinion : ce qui a bloqué, ce qui n'a pas été compris, ce qui a plu, ce qui a gêné. »

**3. Section 2, idée 1 : « À deux, on se devine déjà. […] À trois, le vrai jeu prend le relais. »**
- Problème : décision modifiée, non signalée. L'idée change le §3 (cercle à deux en sommeil), la règle 5 et D-010 (cercle endormi sous trois membres actifs), et la phrase validée par D-011 (« dès que vous serez trois »). Le rapport le dit, le message non.
- Source : `gamification-1er-janvier-game-design.md`, idée 1, « Ce qu'elle touche » ; D-110 point 3 (une règle du jeu revient au porteur).
- Correction, à ajouter après la description : « Cela changerait une règle que vous avez validée : aujourd'hui, à deux, on attend le troisième sans deviner. Ce choix serait le vôtre. »
- Mineur, même phrase : « devine ce que Thomas a répondu » ; la source dit un côté seulement (défavorable, neutre, favorable). Proposé : « Marie devine de quel côté Thomas a répondu la veille. »

**4. Section 2, idée 3 : « tout le cercle devine une de ses réponses d'entrée, et plus seulement la personne qui l'a invitée. »**
- Problème : décision modifiée, non signalée. L'idée change qui voit les réponses d'entrée.
- Source : Game design, idée 3 : D-006 point 3, règle 15, la page « Qui, durée, droits » (seule la personne qui invite voit les trois premières réponses), D-079 point 2 (sans doute un nouvel accord de tous les joueurs, à confirmer par Juridique), D-187 point 8 en attente du porteur.
- Correction, à ajouter : « Cela changerait qui voit les réponses d'entrée. Aujourd'hui, le jeu promet que seule la personne qui invite les voit. Il faudrait sans doute redemander l'accord de chaque joueur. Ce choix serait le vôtre. »

**5. Section 2, la carte du titre : « Elle ne dirait rien de personnel. Mais elle ferait sortir quelque chose du cercle : ce choix serait le vôtre. »**
- Problème a : la ligne rouge est signalée, mais pas nommée. Le §9 la dit non négociable et ne prévoit qu'une exception (le Portrait de l'année).
- Problème b : « rien de personnel » est inexact et se retourne contre l'argument. L'image dit le titre du joueur (« Mon cercle ne me devine pas »), et l'exception du §9 repose sur « ne parle que de soi ».
- Problème c : « titre de la semaine » est inexact. La source retient Le Devin, Le Mystère et Le Sans-Faute (un rare), et exclut Le Fidèle (un titre).
- Correction : « Il propose aussi, pour après l'élection, une image d'un titre gagné (Le Devin, Le Mystère ou Le Sans-Faute) à montrer à un ami. Elle ne porterait ni nom, ni réponse, ni chiffre. Mais elle toucherait une de vos lignes rouges : rien ne sort du cercle. Vous seul pouvez ouvrir cette exception. »

## B. Faits et chiffres

**6. Section 4 : « L'élection présidentielle a été avancée aux 11 et 25 avril. La liste officielle des candidats paraîtra au plus tard le 19 mars. »**
- Problème : statut inexact. Ce sont une annonce et un calcul, présentés comme acquis.
- Source : Contenu B.1 : annonce de l'Élysée du 23 décembre ; décret pas paru, dû au plus tard le 31 janvier ; le 19 mars est « mon calcul », d'après une règle lue dans un résumé.
- Correction : « L'Élysée a annoncé le 23 décembre que l'élection est avancée aux 11 et 25 avril. Le décret n'est pas encore paru. D'après notre calcul, la liste officielle des candidats paraîtrait au plus tard le 19 mars. »

**7. Section 4 : « Cela laisse de trois à cinq mercredis »**
- Problème : change le chiffre sur lequel le porteur a choisi (D-142 point 6 : « quatre ou cinq »), sans le dire. Contenu B.5 point 3 demande cette ligne.
- Correction : « Cela laisse de trois à cinq mercredis de questions de campagne, et non plus quatre ou cinq, entre la liste et le 7 avril. »

**8. Section 3 : « environ trois semaines de plus »**
- Problème : contradiction avec le détail de la source. Front-end : voie A, 6 à 8 jours ; voie B, 14 à 20 jours en tout. L'écart est de deux semaines environ. Lu après « une semaine et demie », « trois semaines de plus » donne quatre semaines et demie, hors fourchette. (La formule vient du QCM de Front-end, lui-même incohérent avec son détail.)
- Correction : « environ trois à quatre semaines en tout ».
- « Une semaine et demie » (6 à 8 jours) : fidèle.

**9. Section 3 : « Comptez quatre à six semaines après l'ouverture du compte. »**
- Problème : la condition de la source manque (« si 12 testeurs sont trouvés tout de suite »).
- Correction : « Comptez quatre à six semaines après l'ouverture du compte, si les 12 personnes sont trouvées tout de suite. »
- Fidèles à `android-verifications-google-1er-janvier.md` : 25 dollars une fois, 12 personnes, 14 jours, une semaine environ.

**10. Section 3 : « emballer la version Chrome, qui tourne déjà » et « Nous recommandons la première. »**
- Problème a : la voie recommandée touche une décision, non dite. Dans Chrome, on ne peut pas créer de cercle (D-094 point 3). Front-end et Back-end : Google refuserait sans doute une application où celui qui télécharge ne peut rien faire ; il faut lever cette exception, Juridique d'abord, puis le porteur.
- Problème b : la dépense et le choix ne sont pas rendus au porteur (D-063, D-102 point 3, D-195 point 3).
- Correction, à ajouter après « Nous recommandons la première. » : « Il faudrait y permettre de créer un cercle, ce que la version Chrome ne fait pas aujourd'hui. Le choix et la dépense vous reviennent : rien n'est payé sans votre accord. »

**11. Section 4 : « une question pour votre avocat, fin janvier »**
- Problème : deux faits fondus. Fin janvier, c'est la question au porteur (les avocats de sa famille, sans frais, ou une consultation payante, prix d'abord). La demande à l'avocat part début février (Contenu B.4, B.5 point 1).
- Correction : « une demande d'avis à un avocat, début février. Fin janvier, nous vous demanderons lequel. »

**12. Section 1, point 3 : « Un jour sans rien à deviner, l'écran est vide, sans un mot. »**
- Problème : inexact. Un jour sans rien à deviner, l'écran dit « Rien à deviner pour l'instant… » (UX, amélioration 2). L'écran vide est une panne rare (amélioration 3). Le cas grave est omis : une réponse du jour perdue, possible à partir de février.
- Correction : « Dans de rares cas, l'écran Deviner reste vide, sans un mot. Un cas plus grave, possible à partir de février, ferait perdre la réponse du jour. »

**13. Section 1, point 4 : « Après la connexion, le joueur n'arrive pas sur la page du jour. »**
- Problème : trop général, et vocabulaire. Source : retour sur le dernier onglet gardé, par exemple Moi (D-193 point 4) ; à la première installation, sans doute Aujourd'hui (hypothèse d'UX).
- Correction : « Après une reconnexion, le joueur peut arriver ailleurs que sur Aujourd'hui. »

**14. Section 1, points 1 et 2**
- « Beaucoup ne le feront pas. » : hors sources, rien n'est mesuré (UX : comportements « déduits, pas vus »). Hypothèse raisonnable, à dire comme telle : « Nous craignons que beaucoup ne le fassent pas. »
- « rien ne pousse à inviter le troisième » : un peu fort. Source : « + Inviter » n'est que dans Le Cercle, et rien ne dit au proche qu'il peut inviter. Proposé : « À deux, rien ne dit au proche qu'il peut inviter lui aussi. »

## C. Statuts et vocabulaire

**15. Section 5 : « les dons, déjà étudiés : une question vous attend »**
- Problème : statut et mot. Le porteur a déjà choisi « une contribution libre, sans aucun avantage dans le jeu » (D-042 point 3). « Dons » glisse vers le sens fiscal, que la note réserve à l'association.
- Correction : « la contribution libre, que vous avez déjà choisie : une question vous attend sur sa forme ».

**16. Section 5 : « céder le format à un éditeur d'un autre pays. Il faudrait une société. »**
- Problème : la source dit « une structure » (association ou société) et ajoute que le statut « hors métier, sans revenu » tombe (D-076 point 3 ; `remuneration-note.md`, section 4 et annexe C). « Céder » peut se lire « vendre le jeu ».
- Correction : « plus tard, accorder une licence du format à un éditeur d'un autre pays. Il faudrait une association ou une société, et vous ne seriez plus éditeur non professionnel. »

**17. Section 5 : « Ce qui se voit fait savoir qui paie. »**
- Fidèle à D-042 point 3 (règle 2). Game design écrit « devient une devinette de plus » : même sens. Rien à changer.

**18. Section 4, titre : « Les questions sur les programmes des candidats »**
- Problème : glissement. D-142 point 3 : « question de campagne », « ce n'est pas la proposition d'un candidat ». Le titre fait revenir le comparateur écarté au §10.
- Correction : « Les questions de campagne ».
- À ajouter, dû d'après Contenu B.5 point 2 : « Elles citeront tous les candidats de la liste, comme vous l'aviez choisi, et non les seuls principaux. »

**19. Section 1, point 5 : « On ne peut pas retirer un membre d'un cercle. Une question vous attend déjà »**
- Fidèle (D-174, D-195 point 6). Le principe est déjà retenu par le porteur. Plus exact : « Vous avez dit oui au principe ; une question vous attend sur la forme. »

**20. Section 6 : impératifs (« Regardez », « posez-lui », « envoyez-nous »)**
- Contradiction interne légère avec « Rien de ce message n'est décidé ». Les proches sont l'affaire du porteur (D-102 point 3).
- Correction de la phrase d'entrée : « Sans rien pister, la meilleure source, c'est vous. Si vous le voulez : ».

**21. Renvois de fin**
- « améliorations de l'arrivée (D-194, D-174) » : D-194 porte sur le Gmail du compte de test. Les sources des points 3 et 4 sont D-188 point 8 et D-193 point 4 ; celle du point 1, D-098. Proposé : « (D-098, D-188 point 8, D-193 point 4, D-174) ».
- « accrocher » : ajouter D-079 point 2 et D-187 point 8 (idée 3), et la règle 15.
- « Android » : ajouter D-094 point 3.
- « candidats » : ajouter le §10.
- « financer » : ajouter D-042 point 3.

## D. Lignes rouges (§9), une par une
- Proximité partisane cumulée : non touchée. D-142 tient (aucun écran ne regroupe par candidat).
- Chiffre public sur les joueurs : non touchée.
- Taux d'accord entre deux personnes, classement permanent : explicitement écartés par le message. Fidèle.
- Mise en scène du désaccord : non touchée. L'idée 2 reste « sans nombre ni nom ».
- Rien ne sort du cercle : touchée par la carte du titre (constat 5). L'idée 3 ne sort pas du cercle, mais change une promesse de confidentialité (constat 4).
- Ni vente ni publicité : tient. La licence ne fait passer aucune donnée de joueur (Game design).

## E. Forme (D-082)
- Aucun code ni numéro de règle dans le corps ; renvois à la fin ; message seul, sans QCM : conforme.
- « Notre game designer » : mot anglais, non défini. Proposé : « Notre spécialiste du jeu ».
- Longueur : six sujets en un message. D-195 point 6 annonce bien « un second message sur les pistes », donc compatible. Les ajouts des constats 3, 4, 5 et 10 l'allongent d'environ huit phrases. Si c'est trop, couper la section 6 en premier : elle ne sert qu'après la sortie.

## F. Limites de cette relecture
- `decisions.md` n'a pas été lu en entier : seulement D-006, D-010, D-011, D-042, D-054 point 1, D-063, D-076, D-082, D-094, D-102, D-110, D-142, D-174, D-193 à D-196.
- Non ouverts : `produit.md`, `vision.md`, `onboarding.md`, `reglages.js`, D-054 point 3, D-066 points 3 et 4, D-188. Sur ces points (règles 5 et 15, la phrase de « Qui, durée, droits »), je m'appuie sur les rapports des spécialistes.
- Les dates de l'élection et les règles de Google ne sont vérifiées que contre les rapports, pas contre les sources officielles.
- Aucun fichier écrit, aucun dossier interdit ouvert.
