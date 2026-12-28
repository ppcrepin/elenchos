# H7 sur le jeu en ligne : le renvoi accepté, compté

*Back-end, 28 décembre 2026 vers 7h50. Message intermédiaire, recopié par l'orchestrateur ; le rapport complet de Back-end suit à part.*

**En bref : zéro dans le moteur. Par les vraies routes, un exemple où le renvoi est accepté. Il demande une réponse enregistrée entre deux demandes, dans la même seconde, ce que le moteur ne joue pas.**

## Dans le moteur, sur le jeu en ligne (le code d'avant D-187)

- Joué : les 150 familles, tous les mondes des cinq cas, tous les tirages ; H7 et H7 bis pour chaque cercle K, fin a ; H7 joué comme sur `main` (le moteur n'est pas encore corrigé).
- 1 661 111 journées. Dans 639 123, l'ouverture de K est refusée.
- Dans aucune, la relecture ne présente encore K. Le renvoi accepté est donc à zéro, et le renvoi refusé aussi.
- Même compte sur C : 5 393 279 journées, dont 2 506 981 avec K refusé. Toujours zéro relecture qui présente K.

**Pourquoi zéro.** Le moteur fait l'ouverture refusée et sa relecture au même instant, sur le même état. La route ne refuse une ouverture que si le cercle n'a pas de cartes ; une lecture faite sur ce même état ne présente donc pas ce cercle. Le zéro tient à la construction du moteur : il ne dit rien de la fréquence dans le vrai jeu.

## Les causes nommées par Front-end

- **Une réponse de proche enregistrée entre les deux demandes.** Le seul chemin trouvé. Le moteur enregistre les réponses aux secondes rondes, avant les demandes de la même seconde : il ne le joue pas.
- **Le passage de 18h00:21.** N'existe pas sur le jeu en ligne, qui n'a pas de délai. Sur C, l'ouverture de H7 part à 18h00:01 ou 18h00:07 ; un refus juste avant 18h00:21 suivi d'une relecture juste après n'est dans aucun horaire, non mesuré.
- **Une relecture qui écrit les places.** Le jeu en ligne n'en écrit aucune. Sur C, pendant le délai, une lecture n'écrit rien ; après le délai, l'ouverture refusée a fait le même calcul, avec les mêmes réponses.

## Un exemple par les vraies routes

- Routes de la branche de Back-end, donc C ; le code d'avant D-187 ne tourne pas dans sa copie.
- Monde : « Amis » (Hugo et Léa) ; « Famille » (Paul et Thomas) ; Hugo a répondu, réponse pas encore enregistrée ; Léa n'a pas répondu.
- À 18h00:01 : l'ouverture d'« Amis » est refusée, faute de cartes ; la réponse de Hugo s'enregistre ; la relecture présente « Amis », pas encore ouverte ; le renvoi immédiat est accepté (la carte de Hugo, les visages de Hugo et de Léa).
- Le test passe dans les deux modes de la base, épinglé comme un constat : `jeu/tests/socle/places-du-jour.test.ts`, « H7 comme l'interface de main, constat ».
- Sur le jeu en ligne, le calcul est refait à chaque demande ; Back-end en attend la même suite, sans l'avoir joué.

**Conséquence.** « Si la réponse est zéro, la correction n'est jamais pire dans les horaires joués » est vrai des horaires du moteur, pas du vrai jeu, où une réponse peut s'enregistrer entre deux demandes, à quelques millisecondes d'écart. Fréquence inconnue.

Pas encore commité. Rien ouvert sous `jeu/textes/` ni `docs/essai/`.
