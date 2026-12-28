<!-- Vérificateur, le classement mis à jour après la relance, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le classement mis à jour après la relance : Vérificateur

**Verdict : OK avec corrections.** Tous les nombres nouveaux sont dans les sommes et les deux conditions sont remplies. Deux phrases sur « à coup sûr » sont dites plus fort que les sommes : une dans le texte appliqué, une dans le rapport de Game design.

## 1. Les nombres nouveaux

Tous retrouvés. Fichiers : `(scratchpad) backend-passage2/backend-passage2-c-somme.txt` (C), `-sansdelai-somme.txt` (SD), `-avant-somme.txt` (AV), `-g3.txt`.

| Nombre | Où |
|---|---|
| 845 | C, l. 197-199 et 1833-1835 |
| 289 | C, l. 289-291 et 1837-1839 |
| 556 | C, l. 201-203 et 1853-1855 |
| 174, 28, 87 | C, l. 293-303 et 1841-1851 |
| 120, 436 | C, l. 233-235 et 205-207 ; l. 1857-1863 |
| 202 | Calculé : 174 + 28. Aucune ligne ne le porte pour cette classe. Le « 202 » de C l. 345-347 appartient à une autre classe (« une ouverture pendant le délai ») : ne pas le citer comme source. |
| 30 375, 30 266 | C, « R19 \| toutes \| R21 », l. 1202-1205 (0 à coup sûr) |
| 30 375, 14 149 | SD, même clé, l. 1065-1068 |
| 24 264 | AV, même clé, l. 1126-1129 (0 à coup sûr) |
| 20 726, 1 188 | SD, « R18 \| toutes \| R22 », l. 955-958 |
| 13 394 | « R16 \| toutes \| R22 » : C l. 842-845, AV l. 766-769 (SD aussi, l. 705-708) |
| 20 805 | « R19 \| toutes \| R22 » : C l. 1212-1214, AV l. 1136-1138 (SD aussi, l. 1075-1077) |
| 5 850, 450 | `-g3.txt`, l. 1, « 0 écarts : tenue » |

- **Contrôles internes :** 174 + 28 + 87 = 289 ; 120 + 436 = 556 ; 289 + 556 = 845.
- **Sous-classe « vue finale » :** elle n'a aucune clé « en vol seulement ». « Toutes dans un monde avec une tardive » est donc bien relevé.
- **Chiffres dus de la ligne 1 :** recoupés aussi 36 941, 60 750 et 37 782, puis 27 676, 24 930 et 68. Aucun écart.

## 2. Les deux conditions

Elles sont remplies.

- **(b) Le croisement.** Il est exact, pour les 289 et pour les 556. J'avais demandé « au moins les 289 ».
- **(d) G3 prolongée.** 5 850 dénominateurs, zéro écart.
- **Le code, relu dans le worktree** (`.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/`) :
  - `passage-releves.ts`, l. 513-523 : 39 clés écrites sans condition, même vides.
  - `passage-lanceur.ts`, l. 277-281 : `g3` compare toutes les clés de la ligne de C.
- **La ligne R19 et R21 peut monter au corps, dans la phrase de Back-end, sans un mot changé.** Ses six nombres sont justes. Elle porte « sur tous les horaires », « un tirage au moins » et « tous les tirages ».

## 3. Ce qui est dit plus fort que ce qui est établi

- **« Les mêmes 30 375 paires » : tient.**
  - `passage-releves.ts`, l. 425 (Back-end écrit 424) : chaque couple compte sous sa version et sous « toutes ». C'est bien une union.
  - Les sommes renforcent la lecture : « toutes » et chacune des trois versions valent 30 375, dans les trois constructions. Une union de même taille que chacune de ses parts leur est identique.
  - La réserve aux limites suffit. Je ne la demande pas aux renvois.
- **« C la tient en nombre » : juste et prudent.** Il manque R20 (correction 5, facultative).
- **Le fait 1 et sa condition « avant 18h00:30 » : fidèles à Back-end.** Il manque une des choses que les sommes ne disent pas : à qui est la tardive (correction 4).
- **L'ajout à « À 90 secondes » : trop fort sur « aucune à coup sûr ».**
  - C'est vrai sur la ligne « tous les horaires » seulement.
  - Dans le cas « Une manche ouverte à 18h00:01 » (R16), population R21 : C perd la carte d'une tardive à coup sûr dans 9 812 paires sur 14 519, le code d'avant dans aucune.
  - Sources : C l. 832-835, AV l. 756-759 ; rapport des chiffres, l. 189 et 225.
  - Même défaut à la ligne « La réponse tardive : 24 264 contre 30 266 » (corrections 1 et 2).
- **Dans le rapport de Game design, « c'est le seul cas où D-187 sans délai perd à coup sûr une réponse tardive » : faux tel qu'écrit.**
  - D-187 sans délai en perd aussi à coup sûr 11 852 sur 14 519 dans R16, 15 856 sur 15 856 dans R17 et 480 sur 14 519 dans R18.
  - Sources : SD l. 695-698, 825-828 et 945-948 ; rapport des chiffres, l. 207, 210 et 213.
  - La phrase n'est pas passée dans le texte appliqué (correction 6).

## 4. Les règles de forme

- **Fréquences :** aucun pourcentage, ni « souvent », « rarement », « en général », « parfois » dans le diff.
- **Couples :** aucun couple ajouté, aucune journée comparée.
- **Nom :** « le code d'avant » partout.
- **R17 :** jamais seul dans les ajouts.
- **La recommandation :** elle reste un jugement qui va au porteur. La phrase ajoutée à D-187 (« Inchangée après la relance ») ne touche ni « C'est un jugement, pas une décision », ni D-102 point 1, ni D-110 point 3.
  - À faire dire par Game design : le 9 812 contre 0 de la correction 1 est-il déjà pesé ? Je pense que oui (c'est le cas R16, déjà compté contre C), mais c'est son jugement.
- **Un reste de l'ancien état :** l. 279 du classement corrigé (correction 3).

## 5. Le patch de code

Fichier : `docs/etape-6/attente/g3-prolongee-commentaires-et-test.patch`.

- **Les deux commentaires disent juste.** 4 cas × 3 versions × 3 populations, plus le visage montré pour R16 : 39. Les 9 clés de R16 à R18, perte, gardent leur nom (`q === 0 && x < 3`, l. 519).
- **Le test vérifie ce qu'il dit :** 39 clés, et trois noms (un ancien, un nouveau, un visage montré).
- **Ce que le test ne couvre pas :** la fonction `g3` elle-même.
  - Elle lit `?? ''` et ne parcourt que les clés de C.
  - Une clé absente d'une autre construction passerait pour égale à une clé vide.
  - Back-end a écarté ce risque en comptant une seule des 30 nouvelles clés. C'est suffisant pour aujourd'hui, à dire comme limite.
- Je n'ai pas lancé le test.

## Corrections

**1.** `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`, « À 90 secondes, à 18h »

Ancien :
```
Et la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires, aucune à coup sûr.
```
Nouveau :
```
Et, sur tous les horaires, la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires. Sur cette ligne, aucune ne l'est à coup sûr, ni pour C ni pour le code d'avant. Dans le cas « Une manche ouverte à 18h00:01 » (R16), C la perd à coup sûr dans 9 812 paires sur 14 519, le code d'avant dans aucune.
```

**2.** Même fichier, les points où le code d'avant a moins de paires que C

Ancien :
```
La réponse tardive : 24 264 contre 30 266, sur les mêmes 30 375 paires. Aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre.
```
Nouveau :
```
La réponse tardive, sur tous les horaires : 24 264 contre 30 266, sur les mêmes 30 375 paires. Sur cette ligne, aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre. Dans le cas « Une manche ouverte à 18h00:01 » (R16) : 0 contre 9 812 à coup sûr, sur 14 519.
```

**3.** Même fichier, « Cohérence, repris en partie », l. 279

Ancien :
```
24 264 contre 30 266 (avec « dénominateurs égaux en nombre »)
```
Nouveau :
```
24 264 contre 30 266 (alors avec « dénominateurs égaux en nombre » ; la mention est tombée après la relance)
```

**4.** Même fichier, fait 1

Ancien :
```
   - **Ce que les sommes ne disent pas.** Elles ne disent pas à quelle seconde ces places ont été écrites.
```
Nouveau :
```
   - **Ce que les sommes ne disent pas.** Elles ne disent pas à qui est la réponse tardive : au proche de la paire, ou à un autre. Elles ne disent pas non plus à quelle seconde ces places ont été écrites.
```

**5. (Facultative.)** Même fichier, « Décisions touchées », R22. R20 est donné d'après ma lecture du code (`passage-releves.ts`, l. 420-422 : la carte au plan d'une manche jamais ouverte). Sources : C l. 1182-1188, AV l. 1106-1112 ; rapport des chiffres, l. 249.

Ancien :
```
Dans R16 et R19, ce nombre n'est pas nul (13 394 et 20 805), et les paires perdues elles-mêmes ne sont pas comparées.
```
Nouveau :
```
Dans R16 et R19, ce nombre n'est pas nul (13 394 et 20 805), et les paires perdues elles-mêmes ne sont pas comparées. R20 fait exception dans R19, avec l'interface d'avant la correction : 17 paires pour C, 13 pour le code d'avant.
```

**6.** `docs/etape-6/rapports/depart-en-journee-classement-mis-a-jour-game-design.md`, « Pourquoi la ligne R19 et R21 monte au corps »

Ancien :
```
- c'est le seul cas où D-187 sans délai perd à coup sûr une réponse tardive (14 149 paires).
```
Nouveau :
```
- sur cette ligne, D-187 sans délai est la seule des trois constructions à perdre à coup sûr une réponse tardive (14 149 paires sur 30 375).
```
Ce rapport est « recopié mot pour mot » : la correction se fait en note signée, ou par Game design.

**7. (Légère.)** `docs/decisions.md`, D-187 point 9, « La recommandation de Game design »

Ancien :
```
était déjà comptée contre C (30 266 paires, contre 24 264 pour le code d'avant).
```
Nouveau :
```
était déjà comptée contre C (sur tous les horaires, 30 266 paires, contre 24 264 pour le code d'avant).
```

## Ce qui est correct, à ne pas retoucher

- La phrase de Back-end pour R19 et R21, mot pour mot.
- La rédaction « Relevé… déduction » du fait 1 et de la ligne 12.
- La règle de forme réécrite (« on n'écrit pas que les paires perdues sont les mêmes »).
- Les deux remplacements des « limites du passage » dans D-187.
- Les deux commentaires et le test.

## Décisions antérieures touchées

Aucune. Ni l'article 13, ni C, ni D-188, ni une ligne rouge (§9).

## Limites

- **Non relu en entier, pour tenir le temps :** `decisions.md`, `projet.md`, `vision.md`.
- **Non refait :**
  - la comparaison ligne à ligne des anciennes et nouvelles sommes ;
  - G1 ;
  - le comptage des clés dans les 96 fichiers ;
  - le lancement du test.
- **Non lu :** `rendreLaPerte`. « À coup sûr » sur R19 (tous les tirages, tous horaires réunis) vient du rapport des chiffres, l. 178, et de la clé « tous les horaires et toutes les fins ».
- **Rien écrit, rien ouvert d'interdit.**
- **À observer avec de vraies personnes :** la seconde où arrive la première demande après 18h00:21, par rapport aux réponses tardives.

**Verdict : OK avec corrections.**
