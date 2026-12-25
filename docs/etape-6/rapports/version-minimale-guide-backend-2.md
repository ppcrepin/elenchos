# Le guide du lundi matin, corrigé après Cohérence : le rapport de Back-end

*Recopié par l'orchestrateur, d'après le second rapport de Back-end du 26 décembre 2026. L'orchestrateur a ajouté ensuite la sortie de la boucle du geste 6 proposée dans les limites : « Version minimale nommée : oui », puis le retour en arrière.*

*Back-end, 26 décembre 2026. Brief : le second message de l'orchestrateur, d'après `docs/etape-6/rapports/version-minimale-guide-coherence.md`. Rien n'est commité. Rien n'a été ouvert sous `a-ne-pas-ouvrir`, ni lu ou cherché sous `jeu/textes/` ou `docs/essai/`. Aucune requête sur une vraie base. Aucun fichier de code n'a été touché.*

## En bref

- Les écarts 2, 3, 4, 7, 8 et 9 sont appliqués dans le guide, comme Cohérence les propose. Il y a deux écarts de forme, expliqués aux points 3 et 4 ci-dessous.
- Écart 5 : l'option (a) est tenue. L'encadré d'en-tête le dit désormais dès la première lecture.
- Écart 6 :
  - `jeu/CONTRAT.md` 1.7 reçoit le second motif et la précision sur « sans rien perdre » ;
  - « L'heure » reçoit la ligne sur Chrome.
- Alignements faits :
  - `note-mise-en-ligne.md`, l. 77 ;
  - `pas-a-pas-app-store.md`, l. 90 ;
  - `pas-a-pas-app-store.md`, l. 5 : la durée des réglages passe de 40 à 45 minutes, et « chacun avec son guide » est corrigé.
- Une affirmation périmée des renvois du guide est aussi corrigée (point 7).
- `chemin-app-store.md` n'est pas touché.

## Chaque écart, et ce qui a été fait

**1. Les mots nouveaux au journal.** C'est à l'orchestrateur. La liste exacte des phrases est plus bas.

**2. La branche non bornée du geste 6 bis.** Fait.
- La phrase devient : « La page montre autre chose : écrivez-nous seulement « La page ne montre pas la ligne attendue. » Sans capture. »
- La phrase finale de la partie 3 nomme aussi cette page parmi les captures interdites : « … de l'onglet **Environment** ▲, de l'onglet **Logs** ▲ ou de la page du contrôle (partie 2, geste 6 bis) … ».
- Les renvois (« ce que le porteur écrit ») citent la nouvelle phrase.

**3. Refaire les gestes faisait sauter les contrôles.** Fait.
- Au geste 4 bis, la phrase devient : « Si elle vaut déjà `25`, n'y touchez pas : passez au geste 5. »
- Le tiret du geste 6 et le titre du geste 6 bis disent : « Si vous avez posé ou trouvé `25` au geste 4 bis ».
- Ce que ça donne quand le porteur corrige `ALERTE_PORTEUR` et refait les gestes 4 à 6 :
  - au geste 4 bis, il trouve `25` et passe au geste 5 ;
  - au geste 6, il fait le contrôle de `FABRICATION_MINIMALE` ;
  - au geste 6 bis, il fait les deux contrôles, et écrit « Version minimale lue : 25 ».
- Écart de forme. Cohérence proposait « dès que la valeur est `25` ». J'ai préféré une condition qui renvoie à ce que le porteur vient de faire. Au geste 6, il ne voit plus la valeur : il est dans l'onglet **Logs**. Le sens ne change pas.

**4. « Le lundi 28 seulement ».** Fait.
- La formule « le lundi 28, ou le premier matin où la version 25 est sur votre iPhone » est posée à trois des quatre endroits nommés :
  - le titre du geste 4 bis, où « seulement » devient « Les autres matins, sautez ce geste. » ;
  - la phrase du message, après le geste 7 ;
  - le titre de la partie « La version minimale ».
- Le quatrième endroit est le tiret du geste 6. Écart de forme : la date n'y est plus du tout. Le tiret dit « Si vous avez posé ou trouvé `25` au geste 4 bis », et le geste 4 bis porte lui-même la date. Mettre la formule et la condition dans la même phrase la rendait illisible.
- Le même principe est appliqué à deux endroits que Cohérence n'avait pas nommés :
  - dans l'encadré d'en-tête, la condition et le cas de la 25 pas installée ;
  - dans « Ce que c'est », où « Le lundi 28, `25` » devient « Une fois le réglage posé, `25` ».
- Les clés Apple, selon l'arbitrage. Les deux tirets se sautent s'ils ont déjà été écrits, et c'est dit à trois endroits :
  - un nouveau tiret au geste 6, juste avant ces deux tirets, pour le matin où le porteur pose la version minimale seule ;
  - le paragraphe de ce matin-là ;
  - un tiret sous la phrase du message.

**5. Un ou deux redémarrages.** Option (a), tenue.
- L'encadré d'en-tête dit maintenant : « Il a une condition : la version 25 de l'application installée sur votre iPhone. Si elle ne l'est pas encore ce matin-là, posez l'alerte seule, et la version minimale le premier matin où la 25 est installée. »
- Le paragraphe s'appelle « Si la version 25 n'est pas sur votre iPhone le lundi 28 ». Il commence par les mots auxquels renvoient le geste 4 bis et le geste 6.
  - Il dit : « avec son propre redémarrage ».
  - Il dit : « faites seulement les gestes 1, 4 bis, 5, 6 et 6 bis ».
  - Il donne le message de ce matin-là : « Version minimale nommée : non. Version minimale lue : 25. iPhone : normal. »
- « L'heure » dit : « avec le redémarrage de l'alerte, ou avec le sien si la 25 arrive plus tard ».
- Les renvois disent que l'option (a) est retenue par l'orchestrateur, par délégation. Les alignements du chemin restent à faire par l'orchestrateur : 0.7, partie 1, et partie 6, geste 7, avec l'exception dans « reculent avec lui ».

**6. Le contrat technique, et Chrome.** Fait.
- `jeu/CONTRAT.md` 1.7. C'est un document : aucun fichier de code n'est touché. Le texte est maintenant :
  > l'application montre l'écran « Mise à jour requise » (…), sans rien perdre de ce qui a été envoyé. Un choix pas encore validé reste dans sa mémoire tant que l'écran est montré ; la mise à jour de l'application, ou le rechargement de la page dans Chrome, l'oublie (P-11). Un choix validé puis refusé par `mise_a_jour_requise` est oublié aussitôt (`public/ecrans/repondre.js`, l. 327-328).
  >
  > Le numéro minimal ne monte que pour l'un de ces deux motifs :
  > - le contrat change d'une façon que l'ancienne fabrication ne comprend pas ;
  > - un texte embarqué dans une fabrication plus ancienne est devenu faux, en particulier sur les données (qui voit quoi). Le serveur ne peut pas corriger ce texte : seule la mise à jour le fait. Premier cas : la fabrication 24 (…) ; le numéro passe à 25 une fois la 25 installée sur l'iPhone du porteur (Juridique, `iphone-actuel-portrait-vu-juridique.md`, partie 3, condition 3 ; D-144 f ; gestes : le guide de l'alerte).
  >
  > Il se monte comme une mise en ligne : (inchangé).
  - La dernière phrase de « Un choix validé puis refusé… » est vérifiée aujourd'hui dans le code : `oublierLeChoix()` est appelé l. 328, sous la liste qui contient `mise_a_jour_requise`, l. 327.
- Dans le guide, « L'heure » reçoit la ligne : « Et quand personne ne joue dans Chrome, à votre connaissance. Si vous savez que votre père est en train de jouer, attendez qu'il ait fini avant le redémarrage : sinon, un choix qu'il n'a pas encore envoyé serait à refaire. »
- Les renvois citent D-124 point 2 et D-141 point 2. Ils précisent que ces règles ont été écrites pour des versions, et que l'orchestrateur les étend à ce réglage, par délégation, parce qu'il se voit dans Chrome. **L'entrée au journal devra le dire** : Cohérence notait que cette extension n'était pas décidée.

**7. La ligne de date de l'en-tête.** Fait. La phrase d'en-tête est gardée telle quelle.
- La ligne demandée est écrite deux fois : dans le renvoi du code de la version minimale, et dans celui du code de l'alerte. L'en-tête couvre en effet les deux.
- Dans le renvoi de l'alerte, une affirmation était devenue fausse : « sur la branche de travail, dont `jeu/` est identique ». Entre `5144f10` et la tête actuelle, `jeu/` diffère de 115 fichiers. Elle est remplacée par : « Les fichiers cités ici sont identiques dans `079f955` (…) et sur la branche de travail : vérifié par `git diff` le 26 décembre, d'où la ligne de date de l'en-tête ; à revérifier par `git diff` sur la version réellement mise en ligne. »
- Refait aujourd'hui, à la tête `5b812a8`, puis à nouveau à `8ce5157` :
  - `git diff 5144f10 079f955` sur tous les fichiers de code cités par le guide : vide ;
  - `git diff 079f955 HEAD` sur `jeu/src`, `jeu/public`, `jeu/web`, `jeu/outils` et `jeu/ios`, ainsi que sur les deux fichiers de test cités et sur `app-testflight.yml` : vide ;
  - `jeu/CONTRAT.md` ne change entre `5144f10` et `079f955` qu'en 2.16 (le relecteur), que le guide ne cite pas.

**8. Le coût.** Fait : « Les deux réglages, et la page du contrôle (partie 2, geste 6 bis) : 0 €. » J'ai ajouté le renvoi entre parenthèses : à cet endroit, le lecteur ne connaît pas encore la page.

**9. La ligne d'historique.** Faite.
- Elle cite `rapports/version-minimale-guide-backend.md` et le rapport de Cohérence.
- Elle résume les corrections, et garde « À relire par le Vérificateur. »
- Le rapport que voici n'y est pas nommé, faute de connaître le nom sous lequel il sera rangé. Si l'orchestrateur le range, il peut l'ajouter.

## Les alignements

- **`docs/etape-6/sortie/note-mise-en-ligne.md`, l. 77.** Elle dit maintenant : « Elle passe à 25 par un réglage, avec le guide de l'alerte du nettoyage : le lundi matin si la 25 est installée sur votre iPhone, sinon le premier matin où elle l'est. »
  - Les deux remplacements de Cohérence sont faits. La phrase est reformulée, parce que les deux remplacements mis bout à bout répétaient « la 25 installée ».
- **`docs/etape-6/pas-a-pas-app-store.md`, l. 90.** « Chacun a son guide. » devient : « L'alerte et la version minimale se posent avec le même guide, celui de l'alerte du nettoyage ; le lien de coupure a le sien. »
- **Les durées du lundi.**
  - La l. 5 disait « plus environ 40 minutes pour les réglages cités en 1.9, chacun avec son guide ». Elle dit maintenant « plus environ 45 minutes (…), avec leurs guides ». Le calcul : 30 minutes pour l'alerte et la version minimale (mon estimation, deux contrôles en plus), 10 pour le lien de coupure, et 5 pour l'essai de l'alerte. C'est la même addition que l'ancien 40 = 25 + 10 + 5 du chemin.
  - Le tableau (l. 13 à 22) ne compte pas ces réglages. Sa ligne « Le jour de l'envoi, le matin », 25 minutes pour les parties 1 et 2, reste juste. Je n'y ai pas touché.
- Dans le pas-à-pas, les modifications des autres agents étaient déjà dans le fichier : 1.2, la fin de 1.9, 4.5 c et leur ligne d'historique. Elles sont intactes, et toujours pas commitées à `8ce5157` : le diff de ce fichier mêle donc leurs lignes et mes deux lignes. Mes deux remplacements portent sur des phrases exactes, chacune trouvée une seule fois.
- **`chemin-app-store.md`** n'est pas touché. Il reste à l'orchestrateur toute la liste de Cohérence pour ce fichier, et « 25 min » à passer à « 30 min » (partie 1, lundi, et partie 6, geste 7).

## Les fichiers modifiés

- `docs/etape-6/sortie/alerte-du-nettoyage.md` : 19 lignes changées et 6 ajoutées, rien de renuméroté.
- `jeu/CONTRAT.md`, 1.7 seulement : 6 lignes ajoutées, 2 changées.
- `docs/etape-6/sortie/note-mise-en-ligne.md`, l. 77.
- `docs/etape-6/pas-a-pas-app-store.md`, l. 5 et l. 90.

## Les phrases que le porteur écrit le lundi (pour l'entrée de l'écart 1)

**Nouvelles, à ajouter à la liste bornée.** Toutes viennent de la partie 2 du guide de l'alerte, ou de sa partie « La version minimale ».

1. « TestFlight : », suivi du numéro (N de `1.0 (N)`) et du mot du bouton. C'est au geste 4 bis, quand la 25 n'est pas installée.
2. « Version minimale nommée : non ». C'est au geste 6. Cette phrase n'a pas de forme « oui » : voir la limite 4.
3. « Version minimale à 0 après le redémarrage. » C'est au geste 6 bis : la page lit `0` alors qu'**Environment** dit `25`.
4. « La page ne montre pas la ligne attendue. » C'est au geste 6 bis : c'est la nouvelle phrase bornée de l'écart 2.
5. « iPhone bloqué ». C'est au geste 6 bis, après le retour en arrière.
6. « Version minimale lue : 25. iPhone : normal. » C'est au geste 6 bis.
7. « Version minimale remise à 0. » C'est dans « Revenir en arrière ».

Le message d'un matin, en une ligne, assemble ces phrases. Par exemple : « Clés Apple nommées : non. Version minimale nommée : non. Version minimale lue : 25. iPhone : normal. »

**Déjà bornées par des entrées antérieures, et toujours écrites le lundi :**
- le matin :
  - « Le fichier ne s'ouvre pas. » (partie 1) ;
  - « Pas de pret après le redémarrage. » (geste 6) ;
  - « Clés Apple nommées : oui » ou « Clés Apple nommées : non » (geste 6 ; D-143, J4) ;
- le soir, pour l'essai de l'alerte (partie 3) :
  - « Essai reçu. » ;
  - « Scalingo pas reconnu. » ;
  - « Aucun appareil. » ;
  - « Essai manqué. » ;
  - « Essai envoyé, rien reçu. » ;
  - une phrase de l'outil recopiée à la main, ou bien « une autre phrase » ;
- en dehors de cette liste, sans changement : quelques mots sur un écran qui ne ressemble pas au guide (le signe ▲), sans capture et sans la valeur ; le mot d'erreur, un jour de vrai message.

**Ce que l'entrée peut dire de « 25 »** : c'est un réglage que l'équipe a elle-même prescrit, et que le serveur donne à tout navigateur. Ce n'est pas un nombre de la base (Cohérence, partie « Le contrôle sur le PC »).

## Mes limites

1. **Rien n'a été joué.** Restent marqués ▲ :
   - les mots de TestFlight ;
   - le crayon de Scalingo ;
   - la page rangée en tableau par certains navigateurs.
2. **Des écritures en même temps.** D'autres agents modifient le pas-à-pas en ce moment. Mes remplacements sont exacts et faits d'un seul coup, mais l'orchestrateur devrait relire le diff final de ce fichier avant de commiter.
3. **La formule de la date est longue.** « Le lundi 28, ou le premier matin où la version 25 est sur votre iPhone » revient dans deux titres et une phrase en gras. La clarté est à juger par le Vérificateur.
4. **Une boucle sans sortie au geste 6.** Si une ligne nomme encore `FABRICATION_MINIMALE` après la correction, le guide fait refaire les gestes 5 et 6, sans dire quand s'arrêter.
   - Le risque est faible : le serveur ôte les espaces autour de la valeur (`jeu/src/serveur/config.ts`, l. 186). Seule une forme fausse, comme « 1.0 (25) », est refusée.
   - Le cas existait déjà pour `ALERTE_PORTEUR`.
   - Une sortie possible, non écrite parce qu'elle ajouterait une phrase : après deux essais, écrire « Version minimale nommée : oui », puis revenir en arrière.
5. **Les 45 minutes sont une estimation.** Si la 25 arrive après le lundi, le matin de la version minimale seule prend environ 15 minutes de plus, qui ne sont pas comptées à la l. 5 du pas-à-pas.
6. **Lectures.** J'ai relu le rapport de Cohérence, le guide en entier, `jeu/CONTRAT.md` 1.7, D-144 f et les passages de D-124 et D-141 sur Chrome. Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md`, faute de temps.
7. **La ligne sur Chrome dit « votre père »**, comme le reste du guide. Si l'orchestrateur veut un guide qui ne nomme personne, il faut changer les deux endroits ensemble.
