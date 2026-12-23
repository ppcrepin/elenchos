<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : les trois conditions avant le père

## Verdicts

**1. Les deux lignes de « Qui, durée, droits » : OK avec corrections, à faire avant d'allumer `VOIE_WEB`.**
Les deux lignes sont branchées comme il faut. `texteDeN6` les affiche dans les Réglages et dans la feuille de la carte d'accord, donc le père les lit avant de donner son accord. La carte ne change pas : personne ne redonne son accord. Mais les mots ne tiennent pas :
- **Ligne du jeton.** « pour que tu restes connecté » est genré, ce qu'interdit la règle des phrases sans genre (D-011). La ligne est aussi incomplète : le navigateur garde deux autres marques (l'icône proposée, le garde-fou du message) et, dix minutes au plus, de quoi finir la connexion Google. La CNIL recommande de dire tout ce qui est rangé dans l'appareil. J'ai vérifié dans le code que « Me déconnecter » et « Tout effacer » effacent bien le jeton (`client.oublierJeton` puis `effacerJeton`), et c'est aussi le cas sur le chemin du joueur provisoire.
- **Ligne du message.** « Le message de 18h passe dans un navigateur » colle mal mon texte, qui décrivait l'objet de la ligne et n'était pas une phrase prête. Le mot « chiffré » seul ne dit pas au joueur ce qu'il y gagne. Et depuis D-099, seul Chrome est accepté, donc le détour « le service de ce navigateur » ne sert plus. Le `juridique.md` 2.1 du worktree dit à tort « Les mots de Juridique, mot pour mot ».

**2. Google au registre : remplie.**
Aucun registre n'existait dans le dépôt : P-12 et la partie 5 de `donnees.md` le prévoyaient, mais aucun fichier ne le portait. Je l'ai ouvert dans `/home/user/elenchos/docs/etape-6/sortie/registre.md`, avec deux entrées. Chacune donne la finalité, les personnes, les données gardées, transmises et apprises, la base légale, le rôle de Google, la durée, les destinataires, le transfert hors de l'Union et son encadrement, la sécurité, l'information du joueur, la fiche du prestataire et les sources.
- **R-G1, le message de 18h dans Chrome, acheminé par Google.**
  - Base légale : l'exécution du contrat (art. 6.1.b). L'abonnement est exempté de consentement au titre de l'art. 82.
  - Rôle de Google : un destinataire, pas un sous-traitant. Il n'y a ni Firebase, ni compte, ni contrat : seulement Web Push et nos clés VAPID.
  - Transfert : vers Google LLC, encadré par la décision d'adéquation du 10 juillet 2023 (D-043 point 3). Si elle tombe, le repli est de couper le message dans le navigateur ; le jeu reste jouable sans.
- **R-G2, la connexion avec Google, dans l'application et dans le navigateur.**
  - Portée demandée : `openid` seule. Nous gardons une empreinte avec clé de l'identifiant ; la connexion en cours vit 10 minutes, le code de retour une minute.
  - Bases légales : 6.1.b pour le compte, 6.1.f pour la protection de la connexion. Google y est un responsable distinct.
  - Le registre note ce qui manque encore : Scalingo, le message par Apple, la connexion Apple, TestFlight et Scaleway, à reporter depuis la carte des données avant la version publique.

**3. Rien de Google, ni d'ailleurs, chargé avant un toucher : remplie.**
- **Ce que sert `porte-web.ts`.** La page `/jouer/` reprend la règle de chargement de `index.html` : `default-src 'none'`, scripts, styles, images et polices en `'self'`, `connect-src` limité au serveur du jeu, plus `manifest-src 'self'` et `worker-src 'self'`. La page d'invitation et `sw.js` ont des règles fermées. Polices, icônes et manifeste viennent du jeu.
- **Dans le code.** Aucune bibliothèque, script ou SDK de Google dans `jeu/web/` ni dans `jeu/public/`.
- **La connexion.** C'est une navigation de la page entière vers `accounts.google.com`, et seulement après le toucher sur « Continuer avec Google ».
- **L'abonnement au message.** Il n'est pris qu'après « Recevoir le message de 18h » et l'accord de Chrome. Aux ouvertures suivantes, il est renvoyé seul seulement si cet accord est déjà donné, comme sur iPhone.
- **Les tests.** `tests/navigateur/porte-web.test.ts` passe ce jour, 23 sur 23, dans Chromium : toute demande vers une autre adresse est refusée et relevée, et la page de Google n'est atteinte qu'une fois, après le clic.

## Les mots exacts

À mettre dans `jeu/web/textes-web.js`, `WEB.n6.ajouts`, aux mêmes ancres `apres` :

Ligne du jeton (partie « Ce qui est gardé ») :
`'Ton navigateur garde un jeton de connexion : un code qui te reconnaît, pour que tu n’aies pas à te reconnecter. « Me déconnecter » et « Tout effacer » l’effacent. Il garde aussi deux marques : l’une pour ne te proposer l’icône qu’une fois, l’autre pour savoir si le message de 18h peut arriver ici. Pendant une connexion avec Google, il garde dix minutes au plus de quoi la finir.'`

Ligne du message (partie « Où, et chez qui ») :
`'Dans un navigateur, le message de 18h passe par Google, qui achemine les messages de Chrome. Ce qui t’arrive ainsi est chiffré : Google ne peut pas le lire. Il voit seulement qu’un message d’Elenchos arrive, et quand.'`

Les mêmes changements sont à faire ailleurs dans le worktree. Je n'y ai rien écrit, comme demandé :
- le commentaire de `textes-web.js`, lignes 104 à 106 ;
- `jeu/tests/navigateur/porte-web-serveur.test.ts`, lignes 284 et 285 ;
- `jeu/tests/interface/textes.test.ts`, ligne 174 ;
- `docs/etape-6/sortie/juridique.md`, lignes 226 à 229.

La ligne ajoutée dans `chemin-app-store.md`, juste après le tableau de la partie 5 :
« *Ajout du 23 décembre, en fin d'après-midi (Juridique) : Google est au registre, pour la ligne 14 et pour l'étape C du mercredi 23. Entrées R-G1 (le message de 18h dans Chrome, acheminé par Google) et R-G2 (la connexion avec Google) de `sortie/registre.md`.* »

**Le commit.** Il n'y a pas de commit à mon nom. Pendant que mes deux fichiers étaient indexés, un commit de la session principale (6bebbd2, « Rapports : revue de code des écrans… ») les a emportés tels quels. Ils sont sur la branche de travail et sur `main`, toutes deux à 6bebbd2 sur GitHub. Il ne restait rien à commiter.

**Non bloquant pour le père, à faire avant un deuxième proche dans le navigateur :**
- La page publique `/confidentialite` n'a pas les deux lignes. Pourtant, le texte dit qu'il est « aussi publié sur le site ». À corriger hors de la relecture d'Apple.
- Dans le navigateur, les lignes sur l'App Store et sur le Mac ne concernent pas le lecteur.
- « Tout effacer » laisse la marque de l'icône. C'est acceptable : elle ne porte aucun compte.

## Décisions antérieures touchées

Aucune n'est modifiée. Le travail applique D-011 (phrases sans genre), D-043 point 3, D-094 et D-099, et donne enfin un fichier au registre de P-12.

## Limites

- Je ne suis pas avocat. Ranger Google parmi les destinataires plutôt que parmi les sous-traitants, dans les deux entrées, est ma lecture : à faire confirmer.
- Plusieurs points sont de mémoire, faute d'avoir pu lire les pages de Google en entier ce jour : la certification de Google LLC au cadre UE–États-Unis, le rôle de Google Ireland pour les personnes de l'Union, l'arrêt du Tribunal du 3 septembre 2025 et le pourvoi pendant, la fabrication de l'icône par un serveur de Google.
- J'ai lu le code du worktree au commit 974d0d6. S'il change avant la fusion, il faut revérifier les sources du registre.
- Je n'ai pas lancé `porte-web-serveur.test.ts`, faute de base d'essai ici. Le test lancé simule le service d'envoi de Chrome ; ce que Chrome envoie lui-même à Google n'est pas couvert.
- À observer avec le père : ouvre-t-il « Qui, durée, droits » ? Comprend-il « jeton » ?
