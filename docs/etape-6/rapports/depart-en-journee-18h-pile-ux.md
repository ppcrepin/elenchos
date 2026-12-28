<!-- Les premières secondes après 18h, selon UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h, selon UX

**Recommandation en une ligne.** Pendant le délai, ne rien montrer de définitif et ne rien ouvrir : l'écran d'attente déjà existant tient jusqu'à la fin du délai, puis Aujourd'hui est relu une fois, seul. Aujourd'hui, l'interface ouvre la manche d'elle-même, sans geste : l'ajout « ouvrir une manche fixe tout » se déclenche donc sans que le joueur ait rien choisi.

## 1. L'ordre des écrans à 18h, et la manche dans les 15 secondes

**La révélation passe d'abord, quand il y en a une.**
- `docs/produit.md:119` : « Après 18h, la première ouverture du jeu commence par elle. »
- `jeu/public/ecran.js:126` : si l'état dit `revelationAOuvrir`, l'écran est la révélation, avant le jeu.
- Tant qu'elle tient l'écran, Aujourd'hui n'est pas demandé au serveur : seule la révélation se charge (`jeu/public/ecrans/revelation.js:994-998`, `jeu/public/ecrans.js:53-58`). La première demande d'Aujourd'hui part quand on la quitte (`revelation.js:288-293`).

**Combien de gestes pour en sortir.**
- Chemin normal : un « Suivant » par écran, deux touchers par carte (retourner, puis avancer : `revelation.js:675-678`), puis « Jouer » (`revelation.js:865`). Avec une seule carte, le vote et les auteurs : 5 touchers au moins, et de la lecture. Plus de 15 secondes, pour presque tout le monde.
- Chemin court : la croix, sur chaque écran, ramène à Aujourd'hui en un toucher (`revelation.js:627`).

**Ouvrir une manche ne demande aucun geste. C'est le point important.**
- Dès que Deviner se dessine sur une manche pas encore ouverte, l'interface envoie elle-même l'ouverture (`jeu/public/ecrans/deviner.js:640-650` ; en-tête du fichier, lignes 10-11).
- Donc : 0 geste sans révélation, 1 geste (la croix) avec.

**Oui, on peut ouvrir une manche dans les 15 premières secondes.** Trois chemins réels :
1. **Le joueur qui attend 18h, jeu ouvert sur « En attendant ».** Le compte à rebours relit l'état de lui-même à zéro (`jeu/public/composants.js:542`, `jeu/public/ecrans/repondre.js:566-572`). S'il n'a pas de révélation, Deviner se dessine et la manche s'ouvre vers 18h00:01, sans qu'il touche rien. C'est le joueur le plus assidu.
2. **Le joueur qui touche le message de 18h** (`jeu/public/app.js:696`) et n'a pas de révélation : même résultat, en quelques secondes.
3. **Le joueur qui ferme la révélation par la croix** : un toucher.

Qui n'a pas de révélation un soir donné ? Je ne peux pas le dire depuis l'interface : c'est le serveur qui pose `revelationAOuvrir`. Hypothèse : un nouveau venu, ou quelqu'un qui n'a ni répondu ni deviné la veille. À confirmer par Back-end.

**Conséquence pour l'ajout de Game design.** Son rapport suppose un acte du joueur (« elle a commencé à deviner »). Dans l'interface, il n'y a pas d'acte : arriver sur Deviner suffit. Dans le cas 2 de son tableau (Hugo dans deux cercles, l'un a d'autres cartes), la manche qui a des cartes s'ouvre seule, fixe la journée, et la carte de Hugo est perdue sans que Marie ait rien fait. La perte « défendable » ne l'est plus telle quelle.

## 2. « Rien à deviner » à 18h00:03 : l'écran se relit-il seul ?

**Où la phrase paraît.**
- Sur Deviner, dans la ligne d'avis, quand un autre cercle a des cartes : « Rien à deviner dans {nom} aujourd'hui. » (`deviner.js:174-180`, `deviner.js:194-204`).
- Sur Répondre, quand il n'y a de cartes nulle part : « Rien à deviner aujourd'hui. » (`repondre.js:198-201`). C'est le pire cas du tableau.

**Non, il ne se relit pas seul.** Ni Deviner ni Répondre n'ont de minuterie. Le seul compte à rebours est sur « En attendant » (`repondre.js:594`) et ne vise que le 18h suivant.

**Ce qui relit, aujourd'hui** (`app.js:9-10`) :
- le retour au premier plan (`app.js:695`, `jeu/public/natif.js:251-253`) ;
- le toucher du message de 18h (`app.js:696`) ;
- le retour du réseau (`app.js:698`) ;
- un aller-retour d'onglet, qui redemande Aujourd'hui (`app.js:405-409`, `ecrans.js:58`) ;
- la fin d'un geste : « Valider » sur Répondre relit l'état (`repondre.js:316`, `329`, `358`) ; chaque geste de Deviner rend un nouvel Aujourd'hui (`deviner.js:265-273`).

Il n'y a ni « tirer pour rafraîchir », ni bouton « Réessayer » sur ces écrans (il n'existe que sur l'écran de panne, `jeu/public/ecrans/aujourdhui.js:230`). Un joueur qui lit « Rien à deviner », pose le téléphone et ne revient pas ne voit rien. S'il répond au texte du jour, la relecture après « Valider » peut lui servir la carte, mais après Répondre : je ne sais pas ce que le serveur rend alors (voir Limites).

**Ce qu'il faudrait, au plus simple.** Deux options.
- **A. Tenir, puis montrer (Recommandé).** Pendant le délai, si quelque chose est encore incertain pour ce joueur, le serveur le dit dans sa réponse ; l'interface garde son écran d'attente vide, qui existe déjà (`aujourdhui.js:243-247`), n'ouvre aucune manche, et redemande Aujourd'hui une fois à la fin du délai. Un « rien » n'est jamais affiché avant d'être sûr, et rien ne change sous le doigt. Cela règle aussi l'ouverture automatique de la partie 1.
- **B. Montrer, puis corriger.** L'écran s'affiche tout de suite et se relit une fois à la fin du délai. Plus simple à construire, mais « Rien à deviner aujourd'hui. » se change en Deviner pendant que le joueur lit le texte ou touche « Favorable », et ne règle pas l'ouverture automatique.

Dans les deux cas, il faut un champ du serveur qui dise « relis dans tant de secondes » : l'interface ne sait pas, seule, depuis combien de temps 18h est passé (elle ne connaît que la bascule suivante, `composants.js:517-520`). C'est un changement de contrat, à chiffrer par Back-end.

**Le prix de A.** Jusqu'à 15 secondes d'écran vide, sans un mot, pour qui ouvre à 18h00:00 sans révélation. Pour les autres, la révélation couvre le délai et rien ne se voit. Ici je ne suis pas d'accord avec Game design (« 15 s ou 30 s, le jeu ne voit pas la différence ») : avec A, le joueur la voit. Je demande à Back-end le délai le plus court qui couvre les écritures.

## Décisions antérieures touchées

- **D-187 point 9** : l'ajout « ouvrir une manche fixe tout » tient, mais son hypothèse (un geste du joueur) est fausse dans l'interface. L'option A ajoute « rien ne s'ouvre pendant le délai tant qu'un proche attend sa place » : c'est une précision de construction, à faire relire par Game design et Cohérence.
- **Contrat de l'interface** (`jeu/CONTRAT.md`, 2.8) : un champ en plus dans Aujourd'hui. Non décidé ici.
- `docs/produit.md` : inchangé, aucun mot nouveau à l'écran.
- Lignes rouges : aucune touchée, rien ne se révèle plus tôt.

## Limites

- **Lecture partielle, en 10 minutes.** Je n'ai lu en entier ni `docs/decisions.md` ni `docs/projet.md` ; de `docs/produit.md`, seulement les lignes sur 18h. Lus : `app.js`, `ecran.js` (le choix de l'écran), `ecrans.js`, `ecrans/aujourdhui.js`, `ecrans/deviner.js`, et des extraits de `ecrans/revelation.js`, `ecrans/repondre.js`, `composants.js`, `natif.js`.
- **Je n'ai pas lu le serveur.** Trois points en dépendent, à confirmer par Back-end :
  - quelle demande « fixe » la journée : l'état, la révélation, ou Aujourd'hui seulement. Si l'état ou la révélation la fixent, la révélation ne protège pas ces 15 secondes ;
  - qui n'a pas de révélation à 18h ;
  - ce que rend Aujourd'hui après « Valider » sur Répondre quand une carte est arrivée entre-temps.
- **Une recherche a montré des lignes de `jeu/public/textes/`** (les mots de l'interface, pas `jeu/textes/`). Je n'ai ouvert aucun de ces fichiers, ni rien sous `jeu/textes/`, `docs/essai/`, ou les rapports `tension-t-*`.
- **Porte web** : mêmes chemins, lus dans `app.js:741-752` ; non vérifiés dans un navigateur.
- **Fréquence non mesurée.** Je ne sais pas combien de joueurs attendent 18h jeu ouvert, ni combien ferment la révélation par la croix dès le premier écran.
- **À tester avec de vraies personnes** : à partir de combien de secondes un écran vide à 18h fait croire à une panne. Au-delà de 4 ou 5 secondes, je m'attends à ce qu'il faille un mot à l'écran ; ce mot serait alors nouveau, donc à faire valider.
- Je n'ai rien modifié.

Fichiers cités :
- jeu/public/app.js
- jeu/public/ecran.js
- jeu/public/ecrans.js
- jeu/public/composants.js
- jeu/public/natif.js
- jeu/public/ecrans/aujourdhui.js
- jeu/public/ecrans/deviner.js
- jeu/public/ecrans/repondre.js
- jeu/public/ecrans/revelation.js
- docs/produit.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-game-design.md
