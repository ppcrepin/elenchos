<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# « Qui, durée, droits » et D-139 : le rapport du Vérificateur (seconde passe)

Fichiers relus : `docs/etape-6/mots-jeu-entier.md` (partie 10 en entier ; parties 0, 6.2, 6.3, 12, 13, 17.1, 17.7, 17.8) et `docs/decisions.md` (D-139 en entier ; D-121 ; D-117 points 1 f, 1 g et 8).

## Verdict

**OK avec corrections mineures.** La partie 10 peut être posée telle quelle. Les corrections portent sur ce qui l'entoure : une partie non alignée sur D-139 (6.3), deux phrases de D-139, et le statut de la question des 12 mois.

**Note de clarté : 7,5/10** (5/10 à la première passe). Le mode d'emploi se suit sans revenir en arrière et l'histoire est sortie en 10.7. Les cases de la table 10.6 restent longues.

## Réponses aux six questions

**1. Mes neuf corrections sont-elles faites ? Oui.**
- 1 (curseur), 3 (une seule variante de « Quitter »), 4 (`VUS.cercle_quitte`), 7 (repère par les premiers mots), 8 (« Avant »), 9 (coupe, e-mail, trois surfaces) : faites comme demandé.
- 2 (note des départs) : faite. Le compte de « quatre écrans » est remplacé par « à remesurer », et l'en-tête dit l'écart. C'est plus juste que ma proposition.
- 5 : remplacée par la ligne de Juridique, mot pour mot (comparée à `rapports/titres-cercle-quitte-juridique.md`, partie 1). Sa formule est meilleure que la mienne.
- 6 (table 10.6) : faite pour les six lignes de « Quitter », avec fichier, ligne et commit. Neuf lignes restent « Non relevé », avec une consigne claire pour l'intégrateur. Acceptable, sauf pour une ligne (correction 5).

**2. Prêt à être posé sans interprétation ? Oui pour la partie 10, non pour l'écran « Tout effacer ? ».** La partie 6.3 donne encore l'ancien texte, et la partie 12 y renvoie (correction 1).

**3. Une ligne promet-elle plus que le jeu ne fait ? Aucune, sous deux réserves déjà écrites.**
- Les six lignes de « Quitter » partent avec lui, et deux d'entre elles demandent l'interrupteur des cercles vides allumé. C'est dit dans le mode d'emploi et dans 10.6.
- La question des 12 mois (point 6).
- Je laisse, comme lectures raisonnables : la marque (« Si tu as quitté un cercle… »), « quatre semaines environ » à côté de « 35 jours », et la question des membres en pause dans « quelqu’un ».

**4. D-139 dit-il juste ce qu'il modifie de D-117 point 1 g ? Oui.** Comparé mot à mot : « Dans chaque cercle, » s'ajoute, le « y » part, « tant que quelqu’un y est encore » s'ajoute, le reste tient. La raison du point 1 g, à moitié caduque, est nommée. Deux défauts ailleurs dans l'entrée : le point 4 se contredit (correction 2) et il manque un « À aligner » (correction 1).

**5. La ligne à dire au porteur est-elle juste ? Non, à corriger avant de la dire** (correction 3). Elle laisse croire que l'écran « Quitter », dont il vient de fixer les mots, change.

**6. La question des 12 mois bloque-t-elle la pose ? Non.** Elle ne touche que la vérité du texte dans un cas futur.
- L'effacement après 12 mois n'est pas construit. L'en-tête de `jeu/src/base/menage.ts` (l. 31 à 33) le dit : « Ce qu'il ne fait pas : l'effacement après 12 mois d'inactivité […] à construire avant la première échéance, douze mois après le premier compte ». `jeu/src/base/carte.ts` (l. 75) dit « pas encore déclenché ».
- Interrupteur allumé, la passe quotidienne du ménage efface « tout cercle sans membre » (D-117 point 8). Le texte tiendrait donc quelle que soit la cause du vide.
- C'est une condition de construction pour plus tard, pas une vérification avant l'intégration (correction 4).

## Les huit contrôles, en bref

1. **Exactitude** : partie 10 conforme aux sources relues. Écarts hors d'elle : corrections 1 et 6.
2. **Décisions modifiées** : D-117 point 1 g, dit par D-139. Rien de non dit.
3. **Décisions écartées réintroduites** : rien à signaler. La variante B n'est plus que « pour mémoire ».
4. **Lignes rouges** : rien à signaler.
5. **Sur-promesses** : corrections 2 et 5.
6. **Clarté** : voir la note.
7. **Format** : la ligne au porteur (correction 3). Aucun QCM dû.
8. **Niveau d'exigence et circuit** : Juridique, UX et Cohérence sont passés. Aucune mesure de l'écran « Tout effacer ? » n'existe : D-139 point 3 la demande, c'est juste.

## Corrections

**1. La partie 6.3 donne encore l'ancien texte de « Tout effacer ? ». À faire avant de poser cet écran.**
- Texte actuel (6.3, l. 287) : « Le texte devient : « […] Tes titres passés y restent, sous « un ancien membre ». Un Pas de Côté, lui, est effacé. » »
- Texte proposé : « Le texte devient (D-139 point 3, qui modifie la lettre de D-117 point 1 g) : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé. » Il part dans la même version que « Quitter ». À mesurer en 375 × 667, sur iPhone et dans Chrome. »
- Dans la même puce, « Les deux écrans de confirmation disent alors les titres avec les mêmes mots (Cohérence) » devient : « Les deux écrans gardent « titres passés » et « sous « un ancien membre » » ; « Quitter » dit le cercle vide par sa propre ligne. »
- Partie 12, l. 791 : « la variante de `effacer.texte` (partie 6.3), retenue, en phrases courtes » devient « `effacer.texte` dans la forme de D-139 point 3 (partie 6.3) ; la ligne `effacer.pasDeCote` ne s'affiche plus ».
- Partie 13, l. 830 : ajouter « , dans la forme de D-139 point 3 ».
- Mode d'emploi de la partie 10, l. 408, ajouter à la fin : « La confirmation « Tout effacer ? » (6.3 ; D-139 point 3) part dans la même version. »
- D-139, ajouter après le point 7 : « **À aligner** : `docs/etape-6/mots-jeu-entier.md`, parties 6.3, 12 et 13 ; `docs/etape-6/sortie/juridique.md`, l. 172 et 196 ; `docs/etape-6/mots-etape2.md`, partie 16 (N14). »

**2. D-139 point 4 se contredit.**
- Texte actuel : « ces trois textes ne sont vrais qu'avec l'effacement des cercles vides allumé […]. « Tout effacer » efface déjà le cercle qu'il laisse vide (D-117 point 8) : la phrase de l'écran est donc vraie dès aujourd'hui. »
- Texte proposé : « **Condition** : la ligne de « Quitter » n'est vraie qu'avec l'effacement des cercles vides allumé (D-121, « Ce qui en découle »). Les deux textes de « Tout effacer » (points 2 et 3) sont vrais dès aujourd'hui, car « Tout effacer » efface déjà le cercle qu'il laisse vide (D-117 point 8). Ils deviendraient faux si « Quitter » partait sans l'interrupteur. Les trois textes partent donc dans la même version que « Quitter » et `EFFACER_LES_CERCLES_VIDES`. »

**3. La ligne à dire au porteur (D-139 point 7).**
- Texte actuel : « Quand on quitte un cercle ou qu'on efface tout, le jeu dira que ses titres restent dans le cercle « tant que quelqu'un y est encore ». »
- Trois défauts : l'écran « Quitter » ne le dira pas (il garde les mots du porteur, D-121 point 1) ; la ligne ne dit pas que c'est la suite de son propre choix ; « ses titres » n'a pas de sujet clair.
- Texte proposé : « Suite de votre choix d'effacer un cercle resté vide : la page des données et l'écran « Tout effacer ? » diront que les titres d'un joueur parti restent dans son cercle « tant que quelqu'un y est encore ». L'écran « Quitter » garde vos mots. »

**4. La question des 12 mois : la sortir du chemin de l'intégration.**
- Texte actuel (10.6, ligne « Tes droits ») : « **Ouvert, à vérifier par Back-end, avant l'intégration** : l'effacement après 12 mois sans ouverture efface-t-il, lui aussi, le cercle qu'il laisse vide ? Sinon, interrupteur éteint, […] ».
- Texte proposé : « **Ne bloque pas la pose.** L'effacement après 12 mois sans ouverture n'est pas encore construit (`jeu/src/base/menage.ts`, en-tête ; à confirmer par Back-end d'une lecture). Condition pour le jour où il le sera : il efface le cercle qu'il laisse vide, comme « Tout effacer ». À inscrire dans `docs/etape-6/sortie/echeances.md`. Interrupteur allumé, la passe quotidienne du ménage efface de toute façon tout cercle sans membre (D-117 point 8). »
- 10.7, dernière puce : « La question des 12 mois passe à Back-end, avant l'intégration » devient « La question des 12 mois devient une condition de construction de cet effacement (10.6) ».
- D-139 point 5, première puce, même sens : « l'effacement après 12 mois sans ouverture, quand il sera construit, devra effacer le cercle qu'il laisse vide. Ne bloque pas la pose : il n'est pas construit, et la passe du ménage, interrupteur allumé, efface tout cercle sans membre (D-117 point 8). »

**5. La règle « sinon, la ligne garde sa forme « Avant » » ne vaut pas pour les deux lignes « Si ton entrée s’arrête… ».**
- Le fait : sans l'écran du défi arrêté (17.2), « tu peux les effacer toi-même avant » est faux pour l'invité dont l'invitant part. La forme « Avant » porte les mêmes mots : y revenir ne répare rien. Ce cas n'existe qu'avec « Quitter ».
- Texte actuel (10.6, colonne « État ») : « Non relevé. »
- Texte proposé : « Non relevé. **À vérifier avant de mettre « Quitter » en ligne** : sans cet écran et son test, c'est « Quitter » qui ne part pas. Revenir à la forme « Avant » ne suffit pas, elle dit la même chose. »

**6. Relevé hors du texte des données, à régler avant « Quitter ». Sans effet sur la pose de la partie 10.**
- Partie 0 (l. 34), 6.2 (l. 232) et 17.1 (l. 1006) disent l'écran « Quitter » « mesuré : 495 points sur 531 ». D-117 point 1 f dit cette mesure « pas retrouvée sur l'écran construit », et l'écran dépasse de 112 px avec les lignes que D-121 a retenues. Texte proposé, aux trois endroits : « À remesurer : la mesure de 495 sur 531 n'est pas retrouvée sur l'écran construit ; avec les lignes retenues par D-121, il dépasse de 112 px (D-117 point 1 f). » Je n'ai pas cherché si une entrée postérieure règle ce dépassement.
- Partie 6.2 (l. 233 et 251) : « Tu as quitté {nom}. » D-117 point 2 a l'a remplacé par « Tu as quitté le cercle. »
- Partie 17.8 (l. 1137 à 1145) : le tableau de l'ancienne mesure reste sous « Mesure périmée ». Le déplacer en 10.7 ou le supprimer.

## Ce qui est correct, à ne pas retoucher

- Toutes les lignes « Après » de 10.1.
- Le mode d'emploi (l. 392 à 410) : les trois statuts, le repère par les premiers mots, les trois surfaces, la règle de priorité.
- 10.6 pour les six lignes de « Quitter », hors correction 4.
- 10.7 : l'historique est à sa place.
- D-139 points 1, 2, 3 et 6, et sa phrase sur D-117 point 1 g.
- La phrase d'UX, « Dans chaque cercle… » : l'exemple de Hugo dans deux cercles la justifie.

## Décisions antérieures touchées

Aucune par ce rapport. Les corrections 2 à 4 changent la lettre de D-139 (décidé par délégation, non encore dit au porteur), sans changer aucun mot destiné aux joueurs.

## Limites

- **Je n'ai pas vu le code au commit `78be31b`.** `EFFACER_LES_CERCLES_VIDES` est introuvable dans `jeu/src` de l'arbre principal et dans `.claude/worktrees/integration`. Les « Avant », les numéros de ligne et la colonne « État » de 10.6 sont pris tels que l'auteur les donne.
- **Ma réponse sur les 12 mois repose sur deux en-têtes de fichiers** (`menage.ts`, `carte.ts`) lus dans ces deux arbres, et sur D-117 point 8. Je n'ai pas lu la passe du ménage elle-même. Si la copie de l'intégration 3 a construit cet effacement depuis, la réponse est à revoir. Back-end le confirme d'une lecture.
- **Journal lu par passages** : D-139, D-121 et D-117 points 1 f, 1 g et 8. `docs/projet.md` et `docs/vision.md` ne sont pas relus dans cette passe. Les lignes rouges sont jugées sur leur objet.
- **Lignes non recomparées à leur rapport source** : celles dont la source est un rapport de Juridique autre que `titres-cercle-quitte-juridique.md`. Elles étaient conformes à la première passe et Cohérence les a recomptées contre le journal.
- **Parties 6.2, 12 et 13 lues une fois, vite.** D'autres formes anciennes peuvent y rester ; l'auteur le dit aussi.
- **Aucune mesure.** L'écran « Tout effacer ? » avec sa nouvelle phrase n'est mesuré par personne.
- **Je ne suis pas juriste**, et je donne un second regard, pas un regard indépendant.
- **À essayer avec de vraies personnes** : « tant que quelqu’un y est encore » fait-il comprendre que ses titres peuvent partir par le geste d'un autre ? « Dans chaque cercle, tes titres passés restent » est-il lu cercle par cercle ?
