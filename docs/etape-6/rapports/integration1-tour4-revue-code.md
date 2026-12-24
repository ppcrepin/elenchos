<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, quatrième tour : la revue de code

## Verdict

**OK avec corrections.** Rien ne bloque. Les constats 1 et 3 et les deux remarques sont corrigés, et les trois sondes de la revue précédente ne passent plus. Mais le constat 2 n'est pas entièrement fermé : deux ordres de réponses touchent encore l'écran d'un lien plus récent, et quatre gardes n'ont aucun test. Une phrase de la note dit moins que ce qui arrive.

Branche `integration-1-porte-web`, de `be851a8` (exclu) à `5713f5d`, six commits.

## Les vérifications (sur `5713f5d`, base jetable au port 55021)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| `tests/interface` | 43 sur 43 (8 suites) |
| Socle entier | 697 sur 697 (78 suites), aucun échec, aucun saut, 2 min 28 |
| Suite du navigateur entière | 409 sur 409 (74 suites), aucun échec, aucun saut, 8 min 17 |
| Le test du renvoi, seul, trois fois | 3 sur 3 (19 s, 21 s, 19 s) |
| Le même, les quatre cœurs occupés par ailleurs | passe |

Mes chiffres sont ceux de l'auteur. Node est en 22.23.5, pour 22.24.0 demandé.

## Les contre-épreuves et les sondes

Chaque fichier a été remis par `git checkout`, et mes ajouts retirés.

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| Le pont de `38fffe7` comparé à celui de la branche, commentaires ôtés | Il lui manque `navigateurDeconnecte`, `surJetonRetire` et `depuisLIcone`, et rien d'autre. Les fonctions exportées et celles de l'icône sont les mêmes. |
| **Sonde : le vrai fichier de `38fffe7` servi à la place du pont, dans le test du mélange** | Le test passe. |
| La garde de `surJetonRetire` retirée | 1 échec, avec le pont simulé comme avec le vrai fichier |
| La garde de `navigateurDeconnecte` retirée | 1 échec, dans les deux cas |
| La garde de `depuisLIcone` retirée | 1 échec, dans les deux cas |
| **Sonde : les nouveaux écrans avec le `textes-web.js` de `38fffe7`, dans la fenêtre de l'icône** | La page montre « Elenchos n'a pas pu démarrer. ». Aucune erreur n'est relevée par le harnais. |
| La même, dans un onglet | Le jeu marche, avec l'ancienne explication (« Chaque soir à 18h… »). |
| La garde d'`accepter` retirée | 2 échecs sur 37 : les deux tests de l'accord |
| La garde d'`envoyer` retirée | 1 échec : le test de la première réponse |
| La garde du renvoi retirée | 1 échec : le test du renvoi |
| **Les gardes de `chargerLeTexte`, `chargerLeBilan`, `chargerLaCarte`, et le numéro dans `ouvrirLeLien`, retirés ensemble** | **37 sur 37 : aucun test ne les voit** (constat 3) |
| **Sonde A : l'accord de Thomas revient en retard pendant que celui de Léa est en route** | **Le bouton d'accord de Léa redevient actif. Un second toucher envoie un second accord pour le lien de Léa** (constat 1) |
| **Sonde B : le lien de Léa touché pendant l'écriture du trousseau, juste après l'accord de Thomas (écriture ralentie à 1,5 s)** | **L'écran de Léa s'ouvre sans carte d'accord. Sa réponse part avec la session de Thomas** (constat 2) |
| Sonde C : « Effacer mes réponses » en route, le lien de Léa touché | « C'est effacé. » remplace l'écran de Léa, la session part. C'est ce que l'auteur annonce. |
| **Sonde D : un joueur provisoire au texte 2, sa réponse en route, un autre lien touché, le serveur répondant « un défi à la fois »** | Le jeu reprend au texte 3. La révélation du texte 2 n'est jamais montrée. Sans la garde d'`envoyer`, elle l'était (remarque 1). |

## Les six points

**1. Le constat 1.**
- Oui : le pont en ligne manque de trois gestes, et de trois seulement. Je l'ai vérifié par comparaison, puis en le servant.
- Les trois gardes sont justes. Les trois gestes n'ont chacun qu'un appel dans l'interface, et chaque appel est gardé.
- Le test simule bien ce pont. Il sert le pont d'aujourd'hui moins trois gestes, et le reste ne diffère de `38fffe7` que par les commentaires. Servi tel quel, le vrai fichier donne le même résultat.
- L'autre mélange, avec l'ancien `textes-web.js` : dans la fenêtre de l'icône, `rienAfficheIcone` manque, la typographie lève sur une valeur absente, et la page tombe sur la vue de secours au premier dessin. Dans un onglet, rien ne casse. Un rechargement répare.
- Faut-il une garde ? Non, elle n'est pas nécessaire. D'autres mélanges ne peuvent pas être gardés du tout : un nouvel `app.js` avec un ancien écran qui n'exporte pas ce qu'il importe ne se charge pas. La règle de la note (« quand personne ne joue dans Chrome ») est la vraie protection. Il faut seulement le dire là où les gardes sont décrites (remarque 3).

**2. Le constat 2.**
- Les trois sondes de la revue précédente ne passent plus. Chacune a son test, et chaque test voit sa garde retirée.
- Deux ordres touchent encore l'écran du lien plus récent : la fin d'un geste ignoré (sonde A) et le rangement de la session après la garde (sonde B).
- `relire` : d'accord avec l'auteur. Rien ne suit son échange.
- La feuille : d'accord. Sa réponse tardive ne pose qu'un contenu commun à tous.
- « Effacer mes réponses » : joué dans un ordre (sonde C), conforme. L'ordre inverse n'est que lu : si la réponse du lien revient après celle de l'effacement, l'écran du lien remplace « C'est effacé. ». La session est bien partie.
- Les écrans du compte : lus, pas sondés. Pour la création de compte, le raisonnement de l'auteur tient : le serveur répond « un défi à la fois » tant que le défi existe. Pour « Rejoindre », le défi finit au serveur avant la réponse. Un lien touché à ce moment s'ouvre, puis la réponse tardive efface sa mémoire et le lien se recharge. C'est bénin : les choix déjà faits sur ce lien sont perdus.
- Le numéro peut-il bloquer un geste légitime ? Je n'ai trouvé aucun blocage durable : chaque chargement ignoré est refait par le dessin suivant. Un cas change pourtant : la révélation d'une réponse comptée est perdue si un autre lien est touché pendant l'envoi (sonde D).
- Sans session, le même lien touché de nouveau pendant son accord fait ignorer cet accord. C'est cohérent avec la règle « l'iPhone a pu changer de main ». Il laisse un joueur provisoire sans réponse, effacé au bout de 7 jours.

**3. Le renvoi automatique.**
- La garde est juste. Elle couvre la minuterie et le retour du réseau, qui passent par la même fonction. Un oubli du défi efface aussi l'attente : aucun renvoi légitime n'est perdu.
- Le test est fiable ici : 5 passages sur 5, dont un sous charge.
- Il ne peut pas échouer à tort sur la garde. Il a 1 seconde de marge pour voir un renvoi fautif, et 2 secondes au moins avant l'heure de Léa.
- Il ajoute 20 secondes à la suite.

**4. La lecture du vrai serveur.**
- Elle est exacte, d'après les routes de l'entrée. Je n'ai rien changé au serveur.
- Un joueur provisoire : le serveur prend le défi rangé pour sa session, et refuse une réponse qui porte un lien.
- Un compte avec un défi en cours : une réponse qui porte un autre lien reçoit « étape incorrecte », avant toute écriture.
- La troisième sonde ne peut donc rien enregistrer au mauvais défi. La phrase de l'auteur est juste pour elle.
- Elle ne vaut pas pour la sonde B : une réponse d'un joueur provisoire, partie avec la session de Thomas, serait comptée pour Thomas si les premiers textes sont les mêmes.
- Le ménage efface bien les joueurs provisoires créés il y a 7 jours ou plus.
- Un détail non dit : un accord ignoré compte dans la limite de trois accords par lien et par quart d'heure.

**5. La note de mise en ligne.**
- Le titre et la troisième puce se lisent dans un seul sens, et ne se contredisent plus.
- La phrase « après ce retour, le lien de coupure ne coupe plus le jeu » est vraie, mais incomplète (constat 4). Un jeu déjà coupé se rouvre, et c'est le cas de la fuite de données, la seule exception permise.
- Sa raison, « l'ancienne version l'ignore », ne vaut que si le retour va au bout. S'il échoue, c'est la nouvelle version qui a perdu ses droits.
- Après un retour complet, la page du lien n'existe plus du tout dans l'ancienne version. Le porteur ne lira donc pas « Ce lien n'a pas marché. ».

**6. Ce que l'auteur n'a pas vu.** Les constats 1 à 4, et les remarques 1 et 3.

## Constats

### Bloquant

Aucun.

### À corriger

**1. La fin d'un geste ignoré libère les boutons du défi suivant.**
- Lieu : `jeu/public/ecrans/entree.js`, `geste`, sa fin (`finally`), et son `catch`.
- Ce qui arrive : la garde arrête le geste de Thomas, mais sa fin remet « occupé » à faux et redessine. Si un geste de Léa est en route, ses boutons redeviennent actifs. Joué : deux accords partent pour le lien de Léa. Le vrai serveur ferait deux joueurs provisoires, dont un orphelin.
- Gravité : faible. Il faut deux échanges en route et un second toucher.
- Correction proposée : `geste` lit le numéro du défi au départ. À la fin, il ne touche à « occupé » et à l'avis que si le numéro n'a pas changé. Un test sur le modèle de la sonde A.

**2. Après la garde d'`accepter`, le rangement de la session laisse une fenêtre.**
- Lieu : `jeu/public/ecrans/entree.js`, `accepter`, les lignes après `await g.rangerJeton(…)`.
- Ce qui arrive : un lien touché pendant l'écriture du trousseau s'ouvre sans session. L'accord de Thomas marque ensuite « accord fait » sur l'écran de Léa. La carte ne s'y ouvre pas, et la réponse part avec la session de Thomas. C'est le dommage de la deuxième sonde de la revue précédente.
- Gravité : très faible. La fenêtre est la durée d'une écriture du trousseau, quelques millisecondes sans doute. Je l'ai jouée avec une écriture ralentie à 1,5 seconde.
- Correction proposée : relire le numéro après `rangerJeton`. S'il a changé, ne rien marquer, et faire rouvrir le lien affiché, cette fois avec la session : le serveur répond alors « un défi à la fois ». Sinon, écrire cette limite dans le commentaire et dans le rapport.
- Le titre du commit `2b95f44` dit « aucune réponse tardive » : c'est trop fort tant que les constats 1 et 2 restent.

**3. Quatre gardes n'ont aucun test.**
- Lieu : `jeu/public/ecrans/entree.js`, `chargerLeTexte`, `chargerLeBilan`, `chargerLaCarte`, et le numéro ajouté dans `ouvrirLeLien`.
- Ce qui arrive : retirées toutes les quatre, les 37 tests de l'entrée passent.
- Correction proposée : un test pour chacune. Pour `ouvrirLeLien` : le même lien touché, puis un autre, puis le premier de nouveau. Sinon, dire dans le rapport qu'elles ne sont pas testées.

**4. La note : la phrase sur le lien de coupure dit moins que ce qui arrive.**
- Lieu : `docs/etape-6/sortie/note-mise-en-ligne.md`, règle 1, troisième puce.
- Ce qui arrive : le porteur qui a coupé le jeu pour une fuite, puis revient en arrière, rouvre le jeu sans le savoir. La note le dit plus haut, mais pas ici, où il décide.
- Proposé : « Sachez qu'après ce retour, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. »

### Remarques

1. **La révélation perdue (sonde D).** Avant ce tour, une réponse revenue après un autre lien touché montrait sa révélation. Elle est maintenant ignorée, bien que comptée. Ce n'est pas pire que toucher ce lien une seconde plus tard : la révélation affichée est alors déjà effacée. Le rapport de l'auteur ne le dit pas.
2. **Le test du renvoi tourne en temps réel.** Une horloge simulée de Playwright le rendrait instantané et sans marge. Non bloquant.
3. **Les gardes ne couvrent qu'un mélange parmi d'autres.** Le commentaire du type de la porte web pourrait dire que le mélange avec l'ancien `textes-web.js` n'est pas gardé, et pourquoi.
4. **La note, « le jeu ne s'affiche pas ».** Avec les gardes, une page mélangée peut maintenant vivre. Elle ne suit alors pas un « Me déconnecter » fait ailleurs, jusqu'au rechargement. La puce des « pages déjà ouvertes » pourrait la nommer.
5. **Le commentaire du numéro de défi** cite deux fois `/api/accord` sur une ligne trop longue. À remettre en forme.
6. **Les copies des rapports précédents.** L'auteur dit y avoir noté « trois gestes, pas un seul ». Les copies du dossier des rapports ne portent pas cette note.

## Ce qui n'a pas été vérifié

- Les sondes contre le vrai serveur : elles ont tourné contre le faux serveur des tests. Ce que le vrai serveur ferait est lu dans ses routes.
- La durée réelle d'une écriture du trousseau sur un iPhone.
- Les échanges des écrans du compte, et l'ordre inverse de la sonde C : lus seulement.
- Les mélanges autres que ces deux-là.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo. Le filtre PowerShell n'est pas rejoué.
- Les mesures en 360 × 640 du commentaire de `textes-web.js` : non refaites.
- C'est un second regard, pas un regard indépendant.

## État laissé

- La base du port 55021 est arrêtée, son dossier effacé.
- La copie est propre sur `5713f5d`. Seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé.
- Un écart à l'interdit des processus détachés : pour l'essai sous charge, j'ai lancé quatre boucles de calcul en fond, limitées à 40 secondes. Elles se sont arrêtées seules, et je l'ai vérifié.
- Mes sorties sont dans le scratchpad, sous `revue-integ1t4`.

**Migration : non.** Aucun fichier de migration ni droit de base ne change dans ces six commits.

Décisions antérieures touchées par cette revue : aucune. Le constat 4 propose de changer une phrase décidée par délégation à ce tour.
