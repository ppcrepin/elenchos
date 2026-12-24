<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : les réponses d'UX à la revue du lot A

## VERDICT : compatible avec réserves

Aucune ligne rouge (§9) n'est touchée. Aucune règle du jeu ne change sur le fond. Rien ne relève de ce que D-102 point 3 garde au porteur.

Les réserves : quatre décisions ou textes touchés sans que le livrable le dise, une contradiction interne sur le cas sans solution, et une exception au porteur qui n'est pas complète.

## Les huit questions

### 1. La ligne du défi retirée de Deviner : est-ce tout ? Est-ce dit assez clairement ?

Ce n'est pas tout. D-117 point 3 a et 3 b sont bien nommés. Il manque quatre choses.

- **D-117 point 3 d, non signalé.** Source : « Si le défi s'arrête pendant qu'il est ouvert (un geste refusé) : retour sur Aujourd'hui, avec cette ligne. » Si Aujourd'hui s'ouvre sur Deviner, la ligne n'y est plus.
- **D-117 point 3 a, la mesure, non signalé.** Source : « À mesurer sur l'écran du lot A, sur Deviner, Répondre et l'attente ». Deviner sort de cette mesure.
- **`docs/etape-6/mots-etape2.md`, partie 5, non signalé.** Source : « Écran : Aujourd'hui, en haut », quand `Etat.defi` n'est pas nul, sans exception pour Deviner.
- **D-116 point 2 g est touché, pas modifié.** Le livrable écrit « la dernière phrase de D-116, point 2 g ». Ce n'est pas la dernière phrase du point, et elle ne nomme aucun écran pour la ligne du défi : « La ligne du défi de D-117 (point 3 a) se place en conséquence ». Seul D-117 dit « Deviner, Répondre et l'attente ».

Correction, mot pour mot, pour « Décisions antérieures touchées », constat 2 :

> - **Modifie D-117, point 3 a** (« Elle y est sur Deviner, Répondre et l'attente ») : la ligne du défi et la ligne « Ton défi s'arrête là… » ne sont plus sur Deviner. Sa mesure ne porte plus que sur Répondre et l'attente.
> - **Modifie D-117, point 3 b** : « la première fois qu'Aujourd'hui s'affiche après l'arrêt » devient « la première fois que Répondre ou l'attente s'affiche après l'arrêt ».
> - **Modifie D-117, point 3 d** : si le défi s'arrête pendant qu'il est ouvert et qu'Aujourd'hui est sur Deviner, la ligne attend Répondre.
> - **Touche** D-116, point 2 g (la phrase « La ligne du défi de D-117 (point 3 a) se place en conséquence » se lit pour Répondre et l'attente) et `mots-etape2.md`, partie 5 (« Écran : Aujourd'hui, en haut »).
> - **Élargit l'exception à D-022** pour le dessin de Deviner, après D-114 et D-116. D-011 est tenu par des captures et le retour offert.

Sur la clarté : la section finale le dit, mais le point 2 b du corps n'écrit pas « modifie ». À ajouter en tête de 2 b : « Modifie D-117, points 3 a, 3 b et 3 d. »

### 2. Les bandeaux « Tu as rejoint {nom}. » et « Ton cercle {nom} est créé. »

- **Aucune entrée du journal ne les place sur Deviner.** « Tu as rejoint » n'apparaît nulle part dans `docs/decisions.md`.
- **Deux textes sont pourtant touchés dans leur lettre, non signalés.**
  - `jeu/CONTRAT.md`, 2.8 (l. 329) : `GET /api/aujourdhui` donne « le bandeau « Tu as rejoint {nom}. », une fois », quelle que soit l'étape, Deviner comprise.
  - `mots-etape2.md`, 6 a : « bouton « Rejoindre » → Aujourd'hui, avec le bandeau « Tu as rejoint {cercle}. » », et « le bandeau est repris de la maquette 1.12 (D-014) ».
- **Le choix d'UX revient à la maquette** : 1.12 est un écran de Répondre. D-014 tient.
- **Un point pour la construction.** Si le serveur ne donne le bandeau qu'une fois et que ce jour-là l'écran est Deviner, il faut le garder jusqu'à Répondre. UX le dit pour « créé », pas pour « rejoint ». Or l'application ne garde rien hors de la mémoire du script (CONTRAT, P-11) : fermée entre Deviner et Répondre, elle perd le bandeau.
- **« Ton cercle {nom} est créé. »** : je ne le trouve dans aucune source ouverte (journal, CONTRAT, `mots-etape2.md`, `mots-jeu-entier.md`, `produit.md`, `onboarding.md`). Hors sources pour moi ; UX le lit dans le code.

Correction, mot pour mot :

> - Le bandeau « Tu as rejoint {nom}. » : aucune décision du journal ne le place sur Deviner. Touche la lettre de `jeu/CONTRAT.md`, 2.8 (« une fois » se lit « une fois affiché, sur Répondre ou l'attente ») et de `mots-etape2.md`, 6 a. Revient à la maquette 1.12 (D-014), qui est un écran de Répondre.

### 3. Les visages en cinq colonnes : D-014 (2.1, 5.8)

Touché dans le dessin seulement, et le livrable le dit. Rien d'autre n'est modifié, à trois conditions à écrire.

- **L'ordre d'arrivée reste** (règle 8 : « tous les autres membres, dans l'ordre d'arrivée »). Le livrable ne le dit pas.
- **D-024 tient** : « chaque visage une fois », le visage posé ailleurs reste grisé.
- **E7 (D-030) tient** : le pseudo reste unique ; la coupe au milieu est une règle d'affichage nouvelle. Hypothèse raisonnable, hors sources.

Manque : la même formule que D-116 point 1, « élargit l'exception à D-022 pour le dessin de ces écrans », et D-011 tenu par des captures. Je n'ai pas ouvert la maquette 2.1 : je ne sais pas si elle montrait les noms entiers.

### 4. Hors ligne, le message dans la ligne d'avis

- **N18 : touché, et plus que ce que dit le livrable.**
  - Signalé : le deuxième tiret (« bandeau en haut, tant que dure la coupure »).
  - Non signalé : le quatrième tiret, « le réseau est là, mais le jeu ne répond pas (même bandeau) ». Le livrable ne dit pas où va ce second bandeau sur ces écrans. Au constat 6, il le traite comme une « ligne d'erreur », alors que N18 en fait un bandeau.
  - Non signalé : la dernière ligne de N18, à tenir dans la ligne d'avis : « lu par VoiceOver dès qu'il apparaît ; il ne cache jamais le bouton principal ».
  - À aligner aussi : CONTRAT l. 146 (« sinon bandeau ») et `contenu-test.md` l. 299.
- **D-115 point 10 : tient.** La ligne garde sa place et ses 21 px. Condition : le message tient sur une ligne. Il fait 46 signes, moins que les 55 mesurés sur une ligne. Non mesuré.
- **D-116 point 1 b : l'ordre tient, la justification de sa coupe tombe.** Source : la ligne « ne dit plus « pas de connexion », que le bandeau du haut dit déjà ». Sur ces écrans, il n'y a plus de bandeau en haut. UX le reconnaît dans ses limites, mais pas dans les décisions touchées.
- **Citation inexacte.** Le livrable cite « à trancher à part ». La source dit : « La mise en page de ce cas sera tranchée à part. »
- **Statut.** UX écrit que la mise en page « revient au Front-end et à la Direction artistique ». Elle est donc proposée par UX seul. La Direction artistique ne l'a pas vue.

Correction, mot pour mot :

> - Hors ligne : **modifie N18** (CONTRAT, partie 11), deuxième tiret, sur les écrans qui ont une ligne d'avis : le message s'écrit dans cette ligne, plus en haut. Le quatrième tiret (« même bandeau ») suit la même règle sur ces écrans. La dernière ligne de N18 tient : VoiceOver le lit dès qu'il apparaît, et il ne cache jamais le bouton principal. **D-115, point 10 tient.** **Touche D-116, point 1 b** : sa coupe s'appuyait sur « le bandeau du haut » ; quand « Pas encore envoyé… » prend la ligne, plus rien ne dit « pas de connexion ». À faire relire par Juridique (P-41). Proposé par UX ; la Direction artistique et le Front-end ne l'ont pas vu.

### 5. Le titre de « Ton avis ? » sur deux lignes

- **D-114 point 7 le laissait ouvert.** Source : « Ne décide pas les autres choix de la maquette d'Aujourd'hui […] : ils auront leur entrée. » Le titre en rappel n'est pas dans sa parenthèse, mais « les autres choix » le couvre.
- **Il n'a pas été décidé depuis.**
  - D-115 point 4 fixe les mots des trois écrans (« ← Relire le texte », « Ton avis : {position} » et « Changer ») et ne dit rien du titre sur l'écran de l'avis.
  - D-115 point 5 : « Ne décide aucun autre choix de cette maquette ».
  - D-116 point 2, de a à h : rien.
- **Aucune décision n'est donc modifiée.** La formule juste est celle de D-116 point 1 a : « Revient sur un choix de la seconde maquette d'Aujourd'hui, qui n'était pas décidé. »
- **Le défi.** « Même règle sur l'écran d'avis du défi, à mesurer » : à garder au statut « à mesurer ». D-116 point 1 rappelle qu'UX n'a vu aucune capture du défi.

Limite : j'ai lu D-115 point 4 en partie (l. 1090 à 1099), pas en entier.

### 6. La garde de 600 ms sur « Valider » et « Passer »

- **La règle 9 tient.** « Valider enregistre la manche telle qu'elle est » : après 0,6 s, une manche intacte se valide toujours.
- **D-052 tient** : « Valider » fige.
- **D-116 point 1 b tient** : le bouton ne bouge pas, la ligne reste au-dessus.
- **D-114 point 2 tient** : « Valider » est sur la dernière réponse.
- **D-115 point 6** (« caché, jamais grisé ») ne vaut que pour les gestes de page. Non touché.
- **La garde de la carte d'accord n'est dans aucune entrée du journal** : « 0,6 s » n'y figure pas. D-118 sera donc la première à l'écrire : elle doit donner sa valeur et sa portée.
- **Hors sources, à vérifier.** UX écrit « une passe ne se défait pas ». Le code le dit (`deviner.js`, l. 13 : « pour de bon »). La règle 9 dit seulement : « Avant Valider, la manche est un brouillon gardé à chaque geste. » Je ne trouve pas la règle écrite. Hors du brief ; à faire voir par Game design.

### 7. Le cas sans solution : est-il bien formulé pour le porteur ?

Pas encore. Cinq défauts.

- **Contradiction interne.** Le tableau dit « 23, sans solution ». Le texte dit « il reste entre 9 et 23 px », sans dire si c'est un dépassement.
- **Écart avec la revue.** La revue mesure « un troisième cercle sans rien à deviner ». UX écrit « un autre cercle ». Faut-il deux cercles ou trois ? À faire dire par la construction.
- **D-112 point 2 n'est pas passé en entier.** Il impose trois remèdes « dans cet ordre » : resserrer, couper des mots, répartir sur plusieurs écrans. Le livrable ne dit pas pourquoi répartir ne vaut pas ici. D-117 point 1 d le rappelle : « répartir avant toute exception ».
- **Ce n'est pas la seule exception.** D-112 point 3 les veut « une par une ». Restent, d'après les mesures du second tour :
  - hors ligne, les écrans sans ligne d'avis : Répondre, premier écran le plus chargé (−25 px) ; l'attente (−27, −7 et −44 px) ; dans le défi, le pari (−13), la révélation (−6) et la réponse reprise (−2). Le point 2 e ne les traite pas ; je n'ai pas vérifié lesquels ont une ligne d'avis. D-116 point 1 b promettait déjà cette exception au porteur ;
  - l'attente avec trois pseudos de 24 signes (−8 px) ;
  - les états en 360 × 640, que le livrable promet de dire.
- **Les mots ne se lisent pas sans connaître le projet** (D-082) : « pire cas », « la cachée », « la frise », des numéros de décision.

Correction, mot pour mot, du paragraphe du livrable :

> **Le cas sans solution.** Il faut trois conditions le même jour : un cercle de sept personnes ou plus, des raisons longues, et [un autre / un troisième : à confirmer] cercle sans rien à deviner. L'écran dépasse alors de 9 à 23 px sur l'iPhone SE, selon la réponse affichée. Calculé, non mesuré. Resserrer et couper des mots ne suffisent plus. Répartir sur un écran de plus : [raison d'UX à écrire]. Ce cas sera présenté au porteur comme exception (D-112, point 3) si la mesure le confirme, avec les autres exceptions restantes, une par une.

Pour le message au porteur, une base, à faire relire par UX :

> Un écran peut encore défiler un peu, sur le plus petit iPhone. Il faut trois choses le même jour : un cercle d'au moins sept personnes, des raisons longues, et un autre de vos cercles sans rien à deviner. L'écran dépasse alors d'une ligne environ. Le bouton reste visible. Pour l'éviter, il faudrait retirer une ligne utile de l'écran. Nous ne le recommandons pas.

« Le bouton reste visible » est à vérifier avant l'envoi : D-112 point 1 l'exige.

### 8. La contrainte nouvelle pour Contenu

- **Son statut : une demande d'UX.** Contenu ne l'a pas vue. Elle ne s'écrit pas comme une règle acquise.
- **Elle précise D-034** (les quatre raisons), décision du porteur, sans la modifier. Elle ne va pas dans `regles.md` : la règle 7 est une règle du jeu, pas de rédaction.
- **Où l'inscrire** : dans le document de la chaîne des textes qui porte déjà les plafonds de longueur (cités « C5 » par D-117 point 1 d) et les contrôles C26 et C27. Je ne l'ai pas ouvert : il est sans doute sous `jeu/textes/`, où la consigne interdit de chercher. C'est à Contenu de dire le fichier.
- **Elle n'est pas vérifiable telle quelle.** « Ne commencent pas par les mêmes mots » ne donne aucun nombre. UX estime « environ 25 signes » visibles. Contenu doit fixer le seuil.
- **Les textes déjà écrits** (lot de lancement, D-077 et D-081) n'ont pas été contrôlés contre elle. À dire dans D-118.

## Autres constats

- **Date.** L'en-tête du livrable est daté du 23 décembre ; la revue qu'il traite est du 24.
- **Vocabulaire.**
  - « Les bandeaux d'arrivée » : dans le CONTRAT (l. 155), « le bandeau d'arrivée (1.10) » est l'annonce qu'un proche est entré. Écrire « le bandeau « Tu as rejoint {nom}. » ».
  - « C'est une réponse cachée » (point 3), pour « Aucune de ces raisons » sous le pli : le mot se confond avec la « raison cachée » de la règle 11 et la carte cachée. Écrire « c'est un choix qu'on ne verrait plus ».
  - « Raison » : conforme à D-034 et à `regles.md`. Rien à corriger.
- **« C'était déjà le cas avant ce lot »** (les 3 px du pire cas) : le lot A a construit cet écran. Écrire « avant cette revue ».
- **« L'écran provisoire »** (point 2 b) : terme que je ne trouve dans aucune source ouverte.
- **Trois indicateurs nouveaux** (manches validées sans visage, défis lancés, cercles retombés à deux qui retrouvent un troisième membre). Ce sont des mesures sur des gestes ; le troisième compte par cercle. Hors sources. À passer par Juridique avant toute construction ; D-118 ne doit pas les décider. Je n'ai pas relu la liste fermée des usages (D-042 point 2).
- **Les chiffres du livrable** sont cohérents avec la revue et l'erratum : tous les « 3 libres » retombent sur le pire cas corrigé (3 px).

## Ce qui doit entrer dans D-118 (« décidé par délégation », D-102 point 1, renversable)

1. **La garde de 0,6 s** sur « Valider » et sur « Passer » : valeur, grisé ordinaire, trois déclencheurs. Première entrée du journal pour cette garde. Tiennent : règle 9, D-052, D-114 point 2, D-116 point 1 b. Écartée et nommée : « Valider » inactif tant que rien n'est posé.
2. **La ligne du défi et « Ton défi s'arrête là… » quittent Deviner.** Modifie D-117 points 3 a, 3 b et 3 d. Touche D-116 point 2 g et `mots-etape2.md`, partie 5. Ce qu'on perd : le défi ne se voit qu'après Deviner.
3. **« Tu as rejoint {nom}. » attend Répondre.** Touche CONTRAT 2.8 et `mots-etape2.md` 6 a. Revient à la maquette 1.12. La garde jusqu'à l'affichage reste à régler (P-11).
4. **Les visages en cinq colonnes, noms coupés.** Touche D-014 (2.1, 5.8). L'ordre d'arrivée reste ; D-024 et E7 tiennent.
5. **Hors ligne, le message dans la ligne d'avis.** Modifie N18, deuxième et quatrième tirets, sur ces écrans. D-115 point 10 tient. Touche D-116 point 1 b. Proposé par UX seul. Juridique à consulter (P-41).
6. **« Revoir la révélation › »** en marge négative : dessin seul, D-116 point 2 g tient.
7. **Le titre de « Ton avis ? » sur deux lignes** : revient sur un choix non décidé de la seconde maquette. Le défi : à mesurer.
8. **L'ordre de coupe de la ligne du haut de Deviner** : précise D-116 point 2 e.
9. **`moinsDeTrois`** : mots gardés. D-116 point 2 g tient.
10. **« Pour les dix »** : élargissent l'exception à D-022, après D-038, D-104, D-106, D-114 et D-116 ; D-011 tenu par des captures et le retour offert ; tout est calculé, rien n'est mesuré.
11. **Ne décide pas** : les mots nouveaux d'`injoignable` (retenus ; ils modifieraient N18, quatrième tiret) ; la contrainte pour Contenu (demande, seuil à fixer) ; les trois indicateurs ; les exceptions à D-112, présentées au porteur une par une après la mesure.
12. **À aligner** : `jeu/CONTRAT.md` (2.8, l. 146, N18), `mots-etape2.md` (parties 5 et 6 a), `contenu-test.md` (l. 299), le message au porteur de D-116 (« Un cas restera sans doute : sans aucun réseau… »).
13. **État** : envoyé à la construction, en relecture, sans avis de la Direction artistique, du Front-end, de Game design ni de Contenu.

## Limites et doutes

- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, comme mon rôle le demande. J'ai lu D-014, D-022, D-024, D-102, D-112 à D-114, D-116 points 1 et 2, D-117 points 1 et 3, des extraits de D-115 (points 4 à 6, 9 et 10), `regles.md` en entier, le §9 du projet, et des passages ciblés du CONTRAT et de `mots-etape2.md`. Une décision hors de ces passages peut m'avoir échappé.
- **Un écart à la consigne** : j'ai vérifié par un `Glob` que `jeu/textes/FORMAT.md` existe. Je ne l'ai ni ouvert ni fouillé. Aucune autre recherche sous `jeu/textes/`.
- **Recherches ciblées**, pas sur `docs/` en entier : quatre fichiers nommés (`produit.md`, `onboarding.md`, `vision.md`, `projet.md`) et `mots-jeu-entier.md`, pour « Tu as rejoint » et « est créé ».
- **Le code** : j'ai lu `jeu/public/ecrans/deviner.js` dans le dépôt principal, pas dans la copie du lot A.
- **Maquettes non ouvertes** : je ne confirme pas moi-même ce que montrent 2.1 et 1.12.
- **À tester avec de vraies personnes** : les quatre questions d'UX tiennent. J'ajoute : après Deviner, le joueur qui vient de rejoindre un cercle voit-il encore le bandeau comme une confirmation ?
- Aucun dossier `a-ne-pas-ouvrir` ouvert, aucun fichier modifié.

Fichiers cités :
- docs/etape-6/rapports/lotA-revue-reponses-ux.md
- docs/etape-6/rapports/lotA-revue-code.md
- docs/etape-6/rapports/lotA-tour2-construit.md
- docs/decisions.md
- docs/etape-6/regles.md
- docs/etape-6/mots-etape2.md
- jeu/CONTRAT.md
- docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md
- jeu/public/ecrans/deviner.js
