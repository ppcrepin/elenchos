# Sources et preuves — relevé r2

## Fichiers utilisés (open data, téléchargés le 2026-12-22)
- Scrutins : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip (fichiers `VTANR5L17V<num>.json`)
- Dossiers législatifs : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip
- Acteurs, mandats, organes (historique) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip
- Amendements (un JSON par amendement) : https://www.assemblee-nationale.fr/dyn/opendata/<uid>.json
- Pages : https://www.assemblee-nationale.fr/dyn/17/scrutins/<num> ; dossier et comptes rendus cités plus bas.

## Méthode
- Objet, issue, date : champs `titre`, `sort.code`, `dateScrutin` du fichier du scrutin.
- Vote d'un orateur : sa présence dans `ventilationVotes` (pours / contres) du scrutin. Aucun orateur nommé n'apparaît dans les mises au point (`miseAuPoint`) ; aucun n'a voté par délégation.
- Groupe d'un orateur : mandat de type GP couvrant la date de la séance (fichier acteur), identique à l'organe sous lequel son vote est rangé dans le scrutin.
- Auteur d'un amendement : `signataires.auteur.acteurRef` (premier signataire) ; groupe : `groupePolitiqueRef`, recoupé avec le mandat GP à la date du dépôt ; dépôt : `cycleDeVie.dateDepot`.
- Commission : organe de l'acte `AN1-COM-FOND` du dossier, champ `libelleEdition` sans « de la ».
- Étape : règle de la feuille, d'après les actes du dossier.

## Par scrutin

### 6201 — 2026-04-15
- Amendement n° 44 (suppression de l'article 2), identiques ; rejeté (48 pour, 67 contre). Dossier DLR5L17N53284.
- Amendement : AMANR5L17PO838901BTC2468P0D1N000044 ; premier signataire PA794130, groupe PO845413, dépôt 2026-04-09, sort « Rejeté ».
- Commission au fond : PO59051, libelleEdition « de la commission des lois ».
- Étape : amendement rejeté, donc « aucune ». Le texte, lui : adopté à l'AN le 2026-05-05, Sénat (modifié le 2026-05-20), CMP, adoption AN 2026-06-16, promulgué le 2026-07-27.
- Orateurs : PA795528 contre (PO845407) ; PA794502 contre (PO845401) ; PA720838 pour (PO845514) ; PA342384 pour (PO845413).

### 3685 — 2025-11-12
- Amendement de suppression n° 706 à l'article 44, identiques ; adopté (308 pour, 99 contre). Le scrutin ne porte pas de dossierRef ; dossier retrouvé par le titre : DLR5L17N52922 (PLFSS 2026).
- Amendement : AMANR5L17PO838901B1907P0D1N000706 ; premier signataire PA841717, groupe PO845419, dépôt 2025-10-30, sort « Adopté ».
- Commission au fond : PO420120, « de la commission des affaires sociales ».
- Étape : « navette ». Le dossier ne porte aucune décision de l'AN en première lecture ; le texte est déposé au Sénat le 2025-11-13 (n° 122), modifié par le Sénat le 2025-11-26, puis CMP, nouvelle lecture, lecture définitive le 2025-12-16, promulgation le 2025-12-30. Réserve : l'open data ne dit pas si le texte transmis au Sénat sans vote d'ensemble reprenait les amendements votés ; je n'ai pas consulté le Sénat (hors sources autorisées).
- Mise au point : PA722102 (contre), qui n'est pas un orateur nommé.
- Orateurs : PA719930 pour (PO845419) ; PA719372 contre (PO845407, mandat du 2025-01-25 au 2026-12-09) ; PA794058 pour (PO845425) ; PA331582 contre (PO845454, mandat clos le 2026-11-30, donc en cours le jour du vote).

### 4789 — 2025-12-16
- Amendement n° 38 (suppression de l'article 34), identiques ; rejeté (49 pour, 115 contre). Pas de dossierRef ; dossier DLR5L17N52100 (projet de loi d'abord déposé au Sénat).
- Amendement : AMANR5L17PO838901BTC2233P0D1N000038 ; premier signataire PA840665, groupe PO845419, dépôt 2025-12-11, sort « Rejeté ».
- Commission au fond à l'AN : PO419604, « de la commission des affaires culturelles et de l'éducation ».
- Étape : rejeté, donc « aucune ». Le texte : adopté par le Sénat le 2025-06-24, modifié par l'AN le 2026-01-13, CMP, promulgué le 2026-03-20.
- Orateurs : PA794030 contre (PO845401) ; PA842187 pour (PO845413) ; PA795868 pour (PO845514) ; PA721426 contre (PO845407).

### 10316 — 2026-12-03
- Amendement n° 7 (suppression de l'article premier), identiques n° 19 et 88 ; rejeté (28 pour, 64 contre). Dossier DLR5L17N55141.
- Amendement : AMANR5L17PO838901BTC3533P0D1N000007 ; premier signataire PA722390, groupe PO845425, dépôt 2026-11-28, sort « Rejeté ». La page du scrutin affiche « Voir l'amendement n°7 (Adopté) », ce qui contredit le scrutin, le compte rendu et le JSON de l'amendement : je retiens « rejeté ».
- Commission au fond : PO419865, « de la commission du développement durable et de l'aménagement du territoire ».
- Suite : « texte_retire ». Écart de date à connaître : l'open data (acte AN1-RTRINI) et la page du dossier (https://www.assemblee-nationale.fr/dyn/17/dossiers/proteger_foret_encadrant_coupes_rases_17e) datent le retrait du vendredi 4 décembre 2026. Mais le compte rendu de la troisième séance du jeudi 3 décembre 2026 (https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/CRSANR5L17S2027O1N088) montre que l'auteur retire son texte en séance et que le président en prend acte (article 84, alinéa 2), juste avant une suspension à 23h40. Le vote a eu lieu à la deuxième séance du même jour (https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/CRSANR5L17S2027O1N087), peu avant 20 heures. Je retiens le compte rendu : retrait le jour même.
- Étape : rejeté, donc « aucune ». Le texte : jamais transmis au Sénat.
- Orateurs : PA643192 contre (PO845419) ; PA642725 pour (PO845425) ; PA840773 pour (PO872880) ; PA719632 contre (PO845407).

### 5830 — 2026-03-26
- Amendement n° 13 à l'article 1er bis ; adopté (80 pour, 29 contre). Dossier DLR5L17N51330.
- Amendement : AMANR5L17PO838901BTC0991P0D1N000013 ; seul signataire PA719558, groupe PO845454, dépôt 2025-03-03 (publication 2026-03-26), sort « Adopté ».
- Commission au fond : PO419604, « de la commission des affaires culturelles et de l'éducation ».
- Étape : « navette ». Le texte est adopté par l'AN le même jour (scrutin 5831) et déposé au Sénat le 2026-03-26 ; ensuite modifié par le Sénat, CMP, promulgué le 2026-11-26.
- Orateurs : PA793744 contre (PO845413) ; PA719558 pour (PO845454) ; PA794562 pour (PO845401) ; PA736201 contre (PO845439).

### 8797 — 2026-10-15
- Amendement n° I-2517 après l'article 3 ; rejeté (40 pour, 77 contre). Dossier DLR5L17N54629.
- Amendement : AMANR5L17PO838901B3210P1D1N002517 ; premier signataire PA721202, groupe PO845413, dépôt 2026-10-09, sort « Rejeté ».
- Commission au fond : PO59048, « de la commission des finances ».
- Étape : rejeté, donc « aucune ». Le texte : rejeté par l'AN le 2026-11-04, transmis au Sénat (dépôt 2026-11-19), modifié le 2026-12-09, CMP, nouvelle lecture en cours.
- Mises au point : PA794838 et PA841431, qui ne sont pas des orateurs nommés.
- Orateurs : PA719472 contre (PO845407) ; PA346782 contre (PO845425) ; PA841531 pour (PO845413, mandat depuis le 2026-04-09) ; PA841223 pour (PO845439).

### 8610 — 2026-10-08
- Proposition de résolution (article 34-1), vote sur l'ensemble ; rejetée (151 pour, 187 contre). Dossier DLR5L17N54841, lecture unique.
- Auteur du texte : document PNREANR5L17B3115, un seul auteur, PA794590, groupe PO845401 au dépôt, dépôt 2026-09-07.
- Commission : aucune saisine au fond dans le dossier (dépôt puis séance) ; j'ai mis la valeur null.
- Étape : résolution, donc « aucune ». Suite : null (texte rejeté, ni tombé ni retiré).
- Orateurs : PA794590 pour (PO845401) ; PA841359 contre (PO845485) ; PA842125 contre (PO845470) ; PA841769 pour (PO872880).

### 8517 — 2026-10-05
- Amendement n° 418 (suppression de l'article 16) et identique ; rejeté (29 pour, 84 contre). Dossier DLR5L17N54776.
- Amendement : AMANR5L17PO838901BTC3190P0D1N000418 ; premier signataire PA842187, groupe PO845413, dépôt 2026-09-28, sort « Rejeté ».
- Commission au fond : PO884839, commission spéciale, libelleEdition entier repris.
- Étape : rejeté, donc « aucune ». Le texte : adopté par l'AN le 2026-10-13, déposé au Sénat le même jour (n° 45).
- Mises au point : PA267285, PA721410, PA793342, qui ne sont pas des orateurs nommés.
- Orateurs : PA608264 contre (PO845419) ; PA793796 contre (PO845485) ; PA721896 pour (PO845514) ; PA610968 pour (PO845439).

### 8641 — 2026-10-09
- Amendement n° 244 (suppression de l'article 62), identiques ; adopté (121 pour, 77 contre). Même dossier DLR5L17N54776.
- Amendement : AMANR5L17PO838901BTC3190P0D1N000244 ; premier signataire PA794322, groupe PO845401, dépôt 2026-09-28, sort « Adopté ».
- Commission au fond : PO884839, même commission spéciale.
- Étape : « navette » : texte adopté par l'AN le 2026-10-13 et déposé au Sénat le même jour, qui doit encore le voter.
- Orateurs : PA721844 pour (PO845470) ; PA795156 contre (PO845419, mandat clos le 2026-11-16, donc en cours le jour du vote) ; PA791824 contre (PO845413) ; PA719968 pour (PO845425).

### 8750 — 2026-10-15
- Amendement n° I-3649 après l'article 3 ; rejeté (18 pour, 48 contre, 62 abstentions). Dossier DLR5L17N54629.
- Amendement : AMANR5L17PO838901B3210P1D1N003649 ; premier signataire PA722190, groupe PO845407 (dont il est président), dépôt 2026-10-10, sort « Rejeté ».
- Commission au fond : PO59048, « de la commission des finances ».
- Étape : rejeté, donc « aucune ». Le texte : voir 8797.
- Orateurs : PA794094 contre (PO845419) ; PA841507 contre (PO845439) ; PA721764 pour (PO845407) ; PA346782 pour (PO845425).

## Réponses moins sûres
- 10316, suite : dates contradictoires entre l'open data (4 décembre) et le compte rendu (3 décembre au soir).
- 3685, étape : texte transmis au Sénat sans vote d'ensemble de l'AN.
- 8610, commission : aucune dans le dossier ; null par défaut, la feuille ne prévoit pas ce cas.
