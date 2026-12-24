<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, huitième tour : la revue de code

## Verdict

**OK avec corrections.**

**Peut partir pour Chrome : oui.** Aucune correction n'est à attendre avant la mise en ligne. Le constat 1 (la seconde boucle, dans `compte.js`) est à corriger au tour suivant, vite.

- La boucle du texte suivant et du bilan est finie : je n'ai trouvé aucun chemin qui redemande sans fin dans `entree.js`.
- La seconde boucle, celle de `compte.js`, est bien dans `8483413`. Je l'ai mesurée. Elle est identique dans la version en ligne (`38fffe7`).
- La note est exacte et suit D-119 point 2.
- Les sondes G, M, D et L testent ce qu'elles disent.

Relu : `8483413`, branche `integration-1-porte-web`, six commits depuis `1f64526`.

## Les vérifications (sur `8483413`, base jetable au port 55035)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… » ; 203 sur 203 (13 suites) |
| Les tests de l'entrée et de « Rien n'a été effacé » | 125 sur 125, aucun échec |

Node est en 22.23.5. La machine était chargée (charge autour de 4).

## La boucle du texte suivant et du bilan (point 1 du brief)

- **Elle est finie.** `chargerLeTexte` et `chargerLeBilan` passent par `refusDuChargement` (`entree.js`, l. 281-285). Un refus autre que les trois codes pose l'avis et « Réessayer », sans rien redemander. Un des trois codes relit l'état une fois, et la relecture ne repart pas.
- **Aucun chemin sans fin trouvé.** Ma sonde E refuse le texte à chaque fois avec « l'étape a changé ». Chaque événement coûte 2 demandes du texte et 1 ou 2 de l'état, puis tout s'arrête :

  | Événement | Demandes du texte | Demandes de l'état |
  |---|---|---|
  | « Texte suivant » | 2 | 1 |
  | « Réessayer », chaque fois | 2 | 1 |
  | Un retour du réseau (`online`) | 2 | 2 |
  | Trois retours du réseau ensemble | 4 | 4 |

- **« Réessayer » ramène au texte.** Dans la sonde E, le serveur revenu, le texte 2 arrive et son titre a la main. Les tests B à B5 et celui du bilan le vérifient aussi.
- **Après un refus sans changement d'étape, un état relu ne redemande rien.** L'étape reste « révélé », et `entree.charger` s'arrête là (l. 1040). Seul « Réessayer » redemande. Le commentaire d'`aRecharger` (« un état relu plus tard le redemande ») n'est vrai qu'après une relecture, quand le texte est oublié.
- **Le compte `relectures` ne peut pas rester bloqué par une erreur.** Il redescend dans un `finally` : une erreur réseau ou une exception le décompte. Il reste au-dessus de zéro tant que `g.actualiser()` n'a pas fini, donc aussi pendant l'envoi de l'abonnement au message, pour un compte (`app.js`, `preparerMessage`). Voir la remarque 2. Lu, pas joué.
- **Les autres écrans.** J'ai relu `cercles.js`, `revelation.js` et `reglages.js` : la conclusion de l'auteur y tient.
  - `cercles.js` et `revelation.js` ne relisent l'état que faute de session.
  - `reglages.js` marque le chargement fait avant de relire, et ne se relance au dessin que si aucun avis n'est posé (l. 463 et 649).
  - **Pour `compte.js`, sa conclusion est incomplète.** Il cherchait un refus qui relit l'état. La boucle y vient d'un serveur injoignable (constat 1).

## Constats

### Bloquant

Aucun.

### À corriger

**1. Une seconde boucle de demandes, dans `compte.js`, quand le serveur ne répond pas (ancienne, hors du tour).**
- **Lieu** : `jeu/public/ecrans/compte.js`.
  - `chargerLeCompte`, l. 224, remet `etatCompte` à `'a_charger'`. `assurerLeCompte`, l. 234-237, appelé à chaque dessin (l. 700), relance la demande.
  - `chargerRejoindre`, l. 453, fait pareil avec `etatRejoindre`. `dessinerRejoindre`, l. 652-654, relance.
- **Ce qui casse** : sans réponse valable, l'écran est remis « à charger », puis redessiné. Le dessin relance la demande, qui échoue, et ainsi de suite.
- **Mesuré sur `8483413`**, contre le faux serveur, pendant 2 secondes :

  | Cas | Demandes en 2 s |
  |---|---|
  | Écran du compte, `GET /api/compte` coupé | 571 |
  | Écran du compte, réponse 503 qui n'est pas une enveloppe | 439 |
  | Rejoindre, `GET /api/rejoindre` coupé | 543 |

- La boucle s'arrête dès que le serveur répond : 0 demande dans la demi-seconde suivante.
- **Quand** : un joueur sur l'écran du compte après son bilan, ou sur Rejoindre, pendant que le serveur est injoignable.
  - Le cas de la page 503 compte : `client.js` (l. 137-142) traite toute réponse qui n'est pas la nôtre comme « injoignable ». Je suppose que c'est ce que rend l'hébergeur quand le serveur est à zéro, donc pendant la coupure que la note décrit. Non vérifié chez Scalingo.
  - Si le serveur se tait, la demande attend son délai avant d'échouer, et le rythme tombe d'autant.
  - Hors ligne, les demandes échouent sans quitter le téléphone : rien n'arrive au serveur, mais la page tourne à vide.
- **Même défaut en ligne** : les mêmes lignes sont dans `38fffe7` (l. 197, 208, 406, 587). Ce tour ne l'aggrave pas.
- **Faut-il attendre sa correction ? Non.**
  - La version en ligne a déjà cette boucle, et en plus celle du texte suivant, que cette version retire. Attendre garde les deux en ligne.
  - Elle ne touche que deux écrans de passage.
  - Elle ne part que serveur injoignable, et s'arrête seule à son retour.
- **Correction proposée** : sur `!r.joint`, ne pas remettre « à charger ». Poser un état « injoignable » avec l'avis et « Réessayer », comme `revelation.js` (l. 172 et 600) ou l'écran du lien (`entree.js`, l. 993-998). Un test borne le compte des demandes, sur le modèle de la sonde B.

**2. L'écran « Réessayer » n'a pas de titre : la main n'est sur rien.**
- **Lieu** : `jeu/public/ecrans/entree.js`, `dessinerARecharger`, l. 916-921.
- **Ce qui casse** : à l'arrivée de l'écran, puis après chaque « Réessayer » refusé, l'élément qui a la main est `BODY` (mesuré dans Chromium, sonde E). L'avis porte `role="status"`. Qu'un vrai VoiceOver le lise à ce moment n'est pas vérifié.
- **Gravité** : faible. Avant, c'était une attente vide. L'auteur le signale.
- **Correction proposée** : un titre qui reçoit la main, ou la main rendue à « Réessayer » après un échec. À faire juger par UX. Ne retient pas la mise en ligne.

### Remarques

1. **Trois gardes du tour sans test.** Voir le tableau des contre-épreuves : la descente de `relectures`, l'avis retiré par `rechargePasse`, et le chemin « un état relu redemande le texte et passe ». Pour l'avis, « Réessayer » le retire déjà au début de son geste.
2. **`relectures` reste levé pendant l'envoi de l'abonnement** (compte seulement). Si cet envoi tarde, un refus « l'étape a changé » revenu entre-temps donne « Ça n'a pas marché » et « Réessayer », et « Réessayer » aussi. L'état relu suivant (retour au premier plan) en sort. Ce n'est pas une boucle. Lu, pas joué.
3. **Le commentaire d'`aRecharger`** (l. 118-121) est à préciser : voir plus haut.
4. **La note, règle 1** : « Sachez qu'après ce retour, s'il va au bout » suit maintenant « Si le retour est allé au bout ». La condition est dite deux fois. C'est la lettre de D-119 point 2 b : je ne propose pas d'y toucher.
5. **La note, règle 1, ancien** : « Remettez la nouvelle avec nous dès que possible » ne rappelle pas la fenêtre de 17h30 à 18h30 de la puce suivante. Un lecteur pressé peut les opposer. Non changé par ce tour.
6. **Le renvoi de la note** vers `integration1-tour7-revue-code.md` : ce fichier n'est pas dans cette branche. Même cas que la remarque 7 de la revue précédente.
7. **Le rapport de l'auteur** donne six contre-épreuves « et eux seuls » sur 125 tests. Je les ai refaites sur 18 tests seulement (voir plus bas).

## La note (point 2 du brief)

- **La règle 1 est exacte et sans contradiction avec D-119 point 2.**
  - Le titre est celui du point 2 a, mot pour mot.
  - La troisième puce est, seule, la phrase du point 2 b, mot pour mot.
  - « sauf fuite » n'y est plus.
  - La règle des heures vient après. « ce retour » désigne bien le retour allé au bout.
  - La parenthèse de la fuite s'accorde avec la puce « Le lien de coupure n'existe pas encore » et avec le point 2 a (une fuite se traite par la coupure, à toute heure).
- **La puce « Les pages déjà ouvertes dans Chrome » est juste.**
  - « elle peut ne pas suivre » (point 2 d) est gardé.
  - « marche parfois. Dans ce cas, » retire le faux lien de cause des deux-points.
  - Cela s'accorde avec `app.js` (l. 515-519) : avec l'ancien pont, la page ne suit pas.
- Les points 2 c et 2 e ne sont pas touchés par le tour. Je ne les ai pas relus.

## Les sondes et le commentaire (point 3 du brief)

- **G** : teste bien que la main ne va pas au titre de la carte derrière la feuille. Elle tombe quand la garde du numéro part.
- **M** : teste bien l'oubli de la marque à une nouvelle session. Elle tombe quand cet oubli part.
- **D** : teste bien le compte des envois en route. Elle tombe sans lui.
- **L** : teste bien la main au titre du premier texte. Elle tombe sans la ligne ajoutée dans `ouvrirLeLien`.
- **Le commentaire de `relire`** est exact : il dit ce que la garde empêche, et ce que fait `relectures`.

## Les défauts nouveaux (point 4 du brief)

- **Aucune régression trouvée.**
- **Les courses** : deux relectures à la fois se comptent. Un lien touché pendant un chargement arrête sa réponse par le numéro du défi. « Réessayer » ne se touche pas deux fois : il passe par `geste`.
- **Les états collés** : `aRecharger` s'oublie avec le défi (`oublierLeDefi`) et quand le chargement passe.
  - Sur l'écran de fin, un « Réessayer » du texte resté en mémoire mène quand même au bilan. Lu, pas joué.
  - Pour un joueur inscrit venu par la ligne d'Aujourd'hui, un texte refusé donne « Réessayer », sans autre sortie tant que le serveur refuse. Avant, c'était une attente vide. Lu, pas joué.
- **VoiceOver** : le constat 2.

## Les contre-épreuves

Chaque garde a été retirée seule dans `entree.js`. Ont tourné les 18 tests nommés « sonde » et celui du bilan, pas les 125. Sans rien casser : 18 sur 18. Le fichier a été remis par `git checkout` après chaque essai.

| Ce que j'ai cassé | Résultat |
|---|---|
| La règle des trois codes : tout refus relit l'état | 6 échecs : B, B2, B3, B4, B5 et le bilan. De 137 à 148 demandes au lieu de 1 ou 2 |
| La garde `relectures` | 2 échecs : B4 et B5, avec 110 et 114 demandes du texte au lieu de 2 |
| La garde du numéro dans `relire` | 1 échec : G |
| La main au titre dans `ouvrirLeLien` | 1 échec : L |
| Le compte des envois en route | 1 échec : D |
| L'oubli de la marque à une nouvelle session | 1 échec : M |
| « Réessayer » retiré de l'écran de fin (`finEntree.dessiner`) | 1 échec : le bilan |
| **La descente de `relectures` retirée** | **18 sur 18 : aucun test ne le voit** |
| **L'avis laissé par `rechargePasse`** | **18 sur 18 : aucun test ne le voit** |

État final : `git status` ne montre que `jeu/node_modules`, `git diff` est vide, la tête est `8483413`.

## Le commit `f62e1f7` (point 6 du brief)

Non, il ne faut pas s'en soucier avant la fusion.
- Le message est entier. Seul l'affichage sur une ligne est long.
- Le reprendre change l'identifiant des six commits, dont `8483413`, que cette revue et le rapport de l'auteur citent. La version relue ne serait plus celle qui part.

## Migration

- **Ce tour : non.** Il ne touche que la note, `entree.js` et son fichier de tests.
- **Ce qui part depuis `38fffe7` : oui.** `jeu/src/base/migrations/0013-coupure.sql` vient des tours d'avant. Je ne l'ai pas relu.

## Ce que je n'ai pas pu vérifier

- Le socle entier, la suite du navigateur entière et les tests de l'interface : pas rejoués. J'ai rejoué les types, le contrôle, la construction et les 125 tests de l'entrée.
- Les contre-épreuves sur les 125 tests : faites sur 18. Le « eux seuls » de l'auteur n'est confirmé que dans ces 18.
- Tout a tourné contre le faux serveur, sans délai de réseau. Les rythmes mesurés sont des plafonds.
- Ce que l'hébergeur répond quand le serveur est à zéro : supposé, pas vu.
- `moi.js`, `aujourdhui.js` et `repondre.js` : pas relus pour la boucle.
- Le reste de ce qui part depuis `38fffe7` (242 fichiers) : hors de cette revue.
- VoiceOver lui-même, WebKit, un vrai téléphone, Scalingo.
- Les corrections proposées : aucune n'a été essayée.
- C'est un second regard, pas un regard indépendant.

## État laissé

- La base du port 55035 est arrêtée, son dossier `(base jetable de la revue)` effacé.
- Rien n'est commité ni poussé. Aucun fichier écrit hors du scratchpad.
- Deux commandes ont été passées en arrière-plan par l'outil, pas par moi : le démarrage de la base et la première série de tests. Les deux sont finies.
- Mes sondes ont été ajoutées à `jeu/tests/navigateur/entree.test.ts` le temps d'un passage, puis retirées par `git checkout`.
- Mes sondes, mes scripts et mes sorties sont dans `(scratchpad de la session) rev8/` (les sondes : `(scratchpad de la session) rev8/sondes.ts`).
- Rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans un dossier `a-ne-pas-ouvrir`.

Décisions antérieures touchées par cette revue : aucune.
