<!-- Direction artistique, 2 janvier 2027 : les cartes à deux axes, deux tours (D-209), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Je n'ai touché à aucun autre fichier du dépôt, et je n'ai rien commité. `git status` ne montre que le nouveau dossier.

**Fichiers**
- Les écrans, dans docs/maquettes/carte-des-valeurs/ : carte.html, losange.html, deux-regles.html, trois-regles.html, carte-avec-un-proche.html.
- Les images, dans docs/maquettes/carte-des-valeurs/png/ : 1-carte.png, 2-losange.png, 3-deux-regles.png, 4-trois-regles.png, 5-carte-avec-un-proche.png. Chacune fait 750 × 1626 px : le titre, l'écran de 375 × 667, la légende en 16 px CSS.
- Les scripts, lancés au premier plan avec `node` : (scratchpad) da-carte-generer.js et (scratchpad) da-carte-rendu.js. Les écrans seuls, sans titre ni légende, sont aussi dans le scratchpad (da-carte-ecran-*.png), pas dans le dépôt.

**Ce qui tient pour les cinq**
- Chaque écran est sur le gabarit du portrait actuel, page suivante : Moi, les sous-onglets, « mots provisoires » en petit à droite du titre, « ← Retour », les onglets.
- Les données sont d'une seule teinte, le caramel. Il n'y a aucun chiffre, aucun tempérament, aucun nom de coin, aucune zone, aucun repère de parti.
- Le centre est marqué par un petit repère au milieu de chaque côté et une petite croix. J'ai écarté deux traits d'un bord à l'autre : ils auraient découpé la carte en quatre cases, donc en quatre « coins » à nommer.
- Contrastes : le caramel sur la carte est à 5,64 pour 1 ; les mots en étain sur le fond sont à 5,34 pour 1.
- J'ai regardé chaque PNG avec l'outil Read et corrigé ce qui débordait.

**Écran par écran** (aucun ne défile ; la mesure de débordement donne 0 partout ; chaque légende tient sur deux lignes)
1. **La carte à deux axes.** Elle tient, avec environ 8 px de marge : c'est l'écran le plus serré. Le nuage est étroit en largeur, car l'économie est nette, et haut, car la société est floue.
   Légende : « Vous, en nuage, sur deux axes. Défaut : chaque axe fond deux ou trois valeurs en une seule place. »
2. **Le losange à deux libertés.** Il tient. Dessiné honnêtement : le nuage est à droite, à mi-hauteur, étiré le long de l'axe de la liberté de la personne.
   Légende : « Deux libertés. Défaut : haut en liberté économique, vous y êtes plus bas en l'autre, à cause de la sécurité. »
3. **Deux règles.** Il tient, avec beaucoup de place libre. C'est la grammaire du curseur actuel, en plus large.
   Légende : « Un curseur par axe, sans carte. Défaut : il ressemble à l'écran actuel, en deux lignes au lieu de huit. »
4. **Trois règles.** Il tient.
   Légende : « Les mêmes, avec l'ouverture. Défaut : la troisième, encore floue au milieu, ne dit presque rien de vous. »
5. **La carte avec un proche.** Il tient, comme la carte 1. Votre nuage est plein ; celui de Hugo est un contour fin, de la même teinte. Hugo est placé en proche ordinaire, un peu vers le privé, sans recouvrir votre nuage ni s'en éloigner beaucoup. La clé dit : « toi · Hugo, d'après ses réponses déjà révélées ». Il n'y a ni distance, ni chiffre, ni trait entre vous.
   Légende : « Votre nuage plein, celui d'Hugo en contour. Défaut : l'écart entre vous se voit, même sans chiffre ni trait. »

**Ce que je n'ai pas pu faire, et mes choix à valider**
- **Les mots de l'économie ne tiennent pas sur les côtés de la carte.** Trois mots par bout, c'est trop large pour un écran de 375. Ils sont sous la carte, chacun avec une flèche vers son côté.
- **Le losange a ses mots à l'horizontale**, avec des flèches le long des côtés. Le diagramme d'origine les écrit penchés, ce qui se lit mal sur un téléphone.
- **Le troisième axe s'appelle « L'ouverture », comme son bout de droite.** J'ai gardé le mot du brief ; Contenu et UX doivent le changer.
- **La sécurité est en haut de la carte.** J'ai suivi une règle : le premier mot de chaque tension, à gauche dans le portrait actuel, va à gauche ou en haut. Ce haut et ce bas ont un sens : les cartes politiques connues mettent l'autorité en haut. C'est à trancher.
- **Un second défaut du losange n'a pas tenu dans les deux lignes.** Il a été créé par un libertarien, et l'autre bout de chaque axe n'y a pas de nom : préférer la sécurité s'y lit « moins de liberté ». C'est à dire au porteur dans le message.
- **Le retour.** J'ai écrit « ← Retour », le mot du jeu aujourd'hui, et non « ‹ Retour » comme l'écrivait le brief.
- **Les flèches sont dessinées.** La police du jeu n'en a pas : « ← Retour » utilise celle du système.
- **Pas fait** : la façon de choisir le proche montré sur la carte ; le thème sombre ; un essai sur un vrai iPhone.
- **Pas relu** par UX, Cohérence ni le Vérificateur.

**Décisions touchées** : aucune n'est modifiée. La carte approche la ligne rouge « le jeu ne rapproche personne d'un parti », car une place sur une carte se lit comme celle d'un parti. La carte avec un proche approche celle qui interdit de mettre un désaccord en scène. Les deux sont à dire au porteur, comme le demande la décision sur l'étude de la carte.

**Mon classement** : 1 (la carte), puis 3 (deux règles), 4 (trois règles), 5 (avec un proche), 2 (le losange). La carte répond le plus directement à sa demande, se situer comme les partis. Les règles sont plus sûres, mais ne donnent pas de place. Le proche rend l'écart visible. Le losange donne un mot de camp à la sécurité.

---

<!-- Second tour : cartes reprises, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Les quatre images tiennent d'un bloc en 375 × 667, et chaque légende tient sur deux lignes. Je les ai toutes regardées moi-même avec l'outil Read. Rien n'est commité, et seul le dossier `docs/maquettes/carte-des-valeurs/` a changé. `git status` y montre des effacements et des modifications : votre commit de la première version était passé entre-temps.

**Ce qui est fait, lettre par lettre**

- **A. Quatre images seulement.** Le dossier `png/` ne contient plus que `1-carte.png`, `2-deux-regles.png`, `3-losange.png` et `4-devinette.png`, chacune de 750 × 1626 px. Restent quatre pages : `carte.html`, `deux-regles.html`, `losange.html` et la nouvelle `devinette.html`. J'ai effacé `trois-regles.html`, `carte-avec-un-proche.html`, `4-trois-regles.png` et `5-carte-avec-un-proche.png`, ainsi que les deux images aux anciens numéros.

- **B. La place dans Moi.**
  - Les sous-onglets sont « Portrait · Deux axes · Titres · Historique », avec « Deux axes » sélectionné. Ils finissent à 258 px sur 359.
  - « ← Retour » a disparu.
  - Le titre est « En deux axes », avec « mots provisoires » en petit à droite. Le sous-titre, en petit : « Chacun résume plusieurs de tes curseurs. »
  - « Ta carte » n'apparaît plus nulle part.

- **C. Les mots provisoires.**
  - Économie : « l'État » et « le privé ». Ils tiennent dehors, au milieu des côtés, parce que le carré fait 250 px.
  - Société : « la règle commune » en haut, « le choix de chacun » en bas.
  - Sur les deux règles, les titres des axes sont « Économie » et « Société ». Aucun bout d'axe ne porte « liberté » ni « sécurité ».

- **D. La carte.**
  - Il n'y a plus ni croix au centre, ni repères sur les côtés, ni quadrillage : il ne reste que le cadre.
  - La zone a partout la même densité, sans point plus foncé, et se fond sur ses bords. Sa limite suit exactement l'étendue donnée par Game design : de +0,33 à +0,90 sur l'économie, de +0,25 à +0,75 vers la règle commune. Cela fait un peu plus d'un quart de l'axe de l'économie, et un quart exactement de celui de la société.
  - Dessous, en étain : « D'après tes curseurs les plus nets : le privé, la responsabilité, la sécurité. »

- **E. Deux règles.**
  - J'ai repris le curseur actuel tel quel : ses bornes, sa bande et ses règles de netteté.
  - Sous chaque règle, une ligne « D'après : … ». Pour la société : « la sécurité ou la liberté, la tradition ou le changement, l'indépendance ou l'ouverture ». La coupure de ligne tombe toujours entre deux tensions, jamais au milieu d'une paire.
  - « Encore flou. » n'apparaît pas. Avec les chiffres de Game design, la zone de la société fait un quart de l'axe : elle est donc nette, pas large. Le code l'affiche de lui-même au-delà de 0,45 de l'axe.

- **F. Le losange.** Il garde ses axes, « liberté économique » et « liberté de la personne », et n'a plus de croix. Trois choix à vous signaler :
  - j'ai aussi enlevé ses repères de côté, pour que les trois écrans de Moi se comparent avec le même dessin ;
  - sa zone suit les mêmes chiffres que la carte ;
  - sa ligne du bas, « Le nuage se resserre… », est remplacée par la même ligne « D'après… » que la carte.

- **G. La devinette.**
  - L'écran est dans Le Cercle, avec l'onglet choisi. En haut, « ← Le Cercle », comme sur l'écran d'un proche. Puis le titre « Où placerais-tu Hugo ? » et « mots provisoires ».
  - La carte d'Hugo porte sa zone, un peu vers l'État et un peu vers le choix de chacun.
  - Ton pari est le rond de serviette : un anneau à double filet, l'initiale « H » en italique, sans remplissage, posé dans sa zone.
  - Dessous, « Tu connais ton monde. », dans le style du verdict de la révélation. Puis, en petit : « Hugo ne voit pas où tu l'as placé. »
  - Votre propre zone n'y est pas.

- **H. Les légendes et les titres** sont mot pour mot les vôtres, avec les apostrophes courbes et des guillemets français autour de « moins de liberté ».

- **Couleur et lisibilité.** Une seule teinte, et aucun chiffre. Pour que le « H » se lise sur la zone, j'ai fixé son opacité à 0,7 sur les trois cartes. La zone se détache alors du fond à 3,08 pour 1, et le « H » se lit sur elle à 4,75 pour 1. Les mots en étain sont à 5,34 pour 1.

**Ce que je n'ai pas pu faire**

- Aucun essai sur un vrai iPhone, ni en 320 × 568, ni en thème sombre.
- Aucune relecture par UX, Cohérence ou le Vérificateur.
- Il reste un choix à confirmer : Hugo est placé près du milieu, pour ne pas sembler étiqueté à l'un des bouts. Ailleurs sur la carte, sa zone se lirait d'autant plus comme un parti, ce qui est justement le défaut de la légende.
- La devinette ne montre pas que la zone d'Hugo « vient de s'allumer » : une image fixe ne peut pas le montrer. Cette animation reste à dessiner.
- L'un de vos interdits demande de ne citer aucun sujet de texte du jeu. La règle des deux axes cite « la sécurité ou la liberté » dans sa ligne « D'après… ». C'est le nom d'un curseur qui existe déjà, pas un bout d'axe.

Les scripts sont dans le dossier de travail : `(scratchpad) da-carte-generer.js` et `(scratchpad) da-carte-rendu.js`. La première version est gardée dans `(scratchpad) da-carte-generer-v1.js`.
