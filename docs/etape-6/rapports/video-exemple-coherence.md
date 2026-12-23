<!-- Rapport de Cohérence (trois exemples pour la vidéo), sur le modèle de D-071, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Trois exemples pour la vidéo (Cohérence)

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est modifiée et aucune ligne rouge (§9) n'est touchée. Le format du message (D-082) est tenu. Neuf écarts à corriger avant l'envoi. Les écarts 1 et 2 sont les plus importants : une promesse inexacte, et un critère appliqué à l'école en forêt mais pas encore aux chiens.

Vérifié et conforme :
- **E2** : aucun mot de la liste du contrôle C17 dans les douze raisons (`jeu/src/serveur/controles-textes.ts`, lignes 343 à 348), relu à la main.
- **E8** : aucun deux-points dans les trois titres.
- **D-034** : de chaque côté, une raison attendue et une raison pratique.
- **§9** : « Toi » et Inès restent du même côté, rien ne met en scène un désaccord.
- **D-070** : texte inventé, étiquette gardée (`scenario.js`, ligne 60).
- **D-090, D-091, D-086 point 1** : musique et fin inchangées.
- **D-082** : pas de code dans le corps, renvois à la fin, message seul puis QCM après « j'ai lu », option recommandée en premier avec sa justification.
- **Le code** : les rôles r1 à r4, les lignes 39 à 52 et le commentaire de `scenario.js` ligne 296 sont exacts.
- **Les sources et les textes écartés** (en-tête du livrable) : fidèles aux deux rapports.

## Écarts

**1. Promesse inexacte sur les longueurs.** Deux lignes dépassent l'actuel d'un signe, d'après le tableau du livrable lui-même : chiens, ligne 3 (48 contre 47) ; maisons, ligne 2 (38 contre 37). J'ai recompté les chiens : 36 ; 78, 36, 48 ; r1 à 40. Le compte de l'orchestrateur est juste. Celui de Game design (47 et 41) est faux, et sa phrase « Je suis resté sous le plus bas des deux comptes » aussi pour cette ligne.
- Remplacer : « Chaque texte a la longueur de l'actuel. »
- Par : « Chaque texte a la longueur de l'actuel, à un signe près. »

**2. Les chiens sont recommandés alors que leur vérification n'est pas finie, et le message ne le dit pas.** L'école en forêt est écartée parce qu'un vrai texte existe. Contenu a aussi écarté « le chien en classe » pour la même raison (proposition n° 1726, médiation animale), un sujet voisin. Contenu n'a jamais lu le texte des chiens. Le livrable écrit lui-même : « Pour les chiens, la recherche est en cours. »
- Option A (la plus sûre) : attendre le résultat avant d'envoyer.
- Option B : après « C'est aussi le texte où la phrase de la vidéo […] se comprend le mieux. », ajouter : « Une vérification est encore en cours : je m'assure qu'aucun vrai texte de l'Assemblée ne porte sur ce sujet. Si j'en trouve un, je vous le dis avant de refaire la vidéo. »

**3. Attribution du classement de Contenu.** Contenu préfère sa propre version des piscines, pas celle du message (autre première ligne, « chaque semaine », « cinq étés », quatre autres raisons). Game design n'a pas jugé les maisons, et le message ne le dit que pour l'autre sens.
- Remplacer : « Celui des textes, qui n'avait pas proposé les chiens, préfère les piscines. »
- Par : « Celui des textes préfère les piscines, dans une version un peu différente de celle-ci. Il n'a pas eu les chiens à juger. Celui des règles du jeu n'a pas eu les maisons flottantes à juger. »

**4. Un avis adouci.** Game design écrit : « beaucoup verront « sans chlore » comme le choix prudent ».
- Remplacer : « Mais certains verront « sans chlore » comme le choix prudent. »
- Par : « Mais beaucoup verront « sans chlore » comme le choix prudent. »

**5. « Le plus rêveur des trois » : un classement que personne n'a fait sur ces trois-là.** Contenu le dit des maisons dans sa liste (piscines, maisons, dirigeable). Game design dit des piscines : « l'image la plus rêveuse des trois », dans la sienne.
- Remplacer : « C'est le plus rêveur des trois. »
- Par : « C'est le plus rêveur, d'après le spécialiste des textes. »
- Dans le QCM, option 2, « le plus rêveur » peut rester.

**6. « De vrais élus dans une publicité ».** Deux glissements. Le jeu masque l'auteur : un vrai texte montrerait un vrai vote, pas des élus. Et « publicité » heurte D-076 point 2 (« aucune publicité payante », bouche-à-oreille entre proches). L'argument de la présidentielle est de l'orchestrateur, dans aucun des deux rapports : hypothèse raisonnable, dans l'esprit de D-076 point 2.
- Remplacer : « Il mettrait aussi de vrais élus dans une publicité, à quelques mois de la présidentielle. »
- Par : « Il mettrait aussi un vrai vote de l'Assemblée dans une vidéo de présentation, à quelques mois de la présidentielle. »

**7. « Après le choix », point 1 : un choix de l'orchestrateur, contraire aux deux rapports, non signalé.** Game design (limite 4) et Contenu (limite 7) prévoient de remplacer T01 dans `exemple.json`, avec les extraits et l'empreinte. Le livrable fait l'inverse. Conséquence non dite : le texte de la vidéo ne passe plus par le contrôle des textes (C6, C13, C17), que Game design invoque pour E2 et E8.
- Remplacer : « `jeu/textes/exemple.json` ne change pas : il sert aux tests et au lot local. »
- Par : « `jeu/textes/exemple.json` ne change pas : il sert aux tests et au lot local. C'est un choix de l'orchestrateur ; Game design et Contenu prévoyaient de le remplacer. Le texte de la vidéo ne passe donc plus par le contrôle des textes : E2 et E8 sont relues à la main. »

**8. Des étapes demandées par Contenu manquent dans « Après le choix ».** Contenu demande, sur le seul sujet choisi, une annotation à l'aveugle et une passe de l'adversaire (limite 4), et la vérification du lot caché avant de refaire la vidéo (limite 2). Le livrable n'en garde que la seconde, dans ses limites, au présent (« Elle est vérifiée à part »), alors qu'elle n'est pas faite.
- Ajouter, avant le point 1 : « **0. Avant de toucher au code** : la vérification du lot caché (oui ou non, sans rien citer), puis, sur le texte choisi, une annotation à l'aveugle et une passe de l'adversaire, avec le modèle de relecture (D-071). Si les chiens sont choisis, Contenu les lit d'abord : il ne les a jamais vus. »
- Dans la limite 3, remplacer : « Elle est vérifiée à part, par un agent qui a accès au lot et qui ne répond que par oui ou non. »
- Par : « Elle reste à vérifier, par un agent qui a accès au lot et qui ne répond que par oui ou non. » (ou « est en cours », si c'est le cas).
- Même limite, remplacer : « Contenu n'a trouvé aucune proposition de loi »
- Par : « Contenu, qui a cherché sur le web et non dans la base de l'Assemblée, n'a trouvé aucune proposition de loi ».

**9. Limite 4 : il n'y a aucun chiffre dans les raisons retenues.** La phrase vient de Contenu et visait « trois mois par an » et « un jour sur deux », deux raisons de versions écartées.
- Remplacer : « **Les chiffres dans les raisons** sont des affirmations d'orateur, inventées, admissibles parce que le texte est présenté comme inventé. »
- Par : « **Les affirmations de fait dans les raisons** (« prend des mois et coûte très cher », « coûterait cher ») sont des paroles d'orateur, inventées, admissibles parce que le texte est présenté comme inventé. »

## Décisions antérieures touchées

Aucune décision du porteur. À citer dans les renvois si l'écart 6 est repris : D-076 point 2.

## Limites et doutes

1. **Lecture partielle, faute de temps.** Dans `docs/decisions.md`, j'ai lu D-034, D-070, D-076 point 2 et D-082 à D-095. De `docs/projet.md`, seulement le §9. Je n'ai lu ni `docs/vision.md` ni `docs/produit.md`. Une décision hors de ce périmètre peut m'avoir échappé.
2. **Une recherche a affiché des lignes d'un dossier interdit.** En cherchant la règle E2 dans `docs/`, l'outil a renvoyé quelques lignes de `docs/essai/a-ne-pas-ouvrir-2/` (noms de cases et ordre de textes de l'ancien essai). Je n'ai ouvert aucun de ces fichiers et je n'en reprends rien. Je n'ai pas touché `jeu/textes/a-ne-pas-ouvrir/`.
3. **E2 et E8 lues dans le code, pas dans leur texte d'origine.** Je n'ai pas retrouvé leur énoncé dans le temps imparti. J'ai appliqué la liste du contrôle C17 et la règle du contrôle C6.
4. **D-093 est « à ratifier par le porteur, renversable ».** Le livrable cite 61,80 s comme acquis. Je n'ai pas vérifié si le porteur l'a ratifié depuis.
5. **Comptes des maisons et des piscines non refaits** : je n'ai recompté que les chiens et les lignes 2 et 3 de l'actuel.
6. **À tester avec de vraies personnes** (les deux rapports le demandent, le message ne le promet pas) : montrer le texte choisi à trois à cinq personnes hors de l'équipe, et vérifier que la phrase du jour dit bien ce qu'elles ont choisi.
7. **La demande du porteur disait « 3 propositions de loi à l'assemblée ».** Le message explique pourquoi les textes restent inventés. C'est une lecture raisonnable, que le porteur peut refuser.

Fichiers relus :
- `/home/user/elenchos/docs/etape-6/video-exemple-propositions.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-exemple-game-design.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-exemple-contenu.md`
- `/home/user/elenchos/jeu/outils/video/ecrans-video.ts`
- `/home/user/elenchos/jeu/outils/video/scenario.js`
- `/home/user/elenchos/jeu/src/serveur/controles-textes.ts`
- `/home/user/elenchos/docs/decisions.md`
- `/home/user/elenchos/docs/projet.md`

Aucun fichier modifié.
