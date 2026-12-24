<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 10 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, commit `93f835f` après `d8ebaf4`. Je n'ai rien modifié, commité ni poussé : la copie est propre sur `93f835f`, seul `jeu/node_modules` reste non suivi.

## Verdict

**OK avec corrections.** Le constat 1 de la phase 9 est corrigé, la correction de la phase 9 tient, et le test nouveau mord. Il reste un trou étroit, non bloquant : une relecture ancienne qui échoue en retard efface encore la demande de feuille (constat 1).

## Les vérifications

Toutes sur `93f835f`, au premier plan.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | code 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | code 0, 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle, base jetable au port 55045 | 794 sur 794, 144 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, 251 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 312 sur 312, 252 s |

- Le navigateur compte bien 557 tests.
- La base est arrêtée ; `(base jetable de la revue)` et `(copie de sonde de la revue)` sont effacés.

## Les contre-épreuves

Dans `(copie de sonde de la revue)`, sur les 8 tests de « la rangée des cercles ». Après chacune, `cercles.js` est rendu et `cmp` le dit identique à celui de `(copie du lot 7 écrans)`.

| Ce qui est retiré | Test de la phase 10 | Test de la phase 9 |
|---|---|---|
| Rien (témoin) | Passe | Passe |
| Tout `cercles.js` remis à `d8ebaf4` | Tombe : la feuille n'arrive pas (délai de 30 s) | Passe |
| La garde de `noterLaPanne` (l. 439) | Passe | Tombe : « la feuille ne revient pas » |
| La condition de `enPanne` (l. 1089) | Tombe | Passe |

Les trois résultats de l'auteur sont confirmés. Seul le motif du troisième diffère : chez moi, le test tombe sur la feuille trouvée vide (`[]` au lieu de Famille et Amis), pas sur le relevé `["", "Famille,Amis"]`. Selon l'instant, c'est l'une ou l'autre assertion qui mord.

## Les réponses

1. **La correction : oui.** Panne ancienne, serveur revenu, « Changer » : « Tes cercles » s'ouvre avec Famille et Amis. Le vérificateur d'écran passe.
2. **La phase 9 tient : oui.** Liste jamais lue, serveur muet : « Changer » ne montre aucune feuille, deux fois de suite (sonde S2). Au troisième « Changer », serveur revenu, la feuille s'ouvre avec les deux cercles.
3. **Les cas non joués**, en sonde :
   - **La liste lue, puis perdue (S4) : bon.** Le cercle choisi ne répond plus, puis « Changer » serveur toujours muet. La feuille s'ouvre sur l'écran en échec avec Famille et Amis, et le vérificateur passe. Famille choisie, serveur revenu : Famille, sans feuille.
   - **Deux « Changer » de suite (S2) : bon.** Sauf si la première relecture échoue pendant la seconde : c'est le constat 1.
   - **Un changement d'onglet pendant la relecture (S1) : la feuille surgit plus tard.** C'est la remarque 1.
   - **La main de VoiceOver (S5) : inchangée.** Elle va au titre du cercle, comme après un « Changer » ordinaire.
4. **Le test mord** : voir les contre-épreuves. Il tombe sans chacune des deux moitiés qu'il garde.

## Les constats

**1. Une relecture ancienne qui échoue en retard efface encore la demande de feuille.**
- Lieu : `jeu/public/ecrans/cercles.js`, `noterLaPanne`, l. 439, appelée par `chargerCercle` (l. 392, 398, 411, 416).
- Ce qui ne va pas : la garde vaut pour toute lecture qui échoue, pas seulement la dernière partie. Une lecture ancienne, encore en attente, annule la demande posée après elle.
- Ce que vit le joueur : il ouvre Le Cercle sur un réseau qui pend (le client attend 15 s, `client.js` l. 31). Il va dans Réglages et touche « Changer », réseau revenu. La première lecture expire avant que la seconde réponde : il arrive sur Famille, sans la feuille. C'est le geste perdu du constat 1 de la phase 9, par une autre porte.
- Preuve (sonde S3) : panne ancienne, « Changer », première lecture de la liste retenue ; retour aux Réglages, second « Changer », seconde lecture retenue. La première échoue, puis la seconde réussit : l'écran montre « Famille ▾ », aucune feuille. Si la seconde répond avant l'échec de la première, la feuille s'ouvre.
- Correction proposée, non essayée : numéroter les lectures de `chargerCercle` (`const lecture = ++derniere;`), et ne laisser noter la panne qu'à la dernière (`if (lecture !== derniere) return;` avant chaque `noterLaPanne`). Une lecture dépassée ne touche alors ni `memoire.panne` ni `memoire.feuille`.
- Test à ajouter : celui de la sonde S3.
- Gravité : faible. Il faut deux lectures en cours à la fois. Ce n'est pas une régression de cette phase : à `d8ebaf4`, la demande était perdue dans tous les cas.

## Les remarques

**1. La feuille demandée et jamais vue surgit au retour par la barre.** Panne ancienne, « Changer », relecture lente : l'écran en échec s'affiche sans feuille. Le joueur passe sur Aujourd'hui, la relecture aboutit. Plus tard, il touche « Le Cercle » : « Tes cercles » s'ouvre sans qu'il l'ait demandée à cet instant (sonde S1).
- À `d8ebaf4`, ce cas ne montrait pas de feuille, puisque la demande était perdue : le comportement est donc nouveau ici.
- Mais il existait déjà pour une liste jamais lue, sans panne : la sonde S1b donne le même résultat à `d8ebaf4` et à `93f835f`.
- À faire trancher par UX avec les autres points : garder la demande, ou l'oublier quand le joueur quitte Le Cercle avant que la feuille se montre.

**2. Le relevé « jamais vide » n'est pas toujours l'assertion qui tombe.** Voir les contre-épreuves. Sans conséquence : l'une des deux mord toujours.

## Ce que le rapport ne dit pas

- Le constat 1 et la remarque 1 ci-dessus.
- Le reste est exact : deux fichiers, 40 lignes ajoutées et 3 retirées, les lignes 439, 1089 et 370, les comptes de tests, les trois contre-épreuves, aucun mot nouveau à l'écran.
- Les trois remarques de la phase 9 laissées à UX le sont bien : le diff n'y touche pas.

## Migration : non

Le commit ne touche que `jeu/public/ecrans/cercles.js` et `jeu/tests/navigateur/reglages.test.ts`.

## Limites

- Rien sur un vrai téléphone, pas de passe WebKit, VoiceOver non écouté.
- Les sondes retiennent les réponses du faux serveur du test : le délai réel de 15 s du client n'est pas joué.
- La correction proposée au constat 1 n'est pas essayée.
- Le port 55114 de la base de l'auteur n'est pas vérifiable.
- Aucune fusion avec le lot A n'est tentée.
- La version en ligne n'est pas mesurée.
- Mes sorties de travail sont dans `(scratchpad de la session) rev45/`. Le fichier des sondes a disparu avec la copie de sonde.

Renvois : revue de la phase 9, constat 1 ; revue de la phase 8, constat 1 ; rapport `docs/etape-6/rapports/lot7-ecrans-phase10-construit.md`.
