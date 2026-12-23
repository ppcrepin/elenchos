<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le dessin des curseurs : construit (Front-end)

## Branche et commits
- Branche : `worktree-agent-ae24baf920e36f805`. Rien n'est poussé.
- `6e9176b` : la fusion `--no-ff` de `worktree-agent-a5942d96c87144b3a`, qui sert de base.
- `bec0ea2` : le dessin A, la règle de la ligne, les tests et l'outil des captures.
- `6811d24` : les captures avant et après, en 2x.
- Le lien `jeu/node_modules` reste hors suivi et n'est dans aucun commit.

## Fichiers (tous sous `/home/user/elenchos/.claude/worktrees/agent-ae24baf920e36f805/`)
- `jeu/public/style.css` : le nouveau dessin, dans des classes à lui (`.curseur`, `.piste`, `.piste.vide`, `.bande`, avec `net`, `rogne-g`, `rogne-d`).
  - Le point de départ de l'opacité vaut 0,75 en clair, 0,55 en sombre, 0,85 dans la palette du soir, et 1 avec « Augmenter le contraste ».
  - Sous « Augmenter le contraste », le fondu passe à 2 px et le pointillé passe en encre.
  - Le Cercle (`.slider`, `.poles` à 0,72 rem, `.track`) ne change pas. La marque d'un proche (`.haze.rev`, `.pt.hollow`) non plus.
- `jeu/public/composants.js` : `curseur()` est réécrit.
  - Un curseur touché a une bande ; un curseur dont `touche` est faux a une piste vide, sans bande ; la perle a disparu.
  - `--densite` vient de la largeur seule, avec deux nouveaux exports : `densite()`, `LARGEUR_DE_DEPART` (950) et `LARGEUR_NETTE` (250).
  - `curseurLu`, `aria-label` et `role="img"` sont identiques, et la classe `.slider` est gardée.
- `jeu/public/ecrans/moi.js` : la nouvelle règle de la ligne (`TENSIONS_DE_L_ENTREE = 3`, avec un commentaire qui en donne la preuve et les limites).
- `jeu/public/ecrans/entree.js` : les curseurs du bilan sont placés dans `.curseurs`.
- `jeu/public/textes/moi.js` : seul un commentaire change, aucun mot.
- Tests :
  - `jeu/tests/navigateur/curseurs.test.ts` (nouveau, 16 tests) et `jeu/tests/navigateur/pixels.ts` (nouveau : lecture d'un PNG et contraste au sens des WCAG).
  - `jeu/tests/interface/curseur.test.ts` (nouveau, 3 tests : les bornes 950 et 250 sont comparées au moteur).
  - `jeu/tests/navigateur/moi.test.ts` (+2 tests) et `jeu/tests/navigateur/moi-donnees.ts` (scénarios inventés : `BILAN_NEUTRE`, `MOI_HUIT_SEMAINES`, `MOI_QUATRE_TOUCHES`).
- `jeu/outils/captures-curseurs.ts` : l'outil des captures avant et après.

## Combien de tensions l'entrée touche
Toujours trois. Je l'ai vérifié dans le code, sans ouvrir le dossier caché :
- Le contrôle C4 exige exactement trois textes d'entrée, et le contrôle C19 trois tensions différentes. Tous deux sont bloquants : le lot est refusé à l'import (`src/serveur/controles-textes.ts`, `textes.ts`).
- Le contrôle C30 fige le rôle et le rang d'un texte une fois en base.
- Un compte ne se crée qu'après les trois réponses du défi.

La ligne s'affiche donc seulement si le nombre de curseurs touchés va de 1 à 3. Aucune marque du serveur n'est nécessaire aujourd'hui. Les deux exceptions sont dans les limites, plus bas.

## Tests
Chaque sortie est dans un fichier de `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-curseurs/` (fichiers `v-*.txt`).

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` | OK |
| Suite sans base | 179 sur 179 |
| Suite d'interface | 43 sur 43 |
| Suite navigateur entière | 268 sur 268 (54 suites) |
| `npm run build` | 179 sur 179, code 0 |
| Règle 0, avec base (`porte-web-eteinte` et `porte-web`) | 33 sur 33 |

- La suite navigateur comprend `bout-en-bout`, qui exige un PostgreSQL. J'ai démarré le PostgreSQL jetable comme l'indique `src/base/LISEZMOI.md` (`/tmp/elenchos-pg`, port 54329), puis je l'ai arrêté.
- Les tests de la règle 0 sans base passent aussi.
- Ce que je corrige dans des tests existants : dans `moi.test.ts`, les vérifications « la ligne n'y est pas » cherchaient l'apostrophe droite, alors que le texte affiché a l'apostrophe typographique. Elles ne trouvaient donc jamais rien, et passaient quoi qu'il arrive.
- La suite ne contient aucune capture de référence comparée pixel à pixel, donc rien à mettre à jour de ce côté.

## L'empreinte de la porte web
La version de la page web change : de `7Mxfw2k3TbYEMx8I_owRDonY5JG` à `ZEYFFTOZIC8dYiCV3eLtsej4ZHo`. C'est attendu : elle change dès qu'un fichier servi change, et cinq fichiers de `public/` ont changé.

La règle 0 ne fixe pas `public/style.css`. Ses empreintes ne changent donc pas, et elle passe.

## Captures
Dossier : `/home/user/elenchos/.claude/worktrees/agent-ae24baf920e36f805/docs/etape-6/captures/curseurs/`, en 2x. Chaque nom existe en `-avant.png` et en `-apres.png`, soit 24 fichiers :
- `bilan-neutre-se-clair`, `bilan-neutre-se-sombre`, `bilan-neutre-15-clair`, `bilan-neutre-15-sombre`
- `moi-premier-soir-se-clair`, `moi-premier-soir-se-sombre`, `moi-premier-soir-15-clair`, `moi-premier-soir-15-sombre`
- `moi-huit-semaines-se-clair`, `moi-huit-semaines-se-sombre`, `moi-huit-semaines-15-clair`, `moi-huit-semaines-15-sombre`

Repères :
- « se » est l'iPhone SE (375 × 667) ; « 15 » est l'iPhone 15 (393 × 852, encoches simulées).
- Les copies en 1x sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-curseurs/1x/`.
- Toutes les données sont inventées, dans le harnais. Rien ne vient du lot caché.
- J'ai regardé les captures en 1x et des agrandissements en 2x, ainsi qu'une capture à part du curseur vide et du mode « Augmenter le contraste ».

## Contrastes mesurés
Couleurs lues dans les captures de Chromium, entre la bande et le fond juste au-dessus d'elle.

| Cas | Couleurs | Contraste | Prévu par la Direction artistique |
|---|---|---|---|
| Bande la plus large, clair | #A47D49 sur #F2EEE8 | 3,24:1 | 3,2 |
| Bande la plus large, sombre | #8C6C39 sur #1C1612 | 3,68:1 | 3,7 |
| Curseur net, clair | #8A5714 | 5,26:1 | 5,3 |
| Curseur net, sombre | #E9B45A | 9,50:1 | 9,5 |
| Phrase de la semaine, soir, sur la lueur (au plus faible) | | 3,77:1 sur iPhone SE, 3,33:1 sur iPhone 15 | — |

Les tests exigent au moins 3:1 dans les trois palettes.

## Écarts à la spécification
1. Les bornes et le trait sont dessinés comme des fonds, pas comme des bordures. Chromium ramène une bordure de 1,5 px à 1 px. Le rendu correspond à la spécification.
2. Palette du soir : j'ai appliqué le départ à 0,85. La Direction artistique l'avait proposé hors brief, « à vérifier ». Mesuré : 3,33 à 3,77:1.
3. Les curseurs du bilan sont maintenant espacés de 12 px, comme dans Moi.
4. Un curseur net rogné contre une borne a des angles droits de ce côté-là. C'est mon interprétation : la spécification ne règle ce cas que pour un curseur flou.
5. Avec « Augmenter le contraste », les bornes d'un curseur vide restent en étain : la spécification ne demande l'encre que pour le pointillé.
6. La marque d'un proche reste hachurée, avec son point creux, jusqu'à ce que son écran soit dessiné. Aucun écran ne la montre encore.
7. Rien n'est ajouté hors de la demande : ni trace, ni tri « touchés d'abord ». Le serveur, le calcul et l'ordre ne bougent pas.

## Limites
- Tout est vu dans Chromium seulement : ni WebKit ni un vrai iPhone. Sur l'écran Display P3 d'un iPhone, les couleurs peuvent légèrement différer.
- En 1x, le trait de 1,5 px est légèrement flou ; en 2x et 3x, il est net.
- Deux cas où le seuil de trois ne suffirait plus :
  - le compte du porteur, ouvert sans défi, sorti du parcours public ;
  - les trios d'entrée en rotation, prévus pour plus tard : C4 changerait alors, et il faudrait une marque du serveur.
- Les anciennes captures du premier jour, dans `docs/etape-6/captures/premier-jour/`, gardent l'ancien dessin. Ce sont des traces d'un livrable antérieur, et je ne les ai pas refaites.
