<!-- Contenu, 1er janvier 2027 : proposition de redistribution des premières cases sans candidat (passe 41, suite). Interne, dossier caché. Rien d'appliqué, rien de commité. -->

# Reculer le premier soir vide : proposition de redistribution (non appliquée)

**Demande.** L'orchestrateur veut reculer le premier soir vide (D-200 point 5). Il faut redistribuer les premières cases sans candidat à partir du jour 32, selon la règle de priorité de D-097 point 1. La tension dont les mots sont à l'étude (S, D-184) ne reçoit plus de case redistribuée : c'est le plafond de Game design. Une ébauche des essais ne sert qu'en dernier recours.

## 1. Ce que donne la règle de priorité, case par case

Toutes les premières cases sans candidat sont des amendements adoptés, sans suppression : jours 32, 34, 36, 37 et 39. La sorte est tirée (D-171) et ne change pas. Dans le stock des amendements adoptés, hors S, il ne reste que deux sources :
- des amendements adoptés de la sécurité sociale 2026, dont le sort final reste à établir (D-073 point 7) ;
- 5803, un amendement de suppression déjà prévu au jour 53.

Tout le reste tombe sur une règle (passe 41, `notes/rapport-contenu-41-leviers.md`, partie 1).

- **Premier rang : SO, sens 1.** Aucun amendement adopté (condition 1 de la passe précédente).
- **SO, sens 0 : exclu.** SO est à 4 contre 3 sur 56 jours : un sens 0 de plus ferait un bloquant C23.
- **Tension la plus en retard sur sa cible : S.** Plafond.
- **Puis SO** : même impasse qu'au-dessus.
- **Puis EP.** La seule piste adoptée hors S vient de la sécurité sociale 2026 et n'est pas lue. Au jour 32, un EP toucherait le jour 33, déjà EP sens 0 : C24 l'interdit.
- **Puis les petites tensions (EM, T).** Elles n'ont pas de texte adopté neuf. Le seul texte propre est 3492, EM sens 1, déjà prévu au jour 52.

**Conclusion.** La règle de priorité ne trouve aucun texte neuf pour ces cases. Le seul levier qui recule le premier trou est une **permutation** : on déplace vers les premiers jours des cases qui ont déjà un candidat, et le trou part plus tard. Les comptes par tension et par sens ne bougent pas. Seules la tension et le sens changent de jour, et la sorte de chaque jour reste celle du tirage. J'ai vérifié que les cases échangées ont la même sorte : adopté, amendement, sans suppression, mêmes formes.

## 2. Les deux versions proposées

Copies de `table.json` : `notes/d196/table-redistribution-v4.json` et `-v5.json`, avec les mêmes fichiers dans le scratchpad (`contenu-41/redis/`). La vraie table est intacte.

**Version 4 : rotation de trois cases.**

| Jour | Avant | Proposé | Candidat |
|---|---|---|---|
| 32 | P1, sans candidat | EM1 | 3492, venu du jour 52 : lu, sous condition du sort final (sécurité sociale 2026, première lecture) |
| 39 | P0, sans candidat | P1 | aucun (le sens 1 du jour 32 descend ici) |
| 52 | EM1, 3492 | P0 | aucun (le sens 0 du jour 39 descend ici) |

Une simple permutation entre les jours 32 et 52 est écartée. Elle fait grandir l'écart de sens de P sur les fenêtres qui partent du jour 1 : 1 devient 2, contraire à D-097 point 3. La rotation par le jour 39 l'évite.

**Premier soir vide : jour 34**, le 23 janvier si le premier jour est le 21 décembre, le 24 s'il est le 22. On gagne deux soirs.

**Version 5 : la version 4, plus un échange entre les jours 34 et 44.**

| Jour | Avant | Proposé | Candidat |
|---|---|---|---|
| 34 | L0, sans candidat | S0 | 1985 (repli 5720), venu du jour 44 : lu dans la tension et le sens |
| 44 | S0, 1985 | L0 | aucun |

**Premier soir vide : jour 35**, le 24 janvier si le premier jour est le 21 décembre, le 25 s'il est le 22. On gagne trois soirs.

**Après le jour 35.** Le jour 35 est un amendement rejeté. Le stock des rejetés est grand, mais il n'a pas été lu hors des tensions déjà prévues. Une piste en EP sens 1 y passerait sans bloquant : EP passerait de 9 à 10, à 5 contre 5. Elle reste à chercher.

Les jours 36 et 37 sont des amendements adoptés, et le stock n'a rien pour eux hors S. Avec le stock seul, le premier soir vide ne peut donc pas dépasser le jour 36 (le 25 ou le 26 janvier). Au-delà, il faut l'Assemblée précédente ou des raisons de commission.

## 3. Équilibres (les deux versions)

- **Nombre de textes par tension sur 56 jours : inchangé.** S 7, SR 10, EP 9, SO 7, P 7, L 7, EM 5, T 4.
- **Sens par tension sur 56 jours (E9, C23) : inchangé.** Aucun constat sur la table entière.
- **Plus grand écart de sens sur les fenêtres qui partent du jour 1** (D-097 point 3, `contenu-41-scripts/ecarts41.py`) : il ne grandit pour aucune tension. Celui de EM baisse, de 2 à 1.
- **Jamais deux jours de suite la même tension (C24)** : aucun constat. Les voisinages sont 31 SR1, 32 EM1, 33 EP0, 34 S0 (v5) ou L0 (v4), 35 SR0, puis 38 L0, 39 P1, 40 SO1, puis 43 T0, 44 L0 (v5), 45 EM0, puis 51 T1, 52 P0, 53 SR0.
- **`construire.py`** (P = 21 et 22, `--en-ligne 27`), sur les deux copies : 34 textes, 0 bloquant, 49 à confirmer. Les contrôles sont identiques à ceux du dépôt, hors en-têtes. Le lot est identique à `lot-test.json`. La mesure du côté (D-171 point 3) est inchangée, puisque les issues ne changent pas.

## 4. Ce que Game design doit juger

1. **Une permutation est-elle une redistribution au sens de D-196 point 1 ?** Elle ne change aucun compte. Elle déplace seulement des tensions d'un jour à l'autre.
2. **Le plafond et la version 5.** La case S0 avance de dix jours, sans qu'aucun texte S soit ajouté. Le plafond l'interdit-il ? Si la version 5 passe, la case entre dans le paquet A des lectures à l'aveugle (D-184), comme prévu pour 1985. L'ébauche d'essai qui tient ce S0 sert de dernier recours au jour 34 et non plus au jour 44.
3. **Deux textes du même budget deux soirs de suite** (jours 32 et 33, sécurité sociale 2026). L'équipe s'imposait 14 jours entre deux textes d'un budget, par prudence : ce n'est pas une décision. Le plafond de quatre tient, avec T10 au jour 8. Il faut aussi vérifier à l'écriture que D-073 point 8 tient : aucun député avec une raison les deux soirs.
4. **1985 au jour 34.** Ce serait le deuxième texte de son dossier, quatre jours après le premier (jour 30). Aucune règle n'impose d'écart entre deux textes d'un dossier, et le lot a déjà des écarts d'un et de deux jours. Le vote a plus de 18 mois : il compte dans le cinquième.
5. **Le prix.** Le nombre de soirs vides ne change pas : les trous descendent aux jours 39, 44 et 52. Ils laissent plus de temps à l'Assemblée précédente et aux votes de janvier, mais ces jours devront être remplis eux aussi.

## 5. Sous condition, avant toute entrée

- **Sort final de 3492 et de 3534** (D-073 point 7). Sans lui, la version 4 ne gagne qu'un soir : le jour 32 reste vide, ou le jour 33 si l'on échange seulement 32 et 33.
- **Les quatre vérifications (D-071)** sur chaque fiche écrite : fidélité, annotation à l'aveugle (paquet A puis B), relevé indépendant du vote, recoupement par un vérificateur qui n'a pas ouvert les essais.
- **Repli plus sûr, mais plus petit** (`contenu-41/redis/table-v1.json`) : échanger seulement les jours 32 et 33. 3534 avance d'un jour et le premier soir vide passe au jour 33. C'est sans question pour Game design sur les budgets, et contrôles identiques.
