<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le Pas de Côté d'avant la mise en ligne : l'avis de Game design

## Ma recommandation

Je recommande l'option 1 de Back-end, étendue au Sans-Faute : aucun badge rare n'est écrit pour une révélation que la nouvelle version n'a pas servie dès 18h, par aucun chemin.

**Pourquoi, pour un cercle de famille**
- **C'est déjà la lettre de la règle 14.** Le Pas de Côté « s'annonce à la révélation de ce texte », et c'est seulement « ensuite » qu'il vit comme un titre. Pour Le Sans-Faute, la règle dit « après son annonce ». Un badge qui n'a jamais été annoncé n'a donc pas à vivre comme un titre. L'option 1 ne change pas la règle. C'est l'option 2 qui s'en écarterait.
- **À 90 secondes.** Chacun relit exactement la révélation de la veille. Rien n'apparaît sans explication dans Moi ni sous un visage.
- **À une semaine.** Le premier Pas de Côté de l'histoire du jeu arrive avec son écran, devant tout le cercle, à 18h. Ce premier écran apprend au cercle ce que veut dire le badge. Si le premier qu'il croise est un mot posé sous le visage de Léa sans explication, c'est cette version-là que la famille retient.
- **À trois mois.** Le badge garde un seul sens : tout Pas de Côté est un badge que le cercle a vu tomber à 18h. Mes titres reste la liste de moments vécus.
- **Ce qu'on perd** : au plus quatre Pas de Côté et un Sans-Faute mérités selon la règle. Personne ne le sait, puisque l'ancienne version ne les calculait pas : la perte n'est pas ressentie. Hypothèse : si le premier curseur net vient vers la septième semaine (D-106 point 6), il est probable que personne ne remplisse la règle du Pas de Côté ces jours-là. Je ne connais pas les dates d'arrivée des joueurs.
- **Le badge le plus sensible.** Le Pas de Côté apprend au cercle le côté d'une réponse (`docs/produit.md`, réserve sur la règle 14). Hors de sa révélation, il n'est plus qu'une étiquette sur l'opinion de Léa, pour un texte de la semaine passée. Dans une famille, c'est la pire forme de ce badge.

**Les options écartées**
- **Option 2 (accepter)** : jusqu'à quatre badges muets, dans Moi et sous les visages. Elle fausse aussi le premier mois du compte « Pas de Côté annoncés, par mois » (D-052 point 2).
- **Option 3 (seulement la révélation du moment)** : dans un même cercle, trois joueurs vivent trois choses différentes. Et elle échoue sur la question 2 (plus bas).
- **Une annonce de rattrapage le lendemain** : un écran et des mots nouveaux pour un événement qui n'arrive qu'une fois. Ce n'est pas rentable.

## La règle à coder

> **Le premier jour des badges rares.** Le Pas de Côté d'un texte n'est écrit que si la révélation de ce texte a commencé à 18h sous une version qui le calcule. Le Sans-Faute d'une semaine n'est écrit que si la révélation de son dimanche a commencé à 18h sous une version qui le calcule. Avant ce jour, rien ne s'écrit, par aucun chemin : ni le planificateur, ni la lecture de la révélation, ni un recalcul des titres de la semaine. Seul compte le moment de l'annonce. La date des réponses et des cartes ne compte pas : la semaine du premier Sans-Faute compte en entier, cartes révélées par l'ancienne version comprises.

- **Le premier jour** est le jour de jeu du premier 18h qui suit la fin de la mise en ligne. Il est daté par le jour de jeu, comme les versions de textes (D-126 point 5 e).
- **Mieux vaut une date trop tardive que trop précoce.** Trop tard, un badge que personne n'attendait se perd sans bruit. Trop tôt, le problème revient. Si la mise en ligne glisse, la date glisse avec elle.
- **Retour arrière** : si un retour à l'ancienne version enjambe un 18h, le premier jour passe après la remise en ligne.
- C'est le moyen de rendre vrai le commentaire du code, « le calcul rend ce que la révélation a montré ou montrera ». Le choix de l'outil revient à Back-end : une date écrite, ou relevée au démarrage.

**Exemple daté** (cercle, prénoms et réponses fictifs). Le cercle « Famille » réunit Léa, Paul et Sami. La mise en ligne a lieu le mardi 29 décembre 2026 à 10h. Le premier jour du Pas de Côté est le mardi 29. Le premier dimanche du Sans-Faute est le 3 janvier 2027.
- **Dimanche 27, 9h.** La réponse de Léa remplit la règle du Pas de Côté. À 18h, l'ancienne version fige les titres de la semaine. Sami n'a fait aucune erreur de la semaine, mais il n'y a pas de Sans-Faute.
- **Lundi 28, 18h05.** L'ancienne version sert la révélation du texte de Léa. Léa touche « Finir ». Paul ferme sur les auteurs. Sami n'ouvre pas.
- **Mardi 29, 10h.** Rien ne s'écrit pour les révélations du 25 au 28. Aucun Sans-Faute pour la semaine close le 27, ni maintenant ni plus tard.
- **Mardi 29, dans la journée.** Le Moi de Léa ne change pas, et il n'y a rien sous son visage. Paul rouvre à midi : il reprend sur les auteurs, et « Suivant » ne montre aucun écran de badge. Sami lit la révélation à 15h comme les deux autres l'ont lue. Tous trois ont vu la même chose.
- **Mardi 29, 18h.** Première révélation qui calcule le badge. Si la réponse de Paul au texte du lundi remplit la règle, chacun voit à son étape « Badge rare · Famille » et « Paul décroche Le Pas de Côté. ». Le badge vit ensuite comme un titre, pour chacun une fois vu annoncé (D-115 point 22).
- **Dimanche 3 janvier, 18h.** Sami n'a fait aucune erreur ni passe de la semaine, y compris sur la carte révélée par l'ancienne version. Son Sans-Faute s'annonce normalement.
- **Même jour, mise en ligne à 20h.** Le premier jour devient le mercredi 30. La révélation du mardi 29, lue sous l'ancienne version, reste sans Pas de Côté.

## Question 2 : le joueur qui avait touché « Finir »

Avec les options 2 ou 3, une fois la règle « vu annoncé » branchée, il voit le badge partout, sans l'avoir jamais vu annoncé.
- **Ce que j'ai lu.** Pour la fonction qui dit ce que le joueur a vu, la marque « fin » vaut « tout est vu ». Cela inclut une étape ajoutée après coup, ici l'étape du Pas de Côté. Les jours avant le jour révélé comptent aussi comme vus. Je l'ai lu dans une copie de travail (`(copie de travail d’un agent) jeu/src/serveur/routes/revelation.ts`, l. 815-836).
- **Léa, mardi 10h01.** Le badge de la révélation du 28 paraît dans son Moi et sous son visage. Elle n'a jamais eu son écran, et rien ne l'invite à toucher « Revoir ». Tout membre qui avait touché « Finir » le voit de même sous le visage de Léa.
- **Paul**, arrêté sur les auteurs : le badge reste caché jusqu'à ce qu'il atteigne l'étape. S'il ne rouvre pas, il le voit mardi à 18h sans annonce (D-116 point 4 b).
- **Les trois révélations d'avant** comptent comme vues. Avec l'option 2, leurs badges paraissent tout de suite, chez tous.
- **En résumé**, la règle branchée ne protège pas ce cas, et elle donne l'illusion de le protéger.

L'option 1 tient ce cas par construction. Aucun badge n'existe pour une révélation servie par l'ancienne version, donc la règle n'a rien à filtrer. Dès le premier jour, toute révélation qui porte un Pas de Côté l'a porté dès 18h.

## Décisions touchées

- **Règle 14** (D-052 ; `docs/produit.md`) : tenue, c'est sa lettre. L'option 2 s'en écarterait.
- **D-115 point 22**, dans sa lettre modifiée par D-116 point 4 a, et **D-116 point 4 b** : tenus. L'option 1 est la seule où la règle branchée tient le jour de la mise en ligne.
- **D-116 point 4 c** : la limite du Fidèle entre 18h00 et 18h11 ne change pas. C'est le même mécanisme, « fin » vaut tout vu.
- **D-052 point 2** (le compte des Pas de Côté annoncés) : reste exact.
- **D-102 point 2 et D-126 point 5 e** (les heures) : inchangés. Le matin reste préférable, car le premier jour tombe alors le soir même.
- **D-066 point 1** : non touché.
- **Lecture proposée** : c'est un choix courant (D-102 point 1), pas un changement de règle (D-110 point 3). Ni la règle ni ce qui s'est révélé ne change.
- **Ligne au porteur, après coup** : « Le jour où la nouvelle version part, le jeu ne donne aucun badge rare pour les soirs déjà passés. Personne ne verra donc un badge qui ne lui a pas été annoncé. Le premier peut arriver le soir même. »
- **QCM prêt si Cohérence lit un changement de règle** :
  - Rien avant le premier soir de la nouvelle version (Recommandé) : personne ne voit un badge sans l'avoir vu annoncé, et personne ne sait qu'il l'aurait eu.
  - Les donner quand même : ils sont mérités selon la règle, mais paraissent une fois sous les visages sans annonce.
  - Seulement celui du soir même : moins de badges muets, mais qui avait tout lu le trouve sans l'avoir vu.

## Limites

- **Lu, pas joué.** Ma lecture de la marque « fin » vient d'une copie de travail, pas forcément de celle qui part (`a60aed4`). Back-end doit la confirmer.
- **Le Sans-Faute n'a pas été suivi par Back-end.** Il faut un test pour vérifier qu'aucun chemin (titres passés, recalcul) n'écrit celui de la semaine close le 27.
- **Une fuite possible hors mise en ligne** (hypothèse) : une première lecture ne trouve aucun Pas de Côté, puis une réponse en retard (jusqu'à 18h10) en crée un. Un joueur qui a déjà touché « Finir » le verrait alors sans annonce, comme pour le Fidèle. À vérifier par Back-end.
- **Les écrans de l'iPhone et de Chrome.** L'annonce du premier jour suppose qu'ils dessinent l'étape du badge. C'est une hypothèse de Back-end.
- **Le test à faire.** Rejouer le scénario daté sur une base jetable. Aucun test avec de vraies personnes n'est utile pour un événement qui n'arrive qu'une fois.
