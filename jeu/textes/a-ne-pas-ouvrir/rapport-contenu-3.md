## Agent Contenu (troisième passe) : où en sont les textes du jeu

**En bref.** Le lot compte 23 fiches : les 3 textes d'entrée et les jours 1 à 20. L'une d'elles, T05 au jour 2, est à remplacer. Il reste donc 22 fiches servables, et les jours 21 à 56 sont tous ouverts. Le lot n'est pas fini : trois points bloquent au serveur (point 2 ci-dessous). Rien n'a été commité, et rien n'a été écrit hors de `jeu/textes/a-ne-pas-ouvrir/`, à part mon dossier de travail `contenu-suite/` dans le scratchpad. Aucun nom de modèle ni adresse dans le dossier ; je l'ai vérifié avec le motif du contrôle du dépôt. Tout est consigné dans `ETAT.md`, section « troisième agent ».

### 1. Ce qui est fait

**Fiches nouvelles : 5**
- T21, jour 18 : listes paritaires dans les petites communes, scrutin 1303 (« Tradition ou changement »). Le texte vient de la fenêtre de 24 mois.
- T22, jour 19 : analyse automatique des vidéos dans les magasins, scrutin 5287.
- T23, jour 20 : délai pour déclarer un enfant délaissé, scrutin 8322 (« Tradition ou changement »).
- Une sixième fiche est prête mais pas placée : assurance chômage, scrutin 7260, rangée dans `source/en-attente/7260.json`. Elle ne peut entrer qu'au jour 29 ou après, car les affaires sociales sont déjà à 6 dans la fenêtre des jours 1 à 28 (C25).

**Remplacements imposés par vos arbitrages : 2**
- T15 (jour 12) : définition du viol fondée sur le consentement, scrutin 3061. La case change de tension.
- T19 (jour 16) : déblocage de l'épargne salariale, scrutin 10429.

**Corrections de T01 à T20**
- Toutes les corrections de la fidélité, seconde passe, sont appliquées sur 13 fiches. Pour T08, l'auteur est désormais Patrick Hetzel, selon l'open data et le compte rendu.
- Annotation à l'aveugle : T07, T08 et T20 sont rééquilibrés (règle A.7, points 6 et 10).
- T07 : suite `texte_retire`, étape `aucune`.
- Outil : `ajouter.py` rend désormais un saut de ligne du compte rendu par une espace, et `corriger.py` passe par lui. J'ai repassé les 84 extraits : exactement les cinq extraits signalés changent.

**Vos arbitrages (a) à (d)**, notés dans `ETAT.md` et appliqués :
- (a) Le budget 2027 et la sécurité sociale 2027 ont bien été rejetés ensuite. J'ai retiré 9359, 8813 et 8887 de la table.
- (b) Au plus deux fiches par dossier. Pour le budget 2027, je garde T01 et T17. T05 et deux cases de la table sont retirés, ainsi que 3434 (sécurité sociale 2026).
- (c) Étape `aucune` : appliquée à T07 ; T06, T10 et T16 ont bien été transmis.
- (d) Libellés de commission en entier : appliqués.

**Vos consignes**
- **« Tradition ou changement » : 6 textes du jour dans la table**, 3 « tradition » et 3 « changement » (D-064 tenu). Quatre sont écrits (T08, T15, T21, T23), deux cases restent ouvertes. Dans la fenêtre de 24 mois, je n'ai trouvé qu'**un** texte utilisable, le 1303. Les autres viennent du stock de 18 mois.
- **Égalité entre groupes (C22)** : sur les 92 raisons écrites, tous les groupes sont dans les bornes. Les Démocrates passent de 4 à 8, Horizons & Indépendants de 4 à 7, LIOT de 4 à 6.
- **Recoupement avec les essais** : les nouveaux candidats sont listés dans `ETAT.md`, à faire recouper (1303, 10429, 3061, 5287, 7260, 8322).

**Paquets de vérification**
- `verifications/jours-18-et-suivants/` : T15, T19, T21, T22, T23, soit 5 textes et 20 raisons, avec le relevé des votes et le recoupement.
- `verifications/reprise-2/` : les fiches corrigées, soit 13 textes et 7 raisons nouvelles, plus le relevé des votes de T07 et T08.
- La fidélité reste à faire sur toutes ces fiches. Les paquets T15 et T19 de `verifications/jours-12-et-suivants/` décrivent les anciennes fiches ; ils ne valent plus.

### 2. Ce qui bloque

1. **Le serveur compte l'objet du vote comme une forme, nos outils non (C21).** Avec T15, T19 et T21, les jours 1 à 28 comptent 5 textes entiers, tous adoptés. Le serveur bloque (`node outils/controle-textes.ts`), alors que `controles.md` ne voit rien. C'est moi qui ai créé ce cas.
   - Je recommande de passer T21, T15 et T19 sur un article ou un amendement, et d'aligner `construire.py` et `planifier.py` sur le serveur. Une suite de textes entiers tous adoptés annoncerait le vote (D-041).
   - L'autre voie : l'équipe confirme que l'objet n'est pas une forme, et Back-end aligne le serveur.
   - Je n'ai pas eu le temps de faire la correction.
2. **Libellés de commission en entier contre la limite de C5 (80 caractères).** Trois fiches bloquent : T06 (148 caractères), T20 (309) et T23 (91). C'est à Back-end de relever la limite ; la commission n'est jamais affichée.
3. **T05 (jour 2) à remplacer.** Je n'ai trouvé hors budget aucun texte « mérite » rejeté.
4. **C23 au serveur, sur le lot écrit** (sécurité : 1 sens 0 pour 4 sens 1). La table le corrige dans les jours suivants.

### 3. Ce qui reste

- **Jours 21 à 56 : 36 cases**, dont 21 « à remplacer », 10 candidats et 5 « à pourvoir » dans la fenêtre de 24 mois. Plus 3 réserves.
- **Candidats écartés à la lecture**, remplacés par des cases « à remplacer » : 8612, 8696, 7001, 10401, 8421, 8308. Raisons dans `ETAT.md`.
- **Le rendement est faible.** Les candidats restants de la table sont souvent douteux, et la règle (b) prive le lot des budgets. Les textes « égalité ou mérite » et les amendements de suppression adoptés, dont C21 a besoin, sont rares.

### 4. À dire au porteur, ou à faire relire par UX

- T21 (vote d'avril 2025) aura environ deux ans quand il sera servi. D-064 n'avait pas retenu « un texte de plus de deux ans » pour cette tension.
- T21 a pour auteure une ancienne députée de la 15e législature, et T19 un sénateur. J'ai ajouté leurs groupes à la liste fermée.
- La tension de T21, T15, T23 et T19 est à surveiller à l'annotation.

Fichiers utiles : `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/ETAT.md`, `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/controles.md`, `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/table.md`, `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/source/en-attente/7260.json`.