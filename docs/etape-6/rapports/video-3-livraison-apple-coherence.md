<!-- Rapport de Cohérence (partie Apple de la livraison de la version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : la livraison, partie Apple (Cohérence)

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est modifiée sans que ce soit dit, et aucune ligne rouge n'est touchée. Trois réserves sont à lever avant l'envoi de la partie Apple (écarts 1 à 3). Les autres sont des précisions.

## Réponses aux quatre questions

- **Un « Allez-y » par QCM peut-il valoir « allez-y » écrit du jour ?** Oui. D-075 demande un « allez-y » écrit, le jour même, sans fixer sa forme. D-082 point 1 en inscrit un « donné par QCM », dans une entrée « Décidé ». L'option nomme les deux gestes (« mettre en ligne […] et relancer l'envoi ») et vient après un message qui les explique. La note dit presque tout ce qu'elle couvre ; il lui manque quatre précisions (écart 3).
- **D-087 est-elle fidèle ?** Les deux mots sont cités tels quels. Mais l'ordre des faits qu'elle raconte ne colle pas avec les traces du dépôt (écart 1). Elle range aussi des lectures de l'équipe sous une entrée « Décidé » (écart 4). Son numéro et sa place ne posent pas de problème (écart 5).
- **La partie Apple du message dit-elle vrai, et tient-elle D-082 ?** Oui pour l'essentiel. Aucun code dans le corps, renvois à la fin, phrases courtes. Le plan B est présenté honnêtement : « personne ne l'a encore essayé », et l'option 2 dit qu'il peut ne pas suffire. Reste que le message, tel qu'écrit, n'est plus celui qui partira (écart 2), plus trois formulations (écart 6).
- **Le « Quand » du plan B et le point de 1.15 contredisent-ils quelque chose ?** Aucune décision. Chacun laisse une contradiction dans son propre fichier (écarts 7 et 8).

## Ce qui tient, vérifié

- **Mes dix corrections de la partie vidéo sont faites** : questions 1 et 2, message, parties 1, 4 et 5, D-086 (points 1, 2, 3 et 5).
- **D-054 et D-075.** La note prévoit une version déjà sur `main`, une avance rapide, un « allez-y » du jour, une seule mise en ligne et un seul envoi. Le journal local des poussées ne montre que deux poussées sur `mise-en-ligne` : d3215ef (11h24 à Paris) et c594911 (16h47). Rien depuis.
- **D-043.** La règle des heures est suspendue (D-075 point 2, confirmé par D-083 point 2). Le workflow porte `REGLE_DES_HEURES: suspendue`.
- **D-063.** Aucune dépense : plan B à 0 €, machines gratuites.
- **D-076.** Le filtre masque les adresses, ce qui va dans le sens du point 4. Le nom du porteur n'est pas secret par décision (point 3, mentions légales) : le masquer est une prudence de l'équipe.
- **D-083.** Aucun proche n'est encore dans TestFlight : aucune révélation à protéger ce soir.
- **Rapport sur la signature.** La partie 6 cite mot pour mot « préparez le plan B plutôt que d'enchaîner les essais ». La note tient « un seul essai de lecture du refus, puis le plan B ».
- **Partie 6 contre le workflow.** 60 et 80 lignes prises à la fin, coupe à 1 200 signes, adresses masquées avant le nom, nom donné à perl seul, repli sur l'affichage étroit si le nom n'est pas lu : conforme à l'étape « Envoi à App Store Connect » et à l'en-tête (lignes 30 à 33).

## Écarts

**1. D-087 : l'ordre des faits ne colle pas avec les traces du dépôt. À vérifier avant tout.**
- Livrable, D-087 : « Donné le 22 décembre, vers 16h45 […]. Le porteur, après le compte rendu de l'essai à blanc (60 contrôles « juste », aucun écart), mot pour mot : « Allez y ». » Point 1 : il couvrait l'avance de `mise-en-ligne` de d3215ef à c594911.
- Traces (`.git/logs/refs/remotes/origin/`) : c594911 arrive sur `main` à 16h40, sur `mise-en-ligne` à 16h47. Avant, `mise-en-ligne` n'a porté que d3215ef.
- Le workflow ne tourne que depuis `mise-en-ligne` (tâche « garde »). Un essai à blanc d'avant 16h47 a donc tourné sur d3215ef.
- Or les contrôles de signature datent d'après le premier refus (1.15 : « depuis le 22 décembre 2026 »). Le compte de 60 est celui que la partie 6 donne pour l'exécution sur c594911. Mon propre décompte du workflow actuel tombe vers 60, contrôles de signature compris. C'est une estimation : je ne connais pas le nombre de bibliothèques embarquées.
- Deux lectures possibles, que je ne peux pas départager sans la conversation :
  - (a) l'essai à blanc cité a tourné sur c594911, donc après la poussée de 16h47. La poussée aurait alors précédé l'« Allez y », qui ne couvrirait que l'envoi. C'est un écart à D-075 et D-054 (« jamais sans l'allez-y écrit »), à dire au porteur ; le rapport sur la signature disait « passage à blanc compris ».
  - (b) l'« Allez y » précède bien la poussée, et le compte rendu cité est mal décrit ou mal placé.
- Correction : relire la conversation, puis écrire dans D-087 la question exacte à laquelle « Allez y » répondait, la version de l'essai à blanc, et l'heure de la poussée (16h47). Si (a) est vrai, ajouter : « la poussée de c594911 a précédé cet "Allez y" ; écart à D-075, dit au porteur le [date] ».
- Même correction en partie 6, ligne « Les faits ».

**2. Le message de la partie 2 n'est plus celui qui partira.**
- Livrable, paragraphe « Envoi en deux temps », ajouté pendant ma relecture : la partie vidéo est partie seule, avec « je vous poserai deux questions ». La partie Apple et la question 3 partiront après.
- Contradiction interne : le message écrit finit par « je vous poserai trois questions, sur la promesse, sur une éventuelle seconde version de la vidéo, et sur l'envoi à Apple ». Le titre de la partie 3 dit un seul QCM.
- Source : D-082 point 2 (le message part seul, le QCM suit quand le porteur a lu).
- Correction : écrire le second message tel qu'il partira.
  - Titre : « L'envoi à Apple ».
  - Fin : « Dites-moi quand vous avez lu : je vous poserai une question. »
  - Renvois : D-054, D-063, D-075, D-082, D-087 et le plan B.
  - « Tout à l'heure » devient « hier » s'il part le 23.
- La note parle de « la réponse 1 de la question 3 ». Si la question est posée seule, écrire « la réponse "Allez-y : lire le refus" ».

**3. La note sous la question 3 : quatre précisions manquent.**
- Livrable : « `mise-en-ligne` avance en avance rapide de c594911 à la version de `main` relue, puis un envoi est lancé. »
- (a) **La version n'est pas nommée.** D-082 cite d3215ef, D-087 cite c594911. `main` avance à chaque commit. L'option promet « documents, outils de la vidéo et ce changement ; le jeu est le même ». Correction : « à la version de `main` relue par le Front-end et Cohérence, dont l'empreinte est fixée avant de poser la question et inscrite au journal avec la réponse ; avant la poussée, on vérifie que rien d'autre n'a changé depuis c594911 ». Je n'ai pas pu vérifier ce diff.
- (b) **« Un seul envoi » vaut une exécution, avec ses deux tentatives** (l'export, puis altool). Le rapport sur la signature demandait de le « dire au porteur en une phrase ». Le message ne le dit pas. Correction : l'écrire dans la note, et ajouter au message « par deux chemins » après « l'envoi ».
- (c) **La réponse 2 ne vaut « allez-y » pour rien.** Le plan B demande les siens, deux d'après le guide (1.11 bis.10). À écrire.
- (d) **Si Apple accepte cette fois**, la fabrication arrive dans TestFlight : c'est couvert, mais la note ne le dit pas. Une ligne suffit.
- Sources : D-075 point 2, D-054, D-082 point 1, D-087 point 3.

**4. D-087 range des lectures de l'équipe sous « Décidé ».**
- Livrable : points 1 (« Ce qu'il couvrait ») et 3 (« Ce qu'il ne couvre pas »). Le porteur a dit deux mots.
- Source : en-tête du journal (D-nnn est une décision du porteur). Même correction que pour D-086 point 5 dans ma première passe.
- Correction :
  - Point 1 : « Lecture de l'équipe, d'après la question posée : […] ».
  - Point 2 : ajouter « la relance après l'annulation est une lecture de l'orchestrateur (le premier essai n'avait rien fabriqué), dite au porteur dans le message de livraison ».
  - Point 3 : « Lecture de l'équipe, restrictive ».
- Point 1 dit aussi « un lot de textes d'essai [changeait] pour le serveur ». Je n'ai pas pu le vérifier.

**5. D-087 : numéro et place, sans problème ; D-086, une trace manque.**
- D-087 est numérotée à l'inscription, et son titre le dit (« inscrit après coup »). Elle ne recoupe ni D-085 ni D-086. La règle « la plus récente l'emporte » ne joue donc pas.
- Conseil : écrire en tête « Par sa date, cette entrée se place entre D-084 et D-085 ».
- D-086 a été réécrite sur place (points 1, 2, 3 et 5 ; la durée passe de 60,80 à 61,20 s), sans note.
- Source : en-tête du journal (« une décision ne se modifie que par une nouvelle entrée »). Précédents : D-077, D-078, D-079, qui portent une ligne datée.
- Correction : ajouter sous D-086 « *Points 1, 2, 3 et 5 reformulés le 22 décembre 2026, avant l'envoi du message (`rapports/video-3-livraison-coherence.md`, écarts 1 et 9) : le choix du porteur ne change pas ; la durée passe de 60,80 à 61,20 s.* »

**6. Message, partie Apple : trois formulations.**
- **« Rien ne change dans le jeu ni sur le serveur. »** La partie 6 dit : « L'hébergeur réinstallera le même serveur. » Le serveur est donc réinstallé, à l'identique. Correction : « Le jeu ne change pas ; le serveur est réinstallé à l'identique. »
- **« Selon ce message, il faudra peut-être passer au plan B »** : « ce message » peut se lire comme le message que le porteur a sous les yeux (D-082 : lisible sans connaître le projet). Correction : « Selon ce que dira Apple, […] ». Même remarque pour « Je propose de lire d'abord ce message » : « le message d'Apple ».
- **« Cela prend environ 45 minutes »** : le guide dit 45 minutes, puis 5 plus tard. La partie 6 dit « 45 à 55 minutes ». Correction dans les deux : « environ 45 minutes, puis 5 plus tard ».
- Partie 6 : « rien n'y est écrit du nom du titulaire » affirme plus que ce qui est établi (essai sur des lignes inventées seulement ; limite 2 du Vérificateur). Correction : « le filtre est fait pour que rien n'y soit écrit du nom ».
- Question 1, option 2 : « la vidéo repasse à 66 secondes ». Aucune version de 66 s n'a été rendue. Écrire « passe à 66 secondes ».

**7. Plan B, paragraphe « Quand » : la dernière phrase contredit le second cas.**
- Livrable : « […] ou si Apple refuse la signature qu'il gère lui-même, alors que la clé est là […]. Si Apple donne l'accès d'ici là, ne faites rien de cette page. »
- Dans le second cas, l'accès est déjà donné. La phrase dirait alors de ne rien faire.
- Correction : « Dans le premier cas, si Apple donne l'accès d'ici là, ne faites rien de cette page. »
- Le reste du guide parle encore du seul premier cas :
  - « Ce que ça change. Sans la clé de fabrication, Apple ne signe pas l'application à notre place. »
  - le titre « 1.11 bis : si Apple ne donne pas l'accès » ;
  - l'en-tête (« remplacent 1.11 et la partie 2 »).
- Correction : une phrase après « Quand » : « Dans le second cas, la partie 2 est déjà faite : le coffre existe, passez 1.11 bis.8, et `APPLE_ID_EQUIPE` est déjà là. »
- Les gestes eux-mêmes tiennent : 1.11 bis.8 et 1.11 bis.9 prévoient déjà ce cas.
- Aucune décision touchée. Le second cas est conforme à 1.15, à l'en-tête du workflow et au rapport sur la signature.
- L'en-tête du guide cite ma relecture du 22 décembre : y ajouter que « Quand » a été modifié depuis.

**8. `DECISIONS-TECHNIQUES.md` 1.15 : le point ajouté contredit une ligne voisine.**
- Livrable, point ajouté : « si l'envoi échoue, la fabrication affiche les lignes d'erreur du journal de l'export, du journal détaillé d'Apple et d'altool. »
- Même section, ligne 268 : « le journal ne montre que des verdicts ».
- Correction, ligne 268 : « le journal ne montre que des verdicts et, en cas d'échec, des lignes d'erreur, masquées à l'envoi (plus bas) ». L'en-tête du workflow le dit déjà ainsi.
- Précision : pour altool, le workflow affiche tout ce qu'il a écrit (les 80 dernières lignes), pas seulement ses lignes d'erreur. La partie 6 le dit bien ; 1.15 non.
- Déjà là avant ce changement, même section : « un seul essai d'envoi par lancement », alors qu'un lancement fait deux tentatives depuis le second essai par altool. À écrire : « une seule exécution, deux tentatives au plus ».

**9. Le modèle de cette relecture n'est pas celui que nomme D-071.**
- Source : D-071 (« Toutes les relectures et vérifications passent sur le modèle de relecture »). Des passes ont déjà été déclarées nulles pour un écart de modèle (`rapports/ecart-modeles-22-decembre.md`).
- Fait : cette passe tourne sur le modèle de relecture. Je l'avais signalé dans ma première passe (limite 5), le Vérificateur aussi (limite 9). Rien n'est au journal.
- Correction : une ligne au journal qui dit si 5.2 vaut pour D-071 (c'est son esprit, pas sa lettre). C'est à l'orchestrateur de la proposer, et au porteur de la ratifier si elle modifie D-071.

## Décisions antérieures touchées

- **D-075 point 2 et D-054** : tenues par la note, sous réserve des écarts 1 et 3.
- **D-082 point 1** : sert de précédent, sans être étendue.
- **D-082 point 2** : tenue, sauf écarts 2 et 6.
- **D-086** : réécrite sans trace (écart 5).
- **D-071** : lettre non tenue (écart 9).
- **D-043, D-063, D-076, D-083, D-085** : non touchées.

## Limites et doutes

1. **Je n'ai pas la conversation avec le porteur.** Je ne peux vérifier ni les mots « Allez y », ni leur heure, ni la question à laquelle ils répondaient. L'écart 1 repose sur le journal local des poussées et sur mon décompte des contrôles. L'horloge de ce journal est celle de la machine ; l'ordre et l'écart de 7 minutes entre `main` et `mise-en-ligne` sont sûrs, l'heure exacte moins.
2. **Je n'ai rien exécuté.** Je n'ai vu ni le diff depuis c594911 ni les journaux des deux exécutions. « Rien ne change dans le jeu » et « 60 contrôles » sont repris du document.
3. **Je n'ai pas jugé le filtre.** C'est le terrain du Front-end et du Vérificateur. J'ai seulement comparé ce que la partie 6 en dit à ce que le fichier contient.
4. **Le document a changé pendant ma relecture** : le paragraphe « Envoi en deux temps » est apparu. Je n'ai pas relu ce qui aurait bougé ensuite.
5. **Socle commun.** Je n'ai pas relu `docs/projet.md` ni `docs/vision.md` pour cette passe. De `docs/decisions.md`, j'ai lu l'en-tête, D-001 à D-003, D-043, D-054, D-063, D-071 (par extraits), et D-075 à D-087 en entier.
6. **Le guide du plan B.** Je n'ai contrôlé que « Quand » et ce qu'il rend faux ailleurs. Les gestes n'ont jamais été essayés, comme le guide le dit.
7. **À voir avec le porteur.** Lit-il « Allez-y : lire le refus » comme un accord pour une mise en ligne et un envoi réel, qui peut aboutir dans TestFlight ? Le message le dit ; l'option seule, moins nettement.

Fichiers relus :
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/plan-b-signature.md
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md (1.15)
- /home/user/elenchos/.github/workflows/app-testflight.yml
- /home/user/elenchos/docs/etape-6/rapports/testflight-signature-verification.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-coherence.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-verification-2.md
- /home/user/elenchos/.git/logs/refs/remotes/origin/mise-en-ligne
- /home/user/elenchos/.git/logs/refs/remotes/origin/main
