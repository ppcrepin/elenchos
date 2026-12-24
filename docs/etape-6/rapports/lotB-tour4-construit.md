# Lot B, quatrième tour : les corrections de la revue

*Recopié par l'orchestrateur, d'après le rapport du lot B du 24 décembre 2026. Travaux en cours, non relus.*

*Front-end, 24 décembre 2026. Branche `lot-b-ecrans`, six commits après `c2412f7`. Rien n'est poussé.*

## En bref

- Les constats 1, 3 et 4 sont corrigés, ainsi que les remarques 5, 6 et 9.
- Chaque correction a son test, et chaque test joue sa contre-épreuve lui-même.
- **Moi suit maintenant la taille de la fenêtre.** Sur les 45 étapes de la sonde de la revue, il y avait 17 défauts avant ; il n'y en a plus aucun.
- Tout passe : les types, le contrôle, la fabrication, le garde-fou, et les 22 fichiers du navigateur (609 tests).
- Le constat 2 n'est pas touché, comme demandé.
- **Migration : non.**

## Les commits

| Commit | Sujet |
|---|---|
| `062630b` | Constat 1 : la garde de fusion lit la variable |
| `254f4c7` | Constat 3 : une fiche quittée ne redessine rien |
| `9e824e3` | Constat 4 : Moi suit la taille de la fenêtre |
| `a6268a2` | Remarque 6 : la contre-épreuve des polices attend son défaut |
| `5d3d2e4` | Remarque 5 : une ligne de contre-épreuve introuvable se nomme |
| `795482d` | Remarque 9 : « ← Retour » après un agrandissement |

Neuf fichiers changent, tous dans `jeu/public` et `jeu/tests/navigateur`. Rien dans le serveur, rien dans la base.

## Ce qui a été corrigé

**Constat 1, la garde de fusion.**

- La contre-épreuve de la marge lit `--corps-marge` dans la page, au lieu d'attendre 12 px écrits en dur.
- Elle casse la marge avec deux autres valeurs :
  - 4 px de moins : deux défauts (la marge, et le dernier geste du Compte qui sort du corps) ;
  - 4 px de plus : un défaut (la marge seule).
- Puis elle pose la nouvelle valeur sur la variable : la fusion bien faite passe.
- Le commentaire au-dessus de `.corps`, dans `style.css`, donne les trois gestes de la fusion avec le lot A :
  1. garder `var(--corps-marge)` ;
  2. poser 8px dans `:root` ;
  3. prendre l'écart de 8 px entre les blocs (`gap: 8px`).
- Il dit aussi que le garde-fou voit une marge écrite en dur. Si la variable est oubliée à 12 px, il ne le voit pas : seuls les tests du lot A le voient.
- L'affirmation « le garde-fou le vérifie » est retirée.
- L'en-tête du garde-fou nomme cette vérification et sa contre-épreuve.

**Constat 3, la fiche quittée.**

- Dans `ouvrirFiche`, une fiche quittée pendant son chargement ne redessine plus rien à son arrivée : `if (memoire.fiche !== f) return;`, avant les deux lignes.
- Le test, en 375 × 667 :
  - une fiche lente (1,2 s) est quittée ;
  - la main est posée sur « Voir le texte » ;
  - à l'arrivée de la réponse, la main reste sur ce bouton, et l'écran n'est pas refait.
- La contre-épreuve du test de F visait une ligne qui a bougé. Elle suit la nouvelle.

**Constat 4, Moi et la fenêtre.**

- Moi écoute la taille de la fenêtre, comme la fiche et l'écran d'un proche.
- Quand la taille change, la page ouverte garde sa première ligne et se remesure, comme à son ouverture.
- Si l'écran est caché, il remet sa mesure au moment où il se remontre (`quandMesurable`).
- La main de VoiceOver revient où elle était : sur le sous-onglet, sur la ligne de l'historique, ou sur la première ligne de la page.
- La limite écrite en tête du module est retirée.
- Le test :
  - le portrait passe de 393 × 852 à 375 × 600, puis revient ;
  - à chaque taille, il ne défile pas, garde sa marge, et montre la même page qu'une ouverture neuve à cette taille ;
  - la main reste sur le sous-onglet.

**Remarque 5.**

- Avant d'ouvrir quoi que ce soit, le harnais vérifie chaque remplacement d'une contre-épreuve, dans l'ordre où ils s'appliquent.
- Si une ligne visée manque ou se trouve en double, l'erreur nomme le fichier, le texte cherché et le nombre de fois qu'il s'y trouve. Un fichier inexistant est nommé lui aussi.
- Avant, le test échouait 10 s plus tard sur « l'écran n'arrive pas ».
- Un test essaie quatre cas : une ligne changée d'une espace, une ligne présente plusieurs fois, un fichier qui n'existe pas, et deux remplacements de la même ligne.

**Remarque 6.** La contre-épreuve des polices attend maintenant le motif « px libres ».

**Remarque 9.**

- Sur l'écran d'un proche, quand la fenêtre change de hauteur, les pages déjà passées se remesurent aussi. C'est une seule ligne de code.
- Le test :
  - Hugo en page 2, en 375 × 667 ;
  - la fenêtre agrandie à 430 × 932, puis « ← Retour » ;
  - la page 1 est celle d'une ouverture neuve à cette taille (les huit paires), sans défiler, avec sa marge.

## Les vérifications, avec leurs chiffres

Toutes ont tourné sur `795482d`, le dernier commit.

| Vérification | Résultat |
|---|---|
| Types, `tsconfig.json` et `tsconfig.interface.json` | code 0 et code 0 |
| Contrôle | code 0, « Contrôle : OK » |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Suite du navigateur entière | 22 fichiers, 609 tests, 0 échec, 0 sauté |

- **Le détail des 22 fichiers** :
  - `sans-defilement` 260, `revelation` 31, `moi` 28, `entree` 25, `pages-web` 24, `cercle-vu` 22 ;
  - `moi-entier` 20, `curseurs` 20, `reglages` 20, `repondre` 20, `compte` 17, `ta-journee` 16 ;
  - `cercles` 15, `session-suivante` 14, `pages` 13, `deviner` 11, `demonstration` 4 ;
  - `porte-web` 37, `barre-onglets` 2, `natif` 2 ;
  - avec la base jetable : `bout-en-bout` 2 et `porte-web-serveur` 6.
- 605 tests au tour précédent, plus quatre nouveaux : deux dans `revelation`, un dans `moi-entier`, un dans `cercle-vu`.
- **La suite a tourné en trois passes**, chacune sous le délai d'une commande :
  - le garde-fou seul ;
  - onze fichiers ensemble (166 tests) ;
  - les dix derniers un par un (183 tests).

**La sonde des 45 étapes (constat 4).**

- Je l'ai reconstruite d'après la sortie de la sonde de la revue, gardée dans le dossier de travail commun : mêmes 15 tailles, même ordre, mêmes trois façons de changer la fenêtre, mêmes trois sous-onglets.
- Les trois façons :
  - l'écran visible ;
  - l'écran caché, puis remontré ;
  - l'écran caché et redessiné deux fois, puis remontré.
- Sur le code d'avant, elle retrouve exactement les 17 défauts de la revue, ligne pour ligne et au pixel près. Exemple : « Portrait 375x600 : 599 px pour 391 ».
- J'y ai ajouté deux critères :
  - la page garde sa marge de 24 px ;
  - la page montrée est celle d'une ouverture neuve à cette taille.
- La sonde reste hors de la branche.

| Critère, sur 45 étapes (45 pages lues) | Avant | Après |
|---|---|---|
| Le corps défile, ou une mesure reste en attente (le défaut de la revue) | 17 (17 défilent, 0 en attente) | 0 |
| La page ne garde pas sa marge de 24 px | 19 | 0 |
| La page montrée n'est pas celle d'une ouverture neuve | 26 | 0 |

## Les contre-épreuves

Chaque fois : le code cassé, le test qui échoue, puis le fichier remis à l'identique. Tous les fichiers sont remis : la copie est propre.

| Ce que j'ai cassé | Résultat |
|---|---|
| Constat 1 : la bonne fusion simulée (variable à 8 px, écart à 8 px) | la nouvelle contre-épreuve passe ; l'ancienne échoue (elle attendait 12, elle lit 8) |
| Constat 1 : 8 px en dur sur `.corps`, la variable à 12 | le garde-fou échoue, avec le message de la marge, aux quatre tailles du Compte ; la nouvelle contre-épreuve échoue dès son départ |
| Constat 1 : la variable oubliée à 12 (le code tel quel) | la contre-épreuve passe, comme le commentaire le dit : c'est aux tests du lot A de le voir |
| Constat 3 : la ligne retirée | le test échoue : la main a quitté le bouton, l'écran est refait |
| Constat 3, dans le test : le code d'avant (le redessin tardif) | la main tombe sur la page entière |
| Constat 4 : l'écoute de la fenêtre retirée | le test échoue : « passé à 375 × 600 : il ne défile pas (599 px pour 391) » |
| Constat 4, dans le test : le redessin de l'écoute retiré | la page faite pour 393 × 852 reste, et défile |
| Remarque 5 : la vérification du harnais retirée | le test échoue : « Missing expected rejection » |
| Remarque 5 : une ligne visée changée d'une espace dans le code | le test de la fenêtre échoue en moins de 2 s, en nommant le remplacement en cause |
| Remarque 6 : un autre motif attendu | le test échoue ; l'erreur réelle est « contre-épreuve, page 1 : -16 px libres (24 attendus) » |
| Remarque 9 : la ligne retirée | le test échoue : six paires et « Suivant › », au lieu des huit sans geste |
| Remarque 9, dans le test : les pages passées gardées telles quelles | l'ancienne page 1 revient |

## Ce qui n'a pas été fait

- **Le constat 2** (les deux écrans du lot A qui défilent après la fusion) : non touché, comme demandé. Sa cause sera cherchée à l'intégration.
- **La branche du lot A** n'a été ni ouverte ni touchée. La fusion n'a pas été rejouée.
- **Les remarques 7 et 8**, hors du brief.
- **Vu dans le code seulement, non corrigé.** Sur l'écran d'un proche, un changement de taille de la fenêtre fait perdre la main de VoiceOver. L'écoute redessine l'écran sans la garder.
  - La fiche la garde, et Moi aussi désormais.
  - C'est hors du brief, et c'est à confirmer par un test.
- **Moi, la main gardée sur une ligne de l'historique.** Si la fenêtre rétrécit et que cette ligne passe sur la page suivante, la main n'est posée nulle part. Ce cas est rare et n'est pas testé.
- **Ni WebKit, ni un vrai iPhone, ni VoiceOver en vrai** : tout est mesuré dans Chromium. Le texte agrandi n'est pas essayé.

## Écarts et ménage

- **Deux recherches ont dépassé ce que les interdits permettent. Je le signale.**
  - Une recherche de mots (« la taille de la fenêtre ») lancée sur tout `jeu/` a parcouru `jeu/textes/`. J'ai filtré ce dossier de la sortie : rien n'en a été lu ni montré. Les recherches suivantes ont nommé leurs dossiers un par un.
  - Une recherche du script de la sonde de la revue, lancée sur tout le dossier de travail commun :
    - elle a dépassé son délai, et l'outil l'a passée en arrière-plan ;
    - je l'ai arrêtée aussitôt ;
    - elle n'a rien affiché ;
    - elle a pu parcourir les dossiers d'autres agents, et je ne peux pas exclure qu'elle soit passée par un dossier nommé `a-ne-pas-ouvrir`.
- **La base jetable** a été montée avec les commandes du brief. Une seule différence : la sortie du démarrage a été écrite dans un fichier de son dossier, pour que la commande rende la main. Elle a servi aux deux fichiers qui la demandent. Elle est arrêtée, et son dossier est effacé.
- **Aucun autre processus détaché** n'a été lancé.
- **Un Chromium tourne encore** sur la machine. Il a été lancé par la suite `porte-web` d'un autre agent : je n'y ai pas touché.
- **La copie** est sur `795482d`, branche `lot-b-ecrans`, sans différence ; `jeu/node_modules` n'est pas suivi.
- Aucun dossier `a-ne-pas-ouvrir` ouvert de mon fait. Aucune recherche sous `docs/essai/`, sous `.claude/worktrees/`, ni sur `docs/` en entier.

## Migration : non

Rien ne change dans le serveur ni dans la base : seulement l'interface et ses tests.
