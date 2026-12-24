# Lot 7 serveur, quatrième tour : la restauration et les mots

*Recopié par l'orchestrateur, d'après le rapport du lot 7 (serveur) du 24 décembre 2026. Travaux en cours, non relus.*

Branche `worktree-agent-a965df2bf9248881a`, après `18e0c5f`. Huit commits, un par sujet. Rien n'est poussé ni fusionné.

**Migration : oui.** Pas de fichier nouveau. La migration des départs (`…-departs.sql`) change, en commentaires seulement, à trois endroits : la clé « carte: » dans l'ordre des verrous, le message d'arrivée, et l'ancien code qui redémarre. Son empreinte change donc. Si une base, même d'essai, a déjà joué cette migration, le nouveau serveur refusera d'y démarrer (« migration déjà jouée, modifiée depuis »). D'après ce que je sais, le lot 7 n'est installé sur aucune base réelle : à confirmer avant de livrer.

## Les commits

| Commit | Sujet | Source |
|---|---|---|
| `c000f89` | Un test sans base exige l'interrupteur des cercles vides éteint | revue, constat 2 |
| `5521b29` | La clé « carte: » dans l'ordre des verrous, aux deux endroits | revue, remarque 1 |
| `0119c96` | Le test d'« Emporter mes données » cherche aussi le numéro de la place | revue, remarque 2 |
| `8526703` | La phrase des départs dans `lire_ce_fichier`, mots de Juridique | Juridique, mots du tour 3, point 2 |
| `1c7f461` | « Tout effacer » emporte la marque de la carte refusée : le test | Juridique, point 3 |
| `85f5348` | Pas de message d'arrivée tant que la nouvelle carte est refusée ; `CONTRAT.md` 2.3 et 2.7 | revue, constat 3 ; Juridique, message d'arrivée |
| `2a79028` | Un cercle effacé depuis la copie ne revient pas après une restauration | revue, constat 1 |
| `d9a91ab` | L'ancien code qui redémarre : ce qui casse, et le remède (`DECISIONS-TECHNIQUES.md`, 6.4) | revue, constat 4 |

## Ce qui est fait, sujet par sujet

### 1. Un cercle effacé depuis la copie ne revient pas (constat 1)

- **Au premier geste**, la restauration lit aussi les numéros des cercles de la base en service : `lireLesCerclesEnService`. Elle le fait sous le module du ménage, le seul qui voie tous les cercles ; le propriétaire ne les voit pas. Il n'y a aucun droit nouveau.
- **Après les deux rejeux**, `effacerLesCerclesDisparus` efface chaque cercle restauré qui est vide et absent de cette liste, avec son histoire. Il le fait quelle que soit la position de l'interrupteur, car ces cercles avaient déjà été effacés.
- Un cercle vide encore en service reste, comme dans la base perdue. Le geste est sans effet si on le rejoue.
- `src/base/LISEZMOI.md`, « Restaurer une sauvegarde », et l'en-tête de `restauration.ts` suivent.
- **Le test** (le cas d'Eve et de Quentin) se joue l'interrupteur éteint, avec une vraie sauvegarde et une vraie restauration. « Quitter » et « Tout effacer » passent par les vraies routes.
  - « Atelier » (Eve et Quentin) : Quentin le quitte, puis Eve, seule, efface tout, et le cercle part.
  - « Témoin » (Tom et Ugo) : les deux le quittent, et il reste vide.
  - Après la restauration, les deux rejeux laissent « Atelier » vide, et le dernier geste l'efface. « Témoin » reste.
- **À dire à Cohérence.** Juridique écrivait que le rejeu d'une restauration n'efface aucun cercle vide quand l'interrupteur est éteint. Cela reste vrai pour un cercle encore en service. Le nouveau geste ne fait que refaire un effacement déjà fait, comme le rejeu des effacements.

### 2. L'interrupteur, tenu par la fabrication (constat 2)

- `tests/socle/cercles-vides-sans-base.test.ts` exige `EFFACER_LES_CERCLES_VIDES === false`. Le test cite D-102 point 3 et D-115 point A.
- Il tourne dans `npm run build` : livré allumé, l'interrupteur fait échouer l'installation.

### 3. Le message d'arrivée (constat 3, décidé par délégation)

- J'ai ajouté `AND NOT cloison_carte_refusee(a.joueur_id, $2)` aux deux requêtes de `routes/cercles.ts`, celle d'Apple et celle du web. Le second paramètre est `maintenant`, l'heure de l'envoi.
- Rien d'autre ne change : l'annonce reste dans `Etat.annonces`, avec son score ; le miroir, le score et les abonnements restent.
- Le message n'est pas renvoyé après l'accord, et il n'y a aucune file.
- Quatre tests, chacun dans les deux modes (`carte-refusee.test.ts`, second bloc) :
  - par Apple ;
  - par le web ;
  - après l'accord, l'annonce est servie dans l'état, avec son score et le miroir, et aucun message n'est envoyé ni rangé ;
  - la course avec l'accord (ci-dessous).
- Un témoin, Lea, dont l'accord n'est plus à jour mais qui n'a jamais vu la carte, reçoit son message. Le filtre ne lit donc pas l'accord périmé seul. Ce témoin prouve aussi que la requête ne s'est pas tue sur une erreur.
- **La course entre l'accord et une arrivée tombe du côté sûr, sans message.** Le filtre se lit à l'instant de la requête d'envoi, après l'entrée.
  - **L'accord n'est pas encore validé** : la requête voit la marque et un accord périmé. Rien ne part, et rien n'est renvoyé une fois l'accord validé. C'est le quatrième test (Noe accepte pendant que Kim entre).
  - **L'accord est validé** : la marque est partie dans sa transaction. Le message part, ce qui est légitime, puisque l'accord est donné.
  - Il ne part donc jamais de message quand la marque et l'accord périmé sont tous deux validés.
  - Reste un cas, le même qu'à 18h : la carte montrée juste après la lecture. Il part alors au plus un message d'arrivée, une fois, vers quelqu'un qui est devant la carte à cet instant.

### 4. La marque de la carte et « Tout effacer »

- Vérifié : la marque part avec « Tout effacer », par la clé étrangère de `vu`. Aucun code n'a changé.
- Le test manquait. Je l'ai ajouté : Bruno voit la carte, ne l'accepte pas, efface tout ; la marque est partie et il ne reste rien de lui.

### 5. `CONTRAT.md`, 2.3 et 2.7

- Ce sont les phrases de Juridique, mot pour mot.
  - 2.3 : la phrase de J3, dont la troisième phrase est remplacée par celle du message d'arrivée.
  - 2.7 : le premier tiret de « Elle arrive de deux façons ».
- La phrase sur « Tout effacer » est vraie (sujet 4).
- **Une précision manque, et je ne l'ai pas ajoutée**, puisque les mots sont ceux de Juridique. Quand l'accord est à jour, la route `POST /api/vu { objet: 'carte' }` répond aussi `introuvable`. La phrase dit seulement qu'elle « n'écrit rien ». À trancher par Cohérence.

### 6. Les mots et les remarques

- **`lire_ce_fichier`** : c'est la phrase de Juridique, mot pour mot, et le test de l'export lit cette phrase.
- **Le test de l'export cherche aussi le numéro de la place quittée.** Le fichier ne contient ni ce numéro, ni le numéro ni le nom du cercle.
- **L'ordre des verrous** : la clé « carte: » se prend en dernier, après les cercles et la clé « joueur: », et aucun verrou ne la suit. C'est écrit dans `effacement.ts` (« L'ORDRE DES VERROUS ») et dans la migration des départs.
  - En vérifiant, j'ai trouvé une exception sans danger : la naissance d'un cercle de démonstration. Elle pose l'accord de chaque joueur inventé, puis sa place, donc les clés de ce cercle.
  - Ces joueurs et ce cercle viennent d'être tirés au hasard dans la même transaction. Personne d'autre ne peut tenir leurs clés, donc aucun cycle n'est possible.
  - L'exception est écrite aux deux endroits.

### 7. L'ancien code qui redémarre (constat 4)

Je l'ai essayé de nouveau, dans les deux modes, sur une base inventée. Le nouveau code a fait quitter des joueurs, puis le code d'avant le lot 7 (`92012aa`) a redémarré. Une sonde a ensuite fait tourner le nouveau code sans le réinstaller, puis l'a redémarré. Résultats en mode « roles » :

| Ce que fait le nouveau, encore en service | Résultat |
|---|---|
| Le module de l'envoi appelle `cloison_a_un_cercle` et `cloison_carte_refusee` | refusé (42501) : plus de message de 18h pour personne, ni de message d'arrivée |
| Le ménage du jour | échoue en entier (42501) |
| « Tout effacer » | erreur 500 ; les places sont parties, le compte reste, rien n'est écrit au journal des effacements |
| « Quitter », « Emporter mes données » | erreur 500, sans rien changer |
| Après le redémarrage du nouveau | tout marche ; le « Tout effacer » redemandé aboutit, et il ne reste rien du joueur |

- En mode « repli », rien ne casse.
- Le code d'avant ce tour refusait déjà de démarrer sur cette base (tour 3).
- `DECISIONS-TECHNIQUES.md`, 6.4, est complété :
  - la migration des départs, sa table et ses deux fonctions, données au module de l'envoi ;
  - les fichiers et les fonctions concernés ;
  - ce qui casse, dont « Tout effacer » à moitié fait ;
  - le remède : redémarrer le nouveau serveur tout de suite après tout retour arrière, et après tout redémarrage de l'ancien pendant le chevauchement.
- J'ai ajouté une phrase sur le retour arrière. Tant que l'ancien code tourne seul, rien ne casse. Mais son « Tout effacer » laisse au journal des départs les lignes du joueur. Le ménage du nouveau, une fois revenu, les efface à leur terme, 35 jours après le départ.
- Des renvois à 6.4 sont posés dans LISEZMOI (la ligne de la migration des départs) et dans deux commentaires de la migration.

## Les vérifications

Chaque commit est passé par tsc deux fois, le contrôle et la fabrication, avant d'être fait. Une fois fait, chacun a été revérifié seul, sur une copie extraite (tsc ×2, contrôle, fabrication). Le socle complet a tourné dans les deux modes, sur une base jetable au port 55107, sur l'index figé de chaque commit.

| Commit | Socle complet | Fabrication |
|---|---|---|
| `c000f89`, `5521b29`, `0119c96` (vérifiés ensemble) | 827 sur 827 | 202 sur 202 |
| `8526703` | 827 sur 827 | 202 sur 202 |
| `1c7f461` | 829 sur 829 | 202 sur 202 |
| `85f5348` | 837 sur 837 | 202 sur 202 |
| `2a79028` | 841 sur 841 | 202 sur 202 |
| `d9a91ab` | 841 sur 841 | 202 sur 202 |

- Les tests du navigateur n'ont pas tourné, car `public/` n'est pas touché.
- À la fin, la base est arrêtée et son dossier effacé, et la copie de l'ancien code est supprimée.

## Les contre-épreuves (toutes détectées, fichiers restaurés à l'identique)

| Contre-épreuve | Ce qui échoue |
|---|---|
| L'interrupteur livré allumé | le test sans base |
| Le fichier d'export recopie le numéro de la place | le test de l'export, dans les deux modes |
| `vu` sans suppression en cascade | le test de Bruno, dans les deux modes |
| Sans le filtre d'Apple | le test « par Apple » (et ceux de l'accord et de la course), dans les deux modes |
| Sans le filtre du web | le test « par le web » (et ceux de l'accord et de la course), dans les deux modes |
| L'accord vide les annonces en attente | le test de l'annonce servie après l'accord, dans les deux modes (*) |
| Le dernier geste sans la condition « absent » | « Témoin » effacé aussi, dans les deux modes |
| Sans le dernier geste | « Atelier » reste, dans les deux modes |
| Le dernier geste soumis à l'interrupteur | « Atelier » reste, dans les deux modes |

(*) Avec cette retouche, le test de la course reste bloqué : la retouche verrouille la ligne du lien que l'entrée doit écrire. C'est un effet de la retouche elle-même. J'ai relancé sans ce test, et le premier échoue dans les deux modes.

L'ordre des verrous est en commentaires seulement : il n'a pas de contre-épreuve.

## Les fichiers partagés : chaque ligne touchée

- `jeu/CONTRAT.md` :
  - l. 189 (2.3) : la phrase « Refuser la carte n'envoie rien : … consommé. » est remplacée par les huit phrases de Juridique ;
  - l. 319 (2.7) : le premier tiret de « Elle arrive de deux façons ».
- `jeu/DECISIONS-TECHNIQUES.md` (6.4) :
  - l. 473 : le premier tiret, complété (les fonctions ; la migration des départs ; la migration de « Quitter » n'ajoute ni table ni fonction) ;
  - l. 474 à 479 : nouvelles (« Pour « Quitter » et les départs », ce qui casse, la réparation) ;
  - l. 482 : « Après un retour arrière », réécrite ;
  - l. 483 : nouvelle (le remède).
- `src/serveur/routes/index.ts`, `src/serveur/routes.ts`, `tests/navigateur/harnais.ts` et `public/` ne sont pas touchés.

## Réponses demandées

**Le « jour » d'une ligne de départ est le jour civil de Paris, pas le temps universel.**
- La route note `partiesParis(ctx.maintenant).dateISO`.
- Le ménage efface à `(instant_du_jeu() AT TIME ZONE 'Europe/Paris')::date - 35`.
- La migration le dit (« jour civil à Paris »).
- L'en-tête du fichier ne parle que des heures (« en temps universel »). Une suggestion pour Juridique et UX, sans rien changer : dire aussi que les jours sont ceux de Paris.

**La limite d'UX (rien n'est changé).** La ligne des Réglages s'affiche dès que l'accord n'est plus à jour. Elle est fausse si la marque n'a pas pu être posée.
- **(Recommandé) Le serveur dit ce qu'il fait.** Un booléen dans `GET /api/reglages` (ou dans l'état), calculé par la même règle que le filtre : la marque, et l'accord pas à jour. La ligne ne s'affiche que s'il est vrai, et l'écran renvoie la marque (geste rejouable) à chaque fois qu'il montre la carte.
  - Le décalage restant est étroit : la carte passe avant tout. Arriver aux Réglages avec un accord périmé veut dire que la carte a été montrée et la marque tentée.
  - Il faut une ligne du contrat et le travail des écrans.
- **Filtrer sur « accord pas à jour » seul** est l'option que Juridique a écartée. Le jour où la carte change, tous ceux qui n'ont pas encore ouvert le jeu ne reçoivent plus rien, sans savoir pourquoi. Le coût pour le jeu est fort, sans gain juridique.

## Ce qui reste, hors de ce lot

- **Le lot des écrans** (`textes/reglages.js`) :
  - la nouvelle ligne des Réglages de Juridique (« Tu ne reçois aucun message tant que tu n'as pas accepté la nouvelle carte d'accord : il te ramènerait devant elle. ») ;
  - la ligne de « Ce qui est gardé » sur la marque ;
  - les mots de la phrase de l'export sont à mesurer par UX (Juridique).
- **`docs/etape-6/donnees.md`** : les lignes que Juridique a écrites (la marque de la carte, P-36).
- **`docs/etape-6/sortie/note-mise-en-ligne.md`** rappelle la consigne de 6.4. Elle doit suivre : ce qui casse pour les départs, et le remède. Je ne l'ai pas touchée.
- **À surveiller (Juridique)** : tant que l'invitant n'accepte pas, l'annonce et le score de l'invité restent en base.

## Décisions touchées

- D-029 : précisé de nouveau. La coupure après une carte refusée vaut pour les deux messages.
- D-117 :
  - point 7 a, étendu : « aucun message » ;
  - point 7 c, la lettre de `lire_ce_fichier` ;
  - point 8, tenu.
- D-115 : point 14 (la place quittée) et point A (l'interrupteur, tenu par la fabrication).
- D-102, point 3 : tenu.
- `CONTRAT.md` 2.3 et 2.7, `DECISIONS-TECHNIQUES.md` 6.4 : complétés.
- Aucune autre décision n'est modifiée.
