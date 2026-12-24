<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 8 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, de `d4c25b5` (exclu) à `73c1245`, huit commits. Je n'ai rien modifié, commité ni poussé dans la copie ; elle est propre sur `73c1245` (seul `jeu/node_modules` reste non suivi, comme au départ).

## Verdict

**OK avec corrections.** Tout ce que le rapport dit corrigé l'est, et les tests mordent. Une seule correction avant la fusion : une feuille « Tes cercles » vide, introduite par cette phase.

## Les vérifications

Toutes sur `73c1245`, au premier plan.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle`, sortie dans un fichier | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Tests des règles | 105 sur 105 |
| Socle, base jetable au port 55039 | 794 sur 794, 146 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 243 sur 243, 232 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 310 sur 310, 312 s |

- La suite du navigateur compte donc 553 tests. Le rapport en donne 552, mesurés sur `5c092fd` ; le dernier commit ajoute un test.
- Les deux parts entières sont ainsi rejouées après le dernier commit, ce que le rapport n'avait pas fait.
- La base est arrêtée, `(base jetable de la revue)` est effacé, et ma copie de sonde `(copie de sonde de la revue)` est retirée.

## Les contre-épreuves

Onze, dans ma copie de sonde. Chaque garde est retirée seule, puis le fichier rendu à l'identique.

| Garde retirée | Résultat |
|---|---|
| Constat 1 : l'échec remis « à charger » (les deux écrans) | Détecté, 2 échecs : 246 et 241 demandes en une seconde |
| Constat 1 : « Réessayer » n'efface plus l'avis | Détecté, 2 échecs (« l'avis effacé ») |
| Constat 2 : la condition `demandeA` retirée d'`actualiser` | Détecté : les dessins finissent sur « Nomme ton cercle » après Répondre |
| Constat 4 : `const fini = true;` | Détecté, 1 échec |
| Remarque 6 : la seconde branche de `lienDejaRejoint` supprimée | Détecté, 1 échec |
| Le Cercle : `non_connecte` sur la lecture du cercle | Détecté : l'accueil n'arrive pas |
| Le Cercle : la panne notée même sur un cercle déjà à l'écran | Détecté |
| Le Cercle : `choisirCercle` n'efface plus la panne | Détecté : la panne d'Amis passe sous Famille |
| Le Cercle : la feuille absente de l'écran en échec | Détecté |
| Le Cercle : la main non rendue au titre du cercle revenu | Détecté (« la main sur le titre du cercle ») |

Les deux premières lignes comptent pour deux contre-épreuves chacune (le compte et Rejoindre sont joués séparément).

## Les trois points demandés

### 1. La fin de la boucle du compte et de Rejoindre

Corrigée, sans effet de bord trouvé. Sondes sur les deux écrans, serveur muet :

| Geste | Demandes | Écran |
|---|---|---|
| L'écran s'ouvre | 1 | L'avis et « Réessayer », rien ne défile |
| Retour au premier plan | 1 (aucune de plus) | Inchangé |
| « Réessayer » touché deux fois de suite, serveur toujours muet | 2 (une seule de plus) | L'avis revient |
| « Réessayer », serveur revenu | 3 | L'écran chargé, sans l'avis ni « Réessayer » |

### 2. La condition `demandeA` d'`actualiser`

Elle ne bloque aucun état légitime, et ne fait perdre aucun état plus récent dans les cas réels. Preuve par lecture, cas par cas (`jeu/public/app.js`, l. 169) :

- **Horloge nulle.** La garde `memoire.horloge !== null` laisse passer le premier état. Tous les tests de la suite passent par là.
- **Jetons changés.** L'horloge n'est jamais remise à zéro (elle n'est écrite qu'à la l. 191), mais `performance.now()` ne recule jamais : toute demande partie après le changement de jeton est plus récente que l'état rangé, donc acceptée. Les demandes parties avant sont déjà écartées par le test du jeton.
- **Réponses dans le désordre.** Seule une réponse partie avant celle de l'état rangé est écartée. La plus ancienne arrivée en premier est rangée, puis remplacée par la suivante : comme avant.
- **Égalité.** La comparaison est stricte : deux demandes au même instant passent toutes deux, comme avant. Rien n'est bloqué par une horloge grossière.
- **Les effets qu'on saute.** La réponse écartée ne relance ni le chargement de l'écran ni le message de 18h ; la réponse plus récente l'a déjà fait.
- **Un gain non dit par le rapport.** Une vieille demande qui échoue après un état plus récent ne met plus à tort le bandeau « ne répond pas ».

Deux limites, lues et non jouées, en remarques 2 et 3 plus bas.

### 3. Le Cercle en échec

Construit comme décrit, et les trois défauts trouvés en route sont bien corrigés (la feuille sur l'écran en échec, la panne effacée au choix d'un autre cercle, la session perdue). Sondes :

- Liste des cercles en « trop de demandes », onglet touché : la bonne phrase, la main sur le titre, « Réessayer ».
- « Réessayer » touché deux fois : une seule relecture (état, Aujourd'hui, cercles).
- Onglet quitté puis rouvert, serveur revenu : le cercle, la main sur son titre.
- Côté serveur, `POST /api/cercle/voir` ne répond `non_connecte` que sans session (`src/serveur/routes/cercles.ts`, l. 475) : la relecture de l'état ne peut pas tourner en boucle.

Un défaut neuf, le constat 1.

## Les constats

**1. « Tes cercles » s'ouvre vide sur Le Cercle en échec, quand la liste des cercles n'a jamais été lue.**
- Lieu : `jeu/public/ecrans/cercles.js`, `enPanne` (l. 1082, `feuille: memoire.feuille ? feuilleCercles(g) : null`), introduit par `5c092fd`.
- Ce qui arrive : le joueur ouvre le jeu, va dans Moi, Réglages, « Changer », et `GET /api/cercles` ne répond pas. Il lit « Tes cercles », aucun cercle, « + Créer un cercle » grisé, « Trois cercles au plus. ». L'écran laisse croire qu'il n'a aucun cercle.
- Preuve (sonde) : feuille = « Tes cercles + Créer un cercle Trois cercles au plus. », boutons = « Réessayer », les onglets, la fermeture, « + Créer un cercle (inactif) ». Avant cette phase, la feuille ne se dessinait pas dans ce cas.
- Correction proposée : dans `enPanne`, ne dessiner la feuille que si `memoire.mesCercles !== null` ; sinon remettre `memoire.feuille` à faux. Un test : « Changer », la liste muette, aucune feuille.

## Les remarques

**1. L'écran du compte reste sans issue sur un refus du serveur.** C'est la limite que le rapport signale, et je la confirme en sonde : sur une erreur 500 comme sur « trop de demandes », l'écran montre la phrase seule, sans bouton, marqué occupé, pour toujours. Le rapport écrit « faute d'un cas réel identifié » : « trop de demandes » en est un, le serveur a un limiteur. La correction tient en une ligne avec l'état `injoignable` de cette phase (`compte.js`, l. 249). Antérieur à la phase.

**2. Un état en retard passe encore si l'état plus récent a échoué.** Si la relecture d'après « Rejoindre » échoue (coupure) et que la vieille demande aboutit ensuite, rien de plus récent n'est rangé : la vieille réponse est acceptée, et « Nomme ton cercle » revient jusqu'à l'état suivant. Très rare. Pour le couvrir, il faudrait comparer à l'instant du dernier geste, pas à celui du dernier état rangé.

**3. L'ordre retenu est celui des départs, pas celui du traitement par le serveur.** Deux demandes inversées sur le chemin aller feraient écarter la plus fraîche. Théorique ; la relecture qui suit chaque geste la rattrape.

**4. Le compte et Rejoindre en échec n'ont ni titre ni main posée.** L'écran n'a que l'avis et « Réessayer » ; la main reste sur la page. Ce n'est pas une régression : l'écran chargé sans panne ne pose pas la main non plus (sonde témoin). À voir avec l'harmonisation que le rapport propose à UX.

**5. Sous le bandeau du réseau, VoiceOver entendra sans doute la phrase deux fois sur Le Cercle** : le bandeau l'annonce, et le titre caché prend la main. Déduit de la page, non écouté.

**6. La panne d'avant se montre un instant quand on rouvre l'onglet Le Cercle**, le temps de la relecture, avec « Réessayer » actif. Sans conséquence : une relecture de plus au pire.

**7. « Tes cercles » ouverte par « Changer » : la main va au titre derrière la feuille**, sur le cercle sain comme sur l'écran en échec. Antérieur à la phase ; à dire à UX.

**8. Rejoindre refusé (erreur 500, « trop de demandes ») ramène à Aujourd'hui sans un mot.** C'est la règle décidée à la phase 6 ; je le rappelle seulement parce que le compte, lui, affiche la phrase.

## Ce que le rapport ne dit pas

- **Boucle restée ailleurs : aucune.** J'ai lu les chargements de chaque fichier de `jeu/public/ecrans/`. `reglages.js` et `moi.js` chargent au dessin sous la garde d'un avis ; `revelation.js` et `entree.js` ont leur état `injoignable` ; les autres lisent sur un geste ou à chaque état. Le rapport dit vrai.
- **Défilement (D-112) : rien.** Les écrans en échec tiennent ; le vérificateur d'écran passe sur le compte, Rejoindre, Le Cercle, et sur la feuille posée sur l'écran en échec.
- **Textes : rien d'écrit en dur.** Les trois phrases viennent des fichiers de textes ; le contrôle des textes passe.
- **VoiceOver : pas de régression trouvée** ; voir les remarques 4, 5 et 7.

## Ce que l'intégration devra garder

La liste du rapport est juste. Vérifié par `git` sur les commits du lot A présents dans la copie (`32f8355`, `78f2c9a`) :
- Les lignes citées sont exactes : `compte.test.ts` l. 360 et `reglages.test.ts` l. 263.
- La règle `cache-a-l-oeil` est bien dans le `style.css` du lot A.
- À `78f2c9a`, Aujourd'hui ne cache son titre que sous le bandeau « ne répond pas » (`bandeau === 'injoignable'`) ; Le Cercle le cache sous tout bandeau. L'alignement que le rapport annonce reste donc à faire, sauf si un commit plus récent du lot A l'a déjà changé.

Il manque trois points :
- **Le lot A modifie aussi `ongletCercle`** dans `cercles.js`, et `reglages.test.ts` (61 lignes). Les deux se recouvrent avec cette phase : fusion à la main, puis rejouer les trois tests de Le Cercle en échec.
- **Le lot A réécrit `rendre` dans `app.js`**, qui pose la main sur les titres. Il ne touche pas `actualiser` : la condition `demandeA` se garde sans conflit. Mais les tests de la main (Le Cercle en échec, puis revenu) sont à rejouer après la fusion.
- **Le constat 1 ci-dessus** doit suivre : la feuille vide existerait aussi après la fusion.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

## Limites

- Rien sur un vrai téléphone, VoiceOver non écouté, pas de passe WebKit.
- La condition `demandeA` est prouvée par lecture et par la contre-épreuve du test ; les remarques 2 et 3 ne sont pas jouées.
- La version en ligne (la boucle du constat 1 de la phase 7) n'est pas mesurée.
- Aucune fusion tentée. Le lot A est lu à `78f2c9a` seulement, par `git` dans cette copie ; un tour plus récent peut exister. Le lot 7 serveur n'est pas relu.
- L'effet visuel de `cache-a-l-oeil` n'est pas vu : la règle manque dans cette copie, et la phrase s'y montre deux fois sous le bandeau.
- Je n'ai pas refait les contre-épreuves du rapport sur « trop de demandes » sans sa phrase, la classe oubliée, et la main non posée sur la phrase.
- Mes sorties de sonde sont dans `(scratchpad de la session) rev39/`.

Renvois : D-112 ; revue de la phase 7, constats 1 à 4 et remarque 6 ; rapport `lot7-ecrans-phase8-construit.md`.
