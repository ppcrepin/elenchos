<!-- Rapport du Vérificateur (prochaines étapes de la famille), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Prochaines étapes de la famille (Vérificateur)

## VERDICT : OK avec corrections, dont deux de fond (pas mineures) : une étape bloquante manque (les trois clés du serveur) et l'invitation des proches contredit le guide (e-mail au lieu du lien TestFlight). Toutes se règlent par remplacement de texte, sans retour aux spécialistes.

## NOTE DE CLARTÉ : 7,5/10

Structure bonne (qui fait quoi, six blocs, aucun code de décision dans le corps, renvois à la fin). Ce qui coûte : « Ce lien » sans antécédent (étape 4), « le lien de votre cercle » ambigu, et quelques mots posés sans explication (« machine Apple libre », « certificat »). D-082 est tenu pour le reste.

## Corrections (passage, puis remplacement mot pour mot)

**C1. Étape manquante, bloquante : les trois clés du serveur.** Source : `docs/etape-6/pas-a-pas-etape1.md`, 5.2 (15 min, sur l'ordinateur, dès « Elenchos est dans TestFlight », avec la date de `PREMIER_JOUR`), et 5.3 (20 min). Sans 5.2, le serveur ne sert que la page de préparation : personne ne joue. De plus, la page « Qui, durée, droits » se vérifie sur l'ordinateur (5.2, geste 7), pas « en se connectant » sur l'iPhone.

Remplacer les deux puces de l'étape 2 par :
> - Vous : dès que je vous écris « Elenchos est dans TestFlight », donner ses trois clés au serveur, depuis votre ordinateur, environ 15 minutes. Je vous donnerai la date à y écrire. Vous vérifiez ensuite que la page « Qui, durée, droits » s'affiche.
> - Vous : installer Elenchos depuis TestFlight sur votre iPhone, puis créer votre cercle, environ 20 minutes. C'est de lui que partent les invitations.

Et le titre : « **2. Le serveur, puis votre propre essai sur votre iPhone** ».

**C2. Invitation par e-mail : contraire au guide.** Source : `testflight-proches-gestes.md`, gestes 9 à 12 et encadré « Le lien public plutôt que l'e-mail (Recommandé) ». L'e-mail donne l'adresse des proches à Apple et demande d'abord l'accord de chacun ; Juridique a accepté le lien, limité et coupé sous 7 jours. Le livrable omet aussi la coupure du lien (geste 11).

Remplacer « Vous : inviter chaque proche par son e-mail dans TestFlight, environ 2 minutes par personne. Chacun installe TestFlight puis Elenchos, environ 10 minutes de son côté. » par :
> - Vous : créer un lien TestFlight, limité au nombre de vos proches, et l'envoyer à chacun en message privé, environ 2 minutes par personne. Vous ne donnez ainsi l'adresse d'aucun proche à Apple.
> - Chaque proche : installer TestFlight puis Elenchos, environ 10 minutes. Il lui faut un iPhone et 15 ans ou plus.

Et ajouter en dernière puce de l'étape 4 :
> - Vous : couper le lien TestFlight quand tous sont entrés, au plus tard sept jours après.

**C3. « Ce lien » sans antécédent, et notes de l'équipe absentes.** Source : même guide, chapeau (« quand l'équipe vous envoie les notes »), geste 3 et « Ce que ça coûte ». Le guide 5.6 est encore un brouillon : il n'est pas dans `pas-a-pas-etape1.md` (aucun titre 5.6 trouvé).

Remplacer la première puce de l'étape 4 par :
> - Moi : vous envoyer le guide de cette étape et les notes pour Apple.
> - Vous : remplir les informations de test dans App Store Connect, puis demander à Apple de relire la version de test, environ 30 minutes. Le relecteur d'Apple a besoin d'un lien spécial pour entrer dans le jeu. Le fabriquer demande une commande chez Scalingo : je vous en dirai le prix avant.

**C4. « le lien d'invitation de votre cercle » : il n'y a pas un lien, mais une invitation par proche, qui ne sert qu'une fois** (geste 13).

Remplacer « Vous : leur envoyer le lien d'invitation de votre cercle. » par :
> - Vous : envoyer ensuite à chacun son invitation à votre cercle, depuis Elenchos. Une invitation par proche.

Et à l'étape 5, « lui envoyer le lien de votre cercle » par « lui envoyer son invitation à votre cercle ».

**C5. Plan B : trop affirmatif, et son état n'est pas dit.** Source : `envoi-apple-refus.md` (« il faudra peut-être », « personne ne l'a encore essayé ») ; D-092 point 3 ; `plan-b-signature.md`, 1.11 bis.10 (deux « allez-y »).

Remplacer « Si elle la refuse encore, il faudra le plan B. » par :
> Si elle la refuse encore, je lis d'abord ce qu'Apple reproche. Il faudra sans doute le plan B.

Remplacer « Vous, seulement en cas de plan B : fabriquer le certificat sur votre PC, environ 45 minutes, puis 5 minutes un autre jour. » par :
> - Vous, seulement en cas de plan B : fabriquer vous-même la signature sur votre PC, environ 45 minutes, puis 5 minutes un autre jour, sans rien payer. Le guide est écrit, mais personne ne l'a encore essayé. Il me faudra alors deux « allez-y » de plus.

**C6. Première puce, jargon.** Remplacer « GitHub doit trouver une machine Apple libre. Ce soir, aucune ne se libère. » par :
> L'application se fabrique sur un Mac prêté par GitHub. Ce soir, aucun n'est libre.

**C7. Le père : deux omissions qui valent sur-promesse.** Source : D-094 point 5 et `docs/etape-6/android-pere.md` (premier vrai essai sur son téléphone, personne dans l'équipe n'a d'Android ; Google seul sur cette porte).

Remplacer « Il n'a pas besoin de la relecture d'Apple : il pourrait donc jouer avant vos proches sur iPhone. » par :
> Il n'a pas besoin de la relecture d'Apple : il pourrait donc jouer avant vos proches sur iPhone, une fois l'étape 3 faite. Il lui faut un compte Google personnel. Rien n'a encore été essayé sur un vrai téléphone Android : le sien sera le premier.

**C8. « environ 10 minutes » pour les clés chez Scalingo : sans source.** Le cahier (`android-construction.md`, C9) dit que le chemin reste « à proposer ». Remplacer « environ 10 minutes ; je vous guiderai » par « je vous guiderai pas à pas ».

**C9. « Vous et moi : essayer une fois la coupure »** : l'équipe n'a pas accès à Scalingo (limite 4 du livrable lui-même) ; c'est le porteur qui fait le geste. Remplacer par :
> - Vous, guidé par moi : essayer une fois la coupure du jeu, sur votre « allez-y », jamais entre 17h30 et 18h30.

**C10. En-tête du fichier** : ajouter `docs/etape-6/pas-a-pas-etape1.md` (5.2, 5.3, 5.5) et `docs/etape-6/plan-b-signature.md` aux sources et aux renvois.

## Ce qui est correct (ne pas retoucher)

- Deux refus d'Apple, « allez-y » nouveau pour toute correction (D-092).
- 45 min puis 5 min pour le plan B ; 30 min pour la demande de relecture ; 2 min par proche ; 10 min côté proche ; « Apple n'annonce aucun délai ».
- L'étape 3 entière sur le fond (vidéo qui efface deux fois le compte, page « Si les données fuient », coupure hors 17h30 à 18h30).
- Étape 5 : clés, Google (25 à 40 min, due avant l'App Store), « allez-y ».
- Étape 6 : 26 € par mois après l'essai gratuit, accord avant chaque dépense.
- Aucune date promise : juste.

## Limites et doutes

1. Je n'ai pas pu vérifier l'état de ce soir : la file de GitHub, la boucle de relance et son heure de fin (« vers 23h »), ni si 5.1 est bien faite chez le porteur. Je n'ai lu que les sources nommées, 5.2 à 5.5 du pas-à-pas, et quelques lignes de `android-pere.md`.
2. Si le plan B est déclenché, son guide exige aussi les parties 3 et 4 du pas-à-pas avant le passage à blanc ; je suppose qu'elles sont faites (mise en ligne de D-082), sans preuve lue.
3. Les arbitrages de D-094 point 3 et D-078 restent « à ratifier » : la liste ne dit pas si la ratification de D-094 point 3 précède l'invitation du père. Laissé à Cohérence.
4. La liste ne dit pas que le jeu ne commence pas le jour de l'entrée : première révélation le lendemain à 18h, et les manches de Deviner à partir de trois membres. Non bloquant ; une ligne de plus serait utile si le porteur attend un essai « le soir même ».
5. Avec C1 à C7, le message s'allonge d'environ six lignes. C'est le prix de « toutes les étapes » ; je ne vois rien à couper sans perdre une étape.
6. Second regard, pas regard indépendant : mêmes sources que les auteurs.

Fichiers : `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille.md` ; `/home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md` ; `/home/user/elenchos/docs/etape-6/sortie/testflight-proches-gestes.md` ; `/home/user/elenchos/docs/etape-6/envoi-apple-refus.md` ; `/home/user/elenchos/docs/etape-6/plan-b-signature.md` ; `/home/user/elenchos/docs/etape-6/android-construction.md` ; `/home/user/elenchos/docs/etape-6/android-pere.md`.
