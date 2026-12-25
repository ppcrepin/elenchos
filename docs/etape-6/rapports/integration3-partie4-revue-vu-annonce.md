# Intégration 3, partie 4, « vu annoncé » : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

Commit relu : `61aa7e4` (`(copie de l’intégration 3)`, branche `integration-3`), lu par `git show`. Essais dans la copie `(copie de sonde de la revue)` (`5c1a196`), qui contient ce commit.

## Verdict

**OK avec corrections.** Une fuite prouvée par un essai, dans les titres passés (constat 1). Le reste du branchement est juste : les cinq endroits lisent la marque du joueur qui regarde, la borne du 18h suivant est bonne, « Emporter mes données » n'est pas filtré.

## Constats

### 1. Fuite : les titres passés montrent Le Pas de Côté du dimanche d'un proche que ma révélation n'annonçait pas (gravité : haute, c'est la règle même)

- **Fichier** : `jeu/src/serveur/routes/cercles.ts`, `titresPassesDuCercle`, lignes 334 à 338 (le filtre `.filter((l) => vu.semaine(cercle, dimancheDeLaSemaine(l.jour)))`).
- **Cause** : la semaine close se juge sur ses titres, sa surprise et son Sans-Faute seulement (`SEMAINE`, `routes/revelation.ts`, ligne 510). Le Pas de Côté du dimanche est rangé dans cette semaine, mais son étape à lui n'est pas demandée. Sous les visages, la même ligne est filtrée par `vu.annonce(cercle, jour, 'pas_de_cote')` : les deux endroits ne répondent donc pas pareil.
- **Scénario, lancé** (jeu d'essai de `badges.test.ts`, dimanche 1er novembre, 18h25, titres figés). La révélation de Thomas n'a pas l'étape du Pas de Côté de Marie dans « Famille » (c'est le cas de D-122 point 4 b : « Paul n'a pas répondu au texte révélé dimanche »). Thomas va jusqu'au Devin de « Famille ». Résultat :
  - sous le visage de Marie : rien (juste) ;
  - « Titres des semaines passées », semaine du 26 octobre, ligne Le Pas de Côté : « Thomas, **Marie**, Inès, Paul ». Marie n'y est que pour son Pas de Côté de ce dimanche. Thomas le lit dimanche à 18h25, alors que la règle dit lundi 18h.
  - Même résultat pour Inès et Paul dans « Famille », pour Paul et Léa dans « Amis ».
- **Pourquoi le test du commit ne le voit pas** : il ne suit que Marie, dont la révélation contient l'étape de son propre Pas de Côté.
- **Correction proposée** : dans `titresPassesDuCercle`, juger aussi chaque ligne pour elle-même :
  `.filter((l) => vu.semaine(cercle, dimancheDeLaSemaine(l.jour)) && vu.annonce(cercle, l.jour, l.sorte))`.
  Pour un jour d'avant le jour révélé, les deux sont vrais : rien d'autre ne change. Test à ajouter : Thomas, arrêté au dernier titre de « Famille », ne lit pas Marie dans la ligne Le Pas de Côté des titres passés ; lundi 18h, il la lit.

### 2. Un badge déjà vu disparaît du Cercle le dimanche à 18h, puis revient (gravité : moyenne ; choix de jeu à confirmer)

- **Fichier** : même filtre, `cercles.ts` lignes 334 à 338 ; et `fenetreDesTitres`, ligne 202.
- **Scénario, lancé**. Thomas, Inès et Paul ont Le Pas de Côté depuis jeudi 29 octobre : chacun l'a sous son visage depuis jeudi 18h. Dimanche à 18h, il quitte les visages (« jusqu'aux titres suivants »). Avant ce commit, il entrait aussitôt dans les titres passés. Maintenant, la semaine entière attend que le joueur ait vu le dernier titre du cercle. À 18h25, avant d'ouvrir la révélation, la sonde lit : sous les visages, rien ; titres passés, rien ; le lien « Titres des semaines passées » absent (`titresPasses: false`).
- **Cas long** : si ma révélation n'a aucun titre, aucune surprise ni aucun Sans-Faute pour ce cercle (cercle qui dormait, règle 5 ; ou je suis arrivé après la fermeture), `vu.semaine` reste faux. Le badge de jeudi manque alors partout dans Le Cercle jusqu'à lundi 18h, soit 24 heures.
- **Conséquences** :
  - c'est le « montrer puis cacher » que D-122 point 4 b voulait éviter ;
  - la phrase du contrat 2.11, « Mes titres ne montre jamais plus que Le Cercle », est fausse pendant ce temps : Paul lit son Pas de Côté de jeudi dans Mes titres, et nulle part dans Le Cercle.
- Ce n'est pas une fuite : rien n'est montré trop tôt. Le test du commit l'écrit comme voulu (« la semaine de « Famille » attend ses titres »).
- **Correction proposée**, à faire valider par Game design : laisser entrer tout de suite les lignes d'un jour d'avant le jour révélé, et ne retenir que celles du dimanche :
  `.filter((l) => l.jour < vu.jour || (vu.semaine(cercle, l.jour) && vu.annonce(cercle, l.jour, l.sorte)))`.
  Effet : dimanche à 18h, la semaine paraît dans les titres passés avec ses seuls Pas de Côté de la semaine ; ses titres s'y ajoutent une fois vus. Cette forme corrige aussi le constat 1. Si Game design préfère garder la semaine entière en attente, corriger au moins la phrase du contrat 2.11.

### 3. Le coût : une révélation entière recalculée à chaque écran (gravité : faible)

- **Fichier** : `routes/revelation.ts`, `ceQueLeJoueurAVu`, ligne 863 (`calculer(..., { figer: false, badges: true, phraseSansCurseur: true })`) ; appelée dans `cercles.ts` lignes 401 et 514, `proche.ts` ligne 131, `moi.ts` ligne 196.
- **Mesuré** (requêtes SQL par demande, comptées dans le journal de la base, `BEGIN` et `COMMIT` compris ; Marie, deux cercles de trois et quatre membres) :

| Écran | Dimanche 18h25, avec la marque | sans | Lundi 18h25, avec | sans |
|---|---|---|---|---|
| Le Cercle | 34 | 17 | 24 | 17 |
| Titres passés | 25 | 8 | 15 | 8 |
| Écran d'un proche | 33 | non mesuré | 23 | non mesuré |
| Mes titres | 25 | non mesuré | 15 | non mesuré |

- **Lecture** : c'est bien une lecture par demande, jamais une par ligne ; les filtres se font en mémoire. Mais cette lecture vaut 17 requêtes le dimanche et 7 un soir sans révélation pour ce joueur, pas une. Elle recalcule Le Pas de Côté, les titres et la phrase de la semaine, et déchiffre les réponses. Elle grandit avec le nombre de cercles du joueur, pas avec le cercle regardé. Le Cercle double à peu près (14 ms à 29 ms sur la base d'essai, une seule mesure).
- **Correction proposée**, sans urgence : ne pas calculer quand rien ne dépend de la marque. Aucune ligne lue n'a alors `jour === jourRevele(maintenant)` : c'est le cas six soirs sur sept pour les titres passés, et le plus souvent pour Mes titres. Lire les lignes d'abord, appeler `lireLeVu` seulement s'il en reste une du jour révélé. À défaut, écrire ce coût dans `DECISIONS-TECHNIQUES.md`.

## Les cinq points demandés

1. **Les cinq endroits** : tous branchés. Le Cercle et la surprise de la semaine (`sousLesVisages`), l'écran d'un proche (ses distinctions par la même fonction, ses surprises par `vu.verdict`), les titres passés (constat 1), Mes titres. Le lien « Titres des semaines passées » suit la liste filtrée. Aucun autre chemin trouvé dans `jeu/src/serveur/` : les seules lectures de la table `titre` hors de ces routes sont la révélation elle-même, le calcul des badges, et « Emporter mes données ». Le message de 18h ne dit qu'une sorte (« cartes », « vote », « titres »), jamais un titulaire. **« Emporter mes données » n'est pas filtré** (`emporter.ts`, ligne 228 : tous ses titres, sans la marque) ; `fuite-export.test.ts` passe.
2. **La marque est celle de qui regarde** : chaque appel passe `ctx.session.joueur`. Elle est lue pour ce joueur et le jour révélé seulement. Entre cercles : chaque question porte le cercle, et une marque restée sur un cercle quitté se place avant tous les autres (`placeDeLaMarque`). Les tests « un cercle quitté » et « quitté puis retrouvé » passent. Pas de fuite trouvée d'un cercle à l'autre.
3. **Le 18h suivant** : la borne est `jour < jourRevele(maintenant)`, et le jour de jeu bascule à 18h, heure de Paris, par le moteur. Elle ne dépend pas de l'existence d'une révélation le lendemain : un lundi sans texte ou sans rien à révéler, tout paraît quand même à 18h. Le dimanche : essayé, 17:59:59 rien, 18:00:00 tout.
4. **Qui n'ouvre jamais la révélation** : rien avant, tout au 18h suivant, sur les cinq endroits (test du commit, marque effacée). Exception : le constat 1, qui montre trop tôt à qui est allé jusqu'aux titres.
5. **Performances** : constat 3.

## Remarques mineures

- a. `cercles.ts`, ligne 52, en-tête : « La marque est la dernière étape vue ». D-122 point 4 a dit « l'étape vue la plus avancée ». Même mot à corriger dans `CONTRAT.md` 2.9 (« `reprise` rend la dernière étape vue »), ligne que ce commit ne touchait pas mais que D-122 demande de changer.
- b. `proche.ts`, en-tête ligne 19 : « une fois son verdict vu ». Le code demande l'étape de la carte *passée* (`atteinte(..., true)`), comme le dit le contrat. Aligner le commentaire.
- c. `cercles.ts`, ligne 306 : `sorte` est typée `Annonce`, qui contient `'titres'`, une valeur que la base ne rend jamais. Sans effet ; un type plus étroit éviterait une confusion.
- d. Les trois modules créent chacun une révélation entière quand on ne leur en donne pas (`creerRevelation(d)`, pour les tests). Sans effet en service, où `routes.ts` passe la même aux trois. Un oubli futur dans `routes.ts` ne se verrait pas : rendre le paramètre obligatoire le rendrait visible.
- e. Le test « vu annoncé, branché » ne suit que Marie. Ajouter un joueur dont la révélation n'a pas l'étape d'un badge (constat 1).

## Ce que j'ai lancé

Base jetable sur le port 55072, `IGNORER_HORAIRES=oui`, fichier par fichier, `node --test --test-concurrency=1` :

| Fichier | Résultat |
|---|---|
| `badges` | 35 sur 35 |
| `cercle-vu` | 30 sur 30 |
| `cercles` | 21 sur 21 |
| `moi-entier` | 26 sur 26 |
| `revelation` | 18 sur 18 |
| `moi` | 22 sur 22 |
| `fuite-export` | 2 sur 2 |
| `fuite-revelation` | 1 sur 1 |
| `quitter` | 170 sur 170 |
| `temperaments` | 64 sur 64 |

Deux sondes, ajoutées dans la copie de `badges.test.ts` puis retirées :
- la sonde du constat 1 et 2 : pour Marie, Thomas, Inès, Paul et Léa, ce que montrent Le Cercle et les titres passés avant et après le dernier titre ;
- la sonde du constat 3 : le compte des requêtes par écran.

Une contre-épreuve : dans `cercles.ts`, la marque remplacée par « tout vu ». Deux tests de `badges` tombent, comme le commit l'annonce pour ce filtre. Fichier remis à l'identique.

À la fin : base arrêtée et effacée, `(copie de sonde de la revue)` effacé, sauvegardes de travail effacées. Rien écrit dans `(copie de l’intégration 3)`.

## Limites

- Revue faite en 25 minutes environ. Je n'ai refait qu'une des cinq contre-épreuves du commit (le filtre du Cercle).
- Je n'ai pas vérifié que `POST /api/revelation/etape` refuse une étape que l'application n'a pas montrée : hors du commit. La règle repose sur une application qui signale les étapes dans l'ordre.
- L'heure de Paris et les changements d'heure : lus dans `horloge.ts`, non essayés par un test à moi (un seul dimanche essayé, le 1er novembre).
- Les comptes de requêtes viennent d'une seule mesure, sur un petit jeu d'essai (deux cercles). Les durées ne valent pas pour la production. « Sans la marque » n'est mesuré que pour Le Cercle et les titres passés.
- Je n'ai pas cherché pourquoi la révélation de Thomas n'a pas l'étape du Pas de Côté de Marie : j'ai constaté son absence, qui suffit au scénario.
- La surprise d'un proche (`vu.verdict`) : lue, et couverte par les tests du commit ; pas de sonde à moi, notamment sur des cartes identiques redistribuées.
- L'interface (`jeu/public`, `jeu/web`) n'est pas relue : seul le serveur l'est.
- Autre modèle que les auteurs, mais une partie des angles morts est commune.

---

*Note de l'orchestrateur, 25 décembre 2026.* Les renvois à « D-122 point 4 », ici et dans le brief, sont faux : le texte cité (« l'étape vue la plus avancée » ; « Paul n'a pas répondu au texte révélé dimanche ») est D-116 point 4, en a et en b. D-122 n'a que deux points (Game design, `rapports/titres-passes-dimanche-game-design.md`). Le constat 2 est tranché par Game design : forme A, inscrite en D-140 point 7.
