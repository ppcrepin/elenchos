# Corrections de la revue de code : les fuites avant 18h, le limiteur, l'entrée sans invitation

*Back-end (avec Game design pour les règles), 21 décembre 2026. Brief : corriger B1, B2, A4, A1, et les points « importants » I1, I2, I4 de `docs/etape-6/rapports/sortie-revue-code.md`. Rien n'est commité. Aucun fichier de `jeu/textes/a-ne-pas-ouvrir/` ni de `docs/essai/a-ne-pas-ouvrir*` n'a été ouvert ; les tests utilisent `lotInvente()` ou le contenu des aides de test.*

## En bref

- **Les deux fuites sont fermées** (B1, B2) : « Emporter mes données » et la révélation ne laissent plus rien voir d'une manche pas encore révélée. Chaque preuve de la revue échoue sur l'ancien code et passe sur le nouveau. Un test de garde rejoue **toutes** les lectures du jeu avant et après 18h : aucune autre route ne fuit.
- **Le limiteur compte par client** (A4, I1, I2, I4) : un client qui insiste ne bloque que lui, un refus ne compte jamais, la mémoire est bornée, les jetons de session inventés ne coûtent plus qu'un nombre borné de lectures de la base. Aucune adresse internet n'est gardée.
- **On peut entrer sans invitation** (A1) : « Créer mon cercle », à l'accueil, mène au parcours du créateur validé (`docs/onboarding.md`, parcours de Thomas), avec une route serveur (`POST /api/creer`), une migration (0011) et le branchement de l'accueil. Tous les mots existaient (UX) : **aucun `A_ECRIRE` ajouté**.
- **Vérification complète** : les deux compilations, le contrôle du code et les 838 tests passent (détail plus bas).
- **À dire au porteur** : l'entrée sans invitation est un arbitrage d'équipe (A1) ; le limiteur garde, en mémoire seulement, une empreinte de l'adresse pendant un quart d'heure au plus (lecture de P-07 à faire confirmer par Juridique).

---

## 1. B1 — « Emporter mes données » ne dit plus rien avant 18h

**Le problème.** Le fichier copiait `compte_semaine`, que Deviner met à jour à chaque geste. En posant un visage, puis en demandant le fichier, on lisait si la carte était juste avant la révélation.

**`jeu/src/serveur/emporter.ts`**
- Nouvelle fonction `comptesReveles` : les comptes de la semaine en cours, **moins** l'apport de la manche du jour pas encore révélée. L'apport est recalculé par la règle même de Deviner (`apportDeLaManche`, `routes/deviner.ts`), sur les cartes, les membres et les réponses lus **en une seule requête SQL**, donc dans une seule photographie de la base : un geste qui arrive en même temps ne peut pas se glisser dans la différence.
- Je retire l'apport du devineur (points, raisons trouvées, erreurs, passes, jours avec cartes) et celui de l'auteur (tentatives et erreurs subies). Une ligne de la semaine en cours qui retombe à zéro partout n'est pas écrite : sinon, sa seule présence dirait qu'une carte de ce joueur a été jouée aujourd'hui.
- Pourquoi une soustraction, pas une somme des cartes révélées : la règle 4 (« scores figés ») garde à la semaine le point d'une carte dont l'auteur est parti après 18h, alors que la carte, elle, est partie avec lui. Le compte tenu au geste le garde ; la soustraction aussi.
- L'en-tête du fichier gagne une phrase, **proposée par moi, à relire par UX** : « Les comptes de la semaine en cours s'arrêtent à la dernière révélation de 18h : tes devinettes du jour y entreront à la prochaine. »

**Preuve** (`jeu/tests/socle/fuite-export.test.ts`, repris de la revue ; décor commun dans `jeu/tests/socle/aides-fuites.ts`) :
- sur l'ancien code : **0 sur 2** (le premier test montre Paul et Hugo déduits avant 18h) ;
- sur le nouveau : **2 sur 2**. Le fichier est le même, octet pour octet, avant et après chaque visage posé, retiré ou passé, pour les trois joueurs ; à 19h, les points de la journée y sont (2 points, aucune erreur ; 1 tentative subie pour Paul et Hugo) ; la manche du jeudi, ouverte à 19h, n'y entre pas.

## 2. B2 — la révélation ne compte plus la manche du lendemain

**Le problème.** Après 18h, la manche du jour suivant s'ouvre. Le total « cette semaine » de la révélation lisait `compte_semaine`, qui bougeait à chaque visage posé sur cette nouvelle manche.

**`jeu/src/serveur/routes/revelation.ts`**
- Nouvelle fonction `pointsReveles` : les points de la semaine **moins** ceux des cartes justes des manches postérieures au jour révélé, en une seule requête. Elle ne compte que les cartes dont l'auteur a répondu (comme Deviner) ; la base ne laisse lire ces réponses qu'une fois leur texte fermé, ce qui, en vrai, ne laisse que la manche en cours.

**Preuve** (`jeu/tests/socle/fuite-revelation.test.ts`, repris de la revue) :
- sur l'ancien code : **0 sur 1** (« FUITE : Paul, Hugo déduits avant la révélation ») ;
- sur le nouveau : **1 sur 1** : le texte de la révélation reste identique, octet pour octet, pendant qu'on pose chaque visage du lendemain ; le jeudi à 19h, il dit bien 2 points aujourd'hui et 3 dans la semaine.

**Test existant adapté : `jeu/tests/socle/revelation.test.ts`.** Son décor pose dès le départ toutes les manches de la semaine, mais règle les points de la semaine jour par jour comme si les manches suivantes n'existaient pas. Le nouveau calcul retirait donc la manche du lendemain d'un compte qui ne la contenait pas. J'ai rendu le décor cohérent : les points posés par le test ajoutent ceux de la manche du lendemain, comme Deviner l'aurait fait (`pointsAVenir`, `seulsPoints`). Aucun résultat attendu n'a changé : les 16 tests passent avec les mêmes valeurs.

## 3. Les autres routes : le test de garde

**`jeu/tests/socle/garde-avant-18h.test.ts`** rejoue **toutes les lectures** du registre (`ROUTES_PAR_MODULE`, filtrées par `estUneLecture`), pour les trois joueurs, avec chaque corps utile (chaque cercle, chaque proche, chaque texte). Pour chaque carte de Marie, il compare ce que chacun reçoit quand Marie a posé Paul, posé Hugo, ou rien posé : tout doit être identique avant la révélation. Il tourne le mercredi à 10h et à 19h (après une devinette validée). Une route ajoutée plus tard au registre entre d'elle-même dans le test.
- Sur l'ancien code, il échoue exactement aux deux fuites : « mercredi 10h, Marie, `GET /api/reglages/donnees` » et « mercredi 19h, Marie, `GET /api/revelation` ». Avec seulement B1 corrigé, il échoue encore à la révélation. Sur le nouveau code : **3 sur 3**.

Ce que j'ai vérifié aussi en lisant le code :
- `POST /api/cercle/voir` : les titres ne sont lus que pour des jours déjà fermés ;
- les titres du dimanche (`calculerLesTitres`) lisent la semaine finie ; la manche suivante (lundi) appartient à la semaine d'après ;
- le score du défi d'entrée et le miroir sont immédiats par décision (D-011), pas des comptes de 18h ;
- `textes_repondus` ne compte que ses propres réponses ;
- `GET /api/moi`, `/api/moi/titres`, `/api/moi/historique`, `POST /api/proche`, `POST /api/cercle/titres` ne sont pas encore construits (404) ; ils sont déjà dans le test de garde.

## 4. A4, I1, I2, I4 — le limiteur

**`jeu/src/serveur/limiteur.ts`** (nouveau) et **`jeu/src/serveur/serveur.ts`** :
- **Chaque client a son compteur.** Un client, c'est son adresse internet ; une IPv6 compte pour son préfixe /64 (un téléphone en change souvent la fin). Derrière le routeur de Scalingo, l'adresse se lit dans `X-Forwarded-For`, **de droite à gauche** : la première adresse publique est celle que le routeur a ajoutée. Ce qu'un client écrit lui-même dans l'en-tête est à gauche et n'est jamais lu ; les adresses internes d'un saut de Scalingo sont sautées. En local et aux tests, l'en-tête est ignoré.
- **Aucune adresse n'est gardée.** Le limiteur ne garde qu'une empreinte (un HMAC dont le secret est tiré au démarrage et n'est jamais écrit), en mémoire seulement, un quart d'heure au plus après la dernière demande comptée. Jamais au journal (vérifié par test).
- **Un refus ne compte jamais.** Chaque compteur est un seau qui se remplit en un quart d'heure : celui qui insiste retrouve sa limite un quart d'heure après sa dernière demande acceptée, jamais plus tard. Le message fixe « réessaie dans un quart d'heure » reste vrai.
- **Les limites, par quart d'heure** : 600 par session ; sans session, 300 par client et **30 000 pour tous ensemble** (la limite haute contre l'emballement) ; `POST /api/creer`, 10 par client et 300 en tout, avec ou sans session ; `POST /api/recu`, 3 000 comme avant.
- **I1, la mémoire bornée** : 20 000 clients au plus par compteur (environ 3 Mo). Au-delà, on oublie d'abord les seaux les plus pleins (un seau plein vaut un seau absent) : un client bloqué ne se libère pas en faisant défiler d'autres adresses.
- **I2, les jetons inventés** : un client a droit à 30 jetons de session inconnus par quart d'heure, comptés **avant** la lecture de la base ; au-delà, sa demande est refusée sans toucher à la base. Un jeton mal formé ne coûte rien (c'était déjà le cas).
- **I4, l'accord à volonté** : `POST /api/accord` sans session crée au plus 3 joueurs provisoires par lien et par quart d'heure. L'accord est compté d'avance (deux demandes simultanées ne passent pas ensemble), puis rendu si la route le refuse (carte changée, lien échu) : seuls comptent les joueurs créés.
- Le retour de Google suit les mêmes compteurs que les demandes sans session.

**Preuves** (`jeu/tests/socle/limite-et-entree.test.ts`, qui reprend et retourne la preuve de la revue) :
- 300 demandes d'un client ne bloquent que lui ; un autre client entre ; 1 000 refus de plus ne prolongent rien ; une minute plus tard, il a 20 demandes de nouveau, un quart d'heure plus tard, ses 300 ;
- un client qui change la partie gauche de `X-Forwarded-For`, ou la fin de son IPv6, reste le même client ; en local, l'en-tête est ignoré ;
- la limite commune tient contre 50 adresses quand on la règle à 40 ;
- 100 jetons inventés : exactement 30 lectures de la base ;
- la cadence de « Créer mon cercle » et des accords par lien, et les accords refusés par la route qui sont rendus ;
- la mémoire reste sous 100 clients avec 10 000 adresses, et le client bloqué le reste.
- Sur l'ancien `serveur.ts` : les 5 tests qui passent par le serveur échouent (les 2 autres testent le seul module nouveau). La preuve d'origine de la revue, rejouée sur le nouveau code : son assertion « le blocage se prolonge » échoue désormais, comme voulu.

**Ce que je n'ai pas fait, et pourquoi.**
- **Élargir le pool `comptes` (I2, seconde moitié)** : il a 2 connexions (`principal.ts`). L'élargir sans connaître le nombre de connexions de l'offre de base de données de Scalingo risquerait de faire refuser des connexions au démarrage. La limite par client règle l'essentiel ; la taille du pool est à fixer une fois l'offre connue. `principal.ts` est par ailleurs en cours de modification par un autre agent.
- **La documentation de Scalingo** (`doc.scalingo.com`) n'est pas joignable depuis cette session (réseau fermé). Ce que je sais vient d'une recherche : ses proxys « ajoutent ou mettent à jour » `X-Forwarded-For` et `X-Real-IP`. La lecture de droite à gauche tient dans les deux cas. **À vérifier au premier déploiement** : une demande envoyée avec un faux `X-Forwarded-For` doit rester comptée sous la vraie adresse.
- Les compteurs vivent dans chaque conteneur : avec deux conteneurs, les limites doublent.
- Un point voisin de la revue, I3 (`COMPTE_PORTEUR` à retirer avant la sortie), n'est pas dans mes fichiers : il reste à faire.

## 5. A1 — « Créer mon cercle », sans invitation

**L'arbitrage, à dire au porteur.** Pendant le test, on n'entrait que par invitation (N1 : « Pendant le test, on entre seulement par invitation »). Avec D-075, Elenchos est public : quelqu'un qui le télécharge doit pouvoir créer son cercle. L'équipe rétablit donc pour tous le **parcours de Thomas déjà validé** (`docs/onboarding.md`) : trois textes sans compte, la carte de consentement au premier texte, la révélation immédiate texte par texte, l'esquisse, puis le compte, le nom du cercle et « Inviter ». Rien de neuf dans le parcours lui-même ; seule change sa porte d'entrée. Les limites existantes tiennent (trois cercles par joueur, dix membres par cercle).

**Côté serveur**
- **`POST /api/creer`** (`jeu/src/serveur/routes/entree.ts`) : le serveur tire un lien de créateur, comme l'outil du porteur (usage unique, 7 jours), range la seule empreinte du jeton (P-29) et rend `{ jeton }` une seule fois. L'application ouvre aussitôt ce lien par `POST /api/lien` : tout le reste est le parcours existant. Refus `etape_incorrecte` pour un compte (il crée son cercle depuis Le Cercle) et pour un joueur provisoire dont le défi est en cours. Un joueur provisoire sans défi (son lien a disparu) peut repartir de là.
- **Migration 0011** (`jeu/src/base/migrations/0011-createur-depuis-l-application.sql`) : le module du jeu peut ranger un lien de créateur, et seulement celui-là : sans cercle ni invitant, jamais lié ni désigné à sa naissance, sans score, 7 jours au plus. La durée est devenue une constante partagée (`DUREE_LIEN_CREATEUR_MS`, dans `entree.ts`, reprise par `outils/lien-createur.ts`).
- **Fichiers communs, touchés au minimum** : `src/contrat.ts` (la route), `src/serveur/journal.ts` (la route dans la liste fermée), `src/serveur/routes/index.ts` (son module), `CONTRAT.md` (le tableau de 2.1, le lien de créateur en 2.2, le limiteur en 1.7), `src/base/LISEZMOI.md` (la migration 0011).

**Côté application** (le branchement de l'accueil, dans l'ordre donné par UX)
- `public/app.js` : le geste `creerMonCercle` (`POST /api/creer`, puis le lien ouvert comme un lien reçu ; le jeton ne vit que dans la mémoire du script, P-11) ; `public/ecrans/type.js` le déclare.
- `public/ecrans/socle.js` et `public/ecrans/compte.js` : l'accueil montre le titre, la promesse, le texte, puis « Créer mon cercle » (le geste principal) et sa ligne d'aide, la ligne de l'invité, et « J'ai déjà un compte », qui ouvre toujours « Retrouver ton compte ». Sur cet écran, le bouton d'Apple dit « Se connecter avec Apple » (`ACCUEIL.apple`), comme UX le demande.
- `public/ecrans/entree.js` et `compte.js` : pour **tout** créateur, les variantes « sans lien » d'UX (après « Non merci » : « Tu peux revenir quand tu veux » ; « Effacer mes réponses » sans « Ce lien ne servira plus »). **Écart avec la proposition d'UX**, qui voulait un drapeau en mémoire posé au toucher de « Créer mon cercle » : iOS perd ce drapeau en fermant l'application, alors que la session provisoire dure 7 jours, et la phrase serait alors fausse. Les variantes sans lien sont vraies pour tous les créateurs, y compris ceux venus d'un lien du porteur (ils peuvent aussi repartir de l'accueil) ; elles perdent seulement, pour eux, la mention du lien.

**Preuves**
- `jeu/tests/socle/limite-et-entree.test.ts`, sur une base d'essai : de l'accueil à « Inviter », par les vraies routes (le lien, la carte, les trois textes sans pari, le bilan, le pseudo, la connexion Apple, le cercle, l'écran Inviter, le lien d'invitation) ; seul le hachage du lien en base, nulle part le jeton ; trois cercles au plus ; **un créateur d'un autre cercle ne reçoit rien du premier** (ni pseudo, ni nom, ni identifiant du cercle, dans aucune réponse) ; la cadence (10 créations, puis `trop_de_demandes`, même avec une session ; 3 accords par lien, pas un joueur provisoire de plus).
- `jeu/tests/navigateur/entree.test.ts` : dans le navigateur, « Créer mon cercle » ouvre le défi du créateur, « Non merci » dit la phrase sans lien, et seule la session provisoire est gardée.
- Tests existants mis à jour pour le nouvel accueil : `tests/navigateur/pages.test.ts` et `tests/navigateur/compte.test.ts` (« Créer mon cercle » au lieu de « Se connecter avec Apple » ; « J'ai déjà un compte » au lieu de « Me connecter ») ; `tests/socle/refus-base.test.ts` (P-35 : le jeu peut désormais ranger un lien de créateur, et la base refuse tout le reste : plus de 7 jours, un score, un lien déjà lié, un cercle) ; `tests/socle/serveur-sans-base.test.ts` (55 routes au lieu de 54).

**Un cas limite qui reste** (relevé par UX, `sortie-mots.md`, partie 4). Le lien naît quelques instants avant l'accord, donc expire quelques instants avant la session provisoire. Un créateur qui reprendrait son défi dans cette fenêtre, au bout de 7 jours, verrait N13 (« Demandes-en un nouveau à la personne qui te l'a envoyé »), faux pour lui. La fenêtre dure quelques minutes ; le lendemain, le ménage l'aura renvoyé à l'accueil. À régler avec le dessin d'un écran, si on le veut.

## 6. Résultats de la vérification

Commande du brief, avec `BASE_DE_TEST_URL=postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable` :
- `npx tsc -p tsconfig.json` : OK ;
- `npx tsc -p tsconfig.interface.json` : OK ;
- `npm run -s controle` : « Contrôle : OK » (le lot provisoire des textes a des constats bloquants, sans effet sur le contrôle du code : c'est le travail en cours d'un autre agent) ;
- `IGNORER_HORAIRES=oui npm test` : **838 tests, 838 réussis, 0 échec**, aucun sauté (133 suites, environ 2 minutes 15).

Au premier passage complet, 2 tests de `tests/socle/textes.test.ts` (dans les deux modes) échouaient dans le travail en cours d'un autre agent sur `src/serveur/textes.ts` ; ils passaient au passage suivant. Je n'y ai pas touché.

## 7. Les mots

- **Aucun `A_ECRIRE` ajouté** : UX avait déjà écrit tous ceux de l'accueil et des variantes du créateur.
- **À relire par UX** : la phrase ajoutée à l'en-tête du fichier « Emporter mes données » (partie 1).
- **À mettre à jour par UX** (`public/textes/accueil.js`) : le commentaire « Tant que « Créer mon cercle » n'est pas branché… » ne vaut plus. `ACCUEIL.apple` sert désormais sur « Retrouver ton compte ».
- **À Front-end et UX** : la page web publique (`GET /`, servie par `src/serveur/pages.ts`) dit encore « Pendant le test, on entre seulement par invitation. » (`CONTRAT.md`, 2.14). Ce n'est pas mon fichier.

## 8. Les décisions touchées

- **L'entrée sur invitation seule** (N1, `docs/etape-6/contenu-test.md`) : remplacée par « Créer mon cercle », en suivant le parcours validé de `docs/onboarding.md`. Arbitrage d'équipe (A1), à dire au porteur.
- **P-07 et `CONTRAT.md`, 1.7, « Aucune adresse internet n'est gardée »** : tenu à la lettre (rien n'est écrit, ni en base ni au journal). Mais le serveur traite désormais, en mémoire et un quart d'heure au plus, une empreinte de l'adresse, pour la sécurité du service. **Juridique doit confirmer** que cette lecture tient, et s'il faut la dire dans « Qui, durée, droits ». La revue jugeait une vraie limite par client impossible sans garder l'adresse : l'empreinte le permet sans la garder.
- **La durée d'un lien de créateur** (7 jours, `CONTRAT.md`, partie 9, point 6) : la même pour les liens de l'application.
- Rien d'autre : ni règle du jeu, ni barème, ni écran validé.
