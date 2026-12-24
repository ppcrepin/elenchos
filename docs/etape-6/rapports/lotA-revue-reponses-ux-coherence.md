<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : les réponses d'UX à la revue du lot A

Ce rapport remplace celui que j'ai rendu juste avant. Il relit les deux rapports d'UX. La partie A porte sur le premier (`lotA-revue-reponses-ux.md`), la partie B sur le second (`derniers-defilements-ux.md`). Là où le second change une de mes conclusions sur le premier, je le dis.

## VERDICT : compatible avec réserves, pour les deux

Aucune ligne rouge (§9) n'est touchée. Aucune règle du jeu ne change sur le fond. Rien ne relève de ce que D-102 point 3 garde au porteur.

Les réserves :
- des décisions et des textes touchés sans que les livrables le disent ;
- les deux rapports se contredisent sur le hors-ligne de Deviner, et le premier est déjà parti à la construction ;
- une erreur attribuée à D-116 que je ne retrouve pas dans D-116 ;
- deux chiffres à reprendre ;
- une liste d'exceptions au porteur à compléter.

---

## Partie A. Le premier rapport : les huit questions

### 1. La ligne du défi retirée de Deviner : est-ce tout ? Est-ce dit assez clairement ?

Ce n'est pas tout. D-117 point 3 a et 3 b sont bien nommés. Il manque quatre choses.

- **D-117 point 3 d, non signalé.** Source : « Si le défi s'arrête pendant qu'il est ouvert (un geste refusé) : retour sur Aujourd'hui, avec cette ligne. » Si Aujourd'hui s'ouvre sur Deviner, la ligne n'y est plus.
- **D-117 point 3 a, la mesure, non signalé.** Source : « À mesurer sur l'écran du lot A, sur Deviner, Répondre et l'attente ». Deviner sort de cette mesure.
- **`docs/etape-6/mots-etape2.md`, partie 5, non signalé.** Source : « Écran : Aujourd'hui, en haut », sans exception pour Deviner.
- **D-116 point 2 g est touché, pas modifié.** Le livrable écrit « la dernière phrase de D-116, point 2 g ». Ce n'est pas la dernière phrase du point, et elle ne nomme aucun écran : « La ligne du défi de D-117 (point 3 a) se place en conséquence ». Seul D-117 dit « Deviner, Répondre et l'attente ».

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
  - `jeu/CONTRAT.md`, 2.8 (l. 329) : `GET /api/aujourdhui` donne « le bandeau « Tu as rejoint {nom}. », une fois », quelle que soit l'étape.
  - `mots-etape2.md`, 6 a : « bouton « Rejoindre » → Aujourd'hui, avec le bandeau « Tu as rejoint {cercle}. » », « repris de la maquette 1.12 (D-014) ».
- **Le choix d'UX revient à la maquette** : 1.12 est un écran de Répondre. D-014 tient.
- **Un point pour la construction.** Si le serveur ne donne le bandeau qu'une fois et que l'écran est Deviner, il faut le garder jusqu'à Répondre. UX le dit pour « créé », pas pour « rejoint ». Or l'application ne garde rien hors de la mémoire du script (CONTRAT, P-11) : fermée entre Deviner et Répondre, elle perd le bandeau.
- **« Ton cercle {nom} est créé. »** : je ne le trouve dans aucune source ouverte. Hors sources pour moi ; UX le lit dans le code.

Correction, mot pour mot :

> - Le bandeau « Tu as rejoint {nom}. » : aucune décision du journal ne le place sur Deviner. Touche la lettre de `jeu/CONTRAT.md`, 2.8 (« une fois » se lit « une fois affiché, sur Répondre ou l'attente ») et de `mots-etape2.md`, 6 a. Revient à la maquette 1.12 (D-014), qui est un écran de Répondre.

### 3. Les visages en cinq colonnes : D-014 (2.1, 5.8)

Touché dans le dessin seulement, et le livrable le dit. Rien d'autre n'est modifié, à trois conditions à écrire.

- **L'ordre d'arrivée reste** (règle 8). Le livrable ne le dit pas.
- **D-024 tient** : « chaque visage une fois », le visage posé ailleurs reste grisé.
- **E7 (D-030) tient** : le pseudo reste unique ; la coupe au milieu est une règle d'affichage nouvelle. Hypothèse raisonnable, hors sources.

Manque : « élargit l'exception à D-022 pour le dessin de ces écrans », et D-011 tenu par des captures. Je n'ai pas ouvert la maquette 2.1.

### 4. Hors ligne, le message dans la ligne d'avis (point 2 e)

**Le second rapport remplace ce point pour Deviner** (partie B, point 3). Ce qui suit vaut pour les écrans où la ligne d'avis reste retenue : la raison de Répondre et celle du défi.

- **N18 : touché, et plus que ce que dit le livrable.**
  - Signalé : le deuxième tiret (« bandeau en haut, tant que dure la coupure »).
  - Non signalé : le quatrième tiret, « le réseau est là, mais le jeu ne répond pas (même bandeau) ». Aucun des deux rapports ne dit où va ce second bandeau sur ces écrans.
  - Non signalé : la dernière ligne de N18, à tenir : « lu par VoiceOver dès qu'il apparaît ; il ne cache jamais le bouton principal ».
  - À aligner : CONTRAT l. 146 (« sinon bandeau ») et `contenu-test.md` l. 299.
- **D-115 point 10 : tient.** La ligne garde sa place et ses 21 px, si le message tient sur une ligne (46 signes, non mesuré).
- **D-116 point 1 b : l'ordre tient, la justification de sa coupe tombe sur ces écrans.** Source : la ligne « ne dit plus « pas de connexion », que le bandeau du haut dit déjà ». Sur la raison de Répondre et du défi, il n'y a plus de bandeau en haut.
- **Citation inexacte.** Le livrable cite « à trancher à part ». La source dit : « La mise en page de ce cas sera tranchée à part. »
- **Statut.** Proposé par UX seul. La Direction artistique ne l'a pas vu.

### 5. Le titre de « Ton avis ? » sur deux lignes

- **D-114 point 7 le laissait ouvert** : « Ne décide pas les autres choix de la maquette d'Aujourd'hui […] : ils auront leur entrée. »
- **Il n'a pas été décidé depuis.** D-115 point 4 fixe les mots des trois écrans et ne dit rien du titre sur l'avis. D-115 point 5 : « Ne décide aucun autre choix de cette maquette ». D-116 point 2, de a à h : rien.
- **Aucune décision n'est modifiée.** La formule juste, celle de D-116 point 1 a : « Revient sur un choix de la seconde maquette d'Aujourd'hui, qui n'était pas décidé. »
- **Le défi** : à garder au statut « à mesurer ».

Limite : j'ai lu D-115 point 4 en partie (l. 1090 à 1099).

### 6. La garde de 600 ms sur « Valider » et « Passer »

- **La règle 9 tient** : après 0,6 s, une manche intacte se valide toujours.
- **D-052 tient. D-116 point 1 b tient** : le bouton ne bouge pas. **D-114 point 2 tient.**
- **D-115 point 6** (« caché, jamais grisé ») ne vaut que pour les gestes de page. Non touché.
- **La garde de la carte d'accord n'est dans aucune entrée du journal.** D-118 sera la première à l'écrire : valeur et portée.
- **Hors sources, à vérifier.** « Une passe ne se défait pas » : le code le dit (`deviner.js`, l. 13 : « pour de bon »). La règle 9 dit seulement : « Avant Valider, la manche est un brouillon gardé à chaque geste. » Je ne trouve pas la règle écrite. À faire voir par Game design.

### 7. Le cas sans solution : est-il bien formulé pour le porteur ?

Pas encore.

- **Contradiction interne.** Le tableau dit « 23, sans solution ». Le texte dit « il reste entre 9 et 23 px », sans dire si c'est un dépassement.
- **Écart avec la revue.** La revue mesure « un troisième cercle sans rien à deviner ». UX écrit « un autre cercle ». Deux cercles ou trois ? À faire dire par la construction.
- **D-112 point 2 n'est pas passé en entier.** Trois remèdes « dans cet ordre » : resserrer, couper des mots, répartir. Le livrable ne dit pas pourquoi répartir ne vaut pas ici (D-117 point 1 d : « répartir avant toute exception »).
- **Ce n'est pas la seule exception possible.** D-112 point 3 les veut « une par une ». La liste à jour est en partie B, points 5 et 6.
- **Les mots ne se lisent pas sans connaître le projet** (D-082) : « pire cas », « la cachée », « la frise », des numéros de décision.

Correction, mot pour mot, du paragraphe du livrable :

> **Le cas sans solution.** Il faut trois conditions le même jour : un cercle de sept personnes ou plus, des raisons longues, et [un autre / un troisième : à confirmer] cercle sans rien à deviner. L'écran dépasse alors de 9 à 23 px sur l'iPhone SE, selon la réponse affichée. Calculé, non mesuré. Resserrer et couper des mots ne suffisent plus. Répartir sur un écran de plus : [raison d'UX à écrire]. Ce cas sera présenté au porteur comme exception (D-112, point 3) si la mesure le confirme, avec les autres exceptions restantes, une par une.

Pour le message au porteur, une base, à faire relire par UX :

> Un écran peut encore défiler un peu, sur le plus petit iPhone. Il faut trois choses le même jour : un cercle d'au moins sept personnes, des raisons longues, et un autre de vos cercles sans rien à deviner. L'écran dépasse alors d'une ligne environ. Le bouton reste visible. Pour l'éviter, il faudrait retirer une ligne utile de l'écran. Nous ne le recommandons pas.

« Le bouton reste visible » est à vérifier avant l'envoi : D-112 point 1 l'exige.

### 8. La contrainte nouvelle pour Contenu

- **Statut : une demande d'UX.** Contenu ne l'a pas vue.
- **Elle précise D-034**, sans la modifier. Elle ne va pas dans `regles.md` : la règle 7 est une règle du jeu.
- **Où l'inscrire** : dans le document de la chaîne des textes qui porte les plafonds de longueur (cités « C5 » par D-117 point 1 d) et les contrôles C26 et C27. Je ne l'ai pas ouvert : il est sans doute sous `jeu/textes/`. C'est à Contenu de dire le fichier.
- **Elle n'est pas vérifiable telle quelle** : aucun nombre. UX estime « environ 25 signes » visibles. Contenu doit fixer le seuil.
- **Les textes déjà écrits** (D-077, D-081) n'ont pas été contrôlés contre elle.

### Autres constats sur le premier rapport

- **Date.** L'en-tête des deux livrables est daté du 23 décembre ; la revue est du 24.
- **Vocabulaire.**
  - « Les bandeaux d'arrivée » : dans le CONTRAT (l. 155), « le bandeau d'arrivée (1.10) » est l'annonce qu'un proche est entré. Écrire « le bandeau « Tu as rejoint {nom}. » ».
  - « C'est une réponse cachée », pour « Aucune de ces raisons » sous le pli : se confond avec la « raison cachée » de la règle 11. Écrire « c'est un choix qu'on ne verrait plus ».
  - « Raison » : conforme à D-034 et à `regles.md`.
- **« C'était déjà le cas avant ce lot »** : le lot A a construit cet écran. Écrire « avant cette revue ».
- **« L'écran provisoire »** (2 b) : terme introuvable dans les sources ouvertes.
- **Trois indicateurs nouveaux**, dont un compté par cercle. Hors sources. À passer par Juridique avant toute construction ; D-118 ne les décide pas. Je n'ai pas relu la liste fermée des usages (D-042 point 2).
- **Les chiffres** sont cohérents avec la revue et l'erratum.

---

## Partie B. Le second rapport : « Les derniers défilements »

### Point 1. « et {n} autres », et l'erreur reconnue

- **La règle précise D-116 point 2 g, sans le modifier.** Source : « Au-delà de quatre noms : « Hugo, Inès, Paul et 3 autres ont déjà joué. » » La seconde règle (un seul nom, puis « et {n} autres », si la phrase passe à trois lignes) s'y ajoute. Le livrable le dit.
- **E10 tient** : le premier nom garde l'ordre, et rien ne dit qui n'a pas joué.
- **Portée à signaler.** Le livrable l'étend à « Famille · … » dans les cercles de trois ou plus. C'est au-delà du cas mesuré (aucun cercle de trois). Compatible, mais à écrire dans D-118.
- **L'erreur « il reste 14 px » n'est pas dans D-116.** UX écrit : « D-116 (point 2 g) reprend mon estimation, « deux lignes, il reste 14 px ». » Je ne la trouve pas. D-116 point 2 g dit seulement : « Gain calculé, non mesuré : 30 px libres à deux comme à trois cercles. » Les « 14 px avec de longs pseudos » sont dans le rapport du second tour (« UX attendait 30 px […] et 14 px avec de longs pseudos »), donc dans le rapport d'UX `quatre-derniers-defilements-ux.md`.

Correction, mot pour mot :

> - **Erreur de ma part, à corriger** dans `quatre-derniers-defilements-ux.md`, partie 1 : « deux lignes, il reste 14 px » était faux. D-116 (point 2 g) ne reprend pas ce chiffre ; il dit « 30 px libres à deux comme à trois cercles », qui tient (37 px mesurés, 29 après l'erratum). Sa phrase « aucune exception à présenter si la mesure le confirme » ne tient qu'avec la coupe de ce point.

### Point 2. La phrase de Chrome en 53 signes

- **Modifie bien la lettre de D-116 point 2 g, et le dit.** Trois passages de ce point sont touchés, le livrable n'en nomme que deux :
  - la phrase de l'attente dans Chrome ;
  - la même phrase sous la bascule des Réglages (nommée) ;
  - non nommé : « la phrase de l'iPhone avec « téléphone » » et « dans Chrome, « Ton téléphone va te demander ton accord. » aussi [mot pour mot] ». Ce ne sera plus vrai : l'iPhone garde « te », Chrome le perd.
- **D-117 point 2 d** « s'aligne sur ces mots » : à aligner aussi. Non signalé.
- **Contrat 2.13** : D-116 dit qu'il « annonce encore cette phrase ». À vérifier à l'alignement.
- **Le message au porteur de D-116** (« Sur le téléphone de votre père, elle dit « Ton téléphone ». ») reste vrai.
- **La condition du Vérificateur** : je ne l'ai pas retrouvée dans `verificateur-d116-d117.md` ni dans sa contre-relecture. Je ne peux pas la confirmer mot pour mot. Les chiffres, eux, sont bien ceux du second tour : 15 et 33 px en 360 × 640.
- **« À dire au porteur après coup (D-102) »** : conforme à D-102 point 1.
- **Les calculs** se recoupent (15 → 5 libres ; −33 → −13 → +8 ; 4 → 24).

Correction, mot pour mot, pour « Décisions antérieures touchées » :

> - **Modifie la lettre de D-116, point 2 g** : dans Chrome, « Pas de relance. Ton téléphone va te demander ton accord. » devient « Pas de relance. Ton téléphone va demander ton accord. », sur l'attente et sous la bascule des Réglages. La phrase de Chrome n'est plus celle de l'iPhone « avec « téléphone » ». **D-117, point 2 d** s'aligne. À dire au porteur après coup (D-102, point 1).

### Point 3. Hors ligne : la rangée de l'en-tête sur Aujourd'hui, la ligne d'avis ailleurs

- **Contradiction entre les deux rapports, à lever avant tout.** Le premier (2 e) met le message de Deviner dans la ligne d'avis. Le second le met dans la rangée de l'en-tête. Le second écrit « C'est le point 2 e de mon premier rapport » pour le seul point b, et ne dit nulle part qu'il remplace 2 e pour Deviner. Or 2 e est déjà parti à la construction.

Correction, mot pour mot, en tête du point 3 :

> Ce point remplace le point 2 e de mon premier rapport pour Deviner : le message y prend la rangée de l'en-tête, pas la ligne d'avis. Le point 2 e reste pour la raison de Répondre et celle du défi.

- **N18 : touché, signalé.** Reste non dit, comme dans le premier rapport : le quatrième tiret (« même bandeau » quand le jeu ne répond pas). Prend-il aussi la rangée de l'en-tête ? Et la dernière ligne de N18 (« lu par VoiceOver dès qu'il apparaît ») est à tenir : un titre caché à l'œil et un message à sa place, c'est deux lectures à ordonner.
- **E3 (D-030) : touché, signalé.** Le livrable justifie « Revoir » (« on ne perd rien d'utile »). Il ne dit rien de « Finir la révélation › », caché aussi. Même raison sans doute ; à écrire.
- **D-116 point 2 g : touché, signalé** (« passent dans la ligne de l'en-tête, à droite, sur Deviner, Répondre et l'attente »). Touche aussi D-014 pour le titre « Aujourd'hui · {jour} », non signalé.
- **D-115 point 10 : tient.** La ligne garde sa place ; elle gagne un usage.
- **D-116 point 1 b : mieux tenu que par le premier rapport.** Sur Deviner, le haut dit de nouveau « pas de connexion » : la justification de la coupe (« que le bandeau du haut dit déjà ») tient. Elle tombe encore sur les écrans de passage (point b).
- **Trois places pour un même message** : l'en-tête sur Aujourd'hui, la ligne d'avis sur les écrans de passage, le bandeau ailleurs (Le Cercle, Moi). Le premier rapport nommait ce coût ; le second ne le redit pas.
- **Statut juste** : « ni dessinée ni mesurée », « le dessin revient à la Direction artistique et au Front-end », « il faut vérifier que les écrans du défi ont bien une ligne d'avis ».
- **Un chiffre à reprendre.** « Le texte de Répondre, le plus chargé : de −25 / −47 à 12 / 11 (avec « Revoir » corrigé) ». Sur l'iPhone SE, −25 + 37 = 12 sans la correction de « Revoir » ; en 360 × 640, −47 + 37 = −10, et il faut la correction pour arriver à 11. Les deux colonnes ne sont pas calculées de la même façon.
- **La phrase d'exception est inexacte.** « de 2 à 52 px » : 52 px vient de 360 × 640, sous le minimum de D-112, et le cas le plus fort de cette taille est 69 px. Sur l'iPhone SE, le second tour mesure de 2 à 44 px.

Correction, mot pour mot :

> **Si cette mise en page n'est pas retenue : exception à présenter au porteur.** « Sans réseau, le bandeau qui le dit fait défiler les écrans les plus chargés, de 2 à 44 px sur le plus petit iPhone. »

Correction, mot pour mot, pour « Décisions antérieures touchées » :

> - **Modifie N18** (CONTRAT, partie 11), deuxième tiret : sur Deviner, le texte de Répondre et l'attente, le message prend la rangée de l'en-tête ; sur les écrans de passage, la ligne d'avis. Le quatrième tiret suit la même règle [à confirmer par UX]. **Touche E3 (D-030) et D-116, point 2 g** : « Revoir la révélation › » et « Finir la révélation › » sont cachés tant que dure la coupure. **Touche D-014** : le titre « Aujourd'hui · {jour} » est caché à l'œil pendant la coupure. **D-115, point 10 tient.** **D-116, point 1 b** : sa justification tient sur Aujourd'hui, pas sur les écrans de passage.

### Point 4. Les mots d'`injoignable`

- **Modifie N18, quatrième tiret, non signalé.** Source : « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » Le livrable dit « mots nouveaux », pas « modifie N18 ».
- **Remplace la proposition du premier rapport** (« Réessaie plus tard. »), et le dit. Les mots retenus par l'orchestrateur sont donc ceux-ci, plus les premiers.
- **Statut juste** : « à relire », « à faire passer par le circuit ».
- 48 signes : compte vérifié. « Une ligne » : déduit, non mesuré.

Correction, mot pour mot :

> - **`COMMUN.reseau.injoignable`** : « Elenchos ne répond pas. Réessaie dans un moment. » **Modifie N18, quatrième tiret** (« Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. »). Mots nouveaux, à faire passer par le circuit.

### Point 5. La marge de 24 px non tenue, sans défilement

- **Compatible avec D-116 point 1 b**, qui acceptait déjà « 3 à 13 px libres, sous la marge de 24 px ».
- **D-115 point 10** : lecture raisonnable. La marge sert à une ligne d'avis ; ici la ligne a déjà sa place.
- **D-117 point 6 n'est pas touché**, mais il traite l'inverse sur Moi et Le Cercle : « le vérificateur d'écran aurait refusé ces écrans ». Le garde-fou refusera donc Deviner aussi, sauf écart connu inscrit. À écrire dans D-118 : c'est un écart connu, nommé, pas un oubli.
- **La condition « vérifier sur un vrai iPhone SE »** : l'équipe n'en a pas (Chromium seulement, dit par la revue). Si la vérification passe par le téléphone du porteur, c'est une demande au porteur : à dire.
- **Statut de l'exception** : « sous condition », correct. Même réserve qu'en A.7 : D-112 point 2 demande de dire pourquoi répartir ne vaut pas.

### Point 6. Le Compte avec l'e-mail

- **Fidèle à D-117 (« Ne décide pas »)** : l'option A, « environ 97 px », D-049 point 2 touché, « on le dirait au porteur ».
- **Statut inexact.** « Rien à faire dans la 1.0 ». Or D-117 écrit : « D-110 point 1 met la connexion par e-mail avant la sortie : ce dépassement devient donc une condition de son allumage. »

Correction, mot pour mot :

> **Rien à faire tant que la voie e-mail est éteinte. Le jour où elle s'allume, avant la sortie (D-110, point 1), l'option A, déjà recommandée.**

### Les exceptions à présenter au porteur : la liste à jour

Le second rapport écrit : « aucune si les points 1 à 4 sont retenus. Il y en a trois sous condition ». Il en manque.

- Le cas sans solution du premier rapport (Deviner, un cercle de sept ou plus, raisons longues, un cercle sans rien à deviner : 9 à 23 px). Le second rapport ne le reprend pas. Il reste dû, sous la condition de la mesure.
- Les états en 360 × 640 avec six visages ou plus, que le premier rapport promet de « dire au porteur avec l'exception ».
- Les trois du second rapport : le hors-ligne si le point 3 n'est pas retenu ; le pire cas de Deviner et de la raison du défi si un vrai iPhone SE défile ; le Compte avec l'e-mail sans l'option A.

Correction, mot pour mot :

> - **Exceptions à présenter au porteur (D-112, point 3)**, toutes sous condition, une par une : le cas sans solution de mon premier rapport, si la mesure le confirme ; le hors-ligne, si le point 3 n'est pas retenu ; le pire cas de Deviner et de la raison du défi, si un vrai iPhone SE défile ; le Compte avec l'e-mail, sans l'option A. À dire avec elles : les états qui défilent encore en 360 × 640.

---

## Ce qui doit entrer dans D-118 (« décidé par délégation », D-102 point 1, renversable)

1. **La garde de 0,6 s** sur « Valider » et « Passer » : valeur, grisé ordinaire, trois déclencheurs. Première entrée du journal pour cette garde. Tiennent : règle 9, D-052, D-114 point 2, D-116 point 1 b. Écartée et nommée : « Valider » inactif tant que rien n'est posé.
2. **La ligne du défi et « Ton défi s'arrête là… » quittent Deviner.** Modifie D-117 points 3 a, 3 b et 3 d. Touche D-116 point 2 g et `mots-etape2.md`, partie 5.
3. **« Tu as rejoint {nom}. » attend Répondre.** Touche CONTRAT 2.8 et `mots-etape2.md` 6 a. La garde jusqu'à l'affichage reste à régler (P-11).
4. **Les visages en cinq colonnes, noms coupés.** Touche D-014 (2.1, 5.8). L'ordre d'arrivée reste ; D-024 et E7 tiennent.
5. **Hors ligne** : la rangée de l'en-tête sur Deviner, le texte de Répondre et l'attente ; la ligne d'avis sur les écrans de passage. Modifie N18, deuxième tiret (et le quatrième, à confirmer). Touche E3, D-116 points 2 g et 1 b, D-014. D-115 point 10 tient. Remplace le point 2 e du premier rapport pour Deviner. Proposé par UX seul ; ni dessiné ni mesuré ; Juridique à consulter (P-41).
6. **« Revoir la révélation › »** en marge négative : dessin seul.
7. **Le titre de « Ton avis ? » sur deux lignes** : revient sur un choix non décidé de la seconde maquette. Le défi : à mesurer.
8. **L'ordre de coupe de la ligne du haut de Deviner** : précise D-116 point 2 e.
9. **`moinsDeTrois`** : mots gardés.
10. **« et {n} autres »** dès que « déjà joué » passerait à trois lignes, sur toutes les lignes « déjà joué » : précise D-116 point 2 g. E10 tient.
11. **La phrase de Chrome en 53 signes** : modifie la lettre de D-116 point 2 g ; D-117 point 2 d s'aligne. À dire au porteur après coup.
12. **La marge de 24 px non tenue sur le pire cas de Deviner et de la raison du défi** : écart connu, nommé ; D-117 point 6 n'est pas touché.
13. **« Pour tous »** : élargissent l'exception à D-022, après D-038, D-104, D-106, D-114 et D-116 ; D-011 tenu par des captures et le retour offert ; tout est calculé, rien n'est mesuré.
14. **Ne décide pas** : les mots d'`injoignable` (« Réessaie dans un moment. », qui modifient N18, quatrième tiret) ; la contrainte pour Contenu ; les indicateurs ; les exceptions à D-112 ; le Compte avec l'e-mail (D-117, « Ne décide pas »).
15. **À aligner** : `jeu/CONTRAT.md` (2.8, 2.13, l. 146, N18), `mots-etape2.md` (parties 5 et 6 a), `contenu-test.md` (l. 299), `jeu/web/textes-web.js`, `quatre-derniers-defilements-ux.md` (les 14 px), le message au porteur de D-116 (« Un cas restera sans doute : sans aucun réseau… »).
16. **État** : le premier rapport est parti à la construction avec le point 2 e pour Deviner, que le second remplace : à corriger auprès de la construction. Aucun avis de la Direction artistique, du Front-end, de Game design ni de Contenu.

## Limites et doutes

- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, comme mon rôle le demande. J'ai lu D-014, D-022, D-024, D-102, D-112 à D-114, D-116 points 1 et 2, D-117 points 1 et 3 et un extrait de son « Ne décide pas », des extraits de D-115 (points 4 à 6, 9 et 10), `regles.md` en entier, le §9 du projet, et des passages ciblés du CONTRAT et de `mots-etape2.md`. Une décision hors de ces passages peut m'avoir échappé.
- **E3** : je n'ai pas lu son texte d'origine ; je le connais par D-116 et `mots-etape2.md`.
- **La condition du Vérificateur sur la phrase de Chrome** : non retrouvée, donc non confirmée.
- **Un écart à la consigne** : j'ai vérifié par un `Glob` que `jeu/textes/FORMAT.md` existe. Je ne l'ai ni ouvert ni fouillé.
- **Recherches ciblées**, pas sur `docs/` en entier : quatre fichiers nommés (`produit.md`, `onboarding.md`, `vision.md`, `projet.md`), `mots-jeu-entier.md`, et les deux rapports du Vérificateur sur D-116 et D-117.
- **Le code** : j'ai lu `jeu/public/ecrans/deviner.js` dans le dépôt principal, pas dans la copie du lot A.
- **Maquettes non ouvertes.**
- **À tester avec de vraies personnes** : les questions d'UX tiennent. J'ajoute : après Deviner, le joueur qui vient de rejoindre un cercle voit-il encore le bandeau comme une confirmation ?
- Aucun dossier `a-ne-pas-ouvrir` ouvert, aucun fichier modifié.

Fichiers cités :
- docs/etape-6/rapports/lotA-revue-reponses-ux.md
- docs/etape-6/rapports/derniers-defilements-ux.md
- docs/etape-6/rapports/lotA-revue-code.md
- docs/etape-6/rapports/lotA-tour2-construit.md
- docs/decisions.md
- docs/etape-6/regles.md
- docs/etape-6/mots-etape2.md
- jeu/CONTRAT.md
- docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md
- docs/etape-6/rapports/verificateur-d116-d117.md
- jeu/public/ecrans/deviner.js
