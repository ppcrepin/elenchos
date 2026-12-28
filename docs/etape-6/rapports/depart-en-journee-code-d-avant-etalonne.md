<!-- Back-end, le code d'avant étalonné et le coût, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le code d'avant étalonné, et le coût des trois passages

Je n'ai lancé aucun des trois passages et aucun chiffre du critère n'a été lu. Aucun fichier du dépôt n'a changé, rien n'est commité (dernier commit `69cf1759`), et la base de test n'a pas été touchée. J'attends la signature de Game design (garde 2) avant tout lancement. Le script jetable est supprimé.

## 1. L'étalonnage : 5 min 50 s en tout
- **La famille légère est la 72** (2 cercles, 3 proches, 2+2 ; la plus légère sous C). Le code d'avant y rend 15 366 journées en 1,8 s ; C en rendait autant, en 1,7 s.
- **La famille lourde est la 2** (2 cercles, 4+4 ; la forme la plus lourde sous C : 7 130 226 journées, 1 138 s).
  - Le code d'avant y rend 906 768 journées, en 126 s seul et en 138 s quand quatre tournent en même temps : faire tourner quatre calculs à la fois ne ralentit chacun que de 9 %.
  - Il lui faut 0,7 Go de mémoire.
- **Contrôles :** les situations sont exactes (8 250 et 41 250), les journées sont au-dessus du plancher de la référence, et les quatre répétitions rendent le même compte.
- **Pour choisir la famille lourde, j'ai d'abord joué la famille 2 sur deux horaires seulement** (H1 a et H6 a), sous le code d'avant et sous C, en 85 s.
- **Conclusion :** en journées, le code d'avant pèse autant que V1 (1,00 pour la famille 72, 0,90 pour la famille 2), pas autant que C : il ne fait que 0,13 de C sur la famille 2.

## 2. Le coût, sans rien lancer
Toutes les durées sont mesurées ou estimées avec quatre calculs en même temps.

| Passage | Calcul | Avec quatre cœurs | Commandes |
|---|---|---|---|
| C, qui sert aussi aux répartitions | 19 209 s mesurées (5,3 h), plus les relevés (+10 % au plus, non mesuré) : 5,3 à 5,9 h | 1 h 25 mesurée la dernière fois ; environ 1,5 h | 6 d'environ 20 min, et 24 à 26 de moins de 9 min |
| D-187 sans délai | 0,9 à 1,0 fois C : 4,8 à 5,9 h | 1,3 à 1,5 h | les mêmes |
| Le code d'avant | 3 800 à 5 500 s (1,1 à 1,5 h) | 20 à 30 min | 20, de 3,5 à 6 min chacune |
| **En tout** | **11 à 13 h** | **3 à 3,5 h** | |

**La limite de 10 minutes ne peut pas être tenue pour C ni pour D-187 sans délai.**
- Sous C, six familles (2, 6, 54, 78, 118, 122, toutes de forme 4+4) prennent chacune de 1 112 à 1 175 s.
- Une famille ne se coupe pas : son bilan compare tous ses horaires à la fois. La couper obligerait à stocker ses couples et à faire le bilan à part. Ce serait du code nouveau, plus que des relevés, et un risque pour la garde 1.
- Sous D-187 sans délai, l'essai du 28 décembre a été coupé à 580 s dans chacune des familles 2, 6, 54 et 78.
- **Il faut donc six commandes d'environ 20 minutes par passage, à autoriser**, comme pour la somme gardée, que vous aviez lancée avec une limite de 6 900 s. Les 144 autres familles tiennent en 24 à 26 commandes de moins de 9 minutes, rangées d'après les temps mesurés sous C.
- **Le code d'avant tient la limite :** il reprend les 20 morceaux existants. Les mêmes morceaux prenaient de 251 à 371 s sous V1 ; ici, 200 à 340 s sont attendus.

**Deux estimations de mon rapport précédent changent :**
- J'avais estimé D-187 sans délai à « 1,1 fois C » en comparant à un C extrapolé. Mesuré aujourd'hui sur la famille 2 en H1 a, C rend 252 807 journées, exactement comme D-187 sans délai. Sur les cinq familles finies le 28 décembre (27, 28, 58, 70, 72), D-187 sans délai rend 0,87 à 0,96 fois les journées de C.
- Pour le code d'avant, je n'avais donné que le plancher (environ 50 min). Il pèse en fait environ 1,3 h.

## 3. Ce qu'il faut écrire en plus
Rien ne change dans C ni dans le moteur.
1. **Un relevé dans `jouerLaFamille`** (`jeu/tests/socle/critere.ts`), d'une dizaine de lignes : un rappel facultatif, appelé à chaque journée avec l'horaire, le monde, ce que Marie a vu et la référence détaillée. Ce que la fonction rend ne change pas.
2. **Un script de lecture**, sur le modèle de `critere-rejeu.ts`, une commande par morceau. Pour chaque famille :
   - il écrit la même ligne que le rejeu, et à côté les relevés de la garde 4 : la version, le refus vu, les manches jamais ouvertes ;
   - il écrit aussi les répartitions de la question 4 sur toutes les certitudes, et le classement de la question 6 dû à l'étape 5, pour qu'aucun passage de plus ne soit nécessaire ;
   - il note la perte : les auteurs des cartes de la vue finale, contre ceux de la référence. Le moteur ne les rend pas, mais `Journee.ouvertes()` les connaît. Le script les note au moment où le moteur lit la vue finale, sans changer ce qu'elle rend. Si la définition que Game design signera demande autre chose, ce relevé et son coût changent ;
   - un mode compare chaque famille du nouveau passage de C à sa ligne gardée, champ par champ, et arrête toute lecture au premier écart (garde 1) ;
   - il a son propre découpage (les six familles lourdes seules), vérifié comme le fait `verifier`.
3. **Pour D-187 sans délai et le code d'avant, rien de plus.** Le code d'avant se donne au script en argument : la ligne de commande actuelle ne le connaît pas, mais `jouerLaFamille` et `bilan` le jouent tels quels, comme l'a fait l'étalonnage. Je conseille aussi un contrôle de 82 s : rejouer avec le script la somme gardée de D-187 sans délai sur les mondes sans réponse en vol ni tardive.

## Limites
- Les deux familles étalonnent les deux extrêmes. Les formes à trois cercles et quatre proches ne sont pas mesurées sous le code d'avant ; je suppose qu'elles se situent entre les deux.
- Le surcoût des relevés n'est pas mesuré.
