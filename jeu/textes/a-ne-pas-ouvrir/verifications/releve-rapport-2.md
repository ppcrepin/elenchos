Relevé fait pour les 18 scrutins, sans ouvrir les clés, les fiches ni le lot. Aucun commit.

**Fichiers écrits**
- `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/reprise-1/releve/reponses-votes.json` : 12 scrutins (8856, 10285, 8611, 6023, 9794, 3261, 7438, 10102, 3685, 6201, 3274, 4789).
- `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/jours-12-et-suivants/releve/reponses-votes.json` : 6 scrutins (9341, 5830, 8797, 8610, 8811, 8517).

Les deux sont au format de `comparer.py`, avec une clé `sources` par scrutin. Je n'ai pas lancé `comparer.py`, puisqu'il lit la clé. Aucun nom de modèle dans les fichiers (contrôle par recherche de mots).

**Sources** : open data déjà téléchargé (scrutins, dossiers, acteurs et organes, comptes rendus), les amendements extraits de l'archive, et les 18 pages publiques des scrutins, qui confirment toutes objet et issue. Téléchargements dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releveur-dl-2/`, scripts dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releveur-scripts2/`.

**Confirmé partout** : objet, issue, date, et le vote et le groupe de chaque orateur nommé. Tous ont voté, et aucune mise au point ne les concerne.

**Points à trancher, preuve dans `sources`**
1. **7438, auteur** : le titre du scrutin (open data et page) dit « amendement n° 18 de M. Bentz ». Le fichier de l'amendement n° 18 et le compte rendu donnent Patrick Hetzel (Droite Républicaine, dépôt 2026-06-11). L'amendement identique de M. Bentz est le n° 94. J'ai relevé Hetzel.
2. **3261, étape et suite** : l'amendement de suppression est adopté, l'article unique tombe, puis l'auteure retire le texte le jour même (compte rendu et dossier). J'ai mis suite `texte_retire` et étape `aucune`, car rien n'est allé au Sénat. Si la convention veut `navette` pour tout amendement adopté, c'est un écart de convention, pas de fait.
3. **9341 et 8811, étape** : amendements adoptés au projet de loi de finances pour 2027, relevés `navette`. L'Assemblée a ensuite rejeté l'ensemble le 2026-11-04, donc ils n'ont pas été transmis.
4. **6023 et 10102, date de dépôt** : projets de loi du Gouvernement déposés d'abord au Sénat. J'ai mis le premier dépôt (2025-10-14 et 2026-06-25) ; les dépôts à l'Assemblée sont le 2025-11-18 et le 2026-07-09. Pour le Gouvernement, `nom` vaut « Gouvernement » et `groupe` vaut `null`.
5. **Libellés de commission** : « commission spéciale » pour 9794 et 8517 ; « commission des affaires culturelles et de l'éducation » pour 4789 et 5830. Un écart de pur libellé est possible.
6. **3274** : auteur relevé = l'auteur de la proposition de loi (Thierry Frappé, Rassemblement National, dépôt 2025-09-16), puisque l'objet est un article. Suite `null` : la discussion a été renvoyée à une séance ultérieure, sans chute ni retrait.
7. **5830** : le dépôt de l'amendement (2025-03-03) précède la séance d'un an ; c'est ce que donne le fichier.

Aucun scrutin n'est resté sans confirmation ; seul l'auteur du 7438 oppose deux sources officielles.