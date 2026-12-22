# Vidéo, version 3 : les propositions au porteur

*22 décembre 2026. Synthèse de l'orchestrateur, à partir de trois rapports recopiés mot pour mot :*
- *UX : `rapports/video-3-propositions-ux.md` ;*
- *la Direction artistique : `rapports/video-3-propositions-da.md` ;*
- *Game design : `rapports/video-3-propositions-game-design.md`.*

*Demande du porteur : D-084. Relue en parallèle par Cohérence (« compatible avec réserves », `rapports/video-3-propositions-coherence.md`) et par le Vérificateur (« OK avec corrections », `rapports/video-3-propositions-verification.md`). Toutes leurs corrections sont faites, sauf une, dite en partie 4.*

## Partie 1. Ce que disent les trois spécialistes, et où ils divergent

### Le rythme
- **UX** propose environ 66,10 s (1 983 images), au lieu de 70,50 s. Les plans et les gestes ne changent pas.
  - Presque tous les plans raccourcissent. Le plan 4 reste à 6,50 s. Le plan 13 passe de 3,00 à 5,43 s, pour la ligne nouvelle.
  - Les légendes se lisent à « signes ÷ 17 + 0,5 s ».
  - Après un changement sans texte, l'arrêt passe de 1,2 s à 0,8 s.
  - Les textes du téléphone gardent 15 signes par seconde.
  - La légende 3 devient « Chaque jour, un vrai texte / de l'Assemblée. ».
  - Autres options : 68,9 s (les légendes gardent leur temps) et 63,5 s (tout à 17 signes par seconde).
- **Game design** propose de fondre les plans 5 et 6 sous la seule légende « Tes proches répondent aussi. », pour gagner environ 2 s.
  - **Désaccord.** UX garde les deux plans. L'orchestrateur suit UX, pour deux raisons :
    - le découpage d'UX atteint déjà la cible ;
    - le plan 6 porte sa propre légende, qui dit le passage au lendemain (« Le lendemain, tu devines / qui a dit quoi. »).
- **Une réserve d'UX** (ses limites, point 1) : il cite de mémoire le rythme de 17 signes par seconde. Le message au porteur ne le présente donc pas comme celui des sous-titres. À observer avec la famille.

### Les curseurs
**Le diagnostic**
- **Pour les trois :**
  - les zones couvrent presque toute la piste et se ressemblent ;
  - leur centre plus foncé se lit comme une place, « tu es au milieu ».
- **Sur la largeur des zones**, les chiffres divergent : 83 à 95 % pour Game design, 87 à 95 % pour la Direction artistique. La fiche de la version 2 donne 16,9 à 100 % pour le premier curseur.
- **Pour UX et la Direction artistique :**
  - le dégradé donne un objet (un lingot pour la Direction artistique, une jauge pour UX), et non un doute ;
  - rien ne bouge, alors que la légende dit « jour après jour ».
- **Pour Game design :** un flou ne se comprend que s'il bouge, ou à côté d'un point net.

**Le remède, commun aux trois : un flou qui se resserre, à l'écran.**
- La bande est pâle quand elle est large, sans centre foncé, et dense quand elle est étroite.
- Les trois curseurs finissent à des stades différents.

**Divergences**
- **L'état final du curseur le plus avancé.**
  - **UX et la Direction artistique : une bande étroite, jamais un point.** La largeur ne descend pas sous un quart de la piste : c'est le plancher de 1/4 de la règle 17, dans `constantes.ts`. Il est atteint juste à 8 réponses pondérées, quand le curseur devient net.
  - **Game design : un point.** C'est le dessin du curseur net dans l'application (`.pt`, `composants.js` ; maquettes validées, D-012 et D-014). C'est aussi l'option B de la Direction artistique.
  - **La Direction artistique y voit deux risques :** le point dit « ici » quand le calcul dit « dans ce quart », et il rappelle les boussoles politiques.
  - **L'orchestrateur recommande la bande**, avec UX et la Direction artistique. Le point reste une option du QCM, et l'avis contraire y est attribué.
- **La légende.**
  - UX garde « Jour après jour, / ton portrait se dessine. ».
  - Game design propose « Avec les mois, ton portrait se précise. ».
  - **L'orchestrateur suit UX**, pour deux raisons :
    - « se dessine » est l'étiquette de la barre de l'application (D-038, qui précise D-026) ;
    - la vidéo ne nomme aucune durée, et le porteur apprend la durée réelle par le message.
- **Le mouvement.** Chacun propose le sien :
  - la Direction artistique : onze pas, un curseur par pas, les trois visibles ensemble, environ 4,0 s ;
  - UX : le curseur du jour d'abord, en cinq pas au moins, puis les deux autres à d'autres stades, dans 3,37 s (de 20,97 à 24,33) ;
  - Game design : les trois entrent larges et se resserrent en 1,5 s.
- **Ce que l'équipe tranche, sans le porteur** : le geste et les états, sur deux contradictions à régler (partie 4).
  - Le geste en onze pas dépasse le temps d'UX d'environ 0,3 à 0,6 s.
  - Les états de Game design font pencher Sécurité · Liberté du même côté que le premier curseur (de 26 à 86 %), ce que la règle d'UX écarte.

**Ce que tous rappellent : la 1.0 n'affiche pas ces curseurs.** Ils arrivent avec la mise à jour du portrait (D-075 point 1 ; D-077 point 9, ratifié par D-083).
- **UX** note que le bilan d'entrée de la 1.0 a le même dégradé à centre foncé, et qu'il sera « sans doute » mal lu de la même façon (ses limites, point 3).
- **La Direction artistique** note que la perle d'un curseur net promet plus que le calcul (ses limites). Reprendre ce dessin dans l'application modifierait D-012 et les maquettes de D-014 : ce sera une question à part au porteur.
- **Le resserrement montré est le cas le plus rapide** : huit réponses pleines sur une même tension.
  - Game design compte environ sept semaines pour le premier curseur net chez la plupart des réguliers, d'après des joueurs simulés.
  - Un joueur modéré n'en a souvent aucun. Le message le dit au porteur.

### La fin
**Commun aux trois**
- La promesse reste dite en grand, mot pour mot, au plan 12.
- Une ligne sur les valeurs vient sous le logo, à une autre taille.

**Désaccord sur la promesse en petit**
- UX et la Direction artistique mettent la ligne à sa place : une seule ligne à lire tient sous le logo.
- Game design garde la promesse en petit et ajoute la ligne dessous.
- L'orchestrateur suit UX et la Direction artistique.

**Désaccord sur les mots**
- UX : « Tu découvres aussi / ce qui compte pour toi. ».
- Game design : « Et tu découvres ce qui compte pour toi. ».
- UX écarte « Et » : collée à la promesse par une conjonction, la ligne referait la greffe que D-002 a refusée. L'orchestrateur suit UX.

**Remplacer la promesse modifierait D-002.** Aucun des trois ne le recommande.
- Game design le déconseille en toutes lettres, pour une formule voisine (« Devine qui, dans ton cercle, a pensé ça. »).
- La Direction artistique refuse de le proposer.
- UX le donne en option C, avec ses risques.

**Une option « pour chacun »** (UX et Game design) : « … ce qui compte pour chacun. ». Le portrait des proches ne vient qu'avec la mise à jour, et la famille peut entendre « on nous fiche ».

**La variante au mot grec**
- Avec la ligne nouvelle, elle n'a plus sa place sous le logo, faute de place pour deux lignes à lire (la Direction artistique).
- UX laisse la décision à l'orchestrateur. Celui-ci propose de la garder en variante, avec sa propre fin : le porteur compare alors deux fins.

### Options des rapports non reprises au QCM
- **Curseurs :**
  - « Expliquer par une phrase » (UX, option B) : elle ne rend pas les curseurs plus précis, ce que demande le porteur ;
  - « Un seul curseur » (Game design, option 2 ; Direction artistique, option C) : il perd les dimensions demandées.
- **Fin :**
  - « Une phrase sur les valeurs, en grand, après la promesse » (Direction artistique, F2) : 3 s de plus, et le risque de lire la suite de la formule ;
  - « Ne rien changer » (Direction artistique, F0 ; cité par Game design) : ne répond pas à la demande.
- **Les questions 3 des rapports :**
  - celle de Game design (écrire dans la vidéo que les curseurs arrivent avec une mise à jour) : son option recommandée est « non », l'orchestrateur la suit, et le porteur l'apprend par le message ;
  - celle de la Direction artistique (garder ce sommet de la musique) : elle se pose après écoute de la version 3, pas avant.

### La musique
Le choix du morceau est fait (D-084). La Direction artistique recommande le montage M1 :
- le début du morceau, puis sa fin ;
- la reprise forte du début sur la fin du retournement. La Direction artistique la place « vers 0:52 ». L'orchestrateur y a mesuré deux attaques fortes, à 0:52,40 et 0:52,95 (flux spectral, `video-musique-mesures/attaques.txt`) ;
- la fin du morceau, et son dernier accord, avec le logo.

**Deux coupes, pas une seule.** Avec la fin du retournement à 46,43 s (découpage d'UX à 66 s), le montage demande aussi de retirer un passage du début, d'environ une mesure (4,1 s) à la respiration de 0:26. C'est le cas que la Direction artistique prévoit. À recaler à l'image près.

**M1 adapte la règle 1.4 du rapport sur la musique**, que D-084 point 1 cite. Les deux côtés de la coupe ont la même tonique, et non la même tonalité : si bémol mineur, puis si bémol majeur. À inscrire au journal avec la réponse du porteur. Le message le dit en une phrase simple.

Le reste n'est pas une question au porteur : il jugera à l'écoute de la version 3. L'autre montage, M2 (le sommet du milieu du morceau), reste en réserve.

## Partie 2. Le message au porteur

> **Mes propositions pour la version 3 de la vidéo**
>
> Trois spécialistes ont travaillé sur vos remarques : l'expérience de l'utilisateur, la direction artistique et les règles du jeu. Voici mes propositions, point par point. Vous choisirez ensuite.
>
> **1. Le rythme**
>
> Je propose environ 66 secondes, au lieu de 70 et demie. Les passages restent les mêmes. Presque tous sont un peu plus courts ; seule la fin s'allonge, pour la ligne nouvelle du point 3. Les légendes en gros caractères restent un peu moins longtemps à l'écran. Les textes dans le téléphone gardent leur temps, car ils sont plus petits.
>
> Deux autres possibilités :
> - 69 secondes : chaque légende reste aussi longtemps qu'aujourd'hui. C'est plus sûr pour un lecteur lent, mais à peine plus rapide.
> - 63 secondes et demie : tout se lit plus vite, même dans le téléphone. Deux textes deviennent alors justes à lire : la phrase qui dit au joueur ce qu'il a choisi, et la réponse à deviner.
>
> **2. Les curseurs**
>
> Vous avez raison : on ne comprend pas la barre dorée. Elle couvre presque tout le trait. Son centre plus foncé fait croire « tu es au milieu ». Et rien ne bouge, alors que la légende dit « jour après jour ».
>
> Je propose de montrer le flou qui se resserre :
> - Le curseur « Précaution · Innovation » se resserre pas à pas vers « Innovation », jusqu'à une bande d'un quart du trait. C'est le plus précis que le calcul du jeu sache dire.
> - Les deux autres curseurs s'arrêtent à d'autres stades : l'un à moitié resserré, l'autre encore large.
> - La bande devient unie, sans centre foncé. Ce dessin ne vaut que pour la vidéo.
>
> Le mouvement montre que le portrait se précise avec le temps, chaque curseur à son rythme. Nous vérifierons avec votre famille qu'il se comprend.
>
> Deux autres possibilités :
> - La même chose, mais le curseur le plus avancé finit en un point. C'est le dessin prévu dans l'application pour un curseur net, et c'est le choix du spécialiste des règles. La direction artistique, elle, trouve que le point en dit trop : à ce stade, le calcul situe le joueur dans un quart du trait, pas à un endroit exact. Un point sur un trait peut aussi rappeler les tests politiques.
> - Retirer les curseurs, et ne garder que la phrase qui suit la réponse. C'est 3 secondes de moins, mais les différentes dimensions, que vous aviez demandé de montrer, disparaissent.
>
> À savoir :
> - **Le temps réel.** Selon nos simulations, il faut environ sept semaines de jeu régulier pour qu'un curseur se resserre ainsi. Chez un joueur nuancé, il reste flou plus longtemps. La vidéo le montre en une seconde et demie, sans dire de durée.
> - **Ce que montre l'application aujourd'hui.** Ces curseurs n'apparaîtront qu'avec la mise à jour du portrait. En attendant, le joueur lit une phrase sur son choix après chaque réponse.
> - **Le même défaut, sans doute, dans l'application.** Le même dessin flou y paraît une fois, juste après les trois premiers textes. Je vous proposerai de le reprendre avec la mise à jour. Ce sera une question à part, car ce dessin fait partie des maquettes que vous avez validées.
>
> **3. Le message de fin**
>
> Je propose de garder la promesse du jeu en grand, telle qu'elle est : « Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. » Puis, sous le logo, une ligne nouvelle : « Tu découvres aussi ce qui compte pour toi. » Elle remplace le rappel en petit de la promesse.
>
> Cette ligne est vraie dès la première version. Chaque jour, après sa réponse, le joueur lit une phrase sur son choix, par exemple : « Aujourd'hui, tu as fait passer l'innovation avant la précaution. » Deviner ses proches reste le cœur du jeu ; la découverte de soi vient en plus.
>
> Je n'écris pas « tes valeurs » : le mot fait penser à un test. Le risque existe quand même, car c'est la dernière phrase lue. Nous le mesurerons en demandant à votre famille de raconter le jeu.
>
> Deux autres possibilités :
> - « Tu découvres aussi ce qui compte pour chacun. » La ligne inclut alors les proches. Mais leur portrait n'arrivera qu'avec la mise à jour, et la famille peut se sentir observée.
> - Une fin nouvelle, sans la promesse : « Devine tes proches. », puis « Découvre ce qui compte pour toi. » C'est plus direct. Mais la promesse, que vous avez figée, disparaît de la vidéo, et la vidéo fait davantage « test ». Aucun des trois spécialistes ne la recommande.
>
> **4. La variante qui explique le mot Elenchos**
>
> Sous le logo, il n'y a de place que pour une seule ligne. Je propose de garder cette variante : elle finit sur le sens du mot, au lieu de la ligne sur ce qui compte pour toi. Vous pourrez comparer les deux fins. L'autre choix est de la retirer, pour n'avoir qu'une vidéo.
>
> **La musique**
>
> Le nocturne commence avec la vidéo. Pour tenir dans la nouvelle durée, je retire un court passage du début, à une respiration de la musique. Une coupe mène ensuite à la fin du morceau, qui passe du mineur au majeur : son dernier accord tombe avec le logo. Au moment de la révélation, « C'était Inès. », la musique est sur un passage fort. Je place les coupes en mesurant l'enregistrement, pas à l'oreille : c'est vous qui jugerez en écoutant.
>
> Dites-moi quand vous avez lu : je vous poserai alors les quatre questions.
>
> *Renvois : D-002, D-003, D-012, D-014, D-038, D-049, D-075, D-077, D-083, D-084 ; `docs/etape-6/video-3-propositions.md` et les rapports qu'elle cite.*

## Partie 3. Le QCM, posé quand le porteur a dit qu'il a lu

1. **Rythme** — « La vidéo, un peu plus rapide : jusqu'où ? »
   - « 66 secondes (Recommandé) » : presque chaque passage raccourci ; les légendes un peu moins longtemps, les textes du téléphone gardent leur temps.
   - « 69 secondes » : plus sûr pour un lecteur lent, à peine plus rapide.
   - « 63 secondes et demie » : deux textes du téléphone deviennent justes à lire.
2. **Curseurs** — « Les curseurs dorés : comment les rendre clairs ? »
   - « Le flou qui se resserre (Recommandé) » : un curseur se resserre jusqu'à un quart du trait, les autres restent à d'autres stades ; le mouvement remplace l'explication.
   - « Le flou, puis un point » : comme le dessin prévu dans l'application ; pour la direction artistique, le point en dit plus que le calcul.
   - « Sans curseurs » : 3 secondes de moins ; les différentes dimensions disparaissent.
3. **Fin** — « Quel message à la fin ? »
   - « La promesse, puis toi (Recommandé) » : la promesse en grand, puis « Tu découvres aussi ce qui compte pour toi. » ; vrai dès la première version.
   - « La promesse, puis chacun » : « … ce qui compte pour chacun. » ; le portrait des proches n'arrive qu'avec la mise à jour, et la famille peut se sentir observée.
   - « Une fin nouvelle » : « Devine tes proches. » puis « Découvre ce qui compte pour toi. » ; la promesse disparaît de la vidéo.
4. **Variante** — « La variante qui explique le mot Elenchos : la garder ? »
   - « La garder (Recommandé) » : elle finit sur le sens du mot ; vous comparez les deux fins.
   - « La retirer » : une seule vidéo à envoyer.

## Partie 4. Ce qui se décide dans l'équipe, sans question
- **Le geste exact du resserrement et les états des trois curseurs.** Game design fixe les états, vrais pour un joueur plausible ; la Direction artistique fixe le dessin ; UX fixe le temps. Deux contradictions à régler :
  - le geste en onze pas dépasse le temps d'UX d'environ 0,3 à 0,6 s ; la durée finale peut s'en trouver allongée d'autant, d'où « environ 66 secondes » ;
  - aucun des deux autres curseurs ne penche du même côté que le premier, ce qui écarte les états proposés par Game design pour Sécurité · Liberté.
- **Le recalage de la musique** sur les nouveaux temps (montage M1, deux coupes). L'image peut bouger de quelques images pour tomber sur la musique.
- **La quatrième question à la famille.** UX propose de remplacer « Qui voit tes réponses ? » par « Les traits dorés, qu'est-ce qu'ils montrent ? ».
- **Dans la fiche de la version 3, les réglages propres à la vidéo** : le dessin des curseurs, qui quitte, pour la vidéo seulement, le « caramel au centre » et la perle des maquettes (D-012, D-014).
- **Le §9** : aucun prénom ni visage près d'un curseur.
- **La correction non faite.** Le Vérificateur proposait d'écrire, au point 3 du message, « la phrase du jeu, la promesse, en grand ». Le message emploie partout « la promesse », le même mot que le QCM. Le Vérificateur demandait un seul mot ; c'est ce qui est fait, sans la double appellation.
