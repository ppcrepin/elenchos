<!-- Cohérence, 1er janvier 2027 : D-201 réécrite et le message (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : compatible avec réserves.** Rien ne touche une ligne rouge ni un choix réservé au porteur, et le statut « par délégation » tient. Deux écarts sont à corriger avant l'envoi (1 et 2), cinq sont mineurs.

Relu : `docs/decisions.md` (D-201 et les entrées citées au brief, plus D-162 et D-195 point 7) et `docs/etape-6/message-premier-soir-vide.md`. Je n'ai ouvert ni `notes/d196/` ni aucun fichier interdit.

## Écarts à corriger

**1. Message, paragraphe 3 : « si un seul les passe » contredit D-201 points 3 et 4.**
- Passage : « Si deux textes passent leurs dernières vérifications vers le 14 janvier, ce soir recule au 23 ou au 24 janvier ; si un seul les passe, au 22 ou au 23. »
- Source : D-201 point 3 (« si seul le premier l'est, au jour 33 ») et point 4 (si le candidat du jour 32 échoue, la rotation est défaite et le premier soir vide revient au jour 32).
- Le cas où seul le second texte passe donne le 21 ou le 22, pas le 22 ou le 23.
- Correction : « Si deux textes passent leurs dernières vérifications vers le 14 janvier, ce soir recule au 23 ou au 24 janvier. Si seul le premier les passe, au 22 ou au 23. Si le premier ne les passe pas, nous revenons à l'ordre d'avant, et ce soir reste le 21 ou le 22. »

**2. D-201 points 2 et 5 : deux indices sur des textes encore dans la table, alors que l'en-tête dit « aucun sujet ».**
- Passage, point 5 : « une lecture de D-196 point 3 qui aurait permis deux textes d'une même loi de budget deux soirs de suite ».
- Passage, point 2 : « ce septième texte, que D-074 point 3 ne permet que pour une grande tension » et « le texte voisin relève de la même commission ».
- Source : D-097 (« ce journal ne dit pas quelle tension va à quel jour : le porteur joue ») et D-200 point 6 (« sans sujet, tension ni jour »).
- Lus ensemble, ils disent qu'un texte de loi de budget attend près du jour 32, et que le texte un temps avancé n'ouvrait pas le cas d'une grande tension. L'indice est faible, mais la table est revenue à celle d'avant : ces textes seront joués.
- Correction, point 5 : « Et, avec le premier ordre, une lecture de D-196 point 3 que cet ordre demandait : elle n'a plus d'objet ; l'avis de Juridique (aucun obstacle, trois conditions de plus) est gardé au dossier caché […] ».
- Correction, point 2 : « Game design refuse ce septième texte : le cas de D-074 point 3 n'est pas ouvert. »

## Écarts mineurs

**3. Message, paragraphe 4 : l'iPhone et le message de 18h.**
- Passage : « Le jeu annoncera un tel soir la veille, une fois ce changement en ligne, après la réponse d'Apple : dans Chrome d'abord, sur iPhone avec la prochaine version de l'application. »
- Source : D-201 point 6. La règle des dix jours écarte toute proposition d'envoi à Apple après le 11 ou le 12 janvier, au mieux le 13 ou le 14. Sans le code en ligne, le message habituel de 18h partirait à tort.
- Le message laisse croire que l'iPhone aura l'annonce à temps, et tait le message faux. D-201 point 7 ne liste pas non plus ces deux suites.
- « Ce changement » semble aussi renvoyer au nouvel ordre du paragraphe précédent.
- Correction : « Le jeu annoncera un tel soir la veille, quand cette annonce sera en ligne, après la réponse d'Apple. Ce sera d'abord dans Chrome. Sur iPhone, il faut une nouvelle version de l'application, qui n'arrivera sans doute pas avant ce premier soir. Tant que l'annonce n'est pas en ligne, le message habituel de 18h partirait ce soir-là, à tort. »
- Ajouter alors au point 7 de D-201 : « ; l'iPhone sans doute après le premier soir vide, et le message de 18h faux tant que le code n'est pas en ligne (point 6) ». Ajouter aux renvois : « D-196 point 7 ».

**4. D-201 point 1 : citation attribuée à la mauvaise source.**
- Passage : « (« au pire vers le 11 ou 12 février, même avec les trois », D-196) ».
- « Même avec les trois » ne figure pas dans D-196. La phrase est dans `etape-6/message-textes-apres-21-janvier.md`, ligne 42 : « Au pire, même avec les trois, le premier soir vide tombe vers le 11 ou 12 février. »
- Correction : « (« Au pire, même avec les trois, le premier soir vide tombe vers le 11 ou 12 février », `etape-6/message-textes-apres-21-janvier.md` ; compte de D-196) ».

**5. D-201 point 3 : critère plus étroit que celui de D-097 point 3.**
- Passage : « aucun écart de sens ne grandit sur les fenêtres qui partent du jour 1 ».
- Source : D-097 point 3 (« le plus grand écart de sens ne grandit pas, toutes fenêtres de 56 jours confondues, celles qui partent du premier jour du lot comprises »).
- Correction, si c'est bien ce qui a été vérifié : « pour chaque tension, le plus grand écart de sens ne grandit pas, toutes fenêtres confondues, celles qui partent du jour 1 comprises (D-097 point 3) ». Sinon, écrire que seule cette part du critère a été vérifiée.

**6. D-201 point 6 : renvoi ambigu.**
- Passage : « (message du 1er janvier) ». Trois messages portent cette date.
- Correction : « (`etape-6/message-textes-apres-21-janvier.md`) ».

**7. Message, paragraphe 2 : trois sources acceptées, deux expliquées.**
- Passage : « le site de l'Assemblée est en maintenance, et un vote de janvier attend deux semaines avant d'être joué. »
- Source : D-201 point 1 (« aucune ébauche des essais ne va sur ces soirs »).
- Correction : ajouter « , et aucun texte de vos essais ne convient à ces soirs ».

**Renvois du message.** Ajouter « D-102 point 1 (vous pouvez revenir sur ces choix) » et « D-163, D-181 point 6 (rien en ligne avant la réponse d'Apple) ».

## Ce qui tient

- **Dates** : jour 32 = 21 ou 22 janvier, 33 = 22 ou 23, 34 = 23 ou 24, lendemain du jour 56 = 15 ou 16 février. « Trois semaines » est juste. L'échéance du 14 ou 15 janvier tombe avant l'annonce.
- **Règle des dix jours** : les dates (11 ou 12, puis 13 ou 14) sont cohérentes entre elles si l'on compte le premier soir vide moins dix jours. La convention n'est pas écrite.
- **Décisions modifiées, signalées** : D-200 point 3 et la ligne de D-200 point 6.
- **Lectures raisonnables, déclarées** : une permutation vaut redistribution (D-196 point 1) ; la dispense de D-159 point 3 ne couvre pas la rotation.
- **Fidèles** : D-073 points 7 et 9, D-074 point 3, D-097 point 1 (ses trois exclusions sont couvertes), D-197 points 1 à 3, D-198 points 4 et 6.
- **Cinquième et tiers** : conformes à D-200 point 1 et D-196 point 10. « Près de la moitié, d'après notre premier calcul » rend bien « environ 32 sur 69, à confirmer ».
- **Fiche retirée** : conforme à D-200 point 2 ; « genre de vote » reprend les mots du message du 1er janvier.
- **Blocage du jour 32 par les formes** (D-159 point 4) : levé depuis par D-162, rien à dire.
- **Forme du message** (D-082) : aucun code ni sigle dans le corps, renvois à la fin, aucune question.
- **Rien de révélé dans le message** : ni tension, ni sujet, ni jour d'une tension. Dans D-201, seuls les deux passages de l'écart 2.
- **Budget** : la lecture sur les lois de budget est bien sans objet, et D-074 point 5 (quatre par budget) n'est pas touché.

## Limites

- **Première passe** : mon premier rapport est au dossier caché, je ne l'ai pas rouvert. Je ne peux donc pas pointer mes corrections une à une. Ce que je constate : l'en-tête signale la modification de D-200, le septième texte de commission est traité, la lecture « budget » est retirée (reste l'écart 2), le message est sans codes.
- **« Vers le 14 janvier » pour les deux textes** : D-201 point 4 ne fixe l'échéance que pour le candidat du jour 32. « Vers » couvre l'écart ; je le laisse.
- **Question d'exception du 18 janvier** : le message dit « aucun nouveau texte ne pourra partir » sans rappeler la question prévue alors (D-196). Le message du 1er janvier ne la disait pas non plus ; je ne le compte pas comme écart.
- **Non vérifié** : les comptes de la rotation (tensions, sens, commissions, absence de bloquant) sont au dossier caché. Je n'ai relu que leur énoncé.
