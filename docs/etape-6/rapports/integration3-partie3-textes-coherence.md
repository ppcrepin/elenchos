<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 3, troisième partie, les textes : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les mots servis aux joueurs sont fidèles à leurs sources, mot pour mot et à leur place. Une réserve de fond, à lever avant la mise en ligne de « Quitter » (écart 1). Le reste est fait de commentaires en retard (écarts 2 à 7), sans effet à l'écran.

- **`REGLAGES.n6` contre 10.1** : les 16 lignes « Après » sont mot pour mot, chacune à la place dite. J'ai recompté 76 lignes, « En bref » compris. Les lignes de l'e-mail (10.2) n'y sont pas, comme demandé. La phrase à retirer du commentaire d'en-tête est retirée.
- **`REGLAGES.effacer.texte` contre D-139 point 3** : mot pour mot. `effacer.pasDeCote` n'existe plus, ni dans `src/` ni dans `public/`. La variante sans cercle n'a pas bougé (D-117 point 4 b).
- **`carte.ts`, ligne `invitation`, contre `donnees.md` l. 413** : même fond. Deux glissements de mots (écart 6).
- **`CONTRAT.md` 2.12** : fidèle à D-126 point 5 c (les trois clés, « copiées telles quelles »). « tensions nettes » n'y est plus. La phrase d'en-tête du fichier, dans `emporter.ts` l. 75, est celle de D-126, mot pour mot.
- **`CONTRAT.md` 2.6** : fidèle à D-121 points 1 à 3 et à « Ce qui en découle ». Un reste (écart 5). Le contrat ne cite pas la confirmation « Tout effacer ? » : rien n'y contredit D-139.
- **Les trois interrupteurs** sont à `true` dans le code : `EFFACER_LES_CERCLES_VIDES` (`src/base/effacement.ts` l. 174), `QUITTER_POINT_A` et `QUITTER_POINT_C` (`public/ecrans/reglages.js` l. 94-95). `QDD_EN_PAGES` aussi. La condition de D-139 point 4 est tenue.

## Les écarts

### 1. La condition des deux lignes « Si ton entrée s’arrête… » n'est tenue que dans Chrome (réserve de fond)

- **Source**, 10.6 : la ligne est vraie si « l'écran du lien mort offre « Effacer mes réponses » à l'invité dont le défi s'arrête ». Et : « sans cet écran et son test, c'est « Quitter » qui ne part pas. Revenir à la forme « Avant » ne suffit pas. »
- **Le rapport de l'auteur** : « La condition de chaque ligne (10.6) est tenue dans cette version » et « « Quitter » peut donc partir ».
- **Le code** : `PREMIERE_FABRICATION_DEFI_ARRETE` vaut `null` (`src/serveur/routes/entree.ts` l. 91). `connaitDefiArrete` rend donc faux pour toute application iPhone, celle de cette version comprise. Elle reçoit `dehors` et montre l'accueil, pas l'écran « Ce lien ne marche plus ». Une page Chrome restée ouverte sur la version d'avant aussi.
- L'auteur le dit dans ses limites (« Une page d'avant au milieu d'un défi arrêté voit l'accueil ») et dans « À faire au départ de la fabrication », mais ne le relie pas à 10.6.
- **Conséquence** : dès que « Quitter » est en ligne sur le serveur, un invité qui joue son défi dans l'application iPhone, et dont l'invitant quitte le cercle depuis Chrome, n'a pas l'écran qui rend vraie « tu peux les effacer toi-même avant ».
- **Ce que je n'ai pas vérifié** : si l'accueil offre un autre chemin vers « Effacer mes réponses » à ce joueur provisoire, et si un invité peut être au milieu d'un défi dans l'application actuelle.
- **Proposé** :
  - dans le rapport, texte actuel : « La condition de chaque ligne (10.6) est tenue dans cette version ». Texte proposé : « …est tenue dans cette version, sauf une : l'écran du défi arrêté n'est servi qu'aux pages Chrome de cette version. L'application iPhone ne le reçoit pas tant que `PREMIERE_FABRICATION_DEFI_ARRETE` n'est pas écrit. » ;
  - Juridique dit, avant la mise en ligne, si « Quitter » peut partir dans cet état : c'est sa condition (constat 7).

### 2. `public/textes/reglages.js`, en-tête, l. 17-20 : « Quitter un cercle » dit « pas posée »

- Actuel : « Les lignes à condition de Juridique : « Quitter un cercle » et TestFlight ne sont pas posées (la première est sans objet dans la version 1.0 ; la seconde n'est jamais posée… ».
- Source : 10.1, la ligne de « Quitter » « remplace la ligne à condition de `sortie/juridique.md` (l. 172) » ; D-139 point 1. Elle est posée (l. 320).
- Proposé : « Les lignes à condition de Juridique : celle de « Quitter un cercle » est remplacée par la ligne de D-139 point 1, posée à l'intégration 3 (mots-jeu-entier.md, 10.1) ; celle de TestFlight n'est jamais posée… ».

### 3. Même fichier, l. 275-276 : la source de la ligne « Ton portrait est calculé… »

- Actuel : « la phrase de Juridique, mot pour mot (docs/etape-6/rapports/premier-jour-juridique.md) ; elle dit qui le voit, et qu'il est calculé. »
- Source : 10.1, « Source : proposition de ce fichier, corrigée après Cohérence ». La phrase de Juridique est l'« Avant ».
- Proposé : « Jeu entier : la ligne de mots-jeu-entier.md, partie 10.1 (proposition de ce fichier, corrigée après Cohérence) ; elle remplace la phrase de Juridique du premier jour. »

### 4. Même fichier, l. 184-185 : « Les mêmes mots que la page »

- Actuel : « Les mêmes mots que la page « Qui, durée, droits » (« Tes droits », 1re ligne), apostrophe comprise. »
- La page dit « Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle… ». L'écran dit « Dans chaque cercle, tes titres passés restent… ». Seul « tant que quelqu’un y est encore » est commun (D-139 points 2 et 3).
- Proposé : « La même demi-phrase que la page « Qui, durée, droits » (« Tes droits », 1re ligne) : « tant que quelqu’un y est encore », apostrophe comprise. »
- Même fichier, l. 228-246 : le commentaire de `n6` est resté au-dessus de `droitsPages`, séparé de `n6` par celui des pages. À redescendre juste au-dessus de `n6`.

### 5. `CONTRAT.md` 2.6, l. 321 : « dit si « Qui, durée, droits » la nomme »

- Actuel : « C'est une donnée gardée de plus : Juridique la porte à la carte des données et à « Emporter mes données », et dit si « Qui, durée, droits » la nomme. »
- Source : D-115 point 12 et 10.1. La page la nomme (« Ce qui est gardé », « Si tu as quitté un cercle : une marque qui le dit… »).
- Proposé : « …elle est à la carte des données, dans « Emporter mes données », et « Qui, durée, droits » la nomme (« Ce qui est gardé » ; D-115 point 12). »
- Détail voisin, l. 319 et 471 : « ses titres passés restent sous « un ancien membre » » sans limite. La ligne 322 et 2.11 (l. 440) disent la limite. Proposé : ajouter « tant que ce cercle existe (D-121 point 2) » aux deux.

### 6. `src/base/carte.ts`, ligne `invitation` : deux mots qui glissent

- Actuel : « ne fait lire l’invité que 7 jours après sa liaison ». Cela se lit aussi « seulement à partir du 7e jour ». Le test cité par l'auteur dit l'inverse (lisible une minute avant, plus rien une minute après). Proposé : « ne fait lire l’invité que pendant les 7 jours qui suivent sa liaison ».
- Actuel : « Score d’entrée ». `donnees.md` l. 413 et la ligne `miroir` de la même carte disent « score du défi ». Proposé : « Score du défi ».
- Le reste est fidèle : lien jamais servi, lien servi, lien de créateur. La carte ajoute le lien de relecture (30 jours), que `donnees.md` porte ailleurs (l. 214 et 283) : pas un écart.
- Le champ n'est servi à personne, d'après l'auteur. Non vérifié.

### 7. `src/serveur/routes/entree.ts`, l. 94-95 : un commentaire qui contredit les écrans

- Actuel : « aujourd'hui, ses écrans le montrent comme l'accueil : public/ecran.js ».
- `public/ecran.js` (l. 17 et 121) mène `defi_arrete` à l'écran « Ce lien ne marche plus » (`ecrans/defi-arrete.js`).
- Proposé : « ses écrans montrent « Ce lien ne marche plus » : public/ecran.js, ecrans/defi-arrete.js ». À confirmer par l'auteur : je n'ai lu que ces deux fichiers.

## Les corrections de mon rapport de la deuxième partie

| N° | État | Vu dans la copie |
|---|---|---|
| 1 | Faite | Les trois interrupteurs à `true`. Contrat 2.6, l. 322 et 326 : « coupé dans le code » retiré, la phrase proposée posée. |
| 3 | Faite | `DECISIONS-TECHNIQUES.md` l. 177 : le statut, la condition de Juridique et le cas inverse, aux mots proposés. |
| 4 | Faite | `src/base/LISEZMOI.md` l. 22 : « effacée dès que le joueur est de nouveau dans un cercle (0015 ; D-115 point 12) ». |
| 5 | Faite dans les textes | Contrat l. 321 et 913 : « posée au départ qui le laisse sans cercle (D-115 point 12) ». Je n'ai pas relu `quitter.ts`. |
| 7 | Vérifiée à moitié | `public/textes/entree.js` l. 145 : « L’ouvrir ne change rien. » Le retour à Aujourd'hui après « Rejoindre » : je m'en remets aux tests de l'auteur. |
| 8 | Faite | `moi.ts` l. 23 : « appelle, depuis l'intégration 3 ». `REGLAGES.quitter.dernier` n'est plus nulle part ; `effacement.ts` nomme `texteVide`, `gardeVide`, `gardeSeulVide`. `commun.js` : la phrase ne reste que comme clé servie (l. 115). |
| 9 | Faite, sauf le journal | La coquille de tête n'y est plus. Le point final de N18 y est (l. 968). « (consigné sous D-126…) » posé dans `LISEZMOI` et `DECISIONS-TECHNIQUES`. La note sous D-136 : le journal porte une fois « 5,79 », pas relu en contexte. |

Hors de la liste demandée :
- **Correction 2** : le texte de droits est posé, et il vient de Juridique (10.1). Elle se ferme avec l'écart 1.
- **Correction 6** : la phrase `horsLigne` a changé et ne propose plus le geste absent du guide. Sa formule revient à UX.

## Décisions antérieures touchées

Aucune par ce rapport. L'écart 1 demande de tenir la condition de 10.6 (Juridique, constat 7), que D-139 point 4 et D-121 supposent.

## Limites

- **Je n'ai pas relu `docs/projet.md`, `docs/vision.md` ni le journal en entier**, contre ma définition : délai de douze minutes. Lus : D-121, D-139, D-126 point 5 c et 5 e, la partie 10 de `mots-jeu-entier.md` (10.1, 10.2, 10.6, 10.7). Les lignes rouges du §9 ne sont pas repassées une par une.
- **10.6, lignes que je n'ai pas vérifiées dans le code** :
  - les deux conditions de Juridique sur la ligne du curseur (rien avant 18h ; rien ne facilite la comparaison, « règle écrite et testée »). L'auteur cite deux tests ; je n'ai pas cherché la règle écrite ;
  - « huit grandes tensions », qui dépend de D-081 point 5, non relu ;
  - le portrait vu par le cercle, « Ses surprises », le journal des départs : je m'en remets au relevé de 10.6 et au rapport.
- **L'écart 1 repose sur la lecture de trois fichiers**, sans jouer le cas. Ce que montre l'accueil à un joueur provisoire n'est pas lu.
- **L'effacement après 12 mois** est promis par la page (« Combien de temps », 3e ligne) et par `dureeInactivite`, et n'est pas construit. Ce n'est pas nouveau : D-139 point 5 le laisse ouvert, avec une échéance. Je ne l'ai pas compté comme écart.
- **« Une invitation vaut 7 jours »** (page) à côté d'un lien servi gardé « tant que l'invitant est dans le cercle » (carte) : validité contre conservation. 10.3 ne touche pas cette ligne. À poser à Juridique si ce n'est pas déjà fait ; je n'ai pas cherché son avis.
- **Les autres surfaces** (`/confidentialite`, `WEB.n6.ajouts`, la feuille de la carte) ne sont pas relues : elles lisent `REGLAGES.n6`, d'après l'auteur.
- **À essayer avec de vraies personnes** : la ligne du curseur (« un proche attentif peut deviner… ») est longue et abstraite. Un joueur comprend-il ce qu'elle lui apprend ?

## Fichiers

- (copie de sonde de la revue) jeu/public/textes/reglages.js
- (copie de sonde de la revue) jeu/src/base/carte.ts (l. 129)
- (copie de sonde de la revue) jeu/CONTRAT.md (l. 319-326, 440, 471, 487, 913, 968)
- (copie de sonde de la revue) jeu/src/serveur/routes/entree.ts (l. 85-107)
- (copie de sonde de la revue) jeu/public/ecran.js (l. 17, 121)
- (copie de sonde de la revue) jeu/public/ecrans/defi-arrete.js
- (copie de sonde de la revue) jeu/src/base/effacement.ts (l. 158-174)
- (copie de sonde de la revue) jeu/DECISIONS-TECHNIQUES.md (l. 177)
- (copie de sonde de la revue) jeu/src/base/LISEZMOI.md (l. 22-23)
- docs/etape-6/mots-jeu-entier.md (l. 388-535, 660-681)
- docs/decisions.md (D-121 l. 3008 ; D-126 point 5 c l. 3221 ; D-139 l. 3545)
- docs/etape-6/donnees.md (l. 413)
- docs/etape-6/rapports/integration3-partie3-construit.md
- docs/etape-6/rapports/integration3-partie2-textes-coherence.md
