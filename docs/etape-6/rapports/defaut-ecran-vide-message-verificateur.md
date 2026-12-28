<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le message sur l'écran vide : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le message A peut partir au réveil une fois les corrections 1 à 4 appliquées, et seulement si les tests avec base finissent sans échec sur l'arbre exact avant 7h00. À l'heure où j'écris, cette condition 3 n'est pas verte.

**NOTE DE CLARTÉ : 8/10.** Le message A est court et se lit seul ; deux pronoms flous et un « suffit » trop sûr le séparent du 9.

## L'état des six conditions

| Condition | État | Remarque |
|---|---|---|
| 1. Constat 1 corrigé, test rouge puis vert | Verte | Confirmée par le rapport de Front-end et par la troisième revue (conforme 1 et 5). |
| 2. Troisième revue sans correction | Verte | « Rien à corriger avant l'envoi », parcours sans refus identique à `main`. Elle est faite par lecture seule, sur `8bfb9f80`. |
| 3. Toutes les suites sur l'arbre exact | **Pas encore verte** | Les tests avec base tournent encore. Le premier passage a précédé le dernier correctif : il ne vaut pas pour l'arbre exact. |
| 4. `mise_a_jour_requise` testé | Verte | Testé 2 sur 2, sur `main` et avec la correction, avec un serveur simulé. |
| 5. Embarqué et servi | Verte | Par lecture de la fabrication ; ni `cap sync` ni fabrication n'ont été lancés. |
| 6. Cohérence, puis le Vérificateur | Verte après les corrections 1 à 4 | Ce rapport. |

Pour la condition 3, je ne l'assouplis pas : D-188 point 3 dit « si une seule manque à 7h00, la voie n'est pas offerte ».
- Il faut 0 échec sur l'arbre exact.
- Le test sauté doit être le même que celui du 27 décembre (l'annonce cite déjà « 1 467 réussis »).
- Si le passage n'est pas fini à 7h00, c'est la version B qui part.

## Les huit contrôles

1. **Exactitude.** Quatre écarts, tous dans les corrections ci-dessous : « suffit », le troisième cas passé sous silence, un renvoi périmé, « Tu pourras ». Le reste correspond aux rapports.
2. **Décisions modifiées.** Aucune n'est modifiée sans être dite. D-188 récrit porte la voie du matin (point 3) ; le message A l'applique. Seul le renvoi du livrable dit encore le contraire (correction 4).
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler, mais je les juge sur la matière du livrable, sans avoir relu le §9 (voir Limites).
5. **Sur-promesses.** « Suffit » (correction 2) et « Tu pourras » (correction 5).
6. **Clarté.** Deux pronoms flous (correction 1). Pour le reste, le message tient la règle des messages au porteur : aucun code, aucun sigle, renvois à la fin, question après « J'ai lu ».
7. **Format.** Les deux QCM sont au format : deux options, la recommandée en premier, une ligne de justification chacune.
8. **Niveau d'exigence.** La recommandation est juste et je la maintiens.
   - Le risque de l'ajout est borné : sans refus, le chemin est celui de `main`.
   - Attendre laisse le défaut dans l'App Store pour une durée inconnue.
   - Le message dit les deux défauts trouvés par les revues et la limite de l'iPhone.
   - Circuit respecté : UX, Cohérence, Vérificateur.

## Corrections

### À faire avant l'envoi de la version A

**1. Deux pronoms flous (version A, et le premier aussi dans la version B).**
- « Nous l'avons reproduit dans un essai » suit le paragraphe des gestes : « l' » se lit comme le geste. Remplacer, dans A et dans B, par : « Nous avons reproduit le défaut dans un essai, avec un joueur inventé : […] ».
- « Avec elle, aller sur Le Cercle […] » suit « la troisième n'a rien trouvé » : « elle » se lit comme la troisième relecture. Voir la correction 2.

**2. « Avec elle, aller sur Le Cercle puis revenir suffit. » : un peu plus que les sources.**
- C'est testé dans le cas de l'essai (`ouverture-refusee-repondre-accessible.md`, et les 77 tests de Deviner sur l'arbre exact).
- Mais la troisième revue garde un écart voulu : « un cercle déjà freiné peut attendre un chargement de plus ». Et si le serveur refuse encore, l'écran reste vide (rapport des gestes, point 3).
- Remplacer par : « Avec la correction, aller sur Le Cercle puis revenir a débloqué le joueur dans notre essai. »
- Même retouche dans la puce de l'annonce : « Avec elle, aller sur Le Cercle puis revenir a débloqué le joueur dans notre essai. »

**3. Le cas que la correction ne couvre pas n'est pas dit (version A).**
- D-188 point 7 : le troisième cas, côté serveur, « bloque Répondre même avec la correction », pas avant février.
- Le porteur lira « la correction de l'écran vide » comme complète. Une phrase suffit, à placer après « L'écran, lui, ne dit toujours rien. » : « Elle ne couvre pas un cas voisin : d'après les règles du jeu, il ne peut pas arriver avant février, et nous le corrigerons avant. »
- Dans la puce de l'annonce, ajouter après « L'écran ne dit toujours rien. » : « Un cas voisin reste à corriger, avant février. »

**4. Renvois du livrable : une phrase périmée, qui contredit D-188 récrit.**
- Le livrable écrit : « La version A modifie D-188 points 3 et 4 (posé ce matin, pas en fin de matinée) ». Dans D-188 récrit, le point 3 est la voie du matin : la version A ne modifie plus rien.
- Remplacer par : « La version A applique D-188 point 3 ; la version B, son point 4. »
- Dernière ligne, remplacer « par le Vérificateur : à venir » par : « par le Vérificateur : OK avec corrections (`rapports/…`, corrections appliquées) ».

### À corriger, sans bloquer

**5. La phrase prête : « Tu pourras de nouveau deviner et répondre. »**
- Le geste de l'iPhone n'est qu'imité, et l'option 1 du QCM B dit déjà « devrait ».
- Remplacer par : « Tu devrais pouvoir de nouveau deviner et répondre. »

**6. « Pour vos proches », après l'option 1 de la version A.**
- Le porteur croira la phrase inutile puisque c'est corrigé. La raison est aujourd'hui en italique, donc ne part pas.
- Ajouter dans ce cas, avant « Si l'un d'eux vous parle […] » : « Même avec la correction, une page du jeu déjà ouverte dans Chrome garde l'ancienne version jusqu'à ce qu'on la recharge. »
- Source : rapport des gestes, point (b).

**7. D-188 : une précision à ajouter, sans contradiction avec le message.**
- Point 3, condition 3, ajouter : « après l'application des correctifs sur la branche de travail, l'arbre `jeu/` est comparé à l'arbre testé (identique) avant de pousser ».
- Raison : les correctifs sont notés « non appliqués », et les suites ont tourné sur un arbre construit à part.
- Je n'ai pas trouvé d'autre écart entre D-188 et le message : six conditions, 7h00, les deux options, la phrase prête dans les deux cas, la puce sans nouvel envoi, « ce soir » sous deux conditions, tout concorde.

## Ce qui est correct, à ne pas retoucher

- La description de l'écran vide, et les deux gestes qui n'y changent rien.
- Le paragraphe « Nous avons essayé de recharger la page […] pas sur un vrai iPhone » : il dit exactement ce que le rapport prouve.
- « Relue trois fois […] les deux premières ont chacune trouvé un défaut […] la troisième n'a rien trouvé » : exact, y compris pour la première revue (son constat 5, la boucle à deux cercles).
- « D'après nos relectures, le jeu ne change pas tant qu'il marche normalement » : la troisième revue le confirme sur l'état final.
- « Une limite : personne ne l'aura vue sur un iPhone ».
- « C'est votre réponse qui décide de l'ajout. « Je suis prêt. » vient après, comme prévu » : fidèle à l'annonce et à D-102 point 2.
- Les deux QCM, leurs en-têtes et leurs options.
- La version B entière, hors la retouche de la correction 1.

## Décisions antérieures touchées

Aucune par mes corrections. D-188 point 3 (condition 3) reçoit une précision (correction 7).

## Limites

- **Lecture partielle des sources.** Je n'ai lu ni `docs/projet.md`, ni `docs/vision.md`, ni `docs/decisions.md` en entier dans le temps donné. Lus : D-188, D-082, D-102, l'annonce du lundi, la troisième revue, le rapport des gestes, la relecture de Cohérence, mon second verdict, et des extraits des autres rapports `ouverture-refusee-*`. Le §9 n'est pas relu ligne à ligne.
- **Je n'ai lu aucun code et rien lancé.** L'état des conditions 1, 3, 4 et 5 vient du constat de l'orchestrateur et des rapports. Je n'ai pas vu les sorties des suites sur l'arbre exact.
- **La troisième revue a lu `8bfb9f80`, bâti sur `main`.** Elle n'a pas lu l'arbre qui part (`bc20f568` plus les cinq correctifs) et n'a pas lancé le diff. Que les correctifs donnent le même `deviner.js` sur les deux bases repose sur le constat de l'orchestrateur et sur les 77 tests verts.
- **Je ne peux pas vérifier que la troisième revue a tourné sur le modèle de relecture.** À confirmer par l'orchestrateur.
- **« Pas avant février »** pour le cas voisin est une déduction des règles par Back-end, non essayée.
- **Rien n'a été vu dans WebKit ni sur un iPhone**, et le serveur était simulé dans tous les essais du navigateur. Le message le dit pour l'iPhone ; « testée sur ordinateur » couvre le reste, de justesse.
- **À tester avec de vraies personnes** : le geste « quitter pour de bon » sur un vrai iPhone, et la phrase prête lue par un proche.
- **Second regard, pas regard indépendant** : je partage les sources des revues, et c'est mon propre second verdict qui a ouvert cette voie.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers relus :
- docs/etape-6/message-defaut-ecran-vide.md
- docs/decisions.md (D-188, ligne 4527 ; D-082 ; D-102)
- docs/etape-6/sortie/annonce-lundi-28.md
- docs/etape-6/rapports/defaut-ecran-vide-message-coherence.md
- docs/etape-6/rapports/ouverture-refusee-revue-de-code-3.md
- docs/etape-6/rapports/ouverture-refusee-geste-et-seconde-correction.md
- docs/etape-6/rapports/plan-de-lundi-defaut-repondre-verificateur-2.md
