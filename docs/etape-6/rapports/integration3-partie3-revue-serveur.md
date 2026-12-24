# Intégration 3, troisième partie, serveur : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 24 décembre 2026.*

Relu sur `a60aed4` (copie `(copie de sonde de la revue)`), commits `78be31b..a60aed4`, périmètre serveur : `jeu/src/`, `jeu/outils/`, `jeu/tests/socle/`, `jeu/tests/interface/`, `jeu/CONTRAT.md`, `jeu/DECISIONS-TECHNIQUES.md`, `jeu/src/base/LISEZMOI.md`.

## Verdict

**OK avec corrections.** Aucun défaut bloquant, aucun défaut de sécurité. Les cinq points demandés tiennent. Trois corrections, toutes petites : une ligne de journal avant la mise en ligne, un compte à lire sur la vraie base, une ligne manquante dans le contrat.

## Réponses aux cinq points

**1. Les gardes des écrans d'avant (`a60aed4`) : tiennent.**
- *Un écran d'avant peut-il encore recevoir ce qu'il ne sait pas dessiner ?* Non, par le serveur. La phrase de la semaine n'est servie que par `GET /api/revelation` ; `defi_arrete` que par `parcoursProvisoire` (`routes/entree.ts` l. 324). Les deux passent par leur garde. Une application (aucun numéro connu, `null`) et une page sans `Elenchos-Ecrans` reçoivent l'ancienne forme.
- *La reprise se cale-t-elle sur les étapes servies ?* Oui. `repriseDans` reçoit les étapes filtrées (`revelation.ts` l. 814). Une marque restée sur `phrase` (posée par une page de cette version) donne, à un écran d'avant, sa dernière étape. Les lectures internes (`ceQueLeJoueurAVu`, « Finir / Revoir », le signal d'étape) ne dépendent pas de l'étape `phrase` : je n'ai trouvé aucun chemin où un écran d'avant reste bloqué ou compte comme vu ce qu'il n'a pas vu.
- *Un en-tête forgé ouvre-t-il quelque chose ?* Non. `Elenchos-Ecrans` n'est lu qu'avec la porte web (`serveur.ts` l. 374), et ne change que la forme des données du joueur lui-même (son état, sa phrase). Il ne donne aucun droit, aucune donnée d'un autre. Forgé par une application, il est ignoré deux fois (au serveur, puis dans la garde). Deux en-têtes répétés, une valeur vide, négative, décimale ou trop longue : non lus.

**2. Les trois interrupteurs (`a945aa3`) : tiennent.**
- *Le ménage n'efface-t-il qu'un cercle sans membre ?* Oui. La liste vient de `cerclesSansMembre`, puis chaque effacement revérifie « aucun membre » sous le verrou du cercle (`effacement.ts` l. 113-118).
- *Peut-il effacer un cercle vivant ?* Je n'ai pas trouvé de chemin. Un cercle naît avec son créateur dans la même transaction (`routes/cercles.ts` l. 461, `0009-demonstration.sql` l. 163, `outils/joueurs-inventes.ts` l. 125) : le ménage ne le voit pas avant qu'il ait un membre. Aucun lien ne mène à un cercle vide (le lien part avec la place de l'invitant, clé étrangère en cascade, `0001-tables.sql` l. 193). Une entrée prend le même verrou que le ménage (`membre_avant_entree`). Un cercle de démonstration a toujours ses membres inventés, puis part d'un bloc.
- *Le premier passage ?* Il efface tous les cercles déjà vides, quelle que soit leur date, avec leur histoire, dans un seul point de reprise : si un seul échoue, aucun ne part ce jour-là, le journal le dit, et le ménage suivant réessaie. Voir les constats 1 et 2.

**3. Les tests des échéances (`d10763a`) et de la phrase du dimanche (`0292d17`) : ils testent ce que disent leurs noms.** Chaque refus est constaté ligne présente en base, avec l'autre côté de la borne. Réserve mineure : remarque a.

**4. L'outil de l'alerte (`252a858`) : correct.** `chezScalingo` ne reconnaît que `CONTAINER`, `APP`, `STACK`, non vides. La phrase hors ligne ne sort qu'après le réglage et le compte (`alerte.ts` l. 217-221 : le compte, puis l'envoyeur), et seulement si une clé d'envoi est là. Réserve mineure : remarque b.

**5. La carte et le contrat : vrais d'après le code**, à une ligne manquante près (constat 3) et une nuance (remarque c).

## Constats

### Moyens

**1. Le premier effacement des cercles vides ne laisse pas de trace à part dans le journal.**
- Fichier : `jeu/src/base/menage.ts`, l. 125-132 (`journaliser`).
- Ce qui manque : le nombre de cercles vides effacés est fondu dans le total « echeances effacees » (`ECHEANCES.reduce(..., bilan.cerclesVides)`). Seule la panne a sa ligne.
- Scénario : le lendemain de la mise en ligne, le ménage de 4 h efface, pour de bon, les cercles restés vides d'avant, avec leurs titres passés. Le journal dit « echeances effacees : 37 ». Personne ne peut dire si 0 ou 5 cercles sont partis, ni le vérifier après coup.
- Correction : une ligne de journal propre, sans identifiant (`detail: 'cercles vides effaces', nombre`), comme pour « provisoire efface ». Un test dans `menage.test.ts` (l. 283).

**2. Personne n'a compté les cercles vides de la vraie base avant d'allumer.**
- Fichier : `jeu/src/base/effacement.ts`, l. 174 ; rapport de l'auteur, partie C (« Je n'ai lu aucun chiffre de la vraie base »).
- Ce qui casse : rien dans le code. Mais l'effacement est irréversible et son ampleur au premier passage est inconnue.
- Scénario : un cercle laissé vide par un « Tout effacer » dont le second temps a échoué part au premier ménage. C'est le comportement voulu (D-121) ; le porteur doit seulement savoir combien.
- Correction : avant la mise en ligne, lire un seul nombre sur la vraie base (`SELECT count(*) FROM cercle c WHERE NOT EXISTS (SELECT 1 FROM membre m WHERE m.cercle_id = c.id)`) et le donner au porteur avec l'annonce. Attendu : 0 ou très peu.

### Mineur

**3. `CONTRAT.md` ne décrit `defi_arrete` nulle part ailleurs qu'en C3.**
- Fichier : `jeu/CONTRAT.md`, table de 2.1 (l. 150-153) et l. 587 ; l'état n'apparaît qu'à la l. 1017.
- Ce qui casse : C3 dit que le serveur sert `defi_arrete` « sinon `dehors` », mais la table des états de 2.1 n'a pas de ligne pour lui. Seul `src/contrat.ts` (l. 237-240) le définit. Antérieur à cette partie, mais c'est elle qui le cite dans le contrat.
- Correction : une ligne `defi_arrete` dans la table de 2.1 (l'écran du défi arrêté, « Effacer mes réponses » : `POST /api/tout-effacer`), avec le renvoi à C3.

## Remarques mineures

- **a. Les bornes sont testées à ± 1 seconde ou ± 1 minute, jamais à l'instant exact.** Le code refuse à l'instant même (`<=`, `connexion.ts` l. 450, 485, 522 ; `>` l. 618), comme le ménage efface (`<=`). Un test à l'instant exact fermerait le sens de l'inégalité. Sans urgence.
- **b. `APP` est un nom courant.** Une machine de développement qui porterait `APP` (certains outils le posent), avec les clés d'envoi et un tunnel vers la base, enverrait l'essai. Il faut trois conditions à la fois ; `CONTAINER` et `STACK` sont plus sûrs. À garder en tête, pas à changer.
- **c. La carte dit « valable 7 jours », la ligne reste un peu plus.** `carte.ts`, ligne `invitation` : le lien échu n'est plus accepté à l'échéance, mais sa ligne part au ménage qui suit (jusqu'à un jour plus tard). Le champ `duree` parle de conservation : « valable 7 jours, effacé au ménage qui suit » serait exact. Même nuance qu'avant le changement. Le lien jamais servi part aussi si l'invitant fait « Tout effacer », pas seulement s'il quitte.
- **d. Le défaut de `phraseSansCurseur` est « servir ».** `revelation.ts` l. 802 : `o.phraseSansCurseur !== false`. Un futur appelant de `calculer` qui rendrait des étapes sans passer l'option servirait la phrase sans curseur à tous. Aujourd'hui, seul `GET /api/revelation` rend des étapes, et il la passe. Un défaut inverse (servir seulement si `true`) serait plus sûr.
- **e. Les deux numéros à `null` n'ont aucun rappel.** Tant que `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR` et `PREMIERE_FABRICATION_DEFI_ARRETE` ne sont pas écrits, l'application de cette version ne reçoit ni la phrase floue ni `defi_arrete`. L'auteur le dit. Rien ne casse si on l'oublie, et aucun test ne le rappelle : à inscrire dans la liste du départ de la fabrication.
- **f. La seconde vérification du ménage n'a pas de test.** Contre-épreuve : sans le « aucun membre » de l'effacement, `quitter.test.ts` tombe largement, mais `menage.test.ts` reste vert (16/16). Normal : la liste du ménage ne contient que des cercles vides, et la seconde vérification ne sert qu'à une course que je crois impossible (point 2). Défense en profondeur, non testée.
- **g. L'application n'est plus couverte, pour la phrase sans curseur, que par le nouveau test.** `badges`, `phrase-semaine` et `versions-des-textes` lisent la révélation par la page. L'auteur le signale ; je confirme que c'est suffisant aujourd'hui.

## Ce que j'ai lancé

Base jetable PostgreSQL 16, port 55067, arrêtée et effacée à la fin. Fichiers lancés un par un, tous verts :

| Fichier | Résultat |
|---|---|
| `socle/alerte-sans-base` | 9/9 |
| `socle/alerte` | 40/40 |
| `socle/cercles-vides-sans-base` | 1/1 |
| `socle/interrupteurs-sans-base` | 2/2 |
| `socle/porte-web-eteinte-sans-base` | 1/1 |
| `socle/defi-arrete` | 13/13 |
| `socle/phrase-semaine` | 22/22 |
| `socle/badges` | 34/34 |
| `socle/entree` | 15/15 |
| `socle/compte` | 36/36 |
| `socle/menage` | 16/16 |
| `socle/quitter` | 170/170 |
| `socle/versions-des-textes` | 6/6 |
| `socle/restauration-choix` | 20/20 |
| `socle/restauration-liens` | 24/24 |
| `socle/demonstration` | 32/32 |
| `socle/cercles` | 21/21 |
| `interface/textes` | 15/15 |

- `npx tsc -p tsconfig.json` : 0.
- Une contre-épreuve à moi : dans `src/base/effacement.ts` l. 116, la condition « aucun membre » retirée. `quitter.test.ts` tombe (plus de vingt tests, dans les deux modes) ; `menage.test.ts` reste vert (remarque f). Fichier remis, comparé octet pour octet à `a60aed4` : identique.
- Écart avec le rapport de l'auteur : il annonce 49/49 pour les tests de l'alerte ; j'en compte 40 + 9 dans deux fichiers. C'est le même total.

## Limites

- **Je n'ai pas rejoué la série entière** (1 243 tests du socle) : 18 fichiers, ceux que la partie touche ou dont elle dépend. Pas de `npm run build`, pas de `controle`.
- **Je n'ai pas refait les contre-épreuves de l'auteur** (gardes de la phrase, quatre comparaisons de `connexion.ts`, liaison de `entree.ts`). Je les ai jugées à la lecture : chaque test échouerait bien sans la ligne visée.
- **Aucune course jouée.** « Aucun cercle vivant n'est effacé » repose sur ma lecture des verrous et des clés étrangères, et sur les tests existants de `quitter.test.ts`, pas sur une épreuve de concurrence à moi.
- **La garde de la page vaut ce que vaut `public/client.js`**, hors de mon périmètre. Si une page chargeait un `client.js` de cette version avec des écrans d'avant (un chargement à cheval sur la mise en ligne), l'en-tête mentirait. Les fichiers partent en `no-cache` avec empreinte : la fenêtre est de quelques secondes. À l'autre relecteur de le confirmer.
- **Rien lu de la vraie base**, ni des rapports de Back-end et de Front-end que le commit cite.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.

## Note de l'orchestrateur sur le constat 2

L'équipe ne lit aucun chiffre de la vraie base, même un compte de cercles (D-048 ; D-120). Le compte proposé n'est donc pas fait. Le constat est traité ainsi :
- **Ce qui peut partir au premier passage.** D'après le code (Back-end, `rapports/annonce-integration3-backend.md`, question 2 ; et ce relecteur, point 2), un seul cas laisse un cercle sans membre avant cette version : un « Tout effacer » dont le second temps a échoué. Ce cercle ne garde que des données de joueurs qui ont tous demandé l'effacement, puisque « Quitter » n'était pas en ligne. L'effacer, c'est faire ce qu'ils ont demandé.
- **Ce que voit le porteur.** L'annonce le dit en clair, et son « allez-y » couvre cet effacement (D-102 point 3). La ligne de journal du constat 1 lui montre ensuite le nombre, dans Scalingo, sans identifiant, et l'équipe ne le demande pas.
