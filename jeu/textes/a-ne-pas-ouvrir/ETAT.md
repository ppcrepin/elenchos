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

### Reste à faire, dans l'ordre

1. Fiches des jours 12 et suivants, dans l'ordre de `table.md` : lire chaque candidat avec `outils/phrases.py` (orateurs, votes, phrases d'argument), écrire la fiche dans `source/lot-source.json`, relancer `outils/construire.py`. Privilégier les orateurs de La France insoumise, d'Horizons & Indépendants et de la Gauche démocrate et républicaine (C22 : 2, 2 et 3 raisons sur 56 à ce jour). Candidats déjà lus et laissés de côté pour l'instant : 8956 (les deux côtés invoquent l'égalité), 4832 (l'argument « contre » ne porte pas sur l'amendement), 9143 (tension État/Privé peu nette) ; ils restent dans la table, à relire ou à remplacer.
2. Pourvoir les 5 cases « à pourvoir » dans la fenêtre de 24 mois (téléchargement déjà fait : même open data), après accord de l'orchestrateur sur l'option C.
3. Après les vérifications : corriger, relancer `outils/construire.py` puis `outils/paquets.py`, et `outils/planifier.py` si une case change de tension, de sens ou d'issue.
4. Relever les dates de dépôt des amendements (open data des amendements, non téléchargé) : la date du vote est mise en attendant, signalée dans les notes.
5. Passer `lot.etat` à `final` quand tout est vérifié ; renommer ou copier en `jeu/textes/lot-test.json` (choix de l'orchestrateur, D-070).

### Comment refaire la chaîne (scripts dans `outils/`, tous en `python3 -I`, chemins en arguments)

1. Télécharger dans des dossiers neufs du dossier de travail, préfixés `contenu-` : scrutins (`repository/17/loi/scrutins/Scrutins.json.zip`), comptes rendus (`repository/17/vp/syceronbrut/syseron.xml.zip`), dossiers législatifs (`repository/17/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip`), acteurs et organes historiques (`repository/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip`), sur `https://data.assemblee-nationale.fr/static/openData/`.
2. `index_scrutins.py` (index), `debats.py` (passage du compte rendu par scrutin), `dossiers.py` (commission, auteur, dépôt), `stock.py` (stock brut), `apercu.py` (aperçu par dossier).
3. `passage.py`, `phrases.py`, `faits.py` pour lire un candidat ; `construire.py`, `planifier.py`, `table_md.py`, `paquets.py` pour le lot, la table et les paquets ; `comparer.py` pour les réponses des vérifications.

### Règles à garder en tête

Ne jamais ouvrir `docs/essai/a-ne-pas-ouvrir*/`. Aucun nom de modèle d'IA ni adresse e-mail dans ce dossier (le contrôle du dépôt les refuse ; attention aux députés dont le prénom est un nom de modèle). Un sujet exclu par l'équipe n'est pas cité. Aucun commit par Contenu : l'orchestrateur s'en charge.
