<!-- Juridique, la marque journée fixée, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La marque « journée fixée » : l'avis de Juridique

**Verdict : avec conditions.** Je n'ai pas d'objection de principe. Il y a cinq conditions de conception, toutes peu coûteuses. La décision reste délégable : rien ne va au porteur.

## 1. Une donnée personnelle de plus, et ce qu'elle dit

**Qualification.** C'est bien une donnée personnelle de plus, au sens formel. Elle est rangée sous l'identifiant du joueur, donc elle se rattache à une personne identifiable (RGPD, art. 4.1). Elle est pseudonymisée et reste personnelle (art. 4.5, considérant 26). C'est une donnée ordinaire, pas une donnée de l'art. 9 :
- elle ne dépend d'aucune réponse, ni de son contenu, ni même du fait qu'un proche a répondu (condition C3) ;
- avoir un compte dit déjà qu'on joue, et la marque n'ajoute rien sur une opinion.

Ce n'est pas un nouveau traitement. C'est une donnée de plus dans « faire tourner le jeu » (usage 1, D-042 point 2), de la même famille que les places du jour, le « déjà vu » de la révélation et l'étape vue de la révélation (`donnees.md`, partie 4). Elle ne déclenche pas à elle seule une analyse d'impact nouvelle : elle y entre comme une ligne de plus.

**Ce qu'elle dit de plus que les places du jour : presque rien.** Cohérence et Game design ont raison sur le fond, avec deux nuances qui ne changent pas la qualification :
- **Le joueur a au moins un proche.** La marque dit en plus qu'un calcul a eu lieu après le délai de 21 secondes. Concrètement, le joueur a lu ou joué après environ 18h00:21, et pas seulement ouvert une manche pendant le délai. C'est une précision d'une vingtaine de secondes sur un soir, sans heure gardée.
- **Le joueur n'a aucun proche placé** (aucune ligne de place). La marque dit à elle seule « il a ouvert le jeu à partir de 18h la veille ». C'est la même nature que le « déjà vu » de la révélation : une trace de sa propre présence, sans heure, pendant environ 34 heures. Back-end peut s'abstenir de l'écrire dans ce cas si c'est plus simple. Juridiquement, c'est indifférent.

**Ce qu'elle dit de moins : rien sur personne d'autre.** Une ligne de place concerne deux personnes, le joueur et le proche, et peut porter un indice de participation du proche. La marque ne concerne que le joueur. Les deux difficultés propres aux places disparaissent donc :
- l'art. 15.4 (ne pas donner à Hugo ce qui concerne Marie) ;
- l'effacement des lignes où le joueur est le proche.

**Le bilan.** Fermer l'écart ôte une source possible de « il n'a pas répondu » visible (Game design ne sait pas si les 832 et 122 écarts visibles peuvent découvrir un proche). Le prix est un bit sur le joueur lui-même. C'est l'échange que demande la protection des données dès la conception (art. 25). Ne rien garder du tout reviendrait à accepter l'écart tel quel, ce qui irait au porteur. Garder une heure serait pire (D-066 point 4). La marque est donc la donnée minimale (art. 5.1.c).

## 2. Les quatre points de D-187 point 6, pour la marque

1. **Carte du code** : oui, une entrée. Le test `carte.test.ts` impose déjà que les tables et les colonnes de la base soient exactement celles de la carte, avec le type de leur forme. Les noms ci-dessous sont des hypothèses, que Back-end fixe :
   ```ts
     // La marque « journée fixée » (D-187 ; Back-end, Juridique, 28 décembre 2026) : pour un jour de jeu, le fait que la
     // répartition des cartes du joueur est fixée. Ni heure, ni cercle, ni proche, ni nombre. Elle ne dépend que de l'heure
     // et des gestes du joueur, jamais d'un proche ; seul le calcul de sa journée la lit. Donnée ordinaire, pas de l'art. 9.
     journee_fixee: {
       usage: 1, duree: 'Valable jusqu’au 18h qui finit son jour de jeu, puis effacée au ménage qui suit, dans la même passe que les places du même jour ; effacée par « Tout effacer », dans sa transaction ; dans son fichier « Emporter mes données », le jour seul',
       colonnes: { joueur_id: 'reference', jour: 'date' },
     },
   ```
   Si Back-end range la marque dans une table existante, par exemple une nouvelle valeur d'`objet` dans `vu`, le texte de durée de cette table doit la nommer. Le test vérifie les tables et les colonnes, pas les valeurs d'une liste : il ne la verrait pas.
2. **Carte des données** (`donnees.md`, partie 4) : une ligne à part, juste après celle des places. Une ligne fusionnée serait fausse, car l'effacement des places « où il est le proche » ne vaut pas pour la marque.
   > | Marque « journée fixée » : pour un jour de jeu, le fait que la répartition des cartes du joueur est fixée ; le joueur et le jour, sans heure, cercle, proche ni nombre | 1 | Scalingo | Jusqu'au 18h qui finit le jour de jeu, effacée dans la même passe que les places du même jour ; effacée par « Tout effacer » | Juridique, 28 décembre 2026 ; Back-end (forme) ; D-187 |
3. **« Emporter mes données »** : à inclure. Trois options, la recommandée en premier.
   - **(Recommandé) Une clé à part dans `en_cours`, avec le jour seul**, par exemple `"journee_fixee": ["2026-12-29"]`, plus une phrase dans `ENTETE`, placée juste après celle de `places_du_jour`. Cette dernière ne change pas : « une ligne par proche » reste vrai. Raison : c'est l'accès de l'art. 15.3, lisible (art. 12.1), et le précédent de `reprise_revelation` va dans ce sens. Phrase proposée, à relire par UX :
     > '« journee_fixee » : les jours où le jeu a fini de fixer tes places du jour. Le jeu ne garde que ce jour, sans heure ni rien d’autre. Il s’en sert pour la même raison que ces lignes, et l’efface en même temps qu’elles.'
     La date suit la même convention que celle des places (« à partir de 18h la veille ») : UX vérifie qu'elle se lit de la même façon.
   - **Un champ dans `places_du_jour`.** Cette option est plus courte, mais elle mêle deux choses. Il faudrait en plus corriger la phrase déjà arrêtée.
   - **Ne pas l'inclure.** C'est déconseillé : l'en-tête « ce qu'Elenchos garde de toi » deviendrait faux.
4. **Effacement avec le compte** : une clé étrangère vers le joueur, avec effacement en cascade. « Tout effacer » l'efface dans sa transaction, et le rejeu des effacements après une restauration la couvre aussi. Il n'y a aucune ligne « côté proche » à traiter.

## 3. La politique de confidentialité et les pages pour les joueurs

- **La politique de confidentialité (« Qui, durée, droits ») : aucun mot ne change.**
  - Elle décrit des familles de données, et les places n'y sont pas nommées non plus.
  - « Pour ne pas te le montrer deux fois » couvre le but. « Tant que ton compte existe » reste vrai comme durée maximale.
  - « Tout effacer… tout de suite » reste vrai grâce à la cascade.
- **La fiche de confidentialité d'Apple : aucun changement.** La marque relève de « Gameplay Content » (la logique du jeu) ou, au pire, de « Usage Data › Product Interaction ». Les deux sont déjà déclarés : liés à la personne, « App Functionality », sans pistage (`sortie/juridique.md`, partie 4.1). Le manifeste de l'application suit la fiche.
- **La version envoyée à Apple, `produit.md`, les règles et les écrans : aucun changement.** La marque est côté serveur. Elle sert à ce que le code fasse ce que la règle 3 dit déjà.
- **Seul change l'en-tête du fichier téléchargé : une phrase de plus.** La phrase des places a été arrêtée par délégation (D-187 point 6, UX puis Juridique). Elle n'est pas encore en ligne. Une phrase de même nature, ajoutée avant la même mise en ligne, a le même statut.
- **Conclusion : délégable.** D-102 point 3 n'est pas touché. Rien de déjà gardé n'est effacé, et aucune promesse ne change.
- Suggestion non bloquante : joindre la phrase et la ligne de la carte au prochain lot montré aux avocats du porteur (D-157 : « ils relisent tout »), sans attendre leur retour pour construire.

## 4. Durée de conservation : la même que les places

- La marque vaut jusqu'au 18h qui finit son jour. Elle part au ménage qui suit, vers 4h, soit environ 34 heures au plus. « Moins de 24 heures » ne s'écrit jamais dans un texte pour les joueurs (D-187 point 6).
- Elle est effacée dans la même passe que les places du même jour, jamais après elles. Une marque qui survivrait seule serait une pure trace de présence.
- Une durée plus courte demanderait un calcul à 18h pile, ce que D-187 point 5 écarte, pour aucun gain.
- Elle est effacée avec le compte, tout de suite.
- **À surveiller** : si le ménage échoue plusieurs jours de suite, les marques s'accumulent et forment un journal des présences. Le risque est le même pour les places, et la procédure d'incident de `donnees.md` (partie 4) le couvre déjà.

## 5. Conditions à poser à Back-end avant la construction

- **C1. Contenu fermé.** Le joueur et le jour, rien d'autre. La forme est `date`, jamais `instant`. Pas de colonne de création, pas de valeur par défaut à l'heure courante. Pas de cercle, de proche, de nombre ni de version.
- **C2. Pas de trace ailleurs.** Aucune ligne de journal qui associe le joueur et le moment de la fixation (P-07 : aucune donnée de joueur dans les journaux).
- **C3. Elle ne dépend que du joueur et de l'heure.** Sa présence ne doit jamais varier avec l'état d'un proche : réponse en cours d'enregistrement, pause, départ. Sinon, elle redevient un indice de participation d'autrui, et cet avis est à refaire.
- **C4. Usage 1 seul.** Seul le calcul de la journée du joueur lui-même la lit. Jamais le calcul d'un autre joueur. Jamais une mesure : c'est un compteur tout trouvé des « joueurs actifs du jour », et ce réemploi serait un but nouveau (art. 5.1.b et 6.4), avec un nouvel avis et le respect du refus des mesures (D-066 point 3).
- **C5. Forme explicite et effacement.** Une table à part ou une valeur d'une table existante : les deux sont acceptables, si la carte la nomme. Jamais une ligne spéciale glissée parmi les places, par exemple avec un proche vide : « une ligne par proche » deviendrait faux. Clé étrangère avec effacement en cascade, et ménage dans la même passe que les places.

**Tests à ajouter**, pour la mise en ligne :
1. après « Tout effacer », la marque a disparu dans la même transaction ;
2. le ménage l'efface dans la même passe que les places de son jour ;
3. sur les mondes tirés au hasard, mêmes gestes de Marie, avec ou sans réponse de Hugo en cours d'enregistrement : la marque est présente ou absente de la même façon (C3) ;
4. ce que voit Hugo est identique, que Marie ait sa marque ou non (C4) ;
5. le fichier de Marie contient sa marque, avec le jour seul.

Le type `date` est déjà contrôlé par `carte.test.ts`.

**Niveaux.** C1 à C5 : à fixer avant la construction, car elles décident de la forme. Les quatre points et les tests : avant la mise en ligne. Rien n'est bloquant au-delà.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Complétés** : D-187 point 5 (une donnée de plus par joueur et par jour) et D-187 point 6 (les quatre points valent pour la marque, sans le volet « où il est le proche »).
- **Tenus** :
  - D-187 point 6 : rien ne change dans la politique de confidentialité, la fiche d'Apple ni la version envoyée ;
  - D-163 : la politique de confidentialité ne change pas ;
  - D-102 point 3 : rien de déjà gardé n'est effacé ;
  - D-048 ; D-065 point 1 (la marque le renforce plutôt) ; D-120 (une restauration peut ramener une marque ancienne : même genre de perte, déjà accepté).
- **Appliqués** : D-042 point 2 (usage 1, liste fermée) ; D-066 point 4 (sans heure gardée sous la personne) ; P-07 ; P-36 ; le précédent de `reprise_revelation` dans le fichier.
- **Nuance sur Cohérence (partie 3) et Game design (partie 2)** : « ce que ses places disent déjà » est vrai en substance, inexact dans deux cas limites (aucun proche placé ; une ouverture seulement pendant le délai). Ce n'est pas une décision.

## Limites

- Je ne suis pas avocat, et ceci n'est pas un avis juridique définitif. Mon état du droit date de juin 2026. Les articles du RGPD sont cités de mémoire, sans recherche web.
- Les catégories d'Apple sont reprises de `sortie/juridique.md` (partie 4.1), sans les revérifier ce jour sur la page d'Apple.
- **Ce que j'ai lu.** En entier : ma définition, les deux rapports du brief, le rapport de Back-end sur la piste à chaque calcul, mes deux avis précédents sur la place du jour et la phrase d'« Emporter mes données ». D-187 en entier, plus D-066, D-102, D-157, l'en-tête de D-158 et D-163. La partie 4 de `donnees.md`, le §9 de `projet.md`, des extraits de `carte.ts`, la liste des tests de `carte.test.ts`, et la fiche de confidentialité d'Apple.
- **Ce que je n'ai pas lu**, faute de temps : `decisions.md`, `projet.md` et `vision.md` en entier.
- Je juge sur le principe. Je n'ai lu ni le code de la branche, ni la forme exacte que Back-end décrit en ce moment. Si cette forme contredit C1 à C5, l'avis est à reprendre sur ce point.
- **Hypothèses à confirmer par Back-end** : le moment de la fixation ne dépend que de l'heure et des gestes du joueur (C3) ; la clé étrangère est possible avec les règles d'accès de la base ; le jour de la marque suit la même convention que celui des places.
- **Avec de vraies personnes** : faire lire la nouvelle phrase devant un fichier téléchargé après 18h, puis demander « que garde le jeu ce jour-là, et jusqu'à quand ? ».
- **Interdits** : je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`. Aucune donnée réelle de joueur.

Fichiers pertinents :
- docs/etape-6/rapports/depart-en-journee-deux-cas-etroits-coherence.md
- docs/etape-6/rapports/depart-en-journee-deux-cas-etroits-game-design.md
- docs/etape-6/rapports/depart-en-journee-piste-a-chaque-calcul.md
- docs/etape-6/rapports/depart-en-journee-juridique.md
- docs/etape-6/rapports/depart-en-journee-emporter-juridique.md
- docs/etape-6/donnees.md (partie 4)
- jeu/src/base/carte.ts
- jeu/tests/socle/carte.test.ts
- docs/etape-6/sortie/juridique.md (partie 4.1)
