<!-- Back-end, la piste à chaque calcul, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : la piste à chaque calcul

**La borne tient.** Le test d'égalité fait zéro sur les cinq lignes et au second compte. C'est vrai dans le modèle et sur le code même du serveur. **D-187 point 2 n'est pas « tenu » en entier.** Le signe qui réapparaît plus tard ne change rien dans cinq cas sur six. Il change quelque chose dans un cas étroit : deux nouveaux cercles au même calcul. C'est un écart au point 2, à dire comme une modification du point 2, ou à fermer (options plus bas). Un autre constat : le jour d'une entrée, le second compte n'est pas à zéro. C'est la lettre de la dernière puce de D-187 point 2, et la référence donne le même compte. Je me suis arrêté après le point 8. Aucun chiffre du critère.

## Commit
- `900132fa`, au-dessus de `38ebbb35`, dans la copie isolée. Rien n'est poussé.
- Fichiers touchés :
  - `jeu/src/regles/cartes.ts`
  - `jeu/src/serveur/routes/deviner.ts`
  - `jeu/tests/regles/delai-au-hasard.ts`
  - `jeu/tests/regles/places-du-jour.test.ts`
  - `jeu/tests/socle/places-du-jour.test.ts`
- Fichiers nouveaux :
  - `jeu/tests/socle/journee-du-serveur.ts` : la journée de Marie jouée sur les fonctions du serveur ;
  - `jeu/tests/socle/piste-sans-base.test.ts`.

## Point 1 : l'extension et la phrase demandée par le Vérificateur (a)
- **La construction.** La décision de la piste est au moteur (`laPisteTient`, dans `regles/cartes.ts`). Le serveur l'appelle pour composer les manches et pour écrire les places de la journée ; le modèle des tests l'appelle aussi. Ce qui ne change pas :
  - une lecture n'écrit toujours rien pendant le délai ;
  - une ouverture ne fixe que ce qu'elle montre ;
  - la manche ouverte l'emporte : si le calcul unique ne tient pas, le calcul se fait autour des places.
- **La phrase.** Ce qui reconnaît ce moment dans le serveur :
  - pendant le délai, l'heure ;
  - au premier calcul qui le suit, un signe, faute d'heure gardée : toutes les places déjà écrites sont dans des manches ouvertes, aucune « nulle part ».

  Ce qui empêche la piste de jouer hors de la borne :
  - une fois la journée fixée, le calcul autour des places ne laisse plus rien à choisir ;
  - la piste n'est gardée que si elle tient avec ce qui est fixé.

  Ce qui n'est pas couvert : deux nouveaux cercles au même calcul (point 4). Rien de ce que le serveur garde ne distingue ce calcul du premier calcul après le délai.

## Point 2 : le test d'égalité sur le code de la branche
**Dans le délai.** Même résultat dans le modèle et sur les fonctions du serveur :

| Ligne | Couples (monde, tirage) | Écarts | Proposés nulle part | Dans deux manches |
|---|---|---|---|---|
| H6 bis, premier envoi perdu | 5 249 | 0 | 0 | 0 |
| H6 bis, premier envoi reçu | 5 249 | 0 | 0 | 0 |
| Groupe H1 | 5 249 | 0 | 0 | 0 |
| H2/H3 | 5 249 | 0 | 0 | 0 |
| H7 | 11 362 | 0 | 0 | 0 |

« Autre » vaut zéro dans le modèle.

**Le jour d'une entrée** (sous réserve de la réponse du porteur, D-187 point 8). Cinq sortes de nouveau cercle par famille, aux trois heures d'entrée :
- 9 840 couples par heure ;
- 3 936 nouveaux cercles sautés à chaque heure (« Rien à deviner »), à rapporter au porteur ;
- 0 manche ouverte qui bouge ;
- 0 proche dans deux manches ;
- 0 écart à la référence (les places gardées, le nouveau cercle calculé sans les proches déjà placés).

**Le second compte n'est pas à zéro : 1 121 paires à chaque heure, toutes de la même sorte.**
- Un proche sans réponse a déjà sa place : « nulle part » (442 cas) ou dans une manche sans carte (679 cas).
- Il n'est pas proposé dans le nouveau cercle, qui a des cartes.
- C'est la lettre de la dernière puce de D-187 point 2. Ce n'est pas un défaut de construction : c'est une tension entre l'article 10 et la règle, pour l'orchestrateur, et c'est la question déjà prévue au porteur. Le test est gardé en « à faire ».

**Le jour de la mise en ligne** (allégé, dit comme tel). L'ancien code a ouvert aucune manche, la première seulement, ou toutes sauf la dernière ; dans chaque cas :
- 1 968 couples ;
- 0 manche qui bouge, 0 défaut ;
- l'égalité est exigée dans les 1 968, et donne 0 écart.

## Point 3
- V1 et V2 sont toujours prises.
- Le cas fixe de Cohérence, par les vraies routes, avec quatre lectures d'Aujourd'hui : le même écran dans les trois variantes.
- Le second compte de l'article 9 est à zéro sur les cinq lignes.

## Point 4
**Une journée fixée** : 7 872 journées, dont 3 035 où le signe tient après la fixation. Aucun calcul ne change rien (à 18h05, à 19h, et à 17h59 le lendemain).

**Le signe qui réapparaît**, comparé à la référence (la piste jamais après la première demande qui suit le délai) :

| Ce qui arrive après la fixation | Journées | Écarts | Dont visibles |
|---|---|---|---|
| Départ d'un proche | 23 600 | 0 | 0 |
| Marie quitte un cercle | 8 528 | 0 | 0 |
| Arrivée dans un cercle | 17 296 | 0 | 0 |
| Un cercle réveillé | 8 528 | 0 | 0 |
| Réponse enregistrée après la fixation | 14 880 | 0 | 0 |
| Entrée seule (aux trois heures) | — | 0 | 0 |
| **Deux entrées sans lecture entre elles** | 15 744 | **1 938** | **832** |
| **Deux cercles réveillés à la fois** | 5 248 | **278** | **122** |

**Ce qui diffère dans les deux derniers cas.**
- Un proche sans place est partagé par les deux nouveaux cercles. La piste le place comme le calcul unique de toute la journée ; la référence le place une fois retirés les proches déjà placés.
- Exemple, famille 1 : Nina, qui a répondu, a sa carte dans « Autre » avec la piste, dans « Nouveau » avec la référence.
- Dans aucun cas une manche ouverte ne bouge, et aucun proche ne passe d'un cercle à un autre.

**Comment ces cas arrivent.**
- Une entrée n'écrit aucune place ; seuls la lecture d'Aujourd'hui, une ouverture ou un geste en écrivent. Il faut donc deux invitations acceptées sans lecture entre elles.
- Pour le réveil, il faut une réponse tardive (jusqu'à 18h10) qui sort de pause un membre de deux cercles, une fois toutes les manches de Marie ouvertes.
- Mon test force le réveil sans la contrainte « moins de trois membres actifs ».

**Options** (le choix n'est pas le mien) :
- le dire comme une modification de D-187 point 2 ;
- le fermer par une marque « journée fixée » : une ligne ou un bit par joueur et par jour, sans heure, à décider avec Juridique.

Les deux cas sont gardés en « à faire ».

## Point 5 : la version faussée « piste après le délai seulement »
Elle est prise :
- **dans le modèle** : 0 écart sur les lignes 1 et 2 ; 9 écarts dans 5 mondes et 4 paires pour le groupe H1 ; de même pour H2/H3 ; 145 écarts dans 69 mondes et 28 paires pour H7 ;
- **sur les fonctions du serveur** : groupe H1, 9 écarts et 4 paires ;
- **par les vraies routes** : sans la piste dans la composition, les tests H1 et H6 bis de la famille 58 échouent. Le code a été remis ensuite.

## Point 6
Rien n'a été fait contre le refus.

## Point 7 : H7 et « Continuer » par les vraies routes
- Famille 58, pour chaque cercle K, à 18:00:01 (H7) et 18:00:07 (H7 bis) : 6 tests sur 6. La vue finale est celle du calcul unique.
- Depuis « Amis », qui n'a pas de carte au calcul unique, il y a un refus. La lecture neuve présente « Famille », qui s'ouvre : l'écran n'est jamais vide.
- La famille 58 suit maintenant le calcul unique (H1, H6 bis) : Hugo est dans « Club », « Amis » est sans rien.

## Point 8 : le coût à 18h
Temps de calcul de la composition d'une lecture pendant le délai :

| Journée | Avec la piste | Dont la décision de la piste | Sans la piste |
|---|---|---|---|
| 3 cercles de 10 | 0,13 ms | 0,04 ms | 0,06 ms |
| 6 cercles de 10 | 0,18 ms | 0,07 ms | 0,08 ms |
| 10 cercles de 20 | 0,33 ms | 0,13 ms | 0,18 ms |

- C'est environ le double du calcul d'avant, en dixièmes de milliseconde. L'ouverture compose deux fois.
- La lecture de la base et le déchiffrement ne sont pas mesurés ici.
- La correction C2 tient : le test socle « pendant le délai, la lecture d'Aujourd'hui n'ouvre pas de transaction d'écriture » passe.

## Contrôles
Lancés depuis `jeu/`. Les sorties sont dans `(scratchpad) backend-d187-*.txt`.
- `tsc` (les deux configurations) : 0 erreur.
- `controle` : OK.
- Sans base : 540 tests, 537 réussis, 0 échec, 3 « à faire ». Durée 82 s, dont 81 s pour le nouveau fichier.
- `test:socle` : 1 590 tests, 1 587 réussis, 0 échec, 1 sauté, 2 « à faire ». Durée 320 s.
- Après les deux suites, seuls des commentaires ont changé ; `tsc` et `controle` ont été relancés.

## Limites
- Hors du délai, un seul tirage par monde (celui de la famille). Le réglage `TOUS_LES_TIRAGES=oui` existe, mais l'énumération complète dépasse 590 s et n'a pas été menée au bout.
- Le banc d'essai tourne sans base : ni verrous, ni curseurs vus, ni cartes vidées par un départ. Le réveil y est forcé sans tenir compte des membres actifs.
- L'« ancien code » de la mise en ligne est le moteur de la branche sans places, pas la version en ligne.
- Le jour d'une entrée, les nouveaux proches ont toujours répondu.
- H7 est joué sans la manche de la veille elle-même ni la clé du client.
- Le coût est mesuré sur une machine de travail à 4 cœurs, calcul seul.
- `deviner.ts` exporte `SANS_BASE`, utilisé seulement par les tests.
- La suite sans base dure environ 80 s de plus.
- Rien n'a été touché dans `public/`.
- La phrase de D-187 point 9 à réécrire à l'inscription reste l'affaire de l'orchestrateur.
