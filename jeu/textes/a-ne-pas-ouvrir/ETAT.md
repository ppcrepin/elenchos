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
