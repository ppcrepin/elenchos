<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : corrections après la quatrième revue, le rapport de l'auteur

## Réponse au brief

J'ai fait un seul commit, `398c3e65`, après `e06bbcc8`, dans le dossier de travail `.claude/worktrees/agent-a6cae35eec7c9b003`. Rien n'est poussé ni fusionné. Le brouillon reste dans `jeu/src/base/brouillons/`.

Fichiers modifiés :
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/0023-raison-ecrite.sql`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/raison-ecrite.ts`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/tests/socle/raison-ecrite-base.test.ts`

**D1 (majeur).**
- Les deux portes cherchent d'abord la phrase. Si elle est là, elles appellent le cœur, qu'un retrait existe déjà ou non. Si elle n'est pas là, elles rendent « déjà retirée » quand un retrait existe, sinon « introuvable ».
- « Signaler » exige toujours la marque d'abord, et garde ses contrôles du lecteur.
- Dans le cœur, une ligne au journal ou un retrait déjà là, quelle que soit son origine, vaut divergence.
- Un test par porte. La phrase est présente, un retrait est posé à la main. La phrase part, le proche ne la lit plus, et le second appel rend « déjà retirée ».

**D2.**
- Au rejeu, une ligne est divergente si la base dit une autre origine, un autre jour, ou une autre suspension déjà posée sur la ligne.
- Le cas de la revue est testé : la base dit « un lecteur » le 23, le fichier dit le 21 avec une suspension le 22. Le rejeu rend « divergent » sans erreur, et la ligne comme la suspension restent telles quelles.
- Côté programme, tout refus de la base donne maintenant le rang de la ligne et son code, sans identifiant ni message. Un test pose un refus pour l'essai (code 23514) et vérifie le texte exact du message.

**D3.**
- EL068 en tête des deux déclencheurs, la marque et la phrase, pour tout appelant qui n'est ni le module interne ni la démonstration. Ce contrôle passe avant toute lecture.
- En mode « repli », une écriture directe dans les tables rend donc EL068, au nom de soi comme d'un autre joueur. Une entrée de test a été ajoutée pour le second cas.
- Le test admin de Kim (EL073) se place désormais sous le module interne.

**D4.**
- Sur une ligne divergente, le rejeu fait maintenant comme le cœur. La phrase part, le retrait s'écrit s'il manque, et la marque est posée pour un effacement avant la révélation. La ligne de la base et la suspension ne changent pas.
- Les totaux de l'année suivent le même ordre que le cœur : le motif si quelque chose a changé, puis le retrait sur signalement si le retrait est nouveau.
- Différence qui reste avec le cœur : le rejeu n'émet pas l'avertissement de PostgreSQL, car le programme compte déjà `divergents`.
- Le test « seule la phrase part » est devenu « la phrase part, son retrait s'écrit ». Rejouer une seconde fois ne change rien, et rien n'est compté en plus.
- La tolérance que j'avais mise dans `verifierLesRetraits` est retirée.

**D5.** C'est construit et testé, mais seulement en partie. Je le dis franchement plus bas ; je ne l'ai pas écrit comme un « reste accepté ».
- La règle : une ligne « un lecteur » ne compte vers la suspension que si le retrait de sa phrase dit la même origine et le même jour. Une ligne que son retrait contredit, ou qui n'a pas de retrait, ne compte jamais.
- Deux tests au seuil de deux. Dans chacun, un vrai signalement plus tard ne suspend pas l'auteur, alors qu'il le suspendait avant cette correction. Le premier cas est Max (ligne « un lecteur », retrait « son auteur »). Le second est la porte « Signaler » de D1 (ligne du mercredi, retrait du mardi).
- La phrase « continue de compter… jusqu'à sa correction » est retirée de l'en-tête.
- Le test de la fenêtre de 90 jours est retouché. Ses retraits d'été sont maintenant ce que le cœur aurait laissé : la réponse, le retrait et la ligne, du même jour. Avant, ils n'étaient qu'une ligne seule, un état qu'aucun chemin du programme ne produit.

**D6.**
- L'en-tête dit maintenant qu'aux réglages par défaut, le journal de PostgreSQL garde le message, daté, mais pas le code EL072. Je l'ai vérifié dans le journal du serveur de test.
- Il dit aussi que l'accès du porteur à ce journal chez l'hébergeur n'est pas établi.
- Sixième obligation du lot 4 : la route reprend cet avertissement dans le journal du jeu, par un détail fixe de sa liste fermée, sans aucune valeur (`src/serveur/journal.ts`).

**D7.**
- Les tests demandés existent : D1 par porte, D2, et EL064 puis EL065 sur une phrase sans marque (Nils, sans cercle, rien d'écrit, pas même la réponse).
- Huit mutations, rejouées une à une sur le vrai fichier, puis le fichier a été remis à l'identique (vérifié par comparaison) :

| Mutation | Échecs | Tests qui échouent |
|---|---|---|
| sans `AND NOT jamais_montree` dans la règle de lecture | 8 | quatre tests, deux modes |
| sans EL064 dans le déclencheur de la phrase | 2 | « aucun cercle » |
| sans EL065 dans le déclencheur de la phrase | 4 | « aucun cercle » et « trois retraits » |
| portes de D1 remises dans l'ancien ordre | 4 | les deux tests D1 |
| compte de D5 sans la condition | 4 | désordre, et D1 « Signaler » |
| sans le contrôle de D3 dans la phrase | 8 | mode « repli », dont des échecs en chaîne |
| sans le contrôle du jour de D2 | 2 | test de divergence du rejeu |
| sans le retrait écrit par le rejeu de D4 | 2 | test de divergence du rejeu |

**D8.**
- « une ligne par phrase partie ».
- L'ordre des verrous nomme les lignes du total. Elles sont tenues jusqu'à la fin de la transaction, prises après la clé de l'auteur, toujours dans le même ordre (le motif, le retrait, la suspension).
- Le rejeu, qui tient en une transaction les clés de plusieurs auteurs, tourne le jeu fermé. Sinon, croisé avec un retrait, PostgreSQL lèverait un interblocage et annulerait l'un des deux.
- La limite du total après restauration inclut aussi les réponses écrites depuis la copie.

**Contrôles.**
- Base neuve à mon nom, un dossier temporaire, port 54461 vérifié libre avant. Le serveur est arrêté et effacé à la fin, et le port est de nouveau libre.
- Tests de base : 61 sur 61 dans les deux modes (55 de base et 6 du brouillon sans base), avec le témoin du journal de PostgreSQL.
- Le reste passe : les deux contrôles de types, `controle` (« Contrôle : OK », écrit dans un fichier), 255 tests sans base et 113 tests de règles.
- L'empreinte de `0015-departs.sql` est intacte. Aucune migration n'a changé, et le dossier de travail est propre après le commit.
- Migration en ligne : non.

## Décisions antérieures touchées

- **D-169 point 4.**
  - « Ce retrait ne compte pas » est appliqué par la règle de D5, qui est stricte.
  - L'en-tête dit les deux cas qu'elle laisse hors règle.
  - Couvrir ces deux cas demanderait de retoucher la ligne déjà là, ce que ce même point exclut aujourd'hui.
- **D-169 point 5.** Le rejeu divergent écrit maintenant le retrait manquant (D4). La voie choisie, effacer même en cas de divergence, ne change pas.
- **D-158 point 3.** Le total annuel compte aussi le retrait refait par un rejeu divergent venu de « Signaler », comme le fait le cœur.
- Je n'ai touché ni à `docs/decisions.md` ni à `docs/produit.md`.

## Limites

- **D5 couvre le cas « une autre origine », pas tout.**
  - Cas (a) : une ligne « un lecteur » datée du jour même où un vrai lecteur signale la phrase est identique à ce que le cœur écrirait. Elle compte une fois, comme ce signalement.
  - Cas (b) : après une restauration depuis une copie plus ancienne que le retrait, la ligne revient sans le retrait qui la contredisait. Le rejeu écrit un retrait qui lui ressemble, et elle compte. L'auteur lit alors, dans son retrait, l'origine de la ligne étrangère.
  - La procédure (corriger l'anomalie avant toute restauration) couvre le cas (b) ; le code ne le couvre pas.
  - Le coût de la couverture complète : une marque « ne compte pas », à sens unique, dans le journal et dans son fichier. Il faudrait reprendre le format du fichier, le rejeu et sa vérification, environ une heure de plus et une revue. Cela retouche aussi la ligne déjà là, ce que D-169 point 4 exclut aujourd'hui : c'est à trancher.
- **Ordre des dernières retouches.** Après la dernière série de tests, je n'ai changé qu'un commentaire, dans `raison-ecrite.ts`. Les contrôles de types et `controle` sont repassés ensuite ; les tests sans base et de règles ont tourné avant ce commentaire.
- **Avertissement du journal divergent.** Le serveur du jeu le reçoit avec son code, mais sa reprise dans le journal du jeu reste à construire, au lot 4.
- **Fichiers de travail.** Mes fichiers sont dans `(scratchpad) `, préfixés `backend-lot3-`, notamment `(scratchpad) backend-lot3-mutations4.py` et les sorties `backend-lot3-mut-*.txt`. Je n'ai touché ni `backend-lot3-avis-juridique.md` ni les fichiers de la revue.
