<!-- Back-end, la marque construite, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : la marque construite

**Bilan.** La marque est construite, et les deux cas étroits sont maintenant à zéro. Le test d'égalité dans le délai reste à zéro, et la version faussée est toujours prise. Tous les contrôles passent.

**Commit :** `4de47920`, au-dessus de `f745a04f`, dans ma copie isolée. Rien n'est poussé.

**Migration : oui.** La table entre dans la 0023, qui n'a été jouée sur aucune vraie base.

## Ce qui est construit

- **La table `journee_fixee`.** Elle ne garde que le joueur et le jour, sans heure ni valeur par défaut. Elle s'efface en cascade avec le joueur.
- **Les règles d'accès.** Le jeu lit la sienne et ajoute celle du jour en cours ; il ne la change jamais et ne l'efface jamais. Seul le ménage efface. Les droits des rôles suivent ces règles.
- **La carte des données et `donnees.md`.** L'entrée de `carte.ts` et la ligne de la partie 4 sont celles de Juridique, mot pour mot.
- **L'écriture.** La marque s'écrit dans la transaction des places, juste après elles, au premier calcul qui suit 18:00:21. Elle s'écrit sans condition sur les proches.
  - Elle ne s'écrit pas quand la base refuse deux fois les places. La demande suivante recommence.
  - Une demande refusée annule la marque et les places ensemble.
- **La piste.** Hors du délai, elle ne joue plus qu'au calcul qui écrit la marque. L'ancien signe est retiré.
- **Le ménage.** Il efface la marque dans la même passe que les places de son jour, juste avant elles.
- **« Emporter mes données ».** La clé `journee_fixee` donne les jours seuls. La phrase de l'en-tête est la phrase finale, juste après celle des places, sans « heure de Paris ».

## Les cinq tests de Juridique, test 3 réécrit

Tous passent, dans les deux modes de la base.

1. **« Tout effacer ».** La marque disparaît, et il ne reste rien du joueur.
2. **Le ménage.** À 17:59:59.999 la marque reste ; à 18:00 elle part avec les places de son jour.
3. **Le test 3 réécrit**, en trois parties :
   - **L'invariant.** J'ai joué 10 suites de demandes de Marie, chacune dans 7 situations de Hugo : répondu, réponse en vol, sans réponse, en pause, en pause avec une réponse en vol, parti à 17h, parti à 18:00:05.
     - Les 70 cas donnent la même présence de la marque pour une même suite, et la marque est présente si et seulement si Marie a fait une demande à partir de 18:00:21.
     - La pause joue vraiment : l'ouverture du cercle de trois est refusée quand Hugo est en pause, et la marque ne change pas.
   - **Le refus par les vraies routes.** La première demande à 18:00:25 est l'ouverture d'« Amis », refusée faute de cartes. Juste après, il n'y a ni marque ni places. Après la lecture d'Aujourd'hui qui suit, les deux sont là.
   - **Jamais une marque sans ses places.** Je le vérifie dans tous ces tests. Le joueur sans proche a sa marque sans aucune place, comme prévu.
4. **Ce que voit Hugo** est identique, que Marie ait sa marque ou non. Hugo ne lit que la sienne, et personne n'écrit celle d'un autre.
5. **Le fichier de Marie** contient sa marque, le jour seul, et rien de Marie n'apparaît dans celui de Hugo.

## Les huit lignes et les deux cas possibles, rejoués

Zéro écart partout, rien ne bouge dans une manche ouverte, et ces tests sont exigés.

| Ligne | Journées | Écarts |
|---|---|---|
| Départ d'un proche | 23 600 | 0 |
| Marie quitte un cercle | 8 528 | 0 |
| Arrivée dans un cercle | 17 296 | 0 |
| Un cercle réveillé | 8 528 | 0 |
| Réponse enregistrée après la fixation | 14 880 | 0 |
| Deux entrées au même calcul | 39 360 | 0 |
| Deux cercles réveillés à la fois | 5 248 | 0 |
| Une journée fixée | 7 872 | 0 |

- **Les deux cas possibles :** deux nouveaux cercles de trois proches (23 616 journées) et deux réveils à la fois par des réponses tardives (3 406 journées) donnent zéro écart, visible ou non.
- **Le jour d'une entrée :** 9 840 couples à chaque moment, aucun écart. Le second compte de l'article 9 reste une question en attente du porteur, inchangée : 1 121 paires, toutes « déjà sûr avant l'entrée ».
- **Le jour de la mise en ligne :** zéro.
- **Le test d'égalité dans le délai :** toujours zéro sur les cinq lignes, sur le modèle comme sur le code du serveur.
- **La version faussée :** toujours prise. Sur le serveur, H1 donne 9 écarts ; sur le modèle, 9 et 145 écarts selon les cas, comme avant.

## Les deux questions

**(1) Une place peut-elle s'écrire après la marque, le jour d'une entrée ?** Oui. Marie a sa marque à 10h ; elle entre dans un nouveau cercle à 11h ; à 12h, deux places s'ajoutent et la marque ne change pas. Un test le vérifie. Le retrait de « a fini de » par UX est donc juste.

**(2) Un test compare-t-il l'en-tête lettre pour lettre ?** Pas l'en-tête entier : aucun test ne le fait. Le nouveau test 5 compare la phrase de `journee_fixee` mot pour mot et vérifie qu'elle suit celle des places. D'autres tests font de même pour d'autres phrases.

## Contrôles, sur le dernier commit

| Contrôle | Résultat |
|---|---|
| Vérification des types | 0 erreur |
| Contrôle du projet | OK |
| Tests sans base | 539 tests, 537 passent, 0 échec, 2 en attente (107 s) |
| Tests avec base | 1 609 tests, 1 607 passent, 0 échec, 1 sauté, 1 en attente (360 s) |

Le test en attente des deux cas étroits est maintenant exigé ; il n'en reste que deux, qui attendent des décisions.

## Limites

- **Le joueur sans cercle.** Il reçoit sa marque, sans place, même si Aujourd'hui lui répond « étape incorrecte ». C'est que la courte transaction des places est déjà validée avant la lecture. Cela reste le cas « sans proche » que Juridique accepte, et ne dépend que du joueur et de l'heure. Juridique ne l'a pas vu.
- **Le dernier refus du jour.** Si le refus est la dernière demande du jour, il n'y a ni marque ni places pour ce jour. Juridique demande de nommer ce reste en une ligne, dans la carte des données ou dans D-187 ; je ne l'ai pas écrite.
- **Le même calcul, deux temps.** Le calcul des places qui écrit la marque suit la piste. La composition de l'écran, dans la même demande, se fait autour des places qu'il vient d'écrire. Les mesures ne montrent aucun écart, mais ce n'est pas une preuve générale.
- **La phrase de l'en-tête** n'est vérifiée qu'en français et sur le fichier JSON, pas à l'écran.
- **Une requête de plus.** La lecture de la marque ajoute une petite requête à chaque lecture de la journée. Je ne l'ai pas mesurée sous charge.
- **Couverture des mesures.** Les mesures sans base gardent un tirage par monde : la couverture n'est pas exhaustive.
- **Ce qui n'a pas changé.** Je n'ai touché ni au calcul du portrait, ni à `regles.md`, `produit.md` ou `sortie/`, ni à aucune vraie base. Je n'ai ouvert aucun des dossiers interdits.

## Fichiers

Tous sous `.claude/worktrees/agent-a3a475c18f7932cfa/` :
- `jeu/src/base/migrations/0023-places-du-jour.sql`
- `jeu/src/base/roles.ts`, `jeu/src/base/carte.ts`, `jeu/src/base/menage.ts`
- `jeu/src/regles/cartes.ts`
- `jeu/src/serveur/routes/deviner.ts`
- `jeu/src/serveur/emporter.ts`
- `docs/etape-6/donnees.md`
- `jeu/tests/socle/journee-fixee.test.ts` (nouveau : l'invariant)
- `jeu/tests/socle/places-du-jour.test.ts`
- `jeu/tests/socle/menage.test.ts`
- `jeu/tests/socle/piste-sans-base.test.ts`
- `jeu/tests/socle/journee-du-serveur.ts`
- `jeu/tests/regles/delai-au-hasard.ts`

Les sorties des contrôles sont dans `(scratchpad) ` :
- `backend-d187-sans-base.txt`
- `backend-d187-socle.txt`
- `backend-d187-marque-invariant.txt`
- `backend-d187-marque-sans-base.txt`
