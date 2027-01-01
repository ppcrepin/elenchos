<!-- Vérificateur, 1er janvier 2027 : l'entrée D-200, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : OK avec corrections.** L'entrée est exacte sur le code et sur les rapports, et son statut « par délégation » tient. Elle a une inexactitude (« borne » pour une cible souple), quatre effets non dits sur des décisions antérieures, et un défaut de circuit : aucune trace de relecture par Cohérence.

**Note de clarté : 6/10.** Les points 1, 3 et 4 se lisent seuls ; le point 2 empile cinq idées et renvoie à deux règles (« tout retrait pour recoupement », « la règle qui l'interdit ») que le journal ne contient pas.

Limite de ma passe : je n'ai pas ouvert le dossier caché, donc les faits des points 2 et 3 qui en viennent (« deux cases », « trois conditions », « même dossier que deux textes d'un essai ») ne sont pas vérifiés.

## 1. Exactitude

- **« Sa propre borne : au plus un texte sur trois » est trop fort.** D-196 point 10 dit « comme cible sur quatre semaines, dépassable plutôt que de laisser un soir vide », D-197 point 2 dit « cible souple », et le code en fait « une note, jamais un blocage » (`c26-c27-elargis-backend.md`, C27).
- **Le compte du cinquième est juste** : 13 sur 69, et 11 si 10 des 69 sont de 2022-2024 (59 divisé par 5, arrondi vers le bas). Il reprend mot pour mot la lecture « prête à inscrire » de `c26-c27-corrections-backend.md`.
- **La citation inventée est bien rapportée** : B2 de `c26-c27-revue-de-code.md`, retirée selon le rapport de corrections.
- **D-097 point 1 interdit bien de créer un déséquilibre de sens.** La référence du point 3 est exacte.
- **Point 4, « en revue » est imprécis.** La revue est rendue (« à fusionner après corrections ») et les corrections sont faites (commit `61296368`, branche `d197-c26-c27`). Restent : la relecture des corrections, les tests avec base jamais lancés, et la table d'équivalence des groupes, vide.
- **Le titre prête à contresens.** « Le cinquième lu pour l'Assemblée précédente » laisse croire qu'il s'applique à elle, alors qu'il se compte sans elle.
- **« Recoupement » n'existe nulle part ailleurs dans le journal.** Ni la règle « à l'aveugle » ni « décision de l'orchestrateur, comme tout retrait pour recoupement » n'y ont de source. Un lecteur du seul journal ne peut pas les vérifier.

## 2. Décisions modifiées sans le dire

- **D-074 point 2 (décision du porteur) est touchée, pas seulement D-080 point 4.** Sa lettre dit « au plus un cinquième du lot voté il y a plus de 18 mois ». Avec la nouvelle lecture, un lot de 69 peut compter environ 32 votes de plus de 18 mois (23 de 2022-2024, plus 9 sur les 46 autres). C'est mon calcul, à faire confirmer par Back-end. La lecture est la seule compatible avec son « oui » à un texte sur trois, mais l'effet doit être écrit et dit.
- **D-080 point 1 n'est pas inscrit.** Back-end lit le retour au porteur au-delà de 31 mois comme couvert par son oui de D-197 pour les textes de 2022-2024, et remplace pour eux les relevés de 18 et de 30 mois par une confirmation texte par texte. C'est un engagement de revenir vers le porteur, lu autrement.
- **D-080 point 2 n'est pas cité.** Il refuse tout vote antérieur au 18 juillet 2024 ; il ne vaut plus que pour les textes non marqués. D-197 point 2 ne cite que D-074 point 2.
- **D-196 points 1 et 2 ne donnent rien, et le compte dit au porteur baisse.** Le recompte de Contenu (`tenir-apres-jour-31-recompte-contenu.md`) comptait 3 à 6 textes pour les cases refaites et 1 à 2 pour la fiche et la piste, dans les « 4 à 11 » repris en D-196 et annoncés au porteur. D-200 n'en dit rien.
- **Deux points ouverts des rapports manquent.** Les changements de C15 et C22 dépassent le brief (« Cohérence doit le voir », doute 2 de Back-end). L'écart entre D-197 point 1 (« antérieur au jour où le texte s'ouvre ») et le délai compté jusqu'au jour de jeu est « à faire confirmer avant de passer à 7 » (revue, remarque 4).

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges et secret des textes

Rien à signaler. L'entrée ne nomme ni sujet, ni tension, ni jour, ni sens d'un texte à venir. « Même dossier que deux textes d'un essai » porte sur une fiche retirée et ne désigne rien.

## 5. Sur-promesses

« Borne » (voir contrôle 1). Rien d'autre.

## 6. Clarté

- Point 2 : le couper en deux phrases de fait et une de conséquence, et dire d'où vient la règle du recoupement.
- « À ratifier avec lui » contredit le statut « Décidé par délégation » du titre. D-102 point 1 lit les arbitrages « à ratifier » comme décidés par délégation.

## 7. Format

Rien à signaler : aucune question au porteur, et aucune n'est due.

## 8. Niveau d'exigence, circuit et statut

- **Défaut de circuit : Cohérence.** La revue de code demandait de consigner la lecture du cinquième « après passage par Cohérence » (B2). Je ne trouve aucun rapport de Cohérence sur D-200, et l'entrée n'a pas de ligne de relecture, contrairement à D-196, D-198 et D-199. Si Cohérence n'a pas relu, c'est à faire avant de clore. Ce n'est pas un motif de reprise.
- **Le statut « par délégation » tient.** Rien ne touche D-102 point 3 (dépense, comptes, envoi, invitations, promesse, effacement) ni D-110 point 3 (règle du jeu, promesse). Le point 1 est la seule lecture compatible avec le « oui » de D-197 point 2 ; les points 2 et 3 sont des retraits prudents. Condition : la ligne au porteur ci-dessous, puisque D-102 point 1 et D-181 point 4 l'exigent (« chaque usage est dit au porteur en une ligne »).
- **Risque pratique.** Le code vit dans un arbre du scratchpad, non poussé. Un nettoyage le perd. Je recommande de le pousser sur une branche à part.

## Ce qui doit être dit au porteur

Deux lignes, sans codes :

> Sur les textes d'après le 21 janvier : le seul texte écrit par la troisième voie est retiré, parce qu'il reprenait un dossier de vos essais d'octobre, et le réaménagement des cases n'a rien donné pour l'instant. Le compte annoncé (4 à 11 textes trouvés par l'équipe seule) baisse donc ; nous le refaisons et vous le redonnons.

> Avec les votes de 2022-2024, la limite « un cinquième de votes de plus de 18 mois » ne se compte plus que sur les textes de l'Assemblée actuelle. Un lot peut donc compter jusqu'à près de la moitié de votes de plus de 18 mois. Vous pouvez revenir sur ce choix.

« Près de la moitié » attend la confirmation de Back-end ; le nouveau compte attend Contenu.

## Corrections proposées (mots prêts à coller)

1. **Titre.** Remplacer « le cinquième lu pour l'Assemblée précédente » par : « le cinquième compté sans l'Assemblée précédente ».

2. **Chapeau.** Remplacer « Applique D-196 et D-197 point 2. » par : « Applique D-196 et D-197 points 1 et 2. »

3. **Point 1, parenthèse.** Remplacer « (lecture de Back-end, qui précise D-080 point 4, à ratifier avec lui) » par : « (lecture de Back-end, qui précise D-080 point 4 et touche la lettre de D-074 point 2, "un cinquième du lot" ; dite au porteur en une ligne, renversable) ».

4. **Point 1, la borne.** Remplacer « La part de l'Assemblée précédente a sa propre borne : au plus un texte sur trois (D-196 point 10, D-197 point 2). » par : « La part de l'Assemblée précédente a sa propre cible, souple : au plus un texte sur trois sur quatre semaines (D-196 point 10, D-197 point 2) ; le contrôle la signale par une note et ne bloque pas. Conséquence : un lot de 69 textes peut compter environ 32 votes de plus de 18 mois (23 de 2022-2024, et 9 des 46 autres), au lieu de 13 (calcul à confirmer par Back-end). »

5. **Point 1, à ajouter à la fin.** « Deux autres lectures de Back-end suivent le oui de D-197 point 2 : la borne de D-080 point 2 (18 juillet 2024) ne vaut plus que pour les textes non marqués "Assemblée précédente", qui ont la leur (du 28 juin 2022 au 9 juin 2024, dates vérifiées par Contenu) ; le retour au porteur au-delà de 31 mois (D-080 point 1) est tenu pour couvert par ce oui pour ces textes, chacun étant confirmé un par un par Contenu. Restent ouverts : les changements des contrôles C15 et C22, hors du brief, à voir par Cohérence ; le délai de D-197 point 1, compté jusqu'au jour de jeu et non jusqu'à l'ouverture la veille à 18h, à confirmer avant tout passage à 7 jours. »

6. **Point 2.** Remplacer « (même dossier que deux textes d'un essai, même mesure que l'un d'eux ; décision de l'orchestrateur, comme tout retrait pour recoupement), avec la piste du même dossier. » par : « (même dossier que deux textes d'un essai, même mesure que l'un d'eux), avec la piste du même dossier. Le retrait est décidé par l'orchestrateur [citer ici la règle ou le fichier qui le lui confie ; sinon écrire : "par délégation, D-102 point 1"]. D-196 point 2 est donc clos sans texte. » Pour « la règle qui l'interdit », citer de même sa source, ou écrire : « la pratique de Contenu, qui veut un recoupement fait sans avoir ouvert les essais ».

7. **Point 2, à ajouter à la fin.** « Dit au porteur en une ligne (D-181 point 4). L'obligation d'inscrire la lecture de D-171 point 3 revient dès qu'une autre fiche de la voie 3 est écrite. »

8. **Point 3, à ajouter à la fin.** « D-196 point 1 ne donne donc aucun texte pour l'instant. Avec le point 2, le compte de l'équipe dit au porteur (4 à 11 textes, D-196) baisse : Contenu le refait, et le nouveau compte lui est dit en une ligne. »

9. **Point 4.** Remplacer la seconde phrase par : « Le code de D-197 points 1 et 2 est construit à part, sur une branche locale (`d197-c26-c27`) : la revue de code est rendue (à fusionner après corrections) et les corrections sont faites. Il ne rejoint la branche de travail qu'après la relecture des corrections. Restent : les tests avec base, jamais lancés ; la table d'équivalence des groupes, vide tant que Contenu ne l'a pas remplie (d'ici là, tout texte de 2022-2024 qui porte une raison de groupe est refusé). »

10. **Pied d'entrée, à ajouter** (une fois Cohérence passée) : « *Inscrit par l'orchestrateur. Relu par Cohérence (`rapports/…`) et par le Vérificateur (OK avec corrections) ; corrections appliquées.* »

## Ce qui est correct (à ne pas retoucher)

- La phrase du cinquième et ses chiffres (13 sur 69, 11 sur 59).
- Le récit de la citation inventée et de son retrait.
- La référence à D-097 point 1 et la règle de retour par Game design au point 3.
- « Rien ne part en ligne avant la réponse d'Apple » (D-163, D-181 point 6).
- La discrétion sur les textes : ni sujet, ni tension, ni jour.
- Le statut « Décidé par délégation, renversable ».

## Décisions antérieures touchées par l'entrée

D-080 points 1, 2 et 4 ; D-074 point 2 (le cinquième) ; D-196 points 1 et 2 (sans effet) et le compte dit au porteur ; D-195 point 7 et D-181 point 4 (inscription reportée).

Fichiers lus : `docs/decisions.md` (D-080, D-097, D-102, D-110, D-171, D-181, D-195 à D-200), `docs/etape-6/rapports/c26-c27-elargis-backend.md`, `docs/etape-6/rapports/c26-c27-corrections-backend.md`, `docs/etape-6/rapports/c26-c27-revue-de-code.md`, `docs/etape-6/rapports/textes-voie-3-contenu.md`, `docs/etape-6/rapports/tenir-apres-jour-31-recompte-contenu.md`. Je n'ai pas relu en entier `docs/projet.md` ni `docs/vision.md` (visée de 8 minutes) : les contrôles 3 et 4 reposent sur l'entrée elle-même.
