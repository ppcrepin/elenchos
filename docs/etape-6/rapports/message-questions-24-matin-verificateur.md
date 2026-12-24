<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Message de questions du 24 décembre au matin : le rapport du Vérificateur

Livrable relu : `(scratchpad de la session) message-questions-24-matin.md` (version 2).

## Verdict

**OK avec corrections.** Le message peut partir ce matin une fois faites les corrections 1 à 3. Les corrections 4 à 6 sont conseillées. La correction 7 ne touche que la partie « Hors message ».

Raison principale : la phrase « y revenir rouvrirait le jeu qu'on vient de couper » n'est établie que pour un jeu coupé par le lien, et « aujourd'hui » dit le contraire de ce qui est en ligne.

## Note de clarté

**7/10.** Le message se lit sans connaître le projet. Il perd des points sur le paragraphe « Pour information », qui redit en dix phrases ce que le message de ce matin disait en trois.

## Les contrôles

**1. Exactitude.** Un écart (correction 1). Le reste est fidèle aux entrées que j'ai lues : le retard d'une ou deux minutes, le ménage à partir de 4h et ses essais jusqu'à 17h30, l'avocat « si possible », le conseil de ne rien restaurer, les deux heures.

**2. Décisions modifiées.** Rien à signaler. L'option recommandée de la question 2 ajoute un message hors du message unique de 18h. Le message le dit (« un troisième message »), et le porteur tranche.

**3. Décisions écartées réintroduites.** Rien à signaler dans les entrées lues.

**4. Lignes rouges.** Rien à signaler. Aucune dépense, aucun geste sur les comptes du porteur, aucun effacement.

**5. Sur-promesses.** Deux points : la promesse du prix (correction 2), et le coût passé sous silence de « Pas d'exception » (correction 4).

**6. Clarté.** Voir la note et les corrections 2 et 3.

**7. Format.** Rien à signaler. Deux questions, deux et quatre options, la recommandée en premier, un « ce qu'on perd » par option, en-têtes de 9 signes, « vous » partout, renvois sous un filet.

**8. Niveau d'exigence.** Acceptable. Prévenir d'une panne par le système qui est en panne n'est pas la meilleure pratique. L'option le dit franchement, et la voie extérieure est notée pour plus tard. Les tailles de travail de la question 2 sont de l'auteur seul, sans chiffrage de Back-end. Rien n'en dépend dans le message.

## Les points que vous m'avez demandés

**Les corrections de Cohérence.** Les neuf sont appliquées, dans le message, le JSON et la version en clair. Elles sont justes, sauf la moitié d'une : la phrase ajoutée par la correction 1, « Il ne s'adresserait qu'à vous. », redit « vous seul » de la phrase d'avant (correction 3).

**Le retrait de la troisième question : juste.**
- Lire un prix publié n'est ni une dépense, ni un geste sur les comptes du porteur. Ce n'est donc pas un des sujets réservés par D-102 point 3. C'est un choix courant, que l'équipe fait seule (D-102 point 1).
- D-063 est tenu : rien n'est payé ni ouvert.
- D-120 demande de présenter la répétition « prix dit d'abord ». La poser sans prix allait contre cette lettre.
- Le message de ce matin l'avait déjà promis : « Si l'un des deux coûte, je vous dirai le prix avant. »

**Le paragraphe « Pour information » promet un peu trop.** « Je reviendrai vers vous avec le prix » est ferme. Or la partie « Hors message » dit elle-même que l'équipe ne sait pas si elle peut lire la page de prix, ni si la formule actuelle permet une base d'essai. Le journal note que l'équipe a déjà lu la page des tarifs de Scalingo le 23 décembre : la promesse est donc plausible, pas sûre. La correction 2 la rend tenable.

**« Y revenir rouvrirait le jeu qu'on vient de couper » : pas exact tel qu'écrit.** Ce que disent les sources :
- La note (`(copie de l’intégration 1) docs/etape-6/sortie/note-mise-en-ligne.md`, l. 44 à 48) : l'ancienne version, `38fffe7`, est « celle qui est en ligne aujourd'hui ». Elle « sert le jeu même coupé ». L'essai du 23 décembre a été fait « le jeu coupé en base ».
- La note, l. 53 : le lien n'existe pas encore, et d'ici là « la seule façon de couper le jeu reste de mettre le serveur à zéro ».
- La note, l. 65 : après un retour allé au bout, « un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur ».
- Les deux rapports du septième tour ne disent rien de plus. La revue (remarque 5, l. 157) rappelle seulement que le lien n'existe pas à cette mise en ligne.

Ce que j'en tire :
- La phrase est vraie pour un jeu coupé par le lien. La coupure est alors un état écrit en base, que l'ancienne version ne lit pas.
- Elle n'est pas établie pour un jeu coupé par la mise à zéro. Un serveur à zéro ne fait tourner aucune version. Aucune des trois sources ne dit qu'un retour en arrière le redémarre. La note présente même la mise à zéro comme la coupure qui tient après un retour.
- « Aujourd'hui » trompe. Aujourd'hui, la version en ligne est justement celle que le message appelle « l'ancienne », et aucun lien n'existe. Le risque décrit n'apparaît qu'après la prochaine mise en ligne, une fois le lien fabriqué.
- La recommandation « Pas d'exception » tient quand même. Ses deux premiers arguments suffisent : couper est permis à toute heure, et le retour peut attendre.

**La longueur.** Le message peut perdre environ soixante-dix mots sans perdre une idée (corrections 2 et 3). « Un cas grave » est à garder : D-119 le range dans « À présenter au porteur », et le message de ce matin n'en parlait pas.

## Corrections proposées

### 1. La phrase sur la coupure (à faire)

Dans le message, remplacer « Surtout, l'ancienne version ignore aujourd'hui la coupure : y revenir rouvrirait le jeu qu'on vient de couper. » par :

> Surtout, la prochaine version saura couper le jeu par un lien. L'ancienne ne connaît pas cette coupure : y revenir rouvrirait un jeu coupé de cette façon.

Dans la question 1, JSON et version en clair, remplacer « Or, aujourd'hui, l'ancienne version ignore la coupure. » par :

> Or l'ancienne version ignore la coupure par le lien, que la prochaine version apporte.

Dans l'option « Une exception pour la fuite », JSON et version en clair :

> Revenir à l'ancienne version devient permis à toute heure en cas de fuite. Ce qu'on perd : un jeu coupé par le lien se rouvrirait, et ne se recouperait plus qu'en arrêtant le serveur, avec nous.

### 2. « Pour information » : plus court, et une promesse tenable (à faire)

Remplacer tout le bloc, titre compris, par :

> **Pour information : la répétition annoncée ce matin**
>
> Ce matin, je vous parlais de chronométrer une restauration sur une base d'essai, avec des données inventées. Notre spécialiste du droit la juge nécessaire avant toute vraie restauration.
>
> Je ne connais pas son prix. Il faut peut-être une base de plus, payante. Je le cherche, sans rien ouvrir ni payer. Je reviendrai vers vous avec le prix, ou avec l'endroit où le lire sur votre compte. La question viendra ensuite.

Ce qui part : « une voie moins sûre », que l'auteur lui-même doutait de faire comprendre ; les deux heures ; la différence entre répétition complète et seule mesure. Aucune de ces phrases ne sert une décision du porteur aujourd'hui.

### 3. Une redite (à faire)

Remplacer « Il pourrait vous prévenir de la même façon, vous seul. Ce serait un troisième message, après celui de 18h et celui d'une arrivée. Il ne s'adresserait qu'à vous. C'est ce que je vous recommande. » par :

> Il pourrait vous prévenir de la même façon, vous seul. Ce serait un troisième message, après celui de 18h et celui d'une arrivée. Aucun joueur ne le recevrait. C'est ce que je vous recommande.

### 4. Le vrai coût de « Pas d'exception » (conseillé, à confirmer par l'orchestrateur)

« Jeu coupé d'ici là » ne dit pas ce que le porteur perd vraiment : le rendez-vous de 18h. D-119 point 1 b écrit, pour la restauration : « si les serveurs étaient arrêtés avant 18h, attendre 18h30 prive tout le monde du message ce soir-là ». Le mécanisme est le même ici, mais D-119 le dit « lu dans le code, non rejoué », et je ne l'ai pas vérifié pour une coupure par le lien. D'où « sans doute ».

Option « Pas d'exception (Recommandé) », JSON et version en clair :

> Couper le jeu suffit, à toute heure, et le retour attend 18h30. Ce qu'on perd : si la fuite vient de la nouvelle version, le jeu reste coupé jusqu'à 18h30, sans doute sans message de 18h ce soir-là.

### 5. Le mot de Juridique (conseillé)

La partie « Hors message » cite l'avis : l'alerte est « recommandée », « à traiter avant lancement, non bloquant ». Option « Rien pour l'instant », JSON et version en clair :

> Aucun travail. Ce qu'on perd : une panne du nettoyage passe inaperçue, et notre spécialiste du droit recommande une alerte avant le lancement.

Je n'ai pas lu l'avis lui-même. Si Juridique écrit « demande » ailleurs, laissez le texte actuel.

### 6. La première ligne de la question 1 (conseillé, seulement si la correction 1 l'allonge trop)

La question fait quatre phrases. Si l'outil la tronque, retirer « Une fuite se traite déjà en coupant le jeu, à toute heure. » : l'option recommandée le redit.

### 7. « Hors message » : des restes de la version 1 (hors envoi)

- « Forme », premier tiret : il dit que les renvois ne sont pas sous le message. Ils y sont maintenant, et sa liste diffère de celle du message. À retirer.
- « Forme » : « Trois questions, pas quatre » devient « Deux questions, pas quatre » ; « Les en-têtes font 9, 9 et 10 signes » devient « 9 et 9 signes ».
- La section « Question 3 : la répétition d'une restauration » garde son « Ce qui change selon la réponse ». À renommer « Information : la répétition », et retirer ce paragraphe.
- « Limites et doutes » : « Le message n'a été lu par personne d'autre que moi » est faux depuis la relecture de Cohérence.

## Ce qui est correct

- Le titre, l'ouverture et « Aucune n'est urgente, et rien n'est à faire aujourd'hui. »
- « La règle que j'ai retenue » et son « Sinon », qui reprennent le mot du message de ce matin.
- Tout le bloc « Un nettoyage qui ne passe pas », sauf la redite de la correction 3.
- Le bloc « Un cas grave », mot pour mot.
- La question 2 et ses quatre options, sauf le mot de la correction 5. Le « ce qu'on perd » de l'option recommandée est franc.
- La dernière phrase, et les renvois sous le filet.

## Ce que je n'ai pas pu vérifier

- **Ce que fait Scalingo d'un retour en arrière sur un serveur à zéro.** Aucune source ne le dit, et l'équipe n'a pas accès à Scalingo. La correction 1 évite d'en dépendre.
- **Le message de 18h pendant une coupure par le lien** : part-il ou non ? Non lu. D'où le « sans doute » de la correction 4.
- **Le journal en entier, `docs/projet.md` et `docs/vision.md`.** Je n'ai lu que les entrées nommées par le brief : D-006, D-063, D-078, D-082, D-101, D-102, D-121 à D-124, et de D-119 et D-120 les points cités par le livrable. Les contrôles 3 et 4 reposent donc sur ces entrées et sur le rapport de Cohérence.
- **D-117 point 5, D-044 point 4 et D-110 point 3**, cités aux renvois : non relus.
- **Les deux avis de Juridique, le mode d'emploi de la base, le rapport du huitième tour et le code.** Je m'appuie sur les citations du livrable et sur les vérifications de Cohérence.
- **Les prix chez l'hébergeur**, et l'existence d'une base d'essai dans la formule actuelle.
- **Que le compte du porteur reçoive déjà des messages du jeu.** L'option recommandée de la question 2 le suppose. L'auteur le signale aussi.
- **Le modèle sur lequel je tourne** : je ne peux pas contrôler moi-même qu'il diffère de celui des auteurs.
- C'est un second regard, pas un regard indépendant.

## Décisions antérieures touchées par ce rapport

Aucune.

## Fichiers utiles

- `(scratchpad de la session) message-questions-24-matin.md`
- `(scratchpad de la session) message-questions-24-matin-v1.md`
- `docs/etape-6/rapports/message-questions-24-matin-coherence.md`
- `docs/etape-6/message-d119-d120-apres-coup.md`
- `(copie de l’intégration 1) docs/etape-6/sortie/note-mise-en-ligne.md` (l. 42 à 67)
- `docs/etape-6/rapports/integration1-tour7-construit.md`
- `docs/etape-6/rapports/integration1-tour7-revue-code.md` (l. 92 à 105, l. 157)
- `docs/decisions.md` (D-119 points 1 b, 1 f, 2 a, 2 b et « Ne décide pas » ; D-120 point 2)
