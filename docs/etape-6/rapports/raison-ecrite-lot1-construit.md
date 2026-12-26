<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 1 : le moteur, le rapport de l'auteur

**Branche et commit.** Branche `worktree-agent-a86c108647dc3c521`, commit `4fd98a2e`. Rien n'est poussé ni fusionné. Rien n'est branché : aucune route, aucun écran, aucune base, aucune migration.

## Ce qui est construit

- **La marque.** Une réponse du moteur peut porter `ecrite: true`. Le type n'accepte la marque qu'avec la raison « aucune » : `{ niveau: 2, raison: 1, ecrite: true }` est refusé à la compilation, et un test le vérifie. Le moteur ne voit jamais la phrase.
- **`identiques`** : une réponse marquée n'est identique à aucune autre, même à la même position, même mot pour mot. Cette seule définition sert au tirage (R4), à l'échange, au jumeau et au hasard d'une manche.
- **`justeSurLaCarte`** (nouvelle, dans `revelation.ts`) : sur une carte marquée, seul son auteur est juste. Posé sur une autre carte, il n'est jamais juste. Le verdict et le hasard (D-041) passent tous deux par elle.
- **`redistribuer`** : une carte marquée reste seule dans son groupe, donc elle n'est jamais échangée. Le groupe inclut la carte elle-même de façon explicite (`k === i ||`), ce qui ne change rien sans marque.
- **Le calcul du portrait ne change pas.** Dans `portrait.ts`, seul `identiques` change. `constantes.ts`, `phrases.ts` et `temperaments.ts` ne sont pas touchés. Je n'ai touché aucun fichier partagé avec l'écran.

**Fichiers touchés**, sous `jeu/` :
- moteur : `src/regles/types.ts`, `portrait.ts`, `revelation.ts`, `cartes.ts` (dans `cartes.ts`, deux commentaires seulement) ;
- tests, nouveaux : `tests/regles/monde-au-hasard.ts` (générateur de semaines tirées au hasard), `tests/regles/raison-ecrite-invariance.test.ts`, `tests/regles/raison-ecrite.test.ts`.

**Les tests (20 nouveaux)**
- La scène Inès et Hugo : la révélation ne dit jamais « C'était Hugo. » sous la phrase d'Inès, que Hugo ait écrit ou non. C'est vérifié aussi en appelant `redistribuer` directement.
- L'exemple de Game design : Marie pose Paul sur la carte d'Inès, ou Inès sur celle de Paul. Pas de point, pas de jumeau. Sans la phrase, Paul aurait été jumeau.
- Seul l'auteur est juste sur sa carte. Deux phrases identiques mot pour mot ne sont jamais jumelles.
- **Le cas injuste, écrit en clair dans un test**. La phrase d'Inès est retirée ou masquée, et Marie intervertit les deux cartes : 0 point. Sans phrase, elle en aurait eu 2.
- Les règles qui suivent la même définition :
  - R4 : une phrase n'est jamais écartée, et elle prend la place d'une réponse identique ;
  - R3 : le classement des cartes ne lit pas la marque (2 000 tirages) ;
  - R8 : la répartition entre cercles est la même avec ou sans phrase ;
  - règle 9 : une carte à phrase n'est jamais la carte « qui et pourquoi » ;
  - le hasard : 1/4 au lieu de 3/4 ;
  - titres et « ses surprises » : poser Paul sur la phrase d'Inès compte comme une erreur et comme une surprise.
- 300 semaines au hasard avec des phrases, environ 5 400 cartes à phrase. Aucune n'est échangée, aucune n'a de jumeau, l'auteur seul y est juste, et il n'est juste sur aucune autre carte.
- Le portrait, avec et sans marques, sur 300 mondes : curseurs, vue du cercle, Pas de Côté, phrases du jour et du dimanche, barre, ordre de Moi, tous identiques.
- **Sans aucune marque, rien ne change.** Sur 200 semaines au hasard, quatre empreintes couvrent les cartes servies, les verdicts et points, les titres et le portrait. Elles ont été calculées sur le moteur de `9d62615e`, avant toute modification, et sont retrouvées à l'identique. Le fichier passe aussi sur l'ancien moteur : je l'ai vérifié en remettant temporairement `src/regles/` de `9d62615e`.
- Contre-épreuve : j'ai faussé le code trois fois (`identiques` sans la marque, l'auteur non juste sur sa carte, un échange qui ignore la marque). Chaque erreur est attrapée.

## Écarts au plan, et pourquoi

1. **Le plan et D-154 divergent ; D-154 l'emporte.** Le plan ajoutait un prédicat `interchangeables` pour R4 et l'échange, et laissait `identiques` au jumeau en attendant Game design. D-154 point 1 fixe une seule définition pour les quatre usages. Je n'ai donc pas créé `interchangeables` : ce serait un second nom pour la même règle, qui pourrait diverger plus tard. Le critère de preuve du plan tient : dans `portrait.ts`, le diff ne touche que `identiques`.
2. **`justeSurLaCarte` n'est pas dans le plan.** `identiques` compare deux réponses sans connaître leurs auteurs. « Identique qu'à elle-même » demande de savoir qui est l'auteur. Comparer les objets eux-mêmes serait fragile, car le serveur reconstruit les réponses depuis la base en plusieurs endroits.
3. **Une marque plus stricte que « facultative ».** Le type interdit la marque avec une autre raison que « aucune ». Cela garde le portrait à l'abri dès la compilation.
4. **« Sur toutes les journées de regles.md » (plan, partie 3).** Les dix journées n'ont aucune réponse « aucune », donc aucune marque ne peut y exister. Sur ces journées, l'invariance est prouvée par `journees.test.ts`, qui passe sans changement. La comparaison avec et sans marques se fait sur des mondes tirés au hasard.
5. **Documents non modifiés.** La phrase de la règle 11 (`produit.md`) et la mention « jamais échangée » (`docs/etape-6/regles.md`, règle 11, R4) restent à écrire, comme le prévoit D-154 point 1. `produit.md` m'était interdit. J'ai laissé `regles.md` à l'orchestrateur ou à Cohérence, qui doit placer la phrase selon Game design.
6. Le dossier de travail n'avait pas les bibliothèques du jeu. Je les ai installées sur place, à partir du fichier de versions exactes (`npm ci --ignore-scripts`). Git les ignore.

## Décisions antérieures touchées

Aucune au-delà de D-154 point 1 et D-153 point 1, que ce code applique. D-067 tient : un auteur parti n'est plus juste sur sa carte, comme avant. D-126 point 5 e ne s'applique pas, puisque le calcul du portrait est inchangé, et c'est prouvé par les tests.

## Contrôles

- `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : code **0**, « Contrôle : OK ». La sortie est dans `(scratchpad) backend-lot1-controle.txt`.
- Tests sans base (`tests/socle/*-sans-base`, `tests/regles`, `tests/interface`) : **437 sur 437**, code 0 (417 avant, plus 20 nouveaux). La sortie est dans `(scratchpad) backend-lot1-tests.txt`.
- Ni tests avec base ni tests du navigateur : ni la base ni l'écran ne sont touchés.

## Limites

- **La protection ne vaut que si les lots 3 et 4 transmettent la marque.** Quatre endroits du serveur construisent les réponses servies aux cartes, et chacun devra lire la marque :
  - `src/serveur/routes/deviner.ts`, fonction `reponseMoteur` (ligne 144), utilisée trois fois ;
  - `src/serveur/routes/revelation.ts`, ligne 265 ;
  - `src/serveur/routes/proche.ts`, ligne 51 ;
  - `src/serveur/emporter.ts`, ligne 148.

  Si un seul l'oublie, une carte à phrase peut être échangée : c'est le risque 1 du plan. Comme le champ est facultatif, un oubli passe la compilation. Le rendre obligatoire demandait de modifier les routes, hors de ce lot. Je recommande qu'au lot 3 une seule fonction lise la réponse avec sa marque, et qu'un test de route fasse passer une réponse marquée par l'échange. Les autres endroits ne servent qu'au portrait et n'en ont pas besoin.
- Les empreintes disent quelle famille de résultats a changé, pas quelle carte. Un vrai changement de règle demandera de les recalculer, et de le dire.
- Les mondes tirés au hasard ne sont pas de vrais cercles. Chaque cas rare y est rencontré au moins 40 fois.
- Le cas injuste est testé, pas corrigé : c'est un choix de Game design.
- **Lecture incomplète.** Ma définition demande de lire en entier `decisions.md` (855 Ko), `projet.md` et `vision.md`. Je n'ai lu que les entrées et parties citées dans le brief. Je n'ai pas lu `projet.md` ni `vision.md`.
- `comparaison-essai.test.ts` charge des fichiers sous `a-ne-pas-ouvrir-2`. Je l'ai lancé comme le brief le demande, sans ouvrir ces fichiers.
