<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : les corrections après la revue, le rapport de l'auteur

## En bref

Tous les points « à corriger maintenant » sont corrigés. Le fichier reste dans `jeu/src/base/brouillons/`.

Le travail est sur la branche `worktree-agent-a6cae35eec7c9b003`, commit `5070edd9` (après `9b7f2740`). Rien n'est poussé.

Fichiers modifiés (sous `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`) :
- `src/base/brouillons/0023-raison-ecrite.sql`
- `src/base/brouillons/raison-ecrite.ts`
- `src/base/carte.ts` : le commentaire seulement, sur votre consigne
- `tests/socle/aides-raison-ecrite.ts`
- `tests/socle/raison-ecrite-base.test.ts`
- `tests/socle/raison-ecrite-brouillon-sans-base.test.ts`

Aucune migration n'a changé. Le fichier de tests du lot 2 (`tests/socle/raison-ecrite-sans-base.test.ts`) n'a pas été touché.

## Les corrections

**1.1, la trace.** Toute phrase d'une vraie personne a sa ligne de trace, dans quelque cercle que ce soit, relecteur compris. Seule exception : une réponse en retard, que personne ne lit.
- `v_demonstration` a disparu.
- Le test qui figeait l'ancien comportement dit maintenant l'inverse : Remi, une vraie personne du cercle de démonstration, a sa ligne.
- Seule `demonstration_ecrire` (les joueurs inventés) reste sans trace.

**1.2, le retrait.** Il a sa propre table, `raison_ecrite_retiree` : le jour, qui a fait partir la phrase, et si l'annonce a été vue.
- Seul l'auteur la lit et ne change que `retrait_vu`. Le ménage la lit aussi.
- La marque (`raison_ecrite`) ne garde que `effacee_avant_revelation`. C'est le bit dont le moteur a besoin, et il ne change qu'une fois, de faux à vrai.
- Le module du jeu n'a plus aucun droit d'écrire sur la marque. Le test vérifie qu'un proche voit la marque intacte et jamais son retrait.

**1.3.** `demonstration_ecrire` refuse tout appelant autre que le jeu (EL068).

**4.1, le rejeu du journal.** Une ligne dont la copie n'a pas la marque ne se remet pas. Si la ligne du journal ou le retrait déjà en base donne un autre `retiree_par`, un refus fixe tombe (nouveau code EL072). Rien de la transaction ne s'écrit alors. La vérification ne compte plus que les lignes dont la marque existe.

**5.1, les masques et l'affichage coupé.** Ils sont lus avant la restauration, dans une liste étiquetée avec son empreinte (`lireLesChoixEcrits`). Ils sont rejoués après (`rejouerLesChoixEcrits`), puis vérifiés (`verifierLesChoixEcritsRejoues`).
- Le rejeu passe par deux fonctions de la base réservées au ménage : `cloison_rejouer_masque` et `cloison_rejouer_cache`.
- Il ne fait qu'ajouter, comme les refus dans `restauration.ts`. Un masque levé depuis la copie revient donc avec elle, et le test le montre.

**6.1, les bornes.**
- Suspension : écrire est refusé le 20 novembre à 23h59, accepté le 21 à minuit.
- Fenêtre de 90 jours : un retrait vieux de 90 jours ne compte pas, un retrait vieux de 89 jours compte.

**6.2.** « Tout effacer » est tenu ouvert pendant qu'un proche signale. Le signalement attend, puis répond « introuvable », et rien n'est écrit.

**6.3, la simultanéité.** La clé de l'auteur est tenue depuis une troisième connexion. Le test attend que les deux appels (puis les trois) soient bloqués dessus, puis la relâche. On obtient un seul retrait dans le premier cas, et une seule suspension dans le second.

**6.4.** Après « Effacer ma phrase », la trace est comparée ligne à ligne : elle n'a pas changé.

**6.5, le journal de PostgreSQL.** Chaque chiffré envoyé par les tests est collecté.
- Chaque refus est vérifié : aucun morceau de chiffré, en hexadécimal, n'y figure.
- Un dernier test lit le journal du serveur d'essai, désigné par la variable `JOURNAL_DE_POSTGRES`. Il y cherche la phrase et des morceaux de chaque chiffré : rien. Il est passé si la variable manque.

**6.6, la restauration.** Le test couvre :
- un joueur né après la copie (Noé) : sa ligne est passée ;
- une phrase écrite après la copie puis effacée (Paul) : la copie n'a pas la marque, rien n'est remis ;
- un joueur de la copie qui a fait « Tout effacer » depuis (Inès) : le rejeu des effacements est simulé ;
- des masques et l'affichage coupé ;
- la trace écrite après la copie, qui est perdue.

**7.1.** L'en-tête est réécrit sous sa forme finale : la trace est décidée. Un bloc de tête marqué « [BROUILLON] » part à la fusion. L'échafaudage « [TRACE] » et le paramètre `p_borne` ont disparu : `cloison_effacer_ma_phrase(text)` agit à toute heure. Un test vérifie que le mot « brouillon » ne figure que dans ce bloc.

**7.6.** Une réponse ou une phrase écrite dans un point de sauvegarde reçoit son propre message (EL071).
- Après la revue, j'ai aussi corrigé un cas limite : au tour du compteur des numéros de transaction, PostgreSQL aurait levé une erreur au lieu de refuser proprement. Le cas est vérifié par une sonde.

**7.8.** Le commentaire de la forme « chiffre » de `carte.ts` nomme maintenant la phrase (351 octets) et la ligne de trace (69 octets).

**7.9.** La carte des données et les commentaires le disent : en mode repli, la règle de lignes laisse le ménage lire et effacer la ligne de la phrase. « Jamais le chiffré » ne tient qu'en mode rôles.

## Les points notés, avec une proposition (non construits)

- **7.2, le numéro.** Le gardien des numéros le fixe à la fusion. Les tests qui attendent « 22 migrations » se réécrivent alors, et le bloc de tête part.
- **7.4, un joueur provisoire fusionné dans un compte. Il faut une décision.** Je recommande d'interdire la phrase à un joueur provisoire : le serveur refuse avant l'appel, et la base le vérifie aussi si une colonne d'état du joueur existe. L'autre voie est une fonction de reprise qui déplace marque, phrase et retraits vers le compte, ce qui est plus risqué.
- **7.5, un refus de la phrase annule la réponse.** Pour le lot 4 : la route vérifie les règles et la suspension avant d'écrire. Si l'écriture de la phrase échoue quand même, elle réessaie la réponse seule et dit au joueur pourquoi la phrase manque.
- **7.7, le compteur annuel des retraits.** Un total sans compte : soit le compteur existant (`ajouter_compteur`), appelé depuis le cœur du retrait ; soit une petite table (année, retraits, suspensions) que le cœur incrémente. Je recommande le compteur existant.
- Autres notes :
  - 2.3 : la page « Si la justice demande » doit dire qu'après une restauration la trace d'après la copie est perdue ;
  - 4.2 : les règles de verrou des routes sont écrites en tête pour le lot 4 ;
  - 5.2 : les textes sont réimportés avant le rejeu ;
  - 7.3 : la table des rôles recopiée dans `raison_ecrite_appelant()` est signalée en tête.

## Contrôles

- Tests de la base, sur un PostgreSQL 16 local, dans les deux modes : 41 sur 41.
- Les deux vérifications de types : 0.
- `npm run -s controle` : OK.
- Tests sans base : 255 sur 255 (un de plus qu'avant).
- Règles : 113 sur 113.
- 0015 intacte : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.
- La base locale est arrêtée et son dossier effacé.
- Migration en ligne : non.

## Décisions antérieures touchées

- D-161 est appliquée : la trace est gardée, pour toute vraie personne.
- D-158 point 5 : la borne « toujours » est figée et la borne « après la révélation » retirée, comme convenu.
- Aucune autre.

## Limites

- Le bit « effacée avant la révélation » se lit par les proches, comme la marque. Le moteur en a besoin, et son effet (la carte qui n'est jamais échangée) se voit de toute façon dans le jeu. Game design ou Juridique peuvent le confirmer.
- Le contrôle du journal de PostgreSQL vaut pour les réglages par défaut. Une base qui journalise les paramètres (`log_statement = all`, `log_parameter_max_length_on_error` différent de 0) y écrirait les chiffrés. C'est à vérifier sur la base hébergée, au lot 7.
- Le rejeu des effacements est simulé dans le test par « Tout effacer », pas par celui de `restauration.ts`.
- Les fichiers de scratchpad `backend-lot3-*.txt` sont restés dans `(scratchpad) `. `backend-lot3-avis-juridique.md`, au même endroit, n'est pas de cette série : je n'y ai pas touché.
