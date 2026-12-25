# Sources du relevé indépendant, vague 17, scrutin 7536

Abréviations : `SCR` = `S/contenu-dl-scrutins/x/json/VTANR5L17V7536.json` ; `DOS` = `S/contenu-dl-dossiers/x/json/dossierParlementaire/DLR5L17N51670.json` ; `AMO` = `S/contenu-dl-amo/x/json/` ; `AMD` = `S/contenu-dl-amendements/amendements.zip`, entrée `json/DLR5L17N51670/PIONANR5L17BTC2915/AMANR5L17PO838901BTC2915P0D1N001293.json` ; page scrutin = https://www.assemblee-nationale.fr/dyn/17/scrutins/7536 ; page amendement = https://www.assemblee-nationale.fr/dyn/17/amendements/2915/AN/1293 (pages lues le 25 décembre 2026).

- **Objet : amendement.** SCR, `titre` et `objet.libelle` (« l'amendement n° 1293 de Mme Loir à l'article 4 de la proposition de loi relative au droit à l'aide à mourir (nouvelle lecture) ») ; même intitulé sur la page scrutin.
- **Issue : rejete.** SCR, `sort.code` = « rejeté », `syntheseVote.decompte` : 80 pour, 113 contre, 2 abstentions ; page scrutin (« L'Assemblée nationale n'a pas adopté ») ; AMD, `cycleDeVie.sort` = « Rejeté » ; page amendement (« Rejeté (mercredi 24 juin 2026) »).
- **Date : 2026-06-24.** SCR, `dateScrutin` ; page scrutin (« Deuxième séance du mercredi 24 juin 2026 ») ; AMD, `cycleDeVie.dateSort` = 2026-06-24T22:10:51+02:00.
- **Étape : aucune.** Amendement rejeté (règle de la feuille).
- **Où en était le texte lui-même.** DOS, `actesLegislatifs` : nouvelle lecture à l'Assemblée (`ANNLEC`), après deux rejets du Sénat (`SN1-DEBATS-DEC` du 2026-01-28, `SN2-DEBATS-DEC` du 2026-05-12) et le désaccord de la commission mixte paritaire (`CMP-DEC` du 2026-06-03). Le scrutin a lieu pendant la discussion en séance (`ANNLEC-DEBATS-SEANCE` du 2026-06-24). Ensuite : texte adopté en nouvelle lecture le 2026-06-30 (`ANNLEC-DEBATS-DEC`), rejeté par le Sénat le 2026-07-07 (`SNNLEC-DEBATS-DEC`), adopté en lecture définitive le 2026-07-15 (`ANLDEF-DEBATS-DEC`), déclaré conforme le 2026-08-14 (`CC-CONCLUSION`), loi promulguée le 2026-08-18 (`PROM-PUB`).
- **Suite : null.** DOS : aucun retrait ni rejet du texte le 2026-06-24 ; la discussion continue les 26, 27 et 30 juin (`ANNLEC-DEBATS-SEANCE`).
- **Auteur, type : depute.** AMD, `signataires.auteur.typeAuteur` = « Député ».
- **Auteur, nom : Christine Loir.** AMD, `signataires.auteur.acteurRef` = PA793672 ; AMO, `acteur/PA793672.json`, `etatCivil.ident` ; page amendement (« Déposé par : Mme Christine Loir »).
- **Auteur, groupe le jour du dépôt : Rassemblement National.** AMD, `signataires.auteur.groupePolitiqueRef` = PO845401 ; AMO, `acteur/PA793672.json`, mandat PM845903 (type GP, organe PO845401, du 2024-07-19, sans date de fin) ; AMO, `organe/PO845401.json`, `libelle`.
- **Auteur, dépôt : 2026-06-18.** AMD, `cycleDeVie.dateDepot` ; page amendement (« Déposé le jeudi 18 juin 2026 »).
- **Commission : commission des affaires sociales.** DOS, acte `ANNLEC-COM-FOND` (et `AN1-COM-FOND`, `AN2-COM-FOND`), `organeRef` = PO420120 ; AMO, `organe/PO420120.json`, `libelleEdition` = « de la commission des affaires sociales ».
- **Justine Gruet : pour ; Droite Républicaine.** SCR, groupe PO845425, `decompteNominatif.pours`, acteur PA794058 ; page scrutin ; AMO, `acteur/PA794058.json`, mandat PM845662 (GP, PO845425, du 2024-07-19, sans date de fin) ; `organe/PO845425.json`, `libelle`.
- **Lisette Pollet : pour ; Rassemblement National.** SCR, groupe PO845401, `decompteNominatif.pours`, acteur PA793656 ; page scrutin ; AMO, `acteur/PA793656.json`, mandat PM845985 (GP, PO845401, du 2024-07-19, sans date de fin).
- **Michel Lauzzana : contre ; Ensemble pour la République.** SCR, groupe PO845407, `decompteNominatif.contres`, acteur PA720022 ; page scrutin ; AMO, `acteur/PA720022.json`, mandat PM845542 (GP, PO845407, du 2024-07-19, sans date de fin) ; `organe/PO845407.json`, `libelle`.
- **Philippe Vigier : contre ; Les Démocrates.** SCR, groupe PO845454, `decompteNominatif.contres`, acteur PA331582 ; page scrutin ; AMO, `acteur/PA331582.json`, mandat PM845725 (GP, PO845454, du 2024-07-19 au 2026-11-30, donc en cours le jour de la séance) ; `organe/PO845454.json`, `libelle`.
- **Mises au point.** SCR, `miseAuPoint` : une seule entrée, `dysfonctionnement.pour`, acteur PA840979 (Corentin Le Fur, pas un orateur de la feuille) ; page scrutin : « a voté pour. Sa position de vote n'a pas pu être prise en compte. » Aucune mise au point ne touche les quatre orateurs.

## Limites

- Le compte rendu de la séance n'a pas été ouvert : le brief ne le demande pas. Les votes viennent du décompte nominatif, pas des propos tenus.
- Les libellés de groupe sont ceux de l'organe dans l'open data téléchargé (libellé actuel de l'organe) ; je n'ai pas cherché un éventuel ancien libellé à la date du vote.
- L'auteur relevé est le premier signataire de l'amendement, comme la feuille le demande ; l'auteur du texte (DOS, `initiateur`, acteur PA605694) n'a pas été relevé.
