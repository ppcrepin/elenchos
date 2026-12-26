<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les options (b) et (d) essayées, le rapport de Contenu

**En bref.** Les deux options débloquent le calendrier : avec (b) comme avec (d), il existe un ordre pour toutes les cases prévues. Aucune case de la table actuelle n'est refusée sous l'une ou l'autre. Tous les essais ont été faits dans le scratchpad. Les outils, le lot et la table n'ont pas changé ; seul `ETAT.md` a reçu le détail (commit `6402d153`, rien n'est poussé).

## 1. La recherche complète, et la table actuelle
J'ai repris la recherche complète, avec retour arrière, et toutes les autres contraintes du planificateur.
- **Lecture actuelle (rappel) :** aucun ordre n'existe. La recherche est épuisée et ne dépasse pas le jour 35. 8 cases de la table actuelle seraient refusées.
- **(b)** (on ne juge que la fenêtre complète qui finit au jour de la case) :
  - un ordre existe, trouvé tout de suite ; les 25 cases sont placées, jusqu'au jour 56 ;
  - aucune case de la table actuelle n'est refusée.
- **(d)** (on juge les fenêtres dont au moins 21 jours sont écrits) :
  - un ordre existe aussi, trouvé tout de suite, jusqu'au jour 56 ;
  - aucune case de la table actuelle n'est refusée.
- **La mesure sous (b)** (fenêtres complètes, et fenêtres qui finissent dans les 7 jours après le dernier jour écrit) ne montre aucun écart de deux textes, pour aucune des trois formes.

## 2. Les deux vérifications de Game design
**Risque : oui.**

Le détail est dans `ETAT.md`, suite 12.

## 3. Ce que (b) coûterait aux outils de Contenu
- **`entrees.py`** :
  - limiter la fenêtre jugée aux fenêtres complètes (un réglage dans la fonction qui juge une entrée) ;
  - faire lire à la mesure les fenêtres complètes et celles des 7 jours suivants, au lieu de 27 ;
  - lire l'écart maximal par forme, que D-166 point 2 ajoute aux cas communs.
- **`planifier.py`** : rien de plus, il appelle la même fonction.
- **`construire.py`** : la ligne sur le vieillissement et le texte d'explication en tête du fichier.
- **Le test 15** : il faudra le relancer sur les nouveaux cas communs de Back-end, une fois le code du serveur modifié, et lui faire lire leurs nouveaux champs.
- **Temps :** environ une heure, une fois les nouveaux cas communs disponibles. Ensuite, il faudra refaire la table avec votre accord (planificateur, tableau lisible, contrôles).
- (d) coûterait à peu près autant, avec un réglage de plus dans la règle qui bloque.

## Limites
- Pour chaque option, je n'ai trouvé qu'un ordre. Ce n'est pas encore la table qu'on adopterait : il faudra relancer le planificateur après la décision.
- La recherche essaie une seule fois les cases identiques pour tout ce que lit le planificateur. Ce raccourci est exact pour ces critères, mais il ne dit rien sur d'autres cases prévues.
- Pour une case placée en fin de table, j'ai lu (b) comme « la seule fenêtre qui finit à son jour », comme l'écrit Game design. Le serveur reste à adapter, et ses nouveaux cas communs trancheront le cas d'un texte rejugé au milieu du lot.
- Durée : dans les 40 minutes visées.
