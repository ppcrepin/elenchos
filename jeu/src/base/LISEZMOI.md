# La base du jeu : le socle (étape 1, travail C)

*Back-end, 16 octobre 2026. Pour les agents et pour qui reprendra le code (D-043). Rien ici ne décide pour le porteur.*

## Ce qu'il y a ici

| Fichier | Rôle |
|---|---|
| `migrations/0001-tables.sql` | les tables du jeu entier, et rien d'autre |
| `migrations/0002-cloisonnement.sql` | les règles de cloisonnement par ligne (P-25), l'heure du jeu (`instant_du_jeu`, `fin_du_jour_de_jeu`), « rien avant 18h » pour les réponses du jour, le lien lié lisible 7 jours, ce que fait un départ (règle 4 ; D-066, point 1 ; Juridique), et les refus gardés par la base (P-34, dix membres, trois cercles, pseudo et rond uniques, joueur provisoire hors des cercles) |
| `migrations/0003-totaux.sql` | les totaux écrits sans être lus, le refus des mesures, les joueurs distincts, et les vues à seuil des mesures (P-22, P-23 ; D-066, points 3 et 4 ; les compteurs sans personne au-dessus d'un seuil d'apports : 10, 30 ou 70) |
| `migrations/0004-planificateur.sql` | la tâche du jour : le ménage une fois par jour, jamais deux fois en même temps (étape 1, travail D) |
| `migrations/0005-temoin-des-cles.sql` | le témoin des clés : une empreinte à sens unique de `CLE_REPONSES` et une de `CLE_IDENTITES`, rangées au premier démarrage normal, lues par le seul propriétaire |
| `migrations/0006-miroir.sql` | le miroir (1.11 ; D-006) : où en est le créateur qui devine son premier invité, effacé avec le score du défi qu'il suit (déclencheur) ; étape 2, travail 2-4 |
| `migrations/0007-defi.sql` | le défi en cours (le lien d'un joueur provisoire entre son accord et sa première réponse ; où en est un compte qui relève le défi d'un autre cercle) et l'état d'un lien (`cloison_etat_lien` : servi, échu, cercle complet, déjà membre) ; étape 2, travail 2-2 |
| `migrations/0008-compte.sql` | le compte : le code de retour de Google garde l'identité, résolue en compte après le vérificateur ; le cercle complet et le pseudo pris avant d'entrer (`cloison_entree_du_lien`) ; la fusion d'un joueur provisoire dans un compte retrouvé (`cloison_reprendre_le_lien`) ; étape 2, travail 2-3 |
| `migrations/0009-demonstration.sql` | le lien de relecture (une sorte de lien jamais liée, 30 jours) et le cercle de démonstration du relecteur d'Apple : sa naissance à la première réponse, avec quatre joueurs inventés et leurs réponses (`demonstration_naitre`, `demonstration_repondre`) ; rien de lui dans les totaux (`totaux_refuses` élargie) ; son rangement avec la dernière vraie personne (`demonstration_ranger`) ; l'état d'un lien de relecture (`cloison_etat_lien`) et la fusion qui n'y fait pas entrer un compte existant (`cloison_reprendre_le_lien`), toutes deux remplacées ; étape 2, travail 2-10 |
| `migrations/0010-reglages.sql` | l'écran « Le test se termine le … », vu une fois (`vu.objet` : `fin_du_test`) ; les verrous de mesure du joueur déclaré pour « Emporter mes données » (`cloison_mes_verrous`) ; étape 2, travail 2-9 |
| `migrations/0011-createur-depuis-l-application.sql` | « Créer mon cercle », à l'accueil : le module du jeu peut ranger un lien de créateur, et seulement lui (sans cercle, jamais lié à sa naissance, 7 jours au plus : `invitation_jeu_createur`) ; corrections de la revue de code, 21 décembre 2026 (A1) |
| `migrations/0012-porte-web.sql` | la porte web (D-094) : la porte d'une connexion Google en cours (`connexion_en_cours.porte`), l'abonnement d'un navigateur au message de 18h (`abonnement_web` : le chemin chez le service de Chrome et les deux clés du navigateur, un par session) et ses envois (`envoi_web`, un par soir, 7 jours) ; elle ne fait qu'ajouter, et réglage `VOIE_WEB` éteint, rien n'y est lu ni écrit ; 22 décembre 2026 (`jeu/CONTRAT.md`, partie 12) |
| `migrations/0013-coupure.sql` | la coupure en un geste (D-102) : une table d'une seule ligne, sans donnée de joueur, qui dit si le jeu est coupé et depuis quand (`coupure.coupe_depuis`), avec l'empreinte SHA-256 du jeton du seul lien qui coupe (`coupure.empreinte_lien`) ; le module des comptes lit la ligne et ne change que l'instant ; seul le propriétaire range ou retire l'empreinte (`outils/lien-coupure.ts`), ce que tient aussi un déclencheur en mode « repli » ; 23 décembre 2026 (`jeu/CONTRAT.md`, partie 13) |
| `migrations/…-quitter.sql` (le premier numéro libre, fixé à la fusion) | « Quitter un cercle » (règle 4) : la marque d'avoir quitté au moins un cercle (`vu.objet` : `cercle_quitte`), sans jour ni cercle, gardée tant que le compte existe, qui fait passer `premierCercle` à faux pour un compte sans cercle ; une règle de lecture seule, `temperament_jeu_lecture_soi`, pour qu'un compte sans cercle voie encore son Mesuré et son Tranché s'il en reste (Moi, « Emporter mes données » ; « Quitter » les efface au départ du dernier cercle), l'écriture restant celle d'avant ; ni table, ni fonction, ni droit nouveau ; lot 7, 23 décembre 2026 (`src/serveur/routes/quitter.ts`) |
| `migrations/…-departs.sql` (le premier numéro libre après celle de « Quitter », fixé à la fusion) | les suites de « Quitter un cercle » (lot 7) : le journal des départs (`depart` : la place quittée, le joueur, le cercle, le jour du départ ; P-32 élargi aux départs par Juridique), écrit par le jeu au départ, lu par le seul propriétaire avant une restauration (et, ses lignes à lui seulement, par le joueur, pour « Emporter mes données »), effacé par le ménage 35 jours après le départ, et avec le joueur par « Tout effacer » ; la marque `cercle_quitte` effacée dès que le joueur est de nouveau dans un cercle (déclencheur `membre_apres_entree`) ; le lien qui avait fait entrer le partant, gardé « servi » sans plus son heure, au 1er janvier 1970 pour tous (`membre_avant_depart` redéfini ; Juridique, `docs/etape-6/rapports/quitter-lien-cascades-juridique.md`, constat 4) ; `cloison_a_un_cercle`, qui dit au seul module de l'envoi si un joueur a au moins un cercle, rien d'autre : le message du soir ne part qu'à lui (`src/serveur/planificateur.ts`) ; la marque `carte` (la nouvelle carte d'accord montrée à un compte et pas acceptée), effacée à l'accord dans sa transaction (déclencheur `consentement_apres_accord`), et `cloison_carte_refusee`, qui dit au seul module de l'envoi si elle retient le message de ce joueur ce soir. Une table et deux fonctions nouvelles : la consigne « l'ancien code ne démarre jamais après le nouveau » vaut pour elles. Ce qui casse s'il redémarre pendant que le nouveau tourne (le message de 18h, le ménage, « Tout effacer » à moitié fait), et le remède (redémarrer le nouveau tout de suite après tout retour arrière) : `DECISIONS-TECHNIQUES.md`, 6.4 |
| `carte.ts` | la carte des données : chaque table, chaque colonne, son usage et sa forme (P-04) |
| `connexion.ts` | les connexions par module, le chiffrement de la connexion, la déclaration du joueur |
| `roles.ts` | les cinq rôles et la liste exacte de leurs droits (`DROITS`) |
| `migrations.ts`, `installation.ts` | jouer les migrations, puis préparer les rôles |
| `temoin.ts` | le témoin des clés : le ranger la première fois, puis le comparer à chaque démarrage ; une clé changée fait refuser le démarrage (`principal.ts`) |
| `effacement.ts` | « Tout effacer », puis vérifier qu'il ne reste rien (ses lignes au journal des départs comprises) ; le cercle resté sans membre après « Quitter », sous le verrou du cercle ; l'ordre des verrous d'un départ (lot 3 : chacun de ses cercles, en ordre croissant, avant toute écriture), suivi aussi par « Quitter », « Tout effacer » et le ménage |
| `menage.ts` | le ménage quotidien : chaque durée de la carte tenue (P-31) ; `menageDuJour`, appelé chaque jour à 4h par le planificateur (`src/serveur/planificateur.ts`) |
| `totaux.ts` | le seul chemin du serveur vers les totaux, avec le réglage du test (D-066, point 2) |

Les briques reprises de `test-18h/` sont dans `src/serveur/` (horloge, garde des horaires, chiffrement, journal, réglages), chacune avec son origine en tête. L'heure de Paris a une seule source, le moteur (`src/regles/heure.ts`) : l'horloge du serveur l'appelle, et la base suit la même convention (un test compare chaque 18h de 2026 à 2028).

## Le cloisonnement, en bref

Chaque demande ouvre une transaction et déclare d'abord qui la fait, et quand (`enTransaction(pool, { joueur, instant }, …)`, qui pose `SET LOCAL elenchos.joueur` et `elenchos.instant`). Chaque table porte des règles qui ne montrent une ligne qu'au module qui en a l'usage et, pour le jeu, qu'aux membres du cercle de cette ligne. **Une requête qui oublie son filtre ne reçoit rien d'un autre cercle ; une requête sans déclaration ne reçoit rien du tout.** Les règles sont imposées au propriétaire lui-même (`FORCE ROW LEVEL SECURITY`) : sans module déclaré, il ne voit aucune donnée de joueur.

**Ce que la base ne cloisonne pas, dit franchement.** Elle cloisonne par cercle, pas par membre. Sous le module du jeu, un joueur déclaré lit tout ce que son cercle peut voir : les réponses de ses proches (sauf celles au texte du jour, voir plus bas), et les manches, cartes et verdicts des autres devineurs de son cercle. Ce que le téléphone en reçoit (la liste fermée de P-27, « rien avant 18h » de P-26 pour tout le reste) est tenu par le serveur, et par les tests de l'étape 2.

**Rien avant 18h, pour les réponses du jour, est tenu aussi par la base.** Un proche ne lit la réponse d'un autre au texte du jour qu'après la fermeture de ce texte, à 18h, heure de la transaction (`instant_du_jeu` : l'heure déclarée par le serveur, sinon celle de la base). Ses réponses d'entrée restent lisibles. « Déjà joué » passe par `cloison_ont_repondu(texte)`, qui ne rend que des identifiants de membres. Ce que la base tient, c'est la fermeture du texte (18h le jour d), pas la révélation (18h le jour d + 1) : pendant le jour où l'on devine, le serveur lit les réponses des proches pour tirer les cartes, et c'est lui seul qui garantit que le téléphone ne reçoit rien de la révélation avant 18h (P-26). Comme le module déclaré, l'heure déclarée protège contre l'oubli d'un filtre, pas contre un code fautif qui déclarerait une heure fausse. La base n'a qu'une horloge : l'accord d'une réponse (P-34), « rien avant 18h », les départs, les liens et les totaux jugent tous avec `instant_du_jeu`.

**Le lien d'invitation, borné.** Un invité lit, par le lien lié à lui, le nom du cercle, le visage de l'invitant et ses trois réponses d'entrée : 7 jours au plus après la liaison, le temps du défi et du compte (un joueur provisoire est effacé au même terme). À son départ du cercle, ou à son effacement, le lien ne le désigne plus. Il ne lit alors plus que ce que ses cercles lui montrent (Juridique, P-25).

**Ce que fait un départ, dans la base elle-même** (déclencheur `membre_avant_depart`, dans la transaction de « Quitter » ou de « Tout effacer ») :
- avant 18h, les cartes où le partant était désigné redeviennent vides, sans « pourquoi » ni verdict, marquées « vidées par un départ » (règle 4, J10) ;
- après 18h, la manche est jouée : seul le visage se vide (« un ancien membre ») et le verdict reste figé avec son point, sauf qu'un « jumeau » devient « juste » (D-067 : un « jumeau » sous un visage vide dirait qu'un ancien membre pensait comme l'auteur ; la règle 11 les compte pareil). Que la révélation ne montre plus le pari de cette carte (D-067) est l'affaire du serveur, à l'étape 2 ;
- ses badges Le Pas de Côté de ce cercle s'effacent (D-066, point 1) ; ses autres titres restent sous « un ancien membre » ;
- ce qu'il avait « déjà vu » dans ce cercle s'efface ; le lien qui l'y avait fait entrer ne le désigne plus et perd son score.

**Les totaux** (migration 0003, `totaux.ts`). Un joueur qui a refusé qu'on compte ses gestes (`mesures_refusees`, D-066, point 3) n'entre dans aucun total : chaque fonction regarde le joueur déclaré. Le seuil d'un total des mesures compte des joueurs distincts (D-066, point 4) : un joueur qui apporte trente fois compte pour un, grâce à un verrou (`apport_mesure`) qui part avec sa période. Pendant le test, ni la part de « aucune » ni les trois comptes de mi-bêta ne sont écrits : c'est un réglage du serveur, `COMPTES_DE_REGLAGE` dans `totaux.ts`, figé à faux (D-066, point 2).

## Les deux modes (`MODE_ROLES`)

| | `roles` (par défaut) | `repli` |
|---|---|---|
| Comment | Cinq rôles sans mot de passe (`elenchos_jeu`, `_comptes`, `_envoi`, `_menage`, `_mesures`). Chaque connexion s'ouvre au nom du propriétaire et prend le rôle de son module dès l'ouverture (`-c role=…`). | Toutes les connexions restent celles du propriétaire. Le module est un paramètre posé à l'ouverture (`-c elenchos.module=…`). |
| Ce qui tient | Le cloisonnement des cercles (P-25). Les droits de chaque rôle, table par table et colonne par colonne : le jeu ne peut pas lire les identités (P-01), les mesures ne lisent que des vues (P-22, P-23), une réponse ne se change ni ne s'efface par le jeu. | Le cloisonnement des cercles (P-25) **et** la séparation des modules (P-01, P-22, P-23), par les mêmes règles par ligne, qui regardent le module déclaré. C'est mieux que ce qu'annonçait `DECISIONS-TECHNIQUES.md` (1.6). |
| Ce qui est perdu | Rien du cloisonnement. Limite : une requête SQL écrite exprès pourrait reprendre le rôle du propriétaire (`SET ROLE`) ; toutes nos requêtes ont des paramètres, jamais de texte venu d'un téléphone. Des rôles de connexion séparés, chacun son mot de passe, fermeraient cette porte : pour la deuxième version. | Les droits par colonne (le jeu pourrait, par erreur, écrire une colonne que la règle de sa ligne lui laisse). Et un code qui changerait lui-même son paramètre de module prendrait les droits d'un autre : **la protection vaut contre l'oubli, pas contre un code fautif.** |
| Garde | — | Si le propriétaire échappe aux règles (superutilisateur ou `BYPASSRLS`), le repli ne protégerait plus rien : l'installation refuse (`RepliSansCloison`). |

Les deux modes passent les mêmes tests de cloisonnement et d'effacement (`tests/socle/`).

## Ce qui reste à vérifier chez Scalingo

À faire à l'ouverture de l'hébergeur, sur une base vide, sans aucune donnée de joueur (D-048 : aucun agent ne touche la base réelle ; c'est le porteur qui lance, avec un pas-à-pas) :

1. **Le propriétaire peut-il créer des rôles (`CREATEROLE`) ?** Le premier démarrage en mode `roles` le dit : `roles prets` au journal, ou une erreur `42501`. Dans ce cas, `MODE_ROLES=repli`, et on le dit au porteur (DECISIONS-TECHNIQUES 1.6).
2. **Le propriétaire n'est ni superutilisateur, ni `BYPASSRLS`** : indispensable au repli, vérifié au démarrage.
3. **La connexion est directe**, sans PgBouncer en mode transaction : un tel intermédiaire ignore ou refuse les paramètres de démarrage (`-c role=…`). Sinon, il faudrait poser le rôle dans chaque transaction (`SET LOCAL ROLE`), une modification de `connexion.ts`.
4. **La version de PostgreSQL.** Les tests tournent sur la 16. Avant la 16, le propriétaire hérite des droits des rôles (sans effet : il a déjà tout) ; le reste est identique.
5. **Les réglages du journal de la base** (`log_parameter_max_length_on_error`, `log_statement`) : nos refus n'y écrivent qu'un message fixe et la requête avec ses `$1`, jamais ses valeurs, avec les réglages par défaut de PostgreSQL. Ceux de Scalingo ne sont pas connus.

## Les migrations

Des fichiers SQL numérotés, joués au démarrage par le propriétaire seul, dans une transaction, sous un verrou. Une migration jouée ne se modifie plus : le démarrage échoue si son empreinte a changé. **Tant qu'aucune base réelle n'existe, 0001 à 0006 peuvent encore être réécrites** (0001 à 0003 l'ont été le 16 octobre 2026, après les relectures de l'étape 1 ; 0003 encore le même jour, dans un commentaire seulement) ; dès la première mise en ligne, toute correction passe par une migration nouvelle.

## Lancer les tests

```sh
cd jeu
# un PostgreSQL jetable (ici, celui de l'environnement des agents) :
#   su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D /tmp/elenchos-pg/data -l /tmp/elenchos-pg/demarrage.log -o '-p 54329 -c listen_addresses=127.0.0.1' -w start"
export BASE_DE_TEST_URL='postgresql://postgres@127.0.0.1:54329/postgres?sslmode=disable'
IGNORER_HORAIRES=oui npm run test:socle   # de 15h à 19h et le dimanche, la garde échoue sans cette variable : c'est voulu
npm run controle
```

Les tests du moteur de règles : `node --test "tests/regles/*.test.ts"` (sans base).

Chaque fichier de test crée son schéma, dont le propriétaire est un rôle sans privilège (`elenchos_test_proprietaire`), comme on suppose celui de Scalingo : un superutilisateur échapperait aux règles, et le test ne prouverait rien. Les tests avec base ne sont jamais sautés : sans `BASE_DE_TEST_URL`, ils échouent.

## Ce que le socle ne fait pas encore

- la connexion Google, les routes du jeu (étape 2). Le serveur HTTP, la connexion Apple, l'envoi vers Apple et le planificateur existent depuis l'étape 1, travail D (`src/serveur/`). L'import des textes et leur calendrier existent depuis l'étape 2, travail 2-1 (`src/serveur/textes.ts`) : au démarrage, au nom du propriétaire, seul à pouvoir écrire `texte` et `calendrier` (migration 0002), après les contrôles de `jeu/textes/FORMAT.md`, partie 7 ;
- dans « Tout effacer » et « Quitter », le retrait d'une carte pas encore révélée des compteurs de la semaine (règle 4) : c'est le moteur de la journée. Les cartes où le partant était désigné, elles, sont déjà vidées par la base (déclencheur `membre_avant_depart`). Avec le verdict écrit au geste, un départ après 18h ne change que « jumeau » en « juste » (D-067) ; ce qui reste à l'étape 2 : une manche non validée reçoit « passe » sur ses cartes vides à la première lecture après 18h ;
- la route qui pose ou retire le refus des mesures (la table existe, `mesures_refusees`) : ses mots, avec UX, à l'étape 2 (`CONTRAT.md`, partie 9) ;
- les vues du rapport des totaux tirées des tables de joueurs (retour à 7 jours, etc.) : elles viendront par une migration, avec l'étape qui les construit, et devront écarter les cercles de démonstration (leurs marques : `demonstration_cercle`, `demonstration_joueur`, migration 0009, travail 2-10). L'avis du cercle, lui, n'aura jamais de table : il se calcule à la lecture (CONTRAT.md, partie 3) ;
- l'extension du test du journal de PostgreSQL (`test-18h/tests/journal-base/`) aux écritures du jeu, quand elles existeront.

## Ce que « Tout effacer » n'atteint pas encore

Le test d'effacement prouve la base : après « Tout effacer », une lecture brute de toutes les tables ne contient plus rien du joueur (traceur), score du défi d'entrée compris. Il ne prouve pas encore :
- **la révocation chez Apple** (CONTRAT.md, 2.12) : codée au travail 2-9 (`src/serveur/revocation.ts`) et testée contre un faux Apple ; jamais essayée contre le vrai (l'iPhone du porteur le prouvera) ;
- **le rejeu des journaux après une restauration** (P-32) : la procédure est fixée (ci-dessous), et ses gestes sont essayés sur une base inventée, avec une vraie sauvegarde et une vraie restauration (`tests/socle/quitter.test.ts`, « Le journal des départs, et une sauvegarde restaurée »). L'outil qui les fait pour le porteur, et la rotation du journal des effacements, restent à faire ;
- **les journaux de Scalingo** (P-07) : gardés un an chez l'hébergeur, hors d'atteinte de « Tout effacer ». Ils ne doivent rien contenir de personnel : c'est ce que tiennent le journal à listes fermées (`src/serveur/journal.ts`) et les refus « EL… » à message fixe ;
- **les sauvegardes de la base** : elles gardent le joueur jusqu'à leur rotation ; le journal des effacements sert à le réeffacer après une restauration, et le journal des départs à refaire chaque « Quitter » (P-32).

## Restaurer une sauvegarde : lire les journaux des effacements et des départs d'abord

Une restauration remplace toute la base par une copie plus ancienne, **journaux compris** : les effacements (« Tout effacer », joueurs provisoires effacés par le ménage) et les départs (« Quitter ») faits depuis la copie seraient perdus deux fois, dans les données et dans les journaux ; les cercles effacés depuis la copie reviendraient aussi (Juridique, correction 11 ; P-32 ; pour les départs, `docs/etape-6/rapports/qui-duree-droits-forme-juridique.md`, partie 1.4, point 3). L'ordre est donc imposé :

Les gestes sont écrits dans `src/serveur/restauration.ts`. Les listes des pas 1 et 2 se gardent hors de la base, le temps de l'opération, telles que les fonctions les rendent. Une liste de cercles étiquetée porte sa sorte, son nombre et son empreinte ; les gestes qui la reçoivent recalculent tout et refusent une liste d'une autre sorte (deux listes échangées), coupée, retouchée, ou dont un numéro n'a pas la forme d'un identifiant (recopié de travers).

0. **Couper le jeu d'abord**, par le lien de la coupure (`CONTRAT.md`, partie 13), et le laisser coupé jusqu'après le pas 4. Le pas 1 fait deux lectures, sous deux rôles, à deux instants : un « Tout effacer » ou un « Quitter » entre les deux ne serait dans aucune liste, et l'effacement des cercles disparus pourrait laisser revenir un cercle vide (revue de code du lot 7, quatrième tour, remarque 1). Jeu coupé, aucun échange ne passe, et le planificateur, ménage compris, est arrêté.
1. **Avant de restaurer**, sur la base perdue :
   - les deux journaux, sous le rôle propriétaire, seule règle qui les montre : `lireLesJournaux` (`effacement` et `depart`) ;
   - ses cercles, sous le module du ménage, qui les voit tous : `lireLesCerclesEnService`, une liste étiquetée « en_service ».

   **Si une de ces deux lectures n'a pas pu être faite** (la base perdue ne répond plus, par exemple), **on s'arrête là**, jeu coupé, et on appelle un développeur : sans les journaux, rien ne peut être rejoué, et les effacements et les départs faits depuis la copie reviendraient ; sans la liste « en service », l'effacement des cercles disparus et la vérification du pas 4 ne peuvent pas se faire. Restaurer quand même se décide avec le porteur.
2. **Restaurer la copie**. Puis, **avant tout rejeu**, lire les deux listes de la copie, d'une seule lecture, sous le module du ménage : `lireLesCerclesDeLaCopie`, qui rend ses cercles habités (« habites ») et ses cercles déjà vides (« deja_vides »).
3. **Rejouer, les effacements d'abord** :
   - `rejouerLesEffacements` : chaque ligne du journal des effacements revient avec sa date d'origine, puis le joueur est effacé comme par « Tout effacer » (`effacerJoueurs`, `effacement.ts`) ;
   - puis `rejouerLesDeparts` : chaque ligne du journal des départs revient avec sa date d'origine, sauf celle d'un joueur effacé, et chaque départ est refait comme « Quitter », au nom du joueur, si la copie restaurée contient la place notée, cette place-là seulement (un joueur revenu par un lien après son départ a une autre place, qui reste) ; un cercle resté sans membre part avec son histoire, l'interrupteur des cercles vides allumé (`src/base/effacement.ts`) ;
   - enfin, **l'effacement des cercles disparus**. Il efface chaque cercle de la copie qui est vide, absent de la liste « en service » et habité dans la copie, avec son histoire, quelle que soit la position de l'interrupteur, car il avait déjà été effacé. Exemple : la copie contient le cercle d'Eve et de Quentin ; depuis, Quentin l'a quitté, puis Eve, seule, a tout effacé, et le cercle est parti avec elle ; les deux rejeux retirent Eve puis Quentin, et sans ce geste le cercle reviendrait, vide. Un cercle vide encore dans la liste « en service » reste, comme dans la base perdue. Ce geste efface pour de bon : il se fait en deux temps, chacun avec les deux journaux, la liste « en service » et les deux listes de la copie, telles quelles.
     - **Le passage à blanc**, `viserLesCerclesDisparus` : il n'efface rien. Il rend la liste visée, étiquetée « vises », et quatre nombres : `copie` (les cercles de la copie), `enService` (ceux de la base perdue), `absentsDuService` (ceux de la copie absents de la liste « en service ») et `vises`. **On les juge contre ce qu'on sait de la base perdue et de l'âge de la copie** :
       - `absentsDuService` compte les cercles effacés depuis la copie. Chacun a perdu depuis tous les membres qu'il avait dans la copie, par « Quitter » (une ligne du journal des départs, un cercle) ou par « Tout effacer » (une ligne du journal des effacements, trois cercles au plus, règle 3) : il ne dépasse pas le nombre de lignes des départs datées du jour de la copie ou après, plus trois fois celui des effacements ;
       - `copie − absentsDuService` compte les cercles de la copie encore en service ; `enService` le dépasse du nombre de cercles créés depuis la copie, que la restauration perd ;
       - sans demande expresse, `vises` est égal à `absentsDuService` : sinon le geste aurait refusé (plus bas).

       Un nombre qui étonne : on s'arrête, et on appelle un développeur.
     - **L'effacement**, `effacerLesCerclesDisparus`, avec en plus `confirmes`, la liste « vises » du passage à blanc, telle quelle. Il refait tout le calcul, et n'efface que si les cercles visés sont exactement ceux-là ; sinon il lève une erreur et n'efface rien.
     - **Ce que les deux temps refusent**, sans rien effacer : une liste mal étiquetée, échangée, coupée ou recopiée de travers ; deux listes de la copie qui se recoupent ; un cercle de la base absent des deux listes de la copie (elles ont été lues sur une autre base) ; des rejeux pas faits en entier ; et trois cas qui ne passent qu'avec une demande expresse, donnée dans `expres`, par son nom exact, et refusée si son cas n'est pas là :
       - `expres: { enServiceVide: true }` : la liste « en service » est vide (la base perdue n'avait aucun cercle) ;
       - `expres: { habitesHorsService: true }` : des cercles encore habités après les rejeux sont absents de la liste « en service ». C'est d'ordinaire le signe d'une liste fausse ; sinon, d'une copie plus vieille que les 35 jours du journal des départs. Ces cercles ne sont jamais visés ;
       - `expres: { videsHorsService: true }` : des cercles déjà vides dans la copie sont absents de la liste « en service ». L'interrupteur des cercles vides éteint, ils n'ont pas pu être effacés en service : c'est le signe d'une liste fausse, ou des listes de la copie lues après les rejeux (revue du cinquième tour, constat 3). L'interrupteur allumé depuis la copie, c'est aussi le cas ordinaire : le ménage les a effacés en service, et les effacera de nouveau à son passage. Ces cercles ne sont jamais visés.

       Une demande expresse ne se donne qu'après avoir compris pourquoi le geste refuse.
4. **Vérifier**, `verifierLaRestauration`, avec les mêmes listes et les mêmes demandes expresses. Il ne change rien, et rend `ok` avec ce qui ne va pas :
   - `effacesPasEnOrdre` : des joueurs du journal des effacements dont il reste une ligne quelque part (`restesDuJoueur`) ;
   - `departsPasFaits` : des partants encore dans le cercle qu'ils ont quitté (la place notée au journal des départs est encore là) ;
   - `revenusVides` : des cercles vides, absents de la liste « en service », qui n'étaient pas déjà vides dans la copie : l'effacement des cercles disparus n'a pas été fait ;
   - `videsDeLaCopieHorsService` : des cercles vides, absents de la liste « en service », déjà vides dans la copie : attendus seulement avec `videsHorsService`.

   `ok` faux : on s'arrête, le jeu reste coupé, et on appelle un développeur. Sinon, effacer les listes gardées aux pas 1 et 2.

Ces gestes sont essayés sur une base inventée, avec une vraie sauvegarde et une vraie restauration (`pg_dump`, `pg_restore`), et chacune de leurs gardes sur une scène jouée à la main : `tests/socle/quitter.test.ts`. À la fin du test avec de vraies personnes, la base est supprimée, non vidée, et sans sauvegarde manuelle (P-32).

## Les numéros de migration (étape 2)

Le socle de l'étape 2 (travail 2-0) en est le gardien : un travail qui a besoin d'une migration demande son numéro, et n'en prend pas un lui-même. Le plan (`docs/etape-6/plan-etape2.md`) en réservait deux : 0006 pour la marque « démonstration » des cercles (2-10), et une autre pour la marque `premierCercle` qui suit « Quitter » (2-14, voie rapide). **0006 est pris par le miroir** (2-4, 20 décembre 2026 : le plan n'avait pas prévu où garder ce défi) ; la marque « démonstration » prend donc **0007** ; `premierCercle` suit la réservation du plan du jeu entier (`docs/etape-6/plan-jeu-entier-avant-sortie.md`, « Réservations ») : sa migration, celle de « Quitter un cercle » (lot 7), prend le premier numéro libre, que le gardien fixe à la fusion, et ce numéro n'est écrit que dans le nom de son fichier ; celle des départs (lot 7 encore) prend le suivant, de la même façon. Les numéros se suivent sans trou (`lireMigrations`) : si 2-14 n'est pas fait, le numéro suivant est rendu au travail qui le demande. **0007 est pris par le défi en cours** (2-2, 20 décembre 2026 : sans trou, 2-2 ne pouvait pas prendre 0008 avant que 0007 existe) ; la marque « démonstration » de 2-10 prend donc **0008**. **0008 est pris par le compte** (2-3, 20 décembre 2026 : la fusion et l'entrée d'un invité demandent deux fonctions de base ; 0009 seul aurait laissé un trou, et le serveur aurait refusé de démarrer) ; la marque « démonstration » de 2-10 prend donc **0009**. **0010 est pris par les Réglages** (2-9, 20 décembre 2026, après 0009 de 2-10). **0011 est pris par « Créer mon cercle »** (corrections de la revue de code, 21 décembre 2026). **0012 est pris par la porte web** (D-094, 22 décembre 2026). **0013 est pris par la coupure en un geste** (D-102, 23 décembre 2026). Tant qu'aucune base réelle n'existe, 0001 à 0008 peuvent encore être réécrites ; une fois la base de l'hébergeur ouverte, plus jamais.
