# Le chemin vers l'App Store avec le jeu complet

*25 décembre 2026, au soir. Écrit par un agent de l'équipe, à la demande de l'orchestrateur. Remplace la version du 23 décembre, qui visait un envoi le samedi 26 avec l'ancienne version de l'application. À relire par Cohérence et par le Vérificateur avant de partir au porteur. Les renvois sont à la fin.*

*État de départ, vérifié le 25 décembre au soir. Le jeu complet tourne dans Chrome depuis 18h33. `mise-en-ligne` et `main` portent le même dossier `jeu/`. La dernière fabrication de l'application est la 24, du 23 décembre, dans TestFlight. La prochaine exécution d'`app-testflight.yml` portera le numéro 25. Personne d'autre que le porteur n'a l'application, et aucune version n'est chez Apple.*

---

## 0. En bref

1. Le jeu complet est dans Chrome depuis le 25 décembre. L'iPhone suit avec une nouvelle version de l'application, sans doute la 25.
2. C'est cette version qui part chez Apple, et aucune autre. Vous la jouez d'abord un soir : votre réponse avant 18h, puis la révélation.
3. La cible : la version dans TestFlight le dimanche 27 avant 17h30, puis l'envoi à Apple le lundi 28 au soir.
4. Le plus probable : l'envoi le mardi 29 ou le mercredi 30, si un pas doit être repris.
5. La sortie sur l'App Store tombe au plus tôt le mercredi 30 décembre, plus probablement entre le 31 décembre et le lundi 4 janvier. Ce n'est pas un engagement.
6. Le point le plus dur est le stock de textes. Pour un envoi le 28, il en manque un ou deux, et aucun vote nouveau n'arrive avant le 5 janvier.
7. Tout ce qui touche Scalingo se fait avant l'envoi, car rien n'y change pendant la relecture d'Apple.
8. Avant l'envoi, vous posez donc deux réglages, l'alerte du nettoyage et la version minimale, avec un seul redémarrage.
9. Deux questions de fond vous reviendront : la connexion par e-mail, avec l'achat du domaine, et le lien de coupure, avec son coût.
10. Un défaut trouvé dans le code doit être réglé avant l'envoi : un relecteur d'Apple qui quitte le cercle de démonstration n'est jamais effacé.

---

## 1. Le chemin, date par date

Les durées de l'équipe sont des estimations, pas des mesures. « Porteur » désigne vos gestes ; ils sont repris dans l'ordre en partie 6.

### Samedi 26 décembre : finir et relire

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| Les finitions d'écran de la nouvelle version, dont la feuille « Qui, durée, droits » sur les petits écrans : le filet sous la rangée de « Fermer », le fondu en bas, le voile en mode sombre | Front-end, UX, Direction artistique | rien | une demi-journée à une journée |
| Leur relecture : le code sur le modèle de relecture, puis Cohérence et le Vérificateur sur les textes changés | Équipe | les finitions | 2 à 4 h |
| Le relecteur qui quitte le cercle de démonstration (partie 3.3) : réparer dans cette version, ou changer les notes | Back-end, puis Juridique | rien | 2 à 4 h si l'on répare, tests compris |
| L'outil des captures, adapté au jeu complet, puis essayé à blanc | Front-end | les finitions | 2 h |
| Les notes pour Apple et les textes de la fiche, corrigés (parties 3.4 et 3.6), puis relus | Juridique, UX, Cohérence, Vérificateur | rien | 2 h |
| Le guide de l'alerte du nettoyage, relu par le Vérificateur ; le guide de la version minimale, écrit et relu | Back-end, UX, relectures | rien | 1 h 30 |
| Le recomptage des textes devant le jeu, et la recherche de ceux qui manquent (partie 2) | Contenu | rien | toute la journée, sans garantie |
| La question de la connexion par e-mail, avec le prix du domaine lu à la source ; la question du lien de coupure, avec son coût | Orchestrateur, puis porteur | les prix | 5 min pour vous |
| Porteur, si ce n'est pas déjà fait : le lien du relecteur d'Apple, jamais de 17h30 à 18h30 | Porteur | rien | 15 min |

Rien d'autre n'est demandé au porteur ce jour-là. Il joue comme d'habitude.

### Dimanche 27 décembre : la version dans TestFlight, puis votre soir de jeu

**Tout ce qui touche le serveur se finit avant 17h30.** Ensuite vient la fenêtre du dimanche soir (partie 4).

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| La version finale sur `main` : les finitions, la réparation du relecteur si elle est retenue, les textes ajoutés, et les deux numéros de fabrication écrits à la valeur 25 | Équipe | les relectures du samedi | 1 h |
| L'annonce de la version : ce qui change sur votre iPhone | Orchestrateur, puis porteur | la version relue | 10 min pour vous |
| La mise en ligne du serveur : `mise-en-ligne` avance jusqu'à cette version ; puis votre contrôle de l'onglet Logs | Équipe, puis porteur | l'annonce ; votre accord vaut « allez-y », sauf si vous écrivez « attends » | 5 min, puis le redémarrage ; **visée avant 15h** |
| La fabrication de la version 25, depuis `mise-en-ligne`, puis son traitement chez Apple | Équipe, puis Apple | la mise en ligne | 15 à 20 min, puis 10 à 30 min |
| Installer la version 25 depuis TestFlight, et lire son numéro, `1.0 (25)` | Porteur | le message de l'équipe | 3 min |
| Jouer : répondre au texte du jour avant 18h, puis la révélation de 18h. Ce soir, c'est celle du dimanche, avec les titres et la phrase de la semaine. Regarder aussi Le Cercle, en touchant le visage d'un proche, et Moi › Réglages | Porteur | la version 25 installée | 15 min |
| Vos lignes du soir, sans aucune capture d'une réponse | Porteur | 18h | 2 min |

Si la version n'est pas dans TestFlight le dimanche vers 17h, votre soir de jeu passe au lundi. L'envoi recule alors d'un jour (mardi 29).

### Lundi 28 décembre : les réglages, la vidéo, puis l'envoi (la cible)

| Étape | Qui | Ce qu'elle attend | Durée |
|---|---|---|---|
| Le matin : lire sur votre iPhone l'instant de création de votre compte, puis poser chez Scalingo les deux réglages, l'alerte du nettoyage et la version minimale à 25, puis un seul redémarrage, puis le contrôle des Logs | Porteur, guidé | la version 25 installée sur votre iPhone ; les deux guides relus | 25 min ; jamais de 17h30 à 18h30 |
| Le lien de coupure, si vous l'avez choisi | Porteur, guidé | votre réponse à sa question | 10 min |
| Le lien du relecteur, s'il n'est pas déjà fait | Porteur | rien | 15 min |
| Les quatre captures, refaites sur la version 25 avec de vrais textes déjà révélés, puis rangées dans le dépôt ; vous les récupérez sur votre PC | Équipe, puis porteur | la version 25 ; les mots donnés par Contenu, vus par Juridique | 1 h pour l'équipe, 10 min pour vous |
| La vérification de l'équipe : le serveur répond, le fichier qui ouvre l'application par un lien est servi, et les textes tiennent au moins jusqu'au 18 janvier | Équipe | les textes ajoutés, en ligne | 30 min |
| Avant 17h : répondre dans votre compte, vous déconnecter, puis filmer le parcours du relecteur avec un compte de passage, créé avec Google | Porteur | le lien du relecteur ; la version 25 | 30 min |
| Après 18h : filmer la révélation ; effacer le compte de passage, après avoir lu les deux lignes de contrôle ; l'iPad, si vous en avez un ; revenir dans votre compte avec Apple ; mettre les vidéos sur votre PC | Porteur | 18h | 40 min |
| Après 18h30 : l'essai de l'alerte du nettoyage | Porteur | votre accord écrit sur son coût, moins d'un centime | 5 min |
| Le soir : la page de la version, avec les notes et la fiche corrigées ; puis votre « allez-y » ; puis l'envoi | Porteur | le message « tout est prêt pour l'envoi » | 40 min |

Cette journée vous demande environ trois heures. Pour l'alléger, les deux réglages peuvent se poser dès le dimanche, après 18h30, une fois la version 25 installée sur votre iPhone. L'essai de l'alerte suit alors le même soir. Seule réserve : le guide de l'alerte dit de lire la valeur un matin ; l'équipe vérifie que le soir convient aussi.

### Mardi 29 et mercredi 30 décembre : le repli

Chaque pas manqué recule l'envoi d'un jour, et demande un texte de plus (partie 2). Les retards les plus probables :
- les finitions ou leurs relectures ne sont pas finies le samedi ;
- GitHub n'a pas de Mac libre pour la fabrication, ou Apple traite la version lentement ;
- votre soir de jeu montre un défaut qu'il faut réparer, ce qui demande une nouvelle version, donc un nouveau soir de jeu ;
- les textes manquants ne sont pas trouvés.

Un défaut vu le dimanche soir se répare le lundi matin. Sa réparation n'est pas visée par la fenêtre du dimanche, puisque les deux numéros sont déjà en ligne (partie 4). Vous jouez alors la version réparée le lundi soir, et l'envoi part le mardi 29.

### Pendant la relecture d'Apple (un à trois jours, sans garantie)

- **Porteur** : aucun réglage et aucun redémarrage chez Scalingo. Vous jouez comme d'habitude. Seule une fuite de données se traite à toute heure.
- **Équipe** : préparer une réponse à Apple au cas où, les gestes du jour de la sortie, et les textes suivants. Ces textes n'entrent en ligne qu'après la réponse d'Apple.
- **Votre père, dans Chrome** : il joue. Un défaut vu chez lui ne se répare qu'après la réponse d'Apple, sauf une fuite.

### La sortie : un matin de semaine, dès l'accord d'Apple

Au plus tôt le mercredi 30 décembre. Le vendredi 1er janvier est férié, mais c'est un jour de semaine.

| Étape | Qui | Durée |
|---|---|---|
| Publier, quand l'équipe vous écrit « vous pouvez publier » | Porteur | 2 min |
| Poser l'adresse de l'App Store chez Scalingo, avant 15h et jamais un dimanche. La page d'invitation montre alors « Installer Elenchos » | Porteur | 10 min |
| Effacer les comptes des relecteurs, par la commande déjà acceptée. Si le défaut de la partie 3.3 n'est pas réparé, un relecteur parti du cercle de démonstration reste : l'équipe vous dit quoi faire | Porteur | 5 min |
| Inviter chaque proche sur iPhone : il installe Elenchos depuis l'App Store, puis touche son invitation | Porteur, puis chaque proche | 2 min par proche |
| Remettre la règle des heures dans les deux outils de fabrication ; brancher le test de 18h une fois ses tests réparés | Équipe | 30 min |

**Dès la sortie, les règles de mise en ligne reviennent.** Rien chez Scalingo de 15h à 19h ni le dimanche, et votre feu vert écrit la veille. **Une règle de Juridique devient bloquante** : une mise en ligne qui rend faux un texte embarqué dans l'application exige, le jour même, la nouvelle version de l'application.

### Après la sortie : les échéances

| Quand | Quoi | Pourquoi |
|---|---|---|
| à recalculer par Contenu, vers le 2 janvier | Le lot allongé, en ligne, avec votre feu vert la veille. Chaque texte ajouté pour l'envoi repousse cette date d'un jour | Après la sortie, il faut 14 jours de textes devant le jeu. Le 2 janvier est un samedi, et le 3 un dimanche, jour sans mise en ligne |
| le 3 janvier au plus tard | Si le texte de la case à pourvoir n'est pas trouvé, la question vous est posée, sans dire de quelle tension il s'agit | les règles du lot |
| avant le 9 janvier | Relire le sort des lois des jours 21 et 23 (le 11 et le 13 janvier) | une loi peut avoir changé de sort depuis son vote |
| 13 janvier | La question de l'hébergement : environ 26 € par mois, à partir du 20 janvier environ | la fin de l'essai gratuit de Scalingo |
| après l'accord d'Apple | Toute nouvelle fabrication porte le numéro de version 1.0.1 | de mémoire, Apple refuse une version déjà acceptée |

---

## 2. Les textes devant le jeu : combien il en manque

**La règle.** Le jour de l'envoi, il faut au moins 21 jours de textes devant le jeu. Ensuite, il en faut 14. Ces 21 jours, ce sont les 14 de la sortie plus une semaine pour la relecture d'Apple : pendant la relecture, aucun texte ne peut entrer en ligne.

**Le compte.** Le premier jour du jeu est le 22 décembre. Deux comptes existent, et Contenu doit trancher entre eux en recomptant :
- d'après le relevé des échéances, le lot couvre jusqu'au 16 janvier ;
- d'après l'arbitrage du 23 décembre, deux textes ont avancé d'un rang, et le lot couvrirait jusqu'au 17 janvier.

| Envoi le | Les textes doivent tenir jusqu'au | Manquent, lot au 16 janvier | Manquent, lot au 17 janvier |
|---|---|---|---|
| dimanche 27 | 17 janvier | 1 | 0 |
| **lundi 28** | 18 janvier | **2** | **1** |
| mardi 29 | 19 janvier | 3 | 2 |
| mercredi 30 | 20 janvier | 4 | 3 |

**Pourquoi c'est le point le plus dur.** Le premier jour qui manque, le 18 janvier, est la case à pourvoir. Le 23 décembre, Contenu n'avait trouvé aucun texte propre pour elle, après plus de cent votes lus. L'Assemblée ne siège pas avant le 5 janvier : aucun vote nouveau n'aidera avant l'envoi.

**Ce que demande un texte ajouté.** Il doit entrer dans le lot et être en ligne avant l'envoi. Le mieux est qu'il parte avec la version du dimanche. Sinon, c'est une mise en ligne de plus avant l'envoi.

**Si les textes ne sont pas trouvés.** La règle des 21 jours est une règle que l'équipe s'est donnée. La baisser d'un jour ou deux pour cet envoi garde les 14 jours de la sortie si Apple répond en moins de cinq jours. Ce choix revient à l'orchestrateur, et au porteur si l'équipe hésite (partie 8, question 3).

---

## 3. Ce que change la nouvelle version

### 3.1 Quelle version part chez Apple

- **La version 25, et aucune autre.** C'est la règle du guide : « la version que vous avez jouée, et aucune autre ». Vous la jouez au moins un soir avant l'envoi, avec votre réponse avant 18h et la révélation. Les deux révélations demandées autrefois sont faites, le 24 et le 25, sur l'ancienne version.
- **Le serveur part avant l'application, du même commit de `mise-en-ligne`.** Les deux numéros de fabrication sont dans le code du serveur. Ils disent à partir de quelle fabrication l'application reçoit deux écrans nouveaux : le défi arrêté (« Ce lien ne marche plus ») et la phrase de la semaine sans curseur. Ils s'écrivent dans la version même que la fabrication fabrique, jamais avant : à 25, le prochain numéro d'`app-testflight.yml`.
- **Une précaution.** Aucune exécution d'`app-testflight.yml` d'ici là, sauf celle de la nouvelle version. Une exécution lancée par erreur prendrait le numéro 25 avec l'ancien code. Si cela arrive, les deux numéros s'écrivent au numéro suivant. Un numéro trop grand ne fait que retarder ces deux écrans d'une fabrication.
- **Le numéro peut être plus grand que 25** si une exécution échoue avant de réussir. Ce n'est pas grave : les numéros écrits à 25 restent justes. Vous lisez le vrai numéro dans TestFlight.
- **La version minimale se relève à 25**, dès que la version 25 est dans TestFlight et installée sur votre iPhone : c'est une condition de Juridique. C'est un réglage chez Scalingo, donc avant l'envoi. Chrome n'en est pas touché : sa page prend d'elle-même le numéro minimal (lu dans le code). Une page de Chrome restée ouverte pendant le redémarrage porte l'ancien numéro : Back-end vérifie ce qu'elle affiche.

### 3.2 La règle d'Apple sur la suppression du compte : réglée dans le code

Apple demande qu'on trouve sans peine où supprimer son compte. Le défaut : un joueur sans cercle n'avait plus accès à « Tout effacer ».

- **La nouvelle version le règle, d'après le code de `main`.** L'écran « Nomme ton cercle » porte une ligne « Réglages » en bas. Elle ouvre « Tout effacer », « Emporter mes données », « Me déconnecter », « Qui, durée, droits » et « Signaler un problème ». La même ligne est sur l'écran qui suit le refus de la carte d'accord.
- **Reste avant l'envoi, d'après Juridique** : les deux phrases des notes qui le disent au relecteur (partie 3.4, étapes 6 et 7), et un essai du parcours du relecteur sur un vrai appareil.
- **Cet essai ne peut pas se faire sur le simulateur de GitHub**, qui tourne contre un faux serveur sans données. **Proposition, non appliquée au guide** : le faire sur votre iPhone, le soir de la vidéo, avec le compte de passage. Après la révélation filmée, vous lisez les deux lignes de contrôle. Puis Moi › Réglages › Quitter, Cercle de démonstration. Puis, sur « Nomme ton cercle », Réglages › Tout effacer. C'est trois minutes de plus. Cela essaie le vrai chemin, et efface le compte de passage par la même occasion. Le retrait chez Apple, lui, n'est pas essayé : le compte de passage est un compte Google. À trancher par UX et Juridique.

### 3.3 Un défaut trouvé dans le code : le relecteur qui quitte

*Lecture du code, jamais jouée. À confirmer par Back-end.*

- **Ce qui se passe.** Les nouvelles notes invitent le relecteur à essayer « Quitter ». S'il quitte le cercle de démonstration, sa place disparaît. Le cercle de démonstration, sans vraie personne, est alors rangé par la base, avec ses membres inventés. Mais le compte du relecteur reste, avec ses réponses d'entrée.
- **Pourquoi il n'est jamais effacé.** L'effacement des relecteurs ne les retrouve que par leur place dans un cercle de démonstration, ou par leur invitation dans un tel cercle. Après le départ, il n'y a plus ni l'une ni l'autre. Ni la commande du jour de la sortie, ni le nettoyage des 30 jours ne le trouvent.
- **Ce qui devient faux.** La phrase des notes « Review accounts and their demo circles are also erased automatically within 30 days ». Et la promesse de l'équipe d'effacer les relecteurs.
- **Ce qui reste vrai.** Le relecteur peut tout effacer lui-même, depuis « Nomme ton cercle ». Aucune donnée d'un vrai joueur n'est en cause.
- **Les pistes, pour Back-end et Juridique.** Réparer le serveur dans la version du dimanche, par exemple avec une marque durable du compte de relecteur, que l'effacement lit. Ou bien changer les notes : ne plus inviter à quitter, et ne plus promettre l'effacement dans ce cas. La réparation est recommandée ici : Apple peut essayer « Quitter » sans y être invité. Une marque nouvelle demande un changement de la base, donc d'être dans la version du dimanche.

### 3.4 Les notes pour Apple

Les notes actuelles (guide 4.5 i) décrivent l'ancienne version. Elles ne sont pas fausses mot pour mot, mais elles manquent trois choses :
- le portrait, que chaque membre d'un cercle voit désormais chez les autres ;
- les étapes « Quitter » et « Tout effacer » sans cercle, avec les deux phrases de Juridique, sans lesquelles un refus est probable ;
- la phrase sur l'effacement automatique, qui dépend de la partie 3.3.

**Le texte complet préparé pour le jeu entier ne tient pas dans le champ.** Une fois le lien et l'adresse posés, il fait environ 4 700 octets, et Apple en accepte 4 000. Une version resserrée, qui garde les deux phrases de Juridique mot pour mot, fait environ 3 900 octets. Elle est donnée dans le rapport de ce travail, pour Juridique et Cohérence. Rien n'est appliqué au guide : ce sont des mots publiés au nom du porteur.

### 3.5 La page de confidentialité et « Qui, durée, droits »

- **La page publique est déjà juste.** Le serveur la fabrique à partir des mots de `main` : depuis le 25 décembre, elle dit que ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté.
- **La copie embarquée dans l'application 24 dit le contraire** sur le portrait. La version 25 la corrige. Après elle, l'application et la page disent la même chose.
- **La boîte de contact** : la page promet « un an au plus ». Le geste annuel peut garder un message près de deux ans. Juridique tranche avant l'envoi : un geste plus fréquent, ou une promesse reformulée.
- **La fiche « Confidentialité de l'app »** ne change pas sans l'e-mail : cinq types de données. Avec l'e-mail, elle en gagne un sixième, l'adresse e-mail, liée à l'identité, pour le seul fonctionnement de l'app.

### 3.6 La fiche

- **La description** ne parle pas du portrait. Taire une fonction n'est pas inexact. Mais le portrait est vu par le cercle, et Apple relit de près les données sensibles. Une ligne est proposée à Juridique, dans le rapport.
- **Le Fidèle.** La description dit « qui a répondu chaque jour ». Le jeu dit « a répondu à chaque texte cette semaine ». L'écart est mince, mais une semaine peut avoir un jour sans texte. Une correction est proposée dans le rapport.
- **Les notes internes** de la fiche disent que le portrait, les tempéraments et les badges rares arrivent par des mises à jour. C'est faux depuis le choix du jeu entier.
- **Les captures** se refont sur la version 25 : Répondre se fait maintenant en trois écrans, et l'outil doit connaître les nouvelles routes. Montrer le portrait ou Le Cercle en vitrine est un choix de la Direction artistique et de Juridique, pas fait ici.
- **« Nouveautés »** : rien pour une première version.

### 3.7 Le guide pas-à-pas

Les retouches qui ne dépendaient d'aucune décision sont faites le 25 décembre au soir (en-tête du guide). Les autres sont listées dans le rapport de ce travail, avec leur raison : la page « Confidentialité de l'app », la description, les notes, la vérification sans cercle de 3.2.

---

## 4. La fenêtre du dimanche soir : elle touche ce plan

- **La règle.** Une version qui change le calcul du portrait, un seuil ou une constante, ne part pas du dimanche 18h au lundi 18h. L'équipe l'a étendue à la première version qui a montré la phrase de la semaine, celle de Chrome, déjà en ligne.
- **La version 25 ne change aucun seuil ni aucune constante du portrait.** Mais l'un des deux numéros fait voir à l'application, pour la première fois, la phrase de la semaine sans curseur. C'est proche du cas pour lequel la règle a été étendue.
- **La conduite proposée : prudence.** L'équipe ne met pas cette version en ligne du dimanche 27 à 18h au lundi 28 à 18h. D'où la cible : tout avant 17h30 le dimanche.
- **Ce que cela coûte.** Rien si la version est en ligne le dimanche avant 17h30. Sinon, elle attend le lundi après 18h30. Vous la jouez le mardi, et l'envoi part au plus tôt le mercredi 30.
- **L'autre lecture.** L'équipe peut juger que la règle ne vise pas cette version, puisqu'aucune annonce de curseur n'en dépend. Elle doit alors le dire, et vous pouvez la lever. Le gain est d'un jour : la version part le lundi matin, vous la jouez le lundi soir, et l'envoi part le mardi 29.
- **Ne sont pas visés** : les deux réglages du lundi, qui ne changent aucun code ; la fabrication elle-même, qui ne touche pas le serveur ; une réparation qui suit la version 25, puisque les deux numéros seront déjà en ligne. Tous suivent seulement la règle de 17h30 à 18h30.

---

## 5. Ce que l'équipe prépare, sans attendre le porteur

| # | Quoi | Qui | Pour quand |
|---|---|---|---|
| 1 | Les finitions d'écran et leurs relectures | Front-end, UX, Direction artistique, relectures | samedi 26 |
| 2 | Le relecteur qui quitte : la décision, puis la réparation ou les notes changées (3.3) | Back-end, Juridique | samedi 26 |
| 3 | Les deux numéros de fabrication, écrits à 25 dans la version finale ; aucune autre exécution d'`app-testflight.yml` avant (3.1) | Front-end, Back-end | dimanche 27, le matin |
| 4 | L'annonce de la version 25 au porteur, en mots courants | Orchestrateur, UX, relectures | dimanche 27, le matin |
| 5 | Les notes pour Apple, resserrées sous 4 000 octets, avec les deux phrases de Juridique (3.4) | Juridique, UX, Cohérence, Vérificateur | samedi 26 |
| 6 | La description et les notes internes de la fiche (3.6) | Juridique, UX | samedi 26 |
| 7 | La boîte de contact : la décision (3.5) | Juridique | avant l'envoi |
| 8 | Le guide de l'alerte, relu par le Vérificateur ; le guide de la version minimale, écrit | Back-end, UX, Vérificateur | samedi 26 |
| 9 | La page de Chrome restée ouverte quand la version minimale monte : ce qu'elle affiche (3.1) | Back-end | samedi 26 |
| 10 | La question du lien de coupure, avec son coût | Orchestrateur | samedi 26 |
| 11 | La question de l'e-mail, avec le prix du domaine lu à la source, et ce que l'e-mail ajoute au chemin (partie 7) | Back-end, orchestrateur | samedi 26 |
| 12 | Le recomptage des textes, et ceux qui manquent (partie 2) | Contenu | samedi 26, puis chaque jour |
| 13 | L'outil des captures adapté, essayé à blanc ; les vrais textes déjà révélés, vus par Juridique | Front-end, Contenu, Juridique | samedi 26 |
| 14 | Les captures refaites sur la version 25, et leur chemin jusqu'au PC du porteur | Front-end, UX | lundi 28, le matin |
| 15 | La vérification du jour de l'envoi, et le message « tout est prêt pour l'envoi » | Équipe | le jour de l'envoi |
| 16 | La version 1.0.1 prête à fabriquer ; un geste écrit d'avance pour retirer un ancien certificat | Front-end | avant l'accord d'Apple |
| 17 | La réponse au porteur sur « quand l'application sera-t-elle disponible », reprise de ce document | Orchestrateur | après les relectures de ce document |

---

## 6. Vos gestes, dans l'ordre (à remettre au porteur après relecture)

*Écrit pour être repris presque tel quel. Les durées sont les vôtres, sans l'attente d'Apple.*

| # | Quand | Ce que vous faites | Durée |
|---|---|---|---|
| 1 | Samedi 26, dès mon message | Répondre à deux questions : la connexion par e-mail, et le lien de coupure | 5 min |
| 2 | Samedi 26, si ce n'est pas déjà fait ; jamais de 17h30 à 18h30 | Fabriquer le lien du relecteur d'Apple, puis vous l'envoyer par e-mail. Ne le touchez pas sur votre iPhone | 15 min |
| 3 | Dimanche 27, le matin | Lire l'annonce de la nouvelle version. Sans « attends » de votre part, elle part | 5 min |
| 4 | Dimanche 27, après la mise en ligne | Le contrôle de l'onglet Logs, comme le 25 décembre | 5 min |
| 5 | Dimanche 27, dès mon message | Installer la nouvelle version depuis TestFlight, et m'écrire son numéro, `1.0 (25)` | 3 min |
| 6 | Dimanche 27, avant 18h, puis à 18h | Jouer avec la nouvelle version : répondre au texte du jour, puis la révélation. Regarder Le Cercle et Moi › Réglages. Puis vos lignes du soir | 15 min |
| 7 | Lundi 28, le matin | Poser les deux réglages chez Scalingo, avec un seul redémarrage (guidé) | 25 min |
| 8 | Lundi 28, le matin, si vous l'avez choisi | Fabriquer le lien de coupure (guidé) | 10 min |
| 9 | Lundi 28, le matin | Trois vérifications, puis récupérer les quatre images de la fiche | 10 min |
| 10 | Lundi 28, avant 17h | Répondre dans votre compte, vous déconnecter, puis filmer le parcours avec un compte de passage, créé avec Google | 30 min |
| 11 | Lundi 28, après 18h | Filmer la révélation ; effacer le compte de passage, après avoir lu les deux lignes de contrôle ; revenir dans votre compte avec Apple ; mettre les vidéos sur votre PC | 40 min |
| 12 | Lundi 28, après 18h30 | Essayer l'alerte du nettoyage, après votre accord écrit sur son coût | 5 min |
| 13 | Lundi 28, le soir | Remplir la page de la version, m'écrire « allez-y », puis envoyer à Apple | 40 min |
| 14 | Le jour où Apple dit oui, un matin de semaine | Publier, poser l'adresse de l'App Store chez Scalingo, effacer les comptes des relecteurs, puis inviter chaque proche sur iPhone | 20 min, puis 2 min par proche |

En tout, environ quatre heures, sur quatre jours. Si un pas recule, les gestes 7 à 13 reculent avec lui.

---

## 7. Ce que l'e-mail ajouterait au chemin

Vous avez demandé le jeu entier sur l'App Store, connexion par e-mail comprise. Elle est construite, mais éteinte. Pour l'allumer avant l'envoi, il faut :
- votre « oui » sur le prix du domaine, environ 6 à 10 € par an, prix à lire à la source ;
- l'achat du domaine, un compte chez le service d'envoi d'e-mails, et des lignes à poser dans les réglages du domaine : environ une heure de vos gestes, guidés ;
- l'interface de ce service vérifiée à la source par l'équipe, puis un vrai essai : 3 à 5 heures ;
- la fiche « Confidentialité de l'app » mise à jour, avec un sixième type de données, et les notes pour Apple aussi.

L'e-mail s'allume avant l'envoi, jamais pendant la relecture d'Apple. Il n'oblige pas à refaire l'application : la version 25 montre le bouton dès que le serveur l'allume. Mais il recule probablement l'envoi d'un ou deux jours, donc d'un ou deux textes.

L'autre voie : envoyer sans l'e-mail, puis l'ajouter juste après la sortie, par le seul serveur, avec une nouvelle relecture d'Apple pour la fiche. Cela change votre choix du jeu entier : la question vous revient (partie 8, question 1).

---

## 8. Les questions qui restent

1. **La connexion par e-mail : avant l'envoi, ou juste après la sortie ?** Elle vient de votre choix du jeu entier, qui la comprend, et de l'achat du domaine, qui vous revient avec son prix. À poser samedi 26 en QCM, avec le prix lu à la source.
2. **Le lien de coupure : le fabriquer avant l'envoi ?** Il vient de votre choix de ne pas essayer la coupure à la main. Il est construit et relu ; sa question vous revient avec son coût, moins d'un centime par commande. Il se fabrique avant l'envoi ou après la réponse d'Apple, jamais pendant.
3. **Si les textes manquent : baisser la marge de 21 jours pour cet envoi ?** C'est une règle de l'équipe. Elle se tranche par l'équipe, et ne vous revient que si l'équipe hésite.
4. **Le premier passage chez Apple avant la version complète** : cette question vous revenait. Elle est sans doute sans objet, puisque la version complète part en une fois. À fermer avec vous en une ligne.
5. **Le jour de votre soir de jeu** : le dimanche 27, ou le lundi 28 si la version arrive tard. Ce n'est pas une question à poser : l'équipe vous dit quand la version est prête.

---

## 9. Ce qui n'est pas atteignable vite, dit franchement

1. **L'App Store avant le mercredi 30 décembre : non.** Il faut la version 25, un soir de jeu, une journée pour la vidéo et l'envoi, puis au moins un jour de relecture, puis une publication un matin de semaine.
2. **L'envoi le lundi 28 : seulement si tout passe du premier coup**, et si les textes manquants sont trouvés ou la marge baissée.
3. **Une correction demandée par Apple** coûte deux à quatre jours : une nouvelle version, un nouveau soir de jeu, un nouvel envoi, et un texte de plus par jour.
4. **Le nombre de certificats est limité.** Chaque fabrication envoyée garde le sien. La limite peut être atteinte dans les premiers jours ; il faudra alors retirer un ancien certificat, par un geste séparé.
5. **Après l'accord d'Apple, une nouvelle fabrication doit porter 1.0.1** (de mémoire).
6. **« Tout effacer » face au vrai service d'Apple** n'est pas essayé avant l'envoi. Le relecteur sera le premier à le faire avec un compte Apple. Si le retrait chez Apple échoue, l'effacement est fait quand même.
7. **Chrome est déjà définitif pour votre père et vos proches sur Android.** Les proches sur iPhone entrent à la sortie, par l'App Store.

---

## Limites et doutes

1. **Je n'ai vu ni App Store Connect, ni Scalingo.** Les exécutions de GitHub sont lues par son interface, le 25 décembre au soir : la dernière réussie est la 24, du 23 décembre.
2. **Le compte des textes vient des documents**, pas du lot, qui est dans un dossier fermé. Contenu doit recompter.
3. **Je ne sais pas si le lien du relecteur est déjà fait.** Aucune trace ne le dit dans le dépôt.
4. **Le défaut du relecteur qui quitte est une lecture du code**, jamais jouée. Back-end doit le confirmer.
5. **Les délais d'Apple viennent de mémoire.** Apple n'annonce aucun délai pour les fêtes.
6. **Les durées de l'équipe sont des estimations.** Je ne connais pas l'état des finitions de l'autre équipe.
7. **La page de Chrome restée ouverte** quand la version minimale monte n'est pas vérifiée.
8. **Le texte des notes préparé pour le jeu entier** n'a été relu par personne ; sa version resserrée non plus.
9. **Votre disponibilité** les 27 et 28 décembre est une hypothèse.

---

## Renvois

*Pour l'équipe. Ce document ne modifie aucune décision. Il en applique, et il en signale.*

- **État de départ** : D-141 (le jeu complet dans Chrome, le porteur seul sur TestFlight, aucune version chez Apple, les réglages manquants `ALERTE_PORTEUR` et `LIEN_APP_STORE`) ; D-140 point 6 (les finitions avant la prochaine version de l'iPhone).
- **La version qui part** : guide 1.3 ; `jeu/DECISIONS-TECHNIQUES.md` 1.10 (les deux numéros, `PREMIERE_FABRICATION_DEFI_ARRETE` dans `jeu/src/serveur/routes/entree.ts`, `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR` dans `jeu/src/serveur/routes/revelation.ts`, condition de Juridique) ; `rapports/iphone-actuel-portrait-vu-juridique.md` (conditions 3 et 4 : la version minimale, puis la règle bloquante après la sortie) ; `jeu/src/serveur/config.ts` et `jeu/src/serveur/porte-web.ts` (la version minimale ; la page de Chrome).
- **Les accords** : D-102 points 2 et 3 (l'accord par défaut pour les mises en ligne et les fabrications ; l'envoi, la publication, les dépenses et les secrets restent au porteur) ; D-075 point 2 et sa suspension jusqu'à la sortie (CLAUDE.md) ; D-098 point 2 (le coût des commandes du lien du relecteur).
- **La fenêtre du dimanche** : D-126 point 5 e ; D-140 point 2 (extension à la première version qui montre la phrase de la semaine). La conduite de la partie 4 est une prudence de l'équipe, que le porteur peut lever.
- **Les textes** : `sortie/echeances.md` (21 jours, puis 14 ; dernier jour couvert : 16 janvier) ; D-097 points 2 et 3 (deux textes avancés, le jour 28 à pourvoir, aucun texte propre, votes nouveaux pas avant le 5 janvier) ; `sortie/textes-apres-jour-26.md`.
- **La suppression du compte** : D-117 point 4 d (les deux phrases de Juridique ; bloquant avant l'envoi ; l'essai du parcours du relecteur) ; `jeu/public/ecrans/cercles.js` (`dessinerNommer`, `ligneReglages`) ; `jeu/public/ecrans/entree.js` (écran du refus).
- **Le relecteur qui quitte** : `jeu/src/serveur/routes/quitter.ts` (`partir`) ; migration `0015-departs.sql` (le déclencheur avant départ) ; migration 0009 (`demonstration_ranger`) ; `jeu/src/serveur/demonstration.ts` (`effacerLesRelecteurs`, le module du matin) ; promesse P-19.
- **Les notes et la fiche** : `mots-jeu-entier.md` 11.1 et 11.2 (non relus) ; `sortie/juridique.md` partie 5 ; `sortie/etape3-relecture-apple.md`, texte C ; `sortie/fiche-app-store-textes.md` ; `sortie/fiche-app-store-technique.md` partie 5 ; `jeu/public/textes/revelation.js` (Le Fidèle).
- **L'e-mail** : D-110 points 1 et 3 ; `plan-jeu-entier-avant-sortie.md`, partie E ; `mots-jeu-entier.md` 11.1.
- **Le lien de coupure** : D-101 point 2 (la condition suspendue ne retient pas l'envoi) ; `sortie/lien-coupure.md`. Le numéro D-107 cité par la note du lien n'est pas inscrit au journal.
- **L'alerte du nettoyage** : `sortie/alerte-du-nettoyage.md` (relu par Cohérence, pas encore par le Vérificateur).
- **La sortie** : guide parties 6.1 à 6.3 ; D-076 point 2 (lancement discret) ; D-098 point 1 (les proches sur iPhone à la sortie).
- **Le premier passage chez Apple** : D-110 point 3 ; `plan-jeu-entier-avant-sortie.md`, partie G.
