<!-- Verdict revu du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le plan de lundi et le défaut de Répondre : le verdict revu

**VERDICT : il change en partie.** La voie « ajouter la correction à la version de ce matin » devient légitime et je la recommanderais au porteur, mais seulement si les sept conditions ci-dessous sont toutes vertes avant son réveil. Sinon, D-188 tient tel qu'il est écrit.

## (1) Le verdict change-t-il ? Oui, sur deux de mes quatre raisons.

Ce qui tombe :

- **« La seconde revue n'est pas finie »** : elle l'est, OK avec une correction.
- **« Elle n'a pas été vue sur iPhone »** : c'est vrai de toute la version 26, pas de la correction seule. Et la partie de la correction ne se verra pas davantage dans la première mise à jour : la panne ne se provoque pas à la main, à ma lecture.
- **« Elle touche le chemin que tous traversent »** : la seconde revue lit que, sans ouverture refusée, la table est vide et le code suit le chemin de `main`. Je n'ai pas lu le code ; je m'appuie sur elle.

Ce qui reste :

- **Chaque tour de correction a créé un défaut dans le tour précédent.** La première revue a trouvé la boucle à deux cercles. La correction de cette boucle a créé le constat 1 de la seconde revue. Le remède du constat 1 n'est pas encore essayé, et le constat lui-même est « un raisonnement, pas une reproduction ».
- **Rien n'a tourné sur l'arbre qui part lundi.** Les tests ont tourné sur `e942694d`, pas sur la tête avec les mots sans « l'Assemblée » fusionnés.
- **La précipitation d'une nuit.** C'est le risque que la seconde revue nomme elle-même.

Ce qui pèse maintenant de l'autre côté : attendre laisse le défaut dans le jeu en ligne et dans l'application de l'App Store jusqu'à une mise à jour qui repasse par Apple. La durée n'est pas connue.

Désaccord nommé : la seconde revue de code juge que la correction peut entrer aujourd'hui ; je jugeais que non. Je me range à elle sous conditions, pour les raisons ci-dessus.

## (2) Une troisième voie ? Oui, mais à la place de « attendre », pas en plus.

Si la correction est prête au réveil, « attendre la correction » n'a plus de raison d'être : l'ajouter ce matin donne le même résultat sans toucher la date de l'envoi. Le QCM garde donc deux options, posées avant « Je suis prêt. » :

1. **L'ajouter à la version de ce matin (Recommandé)** : elle part avec la mise en ligne et la nouvelle application ; relue cette nuit, elle ne change aucun mot ni aucun de vos gestes.
2. **Garder la version annoncée** : la correction part dans la première mise à jour après Apple ; l'application sort avec ce défaut jusque-là.

Avec cette question, celle de midi (« envoyer ou attendre ») n'a plus lieu d'être : il aura choisi en connaissance de cause.

Un écart avec votre proposition : **« Je suis prêt. » ne doit pas valoir « allez-y ».**

- L'annonce qu'il a lue dit que cette phrase « nous dira seulement que vous êtes devant votre PC ».
- Il a demandé à ne pas valider avant d'avoir lu (D-082).
- C'est donc sa réponse au QCM qui vaut « allez-y » pour ce contenu ajouté, comme pour D-183 (D-102 point 2). « Je suis prêt. » garde son sens.

L'annonce n'est pas à refaire : rien ne change à l'écran, ni dans la base, ni dans le contrôle. Il suffit d'un message court et d'une puce de plus dans « Ce qui change sans se voir ».

Si une seule condition n'est pas verte à l'heure limite : la voie n'est pas offerte, et D-188 s'applique tel quel (message en fin de matinée, « envoyer ou attendre »).

## (3) Ce qui doit être fait avant son réveil

1. **Le constat 1 corrigé, avec son test.** Rouge sans la ligne, vert avec ; le test des deux cercles relancé.
2. **Une troisième revue courte de ce commit**, sur le modèle de relecture (D-071), qui ne laisse aucune correction à faire. Si elle en trouve une, la voie se ferme : pas de quatrième tour ce matin.
3. **Les suites sur l'arbre exact qui part.**
   - La correction est appliquée sur la tête de la branche de travail, mots de D-180 fusionnés.
   - Tournent dessus : les types, le contrôle, les tests sans base, les trois fichiers du navigateur, et les tests avec base.
   - Le diff avec la version annoncée ne touche que `jeu/public/ecrans/deviner.js` et son fichier de test.
4. **Le refus `mise_a_jour_requise` sur l'ouverture, testé.**
   - C'est le seul des trois refus voisins non testés (constat 9 de la première revue) qui peut être provoqué ce lundi : le porteur pose la version minimale au point 4 de sa matinée.
   - Que ce réglage produise ce refus sur une ouverture est mon hypothèse. Front-end la confirme ou l'écarte.
5. **Front-end confirme que ce fichier est bien embarqué dans l'application et servi à Chrome.** L'annonce note ce point comme une « lecture de Back-end, à confirmer ».
6. **Cohérence, puis le Vérificateur**, sur le message, la puce, le QCM et D-188 révisé. D-188 point 2 change : l'entrée doit le dire.
7. **Une heure limite fixée par l'orchestrateur**, avec de la marge avant le réveil. Je ne connais pas cette heure.

Un point n'est pas atteignable, à dire franchement au porteur : la correction ne sera vue ni dans WebKit ni sur un iPhone. Son coup d'œil du matin ne montre que le parcours normal.

Le repli : si Deviner se comporte de façon anormale dans la version 26 sur son iPhone, l'envoi attend. L'annonce prévoit déjà ce cas.

## Le message du matin (si tout est vert ; mots à relire par UX)

> **Un défaut du jeu et sa correction : à lire avant « Je suis prêt. »**
>
> Cette nuit, nous avons confirmé un défaut du jeu. Il est déjà dans le jeu en ligne et dans la version 25.
>
> Ce qui se passe : après 18h, l'écran Aujourd'hui peut rester vide, sans carte à deviner et sans un mot. Le joueur ne peut alors ni deviner, ni répondre au texte du jour. S'il ne fait rien, sa réponse de ce jour-là est perdue.
>
> Ce qui débloque : sur iPhone, quitter l'application pour de bon, puis la rouvrir. Dans Chrome, recharger la page. Nous le tenons de la lecture du code.
>
> Quand cela arrive : dans notre essai, il fallait trois cercles avec des proches en commun, le jeu ouvert à 18h, et des réponses données à la dernière minute. Nous n'avons pas mesuré la fréquence.
>
> La correction est écrite, testée et relue [n] fois cette nuit. Elle ne change aucun mot à l'écran, ni la base, ni vos gestes de ce matin. Elle n'a pas été vue sur un iPhone : nous ne savons pas provoquer cette panne sur un vrai téléphone.
>
> Nous recommandons de l'ajouter à la version de ce matin. Elle partirait avec la mise en ligne et avec la nouvelle application, donc chez Apple. Sinon, elle partira dans la première mise à jour après la relecture d'Apple, et l'application sortirait avec ce défaut jusque-là.
>
> Quand vous aurez lu, une question suivra. Votre « Je suis prêt. » vient après.

- « Relue [n] fois » s'écrit avec le vrai nombre.
- « Recharger la page » reste ma déduction, à faire essayer dans Chromium.
- La phrase à transmettre aux proches reste hors du message, en réserve, comme le dit D-188 point 4. Si l'option 2 est choisie, elle lui est donnée après sa réponse.

## Décisions antérieures touchées

- **D-188 point 2** est modifié si la voie est offerte : la version de lundi peut changer, sur la réponse du porteur.
- **D-188, le QCM de midi**, est remplacé par celui du matin.
- **D-183 point 2** : son « allez-y » ne couvre pas la correction ; la réponse au nouveau QCM le donne.
- Tiennent : D-102 points 2 et 3, D-110 point 3, D-082, D-188 points 4 et 5.

## Limites

- **Je n'ai pas lu le code ni les correctifs.** « Le parcours normal ne change pas » vient de la seconde revue, faite par lecture seule.
- **Le constat 1 et son remède ne sont pas essayés** à l'heure où j'écris.
- **La condition 4 repose sur mon hypothèse** sur la version minimale.
- **Je recommande l'option 1 sans connaître le temps qui reste avant le réveil.** Si les conditions demandent de courir, la bonne réponse est de ne pas offrir la voie.
- **Lecture partielle des sources**, comme au premier rapport : ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md` en entier. De D-188, je n'ai lu que les lignes courtes ; ses points 1, 3 et 6 étaient tronqués à l'affichage.
- **Second regard, pas regard indépendant** : je partage les sources et sans doute des angles morts avec les revues.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers lus pour ce second avis :
- docs/etape-6/rapports/ouverture-refusee-revue-de-code-2.md
- docs/decisions.md (D-188, en partie)
