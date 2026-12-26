<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe, le troisième tour : le miroir et les demandes, le rapport de l'auteur

Les deux parties sont faites, en deux commits séparés après `a906c363`, sur la branche `worktree-agent-a39ff93a2d5b8ae1d`. Rien n'est poussé.
- `5b0f977d` : `GET /api/miroir` entre dans la liste.
- `810a19d5` : les demandes bourrées par l'application. Ce commit se retire seul (`git revert 810a19d5`).

Migration : non. La 0015 est intacte. Le serveur ne change pas dans le second commit.

## 1. `GET /api/miroir` entre dans la liste (commit `5b0f977d`)

- **La taille.** Dans `jeu/src/serveur/serveur.ts`, `'GET /api/miroir': 1024`. Sa plus grande réponse fait 852 octets : c'est la forme où il reste un texte à deviner, plus longue que le bilan.
- **Le calcul** est dans `jeu/tests/socle/taille-fixe-sans-base.test.ts`, qui couvre maintenant dix-neuf routes.
- **Le test avec base** (`jeu/tests/socle/taille-fixe.test.ts`) mesure le texte à deviner, puis le bilan. Les variantes donnent des bilans « score », « surprises », « score », « surprises », et le JSON seul change de longueur.
- **La 1.18 de `DECISIONS-TECHNIQUES.md`** est à jour : dix-neuf routes, la ligne du tableau, la ligne « En bref ».
- **Pas de règle 6** dans la note du porteur, comme vous l'avez demandé : la relecture de la page de Scalingo reste dans la 1.18.

## 2. Les demandes bourrées par l'application (commit `810a19d5`)

**Dans `jeu/public/client.js`** : une liste fermée `TAILLES_DES_DEMANDES` et une fonction `corpsDeLaDemande`, appelée par `appeler`. Le corps est complété par des espaces jusqu'à la taille de la route, ou jusqu'à son multiple suivant, comme pour les réponses. La taille est le plus grand corps que le serveur accepte, arrondi au Kio supérieur ; elle vaut 1 Kio pour chaque route.

| Route | Ce que la longueur trahissait | Plus grand corps |
|---|---|---|
| `POST /api/repondre` | « aucune » ou une raison | 48 octets |
| `POST /api/entree/repondre` | « aucune » ou une raison, et `null` pour une réponse reprise ou le pari du créateur | 211 octets |
| `POST /api/miroir/parier` | rien (un chiffre), bourrée parce qu'elle porte un pari | 102 octets |
| `POST /api/deviner/poser` | un visage posé ou retiré (`null`) | 152 octets |
| `POST /api/deviner/pourquoi` | rien (la raison devinée est un chiffre), bourrée parce qu'elle porte un choix | 87 octets |

Les trois autres gestes de Deviner ne portent aucun choix dans leur corps : `passer` envoie une carte, `ouvrir` et `valider` un cercle. Ils ne sont pas bourrés.

Les bornes viennent des vérifications du serveur :
- un texte : « T » suivi de 4 chiffres au plus ;
- un identifiant : 64 signes ASCII au plus ;
- le jeton d'un lien : 128 signes au plus.

**Le serveur accepte un ancien client comme un nouveau**, sans aucun changement :
- `JSON.parse` accepte les espaces après le JSON ;
- la limite du corps, 16 Kio (`TAILLE_MAX_CORPS`), les laisse passer ;
- le type reste `application/json`.

**Les tests :**
- **Sans base** (`taille-fixe-sans-base.test.ts`, quatre tests de plus) :
  - pour chaque route, chaque corps possible à ses bornes part avec le même nombre d'octets et se relit tel quel (par exemple « position 3, aucune » contre « position 5, raison 2 », les deux à 1 024 octets) ;
  - nus, ces corps changeraient de longueur ;
  - la liste est fermée ;
  - un corps trop grand passe au multiple suivant.
- **Avec base** (`taille-fixe.test.ts`, un test de plus) : les variantes 1 et 4 envoient des demandes bourrées par le vrai `client.js`, les variantes 2 et 3 des demandes nues. Chaque route bourrée est jouée des deux façons, et le serveur ne répond jamais `requete_invalide`. Un essai le confirme : avec un serveur modifié pour refuser les espaces, ce test échoue. Le code a ensuite été remis à l'identique.
- **Navigateur** (Chromium) : sept fichiers qui passent par ces routes ont été joués, 256 tests sur 256. Ce sont `bout-en-bout`, `repondre`, `deviner`, `cercles` (qui inclut le miroir), `entree`, `defi-arrete` et `porte-web-serveur`.

**Ce que cela demande :**
- **À l'application iPhone :** une nouvelle fabrication, et rien d'autre. Le fichier `client.js` est embarqué dans l'application ; aucun code natif et aucun réglage ne changent. Tant que l'ancienne version reste installée, ses demandes partent nues et le serveur les accepte. Il n'est pas utile de relever la version minimale.
- **À la porte web :** rien. Le serveur sert lui-même `public/client.js` (il n'y a pas de `web/client.js` pour le remplacer). Une page déjà ouverte garde l'ancien fichier jusqu'à son prochain chargement.

**La 1.18** a une nouvelle partie, « Les demandes ». Elle reprend tout ce qui précède : les routes, la règle, les bornes, le serveur inchangé, les preuves, l'iPhone, la porte web, et ce que la taille ne cache pas.

## Les contrôles

J'ai tout relancé avant chaque commit. La base d'essai neuve est dans un dossier à mon nom : un dossier temporaire sur le port 54361 pour le premier commit, puis un dossier temporaire sur le port 54362 pour le second. Les ports ont été vérifiés libres. Au départ, la base n'avait ni schéma ni rôle. Elle a été arrêtée et effacée à la fin.

| Contrôle | Premier commit | Second commit |
|---|---|---|
| Les deux `tsc` | OK | OK |
| `controle` (`(scratchpad) backend-taille-controle.txt`) | code 0, OK | code 0, OK |
| Tests sans base, des règles et de l'interface | 443 sur 443 | 447 sur 447 |
| Suite complète avec base | 1 091 sur 1 091 | 1 092 sur 1 092 |

Les tests du navigateur, 256 sur 256, ont été joués une fois, entre les deux commits, après la modification de `client.js`. Le dossier de travail est propre et le lien vers `node_modules` est retiré.

## Ce qui reste

- **Le contrat n'a pas changé dans ce tour.** Il permet déjà un corps bourré, mais ne dit pas que le serveur doit continuer d'accepter des espaces en fin de corps. Si vous voulez l'écrire, ce serait une demi-phrase dans la 1.7, à côté de celle sur les réponses.
- **Les notes déjà écrites tiennent :** la route de la raison écrite (lot 4) entrera dans les deux listes, et la borne de l'erratum viendra de Contenu.
- **La durée** des réponses reste décrite, mais n'est pas construite.

## Limites

- **L'adresse d'une demande compte dans sa taille.** Elle est chiffrée, mais sa longueur s'additionne au reste : un réseau distingue donc `poser` de `passer` ou de `pourquoi`, et il compte les demandes. Il sait qu'un geste a été fait, mais ni quel visage ni quelle raison. Le routeur de Scalingo lit l'adresse en clair, comme avant.
- **L'iPhone reste exposé jusqu'à la prochaine fabrication**, puis tant qu'une ancienne version reste installée.
- **Ce que le test avec base ne couvre pas :** le cas `jeton` non nul du défi (un joueur déjà inscrit) et le pari `null` du créateur. Le test sans base, lui, les couvre.
- **Les tests du navigateur** n'ont tourné que dans Chromium, pas dans WebKit.
