<!-- Vérificateur, fidélité des chiffres du passage entier, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les chiffres du passage entier, fidélité : le Vérificateur

## Verdict

**OK avec corrections mineures.** Aucun nombre du rapport ne s'écarte des sommes ni de G3 ; trois ajouts de forme sont à faire, dont un sur l'unité « couples ».

**Note de clarté : 6/10.** Le rapport est exact et bien ordonné, mais le tableau R8 (quatre valeurs par cellule, trois colonnes, 24 lignes) ne se lit pas d'un trait. C'est une pièce de référence, pas un texte pour le porteur.

## Écarts trouvés

**Écart de nombre : aucun.** Toutes les cellules comparées sont identiques à la somme.

**Trois points de forme à corriger :**

1. **L'unité « couples » est expliquée trop tard.**
   - Le bloc « Les unités » dit « p (c) = paires (couples) » sans plus. La définition signée parle de couples (monde, tirage).
   - Le code compte en fait une journée : un monde, une issue, un horaire et une version (`passage-releves.ts`, lignes 355 à 375 et 400 à 434).
   - Back-end le dit, juste, mais seulement dans « Limites ».
   - Conséquence pour le lecteur : dans R5, R6 et R19, les couples comptent chaque horaire, et pour R5 et R6 chaque version. Pour R16 à R18, c / d est donné pour une version.
   - Texte à ajouter dans « Les unités » : « Les couples rendus par le moteur sont des journées : un monde, une issue du tirage, un horaire et une version. Pour R5, R6 et R19, ils comptent donc chaque horaire. Voir Limites. »

2. **G1 n'est pas dite.**
   - La somme de C ouvre par « G1 tenue » ; les trois autres par « G1 attestée tenue ».
   - La définition dit que rien n'est lu si G1 ne tient pas.
   - Texte à ajouter avant G2 : « G1 tient : la somme de C dit "G1 tenue", les trois autres "G1 attestée tenue". »

3. **R14 n'a pas de ligne pour le genre 2.**
   - Il est absent des trois sommes, donc il vaut 0 partout.
   - Texte à ajouter : « R14, ancienne 5, genre 2 : 0 | 0 | 0 ».

**Unités, champs et relevés :**
- Paires, groupes et couples sont bien attribués : groupes pour R1 à R3, R7 et R14 ; couples pour R5, R6 et la perte ; R4 et R15 en paires seules.
- Tous les relevés R1 à R24 sont présents, aucun n'est ajouté.
- Les 44 familles sont à part dans R8, dans R16 à R19, dans R20 et dans R24.
- R17 n'est jamais donné seul : il est suivi de R18 « sous son nom ».
- Les formes d'écriture de la définition sont respectées : « x paires sur y », jamais de pourcentage.

**Interprétations glissées : aucune problématique.**
- « La prévision est rendue telle quelle » est une comparaison directe (x = z = y et c = d, pour la perte comme pour R21). La citation de la prévision est exacte (`depart-en-journee-passage-entier-releve.md`, lignes 18 et 21).
- L'hypothèse sur R24 est présentée comme non essayée.
- « 356 802, contrôle déjà joué » est confirmé par `docs/decisions.md`, ligne 4544.
- « En version ancienne 5 seulement » pour le genre 4 se déduit des sommes : les 8 et 10 groupes du genre 4 sont tous dans R14 ancienne 5.

**Limites de Back-end, contre le code : justes.**
- **R23.** Le moteur suit les visages et compte seulement les journées où le nombre de cartes bouge (`passage-releves.ts`, lignes 17 à 19 et 377 à 386). Une clé absente vaut 0, car l'ensemble n'est créé qu'à la première paire.
- **R24.** Le lanceur ne signale qu'un R24 non nul hors des 44 familles (`passage-lanceur.ts`, ligne 213). Le code sait compter un R24 non nul (ligne 430 de `passage-releves.ts`), donc le zéro n'est pas un compteur mort.
- **G3.** Elle compare la seule population « perte » de R16 à R18, par version : 9 clés par famille, soit 1 350, et 450 ensembles de plans (`passage-releves.ts`, lignes 510 à 522). Les dénominateurs de R19, R21, R22 et « visage montré » sont bien égaux en nombre dans les trois sommes.
- **Genre 4.** 6 (8) sous C et 3 (10) sous le code d'avant, 0 sous D-187 sans délai. C'est juste.

## Cellules vérifiées

Environ 700 nombres comparés, tous identiques.

- **G2 et G3.**
  - Les deux premières lignes du fichier sans vol, `"tenue": true`, les trois zéros, 356 802 et 118 934.
  - Les 4 lignes du tableau des journées, refus et écrans vides, pour les trois versions.
  - 118 281 984 journées pour C.
  - Les `pairesSansVol` à 0 dans les trois passages sur tous les mondes.
  - La ligne de G3, mot pour mot.
- **R1 à R6** : toutes les cellules, soit 7 lignes sur 3 constructions, paires et groupes ou couples. R1, R5 et R6 y sont en entier.
- **R7** : les 9 lignes sur 3 constructions, toutes.
- **R8** : les 22 lignes et les deux lignes à part, sur 3 constructions et 4 valeurs chacune, toutes. Les sommes des lignes 1 à 3 redonnent bien les 44 familles (22 446 paires de R5 sous C, par exemple).
- **R9 à R12** : les 16 horaires, R10 (dont « idem »), R11 (3 sortes et 0 à 4 en vol) et R12, toutes.
- **R13** : toutes les classes et tous les croisements, sous les trois constructions. Aucune clé « autre » dans les sommes.
- **R14 et R15** : toutes.
- **R16 à R19, avec R21 et R22** : les 13 lignes sur 3 constructions et 8 colonnes, toutes, 44 familles comprises. R16 à R19 y sont en entier.
  - L'égalité des trois versions est vérifiée dans les trois sommes.
  - Le facteur 3 de « toutes versions » est vérifié sur 5 cellules.
- **Contrôle de R22** : les quatre lignes. Les 1 188 paires de R18 sous D-187 sans délai sont bien toutes dans les 44 familles (0 dans les 106 autres).
- **R20, R24 et R23** : toutes. 493, 224 et 17 sous C ; 346, 174 et 13 sous le code d'avant, tous hors des 44 familles. 96 058 dans chaque version et toutes.
- **R17 attendu et rendu** : tous les nombres, dont 483 822 sur 483 822, et la partie R18.

## Ce qui est correct (à ne pas retoucher)

- Tous les tableaux de nombres.
- G2 lue d'abord, puis G3 citée.
- La section « R17 attendu et rendu ».
- Le contrôle de R22, avec le 1 188 en gras et sans commentaire.
- Les « Limites » sur R23, R24, G3 et le genre 4.

## Décisions antérieures touchées

Aucune.

## Limites

- **Lecture seule, à l'œil.** Je n'ai lancé aucun calcul. Une erreur de lecture de ma part reste possible sur un tableau de cette taille.
- **R24 nul partout.** J'ai vérifié les blocs « 150 familles » et « 44 familles » des trois sommes. Le bloc « 106 autres » en découle.
- **Pas vérifié.**
  - Que « H1, fin a » ne couvre qu'une journée par version et par tirage. Le nom d'horaire admet un cercle K. Si ce n'est pas le cas, c / d de R16 et R17 compte plus d'une journée par couple.
  - L'égalité de C avec le rapport du premier chiffre, nombre par nombre. Je m'appuie sur « G1 tenue » ; 118 281 984 et 3 538 figurent bien dans `depart-en-journee-premier-chiffre-c-somme.md`.
- **Pas lu en entier**, pour tenir le temps : `decisions.md`, `projet.md`, `vision.md`.
- **Pas fait.** Aucun fichier écrit. Rien ouvert sous `jeu/textes/`, `docs/essai/`, `tension-t-*` ni `a-ne-pas-ouvrir`.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.

Fichiers :
- `docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md`
- `docs/etape-6/rapports/depart-en-journee-perte-et-releves-definitive.md`
- `docs/etape-6/rapports/depart-en-journee-passage-entier-releve.md`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts`
- `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-lanceur.ts`
- `(scratchpad) backend-passage-g3.txt`
- `(scratchpad) backend-passage-sansdelai-sansvol-somme.txt`
- `(scratchpad) backend-passage-c-somme.txt`
- `(scratchpad) backend-passage-sansdelai-somme.txt`
- `(scratchpad) backend-passage-avant-somme.txt`
