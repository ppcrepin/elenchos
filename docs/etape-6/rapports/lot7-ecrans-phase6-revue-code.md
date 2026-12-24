<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 6 : la revue de code

Branche `lot-7-ecrans`, de `db57034` (exclu) à `51c6259`, sept commits. Rien n'a été commité ni poussé. La copie est propre sur `51c6259`.

## Verdict

**OK avec corrections.**

- Les constats 1 à 4 et les remarques 5, 6, 7 et 13 sont traités.
- Toutes mes contre-épreuves sur le code sont détectées.
- Deux trous restent dans le test de `svh`.
- J'ai trouvé un ordre de réponses qui fait sortir la phrase après un défi rejoint. Il est rare.
- Le cas « rejoint ailleurs, puis 5.14 » n'existe pas contre le vrai serveur. Les faux serveurs des tests le fabriquent.
- La cause du test de « Changer » est trouvée et reproduite.
- Rien n'est bloquant.

## Les vérifications

Toutes sur `51c6259`.

| Vérification | Résultat |
|---|---|
| Types, configuration du serveur | 0 erreur |
| Types, configuration de l'interface | 0 erreur |
| `controle` | code 0, « Contrôle : OK » |
| `build` | code 0, 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur, 28 fichiers, d'une traite, avec la base | 516 sur 516, 0 annulé, 479 s |
| Socle entier, base jetable au port 55026 | 794 sur 794 |
| `reglages.test.ts`, cinq fois de suite | 24 sur 24, cinq fois |

La base jetable est arrêtée et son dossier effacé.

## Les contre-épreuves et les sondes

Chaque fichier touché a été remis à l'identique. Le fichier de sondes est retiré.

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| `defiAffiche` sans son garde | Détecté, 11 échecs, dont « rejoint ici » |
| La mémoire des liens gardée à la fin de la session | Détecté, 1 échec : « Me déconnecter », puis une autre personne |
| La phrase due, sans l'oubli de l'étape gardée | Détecté, 10 échecs |
| Sans la condition « au moins un cercle » | Détecté, 1 échec : le compte sans cercle |
| Le lien retouché, la phrase non redite | Détecté, 1 échec |
| N13 au premier texte non retenu | Détecté, 1 échec |
| Le cercle nouveau ignoré | Détecté, 1 échec : rejoint sur un autre appareil |
| « Inconnu » non intercepté pour le défi en cours | Détecté, 5 échecs |
| Sans le relevé au chargement de Rejoindre | Détecté, 1 échec |
| La réponse perdue lue comme un arrêt | Détecté, 1 échec : le relevé figé |
| La simple paire de lignes sur `#secours` | Détecté, 1 échec |
| **Le même piège écrit dans le raccourci `padding` de `#secours`** | **Non détecté, 70 sur 70** |
| **`svh` retiré de `.corps.seul` au-dessus du seuil** | **Non détecté, 70 sur 70** |
| `.corps` resserré à 9 px | Détecté, 1 échec |
| L'espace de la rangée à 8 px | Détecté, 13 échecs, dont les quatre de la rangée des 5 secondes |
| La garde `typeof` retirée | Détecté, 1 échec |
| La marque de la carte qui relit l'état | Détecté, 1 échec |
| « Dernier cercle » lu sur les Réglages chargés | Détecté, 1 échec |
| Les cercles restants lus sur les Réglages chargés | Détecté, 1 échec |
| Sonde, vrai serveur : le lien rouvert par celui qui vient de rejoindre | Il répond « déjà membre », pas « déjà servi » |
| Sonde : rejoint ailleurs pendant le défi, puis « Texte suivant », serveur fidèle | « Tu es déjà dans Chez Thomas ». Puis Aujourd'hui, sans phrase |
| Sonde : le même cas, avec le faux serveur de l'auteur | 5.14, « Ce lien a déjà servi » |
| **Sonde : rejoint ici, un état demandé avant, arrivé après** | **« Défi de Thomas à finir › » revient. Puis la phrase s'affiche à tort** |
| Sonde : l'ouverture de Rejoindre refusée pour « trop de demandes », le défi en cours | Pas de phrase, la ligne du défi revient. Mais le lien est noté « phrase dite » |
| Suite de cette sonde : rejoint, l'invitant part, le lien retouché | **La phrase s'affiche à tort** |
| Sonde : rejoint ici, l'invitant part, le lien retouché | Aujourd'hui, sans phrase |
| Sonde : le relevé de l'ouverture encore en route à l'arrêt | Pas de phrase, et elle ne vient pas ensuite |
| Sonde : `GET /api/cercles` retardé de 150 ms dans le test de « Changer » | Le test échoue à coup sûr |

## Les réponses aux sept points

### 1. Les constats et les remarques de la revue précédente

- **Constat 1** (le défi arrêté venu d'un lien) : corrigé. Ses tests mordent, dix contre-épreuves le montrent.
- **Constat 2** (la rangée de 75 px) : le test mesure la rangée entière, sans soustraction. Il mord.
- **Constat 3** (la marque de la carte) : corrigé. Le test mord.
- **Constat 4** (`svh`) : les lignes sont posées. Le test mord pour la paire simple. Il laisse passer deux autres casses (constat 2 ci-dessous).
- **Remarque 5** : écrite dans les limites du rapport.
- **Remarque 6** : le test compare aux valeurs d'avant. Il mord à 9 px.
- **Remarque 7** : sous test. Il mord.
- **Remarque 13** : corrigée. Les deux tests mordent.

### 2. Le défi arrêté venu d'un lien

**La règle tient pendant la session.**
- Chaque geste refusé mène à Aujourd'hui, jamais à « Ce lien ne marche pas ». Joué par les tests et par mes sondes.
- Elle ne tient pas après une relance, ni sur la porte web après un rechargement. L'auteur le dit.
- Un trou lu dans le code, non joué : un obstacle de Rejoindre, puis le défi rouvert depuis Aujourd'hui, puis un retour au premier plan pendant le relevé de l'arrêt. Le lien n'est alors pas retenu. Retouché, il donnerait « Ce lien ne marche pas ».

**La phrase sort dès le premier dessin de Répondre ou de l'attente.**
- Un écran d'attente vide d'Aujourd'hui passe avant, le temps d'une demande. Vu dans mes sondes.
- Le test ne regarde que Répondre et l'attente : il ne voit pas cet écran.
- UX demandait un seul dessin. C'est à lui dire.

**Deux ordres la font sortir après un défi rejoint.** Voir le constat 1 et la remarque 5.

**Les ordres qui la font manquer tombent du côté du silence.**
- Le relevé de l'ouverture n'est pas revenu quand l'arrêt s'apprend : rien, pour de bon. Joué.
- Le relevé de l'arrêt coupé : rien. Testé par l'auteur.
- L'arrêt avant la réponse au premier texte : N13, pas la phrase. C'est le choix de l'auteur, à confirmer par UX.

**La mémoire des liens conclus.**
- Elle garde le jeton entier de chaque lien conclu, avec un oui ou un non : la phrase a été dite, ou pas.
- Elle vit dans la mémoire du script seulement. Rien n'est écrit sur le téléphone.
- Elle s'efface à « Me déconnecter » : prouvé par test et par contre-épreuve.
- Elle s'efface à la relance, comme toute la mémoire du script. Non joué, lu.
- Elle garde aussi les liens des défis rejoints et ceux de N13, marqués « non ».

### 3. Le défaut de `db57034`, dans `defiAffiche`

- La correction est juste. Sans elle, onze tests échouent.
- Elle ne cache pas un défi en cours. Un état lu après la fin conclue remontre toujours le défi qu'il porte.
- Vérifié par sonde : après un refus passager de Rejoindre, la ligne du défi revient.
- Le serveur ne dit « inconnu » qu'après avoir cherché un défi en cours. Un lien « inconnu » ne peut donc pas conclure un défi vivant. Lu dans le code du serveur.
- Elle est incomplète. Elle compare l'instant où l'état est **arrivé**. Un état **demandé** avant et arrivé après passe au travers (constat 1).

### 4. `svh`

- Les lignes sont celles de Front-end, au caractère près. Comparé à son avis.
- Le test attrape la paire simple sur `#secours`.
- Il n'attrape pas le même piège écrit dans le raccourci `padding`. Chromium rend une valeur vide pour les côtés d'un raccourci qui porte `env()`.
- Rien ne vérifie que `.corps.seul` porte bien `svh`. Dans Chromium, `svh` vaut `vh` : la mesure ne peut pas le voir.
- Je n'ai pas refait l'essai à l'unité inventée.

### 5. La rangée, la marque, « Dernier cercle »

- **La rangée** : seul le test change. Il mesure 75 px au plus, filet compris. Aucun effet de bord.
- **La marque** : elle part pour tout compte après « accord requis », à chaque affichage de la carte. Le drapeau tombe à l'accord et à la fin du défi. Un joueur provisoire n'envoie toujours rien.
- Que le serveur n'écrive rien quand l'accord est à jour n'est pas vérifiable dans cette copie.
- **« Dernier cercle »** : juste. « Quitter » attend les deux lectures. Une lecture de plus part à chaque confirmation. Les mesures de l'écran ne changent pas d'après l'auteur ; je ne les ai pas refaites.

### 6. Le test de « Changer »

- Cinq passages, cinq réussites.
- **La cause est dans le test.** Il lit la dernière demande du cercle sans attendre qu'elle soit partie.
- Après le choix d'« Amis », l'écran du cercle est déjà « chargé » avec Famille, le premier cercle. Le test passe donc tout de suite à sa vérification.
- La demande pour Amis part après une relecture de la liste des cercles. Si elle n'est pas encore arrivée, le test lit « Famille » et échoue.
- Avec 150 ms de retard sur la liste, il échoue à coup sûr, avec ce message exact.
- Le code de l'écran n'est pas en cause. Un détail se voit pourtant : Famille s'affiche un instant avant Amis. Il date d'avant cette phase.

### 7. Ce que l'auteur n'a pas vu

- **« Rejoint ailleurs, puis 5.14 » n'arrive pas avec le vrai serveur.** Il répond « déjà membre » à celui qui vient d'entrer. Joué contre le vrai serveur, sur la base jetable.
- L'écran est alors « Tu es déjà dans Chez Thomas. […] Il n'a pas servi. » Puis « Continuer » mène à Aujourd'hui, sans phrase.
- Les faux serveurs de deux fichiers de tests répondent « déjà servi » à sa place. Le commentaire de `finirRejoindre` répète l'erreur.
- La question 4 de l'auteur à UX tombe donc. Seule la fin de la phrase, « Il n'a pas servi », est inexacte ici.
- L'état demandé avant et arrivé après (constat 1).
- Le refus passager de Rejoindre, compté comme un arrêt (remarque 5).
- Les deux trous du test de `svh` (constat 2).
- L'écran d'attente avant le premier dessin (point 2).

## Les constats

### Bloquant

Aucun. Rien de ce lot n'est en ligne.

### À corriger

**1. La phrase peut sortir après un défi rejoint ici.**
- Lieu : `ecrans/compte.js`, `defiAffiche` ; `app.js`, `actualiser`.
- Ce qui arrive : le joueur touche « Rejoindre ». L'application revient au premier plan pendant l'envoi, et relit l'état. Cet état porte encore le défi, et arrive après la réponse de « Rejoindre ». Aujourd'hui remontre « Défi de Thomas à finir › ». À l'état suivant, la phrase s'affiche.
- Reproduit par sonde. Il faut deux réponses arrivées dans le désordre : c'est rare.
- La faiblesse existe aussi pour un défi ouvert depuis Aujourd'hui. Lu, non joué.
- Correction proposée : garder l'instant où chaque état est demandé, et comparer celui-là à la fin conclue. Ou bien ignorer dans `actualiser` une réponse partie avant une réponse déjà reçue.

**2. Le test de `svh` laisse passer deux casses.**
- Lieu : `reglages-tiennent.test.ts`, « aucune déclaration qui porte `svh` et `env(` ».
- Ce qui arrive : le piège écrit dans un raccourci passe. `svh` retiré de `.corps.seul` passe aussi.
- Correction proposée : lire le texte de la règle entière (`cssText`), pas chaque propriété. Vérifier aussi que la marge de `.corps.seul` porte `svh`, dans ses deux blocs. Étendre le refus à `var(`, qui suit la même règle.

**3. Les faux serveurs répondent « déjà servi » à celui qui vient de rejoindre.**
- Lieu : `defi-arrete-lien.test.ts` et `entree.test.ts`, la route du lien ; le commentaire de `finirRejoindre`.
- Ce qui arrive : le vrai serveur répond « déjà membre ». Les tests décrivent un écran qui n'arrive pas, et le rapport pose à UX une question sans objet.
- Correction proposée : faire répondre « déjà membre » aux deux faux serveurs. Corriger le commentaire. Retirer la question 4 du rapport, ou la remplacer par « Il n'a pas servi ».

**4. Le test de « Changer » lit trop tôt.**
- Lieu : `reglages.test.ts`, « Changer » ouvre « Tes cercles ».
- Ce qui arrive : il échoue quand la demande du cercle choisi n'est pas encore arrivée.
- Correction proposée : attendre la demande pour Amis, ou le nom « Amis » à l'écran, avant de vérifier.

### Remarques

**5. Tout refus de l'ouverture de Rejoindre compte comme un arrêt.** Un « trop de demandes » note le lien « phrase dite », alors que le défi continue. Si le joueur rejoint ensuite, que l'invitant part, et que le lien est retouché, la phrase sort à tort. Reproduit par sonde. La ligne date d'avant ; la conséquence est nouvelle. Correction : ne compter que « étape incorrecte », comme le fait déjà « Rejoindre ».

**6. Un écran d'attente vide précède le premier dessin avec la phrase.** À dire à UX, qui demandait un seul dessin.

**7. Le suivi du lien reste ouvert après « déjà membre » ou « Un défi à la fois ».** Mes sondes n'en tirent aucun mot faux. Le lien retouché après le départ de l'invitant mène à Aujourd'hui, sans phrase.

**8. Le relevé de l'ouverture encore en route à l'arrêt : la phrase est perdue.** C'est le côté du silence. À ajouter aux limites.

**9. La mémoire garde le jeton entier du lien.** Le commentaire d'`app.js` dit encore que rien n'en reste dans le téléphone. À ajuster : il reste en mémoire du script jusqu'à la fin de la session.

**10. Après un vrai arrêt, puis une nouvelle invitation acceptée, l'ancien lien retouché redit la phrase.** C'est la règle d'UX à la lettre. À lui signaler.

**11. Le journal reste à préciser.** La borne de 75 px et les trois précisions d'UX sur le défi ne sont pas dans la branche. C'est le travail de l'orchestrateur.

**12. « Changer » montre le premier cercle un instant avant le cercle choisi.** Antérieur à cette phase.

## Ce qui n'a pas été vérifié

- Rien sur un vrai iPhone ni sur un vrai Android.
- La passe WebKit : WebKit n'est pas installé ici.
- L'essai de `svh` à l'unité inventée, fait par l'auteur.
- Les mesures des Réglages et de « Quitter », refaites par l'auteur.
- Un vrai départ de l'invitant contre le vrai serveur. La route n'est qu'une ébauche dans cette copie.
- La réponse du serveur à une marque envoyée quand l'accord est à jour.
- Le constat 1 dans le chemin d'Aujourd'hui, et le trou du point 2 : lus, non joués.
- Le rechargement de la page dans Chrome au lien retouché.

Trois gestes de ma part, sans effet sur la copie :
- deux fichiers de tests ont été modifiés un instant pour des sondes, puis rendus à l'identique ;
- un fichier de sondes a été créé dans les tests du navigateur, puis retiré ;
- un passage de tests d'une autre copie tournait sur la machine à la fin. Je n'y ai pas touché.

## Migration : non

Le lot ne touche ni au serveur ni à la base.

Renvois : D-112 ; D-117 point 3 ; D-118 points 6 d, 6 f, 7 a à 7 d ; revue de la phase 5, constats 1 à 4 et remarques 5, 6, 7, 13.
