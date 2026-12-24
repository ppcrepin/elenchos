<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 7 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, de `51c6259` (exclu) à `d4c25b5`, onze commits. Rien n'est commité ni poussé. La copie est propre sur `d4c25b5`.

## Verdict

**OK avec corrections.** Rien ne bloque cette phase.

- Les constats 1 à 4 et les remarques 6, 8, 9 et 12 de la phase 6 sont corrigés, et leurs tests mordent.
- La remarque 5 est corrigée dans le code, mais son test ne mord plus sur `d4c25b5`.
- Les cinq réponses d'UX sont construites comme UX les a écrites.
- Quatre corrections sont à faire. La plus grave n'est pas de cette phase : sur Rejoindre et sur l'écran du compte, serveur injoignable, l'application envoie des centaines de demandes par seconde, sans fin. Le même code est sur la branche de mise en ligne.

## Les vérifications

Toutes sur `d4c25b5`.

| Vérification | Résultat |
|---|---|
| Types, configuration du serveur | code 0, 0 erreur |
| Types, configuration de l'interface | code 0, 0 erreur |
| `controle`, sortie dans un fichier, code lu directement | code 0, « Contrôle : OK » |
| `build` | code 0, 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Tests des règles | 105 sur 105 |
| Socle, base jetable au port 55032 | 794 sur 794, 175 s |
| Suite du navigateur entière, d'une traite, au premier plan, avec la base | 546 sur 546, 0 annulé, 574 s |

La base jetable est arrêtée et son dossier effacé.

## Les contre-épreuves et les sondes

Chaque garde a été retirée seule, les tests du sujet lancés, puis le fichier rendu à l'identique (`git status` vérifié après chaque essai).

| Garde retirée | Résultat |
|---|---|
| `defiAffiche` : l'instant d'arrivée au lieu de la demande | Détecté, 4 échecs (les deux chemins) |
| `finirRejoindre` : la fin connue non datée | Détecté, 2 échecs |
| `conclureLeDefiDuLien` : sans sa date posée avant le relevé | Détecté, 3 échecs |
| **Ouverture de Rejoindre : tout refus compté comme un arrêt (remarque 5)** | **Non détecté, 49 sur 49. Rejoué trois fois, et sous une seconde forme** |
| Lien retouché : sans relevé des cercles | Détecté, 2 échecs |
| Fin dite par un écran, non marquée « à redire » | Détecté, 1 échec |
| Condition « au moins un cercle » remise | Détecté, 10 échecs |
| « Lien échu » au premier texte : N13 comme avant | Détecté, 2 échecs |
| « Déjà membre » ne conclut rien | Détecté, 1 échec (le relevé figé) |
| **`lienDejaRejoint`, seconde branche (un lien déjà conclu)** | **Non détecté, 49 sur 49** |
| L'ancien texte de « déjà membre » | Détecté, 5 échecs, dont la mesure à 360 × 640 |
| 5.1 de « Créer » montre la phrase | Détecté, 1 échec |
| Les deux phrases ensemble sur 5.1 | Détecté, 1 échec |
| Répondre montre aussi la phrase vue sur 5.1 | Détecté, 1 échec |
| L'écran vide retiré (« Bientôt ici » revient) | Détecté, 5 échecs |
| L'ancienne règle de la main | Détecté, 4 échecs |
| `choisirCercle` sans sa correction (remarque 12) | Détecté, 1 échec |
| `svh` : le piège dans le raccourci `padding` | Détecté |
| `svh` retiré de `.corps.seul`, au-dessus du seuil, puis dessous | Détecté, deux fois |
| `svh` avec `var(` hors de `@supports` | Détecté |
| `svh` : la paire simple hors de `@supports` | Détecté |

| Sonde | Résultat |
|---|---|
| Phase 6 : un état demandé pendant « Rejoindre », arrivé après | Ni ligne du défi ni phrase, sur les deux chemins |
| Phase 6 : `GET /api/cercles` retardé de 150 ms dans le test de « Changer » | Le test passe, trois fois sur trois |
| Phase 6 : refus passager, rejoint, l'invitant part, le lien retouché | Sans phrase |
| La même, relevé des cercles figé, la garde de la remarque 5 retirée | **La phrase sort à tort** : un test au relevé figé mordrait |
| Phase 6 : le relevé de l'ouverture encore en route à l'arrêt | Répondre sans phrase ; rien au retour du relevé ; rien au lien retouché |
| À l'arrêt, l'état répond, Aujourd'hui non | Les onglets seuls, aucun mot, aucun bandeau. Une seule demande, pas de boucle. L'onglet retouché redemande une fois. Au retour du serveur, la phrase sort, la main sur le titre |
| **À l'ouverture du jeu, Aujourd'hui muet, en erreur 500, ou « trop de demandes »** | **Le même écran vide, sans un mot, dans les trois cas** |
| Répondre avec la phrase : l'ordre dans la page | La phrase à 12 px du haut, le titre à 66 px. La main est sur le titre |
| **Rejoindre, `GET /api/rejoindre` injoignable** | **244 demandes en 1 s, 803 en 3 s, sans pause ni fin** |
| **L'écran du compte, `GET /api/compte` injoignable** | **384 demandes en 1 s, 1 177 en 3 s** |
| **Un compte sans cercle rejoint ; l'état demandé pendant « Rejoindre » arrive en dernier** | **L'écran reste sur « Nomme ton cercle », jusqu'à l'état suivant** |
| 5.1 avec la phrase, clavier ouvert, aux trois tailles | Rien ne défile ; titre, phrase et champ restent visibles, pendant la frappe aussi |

## Les réponses aux neuf points

### 1. La revue de la phase 6

- **Constat 1** : corrigé. C'est l'instant de la demande qui compte. Trois contre-épreuves mordent. Mais seul le défi est protégé : le reste de l'état en retard s'affiche encore (constat 2 ci-dessous).
- **Constat 2** (`svh`) : corrigé. Cinq contre-épreuves mordent, dont les deux qui passaient à la phase 6.
- **Constat 3** : corrigé. Les deux faux serveurs répondent « déjà membre », et le commentaire est juste. L'ordre du vrai serveur est lu dans sa fonction : « déjà membre » passe avant « servi », puis « échu ».
- **Constat 4** : corrigé. La sonde des 150 ms passe.
- **Remarque 5** : le code est juste. Son test ne le protège plus (constat 4 ci-dessous).
- **Remarque 6** : remplacée par la réponse d'UX, construite (point 3).
- **Remarque 8** : écrite dans les limites, rejouée (point 5).
- **Remarque 9** : le commentaire est corrigé et dit vrai.
- **Remarque 12** : corrigée. Le test mord sans retard ajouté.

### 2. Les réponses d'UX

- **« Déjà membre »** : le texte est celui d'UX, au caractère près. Pour un lien suivi, « déjà membre » compte comme une entrée : le défi se conclut sans phrase, ni tout de suite ni au lien retouché. Testé, avec et sans relevé figé.
- **L'écran vide et ses trois conditions** : tenues.
  - Il est vraiment vide : les onglets, un corps sans mot, marqué occupé.
  - La main va au titre du premier écran qui a du contenu.
  - Le test regarde chaque dessin, sur quatre chemins.
- **Aucune phrase si un cercle est nouveau au lien retouché** : tenu. Le relevé coupé se tait aussi.
- **Pas de N13 pour un lien suivi échu au premier texte** : tenu. N13 reste pour le joueur provisoire, et 5.14 pour « déjà servi ».
- **La phrase sur 5.1** : tenue sur chaque point d'UX. Elle est sous le titre, passe avant « Tu n'es plus dans aucun cercle… », reste pendant la frappe, ne se montre jamais sur le 5.1 de « Créer », et rien n'est gardé pour Répondre.
- **Un écart, que l'auteur signale** : UX attendait le bandeau « Un défi à la fois » ; un compte ne le voit pas (point 4).

### 3. Le premier dessin

- « Bientôt ici… » ne se dessine plus pendant la demande. Il reste pour un serveur qui ne sert pas Aujourd'hui.
- **L'état répond, pas Aujourd'hui : à corriger, sans bloquer.**
  - L'écran vide reste sans mot ni bandeau. Le joueur ne voit que les onglets, et croit à une panne.
  - Cela dépasse le défi arrêté : toute ouverture du jeu où Aujourd'hui échoue donne cet écran. Avant cette phase, c'était « Bientôt ici ».
  - Rien n'est perdu : la phrase sort dès qu'Aujourd'hui répond.
- **L'ordre de lecture de Répondre : oui, VoiceOver manque la phrase.**
  - La main se pose sur le titre, et la lecture descend. La phrase est au-dessus.
  - Elle part au premier geste : un joueur de VoiceOver ne l'entend sans doute jamais.
  - C'est déduit de la page et de la main, pas écouté.
  - La place de la phrase date d'avant cette phase. Sur 5.1, UX l'a mise sous le titre pour cette raison même.
  - Cela revient à UX, puis à Front-end. Deux pistes, sans mot nouveau : poser la main sur la phrase quand elle est là, ou la rattacher au titre comme sa description.

### 4. Les doutes d'UX joués par l'auteur

Aucun ne bloque. Je n'ai rien construit. Les deux premiers ne sont pas rejoués contre le vrai serveur : je les ai vérifiés en lisant son code.

- **Le défi de 7 jours ouvert : gravité faible.**
  - 5.14 donne une cause fausse (« a déjà servi »), mais le conseil est juste et l'invitant est encore là.
  - Le serveur répond de même pour un lien pris par un autre et pour un lien lié au joueur lui-même.
  - Le téléphone peut les distinguer sans donnée nouvelle : il sait si la première réponse est passée.
  - À UX de choisir entre N13 et la phrase, puis au lot 7 écrans.
- **L'invitant dont le lien est pris : gravité faible, mais le cas sera fréquent.**
  - Un invitant touche volontiers son lien « pour voir », et un lien pris est le cas normal.
  - Il lit « Demande à Thomas… » avec son propre nom.
  - À UX pour l'écran voulu, puis à Back-end : le serveur sait que le joueur est l'invitant. Ce correctif-là toucherait une fonction de la base, donc une migration, dans le lot 7 serveur.
- **« Un défi à la fois » sans bandeau : gravité très faible.**
  - Rien de faux ne s'affiche. La ligne « Défi de Paul à finir › » dit l'essentiel.
  - À UX : confirmer que la ligne suffit, et corriger son avis, qui supposait le bandeau.

### 5. La remarque 8

**Oui, acceptable.**
- Rejoué : Répondre sans phrase, et rien au lien retouché.
- C'est la règle déjà décidée : un silence, jamais une phrase fausse.
- Le cas réel est plutôt un premier relevé qui échoue, puis un arrêt avant Rejoindre. Il est rare.
- Amélioration possible, non nécessaire : refaire le relevé au texte suivant s'il manque encore.

### 6. La porte web

**Non, ce n'est pas un défaut qui bloque la porte web.**
- L'écran dit vrai, ne nomme personne, et son bouton « Continuer » ramène un joueur connecté au jeu.
- C'est ce que voit déjà un joueur de l'application après une relance, limite acceptée.
- Proposition : ne rien construire, et garder la ligne dans les limites.
- Si UX veut mieux un jour, sans rien garder sur l'appareil : une variante du texte pour un joueur déjà connecté (« Ce lien ne marche plus. Ton jeu continue. »). Ce serait un mot nouveau, donc sa décision.
- Garder la trace côté serveur est une donnée de plus, voie déjà écartée.
- Reste à vérifier sur un vrai Android que le lien recharge bien la page.

### 7. Aucun défilement

Les mesures de l'auteur sont refaites et retrouvées au pixel près.

| Écran | Contenu | Budget | Clavier ouvert : champ | Clavier ouvert : bouton |
|---|---|---|---|---|
| 5.1 avec la phrase, 375 × 667, barre d'état de 20 px | 282 px | 559 px | 131 à 175, fenêtre de 407 | 351 à 399 |
| 5.1, 360 × 640 | 282 px | 552 px | 111 à 155, fenêtre de 380 | 324 à 372 |
| 5.1, 360 × 780 | 282 px | 692 px | 111 à 155, fenêtre de 520 | 464 à 512 |
| « Déjà membre », 360 × 640, nom de 60 caractères | 238 px | 552 px | | bas du bouton à 632 sur 640 |

- Mêmes chiffres après « Quitter ».
- Ma sonde ajoute : clavier ouvert, ni le corps ni la page ne défilent ; le titre (12 à 46) et la phrase (56 à 79) restent visibles.
- Réserve : le clavier est simulé par une fenêtre plus basse. Un vrai iPhone ne réduit pas toujours la page.

### 8. Les vérifications

Tout passe (tableau plus haut). Deux contre-épreuves ne mordent pas : la remarque 5, et une branche de `lienDejaRejoint`.

### 9. Ce que l'auteur n'a pas vu

- **Sa limite « Rejoindre, serveur injoignable » est bien une boucle de demandes sans fin.**
  - Mesuré : 244 demandes par seconde, tant que le serveur ne répond pas.
  - L'écran du compte fait de même : 384 par seconde.
  - Cause : l'échec remet l'écran « à charger », et chaque dessin relance la demande.
  - Les Réglages ont la garde qui manque ici (`memoire.avis === null`).
  - Le même code est sur `origin/mise-en-ligne` et `origin/main`, tels que cette copie les connaît (23 et 24 décembre). Lu là-bas, mesuré ici seulement.
- **`finirLesAnnonces` : rien ne gêne la fusion.**
  - La correction du lot 7 serveur est dans cette copie (`a51b9ac`). Elle touche `finirLesAnnonces` et `dessinerMiroirBilan`.
  - Cette phase touche l'import, `dessinerNommer` et `choisirCercle` : aucun recouvrement.
  - `b.cercle.id`, dont la correction a besoin, existe dans le contrat des deux branches.
  - `tests/navigateur/cercles.test.ts` n'est modifié que du côté serveur.
  - À regarder à la fusion : la main se pose désormais une fois par nom d'écran. Si deux miroirs se suivent sous le même nom, le titre du second ne la reçoit pas. L'ancienne règle faisait de même. Lu, non joué.
  - Je n'ai pas tenté la fusion.
- Les constats 2, 3 et 4 ci-dessous.

## Les constats

### Bloquant

Aucun dans cette phase.

### À corriger

**1. Une boucle de demandes sans fin, sur Rejoindre et sur l'écran du compte.** Antérieur à cette phase, mais sans doute en ligne : à traiter à part, et d'abord.
- Lieu : `jeu/public/ecrans/compte.js`, `chargerRejoindre` (l. 452) avec `dessinerRejoindre` (l. 665) ; `chargerLeCompte` (l. 243) avec `assurerLeCompte` (l. 254).
- Ce qui arrive : sans réseau, le téléphone envoie des centaines de demandes par seconde. Si le serveur est en panne, chaque téléphone ouvert sur ces écrans le frappe d'autant.
- Au retour du serveur, Rejoindre se charge, mais garde « Elenchos ne répond pas… » à l'écran.
- Correction proposée : ne pas remettre « à charger » sur un échec. Garder l'avis, avec « Réessayer », comme l'écran du lien ; ou la garde des Réglages. Effacer l'avis au chargement réussi. Un test qui compte les demandes.
- À vérifier tout de suite : la version en ligne.

**2. Un état en retard affiche encore le reste de son contenu.**
- Lieu : `jeu/public/app.js`, `actualiser` ; `compte.js`, `defiAffiche`.
- Ce qui arrive : un compte sans cercle rejoint. Si l'état demandé pendant « Rejoindre » arrive en dernier, l'écran reste sur « Nomme ton cercle ». Le joueur vient d'entrer, et on lui demande de créer un cercle.
- Même rareté que le constat 1 de la phase 6. La correction retenue ne cachait que le défi.
- Correction proposée : dans `actualiser`, ignorer une réponse dont la demande est partie avant celle de l'état déjà rangé. C'était la seconde piste de la phase 6. Un test avec un compte sans cercle.

**3. Aujourd'hui en échec : un écran vide, sans un mot.**
- Lieu : `jeu/public/ecrans/aujourdhui.js`, `ongletAujourdhui` (l. 170) et `ranger`.
- Ce qui arrive : à l'arrêt du défi comme à toute ouverture du jeu, si Aujourd'hui ne répond pas ou répond une erreur, le joueur ne voit que les onglets.
- Correction proposée : sur un échec, montrer le message du réseau déjà écrit (« Elenchos ne répond pas pour l'instant… ») avec « Réessayer ». L'écran vide reste pour la seule attente. La place du message est à confirmer par UX.
- De même, lu et non joué : le cercle choisi dans « Tes cercles », si sa demande échoue, laisse l'onglet Le Cercle vide.

**4. Le test de la remarque 5 ne mord plus.**
- Lieu : `jeu/tests/navigateur/defi-arrete-lien.test.ts`, « l'ouverture de Rejoindre refusée pour "trop de demandes" ».
- Ce qui arrive : la garde retirée, il passe. Le relevé du lien retouché, ajouté ensuite, voit le cercle rejoint et tait la phrase.
- Le tableau de l'auteur dit « 1 sur 1 » : vrai au commit de la remarque, plus sur `d4c25b5`.
- Correction proposée : jouer ce test avec le relevé figé (`figer: true`). Ma sonde montre qu'il mord alors.

### Remarques

**5. VoiceOver ne lit pas la phrase sur Répondre** (point 3). À UX, puis Front-end.

**6. La seconde branche de `lienDejaRejoint` n'a pas de test.** Elle sert peu : le relevé tait déjà la phrase dans presque tous ses cas. La tester, ou la retirer.

**7. « Nomme ton cercle » passe un instant après « Rejoindre », pour un compte sans cercle**, même sans désordre. Le premier dessin se fait avec l'état d'avant. Vu dans la sonde. Antérieur à cette phase ; à dire à UX.

**8. Les trois doutes d'UX** (point 4) : à UX. Le deuxième demandera une migration, dans le lot 7 serveur.

**9. Le cercle choisi passe par un écran vide** dans l'onglet Le Cercle. L'auteur le signale à UX ; je confirme que c'est à lui dire.

**10. Le rapport de l'auteur donne 486 s pour la suite du navigateur ; j'ai mesuré 574 s.** La marge sous dix minutes est mince pour un passage au premier plan.

## Ce qui n'a pas été vérifié

- Rien sur un vrai téléphone. VoiceOver n'est pas écouté. Pas de passe WebKit.
- Les sujets de cette phase sur la porte web : non rejoués.
- Les doutes d'UX contre le vrai serveur : je n'ai pas refait la sonde de l'auteur. J'ai lu l'ordre des réponses dans `routes/entree.ts` et dans la migration 0009.
- La boucle de demandes dans la version en ligne : lue dans les branches de cette copie, pas mesurée.
- La fusion avec le lot 7 serveur : non tentée.
- Les variantes de contre-épreuves de l'auteur que je n'ai pas refaites à l'identique : « l'arrêt daté lui aussi », « "déjà servi" traité comme un arrêt », « tout lien échu traité comme suivi », « "déjà membre" lu comme un arrêt ».

Quatre gestes de ma part, sans effet sur la copie :
- Ma première commande est restée bloquée sur le démarrage de la base, puis est passée à l'arrière-plan. J'ai arrêté mon propre processus et tout relancé au premier plan. La base avait démarré normalement.
- J'ai listé une fois le dossier `docs/etape-6/rapports/` pour trouver l'avis aux cinq réponses. Ce n'était pas `docs/` en entier, mais je le signale.
- J'ai lu, par `git`, des branches présentes dans cette copie (`origin/mise-en-ligne`, `a51b9ac`). Aucune autre copie n'est touchée.
- Mes sondes sont restées dans mon dossier de travail, jamais dans la copie. Sorties et scripts : `(scratchpad de la session) revue-lot7ep7/`.

## Migration : non

Cette phase ne touche ni au serveur ni à la base.

Renvois : D-112 ; D-120 points 8 et 9 ; revue de la phase 6, constats 1 à 4 et remarques 5, 6, 8, 9, 12 ; avis d'UX `deja-membre-premier-dessin-ux.md` (questions 1 à 4) et `defi-arrete-lien-cinq-questions-ux.md` (questions 1 à 5).
