<!-- Rapport de Back-end (branche worktree-agent-af4f99bbfed97bcde, commit de309db7, à intégrer après la sortie, jamais du dimanche 18h au lundi 18h), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La raison écrite : le moteur complété, le rapport de Back-end

**Branche et commit.** Branche `worktree-agent-af4f99bbfed97bcde`, un commit : `de309db7`. Rien n'est poussé. Je n'ai touché ni à `main` ni à la branche de travail. La fonction n'est pas branchée : aucune route, aucun écran et aucun module du serveur ne lit ce code. Seuls ses tests l'appellent.

**À trancher d'abord : j'ai modifié deux fichiers de `jeu/src/regles/`.** Il s'agit de `revelation.ts` (verdicts, jumeau, hasard) et de `types.ts` (le type de la réponse). Le moteur des lots 1 et 2 est dans ce dossier. L'état « effacée pendant la devinette » est impossible sans ces deux fichiers : sa carte ne doit jamais être échangée, et pourtant son jumeau doit compter. J'ai lu la consigne comme visant le calcul du portrait, au sens de D-126 point 5 e et de D-154 point 1, qui distinguent « verdicts » et « calcul du portrait ». Ce calcul n'est pas touché :
- `portrait.ts`, `constantes.ts`, `phrases.ts` et `temperaments.ts` sont identiques octet pour octet, `identiques` comprise ;
- `raison-ecrite-invariance.test.ts` reste vert ;
- un test montre que le portrait ne lit pas le nouvel état.

Si vous lisiez la consigne comme « rien dans `regles/` », les points 1 et 2 sont à défaire.

## Point par point

1. **L'état « effacée pendant la devinette » (D-165 point 4) : fait et testé.**
   - Le moteur reçoit une nouvelle indication sur une réponse marquée, `effaceePendantLaDevinette`. Sans la marque, le type la refuse.
   - Au tirage, la réponse compte comme une phrase : la règle des réponses identiques ne l'écarte pas, et sa carte n'est jamais échangée.
   - À la fermeture, elle compte comme une réponse sans phrase pour le point, le jumeau et le hasard (D-158 point 5).
   - Si la carte et la réponse de son auteur ne disent pas le même état, le moteur s'arrête.
   - Tests : la scène de Game design (Paul et Inès, 2 points) ; les trois états sur la même scène ; l'erreur comptée à Paul sans échange, à Inès avec ; le hasard à 2 sur 4 au lieu de 1 sur 4 ; 300 semaines tirées au hasard, où les cartes servies ne changent pas et où aucune carte effacée n'est échangée.
2. **La liste figée des visages justes : faite et testée.**
   - Une seule fonction, `visagesJustes`, donne pour chaque carte l'auteur et ses jumeaux. Le point, le jumeau et le hasard ne lisent qu'elle (vérifié carte par carte sur 300 semaines).
   - Elle est « figée par ses entrées » : à partir de 18h le lendemain, la marque ne change plus.
   - Deux mutations volontaires du moteur sont attrapées par les tests : 7 échecs pour la première, 3 pour la seconde. Le fichier a été remis à l'identique.
3. **La marque « il y a une phrase » (D-165 point 2) : la règle est faite et testée, mais pas reliée à la base.** Elle est dans un module pur, `src/serveur/raison-ecrite-carte.ts` :
   - sur la carte à deviner, le lecteur reçoit le texte, « phrase masquée » s'il a coupé l'affichage, ou rien ;
   - à la révélation, la même règle s'applique avec les masques du moment ;
   - un test parcourt toutes les combinaisons : couper puis rallumer n'apprend jamais rien.
4. **Les masques gardés jusqu'à la fermeture (D-165 point 3) : la règle est faite et testée, mais pas stockée.**
   - Une manche ne lit que les masques en vigueur à son tirage.
   - Masquer ou « Revoir » pendant la devinette ne change rien à la manche en cours.
   - Un masque levé doit rester lisible jusqu'à 18h le jour de jeu en cours. Après, le ménage peut l'effacer.
5. **La phrase écrite sans trace et les quatre tests de D-169 : faits.**
   - Côté base, le lot 3 ne pose déjà pas de marque sur une telle phrase.
   - J'ai ajouté une lecture unique de la marque pour le moteur. Le lot 4 devra la brancher aux quatre endroits qui construisent une réponse (`deviner.ts`, `revelation.ts`, `proche.ts`, `emporter.ts`).
   - Les quatre tests passent : la réponse a un jumeau ; la règle des réponses identiques la traite comme une « aucune » ; elle peut être échangée ; son jumeau compte dans le hasard. Chacun a sa contre-épreuve avec une phrase montrée.
   - Un test de plus prouve, sur 300 manches, qu'écrire une phrase que personne ne lira ne fait ni mieux ni moins bien que ne rien écrire.
6. **D-165 point 8, ma réponse (une lecture du code).** « Avant la révélation » se coupe à 18h pile le lendemain du texte : rien ne se prépare avant, puisque chaque geste est jugé tout de suite. Un effacement daté de 18:00:00 pile tombe après le tirage, de la même façon dans tous les cercles. C'est écrit en tête du module et testé en hiver comme en été.

## Ce qui reste

- **La base ne distingue pas encore un effacement avant le tirage d'un effacement pendant la devinette.** Aujourd'hui, `effacee_avant_revelation` couvre les deux. Ma proposition, dans le brouillon 0023 : effacer la marque quand la phrase part avant le tirage, et ajouter une quatrième origine, « auteur avant le tirage », pour le rejeu. Ces deux changements touchent les contraintes, le rejeu, `RETIREE_PAR` et les tests avec base. **Il ne faut pas brancher la fonction avant ce changement.**
- **La base ne garde pas l'historique des masques.** `ecrite_masquee` n'a ni date de pose ni date de levée, et « Revoir » efface la ligne. Il faut deux colonnes de date, la purge par le ménage, le rejeu des choix et la carte des données.
- **Il manque une fonction de base** qui dise si un lecteur aurait vu la phrase sans ses deux réglages. Les règles de lecture actuelles cachent ensemble les phrases masquées, coupées et retirées, alors que la marque « il y a une phrase » doit les distinguer.
- **Obligation pour le lot 4 :** les verdicts sont écrits à chaque geste. Un effacement pendant la devinette doit donc faire rejuger les manches ouvertes dans tous les cercles de l'auteur, comme le fait déjà `rejugerApresUnRetard`.
- **La procédure du rejeu (D-169 point 5) : non faite.** Le rejeu qui efface même en divergence existe déjà (lot 3). Reste à l'intégrer dans `restauration.ts` et dans la procédure de `LISEZMOI.md`. Je n'ai pas vérifié si le défaut mineur de la cinquième revue (N1) est corrigé.
- La règle 11 de `regles.md` n'a pas été modifiée : c'est le travail de Game design.

**Migration : non.** Aucun fichier dans `migrations/`. Le brouillon 0023 et `0015-departs.sql` n'ont pas changé.

**Contrôles :**
- `tsc`, sur les deux configurations : OK.
- `controle` : code 0, « Contrôle : OK ». La sortie est dans `(scratchpad) backend-raison-controle.txt`.
- Tests sans base, règles et interface : 526 sur 526, invariance comprise.
- Tests avec base, sur un PostgreSQL jetable (dossier temporaire, port 54471) : 6 fichiers liés au moteur, 132 tests, aucun échec. Un test a d'abord été sauté faute du journal de PostgreSQL ; repassé avec lui, `raison-ecrite-base` donne 55 sur 55. Le serveur est arrêté, le dossier effacé, le port libre.
- Durée : environ 75 minutes, au-delà des 60 visées.

## Limites

- Les points 3 et 4 sont des règles pures. Rien ne prouve encore que la base leur donnera les bonnes entrées.
- La liste n'est figée que si la base ne change plus la marque après la révélation. Un départ après la révélation la change encore (D-067), comme avant la raison écrite.
- Je n'ai lu ni `projet.md` ni `vision.md` en entier. De `decisions.md`, j'ai lu D-153 à D-169 pour la raison écrite.
- Les mondes tirés au hasard ne sont pas de vrais cercles.
