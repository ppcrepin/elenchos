<!--  proches:Rapport de Cohérence (proches avant ou à la sortie), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : proches avant ou à la sortie

**VERDICT : Compatible avec réserves.** La décision modifiée est nommée et citée exactement. Les dates et le prix sont ceux des sources. Les QCM sont au format. Sept corrections, dont deux à faire avant l'envoi (constats 1 et 2).

Livrable relu : `/home/user/elenchos/docs/etape-6/proches-avant-ou-a-la-sortie.md`. Sources : `/home/user/elenchos/docs/decisions.md` (D-062, D-063, D-075, D-078, D-082, D-083, intitulé de D-094), `/home/user/elenchos/docs/etape-6/chemin-app-store.md`, `/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`.

## Décisions modifiées

**Signalée, et exacte.** D-083 point 2 : la citation du chapeau est mot pour mot celle du journal. Le message le dit au porteur en clair (« votre décision du 22 décembre : faire jouer 3 à 5 proches par TestFlight, avant l'App Store »). « D-075 point 1 redevient vrai pour TestFlight » est juste : D-083 point 2 l'avait modifié sur ce seul point. D-063 est appliqué : le montant est dans l'option.

**1. Non signalée : D-078 point 3, et la phrase du chapeau est inexacte.**
- Livrable (chapeau) : « les préalables d'avant la première invitation (page « si les données fuient », information des testeurs, vidéo, essai de la coupure) ne sont plus pressés par TestFlight ; ils redeviennent des préalables de la sortie. »
- Sources : D-078 point 3, « à essayer une fois, avant la première invitation d'un proche et en tout cas avant l'envoi à l'App Store ». `chemin-app-store.md`, 1.7 et 3.3 : la page et la coupure conditionnent l'envoi du 26, et la consigne « vaut aussi pour le père dans Chrome », qui peut entrer avant la sortie.
- Ces préalables restent donc dus avant l'envoi, pas avant la sortie, et avant la première invitation du père. Seule l'information des testeurs dans TestFlight tombe.
- Correction : « …ne sont plus pressés par TestFlight. La page, l'essai de la coupure et la vidéo restent dus avant l'envoi à l'App Store (D-078 point 3 ; pas-à-pas App Store, 1.7 et partie 3), et avant la première invitation du père dans Chrome. L'information des testeurs dans TestFlight n'a plus d'objet. »
- Même correction dans « Après les réponses », première puce.

**2. Dans le message, la ligne « il resterait encore quelques pièces » compte comme coût de l'option ce qui reste dû dans les deux cas.**
- Livrable : « Et il resterait encore quelques pièces à préparer avant de les inviter, dont une question pour vous. »
- Source : la question de la page « si les données fuient » est due de toute façon avant l'envoi (D-078, à ratifier ; `chemin-app-store.md`, 1.7).
- Correction : « Et quelques pièces, dues de toute façon avant l'envoi à l'App Store, deviendraient urgentes, dont une question pour vous. »

**3. À mentionner dans l'entrée du journal, pas dans le message.** D-083 point 2 « reprend en partie D-062 point 2 » : avec « À la sortie », cette reprise tombe aussi. Ses conséquences tombent avec elle : le geste 5.6 dans le premier pas-à-pas (le livrable le dit) et « la commande Scalingo est avancée » (elle reste utile, le livrable le dit). D-075 point 2 n'est pas touché.

## Durées, dates, prix

**4. Durées : un écart de quatre minutes.**
- Livrable : partie 1 « environ 15 minutes » ; parties 2 et 3 « environ 20 minutes de plus ».
- Source (guide, message) : 3 + 15 + 10 + 6, annoncé « environ 35 minutes ». Les parties 2 et 3 font 16 minutes. Les 3 minutes d'« Avant de commencer » vont avec la partie 1.
- Correction : « Environ 15 minutes, après 3 minutes de vérifications » et « environ un quart d'heure de plus ». Les options de la question 1 (« 15 minutes », « 35 minutes ») peuvent rester.

**5. Dates : fidèles, mais il manque la troisième borne.**
- Livrable : « au plus tôt le 28 décembre, plus probablement entre le 29 et le 31 ».
- Source (`chemin-app-store.md`, point 2 du résumé) : « …et début janvier si Apple demande une correction. […] Ce n'est pas un engagement. »
- Correction : ajouter « , et début janvier si Apple demande une correction ».

**Prix : fidèle.** « 0 € pendant l'essai gratuit », « moins d'un centime après », une reprise si le lien se perd, deux commandes après la sortie : tout vient du guide, parties 4 et 6. Le refus (« ne sert plus, même pour vous ») est fidèle au guide ; le guide ajoute « d'après l'aide d'Apple », à reprendre si vous voulez garder la source visible.

## D-082

Conforme : aucun code de décision dans le corps, renvois à la fin, QCM après « j'ai lu ».

**6. Deux manques.**
- Le message ne dit pas d'où vient la question 2 : les « deux commandes après la sortie » n'y figurent pas. Ajouter après la phrase du prix : « Deux commandes du même genre viendront après la sortie, au même prix. »
- Il ne finit pas par l'invitation à dire « j'ai lu », comme le guide. Ajouter : « Dites-moi quand vous avez lu : je vous pose alors deux questions. »
- « Ce choix revient sur… » est ambigu après deux paragraphes sur le test seul. Correction : « Attendre la sortie revient sur votre décision du 22 décembre… »

**7. Le proche qui attend déjà.**
- Le guide envoyé lui dit : « Le moment venu, vous lui enverrez un lien TestFlight ». Avec « À la sortie », c'est faux, et son invitation de 7 jours sera sans doute périmée.
- Correction, une ligne dans le message : « Votre proche qui attend installera Elenchos depuis l'App Store à la sortie. Vous lui renverrez une invitation. »

## Format des QCM

Conforme : 2 options chacune, la recommandée en premier avec « (Recommandé) », une ligne de justification, en-têtes de 7 et 8 signes.

Une retouche : la question 2 dit « la commande » au singulier, alors que l'accord couvre le lien, ses reprises et deux commandes après la sortie (guide, partie 6). Correction : « D'accord pour les commandes Scalingo du lien : celle d'aujourd'hui, puis deux après la sortie ? »

## Contradictions internes, hors sources

- Aucune contradiction interne.
- « Après les réponses » ne liste pas les documents d'équipe que « À la sortie » rend faux : `chemin-app-store.md` (point 4 du résumé, 4.1, gestes 5, 18 et 19, voie P), qui recommande aujourd'hui l'inverse, et `prochaines-etapes-famille.md`. À ajouter, en nommant ce renversement d'une recommandation d'équipe du même jour.
- Pour « Avant la sortie », reprendre les deux inscriptions au journal prévues par le guide (partie 6) : la lecture « pas d'« allez-y » pour demander la relecture », et l'invitation partie avant les préalables.

## Limites

- Passe courte. Je n'ai pas ouvert les deux rapports de Back-end sur le cercle de démonstration. « Quatre joueurs inventés » est confirmé par les notes pour Apple ; « révélation de 18h comprise » et les conditions du test seul ne sont pas recoupés.
- Je n'ai pas relu `docs/projet.md` ni le journal en entier, seulement les entrées demandées.
- Un risque à faire regarder par Back-end ou UX : pendant le test seul, le porteur est déconnecté de son vrai compte. Or l'envoi du 26 dépend de ses réponses du 24 et du 25 avant 18h, sur son vrai compte (`chemin-app-store.md`, point 1 du résumé). Le futur guide du test seul devra le dire.
