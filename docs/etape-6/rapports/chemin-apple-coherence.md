<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le chemin vers l'App Store et le guide, version du 25 décembre : le rapport de Cohérence

Fichiers relus en entier :
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/rapports/chemin-apple-construit.md`

## Verdict

**Compatible avec réserves.** Aucune ligne rouge n'est touchée, et rien n'est fait à la place du porteur. Le plan jour par jour respecte les heures interdites, la fenêtre du dimanche et l'ordre des numéros.

Cinq points sont à corriger avant que le chemin parte au porteur :
- le contrôle des Logs « comme le 25 décembre », qui rappelle une capture reçue contre la règle (écart 1) ;
- le tableau des textes, à refaire (écart 2) ;
- la question du premier passage chez Apple, que l'équipe ne peut pas fermer seule (écart 3) ;
- deux questions réservées au porteur qui manquent au plan (écarts 4 et 5) ;
- une décision modifiée sans que ce soit dit (écart 6).

Les autres écarts sont plus légers.

## Écarts

### 1. Le contrôle des Logs « comme le 25 décembre » invite à une capture

- **Actuel.**
  - Chemin, partie 6, geste 4 : « Le contrôle de l'onglet Logs, comme le 25 décembre ».
  - Chemin, partie 1 : « puis votre contrôle de l'onglet Logs » (dimanche) et « puis le contrôle des Logs » (lundi).
  - Guide, règle 1 et liste « Ce que vous ne faites jamais » : la capture interdite nomme l'onglet Environment, pas l'onglet Logs.
- **Source.**
  - D-141 point 5, complément : la capture du 25 décembre « a été reçue contre D-052 point 3 et D-048 ».
  - D-140 point 1 : ce que le porteur écrit est borné, « jamais […] une capture du journal ».
  - D-120.
  - Fait du brief : depuis le 26 décembre à 4h, les Logs montrent un nombre de la vraie base.
- **Défaut.** Le 25 décembre, le contrôle s'est fait par une capture. « Comme le 25 décembre » la redemande, sans le vouloir. Le guide, lui, n'interdit nulle part une capture des Logs, alors que 6.2 geste 4 y envoie le porteur.
- **Proposé.**
  - Chemin, geste 4 : « Le contrôle de l'onglet Logs : vous nous écrivez les mots demandés. Aucune capture des Logs. » Même phrase aux deux lignes de la partie 1.
  - Guide, règle 1 et liste « jamais » : ajouter « l'onglet **Logs** de Scalingo » après « l'onglet **Environment** ».
  - Si la réparation du dimanche porte une migration, les mots attendus changent. Ils sont à donner dans l'annonce, sans nombre de la vraie base.

### 2. Le tableau des textes est à refaire, et son compte à fixer

- **Actuel.**
  - Chemin, partie 2 : deux colonnes, « lot au 16 janvier » et « lot au 17 janvier ». Pour un envoi le 28, il manque 2 ou 1 textes.
  - Chemin, partie 0, ligne 6 : « il en manque un ou deux, et aucun vote nouveau n'arrive avant le 5 janvier ».
  - Chemin, partie 2 : « Le premier jour qui manque, le 18 janvier, est la case à pourvoir […] aucun texte propre ».
- **Source.**
  - Faits du brief : 27 textes du jour en ligne ; le jour 27 ouvre le 17 janvier à 18h et se joue le 18 ; le jour 28 est écrit, en vérification, et ouvre le 18 janvier à 18h.
  - `docs/etape-6/sortie/echeances.md`, ligne « Les textes devant soi » : 26 textes, premier jour le 22, « dernier jour couvert » le 16 janvier ; « pour un envoi vers le 26 décembre, il faut aller au moins jusqu'au 16 janvier ».
  - Guide 1.9 : « sinon, le relecteur pourrait tomber sur un soir sans texte ».
- **Défaut.** La colonne « lot au 16 janvier » est fausse, et la phrase sur la case à pourvoir est dépassée. Le chemin ne dit pas non plus si « tenir jusqu'au » se lit au jour d'ouverture ou au jour de jeu : l'écart est d'un texte.
- **Comment compter (recommandé) : au jour d'ouverture.**
  - C'est le compte d'`echeances.md` : son 26e texte est donné couvert jusqu'au 16 janvier, qui est son jour d'ouverture (déduction : le 27e ouvre le 17).
  - C'est aussi la raison écrite dans le guide : un soir sans texte est un 18h où rien n'ouvre.
  - La règle se lit donc : le dernier texte en ligne ouvre au plus tôt le jour de l'envoi plus 21 jours.
  - Compter au jour de jeu donne un jour de marge en moins. Ce serait relire une règle de l'équipe : possible par délégation, mais à dire et à inscrire.
- **Proposé, le tableau refait** (textes manquants) :

| Envoi le | Dernier texte ouvert au plus tôt le | Avec 27 textes (dernier ouvert le 17 janvier) | Avec le jour 28 en ligne (18 janvier) |
|---|---|---|---|
| dimanche 27 | 17 janvier | 0 | 0 |
| lundi 28 | 18 janvier | 1 | 0 |
| mardi 29 | 19 janvier | 2 | 1 |
| mercredi 30 | 20 janvier | 3 | 2 |

  - Au jour de jeu, chaque case baisse de 1 : 0 pour un envoi le 28 avec 27 textes.
  - Partie 0, ligne 6, devient : « Pour un envoi le 28, il manque un texte. Il est écrit et ses vérifications sont en cours. Il doit être en ligne avant l'envoi, au mieux dans la version du dimanche. »
  - Le jour 28 est « écrit, en vérification », pas « trouvé » : garder ce statut tant que ses vérifications ne sont pas finies.
  - Ne jamais nommer sa tension (D-097, en-tête : le porteur joue).
- **Lignes du chemin à refaire avec ce compte.**
  - « Après la sortie », première ligne : les 14 jours tiennent jusqu'au 3 janvier avec 27 textes, jusqu'au 4 avec 28, et non « vers le 2 janvier ». Le 3 est un dimanche. Si la relecture d'Apple dure encore, rien n'entre en ligne.
  - « Le 3 janvier au plus tard », la question de la case à pourvoir (D-097 point 2) : elle devient conditionnelle. Elle ne se pose que si le texte du jour 28 tombe à ses vérifications.
  - Vérification du lundi, « au moins jusqu'au 18 janvier » : dire « ouvert le 18 janvier ».

### 3. Le premier passage chez Apple ne se ferme pas « en une ligne »

- **Actuel.** Chemin, partie 8, question 4 : « Elle est sans doute sans objet […] À fermer avec vous en une ligne. »
- **Source.** D-110 point 3 : revient au porteur « la question de garder ou non un premier passage de la relecture d'Apple avant la version complète ». D-102 point 3 : « sans exception ». Règle du projet : toute question au porteur est un QCM.
- **Défaut.** L'équipe juge seule qu'une question réservée n'a plus d'objet. Or elle en garde un : envoyer la version 25 sans l'e-mail, puis l'ajouter après la sortie, c'est un premier passage avant la version complète. C'est la seconde option de la question 1.
- **Proposé.** Fondre les questions 1 et 4 en un seul QCM : « l'e-mail avant l'envoi » ou « l'envoi sans l'e-mail, qui est un premier passage ». Le chemin dit que ce QCM répond aux deux. La partie 0, ligne 9, annonce alors le bon nombre de questions.

### 4. L'accord sur le coût de l'essai de l'alerte n'est demandé nulle part

- **Actuel.** Chemin, partie 6, geste 12 : « après votre accord écrit sur son coût ». Le geste 1 ne pose que deux questions, l'e-mail et le lien de coupure.
- **Source.** D-063 ; D-102 point 3 (« toute dépense, prix dit d'abord »). Guide 1.8 : l'accord du 23 décembre « ne vaut pour aucune autre dépense ».
- **Défaut.** Le plan suppose un accord qu'aucun pas ne demande.
- **Proposé.** Ajouter cette question au QCM du samedi, avec son prix.
- **Même défaut, partie 7.** « Un compte chez le service d'envoi d'e-mails » est cité sans prix. Dire le prix lu à la source, ou « 0 €, à confirmer à la source », avant tout geste.

### 5. Une question ouverte du porteur manque : le moment de la raison écrite

- **Actuel.** Le chemin ne parle pas de la raison écrite par le joueur.
- **Source.** D-142 point 4 : « Restent au porteur, au QCM : le moment de la raison écrite (mise à jour en janvier, ou première version) ». Le journal ne porte pas sa réponse.
- **Défaut.** Si le porteur choisit « première version », tout le chemin change. Le chemin donne des dates sans le dire.
- **Proposé.** Une ligne en partie 8 : « Ce chemin suppose que la raison écrite arrive par une mise à jour en janvier. Cette question vous est posée à part. » Rappeler aussi D-142 point 3 pour les notes d'Apple : rien sur les candidats.

### 6. Les réglages posés le dimanche soir modifient une décision, sans le dire

- **Actuel.** Chemin, fin du lundi 28 : « les deux réglages peuvent se poser dès le dimanche, après 18h30 […] le guide de l'alerte dit de lire la valeur un matin ; l'équipe vérifie que le soir convient aussi ». Renvois : « Ce document ne modifie aucune décision. »
- **Source.** D-126 point 8 : le réglage de l'alerte « est posé par le porteur […] le matin, jamais de 17h30 à 18h30 ». Décidé par délégation, renversable.
- **Défaut.** « Le matin » vient d'une décision, pas seulement du guide. La variante du soir la modifie.
- **Proposé.** Soit retirer la variante. Soit écrire dans les renvois « modifie D-126 point 8 pour le moment », avec l'avis de Back-end, puis une entrée au journal.

### 7. « Une réparation n'est pas visée par la fenêtre du dimanche » : trop large

- **Actuel.** Chemin, partie 4 : ne sont pas visés « une réparation qui suit la version 25, puisque les deux numéros seront déjà en ligne ». Partie 1, repli : « Sa réparation n'est pas visée par la fenêtre du dimanche ».
- **Source.** D-126 point 5 e : une version « dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h ». D-140 point 2.
- **Défaut.** Si le défaut vu le dimanche soir touche le portrait ou la phrase de la semaine, sa réparation tombe sous la lettre de la règle.
- **Proposé.** Ajouter : « sauf si elle change un seuil ou une constante du portrait : elle attend alors le lundi 18h30, ou votre levée de la règle ».
- **Le reste de la partie 4 est fidèle.** La prudence est donnée comme une conduite de l'équipe, que le porteur peut lever. Les réglages du lundi matin et la fabrication ne sont pas des versions de code.

### 8. La marge de 21 jours : c'est bien à l'équipe, mais « si l'équipe hésite » n'existe pas

- **Actuel.** Chemin, parties 2 et 8 : « Ce choix revient à l'orchestrateur, et au porteur si l'équipe hésite. »
- **Source.** `echeances.md` : « règle de l'équipe » (correction 7 du Vérificateur). D-102 point 1 : l'option recommandée vaut décision, inscrite au journal et dite au porteur après coup.
- **Défaut.** Le classement est juste. Mais la délégation ne prévoit pas le cas « si l'équipe hésite ». Et le guide 1.9 promet au porteur, en gras, « au moins 21 jours ».
- **Proposé.** « Ce choix se fait par délégation. Il est inscrit au journal et vous est dit en une ligne. Le guide 1.9 est alors corrigé. » Avec l'écart 2, la question ne se pose sans doute plus pour un envoi le 28.

### 9. Les quatre questions du rapport de l'auteur, classées

| Question | À qui | Source |
|---|---|---|
| La connexion par e-mail, avant ou après | Porteur | D-110 points 1 et 3 ; D-063 |
| Le lien de coupure, avec son coût | Porteur | D-101 point 2 ; D-063 |
| Le premier passage chez Apple | Porteur, en QCM, fondue avec la première (écart 3) | D-110 point 3 |
| La marge de 21 jours | Équipe, par délégation (écart 8) | `echeances.md` ; D-102 point 1 |
| Le jour du soir de jeu | Pas une question | — |

- **Manquent** : le coût de l'essai de l'alerte (écart 4) et le moment de la raison écrite (écart 5).
- **Le moment de l'envoi** revient au porteur (D-110 point 3). Le guide le dit (« Vous choisissez le jour »). Le chemin ne le dit qu'à travers l'« allez-y ». Proposé, partie 0, ligne 3 : « La cible est une proposition : le jour de l'envoi reste votre choix. »
- **Les cinq sujets laissés à l'équipe** : c'est juste. Ce sont le relecteur qui quitte, la boîte de contact, l'essai depuis « Nomme ton cercle », le portrait dans les captures, et l'alerte le soir (voir écart 6 pour ce dernier).
  - Deux touchent des phrases publiées au nom du porteur : la promesse « un an au plus » et les images de la fiche. Elles lui sont dites en une ligne, comme toute décision par délégation.
  - La réparation du relecteur étend un effacement déjà promis et déjà accepté. Elle ne doit viser que les comptes entrés par le lien du relecteur : à dire dans l'annonce du dimanche.

### 10. Le relecteur qui quitte : le statut a changé

- **Actuel.** Chemin, 3.3 : « À confirmer par Back-end » ; samedi : « réparer dans cette version, ou changer les notes ». Guide 6.3 : « Ils partiraient seuls sous 30 jours » et « Cela efface les comptes des relecteurs », sans réserve.
- **Source.** Fait du brief : Back-end vérifie le défaut et prépare une réparation, peut-être une migration, pour la version du dimanche.
- **Défaut.** Le chemin présente un choix encore ouvert, alors que la réparation est engagée. Le guide 6.3 reste faux tant qu'elle n'est pas en ligne, et rien ne le signale au porteur.
- **Proposé.**
  - Chemin : « Back-end vérifie le défaut et prépare la réparation pour la version du dimanche. Si elle n'est pas prête, les notes changent. »
  - Guide 6.3 : un avertissement, sur le modèle de celui de 4.5 i, jusqu'à la mise en ligne de la réparation.
  - Si elle porte une migration, l'annonce du dimanche le dit, et la note de mise en ligne suit (D-140 point 1 en donne le modèle).

### 11. Les phrases publiées : bien présentées dans le chemin, pas assez gardées dans le guide

- **Chemin : fidèle.** Les parties 3.4 et 3.6 disent « proposé », « rien n'est appliqué au guide », « des mots publiés au nom du porteur ». Les limites disent que les notes ne sont relues par personne.
- **Guide, actuel.** Seul 4.5 i porte un avertissement. Le déroulé dit toujours de remplir 4.1 à 4.4 « avant le jour de l'envoi, quand vous voulez ». Or 4.4 dit « exactement ces cinq types » et « la connexion par e-mail n'existe pas encore », puis « Publier ». La description (4.5 c) porte encore « Le Fidèle, qui a répondu chaque jour ».
- **Source.** En-tête du guide : 4.4, 4.5 c et 4.6 « ne sont pas encore changés, car ils attendent une décision ». `jeu/public/textes/revelation.js`, ligne 93 : « a répondu à chaque texte cette semaine ».
- **Défaut.** L'en-tête le sait, pas le porteur : il peut publier 4.4 avant d'avoir répondu sur l'e-mail, ou coller l'ancienne description.
- **Proposé.**
  - Un avertissement en tête de 4.4 : « Attendez votre réponse sur la connexion par e-mail avant de remplir cette page. »
  - Un autre en tête de 4.5 c : « Ce texte peut changer : collez celui du message de 1.9. »
  - 4.6 suit, pour « cinq types » et pour la longueur des notes.
- **Vérifié.** La phrase du guide 1.4 est bien celle du code (`jeu/public/textes/reglages.js`, ligne 277).

### 12. Forme : des codes de décision dans le corps du guide, et du jargon dans le chemin

- **Actuel.**
  - Guide : « (D-075) » en règle 2, 1.6, 1.9, 5.4 et 6 ; « D-076 », « D-077 », « D-079 » en 3.6, 4.1, 4.2, 4.3 et 6.1.
  - Chemin, partie 3.1 et état de départ : « du même commit de `mise-en-ligne` », « `app-testflight.yml` », « `main` ».
- **Source.** D-082 point 2 : « pas de codes de décision […] dans le corps du texte ; les renvois, s'il en faut, vont à la fin ».
- **Défaut.**
  - Le corps du chemin n'a aucun code de décision : c'est tenu. Sa partie 6, faite pour le porteur, est propre. Les parties 0 à 4 gardent des noms de branches et de fichiers.
  - Les codes du guide datent d'avant ce commit : la retouche ne les a pas ajoutés, mais elle ne les a pas ôtés.
- **Proposé.**
  - Si le chemin part entier au porteur, mettre en mots courants l'état de départ et 3.1 (« la branche d'où le serveur s'installe », « l'outil qui fabrique l'application »).
  - Pour le guide, déplacer les codes en fin de document à la prochaine passe.
- **Détail.** La partie 6 du chemin dit « mon message », « m'écrire ». Le guide dit « l'équipe », « écrivez-nous ». À unifier.

### 13. Petites contradictions internes

- **L'heure du dimanche.** Partie 0 : « dans TestFlight le dimanche 27 avant 17h30 ». Partie 1 : « visée avant 15h » pour le serveur, et « vers 17h » pour TestFlight. Le porteur doit en plus répondre avant 18h avec la version 25. Proposé, partout : « le serveur avant 15h, l'application installée vers 17h ».
- **La durée du soir de l'envoi.** Chemin : 40 min. Déroulé du guide : 35 min. Le total du guide, « environ 3 heures », ne compte ni les deux réglages, ni l'essai de l'alerte, ni le lien de coupure, que 1.9 cite pourtant. Proposé : une ligne dans le guide, « plus environ 40 minutes pour les réglages, chacun avec son guide ».
- **La fuite « à toute heure ».** Chemin, « Pendant la relecture d'Apple », et guide 5.3. D-125 point 1 précise : la coupure à toute heure, mais le retour à l'ancienne version attend 18h30. Ce n'est pas faux. La précision est dans la page « si les données fuient » ; rien à changer si le renvoi reste.
- **La règle de Juridique « bloquante » après la sortie.** Chemin, fin de « La sortie ». C'est la condition 4 de son rapport (`rapports/iphone-actuel-portrait-vu-juridique.md`), un avis recommandé. Le journal ne la porte pas en propre. Proposé : « règle recommandée par Juridique », ou une entrée au journal.
- **L'annonce de l'iPhone.** D-140 point 6 demande qu'elle porte la phrase d'UX sur le plus petit iPhone, après le circuit. La ligne 4 de la partie 5 du chemin ne le rappelle pas. À ajouter.

## Ce qui est fidèle, vérifié

- **Les heures.** Rien de 17h30 à 18h30, rien pendant la relecture d'Apple, l'annonce avant la mise en ligne, « sans « attends », elle part » : D-102 point 2, D-141 point 2.
- **Le dimanche.** La règle « jamais le dimanche » est suspendue jusqu'à la sortie (D-075 point 2). Le chemin la fait revenir à la sortie, comme le guide.
- **« La version que vous avez jouée, et aucune autre ».** Un soir de jeu avant l'envoi ; une réparation demande une nouvelle version, donc un nouveau soir. Guide 1.3 et chemin 3.1 disent la même chose.
- **Les deux numéros.** Écrits à 25 dans la version même que la fabrication fabrique, jamais avant ; le serveur part d'abord ; un numéro trop grand ne fait que retarder. C'est `jeu/DECISIONS-TECHNIQUES.md` 1.10, presque mot pour mot.
- **La version minimale.** Relevée après l'installation de la 25 sur l'iPhone du porteur, par lui, avant l'envoi, avec un seul redémarrage.
- **Ce qui est réservé au porteur.** L'envoi, la publication, les réglages et commandes chez Scalingo, l'effacement des relecteurs, les invitations, l'achat du domaine : tout est donné comme ses gestes. Aucune valeur, clé ni lien n'est demandé. Le lien du relecteur reste chez lui, les vidéos aussi.
- **Les proches.** Sur iPhone à la sortie (D-098 point 1) ; le porteur seul sur TestFlight (D-141 point 1).
- **Le vocabulaire.** Rien à signaler. « Raison » est le mot des écrans et de la description validée, pas un glissement.
- **Lignes rouges (§9).** Aucune touchée. La règle « aucune capture d'une réponse » est redite partout.

## Décisions antérieures touchées

- **Modifiée sans le dire** : D-126 point 8 (écart 6).
- **Lecture trop large** : D-126 point 5 e (écart 7).
- **Réservées au porteur et à remettre dans le plan** : D-110 point 3 (écart 3), D-063 (écart 4), D-142 point 4 (écart 5).
- **À ne pas répéter** : la capture des Logs, D-141 point 5, D-140 point 1, D-120 (écart 1).

## Limites

1. **Je n'ai pas pu lancer git** : je n'ai que la lecture. J'ai lu les deux fichiers en entier, pas le diff du commit `94c70e8`. Je ne distingue donc pas toujours l'ancien du retouché ; pour les codes du guide (écart 12), je me fie à la liste de son en-tête.
2. **Je n'ai pas relu `docs/decisions.md` en entier** : il dépasse 3 600 lignes. J'ai lu en entier les entrées D-075, D-082, D-097, D-098, D-100 à D-102, D-110, D-140, D-141 et D-142, plus les passages de D-125 et D-126 cités. Une entrée non lue peut contredire un point de ce rapport. `docs/projet.md` et `docs/vision.md` ne sont pas rouverts : le livrable ne touche ni aux règles du jeu ni à la vision.
3. **Le compte des textes repose sur les faits du brief** et sur `echeances.md`. Je n'ai rien ouvert sous `jeu/textes/`. Que « dernier jour couvert » y soit un jour d'ouverture est une déduction. Contenu doit la confirmer avant de refaire le tableau.
4. **Non vérifié à la source** : les deux phrases de Juridique (D-117 point 4 d), la limite de 4 000 octets d'Apple, le compte d'octets des notes, le texte resserré des notes. Ce texte est une phrase publiée : il lui faut sa propre relecture.
5. **Le défaut du relecteur qui quitte** : je n'ai pas lu le code. Je ne juge que la façon dont le chemin le présente.
6. **Je ne juge ni les durées ni les délais d'Apple.** L'essai du parcours sur un vrai appareil, et ce qu'affiche une page de Chrome restée ouverte quand la version minimale monte, restent à voir sur de vrais téléphones.
