# Lot 7 serveur, cinquième tour : la restauration gardée

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- **Le dernier geste de la restauration est gardé quatre fois.** Il ne marche que sous le module du ménage. Il refuse une liste « en service » vide, sauf demande expresse. Il n'efface que la liste qu'un passage à blanc a d'abord rendue. Et il ne vise que les cercles qui avaient un membre dans la copie. Chaque garde a son test et sa contre-épreuve.
- **Les Réglages disent si la nouvelle carte attend.** Le champ `carteRefusee` de `GET /api/reglages` suit la règle du filtre dans les quatre cas, test à l'appui.
- **Le reste est du texte** : la phrase technique de 2.3, l'annonce bornée à 7 jours (2.3 et 2.4), deux ajouts en 6.4. Les quatre tests du message d'arrivée sont maintenant indépendants.
- **Migration : non.** Aucun fichier de `src/base/migrations/` ne change ce tour-ci. L'empreinte de `0015-departs.sql` reste celle du quatrième tour.
- Socle entier sur la tête `272bd16` : 853 sur 853, dans les deux modes.

## 1. Les commits, après `d9a91ab`

| Commit | Sujet | Socle |
|---|---|---|
| `cb366bb` | Restauration : le dernier geste gardé (constat 1) | instantané CA : 849/849 |
| `9232234` | Contrat 2.3 : la phrase technique de la marque (constat 3) | texte seul ; couvert par DA |
| `2c9eea5` | Contrat 2.3 et 2.4 : l'annonce au plus 7 jours après la liaison du lien (constat 2) | texte et commentaires ; couvert par DA |
| `ce87c66` | 6.4 : les signes de la panne, et l'ancien serveur seul (constat 4) | texte seul ; couvert par DA |
| `24c421b` | Réglages : `carteRefusee` | instantané DA : 853/853 |
| `0d791fd` | Tests du message d'arrivée : quatre tests indépendants | instantané EA : 853/853 |
| `272bd16` | Restauration : la vérification du geste 4 suit la liste des cercles habités | instantané FA, sur la tête : 853/853 |

Chaque commit est vérifié seul, sur son propre arbre : tsc = 0, tsc de l'interface = 0, `controle` = 0, build = 0 avec 202 tests sans base.

## 2. Constat 1 : la restauration gardée

**Ce qui change** (`src/serveur/restauration.ts`) :
- `exigerLeMenage` lit `module_courant()`, la fonction même dont se servent les règles. Sous un autre module que le ménage, elle lève une erreur. Elle garde les deux lectures et les deux temps du dernier geste.
- `lireLesCerclesEnService(menage)` est gardée ainsi. Sous le propriétaire, le jeu, les comptes, l'envoi ou les mesures, elle lève une erreur, dans les deux modes. Le cas de la revue (une liste vide, sans erreur) ne peut plus arriver.
- **Nouveau, l'option de la revue** : `lireLesCerclesHabites(menage)`. Elle se lit aussitôt la copie restaurée, avant tout rejeu, et rend les cercles qui ont au moins un membre. Le dernier geste ne vise qu'eux. L'interrupteur étant éteint, un cercle déjà vide dans la copie n'a pas pu être effacé en service depuis. Une liste « en service » fausse ne peut donc plus le faire effacer : « Témoin » est à l'abri même si la liste du geste 1 est perdue.
- **Nouveau, le passage à blanc** : `viserLesCerclesDisparus(menage, { enService, habites })`, en lecture seule. Il rend les numéros visés : vides maintenant, absents de `enService`, présents dans `habites`.
- `effacerLesCerclesDisparus(menage, { enService, habites, confirmes }, instant)` refait ce calcul dans sa transaction. Si les cercles visés ne sont pas exactement `confirmes`, il lève une erreur et n'efface rien.
- Une liste `enService` vide est refusée par les deux temps, sauf avec `enServiceVide: true`, la demande expresse (une base en service sans aucun cercle).

**Le LISEZMOI** (« Restaurer une sauvegarde ») :
- un pas 0 : couper le jeu par le lien de la coupure avant le geste 1, et le laisser coupé jusqu'après le geste 4. La raison est la remarque 1 de la revue : deux lectures, deux rôles, deux instants. Jeu coupé, aucun échange ne passe, et le planificateur est arrêté, ménage compris ;
- au geste 1 : « Si une de ces lectures n'a pas pu être faite, on ne lance pas le dernier geste du 3 » ;
- au geste 2 : la lecture des cercles habités, avant tout rejeu ;
- au geste 3 : les deux temps, le passage à blanc puis la confirmation ;
- au geste 4 (commit `272bd16`) : la vérification cherche les cercles vides absents de la liste 1 **et** présents dans la liste 2. Un nouveau passage à blanc ne rend rien. Les deux listes sont effacées ensuite.

**Les tests** (`tests/socle/quitter.test.ts`) :
- Le test d'Eve et Quentin suit les nouveaux gestes. Les cercles habités sont lus après la restauration. Le passage à blanc rend « Atelier » seul et n'efface rien. Le geste confirmé l'efface, et « Témoin », vide mais en service, reste. Rejoué, plus rien n'est visé.
- Nouveau bloc indépendant, « La garde du dernier geste de la restauration », 4 tests × 2 modes, sans sauvegarde. Chaque test fait ses propres cercles et les vide à la main, comme le feraient les rejeux.
  1. Sous chacun des cinq autres modules, les deux lectures et les deux temps lèvent une erreur. Rien n'est effacé.
  2. Une liste « en service » vide est refusée par les deux temps, et « Témoin » reste. Avec la demande expresse, le passage à blanc vise ce que la liste vide désigne.
  3. Trois confirmations fausses (vide, une de trop, une autre) sont refusées, sans rien effacer. La bonne liste efface le seul cercle visé.
  4. Un cercle déjà vide dans la copie, absent d'une liste fausse, n'est pas visé et reste.

**Une limite.** Si l'opérateur lit les cercles habités après les rejeux, au lieu d'avant, « Atelier » n'est plus dans la liste et revient vide. C'est le côté prudent : rien n'est effacé à tort, et la vérification du geste 4 le montre.

## 3. Constat 3 : la phrase technique de 2.3

Elle vient juste après les phrases de Juridique, qui ne changent pas :

> Pour la route : la marque posée, ou déjà là, elle répond `{ note: true }` ; dans tous ces cas sauf le dernier, et quand `cercle` n'est pas null, elle répond `introuvable` ; l'écran n'en fait rien.

Je l'ai vérifiée sur le geste `carte` de `src/serveur/routes/reglages.ts` :
- `introuvable` si `cercle` n'est pas null, ou si la session n'est pas un compte (le joueur provisoire) ;
- `introuvable` sans accord antérieur, ou si l'accord est à jour ;
- `{ note: true }` sinon, la marque posée ou déjà là ;
- sans session, `non_connecte`, rendu avant le geste.

« Ces cas » sont ceux des phrases de Juridique : accord à jour, sans accord antérieur, joueur provisoire, sans session (le dernier). L'écran n'envoie pas encore cette marque : la phrase fixe ce qu'il fera de la réponse. À valider par Cohérence.

## 4. Constat 2, la suite : l'annonce passé 7 jours

**Ce qui est fait** (le comportement ne change pas) :
- En 2.3, la phrase de Juridique sur l'annonce est remplacée par sa nouvelle phrase, mot pour mot (question 2 de son rapport). Juste après vient la note demandée : « (Limite à confirmer par le porteur : Game design propose de garder l'annonce sans le score au-delà de 7 jours.) »
- En 2.4, « au plus tard 7 jours après la création du compte » devient « au plus tard 7 jours après la liaison du lien ».
- Deux commentaires suivent : `envoyer` dans `routes/cercles.ts`, et l'en-tête du second bloc de `carte-refusee.test.ts`.

**Ce que j'ai lu sur `lie_le`.** La liaison du lien est bien son moment.
- `lie_le` est écrit par `lier` (`src/serveur/routes/entree.ts`), dans la transaction de la **première réponse du défi**, celle qui lie le lien au joueur. Le score naît là, à 0.
- **Un joueur provisoire** : à sa première réponse, avant tout compte.
- **Un joueur déjà inscrit qui passe par Rejoindre** : à la première réponse du défi de ce nouveau lien (le cas `premier`), avant d'entrer dans le cercle par Rejoindre.
- **Ensuite, `lie_le` n'est jamais réécrit.**
  - La fusion d'un joueur provisoire dans un compte (`cloison_reprendre_le_lien`) ne change que `invite_joueur_id`.
  - Seul le départ (migration des départs) le vide.
  - Seule exception : le lien d'un cercle de démonstration naît déjà lié.
- **L'entrée dans le cercle se fait elle aussi dans les 7 jours de la liaison.** La création du compte (`lienLie`) et Rejoindre (`defiARejoindre`, `src/serveur/routes/compte.ts`) lisent `lie_le > maintenant − 7 jours`.
- La fenêtre de l'annonce, pour l'invitant, vaut donc 7 jours moins le temps entre la première réponse et l'entrée. L'exemple de Juridique est juste : un compte créé au sixième jour laisse un jour.

**L'option de Game design, estimée, rien construit.** L'option : passé 7 jours, l'annonce reste sans le score, avec le texte de `MESSAGES_ARRIVEE`, et le miroir suit.

1. **Ce qu'il faudrait garder en base, et jusqu'à quand.**
   - L'arrivée elle-même y est déjà. Le lien lié (qui a invité, qui est entré, dans quel cercle) reste tant que les deux sont là : le ménage n'efface que les liens jamais liés ou de créateur.
   - Manque une marque « annonce pas encore vue » qui survive au score : une colonne du lien, ou une petite table d'une ligne par lien.
   - Il faudrait aussi garder plus longtemps la ligne du miroir. Elle contient `trouves`, combien des trois réponses de l'invité l'invitant a trouvées : une donnée tirée des réponses de l'invité.
   - **Jusqu'à quand** : que l'invitant ait vu l'annonce, ou que l'un des deux parte ou efface tout ; avec une borne dure, à fixer par Juridique.
   - **Un désaccord à voir.** Juridique a écarté cette piste dans son rapport (« Garder une annonce sans score : une donnée nouvelle, alors que le cercle montre déjà l'arrivée »).
2. **Le miroir dépend du score aujourd'hui, de trois façons.**
   - Le déclencheur `miroir_apres_score` (migration 0006) efface la ligne du miroir dès que le score s'efface, quelle qu'en soit la cause. Les causes : l'annonce vue, le ménage au septième jour, l'entrée d'un troisième membre (pour son propre lien), le départ ou l'effacement de l'invité.
   - `miroirEnCours` (`routes/cercles.ts`) exige `score_entree IS NOT NULL`.
   - `annonces()` exige le score, et tire `aDeviner` de la ligne du miroir.
   - **Pour qu'il n'en dépende plus** :
     - une nouvelle migration qui remplace la fonction du déclencheur, la 0006 ne pouvant pas changer. Le ménage du septième jour n'emporterait plus le miroir ; « annonce vue », le départ et l'effacement l'effaceraient eux-mêmes ;
     - `miroirEnCours` sans la condition sur le score ;
     - `annonces()` qui lit la nouvelle marque et choisit le texte : avec score, celui de D-011 ; sans, `messageArrivee`.
3. **Le coût, et le risque.**
   - **Fichiers** : environ dix côté serveur.
     - Code et base : une migration nouvelle, `roles.ts`, `routes/cercles.ts`, `menage.ts` (une échéance si la marque est bornée), `effacement.ts` et `carte.ts` (la carte des données), `emporter.ts`. Plus la fonction de départ, qui vide le lien et devrait aussi vider la marque, dans la nouvelle migration.
     - Textes : `CONTRAT.md` 2.4 et 2.7, LISEZMOI, DECISIONS-TECHNIQUES.
     - Peut-être une phrase de « Qui, durée, droits », qui n'est pas au serveur.
   - **Tests** : environ huit nouveaux, dans les deux modes : l'annonce sans score au huitième jour, le miroir jouable, l'annonce vue, chacun des deux qui part ou efface tout, la borne, le fichier « Emporter ». Environ trois à réécrire, dont `cercles.test.ts`, « le miroir part au ménage avec le score, 7 jours après la liaison du lien », qui s'inverserait.
   - **Risque : moyen à élevé.**
     - Un déclencheur en droits de propriétaire.
     - Les règles d'une table nouvelle, dans les deux modes.
     - Quatre chemins d'effacement : chacun est un endroit où une donnée de l'invité pourrait survivre à ce que disent les textes.
     - Une table de plus pour la consigne « l'ancien code ne démarre jamais après le nouveau » (6.4).
     - Un numéro de migration de plus, qui croise ceux du lot 3.
   - Ordre de grandeur : une journée de travail avec les revues. Je ne le recommande pas avant la sortie, mais c'est au porteur de trancher.
4. **Un troisième membre arrive pendant ces 7 jours : le miroir est-il encore proposé à l'invitant ?** Oui, d'après le code.
   - `noter` n'efface que le score du troisième.
   - Le score et la ligne du miroir de la deuxième, Marie, restent.
   - `annonces()` garde son annonce : un seul membre, le créateur, était là avant elle.
   - `miroirEnCours` ne regarde pas le nombre de membres.
   - Thomas voit donc encore « À ton tour de deviner Marie » et peut jouer le miroir après l'arrivée de Hugo. Cela dure jusqu'à ce qu'il voie l'annonce, ou 7 jours après la liaison du lien de Marie.
   - C'est testé pour l'annonce (`cercles.test.ts`, « le troisième membre lance le cercle » : « Thomas n'a que celle de Marie »), pas pour le miroir lui-même dans ce cas.
   - Le code lit « quand ils sont deux » (D-006) comme « né quand ils sont deux », pas « jouable tant qu'ils sont deux ». À confirmer par Game design. Je n'ai rien changé.

## 5. Constat 4 : 6.4, deux ajouts seulement

Dans `jeu/DECISIONS-TECHNIQUES.md`, la note de mise en ligne n'étant pas touchée :
- **Les signes de la panne**, au journal du serveur, tous avec `42501`, relevés dans l'essai du quatrième tour :
  - `{"evenement":"erreur","detail":"envoi interrompu","erreur":"42501"}`, à chaque tour de 18h (Apple et web) et à chaque entrée qui devait envoyer un message d'arrivée. Lu dans `planificateur.ts` et dans `envoyer` ;
  - des erreurs 500 sur « Quitter » (`"route":"POST /api/cercle/quitter","statut":500`), sur « Tout effacer », précédée de `{"evenement":"effacement","erreur":"42501"}`, et sur « Emporter mes données » ;
  - le ménage en échec, chaque jour : `{"evenement":"menage","erreur":"42501"}`, sans ses lignes habituelles.
- **L'ancien serveur seul, après un retour arrière**, ne connaît pas les deux filtres :
  - il envoie le message de 18h à qui a vu la nouvelle carte sans l'accepter et à qui n'a plus de cercle ;
  - il envoie le message d'arrivée à qui a vu la nouvelle carte sans l'accepter.

## 6. La ligne des Réglages : `carteRefusee`

**Où : `GET /api/reglages`, champ `carteRefusee`, au premier niveau de `Reglages`.**

Pourquoi là et pas dans l'état :
- La ligne vit sur l'écran des Réglages, qui lit son état à cette route quand il s'ouvre. D'après UX, elle ne se voit que dans les Réglages ouverts depuis le refus de la carte.
- La valeur ne change qu'avec la marque, posée par l'écran de la carte avant qu'on puisse ouvrir ces Réglages, ou avec l'accord. Une lecture à l'ouverture suffit.
- `GET /api/etat` est lu à chaque écran et à chaque retour. Y mettre le champ ajouterait une requête à l'échange le plus fréquent, pour une ligne vue sur un seul écran, dans un cas rare.
- L'état porte déjà `accordAJour`. Un second booléen voisin s'y confondrait. Un accord périmé sans marque laisse partir les messages : la ligne ne doit pas s'afficher.

Pourquoi au premier niveau, et pas dans `message` :
- Après un toucher sur la bascule, l'écran remplace l'objet `message` (`public/ecrans/reglages.js`, l. 216 : `{ ...r, message: { actif } }`). Le champ s'y perdrait, alors que la copie de premier niveau le garde.

Pourquoi facultatif dans le type :
- Ce serveur l'envoie toujours.
- Absent, il se lit faux. C'est exactement l'ancien serveur, qui ne retient aucun message.
- Un champ obligatoire aurait aussi forcé à retoucher onze faux `Reglages` des tests du navigateur et des outils de captures, qui ne sont pas à moi.

**Le calcul** (`src/serveur/routes/reglages.ts`) :
- sous le module du jeu, au nom du joueur, sur ses seules lignes : sa marque `vu` « carte » existe, et `accordAJour` est faux à l'instant de la lecture ;
- `accordAJour` est la même requête que la seconde moitié de `cloison_carte_refusee` (même borne `donne_le <= instant`, même `coalesce(max(version), 0)`) ;
- je n'ai pas donné la fonction au module du jeu : elle prend un joueur en paramètre, et le jeu pourrait alors interroger sur un autre joueur.

**Écrit dans `CONTRAT.md`**, 2.12, et dans le type (`src/contrat.ts`).

**Le test** (`carte-refusee.test.ts`, troisième bloc, 2 tests × 2 modes) :
- pour Wes, Xena, Yann et Zoe, il compare trois choses : `GET /api/reglages`, la règle attendue (marque et pas à jour), et `cloison_carte_refusee` appelée sous le module de l'envoi au même instant. Résultat : vrai pour le seul cas « marque, accord périmé » ;
- le cas « marque et accord à jour » ne naît pas par les routes (l'accord efface la marque, et la route n'en pose pas sur un accord à jour). Il est posé à la main pour essayer la règle ;
- contre-épreuves : calculé sur l'accord seul, Yann passe à vrai ; sur la marque seule, Xena passe à vrai. Les deux échouent, dans les deux modes ;
- la liste fermée des clés de `Reglages` (`tests/socle/reglages.test.ts`) prend la nouvelle clé, et le test de la réponse complète l'attend à `false`.

**La route de la marque supporte-t-elle d'être appelée plusieurs fois ? Oui, sans dégât.**
- Elle prend le verrou « carte: » du joueur, puis `INSERT … ON CONFLICT DO NOTHING` sur l'index unique `vu_une_fois`.
- Rejouée, elle répond `{ note: true }` et laisse une seule ligne. Nouveau test : trois appels à la fois puis un quatrième, une seule ligne, `{ note: true }` à chaque fois. Contre-épreuve : sans `ON CONFLICT`, ce test échoue.
- Chaque appel coûte une transaction courte : le verrou, deux lectures, une insertion qui ne fait rien.
- Accord à jour : `introuvable`, rien d'écrit.

## 7. Les quatre tests du message d'arrivée, indépendants

- Chaque test a ses propres invitants, cercles et invités : six cercles, tous faits avant la nouvelle carte.
- Chacun règle l'horloge dont il a besoin, et ne lit que les messages de ses invitants, envoyés et rangés.
- Le test de l'accord, qui lisait le premier, a sa propre scène : Eva voit la carte, Finn entre, Eva accepte. Il vérifie en plus qu'aucun message n'est parti vers Eva, ni par Apple ni par le web.
- **Preuves** :
  - chacun passe seul, dans les deux modes ;
  - les quatre passent dans l'ordre inverse, essayé sur une copie retournée du fichier, effacée ensuite ;
  - les contre-épreuves du quatrième tour mordent toujours :
    - sans le filtre d'Apple : Apple, l'accord et la course échouent ;
    - sans celui du web : le web, l'accord et la course échouent ;
    - l'accord qui efface les annonces : le test de l'accord échoue.

## 8. Vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | 0 et 0 à chaque commit |
| `npm run -s controle` (dans un fichier, jamais par `tail`) | 0 à chaque commit |
| `npm run -s build` | 0, 202 tests sans base, à chaque commit |
| Chaque commit seul, sur son propre arbre | les sept : tsc 0, interface 0, controle 0, build 0 (202) |
| Socle entier, deux modes, base jetable (port 55107) | CA 849/849 ; DA 853/853 ; EA 853/853 ; FA, sur la tête `272bd16` : 853/853 |
| Tests du navigateur | non lancés : `public/` n'est pas touché |

## 9. Contre-épreuves (toutes détectées, dans les deux modes)

| Retiré ou faussé | Test qui échoue |
|---|---|
| la garde du module | « les deux listes ne se lisent que sous le module du ménage… » |
| le refus d'une liste vide | « une liste « en service » vide est refusée… » |
| la comparaison avec la liste confirmée | « le geste n'efface que la liste confirmée… » |
| la condition « habité dans la copie » | « seuls les cercles qui avaient un membre… » (et le test de la liste vide) |
| `carteRefusee` sans la marque | « quatre cas… » (Yann) |
| `carteRefusee` sans l'accord | « quatre cas… » (Xena) |
| la marque sans `ON CONFLICT` | « la marque renvoyée… même plusieurs fois à la fois » |
| le filtre d'Apple / du web / l'accord qui efface les annonces | les tests d'arrivée visés (section 7) |

## 10. Fichiers partagés : chaque ligne changée

- `jeu/CONTRAT.md`
  - l. 189 (2.3) : la phrase technique, ajoutée après les phrases de Juridique. Puis la phrase de Juridique sur l'annonce, remplacée par la sienne, nouvelle, mot pour mot, suivie de la note du porteur.
  - l. 210 (2.4) : « création du compte » devient « liaison du lien ».
  - l. 424 (2.12) : le point final de l'élément `finDuTest` devient « ; ». **l. 425** : l'élément `carteRefusee`, ajouté.
- `jeu/DECISIONS-TECHNIQUES.md`
  - l. 480 à 483 (6.4) : les signes de la panne, ajoutés.
  - l. 486 (6.4, « Après un retour arrière ») : la phrase sur l'ancien serveur seul, ajoutée.
- `src/serveur/routes/index.ts`, `src/serveur/routes.ts`, `tests/navigateur/harnais.ts` : non touchés.

## 11. Non touché

- **Le comportement de l'annonce après 7 jours** : rien n'est gardé de plus (constat 2).
- **`docs/etape-6/sortie/note-mise-en-ligne.md`.**
- **`public/`** : ni écran ni texte ; `reglages.js` et `entree.js` lus seulement.
- **Aucune migration.**
- **Rien de poussé, rien de fusionné, rien de réécrit.** Ni Scalingo, ni les branches de mise en ligne et des pages, ni Apple.
- **La base jetable** est arrêtée et son dossier effacé.

## 12. Décisions touchées

- **Aucune décision du porteur modifiée.**
- **La ligne des Réglages** : décidée par délégation, option recommandée. Le serveur la rend possible ; l'écran reste à faire par Front-end.
- **D-006, la lecture du miroir** après l'arrivée d'un troisième membre : rien changé, question posée à Game design (section 4, point 4).
- **Constat 2** : la limite des 7 jours reste à confirmer par le porteur. La note est dans le contrat.

## 13. Limites et doutes

- `CONTRAT.md` 2.7 dit encore « toujours dans `Etat.annonces` … jusqu'à `POST /api/vu` ». Ce n'est vrai que 7 jours au plus, et 2.4 le dit. Je ne l'ai pas retouché : ce n'était pas demandé. Une parenthèse « (au plus 7 jours, 2.4) » suffirait.
- Le passage à blanc et la confirmation tiennent si le jeu est coupé, comme le dit le LISEZMOI. Si quelque chose change entre les deux, le geste refuse, et il suffit de refaire le passage à blanc.
- L'estimation de l'option de Game design est une lecture du code, sans essai.
