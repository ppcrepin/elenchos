<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-134 dans la règle 10 et le produit : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les dix paires, les deux lignes qui changent, le seuil et les cinq phrases sont exacts. Aucune ligne rouge du §9 n'est touchée.

Trois réserves de fond :
1. « Le plus prudent » coiffe aussi le cas « un niveau au milieu », où il est faux (règle 10 et `produit.md`, l. 60 et 121).
2. Le statut « lecture de l'équipe » manque pour trois des quatre paires voisines.
3. Sept passages restent en retard : les quatre du rédacteur, plus trois qu'il n'a pas signalés.

Je n'ai pas pu lancer `git show` (outils de lecture seulement). J'ai lu l'état actuel des deux fichiers et les « avant / après » du rapport du rédacteur.

## 1. La règle 10 et `produit.md`, l. 60 et 121

### Ce qui est fidèle

| Point | Constat | Source |
|---|---|---|
| Un niveau au milieu : TD et N → D ; D et F → N ; N et TF → F ; TD et TF → N | Exact | D-133 point 1 ; D-134 point 1 |
| Voisines : TD et D → D ; D et N → N ; N et F → N ; F et TF → F | Exact | D-134 point 2 |
| Deux niveaux d'écart : TD et F → N ; D et TF → N | Exact, statut « lecture de l'équipe, renversable » présent | D-134 point 3 |
| « Entre … et … » disparaît | Exact | D-134 point 4 |
| La ligne suit le mot : F ou TF, « adopté » ; TD ou D, « rejeté » ; N, « partagé » | Exact | D-134 point 5 |
| « aussi » ou « lui » selon le vote ; « partagé » quel que soit le vote | Exact | D-130 point 3 |
| Seules TD et N, N et TF changent de ligne | Vérifié paire par paire contre l'ancienne règle | D-134 point 5 |
| Seuil de 3 réponses ; réponse du joueur jamais marquée | Inchangés | D-052 point 1 |
| L'en-tête dit que D-134 modifie la ligne validée par D-052 | Signalé | D-134 point 5 |

« Le trait du milieu tombe au point des 50 % » n'est écrit dans aucune décision. C'est une hypothèse raisonnable : D-128 parle de « trait médian », D-134 point 6 de « jointure ». À laisser.

### Correction 1 : « le plus prudent » ne vaut pas pour le premier cas (réserve de fond)

D-134 définit « le plus prudent » comme « celui des deux qui est le plus près de Neutre » (point 2). Pour TD et N, ce serait N. Or la règle donne D (point 1). Le chapeau contredit donc sa première sous-puce. Le titre de D-134 fait ce raccourci ; une règle chiffrée ne le peut pas. C'est justement sur ces deux paires que la ligne change.

**`docs/etape-6/regles.md`, l. 236 à 239.**

Actuel :
> … Si n est impair, c'est la réponse de rang (n + 1)/2 ; le trait tombe dans son morceau. Si n est pair, on prend les deux réponses du milieu, de rangs n/2 et n/2 + 1. Égales, le trait tombe dans leur morceau, et c'est leur niveau. Différentes, le trait tombe à la jointure de leurs deux morceaux, et on écrit le niveau le plus prudent :
> - un niveau se trouve juste au milieu des deux : ce niveau. … (D-133 point 1 ; D-134 point 1) ;
> - les deux sont voisines : celle qui est le plus près de N. … (D-134 point 2) ;
> - deux niveaux les séparent : N. … (lecture de l'équipe, renversable : D-134 point 3) ;

Proposé :
> … Si n est impair, c'est le niveau de la réponse de rang (n + 1)/2 ; le trait tombe dans son morceau. Si n est pair, on prend les deux réponses du milieu, de rangs n/2 et n/2 + 1. De même niveau, le trait tombe dans leur morceau, et c'est ce niveau. De niveaux différents, le trait tombe à la jointure de leurs deux morceaux, et on écrit :
> - si un niveau se trouve juste au milieu des deux : ce niveau. TD et N donnent D ; D et F, N ; N et TF, F ; TD et TF, N (D-133 point 1 ; D-134 point 1) ;
> - si les deux niveaux sont voisins : le plus prudent, celui des deux qui est le plus près de N. TD et D donnent D ; D et N, N ; N et F, N ; F et TF, F (D-134 point 2 : vous avez répondu sur N et F ; les trois autres paires appliquent le même mot, lecture de l'équipe) ;
> - si deux niveaux les séparent : le plus prudent, N. TD et F donnent N, comme D et TF (lecture de l'équipe, renversable : D-134 point 3) ;

Cette version règle aussi deux glissements : « c'est la réponse de rang… » (le mot est un niveau, pas une réponse) et « celle qui est le plus près » (accord avec « niveau »).

**`docs/produit.md`, l. 60.**

Actuel :
> … le trait du milieu et, dessous, une seule position, la plus prudente quand il tombe à la jointure de deux morceaux : Défavorable et Favorable donnent Neutre, comme Neutre et Favorable (D-128, D-130 point 1 ; mot du milieu : D-133, D-134).

Proposé :
> … le trait du milieu et, dessous, toujours une seule position : quand le trait tombe à la jointure de deux morceaux, celle qui se trouve juste au milieu des deux (Défavorable et Favorable donnent Neutre), sinon la plus prudente, la plus proche de Neutre (Neutre et Favorable donnent Neutre) (D-128, D-130 point 1 ; D-133 et D-134, qui modifient D-130 point 1).

Les deux exemples sont bien choisis : ce sont les deux cas tranchés par le porteur lui-même.

**`docs/produit.md`, l. 121.**

Actuel :
> … le trait du milieu et, dessous, une seule position, la plus prudente quand il tombe à la jointure de deux morceaux (D-134 ; D-128, D-130 point 1 : une seule teinte, …

Proposé :
> … le trait du milieu et, dessous, toujours une seule position, même quand il tombe à la jointure de deux morceaux (règle 10 ; D-133, D-134 ; D-128, D-130 point 1 : une seule teinte, …

### Correction 2 : le statut des trois paires voisines

D-134 point 2 : « Le porteur a répondu sur l'exemple Neutre et Favorable ; les trois autres paires appliquent « le plus prudent » […] (lecture de l'équipe, dite au porteur) ». La règle 10 les donne toutes les quatre comme décidées. Le texte proposé plus haut ajoute la mention. Elle n'est pas « renversable » au sens du point 3 : D-134 ne le dit pas pour ces paires.

### Correction 3 : « ce mot » dans `produit.md`, l. 60

Actuel :
> La ligne suit ce mot : du côté favorable, « adopté » ; …

« Ce mot » renvoie à une phrase située deux phrases plus haut, qui dit « position ».

Proposé :
> La ligne suit la position écrite sous le trait : du côté favorable, « adopté » ; du côté défavorable, « rejeté » ; Neutre, « était partagé » (D-134 point 5).

### Décisions modifiées

- **Signalées** : D-130 point 1 (« entre … et … ») et la ligne validée par D-052, dans l'en-tête de la règle 10.
- **Non signalée dans la règle 10** : la lettre de D-025, que D-134 point 5 modifie « pour ces deux paires seulement ». À ajouter à la source (l. 249) et à la section 8 (ci-dessous).
- **Aucune autre décision n'est modifiée.** D-130 points 2, 4 et 5, D-131 et D-132 ne sont pas touchés.

## 2. Les passages en retard

### L. 249, la source de la règle 10 : à corriger

Actuel :
> … La ligne « aussi » suit D-130 point 3, qui modifie cette règle et la lettre de D-025 ; le trait et « entre … et … », D-128 et D-130 point 1. La forme de la barre …

Proposé :
> … La ligne « aussi » suit D-130 point 3, qui modifie cette règle et la lettre de D-025 ; le trait, D-128 et D-130 point 1 ; le mot du milieu, toujours un seul, D-133 et D-134, qui modifient D-130 point 1 (« entre … et … » disparaît) ; la ligne suit ce mot, D-134 point 5, qui modifie cette règle et la lettre de D-025 pour deux paires (TD et N, N et TF). La forme de la barre …

### L. 623, l'exemple J3 : à corriger

La ligne reste juste. La raison donnée (« Leurs côtés diffèrent ») est celle de l'ancienne règle. La section 6 est le corrigé du code : elle doit donner le mot.

Actuel :
> - **Avis du cercle sur C** : quatre réponses, D, D, N, F. Nombre pair : les deux du milieu sont D et N, et le trait tombe entre leurs morceaux. Leurs côtés diffèrent : « Ton cercle, lui, était partagé. », quel que soit le vote (l'Assemblée a rejeté C).

Proposé :
> - **Avis du cercle sur C** : quatre réponses, D, D, N, F. Nombre pair : les deux du milieu sont D et N, et le trait tombe à la jointure de leurs morceaux. D et N sont voisins : le plus près de N l'emporte. Milieu : N. « Ton cercle, lui, était partagé. », quel que soit le vote (l'Assemblée a rejeté C).

« Milieu : N » reprend la forme des autres journées (l. 606, 654, 683, 712).

### L. 9, la note d'état : à compléter par une note nouvelle

La note du 24 décembre est un état daté ; je la laisse. J'ajoute une note juste après.

Proposé (nouvelle ligne après la l. 9) :
> *État, 24 décembre 2026, suite : règle 10, sous le trait du milieu s'écrit toujours un seul des cinq niveaux ; « entre … et … » disparaît (D-133, D-134, décidés par le porteur, qui modifient D-130 point 1). La ligne suit ce mot : elle ne change que pour deux paires du milieu, Très défavorable et Neutre (« rejeté » au lieu de « partagé »), Neutre et Très favorable (« adopté ») (D-134 point 5, qui modifie la ligne validée par D-052 et la lettre de D-025). Deux niveaux d'écart donnent Neutre : lecture de l'équipe, renversable (D-134 point 3). L'exemple J3 suit. Les parts de « partagé », « adopté » et « rejeté » de la section 1 datent d'octobre et ne sont pas recalculées. Report dans `docs/produit.md` : fait le même jour.*

### L. 60, « partagé quatre fois sur dix » : nuancer, ne pas recalculer

- Recalculer demande de relancer la simulation, gardée hors du dépôt. Écrire un nouveau chiffre sans elle serait une invention.
- Le sens de l'écart est certain : « partagé » ne peut que baisser, « adopté » et « rejeté » que monter.
- Son ampleur ne l'est pas. Elle est sans doute faible : les deux paires demandent un nombre pair de réponses (quatre sur cinq, dans ce cercle) et deux réponses du milieu à deux niveaux d'écart. C'est mon estimation, pas un chiffre.
- Je ne propose pas « près de quatre fois sur dix » : ce serait déjà un chiffre nouveau.

Actuel :
> Le cercle est « partagé » quatre fois sur dix ; il « l'aurait adopté » ou « l'aurait rejeté » chacun un peu plus d'une fois sur quatre.

Proposé :
> Le cercle est « partagé » environ quatre fois sur dix ; il « l'aurait adopté » ou « l'aurait rejeté » chacun un peu plus d'une fois sur quatre. Ces parts datent d'octobre : depuis le 24 décembre, deux cas rares passent de « partagé » à « adopté » ou « rejeté », et « partagé » a pu baisser un peu.

La l. 487 (« sans pencher : la règle du milieu est symétrique ») reste vraie : la table de D-134 est symétrique. La l. 247 (cercle tout entier neutre, 0,6 % et 0,2 %) n'est pas touchée.

### Trois passages que le rédacteur n'a pas signalés

**`regles.md`, l. 896, section 8, « Modifiée, explicitement » : à corriger.** C'est la liste des décisions touchées ; D-134 y manque.

Actuel :
> - **Règle 10 et D-025** (la ligne « Ton cercle, lui, … ») : « aussi » quand le cercle pense comme l'Assemblée (D-130 point 3, décidé par vous). La forme : une barre en cinq nuances (D-128, D-130 point 1), qui modifie D-012 pour cette barre et sa légende seulement.

Proposé, à ajouter à la fin de la puce :
> Sous le trait, toujours un seul mot : « entre … et … » disparaît (D-133 et D-134, décidés par vous, qui modifient D-130 point 1). La ligne suit ce mot, ce qui la change pour deux paires du milieu seulement, TD et N, N et TF (D-134 point 5, qui modifie la ligne validée par D-052 et la lettre de D-025).

**`regles.md`, l. 924, « Inchangées » : à corriger.**

Actuel : « … que vous avez changées le 24 décembre (D-128, D-130) ; »
Proposé : « … que vous avez changées le 24 décembre (D-128, D-130, D-133, D-134) ; »

**`produit.md`, l. 17 et l. 267 : à corriger.** La note d'état et la liste « Depuis le 24 décembre 2026 » ne citent ni D-133 ni D-134.

L. 17, à ajouter après « …quand le cercle pense comme l'Assemblée. » :
> Sous le trait du milieu s'écrit toujours une seule position ; la ligne la suit (D-133, D-134, qui modifient D-130 point 1 et, pour deux paires, la lettre de D-025).

L. 267, à ajouter à la fin de la puce :
> Sous le trait, toujours une seule position, et la ligne la suit (D-133, D-134 ; D-134 point 5 modifie la lettre de D-025 pour deux paires).

À voir, moins pressant : `produit.md`, l. 332, « la règle de la ligne […] fixés (règle 10, D-052) ». Proposé : « (règle 10 ; D-052, D-130 point 3, D-134) ». Ce retard date de D-130. `regles.md`, l. 389 (« médiane ») est un tableau d'octobre : à laisser.

## 3. Le vocabulaire

| Mot | Constat | Avis |
|---|---|---|
| « mot du milieu » | Absent des décisions : D-133 et D-134 disent « le mot sous le trait » ; D-025 disait « la mention du milieu ». Défini une fois (l. 236), cohérent avec « Milieu : F » de la section 6. | Interprétation raisonnable, à garder. Dans `produit.md`, il n'apparaît que dans une parenthèse de renvoi : la correction 1 l'en retire. |
| « niveau » | Mot de D-133 et D-134, et de la règle 7 de `produit.md` (« une position sur cinq niveaux »). Dans `regles.md`, il n'existe qu'aux l. 236 à 239. | Admis. |
| « position » | Mot fixé pour les documents de référence par D-131 point 5. `produit.md` le tient ; la règle 10 dit « niveau ». | Deux écoles : « position » partout (D-131 point 5), ou « niveau » dans la règle (lettre de D-134). Je recommande de garder « niveau » dans la règle et de lier les deux mots une fois, l. 236 : « toujours une seule des cinq positions, de TD à TF, dites ici niveaux ». Une ligne suffit, et la table reste lisible. |
| « réponse » | D-131 point 5 : une réponse est une position et une raison. « C'est la réponse de rang… » et « celle qui est le plus près » glissent. | Corrigé dans le texte proposé en 1. |
| « le plus prudent » | Mot du porteur (option choisie). Défini par D-134 point 2. Étendu à tort au premier cas. | Correction 1. |
| « jointure », « morceau » | Mots de D-134 point 6 et de D-128. | Fidèles. |

Aucun synonyme glissant de « considération », « tension » ou « cercle ».

## Lignes rouges (§9)

Passées une par une. Aucune n'est touchée : la règle ne change que le mot et la ligne affichés dans le cercle, sur le texte révélé. D-025 avait déjà assoupli « rien ne sort du cercle » pour ce graphique.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections alignent les textes sur D-133 et D-134.

## Limites

- **Pas de `git show`.** Je n'ai que des outils de lecture. Je n'ai pas vu le diff du commit `d8f20de` ; j'ai comparé l'état actuel des fichiers aux « avant / après » du rapport du rédacteur. Je ne peux pas certifier qu'aucune autre ligne n'a bougé dans ce commit.
- **Sources lues en partie.** Dans `docs/decisions.md` : D-025 (en-tête), D-052, D-127 à D-135 en entier. Dans `docs/projet.md` : le §9 seulement. `docs/vision.md` : non relu. Le socle demande une lecture entière ; je ne l'ai pas faite. Une décision ancienne qui toucherait la ligne de l'avis du cercle m'échapperait.
- **`produit.md`** : lu aux l. 14 à 19, 50 à 64, 97 à 122, 264 à 268, 422 à 424, plus des recherches par mots. La liste « Ce que ces décisions laissent à régler » n'est vue que par sa l. 332.
- **La l. 60 de `regles.md` n'est pas recalculée.** « A pu baisser un peu » est le sens certain ; l'ampleur est une estimation. Seule une nouvelle simulation, par Game design, la donnera.
- **Le corrigé de la section 6 ne joue aucune des paires nouvelles.** Une seule journée a deux réponses du milieu différentes (J3, D et N). TD et N, N et TF, D et F, et les deux niveaux d'écart n'y figurent pas. D-134 point 7 doit « le tableau des dix paires dans le code » : c'est à Game design de dire s'il faut une journée de plus. Je le signale, je ne le propose pas.
- **VoiceOver sans « entre »** : non écrit, dû par UX et Game design (D-134 point 7). La lettre de D-130 point 5 tient jusque-là.
- **À tester avec de vraies personnes** : la question de D-134 point 7, « Neutre, quand la moitié est favorable : ça te paraît juste ? », et la lecture de « partagé » sous un mot « Neutre » quand la moitié du cercle est du même côté.
- Je n'ai rien lu sous `jeu/` ni sous `docs/essai/`, ni aucun fichier `a-ne-pas-ouvrir`.

Fichiers concernés : `docs/etape-6/regles.md` (l. 9, 60, 233 à 249, 623, 896, 924), `docs/produit.md` (l. 17, 60, 121, 267, 332), `docs/decisions.md` (D-133, D-134), `docs/etape-6/rapports/redaction-d134.md`.
