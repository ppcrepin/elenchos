# Lot 5 : le cercle vu, écrans — construit

*Recopié par l'orchestrateur à partir du rapport de l'agent (le script de copie a échoué). Les chemins du scratchpad sont abrégés.*

## Ce qui est fait

Tout tient dans `jeu/public/ecrans/cercles.js` et `jeu/public/textes/cercles.js`, plus un fichier de tests neuf. Aucun fichier partagé n'est touché (`app.js`, `composants.js`, `style.css`). Il n'y a pas de migration.

- **Le Cercle (4.2).** Toucher le visage d'un proche ouvre son écran. C'est un sous-écran (`memoire.sous`, sortes `proche`, `titres`, `barres`), comme Inviter. Toucher son propre visage ouvre toujours Moi.
  - VoiceOver lit le pseudo puis les distinctions, sans « choisi ». Sur cet écran seulement, `aria-label` et `aria-pressed` sont retirés du visage.
  - Deux liens apparaissent : « Où chacun se place → » si le serveur envoie des barres, et « Titres des semaines passées → » si `titresPasses` est vrai.
- **Les barres.** Elles quittent la page des visages, où les huit ne tiennent pas avec eux. Elles ont leur propre page, toujours dans l'ordre des tensions.
  - On y voit les initiales des seuls curseurs nets, puis « Encore flou : … ».
  - Quand des initiales serrées se recouvraient, elles passent sur des lignes alternées, au-dessus puis au-dessous du trait. Chacune garde sa place exacte sur l'axe.
- **L'écran d'un proche (4.3), en deux pages.**
  - **Le portrait.** Dans l'ordre :
    - les liens « ← Le Cercle » et « Ses surprises → » ;
    - son grand rond et son pseudo en titre ;
    - ses distinctions : « Le Devin cette semaine » pour un titre, le nom seul pour un badge ou un tempérament ;
    - la légende « ▬ Toi ◎ Hugo » ;
    - les huit paires, dans l'ordre du serveur.
  - **Les marques.** La tienne est la bande de D-106. Celle du proche ne change pas : des hachures s'il est flou, un point creux s'il est net. Le trait de la piste ne barre plus le point creux (`z-index: 1` posé en ligne).
  - **Ses surprises.** Elles vont de la plus récente à la plus ancienne, sous la forme « {titre} : {position}, {raison} ». À droite : « Tu pensais à {pseudo} ».
    - La raison est toujours écrite (E10), sinon « aucune des quatre raisons ».
    - Toucher une surprise ouvre sa fiche (5.4), et « ← Retour » ramène à la liste.
- **Les titres passés (5.5).** Une semaine par ligne, sans total : « Devin : Hugo · Mystère : Inès · Fidèle : Marie ».
  - Un ancien membre s'écrit « un ancien membre », sans nom (D-045).
  - Un titre ne se coupe jamais entre « Mystère : » et le nom : le retour à la ligne ne se fait qu'entre deux titres.
- **Les erreurs.**
  - `introuvable` (un proche parti, ou le serveur actuel qui ne sert pas encore ces routes) : retour à Le Cercle, relu, sans message.
  - `non_connecte` : l'état est relu.
  - Sans réseau : la phrase « injoignable » des écrans voisins.
- **La navigation.**
  - Toucher l'onglet Le Cercle depuis un sous-écran ramène à Le Cercle.
  - Sur chaque écran ouvert et chaque page tournée, VoiceOver commence par le titre.

## Aucune page ne défile (D-112)

- **Une liste trop longue se montre par pages** : les surprises, les titres passés, les barres, et les paires sur un très petit écran. En bas, « Suivant » et un retour à la page d'avant.
- **Le nombre de lignes par page se mesure à l'écran** (`tenirDansLEcran`) : tant que le corps déborde, la page montre une ligne de moins.
  - La mesure est refaite quand les polices sont prêtes, et réglée avant que rien ne s'affiche.
  - Si une seule ligne ne tient pas (texte agrandi), l'écran défile en secours, comme le permet D-112 point 3.
- **Les huit paires de 4.3 tiennent ensemble, sans pages, dès 375 × 667.**
- **Les captures.** Elles sont prises à densité 1, en palettes claire et sombre, à 375 × 667, 393 × 852 et 360 × 780, et regardées. Pour chaque écran, le défilement mesuré vaut 0 :
  - Le Cercle, le portrait, les titres passés ;
  - les surprises et les barres, pages 1 et 2.
- **En plus, à 320 × 568** (l'iPhone SE de première génération) : les paires passent sur deux pages, sans défilement.
- **Les fichiers** : 49 captures et le script `lot5-captures.ts`, dans le scratchpad de la session, sous `lot5-captures/`.

## Le commit

- `3e8ff9a` « Lot 5 : le cercle vu, écrans (4.2, 4.3, 5.5), sans défilement (D-112) », dans la copie du lot, sur la branche `worktree-agent-a7496dfa85d71fd06`. Rien n'est poussé ni fusionné.
- Fichiers : `jeu/public/ecrans/cercles.js`, `jeu/public/textes/cercles.js`, `jeu/tests/navigateur/cercle-vu.test.ts`.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsconfig.interface.json` | OK |
| `npm run -s controle` | OK |
| `npm run -s build` | OK, 179 tests passent |
| Tests d'interface | 42 passent |
| Tests neufs `cercle-vu.test.ts` | 10 passent |
| Tests touchés (`cercles.test.ts`, `barre-onglets.test.ts`), avec les neufs | 27 passent |
| Toute la suite navigateur, sans base | 288 passent, 1 échoue (voir dessous), 8 annulés faute de base |
| Tests contre le vrai serveur, sur une PostgreSQL 16 jetable (port 5455, arrêtée et effacée) | 46 passent |
| Tests du socle propres au lot | aucun : le lot ne change rien au serveur |

**Le test qui échoue** est « le joueur inscrit », dans `entree.test.ts` : l'écran `rejoindre` n'arrive pas. Il échoue de la même façon avec les fichiers d'avant le lot. Il ne vient donc pas de ce lot.

## Les contre-épreuves

Chaque changement a été retiré, puis remis à l'identique et vérifié par comparaison :
- **sans les pages** (`tenirDansLEcran` neutralisé) : 4 tests échouent, dont les trois tests de hauteur ;
- **sans les lignes d'initiales** : le test des initiales qui ne se recouvrent pas échoue ;
- **sans le `z-index` du point creux** : le test 4.3 échoue ;
- **sans le geste sur le visage d'un proche** : 7 tests échouent ;
- **sans les blocs de titres de 5.5** : les trois tests de hauteur échouent, car « Mystère : » se coupe de son nom.

## Lignes à fusionner dans les fichiers partagés

Aucune.

## Changements de contrat proposés

- **CONTRAT.md 2.10** dit : « L'écran en montre deux, puis « Voir tout » ». Sous D-112, les surprises ont leur propre page, par pages, et « Voir tout » ne sert plus.
  - Reformulation proposée : « l'écran d'un proche a deux pages, le portrait puis ses surprises, une liste par pages (D-112) ».
- Aucun changement de type.

## Les `A_ECRIRE` posés

Ils sont sept, tous dans `textes/cercles.js`, et ce sont les seuls du jeu aujourd'hui (le test d'interface les compte). **Tant que le lot M ne les a pas écrits, ils empêchent la fabrication pour TestFlight.**

1. `cercle.netsLus` : ce que VoiceOver lit des initiales d'une barre. Avant ce lot, rien ne les lisait.
2. `proche.paireLue` : ce que VoiceOver lit d'une paire « toi et lui ». Le gabarit est prêt, avec {nom}, {toi}, {pseudo} et {lui}. Il remplace le nom seul que donnait `composants.js`.
3. `proche.tuPensaisAncien` : « Tu pensais à un ancien membre ». CONTRAT.md l'annonçait déjà en `A_ECRIRE` (partie 7).
4. `titresPasses.courts.sans_faute` : le nom court de ce badge en 5.5. Aucune maquette ne le donne.
5. `titresPasses.courts.pas_de_cote` : idem.
6. `titresPasses.anciens` : deux anciens membres ou plus sur un même titre, avec le gabarit {n}.
7. `pages.precedente` : le bouton qui ramène à la page d'avant.

## Les limites

- **Des mises en page à faire trancher par UX.** Ce sont des lectures de D-112 point 2, pas des choix validés :
  - les barres sur leur propre page ;
  - l'écran d'un proche en deux pages ;
  - la tête du proche en ligne (rond à gauche, texte à droite), plutôt que l'un sous l'autre.
- **Des compositions de mots à faire relire par UX** : « Où chacun se place → », « Ses surprises → » et « ← {pseudo} ». Elles assemblent des mots de maquette et la flèche de Le Cercle, sans rien inventer, mais l'assemblage est à relire.
- **Du dessin à faire relire par la Direction artistique** :
  - la légende, où un bout de bande remplace le « ● » de la maquette ;
  - les lignes d'initiales.
- **Des styles posés en ligne** en attendant l'audit du défilement, à reprendre dans `style.css` :
  - la rangée des deux boutons de pages ;
  - les marques de la légende et le `z-index` du point creux ;
  - les blocs de titres de 5.5 ;
  - la hauteur des pistes à plusieurs lignes.
- **Le vrai serveur, avant le lot 4**, répond `introuvable` sur `/api/proche` et `/api/cercle/titres`, et envoie `barres: []` et `titresPasses: false`. Pour l'instant, toucher un visage ramène donc à Le Cercle, et les deux liens ne s'affichent pas.
- **La surprise de la semaine**, sur Le Cercle, ne mène toujours pas à sa fiche.
- **Testé dans Chromium seulement** : WebKit n'est pas installé ici.
- **Deux défauts trouvés hors du lot :**
  - `harnais.ts` annonce `iphoneSE` en 375 × 667 (2e et 3e générations), mais l'appareil de Playwright mesure 320 × 568. Les tests nommés « iphoneSE » tournent donc en 320 × 568.
  - `textes.js` (lignes 16 et 17) dit encore que l'écran d'un proche et les titres passés rejoindront `moi.js`. Ils sont dans `cercles.js`, comme le plan le demande.

## Les décisions touchées

Ce lot applique :
- D-112 (point 2, et point 3 pour le défilement de secours), D-106 et D-110 ;
- le plan, au lot 5 ;
- D-010, D-045, D-066 et D-014 ;
- E3, E10, la règle 19 et R7.

Il ne modifie aucune décision. Il propose seulement la reformulation de CONTRAT.md 2.10 ci-dessus.
