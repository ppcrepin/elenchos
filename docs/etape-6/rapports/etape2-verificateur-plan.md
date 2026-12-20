## VERDICT

**OK avec corrections.** Le QCM de la voie rapide peut partir au porteur une fois les corrections 2, 4, 5, 6 et 7 appliquées. Deux points (corrections 1 et 3) retournent aux spécialistes avant la vague 2 et avant toute demande de ratification de l'arbitrage B ; ils ne bloquent pas le QCM.

Raison principale : la comparaison des deux pistes est honnête sur le fond, mais elle sous-dit un risque d'Apple, et l'arbitrage B laisse sans réponse la question des textes que le porteur jouera avant ses amis.

## NOTES DE CLARTÉ

- **« En bref » de `plan-etape2.md` : 6/10.** La liste de ce qui se construit est claire ; le paragraphe de durée et les points 1 et 6 portent trop d'idées et du jargon d'équipe (« chemin le plus long », « D-065, point 3 », « partie 4.2, travail 2-10 »).
- **« En bref » de `voie-rapide.md` : 7/10.** Il se lit en une fois ; la puce du coût est lourde, et il manque un risque.

## Les huit contrôles

**1. Exactitude.**
- Additions justes : 45 à 62 jours ; 8 à 13 semaines ; 65 à 95 € et 50 à 70 € ; 70 à 100 € et 55 à 75 € ; écart de 15 à 25 €.
- Faits fidèles : citation de D-062, 26 € par mois et 30 jours gratuits (D-069), domaine à 6 €, 110 € de D-069, dates d'octobre du plan.
- Trois chiffres ne tiennent pas : le plancher de 17 jours (correction 4), l'attente d'Apple raccourcie (correction 2), la somme « 8 à 12 » qui fait 8 à 12,5 (mineur).
- Non contrôlé : l'état du code (38 tables, routes restantes), les règles d'Apple citées.

**2. Décisions modifiées.**
- Dites correctement : D-062 point 1, le plan lancé par D-064, D-065 point 3, D-068, D-060 point 2, les règles 14 et 20.
- Manque : D-043 point 2 (« le porteur valide en jouant ») pour les mises à jour de la voie rapide (correction 3).

**3. Décisions écartées réintroduites.** Rien à signaler. La voie rapide dit elle-même qu'elle n'est pas un retour à D-058.

**4. Lignes rouges.** Rien à signaler d'après les décisions : cercles cloisonnés, avis du cercle jamais additionné, aucun classement ni pourcentage. Je n'ai pas relu `docs/projet.md` §9 cette fois.

**5. Sur-promesses.**
- « Rien ne sera perdu » (`voie-rapide.md`, l. 38 et 90) contredit la partie 4.4, qui admet qu'une erreur de mise à jour peut abîmer les réponses. Voir la correction 8.
- Le gain est présenté avec un calcul favorable à la voie rapide (correction 2).

**6. Clarté.** Voir les notes et les corrections 6 et 7.

**7. Format.** QCM conforme : trois options, la recommandée en premier, contexte avant. L'option recommandée ne dit pas son prix, alors que les deux autres le disent (correction 5).

**8. Niveau d'exigence.**
- Circuit respecté pour les spécialistes (Back-end, Front-end, Game design, puis Cohérence).
- Contenu n'a pas contribué, alors que le lot de textes est la limite la plus dure des deux pistes (correction 1).
- Piste qu'un praticien examinerait, à soumettre à Back-end et Front-end, non vérifiée : même en voie rapide, envoyer la première fabrication à Apple dès la fin de l'étape 2 de base, puis faire les six travaux ajoutés pendant la relecture. Apple ne relit en entier que la première fabrication d'une version. Cela garderait la marge du plan et pourrait gagner jusqu'à une semaine. La phrase « La version relue doit alors être celle qu'ils joueront » (`plan-etape2.md`, l. 308) n'est pas démontrée.

## Les arbitrages A et B tiennent-ils les garanties ?

- **A tient.** Aucune décision du porteur n'est modifiée, la condition « membres présents avant la fermeture » est dite et testée, et le module ne touche que les cercles marqués.
- **B tient sur le cloisonnement et sur D-048.**
  - Le cercle est neuf à chaque ouverture, jamais partagé, sans invitation ni total.
  - Les réponses du porteur sont traitées comme des données de joueur, qu'aucun agent ne voit.
  - La carte s'affiche avant sa première réponse.
  - Aucune donnée réelle d'un autre n'y entre.
- **B ne tient pas sur deux points de fond** : les textes joués avant les amis (correction 1) et la vérification du long terme en voie rapide (correction 3).
- **Calendrier de ratification.** Le porteur entre dans un cercle de démonstration dès la vague 2, et efface son compte en vague 4. La ratification doit donc venir avant la vague 2, une fois les corrections 1 et 3 réglées, et non « au prochain point d'étape » sans date.

## CORRECTIONS PROPOSÉES (les plus graves d'abord)

**1. Les textes joués en ligne avant les amis : aucune réponse dans les sources lues.** Retour à Contenu, Game design et Back-end.
- Fichiers : `plan-etape2.md`, l. 129 à 131 (2-1), l. 215 à 220 (2-10, B), l. 346 ; `voie-rapide.md`, l. 114.
- Problème :
  - En ligne, le serveur refuse un lot `provisoire` ou `exemple` (`jeu/textes/FORMAT.md`, C31). Le porteur, dès la vague 2, et le relecteur d'Apple jouent donc le vrai lot, et le calendrier tourne avant les amis.
  - Si le calendrier repart de zéro pour les amis, le porteur rejoue des textes dont il connaît déjà le vote et les auteurs. Cela va contre l'esprit de D-070 point 2 (« il jouera ») et de D-037.
  - Si le calendrier ne repart pas, deux à huit semaines de textes sont consommées avant le premier ami. Les « 34 textes » de la voie rapide deviennent faux.
  - Le travail 2-1 suppose en outre un lot final en ligne dès la vague 2, alors que son état est « inconnu de ce plan ».
- Texte à ajouter dans `plan-etape2.md`, partie 11 :
  « **Quels textes sont joués en ligne avant vos amis n'est pas tranché.** En ligne, le serveur n'accepte qu'un lot final (C31) : vous, puis le relecteur d'Apple, joueriez donc les vrais textes avant vos amis. Trois voies, à trancher par Contenu, Game design et Back-end avant la vague 2 : (a) un petit lot à part pour l'étape 2 et les cercles de démonstration, par exemple les textes des deux essais, que vous avez déjà joués (hypothèse, à confirmer par Contenu) ; (b) le calendrier repart de zéro à l'arrivée de vos amis, et vous rejouez des textes déjà vus ; (c) le calendrier continue, et le lot s'allonge d'autant. Tant que ce n'est pas tranché, l'arbitrage B n'est pas présenté à ratification. »
- Texte à ajouter dans `voie-rapide.md`, à la fin de la l. 114 :
  « Ce compte ne tient pas les textes que vous et le relecteur d'Apple aurez joués avant vos amis : ce point n'est pas encore tranché (`plan-etape2.md`, partie 11). »

**2. `voie-rapide.md`, l. 53 à 58 et l. 82 à 83 : l'attente d'Apple est raccourcie sans raison, et le risque principal n'est pas dit.**
- Problème :
  - Dans le plan actuel, la relecture complète d'Apple (celle de la règle 5.1.1 (ix)) se fait pendant l'étape 3, hors du chemin. L'étape 5 n'attend qu'une fabrication suivante, « souvent pas relue ».
  - Dans la voie rapide, cette relecture complète est sur le chemin des amis. Lui donner moins de temps (« une demi-semaine à une semaine et demie ») que l'étape 5 du plan (« 1 à 2 semaines ») est un biais.
  - La phrase de la l. 58 est illogique : la lenteur de l'équipe pendant le test ne change pas la date d'entrée des amis.
- L. 53, colonne « La voie rapide » : « 1 à 2 semaines (ici, c'est la relecture complète d'Apple qui est sur le chemin) ».
- L. 54 : « **6 à 9 semaines** ». Les dates des l. 55 et 56 et les coûts restent justes avec ce chiffre.
- L. 58, remplacer par : « **Le gain est de 2 à 4 semaines, environ 3.** Il suppose qu'Apple accepte la première version sans aller-retour. »
- L. 83, ajouter : « Dans le plan, la relecture complète d'Apple se fait pendant qu'on construit le portrait : un refus ou une demande de correction laisse trois à cinq semaines pour réagir. Avec la voie rapide, elle est sur le chemin de vos amis : chaque jour d'aller-retour avec Apple retarde leur entrée, et un refus efface le gain. »
- « En bref », l. 11 à 15, ajouter un cinquième risque : « 5. La première relecture d'Apple, la plus incertaine, se trouve sur le chemin de vos amis : si Apple demande des corrections, le gain fond. »

**3. La vérification du long terme par le porteur en voie rapide se contredit.** Retour à Game design et Back-end.
- Fichiers : `plan-etape2.md`, l. 323, contre l. 219 et l. 317 ; `voie-rapide.md`, partie 5.
- Problème :
  - La l. 323 promet « le cercle inventé vieux de trois mois pour votre vérification » pendant le test.
  - L'arbitrage B (point 4) efface tout compte du porteur en démonstration le jour du premier lien de créateur. Le travail 2-18 vide la base de ce qui est inventé. L'outil des joueurs inventés refuse de tourner en ligne (P-19).
  - Rien ne dit donc comment le porteur valide en jouant (D-043, point 2) le portrait avant qu'il arrive chez ses amis.
- `plan-etape2.md`, l. 323, remplacer la fin par : « … et votre vérification du portrait avant chaque mise à jour. Comment vous la faites alors que vos amis jouent n'est pas tranché : un nouveau cercle de démonstration demanderait d'étendre encore l'arbitrage B (Game design et Back-end, avant la première mise à jour). »
- `voie-rapide.md`, tableau de la partie 5, ligne à ajouter : « D-043, point 2 (vous validez en jouant) | À régler : la façon dont vous jouez le portrait avant vos amis n'est pas encore fixée (`plan-etape2.md`, partie 9). »

**4. `plan-etape2.md`, l. 22 et l. 104 : le plancher de 17 jours ne sort pas du tableau.**
- Problème :
  - Avec la formule écrite l. 104, le tableau 4.1 donne 21 à 29 jours ; 19 à 27 si 2-8 et 2-10 vont de front.
  - Par les dépendances (2-0, 2-1, 2-2, 2-3, 2-9, 2-12) : 20 à 29 jours.
  - La vague 1 (jours 3 à 10) ne peut pas contenir 2-1, puis 2-2, puis 2-3 à la suite (11 jours au moins).
  - Les deux fichiers ne disent pas la même durée : « 4 à 5, peut-être 6 » ici, « 4 à 6 » dans `voie-rapide.md`.
- L. 104 : « **Au calendrier : 4 à 6 semaines** […] : 19 à 29 jours ouvrés. »
- L. 246 : « au milieu de la fourchette de 19 à 29 jours ; indicatif ».
- L. 22 : voir la correction 6.

**5. `voie-rapide.md`, l. 164 : l'option recommandée du QCM ne dit pas son prix.** Texte dans le QCM ci-dessous.

**6. `plan-etape2.md`, « En bref » : trois passages à alléger.**
- L. 22, remplacer le paragraphe jusqu'à « Quatre choses » par :
  « **Durée : 4 à 6 semaines, puis la relecture d'Apple** (un à deux jours en général, de mémoire ; davantage si Apple demande des corrections). Le plan disait 3 à 4 semaines : le détail des travaux en demande plus. Notre confiance est moyenne à basse : ce n'est pas un engagement. Quatre choses peuvent faire glisser : »
- L. 29, remplacer par :
  « 1. **D'abord, finir les gestes de l'étape 1** (guide `pas-a-pas-etape1.md`). D'après le dépôt, l'hébergeur n'est probablement pas encore ouvert, et aucune version n'est arrivée sur votre iPhone. **Le plus urgent est la partie Apple (environ 40 minutes)** : vous y demandez un accès qu'Apple accorde sans délai connu. Sans lui, rien ne part sur votre iPhone. »
  (Le guide dit « environ 40 minutes », pas 35.)
- L. 34, remplacer par :
  « 6. Jouer sur votre iPhone, à chaque point d'étape, dans un cercle de proches inventés, du même genre que celui du relecteur d'Apple. L'équipe a fait pour cela deux choix qui touchent vos décisions (D-065, D-068) ; elle vous les présentera pour confirmation avant que vous commenciez à y jouer. »
- L. 28 : dire ce que comptent les « 4 heures » : « (environ 4 heures sur toute l'étape, gestes de l'étape 1 compris, plus… ».
- L. 37, après la phrase sur le domaine : « sauf si vous retenez la voie rapide : il s'achète alors à la fin de l'étape (environ 6 €, présenté avant). »

**7. `voie-rapide.md`, « En bref », l. 8 et l. 9.**
- L. 8 : « **Ce qu'on gagne : 2 à 4 semaines, environ 3.** » Le reste est inchangé.
- L. 9, remplacer par : « **Ce que ça coûte : rien de plus.** Plutôt 15 à 25 € de moins d'hébergement, parce que le test finit plus tôt. En contrepartie, le jeu entier n'est joué que les quatre à cinq dernières semaines du test, au lieu de huit. »

**8. `voie-rapide.md`, l. 38 et l. 90 : « Rien ne sera perdu ».**
- Remplacer par : « Sauf erreur de mise à jour (partie 4.4), rien n'est perdu. »

**9. Mineurs.**
- `plan-etape2.md`, l. 319 : « 8 à 12 jours » ; la somme des six travaux fait 8 à 12,5. Écrire « 8 à 13 ».
- `plan-etape2.md`, l. 213, et partie 10 : remplacer « au point d'étape suivant » par « avant la vague 2 ».

## TEXTE EXACT DU QCM À POSER

Contexte, dit avant le clic :
« Avec D-070, nous vous avions annoncé une piste : faire entrer vos amis dès que le cœur du jeu est prêt (l'entrée, la journée, la révélation de 18h, les titres du dimanche), et livrer le reste par mises à jour pendant le test. Elle est chiffrée dans `docs/etape-6/voie-rapide.md`. Elle revient en partie sur votre décision D-062 (« un test du jeu, c'est un test du jeu en entier ») : c'est donc à vous de choisir. Aucune des trois réponses ne demande de dépense nouvelle. »

- **Question :** « Quand vos amis entrent-ils dans le jeu ? »
- **En-tête :** « Vos amis »
- **Option 1 — « Dès que le cœur du jeu est prêt (Recommandé) »** : « Vos amis entrent 2 à 4 semaines plus tôt, et vous savez plus tôt si deviner de vrais proches plaît. En échange, ils jouent trois ou quatre semaines sans le portrait complet ni l'écran d'un proche, rencontrent plus de défauts, et la relecture d'Apple peut manger le gain. »
- **Option 2 — « Quand tout le jeu est prêt, comme prévu »** : « Le jeu entier dès le premier jour, comme le dit D-062, et mieux vérifié. Vos amis entrent 2 à 4 semaines plus tard. »
- **Option 3 — « En deux temps »** : « Un ou deux cercles dès que le cœur est prêt, les autres avec le jeu entier. On apprend tôt avec peu d'amis exposés aux défauts ; le test ne finit pas plus tôt et coûte comme le plan prévu. Revient aussi sur D-062 pour ces premiers cercles. »

Ne pas joindre de question de ratification des arbitrages A et B à cet envoi : B doit d'abord revenir des spécialistes (corrections 1 et 3).

## CE QUI EST CORRECT (à ne pas retoucher)

- La liste « Ce que l'étape 2 construit » et « Ce qui vient après » du « En bref » du plan.
- Les tableaux de coût et leurs hypothèses (`voie-rapide.md`, partie 3).
- La partie 4 sur ce que le test mesure moins bien, les mises à jour avec de vraies réponses et la charge du porteur : honnête.
- Le tableau des décisions touchées (partie 5), sauf la ligne à ajouter.
- Les six garde-fous et la phrase « Nous recommanderions le plan actuel si… ».
- L'arbitrage A, tel qu'écrit.
- Les parties 7 et 8 du plan (ce que seul l'iPhone prouve, la relecture d'Apple).

## Décisions antérieures touchées par cette relecture

Aucune. Je n'ai modifié aucun fichier.

## Limites et doutes

- Je n'ai pas relu `docs/projet.md` ni `docs/vision.md`, et je n'ai lu `plan-jeu-entier-equipe.md`, `donnees.md`, `CONTRAT.md` et `FORMAT.md` que par extraits.
- La correction 1 repose sur ce que j'ai lu : C31 et l'absence de toute mention d'un lot à part. Je n'ai ouvert aucun dossier caché. Si un texte que je n'ai pas lu règle déjà la question, elle se réduit à une phrase de renvoi.
- La piste « envoyer à Apple avant les six travaux ajoutés » est une hypothèse, à faire juger par Back-end et Front-end.
- Je partage une partie des angles morts des auteurs sur les durées : aucune n'est mesurée.
- À observer avec de vraies personnes : rien de plus que ce que les deux documents listent déjà.

## Fichiers

- /home/user/elenchos/docs/etape-6/plan-etape2.md
- /home/user/elenchos/docs/etape-6/voie-rapide.md
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/plan-jeu-entier.md
- /home/user/elenchos/docs/etape-6/plan-jeu-entier-equipe.md
- /home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md
- /home/user/elenchos/docs/etape-6/donnees.md
- /home/user/elenchos/jeu/CONTRAT.md
- /home/user/elenchos/jeu/textes/FORMAT.md
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/etape2-coherence-plan.md
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/etape2-plan-corrections.md