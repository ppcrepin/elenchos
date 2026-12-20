# État du travail de Contenu (textes du jeu)

*Dossier caché (D-070). Le porteur ne l'ouvre pas. Tenu à jour à chaque étape franchie, pour qu'un successeur reparte d'ici si la machine est remise à zéro.*

## 20 décembre 2026 — reprise à zéro, première passe faite

Le travail du 16 octobre (table de 70 cases, fiches des jours 1 à 23) avait été perdu avec le dossier de travail temporaire. Tout a été refait à partir de la méthode et des décisions du dépôt.

### Fait

1. **Stock relevé** (`releves/stock-2026-12-20.md`) : open data de la 17e législature téléchargé le 20 décembre 2026 (votes jusqu'au 18 décembre). 571 scrutins au stock brut sur 18 mois, environ 50 jours servables. Recommandation : options A (lever « deux par dossier » pour les lois de budget) et C (fenêtre de 24 mois pour cinq cases des côtés rares), B (écrire pendant le test) en filet.
2. **Table** (`table.md`, `table.json`) : 3 d'entrée, 56 jours, 4 de réserve, ordonnée par `outils/planifier.py` depuis `source/cases-prevues.json`. Contrôles du lot passés sur la table entière (`controles.md`), sauf C24 pour « Tradition ou changement » (5 textes, à confirmer).
3. **Fiches** des 3 textes d'entrée et des jours 1 à 11 (14 textes) : `source/lot-source.json` (la source, avec les notes et doutes), `lot-test.json` (le lot au format, état `provisoire`), `fiches.md` (lisible). Contrôles de FORMAT.md partie 7 : aucun bloquant ; à confirmer listés dans `controles.md`.
4. **Paquets de vérification** (`verifications/`) : annotation à l'aveugle (paquets A et B, clé séparée `annotation/cle.json`), relevé indépendant des votes (feuille et clé), liste pour le recoupement avec les essais. Les briefs qui nomment les modèles sont hors du dépôt (dossier de travail de l'orchestrateur, `contenu-briefs-verif.md`).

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
