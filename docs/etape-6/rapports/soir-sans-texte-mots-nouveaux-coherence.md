<!-- Cohérence : les mots nouveaux du soir sans texte (extension de D-198 point 5), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**VERDICT : compatible avec réserves.** Les mots sont bons et rien ne contredit le journal. Les réserves portent sur ce que l'entrée doit dire, pas sur le code.

Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` (délai de 8 minutes), ni repassé les lignes rouges du §9 une par une. J'ai lu D-198 en entier, D-202, D-065, D-102, D-163, les titres du journal, le rapport d'UX, `-corrections-frontend.md` (lignes 14 à 65), `-corrections-frontend-2.md`, des extraits de `-revue-de-code-2.md`, et le code des trois fichiers de mots et des deux écrans. Aucun fichier interdit n'a été ouvert.

## 1. Mots au signe près : fidèles

Comparés au rapport d'UX, partie 2 et partie 3 :
- `REPONDRE.message.refuseSansRendezVous` (`repondre.js` l. 117) : identique, « › » et apostrophes courbes compris.
- `WEB.message.refuseSansRendezVous`, `refuseIconeSansRendezVous`, `impossibleSansRendezVous` (`textes-web.js` l. 95, 96, 101) : identiques, « ⓘ » compris.
- `R.fin.rienSansTexte` (`revelation.js` l. 70) : « Pas de nouveau texte pour l’instant. », avec `C.boutons.continuer` : identique.
- Condition : celle de `abonneSansRendezVous` (`ecrans/repondre.js` l. 644, `seul`), comme UX le demande. Le dimanche des titres seuls et le vote sans cartes gardent la phrase longue.

## 2. Décisions modifiées

Signalées par le livrable :
- D-198 point 5 : la liste des phrases corrigées s'allonge. Le statut « par délégation » tient (D-102 point 1) : aucun de ces mots ne touche la promesse ni la vision (D-102 point 3).
- D-014, maquette 2.7f : la fin seule passe de « Jouer » à « Continuer » dans ce seul état. UX le dit ; l'entrée doit le redire.

Non signalées : aucune trouvée. Je n'ai pas retrouvé l'entrée qui a validé les phrases du refus d'origine. UX cite D-117 point 2 a et D-094 point 2 comme tenues ; je ne les ai pas relues.

## 3. Promesses fausses

- Les quatre phrases du refus : aucune promesse, elles ne font que couper.
- « Pas de nouveau texte pour l’instant. » : ne promet pas de date. « Pour l'instant » est la formule retenue par D-198 point 5 (« Rien à répondre pour l’instant. »). Compatible.
- **Le repli, lui, ramène des phrases fausses.** Le brief dit « la phrase d'avant revient ». Dans le code, ce sont exactement les phrases que D-198 point 5 déclare fausses ce soir-là :
  - « Ouvre Elenchos après 18h pour la révélation. » (`ditApresLeToucher`, l. 426) ;
  - « C’est fait. À 18h. » ;
  - « Nouveau texte à 18h, dans … » (l. 639-640) ;
  - « Et maintenant, la question d’aujourd’hui. » avec « Jouer » (`ecranFin`, l. 867-876).
  
  C'est acceptable : c'est le temps d'un chevauchement, dans Chrome seul, et c'est la même limite que D-198 point 6 accepte pour l'iPhone. Mais l'entrée doit l'écrire comme une limite, pas comme un repli neutre.

## 4. Corrections

1. **L'entrée nomme le repli pour ce qu'il est** : une phrase fausse, brièvement, plutôt qu'une ligne vide. Voir le texte proposé, point 3.
2. **L'entrée dit « touche D-014 (2.7f) dans ce seul état »** pour la fin seule, comme D-198 point 5 le fait pour ses phrases.
3. **L'entrée reprend D-198 point 6 et D-163** : les cinq chaînes arrivent dans Chrome par le serveur, sur iPhone avec une version relue par Apple ; rien ne part en ligne avant la réponse d'Apple (D-198 point 7).
4. **L'entrée ajoute une ligne aux messages de D-198 point 8** (D-082, sans codes). Proposition : « Un soir sans nouveau texte, si tu refuses le message, le jeu ne te dit plus d'ouvrir Elenchos après 18h. » Le repli est de l'exploitation : il n'est pas détaillé au porteur (précédent : D-202 point 6).
5. **Compte exact** : UX écrit « trois à quatre phrases ». Il y en a quatre, plus la fin seule : cinq chaînes. L'entrée dit cinq.
6. **Rapport à aligner** : `soir-sans-texte-ecrans-corrections-frontend-2.md`, constat 6, dit que la fin seule et les autres mots nouveaux « n'ont pas de repli. Je ne l'ai pas étendu sans brief ». Le code de l'arbre a ce repli (`ecrans/revelation.js` l. 865-868, `ecrans/repondre.js` l. 636-643). Aucun des rapports cités ne décrit cette extension : il faut le rapport qui la couvre, ou une note, avant l'inscription.
7. **Réserve laissée au Vérificateur** : « Tu peux jouer quand même. » s'affiche sous « Rien à répondre pour l’instant. ». Ce n'est pas une promesse de texte, mais elle peut se lire « il y a quelque chose à jouer maintenant ». UX l'a signalé et donne un repli (`WEB.reglages.messageImpossible`). Ce n'est pas une incompatibilité.

## 5. Vocabulaire

Rien ne glisse : « texte », « révélation », « message de 18h » sont ceux du projet. « Rendez-vous » n'existe que dans les noms de clés, jamais à l'écran. D-065 point 1 tient : aucune de ces phrases ne montre qui n'a pas répondu.

## 6. Texte proposé pour le journal

Le numéro est à vérifier : la dernière entrée que j'ai vue est D-205.

> ### D-206 — Le soir sans texte : cinq phrases de plus et le repli des mots d'avant · Décidé par délégation (D-102 point 1), 2 janvier 2027, renversable
> 1. **Étend D-198 point 5, à la même condition que « C’est fait. » sans « À 18h. »** (la carte dit « Pas de nouveau texte à 18h. » seule) : les quatre phrases du refus du message perdent « Ouvre Elenchos après 18h pour la révélation. », rien n'est ajouté (mots : UX, `rapports/soir-sans-texte-phrase-du-refus-ux.md`, partie 2 ; clés `refuseSansRendezVous` sur iPhone, `refuseSansRendezVous`, `refuseIconeSansRendezVous`, `impossibleSansRendezVous` dans Chrome).
> 2. **La fin seule** (rien à révéler et aucun texte au dernier 18h) dit « Pas de nouveau texte pour l’instant. » avec « Continuer » : touche D-014 (2.7f) dans ce seul état, sans rien retirer en dehors.
> 3. **Repli** (Chrome, pendant le chevauchement d'une mise en ligne) : un écran nouveau qui reçoit un ancien fichier de mots affiche la phrase d'avant, ou rien si l'état n'existait pas. Limite : cette phrase d'avant est une de celles que D-198 point 5 dit fausses ce soir-là ; retenu : une phrase fausse un instant plutôt qu'une ligne vide.
> 4. **Tient** : D-198 point 6 (Chrome par le serveur, iPhone avec une version relue par Apple), D-163 et D-198 point 7 (rien en ligne avant la réponse d'Apple), D-065 point 1. Dit au porteur dans les messages de D-198 point 8, une ligne, sans codes (D-082) ; le repli ne lui est pas détaillé (précédent : D-202 point 6). Relu par Cohérence (compatible avec réserves) ; le Vérificateur reste à passer, dont « Tu peux jouer quand même. ».

## 7. Décisions antérieures touchées

D-198 point 5 (étendue), D-198 point 8 (une ligne de plus au porteur), D-014 maquette 2.7f (touchée dans un seul état). Tenues : D-198 points 6 et 7, D-202 point 6, D-065 point 1, D-082, D-163.

## 8. Limites et doutes

- Lecture partielle des sources, dite en tête.
- Je n'ai lancé aucun test. Les chiffres des rapports ne sont pas vérifiés.
- La revue de code 2 cite la condition aux lignes 617 et 650 ; je la lis à la ligne 644. L'arbre a sans doute bougé depuis la revue, ce qui rejoint la correction 6.
- À tester avec de vraies personnes : après un refus un soir vide, le joueur comprend-il qu'il devra ouvrir le jeu de lui-même les soirs suivants (doute d'UX, que je reprends) ; « pour l'instant » se lit-il « pas ce soir » ou « plus jamais » (même test que D-198 point 7).

Fichiers :
- docs/decisions.md
- docs/etape-6/rapports/soir-sans-texte-phrase-du-refus-ux.md
- docs/etape-6/rapports/soir-sans-texte-ecrans-corrections-frontend.md
- docs/etape-6/rapports/soir-sans-texte-ecrans-corrections-frontend-2.md
- docs/etape-6/rapports/soir-sans-texte-ecrans-revue-de-code-2.md
- (scratchpad) wt-soir-ecrans/jeu/public/textes/repondre.js
- (scratchpad) wt-soir-ecrans/jeu/public/textes/revelation.js
- (scratchpad) wt-soir-ecrans/jeu/web/textes-web.js
- (scratchpad) wt-soir-ecrans/jeu/public/ecrans/repondre.js
- (scratchpad) wt-soir-ecrans/jeu/public/ecrans/revelation.js
