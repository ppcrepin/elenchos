# Sources du relevé (consultées le 2026-12-22)

## Scrutin 6615 (17e législature)

Fichiers et pages utilisés :

- Page du scrutin : https://www.assemblee-nationale.fr/dyn/17/scrutins/6615
- Open data des scrutins (fichier `VTANR5L17V6615.json`, et `VTANR5L17V6645.json` pour la suite) : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip (index : https://data.assemblee-nationale.fr/travaux-parlementaires/votes)
- Open data des dossiers législatifs (fichier `DLR5L17N54006.json` ; documents `PIONANR5L17B2595.json`, `PIONANR5L17BTC2755.json`) : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip (index : https://data.assemblee-nationale.fr/travaux-parlementaires/dossiers-legislatifs)
- Open data des acteurs, mandats et organes (historique ; acteurs PA794030, PA607090, PA793664, PA794870, PA795136 ; organes PO419865, PO845401, PO845413, PO845425, PO845439) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip (index : https://data.assemblee-nationale.fr/acteurs/historique-des-deputes)
- Page de l'amendement n° 83 : https://www.assemblee-nationale.fr/dyn/17/amendements/2755/AN/83
- Version JSON officielle de l'amendement : https://www.assemblee-nationale.fr/dyn/opendata/AMANR5L17PO838901BTC2755P0D1N000083.json
- Page du dossier législatif : https://www.assemblee-nationale.fr/dyn/17/dossiers/montagne_vivante_souveraine_17e

Ce que disent les sources, champ par champ :

- **Objet** : « l'amendement n° 83 de M. Coulomme après l'article 6 de la proposition de loi pour une montagne vivante et souveraine (première lecture) » (titre du scrutin). L'amendement JSON le classe en article additionnel (« APRÈS L'ARTICLE 6, insérer l'article suivant », `articleAdditionnel: true`), sur le texte de la commission n° 2755-A0 (`PIONANR5L17BTC2755`).
- **Issue et date** : `sort: rejeté`, « L'Assemblée nationale n'a pas adopté » ; `dateScrutin: 2026-05-13` (deuxième séance du mercredi 13 mai 2026). 59 votants, 58 exprimés, 22 pour, 36 contre, 1 abstention, 1 non-votant (la présidente de séance). Sort de l'amendement : « Rejeté », `dateSort 2026-05-13T22:47:44+02:00`. Scrutin demandé par la présidente du groupe Rassemblement National.
- **Étape** : navette. Le dossier `DLR5L17N54006` place la séance du 13 mai 2026 (`RUANR5L17S2026IDS30583`, celle du scrutin) en « 1ère lecture (1ère assemblée saisie) » à l'Assemblée. Ensuite : dépôt au Sénat le 2026-05-15 (texte n° 629), décision du Sénat « modifiée » le 2026-07-06, CMP (accord le 2026-07-17), lectures des conclusions à l'Assemblée le 2026-07-20 (scrutin 8421) et au Sénat le 2026-07-21, Conseil constitutionnel (saisine le 2026-07-23, « Conforme » le 2026-08-14), promulgation le 2026-08-18. Procédure accélérée engagée le 2026-05-12.
- **Suite** : le même jour, le texte entier n'est ni tombé ni retiré ; il a été adopté (scrutin 6645 du 2026-05-13, « l'ensemble de la proposition de loi… (première lecture) », adopté par 42 pour, 11 contre ; décision « adoptée » dans le dossier ; T.A. n° 286).
- **Auteur (de l'amendement voté)** : `typeAuteur: Député`, `acteurRef PA795136` = M. Jean-François Coulomme, `groupePolitiqueRef PO845413` = La France insoumise - Nouveau Front Populaire ; `dateDepot 2026-05-07` (page : « Déposé le jeudi 7 mai 2026 »). Son mandat de groupe LFI-NFP (PM845480) court depuis le 2024-07-19, sans fin.
- **Pour mémoire, auteur du texte** (si le champ visait la proposition de loi et non l'amendement) : M. Jean-Pierre Vigier (PA607090), député, groupe Droite Républicaine le jour du dépôt, proposition de loi n° 2595 déposée le 2026-03-27 ; il est aussi rapporteur de la commission.
- **Commission saisie au fond** : PO419865, « Commission du développement durable et de l'aménagement du territoire » (renvoi le 2026-03-27 ; rapport n° 2755 le 2026-05-06).
- **Orateurs** (vote dans `VTANR5L17V6615.json`, groupe d'après les mandats de groupe actifs le 2026-05-13 ; aucune mise au point enregistrée, ni dans le JSON ni sur la page) :
  - Alexis Jolly (PA794030) : contre, Rassemblement National (PO845401), vote personnel (`parDelegation: false`).
  - Jean-Pierre Vigier (PA607090) : contre, Droite Républicaine (PO845425), `parDelegation: false`.
  - Marie Pochon (PA793664) : pour, Écologiste et Social (PO845439), `parDelegation: false`.
  - Sylvie Ferrer (PA794870) : pour, La France insoumise - Nouveau Front Populaire (PO845413), `parDelegation: false` ; elle est aussi cosignataire de l'amendement n° 83.
