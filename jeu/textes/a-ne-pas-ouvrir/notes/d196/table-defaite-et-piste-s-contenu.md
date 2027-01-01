<!-- Contenu, 1er janvier 2027 : version 4 défaite, piste d'une rotation à quatre cases (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

La version 4 est défaite et le jour 33 porte son vrai candidat : le premier soir vide reste au jour 32. Une rotation à quatre cases, essayée sur une copie, le reculerait au jour 34 ; elle attend l'avis de Game design.

**1. Ce que j'ai changé (rien commité)**
- `table.json` est revenue à son état d'avant la version 4 (`git show 93f1f9f5^:…`), identique à la copie gardée.
- Le jour 33 porte maintenant son vrai candidat, du même budget que le candidat écarté du jour 32, sous la même commission. Il est « à lire », confiance basse, sort final à établir. L'ancien candidat, lu et écarté deux fois, reste noté dans la case.
- `table.md` et `controles.md` sont régénérés.
- `notes/d196/table-repli-32-33.json` est supprimé. `git status` le montre comme suppression non commitée.
- `ETAT.md` : l'entrée de la version 4 porte maintenant en tête « défaite le même jour », avec la raison. La suite de l'entrée reste comme historique, marquée comme ne valant plus. La raison :
  - Game design refuse le septième texte de la commission.
  - Le vrai candidat du jour 33 relève de la même commission, qui a déjà 6 textes dans la fenêtre qui finit au jour 32.
  - Ni l'inversion ni le repli ne tiennent donc.
  - Mon erreur y est écrite : la table portait encore la commission de l'ancien candidat.

**Comptes des contrôles, table corrigée**
- `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer.
- Lot et fiches identiques au dépôt. `controles.md` est le même qu'avant la version 4 : le jour 33 laisse sa commission à 6 dans sa fenêtre, donc aucun constat C25.
- `cas_communs.py` : 72 cas, 402 clés, 669 écarts, 97 constats attendus, tout concorde.
- `npm run -s controle` : OK, relancé après la reprise d'`ETAT.md`.
- Premier soir vide, table en vigueur : jour 32, le jeudi 21 janvier, ou le vendredi 22 si le premier jour était le 22 décembre.

**2. Dernière piste pour le jour 32 : une rotation de quatre cases, essayée sur une copie, non appliquée**
- Les cases touchées, toutes de même sorte (amendement, même issue de vote, sans suppression) :
  - jour 32 : de P1 à S0, venu du jour 44 ;
  - jour 39 : de P0 à P1 ;
  - jour 41 : de P1 à P0 ;
  - jour 44 : de S0 à P1.
- Le candidat du jour 32 est le S0 déjà lu sous réserve à la passe précédente.
  - Son dossier n'a aucun texte au lot.
  - Je n'ai pas pris 5720 ni 1985 : ils sont du dossier du texte du jour 30, de même tension et de même sens, à deux jours.
  - Sa commission n'a pas de constat C25.
  - Il lui reste à établir son sort final (c'est une seconde délibération), à choisir le côté « contre » selon le critère déjà inscrit, et à passer les quatre vérifications.
- **Premier soir vide obtenu : jour 34**, le samedi 23 janvier ou le dimanche 24.
- Contrôles sur la copie (`notes/d196/table-echange-jour-32-essai.json`) :
  - 0 bloquant, 49 à confirmer, contrôles identiques à ceux de la table corrigée, lot identique ;
  - aucun écart de sens ne grandit sur les fenêtres qui partent du jour 1 ;
  - aucune tension deux jours de suite ;
  - jours 31 et 33 d'autres tensions.
- Variantes écartées :
  - l'échange simple des jours 32 et 44 fait grandir l'écart de sens de P, de 1 à 2 ;
  - la rotation à trois cases (32, 39 et 44) passe aussi, mais crée une paire P1 vide aux jours 39 et 41.

**Ce que Game design doit juger**
1. S0 aux jours 30 et 32, à deux jours, de deux dossiers différents.
2. S disparaît des jours 33 à 56, soit 24 jours. C'est le défaut qu'il reprochait à la version 5.
3. P revient trois fois en six jours (39, 41 et 44).
4. Si la rotation est retenue, le candidat entre au paquet A des lectures à l'aveugle.

Les dossiers des essais n'ont pas été ouverts.
