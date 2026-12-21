# Revue du code avant l'envoi à Apple (D-075)

Date : 21 décembre 2026. Relecteur de code, posture du vérificateur. Version relue : `18e28d3` (D-075), sans les changements en cours des autres agents. Aucun fichier du dépôt n'a été modifié, sauf ce rapport.

## Verdict : pas prêt

Le socle est sérieux : types, contrôles et tests passent (`tsc` deux fois, `npm run controle`, 793 tests sur 793), la connexion Apple et Google est vérifiée correctement, le SQL est partout paramétré, le journal est à listes fermées, « Tout effacer » efface et révoque chez Apple.

Mais deux fuites avant 18h sont **prouvées par un test** : un joueur peut savoir qui a écrit chaque carte sans attendre la révélation. C'est la ligne rouge du jeu (CONTRAT.md, 1.4). Et la version relue est encore, dans ses mots et dans sa mécanique d'entrée, une version de test sur invitation : telle quelle, personne venu de l'App Store ne peut commencer à jouer.

Les corrections sont courtes pour les fuites (quelques lignes chacune). Le chemin d'entrée public est un vrai travail de produit, pas une retouche.

Les preuves sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-tests/` (`fuite-export.test.ts`, `fuite-revelation.test.ts`, `limite-et-entree.test.ts`), lancées par :
`cd jeu && BASE_DE_TEST_URL='postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable' IGNORER_HORAIRES=oui node --test <fichier>`. Ce dossier est temporaire : pour garder ces tests, les copier dans `jeu/tests/socle/` en inversant leur dernière vérification.

---

## Bloquant avant TestFlight

### B1. Fuite avant 18h par « Emporter mes données »

- **Où :** `jeu/src/serveur/emporter.ts:95-97` (lecture de `compte_semaine`) et `:208` (`comptes_de_la_semaine`), servi par `GET /api/reglages/donnees` (`routes/reglages.ts`).
- **Cause :** `deviner.ts:356-361` met à jour `compte_semaine.points`, `erreurs_faites` et `raisons_trouvees` à chaque geste, avant 18h. Le fichier exporté cache bien le verdict de chaque carte, mais donne ces compteurs tels quels.
- **Scénario :** mercredi 10h, Marie pose le visage de Paul sur une carte, demande son fichier, lit `points`. S'il a monté de 1, la carte est de Paul. Elle retire le visage, essaie le suivant. En quelques minutes elle connaît l'auteur de chaque carte (et, par `raisons_trouvees`, la raison cachée), puis valide un sans-faute. `tentatives_subies` et `erreurs_subies` lui disent aussi, avant 18h, si les autres se sont trompés sur elle.
- **Preuve :** `fuite-export.test.ts`, par la seule API. Sortie : `points` passe de 0 à 1 pour le bon visage, `erreurs_faites` de 0 à 1 pour le mauvais ; « déduit par Marie : Paul, Hugo | vérité de la base : Paul, Hugo ». Le test existant (`tests/socle/reglages.test.ts:191-223`) ne regarde que `cartes[].verdict`.
- **Correction :** dans l'export, retirer de chaque ligne de `comptes_de_la_semaine` la part des manches non révélées : recalculer `points`, `raisons_trouvees`, `erreurs_faites`, `passes_faites`, `tentatives_subies`, `erreurs_subies` à partir des seules cartes dont la manche est révélée (même test `revele(jour)` que pour les verdicts). Ajouter le test.

### B2. Même fuite par le total de la semaine de la révélation

- **Où :** `jeu/src/serveur/routes/revelation.ts:391-392` (`SELECT points FROM compte_semaine …`), rendu en `points: { aujourdhui, semaine }` (`:414`).
- **Cause :** après 18h, la révélation de la veille reste lisible pendant que la manche du nouveau jour de jeu est ouverte. Le total « cette semaine » est lu en direct : il contient les points de la manche en cours.
- **Scénario :** mercredi 19h, Marie ouvre la nouvelle manche, pose un visage, relit `GET /api/revelation` : « 0 point aujourd'hui · 1 cette semaine » au lieu de « · 0 ». Même oracle que B1, six jours sur sept (le dimanche soir, la semaine change).
- **Preuve :** `fuite-revelation.test.ts`. Sortie : `"semaine":0` puis `"semaine":1` après la pose du bon visage, `0` après le mauvais ; les deux auteurs déduits, justes.
- **Correction :** calculer `semaine` sans `compte_semaine` : la somme des cartes justes de Marie dans les manches révélées de la semaine (jour de manche ≤ jour révélé). Ajouter le test.
- **Remarque de fond :** tant que `compte_semaine` est tenu au geste, tout nouvel écran qui le lit avant 18h refera la même fuite. Un test de garde générique (poser, relire toutes les lectures du joueur, comparer) fermerait la classe entière.

### B3. La fabrication TestFlight refuse de partir (état, pas un défaut de code)

- **Où :** 24 mots valent encore `A_ECRIRE` (`public/textes/cercles.js:16,19,42,44,46` ; `commun.js:39,48` ; `reglages.js:201,203` ; `compte.js:54` ; `revelation.js:28,59` ; `entree.js:42,45,128,129` ; `pages.js:31,40,42,43,46,47,49`) ; `jeu/ios/adresse-serveur.txt` est vide.
- **Effet :** `.github/workflows/app-testflight.yml:102-104` et `:252` arrêtent la fabrication. C'est voulu ; rien ne part chez Apple tant que ces mots et l'adresse du serveur manquent.
- **Correction :** écrire les 24 mots (UX), renseigner l'adresse une fois le serveur en ligne.

---

## Bloquant avant l'App Store

### A1. Sans invitation, personne ne peut commencer

- **Où :** `public/textes/accueil.js:8` (« Pendant le test, on entre seulement par invitation ») ; `src/serveur/connexion.ts:381-384` (création refusée sans session) ; les liens de créateur ne sortent que de l'outil du porteur (`src/outils/lien-createur.ts`).
- **Scénario :** quelqu'un installe Elenchos depuis l'App Store. Écran d'accueil : une phrase et « Se connecter avec Apple ». Il touche : `compte_inconnu`. Aucun geste ne lui permet de créer un cercle. La personne d'Apple qui relit voit la même chose si elle n'ouvre pas le lien de relecture.
- **Preuve :** `limite-et-entree.test.ts`, premier test : `POST /api/connexion/debut { but: 'creation' }` sans session → 409 `etape_incorrecte` ; `POST /api/cercle` sans session → 401.
- **Pourquoi c'est bloquant :** une application publique dont l'accueil dit « test » et « sur invitation », sans aucun chemin d'entrée, est refusée par Apple (version de test, application inutilisable) ; et même acceptée, elle ne servirait à personne.
- **Correction :** un bouton « Créer mon cercle » à l'accueil, qui fait côté serveur ce que fait aujourd'hui le lien de créateur (une route qui fabrique et consomme ce lien, limitée en débit), et un accueil réécrit sans « test ». C'est une décision de produit : à faire trancher par le porteur.

### A2. Sur iPad, l'application n'affiche qu'un refus

- **Où :** `public/ecran.js:85`, `public/app.js:295-302`, `public/textes/commun.js:98-101` (« Elenchos se joue sur iPhone… Sans iPhone, tu ne peux pas jouer. ») ; `TARGETED_DEVICE_FAMILY = 1` dans le projet.
- **Scénario :** une application pour iPhone s'installe aussi sur iPad (mode compatibilité), et la relecture d'Apple se fait souvent sur iPad. La personne qui relit voit un écran de refus : motif de rejet connu (les applications iPhone doivent fonctionner sur iPad).
- **Preuve :** lecture du code ; pas d'iPad ici pour le montrer.
- **Correction :** laisser le jeu tourner sur iPad en mode compatibilité (retirer la branche `appareil !== 'iphone'` pour l'iPad, garder le compteur). Modifie D-054 : à dire au porteur.

### A3. Les mots et la mécanique de « fin du test » sont encore là

- **Où :** `src/serveur/config.ts:306-308, 338` (en ligne, le serveur refuse de démarrer sans `FIN_DU_TEST`) ; `src/serveur/sessions.ts:31-39` (toute session s'arrête à cette date) ; `public/textes/reglages.js:56, 82, 88, 103, 161, 165, 186-187` et `compte.js:102` (« Tout est effacé à la fin du test », « arrêter le test dans TestFlight ») ; `src/serveur/pages.ts:34-38, 186` (la page d'invitation envoie vers TestFlight) ; `src/base/menage.ts:30` (l'effacement après 12 mois d'inactivité n'est pas construit).
- **Scénario :** la politique de confidentialité qu'Apple lit (`/confidentialite`) parle de testeurs et de TestFlight ; un invité sans l'application est envoyé installer TestFlight au lieu de l'App Store ; à la date `FIN_DU_TEST`, tous les joueurs sont déconnectés.
- **Correction :** réécrire les textes pour la version publique (déjà prévu par D-075), rendre `FIN_DU_TEST` facultatif, remplacer le lien TestFlight par celui de l'App Store, et soit construire l'effacement à 12 mois, soit écrire une durée que le code tient vraiment.

### A4. Un seul compteur pour toutes les demandes sans session

- **Où :** `src/serveur/serveur.ts:39-44` (300 par quart d'heure), `:226` (clé unique `'commun'`), `:73-88` (une demande refusée est comptée aussi).
- **Scénario :** le jour de la sortie, une centaine de nouveaux joueurs en un quart d'heure (chacun fait plusieurs demandes avant d'avoir une session) épuisent le compteur : les suivants reçoivent `trop_de_demandes` sur leur lien d'invitation et sur la connexion. N'importe qui peut aussi bloquer toutes les entrées avec une boucle de 300 demandes, et entretenir le blocage sans fin puisque les refus comptent.
- **Preuve :** `limite-et-entree.test.ts`, second test : après 300 `GET /api/etat` sans jeton, `POST /api/lien` → 429 ; seize minutes plus tard, toujours 429 parce que les demandes refusées ont rempli la fenêtre.
- **Correction :** ne pas compter les demandes refusées ; relever nettement le plafond commun ; limiter plutôt par jeton de lien ou par connexion en cours pour les routes d'entrée. (Le choix « aucune adresse internet gardée » rend une vraie limite par client impossible : le dire au porteur.)

---

## Important

### I1. Le limiteur garde tout en mémoire et relit toute sa liste à chaque demande

`src/serveur/serveur.ts:79-81` : la liste de la clé `'commun'` grossit d'une entrée par demande, refusée ou non, et est filtrée en entier à chaque fois. Sous une rafale soutenue, la liste atteint des centaines de milliers d'entrées : le processeur et la mémoire du serveur y passent. Correction : ne pas pousser au-delà du maximum (réglé avec A4).

### I2. La session est cherchée en base avant le limiteur

`src/serveur/serveur.ts:225-226` : une rafale de demandes avec des jetons inventés fait une requête par demande sur le pool `comptes`, qui n'a que 2 connexions (`principal.ts:118`). Les vrais joueurs attendent derrière. Correction : limiter avant la lecture de session quand le jeton n'a pas la bonne forme, et élargir ce pool.

### I3. `COMPTE_PORTEUR` laissé en place à la sortie

`src/serveur/connexion.ts:198, 219, 383` : tant qu'aucun compte n'existe, la première identité Apple inconnue qui se connecte sans session reçoit le compte du porteur. Sur la base publique neuve, si le réglage est resté, le premier venu le prend. Correction : retirer le réglage avant la sortie, ou le lier à une identité plutôt qu'à « le premier ».

### I4. `POST /api/accord` sans session, à volonté

`src/serveur/routes/entree.ts:415` : un même lien non consommé permet de créer autant de joueurs provisoires et de sessions qu'on veut (bornés seulement par A4). Ils partent au ménage en sept jours. Correction : une limite par lien.

---

## Mineur

- **M1.** `ios/App/App/App.entitlements` : `aps-environment` vaut `development`. La signature de distribution le remplace normalement ; à vérifier sur la première fabrication (le message de 18h part vers le service de production, `apns.ts:29`).
- **M2.** `src/serveur/pages.ts` : `X-Robots-Tag: noindex` sur `/confidentialite`. Sans gravité, mais la page que lit Apple doit s'ouvrir sans les trois blancs manquants (`RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`), sinon elle répond « Service indisponible ».
- **M3.** L'onglet Moi est réduit au pseudo et aux Réglages ; les routes `GET /api/moi*`, `POST /api/proche`, `POST /api/cercle/titres`, `POST /api/cercle/quitter` répondent 404. Vérifié : l'interface n'en appelle aucune, donc pas de bouton mort. Conforme à D-075 (le reste par mises à jour), mais on ne peut pas quitter un cercle sans tout effacer.

---

## Soupçons non vérifiés

1. **Capacité à 18h.** Pools de 4 (jeu), 2 (comptes), 2 (envoi) connexions, délai de 10 s. Avec quelques centaines de joueurs qui ouvrent ensemble à 18h, des erreurs 500 sont possibles. Aucun essai de charge fait.
2. **Calendrier épuisé.** Quand il n'y a plus de texte du jour, `repondre` rend une partie nulle ; le comportement de l'écran (et du message de 18h) ce jour-là n'a pas été rejoué.
3. **Une réponse illisible bloque tout le cercle.** Dans Deviner et la révélation, un déchiffrement qui échoue (clé changée, ligne abîmée) lève une erreur : tout le cercle reçoit 500. Non provoqué en test.
4. **Fusion d'un provisoire devenu compte.** `connexion.ts` (`retrouver` → `fondre`) : si le joueur provisoire est devenu un compte entre-temps, le chemin n'a pas été rejoué.
5. **Google, comptes d'organisation.** La lecture du champ `hd` avec la seule portée `openid` est notée « à vérifier » par ses auteurs (`google.ts`) ; pas vérifiable sans Google.
6. **Autres lecteurs de compteurs.** `calculerLesTitres` (`revelation.ts:191-194`) lit `compte_semaine` le dimanche 18h ; les gestes d'après 18h vont en principe à la semaine suivante. Non rejoué à la bascule exacte.

---

## Ce que je n'ai pas relu

- `docs/etape-6/plan-etape2.md` (parties 4 et 7) et les rapports `etape2-*.md` : non lus, faute de temps ; la revue s'appuie sur le code, `CONTRAT.md`, le brief et les décisions D-070 à D-075.
- Migrations 0003, 0004, 0005, 0009 ; `src/regles/*` (le moteur) ; `totaux.ts`, `mesures.ts`, `textes.ts`, `email.ts`, `preparation.ts`, `dev.ts`, `association.ts`, `routes/message.ts`, `routes/web.ts`.
- Côté interface : `entree.js`, `compte.js`, `cercles.js`, `revelation.js`, `repondre.js` n'ont été parcourus que pour leurs appels au serveur ; leurs états d'écran (écran vide, double geste) ne sont pas relus.
- `jeu/pages/*` (lus par leur serveur seulement), le workflow de fabrication au-delà des deux gardes citées, le projet Xcode au-delà des réglages cités.
- Rien sur un vrai iPhone, rien contre les vrais services d'Apple et de Google, aucun essai de charge.
- `jeu/textes/a-ne-pas-ouvrir/` et `docs/essai/a-ne-pas-ouvrir*` : jamais ouverts, comme demandé.
