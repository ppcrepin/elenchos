# Le premier jour dans l'application : ce qui change

*23 décembre 2026. Retours du porteur après sa première partie sur iPhone :*
1. *« Aujourd'hui, le cercle et moi […] c'est très bas […] J'aimerais bien que ça soit à cette hauteur-là tout le temps » ;*
2. *« quand je clique sur moi, je pensais avoir mes propres tensions et finalement j'ai que les réglages » ;*
3. *« j'étais étonné de tomber sur aujourd'hui […] on sait pas trop quoi faire après » ;*
4. *« Il y a petit 1 deviné, petit 2 répondre […] c'est pas beau là, ça fait du texte. Il n'y a pas moyen de le faire de manière plus visuelle. Et en fait, d'incentiver visuellement à répondre si c'est pas fait » ;*
5. *« j'ai invité un proche et quand il clique sur le lien, il dit d'abord installer elenchos en le cherchant sur l'App Store. Or, il trouve rien sur l'App Store. »*

*Sources : Front-end (`rapports/barre-onglets-frontend.md`, revue `rapports/barre-onglets-revue.md`) ; Game design (`rapports/premier-jour-game-design.md`) ; UX (`rapports/premier-jour-ux.md`) ; Direction artistique (`rapports/premier-jour-direction-artistique.md`) ; Juridique (rapport sur les textes de droits, à venir) ; les deux maquettes qui marchent (rapports à venir) et leurs captures (`captures/premier-jour/`).*

## Synthèse des avis

### Les points d'accord
- **Aucune pastille sur l'icône de l'iPhone** : Game design, UX et la Direction artistique l'écartent tous les trois (D-010 point 3, D-029).
- **La barre « Ton portrait se dessine » dans Moi, sans chiffre** : Game design (« des crans, sans « 4/60 » écrit ») et UX le disent ; la Direction artistique la dessine sans chiffre ni borne (D-038).
- **« Voir mon portrait › » revient sous la phrase du jour**, maintenant que Moi a quelque chose à montrer : Game design et UX (maquette 2.5). La Direction artistique n'en parle pas.

### Les désaccords, et ce que l'orchestrateur en retient
1. **Le repère quand il n'y a rien à deviner.**
   - Game design : le cacher, la question du jour en tête.
   - UX et Direction artistique : une frise de trois ronds, Deviner, Répondre, 18h, où « rien à deviner » est un rond en tirets, jamais barré ; le rond de 18h montre où mène la journée.
   - Retenu pour la maquette : la frise. Elle répond aux deux moitiés du retour 4 (« ça fait du texte », « incentiver visuellement »), là où la cacher ne répond qu'à la première. **Question au porteur** : elle modifie le repère qu'il avait validé (D-038).
2. **Les mots sous les ronds.**
   - Direction artistique : le verbe, puis une ligne d'objet (« les réponses d'hier », « le texte du jour », « la révélation »).
   - UX : un seul mot sous chaque rond.
   - Retenu : un seul mot (« ça fait du texte »). La variante avec objets est capturée. Détail, sans question au porteur.
3. **Les chiffres dans les ronds.**
   - Direction artistique : 1 et 2 en italique, comme l'initiale d'un visage.
   - UX : sans chiffres, pour ne pas ressembler aux étapes d'un paiement en ligne.
   - Retenu : les chiffres (la Direction artistique décide du dessin ; son double trait et ses pointillés répondent à la réserve d'UX). Détail, sans question au porteur.
4. **Ce que Moi montre avant que le portrait soit formé.**
   - Game design et Direction artistique : tous les curseurs, larges et flous, dans l'ordre de la règle 19, qui met en tête ceux que le joueur a touchés (l'état validé de la maquette 5.11).
   - UX : seulement les curseurs des tensions où le joueur a déjà répondu. Le premier jour, ce sont les trois du bilan ; chaque tension nouvelle en ajoute un. Huit curseurs presque pareils ont l'air en panne, et l'un d'eux n'a aucun texte dans le lot de lancement (D-081 point 5).
   - **Question au porteur** : la maquette sait faire les deux.
5. **La seconde phrase sous la barre** (« Il faut environ trois mois pour les premiers curseurs nets. »).
   - Game design et Direction artistique : la garder (elle est validée), et tester si elle décourage.
   - UX : la retirer le premier jour.
   - Retenu : la garder, faute d'essai. Détail, sans question au porteur.
6. **Le point sur l'onglet Aujourd'hui** tant qu'une étape attend.
   - UX et Direction artistique : le proposer, dans l'application seulement.
   - Game design n'en parle pas ; il écarte la pastille rouge sur l'icône de l'iPhone.
   - **Question au porteur.**

### Proposé par un seul, pas dans cette version
- **La dernière phrase du jour en tête de Moi** (Game design). Elle doublerait « Ta phrase du jour » de l'écran d'attente, qui mène désormais à Moi.
- **« Demain à 18h : le vote de ce texte. »** sur l'écran d'attente (Game design, 1.B), et **une ligne sur l'écran Inviter** qui dit ce que rapporte l'invitation (Game design, 1.A). Bonnes idées, à écrire par UX après les premiers jours des proches : la ligne « Invite un proche : il essaiera de deviner tes 3 premières réponses. » (UX) couvre déjà une partie de 1.A.
- **« Le texte du jour t'attend › » dans Moi** (UX) : le point sur l'onglet fait ce travail.

## Le message au porteur

*À écrire quand les captures sont prêtes et vues.*

## Les questions (après « j'ai lu »)

*À écrire avec le message.*

## Après les réponses

1. Fusionner les deux maquettes dans la branche de travail, régler les constantes selon les réponses, relire le code (modèle de relecture, D-071).
2. Mettre en ligne le serveur d'abord (la route de Moi, la page d'invitation) : « allez-y » écrit du jour (D-075 point 2).
3. Fabriquer la nouvelle version de l'application (certificat du jour), puis l'envoyer dans TestFlight : un autre « allez-y ».
4. La relecture d'Apple pour les testeurs externes ne l'attend pas : elle part avec la version déjà dans TestFlight (`sortie/etape3-relecture-apple.md`, partie 5 ; désaccord avec UX, limite 3, qui voulait faire relire la prochaine). Apple écrit que les versions suivantes d'une même version « might not » demander de relecture complète.
