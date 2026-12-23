<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : le curseur d'un proche, lu d'un soir à l'autre

*23 décembre 2026. Juridique n'est pas avocat.*

## 1. Réponse

### Ce que c'est, en droit

Deviner de quel côté une personne nommée a penché sur un texte connu, c'est apprendre son opinion politique. C'est une donnée sensible, même quand on la déduit (RGPD, art. 9 ; Cour de justice de l'UE, C-184/20, 1er août 2022, de mémoire).

Personne de nouveau ne la reçoit : ce sont les proches du même cercle, qui voient déjà le portrait (la carte d'accord le dit). Ils en apprennent seulement un peu plus que prévu : la maquette 2.7c dit « jamais les réponses que Marie n'avait pas à deviner ». C'est le même genre de risque que la répartition des réponses, que le porteur a choisie en le sachant (D-025).

### 1. La phrase, mot pour mot, et sa place

> « Ton portrait, tel que ton cercle le voit, bouge un peu après chaque révélation de 18h. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée. »

- **Où** : dans « Qui voit quoi », juste après la ligne du portrait (« Ton cercle voit aussi ton portrait : … »), et avant « Tes trois premières réponses ». Elle vaut aussi pour `/confidentialite` et pour la version Chrome, qui reprennent le même texte.
- **Quand** : dans la version où la page passe au présent pour le portrait vu par le cercle.
- **Pourquoi ces mots** :
  - « tel que ton cercle le voit » : dans Moi, le portrait bouge à chaque réponse, pas à chaque révélation ;
  - « et si ta raison allait dans le même sens » : c'est ce que l'on déduit vraiment. La bande bouge d'un pas entier, d'un demi-pas, ou pas du tout. Le taire serait en dire moins que ce qui se lit (art. 5.1.a) ;
  - « jamais été montrée » est plus clair que « il ne l'avait pas à deviner ».
- La phrase suit le modèle de celle de la répartition, déjà dans la page : « Dans un petit cercle, elle peut laisser deviner qui a dit quoi… ».

### 2. L'information suffit-elle ? Oui, à deux conditions

- **L'information ne remplace pas la minimisation.** Elle répond à l'obligation de loyauté et de transparence (art. 5.1.a et 12). La minimisation (art. 5.1.c) et la protection dès la conception (art. 25) se jugent à part : coût des mesures, état de l'art, risque.
- **Les deux tiennent, pour trois raisons.**
  - Le portrait vu par le cercle est un usage validé (D-010, question 2), et il est nécessaire au jeu.
  - Un portrait qui bouge à chaque réponse révélée se lit toujours par différence. Les remèdes analysés par Game design ne font que réduire la fuite, en abîmant le jeu :
    - arrondir le curseur protège à moitié et abîme le dessin ;
    - ne le faire bouger que le dimanche ne protège presque rien ;
    - ne montrer que les curseurs nets laisse l'écran d'un proche vide pendant environ deux mois.
  - Le reste vient de l'initiative d'un joueur qui compare, pas de ce que le jeu montre.
- **Condition 1 : rien ne doit rendre la comparaison facile.** C'est la vraie mesure de minimisation.
  - Sur l'écran d'un proche : ni animation, ni marque « nouveau », ni historique, ni affichage d'avant et après.
  - La « trace » proposée pour Moi (D-106, point 3) ne s'étend jamais à cet écran.
  - Cette règle, aujourd'hui vraie dans les faits, doit être écrite dans la règle 19 ou dans le contrat, et vérifiée par un test.
- **Condition 2 : rien ne bouge avant 18h** (lecture A de la règle 19). C'est déjà construit ; le test doit rester.
- **Les cercles de six à dix.** C'est là que la fuite ajoute le plus : le côté de deux à six membres nommés, que l'avis du cercle ne donnait pas.
  - Elle reste dans le cercle, chez des proches qui ont choisi de jouer ensemble.
  - Elle demande un effort de lecture que le jeu ne facilite pas, d'après la condition 1.
  - Elle est dite.
  - À noter : avec le lot de lancement, ces cercles seront rares.
- **Un adolescent dans un cercle familial** (le cas de D-025).
  - Dans une famille de trois à cinq, les parents voient déjà presque tout : toutes les cartes jusqu'à quatre membres, et l'avis du cercle. La comparaison n'y ajoute guère que le sens de la raison.
  - L'exposition qui pèse vient du cœur du jeu, que l'adolescent a accepté dès 15 ans (loi Informatique et libertés, art. 45, de mémoire). Elle ne vient pas de ce détail.
  - Ce qu'il faut : une phrase qu'un jeune de 15 ans comprend (art. 12.1, « en particulier pour un enfant ») ; celle-ci est en mots simples.
- **Ni la carte d'accord, ni un nouvel accord.** La carte dit déjà que le cercle verra un portrait tiré des réponses. Rien ne change dans l'usage des réponses (D-079, point 2). La phrase complète le second niveau d'information.
- **Pour l'avocat et la future analyse d'impact.** Ce point rejoint D-025, sous un seul titre : « ce que le cercle peut déduire, nom par nom ». Ces deux relectures restent suspendues jusqu'après la sortie (D-056, D-075).

### 3. Si l'information ne suffisait pas : le seul remède, et mon choix

- **Je confirme l'analyse de Game design** : seul « ne montrer d'un proche que ses curseurs nets » réduit vraiment la fuite. Il ne l'éteint pas : un curseur net bouge encore d'un à six centièmes de la piste.
- Les autres pistes ne protègent presque rien : un seuil de réponses avant d'afficher un curseur, un retard d'une réponse, de grandes zones. Le mouvement suivant trahit toujours une réponse.
- Ce remède changerait la règle 19, D-010 (question 2) et l'écran 4.3 (D-014). La question irait donc au porteur (D-110, point 3).
- **Si on lui pose la question, je recommande « Le garder, et le dire aux joueurs ».** La fuite reste dans le cercle, et apprend surtout ce que les cartes et l'avis du cercle apprennent déjà. Le remède vide le portrait des proches deux mois sans fermer la fuite.
- **Pas de QCM nécessaire, à mon avis.** Mais le porteur doit le savoir, après coup et en clair : la ligne proposée par Game design convient.

### Niveau

À traiter avant la sortie : la phrase, et la règle écrite et testée de la condition 1. Pas bloquant au-delà.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- **Règle 19 (D-052, lecture A) et D-010, question 2** : tenues. La règle 19 gagne une ligne : rien ne signale le mouvement du portrait d'un proche.
- **D-106, point 3** : la trace, si elle revient un jour, ne vaut que pour Moi.
- **D-025** : le précédent est suivi, et le point rejoint la même réserve pour l'avocat.
- **D-079, point 2, et la carte d'accord (D-061)** : aucun nouvel accord.

## 3. Limites et doutes

- **Je ne suis pas avocat.** L'arrêt C-184/20 et l'article 45 de la loi Informatique et libertés sont cités de mémoire.
- **Ce que j'ai lu.** Les tailles des mouvements viennent du calcul de Game design, que je n'ai pas refait. J'ai lu la partie 1 de son rapport, pas le constat 3 de la revue du lot 4 en entier.
- **Ce qui n'est pas prouvé.** Le jugement « la comparaison demande un effort » est un raisonnement, pas une mesure.
- **À essayer avec de vraies personnes** :
  - des joueurs comparent-ils le portrait d'un proche d'un soir à l'autre ?
  - un adolescent comprend-il la phrase ?
  - un parent s'en sert-il ?

**Fichiers lus** : `docs/etape-6/rapports/game-design-questions-revues-23-decembre.md` (partie 1) ; `docs/etape-6/regles.md` (règles 17 et 19) ; `jeu/public/textes/reglages.js` (« Qui voit quoi ») ; `docs/decisions.md` (D-010, D-025, D-052, D-079, D-106).
