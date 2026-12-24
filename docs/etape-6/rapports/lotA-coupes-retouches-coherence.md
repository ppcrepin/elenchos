<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Cohérence : les coupes et les retouches du lot A

**VERDICT : compatible avec réserves.** Aucune des six propositions ne touche la promesse, la vision ni une règle du jeu sur le fond. Quatre réserves sont à lever avant la construction : R1 à R4.

## 1. Décisions modifiées, et listes des « décisions touchées »

**R1. La phrase du serveur muet modifie N18, quatrième tiret, et l'avis d'UX ne le dit pas.**
- Livrable (UX, cas 1) : « Aucune décision du porteur n'est touchée. »
- Source : `docs/etape-6/contenu-test.md`, l. 300 : « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. »
- Deux rapports tiennent cette phrase pour validée : `coupure-en-un-geste.md`, l. 151, et `coupure-mots-ux.md`, l. 264.
- La relecture précédente demandait déjà cette mention (`lotA-revue-reponses-ux-coherence.md`, l. 196 à 203). Elle n'a pas été reprise.
- Précédent : D-116 point 1 b a modifié le troisième tiret de N18 par délégation, en le disant.
- Correction : « Modifie N18, quatrième tiret (« Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. »). Mots nouveaux, à faire passer par le circuit. »
- À aligner avec elle :
  - `contenu-test.md` l. 300 et `jeu/CONTRAT.md` (N18) ;
  - la page de coupure, qui cite l'ancienne phrase au porteur : « Les joueurs liront « Elenchos ne répond pas pour l'instant ». » (`coupure-mots-ux.md`, l. 75) ;
  - la page « si les données fuient » (`donnees-fuient-verification.md`, l. 53).
- À dire : la même clé sert à l'écran entier de l'ouverture, avec le bouton « Réessayer » (`coupure-en-un-geste.md`, l. 16). La coupe change donc aussi cet écran.

**R2. Le dessin du bandeau (Direction artistique, point 2) touche la lettre de N18, dernière ligne.**
- Livrable : « fond de carte et filet fin » (`background: var(--fill)`), et « Le bandeau lui-même ne change pas. »
- Source : N18, l. 301 : « Encre sur fond lin, sans rouge (D-012) ».
- Le message en ligne construit est aujourd'hui « encre sur lin », selon l'avis lui-même. Il passerait au fond de carte.
- Correction : « Modifie la lettre de N18, dernière ligne, pour les places en ligne : fond de carte au lieu de fond lin. « Sans rouge », « lu par VoiceOver dès qu'il apparaît » et « ne cache jamais le bouton principal » tiennent. »

**Les autres propositions ne modifient aucune décision.**
- **La carte passée** : D-116 point 2 c tient (« Passée »). Le 0,6 n'est dans aucune entrée. D-012 tient, car le gris est le même pour toutes les positions. D-024 tient, car le visage posé ailleurs reste à 0,35.
- **Les 8 px** : D-014 (2.1, 5.8) et D-112 sont dits.
- **« Rien à deviner dans {nom} »** : D-014 (5.8), D-115 point 10, D-024 et D-052 sont justes.
- **« Tu as rejoint {nom}. »** : D-014 (1.12, 1.13) est juste.

**Ce qui manque aux deux listes.**
- Les deux avis : « élargit l'exception à D-022 pour le dessin de ces écrans » et « D-011 tenu par les captures et le retour offert ». C'est la formule de D-116 point 1, « Pour les trois ». Même manque qu'au tour précédent.
- UX, cas 2 : D-116 point 1 b, l'ordre de lecture au-dessus du bouton (« d'abord la ligne de « Valider » […] puis la ligne d'avis »). Il tient. L'avis en décrit l'effet sans le citer.
- UX, cas 3 :
  - D-116 point 2 g : la ligne de l'en-tête, avec « Finir la révélation › », que l'avis ne nomme pas. Il ne parle que de « Revoir ».
  - D-117 point 3 a, qui décrit la même ligne.
  - `jeu/CONTRAT.md`, 2.8, et `mots-etape2.md`, 6 a : « le bandeau « Tu as rejoint {nom}. » » devient une ligne.
- Direction artistique : citation inexacte de D-116 point 1 b, déjà relevée au tour précédent. La source dit : « La mise en page de ce cas sera tranchée à part. »

## 2. Contradictions entre les deux avis

Il n'y a pas de contradiction frontale. Il y a un trou, et l'ordre de passage est dit par morceaux.

**R3. Le dessin des deux phrases déplacées n'est décidé par personne.**
- La Direction artistique réserve la bande aux états du réseau : « Elle ne sert pas aux phrases du jeu, comme la phrase de retour d'un défi. »
- UX place deux phrases du jeu aux deux endroits que la bande habille : « Rien à deviner… » dans la ligne d'avis, « Tu as rejoint… » dans la rangée de l'en-tête.
- UX le sait pour la première : « La Direction artistique doit le voir. » La Direction artistique n'a vu ni l'une ni l'autre.
- Deux reproches qu'elle fait au message du réseau valent, tels quels, pour ces phrases :
  - « Il semble expliquer le bouton grisé » : « Rien à deviner dans Amis aujourd'hui. » juste au-dessus du bouton de Deviner ;
  - « un sous-titre qui aurait remplacé le titre » : « Tu as rejoint Famille. »
- Correction : écrire que ces deux phrases ne portent pas `.reseau-sur-place`, et faire donner leur dessin par la Direction artistique avant la construction.

**L'ordre de passage est compatible partout, mais écrit en trois endroits.** À réunir en une règle dans l'entrée du journal.
- Ligne d'avis de Deviner : message de geste (« Pas encore envoyé… », « Trop de demandes ») > phrase de retour du défi > « Rien à deviner… ».
- Ligne d'avis des écrans de passage : message de geste > message du réseau (`derniers-defilements-ux.md`, 3 b).
- Rangée de l'en-tête : message du réseau ou du serveur muet > « Tu as rejoint… » ou « Ton cercle… est créé. » > « Aujourd'hui · {jour} ».
- Sur Deviner, sans réseau, il n'y a pas de conflit : le réseau est dans l'en-tête, « Rien à deviner… » dans la ligne d'avis.

**R4. Un fait avancé par UX contredit ce qui est construit.**
- Livrable (cas 3) : « le serveur le redonne au prochain affichage, puisqu'il n'est noté vu qu'une fois montré. »
- Sources :
  - `lotA-tour3-construit.md`, partie 5 : « « Ton cercle {nom} est créé » se perd si l'application se ferme avant Répondre. »
  - consigne 4 du Vérificateur : les bandeaux sont « gardés dans la mémoire de l'écran ».
  - CONTRAT 2.8 : le serveur le donne « une fois ».
- UX dit n'avoir pas lu l'écran. C'est une hypothèse, présentée comme un fait.
- Correction : « Si le message du réseau tient la rangée, la phrase attend dans la mémoire de l'écran. Elle se perd si l'application se ferme avant : limite connue (P-11). »

## 3. La phrase du serveur muet et les mots fixés ailleurs

- Elle ne contredit que N18, quatrième tiret, qu'elle remplace (R1).
- « Réessaie dans un moment. » existe déjà dans le jeu : `jeu/public/textes/reglages.js`, l. 293.
- Elle va avec les phrases voisines de D-116 point 1 b : « Pas encore envoyé. Réessaie quand le réseau revient. » et « Trop de demandes. Réessaie dans un quart d'heure. »
- Elle ne dit ni « connexion » ni « réseau ». La distinction des deux bandeaux de N18 tient : le premier quand le téléphone sait qu'il n'a pas de réseau, le second pour tous les autres échecs.
- À dire, pas à corriger : la durée chiffrée ne reste que dans « Trop de demandes », où elle est vérifiée dans le code.
- Le compte de 48 signes est juste. « Une ligne » est calculé, non mesuré, et l'avis le dit.

## 4. Délégation ou porteur

- **Aucune des six ne relève de D-102 point 3.** Ce sont des mots et du dessin. Elles se décident par délégation (D-102 point 1), sont inscrites au journal, puis dites au porteur après coup, avec des captures et le retour offert (D-011).
- **À dire au porteur en clair pour la phrase du serveur muet** : elle change une phrase tenue pour validée, celle que sa page de coupure lui cite.
- **D-112 point 3 reste la limite.** Si l'une des trois coupes d'UX n'est pas retenue ou ne tient pas à la mesure, l'écran va au porteur comme exception : Deviner (23 / 25 px), l'attente 1.13 (8 / 11 px), les écrans du serveur muet.
- **Statut à garder dans l'entrée** : les six sont proposées, calculées ou mesurées à l'œil. « Aucune exception » ne s'écrit qu'après la mesure. Le Vérificateur avait déjà relevé cette phrase, écrite trop tôt, au tour précédent.

## Lignes rouges, statuts, vocabulaire

- **Lignes rouges** : rien n'en approche. Aucune couleur ne distingue une position, et rien ne montre qui n'a pas joué. Les 8 px touchent seulement l'affichage des noms sous les visages.
- **Statuts** : justes dans les deux avis (« hypothèse », « non mesuré », « à tester »), sauf R4.
- **Vocabulaire** :
  - « bandeau » désigne trois objets : celui du réseau (N18), « Tu as rejoint {nom}. », et le bandeau d'arrivée d'un proche (CONTRAT, 1.10). Dans le cas 3 d'UX, « Le bandeau ne s'affiche pas » suit « le message du réseau garde la rangée » : on ne sait plus lequel. Écrire « la phrase « Tu as rejoint {nom}. » ».
  - « rangée de l'en-tête » (UX) et « ligne de l'en-tête » (D-116 point 2 g) : en choisir une.
  - « raison » pour considération : c'est l'usage de D-114 à D-117. À laisser.
- **Hors sources, hypothèse raisonnable** : deux cercles vides réunis en une phrase par `REPONDRE.attente.et`. C'est une composition nouvelle de mots existants, à faire relire avec le reste.

## Décisions antérieures touchées par ce rapport

Aucune. Il n'en propose pas.

## Limites et doutes

- Je n'ai pas trouvé dans le journal l'entrée qui valide N18. « Validée » vient de deux rapports. D-107 n'a pas d'entrée à ce numéro dans `docs/decisions.md`.
- Je n'ai pas relu `docs/projet.md` en entier pour ce tour. Les lignes rouges sont jugées d'après le journal.
- Je n'ai pas ouvert `jeu/CONTRAT.md`, `mots-etape2.md`, les maquettes ni le code des écrans. Je les cite d'après les rapports.
- Je n'ai pas pu vérifier si les applications déjà installées gardent l'ancienne phrase du serveur muet jusqu'à leur mise à jour. Si oui, la page de coupure doit citer les deux.
- Aucun fichier modifié, aucun dossier interdit ouvert. Recherches limitées à `docs/decisions.md`, `docs/etape-6/rapports/`, une ligne de `docs/etape-6/contenu-test.md` (N18) et `jeu/public/textes/`.

## Fichiers lus

- `.claude/agents/coherence.md`
- `docs/decisions.md` (D-012, D-014, D-024, D-052, D-102, D-112, D-114, D-115 points 9 et 10, D-116 points 1 et 2, D-117 point 3)
- `docs/etape-6/rapports/lotA-trois-defilements-ux.md`
- `docs/etape-6/rapports/lotA-captures-da.md`
- `docs/etape-6/rapports/lotA-tour3-construit.md`
- `docs/etape-6/rapports/derniers-defilements-ux.md`
- `docs/etape-6/rapports/aujourdhui-revu-ux-da.md` (partie 1.4)
- `docs/etape-6/rapports/lotA-revue-reponses-ux-coherence.md` (extraits)
- `docs/etape-6/contenu-test.md` (l. 296 à 301)
- `jeu/public/textes/commun.js` et `jeu/public/textes/reglages.js` (lignes trouvées par recherche)
