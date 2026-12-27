<!-- Rapport du constructeur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne datée et l'accueil, après revue : le rapport du constructeur

**Branche** `worktree-agent-a759a0c56ff079214`, **commit** `605f8b33`, au-dessus de `16983f80`. Rien n'est poussé ni fusionné. Migration : non, aucun fichier sous `jeu/src/base/migrations/` ne change. Aucun calcul ne change, et aucun mot montré au joueur.

Tous les contrôles demandés passent. Un point reste à trancher : sur l'écran révélé du défi d'entrée (1.6), la plus longue ligne réelle du lot tient en 375 × 667. Elle déborde encore de 17 px en 360 × 640 (Android) et de 132 px en 320 × 568.

## 1. Le pixel de 1.6 en 360 × 640

Dans le bloc `@media (max-height: 660px)` de `style.css`, j'ai ajouté `[data-ecran="entree_revele"] .corps { padding-bottom: 4px; }`, avec un commentaire.

`reseau-place` passe : 11 sur 11. Le pire cas déjà testé en Android 360 × 640 passe de −1 px à +3 px de place libre.

## 2. Le vrai pire cas de 1.6

**Ce que j'ai mesuré.** La ligne datée vient de `voteAffiche`. Les autres champs sont au pire cas du test : titre de 60 signes, trois lignes de 90, raisons de 110, nom d'auteur le plus long. La date est « 30 septembre 2025 », la plus longue possible. « Place libre » est l'espace sous le contenu, au-dessus de la marge du bas ; un chiffre négatif est un débordement, donc un écran qui défile.

**Un écart dans le brief.** D'après vous, la plus longue ligne réelle selon Contenu est « amendement adopté, navette, retiré ». Contenu lui donne 154 signes : c'est la forme « amendement adopté, sans étape, retiré », qui fait 153 signes au 9 octobre et 156 au 30 septembre. Avec la navette en plus, la ligne fait 192 à 195 signes : c'est la forme permise la plus longue. J'ai mesuré les deux, plus « amendement adopté, navette » (151 signes, la famille des 146 à 150 de Contenu).

**Le levier de la Direction artistique.** En 375 × 667, les formes longues débordaient : résolution et article retiré de 8 px, amendement retiré en navette de 28 px. J'ai donc ajouté `[data-ecran="entree_revele"]` à la liste du bloc `@media (max-height: 700px)`, avec un commentaire. Les chiffres ci-dessous sont mesurés après.

Place libre (en px), sur l'écran révélé du défi d'entrée :

| Forme | Signes | 375 × 667 | 360 × 640 | 320 × 568 |
|---|---|---|---|---|
| texte, navette, ligne d'avant la voie B (repère) | 51 | +49 | +23 | −92 |
| texte, navette (le pire cas du test) | 76 | +29 | +3 | −112 |
| amendement, navette | 151 | +10 | **−17** | −132 |
| **amendement, sans étape, retiré** (la plus longue réelle) | 156 | **+10** | **−17** | **−132** |
| article, navette, retiré | 170 | +10 | −17 | −132 |
| résolution | 132 | +10 | −17 | −132 |
| **amendement, navette, retiré** (la plus longue permise) | 195 | **−10** | **−36** | **−152** |

- **Le bouton reste visible partout** : le vérificateur commun des écrans ne relève aucun défaut. Seul le haut défile.
- **En 375 × 667** :
  - la plus longue ligne réelle tient (+10 px) ; elle entre dans le test (point 5) ;
  - la forme permise la plus longue déborde de 10 px. Elle n'est pas dans le test.
- **En 360 × 640** :
  - la plus longue ligne réelle déborde de 17 px, et ne tient donc pas partout, comme vous le demandiez ;
  - le second levier de la Direction artistique (le filet, 4 px) ne suffirait pas ;
  - il faut une coupe d'UX, ou une exception présentée au porteur.
- **En 320 × 568** :
  - tout déborde, même la ligne d'avant la voie B (−92 px) ; ce n'était jamais mesuré ;
  - la voie B y ajoute 20 px pour la forme courte, et 40 px pour la plus longue réelle ;
  - cette taille est sous le plancher de D-112, où défiler est permis si le bouton reste visible ; il l'est.
- **Une précision à demander à Contenu.** Ses chiffres couvrent les 34 textes du lot. 1.6 ne montre que les trois textes d'entrée. Si aucun d'eux n'est un amendement retiré, le cas réel de 1.6 est plus court. Je n'ai pas ouvert le lot.

## 3. L'accueil

- **La règle.** `[data-ecran="accueil"] .corps > .p + .p { text-wrap: pretty; }`, sans media query, avec un commentaire. Elle ne touche que le texte : ni la promesse, ni la ligne d'avis. Aucun mot ne change.
- **Le test de N1** (`compte.test.ts`) tourne maintenant en 375 × 667, 360 × 640 et 320 × 568, avis vide puis rempli. Il vérifie que le haut ne défile pas. Il ne mesure plus le bas, collé à l'écran : il vérifie que le dernier élément du haut, la ligne d'avis, se voit en entier (constat 6 de la revue).
- **La dernière ligne** (Chromium), relevée dans le journal du test sans être figée, car WebKit peut couper autrement :
  - 375 × 667 : 4 lignes, la dernière « dit quoi. » (avant la règle : « quoi. » seul) ;
  - 360 × 640 : 4 lignes, « qui avait dit quoi. » ;
  - 320 × 568 : 4 lignes, « découvre qui avait dit quoi. ».

## 4. Les mineurs de la revue

- **Le test de C7, durci** (`phrases-sans-base.test.ts`) :
  - le refus doit venir de C7 (`r.controle === 'C7'`) ;
  - contrôle positif : le lot intact passe les contrôles et va jusqu'à la base, une fausse base qui échoue dès qu'on la touche.
- **Les commentaires périmés** : `phrases.ts:12` et `contrat.ts:119` citent la nouvelle ligne.
- **`avis-du-cercle`** : `MOYEN` est maintenant un amendement adopté, une forme que C9 permet. Son commentaire est chiffré : 150 signes, 23 de moins que l'ancien `LONG` (173), 48 de moins que `LONG` aujourd'hui (198). Le soir « mixte » garde 122,8 et 84,7 px, et le pire cas 86, 65 et 86 px : rien ne déborde.

## 5. Les tests changés

- `reseau-place.test.ts` : la donnée du défi prend la ligne en paramètre ; la forme courte reste la valeur par défaut, et le test existant ne change pas. Un test nouveau vérifie 1.6 en 375 × 667 avec les deux plus longues lignes réelles (156 et 151 signes) : la ligne s'affiche, rien ne défile, aucun défaut, aucune erreur.
- `compte.test.ts` : le test de N1 (point 3).
- `phrases-sans-base.test.ts` et `avis-du-cercle.test.ts` : point 4.

Aucune assertion retirée.

## 6. Les contrôles (sur `605f8b33`)

- Types et `npm run -s controle` : code 0, « Contrôle : OK ».
- Tests sans base, règles et interface : 501 sur 501.
- Navigateur (Chromium) :

| Fichier | Résultat |
|---|---|
| `entree` | 110 sur 110 |
| `porte-web` | 70 sur 70 |
| `reseau-place` | 11 sur 11 |
| `compte` | 21 sur 21 |
| `avis-du-cercle` | 16 sur 17, 1 sauté (les captures) |
| `revelation` | 12 sur 12 |
| `dimanche-soir` | 51 sur 51 |
| `defi-arrete` | 16 sur 16 |
| `defi-arrete-lien` | 51 sur 51 |

Le test de la légende de la capture 1 échoue toujours, tant que la fiche dans `docs/` n'a pas sa nouvelle ligne.

## Limites

- **Chromium seulement.** Je n'ai pas WebKit : les coupes de l'accueil et les pixels de 1.6 sont à revoir sur l'iPhone. Que WebKit applique `text-wrap: pretty` (iOS 26, de mémoire chez la Direction artistique) n'est pas vérifié.
- **Ce qui reste ouvert sur 1.6** : 360 × 640 pour les lignes longues (−17 px), 320 × 568 pour toutes, et la forme permise la plus longue en 375 × 667 (−10 px). C'est à décider entre UX, la Direction artistique et le porteur.
- **Le 360 × 640 de l'accueil** est mesuré dans l'application, pas dans la page web de Chrome, qui a moins de hauteur à cause de la barre d'adresse.
- **Les tests avec base n'ont pas tourné** (PostgreSQL non lancé) : `socle/revelation.test.ts`, `textes.test.ts`, `taille-fixe.test.ts`, `porte-web-eteinte.test.ts`, `attente.test.ts`, `planificateur.test.ts`.
- **Mesures dans le scratchpad** : `(scratchpad) construire-assemblee-mesure-16-b.txt` (1.6) et `(scratchpad) construire-assemblee-mesure-accueil.txt` (l'accueil, avant la règle).
