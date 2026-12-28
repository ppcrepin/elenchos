<!-- Cohérence, la marque construite, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La marque construite : la confirmation de Cohérence

**Confirmé sauf : (1) le journal ne dit nulle part que la piste ne joue plus, hors du délai, qu'au calcul qui écrit la marque, ni que D-187 point 2 est désormais tenu, alors qu'une puce plus haut dit encore qu'il ne l'est pas ; (2) le « zéro écart » du journal ne porte pas sa limite (un tirage par monde, sans base) ; (3) une attribution à mon nom est un peu large ; (4) la phrase « que C ne fait jamais refuser » est encore dans D-187 point 9.**

Ma condition est remplie, dans la limite des mesures. La piste reste dans sa borne.

Textes relus :
- `docs/etape-6/rapports/depart-en-journee-marque-construite.md`
- `docs/decisions.md`, D-187 point 9, puces « Les deux cas étroits, jugés » à « La marque, construite ».

## Ma condition sur D-187 point 2

**Remplie, dans la limite des mesures.**

- **Ce que je demandais** : hors de la borne, le signe qui réapparaît ne doit rien changer à ce que D-187 point 2 donne.
- **Ce qui est fait** : le signe est retiré. La marque le remplace. Les huit lignes donnent zéro écart, les deux cas étroits compris. Ils sont rejoués dans leur forme possible dans le vrai jeu : deux nouveaux cercles de trois proches (23 616 journées), et deux réveils à la fois par des réponses tardives (3 406 journées).
- **Rien ne bouge dans une manche ouverte**, et ces tests sont maintenant exigés, plus en attente.
- **La limite** : hors du délai, un tirage par monde, et des mesures sans base. Back-end le dit lui-même. « Tenu » s'écrit donc « tenu sur les huit lignes mesurées », pas « prouvé ».

## La piste reste-t-elle dans sa borne ?

**Oui.**

- **La borne construite** : pendant le délai, et au calcul qui écrit la marque. Hors de là, la piste ne joue plus.
- **Elle est plus juste que ma formule.** J'avais écrit « au premier calcul qui suit le délai ». Si cette première demande est refusée, la marque et les places sont annulées ensemble, et la demande suivante recommence. « Le calcul qui écrit la marque » couvre ce cas ; ma formule ne le couvrait pas.
- **Pour qui ouvre le jeu à 20h sans être venu pendant le délai** : le calcul qui écrit la marque est le premier de sa journée. C'est le calcul unique de D-187 point 2. La piste n'y ajoute rien.
- **Les lettres du point 9 tiennent** : une lecture n'écrit rien pendant le délai ; une ouverture ne fixe que ce qu'elle montre ; le test d'égalité reste à zéro sur les cinq lignes, et la version faussée reste prise.
- **D-065 point 1** : rien de nouveau. Le second compte du jour d'une entrée reste à 1 121 paires, toutes « déjà sûr avant l'entrée », en attente du porteur (point 8).
- **Les données** : la marque suit ce que j'avais relevé. D-187 points 5 et 6 sont complétés, il n'y a aucune heure, et l'effacement se fait avec le compte. D-048 n'est pas touché.

**Un bord non mesuré, que Back-end nomme** : dans la même demande, les places sont calculées avec la piste, puis l'écran est composé autour de ces places. Aucun écart n'est mesuré, mais « ce n'est pas une preuve générale ». J'ajoute un cas voisin que je n'ai pas vu testé : la base refuse deux fois les places, la marque ne s'écrit pas, et la piste rejoue à la demande suivante, après que Marie a déjà vu un écran. Si une réponse tardive s'enregistre entre les deux, je ne sais pas ce qui se passe. À demander à Back-end.

## Le journal dit-il juste ?

**Les chiffres et les faits de la puce « La marque, construite » sont exacts.** J'ai comparé au rapport : le commit, la migration, les deux suites de tests, les 70 cas, le zéro sur les huit lignes, la place écrite après la marque le jour d'une entrée, le joueur sans cercle.

**Quatre corrections.**

1. **Il manque le fait qui ferme la question.**
   - Rapport : « Hors du délai, elle ne joue plus qu'au calcul qui écrit la marque. L'ancien signe est retiré. »
   - Journal : rien. Et une puce plus haut dit encore « D-187 point 2 n'est pas tenu ».
   - Correction, à ajouter à la puce : « L'ancien signe est retiré : hors du délai, la piste ne joue plus qu'au calcul qui écrit la marque. D-187 point 2 est tenu sur les huit lignes mesurées. »
2. **Le zéro sans sa limite.**
   - Journal : « les huit lignes et les deux cas possibles donnent zéro écart ».
   - Rapport, limites : « Les mesures sans base gardent un tirage par monde : la couverture n'est pas exhaustive. »
   - Correction : ajouter « (un tirage par monde, sans base) ». Ajouter aussi la limite « le même calcul, deux temps ».
3. **Une attribution un peu large**, puce « Les deux cas étroits, jugés ».
   - Journal : « l'option recommandée par les deux : fermer par une marque "journée fixée" ».
   - Ma relecture recommandait de fermer l'écart. La marque était l'option de Back-end. J'en ai examiné les conséquences sur les données, sans la recommander comme moyen.
   - Correction : « fermer, recommandé par les deux ; par une marque, le moyen proposé par Back-end ». Je ne sais pas ce que Game design a écrit sur ce point.
4. **« Que C ne fait jamais refuser » est encore au journal**, dans la puce du défaut d'interface. Elle est fausse depuis le refus reproduit par les vraies routes. Je n'ai pas pu lire la ligne entière : à vérifier, et à retirer ou à marquer comme démentie.

**Deux précisions mineures.**
- Le journal dit « 1 en attente » et « 2 en attente » sans les nommer. Le rapport dit qu'ils « attendent des décisions ». Les nommer évite qu'on les prenne pour des oublis.
- Le joueur sans cercle qui reçoit sa marque : le journal dit « en confirmation », le rapport dit « Juridique ne l'a pas vu ». Les deux s'accordent. Juridique doit le voir avant la mise en ligne.

## Limites

- Je n'ai pas lu le code, ni la migration, ni les avis de Juridique et d'UX sur la marque. Je tiens leurs conditions du journal.
- Je n'ai pas relu le rapport de Game design sur les deux cas étroits. Ma correction 3 ne vaut que pour ma propre position.
- Deux lignes du journal sont trop longues pour mon outil de recherche : je n'ai pas vu le contexte exact de « n'est pas tenu » ni de « ne fait jamais refuser ».
- Hors du délai, les mesures gardent un tirage par monde. Un zéro n'y est pas une preuve.
- Le cas du double refus de la base suivi d'une réponse tardive est une question que je pose, pas un défaut que j'ai montré.
- À observer avec de vraies personnes : combien acceptent deux invitations le même soir sans rouvrir Aujourd'hui entre les deux.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
