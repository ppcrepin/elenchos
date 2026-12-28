<!-- Back-end, la limite des certificats, les deux ajouts, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats : les deux ajouts

Les corrections 3 et 4 du Vérificateur sont faites, dans un nouveau commit de mon worktree. Tous les contrôles passent.

**Correction 3 : l'entrée du programme est essayée.**
- Un nouveau test lance `outils/fabrication/certificat-du-jour.ts` en direct, sans argument, dans un processus enfant, avec seulement `PATH` dans son environnement.
- Il attend le code 1, la seule ligne « échoué : usage : creer <demande.pem> <dossier> | retirer <dossier> », et rien d'autre. Ce chemin ne fait aucun appel.
- J'ai vérifié le test en neutralisant `lanceDirectement()` : il échoue alors bien.

**Correction 4 : ce qui est lu s'écrit tout de suite au journal.**
- Dans `lireChezApple`, chaque version s'écrit au journal dès qu'elle est lue. Le format ne change pas : « juste : lu : version … ». Le champ `lignes` disparaît.
- Après la lecture des fabrications, le journal écrit « juste : lu : N fabrication(s) arrivée(s) chez Apple, la plus récente : M ». S'il n'y en a aucune, il écrit « … la plus récente : aucune », puis le doute.
- Le test « par défaut… » vérifie cette ligne (« 2 fabrication(s) arrivée(s) chez Apple, la plus récente : 25 »).
- Le test des doutes vérifie que ce qui a été lu avant reste au journal :
  - pour une fabrication de version illisible, la ligne des fabrications et celle de la version 0.9 sont là ;
  - pour aucune fabrication arrivée, la ligne « 0 … aucune » est là.
- J'ai vérifié le test en supprimant la ligne des fabrications : 2 tests échouent alors.

**Contrôles**, depuis `jeu/` du worktree :
- `npx tsc -p tsconfig.json` : OK ; `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ».
- Le test du certificat : 16 sur 16.
- `node --test tests/socle/*-sans-base.test.ts` : 327 sur 327.

**Commit** `a5c9507565286857fff12bb45c643455d506ecdf`, sur la branche `worktree-agent-ab013d78c0462b690`, au-dessus de `9e04e5f0`, puis `4d4cec58`. Base : `cbe60f11`. Rien n'est poussé.

**Correctifs :**
- ce commit seul : `docs/etape-6/attente/limite-des-certificats/0001-Certificat-du-jour-la-limite-des-certificats-l-entr-.patch`
- les trois commits depuis `cbe60f11`, à appliquer avec `git am` : `docs/etape-6/attente/limite-des-certificats/cumul.patch`

**Fichiers changés :**
- `jeu/outils/fabrication/certificat-du-jour.ts`
- `jeu/tests/socle/certificat-du-jour-sans-base.test.ts`

**Risque restant, inchangé.** Les lectures de l'API d'Apple viennent toujours de ma mémoire. Le mode observer reste celui par défaut. Ces deux ajouts ne changent aucun choix de révocation : ils ne font que mieux renseigner le journal réel qu'on lira avant d'allumer.

migration : non
