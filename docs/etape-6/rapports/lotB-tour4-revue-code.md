<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot B, quatrième tour : la revue de code

Relu : `c2412f7..795482d`, six commits, branche `lot-b-ecrans`.

## Verdict : OK avec corrections

Les constats 1, 3 et 4 et les remarques 5, 6 et 9 sont corrigés, et chaque test mord. Aucune régression : rien ne défile, aucune mesure ne reste en attente. Deux choses restent à corriger, toutes deux sur la fenêtre qui change de taille :

- la main de VoiceOver se perd encore dans plusieurs cas, sur Moi comme sur l'écran d'un proche ;
- Moi garde une page trop courte quand la fenêtre a grandi pendant qu'un autre écran le recouvrait.

## Les vérifications, avec leurs chiffres

Tout a tourné sur `795482d`, dans la copie.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0 (« Contrôle : OK ») |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Suite du navigateur entière | 22 fichiers, 609 tests, 0 échec, 0 sauté |

Le détail des 22 fichiers est celui de l'auteur, fichier par fichier :

- `sans-defilement` 260, `revelation` 31, `moi` 28, `entree` 25, `pages-web` 24, `cercle-vu` 22 ;
- `moi-entier` 20, `curseurs` 20, `reglages` 20, `repondre` 20, `compte` 17, `ta-journee` 16 ;
- `cercles` 15, `session-suivante` 14, `pages` 13, `deviner` 11, `demonstration` 4 ;
- `porte-web` 37, `barre-onglets` 2, `natif` 2 ;
- avec la base jetable : `bout-en-bout` 2 et `porte-web-serveur` 6.

**Mes mesures, hors de la suite.** Trois sondes écrites pour cette revue, gardées hors de la copie.

| Sonde | Résultat |
|---|---|
| Moi, la fenêtre changée 15 fois sur chacun des trois sous-onglets (visible, cachée, cachée et redessinée deux fois) | 45 étapes, 3 défauts, tous hors de la règle (voir dessous) |
| Moi, la main posée à onze endroits, puis la fenêtre réduite | 5 gardées, 6 perdues (constat 1) |
| L'écran d'un proche, la main posée à cinq endroits, fenêtre agrandie puis réduite | titre gardé ; première ligne de la page 2 et « Suivant › » perdus (constat 1) |
| La fiche lente, quittée puis rouverte | aucun redessin manquant (point 4) |

- Les 3 défauts du balayage sont tous à la taille 600 × 400. Elle est plus basse que 375 × 667 : D-112 ne la couvre pas.
- Aux 14 autres tailles, sur les trois sous-onglets : rien ne défile, la marge de 24 px tient, la page est celle d'une ouverture neuve, et aucune mesure ne reste en attente.

## Les contre-épreuves

Chaque fois : le code cassé, le fichier de tests lancé, le fichier remis à l'identique.

| Ce que j'ai cassé | Résultat |
|---|---|
| Constat 3 : la ligne de garde retirée de la fiche | `revelation` 1 échec sur 31 (« la main reste sur le bouton, l'écran n'est pas refait ») |
| Constat 4 : l'écoute de Moi rendue sans effet | `moi-entier` 1 échec sur 20 (« 599 px pour 391 ») |
| Constat 4 : la main non gardée avant le redessin | `moi-entier` 1 échec (« la main de VoiceOver reste sur le sous-onglet ») |
| Remarque 9 : l'effet de la ligne annulé, sans toucher à la ligne | `cercle-vu` 1 échec sur 22 (« Suivant › » au lieu de la page d'une ouverture neuve) |
| Remarque 5 : la vérification retirée du harnais | `revelation` 1 échec (le test du harnais) |
| Remarque 6 : un autre motif attendu dans le test | `revelation` 2 échecs ; l'erreur réelle est bien « −8 px libres » et « −16 px libres » |
| Constat 1 : 8 px en dur, la variable à 12 | la contre-épreuve de la marge échoue, et la scène du Compte aux quatre tailles, avec le message de la marge |
| Constat 1 : la bonne fusion (variable à 8 px, écart à 8 px) | la contre-épreuve de la marge passe |

## Les cinq points

**1. Les constats 1, 3 et 4, les remarques 5, 6 et 9 : corrigés, et chaque test mord.**

- **Constat 1.** La contre-épreuve lit la variable et casse avec deux autres valeurs. Le commentaire donne les trois gestes et dit ce que le garde-fou ne voit pas.
- **Constat 3.** Une ligne, à la bonne place.
- **Constat 4.** Corrigé pour le défilement et la mise en pages. La main n'est gardée qu'en partie (constat 1).
- **Remarque 5.** L'erreur nomme le fichier, le texte et le nombre de fois.
- **Remarque 6.** Le motif « px libres » est exigé.
- **Remarque 9.** Corrigée.
- **Une limite du test du constat 4.** Il ne vérifie la main que sur le sous-onglet. Les deux autres branches (la ligne de l'historique, la première ligne de la page) n'ont pas de test ; elles marchent dans ma sonde.

**2. Moi suit la fenêtre : aucune régression sur trois des quatre pistes.**

- **Une mesure en attente : aucune.** Zéro après chaque étape, écran caché ou non.
- **Une page qui saute : non.**
  - La page garde sa première ligne. En page 2 de l'historique, la fenêtre réduite, la première ligne reste la même.
  - « ← Retour » puis « Plus anciennes › » ne perdent aucune ligne.
  - Seule la main saute : posée sur la troisième ligne des titres ou du portrait, elle repart sur la première (remarque 3).
- **La main de VoiceOver : perdue dans six cas sur onze** (constat 1).
- **L'écouteur après Moi : il reste, sans effet.**
  - Il est posé une fois et jamais retiré, comme sur la fiche et l'écran d'un proche.
  - Hors de Moi, la fenêtre changée ne redessine rien et ne laisse aucune mesure.
  - Mais il ne note rien non plus : c'est la cause du constat 2.

**3. L'écran d'un proche perd la main : confirmé, en partie.**

- Sur le titre : la main est gardée. C'est l'application qui la rend, pas l'écran.
- Sur la première ligne de la page 2 : perdue, en agrandissant comme en réduisant.
- Sur « Suivant › » : perdue aussi.
- La cause : l'écoute redessine sans noter où est la main. La mesure qui suit la cherche trop tard, l'écran d'avant étant déjà remplacé.
- **Correction proposée, essayée dans la sonde.** Dans l'écoute de `ecrans/cercles.js`, juste avant le redessin :
  - si la main est dans l'écran et qu'aucune demande n'attend, noter « ligne » quand elle est sur la première ligne, « titre » sinon ;
  - c'est la règle que `tenirDansLEcran` applique déjà ; le mieux est une seule fonction pour les deux endroits.
- Résultat de l'essai : la première ligne de la page 2 garde la main, aux deux tailles. « Suivant › » tenu envoie la main au titre.
- Un test est à ajouter, avec sa contre-épreuve.

**4. La fiche quittée : aucun cas où elle devrait se redessiner et ne le fait plus.**

Trois cas joués depuis l'historique, la première réponse à 1,2 s, la seconde à 2 s :

- **La même fiche rouverte avant la réponse.** La première réponse est ignorée et ne refait pas l'écran. La seconde dessine la fiche, la main sur son titre. Deux demandes partent.
- **Une autre fiche ouverte avant la réponse.** Même résultat.
- **Quittée, sans rien rouvrir.** L'écran n'est pas refait, et la main reste sur la ligne touchée.

Chaque ouverture crée sa propre fiche en mémoire : la garde ne peut pas confondre l'ancienne et la nouvelle.

**5. Ce que l'auteur n'a pas vu** : le constat 2, et l'étendue du constat 1.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. La fenêtre changée fait encore perdre la main de VoiceOver, sur Moi et sur l'écran d'un proche**

`public/ecrans/moi.js` (`garderLaMain`, `poserLaMain`) ; `public/ecrans/cercles.js` (`suivreLaFenetre`).

- **Sur Moi, la main est gardée** sur : le sous-onglet ouvert, une ligne de l'historique qui reste sur la page, le titre.
- **Sur Moi, la main est perdue** sur :
  - « Plus anciennes › » et « ← Retour » ;
  - un sous-onglet non ouvert ;
  - le bouton des Réglages ;
  - l'onglet du bas ;
  - une ligne de l'historique passée sur la page suivante (signalé par l'auteur).
- **Sur l'écran d'un proche** : voir le point 3.
- **Correction pour Moi.** `garderLaMain` note aussi le geste de page tenu, pour le retrouver après le redessin. Dans `poserLaMain`, une cible introuvable se rabat sur la première ligne de la page.
- **Correction pour l'écran d'un proche** : celle du point 3.
- Chaque branche a son test.

**2. Moi garde une page trop courte quand la fenêtre a grandi sous un autre écran**

`public/ecrans/moi.js`, l'écoute de la fenêtre.

- Le cas : l'historique en 375 × 600, une fiche ouverte, la fenêtre passée à 393 × 852, puis « ← Retour ».
- Moi montre 4 lignes et 291 px vides. Une ouverture neuve en montre 8.
- Dans l'autre sens (la fenêtre réduite sous la fiche), la page se corrige seule : 4 lignes, comme une ouverture neuve.
- Rien ne défile : D-112 est tenue. C'est la promesse du tour (« la page d'une ouverture neuve ») qui ne l'est pas.
- La cause : l'écoute ne fait rien quand Moi n'est pas l'écran montré. Les Réglages passent par la même ligne de code ; je ne les ai pas mesurés.
- **Correction.** Dans l'écoute, remettre à mesurer les trois sous-onglets avant de vérifier quel écran est montré. Ne redessiner que si c'est Moi.

### Remarques

**3.** Sur Mes titres et le portrait, la main posée sur la troisième ligne repart sur la première quand la fenêtre change. VoiceOver relit alors le début de la page. Noter le rang de la ligne suffirait.

**4.** Un événement de fenêtre sans changement de taille refait l'écran de Moi. C'est sans effet visible, mais la main posée sur un geste de page y passe aussi. Comparer la largeur et la hauteur avant de redessiner l'éviterait, sur les trois écoutes.

**5.** Trois modules portent maintenant la même écoute de la fenêtre, écrite trois fois. Une seule, dans les composants communs, éviterait qu'elles divergent, comme elles divergent déjà sur la main.

**6.** Le harnais vérifie les remplacements avec sa propre lecture du fichier, à côté de celle qui le sert. Les deux s'accordent aujourd'hui ; rien ne le garantit demain.

## Ce qui n'a pas été vérifié

- WebKit, un vrai iPhone, VoiceOver réel : tout est mesuré dans Chromium.
- Le texte agrandi.
- La fusion avec le lot A n'a pas été rejouée. Seule la ligne de `.corps` a été simulée : 8 px en dur, puis la variable et l'écart à 8 px. La branche du lot A n'a pas été ouverte.
- Le constat 2 de la revue précédente (deux écrans du lot A qui défilent après la fusion) : hors de ce tour.
- Les Réglages ouverts pendant que la fenêtre change : lu dans le code seulement.
- Les corrections proposées pour Moi : non essayées. Celle de l'écran d'un proche l'a été, dans la sonde seulement.
- La fenêtre changée pendant le chargement d'une liste de Moi : lu dans le code seulement.

## Ménage

- La copie est sur `795482d`, branche `lot-b-ecrans`, sans différence. Rien de commité, rien de poussé.
- La base jetable a été montée avec les commandes du brief. Une seule différence : la sortie des deux commandes est allée dans un fichier de son dossier. Elle est arrêtée, et son dossier effacé.
- Les sondes sont restées dans mon dossier de travail, hors de la copie.
- Aucun processus détaché. Des Chromium tournent sur la machine : ils viennent d'être lancés par d'autres agents, je n'y ai pas touché.
- Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/`, sous `docs/essai/`, sous `.claude/worktrees/`, ni sur `docs/` en entier.

## Migration : non
