<!-- Rapport du Vérificateur (propositions pour la vidéo, version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vérification des propositions pour la vidéo, version 3

## 1. Réponse

**VERDICT : OK avec corrections.** Les quatre recommandations tiennent, mais le message contient une erreur de fait sur la musique, un faux consensus sur la fin et trois endroits où le porteur n'apprend pas ce qu'il doit savoir.

**NOTE DE CLARTÉ : 7/10.** Le message se lit sans connaître le projet et sans codes dans le corps. Il reste un mot à double sens (« ligne »), un terme utilisé avant d'être expliqué (« la phrase du jour ») et un passage en « tu ».

Les corrections ci-dessous sont applicables par l'orchestrateur : aucune ne demande de renvoyer le livrable aux spécialistes.

### Réponse aux sept questions

1. **Les trois demandes sont traitées**, plus la variante et la musique. La musique est bien présentée comme une information, pas une question. Mais elle est décrite de façon inexacte (correction 1).
2. **Les recommandations sont les bonnes, avec deux réserves.**
   - **Curseurs.** La bande est défendable. Mais l'argument contre le point (« il en dit plus qu'il n'en sait ») est un avis de la Direction artistique, présenté comme un fait. Le code dit autre chose : à 8 réponses pondérées, le calcul déclare lui-même le curseur « net » et l'application dessine un point. Game design, qui tient le calcul, défend le point. Le message doit attribuer l'avis (correction 4).
   - **Curseurs, suite.** Le porteur a demandé « plus précis », et la bande finale fait un quart du trait. Il doit le lire dans l'option recommandée, pas seulement dans l'option concurrente (correction 5).
   - **Fin.** « Ce qui compte pour toi » est la bonne ligne. Mais le risque « test de personnalité » n'est signalé que pour la troisième option, alors qu'UX le relève pour la ligne recommandée elle-même (son option A, « Risque »). Le porteur ne le sait pas (correction 6).
   - **Fin, suite.** Le porteur a dit « système de valeurs » et aucune option ne contient le mot « valeurs ». Il faut une phrase pour dire pourquoi.
   - Je ne vois pas d'option meilleure qui manque.
3. **Exactitude** : quatre écarts, détaillés au contrôle 1.
4. **Sur-promesses** : trois, détaillées au contrôle 5.
5. **Clarté** : voir la note et les corrections 9 à 11.
6. **Le QCM est conforme sur la forme.**
   - En-têtes : 3 à 8 caractères.
   - Libellés : 2 à 5 mots.
   - Option recommandée en premier, marquée, avec sa justification.
   - Quatre questions, de deux ou trois options.
   - Deux retouches de fond (corrections 7 et 12).
7. **Désaccords** : nommés et attribués dans la partie 1, sauf un faux consensus sur la place de la ligne de fin (correction 2) et un « les trois déconseillent » un peu forcé (correction 3).

### Contrôle 1. Exactitude

- **« Une seule coupe » est faux à 66 secondes.** Le montage M1 sans coupe avant le sommet place la fin du retournement entre 49,7 et 52,7 s. Le découpage d'UX la place à 46,43 s. La Direction artistique prévoit ce cas : « on coupe une mesure (environ 4,1 s) à la respiration de 0:26 ». Il y a donc deux coupes, dont une mesure de Chopin retirée. Le porteur a choisi ce morceau : il doit le savoir. L'erreur est dans la partie 1 (« La musique ») et dans le message.
- **Faux consensus sur la fin.** La partie 1 écrit « Commun aux trois : une ligne […] à la place de la promesse en petit ». Game design garde la promesse en petit et ajoute la ligne dessous (son option A : « le logo, la promesse en petit, puis… »). Seules UX et la Direction artistique la remplacent.
- **« Les trois spécialistes la déconseillent »** (fin nouvelle) : Game design écrit « Déconseillé », la Direction artistique « Je ne propose pas ». UX la liste en option C sans la déconseiller.
- **« Chacun est un peu plus court »** : UX dit « sauf la fin », qui passe de 3,00 à 5,43 s, et le plan 4 ne raccourcit pas (6,47 → 6,50).
- **Mineur, partie 1** : « le diagnostic est commun aux trois » couvre « un lingot, une jauge », que Game design ne dit pas. Les fourchettes diffèrent aussi : 83 à 95 % pour Game design, 87 à 95 % pour la Direction artistique.
- **Code vérifié, conforme** :
  - plancher de 1/4, plafond de 19/20, pente de 7/80, net à 8 (`/home/user/elenchos/jeu/src/regles/constantes.ts`, lignes 18 à 21) ;
  - le point `.pt` pour un curseur net (`/home/user/elenchos/jeu/public/composants.js`, ligne 258) ;
  - le plancher est atteint exactement à 8 réponses pondérées, au moment où le curseur devient net.

### Contrôle 2. Décisions modifiées

- **« Nous le reprendrons avec cette mise à jour »** annonce un changement du bilan d'entrée, dessin validé (D-012, maquette 1.7 de D-014, D-077 point 9 ratifié par D-083). La Direction artistique écrit que ce sera « une question au porteur, plus tard ». Le message en fait un engagement (correction 8).
- **D-084 point 1** dit que le montage suit les règles 1.3 à 1.5 du rapport musique. M1 change la règle 1.4 (« même tonalité » devient « même tonique », mineur puis majeur). Le livrable ne le dit pas. À inscrire dans la partie 1 ou la partie 4 ; Cohérence tranche.
- **D-002** : tenue par l'option recommandée ; la modification par la troisième option est dite. Rien à signaler.

### Contrôle 3. Décisions écartées réintroduites

Rien à signaler. Le « Et » collé à la promesse est bien écarté.

### Contrôle 4. Lignes rouges

Rien à signaler : aucun proche près d'un curseur, aucun taux d'accord. Le risque « on nous fiche » de l'option « chacun » est dit.

### Contrôle 5. Sur-promesses

- **« On voit sans explication »** (message) et **« on comprend sans explication »** (QCM) : affirmation sans test. UX lui-même doute (« le doré peut encore ne pas se lire comme toi », limites, point 2).
- **Le temps réel n'est pas dit au porteur.** La vidéo ramasse en 1,4 s environ sept semaines de jeu au plus vite, selon les joueurs simulés de Game design. Un joueur modéré n'a souvent aucun curseur net. Le message dit seulement « avec le temps ».
- **« Au rythme des sous-titres »** : UX écrit que les 17 signes par seconde sont « un chiffre de mémoire, à vérifier avant de le citer ». Le message le cite.

### Contrôle 6. Clarté

- **« Ligne » a deux sens** : le trait du curseur (« presque toute la ligne », « un quart de la ligne ») et la ligne de texte (« une ligne nouvelle »).
- **« La phrase du jour »** apparaît au point 1 et n'est expliquée qu'au point 3.
- **Le vocabulaire change entre le message et le QCM** : « la phrase du jeu » dans le message, « La promesse » dans les libellés.
- Longueur : environ 560 mots. Acceptable pour quatre choix.

### Contrôle 7. Format

- **« Le jeu te dit ce que tu as fait passer en premier »** : le message s'adresse au porteur, donc « vous ».
- Le reste est conforme.

### Contrôle 8. Niveau d'exigence

- Le circuit est respecté : UX, Direction artistique et Game design ont contribué.
- L'en-tête écrit « Relue par Cohérence, puis par le Vérificateur » alors que les deux relectures tournent en parallèle. Je n'ai pas vu l'avis de Cohérence.
- Niveau atteint une fois les corrections faites.

### Corrections proposées

**1. Musique (message)**
- Actuel : « Une seule coupe mène ensuite à sa fin, et son dernier accord tombe avec le logo. »
- Corrigé : « Je retire une mesure, environ 4 secondes, à une respiration du début. Une coupe mène ensuite à la fin du morceau, et son dernier accord tombe avec le logo. »
- Partie 1, même correction : « le début du morceau, moins une mesure retirée à la respiration de 0:26 (nécessaire dès que le sommet tombe avant 49,7 s), puis sa fin ».

**2. Partie 1, « La fin »**
- Actuel : « Une ligne sur les valeurs vient sous le logo, à la place de la promesse en petit, à une autre taille. »
- Corrigé : « Une ligne sur les valeurs vient sous le logo, à une autre taille. UX et la Direction artistique la mettent à la place de la promesse en petit. Game design garde les deux. L'orchestrateur suit UX et la Direction artistique : une seule ligne à lire tient sous le logo. »

**3. Message, fin nouvelle**
- Actuel : « Les trois spécialistes la déconseillent. »
- Corrigé : « Aucun des trois spécialistes ne la recommande. »

**4. Message, option du point**
- Actuel : « Mais le calcul ne connaît alors qu'une zone d'un quart de la ligne : le point en dit plus qu'il n'en sait. »
- Corrigé : « Pour la direction artistique, le point en dit trop : à ce stade, le calcul situe le joueur dans un quart du trait, pas à un endroit exact. »
- QCM, même option : « … ; pour la direction artistique, le point en dit plus que le calcul. »

**5. Message, option recommandée des curseurs**
- Actuel : « …se resserre pas à pas vers « Innovation », jusqu'à une bande étroite. […] On voit sans explication que le portrait se précise avec le temps, chaque valeur à son rythme. »
- Corrigé : « …se resserre pas à pas vers « Innovation », jusqu'à une bande d'un quart du trait. C'est le plus précis que le calcul sache dire. […] Le mouvement montre que le portrait se précise avec le temps, chaque valeur à son rythme. Nous le vérifierons avec votre famille. »
- Ajouter dans « À savoir » : « Dans le jeu, ce resserrement prend environ sept semaines pour un joueur régulier, selon nos simulations. La vidéo le montre en une seconde et demie, sans dire de durée. »

**6. Message, fin recommandée** : ajouter après « la découverte de soi vient en plus. »
- « Je n'écris pas « tes valeurs » : le mot fait penser à un test. Le risque existe quand même, car c'est la dernière phrase lue. Nous le mesurerons en demandant à votre famille de raconter le jeu. »

**7. QCM, question 2, première option**
- Actuel : « … ; on comprend sans explication. »
- Corrigé : « … ; le mouvement remplace l'explication. »

**8. Message, « À savoir »**
- Actuel : « Il a le même défaut. Nous le reprendrons avec cette mise à jour. »
- Corrigé : « Il a sans doute le même défaut. Nous vous proposerons de le reprendre avec cette mise à jour. »

**9. Message, « ligne »** : remplacer par « trait » pour le curseur.
- « Elle couvre presque tout le trait. »
- « un quart du trait ».

**10. Message, rythme**
- Actuel : « Les passages restent les mêmes ; chacun est un peu plus court. Les légendes en gros caractères se lisent au rythme des sous-titres. »
- Corrigé : « Les passages restent les mêmes ; presque tous sont un peu plus courts. Les légendes en gros caractères restent un peu moins longtemps, à peu près comme des sous-titres de film. »
- Dans l'option à 63 secondes et demie : « La phrase du jour (celle qui dit ce que le joueur a fait passer en premier) et la réponse à deviner… »

**11. Message, « tu »**
- Actuel : « chaque jour, le jeu te dit ce que tu as fait passer en premier. »
- Corrigé : « chaque jour, le jeu dit au joueur ce qu'il a fait passer en premier. »

**12. Vocabulaire commun au message et au QCM** : dans le message, point 3, écrire une fois « la phrase du jeu, la promesse, en grand ». Les libellés « La promesse, puis toi » se comprennent alors seuls.
- QCM, question 3, deuxième option, compléter : « … ; la famille peut se sentir observée. »

**13. En-tête du livrable**
- Actuel : « Relue par Cohérence, puis par le Vérificateur. »
- Corrigé : n'écrire les deux relectures et leurs verdicts qu'une fois rendus.

### Ce qui est correct, à ne pas retoucher

- La structure du message : une demande, une proposition, deux autres possibilités, puis « dites-moi quand vous avez lu ».
- « Vous avez raison », puis le diagnostic des curseurs en trois phrases.
- Le choix de la bande, de « Tu découvres aussi ce qui compte pour toi. » sans « Et », et de 66 secondes.
- La mention que les curseurs n'arrivent qu'avec la mise à jour.
- La musique hors QCM, jugée à l'écoute.
- La partie 4 : le geste du resserrement et la question à la famille restent dans l'équipe.
- Les en-têtes et les libellés du QCM.

## 2. Décisions antérieures touchées

- **D-002** : tenue par les options recommandées ; modifiée par la troisième option de la fin, ce qui est dit.
- **D-012, D-014 (maquette 1.7), D-077 point 9 ratifié par D-083** : touchées par « Nous le reprendrons », non signalé (correction 8). Le dessin de la vidéo quitte le « caramel au centre » pour la vidéo seulement, ce que la partie 4 dit.
- **D-084 point 1** : la règle 1.4 du rapport musique est adaptée par M1, sans que le livrable le dise.
- **D-075 point 1, D-077 point 9** : la vidéo montre ce que la 1.0 n'affiche pas ; c'est dit au porteur.
- **D-082** : tenue (pas de codes dans le corps, le QCM après lecture), sauf le « tu ».
- **D-071** : cette vérification a tourné sur le modèle de relecture, alors que l'entrée nomme le modèle de relecture. Le modèle est bien différent de celui des auteurs ; l'orchestrateur dira si l'entrée est à mettre à jour.

## 3. Limites et doutes

- **Je n'ai vu que deux images fixes** et rien entendu. La musique repose sur des mesures de niveau et sur la mémoire de la partition de la Direction artistique.
- **Je n'ai pas lu `docs/decisions.md` en entier**, comme le brief le permettait : D-002, D-071, D-082 à D-084 en entier, le reste par recherche. Je n'ai pas relu `docs/projet.md` ni `docs/vision.md`.
- **Je n'ai pas vu l'avis de Cohérence.** Les deux points de décision ci-dessus (bilan d'entrée, règle 1.4) sont à croiser avec le sien.
- **« Plus précis » peut vouloir dire un point.** Une bande d'un quart du trait peut encore sembler floue au porteur. C'est son choix à faire, d'où l'importance de la correction 5.
- **Le calcul de la seconde coupe** vient des fourchettes de la Direction artistique, que je n'ai pas remesurées.
- **À tester avec de vraies personnes** :
  - la lecture des légendes à 66 secondes par un lecteur lent ;
  - ce que montrent « les traits dorés » ;
  - si la fin fait dire « un test qui te dit tes valeurs » ;
  - si la mesure retirée s'entend.

Fichiers :
- /home/user/elenchos/docs/etape-6/video-3-propositions.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-ux.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-da.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-propositions-game-design.md
- /home/user/elenchos/docs/etape-6/rapports/video-musique-tensions-da.md
- /home/user/elenchos/jeu/src/regles/constantes.ts
- /home/user/elenchos/jeu/src/regles/portrait.ts
- /home/user/elenchos/jeu/public/composants.js
