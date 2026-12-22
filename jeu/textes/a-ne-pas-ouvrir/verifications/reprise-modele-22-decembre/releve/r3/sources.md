# Sources et preuves — relevé r3

## Fichiers utilisés (open data, téléchargés le 2026-12-22)
- Scrutins : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip (fichiers `VTANR5L17V<num>.json`)
- Dossiers législatifs : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip
- Acteurs, mandats, organes (historique) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip
- Amendements : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/amendements_div_legis/Amendements.json.zip
- Pages des scrutins : https://www.assemblee-nationale.fr/dyn/17/scrutins/<num> (les dix)
- Page de dossier : https://www.assemblee-nationale.fr/dyn/17/dossiers/monopoles_economiques_medias_17e

## Méthode
- Objet, issue, date : champs `titre`, `sort.code`, `dateScrutin` du fichier du scrutin ; issue recoupée avec la page web (« a adopté » / « n'a pas adopté »).
- Vote de chaque orateur : `ventilationVotes…decompteNominatif` (aucun vote par délégation, aucune mise au point concernant un orateur) ; recoupé avec la page web du scrutin : les 40 votes concordent.
- Groupe le jour de la séance : mandat de type GP de l'acteur couvrant la date, libellé (`libelle`) de l'organe ; identique à l'organe sous lequel le vote est ventilé.
- Auteur d'un amendement : `signataires.auteur` de l'amendement de séance (préfixe d'organe AN, texte de la commission), groupe = `groupePolitiqueRef` et mandat GP à `cycleDeVie.dateDepot`.
- Auteur d'un texte : `initiateur` du dossier, date de l'acte de premier dépôt, mandat GP à cette date.
- Commission : organe de l'acte `AN…-COM-FOND`, champ `libelleEdition` sans « de la ».
- Étape : règle de la feuille, à partir de la chronologie du dossier.

## Par scrutin

### 5384 — 2026-02-12, rejeté (pour 66, contre 91)
- Titre : amendement n° 8 de M. Ballard et identiques, suppression de l'article premier, PPL monopoles économiques dans les médias (1re lecture). Dossier DLR5L17N53329 (séance RUANR5L17S2026IDS30263 listée dans le dossier).
- Amendement `AMANR5L17PO838901BTC2429P0D1N000008` : Philippe Ballard (PA794562), Rassemblement National, dépôt 2026-02-06, sort Rejeté.
- Commission au fond : PO419604, libelleEdition « de la commission des affaires culturelles et de l'éducation ».
- État du texte : PPL de Sophie Taillé-Polian déposée le 2025-12-09 (n° 2216) ; discussion du 2026-02-12 sans acte de décision dans le dossier, aucune mention de retrait sur la page du dossier : examen non achevé. Suite : null. Étape : aucune (amendement rejeté).
- Orateurs : Hervieu contre (Socialistes et apparentés) ; Michelet pour (Union des droites pour la République) ; Tryzna pour (Droite Républicaine, mandat depuis le 2025-11-14) ; Sanquer contre (LIOT).

### 4746 — 2025-12-11, rejeté (pour 30, contre 102)
- Titre : amendement de suppression n° 1 de M. Pauget et identiques, article premier, PPL renouvellement automatique des titres de séjour de longue durée (1re lecture). Dossier DLR5L17N52749.
- Amendement `AMANR5L17PO838901BTC2199P0D1N000001` : Éric Pauget (PA718784), Droite Républicaine, dépôt 2025-12-03, sort Rejeté. (L'amendement CL1 de commission, déposé le 2025-11-25, n'est pas celui du scrutin.)
- Commission : PO59051, libelleEdition « de la commission des lois ».
- État du texte : adopté en 1re lecture le même jour (scrutin 4754), transmis au Sénat le 2025-12-12. Étape : aucune (amendement rejeté). Suite : null.
- Orateurs : Capdevielle contre (Socialistes et apparentés) ; Mansouri pour (Union des droites pour la République) ; Gery pour (Rassemblement National) ; Lenormand contre (LIOT).

### 2257 — 2025-06-05, adopté (pour 198, contre 35)
- Titre : proposition de résolution visant à abroger la loi n° 2023-270 (réforme des retraites). Dossier DLR5L17N51999, procédure « Résolution Article 34-1 », lecture unique.
- Auteur : Stéphane Peu (PA721270), Gauche Démocrate et Républicaine (membre et président), dépôt 2025-04-29 (n° 1352).
- Commission : aucune dans le dossier (pas d'acte de commission pour une résolution de l'article 34-1) : valeur null.
- Étape : aucune (résolution). Suite : null.
- Orateurs : Poussier-Winsback contre (Horizons & Indépendants) ; Panot pour (LFI-NFP) ; Peu pour (GDR) ; Michoux contre — groupe : organe PO847173, dont le libellé à cette date est « UDR » (organe clos le 2025-09-04, remplacé par PO872880 « Union des droites pour la République »).
- Mises au point au scrutin : deux, aucune ne concerne un orateur.

### 7372 — 2026-06-11, adopté (pour 93, contre 44, abstentions 42)
- Titre : article premier de la PPL nationalisation d'ArcelorMittal France (2e lecture). Dossier DLR5L17N52977.
- Auteur du texte : Aurélie Trouvé (PA795164), La France insoumise - Nouveau Front Populaire, dépôt 2025-10-14 (n° 1950).
- Commission : PO59048, libelleEdition « de la commission des finances ».
- État du texte : adopté AN 1re lecture 2025-11-27, rejeté Sénat 2026-02-25, adopté AN 2e lecture le 2026-06-11 (scrutin 7380), déposé au Sénat le même jour, rejeté Sénat 2026-12-10, 3e lecture AN ouverte. Étape : navette. Suite : null.
- Orateurs : Mandon contre (Les Démocrates) ; Bloch contre (Union des droites pour la République) ; Sansu pour (GDR) ; Brun pour (Socialistes et apparentés, mandat jusqu'au 2026-09-16, donc en cours le jour du vote).

### 6900 — 2026-05-26, rejeté (pour 54, contre 168)
- Titre : amendement n° 2 de Mme Lebon et identique, suppression de l'article unique, projet de loi transposition de l'avenant n° 3 assurance chômage (2e lecture). Dossier DLR5L17N53981.
- Amendement `AMANR5L17PO838901BTC2809P0D1N000002` : Karine Lebon (PA774962), Gauche Démocrate et Républicaine, dépôt 2026-05-21, sort Rejeté. (L'amendement AS2 de commission, du 2026-05-19, n'est pas celui du scrutin.)
- Commission : PO420120, libelleEdition « de la commission des affaires sociales ».
- État du texte : projet déposé au Sénat ; adopté sans modification par l'AN en 2e lecture le 2026-06-02, promulgué le 2026-06-11. Étape : aucune (amendement rejeté). Suite : null.
- Orateurs : Clouet pour (LFI-NFP) ; Colin-Oesterlé contre (Horizons & Indépendants, apparentée) ; Viry contre (LIOT) ; Monnet pour (GDR).

### 6615 — 2026-05-13, rejeté (pour 22, contre 36, abstention 1)
- Titre : amendement n° 83 de M. Coulomme après l'article 6, PPL pour une montagne vivante et souveraine (1re lecture). Dossier DLR5L17N54006.
- Amendement n° 83 de séance (texte BTC2755) : Jean-François Coulomme (PA795136), La France insoumise - Nouveau Front Populaire, dépôt 2026-05-07, sort Rejeté. (Le CD83 de commission est un autre amendement.)
- Commission : PO419865, libelleEdition « de la commission du développement durable et de l'aménagement du territoire ».
- État du texte : adopté AN le même jour (scrutin 6645), puis Sénat, CMP, loi promulguée le 2026-08-18. Étape : aucune (amendement rejeté). Suite : null.
- Orateurs : Jolly contre (RN) ; Vigier contre (Droite Républicaine) ; Pochon pour (Écologiste et Social) ; Ferrer pour (LFI-NFP).

### 8308 — 2026-07-16, adopté (pour 93, contre 51, abstentions 8)
- Titre : amendement n° 362 de M. Arnaud Bonnet après l'article 11, projet de loi relatif à la protection des enfants (1re lecture). Dossier DLR5L17N54372.
- Amendement `AMANR5L17PO838901BTC3018P0D1N000362` : Arnaud Bonnet (PA841885), Écologiste et Social, dépôt 2026-07-09, sort Adopté. (Le CS362 de commission est un autre amendement.)
- Commission : PO883517, commission spéciale, libelleEdition « de la commission spéciale chargée d’examiner le projet de loi relatif à la protection des enfants » (apostrophe typographique de l'open data conservée).
- État du texte : 1re lecture AN, adopté le 2026-07-21 (scrutin 8430), transmis au Sénat le 2026-07-22 ; Sénat 2026-11-03, CMP, conclusions adoptées par l'AN le 2026-12-09. Étape : navette. Suite : null.
- Orateurs : Bonnet pour (Écologiste et Social) ; Gervais pour (Les Démocrates, mandat depuis le 2026-04-28) ; Blanc contre (RN) ; Monnet contre (GDR). Une mise au point, sans rapport avec les orateurs.

### 10090 — 2026-11-20, rejeté (pour 24, contre 48, abstention 1)
- Titre : amendement n° 762 (rect.) de M. Tavernier et identique, article 9, projet de loi relance et décentralisation du logement (1re lecture). Dossier DLR5L17N54608.
- Amendement `AMANR5L17PO838901BTC3188P0D1N000762` (numéro « 762 (Rect) ») : Boris Tavernier (PA841713), Écologiste et Social, `dateDepot` 2026-11-12, sort Rejeté. (Le CE762 de commission est un autre amendement.)
- Commission : PO419610, libelleEdition « de la commission des affaires économiques » (commission des finances saisie pour avis seulement).
- État du texte : projet venu du Sénat, modifié par l'AN le 2026-11-24, CMP, nouvelle lecture AN en décembre 2026. Étape : aucune (amendement rejeté). Suite : null.
- Orateurs : Le Meur contre (Ensemble pour la République) ; Echaniz pour (Socialistes et apparentés) ; Bentorki pour (LFI-NFP, mandat depuis le 2026-04-09) ; Létard contre (LIOT, mandat depuis le 2025-11-08).

### 6229 — 2026-04-15, adopté (pour 72, contre 47)
- Titre : article 5 de la PPL sécurité, rétention administrative et prévention des risques d'attentat (1re lecture). Dossier DLR5L17N53284.
- Auteur du texte : Charles Rodwell (PA795528), Ensemble pour la République, dépôt 2025-12-02 (n° 2180).
- Commission : PO59051, « de la commission des lois ».
- État du texte : 1re lecture AN, adopté le 2026-05-05 (scrutin 6318), transmis au Sénat le même jour ; puis CMP, Conseil constitutionnel, loi promulguée le 2026-07-27. Étape : navette. Suite : null.
- Orateurs : Rodwell pour (EPR) ; Balage El Mariky contre (Écologiste et Social) ; Taverne pour (RN) ; Houlié contre (Socialistes et apparentés, apparenté depuis le 2025-09-30).

### 3264 — 2025-10-30, rejeté (pour 149, contre 162, abstentions 4)
- Titre : article premier de la PPL étiquetage de l'origine des denrées alimentaires (1re lecture). Dossier DLR5L17N52787.
- Auteur du texte : Hélène Laporte (PA794354), Rassemblement National, dépôt 2025-09-16 (n° 1837).
- Commission : PO419610, « de la commission des affaires économiques ».
- État du texte : après le rejet de l'article premier, l'examen a continué (article 1er bis adopté, articles 2 et 3 rejetés), puis l'ensemble a été rejeté par scrutin le même jour (scrutin 3273, acte de décision « rejetée » du 2025-10-30) ; aucune transmission au Sénat. Étape : aucune.
- Suite : « texte_tombe » retenu parce que le texte entier a pris fin le jour même ; à noter qu'il s'agit d'un rejet par vote sur l'ensemble, et non d'une chute sans vote. Point incertain.
- Orateurs : de Pélichy contre (LIOT) ; Laporte pour (RN) ; Carbonnel pour (Union des droites pour la République, mandat depuis le 2025-10-14) ; Martineau contre (Les Démocrates).

## Points incertains
- 3264, suite : rejet par vote sur l'ensemble, classé « texte_tombe ».
- 2257, commission : aucune commission saisie, valeur null.
- 2257, groupe d'un orateur : libellé d'organe « UDR » à la date du vote (pas de libellé plus long dans l'open data pour cet organe).
- 10090, date de dépôt : celle du champ `dateDepot` de la version rectifiée.
