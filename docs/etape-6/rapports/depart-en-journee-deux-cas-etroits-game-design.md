<!-- Game design, deux cas étroits hors du délai, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Deux cas étroits hors du délai : Game design

**Recommandation en une ligne.** Fermer par la marque « journée fixée », pour que la règle reste celle qui est écrite ; le second compte du jour d'une entrée n'est pas un défaut mais la conséquence de la dernière puce, déjà posée au porteur, et c'est mon texte unique qui avait tort d'y exiger zéro.

## 1. L'un des deux placements est-il faux ?

**Celui de la référence suit la lettre. Celui de la piste n'est permis que quand il revient au même.**

- **Ce que dit D-187 point 2.** Le jour d'une entrée, un proche qui a déjà sa place n'est ni servi ni proposé dans le nouveau cercle. Un proche sans place, lui, se place selon la règle 3 : là où son absence viderait la manche, sinon par tirage.
- **Le placement de la référence** juge « son absence viderait la manche » sur les proches qui peuvent vraiment y être servis. Les proches déjà placés ailleurs n'y comptent pas, puisqu'ils n'y seront pas servis. C'est la lecture fidèle.
- **Le placement de la piste** juge sur toute la journée, comme si rien n'était fixé. Il peut donc croire qu'un cercle a d'autres cartes à servir, alors que leurs auteurs ont leur place ailleurs.
- **Quand les deux manches gardent des cartes dans les deux cas**, c'est un tirage contre un autre. Les deux sont permis, et le joueur ne voit aucune différence de règle.
- **Quand la piste vide une manche que la référence garde**, c'est un écart à la règle 3. Je ne sais pas combien des 832 et 122 écarts visibles sont de ce genre : le rapport ne le dit pas.

**Ce que D-187 point 2 garantit d'abord est tenu dans les deux cas** : aucun proche ne passe d'un cercle à un autre, et rien n'apparaît dans une manche ouverte.

**Pour le joueur** (exemple fictif, repris de Back-end) : Marie accepte deux invitations à la suite sans revenir sur Aujourd'hui. Nina est dans les deux nouveaux cercles et a répondu. Sa carte sort dans l'un ou dans l'autre. Marie ne voit rien d'anormal, sauf si l'un des deux cercles se retrouve sans rien à deviner alors qu'il aurait pu en avoir.

## 2. Le dire, ou le fermer ?

**Le fermer, par la marque « journée fixée ».** Quatre raisons.

1. **La règle n'a pas à suivre le code.** La modifier ajouterait une phrase à la règle 3 pour un cas que personne ne verra, et seulement parce que le serveur ne sait pas reconnaître un moment. Une phrase de plus doit prouver qu'elle vaut pour le joueur. Celle-ci ne vaut rien pour lui.
2. **La puce touchée attend la réponse du porteur.** La retoucher par délégation pendant qu'elle lui est posée serait la modifier en douce.
3. **La marque couvre aussi les cas que personne n'a listés.** Back-end a essayé huit sortes d'événements et en a trouvé deux qui s'écartent. Le signe actuel peut réapparaître. La marque donne une borne simple à dire et à tester : une fois la journée fixée, la piste ne joue plus jamais.
4. **Je ne sais pas si l'écart peut découvrir un proche.** Tant que le genre des écarts visibles n'est pas connu, fermer est le choix prudent.

**Ce que la marque coûte.**
- Une donnée de plus par joueur et par jour, sans heure ni contenu. Elle dit seulement que le joueur a ouvert le jeu après 18h, ce que ses places du jour disent déjà.
- L'avis de Juridique est dû, avec les quatre points de D-187 point 6 (carte du code, carte des données, « Emporter mes données », effacement avec le compte).
- Rien ne presse : rien ne part avant Apple.

**Si la marque se révèle trop lourde** (Juridique ou Back-end), je préfère un reste ouvert nommé dans D-187 à une phrase dans la règle. Il dirait le cas et ses deux conditions. Ce serait le second choix, pas le mien.

**Aux trois horizons** : rien de visible à 90 secondes, à une semaine ni à trois mois, dans les deux options. C'est justement pourquoi la règle ne doit pas porter ce cas.

## 3. Le second compte du jour d'une entrée

**Je confirme : ce n'est pas un défaut de construction. C'est la dernière puce de D-187 point 2, appliquée à la lettre, et c'est la question déjà prévue au porteur.**

- **Ce que sont les 1 121 paires.** Un proche sans réponse a déjà sa place, « nulle part » ou dans une manche sans carte. Le nouveau cercle a des cartes. La puce interdit de l'y proposer.
- **La référence donne le même compte.** Le code n'ajoute rien à ce que la règle demande.
- **Marie n'apprend rien de nouveau sur ce proche, selon mon raisonnement.** Avant l'entrée, toutes ses manches étaient déjà sautées : elle savait déjà qu'il n'avait pas répondu. Son absence dans le nouveau cercle ne dit rien de plus. Back-end doit le vérifier sur les 1 121 paires.
- **Ce qui reste vrai** : un jour ordinaire, ce proche aurait eu son visage dans le nouveau cercle. Le jour de l'entrée, il ne l'a pas. C'est un visage de moins pour couvrir les autres.

**Mon texte unique avait tort sur ce point.** L'article 10 exige « le second compte vaut zéro » le jour d'une entrée. Cette exigence contredit la puce elle-même. Je propose de la remplacer par :

> Le jour d'une entrée, le second compte de C est égal à celui de la référence : aucune paire de plus. Son nombre est rapporté au porteur, avec celui des nouveaux cercles sautés.

- **C'est un allègement de l'article 10, dit comme tel.** Il vient avant tout chiffre du critère. Les articles 4 à 6 et 13 ne bougent pas.
- **Il doit être confirmé par le Vérificateur et par Cohérence**, comme l'allègement du jour de la mise en ligne.
- **Pour la question au porteur** : les deux chiffres y vont ensemble, les 3 936 nouveaux cercles sautés et les 1 121 proches non proposés. Sans le second, la question serait incomplète.

## 4. Ce qu'on dit à Back-end

1. Construire la marque « journée fixée », après l'avis de Juridique. La piste ne joue que si la marque est absente.
2. Refaire les huit lignes du point 4 : zéro écart exigé sur toutes, les deux cas étroits compris.
3. En attendant, classer les écarts visibles des deux cas : une manche vidée que la référence garde, un proche proposé nulle part, ou un simple autre tirage.
4. Vérifier sur les 1 121 paires que le proche était déjà sûrement sans réponse avant l'entrée.
5. Le test du second compte du jour d'une entrée passe de « zéro » à « égal à la référence », une fois l'allègement confirmé.

## Décisions antérieures touchées

- **D-187 point 2** : non modifié. C'est le but de la marque.
- **D-187 point 5** (les données du jour) : une donnée de plus par joueur et par jour, si la marque est retenue.
- **D-187 point 6** (Juridique) : un avis de plus est dû, sur la marque.
- **D-187 point 8** (la question au porteur sur le jour d'une entrée) : un second chiffre s'y ajoute. Non modifié.
- **Mon texte unique, article 10, jour d'une entrée** : l'exigence « le second compte vaut zéro » est fausse et allégée en « égal à la référence ». Je le dis comme un allègement, à confirmer.
- **Ma note précédente** (« D-187 point 2 : tenu, sous la borne ») : la borne n'était pas tenue dans deux cas. La marque la rend vraie.
- **Règle 3, D-065 point 1 (porteur, par D-069), D-011** : non modifiés.

## Limites

- **Lu cette fois** : le rapport de Back-end et D-187 points 1 à 4, en entier. Pas le code, ni D-187 point 5.
- **Je ne connais pas le genre des écarts visibles.** Ma réponse à la question 1 est une lecture de la règle, pas un constat sur les 832 et 122 cas.
- **« Marie savait déjà » est un raisonnement.** Il suppose qu'un proche sans réponse dont une autre manche a des cartes y aurait déjà son visage. À vérifier par Back-end.
- **Hors du délai, un seul tirage par monde a été joué.** Les chiffres de ces deux cas peuvent changer avec tous les tirages.
- **Le réveil de deux cercles est forcé dans le test**, sans la condition sur les membres actifs. Ce cas existe peut-être moins qu'il n'y paraît.
- **Le jour d'une entrée, les nouveaux proches ont toujours répondu dans le modèle.**
- **Le coût de la marque n'est pas le mien à estimer.** Je la recommande pour la règle, pas pour la technique.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : combien acceptent deux invitations le même jour sans repasser par Aujourd'hui.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-piste-a-chaque-calcul.md
- docs/decisions.md (D-187, points 1 à 4)
