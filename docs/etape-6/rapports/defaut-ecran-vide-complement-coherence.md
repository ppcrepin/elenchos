<!-- Cohérence, le complément de l'écran vide, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le complément de l'écran vide : la relecture de Cohérence

**Verdict en une ligne : compatible avec réserves. Rien ne modifie une décision, la promesse et D-065 point 1 ne sont pas touchés, le statut « lu dans le code, sans l'essayer » est exact ; deux phrases sont à retoucher avant l'envoi, parce qu'elles disent plus que les sources.**

Texte relu : `docs/etape-6/message-defaut-ecran-vide.md`, section « Le complément » et option 1, contre les trois rapports cités et D-188.

## Corrections avant l'envoi, mot pour mot

**1. « Un proche répond » n'est pas ce que dit la source.**
- Complément : « Dans les deux cas, il faut aussi qu'un proche réponde au même instant, à une fraction de seconde près. »
- Front-end : « Une cause possible est une réponse de proche **enregistrée** entre les deux. » Après 18h, une réponse ne compte plus pour les cartes du jour (règle 6). Il s'agit d'une réponse envoyée avant 18h et enregistrée quelques secondes après.
- Correction : « Dans les deux cas, il faut aussi que la réponse d'un proche, envoyée juste avant 18h, soit enregistrée à cet instant précis, à une fraction de seconde près. »

**2. « Reste vide » est trop sûr.**
- Complément : « Avec elle, l'écran Aujourd'hui reste vide. »
- Front-end : si la relecture lancée par « Continuer » arrive après celle du refus, « K repart alors sans geste, comme sur `main` […]. Cela dépend du réseau. »
- Correction : « Avec elle, l'écran Aujourd'hui peut rester vide. »

**3. Vocabulaire (mineur).**
- Complément : « le jeu arrête sa partie ».
- Le mot du projet est « manche ». UX dit que c'est une paraphrase, faute d'avoir lu l'écran.
- Correction proposée : « le jeu ferme sa manche de la veille, et il touche « Continuer » ». À laisser tel quel si l'orchestrateur juge « partie » plus clair pour le porteur : ce n'est pas une erreur de fond.

## Ce qui est juste, vérifié contre les sources

- **« Un cas où elle fait elle-même apparaître l'écran vide »** : Front-end, partie 1 ; Vérificateur, partie 1.
- **Les deux façons** (« Continuer » ; le retour sur Aujourd'hui après Le Cercle ou Moi) : Front-end, « Deux chemins y mènent ».
- **« Sans la correction, le jeu continue normalement »** : Front-end a relu `main` cette fois (« le joueur joue, sans rien voir d'anormal »). La limite que le Vérificateur posait sur ce point est levée.
- **« Devrait le débloquer »** : le conditionnel est le bon. Front-end : le geste relance toujours une fois, mais « relancer n'est pas débloquer à coup sûr ».
- **« Seulement lu dans le code, sans l'essayer »** et **« nous ne savons pas à quelle fréquence »** : statuts exacts. « Rare » n'est pas écrit, comme D-188 point 1 le demande.
- **« C'était trop large : ce cas fait exception »** : c'est le verdict du Vérificateur.
- **La recommandation maintenue** : Vérificateur, partie 2.
- **L'option 1 retouchée** : la phrase trop large (« le jeu normal ne change pas ») en est retirée. Exact.
- **Les deux autres causes écartées** (le passage de 18h00:21, une lecture qui écrit les places) : elles tiennent à la règle du départ en journée, qui n'est pas dans la version qui part. D-187 le confirme : construite sur une branche, pas fusionnée. Je ne l'ai pas vérifié dans le code.
- **La forme** : aucun code de décision ni sigle dans le corps, le message part seul, la question suit le « J'ai lu ».
- **« Pour vos proches » inchangé** : juste. Quitter le jeu pour de bon marche avec les deux versions.

## Décisions

- **Aucune n'est modifiée sans le dire.** D-188 reçoit un complément et une option retouchée ; sa recommandation tient.
- **La promesse, D-065 point 1, les lignes rouges** : non touchés.
- **D-188, sixième condition** (Cohérence puis le Vérificateur sur le message et sa question) : cette relecture la rejoue pour le complément. Le Vérificateur a écrit le sien avant la version d'UX ; il ne l'a pas relue telle qu'elle part.

## À mettre à jour, sans nouvel envoi

1. **D-188 au journal** : le complément, sa cause, et le fait que la troisième revue ne couvrait que « le parcours sans refus ».
2. **La puce de l'annonce du lundi** : elle ne porte pas encore la phrase d'UX sur ce cas. À ajouter si le porteur choisit l'ajout.
3. **La note de renvoi du message** : elle dit encore d'où vient « le jeu ne change pas tant qu'il marche normalement », sans dire que le complément la corrige.
4. **L'avenant du texte unique** : « Aucun complément au porteur n'est dû » tombe.
5. **D-187 point 9** : quand la règle du départ en journée sera en ligne, les deux causes écartées ce matin existeront. Le cas ne sera plus une coïncidence d'une fraction de seconde. À juger avant cette mise en ligne.

## Limites

- Relecture en quelques minutes. Je n'ai lu ni le code, ni les trois revues de code, ni l'état actuel de D-188 au journal.
- Tout le cas repose sur une lecture du code par Front-end. Rien n'est essayé. S'il est faux, le complément ne doit pas partir.
- Le complément ne dit pas que le cercle doit d'abord n'avoir rien à deviner (l'ouverture refusée). C'est une simplification qui élargit le cas plutôt qu'elle ne le réduit : je la laisse.
- La variante à deux cercles et le geste « sortir du jeu un instant » sont laissés de côté par UX, à dessein. Je ne les ai pas jugés.
- Je ne sais pas si « envoyée juste avant 18h » est la seule réponse possible dans la version qui part. Si une réponse en retard peut aussi changer l'état d'un cercle, la correction 1 se dit « envoyée autour de 18h ».
- À observer après la sortie : si des proches parlent d'un écran vide juste après 18h, et ce qu'ils faisaient.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
