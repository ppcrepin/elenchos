# L'essai de la suppression et les notes pour Apple, appliqués : le rapport de l'auteur

*Recopié par l'orchestrateur, d'après le rapport de l'auteur du 25 décembre 2026.*

*25 décembre 2026, tard le soir. Les trois avis sont appliqués ensemble ; le rapport de Cohérence prime là où il corrige les deux autres. Les sept choix de l'équipe sont appliqués tels que donnés. Rien n'est commité. Rien n'est relu par le Vérificateur. Complété le même soir, à la demande de l'orchestrateur : voir « Alignements finis ».*

## Ce qui a changé, fichier par fichier

### `docs/etape-6/pas-a-pas-app-store.md` (le guide)

- **Le déroulé** : la ligne du soir passe à « à partir de 18h30 », avec « Quitter » puis « Tout effacer », filmés, et 45 minutes au lieu de 40 (UX 2.4).
- **1.3** : la phrase d'UX ajoutée après « Moi › ⚙ Réglages » : regarder sans toucher, ni « Quitter » ni « Tout effacer ».
- **3.2** :
  - geste 1 : « après 18h » devient « le soir, après 18h30 » (Cohérence, écart 11) ;
  - geste 2 : l'ajout d'UX est **placé au premier toucher**, et non après le second comme UX le proposait. Le risque de toucher « Quitter » est au premier « Me déconnecter » ; le texte dit donc : si l'écran dit « Quitter … ? », Annuler, puis recommencer ; sinon, « Te déconnecter ? », puis « Me déconnecter ». Le fond d'UX est gardé, seul l'ordre change.
- **L'encadré du danger** : celui d'UX, corrigé par Cohérence (écart 1). « Quitter » seulement en 3.5 ; « Tout effacer » en 3.5, puis en 3.6 si un iPad ; trois lignes de contrôle ; « votre père resterait seul » disparaît.
- **3.4** : titre « À partir de 18h30 », et une phrase : la révélation est là dès 18h, mais on commence à 18h30, par prudence.
- **3.5, récrit** : le texte d'UX (2.1), avec deux corrections de Cohérence :
  - le titre suit l'écart 10 : « l'essai d'avant l'envoi » ;
  - la première phrase ne dit plus qu'Apple « exige » l'effacement après le dernier cercle. Elle dit qu'Apple demande qu'on trouve sans peine où effacer son compte, et que le relecteur le cherchera après avoir quitté.
- **3.6** (écart 1) :
  - geste 4 a son propre contrôle : trois lignes ; « ne touchez pas Quitter » ; l'écran « Tout effacer ? » parle de « tes cercles », c'est normal, mais jamais d'Apple ;
  - geste 3 : « votre pseudo » devient « le même pseudo qu'en 3.3, jamais le vôtre ». Sans ce changement, le contrôle du pseudo au geste 4 pouvait se lire à l'envers.
- **3.8** : « Les vidéos sur votre PC », quatre vidéos (3.3, 3.4, 3.5). Geste 3 : « si la page le permet », pour rester juste sans champ « Pièce jointe » (écart 12).
- **4.5 i** :
  - l'avertissement en tête : les notes du jeu complet, en deux versions ; A est la cible ; le message de 1.9 dit laquelle coller, et donne B en entier s'il le faut. Puis le choix 3, dit au porteur sans jargon : « Les deux valent sans la connexion par e-mail et sans la raison écrite par le joueur », à reprendre sinon ;
  - le texte A, en entier ; `{contact}` n'est plus à poser qu'une fois ;
  - « Quatre phrases qui dépendent du jour de l'envoi » : les trois d'avant, plus celle de la vidéo (J2), à retirer si les vidéos ne sont pas jointes ;
  - la taille : 4 000 octets, d'après l'aide d'Apple, et « un peu plus de 3 900 » pour A comme pour B. « De mémoire ▲ » part. Une consigne s'ajoute : si Apple dit « trop long », ne rien couper, nous écrire ;
  - « Pièce jointe » : l'ordre complet, puis **le repli de Juridique** (le parcours, puis « Quitter » et « Tout effacer »), et la condition gardée visible : ce champ n'est pas dans l'aide d'Apple ; sans lui, rien n'est joint, et la phrase de la vidéo part des notes.
- **4.6** : « les notes, texte A ou B comme le dit le message de 1.9 » et la formule d'UX, « les vidéos jointes que l'équipe vous a indiquées ».
- **Hors de la liste, à la fin du guide** : une ligne dans « Renvois », parce que le corps ne cite aucun code (D-143, D-117 point 4 d, D-121 point 1, D-111, D-102 point 2, D-125), et une ligne dans « Historique des relectures ». Le corps du guide ne contient toujours aucun code de décision (vérifié par recherche).

### `docs/etape-6/chemin-app-store.md`

- **Partie 1, lundi** :
  - le matin : les deux noms de réglage d'Apple (`APPLE_ID_CLE_CONNEXION`, `APPLE_CLE_CONNEXION`) entrent dans les mots demandés ; le porteur répond par oui ou par non (choix 7, écart 13). Lire `cree_le` prouve aussi la livraison du fichier sur l'iPhone (J5) ;
  - la vérification de l'équipe : Back-end constate que la réparation est dans la version d'où Scalingo installe ; le message « tout est prêt » dit A ou B (écart 6) ;
  - le soir : la ligne d'UX (2.5), à partir de 18h30, 45 minutes ;
  - **l'ordre avec l'essai de l'alerte** (écart 11) : l'alerte vient ensuite, jamais pendant la vidéo. Son message va aux appareils du compte du porteur, et l'iPhone n'y revient qu'en 3.7.
- **3.2** : la proposition devient « retenue, écrite dans le guide (3.5) », avec les quatre ajouts d'UX (le contrôle avant de filmer, la quatrième vidéo, la preuve, 18h30) et cinq minutes au lieu de trois. Elle dit aussi ce que l'essai ne prouve pas (le retrait chez Apple, la trace du départ dans le fichier sur l'iPhone, la facilité à trouver le chemin), le risque de 2 à 4 jours, et la parade des Logs.
- **3.3** : « Où on en est » mis à jour (réparation relue, part le dimanche 27). La version B y est décrite, et **le texte dit qu'elle remplace l'ancienne consigne** (« n'invitent plus à quitter… »), avec son coût et « envoyer avec B se décide, et s'inscrit au journal » (écart 5). Il dit aussi qui vérifie, et où (écart 6). « within » devient « after » dans la phrase citée.
- **3.4, récrit** : les notes A et B, où elles vivent, l'en-tête du choix 3, la place (octets recomptés), le désaccord sur J3 attribué, et la nuance de l'écart 8 (« le mot candidate ne vient que de la ligne rouge ; la phrase reste »).
- **Partie 6, geste 11** : le texte d'UX, « à partir de 18h30 », 45 minutes.
- **Renvois** : une ligne ajoutée (D-143 et les trois rapports). Le corps reste sans code.

### `docs/etape-6/sortie/juridique.md`, partie 5 (la référence des notes)

- Une note datée en tête : par délégation, D-143. Elle dit que cette partie est la référence et nomme ses trois copies.
- **5.1, version A** : l'en-tête « Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon » ; sa condition (0022 en ligne) ; le contrôle ; la taille ; le texte.
- **5.2, version B** : le même en-tête ; les deux phrases qui changent ; « B remplace la consigne du chemin 3.3 » ; son coût ; « se décide, et s'inscrit ».
- **5.3, les cas à prévoir** : la vidéo non jointe ou le champ absent ; le lien plus long ; la voie e-mail ou la raison écrite.
- **5.4, les remarques** : « Rien de faux », avec les nouvelles sources (« after », la fenêtre d'Apple, « at once », l'étape 5). Puis J3 sans « revocation », « voted on by », la nuance de l'écart 8, et les remarques d'avant, toujours valables, mises au présent (Créer mon cercle, Google, Signaler un problème, l'iPad, « Open in Elenchos »). Enfin la liste de ce qui est retiré pour la place.
- Le ▲ qui était dans le texte, après « Open in Elenchos », n'y est plus. Les quatre copies sont donc identiques ; la remarque garde le doute.

### `docs/etape-6/mots-jeu-entier.md`, 11.2

- Une note datée : alignée mot pour mot sur la référence. L'en-tête du choix 3.
- Le texte A, puis la version B en deux phrases.
- Les remarques sont mises à jour :
  - la phrase sur Google à choisir part ; « eight tensions » devient une remarque sur le nombre non dit ;
  - la nuance de l'écart 8 rejoint la remarque sur la ligne rouge ;
  - J3 est expliqué.
- Les deux phrases [e-mail] sont **gardées en remarque**, comme matière si la voie e-mail est allumée (« à reprendre sinon »), avec leur poids.

### `docs/etape-6/sortie/etape3-relecture-apple.md`, vers la l. 178

- Le texte C du message devient la version A, mot pour mot, en citation.
- Une phrase datée en tête de la partie 2 dit que le texte C est désormais la version A, renvoie à la référence pour B, et rappelle le choix 3. Elle dit aussi que le reste de la partie 2 (taille, tableau) décrit l'état du 23 décembre. Sans elle, la partie 2 contredirait le texte C, puisqu'elle dit par exemple que la phrase de l'iPad est retirée.

### `docs/decisions.md`

- **D-143** est ajoutée après D-142, avant « Points ouverts du §11 », comme les entrées précédentes. Aucune autre entrée n'est modifiée : le diff ne contient que des ajouts.
- Titre de statut : « Décidé par délégation (D-102 point 1), 25 décembre 2026, renversable ».
- Contenu :
  - l'essai sur le vrai iPhone, qui modifie la lettre de D-117 point 4 ; ce qui n'est pas essayé ; le risque de 2 à 4 jours ; les exclusions ; 18h30 comme prudence ; l'ordre avec l'alerte ;
  - J1 à J5, avec le désaccord sur J3 attribué (UX, Juridique, Cohérence) et la phrase retenue ;
  - les notes A et B et leurs conditions, dont l'en-tête, le contrôle de 0022, B qui remplace la consigne du chemin 3.3, l'étape 5 et « or a candidate » ;
  - un constat qui ne modifie rien : la marque de 0022 absente du fichier (Juridique, partie 3) ;
  - ce que l'entrée touche, et ce qui tient ;
  - la ligne due au porteur après coup ;
  - une liste « À aligner ».

## Les octets des notes A et B

| Texte | Octets, lien et adresse posés | Signes | Si chaque saut de ligne compte 2 | Marge | Lien le plus long qui tient |
|---|---|---|---|---|---|
| A | **3 927** | 3 907 | 3 945 | 73 (55) | 169 signes (151) |
| B | **3 944** | 3 924 | 3 962 | 56 (38) | 152 signes (134) |
| A sans la phrase de la vidéo | 3 865 | 3 845 | 3 883 | 135 (117) | — |
| B sans la phrase de la vidéo | 3 882 | 3 862 | 3 900 | 118 (100) | — |

Ces chiffres sont ceux d'après « first » (un octet de plus que « then »), recomptés par le script.

**Méthode.**
- Le texte A est écrit une fois dans un fichier du scratchpad (`suppression-notes/notes-A.txt`), sans saut de ligne final. B en est tiré par remplacement exact des deux phrases (`notes-B.txt`).
- Un script Python remplace `{REVIEW_LINK}` par 96 signes et `{contact}` par 28 (une seule fois dans A et B), puis compte les octets en UTF-8. Les 96 et 28 signes sont les longueurs de Juridique et de l'auteur du chemin : je ne les ai pas mesurées.
- Les signes de plus d'un octet : 8 lettres accentuées (é, è : 2 octets) et 6 « › » (3 octets). 18 sauts de ligne, comptés 1 octet, puis 2.
- **Contre-épreuve** : le même script, sur la version A de Juridique extraite de son avis, donne 3 911 octets et 3 891 signes. C'est exactement son compte. Sur la version resserrée du chemin, il donne 3 879, le compte de l'auteur.
- L'écart avec Juridique s'explique par deux phrases. La phrase de J3 retenue fait 102 octets avec « first » (101 avec « then »), contre 111, soit −9. L'étape 5 juste fait 137 octets, contre 112, soit +25.
- Les copies sont vérifiées par script, une seconde fois après « first » : les blocs du guide, de `sortie/juridique.md`, de `mots-jeu-entier.md` et d'`etape3-relecture-apple.md`, citation retirée, sont identiques octet pour octet à `notes-A.txt`.
- Les deux phrases de D-117 point 4 d sont présentes une fois chacune, à leur place, en A et en B.

## Ce que je n'ai pas pu appliquer, et pourquoi

*État du premier passage. Les points 1 à 4 sont repris dans « Alignements finis ».*

1. **Le guide de l'alerte** (`sortie/alerte-du-nettoyage.md`, partie 2, geste 6) : les deux noms de réglage d'Apple n'y sont pas ajoutés aux mots demandés. Le fichier n'est pas dans ma liste. Le chemin et D-143 le disent, et D-143 le met « à aligner ». Tant que ce guide n'est pas retouché, le porteur ne verra pas la question le lundi matin.
2. **Le chemin, partie 6** : le geste 7 ne porte pas les deux noms de réglage, et le geste 12 dit encore « après 18h30 », sans l'ordre écrit. Seul le geste 11 était demandé. L'ordre se lit par la numérotation (« dans l'ordre »), mais il serait plus sûr de l'écrire aussi au geste 12.
3. **Restent en l'état, hors de ma liste** :
   - l'en-tête du chemin, et sa limite 8 (« le texte des notes … n'a été relu par personne »), désormais inexacte ;
   - `sortie/juridique.md`, « Pour vous » (l. 49, « les trois vidéos ») ;
   - `sortie/fiche-app-store-technique.md`, partie 4 (l. 103, « les trois vidéos ») ;
   - `mots-jeu-entier.md`, partie 12 (l. 808, la parenthèse « computed from… », retirée des notes) et sa limite l. 848.
   « Pour vous », la fiche technique et la partie 12 de `mots-jeu-entier.md` sont dans la liste « À aligner » de D-143. L'en-tête et la limite 8 du chemin, et la limite de la l. 848, n'y sont pas.
4. **La version B en entier dans le guide** : je ne l'y ai pas mise. Le guide donne A. Si le message de 1.9 dit B, il donne le texte B en entier. Coller un bloc entier est plus sûr pour le porteur que remplacer deux phrases dans le champ d'Apple, et deux gros blocs anglais côte à côte risquaient la confusion. C'est un choix d'auteur, à confirmer.
5. **La phrase sur l'iPad sans iPad** : Cohérence rappelle qu'elle suppose l'essai de 3.6. Aucune décision ne dit quoi faire sans iPad. Je ne l'ai donc pas ajoutée aux phrases qui dépendent du jour, dans le guide. La remarque reste dans la référence.
6. **Le guide, 1.9** : pas touché, hors de la liste. Il dit déjà que le message de l'équipe dit « si une phrase des notes change ». 4.5 i précise A ou B.

## Alignements finis

*Fait à la demande de l'orchestrateur, avant la relecture du Vérificateur. Rien n'est commité.*

1. **La phrase d'Apple** : « With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. » (102 octets).
   - Elle est appliquée dans les quatre copies (guide 4.5 i, `sortie/juridique.md` 5.1, `mots-jeu-entier.md` 11.2, `etape3-relecture-apple.md` texte C), dans les deux textes de travail et dans D-143, point 2, J3.
   - D-143 dit pourquoi : dans le code, la fenêtre d'Apple s'ouvre avant l'effacement ; « then », après « It erases … at once », la laissait lire après.
   - Tous les chiffres sont recomptés et reportés : `sortie/juridique.md` 5.1 à 5.3, `mots-jeu-entier.md` 11.2, chemin 3.4, D-143 point 3. Le « un peu plus de 3 900 » du guide reste juste.
   - Le script confirme que les quatre copies sont identiques octet pour octet à `notes-A.txt`. Les deux phrases de D-117 point 4 d sont en place en A et en B, et les deux phrases de B sont présentes dans la référence, dans `mots-jeu-entier.md` et dans D-143.
2. **`sortie/alerte-du-nettoyage.md`, partie 2, geste 6** : deux tirets ajoutés après ceux d'`ALERTE_PORTEUR`.
   - Ils disent de chercher `APPLE_ID_CLE_CONNEXION`, puis `APPLE_CLE_CONNEXION`, dans les mêmes lignes (juste au-dessus de la ligne `"pret"`, à la même minute). Ce sont deux noms de réglage, pas des secrets.
   - Le porteur écrit seulement « Clés Apple nommées : oui » ou « Clés Apple nommées : non ». Il ne touche pas à ces deux réglages.
   - Une ligne de renvoi est ajoutée (D-143, J4 ; `cleApple` dans `config.ts` ; D-048, D-140 point 1). L'historique gagne une ligne datée, sous la ligne de relecture du 25 décembre. Le corps reste sans code.
3. **Le chemin** :
   - le geste 7 nomme les deux réglages, avec une réponse par oui ou par non ;
   - le geste 12 vient « après le geste 11 » : seulement après la vidéo, une fois revenu dans votre compte, parce que le message va aux appareils de votre compte ;
   - l'en-tête dit la mise à jour du soir et ce qu'elle touche, sans code ;
   - la limite 8 dit que les notes A et B viennent de la version resserrée, relue par Juridique et Cohérence, puis corrigée, et que le Vérificateur ne les a pas relues, ni personne dont l'anglais est la langue.
4. **Quatre vidéos, « si la page le permet »** :
   - `sortie/juridique.md`, l. 49 : les quatre vidéos, dans l'ordre, avec un renvoi au guide 3.8. La même ligne dit aussi « version A ou B, comme l'équipe vous le dit » : sans cela, « les notes de la partie 5 » ne disait plus laquelle coller ;
   - `sortie/fiche-app-store-technique.md`, partie 4, l. 103 : la même chose, avec l'ordre, la règle de la suppression du compte, et le renvoi au repli du guide 4.5 i.
5. **`mots-jeu-entier.md`** :
   - l. 808 : « computed from… » n'est plus à reporter dans les notes ; « Qui, durée, droits » la garde ;
   - l. 848 : la partie 11.2 a eu la passe de Juridique puis celle de Cohérence, et elle est alignée sur la référence. Le Vérificateur ne l'a pas relue. Le reste de la partie 11 n'a toujours pas eu de vraie passe de Juridique.
6. **D-143, « À aligner »** : ce qui est fait est retiré. La liste des fichiers appliqués, en tête de l'entrée, est complétée. Deux points restent, trouvés en vérifiant, hors des lignes demandées :
   - `sortie/fiche-app-store-technique.md`, partie 5, point 4 : « Les trois vidéos (le parcours en deux parties, puis la révélation) se joignent aux notes » ;
   - `sortie/juridique.md`, « Limites et doutes », risque 2 : « trois vidéos en tout ».
7. **La version B dans le guide** : choix gardé, dit dans D-143, point 3. Le guide ne donne en entier que A, et dit que B en change deux phrases ; le message de 1.9 dit lequel coller et donne B en entier s'il le faut.

## Limites

1. **Rien n'est vu sur un iPhone.** Les mots du nouveau 3.5 sont ceux d'UX, lus dans le code. J'en ai revérifié l'essentiel dans `jeu/public/textes/reglages.js`, `cercles.js`, `compte.js` et `accueil.js` : « Pseudo », « Changer · Créer · Quitter », « Quitter {nom} ? », « Tu n'es plus dans aucun cercle. », « On ne sait pas si c'est effacé. », « Aucun compte Elenchos n'est lié à ce compte {voie}. ». La place des lignes à l'écran ne se lit pas dans ces fichiers.
2. **La phrase de J3** : levée. « then » devient « first », à la demande de l'orchestrateur : la fenêtre d'Apple vient avant l'effacement, comme dans le code (`toutEffacer`). L'écart à l'exemple de Cohérence est dit dans D-143.
3. **« Weekly » est ajouté à l'exemple de Cohérence** pour l'étape 5 (+7 octets) : rien d'autre, dans les notes, ne nomme ces titres. C'est un écart de mot à l'exemple, dit dans D-143.
4. **L'ordre de l'alerte après la vidéo est une déduction.** Je la tire du guide de l'alerte (« Essai envoyé à 1 appareil », « ce compte n'a aucun appareil ») et du guide 3.4 (le message de 18h « vient de ce compte-là »). Je ne l'ai pas vérifiée dans le code de l'envoi.
5. **La taille** : Apple ne dit pas comment il compte un saut de ligne. Dans le pire cas, B a 39 octets de marge avec un lien de 96 signes, mesure que je n'ai pas faite.
6. **Le contrôle de 0022** : qui (Back-end) et où (la version d'où Scalingo installe) sont nommés. Le geste exact n'est pas écrit : fichier présent sur la branche, ou mots des Logs du dimanche.
7. **Lecture partielle des sources.** De `docs/decisions.md`, je n'ai lu que l'en-tête, D-077, D-117 point 4 et D-139 à D-142. Je n'ai relu ni `docs/projet.md` ni `docs/vision.md`. C'est contraire à la règle commune.
8. **L'anglais des notes** n'est relu par personne dont c'est la langue. La limite 8 du chemin le dit désormais.
9. **Rien n'est passé par le Vérificateur.** C'est l'étape suivante du circuit, avant tout envoi au porteur, et la ligne de D-143 lui est due après coup.

**Fichiers modifiés** :
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/sortie/juridique.md`
- `docs/etape-6/mots-jeu-entier.md`
- `docs/etape-6/sortie/etape3-relecture-apple.md`
- `docs/decisions.md`
- `docs/etape-6/sortie/alerte-du-nettoyage.md`
- `docs/etape-6/sortie/fiche-app-store-technique.md`

**Fichiers de travail** :
- `(scratchpad de la session)/suppression-notes/notes-A.txt`
- `(scratchpad de la session)/suppression-notes/notes-B.txt`
- `(scratchpad de la session)/suppression-notes/notes-A-juridique.txt`
