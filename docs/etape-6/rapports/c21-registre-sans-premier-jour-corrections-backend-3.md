<!-- Correction de la troisième revue, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la correction de la troisième revue

La correction est faite et commitée : **`fb5f2eb7`**, au-dessus de `6fbe7dd1`, sur la branche `worktree-agent-a17bdc22ce817156b`. Tous les contrôles passent, y compris les tests avec base. Rien n'est poussé ni fusionné, et je n'ai touché ni `main`, ni `mise-en-ligne`, ni `gh-pages`.

## Constat 1 : deux inscriptions avant une seule mise en ligne

**Dans le code.** La ligne « Échéance » d'une inscription se termine maintenant par une phrase fixe : **« Si une inscription précédente n'est pas encore en ligne, l'échéance est celle de son rang. »** Elle s'ajoute aussi à la ligne « échéance passée ». Elle ne paraît que s'il y a des textes nouveaux, donc au moment d'une inscription. Elle paraît aussi avec `--comptes`.

**Le test du scénario** (sans base, avec les vraies bornes) :
- **Le vendredi 15 janvier à 10h**, le jour 32 est inscrit. L'outil donne « avant le jeudi 21 janvier 2027 à 17h30 », suivi de la phrase.
- **Le samedi 16 à 10h**, le jour 33 est inscrit. L'outil donne « au rang 33 : à mettre en ligne avant le vendredi 22 janvier 2027 à 17h30 », suivi de la phrase.
- La phrase rappelle que l'échéance du rang 32 tient tant que le jour 32 n'est pas en ligne.

**Dans `FORMAT.md` :**
- **Une seule inscription de textes nouveaux par mise en ligne.** Sinon, l'échéance est celle du plus petit rang pas encore en ligne. L'exemple du jour 32 et du jour 33 y est écrit.
- **Le mineur 1 de la revue** : l'échéance se lit à la passe d'inscription, ou plus tôt si une passe suivante le dit.
- **Le prix est écrit** : une échéance manquée, c'est un soir sans texte nouveau, à coup sûr.

## C26

Mes commentaires de code disaient déjà « un vote antérieur au premier jour ». `FORMAT.md` portait deux phrases inexactes, corrigées :
- **La ligne C26 du tableau** disait « antérieure au premier jour du test, à l'import seulement ». Elle dit maintenant : un vote antérieur au premier jour du jeu, quel que soit le rang du texte. La lecture « au jour où le texte s'ouvre » est la voie 2 de D-181 point 3, ni décidée ni construite.
  - C26 bloque à l'import, avec le premier jour du serveur.
  - Il bloque aussi à l'outil, avec `--premier-jour`, ou sinon avec le 21 décembre, la date la plus tôt.
- **La phrase « `--premier-jour` fait tourner C26 et C27, qui sinon n'attendent que l'import »** était fausse depuis les bornes. Elle est corrigée.

La parenthèse de D-185 point 3 sur C26 est dans votre brouillon de `docs/decisions.md` : je ne l'ai pas touchée. Il faut la corriger avec la formulation de la revue.

## Les chiffres des contrôles, sur `fb5f2eb7`

| Contrôle | Résultat |
|---|---|
| tsc, `tsconfig.json` | code 0 |
| tsc, `tsconfig.interface.json` | code 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » ; vrai lot : 34 textes, OK, C27 : 2 confirmés ; aucun registre |
| Tests sans base, règles et interface | 503 tests, 74 suites, 503 réussis, 0 échec |
| `IGNORER_HORAIRES=oui npm run -s test:socle` (base sur 127.0.0.1:54329, ni démarrée ni arrêtée) | 1 480 tests, 209 suites, 1 479 réussis, 0 échec, 1 sauté |

Le nombre de tests ne bouge pas : le scénario s'ajoute à un test existant.

Les sorties sont dans `(scratchpad) backend-controle-4.txt`, `(scratchpad) backend-sans-base-4.txt` et `(scratchpad) backend-socle-4.txt`.

## Limites

- **La phrase fixe rappelle la règle, elle ne la fait pas respecter.** L'outil ne sait pas ce qui est en ligne. Tenir la règle d'une inscription par mise en ligne revient à la procédure de Contenu et au porteur.
- **Au simple contrôle après l'inscription**, l'échéance reste prudente : elle tombe plus tôt que nécessaire, jamais plus tard. La vraie date se lit à la passe d'inscription.
- **La marge de 30 minutes reste une hypothèse** : la durée d'une mise en ligne n'est pas mesurée.
- **`entrees.py` et la procédure de Contenu ne sont pas vérifiés**, car le dossier m'est interdit.
- **Tout repose sur un premier jour au 21 ou au 22 décembre.**
