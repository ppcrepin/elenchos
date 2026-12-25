# Intégration 3, partie 4, les écrans : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 25 décembre 2026, corrections après la revue et seconde correction comprises.*

Copie de travail `(seconde copie de l’intégration 3)`, branche `integration-3-ecrans`, partie de `914e71e`. Cinq commits, un par thème. Rien n'est poussé ni fusionné. `jeu/src/` n'est pas touché : aucun point ne l'a exigé.

**Migration : non.**

## Les commits

| Commit | Thème |
|---|---|
| `5ead064` | Réglages : `GET /api/droits` muet ou refusé (constats 2 et 3) |
| `6234fb4` | Croix des révélations : la pastille en `em` (remarque a) |
| `28f9cbd` | Défi : la relecture qui ne rouvre aucun lien ne garde pas le sien (remarque b) |
| `cbb4706` | Défi arrêté : « Effacer » avec une session perdue |
| `8c798a7` | « Qui, durée, droits » sur la carte : la feuille resserrée sur les petits écrans |

En tout, 12 fichiers changés, 655 lignes ajoutées et 62 retirées.

## 1. La revue des écrans de la partie 3

### Constat 2 : l'avis « Elenchos ne répond pas » au mauvais endroit

**Ce qui change** (`public/ecrans/reglages.js`, `chargerDroits`). Quand la réponse ne vient pas, l'avis ne se pose que dans deux cas :
- l'écran « Qui, durée, droits » est encore affiché (`memoire.ou === 'droits'`) ;
- ou la feuille « Signaler » est ouverte **et** n'a encore rien reçu (`memoire.droits === null`).

**Une adaptation du brief, la seconde condition.** Sans elle, la feuille rouverte après « Cette page n'est pas encore prête » garde sa phrase pendant qu'elle redemande. L'avis tomberait alors sous les rangées, derrière la feuille, et y resterait après sa fermeture. La contre-épreuve 3 le montre.

**Le test** (`reglages.test.ts`, « constat 2 »), en quatre temps :
- on quitte l'écran avant la réponse : aucun avis dans les Réglages ;
- on ferme « Signaler » avant la réponse : aucun avis ;
- témoin, « Signaler » ouverte : l'avis paraît dans la feuille ;
- témoin, l'écran affiché : l'avis paraît, et l'attente s'arrête (`aria-busy` à faux).

**Contre-épreuves.**
- Avis posé sans condition : le test échoue (« rien sous les rangées… »).
- Garde sans `&& droits === null` : le test du constat 3 échoue, l'avis paraît derrière la feuille.

### Constat 3 : « Signaler » redemande

**Ce qui change.** La feuille redemande si `memoire.droits` vaut `null` ou `'indisponible'`, comme `ouvrirDroits` sur la carte.

**Le test** (« constat 3 »), en quatre temps :
- le serveur répond 429 : « Cette page n'est pas encore prête… » ;
- la feuille rouverte, le serveur muet : la phrase reste, et rien ne paraît derrière ;
- rouverte encore : l'adresse et le lien d'écriture paraissent (3 demandes en tout) ;
- une fois la réponse reçue : plus aucune demande.

**Contre-épreuve.** Avec l'ancienne condition (`=== null` seul), le test échoue : la condition n'est jamais remplie.

### Remarque a : la pastille de la croix

**Ce qui change** (`public/style.css`, `.croix`) : `radial-gradient(circle 0.36em, var(--screen) 0.31em, transparent 0.36em)`. Le commentaire est mis à jour.

**Les tests** (`avis-du-cercle.test.ts`).
- Le test de la croix en 320 × 568 passe encore. Sa valeur attendue est passée en `em`.
- Un nouveau test grossit le texte de la racine à 32 px : la croix passe de 22,4 à 44,8 px, et le rayon de la pastille double (8,064 px avant).

**Contre-épreuve.** Elle est jouée dans le test : avec l'ancienne règle en `px`, le rayon reste à 8 px.

### Remarque b : `jetonRelu` effacé à la fin de la relecture

**Ce qui change** (`public/ecrans/entree.js`, `relire`). Les relectures sont numérotées (`derniereRelecture`). À la fin, seule la dernière relecture efface `jetonRelu`. Il n'est donc plus posé quand aucun lien n'a été rouvert.

**Le test** (`entree.test.ts`). Il suit l'invité dont « Texte suivant » est refusé une fois :
- l'état relu reprend le défi sans rouvrir le lien (une seule demande `POST /api/lien`) ;
- le lien retouché ensuite fait paraître « Un défi à la fois : tu reprends celui qui est en cours. ».

**Contre-épreuve.** Sans la ligne qui efface `jetonRelu`, le test échoue : le bandeau ne paraît jamais.

## 2. Défi arrêté : « Effacer » avec une session perdue

**Le cas choisi, et pourquoi.** J'ai lu le serveur sans le modifier. Deux faits décident :
- `POST /api/tout-effacer` vérifie la session avant tout effacement, et répond `non_connecte` sinon (`src/serveur/routes/reglages.ts`). Ce refus prouve que **cet envoi** n'a rien effacé.
- L'effacement supprime le joueur, et ses sessions partent avec lui (suppression en cascade). Si un envoi précédent est resté sans réponse, il a pu tout effacer, et le refus qui suit ne prouve plus rien.

J'applique donc les deux cas, comme le font déjà `compte.js` et `entree.js` :
- par défaut : « Rien n'a été effacé. », puis « Tes réponses s'effacent quand même d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. » (écran `defi_arrete_rien_efface`) ;
- après un envoi resté sans réponse : « C'est effacé, ou ça le sera. », puis sa phrase (écran `defi_arrete_efface_incertain`).

Les mots sont les clés existantes de `textes/compte.js` (`effacer.rienEfface`, `effaceesQuandMeme`, `incertainTitre`, `incertainPhrase`, `fermer`). Aucun mot nouveau.

**Ce qui change** (`public/ecrans/defi-arrete.js`).
- Le seul bouton est « Fermer » : il oublie le défi et le lien, relit l'état, et mène à l'accueil.
- L'écran de refus reste jusqu'à « Fermer », même quand l'état est relu (retour au premier plan). Deux endroits le gardent :
  - `refusGarde`, branché dans `ecrans.js` (`accueilOuRefus`) ;
  - l'issue `inconnu` de `entree.js`, pour le lien touché de nouveau. C'est le test qui l'a révélé : sans ce second endroit, l'état relu montrait « Ce lien ne marche pas ».
- Comme dans les autres chemins, une nouvelle session emporte l'écran de fin, et une réponse arrivée pour l'ancienne session ne montre rien (`nouvellesSessions`).
- L'écran de fin donne la main à son titre, que VoiceOver lit en premier. app.js ne le fait pas ici : le choix d'écran reste le même.

**Les tests.**
- `defi-arrete.test.ts`, quatre tests : les deux cas, chacun sur l'iPhone en 320 × 568 (barre d'état de 20 px) et dans Chrome en 360 × 640. Chacun vérifie :
  - le titre, la phrase, et « Fermer » seul ;
  - la main sur le titre ;
  - le jeton parti de l'appareil ;
  - l'écran gardé après le retour au premier plan ;
  - « Fermer » qui mène à l'accueil ;
  - l'écran qui tient sans défiler, avec 24 px de marge.
- `defi-arrete.test.ts`, un cinquième test : le même refus, depuis le lien touché de nouveau.
- `rien-efface.test.ts` : ce chemin est ajouté aux trois séries (le refus, l'envoi sans réponse, le retour au premier plan), sur l'iPhone et dans Chrome. Cela fait 8 tests de plus.

**Contre-épreuves.**
- L'ancien code : les 4 tests échouent (l'écran attendu ne vient pas, c'est l'accueil).
- Sans la marque de l'envoi sans réponse : les 2 tests du cas incertain échouent.
- Sans `refusGarde` : les 4 tests échouent, l'écran devient l'accueil.
- Sans la main donnée au titre : les 2 tests visés échouent.
- Le test du lien touché de nouveau échouait avant la correction de `entree.js` (`lien_illisible` à l'écran).

## 3. « Qui, durée, droits » sur la carte : le resserrement (voie A)

**La règle de la Direction artistique, recopiée telle quelle.** Elle est placée après la règle `height: 85%`, à la suite des trois lignes du même bloc. Ces trois lignes ne touchent aucune des mêmes propriétés, et le bloc reste d'un seul tenant. La spécificité est la même, donc la place après fait gagner la nouvelle règle.

**Les sélecteurs.** Je l'ai vérifié dans le navigateur : `.hd-n6` et `.box` sont bien des enfants directs de `.feuille-defile` (`div.hd-n6 h2.ttl div.box ul.sommaire-n6`). Je n'ai rien eu à adapter.

**En 320 × 568, « Fermer » sortait de l'écran.** L'ouverture défile encore de 141 px. Défilée jusqu'au bout, « Fermer » montait à −58 / −14 px, hors de l'écran. J'ai donc appliqué la rangée collée (`position: sticky`). Je l'ai limitée à la feuille de la carte, et posée hors de la condition de taille : elle tient aussi avec le texte agrandi, à toute taille. Avec elle, « Fermer » reste à 83 / 127 px, à la même place qu'avant le défilement. Le toucher le trouve, et la rangée a le fond de la feuille dans les deux palettes.

**Un sondage au clavier, sans test.** Défilée au bout, j'ai remonté de titre en titre jusqu'à « Fermer » : aucun élément qui reçoit la main ne passe sous la rangée. Le cadre « En bref » n'a rien qui la reçoive.

**Les tests** (`droits-pages.test.ts`).
- Nouveau : la hauteur de la feuille aux trois tailles. En 360 × 640 et en 320 × 568, elle laisse une bande de voile de 48 px sous la barre d'état. En 375 × 667, elle garde 85 % de l'écran.
- Nouveau : en 320 × 568, « Fermer » est à sa place, entier et touchable au bout du défilement, et il ramène à la carte. La contre-épreuve est jouée dans le test : sans la règle, « Fermer » sort de l'écran.
- La marge de l'ouverture dans la feuille en 360 × 640 est désormais exigée.
- Les onze parties sont ajoutées en 320 × 568.

**Contre-épreuve hors du test.** Avec l'ancienne feuille de style, les deux nouveaux tests échouent : la feuille fait 544 px au lieu de 592, et « Fermer » sort de l'écran.

**Les commentaires.** Celui de `feuilleEnPages` dit maintenant les deux hauteurs. Celui du test sur la plus haute des pages est réécrit.

**Le nombre d'écrans.** Les tests n'en écrivent aucun en dur : ils le relèvent seulement. Le tableau ci-dessous donne les nouveaux nombres.

**Captures pour UX.** Elles sont dans `(scratchpad de la session)/integ3b-captures/` :
- en 320 × 568, clair et sombre : en haut, défilée de 70 px, défilée au bout ;
- en 360 × 640, clair et sombre : en haut.

## Mesures

**L'ouverture de la feuille** (nom de 30 signes, adresse de 42), avant et après :

| Taille | Avant | Après |
|---|---|---|
| 360 × 640, Chrome | 550 px de contenu pour 518 ; défile de 36 px | 528 pour 572 ; **44 px de marge**, rien ne défile |
| 375 × 667, iPhone (barre de 20) | 506 pour 541 ; 35 px de marge | inchangé |
| 320 × 568, iPhone (barre de 20) | 640 pour 457 ; défile de 186 px ; « Fermer » sort de l'écran | 618 pour 480 ; défile de **141 px** ; « Fermer » reste en haut |

**La feuille elle-même, après :**
- 360 × 640 : 592 px de haut, posée à 48 px du haut de l'écran ;
- 375 × 667 : 567 px, comme avant ;
- 320 × 568 : 500 px, posée à 68 px (20 px de barre et 48 px de voile).

**Les parties, en nombre d'écrans :**

| Partie | 360 × 640, avant | 360 × 640, après | 320 × 568, avant | 320 × 568, après |
|---|---|---|---|---|
| Pourquoi | 3 | 3 | 5 | 4 |
| Ce qui est gardé | 4 | 4 | 6 | 6 |
| Qui voit quoi | 7 | 5 | 10 | 9 |
| Ce qu'on compte | 2 | 2 | 4 | 4 |
| Combien de temps | 4 | 3 | 5 | 5 |
| Tes droits | 4 | 3 | 6 | 5 |
| Où, et chez qui | 4 | 4 | 6 | 5 |

- « Qui », « Âge », « Les textes » et « Mentions légales » restent à un écran.
- Avec les lignes du navigateur, en 360 × 640, « Ce qui est gardé » passe aussi de 5 à 4.
- La Direction artistique prévoyait « Qui voit quoi » à 6 écrans ; la mesure en donne 5.
- 375 × 667 ne change pas.

**La plus haute page :**
- 360 × 640 : 30 px de marge ;
- 375 × 667 : 26 px ;
- 320 × 568 : 28 px.

Le garde-fou de 24 px tient partout. Dans les Réglages en 360 × 640, l'ouverture reste à 15 px de marge : elle est hors du resserrement, mesurée mais pas exigée.

**L'écran du défi arrêté, refus faute de session :**

| Taille | Écran | Contenu / visible | Marge | « Fermer » |
|---|---|---|---|---|
| 320 × 568, iPhone | Rien n'a été effacé | 128 / 484 px | 356 px | 512–560 px, dans la fenêtre de 568 |
| 320 × 568, iPhone | C'est effacé, ou ça le sera | 185 / 484 px | 299 px | 512–560 px |
| 360 × 640, Chrome | Rien n'a été effacé | 132 / 576 px | 444 px | 584–632 px, dans la fenêtre de 640 |
| 360 × 640, Chrome | C'est effacé, ou ça le sera | 132 / 576 px | 444 px | 584–632 px |

## Vérifications

**Tests du navigateur**, fichier par fichier, chaque série sous 10 min :

| Fichier | Résultat | Durée |
|---|---|---|
| reglages | 55/55 | 39 s |
| avis-du-cercle | 15 passés, 1 sauté (les captures, sans `ELENCHOS_CAPTURES`) | 54 s |
| entree | 110/110 | 212 s |
| droits-pages | 22/22 | 52 s |
| droits-sans-cercle | 24/24 | 31 s |
| defi-arrete | 13/13 | 10 s |
| defi-arrete-lien | 51/51 | 93 s |
| rien-efface | 67/67 | 83 s |
| porte-web | 70/70 | 143 s |
| porte-web-serveur | 6/6 | 20 s |
| session-suivante | 14/14 | 17 s |
| reseau-place | 10/10 | 19 s |
| defi-qui-s-arrete | 24/24 | 22 s |

**Le reste :**
- `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : 0. Lu en entier : les textes sont OK, puis « Historique git non lu (git absent) » (voir les limites), puis « Contrôle : OK ».
- `npm run -s build` : 0, 217 tests.
- La base jetable du port 55069 est arrêtée et supprimée. Mes fichiers de travail du scratchpad sont effacés ; il reste les captures et ce rapport.

## Limites

- **L'historique git de la copie est abîmé, et ce n'est pas de mon fait.** Un objet manque (`328d6b3`, sous le commit `79837b8`). Deux conséquences :
  - Mon premier commit a affiché une erreur du nettoyage automatique de git. Elle est sans effet ; les commits suivants désactivent ce nettoyage.
  - Le contrôle n'a pas pu lire tout l'historique : il écrit « git absent », et il n'a cherché les secrets que dans les fichiers. J'ai passé ses quatre motifs sur mes cinq commits : rien trouvé. **À refaire dans une copie saine avant de pousser.**
- **Constat 2 :** la condition est plus étroite que celle du brief (voir 1). À confirmer par la revue.
- **Remarque b :** une course reste possible. Un `actualiser` lancé par un autre geste peut rouvrir le lien juste après la fin d'une relecture qui ne l'a pas rouvert. `jetonRelu` est alors déjà effacé, et « Un défi à la fois » peut paraître pour le défi du joueur. C'est rare ; ce n'est pas testé.
- **Défi arrêté :** la marque de l'envoi sans réponse est propre à cet écran. Un envoi sans réponse parti d'un autre chemin (`entree.js`, `compte.js`) ne la pose pas. Un effacement fait dans un autre onglet de Chrome ne se voit pas non plus : l'écran dirait alors « Rien n'a été effacé. ».
- **La feuille de la carte, en 320 × 568 :**
  - L'ouverture défile de 141 px. La phrase prévue pour le porteur (un écran qui défile « un peu, dans de rares cas ») est donc fausse pour cette feuille. **À signaler à Cohérence**, comme le demandait la Direction artistique.
  - La hauteur de 85 % (maquettes de D-014) change pour cette seule feuille, sous le seuil. **À dire à Cohérence.**
- **La rangée collée** était une proposition de la Direction artistique, « à faire valider par UX ». Ce qui défile glisse sous elle sans filet de séparation : les captures sont faites pour qu'UX en juge.
- **Les nombres d'écrans dans les documents.** Je n'ai touché aucun document. Le test cite « mots-jeu-entier.md, 10.5, « Le compte des écrans » », mais je n'ai pas trouvé cette expression dans ce fichier. Si un document écrit les nombres en 360 × 640, il doit suivre le tableau ci-dessus.
- **Aucun essai sur WebKit, VoiceOver ou un vrai téléphone.** Tout est mesuré dans Chromium. Comment VoiceOver fait défiler les lignes sous la rangée collée n'est pas vérifié, ni la hauteur qu'un vrai Chrome Android donne à `max-height`.

## Corrections après la revue

Revue : `docs/etape-6/rapports/integration3-partie4-revue-ecrans.md`, verdict « OK avec corrections ». Cinq commits de plus, un par point, avec le nettoyage automatique de git désactivé. Rien n'est poussé ni fusionné. `jeu/src/` n'est pas touché : je l'ai lu sans le modifier.

**Migration : non.**

**La nouvelle tête :** `e776ecd`.

| Commit | Point |
|---|---|
| `b191c58` | 1. La feuille « Signaler » a son propre avis (constat 1) |
| `3e1a04a` | 2. Une erreur du serveur pose aussi la marque d'incertitude (constat 2) |
| `4a2c7b1` | 3. Une marge de défilement sous la rangée collée (remarque a) |
| `c660781` | 4. Le refus du défi arrêté gardé sur son lien seulement (remarque b) |
| `e776ecd` | 5. Le témoin du test du constat 2 regarde sous les rangées (remarque f) |

En tout, 9 fichiers changés, 361 lignes ajoutées et 41 retirées.

### 1. Constat 1 : la panne de « Signaler » sous les rangées

**Ce qui change** (`public/ecrans/reglages.js`). J'applique la correction proposée.
- `chargerDroits` reçoit d'où part la demande, N6 ou la feuille.
- Pour N6, la panne va dans `memoire.avis`, seulement si N6 est encore à l'écran et ouvert par le même geste. Ce dernier point est un ajout : un compteur d'ouvertures règle le même défaut quand N6 est rouvert.
- Pour la feuille, la panne va dans `memoire.signaler.avis`, seulement si c'est la même ouverture (le même objet) et qu'elle attend encore les blancs.
- La feuille dessine son attente et sa panne avec son propre avis.

**Les tests** (`reglages.test.ts`).
- Les quatre temps du scénario, avec « rien sous les rangées » vérifié à chaque temps. Le texte est lu hors de la feuille.
- La variante rare : la demande de N6 est encore en route quand « Signaler » s'ouvre.
- N6 rouvert pendant que la demande d'avant est en route.

**Contre-épreuve.** Sur l'ancien `reglages.js`, les trois tests échouent. Le test du constat 2 échoue aussi (voir le point 5).

### 2. Constat 2 : la marque d'incertitude après une erreur du serveur

**Ce que dit le serveur, lu sans le modifier.**
- `src/base/effacement.ts` : le second passage ne bute pas sur un joueur déjà parti. Toutes ses requêtes ne touchent alors aucune ligne, et il réussit. Le scénario exact de la revue (« échoue sur un joueur déjà parti ») ne se produit donc pas : le serveur répond « C'est effacé. ».
- Mais un 500 peut quand même suivre un effacement fait. Exemple : la base est perdue au moment de valider, la validation est passée, et le second passage échoue sur la même panne. Toute erreur levée pendant le travail donne `erreur_serveur` (`src/serveur/serveur.ts`). Le trou de la revue est donc réel.
- `indisponible` n'est pas dans le contrat de cette route (`AvecSession | ErreurCommune`). Je l'ai compté par prudence, comme demandé.
- Les autres refus (trop de demandes, requête invalide, origine refusée, mise à jour requise) viennent avant le travail de la route. Ils ne posent pas la marque.

**La phrase incertaine reste vraie dans les quatre chemins**, dans le cas demandé : une erreur 500 qui n'a rien effacé, puis la session expirée entre-temps.
- **Les trois chemins provisoires** (défi arrêté, `entree.js`, `compte.js`) disent « C'est effacé, ou ça le sera. », puis « Si ce n'est pas déjà fait, tes réponses s'effacent d'elles-mêmes au bout de 7 jours ». C'est vrai : le ménage efface tout joueur provisoire 7 jours après sa création, quoi qu'il arrive à sa session (`src/base/menage.ts`). Et une session provisoire ne dure jamais plus de 7 jours.
- **Les Réglages** disent « On ne sait pas si c'est effacé. », puis « touche « J'ai déjà un compte » : … sinon, touche de nouveau « Tout effacer » ». C'est vrai dans tous les cas.

J'ai donc touché les quatre chemins.

**Ce qui change.**
- `effacementPeutEtreFait` (`compte.js`) réunit les deux codes.
- Chacun des quatre chemins pose la marque sur ces codes.
- Les commentaires des marques sont mis à jour.

**Les tests** (`rien-efface.test.ts`).
- Un test par chemin, sur l'iPhone : le premier envoi efface tout et répond 500 (« Ça n'a pas marché »). Retouché, le serveur refuse faute de session, et l'écran dit qu'on ne sait pas.
- Un témoin : un refus 429, rien d'effacé, puis la session échue. L'écran dit « Rien n'a été effacé. ».

**Contre-épreuves.**
- Chaque chemin privé de sa ligne fait échouer son seul test : 4 fois sur 4.
- Une aide trop large, qui accepte toute erreur, fait échouer le témoin.

### 3. Remarque a : une marge de défilement sous la rangée collée

**Ce qui change** (`public/style.css`) : `scroll-padding-top: 44px` sur la zone qui défile de la feuille.

**La hauteur est mesurée.** Sur l'ouverture, la rangée fait 44 px avec le texte de 16, 20, 24 et 32 px, en 320 × 568, 360 × 640 et 375 × 667. C'est la cible de « Fermer » : son texte ne la dépasse pas.

**Une limite.** Sur une partie, la rangée prend deux lignes en 320 px de large avec 32 px de texte (83,5 px). Mais une partie est coupée pour tenir, et ne défile pas.

**Le test** (`droits-pages.test.ts`). En 320 × 568, la feuille défilée au bout, on fait venir la première ligne de l'« En bref » au plus près. Elle s'arrête sous la rangée, à 127 px.

**Contre-épreuves.**
- Dans le test, sans la règle : la ligne s'arrête à 83 px, sous la rangée.
- Avec l'ancienne feuille de style : le test échoue, la marge n'est pas posée.

**Pourquoi ni le clavier ni le titre.**
- Au clavier, seuls « Fermer » et les titres du sommaire prennent la main. Les titres sont au bas de l'ouverture, et ne passent jamais sous la rangée, même avec le texte doublé.
- Le titre de la feuille qui reprend la main ne montre rien : Chromium le centre, et il ne passe pas sous la rangée même sans la marge.

### 4. Remarque b : l'issue `inconnu` restreinte au lien du défi arrêté

C'était simple et sûr, je l'ai fait.

**Ce qui change** (`defi-arrete.js`, `entree.js`).
- Le refus garde le lien que l'écran montrait au toucher (`lienDuRefus`).
- L'issue `inconnu` ne montre le refus que pour ce lien (`refusSurLeLien`).
- Un autre lien mort dit « Ce lien ne marche pas ».
- Le refus revient ensuite à l'accueil (`refusGarde`, inchangé).

**Le test** (`defi-arrete.test.ts`). L'état est relu : le refus reste sur son lien. Puis un autre lien mort est touché : « Ce lien ne marche pas » paraît.

**Contre-épreuve.** Sur l'ancien code, le test échoue : le refus s'affichait.

### 5. Remarques e et f

**Remarque f.** Le témoin « la feuille ouverte » du test du constat 2 vérifie maintenant qu'il n'y a rien sous les rangées, la feuille ouverte puis fermée, et son titre le dit. Sur l'ancien code, il échoue à ce témoin.

**Remarque e.** `avis-du-cercle` compte 16 tests : 15 passés et 1 sauté (les captures, sans `ELENCHOS_CAPTURES`). C'est corrigé plus haut dans ce rapport.

### Ce qui n'est pas fait

Les remarques c et d, et le filet ou le fondu proposés par UX : non faits, comme demandé.

### Vérifications

Base jetable sur le port 55071, `IGNORER_HORAIRES=oui`, fichier par fichier, chaque série sous 10 min :

| Fichier | Résultat | Durée |
|---|---|---|
| reglages | 58/58 | 50 s |
| defi-arrete | 14/14 | 14 s |
| rien-efface | 72/72 | 94 s |
| droits-pages | 23/23 | 57 s |
| defi-arrete-lien | 51/51 | 98 s |
| entree | 110/110 | 213 s |
| compte | 20/20 | 14 s |
| porte-web | 70/70 | 134 s |
| porte-web-serveur | 6/6 | 20 s |
| reseau-place | 10/10 | 19 s |
| droits-sans-cercle | 24/24 | 30 s |
| avis-du-cercle | 15 passés, 1 sauté | 59 s |

**Le reste :**
- `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : 0. Lu en entier : les textes sont OK, puis « Historique git non lu (git absent) », puis « Contrôle : OK ». C'est le même objet manquant que dans la première partie. J'ai passé les quatre motifs de secrets du contrôle sur mes cinq nouveaux commits : rien trouvé.
- `npm run -s build` : 0, 217 tests.
- La base est arrêtée et effacée. Mes fichiers de travail sont effacés ; il reste ce rapport et les captures.

### Limites

- **Tant que l'état lu dit encore « défi arrêté », le choix se fait par l'état, pas par le lien.** Je n'ai pas touché cette condition, qui existait avant moi : dans ce cas, tout lien mort touché montre l'écran du défi arrêté. La restriction du point 4 ne joue qu'une fois l'état relu.
- **`indisponible` ne peut pas revenir de cette route aujourd'hui.** Il est compté par prudence.
- **Le scénario de la revue pour le constat 2 n'est pas exact.** Le second passage réussit sur un joueur déjà parti. Le trou vient d'ailleurs : la validation faite puis perdue, avec une base toujours en panne au second passage. Je l'ai établi à la lecture, sans le reproduire sur une vraie base.
- **La marge de défilement** n'est vérifiée que dans Chromium, pour une ligne amenée par `scrollIntoView`. Le défilement de VoiceOver sur WebKit reste à voir à la main.
- **L'historique git de la copie** reste abîmé : le contrôle complet est à refaire dans une copie saine avant de pousser.

## Seconde correction

Relecture : `docs/etape-6/rapports/integration3-partie4-relecture-corrections-ecrans.md`, verdict « OK avec corrections ». J'ai fait trois commits, un par point, avec le nettoyage automatique de git désactivé. Rien n'est poussé ni fusionné.

**Migration : non.** `jeu/src/` n'est pas touché.

**La nouvelle tête :** `1d5aa42`.

| Commit | Point |
|---|---|
| `c267e4d` | 1. Un refus en attente ne croit plus l'état d'avant (constat A) |
| `bc458aa` | 2. Quand l'adresse arrive, la panne de « Signaler » s'efface (constat B) |
| `1d5aa42` | 3. Un cas Chrome pour le test du constat 2 (la remarque) |

En tout, 6 fichiers changés, 83 lignes ajoutées et 27 retirées.

### 1. Constat A : un autre lien mort, sans relecture de l'état

**Ce qui change.**
- Une seule fonction de `defi-arrete.js`, `defiArreteSurLeLien`, décide maintenant pour un lien mort (`entree.js`).
- C'est la forme proposée par la relecture. Quand un refus attend son « Fermer », seul le lien montré au refus garde l'écran du défi arrêté. Sinon, l'état décide, comme avant.
- `refusSurLeLien` n'est plus exporté : la fonction le remplace.

**Le test** (`defi-arrete.test.ts`).
- Le même cas tourne deux fois : avec relecture de l'état entre le refus et l'autre lien, puis sans.
- Dans la version sans relecture, le test vérifie aussi que l'état n'a pas été relu. C'est bien le cas du constat.

**Contre-épreuve.** Sur le code d'avant, la version sans relecture échoue : le refus reste à l'écran. La version avec relecture passe.

### 2. Constat B : la panne sous l'adresse, dans « Signaler »

**Ce qui change** (`reglages.js`, `chargerDroits`). Quand l'adresse arrive, si l'avis de la feuille est la panne, il revient à vide.
- Le message d'une copie (« Adresse copiée », ou son échec) reste.
- Rien à faire sur l'écran « Tes données » : il ne montre son avis que pendant l'attente.

**Le test** (`reglages.test.ts`). La feuille est ouverte, fermée, puis rouverte. La seconde demande échoue, puis la première répond. L'adresse paraît sans la panne dessous, et rien n'apparaît sous les rangées.

**Contre-épreuve.** Sur le code d'avant, le test échoue : la panne reste sous l'adresse. Le constat est donc reproduit, alors que la relecture l'avait seulement établi en lisant le code.

### 3. La remarque : un cas Chrome

**Ce qui change** (`rien-efface.test.ts`). Les Réglages sont joués aussi dans Chrome.
- Le premier envoi efface tout et répond 500. Le second est refusé faute de session, et l'écran dit qu'on ne sait pas.
- Le test vérifie aussi ce que Chrome ajoute : la marque du garde-fou et l'abonnement du navigateur partent avec le jeton.

**Contre-épreuve.** Sans la ligne qui pose la marque dans `reglages.js`, le cas Chrome échoue.

### Vérifications

Base jetable sur le port 55074, `IGNORER_HORAIRES=oui`, fichier par fichier :

| Fichier | Résultat | Durée |
|---|---|---|
| defi-arrete | 15/15 | 12 s |
| reglages | 59/59 | 46 s |
| rien-efface | 73/73 | 88 s |
| compte | 20/20 | 12 s |
| defi-arrete-lien | 51/51 | 92 s |
| entree | 110/110 | 202 s |

**Le reste :**
- `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : 0, lu en entier : les textes sont OK, puis « Historique git non lu (git absent) », puis « Contrôle : OK ». Comme le contrôle ne lit pas l'historique, j'ai passé ses quatre motifs de secrets sur les trois nouveaux commits : rien trouvé.
- `npm run -s build` : 0, 217 tests.
- La base est arrêtée et effacée. Mes fichiers de travail sont effacés.

### Limites

- **Chrome n'est joué que pour les Réglages**, pas pour les trois chemins provisoires. Le code est le même, comme le dit la relecture.
- **L'historique git de la copie reste abîmé.** Le contrôle complet de l'historique est à refaire dans une copie saine avant de pousser.
