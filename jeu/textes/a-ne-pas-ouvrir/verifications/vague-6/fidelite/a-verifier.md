# Vérification de fidélité, vague 6 : ce qu'il faut vérifier

*Sixième agent Contenu, 21 décembre 2026, soir. Les fiches sont dans `source/en-attente/` (une par fichier, au format de la source) ; leur forme lisible est à côté : `fiches-en-attente.md`. Aucune n'est dans le lot scellé (`lot-test.json`) : chacune y entrera par allongement quand toutes ses vérifications seront passées. Méthode : celle des rapports n° 1 à 4 (`../../fidelite/`) ; ne jamais ouvrir `docs/essai/a-ne-pas-ouvrir*/`.*

## Portée, par ordre d'urgence

| Fiche | À vérifier | Pourquoi | Peut entrer au lot dès |
|---|---|---|---|
| T24 (scrutin 5384) | **r2 seule** : Nicolas Tryzna, paragraphe [4016298] du compte rendu CRSANR5L17S2026O1N148 | raison neuve, écrite par Contenu à la vague 4 (A.7 point 6 après le passage de r4 à « État ») ; le reste de la fiche est vérifié (fidélité n° 4, annotation n° 5 sans écart) | ce retour (jour 17 du calendrier) |
| T27 (scrutin 4746) | **toute la fiche** : titre, trois lignes (texte de la commission n° 2199), auteur et dépôt, vote, commission, les quatre raisons ; **r2 est neuve** (Hanane Mansouri, [3969974], remplace Caroline Yadan) ; sort final au Sénat | jamais vérifiée ; r2 remplacée le 21 décembre 2026 (côté non retrouvé à l'annotation n° 5) | ce retour et l'annotation de la vague 6 |
| T25 (scrutin 6900) | **r3** (réécrite, même oratrice, même extrait [4100361]) et **r4** (neuve : Stéphane Viry, [4100372], remplace Nicolas Turquois) ; **et le titre** (doute ci-dessous) | côtés de r3 et r4 non retrouvés à l'annotation n° 5 | ce retour et l'annotation de la vague 6 ; jour 33 ou après (C21) |
| T19 (scrutin 10429) | **lignes 1 et 2** (réécrites ; note « Tension (vague 5) ») | deux lectures à l'aveugle sur trois lisaient « solidarité ou responsabilité » ; le résumé ne portait aucun indice de l'axe du débat (égalité ou mérite) | ce retour et l'annotation de la vague 6 ; jour 29 ou après (C21) |

T15 (scrutin 3061) n'a rien à revérifier : elle est dans `fiches-en-attente.md` pour mémoire (jour 29 ou après, C21).

## Points précis

1. **T24 r2** : « si certains médias existent encore, c'est parce que leurs actionnaires ont accepté d'y remettre des fonds » ; la raison va-t-elle plus loin que l'orateur ?
2. **T25 r3** : la raison retourne l'extrait sur le vote servi (« Supprimer cette règle, ce serait traiter une rupture choisie librement exactement comme un licenciement subi ») ; l'extrait dit « ne peut être traitée exactement comme un licenciement subi ». Fidèle ?
3. **T25 r4** : « une négociation paritaire » rendue par « une négociation du patronat et des syndicats » ; « leur travail peut être balayé d'un revers de main par le législateur » rendu par « la supprimer balaierait leur travail ». L'orateur parle du vote sur le texte (« Voter contre ») : l'amendement supprime l'article unique, donc tout le texte. Fidèle ?
4. **T25, titre** (doute, pas une demande) : « Supprimer le chômage raccourci après rupture conventionnelle » (repris de la fidélité n° 4) peut se lire comme une mesure qui raccourcit le chômage. Le lecteur de l'annotation n° 5 a lu le texte juste, mais r3 et r4 du côté de l'article. Une meilleure forme de 60 signes au plus, si vous en voyez une.
5. **T27 r2** : « le problème, c'est la machine administrative, trop lente, trop complexe, trop fragile. Or votre texte ne règle absolument pas ce problème-là. Pire encore, il le contourne » rendu par « Le problème est une administration trop lente : ce texte ne la répare pas, il la contourne ». Fidèle ? Raison pratique (l'efficacité), sans valeur ?
6. **T27, sort final** : texte au Sénat depuis le 12 décembre 2025 (n° 218), rien depuis au 21 décembre 2026. Si le Sénat supprimait l'article 1er et que la loi devenait définitive, « Texte rejeté. » tromperait (D-073 point 7).
7. **T19, ligne 1** : « L'épargne salariale existe surtout dans les entreprises d'au moins 50 salariés. » Sources dans le débat : Romain Eskenazi [4259395] (« elle n'est obligatoire que pour les entreprises d'au moins cinquante salariés »), Océane Godard [4259602], Valérie Létard [4258931] (côté favorable : « si l'on peut regretter que tous les travailleurs ne disposent pas d'une épargne salariale »). « surtout » est-il juste (l'intéressement peut exister dans une petite entreprise) ? Le fait oriente-t-il le joueur ?
8. **T19, ligne 2** : « Bloquée cinq ans, elle pourrait pendant un an être retirée une fois, jusqu'à 7 500 euros. » « placées sur un plan » (précision de la fidélité n° 3) s'efface : l'épargne salariale est placée par définition. Juste ?

## Ce qui est déjà vérifié par programme (`outils/corriger.py`, 21 décembre 2026)

Pour T25 r4 et T27 r2 : extraits recopiés du compte rendu, orateur du paragraphe, vote personnel dans le sens de la raison, groupe au jour de la séance. Longueurs : raisons de 91 à 109 signes, lignes de 79 et 89 signes.
