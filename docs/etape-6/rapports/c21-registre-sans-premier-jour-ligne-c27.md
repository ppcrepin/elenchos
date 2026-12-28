<!-- La ligne C27, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la ligne C27 de FORMAT.md

La dernière colonne de la ligne C27, dans `jeu/textes/FORMAT.md`, dit maintenant ce que fait l'outil. Commit **`66547e99`**, au-dessus de `fb5f2eb7`, sur la branche `worktree-agent-a17bdc22ce817156b`. Rien n'est poussé ni fusionné. Je n'ai rien changé d'autre.

**Avant :**
> bloquant, à l'import, pour (1) et le cinquième ; à confirmer pour (2) et pour chaque vote de plus de 18 mois. La borne (1) tourne aussi sans premier jour

**Après :**
> bloquant pour (1) et le cinquième ; à confirmer pour (2) et pour chaque vote de plus de 18 mois. À l'import, avec le premier jour du serveur ; à l'outil, avec `--premier-jour`, ou sans lui en entier, avec les deux bornes du premier jour, en gardant la réunion de leurs constats : un texte peut alors demander les deux confirmations, une par borne, et le cinquième se compte avec la borne qui en relève le plus (D-185). La borne (1) ne dépend d'aucun premier jour

La deuxième colonne dit toujours qu'un texte de plus de 30 mois « n'a qu'un constat ». C'est vrai pour un premier jour donné, et la dernière colonne précise maintenant le cas des deux bornes. Je ne l'ai pas modifiée, puisque vous demandiez de ne rien toucher d'autre.

**Contrôle.** `npm run -s controle` : code 0, « Contrôle : OK », le vrai lot donne 34 textes, OK. Aucun test ne lit le texte de `FORMAT.md` : je n'en ai donc relancé aucun.
