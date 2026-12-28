<!-- Analyse côté serveur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture refusée côté serveur : l'analyse

**Verdict : le cas existe bien dans le code. Il demande un état rare, et il ne peut pas se produire aujourd'hui, car aucun curseur n'est encore net. D-187 en retire la cause en marche normale. La correction recommandée se construit au-dessus de D-187, sans urgence.**

Analyse faite en lecture seule. Je n'ai rien lancé ni modifié.

## 1. Le cas existe-t-il ?

**Oui, à la lecture du code.** Le mécanisme :
- **Aujourd'hui** compose les manches sans curseurs (`partie`, `jeu/src/serveur/routes/deviner.ts`, l. 624-627).
- **L'ouverture** fait d'abord le même calcul (l. 632). Elle lit ensuite les curseurs, mais seulement ceux des proches qui n'ont pas de carte écrite ailleurs (`v.possibles`, l. 286 et 637). Puis elle recompose, et refuse si le plan est vide (l. 638-639).
- **Le défaut est dans l'ordre.** Le moteur choisit les trois cartes parmi tous les proches que la règle 3 place dans ce cercle. Le serveur retire ensuite les proches dont la carte est déjà écrite dans une autre manche ouverte (l. 291). Le curseur change les cartes choisies, donc il peut changer s'il en reste une.
- La répartition de la règle 3 (`repartirProches`, `cartes.ts`) ne lit pas les curseurs. Seul le choix des cartes (`choisirCartes`) en dépend.

**Les conditions exactes, toutes nécessaires :**
1. Le joueur a au moins deux cercles éveillés, et il a déjà ouvert une manche A ce jour-là.
2. Après cette ouverture, la répartition de la règle 3 change. Elle place dans un autre cercle B au moins trois proches dont la carte est déjà écrite dans A, ou dans d'autres manches ouvertes. Ce qui peut la faire changer :
   - le joueur entre dans un nouveau cercle en journée ;
   - un proche part ;
   - une réponse fermée avant 18h s'enregistre après l'ouverture ;
   - un cercle se réveille entre 18h00 et 18h11.
3. B a au moins quatre réponses possibles. Avec trois ou moins, toutes sont servies et le curseur ne change rien.
4. **Au moins un proche de B sans carte ailleurs a un curseur net**, vu par le joueur, sur la tension du texte. Sans curseur net, les deux calculs sont identiques (`parCurseur` est faux pour tous, `cartes.ts` l. 104-105). Front-end avait trouvé les conditions 2 et 3, pas celle-ci.
5. Le tirage : sans curseurs, l'une des trois cartes choisies appartient à un proche sans carte ailleurs ; avec curseurs, aucune.

**Exemple (prénoms inventés), un jeudi de fin février 2027 :**
- « Bureau » réunit Camille, Paul, Inès, Hugo et Théo, qui ont tous répondu à temps. À 18h05, Camille ouvre Bureau : Paul, Inès et Hugo sont servis, pas Théo.
- À 21h, elle entre dans « Foot », avec Paul, Inès, Hugo et Léa. La répartition est refaite. Bureau garde Théo et Foot garde Léa, donc aucune manche ne serait vidée : c'est le tirage invisible qui décide. Il envoie Paul, Inès et Hugo dans Foot (une chance sur 8).
- Foot a donc quatre réponses possibles, dont trois déjà écrites dans Bureau. La veille, Léa a répondu « Très défavorable », les trois autres « Favorable » ou « Neutre », avec trois réponses différentes entre elles (sinon la règle des réponses identiques fait revenir Léa).
- **Aujourd'hui, sans curseurs**, mesure la surprise par rapport à la médiane du cercle. Léa en est la plus loin, elle est choisie, et Foot a une carte.
- **L'ouverture, avec curseurs** : Léa a un curseur net à « Très défavorable », donc sa réponse ne surprend pas. Elle passe dernière. La troisième place se tire entre elle et un autre (une chance sur 2) : ici, c'est l'autre. Les trois cartes choisies sont déjà écrites dans Bureau, toutes sont retirées, et l'ouverture répond `etape_incorrecte`.
- Jusqu'au 18h suivant, chaque Aujourd'hui présente Foot sans l'ouvrir. Deviner reste vide et le repère reste « en cours ».

**Un effet plus grave, lu et non essayé.** Tant qu'Aujourd'hui présente une manche à deviner, son étape reste Deviner (`assemblerAujourdhui`, `aujourdhui.ts` l. 70 et 72 ; `ongletAujourdhui`, `public/ecrans/aujourdhui.js` l. 271). Camille n'atteint donc jamais Répondre. Si rien d'autre n'y mène, elle perd sa réponse du jour. Front-end doit le confirmer. Cela vaudrait aussi pendant le blocage du deuxième cas.

**L'effet inverse, même cause.** Aujourd'hui peut annoncer « Rien à deviner » dans B alors que l'ouverture aurait trouvé une carte. Rien ne bloque, mais une carte est perdue : la réponse de Léa, donnée à temps, n'est servie nulle part.

**Un soir ordinaire ? Non, un état rare.**
- **Aujourd'hui, c'est impossible.** Un curseur est net dès que son poids atteint 8 (règle 17 ; `constantes.ts` l. 7). Une réponse pèse au plus 1. Le curseur vu ne compte que les textes jusqu'à l'avant-veille. Le défi d'entrée touche trois tensions différentes, donc une seule réponse d'entrée par tension. Depuis le premier jour (21 ou 22 décembre, D-182), une tension a reçu au plus 6 textes du jour plus 1 d'entrée : un poids de 7 au plus.
- D'après `regles.md`, le premier curseur net arrive vers la huitième semaine chez un joueur régulier. Donc pas avant février, vers la mi-février en général.
- **Ensuite**, il faut réunir tout cela : un changement de répartition après une ouverture, une chance sur 8, quatre réponses possibles, un curseur net, puis une chance sur 2. Le « 11 sur 40 » de Front-end porte sur le deuxième cas, sans curseurs : il ne s'applique pas ici.

## 2. La correction recommandée

**Choisir les cartes seulement parmi les proches qui peuvent encore être servis dans ce cercle : filtrer avant le choix, plus après.**
- Un proche dont la carte est déjà écrite dans une autre de mes manches est donné au moteur comme « placé là », par l'entrée `places` de D-187. Il ne sert plus à remplir une place avant d'être retiré.
- Le curseur change alors quelles cartes sont choisies, jamais s'il y en a. Ce qu'Aujourd'hui annonce et ce que l'ouverture tire s'accordent par construction.
- La l. 639 devient inatteignable. Je propose de la garder, avec une ligne au journal sans aucun identifiant si elle sert un jour (par exemple `"detail":"ouverture sans carte"`), à montrer à Juridique en une ligne, comme celle des places refusées.
- **Pourquoi celle-ci :**
  - c'est la lettre de la règle 8, « les réponses possibles […] moins celles que la règle 3 envoie dans un autre cercle ». Aujourd'hui, dans cet état, la médiane et le choix comptent des proches que la règle 3 a déjà envoyés ailleurs ;
  - c'est la règle de D-187 point 2 : les cartes se tirent « parmi ceux qui y ont leur place du jour » ;
  - elle n'ajoute aucune requête et aucun déchiffrement.

**Options écartées :**
- **Faire calculer Aujourd'hui avec les curseurs.** C'est exact, mais Aujourd'hui est relu à chaque retour au premier plan et après chaque geste de Deviner. Chaque fois, `portraitsVus` déchiffrerait tout l'historique des réponses de chaque proche. À 18h, cela multiplie la lecture la plus lourde, et cela ouvre plus de données d'opinion que nécessaire (minimisation, §9). Et dans l'exemple, Foot afficherait « Rien à deviner » alors que Léa a répondu à temps. Une variante qui ne calcule les curseurs que dans l'état rare serait exacte et gratuite, mais ce chemin ne tournerait presque jamais : défauts et régressions y passeraient inaperçus.
- **Retomber sur le plan sans curseurs à l'ouverture.** Contraire à la règle 8 : la surprise se mesure par le curseur net.
- **Écrire une manche vide.** Elle ne bloque plus, mais elle fige « rien » pour la journée et perd la carte de Léa.

**Ce qu'elle touche :**
- **Portrait** : rien. Les curseurs sont lus comme avant, et seulement à l'ouverture. D-126 point 5 e ne s'applique pas.
- **Règle 8, les curseurs** : tenue. Le choix utilise toujours le curseur vu (règle 19, lecture A). La médiane redevient celle de la règle 8.
- **D-011 et D-065 point 1** : tenus. Les visages excluent déjà les proches écrits ailleurs (`ceQuiEstEcrit`), et un proche commun n'est proposé que dans une seule manche. Mais dans l'état rare, la place des autres proches communs peut changer, comme avec les places de D-187.
- **Ce qu'on devine** : dans l'état rare, B reçoit jusqu'à trois cartes au lieu de zéro ou une. Cela change par rapport au code, pas par rapport aux règles. Délégable (D-102 point 1), avec une ligne au porteur après coup.
- **Le piège, B1** (D-187, revue de code 4). La fermeture des manches ouvertes ne s'applique qu'à un joueur qui a déjà une place ce jour-là. Les proches « placés par leur carte » ne doivent pas compter dans cette condition, sinon B1 revient.
- **Un seul calcul.** Ce même ajout doit entrer dans `composer`, dans le calcul des places à écrire et dans le test. Une fonction pure, partagée par les trois.

**Les tests qui la prouveraient :**
1. **Par les routes, avec la base, dans ses deux modes : l'exemple de Camille.**
   - Mise en place : un tirage écrit d'avance ; le curseur net de Léa, fait de 8 réponses passées.
   - Sur la branche de D-187, il faut forcer le chemin dégradé (places refusées deux fois), comme les tests de la seconde tentative. Sinon les places retirent déjà la cause.
   - Attendu : Aujourd'hui présente Foot, et l'ouverture répond 200 avec la carte de Léa (sur `main` : 409 `etape_incorrecte`). Après Valider, l'étape passe à Répondre.
   - Rouge sans la correction.
2. **Sans base, les mondes au hasard.** Ceux de D-187 passent `curseursVus: new Map()` : ils n'essaient jamais un curseur net.
   - À ajouter : des curseurs nets au hasard, des ouvertures, puis des changements (entrée dans un cercle, départ, réponse enregistrée tard), avec et sans places.
   - Ce qui doit tenir : une manche pas encore ouverte a le même état avec ou sans curseurs ; une manche « cartes » s'ouvre toujours avec au moins une carte ; aucun auteur de carte n'a de carte écrite dans une autre de mes manches.
3. **La correction retirée exprès** (sans le filtre d'avant le choix) : les tests 1 et 2 passent au rouge, et le test de B1 reste vert.

**Coût** : quelques lignes, environ 1 jour (0,5 à 1,5), tests et revue de code compris, relectures non comptées. Pas de migration, pas de nouvelle fabrication de l'application.

## 3. Compatibilité avec D-187

**Compatible. D-187 retire déjà la cause en marche normale.**
- Avec les places, un proche dont la carte est écrite dans A a sa place dans A. Elle est écrite à l'ouverture pendant le délai, ou par le calcul via `ceQuiEstEcrit` (correctifs 0004 et 0009). Il sort donc de B avant le choix (`aSaPlaceIci`, correctif 0002).
- Les l. 632-639 de l'ouverture ne changent dans aucun des dix correctifs. Le filtre d'après le choix (l. 291) y reste comme garde-fou.
- **Il reste deux trous** : le chemin dégradé (places refusées deux fois, « servies comme avant D-187 »), et `main` tant que D-187 n'est pas fusionné.

**Faut-il la construire au-dessus de D-187 ? Oui.**
- Pendant la relecture d'Apple, aucune version ne part (D-181 point 6, D-102 point 2), et D-187 attend aussi (D-187 point 7). Une correction à part sur `main` ne ferait rien gagner.
- Le cas ne peut pas arriver avant les premiers curseurs nets, en février : pas d'urgence.
- La correction touche `composer` et le calcul des places, que D-187 réécrit. Sur `main`, il faudrait recaler les dix correctifs et refaire leurs revues.
- Elle dépend de la correction de B1, qui est en cours.

**Je recommande** un commit à part, sur la base de D-187, après B1, fusionné juste après D-187. On peut l'inclure dans sa fusion si la passe de Cohérence et du Vérificateur n'a pas commencé. La correction de l'interface (`43d3d28c`) reste utile pour le deuxième cas. Avec celle-ci, les trois demandes de plus à chaque retour au premier plan disparaissent pour le troisième.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Appliquées** : la lettre de la règle 8 (« les réponses possibles ») ; D-187 point 2, étendu au chemin dégradé. La phrase « servies comme avant D-187 » est à retoucher dans `jeu/DECISIONS-TECHNIQUES.md` et dans la note du LISEZ-MOI de `attente/depart-en-journee-correction/`.
- **Tenues** : D-011 ; D-065 point 1 (ratifié par D-069) ; D-052 ; la règle 19, lecture A (D-010) ; R3 ; §3 (une fois par jour, cité par D-187) ; D-181 point 6, D-102 point 2 et D-187 point 7 (le moment). D-126 point 5 e ne s'applique pas.
- **D-187 point 8** : la correction convient aux deux options du QCM. Avec « Ce qu'elle n'a pas vu », un proche dont la carte est écrite a été vu : il n'est jamais servi dans le nouveau cercle.
- **Ce qu'on devine** change par rapport au code dans l'état rare : délégable, avec une ligne au porteur jointe à celle de D-187.

## Limites

- **Rien n'est reproduit.** L'exemple est construit à la lecture ; les chances de 1 sur 8 et 1 sur 2 sont lues dans `cartes.ts` et `tirage.ts`.
- **La branche de D-187 n'est pas lue telle quelle** : aucun worktree ici. J'ai lu les dix correctifs gardés dans `attente/`. Je n'ai pas vu l'état de la correction de B1.
- **« Aucun curseur net aujourd'hui »** est déduit de la règle 17 et du premier jour (D-182). Je ne l'ai vérifié ni dans la base (D-048) ni dans le calendrier des textes, que je n'ouvre pas. Un joueur qui aurait des réponses plus anciennes que le premier jour changerait la date.
- **« Répondre inaccessible »** est lu, pas essayé. Le rapport de Front-end cite Le Cercle et Moi, pas Répondre : c'est à lui de confirmer.
- **La fréquence n'est pas mesurée.** Les mondes au hasard élargis (test 2) la donneraient. Rien à essayer avec de vraies personnes. Après D-187 et les premiers curseurs nets, surveiller la ligne du journal proposée.
- **Lecture partielle des sources.** Faute de temps, je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md` : D-187, D-102, D-181, D-182 et D-183, et les règles 8, 17 et 18 de `regles.md`. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers :
- jeu/src/serveur/routes/deviner.ts (l. 254-294, 624-639)
- jeu/src/regles/cartes.ts (l. 83-138, 187-210, 264-306)
- jeu/src/serveur/routes/aujourdhui.ts (l. 62-80)
- jeu/public/ecrans/aujourdhui.js (l. 268-273)
- jeu/src/serveur/portrait-du-joueur.ts (l. 55-75)
- docs/etape-6/attente/depart-en-journee-correction/0002-D-187-le-moteur-la-place-du-jour-en-entr-e-de-la-r-p.patch
- docs/etape-6/attente/depart-en-journee-correction/0004-D-187-le-branchement-les-places-du-jour-crites-et-lu.patch
- docs/etape-6/attente/depart-en-journee-correction/0009-D-part-en-journ-e-les-premi-res-secondes-apr-s-18h-D.patch
