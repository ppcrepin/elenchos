<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-186 : la relecture de Cohérence

**Verdict : compatible avec réserves.** Aucun bloquant. Sept corrections à faire avant de tenir l'entrée pour relue, cinq mineures.

Fichiers lus : `docs/decisions.md` (D-186, D-102, D-112, D-118, D-140 point 6, D-163, D-165, D-180, D-181, D-183, D-185) et les trois rapports `docs/etape-6/rapports/trois-retouches-apres-apple-frontend.md`, `-revue-de-code.md`, `-corrections-frontend.md`.

## Réponses aux quatre questions

**1. La lecture de 360 × 640 est-elle délégable ? Oui, sauf un mot : « plancher ».**
- Délégable, parce que C33 est plus strict que D-112 et ne crée aucune exception. D-112 point 3 ne réserve au porteur que les exceptions. D-102 point 3 ne la liste pas. Aucun mot d'écran ne change. Le coût tombe sur Contenu, pas sur le joueur.
- Précédents, tous par délégation : D-140 point 6 (« Applique D-112 point 2 » en 360 × 640, dit au porteur en une ligne), D-118 point 9 f, D-165 point 1 (« à mesurer, Chrome sur Android en 360 × 640 compris »).
- Non délégable : dire que Chrome a un plancher. Un plancher veut dire qu'en dessous le défilement est admis (c'est le sens du mot dans la précision du 24 décembre de D-112). Ce serait une exception, donc au porteur (D-112 point 3). Aucune décision ne fixe de plancher pour Chrome : D-112 point 1 nomme Chrome sans taille, et D-118 dit que sa « hauteur réelle à 360 de large n'est pas mesurée ». La question de D-118 point 6 g, sur deux états en 360 × 640, attend déjà le porteur. Voir A1.

**2. Chaque décision modifiée ou précisée est-elle dite ? Pas toutes.** Manquent : la ligne au porteur (D-102 point 1), la règle nouvelle pour Contenu, D-145 c et D-180 point 6 pour la capture 1, et le verbe « précise » pour D-118 est inexact. Voir A2 à A5.

**3. Les deux retouches du point 4 touchent-elles un mot servi pendant la relecture d'Apple ? Non, à une condition déjà écrite.**
- Le renommage ne change aucun mot : « En vrai » et « Et en vrai ? » restent identiques (revue, « Ce qui tient »).
- La coupe de lignes ne change aucun mot, mais elle change l'affichage de quatre écrans. La feuille de style est servie à Chrome dès une mise en ligne (revue, « Décisions antérieures touchées »).
- D-163 et D-102 point 2 tiennent donc seulement parce que rien ne part pendant la relecture. Le point 5 dit « fusionne après », ce qui suffit. Mais « sans effet sur le jeu » est trop large. Voir A5.

**4. Le texte se lit-il sans le code ? Pas partout.** Trois passages ne se lisent pas : « sans le mot de l'ancienne ligne du vote » (et c'est inexact), « Elle se lève… elle se garde… », et « crénage », jamais défini. Voir A1, A6, m1.

## Bloquant

Aucun.

## À corriger

**A1. « Plancher » pour Chrome, et la phrase « Elle se lève… ».**
- Livrable, point 2 : « **C33 en fait un plancher bloquant pour les textes d'entrée** […] Elle se lève si le porteur dit que Chrome n'a pas de plancher ; elle se garde si un texte refusé peut être coupé (D-112 point 2 : couper des mots). »
- Sources : D-112 point 1 (« sur l'iPhone comme dans Chrome sur Android ») ; D-118 (« dont la hauteur réelle à 360 de large n'est pas mesurée ») ; Front-end, Décisions touchées (« Un texte refusé se raccourcit (un nom, un groupe, une raison) ou ne sert pas à l'entrée »).
- Trois défauts :
  - « plancher » dit plus que ce que l'équipe peut décider ;
  - « Chrome n'a pas de plancher » se lit à l'envers : sans plancher, tout écran de Chrome doit tenir, ce qui durcit au lieu de lever ;
  - « couper des mots » de D-112 point 2 vise les mots d'écran (UX), pas le lot. Front-end écarte justement cette coupe, sur des mots validés (D-180, D-183).
- Correction : « **C33 en fait une taille contrôlée et bloquante pour les textes d'entrée, sur ce seul écran.** Ce n'est pas un plancher : D-186 ne dit pas qu'un écran de Chrome plus petit peut défiler, ce qui serait une exception à présenter au porteur (D-112 point 3). Conséquence : un texte qui tient sur l'iPhone SE peut être refusé pour Chrome. Un texte refusé se raccourcit dans le lot (Contenu, avec la vérification de fidélité, D-071) ou ne sert pas à l'entrée ; les mots d'écran validés (D-180, D-183) ne sont pas coupés pour lui. Le contrôle en 360 × 640 se retire si le porteur dit que la taille de l'iPhone SE vaut aussi pour Chrome. »

**A2. La ligne au porteur manque.**
- Source : D-102 point 1 (« dite au porteur après coup, en une ligne ») ; revue, A6 (« dite au porteur en une ligne ») ; D-185 l'écrit, D-186 non.
- Correction, à ajouter au point 5 : « Dit au porteur en une ligne (D-102 point 1), mots à relire par UX : "Un texte d'entrée trop long pour le plus petit écran est maintenant refusé avant d'arriver dans le jeu. Nous vérifions aussi une taille courante sous Android, un peu plus petite que celle que vous aviez fixée. Vous pouvez revenir dessus." »

**A3. La règle nouvelle pour Contenu n'est pas dite.**
- Sources : Front-end (« c'est une règle nouvelle pour Contenu ») ; revue (« FORMAT.md, partie 7 : un contrôle bloquant de plus pour Contenu »).
- Correction, à ajouter au point 1 : « C'est un contrôle de plus pour Contenu (`FORMAT.md`, partie 7 : 33 contrôles), qui ne vise que les textes d'entrée, jamais un texte du jour. »

**A4. « Précise la lecture notée sous D-118 » : verbe inexact.**
- Source, D-118 : « "360 × 640 est sous le minimum de D-112" est une lecture de l'équipe, pas un fait ». Cette lecture dispensait de tenir en 360 × 640. C33 fait l'inverse.
- Correction : « (ne suit pas, pour ce seul écran, la lecture notée sous D-118 ; suit D-140 point 6, D-118 point 9 f et D-165 point 1, qui traitent déjà 360 × 640 comme un cas à tenir) ». Cela donne aussi ses sources à « plusieurs mesures de l'équipe ».

**A5. Point 4, « sans effet sur le jeu » : trop large, et la capture 1 n'est pas dite.**
- Sources : Front-end, partie 3 (quatre écrans : Répondre 2.3, le texte du défi 1.2, la fiche 5.4, la feuille « Relire ») et Limites (« La capture 1 de l'App Store […] ne serait plus identique à celle que la Direction artistique a validée […] il lui faudra un nouveau regard ») ; D-145 c, D-180 point 6.
- Correction : « deux retouches qui ne changent ni une règle ni un mot à l'écran ». Et ajouter : « La coupe change où les lignes du résumé se coupent, sur quatre écrans (Répondre, le texte du défi, la fiche, la feuille "Relire"). Si la capture 1 de l'App Store est refaite après ce changement, elle repasse devant la Direction artistique (touche D-145 c et D-180 point 6). Rien n'en est servi pendant la relecture d'Apple (D-163, D-102 point 2). »

**A6. « sans le mot de l'ancienne ligne du vote » : inexact et illisible.**
- Sources : Front-end, partie 2 (`etLAssemblee`, `lAssemblee`) ; D-180 point 7 (« "L'Assemblée", "Et l'Assemblée ?" ») ; D-180 point 2 et D-183 point 1 : la ligne du vote, elle, gagne « à l'Assemblée nationale ».
- Le mot vient de l'ancien titre de 18h et de l'ancienne étiquette, pas de la ligne du vote.
- Correction : « deux noms internes du code portaient encore "Assemblée", reste de l'ancien titre de 18h et de l'ancienne étiquette (D-180 point 7) ; ils sont renommés. Les mots à l'écran, "Et en vrai ?" et "En vrai", ne changent pas. »

**A7. Trois limites des sources manquent au point 5, et « les deux plus petits écrans » est inexact.**
- Livrable, point 1 : « sur l'un des deux plus petits écrans ». Le plus petit iPhone est en 320 × 568 (D-112, précision du 24 décembre).
- Correction du point 1 : « sur l'une des deux tailles contrôlées ».
- À ajouter au point 5 :
  - « C33 ne regarde pas 320 × 568 : le défilement de secours y reste (D-112, précision du 24 décembre). »
  - « Dans un onglet de Chrome, la barre d'adresse laisse moins de 640 px (environ 560, d'après la revue, non mesuré) : C33 ne le voit pas. »
  - « Un pseudo de 24 signes en lettres très larges peut prendre trois lignes ; le calcul en suppose deux. » Ce cas borne le « compte large » du point 1.
  - « Les corrections (`9c2f4fd6`) n'ont pas repassé la revue de code, qui a lu `6107cb24` ; aucun test avec base n'a tourné. À faire avant la fusion (D-102 point 2). » Je n'ai trouvé aucun second rapport de revue.

## Mineur

- **m1.** « crénage » : ajouter « (l'écart propre à certaines paires de lettres) ». « WebKit » et « Chromium » : « le moteur de l'iPhone », « celui de Chrome ».
- **m2.** Point 1, « 21 px » : la source dit 21,4 px. Préciser « (troisième texte d'entrée, en 360 × 640, réserve et pseudo long compris) ».
- **m3.** Point 5 : D-181 point 6 parle d'une version qui part, pas d'une fusion. Citer aussi D-102 point 2 et D-163. Ajouter « (D-126 point 5 e ne joue pas) » après « aucun calcul du portrait touché », comme D-164 et D-165.
- **m4.** Note finale : l'ordre ne correspond pas (réserve = A2, pseudo long = A1, crénage = A5). Et la lecture de 360 × 640 est nommée d'abord par Front-end (ses Limites), puis par la revue (A6).
- **m5.** Point 3 : ajouter que les 4 px sont l'estimation de la revue (0,2 à 3 px d'écart possible), pour que « pas mesurée » ait sa source.

## Ce qui est fidèle

- Point 1 : le contrôle, les deux tailles, la zone sûre, le pseudo de 24 signes, la réserve de 4 px, le constat sans valeur du texte.
- Point 2 : la citation de D-112 point 1 et celle de D-118.
- Point 3, mot pour mot avec les corrections de Front-end.
- Point 4 : la vérification sur un iPhone sous iOS 26 avant la fabrication (revue M6, corrections M6).
- Point 5 : la raison écrite non couverte (D-165 ; Front-end, Limites) ; aucune migration.
- Vocabulaire : « raison », « texte d'entrée », « invitant » sont ceux du journal (D-114, D-142, D-165). Rien à signaler.
- Aucune contradiction interne hors A1. Aucun statut du document de projet n'est en cause.

## Décisions antérieures touchées

D-112 point 1 (appliquée, rendue plus stricte pour un écran) ; D-118, ligne sur 360 × 640 (non suivie pour cet écran) ; D-145 c et D-180 point 6 (la capture 1, si elle est refaite) ; `FORMAT.md` partie 7 (un contrôle de plus). Tiennent : D-112 points 2 et 3, D-163, D-102 points 2 et 3, D-165, D-180 et D-183 pour les mots, D-126 point 5 e.

## Limites

- **Lecture partielle.** En 15 minutes, je n'ai pas relu `docs/projet.md`, `docs/produit.md`, `docs/vision.md` ni le journal en entier. Les lignes rouges du §9 ne sont pas passées une par une. L'entrée est technique et je n'y vois rien qui les touche, mais ce n'est pas vérifié.
- **Plancher de Chrome.** « Aucune décision ne fixe de plancher pour Chrome » repose sur une recherche par mots (« plancher », « 360 × 640 », « barre d'adresse », « hauteur réelle »), pas sur une lecture complète du journal.
- **Rien n'a tourné.** Je n'ai ouvert ni le code, ni `FORMAT.md` (sous `jeu/textes/`, interdit). Les chiffres (21,4 px, 266 et 263 px, iOS 26) sont ceux des rapports, non revérifiés.
- **Dates.** L'entrée et ses rapports sont datés du 28 décembre ; mon horloge dit le 27 en temps universel. C'est compatible avec l'heure de Paris tard le soir, non vérifié.
- **La ligne au porteur (A2)** est un brouillon de Cohérence : ses mots reviennent à UX. Le porteur comprend-il « une taille courante sous Android » ? À voir avec lui.
- **À tester sur de vrais appareils**, comme la revue le demande : l'écran 1.6 sur un iPhone SE avec un pseudo de 20 signes et plus ; la hauteur visible d'un onglet de Chrome sur un téléphone de 360 de large.
