<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La fenêtre du dimanche dans la note de mise en ligne et CLAUDE.md : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les deux ajouts sont fidèles à D-126 point 5 e sur le fond : la portée, l'exception des corrections de texte et la levée par le porteur y sont tous les trois. Six corrections, dont une de fait à vérifier avant l'envoi (la lecture du porteur, correction 1).

Je n'ai pas pu lancer `git show HEAD` : je n'ai pas d'outil de commande. J'ai relu l'état actuel des deux fichiers, pas le diff.

## Ce qui est fidèle

- **La portée.** Note : « Par exemple, un seuil ou une constante du portrait. » CLAUDE.md : « (un seuil, une constante) ». D-126 point 5 e : « (un seuil, une constante) ».
- **L'exception.** Note : « Une correction de texte n'en est pas une : elle suit la règle des corrections et peut passer le lundi matin. » D-126 : « elle suit la règle 20 et passe le lundi matin (D-044 point 1) ».
- **La levée.** Les deux textes : « pour une mise en ligne ou pour toutes ». C'est la lettre de D-126.
- **Les lignes rouges (§9)** : aucune n'est touchée. **Vocabulaire** : « phrase de la semaine », « portrait » sont les mots du projet.
- **« Une version qui change le calcul »** dans la note, sans « dont le code » : raccourci raisonnable, c'est aussi celui du message d'après coup. Je le laisse.

## Corrections

### 1. La lecture du porteur n'est prouvée nulle part (question 4)

- Le renvoi de la note dit : « Dite au porteur dans le message après coup du 24 décembre ».
- Aucune source que j'ai lue ne dit que ce message est parti, ni que le porteur l'a lu. Le journal le note pour d'autres messages (D-127 : « J'ai lu, merci. » ; D-129 : « J'ai lu. »), pas pour celui-ci. D-126 ne porte que le plan (« À dire au porteur après coup »).
- De plus, le message dit : « Elle n'est pas encore écrite dans la note. » Si le message n'est pas encore parti, cette phrase est devenue fausse avec ce commit.
- Trois cas, à trancher par l'orchestrateur, qui seul connaît le fait :
  - **le porteur a lu** : garder le renvoi, et l'inscrire au journal (sous D-126 ou dans une précision) ;
  - **le message est parti, sans retour** : « Dite au porteur » tient ; ne pas écrire « lue » ;
  - **le message n'est pas parti** : le renvoi devient « À dire au porteur dans le message après coup (…) », et la phrase du message « Elle n'est pas encore écrite dans la note. » devient « Elle est maintenant écrite dans la note, règle 4. » Le message repasse alors par le Vérificateur pour cette phrase.
- D-126 demande seulement que la ligne lui arrive « avant le premier dimanche où elle joue », soit avant le dimanche 27 décembre.
- Je n'ai pas trouvé dans CLAUDE.md la règle « on n'y touche qu'après sa lecture » telle que le brief la cite. La plus proche est : « Le message part seul ; le QCM suit quand le porteur a dit qu'il a lu. » Elle vise un QCM, pas une modification de CLAUDE.md. À préciser si une autre règle est visée.

### 2. Le renvoi de la note : « point 3 » n'existe pas dans le message

- Actuel : « (`docs/etape-6/message-d126-apres-coup.md`, point 3) ».
- Le message n'a pas de points numérotés. Le « point 3 » est celui du plan de D-126 (« À dire au porteur après coup »).
- Proposé : « (`docs/etape-6/message-d126-apres-coup.md`, partie « La note « Mise en ligne » » ; plan : D-126, « À dire au porteur après coup », point 3) ».

### 3. Le renvoi de la note : les décisions touchées (question 3)

- Actuel : « retenue par délégation (Back-end, second avis ; Game design), qui restreint D-075 point 2 et D-102 point 2. »
- D-126 distingue : « D-102 point 2, rendu plus strict par la fenêtre » ; « D-075 point 2, restreint par la même fenêtre » ; au point 5 e, « Elle s'ajoute aux règles de D-102 point 2 ». Le message dit de même : « Elle s'ajoute à D-102 point 2 et touche D-075 point 2. »
- Manquent aussi : le statut « renversable », et la source de l'exception (règle 20, D-044 point 1).
- Proposé : « La règle 4 : D-126, point 5 e (`docs/decisions.md`), retenue par délégation (D-102 point 1 ; Back-end, second avis, partie 6 ; Game design), renversable. Elle restreint D-075 point 2, décision du porteur, et s'ajoute aux règles de D-102 point 2. La règle des corrections : règle 20 (`docs/etape-6/regles.md`), D-044 point 1. »

### 4. La phrase « Pourquoi » de la note (question 2)

- Actuel : « Pourquoi : le dimanche soir, chacun reçoit sa phrase de la semaine, calculée sur son portrait. Changer le calcul avant le lundi 18h pourrait la contredire. »
- Deux écarts :
  - « reçoit » laisse croire à un message envoyé. D-126 parle de lecture : « Seule la première lecture du dimanche annonce une tension. »
  - « la contredire » ne dit pas ce qui contredit quoi. Le risque des sources est celui de la relecture : « Relue jusqu'au lundi 18h, la phrase redit cette tension… » (D-126 point 5 e) ; « une phrase qui dit le contraire de la précédente fait douter de tout le portrait » (Game design, même point) ; « la phrase du dimanche relue ne change pas » (Back-end, second avis, partie 6).
- Proposé : « Pourquoi : le dimanche à partir de 18h, chacun lit sa phrase de la semaine, tirée de son portrait. Il peut la relire jusqu'au lundi 18h. Si le calcul changeait entre-temps, la phrase relue pourrait dire autre chose que la première. »
- Statut : D-126 ne donne pas lui-même le pourquoi de cette fenêtre. Cette phrase est une lecture raisonnable de ses sources, pas une citation.

### 5. CLAUDE.md : la décision restreinte n'est pas dite (question 3)

- Actuel : « Ajout (D-126 point 5 e) : une version dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h ; une correction de texte n'en est pas une. C'est une règle que l'équipe se donne : le porteur peut la lever, pour une mise en ligne ou pour toutes. »
- Le paragraphe juste au-dessus dit que l'« allez-y » du jour même « suffit ». L'ajout le restreint sans le dire. CLAUDE.md lui-même l'exige : « Toute proposition qui modifie une décision antérieure le dit explicitement ». D-126 : « Touche D-075 point 2 ».
- L'exception perd aussi sa règle : rien ne dit ce que suit une correction de texte.
- Proposé : « Ajout (D-126 point 5 e), qui restreint la suspension ci-dessus (D-075 point 2) et s'ajoute à D-102 point 2 : une version dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h, même avec l'« allez-y ». Une correction de texte n'en est pas une : elle suit la règle 20 et passe le lundi matin (D-044 point 1). C'est une règle que l'équipe se donne, par délégation (D-102 point 1) : le porteur peut la lever, pour une mise en ligne ou pour toutes. »
- « même avec l'« allez-y » » est ma lecture : D-126 dit que l'« allez-y » du jour « suffisait ». Le Vérificateur peut la retirer s'il la juge de trop ; sans elle, la levée par le porteur et l'« allez-y » se confondent.

### 6. La note pour un porteur qui ne connaît pas le code (question 5)

Deux mots non définis. Jugement de clarté : il revient à UX et au Vérificateur ; je ne signale que l'écart à D-082.

- « un seuil ou une constante du portrait » : « constante » est un mot de code.
  - Proposé : « Par exemple, un nombre fixe dont le calcul se sert, comme un seuil. » Je ne donne pas d'exemple plus concret : je ne connais pas les seuils du code, et en nommer un serait une invention.
- « elle suit la règle des corrections » : cette règle n'est définie nulle part dans la note.
  - Proposé : « Une correction de texte n'en est pas une : elle garde ses propres heures et peut passer le lundi matin. » Le renvoi (correction 3) porte la référence.

## Contradictions internes

- Le titre « Quatre règles » et les quatre numéros concordent. Aucune autre mention de « Trois règles » dans la note.
- Les règles 1 à 3 commandent des gestes du porteur (« ne changez jamais », « redémarrez »). La règle 4 est une règle de l'équipe. La note le dit (« C'est une règle que l'équipe se donne ») : pas de contradiction.
- Une ligne vide sépare les règles 3 et 4, pas les autres : sans effet sur le fond.

## Décisions antérieures touchées

- D-075 point 2 (porteur) : restreint, comme D-126 le dit. Les ajouts ne changent rien de plus.
- D-102 point 2 : rendu plus strict, comme D-126 le dit.
- D-044 point 1 et la règle 20 : tiennent.
- « À aligner » de D-126 : les deux lignes visées sont faites. La première ligne de la liste (« entrée au journal à venir » devient un renvoi à D-126) ne l'est pas : la note écrit encore « retenus par l'orchestrateur au titre de D-102 point 1 ; entrée au journal à venir ». Hors du brief, signalé.

## Limites

- **Pas de diff.** Je n'ai pas vu `git show HEAD`. Un changement du commit ailleurs que dans ces deux passages m'échapperait.
- **La lecture du porteur** : je ne peux la constater que dans les fichiers. Elle a pu avoir lieu dans la conversation sans être inscrite.
- **La durée de la règle.** D-126 ne dit pas si la fenêtre survit à la sortie sur l'App Store. D-102 point 2 vaut « jusqu'à la sortie » ; « À aligner » la range dans « le paragraphe de la suspension ». Écrite comme un « Ajout » à part, elle se lit comme permanente. Je ne tranche pas : ce serait décider. À inscrire quand la suspension sera levée.
- **Lectures partielles**, la relecture étant courte : dans `docs/decisions.md`, D-075, D-102, D-044 point 1 et D-126 à D-136 seulement ; ni `docs/projet.md`, ni `docs/vision.md`, ni `docs/etape-6/regles.md` (la règle 20 est lue dans la citation de D-126). Rien sous `jeu/` ni `docs/essai/`.
- **À tester avec le porteur** : comprend-il, à la seule lecture de la règle 4, qu'elle ne lui demande aucun geste ?

Fichiers relus :
- docs/etape-6/sortie/note-mise-en-ligne.md (l. 60 à 83)
- CLAUDE.md (l. 72 à 74)
- docs/decisions.md (D-126, l. 3093 à 3336 ; D-075, l. 648 ; D-102, l. 924 ; D-044, l. 360)
- docs/etape-6/message-d126-apres-coup.md
- docs/etape-6/rapports/corrections-lundi-backend-second-avis.md (parties 5 et 6)
