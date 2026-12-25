# L'outil des captures adapté au jeu complet : le rapport de Front-end

*Recopié par l'orchestrateur, d'après le rapport de Front-end du 26 décembre 2026.*

*26 décembre 2026. Ligne 13 de la partie 5 de `docs/etape-6/chemin-app-store.md` (voir aussi les parties 1 et 3.6). Travail fait dans l'arbre `(copie des captures)`, sur la branche `captures-1`. Rien n'est poussé. Ce travail n'a pas encore été relu par Cohérence ni par le Vérificateur.*

## En bref

- L'outil tourne sur le jeu complet. Il garde les quatre captures et leurs légendes.
- Une capture ne se prend plus telle quelle : la 1, Répondre. Aucun des trois écrans de Répondre ne montre à lui seul ce que dit sa légende. Je propose trois variantes sans trancher. Le texte est pris par défaut, parce que c'est le seul écran qui porte l'étiquette « Un vrai texte de l'Assemblée nationale ».
- Les vrais textes ont leur place : un fichier JSON que l'on passe à l'outil (`--textes`). L'outil le vérifie et refuse tout fichier rangé sous `jeu/textes/`.
- Une capture en option, Le Cercle, est prête à part, sans légende. Elle n'entre pas dans les quatre.
- L'essai à blanc passe. Les fichiers sont au bon format : 1290 × 2796, PNG en RVB, sans transparence. Les deux tests passent, et les trois contrôles rendent 0.

## 1. Ce qui a changé, fichier par fichier

**`jeu/outils/captures-app-store.ts`** (réécrit)
- **L'en-tête.** La phrase « Elles ne montrent que ce que la version 1.0 contient : ni portrait, ni tempérament, ni badge rare » est retirée : elle est fausse depuis D-110. L'en-tête dit maintenant ce que montre chaque capture, d'où viennent les textes, et ce qu'apportent les options.
- **Le répondeur sert ce que sert le serveur du jeu complet :**
  - **le cercle** a des titres, un badge rare (Le Sans-Faute), des tempéraments (L'Original, Le Pont, Le Mesuré), les huit barres « Où chacun se place » et les titres passés ;
  - **la révélation est entière** : trois cartes, le vote, les auteurs ;
  - **le dimanche est entier** : les trois titres, la surprise de la semaine, la phrase de la semaine.
  Résultat : les points de progression en haut de la révélation sont au nombre de six, comme dans le jeu. L'ancien outil en montrait trois, ce qui n'arrive jamais. Le vote et l'auteur ajoutés sont inventés, et jamais montrés.
- **La capture 1.** Une constante dit quel écran est pris : `ECRAN_DE_LA_CAPTURE_1`, qui vaut `'texte'`, `'avis'` ou `'raison'`. Avant, l'outil prenait l'écran de l'avis ; je l'ai mis sur le texte (voir partie 5). Ce réglage n'est pas une décision du journal.
- **`--options <dossier>`** prépare, hors du dossier qui part chez Apple :
  - la capture 1 sur chacun des trois écrans, avec la légende de la capture 1 ;
  - l'écran Le Cercle, brut.
  L'outil refuse un dossier d'options placé à l'intérieur du dossier des captures. Le porteur envoie ce dossier-là à Apple : une option ne doit pas s'y glisser.
- **`--textes <fichier.json>`** : les vrais textes (partie 3).
- **`ecrans/origine-des-textes.txt`** dit, à côté des écrans bruts, d'où viennent les textes. Il n'est pas dans les fichiers que le porteur envoie.
- **À la fin d'une série avec les textes inventés**, l'outil écrit : « Textes inventés : ces captures ne partent pas chez Apple ».

**`jeu/outils/captures-app-store-textes.ts`** (nouveau)
- C'est la place des textes des captures. Il contient les textes inventés, ceux que l'outil prend par défaut.
- Il décrit la forme du fichier que fournira Contenu, avec un exemple.
- Il vérifie ce fichier : trois lignes, quatre raisons différentes, des positions de 1 à 5, des rangs de raison de 1 à 4, pas de raison visible sur la carte « qui et pourquoi », une origine écrite.
- Il refuse un fichier rangé sous `jeu/textes/`, avant même de l'ouvrir.

**`jeu/outils/legendes-app-store.ts`**
- La boucle de composition devient une fonction, `composer(dossier, légendes)`, qui sert aussi aux options.
- `composerLesCaptures` vérifie toujours que les légendes sont celles de la fiche, puis appelle cette fonction.
- Rien d'autre ne change : ni les légendes, ni la mise en page.

**`jeu/tests/socle/legendes-app-store.test.ts`**
- Le test peut lire un autre dossier que celui du dépôt, avec la variable `ELENCHOS_CAPTURES=<dossier>`. On peut ainsi vérifier des captures fraîches avant de les ranger.

**`jeu/tests/socle/captures-app-store-textes.test.ts`** (nouveau, 4 cas) : on peut se passer de fichier ; un bon fichier est accepté ; les fichiers défectueux sont refusés, avec la raison ; un fichier sous `jeu/textes/` est refusé sans être lu.

**Pas touché :** le code de l'application, la fiche des textes, la fiche technique, les captures rangées dans `docs/etape-6/sortie/captures/`. Ces dernières sont toujours celles du 22 décembre, marquées « à refaire ».

## 2. Le commit

- `b09cb4c` sur `captures-1` : « Captures de l'App Store : l'outil adapté au jeu complet, essayé à blanc (travail en cours, non relu) ». Non poussé.

## 3. Où poser les vrais textes

- **Qui les fournit.** Contenu donne les textes mot pour mot, Juridique les relit, comme le prévoit la partie 2 de la fiche. Il faut seulement des textes déjà révélés. Je ne les ai pas cherchés.
- **Sous quelle forme.** Un fichier JSON, dont la forme et un exemple sont dans `captures-app-store-textes.ts`. Il contient :
  - `origine` : qui a donné les textes, qui les a relus ;
  - `duJour` : le texte du deuxième jour, pour la capture 1 (titre, trois lignes, quatre raisons) ;
  - `reponseDuJour` : la position et la raison du joueur, sur les écrans de l'avis et de la raison ;
  - `hier` : le texte du premier jour, avec ses vraies raisons, pour les captures 2 et 3 ;
  - `reponsesHier` : la position et la raison de chaque carte. Contenu doit les choisir pour qu'elles se tiennent : une raison contre ne va pas avec « Favorable » ;
  - `surpriseDeLaSemaine` : un titre déjà révélé, qui ne sert qu'à l'option Le Cercle.
- **La commande** : `node outils/captures-app-store.ts <dossier> --textes <fichier.json>`.
- **Où ranger le fichier.** Je propose de le placer hors de `docs/etape-6/sortie/captures/`, puisque le porteur envoie ce dossier tel quel. Le choix revient à l'orchestrateur.
- **Ce qui reste inventé** : les proches, leurs réponses, les verdicts, et le vote et l'auteur de la révélation, qui ne se voient pas.
- **Essayé** avec un faux fichier, en plus de l'essai à blanc : les titres, les raisons et les positions arrivent bien à l'écran. Par exemple, Deviner montre « Très favorable » avec « Hier B. ».

## 4. L'essai à blanc

**La commande**, lancée dans `(copie des captures)/jeu` :
```
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/captures-app-store.ts <essai>/captures --options <essai>/options
```
Le dossier `<essai>` est `(scratchpad de la session)/frontend-captures-essai`.
- La série prend environ 11 secondes.
- L'outil n'a signalé aucun problème d'écran : rien ne déborde, les zones à toucher font au moins 44 px, aucun « % ».
- Le même dossier contient aussi l'essai avec le faux fichier : `avec-fichier/` et `avec-fichier-options/`.
- Il contient enfin `4a-devin.png` et `4b-fidele.png`. Ces deux images datent du 21 décembre et ne viennent pas de moi : je n'y ai pas touché.

**Le format, vérifié sur les 15 images de l'essai.** Je l'ai lu dans l'en-tête de chaque fichier, puis avec PIL. Chaque image fait 1290 × 2796, en 8 bits, en RVB (type de couleur 2), sans transparence.

**Les tests.**
- `legendes-app-store.test.ts` : 3 cas sur 3, sur le dossier de l'essai (`ELENCHOS_CAPTURES`) comme sur celui du dépôt.
- `captures-app-store-textes.test.ts` : 4 cas sur 4.

**Les contrôles**, dans `(copie des captures)/jeu` :
- `npx tsc -p tsconfig.json` rend 0 ;
- `npx tsc -p tsconfig.interface.json` rend 0 ;
- `npm run -s controle` rend 0 (« Contrôle : OK »), avant et après le commit.

**Ce que montre chaque image** (`captures/`, avec leur légende)
1. **`1-question-du-jour`** : « Chaque jour, un vrai texte de l'Assemblée. » / « Tu donnes ton avis, et ta raison. ». On voit l'écran du texte :
   - en haut, « Aujourd'hui · jeudi » et la frise du jour : Deviner est coché, Répondre est en cours, 18h est à venir ;
   - au milieu, la carte du texte : l'étiquette « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE · AUTEUR MASQUÉ », le titre « Des places pour les vélos dans les trains », ses trois lignes, la mention de l'IA ;
   - en bas, « Donner mon avis ».
   La carte est centrée dans la hauteur. Il reste donc un grand vide au-dessus et au-dessous. Ni l'avis ni la raison ne se voient.
2. **`2-deviner`** : « Qui, dans ton cercle, a pensé ça ? » / « Le lendemain, tu devines. ». On voit :
   - la frise, avec Deviner en cours ;
   - la ligne « Famille · Hier : Une heure de sport en plus au collège · Relire » ;
   - la question « À qui est cette réponse ? » ;
   - la rangée des trois réponses : Favorable avec « I », Défavorable avec « P », Neutre encore vide ;
   - la carte « Favorable », avec sa raison « Bouger chaque jour aide aussi à mieux apprendre. » et le visage d'Inès choisi ;
   - la règle « Un proche par réponse… », puis « Réponse suivante ».
   La moitié basse de l'écran est vide. L'écran est identique à l'ancien.
3. **`3-revelation-18h`** : « À 18h, le cercle découvre qui avait dit quoi. ». L'écran est en couleurs du soir. On voit :
   - six points de progression ;
   - « Famille · Une heure de sport en plus au collège » ;
   - « Favorable · « Bouger chaque jour… » » et « Ton pari : Inès. » ;
   - le rond d'Inès retourné, et « Tu connais ton monde. » ;
   - « Suivant » en bas.
   Les points sont maintenant six, contre trois avant. Le reste ne change pas.
4. **`4-titres-du-dimanche`** : « Entre proches, de 3 à 10. » / « Le dimanche, les titres de la semaine. ». L'écran est en couleurs du soir. On voit :
   - six points de progression ;
   - « LES TITRES DE LA SEMAINE · FAMILLE » ;
   - le rond de Camille, « Le Devin : Camille », « a le mieux deviné les autres cette semaine » ;
   - « Suivant » en bas.
   Les points sont six, contre quatre avant.

**Les options** (`options/`, hors du dossier qui part chez Apple)
- **`1-question-du-jour-texte`** : la même image que la capture 1.
- **`1-question-du-jour-avis`** : « ← Relire le texte », la frise, le titre en petit, « Ton avis ? », les cinq positions avec « Favorable » choisie, puis « Suivant ».
- **`1-question-du-jour-raison`** : « Ton avis : Favorable · Changer », « Qu'est-ce qui a le plus pesé ? », les quatre raisons avec la première choisie, « Aucune de ces raisons », « Ta réponse sera définitive. », puis « Valider ». C'est le seul écran qui montre à la fois l'avis et la raison. Il n'a ni l'étiquette ni les trois lignes du texte.
- **`ecrans/ecran-option-le-cercle`** (brut, sans légende). On voit :
  - en haut, « Famille ▾ » et « + Inviter » ;
  - six visages avec ce qui est écrit dessous : Lucie « Le Fidèle, Le Mesuré » ; Camille « Le Devin, Le Sans-Faute » ; Hugo « Le Mystère, L'Original » ; Inès « Le Fidèle, Le Pont » ; Paul et Sacha, sans rien ;
  - « Surprise de la semaine : La semaine de quatre jours à l'école » ;
  - les liens « Où chacun se place › » et « Titres des semaines passées › ».
  Les deux tiers bas de l'écran sont vides.

## 5. Les choix laissés à d'autres

**À UX et à la Direction artistique : l'écran de la capture 1.** Proposé, sans trancher :
- **Le texte** (réglé par défaut). C'est le seul écran qui porte l'étiquette, que la fiche garde à l'écran (partie 2). Mais la petite ligne de la légende, « et ta raison », n'y est pas montrée.
- **La raison.** C'est l'écran qui va le mieux avec « Tu donnes ton avis, et ta raison ». Mais l'étiquette disparaît, alors que la fiche dit qu'elle reste à l'écran : il faudrait corriger cette phrase de la fiche. Rien n'y montre le texte lui-même, ni son titre ni ses trois lignes, alors que la ligne forte parle d'« un vrai texte ».
- **L'avis**, l'ancien choix de l'outil. Il ne montre ni l'étiquette ni les raisons. C'est le moins fidèle à la légende.
- **D'autres voies, hors de mon rôle** : changer la légende (UX), ou poser deux écrans sur la même image (Direction artistique).

Changer d'écran demande une ligne : `ECRAN_DE_LA_CAPTURE_1`.

**À la Direction artistique et à Juridique : montrer le portrait ou Le Cercle en vitrine.**
- Je n'ai pas fait ce choix. L'option Le Cercle est prête, et je n'ai préparé qu'elle, comme le demandait le brief.
- L'écran « Où chacun se place » (le portrait) s'ajouterait de la même façon : quelques lignes pour toucher le lien.
- Si Le Cercle part en vitrine, il lui faut une légende. Les mots reviennent à UX, puis la fiche et `LEGENDES` doivent être mis à jour : l'outil refuse de composer tant que les deux diffèrent.
- **Pour Juridique.** L'option affiche « Le Mesuré » sous un visage. Ce tempérament est tiré des réponses de la personne. Ici le proche est inventé, mais l'image montrerait ce que le cercle voit de chacun.

**À la Direction artistique : le vide sur le plus grand iPhone.** Sur l'écran le plus haut (430 × 932 points), toutes les captures ont de grandes zones vides. L'application est mise en page pour tenir sur l'iPhone SE, sans défiler (D-112). Sur la capture 1, la carte du texte est même centrée dans la hauteur. Les captures montrent l'application telle qu'elle est : je n'y ai rien changé.

**À Juridique et UX, pour la ligne 6 de la partie 5 du chemin (la fiche) : ce que j'ai lu au passage.**
- La fiche des textes est encore écrite pour l'ancien plan : « Ce qui n'y est pas, exprès : ni le portrait, ni les tempéraments, ni les badges rares ». Sa partie 2 dit aussi, sur la capture 4 : « absents de la version 1.0 ».
- La fiche dit que l'étiquette « reste à l'écran ». Ce n'est vrai que si la capture 1 garde l'écran du texte.
- Je n'ai pas modifié la fiche : c'est le travail de Juridique et d'UX.

**Décisions antérieures touchées : aucune.** Je m'appuie sur D-114 point 1 (Répondre en trois écrans), D-110, D-070 point 2 et D-112. Le passage de la capture 1 de l'avis au texte change un réglage de l'outil, pas une décision du journal.

## 6. Mes limites

- **Ce n'est pas encore la version 25 :** elle n'existe pas. J'ai capturé le code de la tête de la branche de travail. Les finitions de samedi peuvent changer les écrans. Il faudra relancer l'outil lundi, sur le code de la version 25 et avec les vrais textes (ligne 14 de la partie 5 du chemin).
- **Les images viennent de Chromium**, sur la page embarquée, comme avant. Ce n'est ni WebKit ni un vrai iPhone. Le rendu des polices peut différer un peu, et la barre d'état et l'encoche ne sont pas simulées.
- **Je n'ai pas lancé toute la suite de tests**, seulement les deux tests de l'outil et les trois contrôles. Je n'ai pas touché au code de l'application.
- **Le format** est vérifié par les en-têtes PNG et par PIL. Personne n'a encore fait l'essai de déposer les images dans App Store Connect.
- **Le test du format** ne vérifie pas les options. Il ne vérifie que les quatre captures d'un dossier.
- **Ce travail n'est pas relu.** Il doit passer par Cohérence et le Vérificateur, sur le modèle de relecture fixé par D-071, avant d'aller au porteur.

## Renvois

- Outil : `jeu/outils/captures-app-store.ts`, `jeu/outils/captures-app-store-textes.ts`, `jeu/outils/legendes-app-store.ts`.
- Tests : `jeu/tests/socle/legendes-app-store.test.ts`, `jeu/tests/socle/captures-app-store-textes.test.ts`.
- Images de l'essai : `(scratchpad de la session)/frontend-captures-essai/captures/` et `(scratchpad de la session)/frontend-captures-essai/options/`.
- Faux fichier de textes de l'essai : `(scratchpad de la session)/frontend-captures-textes-essai.json`.
- Sources : `docs/etape-6/chemin-app-store.md` (partie 5, ligne 13 ; parties 1 et 3.6) ; `docs/etape-6/sortie/fiche-app-store-textes.md`, partie 2 ; D-110, D-114 point 1, D-112, D-070 point 2, D-071.
