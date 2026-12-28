<!-- La phrase d'Emporter mes données, selon UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la phrase d'Emporter mes données, selon UX

**Verdict.** OK avec corrections : la durée est exacte contre D-187 point 6, mais « dès que tu ouvres le jeu ce jour-là » est faux une partie du temps, et « te propose » n'a pas d'objet. Clarté : 6/10, parce que la première phrase se relit et que la deuxième contredit la date que le joueur a sous les yeux.

## La phrase corrigée, mot pour mot

> « places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu te propose quand tu devines, dans chacun de tes cercles (« nulle part » : dans aucun), sans dire lesquels. Le jeu le note la première fois que tu l'ouvres à partir de 18h la veille, pour ne pas te montrer deux fois la réponse d'un proche si un cercle change dans la journée. Ces notes servent jusqu'à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.

Elle fait 87 mots, contre 83 pour celle de Juridique. Je n'ai pas trouvé plus court sans perdre un fait.

## Ce qui change, et pourquoi

1. **« dès que tu ouvres le jeu ce jour-là » devient « la première fois que tu l'ouvres à partir de 18h la veille ».** C'est la seule correction obligatoire.
   - Dans le code, le « jour » est le jour de jeu : il va de 18h la veille à 18h (règle d'ajout de `0023-places-du-jour.sql`, `fin_du_jour_de_jeu` dans `0002-cloisonnement.sql`).
   - Un joueur qui ouvre le jeu le 27 à 19h et télécharge son fichier y lit donc « jour : 2026-12-28 ». La phrase actuelle lui dit que c'est noté « ce jour-là » : il croit à une erreur.
   - La nouvelle formule suit D-187 point 2 (« la première fois que j'ouvre le jeu à partir de 18h ») et explique la date sans définir « jour de jeu ».
   - Je l'ai déduit du code, pas vérifié sur un fichier produit.

2. **« te propose » devient « te propose quand tu devines ».** Seul, le verbe laisse la question « me propose quoi ? ». Avec « quand tu devines », le joueur reconnaît les visages de l'écran Deviner. La formule reste exacte pour un proche sans réponse, dont le visage est proposé sans carte.

3. **« sans leur nom » devient « sans dire lesquels ».** Le jeu parle de pseudos, pas de noms (deuxième ligne de l'en-tête). « Sans dire lesquels » couvre le pseudo et l'identifiant, ce que Juridique exige.

## Ce qui ne change pas

- **« nulle part »** ne bloque pas : la parenthèse l'explique là où on le lit, et le mot est la valeur exacte du fichier.
- **« nettoyage »** ne bloque pas : trois autres phrases de l'en-tête (`defi_en_cours`, `score_de_ton_defi`, `miroir`) finissent par les mêmes mots. Les garder identiques aide la lecture.
- **La durée** est exacte : « servent jusqu'à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h ». Elle ne dit pas « moins de 24 heures » et ne promet aucune durée fausse.
- **« si un cercle change dans la journée »** reste, car Juridique évite « quitté » exprès (retrait d'un membre, D-174). C'est un peu vague, mais ça se lit.

## Les faits de Juridique, tous gardés

- Un compte par cercle, sans les proches ni identifiant.
- Le sens de « nulle part ».
- Le but : ne pas montrer deux fois la réponse d'un proche.
- La validité jusqu'à 18h, puis l'effacement au ménage de 4h.
- Aucun « quitté ».

## Décisions antérieures touchées

Aucune. D-187 point 6 est appliqué, et son point 2 sert pour « à partir de 18h ». Les mots sont ceux de Juridique, recopiés « mot pour mot » : il doit confirmer les trois retouches avant qu'elles entrent dans le code.

## Limites

- **Un point pour Juridique, pas pour moi.** « Le jeu le note » laisse croire que le jeu garde un nombre. Il garde une ligne par proche, sous identifiant, et le fichier n'en donne que le compte. La phrase sur les départs le dit pour son cas (« notés sous des identifiants que ce fichier ne recopie pas »). Si Juridique veut la même franchise ici, il faut une phrase de plus, que je n'ai pas écrite.
- **« La première fois que tu l'ouvres » simplifie**, comme D-187 point 2 le note déjà : un lien d'invitation ne fige rien, et des places s'ajoutent en journée pour un proche apparu. Je garde la simplification.
- **Les autres clés ne sont pas vérifiées.** Le même décalage de date peut exister pour d'autres « jour » du fichier ; je n'ai regardé que celle-ci.
- **Tests non vérifiés.** Je n'ai pas cherché si un test compare cette phrase lettre pour lettre ; Back-end le saura.
- **Lectures partielles, pour tenir les 10 minutes.** Lus : ma définition, `CLAUDE.md` (fourni), D-187 en entier, l'avis de Juridique en entier, l'en-tête et les passages `places_du_jour` de `emporter.ts`, la migration 0023, et des extraits de `menage.ts` et `deviner.ts`. Pas lus en entier : `decisions.md`, `projet.md`, `vision.md`.
- **À tester avec de vraies personnes.** Faire lire la phrase à deux ou trois joueurs devant un fichier téléchargé après 18h, puis demander « que garde le jeu, et jusqu'à quand ? ». Regarder surtout si « à partir de 18h la veille » suffit à expliquer la date du lendemain.
- **Interdits respectés.** Rien modifié ; rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/emporter.ts (ligne 92)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0023-places-du-jour.sql (ligne 56)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0002-cloisonnement.sql (lignes 59 à 64)
- docs/etape-6/rapports/depart-en-journee-juridique.md (partie 3)
- docs/decisions.md (D-187, lignes 4433 à 4484)
