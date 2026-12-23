<!-- Rapport du Vérificateur (livraison de la version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : la livraison (Vérificateur)

## VERDICT : OK avec corrections

Le message est exact, court et lisible, et la vidéo est propre sur les images. Mais ni le message ni le QCM ne donnent au porteur le moyen de garder la promesse dans la vidéo, ce que D-086 (point 2) lui réserve.

## NOTE DE CLARTÉ DU MESSAGE : 8,5/10

Il se lit en une fois, sans code dans le corps, une idée par phrase. Il perd des points sur « la variante » (mot non expliqué), sur « le plus fort » (ambigu) et sur un aveu trop discret : rien n'a été écouté.

## Corrections obligatoires

1. **Donner au porteur le moyen de garder la promesse (D-086, point 2).**
   - D-086 dit : « s'il veut la garder dans la vidéo, la question lui sera reposée ». Il a choisi avant de lire que la promesse sortait.
   - Le QCM n'offre que « une seule vidéo », « toi compris » et « le nom tout court ». La fin « la promesse, puis le nom », seule à garder la promesse (partie 1 du document), a disparu.
   - C'est aussi la seule comparaison qui teste le risque que le message nomme, « rien ne dit que ce n'est pas un sondage ».
   - Ajouter une quatrième option : **« Oui, avec la promesse »** : « la promesse en grand, puis le nom seul ; pour voir si votre famille raconte mieux le jeu avec elle (proposé par le spécialiste des règles ; 66 secondes). »
   - Ajouter au message, après la phrase sur le risque : « Si vous préférez la garder dans la vidéo, ce sera l'un des choix de ma question. »
   - À savoir avant de la proposer : `monter-musique.py` refuse ce calage. Avec le logo à 60,67 s, la fin du morceau commencerait vers 5:13,9, hors de la fenêtre 5:20 à 5:22,9, et le script s'arrête. Cette variante demanderait un autre montage de la musique.

2. **Option 2 du QCM (« toi compris ») : dire son coût.**
   - Son auteur écrit que ce sont des « mots nouveaux, jamais validés » et « la fin la plus proche de ce que le porteur a refusé » (rapport UX, fin C).
   - Le porteur a dit : « s'il y a 2 messages, c'est qu'il n'y en a pas ». L'option ne peut pas taire ce point.
   - Remplacement : « **Oui, avec « toi compris »** : la fin dirait « Mettre à l'épreuve ce que tu crois savoir de ton cercle, toi compris. » ; elle dit en clair la découverte de soi, mais ce sont des mots nouveaux, et c'est la plus proche de deux messages (proposé par le spécialiste des parcours). »

3. **« Sur la page de l'App Store » : la page n'existe pas encore.**
   - L'envoi à l'App Store n'est pas fait (D-082, point 1). Le texte est seulement prévu (`pas-a-pas-app-store.md`, lignes 310 et 315).
   - Remplacement : « La promesse reste dans l'application, sur l'écran d'accueil, et dans le texte prévu pour la page de l'App Store. »

4. **Partie 1, « La promesse » : une attribution fausse et une phrase illogique.**
   - Le document fait dire à Game design que les fins retenues tiennent la condition « sauf « toi compris », qui parle de soi sans parler de valeurs ».
   - Game design n'a jamais vu « toi compris » : c'est une fin d'UX. Il ne juge que ses fins 1 et 2.
   - Une phrase qui ne parle pas de valeurs tient la condition : le « sauf » se contredit.
   - Remplacement : « Ses fins 1 et 2 tiennent cette condition (Game design). Pour « toi compris », que Game design n'a pas examinée, l'orchestrateur note : elle parle de soi sans parler de valeurs, donc elle tient la condition à la lettre ; mais ses mots sont nouveaux (UX). »

5. **Partie 1, « Le risque, nommé par les trois » : vrai pour deux.**
   - UX et Game design écrivent « sondage ». La Direction artistique pose une question voisine : « sans la promesse, dit-on encore « deviner ce que pensent ses proches » ? »
   - La règle du projet : « les trois » ne s'écrit que si c'est vrai mot pour mot.
   - Remplacement : « Le risque, nommé par UX et Game design : sans la promesse, plus rien ne dit en clair « ce n'est pas un sondage ». La Direction artistique pose la question voisine. »

6. **Circuit : aucune relecture de Cohérence n'est visible.**
   - Le dossier `docs/etape-6/rapports/` ne contient que les trois rapports de spécialistes pour ce livrable. L'en-tête du document ne cite aucune relecture, contrairement à `video-3-propositions.md`.
   - Si Cohérence tourne en parallèle, le dire dans l'en-tête. Sinon, la passer avant l'envoi : c'est l'étape 3 du circuit.

## Corrections souhaitables

7. **Dire franchement que rien n'a été écouté.** Le document le dit (« Rien n'a été écouté. »), le message seulement à demi-mot. Remplacement : « Pour la musique, je n'ai rien pu écouter : j'ai placé les coupes en mesurant l'enregistrement. »
8. **« Le plus fort »** peut se lire « le plus fort du morceau ». Remplacement : « À la fin, un accord tombe avec le nom, et un autre, le plus fort de la fin, avec son sens. »
9. **« Sur la variante »** suppose le message précédent. Remplacement : « je vous poserai une question : faut-il une seconde version, pour comparer deux fins ? »
10. **« Au lieu de 66 »** : aucune vidéo de 66 secondes n'a été montrée. Remplacement : « au lieu des 66 que vous aviez choisies ».
11. **Partie 1, renvoi faux.** « `compte.js`, ligne 35 » : la ligne 35 porte le mot grec ; le sens est à la ligne 37.
12. **Partie 1 contre partie 5.** Le sens tombe à « 54,97 s » (partie 1) et à « 54,96 s » (mesures). Garder un seul chiffre, ou dire « calculé 54,97, mesuré 54,96 ».
13. **Commentaires périmés dans `monter-musique.py`** : ligne 48, « jusqu'au « ? » (s − 0,76) », alors que le code prend s − 0,63 ; ligne 25, « le silence d'avant le « ? » ». Sans effet sur le rendu.

## Contrôle 1. Exactitude

Recalculé depuis `scenario.js` et `monter-musique.py` ; tout concorde, sauf les points 3, 4, 5, 11 et 12.

- **Durée** : 1 824 images, soit 60,80 s. « 61 secondes » est juste.
- **La fin** : logo à 53,07 s ; mot grec à 54,57 s (logo seul 1,50 s) ; sens à 54,97 s ; « Fait pour l'iPhone. » à 58,20 s (41 signes ÷ 15 + 0,5 s = 3,23 s après le sens) ; fin 2,6 s plus tard.
- **« Seul le passage de la promesse disparaît »** : vrai. Ce passage durait 7,60 s et la fin gagne 2,3 s, d'où 5,3 s de moins. Inutile de le détailler.
- **Curseurs** : apparition à 20,97 s ; onze pas dans l'ordre annoncé ; dernier pas fini à 23,15 s ; effacement de 24,08 à 24,33 s. P finit à un quart du trait (62,5 % à 87,5 %, vérifié sur l'image de 23,3 s), S au centre sur 60 %, L immobile.
- **Musique** : vitesse 47,70 ÷ 46,43 = 1,027 ; fondu à 50,00 s, soit 5:21,48 ; accords à 51,69, 53,07 et 54,97 s ; attaques à 46,44 et 46,97 s ; retenue de 44,77 à 45,80 s ; fondu final de 59,10 à 60,60 s.
- **La promesse** : `accueil.js`, ligne 16, mot pour mot. « Mettre à l'épreuve ce qu'on croit savoir » est un fragment exact de `compte.js`, ligne 37 (D-049).
- **Les citations des rapports** (0,8 s, environ 3 s, 48/60, « une règle à moi ») sont fidèles.

## Contrôle 2. Décisions modifiées

- **D-085, point 1 (66 secondes)** : modifié, et dit dans le message. Inscrit dans D-086, point 3.
- **D-002** : non modifié ; la sortie de la promesse est dite en clair et en gras.
- **D-085, point 4** : la question est bien reposée.
- **D-086, point 2** : non tenu tant que la correction 1 n'est pas faite.

## Contrôle 3. Décisions écartées réintroduites

Rien à signaler. « Toi compris » et « le nom tout court » n'ont jamais été refusées par le porteur ; « le nom tout court » est sa propre piste.

## Contrôle 4. Lignes rouges

Rien à signaler sur les images : aucun prénom ni visage près d'un curseur, aucune comparaison entre proches, « Texte inventé pour l'exemple » présent sur chaque plan du téléphone. Je n'ai pas relu le §9 en entier (voir limites).

## Contrôle 5. Sur-promesses

- « Nous le vérifierons avec votre famille » : c'est un engagement, pas une sur-promesse ; la question est prévue en partie 4.
- « Le passage fort tombe sur la révélation » : c'est une mesure, pas une écoute. Acceptable avec la correction 7.
- Rien d'autre.

## Contrôle 6. Clarté

Le message tient en une lecture. Les deux conséquences en gras sont au bon endroit. Les trois réserves sont les corrections 7, 8 et 9. Le document (parties 1, 4, 5) est dense, mais il n'est pas destiné au porteur.

## Contrôle 7. Format

- QCM : en-tête « Variante » (8 signes), option recommandée en premier et marquée, une ligne par option, question compréhensible seule. Conforme, sous réserve des corrections 1 et 2. Avec la quatrième option, il reste dans la limite de quatre.
- Le message part seul et le QCM suit : conforme à D-082.
- Renvois en fin de message : conforme.

## Contrôle 8. Niveau d'exigence

- **Circuit** : UX, Direction artistique et Game design ont contribué. Cohérence manque (correction 6).
- **La vidéo, sur les images** : aucun texte coupé, aucun chevauchement, aucune coquille. Typographie française tenue (espaces avant « ? » et « ! », guillemets). Le mot grec garde son esprit et son accent, petits mais lisibles. Le logo n'a qu'une paire de guillemets (D-050). Le contraste de la fin est bon, y compris « Fait pour l'iPhone. ». Les curseurs se lisent : bande unie, trait au-dessus, bornes aux bouts, trois stades nets à 23,3 s.
- **Ce qu'un expert ajouterait** : un visionnage en mouvement et une écoute avant l'envoi. Les deux manquent, et seule l'écoute est avouée.

## Ce qui est correct (à ne pas retoucher)

- Le titre et les deux premières phrases du message.
- Le bloc « Cette fin a deux conséquences », avec ses deux gras.
- La phrase sur le risque et le test « raconter le jeu en une phrase ».
- La recommandation « Une seule vidéo » et sa justification.
- Les décisions d'équipe (1,50 s, entrée de « Fait pour l'iPhone. », 48/60 px) et leur justification.
- La fiche de la partie 5 : tous ses chiffres concordent avec le code.

## Limites et doutes

1. **Je n'ai ni vu la vidéo en mouvement ni entendu la musique.** J'ai regardé seize images sur vingt-sept et les deux planches. Les transitions (mélange des cartes, retournement, tombée du soir, pas des curseurs) et tout ce qui touche au son ne sont pas vérifiés.
2. **Les mesures du fichier rendu** (−16 LUFS, crête, attaques mesurées, 60,80 s par ffprobe) sont reprises du document. J'ai recalculé les temps depuis le code, pas depuis le fichier. Je n'ai pas lu `rendre.ts`.
3. **Je n'ai pas relu en entier** `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-002, D-049, D-050, D-082 à D-086 et les trois rapports. Le contrôle des lignes rouges repose sur les images et sur le rappel du §9 dans les rapports.
4. **Conformité des mots du téléphone à la 1.0** : je n'ai comparé que la promesse et le texte du nom. Les écrans viennent des calques de la 1.0 d'après le code ; je ne l'ai pas vérifié mot par mot.
5. **Modèle** : je tourne sur le modèle de relecture. Je ne peux pas vérifier que c'est le modèle fixé par D-071, ni qu'il diffère de celui de la session principale.
6. **À tester avec de vraies personnes** : la famille raconte-t-elle « deviner ses proches » sans la promesse ; « épreuve » fait-il entendre « quiz » ; le sens en 48 px et l'accent du mot grec après la compression de WhatsApp sur un iPhone ; les traits dorés sont-ils compris en 2 secondes.

Fichiers :
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/outils/video/monter-musique.py
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-ux.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-da.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-conclusion-game-design.md
- /home/user/elenchos/jeu/public/textes/compte.js
- /home/user/elenchos/jeu/public/textes/accueil.js
- /home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/planche-quatre-fins.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/planche-curseurs-mp4.png
