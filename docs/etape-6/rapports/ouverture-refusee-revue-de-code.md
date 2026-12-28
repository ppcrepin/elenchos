<!-- Revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture de manche refusée : la revue de code

**Verdict : OK, la correction peut être intégrée telle quelle ; aucun constat bloquant, trois constats mineurs et deux manques de test.**

Revue faite par lecture seule. Je n'ai rien lancé ni modifié.

## Réponses aux cinq questions

1. **Les deux cas sont fermés.** La manche encore présentée repart au chargement suivant. La manche qui revient plus tard dans la journée repart aussi, parce que sa marque a été retirée au moment du refus.
2. **Pas de boucle : au plus un renvoi par chargement d'Aujourd'hui.** Voir le constat 1 pour le détail, et le constat 3 pour la seule réserve.
3. **Aucun renvoi après un changement de session.** La ligne ajoutée ne renvoie rien elle-même : elle retire une marque. Le renvoi ne part qu'au dessin, sous la session en cours, pour la manche qu'Aujourd'hui lui présente.
4. **L'écart de l'auteur est sûr, et je le recommande.** La condition stricte du brief laisserait le second cas bloqué. Voir le constat 2 pour les trois autres codes.
5. **Le troisième cas est bien hors de cette correction.** Il est côté serveur et l'interface ne peut pas le fermer. Voir le constat 4.

## Constats

### Conformes

**1. L'ordre « relire, puis retirer la marque » est ce qui empêche la boucle.** (`jeu/public/ecrans/deviner.js`, lignes 285 à 294 et 646 à 656)
- Pendant la relecture, la marque est encore là et le geste est encore « occupé » : les redessins ne renvoient rien.
- Après la relecture, l'échec est noté avec l'heure de l'Aujourd'hui qui vient d'être relu. Le redessin final compare cette heure à elle-même : rien ne part.
- Seul un Aujourd'hui reçu plus tard fait repartir l'ouverture, une fois ; un nouveau refus refait le même tour.
- Si la relecture échoue (pas de réseau, ou une lecture plus récente déjà rangée), l'heure notée est l'ancienne. L'ouverture repart alors au prochain Aujourd'hui reçu, pas avant.
- Le test 1 attraperait une inversion de l'ordre : il compte une seule ouverture 600 ms après le refus.

**2. Les autres refus de la famille ne produisent aucun renvoi parasite.**
- `non_connecte` : l'état relu n'est plus celui d'un compte, `actualiser` oublie la session (`app.js`, lignes 380 à 385), la génération change, la ligne ajoutée ne fait rien.
- `mise_a_jour_requise` : même tour ; un renvoi demanderait qu'Aujourd'hui soit de nouveau servi avec la manche non ouverte, auquel cas l'ouverture est légitime.
- `introuvable` : le serveur le rend pour un cercle invalide, dont le joueur n'est plus membre, ou absent de la journée (`jeu/src/serveur/routes/deviner.ts`, lignes 634, 748, 753, 760). Aujourd'hui relu ne présente alors plus ce cercle. S'il le présentait quand même, ce serait un renvoi par chargement, pas plus.
- La garde `pour === generation` a un rôle réel : sans elle, un échec de l'ancienne session resterait noté et retarderait d'un chargement l'ouverture de la suivante dans le même cercle (deux proches sur un même téléphone).

**3. Les deux tests peuvent échouer.** La sortie de l'auteur sur `main` le montre : 2 tests, 0 réussi, 2 échoués (`(scratchpad) frontend-ouverture-rouge-main.txt`). La lecture le confirme : sans la ligne, la marque reste, la deuxième ouverture n'arrive jamais. Le serveur simulé compte bien les seuls gestes de Deviner, donc `n <= 2` refuse les deux premières ouvertures.

**4. Le troisième cas est bien côté serveur.** L'ouverture refait le tirage avec les curseurs et refuse si le plan est vide (`jeu/src/serveur/routes/deviner.ts`, lignes 637 à 639). Aujourd'hui calcule sans eux. Le rapport le dit dans ses limites.

### Mineurs

**5. Le frein ne retient qu'un cercle à la fois.** `memoire.ouvertureRatee` est une seule case. Si le serveur refusait le cercle A, présentait B, refusait B, puis présentait A de nouveau, chaque refus effacerait le frein de l'autre et les renvois s'enchaîneraient sans nouveau chargement.
- Avec un état du serveur stable, c'est impossible : Aujourd'hui présente toujours la même manche.
- Il faut un changement d'état côté serveur à chaque tour. C'est possible quelques fois dans les secondes après 18h, dans la configuration à trois cercles du deuxième cas.
- Avant la correction, la limite était « une fois par manche et par jour ». Elle est maintenant « une fois par chargement et par cercle retenu ».
- Remède si on le veut : garder les échecs par cercle (une table au lieu d'une case). Non bloquant.

**6. Le troisième cas coûte désormais trois demandes de plus par chargement, toute la journée.** Chaque retour au premier plan envoie une ouverture refusée, puis une relecture de l'état et d'Aujourd'hui. C'est borné, sans boucle. L'écran reste vide et marqué « occupé » pour VoiceOver, sans mot ni geste. C'est un argument pour traiter vite le côté serveur, et pour qu'UX dise ce que l'écran doit montrer d'ici là.

**7. Un chargement peut être « consommé » sans renvoi.** `actualiser` ne rend la main qu'après la préparation du message de 18h (`app.js`, ligne 401). Si un retour au premier plan recharge Aujourd'hui pendant ce temps, l'échec est noté avec cette heure plus récente. L'ouverture attend alors le chargement d'après. Effet : un essai manqué, rien de plus.

### Manques de test

**8. La garde de session n'a pas de test.** Retirer `&& pour === generation` laisserait les deux tests verts.

**9. `introuvable`, `non_connecte` et `mise_a_jour_requise` sur l'ouverture ne sont pas testés.** L'auteur le dit. Ma conclusion du constat 2 repose sur la lecture seule.

### Détail

**10. Le rapport cite `routes/deviner.ts`.** Le fichier est `jeu/src/serveur/routes/deviner.ts`.

## Décisions antérieures touchées

Aucune. Aucun mot à l'écran ne change. Le commentaire du code renvoie à `depart-en-journee-18h-pile-frontend.md`, qui existe dans la copie.

## Limites

- **Lecture seule.** Je n'ai lancé aucun test. « Rouge sans la correction » vient de la sortie de l'auteur et de ma lecture ; « vert avec » vient du seul rapport de l'auteur.
- **Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`**, faute de temps dans les 12 minutes visées. Le « aucune » ci-dessus vaut pour ce que le diff touche, pas pour une relecture contre tout le journal.
- **Fichiers lus.** `deviner.js` en partie (lignes 1 à 420 et 615 à 754), `actualiser`, la préparation du message et les changements de jeton dans `app.js`, le chargement dans `ecrans/aujourdhui.js`, `ecrans.js`, le serveur simulé et les deux tests, et la route d'ouverture du serveur par recherche. Pas `client.js`, ni le moteur de composition, ni la preuve par le moteur de l'auteur.
- **Le constat 5 est un raisonnement, pas une reproduction.** Je n'ai pas vérifié si la répartition réelle peut alterner deux cercles refusés.
- **Rien n'a été vu sur un vrai iPhone ni contre le vrai serveur.** Le comportement avec VoiceOver sur l'écran vide du troisième cas reste à entendre.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers :
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js`
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts`
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/app.js`
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/aujourdhui.js`
- `.claude/worktrees/agent-a7ec140fd0072a6ce/jeu/src/serveur/routes/deviner.ts`
- `docs/etape-6/rapports/ouverture-refusee-defaut-et-correction.md`
- `(scratchpad) orch-ouverture-diff.patch`
