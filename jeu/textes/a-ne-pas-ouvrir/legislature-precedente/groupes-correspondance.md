# Table de correspondance des groupes : 16e législature (2022-2024) vers 17e

*Contenu, 1er janvier 2027. D-044 point 3 (égalité entre groupes), D-197 point 2 (la mesure se fait avec cette table). Tirée de l'AMO historique de l'open data (copie du 26 décembre 2026) par `legislature-precedente/outils/table_groupes.py` ; données : `groupes-correspondance.json`.*

## La règle proposée

- **À l'écran**, le groupe s'écrit en entier, sous le nom qu'il portait à la date du vote (du dépôt pour l'auteur) : c'est le `libelle` de l'organe de la 16e ce jour-là (condition 2 de Juridique, partie 2 ; D-196 point 10). C15 le vérifie déjà (fidélité : l'organe dont l'élu était membre le jour de la séance).
- **Pour compter l'égalité entre groupes** (C22), une raison ou un auteur d'un groupe de la 16e compte pour son équivalent de la 17e, colonne de droite. La correspondance se fait par groupe, jamais par personne : un député de la 16e passé depuis dans un autre groupe compte pour l'équivalent du groupe où il a parlé (même logique que FORMAT.md, partie 4, pour un député qui a quitté son groupe).
- **Les non-inscrits** restent hors du compte, au plus un par texte (D-044 point 3).

## La table

| Groupe de la 16e (nom à écrire, période) | Sigle | Équivalent en 17e | Élus réélus en 2024 : dans l'équivalent / ailleurs |
|---|---|---|---|
| Renaissance (2022-06-28 au 2024-06-09) | RE | Ensemble pour la République | 99 sur 104 / HOR 2, DEM 1, NI 1, SOC 1 |
| Rassemblement National (2022-06-28 au 2024-06-09) | RN | Rassemblement National | 79 sur 80 / NI 1 |
| La France insoumise - Nouvelle Union Populaire écologique et sociale (2022-06-28 au 2024-06-09) | LFI-NUPES | La France insoumise - Nouveau Front Populaire | 56 sur 61 / ECOS 5 |
| Les Républicains (2022-06-28 au 2024-06-09) | LR | Droite Républicaine | 41 sur 46 / AD 2, NI 2, LIOT 1 |
| Démocrate (MoDem et Indépendants) (2022-06-28 au 2024-06-09) | DEM | Les Démocrates | 39 sur 39 / aucun |
| Socialistes et apparentés (membre de l’intergroupe NUPES) (2022-06-28 au 2023-10-18) | SOC | Socialistes et apparentés | 0 sur 0 / aucun |
| Horizons et apparentés (2022-06-28 au 2024-06-09) | HOR | Horizons & Indépendants | 25 sur 25 / aucun |
| Socialistes et apparentés (2023-10-19 au 2024-06-09) | SOC-A | Socialistes et apparentés | 27 sur 27 / aucun |
| Gauche démocrate et républicaine - NUPES (2022-06-28 au 2024-06-09) | GDR-NUPES | Gauche Démocrate et Républicaine | 15 sur 16 / SOC 1 |
| Libertés, Indépendants, Outre-mer et Territoires (2022-06-28 au 2024-06-09) | LIOT | Libertés, Indépendants, Outre-mer et Territoires | 14 sur 14 / aucun |
| Écologiste - NUPES (2022-06-28 au 2024-06-09) | ECOLO | Écologiste et Social | 19 sur 20 / LFI-NFP 1 |
| Non inscrit (2022-06-22 au 2024-06-09) | NI | Non inscrit (hors du compte) | 1 sur 2 / LIOT 1 |

Lecture de la dernière colonne : des élus dont c'était le dernier groupe de la 16e et qui ont été réélus en 2024, combien ont rejoint d'abord le groupe équivalent de la 17e (non-inscrits de quelques jours, avant la formation des groupes, non comptés). Le premier groupe socialiste de la 16e n'a aucun « dernier membre » : ses membres sont tous passés au second le 19 octobre 2023, qui lui succède sans interruption.

## Les cas à connaître

1. **Les socialistes de la 16e ont deux organes** : « Socialistes et apparentés (membre de l'intergroupe NUPES) » jusqu'au 18 octobre 2023, « Socialistes et apparentés » ensuite. Selon la date du vote, l'un ou l'autre s'écrit à l'écran ; les deux comptent pour le même groupe de la 17e. **Écart avec FORMAT.md, partie 4** (« un groupe qui a seulement changé de nom s'écrit sous son nom actuel ») : cette règle a été écrite pour la 17e ; pour la 16e, D-197 et Juridique demandent le nom à la date du vote. C'est la table qui évite que C22 compte deux groupes. À faire confirmer par Back-end et Cohérence.
2. **Les Républicains (16e) vers Droite Républicaine** : le groupe a continué sous ce nom ; les élus partis en 2024 avec le groupe qui est devenu l'UDR sont peu nombreux (2 sur 46). **L'UDR n'a aucun équivalent en 16e** : elle ne reçoit aucune raison de ces textes. Conséquence : chaque texte de la 16e rend sa part plus difficile à tenir dans C22 (elle était à 11 raisons sur 136 au lot, pour une part égale de 12,4).
3. **Renaissance vers Ensemble pour la République** : même groupe, renommé à la législature suivante (99 sur 104 réélus).
4. **La France insoumise - NUPES vers La France insoumise - NFP** : 56 sur 61 ; cinq élus sont passés au groupe écologiste en 2024. Par groupe, pas par personne : une raison de l'un d'eux en 2023 compte pour LFI-NFP.
5. **Les noms à la date sont longs** (jusqu'à 68 signes : « La France insoumise - Nouvelle Union Populaire écologique et sociale »). Ils tiennent dans le libellé de l'auteur (320 signes, C5) ; leur place à l'écran est à voir par UX.

## Ce que la table demande ailleurs (signalé, pas fait ici)

- **Back-end** : C22 ne compte aujourd'hui que la législature qui fournit le plus de raisons (FORMAT.md, partie 10, lecture de Back-end) ; avec D-197, les raisons de la 16e comptent via cette table. La copie des organes (`--organes`, `outils/organes.py`) doit porter les groupes de la 16e employés dans le lot, et la correspondance.
- **Back-end** : C27 (âge du vote) refuse aujourd'hui un vote antérieur au 18 juillet 2024 (D-080 point 2), que D-197 point 2 modifie pour ces textes.
- **UX** : le mot « député » daté (condition 2 de Juridique).
