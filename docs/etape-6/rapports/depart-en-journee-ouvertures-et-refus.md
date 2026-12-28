<!-- Game design sur les ouvertures et le refus, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes : les ouvertures et le refus, Game design

**Recommandation en une ligne.** Le modèle ne joue que les ouvertures que l'interface envoie vraiment ; un refus est relevé comme un fait que Marie voit, et le critère figé le juge ; je demande à Back-end de chercher à ce que C ne refuse plus, sans en faire une condition si cela exige une règle nouvelle.

Ce sont trois précisions de la lettre. Aucun article n'est réécrit, et la règle de décision ne bouge pas.

## 1. Quelles ouvertures

**La précision, en une phrase.** À chaque heure de l'article 3, le modèle envoie toute ouverture que l'interface peut vraiment envoyer à cet instant d'après la dernière lecture d'Aujourd'hui, c'est-à-dire l'étape que montre Deviner, et rien d'autre ; le serveur y répond d'après les réponses enregistrées à cet instant.

- **Pourquoi pas « toute manche qui a des cartes ».** Une ouverture que Marie ne peut pas faire donne un écran qui n'existe pas. C'est l'erreur du critère « tel qu'écrit » : compter ce que personne ne voit.
- **Pourquoi c'est quand même la lecture sévère.** L'ouverture part d'une lecture qui peut avoir vieilli, et c'est ce décalage qui crée le refus. Le modèle doit le jouer.
- **Si l'interface laisse un jour choisir entre plusieurs manches**, toutes sont jouées. Front-end confirme le chemin réel.

**Deux conséquences sur l'article 3.**
- « Une ou deux manches ouvertes à 18h00:01 » se lit : celles que l'interface ouvre à cette seconde. Si elle n'en ouvre qu'une, une seule.
- **Un quatrième horaire s'ajoute** : Aujourd'hui lu à 18h00:05, ouverture envoyée à 18h00:07. Une réponse enregistrée à 18h00:06 tombe ainsi entre la lecture et l'ouverture. Sans lui, aucun horaire ne peut produire le refus. C'est un ajout qui durcit, pas un changement des heures signées.

**Ce que cela dit des chiffres déjà rendus.** Ils viennent d'ouvertures au hasard et d'un tirage fixé. Aucun ne vaut plus comme mesure de C. Mon diagnostic de la cause 1 n'était établi qu'à moitié : la famille 1 venait du tirage fixé, comme Cohérence et le Vérificateur le soupçonnaient.

## 2. Le vrai refus

**Comment l'article 2 le relève.** Comme un événement à part : « ouverture refusée pour ce cercle », distinct de « rien à ouvrir ». Ensuite viennent les lectures suivantes et la vue finale, comme pour tout autre monde.

- **Pourquoi à part.** Marie le perçoit dans les deux versions de l'application : Deviner vide aujourd'hui, un écran qui se corrige après la correction de l'interface. Dans les deux cas elle peut en déduire qu'une manche est passée de « cartes » à « rien ».
- **Le critère ne change pas pour lui.** Ce que le refus rend sûr est comparé à la vue finale sous la référence (article 5). S'il rend sûr un « il n'a pas répondu » nouveau, l'article 13 s'applique : on le ferme sans règle nouvelle, ou la question va au porteur.
- **Ce que le refus dit d'abord** : qu'une réponse vient d'arriver et a déplacé un proche partagé. C'est du genre « il a répondu ». Le critère dira si cela en désigne un autre par élimination.

**C doit-il ne plus pouvoir refuser ?** Je le demande, sans en faire une condition.

- **Ce que le refus fait au joueur.** Deviner vide, sans mot ni bouton, au rendez-vous de 18h. C'est ce qui m'a fait écarter l'écran d'attente : cela ressemble à une panne.
- **Ce qui le relativise.** Le jeu en ligne a déjà ce chemin, selon Back-end. C ne l'ajoute pas ; il le rétablit pendant 21 secondes, là où D-187 sans délai l'aurait supprimé. Il faut trois cercles, deux tirages précis et une réponse arrivée entre la lecture et l'ouverture.
- **Ce que la correction de l'interface ne couvre pas.** Les applications déjà installées. Or « les applications installées en profitent » était une de mes raisons de choisir C. Cette raison est affaiblie, et je le dis.

**Ce que je demande à Back-end, dans cet ordre.**
1. Reproduire le refus par les vraies routes, avec trois cercles.
2. Dire si C peut cesser de refuser pendant le délai sous trois contraintes : rien ne bouge dans une manche ouverte, aucun traitement différent selon qu'une réponse est enregistrée ou non, aucune règle nouvelle.
3. Si oui : le construire, et ajouter un contrôle (« pendant le délai, aucune ouverture envoyée d'après la dernière lecture n'est refusée »).
4. Si non : ne rien forcer. Dans l'exemple de Back-end, ouvrir « Famille » avec des cartes obligerait à choisir laquelle de deux manches vider. C'est une règle nouvelle, donc le porteur. Je ne la propose pas.

**Si C continue de refuser**, deux choses suffisent, tant que le critère ne bloque pas :
- la correction de l'interface déjà faite (D-188) couvre les versions à venir ;
- le reste ouvert de D-187 point 9 nomme le cas : « pendant le délai, une ouverture peut être refusée et laisser Deviner vide sur une application non corrigée ; ce chemin existe déjà dans le jeu en ligne ».

Et la phrase « que C ne fait jamais refuser » est retirée de D-187 point 9 dans tous les cas.

## 3. Le chiffre « univers restreint » : mon refus tient

**Oui, la réponse (c) le confirme.**
- Back-end l'écrit : « sans réponse en vol » décrit une Marie qui saurait qu'aucune réponse n'est en vol. C'est un autre état de savoir, pas une partie de l'autre compte.
- L'article 4 dit le contraire de cette Marie : elle ne sait pas, donc les certitudes se calculent sur toutes les combinaisons.
- **Ce que mon refus coûte, dit franchement.** Six certitudes n'existent que dans l'univers restreint. Le critère figé ne les comptera pas. Ce qui garde ce cas est le test d'égalité (article 10) : sans réponse en vol, C doit donner la vue du calcul unique, monde par monde et tirage par tirage. S'il tient, C ne peut rien montrer de plus que la référence dans ces mondes.
- La réponse (d) règle aussi l'article 14 : tous les tirages se calculent sans réduire les familles.

## 4. Ce qu'on dit à Back-end

1. Les ouvertures du modèle suivent l'étape que montre Deviner (partie 1), avec le quatrième horaire.
2. Le refus est un événement relevé à part (partie 2).
3. Les quatre demandes sur le refus, dans l'ordre.
4. Le reste de la lettre figée est inchangé : tous les tirages, les cinq cas par proche, V3, les quatre chiffres, les deux comptes, le test d'égalité, la règle de décision.
5. Cohérence et le Vérificateur confirment ces précisions d'une ligne avant le rejeu, comme le prévoit l'article 14.

## Décisions antérieures touchées

- **Ma lettre figée** : précisée sur trois points (quelles ouvertures, un quatrième horaire, le refus dans l'article 2). Aucun article réécrit.
- **Mon choix de C** : la raison « les applications déjà installées sont couvertes » est affaiblie. C peut y rencontrer le défaut d'interface déjà connu.
- **D-187 point 9** : la phrase « que C ne fait jamais refuser » est fausse, à retirer à l'inscription. Une phrase s'ajoute au reste ouvert si C continue de refuser.
- **D-188** : sa correction de l'interface est prise comme couverture partielle. Non modifiée. Je la connais par D-187 point 9 et par Back-end ; je n'ai pas lu son entrée.
- **D-065 point 1 (porteur, par D-069), règle 3, R8 (D-030)** : non modifiés. Choisir quelle manche vider serait une règle nouvelle, donc le porteur.

## Limites

- **Lu cette fois** : les réponses de Back-end, en entier. Pas le code, ni l'entrée D-188.
- **Je ne sais pas ce que l'interface permet d'ouvrir.** Je suppose une manche à la fois, celle de l'étape en cours. Front-end doit le confirmer, et dire si valider une manche relit Aujourd'hui.
- **Le refus n'est montré que dans le moteur.** Sa fréquence est inconnue.
- **Je relève le refus comme toujours visible.** Sur une application non corrigée, Marie doit relancer le jeu pour voir la suite. Le modèle suppose qu'elle le fait. C'est la lecture qui lui donne le plus d'information, donc la plus sévère.
- **Le quatrième horaire est un choix d'heures.** D'autres écarts entre lecture et ouverture existent et ne sont pas joués.
- **« C ne l'ajoute pas par rapport au jeu en ligne »** vient de Back-end. Je ne l'ai pas vérifié.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : la part des joueurs qui ont trois cercles, et la part de ceux qui sont sur Deviner dans les 21 secondes.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu :
- docs/etape-6/rapports/depart-en-journee-reponses-modele.md
