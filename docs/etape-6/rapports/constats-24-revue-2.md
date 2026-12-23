<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Seconde revue : les constats du 24

Objet : commits `0d47a1e`, `f1fb333`, `434c7eb`, `0f49511`, `92af6e4`, branche `worktree-agent-a50ba8aa9ec313e30`, depuis `81296a0`. Rien n'a été modifié, commité ni poussé ; l'arbre est propre, tête `92af6e4`.

## Verdict

**OK avec corrections.** A, B, C, F et les trois gardes du jeton sont justes, et l'iPhone n'est pas touché. Aucune correction ne bloque la fusion, ni l'allumage de la porte pour le seul père du porteur. Deux choses à savoir avant de conclure :

- un trou reste dans les gardes, que j'ai reproduit (constat 1) : sa fenêtre est très étroite ;
- un test de la suite iPhone a échoué 2 fois sur 22 passes du fichier entier à la tête, 0 sur 24 à la base (constat 2). Je l'attribue à un défaut intermittent déjà connu, sans l'avoir prouvé.

## Ce que j'ai lancé

Sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-constats24-2/`.

| Commande | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `controle` | OK | `controle.txt` |
| suite sans base (`build`) | 179/179 | `sans-base.txt` |
| navigateur, porte web (`porte-web`, `porte-web-serveur`, `pages-web`), base jetable | 68/68 | `navigateur-porte-web-avec-base.txt` |
| `tests/interface` | 40/40 | `interface-iphone.txt` |
| navigateur iPhone (tout sauf les 3 fichiers de la porte web), sans base | 195 passent, 2 annulés : `bout-en-bout` exige une base | `navigateur-iphone.txt` |
| les mêmes, avec la base | **196/197, 1 échec** (constat 2) | `navigateur-iphone-avec-base.txt` |
| un essai à moi, hors dépôt | échoue comme prévu : il reproduit le constat 1 | `essai-revue.test.ts`, `essai-revue.txt` |

- La base : PostgreSQL 16 dans `/tmp/elenchos-pg-revue-constats24-2`, port 54392. Arrêtée et effacée.
- Le lien `jeu/node_modules` : refait, puis retiré.
- « La suite d'interface de l'iPhone » : j'ai lancé les deux lectures possibles, `tests/interface` (40) et les 197 tests navigateur hors porte web, qui sont ceux que compte l'auteur.

## Points vérifiés

### 1. A, la garde des deux pages (`jeu/public/app.js:539-549`)

- **Juste.** Le retrait ne part que si le stockage est vide ou range le jeton de cette page.
- **Aucun retrait légitime bloqué**, cas par cas :
  - une seule page, session échue : `GET /api/etat` répond `ok` avec « aucune », pas 401. La page garde donc son jeton mort, le stockage aussi, ils sont égaux : le retrait se fait ;
  - une seule page, 401 sur un geste : le jeton part du stockage, qui est vide : le retrait se fait (témoin de l'auteur) ;
  - une seule page après « Me déconnecter » : `client.oublierJeton` efface, le stockage est vide : le retrait se fait (test existant, ligne 874) ;
  - l'autre onglet s'est déconnecté : stockage vide, le retrait se fait.
- **Un seul cas où il ne part pas sans autre session vivante** : le stockage range le jeton, mort lui aussi, d'une troisième session. L'abonnement reste dans le navigateur, sans ligne au serveur. Sans effet : c'est l'état d'avant le constat 3, et la prochaine connexion le reprend.

### 2. B, l'accueil d'abord (`app.js:158-184`, `:555-559`)

- **Aucune course dans la page.** Le seul chemin qui abonne est `abonnerLeNavigateur`, et il attend `memoire.retrait` avant d'appeler `web.abonnement`. La garde du jeton est relue dans la chaîne, juste avant `desabonner`.
- **`memoire.retrait` ne reste pas pendant.** `lireJeton` est immédiat, et `desabonner` court contre une minuterie de 5 s. Deux retraits enchaînés se vident l'un après l'autre : le premier ne remet pas à `null` la promesse du second.
- **Aucune erreur non rattrapée.** La chaîne finit par `.catch`, `natif.lireJeton` est `async`, et le dernier `.then` ne peut pas lever.
- **L'état est rangé avant le retrait** : la seconde relecture en échec, décrite par la première revue, ne rend plus l'ancien écran.
- Reste la course inverse, sans gravité : un abonnement déjà parti quand le retrait commence peut aboutir après lui. Le navigateur garde alors un abonnement que le serveur refuse (401). Même état qu'avant le constat 3.

### 3. Le jeton rangé après un 401 (`jeu/public/client.js:64-69`, `:132-138`)

- **Les trois gardes sont justes** pour ce qu'elles visent : le 401.
- **La règle 0 tient.** `configurer` ne reçoit `porte: 'web'` qu'à `app.js:496`. Sur l'iPhone, `etat.porte` vaut `null` :
  - `etat.porte !== 'web'` est vrai, donc `lireJeton` n'est pas évalué et `effacerJeton` part comme avant ;
  - `etat.porte === 'web' && avant === null` est faux, donc `oublierJeton` efface comme avant ;
  - `jetonActuel()` ne fait que lire ;
  - `natif.js` n'a pas changé. Le témoin iPhone le prouve : un effacement, aucune lecture.
- **Aucune page ne reste connectée avec un jeton mort.** Après un 401, `etat.jeton` passe à `null` dans tous les cas, garde ou pas. L'état relu dit « aucune » : l'accueil. Rien n'a changé là-dessus.
- **L'inverse existe, sans gravité** : une page revenue à l'accueil sans jeton, alors que le stockage range celui, vivant, de l'autre page. Un rechargement la reconnecte. Une connexion depuis cette page ouvre une troisième session et remplace le jeton rangé.
- **Stockage vide** : rien à effacer ; le retrait de l'abonnement se fait.
- **Stockage illisible ou valeur mal formée** : `lireJeton` rend `null`. Le jeton n'est pas effacé, mais il n'est pas lu non plus au démarrage : sans effet. Le retrait de l'abonnement se fait.
- **Deux sessions vivantes ne doublent pas le message** : l'envoi ne prend qu'une ligne par adresse (`planificateur.ts:227`, `DISTINCT ON`).

### 4. C, la règle et la note

- **La règle est exacte** face à `roles.ts:174-184` (tout retirer, puis donner sa propre liste) et à `installation.ts:33-35` (sous verrou).
- Elle concorde avec la branche de la coupure, qui prévoit deux conteneurs du même code.
- **La note est exacte, mais trop courte** : constat 4.

### 5. La question laissée à UX

**Non, ce n'est pas un risque à corriger avant d'allumer pour le père seul.**

- **Le cas demande deux sessions vivantes dans le même navigateur.** Il faut deux pages ouvertes à l'accueil, et une connexion dans chacune. Le parcours normal n'y mène pas : l'icône installée après la connexion relit le jeton rangé, donc la même session.
- **Il demande ensuite un geste délibéré** : « Me déconnecter », puis sa confirmation.
- **L'effet se répare seul** : l'autre page continue de jouer, mais sans message de 18h, jusqu'à sa prochaine ouverture à froid, où elle montre l'accueil. Une reconnexion par Google rend tout. Rien n'est perdu.
- **Le comportement actuel dit ce que dit l'écran** : « Sur ce téléphone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. » Déconnecter tout le navigateur est donc la lecture la plus proche des mots validés.
- À trancher avant d'ouvrir à plusieurs joueurs, avec le constat 1, qui passe par le même chemin.

### 6. L'application iPhone déjà installée

- Les cinq commits ne touchent aucun fichier du serveur : `public/`, des tests et de la documentation.
- L'application installée embarque son propre `app.js` : rien ne change pour elle.
- À la prochaine fabrication, le nouveau `client.js` se comporte comme l'ancien, puisque `porte` vaut `null`.

## Constats

**1. « Me déconnecter » dans l'onglet resté sur une session perdue efface encore le jeton de l'icône et retire son abonnement.** `jeu/public/ecrans/reglages.js:270-272`, `jeu/public/client.js:64-69`. Gravité : faible aujourd'hui, par sa fenêtre ; même effet que le constat A d'origine.
- La cause : le vrai serveur répond `ok` à `POST /api/deconnexion` sans session (`routes/reglages.ts:211`, prouvé par `serveur-http.test.ts:235`). Aucun 401 ne vide donc le jeton de la page, et les trois gardes ne jouent pas.
- Reproduit avec les deux pages de l'auteur, en faisant répondre `ok` au faux serveur : le jeton rangé passe à `null`, et l'onglet demande 1 retrait.
- **Le faux serveur de `deuxPages` s'écarte ici du vrai** : il répond 401 à cette route (`porte-web.test.ts`, liste `LIBRES`). Les tests ne peuvent donc pas voir ce cas.
- La fenêtre : l'écran de confirmation doit être ouvert dans l'onglet périmé, et le toucher doit arriver avant la relecture de l'état au retour au premier plan, soit une seconde environ.
- Correction : ajouter `POST /api/deconnexion` aux routes libres du faux serveur, puis traiter ce cas avec la question d'UX. Si UX choisit « seulement cette session », la même règle que pour le 401 ferme les deux : n'effacer le jeton rangé que s'il est celui de la page.

**2. Un test de la suite iPhone échoue par moments.** `jeu/tests/navigateur/entree.test.ts:437` (« le joueur inscrit… »), attente de l'écran « rejoindre » après « Continuer ». Gravité : à surveiller.
- À la tête : 2 échecs sur 22 passes du fichier entier. À `81296a0` : 0 sur 24. Le test lancé seul : 0 sur 15 des deux côtés.
- L'écart n'est pas significatif, et le chemin ne touche aucune ligne changée : le bouton fait `aller('suite')` puis redessine. Le commentaire du test décrit ce défaut (« un toucher pendant l'attente était perdu »).
- Je ne peux pas prouver que ces commits n'y sont pour rien. Les 197 sur 197 de l'auteur ne sont donc pas garantis à chaque passe.

**3. C6 dit une phrase trop large.** `jeu/CONTRAT.md:960`. Gravité : très faible.
- « Elle ne retire pas non plus l'abonnement du navigateur » n'est vrai que si le stockage range un autre jeton. Stockage vide, la page le retire, et le témoin de l'auteur le prouve.
- L'en-tête de `client.js` (ligne 12) renvoie à C7 ; la règle est en C6.

**4. La note de mise en ligne tient en une ligne sans titre, et il lui manque le remède.** `docs/etape-6/sortie/note-mise-en-ligne.md`. Gravité : faible.
- Ajouter : un titre, à quoi on reconnaît la panne, et le geste qui répare (redémarrer la nouvelle version).
- Elle est dans `sortie/`, avec les documents du porteur, mais parle de « droits sur les tables ». Si le porteur doit la lire, elle est à réécrire pour lui, et elle passe par le circuit.

**5. La lecture du jeton et son effacement sont deux gestes séparés.** `client.js:137`. Gravité : très faible. Dit par l'auteur. Une fonction qui compare et efface d'un seul geste dans `natif-web.js` fermerait la fenêtre.

**6. D, E et G de la première revue restent ouverts**, comme le dit l'auteur. D attend toujours UX.

## Conflits de fusion (`git merge-tree`)

- **Avec `worktree-agent-ae24baf920e36f805` (les curseurs, `89bf4dd`) : aucun conflit.** Aucun fichier en commun. Deux bases de fusion, sans effet.
- **Avec `worktree-agent-a34609761a0e70fdb` (la coupure, `f0a9caf`) : deux conflits de texte, les mêmes qu'à la première revue.**
  - `jeu/DECISIONS-TECHNIQUES.md`, ligne 473 : garder les deux côtés. La règle et ses trois sous-points restent en fin de 6.4 ; la partie 7 suit.
  - `jeu/tests/socle/droits.test.ts`, ligne 71 : garder les deux tests. Le `});` qui suit le conflit ferme le second : il faut en ajouter un entre les deux.
  - `jeu/CONTRAT.md`, `jeu/src/base/roles.ts` et `jeu/tests/socle/cloisonnement.test.ts` se fusionnent seuls.
  - La coupure ne touche ni `jeu/public` ni `jeu/web`.
- **Un texte à retoucher après la fusion** : dans 6.4, « la coupure (`0013`), sur sa branche » ne sera plus vrai.
- À relancer après la fusion : `droits.test.ts`, `cloisonnement.test.ts`, les deux `tsc`.

## Limites

- Rien n'a été vu dans un vrai Chrome sur Android. Le harnais donne à chaque page son propre faux abonnement : les tests comptent les retraits demandés, pas l'état d'un vrai abonnement commun.
- La course entre deux pages (l'une retire pendant que l'autre s'abonne) n'est pas essayée : jugée à la lecture.
- L'ancienne application iPhone n'a pas été lancée : sa compatibilité vient de la lecture du diff.
- Le comportement de Scalingo (chevauchement de l'ancien et du nouveau conteneur) n'est pas vérifié d'ici.
- Le socle avec base (`droits`, `cloisonnement`) n'a pas été relancé : il n'était pas demandé, et les deux commits concernés n'y changent qu'un commentaire.
- Les fusions sont simulées : aucun test n'a tourné sur un arbre fusionné.
- Le constat 1 est reproduit avec un faux serveur réglé pour répondre comme le vrai, pas contre le vrai.
- Je n'ai pas relu `docs/decisions.md` entrée par entrée.
- Je tourne sur le modèle de cette session ; je ne peux pas vérifier d'ici qu'il est celui que fixe la règle des relectures.
