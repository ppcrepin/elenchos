# Relevé indépendant des votes : sources et preuves

Relevé fait le 2026-12-22, uniquement sur data.assemblee-nationale.fr et www.assemblee-nationale.fr. Données téléchargées dans `releve-v14-donnees/`, scripts de lecture dans `releve-v14-outils/` (lancés avec `python3 -I`).

## URL utilisées

Pages web :
- https://www.assemblee-nationale.fr/dyn/17/scrutins/2745
- https://www.assemblee-nationale.fr/dyn/17/scrutins/832
- https://www.assemblee-nationale.fr/dyn/17/amendements/1573/AN/7
- https://www.assemblee-nationale.fr/dyn/17/amendements/0631/AN/12

Open data :
- https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip (fichiers `VTANR5L17V2745.json`, `VTANR5L17V832.json`)
- https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip (dossiers `DLR5L17N51985`, `DLR5L17N50796`, et les documents `PRJLANR5L17B1470`, `PRJLSNR5S459B0810`, `PRJLANR5L17B0529`, `PRJLSNR5S459B0352`)
- https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip (acteurs et organes)
- https://www.assemblee-nationale.fr/dyn/opendata/AMANR5L17PO838901BTC1573P0D1N000007.json
- https://www.assemblee-nationale.fr/dyn/opendata/AMANR5L17PO838901BTC0631P0D1N000012.json

## Scrutin 2745 (17e législature)

Titre du scrutin (fichier `VTANR5L17V2745.json`, champ `titre`, et page du scrutin) : « l'amendement n° 7 de Mme Bamana et les amendements identiques suivants de suppression de l'article 19 du projet de loi de programmation pour la refondation de Mayotte (première lecture) ».

- **Objet : amendement.** Le vote porte sur l'amendement n° 7 (et ses identiques). Fichier de l'amendement `AMANR5L17PO838901BTC1573P0D1N000007` : texte visé `PRJLANR5L17BTC1573` (texte de la commission n° 1573), article 19, dispositif « Supprimer cet article. »
- **Issue : adopte.** `sort.code` = « adopté », annonce « l'Assemblée nationale a adopté » ; 63 votants, 59 exprimés, 40 pour, 19 contre, 4 abstentions. L'amendement indique `sort` = « Adopté », `dateSort` 2025-06-27T10:02:46. Sa page web indique « Adopté (vendredi 27 juin 2025) ».
- **Date : 2025-06-27.** `dateScrutin` = 2025-06-27 ; page : « Première séance du vendredi 27 juin 2025 » (séance `RUANR5L17S2025IDS29587`).
- **Étape : navette.** La mesure adoptée, la suppression de l'article 19, figure dans le texte que l'Assemblée a adopté en première lecture le 2025-07-01 (dossier `DLR5L17N51985`, acte `AN1-DEBATS-DEC`, « modifié », vote `VTANR5L17V2874`). Ce texte a été déposé au Sénat pour la CMP le 2025-07-01 (`CMP-DEPOT`, `PRJLSNR5S459B0810`, provenance PO838901 = Assemblée). Le Sénat a ensuite voté les conclusions de la CMP le 2025-07-10 (`CMP-DEBATS-SN-DEC`). Au moment du scrutin, le Sénat devait donc encore voter.
  - *Où en était le texte lui-même :* projet de loi du Gouvernement déposé d'abord au Sénat (2025-04-22, procédure accélérée), adopté par le Sénat le 2025-05-27, puis transmis à l'Assemblée le 2025-05-28 (`PRJLANR5L17B1470`). Au jour du scrutin, il était en séance publique en première lecture à l'Assemblée, deuxième assemblée saisie (page de l'amendement : « Stade de lecture : 1ère lecture (2ème assemblée saisie) »). La suite : adoption à l'Assemblée le 2025-07-01, accord en CMP le 2025-07-08, conclusions adoptées par l'Assemblée le 2025-07-09 et par le Sénat le 2025-07-10, décision du Conseil constitutionnel le 2025-08-07 (« Conforme avec réserve »), promulgation le 2025-08-11.
- **Suite : null.** Le texte n'est ni tombé ni retiré le 2025-06-27 ; la discussion a continué jusqu'au vote du 2025-07-01.
- **Auteur :** premier signataire de l'amendement n° 7 : `signataires.auteur` : `typeAuteur` « Député », `acteurRef` PA842279 (Mme Anchya Bamana, d'après l'acteur dans AMO30), `groupePolitiqueRef` PO845401. Le libellé de l'organe PO845401 est « Rassemblement National ». Son mandat de groupe va du 2024-07-19 au-delà de la date de dépôt, sans fin. `cycleDeVie.dateDepot` = 2025-06-16 ; la page indique « Déposé le lundi 16 juin 2025 ».
- **Commission : commission des lois.** Dossier `DLR5L17N51985`, acte `AN1-COM-FOND` / `AN1-COM-FOND-SAISIE` (2025-05-28) : organe PO59051. Son `libelleEdition` est « de la commission des lois » (libellé long : « Commission des lois constitutionnelles, de la législation et de l'administration générale de la République »). Les commissions des finances (PO59048) et des affaires économiques (PO419610) n'étaient saisies que pour avis.
- **Orateurs** (vote nominatif dans `ventilationVotes` ; groupe = `organeRef` du groupe sous lequel le vote est rangé, comparé aux mandats GP d'AMO30 en vigueur le 2025-06-27) :
  - Davy Rimane (PA795876) : **pour**, groupe PO845514 « Gauche Démocrate et Républicaine » (mandat depuis le 2024-07-19). La page le range sous « Gauche Démocrate et Républicaine », Pour.
  - Dominique Voynet (PA2940) : **contre**, groupe PO845439 « Écologiste et Social » (mandat depuis le 2024-07-19). La page la range sous « Écologiste et Social », Contre.
  - Estelle Youssouffa (PA796078) : **pour**, groupe PO845485 « Libertés, Indépendants, Outre-mer et Territoires » (mandat depuis le 2024-07-19). La page la range sous LIOT, Pour.
  - Maud Petit (PA721234) : **contre**, groupe PO845454 « Les Démocrates » (mandat depuis le 2024-07-19). La page la range sous « Les Démocrates », Contre. (La mise au point publiée sous le scrutin concerne M. Frédéric Petit, une autre personne.)
  - Aucun de ces votes n'est par délégation (`parDelegation` = false).

## Scrutin 832 (17e législature)

Titre du scrutin (fichier `VTANR5L17V832.json`, champ `titre`, et page du scrutin) : « l'amendement de suppression n° 12 de M. Grenon et les amendements identiques suivants à l'article 35 (examen prioritaire) du projet de loi portant diverses dispositions d'adaptation au droit de l'Union européenne en matière économique, financière, environnementale, énergétique, de santé et de circulation des personnes (première lecture) ».

- **Objet : amendement.** Le vote porte sur l'amendement n° 12 (et ses identiques). Fichier de l'amendement `AMANR5L17PO838901BTC0631P0D1N000012` : texte visé `PRJLANR5L17BTC0631` (texte de la commission n° 631), article 35, dispositif « Supprimer cet article. »
- **Issue : adopte.** `sort.code` = « adopté », annonce « l'Assemblée nationale a adopté » ; 65 votants, 64 exprimés, 34 pour, 30 contre, 1 abstention. L'amendement indique `sort` = « Adopté », `dateSort` 2025-02-17T19:57:06. Sa page web indique « Adopté (lundi 17 février 2025) ».
- **Date : 2025-02-17.** `dateScrutin` = 2025-02-17 ; page : « Première séance du lundi 17 février 2025 » (séance `RUANR5L17S2025IDS29057`).
- **Étape : navette.** La mesure adoptée, la suppression de l'article 35, figure dans le texte que l'Assemblée a adopté en première lecture le même jour (dossier `DLR5L17N50796`, acte `AN1-DEBATS-DEC`, 2025-02-17, « adopté », séance `RUANR5L17S2025IDS29058`). Ce texte a été transmis au Sénat le 2025-02-18 (`SN1-DEPOT`, `PRJLSNR5S459B0352`, provenance PO838901). Le Sénat l'a voté, modifié, le 2025-03-10, puis a adopté les conclusions de la CMP le 2025-04-03.
  - *Où en était le texte lui-même :* projet de loi du Gouvernement déposé d'abord à l'Assemblée le 2024-10-31 (`PRJLANR5L17B0529`, procédure accélérée). Au jour du scrutin, il était en séance publique en première lecture à l'Assemblée, première assemblée saisie (page de l'amendement : « Stade de lecture : 1ère lecture (1ère assemblée saisie) »). L'Assemblée l'a adopté dans la seconde séance du même jour, puis l'a transmis au Sénat le 2025-02-18. La suite : Sénat le 2025-03-10 (modifié), accord en CMP le 2025-04-01, conclusions adoptées par l'Assemblée le 2025-04-02 et par le Sénat le 2025-04-03, Conseil constitutionnel le 2025-04-29 (« Conforme »), promulgation le 2025-04-30.
- **Suite : null.** Le texte n'est ni tombé ni retiré le 2025-02-17 ; il a été adopté ce jour-là.
- **Auteur :** premier et seul signataire de l'amendement n° 12 (`cosignataires` vide) : `typeAuteur` « Député », `acteurRef` PA795540 (M. Daniel Grenon, d'après l'acteur dans AMO30), `groupePolitiqueRef` PO840056. Le libellé de l'organe PO840056 est « Non inscrit » (abrégé NI ; `libelleEdition` « des députés non inscrits »). Il est non-inscrit depuis le 2024-07-19, sans fin de mandat. `cycleDeVie.dateDepot` = 2024-12-03 ; la page indique « Déposé le mardi 3 décembre 2024 ».
  - Remarque : la page du scrutin affiche ce groupe sous l'intitulé « Députés non inscrits ». J'ai retenu le libellé de l'organe dans l'open data, « Non inscrit », comme le demande la feuille (« libellé entier de l'organe »).
- **Commission : commission du développement durable et de l'aménagement du territoire.** Dossier `DLR5L17N50796`, acte `AN1-COM-FOND` / `AN1-COM-FOND-SAISIE` (2024-10-31) : organe PO419865. Son `libelleEdition` est « de la commission du développement durable et de l'aménagement du territoire » (libellé long identique sans « de la »). J'ai gardé les accents du libellé : la consigne « sans accent » vise les mots imposés entre guillemets. Les commissions des finances (PO59048), des lois (PO59051) et des affaires économiques (PO419610) n'étaient saisies que pour avis.
- **Orateurs** (même méthode, mandats GP en vigueur le 2025-02-17) :
  - Christelle Petex (PA721442) : **pour**, groupe PO845425 « Droite Républicaine ». Le 2025-02-17, elle y est membre apparentée (mandat du 2024-12-17 au 2025-11-06 ; membre du 2024-07-19 au 2024-12-16). La page la range sous « Droite Républicaine », Pour.
  - Daniel Grenon (PA795540) : **pour**, groupe PO840056 « Non inscrit ». La page le range sous « Députés non inscrits », Pour.
  - Julie Ozenne (PA842045) : **contre**, groupe PO845439 « Écologiste et Social » (mandat depuis le 2024-07-19). La page la range sous « Écologiste et Social », Contre.
  - Pierre Cazeneuve (PA795864) : **contre**, groupe PO845407 « Ensemble pour la République » (mandat depuis le 2024-07-19). La page le range sous « Ensemble pour la République », Contre.
  - Aucun de ces votes n'est par délégation (`parDelegation` = false).
