<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : Le Mesuré et Le Tranché au départ du dernier cercle

## 1. Réponse au brief

### 1.1 Recommandation : les effacer (ce que le lot 7 a construit)

- **Ce qu'on efface, c'est une étiquette, pas ce que le joueur a fait.** Ses réponses et son portrait restent. L'étiquette revient d'elle-même le dimanche, si ses réponses la justifient encore.
- **La marge des 4/5 sert à une seule chose :** éviter qu'une étiquette apparaisse et disparaisse d'une semaine à l'autre sous les yeux du cercle (règles, section 5). Au retour, le joueur entre dans un cercle comme un nouveau membre (règle 4). Personne n'a vu l'étiquette varier, donc la marge ne protège plus rien.
- **Sans cercle, personne ne voit l'étiquette, le joueur non plus** (voir 1.2). Ce n'est plus un objet de jeu, seulement une donnée gardée.
- **Une seule règle pour les quatre tempéraments.** « Tes tempéraments vivent dans tes cercles. Sans cercle, ils partent. Tes réponses les refont. » C'est la même logique que pour L'Original et Le Pont (D-115, point 11 bis), et elle tient en une phrase.
- **La perte est annoncée avant le geste** : la ligne sur l'écran Quitter (D-115, point 16). Le joueur ne la découvre pas après coup, donc elle n'est pas punitive.
- **Je reviens sur ma phrase** « Le Mesuré et Le Tranché, qui valent pour toute la personne, restent » (`titres-cercle-quitte-game-design.md`). Elle reste vraie quand le joueur garde un autre cercle. Pour le dernier cercle, je recommande l'effacement.
- **À 90 secondes** : une ligne de plus sur l'écran Quitter. **À une semaine** : au retour, aucun tempérament sous son visage avant le dimanche 18h, soit 0 à 7 jours. **À trois mois** : même résultat que la règle validée pour toute absence de plus d'un mois environ, et le portrait n'a pas bougé.

### 1.2 Ce qu'on perd, exactement

**Deux faits, valables dans les deux options.** Ils viennent du code de la branche lue (`claude/elenchos-project-clarification-pov5du`).
- Sans cercle, le joueur ne peut plus répondre : Répondre lui renvoie `etape_incorrecte` (`rapports/etape2-2-6-repondre.md`, l. 11).
- Sans cercle, il n'a plus d'onglets, donc plus de Moi. Le contrat ne lui donne que l'écran 5.1, « Crée-en un pour rejouer » (`jeu/src/contrat.ts`, l. 237 à 240 ; `jeu/src/serveur/routes/etat.ts`, l. 72 ; `jeu/public/ecran.js`, l. 118 à 120).

**Si on efface : le rédacteur a raison.** Pendant l'absence, aucune réponse n'entre dans la fenêtre de 56 jours. Au premier dimanche après le retour, il en reste à peu près « rythme × (56 − jours d'absence) ». La règle « Qui » en demande 20.

| Rythme | Réponses en 56 jours | « Qui » n'est plus rempli après une absence de |
|---|---|---|
| Chaque jour | 56 | environ 5 semaines (36 jours) |
| Cinq par semaine | 40 | 4 semaines |
| Trois par semaine | 24 | environ 9 jours |

- Au-delà de ce délai, garder ou effacer donne le même résultat. Le tempérament est perdu au premier dimanche, comme Thomas en J9. Il revient quand le joueur a de nouveau 20 réponses et atteint le seuil entier.
- La perte ne compte donc que pour un retour rapide, et seulement pour qui était dans la marge : Neutre sur 27 à 33 % de ses réponses pour Le Mesuré, « Très … » sur 40 à 50 % pour Le Tranché.
- Au-dessus du seuil, il retrouve son tempérament au premier dimanche. Il passe seulement 0 à 7 jours sans.
- Combien de joueurs sont concernés : ce n'est pas mesuré. Mon hypothèse : peu de joueurs partent puis reviennent vite, et peu d'entre eux sont dans la marge. Le cas devrait donc être rare.
- Une asymétrie : entrer dans le nouveau cercle avant de quitter l'ancien garde les tempéraments, l'ordre inverse les efface. L'écran le dit. Je ne propose pas de le conseiller aux joueurs : un tempérament ne doit pas devenir une chose à optimiser.

**Si on garde : Moi ne les montre pas.** Sans cercle, il n'y a pas de Moi, donc ils ne s'affichent nulle part.
- La ligne 265 de `docs/etape-6/mots-jeu-entier.md` est inexacte. « sans cercle ils ne s'affichent plus que dans Moi » doit devenir « sans cercle, ils ne s'affichent plus nulle part ».
- La correction C3 de Cohérence (« Moi ne montre plus Le Mesuré ») est vraie dans les deux options. Ce n'est pas une perte due à l'effacement : elle sort de « Ce qu'on perd ».
- Garder les tempéraments figés ne respecte pas toute la lettre de la règle 13 non plus. C'est ce que ferait le code sans `4be8231`. Le jeu ne vérifie plus « tant que les conditions de « Qui » restent remplies », puisque rien ne recalcule les tempéraments d'un joueur sans cercle. C'est ma lecture.
- Garder à la lettre, c'est recalculer chaque dimanche, même sans cercle. C'est du travail en plus : d'après le rapport du lot 1, le calcul se fait au nom d'un membre, avec les titres d'un cercle. Back-end doit chiffrer ce travail, et Juridique dire s'il accepte ce calcul pour un joueur qui ne joue plus.

**Un tempérament figé et faux est-il pire qu'un tempérament perdu ? Oui, après une longue absence.**
- Après une absence courte, le tempérament figé n'est pas faux : il n'a simplement pas été recalculé.
- Après une longue absence, il réapparaît sous le visage du joueur devant ses nouveaux proches. Il décrit alors deux mois qui ne sont plus ses deux derniers mois. Puis il disparaît au premier dimanche, sous leurs yeux.
- Le jeu reprend donc une récompense en public, au moment même où il devrait accueillir le joueur. Une récompense reprise pèse plus lourd qu'une récompense pas encore rendue. C'est le motif punitif que le projet écarte (§10). Une absence suivie d'un tempérament regagné se vit au contraire comme un gain.

**Exemple** (prénoms et chiffres fictifs). Inès a Le Mesuré : 12 réponses Neutre sur 38, soit environ 32 %. Elle l'a obtenu plus haut et le garde grâce à la marge. Un mardi, elle quitte « Famille », son seul cercle.
- **Retour rapide.** Le jeudi, Zoé l'invite dans « Cousins ».
  - Si on garde : Le Mesuré est sous son visage dès le jeudi. Le dimanche, il reste : 32 % dépasse 27 %.
  - Si on efface : rien jusqu'au dimanche. Le dimanche, il ne revient pas : 32 % est sous 33 %. Il reviendra le dimanche où elle repasse à une réponse Neutre sur trois.
- **Retour après neuf semaines.**
  - Si on garde figé : Le Mesuré réapparaît dès son entrée, calculé sur des réponses vieilles de plus de deux mois. Au premier dimanche, elle a moins de 20 réponses, et il disparaît devant ses nouveaux proches.
  - Si on efface, ou si on garde en recalculant : rien à l'entrée.
  - Dans les trois cas, il revient trois à quatre semaines plus tard, si elle répond encore Neutre une fois sur trois.

### 1.3 Les mots du QCM

En-tête : « Tempéraments ». Question : « Quand un joueur quitte son dernier cercle, Le Mesuré et Le Tranché partent-ils aussi ? »

- **Les effacer (Recommandé)** : « Ils partent avec son dernier cercle. S'il revient, ils reviennent le dimanche, si ses réponses le justifient encore. On perd, pour un retour en moins d'un mois, la marge qui l'aidait à les garder. Cela change la règle des tempéraments que vous aviez validée. »
- **Les garder** : « Ils restent, et le jeu les recalcule chaque dimanche, même sans cercle, comme le dit votre règle. Personne ne les voit tant qu'il n'a pas de cercle, lui non plus. Cela demande du travail en plus avant la sortie. »
- **Option écartée** : les garder figés. Elle fait moins bien que les deux autres (voir 1.2) et ne respecte pas toute la règle.

Renvois en fin de message : règle 13 (D-052) ; D-110, point 3.

Dans le message de Quitter : C1 et C2 deviennent « Notre spécialiste des règles du jeu recommande de les effacer. » C3 tombe. C4 reste.

## 2. Décisions antérieures touchées

- **Ceci change la règle 13**, « Garder un tempérament » (D-052). Ce choix est réservé au porteur (D-110, point 3).
- **§4, « tempéraments permanents »** : la règle 13 lit déjà ce mot comme « tenus tant que… ». L'effacement ajoute un cas de perte, il ne change pas la nature des tempéraments.
- **D-115, point C** : la phrase « Game design : la marge des 4/5 est perdue » devient exacte avec ce rapport. Il faut la préciser : « pour un retour en moins d'un mois environ, et pour qui est dans la marge ».
- **D-115, point 11 bis** : tenu et aligné.
- **À corriger** : `mots-jeu-entier.md`, l. 265 (UX) ; correction C3 de `rapports/message-quitter-abc-coherence.md`.

## 3. Limites et doutes

- **Calculs approchés** : rythme régulier avant et après l'absence, sans les jours sans texte (D-077). Le nombre de joueurs dans la marge n'est pas mesuré : les cercles simulés ne simulent ni départs ni retours.
- **« Pas de Moi sans cercle » est lu dans le code de cette branche, pas joué.** Si un écran Moi sans cercle s'ajoute, la réponse 2b change : avec « garder », les tempéraments s'y afficheraient, figés.
- **Hors de mon domaine, à vérifier par UX et Juridique.** Avec la même lecture, un compte sans cercle n'atteint plus les Réglages : ni « Tout effacer », ni « Emporter mes données », ni « Me déconnecter ».
- **Lecture partielle** : je n'ai pas relu `decisions.md` ni `projet.md` en entier. J'ai lu D-110 à D-115, les règles 1 à 20, les §4 à §10 et les rapports cités.
- **À observer avec de vrais joueurs** : lit-on la ligne du dernier cercle avant de toucher « Quitter » ? Un joueur qui revient demande-t-il où est passé son tempérament ? Le cas risque de ne pas se présenter dans le cercle de l'essai.

Fichiers utiles :
- `docs/etape-6/regles.md` (règle 13, l. 258 à 269 ; J9)
- `docs/etape-6/mots-jeu-entier.md` (l. 265)
- `docs/etape-6/rapports/lot1-temperaments-construit.md`
- `docs/etape-6/rapports/lot1-revue-code.md` (constat 3)
- `jeu/src/contrat.ts` (l. 237 à 240)
- `jeu/src/serveur/routes/etat.ts` (l. 72)
