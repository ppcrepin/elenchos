<!-- Le défaut et sa correction, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture de manche refusée : le défaut et sa correction

## Ce qui a été trouvé

**Le défaut est réel, et un joueur peut y tomber, mais rarement.** J'ai écrit un test du navigateur qui le reproduit ; il échoue sur `main` (Chromium).

**Ce que voyait le joueur.** Dans un premier cas, Aujourd'hui relu présente encore la même manche, pas encore ouverte. Dans un second, Aujourd'hui passe à autre chose, puis la manche revient plus tard dans la journée. Dans les deux cas, Deviner reste sur son écran d'attente :
- l'en-tête, la frise et le nom du cercle ;
- une zone vide, la ligne d'avis vide, aucun bouton.

Le retour au premier plan recharge bien Aujourd'hui, mais l'ouverture ne repart pas. Je ne l'ai pas testé pour le retour du réseau ni pour un aller-retour d'onglet : le code est le même, la conclusion devrait l'être aussi. Le Cercle et Moi restent accessibles. Deviner se débloque seulement en fermant et rouvrant l'application, par un changement de session, ou au 18h suivant.

**Quand le serveur en ligne refuse une ouverture avec `etape_incorrecte`.** J'ai lu `routes/deviner.ts` sur `main`. Ce fichier, `aujourdhui.ts` et `eveil.ts` sont identiques sur `mise-en-ligne` ; seul un commentaire change dans `regles/cartes.ts`. Il y a trois cas :
1. **La session n'est pas un compte.** Aujourd'hui est alors refusé lui aussi, donc la relecture mène ailleurs. Pas de blocage.
2. **Le cercle n'a plus rien à deviner au moment de l'ouverture** (ou il est endormi), alors qu'il avait des cartes à la lecture précédente. Les causes :
   - le départ d'un proche ;
   - un proche qui efface sa réponse ;
   - le changement de jour entre la lecture et l'ouverture ;
   - la répartition des proches communs entre les cercles, refaite quand les réponses possibles changent.

   Un départ ou une réponse effacée seuls mènent ailleurs. Le changement de jour aussi : la marque porte le jour, donc l'ouverture du nouveau jour repart. **Le cas qui bloque :** la manche passe de « cartes » à « rien », puis revient à « cartes » le même jour.
   - Je l'ai prouvé avec le moteur du serveur (le calcul qu'utilisent Aujourd'hui et l'ouverture). Configuration : un joueur dans trois cercles, deux proches communs, et des réponses fermées avant 18h mais enregistrées dans les secondes qui suivent. La manche passe de « cartes » à « rien » puis à « cartes » pour 11 joueurs sur 40 essayés.
   - Le moment où cela arrive : l'interface ouvre la manche d'elle-même vers 18h00:01. Il suffit qu'une réponse s'enregistre entre la lecture et l'ouverture pour que l'ouverture soit refusée. Si une autre s'enregistre ensuite, la manche revient et Deviner reste bloqué.
   - Des départs dans la journée peuvent produire la même bascule, mais il en faut un dans une fenêtre d'un aller-retour réseau.
3. **Le tirage refait avec les curseurs des auteurs donne une manche vide.** Aujourd'hui calcule sans les curseurs et y trouve des cartes, donc le blocage dure toute la journée. Il faut au moins quatre réponses possibles, dont au moins trois déjà servies dans une autre manche ouverte du jour. Je l'ai seulement lu, pas démontré.

Deux appareils qui ouvrent la même manche ne sont pas un cas de refus : le second reçoit la manche déjà ouverte.

## La correction

Elle tient en une ligne de code (plus des commentaires) dans `jeu/public/ecrans/deviner.js`. Quand le serveur refuse une ouverture et fait relire l'état, l'interface traite désormais ce refus comme une ouverture ratée, mais seulement après la relecture :
- l'ouverture repart une fois au premier dessin qui suit le chargement suivant (retour au premier plan, réseau revenu, aller-retour d'onglet) ;
- elle ne repart jamais au redessin de la relecture elle-même, donc pas de boucle ;
- rien ne part si la session a changé pendant la relecture ;
- aucun mot à l'écran ne change.

**Un écart avec le brief, à valider.** Le brief demandait de retirer la marque seulement si Aujourd'hui relu présente encore la manche. Je la retire à chaque refus de ce type. C'est identique dans le cas du brief, et cela couvre aussi la manche qui revient plus tard : avec la condition du brief, ce second cas resterait bloqué. Il a son propre test. Si vous préférez la condition stricte, il faut trois lignes de plus et retirer ce second test.

**Deux tests ajoutés** dans `jeu/tests/navigateur/deviner.test.ts`, tous deux rouges sans la correction et verts avec :
- la manche toujours présentée : deux refus, un seul renvoi par chargement, l'écran inchangé, puis la manche s'ouvre ;
- Aujourd'hui passe à « En attendant », puis la manche revient et s'ouvre.

## Le commit

`43d3d28c`, sur la branche `worktree-agent-a7ec140fd0072a6ce`. Rien n'a été poussé ni fusionné. Le message dit que le changement ne partira qu'avec une nouvelle fabrication de l'application, après la relecture d'Apple.

## Les contrôles

Lancés depuis `jeu/`, après la dernière modification :

| Contrôle | Résultat |
|---|---|
| Vérification des types (deux configurations) | 0 erreur |
| `npm run -s controle` | « Contrôle : OK » |
| Tests du socle, des règles et de l'interface | 501 sur 501 réussis |
| `tests/navigateur/deviner.test.ts` | 67 sur 67 réussis (65 + 2 nouveaux) |
| `tests/navigateur/ta-journee.test.ts` | 18 sur 18 réussis |
| `tests/navigateur/aujourdhui-attente.test.ts` | 81 sur 81 réussis |

J'ai ajouté ces deux derniers fichiers parce qu'ils envoient aussi l'ouverture. Le lien vers `node_modules` a été retiré à la fin.

## Limites

- **Rien n'a été joué contre le vrai serveur.** Mes tests du navigateur utilisent un serveur simulé. La preuve côté serveur repose sur le moteur seul, sans la base ; je n'ai pas touché à la base de test. Le troisième cas n'est que lu.
- **La fréquence n'est pas mesurée.** Le cas qui bloque demande un joueur dans trois cercles avec des proches communs, et des enregistrements qui tombent au bon moment dans les secondes après 18h. Le chiffre de 11 sur 40 dépend de la configuration choisie, ce n'est pas une fréquence réelle.
- **Le troisième cas reste en partie vide après la correction.** Le serveur refuse l'ouverture toute la journée. Désormais l'interface réessaie une fois à chaque chargement, mais l'écran reste vide. Le défaut est côté serveur : Aujourd'hui calcule sans les curseurs, l'ouverture avec. C'est à Back-end de le traiter.
- **Pas vérifié sur la branche de D-187.** Les tests ne la couvrent pas. Sa refonte de la répartition peut faire disparaître la bascule du deuxième cas ou en changer la fréquence.
- **Les autres refus.** Ceux de la même famille (`introuvable`, `non_connecte`, `mise_a_jour_requise`) suivent désormais le même chemin. Je n'y vois aucun effet visible, mais je ne l'ai pas testé un par un.
- Je n'ai lu en entier ni `docs/decisions.md` ni `docs/projet.md` : seulement D-187 et le rapport source.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts
- Sorties des contrôles : (scratchpad) frontend-ouverture-tsc.txt, (scratchpad) frontend-ouverture-controle.txt, (scratchpad) frontend-ouverture-unitaires.txt, (scratchpad) frontend-ouverture-deviner.txt, (scratchpad) frontend-ouverture-ta-journee.txt, (scratchpad) frontend-ouverture-aujourdhui-attente.txt
- Les tests rouges sur `main` : (scratchpad) frontend-ouverture-rouge-main.txt
- La preuve par le moteur : (scratchpad) frontend-ouverture-preuve/bascule.ts, sa sortie dans (scratchpad) frontend-ouverture-preuve-sortie.txt
