<!-- Vérificateur, H7 et la relance courte, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# H7 et la relance courte : le Vérificateur

**En une ligne : (1) le critère joue les deux versions, sauf si la version publiée sur l'App Store contient déjà la correction de l'interface, ce que l'orchestrateur sait et moi non ; (2) oui, la relance courte se joue aussi, à deux secondes, pour la version corrigée ; (3) trois lignes à l'avenant : une « corrige une erreur », deux « durcit ». Tout cela avant le premier chiffre.**

## 1. Une version ou deux ?

**Ce qui tombe.** Le texte unique ramenait trois versions à un seul chemin parce qu'elles « envoient les mêmes demandes ». Front-end montre que c'est faux à deux endroits :
- dans H7 ;
- hors de H7, quand un cercle refusé est présenté de nouveau après « Valider ».

La précision était classée « neutre » dans la table. Elle ne l'est plus.

**Ma lecture : le critère juge ce que voit un vrai joueur. Il joue donc chaque version qu'un vrai joueur peut avoir le soir où C est en ligne.**
- « C ne part pas avant la correction de l'interface » (D-187 point 9) dit quand la version corrigée est publiée. Cela ne dit pas que tout le monde l'a installée.
- Le reste ouvert le reconnaît déjà : il nomme « les applications non mises à jour ».
- Une certitude « il n'a pas répondu » obtenue sur une ancienne application touche D-065 point 1 autant qu'une autre.

**La question qui décide, à trancher par l'orchestrateur d'une ligne.** L'application envoyée à Apple contient-elle la correction de D-188 ?
- **Oui.**
  - Aucun joueur de l'App Store n'aura jamais l'ancienne version.
  - Il ne reste que les quelques installations d'avant la sortie, et une page Chrome ouverte et jamais rechargée.
  - Le critère joue alors la seule version corrigée.
  - C'est un allègement, à dire comme tel, avec ces deux restes nommés.
- **Non, ou pas encore décidé.**
  - Des joueurs garderont l'ancienne version.
  - Le critère joue les deux, et les deux bloquent.

**Par défaut, tant que la réponse n'est pas écrite : les deux.**

**Le coût est borné.**
- Les deux versions ne diffèrent qu'après un refus.
- Un couple (monde, horaire) sans refus donne la même journée dans les deux : il ne se rejoue pas.
- La version fait partie de l'horaire, donc du groupe (article 4) : Marie a une seule application.

**Ce que je n'accepte pas.** Jouer la seule version corrigée sans le dire, au motif que le moteur la joue « exactement » une fois H7 corrigé. Ce serait un allègement entré par une correction de bogue.

## 2. La relance à deux secondes : oui

- **Ce n'est pas une heure de plus parmi d'autres.** L'aller-retour d'onglet est le remède que la correction de l'interface a construit. Pour la version corrigée, c'est le chemin principal après un écran vide, plus naturel et plus rapide que fermer l'application.
- **Elle tombe de l'autre côté d'une réponse en vol.**
  - Dans H7, le refus est à 18h00:01.
  - La relance à cinq secondes arrive à 18h00:06, juste après l'enregistrement de la réponse en vol.
  - La relance à deux secondes arrive à 18h00:03, avant.
  - Les deux écrans ne sont pas les mêmes.
- **Ce qu'on joue.**
  - Version corrigée : relance à deux secondes et à cinq secondes.
  - Ancienne version, si elle est jouée : cinq secondes seulement. Sur `main`, l'aller-retour d'onglet ne renvoie rien pour ce cercle, d'après Front-end.
- **Coût.** Seuls les mondes où un écran vide apparaît sont rejoués.

## 3. Ce qui s'inscrit à l'avenant, et dans quel sens

| Précision | Article | Sens |
|---|---|---|
| La puce « Dans H7, le premier refus porte la clé de la veille : le même cercle peut repartir une fois » est retirée pour la version corrigée. Tout refus freine le cercle, quelle que soit la clé. | 3 | **Corrige une erreur.** Ni allège ni durcit : le moteur jouait une ouverture que l'interface n'envoie pas, et manquait celle qu'elle envoie. |
| La phrase « un seul chemin d'interface est joué… » est retirée. Deux versions sont jouées, chacune dans son groupe. | 3, 4 | **Durcit.** Si une seule est jouée (cas « oui » de la partie 1) : **allège**, cinquième de la liste, avec ses deux restes nommés. |
| Après un écran vide, la relance se joue à deux secondes et à cinq secondes pour la version corrigée. | 3 | **Durcit.** |

**Texte proposé pour l'article 3, « Après un refus »**, à la place de ses trois dernières puces :

« - Un cercle refusé ne repart pas tant qu'un Aujourd'hui plus récent n'est pas arrivé, quelle que soit la clé. Marie voit l'écran vide.
- Version corrigée : elle fait un aller-retour d'onglet deux secondes plus tard, ou rouvre l'application cinq secondes plus tard. Les deux se jouent.
- Version d'avant la correction, si elle est jouée : le cercle refusé sous la clé du jour ne repart qu'à l'application rouverte, cinq secondes plus tard. Dans H7, le premier refus porte la clé de la veille, et le même cercle repart une fois.
- La version fait partie de l'horaire. »

## Deux demandes de plus, avant le premier chiffre

- **Deux essais dans un navigateur**, ceux que Front-end nomme :
  - H7 quand la relecture présente encore le cercle K ;
  - l'écran vide suivi d'un aller-retour d'onglet.
  - Pourquoi : les quinze tests du moteur passaient avec la règle fausse. Ils vérifient le moteur contre le texte, pas contre l'interface. Front-end dit lui-même que trois de ses lectures sont « déduites du code, pas observées ».
- **Les trois conditions du code absentes du moteur** sont écrites dans le moteur :
  - rien ne part si Deviner n'est pas à l'écran ;
  - une ouverture déjà partie ne repart pas ;
  - le renvoi passe même quand une autre demande est en route.
  - « Aucune ne joue dans les horaires actuels », mais la relance à deux secondes ajoute des horaires.

## Ce qui est correct, à ne pas retoucher

- Front-end a retrouvé l'origine de l'erreur dans son propre rapport et l'a dit.
- Les points 1, 2, 3, 5 et 6 du moteur sont confirmés contre le code.
- « Une application rouverte repart sans mémoire des refus » : confirmé, des deux façons de rouvrir.
- La correction de H7 dans le moteur, demandée à Back-end.

## Décisions antérieures touchées

- **Texte unique du critère, article 3 et sa table** : deux puces retirées ou réécrites, trois lignes à l'avenant. Aucun chiffre du critère n'existe : ce n'est pas une nouvelle version au sens de l'article 13.
- **Ma confirmation « trois versions, un seul chemin : fidèle »** (rapport sur les articles précisés) : je la retire. Elle reposait sur la phrase de Front-end, aujourd'hui corrigée par lui.
- **D-187 point 9 et D-188** : la réponse à « la version envoyée à Apple contient-elle la correction ? » décide du nombre de versions jouées. Non modifiés.
- **Ma borne sur C** (dernière construction) : non touchée. Ceci corrige le modèle, pas C.

## Limites

- **Lu** : le rapport de Front-end, en six minutes.
- **Pas lus** : le code, l'entrée D-188, le moteur.
- **Je ne sais pas ce que contient la version envoyée à Apple.** Toute la partie 1 en dépend. C'est pourquoi le défaut est « les deux ».
- **Le serveur peut exiger une version minimale** (`mise_a_jour_requise`, d'après un rapport antérieur de Front-end). Si l'équipe compte s'en servir pour écarter l'ancienne version au moment de mettre C en ligne, c'est une autre façon de n'en jouer qu'une. Elle se dit, et forcer une mise à jour des joueurs n'est pas un détail : à peser avant de s'y appuyer.
- **Deux secondes est un choix.** D'autres délais existent. Un zéro ne prouvera rien pour eux.
- **Le modèle suppose toujours que Marie relance.** Sur l'ancienne version, une Marie qui ne relance pas en sait moins. C'est du côté sévère.
- **Rien n'a été vu dans WebKit ni sur un iPhone.**
- **Second regard, pas regard indépendant.**
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu : docs/etape-6/rapports/depart-en-journee-interface-du-moteur.md
