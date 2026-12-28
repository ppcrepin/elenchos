<!-- Back-end, le calcul du critère prêt, version française, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le calcul du critère, prêt (version française)

*Note de l'orchestrateur : Back-end avait d'abord rendu ce rapport en anglais (commit `87f2173d`) ; voici sa version française, rendue sans changement de fond, qui la remplace.*

Tout ce dont le critère a besoin est prêt. Il n'a pas été lancé sur C, pas même sur de petits mondes inventés : il n'existe donc aucun chiffre de C. C n'a pas changé, et aucun contrôle n'a montré d'écart de C.

## D'abord, les réponses courtes

### Game design : les deux mondes du double refus
1. **Les trois constructions fixent plus tard de la même façon, sur le même chemin.**
   - Sur C, le refus tombe sur la première demande qui fixe les places (18h00:25), Amis pas encore ouverte. Hugo va alors dans « famille » au lieu de « amis ».
     - Vues finales : avec le refus, `amis 1/Lea, famille 3/Hugo,Paul,Thomas` ; le jumeau sans refus, `amis 2/Hugo,Lea, famille 2/Paul,Thomas`.
     - Avec Amis ouverte à 18h00:01, la journée est celle du jumeau.
   - D-187 sans délai (avec ou sans la piste), sur le même chemin, donne le même changement, avec les mêmes vues finales : refus à 18h00:01, Hugo enregistré à 18h00:06, lecture suivante à 18h00:25.
     - Avec l'horaire du test lui-même, le refus ne fait que reporter la fixation à 18h00:25, avant la réponse de Hugo à 18h00:30. La journée est alors celle du jumeau.
   - Le code d'avant D-187 n'a pas de places : rien ne peut être refusé. Les deux mondes donnent la vue finale de la journée refusée.
2. **Aucun proche dans deux manches :** vrai dans tous les cas.
3. **Aucun proche partagé proposé nulle part alors qu'une de ses manches a des cartes :** vrai dans tous les cas. La borne sur les corrections ne s'applique donc pas.

### Vérificateur, (a) à (d)
- **(a)** Les vraies routes, c'est C. Elles ne peuvent pas jouer D-187 sans délai sans changer C. Sur le harnais (les fonctions mêmes du serveur, sans la base), le même chemin sans délai donne le même changement : Hugo va dans « famille » au lieu de « amis », avec les mêmes vues finales. Ce n'est pas joué par les vraies routes.
- **(b) C'est une panne, pas une collision attendue au pic de 18h.**
  - Deux codes d'erreur seulement comptent comme refus. L'un vient de la règle d'insertion de la base (le proche a quitté mes cercles) ; l'autre, d'un compte effacé.
  - Une course est déjà rejouée une fois après une relecture. Deux refus de suite demandent deux départs ou deux effacements à quelques millisecondes d'écart, ou une faute dans une règle.
  - Deux appareils du même joueur sont couverts par « insérer sauf si déjà là » et par le verrou. L'instant du jeu est fixé par transaction.
  - Les erreurs de charge remontent comme des erreurs ; elles ne sont pas prises pour des refus.
- **(c)** Le résumé dit maintenant « la journée diffère de la journée sans refus » (ici, elle se rapproche de la référence).
- **(d)** Les 5 258 et 11 475 couples étaient comptés sur le C des commits `45cd4cbf` et `38ebbb35`. Dans cette version, la piste ne jouait pas encore à chaque calcul, et ces lignes avaient 9 et 145 couples en écart. Depuis `900132fa`, le test d'égalité compte lui-même 5 249 et 11 362, refait aujourd'hui avec 0 écart.
  - Indice : la ligne sans écart (« H6 bis, premier envoi perdu ») comptait déjà 5 249 à l'époque.
  - Pour H1, le surplus (9) égale ses 9 couples en écart. Pour H7, c'est 113 couples de plus pour 145 couples en écart.

### H7 sur le jeu en ligne
Le rapport court qui commence par « # H7 sur le jeu en ligne : le renvoi accepté, compté » est déjà parti. Une précision : il compte 0 monde de ce genre dans le modèle à secondes entières, parce qu'un refus et sa relecture y tombent au même instant. Par les vraies routes, une réponse enregistrée entre les deux demandes suffit, et ce cas est maintenant un test.

### Front-end : les trois conditions du code et l'écart sans effet
- **« Rien ne part si Deviner n'est pas à l'écran »** joue dans H5 (un autre onglet) et pendant l'absence de Marie lors d'une relance. Un geste de l'horaire qui tombe dans cette absence est sauté, et compté.
- **« Une ouverture déjà partie ne repart pas »** ne compte que dans H6 bis avec la fin b, qui n'est pas parmi les horaires. Elle est écrite dans le moteur et testée.
- **« Le renvoi passe même quand une autre demande est en route »** est vrai d'office dans un moteur qui joue une demande à la fois.
- Aucune des trois ne change quoi que ce soit de mesuré : le test d'égalité a toujours 0 écart partout.
- **L'écart sans effet (la lecture d'Aujourd'hui de plus au retour dans H5) n'est pas joué.** En principe il peut compter : ouvrir un cercle fixe des places et peut changer l'état d'un autre cercle. Non mesuré.

## Ce qui est prêt (commit `1faebd60`, au-dessus de `b7c85313`)

1. **La correction du moteur pour H7.**
   - Un cercle refusé est maintenant freiné quelle que soit sa clé, H7 compris.
   - Deux versions de l'interface font partie de l'horaire :
     - la corrigée, relance à 2 s (aller-retour d'onglet) ou à 5 s ;
     - celle d'avant la correction, relance à 5 s et le renvoi unique de H7.
   - Un couple sans refus n'est pas rejoué.
   - Les tests du moteur passent. L'accord de H7 avec le test d'égalité : 0 différence sur 11 362 couples.

2. **Le test d'égalité sur le moteur, dans tous les horaires (H1 à H7 bis, fins a et b, H6 dans ses deux mondes), trois versions, 150 familles.**
   - 356 802 journées, environ 25 s.
   - Chaque ligne : 0 écart, 0 proposé nulle part, 0 dans deux manches.
   - 5 249 couples par ligne de H1 à H6 bis ; 11 362 pour H7 et H7 bis.

3. **Les vraies routes contre le moteur.**
   - Quatre journées avec une réponse en vol, comparées réponse par réponse dans les deux modes. Chaque réponse est identique : manche présentée, états, cartes et visages.
     - H1 fin a ;
     - H4 fin b, avec une réponse tardive ;
     - H7 avec K = club ;
     - H4 fin a, dans le monde du vrai refus.
   - Le cas fixe de Cohérence, par les vraies routes, donne le même écran. Les lectures d'Aujourd'hui et les réponses des deux ouvertures et de « Valider » sont comprises.

4. **Les deux essais dans un navigateur**, Chromium, sur l'interface corrigée. J'ai copié le fichier corrigé de l'orchestrateur dans ma copie le temps de l'essai, puis remis celui de `main`.
   - **H7, la relecture présentant encore K.**
     - « Continuer » envoie K sous la clé de la veille : refusée. La relecture présente K, et l'écran reste vide : aucun mot, aucun bouton. Rien ne part pendant 1,5 s.
     - Après un aller-retour d'onglet, Aujourd'hui est relu et K s'ouvre.
     - Joué dans les deux ordres de la lecture propre à « Continuer » : revenue avant le refus, ou 900 ms après la relecture. Le frein tient les deux fois.
     - Le moteur fait la même chose : `1 ouvrir K`, `1 lire`, écran vide, `3 lire`, `3 ouvrir K`. Le navigateur fait une lecture de plus (celle de « Continuer »), sans effet.
   - **L'écran vide, puis un aller-retour d'onglet :** les mêmes demandes que la version corrigée du moteur, relance à 2 s. Le navigateur charge aussi l'onglet des cercles, sans effet sur Deviner.
   - Les deux déductions de Front-end sont maintenant vues dans Chromium : les lectures qui se croisent, et le frein levé par l'aller-retour.

5. **V1, V2 et V3.** Sur trois familles faites à la main : des versions plantées seulement, pas C.
   - **V1 et V2** filtrent les visages qu'une ouverture montre pendant le délai, et n'écrivent de places que pour les visages montrés.
     - Contrôle : C montre Hugo dans une manche ouverte pendant le délai, avant que sa réponse soit enregistrée ; V1 jamais.
     - V1 est prise sur les trois familles (12, 22 et 48 paires). V2 est prise sur deux des trois (4 et 20 paires ; 0 sur la troisième).
   - **V3** est construite comme le dit l'article 12. Elle est prise sur les trois (37, 48 et 41 paires) : toutes de genre 3, toutes « par le moment », aucune hors de la référence.
   - « Vue finale seule » donne 0 sur chaque famille : V3 y est manquée, comme l'exige l'article 11.
   - L'exemple même de l'article 12 sort exactement. « Amis » à 18h00:01 montre une carte et le visage de Hugo ; à la fin, « 1/Hugo,Lea ». Il est sûr que Léa n'a pas répondu (genre 3, par le moment), et la vue finale seule ne le voit pas.
   - **D-187 sans délai** donne 0 sur les mondes sans réponse en vol ni tardive, dans tous les horaires, certitudes et comptes compris. La ligne pour information, calculée comme le chiffre 1, vaut aussi 0.
   - Le genre « autre » vaut 0 partout.

6. **Le calcul des articles 4 à 9** (`jeu/tests/socle/critere.ts`).
   - Un groupe, c'est une famille, un horaire (version, relance, K et fin compris) et un écran. L'écran, ce sont les lignes du moteur, avec leurs secondes, les lectures, les refus et les écrans vides, puis la vue finale.
   - Les deux mondes de H6 sont dans le même groupe, comme le dit le tableau des sens du texte du critère (ligne 239). Ma première version les séparait ; je l'ai corrigée.
   - **La nouveauté :** se juge contre les couples de la référence de la même famille qui donnent la même vue finale, dans n'importe quel horaire. Une vue finale absente de la référence est comptée à part.
   - **Les genres et « par le moment » :** comme l'article 7 les définit.
   - **L'unité :** la paire (monde des cinq cas, proche), avec le nombre de groupes à côté. Chaque chiffre est aussi donné sur les seuls mondes sans réponse en vol ni tardive (article 13).
   - **Le chiffre 2 (« tel qu'écrit »)** suit l'ancien rapport de Back-end :
     - l'écran : les ouvertures qui montrent quelque chose, avec leur seconde, puis la vue finale ;
     - la référence : D-187 sans délai, jouée dans le même horaire.
   - **Les tirages** sont parcourus ensemble pour la construction et la référence.
   - **Chaque règle est vérifiée à la main**, sur un rejeu écrit sans le moteur, dont j'ai calculé les attendus de tête.

7. **Ce que l'article 14 demande de dire avant tout chiffre.**
   - Le modèle donne au moins trois membres à chaque cercle : 0 cercle en dessous.
   - Les 150 familles figées comptent 11 chaînes à trois cercles dans l'ordre d'entrée (18 dans un ordre quelconque). C'est au moins dix : aucune famille à 5 proches n'est ajoutée. Les chaînes sont les familles 11, 13, 45, 58, 88, 101, 102, 113, 114, 134 et 146.
   - Le modèle n'a pas de membre en pause (voir les limites).

8. **Le coût mesuré du rejeu complet.**
   - **Mesuré** sur V1, qui fait tourner le même harnais que C, plus un filtre, avec quatre processus sur quatre processeurs :
     - de 150 à 225 µs par journée, calcul compris ;
     - sur sept familles de chaque forme : 2 à 3 s pour une famille à 3 proches, 45 à 165 s pour une famille à 4 proches ;
     - H1 fin a seul, sur les 150 familles : 1 046 400 journées ;
     - le rejeu complet pèse de 23 à 32 fois plus.
   - **Estimation :**
     - de 30 à 34 millions de journées pour C ;
     - de 4 800 à 7 500 s de calcul, soit 20 à 32 minutes d'horloge sur quatre processus ;
     - les six plus grosses familles prennent environ 2,8 min et 0,55 Go de mémoire chacune (15 Go libres).
   - **Le découpage :** `jeu/tests/socle/critere-rejeu.ts` partage les familles en 20 morceaux, d'après leur poids mesuré, de 180 à 379 s chacun. Quatre morceaux par commande, cela fait cinq commandes de moins de 6 min 30 environ chacune.
     - Les commandes, depuis `jeu/`, pour k = 1, 5, 9, 13 et 17 :
       `for i in k..k+3: timeout 580 node tests/socle/critere-rejeu.ts C $i/20 <scratchpad>/backend-critere-C-$i.jsonl &` puis `wait`.
     - Ensuite : `node tests/socle/critere-rejeu.ts --somme <les 20 fichiers>`.
     - `--morceaux 20` affiche le découpage sans rien jouer.
   - **Le contrôle à zéro de D-187 sans délai sur les 150 familles** n'est pas lancé. Il joue les mêmes journées que le test d'égalité : environ une minute de plus.
   - **Si V1, V2 et V3 sont aussi rejouées sur les 150 familles :** environ cinq commandes chacune pour V1 et V2, et deux pour V3 (environ trois fois plus rapide). Cela ajoute environ 70 minutes.
   - Je n'ai essayé le rejeu que sur V1, avec deux morceaux légers.

## Contrôles (sur l'arbre final)
- Les deux vérifications de types et les contrôles du projet : OK.
- La suite sans base : 564 tests, 0 échec, 2 à faire, 120 s.
- La suite avec la base : 1 648 tests, 0 échec, 1 sauté, 1 à faire, 492 s.

## Commits
- `1faebd60`, dans ma copie isolée, poussé nulle part.
- Son titre et son corps sont collés (j'ai oublié la ligne vide). Je l'ai laissé tel quel, pour ne pas réécrire l'historique.

migration : non

## Limites
- **Un fichier égaré, `/backend-d187-socle.txt`,** à la racine du système de fichiers. Une commande fausse de ma part l'a créé (11 octets, une ligne : « socle: 254 »). L'outil de sécurité en refuse la suppression ; il disparaîtra avec la machine.
- **La suite avec la base prend maintenant 492 s,** près de la limite de 10 minutes par commande. Les prochains tests qu'on y ajoute doivent aller ailleurs, ou la suite doit être coupée en deux.
- **(a) est répondu sur le harnais, pas par les vraies routes.**
- **Le modèle enregistre les réponses à la seconde entière.** Une réponse enregistrée entre deux demandes n'y est pas jouée : dans le modèle, la relecture d'un refus ne présente jamais le cercle refusé. Par les vraies routes, elle le peut.
- **Le moteur note le contenu d'une manche ouverte mais pas présentée** (après « Continuer »). C'est du côté sévère.
- **Le modèle n'a pas de membre en pause.** Il ne permet pas de dire si un membre en pause est proposé comme visage.
- **La relance à 2 s est un choix** du texte du critère. La mémoire de l'ancienne version vient de la lecture du code de `main` par Front-end.
- **Le second ordre de « Continuer » repose sur ma lecture.** J'y tiens la lecture en retard pour celle de « Continuer » ; le relevé montre seulement que la deuxième lecture est revenue après la troisième.
- **Les essais dans un navigateur sont joués dans Chromium seulement,** ni dans WebKit ni sur un iPhone.
- **Le coût vient de sept familles et d'un indicateur.** Le rapport de 23 à 32 et les 150 à 225 µs par journée ont été mesurés sur ces sept familles, sous V1. C peut différer un peu (ses refus ajoutent des rejeux).
- **V2 n'est pas prise sur une des trois familles faites à la main.** Elle l'est sur les deux autres.
- **L'écart sans effet (la lecture de H5) n'est pas mesuré.**
- **Le modèle n'a pas de curseurs :** le cas de février n'est pas couvert.

Les fichiers sont dans `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/` :
- `critere.ts`
- `critere-sans-base.test.ts`
- `critere-rejeu.ts`
- `critere-poids.json`
- `moteur-d-horaires.ts`
- `journee-du-serveur.ts`
- `horaires-sans-base.test.ts`
- `places-du-jour.test.ts`

Les relevés sont dans `(scratchpad) ` :
- `backend-d187-navigateur.txt` (les deux essais dans le navigateur)
- `backend-d187-h1.txt` (les poids)
- `backend-d187-cout-1.txt` à `backend-d187-cout-4.txt` (les sept familles)
- `backend-d187-sans-base.txt`
- `backend-d187-socle.txt`
- `backend-d187-controle.txt`
