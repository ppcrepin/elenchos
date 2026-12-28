<!-- Vérificateur, le moteur d'horaires, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le moteur d'horaires : la confirmation du Vérificateur

**Ma borne ne s'applique pas au constat de la partie 2, question 1 : c'est le chemin dégradé de D-187 lui-même, pas un défaut de la construction C. Il ne va pas au porteur. Cela tient à une condition : Back-end confirme d'une ligne que le même chemin existe sans le délai, sans la piste et sans la marque. S'il est propre à C, la borne s'applique.**

## 1. Le constat des deux refus de la base : hors de la borne, à nommer

**Pourquoi hors de la borne.**
- La borne vise « un défaut de plus » de la construction C. Elle sert à arrêter l'empilement des couches.
- Ici, aucune couche n'est en cause. Back-end l'écrit : « la cause n'est pas la marque ». Sans place écrite, la journée n'est pas encore fixée. Elle se fixe à la première demande que la base accepte, avec les réponses enregistrées à cet instant.
- C'est la lettre de D-187 point 4 a : la journée se fixe à la première ouverture à partir de 18h, pas à 18h pile. Deux refus de la base repoussent ce moment de dix secondes. L'effet est celui d'une Marie arrivée à 18h00:35.
- Le résultat n'est pas pire pour le joueur : la réponse tardive de Hugo est servie au lieu d'être perdue. Game design juge ce côté ; je ne fais que le noter.
- Rien ne bouge dans une manche ouverte. Le test le montre.
- Ce chemin a été accepté en revue de code (B1, « après deux refus de la base », D-187 point 9).

**Ce qui est dû quand même.**
- **a. La ligne de confirmation** : le même test, joué sur D-187 sans délai par les vraies routes, donne le même changement. Le moteur sans base ne peut pas le montrer.
- **b. Une phrase au reste ouvert de D-187 point 9**, à l'inscription :

  « Si la base refuse deux fois d'écrire les places, la journée se fixe à la demande suivante. D'ici là, l'état d'un cercle pas encore ouvert peut changer, comme pendant le délai ; rien ne bouge dans une manche ouverte. »

- **c. Une ligne de Back-end sur la cause d'un double refus** : est-ce une panne, ou une collision attendue au pic de 18h ? Si c'est attendu au pic, le chemin n'est plus « dégradé » mais ordinaire. Il faut alors le jouer dans le critère, ce qui se dit avant le premier chiffre.
- **d. Le bilan du rapport dit « la journée peut différer de la référence ».** Le corps dit autre chose : elle diffère de la journée sans refus. À corriger. Dans cet exemple, elle se rapproche plutôt de la référence, qui tient la réponse tardive pour enregistrée.

Back-end a bien fait de ne rien corriger et de poser la question. C'est l'usage que j'attendais de la borne.

## 2. Les zéros « sur toutes les issues » : ils disent ce qu'ils prétendent, à deux réserves près

- **Les trois mesures que j'avais demandées sont rejouées sur les couples (monde, issue)** : 94 482, 6 406 et 26 245 couples, zéro écart. Ma réserve précédente (« un tirage par monde ») est levée.
- **L'invariant est redit « après une demande acceptée ».** C'est fait.
- **Le second compte du jour d'une entrée passe de 1 121 à 1 448 paires**, toutes « déjà sûr avant l'entrée ». C'est cohérent : plus d'issues, plus de paires. Il reste en attente de la réponse du porteur, comme je l'ai lu. **Le message du point 8 reprend 1 448, pas 1 121.**

**Réserve 1 : des nombres de couples à faire expliquer.**
- L'accord du moteur avec le test d'égalité porte sur 5 249 couples pour H1 et H2, et 11 362 pour H7.
- Le test d'égalité en comptait 5 258 et 11 475.
- « Là où elles jouent la même chose » l'explique sans doute. Une ligne de Back-end dit quels couples sortent, et pourquoi.

**Réserve 2 : la portée de la phrase du bilan.**
- « Tout ce que le Vérificateur a demandé de rejouer donne zéro écart » est vrai des écarts.
- Ce n'est pas un zéro du critère, qui n'a pas tourné. Le rapport le dit plus bas. Le résumé inscrit dans D-187 doit le dire aussi.

## 3. Ce qui manque avant le critère : la liste de Back-end est incomplète

Back-end cite V1 et V2 dans le modèle à heures, V3, et les articles 4 à 9. Il manque cinq choses.

1. **Le test d'égalité rejoué sur le moteur, dans tous les horaires.**
   - L'article 10 l'exige « dans tous les horaires ».
   - Il n'a tourné que sur des suites d'ouvertures. L'accord n'est vérifié que pour H1, H2 et H7, en fin a.
   - Restent H3 à H6 bis, et la fin b.
2. **Un ancrage du moteur avec réponse en vol.**
   - Sans réponse en vol, il est recoupé avec le test d'égalité.
   - Avec réponse en vol, il est seulement dit qu'il « finit et rejoue à l'identique » : il n'a pas de témoin.
   - Or tout le critère repose sur lui dans ces mondes-là.
   - Demande : trois ou quatre journées avec réponse en vol, jouées par les vraies routes et comparées au moteur, écran par écran. Le refus de H4 et la famille 58 existent déjà.
3. **Les deux autres contrôles de l'article 11.**
   - D-187 sans délai à zéro sur les mondes sans réponse en vol, dans tous les horaires.
   - Le cas fixe de Cohérence par les vraies routes, lectures d'Aujourd'hui comprises.
4. **Les quatre « choix à confirmer », tranchés avant le chiffre** par Game design et Front-end.
   - Un seul me retient : « une réouverture tombée après 18h00:21 a lieu même en fin a ». La fin a dit « aucune demande entre 18h00:21 et 18h01 ». Les deux se contredisent. La jouer est le côté sévère : à écrire dans l'avenant, comme précision de l'article 3.
   - Les trois autres sont fidèles à la liste de Front-end, ou neutres.
5. **La perte remesurée** pour C, D-187 sans délai et le code d'avant, sur les mêmes mondes valides.
   - Elle est due par la consigne de la piste.
   - Le moteur le permet maintenant.
   - Elle ne décide de rien, mais toute question au porteur en a besoin.

**Le coût.** 1 519 000 journées par tirage. Si des familles sont retirées, cela se dit avant de rejouer, et les dix chaînes restent (avenant du texte unique).

## Ce qui est correct, à ne pas retoucher

- La borne respectée : C n'a pas changé depuis `4de47920`.
- Le constat épinglé « comme un fait, pas comme une exigence ».
- Les secondes notées dans ce que Marie voit : c'est du côté sévère, et les groupes restent dans un horaire.
- Les deux mondes de H6, joués tous les deux.
- La réponse à Juridique sur « étape incorrecte », nette et testée.

## Décisions antérieures touchées

- **D-187 point 9** : une phrase au reste ouvert (les deux refus de la base). Ma borne n'est pas déclenchée, sous la condition de la partie 1.
- **D-187 point 4 a** : appliqué, non modifié.
- **Texte unique, article 3** : une précision sévère à inscrire dans l'avenant (la réouverture après 18h00:21 en fin a).
- **D-187 point 8 et son message** : 1 448 remplace 1 121.

## Limites

- **Lu** : le rapport du moteur, en six minutes.
- **Pas lus** : le code, les revues A3 et B1 (connues par D-187 point 9), le jugement de Game design, qui tourne en parallèle.
- **« Le même chemin existe sans C » est mon raisonnement sur D-187 point 4 a**, pas une mesure. C'est pourquoi j'en fais la condition.
- **Le constat n'est mesuré que sur deux mondes faits à la main.** Je ne sais pas s'il peut produire un « il n'a pas répondu » nouveau. Le critère ne le dira pas : ce chemin n'est pas dans ses mondes.
- **Le moteur tourne sans base** : ni verrous, ni refus de la base. Un zéro du critère ne vaudra que pour ce qu'il joue.
- **Second regard, pas regard indépendant.**
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-moteur-d-horaires.md
- docs/decisions.md (recherche sur « deux refus », D-187 point 9)
