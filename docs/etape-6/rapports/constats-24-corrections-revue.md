<!-- Recopié par l'orchestrateur depuis le rapport de l'agent (23 décembre 2026) ; l'outil de recopie a échoué. Chemins du scratchpad abrégés. -->

# Constats du 24 : corrections de la revue

A, B, C et F sont corrigés. Le défaut trouvé hors du brief l'est aussi : un 401 effaçait le jeton qu'une autre page avait rangé. D, E et G n'ont pas changé. Toutes les vérifications demandées passent. Rien n'est poussé.

Branche : `worktree-agent-a50ba8aa9ec313e30`. L'arbre est propre. Cinq commits, sur 81296a0 :

| Commit | Constat | Ce qui change |
|---|---|---|
| 0d47a1e | B | L'accueil d'abord, le retrait de l'abonnement ensuite |
| f1fb333 | A | Un onglet resté sur l'ancienne session ne retire plus l'abonnement de la nouvelle |
| 434c7eb | F | Un commentaire dans `cloisonnement.test.ts` |
| 0f49511 | C | La règle exacte des démarrages, et la note de mise en ligne |
| 92af6e4 | Jeton rangé | Un 401 n'efface plus le jeton rangé par une autre page |

## B : l'accueil d'abord, le retrait ensuite
- Dans `jeu/public/app.js`, `actualiser()` range le nouvel état et dessine l'écran d'abord.
- Le retrait part ensuite, par `retirerApresDisparition`. Il ne bloque plus l'écran.
- Un abonnement demandé pendant un retrait attend sa fin. Sans cela, le retrait emporterait le nouvel abonnement.
- La garde du jeton reste : si le jeton a changé dans la page, rien ne part.
- C7 de `jeu/CONTRAT.md` le dit. La fin de C2 est ajustée pour concorder.

## A : deux onglets, ou l'icône et un onglet
- Avant le retrait, la page relit le jeton rangé avec `natif.lireJeton()`.
- S'il existe et diffère de celui que la page envoie, rien n'est retiré. Sans jeton rangé, le retrait se fait.
- Pour connaître le jeton de la page, une fonction est ajoutée dans `jeu/public/client.js` : `jetonActuel()`.
- C7 le dit.

## Le jeton rangé, après un 401 (le défaut trouvé hors du brief)
Il n'y a qu'un stockage pour les onglets et l'icône. Une page restée sur une session perdue effaçait le jeton rangé au premier 401, même s'il appartenait à une autre page. Cette autre page était déconnectée à sa prochaine ouverture. Trois gardes, toutes sur la porte web seulement :
- **Le 401 lui-même** (`client.appeler`) : le jeton rangé n'est effacé que s'il est encore celui que la demande a envoyé.
- **L'oubli du jeton** (`client.oublierJeton`) : une page qui n'a plus de jeton n'en efface aucun. C'est le chemin d'un 401 sur « Tout effacer », qui appelle `g.oublierJeton()`.
- **L'abonnement** (`oublierJeton` dans `app.js`) : il ne part pas si le stockage range le jeton d'une autre session. C'est la règle de A.

C6 et le tableau des erreurs de `CONTRAT.md` le disent.

## C : la règle des démarrages
- Le dernier point de 6.4 dans `jeu/DECISIONS-TECHNIQUES.md` commence par la règle : « L'ancien code ne doit jamais démarrer après le nouveau tant que le nouveau tourne ».
- Pourquoi : chaque démarrage retire tous les droits, puis donne ceux de sa propre liste.
- Elle vaut pour toute migration qui ajoute une table : 0012 ici, et la coupure (0013) sur sa branche.
- Sans danger : le chevauchement de chaque installation chez Scalingo, et deux conteneurs du même code.
- Le danger : l'ancien conteneur redémarre pendant le chevauchement. Le remède : redémarrer le nouveau ensuite.
- Le retour arrière ne casse rien, et le prochain démarrage du nouveau code rétablit les droits.
- La règle reste dans 6.4.
- Nouveau fichier `docs/etape-6/sortie/note-mise-en-ligne.md` : la règle en une ligne, avec un renvoi à 6.4, rien d'autre.

## F, et D, E, G
- **F** : un commentaire à `jeu/tests/socle/cloisonnement.test.ts:174`. En mode « roles », le refus vient désormais du droit (42501). Le mode « repli » prouve encore la règle par ligne.
- **D** : rien de changé. UX doit encore valider.
- **E** : rien de changé. La revue ne demandait qu'une note.
- **G** : pas de test. La garde se lit maintenant avant le retrait, et un test n'est pas simple à écrire.

## Les tests ajoutés
Tous dans `jeu/tests/navigateur/porte-web.test.ts`, dans le bloc « session disparue ».

**Pour A et B :**
- **B, l'écran** : avec un service muet, l'accueil vient en moins de 2,5 s.
- **B, l'attente** : un abonnement demandé pendant le retrait part après lui.
- **A, un autre jeton rangé** : rien n'est retiré, et le jeton rangé n'est pas touché.
- **A, aucun jeton rangé** : le retrait se fait.
- **A, l'icône et un onglet de Chrome** : deux vraies pages du même navigateur. L'« icône » se connecte par Google et s'abonne. L'onglet relit son état, trouve sa session perdue, et ne retire rien.

**Pour le jeton rangé :** les deux pages passent par une fonction commune, `deuxPages`.
- **Un 401 sur « Moi » dans l'onglet** : le jeton de l'icône reste, son abonnement aussi.
- **Un 401 sur « Tout effacer »** dans les Réglages de l'onglet : le jeton de l'icône reste, son abonnement aussi.
- **Témoin, une seule page** : son jeton part, et l'abonnement aussi.
- **Témoin, iPhone** : le jeton part du trousseau. Le seul appel au pont qui touche au jeton est `ElenchosNatif.effacerJeton` ; aucune lecture n'est ajoutée.
- Les deux témoins passent avant et après la correction.

## Les contre-épreuves
Sorties dans le scratchpad de la session (`sorties/`).

**A et B :**
- **Le code d'avant ces corrections** : le test de l'écran échoue (l'accueil vient au bout de 5 350 ms) ; les deux tests où un autre jeton est rangé échouent.
- **Sans l'attente** : le test de l'attente échoue. L'abonnement part au bout de 80 ms, pendant le retrait.
- **Sans la relecture du stockage** : les deux tests où un autre jeton est rangé échouent.

**Le jeton rangé :**
- **Le code d'avant** : les deux tests à deux pages échouent, le jeton de l'icône est effacé. Les témoins passent.
- **Avec la seule garde du 401** : « Tout effacer » échoue toujours, le jeton est effacé.
- **Sans la garde de l'abonnement** : « Tout effacer » échoue sur l'abonnement, 1 retrait au lieu de 0.

## Règle 0
- Dans l'application iPhone, `gestes.web` n'existe pas, et `etat.porte` vaut null.
- Les gardes de `client.js` ne s'appliquent que si `etat.porte === 'web'`. Sinon, l'effacement se fait par le même appel qu'avant, sans lecture ajoutée.
- `jetonActuel()` ne fait que lire une valeur. Il ne touche à rien.
- `natif.js` n'a pas changé.
- La suite d'interface de l'iPhone passe : 197 sur 197.

## Les vérifications après le dernier commit

| Vérification | Résultat |
|---|---|
| `tsc`, serveur | 0 |
| `tsc`, interface | 0 |
| `controle` | OK |
| `build` | 179 sur 179 |
| Suite navigateur de la porte web (`porte-web`, `porte-web-serveur`, `pages-web`), base jetable | 68 sur 68 |
| Suite d'interface de l'iPhone | 197 sur 197 |
| Socle `droits` et `cloisonnement` (après C et F) | 36 sur 36 |

Chaque base PostgreSQL jetable était hors du dépôt, sous `/tmp`. Elles sont arrêtées et effacées. Le lien `node_modules` a été recréé non suivi, puis retiré.

## Fusion
`git merge-tree` a été lancé avant le dernier commit, qui ne touche pas `DECISIONS-TECHNIQUES.md`.
- Avec la branche de la coupure : les deux conflits annoncés par la revue, et aucun autre. `DECISIONS-TECHNIQUES.md` : la règle reste dans 6.4, la partie 7 suit. `droits.test.ts` : garder les deux tests.
- `CONTRAT.md` et `cloisonnement.test.ts` se fusionnent seuls.
- Avec la branche des curseurs : aucun conflit.

## Limites et question ouverte
- **Une question pour UX.** Deux sessions vivantes dans le même navigateur : l'onglet, sur l'ancienne, touche « Me déconnecter » ou réussit « Tout effacer ». Il efface encore le jeton de l'icône et retire son abonnement, comme avant. Ce cas est laissé tel quel, car il demande un choix : déconnecter tout le navigateur, ou seulement cette session ? Si c'est seulement cette session, l'onglet rechargé s'ouvrirait sur la session de l'icône.
- **Une fenêtre minime.** Sur la porte web, la relecture du jeton et son effacement sont deux opérations séparées. Une autre page qui rangerait un jeton exactement entre les deux le perdrait.
- **E reste ouvert** : un retrait abandonné à 5 secondes peut encore aboutir plus tard.
- **Rien n'a été vu dans un vrai Chrome sur Android.** L'abonnement et son retrait sont joués par le harnais, où chaque page a son propre faux abonnement. Les tests comptent donc les retraits demandés par l'onglet, pas l'état d'un vrai abonnement commun.
