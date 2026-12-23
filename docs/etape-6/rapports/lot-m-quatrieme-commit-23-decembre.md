<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot M : quatrième commit du 23 décembre

J'ai fait le commit `9d931b8` sur la branche `worktree-agent-a2cd7a2d39e49a65a`, par-dessus `3f055aa`. Rien n'est poussé. Un seul fichier change : `docs/etape-6/mots-jeu-entier.md`. La partie 17 gagne cinq sections, de 17.7 à 17.11, et les limites passent en 17.12. Les parties 2, 6.2, 9.1, 10.1, 10.5, 10.6, 12, 13 et 15.3 sont mises à jour. Cohérence et le Vérificateur n'ont rien relu de ce commit.

## Le curseur d'un proche (point 1)

- **La phrase de Juridique est placée mot pour mot** dans « Qui voit quoi », juste après la ligne du portrait (partie 10.1).
  - « Ses surprises », que Juridique plaçait juste après la ligne du portrait, descend donc d'un rang. Les deux lignes restent avant « Tes trois premières réponses ».
  - Partie 10.6 : la phrase est vraie si la page passe au présent pour le portrait vu par le cercle.
  - Les deux conditions de Juridique y sont rappelées. Rien ne doit rendre la comparaison facile sur l'écran d'un proche, et cette règle s'ajoute à la partie 2. Rien ne doit bouger avant 18h.
- **Mesuré**, sur les treize lignes, avec la variante B de Quitter, la plus longue :
  - **dans les Réglages : 5 écrans avec la ligne comme sans elle.** L'écran le plus plein fait 560 points sur 583 ;
  - **dans la feuille de la carte : 6 écrans au lieu de 5** ;
  - aucune ligne n'est coupée ;
  - j'estimais cette partie à 6 écrans dans les Réglages : l'estimation des autres parties est peut-être un peu haute.

## La marque et `VUS.cercle_quitte` (points 2 et 3)

- **La troisième phrase revient, avec un écart à dire.** J'ai écrit « Elle part dès que tu es de nouveau dans un cercle. » et non « Il part ». Le sujet est maintenant « une marque » : « Il » serait une faute.
  - Partie 10.6 : la phrase est vraie si le lot 7 construit le retrait de la marque.
- **`VUS.cercle_quitte` devient « tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand) »**, avec votre raison : le journal des départs garde le cercle et la date. Les parties 10.1, 12 et 17.7 sont mises à jour.
- **La ligne de la marque ne promet rien de plus** : elle ne décrit que la marque.
  - Une limite pour Juridique : la page ne parle pas du journal des départs en tant que tel. Seule la ligne des copies de secours en suppose l'existence.

## La ligne des invitations (point 4)

Elle s'affiche toujours et le serveur n'a pas de champ à ajouter. Les parties 6.2 et 17.9 sont mises à jour.

## Les trois points du lot 5 (point 5)

- **La surprise garde la virgule** : « {titre} : {position}, {raison} ». Sans raison, la ligne finit par « …, aucune des quatre raisons ».
- **« cette semaine » ne suit qu'un titre.** Voici ce que montrent les maquettes :
  - 4.3 : sous le visage de Hugo, seulement « Le Devin cette semaine » ;
  - 4.2 : sous les visages, les titres sans « cette semaine » (« Le Devin », « Le Fidèle · Le Pont ») ;
  - aucune des deux ne dessine un badge sous un visage.
- **Les pages des paires prennent « Suivant › » et « ← Retour ».**
- Les parties 2, 9.1, 15.3, 17.4 et 13 sont alignées : la virgule n'est plus un écart à la maquette.

## Répondre, moins de trois membres (point 6)

- **« Il faut trois joueurs pour deviner. » est gardé**, et l'écart à 1.12 est noté pour votre message.
- **Une réserve, à dire franchement.** La seconde maquette ne montre cette phrase que sur l'attente d'un cercle incomplet (capture `07-attente-incomplet-se.png`).
  - Sur Répondre, son code garde la phrase de 1.12 (`maquette-aujourdhui.patch`, l. 246).
  - Aucune capture ne montre Répondre dans un cercle de moins de trois membres.
  - Le message au porteur doit donc décrire cet écran en mots, ou être accompagné d'une capture de plus.

## Le dimanche (point 7)

**Aucun mot ne change.** J'ai vérifié les cinq endroits concernés :
- sous les visages, rien ou le tempérament seul, comme Thomas sur la maquette 4.2 ;
- la ligne « Surprise de la semaine », qui n'a pas d'état vide ;
- l'écran d'un proche ;
- Mes titres, où « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. » reste vrai ;
- les titres passés.

Pour qui a refermé la révélation, « Finir la révélation › » est déjà sur Aujourd'hui.

## Limites

- J'ai mesuré dans Chrome, en 375 × 667. Je n'ai mesuré ni le texte agrandi, ni Chrome sur un petit Android.
- La règle du dimanche est lue contre les mots, pas contre le code.
