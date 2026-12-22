<!-- Rapport de Cohérence (livraison de la vidéo Lumen), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo Lumen, livraison (Cohérence)

Livrable relu : `/home/user/elenchos/docs/etape-6/video-lumen.md`

## Verdict

**Compatible avec réserves.** Aucune ligne rouge touchée (§9). Aucune décision du porteur n'est modifiée sans être dite. Tous les temps du livrable se recalculent à partir du code et du script. Les réserves : un « D-086 point 5 tient » trop large, une durée de 1,00 s fixée sans UX alors que la demande renvoie à UX, le nom du morceau, et deux retouches du message.

## Le mandat : fallait-il demander au porteur ?

Non. Le changement est dans le mandat de l'équipe, à condition de le dire au porteur, ce que le message fait.

- Le temps de 0,40 s n'a jamais été arbitré par le porteur. Il n'est ni dans D-086 point 5, ni dans `video-3-conclusion.md` partie 4. Il vient de la proposition de la Direction artistique (`rapports/video-3-conclusion-da.md`, lignes 19-20 : 56,07 puis 56,47 s), qui écrit elle-même : « Les temps sont des propositions : c'est UX qui les fixe. » UX proposait 0,2 s (`rapports/video-3-conclusion-ux.md`, lignes 21-22 : 53,87 puis 54,07 s).
- Aucun des deux rapports ne motive la brièveté de cet écart. La Direction artistique motive le rôle du mot (« C'est la charnière »), pas les 0,40 s. Le changement ne défait donc aucun choix motivé.
- D-090 point 5 prévoit la chose : « à appliquer selon cette réponse et à dire au porteur ». La réponse (D-091) garde la fin « le nom et son sens » : la demande s'applique.
- La seule décision du porteur touchée est la durée (D-086 point 3), et le livrable le dit.

## Écarts

**1. « D-086 point 5 tient » : trop large, et les 0,40 s n'y sont pas.**
- Source : D-086 point 5, « le logo reste seul 1,50 s, calé sur les accords mesurés de 5:24,54 (logo) et 5:26,44 (sens) ». Ces accords sont ceux du nocturne, remplacé par D-090 point 1. D-090 ne cite que D-084 point 1 et D-085 point 5.
- Passage (1.2) : « **Modifie D-086 point 3 pour la durée** (61,20 s) ; D-086 points 1 et 5 tiennent (contenu, ordre, logo seul 1,50 s). »
- Remplacement : « **Modifie D-086 point 3 pour la durée** (61,20 s). D-086 point 1 tient (contenu, ordre). D-086 point 5 tient pour le logo seul 1,50 s, pour « Fait pour l'iPhone. » une fois le sens lu et pour le sens en 48/60 px ; son calage sur les accords du nocturne est sans objet depuis D-090 : le logo se cale sur l'accord de Lumen (53,40 s). Les 0,40 s d'ἔλεγχος n'étaient dans aucune décision : c'était un temps proposé par la Direction artistique (`rapports/video-3-conclusion-da.md`). »
- À inscrire aussi au journal avec la livraison (D-086 point 3 modifié ; D-086 point 5, calage caduc).

**2. La durée de 1,00 s n'a pas été fixée par UX.**
- Source : `rapports/video-grecque-game-design.md`, touche 2 : « environ une seconde », puis « UX fixe la durée, la Direction artistique la forme ».
- Passage (1.2) : « C'est la demande de Game design (`rapports/video-grecque-game-design.md`), que la note relue de `video-grecque.md` (partie 6) prévoyait d'appliquer… »
- Remplacement : « C'est la demande de Game design (`rapports/video-grecque-game-design.md` : « environ une seconde »), que D-090 point 5 et la note relue de `video-grecque.md` (partie 6) prévoyaient d'appliquer à la version choisie, sauf opposition du porteur, en le lui disant. La valeur exacte, 1,00 s, est celle de l'orchestrateur : Game design renvoyait la durée à UX, qui n'a pas été consulté. »
- Ou bien : faire confirmer 1,00 s par UX avant l'envoi. Hypothèse raisonnable, pas une invention : 1,00 s est dans « environ une seconde ».

**3. Le nom du morceau.**
- Source : en-tête de `monter-musique-lumen.py` : « « Emotional Cinematic Orchestra Piano », d'Echoes of Lumen ». « Echoes of Lumen » y est l'auteur, pas le titre. D-089 et D-090 l'emploient comme un titre (raccourci du journal).
- Passage (1.1) : « **1. La musique : « Echoes of Lumen »** (Pixabay, usage gratuit, sans obligation de citer l'auteur ; D-063). »
- Remplacement : « **1. La musique : « Emotional Cinematic Orchestra Piano », d'Echoes of Lumen** (Pixabay, usage gratuit, sans obligation de citer l'auteur ; D-063 ; c'est le morceau que D-090 appelle « Echoes of Lumen »). »
- Je ne peux pas vérifier lequel des deux dit vrai : à contrôler sur la page de Pixabay.

**4. Le fondu final : temps imprécis.**
- Source : script, `afade=t=out:st={fin - 0.9}:d=0.8`, soit de 60,90 à 61,70 s, puis 0,10 s de silence.
- Passage (1.1) : « fondu sur la dernière seconde ; »
- Remplacement : « fondu de 0,8 s, de 60,90 à 61,70 s ; »
- Passage (3.1) : « celle-ci a la même musique, sauf la dernière seconde, rallongée de 0,6 s. »
- Remplacement : « celle-ci a la même musique jusqu'à 60,30 s ; ensuite, le morceau joue 0,6 s de plus avant le même fondu (de 60,90 à 61,70 s au lieu de 60,30 à 61,10 s). » Ceci suppose que la version de l'après-midi sortait du même script avec les mêmes deux premiers paramètres : à confirmer par l'orchestrateur.

**5. Un coup du morceau n'est pas dit.**
- Source : en-tête du script, « dernier grand coup à 2:12,23 ». Après la coupe 2, il tombe à 52,41 s de la vidéo ((50,31 + 132,23 − 130,26) ÷ 0,99757), sous « Tes réponses restent entre vous. », 0,66 s avant le logo.
- Le livrable passe de la coupe 2 (50,43 s) à l'accord du logo (53,40 s) sans le nommer. Ajout proposé, après la ligne de la coupe 2 : « - le dernier grand coup du morceau (2:12,23) tombe à 52,41 s, sous « Tes réponses restent entre vous. », quand la lampe de la table s'éteint ; ». Il était déjà là dans la version que le porteur a aimée.

**6. Le message (partie 2) contre D-082.**
- Conforme : aucun code ni sigle dans le corps, renvois à la fin, court, pas de QCM collé.
- Une phrase porte trois idées. Passage : « C'est celle que vous avez préférée, avec un seul changement : le mot grec, à la fin, reste seul une seconde avant son sens, au lieu de moins d'une demi-seconde. »
- Remplacement : « C'est celle que vous avez préférée, avec un seul changement. À la fin, le mot grec reste seul une seconde avant son sens. Avant, c'était moins d'une demi-seconde. »
- Il manque ce que le message de la version 3 disait (« je n'ai rien pu écouter ») et ce que la limite 1 du livrable reconnaît. Ajout proposé, après « La vidéo dure donc 61,8 secondes. » : « La musique est la même ; elle dure juste un peu plus longtemps à la fin. Je n'ai rien pu écouter : c'est vous qui jugerez. »
- « Si vous préférez l'ancien temps du mot grec, dites-le-moi : je le remets. » : ce n'est pas une question ouverte mais une porte laissée, ce que demande la note (« si le porteur ne s'y oppose pas »). Je la laisse. Un QCM pour ce détail irait contre « ne faire trancher que les choix importants ».

**7. En-tête du script, statut périmé (hors livrable).**
- Passage : « Le montage de la musique de la proposition 1 […] proposée par le porteur le 22 décembre 2026 pour la vidéo actuelle. »
- Remplacement : « Le montage de la musique de la vidéo (D-090 ; d'abord « proposition 1 », D-089) […] ».

## Ce qui est correct

Recalculé à partir de `scenario.js` (30 images par seconde) :
- logo 53,07 s [1592] ; ἔλεγχος 54,57 s [1637] ; sens 55,57 s [1667] ; « Fait pour l'iPhone. » 59,20 s [1776] ; fin 61,80 s [1854]. Logo seul 1,50 s ; ἔλεγχος seul 1,00 s.
- La règle d'UX tient : 55,57 + 0,40 + 41 ÷ 15 + 0,5 = 59,20 s ; fin 2,6 s plus tard.
- Les autres fins n'ont pas bougé : « toi » (0,40 s ; 60,47 ; 63,07 s), « nom » (59,50 s), « promesse » (66,10 s), comme dans `video-3-conclusion.md` partie 4.
- Le commentaire au-dessus de PLEIN dit la même chose que le livrable.

Recalculé à partir du script :
- vitesse 46,32 ÷ 46,433 = 0,9976 (ralenti de 0,24 %) ; coupe 1 à 13,83 s ; coupe 2 à 50,43 s ; accord du logo à 53,40 s (+0,33) ; dernier accord à 59,26 s. Identique à la sortie rapportée.
- presque-silence : 45,37 à 46,07 s ; le retournement va de 45,80 à 46,43 s (19 images depuis [1374]) : « le début du retournement » est juste.
- 0,06 s entre « Fait pour l'iPhone. » et le dernier accord ; 0,66 s l'après-midi (59,26 − 58,60).
- Les deux garde-fous du script passent. Les fondus enchaînés ne décalent pas la suite (0,15 s pris de chaque côté).

Contre les décisions :
- D-086 point 1 : contenu et ordre respectés. La planche le montre : logo avec une seule paire de guillemets, ἔλεγχος en étain, sens sur deux lignes, puis « Fait pour l'iPhone. ». À 54,8 et 55,4 s le mot grec est seul ; à 56,2 s le sens est là ; à 59,5 s la dernière ligne aussi.
- D-086 point 3 : modification dite, avec les deux chiffres.
- D-085 point 1 : rien de changé avant 54,57 s ; les règles de lecture sont gardées.
- D-090 points 1, 3 et 5, D-091, D-070, D-063 : fidèles. La note de `video-grecque.md` est bien une note relue (`rapports/video-grecque-verification.md`, point h).
- §9 : rien. Vocabulaire : rien à signaler.

## Décisions antérieures touchées

- **D-086 point 3** (61,20 s) : modifié, signalé par le livrable.
- **D-086 point 5** : le calage sur les accords du nocturne est caduc depuis D-090 ; non signalé (écart 1).
- **D-090 point 5** : exécuté ; à citer (écart 2).
- D-085 point 1, D-086 points 1, 2 et 4, D-002, D-091 : non touchés.

## Limites et doutes

1. Je n'ai pas pu contrôler les mesures de l'orchestrateur : -16,0 LUFS, crête -5,3 dB, durée du fichier, « comme la version de l'après-midi ». Une crête à -5,3 dB sous un limiteur à 0,84 (-1,5 dB) est cohérente : le limiteur ne travaille pas.
2. Je n'ai pas le morceau : les temps internes (0:16,75, 1:42,56, 2:13,22, 2:19,07) et les ressemblances 0,99 et 0,96 viennent du seul en-tête du script.
3. Personne n'a écouté. Le dernier accord à 0,06 s de l'entrée de « Fait pour l'iPhone. » peut se lire comme un accent sur cette ligne, qu'UX voulait « une information, pas un second message ». Seule l'oreille du porteur le dira.
4. À tester avec la famille : le mot grec se remarque-t-il mieux à 1,00 s ? La question « Pourquoi s'appelle-t-il comme ça ? » (`video-3-conclusion.md`, partie 4) y répond.
5. Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier pour cette passe : les entrées demandées, D-083 à D-092, et le §9.
6. Je n'ai vu que quatre images de la fin, pas la vidéo.
