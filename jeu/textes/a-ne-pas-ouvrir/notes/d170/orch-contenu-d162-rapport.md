<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : D-162 dans les outils de Contenu, le rapport de Contenu

**En bref.** D-162 est portée dans les deux outils. Le test 15 passe. Mais cette règle fait apparaître un blocage : avec elle, aucun ordre des cases prévues n'existe au-delà du jour 35. Il faut l'avis de Game design (étape 4). Commit `89561faf` sur la branche courante. Rien n'est poussé.

## Étape 1 : le portage
- **Un module nouveau**, `jeu/textes/a-ne-pas-ouvrir/outils/entrees.py`. C'est le seul endroit où nos outils lisent le registre : `entrees.json` à côté du lot, ou l'option `--entrees`. Il reprend le calcul du serveur, fonction par fonction : la lecture du registre, la clé de formes, la phrase fixe, le jugement d'une entrée et la partie C21 du contrôle. Il ajoute la mesure du vieillissement (D-164 point 5) pour les trois formes. Si le format change après la revue, seul ce fichier change.
- **Les minuscules.** J'ai comparé JavaScript et Python sur tous les caractères (Node 22, Unicode 17 ; Python 3.13, Unicode 15.1). 55 caractères diffèrent, tous hors de l'alphabet latin. Un premier mot qui sortirait des lettres latines est bloqué par `construire.py`. Les mots accentués du français donnent la même chose des deux côtés.
- **`construire.py`.**
  - Avec un registre lisible, C21 du lot écrit est celle du serveur, pour chaque premier jour donné. Le jour de jeu est celui de l'horloge, ou l'option `--jour-de-jeu`.
  - Un texte dont le jour est passé n'est jamais bloqué : il est signalé.
  - Sans registre, ce qui est le cas aujourd'hui, l'outil se comporte comme avant.
  - Un registre illisible bloque.
  - La table entière est maintenant jugée à l'entrée, pour les trois formes.
- **`planifier.py`.** Chaque case est jugée à son entrée, pour chaque forme qu'elle porte. J'ai retiré l'ancienne règle « sur toute fenêtre » et l'heuristique qui allait avec.
- **Ce qui n'a pas bougé.**
  - Le lot et les fiches refaits dans le scratchpad sont identiques à l'octet à ceux du dépôt.
  - La table, `controles.md`, `phrase-fixe.json` et `cases-prevues.json` ne sont pas réécrits.
  - Aucun registre n'est inscrit.

## Le test 15 et les recoupements
- **Le test.** Il se lance par `python3 -I outils/cas_communs.py <c21-cas-communs.json>`. Résultat : 45 cas, 1347 clés et 54 constats concordent, dans l'ordre.
- **Le test n'est pas vide.** J'ai faussé le code de trois façons ; chaque fois il signale des écarts (1, 80 et 1).
- **Sur le vrai lot**, recoupé avec le code du serveur du worktree (seuls des nombres étaient affichés) :
  - les clés de formes sont toutes identiques ;
  - les textes à phrase sont les mêmes, aux mêmes rangs, dans notre registre, pour le serveur et pour nos outils. Le test de concordance du socle passerait donc ;
  - avec un socle simulé en mémoire, les constats sont les mêmes que ceux du serveur.

## Étape 2 : le planificateur ne trouve plus d'ordre
- **Aucun ordre en 6000 essais.** Une recherche complète, avec retour arrière, le confirme : aucun ordre des 25 cases prévues n'existe. Le plan s'arrête après le jour 35.
- **La cause, isolée par essais :** l'objet « amendement » jugé à l'entrée. Quand on retire seulement cette forme du jugement, un ordre se trouve tout de suite.
- **Le mécanisme.** Une fenêtre longue réclame un côté. Une fenêtre courte, comptée sur les seuls jours déjà placés, refuse ce même côté. Aucun amendement ne peut alors entrer, quelle que soit son issue. Une forme portée par presque tous les textes tombe souvent sur ce blocage ; la phrase, rare, presque jamais.
- **Le blocage est dans la règle elle-même, pas dans nos outils.** La version du serveur en revue applique le même calcul : elle refuserait les mêmes textes.
- **La table actuelle**, rangée sous l'ancienne règle, contient 8 cases prévues qui n'entreraient pas, entre les jours 35 et 55. Toutes tombent sur l'objet « amendement ». J'en ai vérifié une à la main. Je n'ai donc pas refait `controles.md` : il montrerait ces 8 blocages.

## Étape 3 : les pistes du jour 32
- La case prévue au jour 32 entre.
- Les pistes de la vague 19 entrent toutes, pour les formes.
- Elles restent aussi faibles qu'avant pour les autres critères.
- La règle des formes ne bloque plus le jour 32. C'est le blocage du jour 36 qui arrête le plan.

## Ce qu'il faut demander à Game design (étape 4)
Comment traiter une forme portée par presque tous les textes, l'objet « amendement », quand elle est jugée sur des fenêtres courtes ? Une donnée pour décider : sans l'objet « amendement » jugé à l'entrée, un ordre existe aussitôt. Après l'avis, il faudra relancer le planificateur et refaire la table, avec votre accord.

## Contrôles avant le commit
- Test 15 : tout concorde.
- `construire.py` vers le scratchpad, premier jour au 21 et au 22 : 34 textes, 0 bloquant sur le lot écrit, plus les 8 blocages de la table décrits plus haut.
- Contrôle du serveur `--lancement`, premier jour au 21 puis au 22, avec les confirmations et les organes : OK.
- `npm run -s controle` : code 0.

Détails dans `ETAT.md`, suite 11. Fichiers de travail dans `/tmp/claude-0/s/745222997449/scratchpad/contenu-d162/`, dont `dfs-planifier.py` (la recherche complète) et `cles-serveur.mts` (le recoupement avec le serveur).

## Limites
- Aucun essai avec une base : il demanderait un processus détaché.
- Avec un registre, `controles.md` dépend de la date du jour (le jour de jeu vient de l'horloge). L'option `--jour-de-jeu` permet de refaire une sortie à l'identique.
- `construire.py` ne lit pas les déclarations (déplacements, textes sautés, retraits) : elles restent à l'outil du serveur. Un déplacement non déclaré est rejugé et signalé.
- Une case prévue ne porte que les formes que la table connaît. Son premier mot n'est jugé que pour une suppression.
- La recherche complète écarte les cases identiques sur tout ce que lit le planificateur. Ce raccourci est exact pour ces critères, mais sa conclusion ne vaut que pour les cases prévues actuelles.
- La garde sur les minuscules n'est vérifiée que pour ces deux versions de Node et de Python.
- Le format du registre peut encore bouger après la revue de code.
- Durée : à peu près dans les 90 minutes visées.
