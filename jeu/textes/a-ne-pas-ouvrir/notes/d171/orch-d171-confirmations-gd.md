<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-171, trois confirmations de Game design

## 1. Point 4 : si un contrôle échoue sur l'ordre admis

**Oui, je confirme la phrase du Vérificateur.** Si on tirait de nouveau parce qu'un contrôle non écrit d'avance a échoué, on choisirait parmi des ordres déjà vus. C'est ce que D-171 point 2 interdit.

**Je propose une précision avant le tirage, pour que ce cas reste rare.**
- La vérification inclut aussi la confirmation de D-164 point 4 : aucune fenêtre lue par la mesure n'a un écart de deux, pour aucune des trois formes, à chaque fin de lot possible.
- Elle porte sur les formes que l'ordre connaît déjà. Le premier mot du titre sera mesuré lot par lot, quand les fiches seront écrites.
- Ainsi, un ordre qui échoue n'est pas admis, et on passe à la graine suivante, sans que personne décide. C'est écrit avant le tirage, et ce n'est réglé sur aucun ordre vu.
- Les lignes de D-170 point 8 et de D-164 point 6 deviennent vraies par construction.
- **Le contrôle du côté**, lui, est la vérification. Sur un ordre admis, il ne peut pas échouer. Ce qu'il compte en plus n'a pas de seuil : c'est le prix déjà accepté (D-170 point 4), une information, pas un échec.
- **Si aucun ordre n'est admis sur 20 graines,** le point revient à Game design (D-171 point 2, inchangé).

**Ce qui reste couvert par la phrase du Vérificateur, et ce que je fais :**
- **Une erreur d'outil.** Exemple : l'ordre admis ne respecte pas la règle écrite, ou le contrôle complet trouve un bloquant. On corrige l'outil pour qu'il suive la règle écrite, sans changer la règle. On reprend à la graine suivante, jamais vue.
- **Un cas que la règle écrite ne prévoit pas.**
  - J'écris la condition qui manque, et l'orchestrateur l'inscrit au journal. Elle est versée par un commit daté, avant la graine suivante.
  - On reprend à cette graine, et on garde le premier ordre admis.
  - Je ne regarde pas les ordres déjà vus pour écrire cette condition.
- **Un cas qui demanderait de relâcher D-028 ou D-162 :** il va au porteur (D-159 point 6).
- **Dans aucun cas,** on ne prend un ordre déjà vu, même s'il passe.

## 2. Point 6 : le levier de D-159 point 1

**Ce n'est pas exact à la lettre.**
- D-159 point 1 dit : « entre deux textes qui tiennent toutes les règles pour la même case ». La lettre ne dit pas « du même côté ».
- La phrase n'est vraie que si chaque case porte son issue. C'est ma lecture, parce que Contenu a mesuré le côté sur les cases prévues. C'est à faire confirmer par Contenu, par oui ou par non.

**Ce que je propose : passer D-159 point 1 de « Tiennent » à « Précisées ».** Formule :
« D-159 point 1 : les deux textes entre lesquels le levier choisit ont l'issue de la case ; le levier ne change donc jamais l'ordre des issues tiré. »

Si Contenu répond qu'une case ne porte pas son issue, la même phrase restreint le levier aux textes de même issue. Cela reste un arbitrage de l'équipe, à ratifier.

## 3. Point 3 : les changements au milieu du lot, et les fenêtres de la mesure

**On ne refait pas la vérification stricte pour un changement au milieu du lot.** Tirer de nouveau tout l'ordre pour un seul changement serait disproportionné. Cela rebattrait aussi les soirs que personne n'a touchés.

**Deux règles à la place :**
- **Le remplaçant garde l'issue de la case.** C'est vrai pour le remplaçant d'un retrait, pour une réserve qui devient texte du jour, et pour un texte déplacé. Un texte de cette issue qui tient toutes les règles est pris d'abord, et l'ordre tiré reste intact. Cela découle du point 2.
  - S'il n'y en a pas, l'autre issue est permise : un soir vide ne protège personne.
- **Toute version de la table qui change l'issue d'un soir pas encore en ligne passe la mesure avant sa mise en ligne.**
  - C'est le cas d'une issue corrigée, d'un remplaçant de l'autre issue, ou d'un décalage d'un rang.
  - Elle passe la mesure tout de suite, pas « au lot suivant ».
  - Dès un écart de deux, le point revient à Game design avant la mise en ligne.
  - Seule exception : une correction de fond, qui n'attend jamais (D-164 point 3). Game design relit alors après coup.
  - Une version qui ne change aucune issue n'a rien à mesurer. C'est le cas de l'échange où rien ne bouge (D-159 point 3).
- **Ce que cela précise :** D-171 point 6, sur D-097 point 3. Le décalage est mesuré avec la version qui le porte, plutôt qu'au lot suivant.

**Les fenêtres de la mesure, une fois des soirs mis en ligne :**
- **Les mêmes que pour les formes** (D-170 point 3) : les fenêtres complètes, et celles qui finissent au plus 7 jours après le dernier jour écrit.
- **Tous les soirs y comptent, ceux déjà en ligne compris.** C'est ce que le joueur vit. Les « soirs d'avant » peuvent être en ligne. Un jour sauté ne compte pas, et n'est pas un soir d'avant.
- **Seules les fenêtres qui contiennent au moins un soir pas encore en ligne peuvent renvoyer à Game design.** Une fenêtre toute en ligne est passée : Contenu la note, sans plus.
- **La réponse par défaut de Game design** vaut quand l'écart vient des soirs déjà en ligne et que la partie à venir passe la vérification : on accepte, sans nouveau tirage. Ce creux finit de lui-même, à mesure que ces soirs sortent de la fenêtre. C'est la logique de D-164 point 4.
- **La vérification et la mesure ne lisent pas la même chose, et c'est voulu.**
  - La vérification est stricte. Elle ne porte que sur les soirs à venir, sur les fenêtres qui en comptent au moins 14 (D-171 point 2, inchangé).
  - La mesure est tolérante d'un texte. Elle porte sur ce que le joueur vit.
  - C'est la même logique que pour les formes : stricte à l'entrée, tolérante à la mesure.

## Décisions touchées
- **D-171 point 2 : précisé, avant tout tirage.** La vérification comprend la confirmation de D-164 point 4, sur les formes que l'ordre connaît.
- **D-171 point 4 : confirmé,** avec les trois suites du point 1.
- **D-171 point 3 : précisé** : le remplaçant garde l'issue de la case ; la mesure se fait avec chaque version qui change une issue ; les fenêtres sont celles de D-170 point 3 ; la réponse par défaut est donnée.
- **D-171 point 6 :** D-159 point 1 passe en « précisée » ; la parenthèse sur D-097 point 3 change.
- **Tiennent :** D-028, D-159 point 3, D-164 point 3, D-170 point 3.
- **Le portrait n'est pas touché.** Rien ne va au porteur.

## Limites
- **« La case porte son issue » est ma lecture du plan.** Contenu la confirme, par oui ou par non, avant le tirage.
- **J'ignore la part des graines que la vérification élargie écartera.** Si aucune ne passe sur 20, le point revient à Game design.
- **Les fenêtres où se joignent les soirs en ligne et les soirs à venir** ne sont vues qu'à la mesure, avec la tolérance d'un texte. C'est un reste connu.
- **Raisonnement fait à la main.** Je n'ai rien écrit dans le dépôt. Cohérence et le Vérificateur relisent avec le modèle de D-071.
