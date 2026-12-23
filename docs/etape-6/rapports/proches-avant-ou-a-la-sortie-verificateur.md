<!--  proches:Rapport du Vérificateur (proches avant ou à la sortie), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : proches avant ou à la sortie

**VERDICT : OK avec corrections mineures.** La recommandation est juste et le changement de décision est dit, mais trois phrases promettent plus que les sources et un argument contre TestFlight est biaisé.

**NOTE DE CLARTÉ : 7/10.** Court et lisible, mais la réponse à sa question (« je teste seul ? ») n'arrive qu'au cinquième paragraphe.

Passe courte, comme demandé : je n'ai lu que D-063, D-082, D-083 (et l'en-tête de D-075), pas `decisions.md` ni `projet.md` en entier. Les contrôles 3 et 4 ne sont donc faits que sur ce périmètre.

Livrable relu : `/home/user/elenchos/docs/etape-6/proches-avant-ou-a-la-sortie.md`

## 1. Exactitude

- **« L'App Store l'exige aussi »** : ce n'est pas Apple qui exige le lien, c'est notre envoi qui en a besoin (`chemin-app-store.md` 4.1 prévoit même un repli sans lien).
- **« deux adresses Gmail personnelles de plus »** : à vérifier. Trois comptes = son compte Apple, son Gmail déjà vérifié comme libre (guide de l'étape 3, partie 7 point 1) et un seul Gmail de plus.
- **« si Apple refuse, la version d'essai ne sert plus, même pour vous »** : la source dit « d'après l'aide d'Apple », et ajoute qu'il faudrait en fabriquer une nouvelle (guide, « Avant de cliquer »).
- Le reste est conforme : 15 minutes, 20 de plus, 0 €, quatre joueurs inventés, dates du 28 et du 29 au 31.

## 2. Décisions modifiées

Rien à signaler. D-083 point 2 est modifié, c'est dit dans le message en clair et tranché par QCM.

## 3. Décisions écartées réintroduites

Rien à signaler sur le périmètre lu.

## 4. Lignes rouges

Rien à signaler sur le périmètre lu. Le cercle de démonstration reste étanche (rapport Back-end, Q2 et Q6).

## 5. Sur-promesses

- **Dates** : `chemin-app-store.md` 0.2 ajoute « début janvier si Apple demande une correction » et « ce n'est pas un engagement ». Le message l'omet, alors que c'est le vrai prix de l'option recommandée.
- **« Vous verrez tout le jeu, révélation de 18h comprise »** : c'est une lecture du code, jamais essayée en ligne (Back-end, limite 1). La révélation a deux conditions (Q5) : poser les cartes avant 18h, et un texte servi la veille. « Tout le jeu » est trop large.
- **« sans toucher à votre cercle »** : vrai pour les données (Q2, Q3, Q6). Mais il doit se déconnecter de son compte, 18h compris, et son vrai compte ne reçoit pas le message ce soir-là (Q4). À dire en une phrase.
- **« sans risque de refus pour votre version d'essai »** (QCM 1) : absolu. L'effet d'un refus de l'App Store sur cette version est une inconnue (guide, limite 5).
- **Argument biaisé** : « il resterait encore quelques pièces à préparer avant de les inviter, dont une question pour vous ». Ces pièces restent dues avant l'envoi à l'App Store dans les deux cas (`chemin-app-store.md` 1.7 ; l'en-tête du livrable le dit lui-même). Ce n'est pas un coût propre à TestFlight.

## 6. Clarté

- Il a demandé « je peux tester seul ? ». La réponse doit être dans les deux premières lignes.
- Contradiction apparente avec le guide qu'il vient de lire (« Ne touchez pas ce lien sur votre iPhone ») : une phrase pour la lever.
- « Tester seul avec trois comptes, c'est lourd : Gmail, déconnexions » puis « plus simple : cercle de démonstration », qui demande aussi un Gmail et une déconnexion. Le vrai argument est le second (il connaît toutes les réponses). L'argument de la lourdeur peut être raccourci.

## 7. Format

Rien de bloquant. Deux QCM, deux options chacun, recommandée en premier avec justification, montant présent dans l'option (D-063). « Vous » respecté, aucun code dans le corps, QCM après « j'ai lu » (D-082).

## 8. Niveau d'exigence

- La recommandation est celle qu'un bon praticien ferait : gain incertain de quelques jours, contre 20 minutes, un risque sur sa seule version jouable, et un porteur qui demande du simple. À condition de dire le prix (janvier possible).
- Circuit : l'en-tête ne nomme pas les auteurs. Le test seul touche le parcours du porteur ; le guide à venir doit passer par UX, pas seulement Back-end.

## CORRECTIONS PROPOSÉES

1. Ouverture, remplacer « Vous avez raison, ce guide est lourd. On peut en garder seulement le début. » par : « Vous avez raison, ce guide est lourd. Oui, vous pouvez tester seul, et vos proches peuvent attendre la sortie. Il reste alors 15 minutes à faire, au lieu de 35. »
2. Remplacer « L'App Store l'exige aussi. » par : « L'envoi à l'App Store en a besoin aussi. »
3. Remplacer la puce du risque par : « Le risque : d'après l'aide d'Apple, si Apple refuse, cette version d'essai ne sert plus, même pour vous. Il faudrait en fabriquer une nouvelle. »
4. Supprimer la puce « Et il resterait encore quelques pièces à préparer… ».
5. Remplacer le paragraphe « Sans la suite » par : « **Sans la suite**, vos proches sur iPhone jouent dès la sortie sur l'App Store : au plus tôt le 28 décembre, plus probablement entre le 29 et le 31, et début janvier si Apple demande une correction. Apple n'annonce aucun délai. C'est ce que je recommande. »
6. Remplacer le paragraphe des trois comptes par : « **Tester seul avec trois comptes**, c'est possible, mais peu utile. Vous connaissez toutes les réponses : deviner ne teste rien. Il faudrait aussi une adresse Gmail de plus, et changer de compte plusieurs fois par jour. » (Vérifier le nombre d'adresses avant d'envoyer.)
7. Remplacer le paragraphe « Plus simple pour tester seul » par : « **Plus simple pour tester seul** : avec le lien de la partie 1, vous pourrez jouer dans un cercle de démonstration, avec quatre joueurs inventés. Vous y devinez, vous répondez, et vous voyez la révélation de 18h. Rien ne change dans votre cercle, mais vous quittez votre compte le temps de l'essai. Personne ne l'a encore essayé en vrai. Je vous expliquerai comment, une fois le lien fait. D'ici là, ne touchez toujours pas ce lien sur votre iPhone. »
8. QCM 1, option 1 : « **À la sortie (Recommandé)** : seulement le lien, 15 minutes ; votre version d'essai ne passe pas par cette relecture. »
9. QCM 1, option 2 : « **Avant la sortie** : tout le guide, 35 minutes, pour gagner peut-être quelques jours, avec le risque d'un refus. »
10. « Après les réponses », ajouter à la ligne du guide du cercle de démonstration : « jouer sa journée sur son vrai compte avant de se déconnecter ; pas un soir qui compte pour les deux révélations d'avant l'envoi (Back-end, Q4 et limite 6) ; passage par UX ».
11. Facultatif, une ligne après « Sans la suite » : « Dites au proche déjà invité d'attendre la sortie ; je vous dirai s'il faut lui renvoyer une invitation. »

## CE QUI EST CORRECT

- La structure obligatoire / en option / recommandation.
- La phrase « Ce choix revient sur votre décision du 22 décembre ».
- Les durées et le prix.
- Le QCM 2 tel quel.
- La section « Limites et doutes ».
- L'en-tête sur D-083 point 2, D-075 point 1 et D-063.

## Décisions antérieures touchées

Aucune par ce rapport. Le livrable modifie D-083 point 2 et le dit.

## Limites et doutes

- Le nombre d'adresses Gmail (correction 6) est une déduction de ma part, pas un fait lu.
- `chemin-app-store.md`, source des dates, se dit lui-même non relu par Cohérence ni par le Vérificateur.
- Le test seul dans le cercle de démonstration n'a jamais tourné en ligne. Le premier essai réel sera celui du porteur.
