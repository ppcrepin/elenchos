# Le guide du lundi matin et la version minimale : le rapport de Back-end

*Recopié par l'orchestrateur, d'après le rapport de Back-end du 26 décembre 2026.*

*Back-end, 26 décembre 2026. Brief : `docs/etape-6/chemin-app-store.md`, partie 5, lignes 8 et 9 ; partie 1, lundi ; partie 6, geste 7 ; 3.1. Rien n'est commité. Rien n'est lu sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Aucune requête sur une vraie base.*

## 1. Les fichiers écrits

Un seul : `docs/etape-6/sortie/alerte-du-nettoyage.md`. Ajouts :
- l'en-tête dit aussi la version du dimanche 27, et un encadré annonce le second réglage du lundi 28 ;
- partie 2 : un **geste 4 bis** (poser `FABRICATION_MINIMALE` à `25`), trois tirets au **geste 6** (le mot à trouver dans les Logs), un **geste 6 bis** (deux contrôles), puis la ligne que le porteur nous écrit le lundi ;
- une partie **« La version minimale (le lundi 28) »** : ce que c'est, pourquoi, la condition, l'heure, le cas où la 25 n'est pas installée, ce que voit une application restée à la 24, ce que voit une page de Chrome restée ouverte, le retour en arrière ;
- un renvoi pour l'équipe et une ligne d'historique.

Aucun geste existant n'est renuméroté : D-143 et plusieurs rapports citent « partie 2, geste 6 ».

Les autres fichiers modifiés dans l'arbre de travail (`echeances.md`, `fiche-app-store-*.md`, `juridique.md`) ne viennent pas de moi.

## 2. Le choix : une partie dans le guide existant, pas un second guide

Le lundi matin, c'est une seule suite de gestes, sur le même écran de Scalingo, avec un seul redémarrage. Le réglage de la version minimale doit tomber **entre** l'écriture d'`ALERTE_PORTEUR` (geste 3) et le redémarrage (geste 5). Avec deux guides, le porteur passerait de l'un à l'autre juste à ce moment. Il risquerait alors de redémarrer deux fois, ou d'oublier un réglage. Avec un seul document, il suit un seul chemin, de haut en bas. Le geste 4 bis peut aussi se refaire sans risque : s'il lit déjà `25`, il le saute. La partie 2 reste donc juste quand on la refait plus tard, par exemple après un « Tout effacer ».

## 3. Ce qui est vérifié dans le code

Lu sur la branche de travail. `git diff` ne montre aucun écart sur ces fichiers entre `5144f10` (la version en ligne), `079f955` (la version du dimanche) et `HEAD`. Même chose pour les fichiers que cite le reste du guide de l'alerte : la ligne d'en-tête qui le dit est donc vraie.

**Le réglage et le journal**
- `jeu/src/serveur/config.ts`, l. 275 à 279 : `FABRICATION_MINIMALE` doit être un entier de 1 à 9 chiffres. Absent ou illisible, il est signalé par son nom et vaut 0 : tout est accepté. Une faute de frappe qui n'est pas un nombre ne bloque donc personne.
- `jeu/src/serveur/principal.ts`, l. 109 : la ligne `reglages incomplets` et sa liste `manquants`. `pret` est à la l. 275. Aucune ligne n'écrit la valeur. Le mot à chercher est donc le nom `FABRICATION_MINIMALE` : aucune ligne écrite après le redémarrage ne doit le contenir.
- La valeur d'aujourd'hui est une déduction. `FABRICATION_MINIMALE=0` a été posé à l'étape 1 (`pas-a-pas-etape1.md`, 3.7). D-141 point 5 ne le nomme pas parmi les manquants : il est présent et lisible.

**Le refus**
- `jeu/src/serveur/serveur.ts`, l. 297 à 306 : réponse 426 `mise_a_jour_requise` à tout numéro plus petit, jamais sur `GET /api/etat`.
- Chaque enveloppe porte `fabricationMinimale`, qu'elle réussisse (l. 391) ou qu'elle refuse (l. 241). Cela comprend le refus `origine_refusee` donné à une adresse tapée à la main (l. 288), essayé sans origine dans `jeu/tests/socle/serveur-http.test.ts`, l. 86 à 99.
- D'où le contrôle du geste 6 bis : `https://elenchos.osc-fr1.scalingo.io/api/etat`, ouverte dans le navigateur du PC, montre la version minimale réellement lue. Rien n'est lu dans la base. La page ne montre que ce nombre et l'heure du serveur (`horlogeDe`, l. 220 à 222).

**L'application (iPhone 24 et 25)**
- `jeu/public/client.js`, l. 123 et 155 : le client envoie son numéro et retient la plus récente `fabricationMinimale`.
- `jeu/public/app.js`, `affichage` l. 190 et `actualiser` l. 355 : l'état est relu au retour au premier plan.
- `jeu/public/ecran.js`, l. 100 : la règle 2 passe avant le réseau et l'état.
- `jeu/public/ecrans/socle.js`, l. 35 à 42, et `jeu/public/textes/commun.js`, l. 119 à 122 : l'écran.
- Le numéro de l'application vient de `CFBundleVersion` (`jeu/ios/App/App/ElenchosNatif.swift`, l. 67).
- **La 24 est la fabrication de `38fffe7`** (`rapports/numeros-fabrication-25-revue-de-code.md`, point 3). Lu dans ce commit, elle a la même règle et le même écran, sans bouton : `ecran.js`, l. 97 ; `ecrans/socle.js`, l. 41 ; `textes/commun.js`, l. 108 à 111. Elle verra « Une nouvelle version t’attend », puis « Pour continuer, mets à jour Elenchos depuis l’App Store. Tu ne perds rien de ce que tu as joué. ».
- Le message de 18h ne dépend d'aucun numéro (`planificateur.ts`), et l'extension n'envoie pas l'en-tête (`CONTRAT.md`, 2.13). La 24 reçoit donc toujours le message, et le toucher ouvre ce même écran.

**Le retour à `0`**
- Tout numéro envoyé vaut au moins 0 (`serveur.ts`, l. 302). Plus aucun refus, et rien ne se voit dans Chrome.

## 4. La réponse au point 9 : une page de Chrome restée ouverte

**Ce qu'elle affiche.** La page garde le numéro écrit dans sa marque `elenchos-fabrication-web` quand elle s'est chargée. Avant le redémarrage, ce numéro est sans doute 0 (`jeu/src/serveur/porte-web.ts`, l. 135 ; `jeu/web/natif-web.js`, l. 90 à 94).
- À son premier échange après le redémarrage, le serveur lui donne 25. En général, c'est le retour sur l'onglet (`app.js`, l. 829 à 832, puis `actualiser`). Si c'est un geste qui envoie quelque chose, la réponse est un refus 426 : les écrans relisent alors l'état (`app.js`, `apresErreur`, l. 464 ; `ecrans/repondre.js`, l. 327, qui oublie aussi le choix refusé).
- La page montre alors un seul écran : « Une nouvelle version t’attend », « Pour continuer, recharge la page. Tu ne perds rien de ce que tu as joué. », et le bouton « Recharger la page » (`ecrans/socle.js`, l. 40 ; `jeu/web/textes-web.js`, l. 45 à 48).
- Le bouton recharge la page (`natif-web.js`, l. 547 à 549). La nouvelle page porte 25, et le jeu revient.

**Le rechargement ne boucle pas.**
- L'empreinte (`ETag`) de la page est faite de son corps, qui contient le nombre (`porte-web.ts`, l. 100 et 189). Le serveur ne répond 304 qu'à une empreinte égale (l. 224) : le nouveau nombre change l'empreinte, et Chrome reçoit donc la nouvelle page.
- Le service worker n'intercepte aucune demande (`jeu/web/sw.js`, l. 11).
- La version de la porte (`versionDeLaPorte`) ne lit pas ce nombre : le garde-fou du message de 18h ne réessaie pas.
- La page installée sur l'écran d'accueil a le même bouton : pas besoin de la barre de Chrome.
- La porte web lit l'en-tête `Elenchos-Ecrans`, pas le numéro, pour ses deux écrans nouveaux (`routes/entree.ts`, l. 105 à 109 ; `routes/revelation.ts`, l. 143 à 147). Le nombre 25 n'y change rien.

**Rien ne casse.** Trois points à savoir, sans réparation nécessaire :
1. **Un choix pas encore envoyé est perdu au rechargement.** Il n'est que dans la mémoire du script (`CONTRAT.md`, 1.7, P-11). Une réponse déjà envoyée est gardée. Le cas n'arrive que si la page est restée au premier plan pendant le redémarrage, et qu'on valide ensuite. La règle des heures exclut qu'il tombe juste avant 18h. Une précision de documentation est proposée, pas écrite. `CONTRAT.md` 1.7 dit « sans rien perdre : un choix pas encore validé reste dans sa mémoire ». Il faudrait ajouter : « tant que l'écran est montré ; le rechargement, ou la mise à jour, l'oublie ». C'est à Front-end, pour ce texte de l'équipe. Les mots de l'écran restent justes : « ce que tu as joué » est ce qui a été envoyé.
2. **Pendant la minute du redémarrage**, recharger peut tomber sur l'ancien serveur, ou sur aucun. L'écran revient alors une fois, ou Chrome montre son erreur. Réessayer une minute plus tard suffit. Le guide le dit.
3. **L'écran de la 24 dit « depuis l’App Store »**, alors que la mise à jour du porteur vient de TestFlight. Lui seul le lit avant la sortie, et c'est vrai après. Le guide le dit.

## 5. Décisions antérieures touchées

Aucune n'est modifiée. Le guide applique D-141 point 1, D-144 f et `chemin-app-store.md` 3.1 (la condition), D-126 point 8 (le matin, jamais de 17h30 à 18h30), D-102 point 2 (rien pendant la relecture d'Apple), D-048, D-120 point 2, D-140 point 1 et D-141 point 5, complément (ce que le porteur écrit est borné, sans capture), et D-082 (la forme).

Deux ajouts au chemin, à dire :
- **le contrôle sur le PC** (geste 6 bis). C'est le seul qui prouve que le serveur lit `25`, et pas `2`, `5` ou `250`. Le contrôle de l'iPhone ne voit qu'un nombre trop grand. Le porteur écrit « Version minimale lue : 25 ». C'est un réglage, pas un nombre de la base ;
- **le cas de D-144 f**, la 25 pas installée le lundi matin. L'alerte se pose seule. La version minimale se pose le premier matin où la 25 est installée, avec son propre redémarrage. Il y a alors deux redémarrages, sur deux matins, au lieu d'un.

**À aligner par l'orchestrateur, après relecture** :
- `chemin-app-store.md` 3.1, dernière phrase (« Back-end vérifie ce qu'elle affiche »), et « Limites », point 7 : remplacer par la réponse de la partie 4 ;
- partie 5, lignes 8 et 9 : la version minimale est écrite, dans le guide de l'alerte ;
- partie 1, lundi, et partie 6, geste 7 : compter 5 minutes de plus (30 au lieu de 25) ;
- les mots demandés du lundi : « Version minimale nommée : non », « Version minimale lue : 25 », « iPhone : normal ».

## 6. Limites

1. **Rien n'est joué.** Tout est lu dans le code, avec trois tests qui le confirment en partie :
   - l'écran web et son bouton, contre un faux serveur (`tests/navigateur/porte-web.test.ts`, « une nouvelle version (C3) ») ;
   - la marque écrite dans la page (`tests/socle/porte-web-sans-base.test.ts`, l. 330) ;
   - le refus sans origine (`tests/socle/serveur-http.test.ts`, l. 86 à 99).

   Aucun essai ne redémarre un vrai serveur avec un nombre changé devant un vrai Chrome. Personne n'a vu l'écran sur une vraie 24.
2. **La page `/api/etat` dans un navigateur** est déduite du code. Que Chrome ou Edge montrent le texte d'un refus 403, et que Firefox le range en tableau, vient de mémoire. C'est marqué ▲.
3. **Les mots de Scalingo et de TestFlight** sont marqués ▲ : le crayon d'une ligne d'Environment, le bouton « Ouvrir ». Je ne sais pas non plus si un Restart de Scalingo fait se chevaucher les deux conteneurs ou s'il coupe un instant. Le guide reste juste dans les deux cas.
4. **La valeur actuelle `0`** est déduite (partie 3). Le guide dit « sans doute », et prévoit l'absence du réglage.
5. **Le contrôle par TestFlight** (« 25 ou plus » et « Ouvrir ») suppose qu'aucune fabrication plus récente n'attend dans TestFlight. Sinon, le porteur saute le geste et nous écrit ce qu'il voit.
6. **Lectures** : j'ai lu `chemin-app-store.md` en entier, le guide de l'alerte, `jeu/DECISIONS-TECHNIQUES.md` 1.10, 1.17 et 6, `jeu/CONTRAT.md` 1.7 et C1 à C4, et dans `docs/decisions.md` l'en-tête, D-126 point 8, D-140 point 1 et D-141 à D-144. Je n'ai pas relu `docs/decisions.md` en entier (3 710 lignes), ni `docs/projet.md` ou `docs/vision.md`, faute de temps. Aucune des parties lues ne contredit le guide.
7. **Le guide n'est relu ni par Cohérence ni par le Vérificateur.** Il passe par le circuit avant d'aller au porteur.
