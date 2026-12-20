## Agent Contenu : où en sont les textes du jeu (20 décembre 2026, soir)

**En bref : 20 fiches écrites sur 62 cases ; il en reste 39 pour les jours, et les 3 réserves.** Aucun contrôle automatique ne bloque. Le récit complet, avec les candidats écartés et la méthode pour la suite, est dans `jeu/textes/a-ne-pas-ouvrir/ETAT.md`.

### 1. Ce qui est fait
- **Nombre de fiches.** 20 en tout : les 3 textes d'entrée et les jours 1 à 17. Le lot reste à l'état `provisoire`.
  - 10 sont nouvelles. Ce sont les 4 remplacées : T01, T06, T07, T08. Ce sont aussi les 6 jours suivants : T15 à T20, pour les jours 12 à 17.
  - 10 ont été corrigées : T02 à T05 et T09 à T14.
- **Recoupement avec les essais.**
  - T01 est remplacé par l'impôt sur la fortune (scrutin 8856). Ce texte était prévu au jour 23 ; l'ancienne réserve 3 (8797) a pris sa place.
  - T06 est remplacé par la suppression de l'interdiction d'affaiblir le chiffrement (9794).
  - Les jours 26, 27, 40 et 46 sont devenus des cases « à remplacer ».
  - Nouveaux candidats à recouper, notés dans `ETAT.md` : 8856, 9794 et 7438.
- **Vérification de fidélité.** Toutes les corrections du rapport sont appliquées, ainsi que les sept dates de dépôt.
  - T08 prend le remplaçant conseillé : le scrutin 7438, qui supprime l'article 2.
  - T07 est remplacé à son tour. Après la fidélité et l'annotation, le côté « pour » n'avait plus aucune raison attendue, et le débat n'en offrait pas. Le nouveau texte est le scrutin 3261 : même tension, même sens.
- **Annotation à l'aveugle (7 écarts).** J'ai retenu la lecture de l'annotateur, puis appliqué la règle « une raison inattendue de chaque côté, ou aucune ». T02, T04 et T11 ont été rééquilibrés en remplaçant des raisons.
- **Relevé des votes.** La convention du format est gardée sur deux points :
  - un amendement rejeté a l'étape « aucune » (table C9) ;
  - l'auteur est le premier signataire de l'amendement.

  Une vraie correction : T13 avait bien une suite. Le texte a été retiré le soir même ; je l'ai vérifié dans le compte rendu.
- **Titres en « Supprimer ».** La forme des titres ne change pas ; c'est le mélange qui change. Aux jours 1 à 11, on a maintenant 3 adoptés pour 4 rejetés, au lieu de 1 pour 4. Le contrôle C21 est désormais vérifié aussi sur la phrase fixe de la ligne 3.
- **Raisons de droit.** Règle adoptée pour toutes les fiches : une raison de droit n'est jamais la raison attendue d'un côté.
- **Option C** (remonter à 24 mois pour les cinq cases « à pourvoir ») : appliquée en arbitrage de l'équipe. Elle ne touche aucune décision validée. Le plan de l'équipe dit « remonter 12 à 18 mois », mais ajoute « Contenu confirmera ce chiffre » ; le document de projet ne fixe aucune durée. Pour le porteur, c'est une information, pas une question : cinq textes auront environ deux ans quand ils seront servis. **Aucune de ces cinq cases n'est encore pourvue.**
- **Paquets de vérification**, rangés à part ; les paquets des jours 1 à 11 ne sont pas touchés :
  - `verifications/reprise-1/` : 12 textes et 29 raisons (fiches remplacées ou corrigées) ;
  - `verifications/jours-12-et-suivants/` : 6 textes et 24 raisons.
- **Outils** :
  - **Ajoutés** :
    - `ajouter.py` et `corriger.py` : les extraits sont recopiés par le programme, et l'orateur, son vote et son groupe sont vérifiés ;
    - `amendement.py` : lit l'open data des amendements (dispositif, date de dépôt). Je l'ai téléchargé dans le dossier de travail ;
    - `actes.py` : étapes d'un dossier.
  - **Modifiés** : `construire.py` et `planifier.py`.

### 2. Ce qui bloque, ou ce que vous devez trancher
1. **Auteur de T08.** Le titre du scrutin nomme Christophe Bentz. Dans l'open data, l'amendement n° 18 est de Patrick Hetzel ; celui de Bentz est le n° 94, identique. J'ai suivi le titre du scrutin, comme le veut la convention.
2. **T07.** Le texte entier tombe le jour même, mais la table C9 n'autorise pas `texte_tombe` pour un amendement adopté. À voir avec Back-end et UX.
3. **« Tradition ou changement ».** Seulement 4 textes du jour, plus une réserve, et le stock de 18 mois n'en a pas d'autre. Il faut soit le dire au porteur, soit chercher dans la fenêtre de 24 mois, au-delà des cinq cases convenues.
4. **Équilibre entre groupes, sur les 20 fiches.**
   - Au-dessus de la borne : Ensemble pour la République et Droite Républicaine.
   - En dessous : Les Démocrates, Horizons & Indépendants et LIOT.

   La suite doit privilégier ces trois derniers groupes.
5. **Candidats écartés en lisant les débats**, remplacés par des cases « à remplacer » : 8738, 4832, 9049, 5850, 8828, 10108. Quatre autres restent dans la table mais sont douteux : 8308, 6077, 5428, 3478.

### 3. Ce qui reste
- 39 cases du jour : 23 candidats, 11 « à remplacer » et 5 « à pourvoir ». Plus les 3 réserves.
- La vérification de fidélité :
  - des fiches T01, T06, T07, T08 et des fiches corrigées ;
  - des fiches T15 à T20 ;
  - plus l'annotation et le relevé des votes pour les deux nouveaux paquets.
- Le lot passera à `final` quand tout sera vérifié.

Rien n'a été écrit hors de `jeu/textes/a-ne-pas-ouvrir/`, à part les téléchargements dans le dossier de travail (`contenu-dl-amendements/`). Aucun commit de ma part. Aucun nom de modèle ni adresse e-mail dans ce dossier ; je l'ai vérifié avec le même contrôle que le dépôt.
