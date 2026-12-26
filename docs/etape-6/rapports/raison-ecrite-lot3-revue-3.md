<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la troisième revue de code

**Verdict : prêt après corrections.** Aucun défaut bloquant. Les neuf points demandés sont corrigés, sans régression trouvée. La règle de D-167 point 3 tient dans les deux modes, et je n'ai trouvé aucun chemin où un proche lit une phrase sans trace. Restent une correction de code d'une ligne (D1) et une question à Game design (D2), toutes deux à régler avant que le fichier se fige. Rien n'a été écrit dans le dépôt ni commité.

Code relu : `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`, diff `5070edd9..041a9b2d`. « SQL » désigne `src/base/brouillons/0023-raison-ecrite.sql`, « TS » `src/base/brouillons/raison-ecrite.ts`, « Test » `tests/socle/raison-ecrite-base.test.ts`.

## Contrôles lancés

- Tests avec base : 47 sur 47, aucun sauté, une passe, dans les deux modes, journal du serveur fourni.
  - PostgreSQL 16 à moi, port 54873, vérifié libre avant le démarrage, dossier un dossier temporaire.
  - Le serveur d'un autre agent (port 54351) n'a pas été touché.
- Journal de ce serveur : 269 lignes, aucune ligne DETAIL, aucun chiffré. Les refus comptés sont dans `(scratchpad) revue-lot3c-refus.txt`.
- Vérification de types (`npm run typer`) : 0 erreur. Je n'ai pas lancé `typer:interface`.
- Test du brouillon sans base : 6 sur 6.
- `0015-departs.sql` : empreinte `a7e0ce33…e8ea11`, inchangée. L'arbre est propre, sur `041a9b2d`.
- Mon serveur est arrêté et son dossier effacé.
- Sortie des tests : `(scratchpad) revue-lot3c-tests-1.txt`.

## 1. Les points de la seconde revue

| Point | État | Où | Remarque |
|---|---|---|---|
| A1 le jour ne recule plus | Corrigé | SQL 408-409 ; Test 407-437 et 359-372 | Lu sous la clé de l'auteur. Sans retrait antérieur, le jour est aujourd'hui. |
| A2 le cœur du retrait | Corrigé | SQL 404-407, 490, 523 ; Test 414-418 | EL068 en mode repli, 42501 en mode rôles. Les portes remettent le module après l'appel, y compris quand le cœur rend faux. |
| A3 test du journal | Corrigé | Test 891-899 | Un reste, voir D5. |
| A4 attente de verrou | Corrigé | Test 73-88 | Filtre sur la base et sur la session qui tient la clé. |
| A5 puce 1, forme de la trace | Corrigé | SQL 8-11 | Écrit comme condition de sortie. Le commentaire de la table (SQL 151) dit encore « forme proposée », ce qui est voulu jusque-là. |
| A5 puce 3, clé étrangère au rejeu | Corrigé | SQL 564-572, 73-75 | Voir D6. |
| C3 rang de la ligne | Corrigé | TS 321-333 ; Test 840-854 | Le message ne porte aucun identifiant. |
| C5 conflit muet | Corrigé | SQL 416-419 ; Test 428-436 | Voir D7. |
| B4 droits du ménage | Corrigé | TS 117 | Le ménage ne lit ailleurs que les deux clés (TS 351). Les tests en mode rôles passent. |
| C6 sonde du compteur | Corrigé | Test 439-458 ; SQL 228-231 | Cinq cas joués. Le tour du compteur est dit « vérifié à la main ». |

Régressions cherchées et non trouvées :
- Le cœur ne pose plus le module lui-même. Chacune de ses deux portes le pose juste avant l'appel.
- Le nouveau bloc d'erreur du rejeu ne change aucun réglage à l'intérieur.

## 2. D-167 point 3 : la règle tient

**Pourquoi elle tient.** Une phrase d'une vraie personne ne s'écrit que par `cloison_ecrire_raison`. La même variable y décide de la ligne de trace et de la colonne (SQL 371-375) : une phrase sans ligne est toujours marquée `sans_trace`. La phrase ne se modifie jamais (SQL 304-306), donc la marque non plus. La règle de lecture refuse à tout proche une phrase marquée (SQL 753). Elle est une règle de lignes : elle vaut en mode repli comme en mode rôles.

**Les chemins cherchés :**

| Chemin | Résultat |
|---|---|
| Lecture par un proche | Refusée par la règle (SQL 753). Testé : Test 543 et 567. |
| « Signaler » | Lit la phrase sous la règle du lecteur (SQL 485) : « introuvable ». Testé : Test 569. |
| Fonctions sous le module interne | Aucune ne rend le chiffré. Le cœur l'efface sans le lire. |
| Module de la démonstration | Il écrit seulement, il ne lit pas la phrase (SQL 760). |
| Ménage | Mode rôles : les deux clés seulement. Mode repli : il lit la ligne, limite déjà connue et écrite (SQL 748-750). |
| Restauration | La copie rend la colonne avec la phrase. Le rejeu des retraits efface, il ne montre rien. |
| Révélation, « Emporter mes données » d'un proche | Aucune route ne lit encore la phrase (recherche dans `src/` : seul le brouillon nomme la table). Voir D3. |
| Deux transactions en même temps | Un cercle rejoint ailleurs, pas encore validé : la phrase est sans trace, donc cachée. Un cercle quitté ailleurs : la ligne s'écrit. Les deux erreurs vont du côté sûr. |
| Un joueur inventé | `demonstration_ecrire` exige la marque du joueur inventé (SQL 677). Seule la naissance du cercle la pose, sur des comptes neufs. Une vraie personne ne peut pas passer par là. |

**Un vrai joueur dans un cercle de démonstration.** La base ne le refuse pas elle-même.
- La règle d'entrée (`membre_jeu_entree`, migration 0002, ligne 406) et celle de création d'une invitation (ligne 417) ne regardent pas la marque du cercle.
- La garde est dans la route (`POST /api/inviter` répond « introuvable ») et dans la fusion (`cloison_reprendre_le_lien`, migration 0009).
- Mais la règle de D-167 tient quand même, garde levée ou contournée :
  - la phrase du relecteur, sans trace, reste cachée à ce joueur ;
  - la phrase de ce joueur a sa ligne s'il a un vrai cercle ; sinon elle est cachée au relecteur ;
  - il lirait seulement les phrases des joueurs inventés, que personne n'a écrites.
- La phrase de l'en-tête « cette exception repose sur la garde » (SQL 40-41) est donc plus prudente que le code. Ce que la garde levée changerait est du produit : le porteur, entré dans le cercle d'un relecteur, n'y lirait pas ses phrases. À dire à Juridique quand elle confirme.

**Le cas « aucun cercle ».** Le refus de la route suffit pour la règle, pas tout à fait pour le produit.
- La route refuse un joueur sans cercle aux deux endroits (`src/serveur/routes/repondre.ts`, lignes 261 et 291).
- Si ce refus manquait, ou si le joueur quittait son dernier cercle entre le contrôle et l'écriture, la base écrirait la phrase sans trace et cachée. C'est le côté sûr.
- Le prix est du produit : l'auteur croit sa phrase lue, et ses nouveaux proches ne la verront jamais. Voir D3.
- D-167 ne nomme pas ce cas. À faire noter au journal par Cohérence, comme l'auteur le signale.

## 3. La colonne `sans_trace` est-elle lisible par un proche ?

Non. Un proche ne voit aucune ligne où elle est vraie : toute ligne qu'il lit dit « faux ». Il ne peut pas non plus filtrer dessus pour deviner. Le ménage, en mode rôles, n'a pas de droit sur elle.

Deux choses restent, sans être des fuites de la colonne :
- **L'auteur lit la sienne.** Un relecteur verrait « vrai » si une route la lui envoyait. Voir D3.
- **Par déduction.** Un nouveau proche voit la marque sans la phrase. Jusqu'ici cela voulait dire « un lecteur a signalé » (point B1 de la seconde revue). Il y a maintenant une seconde cause. La déduction devient moins sûre, pas plus. Elle ne dit « relecteur » qu'à quelqu'un qui sait déjà que l'auteur vient d'arriver sans cercle. Mineur, à joindre à B1.

## 4. Défauts

**D1. La colonne vaut « montrée » par défaut. Mineur, à corriger avant la fusion.**
- Où : SQL 140, `sans_trace boolean NOT NULL DEFAULT false`.
- Une écriture future qui oublierait la colonne donnerait une phrase montrée sans ligne. C'est exactement ce que D-167 interdit, et le fichier se fige.
- Correction : retirer le défaut, ou le mettre à vrai. `demonstration_ecrire` (SQL 684) écrit alors `false` en toutes lettres.

**D2. Le moteur ne sait pas quoi faire d'une phrase sans trace dans un vrai cercle. Moyen : une réponse de Game design avant le gel, pas du code.**
- Où : SQL 734-737 (la marque se lit comme la réponse) contre SQL 753 (la phrase jamais).
- Le cas : le relecteur passé dans un vrai cercle à midi. Sa réponse y vaut. Ses proches voient la marque « raison écrite », jamais la phrase, et le bit `effacee_avant_revelation` à faux.
- Pour le moteur, cela ressemble à une phrase retirée sur signalement. Or elle n'a jamais été lisible : elle devrait sans doute compter comme une réponse sans phrase, comme après « Effacer ma phrase » avant la révélation (D-158 point 5).
- Si Game design veut cette lecture, il faut une information que le proche peut lire, donc sur la marque. La marque se fige avec le fichier.
- Si « comme une phrase retirée » lui convient, rien à changer : l'écrire dans l'en-tête.
- Je n'ai pas lu le moteur. Le cas est rare (au plus une phrase, sur deux jours).

**D3. Obligations pour les routes du lot 4. À écrire dans l'en-tête avant la fusion, mineur.**
- Toute lecture de la phrase pour un autre que l'auteur passe par la règle de lignes, au nom du lecteur. Une fonction qui la lirait sous le module interne devrait revérifier `sans_trace`.
- La colonne ne part jamais vers l'écran telle quelle. Avec UX : dit-on à l'auteur que son cercle ne lira pas cette phrase ? Rien pour le relecteur dans son cercle de démonstration.
- « Emporter mes données » de l'auteur : décider si la colonne y figure, et sous quels mots.

**D4. Deux tests manquent pour D-167. Mineur.**
- Le cas « aucun cercle » : écrit sans trace, caché à un proche rejoint ensuite. L'auteur le dit traité, aucun test ne le joue.
- Un vrai joueur dans le cercle de démonstration ne lit pas la phrase du relecteur. C'est ce qui prouve que la règle ne dépend pas de la garde.
- Le commentaire de tête du test (Test 4) dit encore « pour toute vraie personne, sauf une réponse en retard » : à mettre à jour.

**D5. Le test du journal accepte encore le journal d'une passe précédente. Mineur.**
- Où : Test 895-899. Les trois refus exigés sont dans tout journal où cette suite a déjà tourné. Les chiffrés, eux, sont tirés à chaque passe.
- Correction : provoquer en début de suite une erreur dont la requête porte un mot tiré au hasard, et exiger ce mot dans le journal.

**D6. EL067 au rejeu ne donne pas le rang de la ligne. Mineur.**
- Où : TS 329. Seul EL072 est traduit. Une ligne illisible ou sans son joueur (SQL 552, 571) remonte sans rang.
- Correction : même traitement pour EL067.

**D7. Sur une divergence du journal, « Signaler » échoue et la phrase signalée reste lisible. Observation, à trancher.**
- Où : SQL 416-419. C'est la correction demandée par la seconde revue, et aucun chemin normal n'y mène.
- Si le cas arrivait, le côté sûr pour le lecteur serait de retirer la phrase quand même. À décider avec Juridique, ou à écrire comme un choix.

**D8. Le nom de la colonne trompe un peu. Mineur, facultatif.**
- Un joueur inventé n'a pas de ligne de trace, et sa colonne dit « faux » (SQL 134-135). La colonne veut dire « jamais montrée à un proche ».
- Le commentaire l'explique. Un nom comme `jamais_montree` éviterait la confusion ; après le gel, il ne changera plus.

## 5. Prêt à quitter le brouillon ?

Oui, après D1 et la réponse de Game design à D2, et avec ce que D-167 point 3 exige déjà : la confirmation de Juridique sur la voie construite (la phrase jamais montrée). Les conditions écrites en tête (chiffrement de la trace, numéro) restent. D3 à D6 se corrigent dans la même passe. D7 et D8 se tranchent.

Pour la mise en service, inchangé depuis la seconde revue : B1, B2, C4 et la procédure de restauration.

## Décisions antérieures touchées

Aucune n'est modifiée. D-167 point 3 est appliquée par la voie « la phrase n'est jamais montrée ». Deux points sont à faire noter : le cas « aucun cercle », que D-167 ne nomme pas, et le fait que la règle ne repose plus sur la garde de `jeu/CONTRAT.md` 2.16.

## Limites

- Une seule passe des tests avec base, sur un PostgreSQL local aux réglages par défaut, pas celui de l'hébergeur.
- Je n'ai écrit aucune sonde : les conclusions de la partie 2 viennent de la lecture du SQL et des tests de l'auteur, que j'ai fait tourner. Je n'ai pas vérifié qu'ils échouent quand on retire la condition de la règle de lecture, faute de pouvoir modifier le dépôt.
- Le dossier de ma base était un dossier temporaire, hors du scratchpad : l'utilisateur `postgres` ne peut pas y écrire. Il est effacé.
- Je n'ai lu ni le moteur, ni `restauration.ts`, ni `compte.ts`. D2 repose sur D-158 point 5 et sur les règles de lecture.
- De `decisions.md`, j'ai lu D-167 et les points 1 à 4 de D-158, pas le reste. De `backend.md`, j'ai lu la définition, sans relire `projet.md`.
- La garde de 2.16 a été lue dans les migrations 0002 et 0009 et dans `CONTRAT.md`, pas dans les routes d'entrée ni dans `demonstration.ts`.
- Les routes du lot 4 n'existent pas : ce qui part vers l'écran se jugera là.
- Je partage une partie des angles morts de l'auteur et des deux premières revues : mêmes sources, même famille de modèle.
