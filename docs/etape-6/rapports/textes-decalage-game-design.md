<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-166, le décalage d'un rang : relecture de Game design

## Réponse

**D3, le saut de deux rangs depuis la ligne : non.** Ce n'est pas ce que je voulais. La lettre de D-166 était juste. La règle ajoutée par le constructeur est à retirer.

**La règle juste, en une phrase :** un décalage déclaré passe si le texte a changé de rang depuis sa ligne et finit à un rang au plus de son rang d'entrée, sous la condition du premier tiret, qui compare sa ligne et son nouveau rang ; la distance à la ligne ne compte pas.

Pourquoi :
- **C'était déjà dit.** Mon avis sur le rang d'entrée mesurait la marge d'un rang depuis la place où le texte a été jugé, « et non d'une inscription à la suivante ». La règle ajoutée remet une mesure d'inscription à inscription.
- **Elle ne protège rien.** On obtient le même résultat en deux inscriptions : de 4 à 5 (retour au rang d'entrée), puis de 5 à 6. Pour un texte seul, une passe ou deux donnent le même verdict. Chaque fenêtre de 28 rangs voit le texte entrer ou sortir une fois au plus, à l'une des deux passes. La règle coûte donc une phrase et un geste à Contenu, sans aucune garde en échange.
- **Le joueur ne voit que le lot servi.** Le texte finit au rang 6, à un rang de la place où il a été jugé. C'est exactement un décalage ordinaire de 5 à 6. Le rang 4 n'a jamais été servi.
- **La condition C reste entière.** Elle refuse toute fenêtre qui passe à un écart de deux, quel que soit l'écart de départ.

Pour le joueur, rien ne change, ni à 90 secondes, ni à une semaine, ni à trois mois : le lot servi est le même avec les deux règles.

**Ce qui doit être défait** dans `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/src/serveur/controles-textes.ts` (commit `8ccba4cb`, partie D3 seulement) :
- la condition « un rang depuis sa ligne » du décalage ordinaire (ligne 1554) ;
- le commentaire (lignes 1475 à 1477) et le texte du refus (ligne 1555) ;
- la ligne prévue pour `FORMAT.md`, « Un décalage est à un rang de sa ligne… ».

La sonde de D3 devient un cas commun accepté sous C. Il faut lui adjoindre un second cas, que C refuse.

**Un cas où l'écart d'un rang avec la ligne doit rester : le second décalage après un retrait.** Ma précision 2 parlait d'« un second décalage dans le même sens », donc d'un rang de plus que la ligne, dans le sens du premier. Le code le vérifie déjà (ligne 1543). Il ne faut pas l'assouplir en même temps que le reste.

**D4, `--apres-retrait` : oui.** C'est ce que je voulais. « Comble la case » voulait dire que le texte fait partie de la chaîne qui remplit la case retirée. La règle du constructeur le traduit exactement : la case est au nouveau rang du texte ou devant lui, et chaque rang entre les deux, la case comprise, est tenu par un décalage déclaré dans le même sens. La sonde de la revue doit être refusée. La case y est déjà reprise par une réserve et le texte est loin d'elle : son décalage n'est plus urgent, il repasse par moi avant.

**Le journal : c'est une lecture, mais il faut l'écrire.** La lettre de D-166 tranchait déjà le cas, et la revue l'a lue ainsi : rien n'est modifié. Pourtant, deux lecteurs attentifs ont divergé, et la prochaine revue relira le code contre le journal. Je propose d'ajouter cette phrase à la fin du deuxième tiret de D-166 point 1 :

« Précisé le 26 décembre (seconde revue, D3 ; Game design) : seule compte la distance au rang d'entrée, pas celle à la ligne ; un texte décalé d'un côté peut passer de l'autre côté de son rang d'entrée en une seule déclaration, sous la condition du premier tiret ; le second décalage qui suit un retrait urgent reste d'un rang depuis sa ligne, dans le sens du premier, et chaque rang jusqu'à la case retirée, la case comprise, est tenu par un décalage déclaré dans le même sens. »

## Décisions touchées

- **D-166 point 1, deuxième tiret** : précisé, dans le sens de sa lettre. Aucune modification.
- **La correction D3 du constructeur** est renversée. Sa correction D4 tient.
- **Tiennent** :
  - D-097 point 3 : « un déplacement plus grand repasse par Game design » se mesure depuis le rang d'entrée, comme le dit D-166 ;
  - D-164 points 2 et 3 ;
  - D-166 point 1, premier, troisième et quatrième tirets ;
  - D-170 point 3 et D-171 point 6.
- Le calcul du portrait n'est pas touché (D-126 point 5 e ne joue pas).

## Limites

- **Ce que j'ai lu du code.** J'ai lu la fonction `declarer` (lignes 1470 à 1569), pas `conditionDuDecalage` ni les tests. Je n'ai pas vérifié que C compare bien la ligne et le nouveau rang quand le texte passe de l'autre côté de son rang d'entrée.
- **La phrase « pourquoi la condition suffit » (quatrième tiret) n'est exacte que pour une chaîne d'un rang.** Si plusieurs textes passent ensemble de l'autre côté de leur rang d'entrée, une fenêtre peut gagner deux textes d'un coup. C le refuse quand même dès un écart de deux, donc rien ne passe. Le cas est rare : je ne propose pas de retoucher la phrase.
- **Un maillon qui saute deux rangs.** Un tel maillon ne compte pas dans la chaîne de `--apres-retrait` (ligne 1534). La chaîne est alors refusée et me revient. Je l'accepte : une chaîne qui comble une case avance d'un rang à la fois.
- **Un texte peut changer de côté à chaque lot.** Il peut passer d'un côté à l'autre de son rang d'entrée sans être rejugé, chaque fois sous C. La règle du constructeur ne l'empêchait pas non plus : il suffisait de passer par le rang d'entrée. Contenu peut dire si ça arrive.
- **Rien à tester avec de vraies personnes** : c'est une règle de l'outil, que le joueur ne voit pas.
