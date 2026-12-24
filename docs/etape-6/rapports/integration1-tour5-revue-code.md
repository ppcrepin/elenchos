<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, cinquième tour : la revue de code

## Verdict

**OK avec corrections.** Rien ne bloque.

- Les constats 1 à 4 et les remarques 1 à 5 de la revue précédente sont corrigés.
- Les sondes A et B, rejouées par moi, ne passent plus.
- La réouverture du lien est juste, ne boucle pas, et ne compte pas dans la limite des trois accords.
- Il reste un défaut ancien, que ce tour n'a pas créé : la fin d'un geste oublié redessine encore l'écran d'après (constat 1).
- Deux gardes ou ordres restent sans test (constats 3 et 4).

Branche `integration-1-porte-web`, de `5713f5d` (exclu) à `afe6738`, huit commits.

## Les vérifications (sur `afe6738`, base jetable au port 55024)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| `tests/interface` | 43 sur 43 (8 suites) |
| Socle entier | 697 sur 697 (78 suites), aucun échec, aucun saut, 2 min 48 |
| Suite du navigateur entière, en deux moitiés au premier plan | 415 sur 415 (76 suites) : 163 en 3 min 13, puis 252 en 4 min 43 |
| Les six nouveaux tests et le test du renvoi, quatre fois de suite | 7 sur 7 à chaque fois, en 10 secondes environ |
| Le test du renvoi, seul | 2 secondes, au lieu de 19 |

Mes chiffres sont ceux de l'auteur. Node est en 22.23.5.

## Les contre-épreuves et les sondes

Chaque fichier a été remis par `git checkout`, et mon fichier de sondes retiré. Pour chaque garde retirée, tout le fichier des tests de l'entrée a tourné (43 tests).

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| La garde de « occupé » à la fin de `geste` retirée | 1 échec : le test de la sonde A, et lui seul |
| **La garde de l'avis dans le `catch` de `geste` retirée** | **43 sur 43 : aucun test ne la voit** (constat 3) |
| La relecture du numéro dans `accepter` retirée | 1 échec : le test du trousseau, et lui seul |
| La réouverture remplacée par un simple arrêt | 1 échec : le même |
| La garde de `chargerLaCarte` retirée | 1 échec : son test, et lui seul |
| La garde de `chargerLeTexte` retirée | 1 échec : son test, et lui seul |
| La garde de `chargerLeBilan` retirée | 1 échec : son test, et lui seul |
| Le numéro dans `ouvrirLeLien` retiré | 1 échec : son test, et lui seul |
| La garde du renvoi retirée, puis ce test seul trois fois | échec les quatre fois |
| **L'oubli du défi au début de `rouvrirAvecLaSession` retiré** | **43 sur 43 : aucun test ne le voit** (constat 4) |
| Sonde A rejouée : l'accord de Thomas revient pendant celui de Léa | Les boutons de Léa restent inactifs. Un seul accord part pour son lien. Sa session est rangée. |
| Sonde B rejouée, écriture ralentie à 1,5 s, puis une réponse entière | L'écran passe au texte 1 de Thomas, avec « Un défi à la fois ». La carte ne revient pas. La réponse part avec la session de Thomas, pour le défi de Thomas. |
| Sonde E : la première ouverture du lien de Léa encore en route à la fin de l'écriture, revenue « ouvert » après la réouverture | Elle est ignorée. L'écran de Thomas reste. C'est l'ordre vraisemblable sur un iPhone. |
| Sonde F : la réouverture échoue faute de réseau | « Elenchos ne répond pas pour l'instant. », avec « Réessayer ». Touché, il mène au défi de Thomas et à son bandeau. |
| Sonde G : le lien de Thomas lui-même touché de nouveau pendant l'écriture | Même issue : le texte 1 de Thomas et le bandeau. |
| Sonde M : le lien de Léa touché pendant la relecture de l'état qui suit l'accord | Il part avec la session. Le serveur répond « un défi à la fois ». La phrase de l'auteur (« il ne reste pas de fenêtre ») tient. |
| **Sonde I : l'accord de Thomas revient, la feuille « Qui, durée, droits » de Léa ouverte et défilée** | **La feuille est redessinée : elle remonte en haut, et le bouton qui avait la main la perd** (constat 1) |
| **Sonde J : le bilan revient en échec, le joueur déjà sur l'écran du compte, en train d'écrire son pseudo** | **Le champ perd la main, qui va au titre. Les lettres tapées ensuite sont perdues. Une relecture de l'état part en plus** (constat 1) |
| **Sonde K : la feuille de Thomas revient en échec, celle de Léa ouverte et en attente** | **La feuille de Léa dit « Elenchos ne répond pas », alors que sa propre demande est en route. Sa réponse le remplace** (constat 2) |
| Sonde L : l'écriture du trousseau échoue après le lien de Léa | Avec la garde du `catch`, rien chez Léa. Sans elle, « Ça n'a pas marché » vient sur son écran. La garde marche, et elle se teste. |
| Essai d'une correction du constat 1 (décrite plus bas) | Sondes F, I et J justes ; 43 sur 43 dans les tests de l'entrée. Retirée ensuite. |

## Les six points

**1. Les constats et les remarques de la revue précédente.**
- Constat 1 : corrigé. La sonde A ne passe plus.
- Constat 2 : corrigé. La sonde B ne passe plus.
- Constat 3 : corrigé. Chacune des quatre gardes a son test, qui la voit retirée, et lui seul.
- Constat 4 : corrigé, avec la phrase proposée, mot pour mot.
- Remarque 1 : dite dans le rapport, avec ses raisons. Je suis d'accord.
- Remarque 2 : faite. Le test passe de 19 secondes à 2.
- Remarque 3 : faite. Le commentaire est exact : l'ancien `textes-web.js` n'a aucune des deux clés, vérifié dans `38fffe7`.
- Remarque 4 : faite.
- Remarque 5 : faite. Chaque échange n'est cité qu'une fois.
- La nuance sur le titre de `2b95f44` est bien dans les messages des deux commits.

**2. La réouverture du lien avec la session.**
- Ce que voit le joueur est juste. Il voit le premier texte de Thomas et le bandeau « Un défi à la fois : tu reprends celui qui est en cours. ».
- La carte ne revient pas. C'est juste : son accord est fait, et le serveur le dit.
- Le lien de Léa est oublié sans mot à lui. C'est la règle de tout « un défi à la fois ».
- Un détail non dit : la position choisie avant la carte (« Favorable ») est oubliée. Le joueur la touche de nouveau.
- Sur un iPhone, l'écran de Léa n'a sans doute pas le temps de paraître. Dans le test, à 1,5 seconde, il paraît puis il est remplacé.
- Elle ne peut pas boucler. Elle ne part que d'un accord qui vient de rendre une session, une fois. L'ouverture du lien ne rappelle jamais l'accord. Si elle échoue, il faut un toucher sur « Réessayer » (sonde F).
- Elle ne compte pas dans la limite. Le serveur ne compte que les accords envoyés sans session. La réouverture est une ouverture de lien, envoyée avec la session. Elle puise dans le seau de la session (600 par quart d'heure). C'est lu dans le serveur, pas joué contre lui.

**3. `geste` qui redessine toujours.**
- Oui, j'ai trouvé deux cas : les sondes I et J.
- Le dessin ne pose rien de faux. Il redessine l'écran courant depuis la mémoire.
- Mais tout dessin remet le défilement en haut et retire la main à l'élément actif.
- Le cas le plus gênant est la sonde J : le joueur écrit son pseudo, et la suite de sa frappe est perdue.
- Ce défaut existait avant ce tour. L'auteur ne l'a pas créé. Il l'a gardé en le disant (« il redessine toujours »).
- Ce dessin sert pourtant une fois : quand la réouverture échoue, c'est lui qui montre « Elenchos ne répond pas » (sonde F).

**4. Les nouveaux tests et le test du renvoi.**
- Ils mordent tous. Voir le tableau.
- Ils sont stables ici : quatre passages sur quatre, puis un cinquième dans la suite entière. D'autres tests d'autres sessions tournaient sur la machine en même temps.
- Leurs vérifications négatives attendent 300 millisecondes. Sous forte charge, elles peuvent manquer un défaut. Elles ne peuvent pas échouer à tort.
- Le test du trousseau a une fenêtre de 1,5 seconde pour toucher le lien. Un blocage plus long de la machine le ferait échouer à tort. C'est peu probable.
- Le test du renvoi : sa contre-épreuve échoue quatre fois sur quatre. Avec la garde, il ne peut échouer à tort que si la machine se bloque plus de deux secondes entre deux mesures.
- L'horloge simulée n'est posée que pour ce test. Les autres ne changent pas.

**5. La note de mise en ligne.**
- Le changement de la puce « Le moment » est juste, et nécessaire. « Le jeu ne s'affiche pas » contredisait la nouvelle phrase des pages mélangées.
- « Peut alors ne pas s'afficher » est exact : certains mélanges ne se chargent pas, d'autres marchent.
- Il est tracé dans les renvois de la note.
- La note se lit sans contradiction franche. Deux nuances, en remarques 2 et 3.

**6. Ce que l'auteur n'a pas vu.**
- Les constats 1 à 4 ci-dessous.
- Deux ordres touchent encore l'écran d'un lien plus récent : la fin d'un geste oublié (sonde I) et l'échec tardif de la feuille (sonde K).
- Aucun des deux ne pose une donnée fausse, ni n'envoie rien au mauvais défi.

## Constats

### Bloquant

Aucun.

### À corriger

**1. La fin d'un geste oublié redessine encore, et `apresRevele` continue après sa garde.**
- Lieu : `jeu/public/ecrans/entree.js`, la fin de `geste` ; `apresRevele`, les lignes après `chargerLeTexte` et `chargerLeBilan`.
- Ce qui arrive : la garde arrête le chargement, mais `apresRevele` donne ensuite la main au titre, puis relit l'état. La fin du geste redessine. Sur l'écran du compte, le pseudo en cours de frappe perd la main (sonde J). Sur la carte de Léa, la feuille remonte en haut (sonde I).
- Gravité : faible. Il faut un échange lent et un lien touché entre-temps. Ancien, pas une régression.
- Correction proposée, essayée : dans `apresRevele`, s'arrêter si le numéro a changé ; dans `geste`, ne redessiner que si le numéro n'a pas changé ; dans `rouvrirAvecLaSession`, redessiner avant et après l'ouverture.
- Une réserve sur cet essai : « Effacer mes réponses » écrit son écran de fin sans regarder le numéro, et compte sur ce dessin. Il lui faudrait son propre dessin. Je n'ai fait tourner que les tests de l'entrée avec cet essai.
- Le commentaire du numéro de défi dit que la fin d'un geste oublié « ne touche plus à rien ». C'est trop fort tant qu'elle redessine.

**2. L'échec tardif de la feuille « Qui, durée, droits » s'affiche sur la feuille du lien suivant.**
- Lieu : `jeu/public/ecrans/entree.js`, `chargerN6`.
- Ce qui arrive : la demande de Thomas échoue après l'ouverture de la feuille de Léa. Celle-ci dit « Elenchos ne répond pas », alors que sa propre demande est en route (sonde K). Le message part quand elle arrive.
- Gravité : très faible, et passager. La revue précédente n'avait regardé que la réponse réussie.
- Correction proposée : lire le numéro du défi au départ, et ne rien poser s'il a changé. Sinon, le dire dans le commentaire.

**3. La garde de l'avis, dans le `catch` de `geste`, n'a aucun test.**
- Lieu : `jeu/public/ecrans/entree.js`, `geste` ; `jeu/tests/navigateur/entree.test.ts`.
- Ce qui arrive : retirée, les 43 tests passent. Le rapport dit « six nouveaux tests, chacun avec sa contre-épreuve », ce qui est vrai, mais cette moitié du constat 1 n'en a pas.
- Correction proposée : un test sur le modèle de la sonde L. Le faux pont doit pouvoir refuser l'écriture après son délai. Sinon, le dire dans le rapport.

**4. Le test du trousseau ne joue pas l'ordre vraisemblable.**
- Lieu : `jeu/tests/navigateur/entree.test.ts`, le test du lien touché pendant l'écriture.
- Ce qui arrive : dans le test, la première ouverture du lien de Léa est déjà revenue quand l'écriture finit. Sur un iPhone, elle sera encore en route. L'oubli du défi au début de `rouvrirAvecLaSession` peut être retiré sans qu'un test échoue.
- Le code est juste dans cet ordre : je l'ai joué (sonde E).
- Correction proposée : un second test, la première ouverture retenue puis lâchée après la réouverture.

### Remarques

1. **Le même lien touché de nouveau pendant l'écriture** (sonde G) donne « tu reprends celui qui est en cours », pour un défi commencé à l'instant. C'est le comportement de toujours pour un lien touché avec une session. Rien à changer.
2. **La note, règle 1, troisième puce.** « Un jeu coupé se rouvre » est dit sans condition. Plus haut, la note dit que si le retour échoue, le jeu « reste dans son dernier état ». La phrase pèche du côté prudent. Elle serait exacte avec « s'il va au bout ». C'est le texte que la revue précédente avait proposé.
3. **La note, « elle non plus ne suit pas ».** C'est vrai pour le mélange gardé. Une page mélangée dans l'autre sens, dans un onglet, marche et suit. « Peut ne pas suivre » serait exact.
4. **Les marges de 300 millisecondes** des vérifications négatives : l'auteur le dit pour le renvoi. Cela vaut pour les six nouveaux tests.
5. **Le rapport de l'auteur** ne dit pas que la position choisie est oubliée après la réouverture.

## Ce qui n'a pas été vérifié

- Tout a tourné contre le faux serveur des tests. Ce que fait le vrai serveur (« un défi à la fois », la limite des accords) est lu dans ses routes.
- La durée réelle d'une écriture du trousseau sur un iPhone.
- La stabilité sous une charge mesurée : je n'ai lancé aucun processus en fond. D'autres sessions chargeaient la machine, sans que je puisse dire de combien.
- L'essai de correction du constat 1 : seuls les tests de l'entrée ont tourné avec lui.
- Un toucher sur l'écran de Léa pendant l'échange de la réouverture : lu seulement. Il mène à l'écran d'attente, sans rien envoyer.
- Les écrans du compte, « Effacer mes réponses » dans l'ordre inverse : pas rejoués à ce tour.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- C'est un second regard, pas un regard indépendant. La remarque 2 porte sur une phrase que la revue précédente avait elle-même proposée.

## État laissé

- La base du port 55024 est arrêtée, son dossier effacé.
- La copie est propre sur `afe6738`. Seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé.
- Aucun processus détaché. Je n'ai touché à aucun processus des autres sessions.
- Pour la sonde L, j'ai changé le faux pont le temps de la sonde, puis je l'ai remis.
- Mes sorties et mes sondes sont dans le scratchpad, sous `revue-integ1t5`.

**Migration : non.** Aucun fichier de migration, de serveur ni de droit de base ne change dans ces huit commits.

Décisions antérieures touchées par cette revue : aucune. La remarque 2 propose de préciser une phrase décidée par délégation au tour précédent.
