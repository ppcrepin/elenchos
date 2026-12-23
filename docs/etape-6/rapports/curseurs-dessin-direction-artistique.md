<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Direction artistique : le dessin des curseurs dans l'application

## 1. Réponse au brief

### Ce que l'œil voit aujourd'hui

Sources : le dessin actuel (`.haze` et `.pt`, `style.css` lignes 197 à 206), les captures `moi-touches`, `moi-touches-sombre` et `moi-tous-se`, et le calcul (`regles/portrait.ts`, `constantes.ts`). Il a quatre défauts.

1. **Neutre et « jamais touché » ont le même dessin** (fait mesuré par Contenu). Le calcul donne bien le même résultat : une réponse Neutre, ou une réponse dont la raison sert l'autre valeur, pèse 0. On obtient centre 500, largeur 950.
2. **Le centre foncé dit « tu es pile au milieu ».** Pour un curseur ouvert, c'est faux. Pour le curseur Neutre de 70 % des joueurs, la tache foncée tombe exactement au milieu. Elle se lit « au centre », qui est aussi le nom d'un camp politique.
3. **Au seuil d'accessibilité, on ne voit que le cœur du halo.** Le dégradé n'atteint 3:1 sur le lin qu'entre 38 % et 62 % de sa largeur (estimation par interpolation du dégradé). Pour un curseur ouvert, ce cœur fait environ 23 % de la piste, presque autant qu'un curseur net (25 %). En plein soleil, ou pour un œil faible, un curseur jamais touché ressemble donc à un curseur net placé au milieu. Les bords, qui portent la largeur, sont entre 1,0:1 et 1,6:1.
4. **La perle du curseur net promet un point.** Le calcul ne connaît jamais mieux qu'un quart de la piste (plancher à 250). Et un point sur un axe rappelle les boussoles électorales.

Ce que le calcul permet de dessiner :
- la largeur va de 950 à 250 millièmes, 87,5 de moins par réponse pondérée ;
- le centre n'atteint jamais un bout ;
- le curseur devient net à 8 réponses pondérées, au moment exact où la largeur touche le plancher.

### 1.1 Trois options

La mise en page est la même pour les trois, au bilan (1.7) et dans Moi (5.11, 4.1) : les deux mots au-dessus, la piste dessous, un curseur par ligne, 12 px entre deux curseurs.

**A. « La lampe qu'on baisse » : la bande de la vidéo, adaptée (Recommandé).** Elle est honnête, elle passe 3:1 sur toute sa largeur, et c'est le même objet que dans la vidéo.

| Élément | Clair | Sombre | Forme |
|---|---|---|---|
| Les deux mots | `--muted` #6B5F57, 5,3:1 | `--muted` #B8ACA2, 8,1:1 | Alegreya Sans 400, 0,78 rem (12,5 px, la taille des objets de la frise) au lieu de 0,72 rem. Calés sur les bornes. Même graisse et même couleur des deux côtés, dans tous les états. |
| Piste | | | 18 px de haut, sur toute la largeur utile |
| Trait, curseur touché | `--ink` #2A211C, 13,6:1 | `--ink` #F2ECE3, 15,3:1 | 1,5 px, plein, **par-dessus** la bande |
| Trait, curseur vide | `--muted`, 5,3:1 | `--muted`, 8,1:1 | Pointillé : points ronds de 2 px au pas de 4 px (ceux de la frise et de la barre) |
| Bornes | `--ink` si touché, `--muted` si vide | idem | 1,5 × 10 px, angles droits, aux deux bouts. Rien au milieu. |
| Bande | `--caramel` #8A5714, opacité de 0,75 (3,2:1) à 1 (5,3:1) | `--caramel` (le miel #E9B45A en sombre), opacité de 0,55 (3,7:1) à 1 (9,5:1) | 8 px de haut, centrée sur le trait |
| Bords, curseur flou | | | Fondu fixe de 6 px de chaque côté, coins droits. Arrêt franc contre une borne quand la bande est rognée. |
| Bords, curseur net | | | Francs, rayon 2 px, opacité 1 |

- **La densité dépend de la largeur, et de rien d'autre.** Opacité = départ + (1 − départ) × (950 − largeur) / 700. Le côté n'y entre jamais : sinon un pôle aurait une teinte plus forte que l'autre. Si le recalage de mi-bêta change le plafond ou le plancher, 950 et 700 suivent.
- **Net = bords francs.** Le jeu dit « flou » et « net », et le dessin les prend au mot. La bande cesse de rétrécir au moment où elle devient nette : seul le bord change.
- **La perle quitte les curseurs.** Elle reste dans la barre et sur le rond de 18h. Règle du système : la perle dit où tu en es, jamais ce que tu penses.
- **Pourquoi le trait passe par-dessus la bande.** Une bande à 95 % qui cache l'axe ressemble à une barre de chargement pleine. Avec le trait par-dessus, on voit une zone posée sur l'axe.
- **Pourquoi rien au milieu.** Un repère central voudrait dire « le centre ».
- **Sur iPhone SE.** La piste fait 343 px sur les SE de 2e et 3e génération, 288 px sur la 1re (chiffres entre parenthèses).
  - Une réponse pleine retire environ 30 px (25 px), une demi-réponse 15 px (13 px).
  - Après une seule réponse pleine, la bande touche une borne et laisse environ 58 px (49 px) libres à l'autre bout. Après une demi-réponse, 35 px (30 px). Grâce aux bornes, le penchant se voit donc dès la première réponse.
  - La bande nette fait 86 px (72 px).
  - « Solidarité collective » et « Responsabilité individuelle » tiennent sur une ligne à 12,5 px, même sur 288 px : environ 225 px à elles deux, d'après `moi-tous-se` mis à l'échelle.
- **En mode sombre.** L'opacité de départ descend à 0,55. À 0,75, une bande miel presque bord à bord pèserait comme un lingot sur le brou (5,9:1). À 0,55, elle reste au-dessus de 3:1.
- **Hors brief, pour l'écran 3.3e** (palette du soir, sur la lueur de la révélation) : opacité de départ à 0,85. Sinon la bande la plus large passe sous 3:1 à l'endroit le plus clair de la lueur (estimation). À vérifier quand 3.3e sera posé.

**B. « Le halo validé, avec un état vide ».** C'est l'option qui change le moins : on ajoute seulement l'état vide.
- Le halo reste tel quel (D-012 et les maquettes de D-014) : 10 px de haut, rayon 6 px. Dégradé : transparent, `--honey` à 22 %, `--caramel` à 50 %, `--honey` à 78 %, transparent.
- Le trait de 1,5 px `--ink` passe dessous. Les mots restent à 0,72 rem en `--muted`. Le curseur net garde la perle de 12 px `--ink`.
- L'état vide : le pointillé et les bornes de l'option A, sans halo.
- Pour : ni D-012 ni les maquettes ne bougent, à part l'état vide.
- Contre : les défauts 2, 3 et 4 restent.
  - Sur iPhone SE au soleil, un curseur ouvert apparaît comme une tache d'un quart de piste au milieu.
  - En sombre, la partie visible au seuil fait 40 % du halo.
  - La famille verrait deux objets différents : une bande dans la vidéo, un halo dans l'application.

**C. « Les crochets ».** C'est l'école de l'instrument de mesure : la plus lisible, la plus froide.
- Les mots, la piste, les bornes et l'état vide sont ceux de A.
- Curseur touché : la zone est un segment `--ink` de 3 px, fermé par deux crochets de 2 × 10 px, angles droits. Hors de la zone, le trait reste à 1 px en `--muted`. Aucun caramel.
- Curseur net : les crochets se ferment en deux traits pleins.
- Pour : 13,6:1 et 15,3:1 partout. Lisible en plein soleil, même en noir et blanc.
- Contre :
  - un crochet net affirme une limite exacte, alors que l'écran écrit « flou » ;
  - huit segments noirs ressemblent à un graphique de notes (« ton score d'égalité ») ;
  - on perd la lampe de La Tablée et l'objet de la vidéo.

**Recommandation : A.** Des trois, c'est la seule qui ne dit jamais plus que le calcul, qui passe 3:1 sur toute sa largeur, et que la famille reconnaîtra après la vidéo.

### 1.2 Distinguer un curseur qui a reçu une réponse, sans chiffre

**La règle : la première réponse sur une tension pose le trait.** Quelle que soit cette réponse, Neutre et raison qui sert l'autre valeur comprises. Et c'est définitif : un texte sorti des portraits laisse sa tension touchée (contrat, `CurseurDeMoi.touche`).

- **Curseur vide** : pointillé en étain, bornes en étain, aucune bande.
- **Curseur touché** : trait plein en encre, bornes en encre, et une bande, même large de 95 %.

La différence se voit à deux formes : le trait (pointillé, puis plein) et la bande (absente, puis présente). La couleur ne fait que le redire. Un curseur Neutre reste aussi large qu'avant, et c'est exact. Mais il n'a plus l'air vide, et il ne dit plus « au centre ».

Ce que je ne propose pas :
- **une coche ou une encoche par réponse.** Ce serait un compte, donc un chiffre. Sur l'écran d'un proche (4.3), il dirait combien de fois ce proche a répondu sur la tension.
- **une bande qu'on rétrécirait après un Neutre pour montrer que la réponse compte.** Le dessin inventerait une précision que le calcul n'a pas. Si le Neutre doit peser, c'est la règle 17 qui change (Game design). Le dessin suivra sans retouche : il ne lit que `centre`, `largeur`, `net` et `touche`.

D'où vient l'information :
- dans Moi, du champ `touche` ;
- au bilan, ce champ n'existe pas et vaut « touché », puisque les trois tensions du bilan le sont toutes.

C'est déjà la règle que suit VoiceOver dans `curseurLu`.

**Un réglage d'ordre, à voir avec Game design et Back-end.** Dans la variante « tous », un curseur Neutre et un curseur vide ont la même largeur (950). Ils se rangent alors dans l'ordre des tensions, et se mélangent. Sur `moi-tous-se`, Solidarité (vide) passe avant Précaution (touchée par un Neutre). Avec le nouveau dessin, l'écran montrerait : bande, bande, pointillé, bande, pointillé. Je propose qu'à largeur égale, les curseurs touchés passent d'abord. Le principe de la règle 19, « du plus net au plus flou », ne change pas.

### 1.3 Le dessin de la vidéo dans l'application : oui, adapté

**Pourquoi oui.**
- La famille voit la vidéo, puis ouvre l'application. Si la bande de la vidéo devient un halo à tache foncée, l'application contredit la vidéo sur le seul objet qu'elles ont en commun.
- La bande unie ne dit pas plus que le calcul : ni centre, ni point.
- Elle passe 3:1 sur toute sa largeur.
- Elle garde l'idée de D-012, la lampe : la même lumière, plus concentrée quand on la baisse.

**Ce qui change en passant dans l'application.**
1. **La taille** : 8 px de haut et un fondu de 6 px, pour faire tenir huit curseurs sur un écran de 375 pt.
2. **Aucune animation.** La vidéo raconte des semaines en quatre secondes. L'application montre l'état du jour : rien ne simule un progrès, et le serveur n'envoie pas l'état de la veille.
3. **Un état vide**, que la vidéo n'a pas.
4. **Un état net**, marqué par les bords francs.
5. **Un mode sombre**, avec une opacité de départ plus basse.
6. **Une opacité de départ de 0,75 en clair**, au lieu de 0,72 dans la vidéo : une marge pour les écrans réglés chaud ou atténués (3,2:1 au lieu de 3,1:1).

### 1.4 Contraste et VoiceOver

**Contrastes (formule WCAG, calculés).** Seuils : 3:1 pour une forme, 4,5:1 pour un texte.
- En clair, sur le lin : bande de 3,2:1 à 5,3:1 ; trait et bornes 13,6:1 ; pointillé 5,3:1 ; mots 5,3:1.
- En sombre, sur le brou : bande de 3,7:1 à 9,5:1 ; trait 15,3:1 ; pointillé et mots 8,1:1.
- Le fondu des bords passe sous 3:1, mais seulement sur 6 px de chaque côté. Au seuil, on voit donc la largeur dessinée moins 12 px. Avec l'option B, on n'en voit que le quart.

**Jamais la couleur seule.**
- Vide ou touché : le trait et la présence de la bande.
- Flou ou net : le bord.
- Le penchant : la place de la bande et l'espace libre à un bout.
- La densité ne fait que redire la largeur.

**Ce que lit VoiceOver.** Rien ne change, ni dans les mots d'UX (`textes/commun.js`), ni dans la règle qui les choisit. Chaque curseur est lu comme un seul élément ; les deux mots ne sont pas lus à part, puisqu'ils sont dans le nom. Exemples :
- « Solidarité collective ou Responsabilité individuelle : pas encore de réponse, image » (le pointillé) ;
- « Précaution ou Innovation : encore flou, entre les deux, image » (bande symétrique, le Neutre du bilan) ;
- « Sécurité ou Liberté : encore flou, plutôt vers Liberté, image » (bande contre une borne) ;
- « État ou Privé : net, vers État, image » (bords francs).

Avec l'option A, ce que l'on voit et ce que l'on entend concordent. La réserve d'UX tombe : VoiceOver disait « pas encore de réponse » alors que le dessin ne le montrait pas.

VoiceOver ne dit toujours pas la largeur. Je n'ajoute pas de paliers en mots : ils ressembleraient aux étapes nommées que D-026 a écartées. C'est l'avis d'UX, et je le partage.

**Les réglages de l'iPhone.**
- « Augmenter le contraste » : je propose une bande opaque dès le départ, un fondu de 2 px et le pointillé en encre (`prefers-contrast: more`, à vérifier dans l'application).
- « Réduire les animations » : rien à faire, rien n'est animé.

### 1.5 Les captures à montrer au porteur

Je n'ai pas fait de captures : il faut que Front-end les produise. Par paires avant et après, sur iPhone SE, en clair et en sombre :
1. le bilan d'un invité qui a répondu Neutre à l'un des trois textes ;
2. Moi au premier jour, dans la variante retenue ;
3. Moi simulé vers huit semaines, avec un curseur net. Sans cette capture, le porteur ne voit pas que la perle disparaît.

Le dessin marche avec les deux variantes de Moi. Il lève l'objection d'UX contre la variante « tous » (« huit curseurs presque pareils ont l'air en panne ») : au premier jour, on y verrait trois traits pleins et cinq pointillés. « Tradition ou changement », qui n'a aucun texte au lancement (D-081 point 5), y resterait en pointillé, ce qui est exact.

## 2. Décisions antérieures touchées

- **D-012, modifié dans son dessin.** La signature validée (`univers.html` : « un halo de lampe, caramel au centre, qui s'efface sur les bords ; une perle marque le point net ») devient une bande unie qui se resserre et fonce, aux bords adoucis tant qu'elle est floue, francs quand elle est nette. Plus de centre foncé, plus de perle sur un curseur.
  - Ce qui reste : la lampe, une seule teinte, aucune couleur selon la position, les trois règles communes.
  - Le risque « le miel ne doit évoquer aucun parti » reste à tester.
- **D-014, modifié pour le seul dessin des curseurs.**
  - Maquettes concernées : 1.7, 4.1, 5.11, 3.3e, et le curseur de Marie sur 4.3. Celui du proche garde ses hachures jusqu'à ce que cet écran soit dessiné.
  - La taille des deux mots passe de 0,72 à 0,78 rem.
  - Aucun mot, aucun écran, aucun ordre ne change. Le « jamais un axe gradué » de 4.1 tient : deux bornes, aucune graduation.
- **D-085 point 2.** La réserve « ce dessin ne vaut que pour la vidéo » est levée. La « question à part » annoncée au porteur est tranchée ici par délégation (D-102), et reste renversable. Elle arrive avant « la mise à jour du portrait », parce que Moi montre déjà les curseurs.
- **D-102, appliqué.** D-012 est un choix de design que le porteur a fait lui-même, et il a demandé à être impliqué dans le design (D-011). Une ligne seule ne suffit donc pas : il faut au minimum les captures avant et après.
- **Proposé, pas décidé** : à largeur égale, les curseurs touchés d'abord. Cela touche l'ordre de `Moi.curseurs` ; c'est à Game design et Back-end de trancher. Le principe de la règle 19 reste intact.
- **Respectées** : D-026 (aucun chiffre), D-038 (rien n'est promis), E2 (les libellés), D-103 point 1 (la vidéo ne change pas), la règle 17 (le dessin ne lit que ce que le serveur envoie).
- Mon rapport précédent (`premier-jour-direction-artistique.md`, partie 2 : « les halos se resserrent ») est remplacé sur ce point. Ce n'est pas une décision.

## 3. Limites et doutes

- **Rien n'a été vu sur un iPhone.** Les contrastes sont calculés. Le cœur du halo à 3:1 est une estimation.
- **Le risque principal : une bande large lue comme « pleine ».** Juste au-dessus, la barre suit la logique inverse : plus elle est longue, plus on a avancé.
  - Trois parades : le trait par-dessus, une bande plus pâle quand elle est large, la phrase « Chaque réponse le précise. ».
  - Je ne peux pas trancher seul.
- **Une bande qui fonce vers un pôle peut se lire « foncé = bien ».** Huit curseurs à des stades différents devraient apprendre « foncé = sûr ». À vérifier.
- **Le curseur net ne se verra pas avant plusieurs semaines.** Game design peut préférer la perle (c'était son option pour la vidéo, non retenue par D-085). On pourra le revoir avec l'écran complet du portrait, sans toucher au flou.
- **Si Game design donne un poids au Neutre**, le dessin suit sans retouche. Une réserve : une bande qui se resserre pile au milieu après un seul Neutre dirait « au centre » plus tôt que le calcul ne le sait. C'est à eux de décider.
- **Écrans non couverts.**
  - Le Cercle (4.2) place des ronds en un point.
  - L'écran d'un proche (4.3) a deux marques, et leur lecture par VoiceOver reste à écrire.
  - Dans Moi, un curseur net sera une bande ; dans Le Cercle, un rond à son centre. L'écart est léger, à régler avec ces écrans.
- **Le miel en mode sombre** : l'éclat d'une bande dense, et sa proximité avec l'orange d'un parti (risque déjà ouvert par D-012).
- **Hypothèses, de mémoire :** l'iPhone SE de 1re génération (320 pt) accepte iOS 15, donc l'application ; la vue web de l'iPhone lit `prefers-contrast`.
- **À tester avec 3 à 5 personnes, deux secondes par écran, en clair et en sombre :**
  1. « Lesquels ont déjà reçu une réponse ? »
  2. « Celui-ci penche-t-il, et de quel côté ? »
  3. « Une bande large, ça veut dire qu'il en sait beaucoup ou peu sur toi ? »
  4. « Ça fait jeu vidéo, ou lingot ? »
- **Avec un vrai utilisateur de VoiceOver :** les trois points d'UX, et le mot « image » répété huit fois.

Fichiers lus (aucun modifié) :
- /home/user/elenchos/.claude/agents/direction-artistique.md
- /home/user/elenchos/docs/produit.md
- /home/user/elenchos/docs/decisions.md (D-011 à D-014, D-085, D-086, D-102, D-103)
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/moi.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/composants.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/style.css
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/entree.js (`dessinerBilan`)
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/commun.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/contrat.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/regles/portrait.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/regles/constantes.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/docs/etape-6/captures/premier-jour/moi-touches.png, moi-touches-sombre.png, moi-tous-se.png, moi-avant.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/planches/t-21.png et t-24.png
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/docs/etape-6/rapports/premier-jour-direction-artistique.md
- /home/user/elenchos/docs/etape-6/rapports/premier-jour-ux-voiceover-curseurs.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-da.md
- /home/user/elenchos/docs/etape-6/premier-jour-propositions.md
- /home/user/elenchos/docs/maquettes/maquettes-finales.html (1.7, 3.3e, 4.1, 4.3, et le style des curseurs)
- /home/user/elenchos/docs/maquettes/univers.html (la signature de La Tablée)
