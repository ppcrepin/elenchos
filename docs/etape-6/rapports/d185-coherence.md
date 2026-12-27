<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-185 : la relecture de Cohérence

## Verdict

**Compatible avec réserves**, sauf le second tiret du point 5 (l'alerte), **incompatible tel qu'il est écrit** : un bloquant. Les points 1, 2, 3 et 6 sont fidèles aux trois rapports et au journal, avec des renvois à compléter. Les dates sont justes.

Réponses courtes aux six questions :

1. **Décisions modifiées dites ?** En partie. D-166 point 3 (partie outil) et D-164 point 1 (troisième tiret) sont dits. Six autres ne le sont pas (B1, A1 à A6).
2. **Une décision touchée manque ?** Oui : D-126 « Ne décide pas » (l'alerte), D-125 point 2, la règle 20 (validée par D-052 point 1) et D-044 point 1, D-140 point 1, D-162 point 3, D-164 point 2 (deuxième tiret), D-155 point 1, D-126 point 8 d, D-166 point 3 (règle d'exploitation et vérification avant le socle).
3. **L'alerte est-elle délégable ?** Pas en l'état. Le journal a déjà lu ce cas : un second texte « va au porteur » (B1). Et l'extension est mal nommée : l'exception ouverte est celle de D-125 point 2, décision du porteur ; D-126 point 8 n'en porte qu'une autre, plus étroite.
4. **La limite du point 4 contredit-elle une décision du porteur ?** Pas dans sa lettre : D-164 point 1 est une décision par délégation, et D-166 point 3 avait déjà admis une limite à la même phrase. Mais elle retarde l'application de la règle 20, que le porteur a validée, dans un cas que l'entrée ne nomme pas : l'issue du vote corrigée (A1).
5. **Les dates ?** Justes (détail plus bas). Une ambiguïté sur ce que vise le « jamais » du point 6 (A7).
6. **Lisible sans le code ?** Non sur cinq endroits (mineurs m1 à m5).

## Bloquant

**B1. Point 5, second tiret : l'alerte « import des textes refusé » décidée par délégation.**

- D-185 : « **Étend à ce second motif l'exception de D-126 point 8** pour le seul compte du porteur […] Dit au porteur en une ligne. »
- D-126, « Ne décide pas », ligne 3320 de `docs/decisions.md`, sur un cas identique (la ligne « jours bientot epuises » par la même voie) : « Ce serait un second texte et une raison de plus d'écrire au porteur, au-delà de l'exception qu'il a ouverte pour le seul ménage : **la question va au porteur** ».
- D-126 point 8 a, sur un secours d'UX écarté : il « ajoute une seconde chaîne, au-delà de D-125 point 2 » ; et « la liste fermée des textes (P-05, D-014) gagne **ce seul texte** ».
- D-125 point 2, décision du porteur : « c'est un troisième message, qui ne va qu'au porteur […] La liste fermée des textes (P-05, D-014) gagne un texte. »
- Le rapport des corrections de Back-end le dit lui-même : « L'alerte au porteur est à décider : elle touche D-126. »

Trois défauts : (a) l'entrée renverse la lecture de D-126 sans la citer ; (b) elle étend une décision du porteur (D-125 point 2 : un second texte dans la liste fermée, un second motif d'exception au message unique du §2) en ne nommant que D-126 point 8 ; (c) l'exception de D-126 point 8 est autre chose (D-117 points 5 et 7 a, D-118 point 2).

**Correction recommandée, mot pour mot** (remplace le second tiret) :

> - **Une alerte au porteur « import des textes refusé » est préparée ; elle revient au porteur.** Même compte, même envoi et même marque d'un envoi par jour que l'alerte d'un jour sans ménage (D-125 point 2, D-126 point 8) ; un second texte fixe, sans motif ni valeur, écrit par UX ; une migration (une troisième valeur dans la table qui note les tâches faites chaque jour) ; jamais au premier démarrage d'une base neuve. Elle ajoute un second texte à la liste fermée (P-05, D-014) et un second motif à l'exception que le porteur a ouverte pour le seul ménage (D-125 point 2) : la question lui est posée en QCM, après l'envoi à Apple, avec celle de la ligne « jours bientot epuises », que D-126 (« Ne décide pas ») lui renvoie déjà. S'il dit oui : le code passe par la revue de code, Juridique et le circuit ; l'exception de D-126 point 8 à D-117 points 5 et 7 a et à D-118 point 2 s'étend à ce second texte, pour le seul compte du porteur ; D-126 point 8 d se lit pour le seul texte du ménage (une alerte d'import peut partir après 18h30). D'ici là, la procédure du premier tiret tient seule.

Je n'ai pas vérifié si la question « jours bientot epuises » a été posée ou close depuis D-126 ; à contrôler avant de les joindre.

Si l'orchestrateur maintient la délégation, le minimum est d'écrire : « **Modifie la lecture de D-126, "Ne décide pas" (« la question va au porteur »), et étend D-125 point 2, décision du porteur** », avec la raison pour laquelle ce cas diffère. Je ne vois pas cette raison dans les sources.

## À corriger

**A1. Point 4 : la règle 20 et D-044 point 1 ne sont pas nommés ; le cas de l'issue du vote non plus.**
- `docs/etape-6/regles.md`, règle 20, première puce (validée par D-052 point 1) : « Erreur sur le vote […] une révélation relue après la correction montre le vote corrigé ». Or « l'issue du vote » est l'une des formes citées au point 4 : corriger un vote faux sur un texte servi change la clé.
- De plus, la phrase de D-185 a perdu la condition du rapport. D-185 : « l'outil la rejuge et peut la bloquer, et le serveur refuserait le lot […] Cette correction ne part donc pas ». Rapport des corrections : « **Si le jugement bloque**, rien n'est inscrit, et le serveur refuserait le lot. »
- Correction : « […] change sa clé : l'outil du serveur la rejuge. Si le jugement passe, elle est inscrite et part. S'il bloque, rien n'est inscrit, le serveur refuserait le lot (« registre des entrées en retard »), et cette correction ne part pas tant que la voie ci-dessous n'est pas construite ; le blocage se voit dès l'outil. **Retarde, dans ce seul cas, l'application de la règle 20 (validée par D-052 point 1 ; D-044 point 1), dont la première puce prévoit que la révélation montre le vote corrigé.** L'erratum daté au registre public n'est pas touché. Dit au porteur en une ligne. »
- « Si le jugement passe, elle part » est ma déduction des deux rapports : à confirmer par Back-end. Que l'erratum public ne dépende pas du lot est aussi une hypothèse.

**A2. Point 4 : D-155 point 1 et D-164 point 2 (deuxième tiret) touchés, non nommés.**
- D-164 point 2 : « les outils de Contenu ne bloquent jamais, pour une forme, un texte dont le jour est passé ; ils le signalent, et le serveur tranche. » Ici un outil bloque, pour une forme, un texte dont le jour est passé.
- D-166 point 1 (option B écartée) lisait D-155 point 1 comme excluant de « rejuge[r] un texte sur des fenêtres qui ont vieilli autour de lui » : c'est ce qui arrive au texte servi corrigé.
- Ajouter : « D-164 point 2, deuxième tiret, tient pour les outils de Contenu, qui signalent sans bloquer ; c'est l'outil du serveur qui bloque. D-155 point 1 tient pour un texte qui ne change pas ; dans ce cas, un texte servi est rejugé sur des fenêtres qui ont vieilli, ce que D-166 point 1 lisait comme exclu. »

**A3. Point 5, premier tiret : D-140 point 1, D-048 et D-102 point 3 absents ; début non borné.**
- Lire les journaux chez l'hébergeur est un geste sur son compte (D-102 point 3 ; le rapport de Back-end le dit). Toutes les entrées précédentes rattachent une phrase nouvelle à « ce que borne D-140 point 1 (D-048, D-120 point 2) » (D-163, D-175, D-182 point 2).
- « après chaque version qui touche le lot » vise aussi, à la lettre, la mise en ligne du lundi 28 (elle ajoute le jour 31). Or D-163 ferme ce que le porteur écrit ce jour-là par « Rien d'autre. »
- Ajouter : « S'ajoute, par délégation, à ce que borne D-140 point 1 (D-048, D-120 point 2). Le geste reste demandé au porteur à chaque version (D-102 point 3), et lui est dit dans l'annonce de la première version concernée. Vaut à partir de la version du registre, après la relecture d'Apple : rien ne s'ajoute à ce que le porteur écrit autour de la mise en ligne du lundi 28 (D-163, D-183 point 2). Le code rapporté est un mot d'une liste fermée, sans valeur du lot (D-166 point 3) : ce n'est pas un extrait de journal (D-052 point 3). Répond à D-166 point 3 (« Back-end dit comment l'équipe apprend le refus »). »

**A4. Point 3 : la règle d'exploitation s'ajoute à celle de D-166 point 3, sans le dire.**
- D-166 point 3 : « une règle que l'équipe se donne, par délégation, que le porteur peut lever » ; « S'il s'ouvre le soir même : l'import doit être fini avant 18h, ou la version part après 18h30 ».
- Remplacer la dernière phrase par : « Règle d'exploitation, que l'équipe se donne et que le porteur peut lever ; **s'ajoute à celle de D-166 point 3** : inscrire et mettre en ligne le même jour, et jamais pendant les 24 heures où le jour d'un rang touché est ouvert avec une borne et pas avec l'autre. »

**A5. D-162 point 3 (décision du porteur) : l'essai du jour sauté change de lieu, sans le dire.**
- D-162 point 3 : « Avant toute mise en ligne : […] l'essai du jour sauté sur une copie. » Rapport de Back-end : il « se fait maintenant à l'import […] Le test avec base le couvre. »
- Ajouter au point 6 : « L'essai du jour sauté (D-162 point 3 ; D-164 point 1, les deux passes) se fait à l'import, sur la base de test : lecture de l'équipe, qui tient la base de test pour "une copie". »

**A6. Point 6 : un reste du rapport manque.**
- D-166 point 3 : avant le socle, « on vérifie qu'aucun jour ouvert n'a manqué de texte » par un script de l'historique. Back-end : « le script […] n'existe pas ; il faut l'écrire », avec le 21 décembre.
- Ajouter : « Avant le socle, le script de l'historique (D-166 point 3) reste à écrire ; il se lance avec le 21 décembre, la borne la plus tôt. »

**A7. Point 6 : ce que vise le « jamais », et l'échéance.**
- D-185 : « la version du serveur part avant le lot qui ajoute le jour 32 (D-162 point 2), jamais du jeudi 21 janvier 17h30 au vendredi 22 janvier 18h30 ». Dans le rapport, l'interdit vise la version qui porte le jour 32, et il a une échéance : « il faut donc le mettre en ligne avant le 21 janvier à 17h30 ». D-162 point 2 dit aussi « avec l'« allez-y » du porteur ».
- Par ailleurs D-181 point 6 parle des versions qui partent, pas d'une fusion ; le rapport écrit « Les deux partent après la relecture d'Apple ».
- Remplacer par : « Deux versions, chacune avec l'« allez-y » du porteur (D-162 point 2), aucune pendant la relecture d'Apple (D-181 point 6, D-102 point 2) : le registre seul, puis le lot qui ajoute le jour 32. Ce lot est en ligne avant le jeudi 21 janvier 2027 à 17h30, date prudente, qui précise « vers le 22 janvier » de D-181 point 5. Aucune version qui touche le jour 32 ne part du jeudi 21 janvier 17h30 au vendredi 22 janvier 18h30. »
- Si l'App Store est sorti d'ici là, D-075 cesse et D-054 et D-043 reviennent (feu vert la veille, jamais de 15h à 19h ni le dimanche) : D-166 point 3 demandait de relire sa règle à ce moment. À rappeler d'une ligne.

**A8. Les sources et la ligne d'attribution.**
- Le fichier `docs/etape-6/rapports/c21-registre-sans-premier-jour-revue-de-code.md` ne contient que le complément, recopié deux fois. La revue d'origine et ses cinq constats n'y sont pas. « Aucun bloquant, cinq constats » ne se vérifie que par ce complément ; le contenu des constats, que par le rapport des corrections.
- D-185 : « l'alerte vien[t] de la revue de code […] que la revue lui laissait ». Dans les sources lisibles, l'alerte est une « Proposition » de Back-end (corrections), qui écrit « La décision vous revient, car elle touche D-126 ».
- Correction : déposer la revue d'origine dans le fichier, ou écrire « (revue d'origine non déposée ; son complément) » ; et « l'alerte est une proposition de Back-end (corrections), que Back-end laissait à l'orchestrateur ».

**A9. Point 2 : phrase mal placée et illisible.**
- D-185 : « Précise D-162 point 2 et le garde de la seconde revue. » D'après Back-end, cela concerne le point 1 : « D-162 point 2 précisé : le registre ne garde pas de premier jour » ; « La seconde revue, D6 (le premier jour gardé au registre) : elle ne vaut plus que pour la forme datée ».
- Déplacer à la fin du point 1 : « **Précise D-162 point 2** : le registre ne garde pas de premier jour. Le constat D6 de la seconde revue de code (D-166), qui faisait garder le premier jour au registre, ne vaut plus que pour un registre daté. »
- Au point 2, citer la lettre modifiée de D-166 point 3 : « ("la note « jour ouvert sans ligne » fait échouer l'outil" ; "l'outil tient pour servi un texte qui a sa ligne et dont le jour est ouvert") ».

## Mineur

- **m1.** Première occurrence de « l'outil » : écrire « l'outil du serveur (celui qui écrit le registre, D-162 point 2) ». Le point 6 parle ensuite de « l'outil de Contenu » ; les deux se confondent.
- **m2.** Point 1 : remplacer « Il porte `"premierJour": null` » par « Il ne garde plus de premier jour (dans le fichier : `"premierJour": null`) » ; « Aucune migration » devient « Aucune migration pour le registre » (le point 5 en prévoit une).
- **m3.** Point 3 : gloser à la première mention. « C26 (un vote antérieur au jour où le texte s'ouvre, D-181 point 3) » ; C27, d'après le rapport, l'âge du vote (18 et 30 mois) : à faire confirmer par Back-end.
- **m4.** Point 4 : « sa clé » sans définition. Proposer « sa clé (ce qui, dans le registre, reconnaît le texte et ses formes) » ; définition à confirmer par Back-end.
- **m5.** Point 5 : « une troisième valeur de la table des tâches du jour » : voir la formule de B1.
- **m6.** Ajouter l'année : « jeudi 21 janvier 2027 », une fois par point.
- **m7.** Ajouter une ligne « Tiennent », comme D-164 et D-166 : « D-155 point 1 (sauf le cas du point 4), D-162 points 1 et 2, D-164 point 1 au serveur, D-182 point 1, D-102 points 2 et 3, D-048, D-052 point 3. Le calcul du portrait n'est pas touché (D-126 point 5 e ne joue pas). » Le rapport de Back-end confirme : rien dans `portrait.ts`.
- **m8.** Ligne finale : « Relectures […] en cours » à remplacer par les rapports et verdicts.
- **m9.** Point 3 : dire la condition des bornes, que le rapport pose en limite : « Elles ne valent que si le premier jour est bien le 21 ou le 22 (D-182 point 1). »

## Ce qui est fidèle

- **Dates.** Le 27 décembre 2026 est un dimanche (D-163, D-183) : le 21 janvier 2027 est un jeudi, le 22 un vendredi. Jour 32 = premier jour plus 31 : 21 janvier avec le 21 décembre, 22 janvier avec le 22 ; cohérent avec D-163 (« le jour 31 […] ouvre le 21 janvier » avec le 22). La note va de 18h à 18h ; l'interdit, de 17h30 à 18h30, reprend D-102 point 2 et le rapport de Back-end.
- **Point 1** : conforme au rapport de Back-end et à D-164 point 2 (« toute différence bloque »).
- **Point 2** : « Modifie D-166 point 3 pour sa partie outil » est dit ; « D-164 point 1 tient au serveur » est exact.
- **Point 3** : bornes, C26 et C27, texte sauté, note : conformes aux corrections. D-182 point 1 bien cité.
- **Point 4** : « D-164 point 1, troisième tiret, n'est pas tenu dans ce cas » est dit franchement.
- **D-052 point 3** et **D-166 point 3** (le jeu garde le lot précédent) : cités à bon droit.
- **Lignes rouges** : rien ne sort d'un cercle ; le texte de l'alerte est fixe, « sans motif ni valeur », et ne va qu'au porteur. Aucune touchée, sous la réserve des limites.
- **Vocabulaire du jeu** : rien à signaler ; l'entrée ne parle pas aux joueurs.

## Décisions antérieures touchées par cette relecture

Aucune modifiée par moi. Signalées : D-125 point 2, D-126 (« Ne décide pas » et point 8 d), règle 20 et D-052 point 1, D-044 point 1, D-140 point 1, D-048, D-102 point 3, D-155 point 1, D-162 point 3, D-164 point 2, D-166 point 3, D-181 points 5 et 6, D-163 et D-183 point 2.

## Limites

- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, ni `docs/vision.md`, faute de temps : seulement D-052 point 3, D-102, D-125, D-126 (état, lecture de l'équipe, point 8, une ligne de « Ne décide pas »), D-155 point 1, D-162 à D-166, D-181 à D-185, et la règle 20 de `docs/etape-6/regles.md`. Le §9 n'a pas été repassé ligne à ligne.
- D-044 point 1, D-048, D-140 point 1, D-130 point 3 et D-131 point 2 sont cités d'après des extraits ou d'autres entrées, pas lus en entier.
- La revue de code d'origine n'est pas dans son fichier : ses cinq constats ne sont connus que par le rapport des corrections.
- Je n'ai lu ni le code, ni `jeu/textes/FORMAT.md`, ni le pas-à-pas : « comme le prévoit déjà le pas-à-pas » (le code après « erreur ») n'est pas vérifié.
- Deux déductions à confirmer par Back-end : une correction dont le jugement passe part bien ; le sens exact de « clé » et de C27.
- La date de l'entrée (28 décembre) n'est pas vérifiable par moi ; elle suit D-183 et D-184 (27 au soir), ce qui est plausible.
- Rien ici ne demande un essai avec de vraies personnes, sauf le texte de l'alerte, si elle est retenue (D-126 le prévoyait pour celle du ménage).
