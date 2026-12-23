<!-- Rapport de Cohérence (livraison de la version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : la livraison (Cohérence)

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est modifiée sans que ce soit dit. Aucune ligne rouge n'est touchée. Deux réserves demandent une correction ou un choix avant l'envoi (écarts 1 et 2). Les autres sont des inexactitudes d'attribution ou de formulation.

## Ce qui tient, vérifié

- **La promesse (D-002).** Ses mots ne changent pas. Elle est mot pour mot dans `jeu/public/textes/accueil.js` (ligne 16) et dans `docs/etape-6/pas-a-pas-app-store.md` (lignes 310 et 315). Sa sortie de la vidéo est dite dans D-086 point 2 et dans le message.
- **Le sens du mot (D-049).** « Mettre à l'épreuve / ce qu'on croit savoir. » est un fragment mot pour mot de `compte.js` ligne 37. Le mot grec est celui de la ligne 35.
- **Le logo (D-050).** Images 53.5 à 60.7 : logo complet du soir, une seule paire de guillemets, grec en étain.
- **Les curseurs suivent le calcul de la 1.0.** `zone()` dans `scenario.js` (ligne 154) reproduit `curseur()` de `portrait.ts` (lignes 69 à 74) avec les valeurs de `constantes.ts` (19/20, 7/80, 1/4). J'ai recalculé les états :
  - P part de 16,9–100 % et finit à 62,5–87,5 % (W = 8, le plancher) ;
  - S finit à 20–80 %, centré ;
  - L reste à 2,5–97,5 %.
  - Les images 21.1, 22.5, 24.0 et la planche le montrent.
- **Le dessin des curseurs (D-012, D-014, D-085 point 2).** Bande unie, sans centre foncé, jamais un point, une seule teinte. La fiche dit qu'il ne vaut que pour la vidéo. Aucun prénom près d'un curseur (§9).
- **Le rythme (D-085 point 1).** Tous les temps du code correspondent au tableau d'UX (1.1) jusqu'à l'image 1592. Seul le mouvement des curseurs, à l'intérieur du plan 4b, s'en écarte, comme prévu en partie 4 de `video-3-propositions.md`. D-086 point 3 dit le passage à 60,80 s.
- **La variante (D-085 point 4).** La question est reposée, comme prévu.
- **La musique (D-084, D-085 point 5).** J'ai recalculé à partir du script, sans rien écouter :
  - vitesse 47,70 / 46,43, soit +2,7 %, sous le plafond de 3 % de la règle 1.4 ;
  - fondu enchaîné à 50,00 s ;
  - accords à 51,69, 53,07 et 54,97 s ;
  - fondu final de 59,10 à 60,60 s.
  - Le déplacement de la coupe (5:21 au lieu de 5:15–5:18) sort d'une règle de la Direction artistique, pas d'une décision, et la fiche le dit.
- **Les textes à l'écran.** Les légendes sont celles des découpages. La notification est la forme validée par D-014. « Ça alors ! » est validé (D-012, D-014).
- **Aucun sujet caché (D-070).** Le seul texte montré est « Robots de livraison sur les trottoirs », sous l'étiquette « Texte inventé pour l'exemple ».
- **D-086, pour les mots du porteur.** La citation est donnée mot pour mot et décrit sans ambiguïté la fin retenue.

## Écarts

**1. « Fait pour l'iPhone. » entre 0,4 s plus tôt que la règle d'UX que le document dit appliquer.**
- Livrable, partie 1 : « UX : seulement une fois le sens lu (15 signes par seconde, plus 0,5 s) […] Décision de l'orchestrateur : UX. La ligne entre à 58,20 s. »
- Source : rapport d'UX. Le sens entre à 54,07 et est « lisible dès 54,47 ». La mention entre à 57,70, soit 3,23 s après le moment où le sens est lisible.
- Code : `scenario.js` ligne 128, `fin: f(1746)` avec `sens: f(1649)`. Cela fait 97 images, soit 3,23 s depuis le début de l'entrée du sens, pas depuis sa lisibilité (54,97 + 0,40 = 55,37 s).
- Conséquence : le sens n'est lisible seul que 2,83 s. C'est 41 signes ÷ 15 plus 0,10 s, et non plus 0,5 s.
- La fin « toi compris » compte, elle, à peu près depuis la lisibilité (`f(1812)`). Les deux variantes ne suivent donc pas la même règle.
- Correction, au choix :
  - (a) appliquer la règle : mention à 58,60 s [1758], durée 61,20 s [1836], musique remontée avec `--fin 61.20`. « 61 secondes » reste vrai dans le message ; D-086 point 3 et la fiche passent à 61,20 s.
  - (b) garder 58,20 s et l'écrire : « marge ramenée à 0,1 s, pour garder la fin sur le fondu de la musique ». Retirer alors « plus 0,5 s » de la partie 1.
- C'est un calcul sur le code, pas une mesure du fichier. L'image 58.5 est cohérente avec une entrée à 58,20 s.

**2. Le porteur n'a aucun moyen de dire qu'il veut garder la promesse.**
- Source : D-086 point 2. « Le porteur a choisi avant de lire le message qui le dit […] s'il veut la garder dans la vidéo, la question lui sera reposée. »
- Livrable : le message dit bien la sortie de la promesse, ce qui satisfait D-085 point 3. Mais le QCM ne porte que sur la variante, et les questions ouvertes sont interdites.
- Correction proposée : une seconde question au QCM, et « deux questions » dans le message. En-tête « Promesse », « La promesse n'est plus dans la vidéo. Vous confirmez ? » :
  - « Oui, hors de la vidéo (Recommandé) » : un seul message, celui que vous avez choisi ; elle reste dans l'application.
  - « La remettre » : la promesse en grand, puis le nom seul ; le sens du mot sort alors, sinon il y aurait deux messages.
- La seconde option est la fin 3 de Game design, déjà rendue (planche, colonne 4).
- Si l'orchestrateur juge que le message suffit, D-086 point 2 doit dire par quel moyen la question serait reposée.

**3. L'ordre et la durée des pas des curseurs sont attribués à tort à la Direction artistique.**
- Livrable, partie 5 : « dans l'ordre P, S, P, P, S, P, S, P, P, S, P (Direction artistique, option A). Les trois premiers pas durent 200 ms, les autres 5 images ».
- Source : `video-3-propositions-da.md`, option A. « Ordre des pas : S, P, P, S, P, P, S, P, P, S, P » ; « Les trois premiers pas durent 300 ms […] Les huit suivants durent 160 ms ».
- Les deux premiers pas sont donc inversés et les durées raccourcies. Les valeurs, elles, sont bien celles du calcul.
- Correction : « d'après l'option A de la Direction artistique, adaptée par l'équipe : P d'abord, parce que la phrase du jour vient de parler d'innovation (règle d'UX, "le curseur du jour d'abord") ; pas de 200 ms puis 5 images au lieu de 300 et 160 ms, pour tenir dans le temps d'UX (20,97 à 24,33 s) ».
- Même correction dans les commentaires de `scenario.js` (lignes 103 à 105 et 143).
- À préciser aussi : « après un pas vers la précaution » se lit comme le dernier pas. C'est le quatrième des sept pas de P.

**4. Une phrase sur « toi compris » se contredit et est prêtée à Game design.**
- Livrable, partie 1, « La promesse » : « Les fins retenues tiennent cette condition, sauf "toi compris", qui parle de soi sans parler de valeurs. »
- Source : Game design, 1.3. La condition est « qu'aucune autre phrase ne prenne sa place en y mettant les valeurs ». Une phrase sans valeurs la tient donc.
- Game design n'a pas examiné « toi compris », qui est une fin d'UX. Il ne juge que ses fins 1 et 2.
- Correction : « Game design n'a examiné que ses propres fins. "Toi compris" ne parle pas de valeurs : la condition tient. Son défaut est ailleurs : mots nouveaux, jamais validés, et la plus proche des deux messages refusés (UX). »

**5. Quatre attributions sont trop larges.** La règle du projet veut qu'un accord général ne s'écrive que s'il est vrai mot pour mot.
- **Le sondage.** Le livrable écrit « Le risque, nommé par les trois : […] "ce n'est pas un sondage" ».
  - UX (limite 3) et Game design (limite 3) le disent.
  - La Direction artistique demande seulement si l'on dit encore « deviner ce que pensent ses proches ».
  - Correction : « nommé par UX et Game design ; la Direction artistique pose une question voisine ».
- **Le tableau, ligne « La promesse, puis le nom ».** « Ne dit rien de la découverte de soi » est attribué à Game design. C'est UX qui le dit (limite 2). Game design dit « presque la fin de la version 2 » et « Les valeurs restent au plan 4b ».
- **Partie 4, « Raconte le jeu en une phrase ».** La question vient des trois. Les critères de réussite et d'échec viennent d'UX seul (limite 3).
- **Le temps du logo seul.** Le livrable présente UX (0,8 s) contre la Direction artistique (environ 3 s). Elle écrit pourtant : « Les temps sont des propositions : c'est UX qui les fixe. » Le 1,50 s est une décision de l'orchestrateur, calée sur la musique, qui s'écarte d'UX. À écrire ainsi.

**6. Le QCM ne donne pas le statut de « toi compris ».**
- Livrable, option 2 : « la fin dirait "… ce que tu crois savoir de ton cercle, toi compris." […] (proposé par le spécialiste des parcours) ».
- Source : UX, fin C. « Ce sont des mots nouveaux, jamais validés » ; « la fin la plus proche de ce que le porteur a refusé ». Le texte validé (D-049) dit « de tes proches ».
- Correction : ajouter « mots nouveaux ; la plus proche de deux messages ».
- Vocabulaire : le message précédent nommait ce spécialiste « l'expérience de l'utilisateur ». Garder le même nom.
- Pour le reste, le QCM est conforme : trois options, la recommandée en premier, une ligne chacune, en-tête court.

**7. « Sur la page de l'App Store » est écrit au présent, alors que la page n'existe pas encore.**
- Livrable, message : « La promesse reste dans l'application, sur l'écran d'accueil, et sur la page de l'App Store. »
- Source : D-082 point 1 (« L'envoi à l'App Store en demandera un autre ») ; D-086 point 2 (« dans le texte de la fiche de l'App Store »).
- Correction : « … et dans le texte prévu pour la page de l'App Store. »

**8. Trois formulations du message sont à resserrer (D-082, D-085).**
- « les curseurs qui se resserrent pas à pas » : deux se resserrent, le troisième ne bouge pas (D-085 point 2). Proposition : « le flou des curseurs, qui se resserre pas à pas ».
- « au lieu de 66 » : la version à 66 s n'a jamais été rendue, c'est le choix du porteur. Proposition : « au lieu des 66 que vous aviez choisies ».
- « une question, sur la variante » : mot du projet, alors que D-082 demande un message lisible sans le connaître. Proposition : « sur une éventuelle seconde version ».
- Le reste du message respecte D-082 : aucun code dans le corps, renvois à la fin, « vous », phrases courtes, pas de sur-promesse sur la musique.

**9. D-086 : trois précisions de rédaction.**
- Point 1, « Elle remplace la fin de D-085 point 3 » : D-085 point 3 ne fixait aucune fin (« aucune des trois options »). Écrire « Elle répond à la demande de D-085 point 3 ».
- Point 1, « Un seul message, qui répond à la question d'ouverture » : c'est la lecture de l'équipe, pas un mot du porteur. À marquer comme telle.
- Point 3 : écrire en clair « modifie D-085 point 1 ("66 secondes") pour la durée ».
- Point 5 : préciser « non arbitrées par le porteur », pour ne pas les faire passer pour ses choix dans une entrée « Décidé ».

**10. Petites incohérences internes.**
- Partie 4 : « ils seront repris si le porteur en choisit une ». Il a choisi. Écrire « s'il demande une seconde version ».
- Le sens : 54,97 s en partie 1, 54,96 s en partie 5.
- Le début de la fin du morceau : 5:21,48 dans le document ; le script donne 5:21,47.
- `monter-musique.py`, ligne 48 : le commentaire dit « (s − 0,76) », le code prend `s - 0.63`. Le document (45,80 s) suit le code.
- Partie 5 : « tout s'efface de 24,08 » ; le tableau d'UX dit 24,07 [722].

## Décisions antérieures touchées

- D-002 : non modifiée ; usage dit.
- D-085 point 1 : la durée est modifiée par D-086 point 3 ; dit.
- D-085 point 3 : réponse apportée par D-086.
- D-085 point 4 : question reposée.
- D-085 point 5 et D-084 point 1 : tenus.
- D-012, D-014, D-049, D-050, D-070, §9 : tenus.
- D-082 : tenu, sauf écart 8.

## Limites et doutes

1. **Je n'ai ni vu la vidéo en mouvement ni entendu la musique.** Mes contrôles portent sur le code, le script et vingt images fixes. Les temps de la musique sont recalculés, pas mesurés.
2. **La tonique.** « Même tonique des deux côtés de la coupe » (D-085 point 5) n'est pas vérifiable sans écoute, avec une coupe déplacée à 5:21. La chute de niveau à cet endroit est un risque que la Direction artistique a nommé elle-même.
3. **Les textes des écrans du téléphone.** Je ne les ai pas comparés un à un aux fichiers de la 1.0 : ils sont inchangés depuis la version 2, déjà relue. Je n'ai contrôlé que `compte.js`, `accueil.js` et ce que montrent les images.
4. **Le socle commun.** Je n'ai pas relu `docs/projet.md` ni `docs/vision.md` en entier pour cette passe. Dans `decisions.md`, j'ai lu les entrées demandées et D-001 à D-016, D-048 à D-050, D-070 à D-071, D-082 à D-086.
5. **Le modèle de relecture.** D-071 nomme le modèle de relecture pour les relectures. Cette passe a tourné sur le modèle de relecture. C'est à l'orchestrateur de dire si c'est voulu, et de l'inscrire si oui.
6. **Ce que le porteur a lu.** Je ne sais pas s'il a lu les rapports avant de choisir. D-086 est prudente sur ce point, d'où l'écart 2.
7. **À tester avec la famille** (déjà prévu en partie 4) :
   - sans la promesse, dit-on encore « deviner ses proches », ou « un sondage », « un quiz » ?
   - les traits dorés se lisent-ils comme « moi, de plus en plus net » ?
   - la mention « Fait pour l'iPhone. » arrive-t-elle avant qu'on ait fini de lire le sens (écart 1) ?

Fichiers relus :
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-ux.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-da.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-game-design.md
- /home/user/elenchos/docs/etape-6/video-3-propositions.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-ux.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-da.md
- /home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/outils/video/monter-musique.py
- /home/user/elenchos/jeu/public/textes/compte.js
- /home/user/elenchos/jeu/public/textes/accueil.js
- /home/user/elenchos/jeu/src/regles/constantes.ts
- /home/user/elenchos/jeu/src/regles/portrait.ts
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/ (images mp4-*.png, planche-curseurs-mp4.png, planche-quatre-fins.png)
