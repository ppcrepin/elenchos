<!-- Les réponses de Back-end sur le modèle, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : les réponses sur le modèle

**La phrase de D-187 point 9 « que C ne fait jamais refuser » est fausse. Pendant le délai, C peut faire refuser une ouverture par le serveur (`etape_incorrecte`), et il rencontre alors le défaut de D-188 : Deviner reste vide.** Je l'ai montré dans le moteur, pas encore par les vraies routes.

Les refus de « Amis » dans les familles 1 et 2 n'en sont pas : ce sont des « rien à ouvrir ».

Je n'ai pas commencé la piste et je n'ai rien commité : la branche est à `d989e160`, sans changement. Aucun chiffre du critère corrigé n'a été calculé. Je m'arrête ici.

## (a) Le refus de « Amis »

**Dans les familles 1 et 2 : « rien à ouvrir ».** Avant l'ouverture, Aujourd'hui montre déjà « Amis » sans cartes, dans chacun des mondes du groupe. Famille 1 : « Amis » et « Famille » sont vides. Famille 2 : « Amis » et « Famille » sont vides, « Club » a des cartes dans deux mondes sur trois. L'interface n'envoie donc pas l'ouverture, et le serveur ne refuse rien. Dans le modèle, une ouverture sur une manche sans cartes ne fait simplement rien. Mon mot « refusée » était inexact.

**Ailleurs, un vrai refus est possible avec C.**
- Pendant le délai, C ne fixe rien : chaque lecture refait le plan avec les réponses enregistrées à cet instant.
- Une réponse enregistrée entre la lecture d'Aujourd'hui et l'ouverture peut donc faire passer une manche de « cartes » à « rien ».
- Le serveur refuse alors : dans `routes/deviner.ts`, `ouvrir` lève `etape_incorrecte` quand le statut n'est pas « cartes ».

Exemple dans le moteur, avec un tirage écrit :
- trois cercles : « Amis » (Léa), « Famille » (Léa, Xavier), « Club » (Xavier) ;
- avant que la réponse de Xavier soit enregistrée : Léa est tirée dans « Famille », qui a des cartes ; « Amis » et « Club » sont vides ;
- après : Léa va dans « Amis », qu'elle seule peut remplir ; Xavier est tiré dans « Club » ; « Famille » passe à « rien ».

Ce qu'il faut pour que cela arrive :
- trois cercles au moins (avec deux cercles, je n'ai trouvé aucun cas) ;
- deux tirages précis.

Dans les 400 mondes au hasard, je n'ai trouvé aucun cas : 0 ouverture sur 1 302. Ces mondes n'ouvrent qu'au hasard, pas là où l'interface ouvrirait.

Le code en ligne a le même chemin, puisqu'il refait le plan à chaque lecture. D-187 sans délai ne l'a pas, puisqu'il fige tout à la première lecture. Pendant le délai, C rétablit donc ce chemin.

**Un défaut du modèle, trouvé en route.** Le modèle ouvre des cercles tirés au hasard, pas ceux qu'ouvrirait l'interface. Dans la famille 2, l'interface aurait ouvert « Club » à 18h00:01. Le modèle a « ouvert » « Amis » et « Famille », sans effet. Les écrans comptés jusqu'ici ne suivent donc pas le vrai chemin de l'interface. Pour le critère corrigé, il faudra des ouvertures qui suivent l'étape que montre Deviner.

## (b) Le tirage

**Mes certitudes portent sur un tirage fixé.** Il y en a un par famille, le même pour tous ses mondes. Elles ne portent pas sur toutes les issues du tirage. Tous les chiffres donnés jusqu'ici ont ce biais : l'ancien critère, le critère tel qu'écrit et la vue finale seule. Ils comptent des certitudes que Marie n'a pas, sous C comme sous la référence. Dans quel sens cela change le nombre de certitudes nouvelles, je ne le sais pas sans recalculer.

**Famille 1 : oui, Hugo peut être celui dont la réponse est en vol.**
- Le tirage de la famille place « Famille » avant « Amis » pour Hugo. Si sa réponse est en vol, sa carte va dans « Famille », l'écran est différent, et Hugo sort du groupe.
- Avec l'autre ordre, la même réponse en vol donne exactement l'écran du groupe : « Amis » avec une carte et les visages de Hugo, Léa, Paul et Zoé, « Famille » sautée.
- Sur toutes les issues du tirage, la certitude « Hugo n'a pas répondu » disparaît. C'est bien l'effet du tirage fixé, comme Game design le pensait.

## (c) Pourquoi 10 sans réponse en vol, et seulement 8 avec toutes les combinaisons

**Ces deux comptes portent sur deux ensembles de mondes différents. L'un n'est pas une partie de l'autre.** Une certitude doit tenir dans tous les mondes qui donnent le même écran. Ajouter les mondes où une réponse est en vol agrandit les groupes, et peut casser une certitude qui tenait sans eux.

Exemple, la famille 101 et Léa. Écran : « Amis » une carte (visages Hugo et Léa), « Famille » sautée, « Club » une carte (Paul).
- Sans réponse en vol, cet écran ne vient que d'un monde : Hugo a répondu, Léa non, Paul oui. Il est donc sûr que Léa n'a pas répondu. Cette certitude fait partie des 10.
- Avec toutes les combinaisons, le même écran vient aussi de cinq autres mondes, dont deux où Léa a répondu. La certitude disparaît. Elle ne fait pas partie des 8.

Le recouvrement :
- 4 certitudes sont dans les deux comptes ;
- 6 n'existent que sans réponse en vol ;
- 4 n'existent qu'avec des réponses en vol (familles 28, 109, 138 et 139).

« Sans réponse en vol » décrit une Marie qui saurait qu'aucune réponse n'est en vol. C'est un autre état de savoir, pas un cas particulier de l'autre compte.

## (d) Calculer sur toutes les issues du tirage : faisable

**Comment le tirage choisit.** Pour chaque clé, il range les cercles dans un ordre au hasard, puis il prend le premier cercle permis. Toutes les issues d'une clé, ce sont donc tous les ordres de ses cercles : 2 pour deux cercles, 6 pour trois.

**Le compte, sur les 150 familles avec toutes les combinaisons** : 8 424 mondes pour C.

| Clés de tirage qui comptent dans le monde | Mondes |
|---|---|
| 0 | 2 178 |
| 1 | 3 094 |
| 2 | 1 782 |
| 3 | 925 |
| 4 | 353 |
| 5 | 78 |
| 6 | 14 |

Cela fait 32 238 issues qui comptent, au plus 64 par monde : environ 4 fois les rejeux d'aujourd'hui.

**Le coût.** Les clés consultées peuvent changer avec l'issue choisie : il faut les suivre au fur et à mesure qu'elles apparaissent, ce qui ajoute un peu de rejeux. Le test actuel fait environ 32 000 rejeux en 2,5 secondes. J'estime donc quelques secondes à quelques dizaines de secondes par façon, et moins pour la référence (environ 1 800 mondes). Pas besoin de borner.

Les tirages des cartes ne changent pas l'écran modélisé : les quatre réponses sont différentes, et seuls le nombre de cartes et les visages comptent.

Fichiers utiles : `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/routes/deviner.ts` (`ouvrir`), `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/regles/delai-au-hasard.ts` (le modèle). Je n'ai gardé aucun test jetable dans la branche.

## Limites

- **Le vrai refus n'est montré que dans le moteur**, sur la fonction que le serveur utilise pour composer le plan, avec un tirage écrit. Il n'est pas reproduit par les vraies routes : le banc de test actuel ne bâtit que deux cercles. Je peux le reproduire à la relance.
- **Sa fréquence est inconnue.** Les 0 sur 1 302 viennent de mondes inventés dont les ouvertures ne suivent pas l'interface.
- **Le coût de (d) est estimé** sur le premier passage des clés, pas mesuré sur un calcul complet.
- Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`. J'ai lu D-187 point 9 et D-188 dans `docs/decisions.md` : la copie de ma branche est plus ancienne.
