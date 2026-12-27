<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La note sur la rémunération : la relecture de Cohérence

**VERDICT : compatible avec réserves.** Trois points bloquent l'envoi au porteur, tous dans le message et son QCM. La note rapporte les trois avis fidèlement dans l'ensemble. Aucune option recommandée ne franchit une ligne rouge.

Fichiers relus : `docs/etape-6/remuneration-note.md` et `docs/etape-6/message-remuneration.md`, contre les trois avis, `docs/projet.md`, `docs/produit.md` (sections 6 et 7) et les entrées D-002, D-042 à D-044, D-063, D-075 à D-079, D-082, D-102, D-110, D-158, D-178.

---

## Bloquant

### B1. Question 3, troisième option : elle revient sur un choix du porteur sans le dire
- Livrable : « **Aucune contribution** : rien ne change, et tout le financement repose sur vous. »
- Source : D-042 point 3 décide « à l'ouverture, une contribution libre ». L'option non retenue en octobre était « gratuit financé hors du jeu seulement ». Choisir « Aucune contribution » défait donc ce choix. « Rien ne change » est faux.
- Correction : « **Aucune contribution** : vous revenez sur votre choix d'octobre ; tout le financement repose sur vous. »
- À ajouter aux décisions touchées de la note : « **D-042 point 3** : la troisième option de la question 3 (« Aucune contribution ») le modifierait ; elle reprend l'option écartée en octobre. »

### B2. « Aucune trace de qui a donné » : glissée dans l'énoncé, règle mal citée, Apple oublié
Trois défauts sur le même point.

1. **Le porteur ne peut pas la refuser.** Question 4 : « Dans tous les cas, nous proposons que le jeu ne garde aucune trace de qui a donné. » Game design la renvoie au porteur, et D-178 point 2 dit : « Toute option qui touche D-042 […] revient au porteur ». UX le signale elle-même sans trancher.
2. **La note cite la mauvaise règle.** Note, partie 6 : « une règle plus stricte que l'actuelle (« personne dans le cercle ne sait qui paie ») ». C'est la règle 2. Game design vise la règle 4 : « Ce qu'on sait de qui paie ne se croise jamais avec ce que la personne a répondu » (`produit.md` §6).
3. **Apple saura.** La note le dit (« Juridique demande qu'on vous le dise »). Le message et le QCM ne le disent pas. Et la faisabilité n'est pas confirmée par Back-end.

Trois façons de régler le premier défaut :
- **Sortir la phrase de la question 4 et la dire dans le message, comme une proposition commune, refusable (Recommandé)** : les trois avis s'accordent, elle va dans le sens de la règle, rien n'est décidé tant que Back-end n'a pas confirmé.
- Une cinquième question : dépasse le plafond de quatre.
- Remplacer la question 4 par elle : la question 4 est la plus proche d'un choix courant (l'option « Réglages » tient les cinq règles à la lettre), mais ses deux variantes lisent la règle 3, donc elle revient aussi au porteur.

Corrections :
- Question 4, énoncé : « Où proposer la contribution libre, un don qui n'apporte rien dans le jeu ? »
- Message, après la phrase sur le second tour : « Nous proposons tous les trois que le jeu ne garde aucune trace de qui a donné. Apple, lui, le saura, puisque le paiement passe par lui. Nous devons encore vérifier que c'est faisable. Vous pourrez refuser cette proposition. »
- Note, partie 6 : « Pour Game design, c'est une règle plus stricte que l'actuelle, qui dit seulement que ce qu'on sait de qui paie ne se croise jamais avec les réponses ; elle vous revient. »

### B3. Le message se contredit sur le moment de décider
- Livrable : « Rien ne se décide avant la sortie sur l'App Store » et « Quatre questions suivront, quand vous nous aurez dit que vous avez lu. » En-tête du fichier : « À envoyer après l'envoi à Apple. »
- Source : D-178 point 2, « À faire après la sortie sur l'App Store ». L'envoi à Apple n'est pas la sortie. Si le QCM part avant la sortie, le porteur décide avant la sortie.
- Autre effet : l'option « Dès la sortie » de la question 2 n'a de sens que si la réponse arrive avant, et la version envoyée à Apple ne contient pas l'achat.
- Deux corrections possibles :
  - **Le message et le QCM attendent la sortie (Recommandé)** : c'est D-178 point 2 à la lettre. En-tête : « À envoyer après la sortie sur l'App Store. » L'option 2 de la question 2 devient « **Dès que possible** : c'est la lettre de votre choix d'octobre, mais en pleine campagne, et avant de savoir à quel nom recevoir l'argent. »
  - Envoi avant la sortie : écrire « Rien ne presse : vos réponses ne changent rien avant la sortie sur l'App Store. » et inscrire que D-178 point 2 est modifié.

---

## À corriger

### C1. « 35 € par mois aujourd'hui » est donné pour plus sûr qu'il n'est
- Livrable (note et message) : « Aujourd'hui, le jeu vous coûte environ 35 € par mois ».
- Source : le tableau de la note dit lui-même que l'hébergeur coûte 0 € jusque vers le 20 janvier 2027, et que le domaine et les e-mails ne sont « pas encore achetés ni activés ». D-063 : toute facturation qui démarre seule est signalée avant, avec le choix d'arrêter.
- Correction, note : « **Aujourd'hui, environ 8 € par mois ; environ 35 € à partir de fin janvier 2027** (420 € par an), quand l'essai gratuit de l'hébergeur se termine. Votre accord vous sera demandé avant. »
- Correction, message : « Le jeu vous coûtera environ 35 € par mois à partir de fin janvier, sans compter votre abonnement Claude ni votre temps. »

### C2. « Ces frais montent peu avec le nombre de joueurs » contredit le tableau
- Source : note, partie 1 : 35 € aujourd'hui, 110 à 360 € à 1 000 joueurs, 700 à 1 450 € à 10 000.
- Correction, message : « Presque tous ces frais sont fixes : un texte par jour coûte autant pour 100 joueurs que pour 100 000. Vers 1 000 joueurs, comptez tout de même 110 à 360 € par mois. »

### C3. Le délégué : « viendra plus tard » efface une décision
- Livrable (message) : « Le gros poste viendra plus tard : un professionnel chargé de veiller sur les données ».
- Source : D-044 point 4 (délégué « nommé avant l'ouverture »), reporté « après la publication » par D-075 point 1. Il n'est pas lié à un nombre de joueurs.
- Correction : « Le gros poste est un professionnel chargé de veiller sur les données des joueurs : 500 à 900 € par mois. Vous avez décidé de le nommer, et sa nomination a été reportée après la sortie. »
- À ajouter au message, une phrase : « Des dépenses uniques ont aussi été reportées : 8 600 à 22 000 €, selon nos estimations. »

### C4. Les recettes « nettes » ne comptent pas la TVA
- Livrable : « Recette nette par mois » ; « Seule la commission d'Apple l'est : 15 % ».
- Source : Juridique, 2.2 : « Par l'achat intégré, c'est Apple qui vend et qui collecte la TVA ». Le calcul de Game design retire seulement 15 %. UX ajoute (de mémoire) que les 15 % demandent une inscription, 30 % sinon.
- Correction, sous le tableau : « Ces recettes retirent seulement les 15 % d'Apple. Elles ne retirent pas la TVA, qu'Apple collecte sur un achat intégré (Juridique) : elles sont donc sans doute trop hautes, d'environ un sixième (à vérifier). Les 15 % demandent une inscription à un programme d'Apple ; sinon, c'est 30 % (UX, de mémoire). »

### C5. « Reçus fiscaux : Oui » est conditionnel
- Livrable : note, partie 4, « Oui : réduction d'impôt » ; question 3 : « des reçus fiscaux pour qui donne, l'accès aux fondations, et votre adresse reste privée ».
- Source : Juridique : conditions à remplir, « Rescrit recommandé […] car le sujet politique peut faire hésiter l'administration ». La note pose elle-même la question non résolue du reçu pour un paiement passé par Apple.
- Correction, note : « Oui, si l'administration reconnaît l'intérêt général ; pour un paiement passé par Apple, la question reste ouverte ».
- Correction, question 3 : « **Une association d'intérêt général (Recommandé)** : des reçus fiscaux si l'administration l'accepte, l'accès aux fondations, votre adresse non publiée ; il faut deux membres, un nouvel accord des joueurs, et des frais chaque année. »
- D-063 et D-042 point 4 : la note chiffre la structure (200 à 250 €, puis 600 à 1 500 € par an). La phrase « Ces questions ne demandent aucune dépense » devient : « Ces questions ne demandent aucune dépense aujourd'hui. Une association coûterait 200 à 250 € à créer, puis 600 à 1 500 € par an (notre estimation). »

### C6. La liste des engagements oublie deux règles sur cinq, et en déforme une
- Livrable : note, partie 3, six engagements.
- Source : `produit.md` §6. Manquent la règle 3 (jamais de demande à 18h, en relance, pendant les 90 secondes, ni juste après une réussite) et la règle 4. La règle 5 dit « la liste des organisations qui financent le jeu est publique ; un joueur qui donne n'y figure jamais ». « La liste des financeurs est publique » laisse croire que les donateurs y figurent.
- Correction, liste complète :
  - « le jeu est gratuit ;
  - les données ne sont ni vendues ni exploitées, et il n'y a pas de publicité ;
  - rien de ce qui fait jouer, gagner, deviner ou avancer le portrait n'est payant ;
  - personne dans le cercle ne sait qui paie ;
  - on ne demande jamais d'argent dans le message de 18h, en relance, pendant les 90 secondes du jeu, ni juste après une réussite ;
  - ce qu'on sait de qui paie ne se croise jamais avec les réponses ;
  - aucun argent politique ; la liste des organisations qui financent est publique, et un joueur qui donne n'y figure jamais. »
- Partie 2 : « Aucune relance n'est permise (Game design) » est mal attribué. Correction : « Aucune relance n'est permise : c'est votre règle. »

### C7. Options 8 à 12 : décisions mal attribuées, ligne rouge dite « à changer », promesse non dite
- Livrable : « **D-042 point 2** : intact. Les options 8 à 12 le changeraient. » ; option 12 : « **À changer**, et c'est une ligne rouge » ; « **D-002** : aucune option recommandée ne touche la promesse. »
- Sources : les options 9 et 10 changent D-042 point 3 et la règle 1, pas le point 2 (Game design, Juridique 2.5). Les lignes rouges du §9 sont « non négociables ». D-178 point 2 demande que les options qui touchent la promesse soient « dites comme telles ». Game design : la publicité et les données cassent la promesse ; le cercle « mécène » met un désaccord en scène (§9).
- Corrections :
  - Tableau, option 12 : « **Exclue** : ligne rouge du projet (aucun chiffre public sur ce que pensent les joueurs ; rien ne sort du cercle) ».
  - Décisions touchées : « **D-042 points 2 et 3** : intacts. L'option 8 changerait le point 2 (publicité) et la règle 2. Les options 9 et 10 changeraient le point 3 et la règle 1. L'option 11 changerait le point 2, D-043 point 3 et D-057 point 5 (Game design). L'option 12 changerait le point 2 et la règle 4, et franchit deux lignes rouges du §9 : elle est exclue. Pour Game design, le cercle « mécène » de l'option 8 met aussi un désaccord en scène (§9). »
  - « **D-002** : aucune option recommandée ne touche la promesse. Les options 11 et 12 la toucheraient (Game design) : des réponses qui servent hors du cercle ne sont plus sincères. »

### C8. Décisions touchées manquantes
À ajouter à la liste de la note :
- « **D-076 point 3** : une rémunération (question 1, deuxième option), une licence (option 6) ou la vente d'objets (option 7) le changeraient aussi : ce sont des activités professionnelles ou commerciales (Juridique, Game design). »
- « **D-042 point 3, règle 5** : deux lectures restent ouvertes et vous reviennent : une aide d'une collectivité ou d'un ministère est-elle « l'argent d'un élu » (Game design et Juridique divergent), et un élu qui joue peut-il donner 2 € (UX). »
- « **D-042 point 3, le mot « libre »** : Apple n'accepte que des prix fixes (UX, de mémoire). « Libre » voudrait alors dire « au choix entre quelques montants ». C'est une lecture de votre choix. »
- « **D-042 point 2** : les conditions d'utilisation qui doivent porter l'engagement ne sont pas encore écrites. Juridique demande qu'elles le soient avant le premier euro. »
- « **D-076 point 1** : un joueur de 15 à 17 ans pourrait payer ; question ouverte (Limites). »
- « **D-044 point 1** : une licence des textes engage votre responsabilité éditoriale sur des textes écrits avec une IA (Game design). »

### C9. Désaccords non nommés ou durcis
- **Les montants.** Game design : « On donne le montant qu'on veut », exemple à 15 €, hypothèses de 10 à 30 € par an. UX : trois prix fixes, 2, 5 et 10 €. À ajouter comme point 8 : « **Les montants.** Game design : le montant qu'on veut. UX : trois prix fixes (2, 5 et 10 €), parce qu'Apple ne permet pas de montant libre (de mémoire). Les recettes de Game design supposent 10 à 30 € par donateur et par an. »
- **Point 3, don mensuel.** Game design renvoyait la règle d'Apple à Juridique. Correction : « Game design : l'ouvrir six mois après le don ponctuel, s'il a trouvé des donateurs, et sous réserve de la règle d'Apple, qu'il laissait à Juridique. »
- **Point 4, UX.** UX écrit aussi « à étudier dans la note de D-178 […] l'affichage des frais couverts ». Correction : « UX : aucun chiffre dans le jeu pour cette version ; elle renvoyait à cette note l'étude d'un affichage des frais couverts. »
- **Point 5, la carte.** UX la place « en haut de Moi », pas « sur l'écran du portrait ». Correction : « une carte affichée une seule fois, en haut de l'onglet Moi, près du portrait ». Question 4 : « affichée une seule fois, en haut de Moi ».
- **Question 4, option recommandée.** Elle perd le site (Game design) et l'annonce hors du jeu (UX). Correction : « **Dans les Réglages (Recommandé)** : on la trouve si on la cherche, jamais à 18h, ni pendant le jeu, ni dans le cercle ; annoncée une fois hors du jeu ; elle rapportera peu. » Ligne « Vient de » : « Notre spécialiste du jeu l'ajoute aussi au site ; notre juriste écarte un bouton sur les pages que cite la fiche de l'App Store. »

### C10. « La seule voie qui pourrait payer une personne » contredit la partie 2
- Livrable : option 6, « C'est la seule voie qui pourrait payer une personne (Game design) » ; partie 2 : les dons paieraient un salaire vers 50 000 joueurs. Question 1 : « rien de permis ne peut payer une personne ».
- Source : Game design, question 1 : « Seules la licence et, à grande échelle, les dons peuvent y mener » ; licence : « Ce que ça rapporte : inconnu ». Juridique : « Le droit d'auteur sur des textes écrits avec une IA est incertain. »
- Correction, option 6 : « Avec les dons à très grande échelle, c'est la seule voie qui pourrait payer une personne (Game design). Ce qu'elle rapporterait est inconnu, et le droit d'auteur sur des textes écrits avec une IA est incertain (Juridique). »
- Correction, question 1 : « **Faire durer le jeu (Recommandé)** : sous 10 000 joueurs, d'après nos hypothèses, rien de permis ne paie une personne ; on en reparle à ce seuil, chiffres en main. »
- Même réserve, question 2 : « plus tôt, d'après nos hypothèses, le don rapporterait quelques dizaines d'euros par an ».

### C11. Ce qui reste à trancher, et par qui
- Livrable : « Les points 3 à 7 resteraient à trancher » ; « toutes reviennent au porteur (D-102 point 3) ». Or le QCM ne pose ni l'argent public, ni les deux interdits de Game design, ni le don mensuel.
- Correction, fin de la partie 7 : « Les quatre questions ne couvrent pas tout. Vous reviendront plus tard, parce qu'elles lisent vos règles : l'argent public, le don d'un élu, les deux interdits proposés par Game design (aucun lien avec l'assiduité ; jamais d'appel aux dons dans l'annonce d'un arrêt). L'équipe tranchera elle-même, et vous le dira : le mot à l'écran, les chiffres affichés, le don mensuel si Apple le permet. »
- « choisie avant l'ouverture » : ni Juridique ni un autre avis ne le dit, et « ouverture » se confond avec « l'ouverture au public » de D-042. Correction : « Ce serait la forme de Juridique, choisie avant d'ouvrir la contribution ».

### C12. Le mot « don » tranche le désaccord 7 sans le dire
- Livrable : « Un don libre », « ouvrir les dons » (message) ; « Don ponctuel sans avantage (déjà décidé) » (note).
- Source : D-042 point 3 dit « contribution libre ». Juridique distingue le « pourboire » en nom propre du « don » à une association ; Apple réserve la collecte de dons aux organismes agréés.
- Correction : partout où le texte parle en son nom, « contribution libre ». Message : « Une contribution libre, c'est-à-dire donner sans rien recevoir dans le jeu, rapporterait peu au début » ; « pour ouvrir la contribution ». Note, option 2 : « Contribution libre ponctuelle (déjà décidée) » ; option 3 : « La même, chaque mois ». « Don » reste quand on rapporte Game design ou Juridique, et pour l'association.

### C13. Message : « (texte 1) »
- Livrable, renvois : « la note d'options (texte 1) ». Reste d'une numérotation interne ; « texte » désigne dans le projet le texte du jour.
- Correction : « la note d'options : `docs/etape-6/remuneration-note.md` ».

---

## Mineur

- **M1. Vocabulaire.** « hors de la partie », « pendant la partie » : le projet dit « les 90 secondes ». Correction : « pendant les 90 secondes du jeu ».
- **M2. « Rien de payant n'aide à jouer »** rétrécit la règle 1 (entrer, inviter, portrait, quatrième cercle, données). Réglé par C6.
- **M3. iPhone seul.** « Il se joue sur iPhone » oublie Chrome. Correction : « Il se joue sur iPhone, et dans Chrome pour quelques proches ».
- **M4. Totaux.** Game design écrit « environ 8 600 à 22 000 € » et « sans l'aide humaine » pour 100 000 joueurs. Rétablir « environ » et « sans compter votre temps ».
- **M5. Publicité.** « 150 à 1 800 € par mois » : ajouter « (hypothèse, prix cités de mémoire) ».
- **M6. Hypothèse haute.** 1 060 € pour des frais de 700 à 1 450 € : elle ne couvre tout que si les frais sont dans le bas de la fourchette. Message : « Elle ne paierait tous les frais que vers 10 000 joueurs, dans notre hypothèse la plus haute, et si les frais restent bas. »
- **M7. « Cette nuit ».** Juridique date ses lectures du 27 décembre. Correction : « lue le 27 décembre ».
- **M8. Numéros des règles d'Apple** dans le corps de la partie 5 : si la note part au porteur, les déplacer en fin de note (D-082).
- **M9. Message, deux idées en une phrase.** Correction : « Notre juriste recommande donc une association. Elle demande au moins deux membres, et un nouvel accord de tous les joueurs. »
- **M10. Question 4** ne définit pas « contribution libre » : réglé par l'énoncé de B2.
- **M11. Lignes « Vient de ».** L'outil de QCM n'a pas de champ pour elles. Les placer dans le message, ou les laisser tomber.
- **M12. Limites du message** : « §1 (part d'Android) » vise `produit.md` §1, pas `projet.md` §1. À préciser.
- **M13. Omissions sans effet** : l'indépendant à 250 à 350 € par mois pour le délégué ; « ne jamais rien recevoir de l'Assemblée » ; l'analyse d'impact à refaire si la forme change.

---

## Réponses aux quatre points

1. **Fidélité.** Bonne. Les sept désaccords sont attribués. Un manque (les montants), deux positions durcies (don mensuel, chiffres à l'écran), une règle mal citée (B2). Chiffres trop sûrs : les 35 € (C1), les recettes sans TVA (C4), les reçus fiscaux (C5), « rien de permis ne peut payer » (C10).
2. **Décisions.** D-002, D-042 points 1 à 3, D-043, D-044, D-063, D-075, D-076, D-079, D-158, D-178 et §9 sont cités. Inexact : le point 2 pour les options 9 et 10 (C7). Manquent : D-042 point 3 pour « Aucune contribution » (B1), D-076 point 3 pour la licence, les objets et la rémunération, les lectures de la règle 5 et du mot « libre » (C8). L'option 12 franchit deux lignes rouges, la note n'en dit qu'une et l'étiquette « À changer ».
3. **Questions.** Les quatre reviennent bien au porteur (D-102 point 3, D-110 point 3, D-178 point 2). La question 4 est la seule qui frôle le choix courant. Format tenu : 4 questions, 3 ou 4 options, recommandée en premier, en-têtes de 8 à 11 signes, libellés de 2 à 5 mots. « Aucune trace » doit sortir de l'énoncé (B2).
4. **D-082.** Tenu dans le corps : ni code ni sigle, renvois à la fin. Restent B3, C13, M9.

## Format demandé par ma définition

- **Décisions modifiées, signalées** : D-042 point 1 et D-075 point 1 (association), D-076 points 3 et 4, D-178 point 2, lectures de D-042 point 3.
- **Décisions modifiées, non signalées** : B1, C7, C8.
- **Contradictions internes** : B3, C2, C10.
- **Lignes rouges** : aucune franchie par une option recommandée ; étiquette de l'option 12 à corriger (C7).
- **Statuts inexacts** : C1, C3, C5.
- **Vocabulaire** : C12, M1, « sur l'écran du portrait » (C9).
- **Hors sources** : « choisie avant l'ouverture » (C11), à corriger. Hypothèses raisonnables, à laisser : « avant le premier euro » pour Juridique ; « notre principal désaccord ».

## Décisions antérieures touchées par cette relecture

Aucune. Je n'ai rien modifié.

## Limites et doutes

- **Je n'ai pas lu `docs/decisions.md` en entier** (plus de 4 300 lignes), seulement les entrées citées plus haut. Je n'ai lu ni `docs/vision.md` ni `docs/onboarding.md`. Une décision hors de ces entrées peut m'avoir échappé.
- **Les statuts « sourcé » des coûts ne sont pas vérifiés à la source** : je n'ai ouvert ni `docs/couts-mensuels.md` ni `docs/plan-construction.md`.
- **D-079 est marquée « à ratifier »** dans son titre. Le titre de D-083 laisse penser qu'elle l'a été ; je ne l'ai pas vérifié.
- **La TVA (C4) est citée de mémoire**, comme l'ordre de grandeur « un sixième ». À faire confirmer par Juridique.
- **Un doute pour Juridique, hors de mon rôle** : « votre adresse reste privée » avec une association. Si son siège est au domicile du porteur, l'adresse serait publique par la déclaration de l'association. Aucun avis ne traite ce cas.
- **À tester avec de vraies personnes** : faire lire le message corrigé à quelqu'un qui ne connaît pas le projet, et lui demander ce que coûte le jeu aujourd'hui et ce qu'on lui demande de décider.
