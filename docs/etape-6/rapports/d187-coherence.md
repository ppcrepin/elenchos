<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 : la relecture de Cohérence

**VERDICT : compatible avec réserves.** Aucun bloquant de fond. Cinq corrections sont à faire avant la relecture du Vérificateur (A1 à A5), plus huit mineures (m1 à m8).

Fichiers relus :
- `docs/decisions.md` (D-187, D-010, D-011, D-039, D-065, D-078, D-102, D-110, D-115 points 21 et 22, D-117 « Lecture de l'équipe », D-174, D-185, D-186)
- `docs/etape-6/regles.md` (en entier)
- `docs/produit.md` (règles 3 à 8, écran Deviner)
- `docs/projet.md` (§3 et §9)
- les cinq rapports `depart-en-journee-*` sous `docs/etape-6/rapports/`

---

## 1. Le point 7 : délégable, sous quatre conditions

**Ma réponse : le coût de l'entrée ne touche pas une règle du jeu au sens de D-110 point 3. Pas de QCM obligatoire.**

Pourquoi :
- **L'effet visible existe déjà dans la règle validée.** La règle 3 dit : « une manche vidée ainsi est sautée : « Rien à deviner dans ce cercle aujourd'hui » ». Une manche vidée par R8 est donc prévue, message compris.
- **Le fond appliqué est validé.** `projet.md` §3 : « Une personne présente dans deux cercles n'est proposée qu'une fois par jour. » Un proche qui a déjà sa place du jour ne peut pas être servi dans le nouveau cercle sans risquer la seconde fois.
- **Les règles validées se taisent sur un changement de cercles en journée.** Leur seule lettre qui en parle va dans le sens de D-187 : règle 6, « les cartes sont tirées à 18h ».
- **D-039 n'est pas touché.** Le porteur a tranché le premier jour du « nouveau venu », qui n'a aucun autre cercle, donc aucune place déjà prise. Il joue sa manche comme dans J10.
- **Les précédents.** D-115 point 21 (lettre de la règle 12), D-131 point 1 et D-065 point 1 ont précisé une règle par délégation, pour des cas rares, avec une ligne au porteur. Ce que le journal a renvoyé au porteur sous D-110 point 3 : un pouvoir nouveau (D-174), ou un changement de ce qui se révèle (D-138 point 3).
- **Attendre a un prix.** Le défaut enfreint D-010 point 1, une décision du porteur. Suspendre sa correction à une question sur un cas rare serait le mauvais ordre.

C'est un jugement, pas une évidence. Les quatre conditions :

**A1. Le critère est cité tronqué.**
- Livrable, point 7 : « ni ce qui se révèle, ni qui reçoit un titre ne changent (critères de D-115 point 22 et de D-117) ».
- Source, D-117 « Lecture de l'équipe » : « ils ne changent ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre, le critère de D-115 point 22 ».
- Game design écrit lui-même : « Elle change ce qu'on devine par rapport au code, pas par rapport aux règles validées. »
- « Ni qui reçoit un titre » est aussi trop fort : une carte de moins, c'est un point possible de moins.
- Correction, mot pour mot, pour le point 7 :

> 7. **Ce qui revient au porteur, et ce qui ne lui revient pas.** Le critère de D-117 a quatre termes : ce qu'on joue, ce qu'on devine, ce qui se révèle, qui reçoit un titre. Ce qui se révèle ne change pas, ni les règles des titres. Ce qu'on devine change par rapport au code : c'est le but. Par rapport aux règles validées, D-187 choisit une lecture là où elles se taisaient (un changement de cercles en journée) : celle de leur lettre (« une fois par jour », règle 3 et `projet.md` §3 ; une manche vidée par R8 est sautée, règle 3), adoucie par l'écart a. Deux effets se voient, certains jours : une carte de moins le jour d'un départ, et une manche vide ou réduite le jour d'une entrée (point 3). Une carte de moins peut faire un point de moins, comme toute absence. Cohérence juge que cela ne touche pas une règle du jeu (D-110 point 3) : la règle est délégable (D-102 point 1), à condition que la ligne au porteur dise le coût de l'entrée. D-039 tient : le nouveau venu, qui n'a pas d'autre cercle, joue sa manche le jour de son arrivée.

**A2. La ligne au porteur doit dire le coût.** Détail en partie 5. Sans cela, la délégation ne tient pas : D-102 point 1 demande que le choix soit « dit au porteur après coup », pour qu'il puisse le renverser.

**A3. D-011 est étendu, pas seulement « touché comme ».** Détail en partie 4.

**A4. « C'est rare » est une estimation, et le cas partiel manque.**
- Livrable, point 3 : « C'est rare (un cercle éveillé, d'au moins trois membres, tous déjà dans les cercles du joueur) ».
- Source, Game design : « Le coût est estimé, pas mesuré », et les cercles simulés ne simulent pas les joueurs de plusieurs cercles (`regles.md`, section 9).
- Un cas courant à nommer : un sous-cercle d'un cercle existant (« Frères » tiré de « Famille »). Chaque membre qui y entre après son réveil y trouve la manche vide ce jour-là.
- Cas partiel non dit : si un seul membre du nouveau cercle n'a pas encore sa place, la manche n'a qu'une carte et qu'un visage. Le point est alors gagné sans choix (déjà nommé pour R8 dans `regles.md`, section 9).
- Correction : « Selon Game design, c'est rare ; ce n'est pas mesuré. Le cas type : un cercle fait de membres d'un cercle qu'on a déjà. Si un seul membre du nouveau cercle n'a pas encore sa place, la manche n'a qu'une carte et un visage. »

**Si l'orchestrateur ou le Vérificateur lit le critère à la lettre**, voici le QCM prêt. Dans ce cas, seule la puce sur l'entrée attend la réponse. La correction des effets a, b et c applique des règles validées et ne doit pas attendre : « rien n'est construit avant sa réponse » est trop large.

- En-tête : **Entrée**
- Question : « Le jour où un joueur entre dans un nouveau cercle dont tous les membres sont déjà ses proches dans un autre cercle, que devine-t-il dans ce nouveau cercle ? »
- **Rien ce jour-là (Recommandé)** : sa partie du jour ne bouge pas, aucune réponse n'est vue deux fois, et le nouveau cercle se joue dès le lendemain.
- **Ce qu'il n'a pas vu** : il joue dans le nouveau cercle dès le premier jour, mais le jeu doit noter ce que chacun a déjà vu, et chaque cas se règle à part.

La seconde option est celle que Game design a écartée (« refaire ce que personne n'a encore vu »). Je ne l'invente pas.

---

## 2. Les lectures du point 3 : oui, trois précisions écrites dans `regles.md`

Sans elles, le même fichier dirait deux choses. Or il sert de corrigé au code, et `CLAUDE.md` ne tolère aucune contradiction.

**Règle 6.** « Les cartes sont tirées à 18h » donne un moment, quoi qu'en dise la lecture. La nouvelle règle 3 dira « se fixe la première fois que j'ouvre le jeu » et « ses cartes se tirent sans lui ». Phrase à ajouter après « …parmi les réponses déjà fermées. » :
> « À 18h » dit quelles réponses peuvent être servies : celles fermées à 18h. Le moment où la journée se fixe est à la règle 3 (D-187).

**Règle 4, première sous-puce.** Après « elle ne compte ni juste ni fausse », ajouter :
> (déjà servie : dans une manche que le joueur a ouverte ; une manche pas encore ouverte se tire sans lui, règle 3)

**Règle 4, quatrième sous-puce.** Elle contredit l'écart b, où la carte « qui et pourquoi » se retire parmi ceux qui restent. Elle devient :
> la carte « qui et pourquoi » n'est pas remplacée si c'était la sienne, dans une manche déjà ouverte ;

Ces trois ajouts changent la lettre de règles validées par D-052, pas le fond. « Décisions touchées » doit donc dire « règles 4 et 6, lettre précisée », et non « lues ».

**Autre constat, point 3 a.** « Le sommeil d'un cercle se fige déjà ainsi (règle 5) » est inexact. La règle 5 dit « À chaque 18h ». C'est le code qui fige à la première lecture (`deviner.ts`, d'après Game design). Correction : « Le sommeil d'un cercle, jugé à 18h par la règle 5, se fige déjà ainsi dans le code. »

---

## 3. Les textes du point 2

### 3.1 Contradictions avec les règles 3, 4, 5, 8, 15

- **Règle 8, contradiction de lettre (A5).** « Qui est proposé : tous les autres membres […] Deux exceptions : le proche servi dans un autre de mes cercles (R8) ». Après son départ d'« Amis », Hugo n'est servi nulle part. À la lettre, son visage serait donc proposé dans « Famille ». La nouvelle règle 3 dit l'inverse. Corrections :
  - `regles.md`, règle 8 : « le proche qui a sa place du jour dans un autre de mes cercles, même si lui ou moi l'avons quitté dans la journée (R8 ; règle 3) ».
  - `produit.md`, règle 8 (l. 56) : « sauf le proche qui a sa place ce jour-là dans un autre de tes cercles, même quitté dans la journée (règle 3, R8) ».
  - `produit.md`, écran Deviner (l. 103) et l. 375 : même retouche.
  - `regles.md`, section 8, une ligne : « **D-011** : la première et la troisième exception valent pour toute la journée, même après un départ (règle 3 ; décidé par délégation, D-187). »
- **Règle 4** : compatible avec les deux retouches de la partie 2.
- **Règle 5** : pas de contradiction. Un départ qui fait tomber un cercle à deux ne coupe pas la manche du jour, car le sommeil se juge à 18h. Le réveil entre 18h00 et 18h11, que Back-end et Game design disent couvert, n'est ni dans la règle ni dans D-187. À ajouter d'une ligne au point 4.
- **Règle 15 et J10** : pas de contradiction. La règle 15 ne dit rien de la manche du jour d'un joueur déjà inscrit. Zoé (J10) n'a aucune place : elle joue.
- **Règle 3, puce existante** (« une manche vidée ainsi est sautée ») : « ainsi » renvoie à R8. La puce sur l'entrée doit y renvoyer (fait dans la version B).

### 3.2 Trois défauts des textes eux-mêmes

- **« Place » n'est pas défini, et le mot a trois sens.** Les puces disent « sa place », « leur place » sans définition. La règle 8 parle des « places 1 et 2 » des cartes. Le point 4 de D-187 appelle « place du joueur » sa ligne de membre.
- **Puce « si c'est toi qui pars » : « servis » seul.** Back-end (« il ne la voit nulle part ailleurs ») et le premier rapport de Game design (« ni la réponse de Marie, ni son visage ») disent les deux. La puce suivante dit « ni servi ni proposé ».
- **Texte de `produit.md` : « une manche que tu n'as pas encore ouverte se tire sans lui ».** Lue seule, la phrase vaut pour toute manche, y compris celle d'un cercle qu'il n'a pas quitté et où il reste servi. C'est faux.

Les deux textes n'ont pas non plus de marque de statut. L'usage des deux fichiers est de marquer ce qui est délégué (« décidé par délégation, D-131 point 1, renversable » ; « arbitrage de l'équipe, D-065 »).

### 3.3 La version en « mes » pour `regles.md`

**Version A : adaptation stricte, pronoms seulement.**

> - **Ma journée ne se refait pas.** Elle se fixe la première fois que j'ouvre le jeu à partir de 18h : pour chacun de mes proches, le cercle où sa réponse peut m'être servie et son visage proposé (puces ci-dessus ; règle 8). Jusqu'au 18h suivant :
>   - aucun proche ne passe d'un de mes cercles à un autre, et rien n'apparaît dans une manche que j'ai ouverte ;
>   - un départ ne fait qu'enlever : la carte et le visage de qui part, dans le cercle qu'il quitte (règle 4) ; si je n'ai pas encore ouvert la manche de ce cercle, ses cartes se tirent sans lui, parmi ceux qui y ont leur place ;
>   - si c'est moi qui pars, les proches que ma journée plaçait dans le cercle quitté ne me sont servis nulle part ailleurs ;
>   - si j'entre dans un nouveau cercle, un proche qui a déjà sa place dans ma journée n'y est ni servi ni proposé.

**Version B (recommandée) : A, plus quatre retouches.** Elles sont tirées des rapports, à confirmer d'un mot par Game design : « place du jour » définie, « ni servis ni proposés », le renvoi à la manche sautée, la marque de statut.

> - **Ma journée ne se refait pas** (décidé par délégation, D-187, renversable ; étend à la journée la première et la troisième exception à D-011). Elle se fixe la première fois que j'ouvre le jeu à partir de 18h : pour chacun de mes proches, le cercle où sa réponse peut m'être servie et son visage proposé (puces ci-dessus ; règle 8). C'est sa place du jour. Jusqu'au 18h suivant :
>   - aucun proche ne passe d'un de mes cercles à un autre, et rien n'apparaît dans une manche que j'ai ouverte ;
>   - un départ ne fait qu'enlever : la carte et le visage de qui part, dans le cercle qu'il quitte (règle 4) ; si je n'ai pas encore ouvert la manche de ce cercle, ses cartes se tirent sans lui, parmi ceux qui y ont leur place du jour ;
>   - si c'est moi qui pars, les proches que ma journée plaçait dans le cercle quitté ne me sont ni servis ni proposés ailleurs ;
>   - si j'entre dans un nouveau cercle, un proche qui a déjà sa place du jour n'y est ni servi ni proposé ; une manche vidée ainsi est sautée, comme plus haut.

**Pour `produit.md`, règle 3** (déjà en « tu », comme le reste de la règle) :

> Ta journée ne se refait pas : elle se fixe la première fois que tu ouvres le jeu à partir de 18h. Jusqu'au 18h suivant, aucun proche ne passe d'un de tes cercles à un autre, et rien n'apparaît dans une manche que tu as ouverte. Un départ ne fait qu'enlever la carte et le visage de qui part, dans le cercle qu'il quitte ; si tu n'as pas encore ouvert la manche de ce cercle, elle se tire sans lui. Le jour où tu entres dans un nouveau cercle, un proche qui a déjà sa place dans ta journée n'y est ni servi ni proposé (décidé par délégation, D-187, renversable ; règle 4 ; détail : `docs/etape-6/regles.md`, règle 3).

J'y ajoute la phrase sur l'entrée. `produit.md` l'emporte sur les autres documents, et le seul effet visible de D-187 ne peut pas vivre seulement dans `regles.md`.

**Réserve mineure (m1).** « J'ouvre le jeu » simplifie. Back-end fige « à la première lecture d'Aujourd'hui » ou « à l'ouverture d'une manche ». Un joueur qui ouvre le jeu par un lien d'invitation ne fige rien (Game design : « Si le joueur entre avant sa première lecture, sa journée se fixe avec ses trois cercles »). C'est une interprétation raisonnable pour `produit.md`. Pour `regles.md`, Game design et Back-end diront si « la première fois que le jeu me montre Aujourd'hui » est plus juste.

---

## 4. Les décisions touchées

**Exactes** : règle 3 précisée ; règle 8, b en est la lettre ; D-065 point 1, D-052, D-067, D-174 tenus ; D-078 fermé en partie (fidèle à Back-end) ; D-126 point 5 e ne joue pas.

**À corriger ou à ajouter** :

- **D-011 (A3).** Livrable : « touché comme dans sa troisième exception (D-065 point 1), jugée ici pour la journée ». Game design dit « comme R8 la touchait déjà », donc la première exception. Les deux sont en jeu. Et il y a un cas neuf : un proche qui n'est plus dans deux de mes cercles reste non proposé dans l'autre jusqu'à 18h. Correction :
  > **D-011** (« tous les autres membres sont proposés ») : sa première exception (R8, D-030) et sa troisième (D-065 point 1, ratifiée par D-069) sont étendues à toute la journée. Un proche qui n'est plus dans deux de mes cercles, parce que lui ou moi en avons quitté un, reste non proposé dans l'autre jusqu'au 18h suivant ; de même le jour d'une entrée. Fidèle au but de D-011 : ne jamais montrer qui n'a pas répondu.
- **Règles 4 et 6** : « lettre précisée » (partie 2), pas « lues ».
- **Règle 8** : aussi retouchée dans « Qui est proposé » (A5).
- **`docs/produit.md`, validé par D-010** : règle 3 complétée ; règle 8, écran Deviner et l. 375 retouchés. Non cités.
- **D-039** : tenu, à citer. C'est la décision du porteur la plus proche du coût de l'entrée.
- **`projet.md` §3** (« n'est proposée qu'une fois par jour ») : tenu, à citer. C'est le fond que la règle applique.
- **D-042 point 2** (usage 1) : appliqué, cité au point 5 mais pas dans la liste.
- **D-120** : une restauration peut ramener des places plus anciennes (Juridique et Back-end). Omis.
- **CONTRAT.md partie 3** : contradiction interne. Le point 4 la dit « tenue », la liste la dit « à réécrire ». Correction : « CONTRAT.md partie 3 : tenue (« rien ne se calcule à 18h pile »), à compléter (la place du jour) ».

**Une règle de mise en ligne oubliée, point 6 (m2).** « Jamais de 17h30 à 18h30 ; la mise en ligne, avec l'« allez-y » du porteur » ne vaut que tant que D-075 tient. La correction part après la relecture d'Apple, donc peut-être après la sortie. D-185 point 7 le dit, D-187 non. Ajouter :
> Si l'App Store est sorti d'ici là, D-075 cesse, D-054 et D-043 reviennent : le feu vert la veille, jamais de 15h à 19h ni le dimanche.

**Aucune décision modifiée sans le dire sur le fond.** Ce qui manque relève de la lettre et des renvois.

---

## 5. La ligne pour le porteur : trois défauts

1. **Elle tait l'entrée et son coût (A2).** Le titre de D-187 dit « un départ ou une entrée ». Le point 7 nomme ce coût « le seul effet qu'un joueur peut voir ».
2. **« La note est effacée dans la nuit qui suit 18h » est ambigu.** La note s'écrit à partir de 18h. On lit donc « la nuit même ». Juridique : elle vaut jusqu'au 18h suivant, puis part au ménage vers 4h, soit environ 34 heures.
3. **Il manque « Vous pouvez revenir sur ce choix. »**, présent dans les lignes de D-185 et D-186 (D-102 point 1).

« Chacun garde ce qu'il avait à deviner, moins les réponses de celui qui part » reste exact : la carte perdue est bien celle du partant.

Version proposée, mots à relire par UX :

> « Quand un proche quitte un cercle dans la journée, la partie du jour des autres ne se refait plus. Chacun garde ce qu'il avait à deviner, moins les réponses de celui qui part. Avant, une réponse déjà vue pouvait revenir dans un autre cercle. De même, le jour où vous entrez dans un nouveau cercle, un proche déjà présent dans un autre de vos cercles n'y est pas à deviner ; si c'est le cas de tous, ce cercle n'a rien à deviner ce jour-là, et tout reprend le lendemain. Pour cela, le jeu note chaque jour dans quel cercle chacun de vos proches vous est proposé, sans aucune réponse ; la note sert jusqu'au 18h suivant, puis elle est effacée dans la nuit. Vous pouvez revenir sur ce choix. »

---

## Autres constats, mineurs

- **m3. Point 6, jour de la mise en ligne.** « Un départ peut encore déplacer un visage ». Le test montre que le garde-fou des cartes ne joue plus une fois la carte supprimée. Ce jour-là, une carte pourrait donc revenir aussi. À confirmer par Back-end. Proposé : « peut encore déplacer une carte ou un visage (à confirmer par Back-end) ».
- **m4. Statut de l'avis de Juridique, point 5.** « Pas une donnée de l'art. 9 » est écrit comme un fait. Ajouter « selon Juridique, qui n'est pas avocat », comme le fait `regles.md`, section 5.
- **m5. La phrase de l'en-tête d'« Emporter mes données »** est un texte lu par le joueur. Ajouter « mots à relire par UX ».
- **m6. Vocabulaire.** « Un joueur qui a lu avant » (point 6) et « les joueurs qui ont déjà lu » (liste) sont du jargon de Back-end. Écrire « qui a déjà ouvert le jeu ce jour-là ».
- **m7. Appui sur la règle 6.** Le premier rapport de Game design fondait la délégation sur « la lettre de la règle 6 ». Avec l'écart a, cet appui ne vaut plus qu'adouci. Le point 7 corrigé (A1) le dit.
- **m8. En-tête et pied de D-187.** Après cette relecture : « Décidé par délégation (D-102 point 1) », sans « sous réserve », et la mention de ce rapport au pied.

**Lignes rouges (§9)** : aucune touchée. La place du jour est lue par le seul joueur, rien ne sort du cercle, aucun chiffre, aucun désaccord mis en scène.

**Hors sources.** Une seule affirmation est sans appui : « C'est rare » (A4). Le reste suit les cinq rapports.

**Constat hors D-187**, signalé par Game design et exact : l'en-tête et la section 8 de `regles.md` disent encore D-065, D-066 et D-067 « non validés par le porteur ». Game design cite D-069 comme les ayant ratifiés le 26 novembre. Je n'ai lu que le titre de D-069 (« onze choix de l'équipe ratifiés »), pas son détail. À corriger par une ligne « État », le jour où la règle 3 est inscrite.

## Décisions antérieures touchées par cette relecture

Aucune n'est modifiée par moi. Je demande que D-187 dise :
- l'extension de D-011 ;
- la lettre précisée des règles 4, 6 et 8 (D-052) ;
- les retouches de `produit.md` (D-010) ;
- D-039 et `projet.md` §3 tenus ;
- le retour de D-054 et D-043 après la sortie.

## Limites

- **Lecture partielle des sources.** J'ai lu en entier `regles.md` et les cinq rapports. Dans `decisions.md` (environ 4 480 lignes), seulement les entrées citées en tête, plus des recherches ciblées. Dans `produit.md`, les règles 3 à 8 et l'écran Deviner. Dans `projet.md`, les §3 et §9. Je n'ai pas ouvert `vision.md`, `onboarding.md`, CONTRAT.md ni le code. Une décision que je n'ai pas lue peut toucher le sujet.
- **Le point 7 est un jugement.** Le critère à quatre termes, lu à la lettre et contre le code, donnerait « ce qu'on devine change », donc le porteur. Je le lis contre les règles validées, comme Game design, parce que l'effet visible (une manche sautée, avec son message) est déjà dans la règle 3. Le Vérificateur peut trancher autrement : le QCM est prêt.
- **La version B, les retouches des règles 4, 6 et 8 et la ligne au porteur sont des propositions de lettre.** Game design confirme les premières, UX la dernière. Je n'ai proposé aucune mécanique : chaque ajout vient d'un des cinq rapports.
- **Rien n'est testé.** Le défaut de l'entrée en journée et m3 sont des déductions.
- **Avec de vraies personnes**, à suivre en bêta : les signalements d'un nouveau cercle « vide » le jour de l'entrée, surtout dans les sous-cercles d'un cercle existant. C'est ce qui dira si « rare » est vrai.
- **Interdits respectés.** Rien modifié. Rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni les rapports `tension-t-*`.
