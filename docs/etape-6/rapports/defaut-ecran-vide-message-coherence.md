<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le message sur l'écran vide : la relecture de Cohérence

**Verdict : compatible avec réserves.** Aucune ligne rouge touchée, aucun secret dit, QCM au format. Mais la version A ne peut pas partir en l'état : la troisième revue qu'elle invoque n'existe pas au dépôt, deux de ses phrases en dépendent, et D-188 ne dit pas encore ce que le message fait. La version B part après les corrections 3, 4 et 7.

Livrable relu : `docs/etape-6/message-defaut-ecran-vide.md`.

## Corrections

### À faire avant tout envoi

**1. « relue trois fois cette nuit » (version A) : la troisième revue n'est pas au dépôt.**
- Livrable : « La correction est écrite, testée sur ordinateur, et relue trois fois cette nuit. » Les renvois citent `ouverture-refusee-revue-de-code-3.md`.
- Source : ce fichier n'existe pas dans `docs/etape-6/rapports/` (seules `-revue-de-code.md` et `-revue-de-code-2.md` y sont). Le livrable le dit lui-même en italique (« suppose la troisième revue sans correction »).
- Second point, de fond : les trois revues n'ont pas lu le même code. La première a lu `43d3d28c`, la seconde `bb446dba`, la troisième lira `8bfb9f80`. L'état qui part n'aura été relu qu'une fois, par une revue « courte » (Vérificateur, condition 2). Et les deux premières ont chacune trouvé un défaut (la boucle à deux cercles, puis le constat 1) : c'est la raison que le Vérificateur garde contre l'ajout (« chaque tour de correction a créé un défaut dans le tour précédent »). Le message ne le dit pas.
- Correction proposée : « relue trois fois cette nuit ; les deux premières relectures ont chacune trouvé un défaut, corrigé depuis ; la troisième n'a rien trouvé. » Si la troisième revue laisse une correction, la version A ne part pas (D-188 point 6).

**2. « D'après nos relectures, le jeu ne change pas tant qu'il marche normalement » : vrai d'un état antérieur.**
- Source : seconde revue, « Tant qu'aucune ouverture n'échoue, la table est vide et le code suit le même chemin que `main` ». Elle lisait `bb446dba`, par lecture seule.
- Depuis, `8bfb9f80` a changé le frein et sa levée (« lisent maintenant la même heure », `dernierAujourdhui()`, 36 lignes changées dans `deviner.js`). Aucun rapport ne redit la propriété sur ce commit.
- Correction : la phrase ne tient que si la troisième revue la confirme en toutes lettres sur `8bfb9f80`. À ajouter à son brief, et à la condition 2 de D-188. La même phrase est dans l'option 1 du QCM A.

**3. « Nous avons essayé ces deux gestes sur un ordinateur, pas sur un vrai iPhone » : un peu plus que le rapport.**
- Source (`ouverture-refusee-geste-et-seconde-correction.md`) : recharger la page est essayé. « Quitter pour de bon » est une simulation (« la page est fermée, puis une page neuve s'ouvre »), et le rapport ajoute ce qu'elle ne prouve pas : « que balayer l'application dans le sélecteur tue bien la vue web et la relance de zéro ». Serveur simulé, Chromium.
- La phrase n'est pas fausse, mais « essayé ces deux gestes » laisse croire que le geste de l'iPhone a été fait. Dans la version A, « ces deux gestes » suit aussi deux autres gestes (Le Cercle, sortir un instant) : le renvoi est ambigu.
- Correction : « Nous avons essayé de recharger la page, sur un ordinateur. Quitter le jeu pour de bon, nous l'avons seulement imité sur un ordinateur : nous ne l'avons pas fait sur un vrai iPhone. »
- Conséquence dans le QCM B, option 1 : « un geste débloque le joueur » est plus affirmé que le corps. Proposé : « un geste devrait débloquer le joueur ».

**4. La phrase sur la personne d'Apple (version B) : conclusion hors sources.**
- Livrable : « La personne d'Apple ne joue que dans un cercle de démonstration : la situation de notre essai ne s'y présente pas. »
- Source citée : D-117, une incise dans un « Pourquoi » (« le cercle de démonstration, son seul cercle »). Elle décrit le compte au départ. Elle ne dit pas que le relecteur ne peut ni créer ni rejoindre un autre cercle.
- UX l'avait écartée : « Je ne l'ai pas mise : ce n'est pas vérifié », « si Back-end le confirme ». Aucune confirmation de Back-end au dossier.
- Le rapport du défaut donne d'autres causes que les trois cercles : « Des départs dans la journée peuvent produire la même bascule ». La phrase est littéralement vraie (« la situation de notre essai »), mais le porteur lira « Apple ne verra pas le défaut », que rien n'établit.
- Correction, deux options : (a, recommandée) faire confirmer par Back-end en une ligne, puis écrire « Le compte de démonstration que nous donnons à Apple n'a qu'un cercle ; notre essai en demandait trois. Nous ne pouvons pas exclure qu'elle le voie par un autre chemin. » ; (b) retirer la phrase. Justification de (a) : le porteur posera la question, et la réponse honnête tient en deux phrases.

**5. D-188 point 4 modifié sans que le livrable le dise.**
- D-188 point 4 : « Le message lui donne une phrase prête, à garder en réserve. »
- Version A : la phrase n'est pas dans le message ; elle ne vient qu'après l'option 2. Après l'option 1, le porteur ne la reçoit jamais. Les renvois du livrable ne signalent pas cet écart (UX l'avait signalé : « C'est à inscrire »).
- Or la phrase reste utile après l'option 1 : la version 25 reste sur son iPhone jusqu'à la 26, une page Chrome déjà ouverte garde l'ancien code jusqu'au rechargement (rapport, point b), et même corrigé « l'écran ne dit toujours rien ». La phrase prête marche dans les deux cas (UX).
- Correction, deux options : (a, recommandée) la donner après sa réponse, quelle qu'elle soit, avec le conseil de la garder en réserve : c'est le plus près de D-188 point 4 ; (b) garder « après l'option 2 seulement » et l'inscrire à D-188 comme écart. Dans les deux cas, changer la note en italique et les renvois.
- La version A ne dit rien non plus du conseil de ne pas prévenir les proches (« sa décision », point 4). À joindre à la phrase prête quand elle est donnée.

### À corriger, sans bloquer

**6. « les sept conditions de D-188 » : D-188 en écrit six.** Le point 6 annonce sept conditions et en liste six entre parenthèses ; la septième du Vérificateur est l'heure limite, devenue « 7h00 ». À numéroter au journal, ou écrire « six conditions, avant 7h00 » aux deux endroits.

**7. Version B, « ce soir » : une condition non dite.** « Nous recommandons d'envoyer ce soir, comme prévu. » L'annonce du lundi ne permet l'envoi du 28 que « si vous avez joué dimanche soir avec la version 25, et si la nouvelle application est sur votre iPhone avant midi ». UX l'a noté (limite 7). À ajouter à l'italique de tête : si la 26 arrive après midi, « ce soir » devient « mardi 29 » dans le message et dans le QCM, et l'option 2 est à récrire (même date).

**8. La puce de l'annonce : son statut n'est pas dit.** Le porteur a lu l'annonce le 27 (D-183). Le livrable ne dit pas si la puce lui est envoyée ou seulement versée au fichier. D-102 point 2 demande que chaque version soit « annoncée au porteur avant, avec ce qu'elle contient » : le message A le fait. Proposé : écrire que la puce met le fichier à jour pour la trace, sans nouvel envoi ; ajouter son renvoi dans l'annonce (demande d'UX) et une ligne dans « Pour l'équipe ».

**9. Renvois.** Retirer ou conditionner `-revue-de-code-3.md` tant qu'il n'existe pas. Ajouter que la version A modifie D-188 points 2, 3 et 4.

### Vérifié, sans écart

- **D-082** : aucun code de décision ni sigle dans les corps ; renvois à la fin ; message seul, question après « J'ai lu ».
- **D-102 point 2** : « C'est votre réponse qui décide de l'ajout » ; « Je suis prêt. » garde son sens (annonce : « nous dira seulement que vous êtes devant votre PC »). « Nous ne mettons rien en ligne pendant la relecture d'Apple » : fidèle.
- **D-102 point 3, D-110 point 3** : l'envoi reste posé au porteur (version B) ; la version A ne le déplace pas.
- **D-182 point 1** : « mardi 29 au plus tôt », « mercredi 30 […] dernière date prudente » : fidèles. **D-188 point 3** : moment, options, « nouvelle annonce et votre accord » : fidèles.
- **D-183 point 2** : son « allez-y » ne couvre pas la correction ; le message ne prétend pas le contraire.
- **Faits exacts** : la description de l'écran (titre, nom du cercle, ni carte ni bouton ni message) ; « Aller sur Le Cercle puis revenir, ou sortir du jeu un instant, n'y change rien » (les deux testés sur `main`) ; « jusqu'au lendemain à 18h, et perdre sa réponse » (refus après 18h10) ; « Avec elle, aller sur Le Cercle puis revenir suffit. L'écran, lui, ne dit toujours rien » ; « ni les mots à l'écran, ni la base » (le diff ne touche que `deviner.js` et son test) ; « Chrome la reçoit quand on recharge la page » ; « nous ne savons pas à quelle fréquence » (« rare » n'est écrit nulle part, D-188 point 1).
- **« des proches qui répondent juste avant 18h »** : simplification raisonnable de « réponses fermées avant 18h mais enregistrées dans les secondes qui suivent ». **« le jeu ouvert à 18h »** : déduit de l'ouverture automatique vers 18h00:01 ; hypothèse raisonnable, je la laisse.
- **Rien de caché n'est dit** : aucun sujet de texte, aucun nombre de cercles de vrais joueurs (« joueur inventé » est écrit), aucune mention de l'Assemblée, ni « jeudi » ni « Famille » des rapports.
- **QCM** : recommandée en premier dans les deux ; en-têtes « Correction » (10 signes) et « Envoi Apple » (11) ; libellés de 3 ou 4 mots hors « (Recommandé) » ; une ligne de justification par option.
- **Vocabulaire** : cercle, texte du jour, deviner, répondre, proches : tenus. **Lignes rouges** : aucune en jeu (ni désaccord mis en scène, ni pourcentage, ni réponse d'un joueur).

## Ce que D-188 doit dire de plus

1. **Titre et point 2** : « la version de lundi ne change pas » ne vaut plus que si la voie du matin est fermée ou refusée. Le dire dans le point 2 lui-même (« modifié par le point 6 »), pas seulement six lignes plus bas.
2. **Point 2, les raisons** : retirer « sa seconde revue n'est pas finie » et « elle touche l'ouverture automatique que tous les joueurs traversent », tombées (Vérificateur, verdict revu). Les remplacer par la phrase du message B : elle n'a pas passé toutes ses vérifications à temps. Garder « vue ni sur un iPhone ni dans WebKit ».
3. **Point 1, les gestes** : « lu dans le code […] (à essayer avant le message) » est périmé. Écrire : recharger essayé dans Chromium ; quitter et rouvrir simulé par une page neuve ; rien sous Capacitor, iOS ni sur l'appareil. Ajouter le rapport `ouverture-refusee-geste-et-seconde-correction.md` aux sources.
4. **Point 4** : l'issue de la correction 5 (phrase donnée après la réponse, dans tous les cas ou après l'option 2 seule) ; et le conseil de ne pas prévenir, dit avec son coût dans la version B.
5. **Point 6** : les conditions numérotées, avec leur état à 7h00 ; la troisième revue (fichier, verdict, et sa confirmation que le parcours normal suit `main` sur `8bfb9f80`). Corriger « une ligne et un test » : le remède appliqué n'est pas celui de la revue (celui-ci rouvrait une boucle, 923 envois en 2 secondes), et le diff fait 36 lignes dans `deviner.js`.
6. **La phrase sur Apple** : sa source et son statut (confirmée par Back-end, ou retirée).
7. **La puce** : ajoutée à une annonce déjà lue ; l'« allez-y » de D-183 point 2 (« tout le contenu de l'annonce ») ne la couvre pas, la réponse au QCM si.
8. **Version B** : « ce soir » sous les deux conditions de l'annonce.
9. **Le livrable** (`docs/etape-6/message-defaut-ecran-vide.md`) et le rapport d'UX parmi les sources ; puis la version partie et la réponse du porteur.

## Décisions antérieures touchées

- D-188 points 2 et 3 : modifiés par la version A ; signalé par D-188 point 6, pas par les renvois du livrable.
- D-188 point 4 : modifié par la version A ; non signalé par le livrable, non inscrit.
- D-183 point 2 : complété (la réponse au QCM A vaut « allez-y » pour l'ajout) ; inscrit au point 6.
- Aucune autre.

## Limites

- **Lecture partielle des sources.** Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` dans le temps donné. Lus : D-082, D-102, D-110, D-182, D-183, D-188, la ligne de D-117 citée, l'annonce du lundi, les cinq rapports `ouverture-refusee-*` utiles, le verdict revu du Vérificateur et le rapport d'UX. Le §9 est jugé de mémoire de sa matière, pas ligne à ligne.
- **D-117** : je n'ai lu que l'incise « son seul cercle ». Je n'ai pas vérifié si une autre entrée dit que le relecteur d'Apple peut créer ou rejoindre un cercle. Back-end peut trancher en une ligne.
- **Je n'ai lu aucun code.** « Le diff ne touche que deux fichiers » et « le parcours normal suit `main` » viennent des rapports.
- **La première revue de code** n'est pas ouverte : je ne sais pas si elle date bien de « cette nuit ». À vérifier avant d'écrire « trois fois cette nuit ».
- **Je ne sais pas si D-187 est dans la version qui part.** Le rapport du défaut dit que sa refonte « peut faire disparaître la bascule du deuxième cas ou en changer la fréquence » : si elle y est, « trois cercles » décrit un essai fait sur un autre arbre. La condition 3 de D-188 doit le couvrir.
- **À tester avec de vraies personnes** : la phrase prête (« ferme complètement le jeu »), comme le dit UX ; et le geste sur un vrai iPhone, que personne n'a fait.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.
