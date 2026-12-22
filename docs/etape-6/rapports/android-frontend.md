<!-- Rapport de Front-end (un proche sur Android), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Un proche sur Android (Front-end)

**En bref.** Je recommande la piste A, à commencer juste après la sortie sur l'App Store. La même interface tourne dans Chrome, et le père joue dans le même cercle, avec le message de 18h. Coût : 0 €. Travail : 3 à 4 jours d'agents pour l'interface. L'application iPhone n'est pas touchée, à une condition : la porte est choisie par la page que sert le serveur.

## Piste A : la même interface dans Chrome sur Android

**`natif.js`, fonction par fonction**

| Fonction | Équivalent dans Chrome | Écart |
|---|---|---|
| `appareil` | lu dans le navigateur (Android, ordinateur, iPhone) ; numéro de fabrication écrit par le serveur dans la page | Toujours à jour au chargement. Un onglet resté ouvert après un changement de contrat montre « mise à jour » : le mot devient « recharge » (mots d'UX). |
| `lireJeton` / `ecrireJeton` / `effacerJeton` | `localStorage` de l'adresse du jeu | Pas de trousseau. Seule la règle de chargement stricte (aucun script venu d'ailleurs) protège le jeton. Chrome peut l'effacer si la place manque ; `navigator.storage.persist()` limite ce risque. Effacé alors, il faut se reconnecter. |
| `verificateur` | WebCrypto (32 octets, SHA-256) | Aucun : c'est déjà ce que fait `faux-pont.js`. |
| `connexionApple`, `autorisationApple` | aucun sans identifiant de service web chez Apple | Le serveur n'offre pas Apple sur cette porte (`voies.apple` faux). « Tout effacer » envoie `apple: null`, un chemin qui existe déjà. |
| `connexionGoogle` | la page entière va chez Google ; au retour, le serveur renvoie vers `https://…/jouer/connexion#code=…` au lieu de `elenchos://` | Le point délicat. `compte.js` garde son état en mémoire, que la navigation efface. Le vérificateur et le but sont donc rangés dans `sessionStorage`, puis effacés à la lecture. Une fenêtre surgissante est écartée : nouvel onglet, et Chrome peut la bloquer après un échange avec le serveur. Le client Google « Application Web » ne change pas. |
| `partager` | rend `echec` | L'écran passe au repli déjà écrit (Web Share, puis la copie), que Chrome sait faire. |
| `accordMessages`, `demanderAccordMessages` | `Notification.permission`, `requestPermission()` | La demande vient après un toucher : c'est déjà la règle. |
| `jetonAppareil` | `pushManager.subscribe` (clé VAPID) | Rend un abonnement (adresse et deux clés), pas un jeton hexadécimal. `POST /api/abonnement` change donc de forme (contrat, Back-end). |
| `surToucherMessage` | le service worker (`notificationclick`) ramène l'onglet et le prévient | — |
| `surRetourPremierPlan` | `visibilitychange` | — |
| `surAdresseRecue` | l'adresse de la page au démarrage (`#lien=…`), lue une fois puis retirée par `history.replaceState` | — |

**Ce qui casse ailleurs**
- **`index.html`.** La marque de l'adresse est remplie par le serveur, comme le fait déjà le harnais. Mais la règle de chargement de la page n'a pas de `manifest-src` : le manifeste serait bloqué. Le serveur doit donc réécrire la page servie, et le fichier embarqué dans l'iPhone ne change pas. `sw.js` doit être servi avec `connect-src 'self'` : sans cela, les en-têtes `default-src 'none'` bloquent son `POST /api/recu`.
- **Le serveur.** Il ne sert pas `public/` (DECISIONS-TECHNIQUES 1.3) : il faut une route `/jouer/`. Autre point : Chrome n'envoie pas d'en-tête `Origin` sur un GET de même adresse. `GET /api/etat` serait donc refusé (`origine_refusee`). Back-end doit accepter `Sec-Fetch-Site: same-origin`.
- **Zones sûres, hauteur, polices.** `env(safe-area-inset-*)` est déjà en place : 0 dans un onglet, juste une fois l'icône installée. Seul `.corps` défile, donc la barre d'adresse ne bouge pas. Les polices sont servies localement (`font-src 'self'`) : rien ne change.
- **Page d'invitation.** Sur Android, elle montre aujourd'hui N2 et compte `android`. Elle mènerait à `/jouer/#lien=…` : le jeton passe dans le navigateur sans être envoyé, et le compteur reste. Un bouton ou un renvoi direct, c'est à UX de choisir. Les mots de N2 (« aucune promesse d'une version Android ») changent. Sur ordinateur, N2 reste. Un iPhone qui ouvre `/jouer/` est renvoyé vers l'application.
- **Service worker et icône.** Le service worker est nouveau et minimal : le message (repris de `test-18h/public/sw.js`) et le toucher, sans cache. Sans réseau, Chrome montre sa page d'erreur au lieu de N18. L'icône demande un manifeste et des icônes 192, 512 et « maskable » (Direction artistique). Le guide de l'icône vient après la première révélation (condition 1 de D-005). Sur Android, le message marche sans installer l'icône.

**Une porte choisie au démarrage : oui, sans risque pour l'iPhone**, à quatre conditions :
- **La page servie choisit la porte.** Elle porte une table d'import standard (import map, avec son empreinte dans la règle de chargement) : `natif.js` → `natif-web.js`. Les fichiers qui importent `./natif.js` ne changent pas. L'application iPhone n'a pas cette table et charge `natif.js` comme aujourd'hui.
- **Jamais un test de `globalThis.Capacitor` à l'exécution.** Si le pont manquait un jour sur l'iPhone, le jeton passerait en silence du trousseau à `localStorage`. Aujourd'hui, ce cas montre la vue de secours.
- **`natif.js` n'est pas modifié.** Quelques fichiers communs changent : `ecran.js` (android, ordinateur), `app.js` (forme de l'abonnement), `compte.js` et les mots. Sur l'iPhone, le chemin reste identique, et les tests actuels le prouvent.
- **Pas de nouvelle fabrication iOS avec ces changements avant la sortie.**

**Tester ici** (Chromium et `playwright-core`)
- Le harnais reçoit un réglage `porte: 'web'` : pas de faux pont, la page servie comme par le serveur, deux tailles (le profil « Pixel 7 », déjà utilisé, et un Android de 360 px), service worker permis, notifications accordées.
- `subscribe` est remplacé par un faux pendant les tests : ici, Chromium ne joint pas le service de Google. Le message est livré au service worker par le protocole d'outils de Chromium (`ServiceWorker.deliverPushMessage`). On vérifie qu'il s'affiche et qu'il prévient le serveur (`/api/recu`).
- Le répondeur joue le retour de Google. On vérifie que le vérificateur est effacé après usage et qu'il ne reste que le jeton dans le stockage.
- Mêmes vérifications d'écran qu'aujourd'hui : 44 px, rien ne déborde, aucun « % », chaque bouton nommé.
- Non-régression : tous les tests actuels (porte iPhone, faux pont), la passe WebKit, le simulateur.

**Jours.** Interface : 3 à 4 jours d'agents.
- `natif-web.js` : 0,5.
- Retour de Google : 1.
- Service worker, manifeste, icône : 0,5.
- Écrans et page d'invitation : 0,5.
- Tests : 1.
- Corrections : 0,5.

Back-end, à confirmer par lui : environ 2 à 3 jours d'après moi (route, origine, retour de Google, envoi web repris de `test-18h/`, clés VAPID, abonnements web). Total : environ 6 à 8 jours d'agents avec la relecture.

Les mains du porteur : coller deux clés VAPID chez Scalingo, donner un « allez-y », envoyer le lien. Le père : ouvre le lien dans Chrome, se connecte avec Google, accepte le message.

## Piste B : Capacitor Android

- **La coquille.** `@capacitor/android`, épinglé sur la même version que `ios`, et un projet `android/` dans le dépôt.
- **Le module natif.** Un jumeau Kotlin de `ElenchosNatif.swift` : jeton dans le Keystore, exclu de la sauvegarde ; vérificateur ; Google par Custom Tabs, avec retour `elenchos://connexion`, sans changement au serveur ; partage par la feuille d'Android ; appareil et `versionCode`. Pas d'Apple, comme en A.
- **Le message.** Sur Android, le module officiel exige Firebase : un projet gratuit, `google-services.json` dans l'application, une clé de compte de service chez Scalingo. Le serveur doit envoyer par FCM v1, ce qui demande un nouvel envoyeur (Back-end). Le jeton n'est pas hexadécimal, donc le contrat change. Pas de mesure « reçu » sans code natif de plus.
- **Ce qui change au serveur.** `/.well-known/assetlinks.json`, avec l'empreinte de signature donnée par Google Play. L'origine `https://localhost` de Capacitor Android, à accepter en plus.
- **La fabrication.** Machine Linux de GitHub (gratuite pour un dépôt public), Gradle, AAB signé par une clé d'envoi (un secret, et une copie hors ligne chez le porteur). Des captures dans l'émulateur sont possibles.
- **Google Play.** Compte à 25 $ une fois. Vérification d'identité. Fiche et déclarations, dont la sécurité des données (opinions politiques). Test interne jusqu'à 100 personnes, avec l'adresse Google du père. Pour publier ensuite : 12 testeurs pendant 14 jours (D-042).
- **Jours.** 8 à 10 jours d'agents (4 à 5 pour l'interface et le natif, 2 à 3 pour Back-end, plus la relecture). Pour le porteur : 2 à 4 heures de gestes, plus les délais de Google.

## Les pistes

| | A. Chrome | B. Google Play (test interne) | C. Rien avant la sortie |
|---|---|---|---|
| Le père a | même cercle, même jeu, message de 18h, icône | la même chose, en vraie application | un iPad, si la famille en a un (TestFlight, mode iPhone, D-077 point 2) ; sinon, regarder avec le porteur |
| Il lui manque | Apple (Google seul, e-mail plus tard) ; ouverture sans réseau ; session parfois effacée par Chrome | Apple ; mesure « reçu » | tout |
| Jours d'agents | 6 à 8 (3 à 4 pour l'interface) | 8 à 10 | 0 |
| Coût | 0 € | 25 $ une fois | 0 € |
| Tiers | Google achemine le message (aucun compte à ouvrir) | Google Play (identité, déclarations), Firebase | Apple (déjà en place) |
| Mains du porteur | 2 réglages, un « allez-y » | compte, Firebase, clé, fiche, testeurs | aucune |
| Risque pour l'App Store | nul si fait après ; serveur commun à surveiller | moyen : fichiers communs (`package.json`, configuration Capacitor) et temps des agents | nul |

**Recommandation : A, juste après la sortie, et C d'ici là.** A ne coûte rien, ne demande aucun compte chez Google, et met le père dans le même cercle avec son message. Avant la sortie, ce chantier toucherait les fichiers communs et le serveur pendant les allers-retours avec Apple (D-075, D-092). À la sortie, la règle des heures revient (D-075 point 2) : les mises en ligne se font hors de 15h à 19h, avec le feu vert la veille. Le père pourrait jouer environ une semaine après la sortie. C'est une estimation.

## Décisions antérieures touchées

- **D-054 point 3** : modifié. Le proche sur Android joue dans son navigateur ; c'est l'option recommandée en octobre, refusée alors. Avec B, « pas de compte Google Play » tombe aussi.
- **D-083 point 2, dernière puce** : « plus tard » devient « après la sortie ».
- **D-005** : le web revient, pour Android seulement, avec sa condition 1.
- **D-035 et D-057 point 3** : sur la porte web, Google seul jusqu'à l'e-mail (D-083 point 3).
- **D-043 point 3** : le service de messages de Google est dans la catégorie déjà admise (l'acheminement des messages).
- **D-063** : B engage 25 $, à présenter avant.
- **Choix techniques de l'équipe** : DECISIONS-TECHNIQUES 1.3, 1.8 et 1.13 ; la liste fermée de `test-18h/src/push/services.ts` (Apple seulement) ; N2 dans `CONTRAT.md` 2.2 et `textes/pages.js`.
- **D-086 point 1** (« Fait pour l'iPhone. ») reste vrai.

## Limites et doutes

- **Google est-il réglé ?** Je ne sais pas si l'étape 5.5 du pas-à-pas (Google) est faite. Sans elle, la porte web n'a aucune voie de compte avant l'e-mail.
- **Non vérifiable ici** : un vrai message à 18h sur un vrai Android ; l'installation de l'icône ; l'effacement par Chrome malgré `persist()` ; les économiseurs de batterie de certaines marques ; TalkBack ; le clavier sur le champ du pseudo. Samsung Internet non plus : c'est le navigateur par défaut des Samsung, et WhatsApp peut y ouvrir le lien. Personne dans l'équipe n'a d'Android (D-054) : le premier vrai test serait le téléphone du père. Il faudra lui demander sa version d'Android et son navigateur.
- **Mes chiffres pour Back-end** sont une estimation : c'est à lui de donner les siens.
- **De mémoire, à vérifier** : le prix et les délais de Google Play, la relecture du test interne et les déclarations qu'il exige ; le pont de Capacitor Android de même forme que celui d'iOS ; les règles de Chrome sur la mémoire persistante et l'activation par un toucher.
- **Juridique** doit relire « Qui, durée, droits » : un jeton dans le navigateur et un second service de messages.
- **Hypothèse** : un iPad dans la famille, pour C.

Fichiers lus pour ce rapport :
- `/home/user/elenchos/jeu/public/natif.js`, `/home/user/elenchos/jeu/public/app.js`, `/home/user/elenchos/jeu/public/client.js`, `/home/user/elenchos/jeu/public/index.html`, `/home/user/elenchos/jeu/public/ecran.js`, `/home/user/elenchos/jeu/public/ecrans/compte.js`
- `/home/user/elenchos/jeu/pages/invitation.js`, `/home/user/elenchos/jeu/src/serveur/serveur.ts`, `/home/user/elenchos/jeu/src/serveur/pages.ts`, `/home/user/elenchos/jeu/src/serveur/routes/web.ts`
- `/home/user/elenchos/jeu/tests/navigateur/harnais.ts`, `/home/user/elenchos/jeu/tests/navigateur/faux-pont.js`, `/home/user/elenchos/jeu/tests/navigateur/passe-webkit.ts`
- `/home/user/elenchos/test-18h/public/sw.js`, `/home/user/elenchos/test-18h/src/push/services.ts`, `/home/user/elenchos/test-18h/src/push/envoyeur.ts`
- `/home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md`, `/home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md` (5.5)

Une recherche dans `jeu/` a renvoyé quelques lignes de `jeu/textes/a-ne-pas-ouvrir/`, sans que je l'ouvre : je ne m'en suis pas servi.
