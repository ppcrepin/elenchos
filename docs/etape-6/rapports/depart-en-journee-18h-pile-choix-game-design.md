<!-- Le choix de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le choix de Game design

**Recommandation en une ligne.** Je choisis C, avec un délai de 21 s : pas d'attente à l'écran, une manche ouverte garde ce qu'elle montre, et un proche encore en attente reçoit sa place après le délai, parmi les manches pas encore ouvertes. Cela reste une précision que l'équipe tranche par délégation, avec une ligne au porteur après coup.

Je retire donc mon ajout « ouvrir une manche fixe toute la journée ». Il supposait un geste du joueur, et UX a montré qu'il n'y en a pas.

## 1. Pourquoi C

- **Rien ne se voit à 18h.** Le rendez-vous de 18h est le moment où le jeu doit répondre tout de suite. C n'y ajoute ni attente ni mot nouveau.
- **Rien ne bouge dans une manche ouverte.** C'est le but de D-187, et C le tient dès 18h00:00, même quand la manche s'ouvre d'elle-même.
- **Le pire cas est fermé.** Si aucune manche n'a de cartes, rien ne s'ouvre, et le proche partagé reçoit sa place après le délai.
- **Les applications déjà installées sont couvertes.** C est entièrement côté serveur, sans passage chez Apple ni version minimale à relever.
- **La durée ne coûte rien au joueur.** 21 s, ou plus si Back-end le demande : le jeu ne voit pas la différence. Ma phrase « 15 s ou 30 s, le jeu ne voit pas la différence » redevient vraie avec C ; elle était fausse avec A, comme UX l'a dit.

**Pourquoi pas les autres.**
- **A** : jusqu'à 21 s d'écran vide à 18h pour qui n'a pas de révélation. Selon Back-end, ce sont ceux qui sont arrivés dans la journée ou qui ont sauté la veille. Leur premier 18h ressemblerait à une panne, et A ne protège pas les versions déjà installées.
- **B** : elle ne tient qu'avec 10 s au plus, donc elle ne couvre pas le besoin. Back-end ne la recommande pas, et je le suis.
- **Rien** : la perte est silencieuse et grossit avec le succès du jeu. Le chiffre de 13,9 % est synthétique, mais le pire cas, toute une partie perdue dans un petit cercle, suffit à corriger.

## 2. Ce que voit et perd le joueur avec C

Exemple fictif : Hugo répond à 17:59:59, sa réponse s'enregistre à 18:00:10, et Marie a le jeu ouvert à 18:00:01.

| Cas | Ce que Marie voit | Ce qu'elle perd |
|---|---|---|
| Hugo est dans « Amis » et « Famille », personne d'autre n'a répondu | « Rien à deviner aujourd'hui. », puis la carte de Hugo à la prochaine relecture après le délai | Rien, si l'écran se relit (voir Limites) |
| Hugo est dans les deux, « Amis » a d'autres cartes et s'ouvre seule en montrant son visage | « Amis » garde ses cartes et ses visages | La carte de Hugo, ce jour-là |
| Hugo est dans les deux, son visage est tiré dans une manche pas encore ouverte | Sa carte y est servie après le délai | Rien |
| Hugo n'est que dans « Amis », ouverte avant l'enregistrement | Rien d'anormal | Sa carte, comme avant D-187 |

- **La perte de la deuxième ligne est nouvelle, et je l'accepte.** Avant D-187, la carte pouvait être servie dans « Famille », mais le visage de Hugo quittait alors une manche ouverte. C'est exactement ce que D-187 interdit.
- **L'ordre de priorité ne change pas** : d'abord rien ne bouge dans une manche ouverte, ensuite une réponse à l'heure est servie.
- **Ce que la perte ne touche pas** : la réponse de Hugo compte pour son portrait et pour l'avis du cercle (règle 6). Aucune série ni aucun titre n'est touché, et rien ne se révèle plus tôt.

**Aux trois horizons.**
- À 90 secondes : rien de visible.
- À une semaine : une cause de « jour vide » en moins.
- À trois mois : rien.

## 3. Une demande à Back-end sur C

Son texte ne dit pas quand sont placés, pendant le délai, les proches dont la réponse est déjà enregistrée.

- **Ma préférence** : une simple lecture pendant le délai ne fixe rien ; seule une ouverture fixe, et seulement ce qu'elle montre. Tout le reste se place en un seul calcul après le délai.
- **Pourquoi** : cela réduit l'écart mesuré par Back-end (16 % des mondes placés autrement, 5 % avec moins de manches jouables).
- **La condition** : que les tests de D-187 tiennent. Sinon, C telle qu'il l'a écrite me convient. Je n'ai pas lu le code.

## 4. Équipe ou porteur ?

**Équipe, par délégation (D-102 point 1).**
- Sur les quatre termes du critère (ce qu'on joue, ce qu'on devine, ce qui se révèle, qui reçoit un titre), rien ne change.
- Rien de nouveau ne s'affiche, et `produit.md` ne bouge pas.
- La perte restante existait déjà dans la lettre de D-187 point 9 (« sa carte peut donc manquer ce jour-là »).
- **A serait différente** : une attente visible à 18h, peut-être un mot nouveau à l'écran. Si l'équipe préférait A, je demanderais un QCM au porteur.

## 5. Lettre proposée pour la règle 3

Elle remplace celle de D-187 point 9, au même endroit. Cohérence la relira.

> Une exception, dans les 21 premières secondes après 18h (décidé par délégation, D-187 point 9, renversable) : une réponse fermée avant 18h peut n'être enregistrée que quelques secondes après 18h. Pendant ces 21 secondes, un proche dont aucune réponse fermée avant 18h n'est encore enregistrée attend sa place du jour. Une manche ouverte pendant ces secondes garde ses cartes et ses visages : un proche qui attend et dont elle montre le visage y reçoit sa place à cet instant. Les autres proches qui attendent reçoivent leur place la première fois que j'ouvre le jeu après ces 21 secondes, parmi mes manches pas encore ouvertes, ou nulle part s'il n'en reste aucune. Ensuite, les puces ci-dessous valent pour eux aussi. La carte d'un proche peut donc manquer ce jour-là, si sa réponse est enregistrée après l'ouverture de la manche qui montre son visage, ou après ces 21 secondes ; sa réponse compte pour le reste, comme toute réponse fermée avant 18h (règle 6).

- « 21 » suit le chiffre final de Back-end.
- La phrase « ouvrir une manche fixe toute ma journée à cet instant » disparaît.

## 6. Tests dus

1. **Manche ouverte d'elle-même à 18:00:01, réponse enregistrée à 18:00:10, lecture à 18:00:25** : aucun visage ne sort de la manche et aucune carte n'y entre.
2. **Le pire cas** (proche partagé, aucune autre carte, lecture à 18:00:05) : rien ne s'ouvre, et sa carte est servie à la première lecture après le délai.
3. **Visage montré dans la manche ouverte** : la carte n'est servie nulle part, le visage reste, et il n'est pas proposé dans l'autre manche. La réponse compte pour le portrait et l'avis du cercle.
4. **Visage tiré dans une manche pas encore ouverte** : la carte y est servie après le délai.
5. **Réponse enregistrée après le délai** : traitée comme une réponse en retard, rien ne bouge.
6. **Ne pas trahir qui n'a pas répondu** : pendant le délai, aucun écran ne distingue un proche sans réponse d'un proche dont la réponse est en cours d'enregistrement.
7. **Mondes au hasard élargis, avec des ouvertures pendant le délai**, sur quatre invariants :
   - ce que montre une manche ouverte ne change jamais ;
   - un proche est servi une fois au plus ;
   - son visage n'est que dans une manche ;
   - sans ouverture pendant le délai, aucune réponse enregistrée dans le délai n'est « jamais servie ».
8. **Le chemin réel de l'interface actuelle**, sans la modifier : Deviner se dessine, l'ouverture part seule. À confirmer par Front-end.
9. **Les tests faussés exprès** de Back-end, rejoués sur le code de C.

Les tests de D-187 point 9 écrits pour « ouvrir fixe tout » sont à réécrire : ce sont les tests 1 et 3 ci-dessus.

## Décisions antérieures touchées

- **D-187 point 9** : la règle change de construction. « Ouvrir une manche fixe toute la journée, tout de suite » est remplacé par « une manche ouverte fixe ce qu'elle montre ; le reste se place après le délai, parmi les manches pas encore ouvertes ». Le délai passe de 15 s à environ 21 s. Cela reste décidé par délégation et renversable. Je renverse mon propre ajout, et je le dis.
- **D-187 point 9, « le reste ouvert »** : la carte perdue l'est désormais seulement si la manche ouverte montre le visage du proche, et non plus pour toute ouverture.
- **D-187 point 9, lettre de la règle 3** (Cohérence) : remplacée par celle de la partie 5, à relire par Cohérence.
- **D-187 point 4 a** : toujours précisé, pas renversé.
- **Règle 6, règle 3 / R8 (D-030), D-011 et sa troisième exception (D-065)** : tenues. Le test 6 vérifie D-011.
- **D-102 point 1, D-117, D-110 point 3** : appliqués pour dire que la question ne va pas au porteur.
- **CONTRAT.md 2.8 et `produit.md`** : non touchés par C. A les aurait touchés.

## Limites

- **Lecture partielle.** En 15 minutes, j'ai lu ma définition, D-187 point 9, la règle 3 de `regles.md` et les trois rapports. Je n'ai lu en entier ni `decisions.md` ni `projet.md`, ni le code. Cohérence doit vérifier le reste.
- **Je juge C sur la description de Back-end.** La partie 3 est une lecture de son texte, à confirmer ou corriger par lui.
- **La deuxième ligne du tableau est un vrai coût.** Sa fréquence n'est pas mesurée. Les 13,9 % viennent de mondes synthétiques sans manche ouverte, donc ils ne la chiffrent pas. Il faudrait un tirage avec ouverture à 18:00:01.
- **« Rien à deviner » ne se relit pas seul.** Avec C, le serveur a raison après 21 s, mais Marie ne voit la carte qu'en revenant au premier plan ou en validant sa réponse du jour. Ce n'est pas un recul, c'était vrai avant. Je recommande une relecture silencieuse dans une prochaine version de l'application, hors de cette fusion.
- **Un enregistrement plus long que le délai** reste ouvert, et accepté.
- **À observer avec de vraies personnes** :
  - la part des réponses données dans la dernière minute avant 18h ;
  - la part des joueurs qui ont le jeu ouvert à 18h00:00 sans révélation.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/game-design.md
- docs/decisions.md (D-187 point 9 et ses décisions touchées)
- docs/etape-6/regles.md (règle 3)
- docs/etape-6/rapports/depart-en-journee-18h-pile-game-design.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-ux.md
- docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md
