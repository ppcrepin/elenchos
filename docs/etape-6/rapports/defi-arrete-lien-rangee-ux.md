<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : le défi arrêté venu d'un lien, et la rangée des 5 secondes

## Question 1. Le défi arrêté, venu d'un lien

**Recommandation : oui, la revue a raison sur le fond.** La phrase déjà décidée s'affiche sur Aujourd'hui : « Ton défi s'arrête là. Il faudra une nouvelle invitation. » Aucun mot nouveau. J'y ajoute trois précisions.

1. **C'est un cas déjà décidé.** D-117 point 3 d dit : « un geste refusé : retour sur Aujourd'hui, avec cette ligne ». Le défi venu d'un lien relève de ce point. Il garde les mêmes mots (D-118 7 b), les mêmes places (D-118 9 c et 7 b) et les mêmes cas où l'on ne dit rien (D-118 7 a, 7 c et 7 d).
2. **La règle ne se limite pas à « Continuer ».** Elle vaut chaque fois que ce téléphone apprend que le lien du défi qu'il jouait ne marche plus :
   - une réponse refusée ;
   - l'ouverture de Rejoindre refusée ;
   - « Continuer » refusé ;
   - un état relu, par exemple au retour au premier plan, qui rouvre le lien et reçoit « inconnu ».

   La règle tient en une phrase : un lien dont ce téléphone jouait le défi ne mène jamais à « Ce lien ne marche pas ».
3. **Les cercles de départ se relèvent à deux moments.** D'abord à l'ouverture du défi par le lien, puis de nouveau au chargement de Rejoindre, comme le propose la revue. On compare au moment de l'arrêt. Si un cercle nouveau est apparu, on ne dit rien (7 d). Le relevé fait à l'ouverture couvre les arrêts qui arrivent avant Rejoindre. Le seul relevé de la revue ne les couvre pas.

**Où.** Sur l'écran d'Aujourd'hui où le joueur arrive :
- sur Répondre ou sur l'attente : à la place de la ligne du défi, première ligne du corps (D-117 3 a, modifié par D-118 9 c) ;
- sur Deviner : dans la ligne d'avis, au-dessus du bouton (D-118 7 b), dans l'ordre fixé par 10 g ;
- jamais sur Rejoindre. Il faudrait sinon changer ce que fait « Continuer », sous un titre qui dit encore « Rejoindre ».

**Quand.**
- **Dès le premier dessin d'Aujourd'hui.** Le relevé des cercles se fait pendant que « Continuer » attend encore la fin de son envoi. Aujourd'hui ne se dessine qu'ensuite, une seule fois.
  - Pourquoi : ici, Aujourd'hui n'a jamais montré la ligne du défi. Une phrase qui arriverait un dessin plus tard (revue, remarque 8) ajouterait une ligne en haut de Répondre et pousserait l'écran vers le bas sous les yeux du joueur.
- **Si le relevé ne revient pas**, Aujourd'hui s'affiche sans phrase : c'est le silence, le côté déjà choisi.
- **Elle part comme décidé :**
  - sur Répondre ou l'attente, au premier geste ;
  - sur Deviner, au premier geste envoyé, ou quand le joueur quitte Deviner (7 b).

**Le lien retouché.**
- Ce téléphone garde en mémoire le lien dont il a vu le défi s'arrêter. C'est la même mémoire que le suivi du défi.
- Si ce même lien revient et que le serveur répond « inconnu », « Ce lien ne marche pas » ne s'affiche pas. Aujourd'hui s'ouvre avec la même phrase, aux mêmes places. Elle revient à chaque fois que le joueur touche le lien.
- Pour tout autre lien inconnu, l'écran actuel ne change pas.
- La mémoire s'efface comme le suivi, à la relance de l'application et à « Me déconnecter ».
- Pourquoi redire la phrase : le joueur vient de faire un geste, et un geste sans réponse se lit comme une panne (D-117 3, « Pourquoi »). La règle « une même fin se dit une fois » (7 a) vaut pour ce que l'écran affiche de lui-même. Elle ne vaut pas pour la réponse à un geste.

**Options écartées :**
- **ne rien afficher au lien retouché** : le joueur croirait à une panne ;
- **reformuler « Ce lien ne marche pas »** : il faudrait des mots nouveaux. Et le serveur ne distingue pas un lien effacé par un départ d'un lien abîmé ou échu, sauf à garder une trace, voie déjà écartée (D-117 3, D-118 7 d) ;
- **N13 ou l'écran de D-115 point 18** : déjà écartés pour un compte (D-117 3).

**Pourquoi.** Quand ce défi s'arrête, Aujourd'hui l'annonce déjà par une phrase. Le même arrêt, venu d'un lien, doit avoir la même phrase au même endroit. Le serveur, par choix, ne garde rien : seul le téléphone qui jouait le défi sait que ce lien est mort parce que le défi s'est arrêté.

**Ce que la recommandation modifie dans le journal :**
- **Précise D-117 point 3 d**, tel que D-118 9 c le modifie. « Un geste refusé » couvre aussi un défi ouvert par un lien, à toute étape : une réponse, l'ouverture de Rejoindre, « Continuer », et un état relu qui rouvre le lien mort.
- **Précise D-117 point 3 e et D-118 point 7 d.** Pour un défi venu d'un lien, les cercles de départ sont ceux relevés à l'ouverture du défi, puis au chargement de Rejoindre.
- **Précise D-117 point 3 b et D-118 point 7 a.** La phrase revient quand le joueur retouche le lien de ce défi, et seulement dans ce cas.
- **Ne change pas :**
  - D-117 3 c ;
  - D-118 7 b (les mots), 7 c, 9 c et 10 g ;
  - D-115 18 et D-118 11 d (l'invité sans compte) ;
  - la règle 15 ;
  - les options écartées de D-117 3 : rien de neuf au serveur ;
  - l'écran « Ce lien ne marche pas » (`ENTREE.lienIllisible`) pour les autres liens.
- **Le commit `db57034` reste**, comme le demande la revue (constat 1).

**Ce qu'il faut construire (lot 7, écrans) :**
- dans `ecrans/compte.js` (`finirRejoindre`) et `ecrans/entree.js` (l'issue « inconnu ») : relever les cercles à l'ouverture du défi par le lien, puis au chargement de Rejoindre ; à l'arrêt, relever de nouveau, comparer les identifiants, puis dessiner Aujourd'hui une seule fois ;
- la mémoire du lien arrêté, lue quand le serveur répond « inconnu » ;
- à vérifier d'abord : que la réponse refusée, l'ouverture refusée et l'état relu existent bien comme je les lis dans les rapports.

**Ce qu'il faut tester**, chaque test avec sa contre-épreuve :
1. Un vrai arrêt au « Continuer », avec les mêmes cercles : la phrase vient au premier dessin, sur Répondre, sur l'attente, et dans la ligne d'avis de Deviner.
2. Un vrai arrêt à l'ouverture de Rejoindre, à une réponse, puis au retour au premier plan : même résultat, et jamais « Ce lien ne marche pas ».
3. Le joueur a rejoint sur un autre appareil avant de toucher « Continuer » : pas de phrase.
4. La réponse de Rejoindre s'est perdue (7 c) : pas de phrase.
5. Le lien est échu à Rejoindre, qui affiche « Ce lien ne marche plus » : pas de phrase ensuite (7 a).
6. Le relevé est coupé : Aujourd'hui s'affiche sans phrase, et rien ne tourne en boucle.
7. Le même lien est retouché après l'arrêt : Aujourd'hui avec la phrase. Deux contre-épreuves :
   - un autre lien inconnu donne l'écran actuel ;
   - après « Me déconnecter », puis une autre personne sur le même téléphone, on obtient aussi l'écran actuel.
8. Un test contre le vrai serveur du lot 7, avec le vrai « Quitter » de l'invitant. Dans la copie de l'auteur, cette route n'est qu'une ébauche (rapport de construction, point 1).

Avec de vraies personnes : après « Continuer », « Es-tu dans le cercle de Thomas ? Que fais-tu pour y entrer ? ». Après le lien retouché : « Que comprends-tu ? ».

## Question 2. La rangée des 5 secondes

**Recommandation : lire « 60 px au plus » comme la hauteur du texte.** Écrire la borne sur la rangée entière : 75 px au plus, filet compris. Rien n'est à couper.

**Pourquoi.**
- Le chiffre vient du calcul d'UX (`reglages-derniers-pixels-ux.md`, point 3), fait quand la rangée n'avait pas d'espace intérieur. La règle de la Direction artistique (D-118 6 e), décidée dans la même entrée, a retiré les écarts entre rangées (36 px gagnés). Elle a mis un espace dans chaque rangée (15 px).
- La borne n'avait qu'un but : que Chrome à 375 × 667 tienne, marge de 24 px comprise. La mesure donne +34 px (+48 avec le lot A), contre +13 au calcul.
- Gagner 15 px coûterait soit l'espace intérieur, que 6 e écarte (le gris toucherait les filets), soit des mots, que 6 d fixe inchangés.

**À savoir avant de trancher.** À 360 × 640, 15 px de moins mettraient la ligne des 5 secondes dans la marge (de −8 à +7 avec le lot A). Mais l'état « accord jamais demandé », dont la rangée fait aussi 75 px à cette largeur, entamerait toujours la marge de 8 px. La question de 6 g reste donc au porteur dans tous les cas.

**Ce que la recommandation modifie dans le journal :**
- **Précise D-118 point 6 d.** « La rangée fait 60 px au plus » devient : « La rangée fait 75 px au plus, filet compris : 60 px de texte, plus l'espace de toute rangée du bloc (point 6 e). »
- Après le chiffre calculé, ajouter : « mesuré : +34 px, +48 avec le lot A ».
- **Ne change pas :** 6 e, D-112 à 375 × 667 et 6 g. La Direction artistique n'a rien à trancher : sa règle reste entière.

**Ce qu'il faut construire et tester :**
- Rien ne change au dessin.
- `reglages-tiennent.test.ts` mesure la hauteur de la rangée entière, filet compris, et la borne à 75 px, sans soustraction.
- Contre-épreuves : la deuxième ligne forcée sur trois lignes fait échouer le test ; 8 px d'espace au lieu de 7 aussi.
- Garder le test de la page au pire cas, à 375 × 667 et à 360 × 780, dans l'onglet et dans l'icône. C'est lui qui protège vraiment la page.
- Mesurer à la taille de texte par défaut. Le texte agrandi garde son défilement de secours.
- **Relancer la mesure après la fusion avec l'intégration 1.** Sur cette branche, la fenêtre de l'icône affiche les mots de l'onglet. Les mots de l'icône (`rienAfficheIcone`) n'ont donc jamais été mesurés dans la rangée.

## Limites et doutes

- **Je n'ai lu ni la branche ni le code**, seulement le journal et les rapports. Les arrêts autres que « Continuer » (question 1) sont déduits de deux passages : le rapport de construction, point 7 (« l'état relu rouvrait le lien »), et la revue, qui liste les moments où l'état se relit.
- **Un compte sans cercle qui relève un défi par un lien** arriverait sur 5.1 après l'arrêt. Cet écran n'a pas de place décidée pour la phrase, donc rien ne serait dit. Il faut d'abord vérifier que ce cas existe. S'il existe, la question revient à UX, avec l'écran sous les yeux.
- **Dans Chrome, un lien retouché s'ouvre peut-être dans un nouvel onglet**, sans la mémoire : ce serait l'écran actuel. Front-end doit le vérifier.
- **Après une relance de l'application, le lien retouché retrouve l'écran actuel.** Son conseil renvoie vers la personne partie, mais sans la nommer ni dire la cause. Le cas est rare. Garder cette mémoire sur le téléphone serait une donnée nouvelle : la décision reviendrait à Front-end et à Juridique, et je ne la recommande pas avant la sortie.
- **Un cas de phrase fausse reste possible** (revue, remarque 5), dans un instant très court entre deux lectures. À écrire dans les limites.
- **Question 2 :** tout est mesuré dans Chromium, rien sur un vrai téléphone. La largeur de ⓘ sur un vrai Android n'est pas connue.

Fichiers lus : `.claude/agents/ux.md`, `docs/decisions.md` (D-115 point 18, D-117 points 1 à 4, D-118 en entier), `docs/etape-6/rapports/lot7-ecrans-phase5-revue-code.md`, `docs/etape-6/rapports/lot7-ecrans-phase5-construit.md`, `docs/etape-6/rapports/reglages-derniers-pixels-ux.md`, `docs/etape-6/rapports/reglages-repli-defi-expire-ux.md`, `docs/etape-6/rapports/lot7-ecrans-phase4-construit.md` (partie 6), et des extraits de `docs/etape-6/rapports/lot7-ecrans-phases3-4-revue-code.md` et de `docs/etape-6/rapports/invitation-avant-sortie-ux.md`. Je n'ai modifié aucun fichier.
