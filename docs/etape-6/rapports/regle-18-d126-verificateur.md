<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 18 et la lettre de D-122 et D-126 : le rapport du Vérificateur

Fichiers relus : `docs/etape-6/regles.md` (règle 18, l. 331 à 358 ; table, l. 406 ; J9, l. 828 à 832 ; J10, l. 866 à 870) ; `docs/produit.md` (l. 72 et 237) ; `docs/decisions.md` (D-122 ; D-126, lecture de l'équipe, point 5, « Ne décide pas », « À dire au porteur », précision du soir ; D-116 point 4 e) ; `docs/etape-6/message-d126-apres-coup.md` (l. 8 et 9) ; le rapport de Cohérence.

## Verdict

**OK avec corrections mineures.** La règle 18 est fidèle à D-122 et à D-126, et je n'ai trouvé aucune contradiction de fond. Trois phrases laissent toutefois un constructeur hésiter, et la ligne Source ne dit pas que la condition de D-126 reste ouverte.

**Note de clarté : 7/10.** Les deux citations mot pour mot sont denses, mais justes ; ce sont les phrases de liaison autour d'elles qui demandent une retouche.

Réponses aux quatre questions :

| Question | Réponse |
|---|---|
| 1. Fidélité aux décisions | Oui. Aucun écart avec D-122 points 1 et 2, D-126 points 5 a, 5 b et 5 e, ni D-116 point 4 e tel que modifié. |
| 2. Contradiction interne, ou avec J9 et J10 | Aucune de fond. Deux ambiguïtés (corrections 1 et 2). J9 donne le bon résultat, mais l'explique par l'ancienne règle (correction 4). J10 tient, sauf un cas que D-126 laisse ouvert (correction 5, facultative). |
| 3. Ligne Source | Renvois justes, citation du message juste. Le statut est honnête, mais ne dit pas que la condition n'est pas constatée (correction 3). |
| 4. Lisible pour qui construit | Oui, après les corrections 1 et 2. |

## Les contrôles

1. **Exactitude.** Rien à signaler sur le fond.
   - L'en-tête (dimanche sans révélation) suit D-122 point 1.
   - La forme 1 suit la lettre de D-122 point 2.
   - Les deux citations sont identiques à D-126 points 5 a et 5 e (lecture phrase à phrase, sans outil de comparaison).
   - Le cas de Hugo suit D-126 point 5 e ; « 18h08 » vient de D-116 point 4 e : interprétation raisonnable, à laisser.
   - La ligne de la table (l. 406) est juste.
2. **Décisions modifiées.** Aucune de plus que celles que la ligne Source nomme.
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler : la phrase reste visible du seul joueur.
5. **Sur-promesses et inventions.** Aucune invention. La ligne de J10 « Si L redevient net un jour… » promet un peu plus que ce qui est construit, dans un cas que D-126 laisse ouvert (correction 5).
6. **Clarté.** Trois points, corrections 1, 2 et 4.
7. **Format.** Rien à signaler pour `regles.md`. Deux remarques de ton dans `produit.md` (partie à part).
8. **Niveau d'exigence et circuit.** La lettre vient de Game design et Cohérence a relu : le circuit est tenu. Les deux ajouts hors périmètre (D-122 point 1, définition de la lecture gardée) sont des textes de Cohérence, pas de Game design. Je les trouve fidèles, à la correction 2 près.

## Corrections proposées

### Correction 1 (recommandée) : la forme 1 et les relectures

La forme 1 dit qu'elle « ne vaut qu'à la première lecture ». La citation de 5 e dit que la phrase relue « redit cette tension ». Les deux sont compatibles, mais un constructeur peut y lire une contradiction : la phrase de la forme 1 se montre bien à la relecture.

**Texte actuel (l. 338)** :
> Cette forme ne vaut qu'à la première lecture du dimanche (puce suivante).

**Texte proposé** :
> Cette forme ne se choisit qu'à la première lecture du dimanche ; une relecture peut redire la tension annoncée à cette première lecture, jamais en annoncer une autre (puce suivante).

« Ne vaut qu'à la première lecture » est le mot de D-126 point 5 e ; le texte proposé en garde le sens.

### Correction 2 (recommandée) : la définition de la lecture gardée

« Déjà annoncées » ne dit pas si la tension annoncée ce dimanche-là en fait partie. Elle en fait partie : D-126 point 5 a (« annoncée dès que cette lecture a montré sa phrase ») et point 5 c (deux listes, dont « celles dites avant ce dimanche-là »).

**Texte actuel (l. 346)** :
> - La lecture gardée : ce que la première lecture de chaque dimanche garde, les tensions déjà annoncées et encore nettes (D-116 point 4 e ; D-122 point 2 ; D-126 point 5 a).

**Texte proposé** :
> - La lecture gardée : ce que la première lecture de chaque dimanche garde, les tensions annoncées jusqu'à ce dimanche compris et encore nettes. Un dimanche sans révélation ne garde rien (D-116 point 4 e ; D-122 points 1 et 2 ; D-126 points 5 a et 5 c).

### Correction 3 (nécessaire) : le statut dans la ligne Source

La ligne donne la condition sans dire où elle en est. D-126, précision du soir : le message est parti, et le porteur n'a pas écrit « J'ai lu ». Je n'ai trouvé au journal aucune mise en ligne du lot 3 (D-127 et D-129 portent sur Chrome). La condition est donc ouverte, et elle bloque cette mise en ligne.

**Texte actuel (l. 358, fin)** :
> […] ; il n'a pas écrit « J'ai lu » ; il peut la renverser. Condition de D-126 : il la lit avant la mise en ligne du lot 3. Relu par Cohérence (`rapports/regle-18-d126-coherence.md`).

**Texte proposé** :
> […] ; il n'a pas écrit « J'ai lu » ; il peut la renverser. Condition de D-126, pas encore constatée : il la lit avant la mise en ligne du lot 3 ; son annonce la redit, avec le cas de Hugo (D-126 point 5 e). Relu par Cohérence (`rapports/regle-18-d126-coherence.md`), puis par le Vérificateur.

Le reste de la ligne Source est juste et ne se retouche pas.

### Correction 4 (recommandée) : J9

Cohérence la disait facultative ; je la recommande. Le résultat de J9 est bon, mais sa justification (« Au dimanche précédent, son seul curseur net était P ») est la comparaison que D-122 a remplacée. Un constructeur qui lit l'exemple construit l'ancienne règle. Et avec la nouvelle lettre, J9 n'est juste que si P est déjà annoncé : sinon, P et L seraient en concurrence.

**Texte actuel (l. 831)** :
> - Au dimanche précédent, son seul curseur net était P. Aujourd'hui, P et L sont nets : L est devenue nette.

**Texte proposé** :
> - P est net depuis la semaine 9 et sa phrase l'a déjà annoncé. Aujourd'hui, P et L sont nets : L est nette et pas encore annoncée.

« Déjà annoncé » est une prémisse de l'exemple fictif, pas un fait du projet. Elle suppose que Marie a eu une révélation un dimanche depuis la semaine 9, ce que ses journées laissent entendre.

### Correction 5 (facultative) : le cas laissé ouvert

D-126, « Ne décide pas » : une tension perdue puis revenue entre deux lectures gardées n'est pas annoncée de nouveau, « écart à la lettre de J10 pour ce seul cas, non décidé ici ». Dans J10, L cesse d'être net un jeudi : si L revenait avant le dimanche, la ligne « dira de nouveau » serait fausse. La règle 18 n'en dit rien.

**Texte proposé**, sous-puce à ajouter après le cas de Hugo :
> - Cas non décidé (D-126, « Ne décide pas ») : une tension annoncée qui cesse d'être nette puis le redevient entre deux lectures gardées n'est pas annoncée de nouveau.

### Remarque facultative : « à cet instant »

L'en-tête (l. 337) dit « sur le portrait à cet instant ». La sous-puce de la l. 347 dit « Moi tel qu'il était le dimanche ». Pour une relecture du lundi, la seconde l'emporte. Si vous voulez lever le doute : « sur le portrait à cet instant (réponse du dimanche comprise ; relue le lundi, voir plus bas) ».

## Les deux lignes de `docs/produit.md`

**Fidélité : oui pour les deux.** L'ordre des formes, « une seule par dimanche » et « le dimanche où quelque chose t'est révélé » suivent D-122 points 1 et 2 et D-126 point 5.

**Ton : deux retouches.**

### Ligne 72 (recommandée)

« À la première lecture » ne se comprend pas sans la règle 18 : première lecture de quoi ? Et « annoncée » n'a pas de sujet.

**Texte actuel** :
> Elle dit, dans cet ordre : une tension devenue nette et pas encore annoncée, une seule par dimanche, à la première lecture (« Entre sécurité et liberté, tu choisis le plus souvent la liberté. » ; D-122 point 2, D-126 point 5) ; sinon […]

**Texte proposé** :
> Elle dit, dans cet ordre : une tension devenue nette que ta phrase n'a pas encore annoncée, une seule par dimanche, les autres attendant les dimanches suivants (« Entre sécurité et liberté, tu choisis le plus souvent la liberté. ») ; elle ne l'annonce que la première fois que tu lis ta phrase ce dimanche-là, jamais quand tu la relis (D-122 point 2, D-126 point 5) ; sinon […]

### Ligne 237 (nécessaire)

La section 9 parle au porteur (« votre document »). « T'est révélé » y mêle le « tu » du produit.

**Texte actuel** :
> - **Le portrait** (§5) : la phrase du jour arrive juste après la réponse ; la phrase de la semaine, le dimanche où quelque chose t'est révélé (D-122 point 1).

**Texte proposé** :
> - **Le portrait** (§5) : la phrase du jour arrive juste après la réponse ; la phrase de la semaine, le dimanche où quelque chose est révélé au joueur (D-122 point 1).

C'est la lettre même de D-122 point 1.

### Ligne 122

D-122 la nommait dans « À aligner » (ancienne l. 120). Elle n'est pas retouchée : « ta phrase de la semaine (règle 18, R2) », dans les titres du dimanche. Elle reste vraie par son renvoi à la règle 18. Je ne demande rien ; si vous voulez clore la liste de D-122, notez au journal qu'elle a été relue et laissée.

## Ce qui est correct

- Les deux citations de D-126, à ne pas toucher.
- L'en-tête sur le dimanche sans révélation.
- Les formes 2, 3 et 4.
- La sous-puce « Moi tel qu'il était le dimanche » et le cas de Hugo.
- La ligne de la table (l. 406).
- Dans la ligne Source : les renvois, la phrase citée du message (mot pour mot, l. 8 du message), « dite » et non « lue ».
- J10, l. 870, hors le cas ouvert.

## Décisions antérieures touchées

Aucune par mes corrections. Elles précisent des mots, pas une règle.

## Limites

- Relecture courte. Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, contrairement à mon socle.
- Rien lu sous `jeu/` ni `docs/essai/`, comme demandé. Ce que la lecture gardée contient vraiment (correction 2) est vérifié contre D-126, pas contre le code.
- « Aucune mise en ligne du lot 3 » : je l'ai cherchée par mots-clés dans le journal, de D-127 à D-136, sans lire ces entrées en entier. À confirmer avant de poser « pas encore constatée ».
- Les statuts « proposé » de la forme 4 et de la barre, dans la règle 18, ne sont pas revus ; `produit.md` les présente comme précisés par D-052. Hors périmètre, à vérifier un jour.
- Cohérence a relevé une question toujours ouverte : une réponse donnée le lundi avant 18h change-t-elle la phrase relue ? D-126 ne le dit pas. À Game design ou Back-end.
- Mes textes proposés ne sont relus par personne. La correction 2 et la ligne 72 touchent des mots de règle : un coup d'oeil de Game design serait justifié.
- À tester avec de vraies personnes (D-122, « À observer en bêta ») : une annonce en retard paraît-elle « déjà sue » ?
- Je tourne sur un modèle voisin de celui des auteurs : un second regard, pas un regard indépendant.
