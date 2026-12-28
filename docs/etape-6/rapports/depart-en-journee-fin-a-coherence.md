<!-- Cohérence, la fin a précisée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La fin a précisée : la confirmation de Cohérence

**Confirmé sauf : l'avenant doit dire que cette précision tranche entre deux phrases de l'article 3 qui se contredisaient, et que dans les mondes concernés la fin a « sans relance » n'est plus jouée du tout.**

Texte relu : `docs/etape-6/rapports/depart-en-journee-double-refus-game-design.md`, partie 2, comparé à l'article 3 du texte unique (`docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md`).

## Pourquoi c'est une précision, et pas une version de plus

- **L'article 3 disait déjà les deux choses.**
  - Après un refus : « Marie voit l'écran vide, puis ferme et rouvre l'application cinq secondes plus tard », et « la même règle dans tous les horaires ».
  - Fin a : « Aucune demande entre 18h00:21 et 18h01. »
  - Quand la relance tombe après 18h00:21, les deux phrases se contredisent. Le moteur a dû choisir. Il a choisi la règle dite valable « dans tous les horaires ».
- **C'est la lecture cohérente.** Sans relance, l'écran reste vide. La fin a dit pourtant que les manches restantes « sont validées et ouvertes à 18h01 ». Sur une application non corrigée, cela suppose une relance de toute façon.
- **C'est sévère.** Le calcul d'après le délai est joué avant la réponse tardive de 18h00:30, sur un chemin que la fin a ne jouait pas.
- **Les articles 4, 5, 6 et 13 ne bougent pas.** Aucun chiffre du critère n'existe encore.

## La réserve

- **Ce n'est pas un ajout pur, c'est un remplacement.** Dans les mondes où l'écran est vide après 18h00:16, le chemin « Marie attend jusqu'à 18h01 » n'est plus joué. Je le juge sans objet, pour la raison ci-dessus. L'avenant doit le dire, comme les autres retraits l'ont été.
- **Ligne proposée pour la table des sens :** « Fin a : la relance après un écran vide a lieu même après 18h00:21 | Article 3 | Moteur d'horaires ; Game design ; Vérificateur | Durcit ; tranche entre deux phrases de l'article 3 ; la fin a sans relance n'est plus jouée dans ces mondes ».
- **L'avenant est daté et inscrit avant le premier chiffre**, comme le demande Game design.

## Contradictions

Aucune avec D-187 ni avec D-065 point 1. La précision ne touche que ce que le modèle joue.

## Limites

- Je n'ai lu ni le rapport de Back-end sur le moteur d'horaires, ni la puce « Le double refus de la base, jugé » du journal, ni l'avis du Vérificateur. Je ne confirme donc pas que le journal dit juste sur ce point.
- Je n'ai pas jugé la partie 1 de la note (le double refus de la base) : elle n'était pas demandée. Ma question de la relecture précédente y trouve une réponse, sous réserve de la troisième vérification que Game design demande.
- Je n'ai pas vérifié les trois autres choix du moteur.
- « Sévère » est raisonné, pas mesuré.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
