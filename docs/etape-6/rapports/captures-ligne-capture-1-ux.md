<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La petite ligne de la capture 1 : l'avis d'UX

## Le choix

- **L'actuel** : « Tu donnes ton avis, et ta raison. » (33 signes).
- **Le proposé** : « Tu donnes ton avis. » (19 signes). La ligne forte ne change pas.
- **La largeur** : environ 430 px à 62 px, quand la limite est d'environ 1 100 px. C'est une estimation faite à l'œil : sur l'image actuelle, la ligne de 33 signes mesure environ 740 px.

**Les raisons.**
1. **La ligne dit ce que montre l'écran.** Elle reprend le bouton « Donner mon avis », le seul bloc sombre de l'écran. Sur la page de l'App Store, ce bouton est trop petit pour se lire. La légende rend l'action lisible et conduit l'œil vers le bouton.
2. **Elle relie les captures 1 et 2.** « Tu donnes ton avis. » puis « Le lendemain, tu devines. » ont le même sujet et le même temps : ce sont les deux temps du jeu. Sans elle, « le lendemain » n'a pas de veille. Et dans « Qui, dans ton cercle, a pensé ça ? », le « ça » ne renvoie à rien.
3. **Elle reprend les mots déjà validés.** Le §1 dit « Chacun donne son avis ». La description de la fiche dit « Tu donnes ton avis, de… ».
4. **Elle restera vraie quand le jeu changera.** Elle tient avec les questions de campagne et avec la raison écrite (D-142, points 2 et 3).

## Les options écartées

- **« Trois lignes, auteur masqué. Ton avis ? »** (39 signes). Je l'écarte pour cinq raisons :
  - « Ton avis ? », écrit en gros au-dessus d'un texte de loi, est la formule d'un sondage. C'est l'impression que la Direction artistique écarte avec l'écran de la raison.
  - La ligne forte de la capture 2 est aussi une question. Deux questions de suite, et la deuxième, celle de la promesse, perd sa force.
  - Mis en avant dès la première image, « auteur masqué » fait croire qu'on devine l'auteur, donc le député ou le parti. C'est le jeu que la promesse refuse. La capture 2 corrige, mais la première idée reste.
  - Trois morceaux en 39 signes : il faut relire.
  - Elle deviendrait fausse un mercredi de campagne, puisque cette question n'a pas d'auteur (D-142, point 3).
- **Pas de petite ligne.** La capture 3 s'en passe parce que sa ligne forte décrit déjà tout le moment. Ici, la ligne forte dit ce qu'on lit, pas ce qu'on fait. Sans petite ligne, aucune légende de la série ne dit que tu réponds.
- **« Tu donnes ton avis, tes proches aussi. »** (37 signes), envisagée puis écartée. L'écran 1 ne montre aucun proche. La capture 2 les montre déjà, avec leurs visages. Et la force de la série tient au passage de « ton avis » à « dans ton cercle » : l'annoncer dès la capture 1 l'affaiblit.

## Les quatre légendes, à la suite

| Capture | Ligne forte | Petite ligne |
|---|---|---|
| 1 | Chaque jour, un vrai texte de l'Assemblée. | Tu donnes ton avis. |
| 2 | Qui, dans ton cercle, a pensé ça ? | Le lendemain, tu devines. |
| 3 | À 18h, le cercle découvre qui avait dit quoi. | aucune |
| 4 | Entre proches, de 3 à 10. | Le dimanche, les titres de la semaine. |

J'ai lu la série comme quelqu'un qui découvre le jeu. Aucun mot ne demande de définition, et aucune légende ne nomme une chose absente de son écran. Les trois petites lignes ont la même longueur, la même forme et le même point final. Tout est dans la police de la planche, sans apostrophe ni point d'interrogation : aucune espace fine n'est à poser.

## Ce qui change dans la fiche, partie 2

Fichier : `docs/etape-6/sortie/fiche-app-store-textes.md`.

1. **Le tableau, ligne 1.**
   - Actuel : `1-question-du-jour` (Répondre) | Chaque jour, un vrai texte de l'Assemblée. | Tu donnes ton avis, et ta raison.
   - Proposé : `1-question-du-jour` (Répondre, l'écran du texte) | Chaque jour, un vrai texte de l'Assemblée. | Tu donnes ton avis.
   - Je précise « l'écran du texte » parce que Répondre compte maintenant trois écrans.
2. **La phrase de clôture.**
   - Actuel : « Les légendes 1 à 3 ne changent pas, et l'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. »
   - Proposé :
   ```text
   Les légendes 2 et 3 ne changent pas. Celle de la capture 1 garde sa ligne forte, et sa petite ligne devient « Tu donnes ton avis. » : l'écran montre le texte et le bouton « Donner mon avis », pas la raison (Direction artistique, `rapports/captures-jeu-complet-da.md`, partie 1). L'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran.
   ```
3. **La nouvelle ligne se recopie dans `LEGENDES`** (`jeu/outils/legendes-app-store.ts`). C'est le travail de Front-end : l'outil refuse de composer tant que les deux textes diffèrent.
4. **Une ligne datée en tête de la fiche**, comme pour les autres changements. L'orchestrateur la date.

Rien d'autre ne bouge. La partie 3 (« Le jour où les questions de campagne arrivent… la légende de la capture 1 change ») reste juste : seule la ligne forte deviendra fausse ce jour-là, la petite ligne tiendra.

## Décisions antérieures touchées

Aucune entrée du journal. Seule la partie 2 de la fiche change, à deux endroits, avec la recopie dans l'outil. Ce changement repasse par Cohérence et par le Vérificateur, avec le modèle de relecture fixé par D-071.

## Limites

- **La largeur n'est pas mesurée.** Elle est estimée à l'œil sur l'image actuelle, rendue par Chromium. Avec 19 signes, la marge est grande.
- **Je n'ai pas vu l'image refaite** (414 × 736, avec un vrai texte). La ligne ne dépend pas du texte choisi.
- **Le risque « on devine l'auteur » est une hypothèse de lecture**, pas un constat. Le test : montrer la capture 1 seule, 5 secondes, à cinq personnes qui ne connaissent pas le jeu, et demander « Qu'est-ce qu'on fait dans ce jeu ? ». Montrer ensuite les quatre images, puis comparer les deux versions de la capture 1 : relever qui parle de deviner le parti ou le député, et qui parle de « sondage ».
- **Une tension reste visible.** Le texte promotionnel commence par « Le jeu ne demande pas ce que tu penses », et la capture 1 dit « Tu donnes ton avis. ». La description, déjà relue, porte le même couple. Il faut vérifier dans le même test que la promesse se lit comme une formule, et non comme une contradiction.
- **Le texte de la capture actuelle** (« Des places pour les vélos dans les trains ») n'est pas de mon ressort. La fiche impose déjà de refaire l'image avec un vrai texte déjà révélé.
- **Ma lecture du journal est partielle.** Dans le temps prévu de 8 minutes, j'ai lu D-142, les §1 et §9, et cherché « légende » dans le journal. Je n'ai pas lu le journal en entier. Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ou `docs/essai/`.

Fichiers lus : `docs/etape-6/sortie/fiche-app-store-textes.md`, `docs/etape-6/rapports/captures-jeu-complet-da.md`, et les quatre images de `(scratchpad de la session)/frontend-captures-essai/captures/`.
