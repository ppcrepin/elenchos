# La fiche de l'App Store : les textes

*21 décembre 2026. UX. Application de D-075 (publication sur l'App Store dans la semaine). Relu le 21 décembre 2026 par Cohérence (`docs/etape-6/rapports/sortie-coherence-finale.md`) et par le Vérificateur (`sortie-verification-finale.md`) ; corrections appliquées le même soir, sans seconde relecture. La partie 2, et la ligne des captures de la fiche technique, ont été modifiées ensuite par Front-end (`docs/etape-6/rapports/captures-legendes.md`), puis relues le 22 décembre 2026 par Cohérence (`google-captures-coherence.md`, compatible avec réserves) et par le Vérificateur (`google-captures-verification.md` : captures 1 à 3 à reprendre ; capture 4, légendes et mise en page OK). Le pari de la capture 3 est corrigé ; les captures 1 à 3 restent à refaire avant l'envoi (partie 2). Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, corrections appliquées.*

*Mis à jour le 26 décembre 2026 par Juridique, pour le jeu complet (D-110 point 1 ; `chemin-app-store.md`, 3.6 et partie 5, ligne 6) : la description gagne une ligne sur le portrait, Le Fidèle y prend les mots du jeu, la note d'en-tête et celle de la capture 4 ne disent plus que le portrait, les tempéraments et les badges rares viendront par des mises à jour, et la partie 2 donne les règles des textes des captures (2.1) et l'avis de Juridique sur le portrait en vitrine (2.2). Choix faits par délégation (D-102 point 1), inscrits au journal (D-145), à dire au porteur en une ligne. Relu ensuite par Cohérence et par UX (ligne suivante).*

*Corrigé le 26 décembre 2026 par Juridique d'après Cohérence (`docs/etape-6/rapports/fiche-et-boite-contact-coherence.md`, compatible avec réserves) et UX (`docs/etape-6/rapports/fiche-ligne-portrait-ux.md`), avec les arbitrages de l'orchestrateur : « de grandes tensions », sans nombre, puisque le choix entre sept et huit reste au porteur (Cohérence, écart 1) ; « Seul ton cercle le voit », vérifié dans le code (UX, correction 1) ; « les titres de la semaine » (UX, correction 2) ; la règle 4 des captures précisée ; D-115 point 7 au lieu de D-112 point 2. Puis, d'après la Direction artistique (`docs/etape-6/rapports/captures-jeu-complet-da.md`) : 2.2 dit son choix, ni portrait ni Le Cercle en vitrine pour la version 1.0, et la note de la capture 4 le suit. À relire par le Vérificateur.*

*26 décembre 2026, UX (`docs/etape-6/rapports/captures-ligne-capture-1-ux.md`), posé par Juridique : la petite ligne de la capture 1 devient « Tu donnes ton avis. », au lieu de « Tu donnes ton avis, et ta raison. », parce que la capture 1 garde l'écran du texte, qui ne montre pas la raison (Direction artistique). Partie 2 : la ligne 1 du tableau et la phrase qui suit les légendes. Front-end recopie la ligne dans `LEGENDES` (`jeu/outils/legendes-app-store.ts`). À relire par Cohérence et par le Vérificateur.*

*26 décembre 2026, Front-end et l'orchestrateur : les quatre captures sont faites sur le code de la version 25 et rangées dans `sortie/captures/` (partie 2). La mention « restent à refaire », plus haut, est close.*

*27 décembre 2026, UX et Juridique (D-180, `rapports/mot-assemblee-inventaire-ux.md`, `rapports/mot-assemblee-juridique.md`) : le texte promotionnel, trois lignes de la description, la phrase de source en tête de « BON À SAVOIR », la légende de la capture 1, les lignes sur « politique » et la règle 6 de 2.1 changent ; longueurs recomptées par le script. Les captures sont à refaire sur la version qui part (partie 2) : fait le 28 décembre, sur la version en ligne (`ff139639`), identiques à l'octet près (D-190 point 5). Si le porteur garde les anciens mots dans l'application pour cette version, la fiche peut garder les nouveaux (Juridique, point 6), mais la capture 1 garde l'étiquette de l'application. Relu par Cohérence (`rapports/d180-d181-coherence.md`) et le Vérificateur (`rapports/d180-d181-verificateur.md`) ; corrections appliquées.*

**Ce qu'il y a ici** : chaque champ de la fiche, prêt à coller dans App Store Connect, avec sa longueur. Les longueurs sont comptées par un script, en caractères ; entre parenthèses, en octets, au cas où App Store Connect compterait ainsi les lettres accentuées.

**Ce qui y est, et ce qui n'y est pas.** Le portrait, les tempéraments et les badges rares sont dans la version 1.0 : le jeu entier sort en une fois (D-110 point 1, qui remplace sur ce point D-075 point 1). La description nomme le portrait, parce que le cercle le voit et qu'il est tiré des opinions ; elle ne nomme ni les tempéraments ni les badges rares, et les taire n'est pas inexact. La fiche ne promet que ce que la version 1.0 contient. Elle ne nomme donc ni la connexion par e-mail, éteinte à ce jour, ni la raison écrite par le joueur, dont le moment reste à la réponse du porteur (D-142 point 4), ni les questions de campagne, absentes de la version envoyée à Apple (D-142 point 3). Aucun mot qui penche d'un côté, aucun nom de député ni de parti, jamais « sondage », « intention de vote » ni « présidentielle » (`sortie/juridique.md`, partie 6). La fiche dit que le jeu n'est pas lié à l'Assemblée nationale (même document, 4.5).

---

## 1. Les champs

| Champ | Longueur | Limite d'Apple |
|---|---|---|
| Nom | 8 | 30 |
| Sous-titre | 28 (30 octets) | 30 |
| Texte promotionnel | 148 (153 octets) | 170 |
| Description | 1 586 (1 664 octets), 297 mots | 4 000 |
| Mots-clés | 93 (96 octets) | 100 |
| Nouveautés de la version 1.0 | 119 (126 octets) | 4 000 |

### Nom

```text
Elenchos
```

Si Apple refuse le nom parce qu'une autre application le porte déjà (le nom n'est pas vérifié, D-047), celui-ci tient en 29 caractères et garde le mot :

```text
Elenchos : devine tes proches
```

### Sous-titre

```text
Devine l’avis de tes proches
```

Le nom ne dit rien à qui ne connaît pas le jeu : le sous-titre doit dire ce qu'on y fait. Une variante, plus piquante mais moins claire, tient tout juste en 30 caractères (31 octets) : « Tu crois connaître tes proches ». Sans point d'interrogation, faute de place.

### Texte promotionnel

Il s'affiche au-dessus de la description, et se change à tout moment sans nouvelle version : c'est la place des annonces à venir (« Nouveau : … »).

```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. Chaque jour, une vraie proposition politique. Révélation à 18h.
```

### Description

Une page courte : la promesse, le jeu en cinq lignes, le cercle, ce que deviennent les réponses, puis deux faits à savoir. Les titres en capitales servent de repères : la description de l'App Store n'a ni gras ni intertitres.

```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.

Chaque jour, une vraie proposition politique, résumée en trois lignes. Son auteur est masqué.

• Tu donnes ton avis, de « Très défavorable » à « Très favorable », et la raison qui a le plus pesé pour toi.
• Le lendemain, tu devines qui, dans ton cercle, a donné chaque réponse.
• À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vrai vote des élus et l’auteur de la proposition.
• Le dimanche, le cercle reçoit les titres de la semaine : Le Devin, qui a le mieux deviné ; Le Mystère, qui a le plus surpris ; Le Fidèle, qui a répondu à chaque texte.
• Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté. Seul ton cercle le voit, sans aucun chiffre.

ENTRE PROCHES
Un cercle, c’est ta famille ou tes amis, de 3 à 10 personnes. Pour le créer, tu réponds à 3 textes, puis tu invites tes proches par un lien. Chacun commence par un défi : deviner tes 3 réponses. Tu peux jouer dans trois cercles au plus.

TES RÉPONSES RESTENT ENTRE VOUS
Seuls ton cercle et les proches que tu invites voient tes réponses. Elles ne sont jamais vendues, ni confiées à une IA. Pas de publicité. Tu peux tout effacer, quand tu veux, depuis le jeu.

BON À SAVOIR
Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale. Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Elenchos n’est pas lié à l’Assemblée nationale. Le jeu est gratuit, et fait pour l’iPhone.
```

Chaque phrase est tenue par la version 1.0 :
- les cinq positions et la raison : `docs/produit.md`, règles 6 et 7 ;
- deviner le lendemain, puis la révélation de 18h avec le vote et l'auteur : règles 8 à 10, D-010 ;
- les trois titres du dimanche : règle 12. « Les titres de la semaine », parce que le jeu dit « cette semaine » pour chacun des trois (`jeu/public/textes/revelation.js`, `titres`), comme la légende de la capture 4. Pour Le Fidèle, « qui a répondu à chaque texte », d'après les mots du jeu, « a répondu à chaque texte cette semaine » (`titres.fidele`) : une semaine peut avoir un jour sans texte ;
- le portrait, dessiné peu à peu (« Ton portrait se dessine », « Chaque réponse le précise » : `jeu/public/textes/moi.js`), sur de grandes tensions, sans nombre : huit aujourd'hui (règle 16), mais le choix entre sept et huit reste au porteur (D-081 point 5, D-097 point 4, D-104 point 4), et la vitrine ne fige pas un nombre qui n'est pas tranché (partie 3). « La sécurité, la liberté » sont les libellés du jeu (règle 16, E2). Vu par le seul cercle (« Qui, durée, droits », « En bref » : « Seul ton cercle les voit, ainsi que le portrait qu'elles dessinent » ; « Qui voit quoi » : « Ton cercle voit aussi ton portrait »). « Seul » est vérifié dans le code le 26 décembre : le portrait d'un joueur n'est servi qu'à lui-même (Moi, et le bilan de son entrée) et aux membres de ses cercles (Le Cercle et l'écran d'un proche, qui exigent une place dans ce cercle). Un invité, pendant son défi, ne voit que ses propres curseurs, jamais ceux de qui l'invite (`jeu/src/serveur/routes/entree.ts`, `GET /api/entree/bilan` ; `routes/cercles.ts`, `cercleVu` ; `routes/proche.ts`, `procheVu`). Sans chiffre (`moi.js`, `portrait.barreLue` : la barre « ne porte aucun chiffre à l'écran » ; les curseurs disent « net » ou « encore flou », jamais un nombre : `commun.js`, `curseurEtats`). « Peu à peu » plutôt que « avec les semaines » (proposition de `mots-jeu-entier.md`, 11.1) : les premiers curseurs nets demandent environ trois mois (`moi.js`, `lignes.pasEncoreForme`). **Laquelle fait foi** : les notes au relecteur disent « Over the weeks ». Pour la page publique, « Peu à peu » fait foi : elle parle au futur joueur, à qui le jeu dit « Chaque réponse le précise » et « environ trois mois », et « avec les semaines » s'y lirait comme un délai. Les deux tiennent : le portrait est calculé dès l'entrée, il bouge à chaque réponse, et la barre avance dès les premières semaines. Les notes, lues par un relecteur qui joue quelques jours, ne changent pas ;
- le cercle de 3 à 10, les trois textes du créateur, le défi de l'invité : `docs/onboarding.md` ; règle 1 ;
- trois cercles au plus : règle 3 ;
- le cercle et les proches invités, seuls à voir les réponses (les invités voient les trois premières), jamais vendues, jamais à une IA, tout effacer : la carte d'accord et « Qui, durée, droits » (`sortie/juridique.md`, 1.1 et 2.1) ;
- l'IA des résumés : la mention N4, à l'écran sous chaque texte.

L'âge n'y est pas : l'App Store affiche lui-même 16+ (D-076, point 1).

**Pourquoi une ligne sur le portrait** (Juridique, 26 décembre 2026). Le taire n'était pas inexact. Mais c'est la donnée la plus sensible du jeu : un profil tiré des opinions politiques, que les proches voient. Qui installe doit l'apprendre avant, pas en jouant. Les notes au relecteur le disent déjà (`sortie/juridique.md`, partie 5 : « What Elenchos is », étape 4, « Privacy and data »), avec le même exemple, sans nombre, et la même réserve : « on tensions such as security and freedom, without any number ». La ligne n'apprend donc rien de nouveau à Apple : elle met la page publique d'accord avec les notes et avec « Qui, durée, droits », dont elle reprend l'exemple et le mot « Seul ». Elle ne dit pas « politique » : accolé à « où tu te situes », le mot se lirait comme une boussole électorale. Et elle ne promet aucun délai.

### Mots-clés

Séparés par des virgules, sans espace : Apple compte chaque espace. Aucun mot du nom ni du sous-titre (« Elenchos », « devine », « avis », « proches ») : Apple les indexe déjà.

```text
jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi
```

« politique » n'est pas dans les mots-clés : jusqu'au second tour, le jeu ne cherche pas à faire venir des inconnus par ce mot (lancement discret, D-076 point 2). La description, elle, le dit : « une vraie proposition politique ». Il pourra s'ajouter aux mots-clés après le second tour, s'il reste de la place.

### Nouveautés de la version 1.0

App Store Connect ne demande en général ce champ qu'à partir de la deuxième version. S'il le demande :

```text
Première version d’Elenchos : crée ton cercle, invite tes proches, et rendez-vous chaque jour à 18h pour la révélation.
```

---

## 2. Les légendes des captures

Les quatre captures sont faites par `jeu/outils/captures-app-store.ts` (Front-end), dans cet ordre. Les trois premières suivent un même texte : on y répond (capture 1) ; le lendemain, on devine qui a donné chaque réponse (capture 2) ; ce même jour à 18h vient la révélation (capture 3). La quatrième montre les titres du dimanche (UX, `rapports/captures-un-seul-texte-ux.md`). Une légende tient en deux lignes posées au-dessus de l'écran : une ligne forte, puis une ligne plus petite.

**Où vont les légendes.** Elles sont posées sur les images (Front-end, 21 décembre 2026, `docs/etape-6/rapports/captures-legendes.md`) : chaque fichier porte sa légende en haut, au-dessus de l'écran réduit. Rien ne se tape dans App Store Connect, qui n'a pas de champ pour une légende. Sur l'image, la typographie est française : espace fine insécable avant « ? » (capture 2), apostrophe courbe. Les écrans sans légende restent à part, dans `captures/ecrans/`. Les captures se refont d'une seule commande, légendes comprises (`jeu/outils/captures-app-store.ts`) ; une légende changée dans ce tableau se recopie aussi dans `jeu/outils/legendes-app-store.ts`, qui refuse de composer tant que les deux diffèrent.

| Capture | Ligne forte | Ligne plus petite |
|---|---|---|
| `1-question-du-jour` (Répondre, l'écran du texte) | Chaque jour, une vraie proposition politique. | Tu donnes ton avis. |
| `2-deviner` (Deviner) | Qui, dans ton cercle, a pensé ça ? | Le lendemain, tu devines. |
| `3-revelation-18h` (la révélation) | À 18h, le cercle découvre qui avait dit quoi. | aucune, tant que l'écran ne montre ni le vote ni l'auteur |
| `4-titres-du-dimanche` (le premier titre du dimanche : « Le Devin : Camille ») | Entre proches, de 3 à 10. | Le dimanche, les titres de la semaine. |

**Les quatre captures sont faites, le 26 décembre 2026, sur le code de la version 25** *(Le 28 décembre : refaites sur la version en ligne, `ff139639`, elles sont identiques à l'octet près à celles du dépôt ; D-190 point 5.)* : celui qui part le dimanche 27, puisque le code servi par le jeu (`jeu/public/`, `jeu/src/`) est celui de l'intégration 4 (`462b647`). Elles sont rangées dans `sortie/captures/`, avec leur origine (`ecrans/origine-des-textes.txt`). L'outil connaît les trois écrans de Répondre (`rapports/captures-jeu-complet-corrige.md` ; trois relectures de code, `rapports/captures-jeu-complet-revue-de-code.md`, `-2.md` et `captures-jeu-complet-relecture-3.md`). **Avant l'envoi, elles se refont seulement si le code du jeu ou le fichier des textes change, ou si le porteur le demande** (`chemin-app-store.md`, 3.6). Après l'envoi, les réserves de Juridique peuvent les faire changer avec la version suivante (plus bas ; D-145 c). L'outil les refait en une commande, au pixel près tant que rien ne change (essayé le 26 décembre). Elles montrent un vrai texte déjà révélé. Au 26 décembre, un seul passe les règles de 2.1 : celui du deuxième jour du jeu, révélé le vendredi 25 décembre à 18h. Il sert aux trois images : la capture 1 le jeudi, comme texte du jour ; les captures 2 et 3 le vendredi, « Hier : … », puis sa révélation. Contenu en a donné le titre, les lignes et les raisons mot pour mot (`sortie/captures-textes.json` ; `rapports/captures-vrais-textes-contenu.md`, `rapports/captures-t12-confirmation-contenu.md`). Juridique l'a vérifié contre 2.1 : il passe, avec trois réserves à surveiller : l'auteur, la campagne, et un autre texte portant la même mesure, adopté en première lecture, dont Contenu suit la suite (`rapports/captures-vrai-texte-juridique.md` ; `rapports/captures-regle-6-juridique.md`). La règle 6 tient : les lignes décrivent ce que ce texte proposait, et restent exactes si l'autre devient loi. Si cet autre texte est promulgué avant le 2 mai 2027, les captures changent avec la version suivante. Tant que ce texte est en vitrine, il ne devient jamais un texte d'entrée (règle 1). La Direction artistique accepte le même texte aux trois places (`rapports/captures-un-seul-texte-da.md`). La scène de Deviner dit « vendredi », celle de Répondre « jeudi » (condition de Juridique) ; Front-end a vérifié sur les images qu'aucun jour visible ne contredit la suite (`rapports/captures-jeu-complet-corrige.md`). Jamais un texte du lot avant sa révélation (D-070, point 2 ; D-037). Les légendes 2 et 3 ne changent pas de mots ; la ligne forte de la 2 se coupe après « cercle, », grâce à une espace insécable entre « ton » et « cercle » (Direction artistique, `rapports/captures-finales-da.md`). Celle de la capture 1 garde sa ligne forte, et sa petite ligne devient « Tu donnes ton avis. » : l'écran montre le texte et le bouton « Donner mon avis », pas la raison (Direction artistique, `rapports/captures-jeu-complet-da.md`, partie 1). L'étiquette est celle du jeu, telle qu'elle est à l'écran dans la version qui part (règle 6). **Depuis D-180, elles sont à refaire sur la version qui part** : l'étiquette et la légende de la capture 1 changent, la capture 3 aussi si elle montre le titre de 18h (« Et en vrai ? ») ; `legendes-app-store.ts` suit le tableau ; la Direction artistique les revoit avant le « Je suis prêt. » du porteur. La Direction artistique a regardé les quatre images finales : bonnes pour la vitrine (`rapports/captures-finales-da.md`).

Les trois premières captures sont celles qu'on voit dans les résultats de recherche : elles portent la promesse et le rendez-vous de 18h.

**Capture 4, corrigée le 21 décembre** (Front-end, `docs/etape-6/rapports/sortie-integration-application.md`, partie 5). Elle ne montrait plus Le Cercle avec le badge Le Pas de Côté et les barres « Où chacun se place » (le portrait), parce qu'ils étaient alors absents de la version 1.0. **Ce n'est plus vrai** : depuis le choix du jeu entier (D-110 point 1), le portrait, les tempéraments et les badges rares sont dans la version qui part chez Apple. Elle montre l'écran qu'on voit le dimanche à 18h : « Le Devin : Camille », « a le mieux deviné les autres cette semaine ». Le Cercle d'alors, sans les barres, laissait les trois quarts de l'écran vides. La légende ne change pas : elle parlait déjà des titres du dimanche. Elle reste l'écran des titres pour la version 1.0 : ni le portrait ni Le Cercle ne sont montrés, par choix de la Direction artistique, et non plus parce qu'ils manquent (2.2). À revoir après le 2 mai 2027.

### 2.1 Les vrais textes des captures : les règles (Juridique, 26 décembre 2026)

Juridique ne choisit pas les textes. Contenu les propose ; Juridique vérifie ces règles sur les mots donnés, avant que Front-end lance l'outil. Un texte sert s'il les suit toutes. Si aucun texte déjà révélé ne les suit, on le dit : aucune règle ne s'assouplit sans que Juridique le sache.

1. **Révélé pour tout le monde.** Sa révélation de 18h a eu lieu avant qu'on fasse la capture. Jamais le texte du jour, ni un texte du lot pas encore ouvert (D-070, point 2 ; D-037). Jamais un des trois textes d'entrée : un seul trio sert à tous les cercles (D-065 point 2 ; `docs/produit.md`, règle 15), chaque nouveau venu le joue, et la vitrine le lui montrerait d'avance. Cette dernière règle est une prudence de Juridique, qu'aucune décision ne pose, cohérente avec le parcours d'entrée (D-006) ; D-075 maintient ce trio unique pour la version publique, « tant que les joueurs sont peu nombreux ». Inscrite au journal (D-145 c).
2. **Aucun nom.** Ni député, ni candidat, ni parti, ni couleur de parti, ni logo de l'Assemblée (`sortie/juridique.md`, 4.5, et partie 6, point 3 : le garde-fou 2 s'étend à la page de l'App Store et aux captures). Ni aucune autre personne réelle, dans le titre, les trois lignes ou les raisons visibles : pas de loi qui porte le nom de quelqu'un. La capture de la révélation s'arrête avant l'auteur du texte.
3. **Aucun mot qui penche** (`sortie/juridique.md`, partie 6). Sur Répondre, les quatre raisons du jeu, telles quelles, qui se répondent. Sur une carte qui n'en montre qu'une, une raison posée, pas un slogan.
4. **Loin de la campagne.** L'image reste en ligne pendant toute la campagne présidentielle, au moins jusqu'au second tour, le 2 mai 2027. Le sujet reste donc loin des thèmes de campagne (le garde-fou 3, appliqué à la vitrine), et ne coupe pas une famille en deux camps (§1 : le jeu « ne range personne dans un camp »). Par exemple : ni l'immigration, ni la sécurité, ni les retraites, ni les impôts, ni la religion, ni la fin de vie. La règle vise le sujet d'un texte montré à l'image, pas l'exemple d'une tension : « entre sécurité et liberté », dans la description, nomme deux valeurs que chacun défend, sans placer personne. Elle va plus loin que le garde-fou 3 (D-074 point 5), qui ne vise que les deux week-ends de vote : la vitrine reste en ligne pendant toute la campagne. Inscrit au journal (D-145 c).
5. **Rien de ce que le questionnaire d'âge déclare peu fréquent** (`sortie/juridique.md`, 4.2), au sens des définitions d'Apple. Deux cas, qui ne se lisent pas pareil (réécrite le 26 décembre, `rapports/captures-vrai-texte-juridique.md`, partie 1) :
   - **l'alcool, le tabac et les drogues** : aucune mention, même en passant. Apple compte toute référence à leur consommation ;
   - **la santé** : aucun texte dont le sujet est une maladie, un traitement, un médicament, un vaccin, un acte médical ou la fin de vie, et aucun conseil de santé ou de mode de vie (un régime, le sport, le sommeil). Un texte peut avoir pour cadre un service de santé (un hôpital, son parking, ses horaires, son financement), si rien de ce que montre l'image ne dit comment se soigner. Par exemple, un texte sur le prix du parking de l'hôpital passe ; un texte sur le remboursement d'un médicament ne passe pas. Cette liste va un peu plus loin que la lettre d'Apple, par choix.

   La vitrine ne met pas en avant ce que nous avons déclaré rare.
6. **Un texte qui restera juste.** Aucun erratum, et aucune suite attendue qui changerait ses lignes (une promulgation, une saisine du Conseil constitutionnel) : de mémoire, une image ne se change qu'avec une nouvelle version. Les lignes sont celles du jeu, mot pour mot, sans retouche pour la vitrine, avec l'étiquette du jeu, telle qu'elle est à l'écran, et, si l'écran la montre, la mention de l'IA sous le texte.
7. **Des proches inventés, toujours.** Les pseudos, les réponses, les points, les portraits et l'avis du cercle viennent des données de l'outil. Jamais de la vraie base, ni des réponses du porteur ou de son père, ni d'un nombre de la vraie base (D-120).

### 2.2 Le portrait ou Le Cercle en vitrine : l'avis de Juridique, puis le choix de la Direction artistique

**Tranché le 26 décembre 2026 par la Direction artistique : ni le portrait ni Le Cercle dans les images de la version 1.0.** À revoir après le second tour de la présidentielle (2 mai 2027), avec une nouvelle version : le candidat sera alors le portrait de « Toi », aux conditions ci-dessous (`docs/etape-6/rapports/captures-jeu-complet-da.md`, partie 2). Les raisons :
- **Le portrait** : de grandes tensions de valeurs sur une page publique, en pleine campagne, se liraient comme une boussole électorale. Cela vaut aussi pour le portrait de « Toi » : ses libellés, comme « la sécurité » et « la liberté », restent visibles même quand les curseurs sont flous. Une image en dirait plus que le mot « politique », que la page ne dit que d'une proposition, jamais d'une personne.
- **Le Cercle**, pour des raisons visuelles et non juridiques : un écran aux deux tiers vide, des titres trop petits sur la page de l'App Store, et rien que la capture 4 ne dise déjà en plus grand. Une cinquième image plus faible affaiblirait la page.
- **C'est exact** : la description présente le portrait (partie 1), et les notes au relecteur le disent. Taire en image ce que le texte dit ne trompe personne (avis ci-dessous, premier point).
- **Pour une vitrine future** : sous un visage, « Le Mesuré » peut se lire « modéré », donc « centriste », en campagne. À tester avant de montrer Le Cercle.

Le choix est dit au porteur en une ligne, puisque les images partent à son nom (`chemin-app-store.md`, 3.6). L'avis de Juridique, donné avant ce choix, reste ci-dessous pour la version d'après le 2 mai 2027. Il plaçait Le Cercle en premier, pour une raison juridique ; la Direction artistique l'écarte pour des raisons visuelles : ce n'est pas une contradiction.

- **Rien ne l'interdit.** Les données de l'image sont inventées, et le portrait est dans la version 1.0 : le montrer est exact. Ne pas le montrer l'est aussi, puisque la description et les notes au relecteur le disent.
- **Du plus sûr au moins sûr :**
  1. Le Cercle tel qu'il s'ouvre, avec ses visages et ses titres, sans barres (D-115 point 7) : aucune opinion n'y est placée.
  2. Le portrait de « Toi », dans Moi : il ne parle que de soi.
  3. À éviter en vitrine : « Où chacun se place », qui pose chaque proche sur une barre, et l'écran d'un proche, où ses curseurs se posent sur les tiens. Sur une page publique, en pleine campagne, une famille placée sur des axes de valeurs se lit comme une carte politique des proches. C'est ce que le jeu refuse (§1 ; §9, aucune mise en scène du désaccord), et c'est ce que le relecteur d'Apple regarde de près, au titre des données sensibles.
- **Si le portrait est montré** : ses curseurs nets sont sur les tensions les moins chargées, par exemple la précaution et l'innovation, ou la décision locale et la décision nationale. Aucun n'est poussé à un bout, aucun nombre n'apparaît. La légende parle de « ton portrait », pas de ce que le cercle sait de toi : la description le dit déjà.
- **L'outil** : son en-tête disait qu'il ne montre pas le portrait parce qu'il était absent de la version 1.0 (`jeu/outils/captures-app-store.ts`). Front-end l'a réécrit le 26 décembre ; il est fusionné le même jour, après trois relectures de code (`rapports/captures-jeu-complet-relecture-3.md`). Son en-tête donne maintenant ce choix de vitrine pour raison, et non plus l'absence du portrait.

---

## 3. Ce qui doit suivre ailleurs

- **La catégorie** : Games, sous-catégories Trivia et Board (choix de l'équipe ; fiche technique, partie 1). Ce choix ne demande aucun texte.
- **Les adresses de la fiche** (assistance, confidentialité) : `https://{adresse publique}/confidentialite` pour la confidentialité (`sortie/juridique.md`, 4.1). L'adresse d'assistance peut être la même page, qui donne le contact.
- **Le jour où les questions de campagne arrivent** (D-142 point 3), « Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale » devient incomplet. « BON À SAVOIR » change alors, et la fonction est décrite à Apple avant le premier texte de candidat (D-142 point 3). Rien à faire pour la version envoyée fin décembre.
- **Le guide** (`pas-a-pas-app-store.md`, 4.5 c) porte la même description, mot pour mot, depuis le 26 décembre : qui change l'une change l'autre.
- **Le nombre de tensions.** La description ne dit pas « huit » : le choix entre sept et huit reste au porteur (D-081 point 5, D-097 point 4, D-104 point 4). S'il tranche, les deux lignes de « Qui, durée, droits » qui disent « huit » (« Qui voit quoi », et la ligne des totaux de « Pourquoi ») changent dans la même version de l'application. La description peut alors reprendre le nombre, dans la même version : de mémoire, elle ne change qu'avec une nouvelle version.
