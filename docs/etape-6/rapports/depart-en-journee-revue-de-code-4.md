<!-- Revue de code de la construction C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : la revue de code

**Verdict : OK avec corrections.** C tient un jour ordinaire, mais un défaut bloque la mise en ligne : sans aucune place écrite, une manche déjà ouverte perd ses visages.

Revue faite à la lecture seule : rien n'a été lancé. Le constat B1 est établi par la trace du code, pas par un test exécuté. Racine des chemins : `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/`.

## Réponses aux six questions

1. **C fait-elle ce que dit le point 9 ?** Oui, un jour ordinaire.
   - Pendant le délai, lecture et geste n'écrivent rien (`placesDeLaJournee` rend une liste vide, `src/serveur/routes/deviner.ts:399`).
   - L'ouverture fixe ce qu'elle montre dans la même transaction (`deviner.ts:970-973`).
   - Après, un seul calcul, puis seulement des ajouts.
   - Une manche ouverte est fermée aux proches sans place (`src/regles/cartes.ts:286-289`).
   - La frontière est juste : comparaison stricte, donc 18:00:20.999 est dans le délai et 18:00:21.000 dehors (`deviner.ts:375-377`). L'heure jugée est celle de l'arrivée de la demande.
   - Deux exceptions : B1 et C1.
2. **D-011 pendant le délai ?** Tenu. Le serveur ne voit que les réponses enregistrées, et l'ouverture fixe les visages sans regarder qui a répondu. Hors délai, B1 casse le but de D-011.
3. **L'entrée `ouvertes` ?** Sans manche ouverte, ou sans l'entrée, le résultat est celui d'avant : la fonction se réduit à l'ancienne. Le portrait n'est pas touché. Avec une manche ouverte et un joueur sans aucune place, le résultat n'est plus celui d'avant : c'est B1.
4. **Le rejugement en seconde transaction ?** Juste.
   - Pas de double rejugement : les deux branches s'excluent (`src/serveur/routes/repondre.ts:332-339`), et rejuger deux fois ne change rien.
   - Deux rejugements en même temps se suivent, par le verrou des manches pris dans un ordre fixe (`deviner.ts:607-612`).
   - Pas de course avec le ménage : il passe vers 4h, sur un autre jour.
   - S'il échoue : la réponse reste, le verdict faux aussi, sans reprise. Voir C3 et M1.
5. **Les tests peuvent-ils échouer ?** Oui. Le relevé des 14 versions faussées montre un échec pour chacune (`(scratchpad) backend-d187-mutations-c.txt`). Ce qui manque est en C4.
6. **Défaut nouveau, course, coût ?** B1, C1, C2.

## Bloquant

**B1. Sans aucune place écrite, une manche déjà ouverte perd tous ses visages qui ne sont pas auteurs d'une carte.**

- **Où :** `src/regles/cartes.ts:286-289`, `src/serveur/routes/deviner.ts:346, 380-382, 401`.
- **Quand :**
  - le jour de la mise en ligne, pour tout joueur qui a ouvert une manche avant ;
  - après deux refus de la base (le repli de `placer`, `deviner.ts:462-473`).
- **Trace :** « Amis » = Marie, Hugo, Léa ; Léa n'a pas répondu. La manche est ouverte : carte de Hugo, visages Hugo et Léa. Marie n'a aucune place.
  - Au premier calcul, « Amis » est ouverte, donc fermée à Hugo et à Léa, qui sont sans place.
  - Hugo y revient par le garde-fou des cartes écrites (`ceQuiEstEcrit`). Léa, non.
  - Places écrites : Hugo dans « Amis », Léa « nulle part ».
  - La manche ne propose plus que Hugo.
- **Effets :**
  - un visage sort d'une manche ouverte sans départ, ce que D-187 interdit ;
  - les visages proposés sont exactement les auteurs des cartes, ce qui montre qui n'a pas de carte (but de D-011, D-065 point 1) ;
  - poser Léa, encore à l'écran, est refusé par `visage_non_propose` (`src/regles/manche.ts:62`).
- **Régression de C :** sur `2897567e`, le même cas donnait Léa dans « Amis ».
- **Pourquoi les tests passent :** les deux tests qui couvrent ces cas (`tests/socle/places-du-jour.test.ts:404-420` et `462-478`) ont un décor où tous les visages d'« Amis » sont des auteurs.
- **Correction proposée :** l'entrée `ouvertes` n'agit que si le joueur a déjà au moins une place ce jour-là. Un jour ordinaire, une ouverture écrit toujours au moins la place de ses auteurs, dans la même transaction : la condition ne vise donc que ces deux cas, qui retrouvent le comportement de `2897567e`.
- **Test à ajouter :** le test de la ligne 404 avec `sansReponse: ['Lea']`. Attendu : Léa placée dans « Amis », visages Hugo et Léa.
- **Texte à corriger :** `DECISIONS-TECHNIQUES.md` dit qu'après deux refus les demandes sont « servies comme avant D-187 ». Ce n'est plus vrai tant que B1 n'est pas corrigé.

## À corriger

**C1. Course entre une ouverture arrivée pendant le délai et un calcul arrivé après, pour le même joueur.**

- **Où :** `deviner.ts:967-973` et `placer`, `deviner.ts:462-473`.
- **Scénario :** deux appareils. L'ouverture arrive à 18:00:20 et attend une connexion. Une lecture arrive à 18:00:22. Une réponse s'enregistre entre leurs deux lectures de la journée.
- **Cause :** les deux calculs partent de données différentes, et l'écriture ne remplace pas une ligne déjà là (`ON CONFLICT DO NOTHING`). La lecture d'Aujourd'hui ne prend pas le verrou du cercle.
- **Effet :** la place gardée peut contredire ce que la manche vient de montrer. Un visage sort de la manche ouverte, ou y entre.
- **Fréquence :** rare, mais c'est exactement l'instant que C veut protéger.
- **Correction proposée :** un verrou consultatif par joueur et par jour, pris dans `placer` avant la lecture. Dans l'ouverture, il vient après le verrou du cercle ; aucun chemin ne les prend dans l'ordre inverse, à ma lecture.
- Avant C, la course était sans effet : chaque demande calculait tout, et l'ouverture relisait les places écrites.

**C2. Coût au pic : une transaction pour rien à chaque lecture d'Aujourd'hui pendant les 21 s.**

- **Où :** `src/serveur/routes/aujourdhui.ts`, vers 118-121, et `deviner.ts:830-832`.
- **Ce qui se passe :** la transaction d'écriture d'avant-lecture prend une des 4 connexions, lit toute la journée (6 à 7 requêtes), puis n'écrit rien. L'éveil ne se fige qu'à 18h11.
- **Ordre de grandeur :** deux prises de connexion par lecture au lieu d'une, pendant les secondes les plus chargées. Cela allonge les attentes que le délai veut couvrir.
- **Correction proposée :** ne pas ouvrir cette transaction quand la demande tombe dans le délai. C'est un test d'heure, sans base.
- **De même :** l'ouverture pendant le délai relit la journée une fois de trop. Le résultat de `placer` est jeté (`deviner.ts:972`).

**C3. Le rejugement manqué ne se distingue pas au journal et ne se reprend pas.**

- **Où :** `repondre.ts:352-360`.
- **Ce qui se passe :** la ligne écrite est `{evenement:'erreur', route, erreur}`, sans `detail`, pour une demande qui répond 200. Le `catch` avale toute erreur, y compris une faute de code.
- **Effet :** le verdict faux reste jusqu'à la révélation, soit un point de la semaine. Seule une autre réponse en retard dans le même cercle le réparerait.
- **Correction proposée :** un `detail` propre, par exemple « rejugement manque », une ligne dans `DECISIONS-TECHNIQUES.md`, et une seconde tentative.

**C4. Tests manquants.**

- B1 : un visage non auteur, pour le jour de la mise en ligne et pour le double refus.
- La frontière par la route d'ouverture : à 18:00:20.999 l'ouverture ne fixe que ce qu'elle montre, à 18:00:21 elle fixe tout. Seule la lecture est testée.
- Un geste pendant le délai n'écrit aucune place. Le test du jumeau fait ce geste à 18:00:03 sans vérifier les places.
- Le rejugement qui échoue : la demande aboutit, la ligne au journal.
- Le rejugement d'une manche déjà validée, par la voie « reçue avant 18h ».
- D-011 en propriété sur les 400 mondes : pour chaque proche du délai, même plan des manches ouvertes que s'il n'avait pas répondu. Le test 6 ne couvre qu'un décor.
- C1 : deux transactions tenues, comme dans `quitter.test.ts`.

## Mineur

**M1. Fenêtre résiduelle du rejugement.**
- **Où :** `repondre.ts:337`.
- La présence de manches ouvertes est lue dans la première transaction. Une manche ouverte puis jouée entre cette lecture et la validation de la transaction échappe au rejugement.
- Il faut une ouverture et un geste en quelques dizaines de millisecondes : hors de portée d'une main, possible sur une base lente.
- Plus sûr : faire cette lecture dans la seconde transaction, ouverte dès qu'une réponse reçue avant 18h finit après.

**M2. Le test des 400 mondes rejoue un modèle, pas le serveur.**
- **Où :** `tests/regles/delai-au-hasard.ts`.
- Il ne contient ni `ceQuiEstEcrit`, ni départ, ni joueur sans place avec une manche ouverte.
- Ses trois premiers invariants passent aussi pour « sans délai » : ils ne distinguent pas C.
- Le quatrième est presque vrai par construction dans ce modèle.
- Il attrape bien deux versions faussées du moteur. L'en-tête devrait dire cette portée.

**M3. La seconde transaction du rejugement reprend une connexion au pic.**
- **Où :** `repondre.ts:355`.
- Jusqu'à 10 s d'attente de plus, avant la réponse à un joueur dont l'interface abandonne à 15 s.
- Le volume est faible : seules les réponses finies après l'ouverture d'une manche.

**M4. La marge de 1 s pour l'écriture.**
- **Où :** `deviner.ts:365-372`.
- La réponse n'est visible qu'à la validation de sa transaction, qui contient aussi toute la lecture d'Aujourd'hui (`repondre.ts:348`).
- Sous charge, 1 s est mince. Le reste ouvert « enregistrement plus long » est déjà nommé ; le commentaire devrait dire que la seconde couvre aussi cette lecture.

**M5. La seconde transaction est datée de 18:00:00.000 pile.**
- **Où :** `repondre.ts:355`.
- Elle repose sur une borne incluse dans les règles de la base. Un seul test le tient, dans les deux modes.
- À dire dans le commentaire, pour qu'un changement de borne en base ne la casse pas en silence.

## Décisions antérieures touchées

- **D-187 point 9.** Construit selon C. La lettre dit que seuls les proches sans réponse enregistrée attendent ; le code fait attendre tous les proches. Le point 9 l'autorise (« Back-end en juge »), mais la règle 3 devra le dire.
- **D-187, « rien n'apparaît ni ne sort d'une manche ouverte ».** Tenu un jour ordinaire. Rompu par B1, et par C1 dans sa course.
- **D-187 point 7.** Il n'annonce qu'un départ mal tenu le jour de la mise en ligne. Avec B1, des visages sortent sans aucun départ : ce n'est pas couvert.
- **D-011 et D-065 point 1.** Tenus pendant le délai. Leur but est atteint par B1 : les visages proposés se réduisent aux auteurs.
- **D-024 et règle 11.** Mieux tenues par le rejugement. Restent M1 et C3.
- **D-043.** Tenu : aucun calcul à heure fixe, tout se fait à la demande.
- **Règle 6.** Inchangée.

## Limites

- Je n'ai rien exécuté. B1 et C1 viennent de la lecture ; le test proposé en B1 tranche en quelques minutes.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier : seulement D-187 points 7 à 9, D-011 et D-065.
- Non vérifié : les règles de la base sur l'heure (migration 0002), `compterReponse` et ses verrous éventuels, le code de la révélation. La révélation compte les visages proposés (`src/regles/revelation.ts:100-101`) ; si elle les recalcule, B1 fausse aussi ce chiffre le jour de la mise en ligne.
- L'ordre des verrous proposé en C1 est à vérifier sur les chemins de départ.
- Les fréquences réelles restent inconnues : réponses encore en vol à 18h, joueurs sur deux appareils. Seule une mesure au journal, sobre et sans personne, sur de vrais soirs les donnera.
- Le chemin de l'interface à 18:00:01 n'est testé qu'au niveau des routes. Un passage en navigateur par Front-end reste dû.
