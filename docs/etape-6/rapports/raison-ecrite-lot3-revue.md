<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la revue de code

**Verdict : aucun défaut bloquant trouvé. Un défaut à corriger avant la fusion (la trace manque pour un compte de relecteur qui joue dans un vrai cercle), quatre points à régler avant la mise en service, et des tests à renforcer.** Rien n'a été écrit ni modifié.

Fichiers relus, sous `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/` :
- `src/base/brouillons/0023-raison-ecrite.sql` (noté « SQL »)
- `src/base/brouillons/raison-ecrite.ts` (noté « TS »)
- `tests/socle/aides-raison-ecrite.ts`, `tests/socle/raison-ecrite-base.test.ts`, `tests/socle/raison-ecrite-brouillon-sans-base.test.ts`

## Contrôles lancés

- Les deux vérifications de types passent.
- Tests sans base, règles et interface : 422 sur 422, dont 254 fichiers et suites au vert.
- `0015-departs.sql` : empreinte `a7e0ce33…e8ea11`, conforme.
- L'arbre est resté propre après les contrôles.
- Les 34 tests avec base n'ont pas été rejoués (consigne) : tout ce qui suit sur le comportement en base vient de la lecture du code.

## 1. Sécurité et cloisonnement

**1.1 — Pas de trace pour un relecteur qui écrit dans un vrai cercle. À corriger avant la fusion.**
- Où : SQL lignes 272 à 276.
- Vérifié à la lecture : la trace est sautée quand `demonstration_joueur_courant()` est vraie. La migration 0022 (lignes 95 à 109) la rend vraie pour tout compte marqué « relecteur », tant qu'il existe. Son en-tête dit qu'il peut ensuite avoir « son propre cercle, un autre cercle rejoint ».
- Scénario : un compte né du lien de relecture rejoint un vrai cercle et écrit une phrase. Ses proches la lisent de 18h à J+2. Aucune ligne de trace n'existe. Même chose pour un vrai joueur simplement invité dans un cercle de démonstration.
- Contredit D-161 point 1 (« pour chaque raison écrite montrée à un cercle »). D-158 point 2 n'exclut que « le cercle de démonstration », pas la personne.
- Le test « le cercle de démonstration… le relecteur écrit sans trace » fige ce comportement.
- Correction proposée : tracer toute phrase qui passe par `cloison_ecrire_raison` (une vraie personne). Seul `demonstration_ecrire` (joueurs inventés) reste sans trace. Supprimer `v_demonstration`. Prix : une ligne chiffrée gardée un an pour un relecteur d'Apple, à faire valider par Juridique.

**1.2 — Les proches lisent toute la ligne de la marque. Mineur, à tenir au lot 4.**
- Où : SQL lignes 533 à 536, TS ligne 100.
- La règle montre à chaque proche `retiree_le`, `retiree_par` et `retrait_vu`.
- Scénario : un proche compte les marques « retirée par un lecteur » d'un auteur et en déduit le « 2 sur 3 » et la suspension. D-154 point 2 dit que la suspension n'est vue que par lui, sans compteur.
- Le moteur a besoin de `retiree_par` côté devineur. Il n'a pas besoin de `retrait_vu`.
- Correction : sortir `retrait_vu` dans une table lue par l'auteur seul, ou au minimum écrire l'obligation pour les routes du lot 4.

**1.3 — `demonstration_ecrire` ne vérifie pas l'appelant. Mineur.**
- Où : SQL lignes 466 à 487.
- Les autres fonctions du lot vérifient `raison_ecrite_appelant()`. Celle-ci non : en mode repli, tout module peut l'appeler.
- Portée bornée : un joueur inventé, dont la réponse naît dans la même transaction.
- Correction : ajouter le même contrôle (`'jeu'`).

**1.4 — Ce qui tient, vérifié à la lecture.**
- Écriture hors de la fonction unique : impossible en mode rôles (aucun droit d'écriture), refusée en mode repli par la règle de lignes après le déclencheur.
- La phrase d'un proche : fenêtre, retard, masque et affichage coupé sont dans la règle (SQL 548 à 557). « Signaler » relit la phrase sous la règle du lecteur (SQL 343 et 364), donc ne peut pas retirer ce qu'il ne voit pas.
- Les réponses offertes à un invité ne portent que sur des textes d'entrée : pas de marque à y montrer.
- Les dix refus EL061 à EL070 ont des messages fixes. Les contrôles passent avant les clés et contraintes. L'exception de clé étrangère (SQL 300) est attrapée, donc pas journalisée.
- Mode repli : je n'ai pas trouvé de faille au-delà de la limite connue (une connexion qui se déclare un autre module).

## 2. La trace

- **Tient, vérifié à la lecture** : même transaction que la phrase (un numéro absent annule tout, EL069) ; aucune colonne ne la relie au joueur, donc ni « Tout effacer », ni un retrait, ni « Effacer ma phrase » ne peuvent l'atteindre ; purge à un an jour pour jour ; aucun droit pour un rôle du jeu ; colonnes : numéro, jour, 69 octets.
- **2.1 — Voir 1.1** : c'est le seul trou trouvé.
- **2.2 — « Sans lien avec le joueur dans la base » est trop fort. Mineur, wording.** Tant que le compte existe, qui lit la base sans la clé peut rapprocher une ligne de trace de la marque écrite dans la même transaction (même numéro de transaction, même ordre d'écriture). Après « Tout effacer », ce lien disparaît. Rien à changer dans le code ; ne pas promettre plus dans les textes publics ni dans l'en-tête (SQL 24 à 26, 602 à 603).
- **2.3 — Une restauration perd les traces écrites depuis la copie** (dit par l'auteur). À écrire dans la page « Si la justice demande… ».

## 3. « Effacer ma phrase »

- **Tient, vérifié à la lecture** : ne compte pas (seules les lignes `lecteur` sont comptées, SQL 307 à 309) ; pas d'annonce (`retrait_vu` posé à vrai, SQL 305) ; pas de nouvelle phrase (la marque reste, et rien ne supprime une réponse sauf l'effacement du joueur : aucune suppression de réponse ni d'accord trouvée dans `src`).
- **3.1 — Conséquence à dire, pas un défaut de code** : un auteur qui efface sa phrase avant d'être signalé n'atteint jamais trois retraits. C'est la voie C telle que décidée (D-158 point 5). La trace reste dans tous les cas.

## 4. Retraits, suspension, courses, verrous

- **Tient, vérifié à la lecture** : 90 jours glissants (jours J-89 à J), 30 jours (du jour de la suspension à J+29), compte remis à zéro, trois textes différents (clé du journal). Chaque instruction relit l'état après le verrou (isolement par défaut, pas d'autre niveau trouvé dans `connexion.ts`).
- **Ordre des verrous avec « Tout effacer »** : pas de cycle trouvé. « Tout effacer » ne prend jamais la clé « ecrite: ». Le retrait qui arrive pendant l'effacement attend la ligne du joueur, puis rend « introuvable ».
- **4.1 — Journal et marque peuvent diverger. Mineur.**
  - Où : SQL lignes 298 à 299 (`ON CONFLICT DO NOTHING`).
  - Scénario rare : restauration le jour même ; le journal rejoué contient un « Effacer ma phrase » pour une réponse que la copie n'a pas ; le joueur répond de nouveau avec une phrase ; un lecteur la signale. La marque dit `lecteur`, le journal garde `auteur_avant_revelation` : le retrait n'est pas compté, et un rejeu futur remettrait la mauvaise valeur.
  - Correction : au rejeu, ne pas remettre une ligne sans marque ; ou lever une erreur fixe si la ligne existe avec un autre `retiree_par`.
- **4.2 — Une contrainte pour le lot 4, à écrire** : la route « Signaler » ne doit tenir aucun verrou de cercle quand elle appelle la fonction, et la route de réponse ne doit en prendre aucun après la phrase. L'en-tête (SQL 47 à 52) le dit pour l'écriture, pas pour « Signaler ».

## 5. La restauration

- **Tient, vérifié à la lecture** : le rejeu est à sens unique, sans effet la seconde fois ; une phrase retirée revenue avec la copie repart ; la suspension en cours est remise ; un journal coupé, retouché ou échangé est refusé avant tout rejeu.
- **5.1 — Les masques et l'affichage coupé ne sont pas rejoués. À corriger avant la mise en service.** L'auteur le dit (« Pas fait »). Scénario : Marie masque Hugo après la copie ; restauration ; Marie relit les phrases de Hugo. C'est la fonction de blocage (D-154 points 4 et 5). Correction : les ajouter à la liste des choix relue avant restauration.
- **5.2 — Un texte absent de la copie arrête tout le rejeu. Mineur, supposé.** La clé étrangère vers `texte` (SQL 139) lèverait une erreur non attrapée dans `cloison_rejouer_retrait`. Je suppose que les textes sont réimportés avant le rejeu ; à vérifier dans la procédure.

## 6. Les tests

- **6.1 — Les bornes ne sont pas testées. À corriger avant la fusion.** Le test écrit de nouveau le 23 novembre pour une suspension finie le 21 : un `>=` à la place du `>` (SQL 209) passerait. Même chose pour la fenêtre de 90 jours (SQL 309). Ajouter : refus le 20, accepté le 21 ; retrait à J-89 compté, à J-90 non.
- **6.2 — La branche « l'auteur vient d'être effacé » n'est jamais jouée** (SQL 300 à 303). Aucun test ne croise « Signaler » et « Tout effacer ». À ajouter avant la fusion.
- **6.3 — Les tests de simultanéité peuvent passer avec un code faux.** `Promise.all` ne garantit pas le chevauchement. Sans le verrou, les deux signalements, exécutés l'un après l'autre par hasard, donneraient le même résultat. Correction : tenir la clé « ecrite: » depuis une troisième connexion, lancer les appels, vérifier qu'ils attendent, relâcher.
- **6.4 — « Effacer ma phrase ne touche pas la trace » n'est pas vérifié.** Le rapport dit « tout cela est testé ». Seuls le retrait et « Tout effacer » le sont. Une ligne à ajouter.
- **6.5 — Le contrôle « le refus ne recopie pas la phrase » est vide pour la phrase.** La base ne reçoit que du chiffré : le texte clair ne peut pas apparaître. Le contrôle vaut pour les identifiants. Même remarque pour « le traceur absent du journal de PostgreSQL ». À compléter par le chiffré en hexadécimal, ou à dire tel quel.
- **6.6 — La restauration** ne teste ni un joueur effacé depuis la copie, ni une phrase écrite après la copie.
- **6.7 — Voir 1.1** : un test affirme le comportement fautif.

## 7. À la fusion : les pièges

1. **Le fichier sera figé par son empreinte dès qu'il est joué.** Avant de le déplacer, réécrire l'en-tête (« BROUILLON », « n'est pas une migration en service », « attend le choix du porteur »), retirer l'échafaudage « [TRACE] » devenu sans objet depuis D-161, et trancher le paramètre `p_borne` (`apres_revelation`, « à retirer à la revue ») : une signature ne change plus qu'avec une nouvelle migration.
2. **Le numéro** : le plan dit que la migration de l'e-mail peut prendre 0023 avant. Les aides de test lèvent une erreur si le dossier n'a pas exactement 22 migrations ; deux tests sans base affirment « 22 » et « aucune migration ne parle de raison écrite ». Ils cassent à la fusion, par construction : à réécrire, pas à contourner.
3. **`raison_ecrite_appelant()`** recopie la table des rôles de `module_courant()` (SQL 154 à 163). Un rôle ajouté plus tard devra l'être aux deux endroits. À noter dans le LISEZMOI.
4. **La fusion d'un joueur provisoire dans un compte** (`src/serveur/routes/compte.ts`, lignes 15 à 19 et 205 à 222). À traiter avant la mise en service. Vérifié : la fusion recopie les réponses, pas les marques, et efface le joueur provisoire. Supposé (le parcours complet n'a pas été lu) : un joueur provisoire peut écrire une phrase. Alors, à la fusion, partent avec lui : sa phrase du jour, ses retraits, sa suspension, et les masques posés contre lui. Ceux qui l'avaient masqué relisent la même personne sous son compte. La base rend la recopie impossible (une marque ne naît qu'avec la réponse, et ne naît pas « retirée ») : il faut une décision (interdire la phrase au joueur provisoire, ou une fonction de reprise).
5. **Un refus de la phrase annule aussi la réponse** (EL064, EL065). Scénario : un joueur suspendu envoie réponse et phrase à 17h59 ; tout est refusé. La route du lot 4 doit vérifier avant, ou renvoyer la réponse seule.
6. **Aucun point de sauvegarde, dans les deux sens.** L'auteur signale le cas de la réponse. Il y en a un second : appeler `cloison_ecrire_raison` elle-même dans un point de sauvegarde échoue toujours en EL063 (SQL 228), avec un message trompeur. Lu dans le code, pas essayé.
7. **Le total annuel des retraits (D-158 point 3) n'existe pas**, et le journal est purgé à 90 jours : il faut un compteur à part avant la mise en service.
8. Les ajouts listés par l'auteur (`DROITS`, `CARTE`, `TABLES_SANS_JOUEUR`, `COLONNES_JOUEUR` avec `ecrite_masquee.auteur_id`, `ECHEANCES`, `restauration.ts`, `config.ts`, LISEZMOI) sont cohérents avec ce que j'ai lu. La forme « chiffre » de `carte.ts` (ligne 58) ne décrit que 31 et 30 octets : son commentaire est à compléter.
9. **En ligne, le mode est « repli »** (en-tête de la migration 0022). Le droit de colonne « le ménage ne lit jamais le chiffré » n'y existe pas : seule la règle de lignes tient, et elle laisse le ménage lire et effacer la phrase (SQL 558 à 559). À dire dans la carte des données plutôt que « jamais ».

## Limites

- Aucune base lancée : les comportements en base sont déduits du code, pas observés. Les 34 tests avec base n'ont pas été rejoués.
- Les courses et l'ordre des verrous sont raisonnés à la main, sur les chemins que j'ai lus. Les routes du lot 4 n'existent pas encore : c'est là que l'ordre se jouera.
- Le point 7.4 repose sur une lecture partielle de `compte.ts` ; le point 5.2 sur une supposition quant à la procédure de restauration.
- Non vérifié : ce que garde le journal de l'hébergeur (requêtes lentes avec leurs paramètres, par exemple un appel qui attend un verrou), la version de PostgreSQL en ligne, le chiffrement réel de la trace (lot 7).
- Lu en entier : le diff, le rapport de l'auteur, D-154 points 2, 3, 6 et 7, D-158 points 2, 3, 5 et 8, D-161. Le plan de Back-end et le reste de `decisions.md` n'ont été lus que par extraits, faute de temps.
- Je partage une partie des angles morts de l'auteur : même famille de modèle, mêmes sources.
