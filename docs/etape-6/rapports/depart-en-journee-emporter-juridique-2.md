<!-- La phrase, après la revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la phrase d'Emporter mes données, après la revue de code

**Verdict.** Le constat A5 est juste. Deux mots étaient faux après un départ : « te propose » et « où il t'est proposé ». Le fichier compte ce que le jeu a prévu à la première ouverture, pas ce qui est proposé à l'instant. Il suffit de deux retouches, et aucune phrase de plus.

## La phrase finale, mot pour mot

Elle remplace la ligne de `ENTETE` dans `emporter.ts`, avec les apostrophes typographiques du code :

> '« places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu a prévu de te proposer quand tu devines, dans chacun de tes cercles (« nulle part » : dans aucun), sans dire lesquels. Le jeu garde une ligne par proche : ce proche, et ta place dans le cercle prévu, notés sous des identifiants que ce fichier ne recopie pas. Il les écrit dès la première fois que tu ouvres le jeu à partir de 18h la veille, pour ne pas te montrer deux fois la réponse d’un proche si un cercle change dans la journée. Ces lignes servent jusqu’à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',

## Les deux retouches

1. **« le jeu te propose » devient « le jeu a prévu de te proposer ».**
   - Un proche qui n'est plus dans le cercle garde sa ligne jusqu'à 18h, et il reste compté.
   - « A prévu » dit que le compte vient de la journée fixée à la première ouverture (D-187 point 2), pas de l'écran du moment. La phrase reste vraie avec ou sans départ, que le départ soit choisi ou non (D-174), sans employer « quitté ».
   - « Quand tu devines » reste, parce qu'il renvoie aux visages de l'écran Deviner (UX).
2. **« ta place dans le cercle où il t'est proposé » devient « ta place dans le cercle prévu ».**
   - Le même défaut se trouvait dans la deuxième phrase : après un départ, la ligne garde la place, mais le proche n'est plus proposé.

Aucun fait n'est perdu : un compte par cercle, le sens de « nulle part », aucun proche nommé, ce que la base garde sous des identifiants, le moment où les lignes s'écrivent, le but, la durée et le nettoyage de 4h. La phrase gagne deux mots.

## Un test à ajuster

Le test e de mon premier avis (point 5 c) devient : avant 18h et sans départ dans la journée, le compte de chaque manche ouverte égale le nombre de visages proposés ; après un départ, le compte du cercle concerné peut être plus grand, jusqu'à 18h, et jamais plus petit. Back-end vérifie le second cas : une ligne qui reste après le départ du proche ne fait pas baisser le compte.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Appliquées** : D-187 points 2 et 6, D-174, P-26 et P-36.
- **Ma phrase précédente et le test e sont corrigés**, à la suite du constat A5.

## Limites

- **Ce que j'ai lu** : le constat A5 seul, dans le rapport de revue de code. Je n'ai pas relu le code depuis mon rapport précédent.
- **Cas de la place disparue.** Quand le joueur lui-même n'a plus sa place, la ligne s'écrit « nulle part ». « Dans aucun » se lit alors comme « dans aucun de tes cercles actuels », ce qui reste vrai.
- **UX** n'a pas relu ces deux retouches.
- **Interdits.** Je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni les rapports `tension-t-*`.
