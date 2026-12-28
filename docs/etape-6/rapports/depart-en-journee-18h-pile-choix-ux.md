<!-- Le choix d'UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le choix d'UX

**Recommandation en une ligne.** C : le joueur ne voit ni attente, ni écran vide, ni message d'échec, aucun mot nouveau n'est nécessaire, et les applications déjà installées en profitent le soir même. Je retire ma recommandation précédente (mon option A).

## Ce que chaque construction montre dans les 21 premières secondes

Le joueur concerné est celui qui arrive sur Aujourd'hui sans révélation, ou qui la ferme par la croix. Pour les autres, la révélation couvre le délai et les trois constructions se valent.

| | Ce qu'il voit de 18h00:00 à 18h00:21 | Mot nouveau à l'écran |
|---|---|---|
| **A** | Un écran vide, sans un mot, marqué occupé (`jeu/public/ecrans/aujourdhui.js:243-247`), jusqu'à 21 s. Puis Deviner. | Oui, en pratique. |
| **B** | L'écran d'attente de Deviner : en-tête, frise, nom de la manche, zone vide (`jeu/public/ecrans/deviner.js:651-654`). À 15 s, l'interface abandonne la demande (`jeu/public/client.js:34`) : d'après Back-end, cela mène à « pas envoyé » et au renvoi. | Non, mais un message d'échec existant, affiché à tort. |
| **C** | Comme aujourd'hui : Deviner se dessine, la manche s'ouvre seule en une seconde environ, avec ses cartes et ses visages. Rien ne bouge ensuite. | Non. |

**A, en détail.**
- 21 s d'écran vide à l'heure du rendez-vous, pour le joueur le plus assidu (celui qui attend 18h, jeu ouvert). J'avais écrit qu'au-delà de 4 ou 5 s il faudrait un mot. À 21 s, je n'en doute plus. Ce mot serait nouveau, donc à faire valider.
- Les versions déjà installées ignorent le champ. Tant que la mise à jour n'est pas faite, deux joueurs du même cercle ne vivent pas la même chose à 18h.
- A coûte donc un passage chez Apple, un mot à valider et une attente visible, pour un cas rare.

**B, en détail.**
- Un délai de 21 s dépasse l'abandon à 15 s. Le joueur lirait un message d'échec alors que rien n'a échoué. C'est pire qu'un écran vide.
- Avec un délai ramené à 10 s, B ne couvre plus le pire cas. Le joueur attend sans être protégé.
- Je l'écarte, comme Back-end.

**C, en détail.**
- La durée du délai ne se voit pas. 21 s ou 30 s, le joueur ne fait pas la différence.
- Mon objection à « ouvrir une manche fixe tout » tombe. L'ouverture se fait sans geste, mais elle ne fixe plus que ce que la manche montre. Le proche encore en attente garde ses chances dans les manches pas encore ouvertes.
- En 21 s, un joueur n'ouvre en pratique qu'une manche : la seconde ne s'ouvre que lorsqu'il y arrive. C'est une déduction de ma lecture de l'interface, pas une mesure.
- La perte qui reste : la réponse en retard d'un proche dont le visage est déjà montré dans la manche ouverte. Le joueur ne voit rien d'anormal, et c'était déjà le cas avant.

## Ce que C laisse à l'écran

Un seul point, que j'accepte.
- Pendant le délai, le joueur peut lire « Rien à deviner dans {nom} aujourd'hui. » (`deviner.js:174-204`) ou « Rien à deviner aujourd'hui. » sur Répondre.
- Avec C, une carte peut arriver dans ce cercle après le délai. La phrase devient alors fausse, et l'écran ne se relit pas seul.
- La carte se montre à la relecture suivante : retour au premier plan, changement d'onglet, ou « Valider » sur Répondre. D'après Back-end, ce dernier chemin la sert bien tant que le proche n'est pas placé dans une manche ouverte.
- Je l'accepte pour trois raisons. Rien ne change sous le doigt. Lire le texte du jour et répondre prend plus de 21 s, donc la relecture de « Valider » tombe après le délai. Et le cas demande à la fois un proche partagé, une réponse en retard de plusieurs secondes et une ouverture dans ces secondes-là.
- Je ne demande pas de relecture automatique à la fin du délai. Elle remettrait un changement de contrat et un passage chez Apple, pour ce seul cas.

## Mesure

Deux compteurs côté serveur, sans rien montrer au joueur :
1. le nombre de réponses fermées avant 18h et jamais servies de la journée ;
2. le nombre de joueurs à qui « rien » a été servi pendant le délai, et pour qui une carte est arrivée ensuite.

Si le second reste proche de zéro, le point ci-dessus est clos.

## Décisions antérieures touchées

- **D-187 point 9** : C remplace « ouvrir une manche fixe tout » par « ouvrir ne fixe que ce que la manche montre ». À faire relire par Game design et Cohérence. Le chiffre du délai (15 ou 21 s) n'est plus un sujet d'UX avec C.
- **Mon avis précédent** (`docs/etape-6/rapports/depart-en-journee-18h-pile-ux.md`) : je retire ma recommandation de A, au vu de trois faits nouveaux (21 s, passage chez Apple, versions installées).
- `docs/produit.md` et `jeu/CONTRAT.md` : inchangés avec C. Aucun mot nouveau.
- Lignes rouges : aucune touchée, rien ne se révèle plus tôt.

## Limites

- **Lecture partielle, en 10 minutes.** Lus : ma définition, mon avis précédent, le rapport de Back-end en entier, et trois extraits de l'interface (`client.js:34` et `167-168`, `deviner.js:170-204` et `632-657`, `aujourdhui.js:222-247`). Je n'ai relu ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md` dans ce tour.
- **Je n'ai pas vérifié moi-même** ce que l'interface affiche quand une ouverture est abandonnée à 15 s. « Pas envoyé » et le renvoi viennent du rapport de Back-end, qui dit lui-même sa lecture partielle. À confirmer par Front-end. Cela ne change pas mon choix : B est écartée dans les deux cas.
- **Je n'ai pas lu le moteur des cartes.** Ce que C montre repose sur la description de Back-end. Deux points sont à confirmer sur la construction réelle. D'abord, qu'un visage montré dans la manche ouverte ne la quitte jamais. Ensuite, ce que le joueur voit pour un proche dont la réponse en retard est perdue (je suppose : un visage sans carte, comme avant).
- **Fréquences inconnues.** Les chiffres de Back-end viennent de mondes tirés au hasard. Je ne sais pas combien de joueurs ouvrent dans les 21 premières secondes sans révélation.
- **À tester avec de vraies personnes**, si le second compteur n'est pas proche de zéro : un joueur qui a lu « Rien à deviner aujourd'hui. » puis voit une carte remarque-t-il la contradiction, et la lit-il comme une erreur ?
- Je n'ai rien modifié. Je n'ai rien ouvert sous `jeu/textes/`, ni sous `docs/essai/`, ni les rapports `tension-t-*`.

Fichiers cités :
- docs/etape-6/rapports/depart-en-journee-18h-pile-ux.md
- docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md
- jeu/public/client.js
- jeu/public/ecrans/deviner.js
- jeu/public/ecrans/aujourdhui.js
