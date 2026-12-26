<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : le plan de construction

## En bref

- **La réponse ne change pas.** Elle reste chiffrée avec la raison « aucune » (rang 0). La phrase vit à part, dans deux tables nouvelles : une marque sans texte, et la phrase chiffrée. Le calcul du portrait n'est pas touché (partie 3).
- **Un point n'est pas un choix de jeu : il faut l'empêcher.** Aujourd'hui, la révélation peut échanger les auteurs de deux cartes identiques servies ensemble (R4, `redistribuer`). Avec une phrase écrite, elle pourrait afficher « C'était Hugo. » sous la phrase d'Inès. Une réponse avec raison écrite ne doit donc jamais être échangeable. Le reste (jumeau, hasard) revient à Game design, comme le prévoit D-142.
- **Tout passe par le serveur.** Il n'envoie la phrase des autres que dans deux réponses : la carte à deviner et la révélation, avec « Revoir ». Il ne l'envoie jamais à une application trop ancienne, ni à qui a masqué son auteur. La base tient la même fenêtre : un proche ne lit la phrase que de 18h le jour J à 18h le jour J+2.
- **Un interrupteur** (`éteint`, `démonstration`, `allumé`) permet de couper l'écriture et l'affichage sans nouvelle version. Il permet aussi de n'allumer la fonction que pour le cercle de démonstration pendant l'examen d'Apple.
- **« Effacé pour de bon » doit tenir aussi après une restauration.** Il faut donc un journal des retraits, rejoué comme les départs. Le brief ne le demandait pas, mais sans lui, une sauvegarde restaurée ferait revenir une phrase retirée.
- **Environ 70 % du travail peut se faire avant l'avis**, sur une branche, sans rien mettre en ligne. Ce que l'avis peut changer se résume à quelques constantes, à une table conditionnelle et aux mots publiés. Cela s'écarte de la lettre de D-142 (« avant de construire ») : une question au porteur est proposée en fin de partie 5.
- Coût d'hébergement en plus : 0 €. Construction : 8 à 11 jours de travail d'agents, relectures comprises, en ordre de grandeur.

---

## 1. Les données

### 1.1 Deux choix de structure

- **La phrase n'entre pas dans `reponse`.** Le chiffré de `reponse` a une longueur fixe de 31 octets, fixée par une migration déjà en ligne (0001). La phrase va dans une table liée à la réponse : quand la réponse est effacée, la phrase part avec elle.
- **La marque et la phrase sont deux tables.** La marque dit « cette réponse avait une raison écrite », sans le texte. Elle reste lisible aussi longtemps que la réponse, pour que les verdicts recalculés plus tard (titres, « ses surprises », le fichier « Emporter mes données ») restent les mêmes. La phrase, elle, a une fenêtre de lecture plus courte. Une seule table ne le permet pas : la base cloisonne ligne par ligne, pas colonne par colonne avec une durée.
- **Une fuite assumée, dite franchement.** Quelqu'un qui lirait la base brute verrait qu'une réponse porte une marque, donc que sa raison est « aucune ». La position reste chiffrée. Le cacher demanderait une ligne de bourrage pour chaque réponse : c'est disproportionné.

### 1.2 La migration (0023, ou le numéro que le gardien fixe à la fusion)

La mise à jour pour l'e-mail vise la même fin janvier (D-147) et peut prendre 0023 avant elle. Le gardien des numéros tranche à la fusion (`jeu/src/base/LISEZMOI.md`).

**`regles_ecrite`**, sans donnée de joueur. Ce sont les versions du texte affiché sous le champ, comme `carte_accord`.
| Colonne | Forme | Rôle |
|---|---|---|
| `version` | entier court, clé, > 0 | la version du texte montré sous le champ |
| `empreinte` | SHA-256 en hexadécimal | le texte exact. Rangée au démarrage par le propriétaire, comme la carte d'accord |

**`raison_ecrite`**, la marque, sans texte.
| Colonne | Forme | Rôle |
|---|---|---|
| `joueur_id`, `texte_id` | clé ; clé étrangère vers `reponse`, effacement en cascade | une marque par réponse |
| `regles_version` | vers `regles_ecrite` | la preuve de l'accord donné en écrivant (RGPD, art. 7.1) |
| `retiree_le` | date, vide sinon | le jour du retrait |
| `retrait_vu` | booléen, faux par défaut | l'auteur a vu l'annonce du retrait |

- Contrôles : `retrait_vu` vrai seulement si `retiree_le` est rempli.
- Déclencheurs, avec des refus « EL… » à message fixe :
  - la réponse doit être un texte du jour, jamais un texte d'entrée (D-006) ;
  - la réponse doit être née dans la même transaction. C'est un filet pour la règle 7 : on n'ajoute pas une phrase après coup ;
  - aucune suspension en cours ;
  - en modification, sens unique : `retiree_le` passe une seule fois de vide à une date, `retrait_vu` de faux à vrai. Tout autre changement est refusé.
- La base ne peut pas vérifier que la raison chiffrée vaut « aucune ». C'est le programme qui le tient.
- Lecture (module du jeu) : le joueur lui-même, et ses proches selon la règle de `reponse_jeu_lecture` (texte fermé).
- Écriture : l'insertion par le joueur lui-même ; `retrait_vu` par lui seul (droit sur cette colonne) ; `retiree_le` par la fonction de retrait seule.

**`raison_ecrite_texte`**, la phrase.
| Colonne | Forme | Rôle |
|---|---|---|
| `joueur_id`, `texte_id` | clé ; clé étrangère vers `raison_ecrite`, en cascade | |
| `chiffre` | 351 octets, longueur contrôlée | la phrase chiffrée (1.3) |

- Elle n'est jamais modifiée. Elle est effacée par le retrait, par la cascade, ou par le ménage si la garde est raccourcie (1.4).
- Lecture : l'auteur toujours. Un proche, seulement de `fin_du_jour_de_jeu(J)` à `fin_du_jour_de_jeu(J+2)`, où J est le jour du texte dans `calendrier`, jugé avec `instant_du_jeu()`. Exemple : un texte du lundi se lit du lundi 18h au mercredi 18h.

**`ecrite_masquee`**, pour « Ne plus voir les raisons écrites de… ».
- `joueur_id` : celui qui ne veut plus voir. `auteur_id` : la personne masquée. Les deux renvoient à `joueur`, en cascade.
- Clé sur les deux colonnes ; les deux doivent être différentes ; un index sur `auteur_id`, pour la cascade.
- Lecture et écriture : celui qui masque, seulement. L'auteur ne voit jamais la ligne.
- On masque une personne, pas une place : son pseudo et sa phrase sont les mêmes dans tous les cercles (P-03 a).

**`ecrites_cachees`**, pour « Ne pas afficher les raisons écrites » : `joueur_id`, clé, en cascade. Même forme que `message_coupe`.

**`ecriture_suspendue`** : `joueur_id`, clé, en cascade ; `jusqu_au`, une date. Elle est écrite par la fonction de retrait seule et lue par le joueur lui-même.

**`retrait_ecrite`**, le journal des retraits.
- `joueur_id` (en cascade), `texte_id`, `retiree_le`. Clé sur `joueur_id` et `texte_id` ; un index sur `retiree_le`, pour le ménage.
- Écrit par la fonction de retrait.
- Lu par cette fonction pour compter les retraits, par le propriétaire avant une restauration, et par le joueur pour son fichier, ses seules lignes, comme `depart`.

**La fonction de retrait** (`cloison_retirer_ecrite`, construite comme les fonctions « cloison »), en une transaction :
1. Elle vérifie que la carte appartient à une manche dont le devineur est le joueur déclaré. Le cloisonnement montre aussi les cartes des autres devineurs du cercle : ce contrôle est indispensable.
2. Elle vérifie que la fenêtre est ouverte (J à J+2).
3. Elle prend un verrou sur l'auteur.
4. Elle efface la phrase et date la marque.
5. Elle écrit le journal, compte les retraits et pose la suspension s'il le faut.

Elle rend `retiree`, `deja_retiree` ou `introuvable`. Rejouée, elle n'a pas d'effet : deux signalements simultanés font un seul retrait.

**Aussi dans la migration :**
- la fonction de naissance du cercle de démonstration est remplacée, pour qu'un joueur inventé ait une phrase (2.9) ;
- les droits de chaque rôle (`roles.ts`) ;
- la carte des données (`carte.ts`, le test la compare à la base) ;
- `COLONNES_JOUEUR` (`effacement.ts`), dont `ecrite_masquee.auteur_id`.

### 1.3 Le chiffrement

- La phrase est normalisée (1.6), puis encodée en UTF-8 : 320 octets au plus.
- Elle est bourrée à 322 octets : 2 octets de longueur, la phrase, puis des zéros. La longueur stockée ne dit donc rien de la phrase.
- Le chiffrement suit la forme de `crypto.ts` : AES-256-GCM, version de clé 1, 12 octets d'IV, 16 octets d'étiquette. Total : 351 octets, toujours.
- Les données associées valent `elenchos-jeu:ecrite:{joueur}:{texte}`. Recopiée sur une autre ligne, la phrase ne s'ouvre pas.
- Clé : `CLE_REPONSES`. Le porteur n'a toujours qu'une clé à garder hors ligne, et le témoin (0005) la couvre déjà. Une clé à part ajouterait un secret à garder sans gain réel.

### 1.4 La durée de garde et l'effacement

| Donnée | Lue par d'autres | Gardée | Effacée |
|---|---|---|---|
| La phrase | ses proches, de 18h J à 18h J+2 (48 heures) | pour l'auteur, tant que son compte existe (Juridique 2.1, repris par D-142) | « Tout effacer » ; effacement du compte, à 12 mois compris ; retrait. **Une constante** permet de l'effacer à 18h J+2 si l'avis le demande |
| La marque | ses proches, comme la réponse | comme la réponse | avec la réponse |
| Le journal des retraits | personne | la fenêtre de compte des trois retraits, et au moins la plus longue rotation des sauvegardes plus 5 jours | ménage ; « Tout effacer » |
| La suspension | personne | jusqu'à `jusqu_au` | ménage, le lendemain |
| Les masquages, « ne pas afficher » | personne | tant que les deux comptes existent, ou jusqu'à ce que le joueur les lève | cascade ; le geste du joueur |
| Les sauvegardes | — | jusqu'à leur rotation (limite déjà connue, P-32) | rotation |

- **« Quitter un cercle »** : sa carte part avec lui (clé étrangère existante), donc ce cercle ne lit plus la phrase. Elle reste lue dans ses autres cercles et gardée pour lui, comme sa réponse. Juridique écrivait « effacée quand son auteur quitte le cercle » : c'est impossible à la lettre quand il a plusieurs cercles. À confirmer par Juridique. Effacer au départ du dernier cercle serait un petit ajout.
- **Un invité sans compte** ne peut pas écrire : la route exige un compte, et il n'y a pas de champ sur les textes d'entrée. Le cas « 7 jours » de Juridique ne se présente pas.
- **Le ménage** reçoit deux lignes : les suspensions échues et le journal purgé. Une troisième ligne, la phrase après la fenêtre, est prête mais éteinte.

### 1.5 « Emporter mes données »

Le fichier ajoute, sur chaque réponse concernée :
- la phrase en clair, ou « retirée le … » ;
- la version des règles acceptée.

Puis, à part : ses retraits (dates et textes), la fin de sa suspension, les pseudos qu'il a masqués et son choix « ne pas afficher ».

- Jamais la phrase d'un autre, jamais qui a signalé : ce n'est pas gardé.
- Les pseudos masqués sont une donnée de tiers, que le joueur voit déjà dans son cercle. Juridique doit le confirmer.
- Le test `fuite-export` s'étend à ces champs.

### 1.6 La règle « 80 signes, une ligne, sans lien »

- **Un signe = un graphème** (ce que l'œil compte comme un caractère), compté par `Intl.Segmenter`, après normalisation NFC. Un « é » tapé de deux façons compte 1 ; une famille en émoji compte 1. Une limite de 320 octets s'y ajoute : 80 émojis composés peuvent la dépasser.
- **Une seule définition** du compte, pour l'écran et le serveur : une même fonction si la construction le permet, sinon deux copies tenues par un test sur le même corpus.
- **Normalisation, une fois, côté serveur, avant le filtre et le chiffrement** :
  - les espaces du début et de la fin sont retirés, et plusieurs espaces deviennent un seul ;
  - une phrase vide après ce nettoyage vaut « aucune » sans phrase.
- **Refusés** :
  - tout retour à la ligne (`\n`, `\r`, U+2028, U+2029) et tout caractère de contrôle ;
  - les caractères invisibles qui servent à tromper un filtre (U+200B, U+2060, U+FEFF) ;
  - les inverseurs de sens d'écriture (U+061C, U+200E, U+200F, U+202A à U+202E, U+2066 à U+2069) ;
  - le joint d'émoji U+200D et le sélecteur U+FE0F restent permis.
- **« Sans lien »** : refus de `http`, `www`, `://`, de tout `mot.mot` de deux lettres ou plus après le point (ce qui couvre « exemple.fr »), de « @ », et d'une suite de 6 chiffres ou plus séparés au plus par un espace, un point ou un tiret (« 06 12 34 56 78 »). « Les 35 heures » et « 2027 » passent. Un « point fr » écrit en toutes lettres passe : c'est la limite d'un filtre sans IA (D-043 point 3).

---

## 2. Les routes et les règles du serveur

### 2.0 Deux portes avant tout

- **L'interrupteur `RAISON_ECRITE`** : `éteint` (par défaut), `démonstration` (seulement les cercles de démonstration), `allumé`.
  - Éteint, personne n'écrit, et toute carte s'affiche comme « aucune ». Rien n'est effacé : rallumé, les phrases encore dans leur fenêtre reviennent.
  - C'est un réglage : il se change par un redémarrage, jamais de 17h30 à 18h30.
- **La fabrication** : le serveur n'envoie une phrase et n'accepte le champ que d'une application dont l'en-tête `Elenchos-Fabrication` atteint le premier numéro qui sait signaler et masquer. Les pages web n'envoient pas cet en-tête : elles sont servies à jour. Une application plus ancienne voit « aucune », sans contenu écrit par des joueurs, donc sans exigence de la règle 1.2 d'Apple.

### 2.1 Écrire

- `POST /api/repondre` reçoit un champ facultatif `ecrite: { phrase, regles }`. `champsExacts` accepte les deux formes. La route d'entrée (`/api/entree/repondre`) refuse toujours ce champ.
- **Conditions** : raison « aucune » (sinon `requete_invalide`), compte, interrupteur et fabrication, pas de suspension. `regles` doit être la version en cours (sinon `regles_changees`, et l'écran recharge les règles).
- **Ordre** : normaliser, contrôler la longueur et les lignes, filtrer, puis seulement écrire la réponse, la marque et la phrase, dans la même transaction. Un refus n'écrit rien, pas même la réponse : le joueur corrige et renvoie. La règle 7 tient.
- **Erreurs nouvelles** (CONTRAT, partie 6) :
  - `ecrite_refusee`, avec un `motif` tiré d'une liste fermée (`longueur`, `lignes`, `lien`, `chiffres`, `mot`, `pseudo`) ;
  - `ecriture_suspendue` ;
  - `ecriture_fermee`.
  - La réponse ne renvoie jamais la phrase. Le journal ne l'écrit jamais.
- **Ce que l'écran apprend avant d'écrire** : la partie Répondre d'Aujourd'hui porte `ecriture`, qui vaut `ouverte` avec la version des règles, `suspendue` avec la date, ou `fermee`.
- **Réponse en retard** (18h00 à 18h10) : la phrase est acceptée et gardée pour l'auteur, mais jamais lue, puisqu'une réponse en retard n'est jamais servie à deviner. Game design et UX doivent le confirmer.

### 2.2 Lire le lendemain, sans nom

- `lireJournee` lit, en plus, les marques et les phrases des réponses déjà lues. Il le fait par clé, avec le cloisonnement, qui ne rend que la fenêtre.
- `CarteADeviner` gagne `ecrite`, qui vaut :
  - `{ phrase }` ;
  - `'masquee'` : le joueur a masqué l'auteur, ou ne veut aucune phrase ;
  - `'retiree'` ;
  - `null`.
- Ce champ n'existe que si la raison est « aucune ». La carte « qui et pourquoi » ne tire déjà que des raisons de 1 à 4 (`cartes.ts`, règle 9) : une phrase n'y va jamais.
- Masquages et choix « ne pas afficher » sont appliqués par le serveur, jamais par l'écran.
- Rien sur l'auteur, comme aujourd'hui.

### 2.3 Retourner avec le nom à 18h

- `CarteRevelee` gagne `id` (pour signaler) et `ecrite`, sous la même forme. `auteur` existe déjà.
- La même forme vaut pour « Revoir la révélation », jusqu'au 18h suivant.
- Après 18h J+2, la base ne rend plus la phrase : la carte s'affiche comme « aucune ».
- La fiche d'un texte et l'Historique ne montrent que la phrase du joueur lui-même. Aucun écran ne regroupe les phrases d'une personne (Juridique).

### 2.4 Signaler : retrait automatique, effacé pour de bon

- `POST /api/raison-ecrite/signaler { carte }`, depuis la carte à deviner ou la carte révélée. La route appelle la fonction de retrait (1.2).
- La phrase disparaît dans tous les cercles. La marque reste, avec `retiree_le`, pour que les verdicts restent les mêmes.
- Personne ne lit la phrase. Rien ne garde qui a signalé.
- La route est bornée par `limiteur.ts`, par exemple 20 signalements par jour et par joueur (proposé).
- **Après une restauration** :
  - le journal des retraits est lu au pas 1 (`lireLesJournaux`, étiqueté « retraits ») ;
  - il est rejoué après les départs (`rejouerLesRetraits`, à sens unique : il efface la phrase, date la marque, refait la ligne et la suspension) ;
  - `verifierLaRestauration` compte `retraitsRevenus`.
  - Les masquages et « ne pas afficher » entrent dans `lireLesChoix` et `rejouerLesChoix` : on ajoute ce qui manque, on ne retire jamais rien.

### 2.5 Trente jours sans écrire après trois retraits

- Trois constantes : `RETRAITS_AVANT_SUSPENSION = 3`, `JOURS_DE_SUSPENSION = 30`, et la fenêtre de compte.
- **La fenêtre n'est pas décidée.** Deux formes :
  - (a) à vie, remise à zéro après chaque suspension ;
  - (b) 90 jours glissants, remise à zéro après chaque suspension.
- Je recommande (b) pour une raison de données : elle permet de purger le journal à 90 jours ; (a) oblige à le garder aussi longtemps que le compte.
- Le choix revient à Game design, dont l'avis sur la suspension est déjà attendu (D-142 point 2).

### 2.6 « Ne plus voir les raisons écrites de… » et « Ne pas afficher les raisons écrites »

- `POST /api/raison-ecrite/masquer { membre, masquer }`. `membre` est un `IdMembre` de l'un des cercles du joueur, résolu en joueur par le serveur. La route marche dans les deux sens.
- `POST /api/reglages/raisons-ecrites { afficher }`.
- `GET /api/reglages` gagne `raisonsEcrites: { afficher, masquees }`, où `masquees` sont les visages des personnes masquées qui partagent encore un cercle avec le joueur.
- **Invariant testé** : les réponses envoyées à l'auteur ne changent en rien quand on le masque. Il ne peut pas le deviner.

### 2.7 Le filtre de mots, pseudos du cercle compris

- **Comparaison** sur la forme de `pseudoComparaison` (`src/regles/cercle.ts` : sans majuscules, sans accents, sans lettres imitées), mot entier par mot entier.
- **Pseudos** :
  - ceux de tous les membres de tous les cercles de l'auteur au moment d'écrire, puisque la phrase est lue partout ;
  - **son propre pseudo compris** : sinon la carte « sans nom » porterait son nom ;
  - les pseudos de plusieurs mots sont cherchés comme une suite de mots ;
  - les pseudos de moins de 3 signes sont ignorés : « A » ou « Jo » refuseraient des phrases ordinaires. C'est une limite dite franchement ;
  - une courte liste de mots courants (« moi », « toi »…) peut être exemptée. À la main d'UX.
- **Injures** : une liste en français, avec les substitutions courantes (0 pour o, 1 pour i, 3 pour e, 4 et @ pour a, 5 pour s), comparée mot par mot pour éviter de refuser « conseil » à cause de « con ».
  - La liste est un contenu : Contenu l'écrit, Juridique la relit. Elle vit dans le dépôt, qui est public ; on peut donc la lire pour la contourner. Accepté : c'est un minimum, pas une modération.
- **Ni la santé ni l'avis d'un proche ne peuvent être détectés** sans lire la phrase. C'est la consigne sous le champ qui les porte.
- Les membres arrivés après l'écriture et les pseudos changés ensuite ne sont pas recontrôlés.

### 2.8 L'auteur est prévenu du retrait

- `POST /api/vu` reçoit un objet `retrait_ecrite` (avec le texte), qui met `retrait_vu` à vrai. La ligne se montre une fois dans Aujourd'hui (mots : UX).
- La fiche du texte dit « retirée ». Pas de message poussé : un seul message par jour, à 18h (§2).

### 2.9 Le cercle de démonstration

- Le relecteur d'Apple doit voir la fonction. Un joueur inventé du cercle de démonstration écrit une phrase, que Contenu choisit neutre et valable pour tout texte. Signaler et masquer y marchent, sous le module de démonstration, sans suspension.
- L'interrupteur sur `démonstration` pendant l'examen montre la fonction au seul relecteur.

### 2.10 Le pic de 18h et les coûts

- **À 18h**, chaque ouverture de Deviner ajoute une lecture par clé, pour 9 proches au plus, et au plus 3 déchiffrements AES. Le coût est de l'ordre d'une fraction de milliseconde.
- **L'écriture** arrive surtout juste avant 18h ; le filtre tourne en mémoire, en moins d'une milliseconde.
- **Stockage**, en hypothèse : 1 000 joueurs, 30 % qui écrivent chaque jour, environ 55 Mo par an. Aucun changement d'offre chez Scalingo : 0 € de plus.
- L'avocat a un prix, à demander d'abord (D-063).

---

## 3. Le portrait : rien ne change dans son calcul

**Confirmé dans le code.** La réponse reste chiffrée avec la raison 0. Le moteur la lit donc comme « aucune ».
- `classer` (`src/regles/portrait.ts`) donne un demi-point si la position penche, zéro si elle est neutre (règle 17).
- Les fonctions de somme et de curseur, la netteté, la barre, la phrase du jour (« tu as penché vers… ») et la phrase du dimanche lisent la même chose qu'aujourd'hui.
- Le Pas de Côté exige un « arbitrage » (`pasDeCote`) : une phrase écrite ne peut jamais le déclencher.
- Les tempéraments ne lisent pas la raison.
- `constantes.ts` ne bouge pas.

**Ce qui change dans le moteur, hors du calcul du portrait.**
- `ReponseMoteur` gagne une marque facultative, « raison écrite ».
- Un prédicat `interchangeables` (même réponse, et aucune des deux n'a de phrase) sert au tirage (R4, « jamais deux réponses identiques ensemble ») et à `redistribuer`.
- Pour le jumeau et le hasard (D-041), qui utilisent `identiques`, Game design tranche (D-142 point 2) :
  - je recommande une seule règle : « une réponse avec raison écrite n'est identique qu'à elle-même ». Elle est plus simple, et une carte retirée ou masquée garde la même identité ;
  - si Game design veut « aucune » et « raison écrite » jumelles, il faut deux prédicats ; c'est faisable.
- `identiques` vit dans le fichier `portrait.ts`, mais aucune fonction du portrait ne l'appelle. Le changement touche le fichier, pas le calcul.

**Conséquence pour la règle des heures du dimanche.**
- La règle de D-126 point 5 e (« une version dont le code change le calcul du portrait, un seuil, une constante ») ne s'applique pas.
- Celles de D-140 point 2 et de D-144 b (phrase nouvelle du portrait) non plus.
- Les verdicts des cartes à phrase changent (points, Le Devin, Le Mystère, Le Sans-Faute), mais seulement pour des phrases nouvelles : aucune n'existe avant la version. Rien n'est rétroactif.

**La preuve, pour la revue de code** :
- le diff de `portrait.ts` ne touche que `identiques`, ou ajoute `interchangeables` ;
- `constantes.ts`, `temperaments.ts` et `phrases.ts` sont inchangés ;
- un test de propriété montre que, sur toutes les journées de regles.md et sur des tirages au hasard, le portrait, ses sommes, Le Pas de Côté, la barre et les tempéraments sont identiques, avec ou sans marques.

---

## 4. Les écrans touchés, pour Front-end

**1. La feuille d'écriture**, ouverte en touchant « Aucune de ces raisons » ; le bouton garde ses mots.
- Une feuille (D-112), qui tient sans faire défiler la page en 320 × 568.
- Un champ d'une ligne (pas une zone de texte), avec `enterkeyhint="done"`.
- Un compteur en graphèmes (« 64/80 ») ; un collage avec retours à la ligne les change en espaces.
- La ligne sous le champ : l'accord, le fait que la phrase est lue dans tous les cercles. Mots d'UX, puis de l'avocat.
- Le lien vers les règles.
- Deux issues : « avec ma phrase » et « sans écrire » ; fermer la feuille garde « Aucune ».
- Les erreurs selon le motif ; l'état « suspendu » (« Tu pourras de nouveau écrire le … »), sans champ.
- Interrupteur éteint ou fabrication trop ancienne : pas de feuille, comme aujourd'hui.
- La phrase ne vit que dans la mémoire du script (P-11 ; la liste de CONTRAT 1.7 s'allonge) :
  - elle est gardée pour le renvoi après une panne réseau (`repondre.js`, `envoyer`) ;
  - elle est oubliée avec « Mise à jour requise ».

**2. La carte à deviner.**
- La ligne « Défavorable · « … » », avec la marque d'un proche (mots : UX).
- Elle doit tenir sur le plus petit iPhone sans défiler, à 80 signes repliés sur 2 ou 3 lignes (UX et Direction artistique).
- Trois états : phrase, masquée, retirée. Les mots sont à UX ; « retirée » peut s'afficher comme « aucune » (partie 6, risque 5).
- « Signaler », discret, avec une confirmation : « Elle sera retirée pour tout le monde. »
- « Ne plus voir… » n'a pas de sens sur une carte sans nom. Je le propose seulement sur la carte révélée et sur l'écran d'un proche (UX tranche).

**3. La révélation et « Revoir ».**
- La phrase sous « C'était Inès. », avec « Signaler » et « Ne plus voir les raisons écrites d'Inès ».
- Masquer retire la phrase de l'écran tout de suite.
- La ligne du jumeau suit la règle de Game design (partie 3).

**4. Les réglages.**
- Une partie « Raisons écrites » : un interrupteur « Afficher les raisons écrites », et la liste « Tu ne vois plus les raisons écrites de : » avec « Revoir » pour chacun.
- L'annonce unique d'un retrait (Aujourd'hui) ; la phrase et son état dans la fiche et l'Historique.
- « Qui, durée, droits » et la carte d'accord sont des textes embarqués dans l'application : ils changent avec une nouvelle fabrication.
- **Règle de l'interface, déjà écrite** : la phrase est toujours posée par `textContent`, jamais par `innerHTML` (`composants.js`, DECISIONS-TECHNIQUES 1.2). C'est la première chose à vérifier, puisqu'un joueur écrit ce texte.

---

## 5. Les tests, puis les lots

### 5.1 Les tests à écrire

**Moteur, sans base** (`tests/regles/`) :
- l'invariance du portrait (partie 3) ;
- la scène Inès et Hugo : deux cartes, même position, Hugo posé sur la phrase d'Inès. La révélation ne doit jamais dire « C'était Hugo. » sous sa phrase ;
- le jumeau, selon Game design ;
- le tirage R3, R4, R8 : les journées existantes sont inchangées, et une scène nouvelle avec une phrase ;
- la phrase du jour d'une réponse avec phrase est celle de « aucune ».

**Validation, sans base** :
- le compte des graphèmes (émoji, famille, accents en deux formes) et la limite en octets ;
- les quatre formes de retour à la ligne ; les caractères invisibles et les inverseurs, refusés ;
- les liens, « @ », les téléphones (« 06 12 34 56 78 » refusé, « 35 heures » accepté) ;
- les injures avec substitutions ;
- les pseudos : casse, accents, lettres imitées, plusieurs mots, le sien, moins de 3 signes ignorés, « Al » qui ne bloque pas « normal » ;
- le même corpus compté par l'écran et par le serveur.

**Chiffrement** : 351 octets pour 1 signe comme pour 80 ; une phrase déplacée sur une autre ligne ne s'ouvre pas ; une autre clé rend vide ; le bourrage est bien retiré.

**Base, dans les deux modes** (`tests/socle/`) :
- la fenêtre de lecture : avant 18h J, rien ; de 18h J à 18h J+2, oui ; après, rien. L'auteur, toujours ; un autre cercle, jamais ; sans module déclaré, rien ;
- l'écriture : seulement la sienne, dans la transaction de la réponse, sur un texte du jour, refusée pendant une suspension ; la phrase n'est jamais modifiée ; la marque est à sens unique ;
- la fonction de retrait : seulement le devineur de la carte ; rejouée sans effet ; trois signalements simultanés font exactement une suspension ; un joueur inventé n'est jamais suspendu ;
- les cascades : « Tout effacer » ne laisse rien de l'auteur (`restesDuJoueur` avec un traceur), et retire les masquages faits par lui et ceux qui le visent ;
- `carte.ts` et `DROITS` exacts ;
- le ménage ;
- la restauration : un retrait fait après la copie est rejoué, et la vérification le compte ;
- le journal de PostgreSQL ne contient jamais la phrase (extension de `test-18h/tests/journal-base/`).

**Routes** :
- toutes les conditions et tous les refus de 2.1, sans aucune écriture en cas de refus ;
- la carte selon la fabrication, l'interrupteur, le masquage et « ne pas afficher » ;
- la révélation et « Revoir », puis plus rien à J+2 ;
- signaler depuis les deux écrans, puis la carte d'un autre devineur (`introuvable`), puis hors fenêtre ;
- masquer, sans aucune différence dans les réponses envoyées à l'auteur ;
- **le test de fuite** : on parcourt toutes les routes, pour chaque joueur et chaque cercle (Aujourd'hui, Moi, l'écran d'un proche, Le Cercle, les titres, la fiche, l'Historique, le fichier, le message de 18h, le journal du serveur). La phrase traceuse ne paraît que dans les deux réponses prévues, et seulement dans la fenêtre ;
- le fichier « Emporter mes données » ;
- l'annonce du retrait, montrée une fois ;
- le cercle de démonstration.

**Navigateur et WebKit** : la feuille, le clavier, le compteur, le renvoi, « Mise à jour requise », les trois états de la carte, signaler, les réglages, 320 × 568.

### 5.2 Les lots, dans l'ordre

| Lot | Contenu | Avant l'avis (l'avis ne peut pas le changer) | Attend l'avis | Ordre de grandeur |
|---|---|---|---|---|
| 0. Préalables | jumeau, fenêtre des trois retraits, phrase de démonstration, réponse en retard (Game design) ; mots et états (UX) ; liste d'injures (Contenu, Juridique) | tout | rien | décisions d'agents |
| 1. Moteur | la marque, `interchangeables`, le jumeau, les tests de la partie 3 | tout | rien | 0,5 jour |
| 2. Validation et chiffrement | normalisation, compte, filtre, chiffrement 351 octets, tests | tout | rien | 1 jour |
| 3. Base | migration, droits, cloisonnement, fonction de retrait, ménage, effacement, journal des retraits et restauration, tests dans les deux modes | les tables, la fenêtre, le retrait, la restauration | la durée de garde de la phrase (une constante) ; une colonne « motif » si le règlement sur les services numériques s'applique | 2 jours |
| 4. Routes | écrire, lire, révéler, signaler, masquer, réglages, annonce, fichier, interrupteur, fabrication | tout le mécanisme ; l'accord par version des règles montrées | l'accord tient-il ainsi (question 3 de l'avocat), ou faut-il une feuille d'accord unique ; le contenu de l'avis de retrait (motif, « moyen automatisé », recours) | 2 jours |
| 5. Écrans | feuille, carte, révélation, réglages | mise en page, états, compteur, gestes | les mots de l'accord, des règles, de l'avis de retrait | 2 jours |
| 6. Démonstration | la phrase inventée, signaler et masquer dans ce cercle | le code | les notes pour Apple, l'étiquette « User Content » | 0,5 jour |
| 7. Conditionnel | une trace d'hébergeur gardée un an, hors cascade, si la loi pour la confiance dans l'économie numérique l'exige ; les ajouts du règlement européen | rien | tout | 0,5 à 2 jours |
| 8. Documents | « Qui, durée, droits », carte d'accord (nouvelle version sans nouvel accord), `donnees.md`, registre, analyse d'impact (adolescents) | les brouillons | les textes finaux | Juridique et UX |
| 9. Sortie | intégration, revue de code, mise en ligne du serveur interrupteur éteint, application chez Apple avec `démonstration`, puis `allumé` après l'accord d'Apple et l'« allez-y » du porteur | — | — | 1 jour, plus l'attente d'Apple |

**Comment construire avant l'avis** :
- sur une branche, relue, sans fusion dans `main`, pour deux raisons :
  - `main` part en ligne avec les autres versions de janvier (dont l'e-mail) ;
  - une migration en ligne ne se réécrit plus. Tant qu'elle n'est pas en ligne, 0023 peut absorber l'avis sans 0024 ;
- la branche se rebase sur `main` le jour de l'avis.

**Une seule version de l'application** pour l'e-mail et la raison écrite : un seul examen chez Apple, des notes qui décrivent les deux.

**Question à poser au porteur, si l'orchestrateur la juge utile** (D-142 point 2 dit « avant de construire ») :
- « Construire avant l'avis ce qu'il ne peut pas changer ? »
  1. **Oui, sur une branche, rien en ligne avant l'avis (Recommandé).** La construction finit quelques jours après l'avis, au lieu de deux semaines.
  2. **Non, attendre l'avis.** Plus sûr à la lettre, mais tout le calendrier recule d'environ deux semaines.

---

## 6. Les risques, et ce que la revue de code doit regarder

**Les risques**
1. **Une phrase attribuée à quelqu'un d'autre** par l'échange de cartes identiques (R4). Corrigé par le lot 1. C'est le risque le plus grave.
2. **Une phrase lue trop tôt, trop tard ou ailleurs.** Tenu deux fois, par la base (la fenêtre) et par le serveur (deux réponses seulement), et prouvé par le test de fuite.
3. **Un proche peut faire suspendre un autre** en trois signalements, sans contrôle humain. C'est le choix du porteur (D-142 point 6). Dans un cercle de trois, l'auteur devine qui a signalé.
4. **Le filtre se trompe** : il refuse à tort (un pseudo qui est un mot courant) ou laisse passer (fautes voulues). C'est un minimum, pas une modération.
5. **« Rien ne sort du cercle » (§9).** Un retrait décidé dans le cercle A retire la phrase dans le cercle B. Si B voit « retirée », il apprend qu'il y a eu un signalement ailleurs. Je recommande à UX de montrer une phrase retirée comme « aucune » aux autres que celui qui a signalé. Le compteur des trois retraits traverse les cercles : il porte sur la conduite d'une personne, pas sur ses opinions, et personne ne le voit. Je le nomme quand même.
6. **Un retour en arrière.**
   - Un serveur plus ancien qui redémarre pendant que le nouveau tourne peut retirer des droits (DECISIONS-TECHNIQUES 6.4) : la note de mise en ligne doit le dire.
   - Une version plus ancienne n'affiche pas les phrases, ce qui est sans danger. Mais elle juge le jumeau à l'ancienne pour les gestes faits pendant ce temps.
7. **La restauration.** Sans le journal des retraits, une phrase retirée reviendrait.
8. **Apple.** Le relecteur doit voir la fonction (cercle de démonstration) et les notes doivent la décrire (2.3.1 a). Un refus coûterait 2 à 4 jours.
9. **L'avis de l'avocat.** S'il impose de garder l'adresse IP de l'auteur pendant un an, c'est une donnée que le jeu n'a jamais recueillie (en-tête de 0001). Cela changerait l'étiquette d'Apple et « Qui, durée, droits », et dépasserait le lot 7. Je le dis franchement : c'est le seul cas où le plan ne suffirait pas tel quel.
10. **Les fabrications anciennes.** Faut-il monter `fabricationMinimale` parce qu'un texte embarqué deviendrait faux (CONTRAT 1.7) ? À mon avis non, puisqu'elles ne lisent ni n'écrivent de phrase. Juridique doit le confirmer.

**Ce que la revue de code doit regarder**
- **La liste fermée des chemins qui touchent `raison_ecrite_texte`**, à retrouver par une recherche : l'insertion (Répondre), la lecture (Deviner, révélation), le fichier, la fonction de retrait, le ménage, la cascade. Pas un de plus.
- **Le cloisonnement** : le texte des règles, la fenêtre jugée par `instant_du_jeu`, et `FORCE ROW LEVEL SECURITY`.
- **Les fonctions à droits élargis** : chemin de recherche fixé, module remis à la sortie, contrôle du devineur de la carte.
- **Les verrous** : le verrou de l'auteur, et son ordre face à « Tout effacer » (cercles en ordre croissant, puis le joueur).
- **Aucune phrase** dans un message d'erreur, le journal, le message de 18h, une exception ou une réponse d'erreur.
- **Une seule normalisation**, avant le filtre et le chiffrement ; une longueur chiffrée constante ; des données associées qui contiennent le joueur et le texte.
- **Le masquage et la fabrication appliqués par le serveur.**
- **Le diff du moteur** limité à ce que dit la partie 3.
- **`textContent` partout** dans l'interface.
- **Les limites de débit** sur signaler et masquer.

---

## Décisions antérieures touchées

- **D-142 point 2**, lettre « avant de construire » : touchée si des lots se construisent avant l'avis (question en 5.2).
- **D-142 point 2 (jumeaux), D-024, règle 11, R4** : l'échange des auteurs doit exclure les cartes à phrase, quelle que soit la décision sur le jumeau. R4 au tirage changerait aussi si l'on utilise `interchangeables`. Game design écrivait « La règle 8 ne change pas » : à confirmer. La lettre des règles dans `produit.md` est à reprendre.
- **Juridique 2.1** (« effacée quand son auteur quitte le cercle ») : le code ne l'efface pas, ce cercle ne la lit plus. À confirmer.
- **CONTRAT.md** 1.7 (P-11 : la phrase en mémoire), partie 6 (erreurs), 2.8, 2.9, 2.12 : étendus.
- **`LISEZMOI.md`**, restauration (P-32) : un journal et un rejeu de plus ; le pas-à-pas du porteur s'allonge.
- **D-143 point 3** : les notes pour Apple sont « valables sans la raison écrite » ; elles sont à réécrire pour la mise à jour.
- **D-126 point 5 e, D-140 point 2, D-144 b** : ne s'appliquent pas (partie 3).
- **Tenus** : D-043 point 3, D-048, D-079 point 2 (personne ne lit une phrase) ; D-006 (pas de champ à l'entrée) ; D-112 (une feuille) ; D-063 (le prix de l'avocat d'abord) ; §9, sous la réserve du risque 5.

## Limites

- **Lecture incomplète des sources.** `docs/decisions.md` fait 752 Ko et je ne l'ai pas lu en entier : j'ai lu D-140 à D-152 et D-126 point 5 e, et fait des recherches ciblées. De `docs/projet.md`, je n'ai lu que le §9. Je n'ai lu ni `docs/vision.md` ni `docs/produit.md`. Ma définition demande de les lire en entier ; je ne l'ai pas fait dans le temps donné. Cohérence doit vérifier les renvois aux règles 7 à 11 et à R4.
- **Le code n'a été lu qu'en partie.** Lus : 0001, les règles de `reponse` dans 0002, `crypto.ts`, `repondre.ts`, des parties de `deviner.ts` et de `revelation.ts`, `regles/portrait.ts` (partiellement), `regles/revelation.ts`, des extraits de `reglages.ts`, `emporter.ts`, `menage.ts`, `CONTRAT.md` 1.7 et `src/base/LISEZMOI.md`. Je n'ai pas lu le front-end en détail, ni toutes les migrations.
- **Rien n'est joué.** Les chemins sont lus, pas essayés. La forme exacte du retour de `pg_current_xact_id` (le filet de la règle 7) est à vérifier sur PostgreSQL 16.
- **Le droit n'est pas de mon ressort.** La loi pour la confiance dans l'économie numérique, le règlement sur les services numériques et l'accord donné au moment d'écrire sont des questions pour l'avocat. Ce que j'en dis vient de Juridique, cité de mémoire par lui.
- **Les durées sont des ordres de grandeur d'agent**, relectures comprises, pas un engagement. Le stockage est une hypothèse (1 000 joueurs).
- **Je n'ai rien ouvert** sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`. Je n'ai rien écrit.
- **À voir avec de vraies personnes** :
  - reconnaît-on la plume plus que la valeur ?
  - le filtre refuse-t-il des phrases honnêtes (pseudos courts ou courants) ?
  - comment une famille vit-elle un signalement et une suspension ?
  - les adolescents se servent-ils de « Ne pas afficher » ?
  - une phrase retirée montrée comme « aucune » trouble-t-elle ceux qui devinent ?

Fichiers utiles :
- jeu/src/serveur/routes/repondre.ts
- jeu/src/serveur/routes/deviner.ts
- jeu/src/serveur/routes/revelation.ts
- jeu/src/regles/portrait.ts
- jeu/src/regles/revelation.ts
- jeu/src/regles/cartes.ts
- jeu/src/serveur/crypto.ts
- jeu/src/base/migrations/0001-tables.sql
- jeu/src/base/migrations/0002-cloisonnement.sql
- jeu/src/base/LISEZMOI.md
- jeu/src/serveur/emporter.ts
- jeu/src/base/menage.ts
- jeu/src/base/effacement.ts
- jeu/CONTRAT.md
- docs/etape-6/rapports/candidats-et-raison-ecrite-game-design.md
- docs/etape-6/rapports/candidats-et-raison-ecrite-juridique.md
