<!-- Lecture du code par Back-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Retirer un membre : ce que dit le code, par Back-end

**En bref.** L'hypothèse de Game design est vraie pour une manche déjà ouverte, et fausse pour le reste. Le plan du jour se recalcule à chaque demande avec les membres du moment. Un départ en journée peut donc resservir la réponse du partant dans un autre cercle, à quelqu'un qui l'a déjà vue. Ce défaut existe aujourd'hui pour « Quitter », et la parade de la réponse 2 (valider la manche de celui qui retire) ne le ferme pas. Tout vient d'une lecture du code : je n'ai rien lancé.

Tous les chemins sont sous `jeu/src/`.

## 1. Les manches déjà servies, quand un membre quitte un cercle en journée

**Dans le cercle quitté, manche déjà ouverte : elle reste figée, comme le suppose Game design.**
- Les cartes sont écrites une fois, à l'ouverture (`serveur/routes/deviner.ts`, 631-659). Une manche ouverte rend toujours ses cartes écrites, jamais celles du plan (`composer`, 287-288). Rouvrir est sans effet (635).
- La carte du partant est supprimée par la clé étrangère (`base/migrations/0001-tables.sql`, 271). Elle n'est pas remplacée.
- Une carte où son visage était posé redevient vide, verdict vide, marquée « vidée par un départ », manche validée ou non (`base/migrations/0015-departs.sql`, 97-99). Le déclencheur ne touche pas à la colonne `validee`.
- Les comptes de la semaine sont corrigés avant le départ (`avantDepart`, `deviner.ts`, 838-895).
- L'éveil du jour est figé avant le départ : un cercle ramené sous trois membres garde sa manche du jour (`serveur/eveil.ts`, 235-241 ; `deviner.ts`, 260-261).
- Son visage n'est plus proposé : les visages ne sont pas gardés, ils se recalculent (`deviner.ts`, 26-27 et 282-285).

**Dans le cercle quitté, manche pas encore ouverte : elle est retirée sans le partant.**
- Dès cinq membres, les trois cartes peuvent être différentes de celles d'avant le départ : la médiane et les tirages portent sur une autre liste (`regles/cartes.ts`, 98-120).
- Personne ne les avait vues : pas de fuite.

**Dans les autres cercles : trois effets que l'hypothèse ne prévoit pas.** Ils ne concernent que les manches pas encore ouvertes, ou les visages d'une manche ouverte.

- **a. La réponse du partant est resservie ailleurs (le plus sérieux).**
  - Exemple : Hugo est dans « Amis » et « Famille », comme Marie. La répartition l'a servi à Marie dans « Amis ». Marie ouvre « Amis » et voit la carte d'Hugo. Hugo quitte « Amis », ou en est retiré. Sa carte y disparaît.
  - Le garde-fou « un proche déjà écrit n'est servi nulle part ailleurs » se lit sur les cartes écrites (`deviner.ts`, 266-278). La carte étant supprimée, il ne joue plus.
  - Hugo n'est plus possible que dans « Famille », donc il y est servi (`regles/cartes.ts`, 200 : pas de répartition pour un proche d'un seul cercle). Si Marie n'a pas encore ouvert « Famille », elle y retrouve la même réponse, avec le visage d'Hugo proposé.
  - Elle sait que la carte disparue était la sienne : c'est un point sûr, et la raison en prime si c'est la carte « qui et pourquoi ».
  - La parade de la réponse 2 ne ferme pas ce cas. Elle fige « Amis », pas « Famille ».
  - Le partant a le même effet pour lui-même : ses manches du cercle quitté partent avec lui (`0001-tables.sql`, 239), et les proches qu'il y avait vus peuvent lui être resservis dans ses autres cercles pas encore ouverts.

- **b. Une carte peut être perdue pour la journée.**
  - Exemple : Paul est partagé, servi à Marie dans « Famille » par tirage. Marie a ouvert « Amis », pas « Famille ». Un autre membre quitte « Amis » et sa carte était la seule de la manche.
  - Au recalcul, l'absence de Paul « viderait » « Amis » : la règle l'y envoie (`regles/cartes.ts`, 201-204). Mais « Amis » est déjà ouverte et ne se retire plus.
  - Paul sort du plan de « Famille » (`deviner.ts`, 291) et n'a de carte nulle part ce jour-là. « Famille » peut devenir « Rien à deviner ».
  - Pas de fuite : une carte en moins.

- **c. Un visage peut apparaître dans une manche déjà ouverte.**
  - Si le partant était servi ou proposé dans le cercle qu'il quitte, il devient proposable dans l'autre cercle commun, même ouvert (`deviner.ts`, 284-285 ; `regles/cartes.ts`, 295-298).
  - Son visage s'ajoute alors en cours de manche, sans carte à lui.

## 2. La répartition de la règle 3 : à la demande, pas une fois par jour

- Elle n'est gardée nulle part. `servirLaJournee` la refait à chaque lecture d'Aujourd'hui et à chaque geste (`deviner.ts`, 22-23, 624-627, 689-690 ; `regles/cartes.ts`, 264-306).
- Ses entrées sont les membres du moment (`lireJournee`, `deviner.ts`, 154-169).
- Le tirage est stable : même clé et même liste donnent le même résultat (`regles/tirage.ts`, 53-57). La clé est `r8|joueur|jour|proche|` (`regles/cartes.ts`, 204).
- **Un départ peut donc la changer avant 18h**, de deux façons :
  - le partant n'est plus partagé (effet a) ;
  - une manche tombe à une seule réponse possible, et la branche « viderait » remplace le tirage (effet b).
- Ce qui tient : ce qui est écrit. L'en-tête du fichier le dit lui-même : « si les cercles du joueur changent dans la journée […] le plan peut changer » (`deviner.ts`, 59-61).

## 3. Valider une manche depuis un retrait

- **Aucune fonction n'est appelable aujourd'hui.** Valider passe par `jouer`, une fonction interne de `creerDeviner`, non exportée (`deviner.ts`, 662-718), appelée par la route `POST /api/deviner/valider` (800-806). Le module n'expose que `table`, `partie` et `avantDepart` (897-899).
- **Elle fait déjà ce qu'il faut.** Elle verrouille la manche (688), applique `valider` (`regles/manche.ts`, 56), écrit les verdicts, pose `validee` (710) et corrige les comptes (711-717). L'exposer comme `avantDepart` est un petit travail.
- **Elle agit au nom du joueur de la session.** Celui qui retire valide sa propre manche : aucun droit nouveau pour cette partie.
- **Deux réponses à prévoir.** `deja_validee` si la manche l'est déjà (`regles/manche.ts`, 55). `introuvable` ou `manche_fermee` si elle n'a jamais été ouverte : Valider n'ouvre jamais une manche (`deviner.ts`, 681-684).
- **Manche jamais ouverte.** Rien à valider, et pas de fuite dans ce cercle : elle sera tirée sans le partant.
- **Manche ouverte mais vide** (toutes ses cartes parties) :
  - le code accepte de la valider : la validation ne regarde pas le nombre de cartes, et `validee` passe à vrai ;
  - le repère affiche alors « fait » ; non validée, elle est sautée, « rien » (`deviner.ts`, 57-58, 288, 571-572) ;
  - l'écran ne la propose pas : seules les manches qui ont des cartes sont des étapes (562-570) ;
  - elle ne compte pas comme un jour avec cartes (`apportDeLaManche`, 313).
- **L'ordre.** Valider avant le départ, dans la même transaction. Le départ vide ensuite les cartes, même dans une manche validée.

## 4. Le coût d'un retrait « comme Quitter, déclenché par un autre »

Ordre de grandeur : un lot de quelques jours, pas une ligne. `partir` se réutilise (`serveur/routes/quitter.ts`, 86-113), mais la base ne laisse un joueur effacer que sa propre place et n'écrire que son propre départ au journal (`base/migrations/0002-cloisonnement.sql`, 408 ; `0015-departs.sql`, 55-56). Il faut donc :
- une migration qui ouvre ce droit au seul créateur (la colonne `membre.createur` existe, `0001-tables.sql`, 168) ;
- une route et son contrat ;
- la validation exposée (réponse 3) ;
- la correction de l'effet 1 a, qui vaut aussi pour « Quitter » ;
- le rejeu des départs après une restauration, à vérifier (`serveur/restauration.ts`, 505-526) ;
- les tests.

## Décisions antérieures touchées

- **Règle 3 (« servi une fois par jour », R8) et D-065 point 1.** L'effet 1 a les contredit dans le code actuel, pour « Quitter » comme pour un futur retrait. C'est un défaut à corriger, pas une décision à modifier.
- **Règle 9 (Valider), précisée par Game design.** La précision est faisable. Elle ne suffit pas seule.
- **D-010 point 1 (lecture A).** Elle ne tient pas par la seule validation : il faut aussi fermer l'effet 1 a.
- Je ne propose aucune décision produit.

## Limites

- **Lecture seule, rien d'exécuté.** Les effets 1 a, b et c sont déduits du code. Aucun test ne les montre. Un test sur deux cercles avec un proche partagé et un départ entre les deux ouvertures les confirmerait en quelques minutes.
- **Écart à l'interdit, à signaler.** Une de mes recherches portait sur tout `jeu/`, donc aussi sur `jeu/textes/`, alors que le brief l'interdisait. Elle a rendu une ligne de `jeu/textes/FORMAT.md` (contrôle C30, sans rapport). Rien n'est sorti de `a-ne-pas-ouvrir/`, et je n'ai rien ouvert sous `jeu/textes/`.
- **Non relu.** `docs/decisions.md`, `docs/projet.md`, `docs/vision.md` et `docs/produit.md` ne sont pas relus en entier, faute de temps. J'ai lu les règles 3 à 9 de `regles.md`, le rapport de Game design et le code cité. D-174, D-010, D-065 et D-067 sont cités d'après ces fichiers et les commentaires du code.
- **Ordre des manches.** Le serveur n'impose pas d'ouvrir les manches dans l'ordre (`ouvrir`, `deviner.ts`, 631-639). Je n'ai pas lu le client. Si l'écran l'impose, l'effet 1 a demande d'avoir ouvert ou validé le premier cercle sans avoir ouvert le second. Cela reste le cas ordinaire d'un joueur à deux cercles.
- **Piste de correction de l'effet 1 a, non conçue.** Garder, pour la journée, la trace qu'un proche a déjà été servi à ce joueur, sans garder sa réponse. C'est une donnée nouvelle : avis de Juridique nécessaire.
- **Branche différée (départ à 18h).** Non examinée. Elle ajouterait un calcul à 18h pile, que le contrat évite aujourd'hui (`deviner.ts`, 28 : « rien ne se calcule à 18h pile »). Son coût est nettement plus élevé que celui de la branche immédiate.
- **Non vérifiés.** Les droits d'écriture de `avantDepart` sur les comptes des autres membres quand le départ est lancé par un tiers. Le détail du rejeu d'un retrait après restauration.
- **À tester avec de vraies personnes.** Rien ici : ce sont des constats de code.
