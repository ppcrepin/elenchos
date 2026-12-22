# Sources et preuves — relevé r1

Relevé fait le 2026-12-22, uniquement sur data.assemblee-nationale.fr et www.assemblee-nationale.fr.

## Fichiers et pages utilisés

Open data (https://data.assemblee-nationale.fr/static/openData/repository/17/…) :
- `loi/scrutins/Scrutins.json.zip` — un fichier `VTANR5L17V<n>.json` par scrutin (titre, sort, date, séance, votes nominatifs, mises au point).
- `loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip` — dossiers (`DLR5L17N…`) et documents (auteur, date de dépôt).
- `loi/amendements_div_legis/Amendements.json.zip` — amendements (premier signataire, groupe, date de dépôt, sort, séance).
- `amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip` — acteurs (mandats de groupe datés) et organes (libellé, `libelleEdition`).

Site :
- Pages des scrutins : https://www.assemblee-nationale.fr/dyn/17/scrutins/<n> pour 8856, 10285, 8611, 6023, 3274, 9794, 3261, 7438, 10102. Titre, décompte et issue identiques à l'open data pour les neuf.
- Comptes rendus : https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2025-2026/deuxieme-seance-du-jeudi-30-octobre-2025 ; …/troisieme-seance-du-jeudi-30-octobre-2025 ; …/premiere-seance-du-lundi-22-juin-2026.
- Amendements : https://www.assemblee-nationale.fr/dyn/17/amendements/2915/AN/18 et …/2915/AN/94 (pages chargées ; la preuve retenue vient de l'open data et du compte rendu).

## Méthode commune

- Vote d'un orateur : sa position dans `ventilationVotes` du fichier du scrutin. Aucun des 36 orateurs ne figure dans `miseAuPoint`.
- Groupe d'un orateur le jour de la séance : groupe sous lequel il est rangé dans le scrutin, recoupé avec son mandat de groupe (type GP) en cours à la date du scrutin dans AMO30. Les deux concordent pour les 36.
- Groupe de l'auteur le jour du dépôt : mandat GP en cours à la date de dépôt (AMO30), recoupé avec `groupePolitiqueRef` pour les amendements.
- Commission : `libelleEdition` de l'organe saisi au fond à l'Assemblée (acte `AN1-COM-FOND` du dossier), sans « de la ».
- Projet de loi : type « gouvernement », nom = l'auteur du document dans l'open data (le Premier ministre), groupe null, dépôt = premier dépôt du texte (au Sénat quand le Sénat est saisi en premier). Amendement du Gouvernement : le signataire est l'organe « Gouvernement », sans personne nommée ; nom « Gouvernement », groupe null.

## Par scrutin

### 8856 — 2026-10-16
- Titre : amendement n° 1077 de Mme Maximi après l'article 4 du PLF 2027 (première lecture). Sort : rejeté (32 pour, 69 contre). Séance RUANR5L17S2027IDS30948.
- Amendement I-1077 (`AMANR5L17PO838901B3210P1D1N001077`) : premier signataire Marianne Maximi (PA794686), groupe PO845413 La France insoumise - Nouveau Front Populaire, déposé le 2026-10-08, sort « Rejeté », même séance. Trois autres amendements portent le numéro 1077 dans ce dossier (commission, seconde partie, nouvelle lecture) : écartés, ni la séance ni l'article ne correspondent.
- Étape : aucune (amendement rejeté). Où en était le texte : dossier DLR5L17N54629, première lecture à l'Assemblée ; texte rejeté le 2026-11-04, transmis au Sénat, CMP en désaccord le 2026-12-09, nouvelle lecture en cours.
- Commission au fond : PO59048, libelleEdition « de la commission des finances ».
- Orateurs : Corbière pour (Écologiste et Social) ; Le Coq pour (LFI-NFP) ; Labaronne contre (EPR) ; Mattei contre (Les Démocrates).

### 10285 — 2026-12-02
- Titre : l'ensemble de la proposition de loi autorisant le diagnostic préimplantatoire des aneuploïdies (première lecture). Sort : adopté (121 pour, 26 contre).
- Dossier DLR5L17N55079. Document PIONANR5L17B3314 : auteure Constance de Pélichy (PA841359), dépôt 2026-10-13 ; groupe à cette date : Libertés, Indépendants, Outre-mer et Territoires (mandat depuis le 2024-07-30).
- Étape : navette. Acte `AN1-DEBATS-DEC` « adoptée » avec ce scrutin, puis dépôt au Sénat le 2026-12-03 (première lecture au Sénat, pas encore votée).
- Commission au fond : PO420120, « de la commission des affaires sociales ».
- Orateurs : Bentz contre (RN) ; Dubré-Chirat pour (EPR) ; Hetzel contre (Droite Républicaine) ; Gervais pour (Les Démocrates, mandat depuis le 2026-04-28).

### 8611 — 2026-10-08
- Titre : proposition de résolution visant à refonder l'espace Schengen (article 34-1 de la Constitution). Sort : rejeté (144 pour, 199 contre).
- Dossier DLR5L17N54847 (procédure « Résolution Article 34-1 », lecture unique). Document PNREANR5L17B3119 : auteure Manon Bouquin (PA841131), dépôt 2026-09-10 ; groupe à cette date : Rassemblement National (mandat du 2024-07-19 au 2026-09-30, donc clos avant le vote ; c'est bien le groupe du jour du dépôt).
- Étape : aucune (résolution). Texte : rejeté en lecture unique, pas de navette.
- Commission au fond : aucune dans le dossier (dépôt puis séance, sans acte de commission) ; valeur null.
- Orateurs : Karamanli contre (Socialistes et apparentés) ; Bloch pour (Union des droites pour la République) ; Castellani contre (LIOT) ; Bonnet pour (Droite Républicaine).

### 6023 — 2026-04-07
- Titre : l'ensemble du projet de loi relatif à la lutte contre les fraudes sociales et fiscales (première lecture). Scrutin solennel. Sort : adopté (363 pour, 194 contre).
- Dossier DLR5L17N52985. Document PRJLSNR5S479B0024 : auteur Sébastien Lecornu (Premier ministre), premier dépôt au Sénat le 2025-10-14 ; transmis à l'Assemblée le 2025-11-18 (PRJLANR5L17B2115).
- Étape : navette. Le texte, adopté par le Sénat le 2025-11-18, est « modifié » par l'Assemblée avec ce scrutin ; CMP convoquée le 2026-04-08, accord le 2026-04-29 ; conclusions votées par l'Assemblée le 2026-05-05 et par le Sénat le 2026-05-11 (le Sénat devait donc encore voter). Loi promulguée le 2026-06-25.
- Commission au fond : PO420120, « de la commission des affaires sociales » (finances saisie pour avis).
- Orateurs : Maurel contre (Gauche Démocrate et Républicaine) ; Dessigny pour (RN) ; Colin-Oesterlé pour (Horizons & Indépendants, membre apparentée) ; Taillé-Polian contre (Écologiste et Social, vote par délégation).

### 3274 — 2025-10-30
- Titre : l'article premier de la proposition de loi relative à la gratuité des parkings d'hôpitaux publics (première lecture). Sort : rejeté (134 pour, 144 contre). Le fichier du scrutin ne porte pas de référence de dossier ; dossier retrouvé par le titre : DLR5L17N52776.
- Document PIONANR5L17B1826 : auteur Thierry Frappé (PA794678), dépôt 2025-09-16 ; groupe : Rassemblement National.
- Étape : aucune (article rejeté). Suite : null. Compte rendu de la troisième séance du 30 octobre 2025 : après le rejet de l'article 1er, examen des amendements après l'article 1er, puis « La suite de la discussion est renvoyée à une prochaine séance », séance levée à minuit. Ni retrait ni rejet du texte ce jour-là ; le dossier ne porte aucune décision ni retrait, et le texte n'a pas été transmis au Sénat.
- Commission au fond : PO420120, « de la commission des affaires sociales ».
- Orateurs : de Pélichy contre (LIOT) ; Dubré-Chirat contre (EPR) ; Fayssat pour (Union des droites pour la République) ; Frappé pour (RN).

### 9794 — 2026-11-10
- Titre : amendement n° 358 du Gouvernement et amendements identiques de suppression de l'article 16 bis du projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité (première lecture). Sort : adopté (69 pour, 37 contre).
- Amendement `AMANR5L17PO838901BTC1779P0D1N000358` : typeAuteur « Gouvernement » (PO873634), libellé « le Gouvernement », déposé le 2026-10-03, sort « Adopté », séance RUANR5L17S2027IDS30990. (Un CS358 de commission, d'un député, porte le même numéro : écarté.)
- Étape : navette. Dossier DLR5L17N50731 : texte venu du Sénat, « modifié » par l'Assemblée le 2026-11-17, CMP convoquée le 2026-11-24, accord le 2026-12-11 ; le Sénat devait encore voter le texte après ce scrutin.
- Commission au fond : PO866672, libelleEdition « de la commission spéciale chargée d'examiner le projet de loi relatif à la résilience des infrastructures critiques et au renforcement de la cybersécurité ».
- Orateurs : Hervieu contre (Écologiste et Social) ; Latombe pour (Les Démocrates) ; Pilato contre (LFI-NFP) ; Thiébaut pour (Horizons & Indépendants).

### 3261 — 2025-10-30
- Titre : amendement de suppression n° 2 de M. Christophle et amendements identiques à l'article unique de la proposition de loi visant au rétablissement du délit de séjour irrégulier (première lecture). Sort : adopté (209 pour, 169 contre). Pas de référence de dossier dans le scrutin ; dossier retrouvé par le titre : DLR5L17N52801 (texte PIONANR5L17B1839, déposé le 2025-09-16 par Sylvie Josserand).
- Amendement `AMANR5L17PO838901B1839P0D1N000002` : premier signataire Paul Christophle (PA840903), groupe Socialistes et apparentés, déposé le 2025-10-22, sort « Adopté », séance RUANR5L17S2026IDS29855. (Le CL2 de commission, du même auteur, date du 2025-10-16 : écarté.)
- Étape : aucune (amendement adopté dans un texte jamais transmis au Sénat).
- Suite : texte_retire. Compte rendu de la deuxième séance du 30 octobre 2025 : « (Les amendements identiques nos 2, 4, 6, 11, 44, 76 et 86 sont adoptés ; en conséquence, l'article unique est supprimé.) », le président : « nous poursuivons l'examen du texte », puis : « Monsieur le président, nous retirons notre texte. » et « Il est pris acte du retrait de la proposition de loi par son auteure en application de l'article 84, alinéa 2, du règlement. » Le dossier porte l'acte `AN1-RTRINI` « Retrait d'une initiative » du 2025-10-30 et aucune décision de rejet.
- Commission au fond : PO59051, « de la commission des lois ».
- Orateurs : Faucillon pour (Gauche Démocrate et Républicaine) ; Vigier contre (Droite Républicaine) ; Le Pen contre (RN) ; Ramos pour (Les Démocrates).

### 7438 — 2026-06-22
- Titre : « l'amendement n° 18 de M. Bentz et les amendements identiques suivants de suppression de l'article 2 de la proposition de loi relative au droit à l'aide à mourir (nouvelle lecture) ». Sort : rejeté (78 pour, 103 contre).
- **Écart entre le titre du scrutin et l'amendement.** L'amendement n° 18 de cette séance (`AMANR5L17PO838901BTC2915P0D1N000018`, article 2, « Supprimer cet article. », séance RUANR5L17S2026IDS30758, sort « Rejeté ») a pour premier signataire Patrick Hetzel (PA608416), groupe PO845425 Droite Républicaine, déposé le 2026-06-11. L'amendement identique de Christophe Bentz est le n° 94 (RN, déposé le 2026-06-11). Compte rendu de la première séance du 22 juin 2026 : « plusieurs amendements identiques, nos 18, 94, 607, 801, 831, 1123, 1267, 1383 et 1499 […] La parole est à M. Patrick Hetzel, pour soutenir l'amendement n° 18. » La feuille demande le premier signataire de ce qui est voté : réponse retenue Hetzel (n° 18). Si l'on suit le nom du titre : Christophe Bentz, Rassemblement National, 2026-06-11.
- Étape : aucune (amendement rejeté). Texte : dossier DLR5L17N51670, nouvelle lecture à l'Assemblée après échec de la CMP ; adopté le 2026-06-30, rejeté par le Sénat le 2026-07-07, lecture définitive le 2026-07-15, loi promulguée le 2026-08-18.
- Commission au fond : PO420120, « de la commission des affaires sociales ».
- Orateurs : Potier pour (Socialistes et apparentés) ; Pollet pour (RN) ; Feld contre (LFI-NFP) ; Rousseau contre (Écologiste et Social).

### 10102 — 2026-11-24
- Titre : l'ensemble du projet de loi visant la relance et la décentralisation du logement (première lecture). Scrutin solennel. Sort : adopté (362 pour, 118 contre, 50 abstentions).
- Dossier DLR5L17N54608. Document PRJLSNR5S479B0801 : auteur Sébastien Lecornu (Premier ministre), premier dépôt au Sénat le 2026-06-25 ; transmis à l'Assemblée le 2026-07-09 (PRJLANR5L17B3058).
- Étape : navette. Texte adopté par le Sénat le 2026-07-08, « modifié » par l'Assemblée avec ce scrutin ; CMP en désaccord le 2026-12-04 ; nouvelle lecture en cours à l'Assemblée, le Sénat doit encore voter.
- Commission au fond : PO419610, « de la commission des affaires économiques ».
- Mises au point au scrutin : cinq députés, aucun des quatre orateurs.
- Orateurs : Tavernier contre (Écologiste et Social) ; Rey-Rinchet pour (Droite Républicaine, membre apparentée depuis le 2026-04-22) ; Lebec pour (EPR) ; Peu contre (Gauche Démocrate et Républicaine).

## Points incertains

- 7438, auteur : titre du scrutin et amendement n° 18 ne désignent pas le même député (voir ci-dessus).
- 8611, commission : null faute de commission saisie ; la feuille ne prévoit pas ce cas.
- 6023 et 10102, auteur : nom (Premier ministre plutôt que « Gouvernement ») et date de dépôt (premier dépôt au Sénat plutôt que transmission à l'Assemblée, 2025-11-18 et 2026-07-09) sont des choix de lecture de la feuille.
- 9794, étape : « navette » parce que le Sénat devait encore voter le texte de la CMP ; la mesure adoptée est une suppression d'article.
