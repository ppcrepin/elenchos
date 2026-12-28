<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La variante V2 : la relecture de Cohérence

**Verdict en une ligne.** Compatible avec réserves : V2 précise la troisième exception à D-011 et n'en crée pas une quatrième, le second effet de bord est compatible, mais le premier est mal qualifié — dans une petite manche il dit presque à coup sûr qu'un autre proche n'a pas répondu et qui a écrit la carte — donc V2 peut être construite et mesurée par l'équipe, pas adoptée par délégation tant que cet effet n'est pas fermé ou porté au porteur.

## 1. Précision ou quatrième exception ?

**Précision de la troisième, sous une condition.**

- D-065 point 1 dit : « Un proche partagé sans réponse n'est proposé que dans une seule de mes manches du jour ». Avec V2, il reste proposé dans une seule manche. La lettre de D-065 point 1 tient.
- D-011 (« tous les autres membres sont proposés ») n'est pas plus dérogée qu'aujourd'hui. Pas de quatrième exception.
- Ce qui change est le mode de choix. La cinquième puce de la règle 3 dit « choisie par un tirage invisible ». V2 le remplace, pendant 21 secondes, par un choix forcé (« une manche pas encore ouverte »). C le faisait déjà (D-187 point 9 : « parmi les manches pas encore ouvertes »), par délégation.
- **Condition** : l'invariant 2 du rapport (« aucun proche partagé sans manche alors qu'une de mes manches a des cartes ») doit tenir. S'il casse, on retombe sur V1, qui est bien une quatrième exception.
- **À préciser dans la lettre** : « qui a déjà des cartes » doit se lire après le tirage de la manche qui s'ouvre. Sinon l'autre manche peut n'avoir pour seule carte que celle d'un proche partagé que la règle 3 envoie dans la manche ouverte.

## 2. Second effet de bord (visage absent de la première manche) : compatible

- Livrable : « L'absence d'un visage dans la première manche penche un peu vers "pas répondu", sans le prouver. »
- Fidèle. Trois explications restent possibles (carte servie ailleurs, pas de réponse, enregistrement en cours). Le proche partagé garde sa couverture.
- Le test de D-187 point 9 tient : « aucun écran ne distingue, pendant le délai, un proche sans réponse d'un proche en cours d'enregistrement (D-011) ».
- La règle 3 crée déjà des penchants de même nature (« dans le cercle où son absence viderait la manche »).

## 3. Premier effet de bord (visage partagé montré, donc carte) : réserve de fond

Livrable : « C'est une certitude sur qui a répondu, pas sur qui n'a pas répondu. » **Inexact, par élimination.**

- Règle 8 : « Trois réponses possibles ou moins : toutes sont servies. » Dans une manche de trois cartes ou moins, tout proche qui a répondu a sa carte.
- **Exemple fictif.** Marie est dans « Amis » (Hugo, Léa) et « Famille » (Hugo et d'autres, qui ont des cartes). « Amis » s'ouvre à 18h00:01 avec une carte et deux visages, Hugo et Léa.
  - Aujourd'hui, et avec C : le visage de Hugo peut être là sans réponse (tirage de la cinquième puce). La carte est de Hugo ou de Léa. Marie ne peut pas trancher.
  - Avec V2, borne tenue : un Hugo sans réponse enregistrée ne serait pas montré. Donc la carte est de Hugo, et Léa n'a pas répondu.
- C'est ce que D-065 point 1 veut éviter au Deviner : « ne jamais montrer qui n'a pas répondu ». La couverture retirée n'est pas celle du proche partagé, mais celle des proches d'un seul cercle, que son visage sans carte couvrait.
- C'est aussi une attribution devenue sûre, donc un point. Cela touche « ce qu'on devine », un des quatre termes du critère rappelé à D-187 point 8.
- **Deux atténuations, réelles.**
  - Le joueur ne peut pas vérifier que la borne tenait à l'instant de l'ouverture. Il voit plus tard que l'autre manche a des cartes, pas quand elles ont été enregistrées. C'est donc une quasi-certitude, pas une preuve.
  - Il faut connaître la règle et savoir qu'on a ouvert dans les 21 secondes.
- **Une aggravation, non dite par le livrable.** L'effet ne dépend pas de la rencontre rare (un proche en retard). Il vaut pour toute manche ouverte pendant le délai quand la borne tient, donc chaque soir pour qui est sur Deviner à 18h00:01 avec deux cercles servis.
- Je ne trouve dans les règles lues aucune quasi-certitude de ce genre aujourd'hui. « La règle 3 crée déjà des penchants de ce genre » vaut pour le second effet, pas pour celui-ci.
- Précédent voisin : D-067 a accepté une déduction « dite franchement », par arbitrage de l'équipe, « à dire au porteur, renversable », puis ratifiée (D-069). Il porte sur l'après 18h, pas sur le Deviner.

**Conséquence.** Construire et mesurer V2 n'engage rien : équipe. L'adopter en l'état ne relève pas, selon moi, de la délégation. Deux issues : Game design ferme l'effet (ce n'est pas à moi de dire comment), avec un test dédié ; ou la question va au porteur, en QCM. Le Vérificateur tranche la délégation, comme au point 8.

## 4. Faut-il l'avis de Juridique ?

**Non, aucune décision ne l'exige pour ces deux effets.** À informer d'une ligne.

- D-187 point 6 : la place du jour « peut dire si un proche a répondu à temps : un indice de participation, pas une opinion ». Les deux effets sont de cette nature.
- V2 n'affiche rien de nouveau et, telle que décrite, n'enregistre rien de nouveau.
- L'avis devient dû si la construction écrit une donnée nouvelle (les quatre points de D-187 point 6 s'appliquent alors), ou si les deux compteurs d'UX sont construits (D-187 point 9, déjà écrit).

## 5. Format de Cohérence

- **VERDICT** : Compatible avec réserves.
- **DÉCISIONS MODIFIÉES, signalées** : cinquième puce de la règle 3 (« tirage invisible » remplacé 21 secondes) ; lettre de D-187 point 9.
- **DÉCISIONS MODIFIÉES, non signalées** :
  - Le but de D-011 et de D-065 point 1 est entamé pour les proches d'un seul cercle (partie 3).
  - `docs/produit.md` règle 3 porte la même lettre (« choisie par un tirage invisible ») ; le livrable dit « `produit.md` : non touchés ». C'était déjà vrai de C (« `produit.md` ne bouge pas », D-187 point 9) : simplification à assumer par écrit, pas un fait nouveau.
- **CONTRADICTIONS INTERNES** :
  - « a forcément une carte dedans » contre « Sinon, elle le tire comme aujourd'hui avec C » : sans la borne, le visage est montré sans carte. Correction : « quand la borne tient ».
  - « C'est une certitude sur qui a répondu » (partie 2) contre « des penchants, pas des certitudes » (Limites).
  - « forcément une carte » contre la règle 8 : avec quatre réponses possibles ou plus, il a sa place dans la manche, pas forcément une carte servie. Correction : « a forcément une réponse enregistrée, placée dans cette manche ».
- **LIGNES ROUGES** : aucune touchée dans ce que j'ai lu (§9 non relu, voir Limites).
- **STATUTS INEXACTS** : « une exception déjà arbitrée par l'équipe (D-065 point 1, ratifiée par D-069) ». Depuis D-069, elle vaut « comme des décisions du porteur ». Correction : « décidée par le porteur (D-069) ». Cela pèse dans le jugement de délégation.
- **VOCABULAIRE** : rien à signaler.
- **HORS SOURCES** : « rare » (hypothèse, dite comme telle) ; gain de V2 (inconnu, dit comme tel). Aucune invention.

## Décisions antérieures touchées

D-011 (but), D-065 point 1 et D-069, règle 3 cinquième puce (`regles.md` et `produit.md`), règle 8 (« toutes sont servies »), D-187 points 6, 8 et 9. Aucune modifiée par cette relecture.

## Limites

- **Lecture partielle, en 10 minutes.** Lus : ma définition, le rapport de Game design, D-011, D-065 à D-069, D-187 en entier, les règles 3 et 8 et la section 8 de `regles.md`, la règle 3 de `produit.md`. Non lus en entier : `decisions.md`, `projet.md` (dont le §9), `vision.md`. Non lus : D-102, D-110 point 3, D-115 point 22 (je m'appuie sur leur résumé dans D-187 point 8), ni le code.
- **L'exemple de la partie 3 est raisonné sur le papier**, sur deux cercles et une manche d'une carte. Back-end doit le rejouer : c'est un test à ajouter (pendant le délai, un visage partagé montré ne doit pas suffire à désigner l'auteur d'une carte ni un proche sans réponse).
- **Je n'ai pas vérifié si un départ en journée peut casser l'invariant 2** après le délai (l'autre manche perd sa seule carte avant d'être ouverte ; le proche placé là n'est plus proposé nulle part). Ce reste me paraît exister déjà avec D-187, sans V2 ; à confirmer par Game design.
- **Je ne sais pas si les joueurs peuvent connaître la règle.** Si `regles.md` reste interne, l'effet ne sert qu'à l'équipe et au porteur, qui jouent aussi.
- **Le jugement « pas délégable en l'état » est le mien.** Le Vérificateur peut le lire autrement, comme au point 8.
- À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 avec deux cercles servis, puisque c'est elle, et non la rencontre rare, qui mesure l'exposition au premier effet.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/coherence.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-perte-game-design.md
- docs/decisions.md (extraits)
- docs/etape-6/regles.md (extraits)
- docs/produit.md (règle 3)
