<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les fenêtres complètes (D-170), le rapport de l'auteur

D-170 est appliqué dans un commit séparé, `5770f29b`, sur la branche `textes-formes-a-l-entree`. Il vient après `cafc472a` (D-166). Rien n'est poussé ni fusionné. Toutes les vérifications passent. **Migration : non.** Le calcul du portrait n'est pas touché.

## Où sont les nouveaux cas communs (pour le test 15 de Contenu)

- **Fichier :** `.claude/worktrees/agent-ad2b82bed56b78c07/jeu/tests/socle/c21-cas-communs.json`. On peut aussi le lire dans le commit, sans passer par mon dossier de travail : `git show 5770f29b:jeu/tests/socle/c21-cas-communs.json`.
- **Contenu :** 63 cas, dont 10 nouveaux. Le format ne change pas (`elenchos-cas-c21/1`). Seule l'explication de `ecarts` est réécrite.
- **La source** qui les écrit : `jeu/outils/cas-communs-c21.ts`.

**Les 10 nouveaux cas, un par définition de D-170 :**
- `complete-avant-le-jour-1` : une fenêtre qui commence avant le jour 1 refuserait le texte. Elle n'est jamais jugée.
- `complete-jour-saute` : le jour sauté compte comme placé, donc la fenêtre est complète et jugée. Le texte sauté n'y compte pas, et le texte suivant est bloqué. S'il comptait, ou si le jour sauté rendait la fenêtre incomplète, ce texte passerait.
- `complete-milieu-contraires-adopte` et `complete-milieu-contraires-rejete` : un texte au milieu du lot est jugé sur toutes ses fenêtres complètes. Deux fenêtres contraires le refusent, quelle que soit son issue (fenêtre 5 s'il est adopté, fenêtre 1 s'il est rejeté).
- `complete-groupe-qui-entre-ensemble` : deux textes entrent à la fin du lot. Le premier n'est jugé que sur la fenêtre qui finit à son rang, et il passe. Avant D-170, il était bloqué.
- `complete-lancement-20-jours` et `complete-lancement-21-jours` : ils fixent votre réponse 1. Un lot de moins de 28 jours n'est jugé pour aucune forme.
  - À 20 jours, la mesure ne lit aucune fenêtre : `ecarts` vaut `{}`.
  - À 21 jours, elle lit [1..28] et donne la note d'écart.
  - Un test vérifie aussi qu'à 28 jours le même texte est jugé, et bloqué.
- `mesure-fenetre-pas-finie` : la note d'écart sort sur une fenêtre pas finie, [4..31] dans un lot de 30 jours.
- `mesure-sept-jours-au-plus` : [10..37], qui finit 7 jours après le dernier jour, est lue. [11..38], qui finit 8 jours après, ne l'est pas, malgré un écart de deux.
- `echange-fenetre-pas-finie` : il fixe votre réponse 2. Les comptes ne bougent que dans des fenêtres pas finies et hors de la mesure. L'échange les lit, donc la déclaration est refusée.

**Deux cas anciens changent de verdict :**
- `6-fenetre-apres-le-dernier-rang` : bloqué avant, il passe maintenant.
- `8-decalage-non-declare-rejuge` : T33 n'est plus bloqué.

Leurs explications sont réécrites. L'écart maximal ne change pour aucun des 53 cas anciens.

## Ce qui change dans le code (`jeu/src/serveur/controles-textes.ts`)

**À l'entrée (`jugerLesEntrees`)**, seules comptent les fenêtres [d, d+27] où d ≥ 1 et où d+27 ne dépasse pas une borne. Cette borne est le plus grand de deux rangs :
- le dernier rang des textes qui n'entrent pas (servis, entrés, sautés) ;
- le rang du texte jugé.

La boucle lit maintenant les rangs, et non plus les positions dans la liste.

**La mesure, la condition du décalage et la note d'écart** lisent les fenêtres qui finissent au plus 7 jours après le dernier rang écrit. Le chiffre 7 est une constante nommée, `MARGE_DE_LA_MESURE`. Le dernier rang écrit compte un jour sauté.

**L'échange** lit toujours toutes les fenêtres.

**Ce qui ne change pas :**
- l'ancien chemin, sans registre ;
- la note « forme vieillie », dont D-170 ne parle pas : elle lisait déjà les seules fenêtres complètes du lot écrit.

## Une lecture à faire confirmer

Je lis « pour des textes qui entrent ensemble, au rang du texte jugé » ainsi : la borne est le rang du texte jugé seulement s'il dépasse le dernier rang des textes déjà placés.
- Pour un groupe ajouté à la fin du lot, cela donne bien le rang du texte jugé.
- Pour un texte du milieu, la borne reste le dernier jour placé, comme le veut le point 2.
- À la lettre, un texte du milieu qui entrerait en même temps que des textes de fin ne serait jugé sur aucune fenêtre.
- Un rejet de procédure qui entre à un rang plus grand ne compte pas comme placé.

Je propose que Game design ou Cohérence le confirme.

## Vérifications

- `npx tsc` (les deux configurations) : 0.
- Les tests sans base : 477 sur 477. Il y en avait 473, plus 4 nouveaux.
- `npm run -s controle` : code 0, « Contrôle : OK ».
- **Avec base** : `textes-entrees.test.ts` et `textes.test.ts`, 38 sur 38.
  - PostgreSQL jetable sur le port 54373, vérifié libre avant le départ.
  - Démarré, arrêté et effacé dans la même commande. Il ne reste rien.
- **L'instantané des 24 verdicts sans registre** est refait. Il est identique, octet pour octet, à celui du code d'avant D-162 ; le fichier du dépôt n'a pas changé.
- **Les cas départagent bien les lectures.** J'ai rejoué les 63 cas sur le code d'avant D-170 et sur sept variantes fautives : fenêtre jusqu'au bout du lot, jour sauté qui rend la fenêtre incomplète, une seule fenêtre au milieu du lot, fenêtres avant le jour 1, marge de 27 jours, marge de 0, échange sur les seules fenêtres de la mesure.
  - Chacune est prise par au moins un cas.
  - Le code d'avant D-170 change le verdict de 6 cas.
  - Les fichiers de ces variantes sont effacés.

## Pour `FORMAT.md`, partie 7 (non ouvert)

Ces trois phrases remplacent le passage du jugement et de l'écart du texte proposé dans mon rapport précédent :

> Les textes qui entrent sont jugés dans l'ordre des rangs, sur chaque fenêtre de 28 rangs **complète** qui contient leur jour (D-170) : [d, d + 27], d ≥ 1, qui finit au plus tard au dernier jour placé (le dernier rang des textes qui n'entrent pas, un jour sauté compris, ou le rang du texte jugé s'il est plus grand). Un lot de moins de 28 jours placés n'est jugé pour aucune forme.
>
> La mesure de l'écart, la condition du décalage et la note « écart de deux textes ou plus » lisent les fenêtres qui finissent au plus 7 jours après le dernier rang écrit ; sous 21 rangs, aucune (`ecarts` vide).
>
> L'échange lit toutes les fenêtres, finies ou non.

## Calendrier

Le changement est fait. De mon côté, il ne retarde pas la date visée par D-162 point 4. Restent la seconde revue de code (D-166 point 6) et le portage de Contenu.

## Limites

- **Le vrai lot n'exerce pas la nouvelle règle.** Il n'a pas encore de registre : seuls les lots inventés l'exercent.
- **Les verdicts attendus sont comptés à la main, par moi.** La vérification par variantes prouve que les cas départagent les lectures. Elle ne prouve pas que mes attendus sont ceux que voulait Game design.
- **La lecture de « au rang du texte jugé » est la mienne**, à faire confirmer.
- **Même modèle de fond que la revue** sur une partie des angles : c'est un second regard, pas un regard indépendant.
