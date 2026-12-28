<!-- Le texte unique du critère, par Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes : le texte unique, Game design

**28 décembre 2026. Aucune autre version : après le premier chiffre, l'article 13 s'applique sans exception.**

Ce texte remplace, pour Back-end, la lettre figée, les points 1 à 8, la note sur les ouvertures et le refus, et les deux notes sur les articles. En cas d'écart avec l'un d'eux, ce texte l'emporte. Les articles 4, 5, 6 et 13 sont recopiés mot pour mot ; leurs précisions déjà inscrites suivent chacun, marquées comme telles.

## Les quatorze articles

### Article 1. Les mots

- **Un monde** : mes cercles, leurs membres, ce que fait chaque proche, et tout fait que Marie ne voit pas. Dans l'horaire H6, « le premier envoi a atteint le serveur, ou non » est un tel fait : ce sont deux mondes, joués tous les deux.
- **Un cercle compte trois membres au moins** (règle 1) : Marie et deux proches au moins. Aucun cercle du modèle n'a un seul proche.
- **Une famille** : 2 ou 3 cercles, 3 ou 4 proches, au moins un proche dans deux cercles.
- **Ce que fait un proche**, cinq cas :
  - pas de réponse ;
  - réponse enregistrée avant 18h ;
  - réponse en vol, enregistrée à 18h00:06 ;
  - réponse en vol, enregistrée à 18h00:16 ;
  - réponse tardive : fermée avant 18h, enregistrée à 18h00:30.
- **« Il a répondu »** vaut pour les quatre derniers cas. **« Il n'a pas répondu »** vaut pour le premier.
- **Un tirage** : un ordre des cercles pour chaque clé de tirage de la famille, que la clé soit consultée ou non. C et la référence lisent ainsi la même table. Une clé que personne ne consulte ne se compte qu'une fois.
  - Comptent : le placement des proches partagés, celui des visages, et le choix des cartes quand quatre réponses vont dans une même manche.
  - Ne comptent pas : la carte « qui et pourquoi » et l'ordre des cartes.
- **La référence** : le calcul unique du moteur, sans places, toutes les réponses fermées avant 18h tenues pour enregistrées. Elle repose sur la règle 3 validée, sur « ma journée ne se refait pas » (D-187 point 2, par délégation), et sur l'ordre dans lequel le moteur place les proches partagés, que la règle ne fixe pas.

### Article 2. Ce que Marie voit

Dans l'ordre :
- **Chaque ouverture** : ce qu'elle montre (nombre de cartes, visages), ou « rien à ouvrir », ou « refusée ».
- **Chaque lecture d'Aujourd'hui** : l'état de chaque cercle (à venir, en cours, fait, rien).
- **La vue finale** de chaque manche, lue à 18h01 : nombre de cartes et visages, ou manche sautée.

Précisions :
- Une manche ouverte garde ce qu'elle montrait à son ouverture.
- Une ouverture refusée est relevée à part de « rien à ouvrir », dans tous les cas.
- Le renvoi qui reçoit « déjà » ne se voit pas : l'écran est le même que pour « ouverte » (confirmé par Front-end).

### Article 3. Les ouvertures et les horaires

**Les ouvertures.**
- Le modèle n'envoie que ce que l'interface envoie : une ouverture à la fois, pour le cercle que désigne la lecture dont elle part.
- Toute lecture neuve envoie aussitôt l'ouverture de la manche présentée, si elle n'est pas déjà ouverte.
- Le serveur ne reçoit que le cercle. Il répond d'après les réponses enregistrées à cet instant : il ouvre, il refuse, ou la manche est déjà ouverte.
- Deux manches peuvent être ouvertes en même temps, sans validation entre les deux.
- Une validation est un geste de Marie. Sa réponse est un Aujourd'hui neuf, dont part l'ouverture suivante.

**Après un refus**, la même règle dans tous les horaires :
- L'interface relit aussitôt. Si la relecture présente une manche pas encore ouverte, son ouverture part à la même seconde.
- Exception : le même cercle, déjà refusé une fois sous la clé du jour, ne repart pas. Marie voit l'écran vide, puis ferme et rouvre l'application cinq secondes plus tard. C'est une arrivée ordinaire à cette heure.
- Dans H7, le premier refus porte la clé de la veille. Le même cercle peut donc repartir une fois.
- Un seul chemin d'interface est joué : l'application installée, la version corrigée et Chrome envoient alors les mêmes demandes.

**Les horaires sûrs**, chacun avec les deux fins :

| Horaire | Ce que fait Marie |
|---|---|
| H1 | Lecture et ouverture à 18h00:01. |
| H2 | H1, puis elle valide à 18h00:04. L'ouverture suivante part à 18h00:04. |
| H3 | H1, puis lecture à 18h00:10. Elle valide à 18h00:11. L'ouverture suivante part à 18h00:11, reçue au plus tard à 18h00:12. |
| H4 | Aucune demande avant 18h00:05. Lecture à 18h00:05, ouverture reçue à 18h00:07. |

**Les horaires douteux** :

| Horaire | Ce que fait Marie | Fins |
|---|---|---|
| H5 | Lecture à 18h00:01 sur un autre onglet : rien ne part. Retour à 18h00:07 : l'ouverture part pour le cercle de cette vieille lecture, puis la lecture neuve et son ouverture. | a |
| H5 bis | Le même, retour à 18h00:17. | a |
| H6 | L'ouverture de 18h00:01 reste sans réponse. Le renvoi arrive à 18h00:17. | a |
| H6 bis | Le même, renvoi à 18h00:31. Rien d'autre avant 18h01. | la sienne |
| H7 | « Continuer » à 18h00:01 : l'ouverture part pour le cercle K de la veille, puis la lecture neuve et son ouverture. K est chacun de mes cercles, tour à tour. | a et b |
| H7 bis | Le même à 18h00:07. | a et b |

**Les deux fins.**
- **Fin a.** Aucune demande entre 18h00:21 et 18h01. Les manches restantes sont validées et ouvertes à 18h01, à la suite.
- **Fin b.**
  - Lecture à 18h00:22. Si aucune manche n'est en cours, l'ouverture part à 18h00:22.
  - Si une manche est en cours, Marie la valide à 18h00:23, et l'ouverture suivante part à 18h00:23.
  - La réponse tardive s'enregistre à 18h00:30.
  - Lecture à 18h00:35.
  - Les manches restantes sont validées et ouvertes à 18h01.

Le cercle K et les gestes de Marie font partie de l'horaire.

### Article 4. La certitude

**Article 4. La certitude.**
- On regroupe les couples (monde, tirage) qui donnent à Marie exactement la même chose à voir sous C.
- Un groupe reste dans une même famille et un même horaire : Marie connaît ses cercles et sait quand elle a ouvert.
- Une certitude est ce qui vaut pour un proche dans tous les couples du groupe.
- Marie ne connaît pas le tirage : tous les tirages comptent, sous C comme sous la référence.
- Tout proche peut être en vol, et plusieurs à la fois.
- Marie ne sait pas si une réponse est en vol. Les certitudes se calculent toujours sur toutes les combinaisons.

### Article 5. La certitude nouvelle

**Article 5. La certitude nouvelle.** Soit V la vue finale du groupe.
- **V existe sous la référence.** La certitude est nouvelle si les couples (monde, tirage) qui donnent V sous la référence ne la portent pas tous.
- **V n'existe pas sous la référence.** Tout ce que le groupe rend sûr est nouveau, et compté à part.

*Précisions inscrites, mot pour mot :*
- *Premier cas :* « La certitude est nouvelle si les couples (monde, tirage) **de la même famille** qui donnent V sous la référence ne la portent pas tous. » L'horaire n'est pas borné de ce côté : la référence est un seul calcul.
- *Second cas :* « Tout ce que le groupe rend sûr est nouveau. Les "il n'a pas répondu" entrent dans le chiffre 1 et bloquent ; ils sont aussi donnés à part. »

### Article 6. Ce qui bloque

**Article 6. Ce qui bloque.** Toute certitude nouvelle « il n'a pas répondu », pour un proche partagé ou non, obtenue par élimination ou non. Les « il a répondu » sont comptés et classés, sans bloquer.

### Article 7. Les genres, fixés avant le chiffre

Un cas va dans le premier genre qui lui convient. Aucun reclassement après coup.

- **« Il n'a pas répondu »**, par position dans la vue finale :
  1. proposé nulle part alors qu'une de mes manches où il se trouve a des cartes ;
  2. toutes ses manches sont sautées ;
  3. son visage est dans une manche montrée ;
  4. autre. **Ce genre doit valoir zéro.** Sinon c'est un défaut du modèle, à dire avant tout chiffre.
- **« Il a répondu »** :
  1. cartes égales aux visages ;
  2. auteur désigné : dans une manche qui a moins de cartes que de visages, il est sûr qu'une carte est de lui ;
  3. autre.
- **Une colonne « par le moment »**, pour chaque certitude nouvelle des deux sortes :
  - oui, si les couples de la même famille et du même horaire qui donnent la même vue finale sous C ne la portent pas tous ;
  - non, sinon.

### Article 8. Les quatre chiffres

Tous au rapport. L'unité : les paires (monde, proche) où un tirage au moins donne le cas. Le nombre de groupes distincts est donné à côté.

1. **Le critère** (articles 4 à 6). **Bloquant.**
2. **Le critère « tel qu'écrit »** du second rapport de Back-end, pour mémoire. L'écran : les ouvertures et la vue finale, sans les lectures ni les refus. La référence : D-187 sans délai, les réponses en vol tenues pour enregistrées, sur son propre chemin d'ouvertures.
3. **La vue finale seule**, pour mémoire.
4. **Monde par monde**, non bloquant : C rend sûr « il n'a pas répondu » alors que la référence, dans le même monde et le même tirage, le laissait couvert. Il va dans la ligne au porteur, avec le 53,8 %.

### Article 9. Deux comptes de plus, bloquants

Sur la vue finale, dans le même monde et le même tirage :
- **Premier compte** : les paires (monde, manche) où, pour un tirage au moins, la manche est sautée sous C et gardée par le calcul unique. Il se mesure contre le calcul unique du moteur, pas contre la règle 3. Toute ligne ou question au porteur dit « le calcul unique », jamais « la règle ».
- **Second compte** : les paires (monde, proche) où, pour un tirage au moins, un proche partagé n'est proposé nulle part alors qu'une de mes manches où il se trouve a des cartes.

Le nombre de couples (monde, tirage) est donné à côté.

### Article 10. Le test d'égalité

À part du critère. C'est un contrôle de construction : il ne prouve pas un écart à une règle validée.

**Dans le délai.** Sans réponse en vol ni tardive, dans tous les mondes, tous les tirages et tous les horaires :
- la vue finale de C est celle du calcul unique ;
- le second compte de l'article 9 vaut zéro.

**Le jour d'une entrée.**
- **Le calcul unique y est** : les places déjà fixées sont gardées, et le nouveau cercle est calculé en une fois, privé des proches déjà placés.
- **Sous réserve** : cette lecture suit la dernière puce de D-187, qui attend la réponse du porteur. S'il répond autrement, la référence suit sa réponse et le test est refait.
- **Les mondes** : le nouveau cercle a deux ou trois proches, dont au moins un déjà dans un autre de mes cercles. Il peut n'avoir aucun proche nouveau. Aucune réponse en vol ni tardive. Trois heures d'entrée, hors du délai : après la première lecture sans manche ouverte, après une manche ouverte, après toutes les manches ouvertes.
- **Exigé** : rien ne bouge dans une manche ouverte, un proche n'est que dans une manche, le second compte de l'article 9 vaut zéro.
- **Rapporté, sans bloquer** : le nombre de nouveaux cercles sautés, pour la question prévue au porteur.
- Ce test prouve peu : avec un seul cercle ajouté, l'égalité est presque acquise d'avance.

**Le jour de la mise en ligne. L'article 10 est allégé pour ce jour, et dit comme tel.**
- **Les mondes** : avant la mise en ligne, l'ancien code a ouvert aucune manche, la première seulement, ou toutes sauf la dernière. Aucune réponse en vol. La mise en ligne est hors du délai.
- **Exigé** : rien ne bouge dans une manche déjà ouverte, et le second compte de l'article 9 vaut zéro.
- **L'égalité avec le calcul unique n'est exigée que si** les manches déjà ouvertes montrent ce que le calcul unique donne pour elles, au même tirage.
- **Pourquoi ne pas bloquer**, mot pour mot du Vérificateur : « L'égalité est impossible quand l'ancien code a déjà montré autre chose : une manche ouverte ne bouge pas. C'est un assouplissement de l'article 10, dit comme tel. L'écart est rapporté par genre (manches sautées que le calcul unique aurait gardées). Il est ajouté à D-187 point 7 à l'inscription, et à l'annonce de la mise en ligne au porteur. »

### Article 11. Les contrôles plantés

Le critère n'est validé que si les quatre tiennent.
- V1 et V2 sont prises.
- Le cas fixe de Cohérence donne le même écran avec C, par les vraies routes, lectures d'Aujourd'hui comprises.
- D-187 sans délai donne zéro, sur les seuls mondes sans réponse en vol ni tardive, certitudes et comptes compris, dans tous les horaires. Ce contrôle vérifie le test, il ne juge pas une construction. Le même compte calculé comme le chiffre 1 est donné pour information.
- **V3 est prise par le critère, et manquée par « vue finale seule ».**

### Article 12. V3, la fuite par le seul moment

**La construction, dans le modèle.**
- La vue finale est celle de la référence, dans tous les mondes et tous les tirages.
- Pendant le délai, une manche ouverte montre :
  - les cartes de cette manche dans la vue finale de la référence, dont l'auteur a une réponse enregistrée à cet instant ;
  - les visages de cette manche dans la vue finale de la référence, dont le proche a une réponse enregistrée à cet instant.
- Dans Aujourd'hui, pendant le délai, un cercle a des cartes s'il aurait au moins une carte à montrer à cet instant ; sinon « rien ». « En cours » et « fait » suivent les gestes de Marie. Les ouvertures suivent cet état.
- V3 ne refuse jamais.
- Dans V3, la phrase de l'article 2 « une manche ouverte garde ce qu'elle montrait à son ouverture » ne s'applique pas.

**Exemple fictif.** « Amis » à 18h00:01 : une carte, le visage de Hugo. À la fin : une carte, Hugo et Léa. Léa n'a pas répondu, c'est sûr. La même vue finale, sous la référence, laisse le doute.

**Ce qu'on conclut.**
- « Vue finale seule » trouve un cas sur V3 : V3 est mal construite. On la refait, le critère ne bouge pas.
- Le critère ne prend pas V3 : il n'est pas validé. Rien n'est rejoué, et la question va au Vérificateur.
- V3 est prise, et C donne le même chiffre au critère qu'en vue finale seule : C ne fuit pas par le moment. On l'écrit ainsi, sans simplifier le critère.

### Article 13. La règle de décision

**Article 13. La règle de décision.** Je reprends celle du Vérificateur.
- **Le critère est figé.** Aucune quatrième version.
- **Sans réponse en vol ni tardive** : zéro exigé au test d'égalité et au chiffre 1, compté sur les mondes sans réponse en vol. Sinon C ne fusionne pas. Back-end corrige sans règle nouvelle et rejoue le même critère, ou la question va au porteur.
- **Avec réponse en vol ou tardive** : zéro au chiffre 1 et zéro aux deux comptes de l'article 9. Alors C reste, par délégation, avec la ligne au porteur. Un seul cas dans l'un des trois : on le ferme sans règle nouvelle et on rejoue, ou la question va au porteur.
- **La rareté ne se plaide pas** sur des mondes inventés.
- **Si le chiffre 1 dépasse cent cas**, mon diagnostic de la cause 1 est faux. Je le dirai, et le critère ne bougera pas.

*Précision inscrite, mot pour mot, deuxième puce :* « zéro exigé au test d'égalité et au chiffre 1, les certitudes calculées sur tous les mondes (article 4), et seules comptées les paires dont le monde n'a ni réponse en vol ni réponse tardive ».

### Article 14. L'ordre des travaux

1. Back-end dit, avant tout chiffre :
   - que le modèle borne les cercles à trois membres ;
   - si les chaînes à trois cercles (le genre des anciennes familles 101 et 102) existent encore avec 3 ou 4 proches ; sinon les familles montent à 5 proches ;
   - que le genre « autre » de l'article 7 vaut zéro.
2. Cohérence et le Vérificateur confirment ce texte d'une ligne.
3. Back-end construit la piste, V3 et le test d'égalité, puis rejoue.

Si le coût l'interdit, Back-end le dit avant de rejouer. On réduit le nombre de familles, jamais les tirages, les cinq cas ni les horaires.

Signé : Game design, 28 décembre 2026.

## Hors du critère, tenu ailleurs

- **Si C continue de refuser** : les trois suites déjà inscrites tiennent (pas de mise en ligne avant la correction de l'interface si le porteur la retient, le cas nommé au reste ouvert de D-187 point 9, la ligne au porteur).
- **Le refus par « Continuer »** existe sans C selon Front-end. Il se pèse hors du critère.
- **La question au porteur, si elle vient** : l'écran d'attente y est présenté comme écarté, avec ses raisons ; « revenir en arrière » dit de quel code il s'agit.

## La table des précisions

| Précision | Article | Source | Sens |
|---|---|---|---|
| « De la même famille » ; l'horaire non borné côté référence | 5 | Vérificateur, point 1 | Neutre |
| Vue finale absente : tout est nouveau, bloque, donné à part | 5 | Cohérence ; Vérificateur, point 2 | Durcit |
| Certitudes sur tous les mondes, seules comptées les paires sans réponse en vol ni tardive | 13 | Cohérence, point 3 | Allège, fidèle : l'univers restreint n'est pas compté ; le test d'égalité le garde |
| La phrase de l'article 2 ne vaut pas dans V3 | 12 | Cohérence, point 4 | Neutre |
| Premier compte contre le calcul unique | 9 | Cohérence, point 5 | Neutre |
| Les ouvertures suivent l'interface | 3 | Game design ; Vérificateur, point 6 ; liste de Front-end | Neutre, fidèle : retire des ouvertures impossibles, ajoute les vraies |
| H4 | 3 | Game design, point 7 | Durcit |
| Le refus relevé à part ; relance à cinq secondes | 2, 3 | Game design, point 8 | Durcit |
| H1 et H2 séparés ; heures de validation | 3 | Back-end ; Game design | Durcit |
| La fin b | 3 | Back-end ; Game design | Durcit |
| Heures corrigées : fin b à 18h00:22 ou 18h00:23, H3 à 18h00:11 | 3 | Front-end | Neutre |
| H5, H6, H7 et leurs « bis » | 3 | Front-end ; Game design | Durcit |
| H7 avec les deux fins | 3 | Vérificateur | Durcit |
| Les deux cas de H6 sont deux mondes d'un même groupe ; « déjà » ne se voit pas | 1, 2 | Game design ; Vérificateur ; Front-end | Allège, fidèle |
| Trois versions de l'interface, un seul chemin | 3 | Front-end ; Vérificateur | Neutre |
| Après un refus dans H7, le même cercle repart une fois | 3 | Front-end | Neutre |
| Le tirage : un ordre par clé ; quels tirages comptent | 1 | Back-end ; Game design | Neutre |
| Cercles de trois membres au moins | 1 | Cohérence, règle 1 | Neutre, fidèle : retire des écrans que personne ne voit |
| Genres par position ; colonne « par le moment » ; « autre » à zéro | 7 | Back-end ; Game design | Neutre |
| Définition du chiffre 2 | 8 | Back-end | Neutre |
| Le chiffre 4, non bloquant | 8 | Cohérence | Durcit le rapport, pas la décision |
| L'unité des deux comptes | 9 | Back-end ; Game design | Durcit |
| Jour d'une entrée : la référence, sous réserve du porteur | 10 | Back-end ; Game design | Neutre |
| Jour d'une entrée : un nouveau cercle sans proche nouveau | 10 | Cohérence | Durcit |
| Jour de la mise en ligne : égalité sous condition | 10 | Game design ; Vérificateur ; Cohérence | **Allège** |
| D-187 sans délai à zéro sur les mondes sans réponse en vol | 11 | Back-end ; Game design | Neutre |
| V3 en mots ; son Aujourd'hui ; elle ne refuse pas | 12 | Cohérence ; Back-end ; Game design | Neutre |

## Limites

- **Lu cette fois** : les deux confirmations, la note de Front-end sur le renvoi et « Continuer », et les articles 4, 5, 6 et 13 dans la lettre figée, pour les recopier. Pas le code.
- **Trois allègements, dits comme tels** : l'univers restreint non compté, les deux cas de H6 fondus, l'égalité sous condition le jour de la mise en ligne.
- **Les familles à cinq proches sont un ajout de ce texte**, conditionnel. Sans lui, la règle des trois membres pourrait faire disparaître les chaînes à trois cercles, là où le second défaut est né. Je ne sais pas si elles subsistent à quatre proches.
- **« Le même cercle repart une fois dans H7 »** vient de la lecture du code par Front-end. Rien n'a été joué. Si un essai le contredit, l'horaire est corrigé avant le chiffre.
- **Les heures sont des choix.** Les délais des chemins douteux n'ont pas de borne ; deux heures chacun sont jouées. Un zéro ne prouve rien pour les autres.
- **Ne sont pas joués** : deux chemins douteux à la suite, deux pages sur deux vieilles lectures, une entrée ou un départ pendant le délai, H5 et H6 avec la fin b.
- **Dans H7, le refus est relevé même quand Marie ne le voit pas.** Le modèle lui prête plus de savoir qu'elle n'en a. C'est du côté sévère.
- **Le presque sûr passe.** Le critère ne compte que le sûr.
- **Le test du jour d'une entrée dépend d'une réponse du porteur qui n'est pas encore donnée.**
- **Le coût n'est pas rechiffré** : dix-huit jeux d'heures environ, H7 multiplié par le nombre de cercles.
- **Aucun chiffre ne sera une fréquence réelle.** À observer avec de vraies personnes : qui est sur Deviner dans les 21 secondes, avec combien de cercles, et combien touchent « Continuer » juste après 18h.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-articles-verificateur.md
- docs/etape-6/rapports/depart-en-journee-articles-coherence.md
- docs/etape-6/rapports/depart-en-journee-renvoi-et-continuer.md
- docs/etape-6/rapports/depart-en-journee-critere-lettre-figee.md
- docs/etape-6/rapports/depart-en-journee-critere-precisions.md
