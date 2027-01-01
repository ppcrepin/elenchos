<!-- Cohérence, 1er janvier 2027 : D-202, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : compatible avec réserves.** Le statut « par délégation » tient. Aucune ligne rouge touchée. Rien dans D-202 ne révèle une tension, un sujet ou la tension d'un jour. Sept corrections, dont trois de fond (R1 à R3).

Lu : D-202 en entier, D-075, D-077, D-102, D-110, D-125, D-163, D-164, D-166, D-181, D-196 à D-201, et les trois rapports sources. Non relus faute de temps : `docs/projet.md` et `docs/vision.md` en entier, le reste du journal.

## DÉCISIONS MODIFIÉES

### Signalées par le livrable
- D-166 point 3 (point 2) : signalée, mais sous-décrite (R1).
- D-198 point 8 (point 6) : signalée de fait (« la phrase prévue … devient … »), sans le mot « modifie ».

### Non signalées ou mal nommées

**R1. Point 2 : ce n'est pas l'heure qui change, c'est l'échéance, de deux jours.**
- Livrable : « La règle d'exploitation de D-166 point 3 change d'heure ».
- Source, D-166 point 3 : « S'il s'ouvre plus tard que le soir même : rien à faire. S'il s'ouvre le soir même : l'import doit être fini avant 18h, ou la version part après 18h30 avec ce texte déclaré sauté ».
- Écart : avec le gel, ces deux phrases sont fausses. Un texte nouveau pour ce soir est sauté à toute heure du jour de jeu. Un texte pour demain soir l'est aussi quand ce soir a un texte.
- Correction, à coller en tête du point 2 : « **La règle d'exploitation de D-166 point 3 change d'échéance** (modifie D-166 point 3, règle que l'équipe se donne ; remplace ses deux phrases « S'il s'ouvre plus tard que le soir même : rien à faire » et « S'il s'ouvre le soir même : l'import doit être fini avant 18h, ou la version part après 18h30 avec ce texte déclaré sauté » ; le reste de D-166 point 3 tient) : ».

**R2. Point 1 : le gel étend la définition du texte sauté, sans le dire.**
- Livrable : « sauté : rangé, jamais servi, comme un jour ouvert vide (D-075, D-164) ».
- Sources : D-164 point 1, « un texte sauté (un texte nouveau placé à un jour déjà ouvert, que personne ne lira) » ; D-077 point 3, « C30 : un jour ouvert sans texte est sauté ». Le rapport Back-end le dit : « C30 : étendu par le gel », « règle des sautés étendue ».
- Écarts : un sauté peut désormais être un texte dont le jour n'est pas ouvert. Et le renvoi à D-075 est inexact : la règle du jour ouvert sauté est dans D-077 point 3, qui applique D-075.
- Correction : « …est sauté : rangé, jamais servi, comme un texte placé à un jour ouvert (D-077 point 3, C30 ; D-164 point 1). **Étend la définition du texte sauté de D-164 point 1** (« placé à un jour déjà ouvert ») à un texte placé sur un soir figé, pas encore ouvert, et étend C30 (D-077 point 3, arbitrage à ratifier). Tout le reste de D-164 point 1 vaut pour lui : il ne compte dans aucune fenêtre des formes, il compte dans les règles jugées sur le lot entier, il n'est jamais choisi pour son effet sur un compte. »

**R3. Point 4 : « deux lectures » sont deux écarts à la lettre.**
- Livrable : « Deux lectures de D-198 point 2 ».
- Source, D-198 point 2 : « La lecture du jour est gardée de façon à survivre à un redémarrage » ; « si la lecture de ce qui attend un joueur échoue, rien ne lui part ».
- Écarts : (a) aucune lecture n'est gardée. Après un redémarrage, si la base ne répond pas, le soir est « inconnu » et un soir ordinaire peut rester muet jusqu'à 18h30, ce que D-198 point 2 voulait éviter. (b) un message peut partir plus tard le même soir. La revue (constat 6) parle de choses qui « changent une décision ».
- Correction du titre du point 4 : « **Deux écarts à la lettre de D-198 point 2, dans son sens** (Back-end ; la revue les juge bons ; modifie D-198 point 2 sur ces deux phrases) ». À ajouter à la fin de (a) : « Limite : après un redémarrage, si la base ne répond pas, le serveur n'a aucune lecture du jour ; rien ne part tant qu'il ne sait pas, jusqu'à 18h30. »
- Corriger de même le titre de l'entrée : « …et deux écarts à la lettre de D-198 ».

## CONTRADICTIONS INTERNES

**R4. Point 1 contre point 3.**
- Livrable, point 1 : « L'annonce … ne peut donc plus être démentie par un import. » Point 3 : « un retrait qui vide ce soir défige demain soir ».
- Écart : dans ce cas rare, demain soir a déjà été annoncé vide et un import avant 17h30 peut lui donner un texte. Seule la consigne du point 3 le ferme, pas le code. Le rapport Back-end le range dans ses limites.
- Correction, point 1 : « …ne peut donc plus être démentie par un import, sauf dans le cas rare du point 3, que seule une consigne ferme. »

**R5. Point 6 contre point 2.**
- Livrable, point 6 : « un soir vide ne se rattrape que jusqu'à l'avant-veille à 17h30 ». Point 2 : « Dans une série de soirs vides, le deuxième n'est figé que quand il devient « ce soir » ».
- Écart : la phrase au porteur n'est vraie que pour le premier soir vide d'une série. Les suivants se rattrapent jusqu'à la veille à 17h30.
- Correction de la phrase au porteur : « Une fois annoncé, un soir sans nouveau texte le reste : pour l'éviter, le texte doit être en ligne avant 17h30 l'avant-veille (la veille, pour les soirs suivants d'une série). » Même retouche à la « Conséquence » du point 2.

**R6. Point 6, dernière phrase.**
- Livrable : « Le reste ne lui est pas dit … Il peut revenir sur chacune (D-102 point 1). »
- Écart : on ne renverse pas ce qu'on ne sait pas. D-102 point 1 : la décision « est dite au porteur après coup, en une ligne ». Précédent admis : D-166 point 5 ne dit au porteur qu'une ligne et garde la règle d'exploitation pour l'équipe.
- Correction : « Le reste est de l'exploitation de l'équipe et ne lui est pas détaillé (précédent : D-166 point 5) ; la ligne ci-dessus lui suffit pour revenir sur le gel (D-102 point 1). » Voir aussi R8.

## RENVOIS

**R7. Point 3 : D-125 ne dit pas cela.**
- Livrable : « Elle s'ajoute à D-125 (rien de 17h30 à 18h30). »
- Source, D-125 point 1 : « jamais de retour en arrière entre 17h30 et 18h30 ». La règle des mises en ligne est D-102 point 2 (« Jamais entre 17h30 et 18h30 »), citée ainsi par D-166 point 3.
- Correction : « Elle s'ajoute à « jamais entre 17h30 et 18h30 » (D-102 point 2, mises en ligne ; D-125 point 1, retours en arrière) : seul le quart d'heure de 17h15 à 17h30 est nouveau. »

Renvois vérifiés et justes : D-102 point 1 ; D-163 et D-181 point 6 (même formule que D-196 à D-201) ; D-164 point 3 (retrait urgent) ; D-198 points 4, 7 et 8 ; D-196 (question du rythme) ; revue constat 3 ; C3 ; C21. Point 5 fidèle aux constats 1, 7 et 8, avec deux imprécisions :
- « une ligne par soir » : la source dit « une ligne par soir et par file », et pour le calendrier « une par jour avant » le créneau. Ajouter « et par file ».
- « un retrait urgent mis en ligne à 17h55 sur un ancien serveur encore actif » se lit mal. Correction : « un retrait urgent mis en ligne à 17h55, l'ancien serveur tournant encore à 18h avec une lecture de 18h qui échoue : il garde sa lecture d'avant le retrait et peut faire partir le message d'un soir ordinaire ».

## STATUT

Le statut par délégation tient.
- Aucune règle du jeu ni la promesse n'est touchée (D-102 point 3, D-110 point 3). Le gel sert le choix du porteur, « annoncé dans le jeu la veille » (D-197 point 4).
- D-166 point 3 est déjà « une règle que l'équipe se donne ». D-198 est lui-même par délégation.
- Rien ne touche D-075 point 2 ni D-102 point 2 : le point 3 ajoute une contrainte, il n'en lève aucune.
- D-201 point 6 tient (le code en ligne avant le premier soir vide), mais D-202 ne le rappelle pas. À ajouter au point 7 : « Échéance : en ligne avant le premier soir vide (D-201 point 6). Une fois le gel en ligne, le lot qui doit sauver un soir part avant 17h30 l'avant-veille : les dates de D-201 points 3, 4 et 6 se lisent avec cette avance. »

## CE QUI DOIT ÊTRE DIT AU PORTEUR

**R8. Une ligne manque (D-102 point 1, D-198 point 8).**
- Livrable, point 1 : « un retrait urgent … peut encore vider un soir qui avait un texte, sans annonce ».
- Source, D-197 point 4, décision du porteur : « Un soir sans nouveau texte est annoncé dans le jeu la veille ». C'est une exception à son choix ; D-198 point 8 lui dit déjà « la portée de l'annonce ».
- Correction, à ajouter au point 6 : « S'y ajoute une ligne : un texte retiré en urgence pour une erreur de fond peut laisser un soir sans texte, sans annonce la veille. »
- Le reste de D-198 point 8 tient. Aucun message de `docs/etape-6/message*.md` ne contient encore la phrase remplacée : rien n'est à rectifier auprès de lui.

## LIGNES ROUGES

Aucune touchée. Un point de vigilance, bien rangé : le nombre « rien à révéler » au journal. D-202 l'envoie à Juridique « sans urgence » ; ni le point 7 ni D-075 n'en font un préalable à la mise en ligne. Hypothèse raisonnable, à écrire : « non bloquant pour la mise en ligne ».

## RIEN NE RÉVÈLE UNE TENSION, UN SUJET OU UN JOUR

Vérifié. D-202 ne nomme aucune tension, aucun sujet, aucun rang. Les jours de l'exemple (mardi à vendredi) sont ceux de l'exemple de D-198 point 4. Correction de prudence, comme dans D-166 (« Les exemples sont inventés ») : écrire « Exemple inventé : ».

À surveiller hors de D-202 : la revue de code (partie 3) cite des dates et un identifiant tirés des tests (« T14 au 2 janvier », « les trois sautés du 31 décembre »). Ce sont des données de test d'après le rapport ; je ne l'ai pas vérifié, les fichiers de tests n'étant pas dans mon périmètre. À ne pas recopier dans un message au porteur.

## VOCABULAIRE

Rien à corriger. « soir vide », « soir sans texte » et « soir figé » alternent, comme dans D-197 et D-198.

## HORS SOURCES

Hypothèses raisonnables, à laisser :
- « pour un tel lot » (point 3) : lecture de Back-end (« un texte dont le sort dépend de l'heure exacte ») de la ligne de la revue (« un texte dans les deux soirs à venir »). `FORMAT.md` garde la formule de la revue ; les deux disent la même chose.
- « écrit dans `jeu/textes/FORMAT.md` » (point 3) : vrai sur la branche `d198-soir-sans-texte` seulement. Le `FORMAT.md` du dépôt principal ne contient ni le gel ni la répétition. Ajouter « (sur la branche) ».
- L'exemple « import mardi à 17h45 » tombe dans le créneau interdit par D-102 point 2. Il illustre un redémarrage (« l'heure qui compte est celle de l'import », D-166 point 3), pas une heure permise. Ajouter : « (heure donnée pour l'exemple ; D-102 point 2 tient) ».

Inventions : aucune.

Non repris par D-202, sans conséquence pour le journal : la taille fixe de `POST /api/repondre` (8 à 9 Kio), la place des champs pour Front-end, les tests du constat 4.

## Décisions antérieures touchées

D-166 point 3 (modifiée), D-164 point 1 et D-077 point 3 / C30 (étendues, à dire), D-198 points 2 et 8 (modifiées, à dire comme telles). Tenues : D-075 point 2, D-102, D-110 point 3, D-125, D-197 point 4, D-198 points 4 et 7, D-201 point 6.

## Limites et doutes

- Je n'ai pas lu le code : la logique du gel est jugée sur les rapports. J'ai rejoué l'exemple du point 2 à la main : il tombe juste.
- R4 repose sur ma lecture du cas rare (le soir défigé avait déjà été annoncé). Le rapport Back-end écrit « sans avoir été annoncé », ce qui ne colle pas avec la fenêtre d'annonce de D-198 point 4 : à faire confirmer par Back-end.
- À tester avec de vraies personnes : rien de nouveau ; les deux questions du rapport Back-end restent.

Fichiers : `docs/decisions.md` (D-202, lignes 4809 à 4819) ; `docs/etape-6/rapports/soir-sans-texte-backend.md` ; `docs/etape-6/rapports/soir-sans-texte-revue-de-code.md` ; `docs/etape-6/rapports/soir-sans-texte-corrections-backend.md` ; `jeu/textes/FORMAT.md`.
