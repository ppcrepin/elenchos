# Lot 7 écrans, phase 10 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie : `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, sur `d8ebaf4` (fin de la phase 9). Un commit : `93f835f`. Rien n'est poussé, fusionné ni réécrit. `git status` est propre ; seul le lien `jeu/node_modules` reste non suivi, comme au départ.

Deux fichiers changent : 40 lignes ajoutées, 3 retirées. Le code tient en deux lignes de `cercles.js`, plus leurs commentaires ; le reste est le test. Aucun mot nouveau à l'écran.

## Le constat 1 de la revue de la phase 9

**Le défaut.** La correction de la phase 9 oubliait la demande de feuille pendant le dessin de l'écran en échec. Or le changement d'onglet dessine avant de charger, et la panne d'avant reste jusqu'à la prochaine lecture réussie. Exemple : le joueur ouvre Le Cercle pendant une coupure, puis va dans Moi, Réglages. Le réseau revenu, il touche « Changer ». Il arrivait sur Famille, sans la feuille : son geste était perdu.

**La correction, celle de la revue**, dans `jeu/public/ecrans/cercles.js` :
- dans `noterLaPanne` (l. 439), juste après la garde du cercle déjà à l'écran, la demande de feuille tombe quand la panne est constatée et que la liste des cercles n'a jamais été lue :
  ```js
    if (memoire.mesCercles === null) memoire.feuille = false;
  ```
- dans `enPanne`, la ligne de la phase 9 est retirée. La feuille ne se dessine qu'avec la liste (l. 1089), et le dessin ne change plus la mémoire :
  ```js
      feuille: memoire.feuille && memoire.mesCercles !== null ? feuilleCercles(g) : null,
  ```

**Le test**, celui que demande la revue. Il est dans `reglages.test.ts` (l. 370), sous le titre « une panne ancienne de Le Cercle, le serveur revenu : « Changer » ouvre « Tes cercles », avec les deux cercles, jamais vide » :
- le joueur ouvre Le Cercle pendant que la liste est muette, et l'écran en échec s'affiche ;
- il va dans Moi, puis Réglages, et le serveur revient ;
- « Changer » montre « Tes cercles », avec Famille et Amis, et l'écran passe le vérificateur ;
- un relevé de chaque feuille posée vérifie qu'aucune feuille vide ne s'est jamais montrée, même un instant.

## Les contre-épreuves

Chacune est jouée sur ce test et sur celui de la phase 9, puis le fichier est rendu à l'identique (contrôlé par `cmp`).

| Ce qui est retiré | Test de la phase 10 | Test de la phase 9 |
|---|---|---|
| Tout `cercles.js` remis à la phase 9 (`d8ebaf4`) | Tombe : la feuille n'arrive pas | Passe |
| La garde de `noterLaPanne` seule | Passe | **Tombe** : « la feuille ne revient pas » |
| La condition de `enPanne` seule | **Tombe** : une feuille vide posée un instant (`["", "Famille,Amis"]`) | Passe |

Chaque moitié de la correction a donc son test qui mord. Le test de la phase 9 tombe toujours sans la garde.

## Pas faits, comme demandé

Les remarques 1 à 3 de la revue de la phase 9 vont à UX :
- « Réessayer » sans issue sur « mise à jour requise » ;
- une assertion du test du compte qui ne mord pas seule ;
- le geste « Changer » perdu quand la liste est muette.

## Les vérifications

Toutes ont tourné au premier plan, après le commit `93f835f`. La base jetable était au port 55114 ; elle est arrêtée, et `(base jetable du lot)` est effacé.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, sortie dans un fichier, lue en entier | 0, « Contrôle : OK (types, secrets…, textes) » |
| `npm run -s build` | 0 ; 181 sur 181 |
| Interface (`tests/interface/*.test.ts`) | 47 sur 47 |
| Règles (`tests/regles/*.test.ts`) | 105 sur 105 |
| Socle (`tests/socle/*.test.ts`), avec la base | 794 sur 794, en 132 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`) | 245 sur 245, en 235 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`) | 312 sur 312, en 264 s |

La suite du navigateur compte 557 tests : les 556 de la phase 9, plus celui-ci.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

## Ce que je n'ai pas pu vérifier

- Rien sur un vrai téléphone, et pas de passe WebKit ; VoiceOver n'est pas écouté.
- La fusion avec le lot A n'est pas tentée. `noterLaPanne` et `enPanne` y seront à reprendre à la main, avec les tests de Le Cercle en échec.
- La version en ligne n'est pas mesurée.
