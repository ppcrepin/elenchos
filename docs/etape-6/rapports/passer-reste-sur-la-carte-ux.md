<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# « Passer » : avancer ou rester sur la carte

## 1. Réponse au brief

**Verdict : « Passer » reste sur la carte. Je rejoins Game design.**

**Ma raison**
- **La cause du bug.** Un même bouton enregistre une réponse et fait avancer l'écran. Ailleurs sur Deviner, poser un visage répond sans avancer, et « Réponse suivante » ou la rangée avancent sans répondre. « Passer » est une réponse (« je ne sais pas »). Une fois les deux gestes séparés, le second toucher ne tombe plus sur rien de dangereux. La garde n'est qu'un délai qui parie sur la vitesse du doigt ; rester sur la carte supprime la cause.
- **Un seul comportement.** Aujourd'hui, « Passer » avance sur les réponses 1 et 2, mais reste sur la dernière (`deviner.js`, l. 437). Avec la proposition, il fait la même chose partout.
- **Les 90 secondes.** Cela coûte un toucher de plus par réponse passée, sauf sur la dernière. Soit 0 à 2 touchers par manche, et seulement les jours où l'on passe. En échange, plus aucune attente de 0,6 s sur « Passer ».
- **L'habitude des jeux de questions.** Dans les jeux de questions où l'on va droit devant (une question, un chrono, pas de retour en arrière), « Passer » avance. Deviner ne fonctionne pas ainsi : on revient en arrière, on change d'avis jusqu'à « Valider », et on devine la dernière réponse par élimination (D-114 point 3). Ça ressemble plus à une grille de mots croisés : laisser une case vide ne déplace pas le curseur. Le risque est une surprise au premier « Passer ». Elle coûte un toucher, et « Réponse suivante » est juste dessous.
- **Le double toucher.** Pendant l'envoi, « Passer » ne répond plus (`occupe`). Ensuite, le second toucher tombe sur « Passée », qui ne réagit pas au toucher. Il n'y a plus de délai à régler. Aucune réponse n'est passée sans avoir été vue, quel que soit le rythme du doigt.
- **Le lecteur d'écran.** Aujourd'hui, après « Passer », VoiceOver passe directement à la question de la réponse suivante, et rien ne confirme la passe. Si l'on reste sur la carte, VoiceOver lit « Passée » à l'endroit du geste.
- **Hors ligne (lu, pas reproduit).** Aujourd'hui, l'écran change de réponse avant l'envoi (l. 298). Si la passe échoue, « Pas encore envoyé… » s'affiche sous la réponse 2, pour un geste fait sur la 1. Si l'on reste, l'échec s'affiche sur la bonne carte.

**Ce que voit le joueur**
- **Le mot : « Passée ».** Il existe déjà dans les textes (`D.passee`), et D-116 point 2 c l'a fixé.
- **La place :** à droite de la position, sur la première ligne de la carte, là où était « Passer ». Dans la rangée, un « – » apparaît dans le rond de cette réponse. Rien d'autre ne bouge ; « Réponse suivante » reste en bas.
- **Un second toucher :** rien.
- **Pour annuler la passe :** toucher un visage. « Passer » réapparaît.

**Le coût en hauteur : 0 px.**
- Rien ne s'ajoute : « Passée », le « – » et « Réponse suivante » existent déjà, à leur place. Pas de phrase d'aide : « Touche un visage pour la reprendre » coûterait une ligne, environ 20 px.
- Une condition : la première ligne de la carte garde sa hauteur. Dans le style du dépôt principal, la zone de toucher de « Passer » fait 44 px de haut (`style.css` l. 144), alors que « Passée » est un petit texte. Si la ligne rétrécit, la raison et les visages remontent au moment précis où le joueur les regarde. Je n'ai pas lu le style de la copie du lot A.

**Consigne de construction, mot pour mot**
> 1. Sur Deviner, « Passer » ne change plus de réponse, sur aucune carte. Le toucher envoie la passe ; l'écran reste sur la même réponse, comme après avoir posé un visage.
> 2. Quand le serveur a pris la passe, « Passée » (`D.passee`) prend la place de « Passer », à droite de la position (D-116, point 2 c), et la rangée montre « – ». « Passée » est un texte, pas un geste : le toucher ne fait rien.
> 3. La ligne de tête de la carte garde la même hauteur avec « Passée » qu'avec « Passer » : ni la raison ni les visages ne bougent.
> 4. Le focus de VoiceOver et de TalkBack se pose sur « Passée », qui est lu.
> 5. Poser un visage sur une carte passée la reprend : « Passer » revient à sa place.
> 6. Si l'envoi échoue, l'écran reste sur la réponse, « Passer » reste affiché, et « Pas encore envoyé… » s'écrit dans la ligne d'avis.
> 7. La garde de « Passer » est retirée (`parPasser`, `finPasser`, le `garder` des l. 297-299). Celle de « Valider » ne change pas : à l'arrivée sur la dernière réponse, par « Réponse suivante » ou par la rangée ; à l'ouverture d'une manche d'une seule réponse ; quand l'écran se rouvre sur la dernière réponse.
> 8. Tests : remplacer ceux du double toucher sur « Passer » par celui-ci : deux touchers rapides sur « Passer » de la réponse 1 passent la réponse 1 seule ; l'écran reste sur elle ; la réponse 2 reste vide. Ajouter : passer, puis poser un visage, reprend la carte.
> 9. Corriger les commentaires de `deviner.js`, l. 13 (« pour de bon »), l. 394-395 et l. 401-406.

## 2. Décisions antérieures touchées
- Aucune entrée du journal n'est modifiée. La consigne s'appuie sur deux décisions, qui tiennent :
  - D-114 point 2 : « Réponse suivante » mène d'un écran à l'autre ;
  - D-116 point 2 c : « Passée » à la place de « Passer ».
- Le projet de D-118 change : la garde ne vaut plus que pour « Valider ».
- Je retire mon « hors brief » du point 1 (`lotA-revue-reponses-ux.md`) : la garde sur « Passer » n'a plus d'objet. Ma phrase « une passe ne se défait pas » était fausse (Game design, Q1). L'indicateur de ce point 1 reste valable.

## 3. Limites et doutes
- **Ce que j'ai lu :**
  - en entier : mon fichier de rôle, `CLAUDE.md`, le rapport de Game design, mon rapport précédent et `deviner.js` de la copie du lot A ;
  - dans le dépôt principal : `jeu/public/textes/deviner.js` et `jeu/public/style.css` (l. 139-148) ;
  - dans le journal : D-114 et D-116 point 2 c, mais pas le journal entier ; ni `projet.md` ni `vision.md` en entier. Une décision a pu m'échapper.
- Rien n'est reproduit ni mesuré.
- **L'estompage à 0,6.** Désormais, le joueur verra sa carte estompée juste après chaque passe. Des visages estompés peuvent sembler bloqués, alors qu'ils sont le seul moyen d'annuler la passe. Je recommande que les visages gardent leur aspect normal, et que seule la raison s'estompe. C'est à trancher avec la Direction artistique ; aucun pixel en jeu.
- **À tester avec de vraies personnes :**
  - Le premier « Passer » qui n'avance pas surprend-il ? À observer : un second toucher sur « Passée ».
  - Après une passe faite par erreur, pense-t-on à toucher un visage ?
- **Indicateurs :**
  - la part des cartes passées puis reprises avant « Valider » ;
  - la part des passes (D-038), avant et après le changement.
- Aucun fichier modifié. Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/`, sous `docs/essai/`, sous `.claude/worktrees/`, ni sur `docs/` en entier.

Fichiers cités :
- docs/etape-6/rapports/garde-passer-game-design.md
- docs/etape-6/rapports/lotA-revue-reponses-ux.md
- (copie du lot A) jeu/public/ecrans/deviner.js
- jeu/public/textes/deviner.js
- jeu/public/style.css
- docs/decisions.md
