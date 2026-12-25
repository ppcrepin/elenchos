# Intégration 3, partie 4, les dernières corrections : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

Relu sur un autre modèle que celui des auteurs, le 25 décembre 2026. Commits lus par `git show` dans `(copie de l’intégration 3)` : `b2098ac`, `9a1d3d6`, `97990ba` (vu annoncé) ; `c267e4d`, `bc458aa`, `1d5aa42` (écrans). Essais dans la copie de `6c33a7e`. Les chemins sont relatifs à `jeu/`, les lignes sont celles de `6c33a7e`.

## Verdict

**OK.** Aucun constat bloquant, aucune fuite trouvée. Les constats des deux revues d'avant sont réglés. Il reste trois remarques faibles, dont aucune ne demande de reprendre le code avant la suite.

## La question posée en premier : `9a1d3d6` peut-il montrer trop tôt ?

Non. La phrase de l'auteur, « une ligne oubliée serait cachée, jamais montrée trop tôt », est vraie, et elle l'est par construction, pas seulement par les tests.

- **La raison.** Sans lecture, `vuALaDemande` (`src/serveur/routes/revelation.ts`, lignes 532 à 539) répond par la seule borne `jour < jour révélé`, stricte, pour les trois questions (`annonce`, `semaine`, `verdict`). Elle ne répond donc jamais « vu » pour une ligne du jour révélé, quelle que soit la liste de jours qu'on lui a donnée. Pour un jour d'avant, la vraie marque répond « vu » aussi (`auJour`, ligne 896). Les deux réponses ne peuvent différer que sur le jour révélé, et là, la borne cache.
- **Le même jour révélé des deux côtés.** `vuALaDemande` et `ceQueLeJoueurAVu` calculent `jourRevele` sur le même `ctx.maintenant`, et les jours comparés ont la même forme (`t.jour::text`).
- **Rien n'est perdu à ne pas lire.** La lecture évitée se fait avec `figer: false` : elle n'écrit rien (la phrase gardée, les titres figés et les tempéraments demandent `figer`). Aucun effet de bord ne disparaît.
- **Vérifié par une sonde** (voir « Ce que j'ai lancé ») : dans ma copie, `vuALaDemande` a lu la vraie marque à chaque fois et comparé chaque réponse à celle de la borne. Sur les six séries du socle, aucun écart.

Les quatre cas demandés :

| Cas | Jugement |
|---|---|
| Une surprise d'un proche | `proche.ts`, lignes 107 à 114 : la liste donnée est celle des surprises candidates, puis `verdict` se demande pour ces mêmes jours. Une surprise du soir force la lecture ; sinon la borne répond comme la marque. |
| Un Sans-Faute | L'étape `b-<cercle>-sans_faute` nomme tous les titulaires présents du cercle (`revelation.ts`, lignes 771 à 780). La voir, c'est les avoir tous vus. Dans les titres passés, la ligne attend en plus la dernière étape de la semaine du cercle. |
| Un joueur à plusieurs cercles | Les étapes sont rangées badges de tous les cercles, puis titres cercle par cercle (`placeDe`, lignes 437 à 452). Arrêté aux titres du premier cercle, le joueur n'a pas « vu la semaine » du second : ses lignes du dimanche y restent cachées. Le test de Marie le joue (« les lignes du dimanche d'« Amis » attendent sa surprise »). La lecture est partagée entre « sous les visages » et « titres passés » d'une même demande, et chaque liste est jugée pour elle-même. |
| Un dimanche | Dans les titres passés, une ligne ne peut être du jour révélé que le dimanche soir (la requête prend `t.jour <=` le dernier dimanche clos, `fenetreDesTitres`, ligne 204). Elle passe alors par `semaine` et `annonce` de la vraie marque. Les autres soirs, tout est d'avant le jour révélé : aucune lecture, et c'est juste. |

## Constats

Aucun constat de gravité haute ou moyenne.

### 1. (faible) Dans les titres passés, la liste donnée ne dit pas le jour réellement demandé à `semaine`

- **Fichier :** `src/serveur/routes/cercles.ts`, lignes 346 et 347.
- **Le fait.** La liste donnée à `vu` est `l.jour`, mais `semaine` est demandée pour `dimancheDeLaSemaine(l.jour)`. Aujourd'hui c'est sans effet : une ligne d'avant le jour révélé sort par `l.jour < vue.jour` avant toute question, et une ligne du jour révélé est un dimanche.
- **Scénario.** Aucun en service. Si quelqu'un retire un jour le court-circuit `l.jour < vue.jour`, une ligne de jeudi demanderait la semaine de son dimanche sans que la marque soit lue. La réponse serait « pas vu » : le badge de jeudi disparaîtrait le dimanche soir (le défaut du constat 2 de la revue d'avant), sans fuite.
- **Correction proposée.** Une ligne de commentaire à cet endroit : « la liste donne `l.jour` ; `semaine` n'est demandée que pour une ligne du jour révélé, qui est son propre dimanche ». Pas de changement de code.

### 2. (faible) Un refus né sans lien : le lien du défi arrêté dit maintenant « Ce lien ne marche pas » dès le premier toucher

- **Fichier :** `public/ecrans/defi-arrete.js`, lignes 122 à 128 (`defiArreteSurLeLien`).
- **Scénario, établi à la lecture.** Le défi arrêté est montré par l'état, sans lien à l'écran. « Effacer » est refusé faute de session : `lienDuRefus` vaut `null`. Le joueur touche ensuite le lien de son défi arrêté, sans retour au premier plan. Avant `c267e4d`, l'état d'avant le refus montrait encore l'écran du refus ; maintenant, « Ce lien ne marche pas ».
- **Jugement.** C'est cohérent avec ce que la relecture d'avant décrivait déjà une fois l'état relu (sa seconde remarque : « sans session, rien ne distingue plus ce lien d'un autre »), et la sortie ramène au refus. Le comportement est maintenant le même avec ou sans relecture. Rien à corriger ; à savoir seulement, car le test ne joue pas ce cas.
- **Correction proposée.** Aucune. Au plus, un cas de test : refus né de l'état, puis un lien touché, sans relecture.

### 3. (faible) L'en-tête de `cercles.ts` : une ligne de commentaire très longue

- **Fichier :** `src/serveur/routes/cercles.ts`, ligne 54.
- **Le fait.** La phrase ajoutée par `b2098ac` puis `9a1d3d6` dépasse de loin la largeur des autres lignes de l'en-tête. Sans effet.
- **Correction proposée.** La recouper, à la prochaine retouche du fichier.

## Les constats des deux revues d'avant

### Revue de « vu annoncé »

| Point | État | En bref |
|---|---|---|
| Constat 1 (la fuite du Pas de Côté du dimanche) | **Réglé** | Le filtre juge chaque ligne (`cercles.ts`, ligne 347). Le test de Thomas le joue : rien avant, rien après le dernier titre de « Famille », Marie le lundi à 18h. |
| Constat 2 (un badge vu qui disparaît le dimanche) | **Réglé**, forme A | Une ligne d'avant le jour révélé entre à 18h. Testé à 18h02, avant toute étape. Conforme à la règle tranchée. Le lien « Titres des semaines passées » suit la liste filtrée (ligne 431). |
| Constat 3 (le coût) | **Réglé** | Aucune lecture quand aucune ligne n'est du jour révélé ; une au plus par demande sinon. Sans risque de fuite (voir plus haut). |
| Remarque a (« l'étape vue la plus avancée ») | **Réglée** | En-tête de `cercles.ts` et contrat 2.9. |
| Remarque b (`proche.ts`, « son verdict vu ») | **Réglée** | Le commentaire dit « passée l'étape de sa carte », comme le code. |
| Remarque c (le type `Annonce` trop large) | **Réglée** | `Exclude<Annonce, 'titres'>`, ligne 308. |
| Remarque d (la révélation créée en silence) | **Réglée** | Le paramètre est obligatoire dans les trois modules ; `routes.ts` passe la même aux trois (lignes 69, 74, 75). Le typage passe. |
| Remarque e (un test avec un autre joueur que Marie) | **Réglée** | Le test de Thomas. |

Le « petit écart » écrit par l'auteur est exact et conforme au contrat : Le Pas de Côté gagné ce dimanche peut paraître sous le visage quelques minutes avant d'entrer dans les titres passés. Il va dans le sens de cacher, jamais de montrer.

### Relecture des corrections des écrans

| Point | État | En bref |
|---|---|---|
| Constat A (un autre lien mort montrait encore le refus, sans relecture de l'état) | **Réglé** | Un refus en attente ne croit plus l'état. Un refus ne naît que faute de session : l'état ne peut plus dire vrai « défi arrêté » à ce moment, donc rien n'est perdu. Le test joue les deux cas, et vérifie que l'état n'est pas relu dans le second. |
| Constat B (la panne sous l'adresse, dans « Signaler ») | **Réglé** | `reglages.js`, ligne 380. Seule la panne part : la phrase d'une copie est un autre texte et reste. Le test joue l'ordre exact du scénario. |
| Remarque (les tests du constat 2 ne jouaient que l'iPhone) | **Réglée**, à la lecture | `1d5aa42` ajoute le cas Chrome ; je ne l'ai pas lancé (voir « Limites »). |

Rien de cassé trouvé : les deux séries du navigateur passent, et le typage de l'interface aussi.

## Ce que j'ai lancé

Base jetable sur le port 55076, `IGNORER_HORAIRES=oui`, fichier par fichier, `node --test --test-concurrency=1` :

| Fichier | Résultat |
|---|---|
| socle `badges` | 37 sur 37 |
| socle `cercle-vu` | 30 sur 30 |
| socle `cercles` | 21 sur 21 |
| socle `moi-entier` | 26 sur 26 |
| socle `revelation` | 18 sur 18 |
| socle `moi` | 22 sur 22 |
| navigateur `defi-arrete` | 15 sur 15 |
| navigateur `reglages` | 59 sur 59 |

- `npx tsc -p tsconfig.json --noEmit` : 0. `npx tsc -p tsconfig.interface.json --noEmit` : 0.
- **Une sonde d'équivalence**, dans ma copie de `revelation.ts` : `vuALaDemande` lisait toujours la vraie marque et, quand la liste n'avait aucune ligne du jour révélé, comparait chaque réponse à celle de la borne, avec une erreur au moindre écart. Les six séries du socle relancées : aucun écart. Un seul test tombe, celui qui compte les lectures (« sans ligne du jour révélé, la révélation ne se recalcule pas », 1 lecture au lieu de 0) : c'est attendu, la sonde lit exprès. Fichier remis à l'identique, comparé octet par octet à `6c33a7e`.
- À la fin : base arrêtée et effacée, `(copie de sonde de la revue)` effacé, sauvegarde de travail effacée. Rien écrit dans `(copie de l’intégration 3)` ni `(seconde copie de l’intégration 3)`.

## Limites

- Revue faite en 25 minutes environ. Les contre-épreuves des auteurs (quatre, sept, et celles des écrans) sont lues dans les messages de commit, pas rejouées.
- La sonde d'équivalence ne vaut que pour les cas que jouent les six séries. L'argument de fond est la lecture du code (la borne est stricte), pas la sonde.
- Je n'ai écrit aucun scénario nouveau à plusieurs cercles ni de surprise d'un proche sur des cartes redistribuées : ils sont jugés à la lecture, et par les tests des auteurs.
- `rien-efface` (le cas Chrome de `1d5aa42`) n'était pas dans les séries demandées : lu, pas lancé. `fuite-export`, `fuite-revelation`, `quitter`, `temperaments`, `droits-pages` non relancés.
- Une limite d'avant demeure, hors de ces commits : un titre figé après que le joueur a tout lu (Le Fidèle arrivé entre 18h00 et 18h11) paraît sans avoir été annoncé. Elle est écrite et acceptée dans `revelation.ts`. Le même cas vaut pour toute ligne écrite après le passage du joueur sur l'étape qui la porte ; je ne l'ai pas sondé.
- Le constat 2 est établi à la lecture, pas joué dans un navigateur.
- Un seul dimanche est joué par les tests (le 1er novembre) ; les changements d'heure ne sont pas essayés.
- Chromium seul pour les écrans.
- « À voir par UX » dans la règle tranchée (la semaine qui se remplit ne doit pas changer de page d'une visite à l'autre) : hors de cette revue de code.
- Autre modèle que les auteurs, mais une partie des angles morts est commune : un second regard, pas un regard indépendant.
