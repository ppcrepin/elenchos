<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : D-109, la déconnexion dans la version navigateur

## Verdict

**Compatible avec réserves.** L'entrée peut être inscrite après les corrections 1 à 4. Les corrections 5 à 10 sont mineures.

Ce qui tient :
- **Les trois décisions touchées sont nommées.** « Ferme D-108 point 5 » est le bon verbe. « Ratifié par D-105 point 1 » est exact.
- **La délégation suffit** (D-102 point 1). UX a posé deux options, dont une recommandée, et l'entrée la retient. Elle est marquée « renversable », avec le circuit et la ligne après coup.
- **Rien ne relève de D-102 point 3.** Pas de dépense, pas de geste sur les comptes du porteur, pas d'envoi à Apple, pas d'invitation, rien d'effacé pour de bon, et ni la promesse ni la vision ne bougent. Ouvrir à un deuxième joueur reste un geste du porteur, et l'entrée ne le décide pas.
- **Aucune ligne rouge du §9 n'est touchée.**
- **Les phrases d'écran sont exactes, mot pour mot** :
  - « Sur ce téléphone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. Rien n'est effacé. » (`jeu/web/textes-web.js`, ligne 63) ;
  - « Me déconnecter » (`jeu/public/textes/reglages.js`, lignes 47 et 50) ;
  - « Tout effacer » (ligne 81) ;
  - « Sur cet iPhone… » (ligne 49).
  - Seul écart : le code écrit l'apostrophe courbe (’), l'entrée l'apostrophe droite. Le journal fait de même partout, je le laisse.
- **Les renvois existent** : partie 5 et constats 1, 3 et 5 de la seconde revue, constat D de la première, partie 1 point 6 de l'avis sur le garde-fou, limite 6 de l'avis d'UX, C6 du contrat.
- **Le numéro est cohérent.** D-107 est réservé à la coupure (note sous D-106) et n'est pas encore inscrit ; D-109 suit D-108.

## Corrections

### 1. Contradiction interne entre le principe (point 1) et la règle de la marque (point 2)

Le point 2 dit qu'une session disparue sans geste fait tomber l'abonnement et la marque. Ce sont deux choses du navigateur entier, pas de la page.

- Phrase actuelle : « un événement sans geste (une session disparue, un refus `non_connecte`) ne touche que sa propre page, et ne touche pas la session vivante d'une autre page. »
- Source : avis d'UX, partie 1 (« Si le navigateur garde le jeton d'une autre session […], rien ne part ») et C7 du contrat (`jeu/CONTRAT.md`, ligne 973).
- Phrase proposée : « un événement sans geste (une session disparue, un refus `non_connecte`) ne touche jamais à la session vivante d'une autre page : si le navigateur range le jeton d'une autre session, ni ce jeton, ni l'abonnement, ni la marque ne partent. »

### 2. La règle « la marque part avec l'abonnement », lue seule, retire un cas de D-099 point 2 sans le dire

D-099 point 2 dit : « la marque tombe à la version suivante du jeu, à « Me déconnecter » et à « Tout effacer » ». À la version suivante, aucun abonnement ne part : la marque tombe seule. Le code le confirme (`jeu/web/natif-web.js`, lignes 356 à 363). La marque naît même au moment où le garde-fou retire l'abonnement (lignes 433 à 442). La règle en une phrase est donc fausse à la lettre dans ces deux cas.

- Phrase actuelle : « **La marque du garde-fou part avec l'abonnement du navigateur.** Elle tombe donc aussi quand une session disparaît sans geste et que la page retire l'abonnement ; »
- Phrase proposée : « **Chaque fois que la page retire l'abonnement du navigateur en quittant une session, la marque du garde-fou part aussi** : à « Me déconnecter », à « Tout effacer », et désormais quand une session disparaît sans geste. Les cas de D-099 point 2 tiennent tous, la version suivante du jeu comprise. »

### 3. Le verbe pour D-099 point 2

L'entrée ajoute un cas à une liste de trois. « Précise » se défend, et l'avis d'UX l'emploie. Mais le journal a un verbe pour un ajout : « étend » (D-097 points 4 et 5).

- Phrase actuelle : « **Précise D-099 point 2** (ratifié par D-105 point 1), qui ne nommait que la version suivante du jeu, « Me déconnecter » et « Tout effacer » ; ne le renverse pas. »
- Phrase proposée : « **Étend D-099 point 2** (ratifié par D-105 point 1) d'un cas : il ne nommait que la version suivante du jeu, « Me déconnecter » et « Tout effacer ». Rien n'en est retiré. »
- Si vous gardez « précise », gardez au moins « Rien n'en est retiré », à cause de la correction 2.

### 4. Le point 1 et la ligne au porteur présentent comme fait ce qui reste à construire

La seconde revue (partie 5) dit qu'aujourd'hui « l'autre page continue de jouer, mais sans message de 18h, jusqu'à sa prochaine ouverture à froid ». Le retour à l'accueil des autres pages n'existe pas encore : le point 3 le commande. Le point 1 l'écrit pourtant au présent, et la ligne au porteur dit « le jeu s'arrête sur tout son téléphone […] même s'il l'a ouvert à deux endroits ».

- Phrase actuelle (point 1) : « Les autres pages du jeu montrent l'accueil à leur prochain retour au premier plan. »
- Phrase proposée : « Les autres pages du jeu montreront l'accueil à leur prochain retour au premier plan : c'est à construire (point 3). D'ici là, une autre page déjà ouverte reste affichée, sans message de 18h, jusqu'à sa prochaine ouverture (seconde revue, partie 5). »
- La ligne au porteur peut rester vraie : chez le père, le parcours normal ne crée qu'une session (même partie 5). Si vous la gardez au présent, l'entrée doit porter cette réserve.

### 5. La ligne au porteur face à D-082

Elle n'a ni code ni sigle, et elle est courte. Trois écarts :
- la première phrase porte trois idées (l'arrêt, « comme l'écran le lui dit », « à deux endroits »), la seconde deux ; D-082 demande une idée par phrase ;
- elle ne dit pas qu'il s'agit du jeu dans Chrome ; le porteur, lui, joue dans l'application ;
- elle ne dit pas que c'est un choix de l'équipe, donc qu'il peut le renverser (D-102 point 1).

Tension à connaître : D-102 point 1 dit « en une ligne », D-082 dit « une idée par phrase ». Les deux ne tiennent pas ensemble ici. Je suis D-082, plus précis sur la forme.

- Phrase actuelle : « Si votre père touche « Me déconnecter », le jeu s'arrête sur tout son téléphone, comme l'écran le lui dit, même s'il l'a ouvert à deux endroits. Il se reconnecte avec Google, et rien n'est perdu. »
- Phrase proposée : « Un choix fait pour le jeu de votre père, dans Chrome. S'il touche « Me déconnecter », le jeu s'arrête sur tout son téléphone. Cela vaut même s'il l'a ouvert à deux endroits. Pour reprendre, il se reconnecte avec Google. Rien n'est perdu. »
- Le choix des mots revient à UX et au Vérificateur ; je ne juge que la règle.

### 6. Le point 2 n'est dit au porteur nulle part

D-102 point 1 veut que chaque choix par délégation soit dit après coup. La ligne ne parle que de « Me déconnecter ».

- Ajout proposé au point 4 : « Le point 2 ne change rien à l'écran : il n'est pas dit à part. C'est une lecture de l'équipe de D-102 point 1. »

### 7. « Ferme D-108 point 5 » : le constat 5 reste ouvert, et l'entrée ne le dit pas

D-108 point 5 cite les constats 1 et 5. L'avis d'UX dit du constat 5 : « c'est à Front-end d'en juger ». Le point 3 de l'entrée n'en parle pas.

- Phrase actuelle : « **Ferme D-108 point 5.** »
- Phrase proposée : « **Ferme D-108 point 5** pour le comportement. La construction reste due avant un deuxième joueur (point 3). Le constat 5 de la seconde revue (lire puis effacer le jeton en deux gestes) ne vaut plus que sans geste du joueur : Front-end en juge. »

### 8. Le point 3 durcit l'avis d'UX sur deux points, sans le dire

- UX laissait un repli pour le retour à l'accueil des autres pages : « si c'est trop coûteux, l'écrire comme limite dans C6 ». L'entrée écrit « Il ajoute », sans repli.
- UX demandait que la page qui suit « ferme si possible sa session au serveur ». L'entrée ne le reprend pas. Sans cela, la session de l'autre page reste vivante au serveur.

- Phrase actuelle : « Il ajoute le retour à l'accueil des autres pages, sans jamais déconnecter une page sur une simple erreur de lecture du stockage. »
- Phrase proposée : « Il ajoute le retour à l'accueil des autres pages, qui ferment si possible leur session au serveur, sans jamais déconnecter une page sur une simple erreur de lecture du stockage. Si c'est trop coûteux, c'est écrit comme limite dans C6, et dit au porteur (repli d'UX). »
- Si l'orchestrateur veut la version ferme, qu'il l'écrive comme son choix, contre le repli d'UX.

### 9. Une question de produit reste ouverte, et l'entrée la passe sous silence

Limite 5 de l'avis d'UX : deux joueurs sur un même téléphone Android ne sont pas servis, et avec « tout le téléphone » l'un déconnecte l'autre. UX dit : « une question de produit à poser à part ». L'entrée la tranche de fait.

- Ajout proposé au point 5 : « Reste ouvert, non tranché ici : deux joueurs sur un même téléphone Android (avis d'UX, limite 5). S'il se présente, la question va au porteur. »

### 10. Le point 5 peut citer les décisions qu'il respecte

- Phrase actuelle : « ni l'application iPhone, dont la phrase « Sur cet iPhone… » vise déjà tout l'appareil. »
- Phrase proposée : « ni l'application iPhone (D-094 point 2, D-099 point 3), dont la phrase « Sur cet iPhone… » vise déjà tout l'appareil ; ni D-094 point 3 : après « Me déconnecter », le joueur rentre par « Retrouver ton compte », sans « Créer mon cercle ». »
- Lecture à confirmer par Front-end : D-094 point 3 et C11 disent qu'on n'entre « que par un lien d'invitation ou une session déjà ouverte ». Se reconnecter à un compte existant n'est ni l'un ni l'autre à la lettre. `textes-web.js` (lignes 70 à 77) montre que « Retrouver ton compte » existe dans le navigateur. Je lis donc D-094 point 3 comme « pas de création de cercle ». C'est une interprétation raisonnable, pas une invention.

## Autres décisions cherchées dans le journal

J'ai cherché « déconnexion », « garde-fou », « marque », « session » et « onglet » dans tout le journal. Aucune autre entrée n'est touchée.

- **D-094 point 2** (règle 0, mots de l'iPhone) : respecté.
- **D-094 point 3** : voir la correction 10.
- **D-099 points 1, 3 et 4** : non touchés.
- **D-105 point 3** (« avant un deuxième proche dans le navigateur ») : l'entrée ajoute une condition du même rang, sans conflit.
- **D-105 point 5** (le porteur se déconnecte pour filmer) : c'est l'application iPhone, non touchée.
- **D-108 points 1 à 4** : non touchés. « Rien de cela ne retient le père seul » est fidèle à D-108 point 2.
- **D-029** (l'interrupteur du message de 18h) : non touché.
- **D-066** (ménage des sessions) : non touché ; voir la correction 8.
- Les « garde-fous » de D-055, D-074 et D-094 point 2, et la « marque » de D-043 (le nom déposé), sont d'autres objets.

Vocabulaire : « version navigateur » est le terme de D-094. D-099, D-105 et D-108 disent « version Chrome ». Les deux désignent la même chose ; rien à corriger.

## Limites

1. Je n'ai lu que les passages de `jeu/CONTRAT.md` et de `jeu/web/natif-web.js` qui parlent de la marque, du jeton et de l'abonnement. Je n'ai pas lu `app.js`, `client.js` ni `ecrans/reglages.js` : ce que je dis du comportement d'aujourd'hui vient des deux revues.
2. `docs/projet.md` : j'ai relu les sections 9 à 11 et cherché les mots utiles dans le reste, sans le relire en entier. Le sujet n'y figure pas.
3. Je n'ai pas relu `docs/produit.md`, `docs/vision.md` ni `docs/onboarding.md`. L'entrée ne touche ni au parcours ni à la vision, d'après ce que j'ai lu.
4. Du journal, j'ai lu en entier D-082 et D-094 à D-108 ; le reste par recherche de mots.
5. Que le jeu se réabonne seul au message de 18h après une reconnexion, je ne l'ai pas vérifié. « Rien n'est perdu », dans la ligne au porteur, le suppose. À confirmer par Front-end.
6. La limite 6 de l'avis d'UX (« Tout effacer » qui n'effacerait rien, sans le dire) n'est pas une décision à comparer. Si Front-end la confirme, elle touche une promesse de « Qui, durée, droits » et relève de Juridique.
7. À observer chez le père, comme le dit UX : s'il compte l'icône dans « ce téléphone ».

Fichiers relus :
- `/home/user/elenchos/docs/etape-6/decision-deconnexion-web.md`
- `/home/user/elenchos/docs/decisions.md`
- `/home/user/elenchos/docs/projet.md`
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-deconnexion-ux.md`
- `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue.md`
- `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-garde-fou-ux.md`
- `/home/user/elenchos/jeu/web/textes-web.js`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/web/natif-web.js` (lignes 345 à 470)
- `/home/user/elenchos/jeu/CONTRAT.md` (C2 à C7, C11)

Je n'ai modifié aucun fichier, et je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir ».
