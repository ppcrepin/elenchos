# Les mots de l'étape 2

*État : **proposé, à relire par Cohérence, puis par le Vérificateur.** UX, 20 décembre 2026.*

*Ce document écrit les mots de la vague 1 du tableau « Ce qu'UX écrit, et avant quoi » (`docs/etape-6/plan-etape2.md`, partie 6), puis ceux de la vague 2, sauf N6, qui attend Juridique (partie 20). Il ne modifie aucun autre fichier. Les travaux de construction (2-2, 2-3, puis 2-5 à 2-9) brancheront ces mots dans `public/textes/…`, à la place des marques `A_ECRIRE`. Sources relues : `docs/decisions.md` (jusqu'à D-071), `docs/produit.md`, `docs/onboarding.md`, `docs/histoire-du-nom.md`, l'annexe de `docs/etape-6/contenu-test.md` (N1 à N18), `jeu/CONTRAT.md` (parties 2, 6, 7, 9 et 11), `jeu/src/contrat.ts`, `jeu/textes/FORMAT.md`, `docs/etape-6/regles.md` et les maquettes finales (D-014).*

## Comment lire

- Chaque texte a quatre rubriques : **l'écran**, **le moment** (avec ce qui le déclenche dans le contrat), **le texte exact** et **la source**.
- **Source** : « repris » veut dire que le mot existe déjà, et la source dit d'où il vient (validé par le porteur, ou seulement proposé). « Nouveau » veut dire que le mot est écrit ici.
- {pseudo}, {invitant}, {cercle}, {date} : l'application ou le serveur les remplit. Une barre « / » sépare deux éléments d'un écran ; « → » dit où mène un bouton.
- À l'affichage, la typographie suit E10 : apostrophe courbe, espaces insécables. Le jeu parle en « tu », sans marque de genre (D-011).

## Les choix faits en écrivant

**Vague 1**
1. **« Pourquoi Elenchos ? » va sous les trois voies, après un filet**, comme N7 le prévoyait, et pas en tête de l'écran comme le proposait `histoire-du-nom.md`. Ce qui fait créer le compte, c'est la phrase d'entrée (« Pour que Thomas sache que c'était toi »). Elle doit donc être lue la première (partie 7).
2. **La ligne « compte personnel » passe au-dessus des voies**, pour être lue avant le toucher (règle 4 de Juridique). N7 la mettait dessous (partie 7).
3. **La feuille de Google est privée** : iOS n'affiche alors pas son alerte « partager des informations vous concernant », et rien ne reste dans Safari. Il faut taper son mot de passe Google, mais en pratique une seule fois pendant le test (partie 8).
4. **La mention IA se place dans le bloc du texte, juste sous les trois lignes**, sur chaque écran qui montre un texte et sur la fiche. Elle n'est jamais repliée ni réduite. Elle n'apparaît pas sur l'écran de la raison ni à la révélation (partie 9).
5. **Les voix sous le vote : aucune, ni « de justesse »**. C'est une proposition, à faire valider par Contenu (partie 10).
6. **La réponse reprise a son propre écran**, avant « Et {pseudo} ? ». On ne la pose pas sur 1.5, parce que la maquette 1.5 interdit d'y montrer la réponse du joueur (partie 4).
7. **Le bilan d'un joueur déjà inscrit perd son bloc « Ton portrait commence »**. Ce serait faux : son portrait existe déjà, et pendant le test rien n'y bouge (partie 4, à confirmer par Game design).
8. **Rejoindre dit « le cercle de {invitant} »**, parce que l'écran Rejoindre ne reçoit pas le nom du cercle. C'est la tournure de N15 (partie 6).
9. **Les écrans d'obstacle (déjà membre, trois cercles) ont un seul bouton, « Continuer »**, comme le refus après 18h (parties 1 et 2).
10. **« Quitte d'abord un de tes cercles » ne s'affiche que lorsque « Quitter » existe**, c'est-à-dire à l'étape 3, ou plus tôt avec la voie rapide. Avant, la phrase promettrait un geste que le jeu ne propose pas (partie 2).
11. **N13 : une faute d'orthographe corrigée**. On écrit « Demandes-en », avec un s (partie 3).

**Vague 2**
12. **Entre 18h et minuit, l'en-tête garde le jour du téléphone** : « Aujourd'hui · mercredi » un mercredi à 20h (partie 13).
13. **Le repère de la journée** : le chiffre seul, sans rond. Sur 5.12, le repère reste et la bannière part ; sa seconde ligne devient « rien aujourd'hui ». À l'état « tout fait », aucune phrase de plus (partie 14).
14. **L'avis du cercle** : cinq rangées d'une seule teinte, sans aucun chiffre, avec le milieu écrit en toutes lettres (partie 15, à dessiner par la Direction artistique).
15. **« Connecté avec Apple » devient « Connexion : Apple »**, parce que « connecté » marque le genre (D-011) (partie 17).
16. **N14 : la phrase sur Le Pas de Côté sortait de la confirmation** tant que ce badge n'existait pas. Depuis, elle est fondue dans le texte (D-117 point 1 g, puis D-139 point 3 ; partie 16).

---

## Vague 1 (avant les travaux 2-2 et 2-3)

### 1. N12 · Déjà membre de ce cercle

**1 a · À l'ouverture du lien**
- **Écran** : N12, en plein écran, à la place de 1.2.
- **Moment** : un joueur qui a un compte ouvre le lien d'un cercle dont il est déjà membre (`POST /api/lien` rend `deja_membre`, avec `cercle`). Exemple : Thomas touche, pour voir, le lien qu'il vient d'envoyer à Marie.
- **Texte** :
  - titre « Tu es déjà dans {cercle} »
  - « Ce lien mène à un cercle où tu joues déjà. Il n'a pas servi. »
  - bouton « Continuer » → Aujourd'hui
- **Source** : nouveau. L'écran est bâti comme N15, premier moment : un titre, une phrase, une sortie. « Il n'a pas servi » est vrai : ouvrir un lien n'enregistre rien et ne le consomme pas (P-29, CONTRAT 2.2). C'est précisément ce que Thomas veut savoir. « Mène à » plutôt que « t'invite » : le lien de Thomas invite Marie, pas lui.

**1 b · Sur l'écran Rejoindre**
- **Écran** : Rejoindre, à la place de son contenu habituel.
- **Moment** : `EcranRejoindre.obstacle` vaut `'deja_membre'`. Le cas : un joueur a réinstallé l'application et relevé le défi sans être connecté. Il se connecte ensuite, et le compte retrouvé était déjà dans ce cercle (CONTRAT 2.5, la fusion).
- **Texte** :
  - titre « Tu étais déjà dans le cercle de {invitant} »
  - « Tu y retrouves ta place. Pour les textes que tu avais déjà joués, c'est ta première réponse qui compte. »
  - bouton « Continuer » → Aujourd'hui
- **Source** : nouveau. La seconde phrase dit la règle 7 et la fusion du contrat (« la réponse du compte, plus ancienne, reste définitive »). Sans elle, un joueur qui vient de répondre autrement croirait sa nouvelle réponse retenue.

### 2. N12 · Trois cercles

**2 a · À l'ouverture du lien**
- **Écran** : N12, en plein écran, à la place de 1.2.
- **Moment** : `POST /api/lien` rend `trois_cercles` (règle 3 ; règle 15 : « le lien le lui dit »).
- **Texte** :
  - titre « Tu as déjà trois cercles »
  - « C'est le maximum : tu ne peux pas entrer dans celui-ci. Ce lien n'a pas servi. »
  - *seulement quand « Quitter un cercle » existe* (étape 3, ou travail 2-14 si la voie rapide est retenue) : « Pour y entrer, quitte d'abord un de tes cercles : Moi › Réglages. »
  - « Tu peux le dire à qui t'a envoyé ce lien. »
  - bouton « Continuer » → Aujourd'hui
- **Source** : nouveau, sur le modèle de N15 (« Dix membres, c'est le maximum »). « Tu peux le dire à qui t'a envoyé ce lien. » reprend N2 (proposé). Le contrat ne donne pas l'invitant avec `trois_cercles`. S'il l'ajoute (le contrat peut toujours s'enrichir, `plan-etape2.md`, partie 3), la dernière ligne devient « Tu peux le dire à {pseudo}. », comme sur N15.

**2 b · Sur l'écran Rejoindre**
- **Moment** : `EcranRejoindre.obstacle` vaut `'trois_cercles'`. C'est rare : le joueur a pris un troisième cercle pendant le défi, ou son compte retrouvé en avait déjà trois.
- **Texte** :
  - titre « Tu as déjà trois cercles »
  - « C'est le maximum : tu ne peux pas entrer dans le cercle de {invitant}. Tu peux le lui dire. »
  - bouton « Continuer » → Aujourd'hui
- **Source** : nouveau. Il n'y a pas de ligne « quitte d'abord » ici, parce que le contrat ne dit pas ce que devient le défi après ce refus (voir la dernière partie).

### 3. N13 sans invitant, et une correction de N13

**3 a · Un lien de créateur échu ou déjà servi**
- **Écran** : N13.
- **Moment** : `POST /api/lien` rend `expire` ou `deja_servi`, avec `invitant` à null. C'est le lien que le porteur envoie à un créateur (N17).
- **Texte** :
  - titre « Ce lien ne marche plus »
  - « Ce lien ne sert qu'une fois, pendant 7 jours. Demandes-en un nouveau à la personne qui te l'a envoyé. »
  - « Tu as déjà un compte ? » / bouton « Me connecter » → l'écran du compte, en connexion (11 b)
- **Source** : repris de N13 (proposé, avec {pseudo}). « Une invitation » devient « ce lien », parce qu'un lien de créateur n'est pas l'invitation d'un proche. « À {pseudo} » devient « à la personne qui te l'a envoyé ».

**3 b · Un lien illisible**
- **Écran** : N13.
- **Moment** : `POST /api/lien` rend `inconnu`.
- **Texte** :
  - titre « Ce lien ne marche pas »
  - « Il est peut-être incomplet. Touche-le de nouveau dans le message reçu. Sinon, demandes-en un nouveau à la personne qui te l'a envoyé. »
  - « Tu as déjà un compte ? » / bouton « Me connecter »
- **Source** : nouveau. Le titre dit « ne marche pas » et non « ne marche plus » : un lien coupé à la copie n'a jamais marché.

**3 c · Correction de N13 avec pseudo**
« Demande-en une nouvelle à {pseudo}. » devient « **Demandes-en** une nouvelle à {pseudo}. ». À l'impératif, devant « en », on ajoute un s, comme dans « vas-y ». Source : N13 (proposé, annexe de `contenu-test.md`, point h).

### 4. Le défi d'un joueur déjà inscrit : la réponse reprise

*Le cadre : un joueur qui a déjà un compte relève le défi d'un autre cercle. Il ne revoit ni la carte de consentement ni l'écran du compte (règle 15). Pendant le test, les trois textes d'entrée sont les mêmes pour tous les cercles (D-065, point 2). Ses trois réponses sont donc reprises : c'est le cas le plus fréquent.*

**4 a · La petite ligne sous le bandeau « Défi de {pseudo} · Texte n sur 3 » (1.2)**
- **Moment** : sur chaque texte du défi.
- **Texte** :
  - si le joueur a déjà répondu à ce texte (`reprise` non nulle) : « Tu as déjà répondu à ce texte : devine ce qu'a dit {pseudo}. »
  - sinon : « Réponds, puis devine ce qu'a dit {pseudo}. », comme pour un invité
- **Source** : la seconde phrase est reprise de la maquette 1.2 (validée, D-014). La première est nouvelle, dans la même tournure, qui ne marque pas le genre.

**4 b · La réponse reprise (1.2, à la place de « Ton avis ? » et des cinq positions)**
- **Moment** : `Entree.reprise` (ou `LienOuvert.reprise`, pour le premier texte) n'est pas nulle.
- **Texte** :
  - étiquette « Ta réponse, déjà donnée »
  - la réponse, dans la forme de l'essai (E10) : « Favorable · « Les élèves apprennent mieux sans écran. » », ou « Défavorable · aucune des quatre raisons »
  - « Elle vaut aussi pour ce défi. »
  - bouton « Suivant » → 1.5, « Et {pseudo} ? Sa réponse ? ». L'écran de la raison (1.4) est sauté.
- **Source** : nouveau ; « Suivant » est repris de 1.2. **Pourquoi un écran à part** plutôt que la réponse posée sur 1.5 : la maquette 1.5 interdit d'y montrer la réponse du joueur (« la réponse de Marie, ni ici, ni à côté de celle de Thomas », D-014). Le joueur relit aussi les trois lignes, dont il a besoin pour deviner. Le prix est un toucher de plus par texte repris.

**4 c · 1.5 et 1.6 ne changent pas.**

**4 d · Le bilan (1.7) d'un joueur déjà inscrit**
- **Moment** : après le troisième texte du défi.
- **Texte** :
  - « 2 sur 3 » / « Tu as trouvé 2 réponses de {pseudo} sur 3. » ; à 0 ou 1 sur 3 : « {pseudo} a réussi à te surprendre deux fois. » (avec le bon nombre)
  - pas de bloc « Ton portrait commence » (proposé)
  - bouton « Continuer » → Rejoindre (à la place de « Créer mon compte »)
- **Source** : le score et les surprises sont repris (D-011, E10). Le retrait du bloc est nouveau, à confirmer par Game design. Son portrait existe déjà, dans Moi, et pendant le test ses trois réponses sont reprises, donc rien n'y bouge : « Ton portrait commence » y serait faux.

**4 e · Un seul défi à la fois**
- **Écran** : un bandeau en haut du défi repris, montré une seule fois.
- **Moment** : un lien s'ouvre alors qu'un défi est déjà en cours sur ce compte ou sur cet appareil. `POST /api/lien` rend `entree_en_cours`, et l'application reprend le défi en cours.
- **Texte** : « Un défi à la fois : tu reprends celui qui est en cours. »
- **Source** : nouveau. Sans ce bandeau, un joueur qui touche le lien de Paul se retrouve dans le défi de Thomas sans comprendre pourquoi. La phrase est vraie, que le lien soit le même ou un autre.

### 5. La ligne « Défi de {pseudo} à finir › »

- **Écran** : Aujourd'hui, en haut, à la place de la ligne de la révélation (E3) et sous la même forme.
- **Moment** : `Etat.defi` n'est pas nul. La ligne mène à `GET /api/entree` (le texte suivant), ou à 1.7 puis à Rejoindre si `defi.faits` vaut 3 (CONTRAT 2.1).
- **Texte** : « Défi de {pseudo} à finir › ». VoiceOver lit : « Finir le défi de {pseudo} ».
- **Ordre** : si la ligne de la révélation est là aussi, elle passe en premier, et celle du défi vient dessous. La révélation ne reste ouverte que jusqu'au 18h suivant.
- **Source** : le texte est repris de CONTRAT 2.1 (proposé) ; l'ordre et le nom lu par VoiceOver sont nouveaux.

### 6. Rejoindre

**6 a · Le pseudo est libre** (`pseudoPris` faux, `obstacle` nul)
- **Écran** : Rejoindre (nouveau, sans maquette), après le bilan 1.7 du joueur déjà inscrit.
- **Texte** :
  - titre « Le cercle de {invitant} »
  - « Tu y joueras sous ton pseudo, {pseudo}. Ta réponse du jour vaudra pour tous tes cercles. »
  - bouton « Rejoindre » → Aujourd'hui, avec le bandeau « Tu as rejoint {cercle}. »
- **Source** : nouveau ; le bandeau est repris de la maquette 1.12 (D-014). La seconde phrase répond à la question qui vient tout de suite : faut-il répondre deux fois ? Non (règle 3).

**6 b · Le pseudo est pris dans ce cercle** (`pseudoPris` vrai)
- **Texte** :
  - titre « Le cercle de {invitant} »
  - « {pseudo} est déjà pris dans ce cercle. Choisis-en un autre. »
  - champ « Ton nouveau pseudo »
  - sous le champ : « Il remplacera {pseudo} dans tous tes cercles. »
  - bouton « Rejoindre »
- **Source** : la première phrase est reprise de N7 (proposé), le reste est nouveau. Selon la règle 15, le nouveau pseudo vaut pour tous ses cercles, et ses proches le verront changer : la ligne sous le champ le dit avant le geste.

**6 c · Les refus à l'envoi** (`POST /api/rejoindre`)

| Refus | Ce que dit l'écran | Source |
|---|---|---|
| `pseudo_pris` | sous le champ : « {nouveau} est déjà pris dans un de tes cercles. Choisis-en un autre. » | nouveau (E7 ; P-03 a : le pseudo vaut pour tous les cercles) |
| `pseudo_invalide` | sous le champ : la ligne de 11 a | nouveau |
| `cercle_complet` | N15, second moment, sans « Tes réponses sont effacées dans 7 jours. » (un joueur inscrit garde ses réponses) | repris (CONTRAT, partie 11) |
| `trois_cercles` | 2 b | nouveau |
| `lien_expire` | titre « Ce lien ne marche plus » / « Une invitation vaut 7 jours. Demandes-en une nouvelle à {invitant} : tes réponses seront reprises. » / bouton « Continuer » → Aujourd'hui | nouveau. « Reprises » est vrai : un nouveau défi de ce cercle porte les mêmes textes (règle 15) |
| `etape_incorrecte`, `non_connecte` | aucun mot : l'application relit l'état (CONTRAT, partie 6) | — |

### 7. L'écran du compte : la place de « Pourquoi Elenchos ? »

- **Écran** : 1.8 (N7), en création de compte (`EcranCompte.but` vaut `'creation'`).
- **L'écran, de haut en bas** :
  1. la phrase d'entrée (N7). Pour l'invité : « Pour que {pseudo} sache que c'était toi, et retrouver tes réponses demain. » Pour le créateur : « Pour retrouver tes réponses demain, et que tes proches sachent que c'est toi. »
  2. le champ « Ton pseudo », avec dessous « Tes proches te verront sous ce nom. »
  3. « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école. »
  4. « Continuer avec Apple » · « Continuer avec Google » · « Recevoir un code par e-mail » (ce dernier bouton seulement quand le domaine sera là, `voies.email`)
  5. un filet fin, puis « **Pourquoi Elenchos ?** ἔλεγχος » et ses deux paragraphes, au mot près (D-049)
  6. « Effacer mes réponses », en lien discret (mots en partie 18)
- **Règles** :
  - Les voies se voient toujours sans faire défiler, clavier fermé, sur un iPhone SE. Sur ce petit écran, le texte du nom peut demander de faire défiler : sa lecture est facultative.
  - La touche de validation du clavier s'appelle « OK » : elle ferme le clavier, et les voies réapparaissent.
  - Le texte n'apparaît qu'à la création du compte : ni à la connexion, ni sur N15, ni sur Rejoindre (D-049).
- **Pourquoi sous les voies, et non en tête** :
  - L'écran sert à s'inscrire, et ce qui décide à s'inscrire, c'est la phrase d'entrée. Placé en tête, le texte du nom passerait avant elle et retarderait le choix d'une voie, alors que les abandons sur cet écran sont mesurés (D-041).
  - Sous les voies, il répond à qui hésite (« c'est quoi, ce jeu ? »), au moment où il hésite, sans gêner qui a déjà choisi.
  - En tête, il repousserait le champ du pseudo vers le bas, et le clavier ouvert couvrirait les voies sur un petit écran.
- **Source** : cette place est celle de N7 (proposé, « sous un filet »). Elle écarte la place proposée par `histoire-du-nom.md` (« en tête, tant que les trois voies restent visibles »), qui n'était qu'une proposition (D-049). La ligne « compte personnel » reprend N7 en une tournure qui mène aux boutons. Elle passe au-dessus des voies, parce que la règle 4 de Juridique veut qu'elle soit lue avant le toucher (`onboarding.md`, « Le compte »).

### 8. La feuille de Google : privée

**Recommandation d'UX : la feuille privée** (`prefersEphemeralWebBrowserSession` à vrai, dans `ElenchosNatif.swift`).

| | Feuille partagée | Feuille privée |
|---|---|---|
| Avant la feuille | iOS affiche une alerte que nous ne pouvons pas réécrire : « « Elenchos » souhaite utiliser « {domaine} » pour se connecter. Cela permet à l'app et au site web de partager des informations vous concernant. », avec « Annuler » et « Continuer » (citée de mémoire) | rien |
| Dans la feuille | si le joueur est déjà connecté à Google dans Safari, un toucher suffit pour choisir son compte ; sinon, il tape son adresse et son mot de passe | il tape son adresse et son mot de passe à chaque fois (le trousseau d'iCloud peut les remplir) ; Google demande parfois une confirmation sur un autre appareil |
| Après | la session Google reste ouverte dans Safari | rien ne reste dans Safari |

**Pourquoi la feuille privée** :
- L'alerte tombe juste après la carte de consentement, dans un jeu qui garde des opinions politiques. Elle dit « partager des informations vous concernant », avec des mots d'Apple et non les nôtres. C'est le pire moment pour une telle phrase, et elle contredit ce que la carte vient de promettre. Elle nomme aussi le domaine de l'adresse ouverte : si c'est celle de notre serveur, ce serait, avant elenchos.fr, l'adresse de l'hébergeur.
- La feuille privée coûte peu, parce que ce coût revient rarement. Une fois le compte créé, la session dure 30 jours et se prolonge à chaque ouverture (CONTRAT 1.7). On ne repasse par Google qu'en changeant d'iPhone ou après une déconnexion.
- Rien ne reste dans Safari : sur un iPhone prêté ou partagé en famille, personne ne tombe sur une session Google ouverte pour le jeu (`docs/etape-6/donnees.md`, partie 6, point 6).
- Apple reste la voie en un seul toucher, et elle vient en premier.

**Les mots** : aucun avant la feuille. Les refus, sous les boutons de 1.8 :

| Refus | Texte | Source |
|---|---|---|
| `compte_organisation` | « Ce compte Google est celui de ton travail ou de ton école : l'organisation pourrait voir que tu joues. Choisis un compte personnel, ou Apple. » | nouveau (règle 4 de Juridique ; P-41) |
| `refus_fournisseur` | « La connexion avec Google n'a pas abouti. Tu peux recommencer, ou choisir Apple. » | nouveau, sur le modèle de `connexion_echouee` (`public/textes.js`) |
| feuille fermée | rien : le joueur reste sur l'écran du compte | CONTRAT 2.5 |
| `connexion_expiree`, `connexion_echouee` | les phrases déjà écrites | repris (`public/textes.js`, UX, étape 1) |

**Côté Front-end, à confirmer sur un iPhone** (je n'ai pas pu consulter Front-end pour ce document) :
1. que la feuille privée supprime bien l'alerte (documentation d'Apple, de mémoire). Si ce n'est pas le cas, la raison principale tombe, et le choix est à reprendre ;
2. que le trousseau d'iCloud remplit l'adresse et le mot de passe dans la feuille privée ;
3. le retour de Google par formulaire, déjà ouvert (CONTRAT 9, point 1) : le choix de la feuille ne le change pas.

Le réglage tient en une seule propriété : revenir en arrière coûte une ligne et une nouvelle fabrication.

### 9. La place de la mention IA

- **Texte** (N4, proposé, D-058) : « Résumé et raisons rédigés avec une IA, d'après le texte et les débats. »
  - *Petite proposition, facultative* : « … d'après le texte **officiel** et les débats. » Lu sous les trois lignes, « le texte » peut s'entendre comme « ce que tu viens de lire ». « Officiel » dit qu'il s'agit du texte de l'Assemblée, et répond à l'étiquette du dessus, « Un vrai texte de l'Assemblée nationale ».
- **Place** : dans le bloc du texte, juste sous les trois lignes, avant « Ton avis ? ». L'étiquette « Un vrai texte de l'Assemblée nationale · auteur masqué » est au-dessus du titre, la mention sous les lignes : le bloc dit d'où vient le texte, puis comment il a été résumé.
- **Écrans** : 1.2 (les trois textes d'entrée, réponse reprise comprise), 1.12, 2.3, 5.12, et la fiche 5.4 (sous les trois lignes, avant « Ta réponse »). La mention n'apparaît ni sur l'écran de la raison (1.4, 2.4), ni dans Deviner, ni à la révélation : le joueur l'a lue sur le même texte juste avant, et chaque écran ne dit qu'une chose.
- **Forme** : le style de l'étiquette du dessus (texte secondaire, même taille), jamais plus petit, avec un contraste d'au moins 4,5 pour 1. Elle n'est jamais repliée, jamais cachée derrière un « i » ou un toucher. VoiceOver la lit à sa place, après les lignes. Si la place manque sur un iPhone SE, c'est l'espacement qui cède, jamais la mention.
- **Pourquoi là** : 1.2 est le premier texte que lit un invité (`onboarding.md`, étape 2). L'article 50 du règlement européen sur l'IA demande une information « claire et reconnaissable », au plus tard à la première exposition (paragraphe 5, cité de mémoire, à confirmer par Juridique). La relecture par l'avocat (D-044) est suspendue pendant le test (D-056).
- **Source** : les mots sont ceux de N4 (proposé). La place est nouvelle : D-044 la confie à UX.

### 10. Les voix sous le vote · proposition d'UX, à faire valider par Contenu

**La proposition : aucune voix sous le vote, ni « de justesse ».** Le vote se dit partout de la même façon : « Texte adopté. » ou « Texte rejeté. », puis la ligne datée (E4), et rien d'autre. Les voix restent sur la page officielle du scrutin, ouverte depuis la fiche du texte après 18h (« Voir le scrutin sur le site de l'Assemblée », maquette 5.4).

**Pourquoi** :
1. **La carte du vote porte déjà l'avis du cercle** (D-025). Deux décomptes sur une même carte, celui de l'Assemblée en chiffres et celui du cercle en graphique, se liraient l'un contre l'autre (« on est plus partagés que l'Assemblée »). La révélation ne montre qu'une chose à la fois (`produit.md` §5).
2. **Les chiffres d'un scrutin demandent une explication que l'écran n'a pas la place de donner.** Il arrive qu'un scrutin sur un amendement ou un article ne réunisse que quelques dizaines de votants (« 34 pour, 12 contre »). Un lecteur neuf y lira « les députés n'étaient pas là » : c'est un commentaire sur l'institution, que le jeu ne doit pas porter.
3. **« De justesse » demande un seuil**, donc un choix éditorial à défendre texte par texte (relevé par Back-end, E4).
4. **Le format des textes ne porte pas les voix** (`FORMAT.md`). Les ajouter, c'est un champ, une vérification en double et un contrôle de plus pour chaque texte du lot, alors que la priorité est la vitesse (D-070).
5. **À l'entrée (1.6)**, la révélation immédiate dit déjà cinq choses (le verdict, la réponse de l'invitant, le vote, l'auteur, l'auteur de ta raison). Un chiffre de plus l'alourdit au moment où l'invité découvre le jeu.

**Ce que Contenu y perd** : un vote serré ne se voit pas. Le lien officiel le montre à qui veut le voir. On y revient à mi-bêta si les retours des testeurs le demandent (« c'était serré ? »).

**La forme du vote à l'entrée** (1.6, pour Front-end et Back-end). La maquette 1.6 écrit le vote en une ligne, « L'Assemblée : texte adopté. ». L'essai 2 l'écrivait « L'Assemblée : texte adopté le {date}. … ». Le contrat sert deux lignes (`VoteAffiche` : un titre, puis une ligne). Proposition : sur 1.6, une petite étiquette « L'Assemblée », puis « Texte adopté. » et la ligne datée, comme sur 2.7d, en plus petit. Le vote se lit alors de la même façon dès l'entrée et à 18h. C'est une retouche de mise en page de 1.6 (D-014) ; aucun mot ne change.

**Si Contenu est d'accord**, E4 est fermé : c'était le dernier des vingt points laissés à l'étape 6, et D-052 en confiait le choix à UX et à Contenu. L'orchestrateur le consigne et le dit au porteur au prochain point d'étape. Si Contenu n'est pas d'accord, les deux avis vont ensemble à l'orchestrateur.

### 11. Trouvés en écrivant (vague 1)

**11 a · Un pseudo refusé** (`pseudo_invalide`, sur 1.8, Rejoindre et « Changer de pseudo »)
- **Texte**, sous le champ : « Ce pseudo ne convient pas : 24 caractères au plus, sans les signes @ / : < >. »
- **Source** : nouveau. Les limites viennent de la base (migration 0001). Back-end confirme qu'il n'y en a pas d'autre ; le refus d'un pseudo qui ressemble à une adresse internet est trop rare pour être nommé.

**11 b · L'écran du compte, en connexion** (`but: 'connexion'`, depuis « Me connecter » sur N13 et 5.14)
- **Texte** : titre « Retrouver ton compte » / « Connecte-toi par la même voie que la première fois. » / les voies. Ni pseudo, ni « Pourquoi Elenchos ? ».
- **Source** : nouveau. « La même voie » évite l'erreur la plus fréquente : un compte créé avec Apple n'est pas retrouvé par Google.

**11 c · Aucun compte trouvé** (`compte_inconnu`), dès que deux voies existent
- **Texte** : « Aucun compte Elenchos n'est lié à ce compte {Apple ou Google}. Tu as peut-être utilisé une autre voie la première fois. Sinon, pour entrer, touche le lien d'invitation qu'un proche t'a envoyé. »
- **Source** : repris de `public/textes.js` (UX, étape 1), avec une phrase de plus au milieu.

---

## Vague 2 (avant les travaux 2-5, 2-6, 2-7 et 2-9)

### 12. La réponse en retard acceptée

- **Écran** : après 2.4, à la place de 2.5, une seule fois.
- **Moment** : `ReponseFaite.enRetard`. La réponse est validée entre 18h00 et 18h10, et l'écran Répondre s'était affiché avant 18h (règle 6).
- **Texte** :
  - titre « Réponse prise, de justesse »
  - « Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas. »
  - le cadre « Ta phrase du jour », avec la phrase servie par le serveur
  - bouton « Continuer » → la révélation
- **Source** : nouveau ; « Ta phrase du jour » est repris de 2.5, « Continuer » du refus après 18h. Il faut dire que les proches ne la devineront pas : sans cela, le joueur l'attendrait demain dans Deviner, et rien ne viendrait. C'est vrai (règle 6), et cela ne révèle rien de personne. Le Fidèle et l'avis du cercle ne sont pas nommés : c'est vrai aussi, mais ce serait un mot de plus pour un cas rare.

### 13. Le jour écrit entre 18h et minuit

- **Recommandation : toujours le jour civil**, c'est-à-dire « Aujourd'hui · mercredi » un mercredi à 20h. Le serveur garde `Aujourdhui.jour` tel que le décrit CONTRAT 9, point 9.
- **L'Historique** (étape 3) garde la date du jour de jeu, « Jeudi 3 avril » (maquette 5.3), parce qu'il nomme le texte, pas l'heure de la réponse.
- **Pourquoi** : l'en-tête ne doit jamais contredire l'écran verrouillé. « Jeudi » un mercredi soir passerait pour une panne, et les testeurs la signaleraient.
- **Le doute** : entre 18h et minuit, le repère dit « les réponses d'hier » pour des réponses données le jour même. C'est à observer en bêta.

### 14. Le repère de la journée : les réserves de la Direction artistique

*Le repère retenu est l'option A de D-038, décrite dans `docs/essai/bilan-2.md`, partie 1.2. La Direction artistique le dessine.*

- **Les ronds numérotés** (ils rappellent les étapes d'un paiement en ligne) : on garde le chiffre seul, sans rond, « 1 » et « 2 » en Alegreya. Une étape faite porte « ✓ » à la place du chiffre. Une étape à venir a son chiffre en couleur secondaire et un trait en contour. L'étape en cours a son chiffre et son verbe en gras, et un trait plein. L'ordre reste dit par le chiffre (D-038), et la forme ne passe jamais par la seule couleur.
- **La redite sur 5.12** (« Rien à deviner aujourd'hui ») : **le repère reste, la bannière part.** La seconde ligne de Deviner dit « rien aujourd'hui » au lieu de « rien hier ». VoiceOver lit : « Étape 1 sur 2, deviner : rien aujourd'hui. »
  - Pourquoi : le repère est sur tous les écrans de la journée, et la bannière n'y ajoute rien. « Rien aujourd'hui » parle de ce que tu fais. « Rien hier » parle de ce que les autres n'ont pas fait, trop près de « personne n'a joué hier », que la maquette 5.12 interdit (D-011).
  - Sur 1.12 (premier jour, cercle de moins de trois membres), la bannière reste, parce qu'elle apprend quelque chose (« Rien à deviner pour l'instant. Réponds : … »). Le repère y dit « rien pour l'instant ».
  - Une manche vidée par R8, quand on a plusieurs cercles : rien ne change (« Rien à deviner dans {cercle} aujourd'hui », CONTRAT 2.8).
- **L'état « tout fait » (2.5)** : les deux moitiés disent « fait », avec « ✓ ». On n'ajoute pas la phrase « Tout est fait pour aujourd'hui » proposée par la Direction artistique : le compte à rebours dit déjà la suite, et la révélation de 18h reste à venir. VoiceOver lit : « Étape 1 sur 2, deviner : fait. Étape 2 sur 2, répondre : fait. »
- **Sur l'écran de la raison (2.4)** : le repère y est, avec Répondre en cours (option A). La feuille 2.2 le cache.
- **Source** : nouveau, dans le cadre que D-038 laisse à UX (« UX dira lequel reste »). « Rien aujourd'hui » touche la lettre de `produit.md` §5 (« rien hier », validé avec D-041) et la maquette 5.12 (D-014) : voir la partie « Décisions antérieures touchées ».

### 15. Le graphique de l'avis du cercle (avec la Direction artistique)

- **Place** : sur la carte du vote (2.7d), sous le vote et sa ligne datée, après un filet. Un bloc par cercle qui a au moins trois réponses, dans l'ordre d'entrée dans les cercles (règle 10). Sous trois réponses, rien.
- **Mots** : le nom du cercle en étiquette (« Famille »), puis la ligne validée « Ton cercle, lui, l'aurait adopté. » (ou « rejeté », ou « était partagé », D-025).
- **Forme** (proposition d'UX, à dessiner par la Direction artistique) : cinq rangées, une par position, dans l'ordre de la liste de Répondre. Chaque rangée porte le nom de la position, puis une barre de la même teinte et de la même intensité, de longueur proportionnelle à sa part. Une rangée vide garde son nom et un trait de base. Pour la rangée du milieu, le nom est en gras, et le mot « le milieu » est écrit au bout. Aucun chiffre, aucun pourcentage, aucun total. La réponse du joueur n'est jamais marquée (règle 10).
- **Pourquoi des rangées plutôt qu'une barre unique en tranches** : avec une seule teinte (D-012 : aucune couleur ne distingue une position), une barre en tranches oblige à écrire le nom de chaque position dans des morceaux trop étroits. Cinq rangées se lisent sans légende. « Le milieu », écrit en toutes lettres, donne la mention du jugement majoritaire sans avoir à l'expliquer. La barre en tranches reste possible si la Direction artistique la juge plus juste ; les mots ne changent pas.
- **Pourquoi aucun chiffre** : sans total ni compte, le graphique n'écrit pas « 4 réponses » sous un cercle de cinq. Il ne dit pas, en chiffres, qui n'a pas répondu (D-011), et il montre le moins possible, comme Juridique le demandait avec D-025.
- **VoiceOver** : « Famille. Ton cercle, lui, l'aurait adopté. Au milieu : Favorable. Le plus souvent : Favorable ; puis Très favorable et Défavorable, à égalité. Aucune réponse : Neutre, Très défavorable. » C'est l'ordre des parts, sans nombre : la même information que le dessin.
- **Source** : la ligne est reprise (D-025, validée) ; la forme et les mots du graphique sont nouveaux.

### 16. N14 · Tout effacer, avec la feuille d'Apple

**La confirmation** (Moi › Réglages › Tout effacer)
- titre « Tout effacer ? »
- « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu'un y est encore. Un Pas de Côté, lui, est effacé. » (D-139 point 3 ; posé dans l'application avec « Quitter », D-139 point 4)
- « Les copies de secours de l'hébergeur s'effacent d'elles-mêmes en quatre semaines environ. Elles ne servent qu'en cas de panne. »
- *pour un compte Apple* : « Apple va te demander de confirmer : cela retire aussi Elenchos de ton compte Apple. Si tu fermes sa fenêtre, tout est quand même effacé. »
- boutons « Tout effacer » · « Annuler »

**Après l'effacement**, selon `voie` et `revoque` :
- toujours : « C'est effacé. »
- compte Apple, révocation faite : « Elenchos est aussi retiré de ton compte Apple. »
- compte Apple, sans révocation (feuille fermée, ou échec chez Apple) : « Elenchos reste dans les connexions de ton compte Apple, sans aucune donnée du jeu. Pour l'en retirer, ouvre les Réglages de l'iPhone et cherche « Se connecter avec Apple ». »
- compte Google : « Elenchos reste dans les connexions de ton compte Google, sans aucune donnée du jeu. Pour l'en retirer : myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces. »
- compte e-mail : rien de plus.
- toujours, en dernier : « Tu peux aussi supprimer l'application de ton iPhone, et arrêter le test dans TestFlight. »
- bouton « Fermer » → N1

**Source** : repris de N14 (Juridique et UX, « mots à finaliser par UX »), mis en forme ici :
- les deux phrases sur la feuille d'Apple deviennent une seule ;
- « du cercle » devient « de tes cercles », puisqu'on peut en avoir trois ;
- la phrase sur Le Pas de Côté attendait l'étape 3 : avant, elle aurait nommé un badge que personne n'avait vu. Depuis, elle est fondue dans le texte de la confirmation (D-117 point 1 g, puis D-139 point 3) ;
- le chemin « Réglages › cherche » tient d'une version d'iOS à l'autre. Les chemins de Google et de TestFlight sont à vérifier sur un iPhone.

### 17. Les Réglages : compte, connexion, données

*Écran 5.7. On garde ses rubriques et on remplace la ligne « E-mail », puisque l'adresse n'est pas gardée.*

| Rubrique | Ligne | Mots | Source |
|---|---|---|---|
| Compte | Pseudo | « Pseudo » · {pseudo} › → « Changer de pseudo » | repris (5.7) |
| Compte | Voie | « Connexion » · « Apple », « Google » ou « Code par e-mail » | nouveau : remplace « Connecté avec Apple » (CONTRAT 2.12), qui marque le genre (D-011) |
| Compte | Déconnexion | « Me déconnecter », puis la confirmation : titre « Te déconnecter ? » / « Sur cet iPhone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. Rien n'est effacé. » / « Me déconnecter » · « Annuler » | nouveau, trouvé en écrivant (`POST /api/deconnexion` n'avait pas de mots) |
| Tes données | Qui, durée, droits | « Qui, durée, droits » › | repris (5.7) |
| Tes données | Emporter | « Emporter mes données » ›, puis une feuille : titre « Emporter mes données » / « Un fichier lisible avec tout ce que le jeu garde de toi, tes réponses comprises. Range-le en lieu sûr. » / bouton « Préparer le fichier » → la feuille de partage d'iOS | nouveau (P-36 ; N6, « Tes droits ») |
| Tes données | Mesures | interrupteur « Compter mes gestes dans les totaux », allumé par défaut. Dessous : « Des totaux sur ce que font les joueurs (qui a joué avant 18h, si le message est arrivé), jamais sur ce qu'ils répondent. » Éteint : « Tes gestes n'entrent plus dans aucun total. Ce qui avait déjà été compté reste, sans ton nom. » | nouveau ; la phrase « éteint » reprend N6 (D-066, point 3) |
| Tes données | Durée | « Tout est effacé à la fin du test, le {date}. » | nouveau. Pendant le test, cette ligne remplace celle des 12 mois (D-045), sans objet d'ici là (D-061, point 2) |
| — | Tout effacer | après un filet : « Tout effacer » → N14 | repris (5.7) |

**« Changer de pseudo »**
- titre « Changer de pseudo » / champ « Ton nouveau pseudo » / « Il vaut pour tous tes cercles : tes proches t'y verront sous ce nom. » / bouton « Changer » → retour aux Réglages, sans autre message.
- Refus : `pseudo_pris`, « {nouveau} est déjà pris dans un de tes cercles. Choisis-en un autre. » ; `pseudo_invalide`, la ligne de 11 a.
- **Source** : nouveau (P-03 a, E7 ; N6, « Tes droits »).

### 18. « Effacer mes réponses » et sa confirmation

- **Écrans** : sur 1.8, le lien « Effacer mes réponses » (dernier élément, partie 7). Sur N15, second moment, sous « Tes réponses sont effacées dans 7 jours. », le lien « Les effacer maintenant ».
- **Moment** : un joueur provisoire, sans compte (CONTRAT 2.5 ; `POST /api/tout-effacer` en session provisoire).
- **La confirmation** :
  - titre « Effacer tes réponses ? »
  - invité : « Tes réponses aux trois textes et tes paris sont effacés tout de suite. Ce lien ne servira plus. »
  - créateur : « Tes réponses aux trois textes sont effacées tout de suite. Ce lien ne servira plus. »
  - boutons « Effacer » · « Annuler »
- **Après** : « C'est effacé. » / « Tu peux supprimer l'application de ton iPhone, et arrêter le test dans TestFlight. » / bouton « Fermer » → N1.
- **Source** : nouveau. « Ce lien ne servira plus » est vrai et doit être dit : après l'effacement, le lien reste marqué comme servi, pour ne pas s'ouvrir à un autre (P-29, CONTRAT 2.12). « Paris » reprend le mot du jeu (« Ton pari : Favorable. », 1.6).

### 19. « Le test se termine le … »

- **Écran** : plein écran, une seule fois.
- **Moment** : à la première ouverture qui suit le jour où il reste 7 jours avant `FIN_DU_TEST`. Si une révélation attend, elle passe d'abord (E3) ; cet écran vient après.
- **Texte** :
  - titre « Le test se termine le {date} »
  - « Merci de tester Elenchos. À la fin de ce jour-là, tout est effacé : ton compte, tes réponses, tes cercles. Tu n'as rien à faire. »
  - lien « Tout effacer dès maintenant » → N14
  - bouton « Compris » → l'écran où l'on allait
- **Source** : nouveau. N6 le promet (« Tu seras prévenu dans le jeu une semaine avant », D-061, point 2). « À la fin de ce jour-là » suit la fin des sessions, à minuit, heure de Paris, à la fin du jour `FIN_DU_TEST` (CONTRAT 1.7). Le moment exact de l'effacement est à confirmer par Back-end.

### 20. N6 mis en forme : pas encore

N6 attend d'abord les ajouts de Juridique : `testflight-juridique.md` 1.6, la révocation chez Apple, l'iPad, Google par la feuille du système, la publication à `/confidentialite` (CONTRAT 9, point 4 ; `plan-etape2.md`, partie 6). Le mettre en forme avant ferait deux passes. Trois remarques pour cette mise en forme :
- **Le genre** (D-011). « Tu seras prévenu » devient « On te préviendra ». « Si tu t'es connecté avec Apple » devient « Si ton compte passe par Apple ». « Celle qui t'a invité » devient « la personne qui t'invite ».
- **Les chemins** doivent reprendre les mots des Réglages ci-dessus : « Moi › Réglages › Compter mes gestes », « Moi › Réglages › Emporter mes données ».
- **La phrase « Tu seras prévenu dans le jeu une semaine avant »** renvoie à l'écran de la partie 19.

---

## Décisions antérieures touchées

- **Aucune décision du porteur n'est modifiée.**
- **Des propositions antérieures sont remplacées** :
  - la place de « Pourquoi Elenchos ? » (`histoire-du-nom.md`, « en tête ») : elle passe sous les voies, comme N7 l'écrivait (D-049 laisse la place à l'étape 6) ;
  - la ligne « compte personnel » de N7 passe au-dessus des voies ; la règle 4 de Juridique est tenue ;
  - N13 : l'orthographe de « Demandes-en » ;
  - N14 : les mots « à finaliser » sont finalisés ; la phrase sur Le Pas de Côté, d'abord reportée à l'étape 3, est fondue dans le texte (D-117 point 1 g, puis D-139 point 3) ;
  - « Connecté avec Apple » (CONTRAT 2.12) devient « Connexion : Apple ».
- **Des retouches touchent la lettre d'un texte validé, dans un cadre que l'équipe peut trancher** (D-038, D-062 point 5), à dire au porteur si elles sont retenues :
  - le repère sur 5.12 : « rien hier » devient « rien aujourd'hui », et la bannière « Rien à deviner aujourd'hui. » part. Cela touche `produit.md` §5 (validé avec D-041) et la maquette 5.12 (D-014). D-038 laisse à UX le choix de « lequel reste » ;
  - la mise en page du vote sur 1.6 (maquette 1.6, D-014), sans aucun mot changé ;
  - le bilan 1.7 d'un joueur déjà inscrit, un cas que la maquette ne dessinait pas : sans le bloc du portrait.
- **E4 (les voix sous le vote) se ferme si Contenu accepte la proposition** : c'est le dernier des vingt points laissés à l'étape 6, que D-052 confie à UX et à Contenu. À consigner, puis à dire au porteur.
- **Ce que ces mots appliquent, sans rien changer** :
  - rien ne révèle qui n'a pas répondu, et le jeu parle sans marque de genre (D-011) ;
  - le texte du nom, figé, ne s'affiche qu'à la création du compte (D-049) ;
  - la mention IA est visible (D-044) ;
  - un seul trio de textes d'entrée pendant le test (D-065, point 2), et les règles 3, 7 et 15 ;
  - le refus des mesures (D-066, point 3) ;
  - tout est effacé à la fin du test (D-061, point 2) ;
  - le message d'arrivée, sans le score (D-061), n'est pas touché.

## Limites, doutes, et ce qui se teste avec de vraies personnes

- **Ce document n'est pas encore relu** : Cohérence, puis le Vérificateur.
- **Front-end n'a pas été consulté directement** sur la feuille de Google. Trois faits, cités de mémoire, sont à vérifier sur un iPhone (partie 8) : la feuille privée supprime l'alerte ; le trousseau remplit le mot de passe ; les mots exacts de l'alerte d'iOS.
- **Les chemins** vers « Se connecter avec Apple », les connexions de Google et l'arrêt du test dans TestFlight sont à vérifier sur un iPhone, comme N14 le demandait déjà.
- **L'article 50 du règlement européen sur l'IA**, paragraphe 5 (« au plus tard à la première exposition »), est cité de mémoire : Juridique le confirme.
- **À confirmer par Game design** : le bilan 1.7 d'un joueur déjà inscrit, sans bloc du portrait (4 d).
- **À confirmer par Back-end** :
  - ce que devient un défi arrêté par `trois_cercles` sur Rejoindre. Reste-t-il dans `Etat.defi` ? Si oui, la ligne « quitte d'abord un de tes cercles » peut s'ajouter en 2 b ;
  - le moment exact de l'effacement à la fin du test (partie 19) ;
  - les règles du pseudo (11 a).
- **Trois ajouts au contrat seraient utiles** (des enrichissements, permis) :
  - l'invitant dans `trois_cercles`, pour écrire « Tu peux le dire à {pseudo}. » ;
  - la date de fin du test dans `Etat` ou `Reglages`, pour la ligne « Durée » des Réglages et l'écran de la partie 19 ;
  - sans rien ajouter, `entree_en_cours` suffit à la phrase de 4 e.
- **À observer avec de vraies personnes** :
  - si la réponse reprise d'un joueur qui rejoint un second cercle se comprend (déjà noté, CONTRAT, partie 10) ;
  - si « Pourquoi Elenchos ? » est lu, placé sous les voies ;
  - si le mot de passe Google à retaper fait abandonner l'écran du compte (la voie choisie et les abandons sont déjà mesurés, D-041) ;
  - si la mention IA entame la confiance (`onboarding.md`, « Ce que la bêta devra montrer ») ;
  - si l'avis du cercle, sans aucun chiffre, se lit d'un coup d'œil ;
  - comment se lit « les réponses d'hier » le soir, entre 18h et minuit.
