<!-- Seconde revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la seconde revue de code

**Verdict : OK avec corrections.** A1 à A5 sont fermés, M6 l'est à moitié ; la seconde tentative d'A3 est saine ; il reste quatre petites corrections, dont aucune ne bloque la fusion.

Je n'ai rien lancé ni modifié. Tout vient de la lecture du diff et des sources de la copie. Les chiffres de tests et les sept mutations sont ceux de l'auteur, non revérifiés.

## Les constats de la première revue

| Constat | État | Ce que j'ai vérifié |
|---|---|---|
| A1 | Fermé | Trois tests par la vraie route, départ par `POST /api/cercle/quitter`, retour par l'aide `entrer`. Le premier échoue si une ligne orpheline est ignorée : Hugo serait replacé dans « Famille ». |
| A2 | Fermé | L'ouverture comme première demande vérifie les places en base avant le départ. Le geste est testé après effacement des places par l'administrateur. L'écart nommé (valider « Amis » d'abord) ne retire rien à la preuve. |
| A3 | Fermé, deux réserves | Voir la section suivante, et C2, C4. |
| A4 | Fermé | L'en-tête et le titre du test disent ce qu'ils prouvent. La comparaison aux 18 011 journées ne se rejoue pas, et l'auteur le dit. La phrase trop forte du commit `d4931992` reste, corrigée dans `055c670f` : acceptable. |
| A5 | Fermé | La phrase d'`emporter.ts` est identique, caractère pour caractère, à celle de `depart-en-journee-emporter-ux-2.md` (ligne 23). `LISEZMOI.md` et l'en-tête de 0023 listent les gestes de Deviner et « Emporter mes données ». Voir C3. |
| M6 | À moitié | Le jour futur et l'effet c sont faits. Le ménage à 18h pile n'est ni fait ni cité dans le rapport. Le cercle réveillé et la clé changée restent ouverts, et l'auteur le dit. |

## La seconde tentative d'A3

- **Pas de boucle.** `for (const essai of [1, 2])` : deux ajouts au plus, trois lectures au plus (`deviner.ts:399-409`).
- **Pas d'écriture partielle.** Un seul `INSERT` sous un point de reprise : tout passe ou rien.
- **Pas de transaction laissée en échec.** `ROLLBACK TO SAVEPOINT` est joué avant tout tri du code. Une autre erreur remonte, et la transaction englobante s'annule.
- **La relecture voit bien le départ.** Les transactions s'ouvrent par un `BEGIN` simple (`connexion.ts:93`), donc en lecture validée : chaque requête voit ce qui vient d'être validé. En lecture répétable, la seconde tentative aurait échoué à l'identique.
- **La règle ne change pas.** Le tirage est à clés, donc sans état. La seconde tentative donne les places d'une première lecture faite juste après le départ : c'est l'écart a déjà accepté.
- **Verrous.** Rien de neuf : le geste tient la manche, l'ouverture tient le cercle, quelques millisecondes de plus dans le seul cas d'un refus.

## Le déclencheur d'essai

- **Retiré même si le test échoue : oui.** `lever()` est dans un `finally` dans les deux tests, avec `IF EXISTS` partout.
- **Une faille : `refuser()` est appelé avant le `try`.** S'il échoue à mi-chemin (séquence créée, fonction refusée), rien n'est retiré. Le test suivant casse alors sur `CREATE SEQUENCE`, ou hérite du déclencheur. Voir C1.
- Le compteur est juste : la ligne qui lève arrête l'instruction, donc un refus consomme une valeur. Avec `reste = 1`, la seconde tentative passe ; avec `reste = 2`, les deux échouent.

## La ligne de journal

**Aucune donnée de joueur.** Quatre champs :
- `evenement` et `detail` viennent de listes fermées ;
- `erreur` ne peut valoir que `23503` ou `42501`, puisque tout autre code remonte avant ;
- `nombre` vaut 1 ou 2.

Il n'y a ni numéro de requête, ni route, ni jour. Le test du premier refus compare la ligne entière et vérifie l'absence d'identifiant et de jour.

## Constats nouveaux

### Bloquant
Aucun.

### À corriger avant la fusion

**C1. `refuser()` hors du `try`.**
- Où : `jeu/tests/socle/places-du-jour.test.ts`, les deux tests d'A3.
- Correction : le déplacer dans le `try`, ou poser un `afterEach(lever)` dans ce `describe`. Deux lignes.

**C2. La nouvelle ligne de journal n'est documentée nulle part hors du code.**
- `places du jour refusees` n'apparaît que dans `journal.ts`, `deviner.ts` et le test.
- Le détail précédent, `jour des badges note`, figure dans `jeu/DECISIONS-TECHNIQUES.md` et dans `docs/etape-6/sortie/note-mise-en-ligne.md`.
- Sans cela, le « défaut qui revient en silence » d'A3 n'est fermé que si quelqu'un sait quoi chercher. L'auteur le dit pour la note ; je l'étends à `DECISIONS-TECHNIQUES.md`.
- À écrire : une ligne isolée avec `nombre: 1` est normale ; une ligne avec `nombre: 2`, ou des lignes répétées, est une alerte.

**C3. L'en-tête de la migration 0023 a changé, donc son empreinte aussi.**
- C'est permis seulement si 0023 n'a été jouée sur aucune base qui dure. Sinon le serveur verra une migration modifiée au démarrage.
- La première revue disait « tant que 0023 peut encore être réécrite ». À confirmer par l'orchestrateur avant la fusion. Je ne peux pas le vérifier d'ici.

**C4. M6 : dire le reste.**
- Le ménage à 18h pile manque, sans mention. `menage.test.ts` n'est pas dans le diff.
- Soit l'ajouter, soit l'inscrire aux limites avec le cercle réveillé et la clé changée.

### Mineur

**m1. Après deux refus, l'ouverture tire la manche sans places.**
- C'est un choix : servir plutôt que refuser. Je le garde, car l'ancienne garde tient encore et un refus bloquerait tout le jeu à 18h.
- Sa contrepartie est C2 : rien n'alerte seul. Si la règle d'ajout devenait fautive, chaque demande écrirait deux lignes. C'est visible, mais seulement pour qui lit le journal.

**m2. Le point de reprise n'est pas relâché après un refus.**
- Un second `SAVEPOINT` du même nom se pose par-dessus. Sans effet : deux au plus, relâchés à la fin de la transaction. Un `RELEASE` après le `ROLLBACK TO` serait plus net.

**m3. La troisième lecture, après le second refus, ne sert à rien.**
- La journée vient d'être relue et rien n'a été écrit. Environ sept requêtes de trop, dans un cas qui ne doit jamais arriver.

**m4. La fonction d'essai est en `SECURITY DEFINER` sans `search_path` fixé.**
- Sans risque ici : base d'essai, noms qualifiés par le schéma.

## Avis sur l'option de M1 (15 secondes après 18h)

- **Favorable au principe, pas dans cette fusion.** Différer la place d'un proche sans réponse visible est la bonne voie ; borner Répondre toucherait la règle 6 pour un cas rare, et je ne la recommande pas non plus.
- **Un cas manque à l'option.** Si le joueur ouvre une manche pendant ces 15 secondes, un proche placé ensuite dans ce cercle arrive après le tirage : sa réponse est perdue pour la journée. Ce cas doit être écrit et testé (un troisième test), et Game design doit dire où va ce proche.
- **La fenêtre est moins rare que le rapport ne le dit.** Le réglage par défaut est de 5 connexions par module (`connexion.ts:47`) : l'attente d'une connexion est probable à 18h, justement. Les 15 secondes couvrent l'attente (10 s), pas la durée de l'écriture, qui n'a pas de limite. L'option réduit la fenêtre, elle ne la ferme pas.

## Décisions antérieures touchées

- **D-187** : points 5 et 6 confirmés. Le point 4 a n'est touché que si l'option de M1 est retenue ; elle demande alors une entrée au journal des décisions, après l'avis de Game design.
- **P-07** : tenu par la nouvelle ligne de journal.
- **D-052, D-011, D-065 point 1, D-043, D-126 point 5 e** : rien de neuf par rapport à la première revue.
- Aucune question au porteur ne sort de cette revue.

## Limites

- Lecture seule : aucun test lancé, aucune mutation rejouée. Le comportement du déclencheur d'essai en mode « repli » est déduit, non observé.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier dans ce budget de 15 minutes. Cohérence doit couvrir le reste.
- Je n'ai pas lu les routes « Quitter » et « Tout effacer », ni les fonctions `cloison_mes_proches` et `cloison_mes_membres`. Si la règle d'ajout et la lecture de la journée ne définissent pas « un proche » de la même façon, les deux tentatives échoueraient à chaque demande. Le journal le montrerait dès le premier jour (C2).
- Le nombre réel de connexions en ligne peut différer du défaut de 5 : je n'ai pas lu le réglage de production.
- La course réelle entre un ajout et un départ n'est toujours pas reproduite, et l'auteur le dit. Le déclencheur imite le refus, pas la concurrence.
- À observer avec de vraies personnes : la fréquence de la ligne `places du jour refusees` les premiers soirs, et celle de M1 à 18h.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/journal.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/transaction.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/connexion.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0023-places-du-jour.sql
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/DECISIONS-TECHNIQUES.md
- .claude/worktrees/agent-a3a475c18f7932cfa/docs/etape-6/sortie/note-mise-en-ligne.md
- docs/etape-6/rapports/depart-en-journee-emporter-ux-2.md
- (scratchpad) orch-d187-diff-2.patch
