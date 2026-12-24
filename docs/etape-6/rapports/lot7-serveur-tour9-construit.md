# Lot 7 serveur, neuvième tour : rejeu des choix, score du défi dans le fichier, deux miroirs

*Recopié par l'orchestrateur, d'après le rapport du lot 7 du 24 décembre 2026. Travaux en cours, non relus.*

Copie du lot 7, à partir de `93497de`. Sept commits, un par sujet, tous « décidé par délégation ». Rien n'est poussé, rien n'est fusionné.

## Les commits

| Commit | Sujet |
|---|---|
| `e42cae1` | Restauration : le rejeu des choix, d'abord les appareils (sessions et abonnements absents de la liste effacés) |
| `8f3c952` | Restauration : les trois refus (mesures, message coupé, carte refusée) et la marque de la carte |
| `4edd972` | LISEZMOI : constats 3, 4 et 5, remarques, et la ligne du registre de Juridique mot pour mot |
| `270d267` | Trois gardes qui mordent (constat 6) |
| `4d39639` | « Emporter mes données » : le score du défi, tant qu'il est en base (migration) |
| `ab85329` | Carte des données : les durées du miroir et du défi en cours, mots de Juridique |
| `a51b9ac` | Écran du miroir : deux miroirs, le second n'est plus effacé sans être joué |

Fichiers changés : `jeu/src/serveur/restauration.ts`, `jeu/src/serveur/emporter.ts`, `jeu/src/base/LISEZMOI.md`, `jeu/src/base/carte.ts`, `jeu/src/base/roles.ts`, `jeu/src/base/migrations/0016-score-du-defi.sql` (nouveau), `jeu/public/ecrans/cercles.js` (+7 −4 lignes), et les tests.

Fichiers partagés : aucun touché (ni `routes/index.ts`, ni `routes.ts`, ni `CONTRAT.md`, ni `DECISIONS-TECHNIQUES.md`, ni `harnais.ts`). Le constat 7, la ligne 413 du registre : pas touché. La migration des départs : pas touchée.

## Ce qui est construit

### 1. Rejouer les choix des joueurs (les huit conditions de Juridique)

- **Pas 1.** La liste des choix est lue sous le ménage. Elle ne contient que des numéros : sessions, abonnements de l'application et du web, et les joueurs de chacun des trois refus. Aucun jeton, aucune adresse d'envoi. Elle passe par le même garde de date que les journaux.
- **Pas 3.** `rejouerLesChoix` refuse de tourner si les effacements et les départs ne sont pas rejoués en entier. Ensuite :
  - il efface les sessions et les abonnements qui ne sont pas sur la liste ;
  - il remet, sous le module du jeu et au nom du joueur, les refus levés depuis la copie ;
  - il remet la marque « carte refusée » seulement à un compte qui a un accord en base, et dont l'accord n'est pas à jour.
- **Repli sans la liste** : `toutDeconnecter`, et chacun se reconnecte une fois.
- **Pas 4.** La vérification compte trois choses, et chacune doit valoir 0 :
  - `sessionsHorsChoix` ;
  - `abonnementsHorsChoix` ;
  - `refusPasRetablis`.
- **Demandes de Back-end, testées** :
  - un numéro de session n'ouvre rien ;
  - le message de 18h part vers l'adresse, jamais vers un numéro ;
  - la liste ne contient aucun secret.

### 2. LISEZMOI

- La vérification des listes à la fin du pas 2, et le cas où il est trop tard.
- La vérification du code et du dossier, déplacée dans « La version du code ».
- Le pas 5 « Avant de rouvrir, prévenir le porteur de ce qui reste perdu », puis « effacer le fichier des listes gardées » une fois les nombres notés.
- La ligne du registre de Juridique, mot pour mot.
- Trois remarques :
  - ne pas rouvrir par le lien de coupure ;
  - l'interrupteur et « Clan » ;
  - s'arrêter si les migrations échouent ou n'écrivent aucune ligne.

### 3. Constat 6

Trois tests, chacun avec une contre-épreuve qui ne fait tomber que lui :
- un journal des effacements coupé ;
- un joueur effacé dont une ligne reste ;
- le rejeu des départs qui refuse avant d'écrire.

### 4. Le score dans « Emporter mes données » (les cinq conditions de Juridique)

- **Une lecture à part, en lecture seule, réservée au fichier** : `cloison_mes_scores_de_defi()`. Elle rend seulement le score et l'heure de liaison, sur les lignes où le joueur est l'invité et où le score est en base. Elle marche aussi passé 7 jours. Seuls `emporter.ts` et `roles.ts` l'appellent, et un test le vérifie.
- **La règle de lecture du lien n'est pas élargie.**
- **Chaque score apparaît une fois** : une clé du haut, `score_de_ton_defi`, lue comme une liste `[{ trouvees, premiere_reponse_au_defi_le }]`. `cercles[]` n'a plus de score.
- **Les phrases de Juridique, mot pour mot, dans cet ordre** : la phrase du défi en cours (3 b), puis celle du score (question 2), puis celle du miroir. La contre-épreuve « phrase retouchée » est recalibrée sur la nouvelle phrase.
- **Trois tests** :
  - à 7 jours, plus ou moins une milliseconde ;
  - les colonnes et les autres joueurs, et le refus aux autres modules ;
  - après le ménage.

**Migration : oui.** Fichier `jeu/src/base/migrations/0016-score-du-defi.sql`, au premier numéro libre.
- La fonction est `STABLE SECURITY DEFINER`, avec le chemin de recherche figé. Elle passe sous le module `cloison` et rend le module d'avant à la sortie.
- `REVOKE ALL … FROM PUBLIC`.
- `EXECUTE` pour le seul rôle du module `jeu`, par `roles.ts`. `tests/socle/droits.test.ts` compare les droits réels à cette liste, exactement.
- Aucun droit sur une table ne change. Aucune règle de lecture ne change.

### 5. Carte des données

`carte.ts`, ligne 125 (le miroir) et ligne 132 (le défi en cours) : les phrases exactes de Juridique. La mention « (migration 0006) » était déjà dans la ligne, et elle reste. Un test les compare.

### 6. Deux miroirs (constat 1)

- `jeu/public/ecrans/cercles.js`, au plus petit (+7 −4) :
  - « Retour au cercle » envoie `POST /api/vu { objet: 'annonces', cercle: <le cercle du miroir fini> }` ;
  - puis l'écran se relit, et l'annonce ou le miroir suivant se montre.
- L'écran des annonces sans miroir montre toutes les annonces. Il envoie toujours `cercle: null`, et son bouton reste inactif tant qu'un miroir doit se charger.
- Le serveur ne change pas. Il note déjà les annonces cercle par cercle (test du socle existant), et la borne des 7 jours reste, cercle par cercle.
- `tests/navigateur/cercles.test.ts` :
  - le répondeur fait comme le serveur pour un seul cercle ;
  - deux tests : deux miroirs, puis un miroir et une annonce sans miroir dans un autre cercle ;
  - le test du miroir de bout en bout attend maintenant le cercle.

## Les vérifications, avec leurs nombres

- **Chacun des 7 commits, sur une copie extraite** : les deux vérifications de types à 0, le contrôle à OK, la construction à 202 sur 202.
- **Le socle complet, sur l'état final** : 935 sur 935, dans les deux modes, en 4 min 17.
- **Le navigateur, la suite complète avec la base** : 304 sur 305.
  - L'échec est une attente de 10 s dépassée dans `tests/navigateur/entree.test.ts` (« le joueur inscrit … »). Ce tour ne touche pas ce fichier.
  - Ce test passe dans la suite complète d'avant (lancée sans la base). Lancé trois fois seul, il passe à chaque fois (25 sur 25).
  - La machine était chargée par d'autres processus (charge d'environ 6). Je le classe comme intermittent ; ce n'est pas prouvé.
- **Les 8 tests contre le vrai serveur** : lancés à part avec la base, 8 sur 8. La suite d'avant, lancée sans la base, les avait arrêtés.
- **Les tests ciblés** :
  - restauration (`quitter` et `restauration-choix`) : 172 sur 172 ;
  - les gardes : 50 ;
  - score et droits : 15 ;
  - cercles (socle) : 21 ;
  - carte : 7 ;
  - réglages : 25 ;
  - annonce et miroir (navigateur) : 6 sur 6.

## Les contre-épreuves

Toutes ont mordu, et le fichier est rendu à l'identique après chacune. Une contre-épreuve casse le code exprès : un test qui ne tombe pas alors ne protège rien.

- **Appareils (k1 à k8)**, qui font tomber de 2 à 4 tests chacune :
  - ne plus effacer les sessions, ou les abonnements ;
  - inverser le filtre ;
  - ne plus vérifier l'empreinte de la liste ;
  - sortir la liste du garde de date ;
  - ne plus refuser un rejeu partiel ;
  - ôter les deux comptes de la vérification ;
  - ne plus exiger le ménage.
- **Refus et marque (r1 à r7)** :
  - marquer sans la condition de la carte ;
  - ne plus compter les absents ;
  - effacer les refus de la copie qui ne sont pas sur la liste (celui de Léa doit rester) ;
  - ôter `refusPasRetablis` ;
  - vider la lecture des cartes refusées ;
  - ôter la condition dans la vérification ;
  - ne plus remettre le message coupé.
- **Vérification des listes (p1, p2)**, 6 et 8 tests tombent :
  - ne plus vérifier les dates ;
  - refuser dès la vérification des listes, avant les rejeux.
- **Gardes (d1 à d3)** : chacune fait tomber seulement son propre test.
- **Score (s1 à s5)** :
  - lire la colonne directement ;
  - ôter « l'invité, c'est moi » ;
  - rendre aussi le cercle ;
  - un ménage qui garde le score ;
  - ne rendre que le premier score.
- **Phrases (f1 à f5)** :
  - phrase du score retouchée ;
  - phrase du défi en cours tronquée ;
  - phrase du miroir tronquée ;
  - le score remis aussi dans `cercles[]` ;
  - l'ordre des phrases inversé.
- **Carte (g1, g2)** : chaque phrase retouchée fait tomber le test.
- **Miroirs (n1, n2)** :
  - n1, renvoyer `null` : 4 tests tombent, dont celui de bout en bout ;
  - n2, ne plus relire l'écran : le test des deux miroirs tombe.

## À confirmer, et limites connues

- **Les noms des clés du fichier, à confirmer par Juridique** : `trouvees` et `premiere_reponse_au_defi_le`. Je les ai choisis ; ils ne sont pas dans son texte.
- **Limite de la marque de la carte.** Une carte publiée après la copie n'existe pas dans la copie. Elle est enregistrée de nouveau au démarrage du serveur, après le rejeu. Celui qui l'avait refusée n'a donc pas de marque. Il reçoit le message de 18h jusqu'à ce qu'il revoie la carte et la refuse de nouveau. Un test fixe ce comportement.
- **`CONTRAT.md` 2.4, « Seul le score reste en base, pour l'annonce », n'est plus tout à fait exact.** Le score sert aussi au bilan de l'invité, et il est maintenant dans son fichier. C'est un fichier partagé : je ne l'ai pas touché.

## Établi, sans construire (point 7, et point 4 du message de Juridique)

### Les autres pertes d'une restauration

Ces quatre constats se lisent dans le code, sans test. Les coûts sont des estimations.

**1. L'annonce lue depuis la copie revient.** Le score revient, et le miroir avec lui. L'invitant peut donc revoir les trois réponses de l'invitée.
- **À faire.** Au pas 1, garder la liste des numéros des liens dont le score est encore en base. Au pas 3, effacer le score de tout lien qui n'y est pas. Un déclencheur existant efface le miroir avec son score.
- **Coût.** Pas de migration : le ménage a déjà le droit de lire les liens et d'effacer leur score. Le travail ressemble au rejeu des appareils : une liste, un rejeu, un compte à 0 au pas 4, des tests dans les deux modes et le LISEZMOI. Une journée environ.

**2. Un lien servi depuis la copie redevient ouvert jusqu'à son échéance.** Qui a l'adresse du lien peut entrer et voir les trois réponses de l'invitant. Or « Ce lien est pour elle seule ».
- **À faire.** Au pas 1, garder la liste des numéros des liens servis. Au pas 3, effacer ceux qui sont ouverts dans la copie.
- **Coût.** Pas de migration : le ménage a déjà le droit de lire et d'effacer les liens. Même taille que le point 1, et les deux peuvent partager la liste. L'invitant doit envoyer un nouveau lien.

**3. Une entrée dans un cercle faite depuis la copie est perdue.** On ne peut pas la recréer avec des numéros : il faudrait garder hors de la base les réponses d'entrée, qui sont des opinions. C'est contraire à la minimisation, et je ne le propose pas.
- **À faire.** Au pas 1, garder la liste des numéros des membres. Au pas 5, dire au porteur combien d'entrées sont perdues, et dans quels cercles. L'invité refait son défi avec un nouveau lien (le point 2 efface l'ancien). « Clan » : interrupteur allumé, un cercle gardé par le rejeu mais vidé est ensuite effacé par le ménage.
- **Coût.** Pas de migration ; une demi-journée. Le porteur n'a aucun moyen de prévenir ces personnes une par une : le message de 18h a un texte fixe.

**4. Un joueur provisoire devenu compte depuis la copie redevient provisoire.** Dans la copie, il n'a pas d'identité Apple, Google ou adresse, et le rejeu efface ses sessions. À sa prochaine connexion, un compte neuf est créé. L'ancien joueur provisoire est effacé par le ménage à 7 jours. Le lien lié à ce joueur provisoire se montre « déjà servi » au compte neuf, et l'invitant doit en envoyer un autre.
- **À faire (au choix).**
  - (a) Accepter la perte, et la compter au pas 5.
  - (b) Recréer l'identité au pas 3.
- **Coût de (b).** Il est élevé :
  - le ménage n'a ni le droit de créer une identité ni celui de changer l'état d'un joueur, donc une migration avec de nouveaux droits ;
  - le fichier des listes contiendrait les empreintes d'identité, des données personnelles, et Juridique devrait le peser ;
  - ce que le compte a fait depuis la copie reste perdu.
- **Je recommande (a).**

### Les questions de Juridique à Back-end (lu dans le code)

- **Un geste qui déconnecte un autre appareil ?** Non, pour un compte.
  - « Me déconnecter » n'efface que la session de cet appareil (`fermerSession`, par son numéro).
  - Les sessions de tous les appareils d'un joueur ne partent que dans trois cas : quand un joueur provisoire devient compte (`remplacerLesSessions` efface les sessions du joueur provisoire), avec « Tout effacer », et avec le repli de la restauration.
  - Le cas « déconnexion faite depuis un autre appareil » n'existe donc pas.
- **La validité d'une session dépend-elle d'un secret hors de la base ?** Oui.
  - La base ne garde que l'empreinte du jeton, calculée avec `SECRET_SESSION`, une variable de l'hébergement. Le serveur refuse de démarrer sans elle.
  - Changer ce secret rend toutes les sessions invalides, y compris celles qu'une copie ramènerait.
  - Les lignes des sessions restent pourtant en base, et leurs abonnements avec. Je n'ai pas vérifié si le message de 18h part encore vers ces abonnements.
- **Les abonnements partent-ils avec les sessions ?** Oui.
  - Les deux tables d'abonnements sont rattachées à la session, et une session effacée efface ses abonnements.
  - Le jeu n'efface jamais un abonnement lui-même. Seul l'envoi en retire un, quand l'adresse est morte, en plus du cas où la session ou le joueur part.
- **Les totaux de gestes sont-ils calculés aujourd'hui ?** En partie. Chaque fonction ignore le joueur qui a refusé qu'on compte ses gestes.
  - Calculés aujourd'hui : les compteurs par jour (deviner pendant la journée d'un cercle, réponse refusée après 18h, gestes de la porte web, révélation, message reçu, et message envoyé, compté sans joueur) et la tranche de durée de l'écran de la raison.
  - Pas calculés : le compte des « aucune », coupé pendant le test (`COMPTES_DE_REGLAGE = false`), et les mesures de la bêta, que rien n'appelle dans `jeu/src/`.
  - Le refus remis par le rejeu compte donc aujourd'hui pour les compteurs et pour la durée.
- **« Me déconnecter » efface-t-il le jeton sur iPhone ?** Oui, d'après le code ; aucun test sur un vrai iPhone.
  - L'ordre : le serveur efface la session ; puis l'application efface le jeton dans le trousseau d'Apple (`SecItemDelete`, dans `ios/App/App/ElenchosNatif.swift`).
  - Sans réseau, rien n'est effacé : le jeton reste, et la session aussi.
  - Si l'effacement dans le trousseau échoue, l'échec est avalé sans rien dire (`client.js`, `.catch(() => {})`). Le jeton reste alors, mais la session n'existe plus en base. Après une restauration, c'est le rejeu des appareils qui empêche ce jeton de rouvrir quoi que ce soit.

### Point 3 a : passé 7 jours, un compte qui n'a jamais rejoint

- **Oui, le lien le désigne encore.**
  - Le ménage efface le score au premier passage après les 7 jours, et le défi en cours à 7 jours. Il ne vide pas l'invité désigné par le lien.
  - Il n'efface jamais la ligne du lien : il n'efface que les liens jamais servis et les liens de créateur.
  - La ligne part avec le cercle, au départ de l'invitant, ou à l'effacement du compte (le lien ne désigne alors plus personne).
- **Ce qu'on lit encore.** Passé 7 jours, le compte ne lit plus rien par ce lien : la règle de lecture et les fonctions qui ouvrent les réponses sont bornées à 7 jours.
- **Oui, le jeu lit « servi » sur l'heure de liaison seule.** C'est la fonction qui calcule l'état du lien, dans sa dernière version : le lien est « servi » dès que l'heure de liaison est remplie. C'est aussi ce que fait déjà le départ d'un invité : il vide l'invité et garde l'heure.
- **À faire, si l'on veut minimiser.** Le ménage vide l'invité désigné passé 7 jours, si le compte n'est pas dans le cercle, et garde l'heure de liaison. Le lien reste alors « servi » pour tout le monde.
- **Coût.**
  - Il faut une migration qui donne au ménage le droit de changer cette seule colonne.
  - Il faut tester le déclencheur des cercles de démonstration : quand un lien ne désigne plus personne, il peut ranger un cercle de démonstration sans vrai membre. C'est voulu, mais ce chemin n'est pas testé ici.
  - Une demi-journée.

### Point 3 d : un compte qui rejoint un cercle de trois membres ou plus

**Oui, son score est effacé à « Rejoindre ».**
- C'est dans la transaction même de l'entrée (`noter`, dans `src/serveur/routes/cercles.ts`). Dès que le cercle compte au moins trois membres après l'entrée, le score est effacé.
- Le test du socle « le troisième membre lance le cercle … son score part aussitôt » le vérifie.
- Le score est aussi effacé quand le compte était déjà membre (une fusion).
- Entre la fin du défi et « Rejoindre », le score figure dans son fichier, par la nouvelle lecture.

### Condition 2 : la borne des 7 jours tient-elle aussi l'accès aux trois réponses de l'invitant ?

**Oui.**
- La fonction qui ouvre à l'invité les trois réponses d'entrée de l'invitant (`cloison_reponses_offertes`) ne compte que les liens liés depuis moins de 7 jours. Aucune migration plus récente ne la redéfinit.
- La même borne tient « Rejoindre » (`cloison_peut_entrer`), les membres et les joueurs de l'invitant (`cloison_mes_invitations`), et la ligne du lien.
- La nouvelle lecture ne rend que le score et l'heure : elle n'ouvre aucune réponse.

### Point 5 : le fichier du joueur provisoire (3 c)

Pas construit, comme demandé : il va d'abord à UX.

## Ce qui n'a pas été vérifié

- **Les deux miroirs contre le vrai serveur, de bout en bout.** Le test navigateur joue un faux serveur. Le serveur, lui, note déjà les annonces cercle par cercle (test du socle existant).
- **Rien sur un vrai iPhone** : ni l'effacement du jeton, ni les deux miroirs.
- **Le message de 18h après un changement de `SECRET_SESSION`.** Je ne sais pas s'il part encore vers les abonnements des sessions devenues invalides.
- **La restauration de l'hébergeur, et ce qu'Apple fait d'une adresse d'envoi morte** : pas touché.
- **La branche « sans les journaux »**, où des personnes effacées reviennent : toujours non traitée, et grave selon Juridique.
- **L'échec intermittent de `entree.test.ts`** : cause non établie.

La base jetable de ce tour est arrêtée et effacée. Aucun autre processus n'a été touché.
