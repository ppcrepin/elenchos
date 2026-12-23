<!-- Rapport de Cohérence (l'entrée D-097), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : l'entrée D-097

## (1) Réponse au brief

**VERDICT : Compatible avec réserves.** Aucune ligne rouge touchée. Aucune décision du porteur relâchée en l'état. Six corrections de rédaction, dont deux à faire avant d'appliquer le point 3 (constats 1 et 2).

Sources relues pour cette passe courte : en-tête du journal, D-062 point 5, D-064, D-074, D-080 à D-083, D-097 (`/home/user/elenchos/docs/decisions.md`), E9 dans `/home/user/elenchos/docs/etape-6/regles.md` (règle 16), et les deux rapports de Game design. Le rapport de Contenu et le dossier caché n'ont pas été ouverts : ce que l'entrée en dit est pris tel quel. `docs/projet.md` et `docs/vision.md` n'ont pas été relus en entier (voir Limites).

### Constats numérotés

**1. L'exception du point 3 ne contredit pas la règle du point 1, mais il lui manque sa limite. (Contradictions internes ; à corriger avant application)**
- Livrable : « Exclu : créer un déséquilibre de sens » (point 1) ; « l'un de ces deux textes […] laisse une tension à deux textes d'un sens pour quatre de l'autre. Il est gardé » (point 3).
- Sources : E9 (`regles.md`, règle 16) : « Sur 8 semaines, pour chaque tension, autant de textes où "favorable" sert une valeur que l'autre, à un texte près quand leur nombre est impair ». D-064 et `regles.md` : seule la tradition est relâchée, « les sept autres tensions gardent E9 ». Rapport jour 26 : relâcher E9 sur une deuxième tension « relève du porteur ».
- Lecture : pas de contradiction de forme. La règle du point 1 pourvoit des cases vides ; le texte gardé était déjà au lot, à un rang près, avant elle. L'avancer d'un rang ne crée pas l'écart. E9 n'est pas enfreint aujourd'hui : il se mesure sur 56 jours, et un texte du sens manquant ramène à 3 pour 4, dans la tolérance « à un près » (qui est elle-même « proposée », pas validée).
- Ce qui manque : la règle du point 1 dit aussi « la première tension qui a un texte propre l'emporte », donc elle peut passer outre faute de stock. Elle ne garantit pas le texte qu'E9 exige. L'entrée ne dit pas ce qui se passe s'il n'existe pas, ni si cette tension est l'une de celles où Contenu n'a rien trouvé (point 2). Si c'est le cas, la relâche d'E9 est prévisible, et elle revient au porteur.
- Forme requise : ni question au porteur maintenant (D-062 point 5 : aucune décision validée n'est encore touchée), ni autre forme d'entrée. Une phrase à ajouter, et une ligne de Game design (constat 2).
- Correction exacte, à la fin du point 3 : « E9 (D-030) n'est pas relâché sur cette tension : D-064 ne le relâche que pour la tradition. Si aucun texte du sens manquant n'est au lot avant la fin de la fenêtre de 56 jours, l'équipe ne tranche pas : la question va au porteur, sans nommer la tension. » Et dire en une demi-phrase si un tel texte a déjà été cherché.

**2. L'exception n'est attribuée à personne. (Hors sources : hypothèse raisonnable, mais à attribuer)**
- Livrable : « Exception nommée à la règle du point 1 ».
- Source : la règle est de Game design, et son rapport dit : « J'ignore […] le partage des sens ». Il n'a pas vu ce cas. Il prévoit bien d'« avancer les textes prêts » (son point 2), mais seulement quand un texte neuf existe et que le voisinage bloque.
- `CLAUDE.md` : une synthèse attribue chaque position.
- Correction exacte : « Exception nommée par [Contenu / l'orchestrateur], que Game design n'a pas vue : son rapport ignorait le partage des sens. » Recommandé : une ligne de Game design avant que les textes bougent dans le dépôt. L'essai n'est fait que sur une copie, donc cela ne retarde rien.

**3. D-082 point 1 est une décision du porteur ; la modification est nommée mais pas dite. (Décisions modifiées : signalée, incomplète)**
- Livrable : « Modifie […] D-082 point 1 (les textes neufs qui partiront dans une version suivante) ».
- Source : D-082 point 1 : « les textes neufs des jours 21, 23 et 26 partiront dans une version suivante, avec un nouvel "allez-y" ». En-tête du journal : une entrée d'équipe ne remplace pas l'entrée du porteur qu'elle cite tant qu'il ne l'a pas ratifiée.
- Correction exacte : « **Précise D-082 point 1**, pour sa seule liste de jours, qui découlait de D-081 point 3 : le texte neuf attendu est désormais celui du jour 28, et non du jour 26. Le nouvel "allez-y" écrit du porteur reste exigé pour toute version qui porte ces textes ou ce nouvel ordre. »

**4. Deux décisions touchées ne portent pas le mot. (Décisions modifiées : non signalées comme telles)**
- D-074 point 5 : l'entrée écrit « Conséquence […] la cible n'est pas tenue ». Le rapport de Game design la classe parmi les décisions touchées (« ne change que des entrées d'équipe : D-081 point 3 et la cible de D-074 point 5 »). Correction : ajouter « **Touche D-074 point 5** (arbitrage de l'équipe, encore à ratifier) ».
- D-081 points 2 et 5 : le point 4 ajoute une deuxième tension à la question de D-081 point 5 ; le point 5 ajoute un cas d'application de la clause de recalage à ceux de D-081 point 2 (« si la tension restait absente au-delà, ou avec sept tensions »). Correction : « **Étend D-081 point 5** » au point 4 et « **étend D-081 point 2** » au point 5. Le fond est fidèle à D-052 et au rapport.

**5. Règle 16 : l'entrée ne dit rien, mais elle pointe vers un rapport non protégé. (Statuts / règle 16)**
- L'entrée ne nomme aucune tension et n'en lie aucune à un jour. Fidèle à D-081 point 3. L'indice « deux pour quatre » aux jours 26 ou 27 est sans nom : acceptable.
- En revanche, `/home/user/elenchos/docs/etape-6/rapports/jour-26-game-design.md`, cité en source, nomme les tensions et les lie au jour 26. Il n'est pas dans le dossier caché et n'a qu'un commentaire invisible en tête. Le rapport du 22 décembre porte, lui : « **Porteur : ne lisez pas ce rapport ; il dit quelles tensions iront à quels jours, que la règle 16 vous cache avant de répondre.** »
- Correction exacte : ajouter cette même ligne en tête du rapport du jour 26, et dans l'entrée, après la référence : « (le porteur ne l'ouvre pas) ».
- Point de vigilance pour le message au porteur, pas pour l'entrée : le QCM du point 4 nommera la tension presque absente, comme D-081 point 5 nomme la tradition. La question de la case (point 2) doit rester sans nom, y compris dans ce même message.

**6. Trois précisions de fait. (Statuts inexacts, mineurs)**
- Livrable : « présentés avec D-074 point 5 et D-081, d'ici le 31 décembre (D-083) ». Source : D-083 ne fixe le 31 décembre que pour D-073, D-074 point 5 et D-080 ; pour D-081, il dit « un second message envoyé le même jour ». Correction : « avec D-074 point 5 (d'ici le 31 décembre, D-083) et avec D-081, encore à ratifier ».
- Livrable : titre « Les cases à pourvoir », point 2 « la case à pourvoir ». D-081 point 3 en compte trois (jours 21, 23, 26). L'entrée ne dit pas que les jours 21 et 23 sont pourvus ; « 30 textes et aucun bloquant » le laisse seulement entendre. Correction : une demi-phrase, « les jours 21 et 23 sont pourvus » (si c'est le cas).
- Livrable : « posée au plus tard le 3 janvier ». D-081 point 3 : « Si un remplaçant n'est pas prêt le 3 janvier, elle pose la question ». Glissement léger, repris du rapport de Game design. Compatible ; à laisser.

### Rubriques sans constat

- **Lignes rouges (§9)** : aucune touchée. L'entrée ne change ni écran ni règle visible du joueur.
- **Statuts** : « Arbitré par l'équipe […], à ratifier par le porteur, renversable » est la forme exacte. « D-074 point 5, encore à ratifier » : exact. « Hypothèse de Game design, non vérifiée : le seuil de 8 tient » : exact, mot pour mot. Le seuil de 8 (règle 17, D-052) n'est pas modifié.
- **Règle du journal** : compatible. L'entrée s'applique au test, cite ce qu'elle change, et prévoit sa présentation. Elle renvoie au porteur ce qui lui revient (l'avenir de la tension, la case sans texte), comme le demande D-062 point 5. Seule réserve : le constat 3.
- **D-074 point 3** : respecté (septième texte de commission exclu hors de son cas). **D-064** : non étendu, sous réserve du constat 1.
- **Vocabulaire** : « raisons recevables » pour ce que D-034 et le rapport appellent « raison attendue ». Le mot « raison » est d'usage dans `regles.md` ; à laisser, ou aligner sur « raison attendue de chaque côté ». « Presque absente » pour la tradition, qui a zéro texte au lot : repris du rapport, à laisser.
- **Hors sources, hypothèses raisonnables** : « plus de cent votes lus », « les votes nouveaux n'arrivent pas avant le 5 janvier », les résultats de l'essai sur copie. Présentés comme la lecture de Contenu. Non vérifiables par moi.

## (2) Décisions antérieures touchées

Par l'entrée : D-081 point 3 (nommé, deux fois), D-082 point 1 (nommé, à préciser), D-074 point 5 (dit, sans le mot), D-081 points 2 et 5 (étendus, sans le mot). Non touchées : E9 (D-030), D-064, D-074 point 3, D-052 (seuil de 8), sous la condition du constat 1. Par ce rapport : aucune.

## (3) Limites et doutes

- Passe courte : je n'ai pas relu `docs/projet.md` ni `docs/vision.md` en entier, ni le journal avant D-062. Le §9 est passé de mémoire du rôle, sur une entrée qui ne touche aucun écran.
- Je ne sais pas quelle tension porte l'écart « deux pour quatre », ni si un texte du sens manquant existe. Le constat 1 en dépend entièrement. Seul Contenu peut le dire.
- Je n'ai pas vérifié les comptes (30 textes, dates du trou) : ils viennent du dossier caché.
- Rien ici ne demande un test avec de vraies personnes. Ce que Game design note reste vrai : qu'un curseur presque immobile se lise comme une panne est à observer quand le portrait arrivera.

Fichiers concernés : `/home/user/elenchos/docs/decisions.md` (entrée D-097, lignes 876 à 884) ; `/home/user/elenchos/docs/etape-6/rapports/jour-26-game-design.md` (avertissement à ajouter en tête) ; `/home/user/elenchos/docs/etape-6/rapports/tension-t-game-design.md` ; `/home/user/elenchos/docs/etape-6/regles.md` (règle 16, lignes 294 à 298). Aucun fichier modifié.
