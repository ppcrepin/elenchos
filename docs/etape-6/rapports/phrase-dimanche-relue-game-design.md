<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La phrase du dimanche relue : deux choix, l'avis de Game design

Choix 1 : je le confirme. Choix 2 : je le corrige. Si le côté a changé, la relecture se tait plutôt que de se contredire.

## Choix 1 : le centre exactement à 1/2. Confirmé

Je le confirme tel qu'il est construit (remarque d, contre-épreuve 5). Deux précisions à écrire, qui ne changent rien au code :
- **La phrase qui remplace.** Elle prend la forme 2 ou la forme 4. La forme 3 (« encore flou ») ne peut pas venir : la tension du jour est encore nette.
- **Pourquoi la tension reste annoncée.** Parce que le joueur a lu sa phrase (D-122 point 2 : « annoncée dès qu'une lecture du dimanche a montré sa phrase »), pas seulement parce qu'elle est encore nette. Si on la retirait, elle reviendrait un dimanche plus tard, peut-être de l'autre côté.

**Exemple (fictif, Nadia).**
- Sa tension sécurité / liberté est devenue nette cette semaine. Son centre est à 0,46, côté sécurité (W = 8).
- À 17h58, elle ouvre Répondre sur le texte qui ferme à 18h, sans valider.
- **18h03, première lecture :** « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. »
- À 18h07, elle valide en retard : un arbitrage net vers la liberté. Le centre tombe exactement à 1/2.
- **21h, relecture :** la tension n'est pas redite. La forme 2 prend sa place, par exemple : « Cette semaine, entre précaution et innovation, tu as le plus souvent choisi l'innovation. »
- **Le dimanche suivant :** sécurité / liberté n'est pas annoncée de nouveau.

## Choix 2 : le côté qui change. Corrigé

Ma correction : **à la relecture, une tension qui a changé de côté n'est pas redite.** On la traite comme au milieu exact : forme 2 ou 4, et elle reste annoncée.

**Exemple (fictif, Théo).**
- Sa tension sécurité / liberté est nette. Son centre est à 0,52, côté liberté (W = 8,5).
- **18h03, première lecture :** « Entre sécurité et liberté, tu choisis le plus souvent la liberté. »
- À 18h08, il répond en retard : un arbitrage net vers la sécurité. Le centre passe à 0,48.
- **21h, relecture avec le choix du constructeur :** « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. »
- **21h, relecture avec ma correction :** la forme 2, par exemple « Cette semaine, entre décision locale et décision nationale, tu as le plus souvent choisi la décision locale. » Dans Moi, son point est un peu à gauche du milieu. Moi dit la vérité, et la phrase ne la contredit pas.

## Le cas 2 fait-il croire que le jeu s'est trompé ? Oui

**Pourquoi :**
- « Tu choisis le plus souvent » décrit une habitude de plusieurs mois. Si son contraire arrive trois heures plus tard, le joueur ne peut y voir qu'une erreur.
- Il ne voit pas la cause. Une seule réponse a fait passer son point de 0,52 à 0,48, un écart invisible à l'œil dans Moi.
- Ce faux pas tombe sur la récompense des trois mois (D-116 point 4 e). Et celui qui relit est souvent le joueur le plus fidèle.
- Une phrase qui manque se remarque peu. Une phrase qui dit le contraire de la précédente fait douter de tout le portrait.

**Ce que je propose : la règle, mot pour mot** (elle remplace celle du rapport du constructeur et couvre les deux choix) :

> Seule la première lecture du dimanche annonce une tension. Relue jusqu'au lundi 18h, la phrase redit cette tension si elle est encore nette, si son centre n'est pas exactement 1/2, et si la réponse en retard du joueur, ce dimanche, ne l'a pas fait changer de côté. Sinon, ou si la première lecture n'en annonçait aucune, la phrase prend la forme 2, 3 ou 4, sans annoncer de tension. Une tension que la phrase ne redit plus, mais encore nette, reste annoncée. Une tension devenue nette après la première lecture attend le dimanche suivant.

**Comment le savoir sans donnée nouvelle** (hypothèse, à confirmer par Back-end) :
- On calcule le centre de la tension du jour avec et sans la réponse en retard de ce dimanche.
- Si les deux centres ne sont pas du même côté de 1/2, la tension n'est pas redite.
- Cela demande seulement que le serveur reconnaisse encore, après coup, une réponse donnée en retard.

**Le prix.** Prenons un joueur qui a répondu en retard *avant* sa première lecture (l'ordre normal, comme Hugo). Sa première lecture comptait déjà cette réponse. Sa relecture se tait quand même, alors qu'elle n'aurait rien contredit. Elle perd une phrase vraie, mais elle ne se contredit jamais. Dans le doute, mieux vaut se taire.

**Ce que la règle fait au joueur :**
- 90 secondes : la relecture ne contredit jamais la première lecture. Au pire, il lit une phrase de la semaine à la place.
- Une semaine : rien ne change. La tension n'est pas redite le dimanche suivant.
- Trois mois : « tu choisis le plus souvent… » garde sa valeur, puisque le jeu ne l'a jamais reniée.

**Options écartées :**
- **Garder le côté lu (un bit).** La règle serait exacte, mais c'est une donnée nouvelle sur les opinions. Juridique avait accepté les huit bits justement parce qu'ils ne disent pas le côté (D-116 point 4 e). Il faudrait aussi une migration, pour un cas presque jamais vu.
- **Une phrase nouvelle** (« ton curseur est revenu vers le milieu »). C'est une forme de plus à écrire et à comprendre, pour un cas presque nul.
- **Régler le problème à la source**, en n'annonçant jamais un curseur à une réponse ou moins du milieu. Cela changerait D-122, une décision du porteur. Et les joueurs équilibrés attendraient des annonces vraies.

**Si Back-end ne peut pas reconnaître une réponse en retard sans donnée nouvelle**, je recommande de garder le choix du constructeur et de l'écrire comme limite. Ajouter une donnée sur les opinions pour ce cas serait un mauvais échange.

**Combien de cas.** Une seule réponse ne fait changer de côté qu'un centre très proche du milieu : à moins de 1/(2(4 + W)) de 1/2, soit entre environ 0,46 et 0,54 pour W = 8. Il faut en plus trois conditions réunies :
- le joueur lit avant de valider sa réponse en retard, ce que D-116 appelle « le cas rare » ;
- le texte en retard touche la tension annoncée ;
- la réponse pousse de l'autre côté.

C'est presque nul, mais le coût de la garde est d'une clause.

**Tests à ajouter :**
- Théo : la relecture se tait, et la tension reste annoncée.
- Le prix : le joueur répond en retard, puis lit ; le côté change ; la relecture se tait.

## Décisions antérieures touchées

- **D-116 point 4 e, sa lettre.** La règle (option 1) remplace déjà « La phrase reste donc la même jusqu'au lundi 18h. Seule exception… ». Ma correction précise cette nouvelle lettre, qui reste à écrire par l'orchestrateur. Le fond tient : chaque curseur devenu net est dit une fois, et une seule.
- **D-116 point 4 e, la donnée acceptée par Juridique** (huit bits, sans leur sens) : elle tient avec ma recommandation. Seule l'option « un bit », que j'écarte, la toucherait.
- **D-122 point 2 : tenu.** « Annoncée dès qu'une lecture du dimanche a montré sa phrase » vaut dans les deux cas. L'exclusion du milieu exact s'étend à la relecture, sans changer.
- **Règle 18 (`docs/etape-6/regles.md`)** : sa lettre est à aligner, avec la liste « À aligner » de D-122.
- **D-110 point 3.** À mon avis, c'est une précision de lettre : rien ne change pour le joueur en dehors de la relecture. Je ne pose donc pas de QCM au porteur. L'orchestrateur en juge.

## Limites

- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu :
  - dans `docs/decisions.md` : D-116 points 4 a à 4 e, D-122 et D-110 point 3 ;
  - dans `docs/etape-6/regles.md` : les règles 6, 17, 18 et 20 ;
  - dans `docs/produit.md` : les lignes de la phrase de la semaine ;
  - le rapport `docs/etape-6/rapports/lot3-tour7-construit.md`.
- Mon estimation des cas est raisonnée, jamais observée.
- **Un autre chemin possible.** Le constructeur ne nomme que la réponse en retard. Son test Kim montre pourtant qu'une tension peut cesser d'être nette entre deux lectures, par un chemin que le rapport ne nomme pas. La règle 20 permet de corriger un texte le lundi avant 15h, et il y a aussi Olga et son droit retiré. Si une correction peut faire changer de côté avant le lundi 18h, ma garde ne la voit pas. Le constructeur doit le dire.
- **La forme 4 à la relecture.** Quand la phrase prend la forme 4, son étape disparaît. Ce que l'application montre alors relève d'UX et de Front-end (limite 7 du rapport). Ma règle mène un peu plus souvent à ce cas.
- **Une lecture rapide peut encore tromper.** Quand la forme 2 prend le relais à la relecture, elle peut nommer la même tension de l'autre côté (« Cette semaine, … tu as le plus souvent choisi la sécurité » après « … la liberté »). « Cette semaine » distingue les deux phrases, mais un lecteur pressé peut y voir une contradiction.
- **À tester avec de vraies personnes**, puisque la bêta ne montrera jamais ce cas :
  - Montrer deux écrans, une première lecture en forme 1 puis une relecture en forme 2. Le joueur croit-il à une panne ?
  - Le point d'un joueur est presque au milieu dans Moi. Croit-il « tu choisis le plus souvent… » ? Le fond du problème est là : la forme 1 annonce aussi un centre à 0,52.
