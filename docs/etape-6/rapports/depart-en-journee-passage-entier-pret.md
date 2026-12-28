<!-- Back-end, le relevé corrigé prêt à lancer, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le relevé corrigé, prêt à lancer

Les cinq corrections du Vérificateur sont faites : les quatre premières dans le code, la cinquième dans la liste des commandes. Les contrôles passent. Rien n'est lancé ni poussé.

Le commit `15399cbb` est sur ma branche de copie, `worktree-agent-a3a475c18f7932cfa`, par-dessus `f12a0ffc`. Ni `main` ni la branche de travail ne sont touchées. Migration : non.

## Ce qui a changé
- **Correction 1** : la composition de plus est appliquée telle qu'il l'écrit. Si elle lève une erreur, le passage s'arrête au lieu d'ajouter des issues (`passage-releves.ts`).
- **Corrections 2 et 3** : elles sont appliquées mot pour mot dans `g3` (`passage-lanceur.ts`).
- **Correction 4** : le mode `--garde1 <gardée…> -- <passage C…>`.
  - Il vérifie que le passage de C est complet, puis compare les quinze champs famille par famille. Il s'arrête au premier écart.
  - Il ne dit que « tenue », ou la famille et le champ du premier écart. J'ai retiré du message les valeurs comparées : c'étaient des chiffres par famille.
  - Si G1 est tenue, il écrit l'attestation `(scratchpad) backend-passage-g1-tenue.json`, avec l'empreinte de chaque fichier gardé et de chaque fichier de C. Le fichier va dans le dossier du premier fichier de C. Il est refusé s'il existe déjà.
  - Toute somme autre que celle de C sur tous les mondes refuse sans cette attestation. Elle refuse aussi si un fichier nommé dedans a changé depuis.
- **Un ajout au-delà de la lettre, à juger** : G3 refuse lui aussi sans l'attestation, et sans les fichiers de C exacts sur lesquels G1 a été tenue. Le Vérificateur écrit « rien d'autre n'est lancé ni lu, pour aucune des trois constructions », et G3 affiche des nombres de paires.
- **Trois tests de plus**, sur des lignes fabriquées : l'attestation, les groupes de G3 et le dénominateur vide. Les refus de la ligne de commande sont essayés à la main sur des fichiers jetables, supprimés ensuite.

## Les contrôles
- `npx tsc -p tsconfig.json` et `npx tsc -p tsconfig.interface.json` : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base : 358, dont 357 réussis, 0 échec et 1 « à faire », celui d'avant.
- tests/regles : 162, dont 161 réussis, 0 échec et 1 « à faire ».
- **Famille 72, sous les trois constructions** : chaque ligne entière, relevés compris, est identique à celle d'avant les corrections, secondes mises à part. Sous C, les quinze champs sont égaux à sa ligne gardée.
- Les sorties sont dans les fichiers `backend-ctl2-*` du scratchpad. Elles contiennent des relevés et ne sont pas à lire.

## Les commandes, dans l'ordre
Les commandes 2 à 5 se lancent depuis `.claude/worktrees/agent-a3a475c18f7932cfa/jeu`. Dans ces commandes, S désigne `(scratchpad)` ; les commandes de la partie 1 l'écrivent en entier.

**1. Les files de morceaux.** Ce sont quatre files par construction, chacune en tâche de fond. Pour C :
- `cd .claude/worktrees/agent-a3a475c18f7932cfa/jeu && for i in 1 2 3 7 8 9; do node tests/socle/passage-entier.ts C tous $i/32 (scratchpad) backend-passage-c-$(printf %02d $i).jsonl; done`
- la même commande avec `for i in 4 5 6 10 11 12` ;
- puis avec `for i in $(seq 13 22)` ;
- puis avec `for i in $(seq 23 32)`.

Pour les deux autres constructions, remplacer `C` par `sans-delai` et `backend-passage-c-` par `backend-passage-sansdelai-`. Puis remplacer `C` par `avant` et `backend-passage-c-` par `backend-passage-avant-`.

Durées et limites :
- Les morceaux 1 à 6 sous C et sous D-187 sans délai prennent 20 à 21 minutes chacun. Ils dépassent donc 10 minutes et sont à autoriser.
- Les autres morceaux prennent 8,6 minutes au plus.
- Il faut au plus deux morceaux lourds à la fois, pour la mémoire. Les deux premières files le garantissent.

**2. G1 seule.** Si elle n'est pas tenue, on ne lance plus rien.
- `node tests/socle/passage-entier.ts --garde1 S/backend-critere-c-tous-*.jsonl -- S/backend-passage-c-[0-9][0-9].jsonl`

**3. G3.**
- `node tests/socle/passage-entier.ts --g3 S/backend-passage-c-[0-9][0-9].jsonl -- S/backend-passage-sansdelai-[0-9][0-9].jsonl -- S/backend-passage-avant-[0-9][0-9].jsonl > S/backend-passage-g3.txt 2>&1`

**4. Les trois sommes.**
- `node tests/socle/passage-entier.ts --somme C tous 32 S/backend-passage-c-[0-9][0-9].jsonl --gardee S/backend-critere-c-tous-*.jsonl > S/backend-passage-c-somme.txt 2>&1`
- `node tests/socle/passage-entier.ts --somme sans-delai tous 32 S/backend-passage-sansdelai-[0-9][0-9].jsonl > S/backend-passage-sansdelai-somme.txt 2>&1`
- `node tests/socle/passage-entier.ts --somme avant tous 32 S/backend-passage-avant-[0-9][0-9].jsonl > S/backend-passage-avant-somme.txt 2>&1`

**5. G2 sans vol, avec sa somme.** Le rejeu prend 84 s. La somme demande l'attestation, et la ligne « tenue » de G2 s'y lit en premier.
- `node tests/socle/passage-entier.ts sans-delai sans-vol 1/1 S/backend-passage-sansdelai-sansvol.jsonl`
- `node tests/socle/passage-entier.ts --somme sans-delai sans-vol 1 S/backend-passage-sansdelai-sansvol.jsonl > S/backend-passage-sansdelai-sansvol-somme.txt 2>&1`

Les noms de fichiers des morceaux finissent par `[0-9][0-9]`. Sinon, le fichier sans vol entrerait dans G3 et dans la somme de D-187 sans délai, qui le refuseraient.
