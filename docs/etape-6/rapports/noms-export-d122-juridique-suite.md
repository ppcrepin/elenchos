<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les noms de l'export après D-122 : l'avis de Juridique (suite)

## 1. Prêt à copier

**Les noms des clés restent ceux de ma première réponse.** C'est la phrase d'en-tête qui porte la condition « encore nettes » :
- `phrase_de_la_semaine` ;
- `dimanche` ;
- `tensions_deja_annoncees` ;
- `tensions_annoncees_avant_ce_dimanche`.

**La phrase d'en-tête** (`ENTETE`, l. 60, même place) :

« « tensions_deja_annoncees » donne les tensions sur lesquelles ta phrase de la semaine a déjà dit « tu choisis le plus souvent… », encore nettes au « dimanche » indiqué. « tensions_annoncees_avant_ce_dimanche » : parmi elles, celles dites avant ce dimanche-là. Le jeu les garde pour ne pas le redire. »

**`carte.ts`, l. 188, la `duree`** :

```
'Une ligne par joueur, réécrite à chaque révélation du dimanche qu’il ouvre. nettes : les tensions que sa phrase de la semaine lui a déjà annoncées, encore nettes à cette lecture ; une tension qui ne l’est plus en sort à la réécriture suivante. nettes_avant : celles d’entre elles annoncées avant le dimanche de la ligne, qui ne servent que jusqu’au lundi 18h. Effacée avec le joueur'
```

**`carte.ts`, l. 29 à 31, le commentaire** (une ligne de plus) :

```
// - portrait_dimanche.nettes : les tensions que la phrase de la semaine a déjà annoncées au joueur (« tu choisis le
//   plus souvent… », règle 18, D-122), encore nettes à la lecture qui les écrit, sans leur sens (une ligne par joueur ;
//   le nom de la colonne date d'avant D-122) ; portrait_dimanche.nettes_avant : celles d'entre elles annoncées avant le
//   dimanche de la ligne, même durée que la ligne ;
```

**`docs/etape-6/donnees.md`, l. 410** :

`| Tensions que la phrase de la semaine a déjà annoncées au joueur, encore nettes au dernier dimanche dont il a ouvert la révélation, et parmi elles celles annoncées avant ce dimanche (deux fois huit bits, sans leur sens) | 1 | Scalingo | Une ligne par joueur, réécrite à chaque révélation du dimanche qu'il ouvre ; une tension qui n'est plus nette en sort à cette réécriture. La liste d'avant ne sert que jusqu'au lundi 18h. Sans nouvelle révélation ouverte, la ligne reste jusqu'à l'effacement du compte | Règle 18 de `docs/etape-6/regles.md` ; D-122, point 2, et sa lecture retenue par délégation le 24 décembre 2026 ; liste d'avant : Game design, 23 décembre 2026 (`rapports/lecture-du-dimanche-game-design.md`) ; reste après le lundi 18h à peser dans l'analyse d'impact |`

La ligne 439 de `donnees.md` ne change pas par rapport à ma première réponse : « tensions déjà annoncées par la phrase de la semaine ».

## 2. Raisons

**1. Objection de droit : aucune.** Cette lecture est même meilleure pour le droit :
- la base ne garde jamais une tension qui n'est plus nette : c'est plus minimal (art. 5.1.c) et plus exact (art. 5.1.d) ;
- la durée a maintenant une borne de plus : tant que la tension reste nette, et au plus tant que le compte existe (art. 5.1.e) ;
- la base légale, le but, la forme (2 × 8 bits, sans le côté) et l'absence de toute date par tension ne changent pas.

Un seul reste, déjà connu. Le tri ne se fait qu'à une lecture gardée. Une tension qui cesse d'être nette reste donc jusqu'au prochain dimanche ouvert. Si le joueur ne revient pas, elle reste jusqu'à l'effacement du compte. C'est presque rien, comme pour la liste d'avant. Je ne m'appuie pas sur l'affirmation du constructeur, « seule une correction de texte retire la netteté » : mes textes sont vrais quelle qu'en soit la cause.

**2. Pourquoi « encore nettes au « dimanche » indiqué ».** Sans ces mots, « déjà annoncées » se lirait comme un historique complet. Ce serait faux : une tension annoncée en semaine 10, puis sortie, n'y est plus. Le repère est le dimanche de la ligne, et non « aujourd'hui ». Une tension qui a cessé d'être nette depuis y figure encore, et c'était vrai ce dimanche-là. Le premier tiret de chaque liste couvre les cas, le second dit pourquoi la phrase est vraie :
- Premier dimanche :
  - la première liste contient la tension annoncée, ou elle est vide ; la seconde est vide ;
  - la phrase reste vraie : aucune tension n'est dite avant ce dimanche.
- Dimanche sans révélation :
  - rien n'est écrit ;
  - la phrase reste vraie : « le « dimanche » indiqué » est le plus ancien, celui de la ligne.
- Tension annoncée qui cesse d'être nette :
  - elle reste jusqu'à la lecture gardée suivante, puis elle sort ;
  - la phrase reste vraie : jusque-là, elle était encore nette au dimanche indiqué.
- Tension redevenue nette, d'un côté ou de l'autre :
  - elle est dite de nouveau, puis revient dans la liste ;
  - la phrase reste vraie : « pour ne pas le redire » vaut tant qu'elle est dans la liste.
- Révélation refermée avant la phrase :
  - la tension compte comme annoncée ;
  - la phrase reste vraie : j'ai écrit « a déjà dit », et non « t'a dit ».

**3. Le test s'inverse : je le confirme.** Une tension annoncée, puis plus nette à une lecture gardée suivante, sort de `tensions_deja_annoncees`. Elle sort aussi de `tensions_annoncees_avant_ce_dimanche`. Je propose deux tests de plus sur le fichier :
- entre la perte de netteté et le dimanche suivant ouvert, elle y est encore, car la ligne n'est pas réécrite ;
- redevenue nette, elle est annoncée de nouveau, puis revient dans la liste.

**4. « Qui, durée, droits » redevient exact.** La ligne 157 dit « les tensions sur lesquelles tes réponses sont nettes (sans leur sens) ». C'est vrai sous cette lecture. Je retire donc ma proposition « sont devenues nettes ». La phrase de D-116 point 4 e, « Qui, durée, droits ne change pas », tient entièrement.

**5. L'envoi à Apple : rien de nouveau.** Il reste ma condition : les textes ci-dessus doivent être en place avant l'envoi.

## 3. Décisions antérieures touchées

- D-116 point 4 e : ses mots sont remplacés, comme dans ma première réponse, et sa phrase sur « Qui, durée, droits » tient.
- Pour Cohérence : la lecture retenue ajoute à la lettre de D-122 une sortie de la liste et une nouvelle annonce. Dire si cela tient dans la délégation n'est pas de mon ressort.

## 4. Limites

- **Un cas rare : une correction d'étiquette entre le dimanche 18h et le lundi 18h, suivie d'une relecture.**
  - Ce qui se passe : la relecture refait le tri de `nettes`, mais jamais celui de `nettes_avant` (`badges.ts`, l. 252 et 253).
  - La conséquence : la seconde liste pourrait garder une tension absente de la première, et « parmi elles » serait faux ce jour-là.
  - Mon avis : c'est de même nature que les limites d'étiquette déjà écrites en tête de `badges.ts`. Je l'accepte et je l'écris ici.
- **Ce que j'ai lu en plus**, pour savoir ce que contient `nettes_avant` : `badges.ts`, l. 33 à 56 et 228 à 263, dans la copie du lot 3. Rien d'autre, rien de modifié.
- **À essayer avec de vraies personnes** : un lecteur comprend-il « encore nettes au « dimanche » indiqué » sans connaître le jeu ?
