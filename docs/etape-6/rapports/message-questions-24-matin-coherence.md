<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Message de questions du 24 décembre au matin : le rapport de Cohérence

Livrable relu : `(scratchpad de la session) message-questions-24-matin.md`

## Verdict

**Compatible avec réserves.** Le message peut partir ce matin une fois faites les corrections 1 à 5 ; les corrections 6 à 9 sont des retouches de lettre.

- Aucune ligne rouge n'est touchée.
- Aucune option recommandée n'engage une dépense, un compte, un secret ou un effacement sans le dire.
- La forme demandée pour un message au porteur (D-082) est tenue : aucun code dans le corps, « vous », le message part seul, les questions suivent.
- Réserve principale : l'option recommandée de la question 2 touche des décisions que le livrable ne nomme pas.
- Écarter la question « restaurer sans les journaux » est juste. Trois de ses quatre phrases sont exactes ; celle sur l'avocat ne l'est pas (correction 4).

## Corrections

### 1. Question 2, option recommandée : des décisions touchées, non dites (réserve principale)

- **Le livrable** : « Décisions antérieures touchées : aucune par ce livrable », et rien pour l'option « message » de la question 2.
- **Les sources** : le jeu n'a qu'un message, celui de 18h (§2, cité par D-119, l. 2431), avec une seule exception validée, le message d'arrivée (D-006 point 4, l. 52). Les textes sont des listes fermées (`jeu/src/contrat.ts`, l. 1031 et 1045 ; l. 1044 : « liste fermée, comme `MESSAGES_18H` (P-05) »).
- **Le précédent** : pour le message exceptionnel de fuite, D-078 point 2 a écrit « Exception à D-014, E1, D-077 point 3 et P-05 ».
- **Lecture possible, à dire** : une alerte au seul porteur n'est pas un message du jeu. Elle passe pourtant par le canal du jeu, vers un compte de joueur, à toute heure, avec un texte hors liste.

Dans le message, après « Il pourrait vous prévenir de la même façon, vous seul. », ajouter :

> Ce serait un troisième message, après celui de 18h et celui d'une arrivée. Il ne s'adresserait qu'à vous.

Dans « Décisions antérieures touchées », ajouter :

> - question 2, « message » : le message unique de 18h (§2) et sa seule exception, le message d'arrivée (D-006 point 4) ; la liste fermée des textes (P-05, D-014), qui gagne un texte. Même lecture que D-078 point 2 pour le message de fuite. L'alerte ne va qu'au porteur : aucun joueur ne reçoit un message de plus.
> - question 2, « Réglages » : D-014 et D-112 (une ligne de plus dans une page déjà à la limite, D-119 points 3 b et 3 f).

Aux renvois, ajouter : `D-006 point 4 ; D-078 point 2 ; D-117 point 5`.

### 2. Question 2, option recommandée : « ce qu'on perd » dit moins que le code

- **Le livrable** : « si tout le jeu est en panne, ce message ne part pas non plus ».
- **Le code** : la cause d'échec prévue est la base qui ne répond pas (`jeu/src/serveur/planificateur.ts`, l. 64). Or l'envoi d'un message lit l'abonnement en base (`jeu/src/serveur/routes/cercles.ts`, l. 610 à 613). Le cas où l'alerte se tait est donc le cas ordinaire, pas la panne totale. La partie « Hors message » le dit ; l'option ne le dit pas.

Texte de l'option, dans le JSON et en clair :

> Gratuit, et le jeu sait déjà écrire à une seule personne. Ce qu'on perd : si le nettoyage échoue parce que la base de données ne répond pas, ce message risque de ne pas partir non plus ; et un réglage à poser vous-même chez l'hébergeur, sans doute.

### 3. Question 3 : « il attend l'outil » va plus loin que les sources

- **Le livrable** : « Il attend l'outil de restauration, pas encore construit » ; option 1 : « la répétition attend l'outil de toute façon ».
- **Les sources** :
  - D-120, « À présenter au porteur » (l. 2841), attache « quand l'outil existera » à la seule question « qui appeler », pas à la répétition.
  - Le mode d'emploi de la base (copie du lot 7, `(copie du lot 7) jeu/src/base/LISEZMOI.md`, l. 129 et 136) demande la mesure « avant de se fier à ces deux heures » et « avant d'écrire le pas-à-pas du porteur ».
- **Conclusion** : la répétition complète de Juridique attend l'outil. La mesure de la durée, non.

Dans le message :

> Ce geste se fait sur votre compte chez l'hébergeur. La répétition complète attend l'outil de restauration, pas encore construit. La seule mesure de la durée peut se faire avant.

Option 1 :

> Je lis les prix publiés, sans rien ouvrir ni payer, et vous décidez prix en main. Ce qu'on perd : rien.

Option 2 :

> On en reparle quand l'outil existe. Ce qu'on perd : un prix gênant se découvrirait tard, et la mesure de la durée attendrait aussi.

### 4. « Un cas grave » : la phrase sur l'avocat

- **Le livrable** : « Il faut d'abord l'avis d'un avocat ».
- **La source** : D-120 point 2 (l. 2890) : « jamais sans l'avis de Juridique, et si possible de l'avocat ». D-119 (l. 2805) note que seul Juridique écrit « le porteur et l'avocat ».
- **Pourquoi cela compte** : un avocat est une dépense, présentée avec son devis (D-044 point 4, D-063). La phrase l'annonce comme acquise.

Texte :

> Il faut d'abord l'avis de notre spécialiste du droit, et si possible celui d'un avocat. Il faut aussi savoir ce que l'hébergeur propose dans ce cas.

Les trois autres phrases sont fidèles : D-119 point 1 a ; LISEZMOI, l. 131 à 133, citation exacte ; les deux avis de Juridique (« non traité, et grave »).

Une retouche de mot : « des proches qui avaient tout effacé » devient « des joueurs qui avaient tout effacé ». Ce ne sont pas forcément les proches du porteur.

### 5. La question 3 est-elle une question ? (à l'arbitrage de l'orchestrateur)

- Lire un prix publié ne touche aucune réserve de D-102 point 3. D-102 point 1 dit que l'équipe tranche alors seule.
- Le message de ce matin l'a déjà promis : « Si l'un des deux coûte, je vous dirai le prix avant. »
- D-120 demande de présenter la répétition « prix dit d'abord ». Ici, elle est présentée sans prix.

Je recommande de retirer la question 3 du QCM et de garder le paragraphe comme information. Dans ce cas, la correction 3 ne garde que sa phrase du message. Textes :

- Titre : `Deux questions sur les pannes`
- Ouverture : `Ce matin, je vous ai annoncé une question. Il y en a deux, toutes deux sur les pannes. Aucune n'est urgente, et rien n'est à faire aujourd'hui.`
- Fin du paragraphe « Une répétition » : `Je ne connais pas son prix. Il faut peut-être une base de plus, payante. Personne ne l'a vérifié. Je le cherche, sans rien ouvrir ni payer. Je reviendrai vers vous avec le prix, et avec la question.`
- JSON et version en clair : retirer la troisième question.

Si l'orchestrateur garde les trois questions, ce n'est pas une incompatibilité : la correction 3 suffit.

### 6. Question 1 : la cause se lit à l'envers, et le statut de la règle

- **Le livrable** : « on ne remet jamais en ligne l'ancienne version du jeu. Le message de 18h pourrait partir avec une ou deux minutes de retard. » On peut lire que la règle cause le retard.
- **La source** : D-119 point 2 a : c'est le démarrage qui retarde. La règle est « décidée par délégation, renversable » ; le message de ce matin disait « J'ai retenu une règle ».

Dans le message :

> La règle que j'ai retenue : entre 17h30 et 18h30, on ne remet jamais en ligne l'ancienne version du jeu. Sinon, le message de 18h pourrait partir avec une ou deux minutes de retard.

Dans la question, JSON et en clair :

> Entre 17h30 et 18h30, on ne remet jamais en ligne l'ancienne version du jeu : sinon, le message de 18h pourrait partir en retard. Faut-il une exception en cas de fuite de données ? Une fuite se traite déjà en coupant le jeu, à toute heure. Or, aujourd'hui, l'ancienne version ignore la coupure.

Le reste de la question 1 est fidèle : D-078 point 1, D-101, D-102 point 2, D-119 points 2 a et 2 b, la ligne 2803. Les deux « ce qu'on perd » disent ce que chaque option change. « Pas d'exception » ne modifie rien : elle fait de D-119 point 2 a, et du durcissement de D-117 point 5, une décision du porteur. À écrire ainsi dans « Ce qui change selon la réponse ».

### 7. Question 2, option « Rien » : le mot de Juridique

- **Le livrable** : « demande une alerte avant la sortie ».
- **La source** : `duree-score-verrou-soir-juridique.md`, l. 141 : « à traiter avant lancement, non bloquant pour l'envoi à Apple ». Au journal, « la sortie » désigne la sortie sur l'App Store (D-075).

Texte :

> Aucun travail. Ce qu'on perd : une panne du nettoyage passe inaperçue, et notre spécialiste du droit demande une alerte avant le lancement.

### 8. « Un journal que personne ne lit » : hors sources

- **La source** : « écrit une ligne au journal du serveur […] Rien ne prévient le porteur » (D-119, l. 2815 ; `lot7-serveur-tour8-construit.md`, l. 150). Rien ne dit que personne ne le lit : c'est le porteur qui regarde en cas d'incident (D-048).

Texte :

> S'il échoue, il réessaie tous les quarts d'heure, jusqu'à 17h30. Chaque échec est noté dans le journal du serveur. Rien ne vous prévient.

### 9. « Hors message » : trois références de code à corriger

- **`jeu/src/serveur/routes/cercles.ts`, « l. 160 et 631 »** : la ligne 631 est vide de code. L'envoi est aux lignes 599 à 603, la voie d'Apple aux lignes 605 à 630, la voie des navigateurs aux lignes 632 à 662. Écrire : `l. 159 à 161 et 599 à 662`.
- **« Que le message d'arrivée parte aussi vers Chrome : je n'ai lu que la voie d'Apple »** : c'est établi dans la copie principale. `envoyerParLeWeb` (l. 636 à 662) l'envoie à chaque navigateur abonné, si le réglage de la voie web est allumé. À retirer des points non établis.
- **`jeu/src/base/menage.ts`, « l. 159 à 170 »** : ces lignes sont celles de la copie du lot 7. Dans la copie principale, le même code est aux lignes 122 à 134. Dire laquelle.

À ajouter au risque de l'option « message » : le message d'arrivée ne part pas si le joueur a coupé le message de 18h (`cercles.ts`, l. 612 et 643). L'alerte demanderait donc un chemin à part. Un réglage de la même famille existe déjà, `COMPTE_PORTEUR` (`jeu/src/serveur/config.ts`, l. 27 et 265 à 271), mais il porte un pseudo et ne sert qu'à l'étape 1.

## Ce qui est vérifié et fidèle

- **Le ménage** : il passe à partir de 4h, réessaie au bout de 15 minutes, s'arrête à 17h30, et écrit l'échec au journal (`planificateur.ts`, l. 59 à 65 et 348 à 365). Les joueurs provisoires partent à 7 jours (`menage.ts`).
- **La table `tache_du_jour`** : une ligne par jour réussi, gardée 7 jours.
- **Les messages** : six textes pour 18h, deux pour l'arrivée.
- **L'e-mail** : `email.ts` est éteint et ne garde aucune adresse. Le domaine coûte « environ 6 à 10 € par an » (D-110 point 3). Le prix de Scaleway n'est pas lu à la source (`mots-jeu-entier-verificateur.md`, l. 141).
- **Les modules** : `coupure.ts` et `restauration.ts` n'existent que dans la copie du lot 7. « jours bientot epuises » est bien dans `planificateur.ts` (l. 37 et 372).
- **Juridique** : la répétition (partie 6, précaution 5, « C'est une dépense »), « Dit franchement », l'alerte (question 4).
- **La revue du septième tour de l'intégration 1** : l. 94 à 104 et remarque 5 (l. 157), conformes à ce que l'auteur en dit.
- **D-121 à D-124** : rien ne les touche. D-048 et D-063 sont tenus : aucun geste sur les comptes n'est fait, le prix vient avant.
- **Les statuts** : l'exception de la fuite est bien dite « portée par aucune entrée » ; « restaurer sans les journaux » est bien dit « non décidé ».
- **Le vocabulaire** : rien qui glisse, hors « proches » (correction 4).

## Ce que je n'ai pas pu vérifier

- **La note de mise en ligne à `1f64526`** : dix-huit copies de travail portent ce fichier, et je ne peux pas savoir laquelle est la branche `integration-1-porte-web`. Je n'ai lu la règle 1 que par les deux rapports du septième tour.
- **« Y revenir rouvrirait le jeu qu'on vient de couper »** : fidèle à D-119 point 2 b. Mais la revue dit aussi que le lien de coupure « n'existe pas encore à cette mise en ligne ». Couper se fait alors par la mise à zéro du serveur. Je n'ai pas établi qu'un retour en arrière rouvre un jeu coupé de cette façon. Au Vérificateur de juger si « aujourd'hui » suffit.
- **D-117 point 5** : sa ligne est trop longue pour mes outils. Je m'appuie sur ce que D-119 en dit (« durci »).
- **P-05, E1 et le §2** : cités d'après le journal et `contrat.ts`. Je n'ai relu ni `docs/projet.md`, ni `docs/vision.md`, ni `docs/produit.md`. Du journal, je n'ai lu que les entrées nommées par le brief et par « Hors message ».
- **L'abonnement du porteur** : je ne sais pas si son compte en a un, ni si un texte nouveau exige quelque chose de l'application iPhone. L'auteur le dit aussi.
- **Chez l'hébergeur** : ni les prix, ni l'existence d'une base d'essai dans la formule actuelle. Rien n'a été cherché sur internet.
- **Les tailles de travail de la question 2** : ce sont les estimations de l'auteur. Back-end ne les a pas chiffrées.

## Fichiers utiles

- `docs/decisions.md`
- `docs/etape-6/message-d119-d120-apres-coup.md`
- `jeu/src/serveur/routes/cercles.ts`
- `jeu/src/serveur/planificateur.ts`
- `jeu/src/serveur/config.ts`
- `jeu/src/contrat.ts`
- `jeu/src/base/menage.ts`
- `(copie du lot 7) jeu/src/base/LISEZMOI.md`
- `docs/etape-6/rapports/restauration-choix-miroir-juridique.md`
- `docs/etape-6/rapports/duree-score-verrou-soir-juridique.md`
- `docs/etape-6/rapports/integration1-tour7-revue-code.md`
- `docs/etape-6/rapports/integration1-tour7-construit.md`
- `docs/etape-6/rapports/lot7-serveur-tour8-construit.md`
