<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : deux questions sur la phrase de la semaine

Livrable relu : `docs/etape-6/rapports/phrase-semaine-deux-questions-game-design.md`, parties 2 (message) et 3 (QCM), avec les parties 1, 4 et 5 en appui. Les « l. n » renvoient à ce fichier, sauf mention. Aucun fichier modifié.

## VERDICT : compatible avec réserves

- Le fond, les deux recommandations et les chiffres sont fidèles aux sources. Aucune ligne rouge du §9 n'est touchée.
- Deux points bloquent l'envoi en l'état :
  - le message dit qu'aucune règle validée ne prévoit le second cas, alors que la règle 18 le prévoit ;
  - « le dimanche suivant » est faux pour le cas même que le message prend en exemple.
- Le brouillon de D-116 doit être réaligné sur six lignes (constat 10).

## Réponses aux six questions

1. **Vrai sur le code et les règles ?** Oui, sauf « le dimanche suivant » (bloquant 2) et « 18h, le moment où l'on découvre ses proches » (constat 4). Karim est juste selon la règle 18. Léa est juste jusqu'au dimanche sans phrase, pas après.
2. **Décision modifiée sans le dire ?** Oui : la règle 18 est présentée de travers (bloquant 1, constat 3). Les options couvrent les choix que les sources connaissent. Les deux recommandées sont celles des sources (Game design, `coherence-d116.md`, `lecture-du-dimanche-game-design.md` limite 2).
3. **Chiffres fidèles ?** Oui : 57 % rendu par « environ 6 sur 10 », 25 % par « un sur quatre », 1,6 % à 99,7 % par « de presque personne à presque tous », et « joueurs simulés » est dit. La limite manque dans le QCM, qui doit se lire seul (constat 5).
4. **Vocabulaire ?** « Curseur net », « révélation », « Moi », « compte à rebours » et « Nouveau texte » sont les mots du projet (règles 17 à 19, `produit.md` l. 103, D-115 point 5). Deux glissements : « les plus fidèles » et « phrase du dimanche » (constats 5 et 6).
5. **Forme ?** Tenue : « vous », aucun code dans le corps, renvois à la fin, message seul puis QCM. En-têtes de 10 signes chacun (« Rien à 18h », « 2 curseurs »). La recommandée est en premier, marquée « (Recommandé) », avec sa ligne. Chaque question se comprend seule, sous réserve des constats 5 et 6.
6. **Cohérence avec le brouillon de D-116 ?** Non sur six lignes : voir constat 10.

## Constats classés

### Bloquant

**1. Message, l. 76 : « Deux cas ne sont prévus par aucune règle que vous avez validée. »**
- C'est vrai du premier cas, faux du second.
- Source, règle 18 (`regles.md`, l. 326, validée par D-052) : « S'il y en a plusieurs : la plus éloignée de 1/2, puis le plus grand W, puis l'ordre des tensions. » La même ligne dit « devenue nette depuis la lecture du dimanche précédent » : l'autre tension n'est donc jamais dite, à la lettre.
- Le brouillon de D-116 dit l'inverse du message, l. 9 et 253 : « Le point B est ce que fait la règle 18 à la lettre ».
- Conséquence : la voie recommandée change une règle validée, et « Ne rien changer » est cette règle. Le porteur doit le lire (CLAUDE.md : toute proposition qui modifie une décision le dit).
- Corrections :
  - L. 76 : « Deux cas touchent une règle du jeu que vous avez validée. Le premier n'y est pas écrit. Le second y est écrit, mais nous venons de mesurer son effet. C'est à vous de choisir. »
  - L. 90, après « L'autre ne sera jamais annoncé. » : « C'est ce que donne la règle validée. »
  - L. 97, voie 1, ajouter : « Cela change la règle. »
  - L. 99, voie 3 : « Ne rien changer. C'est la règle validée. Rien à construire. Mais… »
  - QCM, option 1, description : commencer par « Change la règle validée. »
  - QCM, option 3, description : « C'est la règle validée, rien à construire. Mais… »

**2. Message, l. 82 et 84, et QCM, l. 117 : « le dimanche suivant ».**
- Livrable : « Si un curseur est devenu net, il l'apprend le dimanche suivant. » Et : « Le dimanche suivant, elle lit : … »
- Sources :
  - `lot3-corrections.md`, test de Lou : « pas de phrase les 25 octobre et 1er novembre. Sa tension devient nette la semaine du 1er novembre. Le 8 novembre, sa phrase le lui dit. » Lou attend donc au-delà du dimanche suivant.
  - `lot3-questions-game-design.md`, l. 14 : « sa prochaine phrase le lui dira ».
  - Brouillon de D-116, l. 257 : « Sa phrase suivante le lui dira. »
- Constat : le cercle de Léa dort toujours la semaine d'après. Elle n'a sa phrase que si elle répond au texte de la veille (D-115 point 5). Le message minimise le coût de l'option recommandée.
- La partie 1 du livrable a le même défaut (l. 24 : « à une semaine, le dimanche suivant annonce le curseur devenu net »).
- Corrections :
  - L. 82 : « Si un curseur est devenu net, il l'apprend au prochain dimanche où il a une révélation. »
  - L. 84 : « Le samedi suivant, elle répond. Le dimanche, elle lit : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » »
  - QCM, l. 117 : « Un curseur devenu net est annoncé au prochain dimanche où le joueur a une révélation ; seul le résumé de la semaine est perdu. »

### À corriger

**3. Point 1 du message : il ne dit pas ce que le texte validé donnait.**
- Source : `produit.md`, l. 235 (D-010), « la phrase de la semaine, le dimanche », sans condition ; l. 120. `coherence-d116.md`, bloquant 1 : « on retire ce que la lettre validée donnait ». Le livrable le sait (l. 163 : « Oui » « tient la lettre de D-010 ») mais ne le dit pas au porteur.
- Correction, l. 82, en tête : « Ce que vous avez validé dit seulement : une phrase le dimanche. »
- QCM, option « Oui », description : « C'est le plus proche du texte validé : chaque joueur a sa phrase chaque dimanche. Mais… »

**4. Message, l. 86, et QCM, l. 117 : « 18h doit rester le moment où l'on découvre ses proches. »**
- Source, D-115 point 5 : « Révélation » vaut « aussi dans un cercle de moins de trois membres ou endormi : si le joueur a répondu au texte de la veille, le vote et les auteurs tombent ». « Révélation » s'annonce donc déjà sans proches.
- Correction, message : « Ce mot doit continuer d'annoncer ce qui se révèle à 18h : ses proches, le vote, les auteurs. Pas une phrase sur soi. »
- Correction, QCM : « « Révélation » n'annonce jamais une seule phrase sur soi. »

**5. Message, l. 99, et QCM, l. 140 : « chez les plus fidèles, environ un curseur net sur quatre ».**
- « Les plus fidèles » glisse vers Le Fidèle, un titre (règle 12). La mesure dit « assidu (6 à 7 par semaine) ».
- Dans le QCM, le chiffre n'a pas sa limite, alors que la question doit se lire seule.
- Correction, aux deux endroits : « Mais, d'après des joueurs simulés, chez ceux qui répondent presque chaque jour, environ un curseur net sur quatre ne serait jamais annoncé. »

**6. QCM, l. 126 : « la phrase du dimanche ».**
- La question 1 dit « sa phrase de la semaine ». Les deux noms existent (`produit.md`, l. 70 et 120), mais deux noms dans un même QCM se lisent comme deux choses.
- Correction : « la phrase de la semaine n'en annonce qu'un ».

**7. Partie 4, l. 168 : la lettre proposée pour la voie 1 perd une phrase de la règle 18.**
- Source, `regles.md`, l. 326 : « Un curseur net de centre exactement 1/2 n'y entre pas. »
- Sans elle, une tension nette au milieu resterait « pas encore annoncée », et la phrase n'aurait pas de côté à dire.
- Correction : reprendre cette phrase dans la lettre proposée, ou dire expressément ce qu'elle devient (l. 40 l'évoque comme « bonus », sans l'écrire).

**8. Partie 4, l. 169, et message, l. 97 : « la même nature de donnée, et pas plus » ; « c'est peu de travail ».**
- Ce sont des estimations de Game design seul. Juridique a jugé une autre donnée : « sur quels axes les réponses étaient nettes » (brouillon de D-116, point 4 e).
- Avec la voie 1, trois textes du brouillon deviennent faux : la phrase d'en-tête de l'export (« les tensions sur lesquelles tes réponses étaient nettes »), la ligne de `donnees.md` (« Tensions nettes au dernier dimanche ») et le nom de la clé `tensions_nettes_au_dernier_dimanche`.
- Correction, l. 169 : « À confirmer par Juridique. À réécrire : la phrase d'en-tête de l'export et la ligne de la carte des données de D-116 point 4 e. »
- Correction, message : « L'écran ne change pas. D'après notre estimation, c'est peu de travail. »

**9. Parties 1 et 4 : « Point D ».**
- Le brouillon de D-116 nomme ces points A et B (l. 16, 253 à 277). Correction : « Point B » partout.

**10. Brouillon de D-116 : six lignes à réaligner** (le brouillon de D-116 (scratchpad de la session)).
- L. 255, « Elle est gardée pour le dimanche suivant » : la phrase n'est pas gardée (livrable, l. 14). Écrire : « Rien n'est gardé ce dimanche-là. Grâce au point 4 e, un curseur devenu net sera dit au prochain dimanche où le joueur a une révélation. »
- L. 259, « Il ne pourrait même pas le savoir à 17h55 » : Game design retire cet argument (livrable, l. 20). Le remplacer par le sien : « une phrase sur soi seul ne doit pas déclencher le rendez-vous ».
- L. 261 à 263, « La question, prête (Cohérence) » : périmée. « Rien n'est perdu » est faux, le résumé de la semaine l'est. Y mettre le QCM corrigé.
- L. 275, « Le QCM reste à écrire, avec Game design » : il est écrit.
- L. 342, message d'après coup : « Si un de vos curseurs est devenu net, elle le dit une fois, et une seule. » Le message des deux questions dit que le second n'est jamais annoncé. Écrire : « Si un de vos curseurs est devenu net, elle ne le dit jamais deux fois. »
- L. 256, « seulement un joueur dont tous les cercles dorment… » : la revue du second tour cite quatre cas (« cercle qui dort, jour sans texte, arrivée dans la semaine, départ »), repris par le livrable, l. 11. Accorder les deux listes.

### Remarques

**11.** L. 80 et QCM l. 111, « il n'a pas répondu la veille ». D-115 point 5 dit « au texte de la veille ». Proposé : « il n'a pas répondu au texte de la veille ».

**12.** L. 74, « chaque joueur lit une phrase ». La règle 18, forme 4, prévoit « pas de phrase ce dimanche ». Proposé : « chaque joueur lit, le plus souvent, une phrase sur lui seul ».

**13.** L. 92. La mesure et le brouillon disent « au moins une fois ». Proposé : « environ 6 sur 10 le vivraient au moins une fois dans les trois premiers mois ».

**14.** « Le résumé de sa semaine » n'est pas un mot du projet (`produit.md`, l. 70 : « ton choix le plus marqué de la semaine »). L'exemple l'explique : je le laisse.

**15.** L. 82, « Seul le résumé de cette semaine-là est perdu » n'est vrai qu'avec la voie 1 ou 2 à la seconde question. Le livrable le sait (l. 68) ; le message ne le dit pas. À vous de voir si une phrase vaut sa place.

**16.** La borne basse diffère. Livrable, l. 31 et 184 : « 1,6 % » (profil modéré). Brouillon, l. 273 : « 0 % (réponses au hasard) ». Les deux sont dans la mesure. « Presque personne » couvre les deux ; accorder le brouillon.

**17.** L. 98, « la seconde annonce compte moins » est un avis de Game design, donné comme un fait dans une option non recommandée. Proposé : « pèserait moins, selon nous ».

**18.** Renvois, l. 103. Manquent : D-030 (R2), D-106 point 3 (« rien ne le signale »), `docs/produit.md` l. 70, 120 et 235.

**19.** L'en-tête du fichier date la recopie du 23 décembre, alors que le rapport cite la mesure du 24.

**20.** D-111 point 3 : le cercle du porteur peut s'endormir si le compte de test ne répond pas. Le livrable laisse ce choix à l'orchestrateur (l. 27). C'est exact, et rien n'oblige à l'ajouter.

## Ce qui est fidèle

- Les deux phrases citées, mot pour mot (`produit.md`, l. 70).
- « Nouveau texte » quand rien ne se révèle à ce joueur (D-115 point 5 ; E1).
- Léa : cercle de trois dont deux en pause, donc endormi (D-010 point 3) ; pas de titres (règle 12) ; pas de réponse au texte de la veille, donc rien à 18h.
- Karim : une seule annonce, la plus éloignée de 1/2 ; l'autre jamais dite. La semaine 10 est plausible (20 % des cas, d'après la mesure).
- Voie 1 : la forme 1 passe avant la forme 2, donc pas de résumé ce dimanche-là.
- Voie 2 : un écran par tension, conforme à D-112 point 2.
- « Il reste visible dans Moi, mais rien ne le signale » (règle 19 ; D-106 point 3).
- D-110 point 3 réserve bien les deux points au porteur. D-102 point 3 n'est pas en jeu : rien n'est effacé.

## Lignes rouges (§9)

Passées une par une : aucune n'est touchée. La phrase ne parle que du joueur et n'est vue que de lui. Les chiffres cités viennent de joueurs simulés et vont au seul porteur.

## Hors sources

- Hypothèses raisonnables, laissées : « la grande récompense du portrait » ; « après plusieurs semaines de jeu » (la mesure dit « jamais avant la semaine 5 »).
- À marquer comme estimations : constats 8 et 17. Aucune invention relevée.

## Décisions antérieures touchées

- Règle 18 (D-052 ; R2, D-030) et `produit.md` l. 70, 120 et 235 (D-010) : par les deux options recommandées.
- D-115 point 5 et D-014 : par « Oui » à la première question et par la voie 2.

## Limites de cette relecture

- De `docs/decisions.md`, j'ai lu la tête et D-010, D-082, D-102, D-106 et D-110 à D-115 (jusqu'au bloc « Ne décide pas »). Je n'ai pas relu D-029, D-030 ni D-052 dans le texte : R2 et E1 sont cités d'après `produit.md` et D-115.
- De `docs/projet.md`, le §9 seul. `docs/vision.md` n'est pas relu.
- Non vérifiés : le code et les commits ; la maquette 3.3e et les 244 px ; `lot3-construit.md`. Ce que fait le code est jugé sur les rapports.
- Le bloquant 2 s'appuie sur le test de Lou tel que `lot3-corrections.md` le décrit.
- Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir`, ni rien cherché sous `jeu/textes/`, `docs/essai/` ou `docs/` en entier.
- À tester avec de vraies personnes : le porteur lit-il « curseur devenu net » sans explication ? Le mot n'est pas glosé dans le message.

Fichiers utiles :
- `docs/etape-6/rapports/phrase-semaine-deux-questions-game-design.md`
- le brouillon de D-116 (scratchpad de la session) (l. 9, 253 à 277, 342)
- `docs/etape-6/regles.md` (règle 18, l. 325 à 329)
- `docs/produit.md` (l. 70, 103, 120, 235)
- `docs/decisions.md` (D-110 point 3, l. 999 ; D-115 point 5, l. 1100)
- `docs/etape-6/rapports/lot3-corrections.md` (test de Lou)
- `docs/etape-6/rapports/lot3-questions-game-design.md` (l. 14, Léa)
- `docs/etape-6/rapports/mesure-deux-nettes-meme-semaine.md`
- `docs/etape-6/rapports/coherence-d116.md` (bloquant 1)
