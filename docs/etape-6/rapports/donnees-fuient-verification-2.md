# Vérificateur : « Si les données fuient », seconde passe, 22 décembre 2026

*Vérificateur (modèle différent de la session principale), en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Relus : `/home/user/elenchos/docs/etape-6/sortie/si-les-donnees-fuient.md`, `/home/user/elenchos/docs/etape-6/rapports/donnees-fuient-equipe.md`, D-078 dans `/home/user/elenchos/docs/decisions.md`, les trois rapports cités et la question 3 du point du matin. Aucun écran vu, aucun code relu cette fois.*

**VERDICT : OK avec corrections mineures.** Le fond est juste et tout est appliqué ; restent deux phrases ambiguës en cas de panique, une tournure fausse sur « Non », et trois retouches de D-078.
**NOTE DE CLARTÉ : 7,5/10.** « En bref » et la partie 2 se suivent seuls ; la cellule `SECRET_SESSION` reste longue (dix phrases), sans que je sache la raccourcir sans perdre un fait.

**1. Corrections 1 à 12 et B1 à B9.** Toutes sont appliquées, et correctement. Les fusions sont fidèles (5 avec B1 et B3, 4 avec B2 et B4, 6 avec Back-end et B6). Le ▲ sur `ENVOI_MOT_DE_PASSE` est posé. Rien ne manque.

**2. Cellule `SECRET_SESSION`.** Elle est fidèle à la partie 4 du rapport de Back-end. Trois écarts, tous acceptables :
- le créneau du dimanche est celui de Cohérence (18h à lundi 4h), plus large que celui de Back-end (18h à 18h10), donc plus prudent ;
- « 30 jours au plus » pour le message de 18h est omis, sans dommage ;
- « Jeu coupé, rien ne presse » ne vient pas de Back-end. C'est vrai tant que la voie e-mail est éteinte, et le fichier d'équipe le dit.

Un cas reste sans issue écrite : une fuite un dimanche soir, jeu coupé, où la clé ne peut pas être changée pendant la coupure. « L'équipe choisit l'heure avec vous » le couvre pour le porteur, mais Back-end et Juridique doivent trancher (rouvrir avec l'ancienne clé, ou accepter qu'un titre change).

**3. Les trois réponses à la question 3.** L'en-tête, l'ouverture de la partie 2, le point 2 de « Par où » et la ligne du bas sont vrais dans les trois cas. Une seule tournure est fausse sur « Non » : « comme pour le lien de TestFlight » (correction 3).

**4. D-078.**
- **Statut** : juste. « Arbitré par l'équipe, à ratifier par le porteur, renversable », au titre de D-062 point 5, comme D-073 et D-077.
- **Décisions citées** : complètes (D-043 point 2, D-075 points 1 et 2, D-054, D-014, E1, D-077 point 3, P-05, §2, D-065 point 1, guide 3.6).
- **Ni plus ni moins que la page** : trois écarts.
  - Le point 1 est plus large que la page : « exception à D-043 point 2 » peut se lire comme une mise en ligne permise à toute heure (correction 4).
  - Le point 2 dit moins (la page d'incident sur le site manque) et cite mal l'art. 34, qui dit « dans les meilleurs délais » et non « sans délai » (correction 5).
  - Le point 3 dit plus : l'essai de la coupure n'est nulle part dans la page, et « avant la première invitation » est faux sur « Non » (correction 6).

**5. Test de panique.** L'ordre tient. Le renvoi du geste 3 vers le geste 5 est posé au bon endroit. Deux phrases peuvent faire faire le mauvais geste (corrections 1 et 2), et « à toute heure » se heurte à « jamais de 17h30 à 18h30 » (correction 7).

**6. Nouveautés fausses, sur-promises ou sans ▲.** Rien d'autre. « Une ligne qui la tire sur votre PC » est une promesse de l'équipe, tenable, et « PC » est le mot du guide.

**CORRECTIONS**
1. Geste 3, dernière puce, remplacer la dernière phrase par : « Le mode préparation n'est pas une coupure : il demanderait de retirer les trois clés du serveur, au risque de les perdre. Ne le faites pas. »
2. Geste 5, ligne GitHub, remplacer la dernière phrase par : « L'équipe passe par une application GitHub ▲ : ne la retirez pas sans nous le dire, sans elle l'équipe ne peut plus pousser. »
3. Partie 4, « Par où », point 1 : « ceux que vous connaissez : un message privé, par le même moyen que leur invitation ; ».
4. D-078, point 1, remplacer la deuxième phrase par : « Exception aux listes « jamais » du guide (partie 6) et du pas-à-pas App Store (5.3 et liste « jamais »), qui appliquent D-043 point 2 aux réglages et aux redémarrages, pour ce cas seulement. Les mises en ligne de code ne sont pas concernées : elles suivent les règles du moment. »
5. D-078, point 2, début : « **Un message de 18h exceptionnel, un soir, à la place de celui du jour, et une page d'incident sur le site du jeu dont il donne l'adresse**, pour tenir l'art. 34 du RGPD (prévenir les joueurs dans les meilleurs délais) : … ».
6. D-078, point 3, dernière phrase : « À essayer une fois, avant la première invitation d'un proche et en tout cas avant l'envoi à l'App Store, sur « allez-y » du porteur. » Dans la page, « Limites », après « la coupure à 0 conteneur et la réouverture », ajouter : « (l'équipe vous proposera de l'essayer une fois avant vos premiers joueurs) ».
7. Geste 6, ajouter en fin de phrase d'introduction : « Seule exception à « toute heure » : `SECRET_SESSION`, qui suit les heures de sa ligne. »

**QCM de remise (une ligne)** : « En cas de fuite de données, ratifiez-vous les trois exceptions de l'équipe (D-078) ? » · **Oui, les trois (Recommandé)** : sans elles, la fiche d'urgence contredit vos propres règles au moment où chaque heure compte · **Les voir une par une** : trois questions courtes · **Non, les règles tiennent même en cas de fuite** : la page est réécrite, et couper le jeu attend 19h ou le lundi.

**CE QUI EST CORRECT** (ne pas retoucher) : « En bref » ; l'en-tête ; l'ouverture de la partie 2 ; le tableau hors correction 7 ; les parties 3, 5 et 6 ; le modèle de message ; le point 2 de « Par où » ; les deux lignes du bas ; le fichier d'équipe.

**Décisions touchées par cette relecture** : aucune ; les corrections 4 à 6 précisent D-078 avant ratification.
**Limites** : second regard, pas regard indépendant. Droit cité de mémoire. Le texte de D-043 point 2 n'a pas été relu mot à mot cette fois (lecture de Cohérence B3 reprise). La coupure et le changement de `SECRET_SESSION` n'ont jamais été essayés. Le message aux joueurs reste à tester avec de vraies personnes.
