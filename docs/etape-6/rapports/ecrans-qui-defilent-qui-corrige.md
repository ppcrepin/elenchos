# Qui corrige chaque écran qui défile encore

*Recopié par l'orchestrateur.*

**En bref.** Sur les 71 lignes :
- le lot A en porte 57 et les corrige toutes dans sa branche ;
- le lot 3 en porte 2 et les corrige ;
- le lot 6 en porte 2 et ne les corrige qu'en partie ;
- le lot 7 en porte 4, et rien n'est construit ;
- 6 lignes n'ont personne : le Compte (3 écrans) et « Thomas devine Marie ».

**Ce sur quoi je m'appuie.**
- Aucun rapport `lotA-*` n'existe : ni dans `docs/etape-6/rapports/`, ni sur une branche. Pour le lot A, j'ai lu ses commits et ses tests.
- Ces tests vérifient « 0 px sous le pli », avec les textes les plus longs que le format permet. Ils ne vérifient pas la marge de 24 px du garde-fou.
- J'ai donc mesuré moi-même. J'ai lancé le garde-fou de `244336d` sur des copies des branches, dans le scratchpad, sous Chromium. Les branches mesurées :
  - lot A, `3e8b6a3`, la tête committée ;
  - lot 3, `2653901` ;
  - lot 6, `47f8307`.
- Les nouveaux chemins du lot A cassent plusieurs scènes du garde-fou. Je les ai adaptées dans ma copie, et j'ai ajouté les écrans neufs : l'avis, l'avis du défi, les réponses 2 et 3 de Deviner, le second écran du vote.
- Rien n'a été modifié ni commité dans le dépôt. Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir`.

**Comment lire le tableau.**
- La colonne « iPhone SE » donne ce qui dépasse le budget, d'après `ECARTS_CONNUS`. Entre parenthèses, ce qui est vraiment caché sous le pli.
- Le « reste » de mes mesures, c'est la place libre au-delà des 24 px de marge.

| Écran (lignes) | iPhone SE | Lot | Corrigé dans sa branche ? | Si personne : remède, taille |
|---|---|---|---|---|
| 01 Défi · texte (4) | 150 (126) | A | Oui. Le texte, puis l'avis (`8dabc0e`). Tient aux 4 tailles, 169 px de reste. L'écran neuf de l'avis tient aussi (131). | — |
| 04 Défi · raison (2) | 67 (43) | A | Oui (`d415d40`). 61 px de reste. | — |
| 09 Défi du créateur · texte (2) | 170 (146) | A | Oui (`8dabc0e`). 149 px de reste. | — |
| 12 Compte, invité (1) | 31 (7) | personne | Non. Le resserrement des marges du lot A, qui vaut pour tous les écrans, le ramène à 9 px. | Resserrer, 9 px à trouver. Petit. |
| 13 Compte, créateur (1) | 31 (7) | personne | Non. Ramené à 9 px de même. | Resserrer. Petit. |
| 12b Compte, voie e-mail allumée (2) | 83 (59) | personne | Non. 61 px après le lot A ; Chrome tient. | Resserrer, puis couper des mots (UX). L'audit ne l'a pas étudié. Moyen. Ne compte que si la voie e-mail s'allume. |
| 20, 21, 22, 23, 23b Répondre · position (20) | 203 à 281 | A | Oui (`ffa086d`, trois écrans). Le texte seul : 93 à 118 px de reste. L'avis : 71. | — |
| 24 Répondre · raison (4) | 160 (136) | A | Oui. 77 px de reste. | — |
| 25, 27, 28, 29 En attendant (9) | 7 à 264 | A | Oui (`d9ff4c3`, `b7c29d4`). 82 à 245 px de reste. | — |
| 30, 31, 33, 34 Deviner (16) | 237 à 291 | A | Oui (`98cb29c`, `3e8b6a3`, une réponse par écran). Première réponse : 30 à 48 px de reste. Avec « Devine aussi pourquoi » : 37. Réponses 2 et 3 : 87 à 115. | — |
| 43 Révélation · vote, deux cercles (2) | 97 (73) | 3 | Oui (`2653901`, un écran par cercle). 115 px de reste sur chacun des deux. | — |
| 65 Thomas devine Marie (2) | 62 (38) | personne | Non. 42 px sur l'iPhone SE, 22 dans Chrome, après le lot A. L'écran est dans `cercles.js`, le fichier du lot 5, qui ne l'a pas pris. | Resserrer sous 700 px de haut : visage à 56 px et titre plus petit (audit, 3.1) ; le bandeau d'annonce en légende, comme 1.12. Sinon, couper en deux comme le défi : le texte, puis le pari. Petit à moyen. |
| 71b Moi, huit curseurs (2) | 75 (51) | 6 | En partie (`47f8307`, le portrait en pages). L'iPhone SE tient (12 px de reste) ; Chrome reste à 20 px. Voir plus bas. | — |
| 72 Réglages (4) | 321 (297) | 7, écrans | Non, rien n'est construit. Le lot A seul les ramène à 275 / 255 / 155 / 142 px. Les deux écrans de D-115 point 3 sont mesurés à 556 sur 583 au repos. Il reste donc 3 px une fois la marge comptée, et quatre états ne sont pas mesurés. | — |

**Trois choses à savoir pour l'intégration.**
- **La mise en pages de Moi casse le garde-fou.** Le lot 6 remplit chaque page à 0 px près, sans garder les 24 px. Résultat sur sa branche :
  - 71b dépasse de 16 px sur l'iPhone 15 et de 3 px sur l'Android ;
  - Moi à sept curseurs (71), qui tient aujourd'hui, dépasse de 22 px sur l'iPhone SE et de 2 px dans Chrome.

  Le garde-fou refusera ces quatre mesures. Il faut un petit correctif au lot 6 : garder 24 px quand il compose ses pages. Le lot 5 met ses pages en place de la même façon : même risque pour ses écrans neufs.
- **Le garde-fou doit être réécrit au moment de l'intégration.** Ses scènes ne suivent plus les chemins du lot A, ni le vote du lot 3 : elles échouent au bout de 30 secondes. Les étapes 44 à 50 de la révélation sont aussi décalées d'un écran. Mon adaptation peut resservir : (scratchpad de la session) `scripts/adapter.py`.
- **Le lot A travaille encore.** Pendant ma lecture, il a fait trois commits. Il a aussi des changements non committés dans `deviner.js`, `entree.js` et `repondre.js`. Mes mesures valent pour `3e8b6a3`.

**Ce qui risque de rester en dépassement à la sortie, si rien n'est lancé de plus :**
1. Les Réglages (4 lignes, de 142 à 275 px même après le lot A) : rien n'est construit, ces écrans du lot 7 viennent en dernier, et le plan mesuré ne laisse que 3 px de marge.
2. Le Compte (12 et 13, 9 px chacun) et « Thomas devine Marie » (42 et 22 px) : de petits travaux, mais personne ne les porte.
3. Le Compte avec l'e-mail (61 px) : personne non plus ; il ne compte que si la voie e-mail s'allume.
4. Moi : le lot 6 corrige l'iPhone SE, mais il laisse 20 px dans Chrome et crée quatre dépassements neufs, tant que ses pages ne gardent pas 24 px.
5. Hors de la liste, et qui défileront :
   - « Qui, durée, droits » : ce n'est plus une exception (D-115 point 2), et les quelque 31 écrans du lot 7 ne sont pas commencés ;
   - la fiche d'un texte : le lot 6 la renvoie au lot 3, qui n'y a ajouté que le retour ;
   - les écrans neufs des lots 3, 5 et 6 : ils ne sont pas encore dans le garde-fou.

Fichiers, tous dans le scratchpad de la session :
- relevés des mesures : `releve-lotA2.json`, `releve-lot3.json`, `releve-lot6.json` ;
- sorties des tests : `mesure-lotA2-sortie.txt`, `mesure-lot3-sortie.txt`, `mesure-lot6-sortie.txt`.
