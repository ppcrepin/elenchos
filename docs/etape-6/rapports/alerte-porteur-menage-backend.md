<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'alerte au porteur d'un jour sans ménage : le plan de Back-end

**En bref.** Chaque jour, à partir de 9h00 (heure de Paris), le serveur regarde si un ménage a réussi. Si aucun n'a réussi, il pose en base une marque du jour, puis envoie un texte fixe aux seuls appareils du compte du porteur. Ce compte est désigné par un nouveau réglage, `ALERTE_PORTEUR`. L'envoi ne passe par aucun filtre du message de 18h.
- Coût : 0 €.
- Une migration d'une ligne.
- Aucune nouvelle version de l'application iPhone.

## 1. Quand vérifier

**L'heure : 9h00, puis à chaque tour du planificateur (`tic`), jusqu'à 17h30.**
- Le ménage commence à 4h et réessaie tous les quarts d'heure (`planificateur.ts`, l. 59-65). À 9h, il a échoué une vingtaine de fois : ce n'est plus un accroc passager.
- Il reste 8h30 avant 17h30, fin du créneau du ménage (P-31). Il reste aussi 6 heures avant 15h, si la règle « rien de 15h à 19h » revient après la sortie sur l'App Store (D-043, suspendue par D-075).
- Pas plus tôt : une panne courte de la nuit se répare seule, et on ne réveille pas le porteur.
- Un serveur arrêté ou un jeu coupé le matin : la vérification se fait au premier tour après la reprise. Elle vient toujours après un essai de ménage. Si ce ménage réussit, pas d'alerte.

**Ce qu'on vérifie.**
- La règle : aucune ligne `('menage', jour)` dans `tache_du_jour` (`menage.ts`, l. 126-134).
- Un jour normal, le serveur le sait déjà en mémoire (`menageFait`) : aucune requête de plus.

**Jamais deux alertes le même jour.**
- Le verrou : une marque `('alerte_menage', jour)` dans `tache_du_jour`, prise **avant** l'envoi. Une seule requête la pose, et seulement s'il n'y a ni ligne du ménage ni marque ce jour-là (`INSERT … WHERE NOT EXISTS … ON CONFLICT DO NOTHING RETURNING`). C'est le verrou du ménage, repris tel quel.
- Après un redémarrage, le nouveau serveur trouve la marque et n'envoie rien.
- Deux conteneurs en même temps (une mise en ligne) : la clé de la table n'en laisse gagner qu'un.
- Le prix est le même qu'à 18h. Si le serveur s'arrête entre la marque et l'envoi, rien ne part ce jour-là. Si la panne dure, l'alerte repart le lendemain à 9h. Cela fait une alerte par jour d'incident, comme le dit la carte des données (D-119 point 6).
- Une vérification qui échoue est retentée au bout de 15 minutes. Chaque requête de l'alerte a un délai de 5 secondes, comme la coupure : elle ne retarde jamais le tour de 18h.

## 2. Qui est le porteur pour le serveur

**`COMPTE_PORTEUR` ne peut pas servir. Trois raisons :**
- Il porte un pseudo. Un pseudo n'est unique que dans un cercle (E7 ; déclencheur `joueur_avant_pseudo`, migration 0002). Un inconnu peut avoir le même : l'alerte irait chez lui, ou nulle part.
- Un pseudo se change dans les Réglages. La désignation changerait de compte sans que personne le voie.
- Ce réglage a encore un effet. Tant qu'aucun compte n'existe, il ouvre un compte sans défi ni carte (`connexion.ts`, l. 60-63 et 217-260 ; D-068). Le laisser en place garderait cette porte ouverte, par exemple si la base repart vide. D-068 dit de le retirer après usage.

**Un réglage à part : `ALERTE_PORTEUR`, l'instant où le compte du porteur a été créé.**
- Le porteur le lit lui-même dans son fichier « Emporter mes données », à la ligne `"cree_le"` sous `"compte"` (`emporter.ts`, l. 301, au millième de seconde). Exemple fictif : `2026-10-16T17:42:13.512Z`.
- Il le colle chez Scalingo, dans les variables d'environnement. Il le fait le matin, jamais de 17h30 à 18h30 (D-102 point 2), car le changement redémarre peut-être le serveur (hypothèse, à vérifier).
- Le serveur cherche, sous le rôle du ménage, le seul compte dont la date de création, au millième près, vaut ce réglage. Il ne regarde que les vrais comptes, sans les joueurs inventés de la démonstration.
- Zéro compte, ou deux : rien ne part. Le journal le dit par le nom du réglage, jamais par sa valeur.
- Réglage absent ou illisible : il est nommé au démarrage dans « reglages incomplets ». Le serveur tolère les guillemets copiés autour de la valeur.
- Ce n'est pas un secret, et rien ne passe par l'équipe. L'équipe ne voit ni la base (D-048) ni la valeur. Le porteur ne transmet rien (D-120 point 2).
- S'il efface un jour son compte, rien ne part plus. Le guide lui dit de refaire le geste.

**Écartés :**
- le numéro du joueur : le fichier ne le donne pas (`emporter.ts`, l. 17), il faudrait une requête dans la base ;
- un code tapé dans l'application : il faudrait un écran neuf, donc une version iPhone.

**L'essai.** `node outils/alerte-porteur.ts --essai`, lancé par le porteur chez l'hébergeur, comme `lien-coupure.ts`.
- Il envoie le texte de l'alerte à ses appareils.
- Il ne pose pas la marque : une vraie alerte peut encore partir le même jour.
- Il n'affiche que « Essai envoyé à N appareil(s) », ou la raison de l'échec (compte introuvable, aucun appareil).
- Sans cet essai, le porteur découvrirait un réglage faux le jour d'une vraie panne.

**Le guide** (Back-end avec UX, dans `docs/etape-6/sortie/`, comme celui de la coupure) : relever la valeur, la coller, lancer l'essai, ne jamais nous l'envoyer, retirer `COMPTE_PORTEUR` s'il est encore posé.

## 3. Le chemin d'envoi

- **Un module à part, `src/serveur/alerte.ts`.** Il se branche au planificateur comme la démonstration : une dépendance facultative. Absente, rien ne change.
- **Deux rôles.** Le compte et la marque sont lus sous le rôle du ménage. Les appareils sont lus sous le rôle de l'envoi.
- **Hors des filtres du message de 18h.** La lecture des appareils ne filtre que sur le compte du porteur. Elle ne lit ni `message_coupe`, ni `cloison_a_un_cercle`, ni `cloison_carte_refusee` (copie du lot 7, `planificateur.ts`, l. 238-239 et 293-294 ; message d'arrivée, `cercles.ts`, l. 619-621 et 651-654). Un seul message par appareil, comme à 18h.
- **Vers l'iPhone et vers Chrome.**
  - iPhone : l'envoyeur d'Apple (`apns.ts`), avec la même forme de message (`MessageApns`).
  - Chrome : `message-web.ts`, si la porte web est allumée.
  - 15 secondes au plus par envoi. L'échec de l'un n'arrête pas l'autre.
  - Un appareil déclaré mort (410, ou 404 chez Chrome) est retiré, comme à 18h.
- **Une durée de vie de 8 heures.** Les deux envoyeurs fixent aujourd'hui 30 minutes (`apns.ts`, l. 36 ; `message-web.ts`, l. 38) : un téléphone éteint à 9h perdrait l'alerte. On ajoute un paramètre facultatif ; sans lui, le message de 18h et celui d'arrivée ne changent pas.
- **Aucune ligne `envoi`.**
  - Le numéro d'envoi est tiré au hasard et ne correspond à rien. `POST /api/recu` répond 204 et ne compte rien (`routes/message.ts`, l. 85-99).
  - Les mesures ne bougent pas (D-066 point 4).
  - Le fichier du porteur ne change pas. Avec une ligne, il appellerait l'alerte « annonce d'arrivée » (`emporter.ts`, l. 331).
- **Le texte : une liste fermée d'un seul texte, `MESSAGES_ALERTE`, dans `contrat.ts`.** UX l'écrit, avec trois contraintes :
  - rien de personnel : ni pseudo, ni nombre, ni date ;
  - 300 signes au plus. Au-delà, Chrome affiche à la place « 18h. La question d'aujourd'hui t'attend. » (`web/sw.js`, l. 50 et 61-62) ;
  - le message est complété à la même taille que les autres (`message-web.ts`, l. 157) : Google ne le distingue pas d'un message de 18h.
- **Quand la base ne répond pas, je le dis franchement : l'alerte ne part pas tant que la base reste muette.**
  - La marque qui empêche deux alertes est en base. Sans base, on ne peut pas garantir « jamais deux ».
  - La parade d'UX, lire l'abonnement au démarrage, ne suffit pas seule. Il faudrait envoyer sans marque, avec un risque de double alerte après un redémarrage. Je ne la recommande pas : plus de code, pour un cas étroit.
  - Ce qui tient : la vérification réessaie tous les quarts d'heure jusqu'à 17h30. Une base muette à 9h et revenue à 11h donne l'alerte à 11h.
  - Si la base reste muette jusqu'à 17h30, pas d'alerte ce jour-là. Mais alors le jeu ne répond à personne, et aucun message de 18h ne part, celui du porteur compris : la panne se voit.
  - Si le serveur est arrêté, rien ne part. Seul un service extérieur, qui guette un signe de vie, couvrirait ce cas. Pas maintenant : ce serait un prestataire de plus (D-043 point 3, D-044 point 4).

## 4. L'application iPhone

**Aucune nouvelle version n'est nécessaire.**
- L'extension ne lit que le numéro d'envoi et affiche le message tel quel (`NotificationService.swift`, l. 9 et 28-34). Le numéro, de même forme qu'à 18h, passe son contrôle (l. 76-80).
- Toucher le message ouvre l'application, qui relit son état, quel que soit le texte (`natif.js`, l. 242-245).
- Dans Chrome, `web/sw.js` affiche le titre et le texte reçus (l. 107-117).
- Seul le serveur change. L'essai du point 2 le vérifie sur le vrai iPhone.

## 5. La donnée

- **Seule donnée nouvelle : la marque.** Une ligne `('alerte_menage', jour)` par jour d'alerte, sans aucune donnée de joueur : la table est déjà dans `TABLES_SANS_JOUEUR` (`carte.ts`, l. 276).
- **Durée : 7 jours.**
  - Elle part par la ligne qui efface déjà les vieilles lignes de la table, toutes tâches confondues (`menage.ts`, l. 132 ; l. 170 dans la copie du lot 7). Rien à changer dans `menage.ts`.
  - Si le ménage échoue plusieurs jours, les marques attendent le premier ménage réussi.
- Le réglage reste chez l'hébergeur, pas en base. Le serveur ne garde rien d'autre : pas de ligne `envoi`, et en mémoire seulement la date du jour.
- À mettre à jour :
  - la ligne de `tache_du_jour` dans `carte.ts` (l. 253-256) ;
  - la ligne « l'alerte reste à construire » de `docs/etape-6/donnees.md` (D-125).
- **Migration : oui.** Une ligne : le contrôle de `tache_du_jour.tache` (migration 0004, l. 11) accepte aussi `'alerte_menage'`. Les droits et le cloisonnement ne changent pas : le rôle du ménage lit et écrit déjà la table (l. 19 ; `roles.ts`, l. 130).

## 6. Les tests, avec leur contre-épreuve

Une contre-épreuve est le changement qui doit faire échouer le test ; elle est entre parenthèses.

1. Ménage en échec depuis 4h : une alerte à 9h00, aucune à 8h59 (avancer l'heure).
2. Ménage réussi à 4h : aucune alerte, et aucune requête de l'alerte (retirer la garde en mémoire).
3. Jeu coupé de 3h à 12h, ménage réussi au premier tour après la reprise : aucune alerte (vérifier avant d'essayer le ménage).
4. Redémarrage après l'envoi : pas de seconde alerte (retirer la marque).
5. Deux planificateurs sur la même base, au même instant : une seule alerte (retirer `ON CONFLICT`).
6. Serveur arrêté entre la marque et l'envoi : rien ce jour-là ; le lendemain, l'alerte part si le ménage échoue encore.
7. Base muette à 9h et revenue à 9h30 : l'alerte part au nouvel essai. Muette jusqu'à 17h30 : rien, ni ce jour-là, ni après 17h30 (élargir le créneau).
8. Porteur qui a coupé le message de 18h, sans cercle, avec une carte d'accord refusée : l'alerte part quand même (remettre un des filtres du soir). Son message de 18h reste coupé.
9. Seul le porteur reçoit l'alerte. Un compte au même pseudo, ou créé 1 ms plus tard, ne reçoit rien. Réglage absent, illisible, sans compte ou avec deux comptes : rien ne part, et le journal donne le nom du réglage (chercher le compte par pseudo).
10. Le journal ne contient ni la valeur du réglage, ni jeton, ni identifiant (y écrire la valeur).
11. Deux comptes sur un même iPhone : un seul message. Un appareil mort est retiré.
12. Jeu coupé entre la marque et l'envoi : rien ne part (retirer la garde de génération).
13. Durée de vie : 8 heures pour l'alerte ; 30 minutes, comme avant, pour 18h et l'arrivée.
14. `POST /api/recu` avec le numéro de l'alerte : 204, aucun total ne bouge. Le fichier du porteur ne change pas.
15. Le texte est dans la liste fermée, fait 300 signes au plus, sans accolade. Chiffré, il a la taille d'un message de 18h.
16. La migration : `'alerte_menage'` est accepté, tout autre mot refusé. Les modules du jeu, des comptes et de l'envoi ne lisent pas la table. Une marque de 8 jours part au ménage.
17. L'outil d'essai envoie, ne pose pas la marque, et n'affiche ni pseudo, ni numéro, ni date.
18. Les jours de changement d'heure (fin mars, fin octobre) : l'alerte part bien à 9h00 à Paris.

## 7. Le lot qui doit le construire

**Le lot 7 serveur, en un tour à part après son neuvième, sur sa branche** (copie `agent-a965df2bf9248881a`), avec une relecture à part.

**Pourquoi lui :**
- le seul fichier commun est `planificateur.ts` : une quinzaine de lignes dans `tic` et deux états du jour. Un seul auteur à la fois évite une fusion faite à la main ;
- la migration doit suivre la dernière du lot 7 (`0016-score-du-defi.sql`) et prendre le numéro 0017. Faite depuis `main`, elle prendrait le 0014, déjà pris par `0014-quitter.sql` ;
- la liste fermée du journal (`journal.ts`, l. 65-95) reçoit trois ou quatre mots, et le lot 7 y en ajoute aussi.

**Ce que le tour ne touche pas :** `menage.ts`, `compte.js`, rien sous `public/` ni sous `ios/`.

**Les fichiers :**
- nouveaux : `src/serveur/alerte.ts`, `outils/alerte-porteur.ts`, `0017-alerte.sql`, les tests ;
- retouchés : `planificateur.ts` ; `principal.ts` (le branchement) ; `config.ts` (`ALERTE_PORTEUR`) ; `contrat.ts` (le texte) ; `apns.ts` et `message-web.ts` (la durée de vie) ; `journal.ts` ; `base/carte.ts`.

**L'ordre :** d'abord le texte d'UX. Ensuite la construction, puis Juridique s'il le demande (D-125) et le guide. Enfin Cohérence et le Vérificateur.

**Autre voie,** si le lot 7 doit rester tel quel : un petit lot parti de son dernier commit relu, et fusionné après lui. Même résultat, avec une branche de plus.

## 8. La ligne « jours bientot epuises »

**Non, pas sans travail de plus. Mais il y en a peu si on le décide avant la construction.**
- Il faut un second texte : celui d'UX parlera du ménage, et D-125 n'ajoute qu'un texte à la liste fermée.
- Il faut une règle de rythme. La ligne s'écrit chaque jour tant qu'il reste moins de 7 jours de textes (`planificateur.ts`, l. 462-466) : une alerte par jour pendant une semaine, ou une seule le jour du passage sous 7 ?
- Il faut une marque à elle : un second mot dans le même contrôle. Décidé avant, il entre dans la même migration ; décidé après, il en faut une autre.
- Il faut une décision. D-125 ouvre l'exception au message unique pour le ménage seulement. L'étendre, c'est une raison de plus d'écrire au porteur : à décider par l'orchestrateur (D-102 point 1) ou par le porteur.
- Le reste se partage : même module, même envoi, même réglage, et trois tests de plus.

## Décisions antérieures touchées

- **D-125 point 2** : appliqué, rien n'est modifié. Ferme la question de D-119 point 6 (« Ne décide pas »).
- **§2, D-006 point 4, P-05, D-014** : la liste fermée gagne le seul texte prévu par D-125. L'essai réutilise ce texte, pour ne pas en ajouter un second.
- **D-068** : `COMPTE_PORTEUR` n'est pas réutilisé. Le guide rappelle de le retirer après usage.
- **D-048, D-043 point 3, D-120 point 2** : respectés. Le porteur lit sa propre donnée et ne la transmet pas.
- **P-31, D-102 point 2** : rien ne part entre 17h30 et 18h30, et le réglage se pose le matin.
- **D-066 point 4** : les mesures ne changent pas.
- **D-119 point 6** : la ligne « l'alerte reste à construire » se met à jour à la construction.
- **D-117 points 5 et 7 a, D-118 point 2** (pas de message sans cercle, ni après une carte refusée) : ces filtres ne s'appliquent pas à l'alerte seule, comme D-125 le demande. Juridique pourra relire ce point, puisque toucher l'alerte rouvre l'application devant une carte refusée.

## Limites et doutes

**Ce que l'alerte ne voit pas :**
- un serveur arrêté, ou sans réseau ;
- une base muette de 9h à 17h30 ;
- Apple ou Google en panne à la minute de l'envoi : la marque est posée, et rien ne repart avant le lendemain ;
- un ménage réussi en partie. Dans la copie du lot 7, l'effacement des cercles vides peut échouer sans faire échouer le reste du ménage (`menage.ts`, l. 33-40, « cercles vides non effaces »). La ligne du jour existe, donc pas d'alerte. À trancher : le couvrir demande de toucher `menage.ts`, où le lot 7 travaille ;
- un jeu coupé toute la journée : ni ménage, ni alerte, par construction.

**Une fausse alerte rare** pendant une mise en ligne : un conteneur vérifie pendant que l'autre est au milieu d'un ménage qui va réussir. Il faut à la fois deux conteneurs, un échec passager et la même seconde.

**Le réglage par la date de création est peu courant.** Je l'ai lu dans le code (`toISOString`, au millième de seconde), sans le voir sur un téléphone. Deux points à vérifier :
- que le fichier s'ouvre sur l'iPhone et que la valeur se copie ;
- que Scalingo redémarre ou non le serveur quand un réglage change.

**Non établi :** que le compte du porteur ait aujourd'hui un appareil abonné. L'essai le dira.

**Je n'ai lu qu'une des copies en cours, celle du lot 7 serveur.** Les autres peuvent toucher `config.ts`, `contrat.ts`, `journal.ts` ou `principal.ts`, ou ajouter une migration. Le numéro 0017 est à confirmer avant de lancer le tour.

**À essayer avec le porteur :**
- le guide en entier, de la ligne `cree_le` jusqu'à l'essai reçu ;
- le texte : se comprend-il d'un coup d'œil sur l'écran verrouillé, sans rien apprendre à qui voit le téléphone ?

Fichiers lus, tous sous `` :
- `docs/decisions.md` (D-125, D-119, D-120, D-117, D-068, D-048) et `docs/etape-6/message-questions-24-matin.md` ;
- `jeu/src/serveur/` : `planificateur.ts`, `apns.ts`, `message-web.ts`, `config.ts`, `connexion.ts`, `coupure.ts`, `emporter.ts`, `journal.ts`, `routes/cercles.ts`, `routes/message.ts` ;
- `jeu/src/base/` : `menage.ts`, `roles.ts`, `carte.ts`, `migrations/0004-planificateur.sql` ;
- `jeu/src/contrat.ts`, `jeu/ios/App/Reception/NotificationService.swift`, `jeu/public/natif.js`, `jeu/web/sw.js`, `jeu/outils/lien-coupure.ts` ;
- dans la copie `(copie du lot 7)`, lue sans y écrire : `jeu/src/serveur/planificateur.ts`, `jeu/src/base/menage.ts` et la liste de ses migrations.
