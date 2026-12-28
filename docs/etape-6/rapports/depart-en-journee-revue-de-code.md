<!-- Revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la revue de code

**Verdict : OK avec corrections.** Le défaut est fermé à la lecture du code et aucun constat n'est bloquant, mais cinq points sont à corriger avant la fusion, surtout des tests manquants sur le partant et sur l'ouverture directe d'une manche.

Je n'ai rien lancé ni modifié : tout ce qui suit vient de la lecture du diff et des sources de la copie `.claude/worktrees/agent-a3a475c18f7932cfa`. Les chiffres de tests (515, 1 499) sont ceux de l'auteur, non revérifiés.

## Réponses aux huit questions

1. **Le défaut est-il fermé ? Oui, à la lecture.**
   - Effets a, b, c, le partant, l'entrée, le retour le même jour : je n'ai trouvé aucun chemin où une réponse déjà vue revient, ni où un visage change de manche.
   - Le mécanisme tient en une ligne : un proche placé n'est possible et proposable que dans sa place (`jeu/src/regles/cartes.ts:281-283`, appliqué en 313 et 324).
   - Le partant : sa place quittée n'existe plus, donc ses lignes valent « nulle part » (`jeu/src/serveur/routes/deviner.ts:236-239`). S'il revient, sa place est neuve et rien ne revient.
   - Un proche revenu le même jour est arrivé « aujourd'hui », donc filtré.
   - Aucun visage ne trahit une absence de réponse : le jour d'une entrée, tout proche déjà placé est écarté du nouveau cercle, qu'il ait répondu ou non.
   - Il reste deux fenêtres étroites : constats A3 et M1.
2. **Sans places, le résultat d'avant ? Oui, mais pas par le test que le rapport cite.** Voir A4.
3. **Migration 0023 : saine.**
   - Lecture limitée à ses propres lignes ; ajout limité à ses lignes, au jour en cours, à ses proches et à ses places ; ni modification ni effacement par le jeu ; le ménage seul efface.
   - Deux clés étrangères en cascade, avec un index sur `proche_id`. La cascade passe malgré `FORCE ROW LEVEL SECURITY`, car les contrôles d'intégrité de Postgres y échappent ; le test « Tout effacer » le confirme dans les deux modes.
   - `0015-departs.sql` n'est pas dans le diff. Je n'ai pas recalculé son empreinte.
   - L'ancien serveur qui redémarre : décrit honnêtement au 6.4. Voir M3.
4. **Heure de pointe : acceptable aujourd'hui.** Aucun interblocage établi. Voir M2 et M5.
5. **Les neuf écarts : justes, sauf deux.** L'écart 5 a une justification qui ne tient pas (A1) ; l'écart 3 est à compléter (A3).
   - Écart 1 : sans effet sur la règle.
   - Écart 2 : sensé, il précise bien D-187 point 7.
   - Écart 4 : conforme à D-052.
   - Écart 6 : une cascade est par définition dans la même transaction.
   - Écarts 7, 8, 9 : rien à redire.
6. **Les tests peuvent-ils échouer ?** Oui pour le cœur (le test rouge, l'entrée), non pour quatre mutations : A1, A2, A3.
7. **`emporter.ts` : conforme.**
   - `place_id` est lu mais jamais écrit dans le fichier : il sert seulement à retrouver le nom du cercle (`jeu/src/serveur/emporter.ts:350-363`).
   - La requête est filtrée par `joueur_id` et la règle de lecture le redouble (`:271-273`).
   - Le test vérifie l'absence de tout identifiant dans le fichier entier.
   - Une réserve de mots : A5.
8. **Portrait : non touché.** Aucun fichier du portrait, ni `regles.md`, ni `produit.md`, ni `public/` dans la liste des 26 fichiers du diff.

## Constats

### Bloquant
Aucun.

### À corriger avant la fusion

**A1. Le partant et le retour ne sont testés que dans le moteur, alors que la partie propre au serveur n'y est pas.**
- Où : `jeu/src/serveur/routes/deviner.ts:239` (`cercleDeMaPlace.get(l.place) ?? null`).
- Mutation non détectée : si une ligne dont la place n'existe plus était ignorée au lieu de valoir « nulle part », le proche redeviendrait « sans place ». La règle 3 le replacerait ailleurs : le défaut reviendrait pour le partant.
- Le test du moteur simule ce `null` à la main (`jeu/tests/regles/places-du-jour.test.ts`, « le partant »). Le seul départ de Marie par la vraie route vérifie le fichier, pas les cartes.
- L'écart 5 dit qu'un retour « demanderait tout le défi d'entrée ». Or le même fichier de test entre déjà des membres par une ligne en base (aide `entrer`, `jeu/tests/socle/places-du-jour.test.ts`).
- À ajouter, par la vraie route :
  - Marie quitte « Amis » après sa première lecture ; « Famille » ne sert ni ne propose Hugo.
  - Marie revient dans « Amis » le même jour : rien.
  - Hugo quitte puis revient : rien.

**A2. L'écriture des places à l'ouverture d'une manche et au geste n'est couverte par aucun test.**
- Où : `deviner.ts:867` (ouverture) et `:796` (geste).
- Dans tous les tests, un `GET /api/aujourdhui` précède l'ouverture. Remplacer `lireEtPlacer` par `lireJournee` à ces deux endroits ne ferait rien échouer.
- Or c'est le seul rempart d'un client qui ouvre sans relire Aujourd'hui.
- À ajouter : une ouverture comme toute première demande du jour, puis un départ, puis l'autre manche.

**A3. Une écriture refusée est avalée sans trace et sans seconde tentative.**
- Où : `deviner.ts:371-388`.
- À l'ouverture : si l'ajout échoue (un proche d'un autre cercle efface son compte à cet instant), la manche se tire sans aucune place écrite. Jusqu'à la demande suivante, seule l'ancienne garde protège, et elle tombe si l'auteur de la carte part, puisque sa carte est effacée. La fenêtre est très étroite, mais c'est exactement le défaut.
- Le code 42501 est aussi celui d'un refus de la règle d'ajout. Un refus systématique (une erreur future dans la règle) rendrait le défaut en silence, tous les tests de route restant verts. Je n'ai trouvé aucun état légitime qui le déclenche aujourd'hui.
- Correction proposée : une seconde tentative après la relecture (la journée relue voit le départ, l'ajout passera), et une ligne de journal sobre (événement et code, sans identifiant).
- Test à ajouter : retirer le `catch` ne fait rien échouer aujourd'hui.

**A4. Le test des 400 mondes ne prouve pas « le résultat d'avant ».**
- Il compare le nouveau code à lui-même : sans places, avec une liste vide, avec ses propres places. Il prouve qu'une journée rejouée avec ses places revient identique, pas qu'elle égale celle de l'ancien code.
- La vraie preuve est ailleurs, et elle tient :
  - les attentes de `journees.test.ts`, écrites depuis `regles.md`, sont inchangées (le diff n'y ajoute que des lignes) ;
  - les tests existants de Deviner passent sans retouche ;
  - le remaniement est mécanique : sans `places`, le filtre est l'identité, les clés de tirage sont les mêmes (`cartes.ts:300-337`).
- À corriger : la phrase du rapport, celle de l'en-tête du test et celle du message de commit. Pas le code.

**A5. Deux textes inexacts.**
- La phrase d'en-tête du fichier (`emporter.ts`, `ENTETE`) dit « combien de tes proches le jeu te propose ». Après le départ d'un proche, sa ligne reste jusqu'à 18h : le compte dépasse alors le nombre de visages proposés. Le test e de Juridique ne tient que sans départ. À faire passer à UX et Juridique avec la relecture déjà prévue.
- `jeu/src/base/LISEZMOI.md` (ligne 0023) et l'en-tête de la migration listent ce qui échoue si un ancien serveur redémarre, sans les gestes de Deviner. Le 6.4 de `DECISIONS-TECHNIQUES.md` est complet. À aligner tant que 0023 peut encore être réécrite.

### Mineur

**M1. À 18h00 pile, une réponse à l'heure pas encore écrite (déduit du code, non testé).**
- Une réponse arrivée à 17:59:59 s'écrit un instant après 18h (`jeu/src/serveur/eveil.ts:46-48` le dit pour le retard). Une première lecture à 18:00:00 peut ne pas la voir.
- Le proche est alors placé comme s'il n'avait pas répondu. Il reste servi dans sa place, mais pas forcément dans le cercle que la règle 3 aurait choisi : une manche peut rester vide.
- S'il est partagé et qu'aucune manche n'a de cartes à cet instant, il vaut « nulle part » et sa réponse n'est pas servie de la journée. Avant D-187, le calcul suivant rattrapait.
- Option : ne pas écrire de places pendant les premières secondes après 18h. Cela touche le moment où la journée se fixe (D-187 point 4 a) : à trancher par Back-end et Game design, pas ici.

**M2. Coût par lecture d'Aujourd'hui.**
- Où : `jeu/src/serveur/routes/aujourdhui.ts`, fonction `traiter`.
- La transaction d'écriture existait déjà à partir de 18h11 ; elle est nouvelle de 18h00 à 18h11.
- Le vrai surcoût est permanent : une lecture de la journée en plus, environ 7 requêtes, soit de l'ordre de 5 à 10 ms et une connexion tenue deux fois plus longtemps. Non mesuré.
- Sans effet à la taille actuelle ; à mesurer avant 100 000 joueurs, comme D-187 le dit.

**M3. Un ancien serveur qui redémarre met maintenant en panne l'écran principal.**
- Aujourd'hui tombe en erreur 500 pour tous jusqu'au redémarrage du nouveau.
- C'est la convention déjà suivie pour les versions des textes, et c'est documenté.
- L'autre école : dégrader vers l'ancien calcul et alerter. Je recommande de garder la panne franche : un défaut qui revient en silence est pire, et les mises en ligne n'ont pas lieu à 18h.

**M4. Une lecture pendant un départ.**
- La lecture d'Aujourd'hui ne prend pas le verrou du cercle. Une première lecture simultanée à un départ peut placer le partant dans le cercle qu'il quitte.
- Sa carte est alors perdue pour la journée sans avoir été vue. Rien n'est révélé ; cela équivaut à un départ juste après la lecture.

**M5. Verrous.**
- Les lignes sont privées au joueur et écrites dans un ordre fixe : deux appareils ne s'interbloquent pas.
- Les contrôles de clé étrangère prennent des verrous partagés sur `joueur` : un « Tout effacer » attend, puis emporte les lignes.
- À la première lecture après 18h11, la transaction tient les lignes d'éveil non validées quelques millisecondes de plus qu'avant, ce qui retarde d'autant un départ du même cercle.
- Je n'ai pas pu exclure par la seule lecture un interblocage à trois (lecture, « Tout effacer », éveil). Postgres le détecterait et rendrait une erreur, sans rien corrompre.

**M6. Tests de limites absents.**
- Le ménage à 18h pile (l'auteur le dit).
- La règle d'ajout pour un jour futur : seul un jour passé est refusé dans le test ; retirer la borne haute passerait.
- Effet c par la vraie route.
- Cercle réveillé et clé changée en journée (l'auteur le dit).

## Décisions antérieures touchées

- **D-187** : la revue confirme les points 1, 2, 5 et 6. Le point 5 dit que « sans places, il doit rendre le résultat d'aujourd'hui : c'est le premier test de la liste » ; le test construit prouve autre chose (A4). M1 touche le point 4 a si l'option est retenue.
- **D-052**, **D-011** (première et troisième exception), **D-065 point 1** : tenus.
- **D-043** et CONTRAT.md partie 3 : tenus, rien ne se calcule à 18h pile ; M1 en est une conséquence.
- **D-126 point 5 e** : ne joue pas, le portrait n'est pas touché.
- **P-26, P-36** : tenus dans `emporter.ts` ; A5 pour les mots.
- **D-082, D-009** : aucune question au porteur ne sort de cette revue.

## Limites

- Lecture seule : aucune mutation n'a été réellement jouée. Les « mutations non détectées » sont déduites de la lecture des tests.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, seulement D-187 et ce que le code cite ; le budget de 30 minutes ne le permettait pas. Cohérence doit couvrir le reste.
- Je n'ai lu ni la conception de l'auteur ni l'avis de Juridique : leurs exigences sont prises telles que D-187 point 6 et le rapport les résument.
- Je n'ai pas lu en entier `monde-au-hasard.ts`, `eveil.ts`, ni les routes « Quitter » et « Tout effacer ». M5 repose sur leurs en-têtes.
- À observer avec de vraies personnes : l'écran « Rien à deviner dans ce cercle aujourd'hui » le jour d'une entrée (relecture d'UX déjà due), et la fréquence réelle de M1 un soir de rendez-vous.

Fichiers (sous `.claude/worktrees/agent-a3a475c18f7932cfa/`) :
- `jeu/src/regles/cartes.ts`
- `jeu/src/serveur/routes/deviner.ts`
- `jeu/src/serveur/routes/aujourdhui.ts`
- `jeu/src/serveur/emporter.ts`
- `jeu/src/base/migrations/0023-places-du-jour.sql`
- `jeu/src/base/LISEZMOI.md`
- `jeu/tests/regles/places-du-jour.test.ts`
- `jeu/tests/socle/places-du-jour.test.ts`
- `jeu/tests/socle/depart-en-journee.test.ts`
