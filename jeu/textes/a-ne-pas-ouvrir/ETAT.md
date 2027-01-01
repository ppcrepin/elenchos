# État du travail de Contenu (textes du jeu)

*Dossier caché (D-070). Le porteur ne l'ouvre pas. Tenu à jour à chaque étape franchie, pour qu'un successeur reparte d'ici si la machine est remise à zéro.*

## 20 décembre 2026 — reprise à zéro, première passe faite

Le travail du 16 octobre (table de 70 cases, fiches des jours 1 à 23) avait été perdu avec le dossier de travail temporaire. Tout a été refait à partir de la méthode et des décisions du dépôt.

### Fait

1. **Stock relevé** (`releves/stock-2026-12-20.md`) : open data de la 17e législature téléchargé le 20 décembre 2026 (votes jusqu'au 18 décembre). 571 scrutins au stock brut sur 18 mois, environ 50 jours servables. Recommandation : options A (lever « deux par dossier » pour les lois de budget) et C (fenêtre de 24 mois pour cinq cases des côtés rares), B (écrire pendant le test) en filet.
2. **Table** (`table.md`, `table.json`) : 3 d'entrée, 56 jours, 4 de réserve, ordonnée par `outils/planifier.py` depuis `source/cases-prevues.json`. Contrôles du lot passés sur la table entière (`controles.md`), sauf C24 pour « Tradition ou changement » (5 textes, à confirmer).
3. **Fiches** des 3 textes d'entrée et des jours 1 à 11 (14 textes) : `source/lot-source.json` (la source, avec les notes et doutes), `lot-test.json` (le lot au format, état `provisoire`), `fiches.md` (lisible). Contrôles de FORMAT.md partie 7 : aucun bloquant ; à confirmer listés dans `controles.md`.
4. **Paquets de vérification** (`verifications/`) : annotation à l'aveugle (paquets A et B, clé séparée `annotation/cle.json`), relevé indépendant des votes (feuille et clé), liste pour le recoupement avec les essais. Les briefs qui nomment les modèles sont hors du dépôt (dossier de travail de l'orchestrateur, `contenu-briefs-verif.md`).

## 20 décembre 2026, soir — reprise par un second agent Contenu (même méthode, mêmes outils)

### Tranché sur le relevé indépendant des votes (`verifications/releve/ecarts.txt`, 31 écarts sur 14 scrutins)

- **Étape d'un amendement ou d'un article rejeté : `aucune`**, même si le texte reste en navette. C'est la table C9 de FORMAT.md (« amendement, rejeté : aucune »), reprise du second essai (annexe A, A.7, point 3) ; le serveur n'écrit « Le Sénat devait encore voter ce texte » que pour un adopté. Le releveur a relevé l'étape du texte : rien à changer (T05, T07, T08, T11, T13, T14).
- **Auteur d'un vote sur un amendement : le premier signataire de l'amendement**, nommé par le titre du scrutin, avec son groupe au dépôt (A.7, point 4 ; FORMAT.md, partie 3). Le releveur a relevé l'auteur du texte : rien à changer (T05, T07, T08, T10, T11, T13, T14).
- **Date de dépôt d'un amendement** : le releveur a donné celle du texte, qui ne convient pas. La date du vote reste mise en attendant (point 4 de « Reste à faire »).
- **Graphie courte des commissions** : pas une erreur (le lot garde le libellé complet de l'organe).
- **Scrutin 10316 (T13) : corrigé.** Vérifié à la source : le soir même, l'auteur a retiré la proposition de loi (compte rendu CRSANR5L17S2027O1N088, paragraphes 4250646 et 4250649). `suite` passe de `null` à `texte_retire` ; note ajoutée à la fiche. La clé `verifications/releve/cle-votes.json` n'est pas regénérée (paquets des jours 1 à 11 laissés tels quels) : elle garde l'ancienne réponse pour ce champ.

### Option C (fenêtre de 24 mois pour les cinq cases « à pourvoir ») : appliquée, arbitrage de l'équipe

Elle ne touche aucune décision validée : `projet.md` §8 ne fixe pas de durée (« pas de textes trop anciens ») ; le plan de D-064 (`docs/etape-6/plan-jeu-entier.md`, partie « Les textes ») écrit « remonter 12 à 18 mois », avec « Contenu confirmera ce chiffre » ; C27 (FORMAT.md) relève un vote de plus de 18 mois, à confirmer texte par texte. À dire au porteur au prochain point d'étape (pas une question) : cinq textes auront environ deux ans quand ils seront servis, au lieu des « 12 à 18 mois » annoncés.

### Recoupement avec les essais (`verifications/recoupement/resultat-2026-12-20.md`)

Six cases à remplacer : entrée 1 (T01, 7454), jour 3 (T06, 8279), jours 26 (7259), 27 (6770), 40 (5192), 46 (7987). Dossiers écartés pour tout nouveau candidat : Corse (DLR5L17N54218), troubles à l'ordre public (DLR5L17N53980, avec 8167), rave-parties (DLR5L17N51711, scrutin 6124), loi agricole (DLR5L17N54085, avec 8427), réseaux sociaux des mineurs (DLR5L17N53187), légitime défense (DLR5L17N51037). Les nouveaux candidats sont listés plus bas (« Nouveaux candidats, à recouper ») : ils repassent le recoupement.

### Fait (second agent), étape 1 : entrées et jours 1 à 11 corrigés ou remplacés

- **Remplacés** (fiches neuves, même identifiant) :
  - T01 (entrée 1) : impôt sur la fortune au-delà d'un million, scrutin 8856 (amendement rejeté, égalité ou mérite) ; l'ancien (Corse) recoupe un essai. Ce scrutin était au jour 23 ; il y est remplacé par 8797 (ancienne réserve 3, même tension, même sens, même issue).
  - T06 (jour 3) : suppression de l'interdiction d'affaiblir le chiffrement, scrutin 9794 (adopté, sécurité, sens 0) ; l'ancien recoupe les deux essais.
  - T07 (jour 4) : suppression du retour du délit de séjour irrégulier, scrutin 3261 (adopté, indépendance ou ouverture, sens 1), pris au jour 21 de la table ; l'ancien (cargos à voile) n'avait plus de raison attendue « pour » après la fidélité et l'annotation, et le débat n'en offrait pas.
  - T08 (jour 5) : scrutin 7438 (suppression de l'article 2, qui crée le droit), remplaçant conseillé par la vérification de fidélité. Auteur : le titre du scrutin nomme Christophe Bentz, l'open data donne le n° 18 à Patrick Hetzel (le n° 94, identique, est de Christophe Bentz) : auteur pris au titre du scrutin (A.7, point 4), **à trancher par l'orchestrateur**.
- **Corrigés** selon `verifications/fidelite/rapport-2026-12-20.md`, toutes ses corrections appliquées (textes de remplacement repris, deux à peine raccourcis pour tenir 90 caractères) : T02, T03, T04, T05, T09, T10, T11, T12, T13, T14 ; les sept dates de dépôt saisies. Détail dans les notes de chaque fiche (`fiches.md`).
- **Annotation à l'aveugle** (`verifications/annotation/ecarts.txt`, 7 écarts de valeur) : règle appliquée, la lecture de l'annotateur est retenue, puis A.7 point 6 (une inattendue de chaque côté ou aucune) :
  - T02 r4 → précaution (attendue) ; r2 (pratique) remplacée par une attendue (Nicole Dubré-Chirat) ;
  - T04 r4 → solidarité ; r4 et r2 remplacées (Emmanuel Maurel, attendue ; Jocelyn Dessigny, attendue) ;
  - T11 r4 → sécurité (attendue) ; r2 (pratique) remplacée par une attendue (Élisa Martin) ; ligne 2 réécrite (elle redisait r4) ;
  - T07 r1 et r4, T08 r2 et r4 : fiches remplacées.
- **« Supprimer » qui annonce le vote** : la forme reste celle de la convention 13 (le titre de toute mesure qui retire commence par « Supprimer », présentation B pour un amendement de suppression) ; c'est le mélange qui change. Jours 1 à 11 : 3 « Supprimer » adoptés (T06, T07, T10) pour 4 rejetés (T08, T11, T13, T14), au lieu de 1 pour 4. C21 (bloquant) tient sur chaque fenêtre de 28 jours de la table ; `planifier.py` le vérifie à chaque calcul.
- **Raison de droit lue « aucune valeur »** : règle gardée pour toutes les fiches : une raison de droit n'est jamais la raison attendue d'un côté ; elle ne sert que d'inattendue pratique.
- **Confirmations des contrôles « à confirmer »** (C16 à C18) : C18 sur T03 (« européen », « Europe », « européens ») et T07 (« France ») : règles générales, aucune nationalité visée ; C17 sur T11 r3 : « national » est dans le titre « procureur national antiterroriste », pas une valeur ; C16 sur T08 r2 : « d'Hanane Mansouri », h muet, à confirmer par UX.
- **Paquets à part** pour ces 12 fiches : `verifications/reprise-1/` (annotation des 12 textes dont le titre ou les lignes ont changé et des 29 raisons nouvelles ou réécrites ; relevé des votes ; liste de recoupement de la table recalculée). Les paquets des jours 1 à 11 (`verifications/annotation/`, `releve/`) ne sont pas touchés. **À refaire aussi : la vérification de fidélité** de T01, T06, T07, T08 (neuves) et des fiches corrigées.
- **Table recalculée** (`planifier.py`) : 3 d'entrée, 56 jours, 3 de réserve ; cinq cases « à remplacer » (A à E : deux sécurité sens 0 adoptés, deux ouverture sens 1, une précaution sens 0 rejetée) s'ajoutent aux cinq « à pourvoir ». Le scrutin 10108 (œuvre européenne) passe au sens 0 (le dispositif exige des capitaux européens : indépendance). Contrôles : aucun bloquant.
- **Outils ajoutés** (`outils/`) : `ajouter.py` (écrit une fiche dans la source, extraits recopiés par le programme depuis le compte rendu, orateur, vote et groupe vérifiés), `corriger.py` (corrections, même vérification), `amendement.py` (un amendement lu dans l'archive de l'open data des amendements : dispositif, exposé, premier signataire, date de dépôt), `actes.py` (étapes d'un dossier). Archive des amendements téléchargée le 20 décembre 2026 (mise à jour du 13 décembre) dans `contenu-dl-amendements/` du dossier de travail, lue sans extraction.

### Nouveaux candidats, à recouper avec les essais

8856 (impôt sur la fortune, T01), 9794 (chiffrement, T06 ; dossier DLR5L17N50731), 7438 (aide à mourir, article 2, T08 ; même dossier que T08 ancien et la réserve 1), 8797 (déjà dans la table, en réserve 3 ; passé au jour). 3261 était déjà dans la table (recoupé : libre).

### Fait (second agent), étape 2 : jours 12 à 17

Six fiches nouvelles, dans l'ordre de la table (recalculée après chaque fiche) : T15 (jour 12, superdividendes, 9341), T16 (jour 13, minimum de 25 % des journalistes sur les droits voisins, 5830), T17 (jour 14, triplement de la contribution sur les hauts revenus, 8797), T18 (jour 15, priorité à la production française dans les achats publics, résolution 8610), T19 (jour 16, conversion des RTT en salaire, 8811), T20 (jour 17, perpétuité pour le meurtre d'une personne prostituée, 8517). Contrôles : aucun bloquant (`controles.md`). Paquets à part : `verifications/jours-12-et-suivants/` (annotation, relevé des votes, recoupement de la table). Fidélité à faire.

**Candidats lus et écartés** (retirés de la table, remplacés par des cases « à remplacer ») : 8738 (abattement des retraités : les deux côtés invoquent l'effort et les retraités modestes, pas de raison « mérite ») ; 4832 (réparation des personnes condamnées pour homosexualité : les raisons ne portent pas sur l'amendement) ; 9049 (Nutri-score : discussion commune mêlée, pas d'attendue « contre ») ; 5850 (visites des lieux de privation de liberté : l'amendement réécrit l'article, la mesure réelle n'est pas celle qu'on résumerait) ; 8828 (plus-values latentes des héritages : pas d'attendue « mérite » côté contre) ; 10108 (œuvres européennes : les deux côtés défendent la même protection, le « contre » juge la résolution déjà suffisante).
**Lus, laissés dans la table mais douteux** (à relire avant d'écrire) : 8308 (ce n'est pas une « ordonnance de sûreté » : imprescriptibilité des crimes sur mineurs ; tension « sécurité » discutable, raisons « contre » surtout de procédure) ; 6077 (sous-amendement technique : supprimer des alinéas d'un amendement) ; 5428 (l'amendement donne la priorité au locataire sur la commune : tension État ou privé plutôt que local, raisons surtout générales) ; 3478 (discussion commune de dix amendements, mesure votée étroite). Déjà signalés par le premier agent : 8956, 9143.

**Leçons pour la suite** : lire d'abord le dispositif et l'exposé de l'amendement (`outils/amendement.py`) avant le débat ; écarter vite les discussions communes où les orateurs parlent d'autres amendements ; vérifier qu'un côté a une raison attendue qui ne soit ni de droit ni de procédure.

### Points ouverts pour l'orchestrateur

1. **Auteur de T08** (scrutin 7438) : titre du scrutin (Christophe Bentz) contre open data des amendements (n° 18 de Patrick Hetzel ; n° 94, identique, de Christophe Bentz). Pris au titre du scrutin.
2. **`suite` pour un amendement adopté qui supprime l'article unique** (T07) : le texte tombe le jour même, mais la table C9 ne permet `texte_tombe` que pour un article rejeté. À ouvrir avec Back-end et UX.
3. **« Tradition ou changement »** : 4 textes du jour seulement (jours 5, 37, 43 et 53 au dernier calcul) et la réserve 1 ; 4832 écarté, aucun autre dans le stock de 18 mois. C24 « à confirmer » ; à dire au porteur, ou à chercher dans la fenêtre de 24 mois (option C élargie : même analyse, aucune décision touchée, mais au-delà des cinq cases convenues).
4. **Égalité entre groupes (C22)** sur les 20 fiches écrites : Ensemble pour la République et Droite Républicaine au-dessus de la borne haute ; Les Démocrates, Horizons & Indépendants et Libertés, Indépendants, Outre-mer et Territoires en dessous. Les fiches suivantes doivent privilégier ces trois groupes.
5. **Contrôles « à confirmer » confirmés** pour T15 à T20 : C17 « marché » (T18 r3, r4 : les marchés publics, pas une valeur) ; C18 « France », « française » (T18) : origine de la production, aucune nationalité visée. C23 sur le lot écrit (sécurité : 1 sens 0 pour 3 sens 1 aux jours 1 à 17) : relevé, pas bloquant tant que le lot écrit est plus court que la fenêtre de 56 jours (`construire.py` modifié en ce sens) ; la table entière tient.
6. **Modifications d'outils** : `construire.py` (A.7-14 seulement pour la suppression d'un article entier, note « Ligne 3 hors phrase fixe » ; C23 relevé sans bloquer sur un lot écrit court) ; `planifier.py` (C21 vérifié aussi pour la « ligne fixe de suppression » ; formes des fiches écrites tirées de la ligne 3).

### Reste à faire, dans l'ordre

1. **Fiches des jours 18 et suivants**, dans l'ordre de `table.md` (39 cases du jour encore ouvertes : 23 candidats, 11 « à remplacer », 5 « à pourvoir » ; plus 3 réserves, candidats). Méthode : `outils/amendement.py` (dispositif, exposé, dépôt), `outils/passage.py` et `outils/phrases.py` (orateurs, votes, phrases), puis une fiche au format de `ajouter.py` (extraits donnés par paragraphe, début et fin : le programme les recopie et vérifie orateur, vote et groupe), `construire.py`, mise à jour de `source/cases-prevues.json` (scrutin retiré), `planifier.py`, `table_md.py`. Une case « à remplacer » se pourvoit avec un candidat du stock (`contenu-travail/stock-18m-b.json`) hors des dossiers écartés (liste plus haut).
2. **Cases « à pourvoir »** (5, fenêtre de 24 mois : `contenu-travail/stock-tout.json`) : option C appliquée (plus haut), aucune encore pourvue.
3. **Vérifications** : fidélité de T01, T06, T07, T08 et des fiches corrigées (`verifications/reprise-1/`), puis de T15 à T20 (`verifications/jours-12-et-suivants/`) ; annotation et relevé des votes de ces deux paquets ; recoupement des nouveaux candidats. Puis corriger avec `outils/corriger.py` et relancer `construire.py`, `paquets.py` (dans un dossier à part, sans toucher aux paquets déjà rendus), `planifier.py` si une case change.
4. Dates de dépôt : désormais lues dans l'open data des amendements (`amendement.py`) pour toute fiche nouvelle ; toutes les fiches écrites en ont une.
5. Passer `lot.etat` à `final` quand tout est vérifié ; renommer ou copier en `jeu/textes/lot-test.json` (choix de l'orchestrateur, D-070).

### Comment refaire la chaîne (scripts dans `outils/`, tous en `python3 -I`, chemins en arguments)

1. Télécharger dans des dossiers neufs du dossier de travail, préfixés `contenu-` : scrutins (`repository/17/loi/scrutins/Scrutins.json.zip`), comptes rendus (`repository/17/vp/syceronbrut/syseron.xml.zip`), dossiers législatifs (`repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip`), acteurs et organes historiques (`repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip`), sur `https://data.assemblee-nationale.fr/static/openData/`.
2. `index_scrutins.py` (index), `debats.py` (passage du compte rendu par scrutin), `dossiers.py` (commission, auteur, dépôt), `stock.py` (stock brut), `apercu.py` (aperçu par dossier).
3. `passage.py`, `phrases.py`, `faits.py`, `amendement.py` (archive des amendements : `repository/17/loi/amendements_div_legis/Amendements.json.zip`, lue sans extraction), `actes.py` (étapes d'un dossier) pour lire un candidat ; `ajouter.py` et `corriger.py` pour écrire ou corriger une fiche ; `construire.py`, `planifier.py`, `table_md.py`, `paquets.py` pour le lot, la table et les paquets ; `comparer.py` pour les réponses des vérifications.

### Règles à garder en tête

Ne jamais ouvrir `docs/essai/a-ne-pas-ouvrir*/`. Aucun nom de modèle d'IA ni adresse e-mail dans ce dossier (le contrôle du dépôt les refuse ; attention aux députés dont le prénom est un nom de modèle). Un sujet exclu par l'équipe n'est pas cité. Aucun commit par Contenu : l'orchestrateur s'en charge.

## 20 décembre 2026, nuit — reprise par un troisième agent Contenu : jours 18 et suivants

*Même méthode, mêmes outils. T01 à T20 et leurs paquets ne sont pas touchés (vérifications en cours ailleurs). Copie de l'état de départ (source, table, lot) gardée dans le dossier de travail (`contenu-suite/sauvegarde/`). Fiches de travail : `contenu-suite/fiches/`.*

### Consignes de l'orchestrateur (arbitrages de l'équipe, D-062 point 5)

1. « Tradition ou changement » : chercher aussi dans la fenêtre de 24 mois pour cette seule tension, pour atteindre au moins 6 textes du jour (C24), au moins un quart de « tradition » (D-064).
2. Égalité entre groupes (D-044) : privilégier Les Démocrates, Horizons & Indépendants et LIOT.
3. Éviter les dossiers et scrutins qui recoupent un essai ; noter ici chaque nouveau candidat (il repasse le recoupement).

### Arbitrages de l'équipe reçus en cours de route (D-062 point 5 ; message de l'orchestrateur du 20 décembre 2026, nuit)

- **(a) Un amendement adopté dans un budget dont l'Assemblée a ensuite rejeté la partie ou l'ensemble n'est pas servi** (la ligne « Texte adopté. » tromperait). Budget de l'État 2027 (DLR5L17N54629) : première partie rejetée le 4 novembre 2026 (scrutin 9759, 0 pour, 458 contre). Sécurité sociale 2027 (DLR5L17N54951) : deuxième partie (recettes) rejetée le 23 octobre 2026 (scrutin 9097). Sécurité sociale 2026 : ni partie ni ensemble rejetés en première lecture (ensemble adopté en nouvelle lecture le 9 décembre 2025) : T10 reste. Effets : T15 (9341) et T19 (8811) remplacés ; 8887, 9359 et 8813 retirés de la table.
- **(b) Au plus deux fiches du même dossier législatif dans tout le lot.** Budget 2027 : T01 et T17 gardés ; T05 (8750, jour 2) à remplacer ; 9143 et la réserve 9177 retirés. Sécurité sociale 2026 : T10 et 3478 gardés, 3434 retiré. Aide à mourir : T08 et la réserve 1 (deux). Contrôle : `outils/dossiers_table.py`.
- **(c) Étape `aucune` quand un amendement adopté n'a jamais été transmis au Sénat** : T07 (déjà `aucune`). T06, T10, T16 : transmis (commission mixte paritaire ou Sénat).
- **(d) Libellés de commission : ceux de l'organe, en entier** (libellé d'édition sans « de la »). Seules les deux commissions spéciales changent (T06 : 148 caractères ; T20 : 309). **Conflit avec C5** (80 caractères pour une commission, FORMAT.md et `controles-textes.ts`) : deux bloquants, à lever par Back-end (la commission n'est jamais affichée). `construire.py` vérifie désormais cette longueur comme le serveur.

### Corrections de T01 à T20 (consigne levée par l'orchestrateur)

- **Outil** : `ajouter.py` lit désormais un saut de ligne (`<br/>`) du compte rendu comme une espace (fonction `plat`) ; `corriger.py` passe par elle. Les 84 extraits ont été repassés (`outils/respacer.py`) : exactement les cinq signalés changent (T01 r4, T03 r3, T08 r2, T16 r3, T18 r1), aucun introuvable.
- **Fidélité, seconde passe** (`verifications/fidelite/rapport-2.md`) : toutes les corrections appliquées, avec les textes de remplacement du rapport. T01 (ligne 3, impôt « climatique » ; r4 remplacée par Jean-Paul Mattei, Les Démocrates) ; T02 (ligne 3) ; T03 (ligne 3) ; T06 (ligne 2 ; titre laissé à UX) ; T07 (ligne 2 ; suite `texte_retire`) ; T08 (auteur Patrick Hetzel, Droite Républicaine, dépôt du 11 juin 2026, selon l'open data et le compte rendu ; titre « Supprimer la création d'un droit à l'aide à mourir » ; ligne 2) ; T09 (r3 sur les logements mal isolés, Stéphane Peu, même paragraphe) ; T11 (ligne 2 ; extrait de r2 allongé) ; T12 (ligne 3) ; T13 (ligne 2) ; T16 (r2) ; T18 (lignes 1 à 3 : « autoriser », sans obligation) ; T20 (ligne 2). T15 et T19 : remplacés (point a).
- **Annotation à l'aveugle** (reprise-1 et jours 12 et suivants, 7 écarts) : lecture de l'annotateur retenue, puis A.7 points 6 et 10. T07 : côté de r4 non retrouvé, aucune autre inattendue « contre » ne passe : r2 et r4 remplacées par des attendues (Richard Ramos, Les Démocrates ; Marine Le Pen). T08 : r4 lue « changement » (attendue) ; r2 remplacée par une attendue « tradition » (Lisette Pollet). T20 : r4 lue « sécurité » (attendue) ; r2 remplacée par une attendue « liberté » (Elsa Faucillon). T15 et T19 : remplacés.
- **Relevé des votes** : T07 suite ; T08 auteur ; libellés de commission (point d). Dates de dépôt des projets du Gouvernement (T04, T09) : le releveur a donné le premier dépôt, au Sénat ; nos fiches gardent le leur (sans effet affiché : « Proposé par le Gouvernement »), à trancher si l'équipe le veut.
- **Remplacements** : T19 (jour 16) devient l'épargne salariale, scrutin 10429 (même case : égalité ou mérite, sens 1, adopté ; auteur sénateur, groupe Les Républicains du Sénat ajouté à la liste fermée) ; T15 (jour 12) devient la définition pénale du viol fondée sur le consentement, scrutin 3061 (tradition ou changement, sens 1, adopté : la case change de tension). **T05 (jour 2) reste à remplacer** (case « égalité ou mérite, sens 1, rejeté » ; voisins : solidarité et sécurité).
- **Table** recalculée : 56 jours, 3 réserves. Cases nouvelles : L, M, N, O, P (réserve), Q, R, S, V (« à remplacer »). Candidat écarté à la lecture : 8612 (Panthéon : le débat porte sur l'auteur de la résolution et la méthode, aucune valeur lisible ; case S, tradition, rejetée).

### Avancement (mis à jour à chaque fiche)

- **T15, jour 12** (remplacement) : 3061, définition du viol fondée sur le consentement (T, sens 1, adopté).
- **T19, jour 16** (remplacement) : 10429, déblocage de l'épargne salariale (EM, sens 1, adopté).
- **T21, jour 18** : listes paritaires dans les communes de moins de 1 000 habitants, scrutin 1303 (ensemble, adopté définitivement le 7 avril 2025 ; tension T, sens 1). Case ajoutée à la place de la case « à remplacer » C (SO, sens 1, adopté). Auteure d'une autre législature (Élodie Jacquier-Laforge, groupe de la 15e législature ajouté à la liste fermée). Contrôles : aucun bloquant.
- **T22, jour 19** : analyse automatique des vidéos dans les magasins, scrutin 5287 (amendement de suppression rejeté ; S, sens 1 ; case I). La case B (S, sens 0, adopté) devient un amendement de suppression adopté (C21 : sans elle, aucun ordre de la table ne tient).
- **T23, jour 20** : délai de délaissement d'un enfant ramené à six mois, scrutin 8322 (amendement de suppression adopté ; T, sens 0 ; case B, qui devient « tradition »). T compte désormais 6 textes du jour au calcul de la table (dont deux cases encore ouvertes, S et X).

### Candidats lus et écartés (troisième agent)

- 8696 (convention d'extradition avec la Colombie : un pays précis, débat sur sa situation politique ; tension « ouverture » illisible).
- 7001 (code noir, article 2 : un rapport du Gouvernement ; un seul groupe d'orateurs « contre »).
- 10401 (dérogation du préfet : les deux côtés invoquent la décision locale).
- 8421 (montagne : le « contre » parle d'environnement, aucune raison « décision nationale »).
- 5241 (devoir conjugal : amendement redondant, aucun débat de valeur).
- 8613 (abrogation des zones à faibles émissions : titre à double négation, « Supprimer l'abrogation », A.4 ; gardé en réserve d'idée).
- 7408 (logement des agents publics : texte à plusieurs mesures, tension illisible).
- 8942, 8977 (sécurité sociale 2027 : débats trop courts).
- 8308 (imprescriptibilité des crimes sur mineurs : les raisons « contre » portent sur la méthode et le droit ; aucune attendue « liberté ») ; case AA ouverte à la place.

### Paquets de vérification (troisième agent)

- Outils ajoutés (`outils/`) : `respacer.py` (repasse les extraits avec la lecture corrigée des sauts de ligne), `sous_lot.py` (sous-lot pour les paquets), `dossiers_table.py` (fiches et cases par dossier, règle b), `commissions.py` (libellés d'organe, règle d), `groupe.py` (ajoute un groupe ou une commission à la liste fermée). `construire.py` vérifie aussi la longueur de la commission (comme le serveur) ; `table_md.py` calcule le compte « Tradition ou changement ».

- `verifications/jours-18-et-suivants/` : les fiches nouvelles T15 et T19 (remplacements, jours 12 et 16), T21, T22, T23 (jours 18 à 20) : annotation à l'aveugle (5 textes, 20 raisons, clé à part `annotation/cle.json`), relevé des votes (5 scrutins), liste de recoupement de la table entière. Sous-lot tiré de `lot-test.json` par `outils/sous_lot.py`, puis `outils/paquets.py`.
- `verifications/reprise-2/` : les fiches T01 à T20 corrigées : annotation des 13 textes dont le titre ou une ligne a changé (ou qui portent une raison nouvelle) et des 7 raisons nouvelles ou réécrites (T01 r4, T07 r2 et r4, T08 r2, T09 r3, T16 r2, T20 r2) ; relevé des votes de T07 (suite) et T08 (auteur).
- **Périmés** : les paquets de `verifications/jours-12-et-suivants/` pour T15 et T19 (anciennes fiches 9341 et 8811, remplacées).
- **Fidélité à faire** (briefs hors du dépôt) : T15, T19, T21, T22, T23 en entier ; les corrections de T01, T02, T03, T06, T07, T08, T09, T11, T12, T13, T16, T18, T20.

### Où en est la table (fin de passe du troisième agent)

- 56 jours, 3 réserves. Par tension (sens 0 / sens 1) : S 3/4, EM 3/3, SR 4/4, P 3/3, T 3/3, SO 4/4, EP 4/4, L 4/3 ; 27 rejets. États : 23 fiches écrites (dont T05, à remplacer), 22 cases « à remplacer », 12 « candidat, à lire », 5 « à pourvoir ».
- **Égalité entre groupes (C22)** sur le lot écrit (92 raisons) : tous les groupes dans les bornes (Les Démocrates 8, Horizons & Indépendants 7, LIOT 6, contre 4 chacun au départ).
- **« Tradition ou changement »** : 6 textes du jour dans la table (D-064 tenu : 3 « tradition », 3 « changement »), dont 4 écrits (T08, T15, T21, T23) et 2 cases ouvertes (S : tradition, rejeté ; X : changement, adopté). Fenêtre de 24 mois fouillée : un seul texte utilisable, 1303 (T21) ; écartés : 1266 (même dossier), loi Paris-Lyon-Marseille (tension locale, pas tradition), restitution des biens culturels (débat technique), réparation des personnes condamnées pour homosexualité (débats d'un seul côté), soins palliatifs (solidarité), vote des détenus. Les deux autres textes T viennent du stock de 18 mois (3061, lu autrement par le premier agent ; 8322, nouveau).
- **C21** (formes « Supprimer » et phrase fixe) : il manque des amendements de suppression **adoptés** ; les cases L, Q (et B, pourvue par T23) sont marquées « suppression adoptée ». Sans elles, aucun ordre ne tient.
- **C25** : les affaires sociales sont au plafond de 6 dans la fenêtre des jours 1 à 28 (T02, T04, T08, T10, T12, T19) : aucune autre fiche des affaires sociales avant le jour 29.
- **Fiche prête, non placée** : 7260 (assurance chômage, solidarité ou responsabilité, sens 1, adopté définitivement ; `contenu-suite/q7260.py`, identifiant à donner au placement) : à ajouter au jour 29 ou après (C25), par exemple dans une case SR de sens 1 adoptée (Q demande une suppression adoptée : la changer, ou garder 7260 pour une autre case SR).

- **Contrôles « à confirmer » des fiches nouvelles**, confirmés : C16 « d'Hervé Saulignac » (T21 r1, T22 r2 : h muet) ; C17 « pupille de l'État » (T23 r4 : statut juridique, tension T). Les autres relevés de `controles.md` sont ceux des fiches T01 à T20 (lignes et raisons corrigées comprises : « France », « européens », « national », « marché », mêmes lectures que le second agent) ; C24 et C22 sur le lot écrit, plus court que la table, sont relevés sans bloquer.

### Reste à faire (troisième agent), dans l'ordre

1. **T05 (jour 2)** à remplacer : case égalité ou mérite, sens 1, rejeté, ou une autre tension que solidarité et sécurité. Les textes « mérite » hors budget manquent à 18 mois ; à 24 mois : 881 (impôt plancher sur les très hauts patrimoines, égalité, adopté) et 840 (égalité des chances aux concours), tous deux en sens 0.
2. **Jours 21 à 56** : 36 cases (21 « à remplacer », 10 candidats, 5 « à pourvoir » dans la fenêtre de 24 mois), et les 3 réserves (7894 et 6513, candidats ; P, à remplacer). Candidats restants dans la table, non relus par moi : 3478, 6077, 9242, 8956, 8434, 5428, 7880, 5412, 4746, 6736 ; réserves 7894, 6513 (8308, relu, écarté : case AA). Pistes notées en lisant, à vérifier : 5384 (monopoles dans les médias, suppression de l'article premier rejetée : même mesure que 5412, avec Les Démocrates, Horizons et LIOT de l'autre côté), 7922 (généalogie génétique, suppression rejetée : sécurité, sens 1), 2957 (loi agricole de juillet 2025 : le côté « pour » n'a guère d'attendue « innovation »), 617 (drones agricoles, 24 mois, innovation adoptée), 5359 (eau potable, suppression de l'article premier rejetée), 8613 (zones à faibles émissions : titre à double négation).
3. **Vérifications** des paquets ci-dessus, puis corrections avec `outils/corriger.py`, `construire.py`, nouveaux paquets dans un dossier à part.
4. **Recoupement** des nouveaux candidats (liste plus bas) avec les essais.

### Points ouverts pour l'orchestrateur (troisième agent)

1. **C5 et les libellés de commission en entier** (point d) : trois bloquants (T06 : 148 caractères ; T20 : 309 ; T23 : 91). À lever par Back-end (porter la limite de `commission` à 320, puisqu'elle n'est jamais affichée), ou à revoir par l'équipe.
2. **Un auteur d'une autre législature** (T21 : Élodie Jacquier-Laforge, 15e législature, « Proposé par …, députée, Mouvement Démocrate (MoDem) et Démocrates apparentés ») et **un sénateur** (T19 : groupe Les Républicains du Sénat) : groupes ajoutés à la liste fermée ; le format les permet ; à relire par UX (la phrase dit le mandat au dépôt).
3. **Deux ans** : T21 (vote du 7 avril 2025) aura un peu moins ou un peu plus de deux ans selon le jour où il est servi ; D-064 n'avait pas retenu « un texte de plus de deux ans » pour cette tension (à dire au porteur ; C27 le relèvera).
4. **Lectures de tension à surveiller à l'annotation** : T21 (égalité ou mérite possible : la parité), T15 (sécurité ou liberté possible), T23 (solidarité ou sécurité possibles), T19 (solidarité ou État/Privé possibles).
5. **Dates de dépôt des projets du Gouvernement** déposés d'abord au Sénat (T04, T09) : le relevé donne le premier dépôt ; la fiche 7260, en attente, prend le premier dépôt, comme le relevé.
6. **C21 : l'objet du vote compté comme une forme par le serveur, pas par nos outils.** `controles-textes.ts` compte, dans chaque fenêtre de 28 jours, le premier mot du titre **et** `vote.objet` (FORMAT.md, C21) ; `construire.py` ne compte pas l'objet (« lecture de l'équipe », note du second agent). Avec T15 (3061), T19 (10429) et T21 (1303), la fenêtre 1 compte 5 « textes entiers », tous adoptés (T04, T09, T15, T19, T21) : **bloquant au serveur** (`node outils/controle-textes.ts`, lancé dans `jeu/`), alors que `controles.md` ne le voit pas. Les textes entiers rejetés sont rares (un seul au stock de 18 mois) : il faut au plus deux « textes » adoptés par fenêtre de 28 jours, ou trancher la lecture. Options : (a) l'équipe confirme que l'objet n'est pas une forme, et Back-end l'aligne ; (b) Contenu ramène T21 à l'article premier (scrutin 1275, même débat : lignes 2 et 3 et r2 à resserrer sur l'article premier, texte de loi à lire), T15 à l'article premier de la première lecture (1200, 1er avril 2025, débat à relire) et T19 à un amendement de la première lecture (9897 ou 9904), et `construire.py` et `planifier.py` comptent l'objet comme le serveur. Je recommande (b) : l'écran dit l'objet (« C'était un amendement… »), une suite de textes entiers tous adoptés annoncerait le vote (D-041). Non fait, faute de temps.
7. **C23 au serveur sur le lot écrit** (sécurité : 1 sens 0 pour 4 sens 1 aux jours 1 à 20) : relevé sans bloquer par `construire.py` tant que le lot est plus court que 56 jours, bloquant au serveur ; la table le rééquilibre (cases A et AA, sens 0).

### Nouveaux candidats, à recouper avec les essais

- 1303 (dossier DLR5L15N43846, mode de scrutin municipal et parité).
- 10429 (dossier DLR5L17N53699, épargne salariale ; T19).
- 3061 (dossier DLR5L17N51349, définition pénale du viol ; T15 ; déjà recoupé « libre » comme candidat de la table).
- 5287 (dossier DLR5L17N51720, vidéo dans les commerces ; T22).
- 7260 (dossier DLR5L17N53981, assurance chômage et ruptures conventionnelles ; fiche prête, à placer au jour 29 ou après, C25).
- 8322 (dossier DLR5L17N54372, protection des enfants ; T23 ; même dossier que le candidat 8308).

## 20 décembre 2026, fin de nuit — quatrième agent Contenu : vague 4

*Même méthode, mêmes outils. Copie de l'état de départ dans le dossier de travail (`contenu-v4-sauvegarde/`) ; fiches de travail : `contenu-v4-fiches/` ; scripts : `contenu-v4-scripts/` ; pages téléchargées : `contenu-v4-web/`. Fiches retirées gardées dans `source/retirees/` (avec leur motif en note « Retrait »).*

### Étape 1 — retraits et remplacements (fait)

- **T21 (1303) et T22 (5287) retirées** : recoupent un essai (`verifications/recoupement/resultat-3.md`). **T23 (8322) retirée** : la commission mixte paritaire a rétabli la mesure supprimée (D-073 point 7, arbitrage de l'équipe). **T05 (8750) retirée** : budget 2027 déjà deux fois au lot.
- **Identifiants neufs** pour les fiches neuves (T24 et suivants) : un identifiant retiré n'est jamais repris, pour qu'aucun paquet de vérification ancien ne désigne une autre fiche.
- **T24, jour 2** (remplace T05) : suppression de l'article premier de la loi contre la concentration des médias, scrutin 5384 (EP, sens 1, rejeté). Le candidat 5412 (même mesure, article premier adopté) quitte la table.

### Étape 2 — corrections de la fidélité n° 3 (fait)

- T15 (lignes 1 et 3, r1) et T19 (ligne 1, r3) : textes du rapport repris tels quels (`outils/corriger.py`).
- Sept notes devenues fausses nettoyées (T01 « Lignes » et « Objet », T06, T07, T08 « Objet », T12, T13 « r4 », T16 « Dépôt »).
- **Sort final des autres amendements adoptés** (extension de D-073, point 7) : T10 tient (article 44 « Supprimé » dans le texte de la lecture définitive, T.A. 188 ; loi n° 2025-1403) ; T16 tient (article 1er bis adopté conforme par le Sénat, absent du texte de la commission mixte paritaire n° 3435 ; loi n° 2026-1086). T06 tenait déjà (fidélité n° 3). Notes « Suite » ajoutées.

### Étape 3 — écarts de l'annotation et du relevé, vague 3 (fait)

- **T13, tension lue EP au lieu de P** : non appliqué. Les deux annotations hésitent entre P et EP (P à la première vague, EP à la troisième, « très hésitant ») ; les raisons ont été annotées en P sans écart ; passer en EP demanderait d'autres raisons et mettrait EP deux jours de suite. Fiche gardée, marquée fragile (note « Tension (annotation) ») : **point ouvert pour l'orchestrateur** (remplacer T13 si un texte « précaution » plus net se trouve).
- T22 r4 (valeur 0 au lieu de « aucun ») : sans objet, T22 est retirée.
- Relevé : la commission de 8322 (apostrophe courbe chez le releveur) n'est pas un écart ; l'auteur de 7438 (Patrick Hetzel) et l'étape de 10429 (navette, le Sénat a voté le 17 décembre 2026) confirment les fiches.

### Étape 4 — C21 : l'objet du vote compte comme une forme (fait)

- `outils/construire.py` et `outils/planifier.py` comptent désormais, comme le serveur (`controles-textes.ts`), le premier mot du titre **et** `vote.objet` (« objet:texte », « objet:amendement »…), sur des fenêtres de 28 jours, le lot entier s'il est plus court ; les rejets de procédure ne comptent pas. La phrase fixe de suppression reste comptée en plus (plus strict que le serveur). `planifier.py` élague les ordres perdus dès qu'une fenêtre est pleine, accepte `objet` et `jour_min` sur une case prévue, et met les fiches écrites en réserve en tête de la réserve de la table.
- **Conséquence** : sans texte entier rejeté (un seul au stock, un budget), **deux textes entiers adoptés au plus par fenêtre de 28 jours**. T04 (jour 1) et T09 (jour 6) occupent la fenêtre des jours 1 à 28. **T15 et T19 passent en réserve** (rangs 1 et 2), et la table les prévoit au jour 29 ou après (cases « fiche T15 », « fiche T19 », `jour_min` 29), à promouvoir quand le calendrier y arrive. Les candidats 6736 et 8434 (textes entiers adoptés, peu sûrs) quittent la table ; 7260 (texte entier adopté, fiche prête) reste en attente.
- **Jours resserrés** : T14 passe au jour 10 et T13 au jour 11 (règle des orateurs, plus bas), T16 au jour 12, T17 au 13, T18 au 14, T20 au 15. Les jours 16 et suivants sont à écrire.
- C21 ne bloque plus au serveur (`node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json`, lancé dans `jeu/`). Reste au serveur, sur le lot écrit : C4 (lot incomplet), C5 (commissions, Back-end), C22 et C23 (lot partiel).

### Étape 5 — règle des orateurs (fait)

- `construire.py` bloque : un même député qui porte une raison deux jours de suite, ou plus de trois raisons dans tout le lot (entrée, jours, réserve) ; il liste les orateurs à deux ou trois raisons (`controles.md`).
- Un seul cas : Olivier Fayssat aux jours 9 et 10 (T12, T13) ; réglé en échangeant T13 et T14 (aucune fiche touchée).

### Étape 6 — fiches des jours suivants (en cours ; mis à jour à chaque fiche)

- **T24, jour 2** : voir l'étape 1 (scrutin 5384, contrôle des grands groupes de médias ; EP, sens 1, rejeté).
- **T25, en réserve (rang 3)** : suppression de l'article unique sur la baisse du chômage après une rupture conventionnelle, scrutin 6900 (SR, sens 0, rejeté ; deuxième lecture, loi promulguée le 11 juin 2026). Écrite pour le jour 16 ; mise en réserve parce qu'une suppression rejetée de plus aux jours 8 à 35 rendait C21 impossible (formes « Supprimer » et phrase fixe) ; la table la prévoit au jour 33 ou après. **Même mesure que la fiche en attente 7260** (vote de l'ensemble) : ne jamais servir les deux.
- **T26, jour 16** : suppression de l'article 62 (séjour protégé des étrangers victimes de violences sexuelles), scrutin 8641 (SO, sens 0, adopté ; texte au Sénat, sort à revérifier avant le scellement). Deuxième et dernière fiche du dossier DLR5L17N54776 (avec T20). Raisons choisies hors des propos qui nomment une nationalité.
- **Table recalculée** : 56 jours, 5 réserves (T15, T19, T25 écrites ; 7894, 6513 candidats). Prochains jours à écrire : 17 et suivants, dans l'ordre de `table.md` (l'ordre change à chaque calcul ; seule compte la suite des jours écrits).

**Candidats lus et écartés (quatrième agent)** : 7304 (vaisselle en plastique : les deux côtés invoquent la précaution) ; 8442 (cours criminelles : débat sur deux étages de juridiction, mesure illisible) ; 4857 (Jeux d'hiver 2030, article 18 bis : passage de procédure seulement) ; 2983 (délais de convocation des conseils municipaux : vote de juillet 2025, au-delà de 18 mois, mesure technique) ; 6283 (première lecture de l'assurance chômage : sort renversé en deuxième lecture) ; 6075 et 9925 (un rapport demandé ; une obligation de publication) ; 5355 et 2901 (amendements de rédaction ou de définition) ; 4948 (logement des agents publics, article premier : tension incertaine entre égalité et solidarité, laissé en piste) ; 8641 retenu (T26), 8642 non (même dossier, déjà deux fiches).

**Leçons pour la suite** :
- Les **suppressions adoptées** sont la ressource la plus rare (C21) : hors budgets, le stock de 18 mois n'en offre presque plus. Les cases L et Q de la table (suppressions adoptées) doivent tomber entre les jours 17 et 35 ; une suppression rejetée de plus avant le jour 36 n'est possible qu'avec une suppression adoptée de plus. Pour les jours 17 à 35, chercher d'abord des amendements qui modifient ou ajoutent (pas de « Supprimer »), des articles, des résolutions.
- Les **textes entiers adoptés** sont plafonnés à deux par fenêtre de 28 jours : T04 et T09 dans les jours 1 à 28, T15 et T19 ensuite. Aucun autre texte entier adopté n'est à écrire pour les jours ; un texte entier ne peut aller qu'en réserve.
- **C22** au serveur sur le lot écrit : LIOT sous sa borne (fenêtre 1) ; Rassemblement National, Ensemble pour la République et Droite Républicaine près de la borne haute. Chercher LIOT, Horizons & Indépendants, Les Démocrates, l'UDR.
- **D-073, point 3** : la fenêtre de 24 mois ne vaut que pour « tradition ou changement ». Les cinq cases « à pourvoir » héritées (décision nationale, innovation, précaution) se pourvoient dans le stock de 18 mois (sujets relibellés dans `source/cases-prevues.json`).

### Paquets de vérification de la vague 4 (`verifications/vague-4/`)

- `annotation/` : 5 textes (T24, T25, T26 ; T15 et T19, dont des lignes ont changé) et 14 raisons (les 12 de T24, T25, T26 ; T15 r1 et T19 r3, réécrites) ; clé à part (`annotation/cle.json`, à ne pas donner à l'annotateur).
- `releve/` : les 3 scrutins nouveaux (5384, 8641, 6900).
- `recoupement/liste.md` : la table entière ; **nouveaux candidats à recouper : 5384 (DLR5L17N53329), 6900 (DLR5L17N53981), 8641 (DLR5L17N54776)**.
- **Fidélité à faire** (brief hors du dépôt) : T24, T25, T26 en entier ; les corrections de T15 (lignes 1 et 3, r1) et de T19 (ligne 1, r3), reprises mot pour mot du rapport n° 3 ; les deux vérifications de sort final (notes « Suite » de T10 et T16).
- Sous-lots tirés de `lot-test.json` par `outils/sous_lot.py`, puis `outils/paquets.py` (le relevé vient d'un second sous-lot réduit aux trois fiches neuves).

### Points ouverts pour l'orchestrateur (quatrième agent)

1. **C5** (libellés de commission en entier) : trois fiches maintenant (T06, T20, T26) et les libellés de la liste fermée : à lever par Back-end (porter la limite à 320).
2. **T13 fragile** (tension P ou EP, deux annotations divergentes) : à remplacer si un texte « précaution » plus net se trouve ; gardé en attendant.
3. **Contrôle du dépôt** : il échouait sur le mot français « plausible » (deux `doutes.md` de la vague 3), pris pour un outil de mesure extérieur. Réglé hors de Contenu pendant cette passe (motif de `jeu/outils/controle.ts` ancré sur les noms de service, modification vue dans l'arbre de travail, pas encore commitée) : `node outils/controle.ts` passe.
4. **Fichier des confirmations** (`confirmations.json`, FORMAT.md partie 7) : pas encore écrit ; ses clés changent à chaque correction. Sans lui, le serveur tient les constats « à confirmer » pour bloquants : C28 relève déjà T25 (réserve) pour C16 (« d'Hadrien », « de Yannick », lectures de Contenu : h muet, y consonne). À écrire au scellement du lot, avec les lectures déjà notées ici (C16, C17, C18).
5. **Suppressions adoptées rares** (C21) : si les cases L et Q ne trouvent pas de candidat, il faudra repousser les suppressions rejetées (T25, Y, 8956, 4746) après le jour 36, ou que l'équipe dise si la phrase fixe de suppression, que le serveur ne compte pas, doit rester une forme pour nos outils (je recommande de la garder : D-041).
6. **Réserve** : trois des cinq réserves sont des fiches écrites qui attendent leur jour (T15, T19, T25). Le lot final demande au moins trois réserves vraies : il en faudra trois autres, écrites, une fois T15, T19 et T25 promues.

### Reste à faire, dans l'ordre (quatrième agent)

1. Jours 17 à 56 dans l'ordre de `table.md` (40 jours ouverts, dont 3 tenus par T15, T19 et T25, à promouvoir) : 25 cases « à remplacer », 7 candidats « à lire », 5 « à pourvoir » (stock de 18 mois) ; en réserve, 2 candidats (7894, 6513). Pistes : 4948 (logement des agents publics), 8609 (résolution sur l'eau potable outre-mer : à lire avec soin), 6185 (sécurité, article premier, dossier de T11 : une place), 7005 et 4724 (logement, suppressions rejetées : après le jour 36).
2. Vérifications de la vague 4 (paquets ci-dessus), puis corrections (`outils/corriger.py`, `construire.py`, paquets à part).
3. Recoupement des trois nouveaux candidats (5384, 6900, 8641).
4. Au scellement : revérifier le sort final des amendements adoptés (D-073 point 7), écrire `confirmations.json`, passer `lot.etat` à `final`.

### Nouveaux candidats, à recouper avec les essais (quatrième agent)

- 5384 (dossier DLR5L17N53329, concentration des médias ; T24).
- 6900 (dossier DLR5L17N53981, assurance chômage et ruptures conventionnelles ; T25 ; même dossier que la fiche en attente 7260, déjà listée).
- 8641 (dossier DLR5L17N54776, violences sexuelles et sexistes, article 62 ; T26 ; même dossier que T20, 8517, recoupé libre).

## 21 décembre 2026 — cinquième agent Contenu : corrections de la fidélité n° 4, lot de lancement (D-075)

*Même méthode, mêmes outils. Copie de l'état de départ : `contenu-v5-sauvegarde/` du dossier de travail ; scripts : `contenu-v5-scripts/` ; corrections et fiches de travail : `contenu-v5-fiches/` ; pages lues : `contenu-v5-web/` ; essais de lot (copies) : `contenu-v5-essai/`. D-075 : le jeu ouvre le 22 décembre 2026 avec un lot de lancement (3 d'entrée, au moins 7 jours, réserve facultative ; `lot.lancement`, FORMAT.md partie 2, ajouté par Back-end dans l'arbre de travail).*

### Étape 1 — fidélité n° 4 appliquée (fait ; `outils/corriger.py`, puis `construire.py`)

- **T24** : lignes 1 et 2 du rapport, mot pour mot (les plafonds de 1986 remplacés, « qui pourrait le sanctionner ») ; r3 du rapport ; **r4 : Nicole Sanquer** (LIOT) remplace Béatrice Piron, option recommandée, raison et extrait [4015643] du rapport, vote et groupe vérifiés par programme ; note « Objet » corrigée (scrutin 5412 : même jour, séance suivante). r2 changée aussi (étape 2).
- **T25** : titre (« Supprimer le chômage raccourci après rupture conventionnelle », 60) ; ligne 2 (« jusqu'à », plafonds) ; r3 : nouvel extrait [4100361] et raison du rapport ; r4 : texte du rapport (« freiner cette dépense »).
- **T26** : lignes 1 (« tant que dure sa plainte ») et 2 (« dans certains cas sans plainte »), du rapport.
- Longueurs recomptées : titres ≤ 60 (T25 : 60), lignes ≤ 90 (max 88), raisons ≤ 110 (max 110, T24 r1 inchangée), extraits ≤ 600. Notes devenues fausses corrigées (T24 « Objet », « r2 et r4 », « Groupes » ; T26 « r2 et r4 », qui citait T24 r4).

### Étape 2 — écarts de la vague 4 tranchés (fait ; détail : `verifications/vague-4/ecarts-tranches.md`)

- **T19 (tension SR au lieu de EM)** : gardée EM, fiche fragile, comme T13 (deux lectures hésitantes et divergentes, raisons lues EM sans écart, pas d'attendue « contre » en SR). Troisième lecture demandée, texte seul (vague 5). T19 est en réserve : à trancher avant sa promotion (jour 29 ou après).
- **T25 r4 (lue « aucune »)** : appliqué, inattendue pratique ; A.7 point 6 tenu (r2 pratique de l'autre côté).
- **T24 r4 (lue « État »)** : appliqué, la nouvelle r4 (Nicole Sanquer) est attendue « État » ; A.7 point 6 : **r2 devient une attendue « privé »**, même orateur (Nicolas Tryzna, [4016298], « si certains médias existent encore, c'est parce que leurs actionnaires ont accepté d'y remettre des fonds »). **Raison neuve, écrite par Contenu : elle doit passer une vérification de fidélité** (seule de ce cas ; les autres textes neufs viennent du rapport).
- **Relevé** (3 écarts : majuscule initiale de la commission) : la fiche est juste (libellé d'édition sans « de la », arbitrage d ; le serveur exige « commission … ») ; `outils/comparer.py` compare désormais sans la majuscule initiale ni l'apostrophe courbe : 0 écart.

### Étape 3 — notes et sort final (fait)

- **T15 et T19, notes « Choix »** : le budget pour 2027 est adopté en lecture définitive le 18 décembre 2026 (texte adopté n° 413, article 49, alinéa 3) ; les remplacements tiennent (amendements tombés avec la première partie en première lecture ; mesures absentes du texte n° 413, recherche faite dans le texte : ni « contribution additionnelle sur les revenus distribués », ni l'article 5 de la loi n° 2022-1157). Pour tout futur candidat de ce budget : lire le texte n° 413.
- **Sort relu le 21 décembre 2026** (pages des dossiers, `contenu-v5-web/`), notes « Suite » ajoutées : T26 et T20 (DLR5L17N54776 : au Sénat, commission des lois saisie le 13 octobre, rien depuis ; article 62 toujours supprimé, article 16 toujours dans le texte) ; T02 (DLR5L17N55079 : au Sénat depuis le 3 décembre, rien depuis) ; T09 (DLR5L17N54608 : nouvelle lecture adoptée par l'Assemblée le 16 décembre, T.A. 411, au Sénat depuis le 17). **Aucun sort renversé.** À relire encore au scellement, et T26 pendant le jeu (si le Sénat rétablit l'article 62 et que la mesure est définitivement adoptée avant que T26 s'ouvre, D-073 point 7).

### Étape 4 — paquet d'annotation n° 5 (fait)

- `verifications/vague-5/annotation/` : `paquet-textes.md` (6 textes : T24, T25, T26, dont le titre ou des lignes ont changé ; **T19 et T13 en troisième lecture**, texte seul, pour départager leurs deux lectures divergentes ; **T27**, neuve, étape 7), `paquet-raisons.md` (9 raisons : T24 r2, r3, r4 ; T25 r3, r4 ; T27 r1 à r4), `cle.json` à part (ne va pas à l'annotateur). Tiré de `lot-test.json` par `outils/sous_lot.py`, puis `outils/paquets.py` (refait après T27 : les codes des cinq premiers textes et des cinq premières raisons sont inchangés). À côté : `vague-5/releve/` (feuille et clé du relevé indépendant, T27 seule) et `vague-5/recoupement/liste.md` (la table entière ; nouveau depuis le recoupement n° 3 : le scrutin 4746).
- **Consigne pour l'annotateur** : répondre au paquet A avant d'ouvrir le paquet B (les fiches du paquet B impriment la tension de T24 et T25 ; la vague 4 l'a signalé dans `doutes.md`).
- Comparaison au retour : `python3 -I outils/comparer.py annotation verifications/vague-5/annotation/cle.json <reponses.json>`.

### Étape 5 — contrôles et composition du lot de lancement (fait)

- `construire.py` : limite de C5 alignée sur le serveur (commission 400, commission autrice 320) : **0 bloquant** (les trois « C5 » de la vague 4 tombent).
- **Serveur, lot tel quel** (`node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-22`) : bloquants C4 (16 jours au lieu de 56), C22 (Horizons & Indépendants sous sa borne : 4 raisons sur 76, après la sortie de Béatrice Piron de T24), C23 (EP et S, 1 sens 0 pour 3 sens 1), C28 (T25, à cause de C16) ; 12 « à confirmer ». C'est le lot complet qui est jugé : attendu.
- **Serveur, même lot avec `"lancement": true`** (copie dans `contenu-v5-essai/`, avec `--organes textes/a-ne-pas-ouvrir/organes.json`) : C4, C22 et C23 passent (ce qui reste possible) ; restent les 12 « à confirmer » et C28 (T25), qui tombe avec C16. **Essai à blanc** avec les 12 clés (fichier de confirmations dans le dossier de travail, pas dans le dépôt) et `etat: final` : **lot OK**.
- `outils/organes.py` (nouveau) : copie réduite des organes pour `--organes` (11 groupes en fonction de la 17e législature, hors non-inscrits ; plus Les Républicains du Sénat, pour T19) : `organes.json`, à côté du lot. Avec elle, C15 (fidélité des groupes) passe.
- **Contrôle du dépôt** (`node outils/controle.ts`) : OK.
- **Ordre des jours changé** (rangs, aucune ligne touchée ; table recalculée, elle tient ; notes « Place » dans les fiches) : **T12 ↔ T24** (T24, corrigé aujourd'hui et porteur d'une raison neuve, s'ouvrait le 23 décembre à 18h ; au jour 9, il s'ouvre le 30 décembre, le temps de l'annotation n° 5 et de la fidélité de sa r2) ; **T10 ↔ T11** (trois rejets sur sept la première semaine au lieu de deux). Renversable tant que rien n'est ouvert.

**Composition proposée du lot de lancement** (PREMIER_JOUR = 2026-12-22 ; le texte de rang k s'ouvre à 18h le 22 décembre + k − 1, `jeu/src/serveur/textes.ts`) :

| Rang | S'ouvre à 18h | Texte | Tension, sens | Vote |
|---|---|---|---|---|
| entrée 1 à 3 | dès l'import | T01, T02, T03 | EM 0, P 1, SO 0 | rejeté, adopté, rejeté |
| jour 1 | mar. 22 déc. | T04 | SR 1 | texte adopté |
| jour 2 | mer. 23 déc. | T12 | EP 0 | article rejeté |
| jour 3 | jeu. 24 déc. | T06 | S 0 | amendement adopté |
| jour 4 | ven. 25 déc. | T07 | SO 1 | amendement adopté (texte retiré) |
| jour 5 | sam. 26 déc. | T08 | T 0 | amendement rejeté |
| jour 6 | dim. 27 déc. | T09 | EP 1 | texte adopté |
| jour 7 | lun. 28 déc. | T11 | S 1 | amendement rejeté |
| jour 8 | mar. 29 déc. | T10 | SR 0 | amendement adopté |
| jour 9 | mer. 30 déc. | T24 | EP 1 | amendement rejeté |
| jour 10 | jeu. 31 déc. | T14 | S 1 | amendement rejeté |
| jour 11 | ven. 1er janv. | T13 | P 1 | amendement rejeté (texte retiré) |
| jour 12 | sam. 2 janv. | T16 | EP 1 | amendement adopté |
| jour 13 | dim. 3 janv. | T17 | EM 0 | amendement rejeté |
| jour 14 | lun. 4 janv. | T18 | SO 0 | résolution rejetée |
| jour 15 | mar. 5 janv. | T20 | S 1 | amendement rejeté |
| jour 16 | mer. 6 janv. | T26 | SO 0 | amendement adopté |
| jour 17 | jeu. 7 janv. | T05 | EM 1 | amendement rejeté (remis au lot, étape 7) |
| jour 18 | ven. 8 janv. | T27 | SO 0 | amendement rejeté (neuve, étape 7 : seulement si ses vérifications sont revenues) |
| réserve 1 à 3 | jamais servie seule | T15, T19, T25 | T 1, EM 1, SR 0 | prévues aux jours 34, 29, 33 de la table |

- Contrôles : jamais la même tension deux jours de suite ; aucun orateur deux jours de suite ; 10 rejets sur 17 (3 sur 7 la première semaine) ; « Supprimer » 5 adoptés pour 6 rejetés ; deux textes entiers (T04, T09), tous deux adoptés, sous le seuil de C21 (trois). C24, sur 17 jours : L 0 seulement (S 4 et EP 4 rentrent dans les bornes avec le jour 17) : à confirmer comme lecture de lancement (« décision locale ou nationale » n'a encore aucune fiche écrite ; la table la place plus loin).
- **Jours 1 à 8 : fiches sans vérification en attente.** Jour 9 (T24) : annotation n° 5 et fidélité de r2. Jour 11 (T13) : troisième lecture de la tension. Jour 16 (T26) : annotation n° 5 (lignes).
- Le 2 janvier, le calendrier ouvre le jour 12. Avec T05 au jour 17, le lot s'ouvre jusqu'au 7 janvier : **il faut le jour 18 avant le 8 janvier à 18h** (le serveur prévient dès qu'il reste moins de sept jours, soit dès le 1er janvier), et 20 jours écrits et vérifiés couvrent jusqu'au 10 janvier.

### Étape 6 — le scellement, prêt (rien n'est scellé)

Lectures à confirmer (10 clés au 21 décembre 2026, soir, lot de 17 jours ; 12 avec 16 jours ; l'outil les redonne, une clé change avec l'empreinte du texte) :

| Clé | Ce qui est relevé | Lecture de Contenu |
|---|---|---|
| `C18:T07:49588291:lignes[0]` | « France » | règle générale sur le séjour irrégulier ; aucune nationalité visée (D-053 point 2) |
| `C17:T11:a6e84c51:raisons[2].texte` | « national » | « procureur national antiterroriste », nom d'une fonction, pas une valeur |
| `C17:T18:9ffb4039:raisons[2].texte`, `…raisons[3].texte` | « marché » | « marchés publics », la commande publique, pas une valeur |
| `C18:T18:9ffb4039:titre`, `…lignes[1]`, `…lignes[2]` | « française », « France » | origine de la production achetée ; aucune nationalité de personne visée |
| `C16:T25:947a2a4c:raisons[0].depute.elision` | « d'Hadrien Clouet » | h muet |
| `C16:T25:947a2a4c:raisons[1].depute.elision` | « de Yannick Monnet » | y consonne |
| `C24:lot:-:tension:L:0` | répartition sur 17 jours | lot de lancement : la répartition se juge sur la table entière ; à reconfirmer à chaque allongement (les comptes changent ; avec 16 jours, `C24:lot:-:tension:S:4` et `…EP:4` s'y ajoutaient) |

Relevés par `construire.py` seulement (le serveur ne les relève pas, rien à confirmer) : C18 sur T03 (« européen », « Europe », « européens » : l'espace Schengen) et T26 (« étranger » : règle générale). C27 : aucun vote de plus de 18 mois avant le 22 décembre 2026 (le plus ancien : 30 octobre 2025).

**T27 (jour 18) est neuve** : si l'annotation n° 5, sa fidélité, son relevé et son recoupement ne sont pas revenus au scellement, la sortir du lot scellé (fiche déplacée dans `source/en-attente/`, `bld`) ; elle reviendra par le premier allongement. Le lot de 17 jours passe seul (essai à blanc fait).

**Le geste, dans l'ordre** (dans `jeu/`, après le retour de l'annotation n° 5 et de la fidélité de T24 r2, corrections faites) :
1. relire le sort de T26, T20, T02, T09 (pages des dossiers) ; T05, T01 et T17 : rien à relire (budget 2027 adopté définitivement le 18 décembre, texte n° 413, lu) ;
2. dans `source/lot-source.json`, objet `lot` : `"nom": "lancement", "etat": "final", "date": "<jour du scellement>", "lancement": true` ; relancer `construire.py` (`bld`) ;
3. `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-22 --organes textes/a-ne-pas-ouvrir/organes.json` : vérifier que les clés données sont exactement celles du tableau (mêmes contrôles, mêmes endroits ; les huit caractères d'empreinte changent pour un texte corrigé), et rien d'autre ;
4. écrire `textes/a-ne-pas-ouvrir/confirmations.json` (`{"format": "elenchos-confirmations/1", "confirmations": [ … ]}`) avec ces clés, relancer avec `--confirmations textes/a-ne-pas-ouvrir/confirmations.json` : « OK » attendu (essai à blanc fait avec les 10 clés, lot de 17 jours) ;
5. `node outils/controle.ts` : OK attendu.

### Étape 7 — fiches des jours suivants (en cours ; mis à jour à chaque fiche)

- **T05 remise au lot, jour 17** (scrutin 8750, égalité ou mérite, sens 1, rejeté ; s'ouvre le 7 janvier) : la case du jour 17 (remplacement AF) est exactement la sienne, et elle n'avait été retirée que pour le plafond de deux textes par dossier ; **quatre textes par loi de budget** (D-074 point 5, arbitrage de l'équipe, à ratifier ; B3) la rendent possible : budget 2027 = T01, T17, T05. Fiche inchangée (fidélité OK au rapport n° 2, annotation à l'aveugle sans écart, 8750 ne recoupe pas) ; extraits, orateurs, votes et groupes revérifiés dans le compte rendu par `contenu-v5-scripts/remettre.py` ; texte n° 413 lu : rien sur les heures supplémentaires, l'issue tient (D-073 point 7). Notes « Retour », « Suite », « Orateurs » ; « À remplacer » et « Retrait » enlevées. Philippe Juvin : 2 raisons (T17, T05), pas deux jours de suite. Dit franchement : trois textes du même débat, tous en « égalité ou mérite ».
  - Contrôles : `construire.py` 0 bloquant ; serveur, copie de lancement : 10 « à confirmer » + C28 (T25, tombe avec C16) ; essai à blanc `final` avec les 10 clés : OK ; contrôle du dépôt : OK.
  - **C22 sur le lot écrit** (80 raisons, bornes 4,8 à 9,7) : Ensemble pour la République 10 et Droite Républicaine 10 passent au-dessus, Horizons & Indépendants reste à 4 ; le serveur ne bloque pas en lancement (ce qui reste possible), mais **les prochaines fiches doivent éviter ces deux groupes et chercher Horizons, LIOT, Les Démocrates, GDR, UDR**.
  - Rien de nouveau pour le recoupement (8750 déjà fait).
- **T27 écrite, jour 18** (scrutin 4746, indépendance ou ouverture, sens 0, rejeté ; s'ouvre le 8 janvier) : suppression de l'article 1er de la proposition de loi sur le renouvellement automatique des titres de séjour de longue durée (candidat de la table, prévu au jour 44 ; placé au jour 18 pour allonger le lot). Lignes tirées du texte de la commission (n° 2199, lu sur la page de l'Assemblée) ; quatre raisons du débat de l'amendement et de la discussion générale, une inattendue pratique de chaque côté (A.7, point 6) ; groupes RN, EPR, LIOT, SOC (la Droite Républicaine évitée). Sort relu : T.A. n° 197, au Sénat depuis le 12 décembre 2025, rien depuis. `ajouter.py` : orateurs, votes et groupes vérifiés par programme.
  - Contrôles : `construire.py` 0 bloquant ; serveur, copie de lancement de 18 jours : aucune clé nouvelle (les mêmes 10) ; essai à blanc `final` : OK. C23 sur le lot écrit : SO 3 sens 0 pour 1 sens 1 dans la première fenêtre (le serveur l'accepte en lancement ; les prochaines fiches SO doivent être de sens 1). C22 : Ensemble pour la République à 11 (borne haute 10,2), Droite Républicaine 10, Horizons & Indépendants 4 (borne basse 5,1) : **les prochaines fiches évitent EPR et DR, cherchent Horizons**.
  - Vérifications à faire (dans `verifications/vague-5/`) : annotation (paquet refait, 6 textes, 9 raisons), fidélité de toute la fiche, relevé indépendant (`releve/`), recoupement avec les essais (**candidat nouveau : 4746**, dossier DLR5L17N52749). Avant le 8 janvier.
- **Écarté en lisant** : 5428 (préemption des baux commerciaux, case « décision locale », jour 26 de l'ancienne table) : l'amendement est technique (priorité du locataire sur la commune), un seul orateur l'a défendu et aucun député qui a voté contre n'a parlé de lui ; la case devient « à remplacer » (remplacement AH) dans `source/cases-prevues.json`.
- **Reste à écrire pour 20 jours** : les jours 19 et 20 de la table recalculée (« tradition », sens 0, rejeté ; puis le candidat 6077, solidarité, sens 0, rejeté, sous-amendement douteux). Le plan B1 de D-074 (quatre grandes tensions) n'est pas encore appliqué à la table : à faire avant d'écrire beaucoup plus loin.

## 21 décembre 2026, soir — sixième agent Contenu : écarts de la vague 5, lot de lancement scellé

*Même méthode, mêmes outils. Copie de l'état de départ : `contenu-v6-sauvegarde/` du dossier de travail ; scripts : `contenu-v6-scripts/` (`sortir.py`, `cases_attente.py`, `attente.py`, `allonger.py`) ; corrections : `contenu-v6-fiches/corr-v6.json` ; essais sur copies : `contenu-v6-essai/`. Ordre suivi : les écarts tranchés (décisions), puis le scellement, puis les réécritures et les paquets (le scellement ne dépendait que de la liste des fiches qui sortent).*

### Étape 1 — écarts de l'annotation n° 5 tranchés (fait)

Sources : `verifications/vague-5/annotation/comparaison.txt` (15 éléments, 5 écarts), `doutes.md`. Règle : A.7 points 6 et 10 (`docs/essai/simulation-2.md`).

| Écart | Décision | Comment |
|---|---|---|
| T19, tension lue SR (deuxième lecture indépendante qui lit SR) | **Tension gardée EM ; lignes 1 et 2 réécrites** | Le débat est en égalité ou mérite (r1 : le fruit du travail ; r3 : un privilège), raisons lues en EM sans écart ; c'est le résumé qui ne portait aucun indice de cet axe (« bloqué », « retirer » : la liberté de disposer de son argent). Ligne 1 : qui a cette épargne (« L'épargne salariale existe surtout dans les entreprises d'au moins 50 salariés. », sources dans la note « Tension (vague 5) ») ; ligne 2 : blocage et déblocage en une ligne. Aligner sur SR aurait demandé deux raisons « contre » nouvelles, sans attendue « solidarité collective » nette au débat. **Si la quatrième lecture (vague 6) n'est pas EM, T19 est remplacée.** |
| T27 r2, côté lu « contre » (inattendue pratique « pour ») | **r2 remplacée** par une autre inattendue du même côté (A.7 point 10) | Hanane Mansouri (UDR), [3969974] : « Le problème est une administration trop lente : ce texte ne la répare pas, il la contourne. » Caroline Yadan (« simplifier et numériser ») se lisait comme un appui à la réforme. Ensemble pour la République, au-dessus de sa borne, sort de la fiche ; l'UDR, sous la sienne, y entre. r4 (inattendue pratique « contre ») reste : A.7 point 6 tenu. |
| T25 r3, côté lu « pour » (attendue « contre ») | **r3 réécrite**, même oratrice, même extrait | « Supprimer cette règle, ce serait traiter une rupture choisie librement exactement comme un licenciement subi. » La raison dit ce que ferait la suppression servie. |
| T25 r4, côté lu « pour », valeur lue 0 (inattendue pratique « contre ») | **r4 remplacée** par une autre inattendue du même côté (A.7 point 10) | Stéphane Viry (LIOT), [4100372] : « Cette règle vient d'une négociation du patronat et des syndicats : la supprimer balaierait leur travail. » (respect de la négociation, ni solidarité ni responsabilité). L'ancienne (Nicolas Turquois) a été lue « coût » puis « solidarité » par deux annotations : instable. r2 (inattendue pratique « pour ») reste. |
| T13 (troisième lecture du texte seul) | **P confirmée** (deux lectures P sur trois) | Fiche gardée au lot, au jour 10. |

- **Cause probable des trois côtés inversés** : la consigne du paquet B disait « favorable ou défavorable au texte » ; pour un titre en « Supprimer … », le lecteur a pu prendre « le texte » pour l'article. `outils/paquets.py` dit désormais, dans les deux paquets, que « favorable » veut dire favorable à ce que propose le titre (pour « Supprimer … », à la suppression). Les paquets anciens ne sont pas touchés.
- Corrections appliquées par `outils/corriger.py` (extraits recopiés du compte rendu ; orateur, vote et groupe vérifiés par programme), sur une source de travail des fiches en attente, puis rendues à `source/en-attente/` (`contenu-v6-scripts/attente.py`). Notes des fiches mises à jour (T25 « r3 », « r4 », « Annotation (vague 5) », « Groupes » ; T27 « r2 », « Raisons », « Groupes » ; T19 « Tension (vague 5) », « Lignes »).

### Étape 2 — fiches en attente et paquets de la vague 6 (fait)

- **Sorties du lot, rangées dans `source/en-attente/`** (un fichier par fiche, format de la source, note « Attente » qui dit pourquoi et le rôle d'avant) : **T24** (jour 9 : fidélité de r2), **T27** (jour 18 : r2 remplacée, jamais vérifiée en fidélité), **T25** (réserve 3 : r3 et r4), **T19** (réserve 2 : lignes 1 et 2), **T15** (réserve 1 : toutes ses vérifications sont passées, mais texte entier adopté, jour 29 ou après ; sortie pour que le lot scellé ne porte que des textes à servir). 7260 y était déjà (même mesure que T25 : ne jamais servir les deux).
- `source/cases-prevues.json` : les cases « fiche » de T15, T19 et T25 deviennent des cases ordinaires tirées de la fiche (scrutin, tension, sens, issue, commission, objet, suppression, `jour_min`) ; cases ajoutées pour T24 et T27 (`jour_min` 17). Table recalculée (`planifier.py`) : 56 jours, elle tient.
- **`verifications/vague-6/`** :
  - `annotation/` : paquet A (3 textes : T25, T27, déjà lus sans écart, et **T19, quatrième lecture**), paquet B (3 raisons : T25 r3 et r4, T27 r2), `cle.json` à part (ne va pas à l'annotateur). Paquet A d'abord. Tiré par `outils/sous_lot.py` puis `outils/paquets.py` d'un lot de travail des fiches en attente (`contenu-v6-essai/attente-lot.json`).
  - `releve/` : scrutins 4746 et 6900, orateurs nouveaux seulement (Hanane Mansouri, Stéphane Viry).
  - `recoupement/liste.md` : la table entière ; **aucun scrutin nouveau** (6900, 4746, 10429, 5384, 3061 déjà libres).
  - `fidelite/a-verifier.md` (portée et huit points précis) et `fidelite/fiches-en-attente.md` (les cinq fiches lisibles). Brief qui nomme le modèle : hors du dépôt.
- Comparaison au retour : `python3 -I outils/comparer.py annotation verifications/vague-6/annotation/cle.json <reponses.json>` ; `python3 -I outils/comparer.py votes verifications/vague-6/releve/cle-votes.json <reponses.json>`.

### Étape 3 — le lot de lancement, scellé (fait)

- **Fichier** : `jeu/textes/a-ne-pas-ouvrir/lot-test.json`, nom et place inchangés (c'est le seul lot que le serveur lise en ligne : `LOT_EN_LIGNE`, `jeu/src/serveur/textes.ts` ; FORMAT.md, « En bref »). `"lot": { "nom": "lancement", "exemple": false, "etat": "final", "date": "2026-12-21", "lancement": true }`, posé dans `source/lot-source.json`, puis `construire.py`. **`confirmations.json`** à côté (9 clés, tableau plus bas).
- **Composition** : seules les fiches dont la fidélité, l'annotation, le relevé et le recoupement sont tous passés. 3 textes d'entrée, 16 textes du jour, aucune réserve. Le texte de rang k s'ouvre à 18h le jour P + k − 1.

| Rang | S'ouvre (P = 21) | S'ouvre (P = 22) | Texte | Tension, sens | Vote |
|---|---|---|---|---|---|
| entrée 1 à 3 | dès l'import | dès l'import | T01, T02, T03 | EM 0, P 1, SO 0 | amendement rejeté, texte adopté, résolution rejetée |
| jour 1 | lun. 21 déc. | mar. 22 déc. | T04 | SR 1 | texte adopté |
| jour 2 | 22 déc. | 23 déc. | T12 | EP 0 | article rejeté |
| jour 3 | 23 déc. | 24 déc. | T06 | S 0 | amendement adopté |
| jour 4 | 24 déc. | 25 déc. | T07 | SO 1 | amendement adopté (texte retiré) |
| jour 5 | 25 déc. | 26 déc. | T08 | T 0 | amendement rejeté |
| jour 6 | 26 déc. | 27 déc. | T09 | EP 1 | texte adopté |
| jour 7 | 27 déc. | 28 déc. | T11 | S 1 | amendement rejeté |
| jour 8 | 28 déc. | 29 déc. | T10 | SR 0 | amendement adopté |
| jour 9 | 29 déc. | 30 déc. | T14 | S 1 | amendement rejeté |
| jour 10 | 30 déc. | 31 déc. | T13 | P 1 | amendement rejeté (texte retiré) |
| jour 11 | 31 déc. | 1er janv. | T16 | EP 1 | amendement adopté |
| jour 12 | 1er janv. | 2 janv. | T17 | EM 0 | amendement rejeté |
| jour 13 | 2 janv. | 3 janv. | T18 | SO 0 | résolution rejetée |
| jour 14 | 3 janv. | 4 janv. | T20 | S 1 | amendement rejeté |
| jour 15 | 4 janv. | 5 janv. | T26 | SO 0 | amendement adopté |
| jour 16 | mar. 5 janv. | mer. 6 janv. | T05 | EM 1 | amendement rejeté |

- Ordre : celui du cinquième agent, sans T24 (les jours 10 à 17 remontent d'un rang). Jamais la même tension deux jours de suite ; aucun orateur deux jours de suite ; 9 rejets sur 16 (3 sur 7 la première semaine) ; « Supprimer » 5 adoptés pour 5 rejetés ; « objet:amendement » 5 adoptés sur 12 ; deux textes entiers, adoptés (T04, T09) ; affaires sociales 5 sur la première fenêtre, entrée comprise (C25). Budget 2027 : T01, T17, T05 (trois, sous les quatre de D-074 point 5, arbitrage à ratifier).
- **Sort final relu le 21 décembre 2026, soir** (D-073 point 7 ; pages des dossiers, `contenu-v6-web/`, identiques à celles de 14h43) : T26 et T20 (au Sénat, commission saisie le 13 octobre, rien depuis), T02 (au Sénat depuis le 3 décembre), T09 (nouvelle lecture adoptée le 16 décembre, au Sénat depuis le 17). Aucun sort renversé. T05, T01, T17 : budget 2027 adopté définitivement le 18 décembre (texte n° 413, lu par le cinquième agent). Les autres : fidélité n° 4, partie 4 (sort inchangé, définitif). **À relire pendant le jeu** : T26 avant le 4 janvier (si le Sénat rétablit l'article 62 et que la loi devient définitive avant que T26 s'ouvre).
- **Confirmations** (`confirmations.json`) : les huit caractères d'empreinte de T18 ont changé avec son rang (13 au lieu de 14 : le rang est dans l'empreinte).

| Clé | Ce qui est relevé | Lecture de Contenu |
|---|---|---|
| `C18:T07:49588291:lignes[0]` | « France » | règle générale sur le séjour irrégulier ; aucune nationalité visée (D-053 point 2) |
| `C17:T11:a6e84c51:raisons[2].texte` | « national » | « procureur national antiterroriste », nom d'une fonction, pas une valeur |
| `C17:T18:75003afe:raisons[2].texte`, `…raisons[3].texte` | « marché » | les marchés publics (la commande publique), pas une valeur |
| `C18:T18:75003afe:titre`, `…lignes[1]`, `…lignes[2]` | « française », « France » | origine de la production achetée ; aucune nationalité de personne visée |
| `C24:lot:-:tension:S:4` | 4 textes S sur 16 (bornes 1 à 3) | lot de lancement : la répartition se juge sur la table entière (S 7 sur 56) ; la borne passe à 4 dès 17 jours |
| `C24:lot:-:tension:L:0` | aucun texte L | lot de lancement : la table en place 7 ; aucune fiche L écrite à ce jour (trois candidats écartés à la lecture) ; à reconfirmer à chaque allongement |

- **Contrôles** (dans `jeu/`) :
  - avant, lot provisoire : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21 --lancement --comptes` : 19 textes, 9 constats bloquants, tous des « à confirmer » sans confirmation (C17 3, C18 4, C24 2), aucun autre ; même résultat avec `--premier-jour 2026-12-22` et avec `--organes textes/a-ne-pas-ouvrir/organes.json` (C15 et C22 passent) ;
  - après le scellement, sans `--lancement` : **« OK »** avec `--premier-jour 2026-12-21` **et** avec `--premier-jour 2026-12-22` (avec et sans `--comptes`, avec et sans `--organes`) ; C27 : aucun vote de plus de 18 mois (le plus ancien : 30 octobre 2025) ;
  - `node outils/controle.ts` : **« Contrôle : OK »** (le vrai lot y est jugé, lot final : OK).
- `construire.py` : 0 bloquant ; il relève, sans bloquer, C22 (Ensemble pour la République 10 au-dessus de 9,2 ; Horizons, LIOT et UDR à 4 sous 4,6 : le serveur l'accepte en lancement, ce qui reste possible), C23 (S 1 sens 0 pour 3) et C24, comme le serveur.

### Étape 4 — le reste du stock et l'allongement (en cours)

- **Le lot couvre 16 jours de textes.** Dernier texte : rang 16, ouvert le **mardi 5 janvier à 18h avec P = 21**, le **mercredi 6 janvier avec P = 22**. Premier soir sans texte : le 6 janvier (P = 21) ou le 7 (P = 22). Le serveur écrit « jours bientot epuises » dès qu'il reste moins de sept jours, soit vers le 30 ou le 31 décembre.
- **Prête, vérifiée, à ajouter par allongement** : T15, mais pas avant le jour 29 (C21 : deux textes entiers adoptés au plus par fenêtre de 28 jours, T04 et T09 tiennent la première).
- **En attente d'une vérification** :
  - T24 : fidélité de r2 seule → jour 17 dès ce retour ;
  - T27 : fidélité de toute la fiche, annotation de r2 (vague 6) ; relevé et recoupement faits → jour 18 ;
  - T19 : fidélité des lignes 1 et 2, quatrième lecture du texte (vague 6) → jour 29 ou après ;
  - T25 : fidélité de r3 et r4 (et doute sur le titre), annotation de r3 et r4 (vague 6) → jour 33 ou après ;
  - 7260 : fiche prête, jamais vérifiée ; même mesure que T25 (l'une ou l'autre).
- **Essai d'allongement fait** (copie, `contenu-v6-essai/allong/`, `contenu-v6-scripts/allonger.py`) : T24 au jour 17 et T27 au jour 18 → `construire.py` 0 bloquant (table recalculée sur la copie), serveur : une seule clé nouvelle à confirmer, `C16:T27:…:raisons[1].depute.elision` (« d'Hanane Mansouri », h muet) ; la clé C24 S:4 devient sans objet (S 4 sur 18 est dans les bornes). 18 jours : dernier texte le 7 janvier (P = 21) ou le 8 (P = 22).
- **Le geste d'allongement**, dans l'ordre : (1) déplacer la fiche de `source/en-attente/` dans `source/lot-source.json`, rôle `jour`, rang suivant, note « Attente » retirée (`allonger.py` le fait sur une copie : le refaire sur la source, ou copier sa sortie) ; (2) retirer sa case de `source/cases-prevues.json` ; (3) `plan`, puis `bld` (`contenu-v5-scripts/env.sh`) ; (4) `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour <P réel>` : les clés données doivent être celles qu'on attend, et rien d'autre ; les ajouter à `confirmations.json`, retirer celles « sans objet » ; « OK » attendu ; (5) `node outils/controle.ts`. **Ne jamais toucher un texte déjà ouvert** (rôle, rang, contenu : C30, C32) ; `"lancement": true` reste tant qu'il y a moins de 56 jours ou moins de 3 réserves.
- **Pour 20 jours vérifiés avant le 2 janvier** : T24 et T27 (vérifications ci-dessus), puis deux fiches neuves, jours 19 et 20 de la table recalculée sur la copie : case AB (« tradition », sens 0, rejeté, à remplacer) et la case de 6077 (solidarité, sens 0, rejeté), puis leurs quatre vérifications.
- **Candidats lus et écartés (sixième agent)** : 6077 (sous-amendement à un amendement lui-même rejeté : la mesure ne se lit pas seule) ; 6203 (amendement de précision ; les orateurs « contre » parlent de l'article 2, pas de l'amendement) ; recherche d'une tension T dans `stock-tout` : rien d'utilisable. Pistes non lues jusqu'au bout : 9202 (article premier adopté, corps de catégorie B pour les AESH, 161-119 : orateurs des deux côtés, dont Horizons et UDR contre), 5106 et 5107 (dossier « usage » u1), 6125, 6288, 5441. À éviter : 8609 (conflit avec l'essai 2, recoupement de la vague 5).
- Table : la case du jour 26 (précaution, sens 0, adopté) nommait deux pistes en conflit avec l'essai 2 (recoupement de la vague 5) : à ne pas prendre.

## 22 décembre 2026, nuit — septième agent Contenu : allongement (T24), reprises de la vague 6, fiches des jours 19 et suivants

*Même méthode, mêmes outils. Copies de l'état de départ : `contenu-v7-sauvegarde/` du dossier de travail (`avant-allongement/` : source, lot, confirmations, table, avant tout geste) ; scripts : `contenu-v7-scripts/` (`entrer.py`, `scan.py`, `env.sh`) ; corrections : `contenu-v7-fiches/` ; essais sur copies : `contenu-v7-essai/`. Message de l'orchestrateur (résultats de la vague 6, commit e73e534) traité avant les fiches nouvelles ; il lève, pour le seul allongement de T24, la consigne de ne pas toucher `lot-test.json` et `confirmations.json`.*

### Étape 1 — allongement du lot : T24 au jour 17 (fait)

- **Fidélité de T24 r2 : OK** (`verifications/fidelite/rapport-5-2026-12-21.md`) ; T24 avait toutes ses autres vérifications. Elle entre au lot au **jour 17** (rang 17).
- Geste, dans l'ordre : `contenu-v7-scripts/entrer.py` (fiche déplacée de `source/en-attente/` dans `source/lot-source.json`, rôle `jour`, rang 17 ; note « Attente » retirée, notes « Place » et « Vérifications » écrites ; le script vérifie qu'aucun texte déjà au lot ne change) ; case 5384 retirée de `source/cases-prevues.json` ; `plan`, puis `bld` : 0 bloquant. Comparaison du lot avant et après : seul T24 s'ajoute ; listes des groupes et des commissions inchangées ; `lot` inchangé (`lancement: true`, `final`, date du 21 décembre 2026).
- **Confirmations** : `C24:lot:-:tension:S:4` retirée (sans objet : avec 17 jours, la borne passe à 4) ; restent 8 clés (`C24:lot:-:tension:L:0` reste à confirmer : aucune fiche L écrite).
- Contrôles (dans `jeu/`) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21` : **OK** ; même chose avec `--premier-jour 2026-12-22` : **OK** (avec et sans `--organes textes/a-ne-pas-ouvrir/organes.json`, avec et sans `--comptes`) ; `node outils/controle.ts` : **« Contrôle : OK »**.
- **Le lot couvre 17 jours.** Dernier texte : rang 17, **mercredi 6 janvier à 18h avec P = 21**, **jeudi 7 janvier avec P = 22**.

### Étape 2 — reprises de la vague 6 (fait)

- **T27** (fidélité « à corriger », rapport n° 5) : r2 et r3 remplacées par les textes du rapport, mot pour mot (r2, option (a) recommandée : « Le problème est une administration trop lente : renoncer à vérifier, ce n'est pas la réparer. », 93 signes ; r3 : « Cessons de traiter en suspects ceux qui respectent les lois et font tourner nos entreprises, nos hôpitaux. », 106 signes), mêmes extraits ; note « Choix » corrigée (groupes RN, UDR, LIOT, SOC) ; notes « r2 », « r3 », « Fidélité (rapport n° 5) », « Attente ». Annotation de la vague 6 sans écart sur T27 ; relevé : écart de convention seulement (tranché, `vague-6/releve/comparaison.txt`).
- **T25** (fidélité « à corriger », titre seul) : titre du rapport, **« Supprimer la baisse des droits après rupture conventionnelle »** (60 signes) ; notes « Titre », « Fidélité (rapport n° 5) », « Annotation (vague 6) » (r3 et r4 lues du bon côté), « Attente ».
- Méthode : source de travail des deux fiches (`contenu-v6-scripts/attente.py faire`), `outils/corriger.py` (`contenu-v7-fiches/corr-v7a.json`), `construire.py` sur la copie (longueurs et mots de valeur : rien de nouveau ; les bloquants C21 et C23 de la copie viennent de la copie, comme à la vague 6), puis `attente.py rendre` vers `source/en-attente/`.
- **Paquet d'annotation de reprise** : `verifications/vague-7/annotation-reprise/` : `paquet-textes.md` (T25 seul, titre changé), `paquet-raisons.md` (T27 r2 et r3), `cle.json` à part (ne va pas à l'annotateur). Paquet A d'abord. Les codes sont ceux de la vague 6 pour les mêmes éléments (ils ne dépendent que des identifiants) : l'annotateur ne lit pas les paquets ni les réponses de la vague 6. Comparaison au retour : `python3 -I outils/comparer.py annotation verifications/vague-7/annotation-reprise/cle.json <reponses.json>`. Si T27 r2 est lue « indépendance », prendre l'option (b) du rapport n° 5 (note « r2 »).
- **T19 retirée** (quatrième lecture à l'aveugle : « sécurité ou liberté », pas « égalité ou mérite » ; règle de la vague 5) : fiche déplacée dans `source/retirees/T19-10429.json` (note « Retrait »), sortie du stock prêt. Sa case de la table redevient « à remplacer » (AI : égalité ou mérite, sens 1, adopté, objet amendement). Table recalculée : elle tient ; `bld` : 0 bloquant.
- **Stock prêt après ces gestes** : T15 (vérifiée, jour 29 ou après, C21) ; T27 (après l'annotation de reprise : jour 18) ; T25 (après l'annotation de reprise : jour 33 ou après, C21) ; 7260 (jamais vérifiée ; même mesure que T25, l'une ou l'autre).

### Étape 3 — fiches des jours 19 et suivants (en cours ; mis à jour à chaque fiche)

- **T28 · scrutin 2257 · jour 19 · « Abroger la retraite à 64 ans »** (solidarité collective ou responsabilité individuelle, sens 0, résolution adoptée, sans commission). Proposition de résolution de Stéphane Peu (DLR5L17N51999, texte adopté n° 133, 5 juin 2025, 198 pour, 35 contre). Raisons : Stéphane Peu (GDR, attendue), Mathilde Panot (LFI-NFP, inattendue pratique), Éric Michoux (UDR, attendue), Marie-Agnès Poussier-Winsback (Horizons, inattendue croisée). Fiche : `source/en-attente/T28-2257.json` (note « Attente »).
  - Pourquoi elle : « solidarité ou responsabilité » est la grande tension la plus en retard (B1) ; le jour 18 est « indépendance ou ouverture » (T27) ; la forme « résolution » passe à un adopté pour deux rejetés, et l'objet « amendement » (5 adoptés, 9 rejetés) n'est pas chargé ; Horizons, le groupe le plus bas du lot (C22), gagne une raison ; aucun orateur de T27.
  - Points à savoir : le vote a plus de 18 mois (C27 à confirmer à l'entrée ; premier texte du lot dans ce cas, plafond d'un cinquième) ; la ligne 3 dit qu'une résolution ne change pas la loi (« Texte adopté » ne doit pas se lire comme une abrogation) ; la suspension de la réforme par la loi de financement de la sécurité sociale pour 2026 n'est pas dite (question posée à la fidélité, point 4) ; r3 : le groupe s'appelait « UDR » au scrutin (organe PO847173), la fiche écrit « Union des droites pour la République » (organe PO872880, libellé de `organes.json`) — `ajouter.py` a été passé avec « UDR », puis le libellé corrigé (note « r3 ») ; thème de campagne présidentielle, servi en janvier (garde-fou 3 tenu).
  - Fabrication : brouillon `contenu-v7-fiches/T28.json` ; `outils/ajouter.py` sur une copie de la source (`contenu-v7-fiches/src-T28.json`) ; r1 réécrite après `construire.py` (le mot « solidarité » relevé par C17).
  - Essai de placement (copie `contenu-v7-essai/plan19/` : T27 au jour 18, T28 au jour 19, cases 4746, 6077 et 2257 retirées) : `planifier.py` trouve un ordre ; `construire.py` : 0 bloquant ; `controle-textes.ts` avec P = 21 et P = 22 (avec `--organes`, `--comptes` et les confirmations du lot) : seuls deux « à confirmer » attendus, `C27:T28:62bac917:vote.date` et `C16:T27:f06fff59:raisons[1].depute.elision` (« Hanane Mansouri », élision « d' »). Ces deux clés seront à ajouter à `confirmations.json` au moment de l'allongement, pas avant (la clé de T28 change si la fiche change).
  - Table (`source/cases-prevues.json`) : case 6077 retirée (écarté : texte retiré le jour même) ; case 3478 devenue « à remplacer » (AJ ; écarté : discussion commune de dix amendements, sur le coût du travail) ; case T28 ajoutée (`jour_min` 19) ; cases T27 (`jour_min` 18) et T25 (titre changé) mises à jour. `plan` : un ordre trouvé. `construire.py` sur la vraie source, sorties à part : `lot-test.json`, `fiches.md` et `controles.md` identiques à ceux du dépôt, donc non réécrits.
  - **Paquets de la vague 7, prêts** (`verifications/vague-7/`) : `fidelite/a-verifier.md` (dix points) et `fidelite/fiches-en-attente.md` ; `annotation/paquet-textes.md`, `annotation/paquet-raisons.md`, `annotation/cle.json` à part (sous-lot T28 par `outils/sous_lot.py`, paquets par `outils/paquets.py`) ; `releve/feuille-votes.md`, `releve/cle-votes.json` (le relevé trouvera « UDR » pour Éric Michoux : écart de libellé attendu) ; `recoupement/liste.md` (ligne neuve : jour 19, 2257 ; mesures à chercher dans les essais : la retraite à 64 ans et les 43 annuités, quel que soit le dossier, dont la proposition de loi d'abrogation DLR5L17N51980 et la suspension de 2025).
- **Jour 20 : aucune fiche écrite.** Il faut une tension autre que « solidarité ou responsabilité » (jour 19) ; « indépendance ou ouverture », « sécurité ou liberté » et « État ou privé » sont à 4 textes du jour, la borne de C24 jusqu'au jour 24. Candidats lus et écartés : 1266 (scrutin de liste paritaire dans les petites communes : tension ambiguë, tradition, égalité ou décision locale) ; 601 (repas à 1 euro, tarif progressif : tension illisible) ; 10401 (pouvoir de dérogation du préfet : texte retiré le jour même) ; 9973 (avantage fiscal de l'article 4 du logement : même mesure que T09, ligne 2) ; 4996 (loi de finances 2026) ; scrutins sur la Corse (DLR5L17N54218), le millefeuille territorial (DLR5L17N52750), les hydrocarbures outre-mer (DLR5L17N53304), la sûreté dans les transports (DLR5L16N49176), le narcotrafic (DLR5L17N50169), l'ordre public (DLR5L17N53980) : dossiers exclus ; Martinique et territoires zéro chômeur : votes sans opposition ; 838 : un seul groupe argumente contre. Écartés plus tôt dans la nuit (avant T28) : 10170 et 6077 (textes retirés), 4857 (mesure rétablie en commission mixte paritaire), 10171, 6574, 2983, 6136, 6993 à 6996, 10118 (techniques), 9925 (faible), 6075 (demande de rapport), 492, 493, 850, 851, 993 à 995, 1333, 5241 (dossiers exclus), 3478 (discussion commune), 5741, 5941, 5958, 4518, 9052 à 9059 (hors des huit tensions), 8956 (coalitions mêlées), 853 (troisième impôt sur la fortune), 4288 (« État ou privé » plein), 3262 (« indépendance ou ouverture »), 6133 (motion de procédure) ; pistes du sixième agent : 9202 et 5107 (tension floue), 5106 (dimension religieuse), 6125 (technique), 6288 (« indépendance ou ouverture » plein), 5441 (deux groupes contre seulement).
- **Ce qui débloquerait le jour 20** (à trancher par l'orchestrateur ; ce n'est pas une décision de Contenu) : (a) une fiche « sécurité », sens 0, ou « État ou privé », sens 0, au jour 20, avec une confirmation de C24 (5 textes du jour sur 20), comme la clé « S:4 » d'avant l'allongement : cela va dans le sens de B1 (quatre grandes tensions à 11 ou 12 textes) et corrige les écarts de C23 sur ces deux tensions (1 sens 0 pour 3 sens 1) ; (b) une des quatre petites tensions (« décision locale ou nationale » est à 0), dont le stock lu cette nuit n'a rien donné de net ; (c) en attendant, le lot s'arrête au jour 19 avec T27 et T28 (dernier texte le 8 janvier avec P = 21, le 9 avec P = 22).

## 22 décembre 2026, nuit — huitième agent Contenu : allongement (T27), reprises de la vague 7, fiches des jours 20 et suivants

*Même méthode, mêmes outils. Copies de l'état de départ : `contenu-8/sauvegarde/` du dossier de travail (source, cases prévues, table, lot, confirmations, fiches en attente, avant tout geste) ; scripts : `contenu-8-scripts/` (`env.sh`, `resume.py`, `comptes.py`, `scan8.py`, `cherche.py`) ; brouillons et corrections : `contenu-8/fiches/` ; essais sur copies : `contenu-8/essai/`. Message de l'orchestrateur (résultats de la vague 7, commit 3568249) traité avant les fiches nouvelles ; il lève, pour le seul allongement de T27, la consigne de ne pas toucher `lot-test.json` et `confirmations.json`.*

### Étape 1 — allongement du lot : T27 au jour 18 (fait)

- **Vérifications de T27 toutes passées** : fidélité (rapport n° 5, retouches faites ; rapport n° 6 : OK, sort au Sénat relu le 22 décembre 2026, rien depuis le 12 décembre 2025) ; annotation (vague 6 ; reprise de la vague 7 sur r2 et r3 : 0 écart) ; relevé (vagues 5 et 6) ; recoupement (libre).
- Geste, dans l'ordre : `contenu-v7-scripts/entrer.py` (fiche déplacée de `source/en-attente/` dans `source/lot-source.json`, rôle `jour`, rang 18 ; note « Attente » retirée, notes « Place » et « Vérifications » écrites ; aucun texte déjà au lot ne change) ; case 4746 retirée de `source/cases-prevues.json` ; `plan`, puis `bld` : 0 bloquant. Lot avant et après comparé par programme : seul T27 s'ajoute (empreinte `f06fff59…`) ; `lot`, groupes et commissions inchangés (`lancement: true`, `final`, date du 21 décembre 2026).
- **Confirmations** : `C16:T27:f06fff59:raisons[1].depute.elision` ajoutée (« d'Hanane Mansouri », h muet) ; 9 clés.
- Contrôles (dans `jeu/`) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21 --lancement --comptes` : **OK** ; même chose avec `--premier-jour 2026-12-22` : **OK** ; avec `--organes textes/a-ne-pas-ouvrir/organes.json --comptes` (sans `--lancement`), P = 21 et P = 22 : **OK** ; `npm run -s controle` : **« Contrôle : OK »**.
- **Le lot couvre 18 jours.** Dernier texte : rang 18, **jeudi 7 janvier à 18h avec P = 21**, **vendredi 8 janvier avec P = 22**.

### Étape 2 — reprises de la vague 7 (fait)

- **T28** (fidélité « à corriger », `verifications/fidelite/rapport-6-2026-12-22.md`) : titre et ligne 2 du rapport, mot pour mot : **« Demander l'abrogation de la retraite à 64 ans »** (45 signes) ; ligne 2 : **« Elle a aussi avancé de 2035 à 2027 les 43 années de cotisation pour une retraite complète. »** (90 signes). Note « Suite » précisée (loi n° 2025-1403, article 105 : les deux calendriers décalés d'une génération ; rien n'est abrogé ; la résolution n'est pas renversée). Notes « Titre », « Lignes », « Fidélité (rapport n° 6) », « Annotation (vague 7) », « Attente ». Méthode : `contenu-v6-scripts/attente.py faire`, `outils/corriger.py` (`contenu-8/fiches/corr-v8a.json`), `construire.py` sur la copie (longueurs et mots de valeur : rien ; le bloquant C23 de la copie vient de la copie), `attente.py rendre`. Case 2257 de la table mise à jour (sujet, état).
- **Paquet d'annotation de reprise n° 2** : `verifications/vague-7/annotation-reprise-2/` : `paquet-textes.md` (le texte de T28 seul : titre et ligne 2 changés ; les raisons ne changent pas, pas de paquet B), `cle.json` à part (ne va pas à l'annotateur). Le code du texte est celui de la vague 7 (il ne dépend que de l'identifiant) : l'annotateur ne lit ni le paquet ni les réponses de la vague 7. Comparaison au retour : `python3 -I outils/comparer.py annotation verifications/vague-7/annotation-reprise-2/cle.json <reponses.json>`.
- **T28 n'entre pas encore** : elle attend cette annotation (et le choix du titre par UX, que le rapport demande). À son entrée, la clé `C27:T28:…:vote.date` (vote de plus de 18 mois) se recalcule : l'empreinte a changé ; l'outil la redonne.
- **T25** : titre confirmé par la fidélité n° 6 (60 signes) ; reste au stock, jour 33 ou après (C21).

### Étape 3 — fiches des jours 20 et suivants (fait pour le jour 20 ; jours 21 à 26 non couverts)

- **T29 · scrutin 7372 · jour 20 · « Nationaliser ArcelorMittal France »** (État ou privé, sens 0, article adopté, commission des finances). Article premier de la proposition de loi d'Aurélie Trouvé (LFI-NFP, n° 1950, déposée le 14 octobre 2025 ; dossier DLR5L17N52977), adopté en deuxième lecture le 11 juin 2026, 93 pour, 44 contre. Raisons : Nicolas Sansu (GDR, attendue), Philippe Brun (SOC, inattendue pratique : le coût), Emmanuel Mandon (Les Démocrates, attendue), Matthieu Bloch (UDR, inattendue pratique : la dette). Fiche : `source/en-attente/T29-7372.json`.
  - Pourquoi elle : option (a) de la note du septième agent, retenue par l'orchestrateur (une confirmation de C24, `EP:5`, jusqu'au jour 24, où la borne monte à 5) ; C23 : « État ou privé » passe de 1 sens 0 pour 3 sens 1 à 2 pour 3 ; forme « article » à un adopté pour un rejeté ; commission des finances à 4 dans la première fenêtre ; aucun orateur de T28 ; pourvoit la case « remplacement AG » (EP, sens 0, adopté).
  - Points à savoir : texte encore en navette (Sénat : rejet le 25 février et le 10 décembre 2026 ; troisième lecture à l'Assemblée, texte n° 3613) : D-073 point 7 ne s'applique pas, comme pour T09 ; sort à relire avant le 9 janvier. Lignes : « environ 15 000 salariés » (rapport n° 2123 : 15 400), « dix sites » (rapport n° 2872) ; « quarantaine de sites » et « premier producteur mondial » de l'exposé des motifs non repris (fidélité, points 2 et 4). Horizons reste le groupe le plus bas (C22) : aucun député Horizons n'a parlé et voté sur cet article.
  - Fabrication : brouillon `contenu-8/fiches/T29.json` ; `outils/ajouter.py` sur une copie de la source (`contenu-8/essai/v8/`, T28 entrée au jour 19 par `entrer.py` sur une copie) : orateurs, votes et groupes vérifiés, extraits de 134 à 505 signes.
  - Essai de placement (copie `contenu-8/essai/v8/` : T27 au jour 18, T28 au jour 19, T29 au jour 20) : `planifier.py` trouve un ordre ; `construire.py` : 23 textes, **0 bloquant** ; `controle-textes.ts` avec P = 21 et P = 22, avec `--lancement`, avec `--organes`, avec `--comptes` : seuls trois « à confirmer » attendus, `C18:T29:932c9230:titre` (« France » dans le nom de la société), `C24:lot:-:tension:EP:5` et `C27:T28:0eabcc39:vote.date` ; avec ces clés : « Contrôle des textes : OK » partout.
  - Table (`source/cases-prevues.json`) : case « remplacement AG » pourvue (scrutin 7372, `jour_min` 20, « fiche écrite, en attente (vague 8) ») ; `plan` : un ordre trouvé ; `bld` sur la vraie source : 21 textes, 0 bloquant. **`lot-test.json` et `confirmations.json` inchangés** (empreinte du lot comparée avant et après) ; contrôles du lot scellé, P = 21 et P = 22 : OK ; `npm run -s controle` : OK.
  - **Paquets de la vague 8, prêts** (`verifications/vague-8/`) : `fidelite/a-verifier.md` (dix points) et `fidelite/fiches-en-attente.md` ; `annotation/paquet-textes.md`, `annotation/paquet-raisons.md`, `annotation/cle.json` à part (sous-lot T29 par `outils/sous_lot.py`, paquets par `outils/paquets.py`) ; `releve/feuille-votes.md`, `releve/cle-votes.json` à part ; `recoupement/liste.md` (en-tête de la vague 8 : la mesure et les scrutins des deux lectures à chercher dans les essais).
- **Jours 21 à 26 : aucune fiche écrite.** Contraintes : au jour 21, ni « État ou privé » (jour 20) ni « sécurité ou liberté » ni « indépendance ou ouverture » (4 textes du jour chacune, borne de C24 jusqu'au jour 24) ; restent « solidarité ou responsabilité » (sens 1 de préférence) et les quatre petites tensions, dont « local ou national » à 0. Formes : l'objet « amendement » (5 adoptés, 9 rejetés) n'accepte plus qu'un rejet ; l'objet « texte » (2 adoptés, 0 rejeté) n'accepte pas d'adoption. Affaires sociales à 5 dans la première fenêtre (C25 : une place).
  - Candidats lus et écartés : 9906, 9907, 9913, 9915, 9939 (logement, article 1 : rénovation urbaine, pas « local ou national ») ; 9943 (opérations d'intérêt local : les deux côtés invoquent la démocratie locale) ; 2574, 2580 (texte rejeté ensuite en entier, 2653 : D-073 point 7) ; 5167 (un seul groupe du côté contre : C14) ; 4561 (tension entre égalité ou mérite et solidarité ou responsabilité ; un seul groupe d'un côté) ; 4517, 4488 (techniques) ; 9242 (technique, débat d'obstruction) ; 8428 (cohérence juridique) ; 1544 (tension floue) ; 10386 (prix de référence des cartes de cinéma : tension floue) ; 8676 (plafond des titres-restaurant : tension floue) ; 10170, 10171, 10172 (proposition de loi retirée le 27 novembre 2026, le lendemain du vote : écartée comme 6077).
  - Pistes gardées (à finir par le neuvième agent) : **8294** (protection des enfants, amendement de suppression de l'enquête systématique de personnalité, adopté 63 contre 60 le 16 juillet 2026) : sécurité ou liberté, sens 0, pour le jour 25 ; deux groupes de chaque côté (DR, RN ; LFI-NFP, ÉcoS) ; sort final à relire (commission mixte paritaire adoptée, scrutin 10382 : l'alinéa est-il rétabli ?). **5476** (soins palliatifs, deuxième lecture, maisons d'accompagnement « à but non lucratif ») : État ou privé, sens 0, jour 33 ou après ; distinct du dossier des essais à faire confirmer par le recoupement. **2745** (Mayotte, suppression de la procédure d'expropriation exceptionnelle) : État ou privé, sens 1, jour 33 ou après ; sort en commission mixte paritaire à relire.
  - Ce qui manque, franchement : un texte propre dans une petite tension (égalité ou mérite, précaution ou innovation, tradition ou changement, local ou national) pour les jours 21 à 24. Les scrutins récents de ces tensions ont presque tous un seul groupe d'un côté, une tension double ou un sort renversé. Le stock de la table pour ces jours est fait de cases « à remplacer » (AB, AI, D…) sans scrutin.

## 22 décembre 2026 — neuvième agent Contenu : entrées de T28 et T29, fiches des jours 21 à 23, blocage du jour 24

*Même méthode, mêmes outils. Dossier de travail : `contenu-9/` (sauvegardes avant chaque geste dans `contenu-9/sauvegarde/`, brouillons dans `contenu-9/fiches/`, essais sur copies dans `contenu-9/essai/`, pages de l'Assemblée téléchargées dans des dossiers à part, `contenu-9/web-*`), scripts dans `contenu-9-scripts/` (`scan9.py` : 809 candidats du stock, amendements rapprochés par le titre du dossier). Deux messages de l'orchestrateur traités avant les fiches nouvelles ; ils lèvent, pour les seules entrées de T28 et T29, la consigne de ne pas toucher `lot-test.json` et `confirmations.json`. Aucun commit par Contenu.*

### Étape 1 — T28 au jour 19, retouches de T29, règle du groupe (fait ; commité par l'orchestrateur)

- **T28 entrée au jour 19** (`entrer.py`, case 2257 retirée, `plan`, `bld`) ; lot comparé avant et après : seul T28 s'ajoute. Clé `C27:T28:0eabcc39:vote.date` (vote de plus de 18 mois ; T28 est le seul du lot, plafond d'un cinquième loin).
- **T29 : les trois retouches du rapport de fidélité n° 7**, mot pour mot : ligne 1 « L'État achèterait cette filiale. Le groupe, géant de l'acier, a 15 000 salariés en France. » ; ligne 3 « Une dizaine de sites en dépendent, dont les hauts-fourneaux de Dunkerque et Fos-sur-Mer. » ; r3 « L'acier peut se relever avec les industriels, les chercheurs et les investisseurs, sans rachat public. »
- **`FORMAT.md`, parties 3 et 4** : règle « Un groupe qui a changé depuis la séance » (le groupe est celui du jour de la séance, du dépôt pour l'auteur ; un groupe renommé prend son nom actuel ; la note le dit).
- **Paquet d'annotation de reprise de T29** : `verifications/vague-8/annotation-reprise/` ; retour : 0 écart.

### Étape 2 — T29 au jour 20 (fait ; commité par l'orchestrateur)

- **T29 gardée au jour 20.** La déplacer dans les jours 20 à 26 ne débloque rien : jusqu'à 24 textes du jour, « sécurité ou liberté » et « indépendance ou ouverture » sont à 4 (borne haute de C24) et « État ou privé » à 5 quel que soit l'ordre.
- Clés ajoutées : `C18:T29:0679dc4e:titre`, `C18:T29:0679dc4e:lignes[0]` (« France » dans le nom de la société et dans la ligne 1), `C24:lot:-:tension:EP:5` ; **13 clés**. Lot comparé : seul T29 s'ajoute.
- Contrôles du lot scellé (relancés le 22 décembre 2026, en fin de travail) : `controle-textes.ts` P = 21 et P = 22, avec `--lancement --comptes` et avec `--organes … --comptes` : **OK** ; `npm run -s controle` : **« Contrôle : OK »**.
- **Le lot couvre 20 jours** (23 textes, 3 d'entrée). Dernier texte : rang 20, **samedi 9 janvier à 18h avec P = 21**, **dimanche 10 janvier avec P = 22**.

### Étape 3 — fiches des jours 21 à 23 (écrites, en attente de la vague 9)

Contraintes des jours 21 à 24 : ni « sécurité ou liberté » ni « indépendance ou ouverture » (4 chacune, borne de C24 jusqu'à 24 textes du jour), ni « État ou privé » (5, clé EP:5) ; au jour 24, toutes les tensions doivent avoir 2 textes (borne basse), sauf « local ou national » (clé L:0) : il manquait un « précaution ou innovation » et un « tradition ou changement ». C23 impose le sens des prochains textes : S en sens 0, SO en sens 1, SR en sens 1. C25 : affaires sociales à 5 dans la première fenêtre (entrée comprise) : une seule place jusqu'au jour 28.

Ordre voulu : **T31 au jour 21, T30 au jour 22, T32 au jour 23** (deux « précaution ou innovation » ne se suivent pas).

- **T31 · scrutin 10277 · jour 21 · « Retirer le critère d'âge pour examiner les embryons »** (précaution ou innovation, sens 0 ; amendement rejeté ; commission des affaires sociales). Amendement n° 32 d'Anne-Laure Blin (DR) et identiques, à l'article premier de la proposition de loi sur le diagnostic préimplantatoire des aneuploïdies (dossier DLR5L17N55079), rejeté le 2 décembre 2026, 43 contre 66. Raisons : Anne-Laure Blin (DR, attendue), Lisette Pollet (RN, pratique), Constance de Pélichy (LIOT, attendue ; sa troisième raison au lot, plafond atteint), Léa Balage El Mariky (ÉcoS, pratique). Prend la dernière place des affaires sociales (C25). **À juger** : même débat que l'entrée 2 (T02) ; D-073 point 6 le permet. Titre en « Retirer » : l'amendement ne supprime qu'un alinéa (A.7, point 14).
- **T30 · scrutin 8308 · jour 22 · « Rendre imprescriptibles les crimes commis sur des mineurs »** (tradition ou changement, sens 1 ; amendement adopté ; commission spéciale protection des enfants). Amendement n° 362 d'Arnaud Bonnet (ÉcoS), après l'article 11 du projet de loi relatif à la protection des enfants (dossier DLR5L17N54372), adopté le 16 juillet 2026, 93 contre 51. Raisons : Arnaud Bonnet (ÉcoS, attendue), Nathalie Colin-Oesterlé (Horizons, pratique), Sophie Blanc (RN, attendue), Yannick Monnet (GDR, pratique). **Sort réduit, pas renversé** : la commission mixte paritaire (texte n° 3558, article 11 bis A, scrutin 10382) garde l'imprescriptibilité pour les seuls viols sur mineurs et supprime la partie civile (ligne 3) : la fidélité dit si la ligne 3 doit dire le sort (point 16). Ce scrutin avait été écarté en « sécurité ou liberté » (case « remplacement AA ») ; il est lu ici en « tradition ou changement ».
- **T32 · scrutin 6586 · jour 23 · « Supprimer l'encouragement à stocker l'eau en montagne »** (précaution ou innovation, sens 0 ; amendement rejeté ; commission du développement durable). Amendements n° 66 (Sylvie Ferrer, LFI-NFP) et 116 (Marie Pochon, ÉcoS) de suppression de l'article 4 de la proposition de loi pour une montagne vivante et souveraine (dossier DLR5L17N54006), rejetés le 13 mai 2026, 18 contre 52. Raisons : Sylvie Ferrer (LFI-NFP, attendue), Marie Pochon (ÉcoS, pratique), Alexis Jolly (RN, attendue), Didier Padey (Les Démocrates, pratique). Sort relu : l'article 4 demeure dans le texte de la commission mixte paritaire (n° 3068, adopté les 20 et 21 juillet 2026). Si l'annotation lit « tradition ou changement », l'ordre devient T30 (21), T31 (22), T32 (23).
- Fabrication : brouillons `contenu-9/fiches/T30.json`, `T31.json`, `T32.json` ; `outils/ajouter.py` sur une copie de la source (`contenu-9/essai/lot9/`) : orateurs, votes et groupes vérifiés. Corrections faites pendant l'essai : étape « aucune » pour un amendement rejeté (C9) ; titre de T31 hors « Supprimer » (A.7-14) ; r4 de T31 sans le mot « État » (C17) ; ligne 2 de T32 ramenée à 86 signes (C5) ; r2 de T30 resserrée sur l'extrait (« retarde souvent […], parfois bien au-delà »).
- **Essai de placement** (copie `contenu-9/essai/lot9/` : T31 au jour 21, T30 au jour 22, T32 au jour 23 ; cases « remplacement AC », « E » et « H » retirées) : `planifier.py` trouve un ordre ; `construire.py` : 26 textes, **0 bloquant** ; `controle-textes.ts` avec P = 21 et P = 22, avec `--lancement --comptes`, avec `--lancement --organes`, avec `--organes --comptes` : un seul « à confirmer » neuf, **`C16:T30:e5913fdb:raisons[3].depute.elision`** (« de Yannick Monnet », nom en Y) ; avec cette clé : **« Contrôle des textes : OK » partout**. La clé change si la fiche change : la reprendre de l'outil à l'entrée.
- Fiches en attente : `source/en-attente/T31-10277.json`, `T30-8308.json`, `T32-6586.json`. Table (`source/cases-prevues.json`) : cases « remplacement AC » (T, 1, adopté), « E » et « H » (P, 0, rejeté) retirées ; trois cases « fiche écrite, en attente (vague 9) », `jour_min` 21 ; `plan` les place aux jours 26, 45 et 55 (la table ne fixe qu'un jour minimal ; l'ordre voulu est celui ci-dessus). `bld` sur la vraie source : 23 textes, 0 bloquant ; **`lot-test.json` et `confirmations.json` inchangés** (comparés octet par octet).
- **Paquets de la vague 9, prêts** (`verifications/vague-9/`) : `fidelite/a-verifier.md` (31 points) et `fidelite/fiches-en-attente.md` ; `annotation/paquet-textes.md`, `annotation/paquet-raisons.md`, `annotation/cle.json` à part (sous-lot par `outils/sous_lot.py`, paquets par `outils/paquets.py`) ; `releve/feuille-votes.md`, `releve/cle-votes.json` à part ; `recoupement/liste.md` (en-tête de la vague 9 : trois lignes neuves et les mesures à chercher).
- **À l'entrée** (après la vague 9, dans l'ordre T31, T30, T32) : `entrer.py` (rangs 21, 22, 23), retrait des trois cases (scrutins 10277, 8308, 6586), `plan`, `bld`, la clé C16 de T30, les contrôles. Le lot irait au **jour 23 : mardi 12 janvier à 18h avec P = 21, mercredi 13 janvier avec P = 22**.
- Points de vigilance laissés par ces trois fiches : C21, la phrase fixe de suppression est à 4 adoptés sur 12 (borne d'un tiers) : **le prochain texte à phrase fixe doit être adopté** ; l'objet « amendement » est à 6 adoptés sur 17 : un rejet de plus tient tout juste (6 sur 18), deux non. C22 (lot écrit, 104 raisons, bornes 6,3 à 12,6) : Rassemblement National à 13 et Horizons à 6, hors bornes (à confirmer, sans blocage) ; les jours suivants doivent prendre Horizons, Les Démocrates et LIOT, et éviter RN et ÉcoS.

### Pistes du huitième agent : verdicts

- **8294 écartée.** Le texte de la commission mixte paritaire (n° 3558, article 706-47-5) ne rétablit pas l'enquête de personnalité : le sort tient. Mais la tension ne tient pas : les deux côtés défendent la protection des victimes (pour : « excuses sociologiques », « pas urgent » ; contre : « comprendre, repérer d'autres victimes ») ; aucune raison contre ne sert la liberté.
- **5476 et 2745** : non employées (État ou privé, jour 33 ou après, inchangé).

### Candidats lus et écartés (neuvième agent)

838 (un seul groupe argumente contre : C14) ; 7403 (amendement rédactionnel du Gouvernement sur le texte de la commission mixte paritaire) ; 6317 (mêmes orateurs et même dossier que T11) ; 6136 à 6151 (restitution de biens culturels : débat technique sur les délais) ; abrogation du Code noir (amendements juridico-symboliques) ; 1267 à 1296 (mode de scrutin municipal : trop proche d'un sujet des essais) ; 5940 (un seul groupe argumente pour) ; 853 et 881 (même sujet que T01) ; 55099 (texte retiré) ; 10027 (encadrement des loyers : débat de procédure, les deux côtés invoquent la décision locale) ; 7244 (contrat d'association des écoles privées : le côté contre défend le contrôle de l'État et la cohérence, pas le changement ; lecture « État ou privé » probable) ; 9202 (corps des accompagnants d'élèves handicapés : le côté contre ne parle que de coût, de formation et de concours) ; 6615 (glaciers : débat non lu, la place « précaution » du jour 23 étant prise par T32) ; amendements des budgets 2025 et 2026 (pas d'exposé dans l'index ; la première partie du budget 2026 a été rejetée : sort à relire un à un).

### Jour 24 et suivants : non couverts, ce qui bloque, ce que coûterait chaque assouplissement

Au jour 24, restent permises « solidarité ou responsabilité » (sens 1), « égalité ou mérite », « tradition ou changement » et « local ou national » (« précaution ou innovation » est au jour 23). Après recherche large (809 candidats, toutes tensions), **aucun texte propre hors affaires sociales** dans ces quatre tensions. Deux règles bloquent les seuls candidats trouvés ; aucune n'a été assouplie :

1. **C25 (bloquant)** : affaires sociales à 6 dans la première fenêtre (T02, T04, T12, T08, T10, T31) jusqu'au jour 28. Candidat bloqué : **5948** (fraudes sociales, amendement n° 415 de Pauget, rejeté 54 contre 83 le 31 mars 2026 : prestations retirées aux condamnés pour trafic ; solidarité ou responsabilité, sens 1 ; raisons repérées : Dogor-Such, RN, attendue ; Bernalicis, LFI-NFP, attendue ; Labaronne, EPR, pratique ; côté pour, Corneloup, DR, ne fait que décrire l'amendement, point faible). **D-074 point 3 (décidé)** permet un septième texte par commission « seulement si le plafond de six bloque une des quatre grandes tensions » : c'est le cas ici (SR est une grande tension). Mais `construire.py` et `controle-textes.ts` ne connaissent pas cette exception : le lot serait bloqué. Coût : affaires sociales à 7 textes sur 31 dans la première fenêtre (23 %) ; une demande à Back-end (l'exception dans les deux outils) et l'accord de l'orchestrateur que le cas s'applique ; fiche à écrire.
2. **C24 (à confirmer, borne haute)** : « indépendance ou ouverture » et « sécurité ou liberté » à 4 jusqu'à 24 textes du jour. Une clé `C24:lot:-:tension:SO:5` (comme EP:5) ne vaudrait que pour le seul jour 24 (la borne passe à 5 à 25 textes) et ouvrirait le jour 24 à un texte « ouverture » (sens 1, imposé par C23). Pistes : **9939** (logement, retrait de la préférence aux petites entreprises du département dans la rénovation urbaine, rejeté 76 contre 82 ; lu en « local ou national » et écarté par le huitième agent, à relire en « indépendance ou ouverture » : orateurs et groupes à vérifier) ; **2662** (Mayotte, titre de séjour valable sur tout le territoire, rejeté 19 contre 137 le 24 juin 2025 ; sort en commission mixte paritaire à relire ; vote de plus de 18 mois). Coût : un jour où une tension a un texte de plus que la borne.

Aux jours 25 et 26 (borne haute à 5) : « sécurité ou liberté » en sens 0 (aucun candidat propre trouvé) ou « indépendance ou ouverture » en sens 1 (9939, 2662), mais seulement une fois le jour 24 pourvu (les rangs se suivent).

## 22 décembre 2026 — dixième agent Contenu : retraits de T31 et T32, reprise de T30, jours 21 à 23 (T25, T33, T30), jour 24 toujours bloqué

*Même méthode, mêmes outils. Dossier de travail : `contenu-10/` (sauvegarde avant tout geste dans `contenu-10/sauvegarde/`, brouillon dans `contenu-10/fiches/`, essais sur copies dans `contenu-10/essai/`) ; scripts à part dans `contenu-10-scripts/` (`retirer.py`, `cases10.py`, `cases10b.py`, `essai10.py`, `notes33.py`, `ranger10.py`). Rien n'est ajouté à `lot-test.json` ni à `confirmations.json` : empreintes SHA-256 relevées avant et après, inchangées. `FORMAT.md`, `construire.py` et `controles-textes.ts` ne sont pas touchés.*

### 1. Retraits (décision de l'orchestrateur)

- **T32 (6586)** rangée dans `source/retirees/`, note « Retrait » : « déjà vu » au recoupement n° 6 (même mesure qu'un texte de l'essai 2, scrutin 6770). Sa case (précaution, sens 0, rejet) passe à T33.
- **T31 (10277)** rangée dans `source/retirees/`, note « Retrait » : même question que l'entrée 2, son vote se devinerait (rapport de fidélité n° 8, point 11). Sa case redevient « à remplacer (remplacement E) » (précaution, sens 0, rejet).

### 2. T30 (8308) : retouches, analyse des écarts, reprise

- **Retouches du rapport n° 8, mot pour mot** : ligne 1 « En 2026, un viol sur mineur ne peut plus être poursuivi après les 48 ans de la victime. » ; ligne 3 « La justice pourrait alors poursuivre l'auteur à tout moment, tant qu'il est en vie. » ; r1 « Le droit européen et international évolue, mais notre société reste archaïque dans ses principes. » ; notes « Suite » (Sénat le 17 décembre 2026, T.A. n° 53 ; réduction venue de la rédaction du Sénat du 3 novembre, reprise par la commission mixte paritaire ; autres crimes à trente ans, sans prescription glissante ; ni promulgation ni saisine au 22 décembre ; point 16 : servir, vote réduit, pas renversé), « r4 » (point 20), « Objet » (douze amendements, tous sur l'imprescriptibilité ; « puis peines planchers » retiré), « Lignes ». La note de l'écart 5 visait l'ancienne r2 : elle est gardée sous « Ancienne r2 ».
- **Analyse des écarts de la vague 9** : annotation, un seul écart, r2 lue « pour » mais valeur 1 (changement) au lieu de « aucune des deux » ; texte, r1, r3 et r4 sans écart. Relevé : sans écart pour 8308 (les deux écarts d'étape visaient 10277 et 6586, clé juste par C9). Recoupement n° 6 : libre. **La clé était juste, la fiche avait tort** : une raison sur ce que vivent les victimes, du côté de la réforme, se lit comme un argument pour changer. **r2 remplacée** : Sabine Gervais (Les Démocrates, vote « pour » vérifié par programme), extrait [4162065], « Il est faux de dire que les preuves seront trop anciennes : chaque dossier doit être examiné. » (pratique : la preuve ; elle répond à r4). Note « Écart (vague 9) » écrite. Précédent : vague 5, T25 r4.
- **Paquet de reprise à l'aveugle** : `verifications/vague-9/annotation-reprise/` (`paquet-textes.md`, `paquet-raisons.md`, clé `cle.json` à part ; mêmes codes qu'en vague 9 : texte A6D250, r1 9F7624, r2 826CC2). La fidélité de la nouvelle r2 est au paquet de la vague 10 (points 14 à 17).
- **T30 passe au jour 23** (voulu au jour 22 « si possible ») : Yannick Monnet porte r4 de T30 et r2 de T25 ; avec trois textes seulement pour les jours 21 à 23, T30 au jour 22 serait voisine de T25 (D-073 point 8, bloquant à l'essai). Au jour 23, T30 a aussi le plus de temps pour sa reprise. Sort à relire avant le jour 23.

### 3. Jours 21 à 23

- **Jour 21 : T25 (6900)**, en attente depuis la vague 5, **toutes vérifications faites** (fidélité n° 4 et 5, annotation des vagues 5 et 6, relevé, recoupement, reprise du titre de la vague 7 : 3 éléments, 0 écart). Rôle d'avant passé à « jour 21 » ; case `jour_min` 33 → 21 ; notes « Place » et « Attente » complétées. Elle prend la place laissée par T31 dans la commission des affaires sociales : **sixième texte de la première fenêtre** (T02, T04, T12, T08, T10, T25), **sans septième**. Le retrait de T32 (suppression rejetée) libère la règle de forme (C21) qui la tenait au jour 33.
- **Jour 22 : T33 (6615), écrite** : « Interdire les constructions nouvelles sur les glaciers » (amendement n° 83, rejeté le 13 mai 2026 ; précaution, sens 0 ; même dossier que T32, seul texte de ce dossier au lot). Leçons de la vague 9 appliquées : les deux raisons inattendues sont de droit et disent leur côté par un verbe (« comblons ce vide », « Inutile d'interdire ») ; r2 et r4 se répondent. Coût C22 : Rassemblement National, Droite Républicaine et Écologiste et Social au-dessus de la part égale (seuls orateurs du débat) : les jours suivants les éviteront.
- **5948 non écrite** (d'abord voulue au jour 21) : du côté « pour », seuls le Rassemblement National et la Droite Républicaine parlent avant le vote, et l'oratrice de la Droite Républicaine décrit l'amendement sans raison ; C14 (quatre groupes) ne peut pas être tenu. Elle serait de toute façon un septième texte des affaires sociales avec T25.
- **Essai de placement sur copie** (`contenu-10/essai/lot10d/` : T25 au jour 21, T33 au jour 22, T30 au jour 23 ; cases de 6900, 8308 et 6615 retirées) : `planifier.py` trouve un ordre (61 cases) ; `construire.py` : 26 textes, **0 bloquant**. Contrôle du serveur (`controle-textes.ts --lancement`) : seules bloquent les trois élisions à confirmer. À confirmer, non bloquant : C23 « solidarité ou responsabilité » à 3 sens 0 pour 1 sens 1 sur la première fenêtre (même cas que « sécurité ou liberté » et « indépendance ou ouverture », déjà au lot ; le mode lancement juge ce qui reste possible).
- **Clés à ajouter à l'entrée** (format de `confirmations.json`, empreintes de l'essai) : `C16:T25:d3e99a75:raisons[0].depute.elision` (« d'Hadrien Clouet »), `C16:T25:d3e99a75:raisons[1].depute.elision` (« de Yannick Monnet »), `C16:T30:cd213e86:raisons[3].depute.elision` (« de Yannick Monnet ») ; T33 n'en demande aucune. Les empreintes sont à reprendre de l'outil si une vérification retouche une fiche.
- **Table** : `source/cases-prevues.json` mis à jour (T25 `jour_min` 21, T33 22, T30 23 ; case de T31 rendue « à remplacer ») ; `table.json` et `table.md` refaits par `planifier.py` (ordre trouvé). La table range les fiches en attente à leurs cases (jours 41, 44 et 55) : l'ordre voulu est celui de `jour_min` et des notes.

### 4. Jour 24 et suivants : toujours bloqués

- **Jour 24** (borne haute de C24 à 4 jusqu'à 24 textes du jour ; « sécurité ou liberté » et « indépendance ou ouverture » à 4 ; « État ou privé » à 5) : permis « solidarité ou responsabilité » hors affaires sociales (le sixième est pris), « égalité ou mérite », « décision locale ou décision nationale », « précaution ou innovation » ; pas « tradition ou changement » (T30 au jour 23). Aucun candidat propre trouvé. T15 (tradition, texte adopté) romprait C21 (troisième « texte » adopté sans rejet) ; 7260 de même, et même mesure que T25.
- **La clé `SO:5` n'est pas posée** : elle n'était permise que si un texte « ouverture » propre existait pour le jour 24 ; aucun n'existe (9939 : « ouverture » ou « décision locale » ambigu, le « pour » n'a que des raisons de droit ; 2662 : se lit en sens 0).
- **Écartés dans cette passe** (en plus de ceux de la neuvième) : 6531 (C13, le « pour » n'a que des raisons pratiques) ; 10448 (C14 du côté « contre » ; tension ambiguë) ; 10491 (aucune raison du pôle 1) ; 9897 (confus ; affaires sociales) ; 8613 (double négation, A.4) ; 4517, 7325 (pas « précaution ») ; 4800 (« sécurité ou liberté », sens 1) ; 6564 à 6570 (« État ou privé ») ; 10172 (texte retiré) ; plusieurs scrutins de dossiers exclus (`contenu-9/derive/exclus.txt`) ; les scrutins du dossier DLR5L17N54229 (bourses) listés, pas lus en entier (piste non tranchée).
- **Piste pour le jour 25 et après** (« sécurité ou liberté », sens 0 permis à 25 textes) : articles adoptés de la proposition de loi DLR5L17N53284 (un texte du dossier au lot, T11 ; un second permis), scrutins 6224 (article 4) ou 6229 (article 5). Le « pour » doit encore être lu (il faut deux groupes) ; 6242 et 6254 sont à éviter (nationalité et étrangers, D-053 point 2). Les jours 25 à 27 ne viennent qu'après le jour 24.

### 5. Ce que l'orchestrateur et le coordinateur ont demandé de vérifier

- **`GRANDES_TENSIONS` = {S, SR, SO, EP}** (`controles-textes.ts`, `construire.py`) : ce sont bien les quatre grandes tensions du plan du lot (cible B1, `jeu/outils/simuler-portrait.ts` ; `docs/etape-6/couvrir-les-textes.md`, partie 2 : les petites sont P, T, L, EM). **Confirmé.**
- **Les résolutions sans commission n'ont pas l'exception du septième texte** (lecture de Back-end) : D-074 point 3 dit « par commission » et ne modifie D-064 « pour ce seul cas » ; le groupe des résolutions sans commission est un arbitrage de l'équipe, pas une commission. **Confirmé par Contenu.**
- **Septième texte (D-074 point 3, critère de la Cohérence)** : **aucun posé dans cette passe, aucune clé C25.** Contrôle de la fenêtre entière : sans objet ; dans l'essai, aucune commission n'a sept textes sur une fenêtre (affaires sociales : six sur la première, avec T25). Au plus un septième par fenêtre : tenu (zéro). Le nouveau format de la clé C25 (empreinte des sept textes) ne touche donc rien ici.
- **D-074 point 2, contrôlé à la main pour chaque fiche neuve ou rendue au lot** (aucun outil ne vérifie les deux limites) : T25, vote du 26 mai 2026 ; T33, 13 mai 2026 ; T30, 16 juillet 2026. Toutes de la législature en cours, toutes de moins de 18 mois au jour où elles servent (relevé sans objet), donc loin de la limite d'environ deux ans et demi. Part des votes relevés au lot de l'essai : 1 sur 26 (T28, 5 juin 2025), sous un cinquième.
- **Formes (A.7 point 14)** : T33 n'est pas une suppression (« Interdire », lignes libres) ; T25 garde la phrase fixe de suppression.

### 6. Vague 10, quatre paquets prêts (`verifications/vague-10/`)

- `fidelite/a-verifier.md` (17 points : T33 en entier, la nouvelle r2 de T30 et les retouches appliquées) et `fidelite/fiches-en-attente.md` (T33 et T30 mises en forme) ;
- `annotation/paquet-textes.md` et `annotation/paquet-raisons.md` (T33 : texte et quatre raisons) ; la clé `annotation/cle.json` ne va jamais à l'annotateur ;
- `releve/feuille-votes.md` (scrutin 6615) ; la clé `releve/cle-votes.json` reste à part ;
- `recoupement/liste.md` : une ligne neuve (6615) en tête, avec la raison du « déjà vu » de T32 (la mesure, pas le dossier).

## 22 décembre 2026 — onzième agent Contenu : T25 au jour 21, relevé de la vague 10, fiches des jours 24 à 27

*Même méthode, mêmes outils. Dossier de travail : `contenu-11/` (sauvegarde avant tout geste dans `contenu-11/sauvegarde/`, avec les empreintes SHA-256 de départ ; brouillons dans `contenu-11/fiches/` ; essais sur copies dans `contenu-11/essai/` ; pages téléchargées dans des dossiers à part, `contenu-11/web-*`), scripts à part dans `contenu-11-scripts/`. T33 et T30 ne sont pas touchées (leurs vérifications tournent). `FORMAT.md`, `construire.py` et `controles-textes.ts` ne sont pas touchés. Aucun commit par Contenu.*

### 1. T25 au jour 21 (fait)

- **Vérifications relues dans les fichiers avant l'entrée**, toutes passées : fidélité (rapport n° 4, fiche entière ; n° 5, r3 et r4 fidèles, titre repris mot pour mot ; n° 6, titre OK) ; annotation à l'aveugle (vagues 4 à 6 ; reprise du titre, `vague-7/annotation-reprise/` : 3 éléments, 0 écart) ; relevé (vague 4 : majuscule de la commission, alignée ; vague 6 : étape, écart de convention tranché) ; recoupement (libre, vague 4). Hors des vérifications, comme pour T28 : le titre, « à juger aussi par UX » (rapports n° 4 et 5) ; s'il change avant l'ouverture, le texte repasse l'annotation.
- Geste, dans l'ordre : `contenu-v7-scripts/entrer.py` (rôle `jour`, rang 21 ; note « Attente » retirée, notes « Place » et « Vérifications » écrites ; aucun texte déjà au lot ne change) ; case 6900 retirée de `source/cases-prevues.json` ; `plan` (ordre trouvé, 61 cases), puis `bld` : 24 textes, **0 bloquant**. Lot comparé avant et après par programme (`contenu-11-scripts/comparer_lots.py`) : seul T25 s'ajoute, empreinte `d3e99a75…` (celle que prévoyait le dixième agent) ; `lot`, groupes, commissions et ordre inchangés.
- **Confirmations** : l'outil propose exactement deux clés, ajoutées : `C16:T25:d3e99a75:raisons[0].depute.elision` (« d'Hadrien Clouet », h muet) et `C16:T25:d3e99a75:raisons[1].depute.elision` (« de Yannick Monnet », y consonne) ; **15 clés**.
- **C23, la note non bloquante, confirmée** : « solidarité ou responsabilité » est à 3 sens 0 (T10, T28, T25) pour 1 sens 1 (T04) sur le lot écrit. Seul `construire.py` la relève (lot écrit plus court que 56 jours) ; le serveur ne relève rien en lancement (`sensPossibles` : la fenêtre peut encore s'équilibrer) et n'en demande aucune clé. Justifiée parce que la table tient : sur les jours 1 à 56, SR finit à 4 sens 0 pour 4 sens 1 (trois cases SR de sens 1 encore à venir, une de sens 0). Conséquence : les prochains textes SR doivent être de sens 1 ; même chose pour S (sens 0) et SO (sens 1).
- Contrôles (dans `jeu/`) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21 --lancement --comptes` : **OK** ; même chose avec `--premier-jour 2026-12-22` : **OK** ; avec `--organes textes/a-ne-pas-ouvrir/organes.json --comptes`, P = 21 et P = 22 : **OK** ; `npm run -s controle` : **« Contrôle : OK »**.
- **Le lot couvre 21 jours** (24 textes, 3 d'entrée). Dernier texte : rang 21, **dimanche 10 janvier à 18h avec P = 21**, **lundi 11 janvier avec P = 22**. Table (`table.json`, `table.md`) refaite par `plan`.

### 2. Résultats de la vague 10 reçus de l'orchestrateur, et relevé de T33 tranché

- **Annotation à l'aveugle de la vague 10** (T33, texte et quatre raisons) : `vague-10/annotation/comparaison.txt`, 5 éléments, **0 écart**. Doutes de l'annotateur notés (`doutes.md`) : une raison de droit de T33 lue « aucune », « précaution » jugée défendable ; une raison « innovation » qui touche aussi la décision locale. Sans écart : rien à faire.
- **Annotation de reprise de T30** (`vague-9/annotation-reprise/comparaison.txt`) : 3 éléments, **0 écart**. Doute noté : la tension, T choisie, S jugée défendable.
- **Recoupement de 6615** (`recoupement/resultat-7-2026-12-22.md`) : **libre** (scrutin, dossier, mesure ; la mesure du « déjà vu » de 6586 est une autre mesure).
- **Relevé indépendant de 6615** (`vague-10/releve/comparaison.txt`) : **10 écarts** (le fichier en compte 10, pas 11), **aucun de fait**. La clé est identique à la fiche, champ par champ, et les faits du releveur (22 pour, 36 contre, 1 abstention ; Sénat, commission mixte paritaire, loi du 18 août 2026) sont ceux des notes de la fiche. Écart par écart :

| Écart | Qui a tort | Pourquoi |
|---|---|---|
| objet « amendement (n° 83, article additionnel …) » | personne : forme de la réponse | même valeur, suivie de son détail |
| issue « rejeté » | personne : forme | le format écrit « rejete », sans accent |
| étape « navette » | **la feuille** (formulation ambiguë) | le releveur donne l'étape du texte, juste pour le texte ; pour un amendement rejeté, C9 ne permet que « aucune ». Cinquième cas du même type (4746 et 6900 en vague 6, 10277 et 6586 en vague 9, 6615) : c'est systématique |
| suite « ni tombé ni retiré … » | personne : forme | c'est « null » |
| auteur, type « premier signataire (député) » | personne : forme | c'est « depute » |
| auteur, groupe avec « (LFI-NFP) » | personne : forme | même organe (PO845413) ; nom et date du dépôt identiques |
| groupes des quatre orateurs avec leur sigle | personne : forme | mêmes organes ; les quatre votes sont identiques |

  - **L'auteur** : le releveur a pris le premier signataire de l'amendement voté (et donne aussi, « pour mémoire », l'auteur du texte). C'est la règle de la fiche (A.7, point 4) : aucun écart sur le nom, le groupe ni la date du dépôt.
  - **La feuille est corrigée** pour les paquets à venir (`outils/paquets.py`, en-tête et lignes du relevé) : l'étape est dite « au sens du jeu » (« aucune » pour un amendement ou un article rejeté, même si le texte continue ; « navette » si le Sénat devait encore voter le texte qui porte la mesure adoptée ; « definitif » ; le releveur note à part où en était le texte) ; l'auteur est « de ce qui est voté » (pour un amendement, son premier signataire) ; chaque case prend le mot du format seul (sans accent ni sigle). La feuille de la vague 10, déjà remplie, n'est pas réécrite. La clé `cle-votes.json` est juste : non touchée.
  - Lecture normalisée des mêmes réponses (`contenu-11-scripts/normaliser_releve.py`, mots du format, étape par C9) : **0 écart**. Verdict noté en bas de `vague-10/releve/comparaison.txt`.
  - **La fiche T33 n'est pas touchée** : aucune retouche ne vient du relevé ; les retouches de la fidélité viendront en une seule passe.

### 3. Fidélité de la vague 10 (rapport n° 9) : T33 retouchée, notes de T30, annotation de reprise prête

- **Rapport de fidélité n° 9** (`verifications/fidelite/rapport-9-2026-12-22.md`) : OK avec corrections. **T30 : OK**, rien à l'écran. **T33 : six retouches à l'écran** (lignes 1, 2 et 3 ; r1, r3, r4).
- **T33, une seule passe** (`outils/corriger.py`, fichier `contenu-11/fiches/corr-11a.json`, sur une source de travail ; puis `attente.py rendre`) : les six textes de remplacement du rapport, **mot pour mot** (ligne 1, 86 signes ; ligne 2, 69 ; ligne 3, 83 ; r1, 100 ; r3, 103 ; r4, 101). Le relevé de la vague 10 ne montre rien de faux dans la fiche : rien d'autre ne change à l'écran.
  - r4 : l'extrait est repris dans le même paragraphe [4087764], de « Ce texte n'est pas le lieu » à « aux glaciers », pour porter les deux moitiés de la nouvelle raison ; recopié et vérifié par `corriger.py` (orateur, vote contre, groupe). Les deux phrases d'avant (« Il faut évidemment protéger les glaciers… ») sont citées dans la note, pas dans l'extrait, qu'une exclamation d'une autre oratrice de la fiche coupe.
  - Notes mises à jour : « Lignes » (sources des trois lignes, formes d'avant), « Suite » (chemin du texte et numéro de la loi, relus au rapport n° 9), « r3 » (la raison de vote déclarée est l'origine de l'amendement : dit franchement), et, devenues fausses ou incomplètes, « r1 », « r4 », « Groupes » ; ajoutées : « Fidélité (rapport n° 9) », « Annotation (vague 10) », « Relevé (vague 10) », « Recoupement » ; « Attente » réécrite. Titre, r2, auteur, vote, étape, suite, commission, tension : inchangés.
  - À surveiller à l'annotation de reprise : la ligne 3 porte « sécurité », un des cinq motifs du dispositif (C17 ne vise que les raisons ; le mot est celui d'une autre tension que P). Variante de secours de la ligne 1 si la forme retenue ne passait pas : rapport n° 9, écart 1, dernier tiret.
- **T30, trois notes** (aucun changement à l'écran) : « r4 » (paragraphe [4161913], pas [4161910]) ; « Suite » (« à relire avant le jour 23 », avec la date ; le remplacement de la ligne 1 tenu prêt, « Mi-2026, … », mot pour mot, **à n'appliquer que si la loi est promulguée avant le 1er janvier 2027**) ; « Âge » (jour 23). Ajoutée : « Fidélité (rapport n° 9) » ; « Attente » réécrite (toutes ses vérifications sont passées ; n'entre qu'après T33). Empreinte inchangée (`cd213e86`, les notes n'y entrent pas) : sa clé à l'entrée reste `C16:T30:cd213e86:raisons[3].depute.elision`.
- **Essai de placement sur copie** (`contenu-11/essai/lot11a/` : T25 au jour 21, T33 retouchée au jour 22, T30 au jour 23) : `planifier.py` trouve un ordre (61 cases) ; `construire.py` : 26 textes, **0 bloquant** ; serveur (`--lancement --comptes`, P = 21 et P = 22, avec et sans `--organes`) : seule la clé C16 de T30 manque ; avec elle, **OK**. T33 retouchée a l'empreinte `799d4348` et **aucune clé à confirmer**.
- **Annotation de reprise prête** : `verifications/vague-10/annotation-reprise/` (même forme que `vague-9/annotation-reprise/`) : `paquet-textes.md` (T33, texte entier), `paquet-raisons.md` (r1, r3, r4 ; r2 ne change pas), `cle.json` **à part** (ne va pas à l'annotateur). Sous-lot tiré de l'essai par `outils/sous_lot.py`, puis `outils/paquets.py`. Les codes viennent des identifiants, comme pour la reprise de T30 : ce sont ceux de la vague 10 (l'annotateur ne doit pas ouvrir `vague-10/annotation/`).
- **Ordre d'entrée tenu** : T33 au jour 22 après son annotation de reprise, puis T30 au jour 23. T30 n'entre pas dans cette passe (T33 n'est pas entrée). Le lot scellé ne bouge pas : `lot-test.json` et `confirmations.json` inchangés depuis l'entrée de T25 (SHA-256 relus).
- Deux questions du rapport n° 9 pour l'orchestrateur, notées dans `a-traiter.md` : (1) deux raisons « contre » dont l'orateur donne une autre raison à son vote (T33 r3, T30 r4) : faut-il une règle ? (2) l'argument le plus solide du « contre » de T33 n'est dit que par le ministre : même question que pour les rapporteurs (rapport n° 7). Le rappel « à relire avant le jour 23 » de T30 n'a pas de gardien nommé.

### 4. Jours 24 à 27 : deux fiches écrites (T34, T35), en attente ; jours 26 et 27 encore ouverts

- **Ce que permet le jour 24, sans assouplir** (relu sur le lot des jours 1 à 23 : EM 2, EP 5, P 2, S 4, SO 4, SR 4, T 2, L 0) : jusqu'à 24 textes du jour, la borne haute de C24 est 4 ; « sécurité ou liberté », « solidarité ou responsabilité » et « indépendance ou ouverture » sont à 4, « État ou privé » à 5 (clé EP:5), « tradition ou changement » est au jour 23. **Restent EM, P et L.** Correction d'une piste du dixième agent : SR n'est pas possible au jour 24 (il faudrait une clé SR:5, que la consigne ne permet pas ; seule SO:5 était permise, en dernier recours).
- **Jour 24 : T34, scrutin 10090** (`source/en-attente/T34-10090.json`), « décision locale ou décision nationale », sens 1 : amendements identiques n° 762 rectifié et 981 rectifié, qui suppriment l'essai de cinq ans confiant le droit au logement opposable et le contingent préfectoral aux communes et intercommunalités volontaires (article 9, I bis, du projet de loi sur le logement, texte n° 3188), rejetés le 20 novembre 2026. Raisons : Iñaki Echaniz (SOC, attendue), Shéhérazade Bentorki (LFI, inattendue pratique), Annaïg Le Meur (EPR, attendue), Valérie Létard (LIOT, inattendue pratique). Ni la clé SO:5 ni le septième texte de D-074 point 3 n'ont servi.
  - **Deuxième texte du dossier DLR5L17N54608**, après T09 (jour 6, vote sur l'ensemble). Mesure précise qu'aucune ligne de T09 ne nomme ; le septième agent avait écarté 9973 parce qu'il reprenait la ligne 2 de T09. **Risque dit à la fidélité (point 6) et à l'orchestrateur** : la ligne 1 de T09 (« Les collectivités auraient plus de pouvoirs… ») pourrait être lue comme la même mesure.
  - Ligne 3 hors phrase fixe (A.7, point 14 : l'amendement retire les alinéas 16 à 40, pas l'article entier), note ajoutée comme pour le précédent du lot.
  - Raison la plus fragile : r4 (l'oratrice se dit « assez partagée », vote net), même cas que T30 r4.
  - Texte encore en navette : sort à relire avant le jour 24 (lecture définitive, Conseil constitutionnel). La même suppression a été de nouveau rejetée en nouvelle lecture (scrutin 10496).
  - Le scrutin 10090 n'est pas dans `debats17.json` : extraits donnés à `ajouter.py` avec le compte rendu nommé (« cr » : CRSANR5L17S2027O1N071).
- **Jour 25 : T35, scrutin 6229** (`source/en-attente/T35-6229.json`), « sécurité ou liberté », sens 0 (C23 : après 3 sens 1 pour 1 sens 0, le suivant devait être de sens 0) : article 5 de la proposition de loi « renforcer la sécurité, la rétention administrative et la prévention des risques d'attentat » (maintien d'une mesure individuelle de contrôle administratif et de surveillance annulée, pendant l'appel), adopté le 15 avril 2026. Raisons : Charles Rodwell (EPR), Michaël Taverne (RN), Léa Balage El Mariky (ÉcoS), Sacha Houlié (SOC), toutes attendues.
  - **Deuxième et dernier texte du dossier DLR5L17N53284**, après T11 (jour 7, article 2). 6224 (article 4, même dossier, la piste du dixième agent) est écarté : au « contre », seuls des orateurs de La France insoumise parlent au fond (C14 impossible).
  - **Non vérifié ici** : la décision n° 2026-906 DC (23 juillet 2026, « conforme avec réserve ») ; le site du Conseil constitutionnel n'est pas joignable de cette session. L'article 5 est dans le texte de la commission mixte paritaire (n° 2877, lu) ; la loi est la n° 2026-667. À lire par la fidélité (point 19).
  - Ligne 2 récrite avant les paquets : « son renouvellement, elle tombe » pouvait renvoyer à « une personne » (ligne 1) ; devenue « Si un juge annule le renouvellement de cette mesure, elle cesse aussitôt, même en appel. »
  - Coût pour C22 : quatre groupes au-dessus de la part égale ; aucun orateur au fond de Les Démocrates, Horizons, LIOT ou UDR dans ce débat.
- **Vérifications par programme** : extraits recopiés et vérifiés par `ajouter.py` (orateur, vote, groupe) ; longueurs (T34 : titre 60, lignes 87, 89, 76, raisons 87, 95, 108, 70 ; T35 : titre 54, lignes 87, 88, 81, raisons 109, 68, 100, 108) ; D-073 points 6, 7 et 8 (aucun député deux jours de suite, aucun au-delà de trois raisons) ; C13 (deux raisons par côté, une attendue au moins, autant d'inattendues de chaque côté : une et une pour T34, zéro et zéro pour T35) ; C14 (quatre groupes chacun) ; aucun dossier des essais.
- **D-074 point 2, à la main** : 10090 a environ deux mois au jour 24, 6229 environ neuf mois au jour 25 : tous deux sous deux ans et demi ; aucun ne dépasse 18 mois, la part des votes de plus de 18 mois reste à un texte (T28) sur 25 textes du jour, sous le cinquième.
- **Essai de placement sur copie** (`contenu-11/essai/neuves/` : T25, T33, T30, T34, T35 aux jours 21 à 25 ; deux cases prévues retirées de la copie : la case L de sens 1, rejet de suppression, « 10401 écarté », et la case S de sens 0, adoption, « 8308 écarté ») : `planifier.py` trouve un ordre (61 cases) ; `construire.py` : 28 textes, **0 bloquant** ; serveur (`--lancement`, P = 21 et P = 22, avec et sans `--organes`) : avec la clé C16 de T30 déjà prévue, ne bloque que la clé C24 de L, qui passe de `C24:lot:-:tension:L:0` à `C24:lot:-:tension:L:1` ; avec elle, **OK**. Note : à 25 textes du jour, la clé EP:5 devient sans objet (la borne haute passe à 5). Empreintes : T34 `43b926c6`, T35 `1364504b`.
- **À l'entrée de chacune** (pas dans cette passe) : retirer de `source/cases-prevues.json` la case qu'elle remplit (ci-dessus) ; remplacer la clé C24 L:0 par L:1 à l'entrée de T34 ; reprendre les clés que l'outil demandera.
- **Jours 26 et 27 : aucune fiche écrite.** Contraintes après T35 (25 textes du jour) : ni S (jour 25, et à 5) ni EP (5) ; L de sens 0, SO de sens 1, SR de sens 1 (hors affaires sociales), EM, P ou T. C21 : après T34, la forme « amendement » est à 6 adoptés pour 12 rejetés : **un amendement rejeté de plus ne passe qu'après un amendement adopté** ; « article » est à 2 adoptés pour 1 rejeté (un article adopté de plus ne passe pas) ; « texte » à 2 adoptés (un texte adopté de plus ne passe pas). C25 : la commission des affaires sociales est pleine jusqu'au jour 28. Crible par programme (`contenu-11-scripts/cribler.py` : scrutins disputés depuis août 2025, orateurs de fond d'au moins deux groupes par côté, hors dossiers des essais et dossiers pleins), puis lecture. Lus et écartés : 4242 (résolution de la commission des affaires sociales) ; 5441 (soins palliatifs, affaires sociales) ; 6288 et 7880 (« indépendance ou ouverture » de sens 0, alors qu'il faut le sens 1) ; 7403 (amendement rédactionnel du gouvernement sur le texte de la commission mixte paritaire) ; 8609 (résolution : les raisons du « contre » portent sur la manœuvre, pas sur une valeur) ; 8612 (résolution symbolique, même défaut) ; 8399 (même loi que T30, deux jours plus tôt) ; les amendements adoptés de la première partie du budget 2026 (arbitrage a), comme 8887) ; 10401 (déjà écarté, case 25) ; 3264 à 3273 (même journée que T12 ; « indépendance ou ouverture » de sens 0). Pistes : un amendement **adopté** (n'importe quelle tension permise), ou un article ou un texte **rejeté**, ou une résolution ; de préférence avec des orateurs de Horizons, Les Démocrates, UDR ou LIOT (Horizons est à 6 raisons sur 112, sous les deux tiers de la part égale ; toléré en lancement).
- **Paquets de la vague 11 prêts** (`verifications/vague-11/`, même forme que la vague 10) : `fidelite/a-verifier.md` (28 points) et `fidelite/fiches-en-attente.md` ; `annotation/paquet-textes.md` et `paquet-raisons.md`, avec `annotation/cle.json` **à part** ; `releve/feuille-votes.md` (nouvelle formulation de l'étape et de l'auteur), avec `releve/cle-votes.json` **à part** ; `recoupement/liste.md` (deux lignes neuves). Tirés de l'essai par `outils/sous_lot.py` puis `outils/paquets.py`.
- Le lot scellé ne bouge pas : `lot-test.json`, `confirmations.json`, `source/lot-source.json` et `source/cases-prevues.json` inchangés dans cette partie (SHA-256 relus).

## 22 décembre 2026 — douzième agent Contenu : T33 et T30 entrées (jours 22 et 23), recherche des jours 26 et 27

*Même méthode, mêmes outils. Dossier de travail : `contenu-12/` (sauvegarde avant tout geste dans `contenu-12/sauvegarde/`, avec les empreintes SHA-256 de départ ; brouillons dans `contenu-12/fiches/` ; essais sur copies dans `contenu-12/essai/` ; pages téléchargées dans des dossiers à part, `contenu-12/web-*`), scripts à part dans `contenu-12-scripts/`. Première tâche demandée en cours de passe par le coordinateur : faire entrer T33 et T30, ce qui lève pour elles seules la consigne de ne rien ajouter à `lot-test.json` et `confirmations.json`. `FORMAT.md`, `construire.py` et `controles-textes.ts` ne sont pas touchés. Aucun commit par Contenu.*

### 1. T33 au jour 22 et T30 au jour 23 (fait)

- **Vérifications relues dans les fichiers avant l'entrée.** T33 : fidélité (rapport n° 9, six retouches) ; annotation de la vague 10 (5 éléments, 0 écart) ; **annotation de reprise** (`vague-10/annotation-reprise/comparaison.txt` : **4 éléments, 0 écart**) ; relevé de la vague 10 (aucun écart de fait) ; recoupement n° 7 (libre). T30 : fidélité (rapport n° 9 : OK) ; annotation de reprise (`vague-9/annotation-reprise/` : 3 éléments, 0 écart) ; relevé et recoupement de la vague 9 (sans écart, libre).
- **Les retouches de T33, recomparées par programme** (`contenu-12-scripts/mot_pour_mot.py` : chaque texte de remplacement relu dans le rapport n° 9, puis comparé à la fiche, comme le rapport n° 9 l'a fait pour T30) : lignes 1, 2 et 3, r1, r3, r4 **identiques octet pour octet** (86, 69, 83, 100, 103 et 101 signes).
- **Dossier de T30 relu à l'entrée** (page du dossier DLR5L17N54372, téléchargée dans `contenu-12/web-54372/`) : dernière étape, le Sénat le 17 décembre 2026 (T.A. n° 53) ; ni promulgation ni décision du Conseil constitutionnel. La ligne 1 reste telle quelle ; le rappel « à relire avant le jour 23 » tient.
- Geste, dans l'ordre : `contenu-v7-scripts/entrer.py` pour T33 (rang 22), puis T30 (rang 23) (note « Attente » retirée, notes « Place » et « Vérifications » écrites ; aucun texte déjà au lot ne change) ; lignes 6615 et 8308 retirées de `source/cases-prevues.json` (33 jours prévus, 2 réserves) ; `planifier.py` (ordre trouvé, 61 cases) et `table_md.py` ; `construire.py` : 26 textes, **0 bloquant**. Lot comparé avant et après par programme (`contenu-11-scripts/comparer_lots.py`) : seuls T33 (`799d4348`) et T30 (`cd213e86`) s'ajoutent, les empreintes prévues ; `format`, `lot`, `groupes` et ordre inchangés ; la liste `commissions` gagne une seule ligne, la commission spéciale de T30, les autres identiques.
- **Confirmations** : l'outil propose exactement une clé, ajoutée : `C16:T30:cd213e86:raisons[3].depute.elision` (« de Yannick Monnet », y consonne) ; **16 clés**. T33 n'en demande aucune.
- Contrôles (dans `jeu/`) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21 --lancement --comptes` : **OK** ; même chose avec `--premier-jour 2026-12-22` : **OK** ; avec `--organes textes/a-ne-pas-ouvrir/organes.json --comptes`, P = 21 et P = 22 : **OK** ; `npm run -s controle` : **« Contrôle : OK »**. Note C4 : 23 jours couverts.
- **Le lot couvre 23 jours** (26 textes, 3 d'entrée). Dernier texte : rang 23, **mardi 12 janvier à 18h avec P = 21**, **mercredi 13 janvier avec P = 22**. Table (`table.json`, `table.md`) refaite par `plan` ; `docs/etape-6/sortie/echeances.md` (ligne « Les textes devant soi ») mis à jour.
- Empreintes SHA-256 après l'entrée : `lot-test.json` `ab4b313e…`, `confirmations.json` `7165d875…`, `source/lot-source.json` `1864ee74…`, `source/cases-prevues.json` `9dc1b493…`.

### 2. Résultats de la vague 11 (T34, T35) reçus du coordinateur ; feuille du relevé corrigée

- **Annotation à l'aveugle** (`vague-11/annotation/comparaison.txt`) : 10 éléments (deux textes, huit raisons), **0 écart**. Doutes de l'annotateur (`doutes.md`), sans écart : T35 r3 (lue « liberté », lisible comme une raison de droit), T35 r2 (« efficace » : sécurité ou raison pratique), T34 r4 (« aucune des deux » ou « décision locale »), T34 r2 (côté jugé ambigu). **Point à surveiller** : T35 n'a aucune inattendue ; si une retouche faisait lire r3 « aucune des deux », C13 bloquerait (une inattendue d'un seul côté).
- **Recoupement** (`recoupement/resultat-8-2026-12-22.md`) : 10090 et 6229 **libres** (scrutin, dossier, mesure ; scrutin voisin 10496 compris).
- **Relevé indépendant** (`vague-11/releve/comparaison.txt`) : **3 écarts, tous de forme, aucun de fait, plus aucun écart d'étape** (la feuille réécrite par le onzième agent a tenu). Deux écarts de « suite » (10090, 6229) : la chaîne « null » là où la clé porte la valeur JSON null ; la feuille demandait « null » entre guillemets. Un écart de commission (6229) : libellé entier de l'organe PO59051 contre le libellé court du lot (libellé d'édition sans « de la », arbitrage d) ; même organe. Lecture normalisée (`contenu-12-scripts/normaliser_releve_v11.py`) : **0 écart**. Verdict écrit en bas de `comparaison.txt`.
- **Feuille du relevé corrigée** pour les paquets à venir (`outils/paquets.py`, en-tête et deux lignes de la feuille) : « suite » demande la valeur JSON null, sans guillemets (« "suite": null », pas « "null" ») ; la commission est demandée sous son libellé court, le libellé d'édition de l'organe (champ « libelleEdition ») sans « de la », avec un exemple ; une commission spéciale garde son libellé d'édition entier. Vérifié : le libellé du lot est bien ce libellé d'édition pour les neuf commissions du lot (copie d'AMO) ; une feuille d'essai tirée d'un sous-lot (`contenu-12/essai/paq-test/`) porte les deux lignes neuves. `outils/comparer.py` n'est pas touché (il compare déjà la commission sans sa majuscule). La feuille de la vague 11, déjà remplie, n'est pas réécrite ; sa clé est juste.
- **T34 et T35 ne bougent pas** : la fidélité (rapport n° 10) tourne encore ; consigne du coordinateur, elles n'entrent pas avant. Seules leurs notes changent (« Attente » réécrite ; « Annotation (vague 11) », « Relevé (vague 11) », « Recoupement » ajoutées ; empreintes inchangées, les notes n'y entrent pas).

### 3. Fidélité de la vague 11 (rapport n° 10) : T34 et T35 retouchées, annotation de reprise prête, note « Suite » de T11, règle proposée

- **Rapport n° 10** (`verifications/fidelite/rapport-10-2026-12-22.md`) : OK avec corrections ; aucune fiche à remplacer ; extraits, orateurs, votes, groupes, auteurs et votes exacts. Point 6 : **garder T34** (même dossier que T09, aucun des effets qui ont fait retirer T31 ne joue fort). Point 19 : la décision n° 2026-906 DC n'a pas pu être lue (site du Conseil constitutionnel refusé) ; c'est le seul point ouvert de la passe.
- **Retouches appliquées mot pour mot** (le 22 décembre 2026, par `outils/corriger.py` sur une source de travail tirée de `source/en-attente/`, puis rendue ; fichier de corrections dans le dossier de travail, `contenu-12/fiches/corr-12.json`, construit par programme à partir des notes en place) :
  - **T34** : r2 « L'article n'invente rien : c'est déjà possible, mais seules deux intercommunalités sur 1 250 l'ont choisi. » (106 signes ; écart 2) ; r4 « Il s'agit d'une expérimentation : votons contre sa suppression. » (63 ; écart 1). Notes corrigées : « Ligne 3 hors phrase fixe » et « Lignes » (les alinéas 16 à 40 ne sont pas le seul I bis : 16 à 31 sont l'essai, 32 à 40 retirent des compétences d'habitat à la métropole du Grand Paris ; recompté par le rapport, relu ici dans l'archive des amendements : n° 762 rectifié et 981 rectifié « Supprimer les alinéas 16 à 40 », n° 540 et 724 « 16 à 31 ») ; « Suite » (Sénat le 25 juin et le 8 juillet 2026, T.A. n° 157 ; T.A. n° 372 ; dates de la commission mixte paritaire ; amendements de nouvelle lecture sur les seuls alinéas 16 à 31 ; T.A. n° 411 ; Sénat depuis le 17 décembre ; **première signataire du n° 981 rectifié : Sandrine Nosbé**, Shéhérazade Bentorki cosignataire, relu dans l'archive) ; « r3 » (« sans fuir ses devoirs » durcit un peu ; gardée). Aussi : « r2 », « r4 » (formes d'avant, raison des retouches), « Groupes » (point 11 : le fait écarté est celui des auteurs), « Titre » (variante facultative, **non appliquée**), « Dossier » (point 6), « Annotation (vague 11) », « Attente ». **Retouche tenue prête**, non appliquée : note « Ligne 1 tenue prête » (« En 2026, l'État doit reloger en priorité les mal-logés reconnus par une commission. », 83 signes), seulement si la loi est promulguée avant le jour 24.
  - **T35** : titre « Maintenir cinq jours une surveillance annulée par un juge » (57 ; écart 2) ; ligne 1 « Contre le terrorisme, le ministre peut obliger à pointer quelqu'un qu'il estime dangereux. » (90, la borne ; écart 4) ; ligne 2, le remplacement daté vrai dans les deux cas, « En avril 2026, si un juge annule le renouvellement de cette mesure, elle cesse aussitôt. » (88 ; écart 1) ; ligne 3 « Cet article la garderait jusqu'à cinq jours : un juge d'appel dirait si elle continue. » (86 ; écart 5) ; r2 « Ces mesures de surveillance sont efficaces : il faut les conserver et les valoriser. » (84 ; écart 3). Notes : « Lignes » (la seconde mesure de l'article, le 4°, nommée et dite comme un choix ; « cinquième alinéa » du texte n° 2468), « r2 » (l'amendement n° 57 porte sur le 4°, pas sur la mesure de la fiche ; raison la plus faible, dit franchement), « Suite » (chaîne complète ; la mesure à l'article 6 du texte définitif n° 315, **relu ici sur la page open data du T.A. n° 315** : deux occurrences de « La mesure annulée demeure en vigueur », L. 228-2 et L. 228-5 ; « non vérifié » gardé pour la décision), « r4 » (apparenté depuis le 30 septembre 2025 ; réserve sur les Jeux), « Titre », « Dossier » (point 20), « Annotation (vague 11) », « Attente ».
  - **Contrôle** : seuls ces champs changent (comparaison par programme avant et après). Essai sur une copie (lot de base des jours 21 à 25, T34 et T35 retouchées aux jours 24 et 25) : planificateur, ordre trouvé ; `construire.py` 28 textes, **0 bloquant**, 23 à confirmer, rien de neuf à confirmer pour T34 et T35 ; serveur `--lancement --confirmations … --comptes`, avec et sans `--organes`, **OK** pour P = 21 et P = 22. Empreintes : T34 `43b926c6` → `bb523dfe` ; T35 `1364504b` → `3231d661`.
- **Annotation de reprise prête** : `verifications/vague-11/annotation-reprise/` (même forme que `vague-10/annotation-reprise/`) : `paquet-textes.md` (le texte de T35 en entier ; celui de T34 ne change pas et n'y est pas) ; `paquet-raisons.md` (T34 r2 et r4, T35 r2) ; `cle.json` **à part** (ne va pas à l'annotateur). Sous-lot tiré de l'essai par `outils/sous_lot.py`, puis `outils/paquets.py` ; le texte de T34 retiré du paquet A et de la clé par programme. Codes de la vague 11 (ils ne dépendent que des identifiants : 4A1FEC, 82E04E, 8688D4, BC70DB) : l'annotateur ne doit pas ouvrir `vague-11/annotation/`. Comparaison au retour : `python3 -I outils/comparer.py annotation verifications/vague-11/annotation-reprise/cle.json <reponses.json>`.
- **T34 et T35 n'entrent pas** avant que cette reprise passe (consigne du coordinateur). T35 attend aussi, selon le rapport n° 10, la lecture de la décision n° 2026-906 DC, ou l'accord de l'orchestrateur pour entrer avec la ligne 2 datée et le « non vérifié » en note. Point à savoir pour l'annotation : T35 n'a toujours aucune raison inattendue ; si r2, devenue générale, était lue « aucune des deux », C13 demanderait une inattendue au « contre » (piste dans la note « r2 »).
- **T11 : note « Suite » ajoutée** (constat du rapport n° 10, point 20). La mesure de l'article 2 (la rétention de sûreté terroriste) est à l'article 2 du texte de la commission mixte paritaire n° 2877 et à l'**article 3 du texte définitif n° 315** (relu le 22 décembre 2026 ; comparé par programme : mêmes mots, à la ponctuation près et à un membre de phrase déplacé) ; loi n° 2026-667 du 27 juillet 2026. Le rejet de la suppression tient (D-073 point 7) ; seule réserve située par l'Assemblée : article 1er de la loi. Non vérifié : le texte de la décision (une censure de l'article 3 renverserait le vote ; le libellé « Conforme avec réserve » l'exclut si l'Assemblée a suivi son usage). Les trois lignes de T11 sont au conditionnel : aucune ne dit l'état du droit au présent. Ajoutée par `outils/corriger.py` (notes seules) ; reconstruit sur une copie : `lot-test.json` et `controles.md` **identiques octet pour octet** ; seul `fiches.md` change (la note), remis en place. `npm run -s controle` : OK. SHA-256 : `lot-source.json` `c3d7ba7b…`, `lot-test.json` `ab4b313e…` (inchangé), `confirmations.json` `7165d875…` (inchangé), `fiches.md` `54fd4a82…`.

#### Règle proposée à l'équipe : la raison plaide la mesure, et c'est celle de l'orateur

Proposition de règle d'équipe, **à trancher par l'orchestrateur ; `FORMAT.md` n'est pas modifié**. Elle répond au rapport n° 10 (constats hors fidélité) et à la question du rapport n° 9 : en trois vagues, quatre raisons n'ont pas porté vraiment sur la mesure (T33 r3, T30 r4, T34 r4, T35 r2).

- **La règle, en une phrase** : *une raison n'est servie que si elle plaide la mesure du titre, et si c'est le motif que l'orateur donne lui-même à son vote sur ce scrutin.*
- **Le test, deux questions, oui ou non, applicable par quiconque a la fiche et le compte rendu** :
  1. **« Sous un autre titre »** : posez la raison, telle quelle, sous le titre d'un autre vote du même débat, sur une autre mesure du même texte, **d'un autre objet** (définition ci-dessous). Si elle y tient aussi bien, elle ne plaide pas la mesure : **refusée**. Une mesure du même objet ne sert pas au test : une raison qui vaut pour les deux plaide encore la mesure du titre.
     - **« D'un autre objet »** (précision demandée par le rapport de fidélité n° 11, écrite par le treizième agent ; sans elle, la question refusait presque toute raison dite en discussion générale dès que le texte compte une mesure voisine). Deux mesures du même texte ont **le même objet** quand elles emploient le même moyen (une obligation, une interdiction, une permission, une sanction, une dépense, une procédure), sur la même chose, envers les mêmes personnes : elles ne diffèrent que par le détail de ce qu'elles demandent. Elles ont **un autre objet** dès que l'un des trois change : le moyen, la chose réglée, ou les personnes visées.
     - **Exemple, T36** (article 1er : la France seule impose sur l'étiquette l'origine de tout aliment). L'article 1er bis (la France seule impose sur l'étiquette une mention pour les produits importés faits avec des substances interdites en Europe) est **du même objet** : même moyen (une obligation d'information), même chose (l'étiquette des aliments), mêmes personnes (ceux qui les vendent) ; seule la mention change. L'article 2 (un an de prison pour défaut d'étiquette) est **d'un autre objet** : le moyen change, c'est une sanction. L'article 3 (le drapeau français permis sur un produit transformé en France) aussi : c'est une permission.
  2. **« Son parce que »** : dans les interventions de l'orateur sur ce scrutin, trouvez la phrase où il dit son vote (« je voterai », « nous voterons », « avis défavorable », « c'est pourquoi »). Si le motif qu'il y donne est un autre que la raison, ou s'il dit ne pas tenir l'argument qu'il rapporte, **refusée**. Un orateur qui se dit partagé mais lie lui-même son vote à la raison **passe**. Un orateur de la discussion générale dit son vote sur le texte, pas sur le scrutin de l'article : sa phrase compte quand la mesure du titre est le cœur du texte, celle qui lui donne son titre ou qu'un orateur ou le rapport désigne ainsi (rapport n° 11 : « sur ce texte », pas « sur ce scrutin »).
- **Un exemple de chaque sorte, pris au lot** :
  - question 1, **passe** : T35 r3, « Si un juge déclare cette mesure illégale, elle doit cesser aussitôt, même si le ministre fait appel. » Sous le titre de T11 (la rétention après la peine, même loi), elle ne tient pas : elle parle de cette mesure-ci.
  - question 1, **refusée** : T35 r2, « Ces mesures de surveillance sont efficaces : il faut les conserver et les valoriser. » Elle tient aussi bien sous l'amendement n° 57 (la voie d'appel sur les documents saisis), où elle a d'ailleurs été dite, ou sous tout article sur ces mesures.
  - question 2, **passe** : T34 r4. L'oratrice : « Je voterai contre ces amendements de suppression, étant donné qu'il s'agit d'une expérimentation. » Elle se dit ensuite « assez partagée », mais son vote, c'est elle qui le lie à cette raison.
  - question 2, **refusée** : T30 r4. L'orateur se dit « plutôt favorable intuitivement » ; son vote tient d'abord à la méthode (« Je voterai contre ces amendements et je partage en tous points ce qu'a dit la rapporteure ») ; « Des avocats le disent » rapporte l'avis d'autres.
- **Les quatre raisons au test** :

| Raison | Question 1 | Question 2 | Verdict |
|---|---|---|---|
| T33 r3 (« Les montagnards en ont assez… ») | refusée : tient sous toute restriction du texte sur la montagne | refusée : l'orateur dit voter contre à cause de l'origine de l'amendement (« C'est pourquoi nous voterons systématiquement contre de tels amendements ») | **échoue** |
| T30 r4 (« Des avocats le disent… ») | passe : le temps qui passe, c'est cette mesure-ci | refusée (exemple ci-dessus) | **échoue** |
| T34 r4 (« Il s'agit d'une expérimentation… ») | passe : l'essai est une expérimentation, pas les autres mesures du projet | passe (exemple ci-dessus) | **passe** (reste la raison la plus fragile de sa fiche) |
| T35 r2 (« Ces mesures de surveillance sont efficaces… ») | refusée (exemple ci-dessus) | refusée aussi : la phrase est son explication de vote sur un autre scrutin, l'amendement n° 57, mis aux voix juste avant | **échoue** |

- **La précision « d'un autre objet » ne change aucun de ces quatre verdicts** (treizième agent) : elle ne fait que retirer des mesures du banc d'essai de la question 1, qui devient plus souple ; T33 r3, T30 r4 et T35 r2 échouent aussi à la question 2, qu'elle ne touche pas ; T34 r4 passait déjà. Pour T35 r2, l'amendement n° 57 (la voie d'appel sur les documents saisis) est bien d'un autre objet : la chose réglée change.
- **T36 au test, avec la précision** (rapport de fidélité n° 11, partie « Règle proposée ») : **r1 échoue** à la question 1 (« Protégeons nos producteurs… » tient aussi sous l'article 3, d'un autre objet, et sous bien d'autres textes agricoles) ; **r2, r3 et r4 passent** (elles tiennent sous l'article 1er bis, du même objet, qui ne compte plus ; r2 et r3 ne tiennent pas sous les articles 2 et 3, r4 pas sous l'article 3, et r4 reste une raison de texte entier, dit franchement ; question 2 passée, chacun liant son vote sur le texte à la raison). Sans la précision, la question 1 les refusait toutes les quatre. La règle n'étant pas adoptée, r1 reste servie, avec la réserve écrite dans sa note ; la retouche facultative du rapport n° 11 n'est pas appliquée (consigne de l'orchestrateur : elle demanderait une nouvelle annotation à l'aveugle).

- **Ce qu'elle coûterait, dit franchement.** Trois des quatre échouent. T33 et T30 sont au lot (jours 22 et 23) : il faudrait remplacer T33 r3 et T30 r4, et les notes disent qu'il n'y a pas de meilleur candidat (T33 : aucun autre orateur de ce groupe ; T30 : aucun de fond hors du groupe de r3) ; les fiches pourraient tomber, et le lot finirait au jour 21. T35 r2 : au « pour », seuls deux orateurs de fond, dont r1 (note « Groupes ») : T35 tomberait aussi. **Recommandation de Contenu** : appliquer la règle aux fiches écrites à partir de la vague 12 (les fiches des jours 26 et 27 y sont passées) et à la vérification de fidélité, sans retirer les trois fiches déjà vérifiées, dont la note dit déjà le défaut ; les ajouter à la liste des points à relire si un candidat de remplacement apparaît. Non fait ici : passer la règle sur les 112 raisons du lot (d'autres peuvent échouer à la question 1 ; c'est une passe de fidélité, pas un contrôle par programme).

### 4. Jours 26 et 27 : T36 écrite pour le jour 26, en attente ; jour 27 sans fiche

- **Jour 26 : T36, scrutin 3264** (`source/en-attente/T36-3264.json`), « indépendance ou ouverture », sens 0 : article 1er de la proposition de loi n° 1837 (rendre systématique l'indication de l'origine des denrées alimentaires, dossier DLR5L17N52787), rejeté le 30 octobre 2025 (149 pour, 162 contre). Commission des affaires économiques. Raisons : Hélène Laporte (RN, attendue), Pierre-Henri Carbonnel (UDR, inattendue), Éric Martineau (Les Démocrates, attendue), Constance de Pélichy (LIOT, inattendue de droit, D-073 point 4 ; sa troisième et dernière raison au lot). Ni le septième texte de D-074 point 3 ni une clé C24 n'ont servi.
  - **Pourquoi ce scrutin, que le onzième agent avait écarté** (« 3264 à 3273 : même journée que T12 ; indépendance ou ouverture de sens 0 ») : aucune règle n'interdit deux textes du même jour de l'Assemblée (T12 : autre dossier, autre séance, 24 jours d'écart) ; et la table a une case prévue « indépendance ou ouverture », sens 0, rejet (« À remplacer (10108 écarté… »), que T36 prend : C23 tient sur la table (essai). La fidélité le tranche (point 15 de `vague-12/fidelite/a-verifier.md`).
  - **Forme** : un amendement rejeté échouait à C21 (6 adoptés sur 18) ; un article rejeté passe (2 adoptés sur 4 avec T36). Trouvé par un crible neuf (`contenu-12-scripts/cribler_seance.py`, hors dépôt) qui prend les orateurs de toute la séance sur le même texte : la discussion générale et le débat de l'article sont rangés sous deux amendements (3262, 3263), que le premier crible ne joignait pas au vote de l'article.
  - **Vérifié à la main** : les citations des notes relues dans le compte rendu (trois retouchées avant les paquets, **dont deux à tort** ; relevé par le rapport de fidélité n° 11, écarts 1 et 5, et corrigé ici par le treizième agent après lecture du compte rendu : Julien Dive dit bien que la proposition « est contraire au droit de l'Union européenne », au paragraphe 3871324, quand il parle au nom de la commission, pas dans son discours de groupe ; **trois** articles additionnels ont été adoptés après l'article 1er bis, pas un : les amendements n° 3, scrutin 3268, n° 4 et n° 5, à main levée ; seule la troisième retouche tient : le décret annulé en 2021 est celui « sur l'origine du lait ») ; les votes personnels au scrutin 3264 ; le texte de l'article et le droit en vigueur (texte de la commission et rapport n° 1985) ; T.A. n° 178 ; le dernier acte du dossier (30 octobre 2025).
  - **D-074 point 2, à la main** : environ quatorze mois et demi au jour 26, dans l'Assemblée actuelle ; aucun vote de plus de 18 mois ajouté (T28 reste seul, sous le cinquième).
  - **Règle proposée (partie 3)** : r2, r3 et r4 sont le motif que l'orateur donne à son vote sur ce scrutin ; r1 vaut pour le texte entier, dont l'article est la mesure centrale (doute posé à la fidélité, point 7).
  - **Essai sur copie** (`contenu-12/essai/j26/` : T34 et T35 retouchées aux jours 24 et 25, T36 au jour 26, la case prévue retirée de la copie) : `planifier.py` trouve un ordre (61 cases) ; `construire.py` : 29 textes, **0 bloquant** ; serveur `--lancement`, P = 21 et P = 22, avec et sans `--organes` : une seule clé demandée, `C16:T36:204ee789:raisons[0].depute.elision` (h muet de « Hélène ») ; avec elle, **OK**. « européen » (ligne 2) est relevé à confirmer par `construire.py` (C18), comme pour T03, mais le serveur n'en demande pas de clé. Coût pour C22 : RN à 14 au lot écrit de l'essai (part égale 10,5, borne haute 14,1) : plus aucune raison RN au jour 27.
  - **Dans le dépôt** : la case prévue n'est pas retirée (la fiche reste en attente, comme T34 et T35) ; elle est marquée à la manière de T15 : scrutin 3264, objet « article », commission des affaires économiques, état « fiche écrite, en attente de la vague 12 ». `planifier.py` puis `table_md.py` et `construire.py` relancés : `lot-test.json` et `fiches.md` identiques octet pour octet, 0 bloquant ; la table place cette case au jour 35 (le rang voulu, 26, est dans la note « Attente »). Serveur sur le lot scellé, P = 21 et P = 22 : **OK**. **À l'entrée de T36** : retirer cette case ; ajouter la clé C16 ci-dessus, et celles que l'outil demandera alors.
  - **Paquets de la vague 12 prêts** (`verifications/vague-12/`, même forme que la vague 11) : `fidelite/a-verifier.md` (15 points) et `fidelite/fiches-en-attente.md` ; `annotation/paquet-textes.md` et `paquet-raisons.md`, avec `annotation/cle.json` **à part** ; `releve/feuille-votes.md`, avec `releve/cle-votes.json` **à part** ; `recoupement/liste.md`. Tirés de l'essai par `outils/sous_lot.py` puis `outils/paquets.py`.
- **Jour 27 : aucune fiche, faute de candidat propre.** Permis sans assouplir : « solidarité ou responsabilité », « tradition ou changement », « précaution ou innovation », « égalité ou mérite », « décision locale ou décision nationale » (S et EP à la borne de C24, SO au jour 26) ; formes : article (adopté ou rejeté), texte rejeté, amendement adopté, résolution (C21) ; pas de raison RN (C22) ; aucun orateur de T36 (D-073 point 8). Le crible de séance donne 322 votes sur un article ou un texte depuis juillet 2024 (311 adoptés, 11 rejetés), dont 298 jamais cités ici ; lus et écartés dans cette passe :
  - 10055 (rapports locatifs, article 1er : l'encadrement des loyers, « État ou privé », fermé ; même dossier que 10027, déjà écarté) ;
  - 673 (décence énergétique en copropriété, article 1er rejeté « tel qu'il a été amendé », après une baisse de loyer ajoutée : les deux moitiés du « contre » votent contre pour des raisons opposées, le côté se lirait mal) ;
  - 603 (repas à 1 euro, article 1er, 141 contre 8 : même débat que 601, tension illisible) ;
  - 7018 (habitat existant : dispositif fiscal du bailleur privé, technique) ; 6585 (montagne, article 3 : débat d'amendements seulement) ; 1692 (urbanisme, article 2 voté après plusieurs amendements, débat de procédure) ;
  - 5363 (eau potable, amendement adopté : choix entre deux outils de planification, la rapporteure écologiste favorable ; dossier en conflit avec l'essai 2, relevé dans la table) ;
  - 5873 (fraudes, article 4 quater, rejeté 22 contre 30 une minute après le rejet de sa suppression par 13 contre 41 : issue trompeuse ; commission des affaires sociales, même loi que T04) ;
  - les autres pistes du crible tombent sur une règle déjà notée : dossiers exclus ou recoupant un essai, nationalité et étrangers (D-053 point 2 : 710, 738, 1308, 3260, 4754), dossiers pleins (DLR5L17N54608 : T09 et T34 ; DLR5L17N53284 : T11 et T35), affaires sociales (C25), « texte » adopté (C21 : 2244, 5432, 10315), lois de programmation et budgets.
- **Septième texte de D-074 point 3 : examiné, pas posé.** Il ne vaut que pour une grande tension (S, SR, SO, EP : `GRANDES_TENSIONS`) ; au jour 27, seule SR est ouverte. Le seul candidat des affaires sociales dans une forme permise, 5873, est écarté ci-dessus ; 5948 (amendement rejeté) échoue à C21. Le critère strict n'est donc pas en cause : il manque un texte, pas une exception.
- **Réordonner les jours 24 à 27 ne fait entrer aucun texte de plus** : les seules fiches prêtes hors lot sont T34, T35, T36 et T15 ; T15 (vérifiée, « tradition ou changement », texte adopté) attend le jour 29 à cause de C21, quel que soit l'ordre des jours 24 à 27 (T04 et T09, deux textes adoptés, restent dans la première fenêtre).
- **Le plus petit changement de règle qui pourvoirait le jour 27** (non appliqué) : laisser C21 admettre, dans la première fenêtre, un troisième texte entier adopté pour trois (forme « objet:texte »). Il modifierait **D-041** (règle de forme de C21, « trois occurrences en quatre semaines »). Essai sur copie (`contenu-12/essai/j27-T15/` : T15 au jour 27, sa case retirée) : le serveur, P = 21 et P = 22, ne bloque **que** sur C21, « objet:texte », 3 adoptés sur 3 (aucun autre constat bloquant ; C22 et C24 en notes, comme pour T36). Le planificateur ne trouve pas d'ordre : il serait à relancer avec la règle changée. Coût : trois votes sur un texte entier, tous adoptés, dans les 28 premiers jours (T04 au jour 1, T09 au jour 6, T15 au jour 27) : le joueur pourrait apprendre que « le texte entier » annonce une adoption.
- Le lot scellé ne bouge pas : `lot-test.json` (`ab4b313e…`), `confirmations.json` (`7165d875…`, 16 clés) et `source/lot-source.json` (`c3d7ba7b…`) inchangés dans cette partie. Changés : `source/cases-prevues.json` (`0bd51482…`), `table.json` (`376d08fd…`), `table.md` (`f6fcd3a5…`), `controles.md` (`4002913d…`, lignes de la table seulement) ; ajoutés : `source/en-attente/T36-3264.json` (`fbc5c5bb…`) et `verifications/vague-12/`.

## 22 décembre 2026 — treizième agent Contenu : T34, T35 et T36 entrées (jours 24, 25 et 26)

*Même méthode, mêmes outils. Dossier de travail : `contenu-13/` (sauvegarde avant tout geste dans `contenu-13/sauvegarde/`, empreintes SHA-256 de départ dans `contenu-13/sha256-depart.txt`, identiques à celles que le douzième agent a laissées ; brouillon des notes dans `contenu-13/fiches/` ; essai sur copies dans `contenu-13/essai/e1/` ; téléchargements dans des dossiers à part : `contenu-13/web-3273/`, `contenu-13/web-54608/`, `contenu-13/dl-scrutins/`, `contenu-13/dl-dossiers/`), scripts à part dans `contenu-13-scripts/` (`lire_scrutins.py`, `lire_dossier.py`, `cr_paras.py`, `ventilation.py`, `notes_spec.py`). Tâche donnée par l'orchestrateur : entrer T34, T35 et T36, après avoir tranché le conflit sur la « suite » de T36. `FORMAT.md`, `construire.py` et `controles-textes.ts` ne sont pas touchés. Aucun commit par Contenu.*

### 1. La « suite » de T36, tranchée à la source : `null` est juste

- **Le conflit.** Le relevé à l'aveugle de la vague 12 donne `texte_tombe` (« le scrutin 3273 a rejeté le texte entier le jour même ») ; le rapport de fidélité n° 11 juge `null` exact.
- **Lu le 22 décembre 2026** : l'archive des scrutins de l'open data (`Scrutins.json.zip`, 32 366 141 octets, SHA-256 `48eba439…`), l'archive des dossiers législatifs (`Dossiers_Legislatifs.json.zip`, `152a4d4f…`), les pages des scrutins 3264, 3266, 3268 et 3270 à 3273 et celle du dossier DLR5L17N52787, le compte rendu CRSANR5L17S2026O1N022.
- **Les faits.** Tout se passe le 30 octobre 2025, dans la deuxième séance (RUANR5L17S2026IDS29855) : l'article 1er rejeté (3264 : 149 pour, 162 contre) ; puis l'article 1er bis adopté (3266) ; trois articles additionnels adoptés (amendement n° 3, scrutin 3268 ; n° 4 et n° 5, à main levée) ; les articles 2 et 3 rejetés (3270, 3271) ; la seconde délibération des articles 1er et 2 refusée (3272) ; les explications de vote ; **l'ensemble de la proposition de loi rejeté** (3273 : 149 pour, 174 contre ; T.A. n° 178). Dans le dossier, le dernier acte est la décision du 30 octobre 2025, « rejetée », sur le vote 3273 ; aucun acte au Sénat.
- **Verdict.** Le texte entier a bien été rejeté le jour même, mais **pas par le vote servi** : après l'article, le débat a continué et l'Assemblée a adopté quatre articles. `texte_tombe` dit que le vote servi fait tomber le texte (C9 ; la phrase de suite de `phrases.ts`, « Avec lui, l'Assemblée a rejeté le texte entier. ») : ce serait faux ici. Même lecture que pour T12 (note « Objet »). La feuille du relevé (« texte_tombe si le texte entier est tombé le jour même ») ne dit pas « par ce vote » : écart de lecture de la feuille, pas de fait ; les deux lectures s'accordent sur le fait.
- **Ce que voit le joueur** avec `null` : « Texte rejeté. », puis « Le 30 octobre 2025. C'était un article d'un texte plus long. » C'est vrai. L'écran tait le rejet de l'ensemble, mais rien ne le contredit : pas d'étape, pas de phrase de suite, des lignes au conditionnel qui parlent de l'article ; le vote servi n'est pas renversé (D-073 point 7 : le texte a eu le sort de l'article). **Rien à l'écran ne devient faux ni trompeur : T36 peut entrer.** La note « Suite » dit désormais le rejet du texte entier, le jour même, dans la même séance.
- **À faire par qui tient `outils/paquets.py`** (non fait, hors de la tâche) : à la ligne « suite » de la feuille du relevé, écrire « texte_tombe si **ce vote** fait tomber le texte entier le jour même (le débat s'arrête là) ; un texte rejeté plus tard par un vote sur l'ensemble : null ».

### 2. T36 : notes corrigées d'après le rapport de fidélité n° 11

- Par `contenu-13-scripts/notes_spec.py`, qui ne change que les notes et vérifie le reste de la fiche identique (empreinte inchangée, `204ee789`) :
  - « Suite », réécrite (écarts 1 et 2 : trois articles additionnels, la seconde délibération refusée ; puis le rejet de l'ensemble, relu à la source, section 1) ;
  - « Dossier » (écart 3 : T07, même séance et même compte rendu ; T12, autre séance ; troisième texte du 30 octobre 2025 ; aucun orateur commun à T07 et T36) ;
  - « Groupes » (écart 4 : LIOT partagé au scrutin 3264, 1 contre, 1 abstention, 1 non-votant, et Horizons, 1 pour, 4 contre, 2 abstentions ; écart 5 : la citation de Julien Dive, « contraire au droit de l'Union européenne », exacte au paragraphe 3871324, rétablie ; l'écarter reste juste) ;
  - « Tension » (écart 6 : « aucun député » ; seul le ministre parle du coût pour les entreprises, paragraphe 3871304) ;
  - « r1 » (point 7 : la réserve, dite franchement ; le résultat à la règle proposée) ;
  - « Lignes » (écart 8, hors de la liste de l'orchestrateur, ajouté parce que le rapport le demande : le décret en Conseil d'État qui resterait ; relu dans le texte de la commission, PIONANR5L17BTC1985 ; sans effet à l'écran) ;
  - ajoutées : « Fidélité (rapport n° 11) », « Annotation (vague 12) », « Relevé (vague 12) », « Recoupement ».
- **Retouche facultative de r1 (variantes A et B du rapport n° 11) : non appliquée**, sur consigne de l'orchestrateur (elle demanderait une nouvelle annotation à l'aveugle).

### 3. Entrée de T34 (jour 24), T35 (jour 25) et T36 (jour 26) (fait)

- **Vérifications relues avant l'entrée.** T34 et T35 : fidélité (rapport n° 10, puis rapport n° 11, qui confirme les retouches mot pour mot) ; annotation de reprise (`vague-11/annotation-reprise/comparaison.txt` : 4 éléments, 0 écart) ; recoupement n° 8 (libres) ; relevé de la vague 11 (3 écarts de forme, aucun de fait). T36 : fidélité (rapport n° 11 : OK) ; annotation de la vague 12 (5 éléments, 0 écart) ; relevé de la vague 12 (1 écart, tranché section 1) ; recoupement n° 9 (libre).
- **T34 : dossier relu à l'entrée** (page du dossier DLR5L17N54608, `contenu-13/web-54608/`) : dernière étape, la nouvelle lecture au Sénat depuis le 17 décembre 2026 (texte n° 287) ; ni lecture définitive, ni promulgation, ni décision du Conseil constitutionnel. Ligne 1 inchangée ; la note « Ligne 1 tenue prête » reste en réserve, à relire avant le jour 24.
- **T35 : point 19 du rapport n° 10 laissé ouvert**, sur décision de l'orchestrateur : la ligne 2 datée (« En avril 2026, … ») est vraie quelle que soit la décision n° 2026-906 DC ; la note « Vérifications » le dit, avec ce qu'il faudrait faire si la décision était lue avant le jour 25.
- **Geste**, d'abord sur copies (`contenu-13/essai/e1/`), puis dans le dépôt, à l'identique : `contenu-v7-scripts/entrer.py` pour T34 (rang 24), T35 (rang 25), T36 (rang 26) (note « Attente » retirée, notes « Place » et « Vérifications » écrites, fichiers en attente supprimés ; aucun texte déjà au lot ne change) ; trois cases retirées de `source/cases-prevues.json` par `contenu-12-scripts/retirer_case.py` (« À remplacer (10401 écarté… », « À remplacer (8308 écarté… », la case marquée pour T36 ; restent 30 jours prévus et 2 réserves) ; `planifier.py` (ordre trouvé, 61 cases) et `table_md.py` ; `construire.py` : **29 textes, 0 bloquant**. `lot-test.json` identique octet pour octet à celui de l'essai. Lot comparé avant et après par programme (`contenu-11-scripts/comparer_lots.py`) : seuls T34 (`bb523dfe`), T35 (`3231d661`) et T36 (`204ee789`) s'ajoutent ; `format`, `lot`, `groupes`, `commissions` et ordre des textes inchangés.
- **Confirmations.** L'outil propose exactement deux clés, ajoutées : `C16:T36:204ee789:raisons[0].depute.elision` (« d'Hélène Laporte », h muet) et `C24:lot:-:tension:L:1` (un texte « décision locale ou décision nationale » en 26 jours ; la table en place sept sur 56). Deux clés devenues « confirmation sans objet » (note du serveur) sont retirées : `C24:lot:-:tension:L:0` (remplacée par `L:1`, comme prévu) et `C24:lot:-:tension:EP:5` (« État ou privé » rentre dans les bornes à 26 jours). **16 clés.**
- **Contrôles** (dans `jeu/`) : `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21 --lancement --comptes` : **OK** ; la même chose avec `--premier-jour 2026-12-22` : **OK** ; avec `--organes textes/a-ne-pas-ouvrir/organes.json`, P = 21 et P = 22 : **OK** ; `npm run -s controle` : **« Contrôle : OK »**. Notes du serveur : C4 (26 jours couverts), C22 (groupes pris dans le fichier).
- **Le lot couvre 26 jours** (29 textes, 3 d'entrée). Dernier texte : rang 26, **vendredi 15 janvier 2027 à 18h avec P = 21**, **samedi 16 janvier avec P = 22**. Table (`table.json`, `table.md`) refaite ; `docs/etape-6/sortie/echeances.md` (ligne « Les textes devant soi ») et `verifications/a-traiter.md` mis à jour.
- **Relevés de `construire.py` à garder en tête** (à confirmer, pas bloquants) : C23, première fenêtre, « indépendance ou ouverture » à 4 sens 0 pour 1 sens 1 (la table finit à 4 pour 4 sur 56 jours, avec trois cases de sens 1 aux jours 43, 45 et 47) ; C22, Horizons & Indépendants à 6 raisons pour une borne basse de 7,0 (déjà hors bornes avant l'entrée : 6 pour 6,3), Rassemblement National à 14 pour une borne haute de 14,1.
- Empreintes SHA-256 après l'entrée : `lot-test.json` `e619aded…`, `confirmations.json` `50683739…`, `source/lot-source.json` `5acf2eb5…`, `source/cases-prevues.json` `94658581…`, `table.json` `c9f613fe…`, `table.md` `6585c24c…`, `controles.md` `6ea6a3dd…`, `fiches.md` `bf639e6b…`. Restent en attente : `source/en-attente/T15-3061.json` et `source/en-attente/7260.json`, non touchés.

### 4. Deux corrections fausses du douzième agent, rétablies (fait)

- Partie 4 de la section du douzième agent, puce « Vérifié à la main » : réécrite en place, avec la trace (rapport n° 11, écarts 1 et 5). Julien Dive dit bien « contraire au droit de l'Union européenne » (paragraphe 3871324, au nom de la commission) ; **trois** articles additionnels ont été adoptés, pas un. La troisième correction (le décret sur l'origine du lait) tient.

### 5. Règle proposée précisée (partie 3 du douzième agent) : elle reste une proposition

- Écrit en place : la définition de « d'un autre objet » (même moyen, même chose, mêmes personnes : même objet ; un des trois change : autre objet), avec l'exemple de T36 ; la précision du rapport n° 11 sur la question 2 (« sur ce texte » quand la mesure est le cœur du texte). Les quatre verdicts du tableau ne changent pas ; T36 au test : r1 échoue (question 1), r2, r3 et r4 passent. **Toujours à trancher par l'orchestrateur** ; rien n'est appliqué aux fiches.

### 6. Notes d'équilibre pour les textes à venir (rapport n° 11, point 15, constats de lot)

Relevées par le rapport n° 11, vérifiées dans `source/lot-source.json`. Pour chacune : la règle écrite qui pourrait la toucher, et ce qu'elle demande aux textes suivants.

1. **T36 est le troisième texte voté le 30 octobre 2025** (journée réservée au groupe Rassemblement National), avec T12 (jour 2, troisième séance) et T07 (jour 4, **même séance** que T36) ; trois dossiers différents ; 22 jours au moins entre T36 et les deux autres.
   - Règles : D-073 point 6 (deux textes au plus par dossier) tenu ; **aucune règle écrite** ne borne les textes d'une même journée ou d'une même séance ; la norme de T31 (rapport n° 8, point 11) ne joue pas (rapport n° 11 : ni relecture croisée, ni vote deviné, ni même question). **Aucune règle enfreinte.**
   - Pour la suite : pas de quatrième texte du 30 octobre 2025. Trois autres dates portent déjà deux textes : le 8 octobre 2026 (T03, T18), le 15 octobre 2026 (T17, T05), le 15 avril 2026 (T11, T35, même dossier) ; pas de troisième texte sur chacune.
2. **T36 a la charpente de T12** : même groupe auteur ; même forme (article 1er rejeté d'une proposition de loi, étape « aucune », suite `null`) ; r1 du groupe de l'auteur, r2 de l'Union des droites pour la République (inattendue), r4 Constance de Pélichy (LIOT, inattendue, « contre ») ; seule r3 change de groupe.
   - Règles : C21 (D-041) tenu : premiers mots « Parkings » et « Indiquer » ; la forme « article » compte 2 adoptés sur 4 dans les jours 1 à 26 (T12 et T36 rejetés, T29 et T35 adoptés) ; C14 tenu dans chaque texte ; **aucune règle écrite** ne compare la répartition des groupes d'un texte à l'autre, et l'auteur comme les groupes ne se voient qu'après la réponse. **Aucune règle enfreinte.** Ce qui se voit : à la révélation, un joueur attentif reconnaîtra le tableau.
   - Pour la suite : ne plus servir de texte qui reprend ce tableau (auteur du Rassemblement National, r2 de l'Union des droites pour la République, r4 de LIOT « contre ») ; varier la place des inattendues.
3. **T36 est proche de T18** (jour 13) : même tension, même sens, même groupe auteur, même issue, mêmes camps ; Constance de Pélichy « contre » dans les deux, avec un argument européen (r3 de T18, r4 de T36 : la même oratrice, pas la même place). Les mesures diffèrent (l'étiquette ; la préférence dans les achats publics).
   - Règles : C24 (jamais la même tension deux jours de suite) tenu, treize jours d'écart ; D-073 point 8 (un même député ni deux jours de suite, ni plus de trois raisons au lot) tenu, **à la borne** : ses trois raisons sont aux jours 2, 13 et 26. **Aucune règle enfreinte.**
   - Pour la suite : **plus aucune raison de Constance de Pélichy au lot** (D-073 point 8) ; pour « indépendance ou ouverture », chercher d'autres orateurs « contre » qu'un argument européen.
4. **Dans « indépendance ou ouverture », le sens 0 perd presque toujours** : cinq textes de sens 0 (T03, T18, T26, T27, T36), quatre rejetés (T26 seul adopté), quatre d'un auteur du Rassemblement National (T27 : Droite Républicaine) ; un texte de sens 1 (T07), adopté.
   - Règles : C23 ne compte que le sens, et C20 (D-028) l'issue sur tout le lot ; D-041 (« une forme n'annonce jamais le vote ») vise les formes reconnaissables, premier mot du titre, phrase fixe, type d'objet nommé dans les lignes : la tension et le sens sont des étiquettes cachées, pas des formes, et les cinq titres ne partagent que « Supprimer » (T26 adopté, T27 rejeté), forme tenue par C21 sur tout le lot. **Aucune règle écrite enfreinte.** Dit franchement : la régularité est de fond, pas de forme ; un joueur peut apprendre qu'« une mesure qui fait passer la France d'abord » est rejetée, et aucun contrôle par programme ne le voit.
   - Pour la suite : les prochains textes de cette tension sont de sens 1 (C23) ; la table en a trois (jours 43 et 45, adoptés ; jour 47, rejeté) : en les pourvoyant, préférer un rejet de plus (au jour 43 ou 45) si C20 le permet, pour que le sens 1 ne vaille pas « adopté » ; un texte de sens 0 qui viendrait encore devrait être adopté.
- **Verdict : aucun des quatre constats n'enfreint une règle écrite ; T36 est entrée.** Ils restent des choix d'équilibre, pour l'orchestrateur et les prochaines fiches.

### 7. Jour 27 : toujours sans fiche

- Pas de recherche dans cette passe ; la partie 4 du douzième agent tient. **Contraintes du jour 27, à jour** (jours 1 à 26 : EM 2, EP 5, L 1, P 2, S 5, SO 5, SR 4, T 2 ; C24 sur 27 jours : de 2 à 5 par tension) :
  - exclues : « indépendance ou ouverture » (jamais deux jours de suite : T36 au jour 26) ; sans clé C24, « sécurité ou liberté » et « État ou privé », à la borne haute (un sixième texte sur 27 jours) ;
  - utile : « décision locale ou décision nationale », sous la borne basse (1 pour 2) : un texte de cette tension au jour 27 rendrait la clé `C24:lot:-:tension:L:1` sans objet (T34 est au jour 24, pas de jours de suite) ; la table place au jour 27 une case « État ou privé » (« remplacement M ») : le planificateur compte sur 56 jours ; sur un lot de lancement de 27 jours, le serveur la relèverait par C24 (à confirmer, non bloquant) ;
  - orateurs et groupes : aucune raison de Constance de Pélichy (D-073 point 8), ni d'un orateur de T36 (deux jours de suite) ; aucune raison du Rassemblement National (C22 : 14 pour une borne haute de 14,1, qui monte à 14,5 avec 120 raisons : un quinzième la franchirait) ; une raison d'Horizons & Indépendants rapprocherait ce groupe de la borne basse de C22 sans l'atteindre (6 raisons ; borne 7,0, puis 7,3 avec 120 raisons : il en faudrait deux, donc deux textes, C14 interdisant deux raisons du même groupe dans un texte).

## 22 décembre 2026 — quinzième agent Contenu : jours 27 et 28 écrits, en attente de la vague 13

Brief de l'orchestrateur : candidats pour les jours 27, 28 et, si le temps le permet, 30 et 31, pris au stock jamais cité ; T15 au jour 29. Rien n'est entré au lot ; `lot-test.json`, `confirmations.json`, `FORMAT.md`, `controles-textes.ts` et `construire.py` inchangés (empreintes de départ : `contenu-15/sha256-depart.txt`).

### 1. Deux fiches en attente (`source/en-attente/`)

- **T37 (scrutin 4813), jour 27** : « Prolonger l'essai des caméras reliées à un logiciel d'alerte » ; article 35 du projet de loi sur les Jeux de 2030, adopté le 17 décembre 2025 ; « sécurité ou liberté », sens 0 ; dossier DLR5L17N52100, deuxième et dernier texte du dossier (T14, jour 9). Raisons : RN et EPR « pour », LFI et SOC « contre » ; une inattendue « aucune » de chaque côté. Clé C24 `S:6` (b1).
- **T38 (scrutin 6525), jour 28** : « Soutenir l'avenir européen de la Géorgie » ; résolution européenne adoptée le 11 mai 2026 ; « indépendance ou ouverture », sens 1 ; dossier DLR5L17N52820, premier texte. Raisons : HOR et Dem « pour » (la Dem, inattendue croisée « indépendance »), UDR et LFI « contre » (LFI, inattendue « aucune »). Clé C24 `SO:6` (b1). Nouvelle commission au lot : commission des affaires étrangères (`PO59047`), ligne à ajouter à la table des commissions de la source à l'entrée.
- Les deux fiches passent la règle proposée (« Sous un autre titre », « Son parce que »), avec deux points à juger notés dans les fiches (T37 r1 et r4) ; D-073 points 4, 6, 7 et 8 tenus (point 7 : sous réserve de la décision n° 2026-902 DC pour T37, non lue) ; D-074 point 2 : sans effet (13 et 8 mois) ; C27 : sans objet.

### 2. Essai sur copie (`contenu-15/essai/j27-28/`)

- T37 au jour 27, T38 au jour 28, T15 au jour 29 ; trois cases prévues retirées de la copie (« À remplacer (recoupement, ancien jour 40) », « À remplacer (case ajoutée : 10429… », la case de T15).
- **`planifier.py` ne trouve aucun ordre** tant qu'aucune case rejetée n'est un article : quand T12 (jour 2, article rejeté) sort de la fenêtre au jour 30, la forme « article » ferait 3 adoptés sur 4 (T29, T35, T37 ; T36 seul rejeté). Sur la copie seule, la case « À remplacer (8828 écarté… » (égalité ou mérite, sens 0, rejet) a reçu l'objet « article » : ordre trouvé (61 cases), elle tombe au jour 30. **Pour la suite : le texte du jour 30 doit être un article rejeté** (ou bien un article rejeté au jour 30 au plus tard) ; le serveur ne le voit qu'à l'allongement suivant (fenêtre jours 3 à 30).
- `construire.py` : 32 textes, 0 bloquant. Serveur, `--lancement --comptes`, P = 21 et P = 22, avec et sans `--organes` : **OK** avec six clés : `C16:T37:58401610:raisons[0].depute.elision` (« de Yoann »), `C17:T37:58401610:raisons[2].texte` (« vie privée », pas la valeur « privé »), `C18:T38:fb39e251:titre`, `C18:T38:fb39e251:lignes[0]`, `C24:lot:-:tension:S:6`, `C24:lot:-:tension:SO:6`. Sans elles : 6 bloquants (ces six-là).
- **C22, relevé de `construire.py`** : avec T15, Rassemblement National à 16 raisons pour une borne haute de 15,5 (128 raisons) ; sans T15 (variante `contenu-15/essai/j27-28-sans-T15/`, serveur OK aussi), 15 pour 15,0, et Horizons & Indépendants à 7 pour 7,5. Cause : au « pour » de T37, les seuls orateurs de fond qui ont voté sont EPR, RN et Éric Martineau (orateur de T36, jour 26 : D-073 point 8). **T37 entre avec T38 ; T15 entre avec le texte du jour 30, sans raison RN** (borne 16,0 à 132 raisons).

### 3. Jours 30 et 31 : pas de fiche

- Piste lue : les articles 27 et 24 bis de la loi contre les fraudes (dossier de T04, deuxième texte permis ; « solidarité ou responsabilité », sens 1 ; commission des affaires sociales, à placer au jour 30 ou 31 pour C25). Écartée pour cette passe : au « pour », les orateurs de fond qui ont voté sont DR et RN seulement (Annie Vidal, EPR, a voté contre l'article 27) ; une raison RN de plus franchirait C22 ; la décision n° 2026-904 DC est « Partiellement conforme » et n'a pas pu être lue (D-073 point 7) ; et les deux sont des articles **adoptés**, alors que le jour 30 demande un article rejeté (partie 2).

### 4. Vague 13, paquets prêts

- Dans le dépôt : `verifications/vague-13/` (annotation avec `cle.json`, relevé avec `cle-votes.json`, fidélité : `a-verifier.md` et `fiches-en-attente.md`, recoupement : `liste.md`, deux numéros de dossier seulement).
- Copies à l'aveugle, sans clé : `annotation-v13/` (paquet-textes.md, paquet-raisons.md) et `releve-v13/` (feuille-votes.md), dans le scratchpad de la session.

### 5. Notes d'équilibre

- T38 est le deuxième texte « indépendance ou ouverture » de sens 1, adopté comme T07 : le sens 1 gagne deux fois sur deux (point 4 des notes du treizième agent). Les cases restantes de sens 1 de cette tension (une adoption, un rejet) : pourvoir d'abord le rejet.
- T37 et T14 : même loi, même tension, sens opposés, dix-huit jours d'écart ; T37 ne nomme ni la loi ni les Jeux.
- Aucun texte du 30 octobre 2025, du 8 octobre 2026, du 15 octobre 2026 ou du 15 avril 2026 ; aucune raison de Constance de Pélichy ; aucun orateur de T36 au jour 27.

## 22 décembre 2026 — seizième agent Contenu : T37 retirée, T38 retouchée, jours 27, 30 et 31 à pourvoir

Rien n'est entré dans `lot-test.json` ; `confirmations.json`, la table, `FORMAT.md`, `controles-textes.ts` et `construire.py` sont inchangés (sommes de contrôle relues en fin de passe). Rien n'est commité.

### 1. T37 retirée (fait)

- Résultat 10 du recoupement : 4813 « recoupe » (même mesure). Fiche déplacée vers `source/retirees/T37-4813.json`, avec une note « Retrait » comme celle de T31. Ses retouches du rapport de fidélité n° 12 ne sont pas appliquées.
- Sa case de la table (« sécurité ou liberté », sens 0, adoption, « À remplacer (recoupement, ancien jour 40) ») n'avait jamais quitté le dépôt : elle reste à remplacer. Les clés prévues pour T37 (`C16:T37:…`, `C17:T37:…`, `C24:lot:-:tension:S:6`) sont sans objet.

### 2. T38 : retouches du rapport de fidélité n° 12 (fait)

- **Ligne 3** (`lignes[2]`), à la lettre du rapport : « Elle veut l'adhésion à l'Union gelée, mais ouverte si droits et vote libre sont garantis. » Comptes : 85, 84 et 89 signes (≤ 90).
- **Quatre notes** : « Lignes » réécrite d'après le T.A. n° 282 (téléchargé et lu : neuf amendements adoptés, nouvelle numérotation des points, condition de pluralisme et de droits fondamentaux ajoutée par l'amendement 23, ancienne ligne 3 gardée en note) ; r1 et r2 : retour récent dans un groupe (E3), dates lues dans l'AMO, et r2 porte l'avertissement du point 8 sur le repli ; note « Auteur » ajoutée (E4 : apparentée au groupe depuis le 19 juillet 2024, AMO). Notes « Choix » (T37 retirée) et « Attente » mises à jour.
- **L'empreinte change** : les clés C18 deviennent `C18:T38:213fb7a1:titre` et `C18:T38:213fb7a1:lignes[0]` (celles en `fb39e251` sont sans objet ; à reprendre de l'outil à l'entrée).
- **Reprise de l'annotation à l'aveugle, T38 seule** : `verifications/vague-13/annotation-reprise/` (`cle.json`, codes neufs tirés au hasard, aucun déjà employé dans le dépôt ; `paquet-textes.md`, `paquet-raisons.md`) ; copies sans clé dans le scratchpad de la session, `annotation-v13b/`.

### 3. Sans T37 : ce que devient la contrainte de placement

- **T38 ne peut pas entrer seule.** Au jour 27, elle suit T36 (même tension, « indépendance ou ouverture ») : C24 bloque, jamais deux jours de suite. Au jour 28 sans jour 27 : C3 (rangs non contigus). **T38 reste au jour 28 et entre avec un texte neuf au jour 27** ; T15 reste au jour 29.
- **Essais sur copie** (`contenu-16/essai/A27/` : T38 au jour 27 ; `contenu-16/essai/B28/` : T38 au jour 28, rien au 27). Serveur, `--lancement --comptes`, P = 21 et P = 22 (et avec `--organes`) : A27 **ÉCHEC, 4 bloquants à confirmer** (les deux C18 ci-dessus, `C24:lot:-:tension:SO:6`, `C24:lot:204e213f:suite:T36-T38`) ; B28 **ÉCHEC, 5** (C3 en plus). A27 avec ces quatre clés : OK partout. **La clé de suite ne doit pas être posée** (elle plie la règle « jamais deux jours de suite ») : à l'entrée réelle, avec un texte d'une autre tension au jour 27, il reste trois clés (les deux C18 et `SO:6`). `construire.py` sur A27 : 30 textes, 2 bloquants (C24, jours 26 et 27).
- **La consigne « le jour 30 doit être un article rejeté » tombe** avec T37 : dans la fenêtre des jours 3 à 30, la forme « article » ferait 2 adoptés et 1 rejeté. Un article adopté aux jours 27, 30 ou 31 demanderait un article rejeté dans les mêmes fenêtres. Formes permises (C21, `fenetres.py`) : texte rejeté, article rejeté, amendement adopté, résolution rejetée, motion rejetée ; un amendement rejeté échoue (6 adoptés sur 19), une résolution adoptée aussi (3 sur 4) ; un titre en « Supprimer » rejeté échoue dans la fenêtre des jours 4 à 31.
- **C22 (observation du rapport n° 12, lot écrit)** :
  - Rassemblement National : la contrainte se desserre. Lot + T38 : 120 raisons, RN 14 pour une borne haute de 14,5. Avec le texte du jour 27 et T15 (qui porte une raison RN) : 128 raisons, RN 15 pour 15,5 : **le texte du jour 27 ne doit porter aucune raison RN** si T15 entre dans le même allongement. À 132 raisons, une raison RN tient tout juste (16 pour 16,0).
  - **Horizons & Indépendants est sous la borne basse** : 7 pour 7,3 (120 raisons ; le rapport : 7 pour 7,5 à 124). T15 le porte à 8 (bornes 7,8 à 128 et 8,0 à 132) ; à 136 raisons, la borne est 8,2 : **un des textes des jours 27, 30 et 31 doit apporter une raison HOR**, puis environ une tous les quatre textes.
- **Autres bornes par jour** :
  - jour 27 : pas « indépendance ou ouverture » ; « sécurité ou liberté » ou « État ou privé » seulement avec la clé (b1) à 6 (une seule fois « État ou privé » des jours 27 à 31) ; pas la commission des affaires sociales (6 dans la fenêtre 1) ; la commission des lois une fois au plus des jours 27 à 31 (T15 en est) ; aucun orateur de T36 ni de T38 ; aucune raison RN ;
  - jour 30 : pas « tradition ou changement » (T15 au 29) ; affaires sociales permises aux jours 30 et 31 (3 dans les fenêtres 3-30 et 4-31) ;
  - à 32 textes, sous la borne basse de C24 (3) : « décision locale ou décision nationale » (1), « égalité ou mérite » (2), « précaution ou innovation » (2). À pourvoir d'abord.

### 4. Candidats pour les jours 27, 30 et 31 (vague 14 : recoupement d'abord)

Liste : `verifications/vague-14/recoupement/liste.md` (huit scrutins, numéros seulement). Aucune fiche écrite.

1. **2745** (jour 27) : amendement adopté, refondation de Mayotte, suppression de l'article 19 (expropriation dérogatoire) ; commission des lois (le seul texte des lois des jours 27 à 31) ; « État ou privé », sens 1 (case M), ou « décision locale ou décision nationale », sens 0, préférable si la lecture le tient (tension sous la borne basse) ; pour, hors RN : LIOT, LFI-NFP, GDR ; contre : Dem (deux rapporteurs et un orateur), ÉcoS (paragraphe 3818601) ; sort tenu (T.A. 164, article 19 « Supprimé ») ; vote à plus de 18 mois (deuxième après T28, quota tenu) ; « État ou privé » demande la clé à 6.
2. **1719** (jour 30 ou 31) : amendement adopté, lutte contre la mortalité infantile, article 2 (moratoire de trois ans sur les fermetures de maternités) ; affaires sociales ; « décision locale ou décision nationale » probable ; pour : GDR, **HOR (raison de fond)**, SOC, LIOT ; contre : EPR, Dem ; aucune raison RN ; texte au Sénat depuis le 16 mai 2025 (sort non renversé) ; vote à plus de 18 mois.
3. **832** (jour 30 ou 31) : suppression de l'article 35 adoptée, loi d'adaptation au droit de l'Union de 2025 (fin des ventes de voitures thermiques neuves en 2035) ; développement durable ; « précaution ou innovation » (« indépendance ou ouverture » exclue : ce serait la septième) ; pour, hors RN : DR, EPR ; contre : ÉcoS, LFI-NFP, EPR ; **sort final de l'article 35 à lire** (loi promulguée le 30 avril 2025).
4. **8365** (jour 30 ou 31) : amendement adopté, protection des enfants, article 7 (un seul lieu de vie et d'accueil par personne) ; commission spéciale ; « État ou privé » ou « solidarité ou responsabilité », à trancher à la lecture ; pour : ÉcoS, Dem ; contre : LFI-NFP, GDR ; deuxième texte du dossier (T30 au lot ; D-073 point 6 tenu) ; **sort après la commission mixte paritaire (scrutin 10382) à lire**.
5. **5476** (jour 30 ou 31) : sous-amendement adopté, soins palliatifs, deuxième lecture (maisons d'accompagnement à but non lucratif) ; affaires sociales ; « État ou privé », sens 0, **seulement si 2745 n'est pas « État ou privé »** ; contre : HOR, DR, Dem ; **sort final à lire** (loi promulguée le 26 mai 2026).
6. **532** : remplaçant de 2745 (même territoire : jamais les deux) ; amendement adopté, urgence pour Mayotte, article 3 ; affaires économiques ; tension à trancher ; pour : LFI-NFP, LIOT, RN ; contre : ÉcoS, Dem, DR ; sort final de l'article 3 à lire.
7. **998** : amendement adopté, fermetures abusives de comptes bancaires, article 1er rétabli ; finances ; le « contre » plaide surtout le droit de l'Union (D-073 point 4 : jamais la raison attendue) ; sort final à lire. Faible.
8. **581** : amendement adopté, démocratie agricole, article 1er ; affaires économiques ; tension floue ; contre : LFI-NFP et ÉcoS seulement. Faible.

À relire pour chacun, à l'écriture : C25 avec `fenetres.py` (développement durable et commission spéciale non calculées), D-073 point 8 (orateurs déjà au lot), et l'absence d'orateur de T36 ou de T38 au jour 27.

**Lus et écartés dans cette passe** : 7880 et 7820 (« indépendance ou ouverture », une septième) ; 8399 (même dossier que 8365, débat hors de la mesure) ; 2415 et 7386 (dossiers des essais) ; 827 (aucun orateur) ; 219 (au « contre », un seul orateur de fond hors RN, et un orateur de T38) ; 3005 et 3033 (débat faible) ; 891 et 2425 (une raison RN nécessaire) ; 218, 709 et 2886 (D-053 point 2).

### 5. Prochaine passe

Après la vague 14 (recoupement de la liste) : écrire la fiche du jour 27 (2745 en tête), puis celles des jours 30 et 31 (1719 en tête, pour la raison HOR et la tension « décision locale ») ; faire passer la reprise d'annotation de T38 ; entrer ensuite les jours 27 et 28 ensemble, puis T15 (jour 29) avec le jour 30.

## 22 décembre 2026 — dix-septième agent Contenu : jours 27 et 30 écrits (T39, T40), jour 31 non pourvu, en attente de la vague 14

Rien n'est entré dans `lot-test.json` ; `confirmations.json`, `lot-source.json`, `cases-prevues.json`, la table, `FORMAT.md`, `controles-textes.ts` et `construire.py` sont inchangés (sommes de contrôle relues en fin de passe). Rien n'est commité.

### 1. Le résultat n° 11 du recoupement

Seules les lignes de verdict ont servi : 2745, 1719, 832, 5476, 532, 998 et 581 « libre » ; 8365 « recoupe » (lot du jeu), écarté. Une recherche dans le fichier a aussi affiché quelques lignes de preuve (sur 581, et une remarque sur 2745 et 532, tous deux sur Mayotte) ; elles n'ont rien décidé : 532 était déjà écarté pour le même territoire que T39.

### 2. Deux fiches écrites, en attente (`source/en-attente/`)

- **T39 (`T39-2745.json`), jour 27** : « Supprimer l'expropriation d'urgence à Mayotte » ; amendement de suppression adopté (article 19, refondation de Mayotte) ; « État ou privé », sens 1 ; commission des lois ; raisons GDR, LIOT (pour), Écologiste et Social, Les Démocrates (contre) ; aucune raison RN ; prend la case « remplacement M » (« À remplacer (9359 retiré… »).
- **T40 (`T40-832.json`), jour 30** : « Supprimer la fin des voitures thermiques neuves en 2035 » ; amendement de suppression adopté (article 35, loi d'adaptation au droit de l'Union de 2025) ; « précaution ou innovation », sens 0 ; commission du développement durable ; raisons DR, non-inscrit (pour), EPR, Écologiste et Social (contre) ; aucune raison RN ; prend la case « À pourvoir : précaution, stock de 18 mois ».
- Sorts finaux lus (D-073 point 7) : article 19 « (Supprimé) » aux T.A. n° 154 et n° 164 ; article 35 « (Supprimé) » au T.A. n° 53, absent du texte de la commission mixte paritaire (n° 1198) et du T.A. n° 87.
- Extraits résolus par `outils/ajouter.py` sur une copie de la source. Deux remarques pour qui s'en sert : le brouillon doit porter `numero` (le numéro du scrutin), sinon l'outil s'arrête (KeyError) ; un non-inscrit s'écrit « Non inscrit » pour l'outil, puis `null` dans la fiche.
- **Points délicats, posés à la fidélité** (`verifications/vague-14/fidelite/a-verifier.md`) : T39 r2 (l'extrait dit le foncier « traité », puis « pas réglé » : deux choses différentes, selon la lecture de Contenu) ; T39 r3 (le principe dit « être soigné » et « l'eau », l'article ne vise que ports et aéroports) ; T39 r4 et T40 r4, deux inattendues croisées (replis notés) ; **la tension de T40** (si l'annotation lit « tradition ou changement » ou « indépendance ou ouverture », T40 sort : aucune des deux n'est servable au jour 30).

### 3. Écartés, et le jour 31

- **1719** (candidat du jour 31, qui portait la raison HOR) : le débat oppose la proximité des maternités à la sécurité des naissances, aucune des huit tensions ; la lecture « décision locale ou décision nationale » s'inverse (le moratoire est une décision nationale demandée au nom des territoires ; le « contre » défend aussi une évaluation « dans un territoire donné ») : pas de raison « contre » attendue honnête, C13 ne tient pas. Une oratrice de T15 a voté au « contre ».
- **5476** : fort (« État ou privé », sens 0, une raison HOR au « contre »), mais la loi n° 2026-404 a été promulguée après une deuxième lecture du Sénat « modifiée », et l'article final n'a pas pu être lu (sites du Sénat et de Légifrance refusés) : D-073 point 7 non vérifiable. De plus, un second « État ou privé » des jours 27 à 31. À reprendre plus loin si quelqu'un lit l'article.
- **532** (même territoire que T39, et un contenu migratoire qui frôle D-053 point 2), **998** (un second « État ou privé » ; le « contre » plaide le droit de l'Union), **581** (tension floue) : faibles.
- **Le jour 31 reste sans fiche.** Ce que devra tenir son texte : une raison Horizons & Indépendants (C22 : le groupe a 8 raisons, borne basse 7,9 à 131 raisons, 8,2 à 135) ; pas la commission des lois (6 textes dans les jours 4 à 30, la borne de C25) ; pas « précaution ou innovation » (jour 30), ni « État ou privé » ni « indépendance ou ouverture » (6 chacune) ; de préférence « décision locale ou décision nationale » (1 texte) ou « égalité ou mérite » (2) ; aucun orateur de T40 (D-073 point 8) ; une forme permise par C21 (à calculer avec `fenetres.py`).

### 4. Essai sur copie (scratchpad de la session : `contenu-17/essai/J27-30-final/`)

- Copie de la source et des cases prévues, par `contenu-16-scripts/copie.py` : T39 au jour 27, T38 au 28, T15 au 29, T40 au 30 ; quatre cases retirées de la copie (M ; « case ajoutée : 10429 pris pour le jour 16 » ; « Inscrire le consentement… » ; « précaution, stock de 18 mois ») ; commission des affaires étrangères (`PO59047`) ajoutée.
- **`planifier.py` : aucun ordre** avec les cases telles qu'elles sont (6 000 puis 40 000 essais). Diagnostic : C21, la phrase fixe de suppression ferait 4 adoptées sur 5 (ou 3 sur 4) dans une fenêtre vers les jours 49 à 56, parce que les cases « remplacement Q » et « remplacement L » demandent encore chacune une suppression adoptée, en plus de T39 et T40. Ces deux cases étaient là pour rattraper D-041 (« un amendement de suppression adopté (C21) ») : T39 et T40 le font. **Sur la copie, la case Q sans « supprimer » : ordre trouvé** (61 cases ; la case L seule, ou les deux, donnent aussi un ordre). À l'entrée, la case Q perd « supprimer » dans `cases-prevues.json`.
- `construire.py` : 33 textes, **0 bloquant**, 30 à confirmer. C22 : 131 raisons comptées (le non-inscrit à part), bornes 7,9 à 15,9, tous les groupes dedans (RN 15, HOR 8). C24 : « indépendance ou ouverture » 6, « État ou privé » 6, « décision locale » 1. C25 : commission des lois 5 dans la fenêtre 1-28, 6 dans les fenêtres 2-29 et 3-30 (la borne) ; affaires sociales 6 dans la fenêtre 1-28. C20 : 15, 15 et 14 rejets. C21 : « Supprimer » 6 adoptés pour 9 rejetés (fenêtres 1-28 et 2-29), 7 pour 9 (3-30) ; phrase fixe 5 pour 8, puis 6 pour 8.
- **Serveur** (dans `jeu/`, `node outils/controle-textes.ts <copie>/lot-test.json --premier-jour P --lancement --comptes`, P = 2026-12-21 et 2026-12-22, avec et sans `--organes textes/a-ne-pas-ouvrir/organes.json`) : avec les 16 clés actuelles, **ÉCHEC, 6 bloquants à confirmer** dans les quatre cas ; avec les six clés ci-dessous en plus (22 clés, fichier d'essai seulement), **OK** dans les quatre cas.
- **Les six clés, et ce qu'elles valent** :
  - `C18:T39:27b5b214:titre` : « Mayotte », un département ; aucune nationalité visée (D-053 point 2). Légitime.
  - `C18:T38:a3a84997:titre` et `C18:T38:a3a84997:lignes[0]` : la Géorgie, prévues depuis le quinzième agent. Légitimes. **L'empreinte dépend du rang** : au jour 28, `a3a84997` ; `213fb7a1`, noté par le seizième agent, était celle de T38 au jour 27.
  - `C24:lot:-:tension:SO:6` et `C24:lot:-:tension:EP:6` : sixièmes textes de deux grandes tensions avant n = 41 (b1, D-074 point 5, **à ratifier**). Légitimes tant que b1 tient ; si le porteur renverse b1, elles cacheraient un excès, et T39 (ou un autre « État ou privé ») sortirait.
  - `C27:T40:578d52b6:vote.date` : vote de 22 mois, sous les deux ans et demi de D-074 point 2 ; 3 textes du jour sur 30 votés plus de 18 mois avant leur service (T28, T39, T40). Légitime.
  - Aucune clé qui cacherait un vrai problème n'est demandée : pas de clé de suite C24 (jours 26 à 30 : SO, EP, SO, T, P), pas de C3, ni C13, C14 ou C22. Les empreintes sont à reprendre de l'outil à l'entrée réelle.
- Seule cette configuration à quatre textes a été essayée.

### 5. Vague 14, paquets prêts (fiches T39 et T40 seulement)

- Annotation : `verifications/vague-14/annotation/` (`cle.json`, codes tirés au hasard, aucun déjà employé dans le dépôt, par `contenu-16-scripts/reprise_paquet.py` ; `paquet-textes.md`, `paquet-raisons.md`) ; copies sans clé dans le scratchpad : `annotation-v14/`.
- Relevé : `verifications/vague-14/releve/` (`feuille-votes.md`, et `cle-votes.json` à part, par `outils/paquets.py` sur le sous-lot de `outils/sous_lot.py`) ; copie sans clé : `releve-v14/`.
- Fidélité : `verifications/vague-14/fidelite/a-verifier.md` (14 points pour T39, 13 pour T40, ce qui est vérifié par programme, le jour 31) et `fiches-en-attente.md` (forme lisible, tirée de `construire.py`).
- Recoupement : complément au bas de `verifications/vague-14/recoupement/liste.md` : les fiches ne nomment aucun autre scrutin de leur texte.

### 6. Corrections aux notes du seizième agent

- « La commission des lois une fois au plus des jours 27 à 31 (T15 en est) » était plus strict que C25 : avec T39 et T15, la borne de 6 est atteinte, pas franchie (contrôle OK) ; mais plus aucun texte des lois au jour 31.
- « À 32 textes, sous la borne basse de C24 : “précaution ou innovation” (2) » : T40 la porte à 3.
- Clés de T38 : voir l'empreinte au point 4.

### 7. Ordre d'entrée et prochaine passe

- **Entrée ensemble** : T39 (jour 27), T38 (jour 28), T15 (jour 29), T40 (jour 30), après le retour de la vague 14 (annotation, relevé, fidélité) et de la reprise d'annotation de T38 (`verifications/vague-13/annotation-reprise/`). À l'entrée : retirer les quatre cases, la case Q perd « supprimer », ajouter `PO59047`, poser les six clés reprises de l'outil.
- Si T40 sort (tension), le jour 30 redevient à pourvoir (pas « tradition ou changement ») ; T15 attend alors avec lui. Si T39 sort, T38 attend aussi (C24, C3).
- Prochaine passe : le jour 31 (bornes au point 3), en cherchant d'abord la raison Horizons & Indépendants ; relire 5476 si l'article final de la loi n° 2026-404 devient lisible.

## 22 décembre 2026 — dix-huitième agent Contenu : écarts de la reprise sur le modèle de relecture le plus fort (D-071) tranchés

Lus : `verifications/reprise-modele-22-decembre/` (annotation : `comparaison.txt`, doutes de `a1/` et `a2/` ; attente : `attente/a13b/`, `attente/a14/` ; relevé : `releve/comparaison.txt`, doutes de `r1/` à `r3/` ; `attente/releve/comparaison.txt`), le rapport de fidélité n° 13, les lignes de verdict du résultat n° 12 du recoupement. Modifiés : `source/lot-source.json` (T04, T07 en notes seulement, T11, T13, T20, T24, T27, T30), `source/en-attente/T38-6525.json` et `T39-2745.json`, `source/cases-prevues.json` (réserve 2 retirée), la table, `lot-test.json`, `fiches.md`, `controles.md`, `confirmations.json` (trois clés reprises, point 7). T40 passe dans `source/retirees/`. `FORMAT.md`, `controles-textes.ts` et `construire.py` sont inchangés (sommes de contrôle relues). Rien n'est commité.

### 1. La règle appliquée

- **Valeur d'une raison** : lecture de l'annotateur retenue, puis A.7 point 6 (une inattendue de chaque côté, ou aucune) ; la raison qui rétablit l'équilibre est, quand elle existe, une raison déjà vérifiée (la raison d'origine retirée par une passe précédente), sinon une nouvelle, du même orateur ou du même groupe quand c'est possible (C22).
- **Tension lue autrement par un seul annotateur** : cas T13 (clé gardée, texte marqué fragile, troisième lecture).
- **Tension lue autrement par les deux annotateurs, raisons lues sans écart sur l'axe de la clé** : cas T19. On ne change pas la clé (les quatre raisons, lues sans écart, sont sur son axe : une autre étiquette n'aurait aucune raison attendue) ; on réécrit la ligne qui porte la lecture divergente, puis une nouvelle lecture à l'aveugle tranche. **Si elle ne lit pas la clé, le texte sort.**

### 2. Les tensions

- **T04 (6023, jour 1) : garde sa place, sous condition.** Les deux annotateurs lisent « sécurité ou liberté » et citent tous deux la ligne 1 (le croisement des fichiers) ; les quatre raisons sont lues sans écart, en « solidarité ou responsabilité ». Ligne 1 réécrite : « Un faux arrêt de travail ferait suspendre les indemnités journalières au moins six mois. » (texte adopté n° 263, article 17 quater A, article L. 114-17-3 du code de la sécurité sociale ; note « Ligne 1 »). **Jour 1 : la fidélité (point 1 de `fidelite/a-verifier.md`) et l'annotation du texte doivent revenir avant l'import.** Si la relecture ne lit pas « solidarité ou responsabilité », T04 sort, et le jour 1 est à repourvoir avant l'import (replanification). Une fois le texte importé, il est ouvert pour C30 : seul un erratum pourrait encore le toucher.
- **T30 (8308, jour 23) : garde sa place, sous condition.** Même cas : les deux annotateurs lisent « sécurité ou liberté » (tous deux disent « tradition ou changement » possible) ; raisons sans écart. Ligne 3 réécrite : « Depuis 1989, ce délai n'a cessé de s'allonger : 10, 20, puis 30 ans après la majorité. » (la rapporteure, paragraphe 4161387). Si la relecture ne lit pas « tradition ou changement », T30 sort, et C24 demande un second texte de cette tension (T15 ou la réserve 7894) : le retrait sans remplaçant ferait échouer C24 (un seul texte « tradition ou changement » pour 25 textes du jour, borne basse 2).
- **T07 (3261, jour 4) : garde sa place, marquée fragile.** Un annotateur lit « sécurité ou liberté », l'autre la clé, même sens. Troisième lecture du texte seul. Si elle lit encore « sécurité ou liberté », T07 sort ou est réécrite.
- **T40 (832, en attente, jour 30) : sort.** Deux annotateurs à l'aveugle, sur deux modèles de relecture différents, lisent « tradition ou changement » ; l'un écrit que, sous « précaution ou innovation », le sens de « favorable » est ambigu. La règle était posée d'avance par le dix-septième agent (« si l'annotation lit T ou SO, T40 sort »). Le rapport de fidélité n° 13 juge la tension tenable, mais il lit le débat ; l'annotation mesure ce que lit le joueur, et c'est elle que la règle suit (cas T19, où la fidélité n'avait pas sauvé non plus). Le jour 30 redevient à pourvoir (pas « tradition ou changement ») ; T15 attend avec lui. Ses retouches de notes du rapport n° 13 ne sont pas appliquées. La clé `C27:T40:578d52b6:vote.date` n'est pas à ajouter.

### 3. Les valeurs de raisons

- **Attendue lue « aucun » : lecture retenue, l'autre côté reprend son inattendue d'origine, déjà vérifiée** (annotation seulement) :
  - T11 r3 → « aucun » ; r2 redevient Léa Balage El Mariky (inattendue pratique ; rapport de fidélité du 20 décembre, sans remarque) au lieu d'Élisa Martin. Groupes : LFI − 1, Écologiste et Social + 1.
  - T20 r4 → « aucun » ; r2 redevient Gabrielle Cathala, auteure de l'amendement (rapport n° 2 : « Les quatre raisons fidèles ») au lieu d'Elsa Faucillon. Groupes : GDR − 1, LFI + 1.
  - T24 r4 → « aucun » ; r2 redevient l'« usine à gaz » de Nicolas Tryzna (rapport n° 4 : fidèle), même orateur. Groupes inchangés.
- **Inattendue lue attendue : lecture retenue, l'inattendue de l'autre côté est remplacée par une attendue nouvelle** (fidélité et annotation ; précédent T08 et T20) :
  - T27 r2 → 0 ; r4 : Colette Capdevielle, même paragraphe que l'ancienne r4 (3970712), attendue « ouverture ». Groupes inchangés.
  - T13 r2 → 1 ; r4 : Bérenger Cernon (LFI, paragraphe 4249951), attendue « précaution », au lieu de Sophie Panonacle. Groupes : Ensemble pour la République − 1, LFI + 1.
  - T38 r2 → 1 ; r4 : Nadège Abomangoli, même oratrice, même paragraphe (4082454), attendue « indépendance » (la mise sous tutelle d'un pays faible). Le repli noté sur la fiche n'est pas pris : il redisait r2 (rapport n° 12, point 8). « État » est évité dans la raison (C17).
- **T39 r4, inattendue croisée lue « aucun » par deux annotateurs** : lecture retenue, pôle « aucun » ; C13 tient (r2 « pour » et r4 « contre » inattendues), rien d'autre ne change.
- C22 du lot écrit (116 raisons, bornes 7,0 à 14,1) : RN 14, EPR 11, LFI 13, SOC 12, DR 11, Écologiste et Social 13, Dem 9, HOR 6 (hors borne, comme avant), LIOT 9, GDR 9, UDR 9.

### 4. Le relevé de la reprise

- **2257 (T28)** : écart de forme. Le groupe a changé de nom (organe PO847173 « UDR », clos le 4 septembre 2025, puis PO872880) ; FORMAT, partie 4, veut le libellé actuel : la fiche est juste.
- **3264 (T36)** : `null` tient. L'article rejeté n'a pas fait tomber le texte : l'examen a continué (article 1er bis adopté, articles 2 et 3 rejetés), puis l'ensemble a été rejeté par un vote à part (scrutin 3273). Avec `texte_tombe`, l'écran dirait « Avec lui, l'Assemblée a rejeté le texte entier. » : un lien faux. Avec `null`, il dit « Texte rejeté. », la date et « C'était un article d'un texte plus long. » : rien de faux (le rejet de l'ensemble n'est pas dit).
- **10316 (T13)** : `texte_retire` tient : le retrait est dans la troisième séance du jeudi 3 décembre 2026 (compte rendu CRSANR5L17S2027O1N088, ouverte à 21h30, paragraphe 4250646), le jour du vote ; « Le jour même » est vrai. Le dossier date le retrait du 4 décembre (fin de séance après minuit).
- **7438 (T08)** : l'auteur reste Patrick Hetzel (amendement n° 18, open data et compte rendu) ; le titre du scrutin nomme à tort un autre député.
- **3685 (T10)** : `navette` tient (le texte part au Sénat ; « Le Sénat devait encore voter ce texte » est vrai le jour du vote).
- Doutes sans écart (auteur et dépôt de 6023 et 10102, navette de 9794) : rien à changer. Attente : 6525 et 2745 sans écart ; 832, deux écarts de forme (non-inscrit écrit en libellé ; `null` est la bonne écriture), sans objet.

### 5. Le rapport de fidélité n° 13

- T39 : E1 (r3, le texte proposé), E2 (ligne 2), E4 (r1, prise : T39 repasse l'annotation), E3 (extrait de r2, [3819473]), E5 et E6 (notes) appliqués mot pour mot ; E7 sans objet (r4 lue « aucun »).
- T38 : retouches du rapport n° 12 confirmées ; notes « Choix » et « Groupes » mises à jour (T39 au jour 27, plus T37) ; la date de 2021 est dite confirmée (note « Ancienne r4 »).

### 6. T38 contre la réserve 2 (recoupement n° 12)

- 6525 (T38) et 6513 (réserve 2, amendement de suppression de la même résolution, jamais rédigée) portent la même mesure. **T38 garde le jour 28 ; la réserve 2 est retirée de la table** (`source/cases-prevues.json`, puis `planifier.py` : une seule réserve, 7894). Une réserve qui ne peut pas servir à côté de T38 n'est pas une réserve.
- Jours 27 et 28 : rien ne change dans leur ordre. T39 (27) et T38 (28) entrent ensemble, quand leurs relectures sont revenues ; ni l'un ni l'autre seul (C24, C3).
- Réserve 1 (7894) recoupe le jour 5 : déjà déclaré dans la table, inchangé.

### 7. Contrôles

- `construire.py` : 29 textes, 0 bloquant, 25 à confirmer. Serveur (dans `jeu/`, `--lancement --comptes`), P = 21 et P = 22, et avec `--organes` : **OK**. `npm run -s controle` : **OK**.
- `confirmations.json` : trois clés reprises, parce que l'empreinte de la fiche a changé et que le constat, lui, est le même sur un texte inchangé : `C17:T11:37fe0c91:raisons[2].texte` (« national » dans r3), `C16:T27:6d8f2177:raisons[1].depute.elision` (Hanane Mansouri), `C16:T30:2829e352:raisons[3].depute.elision` (Yannick Monnet) ; les trois anciennes étaient devenues sans objet. **16 clés.**
- **Essai d'entrée sur copie** (scratchpad : `contenu-18/essai/J27-28/`) : T39 au jour 27 (case « remplacement M »), T38 au jour 28 (case « 10429 pris pour le jour 16 »), commission `PO59047` ajoutée ; `planifier.py` trouve un ordre **sans toucher à la case Q** (une seule suppression adoptée de plus) ; `construire.py` : 31 textes, 0 bloquant ; serveur, P = 21 et 22, avec et sans `--organes` : OK avec cinq clés de plus, toutes légitimes (`C18:T39:0acf4930:titre`, `C18:T38:2a69101a:titre`, `C18:T38:2a69101a:lignes[0]`, `C24:lot:-:tension:SO:6`, `C24:lot:-:tension:EP:6`, ces deux dernières tenant à b1, D-074 point 5, à ratifier). Les empreintes changeront si les relectures font retoucher T38 ou T39 : à reprendre de l'outil à l'entrée réelle.

### 8. Attestation (D-074 point 2 ; demande de Cohérence)

*Corrigée au second tour (même jour) : la première version comptait le service au jour P + k − 1 et écrivait le plafond « 5,8 » ; le serveur (C27, D-080 point 3) compte depuis le jour de jeu P + k (le texte de rang k s'ouvre à 18h la veille, FORMAT.md, partie 3) et plafonne à ⌊n/5⌋. Les nombres de textes ne changent pas ; deux dates et les plafonds changent. Recompté avec le serveur lui-même et avec `outils/construire.py --premier-jour` (point 11).*

J'atteste, pour le lot `lot-test.json` tel qu'il est ce soir (29 textes : 3 d'entrée, 26 du jour ; le texte de rang k servi le jour de jeu P + k, les textes d'entrée le jour P) :

- **P = 21 décembre 2026** : 1 texte voté plus de 18 mois avant son service (T28, vote du 5 juin 2025, servi le 9 janvier 2027 ; 583 jours). Aucun au-delà de 30 mois ; aucun avant le 18 juillet 2024.
- **P = 22 décembre 2026** : mêmes nombres (T28, servi le 10 janvier 2027 ; 584 jours).
- Plafond d'un cinquième : 1 texte sur 29, plafond ⌊29/5⌋ = 5. Les bornes de D-074 point 2, lues par D-080, sont tenues.
- Avec T39 et T38 entrés (31 textes) : 2 textes de plus de 18 mois avant leur service, T28 et T39 (vote du 27 juin 2025, servi le 17 ou le 18 janvier 2027) ; plafond 6 ; aucun au-delà de 30 mois. Tenu aussi. **À l'entrée, T39 lève donc « vote de plus de 18 mois » (clé `C27:T39:<empreinte>:vote.date`), qu'il ne levait pas quand l'âge se comptait depuis le premier jour : une clé de plus à confirmer à l'entrée.**
- Calcul : le serveur (`node outils/controle-textes.ts … --premier-jour`), `outils/construire.py --premier-jour` et le script de travail `contenu-18-scripts/age.py` (scratchpad), alignés sur le serveur ; le code des contrôles du serveur n'est pas touché.

### 9. Vérifications à faire passer

- **Annotation à l'aveugle** (le modèle de relecture le plus fort, D-071) : paquets sans clé dans le scratchpad, `annotation-reprise-modele/` (`paquet-textes.md` : 4 textes, T04, T07, T30, T39 ; `paquet-raisons.md` : 18 fiches, les quatre raisons de T04, T30 et T39 sous leurs nouvelles lignes, et T11 r2, T13 r4, T20 r2, T24 r2, T27 r4, T38 r4) ; clé : `verifications/reprise-modele-22-decembre/annotation-2/cle.json` (codes tirés au hasard, aucun déjà pris dans le dépôt). Les deux annotateurs peuvent lire tout le paquet : il est court.
- **Fidélité** : `verifications/reprise-modele-22-decembre/fidelite/a-verifier.md` (5 nouveautés à l'écran, les retouches de T39 à confirmer, les trois raisons d'origine rétablies en contrôle court). Le point 1 (T04) d'abord.
- Ce qui décide : pour T04 et T30, la lecture du texte (la clé, sinon le texte sort) ; pour T07, la troisième lecture ; pour une raison nouvelle, la règle du point 1 de nouveau.

### 10. Jours touchés

Lot : jours 1 (T04), 4 (T07, notes seulement), 7 (T11), 10 (T13), 14 (T20), 17 (T24), 18 (T27), 23 (T30). En attente : jours 27 (T39) et 28 (T38). Jour 30 à pourvoir (T40 retirée) ; jour 29 (T15) attend avec lui ; jour 31 toujours sans fiche.

Outils du dix-huitième agent (scratchpad, `contenu-18-scripts/`) : `faire_corr.py` (corrections du lot, pour `outils/corriger.py`), `attente.py` (corrections de T38 et T39 par `corriger.py`, sur un lot enveloppe), `paquet18.py` (paquet d'annotation : textes et raisons choisis séparément), `age.py` (attestation), `voir.py`, `txt.py`.

## 22 décembre 2026 — dix-huitième agent Contenu, second tour : seconde lecture à l'aveugle et fidélité n° 14 tranchées

Sources : `verifications/reprise-modele-22-decembre/annotation-2/` (LISEZ-MOI.md, comparaisons), `verifications/reprise-modele-22-decembre/fidelite/rapport-14-2026-12-22.md`. Lot de test relu et contrôlé après chaque enregistrement (premiers jours 21 et 22, avec et sans `--organes`) : OK ; `npm run -s controle` : OK.

### 1. Ce qui compte dans la seconde lecture

- a1 et a2 ont lu le paquet B avant le paquet A : leurs tensions ne comptent pas, leurs raisons comptent. Un écart : T04 r2, lue 0 (solidarité) par a1 ; a2 lit 1, la clé.
- a3 et a4 ont lu le paquet A seul : T04 « solidarité ou responsabilité » (la clé), T07 « indépendance ou ouverture » (la clé), T39 la clé ; T30 « sécurité ou liberté », toutes deux.

### 2. Décisions

- **T04 r2 : gardée, marquée fragile.** Deux lectures sur trois tiennent la clé (règle du cas T13). Relue dans le paquet B du troisième tour ; si elle est encore lue 0, remplacée par une autre attendue « responsabilité » du côté « pour ». Note « r2 (reprise) ».
- **T04 ligne 1 : réécrite une seconde fois.** « Les sommes soustraites par la fraude seraient mieux récupérées. » (63 signes ; le titre III, même intitulé au texte voté, T.A. n° 263, et au texte final, T.A. n° 279). La ligne proposée par le rapport n° 14 (suspension jusqu'à trois mois sur indices) n'est pas prise : la décision n° 2026-904 DC (« Partiellement conforme ») n'a pas pu être lue, faute d'accès aux sites du Conseil constitutionnel, de Légifrance et de vie-publique ; et une suspension sur indices porte l'axe « sécurité ou liberté ». Notes E2 (« Ligne 1 ») et E3 (« Vote ») appliquées. Nouvelle lecture du texte seul (paquet A du troisième tour) ; si elle ne lit pas « solidarité ou responsabilité », T04 sort et le jour 1 est à repourvoir avant l'import.
- **T30 : sort.** Quatre lectures à l'aveugle « sécurité ou liberté » sur deux versions de la ligne 3 ; aucune « tradition ou changement ». La règle était posée d'avance : la retouche E1 du rapport n° 14 n'est pas tentée, car une cinquième lecture pour la même ligne reviendrait à chercher la lecture voulue. La ligne 3 vérifiée est rétablie (rapports n° 8 et 9). La fiche reste au jour 23 du lot de test, **non ouverte** (elle s'ouvre le 12 janvier 2027 à 18h avec P = 21, le 13 avec P = 22), jusqu'à son remplacement : la retirer seule ferait échouer C3 ou C24. Note « Retrait (décidé) ».
- **C24 sans T30 : il faut un remplaçant « tradition ou changement » au jour 23.** Aucun réordonnancement ne tient la borne basse (2 textes T pour 25 à 28 textes du jour) :
  - T15, le seul autre texte T écrit et vérifié, ne peut pas venir avant le jour 29 (C21 : T04 et T09, deux textes entiers adoptés, tiennent la fenêtre 1-28) ;
  - la réserve 1 (7894, texte entier adopté) se heurte à la même borne de C21 ; elle est d'ailleurs du dossier du jour 5 ;
  - T21 et T23 sont retirées.
  Le remplaçant doit être un amendement ou un article (pas un texte entier adopté, C21). Il ne doit être du dossier d'aucun texte du lot. Pas de raison d'un orateur des jours 22 ou 24 (D-073 point 8). Il doit être écrit et vérifié (fidélité, lecture à l'aveugle, relevé) avant le 12 janvier 2027. **Aucun candidat propre n'est connu** : stock de 18 mois et fenêtre de 24 mois fouillés par les agents précédents (points plus haut). Une recherche de ce tour, par mots-clés, n'a rien trouvé de nouveau ; elle n'a pas été poussée plus loin. **Repli** si rien n'est trouvé : un remplaçant d'une autre tension, ni P (jour 22) ni L (jour 24), avec la clé `C24:lot:-:tension:T:1` jusqu'à l'entrée de T15 au jour 29 (29 textes du jour, 2 textes T : la borne). Ce repli est un choix de l'équipe, à dire au porteur.
- **T27 r4 : retouche facultative prise**, mot pour mot du rapport n° 14 : « Ce sont des personnes qui ont droit au séjour : travailleurs, étudiants, conjoints ou parents de Français. » Relue dans le paquet B du troisième tour.
- **T07 : garde sa place.** Trois lectures sur quatre tiennent la clé ; note « Tension (seconde lecture) » ; pas de réécriture.
- **T39 : tension confirmée** ; attend avec T38 (jours 27 et 28) ; note « Tension (seconde lecture) ».

### 3. Confirmations

Deux clés réindexées. Les empreintes ont changé, mais les constats et les noms sont les mêmes ; il y a toujours 16 clés :
- `C16:T27:6d8f2177:raisons[1].depute.elision` devient `C16:T27:84da77b4:raisons[1].depute.elision` ;
- `C16:T30:2829e352:raisons[3].depute.elision` devient `C16:T30:cd213e86:raisons[3].depute.elision` (retour à l'empreinte d'avant la ligne 3 réécrite).

### 4. Troisième tour de lecture à l'aveugle

Les paquets sont dans deux dossiers séparés : la leçon de annotation-2 est qu'un lecteur du paquet A ne doit pas voir le paquet B.
- Paquet A, textes seuls : `annotation-reprise-modele-3/paquet-A/paquet-textes.md` (scratchpad). Il contient T04, qui compte, et deux témoins (T10, T16), qui ne comptent pas. Aucune tension n'y est montrée.
- Paquet B, raisons : `annotation-reprise-modele-3/paquet-B/paquet-raisons.md`. Il contient les quatre raisons de T04 et les quatre de T27, et il montre la tension de chaque fiche. Il est à donner à d'autres lecteurs, ou après le paquet A.
- Clé : `verifications/reprise-modele-22-decembre/annotation-3/cle.json` (le champ `compte` marque les témoins). Les codes sont neufs : 227 codes déjà pris évités.

### 5. Fidélité

`verifications/reprise-modele-22-decembre/fidelite/a-verifier-2.md` :
- T04 ligne 1, vérification entière (urgent : jour 1) ;
- notes E2 et E3 de T04 ;
- T27 r4 ;
- T30 ligne 3 rétablie, contrôle court.

### 6. Outils alignés sur C27 du serveur (D-073 point 9 ; D-080)

- `outils/construire.py` porte maintenant C26 et C27 comme `controlerLesDatesDImport` du serveur :
  - option `--premier-jour AAAA-MM-JJ`, répétable ;
  - service au jour P + rang pour un texte du jour, P pour un texte d'entrée ou de réserve ;
  - mêmes bornes (18 juillet 2024, 18 mois, 30 mois, plafond ⌊n/5⌋), même calcul des mois (dernier jour du mois s'il n'existe pas) ;
  - mêmes motifs (« vote de plus de 18 mois », « vote de plus de 30 mois », « vote avant l'Assemblée actuelle », « trop de votes de plus de 18 mois ») et mêmes clés (`vote.date`, `vote.date:30-mois`).
  - Sans `--premier-jour`, seule la borne du 18 juillet 2024, comme le serveur sans premier jour. L'ancien motif « vote trop ancien » n'apparaît dans aucun outil.
- Essai différentiel contre le serveur (`contenu-18-scripts/c27_diff.py`, scratchpad), sur quatre premiers jours, dont deux conçus pour les cas limites : 18 et 30 mois au jour près, fin de mois, vote d'avant l'Assemblée, C26, plafond dépassé (10 pour un plafond de 5). Mêmes constats des deux côtés, partout. Clé de T28 identique (`C27:T28:0eabcc39:vote.date`).
- `outils/planifier.py` ne compte pas l'âge : les cases prévues n'ont pas de date, et les jours écrits gardent leur rang. C'est `construire.py`, passé après chaque planification, qui le contrôle.
- Le lot produit ne change pas ; seul `controles.md` gagne les lignes C27. À passer désormais : `construire.py … --premier-jour 2026-12-21 --premier-jour 2026-12-22`.

### 7. Jours touchés

Lot : jours 1 (T04), 4 (T07, note), 18 (T27), 23 (T30, sort ; reste non ouverte jusqu'au remplaçant). En attente : jour 27 (T39, note). Jour 23 à repourvoir avant le 12 janvier 2027 ; jour 1 à repourvoir avant l'import si la nouvelle lecture de T04 ne lit pas la clé.

Outils de ce tour (scratchpad, `contenu-18-scripts/`) : `faire_corr2.py`, `paquet18b.py` (paquets A et B dans deux dossiers, témoins), `c27_diff.py`, `age.py` (aligné sur le serveur).

## 22 décembre 2026 — dix-huitième agent Contenu, troisième tour : T04 sort, jour 1 repourvu, T27 rétablie

Sources : `verifications/reprise-modele-22-decembre/annotation-3/` (LISEZ-MOI.md, comparaisons), `verifications/reprise-modele-22-decembre/fidelite/rapport-15-2026-12-22.md`. `verifications/a-traiter.md` n'est pas touché (un autre agent y écrit la section « Jour 23 ») : ce qui suit est à y reporter par l'orchestrateur. Lot de test contrôlé après chaque enregistrement (premiers jours 21 et 22, avec et sans `--organes`) : OK ; `npm run -s controle` : OK.

### 1. T04 : sort ; pas de nouvelle clé « sécurité ou liberté »

- **Lectures du texte sur le modèle de relecture : quatre « sécurité ou liberté » sur six.** Deux portaient sur la ligne d'origine (premier tour), deux sur la ligne du recouvrement (a5 et a6, paquet A seul). Les deux seules lectures « solidarité ou responsabilité » portaient sur la ligne du faux arrêt de travail, que le rapport n° 14 a jugée inexacte. La règle posée d'avance (cas T19) s'applique : T04 sort. Fiche dans `source/retirees/T04-6023.json`, note « Retrait (décidé) ».
- **Pourquoi pas une nouvelle clé « sécurité ou liberté »** : ce serait la tension d'un autre résumé, pas celle de ce débat.
  - Les quatre raisons, lues sur l'axe de la clé par tous les lecteurs du paquet B, sont hors de l'axe « sécurité ou liberté » : rendre des comptes, l'argent volé à ceux qui paient, les précaires montrés du doigt, la suspicion sur ceux qui fraudent le moins. Sous cette clé, aucune ne serait attendue, d'un côté comme de l'autre, et C13 échouerait.
  - Il faudrait une ligne 1 sur le titre Ier (la détection, le croisement des fichiers). C'est la partie la plus exposée à la censure partielle de la décision n° 2026-904 DC, qu'on ne peut pas lire.
  - Il faudrait au moins deux raisons nouvelles, puis tous les passages de vérification, pour le premier texte du jeu.
  - « sécurité ou liberté » passerait à 6 textes pour 26 textes du jour, au-dessus de la borne haute de C24 (5).
- **T04 r2** : trois lectures sur cinq tiennent la clé (premier tour, a1 : 1 ; second tour, a1 : 0, a2 : 1 ; troisième tour, b1 : 1, b2 : 0), et non « deux contre deux » : la lecture du premier tour compte. La question est sans objet, puisque T04 sort.
- **Rapport n° 15** : E1 à E3 sont sans objet. E4, la date de l'accord de la commission mixte paritaire (28 avril 2026, non 29), est portée dans la note « Vote » de la fiche retirée, pour l'exactitude.

### 2. Jour 1 : T35, par réordonnancement

- **T35** (« sécurité ou liberté », article adopté, commission des lois) passe du jour 25 au jour 1. **T36** passe du jour 26 au jour 25. Les jours 2 à 24 ne bougent pas, jour 23 compris.
- Pourquoi T35 : elle ne demande aucune vérification nouvelle avant l'import (texte, lignes et raisons inchangés, relus sans écart à la reprise sur le modèle de relecture). Ses voisins tiennent :
  - aucun orateur commun avec T12, au jour 2 (D-073 point 8) ;
  - pas la même tension que T12 (C24) ;
  - à l'autre bout, T36 n'a aucun orateur commun avec T34, au jour 24.
- **T36 ne pouvait pas aller au jour 1** : un de ses orateurs parle aussi au jour 2, et elle aurait suivi T03, de même tension. **Décaler tout le lot d'un rang** aurait changé le numéro du jour 23, sur lequel un autre agent travaille.
- Effets mesurés, sur le serveur, pour les premiers jours 21 et 22 :
  - 28 textes, dont 25 du jour : le jour 26 est vide ;
  - C20, C21, C22, C24, C25 et C27 tiennent ;
  - « solidarité ou responsabilité » n'a plus que 3 textes, tous de sens 0 : C23 tient, puisque le lot est plus court que la fenêtre, mais les cases « solidarité ou responsabilité » de sens 1 de la table deviennent plus pressantes.
- Deux clés réindexées. Les empreintes ont changé, mais les constats et les noms sont les mêmes ; il y a toujours 16 clés :
  - `C16:T36:204ee789:raisons[0].depute.elision` devient `C16:T36:b8a572eb:raisons[0].depute.elision` ;
  - `C16:T27:84da77b4:raisons[1].depute.elision` devient `C16:T27:f06fff59:raisons[1].depute.elision`, qui est sa clé d'avant la reprise.

### 3. Jour 26 : proposition, T15

- Avec T04 sortie, T09 est le seul texte entier adopté de la fenêtre 1-28. **T15 peut donc venir au jour 26** (C21) au lieu d'attendre le jour 29. Essai sur copie : les contrôles du serveur et `construire.py` tiennent. Aucun orateur commun avec T36 (jour 25). C25 tient, alors que la commission des lois passe à un texte de plus.
- **Effet sur C24 et sur le jour 23** : avec T15 au jour 26, « tradition ou changement » a 2 textes (T08, T15) sans compter le jour 23. Le remplaçant du jour 23 n'a donc plus besoin d'être de cette tension ; il reste exclu de prendre P (jour 22) ou L (jour 24). La clé de repli `C24:lot:-:tension:T:1` n'est plus nécessaire. **À dire à l'agent qui cherche le jour 23.**
- **Avant que T15 entre** : ses vérifications datent d'avant la reprise sur le modèle de relecture (fidélité n° 3 et 4, annotation vague 4). Il faut, sur le bon modèle :
  - la lecture à l'aveugle (paquets du quatrième tour, point 5) ;
  - la fidélité entière (`fidelite/a-verifier-3.md`, point A) ;
  - le relevé du scrutin 3061 et le recoupement avec les essais, à lancer par l'orchestrateur.
  Elle reste dans `source/en-attente/` d'ici là. T39 et T38 gardent les jours 27 et 28.

### 4. T27 r2 : « aucun » ; T27 revient à son état d'avant la reprise

- Lectures sur le modèle de relecture : une seule au premier tour (a1 : « indépendance », avec « aucun » possible), deux au troisième (b1 et b2 : « aucun », toutes deux en hésitant avec « indépendance »). Deux lectures sur trois disent « aucun », comme la clé d'origine. La règle (lecture des annotateurs retenue, puis A.7 point 6) rend r2 à « aucun ».
- **Correction** : la note du premier tour disait que « les deux annotateurs » lisaient r2 attendue. Un seul l'avait lue : les raisons étaient partagées entre a1 et a2.
- **C13** : r2 redevient inattendue, donc le côté « contre » doit en porter une aussi. La raison qui rétablit l'équilibre est la raison d'origine retirée au premier tour : r4 (Colette Capdevielle, « Les tribunaux administratifs sont engorgés… », pôle « aucun », déjà vérifiée, lue « aucun » au premier tour). La r4 du second tour passe en note « Ancienne r4 ».
- T27 est ainsi revenue à son état d'avant le 22 décembre : même empreinte (`f06fff59`), même clé de confirmation. Côté « pour » : r1 attendue, r2 « aucun ». Côté « contre » : r3 attendue, r4 « aucun ». C13 tient.

### 5. Quatrième tour de lecture à l'aveugle

Les paquets sont dans deux dossiers séparés :
- Paquet A, textes seuls, à lire seul : `annotation-reprise-modele-4/paquet-A/paquet-textes.md` (scratchpad). Il contient T15, qui compte, et deux témoins (T08, T29), qui ne comptent pas. Aucune tension n'y est montrée.
- Paquet B, raisons : `annotation-reprise-modele-4/paquet-B/paquet-raisons.md`. Il contient les quatre raisons de T15 et la r4 rétablie de T27. Il montre la tension de chaque fiche : d'autres lecteurs, ou après le paquet A.
- Clé : `verifications/reprise-modele-22-decembre/annotation-4/cle.json`. Les codes sont neufs : 238 codes déjà pris évités.
- Règle posée d'avance pour T15 : si le paquet A ne lit pas « tradition ou changement » pour les deux lecteurs, T15 n'entre pas au jour 26. Si un seul lecteur s'écarte, c'est le cas T13 (troisième lecture).

### 6. Fidélité

`verifications/reprise-modele-22-decembre/fidelite/a-verifier-3.md` :
- T15, vérification entière, loi promulguée comprise ;
- T27 r4 rétablie, contrôle court.

### 7. Jours touchés

Lot : jour 1 (T35, venue du jour 25), jour 18 (T27), jour 25 (T36, venue du jour 26). Jour 26 vide (proposition : T15). Jour 23 : inchangé (T30, sortie décidée, non ouverte, en cours de remplacement par un autre agent). Fiche retirée : T04.

Outils de ce tour (scratchpad, `contenu-18-scripts/`) : `tour3.py` (sortie de T04, rangs de T35 et T36, état d'origine de T27), `paquet18b.py`. Essais sur copie : `contenu-18/essai-r3/B` (jour 1 repourvu) et `contenu-18/essai-r3/B15` (avec T15 au jour 26).

## 22 décembre 2026 — dix-huitième agent Contenu, quatrième tour : « tradition ou changement » ne tient sur aucun texte du lot

Sources :
- `verifications/reprise-modele-22-decembre/annotation-4/` (LISEZ-MOI.md, comparaisons, doutes de a7 et a8) ;
- `verifications/reprise-modele-22-decembre/lot-propre/` (LISEZ-MOI.md, comparaisons, doutes de t1 et t2) ;
- `verifications/reprise-modele-22-decembre/fidelite/rapport-16-2026-12-22.md`.

`verifications/a-traiter.md` n'est pas touché : ce qui suit est à y reporter par l'orchestrateur. Lot de test contrôlé après chaque enregistrement (premiers jours 21 et 22, avec et sans `--organes`) : OK ; `npm run -s controle` : OK ; 16 clés.

### 1. Correction des décomptes

La lecture des tensions du matin (`annotation/`, a1 et a2) est nulle : les lecteurs avaient vu le paquet B. Les décomptes des tours précédents qui la comptaient sont corrigés, et aucune décision ne change :
- **T30** : quatre lectures propres « sécurité ou liberté » (a3 et a4 ; t1 et t2) ;
- **T04** : deux « sécurité ou liberté » sur la ligne en place (a5, a6) et deux « solidarité ou responsabilité » sur la ligne inexacte (a3, a4). La sortie tient (cas T19 : la nouvelle lecture n'a pas lu la clé) ;
- **T07** : quatre lectures propres sur quatre tiennent la clé ; la marque « fragile » est levée.
Les notes des fiches sont corrigées.

### 2. T08 : sort de « tradition ou changement »

- Lectures propres : t1 lit « sécurité ou liberté », t2 « tradition ou changement ». Un seul lecteur s'écarte : c'est le cas T13, qui demande une troisième lecture. a7 et a8, où T08 servait de témoin, lisent tous deux « sécurité ou liberté ». Une lecture sur quatre tient la clé.
- **Pas de réécriture.** Les lecteurs citent le fond du débat (« protéger les plus fragiles » contre « la liberté de choisir sa fin de vie »), et non un mot des lignes. Une ligne qui ferait lire la tradition ajouterait un indice que le vote ne porte pas.
- **Pas de clé « sécurité ou liberté ».** S est à 5 pour 25 textes du jour, la borne haute de C24 ; un sixième la dépasserait.
- **Échangée avec T25** :
  - T08 passe du jour 5 au jour 21 : le jour à repourvoir s'ouvre le 10 janvier 2027 à 18h (P = 21) ou le 11 (P = 22), au lieu du 25 ou du 26 décembre ;
  - T25 (« solidarité ou responsabilité », relue sans écart) passe du jour 21 au jour 5 ;
  - aucun orateur commun avec les nouveaux voisins, et pas de tension voisine identique.
  T08 reste au lot, non ouverte, jusqu'à son remplacement : sans elle, C3 ou C24 échoue. L'échange se défait en un geste.
- **La réserve 1** (7894, même dossier, même débat) tombe avec T08.
- Clés réindexées : les deux clés C16 de T25 (`d3e99a75` devient `83acef61`, même constat, mêmes noms).

### 3. T15 : n'entre pas ; fiche retouchée pour l'avenir (fidélité n° 16)

- **Lecture** : première lecture propre (a7, a8), « sécurité ou liberté » pour les deux lecteurs. Ils hésitent avec « tradition ou changement » et parlent de la protection des personnes contre leur liberté de disposer d'elles-mêmes. Les raisons sont lues sans écart (b3, b4), mais c'est le paquet B qui leur donne la tension. Le cas T19 suppose une ligne qui porte la lecture divergente ; ici, c'est le fond. T15 n'entre pas sous « tradition ou changement ». Il n'y a pas non plus de clé « sécurité ou liberté » tant que S est à sa borne.
- **Fidélité n° 16** :
  - confirmés : le vote, l'auteure, les quatre orateurs, leurs groupes et leurs votes, la loi n° 2025-1057 (aucune saisine du Conseil constitutionnel au dossier) ;
  - E1 et E2 appliquées mot pour mot dans `source/en-attente/T15-3061.json`, pour toute entrée future. Ligne 1 : « Le viol n'était défini que par la violence, la contrainte, la menace ou la surprise. » (84 signes ; le texte garde les quatre critères). r2 : « … faute de preuves ou d'éléments matériels. » (108 signes, les mots de l'oratrice) ;
  - note « Objet » complétée du numéro de la loi.
  La ligne 1 ayant changé, toute entrée demande une nouvelle lecture du texte seul (paquet A). La fiche retouchée passe les contrôles du serveur au jour 26, sur copie.
- **T27** : r4 identique, caractère pour caractère, à son état d'avant la reprise (rapport n° 16).
- Le relevé de 3061 n'est plus utile tant que T15 n'entre pas.

### 4. C24 et les jours à repourvoir (premiers jours 21 et 22 : même verdict, C24 ne dépend pas du premier jour)

- **Aujourd'hui** : T08 (jour 21) et T30 (jour 23) tiennent la borne basse de « tradition ou changement » (2 pour 25 textes du jour), mais ni l'une ni l'autre ne doit s'ouvrir.
- **Essai sur copie** : avec deux textes d'une autre tension aux jours 21 et 23, le seul constat nouveau est `C24:lot:-:tension:T:0`, à confirmer (borne basse 2). En les retirant sans remplaçant, S, EP et SO passent au-dessus de la borne haute (4 pour 23 textes) et tous les rangs bougent : il faut des remplaçants.
- **Jours à repourvoir**, et tensions permises :
  - **jour 21** : s'ouvre le 10 ou le 11 janvier ; voisins EP et P ; SR, EM ou L ;
  - **jour 23** : s'ouvre le 12 ou le 13 janvier ; voisins P et L ; SR ou EM ;
  - **jour 26** : vide ; voisins SO (jour 25) et EP (T39, jour 27, si elle entre) ; SR, P, EM ou L.
  Dans les trois cas, « tradition ou changement » seulement avec un vrai texte de cette tension. S, EP et SO sont à 5, la borne. De préférence : L (1 texte, sous la borne basse : clé `C24:lot:-:tension:L:1`) et SR de sens 1 (les 3 SR sont de sens 0, C23).
- **Les cases T de la table** (jours 28, 41, 48, 55 et réserve 1) sont toutes exposées au même constat.

### 5. Les textes ou l'axe ?

- **Ce que montrent les lectures propres** : 26 et 27 tensions sur 28 conformes, et les seuls écarts portent sur les textes T. Chaque texte T lu jusqu'ici l'est en « sécurité ou liberté » : T30 4 sur 4, T15 2 sur 2, T08 3 sur 4.
- **Ce que disent les doutes** :
  - les lecteurs voient la tradition, mais en second : « hésitation avec T » pour T08, T15 et T30 ;
  - la même hésitation revient sur des textes d'autres tensions : « changement des pratiques autour de la procréation », « retour à l'état antérieur », « préserver », « rupture avec un principe ancien du droit ».
- **Lecture** :
  - « la tradition ou le changement » est un cadre de temps, présent dans toute réforme (l'ancien contre le nouveau) ; il perd contre tout axe de fond ;
  - nos textes T ont été choisis sur ce critère de temps (un principe ancien du droit contre une réforme), dans des domaines où le fond est la protection des personnes contre leur liberté, c'est-à-dire S.
- **Réponse franche** : avec le seul libellé « la tradition ou le changement », qui est aussi celui que voient les joueurs (`produit.md`, règle 16), le paquet ne peut pas porter honnêtement ces trois textes. Leur tension honnête est S.
  - Un texte tient en T si son fond est une tradition elle-même : un usage, un patrimoine, un mode de vie, un symbole, une langue. De tels textes sont rares dans les votes récents (`docs/etape-6/couvrir-les-textes.md` ; D-064), et la laïcité est écartée (`projet.md` §5).
  - Les sept autres axes tiennent.
  - Le problème tient donc à l'axe tel qu'il est nommé, croisé avec notre façon de choisir les textes, plus qu'à un texte en particulier.

### 6. Options, par ordre

1. **Pour le lot de lancement : aucun texte T, et les jours 21, 23 et 26 pourvus dans d'autres tensions** (point 4), avec la clé `C24:lot:-:tension:T:0`.
   - C'est la seule option tenable avant le 10 janvier.
   - Arbitrage de l'équipe (D-062 point 5), à dire au porteur et à ratifier, comme D-064 et D-080. Elle touche la règle 16 de `produit.md` (huit tensions en circulation ; D-064 suppose des textes « tradition ») et la règle 17 (le curseur de cette tension reste flou pendant tout le lot de lancement) ; C24 est « à confirmer » par Contenu.
2. **Chercher de vrais textes T** : le fond doit être une tradition, pas « l'ancien contre le nouveau ».
   - Chaque candidat passe d'abord un paquet A propre de trois lignes, à deux lecteurs, avant qu'on écrive la fiche.
   - Cela reste dans les règles en place : fenêtre de 24 mois pour T (D-073 point 3), 3 pour 1 (D-064). Pas d'arbitrage nouveau.
   - Chances faibles : les recherches des agents précédents et la mienne n'ont rien trouvé de propre. C'est à viser pour l'allongement (jours 28 et suivants), pas pour le lancement.
3. **Poser l'axe au porteur**, en question de fond regroupée (D-009), si l'option 2 ne donne rien. Trois voies :
   - garder T, en sachant qu'il sera rare ;
   - changer le libellé vu par les joueurs, après une nouvelle lecture propre de tout le lot ;
   - passer à sept tensions.
   Toutes touchent des décisions validées par le porteur : `produit.md` règles 16 et 17, E2 (D-030), D-053 point 3 (libellés), `projet.md` §5, et C24 (⌊n/8⌋, calé sur huit tensions). Si S retrouve de la place, T15 retouchée pourrait entrer en S, après une nouvelle lecture du texte seul.
   **Changer le seul libellé du paquet, sans changer celui des joueurs, serait truquer la mesure** : je l'écarte.

Outils de ce tour (scratchpad, `contenu-18-scripts/`) : `tour4.py`. Essais sur copie : `contenu-18/essai-r4/` (`sim2`, `sim3`, `swap`) et `contenu-18/travail-r4/` (T15 retouchée au jour 26).

## 22 décembre 2026 — vingt et unième agent Contenu : T41 et T42 entrées aux jours 21 et 23

Sources : `verifications/reprise-modele-22-decembre/` (`annotation-5/`, `annotation-6/`, `releve-5/`, `fidelite/rapport-17-2026-12-22.md`, `fidelite/rapport-18-2026-12-22.md`) ; `verifications/a-traiter.md`, sections du dix-neuvième et du vingtième agent. Rien n'est commité.

### 1. Les vérifications, toutes sur le modèle de relecture (D-071)

- **Lecture à l'aveugle n° 5** (`annotation-5/`) : paquet A, la tension et le sens de T41 et de T42 lus comme la clé par les deux lecteurs (a9, a10) ; paquet B, les huit raisons lues comme la clé, côté et valeur (b5, b6).
- **Lecture à l'aveugle n° 6**, sur les fiches retouchées (`annotation-6/`) : la tension et le sens lus comme la clé (a11, a12) ; les deux r3 retouchées aussi (b7, b8).
- Les « écarts » des fichiers de comparaison sont les éléments non demandés à chaque lecteur (« sans réponse ») : relu sur `cle.json` et les réponses, aucun écart de fond.
- **Relevé des votes n° 5** (`releve-5/`) : 0 écart pour les deux lecteurs.
- **Fidélité** : rapport n° 17, retouches requises, appliquées par le vingtième agent ; rapport n° 18, OK pour les deux.
- **Fragilité, à savoir** (doutes des lecteurs a9 à a12) : pour T41, les quatre lecteurs du paquet A hésitent avec « sécurité ou liberté » (disposer de son argent). Pour T42, trois sur quatre hésitent ainsi, trois avec « tradition ou changement », et les quatre hésitent sur le sens (un soutien aux familles, lu « solidarité »). Tous retiennent la clé ; la règle posée d'avance est tenue. Le mot « reçoit », que le rapport n° 18 demandait de surveiller, n'est relevé par aucun lecteur.

### 2. Les notes de T42 (rapport n° 18, B.6)

- « Suite » : « le II, même règle, rédaction retouchée » devient « le II, inchangé », mot pour mot celui du texte adopté n° 365. Ajouté : la commission mixte paritaire a resserré la fin de la phrase (« dans d'autres situations déterminées par décret ») ; les deux cas de la fiche n'en sont pas touchés.
- « Lignes » : « voté tel quel […] identique » devient « voté sans sous-amendement » ; le I est identique ; le II garde la règle, avec d'autres mots, cités.
- « Lignes », en plus (B.6, « Détail ») : les articles L. 3312-4 et L. 3325-1 sont ceux que le rapport n° 3468 cite pour l'intéressement et la participation ; pour l'abondement, il dit un « régime comparable », sans article.
- Les notes n'entrent pas dans l'empreinte : T42 garde `735e73f6`, T41 `c8fbf0d2`. Rien ne repasse la lecture à l'aveugle.
- Notes d'entrée, sur les deux fiches : « Fidélité (rapport n° 18) », « Entrée » (à la place de « Attente »), « Place ».

### 3. L'entrée

- **T41 au jour 21**, à la place de T08 ; **T42 au jour 23**, à la place de T30. Chacune prend la position de la fiche sortie dans `source/lot-source.json`.
- **Rien d'autre ne bouge.** Dans `lot-test.json`, les 26 autres textes sont identiques octet pour octet, empreinte comprise, et l'ordre des places est le même. Comparaison : `contenu-21/comparer.py` (scratchpad), contre la copie d'avant, `contenu-21/avant/`.
- **T08 et T30 sortent**, jamais ouvertes, comme T04 ce matin : `source/retirees/T08-7438.json` et `source/retirees/T30-8308.json`. Chacune garde sa fiche, avec une note « Sortie du lot » : remplacée par T41 ou T42 ; motif, sa note « Retrait (décidé) » et D-081, point 1.
- **`source/en-attente/`** ne garde plus T41 ni T42 : elles vivent dans `source/lot-source.json`. Restent 7260, T15, T38 et T39.
- **La table** : `planifier.py` trouve un ordre à l'essai 1 (59 cases) ; seules les cases des jours 21 et 23 changent. `table.md`, `fiches.md` et `controles.md` sont refaits par les outils.
- La commission spéciale de T30 ne sert plus aucun texte : elle sort de `lot-test.json` (C15) et reste dans la source.
- Outil : `contenu-21/entrer.py` (scratchpad), passé d'abord sur une copie (`contenu-21/essai/`), puis sur le lot. Les deux résultats sont identiques.

### 4. Les confirmations (18 clés)

Une ligne par clé, avec le contrôle qui la demande et la vérification qui la fonde :
- `C16:T41:c8fbf0d2:raisons[2].depute.elision` : C16 relève un nom en Y. « De Yannick Monnet » est juste, puisque le y se prononce comme une consonne. C'est le même constat que celui déjà confirmé pour T25 ; l'orateur est confirmé par les rapports de fidélité n° 17 et 18.
- `C16:T42:735e73f6:raisons[2].depute.elision` : même constat, même orateur, mêmes rapports.
- `C24:lot:-:tension:T:0` : C24 relève 0 texte « tradition ou changement » (borne basse 2 pour 25 textes du jour). Il est confirmé par D-081, point 1 : le lot de lancement n'en a aucun, après les lectures propres à l'aveugle (`lot-propre/`, `annotation-4/`). Cette clé est à retirer dès qu'un vrai texte de cette tension entre (D-081, point 4).
- **Retirée** : `C16:T30:cd213e86:raisons[3].depute.elision`, sans objet puisque T30 est sortie (le serveur la relevait en note « confirmation sans objet »).
- `C24:lot:-:tension:L:1` reste demandée : il n'y a toujours qu'un texte « décision locale ou décision nationale ».

### 5. Contrôles

- `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --lancement --comptes`, avec le premier jour au 21 puis au 22 décembre : **OK** (28 textes). Avec `--organes` : **OK**. `npm run -s controle` : **OK**. `construire.py` : 28 textes, **0 bloquant**.
- Notes de `construire.py`, non bloquantes :
  - sur la table entière, C24 donne SR à 9 cases (attendu 5 à 8) et T à 4 (attendu 5 à 8). Les cases prévues après le jour 28 sont donc à revoir à l'allongement (D-081, points 3 à 5) ;
  - C22 sur le lot écrit : Horizons & Indépendants reste à 5 raisons (bornes 6,8 à 13,6), comme avant l'entrée ; le serveur, qui juge un lot de lancement sur ce qui reste possible, ne bloque pas.
- **Orateurs** (D-073, point 8) : Yannick Monnet et Sylvie Bonnet sont à 3 raisons, le plafond. Plus aucune raison d'eux au lot. Personne ne parle deux jours de suite.
- **Dossier** (D-073, point 6) : T41 et T42 viennent du même dossier, soit 2 textes, le plafond ; T19, du même dossier, est retirée.

### 6. Ce qui reste

- **Jour 26 : vide.** D-081, point 3 : la question au porteur se pose au plus tard le 3 janvier.
- **Mise en service** : ce lot part dans une version suivante, avec un nouvel « allez-y » du porteur (D-082, point 1). La branche d'installation n'est pas touchée.
- **Le sort de T41 et de T42 est à relire avant le jour 21** (le 10 ou le 11 janvier) : promulgation, saisine du Conseil constitutionnel. Au 22 décembre, la page du dossier ne montre ni l'une ni l'autre. Aucun gardien n'est nommé : à confier.

## 23 décembre 2026 — vingt-deuxième agent Contenu : jour 26, aucun texte « décision locale » de sens 0 dans le stock

*Même méthode, mêmes outils. Données du 20 décembre (votes jusqu'au 18 décembre), dans le scratchpad (`contenu-dl-*`, `contenu-travail/`). Scripts neufs à part, dans `contenu-22-scripts/` : `resume.py` (résumé d'un lot), `candidats.py` (votes du stock hors lot, hors attente, hors retraits, hors dossiers des essais et dossiers exclus, hors dossiers pleins ; « VU » si le numéro est déjà cité ici ou dans `verifications/a-traiter.md`), `carte.py` (stock par dossier), `expo.py` (exposé et dispositif des amendements, lien partiel), `motscles.py` (mots d'un thème dans le passage du débat), `locnat.py`, `pinno.py` et `emer.py` (marques d'argument de chaque pôle, côté « pour » et côté « contre », pour « décision locale ou nationale », « précaution ou innovation », « égalité ou mérite »). Sorties dans `contenu-22/`. Tâche donnée par l'orchestrateur : faire avancer T38 et T39, puis écrire les textes du 16 janvier (jour 26) et des jours suivants. `FORMAT.md`, les outils du dépôt et le lot ne sont pas touchés. Aucun commit par Contenu.*

### 1. Ce que le jour 26 demande

- **Tension** : D-081 point 3 et le rapport de Game design (point 4 a) : « Remplir d'abord l'autre sens de « solidarité ou responsabilité », puis L. » L'autre sens est rempli par T41 et T42 (3 sens 0 pour 2 sens 1). Reste L, et dans le sens qui manque : L n'a qu'un texte, T34, de sens 1. **Il faut donc un texte « décision locale ou décision nationale » de sens 0** : voter pour sert la décision locale.
- **Forme** : toutes les formes passent C21 au jour 26 (fenêtre 1-28 avec T39 et T38 : amendements 8 adoptés pour 11 rejetés, titres en « Supprimer » 6 pour 8, articles 2 pour 2, texte entier 1 pour 0), sauf une résolution adoptée (2 pour 1 : une troisième ferait 3 sur 4). Rejets de la fenêtre : 14 (C20 : 10 à 18).
- **Commission** (C25, fenêtre 1-28) : affaires sociales à 6, donc fermée (le septième texte de D-074 point 3 ne vaut que si le plafond bloque une grande tension, et L n'en est pas une) ; lois à 5 avec T39 ; finances 4 ; affaires économiques 3 ; les autres moins.
- **Orateurs** (D-073 point 8) : aucun de T36 (jour 25) ni de T39 (jour 27) ; ni Yannick Monnet, ni Sylvie Bonnet, ni Constance de Pélichy (3 raisons chacun).
- **Groupes** (C22) : après T39 et T38, Horizons & Indépendants a 6 raisons sur 120, les autres de 10 à 13 (La France insoumise 13). Une raison Horizons est la plus utile ; le serveur ne bloque pas (lot de lancement jugé sur ce qui reste possible).

### 2. Ce qui a été lu, et pourquoi rien ne passe

Le stock compte 583 votes hors lot (`contenu-22/cand-tout.txt`), dont 484 jamais cités ici (`contenu-22/nonvu-dossiers.txt`) : surtout les deux budgets de la sécurité sociale, le budget 2025, la fin de vie, les fraudes sociales et Mayotte, qui ne donnent pas de texte local. Crible du thème dans les débats (`motscles.py`), puis des marques d'argument par côté (`locnat.py`, `contenu-22/locnat.txt` : 30 votes, presque tous déjà cités ici). Lus en entier dans cette passe :

- **4825** (Jeux de 2030, amendement n° 212 de Denis Fégné après l'article 12, rejeté 31 contre 69 le 17 décembre 2025 ; concertation régulière obligatoire entre le comité d'organisation, l'État et les collectivités sur les sites, les ouvrages et les contributions). Le meilleur candidat de sens 0 : le « pour » parle bien de décision locale (Denis Fégné : éviter « toute marginalisation des collectivités territoriales dans la conduite de projets qui les concernent » ; Benjamin Lucas-Lundy : « mieux associer les habitants et les collectivités aux décisions »). **Écarté** : personne au « contre » ne défend la décision nationale (C13 : une attendue par côté). Olga Givernet dit que la concertation existe déjà, Sandrine Le Feur parle de l'empreinte carbone, Géraldine Bannier de la conduite du débat. Même défaut que 8421 et 6574.
- **926** (débits de boissons en zone rurale, amendement n° 14 de Gérard Leseul, mars 2025) : transfert d'une licence hors de la commune ; débat technique, tension illisible.
- **4700** (statut de la Polynésie française, article 43, amendement n° 1, décembre 2025) : les deux côtés invoquent une décision locale (les communes, ou le Pays) ; le « pour » parle aussi d'indépendance. Écarté.
- **4955** (logement des agents publics, suppression de l'article 4, janvier 2026 : déroger au plan local d'urbanisme) : la dérogation est donnée aux maires ; le « pour » parle d'environnement, le « contre » de souplesse locale. Pas L.
- **10364 et 10366** (communes nouvelles, articles 1er et 3, adoptés le 7 décembre 2026) : hors du stock (orateurs rangés sous d'autres scrutins) ; lus quand même : décision locale contre décision locale (communes, intercommunalités, départements), pas L.
- **6579 et 6610** (montagne, après l'article 1er et article 6) : trop peu d'orateurs pour quatre groupes ; le dossier n'a plus qu'une place.
- **8313 à 8403** (protection des enfants, juillet 2026) : peines et procédure, « sécurité ou liberté ».
- **3036** (statut de l'élu local, article 24) : déclaration des cadeaux, transparence, pas L. **2959 à 3017**, même texte : indemnités et garanties des élus.
- **5227** (patrimoine immobilier de l'État) : organisation interne de l'État, pas L.
- **6529** (propulsion vélique, suppression de l'article 2) : exonération de cotisations, pas L ni P.
- **10022, 10043, 10062** (rapports locatifs, deuxième lecture) : encadrement des loyers, « État ou privé », comme 10055 et 10027 déjà écartés.
- Déjà réglés ailleurs et non relus : 10401, 8609, 6574, 1695, 8421, 6075, 5428, 4724, 4948 ; la Corse autonome (dossier d'un essai) ; Paris, Lyon et Marseille et le mode de scrutin municipal (essais) ; 2669 (Mayotte : D-053 point 2).

**Constat** : avec les règles actuelles, le stock du 18 décembre ne contient aucun texte propre « décision locale » de sens 0. Le défaut est toujours le même : quand un vote donne du pouvoir aux élus locaux, le camp d'en face répond sur la méthode ou le coût, presque jamais au nom de la décision nationale. Les votes nouveaux n'arrivent pas avant le 5 janvier (l'Assemblée ne siège pas).

### 3. Les voies possibles (aucune n'est prise)

Elles relèvent de l'équipe (Game design, Cohérence) ou du porteur, pas de Contenu seul :
- **a. « égalité ou mérite » ou « précaution ou innovation » au jour 26.** Chacune a deux textes du jour, un par sens : une troisième reste sous la borne haute de C24, sans clé. Mais Game design (point 4 a) écrit que les jours 21, 23 et 26 vont à « ces deux tensions » (solidarité ou responsabilité, puis L) : c'est un écart à son ordre, que D-081 point 3 reprend. Pistes non lues : un amendement rejeté du budget 2027 en « égalité ou mérite » (ce serait le quatrième texte de cette loi, permis par l'arbitrage à ratifier de D-074 point 5 ; amendements rejetés seulement, D-073 points 5 et 7) ; en « précaution ou innovation », aucun candidat propre (déjà relevé par le dix-neuvième agent).
- **b. « solidarité ou responsabilité » de sens 1 au jour 26.** Elle porterait SR à 6 (clé C24) et il faudrait le septième texte des affaires sociales. Son critère (« le plafond de six bloque une grande tension ») ne tient pas bien : l'ordre de Game design ne demande plus SR au jour 26. Non recommandé.
- **c. L de sens 1.** L aurait deux textes, tous deux de sens 1 : c'est ce qu'E9 veut éviter et ce que D-081 point 3 place en premier. Non recommandé.
- **d. Laisser le jour 26 vide.** D-081 point 3 : si aucun remplaçant n'est prêt le 3 janvier, la question va au porteur. La question en cours (`docs/etape-6/sortie/textes-apres-jour-26.md`) n'est pas tranchée ; rien ici ne suppose sa réponse.
- Tant que le jour 26 est vide, **T39 et T38 ne peuvent pas entrer** (C3 : les rangs se suivent). Elles sont prêtes, toutes vérifications faites (fidélité n° 14 ; lectures à l'aveugle des textes et des raisons ; relevé ; recoupement libre).

### 4. T38 et T39 : rien à faire de plus avant l'entrée

- Inchangées. À l'entrée (T39 au jour 27, T38 au jour 28, le jour 26 posé) : la commission des affaires étrangères (`PO59047`) à ajouter à la table des commissions de la source ; les clés que l'outil donnera alors (empreintes à prendre à l'entrée, elles dépendent du rang) : C18 sur le titre de T39 ; C18 sur le titre et la ligne 0 de T38 ; `C24:lot:-:tension:SO:6` ; `C24:lot:-:tension:EP:6` ; C27 pour T39 (vote du 27 juin 2025 : un peu plus de 18 mois et demi au 17 janvier ; deux votes de plus de 18 mois au lot, sous le cinquième).
- Essai d'entrée déjà fait par le dix-neuvième agent avec des fiches-ébauches (`contenu-19/essai/B-avec`) : OK. À refaire avec la vraie fiche du jour 26, quand elle existera.

### 5. Contrôles

- Lot inchangé. `node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --premier-jour 2026-12-21` (puis `2026-12-22`) `--lancement --comptes --confirmations … --organes …` : **OK** (`contenu-22/base-2026-12-21.txt`, `base-2026-12-22.txt`).
- `npm run -s controle` dans `jeu/` : **OK**, code de sortie 0, avant et après l'écriture de ce journal, lu dans `contenu-22/npm-controle.txt` et `contenu-22/npm-controle-apres.txt`.
- Aucun fichier du dépôt changé, sauf ce journal et `verifications/a-traiter.md`. Aucun dossier de vérification neuf : aucun texte n'a été écrit.

## 23 décembre 2026 — vingt-deuxième agent Contenu, second tour : jour 26, la piste « égalité ou mérite » et les deux replis

*Brief de l'orchestrateur, d'après le rapport de Game design (`docs/etape-6/rapports/jour-26-game-design.md`, lu en entier) : voie a, « égalité ou mérite », si la piste passe les contrôles ; en même temps, un tri court pour le repli (« précaution ou innovation », n'importe quel sens ; puis « solidarité ou responsabilité » dans le sens qui lui manque, hors des affaires sociales) ; ne plus chercher « décision locale » de sens 0 pour le jour 26. Mêmes données, mêmes outils. Passages lus dans le scratchpad : `contenu-22/em/`, `contenu-22/p/`, `contenu-22/sr/`. Scripts neufs, hors des dossiers de données : `contenu-22-scripts/essai_avance.py`.*

### 1. Le sens qui manque à « égalité ou mérite »

- Textes du jour : un de chaque sens (T17 sens 0, T05 sens 1). L'outil (C23, textes du jour seuls) accepte donc les deux sens.
- Avec le texte d'entrée T01 (sens 0), le joueur voit 2 textes de sens 0 pour 1 de sens 1. **Le sens qui manque (E9) est le sens 1** : voter pour sert le mérite.

### 2. Ce qui a été lu, et pourquoi rien ne passe

**« Égalité ou mérite » : 28 votes examinés, aucun propre.**
- Budget 2027 (troisième texte au lot, un quatrième permis par D-074 point 5, à ratifier) : 34 amendements rejetés au stock. Le budget est tombé ensuite (première partie rejetée le 4 novembre 2026, scrutin 9759) : seuls les amendements rejetés qui auraient **ajouté** une mesure restent lisibles (D-073 points 5 et 7).
  - Sens 1 : le seul amendement d'ajout dont le « pour » sert le mérite est 8750, déjà T05.
  - 4 amendements de suppression (8874, 8891, 8815, 8885) : écartés d'office (l'article est tombé avec le budget).
  - 2 hors tension (9115, 9119).
  - 12 lus en sens 0 (8730, 8825, 8754, 8823, 8839, 8802, 8767, 8822, 8831, 9134, 9162, 9148) : le « contre » n'a pas de raison « mérite » propre (attractivité, rendement de l'impôt, technique, ou droit : D-073 point 4). Le meilleur, 8730, aurait une raison « confiscatoire » recevable au calibrage de T17, mais l'autre raison du « contre » est de droit ; et le sens 0 porterait le joueur à 3 pour 1.
- Budget 2025 : 3 votes (318, 284, 117), hors tension (décision locale, innovation, ou confus).
- Hors budget, crible du vocabulaire du mérite : 2 votes du sport professionnel (7819, 7858 : pouvoirs des ligues, accès libre aux images ; « État ou privé » au mieux) ; le dossier des bourses (DLR5L17N54229, affaires culturelles), 5 votes lus (7387, 7388, 7392, 7394, 7395) : aide ciblée contre aide universelle (« solidarité ou responsabilité » flou) avec un seul groupe au « pour », coût et financement, ou nationalité (D-053 point 2). Aucun « mérite ».
- **Constat** : le stock du 18 décembre n'a aucun texte propre « égalité ou mérite », ni dans le sens qui manque, ni dans l'autre.

**Repli 1, « précaution ou innovation » : 14 votes lus, aucun propre.**
- Jeux de 2030 (un texte au lot ; un second permis) : 7 votes (4821, 4828, 4843, 4844, 4767, 4777, 4858) : participation du public, dérogations d'urbanisme ou d'affichage, sécurité privée, logement. Seul 4828 frôle la précaution, et faiblement.
- Hydrocarbures outre-mer (affaires économiques, juin 2026) : 5 votes (7381 à 7385). **Dossier exclu de toute façon** (`contenu-9/derive/exclus.txt`, déjà noté au jour 20) : lu avant de le voir ; la lecture est gardée pour mémoire. L'article premier est tombé ensuite (7386) : la suppression rejetée (7381) et l'amendement adopté (7383) sont écartés (point 7). 7382 et 7384 n'ont aucune raison au débat (« Défavorable » seulement). 7385 se lit « indépendance » (importations, crises) ; le « contre » répond sur la rentabilité ou sur la décision locale, pas sur la précaution.
- Coupes rases (le dossier de T13 ; un second texte permis) : 2 votes à au moins deux groupes de chaque côté (10327, 10335) : le « contre » répond que l'amendement est satisfait ou que le texte couvre déjà le cas (raison pratique). Les autres votes du dossier n'ont qu'un groupe au « pour ».
- Programmation de l'énergie (juin 2025) : non lue en entier. Texte entier rejeté le 24 juin 2025 (2653) : seuls des amendements d'ajout rejetés resteraient ; votes de 19 mois (clé C27) et tension floue (« indépendance », « État ou privé »).

**Repli 2, « solidarité ou responsabilité » de sens 1 hors des affaires sociales : aucun.**
- Textes du jour : 3 de sens 0, 2 de sens 1 (sens 1 qui manque).
- Crible du thème dans tout l'index depuis juillet 2025, hors affaires sociales, au moins deux groupes de chaque côté : 73 votes (`contenu-22/sr/hors-as.txt`). Ils tombent tous sur une règle : dossier plein (relance du logement, 32 votes : T09 et T34) ; projet de loi contre les fraudes (affaires sociales, votes sans lien de dossier) ; texte retiré ensuite (10170, 10171, 10172 : point 7) ; bourses (ci-dessus) ; déjà écartés (4948, 4955, 7408) ; hors tension ou de sens 0 (5245, dossier de T12 ; 5265, indemnisation, sens 0 au mieux ; 7005, 7007, 7008, 7009 et 7012, avantage fiscal pour le logement ancien : critères de travaux et de performance énergétique).

### 3. Où cela laisse le jour 26

- **Selon l'ordre de Game design, on arrive à d** : la question au porteur, au plus tard le 3 janvier, sans nommer de tension (règle 16 ; D-081 point 3). Le point du 30 décembre prépare cette question (rapport de Game design, point 4).
- **Un geste possible tout de suite, à arbitrer par l'équipe : avancer d'un rang les deux textes prêts.** T39 au jour 26, T38 au jour 27 ; le jour 28 devient la case à pourvoir.
  - Gain : deux jours de textes de plus avant le trou (le dernier texte servi serait celui du 17 janvier avec P = 21, au lieu du 15) ; T39 et T38 peuvent entrer au lot dès l'accord, donc partir dans la prochaine version.
  - Coût : la lettre de D-081 point 3 (« Le jour 26 est à pourvoir ») et celle de D-082 point 1 (« les textes neufs des jours 21, 23 et 26 ») changent de numéro de jour. À dire dans une entrée de l'équipe, avec Cohérence.
  - Le voisinage reste propre : jour 25 « indépendance ou ouverture », jour 26 « État ou privé », jour 27 « indépendance ou ouverture » ; aucun orateur commun entre deux jours qui se suivent ; aucun député au-delà de 3 raisons.
  - **Essai sur copie** (`contenu-22/essai-avance/`, rien dans le dépôt) : `planifier.py` trouve un ordre à l'essai 1 (59 cases, les deux cases que T39 et T38 remplissent retirées de la copie, commission `PO59047` ajoutée) ; `construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22` : 30 textes, **0 bloquant** ; serveur `--lancement --comptes`, P = 21 et P = 22, avec et sans `--organes` : **OK** avec les six clés attendues, et pas une de plus : C18 sur le titre de T39, C18 sur le titre et la ligne 0 de T38, `C24:lot:-:tension:SO:6`, `C24:lot:-:tension:EP:6`, C27 pour T39 (servi le 16 janvier avec P = 21 ; 2 votes de plus de 18 mois sur 30 textes, plafond 6). Les empreintes des clés sont à reprendre de l'outil à l'entrée réelle.
  - Le jour 28 demanderait alors une tension autre que « indépendance ou ouverture » (T38 au jour 27).

### 4. La règle de priorité de Game design pour les cases suivantes

Appliquée aux comptes des textes du jour avec T39 et T38 au lot (27 textes du jour) :
- **Sens qui manque à une tension déjà déséquilibrée** (écart de plus d'un, mesure de C23) :
  - « indépendance ou ouverture » : 4 de sens 0, 2 de sens 1 → il manque le sens 1. Le stock n'en a pas de propre (déjà relevé au jour 24).
  - « État ou privé » : T39 la porte à 2 de sens 0 pour 4 de sens 1 → il manque le sens 0. Deux cases de la table l'attendent (jours 52 et 54), aucune n'est écrite, et le candidat de l'une (7880) se lit « indépendance ou ouverture ». **À noter pour Game design** : la règle exclut de « créer un déséquilibre de sens » ; l'entrée de T39 en crée un, au jour 26 comme au jour 27. L'outil l'accepte (le lot de lancement est jugé sur ce qui reste possible dans la fenêtre de 56 jours), mais l'équilibre suppose un texte de sens 0 avant le jour 56, et « État ou privé » est déjà à 6 (clé C24).
- **Puis la tension la plus en retard sur sa cible** : « décision locale ou décision nationale » (1 texte), puis « égalité ou mérite » et « précaution ou innovation » (2 chacune). Les trois sont à stock vide à ce jour (parties 2 ci-dessus et tour précédent).
- **Conséquence** : pour la case suivante (jour 26, ou jour 28 si les textes prêts avancent), aucune tension n'a de texte propre dans le stock du 18 décembre. Les votes nouveaux n'arrivent pas avant le 5 janvier ; la question du 3 janvier tient.

### 5. Contrôles

- Lot inchangé. `npm run -s controle` dans `jeu/` : **OK**, code de sortie 0, avant et après l'écriture de ce journal (`contenu-22/npm-controle-t2-avant.txt`, `contenu-22/npm-controle-t2-apres.txt`).
- Aucun fichier du dépôt changé, sauf ce journal et `verifications/a-traiter.md`. Aucun dossier de vérification neuf : aucun texte n'a été écrit, il n'y a donc ni fidélité ni lecture à l'aveugle à lancer.

## 23 décembre 2026 — vingt-troisième agent Contenu : D-097 point 3 appliqué, T39 au jour 26 et T38 au jour 27

*Brief de l'orchestrateur : calculer par script, pour chaque tension, le plus grand écart de sens dans les deux rangements, sur chaque fenêtre de 56 jours (condition relue par Game design le 23 décembre, `verifications/d097-game-design-relue.md`) ; éclaircir le doute de Game design sur la ligne 3 du calcul à la main (`verifications/d097-application-contenu.md`) ; si aucun plus grand écart ne grandit, appliquer D-097 point 3. Scripts neufs, hors des dossiers de données : `contenu-23-d097-scripts/` (`fenetres.py`, `entrer.py`, `cles.py`, `demarrer.sh`) ; sorties dans `contenu-23-d097/` (scratchpad). Aucun commit par Contenu.*

### 1. Les fenêtres, par script (`fenetres.py` ; sortie `contenu-23-d097/fenetres.txt` et `fenetres.json`)

- **Deux rangements.** Actuel (D-081 point 3) : jour 26 = case à pourvoir, T39 au jour 27, T38 au jour 28. Avancé (D-097 point 3) : T39 au jour 26, T38 au jour 27, jour 28 = case à pourvoir. Jours 1 à 25 : le lot.
- **Fenêtres.** Celle qui finit au jour k couvre les jours max(1, k − 55) à k : depuis le premier jour du lot tant que k < 56, puis 56 jours. k va de 1 à 110 : au-delà de 83, aucune fenêtre ne touche les jours 26 à 28 ; à 110, la dernière qui touche un jour connu de la table.
- **Écart** : |sens 0 − sens 1|, textes du jour seuls (mesure de C23) ; chaque compte refait avec les trois textes d'entrée en plus (ce que tout joueur a vu).
- **Trois comptes.** M1, les textes seuls (le lot, T39, T38 ; tout le reste vide). M2, plus les cases prévues de la table (jours 29 à 55 : des cibles, aucune n'est un texte). M3, plus la cible que la table donne à la case à pourvoir, mise au jour 26 dans le rangement actuel.
- **Résultat : dans les six comptes, pour les huit tensions, le plus grand écart est le même dans les deux rangements.** Seules changent des fenêtres de bord (jours 1-26, 1-27, 27-82, 28-83) :
  - « État ou privé » (T39) : 2 et 2 sur la table (M2), atteint sur 34 fenêtres, puis 36 (s'ajoutent 1-26 et 27-82) ; 3 et 3 sur les textes seuls (M1), sur les fenêtres complètes qui finissent aux jours 58 à 61, où les jours encore vides ne comptent pour rien.
  - « indépendance ou ouverture » (T38) : 3 et 3 (M1 et M2), atteint sur 6 fenêtres de la table, puis 4 (sortent 1-27 et 28-83) ; 4 et 4 avec l'entrée (T03).
  - M3 seulement : la cible de la case à pourvoir (« égalité ou mérite ») change quatre fenêtres de bord ; plus grand écart inchangé (1, ou 2 avec l'entrée).
- **Sensibilité** : la case à pourvoir prend n'importe quelle tension permise des deux côtés (ni « État ou privé » ni « indépendance ou ouverture »), de l'un ou l'autre sens, au jour 26 ou au jour 28 : aucun plus grand écart ne grandit (M1 et M2).
- **Si la case 28 reçoit le sens 0 d'« État ou privé »** (première priorité de D-097 point 1) : plus grand écart de la tension 2 (M1 : 2 au lieu de 3 ; M2 : 2, ce texte prenant la case prévue de ce sens du jour 41) ; sur le lot des jours 1 à 28, 3 contre 4.
- Le calcul à la main du 23 décembre est confirmé, chiffre pour chiffre, sur la table (M2).

### 2. Le doute de Game design (« deux textes du sens manquant entre les jours 28 et 55 »)

- **Ce ne sont pas des textes : ce sont deux cases prévues de la table**, « État ou privé », sens 0 : jour 41 (« remplacement O », à remplacer, aucun candidat) et jour 52 (candidat 7880, à lire, que le vingt-deuxième agent lit plutôt « indépendance ou ouverture »). Aucune n'est écrite. Aucune fiche de ce sens au lot, en attente (restent 7260 et T15) ni parmi les retirées. « Aucun texte de ce sens n'est en stock » est juste ; la ligne 3 du calcul à la main comptait des cases sans le dire.
- **Sur les textes seuls**, la fenêtre des jours 27 à 82 passe de 0–1 à 0–0 : l'écart rétrécit.
- **Si ces deux cases devenaient des textes** : sur les jours 1 à 55, 4 contre 4 (égalité) ; sur le lot écrit des jours 1 à 27, toujours 2 contre 4. La fenêtre 27-82 passerait de 2–1 à 2–0, sans que le plus grand écart de la tension dépasse 2.
- **Donc l'écart de 2 contre 4 est réel sur le lot écrit**, et la condition 1 de Game design (aucun nouveau texte du sens 1 de cette tension tant qu'il dure) s'applique telle quelle.

### 3. L'entrée

- **`contenu-22-scripts/essai_avance.py` sur le dépôt**, sortie à part (`contenu-23-d097/depot-sortie/`) : il écrit avec une indentation de 2 et copie deux fichiers, il ne peut donc pas écrire sur le dépôt lui-même.
- **`entrer.py`** vérifie que cette sortie ne diffère du dépôt que par T39 et T38 ajoutées (rangs 26 et 27 ; fiches identiques, rang à part, à celles en attente), la commission des affaires étrangères (`PO59047`) et les deux cases retirées (« remplacement M » et « remplacement R »). Il écrit la source et les cases prévues au format du dépôt (indentation 1), avec les notes d'entrée : « Attente » devient « Entrée », « Place » est mise à jour (comme le vingt et unième agent). Puis il retire les deux fiches de `source/en-attente/` (restent 7260 et T15). Les notes n'entrent pas dans l'empreinte.
- **Répété d'abord sur une copie** (`contenu-23-d097/repetition/`) : même source, mêmes cases, même table, même lot que sur le dépôt.
- **`planifier.py`** : ordre trouvé à l'essai 1, 59 cases ; table identique à celle de l'essai du 23 décembre (`contenu-22/essai-avance/table.json`). `table_md.py` refait `table.md`.
- **`construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22`** : 30 textes, **0 bloquant**.
- **Rien d'autre ne bouge.** Dans `lot-test.json`, les 28 textes déjà au lot sont identiques, empreinte comprise, dans le même ordre ; T39 (`f3e0ec43`) et T38 (`b1d8d94c`) s'ajoutent ; la liste des commissions gagne la seule commission des affaires étrangères. Le lot est identique à celui de l'essai du 23 décembre.
- **Voisinage** : jour 25 « indépendance ou ouverture », jour 26 « État ou privé », jour 27 « indépendance ou ouverture » ; aucune tension deux jours de suite, aucun orateur deux jours de suite (vérifié par script sur tout le lot).
- **Calendrier** : T39 s'ouvre le 15 janvier 2027 à 18h avec P = 21, le 16 avec P = 22 ; T38 le 16, ou le 17. Le dernier jour de jeu servi est le 17 janvier (P = 21) ou le 18 (P = 22).

### 4. Les confirmations (6 clés neuves, 24 en tout)

Empreintes prises de l'outil à l'entrée : sans elles, le serveur relève 6 constats bloquants, exactement ces six, les mêmes au 21 et au 22.
- `C18:T39:f3e0ec43:titre` : « Mayotte » au titre, un département français ; D-053 point 2 : aucune nationalité n'est visée (note « Titre »).
- `C27:T39:f3e0ec43:vote.date` : vote du 27 juin 2025, servi le 16 janvier 2027 (P = 21) ou le 17 (P = 22), donc plus de 18 mois ; D-074 point 2 : 2 votes de plus de 18 mois sur 30 textes (T28, T39), plafond 6.
- `C18:T38:b1d8d94c:titre` et `C18:T38:b1d8d94c:lignes[0]` : « Géorgie » et « géorgien » ; D-053 point 2 : la résolution vise un gouvernement, pas une nationalité (note « Titre »).
- `C24:lot:-:tension:SO:6` et `C24:lot:-:tension:EP:6` : sixième texte de chacune de ces deux grandes tensions, avant n = 41 (b1 ; D-074 point 5, concentration sur quatre tensions, arbitrage de l'équipe à ratifier).

### 5. Contrôles

- **Serveur** (`node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --lancement --comptes`), premier jour au 22 puis au 21 décembre, avec et sans `--organes` : **OK**, 30 textes, aucune clé à confirmer ni sans objet (`contenu-23-d097/serveur-*.txt`).
- **Vrai démarrage du serveur** (`src/serveur/principal.ts`, `demarrer.sh`) sur une base PostgreSQL jetable et neuve (`jeu/src/base/LISEZMOI.md`), `PREMIER_JOUR` au 22 puis au 21 décembre : migrations, rôles, « textes importes » (30 textes et 27 jours de calendrier : du 23 décembre au 18 janvier, puis du 22 décembre au 17 janvier), « pret » (`contenu-23-d097/demarrage-2026-12-2x.log`). Bases effacées ; la base jetable, trouvée arrêtée, est arrêtée.
- **`npm run -s controle`** dans `jeu/` : **code 0**, avant le geste, après le geste, et après l'écriture de ce journal (`contenu-23-d097/npm-controle-avant.txt`, `npm-controle-apres.txt`, `npm-controle-journal.txt`).
- Notes non bloquantes de `construire.py` : C23 sur le lot écrit, « État ou privé » 2 sens 0 pour 4 sens 1 et « indépendance ou ouverture » 4 pour 2 (lot de lancement jugé sur ce qui reste possible) ; C22, Horizons & Indépendants à 6 raisons (bornes 7,3 à 14,5) ; C24 sur la table entière, SR à 9 et T à 4, déjà notés.

### 6. Ce qui reste

- **Jour 28 : case à pourvoir** (D-097 point 3), d'une autre tension que « indépendance ou ouverture ». Première priorité (D-097 point 1) : le sens 0 d'« État ou privé ». Aucun texte propre en stock ; votes nouveaux à partir du 5 janvier ; question au porteur au plus tard le 3 janvier, sans nommer de tension.
- **Échéance pour ce sens** : sur les textes seuls, si aucun texte de sens 0 d'« État ou privé » n'entre avant le jour 58, les fenêtres complètes qui finissent aux jours 58 à 61 seraient à 1 contre 4, dans les deux rangements. À dire à Game design pour la condition 2 (la question au porteur tant qu'une case libre reste dans la fenêtre).
- **À chaque case pourvue** : refaire ce calcul par script (`fenetres.py`, à adapter aux textes qui bougent).
- **Mise en service** : dans une version suivante, avec un nouvel « allez-y » écrit du porteur (D-097 point 3 ; D-082 point 1). La branche d'installation n'est pas touchée.
- **Dépassés, non touchés** : dans `verifications/a-traiter.md`, « T39 et T38 attendent le jour 26 » et « À arbitrer par l'équipe, tout de suite : avancer T39… » ; dans les fiches, les notes « Choix » et « Âge » (et « Tension (seconde lecture) » pour T39), écrites avant l'avance, que la note « Place » signale.

## 23 décembre 2026 — Contenu (fiche des loyers pour la vidéo) : dossier `DLR5L17N53069` exclu du jeu

*Brief de l'orchestrateur : inscrire le dossier sur la liste des textes exclus du jeu tant que la vidéo circule (condition 6 de `docs/etape-6/rapports/video-clivant-juridique.md`), à l'endroit prévu par la chaîne.*

- **Inscrit** dans `outils/stock.py`, liste `EXCLUS_DOSSIERS` (« dossiers écartés par la règle de l'équipe ») : c'est la seule liste d'exclusions du dépôt. Tout stock refait avec cet outil l'écarte.
- **Ce que l'inscription ne couvre pas** : les listes de travail hors du dépôt (`contenu-9/derive/exclus.txt`, `contenu-12/exclus.txt`, `dos_exclus` de `contenu-22-scripts/candidats.py`) ne sont pas touchées. Qui reprend ces scripts ajoute le dossier à la main.
- **Le dossier** : encadrement des loyers (proposition de loi n° 2039), 40 scrutins dans les données du 20 décembre (10022 à 10062, deuxième lecture). Ceux qu'on a lus étaient déjà écartés pour d'autres raisons (lignes « 10055 » et « 10022, 10043, 10062 » plus haut). Il est « État ou privé », sens 0 : c'est le sens prioritaire de la case du jour 28 (D-097 point 1), et il reste exclu pour cette case tant que la vidéo circule.
- **Levée** : seulement sur décision écrite de l'orchestrateur, quand la vidéo ne circule plus ; retirer alors la ligne de `EXCLUS_DOSSIERS` et le noter ici.

## 25 décembre 2026 — vingt-quatrième agent Contenu : T43 écrite pour le jour 28 ; jours 29 et suivants bloqués sans l'arbitrage de D-074 point 5

*Brief de l'orchestrateur : établir l'état, préparer les textes jusqu'au 20 janvier au moins (puis, consigne ajoutée en cours de route, jusqu'au 15 février), sur les seules règles en vigueur, sans s'appuyer sur un choix non ratifié par le porteur ; ne pas vérifier soi-même. Données du 20 décembre (votes jusqu'au 18 décembre), mêmes outils. Sorties et essais dans le scratchpad (`contenu-24/`). Aucun commit par Contenu.*

### 1. L'état

- Lot : 30 textes, 3 d'entrée et 27 du jour (rangs 1 à 27), identique sur `main` et sur `mise-en-ligne`. Premier jour : 22 décembre. Le rang 27 s'ouvre le 17 janvier à 18h ; son jour de jeu (calendrier du serveur, P + k) est le 18 janvier. Le chiffre « jusqu'au 16 janvier » d'`echeances.md` date d'avant D-097 point 3.
- En attente : 7260 (écartée : même mesure que T25) et T15 (tension retirée par D-081) ; aucune ne peut entrer.

### 2. Ce que la consigne laisse ouvert

- C24 sans l'arbitrage de D-074 point 5 : borne haute 5 de 28 à 32 textes du jour, 6 de 33 à 40, 7 dès 41. Les quatre grandes tensions sont à 5 (S, SR) et 6 (SO, EP, clés posées au titre de D-074 point 5). Jusqu'à 32 textes du jour, un texte neuf ne peut donc porter que P, EM ou L (T est retirée, D-081). Au-delà, la répartition ordinaire demande encore environ un texte sur huit par tension : P, EM et L restent le goulot.
- Sens voulus (textes du jour, puis avec l'entrée) : P 1-1 (entrée P1) → P0 ; EM 1-1 (entrée EM0) → EM1 ; L 0-1 → L0.
- La première priorité de D-097 point 1 (le sens 0 d'EP, le sens 1 de SO) demanderait une septième occurrence, donc une clé C24 au titre de D-074 point 5 : exclue par la consigne.
- C26 : votes antérieurs au 22 décembre ; aucun vote neuf ne peut entrer.

### 3. T43 (scrutin 6605), écrite pour le jour 28

- Fiche : `source/en-attente/T43-6605.json` (notes « Choix », « Objet », « Lignes », « Suite », « Raisons », « Âge », « Attente »).
- Essai sur copie (`contenu-24/essai/`) : `construire.py` avec le premier jour au 22 puis au 21 décembre, 31 textes, 0 bloquant ; C24 sur le lot écrit : seules les quatre clés déjà posées ; serveur `--lancement --comptes --confirmations --organes`, P = 22 et P = 21 : OK, aucune clé neuve. `npm run -s controle` dans `jeu/` : OK, code 0 (dépôt inchangé hors cette fiche et la vague 15).
- Vague 15 (`verifications/vague-15/`) : `annotation/` (paquet A, paquet B, clé), `releve/` (feuille, clé), `recoupement/liste.md`, `fidelite/a-verifier.md` et `fiches-en-attente.md`, faits par `paquets.py` sur un lot réduit à T43.
- Bloquant avant l'entrée : la décision du Conseil constitutionnel du 14 août 2026 n'a pas été lue (point 7 de `a-verifier.md`).
- Voisinage : même dossier et même séance que T33 (jour 22) ; deux textes du dossier, le plafond (D-073 point 6). T32, du même dossier, avait été retirée parce qu'elle recoupait un essai : le recoupement de T43 est demandé.

### 4. Lus et écartés dans cette passe

- 8614 (débat de procédure, aucune raison de fond) ; 13 (budget 2025 : pas de raison « mérite » au « contre ») ; 10121, 4245 (hors des trois tensions ouvertes) ; 852 et le dossier des substances perfluoroalkylées (dossier d'un essai ; au « contre », un seul groupe) ; 10272 (même dossier que T02, même mesure).
- Crible des thèmes « précaution ou innovation » sur l'index entier : presque rien hors des dossiers exclus, des essais ou des dossiers pleins.

### 5. Ce qui reste

- Jour 29 et suivants : aucun texte. Sans l'arbitrage de D-074 point 5 (ou une autre règle levée), le lot ne peut pas aller au-delà du jour 28.
- À l'entrée de T43 : retirer la case « jour 28 » de `source/cases-prevues.json`, refaire `planifier.py`, `table_md.py`, `construire.py`, les contrôles du serveur et le démarrage ; prendre aucune clé neuve (essai : aucune).
- Pistes non lues, pour le jour 29 (une tension qui n'est pas celle du jour 28) : scrutins 2971, 2984 et 3008 (même proposition de loi, juillet 2025 ; vote de plus de 18 mois au jour servi : clé C27 au titre de D-080, sous le plafond). Jamais citées par les passes précédentes ; tension à établir.
- Lecture de la consigne : D-102 point 1 dit que les arbitrages d'équipe encore « à ratifier », D-074 point 5 et D-097 compris, « sont lus de la même façon » (décidés par délégation). La consigne de l'orchestrateur les écartait ; si l'orchestrateur lit D-102 point 1 comme applicable, le blocage du point 2 tombe et la passe suivante peut écrire les jours 29 et suivants avec les clés C24 de D-074 point 5.

## 25 décembre 2026 — vingt-quatrième agent Contenu, suite : retour de la vague 15 ; T43 corrigée, relecture à l'aveugle de reprise avant l'entrée

- **Retours de la vague 15** : annotation sans écart (5 éléments, `vague-15/annotation/comparaison.txt`) ; relevé sans écart (`vague-15/releve/comparaison.txt`) ; recoupement libre (`recoupement/resultat-14-2026-12-25.md`) ; fidélité « à corriger », 4 écarts de rédaction, point 7 établi (`vague-15/fidelite/verif-fidelite-vague-15.md`).
- **Doutes de l'annotation, jugés (A.7 point 10)** : aucun écart, donc rien à remplacer. Doute de côté de B sur r1 (« Cette règle ») : levé par l'écart 1. Doutes de valeur de B sur r3 et r4 (pôle 1 ou « aucun ») : gardés ; les deux lues pôle 1 ; si une seule passait à « aucun », le côté « contre » garderait une attendue (C13). Doute de A (P retenu ; T, S, L envisagées) : aucune lecture concurrente n'est retenue ; la ligne 2 réécrite ne touche pas le sens.
- **Les quatre écarts de la fidélité, appliqués** à `source/en-attente/T43-6605.json` : ligne 2 (« ne suffirait plus à rompre ») ; r1 (« La règle actuelle », « constructions isolées ») ; r2 (« autoriserait ») ; note « Suite » (commission mixte paritaire, texte définitif, décision du Conseil constitutionnel « Conforme », loi promulguée). Notes « Lignes », « Raisons » et « Attente » mises à jour. La proposition facultative pour r2 n'est pas retenue.
- **Relecture à l'aveugle de reprise** : la ligne 2, r1 et r2 ont changé de mots ; la pratique des reprises (sections des reprises 1 et 2, vague 7) les fait relire. Paquets dans `vague-15/annotation-reprise/` (texte seul ; r1 et r2 seulement ; clé à part), faits par `paquets.py` sur un lot réduit à T43 corrigée, puis réduits aux deux raisons. **T43 n'entre pas avant ce résultat.**
- Essai sur copie (`contenu-24/essai2/`) avec T43 corrigée au jour 28 : 31 textes, 0 bloquant. `npm run -s controle` : OK.

## 25 décembre 2026 — vingt-quatrième agent Contenu, suite : T44 écrite pour le jour 29 (vague 16) ; arrêt sur le temps donné

- **Règles de cette passe** (consigne de l'orchestrateur) : D-102 point 1 s'applique ; D-074 point 5 et D-097 valent décision par délégation ; les clés de C24 sont permises. T43 compte au jour 28 pour l'enchaînement, sans entrer au lot.
- **T44 (scrutin 5227)**, `source/en-attente/T44-5227.json` : première priorité de D-097 point 1 (le sens qui manque à une tension déséquilibrée). Septième occurrence de sa tension : clé `C24:lot:-:tension:EP:7` (D-074 point 5). Clé `C17:T44:05230f05:raisons[2].texte` (le mot « État » de r3 désigne le propriétaire) ; l'empreinte est celle de l'essai au rang 29, à reprendre si le rang change. Une raison pratique de chaque côté (C13).
- **Essai sur copie** (`contenu-24/essai3/`, T43 au jour 28 et T44 au jour 29) : le lot écrit passe (`construire.py` sans bloquant sur le lot écrit ; serveur `--lancement --comptes --organes`, P = 22 et P = 21 : OK avec les deux clés dans une copie de `confirmations.json`). **Sur la table entière, C21 bloque** dans trois fenêtres à venir (« Supprimer » et la ligne fixe des suppressions : trop de rejets face aux cases prévues) : `planifier.py` est à refaire à l'entrée, ou une case prévue d'amendement de suppression adopté est à avancer.
- **Vague 16** (`verifications/vague-16/`) : annotation (paquets A et B, clé à part), relevé, recoupement, fidélité (`a-verifier.md`, huit points, et la fiche lisible). Point bloquant pour l'entrée : le sort de l'article premier dans le texte final (point 7).
- **Pistes lues et écartées pour la suite** : 7880 (le débat se lit « indépendance ou ouverture », dans le sens déjà majoritaire) ; 9202 (tension incertaine entre plusieurs lectures) ; dans la loi de programmation militaire, les amendements lus servent l'indépendance ou la sécurité contre la liberté, pas les sens qui manquent. Pistes non lues : le projet de loi sur les fraudes sociales et fiscales (février et mars 2026) pour « solidarité ou responsabilité » ; le projet de loi sur la protection des enfants (juillet 2026) pour « sécurité ou liberté » ; un second texte du dossier de T44 (5228).
- Jour 30 et suivants : rien d'écrit, faute de temps.

## 25 décembre 2026 — vingt-cinquième agent Contenu : T43 entrée au jour 28 ; le blocage C21 de la table entière levé par la planification

*Brief de l'orchestrateur : écrire les jours 30 et suivants (D-102 point 1 : D-074 point 5 et D-097 valent décision par délégation ; clés de C24 permises), T43 au jour 28 et T44 au jour 29 pour l'enchaînement ; puis, en cours de route, entrer T43 après sa relecture à l'aveugle de reprise (0 écart) et régler le blocage C21 signalé sur la table entière. Scripts : `contenu-25-scripts/` (`etat.py`, `essai.py`, `chaine.sh`, `entrer43.py`) ; sorties : `contenu-25/` (scratchpad).*

### 1. L'entrée de T43

- **Relecture à l'aveugle de reprise** (`verifications/vague-15/annotation-reprise/`) : 3 éléments, 0 écart. Le premier annotateur B avait lu la partie « comparaison » des briefs : ses réponses sont mises à part (`reponses-b-non-aveugle.json`, `doutes-b-non-aveugle.md`) et un annotateur neuf a refait le travail (`reponses-b.json`). Doutes jugés (A.7 point 10) : A retient la tension de la clé, deux autres lectures envisagées et écartées par lui ; B hésite une seconde sur la règle visée par r1, réponse maintenue, conforme. Rien à remplacer.
- **Répétée d'abord sur une copie** (`contenu-25/e43/`, `essai.py`) : T43 au rang 28, case « remplacement N » retirée (la table la plaçait au jour 28, comme l'essai du vingt-quatrième agent).
- **Sur le dépôt** (`entrer43.py`) : T43 ajoutée à `source/lot-source.json` au rang 28 ; notes « Attente » remplacée par « Entrée », « Place » ajoutée ; la case « remplacement N » sort de `source/cases-prevues.json` (27 cases) ; la fiche sort de `source/en-attente/` (restent 7260, T15, T44).
- **`planifier.py`** : ordre trouvé à l'essai 3, 59 cases ; **`table_md.py`** ; **`construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22`** : 31 textes, **0 bloquant**. Lot et table identiques, octet pour octet, à ceux de la répétition.
- **Rien d'autre ne bouge** : les 30 textes déjà au lot sont identiques, empreinte comprise ; T43 s'ajoute (`124a350f`) ; groupes et commissions inchangés.
- **Clés** : aucune neuve (24 en tout).
- **Serveur** (`node outils/controle-textes.ts textes/a-ne-pas-ouvrir/lot-test.json --lancement --comptes --premier-jour P --confirmations … --organes …`), P = 22 puis 21 décembre : **OK**, 31 textes.
- **Vrai démarrage** (`contenu-23-d097-scripts/demarrer.sh`, base PostgreSQL jetable démarrée puis arrêtée dans le même geste) : « textes importes », « pret » ; 31 textes et 28 jours au calendrier, du 23 décembre au 19 janvier (P = 22), du 22 décembre au 18 janvier (P = 21) (`contenu-25/demarrage-43-*.log`).
- **`npm run -s controle`** dans `jeu/` : **code 0** (`contenu-25/npm-controle-43.txt`).

### 2. Le blocage C21 sur la table entière, avec T44 au jour 29

- **Cause** : l'essai du vingt-quatrième agent (`contenu-24/essai3/`) mettait T44 dans une table faite avant elle, sans relancer `planifier.py`. Les cases prévues gardaient leur ordre ancien, d'où les fenêtres à trop de suppressions rejetées.
- **Essai** (`contenu-25/e4344/`) : T43 au jour 28, T44 au jour 29, cases « remplacement N » et « remplacement W » retirées (celles que la table plaçait aux jours 28 et 29), **`planifier.py` relancé** : ordre trouvé à l'essai 1, 59 cases ; `construire.py` : 32 textes, **0 bloquant**, sur le lot écrit comme sur la table entière.
- **Donc** : aucune case à changer. À l'entrée de T44, retirer la case « remplacement W » et relancer `planifier.py` avant `construire.py`.
- **Ce qui pèse sur la suite (C21)** : dans les fenêtres qui suivent, les suppressions rejetées sont déjà nombreuses (fenêtre 2-29 : 16 titres « Supprimer », 6 adoptés ; 14 lignes fixes de suppression, 5 adoptées, à la borne). Un texte neuf ne doit pas être une suppression rejetée tant que des suppressions adoptées du début ne sortent pas des fenêtres ; une suppression adoptée aide.

## 25 décembre 2026 — vingt-cinquième agent Contenu, suite : retour de la vague 16 ; T44 corrigée, relecture à l'aveugle de reprise avant l'entrée

- **Retours de la vague 16** : annotation, 1 écart sur 5 éléments (r1, valeur lue 0 au lieu de « aucun », `vague-16/annotation/comparaison.txt`) ; relevé, 0 écart (`vague-16/releve/comparaison.txt`) ; recoupement libre (`recoupement/resultat-15-2026-12-25.md`) ; fidélité « à corriger », 4 écarts, 2 doutes, point 7 établi (rangée sous `vague-16/fidelite/verif-fidelite-vague-16.md`).
- **L'écart de r1, jugé (A.7 point 10 : raison mal lue, réécrite ou remplacée dans le même débat, puis relue)** :
  - lue au pôle 0, l'ancienne r1 donnait deux attendues au côté « pour » et aucune inattendue : C13 cassait ;
  - l'annotateur B hésitait lui-même entre 0 et « aucun » : une réécriture du même argument (« le service existant suffit ») garderait ce risque ;
  - **r1 est remplacée** par une raison de coût du même orateur, même groupe, même séance (discussion générale, paragraphe 4003500) : pratique, « aucun ». Le paquet B range lui-même le coût parmi les raisons pratiques ;
  - seuls trois orateurs du côté « pour » parlent dans ce débat ; l'un porte déjà r2, l'autre est d'un des groupes les plus servis (C22).
- **Les autres doutes de l'annotation** : A hésite entre la tension de la clé (retenue) et « tradition ou changement » ; aucune lecture concurrente retenue. B : r3 lue pôle 1 avec un léger doute (doute A de la fidélité tranché par l'annotation) ; r4 lue « aucun » avec un doute vers le pôle 1. Gardés ; la reprise relit les quatre raisons.
- **Les quatre écarts de la fidélité, appliqués** à `source/en-attente/T44-5227.json` (par `corriger.py` sur une copie, `contenu-25/t44/`) : ligne 2 réécrite selon la formule du vérificateur (le bail et la vente permise, 90 signes) ; note « Raisons » (départ de l'orateur de r4 et sa date ; nouvelle r1 ; doutes) ; note « Suite » (faits établis à la place de « NON VÉRIFIÉ ») ; note « Lignes ». Doute B de la fidélité (r2) : laissé, comme le vérificateur le propose.
- **Voisinage (point 8 de la fidélité)** : deux suppressions rejetées de suite aux jours 28 et 29. Recommandation, pas une condition d'entrée ; le plan des jours suivants l'évite (aucune suppression rejetée au jour 30).
- **Essai sur copie** (T43 au lot, T44 au jour 29, case « remplacement W » retirée, `planifier.py` relancé) : 32 textes, 0 bloquant, sur le lot écrit comme sur la table entière. Serveur, P = 22 et 21 : OK avec deux clés neuves, `C17:T44:2aed841d:raisons[2].texte` et `C24:lot:-:tension:EP:7` (empreinte au rang 29 ; à poser à l'entrée, pas avant).
- **Relecture à l'aveugle de reprise** : paquets dans `vague-16/annotation-reprise/` (texte seul ; les quatre raisons, la ligne 2 pesant sur leur lecture ; clé à part), faits par `paquets.py` sur un lot réduit à T44 corrigée. Briefs dans le scratchpad, chacun dans son fichier, sans rien d'autre (`contenu-brief-vague-16-reprise-A.md`, `-B.md`), exemples de forme sans valeur ; comparaison et lecture à part (`contenu-vague-16-reprise-comparaison.md`). **T44 n'entre pas avant ce résultat.**

## 25 décembre 2026 — vingt-cinquième agent Contenu, suite : T44 entrée au jour 29

- **Relecture à l'aveugle de reprise** (`verifications/vague-16/annotation-reprise/`) : 5 éléments (le texte, les quatre raisons), 0 écart.
- **Doutes jugés (A.7 point 10)** :
  - A hésite entre la tension de la clé (retenue) et « tradition ou changement », avec le même sens. C'est la seconde lecture qui hésite ainsi (vague 16, A), et les deux retiennent la clé : aucune lecture concurrente retenue.
  - B : r3 lue pôle 1 pour la seconde fois, avec un doute vers « aucun » ; c'est le point faible connu de la fiche (doute A de la fidélité). Raison de repli notée dans « Raisons ». r4 lue « aucun », doute vers 0. r2 lue 0, doute léger. r1, nouvelle : sans doute. Rien à remplacer.
- **L'entrée** (`entrer44.py`) : T44 au rang 29 dans `source/lot-source.json`, notes « Entrée » et « Place » ; case « remplacement W » retirée (26 cases prévues) ; fiche retirée de `source/en-attente/` (restent 7260 et T15) ; deux clés neuves dans `confirmations.json` : `C17:T44:2aed841d:raisons[2].texte`, `C24:lot:-:tension:EP:7` (26 en tout). La clé `C24:lot:-:tension:EP:6` devient « sans objet » (une note, pas un bloquant) ; elle est gardée : elle redeviendrait juste si T44 sortait.
- **`planifier.py`** relancé (ordre trouvé à l'essai 1, 59 cases), `table_md.py`, `construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22` : 32 textes, **0 bloquant**, sur le lot écrit comme sur la table entière. Lot et table identiques à l'essai (`contenu-25/t44/`). Les 31 textes déjà au lot sont inchangés, empreinte comprise.
- **Serveur**, P = 22 puis 21 : **OK**, 32 textes. **Vrai démarrage** (base jetable démarrée puis arrêtée dans le même geste) : « textes importes », « pret » ; 29 jours au calendrier, du 23 décembre au 20 janvier (P = 22), du 22 décembre au 19 janvier (P = 21). **`npm run -s controle`** : **code 0** (`contenu-25/npm-controle-44.txt`).

## 25 décembre 2026 — vingt-cinquième agent Contenu, suite : T45 écrite pour le jour 30 ; vague 17 prête

- **T45** (scrutin 7536, amendement rejeté, nouvelle lecture du texte sur l'aide à mourir, article 4 : le critère de souffrance) : « sécurité ou liberté », sens 0. Fiche dans `source/en-attente/T45-7536.json` (rang 0, empreinte vide, comme les fiches en attente). **Non entrée** : elle attend la vague 17.
- **Pourquoi elle** (D-097 point 1, D-102 point 1) : la tension était à 2 sens 0 pour 3 sens 1 sur les jours 1 à 29 ; le sens le plus en manque (SO, sens 1) n'a aucun texte propre dans ce que j'ai relu cette nuit. Pas la tension de la veille (EP au jour 29). Forme (C21) : amendement rejeté, titre « Réserver », sans la ligne fixe des suppressions, après deux suppressions rejetées aux jours 28 et 29. Commission des affaires sociales : cinquième texte de la fenêtre 3-30 (C25 : 6 au plus). Quatre groupes, aucun orateur de la veille ni à trois raisons (D-073 point 8).
- **Dossier (D-073 point 6)** : aucun texte au lot depuis la sortie de T08 (22 décembre). **La réserve 7894** (le texte entier, même dossier) gardait la condition « seulement si le texte du jour 5 tombe » : elle est périmée. Si T45 entre, 7894 serait le second texte du dossier (permis), mais elle contient la mesure de T45 (le recoupement n° 12 l'avait dit pour T08) : à juger avant toute promotion de la réserve. Le brief 4 de la vague 17 le demande.
- **Le sort (D-073 point 7)** : le texte adopté n° 332 (lecture définitive, scrutin 8280) garde le 4° avec ses deux cas ; l'open data donne le Conseil constitutionnel « Conforme » (décision n° 910 de 2026) et la promulgation le 18 août 2026. Décision non lue (site refusé). À confirmer par la fidélité (point 7, bloquant).
- **Essai sur copie** (`contenu-25/e45/`) : T45 au rang 30, case « remplacement AD » retirée (S, sens 0, rejet, à remplacer), `planifier.py` relancé (ordre trouvé à l'essai 1, 59 cases) : 33 textes, **0 bloquant**, sur le lot écrit comme sur la table entière. Serveur, P = 22 puis 21 : **OK** avec **une clé neuve**, `C24:lot:-:tension:S:6` (D-074 point 5 ; à poser à l'entrée, pas avant). Aucune clé C17 ni C27.
- **À l'entrée** : retirer la case « remplacement AD », relancer `planifier.py`, `table_md.py`, `construire.py` ; poser la clé ; le jour 31 de la table devient alors un texte « solidarité ou responsabilité », sens 1, adopté, en forme de suppression (une suppression adoptée aide C21).
- **Vague 17** (`verifications/vague-17/`) : annotation (paquets A et B, clé à part), relevé, recoupement (une ligne, le jour 30), fidélité (`a-verifier.md`, huit points ; `fiches-en-attente.md`). Briefs dans le scratchpad : `contenu-briefs-vague-17.md` (relevé, recoupement, fidélité), `contenu-brief-vague-17-A.md` et `-B.md` (chacun seul dans son fichier), `contenu-vague-17-comparaison.md` (commandes et lecture, pour l'orchestrateur seulement).
- **Doute à éprouver** : r2 peut se lire « aucun » (une observation médicale) ; le côté « pour » garderait une attendue, mais compterait une inattendue que l'autre côté n'a pas (C13) : réécrire alors, ou remplacer dans le même débat (A.7 point 10).
- **Pistes relues cette nuit, écartées** : la nouvelle lecture du même texte, d'autres amendements (un côté sans second orateur, ou des orateurs à leur plafond) ; un texte de la protection de l'enfance (suppression rejetée de fait, sens contraire au manque) ; la formation des élus locaux (amendements quasi identiques, vote de plus de 18 mois) ; la loi contre les fraudes (suppressions rejetées, discussions communes) ; la sécurité sociale 2026 (dossier déjà deux fois au lot) ; la programmation militaire (retouches du rapport annexé). Le marqueur « VU » de `candidats.py` ne voit pas les plages écrites « 6136 à 6151 » : relire ETAT avant toute piste.
- **Jour 31 et suivants** : rien d'écrit.

## 26 décembre 2026 — vingt-sixième agent Contenu : la vague 17 traitée ; T45 corrigée, relecture de reprise prête

- **Résultats de la vague 17** (T45, jour 30), rangés sous `verifications/vague-17/` :
  - annotation : 5 éléments, 0 écart. Doutes : A retient la tension de la clé, hésite avec « précaution ou innovation » puis « tradition ou changement » ; B lit r4 au pôle 1 avec une hésitation légère vers « aucun », r2 au pôle 0 en notant qu'elle frôle la liberté. Aucune lecture concurrente retenue (A.7 point 10) ;
  - relevé : 1 élément, 0 écart ;
  - recoupement : résultat n° 16 (`verifications/recoupement/resultat-16-2026-12-25.md`), libre par les trois voies, deux points à trancher (ci-dessous) ;
  - fidélité : « à corriger », 4 écarts mineurs, point 7 établi (`vague-17/fidelite/verif-fidelite-vague-17.md`).
- **Recoupement, point 1 (la réserve 7894 contient la mesure du jour 30) : la réserve est retirée de la table.**
  - Elle était déjà tombée : D-081 point 1 dit que la réserve 1, du même dossier que T08, « tombe avec lui ». Sa tension est aussi celle que le lot de lancement n'a plus (D-081 point 1).
  - Elle contient la mesure de T45 : servies toutes deux, le lot poserait deux fois la même question. Une réserve qui ne peut pas servir à côté d'un jour n'est pas une réserve (précédent : la réserve 2 et T38, 22 décembre, dix-huitième agent).
  - Fait : `source/cases-prevues.json` sans réserve ; `planifier.py` (ordre trouvé à l'essai 1, 58 cases), `table_md.py`, `construire.py` : 32 textes, 0 bloquant. `lot-test.json` et `fiches.md` identiques, octet pour octet ; aucun jour ne bouge. La table n'a plus de réserve ; le lot de lancement n'en avait pas (C4 le permet : « reserve:0 »).
- **Recoupement, point 2 (trois lignes dans un dossier) : le lot a la même règle, et elle est tenue.**
  - Règle du lot : D-073 point 6, deux textes au plus par dossier dans tout le lot (entrée, jour, réserve), quatre pour une loi de budget (D-074 point 5). C'est le plafond du second essai.
  - Compte : T08 (7438, l'ancien jour 5) est sortie le 22 décembre (`source/retirees/`) ; une fiche retirée n'est pas au lot. Le dossier n'a donc que T45, une ligne. Avec la réserve, il en aurait eu deux.
  - Le recoupement n'avait pas accès au lot : il a compté l'ancien jour 5. Aucune règle neuve n'est nécessaire.
- **Les quatre écarts de la fidélité, appliqués** à `source/en-attente/T45-7536.json` (par `corriger.py` sur une copie, `contenu-26/t45/`) :
  - écart 1 : r4 réécrite selon la formule du vérificateur (107 signes, même orateur, même extrait) : le droit de refuser un traitement existe déjà dans la loi ; r4 ne redit plus r3 ;
  - écart 2 : ligne 2 complétée, « selon qui les refuse » (90 signes, la borne) ;
  - écart 3 : note « Raisons », départ de l'orateur de r4 (30 novembre 2026) et sa règle (groupe du jour de la séance) ;
  - écart 4 : note « Lignes », d'où vient le sens retenu (dispositif, exposé, débat ; l'amendement n'a pas été défendu à l'oral).
  - Non retenus : le titre plus sec (point 1 : gain faible) ; la ligne 1 avec la phase avancée (point 2 : une omission contre une autre). Notes neuves : « Fidélité (vague 17) », « Annotation (vague 17) », « Relevé (vague 17) », « Recoupement » ; « Suite » et « Attente » complétées.
- **Voisinage (point 8 de la fidélité)** : trois « Texte rejeté. » d'amendements aux jours 28 à 30. Recommandation suivie : le jour 31 sera une adoption ou un autre objet. C21 l'impose déjà (formes permises au jour 31 : ni amendement rejeté, ni résolution adoptée).
- **Essai sur copie** (`contenu-26/e45/`, fiche corrigée, T45 au rang 30, case « remplacement AD » retirée) : 33 textes, 0 bloquant. Serveur, P = 22 puis 21 : seule la clé `C24:lot:-:tension:S:6` est à poser, à l'entrée. Aucune clé C17 ni C27.
- **Relecture à l'aveugle de reprise** : paquets dans `vague-17/annotation-reprise/` (texte seul ; les quatre raisons, la ligne 2 pesant sur leur lecture ; clé à part), faits par `sous_lot.py` et `paquets.py` sur la fiche corrigée. Briefs dans le scratchpad, chacun seul dans son fichier (`contenu-brief-vague-17-reprise-A.md`, `-B.md`) ; comparaison et lecture à part (`contenu-vague-17-reprise-comparaison.md`). **T45 n'entre pas avant ce résultat.**

## 26 décembre 2026 — vingt-sixième agent Contenu, suite : pistes du jour 31 ; aucune fiche écrite

- **Ce que le jour 31 demande** (D-097 point 1, D-074 point 5 par D-102 point 1 ; comptes des jours 1 à 30 avec T45) :
  - d'abord le sens qui manque à une tension déséquilibrée de plus d'un texte : « indépendance ou ouverture », sens 1 (4 sens 0 pour 2 sens 1) ;
  - sinon la tension la plus en retard sur sa cible : L (un seul texte, de sens 1) ; il lui faut le sens 0, un sens 1 créerait un déséquilibre ; puis « égalité ou mérite », sens 1 ;
  - pas « sécurité ou liberté » (jour 30) ;
  - forme : ni amendement rejeté, ni résolution adoptée (C21, et recommandation de voisinage de la fidélité de la vague 17) ;
  - orateurs : aucun de T45, aucun à trois raisons.
- **Méthode neuve** : crible sur l'index entier et les débats, pas sur le stock filtré (`contenu-26-scripts/crible26.py` du scratchpad). Il ne garde que les formes permises au jour 31. Pour un article ou un texte entier, il compte aussi les orateurs des scrutins précédents de la même séance sur le même texte. Il demande deux groupes par côté avec des orateurs de fond. Sorties : `contenu-26/crible-SO.txt`, `crible-L.txt`, `crible-EM.txt`. Puis lecture des votes, des groupes et des orateurs.
- **« Indépendance ou ouverture », sens 1 : rien ne passe.**
  - 10384 (ratification, texte adopté, décembre 2026) : un seul groupe vote contre, un autre s'abstient ; quatre groupes impossibles (C14).
  - 841, 2634, 4801, 6284, 3057 (approbations d'accords) : votes presque unanimes (C14).
  - 823, 825, 827 (adaptation au droit de l'Union, articles) : un seul groupe d'orateurs contre (C14).
  - 961 à 988 (résolution européenne, mars 2025) : plus de 18 mois au service ; le débat se lit en sécurité ou en solidarité, pas en ouverture ; amendements non lus.
  - 5308 à 5313 (résolution européenne sur un accord commercial, février 2026) et 686 à 691 (résolution sur un autre accord commercial) : la résolution s'oppose à l'accord, donc sens 0. L'amendement adopté 5312 n'a pas été lu : seule piste restante de cette famille.
  - 5301 à 5307 (résolution sur un pays) et 8696 (convention d'extradition avec un pays, article adopté, octobre 2026) : visent un pays (prudence, D-053 point 2). 8696 se lit aussi en « sécurité ou liberté », la tension du jour 30.
  - 4242 et 6288 : déjà écartés (22 décembre, onzième agent).
- **L, sens 0 : rien ne passe** (le constat du 23 décembre, vingt-deuxième agent, tient).
  - Dossier DLR5L17N54608 (206 scrutins, la loi la plus « locale » de la session) : déjà deux textes au lot (jours 6 et 24), plein (D-073 point 6).
  - 4706 (statut d'une collectivité d'outre-mer, texte entier) : même dossier et même défaut que 4700, une décision locale contre une autre.
  - 3182 (report d'élections locales outre-mer, texte entier, octobre 2025) : « pour » sert la décision nationale ; ce serait L de sens 1, le sens qui ne manque pas. 6753 (corps électoral d'une collectivité, par la naissance) : prudence, D-053 point 2.
  - 5840 à 5844 (collectivités et inondations, mars 2026) : un seul groupe pour les amendements ; un seul groupe contre le texte (C14).
  - 10364, 10366 : déjà écartés (23 décembre). 3018 : dossier des essais (même relevé).
- **« Égalité ou mérite », sens 1 : rien de neuf.** Le crible depuis juillet 2025 ne donne, hors votes déjà cités ici, que les budgets et la sécurité sociale, dossiers pleins.
- **Pistes non lues, à prendre en premier** :
  - 5312 (amendement adopté, février 2026) : lire le dispositif et le débat, voir si « pour » sert l'ouverture ;
  - 10118 à 10168 (pharmacies des communes rurales, novembre 2026) : plutôt « État ou privé » ou « solidarité ou responsabilité » ; à lire si le jour 31 prend une autre tension.
  - La case de la table au jour 31 reste « solidarité ou responsabilité », sens 1, une suppression adoptée. Elle rétablirait l'égalité des sens de cette tension (3 contre 3), mais demanderait la clé `C24:lot:-:tension:SR:6` (D-074 point 5).
- **Rien d'écrit pour le jour 31** ; pas de vague 18.

## 26 décembre 2026 — vingt-septième agent Contenu : T45 entrée au jour 30

*Brief de l'orchestrateur : juger les doutes de la relecture à l'aveugle de reprise de T45 (A.7 point 10), puis entrer T45 au jour 30 selon `contenu-vague-17-reprise-comparaison.md` ; ensuite, les pistes du jour 31. Scripts : `contenu-27-scripts/` (`entrer45.py`) ; sorties : `contenu-27/` (scratchpad), sauvegarde des fichiers d'avant dans `contenu-27/sauvegarde/`.*

- **Relecture à l'aveugle de reprise** (`verifications/vague-17/annotation-reprise/`) : 5 éléments (le texte, les quatre raisons), **0 écart**.
- **Doutes jugés (A.7 point 10)** :
  - A retient la tension de la clé et le sens 0 ; envisage « précaution ou innovation » puis « tradition ou changement », écarte « solidarité ou responsabilité ». Seconde lecture qui hésite ainsi (vague 17, A) ; les deux retiennent la clé : aucune lecture concurrente retenue.
  - B : r4 lue pôle 1, doute vers « aucun » (« la loi laisse déjà » se lit comme un argument de cohérence du droit). Seconde lecture de r4 qui hésite ainsi (la première portait sur r4 avant la réécriture de la fidélité) : point faible connu, noté dans la fiche ; la variante du même extrait proposée par la fidélité de la vague 17 serait à éprouver si une lecture future la donnait « aucun ». r2 lue pôle 0, hésitation légère (la raison invoque ce que la personne « aurait voulu ») ; raison de repli déjà nommée (même paragraphe 4131369). r1, r3 et les quatre côtés sans hésitation. Rien à remplacer.
- **L'entrée** (`entrer45.py`) : T45 au rang 30 dans `source/lot-source.json` ; note « Attente » remplacée par « Annotation (reprise) », « Place » et « Entrée » ; case « remplacement AD » retirée (25 cases prévues) ; fiche retirée de `source/en-attente/` (restent 7260 et T15).
- **`planifier.py`** (ordre trouvé à l'essai 1, 58 cases), **`table_md.py`**, **`construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22`** : 33 textes, **0 bloquant**, 40 à confirmer (les mêmes familles qu'avant). `table.json`, `table.md` et `lot-test.json` identiques, octet pour octet, à l'essai du 26 décembre (`contenu-26/e45/`) ; `fiches.md` ne diffère que des notes de T45. Les 32 textes déjà au lot sont inchangés, empreinte comprise.
- **Clé** : le serveur, sans clé neuve, ne bloquait que sur `C24:lot:-:tension:S:6` (P = 22 et 21) ; elle est posée (27 clés). La clé `C24:lot:-:tension:EP:6` reste « sans objet » (une note).
- **Serveur** (`--lancement --comptes --confirmations --organes`), P = 22 puis 21 : **OK**, 33 textes. **Vrai démarrage** (base jetable démarrée puis arrêtée dans le même geste) : « textes importes », « pret » ; 33 textes, 30 jours au calendrier, du 23 décembre au 21 janvier (P = 22), du 22 décembre au 20 janvier (P = 21) (`contenu-27/demarrage-45-*.log`). **`npm run -s controle`** dans `jeu/` : **code 0** (`contenu-27/npm-controle-45.txt`).
- **Le jour 31 de la table** est désormais la case « solidarité ou responsabilité », sens 1, suppression adoptée.

## 26 décembre 2026 (suite) — vingt-septième agent Contenu : pistes du jour 31 ; aucune ne passe, aucune fiche écrite

*Mêmes règles que la passe précédente : C21, D-073 point 6, D-097 point 1 et D-074 point 5 (applicable par D-102 point 1), puis la recommandation de voisinage de la fidélité de la vague 17. Comptes des jours 1 à 30 avec T45 au lot : S 3-3, EM 1-1, SR 3-2, P 2-1, SO 4-2, EP 3-4, L 0-1. Orateurs interdits au jour 31 : ceux de T45 (jour 30) et ceux qui ont déjà trois raisons. Script : `contenu-27-scripts/crible27.py` (copie de `crible26.py`, avec T45 au lot ; `SUPPR=1` ne garde que les titres d'amendements de suppression) ; sorties : `contenu-27/` (scratchpad).*

- **5312 (« indépendance ou ouverture », sens 1) : écartée.**
  - L'amendement ajoute à la résolution un considérant sur la saisine de la Cour de justice de l'Union au sujet d'un autre accord : c'est une raison de droit (D-073 point 4).
  - Un seul député parle : le rapporteur, côté « pour ». Le gouvernement parle contre. Quatre groupes avec des orateurs de fond sont impossibles (C14).
  - Le considérant renforce le rejet de l'accord : sens 0, pas le sens qui manque.
  - C'était la dernière piste de cette famille (passe précédente) : « indépendance ou ouverture », sens 1, n'a plus de piste.
- **10118 à 10168 (pharmacies des communes rurales, un seul dossier) : écartées.**
  - Formes permises au jour 31 (ni amendement rejeté, ni résolution adoptée) : les amendements adoptés 10123, 10126, 10128, 10129, 10134, 10138, 10152, 10159 et 10160 ; les articles 10139, 10158 et 10161 ; le texte entier, 10168.
  - Votes presque unanimes, ou avec un seul groupe d'un côté (C14) : 10126, 10128, 10129, 10134, 10138, 10139, 10158, 10159, 10160, 10161 et 10168.
  - 10152 : sous-amendement adopté à un amendement rejeté juste après (10157). « Texte adopté. » tromperait le joueur (D-073 point 7).
  - 10123 (passage lu) : un seul orateur de fond côté « pour », la rapporteure ; côté « contre », un orateur de fond et une interjection (C14). Tension indécise, entre « État ou privé » et « précaution ou innovation ».
- **Le repli « solidarité ou responsabilité », sens 1, suppression adoptée : aucun candidat.**
  - Crible des amendements de suppression adoptés depuis juillet 2024, deux groupes de fond par côté (`contenu-27/crible-SR-suppr.txt`) : 22 votes.
  - Sans mesure à lire (articles liminaires ou articles de chiffres d'une loi de finances ou de financement) : 3399, 3400, 3401, 9808, 440, 3877, 179 et 180.
  - 4641 (passage lu) : supprimer l'article sert la solidarité. C'est le sens 0, qui créerait un déséquilibre (D-097 point 1).
  - Hors de la tension (passages lus) : 4517, une taxe qui vise un seul territoire ; 1673, un article sur l'école.
  - Déjà écartés par les passes précédentes, sans fait nouveau : 4488 et 4518 (techniques), 2983, 4857, 532 et 219.
  - 218 : un texte d'immigration, écarté par prudence (D-053 point 2), titre seul lu.
  - Non lus, tension douteuse, votes de plus de 24 mois : 99, 100, 134 (budget 2025), 178 (sécurité sociale 2025).
  - Crible large de la tension sur toutes les formes permises (`contenu-27/crible-SR.txt`, 354 votes). Lus à la marge :
    - 3570 : se lirait « local ou national », sens 0. Côté « contre », un seul groupe a un orateur de fond sur la mesure votée, une fois écarté l'orateur de T45. L'orateur « contre » d'un autre groupe et l'un des orateurs « pour » parlent d'un autre amendement de la même discussion commune (règle 8 d'A.7). Quatre groupes sont impossibles (C14), au jour 31 comme au jour 32.
    - 7039 (avec 7028) : tension indécise ; le débat porte sur la sécurité au travail et la rémunération.
    - 4642 (passage lu) : suspend la réforme que T28 propose d'abroger ; le lot poserait deux fois la même question.
    - 4696 et 4758 : textes entiers d'une loi de financement, à mesures multiples.
- **Jour 31 : rien d'écrit, pas de vague 18.**
  - Après cette passe, aucune des priorités de D-097 point 1 n'a de texte propre dans ce qui a été lu : « indépendance ou ouverture », sens 1 ; « local ou national », sens 0 ; « égalité ou mérite », sens 1 ; « solidarité ou responsabilité », sens 1.
  - La case de la table reste « solidarité ou responsabilité », sens 1, une suppression adoptée. La clé `C24:lot:-:tension:SR:6` n'est pas posée.
- **Jour 32 : non traité**, faute de temps. Seul 3570 a été vu ; il ne passe pas.
- **Ce qui reste à lire**, dans les mêmes dossiers non pleins :
  - les amendements adoptés sans « suppression » dans le titre, mais qui suppriment un alinéa ;
  - les articles rejetés.
  - Le crible ne les sépare pas : il faut lire les dispositifs (`amendement.py`).

## 26 décembre 2026 (suite 2) — vingt-huitième agent Contenu : les cases permises au jour 31 au-delà des priorités ; gisements relus ; aucune fiche écrite

*Brief de l'orchestrateur : dire ce que D-097 point 1 permet au jour 31 hors des quatre cases prioritaires (SO sens 1, L sens 0, EM sens 1, SR sens 1), et à quel prix ; puis lire, dans l'ordre, les articles rejetés, les amendements adoptés qui suppriment un alinéa sans « suppression » au titre, les votes 10118 à 10168, puis 99, 100, 134 et 178 ; garder le premier texte propre dans une case permise sans décision nouvelle. Scripts : `contenu-28-scripts/` (`crible28.py`, `entre.py`, `point.py`, `alineas.py`) ; sorties : `contenu-28/` (scratchpad).*

### 1. Les cases du jour 31

- **Comptes** (textes du jour 1 à 30, sens 0-sens 1) : S 3-3, EM 1-1, SR 3-2, P 2-1, SO 4-2, EP 3-4, L 0-1, T 0. Entrée : EM0, P1, SO0. C24 à n = 31 : bornes 2 et 5 (⌊31/8⌋ − 1, ⌈31/8⌉ + 1).
- **Exclues par D-097 point 1** : S (jour 30) ; SO0, SR0, P0, EP1, L1 (écart de 2, mesure de C23).
- **Permises, hors des quatre priorités** :
  - **P sens 1** : P passe à 2-2 (2-3 avec l'entrée). Aucune clé C24 (4 textes). Rang : après L et EM (P tient sa cible basse de 3). Prix : un jour de moins pour les grandes tensions.
  - **EP sens 0** : EP passe à 4-4. Clé `C24:lot:-:tension:EP:8` (D-074 point 5, par D-102 point 1). Prix : EP devient la tension la plus servie (8 sur 31 ; cible d'environ 10 sur 56 jours) ; EP aux jours 29 et 31 (permis : pas deux jours de suite). Condition 1 de Game design (D-097 point 3) tenue : c'est le sens minoritaire.
- **Permise à la lettre, avec une question** : **EM sens 0**. C23 (textes du jour seuls) passe à 2-1 ; avec l'entrée, le joueur voit 3-1. Le vingt-deuxième agent tenait le sens 1 pour celui qui manque (E9, entrée comprise). Non prise.
- **Demande une décision** : **T** (question ci-dessous). Non prise.
- **Questions de règle** (pour l'orchestrateur, Game design, Cohérence) :
  - Q1 : « créer un déséquilibre de sens » (D-097 point 1) se mesure-t-il sur les textes du jour seuls (C23) ou avec l'entrée ? Décide si EM sens 0 est permise.
  - Q2 : un texte T après le jour 28 : D-081 point 4 l'ouvre (lecture à l'aveugle du paquet des textes d'abord) ; D-081 point 1 ferme le « lot de lancement », que FORMAT partie 2 garde comme tel jusqu'à 56 textes du jour ; D-081 point 5 et D-097 point 4 laissent au porteur sept ou huit tensions (D-102 point 3). Faut-il une décision avant un T au jour 31 ?

### 2. Les gisements

- **Correction du crible** : `crible27.py` tronquait la clé de dossier à 60 signes ; les lois de financement de la sécurité sociale de 2025, 2026 et 2027 sans identifiant de dossier se confondaient. `crible28.py` garde la clé entière. Constat : le dossier de la sécurité sociale 2026 n'a qu'un texte au lot (T10).
- **Le crible surcompte les orateurs d'un article** : il ajoute ceux de tous les scrutins précédents de la séance sur le même texte, donc, pour une loi de financement, presque toute la séance. Un article qui passe le crible n'a pas pour autant quatre groupes sur sa mesure.
- **Articles rejetés** (16 au crible, toutes tensions, formes permises) :
  - 4525, 4627, 4639, 4664 (nouvelle lecture) et 3615 : la mesure de l'article n'a qu'un ou deux orateurs de fond (C14) ; 4664 porte des dotations d'opérateurs, sans tension lisible.
  - 102, 123, 346 : première partie de la loi de finances rejetée ensuite (scrutin 438), loi promulguée sur un autre texte : sort final illisible dans l'open data (D-073 point 7) ; plus de 24 mois.
  - 3927, 3932, 9890, 9892 : articles de crédits (états), aucune mesure à lire.
  - 673, 827, 5873, 8399 : déjà écartés, sans fait nouveau.
  - Textes rejetés : 2653 (déjà écarté), 3936 et 9895 (textes entiers à mesures multiples). Résolutions rejetées : 8609 et 8612 (déjà écartées).
- **Amendements adoptés qui suppriment du texte sans « suppression » au titre** (`alineas.py` sur 73 votes ; il retrouve parfois un homonyme d'un autre dossier, chaque cas relu à la main) : 14 trouvés.
  - 1621 et 5441 (même mesure, première et deuxième lecture) : tension S ou T, proche du jour 30 ; 5441 déjà écartée (C14).
  - 5572, 2024, 1985 : dossier de T45 et tension S (jour 30) ; 5572 vise l'article de T45.
  - 6125 : tension S (jour 30). Piste pour un jour qui n'est pas voisin d'un S : à lire.
  - 199 : loi de financement 2025, première lecture sans vote sur l'ensemble à l'Assemblée : sort final de l'article non vérifiable dans l'open data (D-073 point 7) ; plus de 24 mois.
  - 2425 : texte entier rejeté huit jours après (2653), D-073 point 7.
  - 1719, 8294, 8428, 3005, 3033, 998 : déjà écartés, sans fait nouveau.
- **10118 à 10168** : aucun vote d'une forme permise ne passe le crible (quatre groupes) ; les 38 autres sont des amendements rejetés, forme exclue au jour 31 (C21).
- **99, 100, 134** : amendements adoptés dans la première partie de la loi de finances 2025, rejetée ensuite (scrutin 438) : D-073 point 5. **178** : article liminaire (aucune mesure), loi de financement 2025 : écarté.
- **5476** (hors des gisements, case EP sens 0, devenue permise) : la meilleure piste connue. Seul obstacle : D-073 point 7. L'open data donne la deuxième lecture du Sénat « modifiée » (notice 108, `adoptionConforme` faux), puis la promulgation de la loi n° 2026-404, sans commission mixte paritaire ni autre lecture au dossier ; le texte des articles n'y est pas. Le sort de la mesure reste à lire dans le texte promulgué, que ni l'open data ni les sites permis ne donnent.

### 3. Où en est le jour 31

- **Aucune fiche, aucune vague 18.**
- Pistes, dans l'ordre :
  - 5476 en EP sens 0, si quelqu'un lit l'article final de la loi n° 2026-404 ;
  - P sens 1 et EP sens 0, cases permises jamais criblées pour elles-mêmes au jour 31 ;
  - les réponses à Q1 et Q2.
- Votes nouveaux : pas avant le 5 janvier.

## 26 décembre 2026 (suite 3) — vingt-neuvième agent Contenu : P sens 1 et EP sens 0 criblées au jour 31 ; 5476 bloquée par la seule lecture de la loi promulguée ; aucune fiche écrite

*Brief de l'orchestrateur : cribler P sens 1, puis EP sens 0, dans toutes les formes permises au jour 31 (C21) ; garder le premier texte qui passe toutes les règles, écrire sa fiche et préparer la vague 18 ; pour 5476, dire quel hôte il faudrait si le Journal officiel ou Légifrance est nécessaire. Scripts : `contenu-29-scripts/` (`crible28.py` recopié tel quel ; `pinno29.py`, copie de `contenu-22-scripts/pinno.py` qui lit le second champ des lignes du crible) ; sorties : `contenu-29/` (scratchpad). Pages téléchargées : `contenu-29/dl-an-51672/`.*

### 1. Le crible

- **Formes** : amendement adopté, article adopté ou rejeté, texte adopté ou rejeté, résolution rejetée (C21 et voisinage : ni amendement rejeté, ni résolution adoptée). Depuis le 18 juillet 2024, dossiers pleins, exclus et des essais écartés, orateurs de T45 et à trois raisons écartés, deux groupes de fond par côté. **361 votes** passent, les mêmes pour les deux tensions ; seul le tri change (mots du thème dans le passage du scrutin). Sorties : `crible-P.txt`, `crible-EP.txt`, `pinno-P.txt`.
- Le crible surcompte toujours les orateurs d'un article (point 2 de la passe précédente) : rien de ce qui suit n'a été pris sur sa seule foi.

### 2. P sens 1 (« pour » sert l'innovation) : aucun candidat

- **Marques par côté** (`pinno29.py`, innovation chez les « pour », précaution chez les « contre ») : 4 votes jamais cités ici.
  - 1319 (texte entier, commission mixte paritaire, avril 2025) : l'« expérimentation » du débat est celle d'un seuil de prix ; la tension se lit « État ou privé » ou « solidarité ou responsabilité », pas P. Vote de plus de 18 mois au service (C27).
  - 4963 (texte entier, première lecture) : loi à mesures multiples.
  - 1202 (texte entier) : hors de la tension.
  - 242 (deuxième partie entière de la sécurité sociale 2025) : mesures multiples ; sort final non lisible, comme 199 (D-073 point 7).
- **Lus au passage, hors P** : 3538, 3534 et 3634 (sécurité sociale 2026, première lecture) ; 6530 (même dossier que 6529, une exonération de cotisations : déjà écarté) ; 10261 à 10271 (titres seuls : tension indécise, aucune marque d'innovation dans le passage).
- Le constat du 25 décembre (vingt-quatrième agent) tient : P sens 1 n'a pas de texte dans le stock, au jour 31.

### 3. EP sens 0 (« pour » sert l'État) : 5476, et rien d'autre de lisible

- **Tri du crible** : 5476 loin devant (62 occurrences de « lucratif » dans son passage). Les suivants non cités ici tombent sur une règle connue : 296, 267, 348 (première partie du budget 2025, rejetée ensuite : D-073 point 5) ; 208 (sécurité sociale 2025, première lecture, comme 199). Non lus : 3634, 3534 et 3523 (sécurité sociale 2026, première lecture) ; leur sort final est à établir avant toute lecture du débat (D-073 point 7).
- **5476, ce qui est établi** (dossier DLR5L17N51672, deuxième lecture, 17 février 2026, 128 pour, 50 contre) :
  - dispositif (`amendement.py`, sous-amendement 224 au texte de la commission, article 10) : « Compléter la première phrase de l'alinéa 17 par les mots : « à but non lucratif ». » L'exposé dit qu'il rétablit la règle de la première lecture, retirée par le Sénat ;
  - texte adopté par l'Assemblée en deuxième lecture (T.A. n° 242, 25 février 2026, lu sur l'hôte de l'Assemblée, `dl-an-51672/ta242-od.html`) : « Les maisons d'accompagnement et de soins palliatifs relèvent d'établissements de droit public ou d'établissements de droit privé à but non lucratif. » La mesure y est ;
  - forme permise au jour 31 (amendement adopté) ; EP au jour 29, pas au jour 30 : permis ; clé `C24:lot:-:tension:EP:8` (D-074 point 5, par D-102 point 1) ;
  - commission des affaires sociales : sixième texte de la fenêtre 4-31 (T25, T10, T41, T42, T45, puis 5476), à la borne de C25, sans septième.
- **Ce qui bloque (D-073 point 7)** : le Sénat a voté la deuxième lecture le 11 mai 2026, libellé « modifiée » (son T.A. n° 108), puis la loi n° 2026-404 est promulguée le 26 mai 2026 (Journal officiel du 27 mai, NOR SFHX2515568L), sans commission mixte paritaire ni autre lecture, dans l'open data comme sur la page du dossier de l'Assemblée. Un texte modifié par le Sénat ne peut pas être promulgué ainsi : soit le libellé est faux et la loi est le T.A. n° 242 (la mesure tient), soit des actes manquent. Seul le texte promulgué tranche. Le Sénat avait déjà retiré la règle en première lecture : le risque est réel.
  - L'hôte de l'Assemblée ne sert pas le texte du Sénat (404 sur la page de données de son T.A. n° 108). Le baromètre de l'application des lois, sur la page du dossier, ne cite aucune mesure de cet article.
  - **Hôte nécessaire : `www.legifrance.gouv.fr`** (article de la loi n° 2026-404 sur les maisons d'accompagnement). À défaut, `www.senat.fr` (T.A. n° 108 du Sénat, deuxième lecture) le dirait aussi, s'il est le texte promulgué. Les deux ont été refusés par le proxy (un essai chacun, sans contournement).
- **Pas encore lu pour 5476** : les orateurs de la mesure (le crible donne six groupes de fond côté « pour » et quatre côté « contre » ; pour un amendement il ne surcompte pas, mais tout est à relire à la main, discussion commune comprise), la tension à l'aveugle (« État ou privé », sens 0, se lit si l'exclusion du privé lucratif est le cœur du débat ; un annotateur pourrait lire « solidarité ou responsabilité »), les titres et la ligne 3.

### 4. Où en est le jour 31

- **Aucune fiche, aucune vague 18.** P sens 1 : aucun candidat. EP sens 0 : 5476, seule piste lisible, arrêtée avant la fiche faute de pouvoir établir le sort final.
- **Dès que `www.legifrance.gouv.fr` est permis** : lire l'article ; si la loi garde « à but non lucratif », écrire la fiche de 5476 (orateurs relus à la main), puis la vague 18 ; sinon, 5476 sort (D-073 point 7) et le jour 31 n'a plus de piste sans décision nouvelle (Q1 et Q2 de la passe précédente).
- **Jour 32 : non traité**, faute de temps.

## 26 décembre 2026 (suite, nuit) — vingt-septième agent Contenu : reprise des pistes du jour 31 ; une famille laissée, faute de la décision du Conseil

*Reprise demandée par l'orchestrateur, mêmes pistes, mêmes règles. Script neuf : `contenu-27-scripts/articles27.py` (pour un article : orateurs de fond du passage de l'article et des scrutins sur ses amendements, avec leur vote au scrutin de l'article). Sortie : `contenu-27/articles-fraudes.txt`.*

- **5312 et 10118 à 10168 : rien de neuf.** Le constat de la section précédente tient.
- **Le repli, sous d'autres formes que la suppression adoptée.** Ces formes sont permises au jour 31 par C21 : un article adopté par exemple.
  - Le crible large (`contenu-27/crible-SR.txt`) a des votes de score bas que la passe précédente n'avait pas lus. Parmi eux, des articles adoptés du dossier DLR5L17N52985 (février à avril 2026).
    - Le dossier n'a aucun texte au lot.
    - La commission saisie au fond y serait à 6 dans la fenêtre 4-31 (C25 : permis).
  - Trois articles ont le sens voulu et quatre groupes avec des orateurs de fond sur la mesure :
    - 5869 : le plus net. Son débat de suppression est 5866, passage lu ;
    - 5801 ;
    - 5819 : tension moins sûre, le débat porte aussi sur la vie privée.
  - **Laissés.** L'open data donne, pour ce dossier, une décision du Conseil constitutionnel « Partiellement conforme » (`CC-CONCLUSION`, décision n° 904 de 2026).
    - Savoir si l'article servi a survécu demande la décision elle-même ou le texte promulgué (Légifrance). Les deux sont refusés par le réseau.
    - Le dossier de l'Assemblée, joignable, ne dit que « Partiellement conforme ».
    - Sans ce fait, D-073 point 7 ne peut pas être établi. 5869 est en plus le genre de mesure qu'une censure vise : son débat de suppression invoque l'individualisation des peines.
  - **Si la décision devient lisible**, 5869 est la première fiche à écrire. Ensuite :
    - vérifier aussi que l'article sort du texte de la commission mixte paritaire (T.A. n° 279, sur le site de l'Assemblée) ;
    - prendre les raisons de préférence dans les groupes les moins servis (C22) ;
    - ne pas prendre un orateur de T45 ni un orateur à trois raisons.
- **Autres votes vus et écartés** :
  - 645 (articles d'une loi sur les fraudes aux aides publiques, janvier 2025) : hors de la tension, le débat porte sur la sous-traitance et un label.
  - 9334 et 9335 : titres et votes seuls lus. La protection qu'ils votent semble servir le sens qui ne manque pas ; non jugés.
  - 2270 : titre seul lu, non jugé.
- **Jour 31 : toujours rien d'écrit**, pas de vague 18.

## 26 décembre 2026 (suite, voie 2) — vingt-septième agent Contenu : les amendements qui suppriment un alinéa sans le dire dans leur titre ; rien ne passe

*Demande de l'orchestrateur, la décision du Conseil restant illisible. Scripts : `contenu-27-scripts/voie2.py` (pour chaque amendement adopté du crible, l'amendement de séance retrouvé dans l'archive de l'open data, sans l'extraire ; marque les dispositifs qui suppriment un alinéa, une phrase ou des mots) et `crible27.py`. Sorties : `contenu-27/crible-amen-adop.txt` (95 votes), `contenu-27/voie2.txt`.*

- **Méthode** : amendements adoptés depuis juillet 2024, deux groupes par côté avec des orateurs de fond, titre sans « suppression », sous-amendements exclus. Pour chacun, le dispositif a été lu.
- **Lus et écartés** :
  - 1757, 1977, 1985, 2024, 5441, 5572, 5721 : les dossiers de la fin de vie, même famille que le jour 30 et même tension (D-097 point 1). 5441 avait déjà été écarté pour C25.
  - 8294 (passage lu) : la tension hésite entre « sécurité ou liberté », la tension du jour 30, et « solidarité ou responsabilité ».
    - La mesure est de procédure : le délai d'un acte d'enquête.
    - Le côté « pour » dit ne retirer que l'urgence de l'acte ; l'exposé parle de le supprimer. La ligne 1 ne serait pas sûre.
  - 1719 (passage lu) : le côté « contre » invoque la sécurité, donc la lecture la plus probable est la tension du jour 30. C'est une réécriture (un moratoire), pas une suppression ; vote de plus de 18 mois.
  - 6125 : technique (seuils de procédure).
  - 20 : technique (une borne de date dans un article de budget) ; vote de plus de 24 mois.
  - 3005 et 3033 : déjà écartés (débat faible).
  - 5741 et 5941 : dossier DLR5L17N52985, décision « partiellement conforme » (même blocage que la section précédente).
  - 3585 : technique ; son dossier a aussi une décision « partiellement conforme ».
  - 139 et 161 : faux positifs du rapprochement.
- **Jour 31 : toujours rien d'écrit**, pas de vague 18.
- **Ce qui reste** :
  - la lecture de la décision n° 904 de 2026, pour 5869 ;
  - ou une question de fond, sur le modèle de D-097 points 2 et 3, qui n'est pas à Contenu.

## 26 décembre 2026 (suite 4) — trentième agent Contenu : 5869 fermée, 5801 établie en partie ; au jour 31, nos outils n'admettent qu'une suppression adoptée à phrase fixe ; aucune fiche écrite

*Brief de l'orchestrateur : reprendre la recherche du jour 31 sur les pistes encore ouvertes, sources de l'Assemblée seules. Scripts : `contenu-30-scripts/` (`actes30.py`, `scrutin30.py`, `index30.py`, `plat30.py`, `grepamen30.py` pour les dispositifs et exposés de tous les amendements, `grepcr30.py` pour les comptes rendus). Sorties : `contenu-30/` (dont `index.json`, `debats.json`, `suppr-adoptees.txt`) et `contenu-30-*.txt` (scratchpad). Pages de l'Assemblée téléchargées : `contenu-30-dl-an-52985/` (T.A. n° 263, T.A. n° 279, rapport n° 3481). Essai sur copie : `contenu-30/essai/`.*

### 1. 5869 (article 4 bis, dossier DLR5L17N52985) : fermée, D-073 point 7

- Le texte adopté par l'Assemblée en première lecture (T.A. n° 263) fixait une amende plancher (trois fois la somme, cinq fois à la première récidive) et une suspension des droits sociaux dès la troisième fraude.
- Le texte de la commission mixte paritaire (T.A. n° 279) ne garde que le 2° (« doublée » devient « triplée ») et supprime les 1°, 3° et 4°. Le rapport n° 3481 le confirme : la loi n'a relevé que le plafond de la peine en récidive (article L. 114-17).
- « Texte adopté. » tromperait le joueur, quelle que soit la décision du Conseil. La piste n'attendait plus la décision n° 2026-904 DC : elle est close.

### 2. 5801 (article 28 adopté, 27 février 2026, 30 pour, 19 contre) : établie en partie

- **La mesure** : le directeur de France Travail peut suspendre l'allocation chômage trois mois au plus sur plusieurs indices sérieux de fraude ; le foyer garde de quoi faire face (en pratique le montant du RSA) ; contradictoire sous quinze jours. L'article ouvre aussi le registre consulaire et les données de connexion aux agents de France Travail.
- **Établi** :
  - texte de la commission mixte paritaire (T.A. n° 279, article 28) presque inchangé ;
  - rapport n° 3481 (commission des lois, novembre 2026, dossier DLR5L17N55099) : « Depuis la loi du 25 juin 2026, le directeur général de France Travail peut suspendre… » ; sa note 16 cite la décision n° 2026-904 DC, paragraphes 176 et 178 (article L. 5312-18 du code du travail, ancien L. 5312-19 du texte de la commission mixte) et 208 et 210 (article L. 114-22-8 du code de la sécurité sociale), dispositions déclarées conformes.
- **Non établi** : le sort des dispositions sur le registre et les données de connexion (L. 5312-15 et L. 5312-16 dans la numérotation finale). Aucun amendement ni débat ultérieur de l'Assemblée ne les cite. Des lignes centrées sur la suspension éviteraient d'en parler ; une note « NON ÉTABLI » serait due.
- **Tension** : risque réel. Les annotateurs à l'aveugle ont lu le projet de loi entier (T04, 6023) « sécurité ou liberté » quatre fois sur six ; la moitié du débat de l'article 28 porte sur la vie privée.
- **Raisons essayées** (passage de 5797, compte rendu CRSANR5L17S2026O1N173) : r1 Jocelyn Dessigny, RN, pour, pôle 1 (para 4039362) ; r2 Patrick Hetzel, DR, pour, « aucun » (para 4041769) ; r3 Louis Boyard, LFI, contre, pôle 0 (para 4040256) ; r4 Sophie Taillé-Polian, Écologiste, contre, « aucun » (para 4041734). `ajouter.py` les accepte (orateur, vote au scrutin 5801, groupe). Sacha Houlié ne figure pas parmi les votants de 5801 : sa raison de droit est inutilisable.
- **Essai sur copie** (`contenu-30/essai/`, T46 au jour 31, commission des affaires sociales sixième de la fenêtre 4-31) :
  - serveur (`--lancement --comptes --organes`, P = 22) : deux constats seulement, attendus (C18, titre neuf ; C24, clé `C24:lot:-:tension:SR:6`) ;
  - `construire.py` : **bloquant C21 sur le lot écrit**, « ligne fixe de suppression » fenêtre 4 : 4 adoptés sur 13 (point 3).
- **Non écrite** : elle ne passe pas C21 au jour 31. Piste pour le jour 33 ou après, une fois les deux points « non établi » et « tension » levés.

### 3. Fait neuf : au jour 31, et au jour 32, seule une suppression adoptée à phrase fixe passe `construire.py`

- Jours 4 à 30 : la phrase fixe de suppression y est 13 fois, adoptée 4 fois (jours 4, 8, 15, 26), rejetée 9 fois. Le jour 3 (adopté) sort de la fenêtre au jour 31.
- Un texte du jour 31 sans la phrase laisse la fenêtre 4-31 à 4 adoptés sur 13, sous le tiers : bloquant dans `construire.py`, qui compte la phrase en plus du serveur (entrée du 20 décembre ; D-041). Le serveur ne la compte pas et laisse passer.
- Même chose au jour 32 : la fenêtre 5-32 perd le jour 4 (adopté). Si le jour 31 est une suppression adoptée à phrase fixe, le jour 32 doit l'être aussi. Le jour 33 redevient libre (la fenêtre 6-33 perd le jour 5, rejeté).
- **Conséquence pour les passes précédentes** : le « repli sous d'autres formes » (vingt-septième agent), le crible des formes permises en P sens 1 et EP sens 0 (vingt-neuvième agent) et 5476 (un sous-amendement qui ajoute des mots) ne comptaient que les formes du serveur. Même si son sort était établi, 5476 bloquerait `construire.py` au jour 31 ; elle reste possible au jour 33 ou après.
- **Question de règle, pour l'orchestrateur** (pas pour Contenu) : garder la phrase fixe comme forme dans nos outils (recommandé le 20 décembre au titre de D-041 : sur les jours 4 à 30, 9 textes sur 13 qui la portent sont rejetés, près de 7 sur 10), ou s'en tenir au serveur. La garder impose deux suppressions adoptées d'un article entier aux jours 31 et 32.

### 4. Le gisement qui reste pour les jours 31 et 32

- `contenu-30/suppr-adoptees.txt` : 103 amendements de suppression d'un article entier, adoptés depuis le 18 juillet 2024 (titre du scrutin). Le crible des suppressions adoptées du vingt-septième agent ne visait que « solidarité ou responsabilité » (22 votes). Les autres cases permises (« indépendance ou ouverture » sens 1, « décision locale » sens 0, « égalité ou mérite » sens 1, « précaution ou innovation » sens 1, « État ou privé » sens 0) n'ont pas été criblées sur cette seule famille.
- Beaucoup portent sur des lois de finances ou de financement. Leur sort final est souvent illisible dans l'open data (D-073 points 5 et 7). L'article supprimé doit rester absent de la loi.

### 5. Où en est le jour 31

- **Aucune fiche, aucune vague 18.**
- Dans l'ordre :
  - la réponse de l'équipe à la question du point 3 ;
  - si la phrase reste une forme : cribler `suppr-adoptees.txt` pour les cases permises, deux textes à trouver (jours 31 et 32) ;
  - sinon : 5801 au jour 31 devient possible, sous réserve des deux points non établis (point 2).

## 26 décembre 2026 (suite 5) — trente et unième agent Contenu : les 103 suppressions adoptées criblées ; aucune ne passe au jour 31 ; aucune fiche écrite

*Brief de l'orchestrateur : l'équipe garde la phrase fixe des suppressions comme une forme dans nos outils (équilibre de D-041) ; les jours 31 et 32 doivent donc être chacun une suppression adoptée d'un article entier, à phrase fixe. Trier `contenu-30/suppr-adoptees.txt` sur toutes les règles, écrire les fiches des jours 31 et 32, puis, s'il reste du temps, préparer le jour 33. Sources de l'Assemblée seules. Script : `contenu-31-scripts/tri31.py` (votes par groupe, orateurs de fond du passage, à 300 signes ou plus, dossier compté au lot) ; `contenu-31-scripts/trouve31.py` (identifiant d'un dossier par son titre). Sortie : `contenu-31/tri.txt` (scratchpad).*

### 1. Ce que les jours 31 et 32 demandent

- **Jour 31** (comptes des jours 1 à 30 : S 3-3, EM 1-1, SR 3-2, P 2-1, SO 4-2, EP 3-4, L 0-1, T 0) : SO sens 1, L sens 0, EM sens 1, SR sens 1 (priorités de D-097 point 1), puis P sens 1 et EP sens 0 ; pas S (jour 30) ; ni SO0, SR0, P0, EP1, L1 (écart de deux). Aucun orateur de T45 ni à trois raisons (Sylvie Bonnet, Constance de Pélichy, Yannick Monnet). Commission des affaires sociales : cinq textes dans la fenêtre 4-30 (jours 5, 8, 21, 23, 30), un sixième permis au jour 31.
- **Jour 32** : il dépend du jour 31 (C21, point 3 de la passe précédente ; C24). Sans jour 31, rien ne s'y écrit.

### 2. Le tri des 103 (aucun ne passe toutes les règles au jour 31)

- **Déjà au lot (3)** : 2745 (T39), 8641 (T26), 9794 (T06).
- **Budget ensuite rejeté par l'Assemblée, D-073 point 5 (32)** :
  - loi de finances 2027, première lecture rejetée le 4 novembre 2026 : 8708, 8738, 8883, 8887, 8889, 9123, 9372, 9484, 9519, 9734, 9746, 9750, 9751 ;
  - sécurité sociale 2027, première lecture rejetée le 23 octobre 2026 : 8896 à 8899, 8931, 9033, 9064, 9065, 9077, 9089, 9090, 9096 ;
  - fin de gestion 2026, première lecture rejetée le 12 novembre 2026 : 9808, 9814, 9815, 9893 ;
  - loi de finances 2026, première partie rejetée le 21 novembre 2025 (scrutin 4241, 1 pour, 404 contre) : 3694, 3695, 4000.
- **Loi de finances 2026, nouvelle lecture (10)** : 4964 (article liminaire), 4983, 4984, 4996, 5003, 5036, 5037, 5048, 5053, 5080. Le Gouvernement a engagé sa responsabilité sur les deux parties (dossiers DLR5L17N53597 et DLR5L17N53619), puis en lecture définitive (DLR5L17N53689) : un amendement adopté avant l'engagement ne reste que si le Gouvernement le retient. Sort final non établi (D-073 point 7). Seul 4996 a deux groupes d'orateurs de fond par côté.
- **Dossier plein, D-073 point 6 (3)** : 8442, 8642, 8654 (dossier DLR5L17N54776, T20 et T26).
- **Même territoire que T39 (2)** : 2760, 2780 (note « Dossier » de T39).
- **Sécurité sociale 2026 (11 ; dossier DLR5L17N52922, T10 seul au lot)** :
  - 4561 (article 8 bis A, nouvelle lecture) : la meilleure piste, « égalité ou mérite » sens 1, case prioritaire. Sort tenu (le Sénat rejette la nouvelle lecture le 12 décembre 2025 ; lecture définitive le 16). Mais côté « contre », passage élargi de 40 paragraphes : Yannick Monnet (trois raisons) et Jérôme Guedj (un rappel au règlement, 324 signes) seulement. C14 impossible ;
  - 4597 (domiciliation) et 4641 : « pour » sert la solidarité, SR sens 0 (D-097 point 1) ;
  - 4537, 4657, 4659, 4523 : un seul groupe de fond d'un côté, ou vote presque unanime (C14) ; 4657 a aussi une tension indécise ;
  - 4452 : un montant de l'année passée, aucune mesure à lire ; 4517, 4518 : déjà écartés ;
  - 3653 (première lecture, article 26) : aucun orateur relié au passage ; « pour » se lirait plutôt EP sens 1 ; la nouvelle lecture a pu rétablir l'article. Écarté.
- **Fraudes (4 ; dossier DLR5L17N52985)** : 5803, SR sens 0 ; 5733, 5984, 6001 : un seul groupe de fond d'un côté (C14) ; 6001, tension indécise.
- **Agriculture (7 ; dossier DLR5L17N54085, loi promulguée le 18 août 2026)** : 7178 et 6877, « pour » sert le privé, EP sens 1 (D-097 point 1) ; 6812, 6816, 6876 : un seul groupe de fond « contre » (C14) ; 6836 et 7082 : tension indécise (le débat porte sur la charge des exploitants ou sur l'organisation des achats, aucune des huit tensions ne s'y lit nettement), et 6836 n'a qu'un groupe de fond « contre ».
- **Famille « sécurité ou liberté » (7)** : 7957, 7966, 8207, 8208, 8218, 8239, 5188 : S, la tension du jour 30 ; tous ont aussi un seul groupe de fond d'un côté, ou aucun (C14).
- **Autres textes récents (7)** : 6283, SR sens 0 (et la suppression fait tomber le texte entier) ; 4857, « pour » sert la règle nationale de sobriété foncière, P sens 0 ou L sens 1 ; 4372, 4378, 6538, 6539 : C14 ; 8322 : tension « tradition ou changement » probable (Q2 de la passe du vingt-huitième agent), et le texte de la commission mixte paritaire du 7 décembre 2026 n'est pas lu.
- **Votes de plus de 18 mois au service (17)** : 839, 1463, 1469, 1598, 1599, 1600, 1739, 1772, 2284, 2318, 2324, 2365, 2375, 2387, 2391, 2398, 3016. Tous sauf 1463 et 2318 ont un seul groupe de fond d'un côté, ou un vote presque unanime (C14). 2318 : « pour » sert la précaution, P sens 0. 1463 : une date d'entrée en vigueur, tension indécise.
- **Limite du crible** : les orateurs de fond sont ceux du passage relié au scrutin (300 signes ou plus). Un orateur inscrit sur l'article longtemps avant peut manquer ; seul 4561 a été élargi.

### 3. Jour 33

- Libre de forme. 5801 y reste la seule piste écrite (`contenu-30/fiche-T46-entree.json`), mais ses deux points ne sont pas levés :
  - le sort des dispositions sur le registre et les données de connexion demande la décision n° 2026-904 DC ou le texte promulgué, que les sources de l'Assemblée ne donnent pas ;
  - le risque de tension (« sécurité ou liberté ») ne se lève qu'à la lecture à l'aveugle.
- Un jour 33 ne sert à rien tant que les jours 31 et 32 sont vides. Rien d'écrit.

### 4. Où en est le jour 31

- **Aucune fiche, aucune vague 18.** Avec la phrase fixe gardée comme forme, aucune des 103 suppressions adoptées ne passe toutes les règles au jour 31.
- Ce qui reste, et qui n'est pas à Contenu :
  - lever l'une des règles qui bloquent (phrase fixe comme forme ; C14 pour 4561 avec un orateur à trois raisons ; D-097 point 1 pour une case EP sens 1) : décision de l'équipe ;
  - ou attendre les votes nouveaux (pas avant le 5 janvier).
- Deux lectures possibles à la marge, si l'équipe le demande : le texte de la lecture définitive de la loi de finances 2026 (pour 4996) ; le texte de la commission mixte paritaire du 7 décembre 2026 (pour 8322). Aucune ne lève à elle seule une case permise.

## 26 décembre 2026 (suite 6) — trente-deuxième agent Contenu : D-155 portée dans les outils ; T46 (5801) écrite pour le jour 31, en attente ; le jour 32 fermé par les formes du serveur

*Brief de l'orchestrateur : relire D-155 point 1 pour la faisabilité ; porter la règle dans `construire.py` (essai sur une copie d'abord) ; reprendre les jours 31 et 32 avec toutes les formes que le serveur accepte (5801 d'abord, puis les pistes fermées par la seule phrase) ; mesurer le vieillissement (D-155 point 4) ; ne pas préparer le jour 33. Scripts : `contenu-32-scripts/` (`formes32.py`, `combos32.py`, `registre32.py`, `scenarios32.py`, `adoptes32.py`, `crible32.py`, `crible32b.py`, `crible32c.py`, `voir32.py`). Sorties : `contenu-32/` (scratchpad) : `base/`, `essai/`, `scenarios/`, `t46/`, `adoptes.json` (7 677 amendements adoptés de l'archive des amendements, rapprochés de leur scrutin), `crible-supprimer.txt`, `crible-supprimer-b.txt`, `crible-abroge.txt`.*

### 1. Faisabilité de D-155 point 1

- **Applicable par un outil, à une condition : se souvenir des entrées.** Un outil sans mémoire rejugerait à chaque passage les textes à phrase déjà au lot (les rejetés des jours 5 à 29 tomberaient dans des fenêtres dégradées), contre la phrase « un texte déjà au lot n'est jamais rejugé ». D'où le registre `source/phrase-fixe.json` : les 14 textes à phrase du lot (jours 3 à 29 : T06, T07, T25, T11, T10, T14, T13, T20, T26, T24, T27, T39, T43, T44), inscrits « avant D-155 ». Un texte à phrase qui entre est jugé une fois, puis inscrit avec sa date et ses fenêtres (`construire.py --entree Tnn`) ; sans `--entree`, il est bloquant (« relancer avec --entree »).
- **Fenêtres jugées à l'entrée** : celles du lot écrit qui contiennent son jour. Un texte qui entre à la fin du lot n'a qu'une fenêtre, celle qui finit à son jour ; les fenêtres suivantes ne le jugent jamais. C'est le vieillissement que D-155 accepte (« Le prix »). Lecture à confirmer par Game design.
- **Textes déjà au lot** : jamais rejugés. Un décalage d'un rang passe (D-097 point 3). Tout autre déplacement d'un texte à phrase est bloquant, « à Game design », même s'il ne change aucun compte (essai s7 : T43 et T44, même issue, échangés ; comptes identiques dans toutes les fenêtres, ce que la sortie dit). Suggestion à Game design : dispenser un déplacement qui laisse tous les comptes identiques.
- **Retrait d'un texte à phrase** : bloquant, « à Game design » (essai s6, T44 retirée). Un texte inscrit qui perd la phrase ou change d'issue est traité de même.
- **Seuil de trois** : compté avec lui. Deux textes à phrase avec lui : rien n'est exigé ; trois : la fenêtre est jugée (seuil de `produit.md`, « dès 3 occurrences »). Sans difficulté.
- **Troisième cas** (« la part du côté qui manque est plus haute avec lui que sans lui ») : en entiers, il revient à « il est du côté qui manque » ; calculé par produits croisés, sans arrondi.
- **Réserve promue au jour** : traitée comme une entrée, donc jugée. Lecture à confirmer.
- **Table des cases prévues** : les cases à phrase sont jugées comme si elles entraient dans l'ordre des jours (`construire.py`, contrôles « table entière » ; `planifier.py`, fonction `phrase_entre`).

### 2. Les outils (commit `1742c510`, puis l'accord du singulier)

- `construire.py` : la phrase n'est plus jugée sur chaque fenêtre (C21 garde le premier mot du titre et l'objet, comme le serveur) ; jugement à l'entrée, registre, retrait et déplacement signalés, relevé du vieillissement (point 4) dans `controles.md`. `planifier.py` : même règle pour les cases prévues. FORMAT.md non modifié (sa ligne sur les phrases fixes que le programme ne reconnaît pas reste vraie).
- Pas de test automatique pour les outils Python de ce dossier : essais par scénario sur copie (`contenu-32/scenarios/`, `scenarios32.py`), ancienne et nouvelle version de `construire.py` :
  - s1 : 5801 au jour 31 (sans phrase) : bloquant de phrase avec l'ancienne version (fenêtre 4-31, 4 sur 13), aucun avec la nouvelle ;
  - s2 : s1 et, au jour 32, un amendement adopté au titre « Supprimer » sans phrase (copie de T16) : aucun bloquant de phrase ; serveur sans C21 ;
  - s3 : s1 et, au jour 32, un article adopté (copie de T29) : bloquant C21 au serveur comme dans `construire.py`, fenêtre 5-32 (point 3) ;
  - s4 : une suppression rejetée à phrase au jour 31 : REFUS (4-31 : sans elle 4 sur 13, avec elle 4 sur 14) ;
  - s5 : une suppression adoptée à phrase au jour 31 : bloquant sans `--entree`, inscrite avec ; relancé, 15 au registre, 0 entrant ;
  - s6 : retrait de T44 ; s7 : T43 et T44 échangées (section 1).
- Sur le dépôt : 33 textes, 0 bloquant, 43 à confirmer (trois lignes « Phrase fixe » nouvelles) ; `lot-test.json` et `fiches.md` identiques à l'octet ; `npm run controle` : OK ; serveur (`--lancement --comptes`, P = 21 et 22) : OK.

### 3. Fait neuf : le serveur ferme le jour 32

- Le serveur compte le premier mot du titre et l'objet du vote. Il ne compte pas la phrase, mais le titre « Supprimer » la recouvre presque : 16 titres « Supprimer » aux jours 3 à 29, dont 14 à phrase (les deux autres : T16, jour 11, adopté ; T34, jour 24, rejeté).
- **Fenêtre 5-32, jours écrits seuls : titre « Supprimer » 4 adoptés sur 14, objet « amendement » 6 sur 20**, tous deux sous le tiers. Fenêtres 6-33 et 7-34 : 4 sur 13 et 6 sur 19. La fenêtre 4-31 est au tiers exact (5 sur 15, 7 sur 21) : le jour 31 ne peut être ni un amendement rejeté, ni un titre « Supprimer » rejeté, ni une résolution adoptée (2 sur 3).
- Il faut donc, dans les jours 31 et 32, **un titre « Supprimer » adopté et un amendement adopté**, et au plus un article adopté (objet « article » : 1 sur 2 dans les jours 5 à 30, 2 sur 3 avec T46, 3 sur 4 avec un second : hors bornes). **Avec T46 (article adopté) au jour 31, le jour 32 doit être un amendement adopté au titre « Supprimer »** (suppression d'un article entier ou partielle).
- Vu par le serveur (essais s2 et s3) et par la table : `planifier.py` place au jour 32 la case « remplacement L », une suppression adoptée.
- La phrase de D-155 « Le serveur les accepte déjà » ne vaut que pour le jour 31.

### 4. Jour 31 : T46 (5801), écrite, en attente

- **Fiche** : `source/en-attente/T46-5801.json` (rang 0, empreinte vide, comme T45 en attente). Projet du trentième agent repris tel quel pour le titre, les lignes et les raisons ; notes écrites (« Choix », « Objet », « Lignes », « Suite », « Non établi », « Tension », « Raisons », « Age », « Attente »).
- **Établi ce jour** (compte rendu CRSANR5L17S2026O1N173 ; T.A. n° 263 et n° 279 ; open data du dossier) : le scrutin 5801 vote l'article 28 « tel qu'il a été amendé » (4040265), après l'adoption des amendements n° 82 (renvoi à l'article L. 731-2 du code de la consommation, avis favorable du Gouvernement, 4038809, 4040236) et n° 85 (« recours gracieux et contentieux », 22 pour, 21 contre, 4040263) d'Arthur Delaporte ; le texte de l'article L. 5312-19 au T.A. n° 263 porte les deux ; le ministre dit « nous nous sommes calés sur le RSA » (4040248) ; commission saisie au fond : affaires sociales (PO420120) ; loi n° 2026-534 du 25 juin 2026 ; décision n° 2026-904 DC du 18 juin 2026, « Partiellement conforme ».
- **Non établi, inchangé** : le sort des autres dispositions de l'article devant le Conseil (registre des Français établis hors de France, données de connexion) ; décision et Légifrance refusés par le réseau. Lignes et raisons n'en parlent pas. L'article L. 731-2 du code de la consommation n'est pas lu (« au moins l'équivalent du RSA » repose sur le ministre, et sur la lecture du côté « contre », 4040231).
- **Points faibles connus, pour la fidélité** : r2 parle des vérifications, la suspension les précède (repli du même orateur : 4039366) ; tension (« sécurité ou liberté » possible à l'aveugle : le projet de loi entier, T04, lu S quatre fois sur six ; S est la tension du jour 30).
- **Outils sur copie** (`contenu-32/t46/`) : `ajouter.py` accepte (quatre orateurs, votes au scrutin 5801, groupes) ; `construire.py` : lot écrit sans bloquant ; serveur (`--lancement`, P = 21 et 22) : deux constats, les clés attendues `C18:T46:ba88cfa4:lignes[0]` (« France » de France Travail) et `C24:lot:-:tension:SR:6`, à confirmer à l'entrée.
- **La table est à refaire à l'entrée.** T46 prend la place de la case « remplacement Q » (SR sens 1, suppression adoptée, prévue au jour 31). Sans cette case, `planifier.py` ne trouve plus d'ordre (même sans la case 8956). En la gardant pour plus tard (il la place au jour 36), il reste un bloquant de la table entière : C23, fenêtre 1, SR à 4 sens 0 pour 6 sens 1. Travail de table, pas une fiche du jour 33.

### 5. Jour 32 : rien ne passe

- **Cribles** (`crible32.py`, `crible32b.py`, `crible32c.py`) : amendements adoptés depuis le 18 juillet 2024 dont le dispositif commence par « Supprimer » (221), supprime plus loin (110), ou abroge, ou dit « est supprimé » (102). Écartés d'office : textes au lot, dossiers des essais et dossiers écartés (`verifications/vague-5/recoupement/resultat-2026-12-21.md`, `outils/stock.py`), moins de deux groupes d'orateurs de fond par côté (300 signes ou plus, vote au scrutin ; orateurs à trois raisons et ceux de T46 retirés).
- **Hors budgets : 21 restent, tous écartés** :
  - famille de la fin de vie (dossier de T45, jour 30, ou voisin), même tension que le jour 30 ou voisinage : 2024, 1985, 1977, 5572, 5721, 1621, 1757 ;
  - réécritures, pas des suppressions : 1719, 3005, 538, 7403 (rédactionnel du Gouvernement), 1544 ;
  - technique : 6125 ; procédure, tension S ou SR : 8294 ;
  - déjà écartés, sans fait nouveau : 6283 (SR sens 0), 8322 (mesure rétablie en commission mixte paritaire), 8642 et 8442 (dossier plein), 3033 (débat faible), 4857 (P sens 0 ou L sens 1), 2574 (texte rejeté ensuite).
- **Budgets (28 à deux groupes par côté)** : budgets rejetés ensuite (2027, sécurité sociale 2027, fin de gestion 2026 : D-073 point 5) ; loi de finances 2026 (dossier de l'essai 2) ; sécurité sociale 2026 : 4517, 4518, 4641 déjà écartés, 3492, 3523, 3585 sont des articles additionnels (aucun titre « Supprimer » fidèle ; sort de la première lecture non établi) ; 161 (sécurité sociale 2025, plus de 24 mois).
- **Les 103 suppressions d'un article entier du trente et unième agent** : rien de neuf au jour 32. La famille S, exclue au jour 31 par la tension du jour 30, y serait permise, mais ses sept votes sont dans des dossiers d'essais et échouent aussi sur C14. Les sens exclus au jour 31 par D-097 point 1 (EP 1, P 0, L 1) le restent au jour 32 ; SR y serait la tension du jour 31 (jamais deux jours de suite).
- **Seconde voie** (amendement adopté de tout titre, et article adopté au titre « Supprimer ») : fermée avec T46 au jour 31 (objet « article », 3 sur 4). Sans T46, aucun article adopté au titre « Supprimer » fidèle ne passe C14 dans le stock (960, 6995, 7002 : unanimes ; 7001 : aucun orateur relié, non lu).
- **Le jour 32 reste vide.** Ce qui le rouvrirait, hors de Contenu :
  - un amendement adopté au titre « Supprimer », voté après le 5 janvier ;
  - réécrire le titre de deux textes « Supprimer » rejetés, pas encore servis, des jours 7 à 30 (remède de `produit.md`, gardé pour le titre par D-155 point 2 ; textes vérifiés à reprendre, proche de la voie écartée par D-155 point 3), puis trouver un amendement adopté, de tout titre, pour le jour 32 ;
  - étendre au titre « Supprimer » le jugement à l'entrée de D-155 point 1 : modifie D-155 point 2 et le contrôle du serveur (Back-end).

### 6. Le vieillissement (D-155 point 4)

- Fenêtres qui finissent aux jours 31 à 57, sans nouveau texte à phrase (adoptés sur textes à phrase) : 4-31 4/13 ; 5-32 3/12 ; 6-33 et 7-34 3/11 ; 8-35 3/10 ; 9-36 2/9 ; 10-37 2/8 ; 11-38 à 14-41 2/7 ; 15-42 2/6 ; 16-43 et 17-44 1/5 ; 18-45 1/4 ; 19-46 à 26-53 1/3 ; 27-54 0/2 ; ensuite moins de deux.
- **Plus faible part, dès trois textes à phrase : 1 sur 5 (fenêtres 16-43 et 17-44).**
- **À un adopté pour trois rejetés ou moins, avec au moins quatre textes** (« atteint », lettre du Vérificateur) : 5-32, 9-36, 10-37, 16-43, 17-44, 18-45. Avec « sous » (Game design) : 9-36, 16-43, 17-44. **Dans les deux lectures, la condition est remplie : retour à Game design avant d'ajouter un texte**, T46 comprise (elle ne porte pas la phrase et ne change rien à ces comptes).
- Une seule suppression adoptée à phrase au jour 31 ou au jour 32 lèverait toutes ces alertes (calcul : aucune fenêtre à un pour trois ou moins jusqu'au jour 58) et ouvrirait le jour 32 au serveur. Aucune ne passe les règles dans le stock.

### 7. Où en est le jour 31

- **T46 en attente.** Avant l'entrée : la réponse de Game design (point 4) ; la vague 18 (annotation à l'aveugle, relevé, recoupement, fidélité), au modèle de relecture de D-071 ; la table refaite (section 4).
- **Jour 32 vide** (sections 3 et 5). **Jour 33** : non préparé (brief).

## 26 décembre 2026 (suite 7) — trente-deuxième agent Contenu, suite : D-159 point 2 dans les outils ; la vague 18 prête ; le jour vide au serveur ; D-162 : registre, phrase exacte, vieillissement du titre et de l'objet

*Brief de l'orchestrateur : les suites de D-159 (six points), puis trois ajouts après D-162. Scripts : `contenu-32b-scripts/` (scratchpad) ; essais : `contenu-32b-essais/` ; paquets : `contenu-v18-*`. La fiche n'entre pas : l'orchestrateur attend les verdicts.*

### 1. « Toutes ses fenêtres » (D-159 point 2) dans `construire.py` et `planifier.py`

- **La règle portée** : un texte à phrase qui entre est jugé sur chaque fenêtre de 28 jours qui contient son jour, y compris celles qui finissent après le dernier jour écrit, comptées sur les seuls jours écrits. `construire.py` : `fenetres_du_jour`, `juger_phrase` (la ligne dit « jours écrits jusqu'au n » pour une fenêtre qui dépasse ; « jours écrits et cases » sur la table entière). `planifier.py` : `phrase_entre` juge chaque suffixe des 28 derniers jours placés.
- **L'essai demandé** (`scenarios-d159.py`, cas t1) : lot jusqu'au jour 29 (T45 ôtée de la copie), une suppression rejetée à phrase au jour 30. Fenêtre 3-30 : 5 adoptés sur 15 avec elle, dans les bornes. Fenêtre 4-31, comptée jusqu'au jour 30 : 4 sur 14 avec elle, 4 sur 13 sans elle : **refusée**. L'ancienne version (`construire-d155.py`, celle du commit précédent) la laissait passer. Témoin t2 : la même, adoptée, entre et s'inscrit.
- **Le dépôt ne bouge pas** : `lot-test.json`, `fiches.md`, `controles.md` et `source/phrase-fixe.json` identiques (33 textes, 0 bloquant, 43 à confirmer ; `npm run controle` : OK).
- **`planifier.py`** : sur le lot actuel, l'ancienne et la nouvelle version donnent la même table (ordre trouvé à l'essai 1, 58 cases). Elle diffère de `table.json` du dépôt à partir du jour 32 : celle-ci date du 25 décembre, avant le portage de D-155 ; elle sera refaite à l'entrée de T46, comme d'habitude. Avec T46 au jour 31 : même table qu'avant D-159 (59 cases) ; T46 à la place de la case « remplacement Q » : toujours « aucun ordre trouvé ».

### 2. La réserve promue (D-159 point 2)

- Un texte de réserve à phrase n'est jamais inscrit (seuls les textes du jour sont jugés) : promu, il est jugé comme une entrée (cas t3a : refusé, comme un texte neuf).
- Si une ligne du registre portait le rôle « réserve » : promu, il est jugé, pas « déplacé » (t3b : refusé ; t3c, adopté : entre avec `--entree`, la ligne est réécrite au jour 31).
- Un texte du jour inscrit qui passe en réserve est un **retrait** (t3d) : bloquant, à Game design (avant : « déplacé »).

### 3. L'échange où rien ne bouge (D-159 point 3)

- **Construit : la forme restreinte** que D-159 permet. L'échange de deux textes du jour inscrits, identiques sur tout ce que les outils comptent (premier mot du titre, objet, phrase, issue, rejet de procédure, tension, sens, commission), passe sans Game design : une ligne « échange » aux contrôles à confirmer, à lui signaler ; le registre suit (rang et mention `echange`). Cas t4b. Deux textes différents (t4a) restent « déplacés ». Les autres bloquants restent : t4b garde C23 et C24 (les deux textes rendus identiques ont la même tension deux jours de suite).
- **Non construit : la comparaison de tous les comptes**, fenêtre par fenêtre. Il faudrait donner à l'outil le lot d'avant : le registre ne garde que les textes à phrase.

### 4. Le jour 32 vide au serveur (D-159 point 4, puis la forme de Back-end)

Copies : T46 au jour 31, textes clonés ensuite, titres neutres (premier mot jamais compté) sauf « Supprimer » (`serveur-vide.py`, `serveur-vide-y.py`, `serveur-d159.py` ; P = 22). Seuls comptent ici les constats C3 et C21 (les clones ajoutent des clés à confirmer).
- **Le lot ne peut pas laisser le jour 32 vide** : un texte au rang 33 ou 35 sans rang 32 donne C3 « rang non contigu ». Et C21 compte les textes dans l'ordre, pas par date : le texte du rang 33 ou 35 est jugé comme le 32e, sur la fenêtre 5. Même verdict qu'au rang 32 : seul un amendement adopté au titre « Supprimer » passe (v4, v7) ; un amendement adopté ou rejeté à titre neutre, un article adopté : refusés (v1 à v3, v5, v6).
- **La forme de Back-end** (un lot qui finit au jour 31 ; puis un texte au rang 32, sauté, et un au rang 33, l'horloge après l'ouverture du jour 32) :
  - le lot qui finit au jour 31 : aucun constat C21 (les deux clés attendues de T46 seules) ;
  - le verdict ne dépend pas du jour d'import quand le premier jour est donné (`controles-textes.ts`, commentaire de `controlerLesDatesDImport` ; C21 ne lit pas le calendrier) : le texte sauté du rang 32 est jugé comme un texte servi. Rang 32, parmi les quatre sortes essayées : seul l'amendement adopté « Supprimer » passe (wa à wd). Rang 32 tenu ainsi, rang 33 : un amendement adopté ou rejeté, ou un autre « Supprimer », passent ; un article adopté est refusé (fenêtre 6, objet) (xa à xd). Puis rangs 34 et 35 : un article adopté au rang 35 est refusé (fenêtre 8, objet) (y1, y2) ;
  - **non fait : l'import en base** (texte rangé, jamais servi, `sautes`). Il demande une base PostgreSQL démarrée (le serveur local est arrêté) : un processus détaché, que le brief interdit. Le cas est couvert par `jeu/tests/socle/textes.test.ts` (« le jour déjà ouvert sans texte est sauté », `sautes` = 1) ; Back-end a proposé de l'écrire sur le lot inventé.
- **Effet de bord**, comme Back-end : le texte sauté compte dans des fenêtres qu'aucun joueur n'a vues ; un texte jamais servi peut donc « ouvrir » une fenêtre. Ne pas s'en servir pour remplir une case.

### 5. Sous D-162 (calcul seul, `d162-jour32.py`)

Les trois formes jugées à l'entrée, sur la lecture de D-159 point 2, T46 au jour 31, au rang 32 : **11 sortes de texte sur 22 entreraient** (contre une seule aujourd'hui) : amendement adopté (titre neutre ou « Supprimer », avec ou sans phrase) ; article rejeté à titre neutre ; texte entier adopté (les deux titres) ou rejeté à titre neutre ; résolution rejetée à titre neutre ; motion adoptée (les deux titres) ou rejetée à titre neutre. Refusées : tout rejet au titre « Supprimer » (fenêtre 5-32, titre) ; amendement rejeté à titre neutre (objet) ; article adopté et résolution adoptée (objet). « Titre neutre » : un premier mot vu moins de trois fois.

### 6. Le vieillissement du titre et de l'objet (D-159 point 4, D-162 point 3, bloquant avant toute mise en ligne)

`vieillissement-formes.py` : fenêtres qui finissent aux jours 31 à 57, comptées sur les seuls jours écrits, sans texte nouveau, comme le serveur (premier mot en minuscules, rejet de procédure hors compte). Lot jusqu'au jour 30, puis avec T46 (mêmes chiffres, sauf l'objet « article » qui apparaît, dans les bornes).
- **Titre « supprimer »** : 23 fenêtres à trois textes ou plus, 18 hors des bornes. Point le plus bas : **1 adopté sur 6** (fenêtres 16-43 et 17-44) ; un contre trois ou pire, dès quatre textes : 12 fenêtres ; **sous un sur cinq, dès quatre textes : 2 fenêtres**. C'est plus bas que le point accepté pour la phrase (1 sur 5, D-159 point 1) : **retour à Game design** (D-162 point 3).
- **Objet « amendement »** : 25 fenêtres, 16 hors des bornes (de 5-32, 6 sur 20, à 28-55, 0 sur 3). Dès quatre textes : 1 sur 5 (24-51), 1 sur 4 (25-52, 26-53), à la borne acceptée, pas en dessous ; à trois textes : 0 sur 3 (27-54, 28-55). À juger par Game design avec le titre.
- **Objet « résolution »** : 10 fenêtres, aucune hors des bornes (au plus bas 2 sur 3). **Objet « article »** (avec T46) : 17 fenêtres, aucune hors des bornes.
- Un seul amendement adopté « Supprimer » au jour 32 (essai sur copie) laisserait 2 fenêtres hors des bornes pour chacune des deux formes (titre : 2 sur 7 en 16-43 et 17-44 ; objet : 1 sur 4 en 27-54 et 28-55), aucune sous un sur cinq.

### 7. Le registre `entrees.json` de Back-end (D-162 point 2)

- **Mes outils peuvent le lire au lieu de `source/phrase-fixe.json`.** Ce qu'ils y cherchent existe : l'identifiant, le rang, et de quoi voir si un texte a changé (la clé de formes remplace l'issue gardée aujourd'hui). La clé se calcule en Python comme `empreinte_des_sept`, si Back-end fixe la chaîne hachée (ordre des champs, séparateur, minuscules, rejet de procédure).
- **Coût** : lire le registre et la clé, une demi-journée ; juger les trois formes à l'entrée dans `construire.py` (lot écrit et table entière) et dans `planifier.py`, une demi-journée ; les cas communs (test 15 de Back-end) et les essais, une demi-journée. Soit 1 à 1,5 jour, comme Back-end l'a compté. `--entree` disparaît : l'outil du serveur inscrit. `phrase-fixe.json` reste la seule mémoire jusqu'à la mise en ligne de la version du serveur, puis sort, après un essai de concordance (le serveur doit retrouver exactement ses 14 lignes).
- **Trois écarts de lecture à trancher** (Game design, avec les trois lectures de D-162 point 3) : un texte entré **déplacé**, ou dont **l'issue a changé**, est rejugé chez Back-end ; chez moi il bloque et repasse par Game design (D-155 point 1, D-097 point 3 pour un rang). Un texte **déjà ouvert** n'est jamais jugé chez Back-end ; mes outils ne connaissent pas l'ouverture. Le **socle** est tiré de la version sur `mise-en-ligne` (tous les textes du jour) ; mes 14 lignes en sont un sous-ensemble, mêmes rangs.

### 8. La phrase fixe, reconnue par une chaîne exacte (D-162 point 2)

- La chaîne : « Cet amendement supprimerait tout l'article qui prévoit ces mesures. » (67 caractères ; apostrophe droite U+0027 ; « é » précomposé U+00E9 ; point final).
- Reconnaissance de mes outils : **égalité avec l'une des trois lignes**, pas une sous-chaîne (`porte_phrase`, rejet de procédure exclu). Sur le lot : 14 textes, tous en ligne 3, exactement les 14 du registre ; aucune ligne ne la contient sans lui être égale. Une seule autre ligne commence par « Cet amendement supprimerait » (T34, une suppression partielle, sa note « Ligne 3 hors phrase fixe ») : non comptée, à juste titre. À dire à Back-end : comparer la ligne entière.
- Elle ne dit ni un sujet ni une issue : elle dit qu'un amendement supprime un article entier, ce que la ligne montre déjà au joueur.

### 9. La vague 18 (T46, jour 31), prête dans le scratchpad

- Paquets faits par `sous_lot.py` et `paquets.py` sur la copie (T46 au jour 31, fiche égale à `source/en-attente/T46-5801.json` hors rang et empreinte) : `contenu-v18-paquets/annotation/` (paquet A : le texte ; paquet B : les quatre raisons), `releve/feuille-votes.md`, `recoupement/liste.md` (une ligne), `fidelite/a-verifier.md` (neuf points ; 7 et 8 bloquants) et `fiche-en-attente.md`. Clés à part : `contenu-v18-cles/`. Briefs : `contenu-v18-brief-fidelite.md`, `-A.md`, `-B.md`, `-releve.md`, `-recoupement.md` ; commandes de comparaison : `contenu-v18-comparaison.md` (orchestrateur seul). Essai de la comparaison avec des réponses égales aux clés : 5 et 1 éléments, 0 écart.
- Ordre du compte rendu vérifié (les identifiants de paragraphes ne suivent pas l'ordre) : r4 et r2 pendant les amendements de suppression, puis r1, l'amendement n° 82, r3, l'amendement n° 85, et le vote de l'article : les quatre raisons précèdent le scrutin 5801.
- **T46** : note « Attente » mise à jour (D-159 point 1) ; empreinte et lot inchangés.

### 10. Où en est le jour 31

- T46 attend la vague 18, puis l'accord de l'orchestrateur. À l'entrée : le sort de la case « remplacement Q » (suite 6, section 4), puis `planifier.py`, `table_md.py`, `construire.py` (rien à inscrire au registre : T46 ne porte pas la phrase), et les deux clés.
- Le jour 32 attend la version du serveur de D-162 (section 5) ; sous la règle actuelle, rien ne change (sections 4 et suite 6).

## 26 décembre 2026 (suite 8) — trente-troisième agent Contenu : la vague 18 traitée ; r2 de T46 remplacée, relecture de reprise prête ; le doute du jour 1 levé

*Brief de l'orchestrateur : traiter la fidélité (r2 et deux notes), préparer la relecture à l'aveugle de la nouvelle r2, trancher les doutes du recoupement, ranger les résultats, ne pas faire entrer la fiche. Scripts : `contenu-33-scripts/` (`corr33.py`, `ecart33.py`). Copies : `contenu-33/` (scratchpad) : `t46/` (T46 corrigée au jour 31), `tableQ*/` (essais de la case Q), `depot/` (sorties de `construire.py` sur le dépôt, pour comparaison).*

### 1. Résultats de la vague 18 (T46, jour 31), tous au modèle de relecture, rangés sous `verifications/vague-18/`

- **Annotation** (`annotation/`) : 5 éléments, 0 écart (comparaison refaite sur les copies rangées). Doutes : A retient « solidarité ou responsabilité » et dit l'écart avec « sécurité ou liberté » faible ; B lit r1 et r4 aussi « en creux » du côté de la solidarité, et l'ancienne r2 « moins sûre » (vérification et poursuites absentes du résumé). Aucune lecture concurrente retenue.
- **Relevé** (`releve/`) : 1 élément, 0 écart. Le releveur donne le premier dépôt, au Sénat, comme la clé (même lecture qu'aux vagues précédentes pour un projet de loi).
- **Recoupement** : résultat n° 17, rangé avec les autres (`verifications/recoupement/resultat-17-2026-12-26.md`) ; sa liste sous `vague-18/recoupement/`. Libre sur les trois voies. Trois doutes, hors des essais (section 3).
- **Fidélité** (`fidelite/verif-fidelite-vague-18.md`) : à corriger, une correction (r2) ; points 7 et 8, bloquants, établis ; deux retouches de notes.

### 2. La raison r2 remplacée (`source/en-attente/T46-5801.json`, par `corriger.py` sur `contenu-33/t46/`)

- **Raison du vérificateur, mot pour mot** (92 signes) : « La suspension n'est qu'une possibilité : la mesure est provisoire et n'a rien d'automatique. » Même orateur (Patrick Hetzel, Droite Républicaine), même côté, pôle « aucun » inchangé. C17 : aucun mot de valeur ; C5 et C6 tenus.
- **L'extrait n'enjambe pas l'interruption.** Le vérificateur proposait un extrait sur trois paragraphes (4039996, l'exclamation d'une autre députée 4039997, 4039998), marqué « […] ». Nos outils recopient un extrait d'un seul paragraphe ; aucun extrait du lot ne porte « […] » ; et le cas a un précédent exact (T33 r4, 22 décembre : extrait dans le paragraphe, la partie coupée par l'exclamation d'une oratrice de la fiche citée dans la note). Extrait retenu : le paragraphe 4039996 entier (444 signes), qui finit sur « Les mots ont un sens :… » ; la suite (« …il s'agit d'une mesure conservatoire et sans caractère d'automaticité. », 4039998) est citée dans la note « Raisons ». « Provisoire » rend « à titre conservatoire », dans l'extrait ; « n'a rien d'automatique » rend « ce caractère de possibilité » et le « peut » de l'alinéa cité, dans l'extrait, que la suite dit en toutes lettres.
- **Vérifié par `corriger.py`** : orateur du paragraphe, vote pour au scrutin 5801, groupe. Ordre du compte rendu : l'avis sur l'amendement n° 84 (non adopté, 4038799) vient avant le vote de l'article (4040265).
- **Notes** : « Raisons » (r2 réécrite, forme d'avant citée), « Non établi » (numérotation finale déduite, non lue ; la réserve suffit, point 8), « Suite » (deux changements entre les T.A. 263 et 279, relus sur les deux textes), « Lignes » (« au moins » confirmé par le rapport n° 3481), « Objet » (les amendements n° 588 et 785, adoptés aussi, ne touchent pas la suspension), « Attente » réécrite ; neuves : « Fidélité (vague 18) », « Annotation (vague 18) », « Relevé (vague 18) », « Recoupement ». Titre, lignes, r1, r3, r4, vote, tension : inchangés. Variantes facultatives non prises : titre (la ligne 2 dit déjà « plusieurs indices sérieux ») ; r1 avec « solidarité » (C17) ; r3 avec « pénalités en série » (gain faible).

### 3. Les doutes du recoupement

- **Jour 1 (« mesure contenue ») : sans objet, rien n'empêche le jour 31.** Le recoupement lisait le résultat du 21 décembre, où le jour 1 était T04 (scrutin 6023, le projet de loi entier). T04 est sortie le 22 décembre sans avoir été ouverte (`source/retirees/T04-6023.json`) ; le jour 1 est T35 (scrutin 6229, un autre dossier). Une fiche retirée n'est pas au lot (même lecture qu'à la vague 17 pour T08). Relu ce jour : aucun scrutin du dossier (les 264 du groupe que donne le recoupement) au lot, en attente, dans les cases prévues ni dans la table. D-073 point 6 tenu : T46 est le seul texte du dossier.
- **Doute 2 (l'article tel qu'il sort des amendements adoptés) : levé.** Quatre amendements à l'article sont adoptés avant le vote : n° 588 (scrutin 5799 : le registre des Français établis hors de France ouvert aux agents des organismes de sécurité sociale, hors des lignes), n° 785 (rédactionnel), n° 82 (à main levée : le plancher de l'article L. 731-2, ligne 3), n° 85 (scrutin 5800 : « recours gracieux et contentieux », ligne 3). Les lignes rendent l'article L. 5312-19 du T.A. 263, qui porte les quatre (fidélité, points 3 et 4).
- **Doute 3 (l'article dans le texte final) : levé.** T.A. 279 : mêmes termes, à deux mots près (note « Suite ») ; loi n° 2026-534 ; mesure déclarée conforme selon le rapport n° 3481 (fidélité, point 7).

### 4. Relecture à l'aveugle de la nouvelle r2, prête

- Paquet B d'une seule fiche (le texte et la nouvelle r2, sous son code de la vague 18), tiré par `sous_lot.py` (`{"T46": ["r2"]}`) et `paquets.py` : `contenu-v18b-paquets/annotation/paquet-raisons.md` (scratchpad) ; clé à part, `contenu-v18b-cles/cle-annotation.json` (la raison seule, sans le texte, qui ne change pas). Copies rangées : `vague-18/annotation-reprise/`. Brief : `contenu-v18b-brief-annotation.md`. Comparaison essayée (réponse égale à la clé : 1 élément, 0 écart ; réponse fausse : 1 écart).
- Commande : `python3 -I outils/comparer.py annotation <scratchpad>/contenu-v18b-cles/cle-annotation.json <scratchpad>/contenu-v18b-paquets/annotation/reponses.json`.

### 5. Les outils

- **Dépôt** : `construire.py` (P = 21 et 22) : 33 textes, 0 bloquant, 43 à confirmer ; `lot-test.json`, `fiches.md`, `controles.md` identiques à l'octet ; serveur (`--lancement`, P = 21 et 22) : OK ; `npm run controle` : OK.
- **Copie avec T46 corrigée au jour 31** (`contenu-33/t46/`) : `construire.py` : lot écrit sans bloquant ; sept bloquants de la table entière, ceux de la table du 25 décembre, à refaire à l'entrée (mêmes qu'au trente-deuxième agent). Serveur (`--lancement`, P = 21 et 22, avec et sans `--organes`) : les deux constats attendus ; avec leurs clés, OK. **Nouvelle empreinte, nouvelle clé** : `C18:T46:4ab4f0bc:lignes[0]` (et non plus `ba88cfa4`) ; `C24:lot:-:tension:SR:6` inchangée.
- **La case « remplacement Q »** (essais `contenu-33/tableQ*/`) : gardée et passée en SR sens 0, `planifier.py` trouve un ordre (59 cases, Q au jour 36) et `construire.py` ne donne aucun bloquant, ni sur le lot écrit ni sur la table entière ; passée en T (sens 0 ou 1), de même. Retirée : aucun ordre (trente-deuxième agent). Gardée en SR sens 1 : C23 (trente-deuxième agent). Ce n'est pas encore la table de l'entrée.

### 6. Le vieillissement compté en textes (question de Game design, `docs/etape-6/rapports/textes-vieillissement-titre-game-design.md`, partie 1)

- `ecart33.py` : écart = tiers de n arrondi à l'entier supérieur, moins le côté le moins nombreux ; fenêtres qui finissent aux jours 31 à 57, seuls jours écrits, sans texte nouveau, n ≥ 3, rejets de procédure hors compte ; lot jusqu'au jour 30, puis avec T46.
- **Écart maximal : 1, pour toutes les formes** (phrase fixe, titre « supprimer », objet « amendement » ; objets « résolution » et « article » : 0). Aucune fenêtre à 2.
- Fenêtres 16-43 et 17-44 : six titres « Supprimer », cinq textes à phrase, les cinq parmi les six.

### 7. Où en est le jour 31

- T46 attend la relecture à l'aveugle de la nouvelle r2, puis l'accord de l'orchestrateur. À l'entrée : la case Q (section 5), `planifier.py`, `table_md.py`, `construire.py` (rien à inscrire au registre) et les deux clés (section 5).
- Jour 32 : inchangé (suite 7).

## 26 décembre 2026 (suite 9) — trente-troisième agent Contenu : T46 entrée au jour 31

*Brief de l'orchestrateur : accord pour l'entrée de T46 au jour 31 ; les deux reprises sont rendues, au modèle de relecture ; la case « remplacement Q » est gardée, avec l'autre sens de sa tension (recommandation de Contenu, retenue par délégation). Script : `contenu-33-scripts/entrer46.py` ; sauvegarde des fichiers d'avant : `contenu-33/sauvegarde/` (scratchpad).*

- **Reprises rangées** :
  - annotation à l'aveugle de la nouvelle r2, seule (`verifications/vague-18/annotation-reprise/`) : 1 élément, **0 écart** (comparaison refaite sur les copies rangées). Doutes jugés (A.7 point 10) : la valeur, « aucune des deux » retenue, seconde lecture vers la solidarité écartée par l'annotateur (la raison ne parle que du mécanisme) ; le côté, doute faible, écarté. Aucune lecture concurrente retenue ; note « Annotation (reprise) » ;
  - fidélité de l'extrait court (`verifications/vague-18/fidelite/fidelite-r2.md`) : **juste**, aucune correction ; l'extrait court est gardé (décision de l'orchestrateur) ; note « Fidélité (reprise) ».
- **L'entrée** (`entrer46.py`) : T46 au rang 31 dans `source/lot-source.json`, ajoutée à la fin du fichier (l'ordre du fichier, qui n'est pas trié, est gardé) ; note « Attente » remplacée par « Annotation (reprise) », « Fidélité (reprise) », « Place » et « Entrée » ; fiche retirée de `source/en-attente/` (restent 7260 et T15).
- **Case « remplacement Q »** (`source/cases-prevues.json`) : gardée (une suppression adoptée), passée du sens 1 au sens 0 ; la raison est notée dans son sujet. `planifier.py` la place au jour 36.
- **Outils** : `planifier.py` (ordre trouvé à l'essai 1, 59 cases), `table_md.py`, `construire.py --premier-jour 2026-12-21 --premier-jour 2026-12-22` : 34 textes, **0 bloquant** (lot écrit et table entière), 46 à confirmer (mêmes lignes qu'à l'essai `contenu-33/tableQ/`, dans un autre ordre). `table.json` identique à l'essai, au sujet de la case Q près ; dans `lot-test.json`, les 33 textes déjà au lot sont inchangés, empreinte comprise, et T46 est celle de la copie corrigée (empreinte `4ab4f0bc`). Registre de la phrase fixe inchangé (T46 ne la porte pas ; pas de `--entree`).
- **Clés posées** (29 au total) : `C18:T46:4ab4f0bc:lignes[0]` et `C24:lot:-:tension:SR:6` (D-074 point 5, décision par délégation).
- **Serveur** (`--lancement --comptes`, P = 21 puis 22, avec et sans `--organes`) : **OK**, 34 textes. **`npm run -s controle`** dans `jeu/` : **code 0** (`contenu-33/npm-controle-46.txt`). Pas de vrai démarrage sur une base jetable : il demande un processus détaché, que le brief interdit.
- **Le jour 32 de la table** reste la case « remplacement L » (suppression adoptée), comme le serveur l'exige (suite 6, section 3) ; rien ne la pourvoit dans le stock (suite 6, section 5).

## 26 décembre 2026 (suite 10) — trente-troisième agent Contenu : la vague 19 (jour 32) ; aucun candidat pour la case gardée ; aucune fiche écrite

*Brief de l'orchestrateur (par délégation) : préparer la vague 19 pour le jour 32 ; une à trois fiches en attente si des candidats passent toutes les règles (D-164 et registre compris) ; sinon le dire et proposer la voie la moins coûteuse. Scripts : `contenu-33-scripts/crible33.py` (dérivé de `crible32.py`, tous les amendements adoptés), `crible33b.py` (les autres sortes) ; sorties et détail des pistes : `contenu-v19-crible/` (scratchpad : `crible-adoptes.txt`, `crible-autres-sortes.txt`, `pistes.md`).*

- **Données** : archive des scrutins du 26 décembre 2026 (derniers votes : 18 décembre 2026), celle des cribles des suites 5 et 6.
- **La case gardée par la table** (« remplacement L » : un amendement adopté au titre « Supprimer », la seule sorte que le serveur actuel et nos outils admettent au rang 32, suite 6, section 3) : 13 suppressions adoptées à deux groupes d'orateurs de fond par côté, hors budgets, essais et lot ; toutes déjà lues et écartées (suites 5 et 6). **Aucun candidat.**
- **Sous D-162** (les formes jugées à l'entrée ; la version du serveur part avant le lot du jour 32, D-162 point 2), les sortes qui entreraient au rang 32 (suite 7, section 5) ont été criblées : amendements adoptés d'un autre titre (32 à deux groupes par côté ; reste une seule piste, 6075, « en dernier recours », `verifications/a-traiter.md`) ; articles rejetés (aucun à deux groupes par côté) ; motions (de rejet préalable surtout, procédure) ; résolutions (2) ; textes entiers (19 hors budgets et lot ; la piste qui portait la tension de la case, l'ensemble du projet de loi sur le logement en nouvelle lecture, tombe : dossier plein, mesure contenue ; les autres sont de dossiers pleins, voisins, d'essais, ou déjà jugés « peu sûrs »). Détail : `contenu-v19-crible/pistes.md`.
- **Aucune fiche écrite, aucun paquet.** Nos outils jugent encore le titre et l'objet sur toute fenêtre : un texte du jour 32 qui n'est pas un amendement adopté au titre « Supprimer » y est bloqué (fenêtre 5-32, titre « Supprimer », sous le tiers) ; une fiche d'une autre sorte ne pourrait pas passer « toutes les règles » des outils avant leur portage de D-162.
- **Voie proposée** : porter D-162 dans `construire.py` et `planifier.py` (suite 7, section 7 : 1 à 1,5 jour avec le registre de Back-end), ce que D-162 point 2 demande de toute façon avant le lot du jour 32 ; relancer `planifier.py`, qui ne gardera plus la case « Supprimer » par la règle ; lire ensuite les pistes de `pistes.md`. Si rien ne passe alors, Game design juge l'une des deux voies de second rang : élargir le stock (fenêtre de 24 mois, D-073 point 3) ou accepter une piste faible. Laisser le jour 32 vide n'est pas une voie : le lot ne peut pas sauter un rang (C3), et un texte sauté n'est servi à personne.

## 26 décembre 2026 (suite 11) — trente-troisième agent Contenu : D-162 dans les outils ; le test 15 ; le planificateur ne trouve plus d'ordre

*Brief de l'orchestrateur (accord par délégation pour la voie de la suite 10, étape 1) : porter D-162, précisée par D-164, dans `construire.py` et `planifier.py`, avec le registre de Back-end (branche en revue, worktree `agent-ad2b82bed56b78c07`, `docs/etape-6/rapports/textes-formes-a-l-entree-construit.md`) ; le test 15 côté Python ; la lecture du registre à un seul endroit ; ne toucher ni au lot ni à la table, n'inscrire aucun registre ; puis, si le temps le permet, relancer le planificateur (étape 2) et relire les pistes (étape 3). Travail : `contenu-d162/` (scratchpad).*

- **`outils/entrees.py`** (nouveau) : le seul endroit où nos outils lisent le registre (`lire_entrees`, `lire_registre`, `chemin_du_registre` : `entrees.json` à côté du lot, ou `--entrees`). Il reprend le calcul du serveur, fonction par fonction : clé de formes, phrase (ligne entière, NFC), `entree_passe`, `juger_les_entrees`, `formes_hors_bornes`, la partie C21 du contrôle (`c21` : registre lisible, illisible, absent). Il porte aussi `fenetres_refusees` (le jugement d'une entrée, commun aux deux outils), `registre_du_lot` et `ecrire_entrees` (pour les essais seulement : seul le serveur inscrit) et la mesure de D-164 point 5 (`mesure_du_vieillissement`).
- **Minuscules** : comparées sur tous les points de code (Node 22.24, Unicode 17 ; Python 3.13, Unicode 15.1) : 55 diffèrent, tous hors de l'alphabet latin (U+1C89, U+A7CB à U+A7DC, U+10D50 à U+10D65, U+16EA0 à U+16EB8). `premier_mot_sur` n'admet que U+0000 à U+024F et U+1E00 à U+1EFF ; un autre premier mot bloque dans `construire.py`. Les premiers mots accentués du français (« État », « Œuvre », « Ça ») donnent les mêmes minuscules des deux côtés.
- **Le test 15** (`outils/cas_communs.py <c21-cas-communs.json>`) : 45 cas, 1347 clés de formes, 54 constats de C21 : **tout concorde**, dans l'ordre. Il n'est pas vide : trois mutations (`>=` au lieu de `>` dans `entree_passe`, premier mot sans minuscules, servis non exemptés) donnent 1, 80 et 1 écarts.
- **Sur le vrai lot** (lecture par le code du serveur du worktree, script `contenu-d162/cles-serveur.mts`, nombres seulement) : 31 clés de formes sur 31 identiques ; textes à phrase : 14 au registre de Contenu (`phrase-fixe.json`), 14 pour le serveur, 14 ici, **les mêmes aux mêmes rangs** (le test de concordance du socle, `--phrase-attendue`, passerait) ; C21 avec un socle simulé (registre en mémoire, rien d'inscrit), puis avec deux lignes retirées : mêmes constats que le serveur (1, puis 2).
- **`construire.py`** : avec un registre lisible, C21 du lot écrit est celle du serveur, pour chaque premier jour donné, le jour de jeu étant celui de l'horloge (ou `--jour-de-jeu`) ; un texte dont le jour est ouvert n'est jamais jugé (D-164 point 2) ; les constats du serveur passent en bloquants ou en lignes à confirmer, avec leur explication ; la phrase du registre doit être celle de Contenu ; `--entree` est sans objet. Sans registre (aujourd'hui) : comme avant (le premier mot et l'objet sur toute fenêtre du lot écrit, la phrase à son entrée par `phrase-fixe.json`). Illisible : bloquant. Sur la table entière, chaque case prévue est jugée à son entrée pour ses trois formes (D-162), avec le même calcul que `planifier.py`. La mesure du vieillissement est celle de D-164 point 5, pour les trois formes (elle remplace celle de D-155 point 4).
- **`planifier.py`** : chaque case est jugée à son entrée, pour chaque forme qu'elle porte (`formes_entrent`) ; la règle sur toute fenêtre et l'heuristique des textes entiers sont retirées.
- **Le dépôt ne bouge pas** : `construire.py` refait, vers le scratchpad, un `lot-test.json` et un `fiches.md` identiques à l'octet à ceux du dépôt ; `table.json`, `table.md`, `controles.md` et `phrase-fixe.json` ne sont pas réécrits. Vieillissement (D-164 point 5, fenêtres qui finissent aux jours 32 à 58) : écart maximal 1 pour les trois formes ; aucun écart de deux.
- **Ce que l'outil porté dit de la table actuelle** (rangée sous l'ancienne règle) : **8 cases prévues n'entreraient pas** (jours 35, 37, 41, 42, 46, 49, 51, 55), toutes par l'objet « amendement », sur des fenêtres comptées sur les seuls jours déjà placés. Exemple vérifié à la main : jour 35, fenêtre 27-54 comptée sur 27 à 35.
- **Étape 2, le planificateur relancé** (copie, `contenu-d162/table-d162.json` non écrit) : **aucun ordre** (6000 essais). Une recherche complète avec retour arrière (`contenu-d162/dfs-planifier.py`) le confirme : **aucun ordre n'existe** pour les 25 cases prévues ; on ne va pas plus loin que le jour 35. Cause isolée : sans l'objet « amendement » jugé à l'entrée (titre, phrase et objet « texte » gardés), un ordre se trouve tout de suite ; avec l'objet seul, aucun. Le mécanisme (premier essai du planificateur, bloqué au jour 36) : la fenêtre qui commence au jour 27 (2 adoptés, 4 rejetés parmi les amendements, un tiers exact) refuse un amendement rejeté ; celle qui commence au jour 31 (2 adoptés, 1 rejeté) refuse un amendement adopté. Deux fenêtres de longueurs différentes demandent des côtés opposés : aucun amendement n'entre. Une forme portée par presque tous les textes rencontre ce verrou souvent ; la phrase, rare, presque jamais.
- **Étape 3, les pistes du jour 32 relues avec l'outil porté** (sur le lot écrit, premier mot nouveau) : entrent au rang 32 l'amendement adopté, l'article rejeté, le texte entier (les deux issues), la résolution rejetée, la motion (les deux issues), et la suppression adoptée ; sont refusés l'amendement rejeté, l'article adopté, la résolution adoptée et la suppression rejetée ; parmi les amendements à un premier mot déjà au lot, 14 combinaisons (mot, issue) sur 30 entrent. La case gardée (suppression adoptée) entre ; la piste 6075 (amendement adopté, premier mot nouveau) entre ; les textes entiers restants entrent. Les pistes restent celles de la suite 10, aussi faibles ; la règle des formes ne les arrête plus au jour 32, mais le verrou du jour 36 arrête le plan.
- **Contrôles** : `cas_communs.py` : tout concorde ; `construire.py` vers le scratchpad (P = 21 et 22) : 34 textes, 0 bloquant sur le lot écrit, les 8 bloquants de la table entière ci-dessus ; serveur `--lancement` (P = 21 puis 22, avec `--confirmations` et `--organes`) : OK ; `npm run -s controle` : code 0.
- **Reste** : l'avis de Game design sur le verrou (étape 4, par l'orchestrateur) ; puis relancer `planifier.py` et refaire la table (avec l'accord de l'orchestrateur) ; les déclarations (`--deplacements`, `--sautes`, `--retraits`) restent à l'outil du serveur, `construire.py` ne les lit pas.

## 26 décembre 2026 (suite 12) — trente-troisième agent Contenu : les options (b) et (d) de Game design essayées (scratchpad seulement)

*Brief de l'orchestrateur : avis de Game design sur le verrou de la suite 11 (`orch-textes-forme-courante-game-design.md`, scratchpad, hors du dépôt), qui recommande (b) (une forme n'est jugée à l'entrée que sur les fenêtres de 28 jours complètes ; la mesure, la condition du décalage et la note du serveur lisent les fenêtres complètes et celles qui finissent dans les 7 jours après le dernier jour écrit), second choix (d) (juger les fenêtres dont au moins trois semaines sont écrites). Essais dans le scratchpad seulement ; rien dans les outils ni la table tant que la décision n'est pas inscrite. Script : `contenu-d162/options.py` ; résultats : `contenu-d162/options-resultats.json`, ordres trouvés : `contenu-d162/options-resultats-ordre-b.json`, `-ordre-d.json`.*

- **Lectures essayées**, pour une case placée à la fin (rien n'est écrit après elle) : (b) la seule fenêtre complète, celle qui finit à son jour ; (d) les fenêtres qui contiennent son jour et dont au moins 21 jours sont écrits (débuts de p − 27 à p − 20). Les trois clauses de D-155 point 1 sont gardées ; toutes les autres contraintes du planificateur (C20, C24, C25, `jour_min`) aussi.
- **Recherche complète** (retour arrière, cases identiques sur tout ce que lit le planificateur essayées une fois) :
  - lecture actuelle : aucun ordre, recherche épuisée (107 215 nœuds), pas plus loin que le jour 35 (suite 11) ;
  - **(b) : un ordre existe**, trouvé tout de suite (46 nœuds), les 25 cases placées, jusqu'au jour 56 ;
  - **(d) : un ordre existe**, trouvé tout de suite (48 nœuds), jusqu'au jour 56.
- **La table actuelle** (cases prévues jugées à leur entrée, dans l'ordre des jours) : lecture actuelle 8 refusées (jours 35, 37, 41, 42, 46, 49, 51, 55) ; **(b) : 0** ; **(d) : 0**.
- **Vérification 1 de Game design** (le plan des jours 32 à 35 place-t-il chaque amendement du côté minoritaire de ses trois amendements précédents, dans les 27 jours d'avant ?) : **oui**. Sous la lecture actuelle, les 3598 plans des jours 32 à 35 que la recherche atteint (les 10 794 amendements où les trois précédents existent) : tous du côté minoritaire, comme l'arithmétique de Game design le dit. La table actuelle, rangée sous l'ancienne règle : ses 4 amendements des jours 32 à 35 aussi (4 sur 4). Dans les ordres trouvés sous (b) et (d), la part est de 15 sur 24 et de 17 sur 24 (le hasard donnerait environ la moitié ; un seul ordre chacun, donc une indication, pas une mesure).
- **Vérification 2** : la recherche complète trouve un ordre avec (b) et avec (d) : **oui** pour les deux.
- **Réponse rendue à l'orchestrateur, pour l'ensemble : « risque : oui »** (la vérification 1 confirme le risque décrit par Game design sous la lecture actuelle ; la vérification 2 n'en montre pas).
- **La mesure sous (b)** (fenêtres complètes du lot écrit, et celles qui finissent aux jours 32 à 38) : écart maximal 1 pour les trois formes ; aucun écart de deux.
- **Coût de (b) pour nos outils** : `entrees.py`, la fenêtre jugée (un paramètre dans `fenetres_refusees` : seules les fenêtres complètes), la mesure (fenêtres complètes et 7 jours après, au lieu de 27) et l'écart maximal par forme que D-166 point 2 met dans les cas communs ; `planifier.py`, rien de plus (il appelle la même fonction) ; `construire.py`, la ligne du vieillissement et les en-têtes ; le test 15, relancé sur les nouveaux cas communs de Back-end (et ses nouveaux champs). Environ une heure de code et d'essais une fois les cas communs refaits, puis la table refaite (`planifier.py`, `table_md.py`, `construire.py`), avec l'accord de l'orchestrateur.

## 26 décembre 2026 (suite 13) — trente-troisième agent Contenu : D-170 dans les outils ; le plan refait dans le scratchpad, ses deux contrôles

*Brief de l'orchestrateur : (b) décidée (D-170, corrigée ensuite ; points 2, 3 et 7) ; la porter dans les outils et committer ; ne pas refaire la table (attendre les nouveaux cas communs et le test 15) ; préparer le plan sous (b) dans le scratchpad, en replaçant aussi les jours placés sous la lecture abandonnée ; préparer les deux contrôles du point 7 ; ranger les sources de D-170 dans `notes/d170/`. Travail : `contenu-d162/` (scratchpad).*

- **Sources rangées** : `notes/d170/`, neuf fichiers copiés sans modification depuis le scratchpad (rapports de Contenu, avis et compléments de Game design, relectures de Cohérence et du Vérificateur) ; commit `607813c8`.
- **Outils** (commit `607813c8`) : `entrees.py` juge à l'entrée les seules fenêtres complètes (`fenetres_refusees`, paramètre `limite` : du jour 1, au plus tard au dernier jour écrit ; pour des textes qui entrent ensemble, aucune fenêtre ne contient un entrant d'un rang plus grand, ce que Game design écrit dans ses précisions, partie 4) ; moins de 28 jours placés : rien n'est jugé ; la mesure lit les fenêtres complètes et celles qui finissent dans les 7 jours après le dernier jour écrit (`JOURS_APRES`) ; `memes_comptes_des_formes` reprend l'échange du serveur sur toutes les fenêtres ; le registre se lit au format revu (clé `rangEntree`, commit `cafc472a` de la branche du serveur : l'ancien format y est illisible, comme pour le serveur, vérifié des deux côtés). `construire.py` (table entière, phrase avant le socle) et `planifier.py` suivent les mêmes fenêtres. Six petits essais inventés (`contenu-d162/essais-d170.py`) passent. Le test 15 attend les nouveaux cas communs : ceux de `cafc472a` précèdent D-170 (et portent l'écart par forme de D-166 point 2, pas encore lu ici).
- **Contrôles du commit** : `construire.py` vers le scratchpad (P = 21 et 22) : 34 textes, **0 bloquant** (lot écrit et table actuelle), lot et fiches identiques à l'octet ; mesure : écart maximal 1 pour les trois formes ; serveur `--lancement` (P = 21 et 22, confirmations, organes) : OK ; `npm run -s controle` : code 0.
- **Les jours pas encore en ligne** : la branche de mise en ligne (locale, commit du 25 décembre) porte les jours 1 à 27, identiques au lot (mêmes textes, mêmes empreintes). Pas encore en ligne : les jours écrits 28 à 31, et les 25 cases prévues.
- **Le plan refait** (`contenu-d162/table-d170.json` et `.md` ; la table du dépôt n'est pas touchée) : les quatre jours écrits 28 à 31, rejugés à leur entrée sous D-170 dans l'ordre des jours, passent (formes et toutes les règles du planificateur) : ils gardent leur place. `planifier.py` trouve un ordre à l'essai 1 (59 cases) ; 16 des 25 jours prévus gardent la case de la table actuelle. `construire.py` sur ce plan : 0 bloquant.
- **Contrôle 1 de D-170 point 7, le côté prévisible** (jours 28 à 56, `contenu-d162/controles-plan.py`, `controles-plan-d170.json`) :
  - côté minoritaire des trois textes précédents du même type : 16 sur 27 (le hasard donne la moitié environ) ;
  - **contraire du texte précédent du même type : 21 sur 28 (75 %)** ;
  - côté imposé par une règle (l'autre issue serait refusée) : 5 sur 29, tous par la règle des formes.
  - Références : les jours 2 à 27, déjà en ligne, sous les anciennes règles : 16 sur 23 (70 %) pour « contraire du précédent ». Quarante autres graines du planificateur, sous D-170 : de 29 % à 72 %, médiane 59 % ; la graine du planificateur (75 %) est au-dessus de toutes.
  - **Lecture de Contenu : risque.** L'indice « le contraire du précédent du même type » dépasse, sur le plan tiré, les deux tiers que la règle des formes tolère, et il le dépassait déjà sur les jours en ligne. Un autre tirage le ramène près de la moitié, mais choisir un tirage pour son effet sur un indice s'écarte de l'ordre « tiré au hasard » de D-028 : c'est à Game design.
- **Contrôle 2, la confirmation de D-164 point 4 refaite sur le plan** : pour chaque fin de lot possible, du jour 31 au jour 56, les fenêtres complètes et celles qui finissent dans les 7 jours après, comptées sur les jours jusqu'à cette fin : **aucun écart de deux, pour aucune des trois formes** (écart maximal 1). **Confirmation : oui.** Limite : une case prévue ne porte de premier mot que pour une suppression ; les premiers mots des autres cases seront à mesurer quand leurs fiches seront écrites.

## 26 décembre 2026 (suite 14) — trente-troisième agent Contenu : D-171 dans les outils ; la règle de graine, écrite avant le tirage

*Brief de l'orchestrateur : D-171 (l'ordre tiré au hasard reçoit une vérification de plus, fixée avant le tirage ; source : l'avis de Game design, `notes/d171/orch-textes-indice-cote-gd.md`) ; écrire la règle de graine ici avant de tirer ; porter la vérification dans les outils avec ses essais ; relancer le test 15 sur les 63 cas communs du commit `5770f29b` ; tirer, puis refaire sur l'ordre admis les deux contrôles de D-170 point 7 et la confirmation de D-164 point 4. Ajout en cours de passe : D-170 point 2 précisé pour les textes qui entrent ensemble (lecture du constructeur, `docs/etape-6/rapports/textes-entrent-ensemble-game-design.md`) : aligner les outils avant le test 15.*

### 1. La règle de graine et la vérification, fixées avant tout tirage (écrites avant que l'outil existe ; aucune graine ci-dessous n'a été lancée)

- **Graines déjà vues, jamais reprises** : 20261220 (le planificateur ; plan refait sous D-170, écarté par D-171 point 4) ; 0 à 39 (`contenu-d162/graines.py`) ; 1 à 20 (`contenu-d162/indices.py`, dont le tirage « proche du hasard », `table-proche.json`, exclu par D-171) ; 4417 (`outils/paquets.py`, autre usage). Les recherches complètes n'ont pas de graine. Recherche faite dans `outils/` et `contenu-d162/` : aucune trace des graines 20261221 à 20261240.
- **La règle** (l'exemple de Game design, condition 3 : « la première après toutes celles déjà essayées ») : les graines **20261221, 20261222, …, 20261240**, dans cet ordre, une par une ; 20 au plus.
- **L'ordre d'une graine** : celui que donne `planifier.py` tel que commité sous D-170 (commit `607813c8`), avec cette graine à la place de 20261220 : 6000 essais (`PLANIFIER_ESSAIS` non posé), le premier ordre complet qui tient toutes les autres règles (D-097 point 1, D-028, tensions, commissions, formes à l'entrée, `jour_min`) ; les jours écrits 1 à 31 gardent leur place. Une graine qui ne donne aucun ordre compte parmi les 20. Le code qui fait tourner les graines ne doit rien changer à l'ordre d'une graine : contrôle de non-régression sur la graine déjà vue 20261220 (même table, à l'octet, que `contenu-d162/table-d170.json`).
- **Le premier ordre admis est gardé**, quelle que soit sa place dans la borne ; les graines suivantes ne sont pas lancées. Si aucune des 20 n'est admise : rien n'est pris, retour à Game design (D-171 point 2).
- **La vérification** (Game design, conditions 1, 2 et 4 ; D-171 point 2) :
  - la suite : les jours de la table, du rang 1 au dernier (jours écrits, puis cases prévues), chacun avec son côté (adopté ou rejeté ; un rejet de procédure est un rejet : c'est ce que le joueur voit ; aucun dans le lot ni dans les cases) ; un jour sauté n'est pas un soir (ni compté, ni « soir d'avant ») ; les textes de l'entrée ne sont pas des soirs ;
  - **indice A, « contraire du soir d'avant »** : pour un soir qui a au moins un soir avant lui, il tombe juste si son côté est l'opposé de celui du dernier soir avant lui ;
  - **indice B, « minoritaire des trois soirs d'avant »** : pour un soir qui a au moins trois soirs avant lui, il tombe juste si son côté est le moins nombreux des trois derniers soirs avant lui ;
  - tous types confondus (condition 1 de Game design) ; les soirs d'avant peuvent être en ligne ;
  - **les périodes** : chaque fenêtre de 28 rangs consécutifs entièrement dans la table (du rang d au rang d + 27, d ≥ 1) ; ses soirs comptés sont ceux qui ne sont pas encore en ligne (rang plus grand que le dernier rang en ligne : 27 aujourd'hui, branche de mise en ligne au commit `5144f103`) ; une période qui compte moins de 14 soirs pas encore en ligne n'est pas jugée ;
  - **la borne** : pour chaque indice et chaque période jugée, avec n les soirs comptés où l'indice s'applique et j ceux où il tombe juste, l'écart ⌈n/3⌉ − min(j, n − j) vaut 0 (au moins un tiers et au plus deux tiers, en entiers ; un tiers exact suffit) ;
  - **à la mesure de chaque lot** (D-171 point 3), les mêmes comptes, sur la table du moment et les soirs pas encore en ligne au moment du lot ; l'écart s'y compte comme pour une forme ; retour à Game design dès un écart de deux. Provisoire pour les fenêtres une fois des soirs mis en ligne, et pour un retrait ou une entrée au milieu du lot (pas revérifiés sur le moment) : Game design le dit à sa prochaine passe (D-171 point 3).
  - Dernière en priorité : elle ne s'applique qu'à un ordre complet, déjà admis par toutes les autres règles ; elle ne vide jamais un soir (elle refuse un ordre entier, jamais une case).
- **Le déroulé** (D-171 corrigée, points 2 et 4) : le test 15 d'abord, sur les nouveaux cas communs ; puis le tirage, pas avant la confirmation par Game design de la règle d'échec ci-dessous (transmise par l'orchestrateur). Cette vérification est inscrite ici par un commit daté avant le tirage ; elle n'est plus retouchée une fois qu'un ordre a été vu (tout changement revient à Game design et s'écrit au journal). Chaque graine essayée est notée ici, avec son seul résultat (admise ou non). Si l'un des deux contrôles de D-170 point 7 échoue sur l'ordre admis, personne ne tire de nouveau : le point revient à Game design.

### 2. La vérification, forme finale, fixée avant tout tirage (second commit daté ; D-171 dans sa forme finale, points 2 à 4 ; confirmations de Game design, `notes/d171/orch-d171-confirmations-gd.md`)

Elle complète la partie 1 sans rien en retirer ; aucune graine de la règle n'a été lancée. Le code est `outils/tirage.py` (chargé par `planifier.py`), commité avec cette partie.

- **Un ordre est admis s'il passe les deux** (`tirage.admis`) :
  1. **le côté** (`verifier_le_cote`), tel qu'écrit en partie 1 : indices A et B, tous types confondus ; chaque fenêtre de 28 rangs entièrement dans la table ; ses soirs pas encore en ligne (rang plus grand que 27) ; moins de 14 : pas jugée ; écart 0 pour chaque indice ;
  2. **la confirmation de D-164 point 4** (`confirmer_d164`, D-171 point 2, quatrième tiret), pour celles des trois formes que l'ordre connaît : **l'objet du vote et la phrase fixe** (le premier mot du titre n'y est pas lu : une case prévue ne le porte pas, sauf une suppression, et il se mesure à part) : à chaque fin de lot possible L, du dernier jour écrit (31) au dernier jour de la table, les fenêtres de la mesure (D-170 point 3 : [d, d + 27], d de 1 à L + 7 − 27), comptées sur les jours jusqu'à L, sans les jours sautés ; l'écart comme pour une forme (rien sous trois textes) ; **aucun écart de deux**.
- **La suite lue** (`planifier.jours_de_la_verification`) : les 31 jours écrits, puis les cases placées, rangs 1 à N ; le côté de chacun (l'issue de la case) ; ses formes comme celles du serveur (l'objet ; la phrase pour un texte qui la porte et pour une case de suppression) ; aucun jour sauté.
- **Le tirage** : `python3 -I planifier.py ../source/cases-prevues.json ../source/lot-source.json <sortie> --d171 20261221 --en-ligne 27` : les graines 20261221 à 20261240, dans l'ordre ; l'ordre d'une graine est celui du planificateur (6000 essais, premier ordre complet ; le code qui fait tourner les graines rend, pour la graine déjà vue 20261220, la table `contenu-d162/table-d170.json` à l'octet : non-régression faite, graine qui n'est pas candidate) ; chaque graine essayée est écrite avec son seul résultat, « admise » ou « non admise » ; la première admise est écrite, les suivantes ne sont pas lancées ; aucune : rien n'est écrit (code 2), retour à Game design.
- **À part, sur l'ordre admis** (D-171 point 4) : la confirmation de D-164 point 4 pour le premier mot du titre, sur les jours écrits, par oui ou par non (la mesure du vieillissement de `construire.py`) ; les deux lignes de D-170 point 8 et de D-164 point 6 attendent ce oui. Si un contrôle échouait sur l'ordre admis : personne ne tire de nouveau ; retour à Game design par l'orchestrateur (une erreur d'outil se corrige sans changer la règle, et l'on reprend à la graine suivante).
- **La mesure de chaque lot** (D-171 point 3 ; remplace la ligne provisoire de la partie 1) : `construire.py --en-ligne R` (`tirage.mesurer_le_cote`) : sur le lot écrit, les fenêtres de D-170 point 3, deuxième tiret ; tous les soirs y comptent, ceux déjà en ligne compris, sauf un jour sauté ; l'écart comme pour une forme ; dès un écart de deux dans une fenêtre qui compte au moins un soir pas encore en ligne : retour à Game design ; une fenêtre toute en ligne est notée, sans plus. `construire.py` signale aussi un texte écrit qui n'a pas l'issue de sa case dans la table (D-171 point 3 : le remplaçant d'une case est pris d'abord parmi les textes de son issue, après la priorité des tensions, D-097 point 1).
- **Le test 15 d'abord** : le tirage attend le fichier final des cas communs (le cas de D1 de la seconde revue, trois cas de Game design, la clé `declarations`) et le test 15 vert dessus.

### 3. Les outils (avant le tirage)

- `entrees.py` : le jugement à l'entrée suit le serveur en rangs, avec la borne du constructeur (D-170 point 2, précisé : pour chaque texte qui entre, le plus grand du dernier rang des textes qui n'entrent pas et du sien ; un texte du groupe de rang plus grand ne compte pas, et sous la borne compte comme placé) et la correction D1 de la seconde revue (un rang déjà occupé avant la passe reste placé, même si son texte est rejugé : les rangs des lignes du registre dont le texte est encore un texte du jour entrent dans la borne ; le rang retiré puis remplacé dans la même passe attend le code du constructeur) ; la note « entrée rejugée » pour un rejet de procédure qui a changé, comme le serveur ; la note « écart de deux textes ou plus » et `ecarts_maximaux` (`ecartsMaximaux`) ; l'écart vaut 0 sous trois textes (`ecartDeForme`) ; `premier_mot_sur` admet les diacritiques combinants (U+0300 à U+036F, sans casse dans les deux langages, vérifié sur Python 3.13 et Node : cas commun d'un titre en NFD).
- `cas_communs.py` : le nouveau format (lot de base et textes récrits, registre en objet, écart maximal par forme). **Sur les 63 cas du commit `5770f29b` : tout concorde** (348 clés, 584 écarts par forme, 79 constats). Ce n'est pas encore le test 15 final.
- `tirage.py` (nouveau), `planifier.py` (`--d171` et `--graine`), `construire.py` (`--en-ligne`, le signalement d'issue) ; `essais_tirage.py` (nouveau) : 27 petits essais inventés, tous passent (la borne des textes qui entrent ensemble et D1, la note d'écart, la borne en entiers, le seuil de 14 soirs, le jour sauté, la confirmation, le tirage et son journal, la mesure, le signalement d'issue, le planificateur). Les six essais de D-170 (`contenu-d162/essais-d170.py`) passent toujours.

### 4. Le test 15, sur le fichier final des cas communs (avant le tirage)

- **Le fichier** : `jeu/tests/socle/c21-cas-communs.json` de la branche du serveur au commit `2ceb7efd` (identique à celui de `9c7b5d96` : la sonde de D1, seule, rejugée et retirée ; les trois cas de Game design ; la clé `declarations`) : 70 cas, lot de base de 40 jours.
- **Alignements faits avant** : le registre garde le premier jour (`premierJour`, commit `322b90a0`, seconde revue D6 : une clé de plus, exigée, date valide ; un autre premier jour bloque C21, « premier jour différent du registre ») ; la borne des fenêtres complètes compte aussi les rangs des lignes du registre et ceux que la déclaration retire dans la passe, s'ils portent un texte du jour (commit `9c7b5d96`, D1 ; ma première version, « une ligne dont le texte est encore un texte du jour », diffère du serveur dans un cas, corrigée) ; `cas_communs.py` ne rejoue pas la déclaration (elle se fait avec l'outil du serveur) : il lit le registre qu'elle donne et compte comme placés les rangs qu'elle retire, comme l'en-tête du fichier le prévoit.
- **Résultat : tout concorde** (70 cas, 395 clés de formes, 651 écarts par forme, 92 constats de C21). Deux mutations vérifient que le fichier départage : sans les rangs retirés, 1 écart ; avec l'ancienne borne (sans les rangs déjà placés), 2 écarts. Les 27 essais inventés et les six essais de D-170 passent.
- **Contrôles** : `construire.py` (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, lot et fiches identiques à l'octet ; serveur `--lancement` : OK ; `npm run -s controle` : code 0.

### 5. Le tirage (26 décembre 2026, 22 h 28 UTC ; « tu peux tirer » de l'orchestrateur ; règle et vérification inchangées depuis les commits `5068a95a` et `5bb6814e`)

Commande : `python3 -I planifier.py ../source/cases-prevues.json ../source/lot-source.json <scratchpad>/table-d171.json --d171 20261221 --en-ligne 27`. Chaque graine essayée, avec son seul résultat :

- graine 20261221 : non admise
- graine 20261222 : **admise** (premier ordre admis, gardé ; les graines 20261223 à 20261240 ne sont pas lancées)

### 6. Sur l'ordre admis (détail des comptes : `notes/d171/contenu-d171-tirage.md`)

- Les jours écrits gardent leur place ; les jours 28 à 31, rejugés à leur entrée, passent.
- La vérification de D-171 : admis (écart 0 partout, 16 fenêtres jugées). Le contrôle du côté de D-170 point 7 (par type, pour comparaison avec le plan écarté) : près de la moitié pour les deux indices ; 2 soirs sur 29 où une règle impose le côté.
- La mesure du côté sur le lot écrit : écart maximal 0.
- **Confirmation de D-164 point 4 : oui** (formes connues, dans la vérification ; recomptée sur les trois formes, écart maximal 1) ; **premier mot du titre sur les jours écrits : oui** (écart maximal 1). Les lignes de D-170 point 8 et de D-164 point 6 peuvent partir, pour ce qui dépend de Contenu.
- **La table du dépôt est refaite** (`table.json` ; `table.md` par `table_md.py` ; `controles.md` par `construire.py --en-ligne 27`) : 59 cases ; lot et fiches inchangés ; `construire.py` : 0 bloquant.
- Le dernier commit du constructeur est `2ceb7efd`, celui du test 15 (orchestrateur) : rien à refaire.
- `FORMAT.md`, partie 7 : le registre des entrées décrit (les textes proposés par le constructeur dans ses trois rapports, fondus, et ce que demande son dernier rapport : `premierJour`, obligatoire, que les outils de Contenu lisent et écrivent ; la borne des rangs déjà placés ; les déclarations ; l'import ; les cas communs).

### 7. Après la fusion du registre d'entrée (commit `30b2eab9` ; D-166 point 1, précisé le 26 décembre : D3 défait)

- **Le test 15, refait sur les 72 cas communs de `30b2eab9`** (deux cas nouveaux : `8-decalage-de-l-autre-cote`, accepté, et `8-decalage-de-l-autre-cote-refuse`, refusé par la condition C) : **tout concorde** (402 clés, 669 écarts par forme, 97 constats de C21). Copie du fichier lu : `contenu-d162/ctl171/c21-cas-communs-30b2eab9.json` (scratchpad), identique à `jeu/tests/socle/c21-cas-communs.json` de la branche.
- **Aucun outil à aligner** : les outils de Contenu ne rejouent pas les déclarations (l'outil du serveur les applique) ; ils lisent le registre qu'elles donnent et les rangs retirés. La règle du décalage (distance au rang d'entrée seule ; passage de l'autre côté en une déclaration, sous C ; second décalage après un retrait, d'un rang depuis sa ligne, par une chaîne jusqu'à la case) n'y est écrite nulle part.
- **`FORMAT.md`, partie 7** : la phrase « un décalage est à un rang de sa ligne… » est remplacée par la règle ci-dessus (`textes-formes-a-l-entree-corrections-3.md`, « À reporter dans FORMAT.md ») ; une ligne nouvelle, « La mise en ligne des textes, deux gestes de plus » : avant le socle, la valeur de `PREMIER_JOUR` chez l'hébergeur est confirmée ; après la mise en ligne, le journal dit « textes importes » (ou « textes inchanges »), et non « textes refuses » (troisième revue, `textes-formes-a-l-entree-revue-3.md`) ; renvoi à la règle d'exploitation de D-166 point 3, qui s'y écrit aussi.
- **Ce que ces notes disent de `PREMIER_JOUR`** : `2026-12-22` dans la composition proposée du lot de lancement (21 décembre) et « Premier jour : 22 décembre » dans l'état du 25 décembre ; aucune ligne ne dit l'avoir lue chez l'hébergeur ; tous les contrôles du serveur tournent avec le 21 et le 22 décembre.

## 27 décembre 2026 — trente-quatrième agent Contenu : jours 32 à 36, le crible élargi ; aucune fiche écrite

*Brief de l'orchestrateur : préparer les textes au-delà du jour 31 (au moins 14 jours devant soi après l'envoi à Apple) ; choisir et rédiger les fiches des jours 32 à 36 selon toutes les règles, sans rien entrer au lot ni au serveur, sans lancer les vérifications du modèle de relecture (D-071), en 60 minutes. Script : `contenu-34-scripts/crible34.py` ; sorties et pistes : `contenu-34/` (scratchpad : `crible-adoptes.txt`, `crible-rejetes.txt`, `pistes.md`, `ctl/`).*

- **Les cases** (table du tirage de D-171) : les cinq sont des amendements ; quatre adoptés (jours 32, 33, 34, 36), un rejeté (jour 35). Aucune n'a de texte propre : le candidat du jour 33 (7880) est déjà écarté deux fois (il se lit « indépendance ou ouverture »).
- **Crible élargi** (deux groupes d'orateurs de fond par côté dans le passage, 250 signes au lieu de 300, quatre groupes possibles, orateurs à trois raisons retirés, numéro déjà cité ici compté comme lu) :
  - adoptés : 168 ; aucun neuf hors budgets, dossiers pleins et essais ; 4 neufs dans les budgets, tous écartés (règle (a) de la ligne 106 pour deux, un tableau d'équilibre, un amendement du Gouvernement non lu). **Le stock des amendements adoptés est épuisé à ce critère, pour les quatre cases adoptées.**
  - rejetés : 709 ; 75 neufs hors budgets, 16 dans la sécurité sociale 2027. Trois lus vite (8969, 5876, et le survol des 15 autres de la sécurité sociale 2027) : aucun ne se lit proprement « solidarité collective ou responsabilité individuelle » dans le sens de la case. Le reste est à lire (liste dans `contenu-34/pistes.md`).
- **Aucune fiche écrite, aucun paquet.** Lot, table, registre de la phrase et confirmations inchangés.
- **Contrôles** : `construire.py` vers le scratchpad (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques à ceux du dépôt ; `cas_communs.py` sur `jeu/tests/socle/c21-cas-communs.json` : 72 cas, tout concorde ; `npm run -s controle` : code 0 (« aucun registre ; C21 juge le lot entier »).
- **Ce qui rouvrirait les cases adoptées** (pas à Contenu de choisir ; détail dans `pistes.md`) : un crible sur toute la discussion de l'article dans la séance ; les votes à partir du 5 janvier (C26) ; une nouvelle table qui change l'objet d'une case (mesure de D-171 point 3).

## 27 décembre 2026 — trente-cinquième agent Contenu : jours 32 à 36 par la voie 1 ; aucune fiche écrite

*Brief de l'orchestrateur : finir de lire les pistes laissées par la trente-quatrième passe, puis ouvrir la voie 1 (les orateurs de toute la discussion de l'article dans la séance, sous les conditions de Game design et de Juridique : même objet, même séance et même discussion, nom propre, passage large noté pour la fidélité, mots publiés vérifiés) ; voies 2 et 3 fermées ; fiches éventuelles dans `source/en-attente/`, rien au lot ; 80 minutes. Scripts : `contenu-35-scripts/` (scratchpad : `crible35.py`, `crible35b.py`, `cles35.py`, `voir35.py`, `voir35b.py`, `objet35.py`) ; sorties et pistes : `contenu-35/` (`pistes.md`).*

- **Un défaut du crible de la passe précédente** : `crible34.py` comptait le dossier vide comme un dossier du lot ; plusieurs textes du lot n'ont pas de dossier dans l'index, donc tout vote sans dossier (presque tous ceux de 2024-2025) passait pour « dossier plein » et était écarté. `outils/stock.py` n'a pas ce défaut (il retrouve le dossier par le titre). Corrigé par `cles35.py`, même méthode :
  - rejetés non lus : 431 au lieu de 91 ; 297 hors budgets (dont 122 du dossier du jour 30 et 19 du jour 31) ;
  - adoptés non lus : 46 au lieu de 4 ; 15 hors budgets, tous lus par la présentation de l'amendement : aucun ne se lit dans la tension et le sens d'une case adoptée.
- **Voie 1** : `crible35.py` (discussion de l'amendement, de la discussion commune qui le nomme et de l'article ; mêmes exclusions qu'au passage étroit) : adoptés 34, dont 10 non lus hors budgets ; rejetés 124, dont 53. `crible35b.py` (votes que seule la discussion commune ouvre) : 13 adoptés et 171 rejetés après exclusions.
- **Lus et écartés** (raisons dans `contenu-35/pistes.md`, section 3) : 1691, 1678, 1700, 3009 (L sens 0 possible ; pas de raison contre en nom propre sur ce vote-là, ou C13 impossible) ; 2439 (même objet manqué) ; 1294 (se lit T ; sort probablement renversé ensuite, à vérifier si on y revient) ; 5448, 5459, 4612 (ne se lisent pas SR) ; 6500, 5938 (un seul groupe contre en nom propre) ; 182 (retraites : sort probablement renversé en partie par la suspension votée en décembre 2025, D-073 point 7 ; orateurs vus, débat non lu en entier) ; 529 présentations de rejetés imprimées et filtrées pour la case du jour 35 (dont 239 du dossier du jour 30, filtrées par mots seulement).
- **Seuil abaissé à 150 signes** (`crible35s.py`) : première sorte, un seul vote neuf (1771, déjà écarté) ; seconde sorte, 32 présentations de plus, dont 3663 (se lit SR sens 0 ; écarté : les présentations sont dans la séance de l'après-midi, et la séance du vote n'a qu'un groupe pour en nom propre).
- **1214 écarté, à exclure** : vote adopté de « État ou privé » sens 0, quatre groupes en nom propre dans la discussion commune ; mais son sujet, ses raisons et son issue sont écrits dans `docs/etape-6/video-exemple-clivant.md`, que le porteur a lu. À proposer à l'orchestrateur : inscrire son dossier dans `EXCLUS_DOSSIERS` de `outils/stock.py` (non fait : outil hors du brief).
- **Exclusion faite** (décision de l'orchestrateur, par délégation, 27 décembre 2026) : `DLR5L17N51516` inscrit dans `EXCLUS_DOSSIERS` de `outils/stock.py`, avec sa clé par le titre (codée, ses votes n'ayant pas de dossier dans l'open data) ; commentaire sans le sujet. Vérifié : le vote écarté est bien exclu (5 votes du dossier). Levée : seulement sur décision écrite de l'orchestrateur.
- **Mots publiés** (condition 5 de Juridique) : ni `jeu/textes/FORMAT.md`, ni les écrans (`jeu/src`, `jeu/web`, `jeu/pages`, `jeu/public`), ni `docs/produit.md`, `docs/vision.md`, `docs/onboarding.md` ne disent que les raisons viennent « des explications de vote » ou « juste avant le vote ». Le registre de méthode n'est pas écrit (D-171 point 6).
- **Aucune fiche écrite, aucun paquet.** Lot, table, registres et confirmations inchangés ; `source/en-attente/` inchangé.
- **Contrôles** : `construire.py` vers le scratchpad (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques à ceux du dépôt ; `cas_communs.py` : 72 cas, tout concorde ; `npm run -s controle` : code 0.
- **Ce qui reste à lire** : pour le jour 35, les 63 rejetés des lois de financement de la sécurité sociale, en entier (présentations dans `contenu-35/objets-plfss.txt` ; la plupart portent sur des recettes) ; pour les cases adoptées, les 31 adoptés dans des budgets, sous D-073 points 5 et 7 (la plupart tombent : premières parties rejetées, textes partis au Sénat sans vote). Hors de ces deux réserves, la voie 1 n'ouvre aucune case sur les données du 26 décembre.

## 27 décembre 2026 — trente-sixième agent Contenu : la fin des pistes, puis la voie 3 (D-181) ; une fiche en attente

*Brief de l'orchestrateur : finir la lecture des 63 votes des lois de financement de la sécurité sociale pour le jour 35 ; si une case reste sans candidat, appliquer la voie 3 dans ses conditions (D-181 point 4 : seulement pour une case sans aucun candidat de la sorte prévue, jamais pour préférer un candidat ; chaque usage dit au porteur en une ligne) ; la voie 2 reste fermée ; préparer chaque fiche avec toutes les vérifications de la chaîne, sans l'entrer au lot ; rien ne part pendant la relecture d'Apple (D-181 point 6) ; 40 minutes. Scripts : ceux de `contenu-35-scripts/` ; sorties : `contenu-35/` (`contenu-voie3-*.txt`, `contenu-objets-*.txt`, `lire-*.txt`) et `contenu-36/` (essais de la chaîne) du scratchpad.*

- **Les 63 votes de la sécurité sociale (jour 35) : tous lus, aucun ne tient.** La plupart portent sur des recettes ou des cotisations (se lisent « égalité ou mérite », « État ou privé ») ou sur des taxes de santé (« précaution ») ; 3599, 3601, 3602 se lisent dans l'autre sens (sens 1) ; 4483 (heures supplémentaires) se lit « égalité ou mérite » (« Nous sommes pour le travail, pour le mérite ») ; 4553 n'a qu'un groupe contre en nom propre ; 4661 (date d'entrée en vigueur) et 3668 n'ont pas de tension lisible ; 182 et 3663 restent écartés (passe précédente). **Les cinq cases sont donc sans candidat de la sorte prévue** après la voie 1 et les pistes : la condition de la voie 3 est remplie pour chacune.
- **Voie 3, ce qui a été lu** : votes de l'autre sorte qui passent le crible (groupes) hors budgets et dossiers pleins (`contenu-35/contenu-voie3-rejetes.txt`, 446 ; `contenu-voie3-adoptes.txt`, 76), présentations triées par tension (`contenu-objets-*.txt`).
  - Jour 35 (l'autre sorte : adopté) : 76 lus par la présentation ; aucun « solidarité collective, sens 0 » (3607 : un seul groupe contre, sans raison ; 6283 : sort renversé en deuxième lecture, déjà noté).
  - Jours 34 et 36 (l'autre sorte : rejeté) : 6036 (un seul groupe contre en nom propre après l'adoption d'un amendement qui change l'objet), 6025 et 7406 (sens 1), 7415, 993, 994, 10401, 6825 et 6962 (un seul groupe contre, ou tension illisible) écartés ; **6183 retenu** (ci-dessous) ; 2131 (suppression de l'objectif de sobriété foncière, rejeté, neuf groupes en nom propre dans le passage) **non lu en entier** : piste pour le jour 36, mais du même dossier que 6183 (deux textes au plus, D-073 point 6 ; préférence de Game design contre un même dossier à deux jours d'écart) et une tension déjà jugée ambiguë ici (« précaution » ou « décision locale », note sur 4857).
  - Jour 32 (l'autre sorte : rejeté) : les amendements lus se lisent « précaution » dans l'autre sens (sens 0) ; 1532 n'a qu'un groupe par côté. Aucun candidat.
  - Jour 33 (l'autre sorte : rejeté) : 2438 et 2440 (sens 1), 5390 à 5399 (sens 1), 5228, 8673 à 8676, 999, 889, 4245 : aucun « État », sens 0, qui tienne.
- **Fiche écrite : `source/en-attente/6183.json`** (amendement n° 8 rectifié du Gouvernement, texte de la commission mixte paritaire de la simplification de la vie économique, rejeté le 14 avril 2026) pour une case « décision locale ou décision nationale, sens 0 » (rang 34, le premier des deux), dont l'issue changerait. Quatre raisons du passage, en nom propre, quatre groupes, aucun des quatre orateurs au lot ; une inattendue « aucun » de chaque côté. Doutes notés dans ses `_notes` : le sort final (décision du Conseil constitutionnel du 21 mai 2026 non lue ; ligne 1 de repli écrite), r2 (l'orateur critique l'amendement puis le vote), la tension (« précaution » possible).
- **Essai de la chaîne** (copies dans `contenu-36/` ; rien dans le dépôt) : `ajouter.py` accepte la fiche (orateurs, sens des votes, groupes vérifiés) ; `construire.py` (P = 21 et 22, `--en-ligne 27`, registres copiés) : aucun constat sur la fiche elle-même (C5, C8, C13, C14, C17, C22, C26 passent) ; trois bloquants **qui viennent de la place, pas de la fiche** :
  - C3 : les jours 32 et 33 restent vides ; le lot ne peut pas s'arrêter au-delà du jour 31 tant qu'ils le sont. **Cette fiche seule ne fait pas avancer la date où le lot s'arrête.**
  - C21 du lot écrit, sans registre des entrées (comme le serveur) : dès qu'un trente-deuxième texte du jour est écrit, la fenêtre 5 d'une forme du premier mot sort de ses bornes, quelle que soit la sorte du texte ajouté (témoin : la même fiche avec l'issue prévue donne le même constat). À regarder par Game design et Back-end avant tout texte au-delà du jour 31 (registre des entrées de D-162, ou case du jour 32).
  - C21, forme de l'objet du vote : avec l'issue changée, la fenêtre 5 de l'essai sort de ses bornes (avec l'issue prévue, elle tient). La fenêtre réelle dépendra des jours 32 et 33 : à mesurer quand ils seront écrits, avec la mesure de D-171 point 3 sur la nouvelle version de la table (le côté, sur le lot écrit de l'essai : écart 0).
- **Ce que l'orchestrateur lance ensuite** (pas Contenu) : la vérification de fidélité, sur le modèle de D-071, avec tout le passage (paragraphes 4063407 à 4063584) et la question « ce paragraphe est-il la raison de ce vote-là ? », en particulier pour r2 ; l'annotation à l'aveugle (paquets A puis B) ; la mesure de D-171 point 3, puis Game design ; la lecture nouvelle de D-171 point 3 à inscrire au journal ; Juridique sur la phrase du registre. La ligne au porteur (D-181 point 4) n'est due que si la case change vraiment d'issue.
- **Contrôles du dépôt** : `construire.py` vers le scratchpad : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques à ceux du dépôt ; `cas_communs.py` : 72 cas, tout concorde ; `npm run -s controle` : code 0. Le lot, la table, les registres et les confirmations ne changent pas ; seul fichier nouveau : `source/en-attente/6183.json`.

## 1er janvier 2027 — quarante et unième agent Contenu : les leviers de l'équipe (D-196) et deux des sources acceptées (D-197) ; aucune fiche écrite

*Brief de l'orchestrateur : appliquer les leviers décidés par délégation (D-196 points 1, 2, 3, 5 et 8) et préparer deux des trois sources acceptées par le porteur (D-197 : les textes des essais d'octobre ; les votes récents, par la mesure du délai). Une autre passe Contenu travaille en même temps dans `legislature-precedente/`, non touché ici. Rapport complet : `notes/rapport-contenu-41-leviers.md`. Scripts : `contenu-41-scripts/` (scratchpad : `crible41.py`, `essais_flou41.py`, `b1_compte41.py`, `ecarts41.py`, `essais41.py`, `cr_meta.py`, `pres41.py`, `exposes41.py`, `dossiers41.py`) ; sorties : `contenu-41/` (`crible41.json`, `pres.json`, `dossiers-lot.json`, `essais-scrutins.json`, `b1-candidats.txt`, `triage-adoptes.txt`, `a1/`).*

- **Règle de la ligne 92 levée pour cette passe** : le point 4 du brief (D-197 point 3) demandait les textes des essais ; `docs/essai/a-ne-pas-ouvrir/` et `docs/essai/a-ne-pas-ouvrir-2/` ont été ouverts (fichiers scellés, relevés des votes). Mon jugement de recoupement n'est plus à l'aveugle : le recoupement des fiches nées de cette passe, et celui des corrections du crible, vont à un vérificateur qui n'a pas ouvert ces dossiers. La règle vaut de nouveau pour les passes suivantes.
- **Crible refait** (`crible41.py`) : amendements des deux issues, passage étroit et voie 1, seuils de 250 et 100 signes, dossiers recomptés (budgets à quatre, dossiers ordinaires à trois). **Défaut corrigé** : le drapeau « essai » ne voyait pas un vote au dossier vide ni un dossier retrouvé par le seul titre ; ajout des 39 scrutins des essais et d'un contrôle flou des titres. Effets : 15 adoptés ouverts deviennent « essai », plus 764 et 761 ; 6025 et 7406 (lus en passe 36) sont de dossiers de l'essai 1 ; 6183 est du dossier de deux textes de l'essai 2.
- **A1 (D-196 point 1)** : proposition dans `notes/d196/table-a1.json` (copie de `table.json`, non appliquée), pour Game design. Issue, objet et suppression inchangés ; tension et sens changés aux rangs 32 (piste 6279) et 39 (piste 8429, repli 8289) ; variante `table-a1-variante.json` avec le rang 47 (piste 1621, à confirmer). Comptes sur 56 jours : S 9 (variante 10), SR 10, EP 9, SO 7, L 7, P 5, EM 5 (variante 4), T 4 ; C23 sans constat ; le plus grand écart de sens ne grandit sur aucune fenêtre partant du jour 1 ; mesure du côté identique ; `construire.py` sur la proposition : 0 bloquant, 51 à confirmer (contrôles dans `notes/d196/`). Pistes par case dans le rapport, section 1 : 11 cases sur 25 ont une piste nommée (1 fiche écrite, 5 pistes lues, 5 conditionnelles). Le stock des adoptés ne se lit presque qu'en « sécurité ou liberté » (doute lié à D-184, dit à Game design).
- **A2 (D-196 point 2)** : **6183 tombe au recoupement (A.5)** : même dossier que deux textes de l'essai 2 et même mesure que l'un d'eux ; 2131, même dossier, aussi. Note ajoutée aux `_notes` de `source/en-attente/6183.json` (clé « Recoupement (passe 41) ») ; **retrait proposé à l'orchestrateur**, le fichier reste en place. La voie 3 n'a plus d'usage : la ligne au porteur (D-181 point 4) n'est pas due ; la lecture nouvelle de D-171 point 3 (D-195 point 7) devient sans objet.
- **B1 et interventions courtes (D-196 points 3 et 5)** : 55 candidats au troisième texte, dans 4 des 5 dossiers à deux textes ; 35 après auteurs (15) et écarts déjà faits (5), soit 3 adoptés et 32 rejetés ; un seul troisième texte par dossier, donc 3 ou 4 au plus (DLR5L17N54006 n'a plus que 6620, court ; 6586 est déjà retiré). Quatrième texte du budget de l'État 2027 : 43 rejetés au crible, 22 jamais lus. Interventions courtes : 15 adoptés et 111 rejetés au crible (10 et 103 jamais lus), plus 13 dans les dossiers de B1 ; 5803 lu (rang 53, sans changer la table). **Condition de Juridique non vérifiable** : aucune liste datée des candidatures déclarées.
- **Textes des essais (D-197 point 3)** : 35 servis (26 de la 17e législature, 9 de la 16e), plus deux réserves, une fiche légère et une réserve écartée. Relevé : `source/essais/releve.json`. **25 ébauches au format du lot** dans `source/essais/` (17e législature ; extraits trouvés par script, 99 sur 100, dont 11 peu sûrs ; commission, dépôt, étape, sort final et formes à établir). Pas d'ébauche pour l'entrée E1 de l'essai 1 (prénom d'un orateur refusé par le contrôle du dépôt) ni pour la 16e (comptes rendus absents, sites en maintenance, C26). Deux ébauches seulement vont à une case prévue sans rien changer (essai 2, 8 au rang 48 ; essai 2, E1 au rang 39 ou 44). Pour un soir qui serait sinon vide, en dernier.
- **Délai de la voie 2 (D-196 point 8) : 14 jours.** Sites de l'Assemblée en maintenance (deux essais, 1er janvier vers 14 h 46 et 14 h 58 UTC). Hors ligne : comptes rendus des 24 séances de décembre générés en dernier 4,8 à 10,5 jours après la séance (médiane 7,3 ; 17 sur 24 au-delà de 7) ; tous en version « avant_JO » (le définitif ne se mesure pas) ; mises au point sans date. À remesurer en ligne au retour des sites.
- **Aucune fiche écrite, rien au lot.** Lot, table, registres et confirmations inchangés. Fichiers nouveaux : `notes/rapport-contenu-41-leviers.md`, `notes/d196/` (deux tables proposées et leurs contrôles), `source/essais/` (25 ébauches et le relevé) ; fichier modifié : `source/en-attente/6183.json` (une note).
- **Contrôles** : `construire.py` vers le scratchpad (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques à ceux du dépôt ; `cas_communs.py` : 72 cas, tout concorde ; `npm run -s controle` : OK.
- **À lancer ensuite (pas Contenu)** : Game design sur la table proposée ; l'orchestrateur sur le retrait de 6183 ; Juridique sur la liste des candidatures déclarées ; pour chaque fiche à venir et chaque ébauche d'essai, les quatre vérifications de D-071 sur le modèle de relecture (fidélité avec « raison dite, pas déduite » pour une intervention courte ; annotation à l'aveugle A puis B ; relevé indépendant ; recoupement par un vérificateur qui n'a pas ouvert les dossiers des essais) ; le recoupement indépendant des corrections du crible.

## 1er janvier 2027 — quarante et unième agent Contenu, suite : retrait de la fiche de la voie 3

*Décision de l'orchestrateur, sur le constat de la passe : retrait pour recoupement avec les essais, comme les autres retraits de ce type.*

- **`source/en-attente/6183.json` déplacée dans `source/retirees/6183.json`**, avec une note « Retrait » dans ses `_notes` : même dossier que deux textes de l'essai 2, même mesure que l'un d'eux (règle A.5 de `verifications/recoupement/liste.md`). La piste 2131, du même dossier, est retirée avec elle (elle n'avait pas de fiche).
- **Rien d'autre ne dépendait de la fiche** : ni la table, ni le lot, ni `source/cases-prevues.json`, ni les registres et confirmations ne la citent ; seules des notes (passes 36, 37, 40 et 41) et ce journal la mentionnent, comme trace.
- La voie 3 n'a plus d'usage : la ligne au porteur de D-181 point 4 n'est pas due ; la lecture nouvelle de D-171 point 3 (D-195 point 7) est sans objet.
- **La règle de la ligne 92 vaut de nouveau** : ne jamais ouvrir `docs/essai/a-ne-pas-ouvrir*/`.
- Lot et table inchangés ; aucun commit.

## 1er janvier 2027 — quarante et unième agent Contenu, suite : la table proposée (A1) après l'avis de Game design ; non appliquée

*Avis de Game design : `notes/d196/table-a1-game-design.md` (la table proposée, pas la variante, à trois conditions). Demande de l'orchestrateur : vérifier les conditions, puis appliquer. Aucun commit ; dossiers des essais non ouverts.*

- **Condition 1 (première priorité de D-097 point 1)** : aucun texte de « indépendance ou ouverture », sens 1, ne peut prendre les deux cases. Les amendements adoptés du stock qui se lisent dans cette tension sont tous de sens 0. Les deux seuls qui pourraient se lire en sens 1 sont du même article et du même dossier. Ils tombent : l'un parce que son auteur a déjà un texte du dossier au lot, l'autre parce qu'il n'a aucune raison « contre » sur le fond (ci-dessous).
- **Critère de choix pour toute case de « sécurité ou liberté » redistribuée** (Game design, condition 1 de son avis ; aucune décision touchée) : le texte doit se lire sous les mots actuels et sous « l'autorité ↔ la liberté ». Côté sécurité, ses raisons défendent un pouvoir de contraindre (interdire, surveiller, punir, obliger). Aucune ne se limite à la protection de personnes, et aucune raison n'invoque la sécurité contre ce pouvoir. Si aucun candidat ne passe, la case revient à la règle de priorité (D-097 point 1), sans forcer.
- **Plafond** : cette tension ne reçoit plus de case redistribuée avant que ses mots soient fixés (hors du repli décrit par Game design pour la variante).
- **Rang 32 (piste 6279) : ne passe pas.** Dans le passage, les deux interventions du côté « contre » sont de procédure. Dans la discussion de l'article, le côté « contre » ne compte que le rapporteur et le président de la commission, exclus, et ils parlent d'un autre amendement. Il n'y a donc aucune raison « contre » en nom propre sur cet objet. Les autres pistes de ce sens tombent aussi :
  - 6278 : son auteur a déjà un texte du dossier au lot (D-196 point 3) ;
  - 1977 : même dossier que le jour 30, à deux jours, et tension douteuse ;
  - 1621 : ne porte sur aucun pouvoir de contraindre.
  **Le rang 32 revient à la règle de priorité, sans forcer.**
- **Rang 39 (piste 8429) : passe sous réserve.** Côté « pour », les raisons défendent le pouvoir de punir. Côté « contre », plusieurs raisons invoquent la protection des enfants contre la mesure : elles sont à écarter. D'autres n'invoquent pas la sécurité (« textes inutilement répressifs », « mesure d'affichage ») : à choisir parmi elles, de deux groupes au moins, en nom propre. Le sort final de la mesure reste à établir (D-073 point 7). Le repli 8289 ne passe pas : côté sécurité, il ne défend que la protection de l'enfant.
- **Conséquence : la table n'est pas appliquée.** Changer le seul rang 39 fait de la table entière un déséquilibre de « sécurité ou liberté » : 5 textes de sens 0 pour 3 de sens 1. `construire.py` le donne en bloquant (C23) sur une copie (`contenu-41/a1/table-39-seul.json`, scratchpad). D-097 point 1 exclut de créer un déséquilibre, et le rang 32 n'a aucun candidat de sens 1 qui passe. `table.json` et `table.md` restent tels quels. Les deux tables proposées restent dans `notes/d196/` comme trace. La proposition repasse par Game design si un candidat de sens 1 apparaît (votes de janvier, Assemblée précédente).
- **Paquet A des lectures à l'aveugle de l'étude des mots** (D-184) : aucune case n'y entre aujourd'hui, puisqu'aucune n'est changée. Si la table est appliquée plus tard, ses deux cases y entrent, et 8429 avec elles s'il est écrit.
- **Contrôles du dépôt** : `construire.py` (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot, fiches et contrôles identiques à ceux du dépôt ; `cas_communs.py` : 72 cas, tout concorde ; `npm run -s controle` : OK.

## 1er janvier 2027 — quarante et unième agent Contenu, suite : le recompte de D-196 avec la table en vigueur (D-200 point 5)

*Demande de l'orchestrateur. Compté par case de la table en vigueur (jours 32 à 56, 25 cases), non plus en textes : un texte ne sert que sur une case de sa tension et de son sens. Rien remesuré en ligne (sites en maintenance) ; `legislature-precedente/` et dossiers des essais non ouverts ; aucun commit.*

- **(a) L'équipe seule, écrit et vérifié d'ici le 18 janvier : 3 à 12 cases.**
  - 1 fiche écrite et vérifiée (rang 51).
  - 2 à 3 des 3 pistes lues dans la tension et le sens (rangs 44, 46, 53).
  - 0 à 4 pistes conditionnelles (33, 52, 38, un seul de 48 et 50). Une sécurité sociale a trois pistes à moins de 14 jours (33, 46, 52) : 46 par 9242, qui écarte 55. Les troisièmes textes (38, 48 ou 50) restent bloqués tant que la liste datée des candidats déclarés manque.
  - 0 à 2 quatrièmes textes de budget (rangs 45 et 56, candidats non lus).
  - 0 à 2 interventions courtes non lues ou raisons de commission, sur une case sans piste. La mesure de D-199 point 5 n'est pas faite.
  - S'y ajoutent les votes de janvier et février : 3 à 5, estimation de décembre, non remesurée. Aucun ne sert avant 14 jours après le vote, donc pas avant la fin janvier si l'Assemblée siège dès la semaine du 11 janvier (calendrier non vérifié).
- **(b) Ébauches des essais : 0 à 2 cases.** Seules deux vont à une case de la table telle quelle (rangs 44 et 48), et ces deux cases ont déjà une piste : elles ne servent que si cette piste tombe. Les 23 autres ne servent qu'au-delà du jour 56.
- **(c) Assemblée précédente : 10 à 20**, estimation de décembre, non remesurée. Bloquée tant que les sites sont en maintenance. Cible souple : un texte sur trois, dépassable plutôt qu'un soir vide.
- **Premier soir sans texte, table en vigueur :**
  - **au plus tôt le jour 32** : 21 janvier (premier jour le 21 décembre) ou 22 janvier (le 22). Le rang 32 n'a aucun candidat dans le stock ni parmi les ébauches. Aucun vote de 2027 ne peut y arriver à temps, et (c) est bloquée. Sans (c), cette date tient quoi que donnent (a) et (b). Plusieurs cases sans piste suivent de près (34 à 37) : les remplir demande (c) ou une source non lue.
  - **au plus tard le jour 57** : 15 ou 16 février, lendemain de la dernière case de la table. Cette date suppose que chaque case trouve un texte, donc (c) près de son haut et prête dès le 18 janvier.
  - **La date avance** : au plus tôt de trois semaines par rapport à « au pire vers le 11 ou 12 février ». Ce compte-là comptait des textes sans les placer sur les cases.

## 1er janvier 2027 — quarante et unième agent Contenu, suite : la version 4 appliquée à la table, puis défaite le même jour

**Défaite (1er janvier 2027, demande de l'orchestrateur).** `table.json` est revenue à son état d'avant la version 4 (`git show 93f1f9f5^:…`), puis le jour 33 a été corrigé. `table.md` et `controles.md` sont régénérés. `notes/d196/table-repli-32-33.json` est supprimé, car il n'est pas valable. Ce qui suit, jusqu'à l'entrée suivante, est l'historique : les conditions, le repli et l'échéance du 14 ou du 15 janvier ne valent plus.
- **Pourquoi elle est défaite.** Game design refuse le septième texte de la commission des affaires sociales (`notes/d196/septieme-texte-game-design.md`). D-074 point 3 ne le permet que pour une grande tension, et EM est une petite tension. Game design proposait donc d'inverser les jours 32 et 33. Mais le candidat réel du jour 33 est 3534, du même budget et de la même commission que 3492. La fenêtre de 28 jours qui finit au jour 32 compte déjà 6 textes de cette commission : tout texte de cette commission au jour 32 en fait 7. Ni l'inversion ni le repli ne tiennent donc, et le premier soir vide revient au jour 32.
- **Mon erreur.** Le repli passait sans constat parce que la table portait encore, au jour 33, l'ancien candidat 7880 et sa commission. Or 7880 était écarté deux fois à la lecture : il se lit « indépendance ou ouverture ».
- **Jour 33 corrigé.** Piste 3534 (sécurité sociale 2026, première lecture), commission des affaires sociales, « candidat, à lire », confiance basse, sort final à établir (D-073 point 7). La fenêtre qui finit au jour 33 compte alors 6 textes de la commission : aucun constat C25.
- **Contrôles.**
  - `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer. Lot et fiches identiques au dépôt ; `controles.md` est le même qu'avant la version 4.
  - `cas_communs.py` : 72 cas, tout concorde.
  - `npm run -s controle` : OK.
- **Dernière piste pour le jour 32, essayée sur une copie, non appliquée** (`notes/d196/table-echange-jour-32-essai.json`). C'est une rotation de quatre cases, dont la sorte est identique (amendement, même issue, sans suppression) :
  - jour 32 : de P1 à S0, piste 8429, venue du jour 44 ;
  - jour 39 : de P0 à P1 ;
  - jour 41 : de P1 à P0 ;
  - jour 44 : de S0 à P1.
  - **Premier soir vide : jour 34.**
  - 8429 est pris plutôt que 5720 ou 1985, qui sont du dossier de T45 (jour 30), même tension, même sens, à deux jours. Le dossier de 8429 n'a aucun texte au lot.
  - Pour 8429, il reste à établir le sort final (c'est une seconde délibération), à lire le côté « contre » selon le critère déjà inscrit, et à faire les quatre vérifications.
  - Contrôles : 0 bloquant, 49 à confirmer, aucun constat nouveau, aucun écart de sens qui grandit, aucune tension deux jours de suite.
  - La rotation à trois cases (32, 39 et 44) passe aussi, mais crée une paire P1 vide aux jours 39 et 41. L'échange simple des jours 32 et 44 fait grandir l'écart de P sur les fenêtres qui partent du jour 1.
  - **À juger par Game design** : S0 revient aux jours 30 et 32, d'un dossier différent. S disparaît des jours 33 à 56, soit 24 jours : c'est le défaut que Game design reprochait à la version 5. P revient trois fois en six jours (39, 41 et 44). Si la rotation est retenue, 8429 entre au paquet A des lectures à l'aveugle (D-184).

*Historique de l'entrée :*


*Demande de l'orchestrateur, après l'avis de Game design (`notes/d196/redistribution-premier-soir-game-design.md` : la version 4, sous quatre conditions ; sinon le repli ; pas la version 5). Proposition : `notes/d196/redistribution-premier-soir-contenu.md`. Aucun commit ; dossiers des essais non ouverts.*

- **Appliqué à `table.json` et `table.md`** (par `outils/table_md.py`) : une rotation de trois cases, sans changer leur sorte (amendement adopté, sans suppression).
  - Jour 32 : P1 devient EM1, piste 3492 (sécurité sociale 2026, première lecture), « candidat, à lire », commission des affaires sociales.
  - Jour 39 : P0 devient P1, à pourvoir.
  - Jour 52 : EM1 devient P0, à pourvoir.
  - Premier soir vide au plus tôt : jour 34 au lieu du jour 32.
  - `controles.md` a été régénéré : une ligne C25 de plus, voir plus bas. Le lot et les fiches n'ont pas changé.
- **Condition (a) de Game design.** Deux choses doivent être acquises environ une semaine avant le jour 32 : le sort final de 3492 (D-073 point 7) et ses quatre vérifications (D-071 : fidélité, annotation à l'aveugle en paquets A puis B, relevé indépendant du vote, recoupement par un vérificateur qui n'a pas ouvert les essais). Sinon, on passe au repli à cette même date.
  - **Échéance : jeudi 14 janvier 2027** si le premier jour est le 21 décembre (jour 32 le jeudi 21 janvier).
  - **Échéance : vendredi 15 janvier 2027** si le premier jour est le 22 décembre (jour 32 le vendredi 22 janvier).
- **Condition (b) de Game design.** Elle vaut si le jour 33 reçoit un texte de la même loi de budget (piste 3534, sécurité sociale 2026). Pour les deux textes servis deux soirs de suite, quatre points doivent tenir, sinon repli :
  - leurs tensions sont différentes ;
  - ni le titre ni les trois lignes ne nomment le budget ;
  - aucun député n'a une raison les deux soirs (D-073 point 8) ;
  - le second vote ne contredit pas le premier sans que la ligne du vote le dise (Juridique, D-196 point 3).
- **Condition (c).** La lecture de D-196 point 3 sur les budgets est inscrite au journal par l'orchestrateur.
- **Condition (d).** La rotation crée deux paires de cases vides de même tension et de même sens, à deux jours d'écart : jours 39 et 41 en P1, jours 50 et 52 en P0. Quand des textes arrivent pour ces cases, on défait ces paires par un échange, au lieu de les remplir telles quelles. Les paires 34 et 36, 36 et 38 (L0), et 45 et 47 (EM0) existaient déjà avant la rotation.
- **Nouveau constat, à confirmer (C25).** Au jour 32, la commission des affaires sociales passe à 7 textes dans la fenêtre 5, au lieu de 6 au plus. `construire.py` le donne « à confirmer », non bloquant. Un septième texte n'est permis que sur une grande tension (D-074 point 3), à désigner dans `confirmations.json` parmi les textes que le contrôle liste. Il faut aussi que la commission ne puisse pas revenir à six, ce qui est le cas sans autre candidat pour ce jour. Un texte du même budget au jour 33 ferait aussi 7 dans sa propre fenêtre. **À trancher avec la condition (a), avant l'échéance** : confirmer ce septième texte, ou prendre le repli.
- **Repli exact, prêt à appliquer** : `notes/d196/table-repli-32-33.json`. C'est la table d'avant la version 4, avec les cases des jours 32 et 33 échangées (tension, sens, piste, commission, état, confiance ; la sorte ne change pas). Concrètement :
  - jour 32 : EP0 avec la piste de l'ancien jour 33 ;
  - jour 33 : P1, à pourvoir ;
  - jour 39 : revient à P0 ;
  - jour 52 : revient à EM1.
  - Pour l'appliquer : copier le fichier sur `table.json`, puis `python3 -I outils/table_md.py table.json table.md`, puis relancer `construire.py`.
  - Premier soir vide : jour 33.
  - `construire.py` sur ce fichier : 34 textes, 0 bloquant, 49 à confirmer ; aucun écart de sens ne grandit.
  - Si la table change d'ici là, refaire l'échange à la main sur la table du moment.
- **Contrôles sur la table appliquée.**
  - `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 50 à confirmer (49 avant, plus la ligne C25). Lot et fiches identiques au dépôt.
  - Comptes sur 56 jours, par tension et par sens : inchangés.
  - Plus grand écart de sens sur les fenêtres qui partent du jour 1 : aucun ne grandit, celui de EM passe de 2 à 1.
  - C24 : aucun constat nouveau.
  - `cas_communs.py` : 72 cas, tout concorde.
  - `npm run -s controle` : OK.

## 1er janvier 2027 — quarante et unième agent Contenu, suite : la rotation à quatre cases appliquée (premier soir vide au jour 34 si ses deux candidats sont prêts)

*Avis de Game design : `notes/d196/rotation-quatre-cases-game-design.md` (la rotation, sous une seule condition). Demande de l'orchestrateur. Aucun commit ; dossiers des essais non ouverts.*

- **Appliqué à `table.json`**, depuis `notes/d196/table-echange-jour-32-essai.json`. J'ai d'abord vérifié que les deux tables ne diffèrent que par ces quatre cases. Seul le préfixe des sujets a changé. `table.md` et `controles.md` ont été régénérés. La sorte de chaque case est inchangée (amendement, même issue, sans suppression).
  - Jour 32 : de P1 à S0, piste 8429, venue du jour 44, « candidat, à lire », confiance basse.
  - Jour 39 : de P0 à P1.
  - Jour 41 : de P1 à P0.
  - Jour 44 : de S0 à P1.
  - Jour 33 : inchangé (EP0, piste 3534, corrigé juste avant).
- **Condition de Game design : le candidat du jour 32 est prêt le jeudi 14 janvier 2027**, ou le vendredi 15 janvier si le premier jour était le 22 décembre. C'est une semaine avant le jour 32, et avant l'annonce d'un soir vide, faite la veille (D-198 point 4). Prêt veut dire trois choses :
  - son sort final est établi (D-073 point 7) : c'est une seconde délibération, et le texte final doit la porter ;
  - il a passé les quatre vérifications de D-071 (fidélité, annotation à l'aveugle en paquets A puis B, relevé indépendant du vote, recoupement par un vérificateur qui n'a pas ouvert les essais) ;
  - il se lit sous les mots actuels et sous « l'autorité ↔ la liberté » : côté sécurité, ses raisons défendent un pouvoir de contraindre (critère inscrit plus haut). Il entre au paquet A des lectures à l'aveugle de l'étude des mots (D-184).
- **Sinon, défaire la rotation** : la case S revient à son ancien jour. Laisser le jour 32 vide ne suffit pas. Sans calcul :
  - `cp notes/d196/table-avant-rotation.json table.json` ;
  - `python3 -I outils/table_md.py table.json table.md` ;
  - puis `construire.py`, pour régénérer `controles.md`.
  - `table-avant-rotation.json` est la table en vigueur juste avant la rotation, jour 33 corrigé compris. `construire.py` la donne à 0 bloquant, 49 à confirmer.
  - Si la table change d'ici là, refaire à la main le retour des quatre cases sur la table du moment.
- **Si seul le candidat du jour 33 échoue**, on garde la rotation, et le premier soir vide tombe au jour 33.
- **Premier soir vide, selon le cas** (avec le stock seul) :
  - rotation défaite : jour 32, le 21 ou le 22 janvier ;
  - rotation gardée, candidat du jour 32 prêt mais pas celui du jour 33 : jour 33, le 22 ou le 23 janvier ;
  - rotation gardée, les deux candidats prêts : jour 34, le 23 ou le 24 janvier.
- **Point à regarder plus tard** (Game design, pas une condition) : quand les cases P seront réattribuées, leur issue suivrait presque leur sens, ce qui laisse deviner le vote.
- **Contrôles sur la table appliquée.**
  - `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer. Lot, fiches et contrôles identiques au dépôt d'avant la rotation : aucun constat nouveau, pas de C25.
  - Aucun écart de sens ne grandit sur les fenêtres qui partent du jour 1.
  - `cas_communs.py` : 72 cas, tout concorde.
  - `npm run -s controle` : OK.
