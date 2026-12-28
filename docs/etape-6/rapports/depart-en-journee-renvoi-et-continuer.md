<!-- Front-end, le renvoi et Continuer, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le renvoi et « Continuer » : Front-end

**Verdict : (1) aucune différence à l'écran. (2) Sur `main`, l'écran peut finir vide, mais pas après un seul refus. Il faut deux refus de suite pour le même cercle, et que ce cercle soit présenté entre les deux.**

Lecture seule, rien n'a été modifié. Arbre lu : `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu`. Pour `main`, `git show e942694d:jeu/public/ecrans/deviner.js`.

## (1) Le renvoi reçoit « déjà » au lieu de « ouverte »

Aucune différence à l'écran : le serveur jette le résultat d'`ouvrir` (`src/serveur/routes/deviner.ts` l. 762 ; « déjà » vient des l. 635 et 645). Dans les deux cas, il rend le même Aujourd'hui, relu après le geste (l. 727-732). Le client le traite comme un succès ordinaire (`public/ecrans/deviner.js` l. 260-275) : la manche s'affiche, et la ligne « Pas encore envoyé… » s'efface (l. 235).

## (2) Chemin F sur `main` : « Continuer », puis un refus `etape_incorrecte` du cercle de la veille

**Un premier refus ne laisse pas l'écran vide.**
- Après « Continuer », la première ouverture du cercle X part avec une clé de la veille. Cette clé est faite de la bascule lue dans la lecture d'avant 18h et du cercle (`main` l. 643 ; `jourDuServeur`, l. 327-331 de `8bfb9f80`).
- La relecture porte la bascule du nouveau jour, donc une clé neuve.
- Si cette relecture présente encore X, l'ouverture repart une fois, sous la clé du jour.

**Ce que présente la relecture.** Elle ne présente que des cercles qui ont des cartes (`deviner.ts` l. 560-568). Le refus venait justement de ce que X n'en avait pas (l. 636).
- D'habitude, elle présente donc un autre cercle qui a des cartes.
- Sans un tel cercle : Répondre, avec le texte du jour, ou En attendant.
- Elle ne présente X que si X a retrouvé des cartes entre l'ouverture et la relecture.

**L'écran finit vide dans deux cas précis.**
1. L'état de X change trois fois en quelques secondes après 18h : sans cartes, puis avec, puis sans, puis avec.
   - La seconde ouverture, sous la clé du jour, est alors refusée elle aussi.
   - La relecture qui suit présente encore X, et cette clé reste marquée sur `main` : plus rien ne repart.
2. Le troisième cas, côté serveur.
   - Le tirage avec les curseurs est vide (l. 637-639), alors que la composition sans curseurs, celle d'Aujourd'hui, garde X avec des cartes.
   - Les deux ouvertures sont refusées, et X reste présenté.
   - Back-end estime que ce cas ne peut pas survenir avant la mi-février.

Avec la correction (`8bfb9f80`), dans ces deux cas, une ouverture repart à chaque nouvel Aujourd'hui.

## Limites
- **Lecture seule.** Rien n'a été joué. Le cas 1 suppose une suite de changements que je n'ai ni produite ni mesurée. Mon essai antérieur du moteur ne montrait qu'avec cartes, puis sans, puis avec.
- **Deux relectures se croisent dans F** : celle de « Continuer », et celle du refus, lancée pendant la première. Je déduis du code que la plus récente l'emporte (`demander`, numéro de demande ; `app.js` l. 365). Ce croisement n'a pas été joué.
- **Je n'ai pas vérifié** qu'Aujourd'hui compose les manches sans les curseurs. Je le tiens de la lecture d'`ouvrir` (l. 637-638) et du rapport de Back-end.
- Rien n'a été vu dans Chrome, dans WebKit ni sur un iPhone.
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans les rapports `tension-t-*`.
