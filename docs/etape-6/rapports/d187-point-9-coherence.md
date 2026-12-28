<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 point 9 : la relecture de Cohérence

**Verdict : Compatible avec réserves.** Le fond ne contredit aucune décision antérieure et la délégation est juste ; la lettre proposée pour la règle 3, elle, ferait dire deux choses à `regles.md` et doit être réécrite (correction 1), et quatre renvois ou statuts sont à corriger avant la fusion.

## Ce qui tient

- **D-043 et CONTRAT partie 3 (« rien ne se calcule à 18h pile »)** : tenus. Rien ne se calcule à 18h ; le délai est une comparaison d'heure faite à la demande du joueur, ce que le CONTRAT permet (« le serveur ne fait que comparer l'heure »).
- **D-010 point 1 et lignes rouges du §9** : rien ne se révèle avant 18h, rien ne sort du cercle. Aucune touchée.
- **D-011 et D-065 point 1** : tenus. Pendant le délai, aucun visage n'est montré sans manche ouverte, et ouvrir une manche fixe tout. Rien ne peut trahir qui n'a pas répondu.
- **Règle 6** : non modifiée. La réponse reste acceptée et compte. L'ajout déjà prévu par D-187 point 3 dit que les réponses fermées à 18h « peuvent » être servies, pas qu'elles le sont : compatible.
- **D-187 point 4 a** : précisé, pas renversé. **Point 2, premier tiret de la version B** (« rien n'apparaît dans une manche que j'ai ouverte ») : c'est justement ce que l'ajout de Game design protège.
- **D-126 point 5 e** : ne joue pas, le portrait n'est pas touché. **D-187 point 6** : aucune donnée nouvelle, aucune heure gardée.
- **Délégation : juste.** Le choix écarté (borner Répondre) est le seul qui changerait une règle validée, et le point 9 le dit. Face au jeu en ligne aujourd'hui, le point 9 rend presque tout ce que la correction retirait. Le seul recul qui reste est une carte de moins quand une manche a été ouverte avant l'enregistrement : même nature que « une carte de moins, comme toute absence » (D-187 point 8), déjà délégué. Ni la promesse ni la vision ne sont touchées (D-102 point 3). Dû : la ligne au porteur après coup (D-102 point 1).
- **Fidélité aux sources** : les faits du point 9 sont ceux des rapports (probabilité de l'attente : seconde revue ; pire cas et recul : première revue, constat M1 ; règle : Back-end, ajout de Game design ; options écartées : Game design).

## Corrections

**1. La lettre pour la règle 3 : à réécrire.** Quatre défauts, lue avec la version B.

- « Elle se fixe la première fois que j'ouvre le jeu […] : pour chacun de mes proches » (version B) et « un proche […] reçoit sa place à ma première demande après ces secondes » (point 9) disent deux choses si la seconde n'est pas marquée comme exception.
- « un proche dont je ne vois pas encore de réponse » : à la première personne, la phrase dit que le joueur voit qui a répondu. C'est l'inverse du but de D-011 (« ne jamais montrer qui n'a pas répondu »). C'est le jeu qui ne l'a pas encore enregistrée.
- « finir de s'écrire » se lit comme le joueur qui écrit encore, donc comme la réponse en retard de la règle 6 (Inès, 18h04), et se heurte à « la raison écrite » (D-153 et suivantes). Le mot de la règle 6 est « fermée » ; celui du CONTRAT, « enregistrée ».
- « ma première demande » est un mot du code ; la version B dit « j'ouvre le jeu ». Et la lettre ne dit pas ce que devient la réponse : sans cela, la règle 8 (« trois réponses possibles ou moins : toutes sont servies ») dit le contraire.

Lettre corrigée, mot pour mot, à placer après « C'est sa place du jour. » et avant « Jusqu'au 18h suivant : » (et non après « à partir de 18h », où elle couperait la phrase) :

> Une exception, dans les 15 premières secondes après 18h (décidé par délégation, D-187 point 9, renversable) : une réponse fermée avant 18h peut n'être enregistrée que quelques secondes après 18h. Pendant ces 15 secondes, un proche dont aucune réponse fermée avant 18h n'est encore enregistrée attend sa place du jour. Il la reçoit la première fois que j'ouvre le jeu après ces 15 secondes, ou dès que j'ouvre une manche : ouvrir une manche fixe toute ma journée à cet instant. Ensuite, les puces ci-dessous valent pour lui aussi. Si sa réponse est enregistrée plus tard encore, sa carte peut donc manquer ce jour-là ; sa réponse compte pour le reste, comme toute réponse fermée avant 18h (règle 6).

Deux choses à régler à l'inscription :
- « 15 » est le chiffre de Back-end, que le point 9 dit seulement « de l'ordre de 15 secondes » : à confirmer.
- « j'ouvre le jeu » suit la simplification de la version B ; si Game design et Back-end retiennent « la première fois que le jeu me montre Aujourd'hui » (D-187 point 2, troisième tiret), cette phrase suit.

**2. « inscrite à la fusion » : dire laquelle, et nommer le désaccord.**
- La seconde revue de code écrit « Favorable au principe, pas dans cette fusion ». Game design corrige parce que « la correction n'est pas encore en ligne ». Le point 9 ne tranche pas et ne nomme pas cet écart.
- Si le délai se construit après la fusion de la correction, la lettre ne s'inscrit qu'avec lui (D-187 point 2 : ces textes « décriraient ce que le jeu ne fait pas encore »).
- Correction proposée : « inscrite quand le délai est fusionné, pas avant (point 2) ». Ajouter une ligne : ou bien la correction attend le délai, ou bien elle part sans lui et le recul de M1 est accepté jusque-là, nommé comme tel. Ce choix d'ordre reste délégable ; il doit être écrit.

**3. Statut : « décidé », mais pas construit, et deux conditions de Game design ont disparu.** À ajouter au point 9 :
- « pas encore construit » (Back-end : environ une demi-journée) ;
- « à confirmer par Back-end : un visage sans place peut bouger quand la réponse devient visible » (Game design : « déduit des rapports, pas du code », « mon ajout en dépend ») ;
- « à confirmer par UX : peut-on ouvrir une manche en moins de 15 secondes, et l'écran se relit-il seul » (limites de Game design) ;
- les tests dus : les deux de Back-end, les deux de Game design, et le cas demandé par la seconde revue (manche ouverte pendant le délai).

**4. Renvoi inexact : « les quatre termes de D-117 ».** Le critère est celui de D-115 point 22, lu avec D-110 point 3 ; D-117 le cite elle-même ainsi (« le critère de D-115 point 22 »), comme D-118, D-119 et D-126. Écrire : « critère de D-115 point 22 (repris par D-117) ; D-110 point 3 ». L'erreur est déjà au point 8 ; à corriger aux deux endroits.

**5. « rendu conforme aux règles 3 et 6 » est trop fort : écrire « rapproché ».** Trois restes, dont un seul est nommé (l'écriture plus longue que le délai) :
- la carte perdue si une manche est ouverte avant l'enregistrement : dite dans la règle, à redire dans « le reste ouvert » ;
- les places des autres proches, fixées pendant le délai comme si ce proche n'avait pas répondu : la répartition peut différer de celle que la règle 3 donnerait en un seul calcul (Game design le concède en écartant l'option B, « un peu plus pur »). C'est ma déduction des rapports, pas du code : à confirmer par Back-end, et à nommer s'il confirme.

**6. Le reste de D-187 n'a pas suivi.**
- Point 5, dernier tiret : « Reste ouvert : une réponse à l'heure encore en cours d'écriture à 18h00 pile […] Game design en juge » est périmé. Écrire : « tranché au point 9 ».
- « Décisions touchées » : ajouter « point 9 : précise le point 4 a et la lettre du point 2 ; touche le point 5 (le joueur peut écrire des places à plus d'une lecture ; il n'ajoute toujours que des lignes) ; règle 6, D-010 point 1, D-011, D-065 point 1, D-043 tenus ».
- CONTRAT partie 3, ligne des cartes : « parmi les réponses enregistrées avant 18h00 » devient inexact dès qu'une réponse à l'heure peut être enregistrée après. À mettre dans la liste « à compléter » déjà ouverte.

**7. Vocabulaire.** Dans le point 9 comme dans la lettre : « fermée avant 18h » (règle 6) plutôt que « à l'heure », absent de `regles.md` ; « enregistrée » plutôt que « écrite » ou « visible ».

**Laissé tel quel, interprétation raisonnable :** `produit.md` ne change pas (Game design). Sa phrase « elle se fixe la première fois que tu ouvres le jeu à partir de 18h » simplifie, et renvoie déjà à `regles.md` pour le détail.

## Décisions antérieures touchées

- **D-187 point 4 a et point 2** : précisés par le point 9, signalé par lui. **Point 5** : touché, non signalé (correction 6).
- **Règle 3** : une exception de plus dans sa lettre. **Règle 8** : sa lettre dirait le contraire sans la dernière phrase de la lettre corrigée.
- **Règle 6, D-010, D-011, D-043, D-065, D-126 point 5 e** : tenus.
- **D-115 point 22, D-110 point 3, D-102 point 1** : appliqués ; renvoi à corriger (correction 4).

## Limites

- **Lecture partielle, en 15 minutes.** Lus : le point 9 et D-187 en entier, D-010, D-011, D-043 point 2, D-065, D-102, D-110, les règles 1 à 20 de `regles.md` (jusqu'à J8), les trois sources demandées, le constat M1 de la première revue, la partie 3 du CONTRAT. Ni `decisions.md` ni `projet.md` relus en entier cette fois. J'ai cherché dans `decisions.md` « 18h pile », « se fixe », « 18h10 », « course de 18h » : aucune autre décision ne parle de ces secondes. D-166 point 3 (« la course de 18h ») concerne l'import des textes ; je n'en ai lu que le titre.
- **Rien n'est vérifié dans le code.** La correction 5 (places des autres proches) et la dernière phrase de la lettre corrigée reposent sur les rapports.
- **Juridique n'a pas été consulté sur le point 9.** Je n'y vois pas de donnée nouvelle ; si Back-end garde un instant ou un compteur (Game design en évoque deux), son avis redevient dû.
- **Non mesuré** : la fréquence du cas. À observer avec de vraies personnes : la part des réponses données dans la dernière minute, et celle des ouvertures dans les premières secondes après 18h.

Fichiers :
- docs/decisions.md (D-187, lignes 4433 à 4509 ; point 9, lignes 4493 à 4497)
- docs/etape-6/regles.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-game-design.md
- docs/etape-6/rapports/depart-en-journee-corrections-revue.md
- docs/etape-6/rapports/depart-en-journee-revue-de-code-2.md
- docs/etape-6/rapports/depart-en-journee-revue-de-code.md
- jeu/CONTRAT.md (ligne 634)
