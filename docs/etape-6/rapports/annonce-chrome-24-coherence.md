<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Annonce de la mise en ligne pour Chrome, 24 décembre : le rapport de Cohérence

Livrable relu : `(scratchpad de la session) annonce-chrome-24.md` (version 2).

## VERDICT : compatible avec réserves

Aucune décision n'est modifiée sur le fond. Trois corrections sont à faire avant l'envoi (1, 2 et 3). Les autres sont courtes.

Ce qui tient, vérifié :
- **Les sept points de « Ce qui change »** ont une source, et le code du dépôt les porte aux lignes citées (voir la limite sur `4b35d26` en fin de rapport).
- **La ligne de D-113 point 8** : le fond est gardé (détail plus bas).
- **Le moment** : conforme à D-102 point 2, D-100 point 3 et D-124 point 2.
- **Le contrôle** : aucun secret n'est demandé. L'e-mail, le mot de passe et le code se tapent dans la fenêtre du porteur (guide « Le lien pour la personne d'Apple », geste 6). Les gestes 3 à 6 de ce guide couvrent bien « PowerShell dans le dossier de `scalingo.exe`, puis la connexion ».
- **Le reste** : « Sur iPhone », la seconde boucle et « ne retient pas la mise en ligne » sont fidèles aux deux revues.

## Corrections

### 1. Deux questions en texte libre : à remplacer par un QCM (à faire)

- **Livrable** : « Dites-moi si votre père joue en ce moment, ou si Apple relit une version. » et « Dites-moi quand vous avez lu, et si le moment convient. »
- **Source** : `CLAUDE.md`, « Toutes les questions au porteur sont des QCM […] Jamais de question ouverte en texte libre » ; D-082 point 2, « le message part seul ; le QCM suit quand le porteur a dit qu'il a lu ».
- **Texte proposé, partie « Le moment »** : « Jamais de 17h30 à 18h30, ni pendant une relecture d'Apple, ni quand quelqu'un joue dans Chrome. Je vous poserai la question du moment quand vous aurez lu. »
- **Dernière ligne** : « Dites-moi quand vous avez lu. »
- **QCM à poser ensuite**, en-tête « Le moment » : « La mise à jour peut-elle partir maintenant ? »
  1. « Oui, allez-y (Recommandé) » : personne ne joue dans Chrome, et Apple ne relit aucune version.
  2. « Pas maintenant : quelqu'un joue » : j'attends votre signal, hors 17h30 à 18h30.
  3. « Pas maintenant : Apple relit une version » : j'attends la fin de la relecture.

### 2. « Elle part aujourd'hui, avant 17h30 » : une promesse que l'équipe ne tient pas seule (à faire)

- **Livrable** : « Elle part aujourd'hui, avant 17h30, dès que vous aurez lu et que le moment convient. »
- **Problème** : contradiction interne. Si le porteur lit à 17h40, la phrase est fausse. D-102 point 2 n'interdit que la fenêtre de 17h30 à 18h30.
- **Texte proposé** : « Elle part dès que vous aurez lu et que le moment convient : aujourd'hui avant 17h30, ou après 18h30. La note « Mise en ligne » est jointe. »

### 3. La coupure : mal rangée, et « d'un geste » n'est pas encore vrai (à faire)

- **Livrable** : sous « Ce qui change pour les joueurs », « Le serveur sait couper le jeu d'un geste, en cas de fuite. »
- **Source** : note, « Le lien de coupure n'existe pas encore […] D'ici là, la seule façon de couper le jeu reste de mettre le serveur à zéro chez Scalingo, avec nous. »
- **Deux écarts** :
  - ce n'est pas un changement pour les joueurs ;
  - le geste n'existe pas tant que le lien n'est pas fabriqué. Le porteur a demandé « quelque chose d'automatique » (D-101 point 2) : il peut croire que c'est prêt.
- **Statut que je n'ai pas trouvé** : D-101 point 2 dit que la proposition de coupure « lui revient en QCM, avec son coût ». D-106 annonce que « la coupure en deux touches […] prendra D-107 ». Aucune entrée D-107 n'est au journal. L'orchestrateur vérifie que le porteur a bien reçu et choisi cette coupure. Sinon la phrase présente comme acquis un choix non inscrit.
- **Texte proposé** : retirer la puce de « Ce qui change pour les joueurs », et ajouter en tête de « Ce qui reste » : « Le serveur sait maintenant couper le jeu par un lien, en cas de fuite. Ce lien reste à fabriquer : d'ici là, on coupe comme avant, avec moi. » La dernière ligne du contrôle devient alors : « Le geste 2 de la note attendra ce lien. »

### 4. La phrase de l'icône : « donne enfin le bon chemin » en dit trop (statut)

- **Livrable** : « la phrase pour changer d'avis donne enfin le bon chemin. D'après le code de Chrome, elle reste fausse sur Android 12 ou moins. Personne ne l'a encore vue sur un téléphone. »
- **Source** : D-124 point 1, « la nouvelle, d'après le code de Chrome, [fausse] seulement sur Android 12 ou moins. Personne ne l'a encore vue sur un téléphone. » ; D-118 point 6 c, « rien n'est vu sur un téléphone ».
- **Constat** : les deux limites sont dites, avec les mots que le porteur a déjà lus. Mais « donne enfin le bon chemin » affirme ce que personne n'a vu, et la phrase suivante le dément pour une partie des téléphones.
- **Texte proposé** : « Message de 18h refusé, jeu ouvert par l'icône : la phrase pour changer d'avis est corrigée. D'après le code de Chrome, elle est juste sur Android 13 ou plus, et reste fausse sur Android 12 ou moins. Personne ne l'a encore vue sur un téléphone. »

### 5. L'essai recommandé par D-124 point 2 manque (à ajouter, une ligne)

- **Source** : D-124 point 2, décision du porteur : « L'essai sur son téléphone Android, avec le compte de test, avant son père, reste recommandé. » et « Les deux nombres restent utiles s'il les donne ».
- **Constat** : l'annonce est le seul moment où cette recommandation sert. La taire ne modifie pas la décision, mais laisse tomber ce qu'elle garde.
- **Texte proposé**, après la puce de l'icône ou en fin de contrôle : « Si vous le pouvez, regardez cette phrase sur votre téléphone Android, avec le compte de test, avant que votre père la voie. La version d'Android des deux téléphones reste utile. »
- Ce n'est pas une question : pas de QCM.

### 6. Le contrôle : quatre retouches

a. **« Je vous écris quand je l'ai envoyée. »** La promesse est tenable : l'équipe sait quand elle a poussé la branche. Elle ne voit pas l'installation (D-048 ; note, « elle n'a pas accès à Scalingo »). À dire pour que « envoyée » ne se lise pas « en ligne ». « L'installation prend quelques minutes » est hors sources : aucune durée n'est dans les sources lues.
   - **Texte proposé** : « Je vous écris dès que je l'ai envoyée à Scalingo. Je ne vois pas la suite : c'est vous qui la voyez. Attendez que l'installation soit finie dans l'onglet Deployments ▲ de Scalingo, puis cinq minutes de plus. »

b. **Les mots d'écran non vérifiés.** « Deployments » et « Restart » portent ▲ dans la note. L'annonce les donne comme sûrs.
   - **Texte proposé** : le ▲ aux deux mots, et une phrase : « Le signe ▲ marque un mot d'écran que je n'ai pas pu vérifier : si votre écran dit autre chose, suivez l'écran. »

c. **Les cas de repli manquent au geste 3.** Si le porteur ne trouve aucune ligne « roles prets », ou lit « repli », l'annonce le laisse sans suite. La note les traite.
   - **Texte proposé**, fin du geste 3 : « Si vous ne trouvez pas « roles prets », ou si vous lisez « repli », suivez la note, au geste 1. »

d. **« recopiez-la-moi »**. Conforme à D-048 tant que seule cette ligne vient : l'exemple de la note, `{"evenement":"coupure","erreur":"42501"}`, ne porte aucune donnée de joueur. À borner, puisque le journal entier peut s'afficher si le filtre ne marche pas (note, geste 1).
   - **Texte proposé** : « Si la ligne revient, recopiez-moi cette seule ligne, rien d'autre du journal. »

Reste aussi : la note finit par « Fermez la fenêtre. », absent du geste 5. À ajouter.

### 7. « Sur iPhone, rien ne change » : trop large (mineur)

- **Source** : note, « Les écrans changés n'arriveront sur l'iPhone qu'avec sa prochaine version ». Le serveur, lui, change pour tous, coupure comprise.
- **Texte proposé** : « Sur iPhone, les écrans ne changent pas avant une nouvelle version de l'application. »

### 8. La ligne de D-113 point 8, réécrite : fond gardé ; à inscrire au journal

- **Fond gardé, phrase par phrase** :
  - « il revient aussi à l'accueil partout » : plus fidèle à D-113 point 2 (« montre l'accueil ») que « il se ferme » ;
  - « Sans cela, une autre fenêtre jouerait sans message de 18h, et rien ne le dirait » : c'est D-113 point 3 ;
  - « On se reconnecte avec Google et on retrouve tout », « Cela ne devrait presque jamais arriver », « Vous pouvez me demander de revenir dessus » : mot pour mot ;
  - « Il arrivera avec une prochaine mise à jour » part à bon droit : D-113 point 8 veut la ligne « dite avec l'annonce de la mise en ligne qui porte ce comportement ».
- **Pas de décision modifiée** : D-113 point 8 prévoit lui-même « mots à relire par UX ».
- **À inscrire au journal, oui**, dans l'entrée qui consignera cette mise en ligne :
  - la lettre partie, avec « remplace la lettre de D-113 point 8, fond inchangé » ;
  - le fait que les deux lignes dues « après coup » sont dites (D-109 point 4, D-113 point 8).
- **À aligner ensuite** : la note jointe cite encore l'ancienne lettre (dernière puce de « Cette mise en ligne » : « la phrase sur le jeu dans Chrome qui se ferme partout (« Un autre choix pour le jeu dans Chrome… ») »). Le porteur la lira à côté d'une annonce qui ne dit plus ces mots. Proposition pour la note : « l'annonce de cette mise en ligne porte la phrase sur le jeu qui revient à l'accueil partout quand il se déconnecte tout seul (D-113 point 8, mots relus par UX) ».

## Par rubrique

- **Décisions modifiées** : aucune. La réécriture de D-113 point 8 est signalée par le livrable (« Hors message »).
- **Contradictions internes** : corrections 2, 3 et 4. Dans « Hors message », « quatre gestes » pour cinq, et « refaites le contrôle (étape 3) » qui ne correspond plus au corps : sans effet, cette partie ne part pas.
- **Lignes rouges** : aucune touchée par ce que j'ai lu. Le message ne porte ni règle du jeu, ni donnée de joueur, ni secret. Voir la limite sur `projet.md`.
- **Statuts inexacts** : corrections 3 (coupure), 4 (icône) et 6 b (▲).
- **Vocabulaire** : rien à signaler. « Fenêtre » pour « page » (D-113) est une lecture raisonnable pour le porteur.
- **Hors sources, hypothèses raisonnables** :
  - « Rejoindre un autre cercle » : le code parle d'« un joueur inscrit venu par un lien », donc déjà dans un cercle ;
  - « Sa correction viendra avec une prochaine version » : la revue du tour 8 dit « à corriger au tour suivant, vite ».
- **Hors sources, à retirer** : « L'installation prend quelques minutes » (correction 6 a).

## Ce que je n'ai pas pu vérifier

- **`4b35d26` lui-même.** Je n'ai pas d'outil git. J'ai lu le dépôt tel qu'il est sur la machine : les noms et les lignes cités par « Hors message » s'y retrouvent (`entree.js` l. 272, 281-285, 340, 359, 916 ; `textes-web.js` l. 67, 69, 71 ; `repondre.js` l. 346, 368 ; `app.js` l. 539, 545 ; `compte.js` l. 463-468 ; « Rien n'a été effacé. » dans les deux fichiers de textes). Non vérifié : que ce dépôt est `4b35d26`, que `4b35d26` est sur `main`, et que `jeu/` y est identique à `8483413`, la version relue.
- **Les curseurs, la coupure côté serveur et la déconnexion** : je m'appuie sur les revues et sur D-106, D-109 et D-113. Je n'ai pas relu ce code.
- **Ce que le porteur a déjà fait.** Rien au journal ne dit qu'il a installé `scalingo.exe` et fabriqué le lien pour la personne d'Apple. « Comme pour le lien de la personne d'Apple » le suppose. S'il ne l'a pas fait, il lui faut le guide `docs/etape-6/sortie/lien-relecteur-seul.md`, gestes 1 à 6, joint au message. Je n'ai lu que les titres de ses gestes : ils portent les mêmes numéros que dans `docs/etape-6/sortie/etape3-relecture-apple.md`.
- **Les envois antérieurs** : la ligne de D-109 point 4 est-elle partie ? Les choix délégués de D-116 et D-118 derrière « deux phrases retouchées » ont-ils été dits ?
- **Chez Scalingo** : à quoi ressemble une installation « finie » dans l'onglet Deployments (la note ne donne pas le mot), si la commande `logs` est gratuite (je le suppose : elle ne lance pas de conteneur à part), et le filtre, jamais essayé.
- **Le jeu coupé et la seconde boucle.** « Hors message », point 11, relève qu'un jeu coupé répondrait 503 en texte nu, et relancerait donc cette boucle contre notre serveur. C'est lu dans le code, pas joué, et la revue ne le dit pas. Ce n'est pas une question de cohérence. À faire confirmer par Front-end avant de fabriquer le lien de coupure.
- **Écart au socle, dit franchement.** Je n'ai pas lu `decisions.md` en entier, ni `projet.md`, ni `vision.md`. J'ai lu D-048, D-082, D-100 à D-102, D-106, D-108 à D-113, D-118 point 6, D-123 à D-125, et les lignes de D-116 point 2 g et de D-118 point 8 sur « Pas de relance ». Le passage des lignes rouges repose sur le contenu du message, pas sur une relecture du §9.

## Décisions antérieures touchées

Aucune n'est modifiée. Sont appliquées : D-082, D-102 points 2 et 3, D-048, D-106 point 5, D-109, D-113, D-118 point 6 c, D-124. Une entrée au journal est due pour la lettre réécrite de D-113 point 8 (correction 8). Une entrée est à retrouver, ou à créer, pour la coupure par un lien (correction 3).

## Fichiers

- `(scratchpad de la session) annonce-chrome-24.md`
- `docs/decisions.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/sortie/etape3-relecture-apple.md`
- `docs/etape-6/sortie/lien-relecteur-seul.md`
- `docs/etape-6/rapports/integration1-tour8-revue-code.md`
- `docs/etape-6/rapports/integration-1-revue-code.md`
