# Sources du relevé indépendant (v11)

Relevé fait le 2026-12-22. Seules sources utilisées : data.assemblee-nationale.fr et www.assemblee-nationale.fr. Copies brutes des données dans `releve-v11-donnees/` (à côté de ce dossier).

Archives open data communes aux deux scrutins :
- Scrutins (fichiers `json/VTANR5L17V10090.json` et `json/VTANR5L17V6229.json`) : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip
- Dossiers législatifs et documents : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip
- Acteurs, mandats et organes (historique) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip

Note de format : « suite » est écrit comme le mot « null » (chaîne de caractères), comme la feuille le demande.

## Scrutin 10090 (17e législature)

URL utilisées :
- Page du scrutin : https://www.assemblee-nationale.fr/dyn/17/scrutins/10090
- Fichier du scrutin : `VTANR5L17V10090.json` dans l'archive Scrutins ci-dessus
- Dossier législatif : `DLR5L17N54608.json` dans l'archive Dossiers ; documents `PRJLANR5L17B3058.json` et `PRJLANR5L17BTC3188.json`
- Page de l'amendement : https://www.assemblee-nationale.fr/dyn/17/amendements/3188/AN/762
- Fiche open data de l'amendement : https://www.assemblee-nationale.fr/dyn/opendata/AMANR5L17PO838901BTC3188P0D1N000762.json
- Compte rendu de la séance : https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/CRSANR5L17S2027O1N071
- Acteurs et organes : `PA719388`, `PA794854`, `PA841531`, `PA227089`, `PA841713`, `PO845407`, `PO845413`, `PO845419`, `PO845439`, `PO845485`, `PO419610` dans l'archive AMO30

Preuves :
- Objet : amendement. Titre officiel : « l'amendement n° 762 (rect.) de M. Tavernier et l'amendement identique suivant à l'article 9 du projet de loi visant la relance et la décentralisation du logement (première lecture) ». Selon le compte rendu, l'amendement identique est le n° 981 rectifié (défendu en séance par Mme Bentorki). Les deux ont été mis aux voix ensemble.
- Issue : rejete. `sort.code` = « rejeté », « L'Assemblée nationale n'a pas adopté ». 73 votants, 72 exprimés, 24 pour, 48 contre, 1 abstention. Fiche de l'amendement : `sort` = « Rejeté », `dateSort` = 2026-11-20T10:51:16+01:00.
- Date : 2026-11-20 (`dateScrutin` ; « Unique séance du vendredi 20 novembre 2026 »).
- Étape : aucune (amendement rejeté).
- Où en était le texte : projet de loi déposé d'abord au Sénat (2026-06-25), adopté par le Sénat le 2026-07-08, puis transmis à l'Assemblée (n° 3058, 2026-07-09) ; procédure accélérée engagée le 2026-06-25. Au moment du vote, il était en 1re lecture à l'Assemblée (2e assemblée saisie), en séance sur le texte de la commission n° 3188. L'Assemblée l'a adopté modifié le 2026-11-24 (scrutin 10102). Ensuite : CMP le 2026-11-26, désaccord le 2026-12-04, nouvelle lecture à l'Assemblée (séances du 15 au 18 décembre 2026). Aucune décision de nouvelle lecture n'est enregistrée dans le dossier téléchargé.
- Suite : null. Le texte n'est ni tombé ni retiré le 2026-11-20 : la discussion a continué jusqu'au vote du 2026-11-24.
- Auteur : premier signataire de l'amendement 762 = Boris Tavernier (PA841713), `typeAuteur` « Député ». Groupe à la date du dépôt = PO845439 « Écologiste et Social » (mandat de groupe PM846050, depuis 2024-07-19, sans fin ; c'est aussi le `groupePolitiqueRef` de la fiche). `dateDepot` = 2026-11-12 (page : « Déposé le jeudi 12 novembre 2026 » ; publication le 2026-11-18). L'amendement est rectifié (`numeroRect` = 1) ; la fiche ne donne qu'une date de dépôt.
- Commission saisie au fond à l'Assemblée : PO419610 « Commission des affaires économiques » (AN1-COM-FOND, renvoi le 2026-07-09). Pour avis : PO59048 (non demandé).
- Orateurs (position nominative dans le fichier du scrutin ; groupe = organe de ventilation, vérifié avec les mandats de groupe à la date du 2026-11-20) :
  - Annaïg Le Meur (PA719388) : contre ; PO845407 « Ensemble pour la République » (PM845604, depuis 2024-07-19). Rapporteure du texte.
  - Iñaki Echaniz (PA794854) : pour ; PO845419 « Socialistes et apparentés » (PM845823, depuis 2024-07-19).
  - Shéhérazade Bentorki (PA841531) : pour ; PO845413 « La France insoumise - Nouveau Front Populaire » (PM880437, depuis 2026-04-09).
  - Valérie Létard (PA227089) : contre ; PO845485 « Libertés, Indépendants, Outre-mer et Territoires » (PM874749, depuis 2025-11-08 ; elle est revenue siéger après ses fonctions ministérielles).
- Mises au point : aucune enregistrée dans le fichier du scrutin, et la rubrique est vide sur la page.

## Scrutin 6229 (17e législature)

URL utilisées :
- Page du scrutin : https://www.assemblee-nationale.fr/dyn/17/scrutins/6229
- Fichier du scrutin : `VTANR5L17V6229.json` dans l'archive Scrutins ci-dessus
- Dossier législatif : `DLR5L17N53284.json` dans l'archive Dossiers ; documents `PIONANR5L17B2180.json` et `PIONANR5L17BTC2468.json`
- Compte rendu de la séance : https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/CRSANR5L17S2026O1N206
- Acteurs et organes : `PA795528`, `PA841701`, `PA794502`, `PA722150`, `PO845401`, `PO845407`, `PO845419`, `PO845439`, `PO59051` dans l'archive AMO30

Preuves :
- Objet : article. Titre officiel : « l'article 5 de la proposition de loi visant à renforcer la sécurité, la rétention administrative et la prévention des risques d'attentat (première lecture) ». Compte rendu : « Je mets aux voix l'article 5 » puis « L'article 5 est adopté ».
- Issue : adopte. `sort.code` = « adopté ». 119 votants, 119 exprimés, 72 pour, 47 contre.
- Date : 2026-04-15 (`dateScrutin` ; « Deuxième séance du mercredi 15 avril 2026 »).
- Étape : navette. L'article adopté faisait partie d'une proposition de loi en 1re lecture à l'Assemblée (1re assemblée saisie). Elle a été adoptée par l'Assemblée le 2026-05-05 (scrutin 6318), puis transmise au Sénat le jour même. Le Sénat devait donc encore voter le texte qui portait l'article.
- Où en était le texte : 1re lecture à l'Assemblée, 1re assemblée saisie ; procédure accélérée engagée le 2026-03-23 ; en séance sur le texte de la commission n° 2468. Ensuite : Sénat, adoption avec modifications le 2026-05-20 ; CMP le 2026-06-04, accord ; adoption des conclusions par le Sénat le 2026-06-15 puis par l'Assemblée le 2026-06-16 (scrutin 7405) ; saisine du Conseil constitutionnel le 2026-06-23 ; décision « conforme avec réserve » le 2026-07-23 ; promulgation le 2026-07-27.
- Suite : null. Le texte n'est ni tombé ni retiré le 2026-04-15 : la discussion a continué le 2026-04-16 et le 2026-05-05.
- Auteur : auteur de la proposition de loi n° 2180 = Charles Rodwell (PA795528), `qualite` « auteur » et initiateur du dossier ; 146 cosignataires. Type depute. Groupe le jour du dépôt = PO845407 « Ensemble pour la République » (PM845630, depuis 2024-07-19, sans fin). Date de dépôt : `dateDepot` = 2025-12-02. À noter : en séance, le texte débattu était celui de la commission (n° 2468, déposé le 2026-02-11, auteurs : commission des lois et le rapporteur Charles Rodwell). J'ai retenu l'auteur de la proposition de loi, comme le demande la feuille (« l'auteur du texte »).
- Commission saisie au fond à l'Assemblée : PO59051 « Commission des lois constitutionnelles, de la législation et de l'administration générale de la République » (renvoi le 2025-12-02).
- Orateurs (position nominative dans le fichier du scrutin ; groupe vérifié avec les mandats de groupe à la date du 2026-04-15) :
  - Charles Rodwell (PA795528) : pour ; PO845407 « Ensemble pour la République » (PM845630). Auteur et rapporteur du texte ; il avait aussi une mission auprès du Gouvernement du 2026-03-11 au 2026-08-11, sans interruption de son mandat de député (PM843455).
  - Léa Balage El Mariky (PA841701) : contre ; PO845439 « Écologiste et Social » (PM846022, depuis 2024-07-19).
  - Michaël Taverne (PA794502) : pour ; PO845401 « Rassemblement National » (PM845972, depuis 2024-07-19).
  - Sacha Houlié (PA722150) : contre ; PO845419 « Socialistes et apparentés », comme apparenté (PM873135, « Apparenté au », depuis 2025-09-30 ; auparavant non inscrit). Le libellé de l'organe est celui du groupe.
- Mises au point : aucune enregistrée dans le fichier du scrutin, et la rubrique est vide sur la page.
