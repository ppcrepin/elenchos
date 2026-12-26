<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes, le registre d'entrée : corrections après la seconde revue, le rapport de l'auteur

## En bref
Les onze points de la seconde revue sont appliqués, en six commits locaux après `5770f29b`, sur la branche `textes-formes-a-l-entree` (worktree `.claude/worktrees/agent-ad2b82bed56b78c07`). Rien n'est poussé ni fusionné.
- Aucun verdict des 63 cas communs existants ne change.
- Il y a 7 nouveaux cas, soit 70 en tout.
- Les deux sondes de D3 et D4, acceptées avant, sont maintenant refusées.
- Migration : non (aucun changement sous `src/base`, `src/regles` ni dans `portrait.ts`).

## Les commits
| Commit | Points | Ce qui change |
|---|---|---|
| `1d537056` | D8 | `lancer` et le test 14 passent un instant fixe, la veille du premier jour. |
| `322b90a0` | D5, D6, D9 | Date refusée si elle est invalide ; premier jour gardé au registre ; commentaires corrigés. |
| `7a60ef93` | D7 | L'import refuse un registre en retard. |
| `8ccba4cb` | D3, D4 | Plus de saut de deux rangs ; le second décalage après un retrait doit suivre une chaîne. |
| `9c7b5d96` | D1, D2 | Un rang placé le reste ; les déclarations figurent dans les cas communs. |
| `2ceb7efd` | D10 | En-têtes des deux outils. |

Les tests de D11 sont répartis dans ces commits.

## Ce qui est fait, point par point

**D8.** Vérifié avec une horloge décalée : les 479 tests sans base passent à 2027-02-18 17h10 UTC, au 2027-06-01 et au 2031-01-01.

**D5.** `--premier-jour` doit être une date valide « AAAA-MM-JJ ».
- Sont refusées : « 15-02-2027 », « 2027-02-30 », « 2027-2-15 », une date avec une heure, et l'option sans valeur.
- L'outil échoue alors tout de suite, sans rien contrôler ni inscrire.
- `lireEntrees` refuse aussi un `premierJour` invalide ou absent.

**D6.**
- Le registre porte une clé de plus, `premierJour`, obligatoire. Le format reste `elenchos-entrees/1`, puisqu'aucun registre n'existe encore.
- Toute inscription demande `--premier-jour`, le socle compris.
- Un autre premier jour que celui du registre donne un bloquant C21, « premier jour différent du registre ». C'est un motif de plus dans `MOTIFS`, et il joue dans l'outil comme à l'import.
- L'outil écrit une ligne en nombres seulement : « Servis : N textes tenus pour servis, jusqu'au rang R, et S textes sautés… ».

**D7.**
- Un motif de plus : « registre des entrées en retard ».
- L'import refuse un lot `final`, hors exemple, dès qu'un texte du jour n'a pas sa ligne au registre, ou que sa ligne a un autre rang ou une autre clé. Le jeu garde alors le lot précédent.
- La fonction `textesEnRetard` est commune à l'import et à la garde de l'outil.
- Tests sans base : retard par le rang et par la clé. Test avec base : les trois cas, plus un autre premier jour au registre.

**D3.** Un décalage doit être à un rang de sa ligne, en plus d'être à un rang au plus de son rang d'entrée. La sonde est refusée : ligne au rang 4, rang d'entrée 5, texte déclaré au rang 6. Game design doit relire ce point après coup.

**D4.** `--apres-retrait` ne passe que si deux conditions sont réunies :
- la case retirée est au nouveau rang du texte, ou devant lui ;
- chaque rang entre les deux, la case comprise, est tenu par un décalage déclaré dans le même sens.

Une case reprise par une réserve, loin du texte, est refusée. Une vraie chaîne passe.

**D1.** La borne des fenêtres complètes compte maintenant deux sortes de rangs en plus :
- ceux qui avaient une ligne au registre et portent encore un texte du jour, même si ce texte est rejugé dans la passe ; il n'y compte pas, comme un jour sauté ;
- ceux que `declarer` retire avec `--retraits` et qu'un texte reprend dans la même passe. Ils sont gardés dans `rangsRetires`, en mémoire seulement, jamais écrits.

Écart avec la ligne proposée par la revue : je prends les rangs des lignes qui portent encore un texte du jour, plutôt que les lignes dont le texte est encore du jour. Ma règle couvre un peu plus de cas. La seule différence est une ligne orpheline, qui est déjà bloquante (« entrée sans texte »).

**D2.** Un cas avec déclarations porte deux clés de plus :
- `declarations` : le registre d'avant, `avant`, et les quatre listes `deplacements`, `apresRetrait`, `sautes` et `retraits` ;
- `attendu.declarations` : `refus`, `stricte` et `rangsRetires`.

`entrees` reste le registre qui sort de la déclaration. Les fichiers déjà lus par Contenu restent donc compatibles. Le test 15 rejoue les deux chemins : la déclaration rejouée, puis `entrees` avec `rangsRetires`. Treize cas portent la clé.

**D9 et D10.** Les blocs de commentaire sont fusionnés et l'exemple de `lireEntrees` est à jour. L'en-tête de `controle.ts` cite `--retraits`, `--apres-retrait` et `--phrase-attendue`.

## Les nouveaux cas communs
Fichier : `jeu/tests/socle/c21-cas-communs.json`. Le lot de base passe à 40 jours ; ses 36 premiers textes sont inchangés.

| Cas | Verdict |
|---|---|
| `complete-rang-place-seul` | T38 bloqué à la fenêtre 13 |
| `complete-rang-place-rejuge` (la sonde de D1) | T38 bloqué à la fenêtre 13 |
| `complete-rang-place-retire` | T38 bloqué à la fenêtre 13 |
| `complete-deux-du-milieu-seul` | T18 bloqué à la fenêtre 7 |
| `complete-deux-du-milieu` | T18 bloqué à la fenêtre 7 |
| `complete-milieu-et-groupe-de-fin` | passe |
| `complete-groupe-rejet-de-procedure` | passe |

Chaque lecture contraire change au moins un cas, vérifié sur des copies jetables du code :
- l'ancienne borne : 2 cas ;
- sans les rangs retirés : 1 cas ;
- la lecture de Contenu : 3 cas ;
- le jugement jusqu'à la fin du lot : 3 cas ;
- le rejet de procédure compté comme placé : 1 cas.

Le test vérifie aussi que le texte du milieu avec un groupe de fin reçoit le même verdict qu'en deux passes.

## Les contrôles
- tsc : 0 sur `tsconfig.json` et sur `tsconfig.interface.json`.
- Tests sans base : 479 sur 479, et aussi sous les trois horloges décalées.
- `npm run -s controle` : 0, sortie redirigée dans un fichier.
- Tests avec base : 40 sur 40 (`textes-entrees` et `textes`), sur une base neuve à mon nom (un dossier temporaire).
  - Le port 54373 était pris par la base d'une autre session. Je n'y ai pas touché et j'ai pris le 54391, vérifié libre.
  - La base est arrêtée et effacée ; le port est libéré.
- Instantané de l'ancien chemin : identique (24 verdicts).
- `jeu/node_modules` est retiré. Aucun identifiant de modèle n'est ajouté.

## À reporter dans FORMAT.md, partie 7 (fichier non ouvert)
- **Le registre.** `entrees.json` porte `premierJour`, une date valide « AAAA-MM-JJ », obligatoire.
  - Toute inscription, socle compris, demande `--premier-jour`.
  - Un autre premier jour est refusé : « premier jour différent du registre ».
  - Une date invalide fait échouer l'outil.
  - L'outil écrit la ligne « Servis ».
- **L'import.** Un registre en retard sur un lot final y est refusé : « registre des entrées en retard ».
- **La borne.** Un rang déjà placé avant la passe le reste, que son texte soit rejugé, ou retiré et remplacé dans la même passe. Ce texte n'y compte pas.
- **Les déclarations.**
  - Un décalage est à un rang de sa ligne, et à un rang au plus de son rang d'entrée.
  - `--apres-retrait` exige une chaîne de décalages déclarés dans le même sens jusqu'à la case.
- **Les cas communs.** Les clés `declarations` et `attendu.declarations`, et un lot de base de 40 jours.

## Limites
- D3 est ma règle : Game design doit la relire, comme demandé.
- `rangsRetires` n'existe que pendant la passe. Sans `--retraits`, la ligne orpheline bloque de toute façon. Après inscription, le remplaçant a sa ligne à ce rang. Je n'ai trouvé aucun trou, mais seulement par raisonnement, sans preuve exhaustive.
- La vérification du premier jour ne joue que si un premier jour est donné. Un serveur sans réglage `PREMIER_JOUR` ne la fait pas.
- La ligne « Servis » dépend de l'horloge au moment du contrôle. Elle informe, elle ne prouve rien.
- Les horloges décalées ne couvrent que les tests sans base. Les tests avec base n'ont tourné qu'à l'heure réelle.
- Contenu doit écrire et lire `premierJour`. Un registre sans cette clé est illisible. Les numéros de format ne changent pas, puisque seules des clés ont été ajoutées.
- D1 et D2 sont dans un même commit, parce que le cas du retrait a besoin des déclarations. D9 est dans le commit de D5 et D6.
