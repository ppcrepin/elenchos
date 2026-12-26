<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Qui, durée, droits : la ligne de Scalingo et l'ouverture de la base, la proposition de Juridique

*26 décembre 2026. Je ne suis pas avocat. Je n'ai rien écrit. Les mots sont les mêmes dans `jeu/public/textes/reglages.js` (apostrophes courbes) et dans `docs/etape-6/sortie/juridique.md`, partie 2.1 (apostrophes droites).*

## En bref

- **La ligne de Scalingo devient deux lignes.** Elle dit ce que le journal note vraiment. Elle montre l'historique d'activité par un exemple, « répondu à 9h12, jamais ce qu'elle a répondu ». Elle ne dit plus « ni tes phrases », puisque la raison écrite n'est pas encore en service.
- **Un fait nouveau, vérifié aujourd'hui :** le journal de Scalingo a 13 champs, pas 4. On connaissait l'heure, l'adresse internet, le chemin et le logiciel du client. S'y ajoutent la méthode, le code de retour, la durée, la taille de la réponse, l'adresse d'origine (« referer », si elle est envoyée), le domaine, le numéro de la demande, le conteneur et le protocole.
- **La base :** je retiens la formule « si la loi nous y oblige » (mon point 0.1), pas T9.
- **PostgreSQL :** Scalingo ne dit pas ce que ses bases écrivent dans leur journal. Il dit seulement que ce journal est gardé un an et que nous pouvons le lire. Aucune phrase publique ne change aujourd'hui. Back-end lit trois réglages.
- **Aucun nouvel accord des joueurs.** Les lignes 372, 348 et 347 entrent dans la version de lundi si elle n'est pas encore figée, sans retarder l'envoi. La ligne 321 ne change qu'après un « oui » du porteur.

## 1. Les lignes, avant et après

### Ligne 372, « Où, et chez qui » : elle devient deux lignes

**Avant :**
> Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite tes données que pour Elenchos, sur nos instructions, selon un contrat qui l’y oblige (RGPD, article 28). Il garde, de son côté, une trace technique des connexions pendant un an : probablement l’adresse internet et l’heure, car il ne décrit pas ce qu’elle contient. Ni toi ni nous ne pouvons l’effacer. Elle ne contient aucune de tes réponses.

**Après, ligne 1 :**
> Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite ces données que pour Elenchos, sur nos instructions, selon un contrat qui l’y oblige (RGPD, article 28).

**Après, ligne 2 (nouvelle, juste après) :**
> À part, et pour son propre compte, Scalingo garde un an un journal de chaque demande que ton appareil envoie au jeu. Il dit que la loi l’y oblige. Pour chaque demande, il note l’heure, ton adresse internet, le type de ton appareil (par exemple un iPhone) et la version de son système. Il note aussi le geste fait, par exemple « répondre » ou « tout effacer », et des détails techniques, comme le temps de réponse du jeu. Ce journal montre donc qu’une adresse internet a répondu à 9h12, jamais ce qu’elle a répondu. Il ne contient ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles. Ni toi ni nous ne pouvons l’effacer, même avec « Tout effacer ».

**Pourquoi chaque changement :**
- **« tes données » devient « ces données ».** Scalingo traite l'adresse internet du joueur pour son propre compte. À côté de la ligne 2, « il ne traite tes données que pour Elenchos » deviendrait faux. Scalingo écrit lui-même que son rôle de responsable de ce journal « does not affect its role as a data processor for the data hosted by customers on the platform ».
- **« connexions » devient « demandes »** (proposition de Back-end). Dans le jeu, « se connecter » veut dire autre chose (ligne 376).
- **« trace » devient « journal ».** Le mot « trace » est réservé à la trace des raisons écrites (mon T16).
- **« Il dit que la loi l'y oblige » remplace « comme la loi le demande aux hébergeurs » (T23).** On rapporte ce que Scalingo affirme (« Their retention is a legal obligation imposed on hosting providers under French law »). On ne le reprend pas à notre compte, parce que je n'ai pas vérifié les textes qu'il cite.
- **« ni tes phrases » (T23) est retiré.** Il revient quand la raison écrite sera en service. À sa place, « ni tes devinettes », vrai aujourd'hui : le contenu d'une demande voyage dans son corps, que le journal ne note pas.
- **Les champs.**
  - « Le type de ton appareil et la version de son système » traduit le champ du logiciel client. Sur iPhone, il dit « iPhone » et la version d'iOS.
  - Les huit champs techniques sont résumés par « des détails techniques, comme le temps de réponse du jeu ». Les énumérer rendrait la ligne illisible sans rien apprendre au joueur.
  - Avec ce résumé, la liste ne prétend plus être complète.
- **Longueur.** La ligne 2 fait sept phrases. Si UX la juge trop longue pour l'iPhone SE, on la coupe avant « Ce journal montre donc », sans changer un mot (précédent : D-115 point 2).

### Ligne 348, « Combien de temps »

**Avant :**
> L’hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an (voir « Où, et chez qui »).

**Après :**
> L’hébergeur, lui, garde un an le journal des demandes que ton appareil envoie au jeu, avec ton adresse internet (voir « Où, et chez qui »). Il garde aussi un an le journal du jeu, qui ne contient ni ton adresse internet ni rien de ce que tu réponds ou écris.

- **L'adresse internet est dite ici**, parce que la ligne 347, juste au-dessus, dit que le jeu ne l'écrit jamais. Le lecteur de cette partie doit apprendre qu'elle est gardée un an, et par qui.
- **Le journal du jeu est ajouté** (proposition de Back-end). Scalingo l'archive aussi pendant un an : « Application logs: archived through the "Logs Archives" feature » et « all logs on Scalingo are kept for 1 year ». Ce qu'il contient est garanti par le code (audit de Back-end, 2.1). « Ce que tu écris » est déjà vrai aujourd'hui : il couvre le pseudo et le nom de cercle.
- **La ligne ne dit rien du journal de la base** (voir partie 3).

### Ligne 347 (facultative, recommandée)

**Avant :**
> Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l’écrire, ni dans la base ni ailleurs. Il l’oublie au plus tard un quart d’heure après le dernier échange entre ton iPhone et le jeu.

**Après :**
> Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l’écrire lui-même, ni dans la base ni ailleurs. Il l’oublie au plus tard un quart d’heure après le dernier échange entre ton iPhone et le jeu.

- Je garde « ailleurs » plutôt que « dans son journal » (proposition de Back-end) : la promesse reste aussi large. « Lui-même » suffit à séparer le jeu de l'hébergeur. Deux mots de plus.

### Ligne 321, « Qui voit quoi »

**Le choix :** la formule du point 0.1. La loi oblige au-delà d'une demande écrite de la justice. Par exemple : retirer un contenu manifestement illicite signalé par un tiers (loi pour la confiance dans l'économie numérique, art. 6 ; règlement européen sur les services numériques, art. 6), ou répondre à un contrôle de la CNIL (RGPD, art. 58). Ces articles sont cités de mémoire. C'est aussi la formule que le porteur lit dans le message.

**Avant :**
> Personne d’autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n’est ouverte que pour réparer une panne, ou pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu.

**Après :**
> Personne d’autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n’est ouverte que pour réparer une panne, pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu, ou si la loi nous y oblige. On ne donne alors que ce qui est demandé.

- **« ni une phrase » (T9) n'y est pas.**
- **« On ne donne alors que ce qui est demandé » reprend mot pour mot le message.** Le porteur publie ainsi exactement ce qu'il approuve. La phrase reste vraie pour un retrait : on n'y donne rien.
- **Elle ne part qu'avec la réponse « Oui, l'ajouter ».** Avec « Demander à vos avocats » ou « Ne rien changer », la ligne reste telle quelle.
- **Deux phrases voisines restent absolues :** « Personne d'autre ne voit tes réponses » (même ligne) et « Seul ton cercle les voit » (« En bref », ligne 250). L'exception est dite deux phrases plus loin, ce qui suffit pour l'essai. Je les reprends dans l'envoi unique, comme le message le prévoit.

### `sortie/juridique.md`, partie 2.1

Mêmes mots, apostrophes droites :
- ligne 214 (= 372) : devient deux puces ;
- ligne 199 (= 348) ;
- ligne 198 (= 347) ;
- ligne 180 (= 321), seulement si le porteur répond oui.

Le fichier et `REGLAGES.n6` changent ensemble.

## 2. L'historique d'activité par adresse internet : le dire, et comment

**Le dire : oui.**
- **Qui en répond.** Scalingo est responsable de ce journal (« For these logs, Scalingo acts as a data controller. »). Le devoir d'informer sur ce traitement est d'abord le sien (RGPD, art. 14).
- **Pourquoi nous le disons quand même.** Notre page décrit déjà ce journal. Une description qui tait le geste noté ferait croire que l'hébergeur en garde moins. Le principe de loyauté (art. 5.1.a) ne le permet pas.
- **Le risque.** Aucune opinion n'est en jeu (l'art. 9 n'est pas touché). Mais le journal garde des habitudes rattachées à une adresse internet, et le fait qu'une adresse a quitté un cercle ou tout effacé.

**Comment, sans faire croire que la réponse est notée.** Un exemple met les deux côte à côte dans la même phrase : « qu'une adresse internet a répondu à 9h12, jamais ce qu'elle a répondu ». Suit la liste de ce qui n'y est pas. Je n'écris pas le mot « historique » : il fait peur sans rien préciser.

**Les options :**
- **(a) La liste et l'exemple (Recommandé).** Elle répond d'avance à la question du test : « l'hébergeur sait-il ce que tu as répondu ? ».
- **(b) La liste seule.** Elle est exacte, mais le lecteur ne voit pas la conséquence. Le mot « répondre », seul, peut faire croire que la réponse est notée.
- **(c) L'adresse unique proposée par Back-end.** Elle efface les gestes du journal. Mais elle change le contrat et demande une nouvelle fabrication iPhone : c'est pour la mise à niveau, pas pour lundi.

**Deux vérifications pour Back-end**, nées de la liste complète des champs :
- **La taille de la réponse et le code de retour sont notés.** Si la taille d'une réponse varie avec la position choisie, ou avec la justesse d'une devinette, le journal en garde un reflet pendant un an. Back-end vérifie `/api/repondre` et les routes de devinette.
- **L'adresse d'origine est notée si elle est envoyée.** L'audit (1.1) dit qu'elle ne l'est jamais ; cela doit rester vrai.

L'en-tête d'autorisation n'est pas dans la liste des champs.

## 3. Les journaux de PostgreSQL chez Scalingo

**Ce que dit Scalingo** (pages lues le 26 décembre 2026) :

- **[Logs](https://doc.scalingo.com/platform/app/logs)**, « Last update: 10 Dec 2026 » :
  - « Addon logs: it's everything our homemade addons (typically databases) write on `stdout` and `stderr`. »
  - « Database addon logs: archived through the “Logs Archives” feature »
  - « As a result, all logs on Scalingo are kept for 1 year. »
- **[Monitoring and Auditing Your Scalingo for PostgreSQL® Shared Resources addon](https://doc.scalingo.com/databases/postgresql/monitoring)**, « Last update: 13 Dec 2024 ». Le même texte est à `/databases/postgresql/shared-resources/guides/monitoring`.
  - « By default, only the most recent logs are directly and immediately available from the different tools (see below). »
  - « Once the logs reach 50MiB, they are compressed and placed in an archive. »
  - « These have to be manually unarchived to be processed. »
  - « Query statistics are built by the `pg_stat_statements` extension. » La page dit aussi qu'elles ne sont « not enabled by default » (citation partielle).
- **[Common features of our Managed Database Service](https://doc.scalingo.com/databases/about/features)**, « Last update: 02 Nov 2026 » :
  - « All our databases services come with logs, allowing you to monitor your instance health. »
  - « All the logs we have are made available for you, we don’t hide anything. »
- **[Troubleshooting Scalingo for PostgreSQL®](https://doc.scalingo.com/databases/postgresql/troubleshooting)**, « Last update: 13 Mar 2024 ». Les requêtes lentes s'y cherchent avec `pg_stat_statements`, pas dans le journal : « The following statement lists the 10 slowest queries that have been executed more than 200 times ».
- **Ce qu'aucune page ne dit.** Rien sur `log_min_duration_statement`, `log_statement`, un seuil de requêtes lentes, ni sur la possibilité de changer ces réglages. Cela vaut pour ces pages, pour la page d'accueil PostgreSQL (« Last update: 20 Nov 2026 ») et pour deux recherches limitées à doc.scalingo.com.

**Ce que j'en tire :**
- **Le journal de la base est gardé un an**, comme les autres. Nous pouvons le lire. Scalingo le tient pour nous, pas pour son propre compte.
- **Son contenu dépend de réglages que Scalingo ne publie pas.** Aucune phrase publique n'en parle aujourd'hui. Aucune phrase proposée ne promet rien sur lui : « le journal du jeu » (ligne 348) est celui de l'application. Donc rien ne change aujourd'hui.
- **Back-end lit trois réglages, sans lire de données** : l'écriture des requêtes, le seuil des requêtes lentes, et ce qui accompagne une erreur. Il le fait avec l'accord du porteur, puisque c'est se connecter à la base (audit, partie 3).
- **Ce que fait PostgreSQL par défaut, d'après ce que je sais de PostgreSQL** (Scalingo ne le dit pas) :
  - aucune requête n'est écrite ;
  - une requête en erreur l'est, sans ses valeurs quand elles sont envoyées à part ;
  - une contrainte violée peut écrire la valeur en cause (« Failing row contains… », « Key (…)=(…) already exists »).
- **Si des valeurs passent dans ce journal :**
  - demander à Scalingo de couper leur écriture ;
  - en attendant, ajouter à la ligne 348 : « Il garde aussi un an le journal de la base du jeu. Ton pseudo ou le nom d'un cercle peuvent y rester, jamais tes réponses lisibles ni ton adresse internet. »
  - Cette phrase n'est vraie que parce que les réponses sont chiffrées avant d'entrer dans la base, et que la base ne reçoit jamais l'adresse internet.
- **`pg_stat_statements` : à laisser éteint.** S'il était allumé, il garderait des requêtes sans leurs valeurs, dans la base et non dans le journal (de mémoire).

## 4. Faut-il un nouvel accord des joueurs ? Non

La lecture de l'équipe est confirmée.
- **Lignes 372, 348 et 347.**
  - Elles décrivent mieux un traitement qui existe depuis le premier jour. Le porteur le connaît depuis D-055, et la page le disait déjà.
  - Ce n'est pas un usage de tes réponses : le journal n'en contient aucune.
  - C'est le traitement de Scalingo, fondé sur une obligation légale, pas sur l'accord du joueur.
- **Ligne 321.**
  - La loi s'appliquait déjà. La page corrige une promesse incomplète ; l'usage ne change pas.
  - Demander un accord pour une obligation légale serait trompeur, puisque refuser ne changerait rien (lignes directrices 05/2020 du comité européen de la protection des données, de mémoire).
  - La base légale est l'obligation légale (art. 6.1.c). Pour une opinion transmise à la justice, c'est l'art. 9.2.f.
  - Changer la promesse de D-079 point 2 revient au porteur, par le QCM, pas aux joueurs.
- **Bonne pratique, pas obligation.** Dire en une ligne aux joueurs de l'essai que la page précise ce que garde l'hébergeur, et quand la base s'ouvre. Le canal est au choix du porteur. La nouvelle carte d'accord de la raison écrite reprendra ces changements (D-158 point 4).

## 5. Avant l'envoi à Apple, ou plus tard ?

**Lignes 372, 348 et 347 : à traiter avant le lancement, pas bloquantes pour l'envoi.**
- Elles entrent dans la version de lundi si elle n'est pas encore figée. Le texte est embarqué dans l'application : seule une nouvelle fabrication le change sur l'iPhone (audit, partie 3).
- On ne retarde pas l'envoi pour elles.
- La page `/confidentialite`, celle qu'Apple lit, change avec une simple mise en ligne du serveur, après l'« allez-y » du porteur (D-075).
- C'est une correction de texte : D-126 point 5 e ne joue pas.
- Pourquoi ce n'est pas bloquant : le texte actuel en dit moins que la réalité (il tait le geste et l'appareil), mais il dit déjà l'adresse internet, l'heure et la durée d'un an. Et l'essai se fait entre proches (D-056).

**Ligne 321 : seulement après un « oui ».**
- Si le oui arrive après la fabrication : le serveur d'abord, l'iPhone à la version suivante.
- Sans réponse : la ligne reste, et l'envoi part.
- Le risque ne se réalise que si une demande légale arrive. La loi s'impose alors à la promesse ; le reproche porterait sur l'information donnée aux joueurs, pas sur le fait d'obéir à la loi.
- Bloquant avant l'ouverture au public, et avant la mise en service de la raison écrite.

## Décisions antérieures touchées

- **D-055 :** précisé par un fait vérifié. Rien de décidé ne change.
- **D-079 point 2** (ratifié par D-083 point 1) : modifié par la ligne 321, seulement si le porteur répond oui (D-153 point 4, D-161 point 3).
- **D-158 point 7** (« ce que garde le journal de Scalingo ») : réglé pour le journal des demandes. Reste le journal de la base.
- **D-158 point 6**, tel que le précise le message : tenu. Ces phrases partent avant l'envoi unique ; « ni une phrase » et « ni tes phrases » attendent la raison écrite.
- **Mes propositions T9, T16 et T23** (ce ne sont pas des décisions) : remplacées sur six points, détaillés en partie 1.
- **D-115 point 2 :** cité comme précédent si UX coupe la ligne.

## Limites

- **Je ne suis pas avocat.** Sont cités de mémoire, sans vérification aujourd'hui :
  - la loi pour la confiance dans l'économie numérique, art. 6 (numérotation à revérifier après la loi de 2024) ;
  - le règlement européen sur les services numériques, art. 6 ;
  - le RGPD, art. 5.1.a, 6.1.c, 9.2.f, 14 et 58 ;
  - les lignes directrices 05/2020 du comité européen de la protection des données.

  Je n'ai pas vérifié les textes que cite Scalingo (loi pour la confiance dans l'économie numérique, art. 6-8.II ; code des postes et des communications électroniques, art. R10-13.III).
- **Les phrases de Scalingo passent par l'outil de lecture**, qui résume les pages à l'aide d'un modèle. Elles paraissent exactes, mais sont à relire à l'œil avant toute citation publique. « not enabled by default » est une citation partielle.
- **Les droits sur le journal des demandes** (accès, par exemple) se demandent à Scalingo, puisqu'il en est responsable. La page ne le dit pas, et je n'ai pas vérifié son contact. À voir pour l'envoi unique.
- **L'étiquette de confidentialité d'Apple** (D-158 point 7) : le geste noté avec l'adresse internet, chez l'hébergeur, est à relire contre elle. Je ne l'ai pas fait.
- **La ligne 347 dit « ton iPhone »**, alors qu'une porte web existe pour Android (audit, 1.1). C'est hors du brief, à vérifier.
- **Lecture partielle.** Lu dans le journal : D-055, D-079 et D-153 à D-162 seulement. Non lus : `projet.md`, `vision.md`, `registre.md`. Si le registre décrit le journal de Scalingo, sa ligne suit ces corrections.
- **À tester avec de vraies personnes :**
  - « D'après ce texte, l'hébergeur sait-il ce que tu as répondu ? » (question de Back-end) ;
  - « même avec Tout effacer » fait-il renoncer à jouer ?
  - « si la loi nous y oblige » rassure-t-il ou inquiète-t-il ?
- **Consignes respectées.** Rien d'ouvert sous un dossier à ne pas ouvrir. Aucune recherche sous `jeu/textes/` ni `docs/essai/`. Recherches seulement sur des chemins exacts. Aucun fichier écrit. Aucune donnée du porteur envoyée au dehors.

Fichiers lus : `.claude/agents/juridique.md`, `docs/etape-6/rapports/adresses-et-journaux-audit-backend.md`, `docs/etape-6/questions/raison-ecrite-base-si-la-loi.md`, `docs/etape-6/rapports/raison-ecrite-textes-de-droit-juridique.md`, `jeu/public/textes/reglages.js` (lignes 235-254 et 300-389), `docs/etape-6/sortie/juridique.md` (lignes 160-229), `docs/decisions.md` (D-055, D-079, D-153 à D-162).

Sources : [Scalingo, Logs](https://doc.scalingo.com/platform/app/logs) ; [Scalingo, PostgreSQL Shared Resources monitoring](https://doc.scalingo.com/databases/postgresql/monitoring) ; [Scalingo, page de monitoring, autre adresse](https://doc.scalingo.com/databases/postgresql/shared-resources/guides/monitoring) ; [Scalingo, Common features of databases](https://doc.scalingo.com/databases/about/features) ; [Scalingo, PostgreSQL troubleshooting](https://doc.scalingo.com/databases/postgresql/troubleshooting) ; [Scalingo, PostgreSQL overview](https://doc.scalingo.com/databases/postgresql/start).
