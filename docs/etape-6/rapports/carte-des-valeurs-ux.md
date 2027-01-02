<!-- UX, 2 janvier 2027 : lire une carte à deux ou trois axes (D-209), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

- **Pour le grand public, deux ou trois règles séparées se lisent plus juste qu'une carte carrée.** Une règle par axe, avec le halo du curseur actuel. Il n'y a pas de coin, donc pas de quadrant qui se lit comme un parti. Le milieu d'une règle veut dire « entre les deux » ; il ne devient pas « le centre ». Le flou se voit comme dans le curseur d'aujourd'hui, et VoiceOver lit ces règles comme il lit les curseurs. Avec trois axes, les règles sont de toute façon la seule forme lisible.
- **La carte carrée est la lecture la plus rapide, et la plus partisane.** En France, les quatre coins « économie × société » ont chacun un occupant connu. Un joueur nommera le coin lui-même, même si nous ne le nommons pas. On peut réduire ce risque, pas l'effacer. Dire franchement au porteur que « aucun coin ne se lit comme un parti » n'est pas atteignable avec un carré.
- **Le losange de Nolan est à écarter.** On lit mal ses axes en diagonale. Sa pointe du haut (« plus de liberté partout ») se lit comme la meilleure place : c'est pour cela qu'il a été dessiné. En 375 px, il est aussi 35 % plus petit que le carré.
- **La placer dans un sous-onglet de Moi**, « Deux axes », entre Portrait et Titres. Moi continue de s'ouvrir sur le portrait, qui ne change pas. Elle tient d'un bloc en 375 × 667 et en 320 × 568 (estimations ci-dessous).
- **Pas de proche sur la carte, et pas de jeu « place ton proche ».** Deux zones sur une même carte forment un taux d'accord global en image. Deux coins opposés mettent en scène un désaccord. Les deux sont des lignes rouges (§9). La comparaison avec un proche reste celle des huit curseurs, une tension à la fois (règle 19).

## 1. Ce qui se lit bien, pour qui n'a jamais vu de boussole politique

| | Ce qui se lit juste | Ce qui se lit de travers | 375 × 667 | VoiceOver |
|---|---|---|---|---|
| **Carte carrée, deux axes** | « Je suis plutôt à droite et plutôt en haut », si chaque mot est au bout de son axe | Le coin pris pour une famille politique ; le milieu lu comme « le centre » (un parti, en France) ; le haut lu comme « mieux » ; un point lu comme une mesure précise ; la distance à un autre lue comme un accord | Tient, sous-onglet seul, carré d'environ 300 px | Doit être traduite en deux phrases, qui sont en fait les règles |
| **Losange de Nolan** | Presque rien sans explication : pour savoir « combien d'économie », il faut projeter en diagonale | La pointe du haut se lit comme la bonne place, celle du bas comme « autoritaire » par construction ; les deux libertés mises en haut toutes les deux rangent les valeurs | Carré de 242 px de côté au plus dans 342 px de large ; pas de place pour les mots aux pointes gauche et droite | Même traduction que le carré |
| **Deux ou trois règles** | Tout, axe par axe : le côté, la netteté, le flou. Le joueur les connaît déjà (le curseur) | Peu d'effet « me situer d'un coup d'œil ». Un lecteur politisé recompose le coin dans sa tête, mais le jeu ne le dessine pas. Le porteur peut y voir « encore des curseurs » | Tient largement, trois règles comprises | Natif : « Économie : plutôt le privé. Encore flou. » |

Ce que montrent les outils existants (lu en résumé seulement) :
- **Kieskompas, Vote Compass et la smartmap de smartvote** croisent tous un axe économique gauche-droite et un axe culturel progressiste-conservateur. Tous placent des partis sur la carte, puisque leur but est le conseil de vote. Notre carte n'aurait pas de partis, mais le lecteur les y mettra de mémoire.
- **Kieskompas** note que les partis se rangent sur la diagonale, de « gauche et progressiste » à « droite et conservateur ».
- **Vote Compass** prévient que son résultat n'est pas un conseil de vote. Sa méthode reconnaît aussi que sa carte et ses barres peuvent désigner deux partis différents comme les plus proches.
- **Une comparaison non publiée**, citée par une étude d'Utrecht de 2025 (382 Néerlandais), trouve que, parmi les barres, les toiles et la boussole, c'est la boussole qui pèse le plus sur l'intention de vote. Je n'ai pas pu lire l'étude.
- **En France**, la Boussole présidentielle 2012 (Sciences Po) trouvait un losange dont chaque coin est une position distincte et cohérente. Rouban (Cevipof, 2025) décrit un espace à quatre pôles. Chaque coin a donc un occupant.
- **Le losange de Nolan** vient du mouvement libertarien américain (de mémoire). Son quiz est critiqué pour ses questions orientées, qui favorisent le coin libertarien et imposent sa définition de la liberté (résumé de Media Bias/Fact Check et de RationalWiki, deux sources engagées chacune d'un côté).
- **Le « Political Compass »** : on doute de sa base scientifique (résumés de Wikipédia et de The Decision Lab). Son coin est devenu une étiquette d'identité, qu'on partage en capture d'écran.

## 2. Les pièges, et ce qui les désamorce

1. **Un coin qui se lit comme un parti.**
   - Carré : inévitable en France (voir plus haut). Parades partielles : aucun mot dans un coin (chaque mot au milieu de son côté), aucun nom de quadrant, aucun repère, même anonyme, aucune croix au milieu.
   - Règles : le risque baisse nettement, sans disparaître (« privé » + « règle commune », un lecteur politisé dit « droite »).
2. **Un point trop précis alors que le calcul est flou.**
   - Dessiner une zone, jamais un point, et **aucun point au milieu de la zone**. Quand on montre un point et son incertitude, le lecteur retient le point (Kale, Kay et Hullman, 2020, en résumé ; l'idée de « certitude incroyable »).
   - La zone ne descend jamais sous le plancher du curseur : un quart de chaque axe.
   - Ni coordonnées, ni graduation, ni quadrillage.
3. **Le centre lu comme « tiède » ou « centriste ».**
   - Une réponse neutre veut dire bien des choses : ne pas savoir, hésiter, refuser la question, la comprendre mal. Les études sur Kieskompas, Stemwijzer et une application grecque le trouvent (résumés).
   - Une moyenne de plusieurs tensions tire aussi vers le milieu une personne très marquée dans les deux sens. C'est un point pour Game design.
   - Parade de mots : zone large, « Encore flou » ; zone étroite au milieu, « l'État comme le privé » (le « comme » de la phrase du jour tiraillée). Jamais « centre », « modéré », « équilibré ».
4. **Des mots d'axe qui jugent.** Voir la partie 5. Principe : un bout d'axe nomme une préférence, jamais une personne (« la tradition », pas « conservateur »).
5. **La couleur.**
   - Une seule teinte : la zone dans l'ocre du curseur, le cadre à l'encre.
   - Ni quadrants colorés (le Political Compass en a quatre, de mémoire), ni dégradé à travers la carte, ni zone plus foncée d'un côté. La nuance foncée veut déjà dire « Très défavorable » (D-130), et l'exception de D-128 ne vaut que pour la barre et sa légende (D-130 point 1).
   - Le halo se fond sur ses bords comme le curseur, pour le flou, jamais pour une position.

Deux pièges de plus :
- **« Haut = mieux » (carré seulement).** Un bout d'axe est forcément en haut, et il paraît valorisé (de mémoire : Lakoff et Johnson). Les règles n'ont que la gauche et la droite. Sur la règle « Économie », « l'État » à gauche concorde avec l'usage et avec le curseur actuel.
- **La capture d'écran.** Une carte est faite pour être partagée. « Rien ne sort du cercle » (§9) ne s'impose pas à une capture ; une règle s'y prête moins qu'un coin.

## 3. Où la placer

**Recommandé : un quatrième sous-onglet, « Portrait · Deux axes · Titres · Historique ».**
- Le portrait ne change pas (D-209 point 1). Seul un mot s'ajoute à la rangée des sous-onglets.
- Moi s'ouvre toujours sur le portrait et y revient quand on quitte l'onglet (`moi.js`). La carte demande donc un geste voulu et reste seconde.
- Un seul chemin : pas de lien depuis le portrait, pas de notification, pas de phrase du dimanche qui la fasse monter.

**Écarté : une page après les curseurs (« Suivant › »).**
- Sur un grand écran, où les curseurs tiennent en une page, il faudrait ajouter « Suivant » (44 px) : l'écran actuel changerait.
- Sur un iPhone SE, la carte serait à deux gestes ici et à un geste ailleurs.
- « Suivant » mènerait tantôt à des curseurs, tantôt à autre chose.

**Mesures, estimées d'après `1-ecran-actuel.png` (une maquette, pas l'application) :**
- En 375 × 667 :
  - l'en-tête et les sous-onglets prennent 112 px, la barre d'onglets 64 px : il reste **490 px** de haut sur **342 px** de large ;
  - le portrait actuel (pseudo et huit curseurs de 52 px) en laisse environ 20, sans la barre « Ton portrait se dessine » ni les tempéraments.
- Sous-onglets : les trois mots actuels prennent 171 px. « Deux axes » en ajoute environ 75 avec l'écart, soit environ 250 px, qui tiennent aussi dans les 287 px du 320 × 568.
- **Règles** : environ 100 px par règle (titre, mots des bouts, piste, ligne « d'après… »), plus 62 px de titre et de sous-titre. Deux règles font environ 262 px, trois environ 362 px.
  - En 320 × 568, il reste environ 400 px. Avec trois règles, la ligne « d'après… » passerait sur trois lignes et déborderait : la couper à une ligne, ou la laisser à VoiceOver seul.
- **Carré** : titre 28, mot du haut 18, carré de 300, mot du bas 18, phrase sur deux lignes 34, écarts 24, soit environ **422 px** sur 490.
  - En 320 × 568, carré de 250 px : environ 372 px sur environ 400.
  - Les mots de gauche et de droite vont à l'intérieur du carré, à mi-hauteur, contre le bord : dehors, il reste 21 px de chaque côté, trop peu pour « le privé » (environ 55 px).
  - La Direction artistique vérifie le contraste de ces mots sur la zone.

## 4. Le cercle

- **Un proche sur ma carte.** Deux zones dans un carré : leur distance est un accord global, lu d'un coup d'œil (§9, « aucun taux d'accord global »). Deux coins opposés font « toi ici, ton frère là-bas » (§9, « aucune mise en scène du désaccord »). Les règles atténuent, sans régler : deux axes qui résument chacun trois ou quatre tensions sont presque un total. **Mon avis : non.**
- **La carte d'un proche, seule, sur son écran.** C'est l'étiquette politique d'un parent, visible de tout le cercle. À table, elle se lit « il est de droite ». Elle compare aussi deux régimes : son portrait d'après ses seules réponses révélées (règle 19) et le tien, complet. **Mon avis : non, pas dans la première version.** La carte est à soi.
- **Placer un proche avant de voir où il est.** C'est fidèle à la promesse, mais sur une carte de partis, cela devient « où mets-tu ton père ? ». On lui colle une étiquette, puis l'écart entre ce qu'on croyait et ce qu'il est se met en scène. La distance devient une note de « connaissance politique ».
  - D-065 point 1 : proposer seulement les proches dont la zone est assez nette révélerait qui répond souvent. Une proposition qui dépendrait des réponses du jour révélerait qui n'a pas répondu.
  - La règle 19 impose que sa zone ne bouge qu'avec ses réponses révélées.
  - **Mon avis : non.** Si Game design la veut, c'est une mécanique nouvelle, qui lui revient.
- **Aucune carte collective dans Le Cercle**, avec l'initiale de chacun : ce serait un petit hémicycle, la table coupée en camps.

## 5. Les mots (tous à vérifier ; leur sens dépend des tensions que Game design met sous chaque axe)

**Proposés**

| Axe | Titre | Bouts, premier choix | Autre choix |
|---|---|---|---|
| 1 | Économie | l'État · le privé (libellés déjà validés, E2 et D-053) | — (« partager · entreprendre » : deux verbes positifs, mais qui ne s'opposent pas) |
| 2, si l'axe porte sur les choix de vie | Société | la règle commune · le choix de chacun | des repères communs · chacun sa vie |
| 2, si l'axe porte sur le rythme du changement | Société | la tradition · le changement (E2) | garder · changer |
| 3, s'il existe | La France et le monde | l'indépendance · l'ouverture (E2) | — |

- « Le choix de chacun » nomme la liberté de la personne sans le mot « liberté ». « Le privé » nomme la liberté économique. Les deux libertés du porteur tombent sur deux axes différents, et aucune n'a un contraire nommé « non-liberté » (D-209 point 2).
- Le sous-onglet : « Deux axes ». Le titre de l'écran : « En deux axes ». Le sous-titre : « Chacun résume plusieurs de tes curseurs. »
- Sous chaque règle : « D'après : l'État ou le privé, l'égalité ou le mérite, … », pour qu'on sache d'où vient la place.
- Pour VoiceOver : « Économie, d'après trois curseurs : plutôt le privé. Net. »

**Interdits, avec la raison**

- *gauche, droite, centre, centriste, extrême* : des familles politiques ; « centre » fait du milieu un parti.
- *étatiste, étatisme, dirigiste* : des mots d'adversaire, péjoratifs.
- *libéral, libéralisme, néolibéral, ultralibéral* : deux sens, l'économie et les mœurs. C'est exactement la confusion que relève le porteur ; « néo » et « ultra » sont des insultes.
- *liberté, libre*, en bout d'axe : les deux libertés, et l'autre bout devient « contre la liberté ».
- *sécurité, protection*, en bout d'axe : tout le monde y tient ; c'est l'opposition que le porteur trouve absurde.
- *autoritaire, autorité, ordre, libertaire, libertarien, permissif, laxiste* : des jugements, ou des noms de mouvements.
- *conservateur, progressiste, réactionnaire, moderne, rétrograde* : ils nomment une personne, pas une préférence. « Progressiste » a servi de drapeau à un parti en 2017-2019 (de mémoire).
- *socialiste, capitaliste, communiste, nationaliste, souverainiste, mondialiste, populiste, identitaire, écologiste, républicain* : des partis, ou des mots péjoratifs.
- *modéré, radical, tiède, mou, équilibré* : ils jugent la place.
- *fermé, repli, progrès, peuple, élites, marché* : péjoratifs, valorisants ou populistes. « Marché » a été remplacé par « le privé » (D-053).
- Pour nommer l'écran : *boussole* (le test politique), *camp, bord, famille politique, profil politique, quiz*, et **carte**, qui désigne déjà la carte de Deviner (règle 8).

## 6. Ma recommandation

**Deux règles, une par axe (trois si Game design en garde trois), dans le sous-onglet « Deux axes ». Pour soi seul, sans proche.**

```
Moi                                    ⚙ Réglages
Portrait   Deux axes   Titres   Historique
──────────────────────────────────────────
En deux axes
Chacun résume plusieurs de tes curseurs.    (petit)

Économie
l'État                               le privé
|————————————————[===halo===]————————|
D'après : l'État ou le privé, l'égalité ou
le mérite, la solidarité ou la responsabilité  (étain)

Société
la règle commune          le choix de chacun
|——————[=========halo large=========]———|
Encore flou.   D'après : …
──────────────────────────────────────────
  Aujourd'hui       Le Cercle        Moi
```

**Ses défauts :**
- Moins frappante qu'une carte. Le porteur peut n'y voir que « deux curseurs de plus ».
- Un lecteur politisé y lit quand même un bord.
- La moyenne cache les contradictions et remplit le milieu (Game design).
- Les mots des bouts résument plusieurs tensions, donc approximativement.
- Les premières semaines, deux halos presque pleins.

**Si le porteur veut le carré**, huit conditions :
1. Un carré, jamais un losange.
2. Deux axes seulement.
3. Chaque mot au milieu de son côté ; rien dans les coins ni au centre.
4. Ni croix au milieu, ni quadrillage, ni graduation, ni chiffre.
5. Une zone, jamais un point, sans point au milieu ; au plus petit, un quart de chaque axe.
6. Une seule teinte, sans quadrant coloré ni dégradé.
7. Rien d'autre que soi : ni proche, ni parti, ni repère.
8. Dessous, la phrase qui dit la place en mots, la même que lit VoiceOver.

Même ainsi, il reste : le coin lu comme un parti, le haut valorisé, le milieu lu comme « le centre », l'envie de capture d'écran.

## Décisions antérieures touchées

- **§9, première ligne** (« jamais de proximité partisane cumulée ») : touchée par toute forme qui résume en dimensions de partis, davantage par le carré. La décision revient au porteur (D-209 point 4 ; D-102 point 3).
- **§9, « aucun taux d'accord global » et « aucune mise en scène du désaccord »** : touchés si un proche apparaît. Ma recommandation les tient.
- **Règle 19** (« ton cercle voit tes curseurs ») : il faut dire si le cercle voit cette nouvelle forme. Je propose que non ; c'est une règle à ajouter, non une modification.
- **D-014** (maquette 4.1) et **D-209 point 1** : un mot de plus dans la rangée des sous-onglets, rien d'autre ne change.
- **E2 et la règle 16** (un seul libellé par valeur) : les bouts empruntés à E2 gardent leur libellé. « La règle commune » et « le choix de chacun » sont des mots nouveaux, qui ne doivent pas servir ailleurs dans un autre sens.
- **D-002, la vision** : une carte de soi dans l'espace des partis tire le jeu vers « ce que tu penses ». À dire au porteur, comme le prévoit D-209 point 4.
- **Tenues** : D-012, D-128, D-130 point 1 ; D-112 (estimations ci-dessus) ; D-065 point 1, tant qu'on ne place pas de proche.

## Limites et doutes

- Aucun test avec de vraies personnes (D-207 point 1). Les premiers joueurs diront :
  - si la carte mange le portrait ;
  - si « l'État · le privé » se comprend sur un axe qui résume plusieurs tensions ;
  - si le milieu se lit « tiède » ;
  - si les captures sortent du cercle.
- Indicateurs possibles, si le droit de refus le permet (D-066 point 3) :
  - la part des ouvertures de Moi qui vont à « Deux axes » plutôt qu'au portrait ;
  - la part des joueurs qui l'ouvrent au moins une fois par semaine.
- Les hauteurs sont estimées sur une image au double de la taille de l'écran, tirée d'une maquette. Le 320 × 568 est une déduction.
- Les mots dépendent de la composition des axes (Game design, Contenu).
- **Sources, toutes lues en résumé de recherche seulement :**
  - sur les cartes : Kieskompas et son billet sur la diagonale ; la méthode de Vote Compass (voxpoplabs) ; smartvote, la smartmap et la méthode australienne ; l'étude d'Utrecht de 2025 et l'étude de Cambridge sur les applications de conseil de vote ;
  - sur le milieu : van Outersterp, Kamoen et Holleman, 2016 ; Kamoen et Holleman, 2017 ;
  - sur l'incertitude : Kale, Kay et Hullman, 2020 ; les graphiques de résultats possibles (PLOS ONE, 2015) ;
  - sur Nolan et le Political Compass : Media Bias/Fact Check, RationalWiki, Wikipédia, The Decision Lab ;
  - sur la France : Rouban (The Conversation et Cevipof) ; la Boussole présidentielle 2012 ; la Fondation Jean-Jaurès sur la tripartition.
- **De mémoire, non vérifié ici :** Cleveland et McGill ; Galesic et Garcia-Retamero, 2011 (la lecture des graphiques) ; Lakoff et Johnson ; l'origine libertarienne de Nolan ; les couleurs du Political Compass ; le « progressiste » de 2017-2019.
- **Sites bloqués** (il faudrait les autoriser dans les réglages réseau de la session) : www.projects.science.uu.nl (l'étude d'Utrecht), research.tilburguniversity.edu, en.wikipedia.org. Je ne suis pas allé plus loin.
- **Fichiers lus :**
  - `.claude/agents/ux.md` ;
  - dans `docs/decisions.md` : l'en-tête, D-012, D-065, D-112, D-128, D-207, D-208 et D-209 ;
  - `docs/projet.md`, §5 à §10 ;
  - `docs/produit.md`, règles 7 à 19 ;
  - `docs/etape-6/regles.md`, règles 17 à 19 ;
  - mes trois rapports, dans `docs/etape-6/rapports/` ;
  - `jeu/public/ecrans/moi.js` en entier, et quelques lignes de `jeu/public/style.css` ;
  - les images `1-ecran-actuel.png` et `aujourdhui-page-2.png`, dans `docs/maquettes/portrait-valeurs/png/`, mesurées en pixels.
- Je n'ai relu en entier ni `decisions.md` ni `vision.md`.
- Aucun fichier écrit, aucun fichier interdit ouvert, aucun sujet de texte cité.
