<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 10 avec « aussi », appliquée : le rapport de Cohérence

## VERDICT

**Compatible avec réserves.** La règle 10 applique D-130 point 3 mot pour mot, et les sept journées sont justes. Mais le diff fait trois choses de plus que D-130 point 3, et aucune n'est au journal. Une phrase de `produit.md` dit aussi l'inverse de D-128 sur D-012.

Rien ne touche la promesse ni une ligne rouge. Aucune réserve ne demande de revenir vers le porteur avant le commit ; trois demandent une entrée au journal et une ligne pour lui après coup.

---

## 1. Le diff applique-t-il D-130 point 3, et seulement lui ?

**Il l'applique, fidèlement.** `regles.md` l. 237-240 : les quatre phrases et « était partagé » sont celles de D-130 point 3. « n'aurait pas tranché » est dit non retenu (l. 244). Fidèle.

**Il ne fait pas que cela.** Quatre ajouts dépassent D-130 point 6, qui demande seulement d'aligner « la règle 10 et ses exemples […] sur le point 3 » :

| Ajout | Où | Source | Signalé ? |
|---|---|---|---|
| Le trait, « entre … et … », la barre et la légende | `regles.md` l. 235, 236, 242, 408 | D-128, D-130 point 1 (porteur) | Oui, ligne d'état l. 9 |
| Le vote n'a que deux valeurs | l. 195 | Fait du format (C9, E11) | Oui |
| Un rejet de procédure n'est pas servi | l. 195 | Aucune entrée au journal | Dans le document seulement |
| La ligne suit le vote corrigé | l. 241, l. 357 | Aucune entrée au journal | Dans le document seulement |

**Correction 1 (bloquante avant commit) : une entrée au journal.** `regles.md` cite un « arbitrage de l'équipe du 24 décembre » que `decisions.md` ne contient pas. D-102 point 1 demande l'inscription comme « décidé par délégation (D-102) », puis une ligne au porteur. La règle 20 a ce précédent : D-126 point 5 e en a changé la lettre par délégation, en le disant. Texte proposé :

> ### D-131 — Après « aussi » : un rejet de procédure n'est pas servi ; la ligne suit le vote affiché ; D-128 et D-130 point 1 entrent dans la règle 10 · Décidé par délégation (D-102 point 1), 24 décembre 2026, renversable
>
> Avis de Game design (`rapports/regle-10-aussi-game-design.md`) et de Contenu (`rapports/regle-10-aussi-vote-contenu.md`), relus par Cohérence puis par le Vérificateur.
>
> 1. **Un rejet de procédure n'est pas servi** (une motion de rejet adoptée par les partisans du texte, pour un motif de procédure). Pourquoi : depuis D-130 point 3, un cercle défavorable lirait « Ton cercle aussi l'aurait rejeté. », alors que la majorité qui a voté ce rejet voulait le texte. **Rend sans objet** la règle d'application de Contenu écrite dans D-028 (« ne compte pas comme un rejet ») ; le fond de D-028 tient. **Rend D-073 point 7 plus strict** pour ce cas. C'est un choix de textes, comme D-073 points 5 et 7 : ni règle du jeu ni promesse (D-110 point 3, D-102 point 3 ; lecture de Contenu, suivie par Cohérence). Écartées, parce qu'elles demanderaient une règle du jeu, donc le porteur : servir ces textes avec la ligne qui suit « Texte rejeté. » ; les servir sans « aussi » ni « lui ». Le contrôle C9 qui les refuse reste à construire. Personne n'a vérifié si le lot en contient un.
> 2. **Change la lettre de la règle 20, pas son fond** (D-052 point 1) : « Rien ne change dans le jeu » se lit « ni cartes, ni points, ni titres, ni portrait » ; la ligne de l'avis du cercle suit le vote affiché, même corrigé. Un effet rare pour le joueur : après une correction du vote, la ligne relue le même soir peut passer de « aussi » à « lui ». À confirmer par Back-end (voir le point 4 de ce rapport).
> 3. **La règle 10 reçoit aussi D-128 et D-130 point 1** (le trait, « entre … et … », la barre, la légende), au-delà de D-130 point 6. Deux lectures de l'équipe : sous le seuil, pas de légende non plus ; la réponse du joueur n'est marquée ni sur la barre ni dans la légende.
> 4. Dit au porteur après coup, en une ligne, avec l'effet du point 2.

**Correction 2 : `regles.md`, l. 195.**
- Actuel : « (arbitrage de l'équipe du 24 décembre, renversable ; le contrôle C9 qui le refuse reste à construire) »
- Proposé : « (décidé par délégation, D-131 point 1, renversable ; le contrôle C9 qui le refuse reste à construire) »

**Correction 3 : `regles.md`, l. 9.**
- Actuel : « un rejet de procédure n'est plus servi (arbitrage de l'équipe, renversable) »
- Proposé : « un rejet de procédure n'est pas servi (décidé par délégation, D-131, renversable) »
- Pourquoi « pas » et non « plus » : « plus » affirme qu'il y en a eu. Personne ne l'a vérifié (limite dite par Contenu).

**Correction 4 : la section 8 de `regles.md` n'est pas modifiée.** Le brief l'annonce, le diff n'y contient aucun changement : la retouche de la l. 408 est en section 4. Deux lignes de la section 8 deviennent inexactes.
- l. 918, actuel : « l'avis du cercle tel que choisi (D-025), toutes les lignes rouges (§9). »
- Proposé : « l'avis du cercle tel que choisi (D-025), sauf sa ligne et sa forme, que vous avez changées le 24 décembre (D-128, D-130) ; toutes les lignes rouges (§9). »
- À ajouter sous « **Modifiée, explicitement.** », après la l. 892 :
  > - **Règle 10 et D-025** (la ligne « Ton cercle, lui, … ») : « aussi » quand le cercle pense comme l'Assemblée (D-130 point 3, décidé par vous). La forme : une barre en cinq nuances (D-128, D-130 point 1), qui modifie D-012 pour cette barre et sa légende seulement.
  > - **Règle 20 (D-052)** : sa lettre change, pas son fond ; la ligne de l'avis du cercle suit le vote affiché, même corrigé (décidé par délégation, D-131 point 2).
  > - **D-028** (règle d'application de Contenu) et **D-073 point 7** : un rejet de procédure n'est pas servi (règle 6 ; décidé par délégation, D-131 point 1).

---

## 2. D-025 porte-t-il la lettre « Ton cercle, lui, … » ?

**Oui.** D-025 : « par la ligne « Ton cercle, lui, l'aurait adopté. » (ou « rejeté », ou « était partagé ») ».

**Le journal ne le dit pas.** D-130 point 3 écrit seulement « **Modifie la règle 10** ». D-130 point 1 dit « D-025 est précisé par D-128 point 1 », mais pour la forme de la barre, pas pour la ligne. C'est une décision du porteur modifiée par le porteur : rien à lui redemander, seulement à l'écrire.

**Correction 5 : une précision sous D-130** (sur le modèle de la « précision sous D-030 ») :

> **Précision sous D-130 point 3** (24 décembre 2026, relevée par Cohérence) : la ligne « Ton cercle, lui, l'aurait adopté. » (ou « rejeté », ou « était partagé ») est aussi la lettre de D-025, décision du porteur du 8 octobre. D-130 point 3 **modifie donc la lettre de D-025**, pour le seul cas où le côté du milieu du cercle est celui du vote de l'Assemblée. Le fond de D-025 tient : une ligne et la répartition, sur le texte révélé, à la révélation seulement. Le reste de D-025 ne bouge pas (ligne rouge assouplie pour ce seul graphique, « rien ne sort du cercle », points pour l'avocat).

**Correction 6 : `regles.md`, l. 246**, pour que la source le dise aussi.
- Actuel : « La ligne « aussi » suit D-130 point 3, qui modifie cette règle ; »
- Proposé : « La ligne « aussi » suit D-130 point 3, qui modifie cette règle et la lettre de D-025 ; »

---

## 3. La règle 6 et le rejet de procédure

**Une décision du porteur ? La lettre de D-028, oui ; son fond, non.**
- D-028 contient la phrase : « Règles d'application de Contenu : une motion de rejet adoptée par les partisans du texte pour un motif de procédure ne compte pas comme un rejet ».
- Cette phrase suppose que ces textes peuvent être servis. Ne plus les servir ne la contredit pas : elle n'a plus d'objet.
- La décision elle-même (entre un tiers et deux tiers de chaque, sur quatre semaines) ne bouge pas.
- Contenu écrit « aucune décision du porteur n'est touchée » et dit n'avoir lu D-028 que par ses reprises. La nuance exacte : une clause écrite dans D-028 devient sans objet. Il faut le dire au journal (correction 1) et dans la section 8 (correction 4). Contenu le dit dans son avis ; `regles.md` ne le dit nulle part.

**D-073 point 7 : rendu plus strict, c'est exact.** D-073 point 7 écarte déjà un vote « dont le sort final a été renversé ensuite […] quand « Texte adopté. » ou « Texte rejeté. » tromperait le joueur ». Le nouveau choix écarte le rejet de procédure dans tous les cas. D-073 est un arbitrage de l'équipe « à ratifier », lu par D-102 point 1 comme une délégation : l'équipe peut le durcir. Les points 2 et 5 de D-073 ne sont pas touchés.

**Une règle du jeu au sens de D-110 point 3 ? Non, lecture raisonnable.**
- C'est un choix de textes, de même nature que D-073 points 5 et 7 (« n'est pas servi »), pris par l'équipe.
- Le joueur ne voit aucune différence : aucune phrase, aucun calcul, aucun écran ne change.
- Les deux autres options de Contenu (servir avec « Texte rejeté. », ou servir sans « aussi » ni « lui ») seraient des règles du jeu. Elles iraient au porteur. L'équipe a pris la seule option qui n'en est pas une.
- Une réserve de forme : le choix est écrit dans la règle 6, validée par D-052 point 1. C'est donc un ajout à la lettre d'une règle validée. Le précédent de D-126 point 5 e l'admet par délégation, à condition de le journaliser et de le dire au porteur. D'où la correction 1.

**D-102 : respecté.** Rien de ce que D-102 point 3 réserve n'est touché (dépense, comptes, Apple, invitations, promesse, effacement). D-102 point 1 demande l'entrée au journal, le circuit et une ligne au porteur : l'entrée manque.

**La promesse : non touchée.**

**Un fait non vérifié.** Personne ne sait si le lot contient un rejet de procédure. Si c'est le cas, retirer ce texte touche les équilibres du lot (D-028, D-081, D-097) : hypothèse, je n'ai pas le droit de lire `jeu/textes/`. À vérifier par Contenu avant de construire le contrôle.

---

## 4. La règle 20

**D-126 point 5 e : pas de contradiction de lettre.** D-126 5 e et le paragraphe « Quand » datent le retrait et l'étiquette corrigée, c'est-à-dire ce qui touche les portraits. Pour une erreur sur le vote, ils disent : « Une erreur sur ce qu'on apprend à 18h ne touche aucun portrait : elle ne suit que la règle des mises en ligne. » La nouvelle phrase ne touche aucun portrait.

**Trois réserves.**

**a. La lettre d'une règle validée change, sans entrée au journal.** L'ancienne lettre disait « Rien ne change dans le jeu. » La nouvelle restreint ce « rien » à quatre choses et crée une exception. Contenu écrit « précise la règle 20 […] sans changer le fond » : lecture défendable, à journaliser comme D-126 5 e l'a fait (correction 1, point 2).

**b. Deux phrases voisines disent autre chose.**
- l. 367 : « erreur trouvée après l'ouverture du texte : rien n'est remplacé dans le jeu. […] L'Historique montre ce que le joueur a lu ».
- l. 368 : « la phrase du dimanche et la révélation de 18h lisent le texte tel qu'il était le jour de jeu qu'elles closent. »
- l. 357 (nouvelle) : « une révélation relue après la correction montre le vote corrigé ».
- La l. 368 a pour sujet « un retrait comme une étiquette corrigée » : elle ne vise pas le vote à la lettre. Mais un constructeur qui lit « la révélation lit le texte tel qu'il était » montrera l'ancien vote. D-126 5 e pose le même principe : « Chaque calcul daté lit le texte tel qu'il était ce jour-là. »
- D-126 5 e (« Laissées ouvertes ») dit aussi : montrer la version corrigée dans l'Historique « changerait la règle 20 sur le fond : la question irait au porteur ». La révélation n'est pas l'Historique, et Contenu rapporte que le code affiche déjà le vote enregistré à chaque lecture. Je ne classe donc pas la nouvelle phrase comme un changement de fond. La frontière est mince : elle doit être écrite.

**Correction 7 : `regles.md`, l. 368**, une phrase de plus après « elle ne suit que la règle des mises en ligne. » :
> « Le vote n'est pas daté par version : la révélation affiche le vote enregistré à chaque lecture, et la ligne de l'avis du cercle avec lui (première puce). »

Cette phrase ne se pose qu'après l'accord de Back-end (point c).

**c. Back-end n'a pas confirmé.** Contenu l'écrit : « À confirmer par Back-end : la ligne de D-130 doit se calculer à la lecture, avec le vote enregistré ». L'en-tête de la règle 20 dit « confirmée par Contenu et Back-end ». D-126 5 e posait la même condition : les deux relisent avant que le texte soit posé. Ici, seul Contenu a parlé. La table des versions de D-126 5 e, pas encore construite, peut faire lire l'ancien vote à la révélation : Back-end doit le dire.

**Correction 8 : `regles.md`, l. 357**, tant que Back-end n'a pas répondu.
- Actuel : « …montre le vote corrigé et la ligne qui va avec. »
- Proposé : « …montre le vote corrigé et la ligne qui va avec (avis de Contenu du 24 décembre ; à confirmer par Back-end). »

**Autres règles sur les corrections.** D-044 point 1 tient : la correction passe, l'erratum est daté. La règle des mises en ligne tient : jamais de 17h30 à 18h30. Rien d'autre n'est touché.

---

## 5. Le décor de la section 6 : les sept journées refaites à la main

Réponses relevées dans le tableau des l. 549-558, rangées de TD à TF.

| Jour | Texte, cercle | Réponses rangées | Milieu | Vote | Ligne attendue | Ligne du fichier |
|---|---|---|---|---|---|---|
| J1 | A, Famille | D, D, D, F, TF | rang 3 : D | rejeté | « Ton cercle aussi l'aurait rejeté. » | identique (l. 581) |
| J2 | B, Famille | D, D, F, F, TF | rang 3 : F | adopté | « Ton cercle aussi l'aurait adopté. » | identique (l. 603) |
| J3 | C, Famille (Thomas absent) | D, D, N, F | D et N, côtés différents | rejeté | « Ton cercle, lui, était partagé. » | identique (l. 620) |
| J4 | D, Famille | D, D, F, F, TF | rang 3 : F | rejeté | « Ton cercle, lui, l'aurait adopté. » | identique (l. 651) |
| J4 | D, Amis (Marie D, Hugo TF) | 2 réponses | sous le seuil | — | rien | identique |
| J5 | E, Famille | TD, D, N, F, F | rang 3 : N | adopté | « Ton cercle, lui, était partagé. » | identique (l. 680) |
| J5 | E, Amis (Marie D, Hugo F, Léa F) | D, F, F | rang 2 : F | adopté | « Ton cercle aussi l'aurait adopté. » | identique (l. 680) |
| J6 | F, Famille (Inès en retard, comptée) | D, D, N, F, TF | rang 3 : N | adopté | « Ton cercle, lui, était partagé. » | identique (l. 709, non modifiée) |
| J6 | F, Amis (Marie F, Hugo D) | 2 réponses | sous le seuil | — | rien | identique |
| J7 | G, Famille (Hugo absent) | D, F, F, F | F et F | rejeté | « Ton cercle, lui, l'aurait adopté. » | identique (l. 719) |
| J7 | G, Amis (Marie seule) | 1 réponse | sous le seuil | — | rien | identique |

**Les sept médianes et les sept lignes sont justes.** Vérifié aussi :
- les votes du tableau (l. 536-543) sont ceux de l'avis de Game design : quatre adoptés, quatre rejetés ;
- la liste des exemples (l. 245) est exacte ;
- « Aucune journée ne montre « Ton cercle, lui, l'aurait rejeté. » » est vrai ;
- J10 (l. 845, 857) ne donne aucune ligne : rien à changer.

**Correction 9 : `regles.md`, l. 524**, contradiction interne avec la ligne d'état.
- Actuel : « Les dix journées ont été calculées à la main, puis recalculées par un script de vérification, en fractions exactes ; les deux concordent. »
- Proposé : ajouter à la suite « Exception : les votes de l'Assemblée et les lignes de l'avis du cercle de J1 à J7, ajoutés le 24 décembre 2026, ont été faits à la main seulement, sans le script. »

**Correction 10 (mineure) : `regles.md`, l. 245.**
- Actuel : « le seul milieu défavorable de la semaine est celui de A (J1). »
- Proposé : « le seul milieu tout entier défavorable de la semaine est celui de A (J1). »
- Pourquoi : en J3, l'une des deux réponses du milieu est Défavorable.

---

## 6. `docs/produit.md`

**La règle 10 (l. 60) et la Révélation (l. 121) disent la même chose que `regles.md` et que D-130 point 3.** Fidèle.

**Correction 11 (à faire) : l. 121, D-012 lu à l'envers.**
- Actuel : « (D-128, D-130 point 1 ; ailleurs, D-012 tient : une seule teinte) »
- Source, D-128 point 1 : ce qui est modifié est « aucune couleur ne distingue une position d'une autre » ; « « Une seule teinte, jamais deux qui forment un drapeau » tient ; le porteur le redit. »
- Le texte actuel laisse croire que la barre n'a plus une seule teinte. C'est l'inverse : la barre garde une seule teinte, et c'est l'autre règle de D-012 qui cède.
- Proposé : « (D-128, D-130 point 1 : une seule teinte, comme partout, D-012 ; dans cette barre et sa légende seulement, une nuance distingue une réponse) »

**Correction 12 : l. 17, la ligne d'état.**
- Actuel : « D-012 est modifié pour cette barre seulement. »
- Source, D-130 point 1 : « pour cette barre et sa légende seulement ; il tient partout ailleurs ».
- Proposé : « D-012 est modifié pour cette barre et sa légende seulement ; il tient partout ailleurs. »

**Correction 13 : le report n'est pas complet.** `regles.md` l. 9 dit « Report dans `docs/produit.md` : fait le même jour. » Or les règles 6 et 20 de `produit.md` ne bougent pas.
- l. 78, actuel : « un erratum daté au registre, que la fiche du texte dit ; rien ne change dans le jeu ; »
- Proposé : « un erratum daté au registre, que la fiche du texte dit ; rien ne change dans le jeu (cartes, points, titres, portrait) ; la ligne de l'avis du cercle suit le vote affiché, même corrigé (décidé par délégation, D-131 point 2) ; »
- l. 54, après « (D-028). », ajouter : « Un rejet de procédure, voté par les partisans du texte, n'est pas servi (décidé par délégation, D-131 point 1, renversable). »
- À défaut, corriger `regles.md` l. 9 : « Report dans `docs/produit.md` : fait le même jour pour la règle 10 ; les règles 6 et 20, à faire. »

**Correction 14 : deux statuts inexacts, non touchés par le diff.** La forme est fixée depuis D-128 et D-130 ; `produit.md` la laisse « à régler ».
- l. 329, actuel : « sa forme (UX, Direction artistique ; une seule teinte, D-012) ; l'information du joueur… »
- Proposé : « sa forme est fixée (une barre en cinq nuances de l'ocre du jeu, D-128, D-130 point 1) ; restent l'information du joueur… »
- l. 421, actuel : « la forme du graphique de l'avis du cercle, avant la bêta (D-025 ; son seuil est fixé, règle 10). »
- Proposé : « la barre de l'avis du cercle, sa légende et son dessin (D-128, D-130 ; maquettes de `docs/etape-6/captures/barre-cinq-nuances/`). »

**Correction 15 (mineure) : l. 279 et l. 385**, qui disent encore « graphique ».
- l. 279, proposé : ajouter « ; depuis le 24 décembre, une barre en cinq nuances et « aussi » (D-128, D-130) ».
- l. 385, proposé : « 2.7d : l'avis du cercle, sa ligne et sa barre (D-025, D-128, D-130). »
- La l. 241 est un récit daté du 8 octobre : à laisser.

**La section 9 de `produit.md`** récapitule, par convention, ce qui change. Je n'y ai trouvé aucune mention de D-128 ni de D-130. Une ligne y est due, sur le modèle des l. 260-265. Je n'ai pas lu cette section en entier : à vérifier.

---

## 7. Le vocabulaire

**« réponse » ou « position » : un glissement, à trancher une fois.**
- `produit.md` l. 60 et l. 121 remplacent « la part de chaque position » par « la part de chaque réponse ».
- D-128 et D-130 disent « réponse » (« une par réponse », « la réponse où il tombe »). Le diff suit donc la décision la plus récente.
- Mais dans les deux documents, « réponse » a déjà un sens : la position et la raison (règle 7 ; D-024 : « même réponse : même position, même raison »). Et la règle 10 de `regles.md` garde un troisième mot, « mention » (l. 236).
- Trois mots pour une chose : « mention » (`regles.md`), « réponse » (D-130, `produit.md`), « position » (vocabulaire du projet).
- Deux options. **Garder « position » dans les deux documents de référence (recommandé)** : c'est le mot du projet, et il ne se confond pas avec la réponse à deux étages. Ou suivre D-130 et écrire « réponse » partout : fidèle au mot du porteur, mais ambigu avec la règle 7.
- Proposé, l. 60 : « la part de chaque position dans le cercle, le trait du milieu et la position où il tombe ». Même retouche l. 121. « mention » peut rester dans la règle 10 : c'est la lettre validée d'octobre.

**« barre » ou « graphique ».**
- `regles.md` l. 243, actuel : « le graphique n'y apprend rien de plus ». Proposé : « la barre n'y apprend rien de plus ».
- l. 408 : « la forme du graphique […] ; fixée depuis […] : une barre ». Cohérent, à laisser.
- Attention : « la barre » nomme déjà la barre du portrait (D-026), dans la règle 6 (l. 193) et la règle 20 (l. 362 : « l'avis du cercle, la barre (elle ne recule jamais, D-026) »). Hors de la règle 10, écrire « la barre de l'avis du cercle ». La l. 357 dit « la ligne de l'avis du cercle » : correct.

**« le trait du milieu » :** conforme à D-130 point 1. Une retouche dans `produit.md` l. 121.
- Actuel : « avec sa légende, le trait du milieu marqué »
- Proposé : « avec sa légende, le trait du milieu et, dessous, la position où il tombe, ou « entre … et … » »
- Pourquoi : « marqué » vient de l'ancien graphique (« la mention du milieu marquée »), et la même phrase dit plus loin « jamais marquée » pour la réponse du joueur. « entre … et … » manque dans `produit.md`.

**« entre … et … »** (`regles.md` l. 236) : conforme à D-130 point 1. **« morceau », « côté », « légende », « nuances »** : conformes. **« pense comme l'Assemblée »** (`produit.md` l. 17 et l. 60) : mot du QCM de D-130 point 3, conforme.

---

## LIGNES ROUGES (§9)

Passées une par une ; aucune touchée.
- Proximité partisane cumulée : « aussi » compare un cercle à un vote, texte par texte, sans cumul.
- Chiffre public sur « les joueurs » : aucun.
- Taux d'accord entre deux personnes : aucun.
- Classement permanent : aucun.
- Mise en scène du désaccord : déjà assouplie par D-025 pour ce graphique. « aussi » et « lui » opposent le cercle à l'Assemblée, pas deux proches.
- Rien ne sort du cercle : tient ; une barre par cercle.

## STATUTS INEXACTS

- « arbitrage de l'équipe du 24 décembre, renversable » (`regles.md` l. 9 et l. 195) : sans entrée au journal. Corrections 1 à 3.
- La forme de l'avis du cercle encore « à régler » dans `produit.md` l. 329 et l. 421. Correction 14.
- `regles.md` l. 233, « (D-025 ; seuil et ligne proposés) » : la ligne est désormais décidée par le porteur (D-130 point 3). Proposé : « (D-025 ; seuil et ligne validés par D-052 ; ligne modifiée par D-130 point 3) ».

## HORS SOURCES

**Hypothèses raisonnables, à laisser** (à inscrire au point 3 de l'entrée proposée) :
- sous le seuil, « ni légende » (l. 235) : D-130 ne le dit pas, mais « rien en dessous » le couvre (D-025, D-052) ;
- la réponse du joueur jamais marquée « dans la légende » (l. 242) : extension directe de la règle d'octobre ;
- pour un amendement adopté qui fait tomber le texte (D-073 point 2), la ligne suit « Texte adopté. » : lecture de Contenu, conforme à la lettre de D-130 (« le vote de l'Assemblée »). Contenu propose de la tester avec de vraies personnes.

**Invention : aucune.**

**Non réglé, et dit par Game design :** le dessin de l'amphore s'affiche-t-il sous le seuil ? Aucune source ne le dit. Question pour UX.

---

## Décisions antérieures touchées

- **Règle 10 (D-052 point 1)** : modifiée par D-130 point 3, décision du porteur. Dit.
- **D-025, sa lettre** : modifiée par D-130 point 3. Non dit au journal. Correction 5.
- **D-012** : modifié par D-128 pour la barre et sa légende. Dit, mais mal rendu dans `produit.md`. Corrections 11 et 12.
- **D-028, règle d'application de Contenu** : rendue sans objet. Non dit au journal. Correction 1.
- **D-073 point 7** : rendu plus strict. Non dit au journal. Correction 1.
- **Règle 20 (D-052 point 1 ; D-126 point 5 e)** : lettre changée, fond tenu. Non dit au journal, Back-end non consulté. Corrections 1, 7 et 8.
- **Tiennent** : D-002, D-102 point 3, D-110 point 3, D-044 point 1, les lignes rouges.

## Fichiers

- `docs/decisions.md` : D-025 (l. 224), D-028 (l. 254), D-073 (l. 621), D-126 point 5 e (l. 3233-3254), D-128 (l. 3349), D-130 (l. 3372)
- `docs/etape-6/regles.md`
- `docs/produit.md`
- `docs/etape-6/rapports/regle-10-aussi-game-design.md`
- `docs/etape-6/rapports/regle-10-aussi-vote-contenu.md`
- `(scratchpad de la session) regle10-aussi-diff.txt`

## Limites

- **Le journal n'a pas été lu en entier.** Ma définition le demande ; il fait près de 3 400 lignes. J'ai lu D-012, D-024 à D-028, D-073, D-074, D-102, D-110, D-126 point 5 e et D-127 à D-130, et cherché dans le reste « règle 20 », « erratum » et « rejet de procédure ». Une décision qui parlerait du vote corrigé ou du rejet de procédure avec d'autres mots m'aurait échappé. De `projet.md`, j'ai lu le §9 et le début du §10 ; je n'ai pas ouvert `vision.md` ni `onboarding.md`.
- **Je n'ai pas lu le code.** Ce que je dis de C9 et de la révélation recalculée à chaque lecture vient de l'avis de Contenu. Le point 4 dépend de la réponse de Back-end.
- **Je n'ai rien lu sous `jeu/textes/` ni `docs/essai/`**, comme demandé. Je ne sais donc pas si le lot contient un rejet de procédure.
- **Les numéros de ligne** sont ceux des fichiers modifiés, non commités, lus le 24 décembre. Le numéro D-131 est proposé : à prendre s'il est libre.
- **La section 8 de `regles.md`** : le brief la dit modifiée, le diff ne la touche pas. Si un autre diff existe, je ne l'ai pas vu.
- **La section 9 de `produit.md`** n'a été lue qu'en partie (l. 238-265).
- **Les sept médianes** ont été refaites à la main, sans script, comme celles de Game design. Deux lectures à la main concordent ; le script d'octobre n'a pas été relancé.
- **À tester avec de vraies personnes** (hors de mon rôle, je le relaie) : « aussi » lu comme « on a bon » (Game design) ; le « l' » de « l'aurait adopté » après « l'Assemblée a rejeté le texte entier » (Contenu).
