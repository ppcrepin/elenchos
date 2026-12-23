<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : l'entrée D-115

Livrable relu : `(scratchpad de la session) journal-d115-v2.md`

## VERDICT

**OK avec corrections.** L'entrée est fidèle à ses sources sur presque tous les points vérifiés. Quatre défauts de fond sont à corriger avant de l'inscrire (corrections 1 à 4), et la partie « À dire au porteur après coup » est à refaire (correction 12), puis à faire relire par UX comme prévu.

## NOTE DE CLARTÉ

- **L'entrée : 6/10.** Elle est bien rangée et dit ce qu'on perd, mais elle est très longue. Un agent neuf bute sur « lot A », « bloc A », « N13 », « E3 », « P-32 », et ne voit pas ce qui est construit.
- **Le message au porteur : 5/10.** Dix-huit lignes de même poids. Celle qui touche aux opinions de ses proches est l'avant-dernière. Rien ne dit ce qui est déjà sur son téléphone.

## 1. Exactitude

Seize points vérifiés contre leurs sources : 2, 3, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, plus le 24 et les points A, B, C. Les citations mot pour mot sont justes : la phrase de Juridique au point 23, la ligne des invitations, les deux lignes du joueur sans compte, les cinq lignes de l'écran du point 18. Les mesures aussi : 871/583, 556 et 328/583, 297, 495/531, 309/647, 21 et 50 px.

Divergences :

- **Point 12, la marque.** D'après `rapports/lot7-quitter-serveur-construit.md` (l. 16 et 19), la marque est posée à chaque départ, même si le joueur garde un autre cercle.
  - L'entrée écrit « le prochain départ qui le laisse sans cercle la repose », ce qui laisse croire le contraire.
  - Un joueur qui garde un autre cercle porterait donc la marque tout en étant dans un cercle.
  - La phrase promise aux joueurs, « Elle part dès que tu es de nouveau dans un cercle. », serait alors fausse pour lui.
  - Je l'ai lu dans le rapport du lot 7, pas dans `quitter.ts`.
- **Point 12, « le joueur n'en voit rien ».** Inexact : il la lit dans le fichier d'« Emporter mes données » (point 13 ; revue du lot 7, question 4).
- **Point 2.** L'entrée dit « Juridique a confirmé la forme mesurée ». Le fichier des mots (10.5) ajoute : « Il ne l'a pas vue dessinée. Condition : Juridique confirme cette forme, dessinée, avant que le lot 7 la construise. » Cette condition manque.
- **Point 15.** Le « Pourquoi » laisse croire que le rapprochement disparaît. Juridique dit le contraire : `accord_invitant_le` et `expire_le` laissent une fenêtre de sept jours, « on réduit le risque, on ne le supprime pas » (`rapports/quitter-lien-cascades-juridique.md`, constat 4).
- **Points 14 et 15 ensemble.** Le journal des départs garde le joueur, le cercle et la date pendant quatre semaines environ. Pendant ce temps, il dit en clair ce que le point 15 veut rendre illisible. Les deux avis de Juridique ne se citent pas l'un l'autre, et l'entrée non plus.
- **Point 24.** La revue du lot 4 (question 7) dit les cinq lectures « à confirmer par Game design et UX ».
  - L'entrée les « retient » alors que la confirmation de Game design est « à venir ». Le rapport `lot4-lectures-game-design.md` n'existe pas encore dans le dossier.
  - UX n'est pas nommé.
  - Le seul appui cité, une revue de code, ne vaut pas confirmation.
- **Point 16.** UX recommandait de n'afficher la ligne des invitations que s'il reste une invitation utilisable (`rapports/lot-m-apres-revues-23-decembre.md`, partie 1). L'orchestrateur a choisi « toujours ». Ce désaccord n'est pas nommé.
- **Point 13.** « Lève le constat 3 » est trop tôt : il ne sera levé que quand les mots seront dans `emporter.ts`.
- **Point 22.** Une conséquence dite par Game design manque : « pendant quelques heures, Le Cercle n'est plus le même pour tous, pour les seuls titres ».

## 2. Décisions modifiées, et partage avec le porteur

Les modifications de D-011, D-014 et D-112 sont dites. Trois remarques sur le partage :

- **L'Original et Le Pont, effacés au départ d'un cercle.** C'est construit (rapport du lot 7, l. 33 et 49).
  - La revue du lot 7 range « l'effacement des tempéraments », sans distinction, parmi ce qui revient au porteur.
  - L'entrée ne met en attente que Le Mesuré et Le Tranché (point C). Elle inscrit par délégation la ligne « … part avec ce cercle » (point 16), sans dire pourquoi cet effacement-là n'attend pas.
  - Je n'ai trouvé aucune décision qui le couvre, par une recherche ciblée dans `decisions.md`, `produit.md` et `projet.md`.
  - Deux issues : l'ajouter au point C, ou écrire la lecture qui le justifie. Je recommande la première : elle coûte une demi-phrase dans un message qui part de toute façon.
- **Point 23, le curseur d'un proche.** La délégation se défend : rien ne change, Juridique et Game design sont d'accord, le retour est offert.
  - Mais l'entrée écrit « Aucune décision n'est modifiée » sans nommer le « jamais » de la maquette 2.7c (D-014 : « les réponses que Marie n'avait pas à deviner »).
  - Juridique le cite pourtant comme ce que les proches apprennent en plus.
  - Il faut le dire, et placer cette ligne en tête du message.
- **Points A, B, C.** Ils restent bien au porteur. Deux flous à lever :
  - « avec le droit de s'y opposer » décrit un accord par défaut. Or D-102 point 3 dit « posés au porteur, sans exception », et l'entrée dit elle-même qu'on attend sa réponse.
  - « à défaut, leur chemin est neutralisé » ne dit pas ce qui est neutralisable. La réponse A du point B est inséparable de « Quitter » (`ON DELETE SET NULL`). « Quitter un cercle » ne peut donc pas être mis en ligne avant la réponse à B.
- **Un point en attente pourrait-il être décidé ?** Seul C s'y prête : la donnée est dérivée et se recalcule. Comme il part dans le même message que A et B, le garder en attente ne coûte rien. Je ne le déplacerais pas.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler.
- Point 23 : rien ne sort du cercle, et la première condition empêche toute mise en scène.
- Points 6 et 17 : pas de total, pas de nombre.

## 5. Sur-promesses

- **Point 18, la ligne de la reprise.** Personne n'a vérifié que le serveur reprend les réponses (fichier des mots, 17.2). Juridique l'affirme sans avoir lu ce code. L'entrée la garde par défaut, « sinon elle tombe ». Il faut l'inverse : elle n'entre qu'une fois le test passé.
- **Point 14, le journal des départs.** La condition est bien dite. Il manque deux choses :
  - `docs/etape-6/donnees.md` (P-32 élargi) et `jeu/src/base/carte.ts` dans « À aligner » : c'est une donnée nouvelle ;
  - une question à poser à Juridique : le fichier d'« Emporter mes données » doit-il contenir les lignes de ce journal (droit d'accès) ? Le fichier des mots (17.7) note déjà que le journal « n'est pas dit en propre dans la page ».
- **Point 12, la marque.** Voir le contrôle 1 : la troisième phrase n'est vraie que si la marque n'existe jamais chez un joueur qui a un cercle.
- **Le message au porteur.** Tout est au présent. Or les points 2, 3, 6, 12, 14, 15, 17, 18, 19, 21 et 22 sont à construire ou à corriger, d'après l'entrée elle-même. Il lira « l'invité voit… » et ne le trouvera pas.

## 6. Clarté pour un lecteur neuf

- **L'entrée.**
  - Il manque une ligne sur l'état de construction.
  - Les mots repris du fichier, partie 17, sont pour beaucoup « nouveau, à relire ». L'entrée les fige mot pour mot. Il faut dire qu'elle fixe les choix, pas la lettre.
- **Le message.**
  - La ligne des cercles de moins de trois ne donne ni l'ancienne phrase ni ce qu'on perd. Le message de ce soir renvoyait pourtant à elle.
  - « qu'une fois que chacun les a vus annoncés » se lit « quand tout le cercle les a vus ». La règle vaut joueur par joueur.
  - « une surprise ne dit plus « Tu pensais à un ancien membre » » : le porteur n'a jamais vu cette ligne.
  - « une page qui défile pour ce seul texte » n'est pas l'autre voie de l'entrée, qui est « un écran par partie, qui défile ». Le coût, une trentaine d'écrans, n'est pas dit.
  - Les choix invisibles (points 10 à 15 et 20) ne sont pas dits du tout. D-102 point 1 veut que chaque choix soit dit. Une ligne de clôture suffit, sur le modèle de D-109 point 4.

## 7. Format

Rien à signaler pour l'entrée. Pour les points A, B, C : un message, puis un QCM par point (règle des QCM de `CLAUDE.md`, D-082).

## 8. Niveau d'exigence, circuit

- Le point 9 touche la raison de répondre dans un cercle incomplet, donc la boucle. Les sources citées sont UX et l'orchestrateur. Game design n'a pas été consulté. La perte est dite, c'est renversable : à signaler, pas bloquant.
- Le point 24 est inscrit avant l'avis des deux spécialistes que la revue nommait.
- L'écran du point 18 n'a été vu ni par Juridique, ni par Cohérence, ni par moi comme livrable. L'entrée le dit pour Juridique seulement.

## CORRECTIONS PROPOSÉES

**1. Point 12.** Remplacer les deux premières puces et la « Lecture de l'équipe » par :

> - Pourquoi : elle ne sert qu'à choisir les mots quand il n'a plus aucun cercle (`etat.ts`, l. 72). C'est de la minimisation (Juridique : recommandé, non bloquant).
> - Aujourd'hui, le lot 7 la pose à chaque départ, même si le joueur garde un autre cercle. Elle ne doit plus être posée que par un départ qui le laisse sans cercle. Sinon la troisième phrase ci-dessous est fausse pour lui. À confirmer par Back-end et Juridique.
> - Lecture de l'équipe : ce retrait ne relève pas de D-102 point 3. La marque est technique, le joueur ne la lit que dans son fichier d'« Emporter mes données », et elle revient au départ suivant qui le laisse sans cercle.

**2. Point C.** Changer le titre et ajouter une puce :

> - **C. Les tempéraments effacés au départ.** Le Mesuré et Le Tranché, au départ du dernier cercle (`4be8231`). L'Original et Le Pont du cercle quitté, à chaque départ, par cascade.
>   - Pour L'Original et Le Pont : ils se calculent dans le cercle (règle 13) et ne peuvent pas y survivre. Mais la revue du lot 7 range tout « effacement des tempéraments » sous D-102 point 3, et aucune décision ne le couvre. Ils sont dits au porteur dans la même question.

Au point 16, remplacer la phrase sur le point C par : « Les quatre lignes des tempéraments ne sont vraies que si le point C est retenu. »

**3. Point 24.** Remplacer le titre et le « Pourquoi » :

> 24. **Les cinq lectures du contrat du lot 4 sont retenues, sous réserve de la confirmation de Game design et d'UX.**
>     - Pourquoi : la revue de code les juge bonnes et les dit « à confirmer par Game design et UX ». Game design est saisi (`rapports/lot4-lectures-game-design.md`, à venir). UX reste à saisir. Si l'un des deux s'y oppose, la lecture en cause sort de cette entrée.

**4. En attente du porteur, chapeau.** Remplacer par :

> Ces trois points sont construits. Aucun n'est mis en ligne avant sa réponse. A et C peuvent être coupés seuls. B ne le peut pas : la réponse A est ce que fait la base quand on quitte. « Quitter un cercle » attend donc la réponse à B. Ils partent dans un seul message, suivi d'un QCM par point quand il a dit qu'il a lu (D-082).

**5. Point 18, ligne de la reprise.** Remplacer par :

> - La ligne de la reprise n'entre dans l'écran qu'une fois vérifié, par le test que demande Juridique, que le serveur reprend ces réponses avec un nouveau lien. Personne ne l'a vérifié. Elle tombe aussi le jour où les textes d'entrée changent d'un cercle à l'autre (D-065 point 2).

**6. Point 23, dernière puce.** Remplacer « Aucune décision n'est modifiée ; » par :

> Aucune décision n'est modifiée dans sa lettre. Le « jamais » de la maquette 2.7c (D-014 : « les réponses que Marie n'avait pas à deviner »), déjà assoupli par D-025 dès cinq membres, l'est ici par déduction : c'est pourquoi la ligne est dite au porteur en premier.

**7. Point 2.** Après « Juridique a confirmé la forme mesurée : ses huit conditions sont tenues. », ajouter :

> Il ne l'a pas vue dessinée : il la confirme, dessinée, avant que le lot 7 la construise. La mesure avec un nom de 30 signes et une adresse de 40 est faite dans Chrome ; elle reste à refaire sur le simulateur.

Retirer en échange « la mesure refaite avec un nom de 30 signes et une adresse de 40 » de la liste des quatre précisions.

**8. Point 15, « Pourquoi ».** Ajouter :

> Limite dite par Juridique : deux autres dates du lien laissent une fenêtre de sept jours. On réduit le risque, on ne le supprime pas. Et tant que le journal des départs (point 14) n'est pas vidé, soit quatre semaines environ, il dit en clair qui a quitté quoi.

**9. Point 16.** Après « toujours affichée, après les tempéraments. » :

> Désaccord nommé : UX recommandait de ne l'afficher que s'il reste une invitation utilisable, ce qui demande un champ du serveur. L'orchestrateur l'affiche toujours.

**10. Détails.**
- Point 13 : « Lève le constat 3 » devient « Permet de lever le constat 3, une fois ces mots dans `emporter.ts` ».
- Point 22, après « Les tempéraments, qui ne sont pas annoncés, restent. » : « Pendant quelques heures, Le Cercle n'est donc pas le même pour tous, pour les seuls titres. »
- Point 14, ajouter une puce : « À demander à Juridique : le fichier d'« Emporter mes données » doit-il contenir les lignes de ce journal ? »
- « À aligner », ajouter :
  - `docs/etape-6/donnees.md` (P-32) et `jeu/src/base/carte.ts` ;
  - `docs/etape-6/sortie/juridique.md`, partie 2.1 ;
  - `docs/etape-6/pas-a-pas-etape1.md`, l. 330 (« Aide ») ;
  - `jeu/tests/navigateur/reglages.test.ts`, l. 379.

**11. En-tête « Source ».** Ajouter deux phrases :

> Cette entrée fixe les choix, pas la lettre : les mots marqués « nouveau, à relire » dans le fichier passent par le circuit avant d'être construits. État au 23 décembre : sont construits les points 4, 5, 7, 8 et 9 ; les autres sont à construire ou à corriger.

L'état est repris de ce que disent les points eux-mêmes. À vérifier par l'orchestrateur.

**12. « À dire au porteur après coup ».** Texte de remplacement, à faire relire par UX. La phrase entre crochets est à compléter par l'orchestrateur, seul à savoir ce qui est en ligne.

> Voici ce que l'équipe a choisi ces deux jours, comme vous l'avez demandé. Tout peut être défait : il suffit de le dire. [Ce qui est déjà sur votre téléphone : … Le reste arrive avec le jeu entier.]
>
> **À lire en premier**
> - Le portrait d'un proche bouge un peu après chaque révélation de 18h. Un proche très attentif, qui compare d'un soir à l'autre, peut deviner de quel côté a penché une réponse qu'on ne lui a pas montrée, et le sens de sa raison. On ne peut pas l'empêcher sans vider le portrait des proches pendant deux mois environ. On le dira aux joueurs dans le texte des droits. Vous pouvez demander qu'on revienne dessus.
> - Dans un cercle de moins de trois joueurs, l'écran de réponse disait : « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. » Il dit maintenant : « Il faut trois joueurs pour deviner. » C'est plus court, et c'est la phrase des autres écrans. Ce qu'on perd : il ne dit plus que répondre servira dès que vous serez trois.
>
> **Aujourd'hui**
> - Pour répondre, le bouton dit « Donner mon avis ». On revient au texte par « Relire le texte ».
> - Le compte à rebours dit l'heure : « Révélation à 18h, dans 2 h 15 ».
> - Quand un cercle dort, l'écran de réponse dit « Rien à deviner aujourd'hui. »
>
> **Plus rien ne défile**
> - Une liste longue se tourne par pages, avec « Plus anciennes › » ou « Suivant › », et « ← Retour ». Sur un petit téléphone, les curseurs d'un proche aussi.
> - Dans Le Cercle, les barres « Où chacun se place » ont leur propre écran.
> - Les Réglages tiennent sur deux écrans. Le second, « Tes données », regroupe ce qui touche aux données.
> - Le texte des droits s'ouvre sur un sommaire, puis se lit en écrans courts : une trentaine en tout. Si vous préférez que chaque partie défile, pour ce seul texte, dites-le.
>
> **Les titres et le portrait**
> - Le dimanche, vous ne voyez les nouveaux titres sous les visages qu'après les avoir vus annoncés à 18h, ou le lundi à 18h au plus tard. La semaine qui vient de finir entre en même temps dans les titres passés.
> - Une semaine où un jour n'a pas de texte, Le Fidèle va à qui a répondu à tous les textes de la semaine.
> - Le Pont se décrit maintenant « Souvent neutre quand le cercle se partage. ». « Au centre » aurait pu se lire « centriste ».
> - Sur les barres du cercle, votre curseur est celui que voit le cercle. Il peut y rester flou un jour ou deux de plus que dans votre portrait.
>
> **Quand quelqu'un quitte un cercle**
> - Avant de partir, on lit aussi ce qui part : les tempéraments de ce cercle, et les invitations envoyées pour lui.
> - Si celui qui a invité part pendant le défi de son invité, l'invité voit « Ce lien ne marche plus », avec de quoi effacer ses réponses. L'écran ne dit pas pourquoi.
> - Dans les titres passés, plusieurs départs s'écrivent « plusieurs anciens membres », jamais un nombre.
> - L'écran d'un proche ne rappelle plus un pari fait sur quelqu'un qui est parti.
>
> Le reste ne se voit pas à l'écran : des précisions de règles, et des protections de données. Trois questions sur « Quitter un cercle » vous arrivent à part.

Pour raccourcir encore, deux lignes peuvent partir sans perte pour lui : celle du pari sur quelqu'un qui est parti, et celle du curseur flou sur les barres. La ligne de la carte « Tes tempéraments… partent » suppose la correction 2.

## CE QUI EST CORRECT (ne pas retoucher)

- La structure par point : pourquoi, ce qu'on perd, décision touchée, source.
- Les points 1, 5, 9, 10, 17, 19, 20 et 21, fidèles mot pour mot à leurs sources.
- Le point 13 : la correction de la parenthèse de Juridique est juste et bien motivée.
- Le point 23 : la phrase, les deux conditions, le refus des faux remèdes.
- Le choix de mettre A et B en attente, et le désaccord sur C tranché du côté prudent.
- Les lignes conditionnelles « si … n'est pas construit, la phrase tombe » aux points 12 et 14.
- Le paragraphe « Ne décide pas ».

## Décisions antérieures touchées

Aucune par ce rapport. Il demande de nommer, dans l'entrée, le « jamais » de la maquette 2.7c (D-014, D-025) et de préciser la lecture de D-102 point 3 pour L'Original et Le Pont.

## Limites et doutes

- **Ce que j'ai lu de `docs/decisions.md`** : D-102 à D-114 en entier, des extraits de D-010, D-011, D-025, D-045, D-052, D-066, D-067, D-069 et D-082.
- **Ce que j'ai lu de `docs/projet.md`** : les §9 et §10 seulement. Je n'ai pas lu `docs/vision.md`.
- **Points non vérifiés contre leur rapport** : 1, 4, 6, 7, 8, et 11 en partie (lectures E et F vues, pas C). Je n'ai pas ouvert l'audit du défilement, ni les deux rapports sur les titres d'un cercle quitté.
- **Le défaut de la marque (correction 1)** vient du rapport du lot 7, pas du code de `quitter.ts`.
- **L'absence de décision sur L'Original et Le Pont** repose sur une recherche ciblée, pas sur une lecture complète du journal. Cohérence peut le confirmer.
- **L'état de construction de chaque point** : je ne sais pas ce qui est en ligne.
- **À essayer avec de vraies personnes** :
  - dans un cercle de deux, « Il faut trois joueurs pour deviner. » donne-t-il encore envie de répondre ?
  - le porteur lit-il le message jusqu'au bout sur son téléphone ?
