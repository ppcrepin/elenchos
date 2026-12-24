<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Deux tensions le même dimanche : l'avis de Game design

Ce que j'ai lu :
- ma définition, `CLAUDE.md` et le rapport de la revue ;
- dans `decisions.md` : D-122 en entier, D-102, D-110, l'en-tête de D-116 et son point 4 e ;
- mes deux avis du 23 décembre : `lecture-du-dimanche-game-design.md` (c'est là qu'est la règle « sauf une réponse en retard ») et `phrase-semaine-deux-questions-game-design.md` ;
- `vision.md`, et dans `projet.md` les §5, §9 et §10 ;
- dans la copie du lot 3 : `badges.ts` (l. 1-59, 115-127 et 211-274), `phrases.ts` en entier, et le test d'Éli (`jeu/tests/socle/phrase-semaine.test.ts`, l. 1-15 et 240-255).

Je n'ai rien modifié et n'ai ouvert aucun dossier interdit.

## Recommandation

**Je recommande la proposition de la revue, avec une phrase de plus : une tension ne s'annonce qu'à la première lecture du dimanche.**
- Si la révélation est relue avant le lundi 18h, la phrase redit la tension de 18h, si elle est encore nette.
- Une tension devenue nette après la première lecture attend le dimanche suivant, quelle qu'en soit la cause : la réponse en retard du joueur, ou une correction d'étiquette le lundi matin (`badges.ts`, l. 21-22).

Pourquoi : la récompense du long terme se donne au rendez-vous du dimanche, pas dans une relecture que le joueur peut ne jamais voir.

## Ce que fait le code (vérifié)

- **À une relecture du même dimanche, la tension montrée à 18h05 est encore candidate.** La comparaison se fait toujours avec `nettes_avant` (`badges.ts`, l. 239-241). La tension montrée à 18h05 reste donc en lice, à côté de la nouvelle (`phrases.ts`, l. 83).
- **Le départage choisit l'une des deux** (`phrases.ts`, l. 103), et la ligne garde les deux (`badges.ts`, l. 259). Le test d'Éli le fixe ainsi (l. 240-255).
- **Le résultat dépend donc d'un départage invisible.** Si l'égalité avait été plus loin de 1/2, l'innovation aurait attendu. Même situation, résultat inverse.
- **Trois issues possibles pour Éli :**
  - il voit les deux phrases : deux annonces le même dimanche ;
  - il ne voit que celle de 18h05 : l'innovation n'est jamais dite (le cas de la revue) ;
  - il ne voit que la relecture, par exemple s'il a refermé la révélation de 18h05 avant la phrase : l'égalité n'est jamais dite. La revue ne relève pas ce cas ; c'est ma déduction.
- **La revue a raison : la tension du jour se lit dans la ligne, sans donnée nouvelle.**
  - À la première lecture, `nettes_avant` reçoit les tensions annoncées d'avant, encore nettes. `nettes` reçoit les mêmes, plus celle que la phrase annonce (`badges.ts`, l. 258-259 ; `phrases.ts`, l. 101-111).
  - La tension du jour est donc celle qui est dans `nettes` et pas dans `nettes_avant`. Il n'y en a aucune si la phrase de 18h était un résumé de la semaine.
  - Avec ma recommandation, une relecture n'ajoute jamais rien. L'écart entre les deux listes reste donc d'une tension au plus, dans la ligne comme dans l'export.

## Les trois options

**Option 1 (recommandée) : une annonce par dimanche, à la première lecture.**
- À 90 secondes : la phrase de 18h ne change pas de la soirée. « Revoir la révélation » redonne ce que le joueur a lu.
- À une semaine : la seconde tension est annoncée le dimanche suivant, à la place du résumé.
- À trois mois : chaque tension a son dimanche. Aucune ne se perd par une relecture.
- On gagne :
  - la règle se dit en une phrase ;
  - le résultat ne dépend plus du départage ;
  - l'export colle à la règle ;
  - d'après ma lecture du code, les scénarios des constats 3 et 4 de la revue disparaissent, puisqu'une relecture n'annonce plus rien de neuf. À confirmer par la revue.
- On perd :
  - une semaine d'attente pour la tension rendue nette par la réponse en retard, même si le joueur aurait relu la phrase. D'ici là, Moi la montre déjà nette, sans annonce.
  - Après sa réponse en retard, le résumé de la semaine peut encore changer.
  - Un cas très rare : à 18h05 la phrase disait « encore flou », puis la réponse en retard rend net le premier curseur. À la relecture, il n'y a alors plus de phrase. Rien de faux n'est dit, et l'annonce vient le dimanche suivant.
- Coût : petit, sans donnée nouvelle. La fonction des règles doit savoir qu'elle relit. Le reste est au constructeur.

**Option 2 : la proposition de la revue, mot pour mot.** Elle ne vaut que si la lecture de 18h annonçait une tension.
- Pour Éli : comme l'option 1.
- Le trou reste dans deux cas :
  - la phrase de 18h était un résumé, et une réponse en retard rend une tension nette (le cas de Hugo, dans mon avis du 23 décembre). Ce cas est plus fréquent que celui d'Éli, car la plupart des dimanches n'annoncent rien.
  - la tension de 18h n'est plus nette à la relecture : une autre peut alors être annoncée dans une relecture que le joueur ne voit pas.
- On gagne : le cas relevé est réglé.
- On perd : on ne règle que la moitié la plus rare, et la règle demande deux phrases.

**Option 3 : garder le comportement actuel.**
- À 90 secondes : la phrase peut changer dans la soirée (l'égalité, puis l'innovation), sans que rien ne le dise.
- À une semaine : le résumé, comme d'habitude.
- À trois mois : selon la lecture que le joueur voit, l'une ou l'autre des deux tensions peut n'être jamais dite.
- On gagne : rien à construire. Et s'il relit, il a la seconde annonce le soir même.
- On perd : ce cas s'écarte du fond de D-122.

**Exemple joué** (fictif ; réponses et phrases inventées) :
- **17h58** : Éli ouvre Répondre.
- **18h05** : il lit « Entre égalité et mérite, tu choisis le plus souvent l'égalité. »
- **18h08** : il valide sa réponse en retard. Elle rend net son curseur entre précaution et innovation.
- **18h20** : une relecture.
  - Option 1 : la même phrase sur l'égalité. Le dimanche suivant : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. »
  - Option 3 : la phrase devient celle sur l'innovation. S'il a déjà passé la phrase, l'innovation n'est jamais dite.

**Lettre proposée** (règle 18, et D-116 point 4 e) :
> Seule la première lecture du dimanche annonce une tension. Relue jusqu'au lundi 18h, la phrase redit cette tension si elle est encore nette. Sinon, ou si la première lecture n'en annonçait aucune, la phrase prend la forme 2, 3 ou 4, sans annoncer de tension. Une tension devenue nette après la première lecture attend le dimanche suivant.

**Tests :**
- Celui d'Éli s'inverse : à 18h20, l'égalité ; la ligne ne garde qu'elle ; le dimanche suivant, l'innovation.
- À ajouter : le cas de Hugo (un résumé à 18h05, puis une réponse en retard) ; une tension annoncée à 18h qui n'est plus nette à la relecture, sans autre annonce ce dimanche-là.
- La contre-épreuve 3 de la revue devient : « la relecture ajoute la tension de sa phrase ». Le test d'Éli doit alors tomber.

**QCM** (pour l'orchestrateur, ou pour le porteur, voir plus bas) :
```json
{"questions":[{"question":"Le même dimanche, un joueur répond en retard après avoir lu sa révélation, et un second curseur devient net. Que dit sa phrase quand la révélation est relue ?","header":"Relecture","multiSelect":false,"options":[
{"label":"Celle de 18h (Recommandé)","description":"Un curseur annoncé par dimanche, aucun de perdu : le second l'est le dimanche suivant. Peu de travail, aucune donnée de plus."},
{"label":"Celle de 18h, si elle annonçait un curseur","description":"Règle le cas relevé, mais pas le plus fréquent : après un résumé de la semaine, un curseur peut encore être annoncé dans une relecture que le joueur ne voit pas."},
{"label":"Ne rien changer","description":"Rien à construire. Mais selon la relecture qu'il voit, le joueur a deux annonces le même dimanche, ou l'une n'est jamais dite."}]}]}
```

## Décisions antérieures touchées

- **D-122 point 2 : sa lettre n'est touchée par aucune option.**
  - Les options 1 et 2 la précisent : la tension se choisit à la première lecture et tient jusqu'au lundi 18h. « Pas encore annoncée » s'y lit « avant ce dimanche », comme le code et la clé d'export `tensions_annoncees_avant_ce_dimanche`.
  - L'option 3 ne change aucune lettre, mais laisse un cas contraire au fond de D-122. Le porteur a choisi « Chaque tension devenue nette a son dimanche » et n'a pas retenu « les deux le même dimanche ». Il faudrait l'écrire comme une limite et, à mon avis, le dire au porteur.
- **D-116 point 4 e (décidé par délégation, renversable) :**
  - **L'option 1 en change la lettre.** « Seule exception : le joueur a lui-même répondu en retard entre-temps » devient : « une réponse en retard du joueur peut changer le résumé de la semaine, jamais faire annoncer une tension ce dimanche-là ».
  - Les trois cas de D-116 point 4 e (Nora, Malik, Hugo) restent vrais mot pour mot.
  - L'option 2 ne garde l'exception que si la lecture de 18h n'annonçait rien.
- **Mon avis du 23 décembre :** sa phrase sur Hugo, « S'il rouvre à 21h, la phrase a changé et dit déjà cette tension », devient fausse avec l'option 1. Je la retire. Ce n'est pas une décision.
- **À réécrire avec l'option 1 :** le commentaire de `badges.ts` (l. 50-52) et celui du test (l. 10-11). Les lignes de `regles.md` et de `produit.md` sont déjà « à aligner » par D-122.
- **Tiennent :**
  - la règle 6 de D-052 : la réponse en retard compte toujours pour le portrait, la barre, Le Fidèle et l'avis du cercle ;
  - D-115 points 22 et 24 ;
  - la lecture retenue par délégation le 24 décembre (une tension redevenue nette est annoncée de nouveau) ;
  - la promesse, la vision, et le §5 (« chaque semaine une phrase sur une tension devenue assez nette ») : l'option 1 en est la plus proche ;
  - les lignes rouges du §9 : la phrase reste vue du seul joueur.
- **Délégation :**
  - À ma lecture, l'option 1 construit le fond choisi par le porteur et change la lettre d'une décision prise par délégation. Elle relève donc de D-102 point 1, comme D-116 point 4 e lui-même, et se dit au porteur après coup, en une ligne.
  - Si l'orchestrateur juge qu'elle touche la règle 18 sur le fond (D-110 point 3), le QCM ci-dessus va au porteur.

## Limites

1. **Lu en partie seulement :** `decisions.md` (les entrées citées plus haut), `projet.md` (§5, §9, §10) et `regles.md` (une recherche sur « retard »). `produit.md` n'est pas lu.
2. **La fréquence n'est pas mesurée, et la simulation ne peut pas la mesurer.** La base ne garde aucune heure de réponse (`badges.ts`, l. 8-9 ; D-066 point 4). Le cas demande d'avoir ouvert Répondre avant 18h, de lire la révélation, puis de valider. D'après mon avis du 23 décembre, c'est rare (deux appareils, ou une réponse laissée en cours).
3. **Ce qui déclenche une relecture, et si elle repasse par la phrase : non vérifié.** Je n'ai lu ni la route ni l'application ; je m'appuie sur la revue. Le cas « Éli ne voit que la relecture » est ma déduction.
4. **La phrase qui disparaît à la relecture** (option 1, cas « encore flou ») est déduite de `phrases.ts`, l. 113-136, jamais jouée. Une étape qui disparaît casse-t-elle la reprise ? C'est à UX et à Front-end de le dire.
5. **Une ligne écrite avant ce changement** (constat 1) peut séparer les deux listes de plusieurs tensions. Il faut alors un repli : la première dans l'ordre du départage, ou aucune annonce. La revue attend zéro ligne de ce genre.
6. **Deux premières lectures au même instant** (limite E du troisième tour) : avec l'option 1, la tension montrée par la lecture qui n'a rien écrit est redite le dimanche suivant. C'est un cas encore plus rare.
7. **Ce cas ne se teste pas avec de vraies personnes**, il est trop rare pour une bêta de quelques joueurs. Seuls les tests du socle le gardent. Son seul effet visible, une annonce qui arrive en retard, est déjà dans la question de bêta de D-122 (« déjà sue ? »).
8. **Une voie plus juste, pour plus tard :** n'annoncer une tension que si le joueur a vu l'étape de la phrase, grâce au signal de D-115 point 22. Elle fermerait aussi la limite acceptée de la révélation refermée avant la phrase. Elle attend que ce signal soit branché, donc pas maintenant.

Fichiers :
- `(copie du lot 3) jeu/src/serveur/badges.ts` (l. 239-272)
- `(copie du lot 3) jeu/src/regles/phrases.ts` (l. 82-136)
- `(copie du lot 3) jeu/tests/socle/phrase-semaine.test.ts` (l. 10-11, 240-255)
- `docs/etape-6/rapports/lecture-du-dimanche-game-design.md`
- `docs/decisions.md` (D-116 point 4 e, l. 1509-1539 ; D-122, l. 3032-3052)
