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

### Avancement (mis à jour à chaque fiche)

- **T21, jour 18** : listes paritaires dans les communes de moins de 1 000 habitants, scrutin 1303 (ensemble, adopté définitivement le 7 avril 2025 ; tension T, sens 1). Case ajoutée à la place de la case « à remplacer » C (SO, sens 1, adopté). Auteure d'une autre législature (Élodie Jacquier-Laforge, groupe de la 15e législature ajouté à la liste fermée). Contrôles : aucun bloquant.

### Nouveaux candidats, à recouper avec les essais

- 1303 (dossier DLR5L15N43846, mode de scrutin municipal et parité).
