<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, douzième tour : la revue de code

Copie `(copie du lot 7 serveur)`, de `fd8b5c2` (exclu) à `ce31cf2`, neuf commits. Je n'ai rien modifié, commité ni poussé : à la fin, `git status` ne montre que `jeu/node_modules`, `git diff` est vide, HEAD est `ce31cf2`.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion.

- Le déclencheur refuse maintenant toute création d'un lien sous le ménage, dans les deux modes. Le constat 1 du onzième tour est fermé.
- L'alerte fait ce que D-126 point 8 demande : un seul envoi, au seul compte désigné, avec le texte mot pour mot, et rien dans le doute.
- L'écart de l'auteur (la marque attend un ménage en cours, 4 secondes au plus) est juste. Il ne bloque ni le ménage ni le jeu.
- Trois corrections, toutes petites : un commentaire faux dans la migration 0018, et deux gardes qu'aucun test ne tient (constats 1 à 3).

## Les vérifications, à `ce31cf2`

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, puis `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle`, sorti dans un fichier puis lu | 0, « Contrôle : OK », historique git compris (lancé dans la copie relue, qui reste inchangée) |
| `npm run -s build` | 0 ; 209 sur 209, 13 suites |
| Interface | 43 sur 43 |
| Règles | 105 sur 105 |
| Socle entier, PostgreSQL 16 jetable, port 55050, les deux modes | 1009 sur 1009, en deux parts (405 en 2 min 13, 604 en 2 min 19) |
| Navigateur | 305 sur 305, en deux parts (140, puis 165). Le test « le joueur inscrit » n'est pas tombé |
| Empreinte de `0015-departs.sql` | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Migrations | le diff ne touche que 0017 (modifiée) et 0018 (ajoutée) |
| Nettoyage | base arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` effacés, chaque fichier rendu à l'identique (`cmp`) |

## Les contre-épreuves

35 jouées, chacune seule, sur la copie de sonde. 27 font tomber un test. 8 ne font rien tomber : 4 sont des trous, 4 n'en sont pas.

| Garde cassée | Résultat | Tests qui tombent |
|---|---|---|
| **Déclencheur.** D1 : `BEFORE UPDATE` seul | tombe, « repli » | le sens unique |
| D2 : sans la branche de création | tombe, « repli » | le sens unique |
| D3 : création refusée pour un lien ouvert seulement | tombe, « repli » | le sens unique |
| K1 : une colonne retirée de la liste du déclencheur | tombe, 2 modes | le sens unique (la comparaison des colonnes) |
| R6 : le repli épargne les liens déjà échus | tombe, 2 modes | le repli des liens |
| **Compte unique.** C1 : deux comptes acceptés | tombe | « seul le porteur » |
| C2 : la seconde au lieu du millième | tombe | 12 tests par mode |
| C3 : le joueur inventé plus exclu | tombe | 12 par mode |
| C4 : le provisoire plus exclu | tombe | 12 par mode |
| **Jour normal.** N1 : sans la mémoire du ménage réussi | tombe | « ménage réussi à 4h », « jeu coupé de 3h à 12h » |
| **N2 : sans « ce serveur a essayé le ménage ce jour »** | **ne tombe pas** | aucun (remarque 1) |
| N3 : le jour regardé n'est plus retenu | tombe | « regardé une fois » |
| N4 : 8h au lieu de 9h | tombe | 9h00, changement d'heure |
| **Marque.** Q1 : toujours posée | tombe | 6 par mode |
| Q2 : simple lecture, sans attendre le ménage en cours | tombe | « un ménage en cours » |
| Q3 : sans la borne de 4 s | tombe | le même |
| Q4 : la ligne du ménage pas rendue | tombe | 4 par mode |
| Q5 : sans « coupé entre la marque et l'envoi » | tombe | « coupé » |
| **Q6 : la marque avant la lecture du compte** | **ne tombe pas** | aucun (constat 2) |
| **Q7 : la connexion rendue au lieu d'être jetée après une erreur** | **ne tombe pas** | aucun (remarque 2) |
| **Appareils.** F1 : un filtre du soir remis (« sans cercle ») | tombe | 12 par mode |
| F2 : sans `DISTINCT ON` | tombe | 11 par mode |
| F3 : toutes les lignes du même jeton | ne tombe pas | changement sans effet : un seul message par jeton part quand même |
| F4 : le navigateur mort pas retiré | tombe | « appareil mort », l'outil |
| **Journal.** J1 : la valeur du réglage ajoutée à `manquants` | ne tombe pas | le filtre du journal la retire : rien ne sort |
| J2 : un identifiant ajouté à la ligne | ne tombe pas | même raison |
| **Texte.** X1 : une apostrophe droite | tombe | les deux fichiers |
| X2 : « É » en deux caractères | tombe | « le texte de l'alerte » |
| **Outil.** O1 : 18h29 | tombe | « à partir de 18h30 » |
| O2 : l'essai pose la marque | tombe | « l'outil d'essai » |
| **Migration.** G1 : le contrôle ouvert à tout mot | tombe | « la marque » |
| **Durée de vie.** T1 : ignorée chez Apple | tombe | `apns-sans-base` |
| T2 : ignorée chez Chrome | tombe | `alerte-sans-base` |
| **P1 : l'alerte débranchée dans `principal.ts`** | **ne tombe pas** | aucun (constat 3) |
| **P2 : l'alerte branchée sans envoyeur d'Apple** | **ne tombe pas** | aucun (constat 3) |

D3, K1, N3, Q4 à Q7, F3, J2, P1 et P2 ne sont pas dans la liste de l'auteur.

## Réponses

**1. Le déclencheur.** Rejoué par moi, sur base jetable.

| Écriture tentée | « roles » | « repli » |
|---|---|---|
| Créer un lien sous le ménage (copie d'un lien ouvert) | refusé par les droits | refusé par le déclencheur |
| Créer un lien de relecture sous le ménage | refusé par les droits | refusé par le déclencheur |
| Créer par `INSERT … SELECT` depuis une table temporaire | refusé | refusé |
| `INSERT … ON CONFLICT DO UPDATE` pour rouvrir par conflit | refusé | refusé |
| Créer hors ménage (module du jeu) | passe | passe |
| Effacer puis recréer un lien ouvert, même transaction | refusé, lien identique | refusé, lien identique |
| Effacer seul, puis recréer | l'effacement passe, la recréation est refusée | de même |
| Fermer comme servi ; effacer un score | passent | passent |
| Rouvrir ; donner un score | refusés par le déclencheur | refusés par le déclencheur |
| Repousser l'échéance | refusé par les droits | refusé par le déclencheur |

- **Le ménage ordinaire fait encore son travail** : un lien ouvert échu part, dans les deux modes. Le socle entier passe.
- **La restauration n'est pas bloquée** : ses scènes jouent une vraie sauvegarde et une vraie restauration, et passent dans les deux modes. Aucun geste de `restauration.ts` ne crée de lien sous le ménage.
- **Modifier 0017 en place est sans danger aujourd'hui** : le fichier n'existe que sur cette branche. `origin/main` et `origin/mise-en-ligne` s'arrêtent à 0013.

**2. L'alerte**, jouée en sonde, dans les deux modes.

- **Le jour normal** : 0 appel, 0 requête, 0 envoi, sur neuf tours de 4h à 23h. De même pour un serveur redémarré à 10h quand un autre a fait le ménage.
- **Le jour sans ménage** : rien à 8h59, un envoi à 9h00, rien de plus à 9h15 ni à 17h29.
  - Le jeton est celui du porteur seul, le titre est « Elenchos », la durée de vie est de 28 800 secondes.
  - Le texte est égal, caractère par caractère, à celui d'UX : 106 signes, trois U+2019, aucune apostrophe droite, trois « é » et un « É » précomposés, aucun signe combinant.
- **Le réglage absent, zéro compte, deux comptes** : 0 envoi sur trois tours.
  - Le journal écrit une ligne par jour : `alerte sans compte`, `manquants: ["ALERTE_PORTEUR"]`, et `nombre` 0 ou 2. Rien d'autre.
  - La marque du jour est posée dans ces trois cas.
- **Les bornes** : 9h00 juste, en hiver, en été et les deux jours de changement d'heure (28 mars et 31 octobre 2027). Un premier tour à 17h29 envoie ; à 17h30, rien, et pas de marque.
- **Deux serveurs en même temps** : 30 jours joués, 30 envois, aucun jour à deux envois, aucune erreur.
- **L'écart de l'auteur est juste.**
  - Ménage ailleurs pendant 1,5 s, puis réussi : l'alerte attend 1,5 s, et rien ne part.
  - Ménage ailleurs pendant 1,5 s, puis échoué : l'alerte attend, puis part.
  - Ménage de 6 s : l'alerte renonce à 4,0 s (`55P03`), sans marque. Le planificateur écrit `{"evenement":"alerte","erreur":"55P03"}`, ne fait rien à 9h14, et envoie à 9h15.
  - **Le ménage peut-il être bloqué ?** Il attend seulement pendant que l'alerte tient la ligne provisoire, soit un aller-retour avec la base. Joué : il repart dès que l'alerte rend la ligne, sa transaction encore ouverte. Sur 40 courses, le ménage le plus long a duré 31 ms.
  - **Le jeu** ne lit ni n'écrit cette table : aucun verrou ne le touche.
  - **Une limite, par construction** : un ménage qui commence juste après le contrôle réussit, et l'alerte part quand même. « Si le ménage réussit, rien ne part » ne vaut que pour un ménage commencé avant le contrôle (remarque 3).
- **Le chemin hors des filtres ne laisse passer que ce message.** `creerAlerte` n'offre que `verifier` et `essai`, sans paramètre de texte. Le texte est pris dans `MESSAGES_ALERTE[0]`, une liste d'un seul texte tenue par un test. L'option ajoutée aux deux envoyeurs ne porte que la durée de vie.
- **La valeur du réglage** n'entre ni dans le journal, ni dans une erreur, ni dans une phrase de l'outil.
  - Le journal a deux défenses : le code n'écrit que le nom, et le filtre retire le reste (J1, J2).
  - Les instants ajoutés au dépôt sont tous des variantes de l'exemple inventé de Back-end, `2026-10-16T17:42:13.512Z`. Je ne connais pas la vraie valeur : je ne peux donc pas prouver son absence autrement.
- **Le millième de seconde tient.** J'ai comparé, pour le million de microsecondes possibles, ce que le fichier « Emporter mes données » écrit et ce que la base tronque : aucun écart.
- **Juridique, point 3** : la règle est dans le commentaire de `typeErreur`. J'ai fait la revue qu'elle demande : tous les codes d'erreur du code et des migrations sont des constantes, et le tour ne touche pas `menage.ts`.
- **Juridique, point 4, et les cinq conditions de D-126 point 8 b** :
  - rien dans le doute : tenu ;
  - la règle du `code` : tenue ;
  - la ligne de la carte des données : tenue, elle dit « l'instant de création du compte du porteur » ;
  - le geste de `cree_le` et l'essai à refaire : ce sont des phrases du guide, pas encore écrit. L'en-tête de l'outil les rappelle.

**3. L'outil d'essai.**
- **Ce qu'il fait** : il vérifie l'heure, lit le compte désigné et ses appareils, puis envoie le texte de l'alerte par le chemin de l'alerte. Il ne pose pas de marque et n'écrit rien au journal.
- **Lancé contre ma base jetable**, dans les deux modes, sans appareil ni clé :

| Cas | Ce qu'il affiche | Code |
|---|---|---|
| Sans argument, ou un argument de trop | l'usage | 1 |
| Sans base | « Il manque la base… » | 1 |
| À 14h30 et à 18h05, base injoignable | « L'essai se lance après 18h30… » : il n'a donc rien lu | 1 |
| 19h05, réglage absent ou illisible | « le réglage ALERTE_PORTEUR manque, ou ne se lit pas » | 1 |
| 19h05, aucun compte | « aucun compte, ou plus d'un… » | 1 |
| 19h05, un compte inventé, serveur sans clé | « ce serveur n'a pas les réglages pour envoyer un message » | 1 |
| 19h05, base injoignable | « L'outil n'a pas pu faire ce geste. » | 1 |

  - Pour passer 18h30, j'ai avancé l'horloge du seul processus de l'outil.
  - L'envoi lui-même n'est joué que par les tests, avec de faux envoyeurs : je n'ai configuré aucun envoyeur réel.
- **Peut-il envoyer à un vrai joueur ?** Seulement si la valeur collée tombe, au millième, sur le compte unique d'un autre. Deux autres cas existent, et valent aussi pour le message de 18h :
  - un téléphone partagé reçoit un seul message, pour tous ses comptes ;
  - si le porteur est resté connecté sur le téléphone d'un autre, ce téléphone reçoit l'alerte.

**4. La migration 0018.**
- **Les droits** : seul le ménage lit et écrit la table. En « roles », les quatre autres modules sont refusés (`42501`). En « repli », ils voient 0 ligne et ne peuvent pas écrire.
- **Le contrôle** : `alerte_menage` accepté ; `alerte`, `ALERTE_MENAGE`, `alerte_menage ` avec une espace, `jours` et le mot vide refusés.
- **Un ancien serveur sur une base qui l'a** : joué avec le code de `d7bef9d`, dans les deux modes.
  - Il s'installe : 0 migration jouée, code 0.
  - Son ménage passe : la marque de 8 jours part, celles de 7 jours et du jour restent.
  - Le contrôle et le déclencheur sont intacts.
- **L'empreinte de 0015** est inchangée.

**5. Les textes du LISEZMOI** disent vrai, d'après le code.
- l. 25 et 188 (toute création refusée) : joué.
- l. 26 (0018, la marque part après 7 jours, l'ancien serveur n'écrit jamais ce mot) : joué.
- l. 155 (la perte au pas 3) : c'est la scène de Nadia du test, qui passe.
- l. 196 (les liens déjà échus effacés aussi) : R6 le confirme.
- l. 211, 217, 219, 224 et 225 : ce sont les corrections du onzième tour, appliquées telles quelles. La ligne 211 est lue, pas jouée.
- l. 237 (les numéros) : conforme à D-126 point 8.

**6. Ce que le rapport ne dit pas.**
- Le commentaire de la migration 0018 décrit le plan d'origine, pas l'écart construit (constat 1).
- « Le compte est lu avant la marque » est donné comme une prudence voulue. Aucun test ne la tient (constat 2).
- Aucun test ne voit si l'alerte est branchée dans `principal.ts`. Le rapport ne nomme cette limite que pour l'outil (constat 3).
- Sans envoyeur configuré, le journal écrit `alerte sans appareil`, ce qui nomme mal la cause (remarque 4).
- La marque est posée aussi quand le réglage manque. Le journal ne le dit donc qu'une fois par jour.
- « Aucun fichier partagé » vaut pour la liste de l'auteur. Le tour touche pourtant des fichiers que Back-end disait à risque pour d'autres lots : `config.ts`, `contrat.ts`, `journal.ts`, `principal.ts`, `planificateur.ts`.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Le commentaire de la migration 0018 dit « par une seule requête ».**
- Lieu : `jeu/src/base/migrations/0018-alerte-au-porteur.sql`, l. 5 à 7 : « Le verrou est celui du ménage, repris tel quel : une ligne de `tache_du_jour`, prise avant l'envoi, par une seule requête ».
- Preuve : `jeu/src/serveur/alerte.ts`, l. 118 à 143. La marque se pose dans une transaction de six requêtes, qui prend puis rend la ligne du ménage.
- Une migration jouée ne se modifie plus : le texte est à corriger avant l'intégration.
- Correction proposée : « prise avant l'envoi, dans une courte transaction qui attend la fin d'un ménage en cours (`poserLaMarque`), et seulement s'il n'y a ce jour-là ni ménage réussi ni marque ».

**2. Rien ne tient « le compte est lu avant la marque ».**
- Lieu : `jeu/src/serveur/alerte.ts`, l. 189 à 192.
- Preuve : Q6. La marque posée avant la lecture du compte, les 42 tests passent.
- Conséquence d'une inversion : la marque est posée, la lecture des appareils échoue, le planificateur réessaie, trouve la marque, et n'envoie rien ce jour-là.
- Correction proposée : un test où le module de l'envoi est en panne et celui du ménage répond. Il attend : aucune marque, puis l'envoi à l'essai suivant.

**3. Rien ne tient le branchement de l'alerte au démarrage.**
- Lieu : `jeu/src/serveur/principal.ts`, l. 230 à 237 (`creerAlerte`, puis `alerte: alerte.verifier`).
- Preuve : P1 et P2. L'alerte débranchée, ou branchée sans l'envoyeur d'Apple, laisse passer `alerte.test.ts`, `alerte-sans-base.test.ts`, `demarrage-blancs.test.ts` et `lancement.test.ts`. Aucun autre fichier du socle ne nomme l'alerte.
- Une alerte débranchée ne se voit pas : elle ne manque que le jour d'une panne.
- Correction proposée : un test qui tient le branchement, par un démarrage ou par la lecture de `principal.ts`, comme le dépôt le fait ailleurs. Il vérifie `alerte: alerte.verifier`, `creeLe: config.alertePorteur`, l'envoyeur et la porte web.

### Remarques

1. **« Après un essai du ménage par ce serveur, le même jour »** (`planificateur.ts`, l. 491) : N2 passe. La garde ne joue aujourd'hui qu'avec l'horloge accélérée du développement. Sans danger.
2. **La connexion jetée après une erreur** (`alerte.ts`, l. 141) : Q7 passe. Lu, non joué : rendue telle quelle, elle resterait au milieu d'une transaction en échec et ferait échouer le ménage suivant. Une ligne de test la tiendrait : après le cas « plus de 4 s », un ménage sur le même groupe de connexions passe.
3. **La fausse alerte rare n'est pas fermée tout à fait.** Elle ne l'est que pour un ménage déjà commencé au moment du contrôle. Le reste tient au choix de 9h. À dire ainsi dans le rapport.
4. **`alerte sans appareil` quand le serveur n'a aucun envoyeur.** L'essai distingue ce cas (« ce serveur n'a pas les réglages »). Le journal de la vraie alerte, non.
5. **Pour le guide d'UX :**
   - une virgule copiée après la valeur (`"…512Z",`) rend le réglage illisible. L'essai le dit, sans danger ;
   - un jour sans ménage, le journal peut porter deux sortes de lignes avec « erreur » : celles de `menage`, et celles de `alerte` (par exemple `55P03`). Le mot à envoyer à l'équipe est celui de la ligne `menage` ;
   - l'essai part même quand le jeu est coupé.
6. **« Que deux écritures »** (l. 188, texte de Juridique). La remarque 2 du onzième tour reste ouverte. Elle n'était pas demandée à ce tour.
7. **`CONTAINER` chez l'hébergeur.** L'outil n'envoie que si ce réglage existe, comme `principal.ts`. Je n'ai pas vérifié qu'un conteneur lancé à la main l'a.

## Migration : oui, 0017 et 0018

- `0017-sens-unique-des-liens.sql` est modifiée en place. C'est permis tant qu'aucune base ne l'a jouée : le fichier n'est que sur cette branche. Un serveur au code de `fd8b5c2` refuserait de démarrer sur une base qui a la nouvelle 0017 (empreinte changée ; lu, non joué).
- `0018-alerte-au-porteur.sql` est ajoutée. Son commentaire est à corriger avant l'intégration (constat 1).
- Les deux numéros sont à confirmer à l'intégration.

## Les lignes du LISEZMOI à faire relire par Cohérence et le Vérificateur

Toutes dans `jeu/src/base/LISEZMOI.md` :
- l. 25 : la ligne de 0017, retouchée ;
- l. 26 : la ligne de 0018 ;
- l. 155 : la perte dite au pas 3, et les trois phrases qui la suivent ;
- l. 188 : la phrase « Elle refuse enfin au ménage toute création d'un lien… », après le texte de Juridique ;
- l. 195 : « le repli "tout déconnecter" », deux fois ;
- l. 196 : la phrase sur les liens déjà échus ;
- l. 211 : « on recommence tant que… », et l'exemple de la carte rangée ;
- l. 217 et 219 : les mots du constat 3 du onzième tour ;
- l. 224 et 225 : l'ordre nouveau des pertes, et « tout déconnecter » ;
- l. 237 : la phrase des numéros.

Hors du LISEZMOI, deux textes aussi pour le porteur : les phrases de l'outil (`jeu/outils/alerte-porteur.ts`, `PHRASES_ESSAI`, l. 32 à 42) et la ligne de `tache_du_jour` dans `jeu/src/base/carte.ts`, l. 258.

## Limites

- **Les neuf commits un par un** : non rejoués. Seul l'état final a tourné.
- **Le contrôle** a tourné dans la copie relue, pour lire l'historique git. Elle est restée inchangée.
- **L'envoi réel** : aucun. Ni Apple, ni Google, ni vrai appareil. La durée de vie de 8 heures est vérifiée dans la demande envoyée, pas sur un téléphone.
- **L'entrée en ligne de commande de l'outil** est jouée jusqu'au refus « pas de réglage pour envoyer ». Au-delà, seule sa fonction l'est, par les tests.
- **L'ancien serveur** : j'ai pris le code de `d7bef9d`, pas celui qui tourne chez l'hébergeur (13 migrations). Le mécanisme est le même : une ligne de migration inconnue est ignorée.
- **Deux serveurs** : joués comme deux planificateurs dans un même processus, sur la même base. Pas comme deux processus.
- **La ligne 211 du LISEZMOI**, la remarque 2 et le refus d'un serveur à `fd8b5c2` : lus, non joués.
- **`docs/`** : je n'y ai lu que les fichiers nommés par le brief, et D-126 dans `decisions.md`.
- **La copie de sonde** contenait `docs/` et `jeu/textes/`, venus avec l'extraction. Je n'y ai fait ni liste ni recherche. Le contrôle affiche le nom d'un fichier `a-ne-pas-ouvrir` et son nombre de textes : je ne l'ai pas ouvert.
- **Mes scripts de sonde** sont partis avec la copie de sonde. Leurs sorties restent.
- **D'autres PostgreSQL tournent sur la machine.** Ils ne sont pas à moi et je n'y ai pas touché.
- **Second regard, pas regard indépendant.**

Mes sorties de travail sont dans `(scratchpad de la session) rev50/`. À ouvrir en premier :
- `(scratchpad de la session) rev50/sonde-declencheur.txt`
- `(scratchpad de la session) rev50/sonde-alerte.txt`
- `(scratchpad de la session) rev50/sonde-verrou.txt`
- `(scratchpad de la session) rev50/outil.txt`
- `(scratchpad de la session) rev50/ancien-serveur.txt`
- `(scratchpad de la session) rev50/mut-serie1.txt`, puis `mut-serie2.txt`, `mut-serie3.txt` et `mut-serie4.txt` dans le même dossier
