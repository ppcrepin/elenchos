# Intégration 1, quatrième tour : les réponses tardives et le pont en ligne

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- **Six commits**, un par sujet, après `be851a8`, dans la copie de travail de la branche `integration-1-porte-web`. Rien n'est poussé.
  - `971ce64` : constat 1, les gardes servent au pont réellement en ligne.
  - `2b95f44` : constat 2, le numéro de défi et les gestes de l'entrée.
  - `5713f5d` : constat 2, un geste trouvé en plus, le renvoi automatique.
  - `94a3e16` : constat 3, la note de mise en ligne.
  - `424cd18` : remarque 2, le commentaire de `textes-web.js`.
  - `f3c156e` : remarque 3, les trois libellés des tests.
- **Migration : non.**
- **`jeu/public/` est touché** par les constats 1 et 2. Il faut une nouvelle version iPhone pour que le constat 2 s'y voie. Le constat 1 ne change rien sur l'iPhone : ses gardes ne servent que dans Chrome.
- **Le pont en ligne n'a pas un geste en moins, mais trois.** Les trois sont gardés, et le test du mélange les retire tous.
- **Un geste de plus avait le défaut du constat 2** : le renvoi automatique d'une réponse restée sans réponse. Il est corrigé et testé.
- **Le vrai serveur, lu sans le changer**, compte toujours une réponse pour le défi de la session qui l'envoie, jamais pour le défi affiché. Le détail est plus bas.
- Toutes les vérifications passent (dernière partie).

## Constat 1. Les gardes servent au pont réellement en ligne

**Fait** (`971ce64`).

**Comparaison geste par geste** du pont en ligne (`38fffe7`) avec celui de la branche :
- Les fonctions exportées sont les mêmes, et les méthodes de l'icône aussi.
- Les gestes communs de la porte web n'ont changé que dans leurs commentaires.
- Il manque exactement trois gestes au pont en ligne : `depuisLIcone`, `surJetonRetire` et `navigateurDeconnecte`.

**Les gardes** :
- `depuisLIcone` était déjà gardé dans `phrasesDuMessage` (troisième tour).
- `surJetonRetire` est gardé dans `demarrerDansLeNavigateur` (`app.js`). Sans lui, la page ne suit pas tout de suite une déconnexion faite dans un autre onglet, comme avant l'intégration.
- `navigateurDeconnecte` est gardé dans `auPremierPlan` (`app.js`). Sans lui, le retour au premier plan relit l'état, comme avant.
- Dans le type de la porte web (`ecrans/type.js`), les trois gestes deviennent facultatifs, avec la raison.

**Le test du mélange** retire les trois gestes, dans la fenêtre de l'icône. L'attente se dessine, et les phrases de l'onglet sont aux trois endroits. Le retour au premier plan relit l'état et l'écran reste chargé. La page ne signale aucune erreur.

**Le harnais refuse une liste vide.** Une liste vide ne retirerait rien : le harnais lève une erreur, et un test le vérifie.

**Contre-épreuves**, chacune remise en place et vérifiée octet pour octet :
- sans la garde de `surJetonRetire`, le test du mélange échoue ;
- sans celle de `navigateurDeconnecte`, il échoue aussi : l'état n'est jamais relu ;
- sans celle de `depuisLIcone`, il échoue encore ;
- un harnais qui accepte la liste vide fait échouer son test.

**Corrigés** : le commentaire de `phrasesDuMessage` nomme maintenant le pont en ligne avant l'intégration 1 (`38fffe7`). Mes deux rapports précédents portent une note : le pont en ligne a trois gestes en moins, pas un seul.

**À savoir, non corrigé.** Depuis `38fffe7`, `textes-web.js` a gagné trois clés (`refuseIcone`, `rienAfficheIcone`, `infos`), et `explication` a changé. Un mélange de nouveaux écrans avec l'ancien `textes-web.js`, dans la fenêtre de l'icône, chercherait `refuseIcone`, qui n'y est pas. La règle « mettre en ligne quand personne ne joue dans Chrome » couvre ce cas, comme les autres mélanges.

## Constat 2. Les autres réponses tardives

**Fait** (`2b95f44` et `5713f5d`).

**Le compteur.** La mémoire de l'entrée (`ecrans/entree.js`) porte un numéro de défi. `oublierLeDefi` l'avance : un nouveau lien, un défi fini, un refus. Il n'est jamais remis à zéro. Chaque geste le lit avant son échange. Au retour, s'il a changé, le geste s'arrête sans rien toucher.

**Les gestes gardés** :
- l'ouverture du lien. La garde du jeton y était déjà. Le numéro couvre en plus le même lien touché de nouveau après un autre ;
- `accepter`, l'accord. S'il est ignoré, sa session n'est pas rangée ;
- `envoyer`, la réponse ;
- `chargerLeTexte`, `chargerLeBilan`, `chargerLaCarte` ;
- le renvoi automatique (`attendreLeReseau`), trouvé en plus. Sa minuterie de 15 secondes survit à l'oubli du défi, puis lit l'attente du défi suivant. Quand les deux textes ont le même identifiant, elle renvoyait la réponse du nouveau défi avant son heure. Ce renvoi est unique : il était gâché.

**Laissés tels quels, avec la raison** :
- `relire` : tout ce qu'il change l'est avant son échange, et il ne vient qu'après le contrôle de son appelant ;
- « Effacer mes réponses » : sa fin doit toujours se dire, et il a déjà sa propre garde ;
- la feuille « Qui, durée, droits » : son contenu est le même pour tous, et sa réponse n'ouvre rien ;
- les échanges des écrans du compte (`ecrans/compte.js`), qui suivent le défi. Pendant eux, le défi est encore en cours. Le serveur répond donc « Un défi à la fois » à tout autre lien, et aucun autre défi ne prend l'écran. Je ne les ai pas sondés.

**Les tests**, un par sonde de la revue, plus un pour le renvoi. Chaque fois, le lien de Léa s'ouvre pendant un échange du défi de Thomas.

| Test | Ce qu'il vérifie | Contre-épreuve |
|---|---|---|
| L'accord échu | L'accord de Thomas répond « lien échu ». L'écran de Léa reste tel quel : pas de « Ce lien ne marche plus ». | Sans la garde d'`accepter` : échoue. |
| L'accord réussi | L'accord de Thomas réussit, mais sa session n'est pas rangée. La carte de Léa s'ouvre, son accord part sans session, avec son lien, et fait sa session à elle. | Sans la garde d'`accepter` : échoue. |
| La première réponse d'un joueur inscrit | La réponse au défi de Thomas arrive après l'ouverture du lien de Léa. L'écran de Léa reste : la révélation de Thomas ne vient pas sous son nom. | Sans la garde d'`envoyer` : échoue. |
| Le renvoi | L'envoi de Thomas reste sans réponse, puis celui de Léa, trois secondes plus tard. À l'heure de la minuterie de Thomas, rien ne repart. Celle de Léa renvoie une fois, à son heure. Le test prend une vingtaine de secondes, en temps réel. | Sans la garde du renvoi : la réponse de Léa repart à l'heure de Thomas (2 envois au lieu de 1). |

Les contre-épreuves se croisent. Sans la garde d'`accepter`, seuls les deux tests de l'accord échouent. Sans celle d'`envoyer`, seul celui de la réponse échoue. Dans sa forme finale, le test du renvoi est passé deux fois seul, puis dans la suite entière. Au premier commit du constat, les cinq fichiers du navigateur qui passent par l'entrée passaient : 127 tests.

**Ce que ferait le vrai serveur** d'une réponse partie avec la session d'un autre défi. Je l'ai lu dans les routes de l'entrée du serveur, sans les changer.
- **La réponse vaut toujours pour le défi de la session.** Le serveur ne sait rien de l'écran affiché. La réponse d'un joueur provisoire ne porte pas de lien : le serveur prend le défi en cours rangé pour ce joueur. Celle d'un compte qui a déjà un défi en cours est refusée si elle porte un autre lien (« étape incorrecte »).
- **Le texte seul départage.** La réponse ne porte que le texte, la position, la raison et le pari. Si le texte est celui que le défi de la session attend à ce rang, elle est enregistrée pour ce défi-là. C'est possible : les trois textes d'entrée d'un cercle viennent du lot du moment, et deux cercles nés du même lot ont les mêmes. Sinon, le serveur refuse (« étape incorrecte » ou « déjà répondu »).
- **Exemple, avant la garde de l'accord.** La session née de l'accord de Thomas restait rangée sous l'écran de Léa. La réponse au premier texte de Léa partait avec elle. D'après le code, le serveur l'aurait comptée pour le défi de Thomas, si leurs premiers textes étaient les mêmes.
- **Le serveur n'ouvre jamais un second défi à une session.** Avec un défi en cours, il répond « Un défi à la fois » à l'ouverture d'un autre lien, et « étape incorrecte » à son accord.
- **La session d'un accord ignoré** est celle d'un joueur provisoire, avec son accord et son défi en cours, sans réponse. Plus personne ne s'en sert. Le ménage quotidien efface les joueurs provisoires créés il y a 7 jours ou plus.
- **La troisième sonde, sur le vrai serveur.** Le serveur traite la première réponse dès qu'il la reçoit : le lien de Thomas est lié au joueur, et son défi s'ouvre. Seule la réponse revient en retard. Si l'ouverture du lien de Léa arrive au serveur après, il répond « Un défi à la fois ». Si elle arrive avant, comme dans le test, l'écran de Léa s'ouvre. Sa réponse part alors avec le lien de Léa, alors que le défi en cours du joueur est celui de Thomas : le serveur la refuse (« étape incorrecte »). Rien ne s'enregistre au mauvais défi.

## Constat 3. La note de mise en ligne

**Fait** (`94a3e16`), décidé par délégation.
- **Le titre de la règle 1** devient : « Après un retour en arrière, il reste toujours un geste à faire. Et jamais de retour en arrière entre 17h30 et 18h30, sauf fuite de données. »
- **La troisième puce** dit « ne revenez jamais en arrière ». Elle garde sa raison, le message de 18h retardé. Elle donne la fuite de données comme seule exception, et rappelle qu'après ce retour le lien de coupure ne coupe plus le jeu : l'ancienne version l'ignore.
- **La puce de repli du filtre** ajoute : « ou si tout le journal s'affiche sans tri ».
- L'en-tête et les renvois de la note citent la revue du troisième tour.

## Remarque 2. Le commentaire de `textes-web.js`

**Fait** (`424cd18`). Le commentaire ne cite plus la mesure du lot A. J'ai refait la mesure sur l'état actuel de la branche, en 360 × 640, dans Chromium :
- l'une et l'autre phrase prennent deux lignes ;
- sans « Déjà joué », l'attente tient tout juste (640 px sur 640) ;
- avec trois pseudos de 24 signes, elle déborde de 90 px (666 pour 576 sous le titre), avec l'une comme avec l'autre phrase.

La phrase courte ne gagne donc rien. Seul le commentaire change ; le texte affiché reste le même.

## Remarque 3. Les libellés des tests

**Fait** (`f3c156e`). Dans `porte-web.test.ts`, les trois « l'explication courte » deviennent « l'explication sans « Chaque soir à 18h » ».

## Vérifications

Sur le dernier commit (`5713f5d`) :
- les deux typages : 0 erreur ;
- `controle` : code 0, « Contrôle : OK » ;
- la construction : code 0, 203 tests sur 203 ;
- l'interface : 43 tests sur 43 ;
- le socle, sur une base jetable créée pour ce tour, arrêtée et effacée à la fin : 697 tests sur 697 (78 suites) ;
- tout le navigateur : 409 tests sur 409 (74 suites ; 404 au tour précédent, plus les 5 tests de ce tour).
