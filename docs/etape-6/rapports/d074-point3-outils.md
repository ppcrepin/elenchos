# D-074, point 3, dans les outils : le septième texte par commission

*Back-end, avec Contenu, 22 décembre 2026. Pour l'orchestrateur. Ce rapport ne contient aucun sujet de texte ni aucun nom de député, et ne nomme pas les quatre grandes tensions (le porteur joue).*

## 1. Ce qui est fait

**La règle.** D-074, point 3 : « un septième texte par commission sur une fenêtre de 28 jours, seulement si le plafond de six bloque une des quatre grandes tensions ». Dans le contrôle C25 et dans `construire.py`, une fenêtre de 28 textes du jour (les textes d'entrée comptés avec la première) peut désormais compter sept textes d'une même commission, à deux conditions :
- l'un des sept porte une des quatre grandes tensions (D-074, point 5) ;
- Contenu le désigne comme septième texte, par une clé dans `confirmations.json`.

Restent toujours bloquants : un huitième texte, sept textes dont aucun ne porte une grande tension, et sept résolutions sans commission.

**Pourquoi une clé, et pas une règle seule.** Que le plafond « bloque » une grande tension dépend du stock de candidats : aucun programme ne peut le voir. Le code tient les bornes (sept au plus, une grande tension), et la confirmation de Contenu atteste le reste. C'est le mécanisme déjà employé pour D-074, point 2 (C27). La clé porte l'empreinte du texte : un texte modifié perd sa désignation. Depuis la relecture, elle porte aussi l'empreinte des sept textes de la fenêtre (partie 4).

**Mode d'emploi pour Contenu.** Pour chaque groupe de sept, l'outil propose une clé par texte possible (motif « septième texte de la commission »). Contenu en confirme une seule, celle du texte qu'il a placé, et les autres disparaissent ; l'outil n'en refuse pas une seconde : Contenu n'en pose qu'une. Deux fenêtres éloignées qui comptent chacune sept textes demandent chacune leur septième texte. Une clé posée quand la fenêtre n'en compte que six est relevée « sans objet ».

**Fichiers touchés.**
- `jeu/src/serveur/controles-textes.ts` : la liste `GRANDES_TENSIONS`, C25, un motif de plus, la clé calculée à un seul endroit.
- `jeu/textes/a-ne-pas-ouvrir/outils/construire.py` : la même règle. Une fenêtre à sept avec une grande tension y passe dans « À confirmer », avec les textes possibles ; l'outil ne lit pas `confirmations.json`, comme pour ses autres contrôles.
- `jeu/textes/FORMAT.md` : la ligne de C25, le champ `commission`, la partie 10.
- `jeu/tests/socle/textes-sans-base.test.ts` : cinq tests nouveaux, deux tests adaptés.

**Les tests.**
- Septième texte sur une grande tension : à confirmer, puis accepté avec sa clé ; refusé de nouveau si le texte change.
- Septième texte sur une autre tension : refusé. La clé qui le désigne est sans objet ; sept textes tous sur de petites tensions restent bloquants, et aucune clé n'est proposée.
- Huitième texte : refusé, même avec toutes les clés posées.
- Fenêtre sous le plafond : rien ne change.
- Deux fenêtres à sept, éloignées : il faut deux désignations.

Les deux tests de C25 qui faisaient passer une commission à sept attendaient « bloquant ». Comme les sept textes y comptent des grandes tensions, ils voient désormais « à confirmer ». Ils ont été adaptés, et le cas des huit textes y a été ajouté.

**Vérifications.**
- `npx tsc -p tsconfig.json && npm run -s controle` : OK.
- Le lot réel, `--lancement --comptes`, premier jour au 21 puis au 22 décembre : OK. La sortie complète, constats compris, est identique ligne à ligne à celle de la version d'avant.
- `construire.py`, avant et après, sur la source actuelle (sorties dans le dossier de travail, pas dans le dépôt) : contrôles identiques. Le lot construit est identique octet pour octet à `lot-test.json`.
- La suite complète, sur la base de test : 864 tests, 0 échec.
- Ni `lot-test.json`, ni `confirmations.json`, ni `source/`, ni `verifications/` n'ont été touchés.

**Pour le candidat du jour 24.** Une fois sa fiche écrite et placée, l'outil proposera les clés de la fenêtre. Contenu confirme celle de la nouvelle fiche, après l'accord de l'orchestrateur que le cas s'applique (`ETAT.md`). Il faut vérifier au passage qu'aucune fenêtre n'atteint huit textes, et qu'aucun texte ajouté à cette commission ne profite d'une désignation ancienne : depuis la relecture, l'outil y veille, puisqu'un autre groupe de sept redemande la clé (partie 4).

## 2. Décisions touchées

D-074, point 3, est appliqué ; il modifie D-064 pour ce seul cas, comme D-074 le dit déjà. Aucune autre.

## 3. Limites et lectures à confirmer par Contenu

- **La liste des quatre grandes tensions est déduite.** Elle vient de la cible B1 de Game design (`jeu/outils/simuler-portrait.ts`) et du fait que les quatre petites sont celles des valeurs rares (`couvrir-les-textes.md`, partie 2). Aucune liste écrite par Contenu ne la donnait : à confirmer. Elle n'est écrite que dans le code, ses tests et `construire.py`.
- **Résolutions sans commission** : aucune exception. C'est une lecture stricte de « par commission ».
- **Un texte d'entrée peut être désigné** dans la première fenêtre, puisqu'il compte avec elle.
- **Le code ne sait pas quel texte a été « ajouté »** : sept textes en place restent sept textes, dans quelque ordre qu'on les ait placés. La désignation par Contenu en tient lieu.
- **Hors de ce travail** : dans `FORMAT.md`, la justification de C24 (« huit tensions qui circulent à parts égales ») contredit la cible B1. Elle est à corriger quand cette cible entrera dans C24 (`couvrir-les-textes.md`, partie 6).

## 4. Corrigé le 22 décembre après relecture

Relectures : Cohérence (`d074-point3-coherence.md`, compatible avec réserves) et le Vérificateur (`d074-point3-verification.md`, OK avec corrections mineures, clarté 7/10). Tout est appliqué, avec un durcissement décidé par l'orchestrateur.

**Le durcissement : la clé couvre les sept.** Le Vérificateur a relevé que la clé liait le texte désigné, pas les six autres. Un texte ajouté plus tard à la commission pouvait donc former un nouveau groupe de sept sans que personne le revoie. Désormais :
- l'endroit de la clé porte l'empreinte des sept textes de la fenêtre : les huit premiers caractères du SHA-256 de leurs identifiants triés, joints par des virgules. Exemple : `C25:T40:1a2b3c4d:PO000101:septieme:9f8e7d6c` ;
- si les sept changent, la désignation est redemandée, même pour le texte déjà désigné ;
- deux fenêtres qui se recouvrent avec deux groupes de sept différents demandent chacune leur clé ;
- deux fenêtres qui comptent les mêmes sept partagent une clé.

La clé reste calculée à un seul endroit (`Collecteur.cle`). `construire.py` fait le même calcul (`empreinte_des_sept`) et rend une ligne par groupe de sept, avec son empreinte. Sur quatre lots inventés, le serveur et `construire.py` trouvent les mêmes groupes et les mêmes empreintes.

**Les autres corrections.**
- `FORMAT.md`, C25 :
  - le critère strict de Cohérence, mot pour mot (« seulement quand la commission ne peut pas revenir à six textes dans cette fenêtre… ») ;
  - « arbitrage de l'équipe à ratifier » pour la liste des quatre grandes tensions ;
  - les résolutions sans commission présentées comme une lecture de Back-end, pas comme une exigence de D-074 ;
  - la cellule allégée : la clé et son mode d'emploi passent dans la partie 10, avec « l'outil n'en refuse pas une seconde ».
- `FORMAT.md`, partie 7 : une clé est en quatre morceaux ; l'endroit peut lui-même contenir « : ».
- Commentaires de `controles-textes.ts` (C25 et en-tête) et de `construire.py` : les mêmes formulations.
- Tests : le titre et l'assertion du texte modifié (corrections 1 et 2 du Vérificateur) ; quatre tests nouveaux :
  - deux textes possibles, un seul confirmé ;
  - un texte d'entrée désigné, puis accepté ;
  - le bord de la fenêtre (rangs 5 à 32 relevés, rangs 5 à 33 acceptés) ;
  - la clé perdue quand le septième change, avec le même texte désigné, et les fenêtres qui se recouvrent.
- Ce rapport : corrections 6 et 7 du Vérificateur, et la remarque 4 de Cohérence (partie 1).

**Une limite, dite franchement.** L'empreinte des sept suit les identifiants, pas les contenus. Si l'un des six autres textes est réécrit sous le même identifiant, par exemple avec une autre tension, la clé tient. Contenu le revoit à chaque reprise d'un texte de cette commission. L'option inverse, une empreinte des contenus des sept, redemanderait la clé à chaque virgule corrigée dans l'un d'eux.

**Ce qui n'est pas fait : les deux bornes de D-074, point 2, ne sont contrôlées nulle part** (question de Cohérence, à trancher par l'orchestrateur) :
- `construire.py` ne compare aucune date de vote à une limite ; il vérifie seulement que le dépôt et la séance précèdent le vote (C8) ;
- le serveur relève seulement, texte par texte, un vote de plus de 18 mois (C27, à confirmer). Il ne compte pas la part de ces textes dans le lot (au plus un cinquième) et ne refuse aucun vote au-delà d'environ deux ans et demi ;
- aucun contrôle ne vérifie non plus que le vote est de l'Assemblée actuelle (`scrutin.legislature`). C22 relève une autre législature en note seulement ;
- dans les autres outils de Contenu, `stock.py` a une date minimale facultative, pour le stock brut, pas pour le lot ;
- la ligne C27 de `FORMAT.md` ne cite pas D-074, point 2.

Ce n'est pas un défaut d'une ligne. Aujourd'hui, ces deux bornes ne tiennent que par les confirmations de C27 que pose Contenu. Proposition, non faite ici : dans C27, compter les votes de plus de 18 mois contre un cinquième du lot, et refuser un vote antérieur à l'Assemblée actuelle.

**Vérifications après correction.**
- `tsc` (serveur et interface), puis `npm run controle` : OK.
- Le lot réel, `--lancement --comptes`, premier jour au 21 puis au 22 décembre : OK, sortie identique octet pour octet à celle d'avant la correction. Le lot n'a aucun septième texte.
- `construire.py` : le lot construit est identique octet pour octet à `lot-test.json`, et les contrôles et les fiches à ceux d'avant (23 textes, 0 bloquant, 21 à confirmer).
- La suite complète, sur la base de test : 868 tests, 0 échec.
- Ni `lot-test.json`, ni `confirmations.json` (qui ne porte aucune clé de C25), ni `source/`, ni `verifications/` n'ont été touchés.
