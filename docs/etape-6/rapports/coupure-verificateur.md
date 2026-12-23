<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : la coupure

## VERDICT

**OK avec corrections.** Le fond est juste et les décisions touchées sont dites, mais le message promet un peu plus que ce qui est construit sur trois points : « automatique », « tous les joueurs », et une coupure qui suffirait à toute fuite.

Les corrections 1 à 4 sont à faire avant l'envoi. Elles se font par retouche de texte, sans retour aux spécialistes. La correction 13 est un choix à peser, pas une faute.

**NOTE DE CLARTÉ : 8/10.** Le message se lit en une fois, sans code dans le corps. Les deux points faibles sont l'accroche (« C'est construit ») et la phrase des tests (« une copie du jeu »).

## Les huit contrôles

**1. Exactitude.** Les faits techniques des trois documents correspondent au code et au contrat.
- Les délais disent vrai : 3 s côté base, 5 s côté client, 10 s pour le corps, 15 s pour la page (`coupure.ts`, `serveur.ts` ligne 96, `coupure.js`, contrat partie 13, DECISIONS-TECHNIQUES 7.2).
- Les textes pour le porteur ne citent que les 10 secondes du second serveur, ce qui est vrai.
- Les phrases de l'outil, de la page et de l'écran des joueurs sont citées mot pour mot.
- Trois écarts : corrections 4, 5 et 6.

**2. Décisions modifiées.** D-107 dit ce qu'elle modifie (D-078 point 3, D-101 point 2 deux fois, D-098 point 1) et ce qu'elle touche (D-075 point 1, D-105 point 6). Rien n'est contredit sans être dit. Deux précisions manquent : corrections 9 et 10.

**3. Décisions écartées réintroduites.** Rien à signaler.

**4. Lignes rouges.** Rien à signaler. Aucun écran de joueur nouveau, aucune donnée lue par le lien, rien d'effacé.

**5. Sur-promesses.** Trois dans le message : corrections 1, 2 et 3. Les deux limites déjà dites (jamais coupé en vrai, iPhone non essayé) sont franches.

**6. Clarté.** Bonne. Dans le guide, le signe ▲ n'est pas défini : correction 7.

**7. Format.**
- Le QCM est conforme : en-tête « Coupure » de 7 caractères, option recommandée en premier et marquée, une justification par option.
- La question se lit seule.
- Le prix est dit dans le message, puis redit dans la question, avant tout accord : D-063 est tenu.
- Le message part seul, le QCM suit le « J'ai lu ».

**8. Niveau d'exigence et circuit.**
- Défaut de circuit : le rapport de conception dit que les mots de la page sont « proposés, à écrire par UX ». Aucun avis d'UX ne figure dans les sources de D-107, ni pour la page de coupure ni pour le guide. DECISIONS-TECHNIQUES 7.3 renvoie aussi à UX l'absence de confirmation sur « Rouvrir le jeu ».
- Ce défaut ne bloque pas le message. Il est à lever avant l'envoi du guide.
- Un expert ferait vérifier la copie du lien gardée dans l'e-mail : correction 13.

## CORRECTIONS PROPOSÉES

### Avant l'envoi du message

**1. `docs/etape-6/message-coupure.md`, accroche.** Le porteur a demandé « quelque chose d'automatique ». Ce qui est construit demande un geste.
- Actuel : « Vous ne vouliez pas d'essai à la main, mais quelque chose d'automatique. C'est construit. »
- Proposé : « Vous ne vouliez pas d'essai à la main, mais quelque chose d'automatique. Le jeu ne peut pas repérer seul une fuite : il faut un geste de vous. Ce geste tient maintenant en deux touches. C'est construit. »

**2. `message-coupure.md`, « Ce qu'il faut savoir ».** La page le dit (« Le lien coupe le jeu, pas la base »), le message non. Ajouter après la ligne « Quelqu'un qui trouverait ce lien… » :
- Proposé : « - Le lien arrête le jeu, pas la base. Si c'est votre compte Scalingo qui a fui, il faut aussi l'arrêt chez Scalingo, avec moi. »

**3. `message-coupure.md`, seconde limite.** Le contrat (partie 13, « Ce qui n'est pas prouvé ») et D-107 point 6 disent que l'écran des joueurs n'a tourné que dans Chromium, lui aussi. Or les joueurs sont sur iPhone, et le message affirme « Tous les joueurs voient alors… ».
- Actuel : « Une autre : la page de coupure n'a pas encore été essayée dans le navigateur de l'iPhone. »
- Proposé : « Une autre : ni la page de coupure, ni l'écran des joueurs pendant la coupure, n'ont encore été essayés sur iPhone. »
- Si l'équipe peut s'y engager, ajouter : « Je le fais avant de vous envoyer le guide. »

**4. `message-coupure.md`, première limite, et D-107 point 6.** La correction H a retiré « une copie du jeu » des deux documents, pas d'ici. À l'installation, les tests tournent sans base (revue de code 2, constat H).
- Actuel, message : « À chaque mise à jour, des tests coupent et rouvrent une copie du jeu, avec le même code. »
- Proposé, message : « À chaque mise à jour, des tests coupent et rouvrent le programme du jeu, sans sa base. L'équipe fait aussi l'essai avec une base d'essai, sur sa machine. »
- Actuel, D-107 point 6 : « les tests coupent et rouvrent une copie du jeu à chaque mise à jour, par le même code. »
- Proposé, D-107 point 6 : « à chaque mise à jour, les tests coupent et rouvrent le code du serveur sur une fausse base ; les requêtes sont rejouées sur une base d'essai, sur la machine de l'équipe. »

### Avant l'envoi du guide et l'inscription de D-107

**5. `sortie/lien-coupure.md`, « Ce que fait la ligne ».** Deux mots prêtent à contresens. « Le vrai serveur » arrive juste après « le vrai jeu n'aura jamais été coupé ». « Une vraie base » peut se lire comme la base des joueurs, que l'équipe ne voit jamais (D-048).
- Actuel : « À chaque mise à jour, des tests coupent et rouvrent le vrai serveur, sur une fausse base. L'équipe refait aussi l'essai sur une vraie base, sur sa machine. »
- Proposé : la même phrase que la correction 4, pour le message.

**6. `sortie/si-les-donnees-fuient.md`, « Limites ».** Même raison.
- Actuel : « des tests coupent puis rouvrent le vrai serveur sur une fausse base, et l'équipe rejoue ses requêtes sur une vraie base d'essai »
- Proposé : « des tests coupent puis rouvrent le programme du jeu sur une fausse base, et l'équipe rejoue ses requêtes sur une base d'essai, sur sa machine »

**7. `sortie/lien-coupure.md`, le signe ▲.** Il est utilisé aux gestes 2 et 4 sans être défini. Ajouter avant « Le lien, geste par geste », avec la phrase de `lien-relecteur-seul.md` :
- Proposé : « **Le signe ▲** marque un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-moi ce que vous voyez, sans le lien. »

**8. `sortie/lien-coupure.md`, geste 3.** Scalingo affiche ses propres lignes avant celles de l'outil (le guide du relecteur le dit).
- Actuel : « Au bout d'une minute environ, vous devez lire trois lignes : »
- Proposé : « Quelques lignes de Scalingo défilent ▲. Au bout d'une minute environ, les trois dernières doivent être : »

**9. D-107 point 5, le temps entre la question et la réponse.** D-105 point 6 ne valait que jusqu'à la proposition. Rien ne dit ce qui retient l'envoi tant que le porteur n'a pas répondu. Ajouter à la fin du point :
- Proposé : « Tant que le porteur n'a pas répondu, rien n'est retenu à ce titre. L'entrée qui inscrira sa réponse dira ce que devient la condition. »

**10. D-107, sources.**
- Actuel : « Vérificateur (à venir) »
- Proposé : « Vérificateur (`rapports/coupure-verificateur.md`, OK avec corrections) », ou le nom réel du fichier où ce rapport sera rangé.
- Ajouter aussi `rapports/coupure-revue-code-2.md` et `rapports/coupure-corrections-2.md`.
- L'en-tête du fichier dit encore « Travaux en cours, non relus » : à mettre à jour.

**11. `message-coupure.md`, « Ce qu'il faut savoir ».** Le lien s'utilise sur iPhone ou PC, mais il se fabrique sur le PC.
- Actuel : « Pour fabriquer le lien, vous tapez une ligne chez Scalingo, comme pour le lien de la personne d'Apple. »
- Proposé : « Pour fabriquer le lien, vous tapez une ligne sur votre PC, comme pour le lien de la personne d'Apple. »

**12. `message-coupure.md`, « jeudi ».** Vrai si le message part le mercredi 23. S'il part le jeudi 24, « jeudi » devient « aujourd'hui ».

### À peser

**13. `sortie/lien-coupure.md`, « N'ouvrez pas le lien pour voir ».** L'outil vérifie le lien en base. Il ne vérifie pas la copie collée dans l'e-mail. Un collage tronqué ne se verrait que le jour de la fuite, par « Ce lien ne marche pas. ». Le guide du relecteur dit lui-même que le lien « peut déborder sur deux lignes ».

- **Option A (je la recommande)** : ouvrir le lien une fois, depuis l'e-mail, sur l'iPhone, sans rien toucher. Dix secondes. Cela vérifie la copie, et la page sur iPhone du même coup. Ce n'est pas l'essai de coupure que le porteur a refusé : rien n'est coupé.
  - Texte, à la place de « N'ouvrez pas le lien pour voir : la ligne l'a déjà vérifié. » : « 7. Sur votre iPhone, ouvrez cet e-mail et touchez le lien. Vous devez lire « Le jeu est ouvert. ». Ne touchez à rien d'autre, et fermez la page. Si vous lisez « Ce lien ne marche pas. », refaites les gestes 4 et 5. »
  - Risque : un toucher par erreur coupe le jeu. « Rouvrir le jeu » le répare.
- **Option B** : garder la phrase actuelle. Aucun risque de toucher par erreur, mais la copie de l'e-mail n'est jamais vérifiée.

Ce choix revient à UX, qui n'a pas relu ce guide.

## Les phrases des quatre guides (partie D de la seconde lecture de Cohérence)

**Elles sont justes.** Elles disent la condition « suspendue, pas levée », le coût avant l'accord, le père non retenu, et le lien avant l'envoi à Apple seulement si le porteur dit oui. Les textes pour le porteur (pas-à-pas 1.7, prochaines étapes) n'ont pas de code dans le corps.

**Elles ne sont pas tout à fait suffisantes.** Quatre points :

- **`chemin-app-store.md`, ligne 252** reprend « une copie du jeu ». Proposé : « vérifiée sans essai du porteur par des tests qui coupent et rouvrent le code du serveur sur une fausse base ».
- **`sortie/allumer-le-serveur-23-decembre.md`, ligne 123** cite encore « l'essai d'arrêt du jeu » parmi ce qui est dû avant la première invitation. C'est faux depuis D-101, et Cohérence ne l'a pas listé. Si ce texte doit encore partir, retirer « , et l'essai d'arrêt du jeu ». S'il est déjà parti, le laisser tel quel.
- **`pas-a-pas-app-store.md`, 1.8** dit que l'accord du 23 décembre « ne vaut pour aucune autre dépense ». C'est vrai aujourd'hui. Si le porteur dit oui, il faudra y ajouter les trois commandes du lien de coupure.
- **Ces phrases valent jusqu'à la réponse.** Une seconde passe sera due après : 1.7 et son titre « (rien à faire) », la liste des jours des prochaines étapes, la partie 6 du chemin. Cohérence le note déjà dans ses limites.

## CE QUI EST CORRECT, à ne pas retoucher

- La structure du message : comment ça marche, ce qu'il faut savoir, quand.
- La ligne sur le prix, et sa reprise dans la question.
- Le QCM entier.
- « Seuls quelques envois déjà en route peuvent encore arriver ».
- « Si vous ne voulez pas de lien, rien ne change. »
- D-107 points 1, 2, 3, 4 et 7.
- Le « En bref » de la page, et ses gestes 3 et 6.
- Dans le guide : « Ce que vous ne faites jamais », « Si ça bloque », et « Lien de coupure fait. Surtout pas le lien. ».
- Rien ne demande au porteur un mot de passe, une clé, le lien ou une capture. Le mot de passe du geste 2 est tapé chez Scalingo, pas envoyé à l'équipe.

## Décisions antérieures touchées

Aucune par ce rapport. La correction 13, option A, changerait une consigne du guide (« N'ouvrez pas le lien »). Elle ne touche pas D-101 : ce n'est pas un essai de coupure.

## Mes limites

- **Journal lu en partie** : D-063, D-075 à D-078, D-082, D-098 à D-108. `docs/projet.md` et `docs/vision.md` n'ont pas été relus pour cette passe. Le livrable ne touche ni le jeu ni la promesse.
- **Code lu, pas exécuté.** J'ai lu `coupure.ts`, `coupure.js`, `lien-coupure.ts`, le contrat partie 13 et DECISIONS-TECHNIQUES partie 7. Je n'ai lu ni `planificateur.ts` ni `serveur.ts` : « huit envois au plus » et « sans lire la base » sont repris du contrat.
- **Scalingo non vérifiable ici** : la ligne à taper, « environ une minute », l'adresse `elenchos.osc-fr1.scalingo.io`, le prix (repris de D-098 point 2). Je n'ai pas vérifié si la sortie d'une commande `run` reste dans un journal de Scalingo. Si oui, le lien y serait lisible : à confirmer par Back-end.
- **Guides en service** : seules les lignes citées ont été lues, pas les guides entiers.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- **À essayer avec de vraies personnes** : le porteur trouve-t-il son e-mail « Couper Elenchos » et passe-t-il au second geste, sous stress, sur son iPhone ?

Fichiers relus :
- `/home/user/elenchos/docs/etape-6/message-coupure.md`
- `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-coupure.md`
- `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/si-les-donnees-fuient.md`
- `/home/user/elenchos/docs/etape-6/rapports/coupure-coherence-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/coupure-revue-code-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/coupure-corrections-2.md`
