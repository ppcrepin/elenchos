## Rapport 2-6 : Répondre et l'attente de 18h

**État.** Le travail 2-6 est construit, côté serveur et côté écrans, avec ses tests : 16 tests sur une base d'essai, 20 dans Chromium. Je n'ai rien commité. Une autre session a déjà inclus une première version de mes fichiers dans son commit aeb65a5 (« travaux en cours de 2-2, 2-5 et 2-6 inclus, non relus ») ; les tests et quelques retouches sont venus après.

**Ce qui marche dès maintenant, et ce qui attend.** Les trois routes sont montées. `POST /api/repondre` rend le nouvel Aujourd'hui : tant que la ligne de la révélation (2-7) manque, elle répond `introuvable` sans rien écrire, comme `GET /api/aujourdhui` (« jamais un écran à moitié faux »). Mes tests jouent donc la partie Deviner et la ligne de la révélation par des doublures ; tout le reste est le vrai code (2-4 compris).

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/repondre.ts`**
  - `POST /api/repondre/ouvrir` : la première ouverture de l'écran Répondre et son heure (règle 6). Un texte fermé répond `texte_ferme` ; un texte futur, d'entrée ou inconnu, ou un joueur sans cercle, répond `etape_incorrecte`.
  - `POST /api/repondre` :
    - la réponse est chiffrée, une seule, valable dans tous les cercles (règles 3 et 7) ;
    - la réponse en retard est acceptée de 18h00 à 18h10 (18:10:00 exclu) si l'écran s'était affiché avant 18h00. Le serveur appelle le moteur (`reponseAcceptee`), il ne refait pas la règle ;
    - les refus : `deja_repondu`, `texte_ferme`, `accord_requis` (y compris le refus EL034 de la base), `etape_incorrecte` ;
    - elle compte `reponse_en_retard` et `reponse_refusee_apres_18h`, chacun une fois par joueur et par texte ;
    - elle tient Le Fidèle au moment du geste (`compte_semaine.textes_repondus`) ;
    - elle rend `ReponseFaite`, dont la phrase du jour s'il s'agit d'une réponse en retard.
  - `POST /api/duree-raison` : la durée va dans l'histogramme de la semaine du texte. Elle n'est comptée que pour une réponse donnée, une fois, sans joueur ni texte (P-40). Les dix tranches de durée sont proposées (`BORNES_DUREE`).
  - Parties d'Aujourd'hui :
    - `partie` : le texte du jour, et le bandeau de 1.12 ou 5.12 ;
    - `enAttendant` : la phrase du jour (R1, faite par le moteur), le compte à rebours (E1), « Déjà joué » cercle par cercle, par `cloison_ont_repondu`, sans jamais dire qui n'a pas joué.
  - `ceQuiSeRevele` est exporté pour 2-8.
- **`jeu/public/ecrans/repondre.js`** :
  - les écrans 2.3 (1.12, 5.12), 2.4, 2.5 et 1.13 ;
  - le refus après 18h, la réponse prise en retard ;
  - N10 à sa place, au compte à rebours ;
  - une réponse qui ne part pas (N18) : « Pas encore envoyé », le choix figé, puis un seul renvoi automatique, au retour du réseau ou au bout de 15 secondes.
- **`jeu/public/textes/repondre.js`** : la réponse en retard (`mots-etape2.md`, partie 12) et les mots du repère quand il n'y a rien à deviner (partie 14). Aucun `A_ECRIRE` dans ce fichier.
- **Tests** :
  - `jeu/tests/socle/repondre.test.ts` (16 tests), avec un lot inventé (`lotInvente`, `importerLot`). Ils couvrent :
    - les listes fermées, et P-26 (aucun mot du vote ni de l'auteur avant 18h) ;
    - les trois formes du bandeau ;
    - les quatre formes de la phrase du jour (R1), vérifiées contre les phrases de `regles.md` ;
    - 17:59:59 contre 18:00:00, et 18:09:59 contre 18:10:00 ;
    - un refus compté une fois ;
    - la durée comptée une fois ;
    - une réponse vaut pour les deux cercles de Hugo ;
    - « déjà joué », jamais « pas joué » ;
    - la ligne rouge (un membre d'un autre cercle ne reçoit rien, le traceur ne passe pas) ;
    - les réponses inversées (octet pour octet) ;
    - les lectures sans effet ;
    - l'accord à revoir ;
    - un jour sans texte ;
    - le journal sans aucune valeur de joueur.
  - `jeu/tests/navigateur/repondre.test.ts` (20 tests) : iPhone 15 et iPhone SE, en clair, en sombre et en palette du soir ; l'ordre des échanges ; N10 accepté et refusé ; le compte à rebours qui ne lit que l'heure du serveur (quatre jours d'écart avec le téléphone), et qui ne relit l'état qu'une fois à zéro.

**Fichiers communs touchés, chaque fois au plus petit**
- `src/contrat.ts` : `EtapeEnAttendant.phraseDuJour` devient `string | null` (null quand aucun texte ne s'ouvre ce jour-là, par exemple avant le premier jour). Sans cela, `GET /api/aujourdhui` aurait répondu `erreur_serveur` à un joueur en jeu avant le premier jour du calendrier, ce qui peut être le cas du relecteur d'Apple ou du porteur.
- `src/serveur/routes/aujourdhui.ts` : l'assemblage est sorti de la route, et exporté (`LireAujourdhui`). Les gestes de la journée rendent ainsi le nouvel Aujourd'hui. Le comportement de la route est inchangé. 2-5 s'en sert déjà dans son test.
- `src/serveur/routes.ts` : une référence tardive passe cet assemblage à `creerRepondre`.
- `src/base/roles.ts` : le module du jeu reçoit le droit `UPDATE(ouvert_le)` sur `repondre_ouvert`. C'est le verrou qui compte une fois (voir « Lectures tranchées », point 1).
- `src/base/carte.ts` : la description de `repondre_ouvert` est mise à jour (aucune colonne nouvelle).
- `tests/socle/serveur-http.test.ts` : dans le test des routes pas encore construites, `POST /api/repondre` est remplacée par `POST /api/proche`.
- **Aucune migration.** `0007` est déjà pris par `0007-defi.sql` (2-2), et les numéros doivent se suivre sans trou.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK. `npm run -s controle` : OK. Il affiche l'échec du lot provisoire de Contenu, sans effet sur le contrôle du code.
- Mes fichiers : `tests/socle/repondre.test.ts`, **16 sur 16** ; `tests/navigateur/repondre.test.ts`, **20 sur 20**.
- `npm test` complet, avec `IGNORER_HORAIRES=oui` (dimanche) : **560 sur 560, 0 échec** (92 suites), code de sortie 0. Une passe faite plus tôt, pendant que 2-2 et 2-5 construisaient, montrait des échecs dans leurs fichiers (`GET /api/accord`, `defi_en_cours`, Deviner), aucun dans les miens. À cette dernière passe, ils étaient corrigés.
- La passe WebKit n'a pas tourné (elle demande macOS).

### Les `A_ECRIRE` restants
- Aucun dans mes mots.
- J'utilise `deviner.repere.lu` (`A_ECRIRE`, chez 2-5), le nom du repère lu par VoiceOver. UX en donne la lecture dans `mots-etape2.md`, partie 14.

### Lectures tranchées en construisant, à faire relire
1. **Compter une fois par joueur et par texte, sans rien garder de plus.** La marque de l'écran Répondre existe déjà pour la règle 6. Une fois la réponse donnée, ou le texte fermé, elle ne sert plus à rien. Elle est donc « consommée » : son heure devient celle de la fermeture du texte, une heure que tout le monde connaît et qui n'ouvre aucun droit.
   - La durée de la raison, comme un refus après 18h, ne se compte que sur une marque pas encore consommée. Cela tient le seuil des compteurs (CONTRAT 2.15, partie 9, point 11).
   - Rien ne se compte après 4h le lendemain de la fermeture : c'est le premier moment où le ménage peut effacer la marque.
   - L'option écartée : une colonne ou une table nouvelle, qui demandait une migration, donc un numéro.
2. **Deviner avant Répondre n'est pas imposé par le serveur.** C'est l'écran qui impose l'ordre. Une réponse en retard doit pouvoir passer pendant la manche du jour suivant.
3. **Le bandeau quand il n'y a rien à deviner** (seulement si la partie Deviner dit « rien ») :
   - aucun cercle de trois membres : « dès que vous serez trois » ;
   - « le premier jour » : pas de texte hier, ou bien, dans chacun de ses cercles d'au moins trois membres, le joueur est arrivé après la fermeture du texte d'hier, ou le cercle avait moins de trois membres à ce moment-là ;
   - sinon : « aujourd'hui ».
4. **J'ai suivi `mots-etape2.md`, partie 14 (proposé)** :
   - sur 5.12, la bannière « Rien à deviner aujourd'hui. » part et le repère dit « rien aujourd'hui » ; sur 1.12, il dit « rien pour l'instant » ;
   - ces deux mots sont dans `textes/repondre.js`, puisque l'état « rien » ne s'affiche que sur mes écrans ;
   - cela touche `produit.md` §5 et la maquette 5.12 (D-014), comme UX le signale : à dire au porteur si c'est retenu.
5. **Sur Répondre**, la bannière « Il faut trois joueurs pour deviner. » n'est pas répétée : la bannière de 1.12 le dit déjà. Elle reste sur 1.13.
6. **Le compte à rebours** dit « Révélation dans … » s'il y a des cartes dans la manche du jour, ou une réponse au texte d'hier. Les titres du dimanche n'y entrent pas : 2-7 et 2-8 doivent s'accorder sur ce point.
7. **N10** :
   - le bouton (secondaire) tant que l'accord d'iOS n'a pas été demandé ;
   - après un toucher, ce qui s'est passé ;
   - rien sinon, pour ne pas relancer.
8. **« Déjà joué »** : les autres membres seulement, pas soi (maquettes 2.5 et 1.13). Le nom du cercle n'apparaît qu'avec plusieurs cercles.
9. **« Voir mon portrait » est caché** jusqu'à Moi (`plan-etape2.md`, partie 1).
10. **L'en-tête** « Aujourd'hui · {jour} » est sur tous mes écrans, avec le jour civil, comme le recommande UX (partie 13). La maquette 1.13 n'avait pas le jour.
11. **La durée de la raison** :
    - elle se mesure de la dernière ouverture de 2.4 jusqu'à « Valider » ;
    - elle part après la réponse acceptée ;
    - elle est rangée dans la semaine du texte : au plus sept apports par semaine et par joueur, ce qui tient le seuil de 70.
12. **Le Fidèle** : `textes_repondus` avance pour chaque cercle où le joueur était membre à la fermeture du texte (règle 8), réponse en retard comprise.

### Ce que les travaux suivants doivent savoir
- **2-7** :
  - la ligne « Finir / Revoir la révélation › » n'est pas posée sur mes écrans. Il faut un geste qui ouvre la révélation sans `revelationAOuvrir`, par exemple `ouvrirRevelation(g)` exporté par `ecrans/revelation.js`. Je la poserai ensuite en tête de 2.3 et 2.5 ;
  - `POST /api/repondre` ne sert vraiment qu'une fois la partie `revoir` construite ;
  - `rien_a_reveler` doit suivre la même règle que le compte à rebours (point 6) ;
  - `compte_semaine.textes_repondus` est tenu à chaque réponse.
- **2-8** : `ceQuiSeRevele(c, joueur, maintenant)` rend `avaitDesCartes` et `avaitReponduAuTexteRevele`, pour `Attente` ; il reste à y ajouter `titresCeSoir`.
- **2-5** : la partie Deviner décide « rien » ; mes écrans en tirent le bandeau et le mot du repère. `deviner.repere.rienHier` n'est plus lu par mes écrans.
- **2-9 / 2-0** :
  - l'exception de D-068 survit dans `provisoire` (`ecrans/socle.js`, chez 2-0), qui montre encore le bloc N10 de l'étape 1 sur les écrans pas encore construits (Moi). Elle est à retirer quand Moi arrivera, ou maintenant par 2-0 ;
  - le refus des mesures exclut déjà mes compteurs, par la base.
- **Le gardien du contrat (2-0)**, dans `CONTRAT.md` :
  - 2.8 : `phraseDuJour` peut valoir null ;
  - 2.15 et partie 9, point 11 : le refus après 18h est compté une fois (voir « Lectures tranchées », point 1) ;
  - partie 9, point 9 (le jour écrit) : UX recommande le jour civil, ce que le serveur fait déjà.

Les captures d'écran prises pour juger le rendu sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/2-6/captures/`.
