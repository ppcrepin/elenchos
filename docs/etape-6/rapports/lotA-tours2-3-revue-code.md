<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, tours 2 et 3 : la revue de code

Branche du lot A, de `b02aabb` (exclu) à `485aa61`, 24 commits.

## Verdict : OK avec corrections

Rien de bloquant. Trois points sont à corriger avant l'intégration :
1. Une manche dont l'ouverture ne part pas laisse Deviner vide, sans geste, jusqu'à la fermeture de l'application.
2. Trois pseudos proches montrent le même nom coupé.
3. Aucun test ne prouve que « et {n} autres » ne joue jamais à deux noms.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc`, les deux configurations | 0 erreur |
| `npm run -s controle` | code 0, « Contrôle : OK » |
| `npm run -s build` | 179 sur 179 |
| Suite du navigateur entière, en trois passes | 420 sur 421 (53 + 157 sur 158 + 210) |
| Socle entier | 655 sur 655 |

- Le seul échec est le test instable du joueur inscrit, dans la suite du défi (attente de l'écran « rejoindre », 10 s dépassées). C'est celui que l'auteur annonce.
- D'autres agents faisaient tourner des navigateurs sur la machine pendant mes passes.
- La base jetable (port 55014) est arrêtée et son dossier effacé. La copie est propre sur `485aa61`. Rien n'est commité ni poussé.

## Les contre-épreuves

| Ce que j'ai défait | Résultat |
|---|---|
| « Passée » ne prend plus la place de « Passer » | 3 tests tombent. Bien. |
| La garde de 0,6 s de « Valider » retirée | 6 tests tombent. Bien. |
| `envoyer` efface la phrase de retour même à l'ouverture de la manche | 2 tests tombent. Bien. |
| Deux noms coupés à une lettre près ne sont plus séparés | 2 tests tombent. Bien. |
| Les visages en quatre colonnes | 2 tests tombent. Bien. |
| La marge négative de « Revoir la révélation › » retirée de la feuille de style | 2 tests tombent (le tableau d'UX). Bien : ils mesurent la vraie feuille. |
| Le message de l'en-tête sans `role` ni `aria-live` | 2 tests tombent. Bien. |
| « Revoir » reste dans l'en-tête sans réseau | 3 tests tombent. Bien. |
| « Valider » n'efface plus la réponse montrée | 1 test tombe. Bien. |
| La main rendue au bouton pressé (proposition de la revue précédente), sur Deviner | 1 test tombe : le visage retiré perd la main. |
| La même, sur Répondre | 2 sur 2 passent : un choix y reste toujours pressé. |
| **« et {n} autres » permis dès deux noms** | **3 sur 3 passent. Aucun test ne tient « jamais avec deux noms ».** |

## Les neuf points

**1. Les constats de la revue précédente.**
- Constats 1, 2, 3, 4, 5, 7, 8 et 9 : corrigés, chacun avec un test qui tombe quand on défait la correction (ceux que j'ai essayés : 1, 2 a, 2 d, 4, 8).
- Constat 6 (Répondre, premier écran) : pas de correction propre, c'était la consigne d'UX. Je ne l'ai pas remesuré.
- Constats 10 et 11 (la fusion, le test instable) : hors de cette branche, ils attendent l'intégration.
- **Constat 4 : l'auteur a raison.** Rendre la main au bouton pressé échoue dès qu'on retire un visage : plus aucun bouton n'est pressé, et la main retombe sur la page. Ma contre-épreuve le montre. Retrouver le même bouton par son nom et son rang couvre aussi ce cas.

**2. « Passer » reste sur la carte.** Tout tient.
- Quatre touchers rapides sur « Passer » (écarts de 80 à 250 ms, serveur à 0, 100 et 200 ms) : un seul envoi, la réponse 1 seule passée, l'écran reste dessus.
- « Passée » prend la place. La tête de carte, la raison et les visages ne bougent pas d'un pixel (375 × 667 et 360 × 640). La main va sur « Passée ».
- Un visage posé reprend la carte, et « Passer » revient.
- Si l'envoi échoue, « Passer » reste : lu dans le code, et couvert par leur test.
- La garde ne vaut plus que pour « Valider ». Trois touchers sur « Réponse suivante » (écarts de 60 et 250 ms) : aucun « Valider » ne part.
- Je n'ai trouvé aucun double toucher qui passe une réponse jamais vue, ni qui valide trop tôt.
- Un cas voisin, hérité : voir la remarque 7.

**3. Le message sans réseau.**
- Sans réseau, Deviner au pire garde ses chiffres au pixel près : 3 / 0 px à la réponse 1, 13 / 11 à la réponse 3.
- Le bouton principal reste visible partout où j'ai mesuré.
- Dans l'en-tête, le message porte `role="status"` et `aria-live="polite"`. Dans la ligne d'avis, il n'a que `role="status"`, ce qui revient au même.
- **Un état défile : le serveur muet.** Sa phrase de 70 signes prend deux lignes dans l'en-tête. Deviner au pire, réponse 1, défile de 5 px en 375 × 667 et de 11 px en 360 × 640. L'auteur le dit ; je le confirme.
- Le seul geste masqué est « Revoir / Finir la révélation › », comme décidé.
- Je n'ai pas mesuré la carte d'accord ni « Ton avis ? » avec le bandeau du haut.

**4. Les visages et les noms coupés.**
- Cinq colonnes égales, ordre d'arrivée gardé : vérifié à 5, 6 et 9 visages.
- « Marie-Charlotte » et « Marie-Christine » se lisent « Marie-Charl… » et « Marie-Chris… » (375), « Marie-Char… » et « Marie-Chri… » (360).
- Deux noms à une lettre près sont séparés : « Maximilien…e » et « Maximilien…a ».
- **Un défaut : voir le constat 2.** Trois pseudos au même début et à la même fin montrent trois fois « Marie-Chris… ».

**5. « Déjà joué ».**
- Deux lignes au plus avec des pseudos réalistes de 24 signes, à deux comme à neuf noms.
- À deux noms, la règle ne joue jamais : le code le garantit (`noms.length < 3`).
- Mais aucun test ne le garde (constat 3).
- Deux pseudos de 24 lettres larges sans coupure prennent trois lignes. La phrase garde alors les deux noms, comme le veut la consigne du Vérificateur. Le commentaire « deux noms de 24 signes tiennent en deux lignes » est donc faux à l'extrême.

**6. La phrase du défi arrêté.** Tout tient.
- L'ouverture automatique ne l'efface pas : `envoyer` saute la route d'ouverture, y compris à son renvoi.
- Elle part au premier geste envoyé, et quand le joueur quitte Deviner.
- Un geste ignoré parce qu'un autre est en cours ne l'efface pas.
- La garde par l'espace de noms du module est propre : rien à retirer à l'intégration.
- Une limite : voir la remarque 5.

**7. Les mesures.** Refaites avec mes propres sondes ; toutes concordent.

| État | 375 × 667 | 360 × 640 | Rapport |
|---|---|---|---|
| Deviner, le pire, réponse 1 | 3 px libres | 0 | 3 / 0 |
| Deviner, le pire, réponse 3 | 13 | 11 | 13 / 11 |
| Un autre cercle sans rien à deviner, réponse 1 (deux cercles, puis trois) | défile de 23 | 25 | 23 / 25 |
| Le même, réponse 3 | défile de 12 | 15 | 12 / 15 |
| L'attente la plus chargée, phrase de 100 signes | défile de 8 | 11 | 8 / 11 |

- **Les garde-fous mesurent la vraie feuille de style.** La page ne charge que `style.css`, sans aucune balise de style. Le harnais sert les vrais fichiers. Retirer une règle de la feuille fait tomber les tests.
- Une réserve : les deux exceptions sont gardées par un plafond (« pas plus que mesuré »), pas par zéro. C'est voulu et dit.

**8. `memoire.ouvertures`.** **Le défaut est réel, je l'ai reproduit.** Une manche ouverte un jeudi, puis une manche neuve le jeudi suivant, l'application jamais fermée : l'ouverture ne part pas (un envoi au lieu de deux), et l'écran reste vide. Mais la ligne proposée ne suffit pas : la même mémoire cause le constat 1.

**9. Ce que l'auteur n'a pas vu.** Les constats 1, 2 et 3, et les remarques 5 à 7.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Une ouverture de manche qui ne part pas laisse Deviner vide pour de bon.**
- **Lieu** : `jeu/public/ecrans/deviner.js`, l. 507-511 (`memoire.ouvertures`) et l. 204-208 (`envoyer`).
- **Ce qui arrive** : l'ouverture ne part pas, son unique renvoi non plus. L'écran montre l'en-tête, la frise, le nom du cercle et « Pas encore envoyé. Réessaie quand le réseau revient. ». Il n'y a aucun geste à refaire.
- Le réseau revenu, le retour au premier plan et un aller-retour d'onglet ne renvoient rien : la manche est notée « ouverture partie ». Reproduit en 375 × 667 et en 360 × 640.
- Il faut fermer l'application.
- **Portée** : le défaut est hérité. Mais le tour 2 a rendu leurs gestes aux autres cas, et il a écrit la phrase « Réessaie… » qui, ici, ne propose rien.
- **Correction proposée** : retirer la manche de `memoire.ouvertures` quand son ouverture a échoué pour de bon (renvoi sans réponse, ou erreur affichée). Le dessin suivant la renvoie alors. Garder la clé par le jour du serveur, comme le propose l'auteur. Deux tests : l'ouverture coupée puis le réseau revenu ; le même jour une semaine après.

**2. Deux ou trois visages peuvent montrer le même nom coupé.**
- **Lieu** : `jeu/public/ecrans/deviner.js`, `couperLesNoms`, l. 404-418.
- **Ce qui arrive** : « Marie-Christine Durand », « Marie-Christelle Durand » et « Marie-Christiane Durand » (pseudos inventés), à six visages, montrent trois fois « Marie-Chris… » en 375, et « Marie-Chri… » en 360.
- **Cause** : la coupe au milieu garde le début et la fin. Quand la différence est au milieu et que la place manque, le code revient à la coupe par la fin, donc au même nom.
- Les ronds restent différents, et VoiceOver lit le pseudo entier.
- La consigne dit « jamais ». Le cas demande un même nom de famille et des prénoms proches : rare, mais c'est le cas d'une famille.
- **Correction proposée** : en dernier recours, montrer la fenêtre autour de la première lettre qui diffère (par exemple « …hristin… » et « …hristel… »). Ajouter ce jeu de trois pseudos au test.

**3. Aucun test ne tient « jamais avec deux noms ».**
- **Lieu** : `jeu/tests/navigateur/aujourdhui-attente.test.ts`, le groupe « deux lignes au plus ».
- **Ce qui arrive** : avec le seuil baissé à deux noms, les trois tests passent. Leurs deux pseudos de 24 signes tiennent en deux lignes, donc la règle ne se déclenche jamais.
- **Correction proposée** : ajouter deux pseudos de 24 lettres larges sans coupure (trois lignes, mesuré). Le test vérifie que les deux noms restent. Corriger le commentaire de `phraseDejaJoue`.

### Remarques

**4. Le serveur muet fait défiler Deviner dans la plage du « d'un bloc »** (5 px en 375 × 667). Le test du serveur muet vérifie la place et la phrase, pas le défilement. C'est une question de mots, déjà rendue à UX. À inscrire dans la liste des exceptions tant que les mots ne changent pas.

**5. La phrase de retour peut se perdre ou venir tard.**
- Aujourd'hui la prend dès que l'étape chargée est Deviner. Si Deviner montre alors autre chose (le refus après 18h, ou l'attente d'une étape déjà changée), la phrase est notée vue au lot 7 sans s'être affichée.
- Elle reste en mémoire sans échéance, et peut paraître plus tard.
- Lu dans le code, non reproduit ; très rare.
- **Correction proposée** : ne la prendre qu'au moment où Deviner dessine une manche.

**6. Un commentaire à jour à faire.** `jeu/public/composants.js`, `GARDE_CARTE_MS` : il cite encore « Valider » et « Passer ». La garde de « Passer » est partie.

**7. Deux touchers sur « Choisir » changent d'onglet.** Le bouton de la feuille « Pourquoi, d'après toi ? » est à la hauteur de la barre d'onglets. Le second toucher tombe sur « Le Cercle ». Aucun « Valider » ne part et rien n'est perdu. Hérité, hors de ces 24 commits ; à donner à UX.

**8. Après un « Passer » qui échoue, la carte à suivre reste notée** (`passeeAFocaliser`). La main peut aller sur « Passée » plus tard, à contretemps. Sans effet visible dans mes essais.

**9. Les visages d'une carte passée restent estompés à 0,6.** UX demandait qu'ils gardent leur aspect, puisqu'ils servent à reprendre la carte. L'auteur a laissé le choix à la Direction artistique, avec une capture. À trancher.

## Ce qui n'a pas été vérifié

- Aucun vrai iPhone, aucun vrai Android, pas de passe WebKit. Tout est mesuré dans Chromium.
- VoiceOver et TalkBack : lus dans le code et par l'élément qui a la main, jamais entendus. En particulier, je ne sais pas si le message du réseau est relu à chaque redessin.
- Le bandeau du haut sur la carte d'accord, « Ton avis ? » et les écrans du défi, sans réseau et serveur muet.
- Le constat 6 de la revue précédente, et les écrans du défi au pire.
- La fusion avec les autres lots, et le garde-fou du « d'un bloc » qui vit sur une autre branche.
- Le thème sombre dans mes sondes, le texte agrandi, 360 × 780 et 393 × 852 (je m'en remets à leurs tests, qui passent).
- Les mots eux-mêmes, et `CONTRAT.md` (non touché par le lot).
- Je n'ai lu D-116 et D-117 que par ce qu'en citent les consignes, pas en entier.

Un écart à la consigne : mon premier lancement de la base a dépassé dix minutes, bloqué sur un tube de sortie. L'outil l'a basculé seul en tâche de fond. J'ai arrêté l'attente bloquée, et la suite s'est terminée normalement.

Mes sondes sont dans le dossier de travail de la session : `revue-communs.ts`, `revue-gestes.ts`, `revue-mesures.ts`, `revue-noms.ts`, `ce.sh`.

## Migration : non

Le serveur n'est touché que par un champ optionnel calculé (`nombreDeCercles`), sans changement de base.
