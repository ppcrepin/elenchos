<!-- Vérificateur, 1er janvier 2027 : les mots d'un soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : OK avec corrections.** Les mots tiennent presque tous à toute heure et gardent le ton du jeu. Cinq points sont à corriger avant de construire : une confirmation qui devient fausse, une phrase inexacte sur le joueur en pause, une justification contraire au code, une ligne qui ne s'efface plus à 18h, et une promesse que le serveur ne peut pas tenir.

**Note de clarté : 7/10.** Les phrases à l'écran sont courtes et nettes. Le rapport se lit bien, mais la partie 3 empile neuf chaînes nouvelles pour un cas rare.

Vérifié par lecture seule du code et des décisions ; aucun test lancé, aucun fichier interdit ouvert.

## Corrections

**1. « C'est fait. À 18h. » devient faux un soir où rien ne part (cas manquant).**
- Phrase visée : `REPONDRE.message.abonne`, affichée dans la carte du soir juste après le toucher de « Recevoir le message de 18h » (`jeu/public/ecrans/repondre.js`, l.460-461).
- Quand la carte dit « Pas de nouveau texte à 18h » (rien ne se révèle, rien ne part), le joueur qui s'abonne lit « À 18h. » et ne reçoit rien ce soir-là. C'est le cas du nouveau venu arrivé le jour du soir vide, et du samedi de l'exemple à trois soirs.
- À coller, pour ce seul état : `REPONDRE.message.abonneSansRendezVous: 'C’est fait.'`
- Le bouton « Recevoir le message de 18h » peut rester : il parle du message en général.

**2. Le joueur en pause : « rien ne lui part » est inexact, et D-029 est touchée.**
- Phrase visée (partie 2) : « C'est aussi le cas d'un joueur en pause, pour qui rien ne se révèle. »
- Le dimanche, `titresCeSoir` vaut pour tout membre d'un cercle qui a un titre (`jeu/src/serveur/attente.ts`, l.20). Un joueur en pause reçoit donc le texte 5.
- À coller : « Un joueur en pause n'a ni cartes ni vote : rien ne lui part, sauf le dimanche si un de ses cercles a un titre (texte 5). »
- Dans « Décisions antérieures touchées », remplacer « D-029 : lecture à confirmer » par : « D-029 : modifiée pour ce seul soir. Le joueur en pause, qui reçoit d'ordinaire "18h. La question d'aujourd'hui t'attend.", ne reçoit rien un soir sans texte (sauf titres du dimanche). D-197 point 4 ne cite pas D-029 : à constater par Cohérence. »

**3. Partie 3.2 : la justification de « Continuer » contredit le code.**
- Phrase visée : « Sans manche à deviner, "Jouer" mène à un écran où il n'y a rien à faire. »
- Le premier soir vide, il y a une manche : Front-end l'écrit (« Deviner marche, sur le texte de mercredi »). « Continuer » reste juste, mais pour une autre raison.
- À coller : « "Jouer" devient "Continuer" : le mot reste vrai qu'il y ait une manche à deviner (le premier soir vide) ou non (les suivants). »
- Point de jeu à faire voir par Game design : l'écran de fin dit seulement « Pas de nouveau texte, cette fois. », alors qu'une manche attend le premier soir. Le joueur peut fermer sans deviner.
  - Variante prête, si le serveur sait qu'une manche attend : `sansTexteADeviner: 'Pas de nouveau texte, cette fois. Il te reste à deviner.'` avec « Jouer » ; sinon `sansTexte` avec « Continuer ».
  - Je ne l'impose pas : elle demande un champ de plus.

**4. « Pas de nouveau texte à 18h » sans compte à rebours : la ligne ne s'efface plus à 18h.**
- Phrases visées : `pasDeNouveauTexte`, et « À 18h la ligne disparaît ».
- Aujourd'hui, c'est le compte à rebours qui relance la lecture à 18h (`aZero`, `ecrans/repondre.js` l.566-572 et 594). Sans lui, un écran resté ouvert garde la ligne après 18h, où « à 18h » désigne le soir suivant, qui peut avoir un texte.
- À ajouter à la partie 1 : « Sans compte à rebours affiché, l'écran garde sa minuterie : à 18h, il se relit comme aujourd'hui. » C'est pour Front-end.

**5. « Le prochain texte est en préparation » : promesse que le serveur ne vérifie pas.**
- Phrase visée : `REPONDRE.attente.rienARepondre.enPreparation`.
- Le serveur sait seulement qu'aucune ligne de calendrier n'existe. UX le signale honnêtement, mais c'est la seule phrase du lot qui affirme un fait sur le travail de l'équipe.
- À coller, à sa place : réutiliser `pourLInstant: 'Rien à répondre pour l’instant.'`
  - Elle est vraie dans tous les cas et plus courte.
  - « Pour l'instant » dit déjà que cela reviendra.
  - Il reste deux chaînes au lieu de trois.
  - La carte en dessous dit le reste (« Pas de nouveau texte, cette fois. » ou « Pas de nouveau texte à 18h »).
- Ce qu'on perd : le mot qui rassure contre la panne. À tester.
- Si UX tient à « en préparation », il faut l'accord de Contenu, et la revoir à la question du rythme du 15 janvier.

**6. Partie 1 : « tout le monde la voit le mercredi civil » est trop fort.**
- L'annonce n'est que sur l'écran d'attente : seuls ceux qui ont répondu la voient.
- À coller : « Avec deux jours de jeu, ceux qui arrivent à l'écran d'attente la voient le mercredi civil. Qui ne répond pas ne la voit pas : limite relevée par Front-end. »

**7. Message de 18h : préciser le repli, pour Back-end.**
- Si la lecture de ce qui attend échoue, le code retombe sur la forme « question » (`jeu/src/serveur/planificateur.ts`, l.286-293).
- Si `texteCeSoir` échoue, `aucunTexteCeSoir` rend « faux » (l.436-441) : « la question d'aujourd'hui » partirait un soir vide.
- À ajouter à la partie 2 : « En cas d'erreur de lecture un soir sans texte, rien ne part : mieux vaut aucun message qu'un message faux. »

**8. À ajouter aux tests avec de vraies personnes.**
- « Pas de nouveau texte, cette fois. » lu le mercredi à 18h05, juste après avoir répondu à un texte neuf, avec « Révélation à 18h, dans 23 h 55 » : « cette fois » est-il compris comme demain ?
- « Rien à deviner : pas de texte hier. » : l'en-tête donne le jour civil (`jourAffiche`, `jeu/src/serveur/routes/aujourdhui.ts`, l.55-58). La phrase est la plus fragile du lot à deux moments :
  - le vendredi soir, « hier » se lit jeudi, où le joueur a répondu le matin ;
  - le samedi matin, le texte sous la phrase s'est ouvert « hier » à 18h.
- Elle suit l'usage validé du jeu (« Hier : {titre} », « La révélation d'hier ») : je la laisse. Repli si le test échoue : `'Rien à deviner : il n’y avait pas de texte.'`
- Le nouveau venu arrivé le jour du soir vide : son premier écran d'attente ne dit que du négatif, et il ne reçoit aucun message son premier soir.

## Les cinq questions du brief

- **Vrai à toute heure** : oui, sauf les points 1 et 4. L'annonce de la veille tient du mardi 18h au mercredi 18h. Les cinq messages sont vrais, dimanche compris. L'import qui comble le trou reste la limite qu'UX signale.
- **Compris en une seconde** : oui pour la carte et les messages. Le risque « pas de révélation jeudi » reste réel pour « Jeudi à 18h, pas de nouveau texte. ». Je ne propose pas d'y écrire « la révélation » : si les soirs vides alternent, elle serait fausse pour qui n'a pas répondu la veille.
- **Ton** : tenu. « Tu » partout, aucune relance, rien sur qui a joué. Le silence d'un soir ne révèle rien : le message ne va qu'au joueur lui-même.
- **Longueur** : bonne. Seul gain possible : le point 5.
- **Cas manquants** : l'abonnement un soir sans rien (point 1), le joueur en pause le dimanche (point 2), le nouveau venu (point 8). Le cercle de moins de trois, Chrome et l'iPhone ancien sont couverts ; l'iPhone ancien garde ses phrases fausses, limite dite.

## Circuit

- Cohérence n'a pas encore constaté trois lectures : « un texte » devenu cinq, D-029, et D-116 point 2 g. Ce passage vient avant le mien dans le circuit.
- La Direction artistique doit voir la frise sur l'attente nue et les 21 px de la carte (D-112), surtout avec un cercle de moins de trois.
- Game design doit voir le point 3.

## Ce qui est correct, à ne pas retoucher

- Le choix du jour de jeu pour « la veille », et le jour en toutes lettres.
- Les cinq corps de message : ce sont les mots validés moins « , et la question d'aujourd'hui ».
- « Si rien ne se révèle, rien ne part. »
- Cinq textes plutôt qu'un : lecture raisonnable, pas de QCM au porteur.
- `aDixHuit`, `pourLInstant`, le « – » de Répondre, « Pas de texte » sur la frise.
- Les cas inchangés de 3.4 : nouveau venu, cercle qui dort, moins de trois.
- Le refus des mots prudents (« sans doute »).

Fichiers relus :
- `docs/etape-6/rapports/soir-sans-texte-ux.md`
- `docs/etape-6/rapports/soir-sans-texte-frontend.md`
- `docs/decisions.md` (D-014 par le code seulement, D-029, D-077, D-116 en partie, D-197 ; D-112 non relue en entier, ni `docs/projet.md`, faute de temps)
- `jeu/public/textes/repondre.js`, `deviner.js`, `revelation.js`
- `jeu/public/ecrans/repondre.js`, `revelation.js` (extrait)
- `jeu/src/contrat.ts`, `jeu/src/serveur/planificateur.ts`, `attente.ts`, `routes/aujourdhui.ts`, `jeu/src/regles/cercle.ts`
