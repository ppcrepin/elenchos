<!-- Troisième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la troisième revue de code

**Verdict : OK avec corrections.** C1, C4, m2 et m3 sont fermés ; C2 l'est dans le code et dans `DECISIONS-TECHNIQUES.md`, pas encore dans la note de mise en ligne ; la ligne des cartes dit vrai ; le test du ménage ne gêne aucun autre test ; aucun défaut nouveau ne bloque la fusion.

Je n'ai rien lancé ni modifié. Tout vient de la lecture du diff de `2897567e` et des sources de la copie. Les chiffres de tests (1517 sur 1518) sont ceux de l'auteur, non revérifiés.

## Les constats de la seconde revue

| Constat | État | Ce que j'ai vérifié |
|---|---|---|
| C1 | Fermé | `refuser()` est dans le `try` des deux tests (`places-du-jour.test.ts:438-443` et `455-460`). `lever()` reste dans le `finally`, avec `IF EXISTS` partout : une pose qui échoue à mi-chemin est retirée. |
| C2 | Fermé à moitié | Le paragraphe « La place du jour » est bien en 1.5 de `DECISIONS-TECHNIQUES.md` (ligne 156). Il dit la ligne, ce qui est normal (`nombre: 1` isolé), ce qui est une alerte (`nombre: 2`, ou des `1` répétés), et le remède. Le commentaire de `placer` y renvoie. **La note de mise en ligne n'a pas la phrase** : aucune occurrence sous `docs/etape-6/sortie/`. L'auteur le dit et fournit la phrase. Voir N1. |
| C4 | Fermé | Le test existe, en dernier du `describe`, dans les deux modes. La frontière est juste : le ménage efface quand `fin_du_jour_de_jeu(jour) <= instant_du_jeu()`, soit mercredi 18:00:00.000 inclus ; à 17:59:59.999, rien ne part. Le cercle réveillé et la clé changée restent ouverts, déjà dits au tour d'avant. |
| m2 | Fermé | `RELEASE SAVEPOINT` suit le `ROLLBACK TO` (`deviner.ts:386-387`). C'est valide : le retour arrière garde le point de reprise, le relâcher ensuite est permis. |
| m3 | Fermé | Après le second refus, `placer` rend la journée relue après le premier (`deviner.ts:409`). Deux lectures au plus dans ce cas, plus de troisième. Le cas « écrites » relit toujours une fois, comme avant. |

C3 n'était pas à juger. L'auteur dit que l'en-tête de 0023 n'a pas bougé dans ce tour : le diff le confirme, aucune migration n'y figure.

## La ligne des cartes de CONTRAT.md, partie 3

**Elle dit vrai par le code.** Quatre affirmations, quatre preuves.

- **« Reçues avant 18h00, même si leur enregistrement finit un peu après. »** L'heure jugée est prise à l'arrivée de la demande (`serveur.ts:321`), avant toute attente de connexion. `repondre.ts:299-301` la passe à `reponseAcceptee`, et `en_retard` s'écrit d'après ce jugement (`repondre.ts:321`), pas d'après l'heure de l'écriture.
- **« Et déjà enregistrées à cette ouverture. »** `lireJournee` lit la table `reponse` sans filtre d'heure (`deviner.ts:200-203`), en lecture validée : elle voit ce qui est validé à cet instant.
- **« Une réponse en retard n'est jamais servie. »** Le moteur écarte `tardive` (`regles/cartes.ts:195`).
- **« N'entre pas dans cette manche. »** Une manche ouverte ne montre que ses cartes écrites (`composer`, `deviner.ts:339-341`).

Deux réserves de forme, voir N3.

## Le test du ménage peut-il gêner un autre test ?

**Non.**

- **Autres fichiers.** Chaque `baseDeTest` crée son propre schéma, au nom tiré au hasard (`aides.ts:39-45`), détruit à la fin. Le ménage ne sort pas de ce schéma.
- **L'autre mode du même fichier.** Les deux `describe` (rôles, repli) ont chacun leur base. Le ménage de l'un ne touche pas l'autre.
- **Les tests du même `describe`.** Il est déclaré en dernier, et les tests d'un `describe` se jouent dans l'ordre, un à la fois (`--test-concurrency=1` pour les fichiers).
- **L'heure.** L'instant est passé au ménage pour sa seule transaction. L'horloge du serveur d'essai n'est pas touchée.
- **Si quelqu'un ajoute un test après lui.** Le risque reste faible : chaque test bâtit son propre monde (`batir`), et le ménage n'efface que des échéances passées. Le commentaire « en dernier » suffit.

Une fragilité légère : `bilan.placesDuJour >= 4` dépend des restes des tests précédents, d'où le `>=`. C'est correct, et l'assertion forte est `lignes() === 0`.

## Constats nouveaux

### Bloquant
Aucun.

### À corriger avant la mise en ligne (pas avant la fusion)

**N1. La phrase de surveillance n'est pas dans la note de mise en ligne.**
- Où : `docs/etape-6/sortie/note-mise-en-ligne.md`.
- La phrase de l'auteur est juste et conforme au code. Elle est à poser par l'orchestrateur. Sans elle, C2 n'est fermé que pour qui lit `DECISIONS-TECHNIQUES.md`.

### Mineur

**N2. L'en-tête du fichier de test n'est plus exact.**
- `places-du-jour.test.ts:21` dit encore « Le ménage des places est dans tests/socle/menage.test.ts ». Le test de 18h pile est maintenant ici. Une ligne à ajuster.

**N3. Deux tournures de la ligne des cartes.**
- « Réponses fermées » : le contrat dit d'ordinaire qu'un texte ferme, pas une réponse. La parenthèse le rattrape. « Reçues avant 18h00 » serait plus net.
- « Ses cartes s'écrivent à son ouverture » : deux possessifs, deux possesseurs. Proposition : « les cartes d'une manche s'écrivent à son ouverture ».

**N4. Le `return j` final de `placer` n'est plus atteignable** (`deviner.ts:412`). Sans effet. Il peut rester : TypeScript le demande sans doute.

**N5. L'ordre des champs dans l'exemple du journal.**
- `DECISIONS-TECHNIQUES.md` écrit `evenement, erreur, detail, nombre`. Le code les passe dans l'ordre `evenement, detail, erreur, nombre`. Le test compare des objets, donc ne tranche pas l'ordre. Sans conséquence si l'on cherche `"detail":"places du jour refusees"`, comme le dit la phrase de la note. À aligner seulement si `assainir` ne réordonne pas (non lu).

**N6. Ce que la ligne des cartes ne dit pas, et qui relève du délai après 18h.**
- « Parmi les réponses déjà enregistrées à l'ouverture » est une condition nécessaire, pas suffisante. Depuis D-187, un proche partagé placé « nulle part » à la première lecture n'est pas servi, même si sa réponse est enregistrée avant l'ouverture. La ligne suivante du contrat (« ou nulle part ») le couvre à demi. Je ne le classe pas ici : c'est le sujet jugé à part.

## Décisions antérieures touchées

- **D-187** : points 5 et 6 toujours tenus ; rien de neuf.
- **P-07** : tenu. La ligne de journal reste sans donnée de joueur, et le test le vérifie.
- **Règle 6** : la ligne des cartes est précisée, la règle ne change pas.
- **D-043** (rien ne se calcule à 18h pile) : tenu. Le ménage efface à la passe qui suit 18h, il ne calcule rien.
- Aucune question au porteur ne sort de cette revue.

## Limites

- Lecture seule : aucun test lancé. Le passage du test du ménage dans les deux modes est celui de l'auteur.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier dans ce budget de 8 minutes. Cohérence doit couvrir le reste.
- Je n'ai pas lu `assainir` (`journal.ts`), ni le corps de `passe` du ménage au-delà de la ligne des places. Je suppose qu'une passe sur les restes des tests précédents ne lève pas ; l'auteur l'a observé, pas moi.
- L'ordre d'exécution dans un `describe` est celui que je connais de `node:test`, non observé ici.
- Hypothèse non vérifiée, hors périmètre : une réponse reçue avant 18h mais enregistrée après un geste déjà posé dans une manche ouverte ne fait pas rejuger ce geste, puisque seul un retard appelle `rejugerApresUnRetard` (`repondre.ts:324`). La fenêtre est de quelques secondes après 18h. À regarder avec le sujet du délai.
- À observer avec de vraies personnes : la fréquence de la ligne `places du jour refusees` les premiers soirs.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/repondre.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/serveur.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/journal.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/menage.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0002-cloisonnement.sql
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/regles/cartes.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/menage.test.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/aides.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/CONTRAT.md
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/DECISIONS-TECHNIQUES.md
- .claude/worktrees/agent-a3a475c18f7932cfa/docs/etape-6/sortie/note-mise-en-ligne.md
- docs/etape-6/rapports/depart-en-journee-revue-de-code-2.md
- docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md
- (scratchpad) orch-d187-diff-3.patch
