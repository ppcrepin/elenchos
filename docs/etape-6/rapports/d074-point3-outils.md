# D-074, point 3, dans les outils : le septième texte par commission

*Back-end, avec Contenu, 22 décembre 2026. Pour l'orchestrateur. Ce rapport ne contient aucun sujet de texte ni aucun nom de député, et ne nomme pas les quatre grandes tensions (le porteur joue).*

## 1. Ce qui est fait

**La règle.** D-074, point 3 : « un septième texte par commission sur une fenêtre de 28 jours, seulement si le plafond de six bloque une des quatre grandes tensions ». Dans le contrôle C25 et dans `construire.py`, une fenêtre de 28 textes du jour (les textes d'entrée comptés avec la première) peut désormais compter sept textes d'une même commission, à deux conditions :
- l'un des sept porte une des quatre grandes tensions (D-074, point 5) ;
- Contenu le désigne comme septième texte, par une clé dans `confirmations.json`.

Restent toujours bloquants : un huitième texte, sept textes dont aucun ne porte une grande tension, et sept résolutions sans commission.

**Pourquoi une clé, et pas une règle seule.** Que le plafond « bloque » une grande tension dépend du stock de candidats : aucun programme ne peut le voir. Le code tient les bornes (sept au plus, une grande tension), et la confirmation de Contenu atteste le reste. C'est le mécanisme déjà employé pour D-074, point 2 (C27). La clé porte l'empreinte du texte : un texte modifié perd sa désignation.

**Mode d'emploi pour Contenu.** Pour chaque fenêtre à sept, l'outil propose une clé par texte possible (motif « septième texte de la commission »). Contenu en confirme une seule, celle du texte qu'il a placé, et les autres disparaissent. Deux fenêtres éloignées qui comptent chacune sept textes demandent chacune leur septième texte. Une clé posée quand la fenêtre n'en compte que six est relevée « sans objet ».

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

**Pour le candidat du jour 24.** Une fois sa fiche écrite et placée, l'outil proposera les clés de la fenêtre. Contenu confirme celle de la nouvelle fiche, après l'accord de l'orchestrateur que le cas s'applique (`ETAT.md`). Il faut vérifier au passage qu'aucune fenêtre n'atteint huit textes.

## 2. Décisions touchées

D-074, point 3, est appliqué ; il modifie D-064 pour ce seul cas, comme D-074 le dit déjà. Aucune autre.

## 3. Limites et lectures à confirmer par Contenu

- **La liste des quatre grandes tensions est déduite.** Elle vient de la cible B1 de Game design (`jeu/outils/simuler-portrait.ts`) et du fait que les quatre petites sont celles des valeurs rares (`couvrir-les-textes.md`, partie 2). Aucune liste écrite par Contenu ne la donnait : à confirmer. Elle n'est écrite que dans le code et dans `construire.py`.
- **Résolutions sans commission** : aucune exception. C'est une lecture stricte de « par commission ».
- **Un texte d'entrée peut être désigné** dans la première fenêtre, puisqu'il compte avec elle.
- **Le code ne sait pas quel texte a été « ajouté »** : sept textes en place restent sept textes, dans quelque ordre qu'on les ait placés. La désignation par Contenu en tient lieu.
- **Hors de ce travail** : dans `FORMAT.md`, la justification de C24 (« huit tensions qui circulent à parts égales ») contredit la cible B1. Elle est à corriger quand cette cible entrera dans C24 (`couvrir-les-textes.md`, partie 6).
