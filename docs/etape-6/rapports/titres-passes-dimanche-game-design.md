<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Les titres passés le dimanche soir : l'avis de Game design

## Recommandation : la forme A

1. Je recommande A. Chaque ligne suit sa propre borne, et un badge déjà vu ne quitte jamais Le Cercle.
2. Le Pas de Côté de jeudi a passé son « 18h suivant » le vendredi. Le retenir le dimanche va plus loin que la règle et ne cache rien, puisque toutes les lignes du dimanche attendent.
3. B retire, jusqu'à 24 heures et au moment où le cercle se retrouve, le badge le plus rare du jeu (environ un par mois dans un cercle de cinq). Son titulaire le lit dans Mes titres et ne le trouve plus dans son cercle : cela ressemble à une panne.
4. Le coût de A est une semaine qui se remplit en deux temps. C'est le cas de toute révélation : on ajoute, on ne retire jamais.
5. A ferme aussi la fuite du constat 1 avec le même filtre. Sur les trois horizons : à 90 secondes, rien ne change pour qui ouvre la révélation. À une semaine et à trois mois, les titres passés gardent tout ce qu'on a vu une fois.

Exemple (fictif). Dimanche à 18h02, Paul ouvre Le Cercle avant sa révélation. Avec A, les titres passés montrent déjà « Le Pas de Côté : Thomas, Inès, Paul », son badge de jeudi. À 18h06 il a vu les titres, et la semaine se complète. Avec B, il ne voit son badge nulle part dans Le Cercle, seulement dans Mes titres.

## Choix courant ou changement de règle

**C'est un choix courant**, fait par délégation (D-102 point 1). Ce n'est pas un changement de règle au sens de D-110 point 3. Trois choses ne changent pas : qui reçoit un titre, ce qui se révèle, et le moment où une chose est montrée pour la première fois. C'est la même lecture que pour D-115 point 22 et D-116 point 4.

Décisions touchées :
- **La lettre de D-115 point 22 change** : « La semaine tout juste close entre dans les titres passés au même moment que sous les visages, avec la même marque ». L'ajout de la lecture 3 de D-115 point 24 change aussi (« une fois vue annoncée »). Lettre proposée : « Une ligne d'un jour d'avant le jour révélé entre dans les titres passés à 18h, quand elle quitte les visages. Une ligne du jour révélé y entre une fois vue annoncée, ou au 18h suivant. » Le fond tient : rien n'est montré avant d'avoir été vu annoncé, ou avant le 18h suivant.
- **Le porteur l'apprend après coup.** La lecture 3 était marquée « À dire au porteur », donc on le lui dit en une ligne dans le prochain message. Ligne proposée : « Le dimanche soir, un badge rare gagné dans la semaine passe tout de suite de sous le visage aux titres passés. Les titres du dimanche s'y ajoutent quand le joueur les a vus. »
- **Ce qui tient :**
  - la phrase du contrat 2.11, « Mes titres ne montre jamais plus que Le Cercle », redevient vraie ;
  - la règle 14 (« vit comme un titre […] dans les titres passés ») est mieux tenue qu'avec B ;
  - D-116 point 4 b tient : une ligne absente de la révélation n'arrive qu'au 18h suivant.
- **Une référence est fausse.** La revue et le brief citent « D-122 point 4 ». Le texte cité (« l'étape vue la plus avancée » ; l'exemple « Paul n'a pas répondu au texte révélé dimanche ») est en fait dans D-116 point 4, en a et en b. D-122 n'a que deux points. Il faut corriger la revue, et citer le bon numéro dans l'entrée à venir.

## Limites

- **Lecture partielle.** En 8 minutes, j'ai lu :
  - dans `docs/decisions.md` : D-110, D-115 points 20 à 24, D-116 points 4 et 5, D-122 ;
  - la règle 14 de `docs/etape-6/regles.md` ;
  - la revue.

  Je n'ai lu en entier ni `projet.md`, ni `vision.md`, ni `produit.md`, ni le code. Je raisonne sur les scénarios de la revue.
- **Hypothèse jamais vue avec de vrais joueurs** : peu de joueurs ouvrent les titres passés avant leur révélation le dimanche à 18h. Celui qui le fait voit pendant quelques minutes une semaine sans Devin ni Mystère. Va-t-il croire qu'il n'y en a pas eu ? À observer en bêta.
- **Les pages des titres passés (D-112).** Une semaine qui grossit peut changer la pagination d'une visite à l'autre. C'est à UX de vérifier que la semaine en cours ne change pas de page.
- **Un petit écart dans le filtre proposé.** Une ligne du dimanche attend aussi le dernier titre du cercle (`vu.semaine`). Le Pas de Côté de Marie gagné ce dimanche peut donc être sous son visage quelques minutes avant d'entrer dans les titres passés. Ce n'est pas une disparition, puisqu'il n'y était pas encore. Le contrat doit l'écrire de la même façon.
- **Le cas long reste.** Si la révélation n'a aucun titre pour ce cercle, ou si le joueur est arrivé après la fermeture, les lignes du dimanche attendent jusqu'au lundi 18h. C'est le coût déjà accepté en D-116 point 4 b. Avec A, les lignes des jours d'avant, elles, ne manquent plus.
- **Un QCM est prêt** au cas où Cohérence y verrait une règle. Question « Titres passés le dimanche soir » :
  - « Le badge de la semaine passe tout de suite aux titres passés (Recommandé) » : un badge déjà vu ne disparaît jamais, et les titres du dimanche s'ajoutent une fois vus.
  - « Toute la semaine attend les titres du dimanche » : la semaine paraît d'un bloc, mais un badge déjà vu disparaît du cercle pendant jusqu'à 24 heures.

Sources lues : `docs/etape-6/rapports/integration3-partie4-revue-vu-annonce.md`, `docs/decisions.md` (D-115 l. 1225 à 1254, D-116 l. 1483 à 1543), `docs/etape-6/regles.md` (règle 14, l. 283 à 294).
