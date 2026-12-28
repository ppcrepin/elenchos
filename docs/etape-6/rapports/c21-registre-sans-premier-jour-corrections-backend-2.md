<!-- Corrections de Back-end, second tour, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : les corrections de la seconde revue

Les quatre corrections sont faites, avec leurs tests, et tous les contrôles passent, y compris les tests avec base. Le vrai lot ne tombe pas dans le cas de R1. Dernier commit : **`6fbe7dd1`**, au-dessus de `bfa4bc65`, sur la branche `worktree-agent-a17bdc22ce817156b`. Rien n'est poussé ni fusionné, et je n'ai touché ni `main`, ni `mise-en-ligne`, ni `gh-pages`.

## R1 : C27 avec les deux bornes

**Fait.**
- **La règle.** Sans premier jour, l'outil juge C27 avec le 21 et avec le 22 décembre. Il garde la réunion des constats. Un même texte peut donc demander deux confirmations : « plus de 18 mois » avec une date, « plus de 30 mois » avec l'autre. Le plafond du cinquième se compte avec la date qui relève le plus de textes.
- **C26 ne change pas.** Il se juge avec le 21, la date la plus exigeante pour lui.
- **Textes corrigés.**
  - Le commentaire « chacune, la plus exigeante des deux » est corrigé dans `controles-textes.ts`, et dans l'outil.
  - `FORMAT.md` est mis à jour.
  - La ligne de l'outil dit maintenant : « Dates : C26 avec la borne la plus tôt du premier jour (2026-12-21), C27 avec les deux (2026-12-21 et 2026-12-22). »
- **Le test.** Le texte du rang 30, voté le 20 juillet 2024, est relevé :
  - deux fois sans premier jour : `vote.date:30-mois` et `vote.date` ;
  - à 18 mois seulement avec `--premier-jour 2026-12-21` ;
  - à 30 mois seulement avec `--premier-jour 2026-12-22`.
  - Avec les deux confirmations de Contenu, l'inscription passe. Avec une seule, l'une ou l'autre, elle échoue.

**Le vrai lot, en codes et en nombres** (`npm run -s controle`) :

| Passe | Code | Lot | C27 |
|---|---|---|---|
| `--premier-jour 2026-12-21` | 0 | 34 textes, OK | 2 confirmés |
| `--premier-jour 2026-12-22` | 0 | 34 textes, OK | 2 confirmés |
| Sans premier jour (les deux bornes) | 0 | 34 textes, OK | 2 confirmés |

La réunion des deux bornes ne donne aucun constat de plus. Le vrai lot ne tombe donc pas dans le cas de R1.

## R2 : l'échéance remplace la note

**Fait.** La note « à ne pas mettre en ligne aujourd'hui » n'existe plus. Une ligne « Échéance » la remplace. Elle se calcule à chaque passe de l'outil, simple contrôle compris, à l'heure de la passe. Elle ne dépend pas de l'heure de l'inscription.
- **L'échéance d'un rang.** C'est l'ouverture de son jour avec la date la plus tôt, moins 30 minutes. Pour le jour 32 : « à mettre en ligne avant le jeudi 21 janvier 2027 à 17h30 ».
- **Une fois l'échéance passée**, l'outil écrit : « attendre le vendredi 22 janvier 2027 à 18h00 (l'ouverture de son jour avec la date la plus tard), puis le déclarer sauté (--sautes) ».
- **Les tests aux heures qui l'encadrent**, à l'inscription comme au simple contrôle :

| Heure de la passe | Ce que dit l'outil |
|---|---|
| 20 janvier, 10h | « avant le jeudi 21 janvier à 17h30 » |
| 21 janvier, 17h29 | « avant le jeudi 21 janvier à 17h30 » |
| 21 janvier, 17h31 | échéance passée : attendre le 22 à 18h00, puis déclarer sauté |
| 21 janvier, 18h01 | échéance passée : attendre le 22 à 18h00, puis déclarer sauté |
| 22 janvier, 17h59 | échéance passée : attendre le 22 à 18h00, puis déclarer sauté |
| 22 janvier, 18h01 | l'outil échoue et demande de déclarer le texte sauté (mineur 1) |

**Deux écarts avec votre consigne :**
- **Le rang choisi.** Lue mot pour mot, « le plus petit rang inscrit dont le jour n'est pas ouvert avec la date la plus tard » désigne toujours un rang déjà ouvert avec la date la plus tôt. La raison : les deux bornes n'ont qu'un jour d'écart. La consigne prendrait donc toujours la branche « déjà ouvert ».
  - J'ai lu « inscrit » comme « qui entre ou change par rapport au registre lu sur le disque ». C'est le cas d'une inscription, ou d'un contrôle avant l'inscription.
  - Quand rien ne diffère, au simple contrôle après l'inscription, l'outil ne sait pas ce que la version en ligne porte déjà. Il écrit alors l'échéance pour tout texte qui entrerait, à partir du premier rang encore à temps. Elle peut tomber plus tôt que nécessaire, jamais plus tard.
  - Exemple, le 20 janvier à 12h, après l'inscription du jour 32 : l'outil donne l'échéance du rang 31 ou après, le mercredi 20 à 17h30. Pour le rang 30, il dit d'attendre le 20 à 18h00, puis de déclarer sauté.
- **« Déclarer sauté ou attendre » devient « attendre, puis déclarer sauté ».** L'outil refuse un texte sauté tant que son jour n'est pas ouvert avec la date la plus tard. Déclarer sauté tout de suite n'est donc pas possible.

## Mineur 1 : un texte sans ligne à un jour ouvert

**Fait.** Sur un registre lié au serveur, prenons un texte sans ligne à son rang, dont le jour est ouvert avec la date la plus tard. L'outil échoue, au contrôle comme à l'inscription, et demande de le déclarer sauté : « textes sans ligne à leur rang, dont le jour est ouvert avec la borne la plus tard du premier jour (…) : à déclarer sautés (--sautes) ». Cela dit qu'un jour est ouvert, pas qu'un texte est servi.

## Mineur 2 : le texte servi corrigé porte un erratum

**Fait, avec base.** Le texte du rang 10, déjà servi, est corrigé de deux façons :
- **Son vote, avec un erratum « revele ».**
  - Avec le registre d'avant, l'import le refuse : « registre des entrées en retard ».
  - L'outil le rejuge, et le jugement bloque, car une forme penche. Rien n'est inscrit.
- **Son titre, avec un erratum « repondu »**, qui lui donne un premier mot qu'aucun autre texte ne porte.
  - Avec le registre d'avant : refusé.
  - Réinscrit par l'outil, il est importé à 10h. C30 accepte l'erratum, hors de la plage de 15h à 19h.

## Vos deux questions

- **Une correction de la règle 20 qui change une forme d'un texte servi, et que le rejugement de l'outil laisse passer, est inscrite et importée.** L'outil récrit sa ligne avec la nouvelle clé, le registre suit, et le serveur l'importe si C30 accepte l'erratum. Il n'y a pas de « registre des entrées en retard ». Seule une correction que le rejugement bloque ne part jamais. Les deux cas sont testés avec base (mineur 2).
- **`entrees.py` ne devrait pas bloquer un texte dont le jour est passé.** D-164 point 2, deuxième tiret, tient pour les outils de Contenu : ils signalent, le serveur tranche. Rien ne passe pour autant :
  - l'outil du serveur (`controle-textes.ts --inscrire-entrees`) refuse d'inscrire ;
  - l'import refuse un registre en retard.
  - En revanche, l'outil du serveur bloque lui-même, pour une forme, un texte servi qu'il rejuge (c'est la limite de D-185 point 4). Si l'on range cet outil parmi « les outils de Contenu », puisque Contenu le lance, D-185 doit dire qu'il s'écarte de ce tiret.

## Pour D-185 (les précisions de la seconde revue)

- **Point 3.** La règle est maintenant la ligne « Échéance » : l'import finit avant l'échéance lue à la dernière passe, sinon il attend l'ouverture avec la date la plus tard, et le texte est déclaré sauté. La note n'existe plus.
- **Point 1.** Le socle exige `--phrase-attendue`, sauf avec `--phrase-fixe null`.
- **C27 se juge avec les deux bornes**, et un texte peut demander deux confirmations.

## Les chiffres des contrôles, sur `6fbe7dd1`

| Contrôle | Résultat |
|---|---|
| tsc, `tsconfig.json` | code 0 |
| tsc, `tsconfig.interface.json` | code 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » ; vrai lot : 34 textes, OK, C27 : 2 confirmés ; aucun registre |
| Tests sans base, règles et interface | 503 tests, 74 suites, 503 réussis, 0 échec |
| `IGNORER_HORAIRES=oui npm run -s test:socle` (base sur 127.0.0.1:54329, ni démarrée ni arrêtée) | 1 480 tests, 209 suites, 1 479 réussis, 0 échec, 1 sauté |

Les sorties sont dans `(scratchpad) backend-controle-3.txt`, `(scratchpad) backend-sans-base-3.txt` et `(scratchpad) backend-socle-3.txt`.

## Limites

- **L'échéance n'est précise qu'au moment de l'inscription**, et seulement par rapport au registre lu sur le disque. Au simple contrôle, elle est prudente : elle vaut pour tout texte qui entrerait. Elle doit être lue à la dernière passe avant la mise en ligne, le jour même.
- **La marge de 30 minutes est une hypothèse.** Je ne connais pas la durée réelle d'une mise en ligne chez Scalingo, fabrication et redémarrage compris.
- **L'outil ne signale toujours pas un texte servi qui change**, à un jour ouvert avec la date la plus tard. C'est voulu : il ne dit jamais ce qui est servi. Le serveur refuse ce lot (C30 ou « registre des entrées en retard »), et seule la vérification du porteur le fait voir.
- **La réunion de C27 peut demander à Contenu une confirmation inutile.** Le serveur, réglé sur une seule date, n'en demandera qu'une. L'autre donnera chez lui une simple note « confirmation sans objet », qui ne bloque rien.
- **`entrees.py` n'est pas vérifié.** Les cas communs ne changent pas dans ce commit, et le test qui les compare au fichier passe.
- **Tout repose sur un premier jour au 21 ou au 22 décembre.**
- **Votre rapport précédent n'est pas modifié**, car il est hors de mon worktree. Les deux phrases à remplacer sont dans mon rapport des premières corrections.
