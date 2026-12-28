<!-- Vérificateur, le passage classé, version corrigée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le passage classé, version corrigée : le Vérificateur

## Verdict

**OK avec corrections**, quatre retouches de mots. Aucun chiffre n'est faux, et la version peut servir de base à UX une fois ces retouches faites.

## Ce que j'ai vérifié

**1. Corrections et réserves.**
- Mes corrections 1 à 11 sont toutes appliquées, ou dépassées par Back-end (4, seconde retouche, et 5).
- Les réserves 1 à 10 de Cohérence sont appliquées, sauf les refus ci-dessous.

J'accepte tous les refus :
- **« Sauf H4 et les horaires douteux » refusé : d'accord, ma formule était fausse.** Dans le tableau des horaires, H5, H5 bis, H6, H6 bis et H7 ont une demande à 18h00:01. Le moteur dit la même chose (`tests/socle/moteur-d-horaires.ts`, l. 311 à 366).
- **Les écrans vides (2 690 contre 3 538) refusés comme point de comparaison : d'accord.** Ce sont des journées, et « les deux en ont » suffit.
- **« Première branche » de Cohérence non repris : d'accord.** Citer la lettre (« on le ferme sans règle nouvelle ») évite l'ordinal, et « n'a pas été trouvée » est le bon degré.
- **Le chiffre 2 sorti de la liste, donc trois points et non quatre : d'accord.**
- **Réserve 10 : je confirme la déduction.** La question du point 8 porte sur la dernière puce du point 2 de D-187, donc elle tombe avec le code d'avant. Elle reste écrite comme une déduction ; les chiffres ne sont pas mesurés pour D-187 sans délai, et le texte le dit.

**2. Les ajouts « à relire ».**
- **1 121, 503 et 845 sont exacts contre R13**, ainsi que les douze cellules du premier tableau et les six du second.
- **H4 (18h00:05) et H7 bis (18h00:07) sont exacts** contre le tableau des horaires (l. 62 et 73) et contre le moteur. Ce sont les deux seules exceptions.
- **La note 7 457 / 7 449 est exacte** : R1 d'un côté, R3 et R13 de l'autre.
- La règle « les colonnes d'une même ligne ne s'additionnent pas » est juste : 346 + 127 + 878 dépasse 1 121.

**3. H6.** Le fait 4, les deux tableaux et la ligne des limites suivent Back-end : H6 et H6 bis, 18h00:17 et 18h00:31, chose 1 pour le serveur, variante seulement avec un mécanisme nouveau, partage non connu.

**4. Chiffres et fréquence.** Aucun écart avec `depart-en-journee-passage-entier-chiffres.md`. J'ai recoupé R1 à R8, R10, R12 à R19, R21 à R23, les 420 et 282, et la ligne 10. Aucun pourcentage. Restent deux phrases plus fortes que les relevés (corrections 1 et 2).

## Corrections restantes

1. **Ligne 83, premier sort.** « Sans ouverture pendant le délai, seule D-187 sans délai la perd. » R18 donne 7 728 paires sur 29 038, dont 960 à coup sûr.
   - Remplacer par : « Sans ouverture pendant le délai, seule D-187 sans délai peut la perdre. »

2. **Ligne 105, « sur trois points seulement ».** « Seulement » affirme une liste complète. R7 donne aussi moins de paires pour elle aux genres 1 et 3 du chiffre 1 (0 et 75 contre 746 et 544).
   - Remplacer par : « Parmi les lignes comparées ici, elle a moins de paires que C, ou n'a pas le cas, sur trois points : »

3. **Ligne 120, « il saute plus de manches que le code d'avant ».** Cela se lit comme une fréquence.
   - Remplacer par : « En échange, il a plus de paires que le code d'avant au premier compte (49 783 contre 19 259). »

4. **Ligne 80, la note.** Un lecteur additionnera aussi 4 621 et 183 (ligne 64), ce qui fait 4 804, et ne retrouvera pas le 4 723 du tableau.
   - Ajouter après la note : « De même, 4 723 (R7) n'est pas la somme de 4 621 et de 183 (R13) : ces colonnes ne s'additionnent pas. »
   - Précision possible, qui est ma lecture des intitulés et pas un relevé : « 7 457 compte toute paire hors de la référence ; 7 449, celles qui le sont par la vue finale seule. »

Rien d'autre à retoucher. En particulier, ne pas toucher aux faits 1 à 4, aux deux tableaux, aux règles de forme ni à « Décisions touchées ».

## Limites

- **Lu :** ma définition, la version corrigée, les deux relectures, les deux lignes de Back-end et les chiffres, en entier. Le tableau des horaires et l'article 13 du texte unique. `decisions.md` l. 4521 à 4529 et 4567. Le moteur l. 296 à 380 et `passage-releves.ts` l. 165 à 234.
- **Pas lu, pour tenir le temps :** le reste de `decisions.md`, `projet.md`, `vision.md`, et la première version du classement.
- **« Aucun chiffre n'a changé »** est donc vérifié contre les chiffres de Back-end, pas par comparaison avec la première version.
- **Chiffres comparés à l'œil**, sans calcul. L'explication des 4 723 (une paire dans deux colonnes) est une déduction de ma part.
- **Lignes rouges (§9) non relues une par une** : rien ne part en ligne ni au porteur.
- **Second regard, pas regard indépendant** : je relis mes propres corrections.
- **Les mondes sont inventés.** Rien de plus à observer avec de vraies personnes que la liste de Game design.
- Je n'ai écrit aucun fichier. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, `tension-t-*` ni `a-ne-pas-ouvrir`. Aucun réseau.

Fichiers :
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-verificateur.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-classe-coherence.md
- docs/etape-6/rapports/depart-en-journee-deux-lignes-backend.md
- docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md
- docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md
- docs/decisions.md
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/moteur-d-horaires.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts
