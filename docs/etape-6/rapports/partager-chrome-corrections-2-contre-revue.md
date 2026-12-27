<!-- Contre-revue de code (Front-end, modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : les corrections, la contre-revue de code

Contre-revue en lecture seule du commit `9d8469f9` (après `41514cf0`). Les quatre constats sont corrigés, sans défaut nouveau. Aucun constat bloquant, aucun « à corriger », quatre mineurs. Je n'ai lancé aucun test : tout vient de la lecture.

Le code relu est sous `.claude/worktrees/agent-a726d8010a191762b/jeu/` (noté `jeu/` ci-dessous).

## Les quatre constats

| Constat | Verdict | Où |
|---|---|---|
| A1, vérification de `n6.retirer` et `n6.remplacer` | Corrigé | `jeu/src/serveur/pages.ts` l. 161-182 |
| M1, remplacement par une chaîne | Corrigé | `jeu/tests/socle/porte-web-sans-base.test.ts` l. 601 |
| M2, échappement non éprouvé | Corrigé | même fichier, l. 614-619 |
| M5, partie vidée | Corrigé | `jeu/tests/interface/textes.test.ts` l. 227-229 |

**A1, corrigé.**
- Tout ce que `partiesDeN6` lit sans garde (`jeu/public/ecrans/reglages.js` l. 1068-1075) est maintenant vérifié : `retirer` est une liste, chaque entrée a `partie` et `debut` ; `remplacer.de` et `remplacer.par` sont des textes ; chaque ajout a `partie`, `apres` et `ligne`.
- Le titre vide est refusé (`pages.ts` l. 171), comme demandé.
- La levée arrive bien dans le `try` de `jeu/src/serveur/principal.ts` l. 204-213, par `creerPages` (`pages.ts` l. 336).
- Le test (l. 621-654) couvre seize cas, dont `retirer` absent, `n6` absent et `WEB` absent. Chacun lève bien l'erreur attendue, et non une erreur de type : `champ()` rend `undefined` sur tout ce qui n'est pas un objet.

**M1, corrigé.** Le second argument de `replace` est une fonction (l. 601).

**M2, corrigé.**
- Le test appelle `pageConfidentialite` directement, avec `<b>&` et `<script>"`, et compare à un attendu écrit en clair.
- L'attendu colle au code : `typographier` ne touche aucun de ces signes (`jeu/src/serveur/phrases.ts` l. 87-101), et la fin de page correspond à `document()` (`pages.ts` l. 222-227).
- Les deux chemins sont éprouvés : `mot()` pour le titre, `remplir()` pour la ligne.

**M5, corrigé.** L'assertion porte sur les parties telles que le navigateur les montre (`partiesDeN6(true)`), avec le nom de la partie dans le message.

## Les trois bugs que vous demandiez de chercher

**1. `verifierLesMotsDuNavigateur` trop stricte : non.**
- Les vrais mots (`jeu/web/textes-web.js` l. 137-180) passent tous : trois entrées de `retirer` pleines, `remplacer` plein, deux ajouts pleins, titre plein.
- `Object.freeze` ne gêne pas `Array.isArray`.
- Le test le tient (l. 627) : si les vrais mots étaient rejetés, la ligne lèverait.
- Les trois points où le constructeur est plus strict que le brief (`de`, `apres`, `ligne` non vides) sont justifiés et ne rejettent rien de réel.

**2. Liste `retirer` vide permise : oui, et c'est défendable.** Voir m1.

**3. `remplacer.par` vide permis : oui.** Voir m2.

## Bloquant

Aucun.

## À corriger

Aucun.

## Mineur

**m1. Une liste `retirer` vide démarre porte allumée.** `jeu/src/serveur/pages.ts` l. 172 ; test l. 650-651.
- Effet : dans Chrome, les trois lignes (le Mac, l'App Store, le relecteur d'Apple) reviendraient à l'écran, sans erreur.
- Ce serait un écart à D-105 point 3, pas une panne.
- Deux tests l'interdisent avant la mise en ligne : `textes.test.ts` l. 234 (trois entrées exactement) et l. 246 ; `jeu/tests/navigateur/porte-web-serveur.test.ts` l. 323.
- Deux écoles. Refuser la liste vide : la porte s'éteint, aucun proche sur Android ne joue. La permettre : trois lignes de trop. Je recommande de laisser tel quel : éteindre la porte pour trois lignes hors sujet est disproportionné, et la vérification au démarrage garde la forme, pas le contenu.
- Le choix est écrit dans le commentaire (l. 157) et tenu par un test. Rien à changer.

**m2. `remplacer.par` vide passe.** `jeu/src/serveur/pages.ts` l. 173 (`texte`, pas `plein`).
- Effet : « ton iPhone » disparaîtrait des deux lignes, qui garderaient un trou dans la phrase. Pas d'erreur.
- `textes.test.ts` l. 251 le voit (il attend « ton téléphone »).
- Le constructeur refuse une ligne ajoutée vide (paragraphe vide) mais permet ce cas : c'est la seule incohérence du commit.
- Correction d'un mot : `plein(remplacer, 'par')`, plus un cas dans la liste du test. Le vrai mot passe. Peut attendre le prochain passage sur ce fichier.

**m3. Un texte fait d'espaces passe `plein`.** `jeu/src/serveur/pages.ts` l. 164.
- Un titre `' '` donnerait un `<h2>` blanc ; une ligne `' '` un paragraphe blanc.
- Un `debut` ou un `apres` d'espaces ne reconnaît aucune ligne : sans effet.
- Très improbable. Si on y touche : `.trim().length > 0`.

**m4. La vérification ne couvre toujours que `WEB.pages` et `WEB.n6`.** Hors du constat A1, et antérieur à ce commit.
- Le navigateur lit aussi `W.retirerIcone` (`jeu/public/ecrans/reglages.js` l. 1173, `compte.js` l. 749, `entree.js` l. 963, `defi-arrete.js` l. 214) et les mots de connexion et d'icône.
- Le commentaire de `principal.ts` l. 198 promet « un mot de la porte web qui manque » fait démarrer réglage éteint. Ce n'est vrai que pour les mots des pages et de N6.
- Je n'ai pas vérifié ce que fait `t(undefined)`. À regarder dans un autre lot, pas dans celui-ci.

## Ce qui est bien fait

- La vérification est une fonction pure, séparée de l'import : c'est ce qui rend les seize cas testables sans fichier ni base.
- Le message d'erreur est le même pour tous les cas, et le test l'exige par expression : une erreur de type ne passerait pas pour une vérification.
- La permission de la liste vide est testée (`doesNotThrow`), pas seulement commentée.
- `pages.ts` ne change rien hors de cette fonction : la signature de `lireLesMotsDuNavigateur` et ce qu'elle rend sont identiques. Réglage éteint, rien n'est lu.

## Décisions antérieures touchées

Aucune par cette contre-revue. Le commit continue d'appliquer D-105 point 3 et de respecter D-094 point 2.

## Limites

- Lecture seule : aucun test lancé, aucune commande git. Les chiffres du constructeur (499 tests, 6 sur 6 dans Chrome, contrôle OK) ne sont pas revérifiés. Les trois contre-épreuves qu'il décrit non plus.
- A2 et A3 n'étaient pas dans la demande. Le constructeur dit avoir lancé A2 ; la fusion sur la branche de travail (A3) reste à faire, puis à rejouer.
- Je n'ai pas revérifié que le navigateur lit bien `jeu/web/textes-web.js` par la table d'import, donc le fichier même que le serveur vérifie. La première revue l'avait établi ; je m'appuie sur elle.
- Le nouveau titre, « Si tu joues dans un navigateur », est dit « retenu après Juridique et UX ». Je n'ai pas ouvert leurs deux rapports pour le confirmer. C'est à Cohérence de le recouper.
- La page `/confidentialite`, réglage allumé, n'a toujours été rendue dans aucun navigateur. À regarder sur un petit écran : le titre de 30 signes.
- Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, dans les cinq minutes visées. Les décisions citées viennent du diff, du code et des deux rapports.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.

Fichiers lus :
- `(scratchpad) orch-chrome-diff-2.txt`
- `docs/etape-6/rapports/partager-chrome-correction-revue-de-code.md`
- `docs/etape-6/rapports/partager-chrome-corrections-2-constructeur.md`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/src/serveur/pages.ts`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/src/serveur/principal.ts`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/src/serveur/phrases.ts`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/web/textes-web.js`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/public/ecrans/reglages.js`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/tests/socle/porte-web-sans-base.test.ts`
- `.claude/worktrees/agent-a726d8010a191762b/jeu/tests/interface/textes.test.ts`
