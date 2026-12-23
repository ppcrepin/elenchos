<!-- Rapport de Game design (D-097 : la condition des fenêtres relue), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# D-097 : la condition des fenêtres relue (Game design)

*23 décembre 2026. Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` et je n'ai modifié aucun fichier. Je ne cite ni tension ni sujet. « A » et « B » sont les étiquettes de Contenu.*

## (1) Réponse

**Oui, ma condition doit se lire ainsi. Le déplacement passe. Garder les rangs ne protège aucun joueur.**

**J'avais mal posé ma condition.** Lue fenêtre par fenêtre, elle interdit d'avancer d'un jour n'importe quel texte d'une tension déséquilibrée. Un texte avancé d'un jour entre toujours dans une fenêtre et sort toujours d'une autre. Ce test mesure le décalage, pas une aggravation. L'erreur vient de ma rédaction, pas du calcul de Contenu.

**Ce que la règle d'équilibre protège pour le joueur.** Un joueur qui approuve tout ne doit pas voir son curseur pencher pour cette seule raison (règle 16). Le curseur additionne toutes ses réponses depuis son arrivée, entrée comprise (règles 14 et 17). La seule question qui compte est donc celle-ci : sur la période qu'un joueur a jouée, la tension penche-t-elle plus qu'avant ? Les fenêtres de 56 jours couvrent toutes ces périodes, avec celles qui partent du premier jour du lot. La pire de ces périodes, c'est le plus grand écart. C'est lui qui ne doit pas grandir.

**Exemple joué (joueurs fictifs).**
- Inès joue depuis le premier jour. Au jour 26, son historique sur A compte un texte de plus du sens majoritaire. Dès le jour 28, il est le même dans les deux ordres. Entre-temps, aucun écran ne lui montre de curseur : le portrait arrive avec une mise à jour plus tardive (D-097 point 5).
- Malik arrive le jour 27. Il s'en sort un peu moins bien sur A.
- Nora arrive le jour 28. Elle s'en sort un peu mieux sur B.

Le déplacement change d'un jour qui voit quoi. Il ne crée aucun cas pire qu'aujourd'hui.

**Pourquoi le déplacement vaut mieux que les rangs actuels.**
1. Le plus grand écart de chaque tension ne grandit pas : 2 pour A, 3 pour B (calcul de Contenu).
2. On gagne deux jours de textes avant le trou (D-097 point 3).
3. C'est le seul ordre où le lot peut revenir dans la règle. Aux rangs actuels, la case libre (le jour 26) ne peut recevoir ni A ni B. Avec le déplacement, la case 28 peut recevoir le sens qui manque à A. Un seul texte de ce sens y ramène A à 3 contre 4 sur le lot, ce que la règle admet. Garder les rangs fermerait cette issue sans rien gagner.

**Aux trois horizons.**
- 90 secondes : rien de visible, sauf un texte les jours 26 et 27 au lieu d'un trou.
- Une semaine : aucun titre ne bouge. Le seul qui lit le curseur, Le Pas de Côté, demande au moins dix arbitrages nets d'un même côté, ce qu'aucun joueur ne peut atteindre dans ce lot.
- Trois mois : à partir du jour 28, l'historique de tout joueur arrivé avant est le même dans les deux ordres. Si un texte du sens manquant entre en case 28, tout le lot respecte la règle.

**Précision ou modification ?** Ce n'est pas une simple précision. À la lettre, ma condition échoue sur deux fenêtres de A (lignes 1 et 3 du tableau de Contenu). Relue, elle passe. Le résultat s'inverse, donc le journal doit écrire « modifie ». Seule une entrée de l'équipe est touchée, aucune décision du porteur.

**Mots à inscrire au journal**, à la place de la dernière phrase de D-097 point 3 (« Contenu vérifie avec l'outil que l'écart ne grandit sur aucune fenêtre glissante avant de déplacer les textes. ») :

> **Modifie la dernière phrase de ce point** (arbitrage de l'équipe, encore à ratifier). Condition relue par Game design le 23 décembre : pour chaque tension, le plus grand écart de sens ne grandit pas, toutes fenêtres de 56 jours confondues, celles qui partent du premier jour du lot comprises. Lue fenêtre par fenêtre, la première rédaction interdisait tout décalage d'un texte d'une tension déséquilibrée, sans protéger aucun joueur. Contenu a vérifié à la main, puisque l'outil ne voit qu'une fenêtre tant que le lot fait moins de 56 textes : le plus grand écart de chacune des deux tensions reste le même et se décale d'un jour ; l'une l'atteint sur deux fenêtres de plus, l'autre sur deux de moins. Le déplacement passe. Cette lecture vaut pour un décalage d'un rang ; un déplacement plus grand repasse par Game design. Gain relevé par Contenu : avancée, la case 28 peut recevoir le sens qui manque à la tension déséquilibrée (point 1), ce que la case 26 ne pouvait pas. Aucun texte de ce sens n'est en stock ; les votes nouveaux arrivent à partir du 5 janvier.

Le journal ne donne volontairement pas les chiffres 2 et 3. Ils n'apportent rien au porteur et en disent un peu plus sur la répartition des sens, alors qu'il joue (règle 16).

## (2) Décisions antérieures touchées

- **D-097 point 3, dernière phrase** (arbitrage de l'équipe, à ratifier) : modifiée, avec les mots ci-dessus.
- Mon rapport précédent (`/home/user/elenchos/docs/etape-6/rapports/d097-game-design.md`, partie « Limite ») : ce rapport le remplace sur ce point. Mes conditions 1 et 2 restent valables, sous la réserve ci-dessous.
- **D-097 point 1** : il s'applique à la case 28, sans changement.
- **E9 (D-030) et D-064** : non touchés, la règle n'est relâchée nulle part. Aucune décision du porteur n'est touchée.

## (3) Limites et doutes

- **Un chiffre de Contenu ne colle pas, à éclaircir avant d'inscrire la phrase.** La ligne 3 compte, pour A, deux textes du sens manquant entre les jours 28 et 55. Cela contredit « aucun texte de ce sens n'est en stock ». Si ces deux textes existent, A est à égalité sur les 55 premiers jours, et l'écart de 2 contre 4 n'existe que sur le lot. Ma condition 1 (aucun nouveau texte du sens majoritaire) serait alors à relire. S'ils n'existent pas, la ligne 3 montre un écart qui rétrécit. Dans les deux cas, la réponse sur le déplacement ne change pas.
- Je n'ai pas refait le calcul : je n'ouvre pas le lot. Un second décompte par un relecteur qui y a accès serait prudent.
- Les lignes 3 et 4 dépendent de jours pas encore choisis. Il faut refaire le même test à chaque case pourvue. Quand l'outil verra plusieurs fenêtres, c'est ce test qu'il doit faire : le plus grand écart par tension, en comptant les fenêtres qui partent du premier jour du lot.
- Les seuils du portrait ont été réglés en simulation avec des sens alternés pour chaque tension (`regles.md`, partie simulation). Les chiffres de Contenu laissent penser que le vrai lot regroupe les sens : quatre d'un sens tôt, l'autre sens plus tard. La nouvelle simulation prévue par D-097 point 5 doit donc suivre l'ordre réel des textes.
- Si le sens manquant entre en case 28, A revient deux fois en trois jours. La règle l'admet. Il faudra voir si les joueurs le remarquent.
- À tester avec de vraies personnes, quand le portrait arrivera : un curseur qui penche un peu au départ est-il lu comme un jeu qui penche ?
