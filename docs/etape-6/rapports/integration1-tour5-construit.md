# Intégration 1, cinquième tour : la fin des gestes et la fenêtre du trousseau

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- **Huit commits**, un par sujet, après `5713f5d`, dans la copie de travail de la branche `integration-1-porte-web`. Rien n'est poussé.
  - `999ac83` : remarque 5, le commentaire du numéro de défi.
  - `9620db8` : constat 1, la fin d'un geste.
  - `f3bb747` : constat 2, la fenêtre du trousseau.
  - `c33b362` : constat 3, les quatre gardes sans test.
  - `f3543c1` : constat 4, la note, après un retour en arrière.
  - `103697a` : remarque 4, la note, la page mélangée.
  - `3c69872` : remarque 3, le commentaire du type de la porte web.
  - `afe6738` : remarque 2, le test du renvoi sur l'horloge simulée.
- **Migration : non.**
- **`jeu/public/` est touché** par quatre commits. Deux changent le jeu (`9620db8`, `f3bb747`) : il faut une nouvelle version iPhone pour qu'ils s'y voient. Les deux autres ne changent que des commentaires (`999ac83`, `3c69872`).
- **Six nouveaux tests**, chacun avec sa contre-épreuve. Le test du renvoi passe de 19 secondes à 2.
- **La nuance sur le titre de `2b95f44`** est écrite dans les messages des deux commits des constats 1 et 2. L'historique n'est pas réécrit.
- Toutes les vérifications passent (dernière partie).

## Constat 1. La fin d'un geste ignoré

**Fait** (`9620db8`).

**Le défaut.** La garde arrêtait le geste de Thomas, mais sa fin remettait « occupé » à faux et redessinait. Si l'accord de Léa était en route, son bouton redevenait actif. Un second toucher envoyait un second accord pour le lien de Léa.

**La correction.** `geste` lit le numéro du défi au départ. À la fin, il ne touche à « occupé » et à l'avis que si le numéro n'a pas changé. Il redessine toujours.

**Le test**, sur le modèle de la sonde A de la revue :
- l'accord de Thomas est en route, le lien de Léa est touché, puis l'accord de Léa part à son tour ;
- l'accord de Thomas revient : le bouton de Léa attend toujours, et un toucher n'y fait rien ;
- un seul accord part pour le lien de Léa ; une fois revenu, sa session est rangée.

Le toucher du test est forcé. Sans cela, Playwright attend qu'un bouton marqué inactif redevienne actif avant de le toucher ; un joueur, lui, touche tout de suite. Ma première version du test s'y est trompée : elle attendait l'abandon de l'accord de Léa par le client.

**Contre-épreuve** : sans la garde, le bouton redevient actif, et le test échoue là.

## Constat 2. La fenêtre du trousseau

**Fait** (`f3bb747`), avec la correction proposée par la revue.

**Le défaut.** La session part au trousseau avant d'arriver en mémoire. Un lien touché pendant cette écriture s'ouvrait donc sans session. L'accord marquait ensuite « accord fait » sur l'écran de ce lien. Sa carte ne s'y ouvrait plus, et sa réponse partait avec la session de l'autre défi.

**La correction.** `accepter` relit le numéro après avoir rangé la session. S'il a changé, il ne marque rien, et le lien de l'écran est rouvert avec la session. Le serveur répond alors « un défi à la fois », comme il le fait pour toute session qui a un défi en cours.

Ce que voit le joueur : le premier texte du défi de Thomas, avec le bandeau « Un défi à la fois : tu reprends celui qui est en cours. ». Sa carte ne revient pas, puisque son accord est fait. Le lien de Léa est rendu, comme pour tout « un défi à la fois » : il pourra le toucher de nouveau une fois ce défi fini.

**Le test**, sur le modèle de la sonde B, avec une écriture du trousseau ralentie à 1,5 seconde. Le faux pont sait maintenant écrire lentement (un nouveau réglage).
- Le lien de Léa est touché pendant l'écriture.
- Il est rouvert : sans session d'abord, puis avec celle de Thomas.
- L'écran dit « Un défi à la fois » au premier texte de Thomas, et sa carte ne revient pas.
- Aucune réponse ne part.

**Contre-épreuve** : sans la relecture, le lien n'est pas rouvert, et le test échoue là. Une sonde montre le dommage. L'écran de Léa reste, et « Favorable » n'y ouvre pas la carte, la session de Thomas au trousseau.

**Il ne reste pas de fenêtre** dans `accepter`. La suite ne fait plus qu'un échange, la relecture de l'état. Un lien touché pendant cet échange part avec la session : le serveur répond « un défi à la fois ».

## Constat 3. Les quatre gardes sans test

**Fait** (`c33b362`). Chaque test fait revenir un échange du défi de Thomas en échec réseau, après qu'un autre défi a pris l'écran. Sans garde, l'avis « Elenchos ne répond pas pour l'instant. » venait alors sur un écran qui marche.

| Garde | Le test | Contre-épreuve |
|---|---|---|
| `chargerLaCarte` | La carte de Thomas en route, le lien de Léa touché ; sans session, il s'ouvre. Pas d'avis chez Léa, et sa carte s'ouvre ensuite. | Échoue : l'avis est chez Léa. |
| `chargerLeTexte` | « Texte suivant » en route, un lien touché ; avec la session, le serveur répond « un défi à la fois ». Le texte 2 de Thomas et son bandeau, sans avis. | Échoue : l'avis est sur le texte 2. |
| `chargerLeBilan` | De même, au bilan. | Échoue : l'avis est sur le bilan. |
| Le numéro dans `ouvrirLeLien` | Le lien de Thomas, puis celui de Léa, puis celui de Thomas de nouveau. La première ouverture revient en échec après la dernière. Le texte de Thomas reste. | Échoue : l'écran « Elenchos ne répond pas » remplace le texte. |

Chaque garde a été retirée seule. À chaque fois, son test échoue, et lui seul.

**Pourquoi des échecs réseau.** Une réponse tardive réussie ne se verrait pas dans ces quatre cas. Après « un défi à la fois », le texte et le bilan qui reviennent sont ceux du même défi. La carte est la même pour tout le monde. Seul l'échec y laissait une trace. Les réponses du faux serveur sont celles du vrai : sans session, un lien s'ouvre ; avec une session qui a un défi en cours, il répond « un défi à la fois ».

## Constat 4. La note, après un retour en arrière

**Fait** (`f3543c1`), décidé par délégation. La troisième puce de la règle 1 dit maintenant : « Sachez qu'après ce retour, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. »

## Les remarques

**Remarque 1. La révélation perdue.** Prenons une réponse partie, puis un autre lien touché avant son retour. Le serveur compte la réponse et le pari, mais la révélation de ce texte n'est jamais montrée. Le jeu reprend au texte suivant.
- C'est acceptable, pour deux raisons.
- Le joueur qui toucherait ce lien une seconde plus tard perdrait de même la révélation déjà affichée.
- La montrer par-dessus l'écran du nouveau lien, c'était le défaut corrigé au tour précédent.
- Rien n'est perdu au serveur : seul cet écran manque.

**Remarque 2. Le test du renvoi sur l'horloge simulée** (`afe6738`). Fait, parce que c'est sûr ici.
- L'horloge n'est posée que pour ce test, par une nouvelle option du harnais, avant le chargement de la page.
- Le temps y coule comme d'habitude. Le test l'avance d'un coup jusqu'à la minuterie de Thomas, puis jusqu'à celle de Léa.
- Les vérifications lisent l'heure de la page.
- Le test a passé cinq fois de suite, en 2 secondes environ, au lieu de 19. La contre-épreuve échoue deux fois sur deux.
- Une limite : un renvoi fautif doit atteindre le faux serveur dans les 300 millisecondes réelles qui suivent l'avance. Sous forte charge, la contre-épreuve pourrait le manquer. Avec la garde, en revanche, le test ne peut pas échouer à tort.

**Remarque 3. Le mélange non gardé** (`3c69872`). Le commentaire du type de la porte web dit que les gardes ne couvrent qu'un mélange. Avec l'ancien `textes-web.js`, la fenêtre de l'icône montre « Elenchos n'a pas pu démarrer. » jusqu'au rechargement. Ce mélange n'est pas gardé : d'autres ne peuvent pas l'être du tout. La protection est la règle « mettre en ligne quand personne ne joue dans Chrome ».

**Remarque 4. La page mélangée** (`103697a`).
- La puce « Les pages déjà ouvertes » le dit maintenant : une page ouverte pendant le chevauchement, avec un morceau de chaque version, peut marcher, mais elle ne suit pas un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge.
- **J'ai aussi changé la puce « Le moment »**, sans qu'on me l'ait demandé. Elle disait « le jeu ne s'affiche pas », ce qui contredisait la nouvelle phrase. Elle dit maintenant « le jeu peut alors ne pas s'afficher ». C'est toujours le cas pour d'autres mélanges.

**Remarque 5. Le commentaire du numéro de défi** (`999ac83`). Il est remis en forme : chaque échange n'y est cité qu'une fois, en liste. Les constats 1 et 2 y ont ajouté leur ligne.

**Remarque 6 de la revue** (les copies des rapports). Mes notes « trois gestes, pas un seul » sont dans mes rapports du scratchpad. Les copies du dossier des rapports sont celles de l'orchestrateur : je n'y ai pas touché.

## Un détail du serveur, relevé par la revue

Un accord ignoré compte dans la limite de trois accords par lien et par quart d'heure. La réouverture du constat 2 n'en ajoute pas : elle n'envoie qu'une ouverture de lien.

## Vérifications

Sur le dernier commit (`afe6738`) :
- les deux typages : 0 erreur ;
- `controle` : code 0, « Contrôle : OK » ;
- la construction : code 0, 203 tests sur 203 (13 suites) ;
- l'interface : 43 tests sur 43 (8 suites) ;
- le socle, sur une base jetable au port 55111, créée pour ce tour : 697 sur 697 (78 suites), en 2 minutes 36. La base est arrêtée et son dossier effacé ;
- tout le navigateur : 415 sur 415 (76 suites). C'est 409 au tour précédent, plus les 6 tests de ce tour.

Le navigateur a tourné au premier plan, en deux moitiés : 11 fichiers en 2 minutes 47, puis 10 fichiers en 4 minutes 19. Rien d'autre n'a tourné en tâche de fond que le serveur de la base jetable, lancé selon la procédure donnée.

## Ce qui n'a pas été vérifié

- La durée réelle d'une écriture du trousseau sur un iPhone.
- Les tests ont tourné contre le faux serveur. Ce que ferait le vrai est lu dans ses routes.
- Les échanges des écrans du compte. Pour « Rejoindre », la revue juge le cas bénin : les choix faits sur un lien touché à ce moment sont perdus.
- Rien sur un vrai téléphone, ni dans WebKit.
