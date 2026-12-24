<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le milieu du cercle, le contraste après l'assemblage : l'avis de la Direction artistique

## Ma recommandation : piste b

- **La couleur reste `#D8CEC4`.** Elle ne change pas.
- **Le test passe à 4,5 pour 1**, mesuré sous le mot sur toute la mention, en 375 × 667 et en 360 × 640.
- **Le test ajoute un calcul fixe.** Il vérifie que `#D8CEC4` sur le point le plus clair du halo donne au moins 4,5. Ce point est le fond `#1C1612` couvert à 38 % par le miel, soit rgb(106, 82, 45), et le calcul donne aujourd'hui 4,74.
  - Ce calcul ne dépend pas de la place du mot. Il échoue si quelqu'un change la couleur, l'opacité du halo ou le miel. C'est lui qui garde ma promesse.
  - S'il existe déjà, il suffit de changer le seuil.

## Pourquoi

- **Le seuil de 6 était une erreur de ma part.** Il faisait d'un objectif de goût (que le mot pèse autant que la légende, mesurée de 6,40 à 7,90) un seuil bloquant. Or ce seuil dépendait de la place du mot, que la mise en page ne garantit pas. Le test a bien fait son travail : il a vu le mot monter. Mais ce déplacement ne gêne aucun lecteur. Le mot reste au-dessus de 4,5 partout, cœur du halo compris.
- **La piste a court après le seuil.** `#DFD6CE` donne 6,02 sur `#5E4829`, soit 0,02 de marge. Le prochain resserrement de quelques pixels remet le test au rouge. Le cran suivant serait l'encre, que j'avais écartée.
- **Votre question sur la piste a.** Avec `#DFD6CE`, le mot reste distinct des cinq ocres : c'est un gris chaud presque neutre, pas un jaune saturé, et c'est un texte, pas un morceau de barre. Il reste aussi distinct de la légende en étain, nettement plus sombre. Le risque est ailleurs : il se rapproche du mot en encre et en gras sous le trait.
  - En clarté perçue, sur une échelle où l'étain vaut 71 et l'encre 94, `#D8CEC4` est à 83, à mi-chemin. `#DFD6CE` est à 86, aux deux tiers.
  - La graisse et la taille séparent encore les deux mots, mais l'écart de couleur se resserre.
- **Le coût de la piste a.** Elle changerait la valeur fixée par D-136 point 1. Il faudrait une nouvelle entrée au journal et un nouveau mot au porteur, pour une deuxième retouche de la même image validée.
- **La piste c est écartée.**
  - Descendre le mot change sa place, que D-130 point 1 (l'image) et D-136 point 1 (« sa place ne change pas ») fixent.
  - Assombrir le halo touche tout l'écran du soir (D-014).
  - Un assombrissement local revient au lit sombre sous le mot, que j'avais écarté parce qu'il ajoute une forme.
- **Une variante est écartée** : un seuil d'alerte à 5. Ce serait un chiffre arbitraire de plus, qui échouerait sur un changement de mise en page sans qu'aucun lecteur soit gêné.

## Un contrôle à ajouter, hors de la question

C'est une hypothèse : si tout le bloc est monté de 20 px (375 × 667) et de 36 px (360 × 640), la légende est montée aussi.
- Elle est en étain, et l'étain n'est pas protégé par construction : il tomberait à 3,31 au cœur du halo.
- Je demande à l'intégrateur de mesurer les mots de la légende après le resserrement, avec un seuil de 4,5, sur les deux tailles.
- L'amphore, en étain, est à mesurer aussi, avec le seuil de 3 d'un dessin.

## Sur un vrai iPhone

Sur l'écran du soir avec l'avis du cercle, à côté de l'image validée par D-130 :
1. Dans une pièce sombre, luminosité basse, comme à 18h en hiver. Puis avec Night Shift, s'il sert le soir : il jaunit l'écran et rapproche les gris chauds des ocres.
2. Le mot paraît-il plus faible que la légende ? Concurrence-t-il le mot en gras sous le trait ? Se lit-il comme une sixième nuance d'ocre ? Je pense que non aux trois, mais je ne l'ai pas vu rendu.
3. Où tombe le mot par rapport au centre clair du halo, sur cet écran-là ? Les tests ne couvrent que deux tailles, et l'iPhone du porteur peut en avoir une autre.
4. Avec « Augmenter le contraste » activé : rien n'est encore prévu pour ce réglage.
5. Une capture et une pipette sous le mot, pour situer la mesure. Le profil de couleur des captures peut décaler les valeurs d'un peu.

## Décisions antérieures touchées

- **Aucune modifiée.** D-136 point 1 tient : même couleur, et « un test la garde ».
- Les chiffres de D-136 point 1 (6,20 et 6,29) datent du lot seul. L'orchestrateur peut noter une précision sous D-136 : 5,79 et 5,56 après l'assemblage, seuil du test à 4,5. Rien de ce que voit le porteur ne change, donc rien à lui dire.
- Cet avis remplace la partie « Le test » de mon avis précédent (`docs/etape-6/rapports/milieu-du-cercle-contraste-da.md`).

## Limites

- **Calculs faits à la main**, à partir des fonds mesurés par l'intégrateur. Je retrouve ses valeurs : 5,79, 5,56 et 6,02, puis 4,74 au cœur du halo. Pour `#DFD6CE`, je calcule 6,26 sur `#5A4628` et 5,13 au cœur. Toutes les mesures viennent de Chromium.
- **L'équilibre avec la légende est un jugement d'œil**, pas une mesure. Je ne l'ai pas vu rendu après le resserrement.
- **Le déplacement de la légende** est une hypothèse : elle n'a pas été mesurée.
- **Lectures faites** : ma définition, D-128, D-130, D-134, D-136, mon avis précédent et la partie 3 du rapport d'intégration (`docs/etape-6/rapports/integration3-partie2-construit.md`). Je n'ai pas relu en entier les quatre documents du socle, pour tenir le délai. Je n'ai rien lu sous `jeu/textes/` ni sous `docs/essai/`.
- **À tester avec de vraies personnes**, pendant les essais à cinq de D-130 point 6. Sur l'écran du soir, luminosité basse, demander : « Lis-moi les mots au-dessus et au-dessous du trait. » Si quelqu'un hésite sur « le milieu du cercle », la question revient à moi.
