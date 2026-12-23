<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 3 : le dimanche soir — construit

Le lot 3 est construit, testé et commité (`2653901`). Rien n'est poussé.

- Le jeu sert maintenant Le Pas de Côté, Le Sans-Faute et la phrase de la semaine, chacun avec son écran.
- Tous ces écrans tiennent sans défiler, en 375 × 667 comme en 393 × 852, y compris avec des textes à la longueur maximale.
- Vos deux dernières demandes sont faites : la correction du Fidèle, et la fonction qui dit si un joueur a vu une annonce (titres, badges, et aussi le verdict d'une carte).
- **Migration : non.**

## Ce qui a été fait

**Le serveur** (`src/serveur/badges.ts`, nouveau, et `src/serveur/routes/revelation.ts`)
- **Le Pas de Côté** se fige le soir où son texte est révélé.
- **Le Sans-Faute** se fige le dimanche, avec les titres.
- **La phrase de la semaine** : sa lecture est gardée dans `portrait_dimanche`.
- **Les étapes** `badge` et `phrase_semaine` suivent l'ordre du contrat 2.9.
- **Les titres se figent à 18h11**, et non plus 18h10 : la limite du retard plus une minute de marge. J'ai ajouté le test demandé : une réponse datée 18:09:59 compte, et la ligne n'apparaît qu'à 18:11.
- **Les tempéraments du lot 1** se figent dans la même prise, sous point de sauvegarde. Ils ne se figent que pour le dernier dimanche révélé. Un dimanche plus ancien jamais figé s'ouvre sans erreur (testé).
- **Un seul ordre de verrous partout.** D'abord les joueurs, puis les cercles (la clé exacte du lot 1), puis les lignes. Pour le tenir, `GET /api/revelation` travaille en deux temps :
  1. il calcule sans rien écrire, et note ce qu'il faudrait écrire ;
  2. seulement s'il y a quelque chose, il prend les verrous dans l'ordre, puis refait le calcul, qui écrit.
  - Sous le verrou du cercle, il relit les membres.
  - Le test demandé est là : un départ pendant le figeage des titres, sans aucune erreur.
- **Le Fidèle** (votre point 1) : voir plus bas.
- **Ce que le joueur a vu** (votre point 2) : deux fonctions rendues par `creerRevelation`, non branchées : `aVuLAnnonce(c, joueur, cercle, jour, quoi, maintenant)` et `aVuLeVerdict(c, joueur, cercle, jour, ordre, maintenant)`.

**L'interface** (seulement `ecrans/revelation.js` et `textes/revelation.js`)
- **L'écran de badge.** En tête, « Badge rare · {cercle} ».
  - Un titulaire : son visage en grand, sans nom.
  - Plusieurs : leurs visages avec leur nom, et le pluriel (« {noms} décrochent {badge}. », puis « Des réponses nettement contre leur penchant habituel. »).
- **L'écran de la phrase**, avec ou sans curseur.
- **Le vote** : un écran par cercle, repéré « Famille · 1 sur 2 », comme la maquette.
- **`ouvrirFiche(g, texte, retour = null)`** : le paramètre de retour pour le lot 6 ; sans lui, rien ne change.

**Les écrans qui ne défilent pas (D-112)**
- Le Sans-Faute ou Le Fidèle peuvent compter dix titulaires aux pseudos de 24 signes. Dans la forme des maquettes, cela débordait : jusqu'à 518 px sur le petit écran.
- J'ai choisi un ajustement mesuré plutôt qu'une règle au nombre de titulaires. Après le dessin, et avant l'affichage, l'écran se serre seulement s'il défilerait, d'un cran à la fois :
  1. les visages en petit, sans nom (le titre nomme déjà chacun) ;
  2. puis le titre un peu plus petit ;
  3. puis plus de visages.
- Le premier cran qui tient reste. Dix pseudos courts gardent donc la forme des maquettes. L'écran se mesure de nouveau une fois les polices chargées.
- Les deux écrans en profitent, badges et titres : Le Fidèle à dix débordait aussi.
- Je n'ai touché ni `style.css` ni `composants.js`, et je n'ai créé aucune classe : l'ajustement n'utilise que les classes existantes.

## Vos deux demandes du 23 décembre

**1. Le Fidèle : le défaut était dans mon fichier, pas dans `titres.ts`.**
- La règle exigeait sept réponses : `aRepondu: … >= 7`, dans `revelation.ts`.
- Elle demande maintenant une réponse à chaque texte que le calendrier a eu, du lundi au dimanche. Une semaine sans aucun texte n'a pas de Fidèle.
- Je n'ai pas modifié `titres.ts` : il pose la question jour par jour, et le serveur y répond la même chose chaque jour. Son commentaire « aux 7 textes » (ligne 155) est devenu inexact. C'est une ligne à corriger pour qui tient ce fichier.
- Les trois tests demandés :
  - une semaine de six textes : six réponses font Le Fidèle, cinq ne suffisent pas ;
  - une semaine sans texte : aucun Fidèle, ni dans la révélation, ni par le planificateur ;
  - une semaine normale : le test du retard le montre déjà (six réponses sur sept, pas de Fidèle ; sept sur sept, Fidèle).

**2. « A-t-il vu l'annonce ? » : la marque d'étape ne suffisait pas telle quelle. Je l'ai corrigée.**
- **Le défaut.** Le serveur gardait la dernière étape affichée. Or « Revoir » repart du début et signale chaque étape. La marque reculait donc : un joueur qui avait tout vu redevenait « pas vu ». Pour la même raison, la ligne repassait à tort de « Revoir » à « Finir ».
- **La correction, petite et réversible.** La marque garde désormais l'étape la plus avancée, et « fin » reste « fin ». Pour la reprise normale, qui avance toujours, rien ne change. C'est une proposition à valider : elle change la lettre du contrat 2.9.
- **Les étapes distinguent bien chaque annonce** : un titre précis, la surprise, Le Sans-Faute, Le Pas de Côté, chacun pour son cercle.
- **La réponse de `aVuLAnnonce` :**
  - vrai dès le 18h suivant ; faux avant le 18h du jour ;
  - entre les deux, vrai si la marque a atteint la dernière étape qui annonce la chose dans ce cercle. L'étape est signalée à l'affichage, et ces écrans n'ont rien à retourner.
- **Une lecture à trancher par vous.** Si la révélation du joueur n'annonce pas la chose, j'ai suivi la lettre de votre demande : faux jusqu'au 18h suivant.
  - Exemple : Paul n'a pas répondu au texte du dimanche. Sa révélation ne contient pas Le Pas de Côté de Marie. Il ne le verra sous le visage de Marie que lundi à 18h.
  - L'autre lecture, « vrai quand rien n'est annoncé », le montrerait dès 18h. Elle est testée par une contre-épreuve et se change en une ligne.
- **Les titres passés** (complément du lot 4, lecture 3) : même marque, même moment. Ils prennent la réponse `'titres'`.

**3. La surprise sur l'écran d'un proche : pas besoin d'une marque par carte.**
- La marque d'étape suffit :
  - chaque carte a déjà sa propre étape ;
  - cette étape est signalée carte encore fermée ;
  - « Suivant » retourne la carte avant d'avancer.
- Donc : verdict vu dès que la marque a dépassé l'étape de la carte. C'est `aVuLeVerdict`.
- **Limite.** Si Marie retourne la carte puis referme la révélation dessus, le verdict compte comme « pas vu » jusqu'à l'étape suivante ou au 18h suivant. Cela cache trop, jamais trop tôt.
- Pour lever cette limite, il faudrait que l'application signale aussi le retournement. C'est un changement du contrat 2.9 ; je ne l'ai pas fait.

## Commits
- `68a5525` : fusion des corrections du lot 1 (`7d34eab`).
- `766a4df` : fusion des corrections du lot 2 (`4892f63`), commentaire en conflit résolu.
- `47741e2` : fusion du verrou du cercle du lot 1 (`bcede92`).
- `2653901` : le lot 3.

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc` (serveur) et `tsc` (interface) | OK |
| `npm run -s controle` | OK (`(scratchpad de la session) lot3-controle.txt`) |
| `npm run -s build` | 180 réussis, 0 échec |
| Socle complet (base PG 16 jetable, port 55103) | 751 sur 751 |
| Socle des fichiers touchés (badges, révélation, sans base) | 39 sur 39 |
| Navigateur : dimanche-soir et révélation | 57 sur 57 |
| Navigateur : curseurs | 20 sur 20 |
| Captures | 36, dans `(scratchpad de la session) lot3-captures/` |

La base de test est arrêtée et son dossier supprimé.

**Mesures D-112.** Toutes ont été prises en 375 × 667 (zone sûre de 20 px en haut) et en 393 × 852 (59 en haut, 34 en bas). **Aucune n'a été prise en 320 × 568.** Chaque écran tient, avec son bouton principal visible. Place libre restante sur le petit écran :
- phrase la plus longue : 244 px ;
- vote 1 sur 2 : 139 px ;
- badge, trois titulaires aux noms longs : 58 px ;
- badge, dix noms courts : 32 px, forme des maquettes gardée ;
- badge, dix noms longs : 78 px, au dernier cran ;
- badge, huit noms longs : 1 px. Sur un vrai iPhone, l'ajustement se refait avec ses propres polices et descend d'un cran s'il le faut.

## Contre-épreuves (toutes attrapées)
- **Avant cette session :**
  - 13 mutations (verrou, arrivée après la fermeture, phrase figée dès 18h, Sans-Faute non écrit, correction, ordre des badges, entrée exclue, planificateur sans Pas de Côté, phrase sans révélation, référence, éveil, point de sauvegarde, tempéraments jamais figés) ;
  - cinq autres : garde d'heure des tempéraments retirée ; contrôle de la ligne plus récente retiré ; aucun verrou ; aucun pré-verrou ; marge à 0.
- **Depuis :**
  - sans verrou du cercle avant les titres : le test du départ échoue (Vic serait figé Fidèle), et deux autres avec lui ;
  - sans les verrous des joueurs dans la lecture : le test d'attente échoue ;
  - marge à 0 : le test de la réponse de 18:09:59 échoue ;
  - Le Fidèle remis à sept réponses : le test des six textes échoue ;
  - sans la garde « aucun texte » : le test de la semaine vide échoue ;
  - une marque qui recule : le test de `aVuLAnnonce` échoue ;
  - « rien d'annoncé » rendu vrai : ce même test échoue ;
  - le premier titre pris au lieu du dernier : ce même test échoue ;
  - le verdict compté vu dès que la carte s'affiche : le test de `aVuLeVerdict` échoue ;
  - sans l'ajustement des écrans : 15 échecs dans le navigateur.

## Fichiers partagés
- Aucun n'est touché (`routes/index.ts`, `routes.ts`, `CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, `harnais.ts`).
- Une ligne hors de mes fichiers : dans `src/serveur/principal.ts`, l'appel à `figerLesTitresEnAttente` reçoit maintenant `cle: cleReponses` (la clé dont le lot 1 a besoin), avec son commentaire.
- Pour l'intégration : dans `routes.ts`, faire passer `revelation.aVuLAnnonce` et `revelation.aVuLeVerdict` au Cercle et à Moi.

## Changements à porter au contrat (je ne les ai pas écrits)
- **2.9, la phrase :** `phrase_semaine.curseur` peut être `null` quand le portrait est encore flou. Déjà fait dans `src/contrat.ts`.
- **2.9, la reprise :** « reprise rend la dernière étape vue » devient « l'étape vue la plus avancée ; elle ne recule pas pendant Revoir ; une révélation lue jusqu'à la fin le reste ».
- **2.9, le vote :** un écran par cercle, repéré « {cercle} · n sur total ».
- **2.6, 2.10, 2.11 :** ce qui est annoncé ne se montre ailleurs qu'une fois vu, ou au 18h suivant. C'est ce que disent les deux fonctions.
- **Partie interne :** les titres se figent à 18h11.
- **Nouvelles clés de mots** dans `textes/revelation.js` : `avisDuCercle`, `badge.etiquetteDuCercle`, `badge.decrochentPlusieurs`, `badge.pasDeCotePlusieurs`.
- **Pour les décisions techniques :**
  - l'ordre des verrous ;
  - Le Fidèle compté sur les textes de la semaine.

**Aucun `A_ECRIRE`.**

## Ce que le lot 7 doit respecter
Un départ (Quitter, Tout effacer) prend d'abord le verrou de chacun de ses cercles, en ordre croissant, avant toute écriture, `avantDepart` compris. Sinon l'ordre des verrous peut être rompu.

## Limites
- **Deux constantes pour la même marge.** Ma marge d'une minute double celle du lot 2 (`MARGE_APRES_LE_RETARD_MS`, non exportée). À réunir.
- **Un cas rare d'ordre rompu.** Si l'état change entre les deux temps de la lecture, le second peut avoir besoin d'un verrou que le premier n'avait pas vu. PostgreSQL le détecte. La demande échoue alors une fois, et la lecture suivante réussit.
- **Le Pas de Côté se fige toujours dès 18h.** Son texte a fermé la veille à 18h10 : aucune réponse en retard ne peut le changer.
- **Le coût des deux fonctions.** Chaque appel recalcule la révélation du joueur, sans rien écrire. Pour Le Cercle avec plusieurs cercles, l'intégration voudra peut-être une forme groupée.
- **Un cas laissé tel quel pour Le Fidèle.** Un membre arrivé un mardi n'a pas Le Fidèle, même si le lundi n'avait pas de texte. J'ai gardé la règle « pas un membre arrivé en cours de semaine ».
- **Les mesures viennent de Chromium.** Sur iPhone, l'ajustement se refait avec les polices de l'appareil. Il ne se refait pas si la taille d'écran change en cours de route (l'application est en portrait).

## Décisions touchées
- D-112 ; D-014, D-025, D-066 ; D-077 point 3 (les jours sans texte).
- Règles 12, 13, 14 et 18 ; E3 (la marque de la révélation).
- Contrat 2.9.
- Le rapport de Game design du 23 décembre, parties 3 et 4 ; les lectures 3 et 4 du lot 4.

**Migration : non.**
