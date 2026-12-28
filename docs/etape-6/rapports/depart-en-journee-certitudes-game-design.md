<!-- Jugement de Game design sur le critère, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test « aucune certitude nouvelle » : le jugement de Game design

**Recommandation en une ligne.** Mon critère était mal posé : le bon se lit par écran, contre la règle 3 validée et non contre l'ancien code, et il ne bloque que sur « il n'a pas répondu » ; on ne retouche pas C, Back-end rejoue et classe, et la délégation ne se juge qu'après ce second chiffre.

Je ne peux pas dire aujourd'hui que les 155 sont acceptables. Je peux dire pourquoi le chiffre actuel ne permet pas de trancher, et ce qui le permettra.

## 1. Quel critère est le bon

**Mon critère avait deux défauts. Back-end a raison : aucun code qui fige la journée ne peut le tenir à la lettre.**

- **La référence était fausse.** L'ancien code n'est pas la norme. Il faisait bouger des visages dans une manche ouverte, ce que D-187 corrige. Un visage qui bouge trahit lui-même quelque chose : C fait perdre 3 465 certitudes de l'ancien code pour 302 gagnées.
- **La comparaison se faisait monde par monde.** Elle compte donc comme « nouvelle » une certitude que l'écran porte de toute façon.

**L'exemple type de C le montre.** « Amis » montre une carte et le seul visage de Hugo : il a répondu, c'est sûr. Mais cet écran dit la même chose un jour ordinaire, sous la règle 3 validée, quand le tirage envoie Léa, Paul et Zoé dans « Famille ». Une manche qui a autant de cartes que de visages dit toujours que tous ont répondu. Ce n'est pas une fuite de C.

**Le critère que je propose, en trois points.**

1. **Par écran.** On regroupe les mondes par ce que le joueur voit de sa journée : cartes et visages de chaque manche, manches sautées comprises. Une certitude est ce qui vaut pour tous les mondes qui donnent cet écran.
2. **Contre la règle validée.** La référence est la règle 3 appliquée en un seul calcul, toutes les réponses fermées avant 18h comptées (règle 6). En pratique, c'est le moteur de D-187 sans délai, les réponses en vol tenues pour enregistrées. Une certitude est nouvelle si le même écran ne la porte pas sous cette référence, ou si l'écran n'y existe pas.
3. **Bloquant sur « il n'a pas répondu » seulement.** C'est le but de D-065 point 1, décision du porteur. Les « il a répondu » sont comptés et rapportés, sans bloquer. La réserve de Cohérence reste couverte : une certitude « il a répondu » qui en désigne un autre par élimination est comptée comme « il n'a pas répondu » pour cet autre.

**Les deux propositions de Back-end.**
- **Lire contre D-187 sans délai** : presque. Il faut y compter les réponses en vol comme enregistrées, et comparer par écran. Sinon la référence porte elle-même le recul de 13,9 %.
- **Borner à « il n'a pas répondu »** : oui pour bloquer, mais seul il ne corrige pas la référence. Je prends les deux ensemble.

**Ce n'est pas un critère choisi pour que C passe.** Trois garde-fous, fixés avant de rejouer :
- V1 et V2 doivent toujours être prises ;
- le cas fixe de Cohérence doit toujours donner le même écran ;
- la règle de décision de la partie 4 est écrite avant le chiffre.

## 2. Les 155 de C, et les 10 à 26 sans réponse en vol

**Je ne les juge pas sur leur nombre, mais sur leur genre. Je ne connais pas encore ce genre.**

- **Genre A : la certitude est dans l'écran, sous la règle validée.** Deux cas que je connais :
  - une manche sautée dit qu'aucun proche de ce seul cercle n'a eu de carte ;
  - une manche qui a autant de cartes que de visages dit que tous ont répondu.

  Ce genre existe dans le jeu validé. Il reste délégable.
- **Genre B : le même écran ne dit pas cela sous la règle validée.** C'est V1 et V2. Cela touche D-065 point 1. Ce n'est pas délégable : on le ferme, ou la question va au porteur.

**Mon hypothèse, à vérifier : une bonne part des 155 est du genre A.**

Exemple fictif. « Famille » s'ouvre à 18h00:01 avec la carte de Paul et les visages de Léa, Paul et Zoé. La réponse de Léa est en vol. Hugo, qui n'est que dans « Amis », n'a pas répondu.
- Avec C, la carte de Léa est perdue et « Amis » reste vide. Hugo n'a pas répondu, c'est sûr.
- L'ancien code aurait servi la carte de Léa dans « Amis », et Hugo serait resté couvert.
- Le test compte donc une certitude nouvelle. Mais elle vient de la manche vide. C'est l'autre face de la perte déjà pesée, pas une fuite d'un genre nouveau.

**Les 10 à 26 sans réponse en vol** viennent de la journée figée. Sous mon critère, ils tombent à zéro par construction, puisque la référence est elle-même figée. Je le dis franchement : ce zéro ne prouve rien.
- **Ce qui le justifie** : le tirage refait à chaque lecture n'est écrit dans aucune règle validée. C'était un comportement du code.
- **Ce qui reste dû** : Back-end liste ces 10 cas, pour qu'on vérifie qu'ils sont du genre A.
- **Si l'un est du genre B**, c'est D-187 lui-même qui touche D-065 point 1, pas seulement son point 9, et cela va au porteur.

**En attendant, rien n'est acquis par délégation.** Le Vérificateur tranche la délégation, après le second chiffre.

## 3. Une retouche de C qui ferme l'exemple type ?

**Non. Je n'en propose aucune, et j'écarte celle du brief.**

- **Elle n'a que deux lectures, mauvaises toutes les deux.**
  - Les visages partagés sans carte ne sont pas montrés. C'est V1 ou V2 : un visage montré dit « il a une carte », et la réserve de Cohérence revient.
  - Ils sont montrés sans être fixés. Ils peuvent alors quitter une manche ouverte, ce que D-187 interdit.
- **Elle ne fermerait rien d'utile.** L'exemple type est une certitude du genre A.
- **La leçon de V1 et V2.** Chaque fois qu'on traite un visage autrement pendant le délai selon que sa réponse est enregistrée ou non, on ouvre un canal. La force de C est d'ouvrir la manche comme d'habitude. Je n'y touche plus.

**Un effet réel de C, à nommer.** Quand une réponse est en vol, l'écran « une carte, un seul visage » arrive plus souvent qu'avec la règle 3 seule. C'est un point facile de plus, dans la même rencontre de 21 secondes. Je le range avec la perte déjà nommée.

## 4. Ce qu'on dit à Back-end maintenant

1. **Ne rien retoucher dans C.** La retouche du brief n'est pas à construire.
2. **Garder le test et changer son critère** : par écran de la journée, contre la règle 3 en un seul calcul avec toutes les réponses à l'heure comptées. Bloquant sur « il n'a pas répondu ». « Il a répondu » compté et rapporté.
3. **Calculer les certitudes de C dans les mondes où une manche s'ouvre pendant le délai**, comme aujourd'hui. Le joueur sait à quelle heure il a ouvert.
4. **Trois contrôles** : V1 et V2 toujours prises ; le cas fixe de Cohérence inchangé ; D-187 sans réponse en vol à zéro (contrôle de cohérence du test, pas une preuve).
5. **Classer** les 155 et les 10 à 26 actuels, puis le reste sous le nouveau critère : manche sautée, cartes égales aux visages, autre. Un exemple par genre.
6. **Garder la comparaison avec l'ancien code comme chiffre du rapport** (302 gagnées, 3 465 perdues), pas comme critère.
7. **Règle de décision, écrite avant le chiffre.**
   - Zéro « il n'a pas répondu » nouveau avec C : C reste, par délégation, avec la ligne au porteur.
   - Un ou plus : les exemples reviennent à Game design et à Cohérence, et rien ne fusionne d'ici là.

**Si un reste du genre B est confirmé et que je ne sais pas le fermer**, le QCM au porteur porte alors sur D-065 point 1. À réécrire par UX :
1. **(Recommandé) Garder la correction, et accepter ce cas rare.** Rien ne bouge à l'écran, et l'ancien code en disait bien plus.
2. **Revenir au comportement d'avant.** Moins de cartes perdues, mais des visages qui changent de cercle sous les yeux du joueur.
3. **Un court écran d'attente à 18h.** Aucune carte perdue, mais le rendez-vous commence par une attente.

## Décisions antérieures touchées

- **Mon rapport précédent** (`depart-en-journee-v2-reponse-game-design.md`) : le critère du test est remplacé. La phrase « C devrait passer » était fausse avec l'ancien critère. Elle redevient une attente, pas un constat.
- **D-187 point 9, tests dus** : un test s'ajoute, sous le critère de la partie 1. C n'est pas retouchée.
- **D-187 en entier** : sa journée figée est mise à l'épreuve par les 10 à 26 cas. Rien n'est modifié tant que leur genre n'est pas connu.
- **D-065 point 1 (décision du porteur, D-069) et D-011** : pris comme critère bloquant. Non modifiés.
- **Règle 3 (D-052), règle 6** : prises comme référence. Non modifiées.
- **D-102 point 1, D-110 point 3, D-187 point 8** : la délégation est suspendue au second chiffre. Le Vérificateur tranche.

## Limites

- **Je n'ai pas lu de rapport de Back-end sur ce test.** Je n'en ai trouvé aucun dans le dépôt. Je raisonne sur les chiffres transmis par le coordinateur.
- **Le genre des 155 est une hypothèse.** Mon exemple est raisonné sur le papier. Si la plupart sont du genre B, ma position change, et la question va au porteur.
- **Le critère par écran peut coûter cher à calculer**, car il faut tous les tirages de la référence. Si c'est le cas, Back-end le dit, et on borne aux petites familles de mondes déjà tirées.
- **« La règle 3 validée implique un seul placement par jour »** est ma lecture de sa lettre. Cohérence doit la confirmer : toute la référence en dépend.
- **Je n'ai pas vérifié ce que l'ancien code compte comme certitude quand il retire au sort à chaque lecture.** Le chiffre de 3 465 est celui de Back-end.
- **Les mondes sont inventés, et tous ouvrent à 18h00:01.** 155 sur 31 833 n'est pas une fréquence réelle. À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 sans révélation, et la part des réponses de la dernière minute.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus cette fois : aucun nouveau. Je m'appuie sur ceux déjà lus :
- docs/decisions.md
- docs/etape-6/regles.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-construit.md
- docs/etape-6/rapports/depart-en-journee-v2-coherence.md
