# Relevé indépendant des votes : sources et preuves

Relevé effectué le 2026-12-22, uniquement à partir de data.assemblee-nationale.fr et www.assemblee-nationale.fr. Fichiers téléchargés dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releve-v13-donnees/`, scripts de lecture dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releve-v13-outils/`.

## URL utilisées

| Source | URL | SHA-256 du fichier reçu |
|---|---|---|
| Scrutins, 17e législature (open data) | https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip | 152a4d4fcc024baa2bdc0fab007a44c9f31dd41fb7421380599138c1d077359a |
| Dossiers législatifs, 17e législature (open data) | https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip | 48eba4398936ad18d2061ff2617c33ff682f8542410af1f18cff4901b4423a8c |
| Acteurs, mandats, organes (historique, open data) | https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip | a395cae042713e54cafcf7bc2d65669b59c7ba85d3858ba3e6789d545a7ef528 |
| Page du scrutin 4813 | https://www.assemblee-nationale.fr/dyn/17/scrutins/4813 | 5f1986118919e25cf009a65a46f40c9b98287cd09f22511569c3a53ed033e1a4 |
| Page du scrutin 6525 | https://www.assemblee-nationale.fr/dyn/17/scrutins/6525 | df0b9725a5bf072eaab014a80f0ebd14ecf037aa980acb50b897516038dc3098 |

Fichiers lus dans les archives : `json/VTANR5L17V4813.json`, `json/VTANR5L17V6525.json` (scrutins) ; `json/dossierParlementaire/DLR5L17N52100.json`, `json/dossierParlementaire/DLR5L17N52820.json`, `json/document/PRJLSNR5S459B0630.json`, `PRJLANR5L17B1641.json`, `PRJLANR5L17BTC2233.json`, `PNREANR5L17B1860.json`, `PNREANR5L17BTC2251.json` (dossiers) ; `json/acteur/PA….json` et `json/organe/PO….json` cités ci-dessous (AMO).

---

## Scrutin 4813

**Fichier du scrutin** (VTANR5L17V4813) : `dateScrutin` 2025-12-17 ; `seanceRef` RUANR5L17S2026IDS30062 ; scrutin public ordinaire, majorité absolue des suffrages exprimés ; `titre` « l'article 35 (examen prioritaire) du projet de loi relatif à l'organisation des jeux Olympiques et Paralympiques de 2030 (première lecture). » ; `sort.code` « adopté » ; 105 votants, 103 exprimés, 64 pour, 39 contre, 2 abstentions. Demandeur : présidente du groupe « Rassemblement National ». Le champ `objet.dossierLegislatif` est vide dans le fichier du scrutin : le rattachement au dossier se fait par le titre et par la séance (voir plus bas).

**Page du scrutin** : « Deuxième séance du mercredi 17 décembre 2025 », « Scrutin public n°4813 sur l'article 35 (examen prioritaire) du projet de loi relatif à l'organisation des jeux Olympiques et Paralympiques de 2030 (première lecture). », « L'Assemblée nationale a adopté », 64 pour, 39 contre, 2 abstentions. Mises au point : Mme Virginie Duby-Muller (PA608826) et Mme Christelle Minard (PA643104) « ont indiqué avoir voulu voter pour ». Aucun des quatre orateurs n'est concerné.

| Champ | Réponse | Preuve |
|---|---|---|
| objet | article | Titre du scrutin : vote sur « l'article 35 » du projet de loi, pas sur l'ensemble. |
| issue | adopte | `sort.code` « adopté » ; page : « L'Assemblée nationale a adopté ». |
| date | 2025-12-17 | `dateScrutin` ; page : « mercredi 17 décembre 2025 ». |
| etape | navette | Article adopté dans un texte dont le Sénat devait encore voter la version finale : après la 1re lecture à l'Assemblée, CMP (accord le 2026-01-28), puis vote du Sénat sur le texte de la CMP le 2026-02-05 (acte L17-VD230339DEC). |
| suite | null | Le texte n'est ni tombé ni retiré le 2025-12-17 : la discussion en séance continue le 2025-12-18 (trois séances) et le 2026-01-13, date de l'adoption de l'ensemble (acte L17-VD229809DEC, vote VTANR5L17V4963, « modifié »). |
| auteur.type | gouvernement | Dossier DLR5L17N52100 : procédure « Projet de loi ordinaire » ; texte initial PRJLSNR5S459B0630, classe « Projet de loi ». |
| auteur.nom | François Bayrou | Texte initial PRJLSNR5S459B0630 : `auteurs` = acteur PA410 (qualité « auteur ») ; PA410 = M. François Bayrou, mandat MINISTERE « Premier ministre » (PO855062) du 2024-12-14 au 2025-09-09, membre de l'organe GOUVERNEMENT PO855052. Initiateur du dossier : PA410. Cosignataire : PA855047, Mme Marie Barsacq, ministre des sports, de la jeunesse et de la vie associative (cosignature 2025-05-15). |
| auteur.groupe | null | Un membre du Gouvernement n'appartient à aucun groupe parlementaire. Le seul organe de l'auteur le jour du dépôt est PO855052, `libelle` « Gouvernement » (`libelleAbrege` « BAYROU »), qui n'est pas un groupe politique. Valeur laissée à null plutôt que de forcer « Gouvernement ». |
| auteur.depot | 2025-05-15 | Texte PRJLSNR5S459B0630 : `dateDepot` 2025-05-15, « 1er dépôt d'une initiative » au Sénat (acte L17-VD225881DI). Transmission à l'Assemblée après adoption par le Sénat : texte PRJLANR5L17B1641, `dateDepot` 2025-06-25 (« Dépôt d'une initiative en navette »). |
| commission | commission des affaires culturelles et de l'éducation | Acte L17-VD226848CFS « Renvoi en commission au fond », 2025-06-25, organe PO419604 ; `libelleEdition` de PO419604 : « de la commission des affaires culturelles et de l'éducation » (le libellé entier est « Commission des affaires culturelles et de l'éducation »). Saisies pour avis : PO419610, PO419865, PO59051, PO59048. |

**Orateurs** (vote nominatif lu dans le fichier du scrutin, aucun par délégation ; groupe = mandat GP actif le 2025-12-17 dans AMO, identique à l'organe du groupe dans le fichier du scrutin et sur la page) :

| Orateur | Acteur | Vote | Groupe le 2025-12-17 | Mandat GP |
|---|---|---|---|---|
| Florent Boudié | PA606507 | pour | Ensemble pour la République (PO845407) | 2024-07-19 → 2026-07-19 |
| Marie-José Allemand | PA840665 | contre | Socialistes et apparentés (PO845419) | depuis 2024-07-19 |
| Yoann Gillet | PA793832 | pour | Rassemblement National (PO845401) | depuis 2024-07-19 |
| Élisa Martin | PA342384 | contre | La France insoumise - Nouveau Front Populaire (PO845413) | depuis 2024-07-19 |

**Où en était le texte** : projet de loi du Gouvernement, déposé au Sénat le 2025-05-15, procédure accélérée engagée le même jour ; adopté par le Sénat le 2025-06-24 ; transmis à l'Assemblée le 2025-06-25 (1re lecture, 2e assemblée saisie) ; texte de la commission déposé le 2025-12-10 (PRJLANR5L17BTC2233) ; discussion en séance du 2025-12-15 au 2026-01-13 ; ensemble adopté le 2026-01-13 (« modifié », TA 211). Puis CMP convoquée le 2026-01-15, accord le 2026-01-28 ; conclusions adoptées par l'Assemblée le 2026-02-03 (scrutin 5296) et par le Sénat le 2026-02-05 ; Conseil constitutionnel saisi par soixante députés au moins le 2026-02-19, décision n° 2026-902 DC du 2026-03-20 (« Conforme avec réserve ») ; loi promulguée le 2026-03-20, JO du 2026-03-21. Au moment du scrutin 4813, le texte était donc en 1re lecture à l'Assemblée, deuxième assemblée saisie, sous procédure accélérée.

---

## Scrutin 6525

**Fichier du scrutin** (VTANR5L17V6525) : `dateScrutin` 2026-05-11 ; `seanceRef` RUANR5L17S2026IDS30579 ; scrutin public ordinaire ; `titre` « l'article unique de la proposition de résolution européenne visant à condamner la dérive illibérale et autoritaire du gouvernement géorgien et à réaffirmer notre soutien au destin européen de la Géorgie. » ; `objet.dossierLegislatif.dossierRef` DLR5L17N52820 ; `sort.code` « adopté » ; 97 votants, 96 exprimés, 68 pour, 28 contre, 1 abstention. Demandeur : président du groupe « Ensemble pour la République ». Aucune mise au point.

**Page du scrutin** : « Deuxième séance du lundi 11 mai 2026 », même intitulé, « L'Assemblée nationale a adopté », 68 pour, 28 contre, 1 abstention ; rubrique « Mises au point » vide.

| Champ | Réponse | Preuve |
|---|---|---|
| objet | resolution | Vote sur l'article unique d'une proposition de résolution européenne : il vaut adoption de la résolution entière. Le dossier DLR5L17N52820 le confirme : l'acte « Décision » L17-VD231888DEC du 2026-05-11 cite ce scrutin (`voteRefs` VTANR5L17V6525), `statutConclusion` « adoptée », texte adopté RIONANR5L17BTA0282 (résolution). Seule lecture concurrente : « article », au mot près du titre du scrutin ; elle est écartée parce que l'article unique est la résolution entière. |
| issue | adopte | `sort.code` « adopté » ; page : « L'Assemblée nationale a adopté » ; dossier : « adoptée ». |
| date | 2026-05-11 | `dateScrutin` ; page : « lundi 11 mai 2026 ». |
| etape | aucune | Résolution (procédure « Résolution », code 8, lecture unique à l'Assemblée) : rien ne part au Sénat (`senatChemin` null, aucun acte au Sénat). |
| suite | null | Le texte n'est ni tombé ni retiré : il est adopté le jour même par ce scrutin. |
| auteur.type | depute | Texte PNREANR5L17B1860 : `auteurs` = acteur PA345722, qualité « auteur » ; initiateur du dossier : PA345722. |
| auteur.nom | Constance Le Grip | PA345722 = Mme Constance Le Grip ; notice du texte de la commission (PNREANR5L17BTC2251) : « proposition de résolution européenne de Mme Constance Le Grip et plusieurs de ses collègues ». Les cosignataires (cosignatures datées du 2026-04-01) ne sont pas auteurs. |
| auteur.groupe | Ensemble pour la République | Mandat GP de PA345722 actif le 2025-09-24 : PO845407 « Ensemble pour la République », depuis le 2024-07-19, qualité « Membre apparenté » (apparentée au groupe, non membre au sens strict). |
| auteur.depot | 2025-09-24 | Texte PNREANR5L17B1860 : `dateDepot` 2025-09-24 ; acte L17-VD227842DI « 1er dépôt d'une initiative ». |
| commission | commission des affaires étrangères | Acte L17-VD229175CFS « Renvoi en commission au fond », 2025-12-03, organe PO59047 ; `libelleEdition` de PO59047 : « de la commission des affaires étrangères ». Avant cela, renvoi préalable à la commission des affaires européennes (PO415287, acte L17-VD227843RPS du 2025-09-24, rapport et texte adopté le 2025-12-03) : ce n'est pas la commission saisie au fond. |

**Orateurs** (vote nominatif lu dans le fichier du scrutin, aucun par délégation ; groupe = mandat GP actif le 2026-05-11 dans AMO, identique à l'organe du groupe dans le fichier du scrutin et sur la page) :

| Orateur | Acteur | Vote | Groupe le 2026-05-11 | Mandat GP |
|---|---|---|---|---|
| Carole Guillerm | PA721612 | pour | Les Démocrates (PO845454) | depuis 2026-03-28 (non inscrite le 2026-03-27) |
| Charlotte Parmentier-Lecocq | PA720480 | pour | Horizons & Indépendants (PO845470) | depuis 2026-03-28 (retour à l'Assemblée ; non inscrite le 2026-03-27) |
| Maxime Michelet | PA841395 | contre | Union des droites pour la République (PO872880) | depuis 2025-09-05 (auparavant organe PO847173 « UDR ») |
| Nadège Abomangoli | PA795228 | contre | La France insoumise - Nouveau Front Populaire (PO845413) | depuis 2024-07-19 |

**Où en était le texte** : proposition de résolution européenne déposée le 2025-09-24 ; renvoi préalable à la commission des affaires européennes, qui adopte un texte le 2025-12-03 (PNREANR5L17BTC2205) ; renvoi au fond à la commission des affaires étrangères le 2025-12-03, qui adopte son texte le 2025-12-17 (PNREANR5L17BTC2251) ; discussion en séance le 2026-05-11 (deux séances) ; adoptée le même jour par ce scrutin (TA 282). Lecture unique : rien n'est transmis au Sénat.

---

## Points d'incertitude

- **4813, auteur.groupe** : laissé à null, car l'auteur (Premier ministre) n'a pas de groupe parlementaire. Si la grille attend un organe, le seul possible est PO855052 « Gouvernement ».
- **4813, auteur.depot** : 2025-05-15 (premier dépôt, au Sénat). Si la grille attend le dépôt à l'Assemblée, la date est 2025-06-25.
- **6525, objet** : « resolution » (vote sur l'article unique = adoption de la résolution, confirmé par le dossier). Le titre du scrutin, pris à la lettre, dirait « article ».
