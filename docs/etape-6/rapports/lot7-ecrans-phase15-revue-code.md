<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 15 : la revue de code

Relu : la branche `lot-7-ecrans`, de `18cf883` (exclu) à `6e461ac` (inclus). Un commit, trois fichiers. Rien n'est modifié dans la copie du lot : tout s'est fait dans une sonde, effacée à la fin.

## Verdict : OK

Aucune correction demandée. Le tour fait ce que l'avis d'UX et D-136 point 2 demandent, et rien d'autre. Cinq remarques, aucune bloquante.

## Les vérifications

| Vérification | Résultat |
|---|---|
| tsc du serveur, tsc de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, lu en entier | 0 ; « Contrôle : OK ». Il dit aussi « Historique git non lu (git absent) » : la sonde n'a pas d'historique |
| build | 181 sur 181 |
| Interface | 47 sur 47 |
| Navigateur, `reglages.test.ts` | 47 sur 47 (28 s) |
| Navigateur, sept voisins : `cercles`, `cercle-vu`, `reglages-tiennent`, `quitter`, `droits-sans-cercle`, `barre-onglets`, `defi-arrete-lien` | 204 sur 204 (3 min 50) |
| Le socle | Non joué : le diff ne touche ni `jeu/src`, ni `jeu/outils`, ni `jeu/tests/socle` (vérifié, zéro ligne) |
| Une base | Aucune montée : aucun des fichiers joués n'en demande |

Je n'ai pas joué le navigateur entier (575 tests) : la consigne demandait Le Cercle et ses voisins.

## Les constats, point par point

**1. Le texte est celui d'UX, mot pour mot.**
- `CERCLES.nommer.plusAucunCercle` vaut « Tu n’es plus dans aucun cercle. », avec le point final. L'apostrophe est bien la typographique (U+2019, lue caractère par caractère), dans le texte comme dans le test.
- Le bouton est `C.boutons.continuer`, « Continuer », le libellé commun qui existait déjà. Aucun second libellé n'est créé.
- La phrase est le début exact de `apresQuitter`, celle de l'écran suivant.

**2. Le bouton appelle toujours `g.actualiser()`.** `enPanne` ne change que le libellé ; le geste est le même pour les deux cas. Le test compte une seule relecture de l'état après le toucher, et aucune avant.

**3. Les vraies pannes ne changent pas.** Elles gardent « Elenchos ne répond pas pour l’instant… » ou « Elenchos reçoit trop de demandes… », « Réessayer », et le titre caché à l'œil sous le bandeau du réseau (`systeme: true`). La liste vide, elle, garde son titre visible (`systeme: false`).

**4. `plus_de_cercle` ne vient jamais du serveur.**
- Le mot n'existe que dans `jeu/public/ecrans/cercles.js` : quatre lignes, dont deux de commentaire. Cherché dans `jeu/src`, `jeu/public`, `jeu/tests` : rien d'autre.
- Il n'est pas dans la liste des codes d'erreur du contrat (`CODES_ERREUR`, `jeu/src/contrat.ts`). Le serveur ne peut envoyer que ces codes : son tableau des statuts est typé sur eux.
- Il ne se confond avec aucun code de panne : la comparaison est stricte, et « trop de demandes » garde sa phrase (contre-épreuve 3).
- Voir la remarque 2 pour la seule réserve, théorique.

**5. La main va au titre.** `noterLaPanne` pose `memoire.focus = 'titre'`, et `poserLeFocus` porte la main sur le `h1`. Mesuré : le titre est l'élément actif, aux deux tailles, avec ou sans bandeau.

Ce que lit VoiceOver, d'après le code et l'arbre d'accessibilité relevé dans Chromium :
- le titre de niveau 1 : « Tu n’es plus dans aucun cercle. » ;
- puis le bouton « Continuer » ;
- puis la barre « Onglets » : « Aujourd’hui », « Le Cercle », « Moi ».

Sous le bandeau, « Pas de connexion. Elenchos réessaie tout seul. » passe avant le titre dans la page. C'est une annonce polie (`role="status"`) : elle est dite quand elle apparaît, sans prendre la main.

**6. L'écran tient d'un bloc (D-112), aux deux tailles.**

| Fenêtre | Titre | « Continuer » | Barre des onglets | Le corps dépasse | La page défile | Défauts du harnais |
|---|---|---|---|---|---|---|
| 320 × 568 | 2 lignes, de 12 à 79 | de 448 à 496 | de 504 à 568 | 0 | 0 | aucun |
| 375 × 667 | 2 lignes, de 12 à 79 | de 547 à 595 | de 603 à 667 | 0 | 0 | aucun |
| 320 × 568, sous le bandeau | 2 lignes, de 49 à 116 | de 448 à 496 | de 504 à 568 | 0 | 0 | aucun |
| 375 × 667, sous le bandeau | 2 lignes, de 49 à 116 | de 547 à 595 | de 603 à 667 | 0 | 0 | aucun |

Même sur le plus petit écran, sous le bandeau, il reste plus de 320 points vides entre le titre et le bouton. J'ai regardé la capture de ce cas : tout se lit, rien ne se touche.

Le constructeur a raison sur le harnais : `TAILLES.iphoneSE` donne 320 × 568, pas 375 × 667 (remarque 3).

**7. Les tests disent vrai.** Cinq contre-épreuves valables sur six tentées ; chacune fait tomber les tests attendus, sauf une, qui montre une limite sans gravité (remarque 1). Détail plus bas.

**8. Rien d'autre ne change.** Trois fichiers : `jeu/public/ecrans/cercles.js`, `jeu/public/textes/cercles.js`, `jeu/tests/navigateur/reglages.test.ts`. Dans `cercles.js`, hors commentaires : l'appel de la liste vide, `noterLaPanne`, `enPanne`. L'appelant de `enPanne` passe déjà `memoire.panne` : il n'avait pas à changer.

## Les remarques

Aucune ne demande de correction dans ce tour.

1. **L'apostrophe du texte n'est gardée par aucun test.** Avec une apostrophe droite dans `plusAucunCercle`, tout passe : 47 sur 47 au navigateur, 47 sur 47 à l'interface. La raison est saine : l'écran passe chaque texte par `typographier`, qui rend l'apostrophe typographique. Le joueur voit donc toujours la bonne. Le texte du commit est juste ; c'est seulement sa forme dans le fichier que rien ne surveille.
2. **`plus_de_cercle` passe par le même paramètre que les codes du serveur.** Le client accepte n'importe quelle chaîne comme code d'erreur (`client.js` vérifie seulement que c'en est une). Si un serveur envoyait un jour « plus_de_cercle », l'écran de la liste vide s'afficherait. Aujourd'hui c'est impossible : le serveur est typé sur les codes du contrat. Une fonction à part pour la liste vide le rendrait impossible par construction. À faire un jour, si le module est retouché.
3. **Le harnais, hors du sujet du tour.** `TAILLES.iphoneSE` prend l'« iPhone SE » de Playwright : 320 × 568, la première génération. Son commentaire annonce 375 × 667, qui est l'« iPhone SE (3rd gen) » de Playwright. 23 fichiers de tests emploient cette taille. Ils tournent donc sur un écran plus petit que celui qu'annonce le commentaire : plus sévère, pas moins. À trancher à part : corriger le commentaire, ou changer l'appareil ; le second choix rejoue tous ces tests.
4. **Les noms disent encore « panne ».** `memoire.panne`, `noterLaPanne`, `enPanne` portent maintenant un cas qui n'est pas une panne. Les commentaires le disent clairement, et le champ `systeme` fait la différence. Question de nom seulement.
5. **Un cas lu dans le code, pas joué, et plus ancien que ce tour.** Depuis l'écran de la liste vide, « Changer » des Réglages pourrait ouvrir un instant « Tes cercles » sans aucun cercle, le temps que la liste soit relue. Cela demande que les Réglages montrent encore des cercles que le joueur n'a plus. Ce tour n'y touche pas.

## Les contre-épreuves

Les miennes, sur `reglages.test.ts` (47 tests) et les tests d'interface. Après chacune, `cmp` a confirmé que les fichiers étaient rendus identiques à ceux du commit.

| N° | Ce que j'ai cassé | Ce qui tombe | Verdict |
|---|---|---|---|
| 1 | Le point final retiré de la phrase | Les trois tests de la liste vide (relecture seule, « Tes cercles » ouverte, réseau perdu) | Le test tient |
| 2 | L'apostrophe droite à la place de la typographique | Rien | Voir la remarque 1 : l'écran la corrige |
| 3 | « Trop de demandes » privé de sa phrase | Le test ancien du cercle choisi en échec | Le test tient |
| 4 | La liste vide relit l'état d'elle-même, sans attendre « Continuer » | Les trois tests de la liste vide | Le test tient |
| 5 | La feuille « Tes cercles » laissée ouverte sur la liste vide | Le test « Tes cercles » ouverte, seul | Le test tient |

Une sixième tentative ne compte pas : ma première écriture de l'apostrophe droite cassait la syntaxe du fichier, et les 47 tests tombaient pour cette raison. Je l'ai refaite proprement (n° 2).

À la fin, j'ai comparé toute la sonde au commit, fichier par fichier, hors `a-ne-pas-ouvrir` : aucune différence.

Les contre-épreuves du constructeur couvrent le reste (le fichier de la phase 14, « Réessayer » pour la liste vide, le titre toujours ou jamais caché, la main, le bouton qui ne relit pas l'état). Je ne les ai pas rejouées.

Migration : non.

## Limites

- **Une série a dépassé dix minutes et a fini en arrière-plan.** Ma première contre-épreuve, fautive, a fait attendre les 47 tests jusqu'à leur délai (près de 8 minutes). L'outil a alors passé la série à l'arrière-plan, contre la consigne. Elle s'est terminée seule, une minute et demie plus tard. Je n'ai rien lancé pendant ce temps, et aucun processus de cette revue ne reste.
- **Chromium seulement.** Pas de passe WebKit, pas de vrai iPhone, VoiceOver non écouté. Ce que « lit VoiceOver » est déduit du code et de l'arbre d'accessibilité de Chromium.
- **Les mesures aux deux tailles** sont prises en redimensionnant la fenêtre du profil iPhone 15 du harnais, thème clair. Le thème sombre n'est pas mesuré par moi ; le constructeur l'a fait en 375 × 667.
- **Le navigateur entier n'est pas rejoué**, ni le test de bout en bout, ni le socle.
- **Le contrôle n'a pas lu l'historique git** dans la sonde, qui n'en a pas. La recherche de secrets y porte sur les fichiers seuls.
- **Le vrai serveur n'a pas joué la sortie vers « nommer un cercle ».** Comme chez le constructeur, l'état relu est fabriqué par le test.
- **Si l'état relu dit encore « jeu »**, « Continuer » ramène au même écran. UX et D-136 le disent déjà ; je ne l'ai pas joué.
- **Le registre des mots dans `docs/`** n'est pas vérifié : je n'y ai fait aucune recherche, comme demandé.
- Deux captures de ma mesure restent dans le scratchpad : `(scratchpad de la session) rev62/vide-320x568.png` et `(scratchpad de la session) rev62/vide-bandeau-320x568.png` (et leurs pendants en 375 × 667).
EOF
echo ecrit
