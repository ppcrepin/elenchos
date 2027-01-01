<!-- Contenu, 1er janvier 2027 : la version 4 appliquée (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

La version 4 est appliquée à la vraie table. Le premier soir vide passe au plus tôt du jour 32 au jour 34. Un nouveau constat, non bloquant, est à trancher d'ici l'échéance (point 3).

**1. Ce que j'ai changé** (dossier caché, rien commité)
- `table.json` : les trois cases de la rotation, sorte inchangée (amendement adopté, sans suppression).
  - Jour 32 : de P1 à EM1, avec le candidat avancé, « à lire ».
  - Jour 39 : de P0 à P1, à pourvoir.
  - Jour 52 : de EM1 à P0, à pourvoir.
- `table.md` régénéré par `outils/table_md.py` : 3 lignes et le compte des états changent.
- `controles.md` régénéré : il a une ligne de plus (point 3). Le lot et les fiches n'ont pas bougé.
- Repli prêt à appliquer : `notes/d196/table-repli-32-33.json` (points 4 et 5).
- `ETAT.md` : une entrée avec les conditions (a), (b) et (d), le repli, l'échéance et le nouveau constat.
- Je n'ai pas ouvert les dossiers des essais.

**2. Échéance de la condition (a)** : sort final du candidat avancé et ses quatre vérifications.
- Premier jour le 21 décembre : **jeudi 14 janvier 2027** (le jour 32 tombe le jeudi 21 janvier).
- Premier jour le 22 décembre : **vendredi 15 janvier 2027** (le jour 32 tombe le vendredi 22 janvier).
- Sinon, on passe au repli à cette même date.

**3. Nouveau constat, à trancher avec la condition (a)**
- Le candidat avancé fait passer sa commission à 7 textes dans une fenêtre de 28 jours, au lieu de 6 au plus (règle C25).
- `construire.py` le classe « à confirmer », pas bloquant.
- Un septième texte n'est permis que sur une grande tension, à désigner dans `confirmations.json` parmi les textes que le contrôle liste. Il faut aussi que la commission ne puisse pas revenir à six ; c'est le cas, faute d'autre candidat pour ce jour.
- Un second texte du même budget au jour 33 ferait aussi 7 dans sa propre fenêtre.
- Il faut donc choisir : confirmer ce septième texte, ou prendre le repli.

**4. Condition (d)**
La rotation crée deux paires de cases vides, de même tension et de même sens, à deux jours d'écart :
- jours 39 et 41 ;
- jours 50 et 52.

Trois paires de ce genre existaient déjà avant. L'entrée d'`ETAT.md` les distingue.

**5. Comptes des contrôles**
- `construire.py` sur la table appliquée (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 50 à confirmer. Avant : 49 ; la seule ligne de plus est celle du point 3. Lot et fiches identiques au dépôt.
- Comptes sur 56 jours, par tension et par sens : inchangés. Aucun écart de sens ne grandit sur les fenêtres qui partent du jour 1 ; celui de EM baisse de 2 à 1. Aucune tension deux jours de suite.
- `construire.py` sur le repli : 34 textes, 0 bloquant, 49 à confirmer ; aucun écart de sens ne grandit ; premier soir vide au jour 33.
- `cas_communs.py` : 72 cas, 402 clés, 669 écarts, 97 constats attendus, tout concorde.
- `npm run -s controle` : OK, relancé après l'inscription dans `ETAT.md`.

Le fichier de repli est fait sur la table d'avant la version 4. Si la table change d'ici l'échéance, il faudra refaire l'échange à la main sur la table du moment ; c'est écrit dans `ETAT.md`.
