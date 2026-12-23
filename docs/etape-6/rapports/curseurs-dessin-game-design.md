<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : le dessin des curseurs dans l'application

J'ai lu ma définition, `CLAUDE.md` et `docs/produit.md`. Dans `docs/decisions.md`, j'ai lu D-002, D-012, D-014, D-081, D-085, D-097, D-102 et D-103, et en passant D-052, D-084 et D-100.

J'ai lu aussi, dans le worktree `agent-adefecc82404ae7d7` :
- l'écran et les textes de Moi, `composants.js`, `style.css` et la capture `moi-touches.png` ;
- le calcul (`jeu/src/regles/portrait.ts`, `constantes.ts`) ;
- le dessin de la vidéo, dans le code (`jeu/outils/video/scenario.js`, l. 150-170, 206-210 et 489-495).

Et les rapports : la resimulation de Contenu, `premier-jour-ux.md` (partie 3), `premier-jour-propositions.md`, le message A de `messages-23-decembre-soir.md`, et mes deux rapports précédents (premier jour, vidéo 3). Je n'ai rien ouvert sous `a-ne-pas-ouvrir`.

## 1. Réponse au brief

### En bref

Ce que je recommande :
- **Le dessin.** Le curseur prend le dessin de la vidéo : une bande unie qui se resserre, un peu pâle quand elle est large, pleine quand elle est étroite. Quand le curseur devient net, ses bords perdent leur flou. Ce n'est jamais un point.
- **La trace.** Chaque réponse, neutre comprise, allume une fois le curseur qu'elle a touché. Une perle reste à côté de ce curseur jusqu'à la réponse suivante.
- **La ligne.** « Les prochains textes en ajouteront d'autres. » ne s'affiche que tant que Moi montre seulement les curseurs de l'entrée.

### Ce qu'aucune option ne change

Le calcul reste celui de la règle 17 :
- centre = (2 + Σwπ) / (4 + W) ;
- largeur = max(950 − 87,5 × W ; 250) millièmes ;
- le curseur est net dès W ≥ 8.

Les pas, par réponse :
- une réponse qui fait passer une valeur avant l'autre : la bande perd 87,5 millièmes. Cela fait environ 30 points sur un iPhone : la piste mesure environ 360 points, d'après la capture ;
- une réponse qui penche : 43,75 millièmes ;
- une réponse neutre ou tiraillée : 0.

La bande reste rognée au bord, jamais décalée (`composants.js`). L'ordre de la règle 19 et la teinte unique de D-012 tiennent aussi. Les options ne diffèrent que par la forme de la bande et par l'état net.

| W (réponses pondérées) | Largeur (‰) | Centre si tout va du même côté (‰) | Opacité (option A) | Bords |
|---|---|---|---|---|
| 0 | 950 | 500 | 72 % | adoucis |
| 1 | 862,5 | 600 | 76 % | adoucis |
| 2 | 775 | 667 | 79 % | adoucis |
| 4 | 600 | 750 | 86 % | adoucis |
| 6 | 425 | 800 | 93 % | adoucis |
| 7 | 337,5 | 818 | 97 % | adoucis |
| 8 et plus | 250 | 833 | 100 % | **francs** (net) |

### Option A (Recommandé) : la bande de la vidéo, aux bords nets

**Ce que le joueur comprend d'un coup d'œil.**
- Chaque ligne est une tension que ses réponses ont touchée.
- Large et un peu pâle : rien n'est encore tranché.
- Étroite et pleine : ses réponses ont tranché, du côté où se trouve la bande.
- Bords francs : c'est clair.

**La forme.**
- Une bande de 10 px de haut, d'une seule couleur, le caramel de la palette.
- Ni centre foncé, ni dégradé miel, caramel, miel.
- L'opacité vaut 0,72 + 0,28 × (950 − largeur) / 700, bornée entre 72 % et 100 %. C'est la formule de la vidéo (`scenario.js`, l. 492).
- Tant que le curseur est flou, les bords sont adoucis sur 8 px de chaque côté. C'est la même part de la piste que les 16 px de la vidéo.
- Au net, les bords n'ont plus aucun fondu.
- Le trait porte une petite borne à chaque bout, comme dans la vidéo : 1,5 px sur 10 px, à l'encre du trait. On lit ainsi qu'une bande rognée touche le bout.
- La même chose vaut pour la palette du soir : le caramel du soir, avec la même opacité.

**Les pas.** Un pas par réponse, aux valeurs du tableau. Après le net, la largeur ne bouge plus : seul le centre glisse, par exemple après un Pas de Côté.

**Les largeurs.** De 950 à 250 millièmes, soit d'environ 343 à 90 points. Le plancher d'un quart tombe exactement au net (W = 8). Le changement de bords tombe donc au même moment que l'arrêt du resserrement.

**Pourquoi.**
- La famille verra la vidéo, puis installera le jeu : un seul dessin d'un support à l'autre.
- Le porteur a choisi ce dessin en connaissance de cause (D-085 point 2).
- Les bords nets montrent un état qui compte ailleurs. Seuls les curseurs nets placent le joueur sur les barres du Cercle. La phrase du dimanche annonce « une tension devenue nette ». Le mot « nets » de la phrase validée (« … les premiers curseurs nets ») prend enfin un sens visible.

**Je change d'avis.** Pour la vidéo, Game design voulait un point (option non retenue de D-085). Les bords francs donnent l'événement que je voulais, sans la fausse précision du point.

**Dans le temps.**
- À 90 s : avec la trace (partie 2), le joueur voit sa réponse resserrer la bande, ou l'allumer sans la bouger.
- À une semaine : 6 curseurs (resimulation), larges, quelques-uns un peu plus étroits et plus pleins.
- Au jour 30 : 7 curseurs, aucun net.
- À trois mois : les premiers bords francs, vers la septième semaine chez la plupart des réguliers (joueurs simulés). Un joueur mesuré garde des bandes larges ; Le Mesuré et la ligne « chacun à son rythme » le cadrent.

### Option B : la bande de la vidéo, puis un point

- **Coup d'œil** : comme A tant que le curseur est flou. Au net, « le point, c'est ma place exacte ».
- **Forme** : comme A, puis au net le point des maquettes (`.pt`, 12 px, à l'encre), au centre.
- **Pas et largeurs** : comme A jusqu'à W = 8. Ensuite, la bande d'environ 90 points devient un point d'environ 4 % de la piste : six fois plus précis que ce que dit le calcul.
- **Ce que l'option a pour elle** : elle garde les maquettes validées pour le net (D-014).
- **Ce qui la dessert** :
  - elle contredit la vidéo ;
  - le point se lit comme une note (« 75 % innovation ») et rappelle les tests politiques, ce que relevait la Direction artistique.

### Option C : la bande de la vidéo, sans état net

- **Coup d'œil** : comme A, mais rien ne distingue un curseur net d'un curseur presque net.
- **Forme, pas et largeurs** : ceux de A, bords toujours adoucis. C'est exactement la vidéo.
- **Ce que l'option a pour elle** : c'est la plus simple.
- **Ce qui la dessert** : elle casse le lien entre le dessin et ce que la règle 17 décide : le dimanche, l'ordre de Moi, la place dans Le Cercle.

### Écarté : garder le dessin d'aujourd'hui

Le dessin d'aujourd'hui, c'est un halo à centre foncé, puis un point. Son centre foncé dit « tu es au milieu » à tout nouveau joueur. C'est faux, et le porteur l'a relevé dans la vidéo : « on ne comprend pas la grosse barre dorée au milieu » (D-084 point 3).

### Exemple joué (prénom, textes et réponses fictifs)

- **Mardi.** Marie finit l'entrée. Elle voit trois bandes caramel, presque bord à bord. L'une est exactement au centre : elle avait répondu Neutre à ce texte. Sous la liste : « Les prochains textes en ajouteront d'autres. »
- **Mercredi, 8h.** Elle répond Neutre au texte du jour. Elle lit « Aujourd'hui, tu n'as penché ni vers l'État ni vers le privé. », puis touche « Voir mon portrait › ». Un quatrième curseur est apparu, en bas. Quand il arrive à l'écran, un bref halo de miel l'allume, puis il reste large. Une perle se pose à côté de son nom. La ligne « Les prochains textes… » a disparu : sa promesse est tenue.
- **Jeudi.** Elle répond Favorable, avec une raison qui défend la liberté. La bande Sécurité · Liberté s'allume, puis glisse d'un pas vers Liberté : environ 30 points plus étroite, un peu plus pleine. La perle passe sur elle.
- **Sept semaines plus tard.** Une bande étroite et pleine perd son flou sur les bords. Le dimanche : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. »

### 2. Le curseur touché par une réponse neutre ou tiraillée

**Ma réponse : sa bande doit ressembler à celle d'un curseur jamais touché. Mais on ne doit jamais pouvoir le prendre pour lui.** Ce sont deux choses différentes.

**Pourquoi la bande reste la même.**
- La bande dit ce que les réponses ont tranché entre deux valeurs. Une réponse neutre ou tiraillée n'a rien tranché : son poids est 0 (règle 17). La bande la plus large le dit, et c'est vrai.
- On pourrait la resserrer quand même. Mais celui qui répond souvent Neutre aurait alors une place sûre au milieu de chaque trait. « Au centre » se lit comme une étiquette politique, et comme un jugement (« tiède »).
- Ce changement modifierait aussi la règle 17, le seuil du net, Le Pas de Côté, Le Mesuré et les trois comptes de mi-bêta (D-052). Je l'écarte.

**Pourquoi on ne peut pas le confondre.**
- Avec la variante « touches », Moi ne dessine jamais un curseur sans réponse. Une bande présente veut donc toujours dire « tu as répondu ici ».
- Dans le dessin A, la bande la plus large reste visible (72 % de caramel). Ce n'est pas un fantôme.

**Ce qui manquait : le moment de la réponse.** Le jour de la réponse, rien ne bouge à l'écran. Avec une seule réponse, même un vrai choix ne resserre la bande que d'environ 30 points. La règle 7 dit : « neutre est une réponse comme une autre ». La trace tient cette promesse.

**La trace de la dernière réponse** (Moi seulement) :
- **Quel curseur** : celui de ta dernière réponse à un texte du jour. Pas l'entrée.
- **Le geste.** La première fois que ce curseur entre à l'écran après la réponse, un bref halo de miel l'allume : c'est le halo de lampe de D-012, devenu un geste au lieu d'une forme. La bande va de son état d'avant à son état d'après, en 0,6 s environ.
  - Neutre ou tiraillée : la bande s'allume et ne bouge pas.
  - Un curseur qui apparaît part de l'état de départ (950, au centre).
  - Le geste se joue une fois par réponse, et par ouverture de l'application.
  - Rien ne bouge si l'iPhone demande de réduire les animations.
- **La marque.** La perle de la barre « Ton portrait se dessine » se pose à côté du nom du curseur, jusqu'à la réponse suivante. Elle ne porte ni date, ni chiffre, ni mot. La forme est proposée ; la Direction artistique peut en choisir une autre, à condition qu'elle passe par une forme et non par la seule couleur (D-012).
- **Ce que lit VoiceOver** : la même chose, plus « ta dernière réponse ». Mots : UX.
- **Où elle n'apparaît jamais** :
  - au bilan d'entrée : les trois curseurs y sont neufs ensemble, et la révélation immédiate de chaque texte a déjà servi de retour ;
  - dans Le Cercle et sur l'écran d'un proche : ce serait dire, avant 18h, qu'il a répondu et de quel côté (règle 19).
- **Dans le temps.** À 90 s, la réponse a une place visible dans le portrait. À une semaine, le joueur a appris le geste en jouant. À trois mois, c'est une routine ; le vrai événement devient le passage aux bords nets.

**La trace fait partie de la recommandation.** C'est le mouvement qui a rendu le flou lisible dans la vidéo. Sans trace, la bande A corrige le faux centre, mais une bande large et immobile reste une « barre dorée ».

**Écartés :**
- **une marque par réponse** (encoches, grains) : ce serait un compteur par tension, lu comme un score et comme un palier vers le net. Et ce palier ne tombe pas juste : avec les poids 1/2 et 0, huit marques ne font pas un curseur net ;
- **resserrer sur une réponse neutre** : voir plus haut.

### 3. La ligne « Les prochains textes en ajouteront d'autres. »

**Recommandé : elle ne s'affiche que tant que Moi montre seulement les curseurs de l'entrée.** Elle part pour de bon le jour où un texte du jour ouvre un nouveau curseur.

Pourquoi :
- **Elle est vraie chaque fois qu'on la lit.** Elle tient sa promesse sous les yeux du joueur.
- **Elle ne dépend plus de « sept ou huit tensions ».** Elle disparaît au plus tard vers le jour 7 pour un joueur qui répond chaque jour : 6 curseurs au jour 7, d'après la resimulation.
- **La question reste ouverte.** La question « sept ou huit » (D-081 point 5, D-097 point 5) n'est pas tranchée. Moi ne montre plus du doigt la tension absente : l'écran ne force plus ce choix.
- **Les mots ne changent pas** (UX).
- **Dans le temps.** Le premier soir, elle répond à « c'est tout ? ». Ensuite, elle n'existe plus.

Autres voies :
- **la retirer tout de suite** : plus simple, mais le premier soir, « c'est tout ? » reste sans réponse ;
- **la garder jusqu'à ce que toutes les tensions soient touchées** (le code actuel) : elle reste affichée pour tous au jour 30, et elle est fausse pour toujours si l'on garde huit tensions dont une sans texte ;
- **une phrase-règle permanente** (« Chaque nouvelle tension ajoute un curseur. ») : vraie, mais un texte de plus, à vie.

### 4. Les lignes rouges, option par option

| | Aucun score | Aucune comparaison | Rien qui juge | Promesse intacte |
|---|---|---|---|---|
| **A** | Oui : aucun chiffre ; la densité suit la largeur ; aucune jauge qui se remplit depuis un bord | Oui : Moi seul. Plus tard, l'écran d'un proche superposera deux bandes, sans chiffre (D-010) | Oui : aucun centre marqué. Réserve ci-dessous | Oui : le portrait reste la récompense lente, pas un résultat de test |
| **B** | Oui | Oui | Risque : le point se lit comme une note et rappelle les boussoles politiques | Risque : pente vers le « test politique » |
| **C** | Oui | Oui | Oui | Oui, mais le net ne se voit pas |
| **Trace** | Oui : ni compte, ni série, ni date | Oui : Moi seul, jamais Le Cercle ni un proche | Oui : le même geste pour toute réponse, neutre comprise | Oui |
| **Ligne** | Oui : aucun nombre de tensions | Oui | Oui | Oui |

**Réserve commune à A, B et C.** Une bande qui se resserre récompense, à l'œil, les réponses qui tranchent. C'est le prix de la règle 17, pas du dessin. Trois contrepoids existent :
- la barre avance pour toute réponse (D-026) ;
- la trace allume toute réponse ;
- Le Mesuré célèbre le neutre.

### 5. Ce qui change dans le code

1. **`jeu/public/style.css`.**
   - `.haze` : du caramel uni, à l'opacité donnée par l'écran, avec les bords adoucis sur 8 px.
   - Une classe nouvelle pour le net : bords sans fondu.
   - Les deux bornes du trait.
   - `.pt` ne sert plus qu'au point creux d'un proche, jusqu'au dessin de l'écran d'un proche.
2. **`jeu/public/composants.js`, `curseur()`.**
   - Ton curseur net se dessine en bande, plus en point.
   - L'opacité se calcule depuis `largeur`, de 72 % à 100 %.
   - Centre, largeur et rognage ne changent pas.
3. **Ce que lit VoiceOver** (`curseurLu`, `textes/commun.js`).
   - À la largeur de départ (950, donc W = 0), VoiceOver ne dit plus « entre les deux ». Ces mots placent le joueur au milieu : c'est le faux centre, pour qui n'y voit pas.
   - Il ajoute « ta dernière réponse » sur le curseur tracé.
   - Mots : UX. Ce point vaut aussi pour le bilan d'entrée.
4. **Le serveur** (`GET /api/moi`, `jeu/src/contrat.ts` type `Moi`, `CONTRAT.md` 2.11).
   - Un champ nouveau, la trace : la tension de la dernière réponse à un texte du jour, et ce curseur juste avant elle. Il se calcule avec le filtre `avantInstant` qui existe déjà dans `portrait.ts`.
   - Le champ est vide si la dernière réponse était une réponse d'entrée.
   - Il ne figure que dans Moi.
5. **`jeu/public/ecrans/moi.js`, la trace.**
   - La perle, puis le geste, joué la première fois que le curseur entre à l'écran.
   - La mémoire du script seulement (P-11) : rien n'est gardé sur l'appareil.
   - Rien ne bouge si l'iPhone demande de réduire les animations.
6. **`jeu/public/ecrans/moi.js`, la ligne `dAutres`.**
   - Aujourd'hui, elle s'affiche tant qu'il reste une tension sans réponse (`reste`).
   - Demain : seulement si Moi ne montre que les curseurs de l'entrée, soit au plus trois curseurs touchés.
   - Ce seuil suppose que l'entrée touche trois tensions, comme le dit le commentaire de `moi.js`. Front-end le vérifie. Sinon, le serveur fournit une marque.
7. **`jeu/public/ecrans/entree.js`** : rien en propre. Le bilan hérite du nouveau `curseur`, sans trace.
8. **Tests et captures.**
   - `tests/navigateur/moi-donnees.ts` : un curseur touché seulement par du Neutre, un curseur net, une trace.
   - `tests/socle/moi.test.ts` : le champ de la trace.
   - Captures de Moi et du bilan à refaire, pour le porteur.

**Livraison.** Les points 1 à 3 et 6 à 8 ne touchent que l'application. Les points 4 et 5 demandent le serveur et peuvent suivre. Ce travail n'entre pas dans la mise à jour de jeudi telle que D-100 la décrit. D-102 point 2 couvre une version suivante.

**QCM prêt**, si le porteur veut revenir sur le dessin en voyant les captures (mots courants, D-082) :
- « La bande de la vidéo, aux bords nets quand c'est clair (Recommandé) » : le même dessin que la vidéo, et l'on voit quand un curseur devient clair.
- « La bande de la vidéo, puis un point quand c'est clair » : comme l'écran validé en octobre, mais le point en dit plus que le calcul et rappelle les tests politiques.
- « Le dessin actuel, foncé au centre » : rien à changer, mais il fait croire qu'on est au milieu, ce que vous aviez relevé dans la vidéo.

## 2. Décisions antérieures touchées

- **D-085 point 2.** Ceci change la clause « ce dessin ne vaut que pour la vidéo ». Le dessin passe dans l'application, par délégation (D-102 point 1), et un état net s'y ajoute : les bords francs.
- **D-012.** Ceci change le dessin du curseur : le « halo de lampe » à centre foncé devient une bande unie. Le halo reste dans le geste de la trace. Les trois règles communes tiennent : aucune couleur ne distingue une position, une seule teinte, jamais de drapeau. C'est un choix du porteur ; le message des captures doit le lui dire en clair.
- **D-014.** Les maquettes 1.7, 4.1 et 5.11 changent : la forme du flou, et le point du net. L'écran 4.3 suivra.
- **L'entrée qui inscrit la variante « touches ».** Elle est proposée dans `messages-23-decembre-soir.md`, sous un numéro à confirmer après la renumérotation annoncée sous D-103. La condition de la ligne « Les prochains textes… » change.
- **D-102.** Il s'applique : rien ici ne touche la promesse, la vision, l'argent ni les données au sens de son point 3.
- **Ce qui ne change pas :**
  - la règle 17 (calcul, seuil, poids) et la règle 19 (ordre) de D-052 ;
  - la règle 18 et la phrase validée sous la barre ;
  - D-026, D-038 et D-002 ;
  - D-081 point 5 et D-097 point 5, qui restent ouverts ;
  - D-103 point 1 ;
  - les lignes rouges du §9.
- **Ma propre position** sur le point au net (vidéo, D-085) change : voir 1, option A.

## 3. Limites et doutes

- **À tester avec 3 à 5 vraies personnes, deux secondes par écran.**
  - Questions : « Que dit cette ligne de toi ? », puis « Laquelle est la plus claire ? ».
  - On attend « pas encore tranché » pour une bande large. On regarde si les bords francs se voient sur une bande de 10 px. S'ils ne se voient pas, la Direction artistique les renforce, par exemple d'un double filet.
- **L'effet sur les réponses ne se mesure pas.** Je ne peux pas mesurer si le dessin pousse à moins répondre Neutre : la part de réponses neutres est une donnée d'opinion, hors de la liste fermée des usages (D-042). Il faudra le demander à de vraies personnes.
- **Le contraste, mon calcul.** Le caramel à 72 % sur le lin donne environ 3 pour 1, et le miel d'aujourd'hui environ 1,6 pour 1. À vérifier par la Direction artistique.
- **Joueurs simulés.** Les nombres viennent de la resimulation de Contenu et de la règle 17. Personne n'a encore vu un curseur net, qui demande environ sept semaines.
- **Le seuil de « trois curseurs »** suppose que le trio d'entrée touche trois tensions. Je ne l'ai pas vérifié dans le lot, puisque je n'ouvre pas le dossier caché.
- **Un iPhone partagé.** La trace montre, à qui regarde l'écran, la tension et le côté de la dernière réponse. La phrase du jour le dit déjà sur l'écran d'attente. Juridique peut vouloir le relire.
- **À dessiner plus tard.** L'écran d'un proche (4.3, une bande hachurée nette pour lui) et les barres du Cercle (4.2), où un curseur net reste un rond au centre : la Direction artistique devra les accorder. C'est hors du brief.
- **Le dessin de la vidéo.** Je l'ai lu dans son code, pas vu en mouvement.

Fichiers utiles :
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/composants.js` (l. 244-292)
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/style.css` (l. 198-207)
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/moi.js` (l. 189-215)
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/moi.js`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/regles/portrait.ts` (l. 69-74, 89-103)
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/outils/video/scenario.js` (l. 206-210, 492)
- `/home/user/elenchos/docs/etape-6/rapports/resimulation-portrait-24-decembre.md`
