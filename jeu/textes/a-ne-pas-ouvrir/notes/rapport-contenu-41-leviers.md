# Quarante et unième passe de Contenu (1er janvier 2027) : les leviers de l'équipe (D-196) et deux des sources acceptées (D-197)

Rapport interne, dans le dossier caché. Le rapport à l'orchestrateur ne porte que des comptes, des étapes et des chemins.
Données : open data du 26 décembre (votes jusqu'au 18 décembre). Scripts et sorties : `contenu-41-scripts/` et `contenu-41/` (scratchpad).

## 0. Ce qui a changé dans la méthode

- **Crible refait** (`contenu-41-scripts/crible41.py`) : amendements des deux issues depuis le 18 juillet 2024 ; passage étroit et voie 1 ; seuil de 250 signes et seuil bas de 100 (interventions courtes, D-196 point 5) ; deux groupes par côté, quatre groupes ; orateurs à trois raisons retirés ; dossiers recomptés par la méthode de `cles35.py` (budgets pleins à quatre, dossiers ordinaires à trois).
- **Deux défauts corrigés** :
  - le drapeau « essai » ne voyait pas un vote au dossier vide, ni un vote dont le dossier ne se retrouve que par le titre d'un scrutin de l'essai. Corrigé en ajoutant les scrutins des essais eux-mêmes (`contenu-41/essais-scrutins.json`, 39 scrutins) et leurs clés de dossier, puis un contrôle flou des titres (`essais_flou41.py`). Effet : 15 adoptés ouverts passent en « essai » par le recompte, et 2 votes de plus par le contrôle flou (764, adopté, et 761, rejeté : titre voisin de celui d'un texte de l'essai 1) ; **6025 et 7406, lus en passe 36 pour la case « décision nationale », sont des dossiers de l'essai 1** ; **6183, la fiche de la voie 3, est du dossier de deux textes de l'essai 2**.
  - le drapeau « plein » de l'ancien crible comptait un dossier vide comme plein (déjà noté en passe 35) ; recompte juste ici.
- **Ouverture des dossiers des essais** : pour le point 4 du brief (D-197 point 3), j'ai ouvert `docs/essai/a-ne-pas-ouvrir/` et `docs/essai/a-ne-pas-ouvrir-2/` (fichiers scellés et relevés des votes). La règle de la ligne 92 est levée pour cette passe seulement, par le brief. **Conséquence : mon jugement de recoupement n'est plus à l'aveugle.** Le recoupement de toute fiche née de cette passe doit être fait par un vérificateur qui n'a pas ouvert ces dossiers.

## 1. A1 : les tensions des cases à partir du jour 32 (D-196 point 1)

**Principe.** Garder l'issue, l'objet et la suppression de chaque case (la vérification de D-171, C20 et C21 sur les cases prévues restent donc valables, sans nouveau tirage) ; ne changer que la tension et le sens, là où le stock offre une piste, sans créer de déséquilibre (D-097 point 1) ; viser D-074 point 5 (environ 10 textes pour chacune des quatre grandes tensions, 3 à 6 pour les autres). Les cases sans piste gardent leur tension : la règle de priorité de D-097 point 1 la choisit de toute façon à l'écriture.

**Ce que le stock offre en amendements adoptés** (la sorte de 7 des 8 cases 32 à 39) : presque seulement « sécurité ou liberté », dans les deux sens. Hors de cette tension : un amendement de suppression adopté en « solidarité collective », sens 0 (5803, qui va à la case 53 sans rien changer), et des amendements adoptés des lois de financement de la sécurité sociale 2026 dont le sort final n'est pas établi (D-073 point 7). Tout le reste tombe sur une règle (budgets rejetés ensuite, essais, dossiers pleins, un seul groupe d'un côté, sort renversé).

**Proposition** (`notes/d196/table-a1.json`, copie de `table.json` ; seuls deux rangs changent) :

| Rang | Sorte (inchangée) | Avant | Proposé | Piste |
|---|---|---|---|---|
| 32 | amendement adopté | P sens 1, à pourvoir | S sens 1 | 6279 (art. 8 bis, contrôle préalable du juge sur tout nouveau placement en rétention ; troisième texte de son dossier, B1) |
| 39 | amendement adopté | P sens 0, à pourvoir | S sens 0 | 8429 (rétablissement de l'article 11, protection des enfants) ; repli 8289 (même auteur : un seul des deux) |

**Variante** (`notes/d196/table-a1-variante.json`) : en plus, rang 47 (amendement adopté, « égalité ou mérite » sens 0, sans piste) en S sens 1, piste 1621 (soins palliatifs ; tension hésitante entre S et T à la lecture de la passe 33, à confirmer). Elle donne 10 textes S et 4 EM.

**Comptes sur les 56 jours** (`construire.py`, table entière) :
- actuelle : SR 10, EP 9, S 7, SO 7, P 7, L 7, EM 5, T 4 ;
- proposée : S 9, SR 10, EP 9, SO 7, L 7, P 5, EM 5, T 4 ; variante : S 10, EM 4.
- C23 (table entière) : aucun constat, dans les trois versions. Sens de S : 5 contre 4 (variante 5 contre 5) ; P : 3 contre 2.
- Plus grand écart de sens par tension, sur toutes les fenêtres qui partent du jour 1 (`contenu-41-scripts/ecarts41.py`, condition de D-097 point 3) : il ne grandit pour aucune tension ; la variante le réduit pour EM (2 à 1).
- C24 : jamais deux jours de suite la même tension ; comptes hors de 6 à 8 « à confirmer », comme aujourd'hui (S 9 ou 10, SR 10, EP 9 au-dessus ; P 5, T 4, EM 5 ou 4 au-dessous), conformes à la cible de D-074 point 5.
- C25 : aucun constat. Mesure du côté (D-171 point 3) : identique à la table actuelle (issues inchangées).
- Contrôles : `notes/d196/controles-table-a1.md` et `controles-table-a1-variante.md` (0 bloquant, 51 à confirmer, contre 49 pour la table actuelle : les deux ou trois clés C24 de plus ci-dessus).

**Pistes par case, toutes à lire, aucune fiche** :

| Rang | Sorte | Tension proposée | Pistes | Remarque |
|---|---|---|---|---|
| 32 | A | S1 | 6279 | B1 ; commission des lois |
| 33 | A | EP0 | 3534 | sécurité sociale 2026, première lecture : sort final à établir |
| 34 | A | L0 | aucune | |
| 35 | R | SR0 | aucune | les 63 votes des lois de financement lus en passe 36 |
| 36 | A | L0 | aucune | |
| 37 | A | T1 | aucune | |
| 38 | A, suppression | L0 | 8442 (tension à lire) | B1, dossier DLR5L17N54776 |
| 39 | A | S0 | 8429, repli 8289 | repli d'essai : essai 2, E1 (même sorte, même tension et sens), en tout dernier recours |
| 40 | R | SO1 | aucune | |
| 41 | R | P1 | aucune | |
| 42 | A | L1 | aucune | |
| 43 | R | T0 | aucune | |
| 44 | A | S0 | 1985, repli 5720 | deuxième texte du dossier de T45 (jour 30), 14 jours après ; mesures distinctes de celle de T45 ; 1985 a plus de 18 mois |
| 45 | R | EM0 | rejetés des budgets, à lire | budget de l'État 2027 (quatrième texte) : 43 au crible, 22 jamais lus ; sécurité sociale 2026 : 53, 42 ; 2027 : 27, 21 |
| 46 | R | SR1 | 9242 (table) ; 3599, 3601, 3602 | ces trois-là lus en sens 1 en passe 36 |
| 47 | A | EM0 (variante S1) | aucune (variante 1621) | |
| 48 | R | L0 | 10447, 10448 (à lire) | B1 logement ; repli d'essai : essai 2, 8 (même sorte, tension et sens) |
| 49 | R | T0 | aucune | |
| 50 | R | P0 | 10480 (à lire) | B1 logement (un seul troisième texte pour ce dossier : 48 ou 50) |
| 51 | A, texte | T1 | 3061 | fiche écrite, vérifiée, en attente |
| 52 | A | EM1 | 3492 | sécurité sociale 2026, première lecture : sort final à établir |
| 53 | A, suppression | SR0 | 5803 | dossier de T46 (jour 31), 22 jours après ; côté contre court (D-196 point 5) |
| 54 | R | L1 | aucune | 6025 et 7406 écartés : dossiers de l'essai 1 |
| 55 | R, suppression | SR1 | 8956 (faible) | 4483 se lit EM sens 0 : pas cette case |
| 56 | R | EP0 | rejetés des budgets, à lire | |

**Écarts de 14 jours entre pistes d'un même dossier** (règle de B1 appliquée aussi aux budgets, par prudence) : sécurité sociale 2026 aux rangs 33, 46 et 52 (33 et 52 : 19 jours, possibles ensemble ; 46 est à 13 jours de 33 et 6 de 52) ; sécurité sociale 2027 aux rangs 46 (9242) et 55 (8956), 9 jours ; logement, un seul des rangs 48 et 50.

**Compte.** Sur 25 cases : 11 ont une piste nommée, dont 1 fiche écrite (51), 5 pistes lues dans la tension et le sens (32, 39, 44, 46, 53) et 5 conditionnelles (sort à établir ou tension à lire : 33, 38, 50, 52, 55). A1 ouvre à lui seul 2 cases (3 avec la variante) ; 5803 au rang 53 vient des interventions courtes (D-196 point 5). Estimation de décembre : +3 à 6 ; constat : +2 ou 3 par A1, parce que le stock des adoptés ne se lit presque qu'en « sécurité ou liberté », déjà à 9 ou 10 textes sur 56.

**Doute pour Game design.** La proposition charge « sécurité ou liberté », la tension dont une coupe en deux est à l'étude après la sortie (D-184). Les textes ouverts ne changeront plus de tension (C30). Dans la variante, 5 des 18 jours 30 à 47 seraient S (30, 32, 39, 44, 47) ; dans la proposition, 4 des 15 jours 30 à 44.

## 2. A2 : la fiche de la voie 3 et la piste (D-196 point 2)

- **6183 ne passe pas le recoupement (A.5).** Son dossier (DLR5L16N49868) est celui de deux textes de l'essai 2 (scrutins 2190 et 2139) ; la mesure est celle de l'un d'eux. Le rang 39 de la table notait déjà le conflit de cette mesure avec l'essai 2 (recoupement de la vague 5). Cause : le crible de la voie 3 ne marquait pas « essai » un vote au dossier vide.
- **2131**, même dossier : tombe pour la même raison.
- **Fait** : une note « Recoupement (passe 41) » ajoutée aux `_notes` de la fiche. **Retrait décidé par l'orchestrateur le 1er janvier 2027** : fiche déplacée dans `source/retirees/6183.json`, note « Retrait » ajoutée ; la piste 2131 est retirée avec elle.
- **Conséquences** : la voie 3 n'a plus d'usage ; la ligne au porteur de D-181 point 4 n'est pas due ; la lecture nouvelle de D-171 point 3 que D-195 point 7 demandait d'inscrire devient sans objet ; les doutes de la fiche (sort final, r2, tension) aussi.
- **Pour mémoire** : `source/en-attente/7260.json` reste morte (même mesure que T25 ; « ne jamais servir les deux »).

## 3. B1 : un troisième texte par dossier, et les interventions courtes (D-196 points 3 et 5)

- **Dossiers ordinaires à deux textes au lot** : 5. Candidats au crible : 55 (11 adoptés, 44 rejetés), dans 4 dossiers (aucun dans DLR5L17N53699).
- **Après les conditions qu'un script juge** (`contenu-41-scripts/b1_compte41.py`) : auteur différent des deux textes du dossier (15 écartés), déjà écartés comme techniques ou rédactionnels (5) : **35 restent (3 adoptés, 32 rejetés)** :
  - DLR5L17N53284 : 8 (1 adopté, 7 rejetés ; 3 courts), dès le rang 32 : 6202 6211 6226 6244 6251 6253 6271 6279 ;
  - DLR5L17N54776 : 8 (2 adoptés, 6 rejetés), dès le rang 32 : 8442 8444 8507 8518 8529 8532 8595 8637 ;
  - DLR5L17N54608 : 17 rejetés (3 courts), dès le rang 38 : 9906 9907 9913 9914 9915 9917 9939 9943 9963 9973 10430 10442 10447 10455 10464 10480 10491 ;
  - DLR5L17N54006 : 2 rejetés, dès le rang 42 : 6586 (déjà retiré, T32, recoupement) et 6620 (court).
- **Un seul troisième texte par dossier** : B1 donne donc au plus 4 textes, au mieux 3 (le quatrième dossier n'a qu'une piste courte). Le budget de l'État 2027 peut prendre un quatrième texte (rejeté seulement, D-073 point 5) : 43 au crible, dont 22 jamais lus.
- **Reste à juger à la lecture** : mesures distinctes de celles des deux textes du dossier ; D-073 point 8 (les orateurs des deux textes du dossier reviennent souvent) ; « jamais deux textes d'un dossier dont le second vote contredit le premier sans que la ligne le dise » (Juridique).
- **Bloquant, hors Contenu** : la condition « deux au plus si l'auteur ou le rapporteur du dossier est un candidat déclaré » ne se vérifie pas : aucune liste datée des candidatures déclarées n'existe. Aucun troisième texte ne peut entrer tant qu'elle manque.
- **Interventions courtes** (seuil bas de 100 signes, la raison dite dans le passage, jamais déduite) : au crible, hors essais, exclus et dossiers pleins, 15 adoptés (10 jamais lus) et 111 rejetés (103 jamais lus), plus 13 dans les dossiers de B1. Un seul lu ici : 5803 (rang 53 ; le côté contre tient en une intervention courte d'un groupe et une longue d'un autre).

## 4. Les textes des essais d'octobre (D-197 point 3)

Relevé : `source/essais/releve.json` ; script : `contenu-41-scripts/essais41.py`.

- **Servis** : 35 (essai 1 : 17 ; essai 2 : 18), dont 6 textes d'entrée ; 26 de la 17e législature, 9 de la 16e.
- **Autres textes vus ou prévus** : la réserve T de chaque essai (16e, 3334 ; 17e, 5242), la fiche légère H86 de l'essai 2 (titre et vote seulement, 7313), la réserve P écartée de l'essai 1 (2957). Non convertibles tels quels : pas de raisons écrites pour la fiche légère ; les réserves sont à relire dans leurs dossiers.
- **Ébauches au format du lot** : 25, dans `source/essais/` (`essaiN-clé.json`), pour la 17e législature. Titre, lignes, tension, sens, auteur, vote et raisons repris du fichier scellé ; extrait de chaque raison trouvé par script dans le compte rendu (paragraphe de l'orateur le plus proche) : 99 sur 100, dont 11 peu sûrs (proximité sous 0,3, valeur notée dans `_proximite`). À établir pour chacune : commission, date de dépôt, étape au format du lot, sort final (D-073 point 7), formes à l'entrée (C21).
- **Pas d'ébauche** : 1 texte de la 17e (essai 1, E1) : le prénom d'un de ses orateurs est refusé par le contrôle du dépôt (noms de modèles) ; 9 de la 16e : comptes rendus absents du dossier de travail, sites de l'Assemblée en maintenance, et C26 bloque aujourd'hui tout vote d'avant le 18 juillet 2024 (ce que prépare l'autre passe, dans `legislature-precedente/`).
- **Âge au 12 février 2027** (premier soir vide possible selon le recompte) : 14 de 18 mois ou moins, 12 de 18 à 30 mois (tous de la 17e), 9 de plus de 30 mois (la 16e).
- **Plafond des orateurs (D-073 point 8)** : 1 texte (16e) a un orateur déjà à trois raisons au lot ; 12 en ont un à deux (un seul texte de plus pour lui, jamais deux jours de suite).
- **Formes** : 15 textes entiers adoptés, 3 articles (2 adoptés, 1 rejeté), 8 amendements (1 adopté, 7 rejetés dont 4 suppressions), tous de la 17e. Les cases 32 à 56 sont des amendements, sauf le rang 51 (pris). **Deux seulement vont à une case prévue sans rien changer** : essai 2, 8 (rang 48) et essai 2, E1 (rang 39 de la proposition, ou 44). Les autres ne serviraient qu'au-delà du jour 56 (cases nouvelles, nouveau tirage de D-171) ou avec la voie 3, qui n'est pas étendue (D-196 point 6).
- **Vérifications** : les quatre de D-071, comme pour une fiche neuve ; le recoupement, inversé : aucun autre texte du lot sur la mesure d'un texte d'essai servi.

## 5. Le délai de la voie 2 (D-196 point 8)

- **Sites** : `www.assemblee-nationale.fr` et `data.assemblee-nationale.fr` renvoient la page « Site en cours de maintenance » (562 octets), deux essais le 1er janvier 2027 vers 14 h 46 et 14 h 58 (UTC). Aucune page de scrutin ni de mise au point n'a pu être lue en ligne.
- **Mesure hors ligne** (archive des comptes rendus du 26 décembre, `contenu-41-scripts/cr_meta.py`) :
  - les 24 séances de décembre (du 1er au 18) : délai entre la séance et la dernière génération du compte rendu, 4,8 à 10,5 jours ; médiane 7,3 ; 17 sur 24 au-delà de 7 jours. Les dernières séances sont tronquées par la date de l'archive ;
  - novembre : 3,9 à 29,0 jours ;
  - tous les comptes rendus de l'archive sont en version « avant_JO » : le compte rendu définitif n'y paraît jamais, son délai ne se mesure pas ici ;
  - les mises au point : listes sans date dans les scrutins (42 scrutins de décembre en ont) ; l'archive ne date pas leur parution.
- **Conclusion : 14 jours.** La condition de D-196 point 8 (mises au point et compte rendu définitif en moins de 7 jours) n'est pas montrée ; le compte rendu de séance lui-même paraît en plus de 7 jours dans 17 cas sur 24. À remesurer en ligne quand les sites reviennent, sur les pages des scrutins de décembre.

## 6. Vérifications à lancer (D-071, modèle de relecture) et relectures

- Aucune fiche n'est prête. Pour chaque fiche écrite à partir des pistes ci-dessus, et pour chaque ébauche d'essai : fidélité (« ce paragraphe est-il la raison de ce vote-là ? », et « raison dite, pas déduite » pour une intervention courte), annotation à l'aveugle (paquets A puis B), relevé indépendant du vote, recoupement avec les essais par un vérificateur qui n'a pas ouvert les dossiers des essais.
- Recoupement indépendant des corrections du crible de cette passe (les drapeaux « essai » ajoutés et retirés).
- Game design : la table proposée et sa variante (`notes/d196/`).
- Juridique : la liste datée des candidatures déclarées, avant tout troisième texte.
- Orchestrateur : le retrait de 6183.
