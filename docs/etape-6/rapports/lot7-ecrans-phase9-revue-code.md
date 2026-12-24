<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 9 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, de `73c1245` (exclu) à `d8ebaf4`, deux commits. Je n'ai rien modifié, commité ni poussé dans la copie : elle est propre sur `d8ebaf4`, seul `jeu/node_modules` reste non suivi, comme au départ.

## Verdict

**OK avec corrections.** Les deux corrections font ce que la revue demandait et leurs tests mordent. Mais la correction de la feuille introduit un défaut neuf : après une panne ancienne de Le Cercle, « Changer » n'ouvre plus « Tes cercles », même serveur revenu. La correction tient en trois lignes, essayée en sonde.

## Les vérifications

Toutes sur `d8ebaf4`, au premier plan.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | code 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | code 0, 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Tests des règles | 105 sur 105 |
| Socle, base jetable au port 55043 | 794 sur 794, 150 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, 265 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 311 sur 311, 265 s |

- Le navigateur compte 556 tests, comme le dit le rapport.
- La base est arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés.

## Les contre-épreuves

Dans la copie de sonde. Chaque correction est retirée seule, puis le fichier rendu à l'identique (contrôlé par `cmp` contre `(copie du lot 7 écrans)`).

| Correction retirée | Résultat |
|---|---|
| `cercles.js` l. 1082 : `if (memoire.mesCercles === null) memoire.feuille = false;` | Détecté : 1 échec sur 8, le nouveau test, sur « aucune feuille » |
| `compte.js` l. 251 : `memoire.etatCompte = 'injoignable';` sur le refus | Détecté : 2 échecs sur 4, les deux cas (erreur 500, « trop de demandes ») |

## Les réponses aux questions

### 1. La feuille revient-elle quand il le faut ?

- **Liste lue, Le Cercle en échec, « Changer » : oui.** En sonde (la lecture du cercle muette), la feuille s'ouvre sur l'écran en échec avec Famille et Amis, et le vérificateur d'écran passe. Le test existant « jamais la panne de l'autre » passe aussi.
- **Liste jamais lue, serveur muet, « Changer » : pas de feuille**, comme demandé. Au retour, le premier cercle, sans feuille.
- **Panne ancienne, serveur revenu, « Changer » : non.** C'est le constat 1.

### 2. L'état `injoignable` du compte peut-il boucler ?

Non. Une sonde enchaîne les cas sur le même écran, en comptant les demandes `GET /api/compte` :

| Geste | Demandes | Écran |
|---|---|---|
| L'écran s'ouvre, « trop de demandes » | 1 | La phrase et « Réessayer » |
| « Réessayer », refus tenace | 2 | Idem |
| « Réessayer » une deuxième fois, refus tenace | 3 | Idem |
| Double toucher de « Réessayer » | 4 (une seule de plus) | Idem |
| Retour au premier plan | 4 (aucune de plus ; l'état est relu une fois) | Idem |
| « Réessayer », erreur 500 | 5 | « Ça n'a pas marché » et « Réessayer » |
| « Réessayer », coupure du réseau, deux fois | 6 puis 7 | « Elenchos ne répond pas… » et « Réessayer » |
| « Réessayer », refus `non_connecte` (joué par le répondeur) | 8 | « Ça n'a pas marché » et « Réessayer » |
| « Réessayer », serveur revenu | 10 | L'écran chargé, sans phrase ni « Réessayer » |

- À chaque étape : une seule phrase, la bonne, aucun état occupé, et le vérificateur d'écran rend une liste vide.
- **Session perdue, sur le vrai serveur.** `GET /api/compte` ne rend jamais `non_connecte` : sans session il répond « connexion » (`src/serveur/routes/compte.ts`, l. 250 à 256). L'écran tombe alors dans l'impasse que l'auteur signale (`compte.js`, l. 729 à 732). Elle est antérieure et ne boucle pas.

### 3. Les phrases

Rien d'écrit en dur. Le diff n'ajoute aucune chaîne sous `jeu/public/` : les phrases viennent de `g.messageErreur` et des textes communs. Le contrôle des textes passe.

### 4. Rien ne défile (D-112)

Le vérificateur d'écran passe sur les écrans touchés :
- le compte refusé et le compte rechargé, par le nouveau test ;
- Le Cercle en échec sans feuille et le cercle revenu, par le nouveau test ;
- en sonde, chaque état du tableau ci-dessus, et la feuille posée sur l'écran en échec.

## Les constats

**1. Après une panne ancienne de Le Cercle, « Changer » n'ouvre plus « Tes cercles », même serveur revenu.**
- Lieu : `jeu/public/ecrans/cercles.js`, `enPanne`, l. 1082, introduit par `e42be2f`.
- Ce qui ne va pas : la demande de feuille est oubliée dans le dessin, pas au moment où la panne est constatée. Or `choisirOnglet` dessine avant de charger (`app.js`, l. 207 à 211), et `memoire.panne` garde la panne d'avant jusqu'à la prochaine lecture réussie. Le premier dessin passe donc par `enPanne` et efface la demande, avant même que la relecture parte.
- Ce que vit le joueur : il ouvre Le Cercle pendant une coupure, puis va dans Moi, Réglages. Le réseau revenu, il touche « Changer » : il arrive sur Famille, sans la feuille. Son geste est perdu.
- Preuve (sonde, même scénario) : sur `d8ebaf4`, aucune feuille, l'écran montre « Famille ▾ ». La ligne retirée (état de la phase 8), une feuille, avec Famille et Amis. C'est donc une régression de cette phase.
- Correction proposée, essayée en sonde :
  - dans `enPanne`, retirer la l. 1082, et dessiner la feuille seulement si la liste est lue : `feuille: memoire.feuille && memoire.mesCercles !== null ? feuilleCercles(g) : null` ;
  - dans `noterLaPanne` (l. 434), après la garde `memoire.cercle !== null`, ajouter `if (memoire.mesCercles === null) memoire.feuille = false;`.
- Résultat de l'essai : les 8 tests de la rangée des cercles passent, dont celui de la phase 9, et la feuille s'ouvre dans le scénario ci-dessus. Le dessin ne change plus la mémoire.
- Test à ajouter : Le Cercle ouvert liste muette, puis Moi, Réglages, serveur revenu, « Changer » : la feuille « Tes cercles » avec les deux cercles.

## Les remarques

**1. Sur « mise à jour requise », « Réessayer » ne peut pas aboutir.** L'écran du compte montre « Ça n'a pas marché » et « Réessayer », qui ne relit que le compte, pas l'état (sonde). Avant la phase, il n'y avait aucun bouton : ce n'est pas une régression. À joindre à l'impasse des l. 729 à 732, pour le même choix d'UX.

**2. Le nouveau test du compte garde une assertion qui ne mord pas.** « Une seule demande en une seconde » était déjà vrai avant la correction (le refus ne bouclait pas). C'est « Réessayer » qui fait tomber le test. Sans conséquence.

**3. Le geste « Changer » est perdu quand la liste est muette.** Au retour du serveur, le joueur voit son premier cercle sans la feuille. C'est ce que la revue de la phase 8 proposait, et le rapport le dit. À dire à UX avec les autres points d'harmonisation.

## Ce que le rapport ne dit pas

- Le constat 1 : le rapport écrit que la feuille s'ouvre « si la liste a déjà été lue », sans voir le cas de la panne ancienne.
- Le reste est exact : quatre fichiers, 80 lignes ajoutées et 5 retirées, les numéros de ligne, les comptes de tests, les deux contre-épreuves.
- L'écart de phrase sur une erreur 500 (Le Cercle dit « ne répond pas », le compte dit « Ça n'a pas marché ») est réel, et le rapport le signale.
- L'impasse « vue en route » existe bien (lue, non jouée), et elle est antérieure.

## Migration : non

La phase ne touche ni au serveur ni à la base.

## Limites

- Rien sur un vrai téléphone, VoiceOver non écouté, pas de passe WebKit.
- La session perdue sur l'écran du compte est établie par lecture du serveur ; seul un refus `non_connecte` simulé est joué.
- La correction proposée est essayée sur le fichier des Réglages seul, pas sur la suite entière.
- Aucune fusion avec le lot A n'est tentée ; `enPanne` et `noterLaPanne` y seront à reprendre à la main.
- La version en ligne n'est pas mesurée.
- Mes sorties de travail sont dans `(scratchpad de la session) rev43/`.

Renvois : D-112 ; revue de la phase 8, constat 1 et remarque 1 ; rapport `lot7-ecrans-phase9-construit.md`.
