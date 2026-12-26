<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe des réponses, le rapport de l'auteur

**Le point le plus important : les espaces seuls ne suffiront probablement pas en ligne.** La documentation de Scalingo dit que son routeur compresse le JSON. Elle ne dit pas qu'il respecte `no-transform`. S'il compresse quand même, les espaces de bourrage disparaissent presque, et la taille notée redevient lisible. Je n'ai pas pu le vérifier : il faudrait une demande observée en ligne, avec l'accord du porteur.

## Ce qui est construit

**Dans `jeu/src/serveur/serveur.ts` :**
- **La liste fermée `TAILLES_FIXES`, treize routes :** Aujourd'hui, Répondre, la révélation, la fiche, Moi, l'écran d'un proche, `cercle/voir` et `moi/titres`, plus les gestes de Deviner. Le contrat n'en compte que cinq (ouvrir, poser, pourquoi, passer, valider), pas six. Je n'ai pas trouvé de sixième. Si c'était `POST /api/repondre/ouvrir`, sa réponse `{note:true}` a déjà une taille fixe.
- **`cercle/voir` et `moi/titres`, audités, fuient faiblement.** Les tempéraments s'écrivent avec des longueurs différentes (`mesure`, `tranche`). Le centre d'un curseur s'écrit avec 1 à 4 chiffres.
- **La fonction `bourrer`.** Elle ajoute des espaces après le JSON jusqu'à la taille de la route. Au-delà, elle va jusqu'au multiple suivant.
- **La fonction `envoyer`.** Pour ces routes seulement, elle pose aussi `Content-Length` (jamais d'envoi par morceaux) et `Cache-Control: no-store, no-transform`. Les autres routes ne changent pas : `no-store` seul, JSON nu.

**Les refus (point 2) : choix de tout bourrer.** Toute enveloppe de ces routes prend la taille fixe, y compris les 409, mais aussi 400, 401, 426, 429 et 500. Le refus levé ailleurs dans le serveur garde la taille de sa route. Le statut reste lisible, comme avant ; il ne dit pas d'opinion.

**ETag, 304, HEAD (point 4) : rien ne contourne la taille.**
- `HEAD` n'est servi sur aucune route `/api/` : il reçoit 404.
- Aucune route `/api/` ne pose d'ETag ni ne répond 304 ou 206 ; la seule gestion d'ETag est celle des fichiers de la porte web.
- Le test avec base le vérifie avec une session.

**Les tailles et leur calcul.** Chaque taille est la plus grande réponse permise par les bornes du contrat, arrondie au Kio supérieur.

| Route | Plus grande réponse (octets) | Taille |
|---|---|---|
| Aujourd'hui et les cinq gestes de Deviner | 7 956 | 8 Kio |
| Répondre | 8 109 | 8 Kio |
| La révélation | 55 637 | 55 Kio |
| La fiche | 9 323 | 10 Kio |
| Moi | 2 532 | 3 Kio |
| L'écran d'un proche (10 surprises) | 11 246 | 11 Kio |
| `cercle/voir` | 9 502 | 10 Kio |
| `moi/titres` (4 semaines) | 14 099 | 14 Kio |

Les bornes utilisées :
- **4 octets par signe partout.** Les pseudos (24 signes) et les noms de cercles (40) excluent les caractères de contrôle, seuls à prendre 6 octets en JSON. Les textes du lot n'en ont pas non plus.
- **Les textes :** titre 60, ligne 90, raison 110, nom d'un député 60, groupe 70, commission 320. L'erratum n'a aucune borne dans les contrôles : j'ai supposé 400 signes. Il faudrait en ajouter une (côté Contenu).
- **Le jeu :** 3 cercles, 10 membres, 3 cartes par manche, 8 tensions. Les identifiants sont des UUID de 36 signes.
- **Les phrases sont faites par les vraies fonctions du serveur.** Seule la phrase du dimanche est recopiée : ses trois gabarits sont copiés dans le test.
- **Les deux listes sans fin** (semaines de titres, surprises) passent au multiple suivant au-delà de ce qui est compté.

Ce calcul est écrit dans `jeu/DECISIONS-TECHNIQUES.md`, nouvelle partie 1.18, avec une ligne dans « En bref ». Il est aussi exécutable : `jeu/tests/socle/taille-fixe-sans-base.test.ts` construit la plus grande réponse de chaque route, typée contre le contrat, et vérifie chaque taille.

**Coût, en ordre de grandeur.** Environ 300 Kio par joueur et par jour, soit environ 3 Go par jour pour 10 000 joueurs. Au pic de 18h, environ 5 Mo/s.

## La compression chez Scalingo (point 3)

Page « Routing », doc.scalingo.com/platform/networking/public/routing (mise à jour du 22 octobre 2026, lue le 26 décembre) : « Our routers apply gzip compression to incoming requests that include the Accept-Encoding: gzip HTTP header, but only for a limited set of resource types identified by the following mimetypes: […] application/json […] ».

- **L'application et Chrome envoient `Accept-Encoding: gzip`.** Le routeur compressera donc nos réponses JSON, sauf s'il respecte `no-transform`.
- **La page ne dit rien de `no-transform`.** La compression de nginx, base courante de ces routeurs, ne le lit pas ; c'est une hypothèse, pas un fait vérifié.
- **On ne sait pas si `bytes` est mesuré avant ou après la compression.** La page du journal (doc.scalingo.com/platform/app/logs) dit seulement : « the size of the response in bytes ».
- **La vérification en ligne :** une seule demande `GET` sur une route de la liste, avec une session et `Accept-Encoding: gzip`. Si la réponse porte `Content-Encoding: gzip`, le routeur compresse.

Trois replis, décrits dans la partie 1.18, aucun construit :
1. **(Recommandé)** Un type de contenu hors de la liste de Scalingo pour ces routes, par exemple `application/vnd.elenchos+json`. C'est une ligne dans `envoyer`, sans nouvelle fabrication, car l'application lit la réponse par `reponse.json()`, qui ignore ce type. Faiblesse : il dépend d'une liste que Scalingo peut élargir.
2. **Le serveur compresse lui-même**, et complète le flux compressé par un bloc non compressé jusqu'à une taille exacte. Cela ne dépend pas de l'hébergeur ; environ cinquante lignes et leurs tests.
3. **Le champ de bourrage aléatoire prévu par l'audit : déconseillé.** Il touche CONTRAT.md, et surtout il ne rend pas la taille constante, puisque le JSON reste compressé avec une longueur qui dépend du contenu.

## Les demandes et la durée (point 6, décrits seulement)

- **La durée :** il faudrait faire le même nombre d'allers-retours vers la base dans `ajouterLaDifference` (`routes/deviner.ts`), quel que soit le verdict, sans jamais écrire une ligne de la semaine à zéro. Pas construit.
- **La taille des demandes :** le corps de `POST /api/repondre` révèle « aucune » (`"raison":"aucune"`) face à une raison (un chiffre) : 7 octets d'écart, visibles d'un réseau mais pas du journal de Scalingo. Les devinettes ne portent jamais le verdict ; `poser` dit seulement si un visage est posé ou retiré. La correction se fait dans l'application, donc par une nouvelle fabrication iPhone ; le serveur accepte déjà ces espaces.

## Contrôles, tous verts

- `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` : OK. `npm run -s controle` : sortie 0, « Contrôle : OK » (`(scratchpad) backend-taille-controle.txt`).
- Tests sans base, règles et interface : 443 sur 443.
- **Mon test avec base, `jeu/tests/socle/taille-fixe.test.ts`**, fait jouer quatre variantes sur le même serveur :
  - deux positions de classes différentes ;
  - la raison la plus courte, la plus longue, et « aucune » (hier et aujourd'hui) ;
  - des devinettes justes, fausses et passées ;
  - trois refus 409 par variante.

  Il vérifie que chaque route rend sa taille à l'octet près, alors que le JSON seul change de longueur (phrase du jour, « Ta raison… », verdict, fiche). Sans le bourrage, il échoue : je l'ai essayé.
- **Toute la suite avec base, sur une base neuve :** 1091 sur 1091. Après votre message, j'ai arrêté la base partagée par erreur (port 54341), créé une base neuve (port 54347) et tout relancé. La passe précédente, sur l'ancienne base, était aussi à 1091 sur 1091.
- **Un test existant mis à jour :** `jeu/tests/socle/serveur-http.test.ts` attendait `no-store` sur Aujourd'hui ; il attend maintenant `no-store, no-transform`.
- **Nettoyage :** les deux bases sont arrêtées et supprimées. Le lien vers les modules du dépôt principal (`jeu/node_modules`) est retiré. Le dossier de travail est propre. La base devait être sous un dossier temporaire et non dans le dossier temporaire de la session, que l'utilisateur `postgres` ne peut pas lire.

## Branche, commit, migration

- Branche `worktree-agent-a39ff93a2d5b8ae1d`, commit `3146f532` (« Serveur : la taille fixe des réponses de treize routes »). Rien n'est poussé.
- **Migration : non.** Ni contrat, ni `jeu/public/`, ni mots, ni calcul du portrait touchés. `0015-departs.sql` n'est pas touché.

## Ce qui reste

1. **Vérifier la compression en ligne**, puis choisir un repli. C'est le point bloquant pour que la correction soit réelle en production.
2. **Les routes du défi et du miroir, hors liste, fuient de la même façon :**
   - `POST /api/entree/repondre` rend « Ta raison… » et le verdict du pari ;
   - `POST /api/miroir/parier` rend la réponse de l'invité en toutes lettres et le verdict ;
   - `GET /api/entree` et `POST /api/lien` rendent la réponse déjà donnée ; `GET /api/entree/bilan` rend les curseurs.

   L'ajout est d'une ligne chacune, plus leur calcul.
3. **La raison écrite (D-154)**, quand une route la servira : jusqu'à 320 octets de texte libre, donc une route à ajouter et des tailles à recalculer.
4. **Une borne de longueur pour l'erratum** dans les contrôles des textes.
5. **Faut-il une phrase dans CONTRAT.md, partie 1.7,** disant que certaines réponses finissent par des espaces ? Ce n'est pas nécessaire, puisque c'est du JSON valide, mais cela aiderait un lecteur du contrat. À vous de juger.

## Limites

- Ni le routeur de Scalingo ni un vrai réseau ne sont dans le test : il prouve la taille à la sortie du serveur, pas sur le fil.
- Les bornes sont strictes (4 octets par signe, tous les titulaires possibles). Les vraies réponses sont trois à quatre fois plus petites, et la bande passante coûte d'autant.
- La phrase du dimanche est recopiée dans le test : si ses gabarits changent sans mise à jour du test, le calcul peut sous-estimer, tant que la marge d'arrondi ne couvre pas l'écart.
- La règle du multiple suivant dit encore la longueur des listes sans fin (semaines, surprises) quand elles franchissent un multiple. Ce n'est pas une opinion, mais c'est un signal.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier. Les renvois aux décisions viennent du brief, de l'audit et du code.
