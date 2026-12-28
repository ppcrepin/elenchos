<!-- Corrections de Front-end, second tour, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : les corrections de la seconde revue

Commit `30ec93f5` sur `worktree-agent-a4f9dc1447b555a6f`, au-dessus de `9c2f4fd6`. Rien n'a été poussé ni fusionné, et `main`, `mise-en-ligne` et `gh-pages` n'ont pas été touchés. Trois fichiers changent : `jeu/src/serveur/controles-textes.ts`, `jeu/tests/navigateur/entree-place.test.ts` et `jeu/tests/socle/entree-place-sans-base.test.ts`.

## R1 : le crénage des lettres accentuées et des trois « f »
- **Ce que le test mesure maintenant.** 173 signes : les 93 de la table et 82 lettres accentuées, dont 2 (« ť », « ď ») déjà dans la table. La revue en comptait 56 ; il y en a 82. Toutes les paires sont mesurées, dans les deux positions : 29 929 paires, contre environ 23 000 estimées par la revue. Le test vérifie ce compte.
- **Ce que la première mesure a trouvé.** 375 paires dépassaient. 100 sont du crénage de 0,002 em ou plus, presque toujours une lettre accentuée qui fait comme sa lettre de base : « fÉ » comme « fE » (+0,036 em), « fÙ » comme « fU » (+0,1 em), « Ôj » comme « Oj ». Les 275 autres sont à 0,001 em au plus. Aucune paire avec une espace ne dépasse.
- **La correction.**
  - Nouvelle fonction `crenageDeLaPaire` : une paire absente prend celle de ses lettres de base (l'une, puis l'autre, puis les deux).
  - Trois groupes vont plus loin que leurs lettres de base et sont ajoutés à `CRENAGE_POSITIF` : « Dÿ Dý Oÿ Oý Qÿ Qý » (0,034 em), « fÿ fý » (0,022 em), « gÿ gý » (0,017 em).
  - `CRENAGE_POSITIF` est maintenant exporté pour le test.
- **Les trois « f », mesurés contre la somme de leurs paires.** Rien à ajouter :

| Suite | Crénage mesuré | Crénage compté |
|---|---|---|
| « ffi » | 0,0090 em | 0,0122 em |
| « ffl » | 0,0180 em | 0,0212 em |
| « ffb » | 0,0180 em | 0,0212 em |
| « ffh » | 0,0180 em | 0,0212 em |

  Les quatre sont maintenant dans le test.
- **Les phrases inventées.** « Lefèvre », « référendum », « conférence », « difficile », « office » et « souffle » s'y ajoutent, avec « ( », « [sic » et « ] ». Il y a 3 202 essais, et aucun n'est compté trop court.

## m2 : un test des paires strict
J'ai choisi une forme plus stricte que celle que proposait la revue :
- La marge de 0,2 % sur chaque mot (`MARGE_DES_LARGEURS`) disparaît.
- Elle est remplacée par 0,0011 em ajouté à chaque paire (`CRENAGE_MINIMAL`). Ce chiffre couvre les 275 petites paires et l'arrondi.
- Le test compare chaque paire, et chaque suite de trois « f », à ce que compte le calcul, sans autre tolérance. La marge n'est plus comptée deux fois, puisqu'il n'y a plus de pourcentage.

Trois mutations font chacune tomber son test :
- `CRENAGE_MINIMAL` à 0 fait tomber le test des paires.
- Sans le repli sur la lettre de base, le même test tombe (34 paires avec « f » listées).
- Sans le collage après « ( », le test sans base tombe.

## m3, m4, m5
- **m3.** Le commentaire de `RESERVE_WEBKIT` dit maintenant qu'elle est ôtée aussi en 360 × 640, où tourne Chrome, par prudence, et qu'il ne faut pas l'y retirer en croyant corriger.
- **m4.** Le calcul ne coupe plus après « ( », « [ » ou « { » suivis d'une espace (nouveau `COLLE_AU_MOT_D_APRES`). Il ne coupe plus non plus devant « ] », « } », « ! », « ? », « ; » ou « : ».
  - **Un fait mesuré, qui contredit les deux revues : Chromium coupe à toutes ces espaces.** C'est vrai devant « / », « ) », « ] », « } », « , », « . », « … », « ! », « ? », « ; », « : », « » », « % », et après « ( », « [ », « { », « « ». La règle d'Unicode, qui l'interdit, n'est donc pas suivie dans Chromium.
  - Le collage reste juste, puisqu'il fait compter plus de lignes, jamais moins. Mais c'est une prudence, pas une copie du navigateur : les commentaires le disent maintenant.
  - Sur les deux cas exacts du test, Chromium pose 2 lignes et le calcul en compte 3. Avec une lettre à la place du signe, les deux disent 2.
  - Le test du navigateur n'impose pas les 2 lignes de Chromium : s'il cessait de couper là, le calcul resterait juste.
- **m5.** Pour chacun des quatre blocs et des cinq cas, le test exige `fontWeight` à « 400 », un style droit et aucun élément enfant.

## R2 : le test rouge de `repondre` existait avant la branche
J'ai lancé le seul `repondre.test.ts` sur le commit parent de `6107cb24` (`2030cbb0`). Il tournait dans un dossier temporaire du bloc-notes, ouvert par `git worktree add --detach`, puis retiré.
- Première passe : 35 sur 36. La variante Chrome « chaque choix à la touche Espace, la main reste dessus » tombe.
- Deuxième passe : 36 sur 36.
- Lancée seule : elle passe.

Le défaut est donc antérieur à la branche. Il est aléatoire et touche la tenue du clavier dans Chrome. Il faut l'inscrire comme défaut à part.

## La marge des vrais textes d'entrée
Recalculée avec le même script, par rang seulement, sans ouvrir le lot. Rien ne bouge :

| Rang | Marge en 375 × 667 | Marge en 360 × 640 |
|---|---|---|
| 1 | 44,1 px | 41,1 px |
| 2 | 44,1 px | 41,1 px |
| 3 | 24,4 px | 21,4 px |

La plus petite reste 21,4 px. Sans la réserve pour WebKit, la place mesurée donne 48,9, 48,9 et 29,2 px en 375 × 667, et 45,9, 45,9 et 26,2 px en 360 × 640.

## Vérifications (sur le code commité)
- Contrôle de types : 0 erreur pour les deux configurations.
- `npm run -s controle` : code 0, « Contrôle : OK ». L'exemple (2 textes) et le lot de test (34 textes) passent.
- Tests sans base, règles et interface : 511 sur 511 (510 avant, plus le nouveau test des coupes).
- Test des pires cas de C33 sans base : 10 sur 10. Les marges épinglées sont inchangées : +1, −25, −19, −38.
- Légendes : 5 sur 5.
- `entree-place.test.ts` dans le navigateur : 4 sur 4.
- `IGNORER_HORAIRES=oui npm run -s test:socle` avec la base de test (laissée telle quelle, ni démarrée ni arrêtée) :
  - 1 478 tests, 1 477 passés, 0 échec, 1 sauté, en 4 min 26 s.
  - Le test sauté est celui du journal de PostgreSQL, sauté parce que `JOURNAL_DE_POSTGRES` est absent.
- Les autres fichiers du navigateur n'ont pas été relancés : ce commit ne touche ni `public/` ni l'écran.

## Limites
- **Le crénage est mesuré dans Chromium seulement.** WebKit n'a pas été mesuré, ni pour le crénage ni pour les coupes à l'espace.
- **Le repli sur la lettre de base est une analogie** pour toute lettre qui n'est pas parmi les 82 vérifiées (par exemple « ǎ »). Elle tient pour les 82.
- **La somme par paires suppose que le crénage s'additionne.** Je ne l'ai vérifié que sur les quatre suites de trois « f ». D'autres suites de trois signes ne sont pas mesurées.
- **Les deux revues affirmaient sans mesure que le navigateur ne coupe pas devant « / », « ) », etc.** La mesure dit le contraire. C'est sans danger pour le verdict de C33 (le calcul compte large), mais une phrase qui reprendrait cette affirmation serait fausse.
- **Le point 1 de D-186 doit encore recevoir la demi-phrase de m3** (réserve ôtée aussi pour Chrome), et son point 5 la réserve de m1. Ce sont des entrées du journal, je n'y ai pas touché.
- **Un script de mesure du bloc-notes a fini par son délai de 200 s**, parce que la page ne se refermait pas. Tous ses chiffres étaient écrits avant. Aucun navigateur n'est resté ouvert : vérifié.
