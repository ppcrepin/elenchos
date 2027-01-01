<!-- Vérificateur, 1er janvier 2027 : le message sur l'alerte d'un import refusé, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict** : OK avec corrections. Une seule compte vraiment : le message laisse croire que l'alerte du nettoyage marche déjà et qu'il n'a « rien à régler », alors qu'elle n'a jamais été essayée et qu'il l'a abandonnée le 28 décembre comme « trop compliquée ».

**Note de clarté** : 8/10. Une lecture suffit, l'exemple du message reçu aide. Trois phrases accrochent : « Elle partirait », « le montrera », et la dernière phrase sur Chrome et l'iPhone.

Je n'ai pas relu `docs/projet.md`, `docs/vision.md` ni `docs/decisions.md` en entier (10 minutes visées). J'ai lu les sources du brief, D-189, D-194 et l'inventaire du 1er janvier.

## Les corrections, par ordre d'importance

### C1. L'alerte du nettoyage n'est pas en service (à corriger avant l'envoi)

Sources :
- D-189 points 1, 2 et 9 : le réglage est reporté, le porteur a écrit « c'est trop compliqué », l'alerte « reste due ».
- D-194 : il dit le réglage « présent », sans essai.
- D-189 point 7 : un réglage à moitié écrit vaut une absence.
- D-146 point 3 : l'essai reste dû.
- `rapports/inventaire-1er-janvier.md` l. 60 : « Le réglage n'est pas posé ; on ne sait pas s'il l'a été. »
- UX le signalait dans son doute 4.

Trois phrases sont touchées.

1. Phrase visée : « Il passerait par le même chemin que l'alerte du nettoyage : rien de plus à régler pour vous. »
   Remplacer par : « Il passerait par le même chemin que l'alerte du nettoyage. Cette alerte-là n'a pas encore été essayée : nous ne savons pas si son réglage est juste. Un essai vérifierait les deux d'un coup. »

2. Phrase visée : « Par exemple, si le réglage de l'alerte du nettoyage est faux, aucune des deux ne part. »
   Remplacer par : « Par exemple, si le réglage de l'alerte du nettoyage manque ou est faux, aucune des deux ne part. »

3. Phrase visée : « À vous : rien à payer ni à régler, seulement votre « allez-y » pour la mise en ligne. »
   Remplacer par : « À vous : aucun réglage nouveau. Votre « allez-y » pour la mise en ligne, et l'essai de l'alerte du nettoyage, qui reste à faire de toute façon. »
   - « Rien à payer » n'est confirmé par personne (doute 3 d'UX : déduit, à confirmer par Back-end). Le retirer, ou le faire confirmer avant l'envoi.
   - D-146 point 3 parle d'un « accord sur son coût » pour l'essai. Je ne l'ai pas relu : à vérifier avant d'écrire « rien à payer ».

### C2. L'alerte peut sonner la nuit (coût manquant de l'option « Oui »)

Source : doute 2 d'UX. Le code proposé part au démarrage, sans plage horaire. `alerte.ts` envoie avec le son, valable 8 heures. Le message ne le dit nulle part.

- Soit Back-end retient l'alerte jusqu'à 9h, comme celle du nettoyage, et c'est dit dans la décision.
- Soit on ajoute, au premier point de « Ses limites », après « une fois par jour au plus. » : « Elle peut arriver à toute heure, même la nuit. »

### C3. L'option « Non » de la première question est présentée plus faible qu'elle n'est

Source : D-185 point 5. Sans la phrase du porteur, la version n'est pas tenue pour en ligne. L'équipe sait donc qu'un coup d'œil manque. Le gain réel de l'alerte est la vitesse, pas la seule façon de voir.

- Phrase visée : « Non, le coup d'œil seul : rien à construire, la liste des messages ne change pas ; mais un refus ne se voit que si le coup d'œil est fait. »
  Remplacer la fin par : « mais un refus ne se voit qu'au coup d'œil : tant que vous ne nous avez pas écrit, nous ne savons pas si les textes sont en ligne. »
- Option « Oui », phrase visée : « un refus vous arrive le jour même, même si un coup d'œil est oublié ».
  Remplacer par : « un refus vous est signalé dans les minutes qui suivent, avant même le coup d'œil ».
  - « Le jour même » promet trop si le réglage est faux.
  - Ajouter à ses coûts « il peut arriver à toute heure » si C2 n'est pas réglée par le code.

La recommandation « Oui » tient.

### C4. Seconde question : deux précisions d'honnêteté

La recommandation « Non » est bien justifiée, et même plus forte que ne le dit le message. Après le 21 janvier, les textes arrivent « avec peu d'avance » : le jeu aura presque toujours moins d'une semaine devant lui. Un message « le jour où cela arrive » partirait donc une fois, vers la mi-janvier, puis plus jamais. Il ne repartirait que si le stock repasse au-dessus d'une semaine, ce qu'UX laisse comme « détail pour Back-end ».

- Option « Oui, une fois », phrase visée : « un seul message, environ une semaine avant qu'un texte manque, qui rattrape un oubli à temps ; mais… »
  Remplacer par : « un message le jour où le jeu passe sous une semaine de textes ; mais ce jour est déjà connu, vers la mi-janvier, et tant que les textes arrivent avec peu d'avance il ne se redéclencherait pas ; c'est aussi un message de plus dans la liste. »
  - « Vers la mi-janvier » est mon calcul : le lot s'épuise le 21 janvier, le seuil est de sept jours. À faire confirmer par Back-end, ou écrire « déjà connu ».
- Option « Non, pas maintenant », phrase visée : « mais un oubli de notre part ne se verrait que la veille, par l'annonce du soir sans texte. »
  Remplacer par : « mais un oubli de notre part ne se verrait que la veille, par l'annonce du soir sans texte, et seulement quand elle sera en ligne (sur iPhone, avec la prochaine version). »
  - Source : `soir-sans-texte-frontend.md`, parties 1 et 4. Aujourd'hui l'annonce n'existe pas, et l'application actuelle ne la montrera jamais.

### C5. Trois phrases à éclaircir

1. Phrase visée : « Elle partirait après la réponse d'Apple. »
   Deux lignes plus haut, « partir » veut dire « être envoyée ».
   Remplacer par : « Elle serait mise en ligne après la réponse d'Apple. »

2. Phrase visée : « Et l'annonce d'un soir sans texte, en préparation, le montrera la veille dans le jeu : dans Chrome dès la mise à jour du serveur, sur iPhone avec la prochaine version de l'application. »
   Trois idées, un « le » sans référent clair, et « mise à jour du serveur ».
   Remplacer par : « Un autre filet est en préparation : la veille d'un soir sans texte, le jeu l'annoncera. Cette annonce arrivera d'abord dans Chrome, puis sur iPhone avec la prochaine version de l'application. »

3. Phrase visée : « Une vraie panne et une erreur de notre part, comme des textes pas encore prêts mis en ligne par mégarde, donnent le même message. »
   Un refus n'est jamais une panne : c'est un défaut du lot ou d'un réglage.
   Remplacer par : « Un défaut dans les textes et une fausse manœuvre de notre part, comme des textes pas encore prêts mis en ligne par mégarde, donnent le même message. »

### C6. Le travail (mineur)

- Phrase visée : « À nous : un petit changement dans la base de données, une relecture du code et l'avis de notre spécialiste du droit. Environ une demi-journée. »
- La demi-journée est celle de Back-end seul. Son rapport dit : « plus le texte, Cohérence et le Vérificateur ». D-185 point 6 ajoute la revue de code et Juridique.
- Remplacer par : « À nous : environ une demi-journée de construction, puis les relectures et l'avis de notre spécialiste du droit. »

### C7. Plus court sans rien perdre (facultatif)

- Supprimer le quatrième point de « Ses limites ». Le titre « Le coup d'œil, dans tous les cas » et la question 1 le disent déjà. Si vous tenez à le garder, une phrase suffit : « Le coup d'œil reste donc nécessaire. »
- Dans « Une seconde alerte », fusionner deux phrases.
  - Phrases visées : « Dans les semaines qui viennent, ce message vous dirait surtout ce que nous vous aurons déjà dit. Il ne vous apprendrait quelque chose que si une mise en ligne prévue avait échoué sans que personne le voie. »
  - Remplacer par : « Ce message vous redirait ce que nous vous aurons déjà dit, sauf si une mise en ligne avait échoué sans que personne le voie. »
- Le reste est déjà au plus court.

## Les huit contrôles

1. **Exactitude** : C1, C3, C4 et C6. Le reste est conforme.
   - Refus sans bruit, lot précédent gardé : `textes.ts` l. 15 et 500, D-185 point 5.
   - Vérification au seul démarrage : `importerAuDemarrage`.
   - Un envoi par jour au plus, même compte : proposition de Back-end.
   - Seuil de sept jours : `JOURS_D_AVANCE`.
   - « Les premiers nouveaux textes ne l'attendront pas » : D-185 point 6.
   - Chrome avant l'iPhone : rapport de Front-end.
   - « Le plus souvent juste après une mise en ligne » : interprétation raisonnable, je la laisse.
2. **Décisions modifiées** : rien n'est modifié sans le dire.
   - L'extension de l'exception de D-125 point 2 et de la liste fermée est bien l'objet de la question 1 (« un message de plus dans la liste que vous avez validée »).
   - Écart de forme avec D-185 point 7 : la demande du coup d'œil et l'explication de l'alerte partent dans le même message, au lieu de deux temps. UX le signale. Acceptable, à noter dans l'entrée du journal.
3. **Décisions écartées réintroduites** : rien à signaler.
4. **Lignes rouges** : rien à signaler dans ce que j'ai lu. Le texte de l'alerte ne porte ni nom, ni opinion, ni motif, et ne va qu'au compte du porteur. Je n'ai pas relu le §9 ligne à ligne.
5. **Sur-promesses** : « rien à payer ni à régler » (C1), « vous arrive le jour même » (C3), « le montrera la veille » pour une annonce pas encore construite (C4, C5), « rattrape un oubli à temps » (C4).
6. **Clarté** : 8/10, voir C5 et C7. Aucun code ni numéro dans le corps, les renvois sont à la fin : D-082 est tenu.
7. **Format** : conforme.
   - En-têtes : « Alerte refus » et « Bientôt vide » font 12 caractères chacun.
   - Libellés : 2 à 5 mots, recommandée en premier, deux options par question.
   - Les descriptions sont longues : après corrections, vérifier qu'elles tiennent à l'écran du QCM.
   - « Tu » dans l'alerte, « vous » dans le message : correct (D-126 point 8 a).
8. **Niveau d'exigence et circuit** :
   - UX est l'auteur, Back-end et Front-end sont sources : circuit correct. Le brief ne mentionne pas de passage par Cohérence : à confirmer.
   - Juridique n'a pas vu les deux textes d'alerte. Le message le dit comme travail à venir : acceptable.
   - L'orchestrateur a retouché deux endroits, pas un : la phrase sur Chrome et l'iPhone, et « spécialiste juridique » devenu « spécialiste du droit ». Sans conséquence, mais à dire.
   - Ce qui manque pour un niveau d'expert : C1 et C2, deux coûts réels de l'option recommandée.

## Ce qui est correct (ne pas retoucher)

- Le titre, les deux premiers paragraphes et la section du coup d'œil, fidèles au brouillon de D-185 point 7.
- Les deux textes d'alerte et leur présentation en citation.
- « Il n'irait qu'à vous. »
- Les deux premiers points de « Ses limites », sauf l'ajout de C1 et celui de C2.
- Le titre « Une seconde alerte, que nous ne recommandons pas » et la recommandation « Non » de la seconde question.
- Les en-têtes, les libellés et l'ordre des options du QCM.
- La ligne de renvois en fin de message.

## Décisions antérieures touchées

Aucune par mes corrections. C1 s'appuie sur D-189, D-194 et D-146 point 3, que le message ne citait pas : ajouter D-189 points 2 et 9 et D-146 point 3 aux renvois.

## Limites et doutes

- Lecture seule, aucun test lancé.
- Je n'ai pas vérifié l'état réel du réglage de l'alerte : les sources se contredisent (D-194 « présent », inventaire « pas posé »). La formulation de C1 reste juste dans les deux cas.
- À tester avec le porteur, repris d'UX : les deux écrans verrouillés montrés trois secondes sans contexte. Comprend-il quoi faire ? Distingue-t-il les trois alertes ?

Fichiers :
- docs/etape-6/message-alerte-import.md
- docs/etape-6/rapports/alerte-import-ux.md
- docs/etape-6/rapports/soir-sans-texte-frontend.md
- docs/etape-6/rapports/c21-registre-sans-premier-jour-corrections-backend.md
- docs/etape-6/rapports/inventaire-1er-janvier.md (l. 60)
- docs/decisions.md (D-125, D-185, D-189, D-194, D-197)
- jeu/src/serveur/alerte.ts
- jeu/src/serveur/textes.ts
- jeu/src/serveur/planificateur.ts (l. 535-539)
