# Sortie sur l'App Store : la part du serveur (D-075)

*Back-end, avec la casquette Front-end pour les pages web. 21 décembre 2026. Rien n'est commis. Ce rapport sert à l'orchestrateur. La partie « Demain » peut aller au porteur telle quelle.*

## En bref

- **La garde des horaires est suspendue** jusqu'à la sortie (D-075). L'installation chez Scalingo part à toute heure, et le journal le dit. Pour la remettre en marche, il faut passer une seule constante à `false`.
- **Le lot de lancement existe.** Il suffit de mettre `"lancement": true` dans l'objet `lot`. C4 demande alors au moins 7 textes du jour, et les contrôles à fenêtre jugent ce qui reste possible. Lancé en mode lot de lancement, le vrai lot actuel n'a plus que **1 constat bloquant (C28)** et 10 constats « à confirmer ». C4, C22 et C23 ne bloquent plus.
- **Le serveur tient quand les jours manquent.** Il n'envoie pas de message un soir sans texte. Moins de 7 jours d'avance : une ligne au journal chaque jour. Un allongement arrivé en retard saute les jours déjà ouverts, au lieu d'être refusé.
- **`FIN_DU_TEST` est facultatif.** Sans lui, aucune session n'est coupée. `COMPTE_PORTEUR` sort du parcours : le porteur entre par « Créer mon cercle ».
- **Vérifié avec les réglages de production** : l'entrée du créateur, le relecteur d'Apple, Apple et Google ouverts, l'e-mail fermé, chaque écran avec le lot épuisé, et `/confidentialite` sans session.
- **Le guide du porteur (parties 3 à 6) est corrigé pour D-075.** Tests : **838 sur 838** passent.

---

## 1. Ce qui a été fait, fichier par fichier

### La garde des horaires (D-075)
- `jeu/src/serveur/garde-horaires.ts` : nouvelle constante `HORAIRES_SUSPENDUS = true`, commentée (« à remettre à false à la sortie »). Tant qu'elle vaut `true`, `verifierHoraires` répond « Horaires : règle suspendue jusqu'à la sortie (D-075). ». Le code de la règle reste intact. C'est le même principe que `REGLE_DES_HEURES` dans `app-testflight.yml` (Front-end) : qui remet l'une remet l'autre.
- `jeu/outils/garde-horaires.ts` : commentaire mis à jour.
- `jeu/tests/socle/garde-horaires.test.ts` : la règle est testée en forçant `false`, et la suspension a son propre test.

### Le lot de lancement
- `jeu/src/contrat.ts` (fichier commun, au plus petit) : un champ `FichierTextes.lot.lancement?: boolean`.
- `jeu/src/serveur/controles-textes.ts` :
  - la clé facultative est acceptée par C1, et doit être un booléen ;
  - C4 : avec la clé, au moins 7 textes du jour (`JOURS_DU_LANCEMENT`), réserve facultative, et une note « lot de lancement » ;
  - quand le lot est plus court que la fenêtre, C20 à C23 ne bloquent que si la première fenêtre complète échouera quoi qu'on ajoute. Fonctions exportées : `melangePossible`, `formePossible`, `groupesPossibles`, `sensPossibles` ;
  - C24 et C25 ne changent pas ;
  - C5 : `auteur.libelle` passe de 80 à 320 signes (demande de Contenu).
- `jeu/outils/controle-textes.ts` : nouvelle option **`--lancement`**. Elle contrôle un lot comme s'il portait la clé, sans toucher au fichier, pour que Contenu voie le résultat avant la mise sous scellés.
- `jeu/outils/lot-invente.ts` : `lotDeLancement(complet, jours, { reserves, lancement })`, pour les tests.
- `jeu/textes/FORMAT.md` : la clé (partie 2, avec exemples et limites), les lignes C4, C5 et C20 à C23, l'option `--lancement` (partie 7), et C30 avec les jours sautés (partie 10).

### Quand les jours manquent
- `jeu/src/serveur/textes.ts` :
  - à l'import, un jour déjà ouvert **et vide** est sauté (il est compté dans `sautes`) : son texte est rangé sans jour, et l'import passe. Avant, tout l'import était refusé (C30 « jour déjà ouvert »). Un jour ouvert qui porte un autre texte reste refusé ;
  - au démarrage, le journal écrit `jours sautes` avec le nombre ;
  - nouvelles fonctions : `joursAServir`, `texteSOuvreLe` et `JOURS_D_AVANCE = 7`.
- `jeu/src/serveur/planificateur.ts` : un soir sans texte, aucun message ne part, et le journal écrit une seule ligne `aucun texte ce soir`. Chaque jour, au ménage, s'il reste moins de 7 jours de textes, il écrit `jours bientot epuises` avec le nombre. Si la lecture échoue, le message part quand même.
- `jeu/src/serveur/principal.ts` : branchement de ces deux lectures, en lecture seule, sous le module `jeu`.
- `jeu/src/serveur/journal.ts` (commun, au plus petit) : trois détails ajoutés à la liste fermée (`jours sautes`, `jours bientot epuises`, `aucun texte ce soir`).

### `FIN_DU_TEST` facultatif ; `COMPTE_PORTEUR` hors du parcours
- `jeu/src/serveur/config.ts` : absent, `FIN_DU_TEST` ne bloque plus rien. Une valeur illisible empêche toujours le démarrage, pour qu'une date mal tapée ne passe pas pour une absence.
- `jeu/src/serveur/sessions.ts`, `jeu/src/contrat.ts`, `jeu/CONTRAT.md` : commentaires mis à jour. Les fonctions qui lisent cette date acceptaient déjà son absence.
- Le code de fin de test reste en place, inactif.
- `COMPTE_PORTEUR` : le code n'a pas changé. Il est déjà refusé dès qu'un compte existe (`porteurPossible()` et le verrou de `connexion.ts`). Je l'ai retiré du guide. Le garder aurait un autre défaut : un invité d'un compte ouvert par `COMPTE_PORTEUR` fait planter le défi (`routes/entree.ts`, « réponse d'entrée de l'invitant illisible »).

### Les pages web (points de Front-end)
- `jeu/src/serveur/pages.ts` :
  - `LIEN_TESTFLIGHT` est remplacé par **`LIEN_APP_STORE`**, facultatif, de la forme `https://apps.apple.com/app/id<numéro>`. Il est lu et validé ; absent, il est seulement signalé par son nom ;
  - sur la page d'invitation, avec le réglage : un bouton vers l'App Store, et la balise `apple-itunes-app` ;
  - sans le réglage : la phrase `sansApplication.chercher` (« Cherche « Elenchos » dans l'App Store… »), sans bouton ;
  - plus aucune étape TestFlight ;
  - sur `/`, une ligne de contact (`publique.contact`, rempli avec `RESPONSABLE_CONTACT`). Ces clés de texte sont maintenant dans `public/textes/pages.js` (un autre agent les y a mises).
- **`jeu/pages/invitation.js` : je n'y ai pas touché. Ce n'est pas moi qui le modifie.** Le bouton et la balise sont produits côté serveur, dans `pages.ts`, qui est mon fichier.
- `jeu/src/contrat.ts` : le commentaire du compteur `ipad` est aligné (seul le Mac compte ; sur un iPad, l'application se joue en mode iPhone).
- `jeu/CONTRAT.md` : les lignes sur l'iPad, TestFlight et `LIEN_TESTFLIGHT` sont alignées (2.1, 2.2, `/invitation`, compteurs, N2, page d'invitation). `jeu/DECISIONS-TECHNIQUES.md` : `LIEN_APP_STORE` remplace `LIEN_TESTFLIGHT` dans la liste des réglages. Ce sont des fichiers communs : une ligne chacun, sauf dans CONTRAT.md.
- `/confidentialite`, qui sert de « Support URL » : vérifiée **sans session, en production, par le vrai serveur**. Elle répond 200 en HTML et montre le contact. En clair (sans HTTPS), elle renvoie un 308 vers l'adresse chiffrée.

### Les tests
- Nouveaux :
  - `jeu/tests/socle/lancement-sans-base.test.ts` (11 tests) : C4, C1, C20 à C23 et C25 sur un lot de lancement ; l'allongement 7, puis 20, puis le lot complet ; l'option `--lancement` ;
  - `jeu/tests/socle/lancement.test.ts` (13 tests, avec la base) : import le 22, allongement, P le 21, lot épuisé puis allongé en retard, planificateur, et un bloc « production » (`CONTAINER`, sans `FIN_DU_TEST`, `COMPTE_PORTEUR` ni `VOIE_EMAIL`) qui couvre l'entrée du créateur, le relecteur d'Apple, chaque écran avec le lot épuisé et les pages web sans session.
- Mis à jour : `serveur-sans-base`, `preparation-sans-base`, `textes-sans-base` (C5 à 320), `pages-sans-base`, `tests/navigateur/pages-web.test.ts`.
- **`jeu/tests/socle/textes.test.ts` : une attente a changé, à cause de mon travail.** L'allongement très tardif était refusé (C30 « jour déjà ouvert »). Il passe maintenant, avec 1 jour sauté, et la base est remise dans son état d'avant pour le test suivant.

### Le guide du porteur
`docs/etape-6/pas-a-pas-etape1.md` : la date en tête, le sommaire, la règle 3, puis les parties 3 à 6 et « Ce qui n'est pas encore sûr ». Le ton, le « vous » et les ▲ sont gardés. Le détail est en partie 3 ci-dessous. Copie de la version d'avant : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/backend-pas-a-pas-avant.md`.

---

## 2. Résultats exacts

- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ». Le vrai lot (provisoire) y est seulement décrit : 24 textes, 18 constats bloquants, sans effet sur le contrôle du code.
- `IGNORER_HORAIRES=oui npm test`, avec la base de test : **838 tests, 838 passent, 0 échec** (123 s), tests dans Chromium compris.
  - Au premier passage, 12 tests échouaient. Dix étaient dans `revelation.test.ts`, sur les comptes de la semaine (`semaine` : 0 au lieu de 2). Ils viennent de B1, en cours chez un autre agent dans `emporter.ts` et `routes/revelation.ts`. Je ne les ai pas corrigés, et ils passaient au second passage. Les deux autres étaient dans `textes.test.ts`, à cause de mon travail ; ils sont corrigés (voir plus haut).
- Mes fichiers, un par un : garde-horaires 5/5 ; lancement-sans-base 11/11 ; pages-sans-base 8/8 ; serveur-sans-base 19/19 ; preparation-sans-base 10/10 ; textes-sans-base 45/45 ; lancement 13/13 ; textes 28/28.
- L'installation chez Scalingo, simulée (`CI=true`, sans base) : « Horaires : règle suspendue jusqu'à la sortie (D-075). », puis 138 tests sur 138.
- **Le vrai lot, en nombres seulement** (`--comptes`, je n'ai pas ouvert le fichier) :
  - tel quel, avec P le 22 : C4 1 bloquant, C22 3 bloquants, C23 3 bloquants, C28 1 bloquant ; C16 2, C17 3, C18 4 et C24 1 « à confirmer » ;
  - avec `--lancement` (P le 22 ou le 21, même résultat) : **seul C28 bloque (1)**. Restent C16 2, C17 3, C18 4 et C24 1 « à confirmer ». C4, C22 et C23 ne bloquent plus.

---

## 3. Demain, mardi 22 décembre : ce que fait le porteur, dans l'ordre

Ce qui doit être prêt **avant** son geste 5.1, et qui ne dépend pas de lui :
1. Le lot est scellé par Contenu (`"etat": "final"`, `"lancement": true`) et poussé jusqu'à `mise-en-ligne`. Sinon le journal dit « textes refuses » et le jeu n'a aucun texte.
2. « Créer mon cercle » (A1, `POST /api/creer`, autre agent) est fini et dans l'application. C'est la seule entrée du porteur dans le guide.
3. L'adresse du serveur est écrite dans `jeu/ios/adresse-serveur.txt` (B3, Front-end) dès que le porteur a donné le nom de son application, et les mots `A_ECRIRE` sont écrits (il en reste au moins un, `reglages.js`, `miseEnFormeUX`).

Le parcours du porteur, d'après le guide corrigé :
1. **Partie 3** (Scalingo, environ 1 h). En 3.7, il entre ces réglages, et pas d'autres :
   - `ADRESSE_PUBLIQUE`, `PROJECT_DIR=jeu`, `APPLE_ID_APPLICATION=io.github.ppcrepin.elenchos`, `FABRICATION_MINIMALE=0`, `PREMIER_JOUR` : la veille du jour où il pose les trois clés (5.2), ou le jour même s'il les pose après 16h30 (D-077, point 4, à ratifier ; pas-à-pas 3.7) ;
   - `RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`. Ils sont publics, et le guide le dit ;
   - les cinq réglages d'Apple (`APPLE_ID_EQUIPE`, `APPLE_ID_CLE_MESSAGES`, `APPLE_CLE_MESSAGES`, `APPLE_ID_CLE_CONNEXION`, `APPLE_CLE_CONNEXION`) ;
   - plus tard : Google, quand l'équipe lui en donne les gestes, puis `LIEN_APP_STORE` le jour de la sortie ;
   - jamais `FIN_DU_TEST` ni `COMPTE_PORTEUR` (« supprimez-les si vous les aviez ajoutés »).

   Cette liste correspond à ce que lit `config.ts`.
2. **Partie 4** : il écrit le nom de son application, puis **« Allez-y »** le jour même. Il n'y a plus de feu vert la veille ni d'heures interdites. J'ai écrit que cet « allez-y » vaut pour la mise en ligne et pour la fabrication qui la suit ; l'envoi à Apple en demande un autre. C'est ma lecture de D-075 : vous pouvez la changer.
3. **5.1** : il branche la branche `mise-en-ligne` ; le journal d'installation montre la ligne de suspension.
4. **5.2** : les trois clés, le redémarrage, puis la ligne « pret » dans **Logs**. Une ligne « reglages incomplets » est normale si elle ne nomme que `LIEN_APP_STORE` (et Google tant que Google n'est pas réglé). « textes refuses » l'envoie à la partie 6.
5. **5.3** : TestFlight, puis dans Elenchos **Créer mon cercle**. Viennent ensuite la carte d'accord, trois textes, le pseudo, **Continuer avec Apple**, puis **Recevoir le message de 18h**. L'ordre des écrans est marqué ▲.
6. **5.4** : le message de 18h chaque soir, dès que 5.3 est fini. Première révélation commune deux jours après `PREMIER_JOUR`, à 18h, la deuxième le lendemain. L'envoi à Apple est proposé ensuite (D-075).
7. **Partie 6** : les lignes sur `COMPTE_PORTEUR` et sur les heures sont remplacées. Une ligne est ajoutée pour « textes refuses ».

*Tranché depuis : la veille (D-077, point 4, à ratifier), puis rendu conditionnel à l'heure de 5.2 par le pas-à-pas (3.7). Ce qui suit est gardé pour mémoire.*

**À trancher par vous : `PREMIER_JOUR` le 21 ou le 22.** Les deux sont testés.
- Avec le **22** (c'est ce que dit le guide) : le premier texte s'ouvre le mardi 22 à 18h, et la première révélation a lieu le jeudi 24.
- Avec le **21** : le premier texte est déjà ouvert à l'installation du mardi matin. Le porteur peut y répondre tout de suite, et la première révélation a lieu le **mercredi 23**. Les deux révélations sont donc atteintes un jour plus tôt (jeudi 24), et l'envoi à Apple peut partir un jour plus tôt.
- Le prix du 21 : C26 demande que chaque vote soit antérieur au 21 (au lieu du 22). Sur le vrai lot, `--lancement` donne le même résultat pour les deux dates.
- Dans les deux cas, la date ne peut plus changer après le premier import.

---

## 4. Pour Contenu : marquer le lot de lancement

- **Le champ** : `"lancement": true`, **dans l'objet `lot`**, à côté de `nom`, `exemple`, `etat` et `date`. Exemple : `"lot": { "nom": "lancement", "exemple": false, "etat": "final", "date": "2026-12-21", "lancement": true }`. Il faut aussi `"etat": "final"` : en ligne, un lot provisoire est refusé (C31).
- **La commande, avant de sceller**, lancée dans `jeu/` (elle ne modifie pas le fichier) :
  `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-22 --lancement --comptes`
  Après la mise sous scellés, la même commande sans `--lancement` doit dire « OK ». Il faut utiliser la vraie date P (C26 et C27). Le fichier `confirmations.json` placé à côté du lot est lu tout seul. Il reste à traiter : C28 (1 texte de réserve en défaut ; la réserve est facultative dans un lot de lancement) et les 10 « à confirmer ».
- **L'allongement** :
  - chaque texte déjà servi reste identique (même rôle, rang et contenu) ; on ajoute à la suite ;
  - la clé reste tant que le lot a moins de 56 textes du jour ou moins de 3 de réserve ;
  - tous les votes restent antérieurs à P (C26) ;
  - le journal écrit `jours bientot epuises` dès qu'il reste moins de 7 jours de textes. Avec P le 22 et N textes du jour, le dernier texte s'ouvre le 21 décembre plus N jours ; c'est sur cette date que l'allongement se planifie.

---

## 5. Pour le relecteur d'Apple : les commandes

Elles se lancent après la mise en ligne, dans un conteneur ponctuel de Scalingo :

- le lien de relecture (30 jours, réutilisable ; chaque ouverture crée un cercle de démonstration neuf) :
  `scalingo --region osc-fr1 --app elenchos run node outils/lien-relecture.ts`
- après la relecture, pour effacer les comptes des relecteurs :
  `scalingo --region osc-fr1 --app elenchos run node outils/lien-relecture.ts --effacer`
  (`--retirer` retire les liens sans rien effacer)
- en secours, si « Créer mon cercle » n'était pas prêt, un lien de créateur (7 jours, usage unique) :
  `scalingo --region osc-fr1 --app elenchos run node outils/lien-createur.ts`

**Une limite, franchement : l'équipe ne peut pas lancer ces commandes.** Il faut l'outil en ligne de commande de Scalingo, connecté au compte du porteur, et le porteur ne nous envoie aucun secret (D-048). En pratique, c'est le porteur qui les lance. Le lien s'affiche une fois chez lui, et il le colle dans les notes de relecture d'App Store Connect. Il faut donc un pas-à-pas pour l'envoi à Apple avant le vendredi 25. J'ignore si le tableau de bord de Scalingo offre une console sans cet outil ▲.

Le relecteur doit ouvrir le lien **après le mercredi 23 à 18h**. Avant, avec P le 22, la démonstration n'a pas encore de « texte d'hier » à faire deviner (c'est ce que dit le calendrier ; le test, lui, vérifie le jeudi 24 à 11h : texte d'hier T04, trois cartes). Un envoi à Apple après le vendredi 25 respecte cette condition.

---

## 6. Décisions touchées

- **Aucune décision du porteur n'est modifiée.** J'applique D-075 point 2 : la garde des horaires est suspendue, et l'« allez-y » du jour suffit (guide, règle 3, partie 4). J'applique aussi D-075 point 1 et D-074 : on ouvre avec un lot court.
- **Règles de l'équipe modifiées, en le disant :**
  - **C30** (FORMAT, travail 2-1) : un jour ouvert et vide est sauté au lieu de faire refuser l'import ;
  - **C4** : la règle des 56 textes venait de D-062, que D-075 remplace ; avec la clé, 7 suffisent ;
  - **C5** : `auteur.libelle` passe à 320 signes ;
  - **D-068** (`COMPTE_PORTEUR`) : arbitré par l'équipe puis ratifié par D-069, pour l'étape 1 seulement ; sorti du parcours, code gardé. Rien n'est modifié : D-068 ne valait que pour l'étape 1.
- `FIN_DU_TEST` n'est plus exigé en ligne. La revue de code (A3) le demandait, et D-075 met fin au « test ».

---

## 7. Doutes et points à suivre

1. **`test-18h.yml` applique encore l'ancienne règle des heures.** Il tourne sur `mise-en-ligne`, avec la suite `test-18h/`, dont la garde n'est pas suspendue. Si Scalingo attend cette vérification avant d'installer, une installation de 15h à 19h ou le dimanche serait retenue. Le matin, rien ne change. C'est à Front-end (workflows), et le guide le signale dans « Ce qui n'est pas encore sûr ».
2. **L'écran « En attendant » d'un soir sans texte** reste muet, et le compte à rebours « Nouveau texte dans… » devient faux. Le corriger demande une valeur du contrat et Front-end. Le serveur, lui, n'envoie rien ce soir-là.
3. **C26 est global** : tous les votes doivent être antérieurs à P. Un allongement ne peut donc pas contenir un texte voté après le premier jour. Cette règle pourrait être assouplie texte par texte (vote antérieur à son jour d'ouverture), ce que E11 permet. Je ne l'ai pas fait.
4. **Effacement des comptes inactifs à 12 mois** : à construire avant décembre 2027 (`src/base/menage.ts`, revue A3).
5. **`auteur.libelle` peut maintenant faire 320 signes**, affichés à la révélation. UX doit vérifier la longueur à l'écran.
6. **La page d'invitation sur iPad** : le script (`invitation.js`, autre agent) y montre encore N2. Pourtant l'application s'installe et se joue sur iPad. CONTRAT.md garde cette phrase tant que ce point n'est pas tranché.
7. **Ce qui reste dit « TestFlight »** dans CONTRAT.md : l'écran « mise à jour requise » (« dans TestFlight ») et le message N17. Ce sont des mots de Front-end et d'UX ; je n'y ai pas touché.
8. **La règle 20** (heures de l'erratum à l'import) n'est pas suspendue : c'est une règle du jeu, pas une règle de mise en ligne.
9. **Les lignes de journal nouvelles** (`jours sautes`, `jours bientot epuises`) ne sont pas expliquées au porteur dans le guide. Il n'a pas à lire le journal chaque jour, mais quelqu'un doit suivre l'avance du lot (partie 4).

---

## 8. Dépendances avec les autres travaux

- **Mon code ne dépend pas** de `emporter.ts`, `routes/revelation.ts`, `routes/deviner.ts`, du limiteur de `serveur.ts` ni de `routes/connexion.ts`. Je n'y ai pas touché.
- **Le guide, lui, dépend de A1** (« Créer mon cercle », autre agent) : c'est la seule entrée du porteur demain. Mon test de production passe par un lien de créateur, c'est-à-dire le même parcours après `POST /api/lien`. Il ne teste pas `POST /api/creer` lui-même.
- Pas touchés : `jeu/ios/`, les workflows, `jeu/pages/invitation.js`, `public/textes/*.js`, `/x.js` et `jeu/textes/a-ne-pas-ouvrir/`. Ce dernier dossier n'a été lu que par l'outil, en nombres.
