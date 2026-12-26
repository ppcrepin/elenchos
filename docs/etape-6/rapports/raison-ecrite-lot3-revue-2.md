<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la seconde revue de code

**Verdict : prêt après corrections.** Aucun défaut bloquant. Les quinze points de la première revue sont corrigés, dont deux en partie (1.2 et 6.5). Les corrections ont laissé deux défauts de code, que j'ai reproduits sur une base, et un test qui peut passer à vide. Ils sont à régler avant la fusion, parce que le fichier se fige dès qu'il est joué. Rien n'a été écrit dans le dépôt ni commité.

Code relu : `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`, diff `9d62615e..5070edd9`. « SQL » désigne `src/base/brouillons/0023-raison-ecrite.sql`, « TS » `src/base/brouillons/raison-ecrite.ts`, « Test » `tests/socle/raison-ecrite-base.test.ts`.

## Contrôles lancés

- Les deux vérifications de types : 0 erreur.
- Tests sans base, règles et interface : 423 sur 423.
- Tests avec base, sur un PostgreSQL 16.16 local à moi, trois passes : 41 sur 41 à chaque fois, dans les deux modes, journal du serveur fourni.
- Une sonde de trois essais, dans les deux modes : `(scratchpad) revue-lot3b-sonde.test.ts`, résultats dans `(scratchpad) revue-lot3b-sonde.txt`.
- `0015-departs.sql` : empreinte `a7e0ce33…e8ea11`, inchangée. L'arbre est propre.
- Ma base est arrêtée et son dossier effacé.

## 1. Les points de la première revue

| Point | État | Où |
|---|---|---|
| 1.1 trace du relecteur | Corrigé | SQL 328-351 (plus de `v_demonstration`) ; Test 457-460 |
| 1.2 retrait lu par l'auteur seul | Corrigé en partie | SQL 100-108, 690-696 ; TS 97-98 ; Test 285-292. Voir B1 |
| 1.3 appelant de `demonstration_ecrire` | Corrigé | SQL 610-612 ; Test 453-456 |
| 4.1 journal et marque | Corrigé | SQL 515-519 (EL072) ; Test 724-733. Voir C3, C4 |
| 5.1 masques et affichage coupé | Corrigé | SQL 550-583 ; TS 374-450 ; Test 710-720. Voir C1 |
| 6.1 bornes | Corrigé | Test 331-334 et 404-417 ; un `>=` ou un jour d'écart échouerait |
| 6.2 auteur effacé pendant un signalement | Corrigé | Test 418-430 ; la branche SQL 371-374 est jouée |
| 6.3 simultanéité | Corrigé | Test 276-280 et 348-355. Voir A4 |
| 6.4 trace après « Effacer ma phrase » | Corrigé | Test 366 et 377 |
| 6.5 journal de PostgreSQL | Corrigé en partie | Test 93-104 et 768-776. Voir A3 |
| 6.6 restauration | Corrigé | Test 618-722 ; le rejeu des effacements reste simulé (dit par l'auteur) |
| 7.1 en-tête final | Corrigé, un reste | SQL 1-62. Voir A5 |
| 7.6 point de sauvegarde | Corrigé | SQL 203-212, 243-245, 289-291 ; Test 196-209. Voir C6 |
| 7.8 commentaire de `carte.ts` | Corrigé | `src/base/carte.ts` 58-59 ; il cite `src/base/brouillons`, à réécrire à la fusion |
| 7.9 ménage en mode repli | Corrigé | SQL 698-702 ; TS 147 |

## 2. Défauts à corriger avant la fusion

**A1. Un signalement peut échouer en « sens unique » quand les jours arrivent dans le désordre.**
- Où : SQL 383-389, contre le déclencheur SQL 314 et la contrainte SQL 176.
- Reproduit dans les deux modes : un retrait daté de jeudi existe ; un second signalement, dont l'instant est mercredi, atteint le seuil. La mise à jour pose `suspension_le = mercredi` sur la ligne de jeudi. Résultat : EL061, tout est annulé, la phrase signalée reste lisible.
- En service : deux signalements du même auteur autour de minuit, celui parti à 23h59 passant après celui de 0h00 (l'attente de la clé suffit). Rare, mais « Signaler » rend alors une erreur.
- Correction : après la clé, rendre le jour monotone par auteur : `v_aujourdhui := greatest(v_aujourdhui, le plus grand retiree_le de l'auteur)`. Ajouter le test.
- Le test des trois signalements simultanés (Test 348-355) donne trois jours différents aux trois appels. Si celui de mercredi passait en dernier, il tomberait sur ce défaut. Il a passé six fois sur six chez moi, mais il dépend de l'ordre d'arrivée.

**A2. En mode repli, le cœur du retrait s'appelle directement, sans aucun contrôle.**
- Où : SQL 361-394, `cloison_retrait_de_phrase` ne vérifie pas l'appelant.
- Reproduit : en mode repli, sous le module du jeu, au nom de Marie, `cloison_retrait_de_phrase(hugo, 'T06', 'lecteur', 1, 1, 365)` rend vrai. La phrase de Hugo part avant 18h, sans carte ni fenêtre, et Hugo est suspendu un an. En mode rôles : refusé (42501).
- C'est la famille de la limite connue (un code qui triche sur son module), mais le repli est le mode en ligne, et 1.3 a fermé la même porte sur une fonction moins puissante.
- Correction : les deux portes posent le module `cloison` juste avant l'appel (SQL 445 et 478), et le cœur refuse en EL068 si le module d'entrée n'est pas `cloison`.

**A3. Le test du journal de PostgreSQL passe avec n'importe quel fichier.**
- Où : Test 768-776.
- Constaté par accident : ma première passe a tourné avec un journal de six lignes, celui d'un serveur qui n'avait pas démarré. Le test a passé.
- Correction : exiger d'abord que le journal contienne un refus que la suite provoque (par exemple « raison ecrite : sens unique », 125 lignes dans le vrai journal), puis chercher les chiffrés.
- Avec le vrai journal : aucun chiffré, aucune ligne DETAIL, les requêtes en échec avec leurs `$1`.
- Sans la variable, le test est sauté, pas réussi : le total « 41 sur 41 » ne dit pas s'il a tourné.

**A4. Les tests de simultanéité prouvent le verrou, à une réserve près.**
- Ils prouvent bien ce qu'ils disent : sans la clé, l'attente de cinq secondes échouerait, et sans relecture après la clé on aurait deux « retiree ».
- Réserve : l'attente compte toute session bloquée sur un verrou dont la requête contient le nom de la fonction, sur tout le serveur (Test 74-82). Deux suites sur le même serveur se perturberaient. Mineur : filtrer sur la base et le schéma.

**A5. Trois choses se figent avec le fichier.**
- La forme de la trace : SQL 126 dit encore « forme proposée, à confirmer avec lui », et la longueur de 69 octets est une contrainte (SQL 133, 335). Le chiffrement de la trace n'est pas construit : les tests envoient 69 octets au hasard (aides 63-65). À confirmer avant de quitter le brouillon, comme le demande D-158 point 2.
- La trace d'une vraie personne dans le cercle de démonstration (SQL 323-327) : D-158 point 2 dit « pas de ligne […] pour le cercle de démonstration ». La première revue demandait l'avis de Juridique. Le rapport des corrections ne dit pas que cette lettre est resserrée : à faire dire par Cohérence, et à noter au journal des décisions.
- L'en-tête promet que les refus « passent avant les clés et les contraintes » (SQL 61-62). Un texte absent au rejeu lève encore une erreur de clé étrangère brute, sous le ménage (SQL 520, point 5.2 de la première revue). Attraper l'erreur, ou nuancer la phrase.

## 3. Ce qui fuit vers un proche

**B1. Un proche peut encore compter les retraits sur signalement. Avant mise en service, lot 4 et Game design.**
- Vu dans la sonde : pendant la manche, Marie lit de Hugo « marque présente, phrase absente, bit à faux ». Si elle n'a ni masque ni affichage coupé et que la réponse n'est pas en retard, il reste une seule cause avant la révélation : un lecteur a signalé.
- Le bit `effacee_avant_revelation` (SQL 91, lu par SQL 679-682) rend cette déduction exacte. Sans lui, elle serait ambiguë.
- La table à part ne cache donc que la date et l'annonce vue. C'est inévitable dans la base : le moteur a besoin de la marque et du bit.
- Obligation pour les routes : ni la marque ni le bit ne partent vers un joueur qui devine.
- À dire à Game design, sans que j'aie lu le moteur : d'après D-158 point 5, une carte « aucune » sans jumeau trahit un retrait par un lecteur, une carte « aucune » avec jumeau un effacement par l'auteur.
- Le bit seul est acceptable, comme le dit l'auteur.

**B2. « Signaler » sert d'oracle. Mineur, lot 4.** `cloison_retirer_ecrite` rend `deja_retiree` pour une phrase partie, y compris effacée par son auteur, et `introuvable` s'il n'y a jamais eu de phrase (SQL 438-444). Un client qui appelle la route sur une carte servie avec `null` distingue les deux, alors que D-154 points 3 et 4 veulent « aucune » dans les deux cas. À trancher avec Game design : rendre la même réponse aux deux.

**B3. La liste des masques sort de la base. Mineur, procédure.** `lireLesChoixEcrits` (TS 374-383) produit un fichier « qui masque qui ». À détruire après la restauration ; à écrire dans la procédure.

**B4. Le ménage lit toute la ligne du retrait en mode rôles** (TS 116), alors qu'il ne lit que les deux clés de la phrase. Mineur : `SELECT(joueur_id, texte_id)` suffirait.

Rien d'autre trouvé : le retrait, la suspension, le journal et les masques ne se lisent que par leur joueur (Test 288, 325-328, 673-674, 245).

## 4. Régressions et nouveaux défauts, hors A1 et A2

**C1. Le rejeu remet un masque que le joueur avait levé. Acceptable.**
- Ce n'est pas le rejeu qui le remet, c'est la copie. Le rejeu ne fait qu'ajouter (SQL 561-564).
- Effacer ce qui manque à la liste serait plus exact, mais la liste vient d'une base en panne : si elle est incomplète, on retirerait une protection. Ajouter seulement est le bon choix.
- Prix : un choix du joueur défait sans qu'il le sache, pour un masque comme pour l'affichage rallumé. À écrire dans la procédure. Mineur.

**C2. Droits.** Rien à redire dans les deux modes. Le jeu ne change plus la marque (TS 97 ; SQL 685-686 ; Test 289-292). Il ne change que `retrait_vu`, de faux à vrai (SQL 265-274 ; Test 300-304).

**C3. EL072 arrête tout le rejeu, sans dire quelle ligne. Mineur, avant mise en service.** Une seule ligne divergente annule la transaction entière (TS 318-326). Serveurs arrêtés, le cas ne devrait pas arriver au premier rejeu. La procédure doit dire quoi faire, et le message donner le rang de la ligne, pas ses identifiants.

**C4. Le rejeu oublie les retraits dont la copie n'a pas la marque. Avant mise en service, à dire à Game design.** C'est le choix de la correction 4.1 (SQL 515). Conséquences : un retrait sur signalement d'une phrase écrite après la copie ne compte plus, et une suspension dont aucun retrait n'a sa marque dans la copie est levée. C'est doux pour l'auteur et la phrase est partie avec la copie, mais c'est un affaiblissement à nommer.

**C5. Le cœur garde un `ON CONFLICT DO NOTHING` muet** (SQL 370). Je n'ai pas trouvé de chemin qui y mène aujourd'hui. Mineur : y lever EL072 si la ligne existe avec un autre `retiree_par`.

**C6. La sonde du compteur de transactions n'est pas dans le dépôt.** Aucun test ne joue le tour du compteur (SQL 207-208). À la lecture, le calcul est juste dans les trois cas : ligne ancienne, numéro d'une époque passée, sous-transaction après le tour. La branche de l'erreur attrapée (SQL 210) est jouée par chaque refus EL063. Mineur : garder la sonde, ou dire « vérifié à la main ».

## 5. Prêt à quitter le brouillon ?

Oui, après A1, A2, A3 et A5. Restent pour la mise en service, hors 7.2, 7.4, 7.5 et 7.7 : B1, B2, C3, C4, et la procédure (B3, C1).

## Limites

- Ma première passe des tests avec base a tourné par erreur sur le PostgreSQL d'essai d'un autre agent (port 54341, dossier d’un dossier temporaire), parce que le port était pris et que mon serveur n'avait pas démarré. Je ne l'ai ni arrêté ni modifié à la main. Les tests y ont créé puis supprimé leurs schémas, et ont pu y créer les rôles d'essai. Leur attente de verrous a pu croiser ses propres tests s'il en lançait au même moment. Les résultats rapportés viennent tous de la seconde série, sur ma propre base (port 54877).
- Le dossier de ma base était un dossier temporaire, hors du scratchpad : l'utilisateur `postgres` ne peut pas y écrire. Il est effacé. Les sorties sont dans `(scratchpad) `, sous `revue-lot3b-`.
- Le tour du compteur de transactions n'a pas été observé, seulement lu.
- B1, pour sa partie « verdicts du jeu », repose sur D-154 et D-158, pas sur une lecture du moteur.
- Je n'ai lu ni `restauration.ts`, ni `compte.ts` en entier, ni le plan de Back-end. De `decisions.md`, j'ai lu D-154, D-158 et D-161, et seulement l'en-tête de D-142 et de D-153.
- Les routes du lot 4 n'existent pas : l'ordre des verrous et ce qui part vers l'écran se jugeront là.
- Le journal vérifié est celui d'un PostgreSQL local aux réglages par défaut, pas celui de l'hébergeur.
- Je partage une partie des angles morts de l'auteur et de la première revue : mêmes sources, même famille de modèle.
