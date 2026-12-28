<!-- Quatrième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la quatrième revue de code

**Verdict : le constat 1 est fermé et rien ne bloque ; la branche est prête à fusionner après la relecture d'Apple ; il reste deux retouches de mots, sans effet sur le code.**

Revue de `fb5f2eb7` (diff seul, 133 lignes), en lecture seule. Je n'ai rien lancé : les chiffres des contrôles sont ceux que vous rapportez.

## Les quatre questions

- **Le constat 1 est-il fermé ? Oui, par la règle et son rappel.**
  - La ligne « Échéance » d'une inscription finit par la phrase fixe « Si une inscription précédente n'est pas encore en ligne, l'échéance est celle de son rang. », à temps comme échéance passée, et avec `--comptes` (`outils/controle-textes.ts`, lignes 311 à 319).
  - `FORMAT.md` et D-185 point 3 portent la règle : une seule inscription de textes nouveaux par mise en ligne.
  - L'outil ne fait pas respecter la règle : il ne sait pas ce qui est en ligne. Back-end et D-185 point 7 le disent. C'est la limite que j'avais acceptée.
- **Le test peut-il échouer ? Oui.**
  - Il joue le scénario exact : jour 32 inscrit le 15 janvier, jour 33 le 16.
  - Il attend la ligne entière du rang 33, date et phrase comprises, puis la phrase en fin de ligne avec `--comptes`.
  - Les lignes des cinq heures autour de l'échéance du jour 32 attendent aussi la phrase.
  - Retirer la phrase, ou la changer d'un mot, fait échouer le test.
- **`FORMAT.md` dit-il vrai sur C26 ? Oui.**
  - La ligne du tableau dit : un vote antérieur au premier jour du jeu, quel que soit le rang ; à l'import avec le premier jour du serveur ; à l'outil avec `--premier-jour` ou, sinon, la date la plus tôt. C'est ce que fait le code.
  - La phrase sur `--premier-jour` est corrigée aussi : sans lui, l'outil juge avec les bornes.
- **D-185 dit-il vrai sur ce commit ? Oui.**
  - Le point 3 porte ma formulation de C26, la règle d'une inscription par mise en ligne et le prix d'une échéance manquée.
  - Le point 7 décrit bien ce commit et sa limite.

## Constats restants : deux mineurs de rédaction

- **D-185 point 3, un « sinon » mal placé.** La phrase enchaîne « si une inscription précédente n'est pas encore en ligne, l'échéance est celle de son rang ; sinon il attend l'ouverture… ». Le « sinon » semble répondre à l'inscription précédente, alors qu'il répond à « l'import finit avant l'échéance ». Proposition : « Si l'échéance est manquée, l'import attend l'ouverture comptée avec la plus tard, et ce texte est déclaré sauté. »
- **`FORMAT.md`, ligne C27 du tableau.** Sa dernière colonne dit encore « à l'import » et « la borne (1) tourne aussi sans premier jour ». Depuis les bornes, C27 tourne en entier à l'outil sans premier jour. La ligne de l'outil (ligne 152) et le paragraphe des bornes le disent déjà : ce n'est qu'un reste à aligner.

## Limites

- Je n'ai rien lancé et je n'ai pas vu les sorties des contrôles.
- Je n'ai relu que le diff, le rapport de Back-end, et les points 3 et 7 de D-185. Je n'ai relu en entier ni `docs/decisions.md` ni `docs/projet.md`.
- La marge de 30 minutes reste une hypothèse, non mesurée.
- `entrees.py` et la procédure de Contenu restent non vérifiés (dossier interdit).
- Tout repose sur un premier jour au 21 ou au 22 décembre.
- Rien ici ne demande un essai avec de vraies personnes.
