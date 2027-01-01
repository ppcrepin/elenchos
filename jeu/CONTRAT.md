# Le contrat entre le serveur et l'application (le jeu entier)

*Étape 1, travail A (D-064). Back-end et Front-end, ensemble, 16 octobre 2026. Ce document remplace la version de test de la phase 0 (D-060, 15 octobre 2026) : le cap est désormais le jeu entier, dans une application iPhone faite avec Capacitor, l'interface embarquée dans l'application, et testée par TestFlight (D-062). Depuis D-075 (21 décembre 2026), la première version va sur l'App Store après un essai du porteur par TestFlight ; ce document est aligné sur cette sortie là où le code a changé. Les types exacts sont dans `jeu/src/contrat.ts` : en cas d'écart entre ce texte et les types, les types font foi, et l'écart est une faute à corriger ici. Le format des textes est dans `jeu/textes/FORMAT.md` ; les choix techniques, dans `jeu/DECISIONS-TECHNIQUES.md`. Les règles suivies sont celles de `docs/produit.md` et de `docs/etape-6/regles.md` ; ce que D-061 et D-063 décident reste. Tout ce document est proposé : il ne décide rien de ce que le porteur a tranché, et dit ce qu'il touche (partie 8). À relire par Cohérence puis par le Vérificateur ; les phrases de N6 et le message d'arrivée, aussi par Juridique.*

## En bref

- **Une application, et des échanges JSON.** L'interface vit dans l'application ; le serveur ne sert que des données. 55 routes sous `/api/` (dont les trois réglages nouveaux du travail 2-9, `POST /api/creer`, l'entrée sans invitation de la version publique, et `POST /api/recu`, réservée à l'extension qui signale la réception du message), deux routes `/dev/` qui n'existent qu'en développement local, et cinq navigations web (la page publique, la page de confidentialité, la page d'invitation, le fichier d'association avec l'application, le retour de Google). L'index écran par écran est en partie 7.
- **Le jeu entier est dans le contrat** : jusqu'à trois cercles par personne, le portrait et ses curseurs, l'écran d'un proche, les titres passés et « un ancien membre », les tempéraments, les badges rares, la surprise et la phrase de la semaine, la pause et le sommeil d'un cercle, quitter un cercle, le texte corrigé, les cartes les plus inattendues, la réponse en retard jusqu'à 18h10, la révélation rouverte là où on l'avait laissée.
- **Les règles du contrat ne changent pas** (partie 1) : le serveur calcule, l'application montre ; liste fermée (P-27) ; rien dans les adresses (P-08) ; rien avant 18h (P-26) ; les lectures ne changent rien. Une règle s'y ajoute, déjà écrite dans la règle 19 : ce qu'on reçoit d'un autre membre se calcule d'après ses seules réponses déjà révélées.
- **Ce qui change avec l'application** (partie 4) :
  - la session est un jeton gardé dans le trousseau de l'iPhone et envoyé dans un en-tête : plus de cookies ;
  - le message de 18h passe par Apple, sans intermédiaire : l'application envoie son jeton d'appareil ;
  - le serveur annonce une version minimale de l'application ; en dessous, un écran demande la mise à jour depuis l'App Store (D-075) ;
  - la connexion Apple est native ; celle de Google passe par la feuille du système, qui rend à l'application un code d'une minute placé après « # » ;
  - le code de passage vers l'icône et les gestes liés à l'icône disparaissent ;
  - une page web d'invitation, sur le domaine, ouvre l'application si elle est installée, et dit sinon comment installer Elenchos depuis l'App Store (D-075).
- **« Tout effacer » révoque aussi la connexion chez Apple** (arbitrage de l'équipe, `docs/etape-6/plan-jeu-entier.md`, « Ce que l'équipe a tranché seule ») : une feuille d'Apple se montre à la confirmation ; l'effacement se fait même si elle est fermée. Pour Google, l'allègement de D-061 reste.
- **Le relecteur d'Apple entre dans un cercle inventé**, par un lien de relecture, jamais dans un vrai cercle (2.16).
- **La porte web** (D-094, partie 12) : un proche sans iPhone joue dans Chrome, à l'adresse `/jouer/`, avec la même interface, sur la même base et dans les mêmes cercles. Elle n'existe que si le réglage `VOIE_WEB` vaut `oui`. Elle ajoute une route, `POST /api/abonnement/web`, deux pages et leurs fichiers, et une page pour tirer les clés de son message. Réglage éteint, le serveur répond octet pour octet comme avant, et des tests le prouvent.
- **Le soir sans texte** (D-197 point 4, D-198 ; 2.8, 2.9, 2.13) : un soir où aucun texte ne s'ouvre, le message de 18h part quand même à qui quelque chose se révèle, avec un des cinq textes de `MESSAGES_18H_SANS_TEXTE`, et rien ne part à qui rien ne se révèle. L'écran reçoit cinq champs nouveaux, facultatifs (une application ancienne les ignore) : l'annonce de la veille, le soir sans texte, le jour sans question, « pas de texte hier » dans Répondre, et la révélation sans texte ce soir. Un soir annoncé vide le reste : un texte importé ensuite pour ce soir-là est sauté (le gel des soirs vides, `FORMAT.md`, partie 10).
- **La coupure en un geste** (D-101, D-107, partie 13) : un lien que le porteur garde dans sa messagerie coupe le jeu en deux touches (le lien, puis le bouton), et le rouvre. Jeu coupé, chaque échange répond 503 en texte nu, et l'application montre l'écran qui existe déjà, « Elenchos ne répond pas. Réessaie dans un moment. » (D-118 point 10 a) ; les pages fixes restent servies, rien n'est effacé. Jeu ouvert, rien ne change.
- **Décisions touchées** (partie 8) : il applique D-062, le plan sur lequel D-064 lance l'étape 1 (`docs/etape-6/plan-jeu-entier.md`) et les arbitrages de l'équipe de D-065 : un proche partagé sans réponse proposé dans une seule manche (troisième exception à D-011), un seul trio d'entrée pendant le test (suspension de `onboarding.md` et de la règle 15), un lien de relecture réutilisable pour Apple (exception à D-006 et à P-29), l'avis du cercle compté sur les membres présents à la fermeture du texte (règle 10 précisée). Sept lectures, tranchées par Game design ou par l'équipe. Et les quatre arbitrages de D-066 sur les données du test : Le Pas de Côté effacé au départ, la part de « aucune » et les trois comptes de mi-bêta non calculés, le refus des mesures, des mesures comptées au geste sur des joueurs distincts. Et D-067 : au départ d'un proche après 18h, le point reste, un « jumeau » devient « juste » et la révélation ne nomme plus le partant (partie 8). Et D-068 : à l'étape 1, le compte du porteur s'ouvre sans défi, pour qu'il vérifie le message de 18h (2.5), et l'accord pour ce message lui est proposé dès sa connexion (2.17). Les arbitrages de D-065 à D-068 sont ratifiés par D-069 ; `COMPTE_PORTEUR` ne sert plus pour la version publique (pas-à-pas 3.7). Et D-110 : la version qui sort est le jeu entier ; D-112 : les listes longues par pages, dans l'application. Et D-121 : les titres d'un cercle quitté ne sont plus dans Mes titres (modifie la règle 14), le cercle vide est effacé, Le Mesuré et Le Tranché partent avec le dernier cercle (2.6, 2.11). Et D-125 point 2 et D-126 point 8 : l'alerte au porteur d'un jour sans ménage réussi, un troisième message, pour lui seul (2.13). Et D-117 points 5 et 7 a, et D-118 point 2 : aucun message sans cercle, ni tant qu'une carte d'accord attend (2.3, 2.7).

## 1. Les règles du contrat

### 1.1 Le serveur calcule, l'application montre

Le serveur rend des données déjà calculées. Par exemple :
- **Marie a trouvé une réponse de Thomas sur trois.** L'application ne compare pas « 1 » à un seuil : le serveur envoie `forme: 'surprises'`, et l'application affiche « Thomas a réussi à te surprendre deux fois. » (E10).
- **Deux cartes identiques sont servies ensemble (R4).** L'application ne réattribue rien : chaque `CarteRevelee` arrive avec son `auteur` déjà réattribué et son verdict.
- **Marie est dans deux cercles.** L'application ne choisit ni l'ordre des manches, ni le proche servi une seule fois (R8) : `GET /api/aujourdhui` rend la manche à jouer, son cercle, son rang (« Amis · 2 sur 2 »).
- **À 18h, la révélation.** L'application ne range pas les étapes : le serveur rend `Revelation.etapes` dans l'ordre de D-011 et de la règle 10, cercle par cercle, puis les badges et, le dimanche, les titres.
- **Le portrait.** L'application ne calcule ni centre, ni largeur, ni netteté, ni l'ordre des curseurs (règle 19) : elle dessine `CurseurAffiche`.

Ce que fait l'application, et seulement cela :
- choisir l'écran à partir de `Etat`, de l'adresse reçue (un lien d'invitation, un retour de connexion) et de l'appareil (un Mac ; sur un iPad, l'application se joue en mode iPhone), partie 2.1 ;
- afficher, avec ses mots fixes ;
- l'arithmétique d'affichage : le compte à rebours, la largeur des cinq parts de l'avis du cercle à partir des comptes, le cran de la barre, la place d'un curseur à partir de ses millièmes ;
- garder en mémoire, le temps d'un écran, une position choisie mais pas encore envoyée ; et le vérificateur d'une connexion en cours (2.5).

### 1.2 Liste fermée (P-27)

Chaque type de `contrat.ts` contient les champs que l'écran montre, rien d'autre. Ce que le téléphone reçoit au sujet d'un autre membre se limite à la liste de P-27 :
- pseudo et rond ;
- curseurs et tempéraments, d'après ses seules réponses révélées (P-27 a) ;
- titres et badges ;
- « déjà joué » ;
- cartes révélées selon les règles ;
- ses surprises, sur l'écran d'un proche.

Jamais : l'adresse, la voie de connexion, la barre du portrait (D-026), la pause (D-010, D-011), ses autres cercles. Un membre en pause et un membre actif qui n'a pas répondu produisent, pour les autres, des réponses identiques.

À l'étape 1, un test compare chaque réponse du serveur à la liste des clés de son type : une clé en trop fait échouer le test. Deux autres tests le complètent (`docs/etape-6/donnees.md`, partie 2) :
- les **réponses inversées** : ce qu'un proche reçoit avant 18h est identique octet pour octet, quels que soient mes avis. Les curseurs voyagent en millièmes entiers pour que ce test reste exact ;
- le **traceur** : aucune valeur marquée d'un autre cercle n'apparaît jamais.

### 1.3 Rien dans les adresses (P-08)

- Ni identifiant, ni pseudo, ni réponse, ni jeton dans le chemin ou après le « ? » d'une adresse, qu'elle vise une route `/api/` ou une page web.
- **Les jetons voyagent dans un en-tête, dans le corps d'une demande, ou après un « # ».** Le jeton de session va dans l'en-tête `Authorization`. Les jetons de lien (invitation, créateur, relecture) et le code de retour de Google vont après le « # » : ce qui suit le « # » n'est jamais envoyé à un serveur, ni aux robots qui fabriquent les aperçus de lien. L'application le lit dans l'adresse que lui passe iOS, puis l'envoie dans le corps d'une demande.
- **Une lecture qui a besoin d'un paramètre se fait par `POST`** : la fiche d'un texte, l'ouverture d'un lien, un cercle, un proche. Elle ne change rien pour autant (1.5).
- Le serveur ne lit jamais ce qui suit « ? » : une adresse `/api/` qui en porte reçoit `requete_invalide`, pour qu'un oubli de l'application se voie tout de suite.

### 1.4 Rien avant 18h (P-26), et seulement le révélé pour les autres (P-27 a)

- Avant la révélation d'un texte, aucune réponse du serveur ne porte son vote, son auteur, l'auteur d'une carte, le député derrière une raison ou l'avis du cercle, même sous une forme cachée.
- Les numéros des cartes sont tirés au hasard pour chaque joueur, chaque cercle et chaque jour.
- Avant la révélation, `POST /api/fiche` ne rend que le texte et ta réponse.
- **Ce qu'on reçoit d'un autre membre se calcule d'après son entrée et ses seules réponses déjà révélées** : ses curseurs (règle 19, lecture A), ses tempéraments (lecture confirmée par Game design, partie 8), ses surprises. Sinon, un curseur qui bouge ou un tempérament qui apparaît avant 18h trahirait la réponse du jour. Le choix des cartes les plus inattendues (règle 8, R3) suit la même règle : il utilise le curseur tel que le joueur qui devine peut le voir.
- Le Pas de Côté s'annonce à la révélation du texte, jamais avant (règle 14).
- **La base le tient aussi pour les réponses du jour.** Un proche ne lit la réponse d'un autre au texte du jour qu'après la fermeture de ce texte, à 18h : avant, la base ne la rend pas, même à une requête sans filtre. « Déjà joué » passe par une fonction de la base qui ne rend que des identifiants de membres (`cloison_ont_repondu`, migration 0002). Le reste de P-26 et P-27 (ce que le serveur envoie au téléphone, les manches des autres devineurs) est tenu par le serveur et ses tests.

### 1.5 Les lectures ne changent rien

Un `GET` ne modifie jamais la base. Une lecture par `POST` (1.3) non plus. Tout ce qui écrit passe par un `POST` qui le dit. Par exemple :
- « j'ai vu la révélation » (`POST /api/vu`) ;
- « j'en suis à cette étape de la révélation » (`POST /api/revelation/etape`) ;
- « l'écran Deviner s'est affiché » (`POST /api/deviner/ouvrir`, qui compte pour R10) ;
- « l'écran Répondre s'est affiché » (`POST /api/repondre/ouvrir`, qui ouvre le droit à la réponse en retard, R10).

Raison : une lecture peut être rejouée par l'application qui revient au premier plan, par un renvoi après une coupure ou par un test. À l'étape 1, un test rejoue toutes les lectures et vérifie que la base n'a pas bougé.

Une seule exception, qui ne touche pas au jeu : `GET /api/etat` prolonge l'échéance de la session de l'appareil (1.7), au plus une fois par jour. Rejouée le même jour, la lecture ne change donc rien.

### 1.6 Où vivent les mots

- **Les mots fixes vivent dans l'application, dans un seul fichier de textes.** Ce sont les boutons, les titres d'écran, les verdicts (« Ça alors ! »), les noms des positions, des titres, des badges et des tempéraments, N1 à N18, et les mots de la partie 11. Ce qui manque porte la marque `A_ECRIRE` : la fabrication pour Apple (TestFlight, puis l'App Store) refuse de partir tant qu'un texte la porte encore (`app-testflight.yml`, avant de fabriquer puis dans l'application fabriquée ; repris de l'essai 2). Celle du simulateur l'accepte, pour qu'on voie les écrans avant les mots ; le contrôle du code (`npm run controle`) ne la refuse pas, car il bloquerait aussi la mise en ligne du serveur (`DECISIONS-TECHNIQUES.md`, 1.11). Changer un mot fixe demande une nouvelle fabrication.
- **Les phrases qui dépendent des données sont faites par le serveur**, déjà typographiées. Ce sont :
  - la phrase du jour et la phrase de la semaine ;
  - les lignes du vote, « Proposé par … », « Ta raison, « … », était l'argument de … » ;
  - la ligne de l'avis du cercle ;
  - l'annonce d'arrivée (à l'écran avec le score, en message sans le score : 2.13) et le message de 18h ;
  - les dates écrites (« révélé jeudi », « Semaine du 26 mai »).

  Une seule source évite deux versions d'une même phrase, et le serveur peut corriger une phrase sans nouvelle fabrication.
- **Deux textes que le joueur accepte sont servis par le serveur avec leur version** : la carte de consentement (`GET /api/accord`) et la phrase de l'invitant (`POST /api/inviter/voir`). Ainsi, l'empreinte enregistrée est celle du texte réellement lu (P-34, P-35).
- **« Qui, durée, droits » (N6)** est un texte fixe de l'application, avec trois blancs servis par `GET /api/droits`. Le même texte est publié par le serveur à `/confidentialite` (2.14), avec les mêmes blancs ; porte web allumée, la page gagne à la fin une douzième partie, celle du navigateur (C10).

### 1.7 La forme des échanges

- **JSON en UTF-8.** Un `POST` porte `Content-Type: application/json` ; son corps fait 16 Kio au plus, et peut finir par des espaces, que le serveur accepte toujours. Un champ manquant, en trop ou hors liste donne `requete_invalide`. Une route qui n'attend rien (`envoi: null`, comme `POST /api/deconnexion`) accepte un corps vide ou `{}`. Un `GET` n'a pas de corps. Certaines réponses ont une taille fixe : elles finissent par des espaces et portent `Content-Type: application/vnd.elenchos+json; charset=utf-8` et `Cache-Control: no-store, no-transform` ; la liste est dans `DECISIONS-TECHNIQUES.md`, 1.18.
- **Toute réponse est une enveloppe** `Reponse<T>` : `ok`, `fabricationMinimale`, `horloge`, puis `donnees` ou `erreur`. Statut 200 si `ok`, sinon celui de la partie 6. Une seule erreur porte un champ de plus : `rien_a_reveler`, avec `sansTexte` (2.9). Seule exception : `POST /api/recu`, envoyée par l'extension, répond 204 sans corps.
- **`Cache-Control: no-store`** sur toute réponse `/api/` ; `no-store, no-transform` sur les réponses de taille fixe (`DECISIONS-TECHNIQUES.md`, 1.18).
- **Trois en-têtes envoyés par l'application** à chaque demande :
  - `Authorization: Bearer {jeton}` s'il y a une session (provisoire ou compte) ;
  - `Elenchos-Fabrication: {numéro}`, le numéro de fabrication de l'application ;
  - `Content-Type` sur un `POST`.
- **La session** (partie 4 ; `DECISIONS-TECHNIQUES.md`, 1.8) :
  - c'est un jeton tiré au hasard, rangé dans le trousseau de l'iPhone. La base n'en garde que l'empreinte avec clé, un par appareil ;
  - elle vaut 30 jours, prolongée à chaque ouverture (`GET /api/etat`, au plus une fois par jour : 1.5), jamais au-delà de `FIN_DU_TEST`, s'il est posé (minuit, heure de Paris, à la fin de ce jour ; D-061, point 2) : il est facultatif depuis D-075, et sans lui aucune session n'est bornée ;
  - elle est révoquée à la déconnexion et à l'effacement (P-38, P-41).

  Le joueur provisoire du défi a son propre jeton, rendu par `POST /api/accord`, valable 7 jours au plus. Une connexion réussie rend le jeton du compte, qui le remplace dans le trousseau.
- **Plus de cookies, plus de contrôle d'origine par cookie.** Sans cookie, une page d'un autre site ne peut pas agir au nom du joueur : la session n'est envoyée que par l'application. Le serveur répond aux demandes de l'application (origine `capacitor://localhost`, CORS limité à cette origine, aux méthodes `GET` et `POST` et aux trois en-têtes) et à celles de ses propres pages. Une demande d'un navigateur venue d'ailleurs reçoit `origine_refusee`. `POST /api/recu`, envoyée par l'extension sans origine, est la seule route qui accepte une demande sans origine.
  - Précisions de l'étape 1 (`src/serveur/serveur.ts`) : la demande préalable (`OPTIONS`) n'est acceptée que de l'application, pour `GET` ou `POST` et les seuls en-têtes `Authorization`, `Content-Type`, `Elenchos-Fabrication` ; la réponse dit `Access-Control-Max-Age: 600`, jamais `Access-Control-Allow-Credentials`. L'en-tête `Elenchos-Fabrication` fait précéder chaque échange de l'application d'une demande préalable : ces 10 minutes l'épargnent aux échanges suivants. Une demande `/api/` sans origine (hors `POST /api/recu`), ou d'origine `null`, reçoit `origine_refusee` : un navigateur donne toujours une origine à une demande vers une autre adresse.
  - **Aucune redirection sur `/api/`** : une demande `/api/` arrivée en clair reçoit `requete_invalide`, jamais une redirection (seules les pages web sont redirigées vers https). L'application refuse d'ailleurs toute redirection, n'envoie jamais de cookie (`public/client.js`), et prend toute réponse qui n'est pas l'enveloppe JSON pour un serveur muet (N18).
- **La version minimale.** Chaque enveloppe porte `fabricationMinimale`. Si le numéro de l'application est plus petit :
  - le serveur répond `mise_a_jour_requise` (426) à toute demande dont l'en-tête porte un numéro trop petit, sauf `GET /api/etat`, par laquelle l'application apprend le numéro minimal. Les demandes sans cet en-tête (nos pages web, l'extension) ne sont pas concernées : la version minimale est une question de compatibilité, pas de sécurité. Un en-tête qui n'est pas un entier de 1 à 9 chiffres donne `requete_invalide`, sauf sur `GET /api/etat`, qui l'ignore ;
  - le numéro minimal est le réglage `FABRICATION_MINIMALE` ; absent, il vaut 0 : tout est accepté ;
  - l'application montre l'écran « Mise à jour requise » (mots d'UX, dans `public/textes.js`), sans rien perdre de ce qui a été envoyé. Un choix pas encore validé reste dans sa mémoire tant que l'écran est montré ; la mise à jour de l'application, ou le rechargement de la page dans Chrome, l'oublie (P-11). Un choix validé puis refusé par `mise_a_jour_requise` est oublié aussitôt (`public/ecrans/repondre.js`, l. 327-328).

  Le numéro minimal ne monte que pour l'un de ces deux motifs :
  - le contrat change d'une façon que l'ancienne fabrication ne comprend pas ;
  - un texte embarqué dans une fabrication plus ancienne est devenu faux, en particulier sur les données (qui voit quoi). Le serveur ne peut pas corriger ce texte : seule la mise à jour le fait. Premier cas : la fabrication 24, dont la page « Qui, durée, droits » dit que personne d'autre que le joueur ne voit son portrait, ce qui est faux depuis le 25 décembre 2026 ; le numéro passe à 25 une fois la 25 installée sur l'iPhone du porteur (Juridique, `docs/etape-6/rapports/iphone-actuel-portrait-vu-juridique.md`, partie 3, condition 3 ; D-144 f ; gestes : `docs/etape-6/sortie/alerte-du-nettoyage.md`).

  Il se monte comme une mise en ligne : jamais de 15h à 19h ni le dimanche (D-043, D-054), règle suspendue jusqu'à la sortie (D-075, point 2).
- **Rien d'autre dans le téléphone** (P-11) : le trousseau garde le seul jeton de session. Ni `localStorage`, ni base locale, ni cache de réponses. Les fichiers de l'interface sont dans l'application elle-même. Seules exceptions, dans la mémoire du script et le temps d'un écran :
  - une position choisie mais pas encore envoyée ;
  - l'adresse tapée pour le code e-mail (2.5) ;
  - le vérificateur d'une connexion en cours (2.5).
- **Limiteur** (`src/serveur/limiteur.ts` ; corrections de la revue de code du 21 décembre 2026, A4, I1, I2, I4). Chaque compteur se vide d'une demande permise et se remplit en un quart d'heure au plus, pour que le message fixe « réessaie dans un quart d'heure » soit vrai (partie 6) ; **une demande refusée n'est jamais comptée**. Par quart d'heure : 600 demandes par session ; sans session, 300 par client et 30 000 pour tous les clients ensemble (la limite haute, contre l'emballement) ; 30 jetons de session inconnus par client, comptés **avant** de chercher la session en base ; `POST /api/creer` (avec ou sans session) et `POST /api/accord` sans session, qui crée un joueur provisoire, comptés ensemble (seconde revue de code, F2) : 10 par client et 300 en tout ; `POST /api/accord` sans session, en plus, 3 par lien, et un accord que la route refuse est rendu à ses trois compteurs ; `POST /api/recu`, son propre compteur (3 000), au-delà duquel sa réception n'est pas comptée, sans rien répondre d'autre que 204. **Un client**, c'est son adresse internet (une IPv6 : son préfixe /64). Derrière le routeur de Scalingo, elle se lit dans `X-Forwarded-For`, de droite à gauche : la première adresse publique, celle que le routeur a ajoutée ; ce que le client y écrit lui-même est à gauche et n'est jamais lu. **Aucune adresse internet n'est gardée** : le limiteur ne garde qu'une empreinte (HMAC d'un secret tiré au démarrage, jamais écrit), en mémoire seulement, un quart d'heure au plus après la dernière demande comptée (un passage toutes les 30 secondes oublie les clients d'il y a 14 min 30 s, même quand plus personne ne vient), jamais au journal ; 20 000 clients au plus par compteur.
- **Sans réseau (N18)** : l'application s'ouvre même sans réseau, puisque l'interface est embarquée. Elle montre alors l'écran entier de N18.
  - Un geste parti sans réponse est renvoyé tel quel, une fois, quand le réseau revient.
  - Le renvoi ne peut pas créer de doublon : si le premier envoi était arrivé, le serveur répond `deja_repondu` ou `deja_validee`, ou rend le même `Aujourdhui` (poser deux fois le même visage ne change rien), et l'application relit l'état.
- **En-têtes de sécurité** sur toute réponse : `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`. Les pages web et la page embarquée portent une règle stricte de chargement (CSP) : aucun script, aucune police, aucune image venus d'ailleurs (P-09, P-10). Celle de l'application n'autorise les échanges qu'avec l'adresse du serveur.

## 2. Les échanges, moment par moment

*Pour chaque échange : les écrans servis, la route, ce que l'application envoie, ce qu'elle reçoit dans `donnees`, les erreurs propres à la route. Les erreurs communes (`requete_invalide`, `origine_refusee`, `mise_a_jour_requise`, `trop_de_demandes`, `erreur_serveur`) valent partout. Les types sont ceux de `contrat.ts`.*

### 2.1 Au démarrage : `GET /api/etat`

- **Envoyé** : rien. **Reçu** : `Etat`. **Erreurs** : aucune.
- Appelé à chaque ouverture, au retour au premier plan, à la fin d'un compte à rebours, après une erreur `non_connecte`, et quand iOS passe une adresse à l'application (lien d'invitation).

L'application en tire l'écran, dans cet ordre de priorité :

| Contexte, puis `Etat` | Écran | Échange suivant |
|---|---|---|
| L'application s'ouvre sur un Mac (avant tout appel ; sur un iPad, elle se joue en mode iPhone, 21 décembre 2026) | N2, variante application | `POST /api/compteur` (`ipad`) ; rien d'autre |
| Numéro de fabrication sous `fabricationMinimale` | Mise à jour requise | `GET /api/etat` au retour au premier plan |
| Aucune réponse : pas de réseau, ou le serveur ne répond pas | N18 : écran entier si rien n'est encore chargé, sinon bandeau ; ligne « Pas encore envoyé » sous un geste qui n'est pas parti | `GET /api/etat` dès que le réseau revient |
| Une adresse avec `#lien=…` vient d'arriver (lien universel) | 1.2 (N16 pour un créateur), ou l'issue du lien | `POST /api/lien` |
| `accordAJour` faux | la carte de consentement, avant la prochaine réponse | `GET /api/accord` |
| `dehors`, sans lien | N1, variante application (version publique, D-075) | « Créer mon cercle » : `POST /api/creer`, puis `POST /api/lien` avec le jeton reçu (2.2) ; « J'ai déjà un compte » : « Retrouver ton compte », puis `POST /api/connexion/debut` (2.5) |
| `entree` | 1.2 ou 1.4 du texte suivant | `GET /api/entree` |
| `entree_finie` | 1.7 (N16 pour un créateur), puis 1.8 ; N15 à la place de 1.8 si `EcranCompte.cercleComplet` | `GET /api/entree/bilan`, `GET /api/compte` |
| `defi_arrete` : une session provisoire, des réponses d'entrée, et plus de défi (son lien est parti avec la place de l'invitant, ou un lien de créateur est échu ; l'état ne dit pas pourquoi). Servi seulement à une application ou une page qui connaît cet écran, sinon `dehors` (partie 12, C3) | l'écran du défi arrêté, « Ce lien ne marche plus » (lot 7 ; `public/ecrans/defi-arrete.js`) | « Effacer mes réponses » : `POST /api/tout-effacer` (2.12) |
| `nommer_cercle` | 5.1 (variante si `premierCercle` est faux) | `POST /api/cercle` |
| `jeu` et `revelationAOuvrir` | la révélation, à sa reprise | `GET /api/revelation` |
| `finDuTest` (un compte, `jeu` ou `nommer_cercle`) | « Elenchos s'arrête le … », plein écran, une fois, dès 31 jours avant (travail 2-9 ; 2.12) | `POST /api/vu` (`fin_du_test`) ; ou N14 |
| `jeu` et `annonces` non vide | le bandeau d'arrivée (1.10) ; si `aDeviner`, 1.11 | `GET /api/miroir` |
| `jeu` | Aujourd'hui ; avec `defi`, la ligne « Défi de {pseudo} à finir › » (`A_ECRIRE`) | `GET /api/aujourdhui` ; la ligne mène à `GET /api/entree`, ou à 1.7 puis `GET /api/rejoindre` si `defi.faits` vaut 3 |
| Le script de l'application ne démarre pas | la vue de secours | aucun |

L'appareil n'est pas une règle du jeu : l'application lit seulement si elle tourne sur un Mac (sur un iPad, elle se joue en mode iPhone : arbitrage de l'équipe, D-077, point 2, ratifié par D-083 point 1, qui remplace la lecture « iPhone seulement » de D-054 et, dans `produit.md` §5, « l'iPad n'est pas admis », proposé). Le serveur ne lit pas l'appareil (P-07).

### 2.2 Le lien : la page d'invitation, puis `POST /api/lien`

- **L'adresse d'un lien** : `https://elenchos.fr/invitation#lien={jeton}`, pour une invitation, un lien de créateur ou un lien de relecture. Avant le domaine (D-060, point 2), la même chose sur l'adresse gratuite de l'hébergeur.
- **Si l'application est installée**, iOS l'ouvre directement sur cette adresse : c'est un « lien universel », déclaré par le fichier d'association (2.14). L'application lit le jeton après « # », puis appelle `POST /api/lien`.
- **Sinon, Safari ouvre la page d'invitation** (2.14) :
  - sur un iPhone ou un iPad, elle dit comment entrer : installer Elenchos depuis l'App Store, revenir dans la conversation, toucher le lien (mots d'UX ; plus de TestFlight pour les joueurs, D-075 ; l'application pour iPhone s'installe et se joue sur un iPad, D-077, point 2) ;
  - sur un Android ou un ordinateur, elle montre N2.

  Elle ne lit pas le jeton et ne l'envoie nulle part : le lien n'est ni consommé, ni lié. Elle envoie seulement `POST /api/compteur`, sans session et sans rien de la personne.
- **`POST /api/lien`**. **Écrans** : 1.2, N16, 5.14 et N13, N12, N15, et le défi d'un joueur inscrit (2.4).
  - **Envoyé** : `{ jeton }`. **Reçu** : `LienOuvert`.
  - Les issues attendues sont des données, pas des erreurs : `ouvert`, `expire`, `deja_servi`, `inconnu`, `complet`, `deja_membre`, `trois_cercles`, `entree_en_cours`.
  - `complet` porte le pseudo de l'invitant, pour « Tu peux le dire à {pseudo}. » (N15).
- **Ouvrir un lien n'enregistre rien et ne le consomme pas** (P-29). Le lien se lie au joueur à sa première réponse enregistrée (2.4) : au joueur provisoire, ou au compte d'un joueur inscrit. Rien de l'invitant ne vient avec, sauf son visage (pseudo et rond), qu'affiche le bandeau « Défi de Thomas ».
- **Avec une session de compte** (règle 15), `ouvert` porte `dejaInscrit: true` et, si le joueur avait déjà répondu au premier texte, sa réponse `reprise`. S'il a déjà trois cercles, l'issue est `trois_cercles` ; s'il est déjà membre de ce cercle, `deja_membre` (N12, réécrit).
- **Le lien de créateur** est un lien du même type, sans invitant, à usage unique, valable 7 jours. Il naît de deux façons :
  - **« Créer mon cercle », à l'accueil (N1)** : `POST /api/creer` (corrections de la revue de code, 21 décembre 2026, A1 ; D-075, l'application est publique). **Envoyé** : rien. **Reçu** : `{ jeton }`, une seule fois ; l'application le garde dans la mémoire du script (P-11) et appelle aussitôt `POST /api/lien` : le parcours du créateur suit (N16, la carte au premier texte, 1.7, le compte, 5.1, « Inviter »), sans rien de neuf. Seule l'empreinte du jeton est rangée (P-29 ; migration 0011, qui ne laisse au module du jeu que ce lien-là). **Erreurs** : `etape_incorrecte` pour un compte (il crée son cercle par `POST /api/cercle`, trois au plus) et pour un joueur provisoire dont le défi est en cours ; un joueur provisoire sans défi (son lien a disparu) repart d'ici. Cadence : 10 par client et 300 en tout par quart d'heure, comptés avec les accords sans session (1.7) ;
  - **l'outil du porteur** (`outils/lien-createur.ts`), un par créateur, que le porteur colle dans son message (N17). L'outil n'est pas un écran : il ne montre ni réponse, ni pseudo, ni adresse (P-42).

### 2.3 La carte de consentement : `GET /api/accord`, `POST /api/accord`

- **Écrans** : 1.3 (N5) ; plus tard, la même carte si `Etat.accordAJour` est faux.
- `GET` : **reçu** `CarteAccord` (version, empreinte, titre, paragraphes). « J'accepte » et « Qui, durée, droits » sont des mots de l'application. « Qui, durée, droits » ouvre en feuille N6 entier, avec ses blancs (`GET /api/droits`, sans session : 2.12), avant toute session comme après (revue de Cohérence, écart 6) : en pages depuis l'intégration 3, l'ouverture puis chaque partie, comme dans les Réglages (D-115 point 2 ; `QDD_EN_PAGES`, `public/ecrans/droits-pages.js`).
- `POST` : **envoyé** `EnvoiAccord` (version, empreinte, `quinzeAnsEtPlus: true`, jeton du lien) ; **reçu** `AccordEnregistre`.
  - Pour un premier accord, `jeton` est la session provisoire, que l'application range dans le trousseau.
  - Pour le nouvel accord d'un compte, `jeton` vaut null.
  - **Erreurs** : `accord_perime` (la carte a changé entre-temps : on la redemande), `lien_expire`, `lien_deja_servi`, `etape_incorrecte`.
- **Option B, tranchée par l'équipe** (`DECISIONS-TECHNIQUES.md`, partie 3). L'accord crée le joueur provisoire. Il enregistre la version, l'empreinte du texte exact, l'heure du serveur et « 15 ans et plus » (P-34). Refuser la première carte, à l'entrée, n'envoie rien : rien n'est enregistré nulle part, et le lien n'est pas consommé. Un compte qui a déjà donné un accord, et à qui l'écran montre une nouvelle version de la carte, est noté par `POST /api/vu { objet: 'carte', cercle: null }`, envoyé quand la carte est montrée ; le refus lui-même n'envoie rien. Tant que cette marque est là et que son accord n'est pas à jour, aucun message ne lui part plus, ni par Apple ni par le web : ni le message de 18h, ni le message d'arrivée (2.7). L'annonce d'arrivée reste dans `Etat.annonces` tant que le score est gardé, soit au plus 7 jours après la liaison du lien (2.4), et s'affiche à l'écran s'il donne son accord dans ce délai. Passé ce délai, l'annonce et le miroir sont perdus pour lui, comme pour un invitant qui n'ouvre pas le jeu pendant 7 jours : le score de l'invité n'est pas gardé plus longtemps pour l'attendre. Le message d'arrivée, lui, n'est pas renvoyé. (Limite à confirmer par le porteur : Game design propose de garder l'annonce sans le score au-delà de 7 jours.) Ses abonnements restent, et le message de 18h reprend le soir même de son accord. La marque ne garde ni jour ni cercle ; elle part dans la transaction de l'accord, et avec « Tout effacer ». Si l'accord est à jour, la route n'écrit rien. Sans accord antérieur, ou pour un joueur provisoire, elle répond `introuvable` et n'écrit rien ; sans session, `non_connecte`. Pour la route, dans cet ordre : sans session, `non_connecte` ; avec une session, quand `cercle` n'est pas null, pour un joueur provisoire, sans accord antérieur ou l'accord à jour, `introuvable`, et rien n'est écrit ; sinon, la marque posée, ou déjà là, `{ note: true }`. L'écran ne fait rien de ces réponses. Un joueur qui a déjà une session et refuse une nouvelle version peut tout effacer sans l'accepter (écart 7) : un compte, par « Tout effacer » (N14, 2.12) ; un joueur provisoire, par « Effacer mes réponses » ; les deux par `POST /api/tout-effacer`, qui ne demande pas l'accord.
- **Un joueur inscrit qui relève un défi** (règle 15) ne revoit pas la carte : son accord suit son compte.
- **La carte publique** (D-075, qui fait réécrire la carte de test de D-061, point 1, avant l'envoi à Apple) : le texte de `docs/etape-6/sortie/juridique.md`, partie 1.1, au mot près (`TEXTE_CARTE`, `src/serveur/accord.ts`), composé avec `Droits.responsable`. Il a remplacé la carte de test le 21 décembre 2026 : son empreinte a changé, ce qui range une version nouvelle, et chaque joueur redonne son accord avant sa réponse suivante (P-34). Un changement du réglage `RESPONSABLE` change aussi la version de la carte.
  - À l'étape 2 (travail 2-2, `src/serveur/accord.ts`) : le nom vient du réglage `RESPONSABLE`, saisi chez l'hébergeur ; la carte est rangée au démarrage dans `carte_accord`, par le propriétaire ; une version nouvelle à chaque changement du texte, et chaque version nouvelle demande un nouvel accord (proposé). En ligne, sans `RESPONSABLE`, la carte n'est pas servie (`erreur_serveur`), et le journal le dit au démarrage.
  - **Où vit le lien entre l'accord et la première réponse** (partie 9, point 11) : dans le défi en cours du joueur provisoire (`defi_en_cours`, migration 0007), l'empreinte du jeton seulement ; à la première réponse, le lien se lie à lui et cette ligne part. Pour un compte qui relève un défi, la même table garde où il en est (`faits`), jusqu'à Rejoindre.

### 2.4 Le défi des trois textes : `GET /api/entree`, `POST /api/entree/repondre`, `GET /api/entree/bilan`

- **Écrans** : 1.2, 1.4, 1.5, 1.6, 1.7 ; N16 pour le créateur.
- `GET /api/entree` : **reçu** `Entree` (le texte suivant, son rang, le mode, l'invitant, et `reprise`) ou `{ etat: 'finie' }`. **Erreurs** : `non_connecte`, `etape_incorrecte`.
- `POST /api/entree/repondre` : **envoyé** `{ texte, reponse, pari, jeton }`, en un seul échange, au toucher sur « Voir sa réponse » (1.5) ; pour le créateur, `pari: null`, au toucher sur « Valider » (1.4). `jeton` : le jeton du lien, au premier texte du défi d'un joueur déjà inscrit (règle 15), qui ne passe pas par la carte ; null sinon (ajouté à l'étape 2, travail 2-2). **Reçu** `RevelationEntree` : le verdict du pari (jugé sur le côté, D-011), la réponse de l'invitant, le vote, l'auteur du texte, l'auteur de ta raison. **Erreurs** : `non_connecte`, `accord_requis`, `deja_repondu`, `etape_incorrecte`, `lien_expire`, `lien_deja_servi`.
  - La réponse de l'invitant n'existe que dans la réponse à ce `POST`, donc jamais avant le pari (P-29).
  - La première réponse enregistrée lie le lien à ce joueur ; un autre appareil reçoit ensuite `deja_servi` (P-29).
  - Entre 1.4 et 1.5, rien n'est envoyé : l'application empêche de revenir en arrière après « Valider ». Le serveur reçoit la réponse et le pari ensemble, ce qui rend l'ordre « pari, puis réponse de Thomas » impossible à contourner.
- **Un joueur inscrit qui rejoint un autre cercle** (règle 15) relève le même défi.
  - S'il avait déjà répondu à un texte, `Entree.reprise` porte sa réponse. L'écran la montre au lieu de la demander (mots d'UX, `A_ECRIRE`), puis passe à « Et {pseudo} ? ». Il envoie `reponse: null` : sa réponse est reprise, sans compter deux fois.
  - Sa barre n'avance que des réponses nouvelles.
  - Le défi vit à côté du jeu : ses cercles restent ouverts pendant ce temps (`Etat.defi`).
- `GET /api/entree/bilan` : **reçu** `BilanEntree`.
  - Pour l'invité, la forme (score ou surprises) et les deux nombres (E10).
  - Pour tous, les curseurs que l'entrée a touchés, encore flous, et la barre déjà avancée (1.7 ; « esquisse » du créateur, `onboarding.md`).
  - « Non conservé » (D-006) : le bilan ne se montre qu'à la fin du défi. Seul le score reste en base, pour l'annonce à l'invitant. Il s'efface dès que l'invitant a vu l'annonce (`POST /api/vu { objet: 'annonces' }`). Sinon, 7 jours après la liaison du lien, l'annonce et le miroir ne se montrent plus à l'invitant, et le score s'efface au premier passage du ménage qui suit (chaque jour à partir de 4h, heure de Paris). Entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » de l'invité le donne encore. Sans compte, le score part avec le joueur provisoire.

### 2.5 Le compte et la connexion

**Écrans** : 1.8 (N7), 1.9, la reconnexion depuis N1 (« J'ai déjà un compte » ouvre « Retrouver ton compte », où le bouton d'Apple dit « Se connecter avec Apple ») et N13, N15, l'écran Rejoindre.

- `GET /api/compte` : **reçu** `EcranCompte`. `but: 'creation'` à la fin du défi ; `'connexion'` sans session. Le texte « Pourquoi Elenchos ? » ne s'affiche qu'avec `creation` (D-049).
  - **`cercleComplet`** (N15, second moment) : le cercle de l'invitant s'est rempli pendant l'entrée. N15 prend la place de l'écran du compte, après le bilan, avec « Tes réponses sont effacées dans 7 jours. » Le cercle peut encore se remplir avant la connexion : le refus `cercle_complet` reste.
  - **« Effacer mes réponses »** : un lien discret sur l'écran du compte (1.8), en `creation` seulement, et sur N15. Il appelle `POST /api/tout-effacer`, accepté en session provisoire (2.12). Condition prise à Juridique avec l'option B : le droit d'effacement existe avant le compte.
- `POST /api/compte/pseudo` : **envoyé** `{ pseudo }` ; **reçu** `{ accepte: true }`. Le pseudo est gardé sur le joueur provisoire, puis la voie est choisie. **Erreurs** : `pseudo_pris` (E7, comparé dans le cercle de l'invitant), `pseudo_invalide`, `etape_incorrecte`, `non_connecte`.

**Apple, en natif** (la feuille d'Apple, avec Face ID) :
1. L'application tire au hasard un vérificateur de 32 octets, gardé dans sa seule mémoire. Elle appelle `POST /api/connexion/debut { voie: 'apple', but, defi }`, où `defi` est l'empreinte SHA-256 du vérificateur. **Reçu** : `{ nonce }`. Le serveur garde la connexion en cours 10 minutes : le nonce, le défi, le but, le joueur provisoire de la session s'il y en a un.
   - **Le calcul exact** est celui de PKCE, méthode « S256 » (RFC 7636, 4.1 et 4.2) : le vérificateur, 32 octets tirés par iOS (le module natif de l'application), est écrit en base64url sans remplissage (43 caractères) ; `defi` = base64url(SHA-256(les 43 caractères ASCII du vérificateur)), 43 caractères. C'est ce texte de 43 caractères que l'application renvoie à la fin. Le serveur et la coquille font le même calcul (vérifié à l'étape 1).
   - **Le nonce** : 32 octets tirés par le serveur, en base64url (43 caractères), une seule fois. L'application le passe tel quel à la feuille d'Apple, qui le recopie tel quel dans le jeton signé.
   - **Refus** : `indisponible` si la voie n'est pas réglée (Google jusqu'à l'étape 2, Apple sans `APPLE_ID_APPLICATION`) ; `etape_incorrecte` avec une session de compte, ou pour `creation` sans un joueur provisoire au bout de son défi (trois réponses d'entrée, pseudo choisi, lien lié), sauf pour le compte du porteur (D-068, ratifié par D-069 ; ne sert plus pour la version publique, pas-à-pas 3.7) : sans session, `creation` est accepté tant que `COMPTE_PORTEUR` est réglé et qu'aucun compte n'existe (paragraphe « Le compte du porteur » ci-dessous).
2. L'application ouvre la feuille d'Apple sans demander ni nom ni adresse (D-061, P-03), avec ce nonce.
3. Elle envoie `POST /api/connexion/apple { jetonIdentite, verificateur }`. **Reçu** : `ResultatConnexion`.

   Le serveur vérifie :
   - la signature d'Apple, l'émetteur, l'application visée et l'échéance ;
   - le nonce de la connexion en cours ;
   - que l'empreinte du vérificateur égale le défi.

   Puis il consomme la connexion, et crée ou retrouve le compte. **Erreurs** : `connexion_expiree`, `etape_incorrecte`.

   L'ordre et les issues, précisés à l'étape 1 (`src/serveur/connexion.ts`) :
   - le jeton d'Apple d'abord : signature RS256 avec la clé publique d'Apple que l'en-tête désigne (la liste d'Apple, gardée en mémoire, relue au plus une fois par minute pour une clé inconnue), émetteur `https://appleid.apple.com`, application visée (`APPLE_ID_APPLICATION`), échéance. Un jeton refusé rend `{ etat: 'connexion_echouee' }`, et la connexion en cours reste ouverte : un faux jeton ne la gâche pas ;
   - puis le nonce du jeton retrouve la connexion en cours, et la consomme (une fois) ; absente, déjà consommée ou de plus de 10 minutes : `connexion_expiree` ;
   - puis le vérificateur : faux, `{ etat: 'connexion_echouee' }`, la connexion étant déjà consommée ;
   - enfin le compte, par l'empreinte de l'identifiant d'Apple (avec `CLE_IDENTITES`) : jamais l'identifiant lui-même.
4. Si le joueur ferme la feuille, rien n'est envoyé : il reste sur 1.8.

**Google, par la feuille du système** (ASWebAuthenticationSession ; Google refuse sa connexion dans une page intégrée à une application) :
1. `POST /api/connexion/debut { voie: 'google', but, defi }`. **Reçu** : `{ adresse, schemaRetour }`. Le serveur garde la connexion en cours 10 minutes : l'état, le nonce et le vérificateur de Google (PKCE), le défi, le but, le joueur provisoire.
2. L'application ouvre la feuille du système sur `adresse`. Google n'y demande que l'identifiant (P-03).
3. Google revient par un formulaire, dans la feuille : `POST /connexion/google/retour` (`response_mode=form_post` ; le code de Google n'apparaît jamais dans une adresse, P-08). Le serveur :
   - vérifie l'état, échange le code, vérifie le jeton d'identité ;
   - refuse un compte Google d'organisation (P-41) ;
   - range l'empreinte de l'identité Google (avec le but et le joueur provisoire de la connexion), ou le refus, sous un **code de retour** : 32 octets tirés au hasard, empreinte seulement, **valable une minute, une seule fois**. Le compte n'est créé ou retrouvé qu'à l'échange du code, après le vérificateur, comme pour Apple : un retour qui n'atteint pas l'application ne crée aucun compte et n'annonce aucune arrivée (travail 2-3, lecture proposée ; migration 0008 ; `src/serveur/connexion.ts`) ;
   - répond par une redirection vers `elenchos://connexion#code={code}`.
4. La feuille se ferme et rend cette adresse à l'application, qui lit le code après « # » et appelle `POST /api/connexion/echanger { code, verificateur }`. **Reçu** : `ResultatConnexion`. **Erreurs** : `connexion_expiree`, `etape_incorrecte`.
5. Si le joueur ferme la feuille, rien n'est envoyé. S'il refuse chez Google, le résultat est `refus_fournisseur`, par le même chemin.

Le vérificateur lie la fin de la connexion à l'application qui l'a commencée : un code de retour intercepté ne vaut rien sans lui. Rien de Google ni d'Apple n'est chargé dans l'application avant le toucher (P-10).

**L'e-mail** (allumé à l'étape 4, avec le domaine : le réglage `VOIE_EMAIL=allumee` et ceux de Scaleway ; construit et testé à l'étape 2, travail 2-3, contre un faux service) :
- `POST /api/compte/email` : **envoyé** `{ adresse }` ; **reçu** `{ minutes: 15 }` (P-41). L'écran du code affiche « Code envoyé à {adresse} », l'adresse étant gardée dans la mémoire du script seulement (P-11). Si iOS a fermé l'application pendant le passage par Mail, l'adresse est perdue avec cette mémoire : le joueur la retape et demande un nouveau code (lecture de 2-3). Trois codes par adresse et par quart d'heure ; l'envoi part après la réponse, pour que sa durée ne dise rien. **Erreurs** : `adresse_invalide`, `trop_de_codes`, `indisponible` (pas de domaine : le bouton n'apparaît pas, `voies.email` faux), `etape_incorrecte`.
- `POST /api/compte/code` : **envoyé** `{ code, adresse }` (`adresse` ajouté par 2-3 : sans session, rien d'autre ne lie le code à qui l'a demandé) ; **reçu** `ResultatConnexion`. Chacun des codes encore valables de l'adresse est accepté ; un essai faux compte pour tous (5 essais en tout) ; un code juste les consomme tous. **Erreurs** : `code_faux`, `code_expire`, `trop_essais`, `etape_incorrecte`.
- **Personne ne peut savoir si une adresse a un compte.** En mode `connexion`, une adresse inconnue reçoit la même réponse ; aucun e-mail ne part, et tout code est faux. Savoir qu'une adresse joue à un jeu politique serait déjà une donnée sensible.

**Le résultat.** `ResultatConnexion` porte le jeton du compte (32 octets en base64url, 43 caractères ; l'application n'accepte dans le trousseau qu'un jeton base64url de 16 à 128 caractères), qu'elle range dans le trousseau, ou un refus dit une seule fois : `refus_fournisseur`, `compte_organisation`, `compte_inconnu`, `cercle_complet`, `pseudo_pris`, `connexion_echouee`.

**Le compte du porteur, à l'étape 1 seulement** (D-068, arbitrage de l'équipe du 16 octobre 2026, ratifié par D-069 ; ne sert plus pour la version publique : pas-à-pas 3.7). Ce contrat ne crée un compte qu'au bout du défi, qui vient à l'étape 2 : sans lui, le porteur n'aurait à l'étape 1 ni session, ni abonnement, ni message de 18h à vérifier. Le réglage `COMPTE_PORTEUR` (un pseudo, saisi chez l'hébergeur) comble ce seul trou : **tant qu'aucun compte n'existe dans la base**, la première connexion Apple sans joueur provisoire, d'une identité inconnue, ouvre un compte sous ce pseudo (`connecte`), sans défi, sans carte, sans cercle. Dès qu'un compte existe, le réglage n'a plus d'effet (`compte_inconnu`, comme sans lui) ; le porteur le retire chez l'hébergeur après sa première connexion. Ce compte n'a ni accord ni réponse : `Etat` le met à `nommer_cercle`, avec `accordAJour` faux. Il touche la lettre de D-006 (le compte après le défi) pour le seul compte du porteur, à l'étape 1. Avant les amis, ce compte est effacé, ou gardé comme compte de joueur du porteur : choix de l'équipe à l'étape 4, dit au porteur (D-068 ; partie 9). Sans ce réglage, la règle est celle du contrat. La question de D-064 est tranchée : le jeu sur l'iPhone du porteur dès l'étape 1 (D-069, point 2).

**La création du compte se fait en une transaction** :
- l'empreinte de l'identifiant ou de l'adresse (jamais l'adresse elle-même) ;
- le pseudo ;
- l'accord, gardé avec sa date d'origine (P-34) ;
- les réponses d'entrée ;
- le lien consommé ;
- l'entrée dans le cercle, pour l'invité.

Le serveur vérifie au même moment le cercle complet (N15) et le pseudo (E7). Puis l'annonce d'arrivée part vers l'invitant (2.7).

**Ce qui est construit à l'étape 1** : la reconnexion depuis N1 (un compte retrouvé, ou `compte_inconnu`), et la création du compte d'un **créateur** au bout de son défi (même ligne de joueur ; sa session provisoire est remplacée). La création du compte d'un **invité** (son entrée dans le cercle, le cercle complet, le pseudo pris, l'annonce d'arrivée) et la fusion ci-dessous viennent à l'étape 2, avec le défi ; d'ici là, elles répondent `introuvable` (partie 6). Aucun joueur provisoire ne peut exister à l'étape 1 : `POST /api/accord` n'y est pas encore servi.

**Un compte qui existe déjà et se reconnecte depuis un défi** (par exemple après avoir réinstallé l'application) : le joueur provisoire se fond dans le compte (proposé).
- Ses réponses aux textes que le compte n'avait pas encore donnés sont gardées. Les autres sont écartées : la réponse du compte, plus ancienne, reste définitive (règle 7).
- Le défi devient le défi en cours du compte (`Etat.defi`), qui le finit par l'écran Rejoindre.

**L'écran Rejoindre** (règle 15) : `GET /api/rejoindre` → `EcranRejoindre`, puis `POST /api/rejoindre { pseudo }` → `{ cercle }`.
- `pseudo` vaut null pour garder le sien. S'il est pris dans ce cercle (`pseudoPris`), le joueur en choisit un autre, qui vaut pour tous ses cercles (P-03 a).
- `obstacle` dit ce qui l'empêche d'entrer : cercle complet (N15), trois cercles, déjà membre. Mots : UX.
- **Erreurs** : `pseudo_pris`, `pseudo_invalide`, `cercle_complet`, `trois_cercles`, `lien_expire`, `etape_incorrecte`, `non_connecte`.
- Rejoindre fait partir l'annonce d'arrivée, comme une création de compte.

### 2.6 Les cercles : créer, voir, changer, quitter, inviter

*Le jeu entier avant la sortie (D-110 ; `docs/etape-6/plan-jeu-entier-avant-sortie.md`, partie A ; lot 0, 23 décembre 2026). Servies depuis l'étape 2 (travail 2-4, `src/serveur/routes/cercles.ts`) : `GET /api/cercles`, `POST /api/cercle`, `POST /api/cercle/voir`, `POST /api/inviter/voir`, `POST /api/inviter`. Servis depuis l'intégration des lots 0 à 6 (23 décembre 2026) :*
- *dans `Cercle`, les huit barres, les tempéraments sous les visages et `titresPasses` : lot 4, même module ;*
- *« actif » au sens de la pause, pour le bandeau `cercle_incomplet` : lot 2 (`membresActifs`, `src/serveur/eveil.ts`) ;*
- *`POST /api/cercle/titres` : lot 4, module `cercles`.*

*Servie depuis l'intégration 3 (24 décembre 2026) : `POST /api/cercle/quitter`, lot 7, module `quitter` (`src/serveur/routes/quitter.ts`), qui donne aussi `premierCercle` à `GET /api/etat`. La liste des routes pas encore servies est tenue en un seul endroit : `tests/socle/serveur-http.test.ts` ; elle est vide.*

- **Écrans** : 5.1, 5.6, 4.2 (avec 1.15, 5.9, 5.13), 5.5, 5.7 (Quitter), 1.14.
- `GET /api/cercles` → `MesCercles` : tes cercles dans l'ordre d'entrée, et `peutCreer` (faux à trois cercles : « + Créer un cercle » est grisé, 5.6).
- `POST /api/cercle { nom }` → `{ cercle }`. Il crée le premier cercle à la fin de l'entrée du créateur (`nommer_cercle`), ou un autre cercle depuis 5.6. **Erreurs** : `nom_invalide`, `trois_cercles`, `etape_incorrecte`, `non_connecte`.
  - Les trois textes d'entrée du nouveau cercle sont ceux de l'entrée de son créateur (lecture confirmée par Game design) : ses trois réponses existent déjà, et ce sont elles que ses invités devineront (D-006). Tant que les joueurs sont peu nombreux (D-065 point 2, D-075), un seul trio d'entrée sert à tous les cercles (`FORMAT.md`, partie 3) : c'est le même pour tous.
- `POST /api/cercle/voir { cercle }` → `Cercle` (4.2) :
  - les membres par ordre d'arrivée ;
  - sous chaque visage, ses titres, ses badges et ses tempéraments (type `Distinction` ; le mot n'arrive jamais à l'écran), une ligne chacun, dans l'ordre que donne le serveur : titres de la semaine (Le Devin, Le Mystère, Le Fidèle), badges jusqu'aux titres suivants (Le Sans-Faute, Le Pas de Côté ; règle 14), puis tempéraments : L'Original et Le Pont de ce cercle, Le Mesuré et Le Tranché de la personne, qui s'écrivent donc sous son visage dans chacun de ses cercles (R9, règle 13). Jamais la pause (P-27). Un titre et un badge n'y paraissent qu'une fois vus annoncés dans ta révélation, ou au 18h suivant (2.9, « Vu annoncé ») ; les tempéraments, sans attendre ;
  - la surprise de la semaine, de même une fois vue annoncée (2.9) ;
  - les huit barres « Où chacun se place » (`BarreTension`), dans l'ordre fixe des tensions (règle 16). Sur chacune : les membres dont le curseur est net, à leur centre (`nets` ; l'application y pose l'initiale du rond de leur visage), puis « Encore flou : … » pour les autres (`flous`, dans l'ordre d'arrivée). Le curseur de chaque membre, le tien compris (lecture du lot 0, à confirmer par Game design : partie 9, point 14), est celui que voit le cercle : son entrée et ses réponses déjà révélées (règle 19, lecture A ; moteur : `vueDuCercle` sur `portraitVu`). Une réponse pas encore révélée ne déplace rien, ni une barre, ni une initiale ;
  - `lance`, `complet`, le bandeau, et `titresPasses` (vrai s'il y a des titres passés à montrer : « Titres des semaines passées → », 5.5).

  « Vous êtes trois : le cercle est lancé. » ne revient pas après `POST /api/vu { objet: 'cercle_lance', cercle }`. Le bandeau `cercle_incomplet` vient sous trois membres actifs, c'est-à-dire hors pause (règle 5). Il dit les mêmes mots au départ (5.13) et en sommeil (5.9) : on ne dit jamais qui a arrêté. **Erreurs** : `introuvable` (un cercle qui n'est pas le sien répond comme un cercle qui n'existe pas), `non_connecte`.
- `POST /api/cercle/titres { cercle }` → `TitresPasses` (5.5), une lecture (1.5) :
  - semaine par semaine, de la plus récente à la plus ancienne (« Semaine du 26 mai », fait par le serveur) ;
  - chaque titre et badge (`LigneTitrePasse`), avec ses titulaires présents et, pour les anciens membres qui l'avaient, `anciensMembres` : `'aucun'`, `'un'` ou `'plusieurs'`, jamais leur nombre, qui aiderait à deviner qui (« un ancien membre », D-045 point 2 ; deux anciens membres ne se distinguent pas, règle 4). Qui revient dans le cercle y est un nouveau membre : ses anciens titres restent sous « un ancien membre » ;
  - Le Pas de Côté d'un membre parti n'y est plus : il est effacé à son départ (D-066, point 1) ;
  - la semaine tout juste close n'y entre qu'une fois vue annoncée, au même moment que sous les visages, ou au 18h suivant (2.9, « Vu annoncé ») ;
  - sans total (R7) ;
  - par pages, dans l'application (D-112) ; le serveur rend toute la liste.

  **Erreurs** : `introuvable`, `non_connecte`.
- `POST /api/cercle/quitter { cercle, confirmation: 'quitter' }` → `{ quitte: true }`. C'est un départ (règle 4), distinct de « Tout effacer » :
  - ses réponses quittent ce cercle seulement (P-37) : sa carte pas encore révélée disparaît de la manche ; une carte où son visage était posé redevient vide, marquée « vidée par un départ », tant que la manche n'est pas close ; dans une manche close (départ après 18h), elle garde son verdict et son point, et ne montre plus le pari (D-067 ; partie 3) ; l'avis du cercle, calculé à chaque lecture, ne compte plus ses réponses (3) ;
  - son visage disparaît, sans message au cercle ;
  - ses titres passés restent sous « un ancien membre », tant que ce cercle existe (D-121 point 2), sauf Le Pas de Côté, effacé (D-066, point 1) ; un titre de la semaine qu'il détenait n'est pas redonné ;
  - le lien qui l'avait fait entrer reste servi, mais ne le désigne plus et perd son score : il ne lit plus rien de ce cercle par lui (Juridique, P-25). Ce qu'il y avait « déjà vu » s'efface ;
  - il garde son compte, son portrait et ses autres cercles. S'il n'en a plus, son parcours passe à `nommer_cercle` avec `premierCercle: false` (2.1, 5.1 sans cercle). Construit par le lot 7 : une marque sans jour ni cercle dans la table `vu` (`cercle_quitte`), posée au départ qui le laisse sans cercle (D-115 point 12), effacée dès qu'il est de nouveau dans un cercle. C'est une donnée gardée de plus : elle est à la carte des données, dans « Emporter mes données », et « Qui, durée, droits » la nomme (« Ce qui est gardé » ; D-115 point 12). L'application ne l'envoie jamais : elle n'est pas un `ObjetVu` (proposé par le lot 0) ;
  - un cercle dont le dernier membre part est effacé avec son histoire, titres des anciens membres compris (D-121 point 2), par le rôle du ménage, comme « Tout effacer » (2.12 ; `src/base/effacement.ts`) : tout de suite, au second temps du départ ; si ce temps échoue, au ménage qui suit (chaque jour à 4 h). Cet effacement s'allume avec la mise en ligne de « Quitter » (D-117 point 8, D-121 ; `EFFACER_LES_CERCLES_VIDES`). Un cercle de démonstration part avec sa dernière vraie personne, quel que soit son départ (2.16) : Quitter compris.

  Dans l'ordre, comme « Tout effacer » (2.12) : sous le module du jeu, au nom du joueur, en une transaction, l'accroche des départs de Deviner pour ce seul cercle (`avantDepart`, que `routes.ts` passe au module `quitter`), puis le départ de sa place dans ce cercle ; ensuite seulement, s'il était le dernier, l'effacement du cercle par le ménage. **Erreurs** : `introuvable` (un cercle qui n'est pas le sien, ou qu'il a déjà quitté), `non_connecte` ; une autre `confirmation` est une `requete_invalide` (1.7).

  Confirmation, sous le titre « Quitter {nom} ? » (D-117 point 1 f, D-121 point 1) : « Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé. » L'application porte ces mots (`public/textes/reglages.js`, `quitter`), sans `A_ECRIRE`. Le dernier à partir, et celui qui perd Le Mesuré ou Le Tranché, en sont prévenus sur cet écran (D-121 points 2 et 3) : `QUITTER_POINT_A` et `QUITTER_POINT_C` (`public/ecrans/reglages.js`), allumés avec l'effacement des cercles vides (ci-dessus) ; le serveur efface Le Mesuré et Le Tranché au départ du dernier cercle (2.11).
- `POST /api/inviter/voir { cercle }` → `EcranInviter` : le cercle, la phrase de l'invitant avec sa version (P-35), le nombre de liens envoyés, `lance`, `complet`, et `demonstration` (vrai pour un cercle de démonstration, 2.16 : l'écran dit qu'aucune invitation n'en part, au lieu d'« Envoyer une invitation » ; ajouté à l'étape 2, travail 2-10).
- `POST /api/inviter { cercle, accordVersion }` → `{ lien }`, l'adresse complète de la page d'invitation, avec le jeton après « # ». Aucun lien sans la ligne d'accord de l'invitant (P-35). **Erreurs** : `accord_perime`, `cercle_complet`, `introuvable`, `non_connecte`.
- Le message d'invitation (« Tu crois me connaître ? … ») est un mot fixe. L'application ouvre la feuille de partage de l'iPhone avec le message et le lien ; jamais d'accès aux contacts.

### 2.7 L'annonce d'arrivée et le miroir : `Etat.annonces`, `GET /api/miroir`, `POST /api/miroir/parier`

- **Écrans** : 1.10, 1.11 (1.5 à 1.7 en miroir).
- **L'annonce** part à l'entrée d'un invité dans un cercle de moins de trois membres (D-006), par création de compte ou par l'écran Rejoindre. Elle arrive de deux façons :
  - par un message, si l'invitant a accepté le message de 18h, ne l'a pas coupé, et n'a pas une nouvelle carte d'accord en attente (2.3) : un texte fixe, **sans le score**, de `MESSAGES_ARRIVEE` (2.13) ; jeu coupé, il ne part pas (partie 13) ;
  - et toujours dans `Etat.annonces`, avec son cercle, à l'écran, avec le score (texte de D-011, `AnnonceArrivee.texte`), au plus 7 jours après la liaison du lien (2.4), jusqu'à `POST /api/vu { objet: 'annonces' }`, qui efface aussi le score en base (2.4).
- `GET /api/miroir` → `Miroir` : le cercle, un texte à deviner (son titre seulement, 1.11) ou le bilan. Le créateur devine son premier invité quand ils sont deux (D-006, D-011) ; « dans chaque cercle qu'il crée » étend D-006 aux cercles qu'un joueur inscrit crée ensuite (proposé). **Erreurs** : `rien_a_deviner`, `non_connecte`.
- `POST /api/miroir/parier { cercle, texte, pari }` → `MiroirRevele` : le verdict et la réponse de l'invité, sans le vote ni les auteurs, que le créateur connaît déjà. **Erreurs** : `rien_a_deviner`, `introuvable`, `etape_incorrecte`, `non_connecte`.

### 2.8 La journée : `GET /api/aujourdhui` et ses gestes

- **Écrans** : 1.12, 1.13, 2.1, 2.2, 2.3, 2.4, 2.5, 5.8, 5.10, 5.12, 5.13.
- `GET /api/aujourdhui` → `Aujourdhui`. Le serveur choisit l'étape : Deviner, Répondre ou En attendant. Il donne aussi :
  - le repère de la journée (D-038), avec la seconde ligne qui nomme les cercles quand il y en a plusieurs (« Famille ✓ · Amis »), et `rien` pour une manche vidée par R8 (« Rien à deviner dans {nom} aujourd'hui ») ;
  - le bandeau « Il faut trois joueurs pour deviner. », quand aucun de ses cercles n'a trois membres actifs ;
  - le bandeau « Tu as rejoint {nom}. », une fois ;
  - la ligne de la révélation (E3) : `finir` (« Finir la révélation › », elle reprend là où on l'avait laissée, 2.9), `revoir` (« Revoir la révélation › », lue jusqu'à la fin) ou null.

**Deviner** (2.1, 2.2, 5.8) :
- **Une manche par cercle**, jouées à la suite dans l'ordre d'entrée dans les cercles (règle 3). L'étape porte le cercle, le rang et le total (« Amis · 2 sur 2 »).
- Un cercle endormi n'a pas de manche (règle 5). Une manche vidée par R8 est sautée.
- Un proche présent dans deux de tes cercles n'est servi, et proposé, qu'une fois par jour (R8), qu'il ait répondu ou non : sinon son visage, proposé deux fois, dirait qu'il n'a pas répondu (D-011). S'il n'a pas de réponse servie (pas de réponse, ou réponse en retard), un tirage invisible choisit la manche où il est proposé, parmi tes manches qui ont des cartes (lecture A2 de Game design ; troisième exception à D-011, fidèle à son but, D-065 point 1). Un membre arrivé après la fermeture du texte n'est pas proposé (règle 8).
- Quand l'étape est `deviner` avec `ouverte: false`, l'application appelle `POST /api/deviner/ouvrir { cercle }` au moment où elle montre l'écran. C'est ce geste qui fait exister la manche (R10 : une manche dont l'écran ne s'est jamais affiché n'a pas de cartes). Le serveur tire alors les cartes, une seule fois, avec un tirage qui donne le même résultat quel que soit le moment.
- **Le choix des cartes suit la règle 8.** Dès quatre réponses possibles, deux viennent parmi les plus inattendues de la part de leur auteur, et une au hasard (R3). Deux réponses identiques ne sont pas servies ensemble si une autre peut prendre la place (R4). La carte « qui et pourquoi » vient en dernier (règle 9). Rien à l'écran ne dit laquelle était inattendue.
- `POST /api/deviner/poser` (`{ carte, visage }`, `visage: null` pour retirer), `POST /api/deviner/pourquoi` (`{ carte, raison }`), `POST /api/deviner/passer` (`{ carte }`), `POST /api/deviner/valider` (`{ cercle }`) : chacun rend le nouvel `Aujourdhui`.
  - Le numéro de carte suffit à désigner la manche.
  - Le brouillon est gardé à chaque geste (règle 9). Changer de visage garde le « pourquoi » ; retirer le visage ou passer l'efface : c'est le serveur qui l'applique.
  - « Valider » fige la manche et passe à la suivante, ou à Répondre.
- **Erreurs** : `manche_fermee` (18h est passé : l'application redemande `GET /api/etat`), `deja_validee`, `carte_inconnue`, `visage_non_propose`, `visage_deja_pose`, `pourquoi_sans_visage`, `introuvable`, `non_connecte`.

**Répondre** (2.3, 2.4, 1.12, 5.12) :
- En montrant 2.3, l'application appelle `POST /api/repondre/ouvrir { texte }`, une fois par texte. Le serveur note que l'écran Répondre s'est affiché, et l'heure, rien d'autre : c'est la condition de la réponse en retard (R10, règle 6).
- `POST /api/repondre` : **envoyé** `{ texte, position, raison }`, au toucher sur « Valider » ; **reçu** `ReponseFaite`.
  - À l'heure, `aujourdhui` est à l'étape En attendant, avec la phrase du jour.
  - **En retard**, entre 18h00 et 18h10, si l'écran Répondre de ce texte s'était affiché avant 18h00, la réponse est acceptée. `enRetard` porte sa phrase du jour, montrée une fois, avec « Continuer » vers la révélation (mots d'UX, `A_ECRIRE`). Elle compte pour le portrait, la barre, Le Fidèle et l'avis du cercle, mais n'est jamais servie à deviner (règle 6).
  - Chaque réponse acceptée en retard, et chaque refus après 18h, est compté par le serveur, sans personne (`SORTES_COMPTEUR_SERVEUR`).
- **Erreurs** : `accord_requis`, `texte_ferme` (après 18h10, ou dès 18h00 si l'écran Répondre ne s'était pas affiché avant), `deja_repondu`, `etape_incorrecte`, `non_connecte`.
  - Sur `texte_ferme`, l'écran dit « Ce texte s'est fermé à 18h. Ta réponse n'a pas été prise. » avec « Continuer », qui mène à la révélation.
  - Sur `manche_fermee`, « La manche s'est fermée à 18h, telle qu'elle était. »
- Ta réponse du jour vaut pour tous tes cercles (règle 3).

**En attendant** (2.5, 1.13, 5.10) :
- la phrase du jour ;
- la sorte de compte à rebours (« Révélation dans … » ou « Nouveau texte dans … », E1) ;
- qui a déjà joué, cercle par cercle, rien d'autre : jamais qui n'a pas joué ;
- le bloc N10 du message de 18h, selon l'accord d'iOS, lu dans le téléphone et non sur le serveur.

**Le soir sans texte** (D-197 point 4, D-198 points 4 à 7 ; ajout du 1er janvier 2027) : un soir où aucun texte ne s'ouvre à 18h (le lot épuisé, ou un retrait). Cinq champs, **toujours envoyés, facultatifs dans `src/contrat.ts`** : une application qui ne les connaît pas les ignore et montre l'écran d'avant (`DECISIONS-TECHNIQUES.md`, 1.10). Ils ne disent que le calendrier du jeu, le même pour tous ce jour-là. L'exemple : le dernier texte s'ouvre le mercredi à 18h, aucun le jeudi.
- `Aujourdhui.annonceSansTexte` : `{ date, jour }` ou null. Pendant le jour de jeu dont le 18h ouvre encore un texte, quand le 18h suivant n'en ouvre pas (de mardi 18h à mercredi 18h) : `{ date: '2026-12-24', jour: 'jeudi' }`, le jour civil du soir vide, et son nom en minuscules, comme `Aujourdhui.jour` ; l'écran écrit « Jeudi à 18h, pas de nouveau texte. ». Un seul soir annoncé : le premier d'une série (D-198 point 5). Sinon null.
- `Repere.soirSansTexte` : vrai pendant le jour de jeu dont le 18h n'ouvre aucun texte (de mercredi 18h à jeudi 18h). Sur En attendant, le compte à rebours « Nouveau texte dans … » (`compteARebours: 'nouveau_texte'`) se dessine alors « Pas de nouveau texte à 18h. ». Il est sur le repère, et non sur l'étape, parce que la frise le montre aussi sur Deviner et sur Répondre.
- `Repere.rienARepondre` : vrai pendant un jour de jeu sans texte à répondre (de jeudi 18h à vendredi 18h, si vendredi a un texte). Le repère vaut alors `repondre: 'fait'`, ce que dessine une fabrication d'avant ; la station Répondre de la frise se dessine en tirets (« – », VoiceOver : « Rien à répondre. »).
- `EtapeRepondre.hierSansTexte` : vrai quand la partie Deviner est vide parce qu'aucun texte n'était à répondre hier (`rienADeviner: 'pour_l_instant'`) et qu'au moins un de tes cercles était déjà lancé ; faux sinon, et pour tout autre `rienADeviner`.
- `Revelation.sansTexte` (2.9) : vrai quand aucun texte ne s'ouvre au 18h de cette révélation.
- **Le soir annoncé vide le reste** (D-198 point 7) : une fois l'annonce servie, ou le soir commencé, aucun import ne lui rend un texte ; le texte qu'un lot y place est sauté, rangé et jamais servi (`FORMAT.md`, partie 10, C30). Seul un retrait urgent (D-164 point 3) peut encore vider un soir qui avait un texte : ce soir-là devient vide sans annonce.

### 2.9 La révélation de 18h : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/vu`, `POST /api/fiche`

*Le jeu entier avant la sortie (D-110 ; plan, partie A ; lot 0, 23 décembre 2026). Les quatre routes sont servies depuis l'étape 2 (travail 2-7, `src/serveur/routes/revelation.ts`), avec les étapes `attribution`, `vote`, `auteurs`, `titre` et `surprise_semaine`. Servis depuis l'intégration 3 (24 décembre 2026), par le lot 3, seul auteur de `revelation.ts` :*
- *les étapes `badge` (Le Pas de Côté, Le Sans-Faute) et `phrase_semaine` ;*
- *Le Sans-Faute figé avec les titres du dimanche, et la lecture du dimanche gardée pour la phrase du dimanche suivant (table `portrait_dimanche` : les tensions déjà annoncées par la phrase et encore nettes ce dimanche-là ; règle 18, D-122 point 2, D-126 point 5) ;*
- *au même moment, les tempéraments du dimanche (lot 1, `src/serveur/temperaments.ts`) et l'éveil des cercles (lot 2, `src/serveur/eveil.ts`), que `revelation.ts` appelle.*

*Le contrat ne change pas pour autant : les deux étapes sont déjà dans `EtapeRevelation`, et l'application les aiguille vers leurs écrans (3.2, 3.3e) depuis le 20 décembre 2026 (`public/ecrans/revelation.js`).*

- **Écrans** : 2.7a à 2.7f, 3.2, 3.3a à 3.3e, 5.4.
- `GET /api/revelation` → `Revelation`, valable du 18h au 18h suivant : le texte révélé, les étapes dans l'ordre, et `reprise`. Et `sansTexte` (ajout du 1er janvier 2027, toujours envoyé, facultatif) : vrai quand aucun texte ne s'ouvre au 18h de cette révélation (2.8, le soir sans texte) ; la fin (2.7f) le dit. **Erreurs** : `rien_a_reveler`, `non_connecte`. Avec `rien_a_reveler`, aux deux routes qui la rendent (`GET /api/revelation`, `POST /api/revelation/etape`), l'enveloppe porte toujours `sansTexte` (ajout du 1er janvier 2027, facultatif : un serveur d'avant ne l'envoie pas) : vrai quand aucun texte ne s'est ouvert au dernier 18h, comme celui de `Revelation`. La fin seule (2.7f, sans révélation) dit alors « Pas de nouveau texte pour l'instant. », avec « Continuer » ; sinon, la fin d'avant.
- **Les étapes, dans l'ordre de D-011 et de la règle 10**, calculé par le serveur :
  1. **les attributions, cercle par cercle**, dans l'ordre d'entrée (2.7a à 2.7c). La dernière carte d'un cercle porte tes points du jour et de la semaine dans ce cercle (« 1 point aujourd'hui · 4 cette semaine », 2.7c ; tes points seulement). Une manche jamais ouverte n'a pas d'étape : la révélation commence au vote (R10, E1) ;
  2. **le vote**, et l'avis de chaque cercle qui a au moins trois réponses, un graphique par cercle, jamais additionnés (2.7d ; D-025, règle 10) ;
  3. **les auteurs** (2.7e) ;
  4. **les badges rares**, cercle par cercle (3.2), une étape `badge` par badge et par cercle, avec tous ses titulaires du soir (plusieurs sont possibles, règle 14) :
     - Le Pas de Côté, à la révélation du texte, dans chacun des cercles de son titulaire ; jamais sur un texte d'entrée (règle 14) ;
     - Le Sans-Faute, le dimanche, avant les titres : sur la semaine, des cartes révélées au moins 5 jours, aucune erreur, aucune carte passée (règle 14). Une carte vidée par un départ ne compte jamais contre lui (règle 4) ;
     - ensuite, chacun vit comme un titre : sous le visage jusqu'aux titres suivants (2.6), dans Mes titres (2.11), dans les titres passés (2.6), sans total. Le Pas de Côté est effacé au départ de son titulaire (règle 4, D-066 point 1) ;
     - **seulement pour une révélation que cette version a servie dès 18h** (Game design, 24 décembre 2026, `pas-de-cote-avant-mise-en-ligne-game-design.md` ; D-140 point 4) : Le Pas de Côté d'un texte n'existe que si la révélation de ce texte a commencé à 18h sous une version qui le calcule ; Le Sans-Faute, que si la révélation de son dimanche l'a fait. Sinon, rien n'est écrit, par aucun chemin (la révélation, le planificateur et son rattrapage, un recalcul des titres). C'est vrai à la mise en ligne, après un retour arrière vers l'ancienne version fait avant 18h, et quand une installation échoue après ses migrations. Un retour en arrière fait après 18h, lui, peut donner un badge que le joueur n'a pas vu annoncé (`DECISIONS-TECHNIQUES.md`, partie 5 : une limite). La semaine du premier Sans-Faute compte en entier, cartes d'avant comprises. Un serveur redémarré entre 17h45 et son premier passage après 18h perd les badges du jour. Le serveur le sait par la table des jours des badges (`badgesDuJour`, `src/serveur/badges.ts` ; `DECISIONS-TECHNIQUES.md`, 1.5) ;
  5. **le dimanche, pour chaque cercle qui était éveillé pendant le jour de jeu du dimanche** (règle 5 : les titres tombent même si le cercle s'endort à ce 18h) : Le Devin, Le Mystère, Le Fidèle (3.3a à 3.3c ; un titre sans titulaire n'a pas d'étape, R6), puis la surprise de la semaine (3.3d) ;
  6. **le dimanche, ta phrase de la semaine** (`phrase_semaine`), faite par le serveur sur ton portrait entier tel qu'il était le dimanche, avec ton curseur sur sa tension (3.3e ; pas d'étape les dimanches sans phrase, règle 18). Le portrait encore flou (règle 18, forme 3) ne parle d'aucune tension : `curseur` vaut null ; cette étape-là n'est servie qu'aux écrans qui savent la dessiner (`connaitPhraseSansCurseur` : une page de la porte web qui porte `Elenchos-Ecrans`, partie 12, C3, ou une application à partir de `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR`, aujourd'hui aucune) ; aux autres, ce dimanche-là, pas d'étape de la phrase, la lecture du dimanche gardée de même (Front-end, annonce-integration3-frontend.md, partie 2). Seule la première lecture du dimanche annonce une tension (D-126 point 5 e). Elle est pour toi seul ;
  7. la fin (2.7f), qui est un écran de l'application : « Jouer » et « Le texte et ses sources ».
- **La carte s'ouvre fermée et se retourne d'un toucher** (E10, maquettes) : c'est l'application qui l'anime, sur des données déjà complètes. Le temps de la révélation, la palette du soir.
- **Reprendre là où on l'avait laissée (E3).**
  - À chaque étape affichée, l'application envoie `POST /api/revelation/etape { etape }` (l'`id` de l'étape), et `'fin'` à l'écran 2.7f.
  - `reprise` rend l'étape vue la plus avancée (D-116 point 4 a). « Finir la révélation › » y reprend ; « Revoir la révélation › » reprend au début.
  - Les `id` sont opaques et stables du 18h au 18h suivant. Si l'étape a disparu (un départ, règle 4), le serveur donne la suivante.
  - **Vu annoncé** (D-115 point 22 ; branché à l'intégration 3, 24 décembre 2026 ; `ceQueLeJoueurAVu`, `src/serveur/routes/revelation.ts`). La même marque dit ce que tu as vu annoncé. Un titre, un badge ou la surprise de la semaine ne se montrent sous les visages (Le Cercle, l'écran d'un proche, 2.6 et 2.10) et dans Mes titres (2.11) qu'une fois leur étape affichée. Dans les titres passés (2.6), chaque ligne suit sa propre borne (D-140 point 7, qui modifie la lettre de D-115 point 22) : une ligne d'un jour d'avant le jour révélé y entre à 18h, quand elle quitte les visages, si bien qu'un badge déjà vu ne quitte jamais Le Cercle ; une ligne du jour révélé (le dimanche, ses titres et ses badges) y entre une fois vue annoncée, ou au 18h suivant. Elle attend aussi la dernière étape qui annonce la semaine dans ce cercle : Le Pas de Côté gagné ce dimanche peut donc paraître sous le visage quelques minutes avant d'entrer dans les titres passés. Par exemple, dimanche à 18h02, avant ta révélation, les titres passés montrent déjà Le Pas de Côté de jeudi ; Le Devin de ce dimanche s'y ajoute une fois vu. Une surprise du soir, sur l'écran d'un proche, attend que l'étape de sa carte soit passée : cette étape se signale la carte encore fermée. Au plus tard, tout se montre au 18h suivant, même ce que ta révélation ne montrait pas (Le Pas de Côté d'un proche, quand tu n'as pas répondu au texte). Ne passent pas par la marque : les tempéraments, qui ne s'annoncent pas, et la fiche d'un texte, qu'on ouvre d'un geste voulu.
- `POST /api/vu { objet: 'revelation', cercle: null }`, à l'ouverture : la première ouverture après 18h ne commence plus par la révélation. « Déjà vu » ne garde pas d'heure, et part au 18h suivant. Au même moment, le serveur ajoute 1 aux compteurs du jour `revelation_ouverte` et, si c'est le soir même, `revelation_ouverte_le_soir` : la mesure « révélation ouverte le soir même » est un total par jour, sans personne (D-066, point 4 ; « le soir même » : de 18h à minuit, heure de Paris, le jour de la révélation, proposé par Back-end et confirmé par Game design, au titre de D-062 point 5, renversable ; partie 8).
- `POST /api/fiche { texte }` → `Fiche` (5.4) :
  - avant la révélation, le texte et ta réponse seulement, avec « Le vote et les auteurs : … à 18h », sans lien officiel ;
  - après, le vote, l'auteur, les quatre raisons et leurs députés, le lien du scrutin, et la ligne d'erratum s'il y en a une (règle 20 ; jamais pour une erreur d'étiquette, qui ne se montre pas) ;
  - un texte révélé s'ouvre depuis une révélation, l'historique, la surprise de la semaine ou l'écran d'un proche.

  **Erreurs** : `pas_encore_revele` (un texte ni révélé, ni servi au joueur), `introuvable`, `non_connecte`.

### 2.10 Le Cercle, l'écran d'un proche, les titres passés

*Le jeu entier avant la sortie (D-110 ; plan, partie A ; lot 0, 23 décembre 2026). `POST /api/proche` est servie par le lot 4, dans son propre module (`src/serveur/routes/proche.ts`), depuis l'intégration des lots 0 à 6. L'écran 4.3 est fait par le lot 5 (`public/ecrans/cercles.js`), en sous-écran du Cercle. Le Cercle et les titres passés : 2.6.*

- **Écrans** : 4.2, 4.3, 5.5, 1.15, 5.9, 5.13 (pour 4.2 et 5.5, voir 2.6).
- `POST /api/proche { cercle, membre }` → `Proche` (4.3), une lecture (1.5) :
  - le cercle, et le visage, avec ses titres, badges et tempéraments, dans le même ordre que dans le Cercle (2.6), et vus annoncés de la même façon (2.9) ;
  - les huit paires de curseurs (`curseurs`, `{ toi, lui }`), toi et lui superposés : d'abord les tensions où vous êtes nets tous les deux, puis les autres, dans l'ordre fixe (règle 16). Ton curseur est ton portrait entier, celui de Moi ; le sien, celui que voit le cercle : son entrée et ses réponses déjà révélées (règle 19, lecture A ; moteur : `portraitVu`). Une réponse pas encore révélée ne déplace donc pas son curseur ;
  - ses surprises (`SurpriseProche`), de la plus récente à la plus ancienne : ses réponses révélées que tu avais attribuées à un membre dont la réponse différait ; ni passes, ni textes d'entrée, ni jumeau désigné (règle 19, D-024, R12 ; moteur : `sesSurprises`). Chacune avec sa réponse, sa raison toujours écrite (E10), et « Tu pensais à {pseudo} » (`tuPensais`), sans aucune ligne à sa place si la personne désignée a quitté le cercle (`tuPensais` null ; D-067, précisé par D-115 point 19). Une surprise du soir n'y entre qu'une fois l'étape de sa carte passée dans ta révélation, ou au 18h suivant (2.9, « Vu annoncé »). L'écran d'un proche a deux pages, le portrait puis ses surprises, une liste par pages, dans l'application (D-112) ; le serveur rend toute la liste. Les pages ne montrent ni total ni rang de page. Toucher une surprise ouvre la fiche du texte (`POST /api/fiche`, 2.9).

  Jamais un chiffre d'accord, un tri par écart, un nombre de surprises (D-010, question 2 ; maquette 4.3). Rien ne signale que son portrait a bougé : ni animation, ni marque « nouveau », ni historique, ni avant et après ; l'écran ne garde pas l'état d'un soir précédent (Juridique, `curseur-proche-juridique.md` 1.2, condition 1 ; testé). **Erreurs** : `introuvable` (un cercle qui n'est pas le sien, un membre qui n'est pas de ce cercle ou qui l'a quitté, et son propre `membre`, proposé par le lot 0 : l'application ouvre alors Moi), `non_connecte`.
- **Toucher son propre visage** ouvre son portrait, dans Moi (E3).
- **« Famille ▾ »** ouvre 5.6 (`GET /api/cercles`).

### 2.11 Moi : le portrait, les titres, l'historique

*`GET /api/moi` et l'objet vu `barre_pleine` construits le 23 décembre 2026, « Moi, réduit » (`src/serveur/routes/moi.ts`, `src/serveur/portrait-du-joueur.ts` ; `public/ecrans/moi.js`). Le jeu entier avant la sortie (D-110 ; plan, partie A ; lot 0, 23 décembre 2026) : `GET /api/moi/titres` et `GET /api/moi/historique` sont servies par le lot 6, dans le module `moi`, avec les écrans 4.1 (tempéraments compris), 5.2 et 5.3, depuis l'intégration des lots 0 à 6. Les tempéraments se lisent par `temperamentsDeLaPersonne` (`src/serveur/temperaments.ts`), avec la même garde sur leur date que sous les visages du Cercle (2.6) ; ils sont écrits le dimanche par le calcul du lot 1 (`figerLesTemperaments`, même fichier), que le lot 3 appelle depuis l'intégration 3 (2.9). Moi garde la variante qui ne montre que les curseurs touchés (D-104 point 4, D-106 point 2).*

- **Écrans** : 4.1, 5.11, 5.2, 5.3.
- `GET /api/moi` → `Moi` (4.1, 5.11) ; un compte seulement (un joueur provisoire reçoit `etape_incorrecte`) :
  - ton pseudo ;
  - tes huit curseurs dans l'ordre de la règle 19 (nets d'abord, puis flous), chacun en `CurseurDeMoi` : le `CurseurAffiche`, plus `touche`, vrai si tu as répondu à au moins un texte de sa tension, entrée comprise. Sans lui, l'application ne distingue pas un curseur touché seulement par des Neutre, aussi large qu'au premier jour, d'un curseur jamais touché. Un texte sorti des portraits (règle 20) laisse sa tension touchée. *Ajouté le 23 décembre 2026 (« Moi, réduit » ; `docs/etape-6/rapports/premier-jour-ux.md`, partie 3) ; les autres routes gardent `CurseurAffiche`* ;
  - tous tes tempéraments (`TemperamentAffiche`), dans l'ordre L'Original, Le Pont, Le Mesuré, Le Tranché, avec le nom du cercle pour L'Original et Le Pont (R9), lus dans la table où les écrit le calcul du dimanche (règle 13 ; lot 1). L'Original et Le Pont d'un cercle quitté en sortent dès le départ, sans attendre le dimanche suivant ; Le Mesuré et Le Tranché restent tant qu'il a un cercle ; ils sont effacés quand il quitte son dernier cercle, et se recalculent le dimanche s'il rentre dans un cercle, sans la marge des 4/5 (D-121 point 3, qui modifie la règle 13 pour ce seul cas). Hors ce cas, un tempérament obtenu se garde tant que sa part reste aux 4/5 du seuil et que les conditions d'âge et de nombre de réponses restent remplies (règle 13) : il ne se recalcule donc pas à la lecture. Aucun ne peut exister avant 56 jours de jeu et 20 réponses : la liste reste vide pour tous jusque vers le 21 février 2027 (estimation du plan, partie F) ;
  - la barre (60 crans, visible de toi seul, D-026) ;
  - la ligne qui convient : celle de 5.11 tant que la barre n'est pas pleine et qu'aucun curseur n'est net ; « Ta barre est pleine. Ton portrait, lui, continue. » une fois, puis `POST /api/vu { objet: 'barre_pleine' }` ; « Tes curseurs se précisent à chaque réponse, chacun à son rythme. » ensuite, tant qu'aucun curseur n'est net (règle 18).
- `GET /api/moi/titres` → `MesTitres` (5.2) ; un compte seulement (un joueur provisoire reçoit `etape_incorrecte`) :
  - tes tempéraments en tête, comme dans Moi ;
  - puis tes titres et badges (Le Devin, Le Mystère, Le Fidèle, Le Sans-Faute, Le Pas de Côté), semaine par semaine, de la plus récente à la plus ancienne (« Semaine du 26 mai »), chacun avec le nom de son cercle. Les titres d'un cercle quitté ne sont plus montrés ici, pour de bon, même s'il y revient ; ils restent dans ce cercle, sous « un ancien membre », tant que ce cercle existe (D-121 points 1 et 2, qui modifient la règle 14 et, en partie, D-045 point 2). Le Pas de Côté est effacé au départ (D-066 point 1). Chacun ne paraît qu'une fois vu annoncé, ou au 18h suivant, comme sous les visages : Mes titres ne montre jamais plus que Le Cercle (2.9, « Vu annoncé »). Le dimanche à 18h, un badge de la semaine quitte le visage et entre aussitôt dans les titres passés du cercle : il ne manque jamais à Le Cercle pendant qu'il est ici (D-140 point 7). C'est la base qui écarte ceux d'un cercle quitté, sans filtre dans la route : au départ, ta place est effacée et `titre.membre_id` passe à NULL ;
  - sans total (R7).
- `GET /api/moi/historique` → `Historique` (5.3) ; un compte seulement (un joueur provisoire reçoit `etape_incorrecte`). Tes réponses, de la plus récente à la plus ancienne, textes d'entrée compris (E6), une `LigneHistorique` chacune :
  - le jour du texte (`quand`) : « Jeudi 3 avril », le jour de jeu du texte (partie 3, partie 9 point 9), ou « Pour commencer · {date} » pour un texte d'entrée (E6). Cette date est celle de ton premier accord (le plus ancien `consentement.donne_le`), comme sur la fiche (2.9), et non celle de la réponse : les deux diffèrent si le défi s'est fini un autre jour ;
  - le titre du texte et ta position. Pas ta phrase du jour : l'écran 5.3 ne la montre pas (`docs/etape-6/mots-jeu-entier.md`, partie 4 : trois lignes par texte donneraient des pages de quatre textes au lieu de six ou sept), la fiche non plus ; elle se lit le jour même, sur En attendant (2.8). Retirée de `LigneHistorique` à l'intégration des lots 0 à 6, avant que la route soit servie : aucune fabrication installée ne la lisait, et rien ne s'envoie d'un avis que personne ne lit. C'est la seule exception à « le contrat ne fait que grandir » (partie 9, point 14) ;
  - « révélé vendredi à 18h », ou null si le texte n'est pas encore révélé ;
  - « Texte corrigé après ta réponse. » sous une réponse dont le texte est sorti des portraits (`corrige`, erratum de sorte `repondu`, règle 20) ;
  - par pages, dans l'application (D-112) ; le serveur rend toute la liste.

  Toucher une ligne ouvre la fiche du texte (`POST /api/fiche`, 2.9) : avant la révélation, le texte et ta réponse seulement. Le retour de la fiche ramène vers Moi : c'est le lot 3 qui l'écrit dans `public/ecrans/revelation.js`, à la demande du lot 6 (plan, partie A).

### 2.12 Réglages, droits, effacement : `GET /api/reglages`, `POST /api/message`, `GET /api/droits`, `POST /api/tout-effacer`, `POST /api/deconnexion`, `POST /api/reglages/pseudo`, `POST /api/reglages/mesures`, `GET /api/reglages/donnees`

*Construit au travail 2-9 (`src/serveur/routes/reglages.ts`, `src/serveur/revocation.ts`, `src/serveur/emporter.ts` ; `public/ecrans/reglages.js` ; migration 0010).*

- **Écrans** : l'onglet Moi de l'étape 2 (le pseudo, et l'entrée des Réglages ; depuis « Moi, réduit », le 23 décembre 2026, il ne se montre plus que si le serveur ne sert pas `GET /api/moi`, 2.11), 5.7, N6, N14, N15, « Changer de pseudo », « Emporter mes données », « Me déconnecter », l'écran d'arrêt « Elenchos s'arrête le … ».
- `GET /api/reglages` → `Reglages` (un compte ; un joueur provisoire reçoit `etape_incorrecte`) :
  - ton pseudo et ta voie (« Connexion : Apple », mots d'UX, sans marque de genre : D-011). Jamais l'adresse e-mail : elle n'est pas gardée ;
  - tes cercles, dans l'ordre d'entrée. « Quitter » (2.6) est servi depuis l'intégration 3 (lot 7, D-110) ;
  - le message de 18h, de notre côté ; `mesures.compter`, faux si tu as refusé qu'on compte tes gestes ; `finDuTest`, le dernier jour du jeu, écrit par le serveur (« Elenchos s'arrête le 31 mars. Ensuite, tout est effacé. », `REGLAGES.duree`), ou `null` sans `FIN_DU_TEST` : c'est le cas de la version publique (D-075) ;
  - `carteRefusee`, vrai si tu as vu la nouvelle carte d'accord sans l'accepter (la marque, 2.3) et que ton accord n'est pas à jour : la règle même qui retient tes messages, de 18h et d'arrivée (2.3, 2.7), à l'instant de la lecture. L'écran, à construire par Front-end, ne montre la ligne de la bascule du message que s'il est vrai ; il renvoie la marque chaque fois qu'il montre la carte, et la route le supporte (une seule marque, `{ note: true }` à chaque fois tant que l'accord n'est pas à jour ; ensuite, `introuvable`) ; il relit les Réglages après l'accord, sinon la ligne reste affichée. Absent, il se lit faux : un serveur plus ancien ne l'envoie pas, et ne retient aucun message (`DECISIONS-TECHNIQUES.md`, 6.4).
- `POST /api/message { actif }` : couper ou rallumer le message de 18h pour tous ses appareils (D-029). L'interrupteur des Réglages n'est allumé que si le message part vraiment (accord d'iOS donné, et rien de coupé) ; éteint, un toucher le rallume de notre côté, puis demande l'accord d'iOS s'il n'a jamais été demandé (le joueur a vu la révélation de son défi : D-005, condition 1). Si iOS a refusé, la phrase de N10 renvoie aux Réglages de l'iPhone.
- `GET /api/droits` → `Droits` : les blancs de « Qui, durée, droits » (N6), `responsable`, `prenom` et `contact`, réglés par le porteur chez l'hébergeur (`RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`), jamais écrits dans le dépôt. Sans session. **Erreur** : `indisponible` en ligne tant qu'ils ne sont pas tous réglés (en local, les crochets de l'annexe). Le texte de N6 est un mot fixe de l'application (`public/textes/reglages.js`) : la version publique de `docs/etape-6/sortie/juridique.md` (2.1), posée par UX (D-075) ; sa mise en forme d'UX est faite et relue (Cohérence, puis le Vérificateur) : la marque `A_ECRIRE` de `miseEnFormeUX` est levée le 21 décembre 2026 (la clé reste : le serveur exige un texte).
- `POST /api/tout-effacer` : **envoyé** `EnvoiToutEffacer` ; **reçu** `ToutEfface` (`efface`, `voie`, `revoque`).
  - **La feuille d'Apple, pour un compte Apple.** Au toucher sur « Tout effacer » (N14), l'application ouvre la feuille d'Apple (Face ID). Elle envoie le code d'autorisation qu'elle rend, ou `apple: null` si le joueur l'a fermée. Les autres comptes n'ouvrent pas la feuille.
  - **L'effacement d'abord** (P-33, P-38), immédiat et réel dans la base ; aucun message au cercle (D-045). Deux transactions, dans cet ordre : sous le module du jeu, au nom du joueur, l'accroche des départs de Deviner (`deviner.avantDepart`, 2-5 : la règle 4 sur les comptes de la semaine) puis le départ de toutes ses places ; sous le module du ménage, le joueur et tout ce qui porte son identifiant, et les cercles restés sans membre (`src/base/effacement.ts`). Le ménage n'a pas le droit d'écrire les comptes de la semaine : d'où les deux temps. Rejouées une fois si la seconde échoue (sans effet la seconde fois). Partent aussi ses abonnements au message et toutes ses sessions.
  - **La révocation ensuite** (`src/serveur/revocation.ts`) : le serveur échange le code chez Apple (`/auth/token`, avec un secret client ES256 signé par la clé « Se connecter avec Apple »), vérifie que l'identifiant Apple rendu est bien celui du compte effacé (son empreinte, lue avant l'effacement : on ne révoque jamais le lien d'un autre compte Apple ouvert sur l'iPhone), demande la révocation du jeton de rafraîchissement (`/auth/revoke`), puis ne garde rien. Si Apple ne répond pas, refuse, rend un autre compte, ou sans code, `revoque` est faux, et N14 dit comment retirer Elenchos soi-même. Un échec chez Apple ne bloque jamais l'effacement. Le journal ne dit que l'issue, et une raison d'une liste fermée.
  - **Pour Google**, le lien est coupé de notre côté seulement, comme D-061 l'avait arrêté pour le test : N14 dit comment le retirer chez Google. Aucun appel ne part chez Google.
  - **La règle 4 s'applique aux manches du jour** (J10) dans chacun de ses cercles :
    - une carte de l'effacé déjà servie mais pas encore révélée disparaît de la manche (elle ne compte ni juste ni fausse) ;
    - une carte où son visage était posé redevient vide, manche validée ou non, sans que la manche se rouvre ;
    - un titre de la semaine qu'il détenait disparaît avec son visage, et reste sous « un ancien membre » dans les titres passés, tant que ce cercle existe (D-121 point 2), sauf Le Pas de Côté, effacé (D-066, point 1).
  - **L'avis du cercle ne compte plus ses réponses** : il n'est jamais gardé, il se calcule à chaque lecture sur les membres présents (règle 10, partie 3).
  - **Accepté en session provisoire** (« Effacer mes réponses », 2.5) : le joueur provisoire, ses réponses et son score sont effacés comme ceux d'un compte (P-38) ; le lien reste servi, pour qu'il ne s'ouvre pas à un autre (P-29) ; `voie` vaut null.
  - L'application efface ensuite le jeton du trousseau et de sa mémoire (`oublierJeton`) ; « Fermer » mène à N1. Le titre de « C'est effacé. » reçoit la main. Dans le navigateur, « C'est effacé. » ne nomme pas l'iPhone : la ligne de l'icône, si elle est sur l'écran d'accueil, remplace « Tu peux aussi supprimer l'application de ton iPhone. », depuis chacune des entrées.
  - **Refusé faute de session** (`non_connecte` : la session avait pris fin avant le toucher, par exemple échue pendant que la confirmation restait ouverte). Le serveur refuse avant tout effacement, et c'est juste : un jeton mort ne prouve plus qui touche l'écran. L'application le dit sur l'écran de fin, dans la même forme que « C'est effacé. », avec le même « Fermer », qui mène à N1 ; jamais en silence sur l'accueil (avis de Juridique et d'UX, `docs/etape-6/rapports/tout-effacer-session-morte.md`). Les mots d'UX, mot pour mot, les mêmes sur l'iPhone et dans le navigateur (`public/textes/`) :
    - **« Tout effacer » d'un compte**, depuis ses trois entrées (les Réglages, le refus d'une nouvelle carte, l'écran d'arrêt ; `public/ecrans/reglages.js`, `toutEffacer`) : titre « Rien n'a été effacé. », phrase « La connexion à ton compte avait pris fin : touche « J'ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ». » (`REGLAGES.effacer.rienEfface`, `sessionFinie`). Sur un compte Apple, la feuille d'Apple a déjà demandé sa confirmation : l'écran dit quand même la vérité ;
    - **« Effacer mes réponses » d'un joueur provisoire**, depuis le refus de la carte (`public/ecrans/entree.js`), l'écran du compte et « Ce cercle est complet » (`public/ecrans/compte.js`, `effacerMesReponses`) : titre « Rien n'a été effacé. », phrase « Tes réponses s'effacent quand même d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. » (`COMPTE.effacer.rienEfface`, `effaceesQuandMeme`). Elle remplace « Ça n'a pas marché », qui revenait à chaque essai.
    - Le jeton part comme après tout `non_connecte` (`oublierJeton`, partie 6) ; sur la porte web, l'abonnement du navigateur et la marque du garde-fou aussi, sauf si le stockage range le jeton d'une autre session (C6, C7, D-109). Le titre reçoit la main. Les autres refus (le réseau, une erreur du serveur) gardent la confirmation et son avis.
  - **Le cas incertain : un envoi resté sans réponse, puis le refus faute de session** (revue de code de « Rien n'a été effacé », constat 1 ; mots d'UX, `docs/etape-6/rapports/tout-effacer-cas-incertain.md`). Le premier envoi a pu tout effacer, et fermer lui-même la session : sa réponse s'est perdue (le réseau, ou Apple lent : le serveur efface d'abord, puis attend la révocation, et l'application abandonne au bout de 15 secondes). Le refus qui suit ne prouve donc plus rien. L'application garde en mémoire, pour la session qui a envoyé, qu'un envoi est resté sans réponse ; si l'envoi suivant reçoit `non_connecte`, l'écran de fin n'affirme pas « Rien n'a été effacé. ». Il n'a que trois éléments : le titre, la phrase et « Fermer », vers N1 ; ni la révocation chez Apple, ni les copies, ni « supprimer l'application » ou « retirer l'icône », qui ferait perdre le moyen de vérifier. Les mêmes mots sur l'iPhone et dans le navigateur :
    - **un compte**, Apple ou Google, depuis ses trois entrées : titre « On ne sait pas si c'est effacé. », phrase « Pour le savoir, touche « J'ai déjà un compte » : si le jeu ne trouve aucun compte, tout est effacé ; sinon, touche de nouveau « Tout effacer ». » (`REGLAGES.effacer.incertainTitre`, `incertainPhrase`) ;
    - **un joueur provisoire**, depuis ses trois entrées : titre « C'est effacé, ou ça le sera. », phrase « Si ce n'est pas déjà fait, tes réponses s'effacent d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. » (`COMPTE.effacer.incertainTitre`, `incertainPhrase`).
  - **Jusqu'à « Fermer »** (constat 2, avis d'UX). « Rien n'a été effacé. » et le cas incertain restent jusqu'à « Fermer », même quand l'état est relu sans session (le retour au premier plan, le réseau revenu) : l'accueil sans un mot ressemblerait à « c'est fait ». Ils se montrent alors à la place de l'accueil (`public/ecrans.js`, `accueilOuRefus`) ; « Retrouver ton compte », ouvert par « Me connecter » d'un lien, passe devant. Seul « C'est effacé. » part au retour au premier plan : l'accueil dit vrai. **Une nouvelle session rangée** (une connexion, l'accord d'un défi, un compte créé : `app.js`, `changerJeton`, `rangerJeton`) emporte l'écran de fin, quel qu'il soit, et la mémoire de l'envoi resté sans réponse : il ne se montre jamais à un joueur reconnecté (constat 3). Une réponse revenue après une nouvelle session est celle de l'ancienne : rien n'en est montré, et le jeton de la nouvelle reste.
  - **Limite** : un redémarrage à froid (l'application relancée, la page rechargée) efface la mémoire de l'application, celle de l'envoi resté sans réponse comme l'écran de fin lui-même. Le joueur revient alors sur l'accueil ou dans le jeu, sans cet écran ; sur l'accueil, sans un mot.
- `POST /api/deconnexion` → `{ deconnecte: true }` : la session de cet appareil et son abonnement au message sont révoqués ; l'application efface le jeton du trousseau et de sa mémoire. Les Réglages demandent d'abord une confirmation (mots d'UX).
- **« Changer de pseudo »** : `POST /api/reglages/pseudo { pseudo }` → `{ pseudo }`, le pseudo tel qu'il est gardé (forme NFC, espaces resserrés). Il vaut pour tous ses cercles (P-03 a) ; la base le refuse s'il est pris dans l'un d'eux (E7 : sans majuscules, accents ni lettres qui imitent). Le rond ne change pas. **Erreurs** : `pseudo_pris`, `pseudo_invalide`, `etape_incorrecte` (joueur provisoire).
- **Refuser qu'on compte ses gestes** (droit d'opposition, promis par « Qui, durée, droits » ; D-066, point 3) : `POST /api/reglages/mesures { compter }` → `{ compter }`. La base garde le refus (`mesures_refusees`, une ligne tant qu'il dure) et n'ajoute plus rien aux totaux pour ce joueur, quel que soit le module qui écrit (migration 0003 ; testé). Ce qui était déjà compté reste : un total anonyme ne se décompte pas (P-23). **Erreur** : `etape_incorrecte` (joueur provisoire).
- **« Emporter mes données »** (droits d'accès et de portabilité, RGPD art. 15 et 20 ; P-36) : `GET /api/reglages/donnees` → `FichierDonnees` (`nom`, `contenu`), un fichier JSON lisible, aux clés en français, fait par le serveur sous la seule session du joueur, sans que personne d'autre n'ouvre la base (P-42). Il contient tout ce que la base garde sous son identifiant (compte, accords, cercles, réponses ouvertes, devinettes, titres, tempéraments, portrait recalculé, tensions déjà annoncées par la phrase de la semaine (`phrase_de_la_semaine` : `dimanche`, `tensions_deja_annoncees`, `tensions_annoncees_avant_ce_dimanche`, copiées telles quelles de `portrait_dimanche`, 2.9 ; Juridique, 24 décembre 2026, D-126 point 5 c), comptes de la semaine, liens envoyés, défi en cours, « déjà vu », réglages, appareils, envois du message, verrous de mesure : migration 0010). Jamais rien d'un autre joueur (ni réponse, ni pseudo, ni auteur d'une carte), aucun verdict avant 18h (P-26), aucune empreinte ni identifiant de la base. L'application le demande à l'ouverture de sa feuille, pour que le toucher sur « Préparer le fichier » ouvre tout de suite la feuille de partage. **Erreur** : `etape_incorrecte` (joueur provisoire).
- **L'écran d'arrêt « Elenchos s'arrête le … »** : `Etat.finDuTest`, « mercredi 31 mars », pour un compte, pendant le mois qui précède l'arrêt (du jour `FIN_DU_TEST` − 31 au dernier jour, heure de Paris, `JOURS_AVANT_LA_FIN` ; jamais sans ce réglage, D-075), tant que `POST /api/vu { objet: 'fin_du_test', cercle: null }` n'a pas été fait. L'écran vient après la révélation à ouvrir (E3), avant le reste ; il propose « Tout effacer dès maintenant » (N14) et « Compris ». La promesse de N6 et de D-077 (point 7), « au moins un mois avant », ne tient que si `FIN_DU_TEST` est posé au moins 31 jours avant la date : le serveur ne le vérifie pas, puisqu'un redémarrage pendant ce mois est normal.

### 2.13 Le message de 18h : `POST /api/abonnement`, le contenu, `POST /api/recu`

- **Écrans** : N10, 2.6, 3.1, 1.10.
- **L'accord d'iOS se demande au même moment qu'avant** : au compte à rebours (1.13, 2.5), après la révélation du défi, jamais avant, et seulement après un toucher sur « Recevoir le message de 18h » (N10). iOS donne alors un jeton d'appareil. Seule exception, à l'étape 1 et pour le seul compte du porteur : 2.17 (D-068, ratifié par D-069 ; ne sert plus pour la version publique, pas-à-pas 3.7).
- `POST /api/abonnement { jeton }` → `{ abonne: true }`. L'abonnement est lié à la session de cet appareil. **Erreurs** : `abonnement_invalide`, `indisponible`, `non_connecte`. Le refus d'iOS se voit dans le téléphone : aucun échange. La variante « iPhone trop ancien » de N10 disparaît : tout iPhone qui installe l'application reçoit les messages.
  - Le jeton d'appareil est de l'hexadécimal, 64 à 200 caractères (Apple prévient qu'il peut s'allonger) ; l'application l'envoie en minuscules, le serveur accepte aussi les majuscules et le garde en minuscules ; autre chose : `abonnement_invalide`. `indisponible` : la clé des messages n'est pas réglée chez l'hébergeur (`Etat.message.disponible` faux).
  - Un abonnement par session. L'application renvoie son jeton à chaque ouverture, si l'accord d'iOS est déjà donné (iOS peut le changer) : la route peut donc être rejouée sans créer de doublon. Le même jeton ne change rien ; un jeton nouveau remplace l'ancien sur la même ligne, sans effacer l'envoi du soir qui la verrouille (pas de second message le même soir).
- **Le contenu d'un message** est `MessageApns`, envoyé à Apple sans intermédiaire, signé par la clé du porteur (`DECISIONS-TECHNIQUES.md`, 1.13), au service de production, celui des fabrications TestFlight (vérifié) et de l'App Store. Il porte toujours `"mutable-content": 1` : sans lui, iOS ne lance pas l'extension, qui ne signale rien. Son sujet (`apns-topic`) est l'identifiant de l'application, `io.github.ppcrepin.elenchos` (partie 4).
  - **Le message de 18h** prend un des six textes de `MESSAGES_18H` (E1, D-014). La forme dit ce qui attend vraiment, tous cercles confondus : des cartes dans un de ses cercles, sinon le vote d'un texte auquel il a répondu, sinon la question du jour. Le dimanche, s'il y a des titres dans un de ses cercles, il ajoute « Ce soir, aussi : les titres de la semaine. ». Liste fermée : un texte nouveau ne part pas sans son test (P-05).
  - **Un soir sans texte** (D-197 point 4, D-198 points 1 à 3 ; modifie D-077 point 3, où rien ne partait), il prend un des cinq textes de `MESSAGES_18H_SANS_TEXTE`, une liste fermée à part, dans le même ordre : des cartes (« 18h. Qui avait dit quoi ? La révélation d’hier t’attend. »), sinon le vote (« 18h. Adopté ou rejeté ? La réponse t’attend. »), et le dimanche, les titres (ajoutés aux deux premiers, ou seuls : « 18h. Les titres de la semaine t’attendent. »). Aucun ne parle de la question d'aujourd'hui. **À qui rien ne se révèle, rien ne part**, sans verrou : l'abonnement n'est pas relu ce soir-là. Le joueur en pause suit la même règle (D-029 précisé) ; le jour vide ne compte pas dans sa pause. Chrome reçoit le même texte, par le même chemin (C8).
  - **Savoir si ce soir a un texte** : le serveur lit le calendrier au premier réveil du jour, puis à chaque réveil de 17h45 à 18h, et le relit à chaque réveil du créneau. La lecture du créneau qui échoue prend la dernière lecture réussie du jour ; sans elle, le soir est inconnu : rien ne part, aucun verrou n'est pris, le journal dit `soir inconnu` une fois, et le réveil suivant relit, jusqu'à 18h30. Un serveur redémarré relit la base, dont le calendrier est figé depuis l'annonce (2.8) : aucune table nouvelle.
  - **Ce qui attend le joueur, quand sa lecture échoue** : un soir ordinaire, la forme la plus neutre, vraie pour tous (« 18h. La question d’aujourd’hui t’attend. »), comme avant. Un soir sans texte, aucune forme n'est vraie pour tous : rien ne part pour lui, aucun verrou n'est pris, et le réveil suivant relit (D-198 point 2). Un soir sans texte, cette lecture se fait avant le verrou : « Emporter mes données » ne montre ainsi que les messages partis.
  - **L'annonce d'arrivée** prend un des deux textes de `MESSAGES_ARRIVEE`, sans le score. Le texte avec le score (D-011) reste à l'écran.
  - **Apple peut lire le contenu d'un message** dans une application, contrairement au message web (P-06 ne s'applique plus). Les six textes de 18h ne disent rien de personnel. L'annonce d'arrivée porte un pseudo, sans aucune opinion : c'est l'exception de P-05, couverte par D-043. **À relire par Juridique.**
  - **Un toucher ouvre l'application**, qui demande `GET /api/etat` ; `revelationAOuvrir` y mène à la révélation.
- **En pause, le message continue** (D-029), sans rien dire de l'absence ; un soir sans texte, il suit la règle de tous (ci-dessus). Coupé dans les Réglages, il ne part plus (2.12).
- **Un message par soir et par abonnement**, à 18h00, rattrapé jusqu'à 18h30, jamais deux fois (verrou en base, même avec deux serveurs) ; deux abonnements qui portent le même jeton d'appareil (deux comptes sur un même iPhone) ne font partir qu'un message. Apple le garde 30 minutes au plus, puis ne le livre plus.
- **À l'étape 1, sans jeu**, le texte qui part est « 18h. La question d'aujourd'hui t'attend. » : rien d'autre n'attend encore (ni cartes, ni vote, ni titres), et c'est la forme que E1 donne alors. L'étape 2 branche le vrai calcul de ce qui attend, sans rien changer d'autre (`src/serveur/planificateur.ts`).
  - **Ce qui attend chaque joueur est préparé avant 18h et seulement lu à 18h** (D-043 : rien ne se calcule à 18h pile). À l'étape 1, c'est une constante, sans base ni calcul : le code tient déjà la règle. À l'étape 2, ce sera une simple lecture de ce que la base aura noté au moment des gestes de la journée (une manche ouverte avec ses cartes, une réponse enregistrée, une semaine qui aura des titres). Cela ne peut pas se préparer hors de 15h–19h : un joueur qui ouvre Deviner à 17h change ce qui l'attend, et le message dit ce qui attend vraiment (E1). Les heures de D-043 interdisent les mises en ligne, pas les gestes des joueurs.
  - **Le bloc N10 de l'étape 1 suit ce texte** : « Chaque soir à 18h, un message : la question du jour t'attend. Pas de relance. Ton iPhone va te demander ton accord. » (`public/textes.js`). À l'étape 2, il revient à la formule de N10 : « Chaque soir à 18h, un message : la révélation t'attend. Pas de relance. » (`docs/etape-6/contenu-test.md`, annexe), suivie de « Ton iPhone va te demander ton accord. ».
- **Un jeton refusé par Apple** (application désinstallée, jeton périmé : réponse 410) est retiré. Un refus 400 (« BadDeviceToken ») ne retire rien : il peut venir d'un réglage du service d'Apple qui ne correspond pas à la fabrication, et retirer effacerait alors tous les abonnements d'un coup.
- **`POST /api/recu`** : envoyée par l'extension de l'application à la réception du message, sans session, avec le seul numéro d'envoi tiré au hasard ; réponse 204. L'extension l'envoie en `application/json`, sans cookie, sans origine ni `Elenchos-Fabrication`, et attend 20 secondes au plus. Elle n'envoie rien si `envoi` n'est pas un texte base64url de 64 caractères au plus (le serveur tire un UUID, 36 caractères), ni vers une adresse qui n'est pas en https (sauf `http://localhost`, dans le simulateur). L'heure de réception est celle du serveur. C'est la mesure « message reçu » (`produit.md` §8) : à l'envoi puis à la réception, le serveur ajoute 1 aux compteurs du jour `message_envoye` et `message_recu`, au nom du joueur de l'abonnement (pour exclure un refus). « Envoyé » se compte quand Apple accepte le message ; « reçu », une fois par envoi, pour le seul message de 18h, au jour de cet envoi. Un numéro inconnu, illisible ou déjà reçu ne change rien, et reçoit aussi 204. Les envois ne sont gardés en détail que 7 jours, puis seulement ces totaux (D-066, point 4). Si l'extension n'aboutit pas, on mesure seulement « ouvert depuis le message », par un geste ajouté alors au contrat, et on le dit au porteur.
- **L'alerte au porteur d'un jour sans ménage réussi** (D-125 point 2 ; D-126 point 8 ; lot 7, douzième tour ; `src/serveur/alerte.ts`) : ce jour-là, à partir de 9h et jusqu'à 17h30, un texte fixe, `MESSAGES_ALERTE` (`src/contrat.ts`), part une seule fois, aux appareils du seul compte que désigne le réglage `ALERTE_PORTEUR` (zéro compte ou deux : rien ne part). Il passe **hors des filtres du message de 18h** (message coupé, « sans cercle », carte d'accord refusée), vers l'iPhone et vers Chrome, avec 8 heures de vie au lieu de 30 minutes. Aucune ligne `envoi` : `POST /api/recu` n'y compte rien. L'essai du porteur (`node outils/alerte-porteur.ts --essai`, entre 18h30 et minuit : D-126 point 8 d, à confirmer par UX et Back-end) envoie le même texte aux mêmes appareils, sans poser la marque du jour. C'est un troisième message, pour le porteur seul : exception à l'unique message de 18h (§2) et au message d'arrivée (D-006 point 4) ; la liste fermée des textes (P-05, D-014) gagne ce seul texte. Aucun joueur ne reçoit un message de plus.

### 2.14 Les pages web et les navigations

Toutes sur le domaine, ou sur l'adresse gratuite de l'hébergeur avant lui. Toutes sans cookie, sans rien chargé d'ailleurs (P-09), avec `Referrer-Policy: no-referrer`.

| Navigation | Ce qu'elle fait |
|---|---|
| `GET /` | N1, page publique : ce qu'est le jeu, comment entrer (« Elenchos s'installe depuis l'App Store. Dans l'application, crée ton cercle, ou touche le lien d'invitation qu'un proche t'a envoyé. », D-075), le lien vers « Qui, durée, droits », la ligne de contact (`RESPONSABLE_CONTACT`) |
| `GET /confidentialite` | « Qui, durée, droits » (N6), publié comme politique de confidentialité, que demande Apple ; mêmes blancs que `GET /api/droits` |
| `GET /invitation` | La page d'invitation (2.2) : sur iPhone et sur iPad, les trois gestes (installer Elenchos depuis l'App Store, revenir, toucher le lien) ; sur Android ou un ordinateur, N2. Balises d'aperçu fixes, sans pseudo (1.1). `POST /api/compteur` ; jamais le jeton |
| `GET /.well-known/apple-app-site-association` | Le fichier d'association : il dit à iOS que `/invitation` s'ouvre dans l'application Elenchos |
| `POST /connexion/google/retour` | Le retour de Google, dans la feuille du système (2.5) ; répond par une redirection vers `elenchos://connexion#code=…` |
| `GET /preparer` | En mode préparation seulement (2.17) : la page où le porteur tire les trois clés du serveur. Hors de ce mode, introuvable |
| `GET /coupure`, `POST /coupure` | La coupure en un geste (partie 13) : la page du porteur, ouverte par le lien `/coupure#<jeton>`, et son seul échange. Jamais lue par l'application ni par la porte web |

**Construit à l'étape 2, travail 2-10** (`src/serveur/pages.ts`, les mots dans `public/textes/pages.js`, `pages/pages.css` et `pages/invitation.js`) :
- les pages sont faites une fois, au démarrage, avec les mots de l'application, typographiés de même : `public/textes/pages.js` pour N1, N2 et l'invitation ; `REGLAGES.n6` (`public/textes/reglages.js`, travail 2-9) pour N6, la seule version de ce texte ; leurs fichiers : `/pages/pages.css`, `/pages/invitation.js`, trois polices de l'application et leurs licences (`/polices/…`). `GET` et `HEAD` ; toute autre méthode ou adresse : 404 sans corps ;
- la règle de chargement : rien d'ailleurs, aucune image ; aucun script ni échange, sauf la page d'invitation (son script, et `POST /api/compteur` vers le serveur). Aucun cookie, `X-Robots-Tag: noindex` ;
- `/confidentialite`, en ligne, sans les trois blancs (`RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`) : 503, corps neutre, comme `GET /api/droits` répond `indisponible` ; le démarrage le dit au journal, par une ligne `reglages incomplets` qui nomme ceux qui manquent, jamais leur valeur (seconde revue de code, F3) ; en local, des blancs visibles (« [Prénom Nom] »…) ;
- la page d'invitation montre d'abord les trois gestes, et son script les garde sur un iPhone et sur un iPad (l'iPad joue en mode iPhone, D-077, point 2), et montre N2 sur un Android ou un ordinateur. Il ne lit jamais l'adresse de la page (le jeton après « # ») ; il envoie seulement `POST /api/compteur { sorte }`, sans cookie. Le bouton du premier geste mène à la page d'Elenchos dans l'App Store, réglage `LIEN_APP_STORE` (`https://apps.apple.com/app/id<numéro>`, connu dès que la fiche existe dans App Store Connect ; absent, pas de bouton : la phrase dit de chercher Elenchos dans l'App Store, et le démarrage le signale par son nom). Avec ce réglage, la page porte aussi la balise `apple-itunes-app`, par laquelle Safari propose l'application (D-075, 21 décembre 2026 ; `LIEN_TESTFLIGHT` n'est plus lu) ;
- `POST /api/compteur` (`routes/web.ts`) ajoute 1 au compteur du jour de jeu de sa sorte ; avec une session, la base écarte qui a refusé qu'on compte ses gestes, et le joueur d'un cercle de démonstration.

### 2.15 Les mesures

Les mesures portent sur des gestes, jamais sur ce que les joueurs répondent (D-041, P-39). Ce sont des totaux, que le porteur lit seul (D-052, P-21). Trois règles de D-066 :
- **compter au moment du geste**, en totaux par jour sans personne, plutôt que garder sous le joueur une colonne qui ne sert qu'à une mesure (point 4 ; `SORTES_COMPTEUR_SERVEUR`) ;
- **des joueurs distincts** : le seuil d'un total des mesures compte les joueurs qui y ont apporté, pas les apports ; un joueur qui apporte trente fois compte pour un (point 4 ; tenu par la base, migration 0003) ;
- **le refus** : un joueur qui a refusé qu'on compte ses gestes n'entre dans aucun total (point 3 ; 2.12).

Et une règle de seuil pour ce qui est compté sans personne (arbitrage de l'équipe, 16 octobre 2026 ; Cohérence, sur la promesse de N6 : « jamais un total qui porte sur moins de dix gestes ») :
- **les compteurs par jour et l'histogramme de la durée de la raison** ne portent ni personne, ni nombre de joueurs : on ne peut pas y compter des joueurs distincts. La base ne les montre au module des mesures qu'au-dessus d'un seuil d'apports égal à dix fois ce qu'un même joueur peut y apporter au plus : **10** pour un compteur par jour (un apport par joueur et par jour), **30** pour `cercle_pendant_deviner` (une fois par manche, trois cercles au plus), **70** pour une tranche de l'histogramme de la semaine (une réponse par jour). Une ligne sous son seuil n'apparaît pas du tout (vues `mesure_compteurs` et `mesure_histogramme`, migration 0003). Le rapport des totaux ne peut donc pas montrer moins, puisqu'il ne lit que ces vues.
- Ce que la règle ne tient pas tout à fait, dit franchement : un joueur à deux iPhone apporte deux « message envoyé » par soir ; un refus après 18h se compte à chaque essai (à compter une fois par joueur et par texte à l'étape 2, quand `POST /api/repondre` sera construit) ; les compteurs de la page d'invitation (`android`, `ordinateur`, `iphone_sans_application`) et de l'application ouverte sur un Mac (`ipad`) comptent des visites, sans joueur du tout. Pendant le test, avec 20 à 30 joueurs, l'histogramme restera presque toujours sous son seuil.

- **Envoyées par l'application**, listes fermées, sans position, ni raison, ni tension :
  - `POST /api/geste { geste: 'cercle_pendant_deviner' }`, quand Le Cercle ou l'écran d'un proche s'ouvre pendant une manche pas encore validée (« Qui regarde Le Cercle pour deviner », `produit.md` §8). Le serveur vérifie qu'une manche est bien ouverte, et ajoute 1 au compteur du jour `cercle_pendant_deviner`, une fois par manche (le verrou `manche.cercle_regarde`) ;
  - `POST /api/duree-raison { secondes }`, à la validation de 2.4. Rangée aussitôt dans l'histogramme de la semaine, jamais sous l'identifiant du joueur, ni par texte (P-40) ;
  - `POST /api/compteur { sorte }`, sans session, depuis la page d'invitation ou l'application ouverte sur un Mac : `android`, `ordinateur`, `ipad` (l'application ouverte sur un Mac, qui y montre N2 : le nom de la sorte est resté celui d'avant ; sur un iPad, l'application se joue et ne compte rien), `iphone_sans_application` (la page d'invitation sur un iPhone ou un iPad, D-077, point 2). Ce dernier dit combien d'invités arrivent sans l'application, pour savoir combien vont au bout des gestes d'installation.
- **Tirées de la base par le serveur**, sans geste de plus. Celles marquées « proposé » viennent de `contenu-test.md` (partie 5, « Ce que le test mesure »), dont le périmètre est remplacé par D-062 : ce sont des mesures sur des gestes (usage 3), à ajouter à `produit.md` (section 8) ; les autres y sont déjà.
  - le retour à 7, 14 et 21 jours (proposé), et la part qui répond au moins cinq jours sur sept ;
  - les manches où un visage est posé (proposé), et la justesse comparée au hasard ;
  - le message reçu (compteurs du jour), et « a joué avant 18h le lendemain » (à tirer des envois avant leur effacement, à 7 jours) ;
  - la révélation ouverte le soir même (proposé ; compteurs du jour) ;
  - les invitations envoyées, et les cercles qui atteignent trois membres, en 7 jours (le délai est proposé) ;
  - l'entrée finie puis le compte créé, et la voie choisie ;
  - la première séance d'un invité, du lien au compte ;
  - la part des Mystère qui vont à un nouveau venu, les cercles encore actifs à deux mois ;
  - la part de « aucune » et les trois comptes de mi-bêta : **pas calculés tant que les joueurs sont peu nombreux (D-075)** (D-066, point 2 : avec 20 à 30 joueurs, le seuil de 30 n'est jamais atteint ; suspend D-027 et D-052, point 2, pour le test). Le serveur n'écrit ni `compte_aucune` ni ces sortes de `total_mesure` : un réglage du serveur, figé à faux (`COMPTES_DE_REGLAGE`, `src/base/totaux.ts`).
- **Comptées par le serveur**, au moment du geste, sans rien garder de la personne (`SORTES_COMPTEUR_SERVEUR`) : les réponses refusées après 18h et celles acceptées en retard ; la révélation ouverte, et ouverte le soir même ; Le Cercle regardé pendant Deviner ; le message envoyé, et reçu.
- Le rapport des totaux est un outil du porteur, hors de ce contrat (P-21).
- **Disparaissent** avec l'icône : le geste `ouverture_icone`, le compteur `hors_safari` et la mesure du geste d'ajout (`produit.md` §8).

### 2.16 Le relecteur d'Apple : un cercle inventé

Apple relit l'application avant les testeurs extérieurs, et demande un accès qui ne s'arrête pas (règle 2.1). Le relecteur ne doit jamais entrer dans un vrai cercle : il y verrait les opinions des amis du porteur (Juridique).

- **Le lien de relecture** est fabriqué par un outil du serveur, geste du porteur. Il sert plusieurs fois (plusieurs relecteurs, plusieurs relectures) et vaut 30 jours.
- **Chaque ouverture du lien crée un cercle de démonstration neuf**, aux quatre membres inventés, sans compte, aux pseudos et réponses d'entrée inventés ; le relecteur y entre seul, invité par l'un d'eux. **Deux relecteurs ne partagent jamais un cercle** : ils ne se voient pas (`donnees.md`, P-19 a ; arbitrage de l'équipe du 16 octobre 2026, qui retient cette version, plus sûre, au lieu d'un seul cercle partagé). Le cercle naît quand un lien ordinaire se lierait, à la première réponse enregistrée : ouvrir un lien n'écrit rien (P-29).
- **Aucune invitation ne part d'un cercle de démonstration** (P-19 a) : `POST /api/inviter` sur un cercle marqué répond `introuvable`, comme un cercle inconnu. Ce que l'écran Inviter montre alors au relecteur est à écrire avec UX à l'étape 2 (partie 9, point 3) : le message neutre de la partie 6 pourrait passer, aux yeux d'Apple, pour une panne.
- Chaque jour, un module du serveur fait répondre les membres inventés au texte du jour, par un tirage fixe, et seulement dans ces cercles. Ce module ne touche que les cercles marqués « démonstration ». La marque ne se pose que par l'outil et par ce lien, jamais par une autre route.
- C'est une **exception à D-006 (arbitrage 3 : un lien à usage unique, le lien réutilisable écarté) et à P-29 (une personne, une fois)**, arbitrée par l'équipe et bornée : le lien n'ouvre qu'un cercle de démonstration neuf, aux membres et réponses inventés ; aucune donnée réelle n'en sort (D-065, point 3).
- Le relecteur suit le vrai parcours : carte, trois textes, défi, compte avec Apple, journée. Il n'a besoin ni de code fixe ni d'e-mail : la voie Apple n'attend pas le domaine.
- **Après la relecture**, le porteur efface son compte avec l'outil (ou le relecteur touche « Tout effacer ») ; son cercle de démonstration part avec lui. Les cercles de démonstration n'entrent dans aucune mesure.
- Ce qu'il faut écrire dans le formulaire d'Apple (notes de relecture) : `docs/etape-6/sortie/juridique.md`, partie 5, où le porteur colle le lien de relecture (D-075). Si d'autres testeurs passent un jour par TestFlight, leurs consignes demandent de ne jamais envoyer de capture qui montre des réponses (`testflight-juridique.md`, 1.4).

**Construit à l'étape 2, travail 2-10** (migration 0009 ; `src/serveur/demonstration.ts` ; `outils/lien-relecture.ts`) :
- le lien de relecture est une sorte de lien, `relecture`, sans cercle ni invitant, que la base ne lie jamais (il resert). `POST /api/lien` le rend `ouvert` (mode `invite`, invitant : le visage de Camille, sous un numéro sans sens), `expire` à son échéance ; à un compte déjà membre d'un cercle de démonstration, `deja_membre` de ce cercle ; à tout autre compte, `inconnu` (l'arbitrage B, le porteur dans un cercle de démonstration, n'est pas ratifié) ;
- à la première réponse du joueur provisoire qui a accepté la carte avec ce lien, le cercle naît : quatre membres inventés (Camille, Sacha, Alex, Morgan ; noms proposés, à relire par UX), arrivés à l'ouverture du texte de la veille, avec leurs réponses d'entrée, au texte de la veille et au texte du jour (arbitrage A, `plan-etape2.md`, 2-10, appliqué en attendant sa ratification) ; et un lien ordinaire de Camille, déjà lié au joueur. La suite est celle de tout invité ;
- chaque matin, dans le créneau du ménage, les membres inventés répondent au texte du jour, par un tirage fixe tiré du numéro du cercle (`matinDeLaDemonstration`). Ils ne devinent pas. Les textes sont ceux du calendrier du serveur, quel qu'il soit : quels textes le relecteur joue avant les amis se règle par le lot et `PREMIER_JOUR`, jamais ici (point ouvert, `plan-etape2.md`, partie 11) ;
- le compte du relecteur part avec l'outil (`--effacer`) ou au plus 30 jours après la naissance de son premier cercle de démonstration (le module du matin) ; son cercle et ses membres inventés partent avec la dernière vraie personne, quel que soit son départ (« Tout effacer », « Effacer mes réponses », « Quitter », le joueur provisoire à 7 jours) ;
- s'il quitte ce cercle (« Quitter »), le cercle et ses membres inventés partent aussitôt, mais son compte reste, avec ses réponses : une marque posée à la naissance de son cercle, sur le joueur provisoire qui l'a fait naître, le retrouve encore, et l'outil comme le module du matin l'effacent quand même, qu'il ait ensuite créé son propre cercle ou rejoint un autre ; ses gestes restent hors des totaux (migration 0022, `demonstration_relecteur`, corrigé le 25 décembre 2026). Seul un joueur provisoire est marqué : un compte qui existait n'est jamais marqué, même déconnecté, puis fondu (le porteur qui essaie le lien) ;
- la fusion d'un joueur provisoire dans un compte existant ne passe jamais le lien d'un cercle de démonstration : un compte déjà ouvert n'y entre pas, même déconnecté.

### 2.17 Ce que le serveur sert à l'étape 1

*Étape 1, travail D (16 octobre 2026) : le serveur de « la première application presque vide » (plan de D-064). Il prouve la chaîne d'Apple sur l'iPhone du porteur : la connexion, l'abonnement, le message de 18h, sa réception, la mise à jour requise. Le code : `jeu/src/serveur/` ; le démarrage chez l'hébergeur : `jeu/Procfile`. Sur l'iPhone du porteur dès l'étape 1 (D-069, point 2). Le compte du porteur (D-068) est ratifié par D-069 et ne sert plus pour la version publique (pas-à-pas 3.7). Aucune dépense n'est engagée d'ici là (D-063).*

| Route | Ce qu'elle fait à l'étape 1 |
|---|---|
| `GET /api/etat` | Sans session : `dehors`. Un compte sans cercle : `nommer_cercle` (`premierCercle` vrai : « Quitter » n'existe pas encore). Un compte dans un cercle : `jeu`. Un joueur provisoire : `entree` ou `entree_finie` (avant sa première réponse, son lien n'est pas encore lié : étape 2, partie 9 ; `introuvable` d'ici là, et aucun joueur provisoire ne peut exister à l'étape 1). Partout : `revelationAOuvrir` faux, `annonces` vide, `defi` null (ils viennent avec le jeu) ; `voies` : Apple selon son réglage, Google et e-mail faux ; `message.disponible` selon la clé des messages. Prolonge la session (1.5, 1.7). |
| `POST /api/connexion/debut`, `POST /api/connexion/apple` | La voie Apple (2.5), la reconnexion depuis N1, le compte d'un créateur, et le compte du porteur (`COMPTE_PORTEUR`, 2.5 ; D-068). La voie Google répond `indisponible`. |
| `POST /api/abonnement` | 2.13. |
| `POST /api/message` | Couper ou rallumer le message (2.12). |
| `POST /api/deconnexion` | 2.12. |
| `POST /api/recu` | 2.13. |

Toutes les autres routes répondent `introuvable` (partie 6). Parmi elles, `POST /api/compteur`, que l'application envoie déjà à chaque ouverture sur un Mac (2.1) : ces ouvertures ne sont pas comptées avant l'étape 2. Le serveur envoie aussi le message de 18h (2.13) et fait le ménage quotidien (partie 3), sans route.

**Le mode préparation**, avant la première vraie mise en route : si les trois clés du serveur (`SECRET_SESSION`, `CLE_REPONSES`, `CLE_IDENTITES`) manquent toutes et que rien d'autre n'empêche de démarrer, le serveur ne sert que `GET /preparer` et ses deux fichiers, la page où le porteur les tire dans son navigateur, sans rien envoyer ; il ne touche pas à la base, n'envoie aucun message, ne fait aucun ménage, et toute autre adresse répond 503 avec un corps neutre, hors de l'enveloppe (l'application y voit N18, « Elenchos ne répond pas. Réessaie dans un moment. »). Une ou deux clés seulement, une clé illisible ou deux clés égales : le serveur refuse de démarrer (`src/serveur/preparation.ts` ; `DECISIONS-TECHNIQUES.md`, 1.17).

**Le témoin des clés** (migration 0005, `src/base/temoin.ts`) : au premier démarrage normal, le serveur range en base une empreinte à sens unique de `CLE_REPONSES` et une de `CLE_IDENTITES`, qui ne permet pas de retrouver la clé. À chaque démarrage suivant, il les recalcule : si l'une ne correspond plus, il refuse de démarrer, et le journal dit seulement `cles changees`, avec le nom de la clé en cause, jamais une valeur. Ainsi, des clés retirées par erreur puis tirées de nouveau sur `/preparer` ne rendent jamais les réponses illisibles ni les comptes introuvables en silence : le serveur s'arrête, et le porteur remet les clés de son gestionnaire. `SECRET_SESSION` n'a pas de témoin : le changer déconnecte tout le monde, sans rien perdre (`DECISIONS-TECHNIQUES.md`, 1.7).

L'application de l'étape 1 (travail E, `jeu/public/`) n'appelle que `GET /api/etat`, `POST /api/connexion/debut`, `POST /api/connexion/apple`, `POST /api/abonnement` et `POST /api/compteur` ; l'extension, `POST /api/recu`.

**L'accord pour le message de 18h, à l'étape 1 seulement** (D-068, relevé par Cohérence) : le bloc N10 s'affiche sur l'écran provisoire dès la connexion du porteur, sans révélation préalable, et l'accord d'iOS n'est demandé qu'après un toucher sur « Recevoir le message de 18h ». C'est une **exception à `docs/produit.md` §5 et à D-005, condition 1** (« jamais avant la première révélation »), limitée à ce compte et à ce test. Dès l'étape 2, N10 revient à sa place : au compte à rebours, après la révélation du défi (2.13). **L'exception a pris fin au travail 2-9** : l'écran provisoire ne montre plus le bloc (`public/ecrans/socle.js`) ; le message se coupe ou se rallume dans les Réglages (2.12).

## 3. Avant et après 18h : l'heure du serveur

**Le jour de jeu** va de 18h à 18h, heure de Paris. Il porte le nom du jour où il finit : le « jour de jeu du jeudi » commence le mercredi à 18h et finit le jeudi à 18h (`regles.md`, section 2). Pendant ce jour de jeu, on devine les réponses au texte du mercredi et on répond au texte du jeudi. Le moteur numérote les jours de la même façon (`Jour`, `src/regles/types.ts` et `heure.ts`). Pour le texte du jour de jeu d, par exemple le texte du jeudi :
- il s'ouvre à 18h le jour civil d − 1 (mercredi) et se ferme à 18h le jour d (jeudi), ou à 18h10 pour une réponse en retard (R10) ;
- il se devine pendant le jour de jeu d + 1 et se révèle à sa fin, à 18h le jour d + 1 (vendredi ; lecture A, D-010).

Autrement dit, le texte qui s'ouvre à 18h le jour civil d est le texte du jour de jeu d + 1. L'historique écrit ce nom, comme la maquette validée 5.3 : « Jeudi 3 avril · … » puis « révélé vendredi à 18h ».

Ce qu'on voit « avant 18h » ou « après 18h » n'est donc qu'une question de jour de jeu, que seul le serveur connaît.

**Ce que reçoit l'application.** Chaque réponse porte `horloge` : l'heure du serveur (`instant`), le prochain 18h (`bascule`) et la `vitesse` (1 en ligne).

**Le compte à rebours.** L'application calcule le temps restant ainsi : `(bascule − instant) / vitesse`, moins le temps écoulé depuis la réception de la réponse, mesuré par l'horloge monotone (`performance.now()`). Elle ne lit jamais l'heure du téléphone pour le jeu (R10) : un téléphone mal réglé ou à l'étranger voit le même 18h que les autres.

**À zéro, l'application redemande.** Quand le compte à rebours arrive à zéro, et chaque fois qu'elle revient au premier plan, l'application appelle `GET /api/etat`. Elle ne change jamais d'elle-même ce qu'elle montre : c'est la nouvelle réponse qui dit que la révélation est là.

**Une demande à cheval sur 18h.** Le serveur juge l'heure à l'arrivée de la demande. Les tests rejouent 17:59:59 contre 18:00:00, puis 18:09:59 contre 18:10:00 (`regles.md`, journée J5).
- Un geste de Deviner reçu à 18:00:00 reçoit `manche_fermee` ; la manche se ferme telle qu'elle est, le brouillon compte (règle 10).
- Une réponse reçue à 18:00:00 est acceptée si l'écran Répondre de ce texte s'était affiché avant 18:00:00, jusqu'à 18:09:59 ; sinon, `texte_ferme`.

**Rien ne se calcule à 18h pile** (D-043). À 18h, le serveur ne fait que comparer l'heure et envoyer le message.
- **Les cartes** : chaque carte est jugée au moment du geste. Les cartes se tirent à l'ouverture de Deviner, parmi les réponses enregistrées avant 18h00 : une réponse en retard n'est jamais servie (règle 6).
- **L'avis du cercle n'est jamais gardé en base** : le serveur le calcule à chaque lecture de la révélation. Il part des réponses déchiffrées des membres actuels du cercle qui en étaient déjà membres à la fermeture du texte, à 18h00, réponses en retard comprises (règle 10). C'est le critère de la règle 8 pour les cartes et les visages : un texte se répond, se devine et se révèle entre les mêmes personnes. Un membre arrivé après la fermeture n'y entre donc pas, même s'il a répondu au texte dans un autre de ses cercles. Exemple : Hugo répond au texte dans « Famille », puis entre dans « Amis » avant la révélation ; sa réponse compte dans l'avis de « Famille », pas dans celui d'« Amis ». De même, un membre parti puis revenu entre comme un nouveau membre (règle 4) : ses réponses d'avant ne reviennent pas. Une arrivée ne change donc jamais l'avis d'un texte déjà fermé ; seul un départ peut encore le changer (règle 4). Arbitrage de l'équipe (D-062, point 5), qui précise « les membres actuels » de la règle 10. Dix réponses au plus : le calcul est immédiat, et il n'existe aucune donnée dérivée de plus à protéger ni à recalculer. Tests à écrire : le cas de Hugo ; un membre parti puis revenu avant la révélation.
- **La pause** se juge à 18h, sur les 7 derniers textes ; une réponse, même en retard, en sort. **Le sommeil** se juge à 18h, sur les membres hors pause ; le cercle se réveille au 18h suivant (règle 5).
- **Les titres, la surprise et les badges du dimanche** se calculent à la première lecture après 18h, avec un départage gardé (R6). **Les tempéraments** se calculent le dimanche, sur les réponses déjà révélées (lecture confirmée par Game design, partie 8). **Le Pas de Côté** se juge sur le curseur tel qu'il était juste avant la réponse, et s'annonce à la révélation de ce texte (règle 14).

**Un départ ou un effacement avant 18h** retire la carte du partant des manches ouvertes ou validées (elle ne compte ni juste ni fausse) et vide la carte où son visage était posé, avec la marque « vidée par un départ », qui ne compte pas contre Le Sans-Faute (règle 4, J10). C'est la base qui vide ces cartes, dans la transaction du départ, pas à 18h, « pourquoi » et verdict compris (`carte.videe_par_depart`, déclencheur `membre_avant_depart`, migration 0002 ; testé avant et après 18h). Ses réponses sortent d'elles-mêmes de l'avis du cercle, calculé à la lecture. Test à écrire à l'étape 2 : le traceur d'un joueur parti à 17h n'apparaît dans aucune révélation de ce cercle à 18h.

**Un départ après 18h** ne rouvre rien (D-067) : la carte d'une manche close où son visage était posé garde son verdict, écrit au geste, et son point ; elle ne perd que le visage. Un « jumeau » y devient « juste » (et « jumeau et raison », « juste et raison ») : la règle 11 les compte pareil partout, et sous un visage vide il dirait qu'un ancien membre avait donné la même réponse que l'auteur. C'est la base qui le fait, dans la transaction du départ (`membre_avant_depart` ; testé). Le hasard de la manche reste celui calculé avant le départ. **À la révélation et à « Revoir la révélation », cette carte ne montre plus le pari** : ni pseudo, ni « un ancien membre », ni « … avait répondu la même chose. » ; seulement son verdict et « C'était {auteur}. » (D-067 ; à tenir par le serveur à l'étape 2). Dans les deux cas, avant ou après 18h, ses badges Le Pas de Côté s'effacent (D-066, point 1), ce qu'il avait « déjà vu » dans ce cercle aussi, et le lien qui l'y avait fait entrer ne le désigne plus (2.6).

**Un texte corrigé** (règle 20) : le retrait des portraits, ou le recalcul d'une étiquette, se fait hors de 15h–19h et jamais le dimanche, comme une mise en ligne. Il peut être relancé sans changer le résultat. Une correction compte à partir du jour de jeu de son import ; un calcul daté lit le texte tel qu'il était ce jour-là (la table des versions des textes, `texte_version` ; `texteAu`, src/serveur/badges.ts).

**Les changements d'heure** ne regardent que le serveur. Une seule source les calcule : le moteur (`src/regles/heure.ts`, règle européenne), que l'horloge du serveur appelle (`src/serveur/horloge.ts`). La base place 18h avec la même convention (`fin_du_jour_de_jeu`, migration 0002). Les tests couvrent le 25 octobre 2026 et le 28 mars 2027, et comparent chaque heure de 2026 à 2028 à la base de fuseaux de Node, et chaque 18h de ces trois ans à celui de la base.

## 4. L'application : session, connexion, version (Front-end et Back-end)

*Cette partie remplace « Le code de passage vers l'icône » de la version de test : il n'y a plus d'icône à relier à Safari, et le code de passage disparaît avec elle.*

**La coquille.** L'application est une coquille Capacitor qui contient l'interface : les mêmes modules JavaScript, sans cadriciel, lus tels quels (`DECISIONS-TECHNIQUES.md`, 1.2). Elle ne charge rien depuis le serveur, sinon des données JSON. Elle s'ouvre même sans réseau. Quelques petits morceaux écrits en Swift font ce que le web ne peut pas faire :
- le trousseau ;
- la feuille d'Apple ;
- la feuille du système pour Google ;
- le message de 18h ;
- l'extension qui signale la réception ;
- la lecture du numéro de fabrication et du type d'appareil.

**L'identifiant de l'application** est `io.github.ppcrepin.elenchos` (l'extension : `io.github.ppcrepin.elenchos.reception`). C'est l'application visée par le jeton d'Apple et le sujet des messages (réglage `APPLE_ID_APPLICATION` du serveur). **Il ne pourra plus changer après le premier envoi à Apple** (`DECISIONS-TECHNIQUES.md`, 1.7).

**Pourquoi un jeton et non un cookie.** Dans l'application, la page et le serveur n'ont pas la même adresse. iOS y bloque les cookies d'un autre site, par défaut depuis iOS 14 (vérifié le 16 octobre 2026, documentation de Capacitor 8). Un jeton dans le trousseau tient P-11 (le téléphone ne garde que lui) et P-41 (il s'arrête à la déconnexion, puisque la base le connaît). Le trousseau n'est lisible que par l'application, et pas par la page d'un autre site. Limite d'iOS : il survit à la désinstallation de l'application, qui retrouve donc sa session si on la réinstalle (`DECISIONS-TECHNIQUES.md`, 1.8).

**Les adresses reçues par l'application.** Deux seulement :
- le lien universel `https://…/invitation#lien=…` ;
- le retour de Google `elenchos://connexion#code=…`, que la feuille du système rend à la seule application qui l'a ouverte.

Toute autre adresse est ignorée. L'application ne garde ni l'une ni l'autre.

**La version.** Le numéro de version reste « 1.0 » pendant tout le test ; seul le numéro de fabrication monte, à chaque fabrication. Le serveur le lit dans `Elenchos-Fabrication` et annonce `fabricationMinimale` (1.7). Le numéro de fabrication est celui de l'exécution du workflow de fabrication (1, 2, 3…) ; le simulateur envoie 1. Une fabrication ne part ni à partir de 14h, ni le dimanche, et ne se fait que depuis la branche `mise-en-ligne`, après le feu vert du porteur la veille (D-043, D-054 ; `DECISIONS-TECHNIQUES.md`, 1.15). Qu'elle ne soit jamais proposée aux testeurs de 15h à 19h n'est tenu qu'au moment de l'envoi : si Apple la propose d'office dès qu'il l'a traitée, ce peut être après 15h. Sans risque à l'étape 1, où le porteur est le seul testeur ; à régler avant les amis (1.15).

**Ce qui disparaît avec l'icône** (plan de D-064, `docs/etape-6/plan-jeu-entier.md`) :
- le code de passage, `POST /api/passage` et `POST /api/passage/echanger`, et l'erreur `passage_refuse` ;
- les écrans N3, N8, N9 et N11 ;
- le geste `ouverture_icone` et le compteur `hors_safari` ;
- le manifeste, le service de réception web et le chiffrement du message web ;
- le rechargement sur changement de `version`, remplacé par la version minimale ;
- le plancher d'iOS 16.4, remplacé par celui de Capacitor : iOS 15 (Capacitor 8, vérifié le 16 octobre 2026 ; le projet iOS le fixe).

## 5. Le développement local : connexion d'essai, horloge accélérée, proches simulés

**Le principe** : deux réglages dangereux, qui n'existent qu'en local, refusés en ligne de trois façons, comme `IGNORER_HORAIRES` du test de 18h :
1. le serveur **refuse de démarrer** si l'un d'eux est présent dans un environnement protégé (hébergeur, GitHub : les marqueurs de `garde-horaires.ts`) ;
2. les routes `/dev/` ne sont **montées qu'en local** ; en ligne, elles répondent `introuvable`, comme une adresse qui n'existe pas ;
3. un **test** le vérifie dans la configuration en ligne.

**La connexion d'essai par code** (`POST /dev/connexion { code }`) rend le jeton d'un joueur inventé de la base locale. Elle sert aux tests de bout en bout (quatre joueurs dans Chromium, la page embarquée servie en local) et aux captures. Le porteur se connecte avec ses propres comptes (D-059, point 1).

**L'horloge accélérée** (`POST /dev/horloge`). À la vitesse 168, une semaine de jeu passe en une heure. `POST /dev/horloge` saute à `bascule`, à `dix_secondes_avant` ou au prochain `dimanche_bascule`. En local, aucun message ne part vers Apple. Le serveur déclare l'heure de son horloge à la base dans chaque transaction (`elenchos.instant`) : « rien avant 18h » et les départs, que la base juge aussi, suivent l'horloge accélérée.

**L'adresse du serveur dans l'application** est fixée à la fabrication, depuis une seule source : `jeu/ios/adresse-serveur.txt` (une ligne `https://hôte` ; `DECISIONS-TECHNIQUES.md`, 1.17). Une fabrication pour TestFlight ne connaît que l'adresse en ligne :
- `ios/App/fixer-adresse.sh` la recopie dans la page embarquée (la règle de chargement et la balise `elenchos-serveur`), et refuse une adresse qui n'est pas `https://hôte` ; pour le simulateur seulement, `http://localhost:port` est aussi permis, pour son faux serveur ;
- `app-testflight.yml` refuse de partir si le fichier est vide ou mal écrit, et vérifie dans l'application fabriquée que la même adresse est dans la page et dans l'extension ;
- le contrôle du code vérifie que la page porte sa marque exactement deux fois, et qu'aucune adresse n'est écrite en dur dans l'interface.

**Les proches simulés** : un outil remplit la base locale de joueurs inventés (adresses au domaine réservé `exemple.invalid`) qui répondent et devinent, pour jouer seul trois mois accélérés (étape 3, « un cercle vieux de trois mois »). Il refuse de tourner en ligne (P-19). Le module du cercle de démonstration (2.16) est un autre module, limité aux cercles marqués « démonstration ».

## 6. Les erreurs

| Code | Statut | Quand | Ce que fait l'application |
|---|---|---|---|
| `requete_invalide` | 400 | corps illisible, champ en trop, valeur hors liste | message neutre « Ça n'a pas marché » ; c'est un défaut du code |
| `non_connecte` | 401 | route qui demande une session ; jeton absent, inconnu ou échu | efface le jeton du trousseau s'il est refusé (sur la porte web, seulement s'il est encore rangé : C6), puis `GET /api/etat` et l'écran qui convient. Sur `POST /api/tout-effacer` (« Tout effacer », « Effacer mes réponses »), rien n'est relu avant « Fermer » : l'écran de fin dit « Rien n'a été effacé. » et ce qu'il reste à faire, ou, après un envoi resté sans réponse, qu'on ne sait pas ; il reste jusqu'à « Fermer », qui mène à N1 (2.12) |
| `origine_refusee` | 403 | demande d'un navigateur venue d'ailleurs | message neutre |
| `introuvable` | 404 | route inconnue ; route `/dev/` en ligne ; route du contrat pas encore construite (et branche d'une route qui attend l'étape suivante) ; cercle, membre ou texte que le joueur ne connaît pas | message neutre |
| `mise_a_jour_requise` | 426 | fabrication sous `fabricationMinimale` | l'écran de mise à jour |
| `etape_incorrecte`, `accord_perime` | 409 | la demande ne correspond plus à l'étape du joueur (deux appareils, retour arrière) | `GET /api/etat`, puis l'écran qui convient |
| `accord_requis` | 409 | réponse sans accord, ou nouvelle version de la carte | la carte (`GET /api/accord`) |
| `texte_ferme`, `manche_fermee` | 409 | 18h (ou 18h10) est passé | le refus après 18h (2.8), puis « Continuer » : `GET /api/etat` |
| `rien_a_reveler`, `rien_a_deviner` | 409 | il n'y a rien ; `rien_a_reveler` porte `sansTexte` (2.9) | `GET /api/etat` ; pour `rien_a_reveler`, la fin seule (2.7f) avant |
| `pas_encore_revele` | 409 | fiche d'un texte ni révélé ni servi | message neutre |
| `deja_repondu`, `deja_validee` | 409 | geste déjà fait (deux appareils, renvoi) | `GET /api/aujourdhui` |
| `carte_inconnue`, `visage_non_propose`, `visage_deja_pose`, `pourquoi_sans_visage` | 409 | geste impossible sur la manche | `GET /api/aujourdhui` ; l'écran ne doit pas permettre ces gestes |
| `lien_expire`, `lien_deja_servi` | 410 | pendant le défi | N13 ou 5.14 |
| `connexion_expiree` | 410 | connexion commencée il y a plus de 10 minutes, ou code de retour de plus d'une minute | retour à 1.8, sans message d'erreur (mots d'UX, dans `public/textes.js`) |
| `cercle_complet`, `trois_cercles` | 409 | invitation à dix membres ; quatrième cercle | N15 ; écran Rejoindre ou 5.6 |
| `pseudo_pris`, `pseudo_invalide`, `nom_invalide`, `adresse_invalide`, `code_faux`, `code_expire`, `abonnement_invalide` | 422 | saisie refusée | message sous le champ (mots : UX ; N7 pour le pseudo ; `code_faux`, « Ce n'est pas le bon code. Vérifie les six chiffres. » ; `code_expire`, « Ce code a expiré. Demande un nouveau code. ») |
| `trop_essais`, `trop_de_codes`, `trop_de_demandes` | 429 | limiteur | message fixe, sans durée variable : `trop_essais`, « Trop d'essais. Demande un nouveau code. » ; `trop_de_codes`, « Trop de codes demandés pour cette adresse. Réessaie dans un quart d'heure. » ; `trop_de_demandes`, message générique (mots d'UX, dans `public/textes.js`) |
| `erreur_serveur` | 500 | défaut du serveur | message neutre ; rien de personnel dans le journal (P-07) |
| `indisponible` | 503 | fonction coupée faute de réglage | le bouton de la voie e-mail n'apparaît pas ; le bloc N10 non plus (`Etat.message.disponible`) |

Le corps d'une erreur ne contient que son code : jamais de message, de valeur reçue, ni de trace (P-07).

**Une route pas encore construite** (pendant la construction : à l'étape 1, tout sauf les routes de la partie 2.17) répond `introuvable`, comme une adresse inconnue et comme une route `/dev/` en ligne. C'est l'erreur que ce contrat donne à une route inconnue, et c'est la vérité pour l'application : le serveur ne la connaît pas encore. Les autres codes mentiraient : `indisponible` dit qu'un réglage manque (l'application cacherait un bouton), `erreur_serveur` dit qu'un défaut est survenu, `etape_incorrecte` ferait relire l'état en boucle. Aucune forme n'est inventée : la réponse est l'enveloppe d'erreur ordinaire.

## 7. Index : chaque écran et son échange

*Les 51 écrans validés (maquettes finales, D-014), tous dans le jeu entier, puis les écrans et textes nouveaux : N1 à N18 (`docs/etape-6/contenu-test.md`, annexe, D-061), les mots d'UX de la phase 0 et ceux que l'application demande. Aucun écran validé n'est retiré.*

**Les 51 écrans validés**

| Écran | Échange | Type reçu |
|---|---|---|
| 1.1 Le message de Thomas | aucun : Thomas l'envoie lui-même par la feuille de partage ; l'aperçu du lien vient des balises fixes de `GET /invitation`, sans pseudo | — |
| 1.2 Premier texte : la position | `POST /api/lien` (texte 1), `GET /api/entree` (textes 2, 3) ; réponse reprise pour un joueur inscrit | `LienOuvert`, `Entree` |
| 1.3 Carte de consentement | `GET /api/accord`, `POST /api/accord` | `CarteAccord`, `AccordEnregistre` |
| 1.4 Premier texte : la raison | les raisons viennent avec le texte ; rien n'est envoyé | `TexteARepondre` |
| 1.5 « Et Thomas ? » | `POST /api/entree/repondre` (réponse et pari) | — |
| 1.6 Révélation immédiate | réponse du même `POST` | `RevelationEntree` |
| 1.7 Bilan d'entrée | `GET /api/entree/bilan` (score ou surprises, curseurs, barre) | `BilanEntree` |
| 1.8 Compte : pseudo et voie | `GET /api/compte`, `POST /api/compte/pseudo`, `POST /api/connexion/debut`, `/apple`, `/echanger` ; « Effacer mes réponses » : `POST /api/tout-effacer` | `EcranCompte`, `DebutConnexion`, `ResultatConnexion` |
| 1.9 Compte : le code | `POST /api/compte/email`, `POST /api/compte/code` | `ResultatConnexion` |
| 1.10 Ce que reçoit Thomas | message d'arrivée sans score ; `Etat.annonces` avec score ; `POST /api/vu` (`annonces`) | `MessageApns`, `AnnonceArrivee` |
| 1.11 Thomas devine Marie | `GET /api/miroir`, `POST /api/miroir/parier` | `Miroir`, `MiroirRevele` |
| 1.12 Aujourd'hui : rien à deviner | `GET /api/aujourdhui` (`repondre`, `rienADeviner`) ; `POST /api/vu` (`arrivee`) | `Aujourdhui` |
| 1.13 En attendant (cercle incomplet) | `GET /api/aujourdhui` (`en_attendant`, bandeau) ; bloc N10 | `Aujourdhui` |
| 1.14 Inviter | `POST /api/inviter/voir`, `POST /api/inviter` ; feuille de partage | `EcranInviter`, `LienCree` |
| 1.15 Le Cercle, le soir : Hugo arrive | `POST /api/cercle/voir` (bandeau `cercle_lance`) ; `POST /api/vu` (`cercle_lance`) | `Cercle` |
| 2.1 Aujourd'hui : Deviner | `GET /api/aujourdhui` ; `POST /api/deviner/ouvrir`, `/poser`, `/passer`, `/valider` | `Aujourdhui` |
| 2.2 Feuille « Devine aussi pourquoi » | `raisonsHier` ; `POST /api/deviner/pourquoi` | `Aujourdhui` |
| 2.3 Répondre : la position | `GET /api/aujourdhui` (`repondre`) ; `POST /api/repondre/ouvrir` | `Aujourdhui` |
| 2.4 Répondre : la raison | `POST /api/repondre` ; `POST /api/duree-raison` | `ReponseFaite` |
| 2.5 En attendant 18h | `GET /api/aujourdhui` (`en_attendant`) ; « Voir mon portrait » → 4.1 ; bloc N10 | `Aujourdhui` |
| 2.6 Le message de 18h | message de 18h ; `POST /api/recu` (extension) | `MessageApns` |
| 2.7a à 2.7c Attributions | `GET /api/revelation` (étapes `attribution`, points sur la dernière) ; `POST /api/revelation/etape` | `Revelation` |
| 2.7d Le vote | étape `vote`, avec l'avis de chaque cercle | `Revelation` |
| 2.7e Les auteurs | étape `auteurs` | `Revelation` |
| 2.7f Fin | `POST /api/revelation/etape` (`fin`) ; « Le texte et ses sources » : `POST /api/fiche` | — |
| 3.1 Le message de 18h du dimanche | message de 18h, forme du dimanche | `MessageApns` |
| 3.2 Badge rare | étape `badge` | `Revelation` |
| 3.3a Le Devin | étape `titre` | `Revelation` |
| 3.3b Le Mystère | étape `titre` | `Revelation` |
| 3.3c Le Fidèle | étape `titre` | `Revelation` |
| 3.3d La surprise de la semaine | étape `surprise_semaine` ; « Voir le texte » : `POST /api/fiche` | `Revelation`, `Fiche` |
| 3.3e Ta phrase de la semaine | étape `phrase_semaine` | `Revelation` |
| 4.1 Moi : mon portrait | `GET /api/moi` | `Moi` |
| 4.2 Le Cercle | `POST /api/cercle/voir` ; « Famille ▾ » : `GET /api/cercles` ; `POST /api/geste` | `Cercle`, `MesCercles` |
| 4.3 L'écran d'un proche | `POST /api/proche` ; `POST /api/geste` | `Proche` |
| 5.1 Nommer le cercle | `POST /api/cercle` (premier cercle, ou depuis 5.6) | `{ cercle }` |
| 5.2 Moi : mes titres | `GET /api/moi/titres` | `MesTitres` |
| 5.3 Moi : historique | `GET /api/moi/historique` | `Historique` |
| 5.4 Fiche d'un texte | `POST /api/fiche` | `Fiche` |
| 5.5 Le Cercle : titres passés | `POST /api/cercle/titres` | `TitresPasses` |
| 5.6 Changer de cercle | `GET /api/cercles` ; « + Créer un cercle » → 5.1 | `MesCercles` |
| 5.7 Réglages | `GET /api/reglages`, `POST /api/message`, `GET /api/droits`, `POST /api/cercle/quitter` (lot 7, D-110), `POST /api/tout-effacer`, `POST /api/deconnexion`, `POST /api/reglages/pseudo`, `POST /api/reglages/mesures`, `GET /api/reglages/donnees` | `Reglages`, `Droits`, `ToutEfface`, `FichierDonnees` |
| 5.8 Deviner avec deux cercles | `GET /api/aujourdhui` (manche avec cercle, rang, total ; `Repere.cercles`) | `Aujourdhui` |
| 5.9 Le Cercle, quand il dort | `POST /api/cercle/voir` (bandeau `cercle_incomplet`) | `Cercle` |
| 5.10 Aujourd'hui, quand le cercle dort | `GET /api/aujourdhui` (bandeau, « Nouveau texte dans … ») | `Aujourdhui` |
| 5.11 Portrait pas encore formé | `GET /api/moi` (`ligne: 'pas_encore_forme'`) | `Moi` |
| 5.12 Personne n'a répondu hier | `GET /api/aujourdhui` (`rienADeviner: 'aujourd_hui'`, repère `rien`) | `Aujourdhui` |
| 5.13 Cercle incomplet au départ | bandeau de `Aujourdhui` et de `Cercle` | — |
| 5.14 Lien déjà utilisé | `POST /api/lien` (`deja_servi`) | `LienOuvert` |

**Les écrans et textes nouveaux** (sort pour le jeu entier dans l'application)

| Écran | Sort | Échange | Type reçu |
|---|---|---|---|
| N1 Sans invitation | gardé, en deux variantes (UX), réécrites pour la version publique (D-075 ; on entre sans invitation, D-077, point 1) : la page publique `GET /`, et l'accueil de l'application sans session ni lien : « Créer mon cercle » (le geste principal), la ligne de l'invité, puis « J'ai déjà un compte », qui ouvre « Retrouver ton compte » | `GET /api/etat` (`dehors`) ; « Créer mon cercle » : `POST /api/creer`, puis `POST /api/lien` (2.2) ; « Retrouver ton compte » : `POST /api/connexion/debut` (2.5) | `Etat`, `LienOuvert` ; `DebutConnexion` |
| N2 Hors iPhone | gardé : page d'invitation sur Android et sur un ordinateur ; variante dans l'application ouverte sur un Mac, seul appareil d'Apple où elle ne se joue pas (sur un iPad, elle se joue en mode iPhone, D-077, point 2) | `POST /api/compteur` | — |
| N3 Hors Safari | **retiré** | — | — |
| N4 Mention IA | gardé | mot fixe, sous chaque texte et sur la fiche | — |
| N5 Carte d'accord | version publique (D-075 ; `docs/etape-6/sortie/juridique.md`, 1.1), à la place de la version de test (D-061) ; servie par le serveur (2.3) | `GET /api/accord` | `CarteAccord` |
| N6 « Qui, durée, droits » | complété par Juridique (travail 2-9 ; `public/textes/reglages.js`), mis en forme par UX et relu (21 décembre 2026) ; dans l'application (les Réglages, et la feuille de la carte) et à `/confidentialite` | ses blancs : `GET /api/droits` | `Droits` |
| N7 Compte | gardé ; « Continuer avec Apple » ouvre la feuille d'Apple, « Continuer avec Google » la feuille du système | comme 1.8 | `EcranCompte` |
| N8 Bloc et guide de l'icône | **retiré** | — | — |
| N9 Première ouverture de l'icône | **retiré** | — | — |
| N10 Le message de 18h | réécrit par UX : sans la variante « iPhone trop ancien » | `Etat.message.disponible` ; `POST /api/abonnement` | — |
| N11 Bandeau dans Safari | **retiré** | — | — |
| N12 Déjà dans un cercle | réécrit par UX : déjà membre de ce cercle ; trois cercles | `LienOuvert` (`deja_membre`, `trois_cercles`), `EcranRejoindre.obstacle` | `LienOuvert`, `EcranRejoindre` |
| N13 Lien qui ne marche plus | gardé (avec {pseudo}) ; variante sans invitant pour un lien de créateur (`A_ECRIRE`) | `LienOuvert` (`expire`, `deja_servi`, `inconnu`) | `LienOuvert` |
| N14 Tout effacer | réécrit par UX : la feuille d'Apple à la confirmation ; le texte d'après selon `voie` et `revoque` | `POST /api/tout-effacer` | `ToutEfface` |
| N15 Cercle complet | gardé, deux moments | `LienOuvert` (`complet`), `EcranCompte.cercleComplet`, `EcranRejoindre.obstacle` | `LienOuvert`, `EcranCompte` |
| N16 Entrée du créateur | gardé | `LienOuvert`, `Entree` (`createur`), `BilanEntree` | — |
| N17 Message du porteur au créateur | sans objet dans la version publique (D-075) : un créateur entre par « Créer mon cercle » (2.2), et plus personne ne passe par TestFlight. Le lien de créateur de l'outil du porteur (`outils/lien-createur.ts`) reste un secours ; s'il sert, son message dit d'installer Elenchos depuis l'App Store (mots d'UX, à écrire alors) | aucun | — |
| N18 Pas de réseau | gardé ; l'écran entier sert aussi quand l'application s'ouvre sans réseau | aucun : renvoi du geste au retour du réseau (1.7) | — |
| Vue de secours | gardé | aucun | — |
| Refus après 18h | gardé ; vaut après 18h10, ou dès 18h si Répondre ne s'était pas affiché | `texte_ferme`, `manche_fermee` | — |
| Ligne de l'écran Inviter | gardé | mot fixe | — |
| Mise à jour requise | **nouveau** (mots d'UX, `public/textes/commun.js`, `miseAJour`) : mettre à jour Elenchos depuis l'App Store (D-075) | `fabricationMinimale`, `mise_a_jour_requise` | — |
| Page d'invitation, sans l'application | **nouveau** : installer Elenchos depuis l'App Store, revenir, toucher le lien (D-075) | `GET /invitation` ; `POST /api/compteur` (`iphone_sans_application`) | — |
| Défi d'un joueur inscrit | **nouveau** (`A_ECRIRE`) : la réponse reprise ; la ligne « Défi de {pseudo} à finir › » | `Entree.reprise`, `Etat.defi` | `Entree`, `Etat` |
| Rejoindre un cercle | **nouveau** (`A_ECRIRE`) : garder ou changer son pseudo (règle 15), obstacles | `GET /api/rejoindre`, `POST /api/rejoindre` | `EcranRejoindre` |
| Quitter un cercle | **nouveau** (mots de D-117 point 1 f et D-121 point 1) ; 5.1 quand il ne reste aucun cercle | `POST /api/cercle/quitter` | — |
| Réponse en retard acceptée | **nouveau** (`A_ECRIRE`) : la phrase du jour, puis « Continuer » vers la révélation | `ReponseFaite.enRetard` | `ReponseFaite` |
| « Rien à deviner dans {nom} aujourd'hui » | **nouveau** (mots de la maquette 5.8) | `Repere.cercles` (`rien`) | `Aujourdhui` |
| Le soir sans texte : l'annonce de la veille, « Pas de nouveau texte à 18h. », le jour sans question, « pas de texte hier », la fin de la révélation | **nouveau** (mots d'UX, `soir-sans-texte-ux-final.md` ; D-198) | `Aujourdhui.annonceSansTexte`, `Repere.soirSansTexte`, `Repere.rienARepondre`, `EtapeRepondre.hierSansTexte`, `Revelation.sansTexte` | `Aujourdhui`, `Revelation` |
| Un ancien membre, sur l'écran d'un proche | **retiré** : aucune ligne à la place de « Tu pensais à … » (D-067, précisé par D-115 point 19) | `SurpriseProche.tuPensais` null | `Proche` |
| Connexion expirée | **nouveau** (mots d'UX, dans `public/textes.js`) | `connexion_expiree` | — |

## 8. Ce que ce contrat touche

- **Le soir sans texte** (1er janvier 2027 ; D-197 point 4, D-198) : **modifie D-077 point 3** (un soir sans texte, rien ne partait ; désormais, le message de ce qui se révèle, et rien à qui rien ne se révèle, 2.13). **Précise D-029** : en pause, la même règle que tous. **Étend la règle des jours sautés** (D-075, D-164, D-166 ; C30 de `FORMAT.md`) : un soir annoncé vide est figé comme un jour ouvert vide (2.8). **La liste fermée des textes** (P-05, D-014, D-180) gagne les cinq textes de `MESSAGES_18H_SANS_TEXTE`. D-043 tient : rien ne se calcule à 18h pile de plus qu'avant (une lecture du calendrier, déjà faite).

**Le jeu entier avant la sortie** (lot 0, 23 décembre 2026) :
- **D-110 (23 décembre 2026)** : la version qui sort est le jeu entier ; il remplace D-075 point 1 pour ce qui venait « par mises à jour ». Ce contrat l'applique sans rien décider (2.6, 2.9, 2.10, 2.11 ; partie 9, point 14).
- **D-112** : les listes longues se montrent par pages, dans l'application ; le serveur rend toute la liste.
- **D-104 point 4 et D-106 point 2** (décidés par délégation, D-102, renversables) : Moi ne montre que les curseurs touchés.
- **D-121 (24 décembre 2026)** : les titres d'un cercle quitté quittent Mes titres (modifie la règle 14) ; le cercle vide est effacé (modifie en partie D-045 point 2) ; Le Mesuré et Le Tranché partent avec le dernier cercle (modifie la règle 13 pour ce seul cas).
- **D-125 point 2 et D-126 point 8 (24 décembre 2026)** : l'alerte au porteur d'un jour sans ménage réussi (2.13), un troisième message, pour le porteur seul : exception à l'unique message de 18h (§2) et au message d'arrivée (D-006 point 4) ; la liste fermée des textes (P-05, D-014) gagne ce seul texte.
- **D-117 points 5 et 7 a, et D-118 point 2** : aucun message sans cercle, ni tant qu'une carte d'accord attend ; 2.3 et 2.7 les appliquent.

**Ce qu'il applique, sans rien décider** :
- **D-062, point 1** : le jeu entier. Reviennent donc, tels que validés, les éléments que D-058 avait mis de côté :
  - jusqu'à trois cercles (règles 3 et 15, R8) ;
  - la pause et le sommeil (règle 5, D-029) ;
  - « Quitter un cercle », distinct de « Tout effacer » (règle 4, P-37) ;
  - la surprise de la semaine, les tempéraments, les badges rares, les titres passés et « un ancien membre » (règles 12 à 14, D-045 point 2) ;
  - le portrait et la phrase du dimanche (règles 16 à 19, R2) ;
  - les cartes les plus inattendues (R3) et le retard jusqu'à 18h10 (R10) ;
  - l'écran d'un proche (D-010, question 2) ;
  - le texte corrigé (règle 20).

  L'allègement d'E3 signalé avec D-060 tombe : la révélation reprend là où on l'avait laissée. « Un ancien membre » (D-045, point 2) revient : dans les titres passés, et dans les mots de N14 et de « Quitter ». Sur l'écran d'un proche, aucune ligne ne le remplace (D-067, précisé par délégation le 23 décembre ; 2.10).
- **D-062, point 2, et le plan de D-064** : l'application et TestFlight remplacent le lien et l'icône (D-057 point 1, D-005). Disparaissent donc la partie 4 de la version de test (code de passage), N3, N8, N9, N11, le geste et le compteur de l'icône, et la mesure du geste d'ajout (`produit.md` §8). Le critère de D-005 tombe avec l'icône (plan). La mesure « message reçu » est gardée.
- **D-061 et D-063 restent, sauf ce que D-075 réécrit** : la carte (N5) a désormais le texte public (D-075, 2.3) ; « tout effacé à la fin du test » ne vaut que si `FIN_DU_TEST` est posé, et la version publique le laisse vide ; pas de mention d'avocat ; aucune route ni aucun réglage de ce contrat n'engage de dépense.

**Un arbitrage de l'équipe déjà dit au porteur avec le plan** (`plan-jeu-entier.md`, « Ce que l'équipe a tranché seule ») : **« Tout effacer » révoque la connexion chez Apple** (2.12). Il rétablit en partie D-035, règle 5, et P-38, que l'arbitrage de D-061 allégeait. Pour Google, l'allègement de D-061 reste (le lien coupé de notre côté seulement) : la révocation chez Google demanderait de garder un jeton de Google, ou de faire repasser le joueur par Google. À dire en une ligne au point d'étape. D-064 ne cite pas cet arbitrage ; il était dans le plan que D-064 a lancé.

**Sept lectures, tranchées à l'étape 1** (par Game design, ou par l'équipe au titre de D-062 point 5), à dire au porteur ; les quatre qui touchent la lettre d'une décision validée sont consignées dans D-065, ratifiées par D-069 :
1. **Les tempéraments vus par le cercle se calculent sur les réponses déjà révélées** (1.4, 3). La règle 13 les calcule le dimanche « sur les 56 derniers jours de jeu ». Lue à la lettre, la fenêtre compterait la réponse au texte du dimanche, qui ne se révèle que le lundi. Un tempérament gagné ou perdu le dimanche à 18h pourrait alors trahir cette réponse (même raison que la lecture A, règle 19, P-27 a). La fenêtre s'arrête au dernier texte révélé. Aucun seuil ne change. **Confirmée par Game design.**
2. **Un seul trio de textes d'entrée pour tous les cercles, pendant le test** (`FORMAT.md`, partie 3). C'est une **suspension, pour le test, de `onboarding.md` et de la règle 15** (trois textes fixés par cercle), retenue par Game design et arbitrée par l'équipe (D-065, point 2) ; `contenu-test.md` (partie 8) la rangeait déjà parmi les décisions touchées. Avec elle, les textes d'entrée d'un second cercle sont ceux de son créateur (2.6), et un joueur inscrit qui rejoint un autre cercle n'a rien à redonner : ses trois réponses sont reprises (règle 15). Prix : sa barre n'avance pas pendant ce défi, et l'exemple de la règle 15 (une réponse reprise sur trois) ne peut pas se produire. **Gardé tant que les joueurs sont peu nombreux (D-075)** (quelques trios en rotation ensuite ; le format les porte déjà).
3. **Les textes d'entrée d'un cercle créé par un joueur déjà inscrit** sont ceux de sa propre entrée (2.6). Aucune règle ne le disait. La maquette 5.6 mène de « + Créer un cercle » directement à 5.1, sans nouveau défi. **Confirmée par Game design.**
4. **La ligne de 5.11** (« … Il faut environ trois mois pour les premiers curseurs nets. ») ne s'affiche que si aucun curseur n'est net (2.11). Elle serait fausse chez qui a déjà un curseur net avant 60 réponses, comme la phrase de la règle 18 que D-052 a précisée pour le même motif. Le point ouvert de la version de test sur 5.11 (couper la seconde phrase) tombe : le jeu entier montre les curseurs. **Confirmée par Game design** (UX garde les mots).
5. **Le cercle de démonstration** (2.16) fait répondre des membres inventés, en ligne, dans ce seul cercle. Il mêle des données inventées à la base réelle : c'est une exception écrite au principe de P-19 (une base est « inventée » ou « réelle » ; P-19 et P-20 sont allégés pour le test, signalé avec D-060), bornée par la marque « démonstration ». La ligne P-19 a de `donnees.md` l'écrit : chaque ouverture du lien de relecture crée un cercle neuf (2.16). Son **lien de relecture**, réutilisable 30 jours, est une **exception à D-006 (arbitrage 3) et à P-29** (D-065, point 3 ; 2.16).
6. **Un proche partagé sans réponse n'est proposé que dans une seule de mes manches du jour** (2.8 ; lecture A2 de Game design, R8). C'est la **troisième exception à D-011** (« tous les autres membres sont proposés »), fidèle à son but : ne jamais montrer qui n'a pas répondu (D-065, point 1, reportée dans `produit.md` et `regles.md`, règle 3).
7. **L'avis du cercle ne compte que les membres déjà présents à la fermeture du texte** (partie 3), comme la règle 8 pour les cartes et les visages. Back-end proposait « arrivés avant la révélation » ; Game design a retenu la variante du Vérificateur : un membre arrivé entre la fermeture et la révélation n'a pu ni répondre dans ce cercle ni être deviné, et sa réponse, donnée quand ce cercle n'était pas son public, ne doit pas y entrer (cas de Hugo, partie 3). Précise « les membres actuels » de la règle 10 (D-052). **Tranché : D-065, point 4**, reporté dans `regles.md`, règle 10.

**Quatre arbitrages de l'équipe sur les données du test, sur avis de Juridique** (D-066, ratifiés par D-069), appliqués dans la base :
1. **Le Pas de Côté est effacé** quand son titulaire quitte le cercle ou efface tout, au lieu de rester sous « un ancien membre » (modifie, pour ce seul badge, D-045 point 2 et la règle 14) : 2.6, 2.12, partie 3.
2. **La part de « aucune » et les trois comptes de mi-bêta ne sont pas calculés tant que les joueurs sont peu nombreux (D-075)** (suspend D-027 et D-052, point 2) : 2.15.
3. **Le refus des mesures** est gardé par la base, et les totaux l'excluent : 2.12, 2.15.
4. **Les mesures se comptent au moment du geste**, sans heure gardée sous la personne ; les envois ne sont gardés en détail que 7 jours ; les seuils comptent des joueurs distincts : 2.9, 2.13, 2.15.

**Un arbitrage de l'équipe, lecture de Game design sur une proposition de Juridique et de Back-end** (D-067, ratifié par D-069) : quand un membre part après 18h, une carte close où son visage était posé garde son verdict et son point, un « jumeau » y devient « juste », et la révélation ne montre plus le pari (partie 3). Touche la lettre de D-024 (« la révélation le dit ») pour ce seul cas.

**Ce que le serveur de l'étape 1 (travail D, 16 octobre 2026) ajoute ou arbitre**, au titre de D-062 point 5, à dire au porteur, renversable :
- **le compte du porteur à l'étape 1** (`COMPTE_PORTEUR`, 2.5 ; consigné dans D-068) : tant qu'aucun compte n'existe, sa première connexion Apple ouvre son compte sans défi ni carte, pour qu'il puisse vérifier le message de 18h dès l'étape 1. **Touche la lettre de D-006** (le compte vient après le défi) pour ce seul compte, à l'étape 1. Avant les amis, ce compte est effacé ou gardé : choix de l'équipe à l'étape 4, dit au porteur. Avec lui, l'accord pour le message de 18h proposé dès la connexion, sans révélation préalable : **exception à `docs/produit.md` §5 et à D-005, condition 1**, limitée à ce compte et à ce test (2.17). D-068 est ratifié par D-069 ; `COMPTE_PORTEUR` ne sert plus pour la version publique (pas-à-pas 3.7) ;
- **le seuil des compteurs sans personne** (2.15) : 10, 30 ou 70 apports selon la sorte, tenu par la base, pour tenir la promesse de N6 (« jamais un total qui porte sur moins de dix gestes ») ; confirme la proposition de l'équipe (10), et la relève là où un même joueur peut apporter plusieurs fois ;
- **les comptes d'attributions par texte** sont gardés jusqu'au lundi 18h qui suit leur semaine (avis de Juridique, retenu par l'équipe), au lieu de la semaine en cours et de la précédente : le calcul des titres du dimanche doit donc se faire avant (partie 9) ;
- **la validation d'une manche** n'a plus d'heure : un simple « validée ou non » (`manche.validee`, booléen), comme « vu » ; aucune règle ne lisait l'heure ;
- **le cercle de démonstration** : un cercle neuf à chaque ouverture du lien de relecture (2.16), au lieu d'un cercle partagé ;
- **« le soir même »** : de 18h à minuit, heure de Paris, le jour de la révélation (proposé par Back-end, confirmé par Game design ; une seule constante, `FIN_DU_SOIR_MEME_HEURE`, `src/serveur/mesures.ts`).

Et deux précisions de Juridique, sans décision touchée : le lien d'invitation ne fait lire l'invité que pendant les 7 jours qui suivent sa liaison et ne le désigne plus après son départ (P-25, P-29 ; 2.6) ; la lecture du dimanche n'est gardée qu'en une ligne par joueur (règle 18).

**Ce qui précise une proposition, sans toucher une décision du porteur** :
- **P-11, P-41** : la session est un jeton dans le trousseau, révoqué à la déconnexion. Même exigence tenue.
- **P-08** : les jetons de lien et le code de retour de Google suivent la règle du « # » ; le code de Google revient par formulaire (2.5).
- **P-06** ne s'applique plus : Apple peut lire le contenu d'un message (2.13). P-05 tient : rien de personnel, sauf le pseudo de l'annonce d'arrivée, à relire par Juridique.
- **P-29** : le lien se lie au joueur, provisoire ou inscrit, à sa première réponse enregistrée.
- **P-37** : quitter un cercle suit la règle 4 dans ce cercle seulement.
- **P-40** : la durée de l'écran de la raison va droit dans un histogramme de la semaine.
- **D-045, point 1, et P-30** (effacement après 12 mois, e-mail 30 jours avant ; compte devenu inaccessible) : effacement à 12 mois sans e-mail (D-077, point 7, ratifié par D-083 point 1), à construire avant décembre 2027.
- **Le lien de créateur et le lien de relecture** sont des éléments nouveaux, fabriqués par le porteur avec un outil du serveur (P-42 : l'outil ne montre rien). Ce sont des gestes de son pas-à-pas.
- **Un compte retrouvé depuis un défi** se fond avec le joueur provisoire (2.5) ; la réponse la plus ancienne reste définitive (règle 7).
- **Les sessions** : la carte des données (`donnees.md`, partie 4) a désormais sa ligne « session (jeton gardé dans le trousseau, empreinte seulement en base) », avec l'abonnement par appareil, la connexion en cours (10 minutes), le code de retour (une minute) et la note « écran Répondre affiché » (jusqu'à la fermeture du texte). La carte du code (`jeu/src/base/carte.ts`) fait foi en cas d'écart.
- **`TENSIONS`** : la forme courte de l'essai (« local et national ») est remplacée par le libellé unique de E2 sans article (« décision locale et décision nationale »). C'est la lettre de `regles.md` (J9) et de E2 ; l'écart avait été relevé par le moteur de règles.

## 9. Points ouverts

1. **Ce qu'on avait écrit de mémoire, vérifié le 16 octobre 2026** par la coquille (travail E ; sources et confiance : `DECISIONS-TECHNIQUES.md`, partie 5) :
   - ~~iOS bloque-t-il les cookies dans l'application ?~~ Oui, par défaut depuis iOS 14 : le jeton est justifié, sans être rendu nécessaire ;
   - ~~le plancher d'iOS de Capacitor~~ : iOS 15 (partie 4) ;
   - ~~le service de production d'Apple pour TestFlight~~ : oui, production (2.13) ;
   - ~~la révocation chez Apple demande-t-elle une clé « Se connecter avec Apple » ?~~ Oui, une clé qui porte ce service, associée à l'identifiant principal de l'application ; deux clés séparées recommandées (point 2).

   **Reste ouvert** :
   - un lien universel passe-t-il le « # » à l'application ? Très probablement, d'après Apple, qui ne l'écrit pas mot pour mot : à prouver sur l'iPhone, à l'étape 2 ;
   - Google accepte-t-il le retour par formulaire dans la feuille du système ? Non vérifié : étape 2.
2. **Une seconde clé pour le porteur, sans frais** : la clé « Se connecter avec Apple », qui permet de révoquer la connexion (`APPLE_ID_CLE_CONNEXION`, `APPLE_CLE_CONNEXION`), distincte de celle des messages (`APPLE_ID_CLE_MESSAGES`, `APPLE_CLE_MESSAGES`). Deux clés sont recommandées : qu'une même clé puisse encore porter les deux services n'est pas vérifié. Elle entre dans le pas-à-pas de l'étape 1 ; elle ne sert qu'à l'étape 2. Les messages partent par le service de production, celui de TestFlight (vérifié) : la clé des messages est créée pour lui seul, et `APPLE_SERVICE_MESSAGES=essai` ne sert pas avec TestFlight. Tous les réglages, en une liste : `DECISIONS-TECHNIQUES.md`, 1.17.
3. **Les mots encore à écrire par UX** (`A_ECRIRE`). Ceux de l'application de l'étape 1 sont écrits dans `jeu/public/textes.js`, qui ne porte plus aucune marque au 16 octobre 2026 : N1 dans l'application (avec le bouton Apple, dont Apple n'accepte que trois intitulés : « Continuer avec Apple », « Se connecter avec Apple » ou « S'inscrire avec Apple ») ; N2 dans l'application ; l'écran provisoire une fois connecté ; N10 sans sa variante ; la mise à jour requise ; la connexion expirée, `compte_inconnu`, `connexion_echouee`, `trop_de_demandes`. Restent :
   - la page d'invitation sans l'application ;
   - N12 ; N14 avec la feuille d'Apple ; N17 ;
   - le défi d'un joueur inscrit, l'écran Rejoindre et la ligne « Défi … à finir » ;
   - ~~quitter un cercle (5.7, avec « un ancien membre »), et 5.1 sans cercle~~ : écrits (D-117 point 1 f, D-121 point 1 ; 2.6) ;
   - la réponse en retard acceptée ;
   - « un ancien membre » dans les titres passés (sur l'écran d'un proche, aucune ligne : D-067, précisé par D-115 point 19) : lot M (point 14) ;
   - ~~« Connecté avec Apple » dans les Réglages~~ : « Connexion : Apple » (UX, `mots-etape2.md`, partie 17 ; travail 2-9) ;
   - N13 sans invitant ; « Effacer mes réponses » et sa confirmation ;
   - l'écran Inviter dans un cercle de démonstration, où aucune invitation ne part (2.16) : `cercles.inviter.demonstration`, branché (travail 2-10) ;
   - les pages web (travail 2-10, `public/textes/pages.js`) : N2 en page web (sa deuxième phrase), la page d'invitation sans l'application (titre, trois gestes, deux boutons). La forme de N6 est faite (`REGLAGES.n6.miseEnFormeUX`, marque levée le 21 décembre 2026).
4. **N6 à compléter par Juridique** : les ajouts de `testflight-juridique.md` (1.6), la révocation chez Apple, l'iPad, la voie Google par la feuille du système, et la publication à `/confidentialite`. Juridique relit aussi `MESSAGES_ARRIVEE`, désormais lisible par Apple. **Complété au travail 2-9** (`public/textes/reglages.js`, `n6`), avec les chemins d'UX et les retouches de genre ; la mise en forme d'UX est faite, sa marque levée (21 décembre 2026) ; **reste**, avant d'allumer la voie e-mail, les phrases de Scaleway avec sa durée vérifiée.
5. **Les sept lectures de la partie 8** sont tranchées. Les arbitrages de D-065 à D-068 sont ratifiés par D-069 ; `COMPTE_PORTEUR` ne sert plus pour la version publique (pas-à-pas 3.7).
6. **Les durées proposées** : connexion en cours 10 minutes ; code de retour une minute ; code e-mail 15 minutes, sa ligne gardée 24 heures ; lien de créateur 7 jours ; lien de relecture 30 jours ; joueur provisoire 7 jours ; lien lié lisible par l'invité 7 jours ; score d'entrée effacé dès que l'invitant a vu l'annonce, sinon au premier passage du ménage qui suit les 7 jours après la liaison (passé ces 7 jours, l'annonce et le miroir ne se montrent plus à l'invitant) ; envois 7 jours ; comptes de la semaine, la semaine en cours et la précédente ; comptes d'attributions par texte, jusqu'au lundi 18h qui suit leur semaine ; sessions de compte 30 jours, prolongées à chaque ouverture, jamais au-delà de `FIN_DU_TEST`, s'il est posé ; tâche du jour du ménage, 7 jours. Toutes sont tenues par le ménage quotidien (`src/base/menage.ts`, P-31), **branché sur le planificateur depuis l'étape 1** : chaque jour à 4h, heure de Paris (proposé), ou dès que possible jusqu'à 17h30 s'il n'a pas pu tourner, jamais de 17h30 à 18h30, une fois par jour, jamais deux fois en même temps (`tache_du_jour`, migration 0004).
7. **La feuille de Google, partagée ou privée** : partagée, elle reprend la session Google de Safari mais iOS demande d'abord un accord ; privée, il faut retaper son mot de passe Google. À trancher par UX et Front-end à l'étape 2. **Tranché par UX : privée** (`mots-etape2.md`, partie 8) ; l'application l'ouvre ainsi depuis le travail 2-3 (`privee: true`), à vérifier sur un iPhone (l'alerte d'iOS absente, le trousseau d'iCloud qui remplit le mot de passe).
8. **`GET /api/droits`** : les trois blancs de N6 sont des réglages du serveur, pour ne pas les écrire dans le dépôt public. Confirmé par Juridique (travail 2-9) : `RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT` ; en ligne, `indisponible` tant que l'un manque.
9. **Le jour écrit entre 18h et minuit.** L'en-tête « Aujourd'hui · … » donne le jour civil (`Aujourdhui.jour`) : le mercredi à 20h, « mercredi ». Le texte auquel on répond ce soir-là est pourtant celui du jeudi (partie 3), et l'historique l'écrira « Jeudi 3 avril » (maquette 5.3). À confirmer par UX à l'étape 2 ; le serveur suivra ce choix.
10. **Deux points nés de la relecture de Juridique (D-066, D-067)** ; le « soir même » (2.9) et le « jumeau » changé en « juste » (D-067) sont tranchés :
   - ~~**à écrire avec UX à l'étape 2** : la route qui pose et retire le refus des mesures, et ses mots dans les Réglages (2.12 ; point 11)~~ : `POST /api/reglages/mesures`, travail 2-9 ;
   - « a joué avant 18h le lendemain » se tire des envois, qui ne vivent que 7 jours : le calcul doit se faire dans ce délai (2.15).
11. **À construire à l'étape 2, en plus des routes du jeu** (relevés de Cohérence et du Vérificateur, et du serveur de l'étape 1). Chaque route nouvelle entre dans `Routes` (`contrat.ts`) et dans la liste du journal (`src/serveur/journal.ts`), que la compilation compare :
   - ~~**le refus des mesures**, **« Emporter mes données »**, **« Changer de pseudo »** dans les Réglages, et **l'écran « Le test se termine le … »**~~ : travail 2-9 (2.12) : `POST /api/reglages/mesures`, `GET /api/reglages/donnees`, `POST /api/reglages/pseudo`, `Etat.finDuTest` et l'objet vu `fin_du_test` (migration 0010) ;
   - **l'état « pari d'un membre parti »** de la révélation : `CarteRevelee.pari` vaut `'parti'` (ajouté à `contrat.ts` à l'étape 1), distinct de null (carte passée ou vide) ; la révélation n'y montre que le verdict et « C'était {auteur}. » (D-067, partie 3) ;
   - ~~**le compte d'un invité** (entrée dans le cercle, rond, cercle complet, pseudo pris, annonce d'arrivée en message et dans `Etat.annonces`) et **la fusion** d'un joueur provisoire dans un compte retrouvé (2.5)~~ : travail 2-3 (`src/serveur/connexion.ts`, `routes/compte.ts`) ; la fusion passe le lien par une fonction de la base (`cloison_reprendre_le_lien`, migration 0008), et les réponses sont rouvertes puis rechiffrées par le serveur pour le compte ; le cercle complet et le pseudo pris avant d'entrer, par `cloison_entree_du_lien` (même migration) ;
   - ~~**où garder le lien entre l'accord et la première réponse** d'un joueur provisoire (il ne se lie qu'à sa première réponse, P-29) : `Etat` en a besoin pour dire `mode` et `invitant`~~ : le défi en cours (migration 0007 ; 2.3), travail 2-2 ;
   - ~~**`premierCercle` faux** après « Quitter » tous ses cercles~~ : construit par le lot 7, servi depuis l'intégration 3 : une marque sans jour ni cercle dans la table `vu` (`cercle_quitte`), posée au départ qui le laisse sans cercle (D-115 point 12), effacée dès qu'il est de nouveau dans un cercle (2.6) ; son fournisseur est le module `quitter` ;
   - ~~**la voie Google** (feuille du système, retour par formulaire, code de retour), reprise de `test-18h/src/connexion.ts`~~ : travail 2-3 (`src/serveur/google.ts`) ;
   - ~~**la révocation chez Apple** à « Tout effacer » (2.12)~~ : travail 2-9 (`src/serveur/revocation.ts`), testée contre un faux Apple ; à prouver sur l'iPhone ;
   - ~~**ce qui attend chaque joueur à 18h** (cartes, vote, titres du dimanche), branché à la place de `rienNAttendEncore` (`src/serveur/planificateur.ts`)~~ : travail 2-8 (`src/serveur/attente.ts`, branché par `principal.ts`) ;
   - ~~**les titres du dimanche calculés avant le lundi 18h**, même si personne n'ouvre le jeu~~ : travail 2-7 (`figerLesTitresEnAttente`, `routes/revelation.ts`, appelé par le planificateur). Le Sans-Faute s'y ajoute avec le lot 3, et les tempéraments avec les lots 1 et 3 (2.9) ;
   - ~~**un refus après 18h compté une fois par joueur et par texte**~~ : travail 2-6 (`routes/repondre.ts`, la marque `repondre_ouvert` consommée) ;
12. **À vérifier à l'ouverture de l'hébergeur** (en plus de `src/base/LISEZMOI.md`) : le serveur ouvre au plus 9 connexions à la base (jeu 4, comptes 2, envoi 2, ménage 1), plus une au démarrage ; la plus petite base de l'hébergeur doit les accepter. Ce qui reste à prouver chez l'hébergeur, sur GitHub et sur l'iPhone, en entier : `DECISIONS-TECHNIQUES.md`, partie 5.
13. **Le compte du porteur de l'étape 1** (2.5, D-068, ratifié par D-069 ; ne sert plus pour la version publique : pas-à-pas 3.7) : `COMPTE_PORTEUR` est retiré chez l'hébergeur après sa première connexion ; le compte vit ensuite comme un autre (`nommer_cercle`, la carte avant sa première réponse). Le garder comme compte de joueur du porteur, ou l'effacer avant les amis, est un choix de l'équipe à l'étape 4, dit au porteur (D-068).
14. **Le jeu entier avant la sortie** (D-110 ; `docs/etape-6/plan-jeu-entier-avant-sortie.md`, parties A à C ; lot 0, 23 décembre 2026).
   - **Le plan cité n'est relu ni par Cohérence ni par le Vérificateur** : ce qu'il fixe (lots, partie C, date de la partie F) vaut proposition.
   - **Le contrat ne fait que grandir.** Tous les types du jeu entier sont déjà dans `contrat.ts` : `Proche`, `TitresPasses`, `MesTitres`, `Historique`, les étapes `badge` et `phrase_semaine`, `premierCercle`, `POST /api/cercle/quitter`. Les lots les servent sans en changer la forme : les fabrications déjà installées continuent de marcher, et `FABRICATION_MINIMALE` ne bouge pas (plan, partie C). Un lot qui aurait besoin d'un changement de type le propose dans son rapport ; il ne l'écrit pas. Une exception, faite à l'intégration des lots 0 à 6 : `LigneHistorique.phraseDuJour` est retirée (2.11), avant que `GET /api/moi/historique` soit servie, donc sans toucher une fabrication installée.
   - **Les routes pas encore servies** : aucune (état après l'intégration 3, 24 décembre 2026). `POST /api/proche` et `POST /api/cercle/titres`, lot 4, et `GET /api/moi/titres` et `GET /api/moi/historique`, lot 6, sont servies depuis l'intégration des lots 0 à 6 ; `POST /api/cercle/quitter`, lot 7, module `quitter`, depuis l'intégration 3. Chacune a un test socle qui en obtient un statut 200 et des données : `tests/socle/cercle-vu.test.ts`, `tests/socle/moi-entier.test.ts`, `tests/socle/quitter.test.ts`.

     La seule liste qui fait foi est dans `tests/socle/serveur-http.test.ts` (`PAS_ENCORE_SERVIES`), une route par ligne : un test vérifie que le serveur sert toutes les autres routes `/api/` du contrat, et aucune de celles-ci. Le lot qui sert une route retire sa ligne. **Limite** : « servie » veut dire « présente dans la table ». Une coquille qui lève `PasEncoreConstruit` répond toujours `introuvable`, et passe pourtant ces tests. Le lot qui sert une route ajoute donc un test socle qui en obtient une vraie réponse : un statut 200, avec des données (revue de code du lot 0, constat 1).
   - **Ce qui restait à servir dans des routes déjà servies** est servi depuis l'intégration 3 (24 décembre 2026) : les étapes `badge` et `phrase_semaine` (lot 3, 2.9) ; l'appel du calcul des tempéraments du dimanche (`figerLesTemperaments`, lot 1, appelé par le lot 3 ; 2.9 et 2.11) ; `premierCercle` faux (lot 7, 2.6). Les barres, les tempéraments sous les visages et `titresPasses` dans `Cercle` (lot 4, 2.6), et « actif » au sens de la pause (lot 2, 2.6 et 2.8), le sont depuis l'intégration des lots 0 à 6.
   - **Qui écrit quoi.** Seuls le lot 0 et l'intégration écrivent ce contrat, `src/serveur/routes.ts` et `src/serveur/routes/index.ts` (le registre) ; les lots leur envoient leurs changements. Les modules `proche` et `quitter` ont été ouverts par le lot 0 sous leur forme minimale, décrite en tête de chaque fichier : le lot 4 a remplacé `proche`, le lot 7 `quitter`.
   - **Les migrations** : un numéro est réservé à chaque chantier, avec les règles pour s'en servir (`DECISIONS-TECHNIQUES.md`, en tête). Ce contrat n'écrit aucun numéro. Les numéros des migrations des lots 3 et 7 sont fixés à l'intégration 3 (24 décembre 2026).
   - **Les mots** : le lot M du plan (UX et Juridique) recopie les maquettes validées (4.1, 4.3, 5.2, 5.3, 5.5, 5.7, 5.9, 5.10), telles que les amendent l'annexe de `produit.md` (D-030, D-052), D-104 point 4, D-106 et D-112 ; refait la confirmation de Quitter ; et réécrit les passages de « Qui, durée, droits » qui annoncent une mise à jour (portrait vu du cercle, tempéraments, Le Pas de Côté, Le Sans-Faute), sans toucher aux engagements ratifiés (D-077 point 7, D-079 point 2). Juridique dit si la carte d'accord change : une carte nouvelle redemande l'accord de chaque joueur (2.3). D'ici là, les lots posent `A_ECRIRE`, qui bloque la fabrication : rien ne part incomplet (point 3).
   - **Lectures posées par le lot 0, à confirmer** (les règles ne disent rien, la plus prudente est prise) :
     - les barres du Cercle placent ton propre curseur comme le voit le cercle, et non ton portrait entier (2.6 ; moteur : `vueDuCercle`). Sur l'écran d'un proche, ton curseur est ton portrait entier (2.10), alors que les barres du Cercle te placent comme le cercle te voit (2.6) : le même soir, tu peux être net en 4.3 et « Encore flou » en 4.2. Les deux lectures vont ensemble à Game design (règle 19) ; UX est prévenu. Les huit paires de 4.3 comprennent les tensions que Moi ne montre pas encore (D-104 point 4) ;
     - `POST /api/proche` sur son propre `membre` répond `introuvable` (2.10) ;
     - les règles ne disent pas si Le Sans-Faute et Le Pas de Côté s'annoncent dans un cercle qui a dormi (2.9, étape 4 ; règle 5) : à Game design.
   - **Lectures du lot 0 qui ne sont plus à confirmer** :
     - la marque de `premierCercle` n'est pas un `ObjetVu` : l'application ne peut pas l'envoyer (2.6). Construite par le lot 7 : `cercle_quitte` dans la table `vu`, hors de `OBJETS_VU` (`src/contrat.ts`) ;
     - Mes titres d'un cercle quitté, et L'Original et Le Pont d'un cercle quitté (2.11). Tranché par le porteur : D-121 points 1 et 3 ; L'Original et Le Pont partent avec le cercle (D-115 point 11 bis, lu par le porteur sans objection, D-121 point 4). Le Mesuré et Le Tranché restent tant qu'il a un cercle ; ils sont effacés quand il quitte son dernier cercle, et se recalculent le dimanche s'il rentre dans un cercle, sans la marge des 4/5 (D-121 point 3, qui modifie la règle 13 pour ce seul cas).
   - **Reste au porteur** (D-110 point 3, D-102 point 3) :
     - la connexion par e-mail, due avant la sortie (D-110 point 1) : la route existe (2.5), mais `voies.email` reste faux tant que le domaine n'est pas acheté, prix d'abord (D-063), et que le porteur n'a pas posé ses réglages chez l'hébergeur ; les phrases de Scaleway de « Qui, durée, droits » restent dues (point 4) ;
     - la raison écrite sous « Autre », à l'étude : elle n'est pas dans ce contrat. Elle toucherait la règle 7, C-001, D-027 et `POST /api/repondre`. Aucun lot ne la construit sans la réponse du porteur ; la phrase « le contrat ne fait que grandir » vaut hors de ce cas ;
     - le moment de l'envoi à Apple, et un premier passage ou non de sa relecture avant la version complète : hors de ce contrat, rappelé pour mémoire.
   - **Reste au porteur, et touche ce contrat** : garder huit tensions ou passer à sept (D-081 point 5 ; étendu par D-097 point 4 à une seconde tension presque absente ; D-104 point 4 : la question reste au porteur). Le contrat dit « huit » pour les barres (2.6), les paires de curseurs d'un proche (2.10) et les curseurs de Moi (2.11). Sept tensions changeraient ces trois listes, la liste des tensions elle-même (`TENSIONS`, dont vient `CodeTension`), et la base : `portrait_dimanche.nettes` garde les tensions déjà annoncées, encore nettes, en huit bits (`src/base/migrations/0001-tables.sql`).

## 10. Limites et doutes

- **Le soir sans texte** : l'annonce et les champs ne se voient que dans Chrome tant qu'une fabrication nouvelle de l'application n'est pas sur les iPhone ; le message, lui, part partout dès la mise en ligne du serveur. Un retrait urgent qui vide ce soir, le jour même, rend aussi à demain soir la liberté de recevoir un texte : ce cas, rare, n'est pas annoncé. Les tests avec base de ces changements n'ont pas tourné là où ils ont été écrits.

- **Ce contrat n'a été essayé par aucun écran.** L'étape 1 le mettra à l'épreuve : des champs manqueront sans doute, et chaque ajout repassera par la liste fermée.
- **Aucun vrai iPhone n'entre dans nos tests, sauf celui du porteur.** Les liens universels, les deux feuilles de connexion, le trousseau et l'extension de réception ne se prouvent que sur un iPhone.
- **Le vérificateur de connexion** protège contre un code intercepté, pas contre un iPhone déjà compromis. C'est la limite ordinaire d'une application.
- **Le dépôt est public** : les identifiants des textes, les textes et leurs votes à venir y sont lisibles. Un joueur curieux peut y chercher le vote d'un texte avant 18h. Limite déjà dite au porteur.
- **La révélation par étapes** donne au serveur l'ordre et la reprise. Si une étape disparaît pendant qu'on la lit (un départ), l'écran ouvert la garde jusqu'à « Suivant » ; à la reprise suivante, elle n'est plus là.
- **Le cercle de démonstration** vit dans la même base que les vrais cercles. Le cloisonnement (P-25) le sépare comme n'importe quel cercle ; sa marque l'écarte des mesures.
- **À observer avec de vraies personnes** :
  - combien d'invités vont au bout des gestes d'installation depuis l'App Store (`iphone_sans_application` contre liens ouverts dans l'application) ;
  - si le lien ouvre bien l'application depuis une messagerie ;
  - si la feuille de Google est comprise ;
  - si la feuille d'Apple à « Tout effacer » rassure ou inquiète ;
  - si la réponse reprise d'un joueur qui rejoint un second cercle se comprend ;
  - si la reprise de la révélation au bon endroit est remarquée.

## 11. Annexe : les mots fixes écrits par UX en phase 0, gardés

*Recopiés de la livraison d'UX (15 octobre 2026), pour que les étapes suivantes les trouvent dans le dépôt ; ils iront dans `textes.js`. « / » sépare deux éléments ; {pseudo} est une variable. N5, N6 et N14 n'y sont pas : la carte est tranchée par D-061 (son texte est dans `docs/etape-6/contenu-test.md`), N6 et N14 sont à compléter (partie 9). Les mots encore à écrire sont listés en partie 9.*

- **N18, pas de réseau** :
  - l'application s'ouvre sans réseau, rien n'est chargé (écran entier, sans barre d'onglets) : « Pas de connexion » / « Elenchos a besoin d'internet pour afficher le jeu. Il s'affichera dès que la connexion revient. » / « Réessayer » ;
  - le réseau se coupe pendant la partie (bandeau en haut, tant que dure la coupure) : « Pas de connexion. Elenchos réessaie tout seul. » ;
  - un geste n'est pas parti (sous le bouton ; le choix reste affiché et ne peut plus changer) : « Pas encore envoyé : pas de connexion. Garde Elenchos ouvert, ça partira dès que le réseau revient. » ;
  - le réseau est là, mais le jeu ne répond pas (même bandeau) : « Elenchos ne répond pas. Réessaie dans un moment. » (D-118 point 10 a, qui modifie ce tiret ; la même phrase sert de titre à l'écran entier de l'ouverture, avec « Réessayer » ; l'ancienne ne reste nulle part, D-119 point 5 e).
  - Le premier bandeau quand le téléphone sait qu'il n'a pas de réseau, le second pour tous les autres échecs. Encre sur fond lin, sans rouge (D-012) ; lu par VoiceOver dès qu'il apparaît ; il ne cache jamais le bouton principal.
- **Vue de secours** : « Elenchos n'a pas pu démarrer. » / « Ce n'est pas une erreur de ta part. Ferme Elenchos, puis rouvre-le. Si ça recommence, préviens la personne qui t'a envoyé le lien. »
- **Ligne de l'écran Inviter** (1.14 et 4.2, sous le bouton d'envoi) : « Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un. »
- **N15, cercle complet** :
  - premier moment, le lien s'ouvre sur un cercle déjà à dix : « Ce cercle est complet » / « Un cercle compte dix membres au plus : tu ne peux pas y entrer. » / « Tu peux le dire à {pseudo}. » ;
  - second moment, le cercle s'est rempli pendant l'entrée : « Ce cercle est complet » / « Le cercle de {pseudo} s'est rempli pendant que tu jouais. Dix membres, c'est le maximum : tu ne peux pas y entrer. » / « Tes réponses sont effacées dans 7 jours. » (pour un joueur provisoire seulement ; un joueur inscrit garde ses réponses).
- **Refus après 18h** : Répondre ou raison (`texte_ferme`) : « Ce texte s'est fermé à 18h. Ta réponse n'a pas été prise. » / « Continuer », vers la révélation ; Deviner (`manche_fermee`) : « La manche s'est fermée à 18h, telle qu'elle était. » / « Continuer ».
- **Texte corrigé** : sur la fiche, la ligne d'erratum faite par le serveur, « Corrigé le {date} : {ce qui a changé}. » (exemple : « Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai. ») ; dans l'Historique, sous la réponse, si `corrige` : « Texte corrigé après ta réponse. »
- **Message d'arrivée** : `MESSAGES_ARRIVEE` (2.13), titre « Elenchos » ; à relire par Juridique.
- **La ligne de la révélation** (`revoirRevelation`) : « Finir la révélation › » / « Revoir la révélation › ».
- **Écran du code (1.9)** : e-mail, objet « Ton code Elenchos : 482913 », corps « Ton code : 482913. Il est valable 15 minutes, une seule fois. Tu n'as rien demandé ? Ignore ce message. » ; à l'écran, « Code envoyé à {adresse} » (ou « Code envoyé » si l'application a été fermée entre-temps), les messages d'erreur de la partie 6, « Nouveau code envoyé. » après « Renvoyer le code », et « Rien reçu ? Regarde dans les indésirables. » sous ce bouton.
- **N13** : {prénom} devient {pseudo} ; le jeu ne connaît que le pseudo.
- **Retiré** : « La mise à jour forcée : aucun texte » (phase 0). Elle devient l'écran « Mise à jour requise », qui a des mots (partie 9).

## 12. La porte web

*Back-end, 22 décembre 2026, d'après le cahier de construction (`docs/etape-6/android-construction.md`, qui fait foi) et D-094 (« Navigateur, tout de suite »). Les points C1 à C11 sont ceux du cahier, tels que le serveur les tient. Front-end s'y tient pour `jeu/web/` et la branche « porte web » de `jeu/public/`. Les types sont dans `jeu/src/contrat.ts` (`EnvoiAbonnementWeb`, `MessageWeb`, `Etat.message.cleWeb`) ; les choix techniques, dans `DECISIONS-TECHNIQUES.md`, partie 6. Les preuves : `tests/socle/porte-web.test.ts` (avec base) et `tests/socle/porte-web-sans-base.test.ts`.*

### Le réglage, et la règle 0

- **`VOIE_WEB=oui` allume la porte.** Toute autre valeur, ou aucune, l'éteint, sans rien signaler.
- **Éteinte, rien ne change** (règle 0 du cahier). `/jouer/…` et `/preparer-message` répondent comme une adresse inconnue : 404, sans corps, « (autre) » au journal. `POST /api/abonnement/web` répond comme une route inconnue (`introuvable`). L'en-tête `Elenchos-Porte` est ignoré. `GET /api/etat` est le même, sans `cleWeb`. Google revient toujours à `elenchos://connexion`. Les clés VAPID ne sont ni lues ni signalées. La page d'invitation est la même, octet pour octet. Aucun message ne part vers un navigateur, et la file d'Apple est celle d'avant.
- **Allumée sans les deux clés VAPID**, la porte marche, sans message de 18h : `message.disponible` est faux, et le démarrage nomme les deux réglages (C9).

### C1. La page

`GET /jouer/` et `GET /jouer/connexion` servent la même page : `jeu/public/index.html`, réécrite une fois, au démarrage, sans toucher au fichier.
- La marque de l'adresse (`__ELENCHOS_SERVEUR__`, deux fois) est remplacée par l'adresse publique.
- Juste avant le premier `<script`, dans cet ordre :
  - `<link rel="manifest" href="/jouer/manifest.webmanifest">` ;
  - `<meta name="elenchos-fabrication-web" content="N">`, où N est le numéro de fabrication minimal en vigueur (`FABRICATION_MINIMALE`) ;
  - `<meta name="elenchos-version-web" content="V">`, où V est la version de la porte : l'empreinte de `index.html` et de chaque fichier servi (C2), avec son chemin, en 27 signes base64url. Elle change dès qu'un fichier servi change, est ajouté ou retiré. Le garde-fou du message de 18h y lit « la version suivante » (C2) ;
  - `<script type="importmap">{"imports":{"/jouer/natif.js":"/jouer/natif-web.js","/jouer/textes/web.js":"/jouer/textes-web.js"}}</script>`. L'interface importe `./natif.js` ; dans le navigateur, c'est `natif-web.js` qui répond. De même pour les mots du navigateur : dans l'application, `textes/web.js` est un module vide ; dans le navigateur, c'est `jeu/web/textes-web.js` qui répond (D-094, point 2 : ces mots vivent hors de ce que l'application embarque).
- **La règle de chargement** est celle de `index.html`, plus l'empreinte de la table d'import dans `script-src`, plus `manifest-src 'self'` et `worker-src 'self'`. Elle est écrite dans la page, et répétée en en-tête avec `frame-ancestors 'none'` en plus (une règle écrite dans la page ne peut pas le porter). Les deux s'appliquent ensemble.
- `Cache-Control: no-cache` et une empreinte (`ETag`) : le navigateur garde la page, mais redemande à chaque ouverture si elle a changé (304 sinon).
- Une `index.html` qui n'a pas la forme attendue (pas exactement deux marques, pas exactement une règle de chargement, pas de `script-src`) n'est pas réécrite à moitié : le journal dit « porte web impossible », et le jeu démarre comme réglage éteint (ni page, ni route, ni message, ni marque sur la page d'invitation). De même si l'un des quatre fichiers indispensables manque dans `jeu/web/` (`natif-web.js`, `textes-web.js`, `sw.js`, le manifeste), ou si la page d'invitation de la porte ne peut pas se faire (un mot de `WEB.pages` qui manque, `pages/porte-web.js` illisible) : l'application de l'iPhone n'en dépend jamais.

### C2. Les fichiers

- `GET /jouer/<chemin>` sert `jeu/web/<chemin>` s'il existe, sinon `jeu/public/<chemin>`. Ils sont lus une fois, au démarrage : un fichier ajouté ensuite n'existe qu'après un redémarrage (une mise en ligne en fait un).
- **Ce qui passe** : les extensions `.js`, `.css`, `.woff2`, `.webmanifest`, `.png`, `.svg` et `.txt` ; des noms faits de lettres, de chiffres et de « - », « _ », « . », sans « . » au début (ni `..`, ni fichier caché). Jamais une liste de dossier, jamais une page HTML autre que celles de C1, rien après « ? » (P-08).
- `GET` et `HEAD`, `Cache-Control: no-cache` et une empreinte, comme la page. `/jouer` mène à `/jouer/` (308).
- `/jouer/sw.js`, le service worker, est servi avec la règle `default-src 'none'; connect-src 'self'`. Le serveur n'envoie pas `Service-Worker-Allowed` : sa portée est `/jouer/` au plus.
- Le serveur ne lit jamais l'agent du navigateur. Sur un iPhone, un iPad ou un ordinateur, c'est le script de la page qui choisit ce qu'il montre (Front-end). Sur Android, hors de Chrome, la page montre N2 avec « Ouvre cette page dans Chrome » (`WEB.horsDeChrome`, mots d'UX), sans aucun échange, et garde le lien dans son adresse (revue de la fusion, constat 7) : la fenêtre intégrée d'une messagerie (« ; wv) » dans l'agent), avec le menu puis le secours ; un autre navigateur qui se nomme dans son agent (Firefox, Samsung Internet, Edge, Opera et les autres de `AUTRES_NAVIGATEURS`, `web/natif-web.js`). L'onglet de Chrome qu'ouvre une messagerie (« Custom Tabs ») est Chrome, et passe. Garde-fou (UX, `porte-web-garde-fou-ux.md`, partie 1 ; D-099, point 2, modifié) : un abonnement dont l'adresse n'est pas sur `fcm.googleapis.com` (C7) n'est pas envoyé. La page garde d'abord une marque sans donnée (`elenchos.message-impossible`, qui ne porte que la version de C1), retire l'abonnement sans l'attendre (5 secondes au plus), et le dit dans le bloc du message et dans les Réglages, à la place de l'interrupteur (`WEB.message.impossible`) ; le jeu reste jouable. Dans la même version, plus aucun abonnement n'est demandé ; à la version suivante, la page réessaie une fois, seule, et un abonnement chez Google part au serveur. « Me déconnecter » et « Tout effacer » retirent la marque ; une session disparue sans geste de la page aussi, quand la page retire l'abonnement du navigateur (C7).

### C3. La porte

- **À chaque échange, la page envoie** `Elenchos-Porte: web`, `Elenchos-Fabrication` (la valeur de la marque `elenchos-fabrication-web`), `Elenchos-Ecrans` (la génération de ses écrans, un entier, `GENERATION_DES_ECRANS_WEB` de `public/client.js` ; 1 depuis l'intégration 3) et, s'il y a une session, `Authorization: Bearer {jeton}`.
- **`Elenchos-Ecrans`.** Une page Chrome restée ouverte sur une version d'avant tourne avec les écrans de son chargement : elle n'envoie pas cet en-tête. Le serveur ne sert un état ou une forme nouvelle qu'à une page qui le porte, au moins à la génération qui le connaît, comme il ne le sert à l'application qu'à partir de la première fabrication qui le connaît : `defi_arrete` (`connaitDefiArrete`, `routes/entree.ts` ; sinon `dehors`) et l'étape de la phrase de la semaine sans curseur (`connaitPhraseSansCurseur`, `routes/revelation.ts` ; sinon, ce dimanche-là, pas d'étape de la phrase). Mal formé ou absent, il n'est pas lu : la page est une page d'avant. Il n'est lu qu'avec `Elenchos-Porte: web` ; l'application ne l'envoie pas. Il ne refuse rien : `FABRICATION_MINIMALE` reste le seul moyen de demander une mise à jour, et il vaut pour l'iPhone aussi (Back-end, annonce-integration3-backend.md, question 5).
- Une demande qui porte `Elenchos-Porte: web`, venue de l'adresse publique, est de la porte web. Toute autre valeur de cet en-tête est refusée (`requete_invalide`), comme cet en-tête venu de l'application. L'application ne peut pas l'envoyer : il n'est pas dans les en-têtes permis de sa demande préalable (1.7).
- Sans cet en-tête, une demande de l'adresse publique n'est pas de la porte web.
- `mise_a_jour_requise` (426) est le même ; sur la porte web, la page dit de la recharger (mots d'UX).

### C4. L'origine

Porte allumée, une demande sans `Origin`, mais avec `Sec-Fetch-Site: same-origin`, vaut l'adresse publique. Chrome n'écrit pas `Origin` sur un `GET` vers sa propre adresse ; `Sec-Fetch-Site` est posé par le navigateur, et aucune page ne peut le changer. Toute autre valeur, ou aucune, reste refusée (`origine_refusee`). Rien ne change pour l'application.

### C5. L'état

Sur la porte web :
- `voies.apple` est faux, dans `GET /api/etat` comme dans `GET /api/compte`. `POST /api/connexion/debut { voie: 'apple' }` répond `indisponible`.
- Google et l'e-mail suivent les réglages, comme aujourd'hui.
- `message` vaut `{ disponible: true, cleWeb }` quand les deux clés VAPID sont posées : `cleWeb` est la clé publique d'envoi (65 octets en base64url), que la page donne au navigateur (`applicationServerKey`). Sans elles, `{ disponible: false }`.
- L'application reçoit exactement ce qu'elle recevait : jamais de `cleWeb`.

### C6. La connexion avec Google

- **`POST /api/connexion/debut`** venu de la porte web inscrit `porte = 'web'` dans `connexion_en_cours`, et son état commence par `web-`. La réponse a la même forme ; `schemaRetour` y vaut toujours `elenchos`, et la page l'ignore.
- **Au retour de Google**, le serveur mène à `{adresse publique}/jouer/connexion#code={code}` (le code d'une minute, après « # », jamais envoyé au serveur par la navigation), là où l'application reçoit `elenchos://connexion#code=…`. Sans code (connexion perdue ou échue, état inconnu), il mène à `/jouer/connexion`. Un état `web-` suffit pour ne jamais mener un navigateur à `elenchos://`, même si la connexion n'est plus en base.
- **La suite ne change pas** : la page envoie `POST /api/connexion/echanger { code, verificateur }`.
- **Le jeton rangé est commun** aux onglets du navigateur et à la fenêtre de l'icône installée (D-109 ; avis d'UX, `docs/etape-6/rapports/porte-web-deconnexion-ux.md`, ajusté à ce qui est construit). Dans l'application, le trousseau n'est qu'à elle : rien de ce qui suit ne change pour elle.
  - **Sans geste du joueur** (un `non_connecte`, une session disparue), une page qui trouve rangé le jeton d'une autre session ne touche ni à ce jeton, ni à l'abonnement du navigateur, ni à la marque du garde-fou. Un `non_connecte` n'efface le jeton rangé que s'il est encore celui que la demande a envoyé ; une page qui n'a plus de jeton n'en efface aucun. Une session disparue, que l'état relu dit `aucune` sans 401, suit la même règle : la page efface le jeton rangé s'il est encore le sien, l'oublie elle-même (plus aucune de ses demandes ne porte le jeton mort ; seconde revue de code de D-109, constat E), puis retire l'abonnement du navigateur (C7) ; une autre page qui tenait une autre session suit alors à son retour, ou tout de suite si elle entend le changement, au lieu de jouer sans message de 18h (revue de code de D-109, constat 1). Une session qui change de sorte sous le même jeton n'est pas disparue au sens de cette règle : un invité devient `compte`, puis redevient `provisoire` si son entrée dans le cercle est refusée. Son jeton vit, et reste rangé (seconde revue de code de D-109, vu en faisant le constat E).
  - **« Me déconnecter », touché et confirmé, déconnecte tout le navigateur**, depuis n'importe quelle page, même une page qui a perdu son jeton : la page envoie `POST /api/deconnexion` (le serveur ferme la session du jeton envoyé, s'il y en a un, et répond `ok` même sans session), puis le jeton rangé part, quel qu'il soit, puis l'abonnement du navigateur et la marque. Si le jeton rangé, lu avant de partir, n'est pas celui de la page, sa session est fermée aussi au serveur : une seconde `POST /api/deconnexion`, avec ce jeton, sans faire attendre l'écran (revue de code de D-109, constat 4). Le geste ne passe pas par les gardes du point précédent. Si le stockage refuse l'effacement, l'abonnement et la marque partent quand même, et la session du jeton resté rangé est fermée au serveur. C'est ce que dit l'écran (« Sur ce téléphone… »).
  - **Les autres pages suivent à leur retour au premier plan** (`visibilitychange`, ou le retour par « précédent »), **ou tout de suite si elles entendent le changement** : le navigateur donne l'événement `storage` aux autres pages ouvertes de la même adresse quand une page retire le jeton rangé ; deux pages visibles ensemble, par exemple, n'ont pas de retour à attendre (revue de code de D-109, constat 5). Seule la clé du jeton compte ; une page sans jeton (l'accueil, une connexion en cours) ne bouge pas. Une page qui tient encore un jeton et trouve un stockage lisible sans aucun jeton fait ce que ferait sa prochaine ouverture à froid. Elle oublie son jeton, sans toucher au stockage, et le jeu quitte l'écran aussitôt. Elle ferme sa session au serveur si le réseau le permet (`POST /api/deconnexion`, avec le jeton qu'elle vient d'oublier, sans faire attendre l'écran). Puis elle montre l'accueil, ou sans réseau l'écran du réseau, jamais le jeu. Elle ne retire ni l'abonnement ni la marque : la page qui a vidé le stockage s'en est chargée. Un stockage absent ou qui refuse la lecture, ou une valeur qui n'est pas un jeton, ne déconnecte jamais une page.
  - **Limites, dites.**
    - *Le jeton d'une autre session rangé.* Une page qui le trouve reste connectée : après « Me déconnecter » puis une nouvelle connexion dans une autre page, une page restée sur une session plus ancienne la garde jusqu'à sa prochaine ouverture à froid.
    - *Le stockage vidé sans geste : le comportement retenu.* À l'inverse, une autre page qui efface son propre jeton mort, après un `non_connecte` ou une session disparue lue par l'état, vide aussi le stockage. Une page qui tenait une autre session vivante la quitte alors, à son retour ou tout de suite si elle entend le changement, comme à sa prochaine ouverture à froid. C'est voulu : c'est le moindre mal (revue de code de D-109, constat 2). La page qui a effacé son jeton retire aussi l'abonnement du navigateur, et il n'y en a qu'un par navigateur. Si l'autre page restait, elle jouerait sans message de 18h, sans le savoir. En suivant, elle montre l'accueil, et la reconnexion rend le message. Ce cas s'écarte de la phrase de D-109 point 1 selon laquelle un événement sans geste ne touche jamais à la session vivante d'une autre page : D-113 la précise. Ces deux premiers cas demandent deux connexions séparées dans le même navigateur.
    - *Les sessions fermées au serveur.* Le geste ne ferme au serveur que la session de la page qui le fait et celle du jeton rangé ; celle d'une troisième page se ferme à son retour, ou tout de suite si elle entend le changement. Une page qui ne revient pas, ou qui revient sans réseau, laisse sa session ouverte au serveur jusqu'à son terme, sans que son jeton reste nulle part dans le navigateur.
    - *Une connexion pendant le retrait du geste.* Après « Me déconnecter », le retrait de l'abonnement du navigateur dure 5 secondes au plus. Si une autre page finit une connexion pendant ce temps, elle peut envoyer au serveur cet abonnement, que le retrait emporte ensuite : l'attente d'un retrait en cours (`memoire.retrait`) ne vaut que dans une même page. Cette page reste alors sans message de 18h jusqu'à sa prochaine ouverture à froid, qui renvoie l'abonnement. Vu dans le code (revue de code de D-109, constat 6), pas joué par un test.
    - *Une page sans session ne reprend pas un jeton rangé.* Après « Me déconnecter », si une autre page se reconnecte, une page restée à l'accueil y reste, à son retour comme quand elle entend le changement, alors que le navigateur est de nouveau connecté. Sa prochaine ouverture à froid reprend le jeton (revue de code de D-109, constat 7).
    - *Le stockage qui refuse l'effacement.* Une autre page qui tient le jeton resté rangé ne trouve pas le stockage vide : elle ne suit pas à son retour. Le geste a fermé sa session au serveur : elle relit l'état, y trouve sa session disparue, et montre l'accueil. Si cette fermeture n'a pas atteint le serveur, elle reste connectée sans l'abonnement du navigateur, et la prochaine ouverture à froid retrouve la session, abonnement compris (revue de code de D-109, constat 7).
    - *« Tout effacer » en vol quand une autre page se déconnecte.* Une page suit la déconnexion même pendant un de ses propres gestes. Si « Tout effacer » est en vol quand une autre page fait « Me déconnecter », la fermeture de la session peut atteindre le serveur avant l'effacement. Le serveur répond alors `non_connecte`, sans rien effacer (`POST /api/tout-effacer`, comme pour une session morte). La page de « Tout effacer » a déjà suivi la déconnexion et montre l'accueil ; à la réponse, elle montre « Rien n'a été effacé. », ce qui est vrai, jusqu'à « Fermer » (2.12). Il faut deux gestes, dans deux pages, au même instant. Vu dans le code (seconde revue de code de D-109, constat F) ; joué par un test depuis l'intégration 1 (`tests/navigateur/porte-web.test.ts`, « « Tout effacer » en cours d'envoi dans un second onglet, « Me déconnecter » dans l'icône »).
- **Écart à 1.7, écrit ici** : sur la porte web, le vérificateur et le but survivent à la navigation vers Google dans `sessionStorage`, 10 minutes au plus, effacés à la lecture (Front-end). C'est la seule chose gardée par le navigateur en plus du jeton de session.
- La page ne charge rien de Google : la connexion est une navigation, faite après un toucher (P-10).

### C7. L'abonnement au message

`POST /api/abonnement/web { adresse, cles: { p256dh, auth } }`, avec une session, sur la porte web seulement. Réponse : `{ abonne: true }`.
- **`adresse`** est l'`endpoint` de l'abonnement que donne le navigateur. Elle doit être en `https://`, sur la seule `fcm.googleapis.com` (Chrome), sans identifiant, sans port autre que 443, sans « ? » ni « # », telle quelle (une adresse que la lecture changerait est refusée), et son chemin a de 16 à 1 000 signes parmi les lettres, les chiffres et `_ : / -`. Les services des autres navigateurs (Firefox, Edge, Safari) sont refusés (Juridique). Le serveur n'en garde que le chemin.
- **`cles`** sont les deux clés de chiffrement du navigateur, en base64url, avec ou sans « = » : `p256dh`, 65 octets (une clé publique P-256 non compressée, qui doit être un point de la courbe) ; `auth`, 16 octets.
- **Un abonnement par session**, donc par appareil connecté. Renvoyé à chaque ouverture, il ne change rien ; un nouveau remplace l'ancien sur la même ligne.
- **Les erreurs** : `non_connecte` (401) sans session ; `indisponible` (503) hors de la porte web, ou sans les deux clés VAPID ; `abonnement_invalide` (422) pour une adresse ou des clés qui ne passent pas ; `requete_invalide` (400) pour un champ manquant, en trop ou d'un autre type.
- **Il est retiré** à la déconnexion (il part avec la session), par « Tout effacer » (il part avec le joueur), et quand le service répond 404 ou 410. Ses envois partent avec lui.
- **Celui du navigateur, la page le retire elle-même** (`desabonner`, 5 secondes au plus ; Front-end) : à « Me déconnecter », toujours, quel que soit le jeton rangé (C6) ; à « Tout effacer » ; et quand l'état relu ne connaît plus la session sans geste d'ici, échue ou effacée depuis un autre appareil (revue de code de l'intégration du 24 décembre 2026, constat 3). La marque du garde-fou part avec lui (D-109, point 2). Après un 404 ou un 410, non : la page ne le sait pas. Dans l'application, rien de cela n'existe.
  - **Après une session disparue**, la page range d'abord le nouvel état et dessine l'écran ; le retrait suit, sans le faire attendre, et un abonnement demandé entre-temps attend sa fin. Il ne se fait pas si le jeton a changé dans la page depuis la lecture de l'état, ni si le stockage du navigateur range le jeton d'une autre session : un autre onglet, ou l'icône installée, y a ouvert la sienne, et ils partagent le même abonnement (revue de ses corrections, constats A et B). Quand il se fait, le jeton rangé, s'il est encore celui de la page, part d'abord (C6).
- La route d'Apple (`POST /api/abonnement`) ne change pas.

### C8. L'envoi

- **Le message de 18h** part aussi vers chaque navigateur abonné, dans une file à part. Elle est lancée à chaque réveil du créneau sans être attendue, avec ses propres ouvriers (8), et 15 secondes au plus par envoi : elle ne retarde jamais celle d'Apple. Un verrou par soir et par abonnement (« jamais deux fois »). Deux abonnements au même chemin (deux comptes dans un même navigateur) ne font partir qu'un message. Le message coupé dans les Réglages l'arrête aussi. « Message envoyé » se compte quand le service accepte (201). La requête d'Apple reste telle quelle.
- **L'annonce d'arrivée** part de même vers chaque navigateur de l'invitant, en même temps que vers Apple.
- **Un soir sans texte**, la file du web suit la même règle qu'Apple (2.13), sur la même lecture du calendrier, faite une fois par réveil pour les deux files : le même texte de `MESSAGES_18H_SANS_TEXTE`, et rien, sans verrou, à qui rien ne se révèle.
- **Le contenu** est `MessageWeb`, le même texte que pour Apple (`MESSAGES_18H`, `MESSAGES_18H_SANS_TEXTE`, `MESSAGES_ARRIVEE`) :
  `{ "notification": { "title": "Elenchos", "body": "…", "lang": "fr", "navigate": "{adresse publique}/jouer/", "data": { "envoi": "{uuid}" } } }`.
  Sans la clé `web_push`, le navigateur ne l'affiche pas de lui-même : il le donne au service worker (`web/sw.js`, événement `push`), qui l'affiche (`title`, 80 signes au plus ; `body`, 300 au plus ; `lang`), prévient `POST /api/recu { envoi }` (un `envoi` qui n'est pas un UUID n'est pas signalé), et au toucher ramène l'onglet du jeu, ou ouvre `navigate`. `navigate` est une adresse entière : le service worker ne l'ouvre que si elle est de la même origine que lui et sous `/jouer/`, sinon il ouvre `/jouer/`. Un contenu illisible, ou trop long, affiche un message de repli, sans `envoi`.
- **Il est chiffré pour ce seul navigateur** (RFC 8291, `aes128gcm` ; P-06 revient en vigueur pour le web) : Google l'achemine sans pouvoir le lire. Le serveur se présente au service par un jeton signé avec la clé privée VAPID (RFC 8292 ; `aud` `https://fcm.googleapis.com`, `sub` l'adresse publique, 12 heures). Durée de vie du message : 30 minutes ; urgence haute ; aucune redirection suivie.
- **La réception** : `POST /api/recu { envoi }`, envoyé par le service worker (même adresse : son `Origin` est l'adresse publique), sans session, répond 204 comme pour l'extension d'Apple. Porte allumée, un numéro inconnu d'Apple est cherché parmi les envois par le web. « Message reçu » ne compte que le message de 18h, une fois.
- **Gardé 7 jours**, comme les envois d'Apple, puis effacé par le ménage. « Emporter mes données » montre le navigateur abonné et ses envois, sans adresse ni clé.

### C9. Les clés

- **`VAPID_CLE_PUBLIQUE`** (65 octets en base64url, 87 signes, qui commencent par « B ») et **`VAPID_CLE_PRIVEE`** (32 octets, 43 signes) se posent chez Scalingo, par le porteur. Les agents ne voient jamais la clé privée (D-048).
- Lues seulement si `VOIE_WEB=oui`. Elles doivent aller ensemble : le serveur recalcule la clé publique à partir de la privée. Absentes, illisibles ou dépareillées, elles sont nommées au démarrage, et la porte marche sans message.
- Le journal du démarrage dit `{"evenement":"demarrage","detail":"porte web","nombre":1}` (1 : avec message ; 0 : sans), jamais une valeur.
- **Les tirer** : la page `GET /preparer-message`, servie seulement porte allumée et clés absentes, tire la paire dans le navigateur du porteur et n'envoie rien (aucun échange permis par sa règle de chargement). Ou, avec Node, `node outils/cles-message-web.ts`, sans réseau. Le guide du porteur : `docs/etape-6/sortie/porte-web-allumer.md` (il remplace `docs/etape-6/porte-web-cles-pas-a-pas.md`).
- **Changer la paire** rend caducs tous les abonnements des navigateurs : la page doit se réabonner quand `cleWeb` n'est plus celle de son abonnement (Front-end).

### C10. L'invitation

Porte allumée, et seulement alors (intégration, 22 décembre 2026) :
- **le script de la porte** : la page d'invitation porte `<script src="/pages/porte-web.js"></script>` dans son en-tête, avant `invitation.js` et sans `defer`, et le serveur sert `/pages/porte-web.js` (Front-end), avec la même règle de chargement que les autres fichiers des pages. Sur Android, ce script cache la page avant qu'elle se dessine ; `invitation.js`, qui ne change pas, compte la visite (`android`) ; puis le script mène à `/jouer/#lien=<jeton>` (`location.replace`). Ailleurs, il ne fait rien. `invitation.js` ne lit toujours jamais l'adresse. Le jeton reste après « # » : il n'est jamais envoyé au serveur par la navigation, et la page du jeu le retire de l'adresse (`history.replaceState`) ;
- **ses mots** (`WEB.pages`, `web/textes-web.js`, mots d’UX) : l'aperçu du lien (`og:description`, `description`) sans « sur iPhone », et N2 d'un ordinateur, « Elenchos se joue sur un téléphone. » puis « Ouvre ce lien sur le tien. », sans « tu ne peux pas jouer ». L'aperçu ne sait pas quel téléphone le lit : un iPhone voit aussi ces mots. Le reste de la page, et la page publique `/`, ne changent pas.

Et `/confidentialite`, porte allumée (D-105, point 3 ; Juridique, `docs/etape-6/rapports/partager-chrome-juridique.md`, partie 2) : après les onze parties de `REGLAGES.n6`, inchangées, une douzième, titrée `WEB.pages.confidentialite.titre` (« Si tu joues dans un navigateur », retenu après Juridique et UX, 27 décembre : la page se lit elle-même dans un navigateur, et le « si » dit à qui la partie s'adresse), faite des deux lignes de `WEB.n6.ajouts`, mot pour mot. Ainsi « Ce texte est aussi publié sur le site d'Elenchos » est vrai aussi pour les deux lignes propres au navigateur. Ce titre ne nomme pas Android : la page est la politique de confidentialité que lit Apple. Dans le navigateur, N6 perd aussi trois lignes (`WEB.n6.retirer` : le Mac, l'App Store, le relecteur d'Apple), qui restent dans l'application et à `/confidentialite`.

Porte éteinte, chaque page est celle d'avant, octet pour octet, et `/pages/porte-web.js` répond 404. Une première version mettait une balise `<meta name="elenchos-porte-web">`, que `invitation.js` aurait lue : elle est retirée, `invitation.js` gardant le chemin de l'iPhone sans changement (D-094 ; cahier, règle 0).

### C11. L'accès

Dans le navigateur, on n'entre que par un lien d'invitation ou une session déjà ouverte (D-094, point 3). Sur la porte web, `POST /api/creer` répond `etape_incorrecte` (409), avec ou sans session ; la page n'offre pas « Créer mon cercle ».

Limite, dite : le serveur reconnaît la porte web à l'en-tête `Elenchos-Porte`, que la page écrit elle-même (C3). Ce refus tient donc la page du jeu, pas une personne qui écrit ses propres demandes : sans l'en-tête, depuis l'adresse publique, `POST /api/creer` répond comme à l'application. Aucun serveur ne peut l'empêcher, puisqu'une demande faite hors d'un navigateur écrit l'origine qu'elle veut. La règle protège le parcours, elle n'est pas une clôture.

### Ce qui n'est pas prouvé ici

- La livraison réelle par le service de Chrome : les tests du serveur parlent à un faux service, et vérifient le chiffrement contre l'exemple de la RFC 8291. Depuis l'intégration (22 décembre 2026), `tests/navigateur/porte-web-serveur.test.ts` fait tout le reste dans Chromium, contre le vrai serveur réglage allumé : le message fait par le planificateur, chiffré par le vrai envoyeur, déchiffré avec la clé du navigateur, livré au vrai service worker (`web/sw.js`), affiché, sa réception comptée ; la page d'invitation qui mène au jeu (C10) ; le retour de Google par le serveur jusqu'à la page (C6), Google lui-même étant joué ; les en-têtes de la porte (C3, C4). Restent joués : l'abonnement de Chrome, la page de Google, la fenêtre d'accord de Chrome.
- Le vrai Chrome sur un vrai téléphone Android, et la console de Scalingo du pas-à-pas des clés. Entre autres : que Chrome signale bien le retour à un onglet, ou à la fenêtre de l'icône, par `visibilitychange` ou `pageshow`, et qu'il recharge une page qu'il a retirée de la mémoire (C6, les autres pages qui suivent « Me déconnecter »). Ni que Chrome donne l'événement `storage` entre un onglet et la fenêtre de l'icône. Les tests jouent ce retour, et cet événement, dans Chromium, deux pages ouvertes côte à côte.
- La forme des adresses de Chrome (`/fcm/send/…`, `/wp/…`), écrite de mémoire (DECISIONS-TECHNIQUES, 6.3).

## 13. La coupure en un geste

*Back-end, 23 décembre 2026, d'après D-107 (décidé par délégation, D-102) et le rapport `docs/etape-6/rapports/coupure-en-un-geste.md` (piste a), qui fait foi pour le pourquoi ; corrigé le même jour d'après la revue de code (`rapports/coupure-revue-code.md`, constats 1 à 7), Cohérence (`rapports/coupure-documents-coherence.md`), puis la seconde revue de code (`rapports/coupure-revue-code-2.md`, constats A à G) et la troisième (`rapports/coupure-revue-code-3.md`, constats 1 et 2) ; complété le 24 décembre d'après la revue de code de l'intégration 1 (`rapports/integration-1-revue-code.md`, constat 4 : le message d'arrivée). Le geste du porteur : `docs/etape-6/sortie/lien-coupure.md` ; quand s'en servir : `docs/etape-6/sortie/si-les-donnees-fuient.md`, partie 2. Décisions touchées : D-078 point 3 et D-101 point 2 (le lien devient le premier geste), D-075 point 1 (une fonction de plus dans la première version, que les joueurs ne voient pas) ; D-014 n'est pas touché.*

### Ce que c'est

Un lien que le porteur garde dans sa messagerie : `https://<adresse publique>/coupure#<jeton>`. Le jeton (43 signes base64url, 256 bits) est après « # » : un navigateur ne l'envoie jamais au serveur en ouvrant la page, et aucun journal ne le voit passer. La page lit le jeton, le retire aussitôt de la barre d'adresse et de l'entrée de l'onglet (`history.replaceState` : le bouton retour ne le remontre pas), et demande l'état. L'historique du navigateur, lui, peut garder l'adresse d'origine, jeton compris, comme l'e-mail qui porte le lien. La page garde le jeton le temps de l'onglet (`sessionStorage`), pour qu'un rechargement ne redemande pas le lien, mais seulement s'il est bien formé, et l'efface à toute réponse 403. Seule la dernière demande partie change l'écran et rend les boutons : la réponse d'une demande plus ancienne (partie avec un lien d'avant, ou avec le même lien avant qu'il soit touché de nouveau) n'efface pas le jeton et ne change pas l'écran. Si cette demande ancienne était un geste, il a pu s'appliquer après la plus récente : la page relit alors l'état, une fois, quand plus aucune demande n'est en route (une demande plus récente encore en route montre d'abord sa propre réponse). Cette relecture, si elle échoue, ne remplace pas la dernière réponse du serveur par l'erreur, sauf si le lien est refusé (403). Une page de la même adresse ouverte ensuite dans cet onglet pourrait le lire : il n'y a que les nôtres, et aucune ne le lit. Toucher de nouveau le lien dans le même onglet relit l'état avec ce lien (`hashchange`). Rendue par le cache du navigateur (le bouton retour), la page relit l'état comme à l'ouverture, avec le jeton en mémoire (`pageshow`) : elle ne montre ni un état ancien, ni la question laissée ouverte.

### La page

`GET /coupure` (et `HEAD`) : une page fixe, la même pour tous, sans rien dedans qui dépende de la base. Mêmes règles que la page d'invitation (2.14) : rien d'ailleurs, sans cookie, `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex`. Son script et sa feuille de style : `/pages/coupure.js`, `/pages/coupure.css`. Les mots, écrits par UX (`docs/etape-6/rapports/coupure-mots-ux.md`, réponses 1 et 2), tous dans la page ; le script n'en écrit aucun :

| État | Ce que la page montre |
|---|---|
| Titre | « Couper Elenchos » |
| En attente d'un état | « Un instant… », à l'ouverture, quand le lien est touché de nouveau, et au retour par le cache du navigateur |
| Jeu ouvert | « Le jeu est ouvert. », le bouton « Couper le jeu maintenant », puis « Les joueurs liront « Elenchos ne répond pas. Réessaie dans un moment. » Rien n'est effacé. » (la phrase citée suit D-118 point 10 a) |
| Jeu coupé | « Le jeu est coupé depuis {heure}. », puis « Rouvrez seulement avec l'équipe, une fois la cause de la fuite réparée. », puis le lien « Rouvrir le jeu » |
| « Rouvrir le jeu » touché | À la place du lien : « Rouvrir le jeu pour tous les joueurs ? », le bouton « Oui, rouvrir le jeu », puis le lien « Non, le laisser coupé » |
| Lien faux, retiré, page ouverte sans lien, réseau absent, serveur ou base qui ne répond pas (15 secondes au plus), ou trop de demandes | « Ce lien n'a pas marché. », puis « Vérifiez votre connexion, puis touchez de nouveau le lien de votre e-mail. », puis « S'il ne marche toujours pas, coupez par Scalingo, avec l'équipe. » |

- **« Couper le jeu maintenant »** demande « couper » tout de suite, sans confirmation.
- **« Rouvrir le jeu »** ne demande rien au serveur : seul « Oui, rouvrir le jeu » demande « rouvrir ». « Non, le laisser coupé » revient à l'état coupé sans rien demander. La question prend la place du lien et couvre au moins sa hauteur, et « Oui » commence 40 px sous elle : un second toucher au même endroit tombe sur la question. De plus, « Oui » ne répond pas pendant une demi-seconde après l'apparition de la question : deux touchers à moins d'une demi-seconde d'écart ne l'atteignent pas, quel que soit l'ajustement du toucher par le navigateur. La confirmation est dans la page, jamais dans une fenêtre du système (`confirm`).
- **Le temps d'une demande**, tous les boutons sont éteints, et le bouton touché dit « Un instant… » à la place de son texte.
- **Pour VoiceOver**, les états sont dans une zone `aria-live="polite"`. Quand le lien « Rouvrir le jeu » laisse la place à la question, la question prend le focus ; « Non, le laisser coupé » le rend au lien. Après un geste (« Couper le jeu maintenant », « Oui, rouvrir le jeu »), la phrase du nouvel état prend le focus : « Le jeu est ouvert. », « Le jeu est coupé depuis… », ou « Ce lien n'a pas marché. ». Si le geste a été dépassé, c'est la relecture qui suit qui donne le focus à la phrase de l'état, à sa place.

`{heure}` : « 21 h 04 » le jour même (heure de Paris) ; « le 23 décembre à 21 h 04 » un autre jour (l'année en plus si elle diffère).

### L'échange

`POST /coupure`, corps JSON `{ "jeton": "…", "action": "lire" | "couper" | "rouvrir" }`. Hors de `/api/` : ni l'application ni la porte web ne l'appellent, et ses réponses n'ont pas l'enveloppe du contrat (1.7), sauf ses refus de forme (400, 403 d'origine, 429), qui ont l'enveloppe d'erreur.
- **Réponses** : 200 `{ "etat": "ouvert" }` ou 200 `{ "etat": "coupe", "phrase": "Le jeu est coupé depuis 21 h 04." }` ; 403 `{ "etat": "refuse" }` pour un jeton faux, un lien retiré, une action inconnue ou un corps vide. Un corps illisible (pas du JSON, pas un objet, pas `application/json`, plus de 16 Kio) : 400 (`requete_invalide`), comme pour `/api/` (1.7). Un corps qui n'arrive pas en entier en 10 secondes : 400, et la connexion est fermée. Rien après « ? » : 400 (1.3). D'une autre origine que l'adresse publique : 403 (`origine_refusee`).
- **Le limiteur** ne retient jamais le jeton juste : le serveur le compare d'abord à la dernière empreinte qu'il a lue (en mémoire), et s'il y répond, aucun seau ne compte. Tout autre corps passe par deux seaux à lui, qui ne comptent que les refus : 30 par client et 300 en tout, par quart d'heure ; au-delà, 429 (`trop_de_demandes`). Une base qui ne répond pas n'est pas un refus : la demande n'est pas comptée. La coupure ne puise pas dans les seaux des joueurs. Un lien refait il y a moins de 10 secondes n'est pas encore en mémoire : une avalanche de faux jetons peut le retenir jusqu'à la relecture suivante.
- **Le jeton** n'est gardé nulle part côté serveur : la base garde son empreinte SHA-256 (sans `SECRET_SESSION`, pour que le lien vaille même si ce secret change), et chaque serveur la dernière lue, en mémoire ; elle est comparée à temps constant. Un seul lien vaut à la fois : en fabriquer un retire l'ancien. Si un pas de l'outil échoue après le remplacement, il remet l'ancienne empreinte (« Rien n'a changé. ») ; s'il ne peut pas, il le dit (« Plus aucun lien ne vaut : refaites la ligne. »). Si le retrait échoue, l'outil ne sait pas s'il est fait, et le dit (« Le lien est peut-être déjà retiré : vérifiez avec l'équipe. »).
- **Les délais** : chacune des trois requêtes de la coupure abandonne au bout de 5 secondes, et sa connexion est fermée ; la page attend 15 secondes en tout, puis dit « Ce lien n'a pas marché. ». Les deux écritures, « couper » et « rouvrir », passent chacune dans une transaction courte que la base annule elle-même au bout de 3 secondes (`statement_timeout`, attente d'un verrou comprise). Chaque geste a de plus une échéance d'ensemble, prise à son arrivée : 8 secondes, attente dans la file et attente d'une connexion comprises. Passée avant la validation, le geste est annulé et échoue ; validé avant, il répond en 5 secondes au plus : 13 secondes en tout, ce qui laisse 2 secondes de réseau avant que la page abandonne. Un geste donné pour échoué ne s'applique donc pas ensuite, sauf dans un cas : la base valide le geste, puis sa réponse se perd ou tarde plus de 5 secondes. La page dit alors « Ce lien n'a pas marché. » alors que le geste a eu lieu. Après l'échec d'une écriture, le serveur relit l'état aussitôt (une seule relecture attend à la fois), les autres serveurs dans les 10 secondes qui suivent leur dernière relecture, et la page, rechargée ou touchée de nouveau, montre le vrai état.
- **Couper** deux fois garde l'heure de la première fois. **Rouvrir** un jeu ouvert ne fait rien.
- **Au journal** : la route (`POST /coupure`), le statut, et l'un des détails fermés `jeu coupe`, `jeu rouvert`, `lien de coupure refuse`. Jamais le jeton, ni son empreinte, ni le corps.

### L'état, et ce qu'il change

- **Une ligne dans la base** (migration 0013, table `coupure`) : `coupe_depuis` (vide : jeu ouvert) et `empreinte_lien`. Le module des comptes la lit et n'en change que `coupe_depuis` ; seul le propriétaire (l'outil `outils/lien-coupure.ts`, lancé par le porteur chez Scalingo) range ou retire l'empreinte. Aucun autre module n'y a accès.
- **Une restauration de la base ramène la ligne de la copie** : l'état du jeu au moment de la copie, et l'empreinte du lien de coupure d'alors. Couper le jeu avant de restaurer ne le garde pas coupé : la copie, prise d'ordinaire jeu ouvert, le rouvre à la relecture suivante. La restauration se fait donc serveurs arrêtés, du début à la fin ; à la réouverture, le lien dit l'état, et un lien refait depuis la copie ne vaut plus : on le refait (`src/base/LISEZMOI.md`, « Restaurer une sauvegarde », pas 0 et 5).
- **Chaque serveur la relit toutes les 10 secondes**, et dès qu'il reçoit un geste. Un serveur coupé le reste après un redémarrage : il lit l'état avant d'écouter, et ne démarre pas sans l'avoir lu. Une relecture qui échoue garde le dernier état connu ; avant la première lecture, le jeu compte comme coupé.
- **Jeu coupé, chaque échange de `/api/` et de `/dev/`** (la demande préalable comprise, `POST /api/recu` comprise, porte web comprise) répond **503, en texte nu** (`Service indisponible.`), `Retry-After: 300`, sans `Access-Control-Allow-Origin`, sans rien demander à la base. Dans l'application, la demande préalable échoue et la page ne lit rien : c'est l'écran « Elenchos ne répond pas. Réessaie dans un moment. » (N18, quatrième tiret, modifié par D-118 point 10 a), au démarrage, ou le bandeau pendant la partie. Rien n'a changé dans l'application pour cela.
- **Le retour de Google** (`POST /connexion/google/retour`) renvoie à l'application, ou à la page de la porte web, sans code et sans lire la base.
- **Les pages fixes restent servies** : `/`, `/confidentialite`, `/invitation`, le fichier d'association, la page de la coupure, et celles de la porte web (`/jouer/…`, `/preparer-message`). Elles ne lisent rien de la base.
- **Le message de 18h** : le planificateur s'arrête à la coupure et repart à la réouverture, comme après un redémarrage : avant 18h30, le message est rattrapé, une fois par appareil ; après, rien ne part. Chaque tour prend son numéro de génération avant toute lecture, et le revoit avant chaque verrou, juste après, et juste avant chaque envoi : une coupure qui tombe pendant une lecture du tour (« un texte s'ouvre-t-il ce soir ? ») ou pendant un verrou n'en laisse rien partir. Un envoi dont le verrou est déjà pris est retenu en mémoire ; rouvert le même soir, il part d'abord, sous ce verrou, une fois, si la base dit que l'abonnement existe encore et que le joueur n'a pas coupé le message (son jeton d'appareil est relu au passage). Un redémarrage entre-temps le perd (jamais deux fois passe avant tout) ; rouvert un autre jour, il est oublié.
- **Le message d'arrivée** (2.7) part après la demande d'entrée qui l'a fait naître, sans être attendu par elle. Il revoit la coupure avant de lire les abonnements de l'invitant, avant chaque appareil, et juste avant chaque envoi, vers Apple comme vers les navigateurs : jeu coupé, aucun envoi de plus ne commence. Coupé entre la ligne `envoi` d'un appareil et son envoi, la ligne reste sans réponse ; le ménage l'efface au bout de 7 jours, comme les autres. Ce que la coupure arrête ne part plus, même rouvert : l'annonce reste à l'écran de l'invitant (`GET /api/etat`). Ajouté d'après la revue de code de l'intégration 1 (`docs/etape-6/rapports/integration-1-revue-code.md`, constat 4) ; testé dans `tests/socle/coupure.test.ts`.
- **Ce qui a déjà commencé va au bout.** La coupure n'arrête pas ce qui est en vol à l'instant du geste : les envois déjà remis à Apple ou au service de Chrome (huit au plus de chaque côté, par serveur, pour le message de 18h ; un de chaque côté pour un message d'arrivée), une demande de `/api/` déjà aiguillée, un ménage, des titres ou un tour de démonstration déjà lancés. Rien de neuf ne commence après. « Plus aucune donnée lue ni écrite » (en-tête de la migration 0013) n'est donc vrai qu'une fois ces fins passées, en quelques secondes d'ordinaire.
- **Rien n'est effacé.** La coupure n'écrit rien d'autre que sa ligne.

### Ce qui ne change pas tant que le jeu n'est pas coupé (règle 0)

Jeu ouvert, chaque réponse est celle d'avant, octet pour octet, en-têtes compris ; seules s'ajoutent `GET /coupure`, `POST /coupure` et leurs deux fichiers. Aucun fichier de `jeu/public/` n'a changé.

### Ce qui n'est pas prouvé ici

- Le vrai Scalingo : la ligne à taper dans le terminal du porteur, et deux conteneurs qui tournent à la fois (testé avec deux serveurs sur la même base, sur la machine de l'équipe).
- WebKit : les tests de l'application face à un jeu coupé et de la page `/coupure` (`tests/navigateur/coupure.test.ts`, la page aux tailles 375 × 667 et 320 × 568 comprise) tournent dans Chromium ici ; la passe WebKit (`passe-webkit.ts`, sur macOS) les rejoue. Ni l'un ni l'autre n'a encore tourné dans le navigateur de l'iPhone.
- VoiceOver : la zone `aria-live` et le focus de la question sont vérifiés dans la page (attributs, focus), pas avec VoiceOver lui-même.
