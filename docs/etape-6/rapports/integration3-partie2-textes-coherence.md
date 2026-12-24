<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 3, seconde partie : les textes, le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est contredite par les textes du diff. Trois réserves sont à lever avant la mise en ligne (corrections 1 à 3).

- **Mes onze corrections sont posées**, mot pour mot ou presque. Deux retouches : corrections 4 et 5.
- **La correction 4 partielle est juste.** Écrire « en sont prévenus sur cet écran » aurait été faux tant que les deux interrupteurs sont éteints. Mais l'état qu'elle décrit s'écarte de D-121 (correction 1).
- **Le lien rouvert qui dit « Tu es déjà dans … »** ne contredit aucune décision : il suit D-120 point 9. La source citée par l'intégrateur n'est pas la bonne (correction 7).
- **La phrase `horsLigne`** est exacte sur le fond, mais donne au porteur un geste que son guide n'a pas (correction 6).
- **D-137 est suivi sur le fond**, sans son statut ni la condition de Juridique (correction 3).
- **« devinettes » dans les Réglages ne se corrige pas** : ce sont des mots décidés. Ma correction 11 de la première partie avait tort sur sa raison (voir « À ne pas corriger »).

Je n'ai pas pu lire la copie de l'intégration 3 : je ne l'ai pas trouvée sous `/home/user/elenchos`. Tout ce qui suit repose sur le diff, le rapport de l'intégrateur et le journal.

## Réponses aux cinq questions

**1. Les onze corrections.**

| N° | État | Remarque |
|---|---|---|
| 1 | Posée | Cinq endroits du contrat. Il manque un point final au tiret de N18 (détail). |
| 2 | Posée | Une coquille en tête : « dans l'application . Et D-121 ». |
| 3 | Posée | Conforme à D-121 point 3. |
| 4 | Posée en partie, à raison | Voir correction 1. |
| 5 | Posée | La phrase devient fausse le jour où « Quitter » est en ligne (correction 1). |
| 6 | Posée | Les quatre endroits. Conforme à D-126 points 5 c et 5 e (l. 3250 et 3252 du journal). |
| 7 | Posée | « posée au départ » est imprécis (correction 5). |
| 8 | Posée | Le journal porte maintenant l'écart (précision sous D-126, l. 3340). |
| 9 | Posée | Statut exact de D-126 point 8 d. |
| 10 | Posée | 2.13, tête et partie 8. |
| 11 | Posée | Voir « À ne pas corriger » pour le mot « devinettes ». |

**2. Les choix de l'intégrateur (partie 3 de son rapport).** Aucun ne contredit une décision du porteur.
- **Point 1.** Le constat 7 de l'intégration 1 est une correction de revue (`integration1-corrections-construit.md`, commit `d46a745`). Je n'en trouve aucune entrée au journal. D-120 point 9, plus récent, décide l'inverse par délégation : « un seul texte pour tous les cas » ; « Pour un lien suivi, « déjà membre » vaut une entrée : pas de phrase ». L'avis d'UX qu'il cite traite ce cas exact (cas 3 : « Marie est entrée ailleurs pendant que ce téléphone jouait le défi ») et garde l'écran : « Le titre explique pourquoi le défi a disparu ». Garder le lot 7 est donc le bon choix.
- **Point 10** (contraste laissé rouge). D-136 point 1 fixe `#D8CEC4` et annonce 6,20 au point le plus faible. La mesure tombe à 5,79 après le resserrement. Le seuil de 4,5 tient, donc D-136 n'est pas contredit, mais son chiffre ne vaut plus. À dire sous D-136 quand la Direction artistique aura tranché.
- **Points 2 à 9 et 11** : rien à signaler côté décisions. Le point 11 applique D-134 point 4.

**3. La phrase `horsLigne`.** Voir correction 6.

**4. Les restes de texte.** Voir corrections 4, 8 et 9, et « À ne pas corriger ».

**5. D-137.** Voir correction 3.

## Corrections à faire avant la mise en ligne

### 1. « Quitter » en ligne avec ses trois interrupteurs éteints : écart à D-121

Source : D-121 point 3, « Ils sont effacés quand le joueur quitte son dernier cercle. L'écran de départ le prévient. » ; D-121 point 2, « Le dernier à partir en est prévenu sur l'écran de départ. » ; D-121, « Ce qui en découle » : l'effacement des cercles vides « s'allume avec elle [la mise en ligne de « Quitter »], pas avant ».

- **Le point C est le plus net.** Le serveur efface déjà Le Mesuré et Le Tranché au départ du dernier cercle, et la ligne qui prévient n'est pas montrée (`QUITTER_POINT_C` faux). Le joueur perdrait un tempérament sans avoir été prévenu. Dans les faits, aucun tempérament n'existe avant le 21 février 2027 environ (contrat, 2.11) : l'écart est sans effet d'ici là, mais il est réel.
- **Le point A.** Si la version part avec `EFFACER_LES_CERCLES_VIDES` faux, « Quitter » est en ligne sans l'effacement, contre « Il s'allume avec elle ».
- **Fichiers** : `jeu/public/ecrans/reglages.js` (l. 91-92), l'interrupteur `EFFACER_LES_CERCLES_VIDES`, `jeu/CONTRAT.md` 2.6.
- **Proposé, deux voies.** Je recommande la première : c'est ce que D-121 décide.
  - Allumer les trois dans la version qui met « Quitter » en ligne, après relecture. Le contrat 2.6 devient alors :
    - actuel : « Cet effacement est coupé dans le code jusqu'à la mise en ligne de « Quitter » (D-117 point 8, D-121) : d'ici là, le cercle reste, vide. » et « y sont écrites, mais pas encore montrées : `QUITTER_POINT_A` et `QUITTER_POINT_C` […] restent faux. »
    - proposé : « Le dernier à partir, et celui qui perd Le Mesuré ou Le Tranché, en sont prévenus sur cet écran (D-121 points 2 et 3). » La phrase « coupé dans le code » est retirée.
  - Ou les laisser éteints, avec une précision au journal sous D-121 (écart, raison, date d'allumage), et allumer au moins `QUITTER_POINT_C`, puisque le serveur efface déjà.

### 2. « Qui, durée, droits » : à vérifier par Juridique avant « Quitter »

- `QDD_EN_PAGES` reste faux, et le texte prévu n'est pas construit. Ce n'est pas un reste de texte : c'est un texte de droits.
- Source : D-117, « À aligner » (l. 2014 du journal) : `VUS.carte` et `departs_gardes_35_jours` sont « Bloquant avant la mise en ligne de « Quitter » pour le journal (Juridique) ». D-115 point 12 fixe la ligne de « Ce qui est gardé » sur la marque d'un cercle quitté.
- Je n'ai pas pu vérifier si le texte montré aujourd'hui (forme sans pages) porte ces lignes : la marque `cercle_quitte`, le journal des départs gardé 35 jours, le réglage de l'alerte.
- Proposé : Juridique dit, avant la mise en ligne, si le texte montré suffit. Les commentaires « jusqu'à l'intégration 3 » de `jeu/public/ecrans/droits-pages.js` (l. 25 et 45) et de `jeu/tests/navigateur/n6-prevu.ts` (l. 1) suivent sa réponse.

### 3. D-137 dans `jeu/DECISIONS-TECHNIQUES.md` (1.7, l. 177) : le statut et la condition manquent

Le fond est fidèle à D-137 point 1 : l'ordre des gestes, les 30 jours, la limite de l'iPhone, le remède. Trois manques.

- **Statut.** Actuel : « (D-137 point 1) ». Proposé : « (D-137 point 1, décidé par délégation, renversable) ».
- **La condition de Juridique.** Actuel : « elles gardent le message de 18h vers les anciens appareils, qui portera l'avis aux joueurs ». D-137 : ce message exceptionnel (D-078 point 2) « ne l'est pas encore [construit] : à traiter avant le lancement public ». Le futur simple présente comme acquis ce qui ne l'est pas. Proposé : « …vers les anciens appareils : c'est par lui que passerait l'avis aux joueurs (D-078 point 2), qui reste à construire avant le lancement public (condition de Juridique, D-137 point 1) ».
- **Le cas inverse.** Proposé, en une phrase : « Seul cas où supprimer les sessions servirait : la base elle-même a pu être modifiée ; on le signale avant de rouvrir, et cela relève de la restauration (D-120). »

### 4. `jeu/src/base/LISEZMOI.md`, ligne 0014 : « gardée tant que le compte existe »

Contredit D-115 point 12 (« ne se pose qu'au départ qui laisse le joueur sans cercle, et part dès qu'il entre dans un cercle »), la ligne 0015 du même tableau et le contrat 2.6 corrigé.

- Actuel : « la marque d'avoir quitté au moins un cercle (`vu.objet` : `cercle_quitte`), sans jour ni cercle, gardée tant que le compte existe, qui fait passer `premierCercle` à faux ».
- Proposé : « …sans jour ni cercle, effacée dès que le joueur est de nouveau dans un cercle (0015 ; D-115 point 12), qui fait passer `premierCercle` à faux ».

### 5. `jeu/CONTRAT.md`, 2.6 et partie 9 point 11 : « posée au départ »

- Actuel, aux deux endroits : « une marque sans jour ni cercle dans la table `vu` (`cercle_quitte`), posée au départ, effacée dès qu'il est de nouveau dans un cercle ».
- Proposé : « posée au départ qui le laisse sans cercle (D-115 point 12) ».
- À confirmer dans le code avant d'écrire : D-115 dit que la demande a été faite au lot 7, pas qu'elle est construite. Si la marque se pose encore à chaque départ, la ligne de « Ce qui est gardé » (D-115 point 12, troisième phrase) est à revoir aussi.

### 6. `jeu/outils/alerte-porteur.ts`, `PHRASES_ESSAI.horsLigne`

Comparée au guide `docs/etape-6/sortie/alerte-du-nettoyage.md` :
- **Juste** : le vouvoiement, « Essai impossible : », « Rien n'a été envoyé. », aucune valeur ni secret. Le guide n'a pas à la citer : il renvoie « Toute autre phrase » à l'équipe, comme pour `envoi`, `appareil` et `refus`.
- **Pas juste** : « Lancez-le là où tourne le serveur. » Le guide ne connaît qu'un geste, la commande `scalingo run`, donc déjà chez l'hébergeur. Le porteur qui lit cette phrase a fait ce qu'on lui demande. Elle lui dit le contraire, et lui propose un geste que le guide n'a pas. Le rapport de l'intégrateur note que la présence de `CONTAINER` dans `scalingo run` n'est pas vérifiée : le cas peut arriver.
- Actuel : « Essai impossible : les réglages pour envoyer un message sont là, mais l'outil ne tourne pas chez l'hébergeur. Lancez-le là où tourne le serveur. Rien n'a été envoyé. »
- Proposé, à relire par UX : « Essai impossible : les réglages pour envoyer un message sont là, mais l'outil ne se reconnaît pas chez l'hébergeur. Rien n'a été envoyé. Écrivez cette phrase à l'équipe. »
- Dans le guide, le renvoi « Le code, lu au commit `11e8f21` » est à mettre à jour avant l'envoi.

### 7. Le rapport de l'intégrateur, partie 3, point 1 : citer la décision

- Actuel : « Je garde le lot 7, validé par la revue la plus récente ».
- Proposé : « Je garde le lot 7 : c'est D-120 point 9 (décidé par délégation), d'après l'avis d'UX, cas 3 (`deja-membre-premier-dessin-ux.md`). Cela défait la correction du constat 7 de l'intégration 1 (`d46a745`). »
- Deux vérifications que je n'ai pas pu faire dans le code :
  - le texte de l'écran est « L'ouvrir ne change rien. », et non « Il n'a pas servi. » (D-120 point 9) ;
  - après « Rejoindre » sur le même téléphone, on arrive toujours sur Aujourd'hui, sans cet écran. C'est l'autre bug de la même famille, et une phrase préparée pour le porteur le dit corrigé (`annonce-chrome-24-verificateur.md`, l. 73). Le test réécrit ne doit pas avoir emporté celui-là.

## Corrections qui peuvent suivre la mise en ligne

### 8. Commentaires du code en retard

- `jeu/src/serveur/routes/moi.ts`, l. 23. Actuel : « appellera (lot 3) ». Proposé : « appelle, depuis l'intégration 3 ».
- `jeu/src/base/effacement.ts`. Actuel : la clé `REGLAGES.quitter.dernier`, qui n'existe plus. Proposé : le nom réel de la ligne qui prévient le dernier à partir. D-121 nomme `texteVide`, `gardeVide` et `gardeSeulVide` ; je n'ai pas pu lire laquelle le code porte. À faire au plus tard quand `EFFACER_LES_CERCLES_VIDES` s'allume : ce commentaire relie l'effacement à sa ligne d'avertissement.
- `jeu/public/textes/commun.js`, l'ancienne phrase « Trop de demandes… » dans un commentaire. D-119 point 5 e (« ne reste nulle part ») vise la phrase du serveur muet. Je n'ai pas cherché de décision équivalente pour celle-ci. Sans effet à l'écran ; à retirer par cohérence avec le commentaire voisin.

### 9. Détails du contrat et du journal

- `jeu/CONTRAT.md`, tête. Actuel : « dans l'application . Et D-121 ». Proposé : « dans l'application. Et D-121 ».
- `jeu/CONTRAT.md`, partie 11, tiret de N18 : un point final après « (D-119 point 5 e) ».
- `jeu/src/base/LISEZMOI.md` et `jeu/DECISIONS-TECHNIQUES.md`, l'écart sur les numéros : ajouter « (consigné sous D-126, précision du 24 décembre au soir) ».
- Sous D-136 point 1 : la mesure de 6,20 ne vaut plus après le resserrement (5,79 et 5,56). À écrire avec la réponse de la Direction artistique.

## À ne pas corriger

- **« devinettes » dans `jeu/public/textes/reglages.js`** (l. 182, 185, 288). Le mot est décidé pour ces écrans. Le journal fixe « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. » mot pour mot (D-117, l. 1774 et 1850). Les deux autres lignes sont des textes de droits, qui reviennent à Juridique. Les changer modifierait D-117.
- **Mon erreur.** Ma correction 11 de la première partie disait du mot « devinettes » : « Le mot n'est pas du projet. » C'est faux pour les textes du jeu. Le remplacement fait dans le `LISEZMOI` (« attributions ») reste acceptable : c'est un document technique. Il ne doit pas s'étendre aux écrans.
- **« sa raison toujours écrite »** (contrat 2.10) : le mot de D-115 point 19, déjà laissé.

## Décisions antérieures touchées

Aucune par ce rapport. Il demande d'aligner sur D-115 point 12, D-120 point 9, D-121 points 2 et 3 et D-137 point 1. Il signale un écart à D-121 si « Quitter » part avec ses interrupteurs éteints, et un chiffre périmé sous D-136 point 1.

Rappels, hors du diff, dus le jour de cette mise en ligne :
- D-137 point 3 : la page « Si les données fuient » (phrase du jeu coupé, ligne `ALERTE_PORTEUR`, alerte du nettoyage, départs des cercles) ;
- D-126 point 5 e : la précision de D-122 (seule la première lecture du dimanche annonce une tension) est due au porteur « au plus tard dans l'annonce de la mise en ligne du lot 3 ». Je n'ai pas vérifié qu'elle est dans le message d'après coup du 24 décembre.

## Limites

- **Je n'ai pas lu la copie de l'intégration 3.** Je n'ai trouvé sous `.claude/worktrees/` aucun arbre qui porte `horsLigne`. Les numéros de ligne et les noms de clés viennent du rapport de l'intégrateur. Les corrections 1, 2, 5, 7 et 8 demandent une vérification dans le code.
- **Je n'ai pas relu `docs/projet.md` ni `docs/vision.md`, ni le journal en entier**, contre ma définition : délai de dix minutes. Les lignes rouges du §9 ne sont donc pas repassées une par une. Rien dans le diff ne m'a paru en approcher.
- **Lus en entier** : D-121, D-133 à D-137, D-120 point 9, D-115 point 12, D-126 point 5 e (l. 3246 à 3252), D-126 point 8 et sa précision sur les numéros. Le reste de D-126, D-117 et D-118 n'est lu que par extraits. D-127 à D-132 ne sont pas lus.
- **Le constat 7 de l'intégration 1** : je conclus qu'il n'a pas d'entrée au journal d'après trois recherches de mots. Une entrée formulée autrement a pu m'échapper.
- **Le diff seul.** Les parties du contrat hors du diff ne sont pas relues, comme à la première partie. En particulier la partie 9 point 3, où « un ancien membre » renvoie encore au « lot M ».
- **La correction 6 touche des mots destinés au porteur** : la formule revient à UX. Je ne juge que l'accord avec le guide.
- **À essayer avec de vraies personnes** : rien de nouveau ici. L'écran « Tu es déjà dans … » après un défi fini sur un autre appareil mérite un regard aux essais : le joueur comprend-il pourquoi son défi a disparu ?

## Fichiers

- (scratchpad de la session)/integ3-textes/diff-textes-partie2.txt
- docs/etape-6/rapports/integration3-partie2-construit.md
- docs/etape-6/rapports/integration3-partie1-textes-coherence.md
- docs/etape-6/sortie/alerte-du-nettoyage.md
- docs/etape-6/rapports/deja-membre-premier-dessin-ux.md
- docs/etape-6/rapports/integration1-corrections-construit.md
- docs/decisions.md (D-115 point 12, l. 1160 ; D-117, l. 1774, 1850, 2014 ; D-120 point 9, l. 2972 ; D-121, l. 3006 ; D-126, l. 3246 à 3252, 3281 à 3300, 3340 ; D-136, l. 3479 ; D-137, l. 3508)
