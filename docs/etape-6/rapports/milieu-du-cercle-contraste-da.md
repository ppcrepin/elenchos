<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# « Le milieu du cercle », le contraste : l'avis de la Direction artistique

## Mon avis

4,47 ne me convient pas. Je recommande un étain éclairci, pour ce seul mot : `#D8CEC4`. Rien d'autre ne bouge : ni la taille, ni la graisse, ni la place.

La règle, à la ligne 287 de `(copie du lot de la barre)/jeu/public/style.css`, devient mot pour mot :

```css
/* « le milieu du cercle » : un étain éclairci, pour ce seul mot. Centré, il est là où le halo du soir est le plus
   clair ; #D8CEC4 tient 4,5 pour 1 jusqu'au cœur du halo. La légende, à gauche, reste en étain. */
.avis-mots { text-align: center; font-size: 0.78rem; line-height: 1.2; color: #D8CEC4; }
```

## Le contraste attendu

Ce sont mes calculs à la main, à partir des couleurs du fichier et des deux mesures de la revue. Ils sont à confirmer par une mesure.

| Où | Étain `#B8ACA2` (aujourd'hui) | `#D8CEC4` (proposé) | Encre `#F2ECE3` |
|---|---|---|---|
| Sous le mot, 375 × 667 | 4,47 (mesuré) | environ 6,4 | environ 8,5 |
| Sous le mot, 360 × 640 | 4,60 (mesuré) | environ 6,6 | environ 8,7 |
| Au cœur du halo, le pire fond possible | environ 3,3 | environ 4,7 | environ 6,3 |

Le cœur du halo est le fond `#1C1612` couvert à 38 % par `rgb(233, 180, 90)` (ligne 63). Aucun fond de l'écran n'est plus clair.

## Pourquoi cette teinte

- **Elle tient partout, par construction.** Même si le mot se retrouvait au cœur du halo, sur un autre téléphone ou avec un autre contenu, il resterait au-dessus de 4,5. L'étain actuel y tomberait à 3,3.
- **Elle rétablit l'égalité avec la légende.** La légende, en étain sur un fond plus sombre, se lit entre 6,40 et 7,90. Le mot, à 6,4 environ, aura le même poids à l'œil. Aujourd'hui, il est plus pâle qu'elle.
- **Elle reste discrète.** Elle est à mi-chemin entre l'étain et l'encre, dans la même famille chaude. Le mot sous le trait, en encre et en gras à 0,95 rem, reste nettement devant.

## Ce que j'écarte

- **L'encre.** Elle passe largement, mais le mot pèserait autant que le trait qu'il nomme et se rapprocherait trop de la réponse en gras, dessous.
- **Une graisse plus forte.** Elle ne change pas le rapport de contraste, et le petit texte reste soumis au seuil de 4,5.
- **Une taille plus grande.** Il faudrait environ 24 px, ou 19 px en gras, pour changer de seuil. L'image validée changerait.
- **Un lit sombre sous le mot**, comme sous la barre. Il ajouterait une forme à l'image.
- **Un étain à peine plus clair**, par exemple `#CFC4BA`. Il donne environ 5,8 sous le mot, mais 4,3 au cœur du halo : la marge dépendrait encore de la place du mot.

## Le test

Le test du lot doit mesurer sous « le milieu du cercle », comme le demande la revue. Je propose un seuil de 6 pour 1 à cet endroit, sur les deux tailles d'écran.

## Décisions antérieures touchées

- **D-130, point 1** : les images validées montrent ce mot en étain. La retouche l'éclaircit d'un cran ; la forme, la place, la taille et le texte ne changent pas. Le texte de D-130 ne fixe l'étain que pour la légende, qui n'est pas touchée.
- Je ne sais pas si cet écart relève de la délégation ou d'un mot au porteur. À mon sens, il mérite au moins une ligne dans le journal des décisions.

## Limites

- **Calculs à la main.** Les valeurs « environ » peuvent bouger de 0,1 ou 0,2. Seule une mesure dans le navigateur fait foi.
- **Le sélecteur.** Je n'ai lu que la feuille de style. Je suppose que `.avis-mots` n'habille que « le milieu du cercle ». S'il habille autre chose, il faut une classe propre à ce mot.
- **Le fond sous le mot** vient de cinq points lus dans Chromium, pas d'un iPhone. C'est une raison de plus de viser le cœur du halo plutôt que le point mesuré.
- **Hors palette du soir.** La couleur est écrite en dur, comme les cinq nuances. Elle suppose que cet écran se lit toujours dans la palette du soir, ce que dit le commentaire de la ligne 285.
- **Le réglage « Augmenter le contraste »** n'est pas traité pour ce mot. L'encre y serait le bon choix, mais c'est une autre retouche.
- **À regarder sur un vrai téléphone**, à côté de l'image validée : vérifier que le mot ne paraît pas plus fort que la légende. Je ne l'ai pas vu rendu.
- **Lectures faites.** Je n'ai pas relu en entier les quatre documents du socle, pour tenir le délai. J'ai lu ma définition, les passages de D-128 et D-130, la partie 4 de la revue et la feuille de style.

*Contrôle de l'orchestrateur, même jour : les rapports de contraste au cœur du halo sont recalculés (fond #1C1612 couvert à 38 % par le miel, soit rgb(106, 82, 45)). On trouve 3,31 pour l'étain, 4,74 pour #D8CEC4, 4,29 pour #CFC4BA et 6,26 pour l'encre, ce qui confirme le tableau. La classe `.avis-mots` n'habille que « le milieu du cercle » (`revelation.js`, l. 508).*
