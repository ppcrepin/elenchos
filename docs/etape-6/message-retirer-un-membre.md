<!-- Version corrigée par l'orchestrateur (nuit du 27 au 28 décembre 2026), d'après le brouillon d'UX, la relecture de Cohérence (compatible avec réserves), le verdict du Vérificateur (OK avec corrections), les six réponses de Game design, les quatre réponses de Juridique et la lecture du code par Back-end. À envoyer après l'envoi à Apple ; le QCM suit le « j'ai lu ».

Ce qui a changé, et qui l'a demandé :
- Passe finale du Vérificateur (`rapports/retirer-un-membre-verificateur-passe-finale.md`, OK avec corrections) : M1 à M11 appliquées, P1 à P5 dans la proposition. « Après la sortie » est retiré de la phrase du défaut, faute de source pour cette date. Cohérence confirme que l'annulation d'une invitation est délégable (`rapports/retirer-un-membre-coherence-derniere.md`, compatible avec réserves : R1 à R4 appliquées).
- La règle vient d'abord, en une phrase (Vérificateur C2). « Elle peut le deviner » (Vérificateur C3). « Ces choix sont les nôtres » (Cohérence C5). « Pour ce qu'il a répondu » (Cohérence C8).
- Le droit qui passe quand le créateur n'est plus là sort des choix faits et devient une quatrième question (Cohérence B4 ; Game design retire sa suggestion d'en faire un choix fait).
- Le moment : la forme selon l'ancienneté, proposée par le Vérificateur, passe en premier et devient la recommandation (Game design la recommande et retire son « au 18h pour tous » ; Juridique la préfère).
- Une fuite fermée : retirer quelqu'un valide, telle qu'elle est, la partie du jour du créateur dans ce cercle, sinon il apprendrait une réponse avant 18h (Cohérence B2 ; parade de Game design). Seulement quand le départ est immédiat (Juridique ; Game design s'y range).
- Un retrait au plus par 24 heures, pour qu'on ne voie jamais plusieurs départs le soir d'une révélation (Game design ; Juridique sans objection).
- « S'annule sans que rien ne se voie dans le jeu », et non « sans que personne le sache » : la demande figure dans le fichier « Emporter mes données » du membre visé (Juridique).
- Les questions 2 et 3 reprennent les mots de Cohérence (C2, B3) : chaque option dit son coût, et la question 3 nomme ce qui est effacé dans tous les cas.
- L'annulation d'une invitation pas encore utilisée entre dans les choix de l'équipe (point 6 de l'avis d'UX ; Game design et Juridique : utile et délégable ; Cohérence confirme).
- « Rien n'est encore testé avec de vraies personnes » (Vérificateur C5).

Désaccords, et ce qui est retenu :
- Le moment. UX : tout de suite. Game design : d'abord au 18h pour tous, puis selon l'ancienneté. Juridique : d'abord « comme Quitter » sous réserve, puis selon l'ancienneté. Retenu : selon l'ancienneté, recommandée ; « tout de suite » reste la seconde option.
- La validation de la partie dans la branche différée. Game design : d'abord dans les deux cas, puis rangé à Juridique (complément de `rapports/depart-en-journee-game-design.md`). Juridique : seulement si le départ est immédiat (dans la branche différée, le membre sort à la fermeture, il n'y a rien à protéger, et une demande annulée figerait la partie pour rien). Retenu : Juridique.
- Le retour. Juridique : par toute invitation, sans liste. Game design : seulement par le créateur. Inchangé : le porteur choisit.

Ce que la lecture du code ajoute (Back-end) : un départ en journée peut resservir la réponse du partant dans un autre cercle commun, à quelqu'un qui l'a déjà vue. Le défaut existe déjà pour « Quitter » ; la validation ne le ferme pas. Il est à corriger avant le retrait, et pour « Quitter » aussi (un test le confirme). La branche différée coûte plus cher à construire : elle demande un calcul à 18h pile, que le serveur évite aujourd'hui.
-->

# Message au porteur : retirer un membre

Vous voulez que le créateur d'un cercle puisse en retirer quelqu'un, après la sortie. C'est faisable. Voici la règle que nous proposons.

**Le créateur peut retirer un membre. Ce membre sort du cercle comme s'il l'avait quitté, et lui seul en est prévenu.**

Le geste est dans les Réglages, sous « Quitter ». Il n'est jamais près des réponses.
Le créateur choisit la personne, puis confirme sur un écran qui dit ce qui va se passer.
Pour le reste du cercle, c'est un départ ordinaire : un visage en moins, sans message.
La personne retirée l'apprend en ouvrant le jeu, une seule fois, sans notification.
On ne lui dit ni qui, ni pourquoi. Elle peut le deviner : une seule personne a ce droit.
Elle garde son compte, ses réponses, son portrait et ses autres cercles.
On ne peut retirer qu'une personne par 24 heures : le créateur ne peut pas en retirer plusieurs le soir d'une même révélation.
Si le membre sort tout de suite, la partie du jour du créateur dans ce cercle, s'il l'a commencée, est validée telle qu'elle est : il ne doit pas pouvoir se servir du retrait pour deviner.
Celui qui invite pourra aussi annuler son lien d'invitation tant que personne n'est entré : c'est le meilleur moyen d'éviter qu'un inconnu entre.
Ces choix sont les nôtres. Vous pouvez revenir sur chacun.

Le risque principal : qu'on retire quelqu'un pour ce qu'il a répondu.
Chacun répondrait alors pour plaire.
Nos choix éloignent ce risque, sans l'empêcher.

Quatre points vous reviennent.
Le moment : la personne sort tout de suite si elle est arrivée depuis moins d'une semaine, sinon au 18h suivant, avec le droit d'annuler jusque-là ; ou tout de suite dans tous les cas.
Le retour : elle revient par n'importe quelle invitation, ou seulement si le créateur la réinvite.
Les pertes : ses badges liés à ce cercle sont effacés pour de bon dans tous les cas ; pour le reste, elle perd ce que perd celui qui quitte, ou moins, puisqu'elle n'a rien choisi.
Le créateur parti : son droit passe au membre arrivé le plus tôt, ou plus personne ne l'a.
Sur le retour, nos spécialistes ne sont pas d'accord. Sur le moment, ils ne l'étaient pas au départ. Ces deux questions disent qui propose quoi.

Un défaut existe déjà quand quelqu'un quitte un cercle en journée : sa réponse peut être reproposée, dans un autre cercle, à quelqu'un qui l'a déjà vue. Cette personne peut alors savoir qui l'a écrite, avant 18h. Un test le confirme. Nous le corrigerons avant de construire le retrait : sinon, retirer quelqu'un ouvrirait la même faille.

Rien n'est encore testé avec de vraies personnes. Le retrait ne sera pas mis en ligne avant la sortie, ni avant vos réponses.

Dites-nous quand vous aurez lu : les questions suivront.

*Renvois : votre demande (D-174) ; ce qui vous revient (D-110 point 3, D-102 point 3, D-174 point 2) ; partir (règle 4) ; valider (règle 9) ; inviter (règle 2, D-115 point 18) ; quitter un cercle (D-115, D-121) ; rien ne se révèle avant 18h (D-010 point 1) ; le détail et les désaccords : `docs/etape-6/retirer-un-membre-proposition.md` ; le défaut et son test : `docs/etape-6/rapports/depart-en-journee-test-defaut.md`.*

---

## QCM (à poser quand le porteur a dit qu'il a lu)

1. En-tête : **Départ**
   Question : « Quand le créateur retire un membre, à quel moment ce membre sort-il du cercle ? Dans les deux cas, un seul retrait par 24 heures. Si le départ est immédiat et que le créateur a commencé sa partie du jour dans ce cercle, le retrait la valide telle qu'elle est, pour qu'il ne puisse pas s'en servir pour deviner. »
   - **Selon l'ancienneté (Recommandé)** : arrivé depuis moins de 7 jours, il sort tout de suite ; sinon au 18h suivant, annulable jusque-là. L'inconnu sort aussitôt, et un geste regretté envers un proche s'annule sans que rien ne se voie dans le jeu ; mais un membre ancien qu'il faut écarter vite reste jusqu'au 18h suivant, et il y a deux cas à construire, dont le second coûte plus cher. Idée de notre relecteur, reprise par le spécialiste du jeu ; notre juriste la préfère.
   - **Tout de suite** : comme quand on quitte soi-même ; l'inconnu sort aussitôt, mais un geste fait sous le coup d'une révélation ne se rattrape pas. C'est ce qu'avait dessiné le spécialiste des écrans ; notre juriste l'accepte aussi.

2. En-tête : **Retour**
   Question : « Une personne retirée d'un cercle par son créateur peut-elle y revenir ? »
   - **Par toute invitation (Recommandé)** : comme aujourd'hui, tout membre peut l'inviter et elle doit accepter ; le jeu ne garde aucune liste des personnes retirées. Mais un autre membre peut défaire le retrait. C'est l'avis de notre juriste.
   - **Seulement par le créateur** : aucun autre membre ne peut défaire le retrait, et le cercle ne voit pas d'aller-retour. Mais le jeu doit garder la liste des personnes retirées de ce cercle, et la règle « tout membre peut inviter » change pour ce cas. C'est la proposition du spécialiste du jeu.

3. En-tête : **Pertes**
   Question : « Quand le créateur retire un membre, que perd ce membre ? Dans tous les cas, ses badges liés à ce cercle sont effacés pour de bon (Le Pas de Côté, L'Original, Le Pont), sans qu'il l'ait demandé. Reste à choisir pour ses titres, et pour Le Mesuré et Le Tranché. »
   - **Comme s'il avait quitté (Recommandé)** : la règle qui vaut déjà pour « Quitter ». Ses titres de ce cercle ne sont plus dans son onglet Moi ; si c'était son dernier cercle, Le Mesuré et Le Tranché sont effacés. Son compte, ses réponses et son portrait restent.
   - **Il garde ses titres** : ses titres de ce cercle restent dans son onglet Moi, ce qui est plus juste puisqu'il n'a rien choisi, surtout si vous retenez « Tout de suite » à la question du départ : un proche ancien sortirait alors sans délai ni annulation ; mais le jeu doit garder un lien entre son compte et ce cercle, et la règle n'est plus celle de « Quitter ».
   - **Titres, Mesuré et Tranché** : il garde ses titres, et aussi Le Mesuré et Le Tranché, même sans autre cercle ; la règle s'écarte de « Quitter » sur deux points.

4. En-tête : **Qui retire**
   Question : « Si le créateur n'est plus dans le cercle, qui peut encore en retirer un membre ? »
   - **Le plus ancien membre (Recommandé)** : le droit passe, sans annonce, au membre arrivé le plus tôt ; sinon, ce cercle ne pourra plus jamais faire sortir un inconnu. Mais ce membre reçoit ce pouvoir sans l'avoir demandé ni en être prévenu. Proposition du spécialiste du jeu.
   - **Plus personne** : seul celui qui a créé le cercle a ce droit, comme vous l'aviez dit ; un cercle sans son créateur ne peut plus retirer personne, et doit se recréer pour écarter un inconnu.

---

## Décisions antérieures touchées

- **D-174 point 1** : étendu si la question 4 retient son option recommandée ; ce point revient au porteur (D-174 point 2, D-110 point 3).
- **Règle 4** : étendue au retrait, en deux branches si la question 1 retient l'ancienneté ; la branche différée fait partir le membre à la fermeture, avant le compte (Game design). **D-067** ne joue alors que dans la branche immédiate.
- **Règle 9 (Valider)** : précisée. Un retrait immédiat valide la manche du jour de celui qui retire, dans ce cercle, si elle est ouverte et pas validée ; une manche jamais ouverte n'est pas touchée. C'est la première validation que le joueur ne déclenche pas par « Valider » : la condition d'UX (« le dire avant le geste ») tient par la confirmation et par « Finir ma partie d'abord ». Une carte encore vide est passée et peut coûter Le Sans-Faute (règle 14, inchangée ; Juridique). Cette précision touche une règle du jeu (D-110 point 3) : l'énoncé de la question 1 la dit, et c'est la réponse du porteur à cette question qui la valide, pas une délégation. De même pour « un seul retrait par 24 heures » (D-174 point 2). **D-010 point 1** tient grâce à elle, sous réserve du défaut relevé par Back-end, qui existe déjà pour « Quitter ».
- **Règle 2** : précisée par l'annulation d'une invitation, comme D-115 point 18 l'avait précisée pour le départ de l'invitant. Délégable (D-102 point 1), confirmé par Cohérence ; à inscrire au journal comme choix par délégation, renversable, et hors de la version envoyée à Apple (D-174 point 2). **D-115 point 18** : étendu à une cause de plus, l'annulation ; son écran et ses trois conditions sont repris tels quels. L'option 2 de la question 2 modifie la règle 2, ainsi que le §3.
- **D-102 point 3** : la question 3 nomme ce qui est effacé pour de bon.
- **D-121 points 1 et 3** : le choix du porteur pour « Quitter » vaut pour les titres et pour Le Mesuré et Le Tranché ; L'Original, Le Pont (D-115 point 11 bis) et Le Pas de Côté (D-066 point 1) ne sont pas ses choix.
- Les autres décisions touchées sont dans la proposition commune.

## Limites

- **Le défaut du départ en journée** (Back-end) : confirmé par un test (`rapports/depart-en-journee-test-defaut.md`), à corriger avant le retrait, et pour « Quitter » aussi. La bonne issue, selon Game design (`rapports/depart-en-journee-game-design.md`) : la journée se tire à 18h, et un départ ne fait qu'enlever ; la construction est demandée à Back-end. La validation de la question 1 ne tient pleinement qu'une fois ce défaut corrigé.
- **Le seuil de 7 jours** est un indice, pas une donnée (Game design). Les deux trous relevés à la réécriture de la proposition sont fixés par Game design (même complément) : le jour d'entrée compte comme le premier, le membre sort tout de suite pendant ses sept premiers jours (calendrier de Paris), au 18h suivant à partir du huitième ; les 24 heures se comptent depuis la sortie, et aucun autre retrait n'est possible tant qu'un retrait attend 18h. Coût : un inconnu entré pendant l'attente peut rester jusqu'à 33 heures.
- **Les mots de la confirmation du créateur** (la ligne sur la partie validée, « Finir ma partie d'abord ») et des pages de données restent à écrire par UX et à mesurer (D-112).
- **Les cinq points bloquants de Juridique** tiennent, et trois s'élargissent : le journal des départs et la restauration, qui jette les demandes en attente ; les deux lignes des pages de données ; le fichier « Emporter mes données ».
- **À tester avec de vraies personnes** : le créateur comprend-il pourquoi l'un sort tout de suite et l'autre ce soir ; le membre retiré devine-t-il qui ; savoir qu'on peut être retiré change-t-il les réponses ; après lecture de la question 3, « qu'est-ce qui est effacé dans tous les cas ? ».
