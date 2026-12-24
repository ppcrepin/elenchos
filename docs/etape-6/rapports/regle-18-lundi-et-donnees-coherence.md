<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 18 relue le lundi, et la carte des données selon D-126 : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucun des deux textes ne contredit une décision. Quatre corrections sont à faire avant le Vérificateur (1 à 4), quatre autres sont mineures (5 à 8).

- **Carte des données** : les quatre lignes suivent D-126 (« À aligner », points 5 c et 8), D-125 point 2 et D-119 point 6. D-137 n'est touché par rien.
- **Citations de Juridique** : exactes.
  - Ligne 410 : mot pour mot le texte de `noms-export-d122-juridique-suite.md`, partie 1, comparé en entier.
  - Ligne 439 : mot pour mot (`noms-export-d122-juridique.md`, l. 54).
  - Ligne 413 : les mots du texte 9 (`liens-servis-restauration-juridique.md`, l. 219).
  - Ligne 399 : « l'instant de création du compte du porteur » et « une ligne par jour de message » sont exacts (`alerte-porteur-menage-juridique.md`, parties 4 et 2 ; D-126 points 8 b et 8 c).
- **Règle 18** : c'est une précision, pas une règle nouvelle au sens de D-110 point 3.
  - D-116 point 4 e porte déjà le cas de Malik : « répond au texte du lundi à 20h, puis rouvre à 21h : la même phrase, mot pour mot ».
  - La règle finale de D-126 point 5 e ne laisse changer une relecture que par « la réponse en retard du joueur, ce dimanche ».
  - Le critère de D-115 point 22 est tenu : rien ne change dans ce qu'on joue, devine ou révèle, ni dans qui reçoit un titre.
  - La voie inverse, une relecture qui suit le lundi, relèverait de D-110 point 3.
- **Deux réserves de fond sur la règle 18** : la précision n'est pas au journal (correction 1), et sa lettre se contredit sur l'heure (correction 2).

## Corrections

### 1. La précision de la règle 18 n'est pas au journal (D-102 point 1)

- **Texte actuel** (ligne « Source ») : « Précision du 24 décembre au soir, par délégation (D-102 point 1), d'après Game design […] ; pas encore relue. »
- **Source** : D-102 point 1 dit d'un choix par délégation qu'il « est inscrit au journal […] et dit au porteur après coup, en une ligne ». Le journal s'arrête à D-137, sans entrée pour cette précision. Game design écrit : « Pas de ligne nécessaire dans l'annonce du lot 3 ».
- **Pourquoi une entrée** :
  - elle ferme une limite écrite en D-126 point 5 e : « Non revérifié avec la règle finale : les trois cas de D-116 point 4 e (Nora, Malik, Hugo) » ;
  - elle retient une lecture de « Moi tel qu'il était le dimanche » (D-126 point 5 e, sur D-115 point 24) ;
  - elle change la lettre d'une règle validée par le porteur (D-052 point 1), ce que D-116 et D-126 ont chaque fois inscrit.
- **Proposé** :
  - une entrée courte au numéro libre suivant, « décidé par délégation, renversable » : précise D-126 point 5 e et D-115 point 24 ; D-116 point 4 e tient pour Malik ; ferme le « non revérifié », par raisonnement et non par test ;
  - une ligne au porteur après coup, jointe à l'annonce du lot 3, qui doit déjà redire 5 e ;
  - dans la ligne « Source », « par délégation (D-102 point 1) » devient « par délégation (D-102 point 1 ; D-nnn) ».

### 2. « À la fin du jour de jeu du dimanche » contredit la règle 6 et l'exemple de Hugo

- **Texte actuel** (l. 347) : « La phrase est calculée sur Moi tel qu'il était à la fin du jour de jeu du dimanche : l'entrée et les réponses aux textes jusqu'à celui du dimanche, réponse en retard comprise (règle 6). »
- **Sources** :
  - `regles.md`, l. 109 : « Le jour de jeu […] va de 18h à 18h ». Le jour de jeu du dimanche finit donc le dimanche à 18h00.
  - Règle 6 : la réponse en retard est acceptée jusqu'à 18h10.
  - Exemple de Hugo, deux lignes plus bas : il répond à 18h08, et sa réponse compte.
- **Le défaut** : aucun instant ne convient. Une réponse au texte du dimanche donnée à 18h08 entre ; une réponse au texte du lundi donnée à 18h03 n'entre pas. Le critère est le texte, pas l'heure. C'est ce que fait le code d'après Game design (`k.jour <= dimanche`).
- **Proposé** : « La phrase est calculée sur Moi limité aux textes jusqu'à celui du dimanche : l'entrée et les réponses à ces textes, réponse en retard comprise (règle 6), quelle que soit l'heure de la lecture. Jamais sur le portrait que voit le cercle. » La suite ne change pas.

### 3. Le cas de la première lecture n'est dit nulle part

- **Texte actuel** (l. 337) : « sur le portrait à cet instant (réponse du dimanche comprise, jamais une réponse au texte du lundi ; relue le lundi, voir plus bas) ». L. 347 : « Une réponse au texte du lundi n'y entre pas, même donnée avant une relecture ».
- **Le cas** : le texte du lundi ouvre le dimanche à 18h00. Un joueur peut y répondre à 18h02, puis ouvrir sa révélation à 18h05 pour la première fois. « Jamais » l'exclut aussi, à la première lecture.
- **Ce qui manque** :
  - l'avis de Game design et l'exemple ne traitent que la relecture ;
  - « le portrait à cet instant » reste écrit et dit l'inverse pour ce cas ;
  - l'ancienne lettre, validée par D-052 point 1, y lisait le portrait de l'instant.
- **Ma lecture** : c'est la lettre qui change, pas le fond, comme D-126 l'admet pour 5 b et 5 e. La réponse du lundi appartient à la semaine suivante (règle 18, forme 2 : « les 7 textes de la semaine ») et compte au dimanche suivant.
- **Proposé** :
  - l. 337 : « sur le portrait du dimanche : l'entrée et les réponses aux textes jusqu'à celui du dimanche (réponse en retard comprise ; jamais une réponse au texte du lundi, même donnée avant la première lecture ; relue le lundi, voir plus bas) » ;
  - l. 347 : « même donnée avant une relecture » devient « même donnée avant la première lecture ou avant une relecture » ;
  - l'entrée de la correction 1 nomme ce cas.

### 4. La ligne « Source » prête à D-126 ce qu'il ne dit pas, et affirme sans réserve

- **Texte actuel** : « D-116 point 4 e (cas de Malik), qui tient avec la règle finale de D-126 point 5 e ; D-126 point 5 e précise D-115 point 24 (« Moi tel qu'il était le dimanche ») et date par le jour de jeu, pas par le jour civil. […] le code fait déjà ainsi, rien ne change pour aucun joueur ».
- **Sources** :
  - D-126 point 5 e : « Le retrait et la version sont datés par le jour de jeu ». Il date les corrections de textes, pas les réponses.
  - D-126 point 5 e : les trois cas sont « non revérifiés ». Game design les a repris « par raisonnement et non par test », et n'a lu ni les tests ni le client.
- **Proposé** : « Une réponse au texte du lundi : D-116 point 4 e (cas de Malik), revérifié avec la règle finale de D-126 point 5 e par Game design, par raisonnement et non par test. D-126 point 5 e précise D-115 point 24 (« Moi tel qu'il était le dimanche ») et date les corrections par le jour de jeu ; cette précision lit de même « le dimanche » pour les réponses : les textes jusqu'à celui du dimanche. […] le code fait déjà ainsi (lu, pas joué ; un test est demandé), rien ne change pour aucun joueur ; pas encore relue. »

### 5. Ligne 413 : la condition de D-126 n'est pas dite remplie

- **Texte actuel** (colonne des sources, inchangée) : « Proposé, à confirmer par UX ; `jeu/CONTRAT.md`, 2.4 ; D-118, point 3 […] ; Juridique, 24 décembre 2026 ; […] ».
- **Source** : D-126, « À aligner » : « Juridique, texte 9, facultatif ; lu dans le schéma, pas joué : à vérifier par Back-end d'abord ».
- **Constat** : le rapport de l'auteur a lu le schéma, les migrations 0002 à 0020, le ménage et un test, sans le lancer. Il ne dit pas si l'auteur est Back-end.
- **Proposé**, à ajouter à la colonne des sources : « lien servi : Juridique, texte 9 (D-126, « À aligner ») ; lu dans le schéma et dans un test à `78be31b`, pas joué ». Si l'auteur n'est pas Back-end, faire confirmer par lui.
- **Reste dû, hors du diff** : `jeu/src/base/carte.ts`, l. 129, dit encore « tant que le cercle existe » (limite de l'auteur). Les deux cartes se contredisent jusqu'à l'intégration.

### 6. Ligne 410 : la colonne des sources ne nomme pas D-126

- **Texte actuel** : « D-122, point 2, et sa lecture retenue par délégation le 24 décembre 2026 ».
- **Proposé** : « D-122, point 2, et sa lecture retenue par délégation le 24 décembre 2026 (D-126, points 5 b et 5 c) ».
- C'est un ajout au texte de Juridique, écrit avant que l'entrée ait son numéro. À signaler comme tel.

### 7. Ligne 399 : le statut de la relecture

- **Texte actuel** : « L'alerte qui le prévient est construite et relue, pas encore en ligne (intégration 3, lue à `78be31b`) ».
- **Source** : les deux revues citées par l'auteur rendent « OK avec corrections ». L'auteur signale un commit plus récent (`252a858`), non lu, et une correction demandée avant la mise en ligne de l'outil.
- **Proposé** : « construite et relue (OK avec corrections), pas encore en ligne ».
- À savoir : « l'état au 24 décembre » de D-126 dit encore l'alerte « à demander ». C'est le journal qui date, pas la carte.

### 8. Règle 18 : la question ouverte des réponses d'entrée

- **Texte actuel** (l. 347) : « l'entrée et les réponses aux textes jusqu'à celui du dimanche », sans réserve.
- **Source** : D-126 point 5 e, « Laissées ouvertes » : « pour la version publique, la date des réponses d'un second trio […] à trancher avant de lever la suspension de D-065 point 2 ». Game design le redit dans ses limites.
- **Proposé**, à la suite de « Cas non décidé » : « Cas non décidé (D-126 point 5 e, « Laissées ouvertes ») : les réponses d'entrée n'ont pas de date. Si un second trio existait, une entrée faite le lundi changerait la phrase relue. Fermé pendant l'essai (D-065 point 2). »

## Décisions modifiées

- **Signalées par le livrable** : aucune modification. Les précisions sont dites : D-119 point 6 par D-126 point 8 c ; D-116 point 4 e, D-115 point 24 et D-126 point 5 e dans la ligne « Source ».
- **Non signalées** : la lettre « sur le portrait à cet instant » (règle 18, D-052 point 1) change pour la première lecture (correction 3). L'absence d'entrée au journal (correction 1).

## Contradictions internes

- La correction 2 : la fin du jour de jeu face à la réponse en retard.
- La correction 3 : « à cet instant » face à « jamais une réponse au texte du lundi ».
- Ligne 399 : « le porteur en est prévenu » puis « l'alerte ne voit pas tous les jours sans ménage ». La ligne le dit elle-même, comme D-126 point 8. Pas un défaut.

## Lignes rouges

Aucune touchée. La donnée de la ligne 410 reste « sans leur sens » et visible du seul joueur. L'alerte ne va qu'au porteur, sans rien de personnel (D-125 point 2 ; D-126 point 8 a).

## Statuts inexacts

- Corrections 5 et 7.
- Le retrait de « proposé » pour l'alerte est juste : D-125 point 2 est une décision du porteur.
- « Pas encore relu par le Vérificateur », pour le guide : aucun rapport de relecture trouvé sous ce nom.

## Vocabulaire

Juste : « tension », « nette », « curseur », « texte », « révélation », « Moi », « cercle ».

- « Phrase de la semaine » (carte) et « phrase du dimanche » (règle 18) vivent ensemble dans les sources (titre de D-122, clé d'export, règle 18). Pas un glissement.
- « Ménage » dans la carte et « nettoyage » pour le porteur : voulu (D-126 point 8 a).
- « Jamais en base », pour le réglage : sourcé (Back-end, l. 97). L'instant lui-même est en base, comme date du compte. La phrase peut se lire de travers : à voir par le Vérificateur.

## Hors sources

- **Hypothèses raisonnables** : « une fois ce jour-là, entre 9h et 17h30 » et « sur les seuls appareils du compte du porteur ». Ils viennent du plan de Back-end et du code lu par l'auteur, pas du journal. Ils sont compatibles avec D-125 point 2 et D-126 point 8.
- **Inventions** : aucune.

## Décisions antérieures touchées par ce rapport

Aucune. Je demande une entrée nouvelle (correction 1), qui préciserait D-126 point 5 e et D-115 point 24.

## Limites

- **Journal lu en partie.** J'ai lu D-102, D-110, D-116 point 4 e, D-122, D-125, D-126 en entier, D-137 et D-119 point 6. Je n'ai pas relu `decisions.md`, `projet.md` ni `vision.md` en entier, faute de temps. Je n'ai pas lu le texte de D-115 points 22 et 24 : je les cite d'après D-116 et D-126.
- **Aucun code lu.** Ce que fait le code vient des rapports de l'auteur et de Game design. Le cas de la première lecture (correction 3) est déduit de la requête citée par Game design, pas joué.
- **Rapports cités non ouverts.** Je n'ai pas lu les deux revues de l'alerte ni le guide `alerte-du-nettoyage.md`. Leur verdict est repris du rapport de l'auteur.
- **Hors du diff.** `docs/produit.md` (D-122, « À aligner »), `jeu/CONTRAT.md` 2.12 et la note sous le tableau de `donnees.md` (« tensions nettes ») restent à aligner.
- **Juridique n'a pas relu sa ligne 410 sous la règle finale de 5 e** (limite de l'auteur). Je n'y vois pas de contradiction. Son cas rare, où « parmi elles » serait faux après une correction d'étiquette, demeure.
- **À observer avec de vraies personnes** : un joueur qui répond au texte du lundi à 18h02, puis lit sa phrase, remarque-t-il l'écart avec Moi ?

Fichiers :
- `(scratchpad de la session)/diff-regle18-donnees.txt`
- `docs/etape-6/regles.md` (l. 109, 195, 337, 347 et ligne « Source » de la règle 18)
- `docs/etape-6/donnees.md` (l. 399, 410, 413, 439)
- `docs/decisions.md` (D-102 l. 924 ; D-116 l. 1511 ; D-122 l. 3034 ; D-125 l. 3075 ; D-126 l. 3095 à 3336 ; D-137 l. 3512)
- `docs/etape-6/rapports/donnees-d126-construit.md`
- `docs/etape-6/rapports/phrase-dimanche-relue-lundi-game-design.md`
- `docs/etape-6/rapports/noms-export-d122-juridique-suite.md`
- `docs/etape-6/rapports/noms-export-d122-juridique.md`
- `docs/etape-6/rapports/liens-servis-restauration-juridique.md`
- `docs/etape-6/rapports/alerte-porteur-menage-juridique.md`
- `docs/etape-6/rapports/alerte-porteur-menage-backend.md`
