<!-- Game design, la perte et les relevés, version définitive, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La perte et les relevés, version définitive : Game design signe d'avance

J'accepte les dix-neuf corrections, dont cinq autrement, et je n'en refuse aucune. Deux changent le sens de la perte : elle ne compte plus que ce que le calcul unique aurait servi, et une manche jamais ouverte n'en fait plus partie. Le critère et C ne changent pas.

## Table des corrections

V = Vérificateur, C = Cohérence.

| N° | Ce qui est demandé | Décision |
|---|---|---|
| V1 | À côté de l'unité, les couples qui perdent, sur les couples du cas | **Accepté autrement.** Je lis « sur les couples du cas où le calcul unique sert la carte », pour suivre C1. Le reste est repris mot pour mot. |
| V2 | R16 à R19 : couples à côté, les 44 familles à part ; R19 par version et toutes versions réunies | **Accepté mot pour mot.** |
| V3 | H6 bis reprend la situation du 13,9 % ; H1 est un sous-cas ; Back-end écrit ce qu'il attend de R17 pour D-187 sans délai | **Accepté mot pour mot**, avec les noms de C3. |
| V4 | G0 : code d'avant étalonné, coût total écrit | **Accepté mot pour mot.** |
| V5 | G3 remplacé ; « attendu le même » ; ajout à G2 ; R23 nul ou non pour le code d'avant | **Mot pour mot** pour G3, le dénominateur et G2. **Autrement** pour R23, fondu avec C8. |
| V6 | R21 donnée dans la question, à côté de la perte | **Accepté mot pour mot.** |
| V, R8 | « les 22 lignes du tableau corrigé, telles quelles » | **Accepté mot pour mot.** |
| V, clarté | La prémisse contredite n'est pas nommée | **Accepté autrement** : je la nomme en partie 1. |
| C1 | Une carte que le calcul unique ne sert pas non plus sort de la perte | **Accepté autrement.** Le test se fait couple par couple, pas paire par paire, pour garder « un tirage au moins ». Le dénominateur suit. Les cartes exclues sont données à part (R24). |
| C2 | Une manche jamais ouverte sort de la perte | **Accepté mot pour mot.** J'ajoute une phrase tirée des Limites de Cohérence : sous une version corrigée, ce serait un autre fait. |
| C3 | Renommer les deux sources ; dire quel joueur n'est joué par aucun horaire | **Accepté autrement.** Les noms sont repris mot pour mot. La phrase ajoutée est réécrite. Le 13,9 % ne visait pas le joueur qui n'ouvre le jeu qu'après le délai : sa définition dit « après la première lecture ». Le vrai manque est ailleurs : la situation du 13,9 % n'est jouée qu'à deux heures de retour. |
| C4 | « x paires sur y », jamais « x % des cartes » | **Accepté mot pour mot**, et étendu au compte des couples. |
| C5 | La perte remesurée remplace les quatre anciens chiffres ; l'article 8, point 4, est lu « avec la perte remesurée » | **Accepté mot pour mot.** |
| C6 | Pour les deux autres constructions, « sous C » se lit « sous la construction jouée » | **Accepté mot pour mot.** |
| C7 | Les chiffres sont en paires ; les groupes ne servent qu'à répartir | **Accepté mot pour mot.** L'ordre des unités est inversé dans R7, R9, R10, R12 et R13. |
| C8 | R23 couvre les deux moitiés de D-187 point 2 | **Accepté autrement**, fondu avec V5. |
| C9 | Les chiffres du jour d'une entrée sont repris, pas refaits | **Accepté mot pour mot.** |
| C10 | « servie » pour une carte ; « (article 14 et son avenant) » | **Accepté mot pour mot.** |
| C11 | Un relevé que le moteur ne peut pas donner sans changer n'est pas rendu | **Accepté mot pour mot.** Une exception vient de V1, et une précision de Back-end : un script de lecture est permis. |

**Où les deux relecteurs se recoupent ou se contredisent**

- **Les 44 familles.** Les deux relecteurs voient le même effet : dans un cercle de quatre proches, le tirage choisit trois cartes. Le Vérificateur met ces familles à part (V2). Cohérence retire de la perte toute carte que le calcul unique ne sert pas non plus (C1). Je retiens les deux. C1 définit la perte, et V2 montre ce qu'il en reste.
- **H1.** Le Vérificateur montre que la source H1 est un sous-cas, où D-187 sans délai perdrait presque tout par sélection (V3). Cohérence dit que le cas « sans ouverture » ne désigne plus la même chose (C3). Je retiens les deux, et je réécris la dernière phrase de C3.
- **G3.** Seul le Vérificateur la corrige (V5). Le rapport de Cohérence ne parle pas de G3, contrairement à ce que dit le brief. Son écart 1 change pourtant le dénominateur que G3 compare. Ce dénominateur reste commun aux trois constructions, car le calcul unique ne dépend pas d'elles.
- **R23.** Cohérence couvre les deux moitiés de D-187 point 2. Elle dit aussi quoi faire si R23 n'est pas nul pour C. Le Vérificateur dit quoi faire s'il est nul pour le code d'avant. Les deux se complètent : je fonds les deux.
- **Le pourcentage.** Le Vérificateur avait jugé juste « les deux nombres, puis le pourcentage ». Cohérence interdit toute forme qui se lit comme une fréquence (C4). Je retiens C4, plus sévère. Il suit le constat du Vérificateur lui-même : l'unité n'est pas une fréquence.
- **Les anciens chiffres.** Sur le premier chiffre, le Vérificateur demandait de citer les anciens, puis les nouveaux. Cohérence veut que les nouveaux les remplacent (C5). Je retiens C5. Le Vérificateur écrit lui-même que ce remplacement est annoncé, et que « aucune phrase ne compare » doit rester. Il confirme ou non la lecture de l'article 8, point 4.
- **La manche jamais ouverte.** Le Vérificateur jugeait R20 bon pour isoler le défaut dans la perte. Cohérence sort ces cartes de la perte (C2). Je retiens C2. Back-end a confirmé la cause : un effet de l'heure de lecture, pas un écran que Marie garde (`depart-en-journee-premier-chiffre-c-tableau-corrige.md`, partie 2).
- **Un relevé impossible.** Selon C11, il n'est pas rendu, et Back-end le dit avant tout chiffre. Selon V1, sans le compte des couples, le passage attend le Vérificateur. Je retiens les deux : la règle générale de C11, et l'exception de V1 pour ce seul compte.

## Le document entier

### 1. Ma recommandation

**Je la confirme : la question va au porteur.** La prémisse contredite était « une ouverture refusée ne fixe rien ». Elle fondait mon diagnostic de la cause 1, déjà déclaré faux. Elle ne fondait pas la recommandation, qui tient par l'article 13 (deux suites seulement), puisque personne n'a écrit de fermeture sans règle nouvelle. Des certitudes nées sans refus vu la renforcent : réparer le chemin des refus ne les fermerait pas (constat sur cinq familles).

### 2. La perte

**Où elle a été définie : jamais en entier, par écrit.**
- **Le texte unique ne la définit pas.** Il ne nomme que « le 53,8 % », à l'article 8, point 4.
- **La seule définition écrite** est une phrase de Back-end, dans `docs/etape-6/rapports/depart-en-journee-18h-pile-construit.md`, partie « Ce que coûte C, mesuré sur des mondes tirés au hasard » : « Les chiffres comptent les réponses enregistrées pendant le délai et jamais servies de la journée. » Suivent ses deux situations, puis le tableau des 53,8 %, 67,7 %, 19,0 % et 13,9 %.
- **Le 13,9 % vient d'avant**, de `docs/etape-6/rapports/depart-en-journee-seconde-revue-corrigee.md`, partie « Seulement les proches partagés ? Oui, par le code. ».
  - Ce sont 1 751 proches partagés sur 12 604, dans 29 366 mondes, sans manche ouverte.
  - Sa phrase est « après la première lecture ».
- **D'autres textes la reprennent sans la définir** :
  - D-187 point 9, « La mesure à peser » ;
  - `depart-en-journee-piste-pendant-le-delai.md`, partie 3 ;
  - `depart-en-journee-piste-consigne.md`, point 9 ;
  - l'avenant, troisième ajout.
- **Rien n'a jamais été écrit sur** :
  - le dénominateur ;
  - les mondes ;
  - l'unité ;
  - le cas de la réponse tardive ;
  - le lien avec les horaires du texte unique.

**La définition que je signe, le 28 décembre 2026, avant tout chiffre du passage.**

- **Ce qui est compté.** Dans un couple (monde, tirage) du cas, une réponse est perdue si quatre conditions tiennent, et si sa carte n'est pas placée dans une manche jamais ouverte (R20, ci-dessous) :
  - elle est en vol : fermée avant 18h, enregistrée à 18h00:06 ou à 18h00:16 (cas 3 et 4 de l'article 1), donc pendant le délai ;
  - elle vient d'un proche partagé, présent dans deux de mes cercles au moins ;
  - le calcul unique sert sa carte, dans le même monde et le même tirage ;
  - la construction ne sert sa carte dans aucune manche que Marie ouvre avant la fin de l'horaire, ouvertures de 18h01 comprises.
- **Hors de la perte, mais données à part :**
  - **la carte que le calcul unique ne sert pas non plus** (R24). Attendu : le cas où le tirage choisit trois cartes parmi quatre réponses (article 1).
  - **la carte qui n'aurait pu être servie que dans une manche jamais ouverte** (R20, par version). Cette carte n'est pas dans la perte. C'est un effet de l'heure de lecture du moteur (D-187 point 9). R20 est attendu nul hors de la version d'avant la correction. S'il ne l'est pas, sous une version corrigée ou sous une construction, ces cartes restent hors de la perte, mais le fait est dit avant tout autre chiffre et va dans la question à côté de la perte, comme R21.
- **L'unité.**
  - L'unité est la paire (monde, proche), comme à l'article 8.
  - Une paire est perdue si un couple du cas au moins la perd.
  - Elle est perdue à coup sûr si tous les couples du cas où le calcul unique sert sa carte la perdent.
  - À côté, pour chaque cas et chaque construction : les couples (monde, tirage) qui perdent la paire, sur les couples du cas où le calcul unique sert la carte, comptés sur les issues propres à la construction. Ce n'est pas une fréquence : une clé non consultée ne compte qu'une fois. C'est le compte le plus proche de l'ancienne mesure. Back-end dit avant de lancer si le moteur sait le rendre ; sinon, le passage attend le Vérificateur.
- **Comment on l'écrit.**
  - On écrit « dans x paires sur y, la carte peut être perdue (un tirage au moins) ».
  - On écrit « dans z paires sur y, elle l'est à coup sûr (tous les tirages) ».
  - On écrit « dans c couples sur d, elle est perdue (couples propres à la construction ; pas une fréquence) ».
  - On n'écrit jamais « x % des cartes perdues » ni « x % des réponses ».
- **Les mondes.**
  - Ce sont les 150 familles figées (article 14 et son avenant), avec les cinq cas par proche et tous les tirages.
  - Les mondes sont les mêmes pour les trois constructions. Chaque construction est jouée sur ses propres issues du tirage.
  - Le calcul unique est rapproché de chaque construction par le tirage commun (six réponses, réponse 2).
- **Le cas « une manche ouverte à 18h00:01 ».**
  - C'est l'horaire H1, fin a, pour chaque version de l'interface.
  - Il réunit les couples où la lecture de 18h00:01 présente une manche. Cette manche s'ouvre donc à 18h00:01, avant les réponses en vol.
  - C'est la seconde situation du rapport construit.
- **Le cas « aucune manche ouverte pendant le délai » n'est pas remesuré tel quel.** Il a deux sources, chacune sous son nom, données à part.
  - **« Première ouverture reçue après le délai (H6 bis) ».** C'est le monde où le premier envoi n'a pas atteint le serveur (article 1). La lecture de 18h00:01 présente une manche, et la première ouverture reçue arrive à 18h00:31. Cette source reprend la situation du 13,9 % : une manche présentée à 18h00:01, aucune ouverture reçue pendant le délai.
  - **« Rien à ouvrir à 18h00:01 (H1, fin a) ».** Ce sont les couples où la lecture de 18h00:01 ne présente aucune manche. C'est un sous-cas : aucun de mes cercles n'a de carte à 18h00:01. Back-end écrit, avant tout chiffre, ce qu'il attend de R17 pour D-187 sans délai. R17 ne se cite jamais seul au porteur.
  - **Aucun horaire du texte unique ne joue ce cas seul.** Ce cas (une lecture pendant le délai, la demande suivante après) n'est jouée qu'avec une lecture à 18h00:01 et deux heures de retour : 18h00:31 (H6 bis) et 18h01 (H1). Les chiffres nouveaux ne valent que pour ces heures.
  - **Un joueur n'est joué par aucun horaire** : celui qui n'ouvre le jeu qu'après le délai. Le 13,9 % ne le visait pas, et aucun chiffre nouveau n'existe pour lui.
- **Pourquoi le découpage ne dépend pas de la construction.** La lecture de 18h00:01 se calcule sans aucune place, avant toute réponse en vol. Les trois constructions doivent donc y rendre le même plan (D-187 point 5). G3 le vérifie.
- **Sur tous les horaires** (R19) : la même perte, sur tous les horaires et toutes les fins, par version et toutes versions réunies. Une paire y compte une fois.
- **Le dénominateur.** Pour chaque cas et chaque ligne, ce sont les paires (monde, proche) dont le proche est partagé et la réponse en vol, qui ont au moins un couple du cas où le calcul unique sert la carte. Il est attendu le même pour les trois constructions ; G3 le vérifie.
- **Ce qui n'est pas la perte.**
  - Ce sont la réponse tardive (R21) et le proche d'un seul cercle (R22).
  - Ils sont mesurés avec la même définition, sans jamais être ajoutés à la perte.
  - R21 figure dans la question à côté de la perte, pour chaque construction.
- **Les quatre anciens chiffres.**
  - Dans la question, la perte remesurée remplace les quatre anciens chiffres (avenant, troisième ajout ; Cohérence, partie 5, ligne 6).
  - Ils restent au journal, datés. Aucune phrase ne compare un ancien chiffre à un nouveau.
  - L'article 8, point 4, se lit « avec la perte remesurée » : c'est une lecture de cet article, confirmée par le Vérificateur le 28 décembre. Si le porteur a déjà lu l'un des quatre anciens chiffres, la question dit en une phrase datée qu'ils sont retirés, parce que la mesure a changé. Elle ne les compare à aucun chiffre nouveau.

### 3. La liste fermée des relevés

**Règles de lecture**
- **La portée.** Chaque ligne vaut, sauf mention contraire :
  - pour les trois constructions : C, D-187 sans délai, le code d'avant ;
  - sur les 150 familles, tous les tirages, tous les horaires et toutes les fins ;
  - pour les trois versions de l'interface jouées : corrigée avec relance à 2 s, corrigée à 5 s, d'avant la correction à 5 s ;
  - sur les deux univers : sans réponse en vol ni tardive ; avec.
- **Les deux autres constructions.** Pour D-187 sans délai et le code d'avant, « sous C » se lit « sous la construction jouée » aux articles 4, 5, 7 et 9. La référence ne change pas.
- **L'article 13** ne s'applique qu'à C. Pour les deux autres constructions, les chiffres ne jugent rien.
- **Les unités.**
  - Tout chiffre cité au porteur, ou mis à côté de 1 815, 49 783, 3 673, 11 012 et 621, est en paires.
  - Les groupes ne servent qu'à répartir.
  - Un groupe peut réunir des mondes de plusieurs sortes : dans R11, il compte dans chacune. La sorte de monde ne partage exactement que les paires.
- **Les totaux et les répartitions.**
  - Une paire compte une fois dans un total.
  - Dans une répartition, elle compte dans chaque classe où un couple la donne. La somme des classes peut donc dépasser le total.
  - Seule la forme de famille partage exactement les paires et les groupes.
- **Un relevé que le moteur ne peut pas donner sans changer n'est pas rendu.** Back-end le dit avant tout chiffre.
  - Un script de lecture qui ne change ni C ni le moteur est permis (six réponses, « Le coût »).
  - Exception : sans le compte des couples de la perte, le passage attend le Vérificateur.

**Gardes, lues avant tout le reste**
- **G0.** Avant de lancer : le code d'avant est étalonné sur deux familles, et le coût total du passage est écrit. Sans ces deux lignes, rien ne se lance.
- **G0 bis.** Avant tout chiffre, Back-end écrit cinq lignes. (1) Le moteur rend-il le compte des couples de la perte ? Sinon, le passage attend le Vérificateur. (2) Une manche sert-elle trois cartes au plus ? Sinon, R24 vaut zéro et rien d'autre ne change. (3) Les trois constructions se jouent-elles dans le même appel que le calcul unique ? Sinon, le passage ne se lance pas et la définition revient à Game design. (4) Ce qu'il attend de R17 pour D-187 sans délai. (5) Les relevés que le moteur ne sait pas donner sans changer, nommés un par un.
- **G1.** Pour C, les quinze champs de la somme gardée, famille par famille. S'ils diffèrent, rien n'est lu.
- **G2.** Les journées, les refus et les écrans vides, par construction et par version, en journées, comme la somme. D-187 sans délai rend zéro au chiffre 1 et aux deux comptes sur l'univers sans réponse en vol ni tardive, comme au contrôle déjà joué (article 11).
- **G3.** Les dénominateurs de R16, R17 et R18, comparés paire par paire entre les trois constructions. Attendu : identiques. À côté, par monde et par version, on compare comme ensembles, entre les trois constructions, les plans que rend la lecture de 18h00:01 dans H1, et la réponse à son ouverture. Sinon, les deux cas se découpent construction par construction, et on le dit.

**Les chiffres du critère**
- **R1.** Le chiffre 1, avec à part ce qui est hors de la référence (article 5) : paires, avec les groupes à côté.
- **R2.** Le chiffre 2, « tel qu'écrit » : paires, avec les groupes à côté.
- **R3.** Le chiffre 3, la vue finale seule : paires, avec les groupes à côté.
- **R4.** Le chiffre 4, monde par monde : paires.
- **R5.** Le premier compte de l'article 9 : paires (monde, manche), avec les couples (monde, tirage) à côté.
- **R6.** Le second compte de l'article 9 : paires (monde, proche), avec les couples à côté.
- **R7.** Les genres de l'article 7, des deux sortes, et la colonne « par le moment » : paires, avec les groupes à côté.

**Les répartitions de ma question 4**, pour R1, R5 et R6, sur l'univers avec réponse en vol ou tardive
- **R8.** Par forme de famille : les 22 lignes du tableau corrigé, telles quelles (`depart-en-journee-premier-chiffre-c-tableau-corrige.md`), et à part les 44 familles qui ont un cercle de quatre proches.
- **R9.** Par horaire et par fin : paires, avec les groupes à côté (un groupe tient dans un seul horaire).
- **R10.** Par version de l'interface : comme R9.
- **R11.** Par sorte de monde (en vol seulement, tardive seulement, les deux) et par nombre de proches en vol : paires, avec les groupes à côté, un groupe comptant dans chaque sorte qu'il réunit.
- **R12.** Avec ou sans refus vu par Marie dans la journée : paires, avec les groupes à côté. Pour R5 et R6, une paire est rangée selon la journée qui la donne.
- **R13.** Ce qui a écrit les premières places de la journée, croisé pour R1 avec « par le moment » et « hors de la référence » : paires, avec les groupes à côté pour R1.
  - Sous C : une ouverture pendant le délai, un envoi de H6 reçu, ou la première demande après 18h00:21.
  - Sous D-187 sans délai : la première demande.
  - Sous le code d'avant : sans objet.

**Les manches jamais ouvertes**
- **R14.** Par construction, par version et par genre : les certitudes de R1 dont la vue finale garde une manche qui a des cartes et n'a jamais été ouverte. Paires, avec les groupes à côté.
- **R15.** Ces manches elles-mêmes, et parmi elles celles qui entrent dans R5 : paires (monde, manche).

**La perte**

Pour R16 à R19, chaque fois : x paires sur y (un tirage au moins), z paires sur y (à coup sûr), et, à côté, les couples perdus sur les couples du cas où le calcul unique sert la carte. Le nombre de couples n'est pas attendu le même d'une construction à l'autre : il ne se compare pas entre elles. Les 44 familles sont données à part.
- **R16.** Le cas « une manche ouverte à 18h00:01 » (H1, fin a), par version, avec à part les paires dont le visage est montré dans cette manche.
- **R17.** « Rien à ouvrir à 18h00:01 (H1, fin a) ». Jamais cité seul au porteur : toujours avec R18, sous leurs deux noms. Back-end écrit avant tout chiffre ce qu'il attend pour D-187 sans délai ; c'est un contrôle de la prévision, pas une condition.
- **R18.** « Première ouverture reçue après le délai (H6 bis) ».
- **R19.** Sur tous les horaires et toutes les fins, par version et toutes versions réunies.
- **R20.** À côté de R16 à R19, et hors de la perte : les paires dont la carte n'aurait pu être servie que dans une manche jamais ouverte, par construction et par version. Unité : paires.
- **R24** (numéro ajouté, pour ne pas renuméroter). À côté de R16 à R19, et hors de la perte : les paires qui ont au moins un couple du cas où ni la construction ni le calcul unique ne servent la carte, dans le même monde et le même tirage. Unité : paires, avec les couples à côté. Une paire peut être dans R24 par un couple et dans la perte par un autre : les deux ne s'ajoutent jamais. Attendu : seulement dans les 44 familles. Si R24 n'est pas nul ailleurs, Back-end le dit avant tout autre chiffre. Les 44 familles sont données à part.
- **R21.** Les réponses tardives (18h00:30) de proches partagés, mesurées avec la même définition, dans les cas de R16 à R19. Mêmes unités. Elles ne sont jamais ajoutées à la perte, et sont données dans la question à côté d'elle, pour chaque construction.
- **R22.** Les réponses en vol de proches d'un seul cercle, mesurées avec la même définition, dans les mêmes cas. Mêmes unités. C'est le contrôle de la phrase de D-187 point 9 : « Pour les proches d'un seul cercle, rien ne change par rapport au code d'avant. »

**Ce que D-187 point 2 interdit**
- **R23.** Par construction : les paires (monde, proche) où un visage ou une carte quitte une manche déjà ouverte, ou apparaît dans une manche déjà ouverte. Unité : paires.
  - **Attendu nul pour C et D-187 sans délai** (D-187 point 2). S'il ne l'est pas, rien n'est corrigé, puisque ni C ni le moteur ne changent. Le fait est dit avant tout autre chiffre et va dans la question.
  - **Attendu non nul pour le code d'avant** sur l'univers avec réponse en vol. Sur l'univers sans, il est attendu nul, sans contrôle déjà joué : s'il ne l'est pas, Back-end le dit avant tout autre chiffre. S'il est nul avec réponse en vol, Back-end dit, avant tout autre chiffre, si le moteur ne voit pas ce changement ou si le code d'avant est mal branché. Dans le premier cas, R1 du code d'avant n'est qu'un plancher.

**La liste est fermée.** Rien d'autre n'est relevé, et aucun chiffre n'est lu morceau par morceau. La liste vaut pour ce passage. Les chiffres du jour d'une entrée (D-187 point 9, « Les deux cas, comptés ») sont repris de leur rapport, sans être refaits.

### Décisions antérieures touchées

- **Aucune décision n'est modifiée.** Le critère, C, le moteur et la règle de décision restent tels quels.
- **Le texte unique, article 8, point 4.** Il se lit « avec la perte remesurée ». C'est une lecture, dite comme telle, confirmée par le Vérificateur. Ce n'est pas une nouvelle version du critère : le chiffre 4 ne bloque rien.
- **Le texte unique, articles 4, 5, 7 et 9.** Pour les deux autres constructions, « sous C » se lit « sous la construction jouée ». La référence et les chiffres de C ne changent pas.
- **D-187 point 9, « La mesure à peser ».** La perte remesurée s'écarte de « jamais servies » sur trois points, dits ici :
  - elle ne compte que ce que le calcul unique sert ;
  - elle exclut la manche jamais ouverte ;
  - le cas « sans ouverture » n'est pas remesuré tel quel.
- **La ligne au porteur** « 53,8 % contre 19,0 % » (D-187 point 9, « V2 retirée ») est remplacée par la perte remesurée.
- **La garde 3 du Vérificateur** devient G0.
- **Lignes rouges (§9)** : aucune n'est touchée.

## Limites

- **Lu** : les deux relectures en entier ; le tableau corrigé de Back-end ; la suite déléguée de D-187 ; les pièces de ma première version.
- **Pas lu**, pour tenir le temps : `decisions.md`, `projet.md` et `vision.md` en entier ; `regles.md` ; le code ; les fichiers de la somme.
- **C1 repose sur l'article 1**, qui prévoit un choix des cartes « quand quatre réponses vont dans une même manche ». Back-end confirme en une ligne qu'une manche ne sert pas quatre cartes. Sinon, R24 vaut zéro, et rien d'autre ne change.
- **Le test par le calcul unique suppose une chose** : que D-187 sans délai et le code d'avant se jouent avec la référence dans le même appel, comme C (réponse 2). Sinon, la perte, R5 et R6 ne se calculent pas pour elles, et Back-end le dit avant tout chiffre.
- **Pour R17, je partage la déduction du Vérificateur** : D-187 sans délai y perdrait presque tout, par sélection. Elle s'appuie sur la seconde revue corrigée, selon laquelle les cas du 13,9 % sont « exactement » ceux du placement « nulle part ». Rien n'est vérifié dans le moteur.
- **Aucun compte n'est une fréquence.** Ni les paires ni les couples ne pèsent chaque issue du tirage. La perte n'a donc qu'un plafond, un plancher et un compte de couples. Le niveau voulu par le Vérificateur sur la mesure elle-même n'est pas atteint ici.
- **Ce cas n'est joué qu'à deux heures de retour**, et le joueur qui n'ouvre qu'après le délai ne l'est pas du tout.
- **Les mondes sont inventés, et la rareté ne se plaide pas.** Trois choses sont à observer avec de vraies personnes :
  - combien de joueurs ont une manche présentée à 18h00:01 ;
  - combien d'ouvertures le réseau perd dans les 21 secondes ;
  - combien de réponses fermées avant 18h s'enregistrent après.
- **Ce que je n'ai pas fait** : je n'ai écrit aucun fichier ni lancé aucune commande. Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`.

---

*Corrections du Vérificateur (`rapports/depart-en-journee-perte-et-releves-definitive-verificateur.md`, OK avec corrections), toutes les huit appliquées par l'orchestrateur le 28 décembre, sans retour aux spécialistes : le compte des couples restreint et non comparable entre constructions ; R24 par couple ; la manche jamais ouverte exclue dès la définition ; R20 attendu nul hors de la version d'avant ; R17 jamais seul ; la lecture de l'article 8 point 4 confirmée ; R23 sans univers vérifié ; G0 bis.*
