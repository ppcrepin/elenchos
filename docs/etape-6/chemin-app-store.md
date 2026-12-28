# Le chemin vers l'App Store avec le jeu complet

**Pour le mardi 29 décembre, le plan court `sortie/annonce-mardi-29.md` remplace ce document** (D-190). L'alerte du nettoyage et son essai sont reportés à après la réponse d'Apple (D-189) : ce qui en est dit ici ne vaut pas pour mardi. Mis à jour le 28 décembre au soir, d'après le relevé de Cohérence (`rapports/chemin-pas-a-pas-28-decembre-coherence.md`).

*25 décembre 2026, au soir. Écrit par un agent de l'équipe, à la demande de l'orchestrateur. Remplace la version du 23 décembre, qui visait un envoi le samedi 26 avec l'ancienne version de l'application. Relu par Cohérence le même soir (`rapports/chemin-apple-coherence.md`, compatible avec réserves) : ses écarts 1 à 13 sont appliqués, avec les arbitrages de l'orchestrateur. Relu par le Vérificateur (`rapports/chemin-apple-verificateur.md`, OK avec corrections) : ses corrections 1 à 12 sont appliquées. Mis à jour le 25 décembre, tard le soir, par délégation, d'après les avis d'UX et de Juridique sur l'essai de la suppression et les notes, et le rapport de Cohérence, qui prime : partie 1 (lundi), parties 3.2 à 3.4, partie 6 (gestes 7, 11 et 12), limite 8 ; à relire par le Vérificateur. Ce document est la référence de l'équipe ; au porteur part un message court. Les renvois sont à la fin.*

*Mis à jour le 26 décembre, en fin de matinée, après les réponses du porteur : les trois questions de samedi (D-146), puis l'e-mail reposé et renvoyé après la sortie (D-147, qui renverse D-146 point 1). Touchés : partie 1 (lundi, le lien de coupure et l'essai de l'alerte), partie 6 (gestes 8 et 12), partie 7 (ligne de tête), partie 8 et les renvois de ces points. Le reste n'est pas touché. À relire par Cohérence et par le Vérificateur.*

*Mis à jour le 27 décembre, la nuit, pour D-163, précisé le 27 décembre : la version 25 ne part pas chez Apple ; la version envoyée, sans doute la 26, porte les quatre lignes nouvelles de « Qui, durée, droits », après une seconde mise en ligne du serveur le lundi 28 au matin. Touchés : partie 0 (points 2, 3, 4 et 7), partie 1 (dimanche, lundi, replis), 3.1, 3.5, 3.6, partie 4, partie 6 (gestes 6 bis, 6 ter, 7, 7 bis, 10 et 13), partie 9 (points 1 et 2), les renvois. Le reste n'est pas touché. À relire par Cohérence et par le Vérificateur.*

*Mis à jour le 27 décembre, après Cohérence (`rapports/annonce-lundi-28-coherence.md`, écarts 1, 2, 5, 8 et 10), pour D-163, précisé le 27 décembre : la règle du jour de l'envoi, qui donne une date à chaque cas ; le texte du jour 31, qui part avec la seconde mise en ligne ; les captures ; la version d'avant de la seconde mise en ligne, `462b647` ; la ligne aux joueurs. Touchés : partie 0 (points 3, 4, 6 et 7), partie 1 (samedi, dimanche, lundi, le repli, les échéances), partie 2 (le tableau et le jour 31), 3.1, 3.5, 3.6, partie 4, partie 5 (ligne 12), partie 6 (gestes 3, 6 bis, 7 et 7 bis), partie 9 (point 2), les renvois. Le reste n'est pas touché. À relire par Cohérence et par le Vérificateur.*

*Mis à jour le 27 décembre, au soir, par UX, d'après Cohérence (`rapports/preparatifs-envoi-apple-coherence.md`, C4 et « D-180 ») et le Vérificateur (`rapports/preparatifs-envoi-apple-verificateur.md`, durées et captures) : la durée du lien de coupure, 5 minutes comme son guide et le message du 23 décembre, une vingtaine si l'outil de Scalingo n'est pas installé (estimation, non mesurée) ; les captures, qui se refont sur la version qui part si le porteur dit oui (D-180 points 5 et 6). Touchés : partie 1 (lundi, deux lignes), 3.6, partie 6 (geste 8). Le reste n'est pas touché. À relire par Cohérence et par le Vérificateur.*

*Seconde correction le 27 décembre, au soir, par UX, après D-180 réécrite (les mots sans « l'Assemblée » n'entrent que si le porteur dit oui), d'après Cohérence (`rapports/preparatifs-envoi-apple-corriges-coherence.md`, A1, A2, A7 et deux mineurs) et le Vérificateur (`rapports/preparatifs-envoi-apple-corriges-verificateur.md`, corrections 9 à 11) : les captures sous le oui du porteur ; plus de proposition de décaler sourcée D-180 ; le premier jour du jeu non lu, envoi jusqu'au mercredi 30 par prudence. Touchés : cet en-tête, partie 1 (lundi, deux lignes), 3.6, partie 5 (ligne 14). Le reste n'est pas touché.*

*État de départ, vérifié le 25 décembre au soir. Le jeu complet tourne dans Chrome depuis 18h33. Le serveur en ligne porte exactement le code du jeu tel qu'il est aujourd'hui dans le dépôt. La dernière version de l'application est la 24, du 23 décembre, dans TestFlight. La prochaine que fabriquera l'outil de fabrication portera le numéro 25. Personne d'autre que le porteur n'a l'application, et aucune version n'est chez Apple.*

---

## 0. En bref

1. Le jeu complet est dans Chrome depuis le 25 décembre. L'iPhone suit avec une nouvelle version de l'application, sans doute la 25.
2. La 25 sert aux essais et à votre premier soir de jeu : elle ne part pas chez Apple. Celle qui part est la suivante, la 28, car elle porte les quatre lignes nouvelles de « Qui, durée, droits ». Les numéros 26 et 27 n'existent pas : ces deux fabrications ont échoué avant de rien produire. C'est la 28, et aucune autre, que vous jouez d'abord un soir : votre réponse avant 18h, puis la révélation (D-163, précisé le 27 décembre ; D-188 point 11).
3. Ce qui s'est passé : le serveur mis à jour le dimanche 27 ; la seconde mise en ligne le lundi 28 à 11h07 ; la nouvelle application, la 28, sur votre iPhone vers 14h20, donc après midi. L'envoi part le mardi 29 au soir, au plus tôt. Le jour de l'envoi reste votre choix (D-188 point 11).
4. L'envoi est prévu le mardi 29 : la 28 est arrivée le lundi après midi, et vous y avez répondu le lundi. La révélation de 18h avec elle reste à nous confirmer. Le mercredi 30 est la dernière date prudente : un report vous est toujours posé, jamais décidé par l'équipe (D-188 point 11 ; D-192 point 2). Un pas à reprendre recule l'envoi d'un jour. Une fois la seconde mise en ligne faite, les textes tiennent jusqu'à un envoi le mercredi 30, date prudente (le jeudi 31 si le premier jour du jeu est le 22 décembre, ce que l'équipe ne peut pas lire) ; au-delà, il faut un texte de plus par jour de retard (partie 2 ; D-163, précisé le 27 décembre ; D-182 point 1).
5. Avec un envoi le mardi 29 au soir et un accord d'Apple du premier coup, la sortie tombe au plus tôt le jeudi 31 décembre, plus probablement entre le 1er et le 5 janvier. Avec un envoi le mercredi 30, comptez un jour de plus. Si Apple demande une correction, deux à quatre jours de plus. C'est une estimation de l'équipe : Apple ne s'engage sur aucun délai.
6. Les textes des jours 28, 29 et 30 ont passé toutes leurs vérifications et sont entrés au lot. Ils partent avec la version du dimanche. Une fois en ligne, ils permettent un envoi jusqu'au mardi 29, date prudente (le mercredi 30 si le premier jour du jeu est le 22 décembre ; D-182 point 1). Le texte du jour 31 est entré au lot à son tour : il part avec la seconde mise en ligne, et permet alors un envoi jusqu'au jeudi 31 si le premier jour du jeu est le 22 décembre ; faute de pouvoir le lire, la date prudente est le mercredi 30 (D-163, précisé le 27 décembre ; D-182 point 1).
7. Tout ce qui touche Scalingo se fait avant l'envoi, car rien n'y change pendant la relecture d'Apple. Le lundi 28, le serveur a redémarré deux fois : la seconde mise en ligne, à 11h07, puis la version minimale, posée seule vers 12h20 et lue à 25. L'alerte du nettoyage est reportée : le plan court du mardi 29 la place après la réponse d'Apple. D-189 la permet aussi un matin avant l'envoi ; jamais entre les deux (D-188 point 11 ; D-189 points 2, 4 et 9).
8. Vos réponses du samedi 26 : le lien de coupure et l'essai de l'alerte du nettoyage, oui ; la connexion par e-mail vient après la sortie. L'essai de l'alerte est reporté avec elle. Le lien de coupure, commencé le lundi après-midi, est remis au lundi soir après 18h30 ou au mardi 29 au matin (D-188 point 11 ; D-189 point 3).
9. La raison écrite par le joueur arrive aussi après la sortie : c'est votre réponse du 26 décembre.
10. Un défaut trouvé dans le code est réparé, relu, et part dans la version du dimanche 27 : un relecteur d'Apple qui quitte le cercle de démonstration n'était jamais effacé.

---

## 1. Le chemin, date par date

Les durées de l'équipe sont des estimations, pas des mesures. « Porteur » désigne vos gestes ; ils sont repris dans l'ordre en partie 6.

### Samedi 26 décembre : finir et relire

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| Les finitions d'écran de la nouvelle version, dont la feuille « Qui, durée, droits » sur les petits écrans : le filet sous la rangée de « Fermer », le fondu en bas, le voile en mode sombre | Front-end, UX, Direction artistique | rien | une demi-journée à une journée |
| Leur relecture : le code sur le modèle de relecture, puis Cohérence et le Vérificateur sur les textes changés | Équipe | les finitions | 2 à 4 h |
| La réparation du relecteur qui quitte le cercle de démonstration (partie 3.3), pour la version du dimanche. Si elle n'est pas prête, les notes changent | Back-end, puis Juridique | rien | 2 à 4 h, tests compris |
| L'outil des captures, adapté au jeu complet, puis essayé à blanc | Front-end | les finitions | 2 h |
| Les notes pour Apple et les textes de la fiche, corrigés (parties 3.4 et 3.6), puis relus | Juridique, UX, Cohérence, Vérificateur | rien | 2 h |
| Le guide de l'alerte du nettoyage, relu par le Vérificateur ; la version minimale, écrite dans ce même guide, puis relue | Back-end, UX, relectures | rien | 1 h 30 |
| Les jours 28, 29 et 30 : faits, entrés au lot (partie 2 ; comptés par Contenu le 26, `rapports/annonce-dimanche-27-textes-contenu.md`). Reste la recherche du jour 31 (partie 2) : trouvé depuis, il part avec la seconde mise en ligne (D-163, précisé le 27 décembre) | Contenu | rien | sans garantie |
| L'essai de « Quitter » puis « Tout effacer » sans cercle, sur l'iPhone du porteur : UX et Juridique décident du geste, le guide 3.5 est corrigé et relu (partie 3.2) | UX, Juridique, relectures | rien | 1 à 2 h |
| Trois questions au porteur, en un seul envoi (partie 8) : la connexion par e-mail, le lien de coupure, l'essai de l'alerte | Orchestrateur, puis porteur | les prix | 5 min pour vous |
| Porteur, si ce n'est pas déjà fait : le lien du relecteur d'Apple, jamais de 17h30 à 18h30 | Porteur | rien | 15 min |

Rien d'autre n'est demandé au porteur ce jour-là. Il joue comme d'habitude.

### Dimanche 27 décembre : la version dans TestFlight, puis votre soir de jeu

**Le serveur est mis à jour avant 15h, et l'application installée vers 17h.** Il vous reste ainsi le temps de répondre avant 18h avec la nouvelle version. Ensuite vient la fenêtre du dimanche soir (partie 4).

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| La version finale : les finitions, la réparation du relecteur, les textes des jours 28 à 30, et les deux numéros de fabrication écrits à la valeur 25 | Équipe | les relectures du samedi | 1 h |
| L'annonce de la version : ce qui change sur votre iPhone. Elle dit aussi si la réparation du relecteur change la base. Les mots à trouver dans les Logs viennent avec le message d'envoi | Orchestrateur, puis porteur | la version relue | 10 min pour vous |
| La mise à jour du serveur, puis votre contrôle de l'onglet Logs : vous nous écrivez les mots demandés. Aucune capture des Logs | Équipe, puis porteur | l'annonce, puis votre « allez-y », à la question qui la suit | 5 min, puis le redémarrage ; **avant 15h** |
| La fabrication de la version 25, depuis la même version du code, puis son traitement chez Apple | Équipe, puis Apple | la mise à jour du serveur | 15 à 20 min, puis 10 à 30 min |
| Installer la version 25 depuis TestFlight, et lire son numéro, sans doute `1.0 (25)` | Porteur | le message de l'équipe | 3 min ; **vers 17h** |
| Jouer : ce jour-là, attendre notre message de 17h avant de répondre ; puis répondre au texte du jour avant 18h, puis la révélation de 18h. Ce soir, c'est celle du dimanche, avec les titres et la phrase de la semaine. Regarder aussi Le Cercle, en touchant le visage d'un proche, et Moi › Réglages | Porteur | la version 25 installée | 15 min |
| Vos lignes du soir, sans aucune capture d'une réponse | Porteur | 18h | 2 min |

La version 25 ne part pas chez Apple : elle sert aux essais et à ce premier soir de jeu (D-163, précisé le 27 décembre).

Si la version n'est pas prête dans TestFlight à 17h30, vous l'installez le lundi 28 après 18h, hors de la fenêtre du dimanche : votre soir de jeu passe alors au mardi 29, et l'envoi au mercredi 30, car aucun soir n'a encore été joué sur votre iPhone avec le jeu complet (D-163, précisé le 27 décembre, la règle du jour de l'envoi : partie 1, le repli). Le lundi matin, l'alerte du nettoyage se pose alors seule ; la version minimale attend le premier matin où la 25, ou une version plus récente, est sur votre iPhone (D-163, précisé le 27 décembre). Dans ce cas, la seconde mise en ligne peut encore partir le lundi matin, mais la nouvelle application ne s'installe qu'après 18h : c'est elle, plutôt que la 25, que vous installez ce soir-là et jouez le mardi (D-163, précisé le 27 décembre, deuxième condition ; proposition de l'équipe, à relire). Si c'est le serveur du dimanche qui n'est pas en ligne avant 18h, la seconde mise en ligne attend avec lui le lundi 18h30 (partie 4).

Si la 25 est installée le dimanche, mais que vous aviez déjà répondu avant, le soir du dimanche ne compte pas : la nouvelle application, jouée le lundi, est votre premier soir avec le jeu complet sur votre iPhone, et l'envoi part le mardi 29, comme l'annonce du dimanche vous le dit (D-163, précisé le 27 décembre ; partie 6, geste 3).

### Lundi 28 décembre : ce qui s'est fait

**Ce qui s'est fait le lundi 28.** La correction de l'écran vide de Deviner, ajoutée sur votre réponse (vers 11h). La seconde mise en ligne (11h07), contrôlée : Logs, iPhone, Chrome. Deux fabrications sans résultat ; deux anciens certificats retirés par vous (vers 13h40) ; la fabrication 28 réussie (13h54), installée vers 14h20. La version minimale à 25, posée seule (vers 12h20). La page publique vue (vers 14h10). Le fichier « Emporter mes données » livré sur l'iPhone (vers 14h25). Votre réponse au texte du jour avec la 28 (vers 14h40). Le fichier qui fait ouvrir l'application par un lien, vu chez nous et chez Apple (vers 15h43). Non faits : l'alerte du nettoyage et son essai, reportés ; le lien de coupure, remis ; la vidéo et l'envoi, le mardi 29 (plan court `sortie/annonce-mardi-29.md`). Encore ouverts au moment d'écrire : la révélation de 18h avec la 28, l'arrivée du message de 18h, et le lien de coupure, s'il est fait ce soir (D-188 point 11 ; D-189 point 9 ; D-191 point 6).

### Lundi 28 décembre : ce qui était prévu

*Gardé comme trace du plan. Ce qui a changé est dit juste au-dessus, et dans le plan court du mardi 29.*

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| Au début de la matinée : lire l'annonce de la seconde mise en ligne, puis répondre à sa question ; votre « allez-y » la fait partir, avec la nouvelle application. Elle porte les quatre lignes nouvelles de « Qui, durée, droits » et la taille fixe des réponses ; son lot de textes gagne un seul texte, celui du jour 31, placé après tous les autres, et les textes de la version du dimanche sont identiques un à un (partie 2) ; elle est proposée dans la fenêtre du dimanche, sur la lecture de la partie 4 (D-163, précisé le 27 décembre ; l'ordre : partie 4, dernier point) | Orchestrateur, puis porteur | la version sur `main`, relue ; la version du dimanche en ligne avant le dimanche 18h ; la 25 sur votre iPhone | 10 min pour vous ; jamais de 17h30 à 18h30, ni quand quelqu'un joue dans Chrome |
| Juste après : la mise en ligne, puis votre contrôle de l'onglet Logs, sans capture : vous nous écrivez les mots demandés, avec 0 migration cette fois. Puis ouvrir l'application sur votre iPhone, et recharger Chrome | Équipe, puis porteur | votre « allez-y » ; vous, devant votre PC, l'iPhone à la main | 10 min |
| La fabrication de la nouvelle application, la 28, depuis la même version du code, puis son traitement chez Apple ; vous l'installez depuis TestFlight, et lisez son numéro. Ce jour-là, vous répondez au texte du jour avec elle | Équipe, puis Apple, puis porteur | le contrôle de la mise en ligne | 15 à 20 min, puis 10 à 30 min ; 3 min pour vous, **avant midi** pour un envoi le soir (partie 1, le repli) |
| Le matin, après le contrôle de la mise en ligne (c'est le second redémarrage du matin, pendant la fabrication) : lire sur votre iPhone l'instant de création de votre compte, puis poser chez Scalingo les deux réglages, l'alerte du nettoyage et la version minimale à 25, puis un seul redémarrage pour les deux, puis le contrôle de l'onglet Logs : vous nous écrivez les mots demandés. Aucune capture des Logs. Les mots demandés comprennent deux noms de réglage d'Apple, `APPLE_ID_CLE_CONNEXION` et `APPLE_CLE_CONNEXION` : une ligne écrite après le redémarrage en nomme-t-elle un ? Vous répondez par oui ou par non. Lire l'instant de création passe par « Emporter mes données » : ce geste prouve aussi que le fichier arrive sur l'iPhone. Puis deux contrôles de la version minimale : une page à ouvrir sur votre PC, qui montre le nombre lu par le serveur, et votre iPhone, qui doit jouer normalement. Vous nous écrivez « Version minimale nommée : non », puis « Version minimale lue : 25. iPhone : normal. » | Porteur, guidé | pour l'alerte, rien ; pour la version minimale, la version 25 installée sur votre iPhone ; le guide de l'alerte, relu | 30 min ; jamais de 17h30 à 18h30 |
| Le matin : le lien de coupure, que vous avez choisi le 26 décembre | Porteur, guidé | son guide, qui part une fois vérifiées les conditions de sa note d'équipe (votre accord sur son coût est déjà donné) | 5 min ; une vingtaine si l'outil de Scalingo n'est pas encore sur votre PC |
| Le lien du relecteur, s'il n'est pas déjà fait | Porteur | rien | 15 min |
| Les captures. Si vous avez dit oui aux mots sans « l'Assemblée » : elles sont refaites sur la version qui part, et vues par la Direction artistique, avant votre « Je suis prêt. » ; vous récupérez dans la matinée les quatre nouvelles images sur votre PC, pas celles du 26 décembre. La capture 1 montre l'étiquette telle qu'elle est à l'écran, « Une vraie proposition · auteur masqué », jamais une image retouchée. La capture 3 se refait aussi si elle montre le titre de 18h, qui devient « Et en vrai ? ». Si vous avez dit non : les images du 26 décembre valent (3.6 ; D-180 points 5 et 6) | Équipe, puis porteur | votre oui ; les nouveaux mots dans la version qui part, code relu et tests passés ; s'ils ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5) | 5 min pour vous |
| La vérification de l'équipe : le serveur répond, le fichier qui ouvre l'application par un lien est servi, et le dernier texte en ligne ouvre au plus tôt le jour de l'envoi plus 21 jours : le 18 janvier pour un envoi le 28. Le premier jour du jeu n'est pas lu : l'équipe ne peut pas le lire en ligne. Par prudence, l'envoi peut partir jusqu'au mercredi 30. Back-end constate aussi que la réparation du relecteur qui quitte est dans la version en ligne, celle d'où Scalingo installe, et que cette version est celle du lundi, avec les quatre lignes. Juridique vérifie que le fichier de confidentialité de l'application dit cinq types de données, et que les notes au relecteur ne reprennent pas l'ancienne phrase sur la trace de l'hébergeur (D-163, précisé le 27 décembre). Vous nous dites seulement si un retour en arrière a été fait chez Scalingo depuis dimanche : la branche ne le montrerait pas. Les notes sont la version A si la réparation est en ligne, sinon la version B (partie 3.3). Depuis la seconde mise en ligne, la version d'avant est `462b647`, celle du dimanche : elle garde la réparation, mais n'a ni les quatre lignes, ni la taille fixe, ni le jour 31 ; après un retour vers elle, l'envoi attend que la version du lundi soit remise (D-163, précisé le 27 décembre ; note « Mise en ligne »). Depuis : les notes sont la version A, assemblées par l'équipe ; le message « Tout est prêt pour l'envoi » ne nomme pas la version (partie 3.3) | Équipe | le texte du jour 28, en ligne | 30 min |
| Avant 17h : répondre dans votre compte, vous déconnecter, puis filmer le parcours du relecteur avec un compte de passage, créé avec Google | Porteur | le lien du relecteur ; la nouvelle application, celle qui part chez Apple (D-163, précisé le 27 décembre) | 30 min |
| Après 18h30 : filmer la révélation ; puis « Quitter » et « Tout effacer » avec le compte de passage, filmés, après avoir lu les lignes de contrôle ; l'iPad, si vous en avez un ; revenir dans votre compte avec Apple ; mettre les vidéos sur votre PC | Porteur | 18h30 | 45 min |
| Ensuite seulement : l'essai de l'alerte du nettoyage. Il vient après la vidéo, jamais pendant : son message va aux appareils de votre compte, et votre iPhone n'y revient qu'à la fin de la vidéo | Porteur | le retour dans votre compte (votre accord sur son coût est donné depuis le 26 décembre) | 5 min |
| Le soir : la page de la version, avec la nouvelle application, celle que vous avez jouée, et les notes et la fiche corrigées ; puis votre « allez-y » ; puis l'envoi | Porteur | le message « tout est prêt pour l'envoi » | 35 min |

Cette journée devait vous demander environ trois heures et demie (D-163, précisé le 27 décembre : la lecture de l'annonce, le contrôle de la mise en ligne et l'installation ajoutent une vingtaine de minutes).

### Du mardi 29 au jeudi 31 décembre : le repli

**La règle du jour de l'envoi** (D-163, précisé le 27 décembre). L'envoi part le soir même où vous jouez la nouvelle application, votre réponse avant 18h puis la révélation, si deux conditions tiennent :
- elle était sur votre iPhone avant midi ce jour-là, pour que les gestes du jour se fassent avec elle : la vidéo d'avant 17h, puis celle d'après 18h30 ;
- vous aviez déjà joué un soir sur votre iPhone avec la 25 ou une version plus récente, avant ce jour-là : la 25, le dimanche 27.

Sinon, l'envoi part le lendemain de ce soir de jeu. Chaque cas a donc une seule date :

| La situation | Vous jouez la nouvelle application | L'envoi |
|---|---|---|
| Elle est sur votre iPhone avant midi le lundi, et vous avez joué la 25 le dimanche (la cible) | lundi 28 | lundi 28 au soir |
| Elle arrive le lundi entre midi et 17h30 | lundi 28 | mardi 29 |
| Elle arrive le lundi après 17h30, ou vous demandez d'attendre le lundi 18h30 (partie 4) : ce lundi, vous répondez avec la 25 | mardi 29 | mardi 29 au soir, au plus tôt |
| La 25 est installée le dimanche, mais vous aviez déjà répondu avant : le soir du dimanche ne compte pas | lundi 28 | mardi 29 |
| La 25 n'est pas installée le dimanche (pas prête à 17h30, ou le serveur du dimanche pas en ligne avant 18h) : la nouvelle application s'installe le lundi après 18h (partie 1, dimanche) | mardi 29 | mercredi 30 |

Chaque pas manqué recule l'envoi d'un jour, et peut demander un texte de plus (partie 2). Les retards les plus probables :
- les finitions ou leurs relectures ne sont pas finies le samedi ;
- l'outil de fabrication n'a pas de Mac libre, ou Apple traite la version lentement ;
- la nouvelle application n'est pas sur votre iPhone avant midi le lundi : vous la jouez le lundi soir si elle arrive avant 17h30, sinon le mardi ; dans les deux cas, l'envoi part le mardi 29 au soir au plus tôt (le tableau ci-dessus ; D-163, précisé le 27 décembre) ;
- votre soir de jeu montre un défaut qu'il faut réparer, ce qui demande une nouvelle version, donc un nouveau soir de jeu ;
- les textes d'un envoi le 29 ou le 30 sont prêts : les jours 28 à 30 sont entrés au lot et partent avec la version du dimanche ; ceux d'un envoi le 31 seulement si le premier jour du jeu est le 22 décembre, ce que l'équipe ne peut pas lire : la date prudente est le mercredi 30 (partie 2 ; D-163, précisé le 27 décembre ; D-182 point 1).

Un défaut vu le dimanche soir se répare le lundi matin. Sa réparation n'est pas visée par la fenêtre du dimanche, puisque les deux numéros sont déjà en ligne (partie 4). Sauf si elle change un seuil ou une constante du portrait : elle attend alors le lundi 18h30, ou votre levée de la règle. Dans le cas ordinaire, vous jouez la version réparée le lundi soir, et l'envoi part le mardi 29, car elle arrive après midi ; si elle est sur votre iPhone avant midi, il part le lundi 28 (le tableau ci-dessus ; D-163, précisé le 27 décembre). La réparation part dans la nouvelle application, celle qui va chez Apple, après ses relectures (D-163, précisé le 27 décembre).

### Pendant la relecture d'Apple (un à trois jours, sans garantie)

- **Porteur** : aucun réglage et aucun redémarrage chez Scalingo. Vous jouez comme d'habitude. Seule une fuite de données se traite à toute heure.
- **Équipe** : préparer une réponse à Apple au cas où, les gestes du jour de la sortie, et les textes suivants. Ces textes n'entrent en ligne qu'après la réponse d'Apple.
- **Votre père, dans Chrome** : il joue. Un défaut vu chez lui ne se répare qu'après la réponse d'Apple, sauf une fuite.

### La sortie : un matin de semaine, dès l'accord d'Apple

Au plus tôt le jeudi 31 décembre, plus probablement entre le 1er et le 5 janvier : une estimation de l'équipe, sans engagement d'Apple. Le vendredi 1er janvier est férié, mais c'est un jour de semaine.

| Étape | Qui | Durée |
|---|---|---|
| Publier, quand l'équipe vous écrit « vous pouvez publier » | Porteur | 2 min |
| Poser l'adresse de l'App Store chez Scalingo, avant 15h et jamais un dimanche. La page d'invitation montre alors « Installer Elenchos » | Porteur | 10 min |
| Effacer les comptes des relecteurs, par la commande déjà acceptée | Porteur | 5 min |
| Inviter chaque proche sur iPhone : il installe Elenchos depuis l'App Store, puis touche son invitation | Porteur, puis chaque proche | 2 min par proche |
| Remettre la règle des heures dans les deux outils de fabrication ; brancher le test de 18h une fois ses tests réparés | Équipe | 30 min |

**Dès la sortie, les règles de mise en ligne reviennent.** Rien chez Scalingo de 15h à 19h ni le dimanche, et votre feu vert écrit la veille. **Juridique recommande d'ajouter une règle** : une mise en ligne qui rend faux un texte embarqué dans l'application exige, le jour même, la nouvelle version de l'application. Elle sera inscrite au journal avant la sortie, par délégation, et vous sera dite en une ligne.

### Après la sortie : les échéances

| Quand | Quoi | Pourquoi |
|---|---|---|
| le 7 janvier, avec les textes jusqu'au jour 31, une fois la seconde mise en ligne faite ; le 6 janvier sans elle (D-163, précisé le 27 décembre) | La date jusqu'à laquelle tient la marge de 14 jours. Le lot allongé doit être en ligne avant, avec votre feu vert la veille. Si la relecture d'Apple dure encore, rien n'entre en ligne | Après la sortie, il faut 14 jours de textes devant le jeu |
| sans objet depuis le 27 décembre, tant que les textes des jours 28 à 31 restent au lot : ils y sont entrés (D-163, précisé le 27 décembre, qui le dit par délégation) | La question de la case à pourvoir, qui ne vous était posée que si aucun texte du jour 31 n'entrait au lot | les règles du lot |
| avant le 9 janvier | Relire le sort des lois des jours 21 et 23 (le 11 et le 13 janvier) | une loi peut avoir changé de sort depuis son vote |
| 13 janvier | La question de l'hébergement : environ 26 € par mois, à partir du 20 janvier environ | la fin de l'essai gratuit de Scalingo |
| après l'accord d'Apple | Toute nouvelle fabrication porte le numéro de version 1.0.1 | de mémoire, Apple refuse une version déjà acceptée |
| début avril 2027, puis chaque trimestre, si vous acceptez l'habitude | Le ménage de la boîte de contact : effacer les échanges dont le dernier message a plus de 8 mois, puis vider la corbeille | la page de confidentialité promet un an au plus (3.5) |

---

## 2. Les textes devant le jeu : combien il en manque

**La règle.** Le jour de l'envoi, il faut au moins 21 jours de textes devant le jeu. Ensuite, il en faut 14. Ces 21 jours, ce sont les 14 de la sortie plus une semaine pour la relecture d'Apple : pendant la relecture, aucun texte ne peut entrer en ligne.

**Comment on compte : au jour où le texte ouvre.** Un soir sans texte, c'est un 18h où rien n'ouvre. La règle se lit donc ainsi : le dernier texte en ligne ouvre au plus tôt le jour de l'envoi plus 21 jours.

**Où on en est** (nuit du 25 au 26 décembre). Le premier jour du jeu est compté au 22 décembre. Il n'est pas lu, et pourrait être le 21 : les dates de ce paragraphe tomberaient alors un jour plus tôt (D-182 point 1). 27 textes du jour sont en ligne : le dernier, celui du jour 27, ouvre le 17 janvier. Les textes des jours 28, 29 et 30 ont passé toutes leurs vérifications et sont entrés au lot : ils ouvrent les 18, 19 et 20 janvier. Ils partent avec la version du dimanche 27. Une fois en ligne, l'envoi peut se faire jusqu'au mercredi 30. Le jour 31 se cherche.

**Le 27 décembre : le jour 31 est trouvé** (D-163, précisé le 27 décembre ; Contenu, `rapports/annonce-lundi-28-textes-contenu.md`). Son texte est entré au lot. Il part avec la seconde mise en ligne, le lundi 28 : le lot gagne ce seul texte, placé après tous les autres, et les textes de la version du dimanche sont identiques un à un. Avec le premier jour au 22 décembre, il ouvre le 21 janvier. Une fois la seconde mise en ligne faite, l'envoi peut donc aller jusqu'au jeudi 31 décembre ; avec le premier jour au 21 décembre, jusqu'au mercredi 30 seulement. L'équipe ne peut pas lire ce premier jour : la date prudente, le mercredi 30, s'écrit partout (D-182 point 1). Au-delà, un texte de plus par jour de retard.

| Envoi le | Dernier texte ouvert au plus tôt le | Manquent, avec 27 textes | Manquent, avec les jours 28 à 30 (version du dimanche) | Manquent, avec le jour 31 aussi (seconde mise en ligne) |
|---|---|---|---|---|
| dimanche 27 | 17 janvier | 0 | 0 | 0 |
| **lundi 28** | 18 janvier | **1** | **0** | **0** |
| mardi 29 | 19 janvier | 2 | 0 | 0 |
| mercredi 30 | 20 janvier | 3 | 0 | 0 |
| jeudi 31 | 21 janvier | 4 | 1 | 0 |
| vendredi 1er janvier | 22 janvier | 5 | 2 | 1 |

*Les colonnes « Manquent » supposent un premier jour au 22 décembre. Avec le 21, chaque ligne perd un jour (D-182 point 1).*

*Le tableau est mis à jour le 27 décembre : la dernière colonne d'avant, « avec le jour 28 en ligne », est remplacée par les deux dernières (D-163, précisé le 27 décembre).*

**Ce que demande un texte ajouté.** Il doit entrer dans le lot et être en ligne avant l'envoi. Le mieux est qu'il parte avec la version du dimanche. Sinon, c'est une mise en ligne de plus avant l'envoi. Le jour 31 part avec la seconde mise en ligne, qui a lieu de toute façon. Après un retour à la version du dimanche, il n'est plus en ligne jusqu'à ce que la version du lundi soit remise (note « Mise en ligne » ; D-163, précisé le 27 décembre).

**Si un texte manque quand même.** La marge de 21 jours est une règle que l'équipe s'est donnée. La baisser d'un jour ou deux pour cet envoi garde les 14 jours de la sortie si Apple répond assez vite. Ce choix se fait par délégation. Il est inscrit au journal et vous est dit en une ligne. Le guide (1.9) est alors corrigé. Avec le jour 31 en ligne, la question ne se pose pas jusqu'à un envoi le mercredi 30 (D-182 point 1 ; le jeudi 31 seulement si le premier jour du jeu est le 22 décembre).

---

## 3. Ce que change la nouvelle version

### 3.1 Quelle version part chez Apple

- **La version suivante, la 28, et aucune autre.** La 25 sert aux essais et à votre premier soir de jeu ; elle ne part pas chez Apple. La version envoyée doit porter les quatre lignes nouvelles de « Qui, durée, droits » (3.5). La règle du guide tient : « la version que vous avez jouée, et aucune autre ». Vous jouez donc la nouvelle application au moins un soir avant l'envoi, avec votre réponse avant 18h et la révélation : le lundi 28, si elle est sur votre iPhone avant midi et que vous avez joué la 25 le dimanche ; les autres cas sont au repli de la partie 1 (D-163, précisé le 27 décembre, la règle du jour de l'envoi). Ce point remplace « La version 25, et aucune autre », que vous avez lu le 26 décembre (D-163, précisé le 27 décembre). Les deux révélations demandées autrefois sont faites, le 24 et le 25, sur l'ancienne version.
- **Le serveur est mis à jour avant l'application, à partir de la même version du code.** Deux numéros sont écrits dans le code du serveur. Ils disent à partir de quelle version de l'application celle-ci reçoit deux écrans nouveaux : le défi arrêté (« Ce lien ne marche plus ») et la phrase de la semaine sans curseur. Ils s'écrivent dans la version même que l'on fabrique, jamais avant : à 25, le prochain numéro de l'outil de fabrication.
- **La nouvelle application suit le même ordre** : la seconde mise en ligne du serveur d'abord, puis sa fabrication, depuis la même version du code. Elle n'écrit aucun numéro : ceux de la 25 restent justes, et la 28 reçoit aussi les deux écrans (D-163, précisé le 27 décembre).
- **Une précaution.** L'outil de fabrication ne tourne pas d'ici là, sauf pour la nouvelle version. Lancé par erreur avec l'ancien code, il donnerait le numéro 25 à une application qui ne sait pas dessiner ces écrans. Si cela arrive, les deux numéros s'écrivent au numéro suivant. Un numéro trop grand ne fait que retarder ces deux écrans d'une version.
- **Le numéro peut être plus grand que 25** si une fabrication échoue avant de réussir. Ce n'est pas grave : les numéros écrits à 25 restent justes. Vous lisez le vrai numéro dans TestFlight.
- **La version minimale est à 25** depuis le lundi 28 vers 12h20, lue par le serveur ; votre iPhone joue normalement (D-189 point 9). C'est une condition de Juridique. C'est un réglage chez Scalingo, donc avant l'envoi. Chrome n'a rien à installer : sa page prend d'elle-même le numéro minimal quand on la recharge (lu dans le code). Une page de Chrome restée ouverte pendant le redémarrage garde l'ancien numéro. D'après le code, elle montre alors un seul écran, « Une nouvelle version t'attend », avec un bouton « Recharger la page » ; un choix pas encore envoyé est à refaire. D'où la consigne du guide : poser ce réglage quand personne ne joue dans Chrome, à votre connaissance. Elle reste à 25 avec la nouvelle application : la 25 n'a pas les quatre lignes nouvelles, mais personne d'autre que vous ne l'a, et Apple ne la verra pas (D-163, précisé le 27 décembre).

### 3.2 La règle d'Apple sur la suppression du compte : réglée dans le code, essayée avant l'envoi

Apple demande qu'on trouve sans peine où supprimer son compte. Le défaut : un joueur sans cercle n'avait plus accès à « Tout effacer ».

- **La nouvelle version le règle, d'après son code.** L'écran « Nomme ton cercle » porte une ligne « Réglages » en bas. Elle ouvre « Tout effacer », « Emporter mes données », « Me déconnecter », « Qui, durée, droits » et « Signaler un problème ». La même ligne est sur l'écran qui suit le refus de la carte d'accord.
- **Reste avant l'envoi, d'après Juridique** : les deux phrases des notes qui le disent au relecteur (partie 3.4, étapes 6 et 7), et un essai du parcours du relecteur sur un vrai appareil.
- **L'essai est retenu, et écrit dans le guide (3.5).** Le simulateur de l'outil de fabrication ne peut pas le faire : il tourne contre un faux serveur sans données. Vous le faites donc sur votre iPhone, le soir de la vidéo, avec le compte de passage, créé avec Google.
  - Le moment : à partir de 18h30, juste après la révélation filmée. C'est une prudence de l'équipe : aucune règle n'interdit ce geste de joueur entre 17h30 et 18h30.
  - Le contrôle : avant de filmer, vous lisez trois lignes dans Réglages, le pseudo, la connexion et le cercle. Puis deux filets : le titre de « Quitter … ? », et l'écran « Tout effacer ? », qui ne doit parler ni d'Apple ni de cercles.
  - Le geste : Moi › Réglages › Quitter, Cercle de démonstration. Puis, sur « Nomme ton cercle », Réglages › Tout effacer. Il est filmé : c'est une quatrième vidéo, jointe à la fiche si la page le permet.
  - La preuve, sans filmer : « J'ai déjà un compte », avec Google, doit répondre qu'aucun compte Elenchos n'est lié.
  - La durée : cinq minutes de plus. Le soir passe de 40 à 45 minutes.
- **Ce que l'essai ne prouve pas** (Juridique) :
  - **le retrait chez Apple.** Le compte de passage est un compte Google, et Apple, sur cet iPhone, ramène toujours à votre compte. L'effacement n'en dépend pas : il part même si la fenêtre d'Apple est fermée. Si le retrait échoue, l'écran de fin dit comment retirer Elenchos à la main. Le risque : un refus d'Apple, si le relecteur vérifie ses réglages Apple. Il coûterait deux à quatre jours (partie 9.3) ;
  - **la trace du départ dans le fichier « Emporter mes données », sur l'iPhone.** Le contenu du fichier, trace comprise, est prouvé par le test navigateur. Sa livraison sur l'iPhone est prouvée le lundi 28 vers 14h25, avec la version 28 : le fichier s'enregistre, s'ouvre et se lit (D-188 point 11 ; D-189 point 6). Mais ce geste s'est fait sur votre compte : ni après « Quitter », ni avec la trace du départ ;
  - **qu'on trouve le chemin sans peine.** Vous le connaissez déjà. La question prévue avec de vraies personnes reste due : « Tu veux supprimer ton compte : que touches-tu ? ».
- **Une parade sans frais, pour le retrait chez Apple.** Fait le lundi 28 : aucune ligne du démarrage ne nomme les deux réglages de la clé de connexion d'Apple ; ils sont lus (D-189 point 9).

### 3.3 Un défaut trouvé dans le code : le relecteur qui quitte

- **Ce qui se passe.** Les nouvelles notes invitent le relecteur à essayer « Quitter ». S'il quitte le cercle de démonstration, sa place disparaît. Le cercle de démonstration, sans vraie personne, est alors effacé, avec ses membres inventés. Mais le compte du relecteur reste, avec ses réponses d'entrée.
- **Pourquoi il n'est jamais effacé.** L'effacement des relecteurs ne les retrouve que par leur place dans un cercle de démonstration, ou par leur invitation dans un tel cercle. Après le départ, il n'y a plus ni l'une ni l'autre. Ni la commande du jour de la sortie, ni le nettoyage des 30 jours ne le trouvent.
- **Ce qui deviendrait faux sans la réparation.** La phrase des notes « Review accounts and their demo circles are also erased automatically after 30 days ». Et la promesse de l'équipe d'effacer les relecteurs.
- **Ce qui reste vrai.** Le relecteur peut tout effacer lui-même, depuis « Nomme ton cercle ». Aucune donnée d'un vrai joueur n'est en cause.
- **Où on en est.** Le défaut est confirmé par un test. La réparation, migration 0022, est en ligne depuis le dimanche 27 ; elle est dans la version en ligne du lundi 28, `ff139639` (D-190 point 6 bis).
- **Les notes, selon qu'elle est en ligne ou non** (partie 3.4). Avec elle, la version A : c'est la cible. Sans elle, la version B.
  - B invite toujours à essayer « Quitter » en dernier. Puis elle demande d'effacer le compte. Elle ne promet l'effacement à 30 jours qu'aux comptes restés dans leur cercle de démonstration.
  - **B remplace la consigne d'avant**, selon laquelle les notes « n'invitent plus à quitter, et ne promettent plus l'effacement dans ce cas ». B reste vraie dans le code, et garde les deux phrases de Juridique, qui supposent qu'on quitte.
  - Son coût : un relecteur qui quitte sans effacer reste en base, sans fin prévue. Il faudrait le chercher à la main à la sortie, ce qui demande une décision, avant le lancement. Envoyer avec B se décide donc, et s'inscrit au journal. Back-end recommande d'attendre la réparation avant l'envoi.
- **Qui vérifie, et où.** L'équipe l'a constaté le 28 décembre dans la version en ligne, celle d'où Scalingo installe (lu dans git). La réparation est en ligne : les notes sont la version A. L'équipe les assemble ; vous collez un seul bloc, puis y posez vous-même le lien et votre adresse. Le message « Tout est prêt pour l'envoi » ne nomme pas la version ; il dit si la phrase sur l'iPad ou « Open in Elenchos » en est retirée (D-190 point 6 bis ; D-191 points 2 et 5 ; D-192 point 6).
- **Deux conditions.** La réparation ne vise que les comptes entrés par le lien du relecteur, ce que l'annonce du dimanche dit. Si elle change la base, l'annonce le dit aussi, et la note de mise en ligne suit.

### 3.4 Les notes pour Apple

**Elles sont écrites pour le jeu complet**, en deux versions, et alignées mot pour mot dans toutes leurs copies : `sortie/juridique.md` partie 5, la référence, `mots-jeu-entier.md` 11.2, le guide 4.5 i et `sortie/etape3-relecture-apple.md`. Elles parlent du portrait, de « Quitter » et de « Tout effacer » sans cercle, avec les deux phrases de Juridique, mot pour mot. Trois phrases peuvent en sortir le jour de l'envoi : celle de l'iPad si aucun iPad n'est essayé, « Open in Elenchos » si le lien s'ouvre d'un toucher bref, celle de la vidéo si elle n'est pas jointe. Chaque retrait vous est dit en une ligne, et reporté dans les quatre copies (D-190 point 6 ter ; D-191 point 5).

**Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon.** Les deux phrases sur l'e-mail, écrites le 23 décembre, n'y tiennent pas sans coupes. La raison écrite rendrait fausses deux phrases sur ce que les joueurs écrivent.

- **La version A est celle qui part** : la réparation de la partie 3.3 est en ligne. L'équipe l'assemble, et le message « Tout est prêt pour l'envoi » ne nomme pas la version (D-192 point 6). À l'étape 7, elle dit que l'effacement est immédiat, et non une désactivation. Avec Sign in with Apple, elle dit qu'une fenêtre d'Apple demande de confirmer, et que la fermer n'empêche pas l'effacement. Une phrase renvoie à la vidéo jointe ; elle est retirée si la vidéo n'est pas jointe.
- **La version B était le repli** : deux phrases changent (partie 3.3). Elle ne sert plus, puisque la réparation est en ligne.
- **La place.** Apple accepte 4 000 octets : l'aide d'App Store Connect le dit, lue par Juridique le 25 décembre. Le doute est levé. Lien posé sur 96 signes et adresse sur 28, A fait 3 917 octets et B 3 934 (27 décembre : « or shared » retiré, Juridique). Si un saut de ligne compte double, 3 935 et 3 952. Sans la phrase de la vidéo, 62 octets de moins. A tient jusqu'à un lien de 179 signes, B jusqu'à 162.
- **Le désaccord sur la fenêtre d'Apple.** UX ne voulait rien en dire : la fenêtre est celle d'Apple, et l'écran le dit déjà. Juridique voulait écrire qu'elle confirme le retrait chez Apple. L'équipe garde la phrase, avec les mots de l'écran, sans promettre ce retrait, jamais essayé : c'était la position du milieu de Cohérence.

**Rien sur les questions de campagne.** Elles ne sont pas dans la version envoyée à Apple, et les notes n'en disent rien. Le mot « candidate » n'y vient que de la ligne rouge : « The app never links a player to a party or a candidate. » Cette phrase reste. Elle resterait vraie avec ces questions, puisqu'aucun écran ne regroupe les réponses d'un joueur par candidat.

### 3.5 La page de confidentialité et « Qui, durée, droits »

- **La page publique est déjà juste.** Le serveur la fabrique à partir des mots du jeu : depuis le 25 décembre, elle dit que ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté.
- **La copie embarquée dans l'application 24 dit le contraire** sur le portrait. La version 25 la corrige.
- **Quatre lignes nouvelles, le lundi 28 au matin** (D-163, précisé le 27 décembre). La base peut aussi s'ouvrir si la loi nous y oblige, et l'on ne donne alors que ce qui est demandé ; l'hébergeur garde un an le journal des demandes, avec l'adresse internet ; il garde aussi un an le journal du jeu, sans adresse ni réponse ; la phrase sur Scalingo devient trois phrases, qui disent ce que note son journal. La page publique et Chrome les montrent dès la seconde mise en ligne ; la 25 ne les a pas, la nouvelle application si. Après elle, l'application et la page disent la même chose. L'écart de quelques heures n'est pas un problème, d'après Juridique. Une ligne aux joueurs l'accompagne : vous l'envoyez une fois à ceux qui jouent avec vous, Chrome compris, après votre « Chrome : la phrase y est. », et jamais si la version est retirée ; ses mots sont dans l'annonce du lundi, « Un message pour vos joueurs » (D-163, précisé le 27 décembre).
- **« Jamais ce qu'elle a répondu »**, dans ces lignes, n'est vrai qu'avec la taille fixe des réponses, qui part avec la même mise en ligne, et si le routeur de Scalingo ne compresse pas ces réponses : sa documentation dit qu'il ne le fait pas, ce n'est pas vérifié en ligne.
- **La carte d'accord ne change pas** : personne n'a à redonner son accord.
- **La boîte de contact** : la page promet « un an au plus ». Un ménage annuel peut garder un message près de deux ans. La promesse ne change pas. L'équipe vous propose une habitude : le ménage de cette boîte chaque trimestre, à partir d'avril 2027. Elle vous est dite en une ligne. Si ce rythme ne vous va pas, c'est la phrase publiée qu'il faudrait changer.
- **La fiche « Confidentialité de l'app »** ne change pas sans l'e-mail : cinq types de données. Avec l'e-mail, elle en gagne un sixième, l'adresse e-mail, liée à l'identité, pour le seul fonctionnement de l'app. Les quatre lignes ne la changent pas : l'équipe la tient pour juste, d'après la documentation de Scalingo ; Juridique doit le confirmer (D-163, précisé le 27 décembre).

### 3.6 La fiche

*Fait le 26 décembre ; relu par UX et par Cohérence, à relire par le Vérificateur.*

- **La description parle maintenant du portrait**, en une ligne : « Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté. Seul ton cercle le voit, sans aucun chiffre. » Elle ne dit pas combien de tensions : ce choix vous reste.
- **Le Fidèle** suit le jeu : « qui a répondu à chaque texte ».
- **Les notes internes** de la fiche sont corrigées : le portrait, les tempéraments et les badges rares sont dans la version 1.0.
- **Les captures** sont faites le 26 décembre sur le code de la version 25, avec l'outil adapté au jeu complet, et rangées dans le dépôt (`sortie/captures/`). **Le 28 décembre, refaites sur la version en ligne `ff139639` : identiques à l'octet aux images du dépôt. Ce sont celles qui partent** (D-190 point 5). Avant l'envoi, elles se refont seulement si le code du jeu ou le fichier des textes change, ou si vous le demandez. **Si vous dites oui aux mots sans « l'Assemblée », elles se refont sur la version qui part** (D-180 points 5 et 6, qui modifient alors D-145 pour la fiche ; la lecture du 27 décembre au matin, qui les gardait pour la seconde mise en ligne, ne tient plus). La capture 1 se refait : l'étiquette au-dessus du texte devient « Une vraie proposition · auteur masqué », et sa légende « Chaque jour, une vraie proposition politique. ». Elle montre l'étiquette telle qu'elle est à l'écran, jamais une image retouchée. La capture 3, la révélation, se refait aussi si elle montre le titre de 18h, qui devient « Et en vrai ? » : Front-end le dit. La Direction artistique voit les nouvelles images avant votre « Je suis prêt. » du lundi matin. Si vous dites non, ou si ces mots ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5). S'ils ne sont pas prêts alors que vous avez dit oui, l'équipe vous le dit d'abord : envoyer ainsi ou attendre reste votre choix (D-102 point 3). Aucune des quatre ne montre « Qui, durée, droits ». Le lot des textes diffère de celui du dimanche d'un seul texte, celui du jour 31, ajouté après tous les autres ; le texte du deuxième jour, celui des captures, ne change pas : les textes de la version du dimanche sont identiques un à un (Contenu ; D-163, précisé le 27 décembre). Le 27 décembre, avant ces mots, l'outil relancé sur la tête de la branche avec le même fichier de textes donnait quatre images identiques à l'octet à celles du dépôt : ce constat ne vaut que si la version part sans ces mots. La première montre l'écran du texte du jour, avec la petite ligne « Tu donnes ton avis. ». Ni le portrait ni Le Cercle ne sont en vitrine : pendant la campagne, le portrait ressemblerait à un test politique. C'est le choix de la Direction artistique ; Juridique ne s'y oppose pas. Les images étant publiées à votre nom, ce choix vous est dit en une ligne.
- **Les vrais textes des captures.** Parmi les textes déjà révélés, un seul passe les règles de Juridique : celui du deuxième jour. Il sert aux trois premières images : on y répond, le lendemain on devine, puis vient la révélation. Juridique l'a vérifié, avec des points à surveiller pendant la campagne, et la Direction artistique et UX l'acceptent. Ce point a été ajouté après la relecture d'UX et de Cohérence de cette partie, puis relu par Cohérence.
- **« Nouveautés »** : rien pour une première version.

### 3.7 Le guide pas-à-pas

Les retouches qui ne dépendaient d'aucune décision sont faites le 25 décembre au soir (en-tête du guide). La page « Confidentialité de l'app » y garde ses cinq types : l'e-mail vient après la sortie (D-147). L'effacement des relecteurs porte un avertissement ; la description de 4.5 c est celle de la fiche, mot pour mot. Les autres retouches sont listées dans le rapport de ce travail, avec leur raison.

---

## 4. La fenêtre du dimanche soir : elle touche ce plan

- **La règle.** Une version qui change le calcul du portrait, un seuil ou une constante, ne part pas du dimanche 18h au lundi 18h. L'équipe l'a étendue à la première version qui a montré la phrase de la semaine, celle de Chrome, déjà en ligne.
- **La version 25 ne change aucun seuil ni aucune constante du portrait.** Mais l'un des deux numéros fait voir à l'application, pour la première fois, la phrase de la semaine sans curseur. C'est proche du cas pour lequel la règle a été étendue.
- **La conduite proposée : prudence.** L'équipe ne met pas cette version en ligne du dimanche 27 à 18h au lundi 28 à 18h. D'où la cible : le serveur avant 15h le dimanche.
- **Ce que cela coûte.** Rien si le serveur est à jour avant 15h. Entre 15h et 17h30, la version est en ligne, mais l'application risque de ne pas être prête à 17h30. Si elle l'est, rien ne change. Sinon, vous l'installez le lundi après 18h, et l'envoi part le mercredi 30. Si elle est installée le dimanche alors que vous aviez déjà répondu, il part le mardi 29. Après 17h30, le serveur attend le lundi 18h30, et l'envoi part au plus tôt le mercredi 30 (partie 1, le repli ; D-163, précisé le 27 décembre).
- **L'autre lecture.** L'équipe peut juger que la règle ne vise pas cette version, puisqu'aucune annonce de curseur n'en dépend. Elle doit alors le dire, et vous pouvez la lever. Le gain est d'un jour : la version part le lundi matin, vous la jouez le lundi soir, et l'envoi part le mardi 29.
- **La seconde mise en ligne, le lundi 28 au matin, tombe dans ces heures** (D-163, précisé le 27 décembre). Elle touche une fonction du calcul du portrait, celle qui dit si deux réponses sont identiques, sans seuil ni constante. Sans la marque de la raison écrite, que rien ne pose encore, chaque résultat est celui d'avant : le portrait comme la phrase de la semaine. L'essai qui le vérifie a passé sur la version fusionnée. L'équipe lit donc la règle à la lettre : elle ne vise pas cette version. C'est « L'autre lecture », pour cette version seule, et son annonce vous le dit. Conditions : la version du dimanche en ligne avant le dimanche 18h ; la 25 sur votre iPhone le dimanche ; la version sur `main`, relue. Vous pouvez demander d'attendre le lundi 18h30 : la nouvelle application arrive alors le lundi soir, vous la jouez le mardi, et l'envoi part le mardi 29 au soir au plus tôt (partie 1, le repli ; D-163, précisé le 27 décembre). Si elle doit être retirée, la version d'avant est `462b647`, celle du dimanche : le retour se fait chez Scalingo, par vous, guidé par l'équipe, jamais de 17h30 à 18h30 (note « Mise en ligne », règle 1 ; D-163, précisé le 27 décembre).
- **L'ordre du lundi matin** (D-163, précisé le 27 décembre). *Plan d'avant le lundi 28, gardé comme trace : l'alerte n'a pas été posée, et la 28 est arrivée après midi (partie 1).* La mise en ligne d'abord, au début de la matinée, puis son contrôle, l'ouverture de l'application sur l'iPhone et un rechargement de Chrome ; puis la fabrication de la nouvelle application ; pendant celle-ci, la version minimale, posée seule avec son redémarrage (l'alerte est reportée ; `sortie/version-minimale-seule.md`, D-189 point 4). Deux redémarrages, jamais de 17h30 à 18h30, et chacun quand personne ne joue dans Chrome, à votre connaissance. Pourquoi cet ordre : la nouvelle application ne se fabrique qu'après la mise en ligne, et doit être sur votre iPhone avant midi ; les réglages se posent pendant qu'elle se fabrique. Un seul redémarrage serait possible, les réglages posés sans redémarrer puis lus par la mise en ligne. L'équipe ne le propose pas : il mêle deux contrôles en un, change les gestes 5 et 6 du guide de l'alerte, et lie vos réglages à l'heure de notre mise en ligne. Si vous demandez d'attendre le lundi 18h30, vos deux réglages se posent le matin comme prévu, avec leur seul redémarrage ; la mise en ligne et son contrôle viennent après 18h30 (annonce du lundi, « Pourquoi ce matin-là » ; D-126 point 8 ; D-163, précisé le 27 décembre).
- **Ne sont pas visés** : le réglage du lundi, qui ne change aucun code ; la nouvelle application, si la 25 est sur votre iPhone le dimanche, car elle ne fait rien paraître de nouveau ; la fabrication elle-même, qui ne touche pas le serveur ; une réparation qui suit la version 25, puisque les deux numéros seront déjà en ligne, sauf si elle change un seuil ou une constante du portrait : elle attend alors le lundi 18h30, ou votre levée de la règle. Tous suivent la règle de 17h30 à 18h30.

---

## 5. Ce que l'équipe prépare, sans attendre le porteur

| # | Quoi | Qui | Pour quand |
|---|---|---|---|
| 1 | Les finitions d'écran et leurs relectures | Front-end, UX, Direction artistique, relectures | samedi 26 |
| 2 | La réparation du relecteur qui quitte, pour la version du dimanche ; sinon, les notes changées (3.3) | Back-end, Juridique | samedi 26 |
| 3 | Les deux numéros de fabrication, écrits à 25 dans la version finale ; l'outil de fabrication ne tourne pas avant (3.1) | Front-end, Back-end | dimanche 27, le matin |
| 4 | L'annonce de la version 25 au porteur, en mots courants. Elle porte la phrase d'UX sur le plus petit iPhone, après son circuit ; ce que la réparation du relecteur change. Les mots attendus dans les Logs, sans aucun nombre de la vraie base, viennent avec le message d'envoi | Orchestrateur, UX, relectures | dimanche 27, le matin |
| 5 | Les notes pour Apple, resserrées sous 4 000 octets, avec les deux phrases de Juridique (3.4) | Juridique, UX, Cohérence, Vérificateur | samedi 26 |
| 6 | La description et les notes internes de la fiche (3.6) | Juridique, UX | samedi 26 : fait, à relire par le Vérificateur |
| 7 | La boîte de contact : l'habitude proposée au porteur, en une ligne (3.5) | Juridique | samedi 26 : fait, à relire par le Vérificateur |
| 8 | Le guide de l'alerte, relu par le Vérificateur ; la version minimale, écrite dans ce guide | Back-end, UX, Vérificateur | samedi 26 : écrit, relu par Cohérence, à relire par le Vérificateur |
| 9 | La page de Chrome restée ouverte quand la version minimale monte : ce qu'elle affiche (3.1) | Back-end | samedi 26 : fait, lu dans le code |
| 10 | Les trois questions au porteur, en un seul envoi, avec leurs prix (partie 8) : posées et répondues (D-146) | Orchestrateur | samedi 26, fait |
| 11 | Le prix du service d'envoi d'e-mails et celui du domaine, lus à la source, et ce que l'e-mail ajoute au chemin (partie 7) : lus (`rapports/email-scaleway-sources.md`) ; l'e-mail vient après la sortie (D-147) | Back-end, orchestrateur | samedi 26, fait |
| 12 | Les jours 28, 29 et 30 : faits, entrés au lot ; le jour 31 : entré au lot, il part avec la seconde mise en ligne (partie 2 ; D-163, précisé le 27 décembre) | Contenu | samedi 26, puis chaque jour |
| 12 b | L'essai de « Quitter » puis « Tout effacer » sans cercle, sur l'iPhone du porteur : UX et Juridique décident du geste, le guide 3.5 est corrigé et relu (3.2). L'équipe lit aussi dans le code si le portrait d'un membre inventé s'affiche (guide 3.3, geste 9) | UX, Juridique, relectures | samedi 26 |
| 13 | L'outil des captures adapté, essayé à blanc ; les vrais textes déjà révélés, vus par Juridique | Front-end, Contenu, Juridique | samedi 26 : fait. L'outil est corrigé après trois relectures de code ; le texte est vérifié par Juridique, avec trois réserves, et accepté par UX et la Direction artistique |
| 14 | Les captures faites sur la version 25 ; refaites sur la version qui part si le porteur dit oui aux mots sans « l'Assemblée » (3.6) ; leur chemin jusqu'au PC du porteur | Front-end, UX | samedi 26 : faites sur le code de la version 25 et rangées dans le dépôt ; si le porteur dit oui, refaites et vues par la Direction artistique avant son « Je suis prêt. » ; le 28 décembre, refaites sur la version en ligne, identiques à l'octet ; reste leur chemin jusqu'au PC du porteur, mardi 29 |
| 15 | La vérification du jour de l'envoi, et le message « tout est prêt pour l'envoi » | Équipe | le jour de l'envoi |
| 16 | La version 1.0.1 prête à fabriquer ; le guide pour retirer un certificat (`sortie/retirer-un-certificat.md`) | Front-end ; le guide, l'orchestrateur | Le guide pour retirer un certificat : écrit, utilisé le 28 décembre. La 1.0.1 : avant l'accord d'Apple |
| 17 | La réponse au porteur sur « quand l'application sera-t-elle disponible », reprise de ce document | Orchestrateur | après les relectures de ce document |

---

## 6. Vos gestes, dans l'ordre (à remettre au porteur après relecture)

*Écrit pour être repris presque tel quel. Les durées sont les vôtres, sans l'attente d'Apple.*

| # | Quand | Ce que vous faites | Durée |
|---|---|---|---|
| 1 | Samedi 26, dès le message de l'équipe | Répondre à trois questions : la connexion par e-mail, le lien de coupure, et l'essai de l'alerte du nettoyage. Fait (D-146, D-147) | 5 min |
| 2 | Samedi 26, si ce n'est pas déjà fait ; jamais de 17h30 à 18h30 | Fabriquer le lien du relecteur d'Apple, puis vous l'envoyer par e-mail. Ne le touchez pas sur votre iPhone | 15 min |
| 3 | Dimanche 27, le matin | Lire l'annonce de la nouvelle version, puis répondre à la question du moment : votre « allez-y » la fait partir. Ce dimanche, ne répondez pas au texte du jour avant d'avoir installé la nouvelle version : nous vous écrivons vers 17h. Si vous avez déjà répondu, dites-le-nous : le soir de jeu passe au lundi, et l'envoi au mardi 29 (D-163, précisé le 27 décembre) | 5 min |
| 4 | Dimanche 27, après la mise à jour du serveur | Le contrôle de l'onglet Logs : vous nous écrivez les mots demandés. Aucune capture des Logs | 5 min |
| 5 | Dimanche 27, vers 17h, dès le message de l'équipe | Installer la nouvelle version depuis TestFlight, et nous écrire son numéro, sans doute `1.0 (25)` | 3 min |
| 6 | Dimanche 27, avant 18h, puis à 18h | Jouer avec la nouvelle version : répondre au texte du jour, puis la révélation. Regarder Le Cercle et Moi › Réglages. Puis vos lignes du soir | 15 min |
| 6 bis | Fait le lundi 28, à 11h07 | Lire l'annonce de la seconde mise en ligne, puis répondre à sa question : votre « allez-y » la fait partir, avec la nouvelle application. Seulement quand personne ne joue dans Chrome, à votre connaissance. Ce lundi, ne répondez pas au texte du jour avant d'avoir installé la nouvelle application ; si elle n'est pas là à 17h30, répondez avec la 25 (D-163, précisé le 27 décembre ; partie 1, le repli) | 10 min |
| 6 ter | Fait le lundi 28, vers 11h12 | Le contrôle de l'onglet Logs : vous nous écrivez les mots demandés, avec 0 migration cette fois. Aucune capture des Logs. Puis ouvrir Elenchos sur votre iPhone, et recharger Chrome pour y lire la phrase nouvelle (D-163, précisé le 27 décembre) | 10 min |
| 7 | Fait le lundi 28, vers 12h20 | La version minimale seule ; l'alerte est reportée. Posée chez Scalingo avec son redémarrage (guidé, `sortie/version-minimale-seule.md`). Vous nous avez écrit : « Clés Apple nommées : non. Version minimale lue : 25. iPhone : normal. » (D-189 points 4, 5 et 9) | 30 min |
| 7 bis | Fait le lundi 28, vers 14h20 | La nouvelle application installée depuis TestFlight. C'est la `1.0 (28)` : l'équipe le déduit, aucune autre fabrication n'ayant été envoyée depuis la 25 ; vous lisez le numéro le mardi, avant de la choisir. Arrivée après midi : l'envoi part au plus tôt le mardi 29 (partie 1, le repli ; D-188 point 11) | 3 min |
| 8 | Mardi 29, le matin, s'il n'a pas été fait le lundi soir après 18h30 ; jamais de 17h30 à 18h30 | Fabriquer le lien de coupure, que vous avez choisi le 26 décembre (guidé) | 5 min ; une vingtaine si l'outil de Scalingo n'est pas encore sur votre PC |
| 9 | Mardi 29 | Récupérer les quatre images de la fiche et les regarder, noter le numéro de la version, ouvrir la page de confidentialité (guide, 1.2 à 1.4) | 10 min |
| 10 | Mardi 29, avant 17h | Répondre dans votre compte, avec la nouvelle application (D-163, précisé le 27 décembre), vous déconnecter, puis filmer le parcours avec un compte de passage, créé avec Google | 30 min |
| 11 | Mardi 29, à partir de 18h30 | Filmer la révélation ; puis « Quitter » et « Tout effacer » avec le compte de passage, filmés, après avoir lu les lignes de contrôle ; l'iPad, si vous en avez un ; revenir dans votre compte avec Apple ; mettre les vidéos sur votre PC | 45 min |
| 12 | Reporté : le soir du jour où l'alerte sera posée (D-189 point 3) | Essayer l'alerte du nettoyage, que vous avez acceptée avec son coût le 26 décembre. Seulement après la vidéo, une fois revenu dans votre compte : le message va aux appareils de votre compte | 5 min |
| 13 | Mardi 29, le soir | Remplir la page de la version, en choisissant la nouvelle application, celle que vous avez jouée (D-163, précisé le 27 décembre), nous écrire « allez-y », puis envoyer à Apple | 35 min |
| 14 | Le jour où Apple dit oui, un matin de semaine | Publier, poser l'adresse de l'App Store chez Scalingo, effacer les comptes des relecteurs, puis inviter chaque proche sur iPhone | 20 min, puis 2 min par proche |

En tout, environ quatre heures et quart, sur quatre jours. Pour le mardi 29, l'ordre et les phrases sont ceux du plan court (`sortie/annonce-mardi-29.md`, D-190).

---

## 7. Ce que l'e-mail ajouterait au chemin

*26 décembre : l'e-mail vient après la sortie, par une mise à jour visée fin janvier. Rien de ce qui suit ne se fait avant l'envoi, et l'envoi ne recule pas pour lui. La suite date d'avant ; les faits lus depuis à la source (la carte bancaire exigée, l'adresse et l'objet de chaque e-mail gardés tant que le domaine est actif) et l'avis de Juridique sont dans `rapports/email-scaleway-sources.md` et `rapports/email-allumee-juridique.md` (D-147).*

Vous avez demandé le jeu entier sur l'App Store, connexion par e-mail comprise. Elle est construite, mais éteinte. Pour l'allumer avant l'envoi, il faut :
- votre « oui » sur le prix du domaine, environ 6 à 10 € par an, prix à lire à la source ;
- un compte chez le service d'envoi d'e-mails : 0 €, à confirmer à la source ;
- l'achat du domaine, ce compte, et des lignes à poser dans les réglages du domaine : environ une heure de vos gestes, guidés ;
- l'interface de ce service vérifiée à la source par l'équipe, puis un vrai essai : 3 à 5 heures ;
- la fiche « Confidentialité de l'app » mise à jour, avec un sixième type de données, et les notes pour Apple aussi.

L'e-mail s'allume avant l'envoi, jamais pendant la relecture d'Apple. Il n'oblige pas à refaire l'application : la version 25 montre le bouton dès que le serveur l'allume. Mais il recule probablement l'envoi d'un ou deux jours, donc d'un ou deux textes.

L'autre voie : envoyer sans l'e-mail, puis l'ajouter juste après la sortie, par le seul serveur. La page « Confidentialité de l'app » devra gagner son sixième type le même jour. Savoir si Apple demande alors une nouvelle relecture est à vérifier à la source avant la question. C'est un premier passage chez Apple avant la version complète. Cela change votre choix du jeu entier : la question vous revient (partie 8, question 1).

---

## 8. Les questions qui restent

**Les trois questions de samedi sont répondues** (26 décembre), chacune par l'option recommandée.

1. **L'e-mail : après la sortie.** Vous aviez d'abord répondu « avant l'envoi ». La question vous a été reposée le même jour : le service d'envoi d'e-mails exige une carte bancaire, et il garde l'adresse et l'objet de chaque e-mail tant que le domaine est actif. Votre seconde réponse : après la sortie, par une mise à jour visée fin janvier.
   - Apple voit donc d'abord une version sans e-mail. C'est un premier passage chez Apple, avant la version complète.
   - L'envoi ne recule pas pour l'e-mail. Les notes pour Apple et la fiche « Confidentialité de l'app » restent celles d'une version sans e-mail.
   - Rien n'est acheté, et aucun compte n'est ouvert. Votre accord pour le domaine est suspendu ; il vous sera redemandé, prix d'abord, avec la carte, quand l'e-mail sera préparé.
2. **Le lien de coupure : oui, avant l'envoi.** Il se fabrique avant l'envoi, jamais de 17h30 à 18h30 : le mardi 29 au matin, s'il n'a pas été fait le lundi soir (partie 6, geste 8 ; D-188 point 11). Votre accord vaut pour son coût : 0 € pendant l'essai gratuit de Scalingo, moins d'un centime par commande ensuite.
3. **L'essai de l'alerte du nettoyage : oui.** Il se fait après 18h30, le soir du jour où le réglage est posé ; celui du lundi 28 n'a pas eu lieu (partie 6, geste 12 ; D-189 point 3). Votre accord vaut pour son coût : 0 € pendant la période gratuite de Scalingo, jusque vers le 20 janvier ; ensuite, moins d'un centime par essai, environ 2 centimes au pire, même raté.

**Le moment de la raison écrite par le joueur est tranché** : elle arrive par une mise à jour après la sortie, visée fin janvier (D-142 point 6), comme la connexion par e-mail (D-147).

**Ce qui n'est pas une question.** Le jour de votre soir de jeu : l'équipe vous dit quand la version est prête. Le jour de l'envoi reste votre choix, par votre « allez-y ». La marge de 21 jours, si elle devait baisser, se décide par délégation et vous est dite en une ligne (partie 2).

---

## 9. Ce qui n'est pas atteignable vite, dit franchement

1. **L'App Store avant le jeudi 31 décembre : non.** Il faut la nouvelle application, un soir de jeu avec elle (D-163, précisé le 27 décembre), une journée pour la vidéo et l'envoi, puis au moins un jour de relecture, puis une publication un matin de semaine.
2. **L'envoi le lundi 28 n'a pas eu lieu** : la 28 est arrivée après midi. Il est prévu le mardi 29 ; le mercredi 30 est la dernière date prudente (D-188 point 11). La seconde mise en ligne étant faite, le jour 31 donne un jour de plus : au-delà du mercredi 30 (date prudente, D-182 point 1), plus aucun jour de marge sûr, un texte de plus par jour de retard (partie 2 ; D-163, précisé le 27 décembre).
3. **Une correction demandée par Apple** coûte deux à quatre jours : une nouvelle version, un nouveau soir de jeu, un nouvel envoi, et un texte de plus par jour.
4. **Le nombre de certificats est limité.** Chaque version envoyée garde le sien. La limite a été atteinte le lundi 28 : vous avez retiré deux anciens certificats, ceux du 23 décembre, avec le guide `sortie/retirer-un-certificat.md`. Si elle revient, le même guide sert. Un outil qui le ferait seul est écrit, pas allumé : il attend vos deux accords, après la réponse d'Apple (D-188 point 11).
5. **Après l'accord d'Apple, une nouvelle fabrication doit porter 1.0.1** (de mémoire).
6. **« Tout effacer » face au vrai service d'Apple** n'est pas essayé avant l'envoi. Le relecteur sera le premier à le faire avec un compte Apple. Si le retrait chez Apple échoue, l'effacement est fait quand même.
7. **Chrome est déjà définitif pour votre père et vos proches sur Android.** Les proches sur iPhone entrent à la sortie, par l'App Store.

---

## Limites et doutes

1. **Je n'ai vu ni App Store Connect, ni Scalingo.** Les exécutions de l'outil de fabrication sont lues sur GitHub, le 25 décembre au soir : la dernière réussie est la 24, du 23 décembre.
2. **Le compte des textes vient de l'orchestrateur et des documents**, pas du lot, qui est dans un dossier fermé. Compter au jour d'ouverture suit le relevé des échéances ; Contenu le confirme.
3. **Je ne sais pas si le lien du relecteur est déjà fait.** Aucune trace ne le dit dans le dépôt.
4. **Le défaut du relecteur qui quitte est une lecture du code.** Back-end le vérifie.
5. **Les délais d'Apple viennent de mémoire.** Apple n'annonce aucun délai pour les fêtes.
6. **Les durées de l'équipe sont des estimations.** Je ne connais pas l'état des finitions de l'autre équipe.
7. **La page de Chrome restée ouverte** quand la version minimale monte : lue dans le code par Back-end, pas jouée.
8. **Les notes, versions A et B**, viennent de la version resserrée, relue par Juridique et par Cohérence le 25 décembre au soir, puis corrigée. Le texte final n'est pas encore relu par le Vérificateur, ni par personne dont l'anglais est la langue.
9. **Votre disponibilité** les 27 et 28 décembre est une hypothèse.

---

## Renvois

*Pour l'équipe. Ce document ne modifie aucune décision. Il en applique, et il en signale.*

- **État de départ** : D-141 (le jeu complet dans Chrome, le porteur seul sur TestFlight, aucune version chez Apple, les réglages manquants `ALERTE_PORTEUR` et `LIEN_APP_STORE` ; la capture des Logs du 25 décembre, reçue contre D-052 point 3 et D-048) ; D-140 point 6 (les finitions, et la phrase d'UX sur le plus petit iPhone dans l'annonce de l'iPhone). « Le serveur en ligne » : la branche `mise-en-ligne`, à `5144f10`, même `jeu/` que `main`. « L'outil de fabrication » : `app-testflight.yml`, dont le numéro est `github.run_number`.
- **Les Logs** : D-140 point 1 et D-120 (ce que le porteur écrit est borné ; jamais une capture du journal, jamais un nombre de la vraie base).
- **La version qui part** : guide 1.3 ; `jeu/DECISIONS-TECHNIQUES.md` 1.10 (les deux numéros, `PREMIERE_FABRICATION_DEFI_ARRETE` dans `jeu/src/serveur/routes/entree.ts`, `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR` dans `jeu/src/serveur/routes/revelation.ts`, condition de Juridique) ; `rapports/iphone-actuel-portrait-vu-juridique.md` (condition 3 : la version minimale ; condition 4 : la règle recommandée après la sortie, que le journal ne porte pas en propre) ; `jeu/src/serveur/config.ts` et `jeu/src/serveur/porte-web.ts` (`FABRICATION_MINIMALE` ; la page de Chrome).
- **Les accords** : D-102 points 1, 2 et 3 (la délégation ; l'accord par défaut pour les mises en ligne et les fabrications ; l'envoi, la publication, les dépenses et les secrets restent au porteur) ; D-110 point 3 (le moment de l'envoi au porteur) ; D-075 point 2 et sa suspension jusqu'à la sortie (CLAUDE.md) ; D-063 (le prix avant toute dépense) ; D-098 point 2 (le coût des commandes du lien du relecteur, qui ne couvre aucune autre dépense).
- **L'alerte du nettoyage** : D-126 point 8 (le réglage posé le matin, jamais de 17h30 à 18h30 ; l'essai après 18h30) ; `sortie/alerte-du-nettoyage.md` (l'alerte, relue par le Vérificateur le 25 décembre ; la version minimale, ajoutée le 26 décembre, relue par Cohérence, `rapports/version-minimale-guide-coherence.md`, à relire par le Vérificateur ; son coût) ; D-146 point 3 (l'essai accepté, et l'accord écrit sur son coût) ; D-189 (l'alerte reportée, la version minimale posée seule par `sortie/version-minimale-seule.md`, l'essai le soir du jour où elle est posée).
- **La mise à jour du 28 décembre au soir** : `rapports/chemin-pas-a-pas-28-decembre-coherence.md`, items 1 à 19 ; D-188 point 11 (la journée du lundi, la 28, les certificats) ; D-189 points 2 à 9 ; D-190 points 3 à 6 ter ; D-191 points 2, 3, 5 et 6 ; D-192 points 2 et 6. Les dates de sortie de 0.5, de la partie 1 (« La sortie ») et de 9.1 sont une estimation de l'équipe, déduite de la règle de 0.5, pas une décision inscrite. Le 9.4 ne dit que les faits du 28 décembre : D-096 point 1 n'est pas touché.
- **La fenêtre du dimanche** : D-126 point 5 e ; D-140 point 2. La conduite de la partie 4 est une prudence de l'équipe, que le porteur peut lever.
- **Les textes** : `sortie/echeances.md` (21 jours, puis 14 ; le compte au jour d'ouverture) ; D-097 points 2 et 3 (le jour 28, la question de la case à pourvoir, à ne poser que s'il tombe) ; l'état des jours 27 et 28, donné par l'orchestrateur le 25 décembre au soir ; jamais la tension d'un jour (D-097, en-tête).
- **La suppression du compte** : D-117 point 4 d (les deux phrases de Juridique ; bloquant avant l'envoi ; l'essai du parcours du relecteur) ; D-143 (l'essai sur le vrai iPhone, avec Google, qui modifie la lettre de D-117 point 4 ; J1 à J5 ; les notes A et B et leurs conditions ; la version B remplace la consigne de la partie 3.3) ; `rapports/essai-suppression-iphone-ux.md`, `rapports/essai-suppression-et-notes-juridique.md`, `rapports/essai-suppression-et-notes-coherence.md` ; `jeu/public/ecrans/cercles.js` (`dessinerNommer`, `ligneReglages`) ; `jeu/public/ecrans/entree.js` (écran du refus).
- **Le relecteur qui quitte** : `jeu/src/serveur/routes/quitter.ts` (`partir`) ; migration `0015-departs.sql` (le déclencheur avant départ) ; migration 0009 (`demonstration_ranger`) ; `jeu/src/serveur/demonstration.ts` (`effacerLesRelecteurs`, le module du matin) ; promesse P-19. La note de mise en ligne suit le modèle de D-140 point 1.
- **Les notes et la fiche** : `mots-jeu-entier.md` 11.1 et 11.2 (non relus) ; `sortie/juridique.md` partie 5 ; `sortie/etape3-relecture-apple.md`, texte C ; `sortie/fiche-app-store-textes.md` ; `sortie/fiche-app-store-technique.md` partie 5 ; `jeu/public/textes/revelation.js` (Le Fidèle) ; D-142 point 3 (rien sur les candidats dans la version envoyée à Apple, ni dans ses notes) ; D-102 point 1 (une décision par délégation qui touche une phrase publiée est dite au porteur).
- **Les trois questions de samedi** (partie 8) : `questions/samedi-26-trois-questions.md` ; D-146 ; l'e-mail reposé : `questions/samedi-26-email-reposee.md`, D-147.
- **L'e-mail et le premier passage chez Apple** : D-110 points 1 et 3 ; `plan-jeu-entier-avant-sortie.md`, parties E et G ; `mots-jeu-entier.md` 11.1 ; D-146 point 1, renversé par D-147 (l'e-mail après la sortie, l'accord pour le domaine suspendu, l'envoi qui ne recule pas, les notes et la fiche sans e-mail : points 1 et 2) ; `rapports/email-scaleway-sources.md`, parties 2 et 7 ; `rapports/email-allumee-juridique.md`, partie C.
- **La raison écrite** : D-142 point 4 (le moment, au QCM ; recommandé : une mise à jour après la sortie, visée fin janvier).
- **Le lien de coupure** : D-101 point 2 (la condition suspendue ne retient pas l'envoi) ; `sortie/lien-coupure.md`. Le lien est choisi, avec l'accord écrit sur son coût, sous D-146 point 2, que D-147 point 4 laisse tenir ; le numéro D-107 cité par la note du lien reste vide. Avant le guide, les quatre conditions de sa note d'équipe sont à vérifier (D-146 point 2).
- **La fuite à toute heure** : D-078 point 1 ; D-125 point 1 (la coupure à toute heure, le retour à l'ancienne version jamais de 17h30 à 18h30), dans la page « si les données fuient ».
- **La sortie** : guide parties 6.1 à 6.3 ; D-076 point 2 (lancement discret) ; D-098 point 1 (les proches sur iPhone à la sortie).
- **La version envoyée et la seconde mise en ligne (mise à jour du 27 décembre)** : D-163, précisé le 27 décembre (la 25 ne part pas ; l'ordre ; la règle de la version jouée, qui tient ; l'envoi le 28 si la nouvelle application est sur l'iPhone avant midi ; la lecture de la fenêtre et ses conditions ; « Touche »), qui modifie 0.2 et 3.1 ; avis de Juridique, `rapports/qui-duree-droits-version-apple-juridique.md` ; contenu de la version, `rapports/version-suivante-backend.md` ; la compression et la passe WebKit, `rapports/version-suivante-compression-scalingo.md` ; les tests avec base sur `71955bcc`, `rapports/version-suivante-tests-avec-base.md` (`git diff --quiet 71955bcc 9cdb6eb -- jeu` : identique, lot compris) ; relectures de la nuit, `rapports/annonce-dimanche-27-la-25-coherence.md` (« Documents à aligner »), `annonce-dimanche-27-la-25-verificateur.md` (correction 5). Les quatre lignes : `jeu/public/textes/reglages.js` (« Qui voit quoi », « Combien de temps », « Où, et chez qui »). Aucune migration : `jeu/src/base/migrations/` identique de `462b647` à la tête (22 fichiers). L'annonce de cette mise en ligne : `sortie/annonce-lundi-28.md`. L'ordre du lundi matin : D-126 point 8 (l'alerte le matin), D-102 point 2 (jamais de 17h30 à 18h30), D-124 point 2 et D-141 point 2 (personne dans Chrome), D-145 e (un seul redémarrage pour les deux réglages, qui tient ; le second redémarrage du matin est celui de la mise en ligne) ; `sortie/alerte-du-nettoyage.md`, encadré d'en-tête. Le guide de l'alerte tient sur la version du lundi : ses fichiers sont identiques, sauf `journal.ts`, `serveur.ts`, `client.js` et `reglages.js`, dont les lignes citées se décalent sans changer ; une adresse tapée à la main reçoit toujours sa réponse sans taille fixe (`serveur.ts`, `suivi.tailleFixe`, posé après les refus d'origine). Les captures : D-145 c ; outil relancé le 27 décembre sur `9cdb6eb` avec `sortie/captures-textes.json` (inchangé depuis `08a5857`), quatre images et quatre écrans bruts identiques à l'octet (`cmp`) ; l'outil n'a changé que dans deux commentaires depuis `08a5857`. Les gestes 6 bis et 6 ter ne renumérotent rien : d'autres documents citent les gestes 3, 4, 7, 8 et 12.
- **La règle du jour de l'envoi, le jour 31, les captures, la version d'avant et la ligne aux joueurs (mise à jour du 27 décembre, après Cohérence)** : D-163, précisé le 27 décembre (« La règle du jour de l'envoi », « Le texte du jour 31 », « La version d'avant, pour la seconde mise en ligne », « La ligne aux joueurs ») ; `rapports/annonce-lundi-28-coherence.md`, écarts 1, 2, 5, 8 et 10 (dernier tiret). La règle ne modifie ni la règle de la version jouée ni D-144 f, qui garde le mercredi 30 : aucun soir n'a alors été joué sur un vrai iPhone avant le jour de jeu. Le jour 31 : `rapports/annonce-lundi-28-textes-contenu.md` (un texte ajouté après tous les autres ; les textes du dimanche identiques un à un, ordre compris ; le premier jour au 22 décembre, d'après les documents, non lu chez l'hébergeur : avec le 21, le jour 31 ouvrirait le 20 janvier, et l'envoi ne tiendrait que jusqu'au mercredi 30) ; la marge de 14 jours : `sortie/echeances.md`. Après un retour à `462b647`, le jour 31 sort du calendrier tant que cette version tourne seule (`jeu/src/serveur/textes.ts` dans `462b647`, l. 365 à 373 : le calendrier et les textes qui partent). Les captures : le texte du deuxième jour inchangé dans le lot (Contenu, même rapport). La version d'avant : modifie la lettre de D-144 a pour cette mise en ligne ; le retour chez Scalingo, sur le compte du porteur (D-048, D-102 point 3) ; note « Mise en ligne », « La seconde mise en ligne : lundi 28 », et règle 1. La ligne aux joueurs : D-163, précisé le 27 décembre, qui modifie le tiret « Le décalage de quelques jours chez les testeurs » ; `sortie/annonce-lundi-28.md`, « Un message pour vos joueurs ».
