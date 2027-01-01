<!-- Cohérence, 1er janvier 2027 : les mots d'un soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : compatible avec réserves.** Aucune ligne rouge touchée, aucune décision du porteur renversée. Quatre écarts à corriger avant le Vérificateur (dont une contradiction interne sur « Jouer » et une sur le bouton du message), deux statuts inexacts, un mot à aligner. Rien n'exige un QCM ; cinq choses sont à dire au porteur.

Livrable relu : `docs/etape-6/rapports/soir-sans-texte-ux.md`.

---

## 1. « Un nouveau message » devenu cinq textes, et le silence pour qui n'a rien à révéler

**Lecture fidèle. Pas de question à poser au porteur ; à lui dire, mots à l'appui.**

- D-197 point 4 : « un nouveau message part à 18h pour la révélation », et « ajoute un texte à la liste fermée ». Le message lu par le porteur disait : « envoyer ce soir-là un message à 18h, pour la révélation. Ce serait un message nouveau, ajouté à la liste que vous avez validée » (`docs/etape-6/message-textes-apres-21-janvier.md`, l.51 et l.92).
- Les variantes cartes / vote / dimanche ne sont pas un choix d'UX : E1 les impose. `produit.md` §5, l.127 : le message est « le même pour tous ceux qui ont la même chose à découvrir » et annonce « seulement ce qui attend vraiment ». Un texte unique « Qui avait dit quoi ? » envoyé à qui n'a qu'un vote enfreindrait E1. La liste actuelle compte déjà six textes pour « le » message (`jeu/src/contrat.ts`, l.1071-1078).
- « Rien ne part à qui n'a rien à révéler » : fidèle. Le message de D-197 est « pour la révélation ». Sans révélation, c'est la lettre de D-077 point 3 qui continue de valoir, et aucune phrase vraie n'existe (E1).
- Le texte 5 (titres seuls) est le seul aux mots vraiment neufs. Il reste dans le cadre : les titres du dimanche comptent comme une révélation (`contrat.ts` l.703-708, `ceSoir: 'titres'` ; D-122 point 1).
- L'option à trois textes d'UX (« 18h. La révélation t'attend. ») n'a pas à être posée : elle ferait perdre la question que D-014 a validée.

**Ce qu'il faut quand même faire :**
- Inscrire au journal, par délégation (D-102 point 1) : « D-197 point 4, "un texte" : lu comme une forme de message, cinq textes, et aucun envoi à qui n'a rien à révéler. »
- Montrer les cinq textes au porteur mot pour mot (circuit, étape 6 ; précédent D-014, où il a refusé lui-même une formule du message). Il peut les renverser.

## 2. Les changements d'écran : hors de D-197 ? au porteur ou par délégation ?

**D-197 point 4 couvre** l'annonce de la veille et le message. Le point 5 lance « les mots et le code du soir sans texte », sans lister d'écrans. Les corrections de phrases fausses sont donc **hors de la lettre de D-197 point 4** (Front-end le dit aussi : « D-197 ne les couvre pas »).

**Toutes peuvent se décider par délégation (D-102 point 1)**, inscrites au journal, puis dites au porteur en une ligne. Raisons : aucune ne relève de D-102 point 3 ; aucune ne change une règle du jeu ; chacune ne joue que dans l'état « soir sans texte » ; précédent : D-116 a retouché les mêmes écrans de D-014 par délégation (« Rien ici ne relève de D-102 point 3 »).

| Changement | Ce qu'il touche | Statut de ce qui est touché | Voie |
|---|---|---|---|
| Ligne d'annonce dans la carte du soir (veille) | D-116 point 2 g, D-014 (2.5) | Couvert par D-197 point 4 | Délégation ; mesure D-112 |
| « Pas de nouveau texte, cette fois. » le jour même | Étend « la veille » de D-197 | Interprétation raisonnable (Juridique disait « la veille ou le jour même ») | Délégation |
| « Pas de nouveau texte à 18h » à la place du compte à rebours | D-115 point 5 (« Nouveau texte à 18h, dans … »), E1, `produit.md` l.105 | Délégation | Délégation. « Aucune question les soirs Nouveau texte » (D-116 2 g) tient |
| « – » sur Répondre | D-104 point 2 ; D-038 (l'état « rien » ne valait que pour « rien à deviner ») | D-038 : porteur, déjà remplacé par D-104 point 2 | Délégation : état nouveau, à dire |
| « Pas de texte » sous le rond de 18h | D-116 point 2 a | « Révélation » vient du porteur et ne bouge pas ; « Nouveau texte » est un mot d'équipe (D-115 point 5) | Délégation |
| Frise + ligne « Rien à répondre… » sur l'attente | D-116 point 2 g | La frise au-dessus de la carte est déjà la règle (« Sous la frise, une carte du soir ») ; la ligne est un **ajout**, pas une correction | Délégation, mais à dire : D-116 2 g est né de « Il y a beaucoup de texte et c'est un peu lourd » |
| 2.7f : texte de fin et « Jouer » → « Continuer » | D-014 (maquette 2.7f) | Porteur | Délégation, **après correction** (écart A ci-dessous) |
| « Rien à deviner : pas de texte hier. » | `produit.md` §5 l.140-141 (D-011), D-014 (1.12, 5.12) | Porteur ; c'est un ajout, rien n'est retiré | Délégation |

Deux réserves de statut : un dépassement de hauteur irait au porteur, une exception à la fois (D-112 point 3) ; et rien ne part en ligne avant la réponse d'Apple (D-197 point 5, D-163).

## 3. La pause (D-029) et « jamais montrer qui n'a pas répondu » (D-065 point 1)

**Les deux tiennent.**

- **D-029.** Aucun des cinq textes ne parle d'absence. Le silence un soir vide suit une règle commune à tous (rien à révéler, donc rien), pas une règle de la pause. Avant D-197, personne ne recevait rien ce soir-là (D-077 point 3) : le joueur en pause ne perd rien. À inscrire comme précision : « D-029 vaut les soirs où un message existe pour ce joueur selon E1. »
- **Phrase à corriger** (hors sources) : « C'est aussi le cas d'un joueur en pause, pour qui rien ne se révèle. » Rien dans les sources ne dit qu'un joueur en pause n'a jamais rien à révéler ; `formeMessage18h` (`jeu/src/regles/cercle.ts` l.75-82) ne teste que les cartes et la réponse au texte révélé. À coller : **« Un joueur en pause suit la même règle que tous : s'il a quelque chose à révéler, il reçoit le texte qui convient ; sinon, rien ne lui part. Aucun texte ne parle d'absence (D-029). »** Back-end confirme si un joueur en pause peut avoir des cartes.
- **D-065 point 1.** « Rien à deviner : pas de texte hier. » dit une cause commune à tous. Le « – » de Répondre et la ligne « Rien à répondre… » sont les mêmes pour tous. « Hugo et Inès ont déjà joué. » garde la règle « jamais qui n'a pas joué » (D-116 2 g, E10). Le champ serveur est le même pour tous (Front-end). Rien ne fuit.
- D-010 point 3 (aucune relance) tient : le nouveau message est le message du jour, pas un rappel.

## 4. Vocabulaire

- **« texte », « révélation », « Nouveau texte », « s'ouvre »** : conformes (D-115 point 5, D-116 2 a, D-077 point 3). Pas de « question » pour « tension » ; « la question d'aujourd'hui » est le mot validé du message, et UX le retire là où il serait faux.
- **Glissement** : trois formes pour la même chose, « Pas de nouveau texte » (carte, fin, annonce), « Pas de texte » (frise), « pas de texte hier » (bandeau). « Pas de texte » sous le rond se défend par la place (12 signes). En revanche VoiceOver n'a pas cette contrainte. À coller : **VoiceOver : « Pas de nouveau texte à 18h. »** au lieu de « Pas de texte à 18h. », comme la carte.
- « Soir vide », « jour de jeu » : mots de travail, absents des écrans. Rien à corriger.
- « Cette fois » est justifié par « le mot dit que c'est une exception » ; le tableau 3.5 l'affiche pourtant deux soirs de suite (jeudi et vendredi). À faire relire par UX, pas une incompatibilité.

---

## Écarts et corrections prêtes à coller

**A. Contradiction interne : « Jouer » devient « Continuer » (3.2).**
Livrable : « Sans manche à deviner, "Jouer" mène à un écran où il n'y a rien à faire. » Or le soir vide ordinaire, une manche attend : Front-end, partie 3, « Deviner marche, sur le texte de mercredi », et le tableau 3.5 d'UX lui-même (vendredi : « Deviner »). « Jouer » n'est faux que sans manche. Correction :
**« "Jouer" reste quand une manche est à deviner. Il devient "Continuer" seulement quand il n'y a ni manche à deviner ni texte à répondre. »**
Cela réduit aussi l'écart à la maquette 2.7f (D-014).

**B. Contradiction interne : le bouton « Recevoir le message de 18h » un soir où rien ne part.**
Partie 2 : « Si rien ne se révèle pour un joueur, rien ne lui part. » Partie 1 et D-116 2 g : la carte garde le bouton, puis « C'est fait. À 18h. ». Pour ce joueur, ce soir-là, « À 18h » est faux. Le livrable n'en dit rien. À trancher par UX avant le Vérificateur ; à ajouter au moins aux limites :
**« Un soir où rien ne lui part, un joueur qui touche "Recevoir le message de 18h" lit "C'est fait. À 18h." sans rien recevoir ce soir-là : à traiter. »**

**C. Statut inexact : l'origine des textes du message.**
Livrable : « ce sont les textes validés par le porteur (D-014) ». D-014 ne valide que la forme des cartes et la phrase du dimanche. La forme du vote (« Adopté ou rejeté ? La réponse t'attend ») vient de D-180 (n° 11), dite validée avec D-183 (`decisions.md` l.4416). Le texte 5 n'a aucun antécédent. Correction :
**« Les textes 1 et 3 sont ceux de D-014, les textes 2 et 4 ceux de D-180, sans ", et la question d'aujourd'hui". Le texte 5 est neuf. »**

**D. Statut inexact : « D-197 point 4 : appliqué ».**
Seuls l'annonce et le message l'appliquent. Correction, dans « Décisions antérieures touchées » :
**« D-197 point 4 : appliqué pour l'annonce et le message. Les corrections de la partie 3 sont hors de sa lettre : proposées par délégation (D-102 point 1), à inscrire au journal et à dire au porteur. »**

**E. Portée de l'annonce, non dite.**
D-197 : « annoncé dans le jeu la veille ». Le livrable ne la montre que sur l'écran d'attente, donc après avoir répondu. Qui ne répond pas le mercredi ne la voit pas. Interprétation raisonnable (un seul bandeau sur Répondre), mais à écrire dans les limites :
**« L'annonce n'est vue que par qui a répondu ce jour-là. Les autres l'apprennent le soir même, par le message ou par la carte. »**

**F. Documents à aligner, non listés par le livrable.** `docs/produit.md` l.132 (« aucun message ne part »), l.105 (compte à rebours), l.134 (pause), l.140-141 (rien à deviner) ; E1 ; `CONTRAT.md` 2.8, 2.13, C8 (cités par Front-end).

**Lignes rouges** : aucune touchée. Un message par jour, rien de dévoilé, personne de nommé, aucune relance. D-122 tient (un dimanche sans révélation : ni message, ni phrase). D-112 : à mesurer, comme le livrable le dit.

**Hors sources, laissés tels quels (hypothèses raisonnables)** : « la veille » lue en jour de jeu ; l'annonce sur deux jours de jeu ; « en préparation » (promet un texte, UX le signale) ; l'annonce absente des soirs vides suivants.

## Ce qui doit aller au porteur

Aucun QCM. À dire, en français courant, sans codes (D-082) :
1. Les cinq textes du message, mot pour mot, et « personne ne reçoit rien s'il n'a rien à découvrir ce soir-là ».
2. La liste des phrases d'écran corrigées par l'équipe, en une ligne chacune, renversables.
3. Pendant un temps, seul Chrome aura l'annonce ; l'iPhone gardera des phrases fausses jusqu'à la nouvelle application. Le livrable écrit « c'est le porteur qui prévient ses proches » : c'est une tâche qu'on lui donne, il doit le savoir (Front-end : « C'est au porteur de dire si c'est acceptable »). À joindre à l'annonce de la mise en ligne.
4. L'annonce peut être démentie par un import tardif, tant que le calendrier n'est pas figé (Back-end, Contenu).
5. Si la ligne de la carte fait défiler un écran : exception à lui présenter (D-112 point 3).

## Décisions antérieures touchées

D-197 point 4 (lecture à inscrire) ; D-077 point 3 et E1 (déjà modifiés par D-197) ; D-014 (2.5, 2.7f, 1.12, 5.12, liste des messages) ; D-180 (forme du vote) ; D-038, D-104 point 2, D-116 points 2 a et 2 g ; D-115 point 5 ; D-029 (précision) ; `produit.md` §5. Tenues : D-065 point 1, D-010 point 3, D-122, D-078 point 2, D-102 point 3.

## Limites

- Visée de 12 minutes : j'ai lu les décisions citées et leurs voisines (D-102, D-115 point 5, D-180, D-195 à D-197), les extraits de `produit.md` §5, et trois fichiers de code pour vérifier des citations. Je n'ai pas relu `decisions.md`, `projet.md` ni `vision.md` en entier, ni D-110 point 3 et D-114 dans leur texte.
- Non vérifié : si un joueur en pause peut avoir des cartes (écart du point 3) ; la maquette 2.7f elle-même.
- Aucun fichier interdit ouvert, aucun fichier écrit.
