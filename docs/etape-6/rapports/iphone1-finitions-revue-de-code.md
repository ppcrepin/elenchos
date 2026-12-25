<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# La version iPhone, partie 1 : le rapport de la revue de code

**Verdict : OK avec corrections.** Aucun constat ne bloque. Le constat 1 est à corriger avant la version, les constats 2 et 3 durcissent le test, les autres sont faibles.

**Migration : non.** Aucun fichier SQL n'est touché ; `cercles.ts` ne change que par des commentaires.

## Ce qui a été rejoué, sur `ada4e7cc`

| Vérification | Résultat |
|---|---|
| `droits-pages` | 24 sur 24, 59 s |
| `defi-arrete` | 16 sur 16, 12 s |
| `avis-du-cercle` | 16 passés, 1 sauté (les captures), 53 s |
| `entree` | 110 sur 110, 3 min 28 |
| `npx tsc -p tsconfig.json` et `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle` | 0, journal lu en entier |

Le contrôle dit « Historique git non lu (git absent) » : la copie de sonde n'est pas un dépôt git. La recherche de secrets n'y porte donc que sur les fichiers.

Les contre-épreuves de l'auteur tiennent :
- **Défi arrêté.** J'ai remis le code d'avant `c267e4d` dans la copie de sonde : le nouveau test échoue, puis repasse une fois le code restauré.
- **Croix.** La contre-épreuve est dans le test, et elle passe.
- **Filet et fondu.** Trois de mes cinq mutations font échouer le test : sans l'écoute du défilement, avec un fondu qui ne part jamais, avec un fondu qui prend le toucher. Les deux autres passent à tort : constats 2 et 3.

Les captures avant et après sont identiques octet par octet en 375 × 667 et en 390 × 844, clair et sombre. Ma sonde le confirme et y ajoute 360 × 640 : sur l'ouverture et les onze parties, ni filet ni fondu.

## Constats

### 1. Faible à moyen : la main amenée au clavier ou par VoiceOver s'arrête sous le fondu
- **Où :** `jeu/public/style.css`, lignes 722 et 733.
- **Scénario :** en 320 × 568, la main va sur « Qui voit quoi » ou « Ce qu'on compte ». La zone défile de 9 px et pose le bas du lien au bas exact de la zone (560,3 pour 560). Le fondu reste, puisqu'il y a une suite. Les 24 px du bas de la cible de 44 px sont sous le dégradé : le texte du lien qui a la main est à moitié effacé, son contour aussi.
- **Portée :** le toucher passe bien. C'est la lisibilité de l'élément qui a la main qui souffre, surtout pour une personne malvoyante qui navigue avec VoiceOver.
- **Correction :** ajouter `scroll-padding-bottom: 24px` à côté du `scroll-padding-top: 44px` existant, avec un test (la main sur chaque titre du sommaire, rien sous le fondu).

### 2. Faible : le test ne prouve pas que le filet se voit
- **Où :** `jeu/tests/navigateur/droits-pages.test.ts`, test « le filet sous « Fermer »… », lignes 535 à 597.
- **Scénario :** je passe le `z-index` des deux bords de 2 à 0 dans `style.css`. Le filet passe alors sous la rangée collée, opaque et en `z-index: 1`, donc il ne se voit plus. Le test passe quand même : il lit le style calculé, pas ce qui est peint.
- **Correction :** lire un pixel de la capture au bas de la rangée (l'outil `pixels.ts` existe), ou au moins vérifier que le `z-index` du filet dépasse celui de la rangée.

### 3. Faible : le suivi des tailles n'est pas couvert par le test
- **Où :** `jeu/public/ecrans/droits-pages.js`, ligne 196 ; même test.
- **Scénario :** je retire `for (const x of zone.children) bordsSuivis.observe(x);`. Le test passe. Or c'est la ligne qui fait paraître le fondu quand le contenu grandit sans que la zone change de taille : polices arrivées tard, texte agrandi feuille ouverte.
- **Le code, lui, marche.** Ma sonde l'a vu juste dans tous ces cas :
  - fenêtre passée de 320 × 568 à 320 × 480, 568 × 320, 375 × 667, puis retour ;
  - texte à 20, 24 et 32 px : le filet reste à 1 px du bas de la rangée ;
  - une partie à 32 px, rangée sur deux lignes (84 à 167,5) : le filet suit.
- **Correction :** ajouter au test un texte agrandi en 375 × 667, feuille ouverte : le fondu doit paraître sans nouveau dessin. Ajouter aussi un changement de fenêtre feuille défilée.

### 4. Faible : le fondu est en tout ou rien
- **Où :** `jeu/public/ecrans/droits-pages.js`, ligne 188 ; `jeu/public/style.css`, ligne 733.
- **Scénario :** en 320 × 706, il reste 4 px à défiler ; en 320 × 700, 10 px. Le fondu de 24 px est entier et estompe « Mentions légales », déjà presque toute à l'écran. Aucun iPhone n'a cette taille, mais un texte un peu agrandi donne ce petit débord à n'importe quelle taille.
- **Correction :** une hauteur ou une opacité du fondu qui suit ce qui reste (`min(24px, reste)`), posée par `poser` dans une variable. À faire confirmer par la Direction artistique avec la hauteur du fondu.

### 5. Faible, à vérifier sur appareil : `transparent` dans le dégradé avant iOS 15.4
- **Où :** `jeu/public/style.css`, ligne 733.
- **Scénario :** la cible de l'application est iOS 15.0. De mémoire, Safari avant 15.4 fait passer un dégradé vers `transparent` par du noir transparent. En clair, le fondu tirerait alors sur le gris au lieu de fondre vers la couleur de la feuille. Je n'ai pas pu le vérifier : ni appareil ni documentation ouverts.
- **Portée :** l'iPhone SE de 2016 peut monter à 15.8, qui n'est pas touché. Les lignes 59 et 60 du même fichier ont déjà le même dégradé.
- **Correction :** partir de la couleur de la feuille à 0 % d'opacité, par une variable par thème (`rgba(242, 238, 232, 0)` en clair, `rgba(28, 22, 18, 0)` en sombre). Sinon, l'ajouter à la liste « à voir sur le simulateur iOS 15 ».

### 6. Très faible : un observateur reste en vie feuille fermée
- **Où :** `jeu/public/ecrans/droits-pages.js`, lignes 165 et 191 à 196.
- **Scénario :** après quatre fermetures et réouvertures, 6 observateurs créés, 5 coupés, 1 vivant. Feuille fermée, il reste vivant et retient la zone détachée et ses enfants jusqu'à la prochaine ouverture.
- **Portée :** la fuite ne s'accumule pas : un seul observateur à la fois, et les écouteurs de défilement partent avec leur zone. Mémoire négligeable.
- **Correction, facultative :** dans `poser`, quand `!zone.isConnected`, couper l'observateur et remettre `bordsSuivis` à `null`.

### 7. Très faible : `poser` mesure tout à chaque défilement
- **Où :** `jeu/public/ecrans/droits-pages.js`, lignes 179 à 190.
- **Scénario :** chaque événement de défilement fait trois mesures de boîtes et deux écritures de style, alors que seuls les deux attributs peuvent changer. Sur un SE de 2016, c'est du travail en trop pendant le geste. Je n'ai mesuré aucune saccade, faute d'appareil.
- **Correction, facultative :** au défilement, ne faire que les deux `toggleAttribute` ; garder les mesures pour l'observateur.

## Points examinés sans constat

- **Deux relectures à la fois (`entree.js`, lignes 308 à 320).**
  - Aucun lien perdu : la seconde relecture ne remplace le lien gardé que si l'écran en porte un nouveau.
  - Un lien rouvert entre-temps est déjà consommé par `ouvrirLeLien` et reste à `null`.
  - Si `actualiser` échoue, le `finally` décompte et efface : l'état reste cohérent.
  - Le lien est gardé jusqu'à la fin de la dernière relecture, donc un peu plus longtemps qu'avant quand elles se chevauchent. C'est borné par la durée d'une relecture, et c'est l'intention.
  - Pas de test par l'écran, comme l'auteur le dit. Je ne l'ai vérifié que par lecture.
- **La croix (`style.css`, ligne 100).**
  - À 16, 20 et 24 px : 44 × 44, à la même place, en 320 et en 375 de large.
  - À 32 px : 44 × 46,8. Elle contient son dessin, ne chevauche ni titre, ni texte, ni bouton, et reste à 4 px du bord.
  - Les 2 px au-delà de 44,8 viennent de la marge intérieure par défaut du bouton (1 px en haut et en bas). Sans effet.
- **Le toucher sous le fondu.** `pointer-events: none` est vérifié par le test, et ma mutation le fait échouer. Aucun lien n'est bloqué.
- **Le mode sombre.** Filet et fondu prennent les variables du thème. Le test vérifie la couleur du filet dans les deux thèmes.
- **VoiceOver, l'ordre de lecture.** Inchangé. Les deux bords sont des pseudo-éléments vides : rien à lire. L'ordre du document reste « Fermer », le titre, le contenu.
- **Le contraste du filet.** Sur la feuille : 1,42 pour 1 en clair, 1,66 en sombre. Sur le cadre « En bref » qui passe dessous : 1,64 et 1,47. C'est sous 3 pour 1, mais c'est le filet de la barre des onglets, un séparateur qui ne porte aucune information à lui seul. À faire confirmer par la Direction artistique si elle veut qu'il se voie mieux.

## Limites

- Tout est mesuré dans Chromium. Rien sur Safari d'iOS 15 ni dans la vue web de Capacitor : la rangée collée, l'élan du défilement, le rebond en haut et en bas, et le constat 5 restent à voir sur simulateur ou appareil.
- VoiceOver n'a pas été essayé. Je ne peux pas dire s'il respecte la marge de défilement quand il remonte vers le titre caché sous la rangée collée. Le test existant ne le prouve que pour la main au clavier.
- Le texte agrandi est simulé par la taille de police de la racine, pas par le réglage d'iOS.
- La correction des deux relectures n'est vérifiée que par lecture du code et par les 110 tests d'`entree`, dont aucun ne fait naître le cas. Je n'ai pas vérifié si `actualiser` a un délai maximal.
- Je n'ai pas relancé la série entière (117 fichiers), ni `npm run build`.
- Je tourne sur un autre modèle que l'auteur, mais c'est un second regard, pas un regard indépendant.
- Lu parmi les captures : 320 × 568 clair en haut, sombre défilée de 70 px, clair défilée au bout. Les autres n'ont été comparées qu'octet par octet.

La base jetable (port 55081) est arrêtée et effacée. Mes sondes sont retirées de `(copie de sonde de la revue)/jeu` ; il reste des journaux et quatre captures de sonde à la racine de `(copie de sonde de la revue)`. Rien n'a été écrit dans le dépôt, `(copie de la version iPhone)` ni `(copie de la réparation du relecteur)`.
