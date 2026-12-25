<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# La version iPhone, partie 1 : la relecture des corrections

**Verdict : OK.** Les sept constats sont traités, les trois valeurs de la Direction artistique sont posées comme le rapport le dit, et je ne trouve aucun cas où le filet ou le fondu restent faux. Une remarque très faible, sans obligation.

**Migration : non.** Le commit `de2e04b6` ne touche que `style.css`, `droits-pages.js` et deux fichiers de test.

## Ce qui a été rejoué, sur `de2e04b6`

La copie de sonde est bien à l'état de `de2e04b6` : les quatre fichiers changés y sont identiques octet par octet.

| Vérification | Résultat |
|---|---|
| `droits-pages` | 30 sur 30 |
| `avis-du-cercle` | 16 passés, 1 sauté (les captures) |
| `npm run -s controle` | 0, journal lu en entier, sans `tail` |

Le contrôle dit encore « Historique git non lu (git absent) » : la copie de sonde n'est pas un dépôt git.

## Les quatre questions

1. **`--reste` et `min(1.5rem, var(--reste))` : juste.**
   - **Fermeture et réouverture.** Chaque ouverture crée une feuille neuve, sans `--reste` : la valeur par défaut de 1,5 rem vaut, et le fondu reste caché tant que la première mesure n'a pas posé sa marque. Aucune valeur d'une feuille précédente ne peut rester.
   - **Défilement.** `--reste` est relu à chaque événement de défilement, sur la zone seule. Borné à 0, il ne devient jamais négatif pendant le rebond du bas. Entre 0 et 1 px, le fondu est caché.
   - **Défilement rapide.** Rien de faux à l'arrivée. Sur iOS, l'événement peut suivre le geste d'une image : le filet ou la hauteur du fondu auraient alors une image de retard, sans conséquence. Je ne l'ai pas vu, faute d'appareil.
   - **Mutation.** Sans la ligne qui pose `--reste`, les tests « presque au bout » et « la fenêtre qui change » échouent bien.

2. **Le voile à 60 % de noir : rien de cassé, par lecture.**
   - Une seule règle `.voile` existe dans `style.css`, aucune autre feuille ne la surcharge. Toutes les feuilles passent par la même fonction `feuille` (`composants.js`).
   - Les deux nouvelles règles suivent exactement la forme des palettes : sombre par le système, et le soir par `data-palette="soir"`. Il n'existe pas de palette claire forcée qui pourrait se retrouver avec un voile sombre.
   - Le voile ne porte ni texte ni dessin : aucun contraste à tenir dessus.
   - Je n'ai pas relancé les séries des autres feuilles : voir les limites.

3. **L'arrêt de l'observateur et le défilement sans mesure : pas de cas faux trouvé.**
   - Les deux hauteurs mesurées sont relatives à la feuille : elles ne bougent pas quand on défile, puisque la rangée est collée.
   - Elles ne changent que si la zone ou un de ses enfants change de taille, et tous sont observés.
   - L'observateur ne s'arrête que quand la zone a quitté la page. Une zone pas encore posée ne le déclenche pas : le test le confirme, la feuille marche dès la première ouverture.

4. **Les contre-épreuves tiennent.** Lues dans le journal de `droits-pages`, qui passe :
   - Le filet peint : #CEC9C3 sur #F2EEE8 en clair, #423D37 sur #1C1612 en sombre ; ramené sous la rangée, il prend la couleur de la rangée.
   - La main au clavier : onze titres, aucun sous le fondu ; sans la marge du bas, « Qui voit quoi » et « Ce qu'on compte » y retombent.
   - Le texte agrandi sans le suivi des tailles, l'observateur sans son arrêt, la croix fixée à 44 px : les trois contre-épreuves sont dans les tests, et ils passent.

   La limite que l'auteur donne sur le constat 3 est honnête : la ligne qui observe les enfants reste sans test qui l'isole. La garder est le bon choix.

## Remarque, très faible

- **Où :** `jeu/public/ecrans/droits-pages.js`, fonction `marquer`.
- **Quoi :** `--reste` change à chaque événement de défilement, et une variable CSS s'hérite. Le navigateur recalcule donc le style de toute la feuille à chaque image, alors que le fondu ne dépend du reste qu'en dessous de 1,5 rem.
- **Portée :** quelques dizaines d'éléments. Je n'ai mesuré aucune saccade.
- **Correction, facultative :** borner la valeur écrite, par exemple `Math.min(reste, 100)`. Elle ne change alors plus pendant presque tout le défilement.

## Limites

- Tout est vu dans Chromium. Restent à voir sur simulateur ou sur un iPhone sous iOS 15 : le retard possible d'une image au défilement, le voile sombre sur un écran LCD, et VoiceOver.
- Pour le voile, je n'ai fait que lire le code. Je n'ai pas relancé les séries des autres feuilles (`deviner`, `cercles`, `reglages`, `entree`…) : je m'appuie sur les résultats que l'auteur donne.
- Je n'ai relancé ni les deux `tsc` seuls (le contrôle les rejoue), ni `npm run build`.
- La hauteur du fondu qui suit le reste à défiler attend toujours la confirmation de la Direction artistique, comme l'auteur le dit.
- Second regard sur un autre modèle, pas un regard indépendant.

La base jetable (port 55081) est arrêtée et effacée. La copie de sonde est revenue à l'état exact de `de2e04b6` ; il n'y reste que des journaux à sa racine.
