<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : D-169 appliquée, le rapport de l'auteur

Le commit `e06bbcc8` suit `762dea06`, dans le worktree `.claude/worktrees/agent-a6cae35eec7c9b003` (branche `worktree-agent-a6cae35eec7c9b003`). Rien n'est poussé ni fusionné. Le brouillon reste dans `src/base/brouillons/`, et aucune migration en service ne change.

Fichiers modifiés :
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/0023-raison-ecrite.sql`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/raison-ecrite.ts`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/tests/socle/raison-ecrite-base.test.ts`

## Point 2 : pas de marque pour une phrase jamais montrée (premier choix)

- **Ce qui est construit.**
  - La fonction d'écriture écrit d'abord la phrase. Elle n'écrit la marque et la ligne de trace que si la ligne est due.
  - La phrase et son retrait dépendent maintenant de la réponse, plus de la marque.
  - Les contrôles d'écriture (texte du jour, même transaction, règles acceptées, suspension) passent du déclencheur de la marque à celui de la phrase.
  - Un déclencheur refuse toute marque posée sur une phrase jamais montrée, avec un nouveau refus fixe (EL073).
- **Les écrans de l'auteur lisent-ils sa phrase sans passer par la marque ?**
  - Dans la base, oui. La règle de lecture de l'auteur ne dépend pas de la marque.
  - « Effacer ma phrase » lisait la marque. Elle lit maintenant la réponse et la phrase. Un test montre qu'une phrase sans marque s'efface (Kim).
  - Les routes (fiche, révélation, « Emporter mes données ») n'existent pas encore. Les deux conditions sont donc écrites en tête comme obligations du lot 4 : les écrans de l'auteur lisent la phrase et le retrait, jamais la marque ; rien d'autre que le moteur ne lit la marque. Aucun fichier de `src/serveur` ne lit la marque aujourd'hui (`emporter.ts` compris).
- **Rien d'autre ne lit la marque ?** C'est vérifié.
  - Le compte des retraits lit le journal. Les mesures ne lisent rien de la raison écrite.
  - Les lecteurs restants de la marque : « Signaler », la règle de lecture du proche, le moteur à venir. Pour une phrase sans marque, « Signaler » rend « introuvable », comme avant.
  - Le rejeu et sa vérification lisaient l'existence de la marque. Ils lisent maintenant celle de la réponse. Sans ce changement, l'effacement d'une phrase sans marque ne serait pas rejoué après une restauration.
- **La phrase en retard : couverte.**
  - Rien d'autre que le moteur et la règle du proche ne lit sa marque. Cette règle montrait la marque d'une réponse en retard sans jamais montrer la phrase.
  - La règle s'applique donc aussi au retard. La phrase est écrite « jamais montrée », sans marque.
  - Le test de lecture le dit : la phrase en retard de Paul n'a plus de marque.
- **Tests « pas de marque » :**
  - démonstration puis vrai cercle (Remi : pas de marque pour T05, une marque pour T06, et Tom ne voit que celle-ci) ;
  - aucun cercle (Kim, plus le refus EL073 et l'effacement sans marque) ;
  - en retard (Paul) ;
  - Lou ;
  - Pia, entrée de force : elle voit la réponse, pas de marque, pas de phrase ; le relecteur lit la sienne. C'est le test « entré de force » repris.
- **Point 7, le test de base.**
  - Ugo lit pour Lou (phrase sans trace) exactement ce qu'il lit pour Vic, du même cercle, qui a répondu sans phrase.
  - C'est la même ligne de réponse, aux mêmes colonnes, sans marque, sans phrase, sans retrait.
- **Point 7, les quatre tests du moteur.** Ils ne peuvent pas venir maintenant. Le moteur (`src/regles`) ne lit pas encore la marque : il n'a aucune entrée où la mettre. Je confirme le choix de l'orchestrateur : ces tests viennent au lot où le moteur lit la marque.

## Point 4 : un journal divergent ne bloque plus un retrait

- **Les deux portes font la même chose.** Dans le cœur, une ligne du journal (ou un retrait) qui dit une autre origine n'est plus refusée.
  - La phrase est effacée sans être lue.
  - La ligne déjà là n'est pas réécrite.
  - Le retrait s'écrit s'il manque. Pour « Signaler », l'annonce est donc due. Pour « Effacer ma phrase » avant la révélation, la marque le dit.
  - Ce retrait ne compte pas vers la suspension.
- **Le total annuel.**
  - Il n'existait pas (première revue, 7.7). Je l'ai construit : la table `total_retrait_ecrite` (année, sorte, nombre), sans personne, écrite par le cœur et par le rejeu, lue par le propriétaire seul.
  - Un retrait venu de « Signaler » y compte, sur divergence comme sans. Un retrait venu de « Effacer ma phrase » n'y compte pas.
  - Ce total ne dépend pas du refus des mesures : ce n'est pas une mesure. J'ai écarté le compteur existant que je recommandais au premier tour, parce qu'il en dépend.
- **Le motif fixe, et par quel canal.** Il passe par deux canaux, sans identifiant ni phrase :
  - le total `journal_divergent` de l'année : le porteur le lit avec les autres totaux, et l'équipe l'apprend par son rapport (D-052 point 3) ;
  - un avertissement au journal de PostgreSQL, EL072, « raison ecrite : journal des retraits divergent, phrase retiree quand meme », daté, pour le porteur en cas d'incident (D-048). Vérifié dans le journal du serveur de test : le message et le nom de la fonction, aucune valeur.
- **Ce qui est écrit en tête :**
  - l'anomalie se corrige avant toute nouvelle restauration ;
  - le reste accepté : si un retrait existait déjà, l'auteur peut ne rien recevoir de nouveau, ce qui touche D-158 point 3 (question possible aux avocats) ;
  - un second reste : une ligne « lecteur » déjà là, d'une autre origine, continue de compter vers la suspension jusqu'à sa correction, puisqu'elle n'est pas réécrite.
- **C5 est repris.** Il y a un test par porte, avec un seuil de un pour montrer qu'aucune suspension ne s'ajoute.

## Point 5 : le rejeu efface même en divergence

- **Ma recommandation, construite :** le rejeu efface la phrase même sur une ligne divergente.
  - C'est la voie la plus sûre, parce qu'elle ne dépend pas de la discipline de la procédure.
  - Il ne touche à rien d'autre : ni la ligne, ni le retrait, ni la marque, ni la suspension. Le doute profite à l'auteur.
  - La fonction rend « refait », « inchange » ou « divergent ». Le programme compte les lignes divergentes, par leur nombre seulement, et continue.
- **La procédure garde aussi l'autre barrière :** le jeu ne rouvre qu'après le rejeu et sa vérification. Des lignes divergentes ne bloquent pas la réouverture, mais on les examine avant toute nouvelle restauration. C'est écrit en tête.

## Point 6 : en tête

La trace tient sans la garde : un test le montre, et un vrai joueur dans ce cercle ne voit pas non plus de marque. La garde reste due pour les réponses. Si elle est levée, D-167 se relit pour les réponses et pour ce qu'on dit au relecteur. La borne « jamais partagé avec une autre personne réelle » se garde.

## Contrôles

- **Tests avec base, deux modes.** Deux passes complètes, 51 sur 51, puis 57 sur 57 avec les 6 tests sans base du brouillon. Le journal de PostgreSQL est vérifié à chaque passe.
- **Le serveur de test.** Port 54461, vérifié libre avant. Dossier un dossier temporaire. Le serveur est arrêté et le dossier effacé ; le port est libre après.
- **Mutation 1.** J'ai retiré la condition « pas de marque » dans la fonction et dans le déclencheur. 12 tests échouent, 6 par mode : écrire, lire, démonstration, Lou, Kim, Pia. J'ai remis le fichier.
- **Mutation 2.** J'ai remis le refus dans le cœur et retiré l'effacement du rejeu en divergence. 4 tests échouent, 2 par mode : le cœur, le rejeu. J'ai remis le fichier, à l'identique (vérifié par comparaison).
- **Le reste.**
  - `tsc` sans erreur sur les deux configurations.
  - `controle` : OK. Sa sortie est dans `(scratchpad) backend-lot3-controle.txt`.
  - Tests sans base : 255 sur 255. Règles : 113 sur 113.
  - L'empreinte de `0015-departs.sql` n'a pas changé.
  - L'arbre de travail est propre après le commit.
- **Dit franchement.** Une ligne de commentaire du SQL (la liste de ce que vérifie la phrase) a été corrigée après les tests, avant le commit. C'est un commentaire seul, sans effet sur le code.

## Décisions antérieures touchées

- **D-169 points 2 à 7 :** appliqués comme décrit.
- **D-154 points 1 et 6 :** le cas de la réponse en retard est confirmé. La ligne de plus au porteur prévue par D-169 point 8 s'applique.
- **D-158 point 3 :** le total annuel existe maintenant. L'annonce reste accepté sur divergence est écrit.
- **D-154 point 2 :** l'exception sur divergence est construite.
- **La correction C5 de la seconde revue :** remplacée.
- **Codes de refus.** EL072 n'est plus un refus : c'est l'avertissement d'un journal divergent. EL073 est le nouveau refus.
- **Interface du rejeu.** `cloison_rejouer_retrait` rend maintenant un texte, et `rejouerLesRetraits` rend `{ refaits, divergents }`.

## Limites

- Le total annuel n'a pas de durée de garde fixée : D-158 point 3 n'en donne pas. La carte des données dit « sans limite : anonyme », ce qui est à confirmer.
- Après une restauration, le total revient avec la copie. Le rejeu y remet les retraits et les suspensions qu'il refait, mais pas ceux d'un joueur né ou effacé depuis la copie : sa ligne n'est pas rejouée. C'est testé (3 au lieu de 4) et écrit en tête.
- Une phrase sans marque écrite dans un point de sauvegarde, sa réponse hors de ce point, passe. Elle reste dans la transaction de sa réponse. C'est écrit au déclencheur.
- L'avertissement EL072 ne va qu'au journal de PostgreSQL. Aucune route ne le reprend dans le journal du jeu.
- La quatrième revue de code prévue par D-169 point 7 doit relire les points 2 et 4 avant le gel.
