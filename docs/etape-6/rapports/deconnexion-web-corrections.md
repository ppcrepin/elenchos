<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# D-109 : corrections de la revue de code

Les sept constats sont traités : cinq en code, deux par écrit dans C6. Chaque correction est dans un commit à part, et chaque changement de code a une contre-épreuve qui fait échouer un test. Tout passe : la suite navigateur avec la base tourne en entier, 312 sur 312. Rien n'est poussé.

Branche `worktree-agent-a43d941b38ec14ba5`, tête `294dbc3`, six commits sur `d80f6d8`. Je n'ai pas touché à `toutEffacer`, `entree.js`, `compte.js` ni `DECISIONS-TECHNIQUES.md` : leur diff depuis `d80f6d8` est vide.

## Les corrections

**1. Une session disparue efface le jeton rangé, s'il est encore celui de la page (`caf4a37`).**
- **Code :** `retirerApresDisparition` (app.js), sur la porte web seulement, efface le jeton avant de retirer l'abonnement. C'est la règle du 401. L'iPhone ne change pas.
- **Tests :** P3 est ajouté ; l'onglet suit à son retour au lieu de jouer sans message. Le test d'une seule page vérifie aussi que le jeton part.
- **C6 et C7 :** la phrase est ajoutée.
- **Contre-épreuve :** sans l'effacement, ces deux tests échouent.

**3. Les essais P1, P2 et P5 deviennent des tests ; la ligne `memoire.jetons += 1` est prouvée (`4581ee2`).**
- **Épreuve de la ligne :** dans `deuxPages`, la réponse de l'état peut maintenant être retardée (`retarder`). Une lecture de l'état partie avec l'ancien jeton revient après que la page a suivi. Sans la ligne, l'écran du jeu (`aujourdhui`) revient sur une page sans jeton, et le test échoue.
- **Les quatre autres lignes sont des ceintures.** Retirées une par une, elles ne font échouer aucun test (27 sur 27 passent). Un commentaire dans le code dit pourquoi :
  - `o.jeton === undefined` (client.js) : le jeton passé à part est déjà oublié par la page, donc il n'est jamais égal à `etat.jeton`.
  - La remise à zéro de l'abonnement envoyé : `changerJeton` et `rangerJeton` la refont, et rien ne la lit à l'accueil.
  - `oublierLaSession({ parcours: true })` : `actualiser` oublie déjà la session. Le parcours est oublié plus tard, par un lien, par « J'ai déjà un compte » ou par la connexion suivante.
  - Le `rendre()` immédiat : le premier dessin d'`actualiser` le refait dans le même tour.

**4. « Me déconnecter » ferme aussi la session du jeton rangé (`7d2ea61`).**
- **Code :** sur la porte web, le geste lit le jeton rangé avant de l'effacer. S'il n'est pas celui de la page, une seconde `POST /api/deconnexion` part avec l'option `jeton`, sans faire attendre l'écran. Sur l'iPhone, rien n'est lu.
- **Tests :** trois tests du geste vérifient la seconde fermeture : l'onglet resté sur l'ancienne session, la page qui a perdu son jeton, et le stockage qui refuse l'effacement.
- **C6 :** la phrase est ajoutée.
- **Contre-épreuve :** sans la seconde fermeture, ces trois tests échouent.

**5. L'événement `storage` est construit (`d4fd96c`).** Je ne l'ai pas jugé risqué.
- **Code :** `surJetonRetire` dans natif-web.js. Il ne réagit qu'à la clé du jeton (ou au stockage vidé d'un coup), et seulement si le navigateur se lit ensuite sans jeton. Dans `demarrerDansLeNavigateur` seulement, l'application suit la déconnexion si la page tient un jeton ; une page sans jeton ne bouge pas.
- **Ce qui change pour le joueur :** une page visible suit tout de suite, comme elle le ferait à son retour. Le cas retenu au constat 2 se voit donc aussitôt.
- **Tests :** trois tests avec deux pages visibles.
- **Le harnais :** une nouvelle option, `sourdeAuStockage`, est mise par défaut dans `deuxPages`, pour que les tests du retour au premier plan prouvent toujours ce chemin. Ce blocage doit être posé avant le chargement de la page : posé après, il ne passe pas avant l'écouteur du jeu dans Chromium (vu en essai).
- **Contre-épreuves :**
  - sans l'écouteur, trois tests échouent ;
  - sans la garde du jeton de la page, un test échoue ;
  - sans le filtre de la clé, un test échoue ;
  - la contre-épreuve M4, rejouée, fait échouer dix tests.
- **Non prouvé :** l'événement entre un onglet et la fenêtre de l'icône sur un vrai Chrome Android. C'est écrit dans « Ce qui n'est pas prouvé ici ».

**6 et 7. Trois limites de plus dans C6 (`8073cfc`).** Les limites de C6 sont maintenant une liste, une par ligne.
- **Constat 6, une connexion pendant le retrait du geste :** vu dans le code seulement. Je n'ai pas de contre-épreuve à lui donner.
- **Constat 7, une page à l'accueil ne reprend pas le jeton rangé :** le test de P5 est prolongé jusqu'au retour de l'icône. Si l'on fait reprendre le jeton au retour, ce test échoue.
- **Constat 7, le stockage qui refuse l'effacement :** l'autre page ne suit pas, mais elle relit l'état, trouve sa session fermée et montre l'accueil. Le test du refus est prolongé pour le vérifier. Sans l'effacement de la correction 1, ce test échoue.

**2. Le comportement retenu est écrit dans C6, sans changer le code (`294dbc3`).**
- **La règle :** une page qui efface son propre jeton mort vide le stockage, après un 401 ou une session disparue. Une autre page qui tenait une autre session vivante la quitte, à son retour ou tout de suite si elle est visible.
- **Pourquoi c'est le moindre mal :** il n'y a qu'un abonnement par navigateur, et il part. Si l'autre page restait, elle jouerait sans message de 18h sans le savoir.
- **L'écart :** il contredit une phrase de D-109 point 1. C6 dit que le journal la précisera.
- **Ce qui le tient :** le test P3, dont la contre-épreuve est celle de la correction 1.

## Vérifications

| Vérification | Résultat | Fichier (dans le scratchpad) |
|---|---|---|
| `tsc` serveur | code 0 | `frontend-d109-tsc-serveur.txt` |
| `tsc` interface | code 0 | `frontend-d109-tsc-interface.txt` |
| `controle` | OK | `frontend-d109-controle.txt` |
| `build` | 201 sur 201 | `frontend-d109-build.txt` |
| `tests/interface` | 42 sur 42 | `frontend-d109-interface.txt` |
| Suite navigateur complète, avec la base | 312 sur 312, aucun sauté | `frontend-d109-navigateur.txt` |

Le scratchpad est `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`.
- **Les contre-épreuves :** dans `frontend-d109r-contre-epreuve-*.txt`.
- **Le script :** `frontend-d109-scripts/contre.py`. Il remplace un texte, lance les tests, puis remet le fichier tel quel.

La base PostgreSQL de test a été arrêtée et supprimée. Le lien `jeu/node_modules` a été retiré, et l'arbre est propre.

## Limites
- Tout a tourné dans Chromium, deux pages côte à côte. Rien n'a tourné sur un vrai Chrome Android.
- Le constat 6 n'est vu que dans le code.
- Je n'ai pas corrigé deux comportements, qui découlent du code et qu'aucun test ne joue :
  - Si le stockage refuse d'écrire le jeton à la connexion, la page quitte sa session à son premier retour. Ce n'est vrai que si la lecture du stockage marche encore, ce qui me paraît très rare. Je ne l'ai pas écrit dans C6.
  - Si le stockage refuse l'effacement et que la fermeture n'atteint pas le serveur, la prochaine ouverture à froid retrouve la session. Cette limite-là est écrite dans C6.
- La branche de la coupure a avancé à `a426f1d` : 13 commits que ma branche n'a pas. Je ne l'ai pas refusionnée ; `merge-tree` ne montre aucun conflit.
- Node installé : 22.23.5, alors que `package.json` demande 22.24.0.
