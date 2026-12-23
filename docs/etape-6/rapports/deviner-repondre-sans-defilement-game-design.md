<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : Deviner et Répondre sans défilement

## 1. Réponse au brief

**En une ligne : l'écran se découpe comme la décision.** Répondre est une suite de trois décisions, donc un écran par étape. Deviner est une seule énigme répartie sur plusieurs cartes. On peut la montrer carte par carte, mais sa forme entière doit rester visible sur chaque écran.

### Voir toutes les réponses à la fois aide-t-il à déduire ?

Oui, mais tout ce qu'on voit n'aide pas autant.

- **Deviner demande deux choses au joueur.**
  - Reconnaître : « « ça coûte trop cher », c'est Paul ». Une raison se reconnaît seule, sur son propre écran.
  - Comparer : la règle « chaque proche une fois » (D-024, règle 8) lie les cartes entre elles. Pour comparer, il faut voir la position des autres réponses et les visages déjà pris.
- **Comparer compte surtout dans les petits cercles.**
  - À trois membres : deux cartes et deux visages, donc un seul vrai choix.
  - À quatre : trois cartes et trois visages, « la dernière se déduit » (`onboarding.md`).
  - Dès cinq, tous les proches ne sont pas servis, et ceux qui sont en pause restent proposés (D-011). « Hugo est forcément l'une des deux » ne tient plus. On compare encore, mais on n'élimine plus.
- **Avec une réponse par écran, on sait qui on a déjà placé, mais on ne voit pas ce qui vient.** Les visages posés sont grisés et la rangée montre les initiales. Mais sur la carte 1, le joueur ne connaît pas les suivantes. Il place trop tôt le proche qu'il aurait dû garder pour plus tard.

**Exemple joué** (prénoms, texte et réponses inventés). Marie, cercle « Famille » : Hugo, Inès, Paul. Les réponses : Favorable, Neutre, puis Très favorable (la carte « qui et pourquoi »).
- **Maquette telle quelle** : la carte 1 est Favorable, Marie pense à Inès et la pose. Neutre : Paul. Pour le Très favorable, il ne reste qu'Hugo. À 18h, deux « Ça alors ! ».
- **Même chemin, mais la rangée affiche dès le départ « Favorable · Neutre · Très favorable »** : Marie voit arriver le Très favorable. Inès ne fait jamais rien à moitié, alors Marie la garde pour la fin : Hugo sur la 1, Paul sur la 2, Inès sur la 3. Si elle a vu juste, elle a déduit la troisième au lieu de la subir.

### Deviner : une réponse par écran, avec les positions dans la rangée (forme mixte, recommandée)

- On prend le chemin de la maquette, sur tous les téléphones et tous les jours.
- On ajoute une exigence : **sur chaque écran, la rangée montre la position de chaque réponse, puis l'initiale du proche posé** (« – » si la réponse est passée). Mots et dessin : UX et Direction artistique.
- Si les deux ne tiennent pas, la position des réponses pas encore posées passe avant tout : c'est elle qui fait décider.

**Raison.** La déduction repose sur la forme de la manche, c'est-à-dire la position de chaque réponse et les visages déjà pris, bien plus que sur la lecture de toutes les raisons d'un coup, qui se reconnaissent une par une. La rangée avec les positions montre cette forme dès le premier écran, sur tous les téléphones, et rend ainsi au joueur la vue sur les cartes à venir, que la maquette lui retire. Le chemin ne change ni selon le téléphone ni selon le jour, et une question par écran reste la forme la plus lisible pour un nouveau joueur, sur un écran que le porteur avait trouvé peu clair (D-022).

**Pourquoi pas l'option de l'audit** (les cartes ensemble quand elles tiennent) :
- son chemin change selon la longueur des raisons du jour ;
- l'audit mesure des raisons de 67 à 72 signes, alors que le format en permet 110 (`FORMAT.md`, C5), longueur que mesure la maquette. À 110 signes, les cartes tiendraient ensemble moins souvent qu'annoncé ;
- sur l'iPhone SE, sa première page ne montre pas la carte 3. C'est la même perte de vue sur la suite, sans rangée pour la compenser.

**Ce que ça fait au joueur.**
- À 90 secondes : deux touchers de plus, et la manche entière lisible d'un coup d'œil dès le premier écran.
- À une semaine : regarder la rangée avant de poser devient un réflexe. « Chaque proche une fois » devient une aide plutôt qu'une contrainte.
- À trois mois : ce qui progresse quand on connaît mieux ses proches, c'est la comparaison (« plus favorable qu'elle »). C'est elle qui fait qu'un point se gagne au lieu de se tirer au sort. Sans vue sur la suite, Deviner risque de redevenir « un passage », comme dans les essais (D-039), cette fois à cause de l'écran.

### Répondre : le chemin fixe en trois écrans (la maquette, recommandé)

Le texte, puis l'avis, puis la raison : tous les jours, sur tous les téléphones.

**Raison.** Répondre est une suite de trois décisions que la règle ordonne déjà (lire, choisir une position, puis une raison : règle 7), donc un écran par décision ne change rien au jeu et ne coûte qu'un toucher. Un chemin identique chaque jour fait le rituel : le pouce connaît la route, et le texte a son propre temps, lu avant d'être jugé. Le découpage « seulement si besoin » changerait d'un jour à l'autre sur l'iPhone 15, où un texte long ne tient pas dans les états 1.12 et 5.12 (audit, 3.5), et réglé sur le texte le plus long possible pour ne plus varier, il couperait toujours, sur l'iPhone SE comme sur l'iPhone 15 : autant concevoir les trois écrans que les subir.

**Ce que ça fait au joueur.**
- À 90 secondes : un toucher de plus. Sur un grand écran, l'écran du texte laisse du vide : à la Direction artistique d'en faire un moment, pas un trou.
- À une semaine : plus jamais « où sont les boutons aujourd'hui ? ».
- À trois mois : des avis donnés après avoir lu, pas sur le seul titre, et c'est ce que mesure le portrait (§5). C'est une hypothèse, à vérifier.

**Le défi d'entrée devrait suivre le même chemin** (écrans 1.2 et N16) : l'entrée apprend le geste de tous les jours. La maquette laisse l'entrée telle quelle, et l'audit la coupe seulement si besoin. Coût : un toucher par texte, trois en tout.

## 2. Décisions antérieures touchées

- **D-112 point 2** : la décision fait de la répartition sur plusieurs écrans le dernier recours, après resserrer et couper des mots. Mes deux recommandations répartissent aussi sur les grands écrans, où resserrer suffirait souvent. C'est un choix de jeu, pas une nécessité d'écran, et il faut le dire comme tel. Chaque écran tient toujours d'un bloc. C'est un choix courant (D-102 point 1), à dire au porteur après coup.
- **D-014** (écrans 2.1 et 2.3, plus 1.2 et N16 si le défi suit) : D-112 les touche déjà. Les positions dans la rangée s'ajoutent à la maquette de Deviner, qui n'est pas encore validée.
- **`onboarding.md`** (« À quatre : trois réponses, la dernière se déduit ») : les positions dans la rangée le préservent ; sans elles, il est affaibli.
- **D-024, D-038, D-052 (règle 9)** : inchangées.
  - La règle reste dite à l'écran.
  - La carte « qui et pourquoi » reste en dernier.
  - « Valider » et sa ligne restent sur la dernière réponse.
  - Montrer les positions d'avance ne trahit rien, puisque l'ordre des autres cartes est tiré au sort (D-038).
- **`projet.md` §2** (la boucle d'environ 90 secondes) : tenue, avec trois touchers de plus par jour.
- **Si le défi suit** : cela touche aussi le parcours d'entrée validé (`onboarding.md`). La carte d'accord, qui s'ouvre au premier toucher (1.3), arriverait sur l'écran de l'avis : à vérifier par UX et Juridique.

**Si la question va au porteur** (QCM prêt) : « Pour que Deviner et Répondre ne défilent plus, quel chemin ? »
- **Toujours le même chemin, et Deviner montre d'avance toutes les réponses à deviner (Recommandé)** : le geste est le même chaque jour, et on peut encore déduire qui a dit quoi.
- **Couper seulement quand l'écran est trop petit** : moins d'écrans sur un grand téléphone, mais le chemin change selon le jour.
- **La maquette telle quelle** : déjà dessinée, mais on ne voit pas les réponses à venir avant de choisir.

## 3. Limites et doutes

- **Rien ne prouve encore que les joueurs comparent les cartes.** Les deux essais ont été joués avec des proches simulés (D-039). C'est la question à tester, quelle que soit la forme retenue.
- **À tester avec cinq personnes qui n'ont jamais joué**, dans un cercle fictif de quatre :
  - regardent-elles la rangée avant de poser le premier visage ?
  - reviennent-elles changer un visage après avoir vu une réponse plus loin ?
  - la dernière carte est-elle posée par déduction ou au hasard ?
  - pour Répondre, touchent-elles « Donner mon avis » sans lire ?
- **En bêta** (mesures de gestes, à confirmer par Juridique, comme celle de l'écran de la raison, D-041) :
  - la part des manches où un visage change après la visite d'une réponse plus loin ;
  - la durée de l'écran du texte ;
  - la part des passes sur la dernière carte (D-038), qui peut monter quand cette carte a son propre écran.
- **La place des positions dans la rangée n'est pas mesurée.** Le cas le plus chargé de la maquette (neuf visages, raisons de 110 signes) laisse peu de marge sur l'iPhone SE. Si la rangée ne tient pas, UX le dit. Même alors, je ne retiendrais pas l'option de l'audit, qui perd la même vue sur la suite.
- **Une autre forme remplirait la même exigence** : toute la manche sur un seul écran, une carte ouverte, les autres repliées sur leur position et leur initiale. Je ne la recommande pas : rien n'est mesuré, et la maquette existe déjà.
- **Je n'ai rien mesuré moi-même.** Je m'appuie sur les chiffres des deux rapports, pris dans Chromium et non sur un vrai iPhone.

Sources lues : `/home/user/elenchos/docs/etape-6/rapports/ecrans-qui-defilent-audit.md` (3.3 à 3.5), `/home/user/elenchos/docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md` (1.5, 3), `/home/user/elenchos/docs/etape-6/captures/aujourdhui-revu-2/deviner-repondre-se.png`, `/home/user/elenchos/docs/etape-6/regles.md` (règles 7 à 9), `/home/user/elenchos/docs/decisions.md` (D-022, D-024, D-038, D-039, D-052, D-102, D-104, D-112), `/home/user/elenchos/docs/onboarding.md` (ligne 76), `/home/user/elenchos/docs/essai/bilan.md` (piste 2).
