# Sources du relevé indépendant

Relevé fait le 2026-12-22, uniquement sur data.assemblee-nationale.fr et www.assemblee-nationale.fr. Données téléchargées dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releve-v12-donnees/`.

## Scrutin 3264 (17e législature)

### URL utilisées

- Page du scrutin : https://www.assemblee-nationale.fr/dyn/17/scrutins/3264
- Fichier du scrutin (open data) : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/scrutins/Scrutins.json.zip, fichier `json/VTANR5L17V3264.json`
- Vote sur l'ensemble du même texte, le même jour : https://www.assemblee-nationale.fr/dyn/17/scrutins/3273, et le même zip, fichier `json/VTANR5L17V3273.json`
- Dossier législatif (open data) : https://data.assemblee-nationale.fr/static/openData/repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip, fichiers `json/dossierParlementaire/DLR5L17N52787.json`, `json/document/PIONANR5L17B1837.json` (texte déposé) et `json/document/PIONANR5L17BTA0178.json` (texte rejeté en séance)
- Page du dossier législatif : https://www.assemblee-nationale.fr/dyn/17/dossiers/rendre_systematique_information_consommateur_origine_denrees_alimentaires_moyen_etiquetage_17e
- Acteurs et organes, historique (open data) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip, fichiers `json/acteur/PA794354.json`, `PA841359.json`, `PA841973.json`, `PA795100.json` et `json/organe/PO845401.json`, `PO845485.json`, `PO872880.json`, `PO845454.json`, `PO419610.json`
- Acteurs en exercice (open data, recherche des identifiants seulement) : https://data.assemblee-nationale.fr/static/openData/repository/17/amo/acteurs_mandats_organes_divises/AMO50_acteurs_mandats_organes_divises.json.zip. Pierre-Henri Carbonnel n'y figure pas. Son identifiant PA841973 vient du lien de son nom sur la page du scrutin (`/dyn/deputes/PA841973`), puis il a été lu dans AMO30.
- Une première adresse essayée pour AMO30 (`.../17/amo/tous_acteurs_tous_mandats_tous_organes_historique/...`) a répondu 404 et n'a rien fourni.

### Preuves, case par case

- **Objet : article.** Titre et objet du scrutin : « l'article premier de la proposition de loi visant à rendre systématique l'information du consommateur sur l'origine des denrées alimentaires par le moyen de l'étiquetage (première lecture) ». Champ `objet.dossierLegislatif` = null dans le fichier du scrutin. Le rattachement au dossier DLR5L17N52787 se fait par le titre, identique, et par la séance (`seanceRef` RUANR5L17S2026IDS29855, qui figure aussi parmi les séances du dossier).
- **Issue : rejete.** `sort.code` = « rejeté », annonce « L'Assemblée nationale n'a pas adopté ». 315 votants, 311 exprimés, 149 pour, 162 contre, 4 abstentions, 15 non-votants.
- **Date : 2025-10-30.** `dateScrutin` = 2025-10-30, deuxième séance du jeudi 30 octobre 2025.
- **Étape : aucune.** C'est un article rejeté.
  Où en était le texte : proposition de loi ordinaire en première lecture à l'Assemblée, qui en était la première assemblée saisie (acte AN1). Le texte entier a été rejeté le même jour par le scrutin 3273, sur l'ensemble (149 pour, 174 contre, 8 abstentions, « L'Assemblée nationale n'a pas adopté »). Dans le dossier, la décision est L17-VD228547DEC, `statutConclusion` « rejetée », voteRef VTANR5L17V3273, texte associé T.A. n° 178 (PIONANR5L17BTA0178, `statutAdoption` REJETSEANCE). Le dossier ne contient aucun acte au Sénat, et la page du dossier s'arrête à « Texte rejeté », jeudi 30 octobre 2025.
- **Suite : texte_tombe.** Le texte entier a été rejeté par un vote sur l'ensemble (scrutin 3273) le jour même du scrutin 3264. Ce n'est ni un retrait, ni une chute de procédure sans vote sur l'ensemble. J'ai classé ce rejet en « texte_tombe », la seule valeur de la feuille qui corresponde à un texte entier disparu le jour même.
- **Auteur : depute, Hélène Laporte, Rassemblement National, 2025-09-16.** Initiateur du dossier et seul « auteur » du document PIONANR5L17B1837 : PA794354 (Mme Hélène Laporte). Le texte compte 122 cosignataires, qui ont signé à partir du 2025-09-17. `dateDepot` = 2025-09-16 ; la page du dossier dit « déposée le mardi 16 septembre 2025 ». Groupe le jour du dépôt : mandat GP sur l'organe PO845401, du 2024-07-19 sans date de fin, libellé « Rassemblement National ». Elle était aussi rapporteure (nommée le 2025-10-08).
- **Commission : commission des affaires économiques.** Le dossier renvoie le texte au fond à PO419610 le 2025-09-16. Dans AMO30, son `libelleEdition` est « de la commission des affaires économiques » et son libellé « Commission des affaires économiques ». La page du dossier dit « Renvoyé(e) à la commission des affaires économiques ».
- **Orateurs.** Le vote vient de la ventilation nominative du fichier du scrutin. Le groupe est le mandat GP en cours le 2025-10-30, lu dans AMO30 ; c'est aussi le groupe sous lequel le scrutin range chaque vote. La page du scrutin donne la même chose, et ni le fichier ni la page ne signalent de mise au point pour ces quatre députés.

| Orateur | Acteur | Vote (fichier du scrutin) | Groupe ce jour-là (organe) |
|---|---|---|---|
| Constance de Pélichy | PA841359 | contres, mandat PM842939, place 478 | PO845485, Libertés, Indépendants, Outre-mer et Territoires (membre depuis le 2024-07-30) |
| Hélène Laporte | PA794354 | pours, mandat PM842960, place 100 | PO845401, Rassemblement National (membre depuis le 2024-07-19) |
| Pierre-Henri Carbonnel | PA841973 | pours, mandat PM873742, place 098 | PO872880, Union des droites pour la République (membre depuis le 2025-10-14 ; il siégeait à l'Assemblée depuis le 2025-10-12 et était non inscrit le 2025-10-13) |
| Éric Martineau | PA795100 | contres, mandat PM843335, place 351 | PO845454, Les Démocrates (membre depuis le 2024-07-19) |
