<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# L'écran Aujourd'hui revu : UX et Direction artistique

J'ai regardé l'écran Aujourd'hui dans tous ses états de la journée, sur iPhone SE (375 × 667) et iPhone 15 (393 × 852), avant et après une maquette. La maquette est faite dans une copie de travail. **L'écran d'attente ne défile plus, à aucune taille, dans aucun cas.** Il passe de sept blocs à quatre, et de trois titres en concurrence à un seul.

Rien n'est commité ni poussé. La copie de travail est supprimée ; ses changements sont gardés dans un patch.

## 1. Réponse au brief

### 1.1 Diagnostic, état par état

On compte les mots du contenu et du bouton du bas, sans la barre d'onglets. Le défilement est mesuré en pixels (« 0 » : tout tient).

| État | Mots avant → après | Défile, SE (avant → après) | Défile, iPhone 15 (avant → après) |
|---|---|---|---|
| Deviner, avec « Revoir la révélation › » (et le soir, après la révélation) | 87 → 88 | 226 → 189 | 106 → 69 |
| Répondre | 69 → 70 | 161 → 125 | 21 → 0 |
| Répondre, cercle incomplet | 82 → 84 | 185 → 156 | 45 → 16 |
| Répondre, rien à deviner aujourd'hui | 70 → 72 | 164 → 136 | 24 → 0 |
| **Attente, message encore à demander** | **71 → 55** | **127 → 0** | 0 → 0 |
| Attente, message déjà accordé | 43 → 43 | 0 → 0 | 0 → 0 |
| **Attente, cercle incomplet, rien ne se révèle ce soir** | **87 → 67** | **240 → 0** | **96 → 0** |
| Attente, cercle incomplet, un vote se révèle | 56 → 54 | 0 → 0 | 0 → 0 |
| Attente, rien à deviner aujourd'hui | 33 → 31 | 0 → 0 | 0 → 0 |
| Attente, deux cercles | 81 → 68 | 249 → 0 | 106 → 0 |
| Révélation (carte, vote, fin) | 22 / 35 / 11, sans changement | 0 | 0 |

**Avant Deviner** (le soir aussi, puisque la nouvelle journée commence à 18h)
- Ce qui se lit d'abord : la ligne « Revoir la révélation › », sur toute la largeur. Ensuite, l'œil hésite entre le rond allumé de Deviner et le disque sombre de « 18h ». Ce disque, avec sa perle de miel, son halo et son gras, est l'élément le plus lourd de l'écran. Il attire vers une chose qu'on ne peut pas encore faire.
- Inutile pour un néophyte : « 18h » ne dit pas ce qui arrive. Le soir, il veut même dire « demain », sans le dire.
- Ce qui donne envie : les cartes avec les visages des proches.
- Ce qui reste : l'écran défile encore, à cause de la liste des cartes. C'est le périmètre de l'autre agent ; je gagne seulement 37 px en haut.

**Après Deviner, avant Répondre**
- La bannière « Rien à deviner pour l'instant… » était encadrée comme une alerte. Elle devient une ligne simple : la frise le dit déjà, avec son rond en tirets.
- Répondre tient désormais sur iPhone 15.

**L'attente** (l'écran dont parle le porteur)
- Ce qui se lit d'abord, dans l'ordre : « Revoir la révélation › », l'en-tête, la frise, puis « C'est fait pour aujourd'hui. ». Viennent ensuite l'étiquette « TA PHRASE DU JOUR », puis « Révélation dans 4 h 12 », le plus gros texte, posé au milieu.
- Trois titres en police de titre se disputent l'écran. Deux ou trois cadres à double filet s'empilent.
- Le bloc le plus lourd (21 mots et un bouton) est une demande d'autorisation qui ne sert qu'une fois.
- « aujourd'hui » apparaît quatre fois.
- Inutile pour un néophyte :
  - « C'est fait pour aujourd'hui. » redit les deux coches ;
  - « Ta phrase du jour » redit « Aujourd'hui, tu as… » ;
  - « Déjà joué aujourd'hui : », avec les noms sous des ronds de 34 px, prend environ 100 px pour deux noms ;
  - « Le message de 18h », son titre et « Ton iPhone va te demander ton accord. ».
- Ce qui donne ou non envie :
  - le compte à rebours crée une attente, mais **rien ne dit ce qu'on va découvrir** ;
  - les visages de ceux qui ont joué donnent envie ;
  - aucune promesse de ce qui vient.

**La révélation**
- Elle tient à l'écran et elle est sobre ; je n'y touche pas.
- Un décalage mineur : l'écran de fin dit « Et maintenant, la question d'aujourd'hui. », puis « Jouer » ouvre Deviner, pas la question. C'est à revoir à part.

### 1.2 L'asymétrie Deviner / Répondre / 18h : voulue en partie, pas comprise

Il y a trois asymétries.
- **Les écarts entre les ronds** (137 px puis 103 px sur SE, 147 puis 107 sur iPhone 15) ne sont pas voulus. Ils viennent d'une règle de mise en page qui réservait de la place au mot « 18h » dans la troisième colonne. Corrigé : trois colonnes égales, soit 114 et 115 px sur SE, 120 et 121 sur iPhone 15.
- **Le poids du troisième rond** était voulu par la Direction artistique : 18h est le rendez-vous. Mais il dessert. Le matin, il pèse plus que l'étape en cours.
- **Le sens** était voulu : deux gestes qu'on fait, puis un moment qui vient. Mais il n'est pas compris, parce qu'une heure n'est pas un événement.

### 1.3 « Révélation » à la place de « 18h » : oui, avec l'heure dans le rond

- Le rond porte « 18h », comme les deux premiers portent 1 et 2. Dessous, le mot « Révélation ». La frise se lit : Deviner, Répondre, Révélation.
- Le rond reste creux tant que Deviner ou Répondre attend : un seul rond allumé à la fois. Quand la journée est faite, il s'allume aux couleurs du soir, avec son halo.
- Les soirs où rien ne se révèle, le mot devient « Nouveau texte ». C'est la même règle que le compte à rebours.
- VoiceOver lit : « Ta journée. Deviner : fait. Répondre : fait. Révélation à 18h. »
- L'heure reste visible à trois endroits : dans le rond, dans le compte à rebours (« Révélation à 18h, dans 4 h 12 ») et dans le bouton « Recevoir le message de 18h ».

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
- **Message accordé, ou déjà demandé** : la carte ne garde que la question et le compte à rebours. Juste après le toucher : « C'est fait. À 18h. », ou le texte de refus actuel, sans changement.
- **Rien à deviner, mais un vote se révèle** : « Qu'a voté l'Assemblée ? ». Ce sont les mots de la révélation (« Et l'Assemblée ? ») et du message de 18h.
- **Rien ne se révèle ce soir** : pas de question. « Nouveau texte à 18h, dans 5 h 48 », seul et plus grand. Je n'ai pas repris « Demain à 18h : le vote de ce texte. » : ce serait faux le soir, après 18h.
- **Cercle incomplet** : au-dessus du bouton « Inviter un proche », sans cadre : « Il faut trois joueurs pour deviner. Invite un proche : il essaiera de deviner tes 3 premières réponses. »
- **Plusieurs cercles** : « Famille · Hugo et Inès ont déjà joué. », une ligne par cercle.
- **Plus de quatre noms** : « Hugo, Inès, Paul et 3 autres ont déjà joué. »
- **Personne n'a joué** : la ligne disparaît, comme aujourd'hui.
- **Jour sans texte** : la carte seule.

Ce qui disparaît :
- « C'est fait pour aujourd'hui. » ;
- le cadre et l'étiquette « Ta phrase du jour » ;
- « Déjà joué aujourd'hui : » et les noms sous les ronds ;
- le titre « Le message de 18h », son cadre, et la phrase « Chaque soir à 18h, un message : la révélation t'attend. Pas de relance. Ton iPhone va te demander ton accord. » (21 mots), remplacée par « Un message chaque soir. Pas de relance. » (7 mots) ;
- le cadre de « Il faut trois joueurs… » ;
- la rangée pleine largeur de « Revoir la révélation › », qui passe à droite de l'en-tête. On gagne cette rangée sur chaque étape, de 18h au 18h suivant.

J'ai écarté « Un seul message par jour » : ce serait faux, car l'annonce de l'arrivée d'un invité est aussi un message.

Ce qui ne bouge pas : l'écran ne montre toujours ni les choix faits au Deviner, ni qui n'a pas joué, ni relance, ni la promesse de savoir « qui t'a deviné ».

### 1.5 Direction artistique, avec les moyens existants

- **Une fenêtre sur le soir.** La carte prend la palette de la révélation : brou #1C1612, encre claire #F2ECE3, miel #E9B45A, avec la lueur de lampe déjà utilisée à 18h. Elle est centrée, comme les écrans du soir. En thème sombre, elle passe en noyer #29211B avec un filet de miel, pour rester visible sur le brou.
- **Un écho dans la frise.** Le rond de 18h s'allume avec le même brou et le même miel quand la journée est faite. Finir sa journée « allume » le soir.
- **Typographie.**
  - Alegreya seulement pour l'en-tête, la question et l'heure dans le rond.
  - La phrase du jour en Alegreya italique, comme une citation de soi.
  - Le reste en Alegreya Sans ; le compte à rebours en chiffres de largeur fixe.
  - Aucun fichier de police en plus.
- **Plus aucun cadre à double filet sur l'attente.** Le double filet reste dans les traits de la frise.
- **Les ronds de serviette** passent à 28 px, sur une rangée ; les noms vont dans la phrase.
- **Contrastes calculés**, tous au-dessus du seuil AA :
  - encre sur brou : 15,2:1 ;
  - miel sur brou : 9,5:1 ;
  - gris sur brou : 8,1:1 ;
  - miel sur noyer : 8,4:1 ;
  - gris sur lin : 5,3:1.
- **Aucune couleur nouvelle**, une seule teinte, aucune illustration.
- **Les ronds numérotés.** La réserve de la Direction artistique sur leur air de « paiement en ligne » trouve une réponse en partie : le troisième rond porte une heure, plus un numéro d'étape.

### 1.6 La maquette, fichier par fichier, pour Front-end

Le patch s'applique tel quel sur `main` (vérifié à blanc). Le contrôle de types de l'interface passe.

- **`jeu/public/style.css`**
  - `.frise-etapes` : `repeat(3, minmax(0, 1fr))`.
  - `.station.soir` : plus de perle ni de disque sombre par défaut. L'heure est dans le rond, en Alegreya droite 700, 0,74rem. Le mot prend la police des verbes.
  - `.station.soir.prochaine` : brou, trait et chiffres de miel, halo, mot en gras.
  - Un bloc neuf en fin de fichier :
    - `.hd > .rouvrir` ;
    - `.soiree`, avec ses variables locales, sa lueur et sa variante sombre ;
    - `.soiree .accroche`, `.soiree .rebours`, `.sans-accroche`, `.soiree-message` ;
    - `.avis-ligne:empty` ;
    - `.phrase-du-jour`, `.deja`, `.raison-inviter`, `.rien-a-deviner`.
- **`jeu/public/composants.js`**, `repere()` : le rond 3 montre `mots.heure`, et son mot vient de `objets.objetSoir`. VoiceOver lit `lu.soir`. Le type `MotsFrise` gagne `heure` et `lu.soir`.
- **`jeu/public/textes/deviner.js`**, `repere` :
  - `soir: 'Révélation'`, `soirSansRevelation: 'Nouveau texte'`, `heure: '18h'` ;
  - `lu.soir: '{quoi} à {heure}.'`.
- **`jeu/public/ecrans/aujourdhui.js`**
  - `friseDuJour` choisit le mot par la même règle qu'avant.
  - `ongletAujourdhui` pose la ligne « Revoir / Finir la révélation › » dans `.hd`.
  - Effet de bord à régler : la ligne « Défi de … à finir › » (`ecrans/compte.js`, `avecLaLigneDuDefi`) cherchait `.corps > .rouvrir`. Elle se met maintenant en tête du contenu ; il faudrait la mettre sous l'en-tête.
- **`jeu/public/ecrans/repondre.js`**
  - La bannière « Rien à deviner… » devient `p.small.rien-a-deviner`.
  - `blocMessage` : ni cadre ni titre ; le bouton, puis la phrase courte.
  - `dejaJoue` : les ronds, puis une phrase, par cercle.
  - `dessinerEnAttendant`, dans l'ordre : en-tête, frise, bandeau d'arrivée, `section.soiree` (question, compte à rebours, message), phrase et lien du portrait, « déjà joué ».
  - Le bas, quand le cercle est incomplet : la raison, puis le bouton.
  - Imports retirés : `banner`, `visage`, `visages`.
- **`jeu/public/textes/repondre.js`**, `attente` :
  - `accroche.cartes` « Qui avait dit quoi ? » et `accroche.vote` « Qu'a voté l'Assemblée ? » ;
  - `revelationA` « Révélation à 18h, dans {h} h {mm} » et `nouveauTexteA` « Nouveau texte à 18h, dans {h} h {mm} » ;
  - `dejaJoueUn`, `dejaJouePlusieurs`, `et`, `etAutres` ;
  - `message.explication` « Un message chaque soir. Pas de relance. » ;
  - à retirer à la construction : `cestFait`, `dejaJoue`, `revelationDans`, `nouveauTexteDans`, `message.titre`.
- **Hors de `jeu/public/`**, à faire par Front-end et Back-end :
  - `jeu/web/textes-web.js`, `message.explication` : la même phrase courte.
  - Un champ du serveur qui dit ce qui se révèle ce soir (cartes, vote ou titres). Le serveur le sait déjà (`src/serveur/attente.ts`), et la question deviendrait exacte.
  - Les tests `repondre`, `ta-journee`, `deviner` et `revelation` : 22 échecs sur 58. Tous viennent des mots ou de la place de la ligne « Revoir » ; aucun défaut d'écran.

### 1.7 Fichiers

- Captures avant (32 PNG) : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/avant/`
- Captures après (32 PNG) : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/apres/`
- Côte à côte (12 images), les plus parlantes :
  - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/cote-a-cote/07-attente-incomplet-se.png`
  - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/cote-a-cote/04-attente-lance-se.png`
- Patch de la maquette : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/maquette-aujourdhui.patch`
- Outil de capture : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-aujourdhui/outil/captures.ts`

Les données des captures sont inventées : Lucie, Hugo, Inès, Paul, le cercle « Famille ». « Déjà joué » ne montre que les autres, comme le serveur. Ma première série « avant » y mettait la joueuse elle-même ; je l'ai refaite.

## 2. Décisions touchées

**Modifiées :**
- **D-104 point 2** (par délégation) : les stations deviennent Deviner, Répondre, Révélation (ou Nouveau texte), avec 18h dans le rond. Le rond de 18h ne s'allume que quand il est le suivant. Les chiffres 1 et 2 sont gardés.
- **D-022** (choix du porteur) : l'exception s'élargit encore, après D-038, D-104 et D-106. Elle couvre :
  - l'écran d'attente (maquettes 2.5 et 1.13) ;
  - la bannière de 1.12 et 5.12 ;
  - la rangée d'en-tête de 2.1, 2.3 et 2.5.

  C'est la demande même du porteur, notée dans D-110.
- **D-014** (maquettes validées) :
  - 2.5 : cadre et étiquette de la phrase, mots du compte à rebours, « Déjà joué » en phrase, question ajoutée ;
  - 1.13 : bannière remplacée par une ligne, compte à rebours ;
  - 1.12 et 5.12 : bannière remplacée par une ligne ;
  - le bloc du message de 18h : titre et cadre retirés, phrase raccourcie.

  Le message de 18h validé par D-014 ne change pas ; ses mots sont repris.
- **D-012** (choix du porteur) : la palette du soir, réservée à la révélation, apparaît avant 18h. D'où la question au porteur, plus bas.

**Règles du contrat d'écran touchées :**
- La ligne « Revoir la révélation › » (contrat, 2.9) reste en haut d'Aujourd'hui, mais sur la rangée de l'en-tête.
- « Déjà joué » (contrat, E10) change de mots ; l'ordre et « jamais qui n'a pas joué » tiennent.
- La règle unique de ce qui se révèle (contrat, E1) gagne un quatrième lecteur proposé : la question de la carte.

**Non touchées :** la promesse (D-002), toute règle du jeu, D-010 point 3 et D-029 (aucune relance), le compte à rebours lu sur l'horloge du serveur (R10), les lignes rouges (§9). D-110 point 3 ne s'applique donc pas. « C'est fait pour aujourd'hui. » venait d'une proposition d'UX (`premier-jour-ux.md`), pas d'une décision.

## 3. Limites et doutes

**Ce que la maquette approche sans en être sûre :**
- La question est choisie dans le téléphone, par approximation. Elle peut être fausse dans deux cas rares :
  - Deviner est fait, mais les réponses des proches ont disparu ;
  - un dimanche, il n'y a que les titres et rien à deviner.

  Le champ proposé au serveur règle ces deux cas.
- Pour la même raison, sur Répondre sans Deviner, la frise peut dire « Nouveau texte », puis « Révélation » sur l'attente.
- Le soir, après la révélation, « Révélation · 18h » veut dire demain, et rien ne le dit sur Deviner.

**Choix à surveiller :**
- Retirer « Ton iPhone va te demander ton accord » peut baisser le taux d'accord. À surveiller.
- Le nombre de mots ne mesure pas tout : l'état « message accordé » garde 43 mots. Le gain y est dans la hiérarchie.

**Limites de la mesure :**
- Les captures viennent de Chromium à l'échelle 1, pas d'un iPhone. Il faut vérifier sur un vrai SE et dans Chrome sur Android, y compris avec les grands caractères : « 18h » fait environ 12 px dans le rond.
- Deviner défile encore (189 px sur SE) : c'est la liste des cartes, qui relève de l'autre agent.

**Note technique :** après avoir supprimé ma copie de travail, j'ai lancé `git worktree prune`. Cette commande n'efface que la trace de copies dont le dossier n'existe plus ; les copies verrouillées n'y sont pas touchées.

**À tester avec cinq personnes qui n'ont jamais joué :**
- Après l'écran d'attente : « Que se passe-t-il à 18h ? ». On vérifie si « Qui avait dit quoi ? » et « Révélation » sont compris.
- Est-ce que la carte sombre se lit comme une promesse, ou comme une publicité ?

## 4. Question au porteur (une seule)

Contexte : les couleurs du soir, brun foncé et miel, ne servent aujourd'hui qu'au moment de la révélation, à 18h.

**Sur l'écran d'attente, le bloc qui annonce 18h prend-il ces couleurs du soir ?**
- **Oui, une petite fenêtre aux couleurs du soir (Recommandé)** — c'est un avant-goût de 18h, et le seul bloc fort de l'écran.
- **Non, les couleurs du jour, avec une lueur de miel** — les couleurs du soir restent réservées au moment de la révélation.

Cette question touche D-012 (l'univers La Tablée) et D-014 (les maquettes validées).
