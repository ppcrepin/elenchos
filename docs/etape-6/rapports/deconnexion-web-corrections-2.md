<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# D-109 : corrections de la seconde revue

Les six constats sont corrigés. J'ai aussi trouvé et corrigé un défaut de la première correction du constat 1 : il pouvait effacer la session encore vivante d'un invité. La suite navigateur complète, sur la base jetable, passe : 315 sur 315. Rien n'est poussé.

Branche `worktree-agent-a43d941b38ec14ba5`, tête `015509f`. Huit commits par-dessus `294dbc3`, sans réécrire l'historique. Je n'ai touché ni à `toutEffacer`, ni à `entree.js`, ni à `compte.js`, ni à `DECISIONS-TECHNIQUES.md`.

## Les corrections

- **A, le test P2 instable (`08c6925`).** J'ai ajouté l'attente demandée avant le `Promise.all`. Lancé seul 12 fois de suite, sur une machine chargée (charge moyenne 17 à 20) : 12 passages.
- **A étendu (`015509f`).**
  - **Le symptôme :** au premier passage de la suite complète, un autre test a échoué une fois : celui de la lecture de l'état en vol, qui prouve `memoire.jetons += 1`. Cause identique : juste après le geste de l'icône, l'onglet lit encore l'ancien jeton.
  - **La correction :** huit tests jouent la même suite (un effacement dans une page, puis le retour d'une autre qui doit suivre). Chacun attend maintenant que cette page lise le stockage vide (`voitLeStockageVide`).
  - **Les essais :** le test de l'état en vol, lancé seul 12 fois : 12 passages. Le groupe D-109, 3 fois : 21 sur 21 chaque fois.
  - **Le test prouve toujours la ligne :** sans `memoire.jetons += 1`, il échoue encore (« aujourdhui » apparaît parmi les écrans montrés).
  - La sortie du passage qui a échoué a été écrasée par le passage suivant ; le détail de l'échec est celui-ci.
- **B, le renvoi à D-113 (`60c8350`).** Dans C6, « le journal la précisera » devient « D-113 la précise ». D-113 n'est pas dans ma branche ; je l'ai vu dans le journal du dépôt principal.
- **C, « si elle entend le changement » (`17e273d`).** Les trois phrases demandées sont changées dans C6. J'ai fait la même retouche à deux phrases qui avaient le même défaut, ainsi qu'au commentaire du branchement dans app.js :
  - la règle de la session disparue (« suit alors à son retour ») ;
  - la limite de la page restée à l'accueil (« comme quand elle est visible »).
- **D, l'essai A devient un test (`676a1fb`).**
  - **Le cas joué :** l'icône et un second onglet sur le même jeton, plus l'onglet d'une autre session vivante. Les trois pages entendent le changement. La session meurt : les trois montrent l'accueil, avec deux fermetures, dont celle de l'autre session (D-113). Seule l'icône retire l'abonnement.
  - **Après les trois retours :** une lecture de l'état par page, puis le calme. Le calme est attendu dix secondes au plus, pour qu'une boucle soit détectée sans dépendre d'une fenêtre fixe. Une première version, à fenêtre fixe, a échoué une fois sur trois sous la charge.
  - **Contre-épreuve :** sans l'écouteur `storage`, le test échoue.
- **Défaut trouvé en préparant E, hors de la liste (`d463132`).**
  - **Le défaut :** la branche « disparue » d'`actualiser` se déclenche à tout changement de sorte de session, pas seulement à sa mort. Or un invité dont l'entrée dans le cercle est refusée passe de `provisoire` à `compte`, puis revient à `provisoire`, sous le même jeton (`creerCompteDeLInvite`, `defaire`, dans `src/serveur/connexion.ts`). La correction du constat 1 effaçait alors le jeton rangé d'une session vivante : à la prochaine ouverture, l'invité aurait perdu son défi. Avec E, il l'aurait perdu tout de suite.
  - **La correction :** le jeton n'est effacé que si l'état dit `aucune`, comme C6 le formulait déjà.
  - **Test :** une session qui passe de provisoire à compte, puis revient. J'ai vu ce test échouer avant la correction ; sans la garde, il échoue aussi.
  - **Ce que je n'ai pas changé :** cette bascule vide aussi le parcours, sur l'iPhone comme sur le web, et retire l'abonnement sur le web. C'est antérieur à mon travail ; je n'y ai pas touché.
- **E, le jeton mort oublié par la page (`fbc5880`).**
  - **Le code :** sur la porte web, `retirerApresDisparition` lâche le jeton de la mémoire là où il l'efface du stockage. Le compte des jetons avance avec. Ce n'est fait que si l'état dit `aucune`, et pas si une nouvelle session est arrivée entre-temps.
  - **Plus large que demandé :** je le lâche aussi quand le stockage est déjà vide, ou quand il range le jeton d'une autre session (qui reste rangé). Sinon, la règle « plus aucune demande ne porte le jeton mort » n'aurait pas tenu dans ces deux cas.
  - **Tests :** après une session disparue, aucune demande ne porte le jeton mort et aucune fermeture ne part. Cela vaut au retour au premier plan, au retour du réseau, puis après un toucher. Le test D vérifie en plus qu'aucune demande ne porte de jeton après les trois retours.
  - **Contre-épreuve :** sans le lâcher, ces deux tests échouent.
  - **iPhone :** les témoins iPhone de porte-web passent, ainsi que toute la suite.
- **F, la course avec « Tout effacer » (`60b726d`).** Une limite de plus dans C6 : si « Tout effacer » est en vol quand une autre page fait « Me déconnecter », le serveur peut répondre `non_connecte` sans rien effacer. C'est vu dans le code seulement. La ligne ne dit pas ce que l'écran montre alors, puisque l'écran « Rien n'a été effacé » est en construction chez l'autre agent.

## Vérifications

Toutes les sorties sont dans le scratchpad : `(scratchpad de la session) `.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `frontend-d109r2-tsc-serveur.txt` |
| `tsc` interface | code 0 | `frontend-d109r2-tsc-interface.txt` |
| `controle` | OK | `frontend-d109r2-controle.txt` |
| `build` | 201 sur 201 | `frontend-d109r2-build.txt` |
| Suite navigateur complète, base jetable (port 55110, `/tmp/pg-d109-3`) | 315 sur 315, aucun test sauté | `frontend-d109r2-navigateur.txt` |
| `tests/interface` (en plus de la liste) | 42 sur 42 | `frontend-d109r2-interface.txt` |

Les deux `tsc`, `controle` et `build` ont été relancés à la tête finale. Les répétitions et les contre-épreuves sont dans `frontend-d109-p2-repete.txt`, `frontend-d109r2-etat-en-vol-repete.txt` et `frontend-d109r2-contre-epreuve-*.txt`.

La base a été arrêtée et son dossier effacé. Le lien `jeu/node_modules` a été retiré, et l'arbre est propre.

## Limites

- Tout a tourné dans Chromium, rien sur un vrai Chrome Android.
- Deux corrections ne se sont pas montrées stables du premier coup ; leurs répétitions passent toutes, et j'ai rendu robustes tous les tests de même forme :
  - l'attente du constat A ne suffisait pas seule ;
  - la première version du test D avait échoué une fois sur trois sous la charge.
- Les constats E et F, et le défaut de la session qui change de sorte, viennent de la lecture du code. Le premier et le dernier sont aussi joués par des tests ; F ne l'est pas.
- Pendant une contre-épreuve, le proxy a refusé deux connexions de Chromium vers `www.google.com`. Elles viennent de Chromium lui-même, pas des tests, et aucun test n'a échoué à cause d'elles.
- La branche de la coupure est maintenant à `bd332f8`. Je ne l'ai pas refusionnée.
- Node installé : 22.23.5, alors que `package.json` demande 22.24.0.
