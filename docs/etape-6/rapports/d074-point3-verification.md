# Vérification : D-074 point 3 dans les outils de contrôle des textes

*Vérificateur, sur un modèle différent de la session principale, 22 décembre 2026, nuit. Lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Objet : commit e5868db et `rapports/d074-point3-outils.md`. Avant cette relecture, l'orchestrateur avait lancé tsc, le contrôle, le contrôle du lot (premier jour au 21 et au 22 décembre) et les 864 tests : tous passaient.*

**VERDICT : OK avec corrections mineures.** La règle codée est juste et ne peut pas faire refuser le lot actuel ; il manque trois tests de bord et une limite à écrire avant le candidat du jour 24.
**NOTE DE CLARTÉ : 7/10.** Le rapport se lit bien ; la ligne C25 de `FORMAT.md` porte trop d'idées dans une seule cellule.

Méthode : je n'ai pas de terminal, donc pas de `git show e5868db`. J'ai lu les fichiers dans l'arbre de travail, sans pouvoir vérifier qu'il correspond au commit. `construire.py` a été lu par recherche ciblée (lignes 1-33 et 224-266), pas par le diff. De `docs/decisions.md`, je n'ai lu que D-074 à D-077 ; je n'ai relu ni `projet.md` ni `vision.md`, donc les contrôles 3 et 4 ne sont pas faits. Je n'ai lancé aucun test.

**1. Exactitude du code** (`jeu/src/serveur/controles-textes.ts:846-886`)
- **Fenêtres** : `fenetres()` (l. 571) glisse d'un rang, et les textes d'entrée ne comptent qu'avec la première (l. 859). Les rangs 1 et 29 ne sont jamais ensemble. Correct.
- **Septième et huitième** : l'exception exige exactement 7, une commission non nulle et au moins une grande tension (l. 864). Huit et plus, sept sans grande tension et sept résolutions sans commission tombent tous en « bloquant » (l. 870), quelles que soient les clés.
- **Sans désignation** : un « à confirmer » non confirmé bloque (`estBloquant`, l. 125).
- **Fenêtres qui se recouvrent** : une désignation sert toutes les fenêtres qui contiennent le texte ; une fenêtre à sept sans texte désigné repropose ses possibles et bloque (l. 878-882). Correct.
- **Empreinte** : la clé porte les 8 premiers caractères de l'empreinte recalculée (l. 855, 1006-1009), pas du champ du fichier. Un texte changé perd sa clé.
- **Accord avec `construire.py`** (l. 21, 243-260) : même ensemble `{S, SR, SO, EP}`, mêmes fenêtres, mêmes conditions. Seul écart, sans effet : avec zéro texte du jour, Python compte l'entrée seule et TS ne compte rien.

**Limite réelle, non écrite.** La clé lie le texte, pas la composition des sept. Une fois T désigné, toute fenêtre future à sept qui contient T passe sans nouvelle attestation. Avec un lot qui s'allonge chaque jour (D-075), un texte ajouté plus tard, même d'une petite tension, peut devenir un nouveau septième en silence. Le rapport (§3, point 4) effleure le sujet, mais ne dit pas ce cas. Durcissement possible, à décider par Back-end avec Contenu : mettre dans la clé une empreinte des sept identifiants de la fenêtre.

**2. Tests** (`jeu/tests/socle/textes-sans-base.test.ts:379-512`)
Couverts : 6, 7, 8, sept petites tensions, résolutions, clé sans objet, texte modifié, deux fenêtres éloignées, recouvrement des fenêtres 1 et 2. Manquent :
- deux textes possibles dans la même fenêtre, un seul confirmé : le lot passe et l'autre n'est plus proposé ;
- un texte d'entrée désigné puis accepté (la l. 394 ne teste que la proposition) ;
- le bord glissant : sept textes du rang r au rang r+27 relevés, les mêmes avec le dernier au rang r+28 acceptés.

**3. Exécution par le serveur.** Oui : `jeu/src/serveur/textes.ts:50-53` rejoue les contrôles à l'import, au démarrage. Aucun risque pour le lot actuel : le changement ne fait que relâcher (sept était bloquant, il reste bloquant sans clé ; 6 et moins et 8 et plus sont inchangés). Un refus garderait de toute façon le lot précédent (`textes.ts:11`, 241-243). Le choix du texte du jour lit la base, pas ce module.

**4. `FORMAT.md`.** Fidèle au code, et la liste des quatre tensions n'y figure pas. Deux retouches, ci-dessous.

**Contrôles 2, 5 et 7.** D-074 point 3 modifie D-064, et c'est dit. Rien d'autre à signaler.
**Contrôle 8.** Circuit correct (Back-end et Contenu).

**CORRECTIONS PROPOSÉES**
1. `textes-sans-base.test.ts:480` : le titre promet plus que le code ne sait (il ignore quel texte est « le septième »). Remplacer par : `'désigner un texte d’une petite tension est sans effet ; sept textes sans aucune grande tension : bloquant'`.
2. `textes-sans-base.test.ts:477` : `ok === false` seul ne prouve pas la cause. Remplacer par :
   `const vc = controlerLot(change, avec([cleDe(v, t3)])); assert.equal(vc.ok, false); assert.ok(!vc.constats.some((x) => x.sorte === 'bloquant')); assert.ok(c25(vc).some((x) => x.texte === t3 && !x.confirme));`
3. Même bloc, après la l. 511 : ajouter les trois tests manquants du point 2.
4. `jeu/textes/FORMAT.md:241`, avant « Les résolutions sans commission » : ajouter « Une désignation suit le texte, pas les six autres : si la commission reçoit plus tard un autre texte dans une fenêtre qui compte encore le texte désigné, l'outil ne redemande rien. Contenu revérifie donc le cas à chaque texte ajouté à cette commission. »
5. `FORMAT.md:195` : après « (D-074, point 5 », ajouter « , arbitrage de l'équipe à ratifier ». Le code le dit déjà (l. 302).
6. `docs/etape-6/rapports/d074-point3-outils.md:47` : « Elle n'est écrite que dans le code et dans `construire.py` » est inexact. Les commentaires du test (l. 434 et 502) nomment aussi des grandes tensions. Écrire : « …dans le code, ses tests et `construire.py` ».
7. Même rapport, l. 39 : ajouter « et qu'aucun texte ajouté à cette commission ne profite d'une désignation ancienne ».

**CE QUI EST CORRECT, à ne pas retoucher**
- La logique de `controles-textes.ts:854-886` et la clé calculée à un seul endroit (`Collecteur.cle`).
- L'absence d'exception pour les résolutions sans commission (lecture stricte de « par commission », raisonnable).
- Le choix d'une clé plutôt que d'une règle seule : « le plafond bloque » ne se vérifie pas par programme.
- L'absence de la liste des tensions dans `FORMAT.md`.

**Décisions touchées** : aucune au-delà de D-074 point 3, qui modifie D-064.
**Doutes** : la liste `GRANDES_TENSIONS` reste déduite, à confirmer par Contenu et à ratifier (D-074 point 5).
