<!-- Cohérence, 1er janvier 2027 : le message sur l'alerte d'un import refusé, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : compatible avec réserves.** Aucune ligne rouge touchée, aucune décision renversée. Deux réserves à corriger avant l'envoi (E1, E2), trois sur-promesses (E3 à E5), le reste est mineur.

Livrable relu : `docs/etape-6/message-alerte-import.md`.

## 1. Écarts à corriger

**E1. Ligne 29 et Q1 (ligne 51) : « Environ une demi-journée » couvre trop.**
- Livrable : « À nous : un petit changement dans la base de données, une relecture du code et l'avis de notre spécialiste du droit. Environ une demi-journée. »
- Source : rapport de Back-end, « Au total : environ une demi-journée de Back-end, plus le texte, Cohérence et le Vérificateur ». D-185 point 6 ajoute la revue de code, Juridique et le circuit.
- La demi-journée est la construction seule. La phrase la fait porter sur la relecture et l'avis de Juridique, et oublie le code et ses tests (environ quatre).
- Correction, ligne 29 : « À nous : environ une demi-journée de construction (un petit changement dans la base de données, le code et ses tests). S'y ajoutent une relecture du code et l'avis de notre spécialiste du droit. »
- Correction, Q1 option 1 : remplacer « une demi-journée de travail » par « environ une demi-journée de construction, plus les relectures ».

**E2. Lignes 13 à 18 : le corps ne dit pas ce qu'un « oui » change à une décision du porteur.**
- Source : D-185 point 6, « Elle ajoute un second texte à la liste fermée (P-05, D-014) et un second motif à l'exception que le porteur a ouverte pour le seul ménage (D-125 point 2) ». C'est la raison pour laquelle la question lui revient.
- Le livrable ne le dit que dans une option du QCM (« un message de plus dans la liste que vous avez validée ») et dans les renvois. Le second motif de l'exception n'est dit nulle part en mots.
- Correction, à ajouter après la ligne 18 : « Ce serait un deuxième message envoyé à vous seul. Vous n'aviez ouvert cette exception que pour le nettoyage : c'est pourquoi la question vous revient. Aucun joueur ne recevrait rien de plus. »

**E3. Q1 option 1 (ligne 51) : « un refus vous arrive le jour même » promet plus que le code et que le message.**
- Sources : ligne 23 du livrable (« Ne rien recevoir ne prouve pas que tout va bien ») ; D-185 point 6 (« son silence ne prouve rien ») ; `jeu/src/serveur/alerte.ts`, en-tête : rien ne part si le réglage est absent, si zéro ou deux comptes, sans appareil, si le serveur s'arrête entre la marque et l'envoi, et la marque est d'un envoi par jour. Un second refus le même jour, après un lot corrigé, resterait donc muet.
- Contradiction interne entre le QCM et « Ses limites ».
- Correction : « un refus a de bonnes chances de vous arriver le jour même, même si un coup d'œil est oublié ; mais… ».

**E4. Q2 option 1 (ligne 55) : « ne se verrait que la veille, par l'annonce du soir sans texte » promet plus que le corps (ligne 40).**
- Sources : `rapports/soir-sans-texte-frontend.md`, « Sur l'iPhone, non », l'annonce n'arrive qu'avec une nouvelle fabrication relue par Apple ; D-197 point 5, rien en ligne avant la réponse d'Apple ; D-194 point 5, le porteur joue sur iPhone avec son compte Apple.
- Tant que la nouvelle application n'est pas sortie, le porteur ne verrait pas l'annonce sur son iPhone. Elle n'est pas encore construite non plus.
- Correction : « mais un oubli de notre part se verrait au mieux la veille, par l'annonce du soir sans texte, une fois celle-ci en ligne (dans Chrome d'abord). »

**E5. Lignes 18 et 30 : « rien de plus à régler », « rien à payer ni à régler » supposent un chemin qui n'a jamais été essayé.**
- Sources :
  - D-189 points 2 et 3 : l'alerte du nettoyage est « reportée » ; l'essai de D-146 point 3 se fait le soir où le réglage est posé.
  - D-194 point 5 : le porteur écrit « `ALERTE_PORTEUR` présent » le 29 décembre.
  - Je ne trouve aucun essai inscrit au journal (recherche sur « essai de l'alerte » ; à confirmer par l'orchestrateur).
  - Le rapport d'UX, doute 4, cite un inventaire du 1er janvier qui dirait « pas posé ; on ne sait pas ». Je ne retrouve pas cette phrase dans `rapports/inventaire-1er-janvier.md`.
- « Rien à payer » est juste pour l'alerte elle-même : `rapports/alerte-porteur-menage-backend.md`, « Coût : 0 € ».
- Il ne l'est pas pour l'essai du chemin après le 20 janvier environ : moins d'un centime par essai (D-146 point 3 ; `sortie/alerte-du-nettoyage.md`, lignes 16 à 19).
- « Rien à régler » n'est vrai que si le réglage est juste. La ligne 23 le dit à moitié.
- Correction, ligne 18 : « Il passerait par le même chemin que l'alerte du nettoyage, avec le même réglage : rien de plus à régler pour vous si ce réglage est juste. Ce chemin n'a pas encore été essayé : l'essai de l'alerte du nettoyage reste à faire. »
- Correction, ligne 30 : « À vous : rien à payer pour l'alerte, rien de plus à régler, seulement votre « allez-y » pour la mise en ligne. »

## 2. Écarts mineurs

- **Ligne 24, « Une vraie panne »** : un refus est un défaut du lot ou un fichier illisible (`jeu/src/serveur/textes.ts`, lignes 481 et 500), pas une panne. Correction : « Un vrai défaut dans les textes et une erreur de notre part, comme des textes pas encore prêts mis en ligne par mégarde, donnent le même message. »
- **Ligne 31, « Elle partirait après la réponse d'Apple »** : « partir » sert, ligne 22, à l'envoi de l'alerte. Correction : « Elle serait mise en ligne après la réponse d'Apple. »
- **Q2, énoncé (ligne 54)** : « n'a plus qu'une semaine » contre « moins d'une semaine » ligne 35 et « moins de sept » dans le code (`JOURS_D_AVANCE = 7`, `planificateur.ts` ligne 539). Correction : « Quand il reste au jeu moins d'une semaine de textes, faut-il… ».
- **Q2 option 2, « chaque question seule »** : elle ne dit pas son travail. Source : `alerte-porteur-menage-backend.md`, partie 8, « une marque à elle », dans la même migration si c'est décidé avant, une autre sinon, « trois tests de plus ». Correction, à ajouter : « … et un peu de construction en plus, moindre si elle se fait avec la première alerte. » Si vous jugez que cela lie les deux questions, écrivez seulement « et un peu de construction ».
- **En-têtes** : « Alerte refus » et « Bientôt vide » font 12 caractères. Les guillemets du brouillon ne doivent pas entrer dans l'en-tête.
- **Libellé « Non, le coup d'œil seul »** : 5 mots si « d'œil » compte pour un, 6 sinon. Correction sûre : « Non, coup d'œil seul ».

## 3. Ce qui est fidèle

- **Quand l'alerte part** : « qu'en redémarrant » tient. `importerAuDemarrage` n'a qu'un appel, dans `principal.ts` ligne 169. « Une fois par jour au plus » suit la marque proposée (D-185 point 6).
- **Les trois limites dues** par D-185 point 6 sont là : au démarrage, une fois ; le silence ne prouve rien ; le lot provisoire.
- **Le coup d'œil** (ligne 9) suit D-185 point 5 et le brouillon du point 7, branche « code d'erreur » comprise. « Vous pouvez revenir dessus » respecte le statut « par délégation, renversable ».
- **L'ordre de D-185 point 7** tient : la demande, puis le QCM après « lu ». La demande et l'explication de l'alerte partent dans un même message. Lecture raisonnable ; la lettre de D-185 les présentait comme deux temps.
- **« Les premiers nouveaux textes ne l'attendront pas »** : D-185 point 6, « Le lot du jour 32 n'attend pas l'alerte ».
- **Les deux textes d'alerte** sont ceux d'UX, mot pour mot, apostrophes typographiques comprises.
- **La seconde alerte** : D-126, « Ne décide pas », renvoie la question au porteur, et D-185 point 6 la joint à la première. « Dans Chrome dès la mise à jour du serveur, sur iPhone avec la prochaine version » est fidèle au rapport de Front-end.
- **Règles d'un message au porteur** : aucun code de décision ni sigle dans le corps, renvois à la fin, « vous » pour lui, « tu » dans les seuls textes du jeu.
- **QCM** : recommandée en premier aux deux questions.
- **Vocabulaire** : « textes », « nettoyage » (mot du porteur, D-126 point 8 a), « coup d'œil » ; rien ne glisse.
- **Lignes rouges (§9)** : aucune touchée. Le message ne va qu'au compte du porteur, sans motif ni valeur.

## 4. Hors sources

- **Hypothèses raisonnables, à laisser** :
  - « le plus souvent juste après une mise en ligne » ;
  - « chaque semaine, avec peu d'avance » (D-197 point 1 parle d'un « allez-y » chaque semaine ; le rythme n'est posé que vers le 15 janvier, D-197 point 5) ;
  - « le jour où cela arrive », le rythme d'un seul message proposé par UX ; le code écrit la ligne chaque jour.
- **Non dit, signalé par UX (doute 2)** : l'alerte de refus partirait au démarrage, sans plage horaire, donc possiblement la nuit. Celle du nettoyage part de 9h à 17h30. « Le même chemin » peut le faire oublier. Pas un écart à une décision. Phrase possible dans « Ses limites » : « Elle peut arriver à toute heure. »
- **Recommandation de Q2** : aucune source ne recommande « non ». C'est le choix d'UX, contre le cadrage du brief (son doute 1). Si l'orchestrateur ne le partage pas, le désaccord doit être nommé et attribué (règle des synthèses).

## 5. Décisions antérieures touchées

- Aucune n'est modifiée par le message lui-même.
- Un « oui » à Q1 étendrait D-125 point 2 et la liste fermée (P-05, D-014). Un « oui » à Q2 aussi. Voir E2 : c'est à dire dans le corps.

## 6. Limites de cette relecture

- Lus : le livrable, les trois rapports, le code cité, D-125, D-126 (point 8 et « Ne décide pas »), D-185, D-189, D-190, D-197, D-194 point 5, la partie 8 du plan de Back-end du ménage.
- Pas lus en entier : `docs/decisions.md`, `docs/projet.md`, `docs/vision.md`.
- Pas relus dans leur texte : D-014, D-052 point 3, D-140 point 1, D-163, D-166 point 3. Je les connais par les citations de D-185 et D-197.
- L'état réel du réglage chez l'hébergeur et l'absence d'essai ne sont pas vérifiables par moi.
- À tester avec le porteur : comprend-il, après lecture, que l'alerte ne remplace pas le coup d'œil ?
