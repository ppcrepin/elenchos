<!-- Relecture du code (la porte web), sur le modèle de D-071, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La porte web : relecture du code

## VERDICT : OK avec corrections

Aucun défaut ne bloque. La règle 0 tient, et je l'ai prouvée autrement que les tests du dépôt. Deux défauts du serveur sont à corriger avant la mise en ligne ; le correctif est écrit et essayé.

Relu : `git diff 1bf4987 def9587` dans l'arbre `integration-porte-web`, les trois rapports, l'avis de Juridique. Aucun fichier suivi modifié, rien commité, rien poussé. La base jetable (port 54332) est arrêtée et effacée.

**Ce que j'ai lancé moi-même, sur `def9587` :**

| Vérification | Résultat |
|---|---|
| `npm test` complet (base, Chromium) | 946 / 946, code 0 |
| `tsc -p tsconfig.json` et `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle`, sortie dans un fichier | code 0, « Contrôle : OK » |
| Passe WebKit | non lancée (WebKit absent ici, comme pour l'intégration) |

**Le correctif** : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-porte-web/revue.diff` (126 lignes, 4 fichiers).
- `git apply --check` passe sur l'arbre d'intégration.
- Appliqué sur une copie de `def9587` : `tsc` 0, `npm run build` 0, `controle` 0, et les 69 tests de la porte web passent (socle et Chromium).
- Les deux tests que j'ajoute échouent bien sans le correctif (2 échecs sur 20), donc ils prouvent quelque chose.

## Les défauts, du plus grave au moins grave

### 1. La longueur du message dit à Google ce qu'il contient (moyen)
- **Où** : `jeu/src/serveur/message-web.ts`, lignes 180 et 230. Le clair est chiffré « sans remplissage ».
- **Scénario** : les six formes du message de 18h ont six longueurs différentes (46 octets pour « La question d'aujourd'hui t'attend », 96 pour « Qui avait dit quoi ? La révélation d'hier t'attend… »). Le chiffré garde cette longueur. Google lit donc, pour chaque abonnement et chaque soir, laquelle des six formes part : qui a une révélation qui l'attend, qui n'a rien. Pour l'annonce d'arrivée, il lit la longueur du pseudo.
- **Pourquoi ça compte** : l'avis de Juridique et P-06 disent que Google « voit l'adresse d'abonnement et l'heure », rien d'autre. Ce n'est pas exact aujourd'hui.
- **Correction** (dans le diff) : chaque envoi est rempli à 1024 octets de clair, comme les RFC 8188 et 8291 le prévoient ; le navigateur retire le remplissage tout seul. L'exemple de la RFC reste rejoué octet pour octet. Test ajouté : huit messages différents, une seule taille chez le service.

### 2. Un chemin de 1001 signes passe le serveur et fait tomber la base (faible, prouvé)
- **Où** : `message-web.ts`, ligne 30 (`{16,1000}` après le « / », soit 1001 signes en tout), contre `migrations/0012-porte-web.sql`, ligne 33 (`char_length(jeton_web) <= 1000`).
- **Scénario, rejoué** : `POST /api/abonnement/web` avec `https://fcm.googleapis.com/` suivi de 1000 « a ». `cheminDuService` l'accepte, la base le refuse. Réponse 500 (erreur 23514) au lieu de `abonnement_invalide`, et la ligne refusée est recopiée dans le journal de PostgreSQL. C'est exactement ce que le commentaire de la migration dit ne jamais arriver.
- **Portée** : la ligne recopiée est celle de l'auteur de la demande, pas celle d'un autre joueur.
- **Correction** (dans le diff) : `{16,999}`, et un test qui lie la borne du code à celle de la migration.

### 3. « Pas de création dans le navigateur » ne tient que par un en-tête que la page écrit elle-même (faible)
- **Où** : `serveur.ts`, lignes 246 à 250 ; `routes/entree.ts`, ligne 420.
- **Scénario, rejoué** : réglage allumé, `POST /api/creer` depuis l'adresse publique, sans `Elenchos-Porte` : 200, un lien de créateur. Le test C11 ne prouve le refus qu'avec l'en-tête.
- **Portée** : le cahier écrit « le serveur le tient aussi ». Il tient la page honnête, pas quelqu'un qui écrit ses demandes. Aucun serveur ne peut faire mieux contre un client hors navigateur, qui écrit l'origine qu'il veut.
- **Correction** (dans le diff) : la limite est dite dans `CONTRAT.md`, C11.
- **À arbitrer par Back-end** : déduire la porte de l'origine (toute demande qui ne vient pas de l'application serait « web »). Cela fermerait le cas d'une personne dans Chrome, mais change C3 et deux tests. Je ne l'ai pas écrit.

### 4. Le commentaire de la migration dit faux, et « aucune table lue » n'est pas tenu à la lettre (faible)
- **Où** : `0012-porte-web.sql`, ligne 5 : « le serveur ne lit ni n'écrit rien de ce qu'elle ajoute ».
- **Le fait** : réglage éteint, trois chemins lisent ce que la migration ajoute.
  - `emporter.ts`, lignes 222 et 242 : « Emporter mes données » lit `abonnement_web` et `envoi_web`.
  - `menage.ts` : le ménage efface dans `envoi_web`.
  - `connexion.ts`, ligne 477 : le retour de Google relit `connexion_en_cours.porte`.
- **Conséquence** : aucune sur ce que le serveur répond, puisque les tables sont vides. C'est même souhaitable : le ménage à 7 jours doit continuer si le réglage est éteint après coup. Mais la phrase est fausse, et votre critère « ni une table lue » n'est pas tenu mot pour mot.
- **Correction** (dans le diff) : le commentaire dit ce qui se passe vraiment. À appliquer avant la première mise en ligne de la migration.

### 5. Les deux rapports des constructeurs ne sont pas bons à relire tels quels (documents, pas de diff)
- `docs/etape-6/rapports/porte-web-backend.md` est en anglais, alors que le projet écrit en français.
- Il décrit C10 comme une balise `<meta name="elenchos-porte-web">` qui n'existe plus, et annonce 922 tests.
- L'intégration dit elle-même que ces deux fichiers « ne sont pas les vrais » comptes rendus.
- À remplacer avant Cohérence et le Vérificateur, sinon ils relisent un état périmé.

### 6. Des tests plus faibles que leur titre
- **Règle 0** : les tests comparent le serveur éteint à lui-même (avec et sans en-têtes web), jamais au code d'avant. Ils ne verraient pas un changement commun aux deux. J'ai fait la comparaison manquante (voir « Ce qui est juste »).
- **« Ne retarde jamais Apple »** : prouvé avec un faux Apple instantané. La file web partage pourtant les 2 connexions du module d'envoi avec celle d'Apple. Sans effet avec un abonné, à mesurer avant une ouverture large.
- **Ménage** : `bilan.envois >= 1` passerait même si seuls les envois d'Apple étaient comptés.
- **`principal.ts`** : ni « porte web impossible », ni l'envoyeur web créé seulement en ligne ne sont exercés.
- **Bout en bout** : tourne en `http://localhost`, jamais en https.

## Ce qui est juste

**Règle 0, côté serveur.** J'ai monté côte à côte le code de `1bf4987` et celui de `def9587`, réglage absent puis `VOIE_WEB=non` avec des clés posées.
- 25 demandes comparées (état, compte, `/jouer/…`, `/preparer-message`, demande préalable, `recu`, retour de Google avec un état « web- », en-têtes web forgés) : statut, en-têtes et corps identiques, 0 écart.
- Les lignes du journal sont identiques.
- Les pages `/`, `/confidentialite`, `/invitation` et leurs fichiers sont identiques octet pour octet ; `/pages/porte-web.js` est absent.

**Règle 0, côté iPhone.**
- `natif.js`, `invitation.js` et `index.html` ne sont pas touchés ; `jeu/web/` est hors du dossier que l'application embarque.
- `gestes.web` ne vient que de `natif-web.js`. Celui de l'iPhone construit sa réponse champ par champ : `web` ne peut pas y apparaître.
- Le seul changement hors d'une branche `g.web` est la condition de `finEntree.charger` (`entree.js`, ligne 785). Vérifié : dans l'application, l'étape « suite » n'existe jamais sans bilan, donc la condition vaut la même chose.
- L'ordre de chargement des modules ne change pas. Les mots de l'iPhone sont intacts : seul `textes/web.js` s'ajoute.

**Chiffrement et VAPID.**
- RFC 8291 juste : dérivation, en-tête, délimiteur, clé et sel neufs à chaque envoi.
- VAPID juste : ES256 en signature brute, `aud` fixe, 12 h de validité, `sub` sans e-mail.
- Une clé de navigateur hors de la courbe est refusée à l'abonnement.

**Une seule adresse.** L'hôte est écrit en dur à l'envoi, seul le chemin est gardé, et toute adresse que l'analyse d'URL changerait est refusée. Pas de redirection suivie, corps de réponse jamais lu.

**Fichiers sous `/jouer/`.** Lus une fois au démarrage, servis depuis une table en mémoire. Sondes rejouées en 404 : `..`, `%2e%2e`, `%73w.js`, double barre, barre finale, majuscules, `.html`, `.json`, fichier caché, « ? ».

**Règles de chargement.** L'empreinte de la table d'import est la bonne (un vrai Chromium charge la page). `sw.js` part avec `default-src 'none'; connect-src 'self'`. Rien d'extérieur n'est chargé.

**Service worker.** Ni cache, ni interception ; il n'ouvre qu'une adresse sous `/jouer/` de la même origine.

**Retour de Google.** L'état est vérifié par le serveur. Le vérificateur attend dans `sessionStorage`, 10 minutes, effacé à la lecture. Un code collé dans l'adresse d'une victime ne sert à rien sans ce vérificateur. Le code est retiré de l'adresse.

**Les clés.** `/preparer-message` tire la paire dans le navigateur, avec `connect-src 'none'` et `form-action 'none'`. Aucune clé au journal. L'outil est sans réseau.

**Les données.**
- Migration additive, cloisonnement par ligne forcé.
- Effacement en cascade par la session et par le joueur.
- « Emporter mes données » sans adresse ni clé.
- Ménage à 7 jours.
- `recu` compté une fois, et seulement pour le message de 18h.

**Les envois.** La file web a son propre verrou par soir et n'est jamais attendue par celle d'Apple. L'annonce d'arrivée n'est pas attendue par la réponse HTTP.

**Les mots.** Aucun mot affiché ne nomme Android. Chaque mot d'iPhone qui pouvait apparaître dans le navigateur a son remplaçant.

## Limites et doutes

- **Rien n'a tourné sur un vrai Chrome pour Android, ni contre le vrai service de Google.** La forme des adresses de Chrome reste écrite de mémoire. Si elle a changé, l'abonnement est refusé, jamais accepté à tort. Le premier vrai essai sera celui du père.
- **Deux messages le même soir restent possibles dans un cas** : un joueur qui se déconnecte puis se reconnecte entre 18h00 et 18h30 en reçoit un second (rejoué : 2 envois). La déconnexion efface l'abonnement, donc le verrou du soir. C'est le comportement de l'iPhone aussi, antérieur à ce travail ; je ne l'ai pas corrigé.
- **Navigateurs autres que Chrome sur Android** : la page d'invitation y mène aussi au jeu. Dans Firefox, l'accord serait donné puis l'abonnement refusé. Dans la fenêtre intégrée d'une messagerie, le jeu marche sans message, et la session ne suit pas dans Chrome.
- **Le jeton de session dans le stockage local** n'a que la règle de chargement pour le protéger. C'est le risque accepté par Juridique ; je n'ai pas audité tout `jeu/public/` à la recherche d'une injection.
- **La clé privée passe par le presse-papiers de Windows** lors du pas-à-pas. Si l'historique du presse-papiers ou sa synchronisation sont actifs, elle y reste. À dire dans le pas-à-pas.
- **Allumer `VOIE_WEB=oui` est la vraie mise en ligne** : dès le geste 1 du pas-à-pas, la porte est ouverte à tous, sans message, et l'aperçu du lien change pour les iPhone aussi. L'« allez-y » doit couvrir ce moment.
- **La notification s'affiche sans icône du jeu** : la règle de `sw.js` interdit toute image. C'est un choix à confirmer avec UX.
- **Les commentaires de `jeu/public/` nomment Android**, et l'application les embarque. C'était déjà le cas (`textes/pages.js`). Aucun mot affiché n'est concerné ; je ne peux pas dire si Apple lit ces fichiers.
- **La base jetable a été créée dans `/tmp/pg-revue-54332`**, hors du dossier de travail : l'utilisateur `postgres` ne pouvait pas écrire dans celui-ci. Elle est supprimée.
- **Non relu ligne à ligne** : `tests/navigateur/harnais.ts` et les 14 tests avec répondeur. Je les ai vus passer, pas audités.
- **Les mots de Front-end et la ligne du jeton** de « Qui, durée, droits » attendent toujours UX et Juridique : ce n'est pas du ressort de cette relecture.

Fichiers de travail, dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-porte-web/` : `revue.diff` (le correctif), `exp.ts` et `exp.log` (la comparaison ancien code / nouveau code et les sondes), `test.log`, `controle.log`, `c-test.log` (les tests avec le correctif).
