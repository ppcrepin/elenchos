<!-- Construction, selon Back-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : comment le construire, selon Back-end

**En bref.**
- La base ne garde pas de quoi refaire la journée « telle qu'à la fermeture ». Il faut une donnée nouvelle, petite. Pour chaque joueur, elle note la **place du jour** de chacun de ses proches : le cercle où ce proche lui est servi et proposé, ou « nulle part ». Elle ne contient rien de la réponse et ne dure que jusqu'à 18h, fin du jour de jeu. Il faut une ligne de Juridique.
- On écrit cette place à la **première lecture** du joueur, pas à 18h. C'est le joueur lui-même qui l'écrit, dans ses seuls cercles. Avant cette lecture, il n'a rien vu : tirer sa journée plus tard ne se remarque pas.
- **Migration : oui** (une table). Le calcul du portrait n'est pas touché.
- Coût : environ 5 jours. Tout ce travail resservira tel quel au retrait d'un membre.
- Deux écarts à la lettre de la règle de Game design. Ils sont invisibles pour le joueur, et Game design doit les accepter (point 1.4).
- Le test rouge passe avec la correction, en premier commit de la même branche. Il ne va jamais seul sur `main`.

Les chemins de code sont sous `jeu/src/`.

## 1. Comment la construire

### 1.1 Sans donnée nouvelle : non

| Ce que la base garde | Pourquoi ça ne suffit pas |
|---|---|
| Journal des départs (`base/migrations/0015-departs.sql`) | Il garde un jour civil sans heure. Un départ à 11h et un départ à 19h le même jour tombent donc dans deux jours de jeu différents. Il n'a pas la date d'arrivée. Seul le partant peut le lire (`depart_jeu_lecture`). Son but, fixé avec Juridique, est de refaire un départ après une restauration (« il n'est lu qu'avant une restauration »). « Tout effacer » l'efface aussitôt. S'en servir pour le jeu changerait son but. |
| Dates d'entrée | La ligne `membre` du partant part avec lui, et sa date avec. |
| Cartes écrites | La clé étrangère les emporte. C'est la cause du défaut. |
| Réponse du partant | La règle 4 dit : « ses réponses partent avec lui, sur-le-champ ». Après « Tout effacer », elle n'existe plus. Marie ne peut la lire que si elle partage encore un cercle avec lui. |
| Côté du partant | Il ne voit plus le cercle quitté, à cause du cloisonnement. Il ne peut donc pas refaire sa propre répartition « comme à la fermeture ». |

### 1.2 La donnée minimale : la place du jour

- **Une ligne** contient : le joueur qui devine, le jour de jeu, un proche, et la place du joueur dans le cercle où ce proche a sa place, ou « nulle part ». Ce sont des identifiants tirés au hasard. Pas de réponse, de raison, de pseudo ni de nom de cercle.
- **Exemple.** Pour Marie, le mercredi : Hugo, Amis ; Léa, Amis ; Paul, Famille ; Thomas, Famille.
- **Pourquoi la place du joueur, et pas le cercle.** Marie quitte Amis puis y revient par un lien le même jour. Elle y a une nouvelle place. Les anciennes lignes renvoient vers une place qui n'existe plus et valent « nulle part » : elle ne revoit pas les mêmes cartes.
- **Qui écrit, qui lit.** Le joueur seul, sous le module du jeu. Il ne fait qu'ajouter des lignes, jamais les changer.
- **Clé étrangère.** Elle porte sur le joueur seulement. « Tout effacer » emporte ses lignes. Ses lignes ne dépendent pas de ses places : elles survivent à son départ d'un cercle (c'est le côté du partant).
- **Durée.** Jusqu'au 18h qui finit le jour de jeu, soit moins de 24 heures. Le ménage les efface ensuite, comme `reprise_revelation`. À « Tout effacer », le ménage efface aussi les lignes où le joueur est le proche des autres. C'est sans effet sur le jeu : il a quitté tous ses cercles.
- **Juridique : oui, une ligne, avant la mise en ligne.** Il doit se prononcer sur le but, la durée, « Emporter mes données » (inclure ou non) et la ligne de la carte des données. Ce n'est pas bloquant pour construire. La donnée est de même nature que `carte` (qui a été servi à qui), déjà gardée pour les manches ouvertes. Elle ne dit rien d'une opinion.

### 1.3 Le calcul, avec les places

Le calcul reste une fonction pure, refaite à chaque demande. Elle reçoit une entrée de plus :
- **Un proche qui a une place** n'est servi et proposé que là. Si cette place n'existe plus, il n'est servi ni proposé nulle part. C'est le cas s'il a quitté ce cercle, ou si le joueur l'a quitté.
- **Un proche sans place**, apparu dans la journée, est réparti par la règle 3 comme aujourd'hui. Sa place s'ajoute ensuite.
- **Le choix des trois cartes** dans chaque cercle ne change pas. Il porte sur les réponses de ceux dont la place est dans ce cercle.
- **Où.** Dans `regles/cartes.ts` : `servirLaJournee`, `repartirProches`, `repartirVisages`. Sans places, le résultat est exactement celui d'aujourd'hui.

### 1.4 Deux écarts à la lettre de Game design, invisibles

**a. « Tirée à 18h » devient « figée à ta première lecture du jour ».**
- Exemple : Hugo quitte Amis à 11h. Marie ouvre le jeu à midi pour la première fois. Hugo lui est servi dans Famille.
- Elle ne l'a jamais vu dans Amis : rien ne lui est servi deux fois.
- Avant d'être ouverte, une étape ne montre que le cercle, son rang et le total, pas le nombre de cartes (`routes/deviner.ts`, 569).

**b. Dans le cercle quitté, une manche pas encore ouverte se tire sans lui**, comme aujourd'hui. Elle ne garde pas « les autres cartes tirées à 18h ».
- Garder ces cartes demanderait sa réponse après son départ, ce que la règle 4 interdit.
- L'autre solution serait de calculer à la première lecture les curseurs vus de chacun. C'est la partie la plus lourde du calcul, à l'heure de pointe.
- Exemple : Marie a cinq autres membres dans Amis. Le tirage de 18h aurait servi Hugo, Léa et Zoé. Hugo part avant que Marie ouvre Amis. Elle verra trois cartes tirées parmi les quatre autres membres, et non deux.
- C'est même plus discret. Avec deux cartes là où elle en attend trois, Marie saurait que Hugo avait répondu et avait été tiré.
- La règle 4 tient : elle parle d'une carte « déjà servie ».

## 2. Écrire le plan, oui ; à 18h pile, non

**Les options.**
- **A. Figer à la première lecture (Recommandé).** Le joueur écrit ses propres lignes. On ne calcule rien de plus pour personne d'autre. Cela tient aussi tous les cas où la journée change : départ, entrée, réveil d'un cercle, clé changée, mise en ligne en journée.
- **B. Toujours recalculer, sur les membres à la fermeture** (un journal des départs du jour, lu par les membres restants). Je l'écarte, pour trois raisons :
  - elle ne couvre ni le partant (cloisonnement), ni l'entrée en journée, ni une clé changée (D-078) ;
  - elle fait lire aux membres restants une donnée sur le partant après son départ : il avait répondu à temps ;
  - il faudrait des colonnes de plus, et un but nouveau pour une donnée sur une personne partie.
- **C. Tout écrire à 18h, pour tous les joueurs.** Je l'écarte aussi :
  - il faut un module qui voit tous les cercles, ce que le cloisonnement évite ;
  - un départ peut arriver entre 18h00 et la fin du calcul ;
  - le calcul peut échouer à la pire minute ;
  - et A reste nécessaire en secours.

**Où l'on fige, avec A.**
- À la première lecture d'Aujourd'hui, dans la courte transaction d'écriture qui fige déjà l'éveil (`routes/aujourdhui.ts`, 110-114). Elle tournerait dès 18h00 ; l'éveil garde son heure, 18h11.
- À l'ouverture d'une manche (`ouvrir`).
- Chaque lecture suivante ajoute les places des proches apparus dans la journée.
- Avant 18h11, c'est sans risque. Les réponses servies sont connues dès 18h00 (une réponse en retard n'est jamais servie, règle 6). Un cercle réveillé à 18h05 par une réponse en retard compte comme des proches apparus.

**Ce que coûte A à l'heure de pointe.**
- Par joueur et par jour : une courte transaction d'écriture de plus de 18h00 à 18h11 ; ensuite, elle existe déjà pour l'éveil.
- Dedans : trois ou quatre petites lectures sans rien déchiffrer (membres, qui a répondu à temps, éveils, places), puis l'ajout de 5 à 30 lignes courtes.
- Ordre de grandeur : quelques millisecondes de base par joueur et par jour.
- 1 000 joueurs dans les cinq premières minutes : 3 à 4 transactions par seconde, négligeable.
- 100 000 joueurs : environ 300 par seconde, et 1,5 million de lignes par jour (environ 150 Mo avant le ménage). Il faudrait alors mesurer, et passer à une ligne par joueur.
- Rien ne se calcule à 18h pile.

## 3. Les cas un par un, et les tests

| Cas | Code actuel | Avec les places | Ce qui change |
|---|---|---|---|
| Effet a | Sorti d'Amis, Hugo n'est plus partagé. La règle 3 le sert dans Famille (`regles/cartes.ts`, 200). | Sa place reste Amis. Il n'en est plus membre : il n'est servi nulle part. | Le moteur (place fixe), et `composer` qui lit les places. Le garde-fou des cartes écrites reste, en double. |
| Effet b | Amis tombe à une seule réponse, et la branche « viderait » y envoie Paul (201-204). | Paul garde sa place, Famille. La branche ne se rejoue pas pour lui. | Le moteur seul. |
| Effet c | Les visages se recalculent (`deviner.ts`, 282-285). | Le visage suit la place, déjà figée. | Le moteur (`repartirVisages`). |
| Le partant | Ses proches lui sont resservis ailleurs. | Marie a sa place dans Amis, où il n'a plus de place : il ne la voit nulle part ailleurs. | Rien de plus que les trois lignes du dessus. |
| Après 18h | La manche close perd la carte du partant (clé étrangère), et la ligne « Sa raison » avec elle. Le point et la raison trouvée restent, car l'accroche des départs ne touche que le jour en cours (`avantDepart`, 839 et 848). | Pas de changement pour la manche close. La manche qui commence suit les trois premières lignes, si le joueur a déjà lu. Une carte « qui et pourquoi » d'une manche ouverte part sans être remplacée (c'est déjà le cas). | Rien à coder, deux vérifications à écrire. L'écart b vaut pour une manche du cercle quitté pas encore ouverte. |
| Entrée dans un nouveau cercle en journée | La règle 3 se rejoue avec le nouveau cercle. **Défaut, déduit du code et non testé.** Le visage d'un proche sans réponse, proposé dans une manche ouverte, peut en partir et apparaître dans le nouveau cercle, sans carte. Dans un cercle où tout est servi, cela montre qu'il n'a pas répondu. | Un proche qui a déjà une place, même « nulle part », n'est ni servi ni proposé dans le nouveau cercle. Les autres membres y prennent leur place. | Le moteur (proches apparus), et l'ajout de leurs places à la lecture. Rien ne change pour les autres membres du nouveau cercle : arrivé après la fermeture, le joueur ne leur est pas proposé (D-052). |

La même construction couvre aussi deux cas :
- un cercle réveillé entre 18h00 et 18h11 ;
- une clé changée en journée (D-078), pour les joueurs qui ont déjà lu.

**Les tests à ajouter, dans l'ordre.**
1. Le moteur, sans base. Sans places, le résultat doit être identique à aujourd'hui sur les journées de `regles.md`. Puis les cas a, b et c, le partant, l'entrée, une place « nulle part », un cercle quitté puis rejoint.
2. Le test rouge (`depart-en-journee.test.ts`, effets a et b, deux modes) doit passer au vert.
3. L'effet c.
4. Le côté du partant.
5. L'entrée en journée : le visage reste dans la manche ouverte et n'est pas dans le nouveau cercle ; un proche apparu y est servi.
6. Après 18h : la révélation (la carte et la raison partent, le point et la raison trouvée restent) ; la manche qui commence.
7. Une première lecture après le départ : Hugo est servi dans Famille. Ce test documente l'écart a.
8. De 18h00 à 18h11 : un cercle réveillé après la première lecture.
9. Cloisonnement et ménage : un joueur ne lit ni n'écrit les lignes d'un autre ; les lignes partent à 18h ; « Tout effacer » efface les siennes, et celles où il est le proche.
10. Deux appareils à la première lecture, et une première lecture pendant un départ.

## 4. Migration : oui

- **Le contenu.**
  - Une table ; sa clé : joueur, jour, proche.
  - Les règles d'accès : le jeu lit et ajoute les seules lignes du joueur de la session, sans jamais les changer ni les effacer.
  - Le ménage les efface à la fin du jour et à « Tout effacer ».
  - Les droits dans `roles.ts`, et une ligne dans la liste de `base/menage.ts`.
- **Le numéro.** La prochaine libre est 0023. Le brouillon `base/brouillons/0023-raison-ecrite.sql` se dit « 0023 provisoire » : il prendra le suivant, comme le prévoit le gardien des numéros.
- **Précaution.** Une table nouvelle pose le même risque que 0015 (DECISIONS-TECHNIQUES.md, 6.4) : un ancien serveur qui redémarre retire leurs droits aux modules.
- **Le portrait n'est pas touché.** Ni `regles/portrait.ts`, ni les curseurs, ni les constantes ne changent : D-126 point 5 e ne joue pas.
- **La mise en ligne.**
  - Jamais pendant la relecture d'Apple, ni de 17h30 à 18h30 (D-102 point 2, D-163).
  - En journée, elle ne change la journée de personne : sans places écrites, le calcul donne le même résultat qu'avant.

## 5. Coût total

| Morceau | Jours |
|---|---|
| Moteur et ses tests sans base | 1 |
| Migration, droits, ménage, effacement, tests de cloisonnement | 1 |
| Branchement (`deviner.ts`, `aujourdhui.ts`) | 1 |
| Tests du socle | 1,5 |
| Textes (en-tête de `deviner.ts`, CONTRAT.md partie 3, LISEZMOI, carte des données), revue de code, corrections | 1 |
| **Total** | **environ 5 (4 à 6)** |

**Ce qui se partage avec le retrait (D-174) : tout.**
- Un retrait passe par `partir` et par l'accroche des départs. Les places ne dépendent pas de qui lance le départ.
- Le membre retiré garde ses places, comme le partant : on ne lui ressert pas ailleurs ce qu'il a vu.
- Le lot du retrait perd donc l'item « correction de l'effet 1 a » de mon rapport précédent.
- Il garde :
  - le droit du créateur, dans une migration à part ;
  - la route et son contrat ;
  - la validation à exposer pour la manche de celui qui retire ;
  - le rejeu après une restauration ;
  - les droits de l'accroche sur les comptes des autres membres ;
  - et ses tests.
- Ordre de grandeur restant : 3 à 4 jours. C'est une hypothèse, non étudiée en détail.

## 6. Le test rouge : avec la correction

- **Recommandé : sur la même branche.** Le commit `c5b288ab` passe tel quel en premier, la correction ensuite. On fusionne une seule fois, quand tout est vert. L'historique montre alors le rouge, puis le vert.
- **Pas avant.** La règle de `CLAUDE.md` fait pousser `main` après chaque commit. `main` serait rouge pendant environ une semaine, et `npm run test:socle` cacherait les autres régressions. Le build de Scalingo, lui, n'est touché dans aucun cas.
- **Variante, seulement si la correction attend au-delà de la relecture d'Apple** : fusionner le test seul, marqué « à faire » (`todo` de node:test). Il documente le défaut sans faire échouer la suite.

## Décisions antérieures touchées

- **Règle 3 (R8, D-030, validée par D-052) et D-065 point 1** : tenues. C'est le but de la correction.
- **La règle proposée par Game design** (pas encore une décision) : deux écarts de lettre, invisibles (point 1.4). Game design doit les accepter avant que Cohérence relise.
- **Règle 4** : tenue. Elle parle d'une carte « déjà servie » ; la réponse du partant n'est jamais relue après son départ.
- **D-010 point 3** : mieux tenu grâce à l'écart b.
- **D-011** : lu comme Game design le lit (l'exception de R8, jugée pour la journée).
- **D-052, D-067** : tenus.
- **D-078** (« dit, pas décidé ») : fermé en partie, pour les joueurs qui ont déjà lu.
- **Journal des départs** (0015 ; avis de Juridique `heure-du-depart-juridique.md`) : non touché, et pas réutilisé.
- **CONTRAT.md partie 3** (« rien ne se calcule à 18h pile ») : tenu.
- **En-tête de `deviner.ts`** (« Le plan se recalcule à chaque demande » ; « si les cercles du joueur changent dans la journée […] le plan peut changer ») : à réécrire.
- **D-174** : la correction en est un préalable. Je ne propose aucune décision produit.
- **D-126 point 5 e** : ne joue pas. **D-102 point 2 et D-163** : à respecter pour la mise en ligne.
- **§3 et §9** : tenus. Chacun écrit et lit ses seules lignes ; aucun calcul ne croise les cercles d'un autre.

## Limites

- **Lecture seule, rien n'a été lancé.** La conception n'est pas essayée.
- **Le défaut de l'entrée en journée est déduit du code.**
- **Ce que j'ai lu.**
  - En entier : ma définition, `CLAUDE.md`, les trois rapports du brief, `routes/deviner.ts`, `regles/cartes.ts`, `serveur/eveil.ts`, `routes/quitter.ts` et `0015-departs.sql`.
  - En partie : `aujourdhui.ts`, `menage.ts` et le brouillon 0023 ; les règles 3, 4 et 15 de `regles.md` ; D-065, D-067, D-078 et D-174, et des extraits de D-102 et D-126.
  - Pas en entier, faute de temps : `decisions.md`, `projet.md`, `vision.md` et `produit.md`.
- **Non vérifié.**
  - Ce que fait aujourd'hui le moteur d'un visage posé qui n'est plus proposé (cas de l'entrée).
  - Si le client lit Aujourd'hui en tâche de fond. La place se figerait alors plus tôt, sans effet.
- **Restauration.** Les places du jour peuvent revenir à un état plus ancien. C'est le même genre de perte que celles acceptées par D-120.
- **Les jours sont un ordre de grandeur**, sans compter l'attente des relectures. Les volumes ne sont pas mesurés.
- **Avec de vraies personnes**, il n'y a rien d'utile à tester. En bêta, suivre les signalements d'un proche « disparu » ou d'une réponse vue deux fois.
- **Interdits.** Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni les rapports `tension-t-*`. Mes recherches ont porté sur `jeu/src/`, `jeu/tests/socle/`, `docs/decisions.md` et `docs/etape-6/regles.md`.
