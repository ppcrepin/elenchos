<!-- Vérificateur, 1er janvier 2027 : le message sur les pistes de la V2, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**VERDICT : OK avec corrections.** Le message est court et lisible, mais une phrase contredit une promesse faite aux joueurs (qui lit les signalements), la partie sur l'argent omet le constat principal de la note, et plusieurs faits sont affirmés plus fermement que les sources.

**NOTE DE CLARTÉ : 7/10.** Phrases courtes, exemples concrets, aucun code dans le corps. Six sujets dans un seul message restent lourds pour un lecteur débordé, et la section 6 se lit comme des consignes.

Fichier relu : `docs/etape-6/message-pistes-v2.md`. Sources relues : les huit de l'en-tête, D-195, D-142 point 6, le §9, `message-etat-1er-janvier.md`. Je n'ai pas relu `decisions.md`, `projet.md` ni `vision.md` en entier (10 minutes visées).

## 1. Exactitude

- **Section 6, dernière phrase : fausse.** UX écrit : « L'équipe ne lit jamais un e-mail ou un avis brut » et « lus par le porteur chaque semaine » (`avis-premiers-joueurs-ux.md`, contraintes et C.3). La page « Où, et chez qui » promet que rien qui porte un nom ne va à une IA.
- **Section 1, titre et point 1.** Il n'y a pas encore de premiers joueurs : le porteur est seul dans son cercle (D-194 point 5). UX dit ses constats « déduits, pas vus ». « Beaucoup ne le feront pas » n'a aucune source.
- **Section 1, point 3.** UX parle de « cas rares » où l'écran reste vide par une panne. « Un jour sans rien à deviner » décrit autre chose : ce jour-là, l'écran a déjà une phrase.
- **Section 5, « Deux pistes tiennent ».** La note en compte davantage (`remuneration-note.md`, section 3 : aide en nature, fondations, licence des textes). La licence des textes est, selon son « En bref », la seule qui pourrait un jour payer quelqu'un. Game design n'écrivait que « ce que la note ne dit pas ».
- **Section 5, « Il faudrait une société ».** Game design écrit « une structure » ; la note dit association ou société.
- **Section 3, « environ trois semaines de plus ».** Front-end donne 14 à 20 jours en tout pour la voie B, contre 6 à 8 pour A. « De plus » se lit « en plus de la première », ce qui est faux.
- **Section 3, « quatre à six semaines ».** La source ajoute « si 12 testeurs sont trouvés tout de suite ». Les quatre faits sur Google sont conformes au rapport de vérification.
- **Section 4, dates.** Le 11 et le 25 avril sont une annonce de l'Élysée, le décret n'est pas paru. Le 19 mars est un calcul de Contenu, d'après une règle lue dans un résumé.
- **Section 4, l'avocat.** Contenu prévoit un QCM au porteur fin janvier (quel avocat), puis la demande d'avis début février. Le message les confond.
- **Renvois.** « D-194 » pour les améliorations de l'arrivée ne correspond pas : UX cite D-098, D-188 point 8, D-193 point 4 et D-174.

## 2. Décisions modifiées

- **« À deux, on se devine déjà »** change le §3, la règle 5 et une phrase validée (D-011). **« La bienvenue »** change D-006 point 3 et la règle 15, et demande sans doute un nouvel accord de tous les joueurs (D-079 point 2). Le message ne le dit pas. Une phrase suffit.
- **Trois à cinq questions de campagne** au lieu des « quatre ou cinq » choisies le 26 décembre (D-142 point 6). Contenu demandait une ligne ; elle manque.
- **« Principaux candidats »** : c'est le mot du porteur dans D-195. La série cite tous les candidats de la liste (son choix du 26 décembre). Contenu demandait une ligne (B.5 point 2) ; elle manque, et sa demande est relue sans qu'il le sache.
- **Android** : une application sur le Play Store ferait tomber D-054 point 3 et toucherait D-094 point 3 (« Créer mon cercle »). Cela peut attendre le message du QCM, mais doit y figurer.

## 3. Décisions écartées réintroduites

Rien à signaler. Séries, classements et comparaisons sont écartés en toutes lettres.

## 4. Lignes rouges

- **L'image du titre** franchit « rien ne sort du cercle » (§9). Le message l'adoucit en « ferait sortir quelque chose du cercle ». Il faut nommer la ligne rouge. « Elle ne dirait rien de personnel » est trop fort : l'image dit « Mon cercle ne me devine pas ».
- Les autres lignes : rien à signaler.

## 5. Sur-promesses et franchise

- **L'argent.** « Franchement » annonce une franchise incomplète. Le constat central de la note manque : avec les engagements actuels, le jeu peut espérer payer ses frais, pas une personne. Le porteur a demandé « rémunérateur ». « Le plus grand levier » laisse entendre plus que cela.
- **« Aucune formule payante »** suivi de « les dons » déroute un lecteur neuf : un don dans l'application est un paiement. Préciser « rien de payant qui change le jeu ».
- **« Beaucoup ne le feront pas »** et les dates de l'élection : voir le contrôle 1.

## 6. Clarté

- « Des pistes, classées » : classées comment ? Les six sections ne le sont pas.
- La section 6 est à l'impératif (« Regardez », « posez », « envoyez-nous »). Dans un message où « rien n'est décidé », cela se lit comme une charge imposée. Son temps n'est pas chiffré.
- « Séries » apparaît deux fois en section 2 ; c'est acceptable.
- Le message ne dit pas qu'Android peut rester comme aujourd'hui, dans Chrome.

## 7. Format

Rien à signaler : aucun QCM dans le message, renvois à la fin, « vous » tenu.

## 8. Niveau d'exigence

- Aucun désaccord entre spécialistes à nommer : Front-end et Back-end recommandent tous deux l'emballage, UX et Game design se complètent sur le cercle à deux.
- La contrainte de la section 6 (ni prénom ni réponse dans ce que le porteur transmet) manque. C'est elle qui rend le dispositif compatible avec la promesse.

## CORRECTIONS PROPOSÉES

1. « Rien de ce message n'est décidé. Ce sont des pistes, classées. » → « Rien de ce message n'est décidé. Ce sont des pistes, une par sujet que vous avez cité. »

2. « ## 1. Ce qui gêne les premiers joueurs » → « ## 1. Ce qui risque de gêner vos premiers proches »

3. « Notre spécialiste des parcours a relu l'arrivée d'un proche. Cinq points, du plus urgent au moins urgent : » → « Notre spécialiste des parcours a relu l'arrivée d'un proche, sur le papier. Rien n'a encore été observé sur un vrai téléphone. Cinq points, du plus urgent au moins urgent : »

4. « Beaucoup ne le feront pas. » → « Le risque : qu'il ouvre l'application sans revenir au lien, et crée un cercle où il est seul. »

5. « Un jour sans rien à deviner, l'écran est vide, sans un mot. » → « Dans de rares cas de panne, l'écran où l'on devine reste vide, sans un mot d'explication. »

6. « Après la connexion, le joueur n'arrive pas sur la page du jour. » → « Un joueur qui se reconnecte n'arrive pas sur la page du jour. »

7. Après les trois idées, avant « Il propose aussi », ajouter : « La première et la troisième changeraient des règles que vous avez validées. La troisième demanderait sans doute un nouvel accord de tous les joueurs. Aucun effet n'est mesuré : ce sont des paris, à essayer avec vos proches. »

8. « Elle ne dirait rien de personnel. Mais elle ferait sortir quelque chose du cercle : ce choix serait le vôtre. » → « Elle ne porterait ni nom, ni chiffre, ni réponse. Mais elle toucherait une de vos lignes rouges, « rien ne sort du cercle » : elle ne se fera que si vous le décidez. »

9. « Deux façons de faire une application Android : » → « Aujourd'hui, vos proches sous Android jouent dans Chrome. Cela peut rester ainsi. Si vous voulez une application, il y a deux façons de la faire : »

10. « refaire une application comme celle de l'iPhone : environ trois semaines de plus, avec un service de Google en plus pour le message de 18h. » → « refaire une application comme celle de l'iPhone : trois à quatre semaines de travail en tout, avec un service de Google en plus pour le message de 18h. »

11. « Comptez quatre à six semaines après l'ouverture du compte. Trouver 12 proches sous Android sera sans doute le plus difficile. » → « Comptez quatre à six semaines après l'ouverture du compte, si les 12 personnes sont trouvées tout de suite. Ce sera sans doute le plus difficile. »

12. « L'élection présidentielle a été avancée aux 11 et 25 avril. La liste officielle des candidats paraîtra au plus tard le 19 mars. » → « L'Élysée a annoncé le 23 décembre que l'élection présidentielle est avancée aux 11 et 25 avril. Le décret n'est pas encore paru. D'après notre calcul, la liste officielle des candidats paraîtrait au plus tard le 19 mars. »

13. « Cela laisse de trois à cinq mercredis de questions de campagne, entre la liste et le 7 avril. » → « Cela laisse trois à cinq mercredis de questions de campagne, entre la liste et le 7 avril, au lieu des quatre ou cinq prévus. » Puis ajouter : « Vous parliez des « principaux candidats ». Nous gardons votre choix du 26 décembre : tous les candidats de la liste officielle. Si vous vouliez dire autre chose, nous vous poserons la question. »

14. « une question pour votre avocat, fin janvier. » → « la question à poser à un avocat. Fin janvier, nous vous demanderons lequel. »

15. « Franchement, aucune formule payante à l'intérieur du jeu ne tient avec la promesse. » → « Franchement, avec vos engagements actuels, le jeu peut espérer payer ses frais, pas une personne. Et rien de payant qui change le jeu ne tient avec la promesse. »

16. « Le plus grand levier est ailleurs : avoir plus de cercles vivants, car les frais changent peu. » → « Ce qui aide le plus, c'est d'avoir plus de cercles vivants : les frais changent peu, et les dons les couvrent mieux. »

17. « Deux pistes tiennent : / - les dons, déjà étudiés : une question vous attend ; / - plus tard, céder le format à un éditeur d'un autre pays. Il faudrait une société. » → « Trois pistes tiennent : / - les dons, déjà étudiés : une question vous attend ; / - une licence des textes, pour des lycées ou des médias, déjà étudiée aussi. C'est la seule qui pourrait un jour payer quelqu'un ; / - plus tard, une licence du format pour un éditeur d'un autre pays. / Personne ne sait ce que les deux licences rapporteraient. Elles demanderaient une association ou une société. »

18. « Sans rien pister, la meilleure source, c'est vous. » → « Sans rien pister, la meilleure source, c'est vous. Voici ce que notre spécialiste des parcours propose pour le premier mois, si vous en avez le temps : environ dix minutes par proche, et cinq minutes le lundi. » Mettre ensuite les trois gestes à l'infinitif (« regarder un proche s'installer… », « après trois jours, lui poser… », « chaque lundi, nous envoyer… »).

19. « Chaque lundi, envoyez-nous quatre lignes : ce qui a bloqué, ce qui n'a pas été compris, ce qui a plu, ce qui a gêné. » → « chaque lundi, nous envoyer quatre lignes, sans prénom ni réponse : ce qui a bloqué, ce qui n'a pas été compris, ce qui a plu, ce qui a gêné. »

20. « Nous lirons chaque semaine les signalements et les avis de l'App Store. » → « Les signalements et les avis de l'App Store, c'est vous qui les lisez, une fois par semaine. Vous nous les redites en vos mots, sans pseudo : nous ne lisons jamais un message de joueur. »

21. Renvois : « améliorations de l'arrivée (D-194, D-174) » → « améliorations de l'arrivée (D-098, D-188 point 8, D-193 point 4, D-174) ». Ajouter « D-079 point 2 » à « accrocher », « D-142 point 6 » y est déjà pour les candidats, et « D-102 point 3 » à « avis des joueurs ».

À garder pour le message qui précédera le QCM Android, pas pour celui-ci : une application sur le Play Store demanderait « Créer mon cercle » sur Android, ce qui change une règle arbitrée ; les faits de Google viennent de résumés de recherche, pas des pages elles-mêmes.

## CE QUI EST CORRECT

- La première phrase et l'annonce des questions une à une.
- Les trois idées de Game design, leurs exemples et la liste de ce qu'il écarte.
- Les quatre faits sur Google (25 dollars, 12 personnes, 14 jours, une semaine environ) et la recommandation de l'emballage, partagée par Front-end et Back-end.
- « Vous aviez choisi d'attendre cette liste » (D-142 point 6) et les trois préparatifs de la section 4.
- La raison écrite n'a pas à figurer ici : le premier message la traite.
- Le format : pas de QCM, pas de code dans le corps, renvois à la fin.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections 7, 8, 13 font dire au message celles qu'il touche.

## Limites et doutes

- Lecture partielle des sources de vérité, faute de temps.
- La correction 10 suppose que les 14 à 20 jours de Front-end comprennent le serveur ; Back-end compte 7 à 10 jours de son côté, et les deux chiffres ne sont pas rapprochés. À faire confirmer avant le QCM.
- Avec les ajouts, le message passe d'environ 600 à 750 mots. Si c'est trop, la coupe la moins coûteuse est de sortir la section 6 dans un message à part, envoyé quand les premiers proches arrivent.
- Même limite que d'habitude : second regard, pas regard indépendant.
