<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le relecteur qui quitte le cercle de démonstration : le rapport de la revue de code

## Verdict : OK avec corrections

La réparation tient. Je n'ai trouvé aucun chemin où la marque se pose sur un vrai joueur, et aucune correction n'est bloquante. Cinq constats, tous mineurs : le premier mérite un arbitrage avant l'envoi à Apple.

**Migration : oui.** Je confirme l'avis de l'auteur : après le rangement, la base ne garde rien qui distingue le relecteur.

## Ce que j'ai vérifié

- **Les contrôles, dans ma copie.** Les deux `tsc` rendent 0. `npm run -s controle` rend 0 (« Contrôle : OK »).
- **Le test de l'auteur.** `demonstration-depart.test.ts` : 14 passés sur 14, modes « roles » et « repli ».
- **Les migrations.** `0015-departs.sql` porte bien l'empreinte `a7e0ce33…8ea11`. Le diff n'ajoute que `0022-relecteurs.sql`.
- **Le déclencheur (sonde jetable, deux modes).**
  - Une ligne écrite dans `demonstration_cercle` sans joueur déclaré ne pose aucune marque : c'est le cas d'une restauration des données seules.
  - Avec un compte déclaré, aucune marque non plus.
  - Seule `demonstration_naitre` (0009, l. 166) écrit dans cette table, et elle exige un joueur provisoire avec un défi en cours sur un lien de relecture valable.
- **Les quatre cas demandés.**
  - Le porteur connecté reçoit « inconnu ».
  - Le joueur provisoire fondu dans un compte existant est effacé (`connexion.ts`, l. 327), et sa marque part avec lui.
  - Aucune invitation ne part d'un cercle de démonstration (`routes/cercles.ts`, l. 572) : aucun vrai joueur n'y entre.
  - Restauration : le rejeu efface le joueur, la marque suit par la clé étrangère.
- **La mise à niveau.**
  - Le propriétaire de test n'est ni super-utilisateur ni dispensé des règles de lecture, comme chez l'hébergeur : le test 1 est donc représentatif.
  - Le bloc `DO` rejoué deux fois donne le même résultat.
  - Toutes les migrations en attente se jouent dans une seule transaction (`migrations.ts`, l. 44 à 64) : rien ne reste à moitié.
  - Durée : quelques millisecondes. La création de la table verrouille brièvement les écritures sur `joueur`, comme les migrations précédentes.
  - Elle marque exactement ceux que l'ancien code effaçait déjà au même instant.
- **Les droits.**
  - En mode « roles », le jeu, les comptes, l'envoi et le ménage reçoivent tous 42501 sur `DELETE` et `UPDATE` de la marque.
  - En mode « repli », les mêmes gestes touchent 0 ligne.
  - L'effacement par la clé étrangère passe dans les deux modes.
  - `restesDuJoueur` lit la table sous le ménage : le droit `SELECT` suffit.
- **Le retour arrière.** Un ancien serveur démarre sur une base qui a joué 0022 : `jouerMigrations` ignore les lignes qu'il ne connaît pas, et rien ne compare la base à la carte au démarrage.

## Constats

**1. Mineur. Le relecteur qui a quitté son cercle entre dans les totaux.**
- Fichier : `jeu/src/base/migrations/0009-demonstration.sql`, `demonstration_joueur_courant` (vers l. 240 à 255), lue par `totaux_refuses`.
- Scénario : le relecteur fait « Quitter », puis répond au texte du jour. Ma sonde le montre dans les deux modes : `totaux_refuses()` vaut `true` avant « Quitter », `false` après. Ses gestes sont alors comptés, contre la borne « rien d'un cercle de démonstration n'entre dans un total » (P-19 a).
- Ce n'est pas le défaut réparé, et il existait avant. Mais il a la même cause, et la marque le rend réparable en une ligne.
- Correction : dans 0022, qui n'est pas en ligne, redéfinir `demonstration_joueur_courant` avec `OR EXISTS (SELECT 1 FROM demonstration_relecteur r WHERE r.joueur_id = joueur_courant())`, et ajouter un cas au test. Sinon, l'écrire en limite. Les vues futures des totaux (`LISEZMOI.md`, l. 105) devront écarter la marque aussi.

**2. Mineur. Aucun moyen de retirer une marque, et un changement de comportement pour le porteur.**
- Fichier : `0022-relecteurs.sql`, l. 66 à 80 (le bloc `DO`) et l. 20 à 22.
- Scénario : le porteur a créé sur la vraie base un compte neuf par le lien de relecture, pour l'essayer, et il y joue. Avant 0022, « Quitter » sauvait ce compte, par accident. Après, il part à 30 jours quoi qu'il fasse. Aucun outil ne retire la marque.
- Correction : avant la mise en ligne, lancer en lecture seule la requête du bloc `DO` sur la vraie base, et montrer au porteur combien de comptes seront marqués. Écrire dans `LISEZMOI.md` le geste manuel qui retire une marque : un `DELETE` du propriétaire sous le module « demonstration ».

**3. Mineur. Le test ne couvre pas les gardes du déclencheur.**
- Fichier : `jeu/tests/socle/demonstration-depart.test.ts`, cas 7 (l. 253).
- Scénario : quelqu'un retire `AND j.etat = 'provisoire'` ou le test du joueur nul (0022, l. 51 et 54). Aucun test n'échoue. Le jour où l'arbitrage B s'active, un compte serait marqué sans alerte.
- Correction : ajouter les deux sondes que j'ai lancées (écriture dans `demonstration_cercle` sans joueur déclaré, puis avec un compte déclaré : 0 marque), et le rejeu du bloc `DO`.

**4. Mineur. La preuve de discrimination est un peu surestimée.**
- Fichier : le même test, et le rapport de l'auteur (« les cas 1 à 6 échouent »).
- J'ai refait la mutation : 12 échecs sur 14. Mais les cas 5 et 6 ne lisent pas la marque par `effacerLesRelecteurs` pour leur preuve. Ils échouent parce que les cas précédents laissent des relecteurs dans la base.
- Les cas 1 à 4 discriminent vraiment. Seconde mutation, le filtre de date retiré de la marque : seul le cas 2 échoue, comme attendu.
- Correction : corriger la phrase du rapport. Si l'on veut des cas indépendants, nettoyer les relecteurs à la fin de chaque cas.

**5. Mineur. Deux phrases de documentation à compléter.**
- `jeu/DECISIONS-TECHNIQUES.md`, 6.4, « Après un retour arrière » (l. 523) : « rien ne casse » est exact, mais il manque que le défaut revient tant que l'ancien code tourne seul. Les marques, elles, continuent de se poser : le nouveau code, revenu, rattrape tout.
- `jeu/src/base/LISEZMOI.md`, l. 241 : la dernière phrase dit encore « 0014 à 0021 » pour les migrations réécrivables. Y ajouter 0022, et la mettre à jour si 0014 à 0021 sont maintenant sur `main`.

## Limites

- Je n'ai pas relancé toute la suite `tests/socle/` : seulement le fichier nouveau, mes sondes et `controle`. Les 1287 tests sont ceux de l'auteur.
- Rien n'a tourné sur la base de l'hébergeur. Je ne sais pas si elle contient déjà des cercles de démonstration, ni quelles migrations elle a jouées.
- La restauration et le rejeu des effacements sont vérifiés par lecture du code, pas par une vraie sauvegarde restaurée.
- Je n'ai pas vérifié « Emporter mes données » au-delà de ceci : `emporter.ts` ne rend pas la marque. Je rejoins l'auteur, la question est pour Juridique.
- Je n'ai pas essayé un joueur provisoire qui porte à la fois un vrai lien d'invitation et le lien de relecture. Par lecture, l'ancien code l'effaçait déjà : pas de régression.
- Même famille de modèle que l'auteur, même si le modèle diffère : un second regard, pas un regard indépendant.
- Ma copie de sonde est revenue à l'état de `6838c06` (empreinte de `demonstration.ts` vérifiée, sonde retirée). Il y reste mes journaux et `controle.log`. La base jetable est arrêtée. Je n'ai rien écrit dans `(copie de la réparation du relecteur)` ni dans le dépôt.

Fichiers utiles :
- `(copie de sonde de la revue)/jeu/src/base/migrations/0022-relecteurs.sql`
- `(copie de sonde de la revue)/jeu/src/base/migrations/0009-demonstration.sql`
- `(copie de sonde de la revue)/jeu/src/serveur/demonstration.ts`
- `(copie de sonde de la revue)/jeu/tests/socle/demonstration-depart.test.ts`
- `(copie de sonde de la revue)/controle.log`
