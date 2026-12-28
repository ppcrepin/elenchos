<!-- Back-end, le croisement exact et G3 prolongée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le croisement exact et G3 prolongée : Back-end

## 1. (b) Le croisement exact

**Où je lis.** Je lis la nouvelle somme de C, `(scratchpad) backend-passage2/backend-passage2-c-somme.txt`, section « R9 à R13 », R1, lignes 1833 à 1863. Le bloc des chiffres du critère (lignes 197 à 303) donne les mêmes nombres.

**Les nombres exacts, chiffre 1 de C, classe « la première demande après 18h00:21 » : 845 paires (4 671 groupes).**

| Sous-classe | Total | En vol seulement | Les deux | Tardive seulement |
|---|---|---|---|---|
| Par le moment, dans la référence | 289 paires (525 groupes) | 174 paires (255 groupes) | 28 paires (270 groupes) | 87 paires (255 groupes) |
| Pas par le moment, hors de la référence | 556 paires (4 146 groupes) | aucune clé, donc 0 | 120 paires (630 groupes) | 436 paires (3 516 groupes) |

**Les contrôles internes tiennent.**
- 174 + 28 + 87 = 289, et 0 + 120 + 436 = 556. Une paire a la sorte de son monde, et une seule.
- 289 + 556 = 845. Aucune paire n'est dans les deux sous-classes.
- Les groupes ne s'additionnent pas : 255 + 270 + 255 = 780, pour 525. Un groupe (un horaire, un écran) couvre plusieurs mondes, qui peuvent être de sortes différentes. Il faut compter en paires.

**L'hypothèse « aucune paire de cette classe n'est dans un monde avec réponse en vol » n'est pas tenue.**
- Par le moment, dans la référence : 202 écarts (174 en vol seulement, et 28 avec les deux).
- Pas par le moment, hors de la référence : 120 écarts, tous dans des mondes « les deux ». Aucune paire n'est dans un monde « en vol seulement ».

**Comparaison avec les bornes d'hier.** Le script `(scratchpad) backend-r13-sorte.mjs` a tourné sans `--croise`. Son fichier de sortie ne donne donc que des minimums.
- Par le moment : « au moins 120 ». Le nombre exact, 202, est dans la borne.
- Pas par le moment : « au moins 58 ». Le nombre exact, 120, est dans la borne.
- Le script n'écrit pas de borne haute quand il trouve un minimum. La seule borne haute lisible est la taille de chaque sous-classe, 289 et 556. Les nombres exacts sont dessous.
- Les bornes par sorte n'ont pas été calculées (pas de `--croise`). Il n'y a rien à comparer de ce côté.
- Si les bornes sont justes, les écarts en plus des minimums (82 et 62) sont tous dans les 17 et les 11 familles qu'hier on ne pouvait pas trancher. Je ne l'ai pas vérifié famille par famille.

**Ce que le croisement permet de dire sur le fait 1 de Game design** (le rapport corrigé de Game design, ligne 48 : « la réponse arrivée après les places est forcément une réponse tardive »).
- Les 556 paires « vue finale » sont toutes dans un monde qui a une réponse tardive : 436 + 120 = 556. C'est une condition nécessaire du fait 1. Elle est maintenant relevée.
- Pour 436 de ces paires, le monde n'a aucune réponse en vol. Dans le modèle, la tardive est alors la seule réponse enregistrée après 18h.
- Pour les 120 autres, le monde a aussi une réponse en vol. Dire que la tardive fait la classe repose encore sur la déduction de Game design : les réponses en vol sont enregistrées à 18h00:06 ou 18h00:16, donc avant 18h00:21.
- Pour les 289 paires « par le moment », la prudence de Game design (ligne 49) est confirmée : 202 sont dans un monde avec une réponse en vol.

**Ce que les sommes ne disent pas.**
- Elles ne disent pas que la réponse tardive est celle qui fait la classe. Elles disent seulement qu'une réponse tardive existe dans le monde.
- Elles ne disent pas à qui est cette réponse tardive : au proche de la certitude, ou à un autre proche.
- Elles ne disent pas à quelle seconde les places ont été écrites. Entre 18h00:21 et 18h00:29, la tardive arrive après les places. À 18h00:30 ou plus tard, elle est déjà enregistrée, et le fait 1 ne s'applique pas tel qu'il est écrit.
- Elles ne disent pas ce que Marie a vu pendant le délai.
- Le croisement porte sur R1 seulement. Le premier compte (11 973) et le second compte (2 246) de la ligne 12 ne sont pas croisés avec la sorte de monde.

**Une rédaction possible pour le fait 1 et la ligne 12** (à faire passer par le circuit) : « Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé. »

## 2. (d) G3 prolongée

**Ce que dit « 5 850 dénominateurs identiques ».** Une famille a 39 clés, et il y a 150 familles. Pour chaque clé, le dénominateur est la liste triée des paires « monde:proche » qui ont au moins un couple du cas où le calcul unique sert la carte. Pour chacune des 150 × 39 = 5 850 clés, ce texte est le même sous C, D-187 sans délai et le code d'avant. Il y a 0 écart. Les « 450 ensembles de plans » sont 150 familles × 3 versions.

**Les 39 clés, pour chaque version (corrigée 2, corrigée 5, ancienne 5) : 13 clés × 3 versions = 39.**
- R16, « Une manche ouverte à 18h00:01 » : perte, R21, R22, et « perte, visage montré ». Cela fait 4 clés.
- R17, « Rien à ouvrir à 18h00:01 », et R18, « Première ouverture reçue après le délai » : perte, R21, R22 pour chacun. Cela fait 6 clés.
- R19, sur tous les horaires : perte, R21, R22. Cela fait 3 clés.

**Ce que j'ai vérifié dans le code.**
- `passage-releves.ts`, lignes 511 à 522 : la boucle passe sur les 4 cas × 3 versions × 4 populations. Elle saute « visage montré » hors de R16. Elle écrit chaque clé, même vide (`''`). Il y a donc 39 clés quelle que soit la famille.
- Les 9 clés d'avant gardent leur nom (`R16 | corrigée 2`, etc.). Les 30 nouvelles s'écrivent `cas | version | population`.
- `passage-lanceur.ts`, fonction `g3`, lignes 277 à 281 : elle compare toutes les clés de la ligne de C (`Object.keys`), pas une liste fixe. 5 850 = 150 × 39 montre que les lignes de C ont bien leurs 39 clés.
- Un point faible : `g3` lit `?? ''` pour les deux autres constructions. Une clé absente chez elles et vide chez C compterait donc comme égale.
- J'ai écarté ce risque. Avec Grep, j'ai compté la clé `R16 | corrigée 2 | perte, visage montré`, écrite en texte (forme de G3). Elle est présente une fois par ligne de famille, soit 150 fois dans chacune des trois constructions. La répartition par morceau est la même. Il y en a 4 de plus dans `interrompus/`, qui n'est dans aucune somme. Cette clé n'existe que dans le relevé modifié. Les trois constructions ont donc tourné avec lui. J'ai vérifié une clé ; les 38 autres sont écrites par la même boucle.

**Ce que G3 n'établit pas.**
- « Toutes » (les versions confondues) n'est pas comparée directement. Elle est l'union des trois versions : chaque couple compte sous sa version et sous « toutes » (`passage-releves.ts`, ligne 424). Elle est donc identique, mais c'est une lecture du code, pas une comparaison.
- Les numérateurs (« peut être perdue », « à coup sûr »), R20, R24 et les couples ne sont pas comparés. Ce sont eux qui mesurent les différences.

**Ce que cela change pour la ligne R19 et R21 de Game design** (ligne 1 du tableau, et lignes 138 et 182). La condition écrite est remplie : les dénominateurs sont identiques paire par paire. La mention « dénominateurs égaux en nombre » peut tomber pour R19, R21, R22 et le visage montré. La décision de monter la ligne au corps revient au circuit, pas à moi.

**La phrase exacte.** J'ai vérifié chaque nombre dans le premier bloc « R19 | toutes | R21 » des trois nouvelles sommes :

> « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. »

« Les mêmes 30 375 paires » repose sur G3 par version et sur la lecture « toutes = union ».

## 3. Les deux suites du Vérificateur

**(a) Le commentaire.** Les lignes 292 à 294 de `passage-lanceur.ts` sont du code et n'ont pas de commentaire. Le commentaire en retard est aux lignes 292 à 294 de `passage-releves.ts`, sur le type `g3`. Un second est à la ligne 19 de `passage-entier.ts`.

Pour `passage-releves.ts`, lignes 292 à 294, le texte de remplacement :
```ts
  /** G3 : les dénominateurs de la perte, 39 par famille (prolongée le 28 décembre) : R16 à R19, par version, populations
   *  perte, R21 et R22, et pour R16 aussi « perte, visage montré », en paires « monde:proche » ; les 9 de R16 à R18,
   *  perte, gardent leur nom. Et, par version, une empreinte par monde des plans de 18h00:01 dans H1 fin a (l'ensemble,
   *  sur les tirages, du plan lu et de la réponse à son ouverture). */
```
Pour `passage-entier.ts`, ligne 19 :
```ts
//       G3 : les 39 dénominateurs de la perte par famille (R16 à R19, trois versions ; perte, R21, R22, et le visage
//       montré pour R16), paire par paire, et les plans de 18h00:01, monde par monde ;
```

**(b) Le test le plus petit.** Il va dans `tests/socle/passage-sans-base.test.ts`, dans le test « la perte, sur Hugo seul dans deux cercles », après la ligne 55 (avant le `});` de la ligne 56). Il ne demande aucune base.
```ts
    assert.equal(Object.keys(releverLaFamille(HUGO_SEUL, 'avant D-187', { horaires: H1a }).releves.g3.denominateurs).length, 39, 'G3 prolongée : 39 dénominateurs par famille');
```
- Le nombre de clés ne dépend pas des données. Le plus petit monde suffit, sous la construction la plus rapide (je n'ai pas mesuré son temps).
- Il ne vérifie pas les noms. Pour cela, une ligne de plus (option) : `assert.ok('R16 | corrigée 2' in d && 'R19 | ancienne 5 | R22' in d && 'R16 | corrigée 5 | perte, visage montré' in d)`, avec `d` le même objet mis dans une constante.

## Limites

- **Décisions touchées :** aucune. La montée au corps de la ligne R19 et R21, et la nouvelle rédaction du fait 1, restent des propositions pour le circuit.
- **Le contrôle de l'orchestrateur (anciennes et nouvelles sommes, ligne à ligne) : je ne l'ai pas refait en entier.** Je n'ai pas d'outil de calcul. J'ai comparé huit nombres dans la somme de C : 845 et 4 671, 289 et 525, 556 et 4 146, 597 et 7 828, 11 973, 2 246, 17 032, 442. Ils sont identiques. Les secondes changent : 23 434,957 avant, 21 886,703 maintenant.
- **Je n'ai pas vérifié les bornes famille par famille**, ni calculé la borne haute d'hier. Je ne compare qu'avec les minimums écrits.
- **Je n'ai pas relu** `decisions.md`, `projet.md` ni `vision.md`, pour tenir le temps. Je n'ai pas lu l'attestation de G1 ni le journal de l'orchestrateur.
- **Ce que je n'ai pas fait :** écrire un fichier, lancer un calcul ou un test, toucher une base. Je n'ai rien ouvert dont le nom contient `a-ne-pas-ouvrir`, et rien cherché dans `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.
- **À observer avec de vraies personnes :** à quelle seconde arrive la première demande après 18h00:21, par rapport aux réponses qui s'enregistrent tard.

Fichiers lus :
- .claude/agents/backend.md
- docs/etape-6/rapports/depart-en-journee-deux-lignes-qui-restent-backend.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md (lignes 20 à 219)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts (lignes 175 à 557)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-lanceur.ts (lignes 255 à 296, et une recherche)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-entier.ts (lignes 1 à 30)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-sans-base.test.ts
- (scratchpad) backend-passage2/backend-passage2-c-somme.txt (lignes 1 à 340 et 1700 à 1900, et des recherches)
- (scratchpad) backend-passage2/backend-passage2-sansdelai-somme.txt et (scratchpad) backend-passage2/backend-passage2-avant-somme.txt (recherche sur « R19 | toutes | R21 »)
- (scratchpad) backend-passage2/backend-passage2-g3.txt
- les 96 fichiers (scratchpad) backend-passage2/backend-passage2-*.jsonl (comptage d'une clé seulement)
- (scratchpad) backend-passage-c-somme.txt (recherche)
- (scratchpad) backend-r13-sorte.txt
- (scratchpad) backend-r13-sorte.mjs
