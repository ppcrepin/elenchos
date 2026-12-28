<!-- Les deux écarts, selon Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : les deux écarts, selon Game design

**En bref.**
- J'accepte les deux écarts. Pour le joueur, aucun des deux ne se voit, et je n'ai trouvé aucun cas où l'un se voit. Le seul endroit où ils pourraient se remarquer est la comparaison entre deux joueurs, et elle ne trahit rien.
- L'écart b n'en est pas vraiment un. C'est la lettre des règles 8 et 4. Ma phrase « les autres cartes tirées à 18h restent » allait au-delà des règles validées, et on ne pouvait pas la construire sans garder la réponse du partant, ce que la règle 4 interdit. Je la retire.
- L'écart a réduit le seul coût de ma règle. Une carte n'est plus perdue que si tu avais déjà ouvert le jeu avant le départ.
- La règle change de titre et devient « Ta journée ne se refait pas ». Le même mécanisme couvre le départ, l'entrée dans un cercle, le réveil d'un cercle et une clé changée.
- L'entrée en journée est réglée comme je le voulais.
- À la construction, je ne change rien au mécanisme. Je demande seulement deux tests de plus.

## 1. Les écarts a et b

**a. « Tirée à 18h » devient « figée à ta première lecture du jour » : accepté.**
- **Avant sa première lecture, le joueur n'a rien vu** : ni carte, ni visage, ni repère. La 18h est un message sur la révélation d'hier, il ne dit rien du jeu du jour (`produit.md`, « Les messages du jeu »). Fixer sa journée plus tard ne peut donc rien lui montrer deux fois, ni rien lui faire apparaître.
- **Le repère est calculé au moment même où les places se figent.** Le rang, le total et l'état « rien » de chaque cercle (`serveur/routes/deviner.ts`, 569 à 577) sont donc toujours d'accord avec les places.
- **Ce n'est pas un précédent nouveau.** Le sommeil d'un cercle est « jugé à 18h » selon la règle 5, mais il se fige déjà à la première lecture à partir de 18h11 (`deviner.ts`, 51 à 56). L'écart a suit le même modèle.
- **Il réduit le coût de ma règle.** Si Hugo quitte « Amis » avant la première lecture de Marie, il lui est servi dans « Famille ». La carte n'est plus perdue.
- **Il ne crée pas de triche.** Le joueur ne sait pas quand un proche va partir. Et celui qui retire un membre a forcément lu avant de le retirer : à ce moment-là, ses places sont déjà figées.

**b. Dans le cercle quitté, une manche pas encore ouverte se tire sans le partant : accepté, et c'est la bonne lettre.**
- La règle 8 tire les cartes parmi les membres présents à la fermeture du texte « et le sont encore ». La règle 4 ne retire qu'une carte « déjà servie ». Dans une manche jamais ouverte, aucune carte n'a été servie.
- Ma lettre aurait demandé de refaire le tirage de 18h, qui dépend de la réponse du partant (la médiane, les surprises). Après son départ, cette réponse n'existe plus.
- Back-end a raison : b est plus discret. Trouver deux cartes là où on en attend trois dirait que le partant avait répondu et avait été tiré.
- La carte « qui et pourquoi » se tire aussi parmi ceux qui restent. Le joueur garde une raison cachée à trouver.

**Un cas où l'un se voit ?** Le seul indice qu'un joueur voit avant d'ouvrir une manche est l'état de chaque cercle dans le repère : « à venir » ou « rien ». J'ai vérifié trois choses.
- **Pour b, ce qui se voit est le même qu'avec ma lettre.**
  - Avec trois réponses possibles ou moins, les deux donnent les mêmes cartes.
  - Avec quatre ou plus, aucune des deux manches ne peut se vider.
  - La différence ne porte donc que sur le nombre de cartes, que le joueur ne voit pas avant d'ouvrir.
- **Pour a, un seul endroit : la comparaison entre deux joueurs.**
  - Deux sœurs ont toutes deux Hugo dans « Amis » et « Famille ». L'une a ouvert le jeu à 18h05, l'autre à midi, après le départ de Hugo. La seconde peut avoir la carte de Hugo dans « Famille », la première non.
  - Les journées sont déjà personnelles, et le jeu n'écrit nulle part qu'elles se tirent à 18h. Cela ne trahit donc rien.
- **Un cas déjà connu, et le même avec ou sans les écarts.** Quand un départ vide une manche, le repère passe à « rien ». Je l'avais déjà accepté (limites de mon rapport précédent). Les écarts a et b n'y changent rien.

**Ce que les écarts font au joueur.**
- **À 90 secondes :** l'écran ne change pas. Après un départ, la manche du cercle quitté peut avoir une carte de plus qu'avec ma lettre.
- **À une semaine :** moins de cartes perdues. Rien ne change pour Le Devin ni pour Le Sans-Faute.
- **À trois mois :** « chacun une fois par jour » tient toujours, et personne n'apprend à se servir d'un départ.

## 2. La règle, mot pour mot

**Pour `docs/etape-6/regles.md`, règle 3, après les puces sur le proche présent dans deux cercles** (cette règle est écrite en « mes » : l'adapter au « tu » revient à Cohérence) :

> - **Ta journée ne se refait pas.** Elle se fixe la première fois que tu ouvres le jeu à partir de 18h : pour chacun de tes proches, le cercle où sa réponse peut t'être servie et son visage proposé (puces ci-dessus ; règle 8). Jusqu'au 18h suivant :
>   - aucun proche ne passe d'un de tes cercles à un autre, et rien n'apparaît dans une manche que tu as ouverte ;
>   - un départ ne fait qu'enlever : la carte et le visage de qui part, dans le cercle qu'il quitte (règle 4) ; si tu n'as pas encore ouvert la manche de ce cercle, ses cartes se tirent sans lui, parmi ceux qui y ont leur place ;
>   - si c'est toi qui pars, les proches que ta journée plaçait dans le cercle quitté ne te sont servis nulle part ailleurs ;
>   - si tu entres dans un nouveau cercle, un proche qui a déjà sa place dans ta journée n'y est ni servi ni proposé.

**Pour `docs/produit.md`, à la fin de la règle 3 :**

> Ta journée ne se refait pas : elle se fixe la première fois que tu ouvres le jeu à partir de 18h. Jusqu'au 18h suivant, aucun proche ne passe d'un de tes cercles à un autre, et rien n'apparaît dans une manche que tu as ouverte. Un départ ne fait qu'enlever la carte et le visage de qui part, dans le cercle qu'il quitte ; une manche que tu n'as pas encore ouverte se tire sans lui (règle 4 ; détail : `docs/etape-6/regles.md`, règle 3).

**Pourquoi « peut t'être servie ».** Dès cinq membres, avoir sa place dans un cercle ne garantit pas d'y être servi : seules trois cartes sont tirées.

**Deux exemples** (prénoms et cercles inventés, comme dans mon rapport précédent).
- **Écart a.**
  - Hugo quitte « Amis » à 11h. Marie ouvre le jeu pour la première fois à midi : sa journée se fixe à ce moment, sans Hugo dans « Amis ».
  - Hugo lui est servi dans « Famille ». Elle ne l'a jamais vu ailleurs.
- **Écart b.**
  - « Amis » compte Marie et cinq autres membres, qui ont tous répondu : Hugo, Léa, Zoé, Yann, Inès. Marie a ouvert le jeu à 18h05, mais pas encore « Amis ».
  - Hugo part à 11h. À midi, Marie ouvre « Amis » : trois cartes, tirées parmi Léa, Zoé, Yann et Inès.

**Mon rapport précédent est à corriger quand l'orchestrateur écrira la règle.** Quatre passages :
- « En bref » et le point 1 disent « ta journée se tire à 18h » : il faut lire « se fixe à ta première ouverture à partir de 18h ».
- Le point 1 dit « les autres cartes tirées à 18h restent, sans nouveau tirage » : je le retire.
- Le point 5 dit que la manche n'a pas de carte « qui et pourquoi » si c'était celle du partant : c'est vrai seulement si la manche était déjà ouverte.
- Je retire aussi l'option écartée « tirer une autre carte « qui et pourquoi » » pour une manche pas encore ouverte : c'est ce que le tirage fait de lui-même.

**La ligne prévue pour le porteur reste exacte telle quelle.**

## 3. L'entrée en journée : réglée comme je le voulais

- **Un proche qui a déjà sa place, même « nulle part », n'est ni servi ni proposé dans le nouveau cercle.** C'était ma demande mot pour mot.
- **Le défaut relevé par Back-end est fermé.** Le visage d'un proche qui n'a pas répondu reste dans la manche déjà ouverte. Il ne réapparaît pas, sans carte, dans le nouveau cercle, ce qui trahirait qu'il n'a pas répondu.
- **Les membres que le joueur ne connaissait pas** prennent leur place dans le nouveau cercle : sa manche se joue tout de suite (règle 15, journée J10).
- **Si le joueur entre avant sa première lecture**, sa journée se fixe avec ses trois cercles. Le résultat est meilleur.
- **Le coût, dit franchement : une manche parfois vide le jour de l'entrée.**
  - Il faut que tous les autres membres du nouveau cercle aient déjà leur place ailleurs.
  - Exemple : Hugo, Paul et Thomas, déjà dans « Famille » avec Marie, l'invitent dans « Frères ». Ce jour-là, « Frères » affiche « Rien à deviner dans ce cercle aujourd'hui ».
  - C'est rare : il faut un cercle éveillé, donc d'au moins trois membres, tous déjà dans les cercles du joueur.
  - Ce jour-là, le défi tient lieu de partie. Le lendemain, tout redevient normal.
  - Corriger ce cas demanderait de refaire ce qui n'a pas été vu, l'option que j'ai écartée. Je l'accepte.

## 4. Ce que je changerais à sa construction

**Le mécanisme : rien.** La place du jour, sa durée et le choix de la figer à la première lecture plutôt qu'à 18h pile sont ce que je recommande.

**Deux tests à ajouter à sa liste :**
1. **Un proche qui part puis revient le même jour.**
   - Hugo quitte « Amis » à 11h et y revient par un lien à midi.
   - Pour Marie, Hugo ne réapparaît pas dans « Amis », ni en carte ni en visage.
   - C'est le seul cas où la place de Marie existe encore et où le proche est de nouveau membre. Le filtre « arrivé après la fermeture » (règle 8) doit l'emporter sur la place. Le test 1 de Back-end ne couvre que le cas où c'est le joueur qui quitte puis revient.
2. **L'écart b et la carte « qui et pourquoi ».**
   - Si le tirage de 18h faisait de la carte du partant la carte « qui et pourquoi », et que la manche n'était pas encore ouverte, elle en a une à l'ouverture, pourvu qu'une carte restante ait une raison.
   - Dans une manche déjà ouverte, elle n'est pas remplacée.

## Décisions antérieures touchées

- **Ma règle proposée (pas encore une décision)** : reprise avec a et b, et retitrée « Ta journée ne se refait pas ». Elle reste délégable (D-102 point 1), et rien de neuf ne revient au porteur. Les critères de D-115 point 22 et D-117 tiennent : ni ce qui se révèle, ni qui reçoit un titre ne changent. Dans le cercle quitté, b est le comportement actuel du code.
- **Règle 3 (R8, D-030 ; D-052)** : précisée, sans changement de fond.
- **Règle 8 (« et le sont encore »)** : b en est la lettre.
- **Règle 4** : lue ainsi, une carte « déjà servie » est une carte d'une manche ouverte, et la carte « qui et pourquoi » n'est pas remplacée seulement dans une manche ouverte. C'est une lecture, pas un changement.
- **Règle 6 (« les cartes sont tirées à 18h, parmi les réponses déjà fermées »)** : lue comme « parmi les réponses fermées à 18h ». La phrase dit quelles réponses servent, pas le moment du tirage. Elle n'a pas à changer. À Cohérence de dire si elle veut une précision.
- **Règle 5** : sert de précédent, puisque le sommeil se fige déjà à la première lecture. Elle n'est pas touchée.
- **D-065 point 1, D-010 point 3** : tenus.
- **D-011** : touché comme dans mon rapport précédent (l'exception de R8, jugée pour la journée).
- **D-052, D-067, D-174** : tenus.
- **D-078** : fermé en partie, comme le dit Back-end.

## Limites

- **Ce que j'ai lu.**
  - En entier : ma définition, `CLAUDE.md`, les deux rapports du brief.
  - Dans `docs/etape-6/regles.md` : les règles 1 à 15, et les journées J4, J5 et J10.
  - Dans `docs/produit.md` : les règles 1 à 20, l'écran Aujourd'hui, Le Cercle et les messages du jeu.
  - Dans `docs/decisions.md` : les titres à partir de D-152, et en entier D-065, D-066, D-067 et D-174.
  - Dans le code : l'en-tête et les lignes 540 à 600 de `jeu/src/serveur/routes/deviner.ts`.
  - **Je n'ai pas relu cette fois `decisions.md`, `projet.md` et `vision.md` en entier.** Je m'appuie sur la lecture faite pour mon rapport précédent.
  - Rien d'ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni dans les rapports `tension-t-*`.
- **Ce sont des déductions.** Rien n'est essayé.
- **Le jour de la mise en ligne.** Jusqu'au premier 18h qui suit, un joueur qui a lu avant la mise en ligne n'a pas de places. Le garde-fou des cartes écrites protège les cartes, pas les visages. Un départ ce jour-là peut encore faire apparaître un visage. Le risque est petit et ne dure qu'un jour. La règle tient pleinement à partir du 18h suivant.
- **Avec de vraies personnes**, rien d'utile à tester : le cas est trop rare. En bêta, suivre les signalements d'un proche « disparu », d'une réponse vue deux fois, et d'un nouveau cercle « vide » le jour de l'entrée.
