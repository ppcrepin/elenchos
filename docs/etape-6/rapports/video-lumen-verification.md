<!-- Rapport du Vérificateur (livraison de la vidéo Lumen), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo Lumen, livraison (Vérificateur)

## VERDICT : OK avec corrections mineures

La vidéo peut partir sans être refaite. Les corrections touchent le message (trois phrases) et la page (quatre précisions). La principale : la page ne dit pas que le montage s'écarte, sur quatre points mesurables, des règles de musique de la Direction artistique, qui n'a jamais vu ce montage.

## NOTE DE CLARTÉ : 8/10

Le message se lit en trente secondes, sans code ni sigle dans le corps. Il lui manque deux choses utiles au porteur : quel fichier envoyer, et la durée d'avant, sans laquelle « donc 61,8 secondes » ne dit rien.

## Les contrôles

**1. Exactitude.** Tous les temps se recalculent :
- Dans `scenario.js` : logo 53,07 s ; ἔλεγχος 54,57 s ; sens 55,57 s ; « Fait pour l'iPhone. » 59,20 s ; fin 61,80 s.
- Dans le script : ×0,9976 ; coupes à 13,83 et 50,43 s ; grand coup à 52,41 s ; accord à 53,40 s (+0,33) ; dernier accord à 59,26 s ; presque-silence de 45,37 à 46,07 s ; fondu de 60,90 à 61,70 s.
- Les deux garde-fous du script passent. Les fondus croisés ne décalent rien. Le troisième segment s'arrête à 2:22,6, dans un morceau de 2:24.
- La planche confirme l'ordre et les états à 54,8 ; 55,4 ; 56,2 et 59,5 s.
- Le commentaire au-dessus de PLEIN dit la même chose que la page.

Trois divergences mineures :
- Le niveau (-16 LUFS) est rangé sous « Ce que dit le script ». Il vient de `jeu/outils/video/rendre.ts` (lignes 69 à 81 : gain fixe, limiteur à 0,84), pas de `monter-musique-lumen.py`.
- « telle que le porteur l'a vue et aimée » (1, dernier paragraphe) : de la version 3, le journal ne garde que « pas très fan de la musique » (D-089). Ce qu'il a dit, c'est qu'il préfère la version Lumen (D-090).
- En-tête de la page : « passe du Vérificateur : à venir », à mettre à jour.

**2. Décisions modifiées.** Rien à signaler pour D-086 points 3 et 5 : c'est dit, et D-093 est au journal. Un point n'est pas dit : le montage contre les règles de `rapports/video-musique-tensions-da.md` (1.3 et 1.4), que D-084 point 1 imposait au montage du nocturne.
- Fondus croisés des deux coupes : 0,3 s. La règle dit 30 à 80 ms sur un temps fort, ou 0,5 à 1 s sur un passage calme pour le saut vers la fin. La coupe 2 est dans la partie forte.
- Silence final : 0,10 s. La règle dit 0,2 s.
- Fondu final : 0,8 s. La règle dit 1,5 s.
- Accord du logo : +0,33 s. La tolérance est de ± 0,3 s. Le garde-fou du script admet 0,4.

Ce sont des règles d'équipe, pas des choix du porteur. Il a écouté et aimé ces mêmes coupes l'après-midi. Je ne demande donc aucun changement de la vidéo, seulement de l'écrire (correction 5).

**3. Décisions écartées réintroduites.** Rien à signaler. La version grecque et la fin « promesse » restent hors de la vidéo.

**4. Lignes rouges (§9).** Rien à signaler, une par une. La vidéo ne montre que le texte inventé (D-070).

**5. Sur-promesses.** « ralenti de 0,24 %, inaudible » : affirmation non écoutée. Voir correction 6.

**6. Clarté.** Voir la note. La page est dense en 1.2, mais c'est un relevé interne : je la laisse.

**7. Format.** Rien à signaler. Pas de QCM collé au message, renvois à la fin, « vous ». La dernière phrase est une porte laissée, pas une question : interprétation raisonnable de Cohérence, je la garde.

**8. Niveau d'exigence et circuit.**
- Les sept écarts de Cohérence sont traités, l'écart 7 dans l'en-tête du script.
- UX n'a pas fixé 1,00 s : c'est dit.
- La Direction artistique n'a jamais relu le montage de Lumen : ce n'est dit nulle part.
- Le circuit (étape 6) veut que le livrable parte avec le verdict en une ligne. Le message ne le porte pas (correction 2).

## CORRECTIONS PROPOSÉES

**Message (partie 2)**

1. Passage : « La vidéo dure donc 61,8 secondes. »
   Remplacement : « La vidéo dure donc un peu plus : 61,8 secondes au lieu de 61,2. »

2. Passage : « La voici, prête pour votre famille. »
   Remplacement : « La voici, prête pour votre famille. Elle a été relue deux fois ce soir. Elle remplace celle de cet après-midi : c'est ce fichier-ci qu'il faut envoyer. »

3. Passage : « Je n'ai rien pu écouter : c'est vous qui jugerez. »
   Remplacement : « Je n'ai rien pu écouter : c'est vous qui jugerez. Écoutez surtout les sept dernières secondes, les seules à avoir changé. »
   (Le son est identique jusqu'à 60,30 s ; c'est l'image qui bouge à partir de 54,97 s.)

**Page**

4. Passage (1.1) : « - niveau : -16 LUFS pour l'ensemble, comme la version envoyée l'après-midi. »
   Remplacement : « - niveau, réglé à part par `jeu/outils/video/rendre.ts` (gain fixe de +3,2 dB, limiteur à 0,84) : -16,0 LUFS pour l'ensemble, crête à -5,3 dB, comme la version envoyée l'après-midi. »

5. Ajout en partie 3, après la limite 3 :
   « 4. **La Direction artistique n'a pas relu ce montage**, et il s'écarte de ses règles (`rapports/video-musique-tensions-da.md`, 1.3 et 1.4) sur quatre points : fondus croisés de 0,3 s aux deux coupes (règle : 30 à 80 ms, ou 0,5 à 1 s sur un passage calme) ; 0,10 s de silence à la fin (règle : 0,2 s) ; fondu final de 0,8 s (règle : 1,5 s) ; accord du logo à +0,33 s (tolérance : ± 0,3 s). Ces écarts étaient déjà dans la version que le porteur a écoutée et aimée : rien n'est changé.
   5. **D-093 reste à ratifier.** Le message laisse la porte ouverte ; la ratification se fera avec le prochain QCM groupé, pas par le silence du porteur. »

6. Passage (1.1) : « ralenti de 0,24 % (×0,9976), inaudible ; »
   Remplacement : « ralenti de 0,24 % (×0,9976), trop faible pour s'entendre en principe, et déjà présent dans la version que le porteur a écoutée ; »

7. Passage (1, dernier paragraphe) : « Tout le reste est la version 3 telle que le porteur l'a vue et aimée : »
   Remplacement : « Tout le reste est la version 3 telle que le porteur l'a vue avec Lumen et préférée (D-090) : »

8. En-tête, passage : « passe du Vérificateur : à venir ; »
   Remplacement : « passe du Vérificateur : OK avec corrections mineures, faites ; »

**Hors livrable, facultatif** (`jeu/outils/video/monter-musique-lumen.py`, ligne 15) : « fondu sur la dernière seconde » devient « fondu de 0,8 s, fini 0,1 s avant la fin ».

## CE QUI EST CORRECT

- Tous les temps de la partie 1, et le texte sur D-086 points 1, 3 et 5.
- Le nom du morceau et de son auteur, cohérent avec le nom du fichier au format de Pixabay.
- Dans le message : « celle que vous avez préférée » (mot du porteur), « moins d'une demi-seconde », la promesse hors de la vidéo, l'aveu de n'avoir rien écouté, la dernière phrase.
- Les limites 1 à 3.
- Le script : rien à corriger dans le calcul. Étirement de 0,24 % (interdit au-delà de 3 %), hauteur inchangée, 4,0 s de partie pleine après le sommet (règle : 3 à 5 s), reprise forte sur la dernière image du retournement, fondu d'entrée de 0,05 s.
- Les 0,6 s ajoutées à la fin sont la résonance du dernier accord (2:20,1 à 2:20,7 du morceau), pas une matière nouvelle, d'après l'en-tête du script.

## Décisions antérieures touchées

- **D-086 point 3** : modifié pour la durée, dit par la page et par D-093.
- **D-086 point 5** : calage sur le nocturne sans objet, dit.
- **D-093** : arbitrage d'équipe, encore à ratifier (correction 5).
- **D-084 point 1** (le montage suit les règles 1.3 à 1.5 de la Direction artistique) : remplacé par D-090 pour le morceau. Les écarts du montage de Lumen à ces règles n'étaient pas dits (correction 5).
- D-002, D-063, D-070, D-085 point 1, D-090, D-091 : non touchés.

## Limites et doutes

1. Je n'ai rien écouté ni vu d'autre que la planche de quatre images (`/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/lumen-final/planche-fin.png`). Les temps internes du morceau et les ressemblances 0,99 et 0,96 viennent du seul en-tête du script.
2. Les mesures de l'orchestrateur (-16,0 LUFS, crête à -5,3 dB, 61,80 s, sortie du script) sont cohérentes avec le code, mais je ne les ai pas refaites.
3. Deux contrôles de la Direction artistique n'apparaissent nulle part : le début audible vers -22 LUFS, et l'écoute sur le haut-parleur d'un iPhone, vidéo renvoyée à soi-même par WhatsApp. Seul le porteur peut faire le second.
4. Personne n'a écouté le morceau contre la liste des sons écartés par la Direction artistique (impacts graves, timbales). Le « dernier grand coup » à 52,41 s pourrait en relever. C'est le choix du porteur, comme pour Chopin : je ne le remets pas en cause.
5. La licence de Pixabay n'a pas été relue sur la page du morceau. C'est sans effet pour un envoi à la famille. À vérifier (Content ID) avant toute publication sur YouTube ou Instagram.
6. À tester avec la famille : le mot grec se remarque-t-il ? Le dernier accord, à 0,06 s de « Fait pour l'iPhone. », donne-t-il trop de poids à cette ligne ?
7. Je n'ai lu de `docs/decisions.md` que D-063 et D-082 à D-093, et de `docs/projet.md` que le §9. Je n'ai lu ni D-001 ni D-070, pourtant demandés : ce que j'écris de D-070 repose sur la page, pas sur l'entrée. Je ne peux pas vérifier que mon modèle diffère de celui de la session principale.

Fichiers lus : `/home/user/elenchos/docs/etape-6/video-lumen.md`, `/home/user/elenchos/docs/etape-6/rapports/video-lumen-coherence.md`, `/home/user/elenchos/jeu/outils/video/monter-musique-lumen.py`, `/home/user/elenchos/jeu/outils/video/scenario.js`, `/home/user/elenchos/jeu/outils/video/rendre.ts`, `/home/user/elenchos/docs/etape-6/rapports/video-musique-tensions-da.md`.
