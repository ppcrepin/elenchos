<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 3, seconde partie : la revue de code

Relu : `(copie de l’intégration 3)`, branche `integration-3`, de `11e8f21` à `78be31b`. Revue faite sur un autre modèle que les auteurs, en 25 minutes environ.

## Verdict : OK avec corrections

Aucune garde, aucune branche ni aucun test perdu trouvé dans les résolutions de `62ffead`. Aucun test affaibli trouvé. Trois corrections à faire, aucune bloquante pour la suite de l'intégration ; la première est à trancher avant la mise en ligne de l'outil de l'alerte.

## Constats, du plus grave au moins grave

### 1. L'outil de l'alerte : la garde « chez l'hébergeur » ne garde presque plus rien (exécuté)

- **Où** : `jeu/outils/alerte-porteur.ts`, l. 79 (`const chezLHebergeur = d.config.enLigne || d.config.protege;`) ; `jeu/src/serveur/garde-horaires.ts`, l. 27 (`MARQUEURS_PROTEGES`).
- **Ce qui casse** : `protege` est vrai dès qu'une de ces variables existe : `SOURCE_VERSION`, `APP`, `CONTAINER`, `SCALINGO_POSTGRESQL_URL`, `STACK`, `CI`, `GITHUB_ACTIONS`. Or `SCALINGO_POSTGRESQL_URL` est la variable que l'outil lit lui-même pour trouver la base (`config.ts`, l. 212). Quiconque lance l'outil depuis sa machine avec cette variable (un tunnel vers la base, une copie restaurée, un fichier de réglages recopié de Scalingo) est donc « chez l'hébergeur », et l'essai part pour de bon si les clés sont là. Même chose avec `CI=true`, que beaucoup d'outils et de machines posent hors de GitHub.
- **Exécuté** : `lireConfig` avec `CI`, `GITHUB_ACTIONS` ou `SOURCE_VERSION` seuls rend `enLigne: false, protege: true`. Le test ajouté dans `alerte.test.ts` prouve lui-même que `SCALINGO_POSTGRESQL_URL` seul suffit pour que l'essai parte (« Essai envoyé à 1 appareil. »).
- **Portée réelle** : limitée. Le message ne peut aller qu'aux appareils du compte du porteur, après 18h30, et il faut de vraies clés et une base qui contient ce compte. Aucun joueur n'est touché. Le serveur garde sa condition (`enLigne`), non changée. Mais le commentaire « Rien ne part en local » (l. 75) n'est plus vrai.
- **Correction proposée** : ne pas réutiliser `protege`, dont le sens est autre (refuser les réglages dangereux, d'où `CI`). Écrire dans l'outil sa propre liste, réduite aux marques que seul Scalingo pose et que personne ne recopie : `CONTAINER`, `APP`, `STACK`. Retirer `SCALINGO_POSTGRESQL_URL`, `SOURCE_VERSION`, `CI`, `GITHUB_ACTIONS`. Ajouter au test les quatre cas « ne part pas ». À défaut, corriger le commentaire et l'en-tête de l'outil pour dire ce que la garde vaut vraiment. Reste à vérifier une fois chez Scalingo ce que `scalingo run` pose (limite déjà dite par l'intégrateur).

### 2. Le lien d'un joueur inscrit, rouvert en plein défi : sans doute le bandeau « Un défi à la fois » à tort (lu, non exécuté)

- **Où** : `jeu/public/ecrans/entree.js`, `relire` (l. 289 à 300 environ) et `ouvrirLeLien` (l. 345 à 352) ; `jeu/src/serveur/routes/entree.ts`, l. 391.
- **Ce qui a changé** : le lot A rendait le lien dans `relire` dès que la première réponse était partie (intégration 1, constat 7). La fusion retire ce geste, comme le rapport le dit (partie 3, point 1), pour que le lien rouvert dise « déjà membre » ou le défi arrêté.
- **Scénario** : un joueur inscrit entre par un lien, envoie sa première réponse, puis un refus qui change l'étape arrive au milieu du défi (`etape_incorrecte`, `non_connecte`, `mise_a_jour_requise`). `relire` relit l'état, le lien est encore là, `POST /api/lien` repart. Le serveur répond `entree_en_cours` pour tout compte qui a un défi en cours (l. 391), y compris le sien. L'écran pose alors `memoire.unDefi = true` : le bandeau « Un défi à la fois » s'affiche alors que le joueur n'a touché aucun autre lien.
- **Ce que je n'ai pas fait** : je n'ai pas joué ce scénario. Le lot 7 seul avait peut-être déjà ce comportement ; le lot A seul ne l'avait pas.
- **Correction proposée** : un test du navigateur sur ce cas. S'il confirme, ne lever `unDefi` que si le jeton rouvert n'est pas celui du défi que l'écran jouait (le garder avant `oublierLeDefi()` dans `relire`).

### 3. `app.js` : pendant l'attente du cercle choisi, la main est sur la page (exécuté, comportement voulu, à faire valider)

- **Où** : `jeu/public/app.js`, `rendre`, la branche `fermee` et `ouvreurAttendu` ; `jeu/tests/navigateur/cercles.test.ts`, le test « Tes cercles, au clavier ou avec TalkBack ».
- **Constat** : le test du lot A attendait la main sur « Famille ▾ » pendant le chargement. Il attend maintenant `'la page'`, puis « Amis ▾ » une fois le cercle chargé. C'est un test du lot A changé pour passer, mais le changement est justifié (l'écran du lot 7 est vide pendant l'attente), dit dans le rapport, et la suite du test tient toujours la promesse (la main revient au bouton, à sa marque). Le test passe (109 sur 109 pour les trois fichiers lancés).
- **Reste** : entre les deux dessins, VoiceOver ou un clavier n'ont la main sur rien. Si le chargement échoue, `ouvreurAttendu` reste jusqu'au prochain toucher ou changement d'écran, et la main ne va nulle part (lu, non exécuté). À faire voir à UX ; pas une erreur de fusion.

### 4. Détails (lus)

- `jeu/tests/navigateur/cercles.test.ts`, aide `apresLaFeuille` : le commentaire dit « 0,6 s », la garde vaut 0,3 s (`GARDE_FEUILLE_MS`). L'attente de 650 ms est large, elle ne masque pas de course que j'aie vue.
- `jeu/public/ecrans/compte.js`, l. 803 : `ecranInjoignable` prend `memoire.avis` comme titre. C'est juste aujourd'hui, car `chargerLeCompte` pose toujours l'avis avec l'état `injoignable`. Plus sûr : garder la phrase du refus dans un champ à elle.
- `jeu/tests/navigateur/avis-du-cercle.test.ts` : le troisième nom du « pire cas » fait 41 signes, les deux autres 42, pour un maximum du jeu de 40. Déjà vrai avant ; le test est donc plus dur que le jeu, pas plus faible.

## Ce qui a été vérifié et tient

**Les résolutions de `62ffead` (lu, comparé aux deux parents).**
- `app.js`, `actualiser` : la garde du lot 7 (`demandeA`) est entière ; l'horloge n'est écrite qu'à un seul endroit, avec `demandeA` ; `oublierUneRevelationPassee` du lot A est gardé. Le seul écart avec le lot A dans cette fonction est la garde.
- `app.js`, `rendre` : la règle du titre du lot 7 (`titrePose`) et les règles du lot A (feuille, bouton tenu dans la feuille, ouvreur, choix) gardent leur ordre. J'ai suivi sept cas à la main (changement d'écran avec ou sans feuille, feuille qui s'ouvre sur un écran sans titre, feuille qui part vers un écran vide, écran vide qui reçoit son titre) : aucun ne diffère des deux parents, hors le constat 3.
- `app.js`, la garde de 0,3 s : entière, non touchée par la fusion.
- `entree.js` : `OBJET_CARTE` retiré à bon droit, `'carte'` est dans `OBJETS_VU` (`src/contrat.ts`, l. 1135) et la route `vu.ts` le lit. Tous les `g.oublierLien(...)` passent un jeton : aucun appel du lot 7 sans argument n'est resté.
- `compte.js` : une seule `ecranInjoignable` ; le refus du serveur du lot 7 y est bien reporté ; `finirRejoindre` porte les deux paramètres (`lien` du lot A, `fin` du lot 7) à ses cinq appels.
- `ecrans.js`, `natif-web.js`, `type.js` : les deux côtés sont là.

**Les tests changés (lu).**
- `reglages-tiennent` : le retrait de `LOT_A` ne retire aucune mesure. Les tests mesurent maintenant la vraie feuille de style, et le dernier test vérifie les valeurs exactes (8, 8, 8 et 6 px) au lieu de l'ancien témoin.
- Les deux scénarios du dessin (`pire`, `mixte`) sont rendus plus durs, pas plus faciles ; les attentes (`< 112`, `>= 112`, pas de dessin, aucun défaut) ne changent pas.
- Fusion de la barre : hors ces deux scénarios, les tests du lot arrivent mot pour mot.

**Exécuté sur la copie de sonde, base jetable du port 55065.**
- `tests/socle/alerte.test.ts` et `carte-refusee.test.ts` : 74 sur 74.
- `tests/socle/quitter.test.ts` : 170 sur 170 (deux fois).
- `tests/navigateur/cercles.test.ts`, `reglages-tiennent.test.ts`, `compte.test.ts` : 109 sur 109.

**`quitter.test.ts` (lu et exécuté).** Le test de Vic mord sur l'ordre des verrous, d'après la contre-épreuve de l'intégrateur, que je n'ai pas rejouée. Celui d'Uma ne mord pas sur l'ordre (l'intégrateur le dit) : il prouve seulement que les deux gestes finissent.

**`carte-refusee.test.ts` (lu et exécuté).** Le test dit bien ce qu'il annonce : répondre refusé, quitter accepté, la marque reste.

## Limites

- **Non relu** : `ecrans/reglages.js` (552 lignes), `defi-arrete.js`, `droits-pages.js`, `style.css`, `ecrans/aujourdhui.js`, `ecrans-video.ts` (`e95c175`), les textes de `f4bd2ad`, et le détail de la fusion de la barre hors de ses tests. Le temps n'y suffisait pas.
- **Tests du lot 7 non comparés un par un** : `entree.test.ts`, `reglages.test.ts`, `droits-pages`, `droits-sans-cercle`, `porte-web`, `dimanche-soir` n'ont pas été comparés à leur parent. Les attentes de 650 ms après une feuille n'ont été lues que dans `cercles.test.ts`.
- **Non exécuté** : les constats 2 et 3 (cas d'échec) sont des lectures. Aucune contre-épreuve de ma main n'a été jouée ; celles de l'intégrateur ne sont pas rejouées.
- **Le test rouge du contraste** n'est ni lancé ni compté, comme demandé.
- Rien n'est écrit dans `(copie de l’intégration 3)`. La base est arrêtée et `(base jetable de la revue)` effacé. Aucun fichier de la copie de sonde n'est modifié.
EOF
ls -la $S/revue-integ3-partie2.md; ls (base jetable de la revue) 2>&1 | head -1
