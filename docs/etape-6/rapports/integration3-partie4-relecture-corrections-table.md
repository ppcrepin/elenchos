# Intégration 3, partie 4, la table des jours des badges : la relecture des corrections

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

*Relecture sur un autre modèle que celui des auteurs, le 25 décembre 2026. Relu : les six commits de `6c33a7e` à `3529ab1`, branche `integration-3`. Tests lancés sur une copie de `3529ab1`.*

## Verdict

**OK.**

Les constats 2 à 5 et les remarques a, c et d sont réglés. Je n'ai rien trouvé de cassé. Le constat 1 est écrit juste, comme limite. Deux remarques nouvelles, très faibles, ne demandent aucune correction avant la suite.

## Point par point

| Point | Commit | Jugement |
|---|---|---|
| Constat 1, le retour en arrière après 18h | `95273f1` | **Écrit juste.** La limite est dans `DECISIONS-TECHNIQUES.md` partie 5, avec l'exemple de Paul, et renvoyée depuis 1.5, `CONTRAT.md` 2.9, `badges.ts` et `0021`. « Après un retour arrière » est devenu partout « fait avant 18h » : plus de contradiction. Un test le constate. Reste hors du dépôt : la note de mise en ligne. |
| Constat 2, l'ordre d'arrêt | `a9e888f` | **Réglé.** `fermerLaGarde` est la première ligne du `SIGTERM` (`principal.ts`, ligne 285). Garde fermée, `serveurDu18h` rend faux : plus de note, et un badge ne vient plus que d'une ligne déjà écrite. Reste la fenêtre de quelques millisecondes d'une demande ou d'une note déjà en cours, dite par l'auteur. |
| Constat 3, la note avant le message | `67d4805` | **Réglé.** Voir le détail plus bas. |
| Constat 4, le journal | `f7213ab` | **Réglé.** « garde des badges » (1 ou 0) avant « pret » ; « jour des badges note » une fois par jour et par serveur, jamais sur une panne. Les deux détails sont dans la liste fermée de `journal.ts`. Aucun ne porte de date ni rien d'un joueur. |
| Constat 5, la borne haute | `a3b1bcf` | **Réglé.** Voir le détail plus bas. |
| Remarque a, le mode « repli » | `3529ab1` | **Réglée.** Un test en « repli » : écriture, lecture, changement, effacement, module par module. |
| Remarque c, l'en-tête de `badgesDuJour` | `3529ab1` | **Réglée.** La phrase y est (`badges.ts`, lignes 233 à 236). |
| Remarque d, la garde à l'écoute | `3529ab1` | **Réglée.** Voir le détail plus bas. |
| `0015-departs.sql` | | **Inchangé.** SHA-256 `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, dans la copie et dans `git show 3529ab1:`. |

### `67d4805`, la note lancée sans être attendue

- **Retarder le message de 18h : non.** La note part, puis le tour continue sans l'attendre. Elle prend sa connexion dans le groupe du ménage ; l'envoi lit dans ceux de l'envoi et du jeu. Le calcul de ce qui attend ne lit pas la table pour le serveur du 18h : il ne dépend pas de la note.
- **Empêcher le message : non.** Une note bloquée ne bloque que la fin du tour (le ménage, le tour suivant). C'était déjà vrai avant la correction, quand la note était attendue après l'envoi.
- **Promesse non tenue : non, c'est l'inverse d'avant.** La ligne est demandée avant le premier envoi. Un serveur qui tombe pendant l'envoi l'a écrite, ou presque : l'insertion est une seule requête, lancée en premier.
- **Erreur non gérée : non.** `noterLeJourDesBadges` (`planificateur.ts`, lignes 452 à 463) attrape tout et ne rejette jamais. Rien entre le lancement et le `await note` ne peut donc laisser une promesse rejetée sans suite.
- **Double note : non en marche normale.** Un tour ne commence qu'après la fin du précédent (`boucle`). Voir la remarque nouvelle 1 pour le seul cas contraire.
- **Coupé ou arrêté.** Un planificateur arrêté ne fait plus de tour, donc plus de note. Une note déjà partie va au bout : c'est la règle du contrat pour ce qui a commencé.

### `a3b1bcf`, la borne haute

- **Le code et la base jugent sur le même instant.** La note calcule le jour sur l'heure du tour, et déclare cette même heure à la base (`badges.ts`, lignes 248 à 251). Aucun décalage possible entre les deux, même pour un tour commencé à 17h59:59.
- **Le jour écrit est toujours dans la fenêtre.** Vérifié en base sur 222 jours, du 26 mars au 2 novembre 2027, six instants par jour, de 17h59:59 à 17h59:59 le lendemain : 1 332 cas, tous acceptés pour le jour que le code écrit, tous refusés pour la veille. Les deux changements d'heure (28 mars, 31 octobre) et tous les dimanches y sont.
- **Refuser un jour qui devrait avoir sa ligne : non.** Le code n'écrit que le dernier jour clos. Seul cas perdu : aucun tour entre deux 18h, déjà perdu avant la borne, et écrit par l'auteur dans ses limites.
- **Aucun autre écrivain.** Dans `src/serveur`, `src/base` et `outils`, seul `creerNoteDuJourDesBadges` insère dans la table.

### `3529ab1`, la garde prise au rappel de `listen`

- **Une demande ne peut pas lire la garde avant.** Le rappel de `listen` est le premier code qui tourne après l'ouverture du port : une connexion n'est traitée qu'à un tour de boucle suivant. Le planificateur démarre dans ce même rappel, après la garde.
- **Avant l'écoute, personne ne la lit.** L'import des textes, la lecture de la coupure et la fabrication des routes ne font que la garder en main.
- **Le sens est le bon.** L'heure avance seulement. Un serveur prêt à 17h45:05 n'est plus « du 18h » : un badge en moins, jamais un badge trop tôt.
- **Un arrêt pendant le démarrage** ne rouvre pas la garde : `demarrerLaGarde` ne touche pas une garde fermée.

## Constats nouveaux

Aucun qui demande une correction. Deux remarques, très faibles.

**1. Une coupure levée pendant un tour peut écrire deux fois « jour des badges note ».**
- Fichier : `jeu/src/serveur/planificateur.ts`, lignes 452 à 463 et 581 à 593 ; `jeu/src/serveur/badges.ts`, lignes 245 à 254.
- Scénario : à 18h00:05, le jeu est coupé pendant l'envoi, puis rouvert dix secondes après. L'ancien tour n'a pas fini ; `demarrer` en lance un nouveau. Si la première note n'a pas encore répondu, la seconde insère aussi. La base ne garde qu'une ligne, mais le journal en dit deux.
- Effet : aucun sur les badges. Le compte rendu promet « une fois par jour » : vrai, sauf ce cas.
- Correction, si on la veut : garder en mémoire la note en cours et la rendre au second appel. Sinon, ne rien faire.

**2. Deux tests lisent `principal.ts` comme un texte.**
- Fichier : `jeu/tests/socle/jours-des-badges.test.ts`, lignes 484 et 497.
- Ils tiennent l'ordre des lignes, pas l'effet dans le vrai processus. L'auteur le dit et explique pourquoi. Un remaniement de `principal.ts` peut les faire tomber à tort, ou passer à tort si l'appel reste mais ne sert plus. À savoir, sans correction.

## Ce que j'ai lancé

Base jetable du port 55077, `IGNORER_HORAIRES=oui`, `node --test --test-concurrency=1`, fichier par fichier.

| Fichier | Résultat |
|---|---|
| `tests/socle/jours-des-badges.test.ts` | 23 sur 23 |
| `tests/socle/planificateur.test.ts` | 12 sur 12 |
| `tests/socle/badges.test.ts` | 37 sur 37 |
| `tests/socle/planificateur-sans-base.test.ts` | 5 sur 5 |
| `tests/socle/coupure-sans-base.test.ts` | 24 sur 24 |
| `journal` | **Pas lancé : il n'existe aucun fichier de test de ce nom** dans `tests/socle`. Les deux lignes de journal sont tenues par `jours-des-badges` (le vrai démarrage) et `planificateur`. |
| Sonde en base de la fenêtre de 0021, 1 332 cas | tous justes |
| SHA-256 de `0015-departs.sql` | conforme, deux fois |

Nettoyage fait : base arrêtée et effacée, `(copie de sonde de la revue)` effacé. `(copie de l’intégration 3)` n'a reçu aucune écriture : tête `3529ab1`, arbre propre hors `jeu/node_modules`.

## Limites

- La sonde de la fenêtre rejoue la formule de la règle avec des heures données à la main. Elle n'a pas inséré par le vrai ménage : cela, les tests de l'auteur le font, sur quelques dates.
- L'ordre « rappel de `listen` avant toute demande » est lu dans le code et tient au fonctionnement connu de Node. Je ne l'ai pas joué dans un vrai processus.
- Le comportement de Scalingo à l'arrêt (délai entre la bascule et le `SIGTERM`) reste supposé.
- Je n'ai pas rejoué les contre-épreuves de l'auteur, ni lancé la série entière, `tsc`, `controle` ou les tests du navigateur.
- Je n'ai pas vérifié si une requête de la note peut rester bloquée sans fin faute de délai sur la connexion. Ce risque existait avant la correction et ne touche pas le message.
- Les tests du diff ont été lus par leurs titres et par les passages qui touchent la note, pas ligne à ligne.
- Second regard sur un autre modèle, pas regard indépendant.
