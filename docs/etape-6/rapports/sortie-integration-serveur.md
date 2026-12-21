# Sortie sur l'App Store : l'intégration, la part du serveur (D-075 à D-077)

*Back-end. 21 décembre 2026, deux passages : le premier sur le brief, le second sur la décision de l'orchestrateur (partie 0) et les trois points de l'intégrateur de l'application (partie 9). Rien n'est commis. Ce rapport sert à l'orchestrateur. La partie 4 (le lien de relecture depuis un PC Windows) peut aller au porteur telle quelle.*

## En bref

1. **Le blocage de demain est levé (issue (a), décidée par l'orchestrateur).** `test-18h.yml` était le seul workflow lancé par un envoi sur `mise-en-ligne`, la vérification que Scalingo attend avant d'installer. Il aurait échoué : 5 tests en échec depuis le 17 octobre, pour des jetons de test datés. Son déclencheur `push` est retiré jusqu'à la sortie, et son en-tête dit pourquoi et comment le remettre. La ligne du guide suit (partie 0).
2. **La carte d'accord porte le texte public** de `juridique.md` 1.1, au mot près (vérifié par script). Il diffère de la version d'UX par trois mots, dans deux phrases ; c'est Juridique qui l'emporte (partie 2). L'empreinte change, et chacun redonnera son accord : c'est voulu.
3. **Les durées de `carte.ts`** suivent `juridique.md` 2.1 et 2.4. Il n'y a plus de « fin du test ».
4. **`CONTRAT.md` est aligné sur le code** : on entre sans invitation par « Créer mon cercle », l'iPad joue en mode iPhone, seul le Mac voit N2, la mise à jour se fait depuis l'App Store, N17 est sans objet.
5. **Dans `test-18h.yml`, la règle des heures est suspendue** (`REGLE_DES_HEURES: suspendue`), comme dans `app-testflight.yml`.
6. **`PREMIER_JOUR` = la veille de l'installation**, écrit dans le guide (3.7, 5.3, 5.4, partie 6). Un test de bout en bout couvre ce cas (P le lundi 21, installation le mardi 22). Une date passée ne fait échouer aucun contrôle.
7. **Le limiteur ne tenait pas « un quart d'heure au plus »** (D-077, point 8). C'est corrigé et testé. Il n'écrit rien, ni en base ni au journal. La phrase pour N6 est en partie 3.
8. **Le tableau de bord de Scalingo n'a pas de console.** Un conteneur ponctuel ne se lance que par l'outil en ligne de commande (ou par l'API). Les gestes sous Windows sont écrits (partie 4).
9. **Les quatre vérifications demandées passent**, après les deux passages : les deux `tsc`, `controle`, et `npm test` à **845 sur 845** (partie 6).
10. **Les trois points de l'intégrateur de l'application sont faits (partie 9).** L'écran d'arrêt vient dès 31 jours avant (`JOURS_AVANT_LA_FIN`), avec son test. « Emporter mes données » ne dit plus « le test se termine », et son en-tête dit vrai : la phrase proposée était inexacte sur un compte, corrigée. Le message d'un test nomme la bonne section de N6. Deux tests du socle avaient aussi été réalignés au premier passage (1.7).

---

## 0. La vérification que Scalingo attend : décidée, issue (a) appliquée

**Ce que dit Scalingo.** Sa page « SCM Integration » (mise à jour le 28 août 2026, lue dans les sources publiques de sa documentation) dit : « You may have Continuous Integration (CI) tools associated with your repository like [...] GitHub Actions [...]. We will always wait that all these tools **succeed** before deploying your app. » Elle ajoute : « You can also manually trigger a deployment of your application from any branch. » Elle ne dit pas si une installation manuelle attend, elle aussi, les vérifications.

**Ce qui aurait tourné.** Le dépôt compte neuf workflows. Un seul se lançait sur un envoi : `test-18h.yml` (`push: branches: [mise-en-ligne]`). Les huit autres se lancent à la main (`workflow_dispatch`). La branche `mise-en-ligne` n'existe pas encore sur GitHub. `test-18h` n'a jamais tourné : l'API de GitHub compte 0 passage, ce soir.

**Ce qui aurait échoué.** J'ai lancé ici la suite de `test-18h/` comme le workflow l'aurait lancée : base PostgreSQL 16 jetable, garde des horaires exclue. Résultat : **76 réussis, 5 échecs.**
- `tests/sans-base/connexion.test.ts` : les tests 52, 53 et 54 (« jeton refusé ») ;
- `tests/avec-base/serveur.test.ts` : le test 26 (400 au lieu de 303) et le test 32.

La cause : le faux fournisseur d'identité de ces tests signe des jetons datés du 17 octobre 2026 à 9h, valables 10 minutes. Or la bibliothèque OpenID juge leur échéance avec la vraie heure de la machine. Ces tests échouent donc à toute heure depuis le 17 octobre. La règle des heures n'y est pour rien : la suspendre ne change rien.

**La conséquence, sans changement.** Au premier envoi sur `mise-en-ligne`, la vérification serait passée au rouge, et Scalingo n'aurait pas installé tout seul (guide, 5.1, geste 1). Le geste 2 (« Manual deployment ») aurait peut-être installé quand même ▲ : la documentation ne le dit pas.

**Trois issues** ont été présentées à l'orchestrateur (un choix technique, pas une question pour le porteur). **Il a choisi (a).**
- **(a) Recommandée, retenue : retirer le déclencheur `push` de `test-18h.yml`** et garder `workflow_dispatch`. Le changement tient en une ligne.
  - Ce dossier n'est pas ce qui s'installe : Scalingo installe `jeu/` (`PROJECT_DIR=jeu`).
  - Ce qui protège le jeu, ce sont nos 845 tests, lancés avant chaque envoi, et la fabrication de `jeu` chez Scalingo. Celle-ci porte déjà sa propre garde des horaires (`HORAIRES_SUSPENDUS`).
  - Pendant la suspension (D-075), la garde des heures de ce workflow ne sert à rien.
  - **Avec (a), une ligne du guide change**, dans « Ce qui n'est pas encore sûr » (faite, voir plus bas) : « **L'installation chez Scalingo** : jusqu'à la sortie, aucune vérification de GitHub ne tourne sur `mise-en-ligne` ; Scalingo installe dès que le code y arrive. Si rien ne démarre, c'est 5.1, geste 2. »
  - **À la sortie** (ordre fixé par l'orchestrateur) : corriger d'abord les 5 tests, puis remettre le déclencheur. C'est inscrit dans la liste « à la sortie », avec `REGLE_DES_HEURES` et `HORAIRES_SUSPENDUS`.
- **(b) Corriger les jetons des 5 tests**, en datant le faux fournisseur avec la vraie heure. Mais `DECISIONS-TECHNIQUES` dit « test-18h/ reste intact », et D-060 (point 3) en fait une source de briques à reprendre : ce serait toucher un dossier gelé. Et comme ce workflow n'a jamais tourné sur GitHub, d'autres surprises sont possibles. Son en-tête le dit lui-même pour Chrome : « à vérifier au premier passage ».
- **(c) Faire vérifier `jeu/` par ce workflow.** C'est plus juste à terme. Mais cette vérification n'a jamais tourné sur GitHub : c'est risqué la veille de l'installation.

**Ce qui est fait (second passage), sur la décision de l'orchestrateur :**
- `.github/workflows/test-18h.yml` : le déclencheur `push: branches: [mise-en-ligne]` est retiré ; `workflow_dispatch` reste, avec une ligne qui renvoie à l'en-tête. L'en-tête dit pourquoi : tant que D-075 suspend la règle des heures, aucune vérification de GitHub ne tourne sur `mise-en-ligne`, et les 5 tests échouent depuis le 17 octobre à cause des jetons datés (fichiers et numéros cités). Il donne les gestes de la sortie, dans l'ordre : corriger les 5 tests et voir le workflow réussir à la main ; remettre le déclencheur (les deux lignes sont écrites) ; passer `REGLE_DES_HEURES` à `appliquee`, avec `app-testflight.yml` et `HORAIRES_SUSPENDUS`. Le YAML se lit : `on` ne contient plus que `workflow_dispatch`.
- La liste « à la sortie », partout où `REGLE_DES_HEURES` et `HORAIRES_SUSPENDUS` sont nommés ensemble, porte maintenant le déclencheur : l'en-tête d'`app-testflight.yml` et le commentaire de `jeu/src/serveur/garde-horaires.ts`.
- `docs/etape-6/pas-a-pas-etape1.md`, « Ce qui n'est pas encore sûr » : la ligne est remplacée par la phrase proposée ci-dessus, mot pour mot.
- `DECISIONS-TECHNIQUES.md` (1.15) ne nomme que `REGLE_DES_HEURES`, pour la fabrication de l'application : je n'y ai pas touché.

---

## 1. Ce qui est fait, fichier par fichier

### 1.1 La carte d'accord (tâche 1)
- **`jeu/src/serveur/accord.ts`.** `TEXTE_CARTE` porte le titre « Avant ta première réponse » et les trois paragraphes de `juridique.md` 1.1, au mot près. Un script les a comparés caractère par caractère, avant la typographie : ils sont identiques. L'en-tête du fichier :
  - cite D-075 (point 1), `juridique.md` 1.1 et le bouton « J'ai 15 ans ou plus, j'accepte » (D-076, point 1) ;
  - dit que ce texte remplace la carte de test, que l'empreinte change et que chacun redonne son accord (P-34). C'est voulu.

  L'ancien texte ne survit que dans ce commentaire, comme trace.
- **`jeu/tests/socle/entree.test.ts`.** Le test de la carte vérifie maintenant le texte public : la fin du paragraphe 1, le paragraphe 2 en entier, et le paragraphe 3 avec `{responsable}` rempli. Il vérifie aussi qu'aucun mot « test » ne reste.

### 1.2 Les durées de la carte des données (tâche 2)
`jeu/src/base/carte.ts` : seule la documentation change, ni le schéma ni les requêtes.
- **En-tête** : les durées de `juridique.md` 2.1.
  - Les données vivent tant que le compte existe.
  - Après 12 mois sans ouverture, le compte est effacé. Ce n'est pas encore déclenché (2.3, point 3).
  - Si Elenchos s'arrête, tout est effacé, et les joueurs sont prévenus un mois avant.
- **`joueur`** : « Tant que le compte existe ; 12 mois sans ouverture : effacé comme par « Tout effacer » (D-045, point 1 ; pas encore déclenché…) ; joueur provisoire : 7 jours au plus ».
- **`session`** : « … l'échéance : 30 jours après la dernière ouverture, jamais au-delà du compte ».
- **`vu`** : l'écran d'arrêt « Elenchos s'arrête le … » (objet `fin_du_test`, migration 0010).
- **`compte_aucune`** et les trois comptes de mi-bêta (`total_mesure`) : pas encore écrits, tant que les joueurs sont peu nombreux (D-066, point 2 ; D-075). Leur durée sera écrite dans « Qui, durée, droits » avant leur premier calcul.
- **`temoin_cle`** : « Tant que la base existe : il part avec elle. »
- **La ligne 15 reste telle quelle** (« acceptés pour le test par Juridique, relecture du 16 octobre »). C'est la trace d'une relecture passée, pas une durée.

### 1.3 `jeu/CONTRAT.md` (tâche 3)
- **En-tête et « En bref ».**
  - D-075 : TestFlight pour le porteur, puis l'App Store.
  - « 55 routes », dont `POST /api/creer`, l'entrée sans invitation.
  - La mise à jour se fait « depuis l'App Store ».
  - La page d'invitation dit comment installer Elenchos depuis l'App Store.
- **L'iPad.**
  - 1.1 : l'appareil lu est un Mac ; sur un iPad, l'application se joue en mode iPhone.
  - 2.1 et 2.2 : citent D-077 (point 2). Sur iPhone et iPad, les gestes d'installation ; sur Android et sur ordinateur, N2.
  - 2.14 et 2.15 : la page d'invitation et ses compteurs. `ipad` ne vient plus que de l'application ouverte sur un Mac. `iphone_sans_application` couvre la page ouverte sur un iPhone ou un iPad.
  - Les commentaires de `jeu/src/contrat.ts` (`SORTES_COMPTEUR`) et de `jeu/src/serveur/routes/web.ts` disent la même chose.
- **L'entrée.**
  - 2.3 : la carte publique, de `juridique.md` 1.1, et le nouvel accord demandé à tous (P-34).
  - 2.5 : « J'ai déjà un compte » ouvre « Retrouver ton compte », où le bouton dit « Se connecter avec Apple ».
  - Partie 7 : N1 est réécrit (« Créer mon cercle », `POST /api/creer`, D-077 point 1). N5 est en version publique.
- **TestFlight et la mise à jour.**
  - N17 est sans objet dans la version publique ; le lien de créateur reste un secours.
  - « Mise à jour requise » : `public/textes/commun.js`, `miseAJour`, depuis l'App Store.
  - 2.13 : le service de production est celui de TestFlight (vérifié) et de l'App Store.
- **Les autres points.**
  - 2.12 : N6 est la version publique, posée par UX.
  - 2.12 : `finDuTest` vaut `null` sans `FIN_DU_TEST`, ce qui est le cas de la version publique.
  - 2.16 : les notes au relecteur renvoient à `juridique.md`, partie 5.
  - 1.7 : le limiteur oublie dans le temps (1.6 ci-dessous).
  - Le paragraphe « D-061 et D-063 restent » dit ce que D-075 réécrit.

### 1.4 `.github/workflows/test-18h.yml` (tâche 4)
- Un bloc `env` au niveau du workflow : `REGLE_DES_HEURES: suspendue` (D-075).
- L'étape `npm test` devient « Tests ». Tant que la valeur est `suspendue`, elle lance les mêmes fichiers que `npm test`, sauf `tests/sans-base/garde-active.test.ts`, le seul test de la garde. Elle l'annonce par une ligne « permis : … ». Avec toute autre valeur, elle lance `npm test` comme avant. J'ai vérifié que le YAML se lit, et que 14 fichiers sur 15 sont retenus.
- L'en-tête décrit la suspension et la façon de la lever, « qui remet l'une remet les trois ». Une ligne renvoie à ce fichier dans `app-testflight.yml` et dans `jeu/src/serveur/garde-horaires.ts`.
- Rien d'autre n'a changé. Pour la question de Scalingo, voir la partie 0.

### 1.5 `PREMIER_JOUR`, la veille de l'installation (tâche 5)
- **`docs/etape-6/pas-a-pas-etape1.md`** :
  - **3.7** : `PREMIER_JOUR=2026-12-21`, puis la règle en gras, en une ligne : « la veille du jour où vous installez le serveur (5.1 et 5.2). Si vous installez le mardi 22, écrivez 2026-12-21 » (D-077, point 4). Trois puces suivent :
    - le premier texte s'ouvre à 18h le jour écrit : il est déjà ouvert quand le porteur entre ;
    - si l'installation glisse, changer la date avant 5.2. Si l'entrée (5.3) ne peut pas se faire avant 18h, écrire le jour même ;
    - ne jamais changer la date après le démarrage avec les clés.
  - **5.3** : une étape « Répondez au texte du jour ».
  - **5.4** : la première révélation a lieu le lendemain de l'installation (le mercredi 23 pour une installation le 22), la deuxième le jour suivant.
  - **Partie 6** : une ligne « Vous installez un autre jour que prévu ».
  - **« Ce qui n'est pas encore sûr »** : au premier passage, Scalingo attendait la vérification de GitHub ; au second, la ligne dit qu'aucune vérification ne tourne jusqu'à la sortie (partie 0).
- **`jeu/tests/socle/lancement.test.ts`** : un nouveau bloc, « premier jour le lundi 21, en production ».
  - Le mardi 22 à 9h30, le lot de lancement est importé (3 textes d'entrée et 7 du jour), avec `PREMIER_JOUR` le 21.
  - Le serveur démarre ensuite avec les réglages de production. À 10h, le parcours entier passe : `POST /api/creer`, la carte (paragraphe 3 vérifié), l'accord, les trois textes d'entrée, le pseudo, Apple, puis le cercle.
  - `GET /api/aujourdhui` donne alors « répondre » au premier texte du jour. La réponse est acceptée (200, pas en retard).
  - À 18h05, c'est le deuxième texte qui est à répondre.

### 1.6 Le limiteur (tâche 6)
**Le constat.** Les seaux du limiteur n'étaient jamais retirés au bout de 15 minutes. Ils ne l'étaient qu'au-delà de 20 000 clients, ou au redémarrage. La promesse de D-077 (point 8), « un quart d'heure au plus », n'était donc pas tenue.

**La correction.**
- `jeu/src/serveur/limiteur.ts` : chaque compteur a maintenant `oublier()`. Les seaux sont rangés par dernière demande comptée. L'oubli retire, en tête, ceux dont la dernière demande comptée a 14 min 30 s ou plus, puis s'arrête au premier plus récent. Une nouvelle constante : `PAS_DE_L_OUBLI_MS = 30_000`.
- `jeu/src/serveur/serveur.ts` : un passage toutes les 30 secondes sur les huit compteurs (minuterie `unref`, arrêtée à la fermeture du serveur). Une empreinte vit donc entre 14 min 30 s et 15 min après la dernière demande comptée de son client. Tous les compteurs ont une fenêtre de 15 minutes.
- `jeu/tests/socle/limite-et-entree.test.ts` : un nouveau test, en quatre cas.
  - Avant 14 min 30 s, rien n'est oublié.
  - À 14 min 30 s, le client le plus ancien est oublié.
  - Un client revenu entre-temps reste, puis il est oublié à son tour.
  - Un client bloqué, une fois oublié, retrouve 29 demandes sur 30. Cette demi-minute d'avance est le prix de l'oubli.

**Ce qui est écrit : rien.** L'empreinte du client (`clientDe`, puis `empreinteMemoire`) est un HMAC de l'adresse, calculé avec un secret tiré au démarrage. Une adresse IPv6 compte pour son /64. Cette empreinte ne sert qu'aux clés des compteurs : elle ne va ni au contexte des routes, ni au journal, ni en base. Je l'ai vérifié dans le code.

### 1.7 Deux tests du socle réalignés
- **`jeu/tests/socle/pages-sans-base.test.ts`** comptait 5 adresses de contact dans `/confidentialite`. La N6 publique en a 6, comme `juridique.md` 2.1 : l'adresse revient dans « Ce qui est gardé » (« Si tu écris à {contact}… »). Le test attend maintenant 6, et son message nomme cette section (corrigé au second passage : j'avais d'abord écrit « Combien de temps »).
- **`jeu/tests/socle/repondre.test.ts`, ligne 446** : la requête sur `information_schema.columns` ne filtrait pas le schéma. Chaque fichier de test crée son propre schéma, dans la même base. Quand l'autre agent lançait sa suite en même temps que moi, la requête voyait donc deux fois les colonnes. Elle filtre maintenant `table_schema = base.schema`, comme les autres requêtes de ce genre.

---

## 2. La carte : la version d'UX et celle de Juridique

UX (`sortie-mots.md`, 3.4) partait d'une version antérieure de Juridique. Sa seule retouche, « Hors de ton cercle » au lieu de « Ailleurs », est déjà dans la version actuelle de Juridique. Il reste trois différences de mots, dans deux phrases. Partout, j'ai posé la version de Juridique.

| Où | UX (3.4) | Juridique (1.1), posé | Raison donnée par Juridique (1.1) |
|---|---|---|---|
| Paragraphe 1 | « Elles **dessinent** aussi ton portrait, que ton cercle **voit**. » | « Elles **dessineront** aussi ton portrait, que ton cercle **verra**. » | Le portrait arrive par une mise à jour (D-075). Le futur reste juste ensuite : une réponse donnée aujourd'hui le dessinera. |
| Paragraphe 2 | « Hors de ton cercle, elles **ne comptent que dans des** totaux sans nom. » | « Hors de ton cercle, elles **ne serviront qu'à des** totaux sans nom. » | Les totaux ne sont pas encore calculés (D-066, point 2 ; au-dessus de 30 joueurs, D-077, point 5). L'accord doit les couvrir dès maintenant, sinon il faudrait une nouvelle carte le jour où on les allume. |

Le titre, le paragraphe 3 et le bouton sont identiques dans les deux versions.

---

## 3. La phrase du limiteur, pour « Qui, durée, droits »

C'est l'autre agent qui la pose. Je propose de la mettre dans la section « Combien de temps », juste après la ligne « L'hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an… » :

> Pour protéger le jeu des envois en masse, le serveur garde en mémoire une empreinte de ton adresse internet, un quart d'heure au plus après ta dernière demande. Elle n'est jamais écrite, ni dans la base ni dans les journaux.

- **Elle est vraie dans tous les cas**, depuis la correction de 1.6. L'empreinte part au plus 15 minutes après la dernière demande comptée. Une demande refusée ne la fait pas durer plus longtemps. Un redémarrage l'efface aussitôt.
- **« Empreinte » est déjà défini** plus haut, dans « Ce qui est gardé ».
- **Elle applique D-077, point 8** (« dite dans « Qui, durée, droits » »). Juridique doit la relire avant qu'elle soit posée.

---

## 4. Le lien de relecture pour Apple, depuis un PC Windows

**La question.** Existe-t-il, dans le tableau de bord de Scalingo, une console ou un conteneur ponctuel qui se lance sans l'outil en ligne de commande ?

**La réponse : non, d'après sa documentation.**
- **La source.** Les pages de `doc.scalingo.com` sont refusées par le réseau de l'équipe (403). Je les ai donc lues dans les sources publiques de la documentation, sur GitHub (dépôt `Scalingo/documentation`), et dans celles de l'outil (`Scalingo/cli`).
- **Ce que dit la page « One-Off Containers »** (mise à jour le 21 octobre 2026) : un conteneur ponctuel se lance par l'outil en ligne de commande (`scalingo run`) ou par l'API. Le tableau de bord ne sert qu'à relire, après coup, ce qui a été tapé et affiché (onglet Activity).
- **La limite.** Je n'ai pas pu parcourir toute la documentation ni le tableau de bord lui-même. Une console récente, non documentée, n'est pas exclue ▲.

**Le moyen le plus simple : l'outil de Scalingo, dans PowerShell.**
- L'API demanderait un jeton à créer, puis une requête à écrire : c'est plus long, et la sortie arrive dans les journaux, pas à l'écran.
- La documentation recommande git-bash sous Windows. Mais ce conseil vaut pour installer par `git push`, ce que nous ne faisons pas. PowerShell, déjà présent sur le PC, suffit pour ces commandes ▲. Si l'affichage y est mauvais, git-bash est l'autre voie.

**Un point à savoir.** Scalingo garde une copie chiffrée de tout ce qu'une commande ponctuelle affiche. Le lien de relecture y sera donc lisible, dans l'onglet Activity, par qui a accès au compte Scalingo, c'est-à-dire le porteur seul. Notre outil, lui, ne l'affiche qu'une fois.

### Le texte pour le porteur

**Une seule fois : installer l'outil de Scalingo (10 minutes, 0 €)**
1. Sur votre PC, ouvrez `https://cli-dl.scalingo.com/release/scalingo_latest_windows_amd64.zip`. C'est le lien de la documentation de Scalingo, pour Windows 64 bits. Le fichier se télécharge.
2. Dans Téléchargements : clic droit sur le fichier, **Extraire tout…**, puis **Extraire**. Ouvrez le dossier extrait, jusqu'à voir le fichier `scalingo` (ou `scalingo.exe`) ▲.
3. Dans ce dossier, cliquez dans la barre d'adresse, en haut de la fenêtre, là où s'affiche le chemin. Tapez `powershell`, puis Entrée. Une fenêtre de commandes s'ouvre, déjà placée dans ce dossier.
4. Tapez `.\scalingo.exe --version`, puis Entrée. Un numéro de version s'affiche. Si Windows vous demande une confirmation, il s'agit bien de l'outil téléchargé chez Scalingo au geste 1 ▲.

**Se connecter (2 minutes)**

5. Tapez `.\scalingo.exe login --password-only`, puis Entrée.
   - À « Username or email: », tapez l'adresse e-mail de votre compte Scalingo, puis Entrée.
   - À « Password: », tapez votre mot de passe de Scalingo, puis Entrée. Rien ne s'affiche pendant que vous tapez : c'est normal.
   - À « OTP: », tapez le code à six chiffres de votre application de codes (3.2), puis Entrée.
   - « Hello …, nice to see you! » : vous êtes connecté.

**Fabriquer le lien de relecture (1 minute)**

6. Tapez la ligne suivante, guillemets compris, puis Entrée :
   `.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"`
   Scalingo démarre une copie du serveur, ce qui prend de quelques secondes à une minute. Puis le lien s'affiche, une seule fois.
7. Copiez le lien tout de suite dans les notes de relecture d'App Store Connect, à la place de `{REVIEW_LINK}`. Il vaut 30 jours et sert à plusieurs relectures. S'il est perdu, refaites le geste 6 : un nouveau lien est créé.

**Après l'accord d'Apple**

8. Pour effacer les comptes des relecteurs et leurs cercles inventés :
   `.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts --effacer"`
   Quand plus aucune relecture n'est attendue, `"node outils/lien-relecture.ts --retirer"` retire les liens, sans rien effacer.
9. À la fin, tapez `.\scalingo.exe logout`, puis fermez la fenêtre.

**Si ça bloque**
- **Le geste 6 reste figé ou finit par « timeout ».** Votre réseau bloque le port 5000, dont la commande a besoin (documentation de Scalingo : `one-off.osc-fr1.scalingo.com`, port TCP 5000). Essayez depuis un autre réseau, par exemple le partage de connexion de votre iPhone.
- **Mot de passe ou code refusé** : refaites le geste 5.
- **En secours**, si le relecteur ne pouvait pas entrer par « Créer mon cercle » : `"node outils/lien-createur.ts"` donne un lien de créateur, valable 7 jours, pour une seule entrée.

**Deux points pour l'orchestrateur**
- **Le coût d'une commande ponctuelle n'est pas vérifié** (D-063) ▲. Je n'ai pas lu la tarification de Scalingo ce soir. Il s'agit d'une copie du serveur pendant environ une minute.
- **À partir de quand le relecteur peut ouvrir le lien.** Avec P le 21, la démonstration a un « texte d'hier » à deviner dès le mardi 22 à 18h. C'est le calcul de `sortie-serveur.md`, partie 5, décalé d'un jour ; il n'a pas été rejoué par un test. L'envoi à Apple vient après deux révélations (le mercredi 23 et le jeudi 24 à 18h), donc bien après.

---

## 5. `PREMIER_JOUR` avant le jour de l'import : ce qui a été vérifié

- **Le contrôle des textes.** J'ai lancé `outils/controle-textes.ts` sur le lot actuel de Contenu (`lot-test.json`, non commité, avec la clé de lancement), en n'affichant que les nombres. Quatre combinaisons : P le 21 ou le 22, avec ou sans `--lancement`. Le résultat est le même à chaque fois : « 19 textes, OK », avec 2 notes pour C4, 3 confirmés pour C17, 4 pour C18, 1 note pour C22 et 2 confirmés pour C24.
- **Les deux contrôles qui dépendent de P** sont C26 (chaque vote doit être antérieur à P) et C27 (un vote de plus de 18 mois avant P est « à confirmer »). Avancer P d'un jour peut faire basculer un vote du jour même de P. Il n'y en a aucun dans le lot.
- **Les réglages.** `lireReglagesTextes` ne refuse pas une date passée.
- **L'import.** Au tout premier import (calendrier vide), aucun jour n'est sauté, même déjà ouvert. Le premier texte, ouvert depuis le lundi 21 à 18h, reste donc à répondre le mardi 22 jusqu'à 18h. C'est ce que vérifie le test de 1.5.
- **Le mode préparation** (sans les trois clés) n'importe rien : le premier import a lieu au démarrage de 5.2. Il faut donc que 5.1 et 5.2 se fassent le même jour, ce que le guide dit déjà (« juste après 5.1 »).

---

## 6. Résultats des tests

Tout est lancé dans `jeu/`, avec `BASE_DE_TEST_URL=postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable`.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | OK |
| `npx tsc -p tsconfig.interface.json` | OK (il échouait plus tôt dans `public/ecrans/reglages.js`, ligne 423, un fichier en cours chez l'autre agent ; c'est corrigé de son côté) |
| `npm run -s controle` | OK : types, secrets dans les fichiers et l'historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes |
| `IGNORER_HORAIRES=oui npm test`, fin du premier passage | **845 sur 845 réussis**, 0 échec, en 2 min 19 s |
| Second passage (parties 0 et 9) : les deux `tsc`, `controle`, `IGNORER_HORAIRES=oui npm test` | OK, OK, OK, puis **845 sur 845 réussis**, 0 échec, en 2 min 25 s |
| `test-18h/`, comme le lancerait le workflow | 76 réussis, 5 échecs (partie 0) ; rien n'y est changé, et le workflow ne se lance plus sur un envoi |

**Au premier passage, les deux suites complètes d'avant** se sont arrêtées chacune sur un échec, dans un fichier du socle que j'ai réaligné (1.7) :
- le premier sur le compte des adresses de contact dans N6 (843 sur 844) ;
- le second sur la requête sans filtre de schéma, pendant que l'autre agent lançait sa propre suite (844 sur 845).

Dans les fichiers de l'autre agent, aucun test n'échoue.

---

## 7. Les décisions touchées

- **D-061, point 1** (la carte de test) : remplacé par la carte publique, comme D-075 (point 1) le prévoit.
- **D-077, points 2, 4 et 8** : appliqués. L'iPad est en mode iPhone dans `CONTRAT.md`. Le premier jour est la veille de l'installation, dans le guide et dans un test. Le limiteur oublie désormais en un quart d'heure au plus.
- **D-075, point 2** : la règle des heures est suspendue aussi dans `test-18h.yml`, et, sur décision de l'orchestrateur, ce workflow ne se lance plus sur `mise-en-ligne` jusqu'à la sortie.
- **D-077, point 7** (prévenir au moins un mois avant un arrêt) : tenu côté serveur, l'écran d'arrêt vient dès 31 jours avant (partie 9).
- **Aucune décision du porteur n'est modifiée.** L'issue (a) de la partie 0 ne touche aucune décision : `test-18h` est un outil de l'équipe (D-054 dit d'où Scalingo installe, pas quelle vérification tourne).

---

## 8. Doutes et restes

- **À la sortie : les trois gestes de l'en-tête de `test-18h.yml`**, dans l'ordre (corriger les 5 tests, remettre le déclencheur, `appliquee`), avec `app-testflight.yml` et `HORAIRES_SUSPENDUS`.
- **Si Elenchos s'arrête un jour, poser `FIN_DU_TEST` au moins 31 jours avant la date.** Sinon, la promesse « au moins un mois avant » ne tient pas. Le guide ne le dit pas encore : à écrire dans un pas-à-pas d'arrêt, le jour où il servira (partie 9).
- **Pour l'autre agent : poser la phrase de la partie 3 dans N6**, après relecture de Juridique.
- **Selon `juridique.md` 1.2, deux documents gardent l'ancienne carte** : `docs/etape-6/contenu-test.md` (annexe, N5) et `docs/onboarding.md` (étape 3), à marquer « remplacé par la version publique ». `onboarding.md` est une source de vérité : c'est à l'orchestrateur de le faire, avec une entrée au journal. Je n'y ai pas touché.
- **Toujours selon `juridique.md` (2.4), `docs/etape-6/donnees.md` dit encore « tout est effacé à la fin du test »** (en-tête, partie 4). Là aussi, c'est à l'orchestrateur, avec une entrée au journal.
- **Trois fichiers de tests du socle parlent encore de « fin du test »** dans un titre ou un commentaire : `serveur-http`, `reglages` et `preparation-sans-base` (`juridique.md` 2.4 les cite). Ils testent `FIN_DU_TEST`, qui reste dans le code comme réglage facultatif. Rien de cela n'est affiché au joueur. Je les ai laissés.
- **L'effacement après 12 mois sans ouverture** est promis dans N6 et dans `carte.ts`, mais il n'est pas construit. La première échéance tombe en décembre 2027 (D-077, point 7).
- **Les ▲ de la partie 4** (le nom du dossier extrait, l'avertissement de Windows, PowerShell plutôt que git-bash) n'ont pas été vérifiés sur un PC Windows.

---

## 9. Second passage : les trois points de l'intégrateur de l'application

Ils viennent de `docs/etape-6/rapports/sortie-integration-application.md`, partie 8 (transmis par l'orchestrateur). Aucun ne touche `jeu/public/`, `jeu/pages/` ni les captures.

**1. Bloquant : l'écran d'arrêt venait une semaine avant, au lieu d'un mois.**
- `jeu/src/serveur/routes/reglages.ts` :
  - `JOURS_AVANT_LA_FIN` passe de 7 à **31**. Son commentaire cite N6, D-077 (point 7) et `juridique.md` 2.3 (point 1).
  - `derniereSemaine` devient `dernierMois`. L'écran vient du jour `FIN_DU_TEST` − 31, à minuit, heure de Paris, jusqu'au dernier jour compris : plus d'un mois avant la fin de ce dernier jour.
  - Les commentaires ne disent plus « Le test se termine le … », mais l'écran d'arrêt « Elenchos s'arrête le … ».
- `jeu/tests/socle/reglages.test.ts` : le test de l'écran vérifie `JOURS_AVANT_LA_FIN = 31`. Avec la fin le 31 mars 2027 : rien le 27 février à 23h59, l'écran le 28 février à 0h, puis une fois seulement, et jamais pour un joueur provisoire. Le titre et l'en-tête du fichier disent « dès 31 jours avant ». Avec l'ancienne valeur, le test échoue.
- Les mêmes mots sont alignés ailleurs :
  - `jeu/CONTRAT.md` : 2.12, et le tableau de 2.1 (ligne `finDuTest`), où l'écran d'arrêt vient « dès 31 jours avant » ;
  - les commentaires de `jeu/src/contrat.ts` (`Etat.finDuTest`), `jeu/src/serveur/routes/etat.ts` et `jeu/src/serveur/config.ts`.
  - La migration 0010 dit encore « la dernière semaine » dans un commentaire : je ne touche pas une migration déjà appliquée.
- **Une limite, dite dans `CONTRAT.md` et dans le code.** La promesse ne tient que si `FIN_DU_TEST` est posé au moins 31 jours avant la date.
  - L'intégrateur proposait de refuser au démarrage une date plus proche. Je ne l'ai pas fait : un redémarrage pendant ce dernier mois est normal (installation, réglage changé), et le refus arrêterait le jeu.
  - Si l'orchestrateur le veut, une ligne au journal au démarrage serait l'alternative sans risque.

**2. « Emporter mes données » (`jeu/src/serveur/emporter.ts`).**
- `VUS.fin_du_test` dit maintenant « « Elenchos s'arrête » », et non plus « « le test se termine » ».
- **L'en-tête : la phrase proposée était inexacte sur un compte.** « Les comptes de la semaine s'arrêtent à la dernière révélation de 18h » est vrai pour sept des huit comptes :
  - pour `points`, `raisons_trouvees`, `erreurs_faites`, `passes_faites` et `jours_avec_cartes`, le code retire l'apport des manches du jour, celles devinées depuis la dernière révélation ;
  - pour `tentatives_subies` et `erreurs_subies`, ce que les autres ont deviné sur tes réponses, il le retire aussi.

  Mais le huitième, `textes_repondus`, est tenu à chaque réponse (`routes/repondre.ts`) et donné tel quel (commentaire de `emporter.ts` : il ne dit rien des autres). Une réponse donnée à 10h y figure déjà.
- **La phrase posée**, qui garde la seconde phrase de l'intégrateur, mot pour mot :
  > Les comptes de la semaine s'arrêtent à la dernière révélation de 18h, sauf « textes_repondus », à jour à chaque réponse. Les devinettes faites depuis, les tiennes comme celles des autres sur tes réponses, y entreront à la prochaine.

  Le nom de clé est celui que le joueur lit dans son fichier. Un commentaire, au-dessus de la phrase, dit pourquoi.
- Aucun test ne vérifie la lettre de l'en-tête ; `fuite-export.test.ts` vérifie le comportement (rien ne bouge avant 18h, tout entre à 18h).

**3. `jeu/tests/socle/pages-sans-base.test.ts`.** Le message de l'assertion nomme « Ce qui est gardé » au lieu de « Combien de temps ». Le compte (6) ne change pas. Même correction en 1.7.

**Les fichiers changés au second passage (12) :**
- `/home/user/elenchos/.github/workflows/test-18h.yml`
- `/home/user/elenchos/.github/workflows/app-testflight.yml` (en-tête)
- `/home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md` (« Ce qui n'est pas encore sûr »)
- `/home/user/elenchos/jeu/CONTRAT.md`
- `/home/user/elenchos/jeu/src/contrat.ts` (commentaire)
- `/home/user/elenchos/jeu/src/serveur/config.ts` (commentaire)
- `/home/user/elenchos/jeu/src/serveur/emporter.ts`
- `/home/user/elenchos/jeu/src/serveur/garde-horaires.ts` (commentaire)
- `/home/user/elenchos/jeu/src/serveur/routes/etat.ts` (commentaire)
- `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts`
- `/home/user/elenchos/jeu/tests/socle/pages-sans-base.test.ts`
- `/home/user/elenchos/jeu/tests/socle/reglages.test.ts`
