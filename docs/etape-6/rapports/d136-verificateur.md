<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-136 : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures.** L'entrée est fidèle aux rapports et la délégation est permise. Il reste à rendre le point 4 plus exact, à compléter l'en-tête et à retoucher trois détails de lettre.

**Note de clarté : 7/10.** L'entrée est dense mais lisible pour un journal. Le point 1 porte beaucoup de chiffres en une phrase, ce qui passe ici puisque ce texte ne va pas au porteur.

Fichier relu : `docs/decisions.md`, l. 3475 à 3497.

## 1. Les corrections de Cohérence : reportées, et justes

Les dix sont dans l'entrée.

| Correction de Cohérence | État dans D-136 |
|---|---|
| 1. « Modifie l'image validée » au lieu de « Précise » | Reportée mot pour mot ; « c'est un accès » a disparu |
| 2. D-118 point 10 a cité, deux passages | Reportée mot pour mot |
| 3. Le circuit dans l'en-tête | Reportée ; il manque mon verdict (correction A) |
| 4. `#D8CEC4`, couleur nouvelle | Reportée mot pour mot |
| 5. 6,20 au plus faible, 6,29 sur la grille, « par le calcul », Chromium | Reportée ; 4,60 en 360 × 640 ajouté |
| 6. « La première de l'écran suivant », sauf le défi arrêté | Reportée ; le renvoi est complété en « D-119 point 3 g », ce qui est juste (l. 2641 à 2645) |
| 7. La limite d'UX ; le titre sous un bandeau | Reportée ; le bandeau est dit retenu |
| 8. VoiceOver : UX se range à Game design | Reportée mot pour mot |
| 9. Le verdict de la relecture de la règle 10 | Reportée |
| 10. « Mention » au lieu de « mot » | Reportée partout au point 1 |

Un écart, qui est un progrès. Cohérence proposait de retoucher la ligne « dite au porteur ». L'entrée cite plutôt ce qui a vraiment été dit et ajoute « À redire en clair ». C'est plus honnête, puisque le message était déjà parti.

## 2. Les chiffres et les citations : fidèles

| Affirmation de D-136 | Source relue |
|---|---|
| 4,47 en 375 × 667 et 4,60 en 360 × 640, mesurés, en étain | `lot-barre-tours1-2-revue-code.md`, l. 59 |
| 3,31 et 4,74 au cœur du halo, par le calcul | `milieu-du-cercle-contraste-da.md`, l. 62 |
| 6,20 en balayant, 6,29 sur la grille, en 375 × 667 | `lot-barre-tour3-revue-code.md`, l. 39 et 68 |
| Chromium seulement | même rapport, limites |
| Taille, graisse, place inchangées ; légende en étain | avis de la Direction artistique, l. 7 ; revue du tour 3, point 1 |
| Un test garde la couleur, un autre les quatre nuances | revue du tour 3, points 2 et 3 |
| « Tu n’es plus dans aucun cercle. », « Continuer », le passage direct écarté, la limite, le bandeau | `cercle-liste-vide-ux.md`, parties 2 et 3, limites |
| L'ancienne phrase à l'écran, « faux deux fois » | `lot7-ecrans-phase14-revue-code.md`, l. 54 |
| « Continuer » au refus après 18h | `docs/etape-6/mots-etape2.md`, l. 25 |
| Deux copies du tableau, comparées par un test | `lot-barre-tour2-construit.md`, l. 126 |
| VoiceOver : « Au milieu du cercle : {niveau}. » | `voiceover-barre-d134-ux.md`, l. 5 |
| Règle 10 : « compatible avec réserves » | `d134-regles-coherence.md`, l. 7 |
| Les règles communes de D-012 | D-012, l. 96 |

Deux remarques de lettre, non bloquantes (corrections C et D) :
- La revue du tour 3 mesure l'étain à 4,40 sur la grille du test, en 375 × 667. Le « 4,47 » venait de cinq points. Le défaut de départ est donc un peu plus net que ne le dit l'entrée.
- D-119 point 5 e dit que la nouvelle phrase du serveur muet « vaut partout ». L'entrée ne cite que D-118 point 10 a.

« Phase 15 » ne se vérifie pas : aucun rapport de phase 15 n'existe dans `rapports/`. C'est un état d'avancement, je le laisse.

## 3. La délégation : elle est permise

**Je tranche : cela reste dans la délégation.** Il ne faut pas de QCM.

- **D-102 point 1** couvre « là où l'équipe aurait posé un QCM ». Qu'un choix mérite une question ne le sort donc pas de la délégation.
- **D-102 point 3** réserve au porteur une liste fermée : dépense, comptes, Apple, invitations, promesse ou vision, effacement de données. La teinte d'une mention n'y figure pas.
- **D-110 point 3** y ajoute les règles du jeu. Ce n'en est pas une.
- **Des précédents existent, par délégation, sur des choses validées** :
  - D-103 point 1 modifie D-085 point 2 ;
  - D-118 point 10 a change une phrase « tenue pour validée », avec la mention « À dire au porteur en clair » ;
  - D-130 point 5 ajoute le « lit » sous la barre.
- **Le fond va dans le sens du porteur.** L'image validée gardait un petit texte sous le seuil de lisibilité. La Direction artistique a écarté toutes les retouches qui changeaient davantage l'image.

Trois conditions vont avec, toutes tirées de D-102 point 1 :
- le dire au porteur : c'est fait, voir la partie 4 ;
- rester renversable : c'est dit ;
- finir le circuit : mon verdict le clôt.

Une précision de lettre à ajouter : D-102 point 3 nomme aussi « la vision », que l'entrée ne cite pas (correction B).

## 4. Le point 4 : honnête, mais incomplet

**Ce qui est juste.**
- Les deux citations sont mot pour mot celles du premier message.
- « Dit après coup, le 24 décembre » est vrai.
- « À redire en clair » est une réserve honnête, et je la garde. Le premier message dit « sans rien changer d'autre à l'image que vous avez validée ». Un lecteur attentif en déduit que l'image change. Aucun des deux messages ne le dit en toutes lettres, et le second parle de « deux petits choix » sans rappeler l'image validée.

**Ce qui manque.**
- Le second message n'est pas mentionné. Il porte pourtant trois choses utiles : la raison (« pour être lisible le soir »), « Vous pouvez les renverser quand vous voulez », et « leur relecture est en cours ».
- Le porteur a donc été prévenu avant la fin du circuit. Ce n'est pas une faute, puisque le message le disait, mais le journal doit le garder.
- « Le point 2 (la phrase et le bouton) » : je n'ai vu du second message que « le joueur qui n'a plus de cercle lit une phrase juste… ». Je ne peux pas confirmer que le bouton « Continuer » a été dit. S'il ne l'a pas été, « et le bouton » est à retirer.

## Les corrections proposées

### A. L'en-tête : mon verdict (à faire)

Actuel :
> puis par le Vérificateur (`rapports/d136-verificateur.md`).

Proposé :
> puis par le Vérificateur (`rapports/d136-verificateur.md`, OK avec corrections mineures, faites).

### B. Point 1, la délégation : nommer la vision (lettre)

Actuel :
> C'est une retouche de lisibilité : ni une règle du jeu, ni la promesse (D-110 point 3, D-102 point 3).

Proposé :
> C'est une retouche de lisibilité : ni une règle du jeu, ni la promesse, ni la vision, ni rien de ce que D-102 point 3 réserve au porteur (D-110 point 3). D-102 point 1 la couvre, comme D-118 point 10 a pour une phrase tenue pour validée, à condition qu'elle soit dite au porteur en clair (point 4).

### C. Point 1, la mesure de l'étain (lettre, au choix)

Actuel :
> En étain, elle tombait à 4,47 pour 1 en 375 × 667 (4,60 en 360 × 640), sous le seuil de 4,5 d'un petit texte ;

Proposé :
> En étain, elle tombait à 4,47 pour 1 en 375 × 667 (4,60 en 360 × 640), sous le seuil de 4,5 d'un petit texte ; sur la grille du test du troisième tour, 4,40 en 375 × 667 ;

### D. Point 2, la phrase du serveur muet (lettre, au choix)

Actuel :
> que D-118 point 10 a remplace déjà

Proposé :
> que D-118 point 10 a remplace déjà, partout (D-119 point 5 e)

Dans la même citation, mettre l'apostrophe courbe de la phrase du jeu : « pour l’instant ».

### E. Point 4 : dire tout ce qui a été dit, et ce qui ne l'a pas été (à faire)

Actuel :
> 4. **Dit au porteur après coup**, le 24 décembre, dans les points d'étape : le point 1 (« une teinte un peu plus claire, choisie par la direction artistique », « sans rien changer d'autre à l'image que vous avez validée ») et le point 2 (la phrase et le bouton). À redire en clair à la prochaine occasion : l'image qu'il a validée change pour cette mention.

Proposé :
> 4. **Dit au porteur après coup**, le 24 décembre, en deux fois.
>    - Dans un point d'étape, pour le point 1 : « une teinte un peu plus claire, choisie par la direction artistique », « sans rien changer d'autre à l'image que vous avez validée ».
>    - Dans un message suivant, pour les points 1 et 2 : « deux petits choix », la teinte « pour être lisible le soir » et la phrase juste du joueur qui n'a plus de cercle ; inscrits au journal, « leur relecture est en cours », « Vous pouvez les renverser quand vous voulez ». Le porteur a donc été prévenu avant la fin du circuit, et le message le lui disait.
>    - Pas dit en toutes lettres : que l'image qu'il a validée change pour cette mention. À redire en une phrase à la prochaine occasion, sans QCM : « Sur l'image que vous avez validée, les mots « le milieu du cercle » étaient un peu plus sombres. Ils sont un peu plus clairs maintenant, pour rester lisibles le soir. Rien d'autre ne change, et vous pouvez revenir en arrière. »
>    - Le point 3 ne demande rien au porteur.

À l'orchestrateur : ajouter « et le bouton « Continuer » » au deuxième tiret seulement si le message l'a dit.

## Ce qui est correct, à ne pas retoucher

- Le titre, et « décidé par délégation, renversable ».
- Tous les chiffres du point 1 et leur étiquette « mesuré » ou « par le calcul ».
- « Modifie l'image validée par D-130 point 1 » : c'est le bon verbe.
- Le point 2 en entier : la phrase, le bouton, l'option écartée, la limite d'UX, le bandeau.
- Le point 3, dont la lettre VoiceOver et le verdict de la relecture de la règle 10.
- « À regarder sur un vrai iPhone, à côté de l'image validée ».
- Lignes rouges (§9) et décisions écartées (§10) : rien à signaler.
- Circuit : la Direction artistique et UX ont contribué, et Game design pour VoiceOver. Pas de défaut de circuit.

## Limites

- **Lecture partielle, pour tenir les cinq minutes.** J'ai lu ma définition, D-012, D-102, D-110, D-130 à D-136, les passages de D-118 et D-119 sur la phrase du serveur muet et le défi arrêté, le rapport de Cohérence et les rapports cités. Je n'ai relu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. Une décision sur la couleur des mentions ou sur les textes de panne a pu m'échapper.
- **Rien lu sous `jeu/` ni `docs/essai/`**, comme demandé. Je n'ai vu ni la feuille de style, ni les tests, ni l'état du lot 7 : je m'appuie sur les rapports.
- **Les deux messages au porteur** me sont connus par votre brief seulement, et le second est tronqué. Je n'ai trouvé aucune trace écrite dans les sources. Mon avis sur le point 4 vaut pour ces citations.
- **La délégation** : je tranche d'après la lettre de D-102 et de D-110 et d'après trois précédents. Seul le porteur peut dire si une image validée le jour même lui paraît hors délégation. La phrase « à redire » lui en laisse l'occasion.
- **Le contraste** n'est mesuré que dans Chromium. La marge au seuil du test est de 0,20. Sur WebKit ou sur un vrai iPhone, le halo peut rendre autrement : le test pourrait tomber sans que la lisibilité soit en cause, ou l'inverse. La vue sur un vrai iPhone reste due avant la mise en ligne (D-130 point 6).
- **Rien n'a été vu par de vraies personnes** : ni la mention plus claire à côté de la légende, ni la phrase « Tu n’es plus dans aucun cercle. » lue deux écrans de suite avec VoiceOver.
- **Même famille de regard que l'auteur** : un second regard, pas un regard indépendant.
