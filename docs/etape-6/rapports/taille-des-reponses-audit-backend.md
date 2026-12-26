<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille des réponses et l'adresse d'origine dans le journal de Scalingo, l'audit de Back-end

## En bref

- **Le code de retour ne trahit rien.** Aucun statut ne dépend d'une position, d'une raison ou de la justesse d'une devinette. Tous les refus de jeu valent 409, quel que soit le contenu (`routeur.ts:61-71`).
- **La taille, elle, trahit une partie des opinions.** Le serveur envoie le JSON tel quel, sans bourrage et sans compression (`serveur.ts:235-238`, `:391` ; aucun gzip dans `jeu/src/`). La taille de la réponse est donc exacte à l'octet près, et plusieurs routes portent un texte dont la longueur dépend de la réponse du joueur.
- **Deux fuites de gravité moyenne.**
  1. La phrase du jour dans Aujourd'hui. Elle s'envoie plusieurs fois par jour et révèle la classe de la réponse, parfois son côté.
  2. « Ta raison… » dans la révélation. Elle révèle laquelle des quatre raisons le joueur a choisie, donc quel député et quel groupe politique.
- **Les autres fuites sont faibles.** Elles concernent le portrait, la fiche, les verdicts, l'avis du cercle et la phrase du dimanche.
- **Les devinettes ne trahissent pas leur justesse par la taille.** Le verdict n'est jamais renvoyé avant 18h. La durée laisse en revanche un petit signal (partie 1.4).
- **La compression ne protège pas.** Elle brouille la taille sans la rendre constante. Elle obligerait aussi à choisir avec soin la façon de bourrer.
- **L'adresse d'origine n'est jamais envoyée par nos pages ni par nos appels.** C'est confirmé (partie 2). Reste un cas hors de notre portée : la première visite qui arrive d'un autre site.
- **La correction tient dans le serveur.** C'est une taille de réponse fixe par route, dans une seule fonction. Elle ne touche pas au calcul du portrait, ne demande aucune migration ni nouvelle fabrication iPhone, et ne change pas le contrat.

## 1. La taille et le code de retour, route par route

### 1.1 Ce qui ne varie pas

- **Le code de retour.** 200 ou 409 selon l'étape (`deja_repondu`, `texte_ferme`, `visage_non_propose`…), jamais selon le contenu. Il dit au mieux qu'une réponse a été refusée parce qu'elle arrivait après 18h10. Ce n'est pas une opinion.
- **L'enveloppe.** Les champs `ok`, `fabricationMinimale` et `horloge` sont faits de dates ISO de longueur fixe (`serveur.ts:220-222, 391`).
- **Ce qui s'écrit en chiffres.** Une position (1 à 5), un rang de raison (1 à 4) et le « pourquoi » choisi ont toujours un seul chiffre.
- **L'historique.** `GET /api/moi/historique` ne porte que des positions à un chiffre (`contrat.ts:940-955`). Sa taille ne dépend pas des réponses.

### 1.2 Ce qui varie

| Route | Ce qui fait varier sa taille | Lié à une opinion ou à un verdict ? | Déductible du journal ? |
|---|---|---|---|
| `GET /api/aujourdhui`, étape « En attendant » (après Répondre et Deviner) | `phraseDuJour` (`repondre.ts:220-224`, `:239`). Ses formes (`regles/phrases.ts:11-27`) : « tu as fait passer A avant B », « tu as penché vers A », « tu as donné du poids à A comme à B », « tu n'as penché ni vers A ni vers B ». S'y ajoutent `dejaJoue` (noms de cercles, pseudos), `repere` et `bandeau` | **Oui, ta propre réponse.** Chaque forme a sa longueur : la classe se lit toujours. Le côté se lit aussi pour « penché vers », dès que les deux mots ont des longueurs différentes. « A avant B » et « B avant A » ont la même longueur : le côté y reste caché | **Oui, avec du travail. Gravité moyenne.** La partie qui ne dépend pas de l'opinion (pseudos, cercles) change peu d'un jour à l'autre pour une même adresse internet. Le texte du jour est le même pour tous. Celui qui connaît le code des phrases peut calculer les quatre à cinq longueurs possibles chaque jour. Sur quelques semaines de journal, les différences entre deux jours désignent la classe de chaque réponse |
| `POST /api/repondre` | Réponse normale : le nouvel Aujourd'hui (`repondre.ts:338-340`), donc en général « En attendant » avec la phrase du jour, puisqu'on devine avant de répondre. Réponse en retard : la phrase une seconde fois, dans `enRetard` (`:340`) | Oui, comme la ligne précédente | Oui, gravité moyenne. C'est la même fuite, au moment même de la réponse |
| `POST /api/deviner/ouvrir`, `/poser`, `/pourquoi`, `/passer`, `/valider` | Chaque geste rend Aujourd'hui (`deviner.ts:727-732`). Pendant une manche, la taille dépend de quatre choses : les cartes, avec la raison des auteurs écrite en toutes lettres (`deviner.ts:545-553`) ; `pose` (un identifiant de 36 signes, ou `null`) ; `passee` (`true` ou `false`) ; `raisonsHier`. Si `/valider` ferme la dernière manche et que la réponse est déjà donnée, la phrase du jour revient | **La justesse : non.** Le verdict est calculé et rangé, jamais renvoyé avant 18h (`contrat.ts:655-665`). **Les opinions des autres : oui, faiblement.** La longueur de la raison écrite sur chaque carte dit quelle raison son auteur a choisie | Faible. Le journal ne relie la taille qu'à l'adresse internet de celui qui devine. Les auteurs ne sont pas nommés, et les pseudos du cercle brouillent le compte |
| `GET /api/revelation` | Sur chaque carte : le mot du verdict (`faux` 4 signes, `juste` 5, `jumeau` 6, `juste_et_raison` 15, `jumeau_et_raison` 16), `pari` (`null`, `parti` ou un visage), `saRaison` (`null` si personne et raison sont trouvées, `revelation.ts:702`) et `points`. L'avis du cercle : « aussi » / « lui » / « partagé » (`:743`). **`taRaison`** (`:747`), faite par `phrases.ts:236-240` : « Ta raison, « … », était l'argument de [député], [mandat et groupe]. », ou `null` pour « aucune ». Le dimanche : la phrase de la semaine et son curseur (`:830`) | **Oui.** La raison choisie se lit par la longueur de `taRaison`, et donc le député et son groupe. Le verdict se lit faiblement. L'avis du cercle aussi, et c'est l'avis d'un groupe. Le dimanche, une tension du portrait | **`taRaison` : gravité moyenne.** Les quatre phrases possibles sont connues d'avance, puisque le texte est le même pour tous. Le reste est faible, noyé dans les pseudos et les noms de cercles |
| `GET /api/moi` (le portrait) | `centre` et `largeur` sont des entiers de 0 à 1000 (`contrat.ts:547-553`), qui s'écrivent avec 1 à 4 chiffres. Un centre sous 100, donc très proche d'un pôle, est plus court ; 1000 est plus long. Les tempéraments ont aussi leur longueur : `mesure` 6, `tranche` 7, `original` 8, `pont` 4 (`:537`) | Oui, faiblement. La somme des chiffres dit combien de curseurs sont près d'un bord, sans dire lequel | Faible. Le pseudo, les noms de cercles des tempéraments et `largeur` se mêlent au compte |
| `POST /api/proche` | Les deux portraits (mêmes chiffres), les surprises avec la raison du proche en toutes lettres (`contrat.ts:598-617`) | Oui, faiblement | Faible |
| `POST /api/fiche` | `taReponse.raison`, en toutes lettres, ou `aucune` (`contrat.ts:113-116`, `:870-875`) | Oui : ta raison | Faible à moyenne. C'est la même lecture que `taRaison`, sur une route moins souvent appelée |

Hors du périmètre demandé, je n'ai pas audité `POST /api/cercle/voir` (barres « Où chacun se place », tempéraments) ni `GET /api/moi/titres`. Ils relèvent très probablement de la même correction.

### 1.3 Exemple concret (inventé, pour l'ordre de grandeur)

- **La tension du jour.** Ses deux mots sont « la sécurité » et « la liberté ».
- **Deux réponses possibles.** « Aujourd'hui, tu as penché vers la sécurité. » et « Aujourd'hui, tu n'as penché ni vers la sécurité ni vers la liberté. ». Elles diffèrent d'une trentaine d'octets.
- **Le côté.** « penché vers la sécurité » et « penché vers la liberté » diffèrent de 2 octets. Le journal note la taille à l'octet près : cela suffit.
- **La lecture du journal.** La même adresse internet ouvre l'application quatre fois l'après-midi, et chaque ligne porte le même nombre. Le lendemain, avec les mêmes proches, le nombre change de la différence entre les deux phrases.

**Ce n'est pas propre au journal de Scalingo.** Le chiffrement de la connexion cache le contenu, pas la longueur. Un réseau Wi-Fi ou un opérateur voit les mêmes tailles, à quelques octets près. La correction règle les deux à la fois.

### 1.4 La compression

- **Aujourd'hui, le serveur ne compresse rien.** Aucun gzip dans `jeu/src/`, et `envoyer` écrit le JSON brut. La taille notée est donc exacte, ce qui est le pire cas.
- **Si le routeur de Scalingo compressait** (je ne le sais pas, c'est une hypothèse à vérifier), la taille dépendrait encore du contenu. Elle serait moins lisible, pas constante. Ce n'est donc pas une protection.
- **Le bourrage en dépend.** Avec une compression en route, des espaces ajoutés disparaîtraient et la fuite reviendrait. Il faudrait alors un bourrage qui ne se compresse pas (partie 3).

### 1.5 La durée, en passant (champ noté lui aussi)

- **D'où vient le signal.** `ajouterLaDifference` (`deviner.ts:350, 366, 376`) n'écrit les comptes que s'ils changent.
- **Ce qu'il révèle.** Déplacer un visage d'un mauvais choix vers un autre mauvais choix n'écrit rien. Tout autre changement de verdict écrit une à trois lignes. Le geste qui suit un premier choix faux est donc un peu plus court, de quelques millisecondes : c'est un signal sur la justesse.
- **Sa force.** Il est faible, et noyé dans le bruit au pic de 18h. Mais il est réel.
- **Il est aussi dans notre propre journal**, qui écrit `duree_ms` (`serveur.ts:546`).
- **`POST /api/repondre` ne laisse rien de lié à l'opinion dans la durée.** `compterReponse` fait la même requête, « aucune » ou non (`totaux.ts:31-35`). Seule une réponse en retard est plus longue, parce qu'elle refait les verdicts. Cela dit le retard, pas l'opinion.

## 2. L'adresse d'origine (« referer »)

Confirmé : aucune de nos pages et aucun de nos appels ne l'envoie à notre serveur.

| Voie | Preuve |
|---|---|
| Tous les appels du jeu (application et porte web) | `fetch(…, { referrerPolicy: 'no-referrer', credentials: 'omit' })`, `client.js:137-146` |
| La page du jeu, dans l'application et sur la porte web | `<meta name="referrer" content="no-referrer">`, `public/index.html:18`. La porte web sert ce même fichier (`porte-web.ts:9, 183`) |
| Toute réponse du serveur : API, pages, porte web, coupure, fichier d'association | En-tête `Referrer-Policy: no-referrer` (`serveur.ts:227`, posé par `entetesCommuns` aux lignes 253, 401, 441, 451, 459, 470, 500, 511, 518, 532, 552) ; `preparation.ts:47` |
| Les pages faites par le serveur | `pages.ts:184`, `coupure.ts:199`, `preparer-message.ts:89` (balise `meta`) |
| Les liens vers l'extérieur | `revelation.js:929` (le scrutin : `rel="noopener noreferrer"`, `referrerpolicy`) ; `pages.ts:240` (`rel="noreferrer noopener"`) |

**Ce qui reste, hors de notre portée.** Ce n'est pas une donnée de joueur.
- **Une invitation ouverte depuis un site.** Quand quelqu'un clique le lien dans une messagerie ouverte dans un navigateur, c'est ce site qui décide. Le navigateur envoie souvent son origine, par exemple `https://mail.google.com/`. Le journal noterait alors « `GET /invitation`, venu de cette messagerie ». Le jeton reste après « # » et n'est jamais envoyé.
- **Le retour de Google.** `POST /connexion/google/retour` arrive de la page de Google, avec au plus l'origine `accounts.google.com`.

## 3. Les corrections

| Fuite | Correction minimale | Calcul du portrait (D-126 point 5 e) | Migration | Nouvelle fabrication iPhone |
|---|---|---|---|---|
| La taille : phrase du jour, `taRaison`, fiche, portrait, révélation, proche (1.2) | **(Recommandé) Une taille fixe par route, dans `envoyer` (`serveur.ts:235-238`).** On ajoute des espaces après le JSON jusqu'à la taille de la route : le maximum mesuré, plus une marge (par exemple 16 Kio pour Aujourd'hui et ses gestes, 32 Kio pour la révélation). Au-delà, on va au multiple suivant. `reponse.json()` accepte les espaces en fin de texte (`client.js:147`) : aucun changement du contrat ni de l'application. La liste fermée des routes : Aujourd'hui, Répondre, les six routes de Deviner, la révélation, la fiche, Moi, l'écran d'un proche, et, à auditer, `cercle/voir` et `moi/titres`. **Si Scalingo compresse :** on remplace les espaces par un champ d'enveloppe rempli de signes tirés au hasard. `estEnveloppe` le tolère (`client.js:102-107`), mais il faut l'écrire dans CONTRAT.md, partie 1 | Non. Le bourrage se fait après le calcul, à l'envoi | Non | **Non.** Le serveur seul change. Une mise en ligne suffit, porte web comprise |
| Autre option (déconseillée) | Arrondir à des paliers (puissances de deux). C'est plus simple, mais une opinion qui fait passer un palier se lit encore, rarement | Non | Non | Non |
| Autre option (déconseillée) | Écrire des phrases de même longueur. Cela touche aux mots validés, et le côté resterait lisible ailleurs | Non | Non | Oui pour les mots embarqués |
| La durée (1.5) | Faire, quel que soit le verdict, le même nombre d'allers-retours vers la base dans `ajouterLaDifference` : une requête sans effet quand rien ne change. **Ne jamais écrire une ligne de la semaine à zéro**, qui changerait Le Fidèle (`repondre.ts:120-123`). Autre option : une durée plancher par geste, qui coûte de l'attente au pic de 18h | Non. Ce sont les comptes des titres, pas le portrait | Non | Non |
| L'adresse d'origine (2) | Rien à corriger | Non | Non | Non |

**Coût de la taille fixe, en ordre de grandeur.** L'hypothèse : 10 000 joueurs, une dizaine de demandes par jour. Cela fait 1 à 2 Go envoyés par jour. Au pic de 18h, 10 000 révélations de 32 Kio en deux minutes font environ 3 Mo/s, ce qui est négligeable pour le routeur. Côté joueur, moins de 0,5 Mo par jour sur son forfait. Je ne sais pas si Scalingo facture le trafic sortant, c'est à vérifier.

**Conséquence pour la phrase publique.** « Elle ne contient ni tes réponses ni tes phrases » reste exacte à la lettre. Tant que la taille fixe n'est pas en ligne, elle est trompeuse sur le fond : un nombre de la trace permet de déduire une partie de la réponse. Je recommande de corriger le code plutôt que le texte. Le jugement sur le texte revient à Juridique.

## Décisions antérieures touchées

- **Aucune n'est modifiée par l'option recommandée.**
- La correction complète P-07 (un journal sans rien de personnel) et P-08 (rien dans les adresses). Je les cite d'après le code et mon audit précédent.
- **D-126 point 5 e** n'est pas concerné : rien ne touche au calcul du portrait. La mise en ligne suit la règle ordinaire (D-075 : l'« allez-y » écrit du porteur, le jour même).
- **Seul le repli** (le champ de bourrage, si Scalingo compresse) toucherait CONTRAT.md, partie 1, et demanderait l'accord du porteur.

## Limites

- **Lecture des sources.** Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps. Les renvois aux décisions viennent de CLAUDE.md, des commentaires du code et de mon audit précédent.
- **Le format exact et la compression de Scalingo.** Je me fie au relevé de Juridique : la taille, la durée, le statut et l'adresse d'origine sont notés, la taille de la demande non. Je ne sais pas si le routeur compresse, ni si la taille notée est celle avant ou après compression. Le choix entre espaces et champ de bourrage en dépend. Il faut lire la documentation, ou faire une demande observée avec l'accord du porteur.
- **Audit sans exécution.** Les écarts de taille viennent de la lecture du code et du contrat, non d'une mesure. L'écart de durée (quelques millisecondes) est une estimation. La preuve forte serait un test permanent : jouer une semaine en local derrière un relais qui note la taille de chaque réponse, avec des réponses et des devinettes différentes, puis vérifier qu'une route rend toujours le même nombre d'octets.
- **Périmètre.** Je n'ai cherché que dans `jeu/src/` et `jeu/public/`, comme demandé. Le service worker et `natif-web.js` (sous `jeu/web/`) n'ont pas été relus pour l'adresse d'origine. La page qu'ils servent porte la balise et l'en-tête `no-referrer`. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni un dossier à ne pas ouvrir.
- **Gravité.** « Moyenne » suppose un lecteur qui a le journal, connaît le texte du jour et le code des phrases, et y passe du temps. Par exemple Scalingo, une réquisition, ou quelqu'un qui aurait pris le compte de l'hébergeur. Je ne sais pas mesurer à quelle fréquence la classe d'une réponse se déduit vraiment. Seul un essai sur des journaux simulés le dirait.
- **À tester avec de vraies personnes.** Rien ici ne se teste avec des joueurs. Une fois la phrase publique réécrite par Juridique, la faire lire à quatre ou cinq personnes et leur demander : « L'hébergeur peut-il deviner ce que tu as répondu ? ».

Fichiers clés : `jeu/src/serveur/serveur.ts` (l'envoi, 235-238 ; les en-têtes, 224-233), `jeu/src/serveur/routes/repondre.ts`, `jeu/src/serveur/routes/deviner.ts`, `jeu/src/serveur/routes/revelation.ts`, `jeu/src/serveur/phrases.ts`, `jeu/src/regles/phrases.ts`, `jeu/src/contrat.ts`, `jeu/public/client.js`, `jeu/public/index.html`.
