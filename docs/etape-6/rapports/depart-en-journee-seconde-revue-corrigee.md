<!-- La seconde revue corrigée et les premières secondes après 18h, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la seconde revue corrigée et les premières secondes après 18h

Les corrections de la seconde revue sont faites, en un commit sur la branche de travail (C1, C2, C4, m2, m3, plus la ligne des cartes de CONTRAT.md). Le délai d'après 18h (M1) avait été construit avant votre message de suspension. Il est sorti de la branche de travail et rangé sur une branche locale à part, à ne pas fusionner. Ensuite, sans rien construire : les réponses aux questions d'UX et de Cohérence, et trois constructions à trancher. Trois choses changent la décision :
- **Le chiffre de 15 s ne tient pas.** Le pire cas lu dans le code est d'environ 20 s, plus l'écriture.
- **L'interface abandonne une demande au bout de 15 s.** La construction B en souffre.
- **L'interface est embarquée dans l'application.** L'option A d'UX demande donc une nouvelle fabrication et un passage chez Apple.

Rien n'est poussé ni fusionné. `main`, `mise-en-ligne` et `gh-pages` ne sont pas touchés.

## Commits
- **`2897567e`**, sur `worktree-agent-a3a475c18f7932cfa`, au-dessus de `055c670f` : les corrections de la seconde revue.
- **`5f7c7f90`**, sur une branche locale à part, `d187-delai-suspendu`, montée sur `2897567e` : la première construction de M1, titrée « SUSPENDU, à ne pas fusionner ». Elle contient le délai `DELAI_DES_PLACES_MS` (15 s), « ouvrir fixe toute la journée » et quatre tests. Supprimez cette branche si elle ne sert pas.

## La seconde revue
- **C1** : dans les deux tests de refus, `refuser()` est maintenant dans le `try`. Le `finally` lève donc le déclencheur même si sa pose échoue en route.
- **C2** : un paragraphe « La place du jour » s'ajoute en 1.5 de `jeu/DECISIONS-TECHNIQUES.md`. Il donne la forme exacte de la ligne du journal et ce qu'elle signifie. Phrase exacte pour la note de mise en ligne :
  « Au journal, surveiller la ligne `"detail":"places du jour refusees"` : une ligne isolée avec `"nombre":1` est normale (un proche est parti ou a effacé son compte pendant la demande, et la seconde tentative a réussi) ; une ligne avec `"nombre":2`, ou des lignes `"nombre":1` qui se répètent, sont une alerte : ces demandes sont servies comme avant la correction, sans erreur visible pour les joueurs ; prévenir Back-end. »
- **C3** : rien à faire. La migration 0023 n'existe que sur la branche, et la branche de travail n'a pas touché son en-tête dans ce tour.
- **C4** : un test du ménage à 18h pile, en dernier dans `jeu/tests/socle/places-du-jour.test.ts`. Le ménage de mercredi à 17:59:59.999 garde les 4 places du mercredi ; celui de 18:00:00 les efface. Il est dans ce fichier plutôt que dans `menage.test.ts` parce que les places y sont écrites par les vraies routes.
- **m2** : le point de reprise est relâché (`RELEASE SAVEPOINT`) après son retour arrière.
- **m3** : après le second refus, la demande se sert avec la journée déjà relue, sans troisième lecture.
- **La ligne des cartes de CONTRAT.md, partie 3** (point 1 de Cohérence). Elle disait « les réponses enregistrées avant 18h00 ». Elle dit maintenant :
  - les cartes se tirent parmi les réponses fermées avant 18h00 (reçues avant 18h00, même si leur enregistrement finit un peu après) et déjà enregistrées à l'ouverture ;
  - une réponse enregistrée après l'ouverture d'une manche n'y entre pas, puisque ses cartes s'écrivent à l'ouverture.

  C'est déjà ce que fait le code : le retard se juge sur l'heure d'arrivée (`serveur.ts:321`, `repondre.ts:297-299`).

## Les contrôles, sur `2897567e`
- tsc (serveur et interface) : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base, règles et interface : 515 sur 515.
- `test:socle` : 1518 tests, 1517 réussis, 0 échec, 1 sauté (déjà sauté avant), 247 s. Les 2 tests de plus sont celui de C4, joué dans les deux modes (rôles et repli).
- Tests en navigateur : non lancés, `public/` n'est pas touché.
- Non touchés : `regles/portrait.ts`, `regles.md`, `produit.md`, `docs/etape-6/sortie/`, les migrations.
- Sur la branche suspendue `5f7c7f90` : tsc à 0, `places-du-jour.test.ts` à 48 sur 48. J'ai faussé exprès trois lignes du code du délai, l'une après l'autre, et les tests ont échoué à chaque fois (4, 4 et 2 échecs). La suite `test:socle` complète n'a pas été jouée sur cette branche.

## Le délai après 18h : ce que dit le code

**Question 1 d'UX : quelle demande fixe la journée.** Trois demandes seulement, celles qui appellent `placer` dans `routes/deviner.ts` :
- `GET /api/aujourdhui`, dans sa courte transaction d'écriture qui précède la lecture ;
- `POST /api/deviner/ouvrir` ;
- chaque geste de Deviner.

Ni `GET /api/etat` ni `GET /api/revelation` n'écrivent de place. Une révélation qui tient l'écran protège donc le délai, tant que l'interface ne demande pas Aujourd'hui derrière elle.

**Question 2 d'UX : qui n'a pas de révélation à 18h.** La révélation de 18h montre le jour de jeu qui vient de finir, d'après l'en-tête de `revelation.ts` et `aOuvrir`. Elle existe s'il y a au moins une étape :
- une manche ouverte pendant ce jour ;
- le vote et les auteurs, si le joueur avait des cartes ou avait répondu au texte deviné ce jour-là ;
- le dimanche, les titres d'un de ses cercles qui ont un titulaire.

Les badges et la phrase ne font que s'ajouter à une révélation qui existe déjà. Une révélation déjà vue ne se rouvre pas. N'ont donc pas de révélation ceux qui n'ont ni ouvert de manche ni répondu à ce texte, hors titres du dimanche. Par exemple, quelqu'un arrivé dans la journée, ou qui a sauté la veille et n'a pas deviné.

**Question 3 d'UX : ce que rend Aujourd'hui après « Valider » sur Répondre.** `POST /api/repondre` rend un Aujourd'hui lu dans sa propre transaction, juste après avoir écrit la réponse (`repondre.ts:338`). Cette lecture n'écrit aucune place. Elle compose Deviner avec les places déjà en base et les réponses déjà enregistrées.
- Une carte arrivée entre-temps s'y montre si le proche n'a pas encore de place.
- Elle s'y montre aussi si sa place est un cercle dont la manche n'est pas encore ouverte.
- Elle ne s'y montre pas s'il a été placé nulle part, ou dans une manche déjà ouverte.

**Seulement les proches partagés ? Oui, par le code.** Un proche qui n'est que dans un de mes cercles a toujours son visage dans ce cercle. La répartition des visages ne touche que les proches d'au moins deux cercles (`repartirVisages`, `siens.length < 2`). Sa place est donc ce cercle, et sa réponse y est servie une fois enregistrée, sauf si la manche est déjà ouverte.

J'ai vérifié sur 29 366 mondes tirés au hasard, moteur seul, sans manche ouverte, avec D-187 sans délai :

| Proche dont la réponse s'enregistre après la première lecture | Réponse jamais servie de la journée |
|---|---|
| Proche d'un seul de mes cercles | 0 sur 16 762 |
| Proche partagé | 1 751 sur 12 604 (13,9 %) |
| Avant D-187, tous les proches | 0 |

Pour le proche partagé, ces 1 751 cas sont exactement ceux où il a été placé « nulle part » : aucun de ses cercles n'avait de carte à la première lecture.

**Une réponse enregistrée après l'ouverture d'une manche était-elle déjà perdue avant D-187 ? Oui, pour cette manche.** Ses cartes s'écrivaient déjà à l'ouverture (`INSERT INTO carte`), et une manche ouverte ne montrait que ses cartes écrites. On le voit dans le code d'avant, `68d25a86` : `deviner.ts`, lignes 287-288 et 649. Pour un proche d'un seul cercle, sa carte était perdue pour la journée. Pour un proche partagé, elle pouvait encore être servie dans une autre manche pas encore ouverte, et son visage changeait alors de manche.

**La déduction de Game design est confirmée, par le code et par un test.** Un visage sans place peut bouger quand la réponse est enregistrée. Le cercle d'un visage sans réponse sort d'un tirage (`r8-visage`) ; une fois la réponse enregistrée, il suit la place de la réponse (`placement`), qui sort d'un autre tirage (`r8`). Sur la branche suspendue, le test « une manche ouverte à 18:00:05 » le prouve : sans « ouvrir fixe tout », le visage de Hugo quitte la manche ouverte.

**Point 3 de Cohérence : le chiffre de 15 s n'est pas confirmé.** La réponse est jugée à son arrivée (`serveur.ts:321`). Elle attend ensuite deux fois une connexion :
- celle des comptes, pour lire la session (2 connexions, jusqu'à 10 s) ;
- celle du jeu (4 connexions, jusqu'à 10 s).

S'y ajoutent sa transaction, environ 7 requêtes sans limite de durée, et la lecture du corps de la demande. Une réponse fermée avant 18h peut donc n'être enregistrée qu'environ 20 s après 18h au pic, et sans borne si la base est lente. 15 s couvrent une attente, pas deux. 21 s couvriraient les deux. Dans le cas courant, l'écart n'est que de quelques millisecondes. La lettre proposée pour la règle 3 dit « 15 » : elle suivra le chiffre retenu.

**Point 4 de Cohérence : la déduction est confirmée.** Sur les mêmes mondes, j'ai comparé deux façons de faire :
- avec le délai : les proches enregistrés sont placés d'abord, le proche en retard après, avec sa réponse ;
- un seul calcul, fait une fois la réponse enregistrée.

Les résultats :
- les places des autres proches diffèrent dans 4 758 mondes sur 29 366 (16 %), soit 5 843 proches ;
- la journée a moins de manches où au moins une réponse peut être servie dans 1 463 mondes (5 %), et plus dans 297 (1 %).

La cause est une règle de la règle 3 : un proche partagé va de préférence dans la manche que son absence laisserait vide. Placé avant que la réponse en retard soit enregistrée, il est envoyé là où cette réponse aurait de toute façon rempli la manche.

**Le délai de l'interface.** L'interface abandonne une demande au bout de 15 s (`public/client.js:34`, `DELAI_MS = 15000`). L'ouverture d'une manche refusée par `etape_incorrecte` fait relire Aujourd'hui sans renvoyer l'ouverture (`public/ecrans/deviner.js:222-223, 284-288, 646`) : un refus du serveur n'est donc pas une protection propre pour les applications déjà installées. Ma lecture de l'interface est partielle : à confirmer par Front-end.

## Trois constructions, à trancher par Game design et UX

**A. L'option A d'UX : un champ « relis dans tant de secondes ».** Pendant le délai, Aujourd'hui porte ce champ. L'interface garde son écran d'attente, n'ouvre rien, puis relit une fois.
- **Coût** :
  - côté serveur, peu de chose ;
  - un nouveau champ du contrat (CONTRAT.md, 2.8) ;
  - l'interface, embarquée dans l'application (DECISIONS-TECHNIQUES 1.3) : nouvelle fabrication et passage chez Apple ;
  - les versions déjà installées ignorent le champ et ouvrent quand même, ce qui demande de relever la version minimale ou de les accepter sans délai.
- **Ce que voit le joueur** : jusqu'à 21 s d'écran vide (15 s si l'on garde ce chiffre), s'il arrive sans révélation. UX craint qu'au-delà de 4 ou 5 s on croie à une panne.

**B. Le serveur retient l'ouverture d'une manche jusqu'à la fin du délai, sans garder de connexion à la base.**
- **Coût** : faible, côté serveur seulement, sans changer le contrat. Mais l'interface abandonne au bout de 15 s : une attente de 15 à 21 s, plus le traitement, mène à « pas envoyé » et au renvoi. B ne tient qu'avec un délai d'environ 10 s au plus, qui couvre moins d'une attente de connexion. Sinon il faut changer l'interface, et le coût rejoint celui de A. Autre risque : toutes les ouvertures retenues partent à la même seconde, sur 4 connexions.
- **Ce que voit le joueur** : l'écran d'attente de Deviner (`deviner.js:651-653`), sans écran de panne tant que l'attente reste courte.
- Je ne la recommande pas.

**C. Pas d'attente : placer après le délai, seulement parmi les manches pas encore ouvertes.** Pendant le délai, une ouverture ne fixe que ce que montre la manche ouverte : ses cartes, et la place des proches dont elle montre le visage. Un proche qui attend encore sa place la reçoit après le délai, seulement parmi les manches pas encore ouvertes, ou nulle part s'il n'en reste aucune.
- **Coût** : une modification du moteur des cartes (`regles/cartes.ts`, pas le portrait) et du serveur ; un test des mondes au hasard élargi. Ni contrat, ni interface, ni passage chez Apple.
- **Ce que voit le joueur** :
  - rien ne bouge sous ses yeux : la manche ouverte d'elle-même garde ses cartes et ses visages ;
  - une réponse en retard d'un proche dont la manche ouverte montre le visage est perdue pour la journée, comme avant D-187 pour une manche ouverte avant la réponse ;
  - les autres réponses en retard sont servies ailleurs ;
  - la durée du délai ne se voit pas, donc 21 s ne coûtent rien.
- C'est la piste qui me semble la plus solide côté serveur. Le choix revient à Game design et UX.

J'ai écarté une quatrième idée : compter en mémoire les réponses encore en cours d'enregistrement. Deux conteneurs peuvent tourner en même temps (CONTRAT.md:1174) et ne partagent pas cette mémoire.

## Décisions antérieures touchées
- **D-187 point 9** : rien n'est construit sur la branche de travail. Trois constats le concernent :
  - le chiffre de 15 s n'est pas confirmé, il faudrait environ 21 s, et la lettre proposée pour la règle 3 devra suivre ;
  - la déduction de Cohérence est confirmée, avec un effet mesuré sur le nombre de manches qui ont une réponse, à peser contre « ce qu'on devine est rapproché des règles 3 et 6 » ;
  - la déduction de Game design est confirmée.
- **CONTRAT.md, partie 3, la ligne des cartes** : précisée pour dire ce que le code fait déjà. La règle 6 ne change pas.
- **DECISIONS-TECHNIQUES 1.5** : un paragraphe ajouté, sur la place du jour et la ligne du journal.
- Ni `regles.md`, ni `produit.md`, ni le calcul du portrait ne sont touchés.

## Limites
- Les chiffres viennent de mondes synthétiques, tirés au hasard (2 ou 3 cercles, 6 proches, 60 % de réponses, aucune manche ouverte). Ce ne sont pas des fréquences réelles. Le script : `(scratchpad) backend-d187-coherence-4.ts`.
- Ma lecture de l'interface est partielle : délai de 15 s, chemin d'erreur de l'ouverture. Je n'ai pas modifié `public/`.
- Je n'ai pas vérifié qu'une réponse s'enregistre bien quand l'interface a abandonné sa demande.
- La branche suspendue est antérieure au constat d'UX : son « ouvrir fixe tout » est exactement ce qu'UX conteste. Sa suite `test:socle` complète n'a pas été jouée.
- Le test de C4 fait passer le ménage sur toute la base d'essai de son fichier. C'est pour cela qu'il est en dernier.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/DECISIONS-TECHNIQUES.md
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/CONTRAT.md
- (scratchpad) backend-d187-r3-socle.txt
- (scratchpad) backend-d187-mutations-3.txt
- (scratchpad) backend-d187-coherence-4.txt
