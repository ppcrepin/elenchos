<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Les données de joueurs dans les adresses et les journaux, l'audit de Back-end

## En bref

- **Adresses.** Dans le code audité, aucun chemin et aucun paramètre de requête ne porte une donnée de joueur. Cela vaut pour une réponse, une position, une devinette, une raison, un pseudo, un nom de cercle, un code d'invitation, un identifiant, un jeton ou une adresse e-mail. Les jetons voyagent après « # », que le navigateur n'envoie jamais. Les données voyagent dans le corps des demandes.
- **Ce que le journal de Scalingo contient quand même.** Le nom de chaque geste (« répondre », « deviner », « tout effacer »…), avec l'adresse internet, l'heure et le logiciel du client. C'est un historique d'activité par adresse internet, gardé un an. Il ne contient aucun contenu.
- **Journal de l'application.** Il est fermé par construction. Aucune donnée de joueur ne peut y entrer, ni par un message ni par une trace d'erreur.
- **Phrase de Juridique (T23).** « Il ne contient ni tes réponses ni tes phrases » est exacte. La phrase en ligne (reglages.js:372) ne l'est plus. Elle dit « probablement l'adresse internet et l'heure, car il ne décrit pas ce qu'elle contient », alors que Scalingo le décrit et qu'il garde aussi le chemin et le logiciel du client.
- **À vérifier.** Deux voies hors du code audité restent à vérifier : les journaux de la base PostgreSQL, et la sortie des outils lancés chez l'hébergeur (partie 2.3).

## 1. Les adresses : routes du serveur et appels du client

### 1.1 Inventaire

| Voie | Ce que voit le journal de Scalingo | Où passent les données | Preuve | Gravité |
|---|---|---|---|---|
| Les routes JSON du contrat (`/api/…`, `/dev/…`) | Une adresse fixe, par exemple `POST /api/repondre` | Dans le corps JSON. Un `GET` n'a jamais de paramètre : les lectures qui en ont besoin passent par `POST` | `src/serveur/routes/index.ts:54-93` ; client `public/client.js:118-146` (le chemin vient de la constante de route, `route.split(' ')`, typée `keyof Routes`) | Aucune |
| Le serveur refuse tout « ? » sur `/api/` | — | — | `src/serveur/serveur.ts:289` et `:432-434`. Le refus arrive après l'écriture du journal de Scalingo : seul un client modifié enverrait un « ? », et il le verrait écrit | Aucune |
| Les pages : `/`, `/confidentialite`, `/invitation`, leurs fichiers, `/.well-known/…` | Une adresse fixe | Aucune donnée | `src/serveur/pages.ts:275-328`, `serveur.ts:457-516` | Aucune |
| Le lien d'invitation et le lien du créateur | `GET /invitation`, sans le jeton | `…/invitation#lien=<jeton>`, après « # ». `invitation.js` ne lit jamais l'adresse et n'envoie que `{ sorte }` | `outils/lien-createur.ts:36` ; `public/ecran.js:148-155` ; `public/natif.js:256-265` ; `public/app.js:649-662` ; `pages/invitation.js:10-30` | Aucune |
| Le lien profond vers la porte web (Android) | `GET /invitation`, puis `GET /jouer/` | `/jouer/#lien=<jeton>`, après « # », retiré de l'adresse aussitôt lu | `pages/porte-web.js:21-23` ; `web/natif-web.js:529-543` | Aucune |
| La connexion Google, à l'aller | Rien chez Scalingo (l'adresse est chez Google) | `state`, `nonce` et `code_challenge` passent dans l'adresse de Google, pas dans la nôtre | `src/serveur/google.ts:85-93` ; `web/natif-web.js:243` | Aucune pour Scalingo |
| La connexion Google, au retour | `POST /connexion/google/retour` | Le code et l'état sont dans le corps (`response_mode=form_post`). La redirection mène à `elenchos://connexion#code=…` ou à `/jouer/connexion#code=…`, toujours après « # » | `serveur.ts:469-492` ; `src/serveur/connexion.ts:506` ; `web/natif-web.js:290-296` | Aucune |
| La connexion Apple, la connexion par e-mail | `POST /api/connexion/apple`, `POST /api/compte/email`, `POST /api/compte/code` | L'adresse e-mail et le code sont dans le corps | `public/ecrans/compte.js:355, 439, 478` | Aucune |
| La page de coupure | `GET /coupure`, `POST /coupure` | `/coupure#<jeton>` : le jeton est retiré de la barre d'adresse et n'est envoyé que dans le corps. Le serveur refuse « ? » | `outils/lien-coupure.ts:88` ; `pages/coupure.js:54-58, 142-145` ; `serveur.ts:404` | Aucune |
| Le lien du relecteur d'Apple | `GET /invitation` | Même forme que l'invitation, `#lien=` | `outils/lien-relecture.ts:42` | Aucune |
| Le message de 18h | `GET /jouer/` (web) ; `POST /api/recu` | Web : `navigate` vaut `<adresse>/jouer/`, et le service worker refuse toute adresse avec « ? ». L'accusé de réception part dans le corps. Je n'ai trouvé aucune adresse dans le message envoyé par Apple | `src/serveur/message-web.ts:210` ; `web/sw.js:69-70, 81` ; `src/serveur/apns.ts` | Aucune |
| Le passage de http à https | La première demande, telle qu'envoyée | Notre redirection n'emporte jamais la partie après « ? » | `serveur.ts:529-537` ; `preparation.ts:63-72` | Aucune |
| « Signaler un problème » | Rien (le lien ouvre l'application de messagerie) | `mailto:…?subject=` avec un objet fixe | `public/ecrans/reglages.js:996` | Aucune |
| L'adresse de la page d'où vient la demande (Referer) | — | Elle n'est jamais envoyée par nos pages ni par nos appels | `client.js:144` ; `serveur.ts:227` ; `pages/invitation.js:29` | Aucune |

### 1.2 Ce que le journal de Scalingo contient quand même (gravité faible)

Il ne contient aucun contenu. Mais le nom du chemin dit quel geste a été fait, et quand :
- `POST /api/repondre` : cette adresse internet a répondu à 18h04, sans dire quoi ;
- `POST /api/deviner/poser`, `/pourquoi`, `/passer`, `/valider` : elle a deviné, elle a passé une carte ;
- `POST /api/connexion/apple`, ou `POST /connexion/google/retour`, ou `POST /api/compte/email` : la façon dont elle se connecte ;
- `POST /api/tout-effacer`, `POST /api/cercle/quitter` : elle a effacé ses données, elle a quitté un cercle ;
- `POST /api/reglages/mesures`, `POST /api/message` : elle a changé un réglage, sans dire dans quel sens ;
- `GET /invitation` : quelqu'un a ouvert une invitation sans avoir l'application.

Ajoutées à l'adresse internet et au logiciel du client, ces lignes font un historique d'activité gardé un an. Elles ne contiennent aucune opinion, aucun pseudo, aucun cercle.

## 2. Les journaux de l'application

### 2.1 Ce qui est garanti par le code

- **Un seul endroit écrit.** C'est `src/serveur/journal.ts:146` (`process.stdout.write`). Il n'y a aucun `console.*` dans `jeu/src/` ni dans `jeu/public/`.
- **Des listes fermées.** Chaque champ passe par `assainir` (`journal.ts:132-144`). Une adresse inconnue s'écrit « (autre) » (`journal.ts:135` ; `serveur.ts:255`). Un chemin fabriqué pour porter une donnée n'est donc jamais recopié.
- **Les erreurs.** `typeErreur` (`journal.ts:160-171`) ne garde que le code ou la classe de l'erreur, jamais son message ni sa trace.
- **Les erreurs non attrapées.** Elles passent aussi par `typeErreur` (`principal.ts:64-71`). Aucune trace ne part sur la sortie d'erreur. Les erreurs de connexion à la base et à Apple sont muettes (`base/connexion.ts:57` ; `apns.ts:105`).
- **Les raisons de refus.** `erreur: raison` (`connexion.ts:443, 497`) vient de types fermés (`apple.ts:35-40`, `google.ts:41-44`). Au refus d'un texte, seul le numéro du contrôle est écrit (`textes.ts:440`).
- **Les messages d'erreur de la base.** Ce sont des textes fixes, sans valeur insérée (migrations 0002, 0003, 0013, 0017 : aucun `%`).

### 2.2 Deux risques résiduels, faibles

1. Un code d'erreur fait de cinq capitales, par exemple « MARIE », passerait le filtre. La garantie tient seulement parce que nos codes sont des constantes. Le risque est déjà écrit dans le code (`journal.ts:154-159`), avec sa règle de revue.
2. Rapprochement par l'heure. Notre ligne (route, statut, détail comme « compte efface » ou « compte organisation ») peut se recouper avec la ligne de Scalingo de la même milliseconde, qui porte l'adresse internet. Le code ne lit pas l'identifiant de demande de Scalingo (`X-Request-ID`), mais l'heure suffit quand le trafic est faible. Cela n'ajoute aucun contenu.

### 2.3 Hors de l'application : deux hypothèses à vérifier

1. **Les journaux de PostgreSQL.**
   - Ce qui est en clair dans la base : le pseudo (`0001-tables.sql:58`), le nom du cercle (`:148`), les verdicts (`:269`).
   - Ce qui est chiffré : les réponses et les raisons (`:205`, `:248-250`). La phrase écrite le sera aussi avant d'être rangée (`raison-ecrite.ts:4`, qu'aucune route n'appelle encore).
   - Avec les réglages par défaut, PostgreSQL n'écrit pas les valeurs des requêtes.
   - Mais une contrainte violée écrit la ligne refusée en entier (« Failing row contains… »), pseudo en clair compris. Le serveur valide le pseudo avant la base (`routes/compte.ts:53-58`), ce qui rend ce cas improbable.
   - Si Scalingo écrit les requêtes lentes ou toutes les requêtes, les valeurs pourraient partir dans son journal.
   - Je ne connais ni ces réglages chez Scalingo, ni la durée de garde de ces journaux.
2. **La sortie des outils lancés chez l'hébergeur.** `outils/lien-coupure.ts:88`, `lien-relecture.ts:42` et `lien-createur.ts:36` affichent un lien avec son jeton. Lancés attachés au terminal (`scalingo run`), ils ne devraient rien laisser dans le journal ; lancés détachés, la sortie y irait peut-être, pour un an. Ce n'est pas une donnée de joueur, mais le jeton de coupure est un secret.

## 3. Les corrections, cas par cas

| Cas | Correction minimale | Calcul du portrait (D-126 point 5 e) | Migration | Nouvelle fabrication iPhone |
|---|---|---|---|---|
| Une donnée dans une adresse | Aucune : aucun cas trouvé | Non | Non | Non |
| Le nom du geste dans le chemin (1.2) | **(Recommandé)** Le dire dans la page publique. Cela ne coûte que du texte, et le geste ne révèle aucune opinion. Autre option : une seule adresse, `POST /api`, avec le nom du geste dans le corps. Elle efface ces noms du journal, mais elle change le contrat, demande de garder les anciens chemins tant que les anciennes versions tournent, puis de relever la version minimale | Non | Non | Non pour la page ; oui pour l'adresse unique |
| Le journal de l'application (2.1, 2.2) | Rien d'obligatoire | Non | Non | Non |
| Les journaux de PostgreSQL (2.3.1) | D'abord vérifier : Juridique sur doc.scalingo.com, Back-end en lisant les réglages de la base (avec un accord, puisque c'est se connecter). Si les valeurs y passent, demander à Scalingo de couper leur écriture : c'est un réglage de la base réservé à son administrateur, peut-être hors de notre portée | Non | Non (un réglage, pas un schéma) | Non |
| Les outils (2.3.2) | Vérifier que le guide dit de les lancer attachés, jamais détachés | Non | Non | Non |
| Les phrases publiques (partie 4) | Remplacer reglages.js:372 et 348 ; retoucher 347 si Juridique le juge utile | Non : c'est une correction de texte (règle 20, lundi matin, D-044 point 1) | Non | **Oui** : le texte est embarqué dans l'application, et seuls les trois blancs viennent de `GET /api/droits` (`routes/reglages.ts:7`). Une mise en ligne du serveur suffit pour `/confidentialite` (`pages.ts:122`) et pour la porte web. Jusqu'à la mise à jour, l'iPhone garde l'ancien texte |

## 4. Les phrases publiques à corriger (le choix final revient à Juridique)

**reglages.js:372, « Où, et chez qui ».** Remplacer de « Il garde, de son côté… » jusqu'à la fin par :
> Il garde, de son côté, une trace de chaque demande que ton appareil envoie au jeu, pendant un an. Elle note ton adresse internet, l'heure, le type de ton appareil et le nom de la demande, par exemple « répondre ». Ni toi ni nous ne pouvons l'effacer. Elle ne contient ni tes réponses, ni tes phrases, ni ton pseudo, ni le nom de tes cercles.

- La phrase de Juridique (T23) est exacte. « Ni ton pseudo, ni le nom de tes cercles » est vrai aussi, d'après la partie 1.
- À ne pas écrire : « rien de toi ». Ce serait faux, puisque la trace note l'adresse internet, le type d'appareil et le geste.
- J'écris « demande », pas « connexion » : dans le jeu, « connexion » veut déjà dire se connecter à son compte.

**reglages.js:348, « Combien de temps ».**
> L'hébergeur garde aussi, de son côté, pendant un an, une trace de chaque demande, et le journal du jeu, qui ne contient ni ton adresse internet ni rien de ce que tu réponds ou écris (voir « Où, et chez qui »).

**reglages.js:347, facultatif.** « sans jamais l'écrire, ni dans la base ni ailleurs » est exact pour le jeu. Mais cette ligne est lue à côté d'une trace d'hébergeur qui, elle, écrit l'adresse internet. Proposition : « sans jamais l'écrire lui-même, ni dans la base ni dans son journal ».

## Décisions antérieures touchées

- **Aucune n'est modifiée par l'option recommandée.** L'audit confirme ce que le code dit de P-07 (un journal sans rien de personnel) et de P-08 (rien dans les adresses).
- **Le texte de la ligne 372 avait été validé.** Le remplacer est une correction de texte, qui repasse par le circuit (Juridique, Cohérence, Vérificateur).
- **L'option de l'adresse unique** changerait le contrat (CONTRAT.md, partie 1) et demanderait une décision du porteur.
- **D-126 point 5 e** n'est pas concerné : rien ne touche le calcul du portrait.

## Limites

- **Lecture des sources.** Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps (le premier fait plus de 3 900 lignes). Je n'ai fait que des recherches ciblées. Les renvois à D-044, D-077 et D-115 viennent de CLAUDE.md et des commentaires du code.
- **Fichiers hors des deux dossiers.** Pour suivre les liens jusqu'au bout, j'ai lu ou cherché dans des fichiers précis hors de `jeu/src/` et `jeu/public/` : `jeu/pages/invitation.js`, `coupure.js` et `porte-web.js`, `jeu/web/natif-web.js` et `sw.js`, `jeu/outils/lien-*.ts`. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni un dossier à ne pas ouvrir.
- **Audit sans exécution.** La preuve la plus forte serait un essai en local : jouer une journée entière derrière un relais qui note chaque ligne de demande, puis vérifier que chaque chemin est dans la liste fermée et qu'aucun ne porte « ? ». Je le recommande comme test permanent.
- **Le format du journal de Scalingo.** Je me fie à ce que Juridique en a relevé. S'il note aussi la page d'origine, la taille des demandes ou des en-têtes (surtout `Authorization`), il faut refaire l'audit. La taille d'une demande pourrait au mieux trahir la longueur d'une phrase, pas son contenu.
- **Prestataires non audités.** Scaleway, pour l'e-mail, reçoit l'adresse et le code. Apple et Google tiennent leurs propres journaux.
- **À tester avec de vraies personnes.** Faire lire la nouvelle phrase à quatre ou cinq personnes, puis leur demander : « D'après ce texte, l'hébergeur sait-il ce que tu as répondu ? ». L'exemple « répondre » peut faire croire que la réponse est notée.
