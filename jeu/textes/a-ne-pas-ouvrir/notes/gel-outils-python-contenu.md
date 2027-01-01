<!-- Contenu, 1er janvier 2027 : le gel des soirs vides dans les outils Python (D-202), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

Les outils Python du registre connaissent maintenant le gel des soirs vides, et les cas communs concordent sur les deux fichiers. Trois fichiers sont modifiés, dans `jeu/textes/a-ne-pas-ouvrir/outils/` ; rien n'est commité, et je n'ai rien écrit dans `wt-soir`.

**1. Ce qui a changé**
- **`entrees.py`**
  - Deux constantes : 30 minutes de marge et 2 jours de tolérance.
  - Une nouvelle fonction, `jour_du_gel(maintenant)`, qui donne le jour de jeu une demi-heure après l'heure du contrôle. Vérifié à l'heure de Paris :
    - 17h29 donne le jour même ;
    - 17h31 et 17h59 donnent le lendemain ;
    - à 18h01, le jour de jeu et le jour du gel sont tous deux le lendemain.
  - `juger_les_entrees` et `c21` prennent un argument facultatif `jour_du_gel`.
  - Un texte déclaré sauté dont le jour n'est pas encore ouvert est accepté, sans être jugé ni compté, si son jour de jeu (premier jour + rang) tombe au plus 2 jours après le jour du gel. Sinon, le bloquant « sauté avant son jour » reste.
  - Sans jour du gel valable, ou sans premier jour, la règle d'avant s'applique.
- **`cas_communs.py`** : l'outil lit la clé facultative `jourDuGel` du cas et la passe à C21.
- **`construire.py`**
  - Sans `--jour-de-jeu`, le jour de jeu et le jour du gel sont lus sur l'horloge, à la même heure, celle du contrôle.
  - Avec `--jour-de-jeu` seul, le jour du gel est ce jour-là : c'est la lecture la plus stricte, puisque l'heure n'est pas connue.
  - Nouvelle option `--jour-du-gel AAAA-MM-JJ`. Elle exige `--jour-de-jeu`, et sa date doit être le jour de jeu ou le lendemain ; sinon l'outil s'arrête avec un message.
  - La ligne C21 des contrôles donne aussi le jour du gel.
  - L'explication de « sauté avant son jour » et l'aide de l'outil sont mises à jour.

**2. Comptes**
- `cas_communs.py` sur le fichier du dépôt : 72 cas, 402 clés, 669 écarts, 97 constats attendus, tout concorde.
- `cas_communs.py` sur le fichier en revue (l'outil accepte un chemin ; lu dans `wt-soir`, sans rien y écrire) : 74 cas, 412 clés, 689 écarts, 98 constats attendus, tout concorde.
- Contre-épreuve : sur une copie de ce fichier sans la clé `jourDuGel`, le cas « saute-fige-par-le-gel » ne concorde plus (1 écart). La clé est donc bien lue et utilisée.
- `construire.py` sur la table en vigueur (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques au dépôt.
- Essai de l'outil avec un petit registre de test, dans le scratchpad :
  - avec les deux options, la ligne C21 donne le jour de jeu et le jour du gel ;
  - sans option, l'outil lit les deux jours sur l'horloge ;
  - `--jour-du-gel` seul est refusé, comme un jour du gel trop loin du jour de jeu.
- `npm run -s controle` : OK.

**3. Limite**
Le chemin « sauté accepté par le gel » n'est testé que par les cas communs. Aucun vrai registre n'existe dans le dépôt : `construire.py` ne lit un registre que s'il en trouve un à côté du lot ou si on lui en donne un avec `--entrees`.
