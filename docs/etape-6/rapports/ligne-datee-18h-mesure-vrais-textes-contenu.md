# L'écran révélé du défi avec les vrais textes d'entrée : la mesure de Contenu

*Recopié par l'orchestrateur, le 27 décembre 2026, depuis la réponse de Contenu (deux réponses courtes, puis la mesure). Aucun sujet, titre, jour ni mot des textes : seulement des formes et des chiffres.*

## Les formes de la ligne datée dans le lot servi

- Le vrai `voteAffiche` du commit `16983f80`, sur les 34 textes de `lot-test.json`, dont 3 ont le rôle « entrée ». Aucun autre texte n'est prévu au lot d'ici le jour 31.
- La plus longue ligne réelle fait 154 signes (amendement adopté, sans étape, puis « le texte entier a été retiré »), pour deux textes. Viennent ensuite les amendements adoptés, Sénat encore à voter : 146 à 150 signes. La plus courte : 74.
- Aucune motion, aucun texte entier définitif ou rejeté, aucun « le texte tombe ».

## Les trois textes d'entrée

- Le premier : un amendement rejeté, sans étape : 110 signes.
- Le deuxième : un texte entier adopté, Sénat encore à voter : 74 signes.
- Le troisième : une résolution rejetée, sans étape : 129 signes, la plus longue des trois.

## La mesure de l'écran 1.6 avec leurs vrais champs

- Fusion d'essai `orch-wt-d180`, commit `605f8b33`, Chromium, même parcours et même mesure que `reseau-place.test.ts`.
- Les vrais champs : titre, trois lignes, quatre raisons, auteur, ligne datée par `voteAffiche`. Pour charger l'écran au maximum : la raison du joueur dont « Ta raison… » est la plus longue, et la plus longue raison pour l'invitant.
- Calibrage : avec les champs inventés du test, −17 px en 360 × 640 et +10 px en 375 × 667, comme le constructeur.

| Texte d'entrée | 360 × 640 | 375 × 667 |
|---|---|---|
| 1 | +69 px, bouton visible | +72 px, bouton visible |
| 2 | +69 px, bouton visible | +72 px, bouton visible |
| 3 | +49 px, bouton visible | +72 px, bouton visible |

- Aucun débordement, aucune erreur dans la console.
- La ligne datée tient en 2 lignes d'écran partout, sauf le texte 3 en 360 × 640 (3 lignes, 20 px de plus, 49 px de marge).
- Les vrais textes tiennent parce que la raison de l'invitant, l'auteur et « Ta raison… » sont plus courts que dans le pire cas inventé.
- Le bouton est hors de la partie qui défile : même à −17 px, il reste visible.

Script et résultat : `(scratchpad) contenu-mesure-16/`.

## Ce que l'orchestrateur en retient

- Le constat A de la seconde revue de code (`ligne-datee-18h-revue-de-code-2.md`) ne touche aucun joueur avec le lot d'aujourd'hui.
- Il reste vrai pour un lot futur : C9 permet sur un texte d'entrée une forme longue qui déborderait en 360 × 640 avec des champs longs. À traiter après l'envoi à Apple, avant tout nouveau texte d'entrée : un contrôle au chargement du lot, ou une coupe d'UX (UX et la Direction artistique).

## Limites

- Chromium seulement ; WebKit n'est pas disponible à l'équipe.
- Mesuré dans l'application ; la porte web de Chrome a moins de hauteur à cause de la barre d'adresse.
