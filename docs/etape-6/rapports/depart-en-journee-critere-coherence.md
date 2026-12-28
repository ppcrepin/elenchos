<!-- Relecture de Cohérence sur le critère corrigé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes corrigé : la relecture de Cohérence

**Verdict en une ligne : valide avec réserves.** Le principe du critère corrigé est compatible avec D-065 point 1 et D-011, mais sa lettre a trois trous à fermer par écrit avant que Back-end le rejoue, et il lui manque un contrôle qui prouve qu'il attrape une fuite par le moment.

Au format de l'agent : **Compatible avec réserves.** Aucune décision modifiée sans le dire. Aucune ligne rouge du §9 touchée.

## 1. Le critère tient-il D-065 point 1 et D-011 dans leur but ?

**Oui pour le genre de fuite, non pour sa fréquence.**

- **Le but.** D-065 point 1 : « fidèle à son but : ne jamais montrer qui n'a pas répondu ». Règle 3, cinquième puce : « pour ne pas trahir qu'il n'a pas répondu ». Le jeu validé montre déjà certaines absences (une manche sautée). Juger « par rapport à la règle validée » est donc la bonne lecture, pas « zéro absolu ».
- **Ce que le critère tient.** Il bloque sur tout « il n'a pas répondu », proche partagé ou non. C'est plus large que la lettre de D-065 point 1 (proches partagés) et fidèle à son but. Interprétation raisonnable, à garder.
- **Ce qu'il ne tient pas : la fréquence.** Un écran qui existe sous la référence passe, même si C le produit bien plus souvent. Exemple : une manche sautée qui découvre un proche d'un seul cercle, quand une carte est perdue pendant le délai. Game design le range dans « la perte déjà pesée ». C'est exact, mais D-187 point 9 nomme lui-même le précédent : au point 8, le Vérificateur a jugé qu'une manche vide que le calcul aurait évitée touche « ce qu'on devine ».
  - **Correction demandée :** garder au rapport un quatrième chiffre, non bloquant. C'est le nombre de paires (monde, proche) où C rend sûr « il n'a pas répondu » alors que la référence, dans le même monde, le laissait couvert. Il va dans la ligne au porteur, avec le 53,8 %.

**Est-il choisi pour que C passe ? Non, sous trois conditions.**

- **Un fait le montre.** C échoue aujourd'hui au critère corrigé : les 8 cas en vue finale seule sont tous sur des écrans absents de la référence (tableau de Back-end), et il reste 10 à 12 cas sans réponse en vol.
- **Les garde-fous ne suffisent pas.** Le premier (« une troisième ne serait pas crédible ») est un engagement, pas un contrôle. Le second est affirmé, pas vérifié : V1 et V2 fuient par la vue finale, elles ne prouvent rien sur le moment. Le troisième tient (trois chiffres au rapport).
- **Condition a : fermer la lettre avant le chiffre** (les trois trous ci-dessous).
- **Condition b : un contrôle planté de fuite par le moment.** Une variante faussée exprès, dont la vue finale est celle de la référence, mais dont le moment désigne un proche. Le critère corrigé doit la prendre, et « vue finale seule » doit donner zéro. Sans cela, rien ne montre que le critère corrigé voit plus que la vue finale seule.
  - Exemple, à ajuster par Game design et Back-end : pendant le délai, une manche lue ne montre que les visages des proches dont la réponse est enregistrée, puis la vue normale. « Amis » à 18h00:01 : une carte, le visage de Hugo. À la fin : une carte, Hugo et Léa. Léa n'a pas répondu, c'est sûr. La même vue finale, sous la référence, laisse le doute entre Hugo et Léa.
- **Condition c : les genres fixés avant le chiffre.** Manche sautée, proche proposé nulle part, autre. Pas de reclassement après coup.

**Les trois trous de la lettre.**

1. **La vue finale de C n'existe pas sous la référence : que compte-t-on ?** Le texte corrigé ne le dit plus. La clause retirée (« ou si l'écran n'existe pas ») valait aussi pour la vue finale. Or c'est le cas de la famille 102 (Paul nulle part alors que « Club » a des cartes), et des 8 cas du tableau. **Lettre proposée :** « Une vue finale de C qui n'existe pas sous la référence compte comme nouvelle pour tout ce qu'elle rend sûr ; elle est comptée à part. »
2. **Le tirage.** Game design le pose en question à Back-end. C'est une condition du critère, pas une question : Marie ne connaît pas le tirage. **Lettre proposée :** « Une certitude vaut pour tous les mondes et tous les tirages qui donnent ce que Marie voit, sous C comme sous la référence. » L'exemple de la famille 1 (« il est donc sûr que Hugo n'a pas répondu ») dépend sans doute de ce point : sous la référence, la même vue finale admet « Hugo seul a répondu », et rien n'empêche que sa réponse soit celle en vol. C'est mon raisonnement sur le papier, pas une mesure.
3. **Ce que « tout ce que Marie voit » contient.** Voir la partie 2.

## 2. Attrape-t-il toute fuite par le moment ?

**À l'intérieur du modèle, oui, par construction.** Les certitudes de C sont calculées sur toute la suite de ce que Marie voit. La référence ne sert que de filtre. Je n'ai pas trouvé de contre-exemple à l'intérieur du modèle. Je l'ai cherché à la main sur deux cercles, pas sur trois.

**Les fuites possibles sont aux bords du modèle.** Cinq bords, dont un déjà vu par Game design :

- **L'état de chaque cercle dans Aujourd'hui à 18h00:01.** Déjà demandé (partie 4, point 5). À tenir.
- **Une seule heure d'ouverture.** Toutes les ouvertures sont à 18h00:01. Une seconde manche ouverte au milieu du délai, après l'arrivée d'une réponse, n'est pas jouée. C'est pourtant le cas où deux écrans du délai se complètent. Demande : au moins une seconde heure (par exemple 18h00:12), et une relecture d'Aujourd'hui entre les deux.
- **Une réponse enregistrée après le délai.** D-187 point 9 la sert dans une manche pas encore ouverte où le proche a sa place. La « vue finale » change donc encore après le délai. Le modèle ne le joue pas.
- **Un départ pendant le délai, le jour d'une entrée, le jour de la mise en ligne.** Game design les met au test d'égalité, pas au critère des certitudes. À dire comme limite, ou à ajouter.
- **Le presque sûr.** Le critère ne compte que le sûr. Ma réserve sur V2 portait sur un « presque à coup sûr » (D-187 point 9). V2 est prise dans les petits mondes (1 056 cas), ce qui couvre ce genre en pratique. Mais un moment qui ferait passer un doute de un sur deux à neuf sur dix passerait. Limite à écrire au rapport, pas un blocage.

**Un écart de chiffres à expliquer avant de rejouer.** Back-end écrit 8 cas en vue finale seule au total, et « 10 en vue finale seule » sans réponse en vol. Un sous-ensemble ne peut pas dépasser le tout. Mon hypothèse : sans réponse en vol, l'univers des mondes est plus petit, donc plus de choses y sont sûres. Si c'est cela, « zéro sans réponse en vol » est jugé dans un univers que Marie ne peut pas connaître : plus sévère, donc acceptable, mais à écrire.

## 3. « La règle 3 validée implique un seul placement par jour » : la lecture est-elle juste ?

**Oui, avec deux précisions.**

- **Les sources.** `projet.md` §3 : « Une personne présente dans deux cercles n'est proposée qu'une fois par jour. » Règle 3 de `regles.md` : « ne m'est servi qu'une fois par jour (R8) ». `regles.md` section 2, « Tirages » : « un tirage équitable, fait une fois, gardé avec la journée, pour qu'une journée se rejoue à l'identique ». Cette phrase porte la marque « proposé », et D-052 point 1 dit « Règles : tout est validé ». Un tirage refait à chaque lecture n'est écrit nulle part.
- **Précision 1 : la référence repose aussi sur D-187 point 2.** « Ma journée ne se refait pas » est décidé par délégation, renversable. « La règle validée » s'écrit donc : « la règle 3 validée, et D-187 point 2 par délégation ». Le moment où la journée se fixe (première ouverture, D-187 point 4 a) vient aussi de là.
- **Précision 2 : la référence est le moteur, pas la règle.** La règle 3 ne dit pas dans quel ordre placer deux proches partagés. `regles/cartes.ts` le dit lui-même selon Back-end : « précision du moteur, la règle n'en dit rien ». Game design le reconnaît dans ses décisions touchées, mais écrit ailleurs autre chose.
  - **Statut inexact, à corriger.** Livrable : « "Amis" est sautée alors que la règle 3 l'aurait gardée » et « là où la règle validée évite les deux ». Source : dans la famille 101, placer Paul avant Léa donne « Amis » sautée, sans violer la lettre de la règle 3. Correction : « alors que le calcul unique l'aurait gardée ».
  - **Conséquence.** Le test d'égalité est un contrôle de construction, légitime pour l'équipe. Il ne prouve pas un écart à une règle validée. La famille 102, elle, viole bien la lettre : la cinquième puce de la règle 3 veut un visage dans une manche qui a des cartes.
  - Garder le moteur comme référence est le choix le plus sévère. Je le laisse.

## 4. « Ou nulle part s'il n'en reste aucune » : à resserrer ?

**Oui. La clause confond deux « nulle part ».**

- **Le premier est déjà dans la règle validée.** Aucune de mes manches où ce proche se trouve n'a de cartes. La cinquième puce le couvre (« mes manches qui ont des cartes »).
- **Le second est l'état refusé à V1.** Une de mes manches a des cartes, elle est déjà ouverte sans son visage, et il n'est proposé nulle part. Cela dit à coup sûr qu'il n'a pas répondu. D-187 point 9 l'a écarté pour V1 au nom de D-065 point 1.
- **Lettre proposée**, pour remplacer « parmi mes manches pas encore ouvertes, ou nulle part s'il n'en reste aucune » : « parmi mes manches pas encore ouvertes qui ont des cartes ; nulle part si aucune de mes manches où il se trouve n'a de cartes (cinquième puce) ».
- **Le second cas ne s'écrit pas par délégation.** Deux décisions s'y heurtent : « rien n'apparaît dans une manche que j'ai ouverte » (D-187 point 2, délégué) et D-065 point 1 (porteur, par D-069). Deux issues :
  - le test de Game design (« aucun proche partagé proposé nulle part quand une de mes manches a des cartes ») donne zéro avec et sans réponse en vol : la lettre ci-dessus suffit ;
  - il reste des cas avec réponse en vol : la phrase qui les nommerait dans la règle va au porteur, selon le critère que Game design fixe lui-même en partie 3.
- **À régler à l'inscription.** Avec la piste, tous les proches non montrés par une ouverture reçoivent leur place après le délai, pas seulement ceux « dont aucune réponse n'est encore enregistrée ». D-187 point 9 avait prévu que « la lettre suit ». Elle est à réécrire une fois la piste construite.

## Le reste du format

- **Décisions modifiées, signalées par le livrable :** le critère du rapport précédent ; l'attente de zéro avec réponse en vol, abandonnée ; la règle de décision de D-187 point 9, remplacée (inscrite au journal).
- **Décisions modifiées, non signalées :** aucune.
- **Contradictions internes :** une. « La règle 3 l'aurait gardée » (partie 2) contre « l'ordre de placement est une précision du moteur, que la règle ne fixe pas » (décisions touchées).
- **Lignes rouges (§9) :** aucune touchée. Rien ne sort du cercle, aucun chiffre public.
- **Statuts inexacts :** un de plus. Livrable : « C'est le reste déjà nommé dans D-187 point 9 ». Source : le point 9 nomme l'écran (« "Rien à deviner" lu pendant le délai ne se relit pas seul »), pas ce qu'on en déduit (un penchant sur l'auteur d'une carte, parfois son nom quand un seul proche peut l'avoir écrite). Correction : l'ajouter au reste ouvert et à la ligne au porteur, et classer à part, parmi les 2 386 « il a répondu », ceux qui désignent l'auteur d'une carte. Cela touche « ce qu'on devine ».
- **Vocabulaire :** rien à signaler. « Ouverture refusée » contre « rien à ouvrir » est relevé par le livrable lui-même.
- **Hors sources, hypothèses raisonnables :** « une ouverture refusée ne fixe rien » (raisonnement, dit comme tel) ; « la piste n'ajoute aucune règle » (vrai tant que la manche ouverte l'emporte sans choix entre deux manches). **Inventions :** aucune.

## Ce qu'on dit à Back-end, en plus de la partie 4 de Game design

1. Écrire la lettre du critère avec les trois trous fermés, avant de rejouer.
2. Construire le contrôle planté de fuite par le moment.
3. Ajouter une seconde heure d'ouverture et la réponse d'après le délai, ou les nommer en limite.
4. Rapporter quatre chiffres, pas trois, et expliquer l'écart 8 contre 10.
5. Écrire « calcul unique » partout où le rapport dit « règle 3 » pour l'ordre de placement.

## Décisions antérieures touchées

Aucune n'est modifiée par cette relecture. Lues et tenues : D-011, D-065 point 1 (porteur, par D-069 point 1), D-052 point 1, D-187 points 2, 4 a, 8 et 9, règle 3 et section « Tirages » de `regles.md`, `projet.md` §3 et §9.

## Limites

- **Je n'ai pas relu les sources en entier**, contre le socle commun. Lu : les entrées D-011, D-065 à D-069, D-052 point 1, D-187 en entier, la règle 3 et la section « Tirages » de `regles.md`, le §9 et la ligne citée du §3 de `projet.md`, et les trois rapports du brief. Pas `vision.md`, ni `produit.md`, ni le code.
- **Le statut de « Tirages » n'est pas vérifié.** La phrase porte « proposé », et D-052 dit « tout est validé ». Je n'ai pas vérifié si cette marque a survécu à D-052 à dessein.
- **L'absence de contre-exemple à l'intérieur du modèle n'est pas une preuve.** Je l'ai cherché à la main, sur deux cercles. Les cas à trois cercles, où R8 joue en chaîne, sont ceux où la seconde cause est née.
- **Mon contrôle planté est raisonné sur le papier.** Back-end dira s'il se construit tel quel.
- **Mon explication de l'écart 8 contre 10 est une hypothèse.**
- **La lecture de la famille 101 sous un autre ordre de placement** est la mienne, d'après la lettre de la règle 3. Game design doit la confirmer.
- **À observer avec de vraies personnes**, comme Game design le dit : la part des joueurs sur Deviner à 18h00:01, et parmi eux ceux qui ont deux cercles et un proche partagé. Aucun chiffre de ces rapports n'est une fréquence réelle.
- Je n'ai rien modifié. Je n'ai rien ouvert sous `jeu/textes/`, ni sous `docs/essai/`, ni les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/coherence.md
- docs/decisions.md (extraits cités)
- docs/projet.md (§3, §9)
- docs/etape-6/regles.md (section 2, règle 3)
- docs/etape-6/rapports/depart-en-journee-certitudes-game-design-2.md
- docs/etape-6/rapports/depart-en-journee-certitudes-game-design.md
- docs/etape-6/rapports/depart-en-journee-corrections-revue-4.md
