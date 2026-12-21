# Elenchos : où on en est, ce qui reste, et quand

*21 décembre 2026. Récapitulatif pour le porteur. Relu par Cohérence (compatible avec réserves) et par le Vérificateur (OK avec corrections) ; leurs corrections sont appliquées.*

**En bref.** Le jeu est construit pour ses premiers jours, et il tourne sur un iPhone simulé (un iPhone imité par un ordinateur). Il n'est pas encore sur le vôtre. Vos amis pourront jouer entre mi-février et fin mars 2027, si Apple accepte. La version publique ne viendra pas avant l'été 2027. Votre prochain geste : retrouver le mot de passe de votre compte Apple, puis faire la part Apple (35 min).

## Le jeu, en trois lignes

Chaque jour, un vrai texte voté à l'Assemblée nationale, résumé en trois lignes, sans dire qui l'a proposé. Chacun dans le cercle donne son avis, puis devine ce qu'ont répondu ses proches. À 18h, tout le cercle découvre les réponses en même temps.

## D'où viennent les questions du jour

Vous demandiez quand « l'API » servira à faire apparaître les questions. Une API est une porte par laquelle deux programmes se parlent. Ici, il n'y en a pas : aucune connexion en direct avec l'Assemblée.
- **L'équipe prépare les textes à l'avance.** Elle télécharge les votes publics de l'Assemblée, qui sont gratuits. Elle choisit les textes et les résume. Puis d'autres agents, sur un modèle différent de celui qui a écrit, comparent chaque fiche à la source.
- **Les textes prêts sont rangés dans le jeu.** Chaque jour, le serveur en montre un, tout seul. Il n'y a rien à brancher et rien à payer. Aucun abonnement à une IA n'est à brancher non plus : les textes sont écrits par l'équipe, ici, dans nos conversations.
- **Pour le test, il en faut 69** : 3 pour l'entrée dans le jeu, 63 pour neuf semaines, 3 de réserve. 22 sont écrits, et leur vérification est en cours.
- **Le mot « API » que vous avez vu chez Apple** (étape 1.9 du guide) désigne autre chose. C'est la permission qui laisse les machines de GitHub envoyer l'application chez Apple sans vous. Elle n'a rien à voir avec les questions.

Pour la version publique, il faudra préparer des textes en continu. On s'en occupera après le test.

## Ce qui est fait

- **Les règles du jeu sont programmées.** 793 vérifications automatiques passent, toutes.
- **Le serveur garde les réponses, ouvre les comptes et prépare le message de 18h.** Cela marche sur les machines de l'équipe.
- **L'application iPhone se fabrique et s'ouvre.** L'essai d'aujourd'hui, sur un iPhone simulé, a réussi.
- **Les écrans des premiers jours de jeu sont construits.** On y trouve le défi d'entrée, le compte, les cercles, Deviner, Répondre, la révélation, les titres du dimanche, les Réglages et « Tout effacer ».

**Ce qui manque :**
- le serveur n'est pas encore en ligne chez l'hébergeur (l'ordinateur loué qui fera tourner le jeu), et il n'a jamais écrit au vrai service de messages d'Apple : vos trois soirs le vérifieront ;
- l'envoi de l'application à Apple n'a jamais été essayé ;
- rien n'est encore sur votre iPhone ;
- les relecteurs de l'équipe n'ont pas encore relu le code et les écrans de l'étape 2.

## Ce qui reste, dans l'ordre

| | Ce que c'est | Ce que vous faites | Quand (estimation) |
|---|---|---|---|
| 1 | **Finir l'étape 2.** L'équipe relit tout le code et les écrans, puis envoie une première version sur votre iPhone, par TestFlight (l'application d'Apple pour essayer une version de test). | Vos réglages chez Apple, GitHub et l'hébergeur (détail plus bas). Puis jouer 20 minutes avec des proches inventés. La façon de le faire touche deux de vos décisions : elle vous sera présentée pour confirmation avant que vous jouiez. | Début à fin janvier 2027, selon la réponse d'Apple |
| 2 | **Première relecture par Apple.** Cette version part chez Apple, qui vérifie qu'elle peut être ouverte à des testeurs extérieurs. | Remplir le formulaire d'Apple avec nos textes (20 min). Puis dire « on continue ». | Juste après : un à deux jours en général (de mémoire, non vérifié), plus si Apple demande des corrections. C'est là qu'Apple peut refuser (voir plus bas). |
| 3 | **Le long terme (étape 3).** Le portrait, l'écran d'un proche, les badges, les tempéraments, la pause d'un cercle. | Jouer 20 minutes à la fin de l'étape, puis dire « on continue ». | Fin janvier à fin février |
| 4 | **Les finitions (étape 4).** Une vérification complète, la vitesse, la page « Qui, durée, droits ». | Acheter le domaine elenchos.fr (environ 6 €, demandé avant). Votre feu vert. | Février à mi-mars |
| 5 | **Vos amis arrivent (étape 5).** Apple valide la version finale. | Envoyer le lien à vos premiers créateurs de cercle. | Mi-février à fin mars 2027 |
| 6 | **Le test.** Neuf semaines de jeu. Il couvre l'élection présidentielle : l'équipe propose quatre précautions, que vous confirmerez. À la fin, tout est effacé. | Vérifier chaque soir que le message est parti. | Fin vers fin avril à début juin 2027 |
| 7 | **La version publique sur l'App Store.** Le bilan, les corrections, une structure (association ou société), un avocat, un hébergement plus solide, puis une relecture d'Apple. | Les choix de la structure et de l'avocat, chiffrés avant. | Pas encore estimé. Pas avant l'été 2027, puisque le test finit entre fin avril et début juin. Cela dépend de la structure (2 à 6 semaines, non vérifié), de l'avocat et d'Apple. Vous aurez une estimation au bilan du test. |

Ces dates sont des estimations de l'équipe, avec une confiance moyenne à basse. Ce n'est pas un engagement.

## Pourquoi des semaines, alors que le code avance vite

Le code n'est plus ce qui freine. Quatre choses fixent le rythme.
1. **Apple.** Il y a trois attentes sans délai garanti : l'accès que vous allez demander (étape 1.9 du guide), la première relecture à la fin de l'étape 2, puis la validation de la version finale avant vos amis. Les fêtes peuvent les allonger. C'est à la première relecture qu'Apple peut refuser, parce que l'application garde des opinions politiques et qu'elle est publiée par un particulier. Si c'est le cas, une question vous reviendra, chiffrée. Si Apple ne répond pas en une semaine à votre demande d'accès, l'équipe passe par une autre voie, gratuite : une dizaine de gestes de plus pour vous.
2. **Les textes.** Chaque fiche est vérifiée par d'autres agents que ceux qui l'ont écrite. Les premières ont déjà demandé plusieurs passages de corrections. C'est le travail le plus long, et le plus important : un texte faux ruinerait la confiance des joueurs. Si le lot n'est pas complet à temps, l'équipe vous le dira, avec les vrais comptes, avant l'arrivée de vos amis.
3. **Le temps réel.** Le message de 18h se vérifie sur de vrais soirs. Le test dure neuf semaines, parce que le portrait de chaque joueur a besoin de ce temps pour se former.
4. **Le rythme de travail.** Les agents travaillent pendant que cette conversation est active, dans la limite du quota de votre abonnement Claude (la ligne « Utilisation » de votre menu). Chaque mise en ligne attend votre feu vert de la veille, et chaque étape votre « on continue ». Rien ne se met en ligne de 15h à 19h, ni le dimanche.

## Ce que vous faites, vous, d'ici l'arrivée de vos amis

Environ 4 heures pour l'étape 2, plus 20 minutes de jeu à chaque point d'étape. Les étapes 3 à 5 ajoutent peu ; ce n'est pas encore chiffré. Dans cet ordre :
1. **Dès que votre mot de passe est retrouvé : la part Apple** (35 min).
2. **Quand Apple accepte votre demande** : une dernière clé chez Apple, puis GitHub (15 min).
3. **Quand je vous écris « le serveur est prêt »** : l'hébergeur, Scalingo (1 h, avec votre carte ; 30 jours gratuits, puis environ 26 € par mois ; on vous redemande votre accord au moins une semaine avant le premier paiement).
4. **La veille de chaque mise en ligne** : votre feu vert écrit (1 min), deux ou trois fois par semaine. Le lendemain matin, vous écrivez « allez-y ». La première fois, un matin de semaine, comptez 45 minutes : brancher le serveur, créer ses trois clés, installer Elenchos sur votre iPhone, guidé.
5. **Trois soirs de suite** : vérifier que le message de 18h arrive (2 min).
6. **Avant l'envoi à Apple** : la connexion Google (30 min, guidée), votre nom et votre adresse de contact chez l'hébergeur (10 min), puis le formulaire d'Apple (20 min).
7. **À chaque point d'étape** : jouer 20 minutes sur votre iPhone. Au prochain, vous confirmerez aussi, en quelques clics, une vingtaine de choix faits par l'équipe : treize sur les textes, sept sur des écrans et des règles.
8. **À l'étape 4** : acheter le domaine (environ 6 €, demandé avant).
9. **À l'étape 5** : envoyer le lien à vos amis.

Je vous guide à chaque geste, écran par écran.

**Un point à surveiller** : votre iPhone est sur votre compte Apple pro, et votre compte développeur sur votre compte perso. D'après des développeurs sur le forum d'Apple (ce n'est pas une règle écrite d'Apple), une invitation TestFlight se lie au premier compte qui l'accepte. Le jour de l'installation, vous l'accepterez donc sur votre iPhone, puis vous garderez toujours ce même compte. Je vous guiderai ce jour-là ; vous n'avez rien à faire d'ici là.

## Ce que ça coûte

- **Déjà payé** : votre compte Apple (environ 99 € par an).
- **D'ici la fin du test** : environ 80 à 120 €, selon la date de fin du test. C'est surtout l'hébergeur (environ 26 € par mois, après le premier mois gratuit), plus le domaine (environ 6 €). L'estimation de décembre disait 70 à 100 € : les neuf semaines de test et des dates un peu plus tardives la relèvent.
- **Les deux échéances qui tombent seules** : le compte Apple se renouvelle à sa date (environ 99 €, si c'est avant la fin du test), et l'hébergeur devient payant après 30 jours. Dans les deux cas, on vous redemande votre accord au moins une semaine avant. Rien n'est payé sans votre accord.
- **Pour la version publique** : la structure, l'avocat et un hébergement plus solide vous seront chiffrés et présentés avant toute dépense.
