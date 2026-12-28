<!-- Confirmation de Cohérence sur la lettre figée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La lettre figée du critère : la confirmation de Cohérence

**Confirmée sauf : trois précisions de mots (articles 13, 12 et 9) et une réserve de statut sur le futur QCM, qui ne touchent ni le critère ni la règle de décision. Back-end peut suivre l'article 14.**

Lettre relue : `docs/etape-6/rapports/depart-en-journee-critere-lettre-figee.md`.

## Mes réserves, une par une

| Réserve | État | Article |
|---|---|---|
| La fréquence : un quatrième chiffre, monde par monde, dans la ligne au porteur | Fermée | Article 8, chiffre 4 |
| Un contrôle planté de fuite par le seul moment | Fermée | Articles 11 et 12 (V3) |
| Les genres fixés avant le chiffre | Fermée, avec un ordre en plus | Article 7 |
| Trou 1 : vue finale absente de la référence | Fermée | Article 5 |
| Trou 2 : tous les tirages, des deux côtés | Fermée | Articles 1 et 4 |
| Trou 3 : l'état de chaque cercle dans Aujourd'hui | Fermée | Article 2 |
| Une seconde heure d'ouverture, une relecture entre les deux | Fermée | Article 3 |
| La réponse enregistrée après le délai | Fermée en partie | Article 1 ; une ouverture à 18h00:22 avant la réponse tardive n'est pas jouée, nommé en limite |
| Départ pendant le délai, jour d'une entrée, jour de la mise en ligne | Non fermée, nommée | Limite pour le départ ; article 10 pour les deux autres, au test d'égalité seulement |
| Le presque sûr | Non fermée, nommée | Limite ; c'est ce que je demandais |
| L'écart 8 contre 10 | Fermée sous condition | Article 14, point 1 : Back-end répond avant tout chiffre |
| La référence repose aussi sur D-187 point 2 et sur l'ordre du moteur | Fermée | Article 1 |
| « La règle 3 l'aurait gardée » | Fermée | Partie 5, point 1 ; la contradiction interne tombe avec |
| « Déjà nommé dans D-187 point 9 » | Fermée | Partie 5, point 2 ; article 7, genre « auteur désigné » |
| La lettre de C resserrée ; l'autre « nulle part » non délégable | Fermée | Partie 4 ; article 9, second compte |

Le refus d'un chiffre en « univers restreint » est compatible avec ma relecture : je ne le demandais pas, je demandais qu'on explique l'écart.

## Trois précisions de mots, avant de rejouer

1. **Article 13, deuxième puce.** « Zéro exigé […] au chiffre 1, compté sur les mondes sans réponse en vol » peut se lire comme l'univers restreint que la partie 3 refuse.
   - L'article 4 dit : « Les certitudes se calculent toujours sur toutes les combinaisons. »
   - Correction proposée : « au chiffre 1, les certitudes calculées sur tous les mondes (article 4), et seules comptées les paires dont le monde n'a ni réponse en vol ni réponse tardive ».
2. **Article 12.** V3 ajoute un visage à une manche déjà ouverte, alors que l'article 2 dit qu'une manche ouverte garde ce qu'elle montrait.
   - C'est voulu pour une variante faussée, mais ce n'est pas écrit.
   - Correction proposée : « dans V3, la phrase de l'article 2 ne s'applique pas ».
3. **Article 9, premier compte.** Il se mesure contre le calcul unique du moteur, pas contre la règle 3 (partie 5, point 1).
   - Il reste bloquant à bon droit : c'est la lecture du Vérificateur au point 8 de D-187, qui touche « ce qu'on devine ».
   - La ligne ou la question au porteur doit dire « le calcul unique », jamais « la règle ».

## Contradictions avec D-187 ou D-065 point 1

**Aucune dans la lettre.** D-065 point 1 est tenu : il reste le critère bloquant, non délégable (article 6 ; partie 4).

Deux changements à D-187 point 9 sont signalés par la lettre et doivent être inscrits au journal :
- **La délégation est resserrée.** Le point 9 dit que Cohérence maintient la délégation pour le reste ouvert et que « le Vérificateur en jugera ». L'article 13 rend bloquantes les manches sautées que le calcul unique aurait gardées. C'est la suite prévue par le point 9, pas un écart.
- **La lettre pour la règle 3 change** (partie 4), et une phrase s'ajoute au reste ouvert (partie 5, point 2).

**Une réserve de statut, hors critère.** La partie 3 renvoie UX aux trois options du premier rapport de Game design pour le futur QCM. Deux d'entre elles ne peuvent pas revenir sans que ce soit dit :
- **« Un court écran d'attente »** est la construction A, écartée au point 9 de D-187 (écran vide jusqu'à 21 secondes, passage chez Apple, versions installées non couvertes). Elle doit être présentée comme écartée, avec ses raisons.
- **« Revenir au comportement d'avant »** rétablit le défaut confirmé au point 1 de D-187, contraire à la règle 3 et à D-010 point 1, si elle désigne le code d'avant D-187. Si elle désigne D-187 sans délai, elle rétablit le recul de 13,9 %. Le QCM doit dire lequel.

## Limites

- Lu cette fois : la lettre figée seule. Je n'ai pas relu le rapport du Vérificateur qu'elle cite, ni le code.
- Je n'ai pas vérifié que le modèle de Back-end peut jouer les cinq cas de l'article 1 et tous les tirages. La lettre prévoit de réduire les familles si le coût l'interdit.
- « Cela existait avant D-187 » (partie 5, point 2) est déduit du fonctionnement de l'ancien code, pas testé.
- V3 reste raisonnée sur le papier, par moi comme par Game design.
- Un départ pendant le délai reste hors du critère. Rien ne dit qu'il ne fuit pas.
- À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 avec deux cercles et un proche partagé.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
