# Écarts de la vague 4, tranchés (21 décembre 2026, cinquième agent Contenu)

Sources : `annotation/comparaison.txt` (3 écarts), `annotation/doutes.md`, `releve/comparaison.txt` (3 écarts). Règle de lecture : `docs/essai/simulation-2.md`, annexe A, A.7 points 6 et 10, et la pratique des passes précédentes (la lecture de l'annotateur est retenue, puis A.7 point 6 : une inattendue de chaque côté, ou aucune).

## Annotation

| Écart | Décision | Pourquoi |
|---|---|---|
| T19, tension lue SR au lieu de EM | **Gardée EM, fiche marquée fragile ; troisième lecture demandée (vague 5, texte seul)** | Deux lectures du texte, deux réponses, toutes deux hésitantes (EM « sans conviction » à la première, SR « aucune ne s'impose » à la vague 4). Les raisons ont été lues en EM sans écart (r1 à r4, puis r3 réécrite). En SR, le côté « contre » n'a pas d'attendue dans le débat (le « privilège » des cadres est un argument d'égalité). Même traitement que T13 à la vague 3. T19 est en réserve (jour 29 ou après) : si la troisième lecture n'est pas EM, la fiche est réécrite ou sort avant d'être promue. |
| T25 r4, valeur lue « aucune » au lieu de 0 | **Appliqué : r4 devient inattendue pratique (`aucun`)** | Côté retrouvé ; lecture de l'annotateur retenue. Le côté « pour » garde son inattendue pratique (r2) : A.7 point 6 tenu sans autre changement. Le texte de r4 est en même temps retouché mot pour mot selon la fidélité n° 4 (« freiner cette dépense »), ce qui renforce la lecture « coût ». Repasse la vague 5. |
| T24 r4, valeur lue 0 (État) au lieu de « aucune » | **Appliqué : r4 devient attendue « État » ; r2 devient attendue « privé »** | Côté retrouvé ; lecture de l'annotateur retenue. La fidélité n° 4 demandait aussi de changer d'oratrice (Nicole Sanquer, option recommandée, raison et extrait repris du rapport) : la nouvelle r4 a le même sens que l'ancienne, elle est étiquetée comme l'annotateur a lu l'ancienne. Le côté « contre » n'a alors plus d'inattendue : A.7 point 6 retire celle du côté « pour » (r2, « usine à gaz »), remplacée par une attendue « privé » du même orateur, Nicolas Tryzna (paragraphe 4016298, même séance, vote « pour » vérifié par programme). **Cette r2 est neuve : elle n'a pas encore eu de vérification de fidélité.** |

Les trois fiches repassent l'annotation à l'aveugle : `../vague-5/annotation/`.

## Relevé des votes

Les trois écarts portent sur la seule majuscule initiale de la commission (« Commission des affaires sociales » chez le releveur, « commission des affaires sociales » dans la fiche) ; le reste du libellé est identique, caractère pour caractère (vérifié par programme).

- **La fiche est juste** : elle porte le libellé d'édition de l'organe, sans « de la » (arbitrage de l'équipe, point d ; `outils/commissions.py`). Preuve, copie AMO du 20 décembre 2026 : PO419604 `libelle` « Commission des affaires culturelles et de l'éducation », `libelleEdition` « de la commission des affaires culturelles et de l'éducation » ; de même PO884839 (commission spéciale) et PO420120 (affaires sociales). Le serveur refuse un libellé qui ne commence pas par « commission » (`controles-textes.ts`, C15, « commission mal écrite »), et la phrase « Proposé par la {libelle}. » demande la minuscule.
- **La clé de comparaison est alignée** : `outils/comparer.py` compare désormais la commission sans sa majuscule initiale (et l'apostrophe courbe ramenée à la droite, cas de la vague 3). Relancé sur ce relevé : 3 éléments comparés, 0 écart. Tout autre écart de commission reste relevé.
