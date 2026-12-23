<!-- Rapport de Back-end (la commande du lien du relecteur chez Scalingo), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# La commande du lien du relecteur chez Scalingo (Back-end)

## 1. Réponse au brief

**La ligne du geste 7 est juste. Elle reste telle quelle :**
```
.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"
```
Je propose d'ajouter une ligne à « Si ça bloque » (voir le point f).

Les vérifications portent sur la copie de travail de `/home/user/elenchos`. Je n'ai rien lancé.

**a. Le dossier de départ**
- Scalingo installe `jeu/`. Le guide de l'étape 1 fixe `PROJECT_DIR=jeu` (`docs/etape-6/pas-a-pas-etape1.md`, l. 217), comme `jeu/DECISIONS-TECHNIQUES.md` (l. 300) et `jeu/src/serveur/principal.ts` (l. 1-2).
- `jeu/Procfile`, l. 1 : `web: node src/serveur/principal.ts`. Ce chemin est relatif. Le serveur tourne, donc le dossier de départ est bien le contenu de `jeu/`.
- `outils/lien-relecture.ts` est le seul chemin qui dépend du dossier de départ. Les imports `../src/...` se lisent depuis le fichier lui-même. Aucun `process.cwd()` dans `jeu/src`.
- `outils/` est bien livré avec le serveur : il n'existe aucun `.slugignore`, ni à la racine ni dans `jeu/`.

**b. La commande Node**
- Il n'existe pas de `.node-version` ni de `.nvmrc` (cherchés à la racine et dans `jeu/`). La version vient seulement de `jeu/package.json`, l. 6-8 : `"node": "22.24.0"`.
- Node 22.24.0 lance les `.ts` sans réglage, comme le `Procfile` le fait déjà pour le serveur. `node outils/lien-relecture.ts` suit le même chemin.
- Le seul paquet extérieur dont l'outil a besoin est `pg`, une dépendance installée en production (`package.json`, l. 24-27). Tous les autres imports de `jeu/src` sont `pg`, `oauth4webapi` ou des modules de Node.

**c. Les réglages lus dans le conteneur ponctuel** (`jeu/src/serveur/config.ts`)
- **La base** : `SCALINGO_POSTGRESQL_URL`, sinon `DATABASE_URL` (l. 181).
- **`SECRET_SESSION`** : au moins 32 octets (l. 189-200). L'outil vérifie la base et ce secret, sinon il s'arrête (`lien-relecture.ts`, l. 56-59).
- **`ADRESSE_PUBLIQUE`** : sert au lien (l. 82). L'outil ne la vérifie pas : absente, elle devient `http://localhost:<port>` (config.ts, l. 167-168). Sur le serveur en ligne, le démarrage l'exige en `https` (l. 169, 174, 344-345). Comme le serveur tourne, elle est posée. Sa valeur prévue est `https://elenchos.osc-fr1.scalingo.io` (pas-a-pas-etape1.md, l. 216). Cela confirme le début du lien annoncé au geste 7.
- **`MODE_ROLES`** (l. 184-187) : il ne sert qu'à `--effacer` (l. 66). La fabrication du lien et `--retirer` passent par la connexion du propriétaire de la base, quel que soit le mode (`jeu/src/base/connexion.ts`, l. 63).
- `CLE_REPONSES` et `CLE_IDENTITES` ne servent pas à l'outil.
- L'outil lit les mêmes réglages que le serveur. Ce qui marche pour le serveur marche donc pour lui, à condition que le conteneur ponctuel reçoive bien ces réglages. Je ne l'ai pas vérifié moi-même : c'est la lecture de la doc de Scalingo dans le guide, partie 4.

**d. Les droits en base, en mode repli**
- La connexion est celle du propriétaire des tables, avec `-c elenchos.module=proprietaire` (connexion.ts, l. 9-10 et 63).
- `module_courant()` rend alors « proprietaire » : l'utilisateur n'est aucun des rôles `elenchos_*` (`migrations/0002-cloisonnement.sql`, l. 28-37). Les règles par ligne s'appliquent au propriétaire lui-même (0002, l. 336-337).
- Les règles nécessaires existent (`migrations/0009-demonstration.sql`, l. 57-62) : ajouter, lire et retirer, seulement pour les liens de sorte « relecture ».
- L'écriture n'a pas de `RETURNING` (lien-relecture.ts, l. 38-40) : la seule règle d'ajout suffit.
- Ce mode de connexion marche déjà sur cette base : le serveur l'utilise à chaque démarrage pour les migrations (`jeu/src/base/installation.ts`, l. 18).
- `--effacer` passe par le module du ménage. C'est le même appel que le module du matin, que le serveur fait chaque jour (`jeu/src/serveur/demonstration.ts`, l. 244-245).
- Des tests couvrent les deux modes, roles et repli : `jeu/tests/socle/demonstration.test.ts`, l. 45 (boucle sur les deux modes), l. 132 et l. 417-428. Le propriétaire de la base y est un rôle sans privilège (`jeu/src/base/LISEZMOI.md`, l. 87). Je ne les ai pas lancés.

**e. Ce que l'outil écrit à l'écran**
- **Fabrication** : la phrase « Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu : », puis le lien seul (l. 83). La phrase du guide est mot pour mot celle-là, apostrophe typographique comprise.
- **Forme du lien** : `<ADRESSE_PUBLIQUE>/invitation#lien=` puis 43 signes (l. 41). Le jeton fait 32 octets en base64url, sans `=` final (`crypto.ts`, l. 16-17 et 74-76).
- **Erreurs** : trois phrases fixes, sans aucun détail (l. 57, 62 et 91). Le `catch` avale l'erreur (l. 90-92).
- **Rien d'autre** : ni pseudo, ni adresse, ni réponse, ni clé. Aucun des modules importés n'écrit quoi que ce soit au chargement.
- **Le seul élément sensible est le lien.** S'y ajoutent les lignes de Scalingo, et peut-être un avertissement de Node, sans secret (non vérifié).

**f. Ligne proposée pour « Si ça bloque »**
« La commande se termine sans rien afficher, ou le lien ne commence pas par `https://elenchos.osc-fr1.scalingo.io/` : ne vous en servez pas, et écrivez-le-moi. » Raison : le point 2 des limites.

**g. Les options `--effacer` et `--retirer` existent**
Elles sont lues à la l. 60. Tout autre argument, ou plus d'un, affiche « Usage : … » et arrête l'outil.
- **`--retirer`** (l. 44-47 et 77-80) :
  - il retire **tous** les liens de relecture, y compris un lien refait plus tard ;
  - il affiche « Liens de relecture retirés : N. Ils ne s’ouvrent plus. » ;
  - il ne touche ni les comptes des relecteurs ni les cercles déjà nés (l. 8-9).
- **`--effacer`** (l. 49-52 et 65-73) :
  - il efface les vraies personnes de **tous** les cercles de démonstration, quel que soit leur âge : les membres non inventés, et les joueurs provisoires liés à leurs liens (demonstration.ts, l. 218-228) ;
  - l'effacement se fait en base, comme « Tout effacer ». Les cercles de démonstration et les membres inventés partent avec ces personnes (0009, l. 269-304) ;
  - il affiche « Comptes de relecture effacés : N. … ». N compte aussi les joueurs provisoires ;
  - il ne retire pas le lien ;
  - il ne peut pas toucher le vrai compte du porteur : un compte existant n'entre jamais dans un cercle de démonstration (demonstration.ts, l. 54 ; routes/entree.ts, l. 390 ; 0009, point 7). En revanche, il effacerait un compte à part que le porteur aurait créé par ce lien pour la vidéo.
- **L'ordre prévu est cohérent avec le code** : `--effacer` d'abord, `--retirer` plus tard, sur indication de l'équipe (pas-a-pas-app-store.md, l. 485-494). La phrase du guide (l. 31) est exacte.

## 2. Décisions antérieures touchées

Aucune. La règle « rien sur un joueur ne va à l'équipe » tient : l'outil n'affiche que le lien ou des nombres (point e).

## 3. Limites et doutes

1. **La commande n'a jamais tourné chez Scalingo.** Le dossier de départ est déduit du `Procfile` et de `PROJECT_DIR`. Je ne l'ai pas lu dans une doc de Scalingo.
2. **Une sortie muette est possible, mais peu probable.** L'outil ne fait rien s'il ne se reconnaît pas comme fichier lancé (l. 89). Cela arriverait si son chemin chez Scalingo passait par un lien symbolique : il finirait alors sans rien écrire. Le serveur, lui, n'a pas cette garde, donc rien ne prouve encore qu'elle passe chez Scalingo. D'où la ligne proposée au point f.
3. **La version qui tourne est celle de la dernière mise en ligne, pas celle du dépôt.** `origin/mise-en-ligne` pointe sur f383ba0 (`.git/refs/remotes/origin/mise-en-ligne`). Mes outils (lecture seule) ne m'ont pas permis de comparer `lien-relecture.ts` entre f383ba0 et la copie lue. Si la mise en ligne du 24 passe avant le geste 7 et que ce fichier change, il faut revérifier la phrase.
4. **`MODE_ROLES=repli` en production** : je le tiens du brief, le dépôt ne le confirme pas. C'est sans effet sur la fabrication du lien.
5. **Points hors du code, non vérifiés** : les commandes ponctuelles pendant l'essai gratuit, le comportement de PowerShell, le port 5000, la syntaxe `--region`/`--app` de l'outil de Scalingo. Cette syntaxe est celle des guides de l'équipe (pas-a-pas-app-store.md, l. 117 et 490).
6. **Connexions à la base** : le serveur en ouvre au plus 10 (principal.ts, l. 123-126), l'outil 1. Je n'ai pas vérifié la limite de la plus petite base. Risque faible.
7. **`--effacer` ne révoque pas chez Apple.** La révocation demande un code que l'application fournit au moment de « Tout effacer » (`revocation.ts`, l. 6-7). C'est le même comportement que l'effacement automatique à 30 jours.
8. **À essayer avec une vraie personne** : le geste 7 par le porteur, sur son PC.
