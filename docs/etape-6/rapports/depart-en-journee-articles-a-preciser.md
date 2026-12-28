<!-- Game design, les articles à préciser, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes : les articles à préciser, Game design

**Recommandation en une ligne.** Sept précisions, une par point, toutes du côté sévère ; les articles 4 à 6 et 13 ne bougent pas ; la seule que je ne peux pas fermer seul est le jour d'une entrée, qui dépend d'une réponse que le porteur n'a pas encore donnée.

Ces précisions s'ajoutent aux points 1 à 8 déjà inscrits. Elles sont à confirmer par Cohérence et le Vérificateur avant le rejeu, comme les précédentes.

## 1. Article 3 : la validation, et le nombre d'horaires

**Quatre horaires.** « Une ou deux manches à 18h00:01 » en fait deux, parce qu'une seconde manche ne s'ouvre qu'après une validation.

| Horaire | Ce que fait Marie |
|---|---|
| H1 | Une ouverture à 18h00:01. Rien d'autre pendant le délai. |
| H2 | Ouverture à 18h00:01. Elle valide la première manche à 18h00:04. L'interface envoie alors ce qu'elle envoie. |
| H3 | Ouverture à 18h00:01. Lecture à 18h00:10. Elle valide à 18h00:11. Seconde ouverture à 18h00:12. |
| H4 | Lecture à 18h00:05. Ouverture à 18h00:07. |

- **Pourquoi 18h00:04 pour H2.** C'est avant la première réponse en vol (18h00:06). H2 joue donc « deux manches ouvertes avant toute arrivée », la lecture fidèle de « deux manches à 18h00:01 ».
- **Valider en trois secondes est un chemin douteux.** Il est joué, comme le veut le point 6.
- **La validation est un geste de Marie.** Elle fait partie de l'horaire, donc du groupe (article 4). Ce qu'elle pose sur les cartes ne change pas ce que le critère relève.
- **Si la première manche n'a rien à ouvrir**, H2 et H3 jouent ce que l'interface envoie à ces heures, d'après la liste de Front-end.

## 2. La réponse servie après le délai

**Chaque horaire se joue avec deux fins.** La fin actuelle ne lit rien entre 18h00:21 et 18h01. La réponse tardive n'y est donc jamais jouée.

- **Fin a (l'actuelle).** Aucune demande entre 18h00:21 et 18h01. Les manches restantes s'ouvrent à 18h01.
- **Fin b (ajoutée).**
  - Lecture d'Aujourd'hui à 18h00:22. Le calcul d'après le délai se fait là, sans la réponse tardive.
  - Si une manche est en cours, Marie la valide à 18h00:23.
  - L'interface envoie l'ouverture suivante à 18h00:24.
  - La réponse tardive s'enregistre à 18h00:30 (article 1, inchangé).
  - Lecture à 18h00:35.
  - Les manches restantes s'ouvrent à 18h01.

**Ce que la fin b joue.** Le proche tardif est placé à 18h00:22 comme s'il n'avait pas répondu. Puis trois issues :
- sa place est dans une manche pas encore ouverte : sa carte y est servie à 18h01 ;
- sa place est dans la manche ouverte à 18h00:24 : sa carte est perdue ;
- il n'a de place nulle part : sa carte est perdue.

Cela fait huit jeux d'heures. Si le coût l'interdit, on réduit les familles, jamais les horaires (article 14).

## 3. Article 7, genre 3 : la position, et le moment à part

**Le genre dit où est le proche dans la vue finale. Le moment devient une colonne à part.** Les deux ne se mêlent plus.

**Les genres de « il n'a pas répondu », par position :**
1. proposé nulle part alors qu'une de mes manches où il se trouve a des cartes ;
2. toutes ses manches sont sautées ;
3. son visage est dans une manche montrée ;
4. autre.

- Les trois premiers couvrent tous les cas possibles. **« Autre » doit donc valoir zéro.** S'il ne vaut pas zéro, c'est un défaut du modèle, à dire avant tout chiffre.
- Le genre 3 reprend le test littéral de Back-end. Je retire « par élimination » : le modèle ne voit pas le raisonnement.

**La colonne « par le moment », pour chaque certitude nouvelle, des deux sortes :**
- **oui** si la certitude ne tient pas avec la vue finale seule, c'est-à-dire si les couples (monde, tirage) de la même famille et du même horaire qui donnent la même vue finale sous C ne la portent pas tous ;
- **non** sinon.

Une fuite du genre de V3 sort donc en « genre 3, par le moment : oui ». Une fuite du genre de V2 sort en « genre 3, par le moment : non ».

Les genres de « il a répondu » ne changent pas. Ils reçoivent la même colonne.

## 4. Article 9 : l'unité

- **Premier compte** : les paires (monde, manche) où, pour un tirage au moins, la manche est sautée sous C et gardée par le calcul unique.
- **Second compte** : les paires (monde, proche) où, pour un tirage au moins, le proche partagé n'est proposé nulle part alors qu'une de mes manches où il se trouve a des cartes.
- Le nombre de couples (monde, tirage) est donné à côté, comme à l'article 8.

**« Le même tirage », précisé pour les articles 8 (chiffre 4), 9 et 10.** Un tirage est un ordre des cercles pour chaque clé de la famille, que la clé soit consultée ou non. C et le calcul unique lisent ainsi la même table. Une clé que ni l'un ni l'autre ne consulte ne se compte qu'une fois.

## 5. Article 10 : le calcul unique, le jour d'une entrée et le jour de la mise en ligne

**Le jour d'une entrée. Je reprends la proposition de Back-end, sous une réserve.**
- **Le calcul unique y est** : les places déjà fixées sont gardées, et le nouveau cercle est calculé en une fois, privé des proches déjà placés.
- **La réserve.** Cette lecture suit la dernière puce de D-187, qui attend la réponse du porteur (D-187 point 8). Si le porteur répond autrement, la référence suit sa réponse et le test est refait.
- **Les mondes.** Le nouveau cercle a de un à trois proches, dont au moins un déjà dans un autre de mes cercles et au moins un nouveau. Aucune réponse en vol ni tardive. Trois heures d'entrée, toutes hors du délai :
  - après la première lecture, aucune manche ouverte ;
  - après une manche ouverte ;
  - après toutes les manches ouvertes.
- **Ce que ce test prouve, dit franchement : peu.** Avec un seul cercle ajouté, l'égalité est presque acquise d'avance. Ce qui compte ce jour-là, ce sont trois invariants : rien ne bouge dans une manche ouverte, un proche n'est que dans une manche, et le second compte de l'article 9 vaut zéro.
- **Le nombre de nouveaux cercles sautés** est rapporté, sans bloquer. C'est la matière de la question déjà prévue au porteur.

**Le jour de la mise en ligne.**
- **Les mondes.** Avant la mise en ligne, l'ancien code a ouvert : aucune manche, la première seulement, ou toutes sauf la dernière. Aucune réponse en vol. La mise en ligne est hors du délai.
- **Ce qui est exigé, dans tous ces mondes** : rien ne bouge dans une manche déjà ouverte, et le second compte de l'article 9 vaut zéro.
- **L'égalité avec le calcul unique n'est exigée que si** ce que les manches déjà ouvertes montrent est ce que le calcul unique donne pour elles, au même tirage. L'ancien code retirait au sort : il peut avoir montré autre chose. Dans ce cas l'écart est rapporté, sans bloquer.
- **Pourquoi ne pas bloquer.** C'est un seul jour, et D-187 point 7 le nomme déjà.

## 6. Article 11 : sur quels mondes D-187 sans délai doit donner zéro

**Sur les seuls mondes sans réponse en vol ni tardive, certitudes et comptes compris.**
- **Son rôle est de contrôler le test, pas de juger une construction.** Sur ces mondes, D-187 sans délai suit le calcul unique. Un résultat non nul dirait que les ouvertures, les lectures ou les horaires fabriquent de fausses certitudes.
- **Il se joue sur les huit jeux d'heures.**
- **C'est le seul endroit où l'univers est restreint.** Mon refus du chiffre « univers restreint » portait sur les chiffres de C. Il tient.
- **Le compte calculé comme le chiffre 1** (certitudes sur tous les mondes) est donné pour information. Il ne contrôle rien, et D-187 sans délai n'est pas candidat.

## 7. Article 12 : V3 en mots, et ce qu'elle montre dans Aujourd'hui

**Les cartes et les visages.** Pendant le délai, une manche ouverte sous V3 montre :
- les cartes de cette manche dans la vue finale de la référence, dont l'auteur a une réponse enregistrée à cet instant ;
- les visages de cette manche dans la vue finale de la référence, dont le proche a une réponse enregistrée à cet instant.

**Aujourd'hui pendant le délai.** L'état de chaque cercle se déduit de cette même règle :
- un cercle a des cartes s'il aurait au moins une carte à montrer à cet instant ;
- sinon, « rien » ;
- « en cours » et « fait » suivent les gestes de Marie, comme ailleurs.

Les ouvertures de V3 suivent cet état, comme le veut le point 6.

**Trois précisions de plus.**
- V3 ne refuse jamais : une ouverture montre ce que la règle donne à cet instant, ou rien à ouvrir.
- Après le délai, V3 montre la vue finale de la référence, même dans une manche déjà ouverte (point 4 déjà inscrit).
- La fuite n'apparaît que dans une manche qui a au moins une carte enregistrée à l'ouverture. C'est le cas de l'exemple fictif de l'article 12.

## Décisions antérieures touchées

- **Ma lettre figée** : articles 3, 7, 9, 10, 11 et 12 précisés. Articles 4 à 6 et 13 inchangés. À l'article 7, je retire « par élimination », et le moment devient une colonne.
- **Les points 6 à 8 déjà inscrits** : tenus. La liste de Front-end reste une condition du rejeu.
- **D-187 point 8 et la dernière puce de sa règle** : le test du jour d'une entrée dépend de la réponse du porteur, qui est attendue. Non modifiés.
- **D-187 point 7** (le jour de la mise en ligne) : appliqué pour ne pas bloquer sur ce jour. Non modifié.
- **D-187 point 9, D-065 point 1 (porteur, par D-069), D-011, règle 3** : non modifiés.

## Limites

- **Lu cette fois** : le passage article par article de Back-end et le fichier des précisions. Pas les deux confirmations de ma note sur les ouvertures, ni la liste de Front-end, qui n'existe pas encore.
- **Les heures sont des choix** (04, 11, 22, 23, 24, 35). D'autres heures peuvent montrer autre chose.
- **Je ne sais pas ce que l'interface envoie après une validation.** H2, H3 et la fin b en dépendent. Si la liste de Front-end contredit un horaire, il est corrigé avant le chiffre, pas après.
- **Je n'ai pas lu en entier la dernière puce de D-187 point 2.** Je la tiens de Back-end et de D-187 point 8.
- **Le test du jour d'une entrée prouve peu.** Je le dis plutôt que de le présenter comme une garantie.
- **Ne sont pas joués** : une entrée ou un départ pendant le délai, et une mise en ligne pendant le délai, que la règle des heures interdit.
- **« Autre doit valoir zéro » est un raisonnement.** Back-end le vérifiera à la construction.
- **Le presque sûr passe toujours.** Le critère ne compte que le sûr.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : qui est sur Deviner dans les 21 secondes, avec combien de cercles, et combien valident une manche en moins de dix secondes.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-lettre-article-par-article.md
- docs/etape-6/rapports/depart-en-journee-critere-precisions.md
