<!-- Contenu, 1er janvier 2027 : la rotation à quatre cases appliquée (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

La rotation à quatre cases est appliquée à la vraie table, et tous les contrôles passent sans constat nouveau. Rien n'est commité, et je n'ai pas ouvert les dossiers des essais.

**1. Ce qui a changé**
- J'ai d'abord vérifié que la copie d'essai ne différait de la table en vigueur que par les quatre cases (jours 32, 39, 41 et 44). Tout le reste était identique, y compris la table des groupes.
- Les cases après application, de sorte inchangée :
  - jour 32 : S0, « à lire » ;
  - jour 39 : P1 ;
  - jour 41 : P0 ;
  - jour 44 : P1.
- Seul le début des sujets de ces quatre cases a changé : « essai » devient « rotation retenue par Game design ».
- `table.md` est régénéré. `controles.md` est régénéré lui aussi, mais reste identique à celui du dépôt.
- La table d'avant la rotation est gardée dans `notes/d196/table-avant-rotation.json`, jour 33 corrigé compris. Pour défaire la rotation sans calcul, il suffit de la recopier sur `table.json`, puis de relancer `table_md.py` et `construire.py`. La marche à suivre est dans `ETAT.md`.

**2. Comptes des contrôles**
- `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer.
  - Lot et fiches identiques au dépôt.
  - Aucun constat nouveau, et pas de septième texte de commission.
- Aucun écart de sens ne grandit sur les fenêtres qui partent du jour 1.
- La table d'avant, passée à `construire.py` : 0 bloquant, 49 à confirmer.
- `cas_communs.py` : 72 cas, 402 clés, 669 écarts, 97 constats attendus, tout concorde.
- `npm run -s controle` : OK, relancé après l'inscription dans `ETAT.md`.

**3. Inscrit dans `ETAT.md`**
- La condition de Game design : le candidat du jour 32 doit être prêt le **jeudi 14 janvier 2027**, ou le **vendredi 15** si le premier jour était le 22 décembre. Prêt veut dire trois choses :
  - son sort final est établi ;
  - il a passé les quatre vérifications ;
  - il a été lu dans le paquet A.
- Sinon, on défait la rotation : la case S revient à son ancien jour. Laisser le jour 32 vide ne suffit pas.
- Si seul le candidat du jour 33 échoue, on garde la rotation.
- J'ai aussi noté le point que Game design veut revoir plus tard, sans en faire une condition.

**4. Le point à confirmer : confirmé, pour le stock seul**
- Rotation défaite : premier soir vide au **jour 32**, le 21 ou le 22 janvier. Le jour 32 y est une case sans aucun candidat.
- Rotation gardée, seul le candidat du jour 32 prêt : **jour 33**, le 22 ou le 23 janvier.
- Rotation gardée, les deux candidats prêts : **jour 34**, le 23 ou le 24 janvier. Le jour 34 n'a aucun candidat dans les deux tables.
- Un texte venu d'une autre source pourrait remplir l'un de ces soirs et reculer ces dates.
- Si le candidat du jour 32 échoue alors que celui du jour 33 est prêt, le premier soir vide reste au jour 32, puisque la rotation est défaite.
