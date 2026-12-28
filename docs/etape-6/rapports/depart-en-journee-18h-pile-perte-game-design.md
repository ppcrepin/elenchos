<!-- La perte pesée par Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : la perte pesée par Game design

**Recommandation en une ligne.** Je garde C comme socle et je demande à Back-end de construire et de mesurer une variante bornée : pendant le délai, une manche qui s'ouvre ne montre pas le visage d'un proche partagé sans réponse enregistrée, seulement s'il me reste une autre manche pas encore ouverte qui a déjà des cartes. Cela reste à l'équipe, avec le chiffre dit au porteur sans l'adoucir.

La variante telle que vous la formulez, sans cette borne, est à écarter : elle montre de façon certaine qui n'a pas répondu (partie 2).

## 1. La perte reste-t-elle acceptable ?

**Oui comme plancher, non comme état final si la variante bornée tient.**

- **Le chiffre est conditionnel.** 53,8 % ne se produit que si trois choses arrivent ensemble :
  - un proche partagé a répondu dans les dernières secondes et sa réponse n'est pas encore enregistrée ;
  - le joueur est sur Deviner à 18h00:01, sans révélation à lire avant (selon Back-end) ;
  - la manche qui s'ouvre tire le visage de ce proche.
- **Je suppose cette rencontre rare, sans pouvoir le prouver.** Aucune source ne donne sa fréquence réelle.
- **C a fermé la perte du cas courant.** Sans ouverture pendant le délai, elle passe de 13,9 % à 0 %.
- **Ce que la perte ne touche pas** : la réponse compte pour le portrait et l'avis du cercle, rien ne bouge à l'écran, aucun titre n'est touché.
- **Mais c'est un recul chiffré face au code d'avant, dans cette case** : 53,8 % contre 19,0 %. J'avais accepté la cause, pas la taille, que je ne connaissais pas.
- **Ma règle** : une perte silencieuse qu'on peut réduire sans rien montrer ni rien faire bouger se réduit. On ne l'accepte en l'état que si la réduction coûte une fuite ou une règle validée.

**Aux trois horizons, pour C en l'état.**
- À 90 secondes : rien de visible.
- À une semaine : parfois une carte en moins. Dans un petit cercle, parfois une manche en moins (partie 3).
- À trois mois : rien, sauf si la rencontre est plus fréquente que je ne le suppose.

## 2. Les variantes

### V1. Votre variante, sans borne : à écarter

Pendant le délai, une manche qui s'ouvre ne montre aucun proche partagé sans réponse enregistrée. Son visage, et sa carte s'il en a une, vont après le délai dans une manche pas encore ouverte.

**Exemple fictif.** Marie est dans « Amis » et « Famille ». Hugo est dans les deux. Dans « Famille », personne d'autre n'a répondu. « Amis » s'ouvre seule à 18h00:01, sans le visage de Hugo.
- Si la réponse de Hugo s'enregistre à 18h00:10 : « Famille » reçoit sa carte et son visage. Rien n'est perdu.
- Si Hugo n'a pas répondu : « Famille » n'a aucune carte, donc son visage n'a nulle part où aller. Marie voit « Amis » sans Hugo, puis « Rien à deviner dans ce cercle aujourd'hui ». Elle sait, à coup sûr, que Hugo n'a pas répondu.

- **Contre D-065 point 1 : violée.** Aujourd'hui, le visage de Hugo sans réponse est proposé dans « Amis », la seule manche qui a des cartes, et Marie ne peut pas trancher.
- **Contre D-011 : ce serait une quatrième exception.** Un proche ne serait proposé dans aucune manche alors qu'une manche a des cartes, et elle irait contre le but même de D-011.
- Ce cas n'a rien de rare dans un cercle de trois.

### V2. La même, bornée : recommandée, à construire et à mesurer

Pendant le délai, une manche qui s'ouvre ne montre pas le visage d'un proche partagé sans réponse enregistrée, **seulement s'il me reste au moins une autre manche pas encore ouverte qui a déjà des cartes enregistrées**. Sinon, elle le tire comme aujourd'hui avec C.

- **Rien ne bouge dans une manche ouverte.** Elle s'ouvre sans ce visage et le reste.
- **Le visage a toujours un point de chute**, que Hugo ait répondu ou non : jamais « nulle part » par l'effet de la variante.
- **D-011 et sa troisième exception : tenues dans leur but, lettre à préciser.** Le proche sans réponse reste proposé dans une seule manche qui a des cartes. Seul change, pendant 21 secondes, le « tirage invisible » de la cinquième puce de la règle 3 : il devient « une manche pas encore ouverte ».
- **D-065 point 1 : aucune certitude sur qui n'a pas répondu.** Un visage absent de la première manche s'explique de trois façons : pas de réponse, réponse en cours d'enregistrement, ou réponse placée ailleurs par la règle 3.
- **Deux effets de bord, à faire juger par Cohérence.**
  - Pendant le délai, un proche partagé montré dans la manche ouverte a forcément une carte dedans. C'est une certitude sur qui a répondu, pas sur qui n'a pas répondu. Elle ne sert qu'à qui connaît la règle et sait qu'il a ouvert dans les 21 secondes.
  - L'absence d'un visage dans la première manche penche un peu vers « pas répondu », sans le prouver. La règle 3 crée déjà des penchants de ce genre (« là où son absence viderait la manche »).
- **Le test 6 de mon choix tient** : un proche sans réponse et un proche en cours d'enregistrement sont traités de la même façon.
- **Ce qu'elle ne répare pas** : aucune autre manche n'a de cartes à 18h00:01. Le visage est alors montré dans la manche ouverte, la carte est perdue, et l'autre manche, que cette carte aurait rendue jouable, reste vide.
- **Gain : inconnu.** Je ne donne pas de chiffre. Back-end doit rejouer ses mondes.
- **Aux trois horizons** : rien de visible à 90 secondes ; moins de cartes perdues à une semaine ; rien à trois mois.

### V3. Montrer le visage dans deux manches : écartée

Le visage reste dans la manche ouverte, sans carte, et revient avec sa carte dans l'autre.
- Elle fermerait aussi le cas que V2 ne répare pas.
- Mais un visage dans deux manches n'existe dans aucun autre cas : il dirait à coup sûr « sa carte est dans la seconde ».
- Elle change R8 (D-030), règle validée. Ce serait au porteur. Je ne la propose pas.

### V4. Servir la carte ailleurs sans le visage : écartée

Une carte dont l'auteur n'est pas parmi les visages proposés ne peut pas être trouvée.

### V5. Retarder l'ouverture automatique : déjà écartée

Ce sont A et B, écartées au point 9. Je ne les rouvre pas.

### Critère pour adopter V2

V2 remplace C si les trois conditions tiennent. Sinon C reste telle quelle, et le rapport dit pourquoi.

1. Sur les mêmes mondes, la perte avec ouverture à 18h00:01 baisse nettement, et la case sans ouverture reste à 0 %.
2. Un invariant nouveau tient sur les mondes au hasard : la variante ne laisse aucun proche partagé sans manche alors qu'une de mes manches a des cartes.
3. Les quatre invariants de mon test 7 et les 14 versions faussées tiennent, plus une version faussée propre à V2 (la borne retirée, ce qui donne V1).

## 3. Équipe ou porteur ?

**Équipe, par délégation, à deux conditions.** Ce n'est pas à moi de juger la délégation en dernier : le Vérificateur le fera.

- **Pourquoi équipe.**
  - La nature de la perte n'a pas changé avec le chiffre : une carte manquante dans une fenêtre de 21 secondes, déjà nommée au point 9.
  - Rien ne s'affiche de nouveau.
  - V2 ne précise qu'une exception déjà arbitrée par l'équipe (D-065 point 1, ratifiée par D-069).
- **Le précédent du point 8 s'applique au cas que V2 ne répare pas** : une manche vide que la règle 3 aurait évitée. Je ne le nie pas. La différence que je vois est la durée : 21 secondes et une rencontre de trois conditions, contre toute une journée d'entrée. Si le Vérificateur ne retient pas cette différence, la question va au porteur.
- **Condition 1.** La ligne au porteur dit le chiffre tel qu'il est : dans ce cas précis, plus de cartes perdues qu'avant la correction, sur des mondes inventés.
- **Condition 2.** V2 est essayée, ou la raison de ne pas la faire est écrite.

**Va au porteur, en QCM, si l'un de ces cas se présente.**
- L'équipe préfère V3, ou toute variante qui touche R8 ou l'écran.
- Les compteurs proposés par UX montrent, avec de vrais joueurs, que la rencontre n'est pas rare.
- Le Vérificateur maintient sa lecture du point 8.

**QCM prêt pour ce cas** (à réécrire par UX selon D-082) : « Quand un proche répond à la toute dernière seconde et que tu ouvres le jeu à 18h pile, que préférez-vous ? »
1. **(Recommandé) Sa carte peut manquer ce jour-là, rien ne bouge à l'écran.** Sa réponse compte quand même pour le reste ; c'est le choix le plus discret.
2. **Son visage peut apparaître dans deux de tes cercles ce jour-là.** Aucune carte perdue, mais cela trahit où est sa carte et change une règle validée.
3. **Un court écran d'attente à 18h pour ceux qui n'ont pas de révélation.** Aucune carte perdue, mais le rendez-vous de 18h commence par une attente.

## Décisions antérieures touchées

- **D-187 point 9, « le reste ouvert »** : la perte « visage montré dans la manche ouverte » est pesée. Acceptable comme plancher ; V2 est demandée pour la réduire.
- **D-187 point 9, règle et lettre de la règle 3** : si V2 est adoptée, une phrase s'ajoute. Par exemple : « Une manche ouverte pendant ces secondes ne montre pas un proche qui attend, s'il me reste une autre manche pas encore ouverte qui a des cartes. » À relire par Cohérence.
- **Règle 3, cinquième puce (D-065 point 1, D-069)** : avec V2, le « tirage invisible » est remplacé pendant 21 secondes par un choix forcé. C'est une précision de la troisième exception à D-011, pas une quatrième.
- **D-011** : tenue par C et par V2. V1 la violerait.
- **R8 (D-030)** : tenue par C et V2. V3 la changerait.
- **Mon choix du 28 décembre, partie 6** : test 6 tenu ; un invariant s'ajoute au test 7 si V2 est construite.
- **D-187 point 8** (précédent du Vérificateur), **D-102 point 1**, **D-110 point 3** : appliqués à la question 3, sans les modifier.
- **Règle 6** et **`produit.md`** : non touchés.

## Limites

- **Lecture partielle, en 15 minutes.** Lus : ma définition, D-187 points 6 à 9 et ses décisions touchées, D-011, D-065 point 1, les titres de D-102 et D-110, la règle 3 de `regles.md`, mon choix et le rapport de construction. Je n'ai lu en entier ni `decisions.md` ni `projet.md`, ni `vision.md`, ni le code.
- **V2 est raisonnée sur le papier, pas mesurée.** Son gain est inconnu. Il peut être faible si, dans les mondes de Back-end, l'autre manche est souvent sans cartes à 18h00:01.
- **Mon analyse des fuites porte sur deux cercles.** Trois cercles, ou deux manches ouvertes pendant le délai, sont à couvrir par les mondes au hasard.
- **Les deux effets de bord de V2 sont des penchants, pas des certitudes sur qui n'a pas répondu.** Je les juge tolérables ; Cohérence, et Juridique s'il le faut, doivent le confirmer.
- **« Rare » est une hypothèse.** À observer avec de vraies personnes : la part des réponses données dans la dernière minute avant 18h, et la part des joueurs sur Deviner à 18h00:01 sans révélation.
- **La manche vide que la règle 3 aurait évitée reste** dans les petits cercles, avec C comme avec V2. Je ne connais aucune variante qui la ferme sans attente à l'écran ni changement de R8.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/game-design.md
- docs/decisions.md
- docs/etape-6/regles.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-choix-game-design.md
- docs/etape-6/rapports/depart-en-journee-18h-pile-construit.md
