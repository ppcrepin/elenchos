<!-- Contenu, 1er janvier 2027 : la table A1 non appliquée (conditions de Game design) ; interne, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Condition 1.** Aucun texte de la tension « indépendance ou ouverture », sens 1, ne peut prendre ces deux cases. Dans le stock, tous les textes qui se lisent dans cette tension sont de sens 0. Les deux seuls qui pourraient se lire en sens 1 tombent : l'un a un auteur qui a déjà un texte du même dossier au lot ; l'autre n'a aucune raison « contre » sur le fond.

**Résultat : je n'ai pas appliqué la table.** `table.json`, `table.md` et le lot sont inchangés (vérifié avec `git status`).
- **Première case : aucun candidat ne passe la condition 2.**
  - La piste principale n'a aucune raison « contre » en nom propre sur l'objet du vote. Dans le passage, ce côté n'a que deux interventions de procédure. Dans la discussion de l'article, il n'a que le rapporteur et le président de commission, tous deux exclus, et ils parlent d'un autre amendement.
  - Les trois autres pistes de ce sens tombent aussi :
    - la première : son auteur a déjà un texte du dossier au lot (D-196 point 3) ;
    - la deuxième : même dossier qu'un texte du lot placé deux jours plus tôt, et tension douteuse ;
    - la troisième : elle ne porte sur aucun pouvoir de contraindre.
  - La case revient donc à la règle de priorité, sans forcer.
- **Seconde case : passe, avec une réserve.**
  - Côté « pour », les raisons défendent le pouvoir de punir.
  - Côté « contre », il faut écarter les raisons qui invoquent la protection de personnes contre la mesure. Il faut choisir parmi celles qui n'invoquent pas la sécurité, d'au moins deux groupes.
  - Le sort final de la mesure reste à établir (D-073 point 7).
  - Le repli ne passe pas : côté sécurité, il ne défend que la protection de personnes.
- **La seconde case seule ferait un bloquant.** Sans la première, elle déséquilibre la tension visée sur la table entière : 5 textes de sens 0 pour 3 de sens 1. `construire.py` le signale en bloquant C23 sur une copie de la table (`(scratchpad) contenu-41/a1/table-39-seul.json`). D-097 point 1 interdit de créer ce déséquilibre. J'ai donc appliqué les deux cases ensemble, ou aucune.
- **Point ouvert, non examiné ici.** Pour la première case, la règle de priorité veut passer à la tension suivante qui a un texte propre. Cela reviendrait à redistribuer la case ailleurs, ce qui passe par Game design. Sinon, la proposition revient si un candidat de sens 1 apparaît : votes de janvier, ou Assemblée précédente (ce dossier est celui de l'autre agent, je n'y ai pas touché).

**Ce que j'ai changé : une seule entrée ajoutée à `ETAT.md`** (`jeu/textes/a-ne-pas-ouvrir/ETAT.md`). Elle contient :
- la ligne de la condition 1 ;
- le critère de la condition 2, écrit pour toute case redistribuée vers cette tension ;
- le plafond : cette tension ne reçoit plus de case redistribuée avant que ses mots soient fixés ;
- le motif de chaque piste écartée et la raison du refus ;
- le paquet A des lectures à l'aveugle de l'étude des mots : aucune case n'y entre aujourd'hui, et les deux y entreront si la table est appliquée plus tard.

Les deux tables proposées restent dans `notes/d196/` comme trace. Aucun commit. Aucun dossier des essais ouvert.

**Comptes des contrôles** (sur la table inchangée) :
- `construire.py` (premiers jours 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer. Lot, fiches et contrôles identiques à ceux du dépôt.
- `cas_communs.py` : 72 cas, 402 clés, 669 écarts, 97 constats attendus, tout concorde.
- `npm run -s controle` : OK.

**Avant toute entrée au lot d'un texte de la seconde case :**
- les quatre vérifications (D-071) restent à lancer : fidélité, annotation à l'aveugle (paquet A puis B), relevé des votes indépendant, recoupement ;
- la liste datée des candidats déclarés, condition de Juridique pour un troisième texte de dossier, n'existe pas encore : elle reste à vérifier.
