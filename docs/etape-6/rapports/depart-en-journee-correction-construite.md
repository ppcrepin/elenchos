<!-- La correction construite, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la correction construite

Branche `worktree-agent-a3a475c18f7932cfa`, partie de `origin/main` (`68d25a86`). Rien n'est poussé ni fusionné. `main`, `mise-en-ligne` et `gh-pages` ne sont pas touchés. L'arbre de travail est propre. Tous les contrôles sont verts sur le dernier commit.

## Commits (5)
- `080fdb57` : le test rouge, appliqué avec `git am` depuis `docs/etape-6/attente/depart-en-journee-test/`. Il ne part jamais seul.
- `d4931992` : le moteur (`regles/cartes.ts`).
  - `servirLaJournee` prend en option les places du jour (proche → cercle, ou nulle part).
  - Deux fonctions nouvelles : `repartirLaJournee`, la répartition sans le choix des cartes, et `placesDeLaRepartition`.
  - `repartirProches` et `repartirVisages` ne changent pas.
  - Premier test : sans places, et avec les places que la journée fixe, le résultat est identique. Il tourne sur chaque journée de `regles.md` et sur 400 mondes tirés au hasard.
- `279cc9ca` : la base.
  - Migration 0023, les droits (`roles.ts`), le ménage (`menage.ts`), la ligne de Juridique dans `carte.ts`, l'effacement.
  - Le brouillon de la raison écrite est renuméroté 0024.
- `6d9b0ab3` : le branchement.
  - Les places sont écrites et lues dans `routes/deviner.ts` et `routes/aujourdhui.ts`.
  - Les textes : l'en-tête de `deviner.ts`, la partie 3 et le 2.12 de CONTRAT.md, et le 6.4 de DECISIONS-TECHNIQUES.md.
- `773e5e63` : les points de Juridique et les tests du socle.
  - `emporter.ts` (la clé et la phrase d'en-tête) et la ligne de `donnees.md`, partie 4.
  - `tests/socle/places-du-jour.test.ts`.

Les messages des commits du moteur, du branchement et des tests disent que « Rien ce jour-là » attend la réponse du porteur (D-187 point 8).

**Migration : oui, 0023** (`jeu/src/base/migrations/0023-places-du-jour.sql`).
- Une table, `place_du_jour` (joueur, jour, proche, place).
- Deux clés étrangères vers `joueur`, avec effacement en cascade.
- Lecture et ajout par le jeu seul, pour ses seules lignes : le jour en cours, ses proches, ses places. Effacement par le ménage seul.
- `0015-departs.sql` n'a pas changé : son SHA-256 est toujours `a7e0ce33…ea11`. Le journal des départs n'est pas réutilisé.

## Ce qui est fait
- Le test rouge passe : 10 sur 10, dans les deux modes. Seul son en-tête a changé.
- Le jour d'une entrée dans un nouveau cercle, l'option recommandée « Rien ce jour-là » est construite. Elle attend la réponse du porteur.
  - Le test du socle échoue si l'on retire les places. Je l'ai vérifié par une modification temporaire, annulée depuis.
- Les quatre points de Juridique, avec ses mots exacts :
  - la ligne dans `carte.ts` ;
  - la ligne dans `donnees.md`, partie 4 ;
  - la clé `places_du_jour` et la phrase d'en-tête dans `emporter.ts`. **Ces mots sont à relire par UX** ;
  - l'effacement immédiat des lignes où le joueur est le proche, par clé étrangère (son point 5 a), confirmé possible.
  - Aucune heure n'est gardée dans la ligne.
- Les tests :
  - les cinq tests de Juridique (point 5 c) ;
  - les deux tests de Game design, au niveau du moteur ;
  - ma liste : départ avant la première lecture (écart a), partant, cercle quitté puis rejoint, effets a, b et c, une place « nulle part », un cercle réveillé (moteur), deux appareils, cloisonnement, ménage (`menage.test.ts`), « Tout effacer ».
- Le calcul du portrait, `regles.md`, `produit.md` et `public/` ne sont pas touchés.

## Contrôles, sur `773e5e63`, depuis `jeu/`
Les sorties sont dans `(scratchpad) backend-d187-*.txt`.
- `tsc` (les deux configurations) : 0 erreur.
- `npm run -s controle` : OK.
- Tests sans base, du moteur et de l'interface : 515 tests, 515 réussis, 0 échec.
- `test:socle` : 1 500 tests, 1 499 réussis, 0 échec, 1 sauté (ce saut existait avant), en 4 min 15 s.
- Tests du navigateur : non lancés, car `public/` n'est pas touché.

## Écarts à D-187 ou à ma conception
1. Les places s'écrivent aussi à chaque geste de Deviner, en plus de la première lecture d'Aujourd'hui (dès 18h) et de l'ouverture d'une manche. C'est un ajout sans effet sur la règle : un geste suppose une manche déjà ouverte.
2. Le jour de la mise en ligne (D-187 point 7, « à préciser par Back-end ») :
   - les places sont tirées du plan que le joueur voit, et l'ancienne garde sur les cartes déjà écrites reste ;
   - un joueur qui avait ouvert une manche avant la mise en ligne reçoit donc, à sa lecture suivante, la place du cercle de sa carte ;
   - ensuite, la règle tient pleinement.
3. Une course avec un départ ou un effacement (erreurs 23503 et 42501) : rien n'est écrit cette fois-là, cette demande suit la règle 3 comme avant, et la lecture suivante recommence.
4. Un membre arrivé dans la journée n'est pas un proche du jour : le moteur exige d'être arrivé la veille au plus (D-052). Il ne reçoit donc pas de place.
   - Un « proche apparu dans la journée » ne vient que d'un cercle rejoint ou réveillé.
   - Le cercle rejoint est testé par la vraie route.
   - Le cercle réveillé n'est testé que dans le moteur.
5. Les deux tests de Game design sont au niveau du moteur seulement : un retour par un lien, par la vraie route, demanderait tout le défi d'entrée.
6. « Dans la même transaction » (Juridique) est montré par la définition de la clé étrangère, lue dans la base, et par l'absence des lignes après « Tout effacer ». Je ne l'ai pas observé de l'intérieur de la transaction.
7. L'ordre des lignes dans le fichier est le mien, car Juridique n'a donné qu'un exemple : par jour, puis dans l'ordre d'entrée dans les cercles, « nulle part » en dernier.
8. Ma conception prévoyait le ménage pour les lignes où le joueur est le proche. J'ai suivi la clé étrangère, comme le demandent Juridique et D-187 point 6.
9. Hors de la liste du brief :
   - le 2.12 de CONTRAT.md, le 6.4 de DECISIONS-TECHNIQUES.md (un ancien serveur qui redémarre) et `src/base/LISEZMOI.md` (la ligne 0023 et les numéros) sont mis à jour ;
   - un commentaire de `cartes.ts` est aligné sur la règle 6 : « les cartes se tirent parmi les réponses fermées à 18h » ;
   - trois tests du brouillon sont renumérotés : `aides-raison-ecrite.ts`, `raison-ecrite-base.test.ts` et `raison-ecrite-brouillon-sans-base.test.ts`, qui compte désormais 23 migrations.

## Ce qui reste
- UX relit la phrase de l'en-tête du fichier. Avant la fusion, UX relit aussi l'écran « Rien à deviner dans ce cercle aujourd'hui » le jour d'une entrée, et le repère d'une manche validée qu'un départ vide (D-187 point 7).
- La réponse du porteur sur le jour d'une entrée. S'il choisit « Ce qu'elle n'a pas vu », il faut une donnée nouvelle et reprendre cette branche.
- Inscrire les textes des règles dans `regles.md` et `produit.md` à la fusion. Ce n'est pas fait, comme le brief le demande.
- La revue de code, puis Cohérence et le Vérificateur.
- La mise en ligne, après la relecture d'Apple, avec l'« allez-y » du porteur.
- Non testés par la vraie route : un cercle réveillé en journée, une clé changée en journée (D-078), et le ménage à 18h pile (le test du ménage efface la veille, sans tester la limite exacte).

## Décisions antérieures touchées
- **D-187** : appliqué. Le point 8 est construit dans l'option recommandée et attend le porteur. Le point 7, le jour de la mise en ligne, est précisé à l'écart 2.
- **D-011**, première et troisième exception : étendues à la journée, comme le dit D-187.
- **D-052** : tenu. Conséquence à l'écart 4.
- **D-043** et la partie 3 de CONTRAT.md (« rien ne se calcule à 18h pile ») : tenus, et la place du jour y est ajoutée.
- **D-126 point 5 e** : ne joue pas, car le portrait n'est pas touché.
- **Les numéros des migrations** (gardien, `src/base/LISEZMOI.md`) : 0023 est pris, et le brouillon passe à 0024, comme D-187 point 5 le prévoyait.
- **P-36** (art. 15) : une clé de plus dans le fichier.
- **D-120** : une restauration peut ramener des places plus anciennes ; c'est une perte du même genre, déjà acceptée.
- **D-078** : fermé en partie, mais non testé.

## Limites
- Aucune relecture par Cohérence ni par le Vérificateur.
- Je n'ai vérifié qu'un test du socle en retirant les places : celui de l'entrée. Le départ est couvert par le test rouge.
- Coût non mesuré :
  - chaque `GET /api/aujourdhui` ouvre maintenant toujours une transaction d'écriture ;
  - il lit la journée deux fois, dont une sans rien déchiffrer.
- Non mis à jour :
  - le correctif en attente `docs/etape-6/attente/raison-ecrite-moteur/*.patch`, qui ne cite 0023 que dans un commentaire (le retoucher pourrait l'empêcher de s'appliquer) ;
  - les rapports historiques.
- Le temps passé est d'environ 2 h 30, dans le budget ; je ne l'ai pas chronométré.

Fichiers principaux :
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/regles/cartes.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/base/migrations/0023-places-du-jour.sql`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/aujourdhui.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/emporter.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/regles/places-du-jour.test.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/places-du-jour.test.ts`
