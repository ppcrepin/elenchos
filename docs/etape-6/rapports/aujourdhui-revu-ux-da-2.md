<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# L'écran Aujourd'hui revu : UX et Direction artistique

Ce rapport remplace le précédent. Il ajoute ce que demande la nouvelle décision D-112 : aucune page ne défile.

**Tous les états de l'écran Aujourd'hui tiennent maintenant sans défiler**, sur iPhone SE (375 × 667) comme sur iPhone 15 (393 × 852). C'est vrai aussi avec les textes les plus longs que le format permet (titre de 60 caractères, lignes de 90, raisons de 110) et avec 9 visages.

Pour y arriver, Deviner, Répondre et le vote de la révélation se répartissent sur plusieurs écrans.

Trois choses restent vraies :
- rien n'est commité ni poussé ;
- la copie de travail est supprimée, et la maquette est gardée dans un patch ;
- le vérificateur d'écran du harnais ne signale aucun défaut sur les 87 captures.

## 1. Réponse au brief

### 1.1 Diagnostic, état par état, avant et après

Ce qui est mesuré :
- « Défile » : ce qui dépasse, en pixels, sur iPhone SE puis sur iPhone 15 ; « 0 » veut dire que tout tient.
- Les mots : ceux du contenu et du bas, sur SE, sans la barre d'onglets.

J'ai aussi mesuré un Android de 360 × 640 vu dans Chrome. Cette taille est plus petite que le minimum de D-112 ; je la donne pour information.

| État | Défile SE avant → après | Défile iPhone 15 avant → après | Mots avant → après |
|---|---|---|---|
| Deviner (et le soir, après la révélation) | 226 → 0 | 106 → 0 | 87 → 61 |
| Deviner, pire cas (9 visages, raisons de 110 caractères, 2 cercles) | 789 → 0 | 649 → 0 | 180 → 94 |
| Répondre (texte et avis) | 161 → 0 | 21 → 0 | 69 → 63 + 28 |
| Répondre, pire cas | 311 → 0 | 171 → 0 | 110 → 105 + 33 |
| La raison | 71 → 0 | 0 → 0 | 64 → 51 |
| La raison, pire cas | 205 → 0 | 39 → 0 | 101 → 84 |
| Répondre, rien à deviner (cercle incomplet / aujourd'hui) | 185 / 164 → 0 | 45 / 24 → 0 | 82 / 70 → 77 / 65 |
| **Attente, message à demander** | **127 → 0** | 0 → 0 | **71 → 55** |
| Attente, message accordé | 0 → 0 | 0 → 0 | 43 → 43 |
| **Attente, cercle incomplet** | **240 → 0** | **96 → 0** | **87 → 67** |
| Attente, deux cercles | 249 → 0 | 106 → 0 | 81 → 64 |
| Attente, pire cas (trois cercles, beaucoup de joueurs) | 329 → 0 | 186 → 0 | 98 → 82 |
| Attente, trois cercles incomplets | 496 → 0 | 352 → 0 | 107 → 88 |
| Révélation : cartes, auteurs, fin (pire cas compris) | 0 → 0 | 0 → 0 | sans changement |
| Révélation, vote avec deux cercles | 93 → 0 | 0 → 0 | 63 → 49 et 51 |

Sur l'Android de 360 × 640, un seul cas dépasse encore : trois cercles incomplets, de 9 px.

**Avant Deviner**
- Ce qui se lit d'abord : la ligne « Revoir la révélation › », sur toute la largeur. Ensuite, l'œil hésite entre le rond de Deviner et le disque sombre de « 18h ». Ce disque est l'élément le plus lourd de l'écran, et il pousse vers une chose qu'on ne peut pas encore faire.
- Inutile pour un néophyte : « 18h », qui ne dit pas ce qui arrive. Le soir, il veut même dire « demain ».
- Ce qui donne envie : les visages des proches sur les cartes.
- La liste des cartes défilait.

**Après Deviner, avant Répondre**
- Le texte et les cinq positions ne tenaient pas ensemble sur un SE.
- La bannière encadrée « Rien à deviner… » était lourde, alors que la frise le dit déjà.

**L'attente** (l'écran dont parle le porteur)
- Ce qui se lit d'abord : la ligne « Revoir », l'en-tête, la frise, puis « C'est fait pour aujourd'hui. ». Viennent ensuite l'étiquette « TA PHRASE DU JOUR », puis « Révélation dans 4 h 12 », posé au milieu.
- Trois titres en police de titre se disputent l'écran, et deux ou trois cadres à double filet s'empilent.
- Le bloc le plus lourd est la demande d'autorisation du message, qui ne sert qu'une fois.
- « aujourd'hui » apparaît quatre fois.
- Le compte à rebours crée une attente, mais **rien ne dit ce qu'on va découvrir**.

**La révélation**
- Elle tenait, sauf le vote quand le joueur a plusieurs cercles.
- Un décalage mineur, non traité : l'écran de fin dit « Et maintenant, la question d'aujourd'hui. », puis « Jouer » ouvre Deviner.

### 1.2 L'asymétrie Deviner / Répondre / 18h : voulue en partie, pas comprise

- **Les écarts entre les ronds ne sont pas voulus.** Ils mesuraient 137 px puis 103 px sur SE. C'était un effet de la mise en page, qui réservait de la place au mot « 18h ». Corrigé : trois colonnes égales, soit 114 et 115 px.
- **Le poids du troisième rond était voulu** : 18h est le rendez-vous. Mais il dessert, parce que le matin il pèse plus que l'étape en cours.
- **Le sens était voulu** (deux gestes, puis un moment qui vient), **mais il n'est pas compris** : une heure n'est pas un événement.

### 1.3 « Révélation » à la place de « 18h » : oui, avec l'heure dans le rond

- Le rond porte « 18h », comme les deux autres portent 1 et 2. Dessous, le mot « Révélation ».
- Les soirs où rien ne se révèle, le mot devient « Nouveau texte ». C'est la même règle que le compte à rebours.
- Le rond reste creux tant que Deviner ou Répondre attend. Quand la journée est faite, il s'allume aux couleurs du soir.
- VoiceOver lit : « Ta journée. Deviner : fait. Répondre : fait. Révélation à 18h. »
- L'heure reste visible dans le rond, dans le compte à rebours et dans le bouton du message.

### 1.4 Le nouvel écran d'attente

Les mots exacts, en « tu » :

```
Aujourd'hui · mercredi                Revoir la révélation ›
  (✓) ═════ (✓) ═════ (18h)
 Deviner   Répondre   Révélation
┌─ carte du soir ───────────────────────────┐
│          Qui avait dit quoi ?              │
│      Révélation à 18h, dans 4 h 12         │
│     [ Recevoir le message de 18h ]         │
│   Un message chaque soir. Pas de relance.  │
└────────────────────────────────────────────┘
Aujourd'hui, tu as fait passer la solidarité collective
avant la responsabilité individuelle.
Voir mon portrait ›
(H)(I)  Hugo et Inès ont déjà joué.
```

Les variantes :
- **Message accordé** : la carte ne garde que la question et le compte à rebours. Juste après le toucher : « C'est fait. À 18h. ».
- **Rien à deviner, mais un vote se révèle** : « Qu'a voté l'Assemblée ? ».
- **Rien ne se révèle ce soir** : pas de question ; « Nouveau texte à 18h, dans 5 h 48 », seul et plus grand.
- **Cercle incomplet** : au-dessus de « Inviter un proche », sans cadre : « Il faut trois joueurs pour deviner. Invite un proche : il essaiera de deviner tes 3 premières réponses. »
- **Plusieurs cercles** : « Famille · Hugo et Inès ont déjà joué. », une ligne par cercle.
- **Plus de quatre noms** : « Hugo, Inès, Paul et 3 autres ont déjà joué. »
- **Personne n'a joué** : la ligne disparaît.

Ce qui disparaît :
- « C'est fait pour aujourd'hui. » ;
- le cadre et l'étiquette « Ta phrase du jour » ;
- « Déjà joué aujourd'hui : » et les noms sous les ronds ;
- le titre « Le message de 18h », son cadre, et sa phrase de 21 mots, remplacée par « Un message chaque soir. Pas de relance. » (7 mots). J'ai écarté « Un seul message par jour » : ce serait faux, car l'annonce de l'arrivée d'un invité est aussi un message ;
- le cadre de « Il faut trois joueurs… » ;
- la rangée pleine largeur « Revoir la révélation › », qui passe à droite de l'en-tête.

Ce qui ne bouge pas : ni les choix faits au Deviner, ni qui n'a pas joué, ni relance, ni la promesse de savoir « qui t'a deviné ».

### 1.5 Aucune page ne défile : ce qui change sur Deviner, Répondre et le vote

J'ai suivi l'ordre de D-112 : resserrer, puis couper des mots, puis répartir sur plusieurs écrans.

**Deviner : une réponse par écran**
- En haut, une ligne : « Famille · 1 sur 2 · Hier : {titre}… · Relire ».
- Puis « À qui est cette réponse ? », avec à droite la rangée des réponses : un rond par réponse.
  - Chaque rond porte l'initiale du proche que tu as choisi, « – » si la réponse est passée, sinon son numéro.
  - Le rond de la réponse affichée est allumé.
  - Un toucher sur un rond y mène.
  - VoiceOver lit : « Réponse 1 sur 3 : Jean-Baptiste ».
- La carte :
  - la position en tête, avec « Passer » à droite ;
  - la raison dessous ;
  - les visages, plus petits au-delà de cinq.
- Sur la carte « qui et pourquoi » : « Devine aussi pourquoi » tant que la raison n'est pas choisie. Ensuite, sur une seule ligne : « Ta devinette : « … » » et « Changer ».
- La règle (« Un proche par réponse, chacun une fois… ») apparaît sous la première réponse seulement.
- En bas : « Réponse suivante », puis « Valider » sur la dernière, avec la ligne « Une fois validé, tu ne peux plus changer. ».

**Répondre : trois écrans au lieu de deux**
1. Le texte seul, puis le bouton « Donner mon avis ».
2. L'avis : « ← Relire le texte », la frise, le titre en rappel sur une ligne, « Ton avis ? », les cinq positions, « Suivant ».
3. La raison : « Ton avis : Favorable » avec « Changer » sur la même rangée, sans frise. Puis les raisons, en texte un peu plus petit. « Ta réponse sera définitive. » passe sous « Valider ».

**Le vote de la révélation** : avec plusieurs cercles, un écran par cercle, sous le vote (« Famille · 1 sur 2 »). Toujours un graphique par cercle, jamais additionnés.

**Le resserrement général** reprend les mêmes valeurs que l'agent chargé du défilement (marges, écarts, cartes). Les très petites hauteurs (moins de 660 px) sont un peu plus resserrées.

**Ce que cela coûte**, en touchers par jour :
- deux de plus sur Deviner, avec trois réponses ;
- un de plus sur Répondre.

Sur un grand écran, l'écran du texte seul laisse du vide. Je n'ai pas rendu le découpage variable selon l'écran : le chemin changerait d'un jour à l'autre selon la longueur du texte.

### 1.6 Direction artistique, avec les moyens existants

- **Une fenêtre sur le soir.** La carte de l'attente reprend la palette de la révélation : brou #1C1612, encre claire #F2ECE3, miel #E9B45A, avec sa lueur de lampe. Elle est centrée, comme les écrans du soir.
  - En thème sombre, elle passe en noyer #29211B avec un filet de miel.
  - Le rond de 18h s'allume dans les mêmes couleurs quand la journée est faite.
- **Un seul titre par écran.** Alegreya sert pour l'en-tête et la question. La phrase du jour est en Alegreya italique, comme une citation de soi. Le reste est en Alegreya Sans.
- **Plus aucun cadre à double filet sur l'attente.**
- **La rangée des réponses de Deviner** reprend le dessin des ronds de serviette : double filet, halo de miel sur le rond affiché.
- **Contrastes calculés**, tous au-dessus du seuil AA :
  - encre sur brou : 15,2:1 ;
  - miel sur brou : 9,5:1 ;
  - gris sur brou : 8,1:1 ;
  - miel sur noyer : 8,4:1 ;
  - gris sur lin : 5,3:1.
- **Aucune couleur nouvelle, aucune illustration, aucun fichier de police en plus.**

### 1.7 La maquette, fichier par fichier, pour Front-end

Le patch fait 9 fichiers, 315 lignes ajoutées et 86 retirées. Il s'applique tel quel sur `main` (vérifié à blanc), et le contrôle de types de l'interface passe.

**`jeu/public/style.css`**
- La frise : trois colonnes égales. Le troisième rond porte l'heure ; la variante `.prochaine` l'allume.
- Bloc de l'attente :
  - `.hd > .rouvrir` ;
  - `.soiree` et sa variante sombre ;
  - `.accroche`, `.rebours`, `.soiree-message` ;
  - `.phrase-du-jour`, `.deja`, `.raison-inviter`, `.rien-a-deviner`.
- Bloc de D-112 :
  - `.hier` sur une ligne ;
  - `.tete-carte`, `.rangee`, `.page`, `.rond-page` ;
  - `.guess` en une colonne, resserré ; `.tete-reponse`, `.why-ligne` ;
  - `.texte-du-jour`, `.titre-rappel`, `.rappel` ;
  - les raisons de `[data-ecran="raison"]` ;
  - le resserrement de `.corps` et de `.frise` ;
  - `.steps` masqué sur Deviner et sur l'attente ;
  - `@media (max-height: 660px)`.

**`jeu/public/composants.js`**, `repere()` : l'heure dans le troisième rond, son mot, et la phrase lue par VoiceOver.

**`jeu/public/textes/deviner.js`**
- `repere` : `soir`, `soirSansRevelation`, `heure`, `lu.soir`.
- Clés nouvelles : `questionUne`, `suivante`, `changerPourquoi`, `page.{lu, aPoser, passee}`.

**`jeu/public/ecrans/deviner.js`**
- `memoire.pages`, une réponse par manche. À remettre à zéro dans `oublierDeviner` : je ne l'ai pas fait.
- `rangee()` ; l'en-tête de la carte, avec « Passer » ; la ligne de la devinette.
- Les visages en petite taille au-delà de cinq ; la règle sous la première réponse.
- En bas : « Réponse suivante » ou « Valider ».

**`jeu/public/ecrans/aujourdhui.js`**
- `friseDuJour` choisit le mot de la troisième station.
- La ligne « Revoir » passe dans l'en-tête. Effet de bord à régler : la ligne du défi (`ecrans/compte.js`) cherchait `.corps > .rouvrir`.

**`jeu/public/ecrans/repondre.js`**
- `memoire.ecran` vaut `'texte'`, `'position'` ou `'raison'`.
- `dessinerTexte` : écran `repondre`.
- `dessinerPosition` : écran `avis`, sans la ligne « Revoir ».
- `dessinerRaison` : rangée de rappel, sans frise.
- L'écran d'attente, `blocMessage` et `dejaJoue` réécrits.

**`jeu/public/textes/repondre.js`**
- Clés nouvelles : `donnerAvis`, `relireTexte`, `rappelAvisCourt`, `changer`.
- `attente` : `accroche`, `revelationA`, `nouveauTexteA`, et les phrases de « déjà joué ».
- `message.explication` : la phrase courte.

**`jeu/public/ecrans/revelation.js`**, `ecranVote` : un cercle par écran. `avisMontre` est remis à zéro dans `aller()`. **`textes/revelation.js`** : `avisDuCercle`.

**Hors de `jeu/public/`**, à faire :
- `jeu/web/textes-web.js` : la même phrase courte pour le message.
- Un champ du serveur qui dit ce qui se révèle ce soir (cartes, vote ou titres). Le serveur le sait déjà (`src/serveur/attente.ts`).
- Les tests : dans `repondre`, `ta-journee`, `deviner`, `revelation` et `bout-en-bout`, 40 tests sur 60 échouent, parce qu'ils suivent l'ancien chemin et les anciens mots.
- Les écrans de l'entrée qui reprennent Répondre : pas touchés.

### 1.8 Fichiers

*Section réécrite par l'orchestrateur : les fichiers de travail sont restés dans le scratchpad de la session (`ux-aujourdhui/`), qui ne survit pas à la session. Une copie de l'essentiel est dans `docs/etape-6/captures/aujourdhui-revu-2/`.*

- `maquette-aujourdhui.patch` : la maquette, 9 fichiers.
- Côte à côte : `19-attente-long-se.png`, `07-attente-incomplet-se.png`, `17-deviner-long-3-se.png`.
- Planches des nouveaux écrans : `deviner-repondre-se.png`, `raison-vote-se.png`.
- Restés dans le scratchpad : les 29 états × 3 tailles avant et après (`avant2/`, `apres2/`), leurs mesures, les 16 côte à côte et l'outil de capture. Les données sont inventées.

## 2. Décisions touchées

**Appliquée :**
- **D-112** : aucun état d'Aujourd'hui ne défile sur SE ni sur iPhone 15.

**Modifiées :**
- **D-104 point 2** (par délégation) :
  - les stations deviennent Deviner, Répondre, Révélation (ou Nouveau texte), avec 18h dans le rond ;
  - le rond de 18h ne s'allume que quand il est le suivant ;
  - la frise quitte l'écran de la raison (2.4), qui devient un écran de passage. D-112 point 4 touche D-104.
- **D-022** (choix du porteur) : l'exception s'élargit encore, au-delà de D-038, D-104 et D-106. Le porteur l'a demandé lui-même, et D-112 l'impose.
- **D-014** (maquettes validées) :
  - 2.1 : une réponse par écran ; « À qui est cette réponse ? » au lieu de « À qui sont ces réponses ? » ; « Passer » en tête de la carte ;
  - 2.2 : la devinette sur une ligne ;
  - 2.3 : en deux écrans ;
  - 2.4 : sans frise ; « Ta réponse sera définitive. » sous le bouton ;
  - 2.5 et 1.13 : l'attente ;
  - 1.12 et 5.12 : la bannière devient une ligne ;
  - 2.7d : un écran par cercle ;
  - le bloc du message de 18h.

  `docs/produit.md` §5 (Deviner : « Sous « À qui sont ces réponses ? », une ligne dit la règle ») est à aligner.
- **D-024** : l'écran Deviner dit toujours la règle, mais sous la première réponse seulement.
- **D-012** (choix du porteur) : la palette du soir apparaît avant 18h. C'est la question au porteur, plus bas.

**Règles du contrat d'écran :**
- La ligne « Revoir la révélation › » (contrat, 2.9) reste en haut, sur la rangée de l'en-tête. Elle n'apparaît pas sur les écrans de passage.
- « Déjà joué » (contrat, E10) change de mots ; l'ordre et « jamais qui n'a pas joué » tiennent.
- La règle unique de ce qui se révèle (contrat, E1) gagne un lecteur proposé : la question de la carte.

**Tiennent :**
- la promesse (D-002) et toutes les règles du jeu ;
- la carte « qui et pourquoi » toujours en dernier (D-038) ;
- « Valider » fige la manche (règle 9) ;
- un graphique par cercle (D-025) ;
- aucune relance (D-010 point 3, D-029) ;
- l'horloge du serveur (R10) ;
- les lignes rouges (§9).

D-110 point 3 ne s'applique donc pas.

## 3. Limites et doutes

**Ce que je n'ai pas vérifié :**
- L'Android de 360 × 640 dépasse encore de 9 px dans un cas : trois cercles incomplets.
- Le texte agrandi par le joueur dans ses réglages n'est pas testé. D-112 point 3 garde alors le défilement en secours.
- Écrans non mesurés : les titres du dimanche, les badges, la réponse en retard, la feuille « Relire » avec le texte le plus long, et l'entrée.
- Les captures viennent de Chromium à l'échelle 1, pas d'un iPhone. Il faut vérifier sur un vrai SE et dans Chrome sur Android.

**Ce que la maquette approche sans en être sûre :**
- La question de la carte du soir est approchée dans le téléphone. Elle peut être fausse dans deux cas rares :
  - Deviner est fait, mais les réponses des proches ont disparu ;
  - un dimanche, il n'y a que les titres.

  Le champ proposé au serveur règle ces deux cas. Il évite aussi que la frise passe de « Nouveau texte » à « Révélation » entre Répondre et l'attente.
- Le soir, sur Deviner, « Révélation · 18h » veut dire demain, et rien ne le dit.

**Choix à surveiller :**
- Retirer « Ton iPhone va te demander ton accord » peut baisser le taux d'accord. À surveiller.

**À tester avec cinq personnes qui n'ont jamais joué :**
- Une réponse par écran fait perdre la vue d'ensemble : on comparait les cartes entre elles. La rangée des réponses compense en partie. Est-ce qu'elles trouvent la rangée et y reviennent ?
- Après l'écran d'attente : « Que se passe-t-il à 18h ? ».
- Est-ce que la carte sombre se lit comme une promesse, ou comme une publicité ?

**Notes techniques :**
- Lors de la première passe, j'ai lancé `git worktree prune`. Cette commande n'efface que la trace de copies dont le dossier n'existait plus.
- Rien n'est commité ni poussé, et ma copie de travail est supprimée.

## 4. Question au porteur (une seule)

Contexte : les couleurs du soir, brun foncé et miel, ne servent aujourd'hui qu'au moment de la révélation, à 18h.

**Sur l'écran d'attente, le bloc qui annonce 18h prend-il ces couleurs du soir ?**
- **Oui, une petite fenêtre aux couleurs du soir (Recommandé)** — c'est un avant-goût de 18h, et le seul bloc fort de l'écran.
- **Non, les couleurs du jour, avec une lueur de miel** — les couleurs du soir restent réservées au moment de la révélation.

Cette question touche D-012 (l'univers La Tablée) et D-014 (les maquettes validées).
