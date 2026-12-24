<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, septième tour : la revue de code

Copie `(copie du lot A)`, de `78f2c9a` (exclu) à `163b0b1`, six commits. Relecture sur un autre modèle que celui de l'auteur.

## Verdict : OK avec corrections

Rien de bloquant. Les deux constats et les quatre remarques du tour précédent sont corrigés, et les gardes que j'ai cassées font toutes tomber leurs tests. Une correction, petite : « C'est fait. À 18h. » prend la main deux fois pendant le geste, pas une, et le test ne le voit pas.

## Les vérifications, sur `163b0b1`

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, base jetable au port 55042 | 655 sur 655 (119 s) |
| Navigateur, part 1 (5 fichiers) | 111 sur 111 (137 s) |
| Navigateur, part 2 (8 fichiers) | 206 sur 206 (211 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (198 s) |

- Navigateur : 475 tests, soit 467 et les 8 nouveaux. Aucun sauté, aucun annulé, tout au premier passage.
- Le test instable a passé dans la suite entière. Seul, il a échoué 1 fois sur 8 (point 3 plus bas).
- Les fichiers changés sont les six annoncés : `app.js`, `ecrans/aujourdhui.js`, `ecrans/repondre.js` (un commentaire seul) et trois fichiers de test. Ni `entree.js`, ni les textes, ni le serveur.
- Aucun mot nouveau : « Aujourd'hui » est le nom de l'onglet, « Trop de demandes… » existait.

## Ce que le rapport dit corrigé

| Point | Corrigé | Ce que j'ai vu |
|---|---|---|
| Constat 1, deux phrases hors ligne | oui | `aujourdhui.js`, `enPanne` : le titre est caché sous tout message du réseau |
| Constat 2, « Bientôt ici » au chargement | oui | `enChargement` ; filmé sur cinq issues, « Bientôt ici » ne paraît jamais hors « introuvable » |
| Remarque 5, la 429 | oui | joué : la phrase prévue, la main sur le titre |
| Remarque 6, la main dans une feuille | oui | `app.js`, `gesteTenuDansLaFeuille` ; aucune feuille n'a de bouton qui change de nom ou disparaît en restant ouverte |
| Remarque 7, les bornes du test | oui | les heures sont lues dans la page ; un essai hors temps se refait |
| Remarque 9, la ligne de 18h | oui, avec le constat 1 | elle ne reprend plus la main à un redessin plus tard |

**L'écran vide ne reste jamais vide pour toujours**, avec un serveur cohérent. Joué, le jour retenu puis lâché :

| Issue du jour | Ce qui suit l'écran vide |
|---|---|
| erreur 500 | la phrase du serveur muet, « Réessayer », la main sur le titre |
| 429 | « Trop de demandes… », « Réessayer », la main sur le titre |
| coupure | la phrase du serveur muet, « Réessayer », la main sur le titre |
| session perdue, l'état le confirme | l'accueil, la main sur son titre, une seule demande du jour |
| onglet Le Cercle, puis retour, pendant l'attente | l'écran vide, puis l'attente de 18h, la main sur son titre |

**Le titre caché rend la main au titre de l'étape** dans tous ces cas. Une exception, à la remarque 2.

## Les constats

**1. « C'est fait. À 18h. » prend la main deux fois pendant le geste, et le test accepte n'importe quel nombre.**
- **Lieu** : `jeu/public/app.js`, `abonner` (l. 485) et `abonnerLeNavigateur` (l. 752), puis le `finally` de `recevoirMessage` (l. 459) et de `recevoirDansLeNavigateur` (l. 701). Le test : `jeu/tests/navigateur/aujourdhui-attente.test.ts`, vers la ligne 600, `assert.ok(prises >= 1)`.
- **Ce qui ne va pas** : au succès, l'écran est dessiné deux fois de suite avec la ligne. Chaque dessin crée une ligne neuve et lui donne la main. Le rapport dit « une fois ».
- **Preuve** : compté dans la page, sur iPhone SE comme dans Chrome : 2 prises de main après « accepté », 1 après « refusé ».
- **Portée** : les deux dessins se suivent dans la même tâche, donc VoiceOver n'entend sans doute qu'une lecture. Je ne peux pas l'entendre. Ce n'est pas une régression : avant ce tour, c'était déjà deux.
- **Correction** : ne pas dessiner dans `abonner` et `abonnerLeNavigateur` quand ils sont appelés par le geste (le `finally` dessine déjà). Puis faire dire au test le nombre exact : 1.

## Les remarques

**1. Plus tard, la main tombe sur la page.** C'est le prix annoncé par le rapport, et je le confirme. Après un retour au premier plan, la ligne est remplacée et rien ne reprend la main. La règle du reste du jeu est « jamais sur la page ». Une suite possible : donner alors la main au titre de l'écran. À faire dire à UX.

**2. Un toucher pendant l'écran vide fait perdre la main à l'arrivée de l'étape.** Joué : un doigt posé sur l'écran vide, puis le jour arrive ; la main est sur la page, pas sur « Aujourd'hui · mercredi ». La cause est `titreTenu`, que tout toucher éteint (`app.js`, l. 100). Le défaut existait avec « Bientôt ici ». La règle du lot 7 écrans ne le corrige pas si le titre caché est gardé.

**3. Un serveur incohérent fait tourner l'écran vide en boucle.** Si le jour répond « non connecté » ou « mauvaise étape » alors que l'état dit toujours « en jeu », l'onglet relit l'état, puis le jour, sans fin : environ 250 demandes en 2,5 s, l'écran vide. Le code est le même qu'à `78f2c9a` ; avant, la boucle montrait « Bientôt ici ». Le vrai serveur est cohérent sur ces deux cas (lu dans `routes/etat.ts` et `routes/aujourdhui.ts`). Une borne au nombre de relectures suffirait.

**4. Le test instable a sa cause dans le test, pas dans le jeu** (point 3 plus bas).

**5. Une 429 du jour, puis l'état qui ne répond plus.** Le bandeau dit « Elenchos ne répond pas » à l'œil, et le titre caché dit « Trop de demandes » à VoiceOver. Lu dans le code, non joué, rare.

**6. « Réessayer » sous « Elenchos réessaie tout seul. »** reste à trancher par UX. Le rapport le dit.

**7. Le rapport dit « aucun fichier partagé n'est touché ».** `app.js` l'est, dans `rendre`, que le lot 7 écrans change aussi. Le rapport le dit plus bas (« à faire à la main ») ; la première phrase est à corriger.

**8. La contre-épreuve c235 fait tomber quatre tests, pas un.** Sans le titre caché, les trois écrans de panne perdent aussi la main. C'est une garde de plus, pas un défaut.

## Les contre-épreuves refaites

Huit sur treize, dans ma copie, une à la fois, le fichier rendu après chacune. Toutes sont prises. Ce sont mes propres casses, d'après la description du rapport, pas les fichiers de l'auteur.

| | Ce que j'ai cassé | Tests qui tombent |
|---|---|---|
| c232 | le titre caché sous le seul serveur muet | le test hors ligne, seul |
| c233 | plus d'écran vide | le jour lent, seul |
| c235 | l'écran vide sans titre | le jour lent, et les trois pannes (429, 500, muet) |
| c237 | la 429 dite comme le serveur muet | le test 429, seul |
| c238 | sans la règle de la main dans la feuille | « Copier l'adresse » et « Préparer le fichier » |
| c240 | sans l'annulation du toucher | « le clic au clavier est avalé (doigt à 17 ms, clavier à 464 ms du voile) » |
| c241 | la ligne reprend la main à chaque redessin | iPhone et Chrome |
| c244 | le geste jamais en cours dans le navigateur | les deux tests de Chrome |

Non refaites : c234, c236, c239, c242, c243.

## Le test instable (« le joueur inscrit : ni carte… »)

- **Il échouait avant ce tour : confirmé.** Avec le code de `78f2c9a` remis dans ma copie : 1 échec sur 10. Avec le code de ce tour : 1 sur 8. Aucun des fichiers en cause n'a changé dans ce tour.
- **La cause** : `jeu/tests/navigateur/entree.test.ts`, ligne 560. Le faux serveur de ce fichier ne sert pas `GET /api/rejoindre` ; il répond « introuvable » (l. 114). Le jeu montre donc l'écran Rejoindre le temps d'un aller-retour, puis oublie le défi, relit l'état et rouvre le lien.
- **Preuve**, relevée dans la page à l'échec : le clic sur « Continuer » à 969 ms, Rejoindre à 971 ms, l'écran du lien à 981 ms, le défi revenu au texte 1 à 991 ms. Le test attend Rejoindre, qui n'a existé que 10 ms. Il passe quand il l'attrape, ou quand le jeu s'y trouve encore.
- **Correction**, hors de ce tour : faire servir `GET /api/rejoindre` par le faux serveur. Le jeu n'est pas en cause.

## L'écran vide, comparé à celui du lot 7 écrans (`2a7b5f4`)

Les quatre différences sont justes.

| | Ce que dit le rapport | Vérifié |
|---|---|---|
| 1 | Le sien a un titre caché, dans `enChargement` ; l'autre n'a pas de titre | oui, `aujourdhui.js` l. 170 dans `(copie du lot 7 écrans)` |
| 2 | L'autre change la règle de la main (`titrePose`) ; son `rendre` n'a ni les feuilles ni les choix | oui ; les deux règles s'accordent, sauf la remarque 2 |
| 3 | Leur relevé lirait « Aujourd'hui » là où il attend un écran sans mot | oui : il lit tout le texte de l'écran, sans les onglets ni le bandeau |
| 4 | Leur test « sans réseau à l'arrêt » attend un écran vide et occupé | oui, ligne 548 de leur test |

**À garder : la version du lot A.**
- **La raison** : chez le lot 7 écrans, un jour qui ne répond pas ne range rien. L'écran reste vide pour toujours, sans mot ni bouton. Leur test l'écrit comme « une limite dite au porteur ». Le lot A montre la phrase du système et « Réessayer ».
- **Le titre caché tient avec les deux règles de la main.** L'écran sans titre du lot 7 écrans, lui, a besoin de `titrePose` : sans elle, la main tombe sur la page (c235).
- **À faire à la fusion** :
  - garder `aujourdhui.js` du lot A, et y reporter ce que le lot 7 écrans ajoute autour (le défi arrêté) ;
  - faire retirer `.cache-a-l-oeil` par leur relevé ;
  - réécrire leur test « sans réseau à l'arrêt » sur l'écran de panne, et le dire au porteur, puisque la limite qu'on lui a dite change ;
  - fusionner `rendre` à la main. `titrePose` peut rester si d'autres écrans du lot 7 écrans en ont besoin.
- **Un doute** : VoiceOver lira « Aujourd'hui », puis « Aujourd'hui · mercredi », à chaque ouverture. Je ne peux pas l'entendre. La version sans titre a un document d'UX derrière elle, que je n'ai pas lu ; le titre caché vient de la revue du tour précédent. À faire trancher par UX.

## Migration : non

Ni code du serveur, ni fichier de base.

## Limites

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver et TalkBack ne sont jamais entendus : tout ce qui touche à « relu » ou « lu deux fois » est compté en prises de main dans Chromium.
- Un serveur qui se tait quinze secondes n'est pas joué. Seule la coupure immédiate l'est ; le délai est lu dans `client.js`.
- Le thème sombre, le texte agrandi et 393 × 852 ne sont pas vérifiés pour l'écran vide.
- Cinq contre-épreuves sur treize ne sont pas refaites.
- La remarque 5 est lue dans le code seulement.
- La boucle de la remarque 3 est jouée avec un faux serveur incohérent. Je n'ai pas vérifié qu'une 429 l'arrête.
- La fusion avec le lot 7 écrans n'est pas essayée. Leur copie a avancé depuis `2a7b5f4` (elle est à `73c1245`) ; j'ai comparé à `2a7b5f4`, comme le rapport.
- Je n'ai rien lu sous `docs/` hors des quatre fichiers demandés.
- Mes sondes vivaient dans `(copie de sonde de la revue)`, retiré. Les sorties des tests sont dans `(scratchpad de la session) rev42/`.
- La base est arrêtée et `(base jetable de la revue)` est effacé. La copie est sur `163b0b1`, sans changement ; rien n'est commité ni poussé.
