<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Direction artistique : les rangées des Réglages et le haut des écrans seuls

## 1. Réponse au brief

### Question 1 : les rangées sans écart. Oui, à une condition : l'espace se met dans la rangée

**Les trois réponses**
- **Sans écart : oui.** Les sept rangées se suivent, séparées par leur seul filet. Raison : dans ce système, une liste se sépare par un filet (`.listrow`, `.subtabs`, `.rouvrir`, tous en `1px solid var(--line)`), et un écart ajouté au filet sépare deux fois.
- **Filet du bas sur l'interrupteur : oui.** Raison : sans écart, plus rien ne sépare cette rangée de « Tes données », et les deux se fondraient.
- **Écart avant « Tout effacer » : non.** Raison : la maquette 5.7 le séparait déjà par un filet seul (`["rule"]`), et ce qu'il a de grave passe par ses mots et par l'écran de confirmation qui suit, pas par la couleur (D-012) ni par un vide. Le filet de « Signaler un problème », juste au-dessus, suffit.

**La condition.** Dans `main`, `.toggle` a `padding: 0`. Avec une deuxième ou une troisième ligne (ligne d'accord, ligne des 5 secondes, ligne de la carte refusée), le texte gris arrive à 3 à 5 px des filets. Dans une `.listrow` de deux lignes, comme celle du pseudo, il en est à environ 10 px. Avec les écarts, cela passait ; sans eux, la rangée paraît écrasée, et justement sur les lignes que le joueur doit lire.

**La règle exacte**
1. Un bloc regroupe les sept rangées, sans écart à l'intérieur (`gap: 0`).
   - Aucune classe n'existe pour ce bloc dans `style.css` : son nom revient à Front-end.
   - L'écart de `.corps` ne change pas entre « ← Moi », le titre, ce bloc et la ligne d'avis du bas : 10 px dans `main`, 8 ou 6 px avec le lot A. Il reste trois écarts au lieu de neuf.
2. `.listrow` ne change pas : `padding: 7px 0`, `border-bottom: 1px solid var(--line)`, 44 px au moins pour un bouton.
3. Dans le bloc, `.toggle` reçoit les mêmes valeurs : `padding: 7px 0` et `border-bottom: 1px solid var(--line)`. Elle garde `min-height: 44px`.
   - Avec `box-sizing: border-box`, une rangée d'une ligne reste à 44 px. Elle ne grandit qu'avec une deuxième ligne.
   - L'interrupteur reste centré en hauteur.
4. La phrase qui prend la place de l'interrupteur (refus de l'iPhone, refus et garde-fou de Chrome) est une rangée comme les autres : 7 px en haut et en bas, filet du bas, 44 px au moins, quelle que soit sa classe de texte.
5. Rien d'autre n'entre dans le bloc. Une ligne qui explique une rangée va dans cette rangée : c'est le point 3 d'UX pour la ligne des 5 secondes.
6. « Tout effacer » suit sans écart. Il garde sa forme (`.link`, 44 px) et n'a pas de filet sous lui, comme dans la maquette 5.7 et dans `main` (le commentaire de `jeu/public/ecrans/reglages.js`, lignes 446-447, le dit). Si la branche du lot 7 en a fait une `.listrow`, son filet du bas part.

**Ce que coûte cet espace à 360 × 640.** Ce sont des calculs faits sur les chiffres d'UX et du lot 7 ; rien n'est mesuré.

| État, pire contenu | Proposition d'UX (sans écart, sans espace dans la rangée) | Ma règle |
|---|---|---|
| Au repos, date d'arrêt | +24 | +24 |
| Refus dans l'onglet ou dans l'icône | +28 | +13 |
| Garde-fou | +28 | +13 |
| Accord jamais demandé | +7 | −8 |
| Ligne des 5 secondes | +8 | −7 |

- À 375 × 667, le minimum fixé par D-112, chaque état garde 30 px ou plus.
- À 360 × 640, deux états passagers dépassent d'environ 7 à 8 px, et seulement avec le contenu le plus long. La question d'exception qu'UX a préparée pour le porteur reste donc à poser, élargie à ces deux états. Son texte dit aujourd'hui « dans un seul cas ».
- **L'autre option, que j'écarte : une rangée sans espace intérieur.** Elle tient partout à 360 × 640 (+6 et +7, le filet compte 1 px). Mais le texte gris touche presque les filets sur le petit Android, celui du joueur qui doit lire ces lignes.

### Question 2 : le haut des écrans seuls. Oui, 6 %, au moins 12 px, sous 660 px de haut

**La réponse.** Oui : 6 % de la hauteur, 12 px au moins, sous 660 px de haut.
- Le seuil doit être exactement celui du resserrement du lot A, pour que les deux règles changent ensemble.
- Raison : un écran seul se reconnaît à l'espace au-dessus de son titre, pas à sa quantité. À 640 px de haut, 6 % font environ 38 px, encore trois fois les 12 px d'un écran ordinaire.
- Le minimum de 12 px ne joue que sous 200 px de haut : c'est une sécurité, pas un réglage.

**L'unité, à confirmer par Front-end.** Je recommande de compter les 6 % sur la hauteur la plus petite (`svh`, avec `vh` si le navigateur ne la connaît pas), et de faire de même pour les 12 % au-dessus du seuil.
- Raison : dans Chrome sur Android, `vh` se calcule comme si la barre d'adresse était cachée. Quand elle est visible, la valeur dépasse donc ce qu'on voit.
- Le harnais de test n'a pas de barre d'adresse : il ne voit pas cette différence.

**Ce que montre le dépôt principal (`jeu/public/style.css`)**
- **Ligne 68** : `.corps.seul { justify-content: flex-start; padding-top: 12vh; }`.
  - Ce sont 12 % de la hauteur de la fenêtre (`vh`), pas de `.corps`.
  - La règle remplace seulement la marge du haut de `.corps` (12 px, ligne 54). La marge du bas (12 px) et l'écart (10 px) restent.
  - La classe vient de `ecran({ seul: true })`, dans `jeu/public/composants.js`, ligne 92.
- **Rien d'autre dans la feuille ne lit cette valeur.** Aucun test de `jeu/tests/` ne cite `12vh` ni `.seul`.
- **Une seconde copie, indépendante, ligne 326** : `#secours { padding: max(12vh, env(safe-area-inset-top)) … }`.
  - C'est la vue de secours de `jeu/public/index.html`. Le commentaire de la ligne 67 la compte parmi les écrans seuls.
  - Elle n'a pas besoin de place : son texte est court.
  - Je recommande de lui appliquer la même règle, pour que les deux ne divergent pas, en gardant le `max()` avec la zone sûre.
- **Le dépôt principal n'a pas le resserrement du lot A.** `.corps` y est encore à 12 px de marge et 10 px d'écart (lignes 53-54).
  - Le dépôt ne dit donc rien de la copie du lot A.
  - Un seul fait utile : une règle posée sur `.corps` seul ne remplacerait pas la marge du haut de `.corps.seul`, dont le sélecteur est plus précis. C'est le sens de la déduction d'UX, à vérifier à la fusion.
- **Les écrans touchés dans le dépôt principal.** `seul: true` y est appelé 21 fois, dans `socle.js`, `compte.js`, `entree.js`, `deviner.js` et `reglages.js`.
  - Parmi eux : l'accueil, le réseau, la mise à jour, « Me déconnecter », « Tout effacer », la manche fermée (avec la barre des onglets).
  - « Quitter » n'est pas dans le dépôt principal : il est sur la branche du lot 7.
  - Tous ne font que gagner de la place. Sous 660 px de haut, le titre de l'accueil monte d'environ 38 px.

## 2. Décisions antérieures touchées

- **Maquettes (D-014)**
  - Écran 5.7 : la liste perd ses écarts, et l'interrupteur gagne un filet et 7 px d'espace en haut et en bas. « Tout effacer » garde sa séparation par un filet.
  - Écrans seuls : l'espace du haut est réduit sous 660 px de haut.
- **Aucune page ne défile (D-112)**
  - Tenue à 375 × 667 dans tous les états (calcul).
  - À 360 × 640, en dessous de ce minimum, deux états passagers dépassent. C'est une exception au sens du point 3, à présenter au porteur avec la question d'UX, élargie.
- **Proposition d'UX (son rapport, point 2)** : acceptée, avec une condition qui en réduit le gain dans deux états.
- **Tenue** : D-012 (aucune couleur ne marque « Tout effacer »).

## 3. Limites et doutes

- **Rien n'est mesuré.** Je n'ai lu ni la branche du lot 7 ni la copie du lot A. J'ignore comment est construite la rangée des cercles (117 px sur huit lignes).
- **L'iPhone SE, dans l'application.** La vue du jeu passe sous la barre d'état (`"contentInset": "never"`, dans `jeu/capacitor.config.json`), donc sa hauteur est de 667 px.
  - Un seuil « sous 660 px » ne la touche pas, contrairement à ce que dit la parenthèse d'UX, si le seuil du lot A est bien 660.
  - Aucune conséquence pour « Quitter » : il lui reste 15 px sur cet écran.
- **`vh` et `svh`** : leur comportement est à vérifier sur un vrai Chrome Android.
- **Une réserve, si l'équipe veut regagner ces 8 px sans retirer l'espace.** Le titre « Réglages » pourrait prendre la taille des titres d'onglet (1,3 rem au lieu de 1,75). C'est un changement visible de la maquette 5.7, à faire seulement après une mesure et avec un accord.
- **À tester avec de vraies personnes**, sur le téléphone du père, en plein jour :
  - voit-il où finit une rangée avec le seul filet, qui ne contraste qu'à environ 1,4 pour 1 sur le fond clair ?
  - lit-il sans effort la ligne grise sous l'interrupteur ?

Je n'ai modifié aucun fichier. J'ai lu :
- `.claude/agents/direction-artistique.md`
- D-112 dans `docs/decisions.md`
- `docs/etape-6/rapports/reglages-derniers-pixels-ux.md`
- `docs/etape-6/rapports/lot7-ecrans-phase4-construit.md`
- `jeu/public/style.css`
- dans `jeu/public/ecrans/reglages.js` et `jeu/public/composants.js`, les parties utiles
- la maquette 5.7 dans `docs/maquettes/maquettes.html`
- `jeu/capacitor.config.json`

J'ai aussi fait des recherches dans `jeu/public/ecrans/` et `jeu/tests/`.
