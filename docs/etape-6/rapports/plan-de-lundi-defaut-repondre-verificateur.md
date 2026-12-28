<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le plan de lundi et le défaut de Répondre : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Garder le plan de lundi est le bon choix, mais « envoyer ce soir à Apple avec ce défaut connu, ou attendre » n'est pas délégable. Il faut le message, puis un QCM de deux options, avant l'envoi et non avant « Je suis prêt. ».

**NOTE DE CLARTÉ : sans objet pour la recommandation ; 8/10 visé pour le message proposé plus bas.** Il est plus long qu'une ligne, parce qu'il doit dire le geste, la condition et la suite.

## (1) La recommandation est-elle la bonne ? Oui.

- **La version de lundi n'ajoute pas le défaut.** Il est déjà dans le jeu en ligne et dans la version 25 (`ouverture-refusee-repondre-accessible.md`, partie 1 ; `LISEZ-MOI.md` : « défaut du jeu en ligne »).
- **La correction n'est pas prête à partir chez Apple.**
  - La première revue (OK) portait sur `43d3d28c`.
  - Le complément `bb446dba` ajoute un mécanisme neuf : la table par cercle et le report. Sa revue n'est pas finie.
  - Rien n'a été vu sur un iPhone ni dans WebKit ; le serveur est simulé (limites des deux rapports de Front-end).
  - Trois refus voisins ne sont pas testés un par un (constat 9 de la revue).
- **Le risque est asymétrique.** La correction touche l'ouverture automatique de 18h, que tous les joueurs traversent chaque soir. Le défaut demande une configuration particulière.
- **L'autre voie mange toute la marge.** Il faudrait finir la revue, repasser Cohérence et le Vérificateur, refaire l'annonce et obtenir un nouvel « allez-y » (D-102 point 2 ; D-183 point 2 ne couvre que le contenu annoncé). L'envoi glisserait au mardi 29 au plus tôt, et le mercredi 30 est la dernière date prudente (D-182 point 1). C'est mon estimation, pas un calcul de l'équipe.
- **Le troisième cas ne pèse pas aujourd'hui.** Back-end le dit impossible avant les premiers curseurs nets, vers février (`ouverture-refusee-cote-serveur.md`, partie 1). C'est déduit des règles, pas lu dans la base.

Trois raisons de l'orchestrateur sont à nuancer avant de les écrire au porteur.

- **« Rarement » n'est pas mesuré.** Front-end l'écrit : « La fréquence n'est pas mesurée. » Dans la configuration essayée, la bascule touche 11 joueurs sur 40. La rareté tient donc à la configuration, pas au hasard.
- **Une réponse de dernière minute n'a rien d'exotique.** Le serveur accepte les réponses jusqu'à 18h10. Pour un joueur dans cette configuration, le défaut n'est pas forcément rare.
- **« Le relecteur d'Apple ne peut guère y tomber » est une hypothèse raisonnable, non vérifiée.** Je n'ai pas regardé les cercles du compte de démonstration. Ne l'écrivez pas au porteur comme un fait.
- **« Peu de joueurs »** : je ne l'ai pas vérifié, et cela ne doit pas figurer dans le message.

## (2) Délégable ? En partie.

- **Ne pas toucher à la version de ce matin : délégable.** Ce n'est même pas un choix nouveau : D-183 point 2 tient, et rien n'y est modifié. La mise en ligne du matin est la même dans les deux voies. Rien n'est donc à poser avant « Je suis prêt. ».
- **Envoyer ce soir avec le défaut connu, ou attendre la correction : pas délégable.**
  - D-102 point 3 garde au porteur l'envoi à Apple, « sans exception ».
  - D-110 point 3 lui garde « le moment de l'envoi à Apple ».
  - L'annonce de lundi a déjà créé le précédent, pour un contrôle qui échouerait : « nous vous demanderions si vous envoyez ainsi à Apple ou si vous attendez ».
  - Dit après l'envoi, le choix ne serait plus renversable sans un tour de relecture d'Apple. La clause « renversable à tout moment » de D-102 point 1 serait vide.
- **Le moment.** Le message part seul, en fin de matinée, après son « `1.0 (26)` » et avant 17h30. Le QCM suit son « J'ai lu » (D-082). Il lui faut le geste qui débloque avant le 18h de ce soir : il joue sur iPhone.

QCM proposé : « L'envoi à Apple, avec ce défaut connu ? »

1. **Envoyer comme prévu (Recommandé)** : le défaut demande des conditions particulières, un geste débloque, et la correction suit dans la première mise à jour.
2. **Attendre la correction** : l'envoi passe au mardi 29 au plus tôt ; le mercredi 30 est le dernier jour prudent ; il faudra une nouvelle annonce et votre accord.

## (3) Le message au porteur (proposition, mots à relire par UX)

> **Un défaut connu du jeu, avant votre envoi à Apple**
>
> Cette nuit, nous avons confirmé un défaut du jeu. Il est déjà dans le jeu en ligne et dans la version 25. La version de ce matin ne l'ajoute pas, et ne le corrige pas.
>
> Ce qui se passe : après 18h, l'écran Aujourd'hui peut rester vide, sans carte à deviner et sans un mot. Le joueur ne peut alors ni deviner, ni répondre au texte du jour. S'il ne fait rien, sa réponse de ce jour-là est perdue.
>
> Ce qui débloque : sur iPhone, quitter l'application pour de bon, puis la rouvrir. Dans Chrome, recharger la page. Nous le tenons de la lecture du code : nous ne l'avons pas essayé sur un vrai téléphone.
>
> Quand cela arrive : dans notre essai, il fallait trois cercles avec des proches en commun, le jeu ouvert à 18h, et des réponses données à la dernière minute. Nous n'avons pas mesuré la fréquence.
>
> La correction est écrite. Sa seconde relecture n'est pas finie, et elle n'a pas été vue sur un iPhone. Nous ne l'avons donc pas ajoutée à la version que vous avez acceptée dimanche. Nous recommandons d'envoyer ce soir comme prévu. La correction partirait dans la première mise à jour après la relecture d'Apple. Sur iPhone, cette mise à jour repassera par Apple : l'application sortirait donc avec ce défaut, jusqu'à elle.
>
> Si un proche vous parle d'un écran vide, vous pouvez lui écrire : « Si Aujourd'hui reste vide après 18h, recharge la page du jeu. »
>
> Quand vous aurez lu, une question suivra : envoyer ce soir, ou attendre la correction.

Ce message ne contient ni sujet de texte, ni nombre de cercles d'un vrai joueur. « Trois cercles » est la configuration de l'essai de Front-end.

À faire avant qu'il parte :

- **Faire essayer le geste de Chrome.** « Recharger la page » est ma déduction (« la marque est dans la mémoire du script »), écrite dans aucun rapport. Un essai court dans Chromium le confirmerait, et la fermeture avec lui. Sinon, la phrase « nous ne l'avons pas essayé » reste.
- **Ne pas écrire « très rare » ni « quelques jours ».** Aucun des deux n'est mesuré.
- **Faire passer le message par Cohérence, et ses mots par UX.** Cette proposition n'a pas suivi le circuit. Je le signale comme un défaut de circuit, à combler même brièvement.

## (4) Prévenir les joueurs ? Non, pas d'office.

- **TestFlight : le porteur y est seul** (D-098, D-141 point 1). Le message ci-dessus le couvre.
- **Chrome : ce sont ses proches, donc sa décision** (D-102 point 3). L'équipe lui donne la phrase prête et recommande de la garder en réserve.
- **Raison de fond :** le message aux joueurs de ce lundi est fixé par Juridique et part seul. Y ajouter l'annonce d'un écran vide, pour un cas à conditions, inquiète plus qu'il n'aide.
- **Le coût de ce choix, dit franchement :** un proche bloqué qui ne dit rien perd sa réponse du jour sans le savoir. L'écran ne dit rien. C'est une question pour UX, après Apple.

## Les huit contrôles, en bref

1. **Exactitude** : trois nuances, dites en (1). Le reste du brief correspond aux rapports.
2. **Décisions modifiées** : aucune. D-183 tient. Une entrée au journal est due : le défaut connu, le choix par délégation, et la réponse du porteur au QCM.
3. **Décisions écartées réintroduites** : rien à signaler.
4. **Lignes rouges** : rien à signaler sur ce point. Je n'ai pas relu le §9 (voir Limites).
5. **Sur-promesses** : « rarement », et « le relecteur ne peut guère y tomber ».
6. **Clarté** : le message proposé tient en sept courts paragraphes, sans code ni sigle.
7. **Format** : un QCM est dû, voir (2).
8. **Niveau d'exigence** : un éditeur sérieux n'envoie pas une version avec un défaut connu sans que celui qui signe l'envoi le sache. C'est le seul manque du plan.

## Ce qui est correct, à ne pas retoucher

- Ne rien ajouter à la version de ce matin.
- Garder la correction dans `docs/etape-6/attente/ouverture-refusee/` jusqu'après la relecture d'Apple.
- Laisser le troisième cas à Back-end, au-dessus de D-187, sans urgence.
- Vouloir une ligne honnête plutôt que le silence.

## Décisions antérieures touchées

Aucune n'est modifiée. Sont appliquées : D-102 points 1 et 3, D-110 point 3, D-082, D-183 point 2, D-182 point 1, D-098, D-141 point 1.

## Limites

- **Lecture partielle des sources.** Dans les 15 minutes, je n'ai lu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu D-082, D-102, D-110, D-183 à D-187 (en partie), l'annonce de lundi et les cinq rapports `ouverture-refusee-*`. Le contrôle des lignes rouges n'est donc pas fait.
- **Je n'ai pas lu les trois correctifs.** Mon avis sur la correction repose sur les rapports.
- **Le glissement au mardi 29 ou au mercredi 30** est mon estimation, à confirmer par l'orchestrateur avant de l'écrire dans le QCM.
- **Le geste de Chrome est déduit**, et la fermeture sur iPhone est lue, pas essayée.
- **La fréquence réelle reste inconnue.** Elle dépend des cercles des vrais joueurs, que je n'ai pas regardés et que le message ne doit pas citer.
- **Second regard, pas regard indépendant.** Je ne peux pas vérifier sur quel modèle je tourne (D-071).
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/verificateur.md
- docs/decisions.md (extraits)
- docs/etape-6/sortie/annonce-lundi-28.md
- docs/etape-6/rapports/ouverture-refusee-repondre-accessible.md
- docs/etape-6/rapports/ouverture-refusee-defaut-et-correction.md
- docs/etape-6/rapports/ouverture-refusee-revue-de-code.md
- docs/etape-6/rapports/ouverture-refusee-corrections-revue.md
- docs/etape-6/rapports/ouverture-refusee-cote-serveur.md
- docs/etape-6/attente/ouverture-refusee/LISEZ-MOI.md
