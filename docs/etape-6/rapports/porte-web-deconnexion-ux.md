<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : deux questions de la version navigateur

## 1. Constat D : la marque part aussi quand la session disparaît sans geste

**Verdict : je valide ce comportement.** Il est juste pour le joueur. Il reste à l'écrire comme une seule règle : **la marque part avec l'abonnement du navigateur.**

**Ce que vit le joueur.**
- Une session qui disparaît sans geste le ramène à l'accueil. Il doit se reconnecter de toute façon.
- À la reconnexion, le jeu réessaie une fois sans rien demander, puisque Chrome a déjà donné son accord.
- Si rien n'a changé, l'écran redevient ce qu'il était : rien au compte à rebours, la phrase dans les Réglages.
- Si son navigateur a changé entre-temps, le message revient, et il n'a rien à faire.
- Pour le père, dans un vrai Chrome, la marque ne devrait jamais exister. Ce constat ne le touche que si le garde-fou se trompe.

**Pourquoi c'est juste.**
- La marque parle du navigateur, pas de la session. Elle sert seulement à ne pas redemander sans cesse un service que le serveur refuse. Un essai par session perdue, ce n'est pas « sans cesse ».
- Une session de compte dure 30 jours et se prolonge à chaque ouverture (`jeu/src/serveur/sessions.ts`, ligne 8). Une session qui disparaît sans geste, c'est donc un mois sans ouvrir le jeu, ou un geste fait dans une autre page. Après un mois sans jouer, un nouvel essai est plutôt souhaitable.
- Chaque mise en ligne qui change un fichier change déjà la version de la page, et donc donne déjà un nouvel essai. La session perdue n'en ajoute presque pas.
- Une règle en une phrase se garde vraie plus facilement que trois listes de cas.

**Le cas où la garde protège l'autre page.** Si le navigateur garde le jeton d'une autre session (un autre onglet, ou l'icône), rien ne part : ni l'abonnement, ni la marque. C'est juste aussi : l'autre session est vivante, et ce qu'on sait du navigateur reste vrai.

**Le coût.** Chrome peut retirer son accord à un site qu'on n'ouvre plus (je le dis de mémoire). Dans ce cas, le compte à rebours repropose « Recevoir le message de 18h ». S'il accepte, la phrase « ne peut pas arriver » revient juste après. La même chose arrive déjà à chaque nouvelle version. C'est une offre qu'il peut ignorer, et elle ne vient qu'une fois : c'est acceptable.

**Les phrases exactes.**
- À l'écran, rien ne change. Le bloc et les Réglages gardent : « Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même : ouvre Elenchos après 18h pour la révélation. »
- « Qui, durée, droits » reste vrai tel quel : « Il garde aussi deux marques : l'une pour ne te proposer l'icône qu'une fois, l'autre pour savoir si le message de 18h peut arriver ici. »
- La règle, à écrire au journal comme précision de D-099 point 2 : « La marque tombe aussi quand une session disparaît sans geste du joueur et que la page retire l'abonnement du navigateur. Elle reste si le navigateur garde la session d'un autre onglet ou de l'icône. Règle : la marque part avec l'abonnement du navigateur. »
- `jeu/CONTRAT.md`, ligne 934 : déjà juste.
- `jeu/web/natif-web.js`, commentaires des lignes 365 et 460 : Front-end les aligne. Ils ne citent que « Me déconnecter » et « Tout effacer ».
- Mon avis précédent (`porte-web-garde-fou-ux.md`, partie 1, point 6, troisième puce) se lit désormais avec ce troisième cas.

## 2. « Me déconnecter » avec deux onglets

**Verdict : garder « tout le navigateur ».** Pour le joueur, cela veut dire « tout le téléphone ». La phrase de l'écran ne change pas.

Le principe : **un geste du joueur s'applique à tout le navigateur ; un événement sans geste ne touche que sa propre page.**

Les deux options :
1. **Tout le téléphone (Recommandé)** : l'écran dit vrai, et rien du joueur ne reste ouvert sur un téléphone qu'il prête.
2. **Seulement cette page** : l'autre page garde son message, mais l'écran dit faux, et le téléphone reste connecté sans que le joueur le sache.

**Pourquoi, pour un joueur de 70 ans qui ne sait pas ce qu'est un onglet.**
- Pour lui, il n'y a ni onglet ni session. Il y a « Elenchos sur mon téléphone », qu'il l'ouvre par l'icône, par Chrome ou en touchant de nouveau le lien. « Seulement cette session » lui demande de savoir laquelle il quitte, et il ne peut pas le savoir.
- L'écran le promet : « Sur ce téléphone… ». Avec « seulement cette session », la phrase deviendrait fausse justement dans ce cas. Il se déconnecte, touche l'icône le lendemain et se retrouve connecté. À 18h, le message arrive. Il en conclut que le bouton ne marche pas.
- Ces raisons de toucher « Me déconnecter » sont mes hypothèses : prêter ou donner le téléphone, changer de compte Google, arrêter un temps, ou réparer sur le conseil de son fils (« déconnecte-toi et reconnecte-toi »). Toutes demandent que tout s'arrête. Le prêt compte le plus : ses réponses sont des opinions politiques.
- La réparation par « déconnecte-toi, reconnecte-toi » ne marche proprement qu'avec « tout le téléphone ». Après, il reste une seule session et un seul abonnement. Avec « seulement cette session », la session de l'autre page et son abonnement resteraient derrière.
- C'est la règle ordinaire du web. La plupart des sites gardent la connexion dans un cookie commun aux onglets, et se déconnecter dans l'un déconnecte les autres.
- Le jeu traite déjà un navigateur comme un seul joueur : un seul jeton gardé, et un seul message par navigateur, même pour deux comptes (C8). « Seulement cette session » ne rendrait pas pour autant un téléphone partageable.
- Le coût est annoncé et se répare. L'autre page perd le message, puis demande la connexion à sa prochaine ouverture. Il se reconnecte avec Google en deux touchers, et « Rien n'est effacé. »

**Ce qu'il manque pour que la phrase soit vraie jusqu'au bout.** Aujourd'hui, « tout le navigateur » veut dire : le jeton gardé, l'abonnement et la marque partent. Deux choses manquent.
1. **Ce qui marche par accident doit devenir la règle.** Aujourd'hui, tout le navigateur n'est déconnecté que parce que le serveur répond « ok » même sans session (constat 1). Il faut l'écrire dans C6 et le prouver par un test où le faux serveur répond comme le vrai. La garde des onglets ne vaut que sans geste du joueur (un refus `non_connecte`, une session disparue). Elle ne vaut jamais pour « Me déconnecter », quel que soit l'état de la page. À faire avant un deuxième joueur.
2. **Les autres pages doivent suivre.** Une page qui tient une autre session vivante reste connectée, en mémoire, tant qu'on ne la recharge pas. Sur un téléphone prêté, la personne qui passe sur cette page voit le jeu du joueur. Ce qu'il faut : quand une page du jeu revient au premier plan et trouve le téléphone déconnecté, elle se déconnecte aussi, ferme si possible sa session au serveur, et montre l'accueil. Front-end choisit le moyen, mais une simple erreur de lecture du stockage ne doit jamais déconnecter la page. Gravité faible : il faut deux sessions vivantes, ce qui est rare (seconde revue, partie 5). À faire avec le point 1 ; si c'est trop coûteux, l'écrire comme limite dans C6.

**Les phrases exactes.**
- L'écran, inchangé (`jeu/web/textes-web.js`, ligne 63) : titre « Te déconnecter ? » ; texte « Sur ce téléphone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. Rien n'est effacé. » ; boutons « Me déconnecter » et « Annuler ».
- « Qui, durée, droits », inchangé et toujours vrai : « « Me déconnecter » et « Tout effacer » l'effacent. »
- C6 de `jeu/CONTRAT.md`, je propose de remplacer la puce « Le jeton rangé est commun » par : « **Le jeton rangé est commun** aux onglets du navigateur et à la fenêtre de l'icône installée. Sans geste du joueur (un `non_connecte`, une session disparue), une page qui trouve rangé le jeton d'une autre session ne touche ni à ce jeton, ni à l'abonnement du navigateur, ni à la marque du garde-fou. Un `non_connecte` n'efface le jeton rangé que s'il est encore celui que la demande a envoyé ; une page qui n'a plus de jeton n'en efface aucun. **« Me déconnecter », touché et confirmé, déconnecte tout le navigateur**, depuis n'importe quelle page : le jeton rangé part, quel qu'il soit, puis l'abonnement du navigateur et la marque. Les autres pages du jeu montrent l'accueil à leur prochain retour au premier plan. C'est ce que dit l'écran (« Sur ce téléphone… »). Dans l'application, le trousseau n'est qu'à elle : rien ne change. » Cette puce corrige aussi la phrase trop large relevée par la seconde revue (constat 3).
- La ligne à dire au porteur après coup (D-102), selon ses règles d'écriture : « Si votre père touche « Me déconnecter », le jeu s'arrête sur tout son téléphone, comme l'écran le lui dit, même s'il l'a ouvert à deux endroits. Il se reconnecte avec Google, et rien n'est perdu. »

**Les constats de la seconde revue.**
- Constat 1 : le comportement devient la règle. Sa première correction reste à faire (le faux serveur répond « ok » à `POST /api/deconnexion`), avec un test qui prouve que tout le navigateur est déconnecté. Sa seconde moitié (« si UX choisit seulement cette session ») n'a plus d'objet.
- Constat 5 : il ne concerne plus que le chemin sans geste (le refus `non_connecte`). Mon choix ne le change pas ; c'est à Front-end d'en juger.

## Décisions antérieures touchées

- **D-099 point 2** (ratifié par D-105 point 1) : précisé par un ajout, pas renversé. Il disait que la marque tombe « à la version suivante du jeu, à « Me déconnecter » et à « Tout effacer » ». On ajoute : « et quand une session disparaît sans geste, si la page retire l'abonnement du navigateur ». À inscrire par délégation (D-102 point 1), renversable.
- **D-108 point 5** : fermé par la question 2, si l'orchestrateur retient cet avis.
- **D-102 point 3** : non touché. Rien n'est effacé pour de bon, et ni la promesse ni la vision ne bougent. La délégation suffit donc.
- Hors du journal : C6 de `jeu/CONTRAT.md` (réécrite ci-dessus) ; mon avis `porte-web-garde-fou-ux.md`, partie 1, point 6 (complété).
- Lien d'abord ou application (D-005, D-094) : non touché. La question n'existe que dans la version navigateur. L'application iPhone n'a qu'une page, et sa phrase « Sur cet iPhone… » vise déjà tout l'appareil.

## Limites

1. Je n'ai rien vu sur un vrai téléphone Android. Ce que je dis de la façon dont Chrome garde ou recharge les vieux onglets et la fenêtre de l'icône vient de ma mémoire : la fréquence du cas du point 2 est une estimation.
2. Que Chrome retire son accord à un site qu'on n'ouvre plus vient aussi de ma mémoire. Front-end peut le vérifier ; cela ne change pas le verdict.
3. Pendant le nouvel essai d'abonnement, d'après le code, les Réglages montreraient l'interrupteur au lieu de la phrase, en général une seconde, au pire 20. Il ne le verrait que s'il ouvre les Réglages juste après s'être reconnecté. Je l'ai lu dans le code, pas vu.
4. Je n'ai pas vérifié qu'un joueur de 70 ans compte l'icône dans « ce téléphone ». À observer chez le père, sans provoquer le geste : s'il touche un jour « Me déconnecter », lui demander pourquoi, et ce qu'il attendait ensuite.
5. Deux joueurs sur un même téléphone Android (un couple, par exemple) ne sont pas servis par la version navigateur : un seul jeton, un seul message. Avec « tout le téléphone », ce cas devient visible, puisque l'un déconnecte l'autre. S'il se présente dans la famille, c'est une question de produit à poser à part.
6. Vu en passant, non étudié : « Tout effacer », touché dans une page dont la session vient de mourir, semble ramener à l'accueil sans rien effacer et sans le dire (`jeu/public/ecrans/reglages.js`, ligne 292). Le délai pour tomber dans ce cas semble le même que pour le constat 1, environ une seconde. Front-end devrait le vérifier avant un deuxième joueur.
7. La règle ordinaire du web (un cookie commun aux onglets) est un constat général, pas une étude des sites qu'utilise le père.

## Fichiers lus

- `/home/user/elenchos/.claude/agents/ux.md`
- `/home/user/elenchos/CLAUDE.md`
- `/home/user/elenchos/docs/decisions.md` (en entier, D-099, D-102, D-105 et D-108 en détail)
- `/home/user/elenchos/docs/projet.md`
- `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue.md`
- `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-garde-fou-ux.md`
- `/home/user/elenchos/jeu/web/natif-web.js`
- `/home/user/elenchos/jeu/web/textes-web.js`
- `/home/user/elenchos/jeu/public/app.js`
- `/home/user/elenchos/jeu/public/client.js`
- `/home/user/elenchos/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/jeu/public/ecrans/repondre.js`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts`
- `/home/user/elenchos/jeu/src/serveur/sessions.ts`
- `/home/user/elenchos/jeu/CONTRAT.md` (partie 12, C1 à C11)
- `/home/user/elenchos/docs/etape-6/sortie/porte-web-allumer.md` (recherche ciblée)

Je n'ai modifié aucun fichier, et je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir ».
