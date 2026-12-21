# Répétition générale de l'installation chez Scalingo (pas-à-pas, 5.1 à 5.3)

*Back-end, 21 décembre 2026, soir. Rien n'est commis ; aucun fichier du dépôt n'est modifié, hors ce rapport. Pour l'orchestrateur. Pas encore relu par Cohérence ni par le Vérificateur. La dernière partie, « Corrections du pas-à-pas », donne les phrases exactes à reprendre dans `docs/etape-6/pas-a-pas-etape1.md`.*

## En bref

1. **Ce qui a été rejoué** : une copie fraîche de la branche, fabriquée comme le fait le buildpack Node.js de Scalingo (Node 22.22.0 exact), puis lancée comme un conteneur web de Scalingo. La base exige TLS, comme avec « Force TLS ». Les trois temps ont été joués : 5.1, puis 5.2 et 5.3 rejoués en HTTP, horloge réglée au 22 décembre 8h. Le tout a été rejoué une seconde fois sur le dernier commit (`e6b2e68`), où le lot a été allongé.
2. **La fabrication passe.** Node 22.22.0 s'installe tel quel. Le script `build` passe ses 138 tests. Il ne faut rien hors de `jeu/`. Après l'élagage, il reste 15 paquets, aucun de développement. Le serveur n'utilise que `pg` et `oauth4webapi`.
3. **5.1 passe.** Le serveur sans clés prend son port en une seconde (Scalingo laisse 60 s). Il ne sert que `/preparer`, sans toucher la base.
4. **5.2 échouera probablement.** La documentation de Scalingo ne donne pas à l'utilisateur de la base le droit de créer des rôles. Dans ce cas, le serveur s'arrête au redémarrage sur `{"evenement":"erreur","erreur":"42501"}`, et le guide ne dit pas quoi faire. **Correctif sans code, testé** : ajouter `MODE_ROLES=repli` et redémarrer. Tout passe alors.
5. **5.1 fera sans doute perdre dix minutes** : d'après la documentation de Scalingo, l'installation automatique part à chaque nouvel envoi sur la branche, et brancher une branche qui contient déjà le code n'en est pas un. Mieux vaut lancer tout de suite un « Manual deployment ».
6. **5.3 passe de bout en bout** sur le vrai code du serveur : carte d'accord, trois textes d'entrée, pseudo, connexion Apple, cercle, message de 18h, puis réponse au premier texte du jour (T04), à l'heure.
7. **La connexion chiffrée tient** que l'adresse de la base porte `sslmode=prefer`, `require` ou rien du tout. Le serveur ne retombe jamais en clair.
8. **Les clés .p8** se lisent sur une ligne comme sur plusieurs. Une clé abîmée n'empêche pas le démarrage : elle coupe seulement sa fonction, et le journal la nomme.
9. **Risque non bloquant** : Node 22.22.0 date de janvier, et six versions de sécurité sont sorties depuis. La 22.24.0 passe la même répétition.
10. **Neuf corrections du pas-à-pas** : deux pour 5.1, quatre pour 5.2, deux pour 5.3 et une pour la partie 6.

---

## 1. Ce qui a été rejoué, et comment

| Élément | Ce qui a été fait | Écart avec Scalingo |
|---|---|---|
| Code | Clone neuf de la branche de travail, d'abord au commit `466415a`, puis au commit `e6b2e68` (HEAD a bougé pendant le travail : lot allongé au jour 17, et une adresse dans `jeu/ios/`, que le serveur ne lit pas). Seul `jeu/` est extrait (`git archive HEAD jeu`), comme avec `PROJECT_DIR=jeu`. | Aucun |
| Buildpack | Lu dans ses sources (`Scalingo/nodejs-buildpack`, commit `688745b` du 18 décembre 2026), puis rejoué geste par geste : réglages par défaut, `npm ci --production=false`, `npm run build`, `npm prune`. La documentation de Scalingo vient de son dépôt public `Scalingo/documentation` (copie du 21 décembre 2026), puisque doc.scalingo.com est bloqué ici. | Le code du buildpack n'a pas été exécuté tel quel. Ses gestes ont été refaits dans le même ordre, avec les mêmes options et les mêmes variables. |
| Node | Téléchargé sur nodejs.org (v22.22.0). L'empreinte est vérifiée, et c'est celle de l'inventaire du buildpack. | Aucun |
| Conteneur | Environnement vidé, puis ce que Scalingo pose au démarrage : `PORT`, `CONTAINER=web-1`, `CONTAINER_SIZE=M`, `CONTAINER_MEMORY` (512 Mo), `APP`, `STACK`, et ce que pose le `.profile.d` du buildpack (`NODE_ENV=production`, `PATH`). La commande vient du Procfile : `node src/serveur/principal.ts`. | `NODE_EXTRA_CA_CERTS` pointait vers l'autorité de la fausse page d'Apple (ligne suivante), au lieu de celle de la base Scalingo. |
| Base | PostgreSQL 16 dans une grappe jetable : TLS seulement, mots de passe SCRAM, utilisateur ni superutilisateur ni `BYPASSRLS`. Il reçoit les droits que la documentation de Scalingo donne à l'utilisateur par défaut. Deux cas : sans `CREATEROLE` (ce que la documentation laisse penser) et avec. | PostgreSQL 18 est injoignable ici (dépôt apt.postgresql.org bloqué). La base partagée du port 54329 n'a pas TLS : elle n'a servi qu'à montrer qu'une base sans TLS est refusée. Elle n'a pas été reconfigurée, car d'autres agents s'en servent. |
| Horloge | D'abord l'horloge réelle : lundi 21 à 23h, le même jour de jeu que mardi matin (le premier texte est ouvert depuis 18h). Puis libfaketime au **22 décembre 2026, 8h00 heure de Paris**, pour le serveur et pour le client. En ligne, le réglage d'horloge du projet est refusé, à juste titre. | Aucun |
| Apple | Fausses valeurs au bon format : Team ID et Key ID de 10 signes, et deux clés EC P-256 jetables, fabriquées comme un vrai .p8 d'Apple (6 lignes, début `MIGTAgEAMBMG`). Pour aller jusqu'au bout de « Continuer avec Apple » avec le code du serveur sans retouche, un faux `appleid.apple.com` local a servi une clé publique jetable (ligne temporaire dans `/etc/hosts`, autorité locale). Cette ligne est retirée. | Aucun appel au vrai service d'Apple : ni le message de 18h ni la vraie connexion ne sont prouvés (5.4 le fera). |
| Ménage | La grappe, les bases, les clés et le faux service sont supprimés. Il ne reste que les scripts et les journaux du serveur, sans secret, dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/repetition-outils/` et `…/scratchpad/repetition-journal-*.log`. | — |

Le lot de lancement a été lu par le serveur seul. Ce rapport ne cite que des codes, des comptes et des dates.

---

## 2. Ce qui marche

### La fabrication (5.1, côté Scalingo)

| Point | Constat |
|---|---|
| Version de Node | `"engines": {"node": "22.22.0"}` est lu comme une version exacte par le résolveur du buildpack. L'inventaire du buildpack la contient (lien nodejs.org, empreinte identique à `SHASUMS256.txt`). Aucun avertissement « large plage » ni « fin de vie » : Node 22 est suivi jusqu'en avril 2027. |
| Détection | `jeu/package.json` suffit. Aucun fichier d'un autre langage (Gemfile, go.mod, pom.xml…) n'est à la racine de `jeu/`. |
| Dépendances | `npm ci --production=false` installe aussi les dépendances de développement : `NPM_CONFIG_PRODUCTION` n'est pas posé, et le buildpack passe `false` par défaut. |
| Script `build` | La garde des horaires écrit mot pour mot « Horaires : règle suspendue jusqu'à la sortie (D-075). » et rend 0. Puis 14 fichiers de tests, **138 tests sur 138**, en 8 secondes. Le résultat est le même avec les cinq `APPLE_*` et les trois clés dans l'environnement de fabrication (Scalingo les y met). Ces tests ne lisent pas l'environnement. |
| Élagage | `NODE_ENV=production`, donc `npm prune` tourne. Il reste 15 paquets (`pg` et les siens, `oauth4webapi`), aucun marqué « dev », 1,3 Mo. L'image fait 6,9 Mo. Quelques dossiers vides de noms de paquets restent, sans effet. |
| Hors de `jeu/` | La fabrication et le serveur ne lisent rien au-dessus de `jeu/` : ni import, ni chemin. Au démarrage, le serveur lit `pages/`, `public/textes/`, ses migrations et le lot, tous sous `jeu/`. |
| Exécution | Le serveur importe seulement des modules de Node, `pg` et `oauth4webapi`. Tous les démarrages de cette répétition ont tourné sur l'arbre **élagué**. Node 22.22.0 lit les fichiers `.ts` sans option et sans avertissement. |
| Taille de l'archive | Scalingo télécharge le dépôt entier : 142,7 Mo décompressés, pour une limite de 300 Mo. `docs/` en fait 135 Mo, `jeu/` 4,4 Mo. Ce n'est pas un problème pour demain, mais un point à surveiller. |
| Vérifications de GitHub | L'installation automatique de Scalingo « attend toujours » que les vérifications du dépôt (GitHub Actions) aient réussi. Les neuf fichiers commis de `.github/workflows/` ne se lancent qu'à la main (`workflow_dispatch`, `test-18h.yml` compris, D-075) : un envoi sur `mise-en-ligne` n'en déclenche aucune, et l'installation n'attend rien. |

### 5.1 : le premier démarrage, sans les trois clés

- Le port est pris en **1 seconde** (limite de Scalingo : 60 s). Le serveur répond depuis l'adresse du conteneur, pas seulement en local.
- `GET /preparer`, `/preparer.js` et `/preparer.css` répondent **200** en HTTPS, avec une règle de chargement stricte (`connect-src 'none'`) et `Cache-Control: no-store`. En HTTP simple, la réponse est **308** vers `https://elenchos.osc-fr1.scalingo.io/preparer`.
- Tout le reste répond **503** « Service indisponible. », y compris **`GET /`**. La page des clés est à `/preparer`, pas à `/`, et le guide le dit bien.
- La base n'est pas touchée (0 table) : **en mode préparation, les migrations ne tournent pas**, c'est voulu (`src/serveur/preparation.ts` ; CONTRAT 2.17). Elles tournent au redémarrage de 5.2.
- Le journal tient en une ligne : `{"evenement":"demarrage","detail":"mode preparation"}`. Mémoire : 110 Mo. Après SIGTERM, l'arrêt est propre en 2 secondes (Scalingo en laisse 30) : `{"evenement":"arret","detail":"signal"}`.
- La page porte bien le titre « Préparer le serveur » et les boutons « Créer les trois clés » et « Copier les trois lignes ».

### 5.2 : le redémarrage avec les trois clés

Les clés sont tirées comme le fait la page (32 octets au hasard, en base64url). Quand les rôles peuvent être créés (base avec `CREATEROLE`), ou en mode `repli`, le journal est propre :

```
{"evenement":"reglages","detail":"reglages incomplets","manquants":["GOOGLE_ID_CLIENT","GOOGLE_SECRET_CLIENT"]}
{"evenement":"migration","detail":"migrations jouees","nombre":11}
{"evenement":"roles","detail":"roles prets"}          (ou « repli » avec MODE_ROLES=repli)
{"evenement":"demarrage","detail":"temoin des cles enregistre"}
{"evenement":"demarrage","detail":"textes importes","nombre":37}
{"evenement":"reglages","detail":"reglages incomplets","manquants":["LIEN_APP_STORE"]}
{"evenement":"demarrage","detail":"pret"}
{"evenement":"planificateur","detail":"horloge en marche","nombre":1}
```

- **Le lot de lancement**, avec `PREMIER_JOUR=2026-12-21` et l'horloge au 22 décembre à 8h, heure de Paris : 3 textes d'entrée et 17 textes du jour (au commit `e6b2e68` ; 16 au commit `466415a`). Le calendrier va du 22 décembre 2026 au 7 janvier 2027, sans jour sauté. Le premier jour de jeu, le 22, porte **T04**, ouvert depuis lundi 18h. D-077 (au moins 3 et 7) est tenu. Le résultat de l'import ne dépend pas du jour où il a lieu : avec `PREMIER_JOUR` posé, C26 et C27 se jugent sur cette date.
- Au démarrage de 8h, le ménage du jour passe une fois (rien à effacer). Le serveur dit son horloge : 22 décembre, 07:00 UTC, prochaine bascule à 18h, heure de Paris.
- Recharger `/preparer` donne ensuite **404**, sans corps. En HTTP simple, `/` est renvoyé en HTTPS, et une demande à l'API est refusée (400).
- **Les clés changées** : en redémarrant avec un autre `CLE_REPONSES`, le serveur refuse de démarrer et écrit `{"evenement":"demarrage","detail":"cles changees","manquants":["CLE_REPONSES"]}`. C'est ce que dit la partie 6.
- **Les erreurs de collage des clés** : la valeur qui contient aussi le nom (`SECRET_SESSION=SECRET_SESSION=…`), deux clés seulement, ou une valeur entre guillemets sont refusées. Le journal nomme le réglage, et la partie 6 couvre ce cas. Une espace en fin de valeur est tolérée.

### 5.3 : « Créer mon cercle », rejoué en HTTP comme l'application

L'origine est `capacitor://localhost`, et le routeur de Scalingo ajoute `X-Forwarded-Proto: https`. Le parcours a été rejoué deux fois, horloge réelle et horloge du 22 décembre à 8h, sur les deux modes, avec le même résultat :

| Demande | Résultat |
|---|---|
| `GET /` · `/confidentialite` · `/invitation` · `/.well-known/apple-app-site-association` | 200 · 200 (nomme le responsable factice) · 200 · 200 JSON |
| `GET /api/droits` | 200, trois champs (`responsable`, `prenom`, `contact`), aux valeurs factices posées |
| `POST /api/creer` puis `POST /api/lien` | 200, mode `createur` |
| `GET /api/accord` (la carte d'accord) puis `POST /api/accord` (15 ans et plus) | 200 : version 1, 3 paragraphes, le responsable nommé ; puis 200 |
| Les trois textes d'entrée | T01, T02, T03, quatre raisons chacun ; trois réponses 200 ; puis `etat=finie` et le bilan, 200 |
| `POST /api/compte/pseudo`, `POST /api/connexion/debut` (Apple), `POST /api/connexion/apple` | 200, 200, `etat=connecte` |
| `POST /api/cercle`, `POST /api/abonnement` | 200, 200 |
| `GET /api/aujourdhui` | étape `repondre`, texte **T04** |
| `POST /api/repondre/ouvrir` puis `POST /api/repondre` | 200, puis 200 avec `enRetard=null` (à l'heure) ; l'étape suivante est `en_attendant` |
| `GET /api/cercles`, `/api/reglages`, `/api/compte` | 200 |
| `GET /api/moi` · `GET /api/revelation` | 404 « pas encore construit » (le portrait vient par mise à jour, D-075 ; l'application ne l'appelle pas) · 409 `rien_a_reveler` (normal le premier jour) |

Un jeton Apple mal signé reçoit `etat=connexion_echouee`. Le journal écrit une ligne, `{"evenement":"connexion","erreur":"signature","detail":"jeton refuse"}`, sans rien casser. Pendant les deux parcours, aucune ligne `"evenement":"erreur"`.

### Les clés .p8 d'Apple

L'essai a porté sur la lecture de la clé (`lireClePriveeApple`) et sur un démarrage complet, avec des clés jetables seulement.

| Forme collée | Résultat |
|---|---|
| Une ligne, par le geste du pas-à-pas | lue |
| Plusieurs lignes (le fichier tel quel ; essayé aussi au démarrage complet) | lue |
| Fins de ligne Windows, espaces à la place des retours, espaces autour, guillemets autour, fichier entier en base64 | lue |
| `\n` écrits en toutes lettres, clé tronquée, corps sans BEGIN ni END, END manquant, un signe de structure changé, clé SEC1, RSA ou P-384, nom du fichier à la place du contenu | refusée |
| Faute de frappe dans la partie secrète | **lue** (40 essais sur 40) : Apple la refuserait au premier message de 18h |

Une clé refusée **n'arrête jamais le serveur**. Il démarre jusqu'à « pret », coupe seulement la fonction de cette clé (message de 18h, ou révocation à « Tout effacer ») et nomme le réglage dans la première ligne « reglages incomplets » : `"manquants":["APPLE_CLE_MESSAGES","GOOGLE_ID_CLIENT","GOOGLE_SECRET_CLIENT"]`. Le porteur doit donc savoir lire cette ligne (correction C4).

### La connexion chiffrée à la base

Le serveur retire `sslmode` de l'adresse et chiffre toujours, sauf avec `sslmode=disable` (réservé à la base locale de test). L'essai est fait avec son propre code de connexion :

| Adresse | Base « Force TLS » | Base sans TLS |
|---|---|---|
| sans `sslmode` | chiffrée, TLS 1.3 | refusée (« The server does not support SSL connections ») |
| `sslmode=prefer` (ce que donne Scalingo pour ce plan) | chiffrée, TLS 1.3 | refusée |
| `sslmode=require` | chiffrée, TLS 1.3 | — |
| `sslmode=disable` | refusée par la base | — |

**Réponse à la question du brief** : contre la base PostgreSQL 18 de Scalingo, avec « Force TLS », la connexion sera chiffrée, que l'adresse porte `sslmode` ou non. Le serveur ne retombe jamais en clair. Le certificat de la base n'est pas vérifié (point E5). Sur PostgreSQL 18, les migrations n'emploient aucune des constructions dont le comportement a changé depuis la 16 : ni colonne calculée, ni vue matérialisée, ni index sur fonction, et chaque fonction fixe son `search_path`. La documentation de Scalingo ne décrit aucun regroupeur de connexions devant la base ; elle conseille d'en mettre un dans l'application, ce que fait le serveur. Les paramètres envoyés à l'ouverture d'une connexion (`-c role=…`, `-c elenchos.module=…`) devraient donc passer. C'est une déduction, pas un essai.

### Le processus

- **Procfile** : `web: node src/serveur/principal.ts`. Node est dans le `PATH` posé par le `.profile.d` du buildpack. La commande est un seul appel à `node`, sans script intermédiaire. Scalingo envoie le signal d'arrêt « au processus lancé dans le conteneur ».
- **Port** : `PORT` est lu, et le serveur écoute sur toutes les adresses. Le démarrage complet (migrations, rôles, import) prend environ 1 seconde ici.
- **Arrêt** : après SIGTERM, le serveur ferme son écoute et ses connexions à la base, écrit `{"evenement":"arret","detail":"signal"}`, et s'arrête en 1,3 à 2 secondes (Scalingo en laisse 30).
- **Mémoire** : entre 110 et 125 Mo résidents, selon le moment et la version de Node, pour un conteneur M de 512 Mo, la taille par défaut. 200 demandes lancées ensemble sont toutes servies (200) en 115 ms.
- **Connexions à la base** : 9 au plus par conteneur, plus une au démarrage, soit une vingtaine pendant le court chevauchement de deux conteneurs. Le plan Starter 512M en accepte 30 (60 par Go).

---

## 3. Ce qui échoue, ou fait perdre du temps

### E1. Bloquant probable en 5.2 : le serveur ne peut pas créer ses rôles

- **Le scénario.** Au redémarrage avec les clés, le serveur joue les 11 migrations, qui sont enregistrées. Puis il crée ses cinq rôles (`CREATE ROLE "elenchos_jeu" …`). Sans le droit `CREATEROLE`, PostgreSQL répond « permission denied to create role », et le serveur s'arrête avant de prendre son port. Le journal montre :
  ```
  {"evenement":"migration","detail":"migrations jouees","nombre":11}
  {"evenement":"erreur","erreur":"42501"}
  ```
  Aucune ligne « demarrage » ne vient. D'après sa documentation (« Boot Errors »), Scalingo réessaie jusqu'à 20 fois et laisse tourner l'ancien serveur, celui qui attend les clés. La page « Préparer le serveur » s'afficherait donc encore ▲.
- **Pourquoi c'est probable.** La page de Scalingo « Managing Users » (Shared Resources, mise à jour le 2 novembre 2026) énumère les droits donnés à l'utilisateur par défaut : `CREATE` sur le schéma `public`, tous les droits sur la base, ses tables et ses séquences. Il n'y a rien sur `CREATEROLE`. Ce n'est pas une preuve, mais aucune page ne le donne.
- **Ce que dit le guide aujourd'hui.** 5.2, geste 6, envoie à la partie 6 si « rien ne vient au bout de dix minutes ». La partie 6 fait copier les noms de la ligne « reglages incomplets », ici `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT` : des noms normaux, qui ne disent rien de la panne. Le code `42501` n'est demandé nulle part.
- **Le correctif minimal, sans code, testé ici.** Ajouter `MODE_ROLES=repli` dans **Environment**, puis redémarrer. Ce repli était déjà prévu (`jeu/src/base/LISEZMOI.md`, « Ce qui reste à vérifier chez Scalingo », point 1 ; DECISIONS-TECHNIQUES 1.6). Sur la même base, juste après l'échec, le résultat est « migrations jouees 0 », « repli », « temoin des cles enregistre », « textes importes », « pret », puis tout le parcours 5.3. Aucune clé n'est perdue : l'échec avait eu lieu avant l'enregistrement du témoin des clés.
- **Choix pour l'orchestrateur** (technique, rien du porteur) :
  - **A. (Recommandé)** Garder le mode `roles` par défaut, et écrire dans 5.2 la consigne exacte pour le cas `42501` (correction C5). Si Scalingo donne `CREATEROLE`, on garde les droits par colonne. Sinon, cela coûte un redémarrage de plus, sans aller-retour avec l'équipe.
  - **B.** Poser `MODE_ROLES=repli` dès 3.7. On gagne deux minutes, mais on renonce aux droits par colonne même si Scalingo les permettait. En repli, le cloisonnement des cercles et la séparation des modules tiennent par les règles par ligne, contre l'oubli mais pas contre un code fautif (LISEZMOI, « Les deux modes »).

### E2. Très probable en 5.1 : rien ne s'installe tout seul au branchement

- **Le scénario.** L'équipe pousse sur `mise-en-ligne`, puis le porteur branche cette branche avec « Automatic deployments ». D'après les pages « Deploy with GitHub » et « SCM Integration », Scalingo installe « à chaque envoi sur la branche » (« every time you push »), prévenu par un webhook posé au branchement. Or le branchement n'est pas un envoi. Le porteur attend donc dix minutes (geste 2), nous écrit, puis lance « Manual deployment ». Aucune page ne dit le contraire, mais aucun écran de Scalingo n'a été vu.
- **Pourquoi l'ordre ne peut pas changer.** La branche doit exister pour être choisie dans le tableau de bord. Pousser un commit de plus pour déclencher l'installation passerait par `main` (règle de `CLAUDE.md`) et demanderait un nouvel « allez-y ».
- **Le correctif minimal** : un « Manual deployment » de `mise-en-ligne` juste après le branchement, si rien n'a démarré au bout d'une minute (correction C1). Cette consigne vaut aussi si Scalingo installe de lui-même au branchement. Les envois suivants partiront d'eux-mêmes.

### E3. Risque, non bloquant : une version de Node qui n'a pas les correctifs de sécurité de l'année

- **Le constat.** Le dépôt fixe Node 22.22.0, sorti le 12 janvier 2026. D'après `nodejs.org/dist/index.json`, six versions de sécurité de la même branche sont sorties depuis : 22.22.2, 22.23.0, 22.23.2, 22.23.4, 22.23.5 et 22.24.0 (7 décembre 2026). Le serveur sera public dès demain. Les machines des agents tournent en 22.23.5 : on teste déjà autre chose que ce qui sera installé.
- **L'essai.** Avec Node 22.24.0 (empreinte vérifiée, présent dans l'inventaire du buildpack), la fabrication passe ses 138 tests sur 138. Le serveur démarre jusqu'à « pret », sans ligne d'erreur, et sert le parcours.
- **Le correctif minimal** : `"node": "22.24.0"` dans `jeu/package.json`, puis la suite entière des tests (avec la base) sur 22.24.0, avant `main`, puis `mise-en-ligne`. Il faut aussi mettre à jour la ligne « Node 22 (22.22.0) » de `jeu/DECISIONS-TECHNIQUES.md`. C'est à l'orchestrateur de choisir : maintenant, avec le même « allez-y », ou juste après les deux premières révélations.

### E4. Faible : une faute de frappe dans la partie secrète d'une clé .p8 ne se voit qu'à 18h

Le serveur accepte une clé dont un signe de la partie secrète a changé : elle reste une clé valable, mais ce n'est plus la bonne. Apple la refuserait au premier message, et 5.4 le montrerait le soir même. Le geste du pas-à-pas copie sans rien retaper, ce qui rend la faute peu probable. Pour plus tard, `lireClePriveeApple` pourrait comparer la clé publique rangée dans le fichier à celle qu'on en déduit. C'est une modification de code, et rien ne presse avant demain.

### E5. Pour plus tard : le certificat de la base n'est pas vérifié

La connexion est chiffrée, mais l'identité du serveur de base n'est pas contrôlée (`rejectUnauthorized: false`). À l'exécution, le buildpack pose `NODE_EXTRA_CA_CERTS=/usr/share/ca-certificates/Scalingo/scalingo-database.pem`, l'autorité des bases Scalingo. La vérification pourrait donc s'allumer plus tard, après avoir regardé sur la vraie base que le nom du certificat correspond. Ce n'est pas pour demain.

---

## 4. Corrections du pas-à-pas (`docs/etape-6/pas-a-pas-etape1.md`)

Pour chaque correction : l'endroit, ce qui ne va pas, puis la phrase à mettre à la place.

**C1. 5.1, geste 2 (faux, E2).** Le guide fait attendre dix minutes une installation qui ne partira pas d'elle-même.
> 2. Si aucune installation n'a démarré au bout d'une minute, ouvrez **Manual deployment**, toujours dans **Deploy** : branche `mise-en-ligne`, puis le bouton qui lance l'installation ▲. C'est normal : le code est déjà sur la branche, et Scalingo n'installe de lui-même qu'au prochain envoi de l'équipe, pas au moment où vous branchez.

**C2. 5.1, geste 3 (il manque le signe de réussite).** Le porteur n'a aucun moyen de savoir que 5.1 a réussi avant d'ouvrir 5.2. À ajouter à la fin du geste :
> Une fois l'installation finie, onglet **Logs** de l'application ▲ : une ligne contient « mode preparation ». C'est le signe attendu : le serveur attend ses trois clés (5.2).

**C3. 5.2, geste 1 (ambigu).** Le porteur pourrait ouvrir l'adresse seule, sans `/preparer`. À ajouter :
> L'adresse seule, sans `/preparer`, affiche « Service indisponible. » : c'est normal à ce stade.

**C4. 5.2, geste 6 (ambigu : il y a deux lignes, pas une).** Remplacer la phrase « Une ligne « reglages incomplets » qui ne nomme que `LIEN_APP_STORE` (et `GOOGLE_ID_CLIENT`, `GOOGLE_SECRET_CLIENT`, tant que Google n'est pas réglé) est normale. » par :
> Deux lignes « reglages incomplets » sont normales : l'une nomme `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT` (tant que Google n'est pas réglé), l'autre `LIEN_APP_STORE`. Si l'une d'elles nomme autre chose, par exemple `APPLE_CLE_MESSAGES` ou `RESPONSABLE_CONTACT`, le serveur tourne, mais sans la fonction de ce réglage : écrivez-nous ce nom, sans sa valeur.

**C5. 5.2, geste 6 (il manque le cas le plus probable, E1 ; option A).** À ajouter après la phrase de C4 :
> Si une ligne contient « erreur » suivi de « 42501 », et qu'aucune ligne « pret » ne vient, Scalingo ne permet pas au serveur de créer ses rôles. Onglet **Environment**, ajoutez la ligne `MODE_ROLES=repli` (ce n'est pas un secret), enregistrez, puis redémarrez (geste 5). Ne créez pas d'autres clés. Pour tout autre code qui suit « erreur », écrivez-nous ce code.

Avec l'option B, cette phrase disparaît : on ajoute `MODE_ROLES=repli` à la liste « Pas secrets » de 3.7, et on retouche « N'ajoutez rien d'autre ».

**C6. 5.2, geste 6 (ambigu : que signifie une page encore affichée ?).** Remplacer « Rechargée, la page « Préparer le serveur » ne doit plus s'afficher ; mais une page vide ou d'erreur ne prouve rien à elle seule. » par :
> Rechargée, la page « Préparer le serveur » ne doit plus s'afficher. Si elle s'affiche encore, c'est l'ancien serveur, sans clés, qui répond toujours ▲ : le nouveau n'a pas démarré. Ne créez pas d'autres clés, et regardez l'onglet **Logs**. Une page vide ou d'erreur ne prouve rien à elle seule : seule la ligne « pret » le prouve.

**C7. Partie 6, ligne « Le serveur ne démarre pas » (liée à 5.2 : il y manque le code d'erreur).** Après « copiez-nous seulement les noms en majuscules », ajouter :
> Sur toute ligne qui contient « erreur », copiez-nous aussi le code qui suit, par exemple `42501` (voir 5.2, geste 6).

**C8. 5.3, geste 3 (il manque une étape : le nom du cercle).** Après la connexion Apple, le serveur attend le nom du cercle, et l'application a l'écran « Nomme ton cercle » (`public/textes/cercles.js`). Remplacer le geste par :
> 3. Ouvrez Elenchos et touchez **Créer mon cercle**. Elenchos vous guide ▲ : la carte d'accord (lisez-la, puis acceptez), trois textes auxquels vous répondez, votre pseudo, votre compte avec **Continuer avec Apple** (confirmez par Face ID ou par votre code), puis le nom de votre cercle. Ne touchez pas « J'ai déjà un compte » : votre compte n'existe pas encore.

**C9. 5.3, gestes 4 et 5 (ordre inversé).** Dans le code de l'application, le bloc « Recevoir le message de 18h » est sur l'écran d'attente (`dessinerEnAttendant`, `public/ecrans/repondre.js`). C'est ce que veut CONTRAT 2.13 : l'accord se demande « au compte à rebours, […] jamais avant ». Cet écran ne vient qu'après la réponse au texte du jour : côté serveur, l'étape passe de `repondre` à `en_attendant`. Le bouton existe aussi dans les Réglages. Remplacer les gestes 4 et 5 par :
> 4. Répondez au texte du jour qu'Elenchos vous montre ▲ : c'est celui de la première révélation commune, le lendemain à 18h (3.7).
> 5. Sur l'écran qui suit, touchez **Recevoir le message de 18h**, puis **Autoriser** dans la fenêtre de l'iPhone. L'écran dit « C'est fait. À 18h. » Le même bouton se trouve aussi dans les Réglages d'Elenchos.

C9 vient de la lecture du code de l'interface, pas de l'application ouverte sur un iPhone : Front-end le confirme sur la fabrication TestFlight.

Le reste de 5.1 à 5.3 est vérifié et juste :
- l'adresse `/preparer`, le titre et les deux boutons de la page ;
- la ligne « Horaires : règle suspendue jusqu'à la sortie (D-075). » du journal de fabrication ;
- le redémarrage nécessaire après l'ajout des clés ;
- « la dernière ligne qui contient « demarrage » doit contenir « pret » » quand tout va bien ;
- « cles changees » et « textes refuses » ;
- le premier texte, déjà ouvert à l'installation, et sa révélation le lendemain à 18h.

---

## 5. Décisions antérieures touchées

- **Aucune décision du porteur.** E1 applique le repli prévu par `jeu/src/base/LISEZMOI.md` et DECISIONS-TECHNIQUES 1.6, sans le changer.
- E3, s'il est retenu, change la ligne « Serveur : Node 22 (22.22.0) » de `jeu/DECISIONS-TECHNIQUES.md`. Il passe, comme tout envoi, par `main`, puis par `mise-en-ligne` avec l'« allez-y » écrit du porteur (D-075).

## 6. Limites et doutes

- **PostgreSQL 18 n'a pas tourné ici** : les essais ont été faits sur la 16, et la 18 n'est jugée que sur la lecture des migrations. Le droit `CREATEROLE` chez Scalingo reste inconnu dans les deux sens. C5 couvre les deux cas.
- **Aucun écran de Scalingo n'a été vu** (▲). Que l'ancien serveur reste en marche quand le nouveau échoue vient de la documentation de Scalingo, pas d'une observation.
- **Aucun appel réel à Apple.** La connexion Apple est passée par une fausse page locale, avec le code du serveur sans retouche. Le message de 18h n'est pas prouvé : c'est le rôle de 5.4.
- **La fabrication a tourné dans ce conteneur**, pas dans l'image de Scalingo. Les gestes et les variables sont ceux du buildpack, mais pas son code exécuté tel quel.
- **Le lot testé est celui du commit `e6b2e68`.** Les deux commits suivants, jusqu'à `3568249`, ne touchent ni le lot ni le code du serveur. Un nouvel allongement commis avant l'envoi sur `mise-en-ligne` devra repasser l'import avec `PREMIER_JOUR=2026-12-21`. Le message du commit `ba3c020` dit ses contrôles OK avec P = 21 et P = 22.
- **Non vu ici** : l'application iOS elle-même. Les rapports de revue et de vérification parus pendant ce travail n'ont pas été relus (commits `e729c22`, `0bc7e5f`, `44fa449`).
