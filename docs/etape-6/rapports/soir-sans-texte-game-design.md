<!-- Game design, 1er janvier 2027 : un soir sans texte, les replis, les assouplissements, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Un soir sans texte**

**Ce que vit un joueur (exemple inventé).** Le dernier texte prêt s'ouvre le mercredi. Le jeudi à 18h, aucun texte ne s'ouvre.
- **Jeudi 18h.** La révélation du texte deviné ce jour-là a bien lieu. Mais aucun message ne part : un soir où aucun texte ne s'ouvre, la révélation n'est pas annoncée (D-077 point 3). Marie attend le message et ne reçoit rien. Elle ne voit la révélation que si elle ouvre le jeu d'elle-même.
- **Vendredi, dans la journée.** Elle devine encore les réponses au texte du mercredi, mais n'a rien à répondre. Sa minute et demie tombe à quarante secondes. Ce qu'affiche l'écran à la place de Répondre est à vérifier par UX.
- **Samedi, dans la journée.** Rien à deviner, puisque personne n'a pu répondre jeudi : « Rien à deviner aujourd'hui. »
- **Samedi 18h.** Ni cartes ni vote à révéler. Le message dit seulement « 18h. La question d'aujourd'hui t'attend. »

Un seul texte manquant coûte donc quatre moments sur trois jours : un message, une réponse, une devinette, une révélation. Avec trois cercles, les trois manches se vident le même jour, puisque la réponse du jour vaut pour tous (règle 3). La règle 5 ne bouge pas : la pause se compte en textes, donc personne n'est mis en pause pour un soir sans texte.

**Ce que cela coûte au rituel.**
- Un jeu à rendez-vous vit d'une certitude : à 17h55, on sait qu'il y aura quelque chose. Le premier soir vide et silencieux apprend que 18h peut être vide. Après deux ou trois, on n'attend plus.
- Le coût est le plus fort dans les huit premières semaines, quand l'habitude n'est pas encore prise.
- Il y a aussi un coût social : celui qui a invité ses proches porte la panne (« ton jeu ne marche pas »).
- Même avec des textes prêts, une échéance d'import manquée donne un soir sans texte, à coup sûr (D-185 point 3). Un import refusé est silencieux (D-185 point 5).
- Sur la semaine : elle n'a que six textes. Le Fidèle tombe pour tous si le calcul exige toujours sept réponses (c'était `repondus >= 7` le 23 décembre, à vérifier par Back-end). Le Sans-Faute tient : il faut des cartes au moins cinq jours.

**2. Les replis côté jeu, du moins coûteux au plus coûteux**

1. **Un texte de réserve.** Il ne coûte rien au joueur. Aucun n'est prêt d'après le compte de Contenu. S'il en existe un, on perd le filet de la règle 20 (remplacer un texte faux juste avant son service). Je l'accepte.
2. **Un soir sans texte, annoncé d'avance.** Le joueur perd les mêmes quatre moments, mais il garde confiance : c'est une relâche, pas une panne. Tant que l'App Store n'est pas sorti, les joueurs sont le porteur et ses proches dans Chrome : il peut les prévenir lui-même, sans rien mettre en ligne. Après la sortie, il faut :
   - une ligne dans le jeu la veille (UX) ;
   - un message pour le soir où une révélation a lieu sans nouveau texte (exemple : « 18h. Qui avait dit quoi ? La révélation t'attend. »). Ceci change D-077 point 3 et E1, et ajoute un texte à la liste fermée des messages : c'est au porteur (précédent : D-185 point 6).
3. **Un rythme réduit, fixe et annoncé : trois soirs par semaine.** Un texte s'ouvre le lundi, le mercredi et le vendredi. Les révélations tombent le mercredi, le vendredi et le dimanche, avec les titres.
   - Six jours sur sept gardent une action : répondre ou deviner. Le rendez-vous reste prévisible.
   - Il faut trois textes par semaine, à peu près ce que la voie 2 peut donner.
   - Le mercredi est déjà le jour prévu pour la question de campagne (D-142 point 3).
   - Je le préfère à « un soir sur deux ». Un soir sur deux change de jour chaque semaine, et le dimanche n'aurait pas toujours de révélation, donc pas de phrase de la semaine (D-122).
   - Son coût :
     - le portrait se forme environ deux fois et demie moins vite, et la phrase « environ trois mois » devient fausse (règle 18, écran 5.11) ;
     - Le Fidèle et Le Sans-Faute doivent se compter sur les textes servis, pas sur des jours ;
     - les tempéraments deviennent serrés (20 réponses sur environ 24 textes en 56 jours) ;
     - le lot ne sait pas sauter un jour d'avance (Contenu) : c'est un changement pour Back-end ;
     - le message du dimanche doit partir sans nouveau texte.
   - Il touche la promesse d'un jeu quotidien (§1, §2, `vision.md`) : c'est au porteur (D-102 point 3).
4. **Une semaine de pause, annoncée avec sa date de retour.** Elle est honnête, mais elle casse l'habitude au moment où elle se forme, et elle ne crée aucun texte. Je la garde seulement pour une période sans aucun texte dont on connaît la fin.

**Ce que j'écarte, et pourquoi.**
- **Laisser les soirs vides en silence**, ce qui se passe si on ne fait rien. C'est la pire panne d'un jeu à rendez-vous : la révélation du premier soir n'est même pas annoncée.
- **Rejouer des textes déjà révélés.** Un texte n'est jamais resservi (règle 20), et la réponse est définitive (règle 7). Le vote et l'auteur sont connus : plus de masque, plus de surprise.
  - La variante « deviner des réponses jamais servies » tombe aussi : dans un cercle de trois, toutes les réponses sont servies (jusqu'à trois cartes par manche, règle 8), donc il n'y a rien à deviner.
  - Les « textes anciens jouables hors compétition » (§6) ne servent qu'aux nouveaux venus : ce n'est pas un repli pour le cercle.
- **Avancer la question de campagne.** Elle change le choix du porteur (« Liste officielle », D-142 point 6). Elle attend l'avocat et ne fait qu'une question par semaine. Une part plus forte de campagne rapproche de « répondre, c'est presque voter » (D-142 point 3).
  - Pour le rythme réduit : si elle prend le mercredi, elle pèse un texte sur trois au lieu d'un sur sept. Ce rapport est à reposer au porteur.
- **Un texte ouvert 48 heures.** Il change les règles 6 et 8 et l'heure de 18h. C'est plus compliqué qu'un rythme fixe, et on ne saurait plus quand deviner.
- **Des dilemmes ou des questions sans vote.** La « banque de dilemmes » est écartée au §10, et ce ne serait plus un vrai texte.

**3. Les assouplissements du choix des textes**

**Acceptables pour le jeu**, du moins coûteux au plus coûteux :
1. **Plus de deux textes par dossier** (D-073 point 6). Acceptable à ces conditions :
   - des mesures et des auteurs différents ;
   - jamais deux jours de suite, au moins une semaine d'écart ;
   - le dossier n'est pas nommé dans les trois lignes ;
   - quatre au plus, comme pour les lois de budget (D-074 point 5).
   Le risque est un masque affaibli après la première révélation. Ni le portrait ni les points ne sont touchés. C'est une règle d'équipe : elle se décide par délégation (D-102 point 1), et on la dit au porteur en une ligne.
2. **Le plafond par député** (trois raisons « dans tout le lot », D-073 point 8) compté sur 28 jours. L'équité entre groupes reste mesurée par D-044.
3. **Le vote qui se devine et la règle de forme** (D-041, D-162, D-028). Acceptable en dernier, et seulement pour les semaines du mur : deviner le vote ne rapporte rien (D-155 point 1) et ne touche pas le portrait. Mais le coût s'accumule : le joueur apprend les régularités, et le vote de 18h perd sa surprise. Jamais deux jours de suite la même forme reconnaissable. On revient aux bornes dès que la source revient. Relâcher D-028 ou D-162 revient au porteur (D-181 point 4).

**Ce qui abîmerait la promesse.**
- **Relâcher E9.** Si les textes d'une tension vont tous dans le même sens, le curseur mesure l'habitude de dire « favorable », pas une valeur. À trois mois, il range quelqu'un dans un camp.
  - Seule forme acceptable : le précédent borné (3 pour 1, un écart qui ne grandit pas, D-064 et D-097), au porteur.
  - Ou, mieux : servir ce texte hors portrait, comme le deuxième cas de la règle 20 (les cartes, les points et l'avis du cercle tiennent, le curseur ne bouge pas). Il faut alors une phrase du jour qui le dise, ce qui touche les règles 16 et 18. C'est au porteur.
- **Jamais** :
  - une raison qui n'est pas l'argument réel d'un député ;
  - moins de quatre groupes, hors de l'exception du non-inscrit (D-044 point 3) ;
  - un texte qui vise une nationalité (D-053 point 2) ;
  - la laïcité (§5) ;
  - des auteurs reconnaissables en série ;
  - un vote inventé.

**4. Ma recommandation, en une combinaison**

1. **Maintenant, rien en ligne.**
   - Élargir la source dans l'ordre de la partie 3, puis ses points 1 et 2, par délégation.
   - Poser au porteur maintenant le QCM de la voie 2 (D-181 point 3 ; Contenu, partie A).
   - Garder la règle de forme pour la fin, et passer par le porteur.
2. **Préparer trois corrections** qui rendent tout soir manquant moins coûteux. Elles partent après Apple.
   - Le message d'une révélation sans nouveau texte, avec sa variante du dimanche.
   - L'annonce la veille (UX).
   - Le Fidèle et Le Sans-Faute comptés sur les textes servis.
3. **Une règle de bascule décidée d'avance**, pas le jour de la panne. Chaque lundi, à partir du 18 janvier :
   - si le stock vérifié ne couvre pas la semaine suivante, le jeu passe, annoncé, à trois soirs par semaine jusqu'au retour de la source ;
   - un trou isolé dans une semaine quotidienne devient un soir annoncé.
   La semaine de pause ne sert que si même trois textes manquent, avec une date de retour.
4. **Jusqu'à la sortie**, le porteur prévient lui-même ses proches d'un soir vide.

Sur les trois horizons :
- à 90 secondes : les jours à trois soirs, la session tient en une action ;
- à une semaine : le dimanche garde ses titres et sa révélation ;
- à trois mois : le portrait est plus lent, mais le rendez-vous est intact.

**Ce qui revient au porteur.**
- La voie 2.
- Le rythme de trois soirs et sa règle de bascule (promesse quotidienne, D-102 point 3).
- Le nouveau message de 18h (liste fermée ; change D-077 point 3 et E1).
- Tout relâchement de D-028, D-162 ou E9, ou le texte hors portrait.
- Toute source hors de l'Assemblée, qui touche `vision.md` (D-004).
- L'exception « une version pendant la relecture d'Apple », si le lot du jour 32 devait partir vers le 18 janvier (D-181 point 6, D-163).
- La part de la question de campagne dans un rythme réduit.

**Décisions antérieures touchées**
- **Par délégation** : D-073 points 6 et 8 ; la lettre de la règle 12 (Le Fidèle) et de la règle 14 (les cinq jours du Sans-Faute).
- **Au porteur** :
  - D-077 point 3 et E1 (le message) ;
  - §1, §2, `vision.md` et D-004 (rythme non quotidien) ;
  - la règle 13 (le seuil de 20 réponses des tempéraments) ;
  - la règle 18 et l'écran 5.11 (« environ trois mois ») ;
  - D-028, D-041 et D-162 (les formes) ;
  - E9 (D-030, D-064, D-097) ;
  - les règles 16 et 18 (texte hors portrait) ;
  - D-142 point 3 (la part de campagne).
- **Inchangés** : C30, D-185, D-181 point 6.

**Limites et doutes**
- Je n'ai ouvert ni le lot, ni la table, ni la base. Les rendements sont ceux de Contenu et mes estimations du 27 décembre (voie 2 : une à trois par semaine de séance).
- Je n'ai pas vérifié ce qu'affiche l'écran Répondre un jour sans texte (UX). Je n'ai pas vérifié non plus si le message et l'annonce peuvent partir du serveur sans nouvelle application (Back-end).
- L'arrêt de l'Assemblée fin février est une hypothèse de Contenu. Si elle se confirme, mars et avril tiennent sur le stock de février.
- Je n'ai pas chiffré le coût pour Back-end des jours sautés d'avance.
- À tester avec de vraies personnes, par le porteur pour ses proches (D-102 point 3) :
  - un soir vide annoncé se vit-il comme une relâche, et un soir vide silencieux comme une panne ?
  - « lundi, mercredi, vendredi » se retient-il mieux qu'« un soir sur deux » ?
  - après trois semaines à trois soirs, la session d'une action laisse-t-elle un manque, ou suffit-elle ?

Fichiers lus, dans docs/ : `etape-6/rapports/textes-et-candidats-1er-janvier-contenu.md`, `etape-6/rapports/textes-trois-voies-game-design.md` ; dans `decisions.md` : D-073, D-077, D-181, D-185 ; dans `produit.md` : règles 3 à 14 et §5 (déjà lus pour le premier brief). Aucun fichier interdit ouvert.
