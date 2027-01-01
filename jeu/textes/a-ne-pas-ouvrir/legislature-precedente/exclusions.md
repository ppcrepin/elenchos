# Législature précédente (16e, 2022-2024) : ce que le crible et la lecture excluent

*Contenu, 1er janvier 2027. Dossier caché (D-070). Sources : D-197 point 2 ; Juridique, `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, partie 2 ; Game design, `docs/etape-6/rapports/avis-2022-2024-essais-game-design.md` et D-196 point 10 ; règles du lot (D-073, D-196).*

## 1. Exclus par le crible (`outils/stock_lp.py`, automatique)

| Motif | Ce qui est exclu | D'où vient la règle |
|---|---|---|
| Essais d'octobre | Tout le dossier des scrutins de la 16e des deux essais : 707, 840, 1462, 2484, 2758, 3115, 3334, 3370, 3449, 3514 (fiches) et 3456 (cité) ; les dossiers nés en 16e des textes des essais votés en 17e : DLR5L16N49176, DLR5L16N49868 | Game design (D-196 point 10 : aucun dossier déjà servi aux essais) ; numéros relevés dans `verifications/recoupement/resultat-17-2026-12-26.md`, point 3, et résultats n° 10 et 17 (aucun fichier des essais ouvert par Contenu) |
| Textes d'épreuve lus par le porteur | Tout le dossier des scrutins de la 16e de `docs/etape-6/tensions.md` : 2556 et 2557 (SR1), 2755 (SR2, DLR5L16N48484), 3101 (EP2), 1501 (SO1, DLR5L16N47443) | Même règle que `outils/stock.py` pour la 17e |
| Sujets et mesures déjà écartés en 17e | Le sujet codé de `outils/stock.py`, la mesure du texte de la vidéo (condition 6 de Juridique) et celle du dossier qu'un document lu par le porteur décrit avec son issue : mots codés dans `MOTS_EXCLUS`, sans commentaire | A.5 (même mesure, même votée dans un autre dossier) |
| Budgets | Lois de finances, de financement de la sécurité sociale (dont la réforme des retraites de 2023), finances rectificatives, programmation des finances publiques, règlement du budget | Presque toutes adoptées par l'article 49.3 : le texte final n'est pas celui des votes (D-073 points 5 et 7) |
| Procédure | Motions de censure, motions de rejet non adoptées, votes de procédure | Comme en 17e |
| Orateurs | Un orateur déjà à trois raisons dans le lot n'est pas compté ; un orateur de `candidats-prudence.txt` n'est pas compté | D-073 point 8 (par personne, toutes législatures) ; Juridique, condition 3 |

## 2. Exclus à la lecture (Contenu, vote par vote)

- **Sort final** (Juridique, condition 1) : `outils/sort_lp.py` aide, la fiche tranche avec ses sources.
  - Un amendement ou un article d'une lecture que l'Assemblée n'a pas finie (la dissolution du 9 juin 2024 l'a arrêtée) : écarté.
  - Une proposition de loi de député non adoptée par l'Assemblée avant la fin de la législature : caduque (de mémoire, à confirmer dossier par dossier) ; seul un vote qui la rejette, ou un vote d'ensemble, peut rester, avec une ligne du vote qui dit vrai.
  - Commission mixte paritaire qui a retiré ou réécrit la mesure, décision du Conseil constitutionnel qui l'a censurée, loi promulguée puis modifiée ou abrogée depuis : écarté si « Texte adopté. » ou « Texte rejeté. » tromperait (D-073 point 7).
- **Auteur** : aucun candidat déclaré auteur du texte ou de l'amendement ; pour un projet du Gouvernement, aucun texte connu comme la mesure d'un candidat (Juridique, partie 1 condition 3, et partie 2 condition 3).
- **Issue connue du grand public** (Game design) : liste de travail dans `issue-connue.md`, à compléter à la lecture du stock ; dans le doute, écarté.
- **Même mesure** qu'un texte des essais, même votée dans un autre dossier (A.5) : c'est le recoupement, fait par un autre agent ; Contenu ne l'établit pas seul.
- **Même mesure qu'un texte du lot actuel** (un débat de 2023 repris en 2025) : noté à la lecture ; au plus trois textes par dossier (D-196 point 3) et jamais deux fois la même mesure.

## 3. Ce qui ne change pas

Toutes les règles du lot valent pour ces textes : quatre raisons de quatre groupes, en nom propre, dans la même séance et la même discussion (D-181 point 2) ; une raison de droit jamais attendue (D-073 point 4) ; les formes (C21) ; les issues sur chaque fenêtre (D-028) ; la vérification de l'ordre (D-171) ; les quatre vérifications sur le modèle de relecture (D-071) ; au plus un texte sur trois de cette source sur quatre semaines, cible souple (D-196 point 10).
