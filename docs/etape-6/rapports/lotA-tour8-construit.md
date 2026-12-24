# Lot A, huitième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Ce tour part de `163b0b1` et ajoute quatre commits : un par sujet, et un de plus pour un test de la boucle. Rien n'est poussé, fusionné ni réécrit.

## Les commits

| Commit | Sujet | Point de la revue |
|---|---|---|
| `0133b00` | « C'est fait. À 18h. » ne prend la main qu'une fois au succès du geste | constat 1 |
| `10d12b1` | Un serveur qui refuse Aujourd'hui sans fin ne fait plus tourner l'onglet en boucle | remarque 3 |
| `dc788f9` | Le faux serveur du test d'entrée sert Rejoindre : le test du joueur inscrit ne vacille plus | remarque 4 |
| `72e7feb` | La borne des relectures, jouée aussi avec une réponse d'Aujourd'hui gardée | remarque 3, suite |

Les fichiers touchés :
- `app.js` et `ecrans/aujourdhui.js` ;
- deux fichiers de test : celui de l'attente d'Aujourd'hui et celui de l'entrée.

Aucun mot nouveau : la panne montrée après la borne dit la phrase du serveur muet et « Réessayer », qui existaient. Aucun `A_ECRIRE`.

## La phrase corrigée du rapport précédent (remarque 7)

Le rapport du septième tour disait : « Aucun fichier partagé n'est touché. » C'était faux.
- `app.js` est partagé avec le lot 7 écrans, qui change lui aussi sa fonction `rendre`. Le septième tour y avait touché.
- La phrase juste, pour le septième tour : aucun des cinq fichiers de la liste des fichiers partagés n'est touché, ni `entree.js` ; `app.js`, que le lot 7 écrans change aussi, l'est.

Pour ce tour-ci :
- **Les cinq fichiers de la liste** : aucun n'est touché.
- **`app.js`** : `rendre` n'est pas touché. Seules `abonner` et `abonnerLeNavigateur` changent : deux commentaires et deux lignes, l'appel à `rendre` devenu `if (!dire) rendre();` (lignes 487 et 755).
- **`ecrans/aujourdhui.js`** : le lot 7 écrans le change aussi. La revue recommande de garder celui du lot A à la fusion.

J'ai relu la copie du lot 7 écrans sans y écrire. Ses fonctions `abonner`, `abonnerLeNavigateur` et `chargerAujourdhui` sont encore les anciennes. À la fusion, il faut garder celles du lot A, sinon les deux corrections partent.

## Ce qui a été fait

**Constat 1 : « C'est fait. À 18h. » prenait la main deux fois.**
- **La cause.** Au succès du geste, l'abonnement envoyé dessinait l'écran, puis la fin du geste le dessinait de nouveau. Chaque dessin crée une ligne neuve et lui donne la main.
- **La correction**, celle de la revue : `abonner` et `abonnerLeNavigateur` ne dessinent plus quand le geste les appelle, puisque la fin du geste dessine déjà.
  - Seul le geste les appelle avec `dire` vrai. Je l'ai vérifié : il y a deux appels, un sur iPhone, un dans le navigateur.
  - Le renvoi sans bruit à l'ouverture (`dire` faux) dessine toujours.
- **Le test** exige maintenant exactement une prise de main, et non « au moins une », sur iPhone SE et dans Chrome.

**Remarque 3 : la boucle d'un serveur incohérent.**
- **La borne.** Après un refus d'Aujourd'hui (« non connecté » ou « mauvaise étape »), l'onglet relit l'état deux fois à la suite au plus.
  - Au-delà, il montre l'écran de panne qui existait déjà : « Elenchos ne répond pas. Réessaie dans un moment. » pour titre, et « Réessayer ».
  - Le compte repart de zéro à toute réponse qui n'est pas un refus, et à « Réessayer ».
- **Pourquoi deux.** Un serveur cohérent demande une relecture au plus : une étape qui change, ou une session qui échoit, entre la lecture de l'état et celle d'Aujourd'hui. Deux laissent une marge.
- **Où vit le compte.** Hors de la mémoire de l'onglet. Un état relu qui n'est pas celui d'un compte efface cette mémoire, et un compte qui y vivrait repartirait de zéro à chaque tour de boucle.
- **Un choix à confirmer.** Si une réponse d'Aujourd'hui était gardée, la borne atteinte ne la montre plus : la panne prend sa place.
  - Cette réponse n'est plus sûre, puisque le serveur la refuse.
  - Sans ce choix, l'ancienne étape restait à l'écran, et le joueur pouvait y jouer.
  - Le brief demandait l'écran de panne après la borne. Je l'applique aussi à ce cas.
- **Les tests**, trois, sur un faux serveur incohérent :
  - Aujourd'hui toujours refusé, une fois en « non connecté », une fois en « mauvaise étape ». En 2,5 s depuis la première demande : trois lectures de l'état et trois d'Aujourd'hui, puis la panne, la main sur son titre. « Réessayer » en refait trois, pas plus. Le serveur redevenu cohérent, « Réessayer » mène à l'attente.
  - L'attente déjà montrée, puis l'état relu et Aujourd'hui refusé à chaque fois : trois demandes de chaque, puis la panne à la place de l'attente.

**Remarque 4 : le test instable, « le joueur inscrit : ni carte… ».**
- **La cause**, trouvée par la revue : le faux serveur du test ne servait pas la route de Rejoindre, et répondait « introuvable ». Le jeu montrait alors l'attente de Rejoindre le temps d'un aller-retour, puis oubliait le défi. Le test attendait cet écran, et ne l'attrapait pas toujours.
- **La correction**, dans le test seul : le faux serveur sert la route comme le vrai.
  - Sans session : « non connecté ».
  - Hors d'un compte, ou le défi pas fini : « mauvaise étape ».
  - Sinon : l'écran, avec Thomas pour invitant, le pseudo du compte et aucun obstacle.
- Le test attend maintenant Rejoindre chargé, et non son attente, qui porte déjà le même nom. Il vérifie aussi que la route n'est lue qu'une fois.
- Le jeu n'est pas touché.
- **Le compte, le test lancé seul :**

| | Passes | Échecs |
|---|---|---|
| Avant la correction | 18 sur 20 | 2 (Rejoindre jamais vu en 10 s) |
| Après, les vingt essais demandés | 20 sur 20 | 0 |
| Après, quarante essais de plus | 40 sur 40 | 0 |

## Les vérifications, après le dernier commit (`72e7feb`)

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| Contrôle, sortie dans un fichier, code lu | code 0, « Contrôle : OK » |
| Construction | code 0, 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, avec la base | 655 sur 655 (112 s) |
| Navigateur, part 1 (5 fichiers) | 163 sur 163 (241 s) |
| Navigateur, part 2 (8 fichiers) | 157 sur 157 (115 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (206 s) |

- Total : 1280 tests, soit 1277 et les 3 nouveaux. Aucun n'est sauté ni annulé, et tous passent au premier passage, le test d'entrée compris.
- La suite entière a aussi tourné sur `dc788f9`, avant le dernier commit, avec le même résultat (162 dans la part 1).
- Chaque part a tourné au premier plan, en moins de dix minutes.
- La base d'essai sur le port 55108 a été créée pour ces vérifications. Elle ne contenait que des joueurs inventés. Elle a été arrêtée et effacée.

## Les contre-épreuves

Sept, de c245 à c251. Chacune défait une partie d'une correction, une à la fois, puis le fichier est rendu. Toutes sont prises.

| Contre-épreuve | Ce qui est défait | Résultat |
|---|---|---|
| c245 | `abonner` dessine de nouveau | le test de l'iPhone SE tombe : 2 prises au lieu de 1 |
| c246 | `abonnerLeNavigateur` dessine de nouveau | le test de Chrome tombe : 2 prises au lieu de 1 |
| c247 | Plus de borne | les trois tests de la boucle tombent : de 268 à 279 lectures de l'état en 2,5 s |
| c248 | « Réessayer » ne rend pas les relectures | les deux tests qui touchent « Réessayer » tombent ; le troisième, qui n'y touche pas, passe |
| c249 | La borne atteinte sans montrer la panne | l'écran reste vide : les deux tests qui partent d'un onglet vide tombent (joué avant le troisième test) |
| c250 | La route de Rejoindre retirée du faux serveur | le test du joueur inscrit tombe, à chaque essai |
| c251 | La borne atteinte en gardant la réponse | le test de l'attente déjà montrée tombe : l'attente reste |

## Migration : non

Ce tour ne touche ni le code du serveur ni aucun fichier de base.

## Non fait, comme demandé

Les remarques 1, 2, 5 et 6 vont à UX :
- remarque 1 : la main qui tombe sur la page après un retour au premier plan ;
- remarque 2 : un toucher pendant l'écran vide, qui fait perdre la main à l'arrivée de l'étape ;
- remarque 5 : la 429, puis l'état qui ne répond plus ;
- remarque 6 : « Réessayer » sous « Elenchos réessaie tout seul. ».

## Ce qui n'a pas été vérifié

- **Les appareils.** Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver n'est jamais entendu : « une prise de main » est comptée dans Chromium. Je ne sais pas si VoiceOver lisait deux fois « C'est fait. À 18h. » avant la correction.
- **La borne face au vrai serveur.** Elle n'a pas été jouée contre lui dans une vraie course, par exemple une étape qui change à 18h entre la lecture de l'état et celle d'Aujourd'hui. Je m'appuie sur la lecture de la revue : le vrai serveur est cohérent sur ces deux refus.
- **Une 429 au milieu de la boucle.** Lu dans le code, non joué : une 429 n'est pas un refus, elle remet le compte à zéro et montre « Trop de demandes… » sans relire l'état.
- **Le choix de ne plus montrer une réponse gardée** après la borne : c'est mon choix, à faire confirmer.
- **Le test d'entrée** : 60 essais seuls sans échec, et un passage dans la suite entière. Cela rend un reste d'instabilité peu probable, sans le prouver.
- **La fusion avec le lot 7 écrans** n'est pas essayée. Ce qu'il faut y garder est dit plus haut.
- **Le thème sombre et le texte agrandi** ne sont pas vérifiés pour l'écran de panne après la borne.
