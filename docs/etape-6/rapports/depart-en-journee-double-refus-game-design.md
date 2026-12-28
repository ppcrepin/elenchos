<!-- Game design, le double refus de la base, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le double refus de la base et les choix du moteur : Game design

**Recommandation en une ligne.** Pour le joueur, le constat n'est pas un défaut de C : c'est le chemin de panne déjà accepté, où la journée se fixe plus tard ; il se nomme au reste ouvert et ne se corrige pas ; les quatre choix du moteur sont justes, trois du côté sévère et un neutre.

C'est le Vérificateur qui dit si sa borne s'applique. Voici ce que je vois pour le joueur.

## 1. Le double refus de la base

**Ce que Marie vit** (exemple fictif, repris du test). Elle lit Aujourd'hui à 18h00:01 et n'ouvre aucune manche. La base ne parvient pas à écrire sa journée à 18h00:25. La réponse de Hugo s'enregistre à 18h00:30. Sa journée s'écrit à 18h00:35, avec la réponse de Hugo.

**Pourquoi ce n'est pas un défaut au sens de la borne.**

- **Rien de ce que le jeu protège n'est touché.** Aucune manche ouverte ne bouge : le test le montre. Aucun proche ne change de cercle, puisque aucune place n'était encore écrite.
- **La journée obtenue est une journée que la règle permet.** C'est le calcul unique, fait avec les réponses enregistrées à cet instant. C'est la journée que Marie aurait eue si elle avait ouvert le jeu dix secondes plus tard.
- **Elle est même plus juste pour Hugo.** Sa réponse, fermée avant 18h, est servie là où la règle 3 la place. Sans la panne, il aurait été placé comme s'il n'avait pas répondu.
- **Ce que Marie peut remarquer existe déjà.** L'état d'un cercle pas encore ouvert change entre deux lectures. C'est ce qui arrive pendant le délai, et c'est nommé. Elle en déduit qu'une réponse est arrivée tard : l'indice déjà inscrit au reste ouvert.
- **La cause n'est pas dans C.** Back-end l'écrit : sans place écrite, le calcul est déjà le calcul unique. Ce qui change la journée est la panne, pas la marque ni la piste.

**Le jeu en ligne et D-187 sans délai font-ils de même ?** Oui en nature, d'après les rapports. Je ne l'ai pas vu dans le code.
- **Le jeu en ligne** n'écrit aucune place. Il refait le calcul à chaque lecture. L'état d'un cercle y change dès qu'une réponse s'enregistre, panne ou non.
- **D-187 sans délai** fixe à la première lecture. Si la base refuse cette écriture, il fixe lui aussi à la demande acceptée suivante. Les tests du double refus ont été écrits d'après son comportement.
- **Une vérification suffit, sans rien construire** : rejouer les deux mondes du test sur les trois constructions, que le moteur sait déjà brancher. Si les trois fixent plus tard de la même façon, le constat ne distingue pas C.

**Ce que je demande.**
1. Ne rien corriger.
2. Une phrase au reste ouvert de D-187 point 9, à l'inscription : « Si la base ne parvient pas à écrire la journée, elle se fixe à la demande acceptée suivante, avec les réponses alors enregistrées ; une manche déjà ouverte ne bouge pas. »
3. Sur les deux mondes du test, vérifier deux choses de plus : aucun proche n'est dans deux manches, et aucun proche partagé n'est proposé nulle part quand une de ses manches a des cartes.

**Si la troisième vérification échoue**, mon jugement change : ce serait un défaut, et la borne s'appliquerait.

## 2. Les quatre choix du moteur

| Choix | Jugement | Raison |
|---|---|---|
| Une application rouverte repart sans mémoire des refus | Juste, sévère | Front-end le dit : la mémoire des refus se perd à la réouverture. Plus d'ouvertures sont jouées. |
| Une réouverture tombée après 18h00:21 a lieu, même en fin a | Juste, sévère | Marie devant un écran vide rouvre l'application. La règle de relance vaut dans tous les horaires. Cela fait jouer le calcul d'après le délai avant la réponse tardive, sur un chemin que la fin a ne jouait pas. |
| Dans H5, la lecture faite sur un autre onglet n'est notée qu'au retour | Juste, fidèle | Marie ne voit cette lecture qu'au retour, au premier dessin. Elle voit alors l'ancien état, puis le neuf. Rien n'est perdu. |
| L'ouverture de H3 jouée à 18h00:11 | Juste, neutre | Aucune réponse ne s'enregistre entre 18h00:11 et 18h00:12. |

**Deux remarques.**
- **Le deuxième choix précise la fin a.** « Aucune demande entre 18h00:21 et 18h01 » se lit désormais : « sauf la relance après un écran vide ». C'est à inscrire avant le premier chiffre, avec une ligne de Cohérence et du Vérificateur. Les articles 4 à 6 et 13 ne bougent pas.
- **Dans H5, le point sur l'onglet se voit dès 18h00:01.** Il dit seulement qu'une manche attend. La lecture notée au retour contient déjà cette information, et l'horaire fixe les heures. Le modèle n'y perd rien.

**Les deux autres choix du rapport sont aussi du côté sévère** : chaque événement porte sa seconde, et le repère est noté même avec un seul cercle visible. Le modèle prête à Marie un peu plus qu'elle ne voit. Je les laisse.

## Décisions antérieures touchées

- **D-187 point 9, la borne du Vérificateur** : non modifiée. Je juge que le constat n'en relève pas ; il tranche.
- **D-187 point 9, reste ouvert** : une phrase à ajouter à l'inscription sur la panne de la base.
- **D-187 points 2 et 4 a** (quand la journée se fixe) : tenus. « La première fois que j'ouvre le jeu » simplifie déjà ; la panne est un cas de plus de cette simplification.
- **Le texte unique, article 3, fin a** : précisée (la relance après un écran vide a lieu). À confirmer d'une ligne.
- **Règle 3, règle 6, D-065 point 1 (porteur, par D-069)** : non modifiés.

## Limites

- **Lu cette fois** : le rapport de Back-end, en entier. Pas le code, ni les constats A3 et B1 de la revue, que je tiens de lui.
- **« Le jeu en ligne et D-187 sans délai font de même » est déduit des rapports.** La vérification de la partie 1 le confirmera ou non.
- **Le constat n'est mesuré que sur deux mondes faits à la main.** Ce chemin n'existe pas dans les mondes du critère : le critère ne le verra pas.
- **Je ne sais pas à quelle fréquence la base refuse deux fois.** C'est une panne, pas un comportement du jeu.
- **Le moteur tourne sans base.** Les refus de la base ne sont joués que par les vraies routes.
- **V1, V2 avec les heures, V3 et le calcul des certitudes ne sont pas encore construits.** Rien ici ne préjuge du premier chiffre.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu :
- docs/etape-6/rapports/depart-en-journee-moteur-d-horaires.md
