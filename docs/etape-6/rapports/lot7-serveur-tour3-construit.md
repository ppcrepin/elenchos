*Recopié par l'orchestrateur, d'après le rapport du lot 7 (serveur) du 24 décembre 2026. Travaux en cours, non relus.*

# Lot 7 serveur, troisième tour : départs dans l'export, carte refusée

## En bref

- Onze commits sur la branche du lot, après `085648b`. Un commit par sujet. Rien n'est poussé, fusionné ni réécrit.
- Le socle passe en entier, dans les deux modes : 826 tests sur 826 au dernier passage, sur le dernier commit (`18e0c5f`). Au début du tour : 771.
- Les tests du navigateur n'ont pas tourné : `public/` n'est pas touché.
- Une migration : oui, mais seulement dans le fichier des départs (`0015-departs.sql`, ma copie). Aucun nouveau fichier de migration. Trois parties y changent : 1 (le journal), et 5, nouvelle (la carte refusée).
- Aucun fichier partagé touché : ni `routes/index.ts`, ni `routes.ts`, ni `CONTRAT.md`, ni `DECISIONS-TECHNIQUES.md`, ni `harnais.ts`. Pour les deux documents, je propose des textes plus bas.
- Un risque, à décider par le coordinateur, plus bas sous « Constat 8 ». Un ancien serveur qui redémarre, en mode « roles », coupe le message de 18h pour tout le monde. Mesuré cette nuit sur une base inventée.

## Les commits

| Commit | Sujet |
|---|---|
| `19245cb` | La marque se lit « tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand) » (J1, constat 2) |
| `8af413a` | Les départs du joueur dans « Emporter mes données » (J2) |
| `5eb2ff6` | Pas de message de 18h après une nouvelle carte refusée (J3) |
| `79e5325` | Deux restes de la revue : le commentaire de Deviner, `premierCercle` mort (notes 1 et 2) |
| `ab7cff8` | Le ménage lit une seule fois les cercles des joueurs échus (constat 6) |
| `50ed017` | `defi_arrete` seulement aux écrans qui le connaissent (constat 3) |
| `b0d10db` | Un envoi retenu ne part pas vers qui a quitté son dernier cercle (constat 4) |
| `a3a4dab` | L'entrée glissée pendant « Tout effacer », essayée (constat 5) |
| `da01060` | Un interrupteur pour l'effacement des cercles restés vides, éteint (constat 7) |
| `d99179b` | Un cercle vide qui ne s'efface pas ne fait plus échouer le ménage (note 5) |
| `18e0c5f` | Le rejeu d'un départ ne retire que la place notée (constat 1) |

## A. Les suites de Juridique

### J1. Les mots de la marque

`VUS.cercle_quitte` dit maintenant : `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)`. Le test de l'export vérifie ces mots.

### J2. Les départs dans « Emporter mes données »

- Le fichier a une clé de plus, `departs_gardes_35_jours`, juste après `cercles`.
- Chaque ligne est : `{ "jour": "2026-10-20", "cercle": "un cercle que tu as quitté, noté sous un identifiant, sans son nom", "place": "ta place dans ce cercle, notée sous un identifiant" }`. La clé `place` est arrivée avec le constat 1. Ni l'identifiant du cercle, ni celui de la place ne sont donnés : seulement ces deux phrases, mots de Juridique.
- La phrase de `lire_ce_fichier` est celle confirmée : « Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour (« departs_gardes_35_jours »). Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait. »
- Droits. Le jeu peut maintenant lire la table des départs, mais seulement les lignes du joueur de la session (une règle de lecture dans la migration). Il ne peut toujours ni les changer ni les effacer. Les autres modules n'en voient rien.
- Trois tests, dans les deux modes : le fichier montre les lignes du joueur ; il ne montre jamais celles d'un autre ; après « Tout effacer », il n'en reste aucune.

### J3. La carte refusée : plus de message de 18h

**Ce qui est construit.**
- Quand l'écran montre une nouvelle carte d'accord à un compte, il envoie `POST /api/vu { objet: 'carte', cercle: null }`.
- Le serveur pose la marque seulement si deux conditions tiennent : le joueur a déjà donné un accord, et cet accord n'est plus à jour. Jamais sans accord d'avant.
- Tant que la marque est là et que l'accord n'est pas à jour, le message de 18h ne part pas vers ce joueur. Rien ne part par Apple, rien par le web. Ses abonnements restent.
- La marque part dans la transaction de l'accord, par un déclencheur de la base. Le message revient dès le soir même.
- La marque ne garde ni jour ni cercle (une contrainte de la base le garantit).
- Le fichier d'« Emporter mes données » la nomme : `une nouvelle carte d'accord, montrée sans être acceptée`.

**Le nouvel entrant (demande d'UX).** Un nouvel entrant qui refuse la carte n'a ni session ni joueur : c'est l'accord qui les crée. Le test le fait.
- Il lit la carte sans session.
- Il appelle `POST /api/vu` : la réponse est `non_connecte`.
- Tout le contenu de la base est le même avant et après.
- Contre-épreuve : si la route répond `introuvable` au lieu de `non_connecte`, le test échoue. Limite : cette contre-épreuve prouve le code de refus, pas que « rien n'est écrit ». Une écriture sans session est impossible par construction : la base n'a aucun joueur à qui la rattacher.

**Pourquoi un `POST` et pas un `GET`.** Toute lecture du serveur est en lecture seule, par construction ; un test le vérifie pour chaque `GET`. Les marques de « déjà vu » passent déjà toutes par `POST /api/vu`. Conséquence : l'écran doit faire cet appel. Ce sera aux écrans du lot 7, donc à une nouvelle fabrication de l'application. D'ici là, rien ne change pour les joueurs : le message part comme aujourd'hui.

**Le joueur provisoire et l'abonnement.**
- Oui, un joueur provisoire peut avoir une ligne d'abonnement : la route l'accepte de toute session (`jeu/src/serveur/routes/message.ts`, l. 30 : `if (!avecSession(ctx)) return { erreur: 'non_connecte' };`).
- Mais il ne reçoit jamais le message. Il n'est jamais membre d'un cercle (la base le refuse, migration 0002, `membre_avant_entree`). Or le message ne part qu'aux joueurs qui ont un cercle.
- Quand il devient un compte, ses sessions sont effacées (`jeu/src/serveur/connexion.ts`, l. 276 : `DELETE FROM session WHERE joueur_id = $1`). Ses abonnements partent avec elles (`ON DELETE CASCADE` vers `session`, migration 0001 l. 416 et migration 0012 l. 39).
- La marque n'est donc posée que pour un compte. Pour un joueur provisoire, la route répond `introuvable` et n'écrit rien.

**La course avec un accord donné ailleurs.** Un accord donné sur un autre appareil, au même instant, ne laisse pas de marque derrière lui. Le geste et le déclencheur prennent la même clé de verrou, propre au joueur. Le geste attend l'accord, relit, voit l'accord à jour, et n'écrit rien. Cette clé est une feuille : ni l'un ni l'autre ne prend d'autre verrou après elle.

**Texte proposé pour `jeu/CONTRAT.md`, 2.3, option B.** À la place de « Refuser la carte n'envoie rien : rien n'est enregistré nulle part, et le lien n'est pas consommé. » :

> Refuser la carte à l'entrée n'envoie rien : rien n'est enregistré nulle part, et le lien n'est pas consommé. Un compte qui a déjà donné un accord, et à qui l'écran montre une nouvelle version, est noté par `POST /api/vu { objet: 'carte', cercle: null }`, envoyé quand la carte est montrée. Tant qu'il n'a pas accepté cette version, le message de 18h ne lui part plus, ni par Apple ni par le web ; ses abonnements restent. La marque ne garde ni jour ni cercle, et part dans la transaction de l'accord. Sans accord antérieur, ou pour un joueur provisoire, la route répond `introuvable` et n'écrit rien ; sans session, `non_connecte`.

`DECISIONS-TECHNIQUES.md`, partie 3, ne contient pas la phrase « rien n'est enregistré » : rien à y réécrire. CONTRAT n'a pas de liste centrale des objets de `POST /api/vu` : chaque objet est décrit là où il sert, et la phrase ci-dessus suffit.

**Laissé de côté, et noté.** Juridique signale qu'une retouche du texte de la carte, du nom du responsable ou de la typographie crée une nouvelle version, et demande un nouvel accord à tous. Avec cette règle, elle couperait aussi le message de 18h à tous ceux qui la voient sans l'accepter. Aucune garde n'est construite contre ce cas : c'est une règle d'exploitation à poser.

## Corrections de la revue du second tour

### Constat 1 : le rejeu d'un départ (fait en dernier, comme demandé)

**Le défaut.** Le journal des départs gardait le joueur, le cercle et le jour. Après une restauration, le rejeu retirait le joueur du cercle s'il y était, quelle que soit sa place. Un joueur parti puis revenu par un lien, dont la copie contenait la nouvelle place, en était retiré à tort.

**La correction, selon la voie choisie par le coordinateur.**
- Le journal garde aussi la place quittée : l'identifiant de la ligne de `membre`, tiré au hasard à chaque entrée. C'est la clé de la table. Le jour reste, pour effacer la ligne au bout de 35 jours. Aucune heure n'est gardée ni comparée.
- Le rejeu ne refait un départ que si la place du joueur dans ce cercle est celle notée. La copie restaurée doit donc la contenir.
- Une place notée qui appartiendrait à un autre joueur ne retire rien : le rejeu cherche la place du joueur noté, dans le cercle noté.

**Les tests, par les vraies routes.** « Quitter » ; puis le retour par un lien : l'invitante crée le lien, le joueur l'ouvre, répond aux trois textes du défi, puis rejoint. Une vraie sauvegarde (`pg_dump`), une vraie restauration (`pg_restore`). Le scénario :
- lundi, Max quitte le cercle ; mardi, il y revient par un lien ;
- mardi, Noa le quitte et y revient le même jour ;
- mardi, Ivo y entre par un lien ;
- la copie est prise ; puis Ivo quitte le cercle ;
- on restaure, puis on rejoue les départs le jeudi.

Résultats, dans les deux modes :
- parti puis revenu un autre jour : la nouvelle place de Max reste ;
- parti et revenu le même jour : la nouvelle place de Noa reste ;
- entré, parti, la copie prise entre les deux : la place d'Ivo est retirée ;
- un seul départ est refait ; une seconde fois, le rejeu ne fait rien.

Trois contre-épreuves :
- l'ancien rejeu, par joueur et cercle : Max et Noa perdent leur place ;
- la règle écartée par Juridique, « le même jour, on ne rejoue pas » : Max perd sa place, et Ivo garde la sienne ;
- une comparaison des jours au lieu de la place (« pas de rejeu si la place est arrivée après le jour du départ ») : Max est protégé, mais Noa perd sa place. C'est le test du même jour qui l'attrape.

**L'effacement d'un cercle resté vide, au rejeu.** Oui, le rejeu le refait. Mais ce n'est pas le même problème. Il ne se fonde sur rien de noté : il regarde l'état de la base restaurée, comme le ménage. Exemple : la copie contient Ivo seul dans un cercle, Léa y est entrée après la copie, puis Ivo est parti. Après restauration, Léa n'y est plus : sa place était après la copie. Le rejeu retire Ivo, le cercle est vide, et il est effacé. C'est la règle même du cercle vide, qui suit l'interrupteur du constat 7 ; le ménage suivant ferait la même chose. La perte de la place de Léa est celle de toute restauration, pas celle du journal.

**Export.** Chaque ligne a sa clé `place`, avec les mots de Juridique (partie J2).

**Le reste.** Fait dans le même commit : la migration (ma copie), la carte des données (`carte.ts`), `LISEZMOI.md` (la colonne, le rejeu), les tests du journal et de la restauration, et le test du ménage qui écrit des lignes de départ.

**À reporter.** Juridique note que D-115, point 14, est « précisé ». La ligne du journal dans `docs/etape-6/donnees.md` doit dire : la place quittée, le joueur, le cercle et le jour.

### Constat 2 : les mots de la marque

C'est J1, plus haut.

### Constat 3 : `defi_arrete` et les applications installées

- Le serveur lit le numéro de fabrication dans l'en-tête `Elenchos-Fabrication`, s'il est bien formé (de 1 à 9 chiffres).
- `defi_arrete` va toujours à la porte web, qui est toujours à jour.
- Il va à l'application seulement à partir du numéro `PREMIERE_FABRICATION_DEFI_ARRETE` (`jeu/src/serveur/routes/entree.ts`). Aux autres, `dehors`, comme avant cet état.
- Ce numéro vaut `null` tant qu'aucune fabrication ne porte les écrans du lot 7. Toute application reçoit donc `dehors` pour l'instant. Il faudra écrire le numéro quand cette fabrication partira sur TestFlight.
- Tests : la porte web reçoit `defi_arrete` ; l'application reçoit `dehors` sans numéro, avec 1 et avec 999999999 ; la comparaison est essayée seule. Trois contre-épreuves.

Attention, deux séries de numéros. Le workflow automatique numérote avec `github.run_number`. Le workflow manuel ajoute 1000. Une fabrication manuelle ancienne, numérotée au-dessus de 1000, serait prise pour une fabrication récente si le seuil choisi est plus petit. Il faut choisir le seuil en regardant les deux séries.

Texte proposé pour CONTRAT (l'état n'y est pas encore décrit) : « `{ etape: 'defi_arrete' }` : l'invitant a quitté le cercle ou tout effacé pendant le défi. Servi à la porte web, et à l'application à partir de la fabrication `PREMIERE_FABRICATION_DEFI_ARRETE` (`src/serveur/routes/entree.ts`) ; aux fabrications plus anciennes, `dehors`. »

### Constat 4 : l'envoi retenu par une coupure

Un test de plus dans `coupure.test.ts` :
- un envoi est retenu par une coupure ;
- Bruno quitte son dernier cercle ;
- à la réouverture, rien ne part vers lui, ni par Apple ni par le web.

Deux contre-épreuves : sans la vérification d'un cercle à la réouverture, d'abord par Apple seule, puis par le web seul. Le test échoue chaque fois sur la voie retirée. Aucun code changé : la vérification existait, elle n'était pas essayée. Le commentaire de `retenusConfirmes` est corrigé dans le commit de J3.

### Constat 5 : l'entrée glissée pendant « Tout effacer »

Un test de plus :
- Ida, seule dans son cercle, demande « Tout effacer » ;
- une transaction tient son verrou de joueur ;
- pendant que l'effacement attend, cette transaction la fait entrer dans le cercle d'Ulf, et se valide ;
- le premier essai s'arrête sur la relecture des cercles ; le second aboutit ;
- il ne reste rien d'Ida, sa nouvelle place comprise ; Ulf reste.

Contre-épreuve : la mutation M3 de la revue (sans la relecture des cercles sous le verrou du joueur). Le test échoue.

### Constat 6 : une seule lecture des cercles au ménage

`effacerJoueurs` reçoit la liste des cercles que la passe a déjà lus et verrouillés. Il ne les relit ni ne les reprend.

Le cas fautif ne peut pas se produire aujourd'hui : un joueur provisoire n'a aucune place. Le test compte donc les lectures : une seule. Contre-épreuve : sans le passage de la liste, deux lectures, le test échoue.

### Constat 7 : l'interrupteur des cercles vides

- `EFFACER_LES_CERCLES_VIDES`, une constante du code, vaut `false` (`jeu/src/base/effacement.ts`). Ce n'est pas un réglage de l'hébergeur : l'allumer est un changement relu et livré.
- Éteint, il coupe seulement deux chemins : le second temps de « Quitter » (`effacerCercleQuitte`) et la passe du ménage. Le rejeu d'une restauration suit, puisqu'il passe par `effacerCercleQuitte`.
- Il ne coupe pas « Tout effacer », ni l'effacement d'un joueur provisoire échu (`effacerJoueurs`). Ces deux chemins existaient avant le lot 7.
- Éteint, un cercle quitté par son dernier membre reste, vide, avec son histoire. Aucun lien n'y mène plus : les liens partent avec la place de qui les a envoyés.
- Tests dans les deux positions :
  - Vera quitte le cercle dont elle est la seule : le départ se fait, le cercle reste, le ménage le laisse ;
  - « Tout effacer » efface toujours le cercle qu'il laisse vide ;
  - rallumé, le ménage suivant efface le cercle resté.
- Trois contre-épreuves : l'interrupteur ignoré par « Quitter » ; ignoré par le ménage ; appliqué à tort à « Tout effacer ».
- Les tests d'avant l'allument en tête de fichier (`quitter.test.ts`, `menage.test.ts`). Chaque fichier tourne dans son propre processus.

**`REGLAGES.quitter.dernier`.** Sur la branche `lot-7-ecrans`, la ligne dit : « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres. » Elle n'est montrée que si `QUITTER_POINT_A` est allumé (son commentaire, l. 71-72). Les deux interrupteurs doivent donc changer ensemble, dans la même livraison. Sinon, l'écran promettrait un effacement que le serveur ne fait pas, ou l'inverse.

### Constat 8 : un ancien serveur qui redémarre (pour le coordinateur)

Je n'y ai rien changé ; voici ce que j'ai mesuré cette nuit, sur une base inventée.

- **Le serveur du second tour (`085648b`)** refuse de démarrer sur la base de ce tour : « migration déjà jouée, modifiée depuis ». Le fichier des départs a changé dans ce tour, et le serveur compare l'empreinte de chaque migration. C'est sans danger : aucune vraie base n'a reçu ce fichier.
- **Le code d'avant le lot 7 (`92012aa`)** démarre. En mode « roles », il retire tous les droits qu'il ne connaît pas :
  - ceux du jeu sur la table des départs : « Quitter » échoue en entier (le test de la migration le montrait déjà) ;
  - le droit d'exécuter `cloison_a_un_cercle` (second tour) et `cloison_carte_refusee` (ce tour) : le module de l'envoi est refusé sur les deux (code 42501). Le planificateur du nouveau serveur ne peut alors plus lire la liste du soir : **aucun message de 18h ne part, pour personne**, jusqu'au redémarrage du nouveau serveur.
  - En mode « repli », rien de cela : il n'y a qu'un rôle.
- Ce défaut est « fermé » : il n'envoie à personne, plutôt qu'à des gens qui ne devraient rien recevoir. Le rendre « ouvert » enverrait le message à qui a quitté tous ses cercles ou refusé la carte. Je ne le propose pas.
- Deux autres effets de l'ancien code. Son « Tout effacer » laisse les lignes du joueur dans le journal des départs (il ne connaît pas la table). Elles ne servent plus : le rejeu écarte les joueurs effacés, et le ménage les efface au bout de 35 jours. Son ménage, lui, n'efface ni les départs ni les cercles vides.
- Proposition pour `DECISIONS-TECHNIQUES.md`, 6.4 (« L'ancien code ne doit jamais démarrer après le nouveau ») : ajouter à la liste des migrations concernées le fichier de « Quitter » et celui des départs. Dire que la règle vaut aussi pour les fonctions, pas seulement pour les tables. Dire ce qui casse : le message de 18h de tout le monde.

### Note 1 : le commentaire de Deviner

Il disait que « Tout effacer » ne prend pas le verrou des cercles dans son premier temps. Il le prend depuis le second tour : corrigé.

### Note 2 : `premierCercle` mort dans `moi.ts`

Retiré. Il vient de `quitter.ts` depuis le lot 7.

### Note 5 : un cercle vide qui ne s'efface pas

- L'effacement des cercles vides, en fin de passe, se fait sous un point de reprise.
- S'il échoue, la passe garde tout le reste : les joueurs provisoires échus, les échéances. Le cercle reste, et le ménage suivant réessaie.
- Le journal le dit, après la passe validée seulement : une ligne fermée, `cercles vides non effaces`, avec le type de l'erreur. Jamais un identifiant.
- Test : une panne inventée (la base refuse d'effacer un cercle). Le joueur provisoire échu part, le cercle reste, la ligne est au journal. La panne finie, le ménage suivant efface le cercle. Contre-épreuve : sans le point de reprise, toute la passe échoue.

## Vérifications

Avant chaque commit : les deux vérifications de types, `controle` (code 0), `build` (201 sur 201), puis le socle entier sur une copie figée de l'index, dans les deux modes, sur une base PostgreSQL 16 jetable.

| Passage | Commits couverts | Socle |
|---|---|---|
| U | `19245cb` | 771 / 771 |
| W | `8af413a` | 777 / 777 (le passage V avait 2 échecs : l'ancien test des droits sur le journal, mis à la nouvelle règle) |
| Y | `5eb2ff6` | 797 / 797 (le passage X avait 1 échec : le test des droits ne lisait pas `timestamp with time zone` ; corrigé) |
| Z | `79e5325`, `ab7cff8`, `50ed017` | 802 / 802 |
| AA | `b0d10db`, `a3a4dab` | 806 / 806 |
| AB | `da01060` | 814 / 814 |
| AC | `d99179b` | 816 / 816 |
| AD | `18e0c5f` | 826 / 826 |

Pour Z et AA, un seul passage couvre plusieurs commits. Ils touchent des fichiers distincts. J'ai figé l'index avec tous les sujets, lancé le socle, puis commité sujet par sujet. Les commits intermédiaires n'ont donc pas été essayés seuls.

## Contre-épreuves

Chacune modifie le code, lance les tests visés, puis rend le fichier à l'identique.

| Sujet | Mutation | Résultat |
|---|---|---|
| J1 | anciens mots de la marque | le test échoue |
| J2 | (a) sans la clé dans le fichier ; (b) règle de lecture ouverte à tous ; (c) « Tout effacer » sans les départs | échecs attendus, chacun sur son test |
| J3 c1 | la marque ignorée (le seul accord périmé suffit) | 4 tests échouent |
| J3 c2 | sans le filtre de la carte au soir | 3 tests échouent |
| J3 c3 | le déclencheur n'efface pas la marque | 2 tests échouent |
| J3 c4 | l'accord à jour ignoré | 1 test échoue |
| J3 c5 | le filtre appliqué après le choix d'un abonnement par téléphone | le test du téléphone partagé échoue |
| J3 c6a, c6b | sans la condition d'accord antérieur ; sans la condition « compte » | le test « jamais sans accord… » échoue |
| J3 c7 | `introuvable` au lieu de `non_connecte` sans session | le test du nouvel entrant échoue (limite dite en J3) |
| J3 c8 | sans le verrou du geste | le test de la course échoue |
| J3 c9 | sans les mots de l'export | 1 test échoue |
| J3 c10, c11 | sans la vérification de la carte à la réouverture, les deux voies, puis le web seul | le test de l'envoi retenu échoue |
| Constat 6 | sans le passage de la liste | le test des lectures échoue |
| Constat 3 | (a) sans la condition ; (b) la porte web ignorée ; (c) `>` au lieu de `>=` | (a) le test de l'application ; (b) 7 tests ; (c) le test de la comparaison |
| Constat 4 | sans la vérification d'un cercle, Apple seule, puis le web seul | le test échoue sur la voie retirée |
| Constat 5 | sans la relecture des cercles (M3) | le test échoue |
| Constat 7 | interrupteur ignoré par « Quitter » ; ignoré par le ménage ; appliqué à « Tout effacer » | échecs attendus, chacun sur son test |
| Note 5 | sans le point de reprise | la passe échoue en entier |
| Constat 1 | ancien rejeu ; « le même jour, on ne rejoue pas » ; comparaison des jours | voir le constat 1 |

## Fichiers d'autres lots touchés

Aucun fichier partagé. Fichiers d'autres lots, au plus petit :
- `src/contrat.ts` (l'objet `carte` des « déjà vu ») ; `routes/vu.ts` (son en-tête) ; `routes/reglages.ts` (le geste de la carte) ;
- `planificateur.ts` (le filtre de la carte, dans les quatre requêtes) ;
- `emporter.ts`, `carte.ts`, `roles.ts`, `LISEZMOI.md` (les départs, la marque) ;
- `routeur.ts`, `serveur.ts`, `routes/entree.ts` (le numéro de fabrication) ;
- `journal.ts` (un détail fermé) ; `menage.ts`, `effacement.ts` (constats 6 et 7, note 5) ;
- `routes/moi.ts`, `routes/deviner.ts` (notes 1 et 2) ;
- tests : `droits.test.ts` (la lecture de `timestamp with time zone`), `coupure.test.ts`, `defi-arrete.test.ts`, `reglages.test.ts` (la clé de l'export), `menage.test.ts` ; un fichier neuf, `carte-refusee.test.ts`.

## Décisions touchées

- **D-029, précisé** (Juridique). Un joueur en pause reçoit toujours le message. Un joueur qui a vu une nouvelle carte sans l'accepter n'en reçoit plus, en pause ou non.
- **`CONTRAT.md` 2.3** : texte proposé plus haut. **`DECISIONS-TECHNIQUES.md`** : la partie 3 n'est pas à réécrire ; le 6.4 est à compléter (constat 8).
- **D-115, point 13** : tenu (les mots de la marque).
- **D-115, point 14, précisé** : le journal garde aussi la place quittée. La ligne de `docs/etape-6/donnees.md` est à ajouter ou à reprendre (place, joueur, cercle, jour ; 35 jours).
- **D-115, « En attente du porteur », point A, et D-102, point 3** : l'effacement du cercle vide est construit, mais éteint côté serveur. Il s'allume avec `QUITTER_POINT_A` des écrans.
- **D-052, la carte des données** : deux lignes de plus, la marque de la carte et le journal des départs.
- **À inscrire au journal des décisions, du second tour** : le message de 18h ne part qu'aux joueurs qui ont au moins un cercle. La règle est nouvelle, et touche aussi un compte qui n'a jamais nommé de cercle.

## Limites

- Le journal des départs ne vit que dans la base en service. Une perte de la base avec ses copies le perd aussi : même limite que le journal des effacements.
- Le seuil de `defi_arrete` vaut `null` jusqu'à la fabrication des écrans du lot 7 ; attention aux deux séries de numéros (constat 3).
- La marque de la carte dépend d'un appel de l'écran. Tant que les écrans du lot 7 ne sont pas livrés, aucune marque n'est posée, et le message part comme aujourd'hui.
- Juridique demande aussi une ligne dans « Ce qui est gardé », pour la marque de la carte. C'est un texte de `public/textes/`, hors de mon tour.
- Constat 8 : un ancien serveur qui redémarre, en mode « roles », coupe le message de 18h de tout le monde.

## Nettoyage

La base de test est arrêtée et son dossier effacé. Les copies de travail sont effacées, ainsi que les deux anciennes racines du code.
