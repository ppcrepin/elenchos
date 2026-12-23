# Le chemin vers l'App Store, puis vers Chrome et les proches

*Corrigé le 23 décembre vers 16h : la révélation d'un jour porte sur le texte de la veille (`jeu/CONTRAT.md`, partie 3).*

*23 décembre 2026, début d'après-midi (heure de Paris). Front-end et UX. État des lieux demandé par l'orchestrateur. Le réalignement sur D-098 est relu par Cohérence et par le Vérificateur (`rapports/realignement-d098-coherence.md`, `rapports/realignement-d098-verificateur.md`). Le reste, état de 13h30, ne l'est pas.*

*Lu pour ce document : D-054, D-063, D-066, D-075 à D-096 ; `pas-a-pas-app-store.md` (parties 1 à 6) ; `prochaines-etapes-famille.md` ; `sortie/echeances.md` ; `sortie/fiche-app-store-textes.md` ; `sortie/fiche-app-store-technique.md` ; `premier-jour-propositions.md` ; `jeu/outils/captures-app-store.ts` ; `jeu/outils/fabrication/certificat-du-jour.ts`. Lu en plus, pour vérifier l'état réel : `sortie/allumer-le-serveur-23-decembre.md` (le premier jour), `certificat-du-jour.md` (résultat de 11h57), `sortie/testflight-proches-gestes.md` (5.6, brouillon), `rapports/premier-jour-ux.md`, `rapports/premier-jour-juridique.md`, `rapports/porte-web-integration.md`, `rapports/pas-a-pas-app-store-points-a-confirmer.md`, `sortie/textes-apres-jour-26.md`, `jeu/DECISIONS-TECHNIQUES.md` (1.15 à 1.17), `jeu/src/serveur/routes/entree.ts` (lien de relecture), l'état des branches.*

*Réaligné le 23 décembre 2026, dans l'après-midi, sur D-098 : les proches sur iPhone installent Elenchos depuis l'App Store, à la sortie, sans TestFlight ; personne d'autre que le porteur n'utilise TestFlight. Ce document recommandait l'inverse le même jour : demander aujourd'hui la relecture d'Apple pour les testeurs (0.4 et 4.1). Le porteur a choisi « à la sortie » : cette recommandation est retirée, avec la voie P, ses lignes et ses gestes. Chaque passage changé finit par « (D-098) ». Hors D-098, l'état décrit reste celui de 13h30. Sources de l'alignement : `proches-avant-ou-a-la-sortie.md`, `rapports/proches-iphone-navigateur.md`, `rapports/invitation-avant-sortie-ux.md`.*

*Réaligné le 23 décembre 2026 au soir par UX et Back-end : la vidéo du relecteur se filme avec un compte de passage créé avec Google, sans effacer le compte du porteur ; décidé par délégation (D-102 point 1), à relire par Cohérence et le Vérificateur. Source : `rapports/pere-plus-tot-video-sans-effacer.md`. Passages changés : 0.7 ; les lignes du père et de la vidéo, du jeudi 24 au dimanche 27 ; 3.3 ; 3.7 point 4 ; 4.2 ; partie 5, ligne 13 ; partie 6, gestes 14 à 18 et renvois ; 7.3 ; limites 3 et 6 ; décisions touchées. Ces passages finissent par « (vidéo sans effacer) ». Relu par Cohérence le 23 décembre au soir (`rapports/video-apple-sans-effacer-coherence.md`, compatible avec réserves) ; ses corrections sont appliquées le même soir (0.7 ; ligne C du vendredi ; ligne du père, le samedi ; partie 5, ligne 13 ; partie 6, gestes 12, 13 et 16, numérotés après le retrait de l'essai ; 7.3 ; décisions touchées), avec deux retouches de l'orchestrateur sur la mise en ligne du code pour Chrome (ligne C du jeudi ; 4.3, point 2) ; relu par le Vérificateur le 23 décembre au soir (`rapports/guides-sans-effacer-verificateur.md`, OK avec corrections), corrections appliquées (ligne A du jeudi, gestes 1, 7, 8 et 12).*

*Réaligné le 23 décembre 2026 au soir sur D-101 : D-078 est ratifié en entier ; la page « Si les données fuient » est remise et sa question a sa réponse ; le porteur ne fera pas d'essai de la coupure à la main, et la condition de cet essai, avant l'envoi à Apple et avant la première invitation du père, est suspendue, pas levée. Elle sera remplacée par ce que le porteur choisira : une coupure en un geste est en construction, et elle lui sera proposée en une question, avec son coût. Passages changés : ligne A C du mercredi ; ligne de l'essai, retirée du jeudi ; Apple relit, porteur ; 1.5 et 1.7 ; 3.7 point 2 ; partie 5, ligne 3 ; partie 6, geste 6 marqué fait, ancien geste 9 retiré, gestes renumérotés et renvois ; décisions touchées. Ces passages finissent par « (D-101) », sauf dans la partie 6, écrite pour le porteur. Relu par le même Vérificateur. La condition suspendue ne retient ni l'invitation du père ni l'envoi à Apple (lecture de D-101 point 2, D-105 point 6).*

---

## 0. En bref

1. **Le plancher de l'envoi à Apple est le samedi 26 décembre.** Le premier jour du jeu est le 22 décembre. Les deux révélations qui doivent précéder l'envoi tombent donc le jeudi 24 et le vendredi 25 à 18h. Chaque révélation porte sur le texte de la veille. Celle du jeudi 24 demande une réponse le mercredi 23 avant 18h. Celle du vendredi 25 demande une réponse le jeudi 24 avant 18h. Le porteur répond donc au texte du jour chaque jour avant 18h, du mercredi 23 au samedi 26 compris. Les réponses du vendredi 25 et du samedi 26 gardent une réserve : si un soir manque, on en ajoute un. La révélation filmée samedi soir, elle, se passe dans le cercle de démonstration, sans la réponse du porteur.
2. **La sortie sur l'App Store tombe au plus tôt le lundi 28, plus probablement entre le 29 et le 31 décembre, et début janvier si Apple demande une correction.** Apple n'annonce aucun délai, et c'est la période des fêtes. Ce n'est pas un engagement.
3. **Le premier blocage d'aujourd'hui était le prix de la commande ponctuelle chez Scalingo.** Sans ce prix et le « oui » du porteur, pas de lien du relecteur. Et sans ce lien, ni vidéo, ni envoi. Ce prix est vérifié à la source depuis le 23 décembre : 0 € pendant l'essai gratuit, environ 0,0004 € TTC la minute après (`sortie/etape3-relecture-apple.md`, partie 4). Le porteur a donné son accord écrit le 23 décembre. Reste à fabriquer le lien (`sortie/lien-relecteur-seul.md`) (D-098).
4. **Les proches sur iPhone attendent la sortie sur l'App Store, sans TestFlight.** Ce document recommandait l'inverse le même jour : demander aujourd'hui la relecture d'Apple pour les testeurs, avec la version 18. Le porteur a choisi « à la sortie » : personne d'autre que lui n'utilise TestFlight. Le proche déjà invité attend la sortie ; une nouvelle invitation lui sera envoyée s'il le faut (D-098).
5. **Les nouveaux écrans peuvent entrer dans la 1.0** si le porteur répond aujourd'hui ou demain matin, et si la version du 24 passe du premier coup. Sinon, l'envoi du 26 part avec la version 18, et les écrans arrivent par la première mise à jour (partie 3.1).
6. **Tout ce qui touche le serveur doit être en ligne avant l'envoi du 26, ou attendre la réponse d'Apple.** Cela vaut pour les écrans, la page d'invitation, les mots des droits, la version navigateur et ses réglages. Pendant la relecture d'Apple, on ne change rien chez Scalingo (guide, 5.3).
7. **La vidéo du relecteur n'efface plus le compte du porteur.** Il se déconnecte, filme avec un compte de passage créé avec Google, l'efface, puis revient dans son vrai compte avec Apple (guide, partie 3). Son cercle, ses réponses et son père ne sont pas touchés. Le père dans Chrome peut donc entrer **au plus tôt le jeudi 24 vers 19h30**, après l'allumage de la version pour Chrome, puis le message « Vous pouvez inviter votre père ». Si la version pour Chrome n'est pas allumée le vendredi 25 au soir, on attend la réponse d'Apple. On perd une vérification : « Tout effacer » face au vrai Apple n'est plus essayé avant l'envoi (partie 4.2). Les proches sur iPhone entrent à la sortie, comme avant (vidéo sans effacer).
8. **La version Android dans Chrome peut être prête vers le 24 ou le 25.** Son côté serveur doit passer avant l'envoi du 26, ou après la réponse d'Apple. Après la sortie, la règle des heures revient : pas de mise en ligne de 15h à 19h ni le dimanche, et le feu vert la veille. Personne ne l'a encore essayée sur un vrai Android.

---

## 1. Le chemin, date par date

Deux voies avancent ensemble : **A** l'App Store, **C** le père dans Chrome. Les proches sur iPhone suivent la voie A : ils installent Elenchos depuis l'App Store, à la sortie, sans TestFlight. La voie P (les proches par TestFlight, avant la sortie) est retirée, avec les lignes qui ne servaient qu'à elle ; ailleurs, « A P » devient « A » et « A P C » devient « A C » (D-098). « Bloque aujourd'hui » dit ce qui manque au 23 décembre vers 13h30.

### Mercredi 23 décembre (aujourd'hui, après-midi et soir)

| Voie | Étape | Qui | Ce qu'elle attend | Durée | En parallèle de | Bloque aujourd'hui |
|---|---|---|---|---|---|---|
| A | Répondre au texte du jour avant 18h, si ce n'est pas déjà fait. La révélation du jeudi 24 porte sur ce texte | Porteur | rien | 3 min | tout | **s'il ne répond pas avant 18h, l'envoi recule d'un jour** |
| A C | La connexion avec Google (premier pas-à-pas, 5.5) | Porteur | rien ; pas entre 17h30 et 18h30 | 25 à 40 min | tout le travail de l'équipe | rien : prévue aujourd'hui |
| A | Le prix de la commande ponctuelle chez Scalingo, écrit au porteur, puis son « oui » | Équipe, puis porteur | la grille de prix de Scalingo | 15 min pour l'équipe, 1 min pour le porteur | tout | rien : prix vérifié le 23 décembre (`sortie/etape3-relecture-apple.md`, partie 4) ; « oui » écrit le même jour (D-098) |
| A | Le lien du relecteur (guide, partie 2 ; pour le porteur, `sortie/lien-relecteur-seul.md`) | Porteur | le « oui » sur le prix | 15 min la première fois | Google, la fiche | rien : le « oui » est donné (D-098) |
| A | La fiche, pages 4.1 à 4.4, dont le statut « pas commerçant » (4.2) ; le numéro « Identifiant Apple » envoyé à l'équipe | Porteur | rien | 40 min | tout | rien |
| A C | La page « Si les données fuient », puis sa question | Équipe, puis porteur | la page, déjà relue | 10 min pour le porteur | tout | rien : la page est remise, sa question a sa réponse, et D-078 est ratifié en entier (D-101) |
| A | Le message « le premier jour », puis ses trois questions | Équipe, puis porteur | les maquettes, leurs captures, le message relu | 10 min pour le porteur | tout | le message est encore « à écrire » (`premier-jour-propositions.md`) |
| A | Les mots qui doivent entrer dans la version du 24 (partie 3.5) | Équipe (Juridique, UX) | rien | 1 à 2 h | les maquettes | à faire |
| C | La fin de la version navigateur : fusion, mots relus par UX, Google au registre, relectures | Équipe | rien | une demi-journée | tout | la fusion est en cours dans un arbre à part ; les mots attendent UX |

### Jeudi 24 décembre

| Voie | Étape | Qui | Ce qu'elle attend | Durée | En parallèle de | Risque |
|---|---|---|---|---|---|---|
| A | Fusion des deux maquettes, réglages selon les réponses, relecture du code sur le modèle de relecture (D-071), puis Cohérence et Vérificateur sur les textes changés | Équipe | les trois réponses du porteur | 3 à 5 h après les réponses (estimation) | la version navigateur | une relecture qui demande une reprise |
| A | **Fait** : l'« allez-y » pour la mise en ligne du serveur, puis la fabrication et l'envoi dans TestFlight, donné d'avance le 23 décembre (D-100). Mise à jour en ligne le mercredi 23 à 18h35 (`mise-en-ligne` à `eed4f6b`, qui porte la fusion `d70fbeb` relue) ; puis `mise-en-ligne` à `38fffe7` à 18h55, avec les corrections de la version navigateur. La fabrication de 18h35 n'a fait que vérifier, sans rien envoyer : l'envoi n'était pas demandé. Celle de 18h52, envoi demandé, n'a pas eu de Mac ; celle de 19h09, sur un Mac Intel, est restée bloquée à l'archive et a été arrêtée à 19h47, avant toute signature ; relancée à 19h50 sur un Mac ordinaire (voir la ligne suivante) | Porteur | — | — | — | — |
| A | La mise en ligne du serveur : la route de Moi, la page d'invitation qui dit qu'Elenchos arrive bientôt sur l'App Store (`rapports/invitation-avant-sortie-ux.md`), les mots des droits (D-098) | Équipe | l'« allez-y » | 5 min, puis le redémarrage | — | **jamais entre 17h30 et 18h30** : la première vraie révélation est ce soir |
| A | La fabrication de la nouvelle version (19 ou plus), par le certificat du jour | Équipe, puis Apple | la mise en ligne | 15 à 20 min, puis 10 à 30 min de traitement par Apple | — | aucun Mac libre chez GitHub ; plafond de certificats (partie 7) |
| A | Installer la nouvelle version depuis TestFlight, puis répondre au texte du jour avant 18h (D-098 : plus de groupe « Proches ») | Porteur | la version traitée par Apple | 3 + 3 min | — | **s'il ne répond pas avant 18h, l'envoi recule d'un jour** |
| A | 18h : première révélation ; 18h05 : les lignes du soir | Porteur | — | 2 min | — | — |
| C | La mise en ligne du côté serveur de la version navigateur, réglage `VOIE_WEB` absent | Équipe | la fabrication du 24 déjà envoyée (partie 4.3) ; un « allez-y » | 5 min | — | visée jeudi avant 17h30 (code éteint) ; sinon après 18h30, et l'entrée du père glisse d'autant |
| C | **Fait le mercredi 23 au soir** (D-108) : réglage posé vers 20h00, clés données au serveur, « porte web » à 1 dans les journaux à 20h11 ; vérifications de l'étape 5 bonnes d'après le porteur. L'allumage de la version pour Chrome, guidé (`sortie/porte-web-allumer.md`) | Porteur | la version navigateur en ligne ; ses questions et son « allez-y » | environ 30 min | — | **après 18h30** ; sinon le vendredi 25 (vidéo sans effacer) |
| C | « Vous pouvez inviter votre père » : **envoyé le mercredi 23 au soir**, après l'allumage et la vérification par l'équipe des deux conditions de Juridique dans la version en ligne (`38fffe7` : les deux lignes de « Qui, durée, droits » dans un navigateur, Google au registre). Puis sa première invitation, geste du porteur | Équipe, puis porteur | l'allumage ; deux vérifications de l'équipe | 5 min | — | la vidéo ne touche plus son cercle (partie 4.2) ; sans allumage ce soir, vendredi (vidéo sans effacer) |

### Vendredi 25 décembre (Noël)

| Voie | Étape | Qui | Ce qu'elle attend | Durée | Risque |
|---|---|---|---|---|---|
| A | Deviner, répondre avant 18h, deuxième révélation, lignes du soir | Porteur | — | 5 min | un soir manqué recule l'envoi d'un jour |
| A | **Date limite de la nouvelle version.** Si elle n'est pas installée et jouée ce soir, l'envoi du 26 part avec la version 18 (partie 3.1) | Équipe | — | — | — |
| C | Si ce n'est pas fait le jeudi 24 au soir : les questions de la version navigateur (D-094, point 3, et les trois questions de l'intégration), puis `VOIE_WEB=oui` et les deux clés du message par Chrome (page `/preparer-message`), guidé | Porteur | la version navigateur en ligne ; son pas-à-pas relu | 10 min, puis environ 30 min | jamais entre 17h30 et 18h30 (commencer avant 16h45 ou après 18h30) ; **au plus tard vendredi soir, sinon après la réponse d'Apple** (vidéo sans effacer) |
| A | Les captures 1 à 4 refaites avec les vrais textes des rangs 1 et 2, déjà révélés, puis rangées dans le dépôt | Équipe | 18h (la révélation du rang 2) ; les mots donnés par Contenu, vus par Juridique | 30 min | rien ne part dans le dépôt public avant 18h |
| C | Si elle n'a pas eu lieu le jeudi 24 : la première invitation du père, après l'allumage, puis le message « Vous pouvez inviter votre père ». Avant 17h30, elle donne le même premier soir que jeudi | Porteur | l'allumage ; le message de l'équipe | 5 min | la vidéo ne touche plus son cercle (partie 4.2) ; les proches sur iPhone attendent la sortie (D-098) (vidéo sans effacer) |

### Samedi 26 décembre : le jour de l'envoi

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| La vérification de l'équipe (guide, 1.9) : le serveur répond, le fichier d'association est servi, et **au moins 21 jours de textes** restent devant le jeu, donc jusqu'au 16 janvier. C'est tout juste ce que couvre le lot (`echeances.md`) | Équipe | — | 30 min |
| Les vérifications 1.2 à 1.4 du guide, et la récupération des captures | Porteur | le message de l'équipe | 10 min |
| La vidéo : préparer, se déconnecter, filmer le parcours avec un compte de passage créé avec Google (3.1 à 3.3) | Porteur | le lien du 23 ou du 24 ; la version qui part chez Apple ; la connexion avec Google | 30 min, avant 17h |
| La vidéo de la révélation, le compte de passage effacé (après lecture de **« Connexion : Google » et « Cercles : Cercle de démonstration »**), l'iPad, le retour dans son compte avec Apple, les trois vidéos sur le PC (3.4 à 3.8) (vidéo sans effacer) | Porteur | 18h | 40 min |
| La page de la version (4.5, 4.6), l'« allez-y » pour l'envoi, puis l'envoi (5.1) | Porteur | les notes à jour (partie 3.4) | 40 min |
| L'invitation du père ne dépend plus de ce jour : il peut être entré dès le jeudi 24 au soir, et la vidéo ne touche pas son cercle. Si la version pour Chrome n'est pas allumée vendredi soir, il attend la réponse d'Apple. Les proches sur iPhone attendent la sortie (D-098) (vidéo sans effacer) | — | — | — |

Un envoi le dimanche 27 resterait permis, puisque la règle des heures est suspendue. Mais chaque jour de retard demande un texte vérifié de plus (règle des 21 jours).

### Du dimanche 27 au mardi 29 environ : Apple relit

- **Porteur** : rien chez Scalingo, aucun redémarrage, aucun réglage (guide, 5.3). Il joue comme d'habitude. Seule une fuite de données se traite à toute heure (D-078, point 1, ratifié le 23 décembre) (D-101).
- **Équipe** : préparer la version 1.0.1 (partie 7), les réglages des outils pour le jour de la sortie, l'allongement du lot de textes et une réponse à Apple au cas où.
- **Père** : s'il est entré le jeudi 24 ou le vendredi 25, il joue. Un défaut vu chez lui ne se répare qu'après la réponse d'Apple, sauf une fuite. Si la version navigateur n'a pas été allumée avant l'envoi, elle attend la réponse d'Apple (vidéo sans effacer).

### La sortie : un matin de semaine, dès l'accord

Au plus tôt le lundi 28. L'estimation va du 28 au 31 décembre, ou au début de janvier si Apple demande une correction. Le vendredi 1er janvier est férié, mais c'est un jour de semaine.

| Étape | Qui | Durée |
|---|---|---|
| Publier (6.1), quand l'équipe l'écrit | Porteur | 2 min |
| `LIEN_APP_STORE` chez Scalingo, avant 15h, jamais le dimanche (6.2). La page d'invitation cesse alors de dire qu'Elenchos arrive bientôt et montre « Installer Elenchos » (D-098) | Porteur | 10 min |
| Effacer les comptes des relecteurs (6.3), une commande déjà acceptée : 0 € pendant l'essai gratuit, moins d'un centime après (D-098) | Porteur | 5 min |
| L'invitation de chaque proche sur iPhone : il installe Elenchos depuis l'App Store, puis touche son invitation. Le proche déjà invité en reçoit une nouvelle s'il le faut (D-098) | Porteur, puis chaque proche | 2 min par proche |
| Remettre la règle des heures dans les deux workflows de fabrication (`REGLE_DES_HEURES: appliquee`) ; le déclencheur de `test-18h` une fois ses cinq tests réparés (D-079, point 3) | Équipe | 30 min |

À partir de là, un proche sur iPhone installe Elenchos depuis l'App Store par le bouton de son invitation (D-098). Un proche sur Android joue dans Chrome si `VOIE_WEB` est allumé. Sur un ordinateur, la page dit d'ouvrir le lien sur un téléphone.

### Après la sortie : les échéances qui suivent

| Date | Quoi | Pourquoi |
|---|---|---|
| **samedi 2 janvier, avant 15h** | Le lot allongé d'au moins un texte, en ligne, avec le feu vert écrit du porteur la veille | La règle des 14 jours ne tient que jusqu'au 2 janvier (`echeances.md`), et le 3 janvier est un dimanche |
| 3 janvier | Si un remplaçant des jours 21 ou 23, ou le texte de la case libre, au jour 28 (D-097 appliqué), n'est pas prêt, la question va au porteur | D-081, point 3 ; D-097, points 2 et 3 |
| avant le 10 janvier | Les textes des jours 21 et 23 (11 et 13 janvier) en ligne | D-081, point 3 ; `echeances.md` |
| 13 janvier | La question de l'hébergement (environ 26 € par mois à partir du 20 janvier environ) | D-055, D-063 |
| deux semaines après la sortie | Les mises à jour promises, chacune relue par Apple ; la connexion par e-mail et le domaine. Le père refait alors trois gestes (D-094, point 3) | D-075 point 1, D-083 point 3, D-094 point 4 |

---

## 2. La partie 1 du guide, condition par condition, contre l'état réel

| Condition | État réel au 23 décembre, 13h30 | Ce qui manque | Qui, quand |
|---|---|---|---|
| **1.1** Deux révélations faites | Aucune encore. Avec `PREMIER_JOUR=2026-12-22` (posé aujourd'hui), elles tombent le 24 et le 25 à 18h. Chaque révélation porte sur le texte de la veille : celle du 24 sur le texte du 23, celle du 25 sur le texte du 24 | Le porteur répond au texte du jour chaque jour avant 18h, du 23 au 26 compris. Il envoie ses lignes du soir le 24 et le 25. Dates du guide corrigées le 23 décembre | Porteur, du 23 au 26 ; équipe, le guide (fait) |
| **1.2** Les nouvelles captures | Les quatre fichiers de `sortie/captures/` montrent encore des textes inventés (captures 1 à 3), et l'ancien repère (« (1) Deviner… »). Le chemin des images jusqu'au PC n'est écrit nulle part (points à confirmer, point 1) | Tout refaire après le 25 à 18h (partie 3.2) ; écrire le geste de récupération | Équipe (Front-end, Contenu, Juridique, Direction artistique), le 25 au soir |
| **1.3** Le numéro de la version jouée | La version 18 est dans TestFlight et installée. La version visée pour l'App Store est la suivante, avec les nouveaux écrans | Le numéro de la nouvelle version, ou 18 en repli (partie 3.1) | Porteur, le 26 au matin |
| **1.4** La page de confidentialité | La page doit s'afficher depuis la pose des clés d'aujourd'hui (démarche « Allumer le serveur », étape 7 ; le porteur a ensuite créé son cercle). Elle va changer : la phrase « Pourquoi » de « Qui, durée, droits » est à réécrire (partie 3.5) | Revoir la page après la mise en ligne du 24 | Porteur, le 24 (2 min) ; de nouveau le 26 |
| **1.5** Les « Dix choix » | **Faite** : D-083, point 1, ratifie D-077 et D-079. Le guide les dit encore « à ratifier » à six endroits (le paragraphe « Le jour de l'envoi », 3.6, 4.1, trois fois en 4.3), et le paragraphe « Deux choix de l'équipe » demande encore la réponse. Pour D-078 (1.7, 5.3, liste « jamais »), la mention est retirée le 23 décembre au soir : D-078 est ratifié (D-101) | Retirer ces mentions | Équipe, avant le 26 |
| **1.6** Google | Prévue aujourd'hui | — | Porteur, aujourd'hui |
| **1.7** « Si les données fuient » | **Faite** pour la page : remise le 23 décembre, sa question a sa réponse, D-078 ratifié en entier. L'essai de la coupure à la main ne se fera pas : sa condition est suspendue, pas levée | Ce que le porteur choisira à la place : une coupure en un geste, en construction, lui sera proposée en une question, avec son coût (D-063) | Back-end et Juridique, puis porteur (D-101) |
| **1.8** Le prix des commandes Scalingo | **Prix vérifié le 23 décembre**, à la source : 0 € pendant l'essai gratuit, environ 0,0004 € TTC la minute après (`sortie/etape3-relecture-apple.md`, partie 4). **Faite** : le porteur a donné son accord écrit le même jour, pour le lien, une reprise s'il se perd, et les deux commandes d'après la sortie (D-098) | Rien | — |
| **1.9** La vérification, puis l'« allez-y » | Prévue le 26. Le lot couvre jusqu'au 16 janvier (`echeances.md`) : c'est exactement le minimum pour un envoi le 26 | À recompter par Contenu le 26. Un jour de retard demande un texte de plus | Équipe, le 26 au matin |

**Trois conditions que la partie 1 ne liste pas, mais qui bloquent aussi l'envoi :**
- **Le statut « pas commerçant »** (4.2) : sans lui, Apple ne distribue pas l'application en France (fiche technique, de mémoire). Le porteur peut le faire aujourd'hui.
- **La boîte de contact** : la page publique promet « un an au plus », mais le geste annuel laisse un message jusqu'à près de deux ans. Juridique doit trancher avant l'envoi (`echeances.md`). Si l'on garde la promesse et qu'on rend le geste plus fréquent, la version ne change pas. Si l'on reformule la promesse, la phrase doit entrer dans la version du 24.
- **L'ordre « serveur, puis application »** : la nouvelle application demande la route `GET /api/moi`. Le serveur doit donc partir avant elle (rapport d'UX, partie 1), sinon l'écran Moi retombe sur l'ancien.

---

## 3. Ce que changent les nouveaux écrans

### 3.1 Quelle version part chez Apple

- **Cible : la nouvelle version, fabriquée le 24.** Le porteur la joue le 24 et le 25. La règle du guide tient : « la version que vous avez jouée, et aucune autre » (1.3).
- **Repli : la version 18, si la nouvelle n'est pas installée et jouée le 25 au soir.** L'envoi du 26 garde sa date. Les écrans arrivent alors par la version 1.0.1, quelques jours après la sortie (une relecture d'Apple de plus). Les captures sont alors prises sur le code de la version 18. Les proches n'étant plus dans TestFlight, aucun ne perd les écrans en passant à l'App Store (D-098). *Recommandé par Front-end et UX : garder la date. Le porteur a fait de l'App Store la priorité (D-075), et le lancement est discret (D-076, point 2) : les premiers à installer seront ses proches, qui auront la 1.0.1 peu après.* Si le repli devient nécessaire, la question lui est posée le 25 au soir.
- **La version navigateur hors de la fabrication du 24** (partie 4.3).

### 3.2 Les captures de la fiche : à refaire, avec quel outil

- **L'outil** est `jeu/outils/captures-app-store.ts`, qui appelle lui-même `jeu/outils/legendes-app-store.ts`. Une seule commande, lancée dans `jeu/` : `node outils/captures-app-store.ts <dossier>`. Il faut Chromium (`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`). Les légendes ne changent pas.
- **Ce que les écrans changent.**
  - Les captures 1 (Répondre) et 2 (Deviner) montreront d'elles-mêmes la frise du repère. Les données de l'outil portent déjà `repere` : `{ deviner: 'fait', repondre: 'en_cours' }` pour la 1, `{ deviner: 'en_cours', repondre: 'a_venir' }` pour la 2.
  - Les captures 3 (révélation) et 4 (titres du dimanche) ne devraient pas changer. On les refait quand même, avec le même code, pour que les quatre soient du même jour.
  - Le point sur l'onglet Aujourd'hui, s'il est retenu, paraîtra sur la capture 1. La Direction artistique juge si cela va.
- **Ce que Front-end doit adapter dans l'outil, dès maintenant :**
  1. **Le répondeur.** Il répond 404 à toute route qu'il ne connaît pas, et l'outil s'arrête à la moindre erreur de la page. Il faut donc lui apprendre `GET /api/moi` et tout appel nouveau des onglets.
  2. **Les vrais textes.** Les rangs 1 (captures 2 et 3) et 2 (capture 1) sont lus dans un fichier passé en argument, gardé hors du dépôt jusqu'au 25 à 18h. Le dépôt est public, et les captures arrivent chez le porteur par lui : rien d'un texte non révélé n'y entre avant sa révélation (D-070 point 2, D-037).
  3. **Un essai à blanc** sur le code fusionné, avec les textes inventés, dès que les maquettes sont réunies. On voit ainsi tout de suite si la frise et les nouveaux appels passent.
- **Contenu** donne mot pour mot le titre, les trois lignes et les quatre raisons des rangs 1 et 2. **Juridique** vérifie qu'ils vont en vitrine : aucun mot qui penche, aucun nom de député ni de parti. Ces deux vérifications peuvent se faire dès maintenant, sans rien montrer au porteur.
- **Pas de capture de Moi pour la 1.0.** Elle demanderait une légende neuve, un dessin, et l'avis de Juridique sur des curseurs de valeurs en vitrine. Taire une fonction n'est pas inexact (Juridique). De mémoire, les captures ne changent qu'avec une nouvelle version : une capture de Moi peut entrer avec la 1.0.1.
- **Le chemin jusqu'au PC**, à écrire par UX : ouvrir chaque fichier sur la page GitHub du dossier `docs/etape-6/sortie/captures/`, puis « Download raw file ». Ce sont quatre fichiers, pas le sous-dossier `ecrans/`. Les mots de GitHub sont marqués ▲.

### 3.3 La vidéo pour le relecteur : sur la nouvelle version

- Elle se tourne le 26, **sur la version envoyée à Apple**, donc la nouvelle si elle est retenue. Elle montrera la frise, « C'est fait pour aujourd'hui » et Moi : rien à ajouter au parcours de 3.3.
- **Le chemin de « Tout effacer » change de forme.** Moi aura une roue dentée en haut à droite. Les gestes 3.2, 3.5, 3.6 et 3.7 du guide passent par « Moi › Réglages » (« Me déconnecter », « Tout effacer », la ligne « Connexion »). *Demande de Front-end et UX aux constructeurs de Moi, à appliquer tout de suite : le mot « Réglages » visible à côté de la roue.* Ainsi, les huit chemins « Moi › Réglages › … » de « Qui, durée, droits », les notes pour Apple et les guides restent justes sans réécriture. Juridique le demande aussi : c'est le chemin pour retirer son accord et effacer son compte, il doit se trouver sans deviner.
- **La consigne « tourner la vidéo avant d'inviter le père » ne vaut plus.** La vidéo se filme avec un compte de passage, sans toucher son cercle. L'encadré du guide (partie 3) le dit : « il peut déjà être dans votre cercle. Cette vidéo ne le touche pas. » Détails en partie 4.2 (vidéo sans effacer).

### 3.4 Les notes pour Apple

Le texte de `juridique.md`, partie 5, repris en 4.5 i du guide. Il n'y a plus de relecture des testeurs : sa colonne est retirée, et seule compte celle de l'App Store. Le texte préparé pour cette relecture (texte C du guide de l'étape 3) reste une base pour les notes de l'App Store (D-098).

| Passage | Avec la nouvelle version (App Store, le 26) |
|---|---|
| « Moi › Réglages › Tout effacer » (point 5) et « Moi › Réglages › Signaler un problème » | inchangé **si le mot « Réglages » est visible** à côté de la roue ; sinon : « Moi › gear icon (Réglages), top right › … » |
| « (Google is also offered) » (point 3) | gardé |
| « If the link opens Safari instead of the app, touch and hold the link and choose "Open in Elenchos" » | selon le geste qui a marché en 3.3 |
| « On iPad it runs in iPhone compatibility mode » | gardé seulement après 3.6 |
| Le reste (le jeu, le cercle de démonstration, la confidentialité, le contenu écrit par les joueurs) | inchangé. Moi montre au joueur son propre portrait, que personne d'autre ne voit : « They are visible only inside the player's own circles » reste vrai. Ne rien ajouter |

Seules les notes de l'App Store sont à préparer, puis à faire relire, avant l'envoi du 26. Si la version 18 part en repli (3.1), la ligne de Moi garde son chemin actuel (D-098).

### 3.5 La page de confidentialité et « Qui, durée, droits »

**L'adresse ne change pas.** Le texte, si : la page `/confidentialite` est fabriquée par le serveur à son démarrage, avec sa copie de `jeu/public/textes/reglages.js`. Elle change à la mise en ligne du 24. L'application embarque sa propre copie : elle change avec la nouvelle version. **Tout changement de ces mots doit donc entrer dans la version du 24.** Sinon, l'application et la page publique diraient deux choses.

| Quoi | Changement | Source | Qui |
|---|---|---|---|
| La phrase « Pourquoi » (« Dès ton entrée, le jeu esquisse trois curseurs… le reste arrive à l'écran avec une mise à jour ») | Elle devient fausse. Remplacée par la version A de Juridique : « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Pour l'instant, personne d'autre que toi ne le voit. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui. » | `rapports/premier-jour-juridique.md` | Front-end, dans le même commit que Moi ; `juridique.md` 2.1 suivi, avec une note datée |
| La phrase du bilan d'entrée (« Tu verras ton portrait en entier avec une mise à jour. ») | Elle part : « Tu les retrouves dans Moi. » (UX). Ce n'est pas un texte de droits, mais une entrée du journal est nécessaire (D-077 point 9) | `rapports/premier-jour-ux.md`, partie 3 | Front-end |
| « Qui voit quoi » (« Avec une prochaine mise à jour, ton cercle verra aussi ton portrait… huit grandes tensions ») | Inchangé. « Huit » ne passerait à « sept » que si le porteur retire une tension (D-081, point 5) | Juridique | — |
| La boîte de contact (« un an au plus ») | Juridique tranche avant l'envoi. Rendre le geste plus fréquent ne change aucun mot | `echeances.md` | Juridique, aujourd'hui |
| Les lignes de la version navigateur | Elles ne s'affichent que dans le navigateur, et `/confidentialite` garde la version iPhone. C'est une question au porteur posée par l'intégration. Sans effet sur l'App Store | `rapports/porte-web-integration.md` | Porteur, avec les questions de la version navigateur |
| Ce qui est gardé en base | Inchangé **si** la nouvelle version n'écrit rien de nouveau (tout recalculé à la volée : hypothèse de Juridique). Alors « Confidentialité de l'app » (4.4) ne change pas non plus | Juridique, « Une condition » | **Back-end le confirme aujourd'hui** |
| La carte d'accord | Inchangée : personne n'a à redonner son accord | Juridique | — |

### 3.6 La fiche, ses textes et le reste

- **Les textes de la fiche ne changent pas.** Aucun champ publié ne devient faux (Juridique). La promesse reste en tête de la description (D-002, D-086 point 2). Seule la note interne de `fiche-app-store-textes.md` (« ni le portrait ») est à nuancer.
- **« Nouveautés »** : pas pour une 1.0. Pour une 1.0.1 qui apporterait Moi, Juridique propose : « Dans Moi, ton portrait se dessine au fil de tes réponses. Pour l'instant, personne d'autre que toi ne le voit. » UX la reprendra.
- **TestFlight** : rien à écrire. La description de test et « What to Test » servaient aux proches ; personne d'autre que le porteur n'utilise TestFlight (D-098).

### 3.7 Le guide lui-même : ce qui est à rafraîchir avant le 26

1. Les dates : premier jour le 22, révélations les 24 et 25, envoi au plus tôt le 26 (en-tête et 1.1). Les jours des réponses, corrigés le 23 décembre vers 16h : chaque jour avant 18h, du 23 au 26 compris, car chaque révélation porte sur le texte de la veille.
2. Les « à ratifier » de D-077 et D-079, ratifiés par D-083 (« Deux choix de l'équipe », « Le jour de l'envoi », 1.5, 3.6, 4.1, 4.3). Ceux de D-078 sont retirés le 23 décembre au soir : D-078 est ratifié (D-101).
3. La partie 2 : si le lien est fait le 23 ou le 24 (`sortie/lien-relecteur-seul.md`), il sert encore le 26 (valable 30 jours). Le matin de l'envoi a alors 15 minutes de moins à faire (D-098).
4. La partie 3 : la roue dentée. La variante (4.2) : écrite le 23 décembre au soir, à relire. L'encadré qui renvoyait à 5.6 parle désormais du père dans Chrome : fait le 23 décembre (D-098) (vidéo sans effacer).
5. 4.5 i : les notes de la partie 3.4.
6. 6.2 : sans `LIEN_APP_STORE`, la page dit qu'Elenchos arrive bientôt sur l'App Store, et de l'y chercher dès qu'il y est (`rapports/invitation-avant-sortie-ux.md`) : fait le 23 décembre dans le guide ; la page elle-même n'est pas en ligne (D-098).
7. 6.1 : le geste 4 renvoyait au passage des proches de TestFlight à l'App Store (fin de 5.6). Il dit désormais d'inviter les proches sur iPhone après 6.2 : fait le 23 décembre. Le brouillon 5.6 n'entre pas dans le premier pas-à-pas (D-098).

---

## 4. Les choix qui raccourcissent le chemin

### 4.1 La relecture des testeurs : retirée

Ce document recommandait de demander aujourd'hui à Apple la relecture de la version de test, avec la version 18, pour faire jouer les proches sur iPhone avant la sortie. Le porteur a choisi l'inverse le même jour : ses proches sur iPhone installent Elenchos depuis l'App Store, à la sortie, et personne d'autre que lui n'utilise TestFlight. Le gain espéré était de quelques jours au mieux, avec le risque qu'un refus rende la version d'essai inutilisable, même pour le porteur. Ouvrir la version navigateur aux iPhone avant la sortie est déconseillé (`rapports/proches-iphone-navigateur.md`) ; c'est une recommandation de l'équipe, à présenter au porteur, qui a posé la question (D-098, dernier paragraphe). Aujourd'hui, seul le père passe par Chrome (D-094).

### 4.2 La vidéo sans effacer le compte du porteur (retenue par délégation, à relire)

- **Le problème, avant la variante.** La vidéo commençait par « Tout effacer » sur le compte du porteur, qui sert aussi de cercle à la famille. Elle ne pouvait se tourner qu'après la deuxième révélation. Le père ne pouvait donc entrer qu'après elle, au plus tôt le samedi 26 au soir.
- **La variante, retenue.** Le porteur se déconnecte (Moi › Réglages › Me déconnecter). Il ouvre le lien du relecteur et filme le parcours jusqu'à l'écran du compte. Il arrête l'enregistrement, puis crée le compte de la vidéo avec **Continuer avec Google**, sur son compte Gmail, qui n'est lié à aucun compte Elenchos. Il filme ensuite Deviner, Répondre, puis la révélation après 18h : trois vidéos. **Avant « Tout effacer », il lit « Connexion : Google » et « Cercles : Cercle de démonstration »**, puis il efface ce seul compte. Il revient par « J'ai déjà un compte » › « Se connecter avec Apple ». Gestes : guide, partie 3.
- **Vérifiée dans le code** (`rapports/pere-plus-tot-video-sans-effacer.md`, partie 2). Le lien de relecture n'est refusé qu'à une session ouverte avec un compte (`jeu/src/serveur/routes/entree.ts`). « Continuer avec Apple », touché par erreur, ramène le vrai compte sans rien y changer. « Tout effacer » n'efface que le compte de la session. Lecture du code : la suite n'a jamais été jouée de bout en bout.
- **Ce qu'on y gagne.** Le père peut entrer **au plus tôt le jeudi 24 vers 19h30**, après l'allumage de la version pour Chrome, puis le message « Vous pouvez inviter votre père ». Son premier message de 18h arrive le vendredi 25, s'il l'a accepté avant 18h ; sa première révélation tombe le samedi 26 à 18h, avant l'envoi. Un vendredi 25 avant 17h30 donne le même premier soir. Le porteur garde son cercle, ses deux vraies révélations, l'esquisse de son portrait et sa semaine : le titre du dimanche 27 se calcule sur sa vraie semaine. Il n'a plus de cercle à refaire ni de père à réinviter. Les proches sur iPhone n'y gagnent rien : ils attendent la sortie (D-098).
- **Ce qu'on y perd.** Le contrôle de « Tout effacer » face au vrai service d'Apple (fiche technique 5.4) ne se fait plus avant l'envoi. Le relecteur sera le premier à le déclencher sur un compte Apple. Si le retrait chez Apple échoue, l'effacement est fait quand même, et l'écran dit comment retirer Elenchos à la main. La vidéo compte trois fichiers au lieu de deux, sans savoir si App Store Connect en accepte trois ▲. Le soir de la révélation filmée, le message de 18h va au compte de la vidéo ; le vrai compte se réabonne seul à la reconnexion.
- **Le seul vrai danger : effacer le mauvais compte.** Le père resterait seul dans l'ancien cercle. Parade : la lecture des deux lignes avant chaque « Tout effacer » (guide, 3.5 et 3.6). Avec ce contrôle, le risque est faible. Le samedi soir, l'équipe demande au porteur, en une ligne, s'il a bien lu ces deux lignes.
- **La décision.** La variante était l'option recommandée du QCM prévu ici. Elle est retenue par délégation (D-102 point 1), et le QCM n'est pas posé. Elle modifie D-098 point 1 pour la vidéo : elle n'est plus due avant la première invitation du père ; elle reste due avant l'envoi à Apple. Elle est à inscrire au journal, puis à dire au porteur en une ligne, après Cohérence et le Vérificateur (vidéo sans effacer).

### 4.3 Un seul passage du serveur avant l'envoi, et la version navigateur hors de la fabrication du 24

- **Le constat.** La version navigateur ne touche pas seulement des fichiers à part. Elle modifie aussi douze fichiers que l'application embarque (`jeu/public/app.js`, `ecrans/compte.js`, `ecrans/reglages.js`, `ecrans/entree.js`, `ecrans/repondre.js`…) et en ajoute un treizième (`textes/web.js`), d'après la branche `integration-porte-web`. Plusieurs sont aussi touchés par les nouveaux écrans.
- **La recommandation de Front-end.**
  1. Les nouveaux écrans d'abord, puis la mise en ligne du serveur, puis la fabrication de la version du 24 : c'est celle qui ira chez Apple.
  2. La version navigateur ensuite, fusionnée par-dessus, avec une relecture du code de l'ensemble. Elle est mise en ligne côté serveur avec `VOIE_WEB` absent : le serveur fait alors exactement ce qu'il fait aujourd'hui. Cette mise en ligne est visée le 24 avant 17h30 ; sinon après 18h30, ou le 25 au matin, avant l'envoi : l'entrée du père glisse alors d'autant (partie 1, ligne C du jeudi).
  3. Sa part embarquée, sans effet sur l'iPhone, entre dans la 1.0.1.
- **Pourquoi.** La version que relit Apple porte moins de changements. Le conflit entre les deux chantiers se règle une seule fois, après la fabrication. Et « tout ce que demande Apple passe avant » (D-094, point 2).
- **Ce que ça coûte.** Un redémarrage du serveur de plus avant l'envoi. Et une correction d'Apple sur la 1.0 partirait d'un `main` qui contient la version navigateur, inerte sur iPhone.

### 4.4 Ne rien mettre en ligne pendant la relecture d'Apple, ni entre 17h30 et 18h30 les 24 et 25

- **La relecture d'Apple (27 au 29 environ).** Le guide (5.3) interdit déjà tout réglage et tout redémarrage. Allumer `VOIE_WEB` ou poser les clés du message par Chrome en est un. Pour le père, c'est donc avant l'envoi ou après la réponse.
- **Les 24 et 25.** La règle des heures est suspendue (D-075, point 2). Mais l'envoi dépend de ces deux révélations : l'équipe s'interdit d'elle-même toute mise en ligne ou fabrication entre 17h30 et 18h30. Ce n'est pas une règle nouvelle, seulement une prudence.

---

## 5. Ce que l'équipe prépare dès maintenant, sans attendre le porteur

| # | Quoi | Qui | Pour quand |
|---|---|---|---|
| 1 | Le prix de la commande ponctuelle chez Scalingo (une copie du serveur pendant environ une minute), écrit au porteur avec son montant : **vérifié le 23 décembre** (`sortie/etape3-relecture-apple.md`, partie 4) ; accord écrit du porteur le même jour (D-098) | Back-end, orchestrateur | fait |
| 2 | Retiré : le guide 5.6 et les notes de la relecture des testeurs n'ont plus d'objet. Le guide pour le porteur se réduit au lien du relecteur, `sortie/lien-relecteur-seul.md` (D-098) | — | — |
| 3 | La page « Si les données fuient » : remise le 23 décembre, sa question a sa réponse. L'essai guidé de la coupure est retiré : le porteur ne le fera pas. À la place : une coupure en un geste, et la façon de la vérifier sans essai du porteur, proposées au porteur en une question, avec leur coût (D-063) (D-101) | Back-end, Juridique, orchestrateur | la page : fait ; la coupure en un geste : en construction |
| 4 | Le message « le premier jour » et ses trois questions, à partir des captures des maquettes | UX, orchestrateur, relectures | aujourd'hui |
| 5 | Aux constructeurs de Moi : le mot « Réglages » visible à côté de la roue | Front-end | tout de suite |
| 6 | Les mots qui doivent entrer dans la version du 24 : la phrase « Pourquoi » (version A), la phrase du bilan, la décision sur la boîte de contact ; `juridique.md` 2.1 suivi, avec une note datée | Juridique, UX, Front-end | aujourd'hui |
| 7 | La confirmation que la nouvelle version n'écrit rien de nouveau en base | Back-end | aujourd'hui |
| 8 | La page d'invitation qui dit qu'Elenchos arrive bientôt sur l'App Store, et la page `/` (`sansApplication.chercher` et `publique.invitationTestflight`, `jeu/public/textes/pages.js`) (`publique.invitationTestflight` n'existe pas encore sur `main`), avec leurs tests, aux mots exacts de `rapports/invitation-avant-sortie-ux.md` (D-098) | Front-end | prête pour la mise en ligne du 24 |
| 9 | L'outil des captures adapté (répondeur, vrais textes lus hors du dépôt), essayé à blanc sur le code fusionné | Front-end | le 24 |
| 10 | Les mots exacts des rangs 1 et 2 pour les captures, vus par Juridique pour la vitrine ; rien de montré au porteur avant le 25 à 18h | Contenu, Juridique | le 24 |
| 11 | Le geste « récupérer les captures sur le PC » | UX | le 25 |
| 12 | Le guide App Store rafraîchi (partie 3.7) | UX, Front-end, relectures | le 25 |
| 13 | La variante de la vidéo : vérifiée dans le code (`rapports/pere-plus-tot-video-sans-effacer.md`), retenue par délégation, écrite dans les guides le 23 décembre au soir ; relue par Cohérence le même soir, corrections appliquées ; reste le Vérificateur, puis l'inscription au journal (vidéo sans effacer) | Back-end, UX, relectures | relectures le 24, avant l'invitation du père |
| 14 | La version navigateur : les mots relus par UX, Google au registre (Juridique), son pas-à-pas pour `VOIE_WEB` et les deux clés, la question de D-094 point 3 et les trois de l'intégration | UX, Juridique, Front-end, relectures | le 24 |
| 15 | Le recomptage des textes devant le jeu pour le 26, et un texte prêt par jour de retard possible ; le premier allongement du lot en ligne le 2 janvier au plus tard | Contenu | le 26, puis le 2 janvier |
| 16 | La version 1.0.1 prête à fabriquer (`MARKETING_VERSION`, contrôle de la fabrication) ; un geste écrit d'avance pour retirer un ancien certificat (partie 7) | Front-end | avant l'accord d'Apple |
| 17 | Le message « Les prochaines étapes avant que la famille joue » mis à jour avec ce calendrier, en français courant (D-082) | Orchestrateur, UX | après les relectures de ce document |
| 18 | Le guide du test seul dans le cercle de démonstration, promis au porteur : à écrire | Back-end et UX | après le lien |

*Ajout du 23 décembre, en fin d'après-midi (Juridique) : Google est au registre, pour la ligne 14 et pour l'étape C du mercredi 23. Entrées R-G1 (le message de 18h dans Chrome, acheminé par Google) et R-G2 (la connexion avec Google) de `sortie/registre.md`.*

---

## 6. Vos gestes, dans l'ordre (à remettre au porteur après relecture)

*Écrit pour être repris presque tel quel. Les durées sont les vôtres, sans l'attente d'Apple.*

**Le geste 10 commence aujourd'hui, avant 18h.**

| # | Quand | Ce que vous faites | Durée |
|---|---|---|---|
| 1 | Fait le 23 décembre | Brancher la connexion avec Google | — |
| 2 | Aujourd'hui, quand vous voulez | Remplir les quatre premières pages de la fiche App Store, dont votre statut « pas commerçant », puis m'envoyer le numéro « Identifiant Apple » | 40 min |
| 3 | Fait le 23 décembre | Vous avez accepté les petites commandes chez Scalingo | — |
| 4 | Aujourd'hui ou demain, pas entre 17h30 et 18h30 | Fabriquer le lien du relecteur d'Apple, puis vous l'envoyer par e-mail. Ne le touchez pas sur votre iPhone | 15 min |
| 5 | Aujourd'hui | Dire à votre proche déjà invité d'attendre la sortie sur l'App Store | 1 min |
| 6 | Fait le 23 décembre | Vous avez lu la page « Si les données fuient » et répondu à sa question | — |
| 7 | Dès mon message | Lire « le premier jour » : une information, sans question | 5 min |
| 8 | Fait le 23 décembre | Vous avez donné d'avance votre « allez-y » pour la mise en ligne et la nouvelle version | — |
| 9 | Demain, dès mon message | Installer la nouvelle version depuis TestFlight, et regarder la page « Qui, durée, droits » | 5 min |
| 10 | Chaque jour avant 18h, d'aujourd'hui mercredi 23 au samedi 26 compris | Répondre au texte du jour. **Une réponse manquée aujourd'hui ou demain recule l'envoi à Apple d'un jour.** Chaque révélation porte sur le texte de la veille | 3 min par jour |
| 11 | Demain jeudi 24 et vendredi 25, à 18h05 | Vos lignes du soir, après la révélation | 2 min par soir |
| 12 | Jeudi 24 après 18h30, ou vendredi 25 en commençant avant 16h45 ou après 18h30, si la version pour Chrome est en ligne ; sinon, après la réponse d'Apple | Répondre à la question « quand allumer » (votre « allez-y » est dans la réponse), puis poser ses réglages chez Scalingo (guidé) | 1 min, puis environ 30 min |
| 13 | Au plus tôt jeudi 24 vers 19h30, quand je vous écris « Vous pouvez inviter votre père », après le geste 12 | Envoyer son invitation à votre père. La vidéo pour Apple ne touche pas votre cercle. Si la version pour Chrome n'est pas allumée vendredi soir, il attend la réponse d'Apple | 5 min |
| 14 | Samedi 26, le matin | Trois vérifications, puis récupérer les quatre images de la fiche | 10 min |
| 15 | Samedi 26, avant 17h | Vous déconnecter, puis filmer le parcours pour le relecteur avec un compte de passage, créé avec Google | 30 min |
| 16 | Samedi 26, après 18h | Filmer la révélation ; effacer le compte de passage, après avoir lu dans Réglages la ligne « Connexion », qui doit dire Google, et la rubrique « Cercles », qui doit dire Cercle de démonstration, rien d'autre ; revenir dans votre compte avec Apple ; mettre les trois vidéos sur votre PC | 40 min |
| 17 | Samedi 26, le soir | Remplir la page de la version, m'écrire « allez-y », puis envoyer à Apple | 40 min |
| 18 | Le jour où Apple dit oui, un matin de semaine | Publier, poser l'adresse de l'App Store chez Scalingo, effacer les comptes des relecteurs, puis envoyer son invitation à chaque proche sur iPhone : il installe Elenchos depuis l'App Store. Votre proche déjà invité en reçoit une nouvelle s'il le faut. Si Elenchos n'est visible sur l'App Store qu'après 15h, l'adresse et les invitations attendent le matin de semaine suivant | 20 min, puis 2 min par proche |

En tout, environ 5 heures, réparties sur cinq jours.

*Renvois pour l'équipe : 1 = premier pas-à-pas 5.5 ; 2 = pas-à-pas App Store 4.1 à 4.4 ; 3 = 1.8, D-098 point 2 ; 4 = partie 2, `sortie/lien-relecteur-seul.md` ; 5 = D-098 point 1 ; 6 = D-078, D-101 point 1 ; 7 = `premier-jour-propositions.md` ; 10 et 11 = 1.1 et premier pas-à-pas 5.4 ; 12 = D-094 points 3 et 5 ; 13 = D-094 point 5, D-098 point 1, partie 4.2 ; 14 = 1.2 à 1.4 ; 15 et 16 = 3.1 à 3.8 ; 17 = 4.5, 4.6, 1.9, 5.1 ; 18 = partie 6, D-098 point 1. Renumérotés le 23 décembre au soir (D-101) : l'ancien geste 9, l'essai d'arrêter puis de rallumer le jeu, est retiré, et les anciens gestes 10 à 19 deviennent 9 à 18 ; le geste 6 est fait. Les numéros des notes qui suivent sont ceux d'avant ce retrait. Gestes 3, 4, 5, 10, 19 et l'invitation du père réalignés le 23 décembre (D-098). Gestes 11 et 12 corrigés le 23 décembre vers 16h : chaque révélation porte sur le texte de la veille. Réalignés le 23 décembre au soir sur la variante de la vidéo (4.2) : l'invitation du père passe du geste 18 au geste 14, au plus tôt le jeudi 24 vers 19h30 ; les anciens gestes 14 à 17 deviennent 15 à 18 ; 16 et 17 suivent la nouvelle partie 3 du guide (vidéo sans effacer).*

---

## 7. Ce qui n'est pas atteignable vite, dit franchement

1. **L'App Store avant le lundi 28 décembre : non.** Il faut deux révélations (le 25 au plus tôt), puis au moins un jour de relecture chez Apple, puis une publication un matin de semaine. Il est plus probable entre le 29 et le 31, et en janvier si Apple demande une correction.
2. **Les proches sur iPhone avant la sortie : non.** Ils installent Elenchos depuis l'App Store, à la sortie : au plus tôt le 28, plus probablement du 29 au 31. Les faire passer par le navigateur avant coûterait 4 à 5 jours de travail pour 0 à 2 jours gagnés (`rapports/proches-iphone-navigateur.md`) (recommandation de l'équipe, pas encore un choix du porteur).
3. **Le père dans Chrome : au plus tôt le jeudi 24 vers 19h30, pas avant.** La vidéo ne touche plus son cercle (4.2). Il faut la version navigateur finie, relue et en ligne, les réponses du porteur et son « allez-y », l'allumage guidé après 18h30, puis le message « Vous pouvez inviter votre père ». Si l'allumage n'est pas fait le vendredi 25 au soir, il attend la réponse d'Apple. La version navigateur n'a jamais tourné sur un vrai téléphone Android : une correction après son premier soir est probable. Avant l'envoi, elle coûte un jour d'envoi, donc un texte de plus. Pendant la relecture d'Apple, rien ne se répare, sauf une fuite. Après la sortie, une correction demande le feu vert la veille, jamais de 15h à 19h ni le dimanche (vidéo sans effacer).
4. **Les nouveaux écrans dans la 1.0 : seulement si tout passe du premier coup le 24.** Il y a eu trois refus de signature avant le succès d'aujourd'hui, et le certificat du jour n'a tourné qu'une fois.
5. **Le nombre de certificats est limité.** Chaque fabrication envoyée garde le sien : la 18, celle du 24, puis chaque correction et chaque mise à jour. Apple limite le nombre de certificats de distribution par équipe, et l'équipe n'en connaît pas le chiffre (diagnostic du troisième refus). La limite peut être atteinte dans les premiers jours. Il faudra alors que le porteur en retire un ancien, par un geste séparé, et l'équipe doit d'abord savoir lequel peut partir sans dommage.
6. **Après l'accord d'Apple, une nouvelle fabrication doit porter 1.0.1** (de mémoire : Apple refuse une version déjà acceptée). C'est un changement du projet Xcode, donc une mise en ligne et un « allez-y » de plus.
7. **Chaque jour de retard de l'envoi demande un texte vérifié de plus.** Le rythme récent est d'environ un par jour, sans garantie pour les formes de vote rares (`textes-apres-jour-26.md`).
8. **Le prix de la commande Scalingo** : levé le 23 décembre, il est vérifié à la source (`sortie/etape3-relecture-apple.md`, partie 4), et le porteur l'a accepté le même jour (D-098).

---

## Limites et doutes

1. **Je n'ai vu ni App Store Connect, ni Scalingo, ni les exécutions de GitHub.** L'état réel vient du dépôt et des documents du 23 décembre à midi. Que la version 18 soit installable dans TestFlight vient du brief, pas d'une page d'Apple.
2. **Les délais d'Apple** (version de test, App Store, fêtes) et la règle « les versions suivantes peuvent se passer de relecture » viennent des pages d'aide lues le 22 décembre pour le 5.6, ou de mémoire. La fermeture de la version 1.0 après l'accord est de mémoire.
3. **La variante de la vidéo** est une lecture du code, jamais jouée de bout en bout. « Continuer avec Apple », touché par erreur, ramène le porteur dans son vrai compte sans rien y changer (`rapports/pere-plus-tot-video-sans-effacer.md`, partie 2). Aucun test ne crée un compte de démonstration avec Google ; le chemin du code est celui d'un invité ordinaire (même rapport, partie 8) (vidéo sans effacer).
4. **Je n'ai pas lu le code des deux maquettes** (arbres à part). La frise et Moi sont décrits d'après le rapport d'UX. Que l'outil des captures dessine la frise de lui-même est une déduction de ses données, à vérifier par l'essai à blanc.
5. **Les durées de l'équipe sont mes estimations**, pas des mesures.
6. **Une invitation est déjà partie chez un proche** (retour 5 du porteur), avant les préalables. Ce proche attend la sortie. Son lien vaut 7 jours depuis l'envoi : il ne marchera sans doute plus à la sortie. Le porteur lui renverra une invitation s'il le faut ; c'est déjà dit au porteur (D-098). La vidéo, elle, ne touche plus le cercle du porteur (vidéo sans effacer).
7. **La disponibilité du porteur les 24, 25 et 26**, des jours de fête, est une hypothèse. Un soir sans réponse recule l'envoi d'un jour.
8. **Que le serveur redémarre sans coupure chez Scalingo** n'est pas vérifié. La prudence de 17h30 à 18h30 et le « rien pendant la relecture » viennent de là.
9. **L'accès réseau de cette session** : levé le 23 décembre, la documentation et la page des tarifs de Scalingo ont été lues à la source (`sortie/etape3-relecture-apple.md`, partie 4).
10. **À vérifier avec de vraies personnes**, d'après UX : la page d'invitation d'avant la sortie (« Elenchos arrive bientôt sur l'App Store ») dit-elle à un proche quoi faire maintenant, et le jour de la sortie (D-098) ? Comprennent-ils la frise ? Que font-ils après « C'est fait pour aujourd'hui » ? Trouvent-ils « Tout effacer » par la roue ? Croient-ils que leur famille voit leur portrait ?
11. **Le réalignement sur D-098 est relu par Cohérence et par le Vérificateur** (`rapports/realignement-d098-coherence.md`, `rapports/realignement-d098-verificateur.md`). Le reste, état de 13h30, ne l'est pas.

## Décisions touchées

**Une seule décision du porteur est modifiée, par délégation : D-098 point 1, pour la vidéo** (premier point ci-dessous). Ce que le document propose, et ce que cela touche :
- **La variante de la vidéo (4.2)**, retenue par délégation (D-102 point 1) le 23 décembre au soir, change les guides et modifie D-098 point 1 pour la vidéo : elle n'est plus due avant la première invitation du père ; elle reste due avant l'envoi à Apple. Elle est à inscrire au journal, puis à dire au porteur en une ligne, après Cohérence et le Vérificateur. Une précaution de l'équipe tombe : le contrôle de « Tout effacer » face au vrai Apple avant l'envoi (vidéo sans effacer).
- **La relecture des testeurs avec la version 18 (4.1)** appliquait D-083, point 2. Elle est retirée : D-098 point 1 modifie D-083 point 2, et le porteur a choisi l'inverse de ce que ce document recommandait le même jour.
- **D-098, appliquée le 23 décembre** : les proches sur iPhone à la sortie, par l'App Store ; TestFlight pour le porteur seul (D-075 point 1 redevient vrai pour TestFlight) ; le lien du relecteur seul, `sortie/lien-relecteur-seul.md` ; l'accord pour ses commandes ; la page « Si les données fuient », l'essai de la coupure et la vidéo dus avant l'envoi à l'App Store et avant la première invitation du père dans Chrome. D-075 point 2 n'est pas touché. Pour la vidéo, modifié le 23 décembre au soir : elle n'est plus due avant le père (premier point ci-dessus) (vidéo sans effacer). Pour l'essai, modifié par le porteur le même jour : il ne se fera pas à la main, et sa condition est suspendue, pas levée, en attendant la coupure en un geste qui lui sera proposée ; la page, elle, est remise et sa question a sa réponse (D-101).
- **Le repli sur la version 18 pour l'App Store (3.1)** applique D-075, point 1 (le reste par mises à jour). Il retarderait ce que D-077 point 9 et la phrase de N6 prévoient pour l'écran du portrait.
- **La version navigateur hors de la fabrication du 24 (4.3)** applique D-094, point 2 (« tout ce que demande Apple passe avant »). Sa part iPhone glisse vers la 1.0.1, et D-094 point 4 s'applique.
- **Rien chez Scalingo pendant la relecture, ni entre 17h30 et 18h30 les 24 et 25 (4.4)** : une prudence de l'équipe, dans la suspension de D-075, point 2. L'exception de D-078 point 1 (une fuite) reste entière.
- **D-078, ratifié en entier le 23 décembre (D-101 point 1)** : la page est remise et sa question a sa réponse (guide 1.7). L'essai de la coupure à la main ne se fera pas ; sa condition, avant la première invitation et avant l'envoi, est suspendue, pas levée, et sera remplacée par ce que le porteur choisira : une coupure en un geste, en construction, proposée en une question avec son coût. Cela modifie D-078 point 3 et D-098 point 1 sur ce point (D-101).
- **Sur le chemin** : D-094 point 3, avant la mise en ligne de la version navigateur. Depuis l'accord par défaut, il se lit comme décidé par délégation (D-102 point 1) ; sa ratification est proposée sous D-105, point 1, pas encore inscrite.
- **Touchées par les nouveaux écrans**, d'après UX et Juridique, et à inscrire au journal après les réponses du porteur : D-038, D-014 (maquettes 2.5, 5.11, 5.12, 1.12, 1.13), D-022, D-077 point 9 (la phrase du bilan et celle de N6), D-085 point 2, D-081 point 5.
- **Appliquées sans changement** : D-063 (le prix avant la commande) ; D-070 point 2 et D-037 (les captures après la révélation, rien d'un texte non révélé dans le dépôt public) ; D-075 point 2 (les règles reviennent à la sortie : `VOIE_WEB`, les clés du message par Chrome et les allongements du lot y sont soumis) ; D-076 point 2 (lancement discret) ; D-002 (la promesse sur la fiche).
