# Revue de code du lot A

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

Branche `worktree-agent-a047c58e4d0ba4c2f`, de `999995f` (exclu) à `b02aabb`, 13 commits. Les lignes citées sont celles de `b02aabb`.

## Verdict : À reprendre, sur Deviner seulement

Deux constats bloquants, tous deux sur Deviner. Répondre, l'attente, le défi et le serveur sont OK avec corrections.

1. Sur Deviner, deux touchers rapides sur « Réponse suivante » valident la manche, qui est figée sans qu'aucun visage soit posé.
2. Deviner défile en 375 × 667 dans des états ordinaires, que le constructeur n'a pas mesurés.

## Ce que j'ai fait tourner

Sur une copie de travail détachée sur `b02aabb`, base jetable au port 55010 :

| Vérification | Résultat |
|---|---|
| tsc, les deux configurations | 0 erreur |
| `npm run -s controle` | code 0 |
| `npm run -s build` | 179 sur 179 |
| Socle entier (les tests couvrent eux-mêmes `roles` et `repli`) | 655 sur 655 |
| Suite navigateur entière, en deux passes | 353 sur 353 (140 + 213) |

Sur une seconde copie, la fusion d'essai de `b02aabb` avec `lot-b-ecrans` (qui contient `593e3cf`), jamais commitée puis annulée :

| Vérification | Résultat |
|---|---|
| tsc ×2, contrôle, build | OK |
| Socle | 791 sur 791 |
| Suite navigateur | 99 échecs, tous dans `sans-defilement.test.ts` (constat 10), et un test instable (constat 11) |

Mes propres sondes ont mesuré environ 290 écrans dans Chromium, en 375 × 667 (application, zone sûre de 20 px), 360 × 640 et 360 × 780. Leurs sorties sont dans le scratchpad de la session (liste à la fin).

## Constats bloquants

### 1. Bloquant — « Réponse suivante » et « Valider » au même endroit, sans garde

- **Où** : `jeu/public/ecrans/deviner.js`, l. 370-377 (`bas`).
- **Ce qui arrive** : sur l'avant-dernière réponse, un double toucher sur « Réponse suivante » envoie `POST /api/deviner/valider`.
  - Le second toucher tombe sur « Valider », redessiné au même endroit, et actif même sans visage posé.
  - La manche est figée, toutes les réponses comptent comme passées.
- **Reproduit** dans Chromium : deux cartes et deux touchers, trois cartes et trois touchers, et un double clic. À chaque fois un `valider` part et l'écran passe à l'attente.
- **Pourquoi c'est probable** : le lot attend que le joueur feuillette les réponses avant de poser. Il touche donc ce bouton vite, plusieurs fois.
- **Cause** : la retouche 2 (« le bouton principal au même endroit sur chaque écran ») a mis un geste de lecture et le seul geste irréversible de l'écran sous le même doigt. La carte d'accord a une garde de 0,6 s, « Valider » n'en a pas.
- **Correction proposée** : la garde de la carte, appliquée à « Valider » à l'arrivée sur la dernière réponse. Le bouton reste grisé 0,6 s, puis un redessin le rend. Ajouter un test du double toucher. Le choix revient à UX ; une autre voie serait un « Valider » inactif tant que rien n'est posé ni passé.

### 2. Bloquant — Deviner défile en 375 × 667 dans des états ordinaires

- **Où** : `jeu/public/style.css` l. 374 (`.hd > .rouvrir`), `jeu/public/ecrans/compte.js` l. 754 (ligne du défi), `jeu/tests/navigateur/deviner.test.ts` l. 389 (`PIRE`).
- **Cause** : le « pire cas » du test n'a ni « Revoir la révélation », ni ligne de défi, ni « Tu as rejoint… », ni cercle sans rien à deviner. Il tient avec 3 px de reste.
  - « Revoir la révélation › » est là chaque matin pour qui a vu la révélation de la veille. Il coûte 18 px : sa cible de 44 px grandit la rangée de l'en-tête.
  - La ligne « Défi de … à finir › » coûte 50 px.
- **Mesures en 375 × 667** :

| État | Dépassement |
|---|---|
| Pire cas du constructeur + « Revoir » seul | 15 px |
| Pire cas + ligne du défi seule | 47 px |
| Pire cas + « Revoir » + défi | 65 px (trois visages sous le pli) |
| Pire cas + « Tu as rejoint Amis. » | 34 px |
| Pire cas + un troisième cercle sans rien à deviner | 23 px |
| Pire cas, hors ligne (bandeau du réseau) | 34 px |
| Manche ordinaire (3 visages, raisons de 50 signes) + « Revoir » + défi | 7 px sur la carte cachée ; 18 px avec des raisons de 110 signes |
| 9 visages (cercle de dix) + « Revoir », raisons de 50 signes | 5 px sur la carte cachée, une fois un visage posé |
| 7 visages + « Revoir », raison de 110 signes | 15 px |
| 6 prénoms composés (11 à 16 signes), raison de 110 signes, rien d'autre | 25 px |
| 9 pseudos de 24 signes (le plafond) | 134 px (13 px encore en 360 × 780) |

- **En 360 × 640** : les mêmes états, de 10 à 85 px ; dès 6 visages avec « Revoir ».
- **En 360 × 780** : tout tient, sauf les 9 pseudos de 24 signes.
- **Correction proposée** :
  - Rendre ses 18 px à l'en-tête : une marge verticale négative sur `.hd > .rouvrir`, comme `.hier > .link` le fait déjà.
  - UX dit où va la ligne du défi sur Deviner. Par exemple sur la rangée de l'en-tête, ou seulement sur Répondre et l'attente.
  - Ajouter au test les états « Revoir », défi, arrivée, cercle sans rien à deviner, et des pseudos longs.

## Constats importants

### 3. Important — La carte d'accord s'ouvre sans que la main aille à son titre

- **Où** : `jeu/public/ecrans/entree.js`, l. 79 (commentaire) et l. 393 (`ouvrirLaCarte`).
- **Ce qui arrive** : le commentaire dit « son focus va au titre de la carte ». Mesuré : la main est sur `BODY` à 0,1 s comme à 1 s.
- **Cause** : au premier dessin la carte charge et n'a pas encore de `h1`. `focaliserTitre` ne trouve rien, et personne ne le rappelle après le chargement.
- **Conséquence** : sur l'écran du consentement, VoiceOver n'annonce pas le titre. Le défaut existait avant le lot ; le lot l'affirme corrigé. La garde tient quand même, puisque la main n'est sur aucun bouton.
- **Correction proposée** : rappeler `focaliserTitre()` à la fin de `chargerLaCarte` dans `ouvrirLaCarte`, et tester `document.activeElement`.

### 4. Important — Après un choix au clavier, la main tombe sur `BODY`

- **Où** : `jeu/public/app.js`, l. 130 (`replaceChildren`).
- **Ce qui arrive** : après une position ou une raison choisie au clavier, l'écran est redessiné et la main est perdue. Mesuré sur « Ton avis ? » et sur la raison. La rangée et les visages de Deviner passent par le même redessin.
- **Portée** : hérité, mais le lot ajoute trois écrans de choix. Cela gêne surtout TalkBack et le clavier dans Chrome.
- **Correction proposée** : après un redessin dû à un choix, rendre la main au bouton pressé (`[aria-pressed="true"]`).

### 5. Important — Des tests du « d'un bloc » mesurent des contenus trop doux

- `jeu/tests/navigateur/entree.test.ts`, l. 41 : la carte mesurée fait trois phrases courtes.
  - Avec la vraie carte (`src/serveur/accord.ts`), il reste 46 px en 375 × 667 et 51 px en 360 × 640. Elle tient, mais le test ne le prouve pas.
- `jeu/tests/navigateur/aujourdhui-attente.test.ts`, l. 30 : la phrase du jour fait 93 signes, la plus longue en fait 100 (« … donné du poids à la solidarité collective comme à la responsabilité individuelle. »).
  - Avec elle, 1.13 + « Tu as rejoint Famille. » + vote + message à demander + défi dépasse de 8 px en 375 × 667 et de 11 px en 360 × 640.
- Aucun test de pseudo de 24 signes ni de nom de cercle de 40 signes, les plafonds du serveur.
- **Correction proposée** : mettre la vraie carte et la phrase de 100 signes dans les tests.

## Constats mineurs

### 6. Mineur — Répondre, premier écran : deux états défilent

| État, avec le texte le plus long | 375 × 667 | 360 × 640 |
|---|---|---|
| 1.12 « Rien à deviner pour l'instant… » + « Tu as rejoint Famille. » + « Revoir » + défi | 8 px | 30 px |
| Le « plus chargé » du constructeur (moins de trois, arrivée, « Revoir », défi) | tient | 10 px |

- Le test ne passe que la phrase courte (« Il faut trois joueurs… »), pas celle du premier jour, sur deux lignes.
- Ces cumuls sont rares. 1.12 seul avec l'arrivée tient partout.
- En 360 × 640, la raison avec une ligne d'erreur dépasse de 5 px ; hors ligne, de 13 px en 375 × 667 et de 20 px en 360 × 640 (« Aucune de ces raisons » passe sous le pli).

### 7. Mineur — Le chemin `accord_requis` n'a pas la garde

- **Où** : `jeu/public/ecrans/entree.js`, l. 329.
- **Mesuré** : un joueur qui retouche au même endroit pendant l'attente tombe sur « Non merci », puis « Retour », en alternance. Aucun accord n'est parti (un seul `POST /api/accord`, celui d'avant).
- **Risque** : un passage par l'écran du refus, sans perte. Le cas demande une carte changée en plein défi.
- **Correction proposée** : poser `memoire.carteOuverteA = performance.now()` après `chargerLaCarte` sur ce chemin.

### 8. Mineur — La page gardée de Deviner a une clé par jour de la semaine

- **Où** : `jeu/public/ecrans/deviner.js`, l. 339 (`${a.jour}:${e.cercle.id}`, où `jour` vaut « jeudi »).
- **Ce qui arrive** : rien n'efface la page après « Valider ». Une application restée en mémoire sept jours rouvrirait la manche sur sa dernière réponse, « Valider » sous le doigt.
- **Correction proposée** : clé sur `texteHier.id`, ou effacer l'entrée à « Valider ».

### 9. Mineur — Trois textes coupés par « … », à confirmer par UX

- Le titre du texte sur « Ton avis ? » (`.titre-rappel`, `style.css` l. 434) : un titre de 60 signes est coupé sur l'écran où l'on donne son avis.
- La ligne « Famille · 1 sur 2 · Hier : … » de Deviner.
- « Ta devinette : … » sur la carte cachée.

## La fusion

### 10. Important — Aucun conflit de texte, mais 99 tests rouges après fusion

`git merge-tree` fusionne proprement avec `593e3cf` et avec `lot-b-ecrans`.

| Fichier touché des deux côtés | Avec | Risque |
|---|---|---|
| `jeu/public/ecrans/cercles.js` | les deux | Faible. Une ligne côté lot A. |
| `jeu/src/contrat.ts` | les deux | Faible. Deux champs optionnels ; les types passent après fusion. |
| `jeu/public/style.css` | lot B | Moyen. Le lot A resserre `.corps` pour tous les écrans (marges 12 → 8 px, écart 10 → 8 px). Les écrans du lot B y gagnent de la place ; leurs budgets changent. |
| `jeu/public/composants.js` | lot B | Faible. Fusion propre, suites vertes hors garde-fou. |
| `jeu/tests/navigateur/porte-web.test.ts`, `revelation.test.ts` | lot B | Faible. Verts après fusion. |

- **Le vrai coût** : `sans-defilement.test.ts`, le garde-fou de D-112 présent dans `lot-b-ecrans`, échoue 99 fois.
  - 41 délais dépassés : ses scènes cherchent « Favorable » sur le premier écran de Répondre et du défi.
  - Le reste : des lignes d'`ECARTS_CONNUS` à retirer ou à baisser, et ses contre-épreuves.
  - Aucun de ces échecs ne signale un écran qui déborde davantage.
- **À faire** : refaire les scènes du garde-fou dans le même commit que la fusion, et y ajouter les états du constat 2.

### 11. Note — Le test instable du joueur inscrit

- Il a échoué une fois sur la fusion d'essai, puis passé trois fois sur trois, seul, sur chaque copie.
- Son correctif (`9a93518`) n'est ni dans `b02aabb`, ni dans `593e3cf`, ni dans `lot-b-ecrans`.
- D'autres agents faisaient tourner des navigateurs sur la machine pendant mes passes.

## Ce qui tient

- **Répondre en trois écrans.**
  - Trois touchers sur « Valider » : un seul `POST /api/repondre`, une seule durée.
  - Un retour au premier plan ou un aller-retour d'onglet sur l'écran de la raison gardent l'écran et le choix.
  - « ← Relire le texte » garde la position. « Changer » garde la position et efface la raison, c'est voulu et testé.
  - Une réponse partie sans réseau reste figée, sans « Changer ».
- **Le défi.**
  - La garde de 0,6 s tient au double toucher (leur test, et ma contre-épreuve).
  - La réponse reprise revient à son écran après l'accord, puis mène à « Et Thomas ? ».
  - Tous les écrans tiennent aux trois tailles : invitant de 24 signes, créateur, vraie carte, révélation immédiate, envoi coupé.
  - Je n'ai pas reproduit les 14 px annoncés sur la raison du défi après un envoi coupé : il reste 36 px chez moi.
- **L'attente.** Tient avec trois cercles et six noms, la phrase de 100 signes, la phrase du refus (application et Chrome), hors ligne. Les 22 px avoués sont reproduits (27 px en 360 × 640).
- **`moinsDeTrois`.**
  - Juste pour un cercle de deux et pour des cercles de trois ou plus.
  - Un départ efface la ligne du membre : un cercle retombé à deux est bien « moins de trois ».
  - Ancien client : il ignore le champ. Ancien serveur : la raison d'inviter reste.
  - Vert dans les deux modes, et après fusion avec le lot 2.
  - Lecture de produit à confirmer : un cercle lancé puis retombé à deux reçoit la phrase de qui n'a jamais invité.
- **`aria-describedby`** sur « Recevoir le message de 18h » : identifiant unique, description posée. VoiceOver lira la phrase deux fois, comme description puis comme ligne suivante.

## Contre-épreuves

| Ce que j'ai défait | Résultat |
|---|---|
| `>= 3` devient `> 3` dans le calcul de `moinsDeTrois` | Deux tests du socle échouent. Bien. |
| « Passer » n'avance plus à la réponse suivante | Un test échoue. Bien. |
| La garde de la carte ne bloque plus les liens | Le test 6 échoue. Bien. |
| La page gardée par jour seulement, plus par cercle | **20 sur 20 passent.** Aucun test ne vérifie que la manche d'un second cercle s'ouvre sur sa première réponse. |
| La garde `occupe` de Répondre retirée | 29 sur 29 passent. Non concluant : le bouton redessiné inactif protège déjà. |

## Ce que je n'ai pas vérifié

- Aucun vrai iPhone ni vrai Android, et pas de passe WebKit. Le double toucher du constat 1 est reproduit dans Chromium seulement.
- VoiceOver et TalkBack : lus dans le code et par `document.activeElement`, jamais entendus.
- Le texte agrandi par le joueur, 320 × 568, 393 × 852 (je m'en remets aux tests du lot), et le thème sombre dans mes sondes.
- Les hauteurs réelles de Chrome sur un téléphone de 360 × 640 : j'ai pris 360 × 640 comme fenêtre.
- Le bouton retour d'Android dans Chrome sur les trois écrans : la page n'a pas d'historique, lu dans le code.
- Les mots eux-mêmes (c'est à UX et à Cohérence), `CONTRAT.md` (non modifié par le lot), les outils de capture et de vidéo.

## Ménage

Base arrêtée et dossier effacé, les deux copies retirées, fusion d'essai annulée, rien de commité ni de poussé. Aucun dossier `a-ne-pas-ouvrir` ouvert, aucune recherche sous `jeu/textes/`. Un écart à la consigne : la dernière passe navigateur de la fusion a dépassé dix minutes et l'outil l'a basculée seule en tâche de fond ; elle s'est terminée normalement.

Fichiers dans le scratchpad de la session : `revue-communs.ts`, `revue-gestes.ts`, `revue-gestes2.ts`, `revue-defile.ts`, `revue-defile.txt`, `revue-defile2.txt`, `revue-grille.ts`, `revue-defi.ts`, `revue-defi.txt`, `revue-fusion-nav3.txt`.
