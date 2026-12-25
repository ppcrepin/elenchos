<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Trois valeurs pour la version iPhone : l'avis de la Direction artistique

## 1. Le voile en mode sombre : du noir à 60 %

À coller juste après la ligne 385 de `jeu/public/style.css` (`.voile { … }`). C'est le même montage que `.curseur`, lignes 259 à 261 :

```css
/* En sombre et le soir, la feuille a la couleur du fond (#1C1612) : un voile de cette couleur ne pouvait pas la
   détacher, à aucune opacité. Du noir, celui de l'ombre en sombre (--shadow), à 60 % : le fond sous le voile devient
   #0B0907 (UX, fermer-colle-ux.md, partie 2 ; D-140 point 6 ; Direction artistique, 25 décembre). */
@media (prefers-color-scheme: dark) { .voile { background: rgba(0, 0, 0, 0.6); } }
:root[data-palette="soir"] .voile { background: rgba(0, 0, 0, 0.6); }
```

- **La raison.** Un voile de la couleur de la feuille ne peut jamais être plus foncé qu'elle. Il faut donc du noir. À 60 %, on obtient les deux tiers de l'écart que donnerait un noir plein, et la carte reste reconnaissable dessous.
- **Le contraste face à la feuille** (#1C1612 contre #0B0907) :
  - 1,11:1 avec la formule WCAG, contre 1,00:1 aujourd'hui ;
  - en lumière brute, la feuille renvoie 3,1 fois plus de lumière que le voile ;
  - le plafond, avec un noir plein, est de 1,17:1. On ne peut pas aller plus loin.
- **La carte sous le voile.** « ← Retour au texte » passe de 5,4:1 à 3,1:1. On la reconnaît encore, mais elle ne se lit plus comme active. En clair, ce même lien est à 5,1:1 : en sombre, la carte doit reculer davantage, puisque le bord de la feuille se voit à peine.
- **Écartés :**
  - 45 % de noir : 1,08:1, deux fois moins de lumière brute que la feuille, c'est trop faible ;
  - 70 % et plus : le bord ne gagne presque rien (1,12:1), et le titre coupé de la carte s'éteint.
- **La capture en 375 × 667 sombre** le montre bien. Le titre « Avant ta première réponse » y est tranché par une feuille dont le bord ne se voit pas, et cela ressemble à un défaut d'affichage. Avec ce voile, le titre s'assombrit à 40 % et la feuille commence nettement plus claire que lui.
- **Le clair ne change pas** : `rgba(28, 22, 18, 0.45)`.
- **L'AA ne s'applique pas à ce bord.** On ferme la feuille par « Fermer », à 15:1. Un bord à 3:1 est de toute façon hors d'atteinte en sombre.

## 2. La hauteur du fondu de suite : 24 px confirmés, écrits `1.5rem`

Dans la règle du fondu, à la place de `24px`, que la hauteur soit écrite comme hauteur de l'élément ou comme point du dégradé :

```css
height: 1.5rem; /* 24 px au texte par défaut : la hauteur d'une ligne (16 px × 1,45 = 23,2 px), à toute taille */
```

- **La raison.** Un fondu de la hauteur d'une ligne voile la dernière ligne en dégradé, sans jamais en cacher une entière. En `rem`, il garde cette hauteur quand le texte grandit, comme la pastille de la croix.
- **Ce que montrent les captures.** En 320 × 568, au repos, la dernière ligne est voilée d'environ 17 % en haut des lettres à environ 75 % au soulignement. Elle se lit comme une ligne qui s'efface, et non comme une ligne grisée. Au bout du défilement, le fondu part et « Mentions légales » est entière.
- **Pourquoi pas 24 px fixes.** Avec le texte à 32 px, la ligne fait 46 px. Un fondu de 24 px n'en couvrirait que le bas, et la ligne aurait l'air coupée. Avec `1.5rem`, le fondu fait 48 px, soit environ 10 % de la zone visible.

## 3. La boîte de la croix : choix confirmé

À la ligne 98, à la place de `width: 44px; height: 44px;` :

```css
width: max(44px, 1.4rem); height: max(44px, 1.4rem);
```

- **La raison.** Une cible doit contenir son dessin. Ici, 1,4 rem est la taille de la croix, avec un interligne de 1.
  - Au texte par défaut, la boîte reste à 44 × 44 : rien ne change.
  - Avec le texte à 32 px, elle passe à 44,8 × 44,8.
- **Pourquoi carrée.** La pastille et la croix restent sur le même centre, et la zone à toucher reste symétrique.
- **Si l'auteur a écrit autrement.** S'il a mis `min-width` et `min-height` à 44 px, la boîte fait 44 × 44,8 à 32 px. C'est juste aussi, et la différence ne se voit pas. Je préfère la forme carrée, qui dit son intention en une ligne.
- **Rien d'autre à ajouter.** Le trait de la croix fait environ la moitié de sa boîte de dessin : il reste de l'air autour, même à 32 px.

## Décisions antérieures touchées

- **D-140 point 6 : appliqué.** Ce point confie le voile et la hauteur du fondu à la Direction artistique. Les deux extensions qui suivent vont au-delà de sa lettre. À dire à Cohérence :
  - **Le soir.** D-140 dit « en sombre ». La palette du soir a les mêmes valeurs et le même défaut : la seconde ligne du code l'y étend.
  - **Toutes les feuilles.** `.voile` sert à toutes les feuilles (2.2 « Devine aussi pourquoi », « Relire », les Réglages, Ta journée), et pas seulement à « Qui, durée, droits ». Je le recommande partout : c'est le même défaut, et une seule feuille différente casserait le système.
- **D-014 (les maquettes).** Ma recherche dans `docs/maquettes/` n'a trouvé aucune feuille du soir avec son voile. C'est une hypothèse : si une maquette du soir en montre une, son voile change.
- **L'en-tête de `style.css`** (« aucune couleur nouvelle »). Le noir est déjà celui de l'ombre en sombre (`--shadow`). Seule l'opacité de 0,6 est nouvelle.
- Le fondu et la croix ne touchent aucune décision.

## Limites

- **Rien n'est rendu par moi.** Les contrastes sont calculés avec la formule WCAG, pas mesurés à l'écran. Je n'ai pas vu le code de la branche `iphone-1`, qui n'est pas dans ce dépôt : je ne connais ni le sélecteur du fondu, ni la forme écrite pour la croix. Aucun test de `jeu/tests/` ne vérifie la couleur du voile : rien à mettre à jour de ce côté.
- **Les écrans LCD.** Sur l'iPhone SE de 2016 et les autres écrans LCD, les noirs proches se confondent davantage que sur un écran OLED. Le bord à 1,11:1 peut y rester faible, surtout avec la luminosité basse. À regarder sur le simulateur et sur un vrai SE. Si le bord ne se voit toujours pas, il ne reste qu'un levier : un filet de 1 px en `--line` le long du haut arrondi de la feuille, en sombre. Cela changerait le dessin des maquettes : c'est à UX et à Cohérence, et je ne le propose pas maintenant.
- **Le fondu sous iOS 15.** Sur les anciens moteurs WebKit, un dégradé qui part de `transparent` peut laisser une bande grise au milieu en clair. Je ne suis pas sûr du comportement d'iOS 15. Le fond de `.corps` utilise déjà ce montage : s'il n'y a pas de bande grise là, il n'y en aura pas ici. Si elle paraît, il faut partir de la couleur de la feuille à 0 % : `rgba(242, 238, 232, 0)` en clair, `rgba(28, 22, 18, 0)` en sombre et le soir.
- **« Augmenter le contraste ».** Le fondu baisse le contraste de la dernière ligne. Le curseur a déjà un réglage pour ce mode : à voir avec UX si le fondu en a besoin d'un.
- **Mes lectures.** Faute de temps, je n'ai lu en entier ni `decisions.md`, ni `projet.md`, ni `produit.md`, ni `vision.md`. J'ai lu D-112 et ses deux précisions, D-140, les deux avis, le rapport de l'auteur, les captures et `style.css`.
- **À tester avec de vraies personnes.** Deux questions à ajouter au test de 3 à 5 personnes proposé par UX, sur un SE de 2016, en sombre :
  - une fois la feuille ouverte, comprennent-elles qu'elle est posée sur la carte, et que « Fermer » y ramène ?
  - la dernière ligne voilée se lit-elle comme « la suite est en dessous », ou comme une ligne grisée, donc inactive ?

Fichiers lus : `docs/etape-6/rapports/iphone1-finitions-construit.md`, `docs/etape-6/rapports/fermer-colle-ux.md`, `docs/etape-6/rapports/qdd-360x640-resserrement-da.md`, `jeu/public/style.css`, `docs/decisions.md` (D-112, D-140), et les captures de `(scratchpad de la session)/iphone1-captures/` (320 × 568 clair et sombre, 375 × 667 sombre, un écran du dimanche).
