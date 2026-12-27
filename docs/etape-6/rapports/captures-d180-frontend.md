<!-- Rapport de Front-end, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les captures avec les nouveaux mots : le rapport de Front-end

## En bref
- Seule la capture 1 change, comme prévu. Deux choses y changent : la ligne forte de la légende, et l'étiquette au-dessus du texte.
- La capture 3 ne change pas, à l'octet près. Elle montre la première carte retournée, et non l'étape « Et en vrai ? » ni la ligne datée de 18h, qui viennent plus loin dans la révélation. Il n'y a donc pas lieu de la refaire.
- Les captures 2 et 4 sont identiques à l'octet près.
- Le test des légendes réussit ses 5 cas sur 5 dans l'arbre d'essai. Le format est bon. L'outil ne signale aucun débordement.
- **À savoir, hors brief** : sur la branche de travail du dépôt, ce même test échoue aujourd'hui (détails en partie 3).

## 1. La commande
Lancée dans `(scratchpad) orch-wt-d180/jeu` (branche `essai-d180`, tête `7679f9bc`) :
```
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/captures-app-store.ts (scratchpad) frontend-captures-d180/captures --textes docs/etape-6/sortie/captures-textes.json
```
- C'est la forme du 26 décembre : le dossier de sortie, plus `--textes`.
- Je n'ai pas passé `--options`. Ce dossier est à part et ne touche pas aux quatre captures.
- Le fichier des textes est le même dans le dépôt et dans l'arbre d'essai (empreinte `5a11f2f94fafcfee`).
- La série prend 10 secondes.
- Le fichier `ecrans/origine-des-textes.txt` est identique à celui du dépôt.

## 2. Ce qui change, image par image
Empreintes SHA-256 (16 premiers caractères), du dépôt (26 décembre) puis de la nouvelle série :

| Image | Avant | Après | Pixels changés |
|---|---|---|---|
| `1-question-du-jour.png` | `a708cffd33286f62` | `d106269b3fe24b6d` | 72 096 sur 3 606 840 (2,0 %) |
| `2-deviner.png` | `ec022aa074d6b2f3` | `ec022aa074d6b2f3` | 0 |
| `3-revelation-18h.png` | `48c12cd853806199` | `48c12cd853806199` | 0 |
| `4-titres-du-dimanche.png` | `4a7da8b2483a658d` | `4a7da8b2483a658d` | 0 |
| `ecrans/ecran-1-question-du-jour.png` | `a7631a97f0a6a980` | `a4a20b7733673c53` | 10 893 sur 2 742 336 |
| `ecrans/ecran-2-deviner.png` | `ba21767784c8fc2b` | identique | 0 |
| `ecrans/ecran-3-revelation-18h.png` | `be156b7ce06c074c` | identique | 0 |
| `ecrans/ecran-4-titres-du-dimanche.png` | `e32dcef617d7643c` | identique | 0 |

**Capture 1.** Zone englobante, en pixels inclus : x 164 à 1125, y 174 à 1352. Elle se compose de deux bandes séparées :
- **y 174 à 390**, x 164 à 1125, 60 175 pixels. C'est la ligne forte de la légende. Elle passe de « Chaque jour, un vrai texte de l'Assemblée. » à « Chaque jour, une vraie proposition politique. ». Elle reste sur deux lignes, coupée après « vraie ». La petite ligne « Tu donnes ton avis. » ne bouge pas.
- **y 1317 à 1352**, x 193 à 1075, 11 911 pixels. C'est l'étiquette de la carte. Elle passe de « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE · AUTEUR MASQUÉ » à « UNE VRAIE PROPOSITION · AUTEUR MASQUÉ ». Elle est plus courte, sur une seule ligne, et rien autour ne bouge.

Sur l'écran brut, seule l'étiquette change : x 132 à 1087, y 683 à 720.

**Capture 3.** Elle s'arrête sur la première des six étapes de la révélation, l'attribution de la première carte. « Et en vrai ? » et la ligne datée « …, à l'Assemblée nationale. » sont sur l'étape du vote, plus loin. Elles ne sont donc dans aucune capture. D-180 point 6 (« la capture 3 aussi si elle montre le titre de 18h ») ne s'applique pas.

**Captures 2 et 4.** Aucune ne contient de mot touché par D-180.

## 3. Le test des légendes
- **Dans l'arbre d'essai**, avec `ELENCHOS_CAPTURES` pointé sur le nouveau dossier : 5 réussis, 0 échec. La légende attendue de la capture 1 est celle de la fiche de l'arbre : « Chaque jour, une vraie proposition politique. » / « Tu donnes ton avis. ». La légende lue dans `legendes-app-store.ts` (ligne 42) est la même. Les noms des fichiers, le format et l'origine passent.
- **Sur la branche de travail du dépôt** (`5436d822`), sans `ELENCHOS_CAPTURES` : 4 réussis, 1 échec, le cas 2.
  - La fiche du dépôt porte déjà la nouvelle ligne forte, ligne 127 (commit `0a96c2cb`, 27 décembre).
  - `jeu/outils/legendes-app-store.ts` du dépôt garde l'ancienne, ligne 42 : « Chaque jour, un vrai texte de l'Assemblée. ».
  - Conséquence : tant que la branche n'est pas fusionnée, l'outil du dépôt refuserait de composer les légendes, puisqu'il exige que les deux concordent. Il faut fusionner la branche, ou remettre l'ancienne ligne dans la fiche, avant de relancer l'outil depuis le dépôt.
  - Ce test ne fait que lire. Je n'ai rien écrit dans le dépôt, et `git status` y reste vide.

## 4. Format et débordement
- Les quatre captures font 1290 × 2796. Elles sont en 8 bits, en RVB (type de couleur 2, PIL `RGB`), sans bloc `tRNS` ni couche alpha. C'est vérifié dans l'en-tête des fichiers et avec PIL.
- Les écrans bruts gardent 1242 × 2208.
- L'outil n'a rien signalé : pas de ligne « à voir », pas d'arrêt pour débordement. Il n'est donc pas revenu à l'ancien format : chacune des quatre a affiché « écran pris », puis « légendée ».

## 5. Ce que montre la nouvelle capture 1
- En haut, la légende : « Chaque jour, une vraie proposition politique. », puis « Tu donnes ton avis. ».
- Dessous, l'écran du texte, inchangé à part l'étiquette :
  - « Aujourd'hui · jeudi » et la frise (Deviner coché, Répondre en cours, 18h à venir) ;
  - la carte avec l'étiquette « UNE VRAIE PROPOSITION · AUTEUR MASQUÉ », le titre de `captures-textes.json` (« Parkings gratuits dans les hôpitaux publics »), ses trois lignes et la mention de l'IA ;
  - « Donner mon avis » en bas.
- L'étiquette, plus courte, laisse plus de blanc à droite sur sa ligne. La carte garde sa place et sa hauteur.

## Fichiers
- Les nouvelles captures :
  - `(scratchpad) frontend-captures-d180/captures/1-question-du-jour.png`
  - `(scratchpad) frontend-captures-d180/captures/2-deviner.png`
  - `(scratchpad) frontend-captures-d180/captures/3-revelation-18h.png`
  - `(scratchpad) frontend-captures-d180/captures/4-titres-du-dimanche.png`
  - les écrans bruts et l'origine : `(scratchpad) frontend-captures-d180/captures/ecrans/`
- La sortie de l'outil : `(scratchpad) frontend-captures-d180/sortie-outil.txt`
- La sortie du test : `(scratchpad) frontend-captures-d180/test-legendes.txt`
- Les comparaisons avant et après :
  - `(scratchpad) frontend-captures-d180/comparaison/capture-1-avant-apres-reduite.png`
  - `(scratchpad) frontend-captures-d180/comparaison/capture-1-legende-avant-apres.png`
  - `(scratchpad) frontend-captures-d180/comparaison/capture-1-etiquette-avant-apres.png`
- Le calcul des différences : `(scratchpad) frontend-captures-d180/diff.py`

## Décisions touchées
Aucune. Ce rapport constate. Il répond seulement à la condition de D-180 point 6 sur la capture 3 : elle ne montre pas le titre de 18h.

## Limites
- Les captures sont faites sur l'arbre d'essai `7679f9bc`, pas sur la version qui partira. Si le code change encore avant l'envoi, la série se refait. Elle prend 10 secondes.
- Je suis seul à avoir regardé les images. La relecture de la Direction artistique avant le « Je suis prêt. » du porteur reste due (D-180 point 5).
- Que les captures 2, 3 et 4 soient identiques prouve qu'elles ne montrent aucun mot changé. Cela ne vérifie pas l'étape « Et en vrai ? » ni la ligne datée à l'écran. Leur vue sur le plus petit écran (D-180 point 5) et la mesure de l'accueil en 375 × 667 ne sont pas faites ici.
- La série n'a été prise qu'au format retenu, 414 × 736 en 3×. Je n'ai pas lancé `--options`.
- J'ai lancé une fois le test, en lecture seule, dans `jeu`, pour comparer avec la branche de travail. Rien n'y a été écrit.
