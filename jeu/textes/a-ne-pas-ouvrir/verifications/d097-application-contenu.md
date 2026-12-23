<!-- Rapport de Contenu (D-097 : avance d'un rang, non appliquée), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# D-097 appliqué : deux textes avancés d'un rang (Contenu)

**Rien n'est appliqué.** J'ai gardé le titre demandé pour le script de recopie, mais aucun fichier du dépôt n'a bougé. Deux raisons, chacune suffit :
1. **La condition de Game design n'est pas tenue à la lettre.** Sur deux fenêtres, l'écart de sens d'une tension passe de 1 à 2. Le brief dit dans ce cas de ne rien appliquer.
2. **Cet agent ne peut ni exécuter ni écrire.** Sa définition (`/home/user/elenchos/.claude/agents/contenu.md`) ne lui donne que Read, Grep, Glob, WebFetch et WebSearch. Je n'ai donc pu lancer ni l'outil, ni la construction, ni le serveur, ni `npm run -s controle`, ni mettre à jour `ETAT.md`.

## 1. Ce qui a bougé

Rien. J'ai vérifié à la lecture que le dépôt est toujours dans l'état d'avant :
- `jeu/textes/a-ne-pas-ouvrir/lot-test.json` a toujours 25 textes du jour ;
- les deux fiches prêtes sont toujours dans `source/en-attente/`, aux rangs 27 et 28 ;
- les deux cases qu'elles doivent remplir sont toujours dans `source/cases-prevues.json` ;
- `ETAT.md` n'a aucune entrée pour cette tâche.

## 2. Contrôles

Aucun n'a été lancé : ni la construction, ni le serveur avec le premier jour au 22 puis au 21 décembre, ni `npm run -s controle`. Les seuls résultats qui existent sont ceux de l'essai sur copie du 23 décembre (`/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-22/essai-avance/`).

## 3. Les fenêtres glissantes, calculées à la main

J'ai lu le lot du dépôt (`lot-test.json`) et la table de l'essai (`…/contenu-22/essai-avance/table.json`). Pour ne lier aucune tension à un jour, j'appelle :
- « texte 1 » celui prévu au jour 27 et avancé au 26, et « A » sa tension ;
- « texte 2 » celui prévu au jour 28 et avancé au 27, et « B » sa tension.

La correspondance se lit dans les deux fiches de `source/en-attente/`.

**L'outil ne voit aucune différence.** C23 compte des fenêtres de 56 textes du jour, ou le lot entier s'il est plus court. Le lot aurait 27 textes du jour et la table en a 55. Chacun n'a donc qu'une fenêtre, avec les mêmes textes avant et après le déplacement. Le « 0 bloquant » de l'essai ne répond pas à la question de Game design.

**Ce qui change vraiment.** Avancer un texte d'un jour ne change que les fenêtres dont le bord tombe entre ses deux places. Il y en a quatre. Les chiffres se lisent « textes de sens 0 – textes de sens 1 », rangs actuels puis rangs avancés :

| Fenêtre de 56 jours | Tension A | Tension B |
|---|---|---|
| Finit au jour 26 (ce que le joueur a vu) | 2–3 → 2–4 : **plus grand** | 4–1, inchangé |
| Finit au jour 27 | 2–4, inchangé | 4–1 → 4–2 : plus petit |
| Jours 27 à 82 | 2–1 → 2–0 : **plus grand** (sur la partie connue, jours 27 à 55) | inchangé |
| Jours 28 à 83 | 2–0, inchangé | 0–3 → 0–2 : plus petit (partie connue) |

- **La première ligne est certaine.** Aux rangs actuels, la case du jour 26 est entre un jour de tension B (jour 25) et un jour de tension A (jour 27). D-097 point 1 interdit la même tension deux jours de suite : le texte qui la remplira ne portera ni A ni B.
- **Les lignes 3 et 4 sont incertaines.** Elles dépendent de l'ordre des jours 29 à 55, que l'outil d'ordonnancement change à chaque calcul, et de textes après le jour 55 qui ne sont pas encore choisis.

**Bilan.**
- Le plus grand écart de chaque tension ne grandit pas : il reste de 2 pour A et de 3 pour B.
- Tout se décale d'un jour. A atteint son plus grand écart sur deux fenêtres de plus, B quitte le sien sur deux fenêtres de moins.
- La condition écrite (« aucune fenêtre ») n'est donc pas tenue.

**Un point en faveur du déplacement, que le rapport de Game design ne pouvait pas voir.**
- Aux rangs actuels, la case à pourvoir (jour 26) ne peut recevoir aucune des deux tensions déséquilibrées.
- Avancée, la case devient le jour 28, voisin du seul jour 27 (tension B). Elle peut alors recevoir le sens qui manque à A, la première priorité de D-097 point 1.
- Si un tel texte arrive (aucun dans le stock aujourd'hui ; les votes nouveaux arrivent à partir du 5 janvier), l'écart de A se referme au jour 28. Aux rangs actuels, il se refermerait au jour 29 au plus tôt. Dans les deux cas, l'écart à 2 dure deux jours sur les fenêtres qui finissent un jour donné.

**Pour avancer, trois voies :**
1. **(Recommandé) Faire relire la condition par Game design** : « le plus grand écart de chaque tension ne grandit sur aucune fenêtre ». Avec cette lecture, le déplacement passe. Il est ensuite appliqué par l'orchestrateur ou par un agent qui peut exécuter et écrire, avec le script d'essai, et les fenêtres sont recalculées par un script. Raison : Game design a écrit sa condition sans voir le lot (sa propre limite) ; l'effet est un décalage d'un jour, pas un écart plus grand, et seule la case avancée peut recevoir le sens qui manque.
2. **Garder les rangs actuels.** Aucune fenêtre n'empire. En contrepartie : deux jours de textes en moins avant le trou, une case 26 qui ne peut aider aucune des deux tensions déséquilibrées, et les deux textes bloqués hors du lot tant qu'elle est vide (les rangs doivent se suivre).
3. **Appliquer sans nouvelle lecture.** Ce serait contraire à la dernière phrase de D-097 point 3. À écarter.

Ce que devra faire celui qui applique, une fois la lecture tranchée :
- `contenu-22-scripts/essai_avance.py` sur le dépôt, qui ajoute aussi la commission manquante à la table des commissions de la source ;
- puis `planifier.py`, puis `construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22` (0 bloquant attendu) ;
- le serveur avec le premier jour au 22 puis au 21 décembre ;
- les six clés déjà listées au journal de Contenu (23 décembre, second tour, partie 3), avec les empreintes que donne l'outil au moment de l'entrée ;
- `npm run -s controle`, sortie dans un fichier ;
- enfin, l'entrée dans `ETAT.md`.

## Décisions antérieures touchées

Aucune n'est modifiée. D-097 point 3 n'est pas exécuté, puisque la condition posée par sa dernière phrase n'est pas tenue à la lettre. Dans le dépôt, le jour 26 reste la case à pourvoir : D-081 point 3 et la liste de jours de D-082 point 1 y gardent leur lettre. Si Game design retient la lecture « plus grand écart », ce sera une précision de D-097 point 3, arbitrée par l'équipe, à inscrire au journal et à ratifier avec le reste.

## Limites et doutes

- **Calcul fait à la main, pas par l'outil.** Il est à refaire par un script avant tout déplacement : pour chaque tension, les deux rangements, chaque fenêtre de 56 jours qui finit aux jours 1 à 83, et les fenêtres complètes.
- **La fenêtre qui finit au jour 26 n'est pas une fenêtre au sens de C23**, qui demande 56 textes. Je l'ai comptée parce que le brief dit « aucune fenêtre glissante » et qu'elle montre ce que le joueur a vu. Si Game design ne compte que les fenêtres complètes, il reste la fenêtre des jours 27 à 82, qui dépend de jours encore inconnus.
- **Angle mort de l'outil.** Tant que le lot fait moins de 56 textes du jour et la table 55, C23 ne voit aucun effet de bord, ni pour ce déplacement ni pour un autre. Je le signale sans rien proposer sur l'outil.
- **Avec de vraies personnes**, rien n'a été mesuré : on ne sait pas si un joueur sent un écart de 2 contre 4 sur une tension pendant quelques jours. C'est une règle de fabrication, pas un effet constaté. Je ne recommande pas de le tester avant la sortie.
