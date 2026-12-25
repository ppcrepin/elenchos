# Sources du relevé indépendant — scrutin 6605 (17e législature)

Relevé du 25 décembre 2026, sans lecture de la clé. `S` = dossier de l'open data téléchargé (scratchpad).

Abréviations : « scrutin » = `S/contenu-dl-scrutins/x/json/VTANR5L17V6605.json` ; « dossier » = `S/contenu-dl-dossiers/x/json/dossierParlementaire/DLR5L17N54006.json` ; « amendement » = `json/DLR5L17N54006/PIONANR5L17BTC2755/AMANR5L17PO838901BTC2755P0D1N000071.json` dans `S/contenu-dl-amendements/amendements.zip` (un second fichier, `…B2755P0D1N000071.json`, porte les mêmes valeurs) ; « page scrutin » = https://www.assemblee-nationale.fr/dyn/17/scrutins/6605 ; « page amendement » = https://www.assemblee-nationale.fr/dyn/17/amendements/2755/AN/71.

| Fait | Valeur | Source |
|---|---|---|
| Objet | amendement (n° 71 et un amendement identique, n° 132, de suppression de l'article 6) | scrutin, `titre` et `objet.libelle` ; page scrutin, intitulé ; amendement, `identiques.typePosition` = « Premier » |
| Issue | rejete (15 pour, 42 contre, 5 abstentions) | scrutin, `sort.code` = « rejeté », `syntheseVote.decompte` ; page scrutin, « L'Assemblée nationale n'a pas adopté » ; amendement, `cycleDeVie.sort` = « Rejeté » |
| Date | 2026-05-13 (deuxième séance du mercredi 13 mai 2026) | scrutin, `dateScrutin` ; page scrutin ; amendement, `cycleDeVie.dateSort` = 2026-05-13T22:22:16+02:00 |
| Étape | aucune : amendement rejeté | règle de la feuille appliquée à l'issue ci-dessus |
| Suite | null : le texte n'est ni tombé ni retiré ce jour-là, il a été adopté le jour même | dossier, acte `AN1-DEBATS-DEC` du 2026-05-13, `statutConclusion.libelle` = « adoptée », `voteRefs` = VTANR5L17V6645 |
| Auteur, type | depute | amendement, `signataires.auteur.typeAuteur` = « Député » |
| Auteur, nom | Jean-François Coulomme (PA795136), premier signataire | amendement, `signataires.auteur.acteurRef` et `signataires.libelle` ; page amendement, « Déposé par » |
| Auteur, groupe au dépôt | La France insoumise - Nouveau Front Populaire (PO845413) | amendement, `signataires.auteur.groupePolitiqueRef` ; `S/contenu-dl-amo/x/json/acteur/PA795136.json`, mandat GP PM845480, du 2024-07-19, sans date de fin ; `organe/PO845413.json`, `libelle` |
| Auteur, dépôt | 2026-05-07 | amendement, `cycleDeVie.dateDepot` ; page amendement, « Déposé le jeudi 7 mai 2026 » |
| Commission au fond | commission du développement durable et de l'aménagement du territoire (PO419865) | dossier, acte `AN1-COM-FOND-SAISIE` du 2026-03-27, `organeRef` ; `S/contenu-dl-amo/x/json/organe/PO419865.json`, `libelleEdition` = « de la commission du développement durable et de l'aménagement du territoire » |
| Jean-François Coulomme, vote | pour | scrutin, groupe PO845413, `decompteNominatif.pours`, PA795136 ; page scrutin |
| Jean-François Coulomme, groupe | La France insoumise - Nouveau Front Populaire | acteur PA795136, mandat GP PM845480 (2024-07-19, en cours), organe PO845413 |
| Marie Pochon, vote | pour | scrutin, groupe PO845439, `pours`, PA793664 ; page scrutin |
| Marie Pochon, groupe | Écologiste et Social | acteur PA793664, mandat GP PM846045 (2024-07-19, en cours), organe PO845439 |
| Marie-Noëlle Battistel, vote | contre | scrutin, groupe PO845419, `contres`, PA342415 ; page scrutin |
| Marie-Noëlle Battistel, groupe | Socialistes et apparentés | acteur PA342415, mandat GP PM845801 (2024-07-19, en cours), organe PO845419 |
| Vincent Descoeur, vote | contre | scrutin, groupe PO845425, `contres`, PA330909 ; page scrutin |
| Vincent Descoeur, groupe | Droite Républicaine | acteur PA330909, mandat GP PM874351 (depuis le 2025-10-30, en cours, qualité « Membre apparenté » ; « Membre » du même groupe avant), organe PO845425 |

## Mises au point

Aucune : scrutin, `miseAuPoint` (toutes les rubriques vides) ; page scrutin, rubrique « Mises au point » vide. Aucun des quatre votes n'a été pris par délégation (`parDelegation` = « false »).

## Où en était le texte lui-même

Proposition de loi (dossier DLR5L17N54006, dépôt du 2026-03-27, texte n° 2595 ; texte de la commission n° 2755, celui que vise l'amendement). Le jour du scrutin, le texte était en première lecture à l'Assemblée, première assemblée saisie, procédure accélérée engagée la veille (acte `AN1-PROCACC`, 2026-05-12). Il a été adopté le soir même (scrutin 6645) et transmis au Sénat (acte `SN1-DEPOT`, 2026-05-15). Suite, d'après le dossier : modifié par le Sénat le 2026-07-06 ; commission mixte paritaire, accord le 2026-07-17 ; adoption des conclusions à l'Assemblée le 2026-07-20 (scrutin 8421) et au Sénat le 2026-07-21 ; Conseil constitutionnel, « Conforme », 2026-08-14 ; promulgation le 2026-08-18. Le texte a donc bien poursuivi sa navette, mais l'étape au sens du jeu reste « aucune », puisque l'amendement voté a été rejeté.

## Remarques

- L'auteur du texte (et non de l'amendement) est un autre député (dossier, `initiateur`, PA607090) : il n'est pas l'auteur demandé ici.
- Le groupe de Vincent Descoeur est donné par le libellé de l'organe ; sa qualité d'apparenté n'apparaît pas dans le libellé.
- L'apostrophe de la commission est écrite droite (').
