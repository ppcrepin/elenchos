<!-- Cohérence, deux cas étroits hors du délai, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Deux cas étroits hors du délai : la relecture de Cohérence

**Verdict en une ligne : ni une modification de la lettre de D-187 point 2, ni une précision qu'il laisse ouverte ; c'est la piste qui joue hors de sa borne, donc ma condition n'est pas remplie et « tenu » ne s'écrit pas encore. La fermer est à l'équipe ; l'accepter telle quelle irait au porteur.**

Rapport relu : `docs/etape-6/rapports/depart-en-journee-piste-a-chaque-calcul.md`.

## 1. Les deux cas, contre la lettre de D-187 point 2

**La lettre des quatre puces n'est pas enfreinte.** Back-end l'écrit : « Dans aucun cas une manche ouverte ne bouge, et aucun proche ne passe d'un cercle à un autre. » Le proche touché n'avait pas encore de place.

**Mais ce n'est pas la précision du moteur laissée ouverte.** La différence avec l'ordre de placement tient en un point.
- **L'ordre de placement** : entre deux proches sans place, la règle 3 ne dit pas qui passe en premier. Le moteur choisit. C'est ouvert.
- **Ici** : le calcul de la piste oublie un fait acquis. Un proche déjà placé ailleurs ne compte plus dans le nouveau cercle (dernière puce du point 2 : il « n'y est ni servi ni proposé »). La référence en tient compte, la piste non, au moment de juger si l'absence d'un proche « viderait la manche » (règle 3, première puce).
- **Ce que cela donne** : dans l'exemple de Back-end, la carte de Nina va dans « Autre » au lieu de « Nouveau ». Dans 832 et 122 journées, cela se voit. C'est une lecture de la dernière puce différente de celle que le texte unique fixe à l'article 10 (« le nouveau cercle est calculé en une fois, privé des proches déjà placés »).

**La cause est dite par Back-end lui-même** : « Rien de ce que le serveur garde ne distingue ce calcul du premier calcul après le délai. » L'exception du point 9 ne vaut que dans les 21 premières secondes. La piste la déborde.

**Ma condition** était : hors de la borne, le signe ne change rien. Elle tient dans six cas sur huit, pas dans deux. D-187 point 2 n'est donc pas « tenu » en entier.

## 2. Qui tranche ?

Deux options, celle que je recommande en premier.

1. **Fermer l'écart (Recommandé) : à l'équipe, par délégation.** C'est une correction de construction, sans règle nouvelle. Elle ramène le code à la référence de l'article 10. Juridique donne son avis si une donnée s'ajoute (partie 3).
2. **Le dire comme une modification : au porteur.** Trois raisons.
   - Une manche vide que la référence aurait gardée touche « ce qu'on devine » : c'est la lecture du Vérificateur au point 8, reprise à l'article 13.
   - Le cas des deux entrées dépend de la dernière puce du point 2, qui attend déjà sa réponse.
   - « La rareté ne se plaide pas » (article 13). « Cas étroit » n'est pas un motif de délégation.

**Avant de choisir, un fait manque : le second cas est-il atteignable ?** Back-end force le réveil « sans la contrainte "moins de trois membres actifs" ». Si deux cercles ne peuvent pas se réveiller ensemble dans le vrai jeu, ce cas tombe. Le premier demande deux invitations acceptées sans aucune lecture entre elles, et un nouveau proche commun aux deux cercles.

## 3. La marque « journée fixée » et les décisions sur les données

**D-048 n'est pas touché.** Il porte sur l'hébergeur, et sur le fait que les agents n'accèdent jamais à la base réelle. Une ligne de plus n'y change rien.

**Ce qui est touché, et doit être complété si la marque est construite :**
- **D-187 point 5.** La donnée décrite est « une ligne par proche », sans heure, où le joueur « n'ajoute que des lignes ». La marque est une donnée de plus, par joueur et par jour. La migration prévue (une table) change.
- **D-187 point 6.** Les quatre points de Juridique s'appliquent à elle aussi : la carte du code, la carte des données, « Emporter mes données », l'effacement avec le compte. Même durée que les places (environ 34 heures). Juridique dit si « rien ne change dans la politique de confidentialité » reste vrai.
- **D-066 point 4** (« sans heure gardée sous la personne ») : tenu si la marque n'a pas d'heure, comme Back-end le propose.
- **D-042 point 2** : appliqué, usage « faire tourner le jeu ».

**Ce que la marque dit d'un joueur** : qu'il a ouvert le jeu après 18h ce jour-là. Les lignes de places le disent déjà par leur seule existence. C'est mon raisonnement ; Juridique tranche. Son avis est dû avant la construction, et la décision reste déléguée tant qu'aucun texte pour les joueurs ne change.

## 4. Les 1 121 paires du jour d'une entrée

**Elles relèvent de la question du point 8, mais ce n'est pas l'effet que cette question décrit.**
- **Le point 8 parle d'une manche vide** le jour de l'entrée (« Rien à deviner dans ce cercle aujourd'hui »). Les 3 936 nouveaux cercles sautés sont ce chiffre-là.
- **Les 1 121 sont autre chose** : un proche sans réponse, déjà placé « nulle part » ou dans une manche sans carte, n'est pas proposé dans le nouveau cercle, qui a des cartes.

**Trois constats.**
- **L'exigence du texte unique ne peut pas être tenue.** L'article 10 exige zéro au second compte ce jour-là. La dernière puce du point 2 dit « ni servi ni proposé ». Les deux se contredisent. Je l'avais confirmé sans le voir, je le dis.
- **Sans doute aucune certitude nouvelle.** Dans les 1 121 cas, toutes les manches de ce proche étaient déjà sans carte avant l'entrée. Marie savait donc déjà qu'il n'avait pas répondu : c'est le genre « toutes ses manches sont sautées », qui existe dans le jeu validé. C'est mon raisonnement, à vérifier par un compte : parmi les 1 121, combien étaient déjà sûrs avant l'entrée.
- **La lettre de la dernière puce est plus large que nécessaire.** Pour ce proche, elle se heurte à la cinquième puce de la règle 3 (un visage « dans une seule de mes manches qui ont des cartes », D-065 point 1, décision du porteur). Pour les 442 « nulle part », elle est même ambiguë : le point 2 définit la place comme un cercle, et « nulle part » n'en est pas un.

**Ce qui est dû.**
1. Back-end fait le compte ci-dessus.
2. Game design dit si la dernière puce doit se resserrer aux proches placés dans une manche qui a des cartes. C'est une mécanique, pas mon rôle.
3. Le message préparé pour le point 8 est relu avec ce fait avant de partir. Si D-065 point 1 est en jeu, le porteur doit le lire dans la question.
4. Le Vérificateur dit comment l'exigence de l'article 10 se lit d'ici là. Je ne propose pas de réécrire le texte unique.

## 5. Autres points

- **Un écart de comptage dans le rapport.** L'en-tête dit « cinq cas sur six » et « un cas étroit ». Le tableau montre huit lignes, dont deux qui s'écartent.
- **D-065 point 1** : tenu dans le délai. Le second compte de l'article 9 vaut zéro sur les cinq lignes.
- **V1 et V2** : toujours prises. Mon cas fixe donne le même écran. Ma réserve n'est pas rouverte.
- **À inscrire au journal** : la construction du point 9 (piste à chaque calcul), la phrase « que C ne fait jamais refuser » à retirer, et ces deux cas tant qu'ils ne sont pas fermés.

## Limites

- Je n'ai pas lu le code, ni `docs/etape-6/message-depart-en-journee.md`. Je ne sais pas ce que la question du point 8 dit déjà au porteur.
- Mon analyse des deux cas repose sur un seul exemple (Nina) et sur la description de Back-end.
- « Déjà sûr avant l'entrée » pour les 1 121 est raisonné, pas compté.
- Hors du délai, Back-end n'a joué qu'un tirage par monde. Les chiffres 1 938 et 278 peuvent changer avec tous les tirages.
- Le réveil est forcé dans le test. Je ne sais pas si le second cas existe dans le vrai jeu.
- Je ne suis pas Juridique. Ce que je dis de la marque est une lecture des décisions, pas un avis de droit.
- À observer avec de vraies personnes : combien de joueurs acceptent deux invitations le même soir sans rouvrir Aujourd'hui entre les deux.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
