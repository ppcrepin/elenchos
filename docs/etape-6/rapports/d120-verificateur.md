<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Vérificateur : l'entrée D-120 et trois lignes du message

## Verdicts

- **Entrée D-120 : OK avec corrections mineures.** Elle est fidèle à ses quatre sources et ne décide rien de réservé. Il reste une phrase de statut ambiguë (point 5), trois oublis et quelques mots non définis.
- **Les trois lignes du message : OK avec corrections.** Deux sont exactes. La ligne des deux miroirs se lit de travers pour un lecteur neuf et dit « désormais » alors que rien n'est construit.

**Note de clarté :** D-120, 6,5/10 : elle se lit comme D-119, mais « la liste « choix » » et « le passage à blanc » arrivent sans définition. Les trois lignes, 7/10 : la première demande deux lectures.

## 1. L'entrée D-120

### Les recoupements

| # | Ce que dit D-120 | Source | Résultat |
|---|---|---|---|
| 1 | Point 1, la règle : refus et coupures seulement, jamais un accord, une session ni un abonnement | Juridique, en-tête, l. 7 à 11 | Exact, mot pour mot |
| 2 | Point 1, les cinq choix | Juridique, tableau de la partie 1 | Exact |
| 3 | Point 1, les huit conditions | Juridique, partie 2, conditions 1 à 8 | Exact ; les quatre que Cohérence trouvait tronquées sont complètes |
| 4 | Point 1, la marque de la carte seulement si l'accord n'est pas à jour | Revue du tour 8, point 5 ; Juridique, condition 4 | Exact, attribution corrigée |
| 5 | Point 1, le niveau | Juridique, tableau | Exact, à un mot près : la carte est « servie à des comptes existants » (C5) |
| 6 | Point 1, le cas de Marie | Juridique, partie 1 | Exact, mais sa condition manque : la déconnexion d'un autre appareil reste « à confirmer par Back-end » (C4) |
| 7 | Point 2, ce que le porteur peut transmettre, et les nombres de cercles non retenus | Juridique, partie 6 ; D-043 point 3 ; D-048 | Exact ; la lecture stricte est dite comme un écart à Juridique |
| 8 | Point 2, « le seul recours humain, y compris le soir », option « agents et un développeur » non retenue | D-043 point 2, l. 352 | Exact, mot pour mot |
| 9 | Point 2, « Dit franchement » et la conduite sûre | Juridique, partie 6, l. 238 à 241 | Exact ; un mot à préciser (C6) |
| 10 | Point 3, les quatre idées du texte du registre et ses trois conditions | Juridique, question 4 c, l. 175 à 184 | Exact |
| 11 | Point 3, « corrige sa lettre sur trois mots » | D-119 point 1 h, l. 2523 à 2526 | Exact |
| 12 | Point 4, les trois points « à faire confirmer par Juridique » | D-119 point 1 j, l. 2548 ; Juridique, questions 3, 4 a et 4 b | Exact : les trois ont leur réponse |
| 13 | Point 5, le cas « joué » et les deux voies | Revue du tour 8, sonde 4 et constat 2 | Exact |
| 14 | Point 6, le cas de Thomas, Marie et Nina, et l'annonce sans miroir | Revue du tour 8, sonde 3, constat 1, point 6 | Exact |
| 15 | Point 6, D-006 point 4 et le miroir | D-006, l. 52 et 54 ; D-011, l. 90 | Exact |
| 16 | Point 7, constats 3 à 6 et remarques | Revue du tour 8, l. 156 à 187 | Exact |
| 17 | Point 8, constats 1 à 4, remarques 5, 6, 8, 9 et 12 | Revue de la phase 6, l. 161 à 199 | Exact ; un trou de la revue n'est repris nulle part (C3) |
| 18 | Point 9, « L'ouvrir ne change rien. », les trois conditions, N13 | UX, questions 1 à 4 | Exact ; la mesure de hauteur manque (C2) |
| 19 | Point 9, la règle retirée de D-119 point 3 g, quatrième tiret | D-119, l. 2662 à 2666 | Exact |
| 20 | État, les commits `93497de` et `51c6259` | D-119, l. 2392 et 2394 | Exact |
| 21 | Lecture, D-102 point 3 | D-102, l. 930 | Exact |

Aucun fait faux.

### Les corrections de Cohérence

**Toutes sont appliquées** : A1 à A9 et B1 à B9. Quatre le sont avec les mots de l'orchestrateur, sans perte de fond : A1 d, A7, B1 et B9.

Une réserve sur A7, voir C1.

### D-102 point 3

**Rien de réservé n'est décidé.**
- Lancer une restauration, « tout déconnecter », le développeur, la répétition et la branche sans journaux restent au porteur.
- La lecture « rejouer n'efface rien pour de bon » est attribuée à Juridique et bornée à ce qui n'existait plus dans la base perdue.
- Une retouche de mots : « Les précautions de Juridique tiennent » sonne comme une décision sur la machine et les secrets du porteur (C7).

### Une décision modifiée sans le dire

Aucune décision du porteur. Deux points à écrire :
- **D-112 au point 9.** UX dit que la hauteur de l'écran « déjà membre » est calculée, pas mesurée. L'entrée ne le dit pas (C2).
- **D-118 point 4 au point 1.** Le niveau de Juridique ajoute une condition avant de servir une nouvelle carte à des comptes existants. C'est une précision à nommer (C5).

Non établi : si l'écran « déjà membre » (N12) fait partie des maquettes de D-014. Je n'ai pas ouvert les maquettes. Le journal ne fixe « Il n'a pas servi. » dans aucune entrée : seul D-119 point 3 g le cite.

### Le circuit

- **Point 6, Game design n'a pas été consulté**, alors que Juridique lui renvoyait le jugement. L'entrée le dit. La correction ne fait que rendre vraie une règle validée : acceptable pour le journal. Une ligne de Game design est due avant la mise en ligne, sur l'ordre des deux annonces.
- **Point 6, un écran corrigé par le lot du serveur** pendant que la phase 7 du lot des écrans tourne. La revue le confiait à Front-end. Risque de fusion, à surveiller.

### Le format, comparé à D-119

Même plan : titre, Source, État, Lecture, points numérotés avec leur source, « Ne décide pas », « À aligner », « À dire au porteur ». Deux écarts :
- la Source ne nomme pas le rapport de Cohérence, comme D-119 le fait (C9) ;
- le point 9 porte son statut dans son titre, et non dans un tiret « En construction » comme les autres. Sans conséquence.

### Corrections proposées

**C1. Point 5, « Juridique est consulté sur ce constat le 24 décembre » (deux fois).**
- Le présent se lit « a été consulté et a répondu ». L'avis du 24 décembre cité en source ne traite pas ce constat.
- À mettre, dans le tiret de la règle : « Juridique a été saisi de ce constat le 24 décembre ; sa réponse n'est pas encore reçue. »
- À mettre, dans le tiret de la phrase : « Construite au neuvième tour, à faire confirmer par Juridique avant toute mise en ligne ; Juridique en a été saisi le 24 décembre. »
- Si la réponse est arrivée, écrire ce qu'elle dit et citer son rapport.

**C2. Point 9, la hauteur.** Ajouter sous le premier tiret :
> - Hauteur : calculée, pas mesurée (UX). Le texte passe de 60 à 67 signes et tient sur deux lignes d'après le calcul. À mesurer en 360 × 640, avec un nom de cercle de 60 signes (D-112).

**C3. « Ne décide pas », la ligne « non repris ici ».** Ajouter trois éléments :
> ; un trou de la revue de la phase 6, lu, non joué : un obstacle de Rejoindre, puis le défi rouvert depuis Aujourd'hui, puis un retour au premier plan pendant le relevé de l'arrêt, et le lien retouché donnerait « Ce lien ne marche pas » (revue, point 2) ; les essais avec de vraies personnes demandés par UX (l'invitant qui touche son propre lien, le lien pris comme raccourci, l'écran vide) et par Juridique (« textes_devines », « trouvees », « quand tu reviens au cercle ») ; l'invitant qui ouvre son propre lien, à vérifier contre le vrai serveur (UX).

**C4. Point 1, le cas de Marie.** Ajouter à la fin du tiret :
> Le cas suppose qu'un geste déconnecte un autre appareil : à confirmer par Back-end (Juridique). Joué par la revue : après une restauration, le jeton d'un appareil déconnecté ouvre de nouveau une session.

**C5. Point 1, le niveau.** Remplacer « la carte, avant la première nouvelle carte servie » par :
> la carte, avant la première nouvelle carte servie à des comptes existants, ce qui s'ajoute à la condition de D-118 point 4

**C6. Point 2, « Aucune commande n'existe ».** D-119 point 1 d donne une commande, `npm run migrer`, et le message dit « Il n'existe pas encore d'outil ». À mettre :
> Aucun outil n'enchaîne les gestes : chacun est une fonction « appelée par un développeur » (LISEZMOI), et le projet n'a pas de développeur.

**C7. Point 2, les précautions.** Remplacer « Les précautions de Juridique tiennent : » par « Les précautions de Juridique, conseillées au porteur : ».

**C8. Trois mots à définir.**
- Point 1, avant « Les huit conditions » :
  > - **La liste « choix »** : lue sur la base perdue au pas 1, elle porte les numéros des joueurs qui ont refusé, et ceux des sessions et des abonnements encore là. Les pas 0 à 5 sont ceux de D-119 point 1.
- Point 8, remarque 6 : « avec la phrase » devient « avec la phrase « Ton défi s'arrête là. Il faudra une nouvelle invitation. » (D-119 point 3 a) ».
- Point 2, « passage à blanc » : ajouter une parenthèse qui le définit. Je lis dans la revue qu'il s'agit de l'effacement des cercles disparus, joué sans rien effacer. À confirmer par l'orchestrateur, je ne l'ai pas vérifié dans le LISEZMOI.

**C9. Source, dernière phrase.** Après cette passe :
> Brouillon relu par Cohérence (`d120-coherence.md` : compatible avec réserves), puis par le Vérificateur (OK avec corrections mineures) ; les corrections des deux sont appliquées.

**C10. État, l'outil (doute 3 du rédacteur).** Le singulier vise deux choses. À mettre :
> L'outil de restauration et le pas-à-pas du porteur n'existent pas. Cette entrée ne demande ni l'un ni l'autre. L'orchestrateur les demandera après le neuvième tour du lot 7 serveur ; ils seront relus.

**C11. Point 8, remarque 9.** La phrase laisse croire que le commentaire dit déjà vrai. À mettre :
> 9 : le commentaire d'`app.js` est corrigé : le jeton du lien reste en mémoire du script jusqu'à la fin de la session ;

**C12. Point 8, Source.** Ajouter : « les remarques 7 et 10 sont traitées au point 9 ».

**C13. Point 6, le circuit.** Ajouter à la fin du tiret « Les règles de D-006 et de D-011 tiennent » :
> À faire confirmer par Game design avant la mise en ligne.

### Ce qui est correct, à ne pas retoucher

- La « Lecture de l'équipe », dont la liste « Ce que cette entrée fait de D-119 ».
- Le point 2 entier, hors C6 et C7. La lecture stricte d'A2 est bien écrite.
- Le point 3, avec « à confirmer par l'avocat ».
- Le point 9, « Décisions touchées ».
- « Ne décide pas » et « À aligner ».
- Les doutes 1, 5 et 6 du rédacteur : ses choix sont justes.

## 2. Les trois lignes du message

### Les deux miroirs : à corriger

- **« chacun dans un cercle que vous avez créé » se lit « dans le même cercle ».** Le défaut exige deux cercles différents (revue du tour 8, sonde 3).
- **« désormais » dit que c'est fait.** Rien n'est construit. Les autres lignes sont au futur, sans ce mot.
- **« le second disparaissait »** : c'est son arrivée qui disparaît, pas le proche.
- La ligne ne dit pas qu'il pourra deviner les deux.

À mettre :
> - Deux proches entrent, chacun dans un cercle différent que vous avez créé, avant que vous ayez deviné les réponses du premier. Vous verrez l'arrivée de chacun, et vous pourrez deviner l'un, puis l'autre. Jusqu'ici, l'arrivée du second s'effaçait sans que vous l'ayez vue.

### Le score dans « Emporter mes données » : exact, une retouche

- La ligne est vraie, et « retrouvera » ne promet rien de trop sous « Rien n'est mis en ligne ».
- « a fini votre défi » est plus étroit que le cas : le score est en base dès la première réponse (revue, constat 2).

À mettre :
> - Un proche qui relève votre défi, sans être encore entré dans le cercle, retrouvera son score dans son fichier « Emporter mes données ». Jusqu'ici, ce fichier l'oubliait.

Une limite, à savoir sans l'écrire : les mots de la phrase du fichier attendent Juridique (C1). La ligne du message ne les cite pas, donc elle tient.

### « L'ouvrir ne change rien. » : exact, un ajout conseillé

- Les mots sont ceux d'UX, question 1, au caractère près.
- Le porteur ne voit pas ce qui change. Les autres lignes le disent par « Jusqu'ici ».

À mettre :
> - Un proche qui ouvre le lien d'un cercle où il joue déjà lira : « Ce lien mène à un cercle où tu joues déjà. L'ouvrir ne change rien. » Jusqu'ici, l'écran finissait par « Il n'a pas servi. », ce qui était parfois faux.

### Les règles des messages au porteur

- « Vous » pour le porteur, « tu » dans les mots du jeu : tenu.
- Aucun code ni sigle dans le corps : tenu.
- Une idée par phrase : tenu, sauf la première phrase des miroirs, corrigée ci-dessus.
- Aucune question : tenu.
- Les renvois portent D-120. À y ajouter : « D-006 point 4 », `lot7-serveur-tour8-revue-code.md` et `deja-membre-premier-dessin-ux.md`.

## Décisions antérieures touchées

Aucune n'est modifiée par ce rapport. C2 ramène le point 9 à D-112, C5 à D-118 point 4, et C6 à D-119 point 1 d.

## Limites et doutes

- **Lu en entier :** le brouillon, le rapport de Cohérence, le message, mon rapport précédent, D-119, les quatre rapports sources.
- **Lu par extraits dans le journal :** D-006, D-011, D-043, D-048, D-102, D-110.
- **Non lu :** `docs/projet.md`, `docs/vision.md` et le reste du journal, le brief bornant les sources. Les lignes rouges ne sont contrôlées que par ce que D-119 et Cohérence en disent.
- **Non vérifié :** si N12 est un écran de D-014 ; `mots-etape2.md` ; le brief du neuvième tour ; si Juridique a répondu sur le constat 2 ; le sens exact de « passage à blanc ».
- **À tester avec de vraies personnes :** le porteur comprend-il la ligne des deux miroirs sans schéma ? C'est la plus difficile du message.
- Second regard, pas regard indépendant.
- Je n'ai modifié aucun fichier.

Fichiers :
- (scratchpad de la session) d120-brouillon.md
- (scratchpad de la session) message-d119-apres-coup.md
- docs/etape-6/rapports/d120-coherence.md
- docs/etape-6/rapports/message-d119-verificateur.md
- docs/decisions.md
- docs/etape-6/rapports/restauration-choix-miroir-juridique.md
- docs/etape-6/rapports/lot7-serveur-tour8-revue-code.md
- docs/etape-6/rapports/lot7-ecrans-phase6-revue-code.md
- docs/etape-6/rapports/deja-membre-premier-dessin-ux.md
