# Sources et preuves — relevé 5, r2

Relevé fait le 2026-12-22, uniquement sur data.assemblee-nationale.fr et www.assemblee-nationale.fr.

## Fichiers et pages utilisés

Open data (https://data.assemblee-nationale.fr/static/openData/repository/17/…) :
- `loi/scrutins/Scrutins.json.zip` — `VTANR5L17V9900.json`, `VTANR5L17V9904.json` (titre, sort, date, séance, votes nominatifs, mises au point).
- `loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip` — dossier `DLR5L17N53699` et ses documents.
- `loi/amendements_div_legis/Amendements.json.zip` — amendements du dossier (premier signataire, groupe, date de dépôt, sort, séance).
- `amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip` — acteurs (mandats de groupe datés) et organes (libellé, `libelleEdition`).

Site :
- https://www.assemblee-nationale.fr/dyn/17/scrutins/9900 et https://www.assemblee-nationale.fr/dyn/17/scrutins/9904 : titre, décompte, issue et votes des orateurs identiques à l'open data.

## Méthode

- Vote d'un orateur : sa position dans `ventilationVotes` du fichier du scrutin, recoupée avec la page du scrutin. Aucune mise au point dans les deux scrutins ; aucun vote par délégation parmi les orateurs.
- Groupe d'un orateur le jour de la séance : groupe sous lequel il est rangé dans le scrutin, recoupé avec son mandat de groupe (type GP) en cours le 2026-11-16 dans AMO30. Les deux concordent pour les huit.
- Groupe de l'auteure le jour du dépôt : mandat GP en cours le 2026-11-12, recoupé avec `groupePolitiqueRef` de l'amendement.
- Commission : `libelleEdition` de l'organe de l'acte `AN1-COM-FOND`, sans « de la ».

## Par scrutin

### 9900 — 2026-11-16
- Titre : amendement n° 1 (rect.) de Mme Sylvie Bonnet de rétablissement de l'article premier (supprimé) de la proposition de loi visant au renforcement de l'attractivité de l'épargne salariale et à la mise en œuvre d'une procédure de déblocage exceptionnelle (première lecture). Sort : adopté (66 pour, 23 contre, 0 abstention). Séance RUANR5L17S2027IDS31002.
- Amendement `AMANR5L17PO838901BTC3468P0D1N000001` (« 1 (Rect) », article premier, « Rétablir cet article… ») : première signataire Sylvie Bonnet (PA719968), groupe PO845425 Droite Républicaine (mandat depuis le 2024-07-19), déposé le 2026-11-12, sort « Adopté », même séance. L'amendement AS1 de commission (autre députée, 2026-11-05, suppression de l'article) porte le même numéro : écarté.
- Étape : navette. Dossier DLR5L17N53699 : proposition de loi sénatoriale (dépôt au Sénat le 2026-01-29, procédure accélérée, adoptée par le Sénat le 2026-04-07), transmise à l'Assemblée le 2026-04-07 (n° 2625) ; « modifiée » par l'Assemblée le 2026-11-16 (scrutin 9905 sur l'ensemble), transmise le jour même ; CMP convoquée le 2026-12-03, accord le 2026-12-10, rapports déposés le 2026-12-08 ; discussion des conclusions à l'Assemblée les 2026-12-15 et 16, sans décision inscrite au dossier à ce jour. Le Sénat devait donc encore voter le texte portant la mesure.
- Suite : null (texte adopté modifié le jour même, ni rejet ni retrait).
- Commission au fond : PO420120, libelleEdition « de la commission des affaires sociales ».
- Orateurs : Dufosset pour (Rassemblement National) ; Mongardien pour (Ensemble pour la République, mandat en cours depuis le 2025-11-14) ; Sas contre (Écologiste et Social) ; Monnet contre (Gauche Démocrate et Républicaine).

### 9904 — 2026-11-16
- Titre : amendement n° 3 de Mme Sylvie Bonnet de rétablissement de l'article 2 bis (supprimé) de la même proposition de loi (première lecture). Sort : adopté (60 pour, 38 contre, 2 abstentions). Même séance.
- Amendement `AMANR5L17PO838901BTC3468P0D1N000003` (« 3 », article 2 bis, « Rétablir cet article… ») : première signataire Sylvie Bonnet (PA719968), groupe PO845425 Droite Républicaine, déposé le 2026-11-12, sort « Adopté », même séance. L'amendement AS3 de commission (autre députée, 2026-11-05) : écarté.
- Étape : navette, même dossier et même parcours que 9900. Suite : null.
- Commission au fond : PO420120, « de la commission des affaires sociales ».
- Orateurs : Verny pour (Union des droites pour la République, mandat depuis le 2025-09-05) ; Morel contre (Les Démocrates) ; Bonnet pour (Droite Républicaine) ; Monnet contre (Gauche Démocrate et Républicaine).

## Points incertains

- Aucun.
