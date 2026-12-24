<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-126, le brouillon : le rapport du Vérificateur

**VERDICT : OK avec corrections.** Le fond est exact et les 16 corrections de Cohérence sont faites, mais un statut est contredit par un rapport qui existe, et la lecture de D-102 point 3 pour le lien refermé (4 d) ne dit pas ce que Juridique dit lui-même : c'est un effacement pour de bon.

**NOTE DE CLARTÉ : 7/10.** Pour une entrée de journal, elle se suit point par point ; la « Lecture de l'équipe » reste dense et le point 4 demande deux lectures.

Aucune correction ne renvoie aux spécialistes. Toutes sont des textes à poser par l'orchestrateur, sauf une demande à ajouter au onzième tour (correction 2).

---

## Les 16 corrections de Cohérence

Toutes sont faites, mot pour mot quand elle donnait un texte (2, 3, 7, 8, 9, 13, 14, 15, 16 comparés ligne à ligne). Les corrections 1, 2, 4, 11 et 12 sont changées par des faits arrivés après elle, et ces changements sont justes au regard des sources.

Une seule est défaite par un fait : la correction 10 (« aucun rapport encore »). Voir la correction 1 ci-dessous.

## Les textes repris mot pour mot

Comparés à leur source, identiques :
- la règle de tout rejeu (`liens-servis-restauration-juridique.md`, partie 4, texte 1) ;
- le texte sur l'empreinte de la carte (`empreinte-carte-liste-choix-juridique.md`) ;
- la phrase d'en-tête de l'export (`noms-export-d122-juridique-suite.md`, l. 15) ;
- la règle de Game design et la phrase modifiée de D-116 point 4 e (`deux-tensions-meme-dimanche-game-design.md`, l. 77 et 98 ; `docs/decisions.md`, l. 1513) ;
- la ligne de J10 (`docs/etape-6/regles.md`, l. 850) ;
- la phrase de la fuite et « elle peut ne pas suivre » (`docs/etape-6/sortie/note-mise-en-ligne.md`, l. 67 et 55) ;
- « Elle est finie. », « Attendre garde les deux en ligne. », « Peut partir pour Chrome : oui » (`integration1-tour8-revue-code.md`, l. 31, 77, 9) ;
- « Le code ne rétablit que des refus et des coupures », « juste au regard de D-120 » (revue du dixième tour) ;
- « Juste : on rétablit une coupure. », « Le coût est acceptable. », « C'est acceptable. », « C'est un effacement pour de bon, mais de données déjà effacées dans la base perdue », « Objection de droit : aucune. ».

Un écart sans conséquence, à laisser : en 4 e, « Juste. C'est refaire un effacement déjà fait en service. » ; la source écrit « juste » en minuscule, après « Réponse : ».

---

## Corrections

### 1. Un statut contredit par un rapport : le lot 7 écrans, phase 8, est construit

**Source.** `docs/etape-6/rapports/lot7-ecrans-phase8-construit.md` existe : « Travaux en cours, non relus », rien de poussé. Il construit la seconde boucle de `compte.js` (`ada4e4b`) et Le Cercle en échec (`e9c129e`, `fd3e341`, `5c092fd`, `73c1245`), « selon votre précision ».

Deux conséquences :
- 2 b n'est pas « demandé ; aucun rapport encore » pour ce lot ;
- la forme du Cercle en échec, que le point 7 dit « pas décidée ici », est choisie et construite. C'est un choix par délégation sans entrée.

**a. « Par point ».**
- Actuel : « demandés par l'orchestrateur ; aucun rapport encore : 2 b (intégration 1, neuvième tour ; lot 7 écrans, phase 8) ; en 4, […] »
- Proposé : « construits, non relus, rien de poussé (lot 7 écrans, phase 8, `lot7-ecrans-phase8-construit.md`) : 2 b et 7 d ; » puis « demandés par l'orchestrateur ; aucun rapport encore : 2 b pour l'intégration 1 (neuvième tour) ; en 4, ce que porte le onzième tour du lot 7 serveur ; 5 e (lot 3, septième tour) ; 7 a à 7 c (lot A, septième tour) ; »

**b. Point 2 b.**
- Actuel : « La correction (revue) : un état « injoignable » avec l'avis et « Réessayer ». Demandée par l'orchestrateur ; aucun rapport encore. »
- Proposé : « La correction (revue) : un état « injoignable » avec l'avis et « Réessayer ». Construite au lot 7 écrans, phase 8 (`ada4e4b`), non relue, rien de poussé (`lot7-ecrans-phase8-construit.md`). Demandée aussi à l'intégration 1, neuvième tour : aucun rapport encore. »
- Ajouter ce rapport à la « Source » du point 2.

**c. Point 7.**
- Actuel : « Confié au lot 7 écrans : **Le Cercle qui reste vide après un échec**, sans mot ni bouton (revue, constat 3). La revue propose l'écran d'Aujourd'hui ; sa forme n'est pas décidée ici. »
- Proposé : « **d. Le Cercle en échec montre le même écran qu'Aujourd'hui en échec** : la phrase du système pour titre, « Réessayer », la barre des onglets. C'est la proposition de la revue (constat 3). Aucun mot nouveau. Construit au lot 7 écrans, phase 8 (`e9c129e` à `73c1245`), non relu. Limite dite par l'auteur : dans sa copie, sous un message du réseau, la phrase se voit deux fois, la règle qui la cache venant du lot A ; à vérifier à l'intégration. »
- En tête du point 7 : « Trois corrections d'écran » devient « Quatre corrections d'écran » ; ajouter « et lot 7 écrans, phase 8 » au titre de la rubrique ; ajouter le rapport à la « Source ».
- Raison : je ne connais pas la « précision » donnée au constructeur. Si elle disait autre chose que la proposition de la revue, écrire ce qu'elle disait.

### 2. D-102 point 3 : le défi retiré est un effacement pour de bon, et le brouillon ne le dit pas

C'est le point principal.

**Source.** Juridique, `liens-servis-restauration-juridique.md`, « Décisions antérieures touchées » : « L'effacement des scores et le défi de Nadia retiré sont des effacements pour de bon, dans une opération que le porteur lance et dont il lit les pertes ».

Trois défauts dans la lecture du brouillon :
- il écrit « le plus proche de « ce qui efface pour de bon » ». Juridique écrit que c'en est un ;
- le score effacé (4 e) refait un effacement que la base perdue avait déjà. Le défi de Nadia, lui, existait dans la base perdue : c'est une perte nouvelle ;
- il s'appuie sur « le pas 5 le dit au porteur avant de rouvrir ». Le geste est fait au pas 3. Lire une perte après le geste n'est pas la décider.

**Mon avis.** Le point reste dans la délégation, à deux conditions. C'est une interprétation, je la donne comme telle.
- Ce que l'entrée décide, c'est de construire un geste. Rien n'est effacé tant que le porteur ne lance pas une restauration, et aucun outil n'appelle encore ces gestes (revue du dixième tour).
- L'autre voie, laisser le lien ouvert, montre des opinions hors du cercle (§9). Un QCM proposerait un choix qui n'en est pas un.
- Les conditions : le porteur lit la perte avant de lancer le pas 3 ; elle lui est dite, avec le mot, dans le message d'après coup.
- La lecture stricte de « sans exception » demanderait un QCM. Je ne la recommande pas. Si l'orchestrateur la préfère, 4 d sort de l'entrée et attend la réponse.

**a. Lecture de l'équipe, tiret du lien servi.**
- Actuel : « **Le lien servi depuis la copie, fermé au pas 3 (4 d).** C'est le point de l'entrée le plus proche de « ce qui efface pour de bon ». Il reste dans la délégation : la restauration elle-même est une décision du porteur (D-119, D-120 point 2), le ménage applique sa règle habituelle, et le pas 5 le dit au porteur avant de rouvrir. Juridique : « Le coût est acceptable. » À dire dans le message d'après coup. »
- Proposé : « **Le lien servi depuis la copie, fermé au pas 3 (4 d).** Fermer le lien n'efface rien. Sa suite efface pour de bon : le défi en cours de la personne qui avait pris ce lien est retiré par le ménage (le cas de Nadia). Juridique : « L'effacement des scores et le défi de Nadia retiré sont des effacements pour de bon, dans une opération que le porteur lance et dont il lit les pertes ». Cette entrée décide de construire le geste, pas d'effacer : rien n'est effacé tant que le porteur ne lance pas le pas 3 (D-119, D-120 point 2). Deux conditions, pour que ce soit sa décision : il lit cette perte avant de lancer le pas 3, et pas seulement au pas 5 ; elle lui est dite, avec ces mots, dans le message d'après coup. L'autre voie, laisser le lien ouvert, montrerait les réponses de l'invitant hors du cercle (§9). Juridique : « Le coût est acceptable. » »

**b. « À aligner », une ligne de plus.**
- Proposé : « `jeu/src/base/LISEZMOI.md`, pas 3, avant le rejeu des liens : la perte du défi en cours, à lire avant de lancer le geste (lecture de l'équipe, 4 d). À demander au onzième tour. »

**c. Entrées par délégation touchées, un ajout.**
- D-120, « Lecture de l'équipe », dit : « Rejouer les gestes des joueurs n'efface rien pour de bon (Juridique) ». Ce n'est plus vrai pour les liens.
- Proposé, à la fin du tiret « Entrées par délégation… » : « D-120, « Lecture de l'équipe » : « n'efface rien pour de bon » ne vaut pas pour le rejeu des liens (4 d, 4 e). »

### 3. « Le repli des liens n'est pas décidé ici » contredit 4 d

- Actuel : « **Le repli des liens (4 d) n'est pas décidé ici** : c'est un effacement pour de bon, que le porteur décide au moment de l'opération. »
- Plus bas, 4 d le fait construire et écrit « Complète D-120 point 1, condition 8 ».
- Proposé : « **Le repli des liens (4 d)** : cette entrée décide de construire le geste, pas de s'en servir. S'en servir est un effacement pour de bon, que le porteur décide au moment de l'opération. »

### 4. Le onzième tour : dire ce qu'il porte

Voir la réponse à la question 4. Les textes :

**a. « État », lot 7 serveur.**
- Actuel : « Onzième tour : demandé ; aucun rapport encore ; »
- Proposé : « Onzième tour : demandé par l'orchestrateur ; aucun rapport encore. Il porte les constats 1 à 3 et les remarques 1 à 7 de la revue du dixième tour, les textes de Juridique pour le LISEZMOI et les tests (textes 2 à 8 de son premier avis) et l'ajout au test des secrets. Le constat 4 est réglé par le second avis de Juridique (4 a). La remarque 8 est réglée ici (4 c) ; »

**b. Point 4 a.**
- Actuel : « Ce test des secrets est à étendre (Juridique, condition 4). Limite (revue, remarque 6) : une carte revenue à un texte déjà dans la copie n'est pas rangée ; cas très rare. »
- Proposé : « Le texte dit ce test au présent : il n'est pas encore construit. L'ajout est demandé au onzième tour (Juridique, condition 4). Limite (revue, remarque 6), à écrire au onzième tour : une carte revenue à un texte déjà dans la copie n'est pas rangée ; cas très rare. »

**c. La liste abîmée passe de « Ne décide pas » au point 4 c.** Elle est demandée au onzième tour (constat 2) : c'est donc un choix.
- Retirer de « Ne décide pas » : « une liste abîmée après la restauration : la revue du dixième tour propose qu'elle vaille une liste qui manque (constat 2) ; »
- Ajouter en 4 c : « Une liste que l'on ne peut plus relire vaut une liste qui manque : la branche « avec les journaux, sans la liste » se décide avec le porteur (revue du dixième tour, constat 2). Demandé au onzième tour. **Précise D-120 point 1, condition 8** : « si la liste manque » couvre une liste refusée comme coupée ou retouchée. »
- D-102 point 3 tient : le repli reste la décision du porteur.

**d. Point 4 d, le sens unique.**
- Ajouter après « une garde dans la base ne laisse au ménage que fermer un lien et effacer un score » : « Elle demande une migration nouvelle (revue). »
- Raison : la note de mise en ligne devra la nommer ; le brouillon n'annonce de migration que pour le neuvième tour.

### 5. Le registre et les nombres : un point 4 f

Voir la réponse à la question 1. Texte proposé, après 4 e :

« **f. Le registre et les nombres (Juridique, textes 4 et 6).** Demandés au onzième tour.
- Le texte du registre reçoit une condition de plus, mot pour mot :
  > La note seule suffit si la panne n'a rien laissé voir ni copier, si chaque vérification a rendu `ok`, si aucune session supprimée depuis la copie n'a pu revenir, et si aucun lien servi depuis la copie n'est resté ouvert à la réouverture.
- Elle ne joue que dans la branche sans liste : ailleurs, `ok` la tient déjà (Juridique). **Modifie la lettre de D-120 point 3**, décidé par délégation. Le reste du point tient, dont « à confirmer par l'avocat ».
- Les nombres des rejeux et de la vérification se notent au registre. Ils ne se transmettent pas à l'équipe tant que la base est petite. Le porteur peut donner le nom d'un nombre qui n'est pas 0, sans le nombre. **Précise D-120 point 2** (ce que le porteur peut transmettre).
- Le pas 5 nomme une perte de plus : un lien de relecture retiré depuis la copie revient, et le porteur le retire de nouveau (texte 5 ; à vérifier par Back-end). »

Dans la « Lecture de l'équipe », tiret des entrées par délégation : ajouter « D-120 points 2 et 3 (4 f) ».

### 6. La remarque 8 : une ligne en 4 c

Voir la réponse à la question 2. Texte proposé, à la fin de 4 c :

« **Met à jour D-120 point 1** : il disait le repli « tout déconnecter » recommandé « aussi comme parade d'attente, tant que ce pas n'est pas construit ». Le pas est construit et relu (neuvième et dixième tours). Il n'est ni en ligne, ni porté par un outil. Une fois l'outil là, le repli ne sert plus que faute de liste (condition 8), sur décision du porteur. »

### 7. Le paragraphe « Source » : trois phrases inexactes

**a.**
- Actuel : « Brouillon relu par Cohérence (`d126-brouillon-coherence.md`, compatible avec réserves ; corrections appliquées), puis par le Vérificateur. »
- Proposé : « Brouillon relu par Cohérence (`d126-brouillon-coherence.md`, compatible avec réserves ; corrections appliquées), puis par le Vérificateur (OK avec corrections ; corrections appliquées). Cohérence n'a pas vu ce qui est arrivé après elle : la revue du dixième tour, les deux avis de Juridique, D-127, la phase 8 du lot 7 écrans. Le Vérificateur seul les a relus. »
- À compléter par le nom du fichier où l'orchestrateur range ce rapport.

**b.**
- Actuel : « Rien ne va en ligne avant la relecture du code et des écrans. »
- Proposé : « Hors l'intégration 1, déjà en ligne (D-127), rien ne va en ligne avant la relecture du code et des écrans. »

**c. L'ordre au journal.** L'entrée sera collée après D-127, qu'elle cite. Ajouter : « Numérotation : numéro réservé par D-125 point 4. L'entrée est inscrite après D-127, dont elle tient compte. »

### 8. « En ligne depuis 11h31 »

- Source : D-127, points 1 et 6 : poussé à 11h31, le nouveau conteneur a démarré à 11h33.
- Actuel : « en ligne depuis 11h31 (`b2ca1f0`, D-127) »
- Proposé : « poussée à 11h31, en service depuis 11h33 (`b2ca1f0`, D-127) »

### 9. Point 4 c : la phrase du développeur

- Source : revue du dixième tour, constat 1 : huit lignes, plus la ligne 131 ; correction proposée « on s'arrête, serveurs arrêtés, et la suite se décide avec le porteur ».
- Actuel : « À corriger au onzième tour : « on s'arrête, et la suite se décide avec le porteur » (D-120 point 2). »
- Proposé : « À corriger au onzième tour, aux huit lignes : « on s'arrête, serveurs arrêtés, et la suite se décide avec le porteur » ; et, ligne 131, « fait revoir le seuil, sur décision du porteur » (D-120 point 2). »

### 10. Le plan du message, point 2

Voir la réponse à la question 3.
- Actuel : « **Après une restauration** : une carte refusée reste refusée ; un lien qui avait servi ne se rouvre plus, et la personne qui l'avait pris après la copie doit en demander un autre ; une arrivée déjà lue ne revient pas. Faute de liste, c'est lui qui déciderait d'effacer les invitations en attente. »
- Proposé : « **Après une restauration** : une carte refusée reste refusée ; une invitation qui avait servi ne se rouvre plus. La personne qui l'avait prise après la sauvegarde doit en demander une autre, et le défi qu'elle avait commencé est effacé pour de bon ; une arrivée déjà lue ne revient pas. Un geste de secours est aussi en construction, que lui seul déciderait le jour venu : effacer les invitations pas encore utilisées, à renvoyer ensuite. À UX : dire « sauvegarde », pas « copie » ni « liste ». »

### 11. « Ne décide pas » et « À aligner » : trois lignes de Juridique

- « Ne décide pas », ligne des pannes : ajouter « les deux questions de Juridique pour l'avocat (un lien rouvert pris par un tiers ; la durée de garde d'un lien servi) ».
- « Ne décide pas », à UX : ajouter « l'essai de l'écran 5.14 avec de vraies personnes, demandé par Juridique ».
- « À aligner » : ajouter « `docs/etape-6/donnees.md`, l. 413 : « tant que le cercle existe » deviendrait « tant que l'invitant est dans le cercle » (Juridique, texte 9, facultatif ; lu dans le schéma, pas joué : à vérifier par Back-end d'abord). »

### 12. La longueur : ce qui peut partir

Voir « La longueur », plus bas.

---

## Réponses aux quatre questions

### 1. Les textes 4 à 9 du premier avis de Juridique

**Pas d'entrée à part. Un point 4 f dans D-126** (correction 5).
- **Texte 4 (le registre)** : oui, il faut l'inscrire. Il change la lettre de D-120 point 3, et le onzième tour le construit. Une entrée par délégation peut modifier une entrée par délégation, à condition de le dire. D-102 point 3 n'est pas touché : la condition rend le porteur plus prudent, elle n'efface rien et ne coûte rien.
- **Texte 6 (les nombres)** : oui, une ligne. Il précise D-120 point 2.
- **Texte 5 (le lien de relecture)** : une ligne, comme perte nommée au pas 5. Ce n'est pas une décision.
- **Textes 7 et 8 (un test, quatre scènes)** : non. Ce sont des travaux. La ligne « État » du onzième tour les couvre (correction 4 a).
- **Texte 9 (`donnees.md`, l. 413)** : non. Une ligne dans « À aligner », sous réserve de vérification (correction 11).
- **Les deux questions pour l'avocat, l'essai de 5.14** : « Ne décide pas » (correction 11).

Dans le message au porteur : rien de plus. La condition du registre ne joue que dans une branche qu'il déciderait le jour même, et le pas-à-pas la portera.

### 2. La remarque 8

**Pas d'entrée à part. Une ligne en 4 c** (correction 6). Le journal ne se réécrit pas : D-126 met D-120 point 1 à jour. À écrire avec la nuance : construit et relu, mais ni en ligne, ni porté par un outil.

### 3. La phrase sur le repli des liens dans le plan

**À garder, réécrite** (correction 10).
- Pour : c'est le seul geste de l'entrée dont l'usage efface pour de bon sur sa seule décision. Qu'il sache qu'on le construit est honnête.
- Contre la forme actuelle : « Faute de liste » ne se comprend pas sans connaître le projet. Et le coût manque.
- La même ligne doit dire la perte du cas ordinaire, le défi effacé (correction 2).

### 4. Ce que le onzième tour contient

**Écrire dans l'entrée ce que dit le brief** (correction 4).
- Constats 1 à 3 : le « développeur » (4 c), la liste abîmée (à passer de « Ne décide pas » à 4 c), le sens unique dans la base (4 d).
- Remarques 1 à 7 : aucune ne demande une décision. La remarque 6 est la limite de 4 a ; la remarque 5 est une perte de plus à nommer au pas 5.
- Les textes de Juridique : 2 et 3 sont en 4 d ; 4 à 6 vont en 4 f ; 7 et 8 sont des travaux.
- L'ajout au test des secrets : 4 a.
- Constat 4 : réglé par le second avis, déjà en 4 a.
- Remarque 8 : réglée par l'entrée.

La limite 3 du brouillon tombe.

---

## La longueur

5 549 mots. Environ 250 peuvent partir sans perte. Mes corrections en ajoutent autant. **La longueur finale reste la même, et elle est justifiée** : l'entrée porte sept sujets et les lettres fixées.

Ce qui peut partir :
- **Le paragraphe final « Renvois »**, en entier (environ 110 mots). Chaque renvoi est déjà à son point. Il est périmé : il cite D-119 points 1 j et 5 i et D-120 points 4 et 5, que le texte ne cite pas. D-120 n'a pas de tel paragraphe.
- **Point 4, en-tête** : « Construit et relu, OK avec corrections, sans bloquant : » et « Onzième tour : demandé ; aucun rapport encore. » redisent l'« État ». Garder la citation de la revue.
- **Point 4 e** : « Construit et relu (dixième tour, `49ed44e`). » devient « (`49ed44e`) ».
- **Point 2 a, sous-tiret** : « dont le `jeu/` est celui de `4b35d26`, avec la phrase de l'icône (D-124 ; `5c16382`) » : dit dans l'« État » et dans D-127.
- **Point 6** : « « Restaurer sans les journaux » lui est dit pour information, sans question. » et « Les deux questions ont reçu leur réponse (D-125 points 1 et 2). » : D-125 les porte.
- **Lecture de l'équipe, tiret du score (4 e)** : « , dans un pas que le porteur lance » : redit par le tiret d'avant, une fois corrigé.

À ne pas couper : les lettres mot pour mot, chaque « Modifie / Précise / Tient », le bloc « Par point », le plan du message.

---

## Les huit contrôles, en bref

1. **Exactitude** : corrections 1, 7, 8, 9. Le reste des faits vérifiés correspond aux sources.
2. **Décisions modifiées sans le dire** : D-120 point 3 et point 2 (correction 5), D-120 point 1 (correction 6), la lecture de D-120 (correction 2 c), la condition 8 (correction 4 c). Aucune décision du porteur n'est modifiée sans être nommée.
3. **Décisions écartées (§10)** : rien à signaler.
4. **Lignes rouges (§9)** : aucune touchée. 4 d protège « Rien ne sort du cercle ».
5. **Sur-promesses** : le texte de Juridique en 4 a dit au présent un test qui n'existe pas (correction 4 b). « Le cas de Hugo, le plus fréquent » vient de Game design, qui le dit plus fréquent que celui d'Éli : à laisser.
6. **Clarté** : 7/10.
7. **Format** : aucune question au porteur dans l'entrée. Le plan du message respecte l'ordre demandé.
8. **Circuit** : 7 b attend l'avis d'UX avant construction, et le brouillon le dit. 7 d (Le Cercle) est construit sans avis d'UX ni entrée : aucun mot nouveau, forme reprise d'un écran relu ; à dire dans l'entrée (correction 1 c).

**D-102 point 3, D-110 point 3, D-078 point 1, un par un.**
- Dépense : aucune. La répétition reste au porteur.
- Comptes et secrets : aucun geste. `SECRET_SESSION` reste à lui.
- Apple et publication : rien.
- Invitations des proches : rien.
- Promesse et vision : rien.
- Effacer pour de bon : corrections 2 et 3. 4 e et 5 b tiennent comme écrits. 5 d ne décide plus rien.
- Règles du jeu : 5 b et 5 e changent la lettre de la règle 18. Je suis la lecture de Cohérence, à sa condition : le porteur lit 5 e, avec le cas de Hugo, avant la mise en ligne du lot 3. Le brouillon la porte. La lecture stricte demanderait le QCM de Game design, qui est prêt.
- D-078 point 1 : la phrase de la fuite (1 c) ne permet que la coupure, à toute heure. Elle ne fait partir aucun code. Conforme, et à D-125 point 1.

## Ce qui est correct, à ne pas retoucher

- Les points 1, 3, 5 et 6, hors coupes de longueur.
- 5 d, tel que Cohérence l'a écrit.
- Les deux textes de Juridique en 4 et 4 a, mot pour mot.
- La liste des décisions du porteur touchées.
- L'ordre du plan du message, et « curseur » au lieu de « tension ».

## Limites

- **Non lus en entier** : `docs/decisions.md` (lus : D-078, D-101, D-102, D-110, D-111, D-120 à D-127 ; D-116 par recherche), `docs/projet.md` (lus : §9 et §10), `docs/vision.md`, `docs/produit.md`. C'est un écart à ma définition, fait pour tenir dans le temps de la passe.
- **Rapports lus en entier** : la revue du dixième tour, les deux avis de Juridique, le rapport de Cohérence. **Lus en partie** : la phase 8 du lot 7 écrans (l. 1 à 106), la revue du lot 3 (constats), l'avis de Game design (l. 20 à 109). **Par recherche seulement** : les revues de l'intégration 1 (septième et huitième tours), du lot A (cinquième et sixième tours), du lot 7 serveur (neuvième tour), les deux fichiers des noms de l'export, la note, `annonce-chrome-24-verificateur.md`.
- **Non ouverts** : `integration1-tour8-construit.md`, `lotA-tour6-construit.md`, `lot3-tour6-construit.md`, `lot7-serveur-tour10-construit.md` (deux lignes par recherche), `note-mise-en-ligne-tour8-coherence.md`, `prix-repetition-restauration.md`. Les points 3 a à 3 h et les nombres de 4 c (« cinq lectures », « sept ») ne sont donc pas revérifiés : je m'appuie sur Cohérence.
- **Aucun rapport** sous les noms `integration1-tour9*`, `lotA-tour7*`, `lot3-tour7*`, `lot7-serveur-tour11*` : ces statuts « demandé » sont cohérents avec le dossier. Je ne peux pas prouver que la demande est partie.
- **Le brief du onzième tour et la « précision » sur Le Cercle** : je ne les ai pas vus. Je reprends ce que vous m'en dites.
- **Git et le code** : aucun accès. Les commits, ce qui est sur `main` et la lecture de `portrait_dimanche` restent ceux de l'orchestrateur.
- **La correction 2 est une interprétation** de « sans exception ». Elle laisse un jugement à l'orchestrateur : délégation aux deux conditions, ou QCM.
- **Second regard, pas regard indépendant.**
- **À essayer avec de vraies personnes** : rien de neuf. L'essai de 5.14 demandé par Juridique reste à faire.

Fichiers :
- (scratchpad de la session) d125-brouillon.md
- docs/decisions.md
- docs/etape-6/rapports/d126-brouillon-coherence.md
- docs/etape-6/rapports/lot7-serveur-tour10-revue-code.md
- docs/etape-6/rapports/liens-servis-restauration-juridique.md
- docs/etape-6/rapports/empreinte-carte-liste-choix-juridique.md
- docs/etape-6/rapports/lot7-ecrans-phase8-construit.md
- docs/etape-6/rapports/deux-tensions-meme-dimanche-game-design.md
- docs/etape-6/rapports/lot3-tour6-revue-code.md
