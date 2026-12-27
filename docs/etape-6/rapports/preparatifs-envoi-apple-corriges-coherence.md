<!-- Avis de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple, corrigés : l'avis de Cohérence

## VERDICT

**Compatible avec réserves, sauf le message « Tout est prêt », incompatible en l'état avec D-180 réécrite.**

- **Les corrections du 27 décembre** : toutes appliquées, sauf deux entrées au journal, encore dues par l'orchestrateur.
- **D-180 réécrite** : les quatre fichiers et le message « Tout est prêt » sont écrits pour le seul cas « oui ». Aucun ne vérifie que le porteur a dit oui. Un constat bloquant, cinq à corriger.
- **Gestes réservés** : rien ne demande un secret, le lien de coupure ni celui du relecteur. Une phrase élargit ce que le porteur écrit (A6).
- **Règle des messages au porteur** : tenue dans les deux messages.

Je n'ai pas d'outil pour lancer `git diff`. J'ai lu en entier les deux pages et les deux messages, et par passages le chemin et le pas-à-pas.

---

## 1. Chaque correction est-elle appliquée ?

| Correction | État |
|---|---|
| C1 et K, pas-à-pas 1.7 | Faite (l. 81), fidèle à D-146 point 2 |
| C3, « L'invitation de votre père » | Faite |
| C4, 5 ou 10 minutes | Faite : chemin l. 81 et l. 314 |
| A du Vérificateur, note de fin du guide du lien | Faite |
| S1, S2 et C, S4, B, D (message « fuites et coupure ») | Faites |
| Page des fuites : un an, le retour à 18h30, « jamais de 17h30 à 18h30 », Limites | Faites ; la phrase du retour à 18h30 est à reprendre (A5) |
| B1, B2, B4, B5, S3, E à J (message « Tout est prêt ») | Faites, mais sur l'ancienne D-180 |
| B3, « Assemblée n'est plus une question » | Faite, et à défaire : D-180 réécrite la renverse (B1 ci-dessous) |
| C2 et S3, deux entrées au journal | **Non faites** : la dernière entrée est D-181 (A7) |
| Chemin, captures (partie 1 et 3.6) | Faites, sans la condition du oui (A1) |

---

## 2. BLOQUANT

### B1. « Tout est prêt » ne vérifie nulle part le oui du porteur
- Livrable : la case « Les mots sans « l'Assemblée » y sont, et dans la nouvelle application » vérifie leur présence, pas son accord. La section « Les questions qui doivent avoir été posées » ne porte plus cette question.
- Source : D-180, « Qui décide » : « la question est posée au porteur en QCM, avec l'annonce du lundi […] Sans sa réponse, rien n'entre. » Point 7 : « Décisions touchées, si le porteur dit oui ».
- Mon constat B3 du premier avis (« aucun QCM n'est dû ») reposait sur l'ancienne D-180. Il ne tient plus.
- Correction, première case de « La version en ligne » :
  > **La réponse du porteur à la question « les mots sans l'Assemblée »** (D-180, « Qui décide » ; D-102 point 3) : `[oui, dans la version envoyée, le __ à __h__ / non, après la sortie / pas de réponse]`. Sans « oui », aucun de ces mots n'est dans le commit mis en ligne ni dans celui de l'application : `[vérifié sur ________]`, et le message suit la partie 3.
- La case suivante commence alors par : « **Si le porteur a dit oui :** les mots sans « l'Assemblée » y sont… ».
- En-tête du modèle : « (cible : la version A, un envoi ce soir, **le porteur ayant dit oui aux mots sans « l'Assemblée »**) ».

---

## 3. À CORRIGER

### A1. Le chemin dit les captures refaites sans condition
- Livrable, `chemin-app-store.md` l. 83 : « Les captures, refaites sur la version qui part, avec les nouveaux mots du jeu ». 3.6 (l. 250) : « **Elles se refont sur la version qui part, avec les nouveaux mots du jeu** […] La capture 1 se refait ».
- Source : D-180 point 5, « si le porteur dit oui ».
- Correction l. 83 : commencer par « Si vous avez dit oui aux mots sans « l'Assemblée » : les captures, refaites… ». Colonne « Ce qu'elle attend » : « votre oui ; les nouveaux mots dans la version qui part, code relu et tests passés ; si vous dites non, ou s'ils ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5) ».
- Correction 3.6 : « **Si vous dites oui aux mots sans « l'Assemblée », elles se refont sur la version qui part** (D-180 points 5 et 6, qui modifient alors D-145 pour la fiche ; … ».

### A2. Le QCM « décaler d'un jour » n'est plus dans D-180
- Livrable : chemin 3.6, « l'équipe vous propose alors de décaler l'envoi d'un jour, ou de garder ces mots pour la première mise à jour : c'est votre choix (D-180 point 5) ». Même phrase dans « Tout est prêt », partie 3.
- Source : D-180 point 5 réécrit : « Si le porteur choisit « après la sortie », ou si ce n'est pas prêt à temps, la version du lundi part sans eux ». Aucun second QCM. Et s'il a dit non, lui reposer la question contredit sa réponse.
- Correction 3.6 : « Si vous dites non, ou si les nouveaux mots ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5). »
- Correction « Tout est prêt », partie 3 : remplacer la ligne « Les mots sans « l'Assemblée » ne sont pas dans la version en ligne… » par deux lignes :
  > | Le porteur a dit non, ou n'a pas répondu | Aucune question de plus : il a choisi. La version est partie sans ces mots (D-180 point 5). La première puce perd « Elle porte aussi les nouveaux mots du jeu ». « La fiche » devient : « Les quatre images de la fiche ne changent pas. » Le guide joint porte, en 4.5 b et 4.5 c, les mots d'avant : les y remettre avant de le joindre ; « Le guide a changé » ne cite plus que les notes. L'aperçu d'un lien dit encore « Assemblée » : aucun lien à un deuxième proche avant la correction (D-180 point 5 ; D-175 point 7 reste ouverte). |
  > | Le porteur a dit oui, mais les mots ne sont pas prêts (code, tests, ou captures non vues par la Direction artistique) | Même message que la ligne du dessus, plus une phrase : « Les nouveaux mots n'étaient pas prêts : ils ne sont pas dans cette version. » Décaler l'envoi pour les attendre n'est pas dans D-180 : si l'équipe le propose, c'est sa proposition, en QCM, sans renvoi à D-180 point 5 ; l'envoi reste le geste du porteur (D-102 point 3). |
- À savoir : D-180 point 5 permet que la fiche garde ses nouveaux mots même sans oui (« deux choses vraies »). L'annonce du lundi dit au porteur : « Si vous dites non, rien de cette partie ne change. » Les deux lignes ci-dessus suivent l'annonce. Garder les nouveaux mots sur la fiche demanderait de le lui dire, et de refaire la légende de la capture 1.
- Conséquence dans `pas-a-pas-app-store.md` : 4.5 b et 4.5 c (l. 359, 367, 382) portent déjà les nouveaux mots. Si le porteur dit non, ils reviennent aux mots d'avant avant tout envoi du guide.

### A3. Deux cases de « Tout est prêt » supposent le oui
- « Les captures sont refaites sur la version qui part (D-180 points 5 et 6, qui modifient D-145 pour la fiche) » : ajouter en tête « Si le porteur a dit oui : ».
- « Le guide joint […] porte le texte promotionnel et la description de D-180 point 2 » : remplacer par « Il porte le texte promotionnel et la description de D-180 point 2 si le porteur a dit oui, ceux d'avant sinon ».

### A4. Le mot du message aux joueurs est présenté comme acquis
- Livrable, `si-les-donnees-fuient.md`, renvois : « le jeu ne se présente plus par « l'Assemblée » (D-180 point 1, consigne du porteur du 27 décembre) ». Note d'équipe : « À faire confirmer par Juridique ».
- Source : D-180 point 2, dernière puce, range ce mot dans « ce qui change », donc sous le oui du porteur ; elle dit aussi « Juridique d'accord ». L'annonce du lundi ne le cite pas dans sa liste.
- Correction du renvoi : « Partie 4, le message, « tes réponses aux propositions du jeu » : mot préparé avec D-180 (point 2, dernière puce ; Juridique d'accord). Il ne part que si le porteur dit oui aux mots sans « l'Assemblée » ; s'il dit non, la page repart avec « tes réponses aux textes de l'Assemblée ». »
- Note d'équipe et note 1 du message « fuites et coupure » : remplacer « à faire confirmer par Juridique » par « Juridique d'accord (D-180 point 2) ; sous le oui du porteur ».
- La page part lundi matin, après la réponse : une vérification suffit, à ajouter aux conditions d'avant l'envoi du message.

### A5. La phrase du retour à 18h30 dit trop (ma formule du premier avis était fautive)
- Livrable, geste 3 : « Si la fuite vient d'une nouvelle version, le retour à l'ancienne attend 18h30 : d'ici là, le jeu reste coupé. » Lue à 10h, elle fait attendre huit heures.
- Source : D-125 point 1, « Fuite de données entre 17h30 et 18h30 : pas d'exception […] le retour à l'ancienne version attend 18h30 ».
- Correction : « Si la fuite vient d'une nouvelle version, le retour à l'ancienne ne se fait jamais de 17h30 à 18h30 : dans cette heure, il attend 18h30, et le jeu reste coupé d'ici là. »
- Même retouche dans l'en-tête (« le retour à l'ancienne version, jamais de 17h30 à 18h30 ») et dans « Décisions antérieures touchées ».

### A6. « Écrivez-nous ce que vous lisez à l'écran » élargit ce que le porteur écrit
- Livrable, « Tout est prêt » : « Si vous ne trouvez pas cette option, écrivez-nous ce que vous lisez à l'écran, sans capture. »
- Source : D-179 point 2, « le porteur écrit seulement « Les journaux du routeur sont allumés. », sans capture (s'ajoute à ce que borne D-140 point 1) ».
- Correction : « Si vous ne trouvez pas cette option, écrivez-nous seulement : « Je ne trouve pas l'option. » Nous vous guiderons. » Cette phrase s'ajoute à la liste bornée : une ligne au journal, par délégation.

### A7. Le premier jour du jeu : le chemin contredit le message, et le journal est muet
- Livrable, chemin l. 84 : « le 21 janvier pour un envoi le 31. Cette lecture, faite sur le serveur en ligne, lève aussi le doute sur le premier jour du jeu. »
- Contre : « Tout est prêt » (« non lu », « la lecture en ligne est impossible à l'équipe », mercredi 30) et l'annonce du lundi (« jusqu'au mercredi 30 décembre »).
- Correction l. 84 : « …le 18 janvier pour un envoi le 28. Le premier jour du jeu n'est pas lu : l'équipe ne peut pas le lire en ligne. Par prudence, l'envoi peut partir jusqu'au mercredi 30. »
- « Tout est prêt » cite « Arbitrage de l'orchestrateur (27 décembre) » : il n'est pas au journal. Les deux entrées demandées (premier jour non lu ; preuve que 0022 est jouée, après Back-end) sont à inscrire avant lundi soir.
- L'annonce disant déjà « mercredi 30 », le crochet « [Nous vous avions écrit « jusqu'au jeudi 31 »…] » peut sortir du modèle.

### A8. Le pas-à-pas, 1.7 et 1.9, se contredit encore
- L. 78-79 : « (rien à faire) » et « C'est fait. », alors que la page est renvoyée à jour lundi et que le lien se fabrique. Correction du titre : « ### 1.7 La page « si les données fuient », et le lien de coupure (5 min, lundi matin) ». Remplacer « C'est fait. » par « Elle vous est renvoyée à jour lundi matin : relisez-la une fois. »
- L. 90 : « et le lien de coupure si vous l'avez choisi ». Correction : « et le lien de coupure, que vous avez choisi le 26 décembre ».

---

## 4. MINEUR

- `lien-coupure.md`, dernière note : « la version du lundi recevra les mots de D-180 ». Correction : « recevra les mots de D-180 si le porteur dit oui ».
- Chemin l. 83 : la ligne est placée en milieu de matinée, mais dit « vues par la Direction artistique avant votre « Je suis prêt. » », qui ouvre la matinée. Dire : « faites et vues avant votre « Je suis prêt. » ; vous les récupérez dans la matinée ».
- Chemin, partie 5, ligne 14 (l. 291) : « Les captures refaites sur la version 25 » reste à aligner (signalé par UX).
- Message « fuites et coupure » : « L'une d'elles vérifie… ». Le rapport des corrections dit « le toucher large aux deux tailles » : ce sont deux des quatre tests, pour une même vérification. Lecture raisonnable, laissée.
- Les deux messages du même jour n'ont pas la même voix : « je » dans le premier (comme le guide du lien), « nous » dans le second. Aucune règle touchée.

---

## 5. Gestes réservés (D-102 point 3, D-048)

- Aucun fichier ne demande un secret, une clé, une capture des Logs, le lien de coupure ni celui du relecteur.
- Le guide et le message redisent : « Ne m'envoyez jamais ce lien, ni une capture où il se voit. »
- « Faites d'abord les gestes 1 à 5 de son guide » n'installe que l'outil : aucun lien fabriqué ni envoyé.
- L'envoi reste le geste du porteur ; « Allez-y pour l'envoi à Apple. » est mot pour mot celui du pas-à-pas (l. 95).
- Seule réserve : A6.

## 6. Règle des messages au porteur (D-082)

- Aucun code de décision ni sigle dans les deux corps ; renvois à la fin ; aucune question ; « vous ».
- « (4.5 a) », « (4.5 b et 4.5 c) », « (4.5 i) », « (5.1) » sont des repères du guide joint : laissés.
- « Tout est prêt » a grandi de deux parties. Elles ne valent que si le porteur dit oui (A2).

## 7. Vocabulaire, lignes rouges, statuts

- Vocabulaire : rien à signaler (*révélation*, *texte*, *cercle* tenus).
- Lignes rouges : rien à signaler.
- Statuts : D-180 est « préparé par l'équipe », l'entrée des mots revenant au porteur. Les fichiers la présentent comme acquise (B1, A1, A3, A4).

## Décisions antérieures touchées par cet avis

Aucune. Les corrections appliquent D-180 réécrite, D-125 point 1, D-179 point 2, D-146 point 2. A6 et A7 demandent trois lignes au journal, par délégation.

## Fichiers

- docs/etape-6/sortie/lien-coupure.md
- docs/etape-6/sortie/si-les-donnees-fuient.md
- docs/etape-6/pas-a-pas-app-store.md (l. 78 à 92 ; l. 359 à 382)
- docs/etape-6/chemin-app-store.md (l. 83, 84, 250, 291)
- docs/etape-6/sortie/annonce-lundi-28.md (l. 34 à 50, lu pour comparer)
- (scratchpad) ux-message-fuites-coupure.md
- (scratchpad) ux-message-tout-est-pret.md
- docs/decisions.md (D-180, l. 4303 à 4328)

## Limites

- Pas de `git diff` : je n'ai que la lecture et la recherche. Un changement que ni le rapport d'UX ni les notes datées ne décrivent m'échappe, surtout dans le chemin et le pas-à-pas, lus par passages.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier. Lus : D-180 en entier, D-179, D-125 point 1, le début de D-140 et de D-181. D-102 point 3, D-048, D-082, D-146, D-163 et D-175 sont repris de mon premier avis et de `CLAUDE.md`. Je n'ai pas retrouvé dans D-140 la phrase exacte qui borne les mots du porteur : A6 s'appuie sur D-179 point 2, lu.
- Je ne sais pas ce que le porteur répondra : chaque correction est écrite pour le oui et pour le non.
- A4 est une lecture stricte de D-180 point 2. Le mot « propositions du jeu » reste exact dans les deux cas. L'orchestrateur peut le garder même après un non, à condition de l'inscrire au journal.
- Je n'ai pas vérifié si le code de D-180 est dans l'arbre, ni vu aucune image, ni rien en ligne.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- À tester avec de vraies personnes : rien de neuf ; les questions de D-180 point 9 restent dues.
