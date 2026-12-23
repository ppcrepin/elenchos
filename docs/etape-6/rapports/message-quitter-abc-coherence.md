<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le message des trois questions sur Quitter un cercle

Livrable relu : `(scratchpad de la session) message-quitter-abc-brouillon.md`

## VERDICT : compatible avec réserves

Le fond est fidèle à D-115 sur presque tout, et les mots d'écran cités sont exacts. Deux réserves bloquent l'envoi :
- **Point C** : « L'équipe recommande » n'est pas vrai, le doute du rédacteur est fondé.
- **Options recommandées des QCM 1 et 2** : elles ne disent pas ce qu'elles défont.

Aucune ligne rouge n'est touchée. Aucun fichier modifié.

## 1. Point C : qui recommande l'effacement du Mesuré et du Tranché ?

Personne qui ait autorité sur les règles. D'après les rapports :

- **Revue de code du lot 1** (constat 3) : c'est elle qui propose l'effacement, avec une alternative : « Sinon, le dire dans la règle 13. »
- **Juridique** (`qui-duree-droits-forme-juridique.md`, 1.3, point 1) : « juste », « aucun texte n'oblige à les garder ». Il approuve, il ne recommande pas, et il renvoie l'effet de jeu : « Effet de jeu à juger par Game design : la marge des 4/5 est perdue. »
- **Game design** : aucun rapport ne juge ce cas. Sa seule phrase écrite va dans l'autre sens : « Le Mesuré et Le Tranché, qui valent pour toute la personne, restent. » (`titres-cercle-quitte-game-design.md`, « Point voisin »). Elle date d'avant le lot 7 et parle du départ d'un cercle, pas expressément du dernier.
- **D-115 point C** écrit « Game design : la marge des 4/5 est perdue ». Je ne trouve cette phrase dans aucun rapport de Game design : elle est de Juridique et de Cohérence (`d115-coherence.md`, question 1). L'attribution du journal est donc inexacte elle aussi ; à corriger par l'orchestrateur.
- **Vérificateur** (`d115-verificateur.md`, partie 2) : « le désaccord sur C tranché du côté prudent ».

Conséquence : « (Recommandé) » sur la question 3 ne repose que sur une revue de code et un feu vert juridique. Deux voies :
- **Faire juger C par Game design avant l'envoi (Recommandé)** : c'est ce que Juridique demandait, et le message pourra dire vrai.
- **Envoyer tel quel, avec l'attribution exacte** : corrections C1 à C4 ci-dessous.

## 2. Corrections, mot pour mot

**Chapeau**

- **1.** « Tout est déjà construit selon nos recommandations. » devient « Les trois sont déjà construits, comme décrit ci-dessous. » Raison : pour C, ce n'est pas une recommandation de l'équipe.
- **2.** À vérifier avant l'envoi : D-115 range l'écran de confirmation (point 16) dans « à construire », et ses mots sont « nouveau, à relire » dans `mots-jeu-entier.md` 6.2. Sur la branche que j'ai lue, `jeu/public/textes/reglages.js` n'a pas ces mots. Si l'écran n'est pas construit, les quatre « Avant de partir, … lit : » deviennent « Avant de partir, … lira : ».

**Partie 1, les titres**

- **3.** « L'équipe recommande que non. » devient « Nos deux spécialistes, celui des règles du jeu et le juriste, recommandent que non. » Puis « Le juriste de l'équipe recommande aussi de retirer le titre. Avec cette trace, … » devient « La raison du juriste : avec cette trace, … ». Source : D-115 B, « Game design et Juridique recommandent A ».
- **4.** Ajouter après « Ce qu'on perd : Hugo ne revoit plus un titre rare. » : « C'est pour de bon : s'il revient dans Amis, il ne le retrouve pas. Et cela change une règle que vous aviez validée : elle met Le Sans-Faute dans les titres du joueur. » Sources : D-115 B (« efface pour de bon », règle 14, D-110 point 3) ; Game design, option A.
- **5.** Ajouter à « L'autre voie » : « Elle affaiblit votre choix de ne plus nommer celui qui part. » Source : Juridique, « B refait dans la base le lien que D-045 point 2 coupe ».
- **6.** Une fois dans le message : « le juriste de l'équipe (ce n'est pas un avocat) ». Source : en-tête des deux rapports, « Juridique n'est pas avocat ». Sans cela, « la loi interdit » se lit comme un avis d'avocat.

**Partie 2, le cercle vide**

- **7.** « L'équipe recommande d'effacer alors Amis, … » devient « L'équipe a proposé et construit cette règle : effacer alors Amis, … ». La ligne du juriste garde « recommande » (sans « aussi »). Raison : la règle est « proposée » (`jeu/CONTRAT.md` 2.6), seul Juridique la recommande, Game design n'a pas été consulté.

**Partie 3, Le Mesuré et Le Tranché** (si Game design n'est pas consulté avant)

- **C1.** « L'équipe recommande d'effacer Le Mesuré quand elle part. Même chose pour Le Tranché. » devient « Ce qui est construit : Le Mesuré est effacé quand elle part. Même chose pour Le Tranché. L'idée vient de la relecture du code. »
- **C2.** Ajouter après la ligne du juriste : « Notre spécialiste des règles du jeu n'a pas donné d'avis sur ce cas. »
- **C3.** Ajouter à « Ce qu'on perd » : « Et tant qu'elle n'a pas de cercle, Moi ne montre plus Le Mesuré. » Source : `mots-jeu-entier.md` l. 265, « sans cercle ils ne s'affichent plus que dans Moi ».
- **C4.** « À son retour, il lui faut de nouveau une fois sur trois. » devient « À son retour, il lui faut de nouveau une fois sur trois, et assez de réponses récentes. » Source : règle 13, « Qui » (20 réponses en 56 jours).

**« Déjà décidé, sans question »**

- **8.** Titre : « Décidé par l'équipe, en votre nom, sans question ». Raison : statut exact de 11 bis, « décidé par délégation, renversable » ; « déjà décidé » se lit « décidé par vous ».
- **9.** Ajouter : « Un de nos relecteurs aurait préféré vous poser la question. » Source : D-115 11 bis, désaccord nommé du Vérificateur ; règle de `CLAUDE.md` sur les désaccords.

**QCM 1, « Ses titres »**

- **10.** Option recommandée : « Un titre, c'est le cercle qui le donne. C'est pour de bon, même s'il revient, et cela change la règle validée qui met ses titres dans Moi. L'écran de départ le prévient. »
- **11.** Seconde option : « Le titre et sa semaine, sans le nom du cercle. Mais qui ouvre les données du jeu pourrait retrouver l'ancien membre, que vous aviez choisi de ne plus nommer. Et il faut du travail en plus avant la sortie. »

**QCM 2, « Cercle vide »**

- **12.** Option recommandée : « Il ne sert plus à personne, et la loi interdit de garder des données plus longtemps que nécessaire. Les titres que vous aviez choisi de laisser dans le cercle partent avec lui. Le dernier à partir en est prévenu. » Raison : la décision défaite (D-045 point 2) n'est dite que dans l'autre option.

**QCM 3, « Tempéraments »**

- **13.** Option recommandée : « Sans cercle, le jeu ne les recalcule plus : ils resteraient figés. Cela change la règle que vous aviez validée : il perd la marge qui l'aidait à les garder. S'il rejoue, le jeu les recalcule le dimanche. » Raison : « il perd seulement » minimise, et l'option ne disait pas qu'elle défait la règle 13 (D-052, D-110 point 3).
- **14.** Le « (Recommandé) » de cette option ne tient qu'après l'avis de Game design, ou avec C1 et C2 dans le message.

## 3. Ce qui est fidèle

- **Mots d'écran** : les quatre phrases citées sont celles de `mots-jeu-entier.md` 6.2, mot pour mot.
- **Partie 1** : exemple, trace « un cercle quitté », rapprochement par la semaine et le titre, « vous pendant une réparation, ou un pirate en cas de fuite », travail en plus : fidèles aux deux rapports sur les titres.
- **Partie 2** : invitations parties, contradiction avec « y restent », durée limitée : fidèles à Juridique 1.4, point 4, et à D-115 A.
- **Partie 3** : « une fois sur trois », le Mesuré figé « jusqu'au dimanche », le recalcul, « approuve » pour le juriste : fidèles à la règle 13, à la revue du lot 1 et à Juridique 1.3.
- **11 bis** : dit sans question, comme D-115 le demande.
- **Options recommandées des QCM 1 et 2** : ce sont celles des rapports. Les libellés du QCM 2 sont ceux de Juridique.

## 4. Les autres rubriques

- **Décisions modifiées sans le dire** : aucune par le message, qui ne décide rien. Le manque est dans les options (corrections 10 à 13) et dans la partie 1 (correction 4).
- **Contradictions internes** : « L'équipe recommande », puis « Le juriste recommande aussi », dans les parties 1 et 2 (corrections 3 et 7). Rien d'autre.
- **Lignes rouges** : aucune touchée. Pas de total, rien ne sort du cercle.
- **Statuts** : règle du cercle vide « proposée », bien présentée comme un choix ouvert ; mots d'écran « nouveau, à relire » cités au présent (correction 2) ; 11 bis (correction 8).
- **Vocabulaire** : tenu. « Titre rare » pour Le Sans-Faute est acceptable : la règle 14 dit qu'il « vit comme un titre », et « titres passés » le couvre.
- **Hors sources** : aucune invention. « Pirate » pour « voleur » et « la loi interdit » pour l'article 5.1.e sont des reformulations raisonnables.
- **Format** : conforme. Le message part seul, sans code ni sigle dans le corps, renvois à la fin. Recommandée en premier et marquée. En-têtes de 10, 11 et 12 caractères. Chaque question se lit seule. Trois questions en un appel valent « un QCM par point ».

## 5. Décisions antérieures touchées

Par mes corrections : aucune. Une inexactitude relevée dans le journal : D-115 point C, « Game design : la marge des 4/5 est perdue ».

## 6. Limites et doutes

- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, contrairement au socle : seulement D-045, D-052, D-066, D-067, D-082, D-102, D-110 et D-115, les règles 12 à 14 et les rapports cités. Je n'ai pas relu le texte de la règle 4.
- Je n'ai pas lu `lot7-quitter-serveur-construit.md` ni `quitter-lien-cascades-juridique.md` en entier, seulement par recherche.
- L'état de construction de l'écran de Quitter n'est vérifié que sur la branche courante.
- L'absence d'avis de Game design sur C repose sur une recherche dans les rapports nommés « game-design » ; un avis donné hors rapport m'échapperait.
- À tester avec de vraies personnes (déjà demandé par Game design et Juridique) : lit-on la phrase des titres et celle des tempéraments avant de toucher « Quitter » ?
