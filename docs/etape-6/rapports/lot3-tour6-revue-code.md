<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 3, sixième tour : la revue de code

## Verdict : OK avec corrections

La règle de D-122 est construite comme elle est écrite, et la lecture de l'auteur est tenue. Les mots de Juridique sont copiés mot pour mot. Aucun constat ne bloque : deux précautions à prendre à l'intégration, une question de règle pour Game design, une écriture à durcir.

Ce que j'ai fait tourner, sur `b1f7b31`, base jetable du port 55036 :
- typage, deux configurations : 0 et 0 ;
- contrôle : 0, « Contrôle : OK » (fichier lu en entier) ;
- `phrase-semaine.test.ts` : 7 sur 7 ;
- `badges.test.ts`, `reglages.test.ts`, `comparaison-essai.test.ts`, `journees.test.ts` : 106 sur 106 ;
- le socle entier : 774 sur 774, en 144 secondes.

## La règle de D-122, point par point

- **Rien un dimanche sans révélation : tenu.** `jeu/src/serveur/routes/revelation.ts`, l. 751 : la phrase n'est calculée, et la ligne écrite, que si la révélation a déjà une étape. Bea le montre : deux lectures le 6 décembre, ligne et export inchangés.
- **Une tension par dimanche, dans le bon ordre : tenu.** `jeu/src/regles/phrases.ts`, l. 83 à 107. L'écart à 1/2 est couvert par Bea, l'ordre des tensions par Ada. Le départage par W seul n'est pas isolé dans le socle (limite 7 de l'auteur, exacte).
- **Pas de redite : tenu** entre dimanches (Ada, Bea, Éli).
- **La lecture de l'auteur : tenue.** Une tension annoncée qui n'est plus nette sort à la lecture gardée suivante et, redevenue nette, est annoncée de nouveau (Cléo). Savoir si cette lecture tient dans la délégation reste à Cohérence, comme Juridique l'a noté.
- **« Parmi elles » : vrai dans toutes les branches d'écriture.** La liste d'avant reste contenue dans la liste des annoncées, y compris quand l'écriture échoue. Seule exception : les lignes d'avant ce changement (constat 1).

## L'export

- **Mot pour mot : oui.** La phrase d'en-tête, la durée de la carte et le commentaire de la carte sont identiques aux textes de la suite de Juridique, comparés par programme.
- **Les clés : exactes**, dans l'ordre `dimanche`, `tensions_deja_annoncees`, `tensions_annoncees_avant_ce_dimanche`.
- **Les anciennes clés ont disparu** de `src`, `tests`, `outils`, `web`, `pages`, `public`, `CONTRAT.md` et `DECISIONS-TECHNIQUES.md`. Il reste un ancien nom dans un commentaire de migration (remarque a).
- **Les valeurs : justes.** `null` pour l'objet sans ligne (Wanda), `null` pour la liste d'avant d'une ligne écrite sans elle (Marie, dans `reglages.test.ts`), `[]` au premier dimanche (Lou, Gil).

## La limite de Juridique (`f297609`)

- **La relecture retire la tension des deux listes : oui** (`badges.ts`, l. 258 à 269 ; Fanny).
- **Le droit n'est demandé que dans ce cas : oui.** L'écriture qui nomme `nettes_avant` ne part que si la liste d'avant a changé. C'est le test d'Olga, dans `badges.test.ts` l. 1190, qui le garde, pas Fanny (contre-épreuve 8).
- **Sans le droit, rien ne casse : oui.** La révélation est servie, la ligne reste, le journal reçoit une ligne sans identifiant.

## Constats

**1. Une ligne d'avant ce changement rend l'export faux. À vérifier à l'intégration.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 239 à 241, et `jeu/src/serveur/emporter.ts`, l. 298 à 302.
- Scénario : une ligne écrite par le code du lot 3 d'avant ce tour porte toutes les tensions nettes, pas les annoncées. L'export les donne comme « déjà annoncées ». Sa liste d'avant peut contenir une tension absente de la première liste : « parmi elles » est alors faux.
- Sur `main`, aucun code n'écrit cette table : seul l'export la lit. En production, il ne devrait donc y avoir aucune ligne. Je n'ai pas pu regarder la base.
- Correction : avant la mise en ligne, compter les lignes de `portrait_dimanche` et l'écrire au rapport d'intégration. Zéro est attendu. C'est aussi la condition de Juridique. Voir ma réponse sur la limite 1.

**2. Le même dimanche, une seconde tension peut être annoncée sans que le joueur la voie. Question de règle, pour Game design.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 259.
- Scénario (celui d'Éli) : à 18h05, sa phrase annonce l'égalité. Il répond en retard à 18h08. Une relecture à 18h20 annonce l'innovation, et la ligne garde les deux. S'il a déjà passé la phrase et ne revient pas dessus, l'innovation n'est jamais dite.
- D-122 dit « chaque tension devenue nette a son dimanche » : ici, deux tensions partagent un dimanche.
- Correction proposée : à la relecture, redire la tension déjà annoncée ce dimanche-là, si elle est encore nette. Elle se lit dans la ligne (celle de `nettes` absente de `nettes_avant`), sans donnée de plus. La seconde attend le dimanche suivant.
- Cela modifie la règle « sauf une réponse en retard » retenue par Game design le 23 décembre. Ce n'est pas un défaut du code.

**3. L'écriture de la relecture n'est pas atomique. Mineur.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 259 et l. 270 à 271.
- La nouvelle valeur de `nettes` est calculée à partir de la ligne lue plus tôt, puis écrite telle quelle.
- Scénario : deux relectures au même instant calculent deux valeurs différentes, par exemple une réponse en retard et une correction d'étiquette entre les deux. La seconde écrase la tension que la première vient d'annoncer, qui est redite le dimanche suivant.
- Je ne l'ai pas provoqué : il faut trois événements dans la même minute.
- Correction : faire l'union dans la requête, `SET nettes = (nettes | $ajout) & $nettes_a_cette_lecture`.

**4. Sans le droit, l'échec retient aussi la tension nouvelle. Mineur, à écrire dans les limites.**
- Fichier : `jeu/src/serveur/badges.ts`, l. 267 à 269.
- Scénario : le même dimanche, une tension d'avant n'est plus nette, le droit manque, et une réponse en retard fait annoncer une autre tension. L'écriture échoue en bloc : la tension montrée n'est pas gardée, et elle est redite le dimanche suivant.
- La limite 4 de l'auteur ne dit que la moitié : « la ligne reste telle quelle ».
- Correction : l'écrire dans les limites. Un repli sur l'écriture de `nettes` seule serait possible, mais lourd pour un cas aussi rare.

## Remarques mineures

a. `jeu/src/base/migrations/0013-lecture-d-avant.sql`, l. 14 à 18 : le commentaire décrit l'ancien sens et cite un ancien nom de clé, `tensions_comparees`. À corriger quand elle sera renumérotée à l'intégration, avant sa première application : ensuite son empreinte sera figée.
b. `jeu/src/base/roles.ts`, l. 59, et `0001-tables.sql`, l. 360 à 362 : « remplacée chaque dimanche » date d'avant. La migration 0001 ne se touche pas ; le commentaire de `roles.ts` peut être aligné.
c. `comparaison-essai.test.ts`, l. 497 : le paramètre renommé reçoit toujours « les nettes d'il y a sept jours ». Le test passe, mais il compare l'ancien sens.
d. Aucun test des règles pures ne vérifie qu'une tension annoncée qui n'est plus nette sort de `annoncees` : seul le socle le garde (Cléo).
e. La limite 2 de l'auteur n'est pas testée : une perte et un retour entre deux lectures gardées. Elle est cohérente avec sa phrase, qui ne parle que des lectures gardées.
f. Le message du commit `f297609` porte des dates fausses. L'auteur le dit et ne réécrit pas : c'est correct.

## Les sept tests

Chacun teste ce qu'il dit.
- **Ada, Bea, Cléo, Dina, Éli :** la phrase et la ligne sont vérifiées à chaque étape.
- **Fanny :** les deux temps sont vérifiés, sans le droit puis avec. Elle simule la correction d'étiquette par une réponse effacée : c'est le même effet sur la netteté.
- **Gil :** vrai, mais il ne garde rien, comme l'auteur le dit.

## Les contre-épreuves refaites

Six sur neuf. Après chacune, les fichiers sont restaurés, `git status` ne montre que `jeu/node_modules` et `git diff` est vide.

| N° | Ce que j'ai cassé | Ce qui tombe |
|---|---|---|
| 1 | Toutes les nettes comptées comme annoncées (`phrases.ts`) | Ada, Bea, Dina, et Fanny en plus |
| 2 | Plus de tri sur les tensions encore nettes (`phrases.ts`, `badges.ts` l. 258) | Cléo, et Fanny en plus |
| 3 | La relecture oublie ce qui était déjà annoncé (`badges.ts` l. 259) | Éli |
| 7 | Plus de tri de la liste d'avant à la relecture (`badges.ts` l. 267) | Fanny |
| 8 | La relecture nomme toujours `nettes_avant` | Le test du droit retiré (Olga), dans `badges.test.ts` |
| 9 | La liste d'avant de l'export lue dans `nettes` (`emporter.ts`) | Bea, Cléo, Fanny |

Une nuance sur la 7 : Fanny tombe dès l'étape « sans le droit », parce que l'écriture de `nettes` seule passe alors. La garde est bien prise.

Je n'ai pas refait les 4, 5 et 6.

## La limite 1 : les lignes gardées avant ce changement

**Ce qui arrive à un joueur dont la ligne est ancienne :**
- Sa ligne porte toutes ses tensions nettes au dimanche gardé, dites ou non.
- **Jusqu'à son prochain dimanche ouvert**, son export est faux : voir le constat 1.
- **À ce dimanche-là**, toutes ces tensions comptent comme annoncées. Celles qui étaient devenues nettes en même temps qu'une autre, et n'ont pas été dites, ne le seront jamais, sauf si elles cessent d'être nettes puis le redeviennent. Il n'a aucune redite.
- La ligne réécrite redevient cohérente, mais elle appelle toujours « annoncées » des tensions jamais dites.
- **Si le code change entre le dimanche 18h et le lundi 18h**, une relecture donne la même phrase, et rien ne se perd.

**Une voie meilleure existe-t-elle ?**
- **Oui, parce qu'il ne devrait y avoir aucune ligne.** Seul le lot 3, jamais mis en ligne, en a écrit. La bonne voie est de le vérifier par un comptage à l'intégration, pas de migrer.
- **Si le comptage n'est pas zéro**, aucune voie n'est propre :
  - laisser tel quel : des annonces perdues en silence, et un export faux ;
  - vider la table : l'export redevient vrai, mais chaque tension déjà dite est redite, une par dimanche ;
  - remettre `nettes` à la valeur de `nettes_avant`, pour les seules lignes où au moins deux tensions les séparent : une redite probable, puis les tensions oubliées sont dites.
- L'auteur a raison sur un point : une migration ne peut pas savoir quelle tension a été montrée sans recalculer un portrait passé, ce que le code s'interdit.
- Avec les seuls comptes de l'essai entre proches, vider la table serait le plus simple, et c'est ce que Juridique demande. Ce choix ne se pose que si le comptage n'est pas zéro.

## Migration : non

- C'est exact. Le tour ne touche aucun fichier de migration, et les colonnes sont les mêmes.
- **La migration `0015` n'existe pas dans la copie du lot 3**, qui s'arrête à `0013-lecture-d-avant.sql`. Elle n'est pas non plus sur `main`.
- Je l'ai trouvée sur la branche `worktree-agent-a965df2bf9248881a`, sous le nom `0015-departs.sql`. Son empreinte, lue par `git show` sans ouvrir cette copie, est bien `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.
- Les migrations 0001 à 0012 de la copie sont identiques, octet pour octet, à celles de la branche de travail du dépôt principal.

## Ce que je n'ai pas pu vérifier

- **La base de production** : le comptage du constat 1 reste à faire.
- **La suite du navigateur** (339 tests) : pas relancée.
- **Les contre-épreuves 4, 5 et 6.**
- **Une vraie course entre deux écritures** : le constat 3 est déduit du code.
- **Les documents laissés à l'intégration** : `donnees.md`, le point 2.12 du contrat et la règle 18 de `regles.md`. Je n'ai fait aucune recherche dans `docs/`.

## Deux incidents de ma session

- **Une commande partie en arrière-plan sans que je le veuille.** Ma première commande de démarrage de la base passait `pg_ctl` dans `tail`, et elle est restée bloquée. J'ai arrêté ce shell (processus 18001) et tout relancé au premier plan.
- **Un processus resté après coup.** Le `tail` orphelin (18048) s'est terminé à l'arrêt de la base.
- La base est arrêtée, `(base jetable de la revue)` est effacé, et mes fichiers de travail du scratchpad sont supprimés. La copie du lot 3 est intacte, sur `b1f7b31`.
