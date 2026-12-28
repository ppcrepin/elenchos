<!-- Les corrections de la revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : les corrections de la revue de code

Les corrections A1 à A5 et M6 sont faites, et tous les contrôles sont verts sur le dernier commit. M1 n'est pas construit : mon avis et une option chiffrée sont plus bas, pour Game design. Rien n'est poussé ni fusionné, et l'arbre de travail est propre.

## Commits (2, au-dessus de `773e5e63`)
- `46b13908` : A1, A2, A3, M6, et la phrase d'« Emporter mes données » (A5).
- `055c670f` : A4, et l'alignement des textes sur le 6.4 (A5).

## Ce qui est fait
- **A1**, par la vraie route, dans les deux modes. Les retours dans un cercle passent par l'aide `entrer` : l'écart 5 tombe.
  - Marie quitte « Amis » après sa première lecture : « Famille » ne lui sert ni ne lui propose Hugo.
  - Marie quitte « Amis » puis y revient le même jour : rien n'y revient. « Amis » ne s'ouvre pas (409 `etape_incorrecte`) et « Famille » n'a que Paul et Thomas.
  - Hugo quitte « Amis » puis y revient (le premier test de Game design) : ni sa carte ni son visage ne reviennent, ni dans « Amis » ni dans « Famille ».
- **A2.**
  - Une ouverture comme toute première demande du jour : les places sont écrites à l'ouverture. Puis Hugo part, puis Marie ouvre « Famille » sans aucune lecture d'Aujourd'hui.
    - Écart nommé : elle valide d'abord « Amis », car sans cela le serveur ne lui présente pas « Famille ». Ce geste vient après la vérification des places, qui reste donc probante.
  - Un geste écrit les places qui manquent. Le test simule une manche ouverte avant la mise en service : il efface les places en base, puis fait poser un visage.
- **A3.**
  - Un ajout refusé (codes 23503 et 42501) est retenté une fois, après une nouvelle lecture (`placer`, `routes/deviner.ts`).
  - Chaque refus écrit une ligne sobre au journal : `{"evenement":"erreur","erreur":"23503","detail":"places du jour refusees","nombre":1}`. Elle ne contient ni identifiant ni jour. Le détail est ajouté à la liste fermée de `journal.ts`.
  - Après deux refus, la demande est servie comme avant la correction, et la lecture suivante recommence.
  - Deux tests provoquent les refus. Un déclencheur d'essai, posé par l'administrateur de la base d'essai, refuse les N premiers ajouts ; son compteur est une séquence, que le retour en arrière n'annule pas. Il est retiré après chaque test.
- **A4.**
  - L'en-tête du test dit maintenant ce qu'il prouve : le nouveau moteur comparé à lui-même. Il cite où est la preuve du « résultat d'avant ».
  - J'ai ajouté une vraie comparaison, faite une fois et hors du dépôt : le moteur de `68d25a86` et le nouveau, sans places, sur les mêmes 400 mondes, rendent **les mêmes 18 011 journées**. Elle n'est pas gardée en test : il faudrait une copie figée de l'ancien moteur dans le dépôt.
  - Le message du commit du moteur, `d4931992`, garde sa phrase trop forte : pas de réécriture d'historique. La correction est dans le message de `055c670f`.
- **A5.**
  - Dans `emporter.ts`, l'en-tête porte la phrase d'UX mot pour mot (`depart-en-journee-emporter-ux-2.md` : « a prévu de te proposer », « le cercle prévu pour lui »). Le commentaire dit : « mots de Juridique, retouchés par UX, confirmés par Juridique, 28 décembre 2026 ».
  - Le test e est ajusté comme Juridique le demande. Sans départ, le compte égale le nombre de visages proposés. Après le départ de Paul, le compte de « Famille » ne baisse pas et dépasse les visages proposés.
  - `src/base/LISEZMOI.md` (la ligne 0023) et l'en-tête de la migration 0023 listent maintenant tout ce qui échoue, comme le 6.4 : les gestes de Deviner et « Emporter mes données » compris.
- **M6.** Un jour futur est refusé par la règle d'ajout. L'effet c est testé par la vraie route : Léa, sans réponse, est proposée dans « Amis » ; Hugo part ; son visage ne passe pas dans « Famille ».
- **Mutations**, jouées une fois hors commit, puis le code restauré. Chacune fait tomber au moins un test, dans les deux modes :
  - une ligne dont la place n'existe plus est ignorée ;
  - pas de places à l'ouverture ;
  - pas de places au geste ;
  - le `catch` retiré ;
  - la seconde tentative retirée ;
  - la borne haute de la règle d'ajout retirée ;
  - le filtre des visages par place retiré.

## Contrôles, sur `055c670f`, depuis `jeu/`
Les sorties sont dans `(scratchpad) backend-d187-revue-*.txt` et `(scratchpad) backend-d187-mutations.txt`.
- `tsc` (les deux configurations) : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base, du moteur et de l'interface : 515 tests, 515 réussis, 0 échec.
- `test:socle` : 1 516 tests, 1 515 réussis, 0 échec, 1 sauté (ce saut existait avant), en 4 min 28 s. Le fichier des places passe de 22 à 38 tests.
- Tests du navigateur : non lancés, car `public/` n'est pas touché.
- L'empreinte de `0015-departs.sql` est toujours `a7e0ce33…ea11`. `portrait.ts`, `regles.md`, `produit.md` et `public/` sont inchangés.

## M1 (une réponse à l'heure, pas encore écrite, à 18h00 pile) : mon avis, rien de construit
- **Avis : la fenêtre est réelle, mais étroite.**
  - Une réponse arrivée à 17:59:59 est jugée à l'heure, puis s'écrit un peu après 18h.
  - L'attente d'une connexion peut durer jusqu'à 10 s (`connectionTimeoutMillis`, `src/base/connexion.ts`), et il n'y a pas de limite de durée sur les requêtes.
  - Une première lecture faite dans ce laps ne voit pas cette réponse. C'est le moment même où le message de 18h fait ouvrir le jeu au plus grand nombre.
  - Le pire cas, déjà nommé par la revue : un proche partagé est placé « nulle part », et sa réponse n'est servie nulle part de la journée.
- **Option recommandée : pendant 15 s après 18h, un proche dont aucune réponse à l'heure n'est encore visible ne reçoit pas de place.** Les autres reçoivent la leur. Il est placé, avec sa réponse, à la première demande qui suit ces 15 s.
  - Pourquoi 15 s : c'est le plafond d'attente d'une connexion (10 s), plus une marge.
  - Ce qui reste ouvert : une écriture de plus de 15 s ; et, pendant ces 15 s, un visage sans place qui pourrait changer de manche si la composition change dans ces secondes-là. Aucune réponse déjà vue ne peut revenir : un proche sans réponse visible n'a pas de carte.
  - Coût :
    - environ 10 lignes dans `placesAAjouter` (une constante, et un filtre sur « a répondu » tant que l'instant est avant 18h00:15) ;
    - deux tests du socle : à 18h00:05, puis à 18h00:20 ;
    - le moment où la journée se fixe (D-187 point 4 a) passe de « la première ouverture à partir de 18h » à « …, et pour un proche sans réponse, pas avant 18h00 et 15 s ». La phrase de Juridique (« dès la première fois… ») reste vraie.
  - Environ une demi-journée, revue comprise.
- **Autre option, plus franche et plus coûteuse : borner l'écriture de Répondre.** Une limite de durée sur sa transaction, autour de 18h, ferait qu'une réponse à l'heure est écrite avant 18h00:15 ou refusée. Elle fermerait la fenêtre entièrement, mais toucherait Répondre (règle 6) pour un cas très rare. Je ne la recommande pas.

## Décisions antérieures touchées
- **D-187** :
  - point 5 (« sans places, le résultat d'aujourd'hui ») : maintenant prouvé par la comparaison au moteur d'avant, faite une fois ;
  - point 6 : la phrase d'« Emporter mes données » est la phrase finale d'UX et de Juridique ;
  - point 4 a : touché seulement si l'option de M1 est retenue (à Game design).
- **D-052**, **D-011** (première et troisième exception), **D-065 point 1** : tenus. Le retour le même jour d'un partant ne le rend pas proposable : il est arrivé le jour même.
- **D-043** et la partie 3 de CONTRAT.md : tenus.
- **D-126 point 5 e** : ne joue pas.
- **P-07** : la nouvelle ligne de journal vient d'une liste fermée, sans aucune donnée de joueur.
- **P-26, P-36** : tenus.

## Limites
- Les mutations ont été jouées une fois, à la main. Elles ne sont pas gardées.
- La comparaison avec le moteur d'avant n'est pas en test : elle ne se rejoue pas d'elle-même.
- Le déclencheur d'essai d'A3 imite un refus de la base. Ce n'est pas une vraie course avec un départ, car je n'en ai pas trouvé de reproductible.
- Les deux mesures d'heure de pointe de la revue (M2, le coût d'une lecture, et M5, les verrous) ne sont pas faites.
- Non testés par la vraie route : le cercle réveillé et la clé changée en journée.
- Le second test de Game design (la carte « qui et pourquoi ») reste dans le moteur : la carte cachée est un tirage que ce décor ne règle pas.
- La note de mise en ligne devra dire que la ligne `places du jour refusees` est rare, et qu'une répétition est un signe d'alerte. Je ne l'ai pas écrite : `docs/etape-6/sortie/` est hors du brief.
- Pas encore relu par Cohérence ni par le Vérificateur.

Fichiers :
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/journal.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/emporter.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/regles/places-du-jour.test.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/LISEZMOI.md`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0023-places-du-jour.sql`
