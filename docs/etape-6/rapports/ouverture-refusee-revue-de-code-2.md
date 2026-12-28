<!-- Seconde revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture de manche refusée : la seconde revue de code

**Verdict : OK avec une correction. La table et le report ferment le constat 5 sans boucle ni fuite, et les trois tests sont justes ; mais la table réintroduit un écran vide dans le deuxième cas, quand la manche refusée revient juste après un « Valider » (constat 1, une ligne et un test).**

Revue par lecture seule. Je n'ai rien lancé ni modifié.

## Réponses aux questions du brief

- **Le constat 5 est-il fermé sans boucle ?** Oui. Au plus une ouverture par chargement et par cercle (constat 2).
- **Un cercle freiné repart-il toujours ?** Oui à chaque nouveau chargement d'Aujourd'hui. Non quand la manche revient par la réponse d'un geste, sans chargement (constat 1).
- **Fuite entre jours ou sessions ?** Non (constat 3).
- **Le test de la garde échoue-t-il sans `&& pour === generation` ?** Oui : 3 ouvertures au lieu de 2 (constat 4).
- **Le test de Répondre est-il juste ?** Oui (constat 5).
- **Un défaut nouveau ?** Un seul, le constat 1.

## Constats

### À corriger

**1. Une manche refusée qui revient après « Valider » ne s'ouvre plus sans rechargement.** (`jeu/public/ecrans/deviner.js`, lignes 654 à 655)

Le parcours, dans le deuxième cas (trois cercles, secondes après 18h) :
1. Famille est refusée. Aujourd'hui relu présente Amis. Le frein de Famille porte l'heure de cette relecture.
2. Amis, jamais essayé, s'ouvre. Son ouverture ne retire plus que sa propre entrée : le frein de Famille reste.
3. Le joueur joue Amis sans quitter l'écran, puis « Valider ». Entre-temps Famille a retrouvé des cartes. La réponse de « Valider » présente Famille, pas encore ouverte.
4. Cet Aujourd'hui vient du geste (`memoire.rendu`), pas d'un chargement. `derniereReponse().recuA` n'a pas bougé : `recharge` est faux, rien ne part.

Résultat : l'écran vide, sans mot ni geste, jusqu'à un aller-retour d'onglet ou un retour au premier plan. Répondre est inaccessible pendant ce temps.

- **C'est un recul par rapport à `43d3d28c`.** Avec la case unique, l'ouverture d'Amis levait le frein, et Famille s'ouvrait.
- **Ce n'est pas un recul par rapport à `main`.** Sur `main`, ce parcours reste bloqué jusqu'à la fermeture de l'application.
- **Ce que j'ai vérifié.** Le serveur présente bien la manche suivante non ouverte (`jeu/src/serveur/routes/deviner.ts`, ligne 569). Le client la dessine alors depuis `memoire.rendu` (`deviner.js`, lignes 216 à 220 et 274).
- **Aucun test ne le couvre.** Le deuxième test d'origine fait revenir la manche par un retour au premier plan, jamais par un geste.

Remède proposé : compter comme chargement neuf l'Aujourd'hui rendu par un geste réussi.

`const recharge = ratee === undefined || Math.max(derniereReponse()?.recuA ?? 0, memoire.rendu?.recuA ?? 0) > ratee;`

Par lecture, cela ne rouvre pas la boucle : un refus remet `memoire.rendu` à `null` avant la relecture (ligne 286), et seul un geste réussi le remplit. Il faut un test : Famille refusée, Amis ouverte et validée, la réponse de « Valider » présente Famille fermée, elle s'ouvre sans rechargement. Il faut aussi relancer le test des deux cercles.

### Conformes

**2. Pas de boucle avec deux cercles.** Trace suivie à la main : Famille refusée, Amis part, Amis refusée, le report met les deux freins à l'heure de la dernière relecture, rien ne repart. Chaque retour au premier plan lance une seule ouverture. Le test correspond à cette trace, et l'ordre des refus du serveur simulé est cohérent. L'auteur montre qu'il échoue avec la case unique et avec la table sans le report (sorties vues dans le scratchpad).

**3. Pas de fuite.**
- La table a au plus une entrée par cercle du joueur.
- `oublierDeviner` la vide à chaque changement de session.
- Une entrée restée d'un jour à l'autre ne gêne pas : le jour ne change que par un chargement, toujours plus récent que le frein.
- `Math.max` ne fait jamais reculer un frein, même si Aujourd'hui a été oublié entre-temps (heure 0).

**4. Le test de la garde de session est valable.** Sans la garde, l'échec de l'ancienne session retire la marque de la nouvelle ouverture, et le retour au premier plan en envoie une troisième. La sortie de l'auteur le confirme : `3 !== 2` (`frontend-ouverture-mutant-garde.txt`). La nuance de l'auteur sur le constat 8 de la première revue est juste : l'effet est une ouverture de trop, pas une ouverture retardée.

**5. Le test de Répondre est juste.** Il vérifie l'écran vide (ligne d'avis vide, aucun bouton), la relance par l'aller-retour d'onglet, puis tout le chemin jusqu'à l'envoi : un seul « Valider » de Deviner, une seule réponse du jour.

### Mineurs

**6. Le report peut coûter un chargement à un cercle déjà freiné.** L'auteur le dit. C'est voulu : c'est le prix de l'absence de boucle. Un cercle jamais essayé n'est pas touché et part tout de suite.

**7. Délais fixes dans le test de Répondre** (100 ms, 700 ms pour la garde de « Valider »). Risque de test instable sur une machine lente, pas de faux vert.

**8. Le test de la garde dépend d'un compte exact** : il agit à la deuxième lecture d'Aujourd'hui. Si le démarrage en faisait un jour deux, le test viserait le mauvais moment. Il échouerait alors par dépassement de délai, pas en silence.

## Faut-il l'envoyer à Apple aujourd'hui ?

**Ma recommandation : oui, elle peut entrer, avec le constat 1 corrigé si c'est faisable sans retarder l'envoi. Sinon telle quelle, et le constat 1 dans la première mise à jour.**

**Risque si elle entre aujourd'hui : faible.**
- Tant qu'aucune ouverture n'échoue, la table est vide et le code suit le même chemin que `main`. Le parcours normal ne change pas.
- Les seuls chemins modifiés sont ceux qui laissent aujourd'hui l'écran vide. Même avec le constat 1, chacun est meilleur ou égal à `main`.
- Le pire cas lu est une ouverture de plus par chargement. Je ne vois pas de boucle.
- Ce qui reste incertain : rien n'a tourné sur un vrai iPhone ni contre le vrai serveur, et l'auteur ne l'a pas vérifié sur la branche de D-187. Si la version envoyée contient D-187, les suites doivent tourner sur cet arbre-là avant l'envoi.

**Risque si elle attend la première mise à jour : faible en fréquence, lourd pour celui qui y tombe.**
- Le joueur touché voit un écran vide et perd sa réponse du jour, sauf s'il quitte l'application pour de bon.
- Il faut trois cercles avec des proches communs et des enregistrements dans les secondes après 18h. La fréquence réelle n'est pas mesurée. Au lancement, peu de joueurs ont trois cercles : c'est une hypothèse, pas un fait.
- La mise à jour repasse par la relecture d'Apple : le défaut resterait en place plusieurs jours.

**Ce qui ferait pencher pour attendre.** Si la version à envoyer est déjà fabriquée et essayée sur iPhone, la refabriquer aujourd'hui pour ce défaut rare ajoute un risque de précipitation plus grand que celui du défaut. Je ne connais pas l'état de la fabrication. La décision revient au porteur.

## Décisions antérieures touchées

Aucune par le diff : aucun mot à l'écran ne change. L'envoi reste soumis à l'« allez-y » écrit du porteur (D-075).

## Limites

- **Lecture seule.** Je n'ai lancé aucun test. Les « rouge sans, vert avec » viennent des sorties de l'auteur, dont j'ai vu les trois essais sans correction.
- **Le constat 1 est un raisonnement, pas une reproduction.** Il suppose que la réponse de « Valider » passe par le même assemblage qu'Aujourd'hui. Je n'ai pas lu la route `valider` ni l'ordre exact des manches côté serveur. Le remède proposé n'a pas été essayé.
- **Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`**, faute de temps dans les 12 minutes. Le « aucune » vaut pour ce que le diff touche.
- **Fichiers lus en partie** : `deviner.js` (lignes 40 à 340 et 610 à 690), `ecrans/aujourdhui.js` (lignes 36 à 160), le serveur simulé et les tests concernés. Pas `app.js` cette fois : je m'appuie sur la première revue pour `actualiser`.
- **Rien n'a été vu sur un vrai iPhone**, ni entendu avec VoiceOver. L'écran vide, sans mot, reste une question pour UX.
- **Le troisième cas reste côté serveur** : un refus toute la journée laisse Répondre inaccessible, avec ou sans cette correction.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/aujourdhui.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/src/serveur/routes/deviner.ts
- docs/etape-6/rapports/ouverture-refusee-revue-de-code.md
- docs/etape-6/rapports/ouverture-refusee-corrections-revue.md
- docs/etape-6/rapports/ouverture-refusee-repondre-accessible.md
- docs/etape-6/rapports/ouverture-refusee-defaut-et-correction.md
- (scratchpad) orch-ouverture-diff-3.patch
- (scratchpad) frontend-ouverture-mutant-case.txt
- (scratchpad) frontend-ouverture-mutant-report.txt
- (scratchpad) frontend-ouverture-mutant-garde.txt
