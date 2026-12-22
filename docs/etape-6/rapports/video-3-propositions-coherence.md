<!-- Rapport de Cohérence (propositions pour la vidéo, version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Relecture des propositions pour la vidéo, version 3 (Cohérence)

Livrable relu : `/home/user/elenchos/docs/etape-6/video-3-propositions.md`.
Sources relues : ma définition ; `docs/decisions.md` (D-002, D-003, D-012, D-014, D-026, D-038, D-049, D-050, D-070, D-075 à D-084 en entier, le reste par recherche) ; `docs/projet.md` §9 ; `docs/produit.md` (règles 15 à 19, §5, bilan d'entrée) ; les trois rapports ; `docs/etape-6/video-fabrication-2.md` ; `jeu/src/regles/constantes.ts`, `jeu/src/regles/portrait.ts`, `jeu/public/style.css`, `jeu/public/composants.js`, `jeu/public/ecrans/entree.js`, `jeu/public/textes/entree.js`.

## 1. Réponse

**VERDICT : Compatible avec réserves.**

Aucune option recommandée ne modifie une décision du porteur. Le §9 et D-070 sont tenus. Treize corrections sont à faire avant l'envoi. Les cinq premières sont les plus lourdes.

### Les cinq corrections qui comptent

**C1. « Nous le reprendrons » annonce un changement des maquettes validées, sans le dire.**
- Livrable, message, point 2 : « Il a le même défaut. Nous le reprendrons avec cette mise à jour. »
- Sources : D-012 valide l'univers, dont « un halo de lampe, caramel au centre […] ; une perle marque le point net » (`docs/maquettes/univers.html`, ligne 281). D-014 valide les maquettes 1.7, 4.1, 4.3 et 5.11. La Direction artistique écrit : « cela modifiera D-012 et ces maquettes : ce sera une question au porteur, plus tard ».
- Deuxième écart : « Il a le même défaut » est donné comme un fait. UX écrit « il sera sans doute mal lu de la même façon ». C'est une hypothèse.
- Corrigé : « Il a sans doute le même défaut. Je vous proposerai de le reprendre avec cette mise à jour : ce sera une question à part, car ce dessin fait partie des maquettes que vous avez validées. »

**C2. « Les trois spécialistes la déconseillent » n'est pas vrai mot pour mot.**
- Livrable, message, point 3, et partie 1 (« Remplacer la promesse modifierait D-002. Les trois le déconseillent. »).
- Sources : Game design écrit « Déconseillé », mais sur sa propre formule (« Devine qui, dans ton cercle, a pensé ça. »), pas sur celle du message. La Direction artistique écrit « Je ne propose pas de finir sur les valeurs à la place de la promesse ». UX la présente en option C, avec ses risques, sans le mot.
- Corrigé, message : « Aucun des trois spécialistes ne la recommande. »
- Corrigé, partie 1 : « Aucun des trois ne le recommande : Game design le déconseille en toutes lettres, pour une formule voisine ; la Direction artistique refuse de le proposer ; UX le donne en option C, avec ses risques. »

**C3. Un désaccord sur la fin n'est pas nommé : la promesse en petit.**
- Livrable, partie 1, « Commun aux trois » : « Une ligne sur les valeurs vient sous le logo, à la place de la promesse en petit, à une autre taille. »
- Source : Game design garde la promesse en petit et ajoute la ligne (« Plan 13 : le logo, la promesse en petit, puis « Et tu découvres ce qui compte pour toi. » »). UX et la Direction artistique la remplacent (« Sous le logo, une seule ligne à lire. […] Jamais deux. »).
- Corrigé : sortir cette ligne de « Commun aux trois » et écrire : « **Désaccord.** UX et la Direction artistique mettent la ligne à la place de la promesse en petit (une seule ligne à lire sous le logo). Game design garde la promesse en petit et ajoute la ligne. L'orchestrateur suit UX et la Direction artistique. »

**C4. « Une seule coupe » et « 66 secondes » ne tiennent peut-être pas ensemble.** C'est mon calcul, à faire confirmer par la Direction artistique.
- Livrable, message : « Une seule coupe mène ensuite à sa fin ». Partie 1 : « avec une seule coupe ».
- Source, Direction artistique : « Sans coupe, S tombe entre 49,7 et 52,7 s […]. Si UX veut S plus tôt : on coupe une mesure (environ 4,1 s) à la respiration de 0:26. S passe alors entre 45,7 et 48,5 s. » Or UX place la fin du retournement à 46,43 s. Avec l'option de 66 secondes, il faudrait donc deux coupes.
- Même tension sur la durée : le geste retenu (onze pas de la Direction artistique, environ 4,0 s en tout) ne tient pas dans le temps d'UX (3,37 s entre 20,97 et 24,33, dont 1,4 s de resserrement). La partie 1 dit prendre « le temps d'UX et le geste de la Direction artistique » sans dire comment.
- Corrigé, message, musique : « Une coupe mène ensuite à sa fin. Pour tenir dans la nouvelle durée, il se peut qu'une mesure du début saute aussi. » Et au point 1 : « Je propose environ 66 secondes ».
- Corrigé, partie 1 : ajouter « À vérifier par la Direction artistique : avec S à 46,43 s, M1 demande la coupe d'une mesure à 0:26 ; et le geste en onze pas dépasse le temps d'UX d'environ 0,3 à 0,6 s. »

**C5. Le montage M1 s'écarte de la lettre de D-084 point 1, sans que la synthèse le dise.**
- Source, D-084 point 1 : « Le montage suit les autres règles de ce rapport (1.3 à 1.5). » La règle 1.4 interdit d'« enchaîner deux passages qui ne sont pas dans la même tonalité ».
- Source, Direction artistique : « J'adapte ma règle 1.4 (« même tonalité ») en « même tonique » » (si bémol mineur, puis si bémol majeur). Elle ajoute : « Ce sont mes règles, pas des décisions. » C'est exact pour la règle, mais D-084 l'a reprise.
- Corrigé, partie 1, « La musique » : ajouter « M1 adapte la règle 1.4, que D-084 point 1 cite : même tonique des deux côtés de la coupe, et non même tonalité (mineur, puis majeur). À inscrire au journal avec la réponse du porteur. »
- Dans le message, une phrase suffit : « À la coupe, le morceau passe du mineur au majeur, sur la même note de base. »

### DÉCISIONS MODIFIÉES

**Signalées par le livrable**
- **D-002, option « Une fin nouvelle ».** Le message dit : « la phrase que vous avez figée disparaît de la vidéo ». D-084 point 4 est tenu (« toute proposition qui la changerait le dira »). Rien à corriger.

**Non modifiées, vérifiées**
- **D-002, option recommandée.** La promesse est citée mot pour mot et reste seule en grand. La ligne « Tu découvres aussi ce qui compte pour toi. » est dans un autre plan, à une autre taille, avec son propre sujet. D-002 range la découverte des valeurs « dans le corps de l'explication, pas dans la formule » : la ligne n'entre pas dans la formule. Lecture raisonnable, fidèle. L'écart du « Et » de Game design est bien traité.
- **D-012 et D-014, bande dans la vidéo seulement.** Ce n'est pas une modification : la vidéo a déjà ses dessins propres (`video-fabrication-2.md`, partie 5). Mais le message ne le dit pas au porteur, et la partie 4 ne cite que le « caramel au centre », pas la perle.
  - Corrigé, partie 4 : « le dessin des curseurs, qui quitte le « caramel au centre » et la perle des maquettes (D-012, D-014), pour la vidéo seulement ».
  - Corrigé, message, après « La bande devient unie, sans centre foncé. » : « Ce dessin ne vaut que pour la vidéo. »
- **D-075 point 1, D-077 point 9, D-083.** Rien n'est modifié. Le « À savoir » du message dit l'essentiel, et il est exact. Il ne donne aucune date pour la mise à jour : c'est juste, D-075 n'en fait pas un engagement.
- **D-038.** Tenue. La légende garde l'étiquette validée, « se dessine ». Deux curseurs restent flous. Aucune arrivée n'est datée. La ligne de fin ne promet aucun événement, à la différence de « Vers un premier dévoilement », écartée par D-038.
  - Réserve : la vidéo montre le chemin le plus rapide (huit réponses pleines sur la même tension). Le porteur ne l'apprend pas. Phrase possible : « Le curseur qui se resserre montre le cas le plus rapide ; chez un joueur nuancé, il reste flou plus longtemps. »

**Non signalées** : C1 et C5 ci-dessus.

### Les faits du message

| Fait | Verdict | Source |
|---|---|---|
| Le calcul ne descend pas sous un quart de la piste | Exact | `constantes.ts` : `largeurPlancher: F(1, 4)` ; `portrait.ts`, ligne 72 |
| Un curseur net est dessiné en point | Exact | `composants.js`, lignes 258 à 261 ; `style.css`, `.pt` |
| « le point en dit plus qu'il n'en sait » | Exact | à 8 réponses pondérées, la largeur vaut juste 1/4, et le curseur est net |
| Le même dessin flou, une fois, « juste après les trois premiers textes » | Exact | `entree.js`, ligne 633 : bloc « Ton portrait commence », au bilan, masqué pour un joueur déjà inscrit ; `style.css`, `.haze`, dégradé miel, caramel, miel |
| La phrase du jour existe dès la première version | Exact | `repondre.js`, lignes 296 et 357 ; `video-fabrication-2.md`, partie 2 |
| « chaque jour, le jeu te dit ce que tu as fait passer en premier » | Trop large | règle 18 : quatre formes de phrase, dont « tu as penché vers » et « tu n'as penché ni vers » |
| « Les passages restent les mêmes ; chacun est un peu plus court » | Inexact | UX : le plan 4 passe de 6,47 à 6,50 s, le plan 13 de 3,00 à 5,43 s |
| « au rythme des sous-titres » | Non vérifié | UX, limite 1 : « un chiffre de mémoire, à vérifier avant de le citer » |
| « attaques mesurées à 0:52,40 et 0:52,95 » (partie 1) | Hors sources | absent du rapport de la Direction artistique, qui écrit « vers 0:52 » |
| « C'est 3 secondes de moins » (sans curseurs) | Acceptable | UX : 3,37 s ; Game design : environ 4 s |

**C6.** Actuel : « Cette ligne est vraie dès la première version : chaque jour, le jeu te dit ce que tu as fait passer en premier. » Le « te » tutoie le porteur hors citation.
Corrigé : « Cette ligne est vraie dès la première version. Chaque jour, après sa réponse, le joueur lit une phrase sur son choix, par exemple : « Aujourd'hui, tu as fait passer l'innovation avant la précaution. » »

**C7.** Actuel : « Les passages restent les mêmes ; chacun est un peu plus court. »
Corrigé : « Les passages restent les mêmes. Presque tous sont un peu plus courts ; seule la fin s'allonge, pour la ligne nouvelle. »
Même correction au QCM, question 1 : « presque chaque passage raccourci ».

**C8.** Actuel : « Les légendes en gros caractères se lisent au rythme des sous-titres. »
Corrigé : « Les légendes en gros caractères restent un peu moins longtemps à l'écran. » Ou garder la phrase, une fois le chiffre vérifié.

**C9.** Partie 1 : donner la source des deux mesures (0:52,40 et 0:52,95), ou écrire « vers 0:52 (Direction artistique) ».

### La synthèse : désaccords et attributions

**Bien nommés et bien attribués** : fondre les plans 5 et 6 ; bande ou point ; la légende ; le mouvement ; « Tu » ou « Et ».

**À corriger**
- **C3** : la promesse en petit (ci-dessus).
- **C10. Des options des rapports ont disparu sans être nommées.** Ajouter en partie 1 une ligne « Options non reprises au QCM » :
  - curseurs : « Expliquer par une phrase » (UX, option B) ; « Un seul curseur » (Game design, option 2 ; Direction artistique, option C) ;
  - fin : « Une phrase sur les valeurs, en grand, après la promesse » (Direction artistique, F2) ; « Ne rien changer » (Direction artistique, F0 ; Game design le cite aussi) ;
  - la question 3 de Game design (écrire dans la vidéo que les curseurs arrivent avec une mise à jour) ; la question 3 de la Direction artistique sur la musique.
- **C11. Trois attributions inexactes.**
  - « UX et la Direction artistique notent que le bilan d'entrée de la 1.0 a le même dégradé » : seul UX le note (limites, point 3). La Direction artistique note le défaut de la perle. Corrigé : « UX note que… ».
  - « Le diagnostic est commun aux trois » : le dégradé lu comme un objet vient de la Direction artistique et d'UX, pas de Game design. Et « 83 à 95 % » est le chiffre de Game design ; la Direction artistique écrit 87 à 95 %. La fiche de la version 2 donne raison à Game design (16,9 à 100 %). Corrigé : attribuer chaque ligne.
  - « « se dessine » est le mot de la barre de l'application (D-026) » : l'étiquette vient de D-038, qui précise D-026. Corrigé : « (D-038) ».
- **C12.** « le plan 6 porte sa propre légende sur le mélange des cartes » : sa légende est « Le lendemain, tu devines / qui a dit quoi. » Corrigé : « le plan 6 porte sa propre légende, qui dit le passage au lendemain ».

### CONTRADICTIONS INTERNES
- **C4** (une seule coupe, 66 secondes, geste de la Direction artistique dans le temps d'UX).
- Le message décrit les états finals (« l'un à moitié resserré, l'autre encore large ») alors que la partie 4 dit que Game design les fixe encore. Les états de Game design (Sécurité · Liberté de 26 à 86 %) penchent du même côté que le premier curseur, ce que la règle retenue d'UX interdit. À trancher dans l'équipe ; le message peut rester.
- En-tête : « Relue par Cohérence, puis par le Vérificateur » est écrit avant les relectures. À ne laisser que si c'est fait, sur le modèle de D-071.

### LIGNES ROUGES (§9), une par une
- Proximité partisane : tenue. À noter : le message tait le risque que la synthèse relève pour l'option du point (« il rappelle les boussoles politiques »). Ajouter à l'option : « Un point sur une ligne peut aussi rappeler les tests politiques. »
- Chiffre public sur « les joueurs » : aucun.
- Taux d'accord entre deux personnes : aucun.
- Classement permanent : aucun.
- Mise en scène du désaccord : tenue par les trois rapports (aucun proche près d'un curseur). La synthèse ne le redit pas. Ajouter en partie 4 : « Aucun prénom ni visage près d'un curseur (§9). »
- Rien ne sort du cercle : tenu, texte et prénoms inventés.
- Option « pour chacun » : tenue tant qu'aucun prénom n'est lié à une valeur. Le message dit le risque (« la famille peut se sentir observée »).

**D-070** : tenue. Seul le texte inventé est montré. Aucun texte du lot, aucune tension liée à un jour. D-081 point 5 est tenu aussi : ni « Tradition · Changement », ni nombre de tensions.

### STATUTS INEXACTS
- Aucun sur les décisions citées : D-077 est bien dit « ratifié par D-083 ».
- C1 : une hypothèse d'UX présentée comme un fait.
- C8 : un chiffre non vérifié présenté comme un fait.

### VOCABULAIRE
- **C13.** « chaque valeur à son rythme » et « les différentes valeurs, que vous aviez demandé de montrer » : un curseur porte une tension, pas une valeur. Le porteur avait demandé « les différentes dimensions, les tensions » (`video-fabrication-2.md`, ligne 3).
  - Corrigé : « chaque curseur à son rythme » (mots de la règle 18) et « les différentes dimensions, que vous aviez demandé de montrer ». Même correction au QCM, question 2, option 3.
- « un curseur sûr » : le mot du projet est « net ». Corrigé : « un curseur net ».
- « test de personnalité » : Game design écrit « test ». Corrigé : « fait davantage « test » ».
- « la phrase du jeu » (message) et « La promesse » (QCM) : deux noms pour la même chose. Choisir un seul nom.

### Le format

**Message (D-082)**
- Pas de code ni de sigle dans le corps ; renvois à la fin ; le message part seul ; le QCM attend le « lu ». Tenu.
- Renvois incomplets. Actuel : « D-002, D-084 ». Corrigé : « D-002, D-003, D-012, D-014, D-038, D-049, D-075, D-077, D-083, D-084 ».
- « la phrase du jour » apparaît au point 1 avant d'être expliquée au point 3. La définir à la première mention.
- Tutoiement du porteur : C6.
- Longueur : environ 620 mots. « Le plus court possible » est à juger par UX et le Vérificateur.

**QCM**
- 4 questions ; 3, 3, 3 et 2 options ; la recommandée en premier, marquée « (Recommandé) » ; une ligne de justification par option ; aucun code. Tenu.
- En-têtes : « Rythme » (6), « Curseurs » (8), « Fin » (3), « Variante » (8). Tous sous 12 caractères.
- Corrections : C7 (question 1) et C13 (question 2).

### HORS SOURCES
- **Hypothèses raisonnables, à laisser** : « car ils sont plus petits » (textes du téléphone) ; garder la variante au mot grec « avec sa fin à elle », proposition de l'orchestrateur, présentée comme telle (« Je propose »).
- **À sourcer** : les deux mesures d'attaque (C9).

## 2. Décisions antérieures touchées

- **D-002** : tenue par l'option recommandée et par « pour chacun » ; modifiée par « Une fin nouvelle », ce que le message dit.
- **D-003** : « pour toi » ne couvre que les valeurs du joueur ; l'option « pour chacun » couvre celles des proches. Rien à corriger.
- **D-012 et D-014** : non modifiées par la vidéo. Elles le seraient par la reprise du dessin dans l'application, annoncée sans le dire (C1).
- **D-026 et D-038** : tenues ; citation à corriger (C11).
- **D-049** : la variante garde le fragment validé du texte du nom. Tenue.
- **D-070, D-081 point 5** : tenues.
- **D-075 point 1, D-077 point 9, D-083** : tenues, et dites au porteur.
- **D-082** : tenue, sauf le tutoiement (C6) et les renvois.
- **D-084 point 1** : la règle 1.4 est adaptée par le montage M1, sans que la synthèse le dise (C5). **Points 2 à 4** : traités ; le point 4 est respecté.
- **CLAUDE.md, règle des synthèses** : enfreinte en deux endroits (C2, C3) et sur trois attributions (C11).

## 3. Limites et doutes

- **C4 est un calcul de ma part**, tiré des chiffres des deux rapports. Je n'ai lu ni `scenario.js` ni le fichier de mesures du morceau. La Direction artistique doit confirmer le nombre de coupes et la durée réelle avant que le message dise « une seule coupe » et « 66 secondes ».
- **Je n'ai vu aucune image et rien entendu.** Je ne juge ni la lisibilité des curseurs ni le montage.
- **`decisions.md` n'a pas été relu en entier** : les entrées listées au brief, le reste par recherche. Je n'ai pas relu `docs/etape-6/regles.md` (règle 17) : le plancher d'un quart est vérifié dans le code seulement.
- **D-038 et la ligne de fin** : je la juge compatible, parce qu'elle ne promet aucun événement. C'est une lecture. Si le porteur y voit une promesse de portrait, la question revient.
- **À tester avec de vraies personnes**, comme le disent les trois rapports : si la ligne de fin fait retenir « un test » ; si la bande étroite se lit comme « toi » ; si la famille lit « on nous fiche ».
- Je n'ai pas jugé la clarté ni la longueur du message : c'est le rôle d'UX et du Vérificateur.
