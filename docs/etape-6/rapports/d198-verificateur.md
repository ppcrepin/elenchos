<!-- Vérificateur, 1er janvier 2027 : l'entrée D-198 et la version finale d'UX, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : OK avec corrections.** La version finale traite mes huit points, et D-198 la suit. Le statut « par délégation » tient. Une correction compte vraiment : le point 2 de D-198 décrit mal les deux replis du code et, lu à la lettre, rendrait muet un soir ordinaire.

**Note de clarté : 6/10.** Les mots à l'écran sont nets. D-198 est dense, et son point 5 tient en un seul paragraphe très long ; c'est acceptable pour un journal, puisque le porteur lit les messages du point 8 et non l'entrée.

Vérifié par lecture seule du code et des décisions. Aucun test lancé, aucun fichier écrit, aucun fichier interdit ouvert.

## Corrections

**1. D-198 point 2 : deux replis confondus, et une phrase trop large (à corriger avant de construire).**
- D-198 écrit : « Cela remplace le repli d'aujourd'hui (le message "La question d'aujourd'hui t'attend") ». Le code a deux replis distincts (`jeu/src/serveur/planificateur.ts`) :
  - l.286-293 : si la lecture de ce qui attend un joueur échoue, il reçoit la forme neutre « 18h. La question d'aujourd'hui t'attend. » ;
  - l.433-441 : si la lecture du calendrier échoue, `aucunTexteCeSoir` rend « faux » et le message habituel part, dans la forme propre à chaque joueur.
- La version finale ne retire le premier repli qu'un soir connu sans texte. Un soir ordinaire, la forme neutre reste vraie et doit rester. La phrase de D-198 peut se lire comme sa suppression partout.
- Le titre du point, « Rien ne part à qui n'a rien à révéler ce soir-là », n'est pas borné au soir sans texte. Lu seul, il supprime le troisième texte de `MESSAGES_18H` les soirs ordinaires.
- Trois faits du code manquent à la règle du calendrier, dans D-198 comme dans la version finale :
  - le serveur se réveille déjà toutes les 15 secondes jusqu'à 18h30 et relit le calendrier à chaque réveil (l.465-479, l.565) : « rien ne part » doit vouloir dire « pas encore », pas « plus ce soir » ;
  - « la dernière lecture réussie du jour » vivrait en mémoire : un redémarrage avant 18h la perd (l'en-tête du fichier prévoit le redémarrage à 18h00 et 30 secondes), et deux serveurs n'ont pas la même ;
  - une lecture du matin peut être démentie par un import de l'après-midi : ce message-là peut donc être faux. Le risque est rare, mais « aucun message plutôt qu'un message faux » n'est pas tenu dans ce cas.
- À coller, à la place de tout le point 2 :
  > 2. **Un soir sans texte, rien ne part à qui n'a rien à révéler ce soir-là.** La lettre de D-077 point 3 tient pour lui. Un soir ordinaire, rien ne change : « 18h. La question d’aujourd’hui t’attend. » part toujours. Deux replis du code changent (Back-end). Le premier : un soir connu sans texte, si la lecture de ce qui attend un joueur échoue, rien ne lui part ; un soir ordinaire, le repli d'aujourd'hui reste (la forme « La question d’aujourd’hui t’attend. », vraie ce soir-là). Le second : si le serveur ne sait pas si un texte s'ouvre ce soir, rien ne part tant qu'il ne le sait pas, alors qu'aujourd'hui le message habituel part : aucun message plutôt qu'un message faux. Pour qu'un soir ordinaire ne devienne pas muet sur un raté de 18h, le serveur lit le calendrier dans la journée, le plus tard possible, et à son démarrage ; il le relit à 18h ; si cette lecture échoue, il prend la dernière lecture réussie du jour ; s'il n'en a aucune, il réessaie à chaque réveil jusqu'à 18h30 (le rattrapage qui existe). La lecture du jour est gardée de façon à survivre à un redémarrage. Limite : une lecture du matin qu'un import de l'après-midi dément peut faire partir un message incomplet ou faux ; le gel du calendrier (point 7) la ferme.

**2. D-198, en-tête : mon passage n'est pas référencé.**
- À coller, à la place de « puis par le Vérificateur. » : « puis par le Vérificateur (`rapports/d198-verificateur.md`, OK avec corrections, corrections appliquées). » Le nom du fichier est à ajuster à celui où vous recopiez ce rapport.

**3. D-198 point 7 : un test manque pour la phrase neuve.**
- « Pas de nouveau texte après cette révélation. » n'a été relue par personne avant cette passe, et n'est pas dans les sept tests de la partie 7. Elle est vraie à toute heure. Elle peut pourtant se lire comme « il n'y aura plus de texte », sur le dernier écran, avec « Continuer » et sans date de retour.
- Je la garde : « ce soir » serait faux à la relecture du lendemain.
- À coller au point 7, après « rien n'est mesuré aujourd'hui. » : « S'y ajoute un test : "Pas de nouveau texte après cette révélation." se lit-elle "pas ce soir" ou "plus jamais" ? »

**4. Version finale, partie 4 : « le "à toi de jouer" interdit » n'est pas une décision (mineur, D-198 ne le reprend pas).**
- Je ne trouve cet interdit ni dans `decisions.md`, ni dans `produit.md`, ni dans `projet.md`. Il vient d'une condition posée par Game design (`docs/etape-6/rapports/gamification-1er-janvier-game-design.md`, l.88). Le jeu envoie déjà « À ton tour de deviner {pseudo}. » (`MESSAGES_ARRIVEE`).
- Le refus de ma variante tient quand même : elle demande un champ de plus, l'écran est rare, et je ne l'imposais pas.
- Si le rapport d'UX est cité au porteur, à coller : « "Il te reste à deviner" donne un ordre, ce que Game design demande d'éviter. »

## Mes huit points du premier rapport

- **1** (« C'est fait. » sans « À 18h. ») : traité. La condition est la bonne : la carte montre la ligne seule.
- **2** (joueur en pause, D-029) : traité, et mieux que ma phrase, puisqu'il suit la règle commune. Ma lecture « modification » est refusée, et la raison tient : D-077 point 3 rendait déjà ces soirs muets pour tous, et D-029 dit « le même que tout le cercle ». Je retire ma lecture. Le désaccord est bien nommé au point 3.
- **3** (justification de « Continuer ») : traité ; variante refusée, voir la correction 4. Le risque de fermer sans deviner va à Game design (point 7).
- **4** (minuterie) : traité, dans la version finale et au point 7.
- **5** (« en préparation ») : traité.
- **6** (portée de l'annonce) : traité, au point 4 et au point 8.
- **7** (repli en cas d'erreur) : traité et étendu ; voir la correction 1.
- **8** (tests) : traité. Le test sur « cette fois » tombe avec le mot.

## Le neuf de la version finale, contre le code

- **« Pas de nouveau texte après cette révélation. »** : juste. Elle remplace `REVELATION.fin.texte` (`jeu/public/textes/revelation.js`, l.63), seule phrase fausse de l'écran (`ecranFin`, `jeu/public/ecrans/revelation.js`, l.856-866). Voir la correction 3.
- **« Continuer » partout** : juste. `COMMUN.boutons.continuer` existe. Le bouton appelle `quitter` (l.288-293), qui ramène à Aujourd'hui, l'état relu. « Mène à Deviner quand une manche attend » est donc vrai par Aujourd'hui : interprétation raisonnable, je la laisse.
- **La règle du calendrier illisible et son repli** : le principe est juste, la rédaction ne l'est pas ; voir la correction 1. « Un calendrier illisible toute la journée veut dire que la révélation le serait aussi » est plausible (même base), mais non testé.
- **Le texte 5 pour un joueur en pause** : juste. `formeMessage18h` (`jeu/src/regles/cercle.ts`, l.75-82) ne regarde pas la pause. `titresCeSoir` vaut pour tout membre d'un cercle qui a un titre (`jeu/src/serveur/attente.ts`, l.20).
- **« Il n'a pas de vote »** : juste. La pause se juge sur les textes jusqu'à la veille, et une réponse l'en sort (`jeu/src/serveur/eveil.ts`, l.34-35).
- **« Back-end confirme qu'un joueur en pause peut ouvrir Deviner »** : la version finale l'écrit comme un fait, D-198 comme une tâche. D-198 a raison : je ne l'ai pas vu confirmé dans le code relu. Le point 3 reste vrai dans les deux cas.
- **L'attente nue d'aujourd'hui** (« que l'en-tête et la carte ») : exact (`jeu/public/ecrans/repondre.js`, l.589-591).
- **Point 6, « le message part par le serveur, sur iPhone »** : exact. L'extension de l'iPhone affiche le message tel quel, sans liste de textes permis (`jeu/ios/App/Reception/NotificationService.swift`, l.9 et l.65-74).

## D-198 suit-il la version finale

Oui, sauf la correction 1. Les neuf écarts de Cohérence sont appliqués, mot pour mot ou presque. Les chaînes citées sont celles de la version finale. Les trois désaccords sont nommés et attribués justement, ma position sur D-029 comprise.

## Le statut « par délégation »

Il tient.
- **D-102 point 3** : aucune dépense, aucun geste sur les comptes, aucune invitation, aucun effacement, rien sur la promesse. L'envoi à Apple reste au porteur (point 6).
- **D-110 point 3** : aucune règle du jeu n'est touchée. E1 est déjà modifiée par le porteur (D-197 point 4). « Rien à qui n'a rien à révéler » lit son « message pour la révélation », et reste renversable.
- **Ce qui touche ses décisions** (« Continuer » sur la maquette 2.7f, la frise sur l'écran qu'il voulait plus léger, la portée de l'annonce) est listé au point 8. La délégation ne vaut que si ces lignes lui sont vraiment dites.
- **Circuit** : Game design et la Direction artistique passent après la décision (point 7). C'est acceptable pour une entrée renversable, à condition que rien ne se construise sur la frise avant l'avis de la Direction artistique.

## À ne pas retoucher

- Les points 1, 3, 4, 6 et 8 de D-198.
- Le point 5, hors de la clarté.
- Les cinq corps de message et leurs règles d'envoi.
- Les tables A et B de la version finale, relues jour par jour contre `attente.ts` : justes.

## Limites

- `docs/decisions.md` lu par extraits : D-029, D-077, D-102, D-110, D-197, D-198. `docs/projet.md`, `docs/vision.md` et `docs/produit.md` non relus, faute de temps.
- L'accès d'un joueur en pause à Deviner n'est pas vérifié dans `jeu/src/serveur/routes/deviner.ts`.
- Rien n'est mesuré ni testé avec de vraies personnes.

Fichiers relus :
- docs/decisions.md (extraits)
- docs/etape-6/rapports/soir-sans-texte-ux-final.md
- docs/etape-6/rapports/soir-sans-texte-ux-verificateur.md
- docs/etape-6/rapports/d198-coherence.md
- docs/etape-6/rapports/gamification-1er-janvier-game-design.md (une ligne)
- jeu/src/serveur/planificateur.ts
- jeu/src/serveur/attente.ts
- jeu/src/serveur/eveil.ts (extrait)
- jeu/src/serveur/textes.ts (extrait)
- jeu/src/regles/cercle.ts (extrait)
- jeu/src/contrat.ts (extrait)
- jeu/public/textes/revelation.js
- jeu/public/textes/repondre.js (extraits)
- jeu/public/ecrans/revelation.js (extraits)
- jeu/public/ecrans/repondre.js (extraits)
- jeu/ios/App/Reception/NotificationService.swift
