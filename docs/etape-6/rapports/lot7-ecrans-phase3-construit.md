# Lot 7, les écrans : phase 3, « Qui, durée, droits » en pages

*Recopié par l'orchestrateur, d'après le rapport du lot 7 (écrans) du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- Les onze parties s'ouvrent. Un test interdit d'allumer la forme en pages avec moins de onze parties.
- La 2e ligne de « Tes droits » est coupée en deux, sans changer un mot. Un test le prouve, signe pour signe.
- De retour au sommaire, VoiceOver se pose sur le titre de la partie qu'on vient de lire.
- « 1 sur 3 » a un contraste de 5,34 pour 1 en clair et de 8,07 en sombre. Il n'y avait rien à corriger.
- L'ouverture tient avec la nouvelle 1re ligne de l'« En bref ». Dans la feuille de la carte sur l'iPhone SE, la marge passe de 58 à 35 px. L'espacement n'a pas été réduit et aucun titre ne quitte l'ouverture.
- Chaque écran des onze parties garde au moins 24 px de marge, aux quatre tailles, dans les Réglages et dans la feuille, avec le texte actuel et avec le texte prévu.
- La forme en pages reste éteinte. Les tests l'allument et lisent les onze parties, avec le texte actuel et avec le texte prévu.
- Toutes les vérifications passent. Je n'ai rien poussé ni fusionné. Le serveur est intact : un seul fichier bouge sous `tests/socle`, le test de la règle 0 (l'empreinte de /confidentialite).

Cinq commits sur `lot-7-ecrans`, à la suite de `d0a0603`, un par sujet construit : les sujets 1, 2, 3, 4 et 7 ci-dessous. Le contraste n'avait rien à corriger : son commit n'ajoute que le test. Les sujets 5 et 6 sont des mesures, sans commit.

## 1. Les onze parties s'ouvrent (`63d9e0f`)

- `PARTIES_CONSTRUITES = 11`. Chaque titre du sommaire ouvre sa partie, découpée comme « Qui » et « Pourquoi ».
- Le nouveau test d'interface échoue si `QDD_EN_PAGES` est vrai et `PARTIES_CONSTRUITES` vaut moins de 11. Il échoue aussi s'il y a moins de parties ouvertes que N6 n'en a.
- Je l'ai essayé à la main :
  - allumé avec 2 parties, il échoue ;
  - allumé avec 10, il échoue ;
  - allumé avec 11, il passe ;
  - éteint avec 2, il passe.
- Le test du navigateur vérifie que les onze titres sont des boutons et qu'aucun titre ne mène nulle part.

## 2. « Tes droits », 2e ligne coupée en deux (`3268f68`)

- La coupe tombe juste avant « Tu peux l'en retirer toi-même ». La ligne faisait 591 signes. Les deux morceaux en font 371 et 219.
- Un test recolle les deux morceaux avec une espace. Il compare le résultat à l'ancienne ligne, signe pour signe. C'est la même ligne que dans `sortie/juridique.md` (partie 2.1), aux apostrophes près.
- N6 compte maintenant 69 lignes au lieu de 68. Le test qui les compte le dit.
- La page /confidentialite lit le même texte. La ligne y devient deux paragraphes, et c'est le seul changement de la page : je l'ai comparée ligne à ligne. Son empreinte est relevée de nouveau dans le test de la règle 0, avec une note qui le dit.
- **À aligner, sans blocage** : `docs/etape-6/sortie/juridique.md` garde la ligne d'un seul tenant. Je n'y ai pas touché, car c'est le texte de Juridique. Cohérence dira s'il faut y noter la coupe.

## 3. VoiceOver au retour vers le sommaire (`15fa0cb`)

- « ← Qui, durée, droits » ramène à l'ouverture. La main se pose alors sur le titre de la partie qu'on vient de lire, et non plus sur le titre de l'écran.
- Ça marche depuis n'importe quel écran de la partie, dans les Réglages comme dans la feuille de la carte.
- Testé après « Qui », après « Pourquoi » (depuis son dernier écran) et après « Tes droits ».
- Contre-épreuve : avec l'ancienne main, quatre tests échouent.
- Je n'ai pas touché à la page principale des Réglages.

## 4. Le contraste de « 1 sur 3 » (`25a4280`)

« 1 sur 3 » est écrit petit (13,6 px) et en gris. Je l'ai mesuré dans la page, contre le premier fond opaque derrière lui :

| Où | Clair | Sombre | Soir |
|---|---|---|---|
| Réglages | 5,34 pour 1 | 8,07 pour 1 | 8,07 pour 1 |
| Feuille de la carte | 5,34 pour 1 | 8,07 pour 1 | 8,07 pour 1 |

- C'est au-dessus de 4,5 pour 1 partout. Je n'ai rien corrigé.
- Le test le vérifie désormais, en clair et en sombre, aux deux endroits.

## 5. L'ouverture, mesurée avec le texte prévu

Ce que j'ai mesuré :
- la nouvelle 1re ligne de l'« En bref » (fichier des mots, partie 10.1) ;
- un `{responsable}` de 30 signes et un `{contact}` de 42.

L'« En bref » n'a pas changé de place. Les onze titres restent tous dans l'ouverture. Chaque chiffre est la marge sous le contenu, en px, avec le texte actuel puis le texte prévu (il faut 24 au moins).

| Taille | Feuille de la carte | Réglages |
|---|---|---|
| iPhone SE 375 × 667 | 58 → **35** | 69 → 46 |
| Chrome 375 × 667 | 58 → 35 | 89 → 66 |
| iPhone 15 393 × 852 | 195 → 172 | 189 → 166 |
| Android 360 × 780 | 110 → 87 | 158 → 135 |

- La nouvelle ligne coûte 23 px. La feuille de la carte sur l'iPhone SE reste le point le plus serré, avec 35 px de marge.
- Elle ne déborde pas, donc je n'ai pas réduit l'espacement.
- Au niveau 1 du lot A, les chiffres de la feuille ne changent pas. Ceux des Réglages gagnent 14 px.

## 6. Les écrans de chaque partie, recomptés

- Chaque case donne le nombre d'écrans, puis la plus petite marge entre parenthèses, en px. Elle donne le texte actuel, puis le texte prévu.
- Mesuré avec les blancs de 30 et 42 signes et la CSS de la branche.
- Pour « Chrome 375 » et « Android 360 », j'ai mesuré l'écran de l'application avec les lignes du navigateur : « ton téléphone », la ligne du jeton et celle de Google. Il n'y a pas de barre d'état.

**Dans la feuille de la carte**

| Partie | iPhone SE | Chrome 375 | iPhone 15 | Android 360 |
|---|---|---|---|---|
| Qui | 1 (143) · 1 (143) | 1 (143) · 1 (143) | 1 (280) · 1 (280) | 1 (239) · 1 (239) |
| Pourquoi | 3 (33) · 3 (92) | 3 (33) · 3 (92) | 2 (34) · 2 (34) | 2 (49) · 3 (59) |
| Ce qui est gardé | 3 (49) · 4 (26) | 3 (36) · 4 (36) | 2 (27) · 3 (83) | 3 (42) · 4 (62) |
| Qui voit quoi | 4 (69) · 6 (56) | 4 (69) · 6 (56) | 3 (67) · 4 (**24**) | 3 (82) · 4 (49) |
| Ce qu'on compte | 2 (92) · 2 (92) | 2 (92) · 2 (92) | 1 (61) · 1 (61) | 2 (165) · 2 (165) |
| Combien de temps | 3 (69) · 3 (46) | 3 (69) · 3 (46) | 2 (60) · 2 (37) | 2 (99) · 3 (39) |
| Tes droits | 3 (33) · 3 (33) | 3 (33) · 3 (33) | 2 (90) · 2 (90) | 3 (105) · 3 (105) |
| Où, et chez qui | 4 (102) · 4 (102) | 4 (92) · 4 (92) | 2 (67) · 2 (67) | 3 (59) · 3 (59) |
| Âge | 1 (405) · 1 (405) | 1 (405) · 1 (405) | 1 (542) · 1 (542) | 1 (501) · 1 (501) |
| Les textes | 1 (222) · 1 (222) | 1 (222) · 1 (222) | 1 (359) · 1 (359) | 1 (295) · 1 (295) |
| Mentions légales | 1 (302) · 1 (302) | 1 (302) · 1 (302) | 1 (439) · 1 (439) | 1 (375) · 1 (375) |
| **Total** | **26 · 29** | **26 · 29** | **18 · 20** | **22 · 26** |

**Dans les Réglages**

| Partie | iPhone SE | Chrome 375 | iPhone 15 | Android 360 |
|---|---|---|---|---|
| Qui | 1 (153) · 1 (153) | 1 (173) · 1 (173) | 1 (273) · 1 (273) | 1 (286) · 1 (286) |
| Pourquoi | 3 (37) · 3 (97) | 3 (57) · 3 (117) | 2 (124) · 2 (54) | 2 (91) · 3 (101) |
| Ce qui est gardé | 3 (53) · 4 (30) | 3 (60) · 4 (60) | 2 (71) · 3 (71) | 3 (27) · 4 (61) |
| Qui voit quoi | 4 (73) · 6 (27) | 4 (37) · 5 (37) | 3 (54) · 4 (54) | 3 (44) · 4 (91) |
| Ce qu'on compte | 2 (97) · 2 (97) | 2 (117) · 2 (117) | 1 (54) · 1 (54) | 2 (34) · 2 (34) |
| Combien de temps | 3 (73) · 3 (50) | 2 (27) · 3 (70) | 2 (48) · 2 (**24**) | 2 (140) · 2 (**24**) |
| Tes droits | 3 (37) · 3 (37) | 3 (57) · 3 (57) | 2 (78) · 2 (78) | 3 (147) · 3 (147) |
| Où, et chez qui | 4 (107) · 4 (107) | 4 (**24**) · 4 (**24**) | 2 (54) · 2 (54) | 3 (101) · 3 (101) |
| Âge | 1 (415) · 1 (415) | 1 (435) · 1 (435) | 1 (535) · 1 (535) | 1 (548) · 1 (548) |
| Les textes | 1 (233) · 1 (233) | 1 (253) · 1 (253) | 1 (353) · 1 (353) | 1 (343) · 1 (343) |
| Mentions légales | 1 (312) · 1 (312) | 1 (332) · 1 (332) | 1 (432) · 1 (432) | 1 (422) · 1 (422) |
| **Total** | **26 · 29** | **25 · 28** | **18 · 20** | **22 · 25** |

- **La marge de 24 px tient partout.** Le plus serré fait 24 px tout juste, en quatre endroits (en gras).
- La ligne la plus haute est dans « Pourquoi » :
  - 209 px sur 487 visibles dans la feuille de l'iPhone SE ;
  - 209 px sur 523 visibles dans les Réglages de l'iPhone SE ;
  - 186 px sur l'iPhone 15.
- Au niveau 1 du lot A :
  - la feuille donne exactement les mêmes chiffres ;
  - dans les Réglages, le total est de 25 · 28 écrans sur l'iPhone SE, 23 · 27 dans Chrome 375, 18 · 20 sur l'iPhone 15 et 20 · 22 sur Android 360 ;
  - la plus petite marge des Réglages y est de 26 px.
- Le vérificateur d'écran ne relève aucun défaut. Il est passé sur chaque écran, avec le texte prévu, en clair, aux quatre tailles et aux deux endroits.

## 7. La forme en pages reste éteinte, essayée allumée (`34e705f`)

- `QDD_EN_PAGES` vaut toujours faux.
- Le texte prévu est un fichier de test, `tests/navigateur/n6-prevu.ts`. Il fait douze remplacements dans le fichier des mots des Réglages. Il contient :
  - les lignes de la partie 10.1, mot pour mot ;
  - la marque d'un cercle quitté (D-115, point 12) ;
  - les deux lignes d'UX que Juridique confirme, la marque de la carte refusée et la note des départs ;
  - pour « Quitter », la réponse B, la plus longue, puisque le porteur n'a pas encore répondu.
- Les lignes de l'e-mail (partie 10.2) n'y sont pas, car cette voie est éteinte.
- Chaque remplacement est refusé si sa ligne d'origine ne figure plus une seule fois dans le fichier.
- Les tests allument la forme en pages et lisent les onze parties, écran par écran. Ils vérifient :
  - chaque ligne une fois, dans l'ordre, entière ;
  - le titre sur chaque écran ;
  - « n sur total » et les gestes de page ;
  - la marge de 24 px et le vérificateur d'écran sur chaque écran ;
  - la main sur la partie lue, au retour au sommaire.
- Six cas, à 375 × 667 :
  - les Réglages, texte actuel, en clair ;
  - les Réglages, texte prévu, en sombre ;
  - la feuille, texte actuel, en sombre ;
  - la feuille, texte prévu, en clair ;
  - les Réglages et la feuille, texte prévu, avec les lignes du navigateur, comme Chrome.
- Contre-épreuve : si la coupe ignore sa marge de 24 px, les six cas échouent.

## Ce qu'il faudra faire à l'intégration 3

1. Construire le texte de la partie 10.1, puis allumer `QDD_EN_PAGES`.
2. Supprimer `tests/navigateur/n6-prevu.ts` et les trois cas « texte prévu ». Ses remplacements échoueront d'eux-mêmes : c'est voulu.
3. Relever de nouveau l'empreinte de /confidentialite, qui changera avec le texte, et mettre à jour le compte des lignes de N6.
4. Si le porteur retient la réponse A pour « Quitter », les chiffres ci-dessus restent valables : A est plus courte que B.

## Les vérifications, toutes lancées à la fin

| Vérification | Résultat |
|---|---|
| Vérification des types, deux configurations | OK |
| `controle`, lu en entier | OK |
| `build` | 179 sur 179 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur entière, les 25 fichiers, à la suite | 371 sur 371 |
| Socle, avec une base jetable | 791 sur 791 |

- Le test d'entrée irrégulier, signalé à la phase 1, est passé cette fois.
- La base jetable reste lancée pour la phase 4 qui suit. Je l'arrêterai et l'effacerai à la fin de la phase 4.

## Limites

- Tout est mesuré dans Chromium. Rien n'a été vu sur un vrai iPhone ni sur un vrai Android.
- « Chrome 375 » et « Android 360 » sont l'écran de l'application avec les lignes du navigateur, sans la porte web, car celle-ci refuse les remplacements du harnais. La porte web elle-même n'est pas mesurée ici.
- La taille de texte agrandie n'est vérifiée que pour « Pourquoi », comme avant. Avec plus d'écrans, une ligne au moins par écran, aucune coupée.
