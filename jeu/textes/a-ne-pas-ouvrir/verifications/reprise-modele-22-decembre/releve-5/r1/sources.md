# Sources et preuves — relevé 5, r1

Relevé fait le 2026-12-22, uniquement sur data.assemblee-nationale.fr et www.assemblee-nationale.fr.

## Fichiers et pages utilisés

Open data (https://data.assemblee-nationale.fr/static/openData/repository/17/…) :
- `loi/scrutins/Scrutins.json.zip` — `VTANR5L17V9900.json`, `VTANR5L17V9904.json` (titre, sort, date, séance, votes nominatifs, mises au point).
- `loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip` — dossier `DLR5L17N53699` et ses documents.
- `loi/amendements_div_legis/Amendements.json.zip` — amendements du texte `PIONANR5L17BTC3468`.
- `amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip` — acteurs (mandats de groupe datés) et organes (libellé, `libelleEdition`).

Site :
- https://www.assemblee-nationale.fr/dyn/17/scrutins/9900 et …/9904. Titre, décompte, issue et votes relevés identiques à l'open data.

## Méthode

- Vote d'un orateur : sa position dans `ventilationVotes` du scrutin. Aucune mise au point dans les deux scrutins ; aucun vote par délégation parmi les orateurs.
- Groupe d'un orateur le jour de la séance : groupe sous lequel il est rangé dans le scrutin, recoupé avec son mandat de groupe (type GP) en cours le 2026-11-16 dans AMO30. Concordance pour les sept personnes.
- Groupe de l'auteure le jour du dépôt : mandat GP en cours le 2026-11-12, recoupé avec `groupePolitiqueRef` de l'amendement.
- Commission : `libelleEdition` de l'organe de l'acte `AN1-COM-FOND`, sans « de la ».

## Dossier commun aux deux scrutins

- DLR5L17N53699, proposition de loi visant au renforcement de l'attractivité de l'épargne salariale et à la mise en œuvre d'une procédure de déblocage exceptionnelle. Proposition de loi sénatoriale (PIONSNR5S479B0325, déposée au Sénat le 2026-01-29), adoptée par le Sénat le 2026-04-07, procédure accélérée, transmise à l'Assemblée le 2026-04-07 (PIONANR5L17B2625).
- Commission au fond à l'Assemblée : PO420120, libelleEdition « de la commission des affaires sociales ». Texte de la commission PIONANR5L17BTC3468 (2026-11-10), où les articles 1er, 2 et 2 bis sont supprimés.
- Où en était le texte : première lecture à l'Assemblée (deuxième assemblée saisie). Acte `AN1-DEBATS-DEC` du 2026-11-16 : « modifiée » (scrutin 9905 sur l'ensemble). Puis CMP : convoquée le 2026-12-03, accord le 2026-12-10, rapports déposés le 2026-12-08 ; discussion des conclusions à l'Assemblée les 2026-12-15 et 16, sans décision enregistrée dans le fichier. Le Sénat devait donc encore voter après ces scrutins : étape « navette ».
- Suite : null. Le texte a été adopté le jour même, ni tombé ni retiré.

## Par scrutin

### 9900 — 2026-11-16
- Titre : l'amendement n° 1 (rect.) de Mme Sylvie Bonnet de rétablissement de l'article premier (supprimé) (première lecture). Sort : adopté (66 pour, 23 contre, 0 abstention). Séance RUANR5L17S2027IDS31002.
- Amendement `AMANR5L17PO838901BTC3468P0D1N000001` (« 1 (Rect) », article premier, « Rétablir cet article… ») : typeAuteur Député, premier signataire Sylvie Bonnet (PA719968), groupe PO845425 Droite Républicaine, déposé le 2026-11-12, sort « Adopté », même séance.
- Orateurs : Dufosset pour (Rassemblement National) ; Mongardien pour (Ensemble pour la République, mandat depuis le 2025-11-14) ; Sas contre (Écologiste et Social) ; Monnet contre (Gauche Démocrate et Républicaine).

### 9904 — 2026-11-16
- Titre : l'amendement n° 3 de Mme Sylvie Bonnet de rétablissement de l'article 2 bis (supprimé) (première lecture). Sort : adopté (60 pour, 38 contre, 2 abstentions). Même séance.
- Amendement `AMANR5L17PO838901BTC3468P0D1N000003` (article 2 bis, « Rétablir cet article… ») : typeAuteur Député, premier signataire Sylvie Bonnet (PA719968), groupe Droite Républicaine, déposé le 2026-11-12, sort « Adopté ».
- Orateurs : Verny pour (Union des droites pour la République, mandat depuis le 2025-09-05) ; Morel contre (Les Démocrates ; elle avait voté pour au 9900, les deux relevés sont confirmés par la page du site) ; Bonnet pour (Droite Républicaine) ; Monnet contre (Gauche Démocrate et Républicaine).

## Points incertains

- 9900 et 9904, auteur : la première signataire est aussi la rapporteure de la commission (auteure rapporteure du texte BTC3468) ; les amendements sont enregistrés « Député », sans organe rapporteur, donc type « depute » retenu et non « commission ».
