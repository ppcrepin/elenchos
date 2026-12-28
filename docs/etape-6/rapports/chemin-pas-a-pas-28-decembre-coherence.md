<!-- Cohérence, le chemin et le pas-à-pas au 28 décembre, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le chemin et le pas-à-pas au 28 décembre : Cohérence

**VERDICT : Incompatible en l'état avec D-188 à D-192, hors la ligne de tête.** Les deux lignes de tête (D-190 point 1) sont justes. Le corps des deux documents décrit encore un lundi 28 qui n'a pas eu lieu ainsi. D-190 point 7 dit que « leur mise à jour entière attend » : ce relevé en est la liste. D-186 et D-187 ne touchent aucune ligne de ces deux fichiers.

Fichiers : `docs/etape-6/chemin-app-store.md` (« chemin ») et `docs/etape-6/pas-a-pas-app-store.md` (« pas-à-pas »). Source : `docs/decisions.md`, lignes 4600 à 4673.

## A. Le chemin

1. **Chemin, l. 24 (0.2), l. 83, l. 187 et 189 (3.1), l. 319 (geste 7 bis).** Texte : « la suivante, sans doute la 26 » ; « sans doute `1.0 (26)` » ; « la 26 reçoit aussi les deux écrans ».
   Faux : les exécutions 26 et 27 n'ont rien fabriqué ; la version installée et jouée est la 28 (D-188 point 11 ; D-191 point 3, « Version 28 choisie. »).
   Remplacement : « la 28 » partout ; l. 319 : « `1.0 (28)` » ; l. 189 : « la 28 reçoit aussi les deux écrans ». Ajouter une fois, en 0.2 : « Les numéros 26 et 27 n'existent pas : ces deux fabrications ont échoué avant de rien produire. »

2. **Chemin, l. 25 (0.3).** Texte : « l'envoi le lundi 28 au soir, le soir même où vous la jouez. C'est une proposition ».
   Faux : la 28 est arrivée vers 14h20, après midi ; l'envoi passe au mardi 29 (D-188 point 11 : « jouée ce lundi, la 28 part le mardi 29 »).
   Remplacement : « Ce qui s'est passé : le serveur mis à jour le dimanche 27 ; la seconde mise en ligne le lundi 28 à 11h07 ; la nouvelle application, la 28, sur votre iPhone vers 14h20, donc après midi. L'envoi part le mardi 29 au soir, au plus tôt. Le jour de l'envoi reste votre choix. »

3. **Chemin, l. 26 (0.4).** Texte : « Le plus probable : l'envoi le mardi 29, si la nouvelle application n'est pas sur votre iPhone avant midi le lundi ; le mercredi 30, si la 25 n'est pas installée le dimanche. »
   Trompeur : ce n'est plus une hypothèse (D-188 point 11). Le mercredi 30 n'est plus un cas du dimanche : c'est le report posé au porteur si le lien ouvre Safari (D-192 point 2) ou si la correction d'un défaut connu est attendue (D-188 point 4).
   Remplacement : « L'envoi part le mardi 29 : la 28 est arrivée le lundi après midi, et vous y avez répondu le lundi. Le mercredi 30 reste la dernière date prudente : un report vous est toujours posé, jamais décidé par l'équipe. » Le reste de la ligne (les textes, le jeudi 31) tient.

4. **Chemin, l. 27 (0.5), l. 129, l. 368 (9.1).** Texte : « Avec un envoi le 28 […] la sortie tombe au plus tôt le mercredi 30 décembre » ; « Au plus tôt le mercredi 30 décembre » ; « L'App Store avant le mercredi 30 décembre : non. »
   Faux demain : l'envoi est le 29 au soir (D-188 point 11). La ligne 27 dit elle-même « un ou deux jours de plus ».
   Remplacement : « Avec un envoi le mardi 29 au soir et un accord d'Apple du premier coup, la sortie tombe au plus tôt le jeudi 31 décembre, plus probablement entre le 1er et le 5 janvier. » ; l. 129 : « Au plus tôt le jeudi 31 décembre. » ; l. 368 : « L'App Store avant le jeudi 31 décembre : non. » **Ces dates sont une déduction de la règle du document, pas une décision inscrite** (voir Limites).

5. **Chemin, l. 29 (0.7).** Texte : « puis vos deux réglages, posés ensemble avec un seul redémarrage […] Si la version 25 n'est pas encore sur votre iPhone, l'alerte se pose seule ce matin-là ».
   Faux : D-189 point 1 nomme cette ligne. L'alerte n'est pas posée ; la version minimale s'est posée seule (D-189 points 4 et 9).
   Remplacement : « Le lundi 28, le serveur a redémarré deux fois : la seconde mise en ligne, à 11h07, puis la version minimale, posée seule vers 12h20 et lue à 25. L'alerte du nettoyage est reportée : elle se pose un matin avant l'envoi ou après la réponse d'Apple, jamais entre les deux. »

6. **Chemin, l. 30 (0.8) et l. 357-358 (8.2 et 8.3).** Texte : « le lien de coupure et l'essai de l'alerte du nettoyage, oui » ; « le lundi 28 si le calendrier tient » (deux fois).
   Trompeur : les deux réponses tiennent (D-146, D-189 point 3), mais l'essai du lundi soir n'a pas eu lieu (D-189 point 3) et le lien de coupure a été remis (D-188 point 11).
   Remplacement, l. 30 : ajouter « L'essai de l'alerte est reporté avec elle. Le lien de coupure, commencé le lundi après-midi, est remis au lundi soir après 18h30 ou au mardi 29 au matin. » ; l. 357 : « le mardi 29 au matin, s'il n'a pas été fait le lundi soir » ; l. 358 : « Il se fait le soir du jour où le réglage est posé ; celui du lundi 28 n'a pas eu lieu. »

7. **Chemin, l. 77 à 94 (titre et tableau du lundi 28).** Titre : « Lundi 28 décembre : les réglages, la vidéo, puis l'envoi (la cible) ». Cette journée n'a pas eu lieu ainsi. Lignes fausses une à une :
   - l. 81-82 : faites, mais à 11h07, non « au début de la matinée », et avec un contenu de plus : la correction de l'écran vide de Deviner, choisie par le porteur vers 11h (D-188 point 11). La ligne ne la nomme pas.
   - l. 83 : « sans doute la 26 […] avant midi » : c'est la 28, installée vers 14h20 (D-188 point 11).
   - l. 84 : « les deux réglages, l'alerte du nettoyage et la version minimale à 25, puis un seul redémarrage » ; « Vous nous écrivez « Version minimale nommée : non » » : faux (D-189 points 1, 4 et 5 : cette phrase « n'est plus demandé[e] »). « Lire l'instant de création » : D-143 J5 est prouvé vers 14h25 avec la 28, « sans lire `cree_le` » (D-188 point 11).
   - l. 85 : « Le matin : le lien de coupure » : remis (D-188 point 11).
   - l. 87 : les captures : refaites sur la version en ligne `ff139639`, identiques à l'octet aux images du dépôt (D-190 point 5) ; le porteur les récupère le mardi (« Les quatre images sont sur mon PC. Rien à signaler. », D-190 point 3).
   - l. 88 : « le 18 janvier pour un envoi le 28 » : pour le 29, c'est le 19 janvier (tableau de la partie 2). « Juridique vérifie… » : fait, rien de bloquant (D-190 point 6 ter). « Le message « tout est prêt pour l'envoi » dit quelles notes coller » : faux (item 12).
   - l. 89, 90, 92 : passent au mardi 29.
   - l. 91 : l'essai de l'alerte : n'a pas lieu (D-189 point 3).
   - l. 94 : « environ trois heures et demie » : ne décrit plus aucune journée.
   Remplacement : garder le tableau comme trace, sous le titre « Lundi 28 décembre : ce qui était prévu », et placer avant lui : « **Ce qui s'est fait le lundi 28.** La correction de l'écran vide de Deviner, ajoutée sur votre réponse (vers 11h). La seconde mise en ligne (11h07), contrôlée : Logs, iPhone, Chrome. Deux fabrications sans résultat ; deux anciens certificats retirés par vous (vers 13h40) ; la fabrication 28 réussie (13h54), installée vers 14h20. La version minimale à 25, posée seule (vers 12h20). La page publique vue (vers 14h10). Le fichier « Emporter mes données » livré sur l'iPhone (vers 14h25). Votre réponse au texte du jour avec la 28 (vers 14h40). Le fichier qui fait ouvrir l'application par un lien, vu chez nous et chez Apple (vers 15h43). Non faits : l'alerte du nettoyage et son essai, reportés ; le lien de coupure, remis ; la vidéo et l'envoi, le mardi 29 (plan court `sortie/annonce-mardi-29.md`). »

8. **Chemin, l. 135 et l. 218 (3.3, « Où on en est »).** Texte : « Si la réparation de la partie 3.3 n'est pas en ligne, un relecteur parti […] reste » ; « fusionnée dans une intégration qui n'est pas encore en ligne. Elle part dans la version du dimanche 27. »
   Faux : « la réparation du relecteur (0022) est dans la version en ligne `ff139639` (lu dans git) » (D-190 point 6 bis).
   Remplacement, l. 218 : « La réparation, migration 0022, est en ligne depuis le dimanche 27 ; elle est dans la version en ligne du lundi 28, `ff139639`. » ; l. 135 : supprimer la seconde phrase.

9. **Chemin, l. 192 (3.1, dernier point).** Texte : « La version minimale passe à 25, dès que la version 25 est installée ».
   Devenu un fait (D-189 point 9).
   Remplacement : « La version minimale est à 25 depuis le lundi 28 vers 12h20, lue par le serveur ; votre iPhone joue normalement. »

10. **Chemin, l. 208 (3.2).** Texte : « Sa livraison sur l'iPhone l'est le lundi matin, quand vous lisez l'instant de création de votre compte ».
    Faux : prouvée vers 14h25 avec la 28, en cinq gestes, sans lire l'instant de création (D-188 point 11 ; D-189 point 6).
    Remplacement : « Sa livraison sur l'iPhone est prouvée le lundi 28 vers 14h25, avec la version 28 : le fichier s'enregistre, s'ouvre et se lit. »

11. **Chemin, l. 210 (3.2, « Une parade sans frais »).** Texte : « Les mots des Logs du lundi disent si les deux réglages […] sont lus. Vous répondez par oui ou par non ».
    Devenu un fait : « Clés Apple nommées : non. » ; D-143 J4 est levé (D-189 point 9).
    Remplacement : « Fait le lundi 28 : aucune ligne du démarrage ne nomme ces deux réglages ; ils sont lus. »

12. **Chemin, l. 223 (3.3), l. 88 (fin) et l. 232-233 (3.4).** Texte : « Le message « tout est prêt pour l'envoi » dit alors A ou B » ; « dit quelles notes coller ».
    Faux : « la version des notes est A, le message ne la nomme pas » (D-192 point 6) ; les notes « viennent prêtes à coller », assemblées par l'équipe (D-191 points 2 et 5).
    Remplacement : « La réparation est en ligne : les notes sont la version A. L'équipe les assemble ; vous collez un seul bloc. Le message « Tout est prêt pour l'envoi » ne nomme pas la version ; il dit si la phrase sur l'iPad ou « Open in Elenchos » en est retirée. »

13. **Chemin, l. 228 et 234 (3.4).** Texte : « alignées mot pour mot dans toutes leurs copies » ; « A fait 3 917 octets ».
    Incomplet demain : trois retraits sont prévus (l'iPad, « Open in Elenchos », la vidéo jointe), chacun « dit au porteur en une ligne et reporté dans les quatre copies » (D-190 point 6 ter, D-191 point 5). Les tailles sont justes (D-190 point 6 ter).
    Remplacement : ajouter « Trois phrases peuvent en sortir le jour de l'envoi : celle de l'iPad si aucun iPad n'est essayé, « Open in Elenchos » si le lien s'ouvre d'un toucher bref, celle de la vidéo si elle n'est pas jointe. Chaque retrait est reporté dans les quatre copies. »

14. **Chemin, l. 256 (3.6, captures) et l. 297 (ligne 14 de la partie 5).** Texte : « La Direction artistique voit les nouvelles images avant votre « Je suis prêt. » du lundi matin » ; « reste leur chemin jusqu'au PC du porteur, lundi 28 ».
    Faux demain : les captures ont été refaites sur la version en ligne `ff139639`, identiques à l'octet à celles du dépôt (D-190 point 5) ; leur arrivée sur le PC est une tâche du mardi (D-190 point 3).
    Remplacement, l. 256 : ajouter « Le 28 décembre, refaites sur la version en ligne `ff139639` : identiques à l'octet aux images du dépôt. Ce sont celles qui partent. » ; l. 297 : « mardi 29 ».

15. **Chemin, l. 274 et 275 (partie 4).** Texte : « pendant celle-ci, vos deux réglages, avec leur propre redémarrage » ; « les deux réglages du lundi ».
    Faux : un seul réglage a été posé (D-189 points 1 et 9), et D-189 point 4 dit que « le matin » de D-145 e est modifié.
    Remplacement : « la version minimale, posée seule avec son redémarrage (l'alerte est reportée) » ; « le réglage du lundi ».

16. **Chemin, l. 299 (ligne 16 de la partie 5) et l. 371 (9.4).** Texte : « un geste écrit d'avance pour retirer un ancien certificat | avant l'accord d'Apple » ; « La limite peut être atteinte dans les premiers jours ; il faudra alors retirer un ancien certificat ».
    Faux : la limite a été atteinte le 28 (exécution 27 refusée) ; le guide `sortie/retirer-un-certificat.md` est écrit et a servi ; deux certificats sont révoqués ; la réparation durable attend deux accords (D-188 point 11).
    Remplacement, l. 371 : « La limite a été atteinte le lundi 28 : vous avez retiré deux anciens certificats, ceux du 23 décembre. Avec ceux de la 25 et de la 28 en place, la prochaine fabrication envoyée passe ; la suivante sera refusée, et il faudra en retirer un, avec le même guide. Un outil qui le ferait seul est écrit, pas allumé : il attend vos deux accords, après la réponse d'Apple. » ; l. 299 : « Le guide pour retirer un certificat : écrit, utilisé le 28 décembre. La 1.0.1 : avant l'accord d'Apple. »
    Réserve : D-188 point 11 dit que 9.4 et la ligne 16 seront « à corriger » si le second accord est donné, et que « d'ici là, rien de cela n'est modifié ». La correction ci-dessus ne dit que les faits du 28 ; elle ne touche pas D-096 point 1.

17. **Chemin, l. 316 à 325 et l. 328 (partie 6, gestes 6 bis à 13).** Tous datés « Lundi 28 ».
    Faux : 6 bis, 6 ter et 7 bis sont faits (D-188 point 11) ; 7 : la version minimale seule, sans alerte (D-189) ; 8 : remis ; 9 à 11 et 13 : mardi 29 (D-190) ; 12 : reporté (D-189 point 3). L. 328 : « sauf l'alerte du nettoyage, qui ne dépend pas de la version 25 » ne tient plus.
    Remplacement : « Fait le lundi 28 » en tête des gestes 6 bis, 6 ter, 7 (avec « la version minimale seule ; l'alerte est reportée ») et 7 bis ; « Mardi 29 » pour 8 à 11 et 13 ; geste 12 : « Reporté : le soir du jour où l'alerte sera posée. » ; l. 328 : « Pour le mardi 29, l'ordre et les phrases sont ceux du plan court. »

18. **Chemin, l. 369 (9.2).** Texte : « L'envoi le lundi 28 : seulement si tout passe du premier coup ».
    Sans objet : il n'a pas eu lieu (D-188 point 11).
    Remplacement : « L'envoi le lundi 28 n'a pas eu lieu : la 28 est arrivée après midi. Il part le mardi 29 ; le mercredi 30 est la dernière date prudente. » La fin de la ligne (les textes) tient.

19. **Chemin, l. 400 (renvois, « L'alerte du nettoyage »).** Aucun renvoi à D-189.
    Ajout : « D-189 (l'alerte reportée, la version minimale posée seule par `sortie/version-minimale-seule.md`, l'essai le soir du jour où elle est posée). »

## B. Le pas-à-pas

20. **Pas-à-pas, l. 7.** Texte : « plus environ 45 minutes pour les réglages cités en 1.9, avec leurs guides ».
    Faux : l'alerte est reportée, la version minimale est posée (D-189 points 1 et 9) ; il ne reste que le lien de coupure.
    Remplacement : « plus le lien de coupure, s'il n'est pas déjà fait : 5 minutes, une vingtaine si l'outil de Scalingo n'est pas sur votre PC ».

21. **Pas-à-pas, l. 26 (« Le jour de l'envoi »).** Texte : « Si elle est sur votre iPhone avant midi le lundi 28 […] le jour de l'envoi est au plus tôt le lundi 28. »
    Faux (D-188 point 11).
    Remplacement : « La version envoyée est la 28. Elle est sur votre iPhone depuis le lundi 28 vers 14h20, et vous y avez répondu ce jour-là : le jour de l'envoi est au plus tôt le mardi 29. »

22. **Pas-à-pas, l. 62 (1.3).** Texte : « Si TestFlight en montre plusieurs, prenez celle qui est installée, et écrivez-nous son numéro. »
    Modifié : D-191 point 7, « plusieurs versions dans TestFlight : on s'arrête » ; la phrase est « TestFlight : » suivi du numéro (D-191 point 3).
    Remplacement : « Si TestFlight en montre plusieurs, arrêtez-vous, et écrivez-nous « TestFlight : » suivi du numéro installé. »

23. **Pas-à-pas, l. 64 et 66 (1.3).** Texte : « sans doute `1.0 (26)` » ; « Le jour de son arrivée, ne répondez pas… » ; « Le dimanche 27, la consigne vaut pour la 25… ».
    Faux pour le numéro ; le paragraphe de la l. 66 est passé (D-188 point 11).
    Remplacement, l. 64 : « La version à envoyer est `1.0 (28)`, installée le lundi 28. » ; l. 66 : à supprimer, ou « Fait le lundi 28. »

24. **Pas-à-pas, l. 80 à 83 (1.7).** Titre : « (5 min, lundi matin) » ; « Elle vous revient à jour lundi matin » ; « Il se fabrique lundi matin, avant l'envoi ».
    Faux : le lien de coupure, commencé lundi vers 14h15, est remis « à ce soir après 18h30 ou au mardi matin » (D-188 point 11) ; la page des fuites part à jour « avec le morceau du lien de coupure » (D-190 point 4).
    Remplacement : titre « (5 min, avant l'envoi) » ; « Elle vous revient à jour avec le morceau du lien de coupure : relisez-la une fois, puis écrivez-nous « Page des fuites relue. » » ; « Il se fabrique avant l'envoi, jamais de 17h30 à 18h30, jamais pendant la relecture d'Apple : le lundi 28 après 18h30, ou le mardi 29 au matin. »

25. **Pas-à-pas, l. 90 (1.9, premier tiret).** Texte : « (vous le voyez vous-même en 3.3) ».
    Incomplet : le fichier a été vu le lundi 28, « Serveur oui, Apple oui » (D-191 point 6).
    Remplacement : « (vu le lundi 28 : notre serveur le sert, et Apple en a une copie ; vous le constatez encore en 3.3, quand le lien ouvre l'application) ».

26. **Pas-à-pas, l. 92 (1.9, troisième tiret).** Texte : « l'alerte du nettoyage, la version minimale, et le lien de coupure. L'alerte et la version minimale se posent avec le même guide ».
    Faux : D-189 point 1 nomme cette ligne.
    Remplacement : « la version minimale, posée le lundi 28, et le lien de coupure, qui a son guide. L'alerte du nettoyage est reportée : elle n'est pas due avant l'envoi. L'équipe vérifie aussi, avec vous, que `COMPTE_PORTEUR` est absent chez Scalingo et que les journaux du routeur sont éteints. » (dernière phrase : D-190 points 4 et 6 quater).

27. **Pas-à-pas, l. 94 (1.9), l. 407 à 411 (4.5 i) et l. 461 (4.6).** Texte : « Son message vous dit aussi quel texte des notes coller, A ou B » ; « collez le texte A ci-dessous […] Puis remplacez `{REVIEW_LINK}` […] `{contact}` » ; « Le message de 1.9 vous dit lequel coller » ; « les notes, texte A ou B comme le dit le message de 1.9 ».
    Faux : les notes sont assemblées par l'équipe, le porteur colle un seul bloc (D-191 point 2) ; la version est A, le message ne la nomme pas (D-192 point 6).
    Remplacement, l. 94 : « Son message garde une ligne sur les notes : elles vous arrivent prêtes à coller, en un seul bloc. Il dit si une phrase en est retirée. » ; l. 407-409 : « collez le bloc que l'équipe vous envoie, lien et adresse déjà posés. Le texte ci-dessous est la référence, pas ce que vous collez. » ; l. 461 : « les notes, collées en un bloc, aucune `{` ».

28. **Pas-à-pas, l. 437 à 441 (4.5 i, « Quatre phrases qui dépendent du jour de l'envoi »).** Deux écarts :
    - la phrase sur l'iPad manque : « on iPad it runs in iPhone compatibility mode » « ne part que si un iPad est essayé » (D-190 point 6 ter) ;
    - l. 438, « Si le menu ne l'a pas proposé, l'équipe vous donne une autre phrase » : D-191 point 2 dit que « Open in Elenchos » « est retiré des notes si le lien s'est ouvert d'un toucher bref ».
    Remplacement : titre « Cinq phrases… » ; ajouter « **« on iPad it runs in iPhone compatibility mode »**, dans le premier paragraphe : elle ne reste que si vous avez essayé un iPad (3.6). » ; l. 438 : « Si le lien s'est ouvert d'un toucher bref, cette phrase est retirée. » Conclure : « C'est l'équipe qui fait ces retraits dans le bloc qu'elle vous envoie. »

29. **Pas-à-pas, l. 193 (3.3, « En cas de souci », dernier tiret).** Texte : « Le lien ouvre Safari, ou autre chose bloque : arrêtez l'enregistrement, et écrivez-nous les mots de l'écran. »
    Précisé : la phrase est « Le lien ouvre Safari. » ; l'envoi ne part pas tant que le lien ouvre Safari, et le report est posé au porteur (D-191 point 3, D-192 point 2).
    Remplacement : « **Le lien ouvre Safari** : arrêtez l'enregistrement, et écrivez-nous « Le lien ouvre Safari. » L'équipe vous guide ; l'envoi attend. **Autre chose bloque** : arrêtez l'enregistrement, et écrivez-nous les mots de l'écran. »

30. **Pas-à-pas, l. 233 (3.6, geste 5).** Texte : « « iPad : parcours fait » ».
    Remplacé : « « iPad : essayé. » (remplace « iPad : parcours fait » du pas-à-pas 3.6) » (D-191 point 3).
    Remplacement : « « iPad : essayé. », et ce qui a coincé. Sans iPad : « iPad : pas essayé. » »

31. **Pas-à-pas, l. 268 (4.1, « Identifiant Apple »).** Texte : « **Envoyez-le-nous** : ce n'est pas un secret. »
    Modifié : « l'identifiant Apple de la fiche est demandé le jour de la sortie, pas mardi » (D-191 point 2).
    Remplacement : « Ne nous l'envoyez pas maintenant : l'équipe vous le demandera le jour de la sortie (6.2). »

32. **Pas-à-pas, l. 454 (fin de 4.5).** Texte : « écrivez-nous seulement « bloc i rempli » ».
    Remplacé : « « La page est remplie. » (qui remplace « bloc i rempli » du pas-à-pas 4.5) » (D-190 point 3).
    Remplacement : « écrivez-nous seulement « La page est remplie. » ».

33. **Pas-à-pas, l. 487 (5.2).** Texte : « pour un envoi le lundi 28 : sur l'App Store au plus tôt le mercredi 30 décembre ».
    Faux demain (D-188 point 11). Même correction et même réserve que l'item 4 : « pour un envoi le mardi 29 : au plus tôt le jeudi 31 décembre, plus probablement entre le 1er et le 5 janvier ».

34. **Pas-à-pas, l. 549 (encadré de 6.3).** Texte : « **Un défaut est en réparation.** Aujourd'hui, un relecteur qui a quitté le cercle de démonstration n'est effacé ni par cette commande, ni au bout de 30 jours. »
    Faux : la réparation (0022) est dans la version en ligne (D-190 point 6 bis).
    Remplacement : supprimer l'encadré, ou « La réparation est en ligne depuis le 27 décembre : un relecteur qui a quitté le cercle de démonstration est effacé lui aussi. »

## Contradictions internes (après la ligne de tête)

- Chemin : la ligne de tête dit l'alerte reportée, les lignes 29, 84, 91, 274, 318 et 324 la disent posée et essayée le lundi (items 5, 7, 15, 17).
- Pas-à-pas : même contradiction entre la ligne de tête et la l. 92 (item 26).

## Lignes rouges, statuts, vocabulaire

Aucune ligne rouge touchée. Statuts : toutes les corrections ci-dessus reposent sur des décisions prises par délégation et renversables (D-188 à D-192), sauf l'ajout de la correction, qui est une réponse du porteur (D-188 point 11). Vocabulaire : rien de nouveau à signaler dans ces lignes.

## Décisions antérieures touchées

Aucune par ce relevé. Il applique D-188 point 11, D-189 points 1, 3, 4, 5, 6 et 9, D-190 points 3 à 6 ter, D-191 points 2, 3, 5, 6 et 7, D-192 points 2 et 6.

## Limites

1. **La date de sortie au plus tôt (items 4 et 33) n'est dans aucune décision.** « Jeudi 31 » et « entre le 1er et le 5 janvier » sont ma déduction de la règle du chemin (« un ou deux jours de plus »). À faire confirmer avant d'écrire.
2. **Trois faits du lundi soir ne sont pas au journal** : la révélation de 18h vue avec la 28 (D-188 point 11 : « Reste la révélation de 18h avec elle »), la phrase « Message de 18h : arrivé / pas arrivé. » (D-191 point 6), et le lien de coupure (fait lundi soir ou non). Les remplacements des items 6, 7, 21 et 24 les laissent ouverts. Si la révélation n'a pas été vue avec la 28, le jour de l'envoi est à rejuger (D-163).
3. **« Envoyée à Apple mardi 29 » est un plan, pas un fait.** La 28 a été envoyée à App Store Connect (TestFlight) le 28 ; l'envoi pour relecture attend l'« allez-y » du porteur. Aucun remplacement ne l'écrit comme fait.
4. **Hors périmètre, mais faux demain** : le pas-à-pas dit encore d'attendre « votre réponse sur la connexion par e-mail » (l. 18, 30, 256, 320, 460), alors que la réponse est donnée depuis le 26 décembre (D-147 : après la sortie ; cinq types). Ce n'est pas un effet de D-186 à D-192 ; je le signale sans le compter.
5. Je n'ai pas ouvert `sortie/annonce-mardi-29.md` ni `sortie/morceaux-mardi-29.md` : les phrases de fin citées viennent des décisions, pas de ces textes. Un écart entre eux et le journal ne serait pas vu ici.
6. Je n'ai lu de D-186 et D-187 que les titres : ils portent sur les textes d'entrée et sur le départ en journée, et aucun mot des deux fichiers ne les rencontre à ma lecture. D-180 à D-185 ne sont lus que par leurs titres (D-183 : les mots sans « l'Assemblée » partent tels quels), ce qui fonde l'item 14.
7. Les numéros de ligne sont ceux de la lecture du 28 décembre ; les deux fichiers ont des lignes très longues, une ligne citée peut porter plusieurs phrases.
8. `docs/projet.md` et `docs/vision.md` n'ont pas été relus pour ce relevé, limité par le brief aux entrées D-186 à D-192 et tenu en huit minutes.
