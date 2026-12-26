<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe des réponses, le second tour, le rapport de l'auteur

Les quatre arbitrages sont construits sur la branche `worktree-agent-a39ff93a2d5b8ae1d`, commit `a906c363`, à la suite de `3146f532`. Rien n'est poussé. Migration : non. La migration 0015 n'a pas bougé : aucun fichier de `jeu/src/base/migrations/` n'a changé. Je n'ai touché ni au calcul du portrait, ni aux mots, ni à `jeu/public/`.

## Ce qui est construit

**1. Le repli 1 : un type que Scalingo ne compresse pas** (`jeu/src/serveur/serveur.ts`).
- Toute réponse de la liste, refus compris, porte `Content-Type: application/vnd.elenchos+json; charset=utf-8`. Le type est dans la constante exportée `TYPE_TAILLE_FIXE`.
- `Cache-Control: no-store, no-transform` reste.
- Les autres routes gardent `application/json`.
- Le repli 2 (le serveur compresse lui-même) est décrit, pas construit.

**J'ai vérifié que rien ne lit ce type :**
- `public/client.js` lit la réponse par `reponse.json()`, qui ignore le type, et ne lit aucun en-tête.
- Le service de la porte web (`web/sw.js`) n'intercepte aucune demande : il n'a ni `fetch` ni écouteur de demandes. Il n'envoie que `POST /api/recu`, qui n'est pas dans la liste.
- L'application iPhone embarque le même `client.js`, avec `CapacitorHttp` éteint (`capacitor.config.json`). Son extension `ios/App/Reception/NotificationService.swift` n'envoie que `POST /api/recu`. Aucune nouvelle fabrication n'est donc nécessaire.
- Les pages (`pages/*.js`) et les outils n'appellent aucune route de la liste.
- Les tests : aucun ne lisait le type d'une route de la liste. Ceux qui lisent un type visent `/api/etat`, `/api/compte`, la porte web, les pages ou le fichier d'association. Le harnais du navigateur relaie le type tel quel.

**2. Les cinq routes du défi et du miroir entrent dans la liste**, qui passe à dix-huit routes :

| Route | La plus grande (octets) | Taille |
|---|---|---|
| `POST /api/lien` | 4 123 | 5 Kio |
| `GET /api/entree` | 4 104 | 5 Kio |
| `POST /api/entree/repondre` | 3 310 | 4 Kio |
| `GET /api/entree/bilan` | 904 | 1 Kio |
| `POST /api/miroir/parier` | 708 | 1 Kio |

- **Le calcul** est dans `jeu/tests/socle/taille-fixe-sans-base.test.ts`. Mêmes bornes qu'au premier tour : 4 octets par signe, phrases faites par les vraies fonctions du serveur. On prend la forme la plus longue de chaque type : un lien « ouvert » et une entrée « texte », chacun avec sa réponse reprise ; la révélation d'entrée avec son vote, « Proposé par… » et « Ta raison… » ; le bilan de l'invité avec un curseur par tension.
- **Le test avec base** (`jeu/tests/socle/taille-fixe.test.ts`) joue, dans chacune des quatre variantes, deux scènes de plus :
  - le défi complet par l'API : le lien de Marie, la carte acceptée, l'entrée, trois réponses et trois paris, un refus 409, l'entrée finie, le bilan ;
  - le miroir : Marie devine Léa, puis un refus 409.

  Les variantes donnent 3, 0, 2 et 1 paris justes, des bilans « score » et « surprises », des raisons longues, courtes ou « aucune ».

  Il vérifie que chaque réponse a sa taille à l'octet et le nouveau type, alors que le JSON seul change de longueur. C'est vérifié pour la réponse de l'entrée aux textes 1 et 3, pour le bilan et pour le pari du miroir. Il compte cinq refus 409 par variante.

**3. `CONTRAT.md`, partie 1.7.** Une seule phrase, dans le paragraphe sur le JSON : certaines réponses ont une taille fixe, finissent par des espaces et portent ce type ; la liste est dans `DECISIONS-TECHNIQUES.md`, 1.18. Rien d'autre ne change dans le contrat.

**4. `DECISIONS-TECHNIQUES.md`, partie 1.18, et sa ligne « En bref ».**
- Les dix-huit routes, les tailles et les bornes du défi.
- Pourquoi ce type :
  - il est absent de la liste fermée de Scalingo, qui nomme `application/json` mais aucun type en `+json` ;
  - c'est un nom d'éditeur (`vnd.`, RFC 6838) avec le suffixe `+json` (RFC 6839) ;
  - personne ne le lit ;
  - `nosniff` est sans effet sur `fetch` ;
  - sa faiblesse : Scalingo peut élargir sa liste.
- La règle de relecture : avant chaque version du serveur, l'équipe relit la partie « Requests Compression » de la page « Routing ». Si la liste s'élargit à ce type, le repli 2 devient nécessaire.
- Ce qui reste (plus bas).

**La liste des contrôles de mise en ligne n'existe pas côté équipe.** La seule liste est « Le contrôle après chaque mise en ligne » dans `docs/etape-6/sortie/note-mise-en-ligne.md`. Ce sont les gestes du porteur, après la mise en ligne, dans un document qui lui est destiné. Je n'y ai pas touché. Si vous voulez la ligne là quand même, je propose de l'ajouter aux « Cinq règles », en règle 6, comme la règle 4, qui est déjà une règle de l'équipe : « Avant chaque version du serveur, nous relisons la page de Scalingo qui dit ce qu'il compresse. Elle ne vous demande aucun geste. » Elle passerait alors par le circuit.

## La compression chez Scalingo

Page lue au premier tour (mise à jour du 22 octobre 2026), non relue aujourd'hui : https://doc.scalingo.com/platform/networking/public/routing, partie « Requests Compression ».

> « Our routers apply gzip compression to incoming requests that include the Accept-Encoding: gzip HTTP header, but only for a limited set of resource types identified by the following mimetypes: application/atom+xml application/javascript application/json application/rss+xml application/x-javascript application/xml text/css text/html text/javascript text/mathml text/plain text/xml. »

Ce n'est pas vérifié en ligne. La preuve viendra d'un `GET` réel avec `Accept-Encoding: gzip`, qui ne doit revenir ni compressé, ni d'une autre taille.

## Les contrôles

Tous ont été passés après les dernières modifications, sur une base neuve créée pour l'occasion : port 54351 vérifié libre, dossier un dossier temporaire, 0 schéma et 0 rôle au départ. La base a été arrêtée et effacée à la fin.

- Les deux `tsc` : OK.
- `npm run -s controle` : code 0, « Contrôle : OK ». Sortie dans `(scratchpad) backend-taille-controle.txt`.
- Les tests sans base, des règles et de l'interface : 443 sur 443.
- La suite complète avec base : 57 fichiers, 1091 sur 1091, en 2 min 25.
- Deux mutations ont été attrapées, puis le code a été remis à l'identique (vérifié par `cmp`) :
  - remettre `application/json` fait échouer le test avec base ;
  - une taille trop petite fait échouer le test sans base, qui nomme la route.

Le lien vers `node_modules`, posé pour les tests, est retiré. Le dossier de travail est propre.

## Ce qui reste

- **`GET /api/miroir` n'est pas dans votre liste, et fuit.** Son bilan dit « score » ou « surprises ». Il trahit donc si le créateur a trouvé au moins deux réponses de son invité, ce que les paris cachent maintenant. Sa plus grande réponse ferait 852 octets, soit 1 Kio. Une ligne suffit si vous l'ajoutez ; je ne l'ai pas fait.
- **La taille des demandes, non construite.** Le corps de `POST /api/entree/repondre` trahit « aucune » contre une raison, comme celui de `POST /api/repondre` : 7 octets, visibles d'un réseau mais pas du journal de Scalingo. La phrase « jamais ce qu'elle a répondu » ne vaut donc, sur le réseau, que pour les réponses, tant que l'application ne bourre pas ses demandes. Il faudrait pour cela une nouvelle fabrication iPhone.
- **Notes pour plus tard,** écrites dans la 1.18 :
  - la route de la raison écrite (lot 4) entrera dans la liste ;
  - la borne de l'erratum viendra de Contenu ; d'ici là, on suppose 400 signes, et le test sans base recalculera les tailles.
- **La durée** des réponses : toujours décrite, non construite.

## Limites

- Le test avec base met en place Léa et son miroir directement dans la base, comme le ferait l'annonce d'arrivée : il ne passe pas par la création d'un compte. Il remplace aussi l'empreinte de la carte version 1 de `contenuPublic` par celle de la vraie carte. Le défi, lui, passe entièrement par l'API.
- Le cas d'un joueur déjà inscrit qui relève un défi, avec une réponse reprise, est compté dans le calcul des tailles. Le test avec base ne le joue pas.
- Que le type échappe à la compression repose sur la page de Scalingo, pas sur une observation : le test n'a pas de routeur.
- Je n'ai pas lancé les tests du navigateur (Playwright).
