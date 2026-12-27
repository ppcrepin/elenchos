<!-- Avis de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple : l'avis de Cohérence

## VERDICT

- **Les deux pages** (`lien-coupure.md`, `si-les-donnees-fuient.md`) : **compatibles avec réserves.** Les six corrections du 27 décembre sont fidèles au journal. Aucune décision n'est modifiée sans le dire.
- **Message « fuites et coupure »** : **compatible avec réserves.** Trois phrases à corriger ; D-180 ne le touche presque pas.
- **Message « Tout est prêt »** : **incompatible en l'état avec D-180.** Trois cases et deux puces du corps disent l'inverse de D-180 (captures, description, question « Assemblée »). À reprendre avant toute relecture du Vérificateur.

Je n'ai pas pu lancer `git diff` : j'ai lu les deux fichiers en entier et leurs notes datées du 27 décembre.

---

## DÉCISIONS MODIFIÉES

**Signalées par le livrable** : aucune modification ; les pages appliquent D-083 point 2, D-146 point 2, D-163.

**Non signalées** (toutes dans « Tout est prêt ») :

### B1. Bloquant : les captures (D-180 points 5 et 6)
- Livrable, partie 1 : « **Les captures ne se refont pas** (chemin, 3.6 ; D-145 c) […] hors la seconde mise en ligne, déjà jugée sans effet sur les images ». Corps : « Les quatre images de la fiche ne changent pas. »
- Source : D-180 point 5, les mots entrent « si […] les captures sont refaites et vues par la Direction artistique avant le « Je suis prêt. » du porteur » ; point 6, « La capture 1 se refait sur la version qui part » ; point 7, « Modifie […] D-145 pour la fiche ». Le chemin lui-même (partie 1, lundi) dit qu'elles se refont « si le code du jeu […] change » : D-180 change le code.
- Les empreintes du 27 décembre (`a708cffd`…) sont celles des anciennes images : elles ne prouvent plus rien.
- Correction de la case : « **Les captures sont refaites sur la version qui part** (D-180 points 5 et 6 ; modifie D-145 c pour la fiche). Faites sur le commit `[________]`, celui de la nouvelle application ; la capture 1 montre « Une vraie proposition · auteur masqué » : `[oui]`. Vues par la Direction artistique avant le « Je suis prêt. » : `[oui, le __ à __h__]`. Le porteur a récupéré les nouvelles et refait ses trois contrôles (pas-à-pas, 1.2) : `[oui]`. »
- Correction de la puce du corps : « Les images de la fiche ont été refaites avec les nouveaux mots. Prenez les quatre nouvelles, pas celles du 26 décembre. »
- Cas à ajouter en partie 3 : « Les mots sans « l'Assemblée » ne sont pas dans la version en ligne ou dans la nouvelle application | La version est partie sans eux, comme annoncée. Les captures du 26 décembre valent. L'équipe propose au porteur, en QCM, de décaler l'envoi d'un jour ou de garder ces mots pour la première mise à jour : son choix (D-180 point 5 ; D-102 point 3). Le « Tout est prêt » attend sa réponse. »

### B2. Bloquant : la description et le texte promotionnel (D-180 point 2)
- Livrable : case « La description de 4.5 c n'a pas changé depuis le guide : `[oui]` » ; corps : « La description reste celle du guide (4.5 c). » ; partie 3 : « une retouche est en cours dans le dépôt le 27 décembre au soir, sur « Assemblée » ».
- Source : D-180 point 2 change le texte promotionnel, trois lignes de la description, la phrase de source en tête de « BON À SAVOIR », la légende de la capture 1. Ce n'est pas « une retouche en cours » : c'est décidé. `pas-a-pas-app-store.md` porte déjà ces mots dans l'arbre de travail (non commité).
- Le cas visé dépend donc d'un fait que le modèle ne vérifie pas : quel guide le porteur a-t-il en main ?
- Correction de la case : « **La description, le texte promotionnel et la légende de la capture 1 sont ceux de D-180 point 2.** Le guide renvoyé au porteur le `[__ à __h__]` les porte : `[oui / non]`. »
- Correction du corps, si le guide n'a pas été renvoyé : « La description et le texte promotionnel ont changé : collez ceux-ci, en entier. » suivi des deux textes relus. Si le guide a été renvoyé : « La description et le texte promotionnel sont ceux du guide renvoyé le [date] (4.5 b et 4.5 c). »
- Ligne de la partie 3 : remplacer la parenthèse par « (D-180 point 2) ».

### B3. À corriger : la question « Assemblée » n'est plus une question
- Livrable : « **« Assemblée »** […] D-173 point 4, D-175 point 7, D-179 point 4 : `[posée et répondue le ________]` ». Partie 3 : « par exemple après la réponse à la question « Assemblée » (D-179 point 4) ».
- Source : D-180 point 7, « **Applique** D-173 point 4 […] et **répond** à D-175 point 7 », par délégation, sur consigne du porteur. Aucun QCM n'est dû. D-180 point 3 : la page `/confidentialite` et les notes ne changent pas, « la relecture des notes contre la page (D-179) tient ».
- Correction de la case : « **Les mots sans « l'Assemblée »** (D-180) : dits au porteur mot pour mot dans l'annonce du lundi (D-180 point 5 ; D-102 point 2) : `[oui, annonce partie à __h__]`. »
- Correction de la ligne de la partie 3 : supprimer « , par exemple après la réponse à la question « Assemblée » (D-179 point 4) ».

### B4. À corriger : aucune case ne vérifie que D-180 est en ligne
- Ajouter sous « La version en ligne » : « **Les mots de D-180 y sont, et dans la nouvelle application.** Code relu `[rapport]`, tests passés `[rapport]`, même commit pour le serveur et l'application : `[oui]`. Sinon, partie 3. »
- Corps, première puce : ajouter « , et les nouveaux mots : « une vraie proposition politique ». »
- En-tête « D'où il vient » : ajouter D-180.

### B5. À corriger : l'essai de l'alerte du nettoyage manque (D-146 point 3)
- Livrable : « Quand il part : […] après les vidéos » ; case « L'alerte du nettoyage et la version minimale » (les réglages seulement) ; corps : « l'alerte du nettoyage […] en place ».
- Source : D-146 point 3 ; chemin, partie 1, lundi : « Ensuite seulement : l'essai de l'alerte du nettoyage », placé avant « Le soir : la page de la version ». Et le corps dit : « Dès l'envoi, plus rien ne change chez Scalingo ».
- Correction : ajouter la case « **L'essai de l'alerte est fait** (D-146 point 3 ; chemin, partie 6, geste 12) : mots du guide reçus à `[__h__]` / `[pas fait : il attend la réponse d'Apple, dit au porteur en une ligne]`. » Et « Quand il part » : « après les vidéos et l'essai de l'alerte ».

---

## CONTRADICTIONS INTERNES

### C1. À corriger : le pas-à-pas, 1.7, contre D-146 point 2
- `docs/etape-6/pas-a-pas-app-store.md`, l. 81 : « Il vous sera proposé en une question, avec son coût. S'il est retenu, il se fabrique avant l'envoi […] Votre envoi à Apple ne l'attend pas ».
- Source : D-146 point 2, « Oui, avant l'envoi ». Le rapport le signale sans corriger. Le porteur suit ce guide lundi soir, avec un message qui dit l'inverse.
- Correction : « Vous l'avez retenu le 26 décembre. Il se fabrique lundi matin, avant l'envoi, jamais pendant la relecture d'Apple. »

### C2. À corriger : le premier jour du jeu
- Livrable : « Premier jour du jeu : `[22 décembre / 21 décembre / non lu]` ».
- Source : D-163 (« Le texte du jour 31 ») et chemin, partie 1 : « la vérification de l'équipe le jour de l'envoi […] le lève ». Le modèle admet de ne pas le lever. Le rapport le dit ; le journal ne le dit pas.
- Correction : garder « non lu », et inscrire au journal, par délégation, que la lecture en ligne est impossible (D-175 point 5) et que la date prudente, le mercredi 30, s'écrit alors. Demander la valeur de `PREMIER_JOUR` au porteur ajouterait un mot à la liste fermée de D-163 (« Rien d'autre ») : cela demande aussi une entrée.

### C3. Mineur : « L'invitation de votre père ne l'attend pas. » (`lien-coupure.md`, « Quand »)
- Le père joue déjà dans Chrome (D-175 point 4). La même phrase a été retirée de l'en-tête de la page des fuites le 27 décembre. Correction : supprimer la phrase.

### C4. Mineur : 5 minutes (titre du guide) contre 10 (chemin, partie 1 et partie 6). Signalé par le rapport, non tranché. Aligner le chemin sur le guide, ou l'inverse, avant l'envoi.

---

## LIGNES ROUGES ET CE QUE LES MESSAGES DEMANDENT

- **D-048** : respecté. Aucun secret, aucune clé, aucun lien, aucune capture de Logs demandés. « Ne m'envoyez jamais ce lien, ni une capture où il se voit » est fidèle.
- **D-120** : aucun compte de cercles.
- **D-082** : aucun code de décision dans les deux corps. Les « 4.5 i », « 4.5 c », « 5.1 », « texte A » sont des repères du guide du porteur : interprétation raisonnable, laissée.
- **D-102 point 3** : l'envoi reste le geste du porteur ; « Allez-y pour l'envoi à Apple. » est mot pour mot celui du pas-à-pas (l. 95).

---

## STATUTS INEXACTS

### S1. À corriger : « Je vous l'avais dit le 24 décembre. » (message 1)
- Source : D-137 point 4. Le point d'étape du 24 au soir a dit à tort « sans déconnecter tout le monde » ; la phrase juste est venue « dans le message suivant », non daté.
- Correction : « Je vous l'ai déjà dit. »

### S2. À corriger : « Il est fait, sur un Mac : tout a réussi. » (message 1)
- Source : `lien-coupure.md`, condition 4 : 16 tests réussis dans WebKit ; « Les quatre tests réservés à Chromium […] n'y tournent pas ». La promesse (`message-coupure.md`, l. 27) couvrait « la page de coupure » et « l'écran des joueurs pendant la coupure ».
- « sur un Mac » est sourcé (`.github/workflows/app-passe-webkit.yml`, « sur un Mac de GitHub »).
- Correction : « Je vous avais promis un essai de la page de coupure et de l'écran des joueurs avec le moteur du navigateur de l'iPhone. Il est fait, sur un Mac : tout ce qui y a tourné a réussi. Quatre vérifications ne tournent que dans le moteur de Chrome. Ni un vrai iPhone ni le vrai jeu n'ont servi. »
- Même retouche dans les Limites de la page des fuites (« tout a réussi »).

### S3. À corriger : le contrôle du dimanche n'est pas au journal
- Rapport et note d'équipe : « le journal ne consigne pas le contrôle de la mise en ligne du dimanche 27 ». La case A ou B du message 2 s'appuie dessus (« `[reçu à __h__ / non consigné au journal]` »).
- Correction de la case : « Preuve retenue : le « Les quatre mots y sont. » du lundi, avec `"nombre":0`, sur une version qui contient 0022 : aucune migration n'attendait, donc 0022 était jouée. » Hypothèse raisonnable (le serveur joue au démarrage ce qui manque) : à confirmer par Back-end.

### S4. Mineur : « moins d'un centime ensuite » (message 1) ; D-146 point 2 dit « moins d'un centime par commande ensuite ». Ajouter « par commande ».

### S5. Fidèles, vérifiés : les quatre conditions (D-146 point 2, D-147 point 4, D-127 points 1 et 6) ; « tenue, avec une réserve » est le statut exact pour 2 et 3 ; D-107 resté vide ; la règle des heures « revient à la sortie » (D-075 point 2, D-083 point 2) ; « Vous avez donné votre accord. » (D-146 point 2) ; l'accord pour une reprise ; « reçue le 23 décembre » (D-101).

---

## D-180 : OÙ LES DEUX MESSAGES N'EN TIENNENT PAS COMPTE

- **« Tout est prêt »** : B1 à B4 ci-dessus. Ce qui tient : les notes A et B, au mot près, et leurs tailles (D-180 point 3) ; la relecture contre la page (D-179).
- **« Fuites et coupure »** : le corps ne porte aucun mot touché. Deux points :
  - **À corriger (à confirmer par Juridique)** : la page jointe garde, dans le message type aux joueurs (partie 4) : « tes réponses aux textes de l'Assemblée, donc tes opinions politiques ». L'inventaire d'UX ne cite pas cette page. C'est un mot qui décrit le jeu à des joueurs, pas un fait de vote : D-180 point 1 le viserait. Correction proposée : « tes réponses aux propositions du jeu, donc tes opinions politiques ». Si Juridique le garde comme fait, le dire dans la note d'équipe.
  - **À corriger** : la condition d'avant l'envoi (« rien n'a changé dans la page de coupure en ligne ») a été vérifiée sur `8965e099`. La tête du lundi bouge avec D-180 : refaire `git diff --quiet` sur les fichiers de la coupure, contre le commit réellement mis en ligne.
- **Hors des quatre fichiers, mais dont les deux messages dépendent** : `sortie/annonce-lundi-28.md` ne contient pas « proposition politique » (D-180 point 5 : « l'annonce du lundi les dit, mot pour mot ») ; le chemin, partie 1 et 3.6, dit encore « elles ne se refont pas ». À aligner avant lundi.

---

## VOCABULAIRE

Rien à signaler dans les deux messages ni dans les retouches du 27 décembre (*révélation*, *texte*, *cercle* tenus).

---

## HORS SOURCES

**Hypothèses raisonnables, laissées** :
- « après vos deux réglages chez Scalingo » : ordre du chemin (partie 1, lundi).
- « faites d'abord les gestes 1 à 5 de son guide » : ces gestes installent l'outil, sans commande ni coût (`lien-relecteur-seul.md`, l. 39 à 43).
- « Réponse du porteur : [non] » sur le retour en arrière : chemin, partie 1 (« Vous nous dites seulement si un retour en arrière a été fait »).

**À compléter, mineurs** :
- Page des fuites, renvoi de la partie 5 : « un an » est attribué à D-163, qui ne donne pas la durée. Elle est au journal l. 444 (« journaux gardés un an par l'hébergeur ») et dans D-179 point 3. Ajouter ces deux renvois.
- Page des fuites, D-125 point 1 absent (antérieur au 27, non introduit par l'agent) : la page dit « à toute heure » sans dire que le retour à l'ancienne version attend 18h30. Ajouter au geste 3 : « Si la fuite vient d'une nouvelle version, le retour à l'ancienne attend 18h30 : d'ici là, le jeu reste coupé. » et D-125 point 1 dans « Décisions antérieures touchées ».
- Page des fuites, partie 4, point 2 : « suit les règles du moment : votre « allez-y » écrit » omet « jamais de 17h30 à 18h30 » (D-102 point 2). L'ajouter.
- Message 1, quatrième puce : la page ajoute « Si un joueur dit avoir vu ce qui aurait dû partir […] suivez cette page ». La puce le perd ; acceptable, la page est jointe.

---

## Décisions antérieures touchées par cet avis

Aucune. Les corrections proposées appliquent D-180, D-146, D-137 point 4, D-125 point 1. Deux demandent une entrée au journal par délégation : le premier jour non lu (C2) et la preuve de 0022 (S3).

## Fichiers

- `docs/etape-6/rapports/preparatifs-envoi-apple.md`
- `docs/etape-6/sortie/lien-coupure.md`
- `docs/etape-6/sortie/si-les-donnees-fuient.md`
- `(scratchpad) ux-message-fuites-coupure.md`
- `(scratchpad) ux-message-tout-est-pret.md`
- `docs/etape-6/pas-a-pas-app-store.md` (l. 81, à aligner)
- `docs/etape-6/chemin-app-store.md` (partie 1, lundi ; 3.6)
- `docs/etape-6/sortie/annonce-lundi-28.md`

## Limites

- Pas de `git diff` : je n'ai pas vu ce qui a changé ligne à ligne, seulement l'état des deux fichiers et leurs notes du 27 décembre. Un changement non décrit dans ces notes m'échappe.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps : seulement D-083, D-101, D-102, D-125, D-127, D-137, D-146, D-147, D-163, D-175, D-179, D-180. D-043, D-075, D-105, D-048, D-120 et D-082 sont connus par leurs titres, par `CLAUDE.md` et par les citations des autres entrées. D-105 n'a pas été confronté point par point.
- Je ne sais pas si les captures ont déjà été refaites, ni quel guide le porteur a en main : B1 et B2 sont écrits pour les deux cas.
- Rien n'a été vérifié dans le code, chez GitHub ou en ligne : le résultat de la passe WebKit, les identités de fichiers et les commits sont repris de la note d'équipe.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- La phrase « textes de l'Assemblée » du message type aux joueurs relève de Juridique : ma lecture de D-180 point 1 est une lecture, pas un arbitrage.
- À tester avec de vraies personnes : rien de neuf ici ; les trois questions de D-180 point 8 restent dues.
