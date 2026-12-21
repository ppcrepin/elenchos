## Rapport 2-10 : les pages web, le lien d'invitation, le cercle de démonstration

*20 décembre 2026. Back-end et Front-end, avec la casquette Game design pour le cercle de démonstration. Non relu (Cohérence, puis Vérificateur). Rien n'est commité. Aucun texte du lot n'a été lu.*

**État.** Le travail est construit, côté serveur, base et écrans, avec ses tests :
- les trois pages web (`/`, `/confidentialite`, `/invitation`) ;
- `POST /api/compteur` ;
- le lien de relecture et l'outil du porteur ;
- le cercle de démonstration du relecteur d'Apple, avec l'arbitrage A ;
- l'écran Inviter d'un cercle de démonstration.

Les deux points ouverts ne sont pas figés :
- **quels textes on joue en ligne avant les amis** : le module ne choisit pas (lecture 13) ;
- **l'arbitrage B** : le mécanisme sert le relecteur seul ; l'extension est prévue, pas active (lecture 11 et « Ce que les travaux suivants doivent savoir »).

### Ce qui est fait, fichier par fichier

**Mes fichiers (nouveaux)**
- **`jeu/src/base/migrations/0009-demonstration.sql`** :
  - le lien de relecture, une sorte nouvelle de lien (`relecture`), sans cercle ni invitant, que la base ne lie jamais (contrainte) : il resert. Le porteur seul le fabrique, le voit et le retire (règles du propriétaire). Le ménage l'efface à son échéance ;
  - les deux marques : `demonstration_cercle` (avec l'heure de naissance) et `demonstration_joueur` (le rang du personnage) ;
  - `demonstration_naitre` : la naissance, seulement pour un joueur provisoire dont le défi en cours porte ce lien, encore valable. Un verrou empêche deux naissances pour un même joueur (un renvoi) ;
  - `demonstration_repondre` : une réponse inventée, seulement pour un joueur marqué, à un texte d'entrée ou à un texte du jour déjà ouvert ;
  - `demonstration_a_repondre` : qui n'a pas encore répondu au texte du jour ;
  - l'exclusion des totaux : `totaux_refuses` (0003) est remplacée. Qui est dans un cercle de démonstration, ou en train d'y entrer, compte comme un refus ;
  - le rangement (`demonstration_ranger`, deux déclencheurs) : à la dernière vraie personne partie, le cercle part avec son histoire, et ses joueurs inventés avec leurs réponses et leurs accords ;
  - `cloison_etat_lien` (0007) et `cloison_reprendre_le_lien` (0008) sont remplacées, avec le même corps plus le lien de relecture (lectures 9 et 11).
- **`jeu/src/serveur/demonstration.ts`** :
  - les quatre membres inventés et leur tirage fixe (Game design, plus bas) ;
  - la naissance, appelée par la première réponse ;
  - `estUnCercleDeDemonstration` ;
  - le module du matin : les réponses du jour, et le départ des relecteurs à 30 jours ;
  - `effacerLesRelecteurs`, partagé avec l'outil ;
  - le réglage `DEMONSTRATION_POUR_UN_COMPTE = false` (l'arbitrage B, non actif).
- **`jeu/outils/lien-relecture.ts`** : les trois gestes du porteur. `node outils/lien-relecture.ts` fabrique un lien de 30 jours, affiché une fois ; `--retirer` retire tous les liens ; `--effacer` efface, après une relecture, les comptes des relecteurs, et leurs cercles partent avec eux. L'outil ne montre que le lien ou des nombres (P-42).
- **`jeu/src/serveur/pages.ts`** : les trois pages, faites une fois au démarrage, et leurs fichiers.
  - Les règles : la règle de chargement stricte ; un script et un échange pour la page d'invitation seulement ; aucun cookie ; `GET` et `HEAD`.
  - `/confidentialite` en ligne sans ses trois blancs : 503 neutre, comme `GET /api/droits`.
  - Le réglage `LIEN_TESTFLIGHT`.
- **`jeu/pages/pages.css`** : La Tablée en une colonne, en clair et en sombre, avec les polices du serveur, des boutons de 48 px et des liens de 44 px.
- **`jeu/pages/invitation.js`** : le seul script des pages.
  - Il montre les trois gestes sur un iPhone, N2 ailleurs.
  - Il envoie `POST /api/compteur { sorte }`, sans cookie.
  - Il ne lit jamais l'adresse de la page, donc jamais le jeton.
- **`jeu/public/textes/pages.js`** : les mots de N1 en page web, de N2 en page web, de la page d'invitation et de l'aperçu. Une famille nouvelle, gardien 2-10. N6 n'y est pas : la page prend `REGLAGES.n6` de 2-9 (lecture 15).
- **`jeu/src/serveur/routes/web.ts`** : `POST /api/compteur`. Liste fermée, compteur du jour de jeu ; avec une session, la base écarte le refus des mesures et la démonstration.
- **Tests** (71 nouveaux) :
  - `tests/socle/demonstration.test.ts` : 16 tests, joués dans les deux modes de la base, soit 32 ;
  - `tests/socle/demonstration-sans-base.test.ts` : 6 ;
  - `tests/socle/pages-sans-base.test.ts` : 7 ; il entre dans le script `build` de l'hébergeur ;
  - `tests/socle/web.test.ts` : 5 ;
  - `tests/navigateur/pages-web.test.ts` : 17, dans Chromium ;
  - `tests/navigateur/demonstration.test.ts` : 4, dans Chromium.

**Le cercle de démonstration, tel qu'il se joue (Game design)**
- Le relecteur ouvre le lien. Il voit le premier texte et « Défi de Camille ». Il accepte la carte. Rien n'est écrit avant sa première réponse (P-29).
- À sa première réponse naît « Cercle de démonstration » : Camille (qui a créé le cercle et l'invite), Sacha, Alex, Morgan. Tous sont arrivés à l'ouverture du texte de la veille, avec leurs réponses d'entrée, au texte de la veille et au texte du jour (arbitrage A). Le défi continue sur un lien ordinaire de Camille, déjà lié à lui.
- Il finit le défi et crée son compte avec Apple. Il entre comme tout invité, en cinquième membre : le cercle est lancé, sans annonce d'arrivée.
- Le jour même, sa manche a trois cartes. Les quatre membres inventés lui sont proposés ; lui ne l'est pas, puisqu'il est arrivé après la fermeture. À 18h, l'avis du cercle s'affiche, avec quatre réponses.
- Chaque matin, les quatre répondent au texte du jour. Ils ne devinent pas.
- Ce qui rend la partie jouable :
  - prénoms épicènes (D-011) ;
  - sur chaque tension, deux penchent d'un côté et deux de l'autre. Camille et Sacha s'opposent partout, Alex et Morgan aussi : le côté d'une carte ne suffit jamais à nommer son auteur ;
  - quatre façons de répondre, qui se reconnaissent d'un jour à l'autre. Camille tranche (souvent « Très … »), Sacha reste mesuré (souvent « Neutre », souvent « aucune »), Alex nuance, Morgan varie et va parfois contre son penchant ;
  - chacun a quatre penchants de chaque côté, mêlés autrement : aucun ne dessine la ligne d'un parti (§9).
- Le tirage est fixe : tiré du numéro du cercle et du texte, il redonne la même réponse ; deux cercles ont des réponses différentes.

### Fichiers communs touchés, chaque fois au plus petit
- `src/contrat.ts` : un champ, `EcranInviter.demonstration` (booléen). Le contrat s'enrichit ; aucune route ajoutée.
- `src/serveur/serveur.ts` : `DependancesServeur.pages`, facultatif, et la branche qui sert les pages, à la place laissée aux navigations, avant le 404.
- `src/serveur/principal.ts` : les pages (et la ligne du réglage `LIEN_TESTFLIGHT`), le module du matin passé au planificateur.
- `src/serveur/planificateur.ts` (fichier de 2-8) : un crochet facultatif `demonstration`, dans le créneau du ménage, à part de lui (son échec se retente un quart d'heure plus tard, sans retarder le ménage). 15 lignes.
- `src/serveur/routes/entree.ts` (fichier de 2-2), comme le brief le demandait :
  - `lireLeLien` lit un lien de relecture comme un défi d'invité sur le trio commun, face à Camille ;
  - `POST /api/lien` répond `inconnu` à un compte ;
  - la première réponse fait naître le cercle ;
  - un renvoi concurrent reçoit `deja_repondu`.
- `src/serveur/routes/cercles.ts` (fichier de 2-4), comme le brief le demandait : `POST /api/inviter` répond `introuvable` sur un cercle marqué, et `POST /api/inviter/voir` dit `demonstration`.
- `public/ecrans/cercles.js` (fichier de 2-4) : l'écran Inviter d'un cercle de démonstration. Il montre le mot `cercles.inviter.demonstration` et « Retour », sans « Envoyer une invitation ».
- `public/textes.js` : la famille `pages`.
- `src/base/roles.ts` (droits du jeu et du ménage), `src/base/carte.ts` (les deux tables, la durée du lien de relecture), `src/base/LISEZMOI.md` (la migration 0009).
- `CONTRAT.md` : 2.6, 2.14 et 2.16 (« Construit à l'étape 2, travail 2-10 »), partie 9 point 3. `DECISIONS-TECHNIQUES.md` : 1.12, 1.16 et 1.17 (`LIEN_TESTFLIGHT`).
- Tests d'autres travaux, adaptés au plus petit :
  - `tests/interface/textes.test.ts` : la liste des familles ;
  - `demonstration: false` dans `tests/socle/cercles.test.ts`, `tests/navigateur/cercles.test.ts` et `tests/navigateur/repondre.test.ts`.
- **Numéro de migration : 0009** (le suivant libre ; 2-9 a pris 0010 après lui).
- `journal.ts` : non touché. Les routes `GET /`, `GET /confidentialite`, `GET /invitation` et `GET (fichier)` y étaient déjà.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ». Il décrit le lot provisoire de Contenu, sans effet sur le contrôle du code.
- `IGNORER_HORAIRES=oui npm test`, avec la base d'essai : **793 tests, 789 réussis, 4 échecs**. Les 4 échecs sont 2 tests de 2-3 (`tests/socle/compte.test.ts`, n° 3 et 14), joués dans les deux modes. Ils ne viennent pas de ce travail :
  - ils échouent de même sur un arbre propre du dernier commit (80ac426), sans migration 0009 ni aucune ligne de 2-10 (vérifié dans une copie de travail séparée) ;
  - ce commit change, dans `routes/cercles.ts`, la règle de l'annonce d'arrivée : elle ne part plus pour le troisième membre (correction de Game design). Les tests de 2-3 attendent encore l'ancienne règle ;
  - le rapport de 2-9 les attribue « très probablement » à 2-10 : c'est inexact.
- Tous les tests de ce travail passent : 32, 6, 7, 5, 17 et 4.
- Non joués ici : la passe WebKit (elle demande macOS) et l'iPhone.

### Les `A_ECRIRE` restants (mots d'UX, `public/textes/pages.js`)
- `pages.horsIphone.ouvrir` : la deuxième phrase de N2 en page web. Celle de l'annexe dit encore « Ouvre ce lien dessus, dans Safari ».
- `pages.sansApplication.titre`, `.testflight`, `.boutonTestflight`, `.elenchos`, `.boutonElenchos`, `.revenir` : la page d'invitation sans l'application (titre, trois gestes, deux boutons).
- `cercles.inviter.demonstration` (famille de 2-4), branché ici : l'écran Inviter d'un cercle de démonstration.
- Ceux de N6 (`REGLAGES.n6.miseEnFormeUX`, `.indisponible`) sont à 2-9.
- Également des mots à l'écran, mais des données du serveur, proposés par Game design : les prénoms (Camille, Sacha, Alex, Morgan) et le nom du cercle (« Cercle de démonstration »). À relire par UX.

### Lectures tranchées en construisant, à faire relire
1. **Le lien de relecture est une ligne d'`invitation`, de sorte `relecture`**, et non une table à part. Le défi en cours (0007) désigne un lien par son empreinte ; ainsi la carte, l'état et le défi de 2-2 marchent tels quels. Une contrainte interdit à la base de le lier jamais.
2. **La naissance crée un lien ordinaire de Camille, déjà lié au relecteur.** Toute la suite (compte, entrée, défi, Rejoindre, cloisonnement) est celle d'un invité, sans une ligne de plus chez 2-3 ni chez 2-4.
3. **L'arbitrage A, appliqué en attendant sa ratification.** Les membres arrivent à l'ouverture du texte de la veille (18h l'avant-veille), à une minute d'écart. Ils répondent dès la naissance au texte de la veille et à celui du jour.
4. **Avant la naissance, l'invitant montré est Camille**, sous un numéro sans aucun sens (`00000000-…`) : le membre n'existe pas encore. Après, c'est le vrai membre, avec le même visage.
5. **Le module du matin tourne dans le créneau du ménage**, de 4h à 17h30, et non « avant 17h » comme l'écrivait le plan. Il n'écrit que le texte du jour, jamais une réponse tardive à un texte fermé. Si le serveur est arrêté toute la journée, le lendemain n'a rien à deviner.
6. **Les membres inventés ne devinent pas.** Le relecteur n'est donc jamais deviné : pas de « Mystère » pour lui. Et leurs réponses, écrites hors de la route Répondre, ne comptent pas pour Le Fidèle. Sans effet sur une relecture d'un ou deux jours.
7. **L'exclusion des totaux porte sur la personne** : qui est membre d'un cercle de démonstration, ou en train d'y entrer, n'apporte à aucun total. S'il crée aussi un vrai cercle, ses gestes n'y comptent pas non plus. C'est plus large que « rien d'un cercle marqué » (P-19 a), jamais moins. Exception sans personne : les visites de la page d'invitation ne lisent pas le jeton. Un relecteur qui ouvre le lien hors de l'application compte donc une visite.
8. **Le compte du relecteur part de lui-même 30 jours après la naissance de son cercle** (le module du matin), en plus de l'outil. P-19 a dit « au plus 30 jours » : l'automatique le tient même si le porteur oublie.
9. **Le rangement suit la dernière vraie personne**, quel que soit son départ : « Tout effacer », « Effacer mes réponses », le joueur provisoire effacé à 7 jours, l'outil, ou plus tard « Quitter ».
10. **Un compte qui ouvre le lien de relecture reçoit `inconnu`**, sauf s'il est déjà dans un cercle de démonstration : il reçoit alors `deja_membre` de ce cercle (N12). C'est le cas du relecteur qui retouche le lien.
11. **La fusion ne passe jamais le lien d'un cercle de démonstration** à un compte qui existait déjà. Exemple : un compte existant relève le défi déconnecté, puis se connecte. Il retrouve son compte sans entrer dans le cercle, et le cercle né pour rien part. Sans cela, l'arbitrage B serait actif par cette porte. C'est un remplacement de la fonction de 2-3 (0008), à dire à 2-3.
12. **Les membres, leurs penchants, leurs styles et le nom du cercle** : proposés par Game design (plus haut).
13. **Quels textes, réglable sans choisir.** Le module prend le texte de la veille et celui du jour dans le calendrier du serveur, quel qu'il soit. Les trois voies de `plan-etape2.md`, partie 11, se règlent donc hors d'ici :
    - (a) un petit lot à part, mis en ligne comme lot jusqu'aux amis ;
    - (b) le vrai lot, avec un calendrier qui repartira de zéro ;
    - (c) le vrai lot, avec un calendrier qui continue.

    Le choix passe par le lot et `PREMIER_JOUR` (2-1). Pour (a) et (b), il faudra en plus une remise à zéro à l'arrivée des amis (2-18 ou l'équipe), puisque C30 refuse de déplacer un texte ouvert. Dit franchement : faire coexister un calendrier à part pour les seuls cercles de démonstration, pendant que les amis jouent le vrai, n'est pas construit. Cela toucherait la lecture des textes de 2-5, 2-6 et 2-7. Sans texte la veille, le cercle naît sans rien à deviner ce jour-là.
14. **Les pages.**
    - N1 en page web n'a pas le bouton « J'ai déjà un compte » : sur le web, on ne joue plus. Le lien vers « Qui, durée, droits » le remplace (CONTRAT 2.14).
    - Les balises d'aperçu reprennent les mots de N1.
    - Les deux boutons de la page d'invitation mènent à TestFlight dans l'App Store, puis au lien public (`LIEN_TESTFLIGHT`). Sans lui, le second bouton n'apparaît pas.
    - L'adresse de TestFlight dans l'App Store (`id899247664`) est écrite de mémoire : à vérifier sur un iPhone.
    - Le HTML est fait par le serveur, et non écrit en fichiers dans `pages/` : les blancs de N6 et les mots de l'application y entrent sans double source.
15. **N6 n'a qu'une source.** J'avais d'abord recopié le texte de l'annexe. 2-9 l'a ensuite complété avec Juridique dans `REGLAGES.n6`. `/confidentialite` publie désormais ce texte-là, en entier et dans son ordre (testé), et ma copie est retirée.
16. **Le compteur d'une visite va au jour de jeu**, comme les autres compteurs du jeu.
17. **L'écran Inviter d'un cercle de démonstration** : un seul geste, « Retour », sans « Plus tard » ni « Chaque lien ne sert qu'une fois ».

### Ce que les travaux suivants doivent savoir
- **2-12 et le dossier d'Apple** :
  - fabriquer le lien avec `node outils/lien-relecture.ts`, chez l'hébergeur, et le coller dans les notes de relecture ;
  - les mots `A_ECRIRE` des pages doivent être écrits : la fabrication pour TestFlight les refuse, comme les autres ;
  - les trois blancs de N6 doivent être réglés : vérifier que `GET /confidentialite` répond 200 en ligne ;
  - `LIEN_TESTFLIGHT` se règle après l'accord d'Apple ;
  - après la relecture, `node outils/lien-relecture.ts --effacer`.
- **Le pas-à-pas du porteur** : ces gestes de l'outil, et le réglage `LIEN_TESTFLIGHT`.
- **L'orchestrateur, après ratification de A** : mettre à jour P-19 a et la ligne « Cercle de démonstration » de `donnees.md`. CONTRAT 2.16 et DECISIONS-TECHNIQUES 1.16 disent déjà ce qui est construit.
- **Pour activer B, s'il est ratifié** (rien n'est fait). Il faudrait :
  1. passer `DEMONSTRATION_POUR_UN_COMPTE` à vrai ;
  2. accepter un lien de relecture dans le défi d'un joueur inscrit (`POST /api/entree/repondre`, branche « premier texte »), et faire naître le cercle pour un compte. Cela demande une migration : `demonstration_naitre` n'accepte qu'un joueur provisoire ;
  3. revoir l'exclusion de la fusion (lecture 11) ;
  4. épargner le compte du porteur de l'effacement à 30 jours, et l'effacer le jour du premier lien de créateur. Il faut pour cela une marque de plus sur `demonstration_cercle`, et un geste dans `outils/lien-createur.ts`.

  L'exclusion des totaux tient déjà.
- **2-3** : `tests/socle/compte.test.ts` (n° 3 et 14) attend l'ancienne règle de l'annonce d'arrivée. Et `cloison_reprendre_le_lien` est remplacée par 0009 (lecture 11).
- **2-9** : `/confidentialite` lit `REGLAGES.n6` sous la forme `{ titre, enBref[], sections[{ titre, lignes[] }], miseEnFormeUX }`. Si cette forme change, le serveur refuse de démarrer, et `tests/socle/pages-sans-base.test.ts` le dit.
- **2-8** : le crochet `demonstration` du planificateur, et l'endroit où il est appelé.
- **Le futur rapport des totaux** (tiré des tables de joueurs) doit écarter les marques `demonstration_cercle` et `demonstration_joueur` (LISEZMOI).

### Décisions antérieures touchées
- **Aucune décision du porteur n'est modifiée.**
- Le travail applique D-065, point 3 (ratifiée par D-069), P-19 a, CONTRAT 2.14 et 2.16.
- Il applique l'arbitrage A de l'équipe, en attendant sa ratification (aucune décision du porteur touchée).
- L'arbitrage B n'est pas activé (D-068 inchangée : le compte du porteur n'entre pas dans un cercle de démonstration).
- Précisé sans décision touchée : « avant 17h » devient le créneau du ménage (lecture 5) ; l'exclusion des totaux porte sur la personne (lecture 7).

### Limites et doutes
- **Ce code n'est relu que par des modèles**, et il mêle des données inventées à la base réelle, bornées par les marques (CONTRAT, partie 10).
- **Rien n'est prouvé sur un iPhone.** Les points à y vérifier :
  - le lien universel de relecture ouvre l'application ;
  - la page d'invitation dans Safari ;
  - l'aperçu dans Messages ;
  - l'adresse de TestFlight dans l'App Store.
- **Les membres inventés ne devinent pas** : un relecteur qui jouerait une semaine verrait des titres du dimanche pauvres.
- **À observer avec de vraies personnes** : si le relecteur comprend en une séance qu'il joue avec des proches inventés (le nom du cercle le dit ; les notes de relecture doivent le dire aussi), et le rythme de 18h.
- Les captures des pages, pour juger le rendu : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/2-10/captures/`.
