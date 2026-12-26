<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : corrections après la cinquième revue, le rapport de l'auteur

## Réponse au brief

J'ai fait un seul commit, `e1bbc6f2`, après `398c3e65`, dans le dossier de travail `.claude/worktrees/agent-a6cae35eec7c9b003`. Rien n'est poussé ni fusionné.

Fichiers modifiés :
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/0023-raison-ecrite.sql`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/raison-ecrite.ts`
- `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/tests/socle/raison-ecrite-base.test.ts`

**Correction 1 (N1).**
- Au rejeu divergent, la ligne manquante s'écrit maintenant d'abord, comme dans le cœur, avec le code de la revue. Ensuite viennent la phrase, le retrait, la marque et les totaux. Le second `fait := n > 0` est devenu `fait := fait OR n > 0`.
- Le total « retrait sur signalement » ne dépend toujours que d'un retrait nouveau. Une ligne seule écrite ne compte que comme motif.
- Les commentaires sont accordés : la partie 7 de l'en-tête, la fonction de rejeu et le commentaire TS de `rejouerLesRetraits` disent « la phrase part, la ligne et le retrait s'écrivent s'ils manquent, et rien d'autre ». « Une ligne déjà là et la suspension ne changent pas » remplace l'ancienne tournure. Le commentaire de `verifierLesRetraits` est accordé lui aussi.
- Nouveau test, Rob, dans la partie restauration :
  - il a sa réponse et sa phrase, plus un retrait « son auteur » posé à la main, sans ligne ;
  - le fichier porte une ligne « un lecteur ». Pour l'obtenir, je pose la ligne à la main, je lis le journal, puis j'ôte la ligne de la base ;
  - avant le rejeu, la vérification rend `{ ok: false, retraitsRevenus: 1 }` ;
  - le rejeu rend « divergent ». La phrase part, la ligne est écrite (« un lecteur », sans suspension) et le retrait reste tel quel. Seul le motif est compté ;
  - la vérification rend ensuite `{ ok: true, retraitsRevenus: 0 }`.

**Correction 2.** Le cas (a) de l'en-tête est remplacé par le texte de la revue, mot pour mot, puis le paragraphe est remis à la largeur.

**Contrôles.**
- Base neuve à mon nom (un dossier temporaire). Le port 54461 était libre avant ; le serveur est arrêté et effacé à la fin, et le port est de nouveau libre.
- Suite de la raison écrite, les deux modes : 61 sur 61.
- Toute la suite socle avec base, `tests/socle/*.test.ts` : 1398 sur 1398, en 556 secondes, juste sous la limite des dix minutes. Les tests sans base y sont inclus.
- Mutation « sans l'écriture de la ligne au rejeu divergent » : 2 échecs, un par mode, dans le test de divergence du rejeu, à l'assertion « la ligne écrite ». Le fichier est ensuite remis à l'identique, vérifié par comparaison.
- Le reste passe aussi : les deux contrôles de types, `controle` (« Contrôle : OK », écrit dans un fichier) et les 113 tests de règles.
- L'empreinte de `0015-departs.sql` est intacte. Aucune migration n'a changé, et le dossier de travail est propre après le commit.
- Migration en ligne : non.

**Lecture de Cohérence, cas (b) : je la confirme, avec deux précisions.**
- Si le vrai retrait venait de l'auteur, et que la copie restaurée n'a pas ce retrait (avec ou sans la ligne étrangère), le rejeu n'y voit pas de divergence. Il écrit un retrait « un lecteur » du jour de la ligne, non vu : l'auteur reçoit une annonce fausse, et le total annuel compte un retrait sur signalement de trop. La ligne et ce retrait concordent, donc l'effacement compte.
- Précision 1 : il ne compte pas au rejeu lui-même. Il compte au prochain vrai signalement de cet auteur dans la fenêtre, qui peut alors le suspendre.
- Précision 2 : si la copie a déjà le retrait « son auteur », le rejeu voit la divergence, et rien ne compte.
- C'est une lecture du code, sans sonde.

## Décisions antérieures touchées

- **D-169 point 5** : le rejeu divergent écrit maintenant la ligne manquante, dans le sens de la voie retenue (ne pas dépendre de la discipline de la procédure).
- **D-169 point 4, tel que précisé le 26 décembre** : appliqué tel quel. L'en-tête dit le cas (a) en entier.
- Je n'ai touché ni à `docs/decisions.md` ni à `docs/produit.md`.

## Limites

- La suite socle complète a pris 556 secondes sur 570 de délai. Si elle grossit, il faudra la couper en deux séries pour rester sous dix minutes.
- La lecture du cas (b) est confirmée par le code, pas par un test qui la joue.
- Le nouveau test fabrique le fichier en posant la ligne à la main un instant. Il ne joue pas une vraie restauration depuis une copie.
- Mes fichiers de travail sont dans `(scratchpad) `, préfixés `backend-lot3-`, notamment `(scratchpad) backend-lot3-socle.txt` et `(scratchpad) backend-lot3-mut-n1.txt`.
