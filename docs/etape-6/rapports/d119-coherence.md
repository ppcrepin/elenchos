<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Cohérence : l'entrée D-119

Brouillon relu : `(scratchpad de la session) d119-brouillon.md`. Aucun fichier modifié.

## Verdict

**Compatible avec réserves.** Deux points bloquent l'inscription telle quelle : l'exception « sauf fuite de données » (2 a) et la lecture « c'est la panne qui efface » (restauration). Le reste se corrige par des mots : des « précise » qui sont des « modifie », quatre statuts, quelques renvois manquants.

Lignes rouges du §9 : aucune n'est touchée.

## Bloquant

**B1. Point 2 a et « Lecture de l'équipe » : « sauf fuite de données » modifie une décision ratifiée par le porteur.**
- D'où vient l'exception : de l'auteur du quatrième tour de l'intégration 1 (`integration1-tour4-construit.md`, constat 3, « décidé par délégation », `94a3e16`). Aucune entrée du journal ne la porte.
  - La revue du troisième tour proposait seulement « évitez d'en faire un ».
  - Le journal ne connaît qu'une règle sur le retour en arrière : D-117 point 5, « jamais de retour arrière entre 17h30 et 18h30 sans redémarrer le nouveau ». Elle n'a aucune exception.
- Les « sauf fuite » du journal (D-100 point 3, D-102 point 2) renvoient à D-078 point 1. Ce point couvre « couper le jeu, changer un réglage ou une clé, redémarrer », et dit : « Les mises en ligne de code ne sont pas concernées ».
- Le brouillon définit lui-même le retour en arrière comme « remettre en ligne la version d'avant ». C'est donc une mise en ligne de code.
- Conséquences :
  - « Pour la fuite, suit D-078 point 1 » est faux. L'exception étend D-078 point 1 (ratifié par D-101) à ce qu'il excluait.
  - Elle ouvre aussi une exception au « jamais entre 17h30 et 18h30 » de D-102 point 2. Cette borne limite le mandat lui-même : l'équipe ne peut pas l'élargir par délégation.
- Correction, en 2 a :
  - remplacer « Pour la fuite, suit D-078 point 1… » et le paragraphe « Un écart à vérifier par Cohérence » par : « **Durcit D-117 point 5** : jamais, même en redémarrant. **L'exception de la fuite étendrait D-078 point 1 (ratifié par D-101) à un retour en arrière, que ce point exclut, et ferait exception à D-102 point 2 : elle n'est pas décidée ici, elle va au porteur.** D'ici sa réponse, une fuite se traite par la coupure, à toute heure (D-078 points 1 et 3). » ;
  - ajouter l'exception à « Ne décide pas » ;
  - dans la note, retirer « , sauf fuite de données » du titre et de la troisième puce, ou les marquer « en attente de votre réponse ».
- À savoir pour la question au porteur : le point 2 b dit qu'un retour en arrière rouvre un jeu coupé. En cas de fuite, c'est un risque de plus.
- Je n'ai pas pu lire la note au commit `94a3e16` : elle n'est pas dans cette copie.

**B2. « Lecture de l'équipe », tiret « La restauration » : « c'est la panne qui efface, pas un choix ».**
- Le brouillon dit ailleurs que le pas 1 lit la base « perdue », et qu'au-delà de deux heures elle « ne se relit plus » (1 f). Elle peut donc exister encore.
- Restaurer une copie par-dessus est alors un choix. Il efface pour de bon ce que les joueurs ont fait depuis la copie.
- Tout se passe sur le compte du porteur. D-048 ajoute que les agents n'accèdent jamais à la base réelle.
- D-102 point 3 s'applique donc deux fois, « sans exception ». Laisser « qui mène une restauration » ouvert n'y suffit pas.
- Correction : remplacer la phrase par « Une panne perd ce qui s'est passé depuis la copie. **Lancer une restauration sur la vraie base reste une décision du porteur, sans exception (D-102 point 3 : son compte, et ce qui efface pour de bon ; D-048).** Le point 1 n'écrit que le mode d'emploi, et le rend plus prudent. »
- Dans « Ne décide pas », écrire : « qui tient le clavier pendant une restauration (la décision de la lancer est au porteur) ».

## À corriger

1. **3 a et 3 g : « Précise D-117 point 3 b et D-118 point 7 a ».** C'est une modification.
   - D-118 point 7 a dit « Aucune phrase après « Ce lien ne marche plus » » et « une même fin se dit une fois ». D-117 point 3 dit « une fois […] Puis elle part ».
   - Le brouillon fait revenir la phrase « à chaque toucher » du lien retouché (3 a), puis aussi après « Ce lien ne marche plus » (3 g).
   - Écrire : « **Modifie D-117 point 3 b et D-118 point 7 a, par une exception** : la phrase revient en réponse au lien retouché, et à ce seul geste. »

2. **3 g, « Élargit D-118 point 9 c » (doute 20).** Le verbe existe au journal (D-104, D-106, D-114, D-117 point 3). Mais 9 c dit « seulement sur Répondre et l'attente ».
   - Écrire : « **Modifie D-118 point 9 c pour son « seulement », et D-117 point 3 a que 9 c modifie** : la phrase va aussi sur le 5.1 du parcours, pour un compte sans cercle. »
   - C'est permis par D-102 point 1 : les deux entrées sont par délégation.
   - Sortir cette ligne de « d'après UX » : l'entrée la prend à son compte. La reporter dans « Lecture de l'équipe ».

3. **3 b : « Précise D-118 point 6 d ».** 6 d dit « La rangée fait 60 px au plus » ; UX écrit que la phrase « devient » 75 px. Écrire : « **Modifie la lettre de D-118 point 6 d** (60 px devient 75 px, filet compris) ; le fond tient : 60 px de texte. »

4. **5 a : « Précise D-118 points 10 d et 10 f ».** Deux lettres de 10 d changent.
   - Sa liste (réseau, « Pas encore envoyé… », serveur muet, « Trop de demandes ») gagne « Ça n'a pas marché ».
   - « Fond de carte et filet » devient deux ombres sans côtés.
   - Écrire : « **Modifie la lettre de D-118 point 10 d** (une cinquième phrase ; deux ombres au lieu du filet) et précise 10 f. »

5. **5 b : une décision touchée n'est pas dite, et une source est mal attribuée.**
   - « Pas de relance… » s'efface le temps de l'affichage. Cette phrase est fixée par D-116 point 2 g et gardée par D-118 point 8. Ajouter : « **Touche D-116 point 2 g et D-118 point 8**, pour cet affichage seulement. »
   - « Trois choix qu'aucune source ne fait » est inexact pour celui-ci. La Direction artistique nomme cette place : « la plus petite retouche est de donner à la phrase la ligne de « Pas de relance… » », avec le précédent de D-118 point 6 d. Elle renvoie le choix à UX.
   - Écrire : « suit la retouche nommée par la Direction artistique ; UX, à qui elle renvoie, n'a pas été consulté : à lui montrer avant la construction ».

6. **5 d : « la lettre de D-118 point 1 redevient vraie » (doute 27).** Ce n'est vrai qu'à moitié.
   - La carte d'accord garde aussi 0,6 s (D-118 point 9 a).
   - « Passer » retrouve une garde, de 0,3 s, après toute feuille. D-118 point 1 disait « Celle de « Passer » part ».
   - Écrire : « La garde de 0,6 s ne vaut de nouveau que pour « Valider » et la carte d'accord (D-118 points 1 et 9 a). **Touche D-118 point 1** : après la fermeture d'une feuille, « Passer » est gardé 0,3 s, comme tout l'écran. »

7. **Statuts inexacts.**
   - **2 c** est rangé sous « Construits et relus », alors que le point dit « la revue ne nomme pas cette puce ». Le précédent de D-118 (son point 5) range ce cas sous « construit, sa revue ne le nomme pas ». Le déplacer.
   - **2 f** est rangé « construit et relu », mais ses quatre corrections du sixième tour sont non relues. Écrire « 2 f, sauf ses quatre corrections » et les ajouter à la ligne « non relus ».
   - **2 b** : la phrase est relue (`f3543c1`) ; seul « s'il va au bout » ne l'est pas. La liste d'en-tête le range en entier « non relu ».
   - **5 i** : le titre dit « est refaite », le statut dit « en construction », sans rapport. Écrire « La planche pour le porteur se refait ».
   - **1 a** : le conseil de refaire le compte des connexions « deux ou trois fois » n'a aucun statut. Dire s'il est écrit au LISEZMOI ou en construction.
   - **Huitième tour du lot 7 serveur et cinquième tour du lot A** : aucun rapport n'existe. Ajouter « demandé par l'orchestrateur », comme D-118 l'a fait.

8. **1 f : « On mesure une restauration chez l'hébergeur ».** C'est un geste sur le compte du porteur, et peut-être une dépense (une base de plus chez Scalingo : hypothèse, à vérifier).
   - « Rien ne coûte » ne tient pas tant que ce n'est pas vérifié.
   - Ajouter en 1 f : « Ce geste est au porteur, prix dit d'abord s'il y en a un (D-102 point 3, D-063). »
   - Nuancer « Rien ne coûte » : « Rien ne coûte, sauf peut-être la mesure du point 1 f, qui lui revient. »

9. **D-014, D-022 et D-011 (doute 21).**
   - Pour 3 g, « Touche D-014 (5.1) » est juste. D-022 n'est pas modifié : il dit que « les petites règles d'écran […] ne sont pas un redessin », et la phrase prend la place d'une phrase déjà hors maquette (`apresQuitter`). D-117 point 4 a a ajouté une ligne sur 5.1 de la même façon. L'écrire comme lecture de l'équipe.
   - D-011 n'est tenu, dans le brouillon, que pour les points 3 c et 5. Ajouter 3 g : capture de 5.1 avec la phrase, et retour offert.
   - « Dans le cadre ouvert par D-118 point 10 h » : 10 h nomme six propositions, pas un cadre général. Écrire « élargissent de nouveau l'exception à D-022, après D-118 point 10 h ».
   - 3 c (`svh`) n'est pas un détail de dessin de D-014 au même titre : le citer à part, D-118 point 6 f « touche D-014 (écrans seuls) ».

10. **1 c : le désaccord est bien attribué, à trois mots près.**
    - Les positions sont fidèles. Juridique : « Restaurer et montrer (Recommandé) », cinq conditions, « Ne pas restaurer. C'est légal, mais chacun reçoit le message deux fois », non bloquant. La revue : « Je ne le recommande pas », avec ses raisons.
    - « La fenêtre du point b suffit contre le message en double » est une déduction de l'orchestrateur, d'après une phrase de la revue. La marquer : « Lecture de l'orchestrateur, d'après la revue, lue dans le code, non rejouée. »
    - Ajouter : « Juridique n'a pas été reconsulté après la revue. Sa crainte, le message en double, est levée par la fenêtre, pas par lui. »

11. **2 f (doute 13).** Le sixième tour touche `jeu/public/` : « il faut une nouvelle version pour l'iPhone » (`integration1-tour6-construit.md`, l. 9). Ajouter une ligne à l'« État » : cette fabrication suit D-102 point 2, après relecture.

## Remarque

- **Vocabulaire, « la bande ».** D-118 dit « le bandeau » (10 f) et « le message du réseau, sur place » (10 d). « Bande » désigne au journal le dessin des curseurs (D-106). La revue et la Direction artistique disent « la bande des états du système ». Poser l'équivalence une fois, en 5 a.
- **Vocabulaire, termes neufs sans définition** : « lien suivi », « lien conclu », « une fin dite par un écran », « le relevé des cercles », « le verrou du soir » (utilisé en 1 b avant 1 c). Les définir à la première occurrence. Pour le verrou : ce sont les « Envois du message » de la carte des données.
- **« Interrupteur »** désigne deux choses : le réglage des cercles vides (D-117 point 8 dit « un réglage ») et l'interrupteur du message de 18h (D-118). En 1 g, « Interrupteur allumé » est sans complément : écrire « l'interrupteur des cercles vides ».
- **Titre** : « la lecture à voix haute » n'est pas un mot du journal, qui dit « VoiceOver » ou « la lecture d'écran ».
- **5 c** : « Précise la lettre » est flou. Écrire « Modifie la lettre de D-118 point 10 e, pas son fond ».
- **1 a** : des cercles effacés par « Tout effacer » depuis la copie « reviennent, vides ». Ce retour va contre un geste du joueur. À signaler à Juridique avec la question déjà ouverte de l'article 17.
- **1 h** : le titre affirme une règle. La source est un « À mon sens » de Juridique, « pour l'avocat ». Écrire « d'après Juridique, à confirmer par l'avocat », et dire qui tient ce registre.
- **1 e, 1 f, 1 g** n'ont pas de ligne « Source », contrairement aux autres points.
- **« Ce que les mêmes rapports font avancer de D-118 »** : 10 d et 10 f sont dits « construits et relus », alors que la revue en fait son premier constat et que 5 a les reprend. Ajouter « repris au point 5 a ».
- **Point 6** : la ligne 413 porte encore son propre statut, « Proposé, à confirmer par UX ». Le dire à côté de « Fait ».
- **3 g, « Tiennent : D-117 point 3 d »** : UX n'écrit que « les mots (D-118 7 b) et D-117 4 a ». L'ajout de 3 d est juste, mais il est du rédacteur.
- **Non touché** : aucun point ne change ce qu'on joue, devine, révèle, ni qui reçoit un titre. La réserve de D-110 point 3 est tenue, 1 b compris.

## Les 33 doutes

1. Juste : garder les deux formules, chacune attribuée.
2. Le rapport `lot7-serveur-tour6-construit.md` existe : le citer en source de 1 a, ou dire « lu dans sa revue seulement ».
3. Même sens que la revue : garder.
4. Bien attribué ; marquer la déduction comme telle, et dire que Juridique n'a pas été reconsulté (correction 10).
5. Juste : D-102 point 3 et D-048 fondent « geste du porteur ». Le choix entre deux voies proposées a le précédent de D-115.
6. À corriger : la décision de lancer une restauration est au porteur (B2). Seul « qui tient le clavier » reste ouvert.
7. Ajouts fidèles à la revue (constat 3) : garder.
8. Oui, c'est un geste sur son compte, peut-être payant : à dire (correction 8).
9. « À construire » est juste ; ajouter « à confirmer par l'avocat » et qui tient le registre.
10. Acceptable ; écrire que ces retouches sont dites « facultatives » par Juridique.
11. « En construction » repose sur la demande de l'orchestrateur : l'écrire.
12. « Construits, non relus » est exact : le rapport porte « Travaux en cours, non relus ». Seul « s'il va au bout » est non relu en 2 b.
13. À reprendre : statut de 2 f à scinder, et la nouvelle version pour l'iPhone à dire (corrections 7 et 11).
14. Tranché : l'exception modifie D-078 point 1 et D-102 point 2 ; elle va au porteur (B1).
15. « Construit, non relu, revue en cours » est le statut exact. À mettre à jour si le verdict tombe avant l'inscription.
16. Bien fait : la règle d'UX telle quelle, puis l'écart de la phase 6. Le défaut de `db57034` a sa place.
17. Fidèle à Front-end. Corriger seulement le titre de 3 c, qui dit « au-dessus de 660 px aussi » alors que le `@supports` vaut des deux côtés.
18. Lecture raisonnable, et prudente. La garder, marquée « lecture de l'équipe », ce qui est fait.
19. Juste : D-118 point 6 a dit « il est nécessaire ».
20. « Élargit » est un verbe du journal, mais ici c'est « Modifie… pour son « seulement » » (correction 2).
21. D-014 est touché, D-022 n'est pas modifié ; ajouter D-011 pour 3 g, et « élargissent de nouveau » pour le point 5 (correction 9).
22. Bien : les deux faits sont dits venir du seul rapport. Le point ouvert §11.1 peut rester dans le point.
23. Sa place est dans « Ne décide pas ». Écrire « peut-être à régler au serveur (UX) ; à établir à la phase 7 (orchestrateur) ».
24. « D-112 tient » est une lecture raisonnable : la marquer comme telle. Aucune décision n'est modifiée par le point 4.
25. Statuts exacts (revue du lot A, OK avec corrections). Marquer le lien entre 5 e et le test de 5 b : « rapprochement de l'orchestrateur ».
26. À corriger : la Direction artistique nomme cette place ; UX reste à consulter ; D-116 point 2 g et D-118 point 8 sont touchés (correction 5).
27. Nuance fondée : réécrire la phrase (correction 6).
28. À ajouter : cet essai demande un vrai iPhone, donc le porteur, ou un essai à préparer pour lui. Aucune source ne le dit : hypothèse.
29. « Refaite » contredit « en construction » : écrire « se refait » (correction 7).
30. Vérifié par un listage ciblé : aucun rapport de Cohérence ni du Vérificateur sous les noms de ces six avis. La phrase tient, avec « sous ces noms ».
31. D-112 point 2, lu : l'ordre cité est exact (resserrer, couper des mots, répartir). N18 : non vérifié par moi non plus ; le laisser dit.
32. Ajouts utiles et conformes au précédent de D-118 : garder.
33. Titre : nommer « VoiceOver », et ajouter le lot B et la carte des données, ou écrire « entre autres ».

## Décisions antérieures touchées par cette relecture

D-078 point 1 et D-101, D-102 points 2 et 3, D-048, D-063, D-117 points 3 a, 3 b et 5, D-118 points 1, 6 d, 7 a, 8, 9 c, 10 d et 10 e, D-116 point 2 g, D-014, D-022, D-011.

## Limites

- Lu en entier : D-102, D-110, D-112, D-118, D-078, D-100, D-101, D-014, D-022, D-048.
- Lu en partie : D-117 (en-tête, points 3, 4 a et 8, « Ne décide pas », « À aligner »), D-115 (en-tête et points 1 à 6), D-075.
- **D-116 n'a pas été relu** : ce que j'en dis vient des citations qu'en fait D-118. `docs/vision.md` et `docs/produit.md` non plus, et `docs/projet.md` seulement pour le §9.
- Rapports : lus par extraits ciblés (Juridique, question 5 et limites ; revue du septième tour, verdict et points 3 à 7 ; intégration 1, quatrième tour ; verdicts des six revues ; « décisions touchées » des avis d'UX et de la Direction artistique). Les chiffres de pixels et les numéros de commit ne sont pas recoupés un par un.
- `docs/etape-6/donnees.md`, lignes 399 et 413 : conformes mot pour mot au point 6.
