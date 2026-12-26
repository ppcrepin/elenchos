<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : la phrase fixe des suppressions, l'avis de Game design

## En bref
- **Le risque est faible pour le joueur.** L'écart en cause vaut moins d'une bonne intuition de plus par mois. Un soir sans texte, ou un texte faible imposé, coûterait beaucoup plus.
- **Je recommande une cinquième voie : la phrase reste une forme, mais elle ne bloque que les textes qui la portent.** Les jours 31 et 32 s'ouvrent à toute forme que le serveur accepte. Aucune suppression rejetée n'entre tant que l'écart dure.
- **Un point de fond trouvé en lisant** : `docs/produit.md` (règle validée avec D-041) nomme la phrase fixe parmi les formes. C'est donc le serveur qui s'écarte du produit, pas `construire.py`. La voie 1 modifie D-041.

## 1. Le vrai risque pour le joueur
**Fréquence.** La phrase revient 13 fois sur les jours 4 à 30, soit environ 3,4 fois par semaine, presque un texte sur deux.

**Justesse de l'intuition « phrase, donc rejeté ».**
- Aujourd'hui : 9 sur 13, soit 69 %.
- La règle tolère jusqu'à deux sur trois : 67 %.
- Avec un adopté de plus (5 sur 14) : 64 %.
- Entre le lot actuel et un lot conforme, l'écart porte sur moins d'un texte par fenêtre de 4 semaines.
- Hypothèse : si le lot est à peu près moitié adopté, moitié rejeté (D-028 le borne entre un et deux tiers, je n'ai pas le chiffre), un joueur qui a repéré la phrase devine le vote juste environ 2 à 3 fois de plus par mois.

**Ce que le jeu perd.**
- Rien en points, titres, badges ou portrait. Les points ne viennent que des attributions (règles 10 à 14) : deviner le vote ne rapporte rien.
- Ce qui est touché : la surprise de la ligne du vote à 18h, ces jours-là.
- La ligne de l'avis du cercle garde la moitié de sa surprise : le joueur peut s'attendre au vote, mais pas à l'avis de son cercle.
- Hypothèse à tester : un joueur qui croit le texte rejeté pourrait pencher sa réponse. Cet effet serait plus faible que celui de l'auteur, que le jeu masque déjà.
- La promesse (D-002) est intacte. La phrase ne dit rien de qui, dans le cercle, a pensé quoi.

**Exemple (fictif, la vraie phrase n'est pas dans mes sources).** Mardi, Inès lit un texte qui porte la phrase. Elle se dit « rejeté, sans doute ». À 18h, « Texte rejeté. » ne la surprend pas. Ce qu'elle attendait à 17h55, c'était de savoir si la carte « Neutre » était bien celle de Hugo, et la phrase ne le lui disait pas.

**Le vrai risque, à trois mois, n'est pas ce trou.** Ce serait une dérive : des suppressions rejetées, faciles à trouver, qui rempliraient la moitié du lot. L'intuition passerait alors à 80 % ou plus, avec la monotonie d'une même phrase un jour sur deux.

## 2. Les voies, jugées
1. **Ne plus compter la phrase.** Débloque à coup sûr. Mais modifie D-041 : `produit.md` nomme « phrase fixe » dans la liste des formes, et prévoit de servir des suppressions adoptées « pour que sa phrase fixe ne vaille plus rejeté ». Surtout, cette voie retire le frein contre la dérive. C'est mon second choix.
2. **Passer outre C14 avec un orateur à trois raisons.** Touche D-073 point 8 (au plus trois raisons dans le lot). Le même député apparaîtrait une quatrième fois à 18h en un mois, ce qui se lit comme une voix favorisée. Et cela ne remplit que le jour 31 : d'après Contenu, le jour 32 exige aussi une suppression adoptée. Écartée.
3. **Relâcher D-097 point 1.** Fausse ce qui nourrit le portrait. Un joueur qui dit souvent « favorable » serait poussé vers une valeur. Cela contredit aussi les conditions que Game design a posées à D-097 point 3. C'est la voie la plus chère pour le joueur, sur la récompense à long terme. Écartée.
4. **Attendre les votes nouveaux.** Le texte du jour 31 (21 janvier) doit être prêt vers le 7 janvier (règle des 14 jours, `docs/etape-6/sortie/textes-apres-jour-26.md`), alors que l'Assemblée reprend le 5. Les suppressions adoptées sont rares, et leur sort final est rarement établi aussitôt (D-073 point 7). Le plus probable : deux soirs vides. Écartée.
5. **Autres voies.**
   - *Réécrire le résumé.* C'est le remède prévu par la règle (« sinon, la forme est réécrite »), donc aucune décision touchée. Mais le joueur doit savoir qu'il vote sur un retrait : une autre formulation efface l'indice visible d'un coup d'œil, pas celui qu'on trouve en lisant. Il faudrait réécrire et revérifier une dizaine de textes déjà vérifiés. Et si la phrase sert à dire ce que veut dire « favorable », la varier risque des réponses à l'envers. Piste pour les textes neufs, avec UX, pas maintenant.
   - *Fenêtre plus longue.* Elle cache les séries de quatre semaines, que le joueur remarque le plus. Et elle ajoute une troisième durée à retenir. Écartée.
   - *Arrondir le tiers (4 sur 13 passe).* L'effet est étroit mais affaiblit tous les petits comptes : 1 sur 4 passerait. Et cela ne tient plus dès qu'un autre adopté sort de la fenêtre. Écartée.
   - **La règle juge le texte qui entre : recommandée.**

## 3. La voie recommandée
**La règle, en une phrase.** La phrase fixe reste une forme. Un texte qui la porte n'entre que si, dans chaque fenêtre de 28 jours qui le contient, la phrase garde au moins un tiers d'adoptés et un tiers de rejetés. Si la fenêtre est déjà hors des bornes sans lui, il ne doit pas l'en éloigner. Un texte qui ne la porte pas n'est jamais bloqué par elle.

**Pourquoi.**
- **Elle protège ce que D-041 protège.** Aucun texte nouveau ne peut rendre l'indice plus fort. Bloquer un texte sans la phrase ne protège aucun joueur : la fenêtre se dégrade parce qu'un adopté ancien en sort, pas à cause du nouveau venu. C'est le raisonnement que l'équipe a déjà retenu dans D-097 point 3 : « lue fenêtre par fenêtre, la première rédaction interdisait tout décalage […] sans protéger aucun joueur ».
- **Elle ouvre les jours 31 et 32** sans attendre une suppression adoptée qui n'existe pas.
- **Elle garde le frein.** Aucune suppression rejetée n'entre tant que l'écart dure. Le lot gagne en variété, et l'écart se résorbe à mesure que les anciennes suppressions sortent de la fenêtre.

**Les trois horizons.**
- *90 secondes* : rien de visible. Les 21 et 22 janvier ont un texte normal.
- *Une semaine* : moins de textes de suppression d'affilée.
- *Trois mois* : l'indice ne dépasse jamais ce que le lot actuel contient déjà, et il baisse quand le lot se renouvelle.

**Le prix, franchement.** Pour cette forme, les bornes ne sont plus garanties sur chaque fenêtre. Elles peuvent rester dépassées un temps, par le seul vieillissement du lot : 69 % aujourd'hui, peut-être plus si les adoptés sont en début de lot (voir le point 5 pour Contenu).

## 4. Décisions antérieures touchées
- **Ceci change la règle « Une forme n'annonce jamais le vote » de `docs/produit.md`, validée avec D-041**, pour la seule phrase fixe :
  - les bornes deviennent une condition sur les textes qui portent la phrase ;
  - « sinon, la forme est réécrite » ne s'applique pas quand l'écart vient du vieillissement du lot.
- **Précise D-073 point 9** (à ratifier). « Les outils de Contenu suivent le contrôle du serveur » : nos outils comptent en plus la phrase fixe, que nomme `produit.md`, selon cette règle.
- **D-097 point 3** est cité comme précédent. Il n'est pas modifié.
- **Rien d'autre n'est touché** :
  - la promesse (D-002) ;
  - le calcul du portrait (règles 16 à 18). D-126 point 5 e ne s'applique pas ;
  - D-028, D-073 points 5, 7 et 8, C14, D-097 point 1, E9 (D-030), D-074.
- **Statut** : arbitrage de l'équipe. Il peut être décidé par délégation (D-102 point 1) après Cohérence et le Vérificateur, sur le modèle de D-071, puis dit au porteur en une ligne. Sinon, le QCM ci-dessous.
- **Pour Cohérence** : le serveur ne compte pas une forme que `produit.md` nomme. Cet écart existe quelle que soit la voie retenue.

**QCM, si l'orchestrateur le pose** (mots courants, D-082). « Une même phrase revient dans presque un texte sur deux : celle des votes pour retirer un article. Ces votes sont plus souvent rejetés. Faut-il qu'elle bloque les autres textes ? »
1. **Elle ne bloque que les textes qui la portent (Recommandé).** Les soirs du 21 et du 22 janvier peuvent avoir un texte, et on n'ajoute plus de rejet avec cette phrase tant que l'écart dure.
2. **On ne la compte plus.** C'est le plus simple, mais rien n'empêche alors l'écart de grandir.
3. **La règle reste telle quelle.** Rien ne change, mais deux soirs risquent de rester sans texte.

## 5. Ce qu'il faut dire à Contenu
1. **La règle à appliquer** dans `construire.py` est celle du point 3, mot pour mot. Pour une suppression adoptée, « ne pas éloigner des bornes » est toujours vrai dans une fenêtre qui manque d'adoptés.
2. **Avant toute fiche**, refaire l'essai sur une copie, et confirmer que les jours 31 et 32 acceptent un texte sans la phrase (le serveur les accepte déjà).
3. **Reprendre la recherche des jours 31 et 32 avec toutes les formes du serveur.**
   - D'abord le candidat « établi en partie ». Ses deux points restent à lever : le sort des dispositions secondaires, et la tension, à la lecture à l'aveugle.
   - Ensuite, les pistes des passes antérieures criblées avec les seules formes du serveur. Elles n'étaient fermées qu'à cause de la phrase.
4. **Les suppressions.**
   - Rejetées : hors du lot tant que la phrase est sous un tiers d'adoptés dans la fenêtre.
   - Adoptées : toujours bienvenues, avec toutes les autres règles. Elles résorbent l'écart.
5. **Mesurer le vieillissement.** Pour les fenêtres qui finissent du jour 31 au jour 57, donner la plus faible part d'adoptés de la phrase et son nombre d'occurrences. Si une fenêtre tombe sous un adopté pour trois rejetés, avec au moins quatre occurrences, revenir vers Game design avant d'ajouter un texte. Un décalage d'un rang reste possible, aux conditions de D-097 point 3.
6. **Rien ne bouge ailleurs.** C14, D-073 points 5 à 8, D-097 point 1 et E9 restent bloquants.
7. **Plus tard, avec UX** : écrire les suppressions neuves sans phrase fixe, si cette phrase ne sert pas à dire ce que veut dire « favorable ».

## Limites
- **Je n'ai pas ouvert le lot (interdit).** Je ne connais ni la phrase exacte, ni la place des 4 adoptés dans les jours 4 à 30, ni la part d'adoptés du lot entier. Le « moitié adoptés » du point 1 est une hypothèse.
- **Ce que compte le serveur** (premier mot du titre, objet nommé) est ma lecture de `produit.md` et de D-073 point 9, pas du serveur lui-même.
- **Le vieillissement** pourrait creuser l'écart sur les jours 33 à 57, si les adoptés sont en début de lot. La règle le tolère ; le point 5 le mesure.
- **L'effet sur le joueur n'est pas mesuré.** Combien remarquent la phrase, au bout de combien de temps, et si un vote deviné fait pencher la réponse : à tester avec de vraies personnes. Le jeu ne fait pas deviner le vote, il faut donc demander. Par exemple, après trois semaines, demander à 6 à 8 joueurs : « Avant 18h, aviez-vous une idée du vote ? D'où venait-elle ? »
- **Ce que je n'ai pas lu.** Le journal, `projet.md` et `vision.md` n'ont pas été lus en entier, faute de temps. J'ai lu D-028, D-041, D-073, D-097, D-102, et la règle de `produit.md`. Une recherche de « phrase fixe » et de « D-041 » dans le journal ne montre aucune décision plus récente sur ce point.
- **Ce qui reste à vérifier.** La règle proposée n'a été relue ni par Contenu pour la faisabilité, ni par Cohérence. Sources : `docs/produit.md` (ligne 150), `docs/decisions.md`, `docs/etape-6/rapports/textes-jour-31-reprise-26.md`, `docs/etape-6/rapports/textes-jours-31-32-suppressions.md`, `docs/etape-6/sortie/textes-apres-jour-26.md`.
