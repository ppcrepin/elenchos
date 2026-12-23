# Vos proches : avant la sortie, ou à la sortie ?

*23 décembre 2026. Réponse au porteur, après l'envoi du guide de l'étape 3 (`sortie/etape3-relecture-apple.md`) : « Non mais en vrai, c'est compliqué. Sinon, moi je pourrais tester avec 3 comptes différents là, pour moi directement. Comme ça, j'ai pas à m'embêter. Enfin, je sais pas. »*

*Ce que la proposition change : **D-083 point 2** (« 3 à 5 proches qui ont un iPhone joueront avec le porteur par TestFlight, avant l'App Store »). L'option recommandée le reprend : les proches sur iPhone jouent à partir de la sortie sur l'App Store. D-075 point 1 redevient vrai pour TestFlight (le porteur seul). La commande Scalingo du lien reste nécessaire pour l'App Store (pas-à-pas App Store, partie 2), donc son prix est présenté (D-063). Le brouillon 5.6 et les préalables d'avant la première invitation ne sont plus pressés par TestFlight. La page « si les données fuient », l'essai de la coupure et la vidéo restent dus avant l'envoi à l'App Store (D-078 point 3 ; pas-à-pas App Store, 1.7 et partie 3), et avant la première invitation du père dans Chrome. L'information des testeurs dans TestFlight n'a plus d'objet. D-083 point 2 reprenait en partie D-062 point 2 : cette reprise tombe aussi. D-075 point 2 n'est pas touché.*

*Auteur : l'orchestrateur. Relu le 23 décembre : Cohérence « compatible avec réserves », Vérificateur « OK avec corrections mineures » ; corrections appliquées (`rapports/proches-avant-ou-a-la-sortie-coherence.md`, `-verificateur.md`).*

*Sources des dates : `chemin-app-store.md` (envoi à l'App Store le 26 décembre au plus tôt ; sortie le 28 au plus tôt, plus probablement du 29 au 31). Risque de refus : guide de l'étape 3, « Avant de cliquer, un risque à connaître » (aide d'Apple). Cercle de démonstration : `rapports/video-relecteur-compte-a-part-backend.md` et `rapports/etape3-commande-lien-backend.md`.*

## Le message au porteur

> **Vos proches : il y a plus simple**
>
> Vous avez raison, ce guide est lourd. Oui, vous pouvez tester seul, et vos proches peuvent attendre la sortie. Il reste alors 15 minutes à faire, au lieu de 35.
>
> **Le début reste nécessaire.** C'est la partie 1 : le lien pour la personne d'Apple qui relit le jeu. L'envoi à l'App Store en a besoin aussi. Environ 15 minutes, après 3 minutes de vérifications. C'est 0 € pendant l'essai gratuit de Scalingo. Deux commandes du même genre viendront après la sortie, au même prix.
>
> **La suite est en option.** Ce sont les parties 2 et 3, environ un quart d'heure de plus. Elles demandent à Apple d'ouvrir TestFlight à vos proches avant la sortie.
> - Le gain : vos proches jouent peut-être quelques jours plus tôt, si Apple relit vite pendant les fêtes.
> - Le risque : d'après l'aide d'Apple, si Apple refuse, cette version d'essai ne sert plus, même pour vous. Il faudrait en fabriquer une nouvelle.
>
> **Sans la suite**, vos proches sur iPhone jouent dès la sortie sur l'App Store : au plus tôt le 28 décembre, plus probablement entre le 29 et le 31, et début janvier si Apple demande une correction. Apple n'annonce aucun délai. C'est ce que je recommande.
>
> **Votre proche déjà invité** installera alors Elenchos depuis l'App Store. Dites-lui d'attendre la sortie ; je vous dirai s'il faut lui renvoyer une invitation.
>
> **Tester seul avec trois comptes**, c'est possible, mais peu utile. Vous connaissez toutes les réponses : deviner ne teste rien. Il faudrait aussi une adresse Gmail de plus, et changer de compte plusieurs fois par jour.
>
> **Plus simple pour tester seul** : avec le lien de la partie 1, vous pourrez jouer dans un cercle de démonstration, avec quatre joueurs inventés. Vous y devinez, vous répondez, et vous voyez la révélation de 18h. Rien ne change dans votre cercle, mais vous quittez votre compte le temps de l'essai. Personne ne l'a encore essayé en vrai. Je vous expliquerai comment, une fois le lien fait. D'ici là, ne touchez toujours pas ce lien sur votre iPhone.
>
> Attendre la sortie revient sur votre décision du 22 décembre : faire jouer 3 à 5 proches par TestFlight, avant l'App Store.
>
> Dites-moi quand vous avez lu : je vous pose alors deux questions.
>
> *Renvois : `docs/etape-6/proches-avant-ou-a-la-sortie.md` ; guide `sortie/etape3-relecture-apple.md` ; `chemin-app-store.md` ; D-062 point 2, D-063, D-075 point 1, D-078 point 3, D-083 point 2.*

## Les questions (après « j'ai lu »)

**Question 1**
- En-tête : `Proches`
- Question : « Quand vos proches sur iPhone commencent-ils à jouer ? »
- Option 1 : **À la sortie (Recommandé)** : seulement le lien, 15 minutes ; votre version d'essai ne passe pas par cette relecture.
- Option 2 : **Avant la sortie** : tout le guide, 35 minutes, pour gagner peut-être quelques jours, avec le risque d'un refus.

**Question 2**
- En-tête : `Commande`
- Question : « D'accord pour les commandes Scalingo du lien : celle d'aujourd'hui, puis deux après la sortie ? »
- Option 1 : **D'accord (Recommandé)** : le lien maintenant (et une reprise s'il se perd), puis deux commandes après la sortie ; chacune 0 € pendant l'essai gratuit, moins d'un centime après.
- Option 2 : **Pas maintenant** : l'envoi à l'App Store attendra, car il a besoin de ce lien.

## Après les réponses

- **« À la sortie »** : entrée au journal qui modifie D-083 point 2 (et la reprise de D-062 point 2 qu'il portait) ; les préalables restent dus avant l'envoi à l'App Store et avant le père dans Chrome (D-078 point 3) ; `chemin-app-store.md` (point 4 du résumé, 4.1, gestes 5, 18 et 19, voie P) et `prochaines-etapes-famille.md` sont réalignés, en nommant le renversement de la recommandation d'équipe du même jour ; le guide de l'étape 3 est réduit à sa partie 1 (et au texte C des notes pour Apple, repris par le pas-à-pas App Store) ; le geste 5.6 sort du premier pas-à-pas ; le guide du cercle de démonstration pour un test seul est écrit (conditions de Back-end : se déconnecter, ouvrir le lien, « Continuer avec Google » avec un Gmail sans compte Elenchos, ne jamais confirmer par Apple, revenir par « J'ai déjà un compte » › Apple ; jouer sa journée sur son vrai compte avant de se déconnecter ; pas un soir qui compte pour les deux révélations d'avant l'envoi), par Back-end et UX, puis relu.
- **« Avant la sortie »** : le guide complet tel qu'envoyé, avec les deux inscriptions au journal prévues par sa partie 6.
- **« D'accord »** : vaut accord écrit (D-063) pour ces commandes, et pour elles seules.

## Limites et doutes

1. **Les dates de sortie** dépendent de la relecture d'Apple pour l'App Store, dont le délai n'est pas publié. Un refus repousse tout.
2. **Le gain de TestFlight** est incertain : Apple ne publie aucun délai pour la relecture d'essai, et les fêtes peuvent la ralentir.
3. **Le test seul dans le cercle de démonstration** passe par Google : la boucle de la validation en deux étapes vue aujourd'hui peut revenir (`rapports/google-boucle-iphone-frontend.md`). Le compte de démonstration sera effacé par la commande d'après la sortie.
4. **À essayer avec une vraie personne** : rien de plus que le porteur lui-même.
