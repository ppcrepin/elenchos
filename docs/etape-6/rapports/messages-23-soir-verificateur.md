<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : les messages du 23 décembre au soir

*23 décembre 2026. Relu : `/home/user/elenchos/docs/etape-6/messages-23-decembre-soir.md`. Aucun fichier modifié. Rien ouvert sous `a-ne-pas-ouvrir`.*

**VERDICT : OK avec corrections.** Le fond est juste, mais le message B présente comme déjà vrai ce qui ne le sera qu'après l'allumage, et la date du père repose sur une décision qui n'est inscrite nulle part.

**NOTE DE CLARTÉ : 7/10.** Le message B se lit d'une traite. Le message A perd son lecteur dans la partie Moi et peut passer de 44 à environ 35 lignes sans rien perdre.

**Trois conditions d'envoi, hors texte :**
- **Variante de Moi.** `VARIANTE_DE_MOI` vaut encore `'tous'` dans `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/moi.js`, ligne 54. La correction 3 de Cohérence reste ouverte : tant que le commit n'est pas relu, la partie « curseurs » du message A est fausse.
- **Vidéo sans effacement.** Voir la correction 2.
- **Guide d'allumage.** `sortie/porte-web-allumer.md` contredit encore le message B sur deux points ; il doit être réaligné avant de partir. Voir le contrôle 1.

## 1. Exactitude

**« Sur un ordinateur, la page de l'invitation dit maintenant… » : inexact sur le temps.**
- La phrase « Elenchos se joue sur un téléphone. » existe bien (`/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/web/textes-web.js`, ligne 95).
- Elle ne s'affiche que réglage allumé (même fichier, ligne 85 : « si le réglage VOIE_WEB vaut « oui » … sans lui, celle de `PAGES`, inchangée »).
- Aujourd'hui, et jeudi tant que rien n'est allumé, un ordinateur lit « Elenchos se joue seulement sur iPhone ou iPad. » (`textes/pages.js`, ligne 46).
- Même défaut pour « Le petit texte sous le lien d'invitation perd « sur iPhone » » : vrai une fois allumé seulement (guide `porte-web-allumer.md`, limite 6).
- Le message dit plus bas « Rien ne change tant qu'elle n'est pas allumée ». « Maintenant » le contredit. Correction 1.

**« Jeudi soir vers 19h30 au plus tôt » : le chiffre est celui du rapport, mais il dépend de deux choses que le message tait.**
- Le calcul tient : allumage à 18h30, environ 30 minutes, « Vous pouvez inviter votre père » vers 19h15, entrée vers 19h30 (`pere-plus-tot-video-sans-effacer.md`, partie 6).
- Il suppose que le porteur allume jeudi à 18h30. Le message offre aussi vendredi. « Pourra entrer au plus tôt jeudi soir » se lit comme acquis.
- Il suppose surtout que la vidéo pour Apple n'est plus due avant le père. C'est une modification de D-098 point 1.
- Le rapport la dit « à inscrire, puis à dire au porteur en une ligne, après Cohérence et Vérificateur sur les gestes de la partie 3 ». Elle n'est ni dans D-103 ni dans D-104, et le chapeau du message B dit « gestes en relecture ».
- Tant que ce n'est pas inscrit et relu, la date au plus tôt reste samedi 26 au soir, d'après le journal. Correction 2.

**Les mots cités à l'écran : conformes.** Vérifiés dans le code du worktree `agent-adefecc82404ae7d7` :
- « C'est fait pour aujourd'hui. », « Voir mon portrait › », « Invite un proche : il essaiera de deviner tes 3 premières réponses. » (`textes/repondre.js`) ;
- « Ton cercle {nom} est créé. » (`textes/cercles.js`) ;
- « Tu les retrouves dans Moi. » (`textes/entree.js`) ;
- « Ton portrait se dessine » et « Les prochains textes en ajouteront d'autres. » (`textes/moi.js`) ;
- « arrive bientôt sur l'App Store » et « Ce lien vaut 7 jours » (`textes/pages.js`, `chercher`) ;
- la coche à la place du chiffre, et le « – » sans rien à deviner (`composants.js`, lignes 318 et 337).

**Les trois captures : conformes au texte.**
- Trois ronds, un mot sous chacun, le premier en pointillé, « Répondre » entouré de doré et en gras.
- Le point sans chiffre sur l'onglet Aujourd'hui.
- Moi avec « Réglages » en clair, la barre sans chiffre, trois curseurs et la ligne du bas.
- Un point non vérifié : que les trois tensions nommées dans `moi-touches.png` sont celles de l'entrée ou des données inventées, sans lien avec un jour du lot (règle 16).

**Le guide d'allumage contredit le message B.** Ce n'est pas dans le livrable, mais l'option 1 du QCM promet de l'envoyer.
- « Avant de commencer », point 2, dit que le message vient « après vos réponses à deux séries de questions ».
- « Message 2 », « Quand », dit encore que la vidéo « efface deux fois votre compte » et que l'essai de coupure est dû (levé par D-101 point 2).

## 2. Décisions modifiées

- **D-098 point 1 (la vidéo avant le père)** : modifiée de fait par la date du message B, sans être dite ni inscrite. Correction 2.
- Le reste est dit dans D-103 et D-104 après les corrections de Cohérence. Rien à ajouter.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler dans ce que j'ai lu : le point sur l'onglet n'est ni un chiffre ni une relance, et la barre n'est vue que du joueur. Je n'ai pas relu le §9 ligne par ligne ; je m'appuie sur le passage de Cohérence.

## 5. Sur-promesses

- **« Vous le verrez sur votre iPhone avec la mise à jour de jeudi » et le titre « ce qui change jeudi ».** La fabrication pour l'iPhone a échoué plusieurs fois cette semaine (D-095, D-096). Écrire « prévue jeudi ». Correction 5.
- **« Votre père pourra entrer »** : voir le contrôle 1. Le point d'étape disait « pourrait ». Le message B durcit.
- **« L'application que relit Apple, elle, ne change pas »** : exact pour l'application. Interprétation raisonnable, je la laisse. Le guide note qu'un relecteur sur Mac lirait la nouvelle page d'invitation, sans mot qui nomme Android.

## 6. Clarté pour un lecteur neuf

**Aucun code ni sigle dans le corps des deux messages.** Les renvois sont à la fin.

**Message A.** Coupes sans perte, détaillées en correction 6 :
- trois phrases qui redisent la remarque du porteur ou ce que montre la capture ;
- le renvoi « (voir plus bas) », qui fait sauter le lecteur ;
- trois phrases sur le dessin des curseurs, à ramener à deux ;
- le paragraphe du désaccord, qui dit deux fois « l'écran que vous aviez validé ».

Je garderais la partie « curseurs » à part, sous son titre. C'est la seule décision prise à sa place : elle doit se trouver d'un coup d'œil.

**Message B.**
- Le paragraphe « Quand » porte six phrases. C'est dense, mais chacune sert.
- Il manque une consigne simple : ne pas inviter le père avant le signal. Jeudi matin, le porteur verra « Invite un proche » sur son iPhone (message A). Avant l'allumage, le téléphone du père afficherait « Elenchos se joue seulement sur iPhone ou iPad. » Correction 3.

**Frontières du texte à envoyer.** Le message B est en citation, le message A ne l'est pas. La note « Changements de l'orchestrateur… » et la ligne « Captures à joindre » ne doivent pas partir.

## 7. Format du QCM du message B

Deux options, la recommandée en premier et marquée, une ligne chacune, posé après « j'ai lu » : conforme. Un défaut de sens :
- La question est « Allumez-vous… ? », et la réponse « Allez-y ».
- C'est le porteur qui allume. « Allez-y » s'adresse à l'équipe.
- Le message annonce « une seule question : quand allumer ». Les libellés doivent répondre à « quand ». Correction 4.

## 8. Niveau d'exigence

- **Circuit.** UX a écrit les deux messages et Cohérence est passée. La date du père vient de Back-end et UX, mais leurs gestes ne sont pas encore relus.
- **Jeudi 24 est le soir du réveillon, vendredi 25 le jour de Noël.** Le message demande 30 minutes sur un PC à 18h30 ce soir-là, sans le dire.
- Le rapport donne de quoi lever la pression : allumer vendredi donne le même premier message de 18h au père. La correction 2 le reprend.

## CORRECTIONS PROPOSÉES

### Message B

**1. Dire que ces deux changements viennent avec l'allumage.**
- Remplacer « Le petit texte sous le lien d'invitation perd « sur iPhone », pour tout le monde. » par : « Une fois la version allumée, le petit texte sous le lien d'invitation perd « sur iPhone », pour tout le monde. »
- Remplacer « Sur un ordinateur, la page de l'invitation dit maintenant « Elenchos se joue sur un téléphone. » » par : « Une fois allumée aussi, la page de l'invitation ouverte sur un ordinateur dit « Elenchos se joue sur un téléphone. » »

**2. La date du père : conditionnelle, et appuyée sur une décision inscrite.**
- Avant l'envoi : faire relire les gestes de la partie 3 (Cohérence, puis Vérificateur, modèle de D-071).
- Ajouter à D-104 un point 5 : « **La vidéo pour le relecteur n'est plus due avant la première invitation du père** ; elle reste due avant l'envoi à Apple. Le porteur se déconnecte et filme avec un compte de passage, sans effacer son compte (`rapports/pere-plus-tot-video-sans-effacer.md`). **Modifie D-098 point 1** pour la vidéo. Tombe aussi une précaution de l'équipe : l'essai de « Tout effacer » face au vrai service d'Apple avant l'envoi. »
- Remplacer le paragraphe « **Votre père** pourra entrer… » par : « **Votre père.** Si vous allumez jeudi à 18h30, il pourra entrer le soir même, vers 19h30 au plus tôt. Si vous allumez vendredi avant 16h45, il entre vendredi en fin d'après-midi. Dans les deux cas, son premier message de 18h arrive vendredi, s'il est entré avant 18h. Jeudi est le soir du réveillon : vendredi convient aussi bien. Pour la vidéo destinée à Apple, vous n'aurez plus à effacer votre compte : votre père n'a donc pas à attendre samedi. »
- Si les gestes ne sont pas relus à l'heure de l'envoi, retirer la dernière phrase et écrire : « Cela dépend encore d'une vérification de notre côté ; je vous le confirme jeudi. »

**3. Ne pas inviter avant le signal.** Remplacer « Je vous écrirai alors « Vous pouvez inviter votre père ». » par : « Attendez mon message « Vous pouvez inviter votre père » avant de lui envoyer son lien. Avant l'allumage, son téléphone afficherait que le jeu ne marche que sur iPhone. »

**4. Le QCM.**
- Question : « Quand allumez-vous la version Chrome de votre père ? Répondre « Allez-y » vaut accord écrit. »
- Option 1 : **Avant Apple : allez-y (Recommandé)** : « Jeudi après 18h30, ou vendredi. Je vous envoie le guide dès que la version est en ligne ; votre père n'attend pas Apple. »
- Option 2 : inchangée.

### Message A

**5. « Prévue ».**
- Titre : « ce qui change jeudi » devient « ce qui change avec la mise à jour prévue jeudi ».
- Chapeau : « avec la mise à jour de jeudi » devient « avec la mise à jour prévue jeudi ».

**6. Coupes.**
- Chemin : fondre la première et la dernière puce en « Les deux lignes écrites, que vous aviez choisies en octobre, disparaissent. »
- Chemin : supprimer « Le rond de 18h montre où mène la journée : le rendez-vous du soir. »
- « Inciter visuellement » : supprimer « Le chemin montre d'un coup d'œil ce qui reste à faire. »
- « Inciter visuellement » : fondre les deux dernières puces en « Il disparaît dès que c'est fait. Il ne porte aucun chiffre, et rien ne s'affiche sur l'icône d'Elenchos. »
- Moi : remplacer « Dessous viennent vos curseurs (voir plus bas). » et la puce suivante par une seule : « Dessous viennent vos curseurs, dessinés comme à la fin de l'entrée. Je devais vous proposer leur dessin avec cet écran : ce sera juste après, à part. »
- « Après les trois questions » : supprimer « Rien ne disait que l'entrée était finie, ni ce qui venait ensuite. », « Le chemin montre la prochaine chose à faire : répondre. » et « Aucun écran d'explication n'est ajouté : c'est le chemin qui montre ce qui vient. »
- Curseurs : remplacer la puce « L'équipe était partagée. … que vous aviez validé. » par : « L'équipe était partagée. Les spécialistes des règles du jeu et du visuel préféraient les huit, comme sur l'écran que vous aviez validé. Le spécialiste des écrans préférait les vôtres seulement. Il juge ce choix plus proche de ce que vous cherchiez en ouvrant Moi. Je l'ai suivi : ce choix s'écarte donc de l'écran validé. »

**7. Annoncer tout le contenu de la version (D-100 point 1, D-102 point 2).**
- Ajouter sous « Aussi dans cette mise à jour » : « La version pour Chrome de votre père part avec elle, encore éteinte : le message suivant en parle. »
- À vérifier par l'orchestrateur, je ne l'ai pas contrôlé : si la page sur la vie privée et l'ordre des textes (D-097) changent aussi dans cette version, une ligne chacun.

### Hors messages

**8. Guide `sortie/porte-web-allumer.md`**, avant son envoi :
- « Avant de commencer », point 2 : retirer « deux séries de questions » ;
- « Message 2 », « Quand » : retirer la puce de l'essai de coupure et réécrire celle de la vidéo selon le rapport du père.
- C'est un travail d'UX, pas une retouche de l'orchestrateur.

## CE QUI EST CORRECT

- Tous les mots d'écran cités, et les trois captures.
- La structure du message A : une remarque du porteur, puis ce qui est construit.
- La partie « curseurs » : désaccord nommé et attribué, écart dit, retour possible et son prix.
- Dans le message B : « Ce qui est décidé » ; les 30 minutes dites contre la dizaine annoncée ; « jamais entre 17h30 et 18h30 » ; le risque pendant la relecture d'Apple ; la borne de vendredi soir.
- Une seule question, après « j'ai lu ».
- Les renvois en fin de message.
- D-103, et D-104 points 1 à 4.
- Les deux messages entre eux : « rien à décider pour cette mise à jour » (A) ne contredit pas la question de B.

## Décisions antérieures touchées

- D-098 point 1 : touchée par la date du père, à inscrire (correction 2).
- Aucune autre au-delà de celles déjà dites dans D-103 et D-104.

## Limites et doutes

- **Lecture partielle, selon le brief.** Dans `docs/decisions.md` : D-082 et D-094 à D-102 seulement. `docs/projet.md` et `docs/vision.md` non relus.
- **Le point d'étape déjà envoyé** : je n'en connais que la phrase citée dans le brief. S'il a déjà dit que la vidéo n'efface plus le compte, la dernière phrase de la correction 2 fait doublon.
- **Non vérifié dans le code** : la hauteur de la barre des onglets « sur certains écrans », et le cran de la barre à chaque réponse. Je reprends le rapport d'UX.
- **Autre modèle** : je ne peux pas vérifier moi-même que je tourne sur un modèle différent de la session principale.
- **À observer avec le porteur** : comprend-il qu'il ne doit pas inviter son père avant le signal, alors que l'écran lui dit « Invite un proche » ? Lit-il « Allez-y » comme un engagement à faire lui-même 30 minutes de gestes ?

## Ligne de verdict pour le porteur

« Relu par le Vérificateur : OK avec corrections, faites. Les principales : la date de votre père dépend du jour où vous allumez, deux changements n'arrivent qu'à l'allumage, et le premier message est raccourci. »
