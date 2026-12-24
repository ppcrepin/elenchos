<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : D-116 et D-117, contre-relecture

## VERDICT : OK avec corrections

Les deux entrées peuvent entrer au journal après sept corrections de texte, dont deux sont nécessaires : D-116 cite un QCM qui n'est plus celui qui part, et les deux entrées ne donnent pas le même état aux coupes du lot A. Rien ne demande de retour aux spécialistes.

## NOTE DE CLARTÉ

- Message de D-116 : 8/10. Court, les deux remarques du porteur en tête, aucun code.
- Message de D-117 : 8/10. Une phrase reste ambiguë (« la seule exception »), correction K5.

## Méthode et limites

- Lu en entier : les deux versions finales, l'avant-Vérificateur de D-116, mon rapport, la recherche sur Chrome, le rapport de Cohérence sur les deux questions, le message v3.
- Lu par endroits : `docs/decisions.md` (D-029, D-094, D-082, D-102, D-112), `docs/produit.md` (l. 109 à 128), `lot7-ecrans-construit.md` (l. 20 à 114).
- Pas d'accès à git : aucun commit ni message de commit n'est vérifié. Les statuts de D-117 « d'après les seuls messages des commits » sont jugés sur leur cohérence interne seulement.
- `docs/decisions.md` et `docs/projet.md` ne sont pas relus en entier pour cette passe.
- Aucun dossier interdit ouvert, aucun fichier modifié.

---

## 1. Mes corrections : appliquées ?

**Bloquants B1 à B4 : appliqués, bien.**
- B1 (D-116, l. 42, et message l. 322 à 325) : mot pour mot.
- B2 (D-117, l. 129, 138, 192, 206, 331, et message l. 361) : appliqué. L'ajout de la l. 192 (« Avec le premier resserrement du lot A, le cas des trois cercles tient ») est vrai : `lot7-ecrans-construit.md`, l. 102, « Ça tient au niveau 1 ».
- B3 : réécrit, voir partie 2.
- B4 (D-116, l. 183 et 192) : appliqué.

**Constats C1 à C12 : tous appliqués.** Vérifiés un par un, aux lignes 6, 11, 12, 109, 121, 162, 289, 303 de D-116 et 12, 64, 81, 100, 208, 209, 332, 347, 348, 371 de D-117.

**Remarques.** R1, R3 à R7 appliquées. R2 : rien à faire. R8 (expliquer « curseur net », « défi ») : pas appliquée, sans gravité, voir K7.

**Les écarts des rédacteurs, jugés un par un**

| Écart | Jugement |
|---|---|
| B4, D-116 l. 192 : « au prochain dimanche où le joueur a une révélation » au lieu de « au dimanche qui suit » | Juste, et meilleur que mon texte. Le test de Lou (Cohérence, bloquant 2) montre que l'attente peut dépasser un dimanche. Nuance facultative en K7. |
| R1, D-117 l. 24 : seule D-029 changée sur le fond | Accepté. D-029 (l. 258 du journal) ne parle que du joueur en pause, et le point 7 a lui fait bien exception. Pour l'historique, `produit.md` l. 113 ne dit la phrase du jour que par sa mention, et la maquette 5.3 ne la montrait pas : « lettre » se défend. |
| Message D-116 : « elle dit « Ton téléphone ». Après un refus dans cette fenêtre, le jeu ne peut plus redemander. » | Juste (recherche, 1.4). Plus exact que « définitif ». |
| Message D-116 : « au prochain dimanche où vous avez une révélation » ; « Pour que cette phrase reste la même d'une ouverture à l'autre » | Justes. La seconde dit le vrai but de la donnée (D-116, l. 196). |
| Message D-116 : « avec le même sens » au lieu de « inchangé » | Juste : la phrase perd « un peu » (l. 136). |
| Message D-117 : « Le message revient… » ; « parle des titres avec les mêmes mots » ; « la ligne du défi disparaissait » ; « Deux points sont notés pour l'avocat. » | Les quatre sont justes. La dernière ne promet plus rien, et les deux points existent bien (« Ne décide pas », l. 321 et 328). |

---

## 2. Ce qui est arrivé après ma relecture

**a. La phrase de Chrome, D-116 point 2 g : juste.**
- « Pas de relance. Ton téléphone va te demander ton accord. » suit la recherche, partie 2, « Une phrase voisine » : « juste dans tous les cas ».
- La raison écrite l. 108 (fenêtre d'Android au nom d'Elenchos, sur Android 13 et suivants, même dans un onglet une fois l'icône posée) est fidèle à la partie 1.2.
- Les comptes sont justes : 49 et 56 signes, vérifiés à la main ; environ 300 px pour 296 à 360 de large. « Sans doute deux lignes, à mesurer » est honnête.
- Deux petits défauts : K6.

**b. Les constats de Cohérence sur les deux questions : appliqués.** Constat 10, les six lignes : faites (l. 256, 257, 260, 275, et le message). Remarque 16 : faite (l. 275).

**c. La citation des deux QCM : elle ne correspond pas à ce qui part.** D-116 cite la « seconde version ». Le fichier qui part est la v3. Cinq écarts, mot pour mot en K1. C'est la correction principale.
- Question 1, option recommandée : la v3 commence par « Ajoute une condition au texte validé. » D-116 ne le dit pas.
- Question 1, seconde option : mots différents.
- Question 2, deuxième option : « Tout le même dimanche » contre « Les deux le même dimanche ».
- Question 2, troisième option : la fin diffère.
- L. 254 : « en cours de relecture par le Vérificateur ». La v3 se dit relue (OK avec corrections mineures), et le rapport existe.

**d. D-117, B3 réécrit : juste, avec un manque.**
- « Fausse dans la fenêtre de l'icône », « sans barre d'adresse », « sur Android 13 et suivants, dans les réglages d'Android », « dans un onglet, la phrase reste juste » : fidèles à la recherche (1.1, 1.2, partie 2).
- Manque : Android 10 à 12. La recherche dit que les phrases « icône » y sont fausses, qu'elle n'a pas de chemin sûr, et que la version d'Android du téléphone du père est à relever d'abord (partie 5). K3.
- Manque : les deux points « hors brief » de la recherche (partie 3) ne sont repris nulle part. Le premier touche le père : un « oui » donné dans l'onglet pourrait se perdre quand il pose l'icône, et il raterait 18h. K4.

**e. D-117, la ligne « Invite un proche » (l. 92) : alignée** sur D-116 l. 98, 99 et 121. La ligne sur l'accord (l. 136) aussi : elle ne nomme plus Chrome.

**f. D-117, les statuts tirés des messages de commit.** Chacun porte « non relu », « sans rapport » ou « d'après le message du commit » : c'est dit honnêtement. Je ne peux rien vérifier de plus. Deux points :
- l. 304 : `63d9e0f` n'a ni lot ni branche. À compléter.
- l. 273 : l'écart possible avec Juridique (la marque « jamais pour un joueur provisoire ») est bien écrit. Rien à changer.

---

## 3. Les deux messages

**Message de D-116 : vrai, court, lisible.** Chaque phrase se retrouve dans l'entrée. « vous », aucun code. Une retouche liée à K2 (l. 324).

**Message de D-117 : vrai et court. Deux retouches (K5).**
- L. 367 : « C'est la seule exception à ce choix. » vient après deux cas où le message s'arrête. Un lecteur neuf ne sait pas lequel est l'exception. Et « ne joue plus » est plus large que D-029, qui dit « en pause ».
- Il ne dit pas qu'une phrase fausse est en ligne aujourd'hui sur le téléphone du père (D-117, l. 120 et 351). C'est le seul vrai joueur dans Chrome : une ligne vaut sa place, si ce n'est pas déjà dit ailleurs.

---

## 4. Contradictions

**Entre D-116 et D-117 : une, non dite.**
- D-116 dit les coupes « en construction » (l. 6, 11, 42, 121), et son message aussi (l. 324).
- D-117 dit celles du point 2 g « construites au lot A (`057dc63`, non relu) » (l. 92 et 151).
- D-117 est la plus récente sur ce point. K2.

**À vérifier, non vérifié par moi.** D-116 l. 193 donne le numéro 0016 à la migration du lot 3. D-117 cite `0015-departs.sql` pour le lot 7, et son commit `5eb2ff6` ajoute un déclencheur et une fonction, donc sans doute une migration. Si elle porte le numéro 0016, les deux se heurtent. À regarder sur la branche du lot 7.

**Avec une entrée antérieure : une parenthèse inexacte.** D-116 l. 105 : « Ni l'une ni l'autre ne nomme Chrome ou Android (D-094 point 2) ». D-094 point 2 ne parle que des mots de l'iPhone, et que d'Android. K6.

**Le reste est aligné :** la ligne des Réglages (D-116 l. 109, D-117 l. 136), `ceQueLeJoueurAVu`, la place de la ligne du défi, la maquette 5.4 passée dans D-117, les mesures de D-115 points 3 et 16 dites contredites.

---

## Les huit contrôles, en bref

1. Exactitude : K1, K2, K3, K6.
2. Décisions modifiées : toutes dites. R1 accepté.
3. Écarté (§10) : rien à signaler.
4. Lignes rouges (§9) : rien à signaler.
5. Sur-promesses : rien de neuf. « Fausse dans la fenêtre de l'icône » vient du code de Chrome, pas d'un téléphone : à dire (K3).
6. Clarté : 8/10 pour les deux messages.
7. Format : tenu.
8. Niveau : atteint après K1 et K2.

---

## CORRECTIONS PROPOSÉES

### K1. D-116 : citer le QCM qui part (nécessaire)

- **L. 5.** Actuel : « Les questions des points A et B ont été relues par Cohérence à part (`rapports/phrase-semaine-deux-questions-coherence.md`). »
  Proposé : « Les questions des points A et B ont été relues à part par Cohérence (`rapports/phrase-semaine-deux-questions-coherence.md`), puis par le Vérificateur (`rapports/phrase-semaine-deux-questions-verificateur.md`). »
- **L. 254.** Actuel : « Les deux questions partent dans un message à part, en cours de relecture par le Vérificateur, suivi des deux QCM quand il a dit qu'il a lu (D-082). Le message et les QCM sont de Game design (`rapports/phrase-semaine-deux-questions-game-design.md`), corrigés d'après Cohérence (`rapports/phrase-semaine-deux-questions-coherence.md`) : c'est leur seconde version qui est citée ici. »
  Proposé : « Les deux questions partent dans un message à part, suivi des deux QCM quand il a dit qu'il a lu (D-082). Le message et les QCM sont de Game design (`rapports/phrase-semaine-deux-questions-game-design.md`), relus par Cohérence (`rapports/phrase-semaine-deux-questions-coherence.md`) puis par le Vérificateur (`rapports/phrase-semaine-deux-questions-verificateur.md`, OK avec corrections mineures), corrections faites : c'est la version qui part qui est citée ici. »
- **L. 263 et l. 278.** Actuel : « La question (seconde version) ». Proposé : « La question (version qui part) ».
- **L. 264.** Actuel : « « Révélation » n'annonce jamais une seule phrase sur soi. Un curseur devenu net est annoncé au prochain dimanche où le joueur a une révélation ; le résumé de la semaine est perdu. C'est ce que fait la version en préparation. »
  Proposé : « Ajoute une condition au texte validé. Le compte à rebours ne dit « Révélation » que s'il y a autre chose à découvrir qu'une phrase sur soi. Un curseur devenu net est annoncé au prochain dimanche avec révélation ; le résumé de la semaine est perdu. C'est ce que fait la version en préparation. »
- **L. 265.** Actuel : « C'est le plus proche du texte validé : chaque joueur a sa phrase chaque dimanche. Mais le compte à rebours annoncerait « Révélation » pour une seule phrase sur soi, et c'est à construire. »
  Proposé : « Le plus proche du texte validé : une phrase chaque dimanche. Mais, tel que le jeu est construit, le compte à rebours dirait « Révélation » pour cette phrase seule, et c'est à construire. »
- **L. 280.** Actuel : « Tout le même dimanche ». Proposé : « Les deux le même dimanche ».
- **L. 281, fin.** Actuel : « il reste visible dans « Moi », sans signal. » Proposé : « il reste visible dans « Moi », mais rien ne dit qu'il vient de devenir net. »
- **L. 283.** Actuel : « Pour le porteur, les mots de la mesure : « Parmi les joueurs qui répondent presque tous les jours, environ 6 sur 10 le vivent […] environ 4 sur 10 y arrivent en six. » »
  Proposé : « Pour le porteur, les mots de la mesure, tels qu'ils partent : « Chez les joueurs qui répondent presque chaque jour, environ 6 sur 10 le vivraient au moins une fois dans les trois premiers mois. Ceux qui répondent trois ou quatre fois par semaine ne le vivraient presque jamais en trois mois, et environ 4 sur 10 en six mois. Ces chiffres viennent de joueurs simulés. Selon que les vrais joueurs ont des avis tranchés ou nuancés, ils vont de presque personne à presque tous. » »

### K2. L'état des coupes : accorder D-116 sur D-117 (nécessaire)

À faire après lecture du message du commit `057dc63`, que je n'ai pas pu lire. S'il porte bien les coupes du point 2 g :
- **D-116, l. 6.** Actuel : « sauf le vote, la ligne des Réglages et les deux coupes des points 1 b et 2 g (lot A, dont `1b994f1` et `b02aabb`) ».
  Proposé : « sauf le vote, la ligne des Réglages et la coupe du point 1 b (lot A, dont `1b994f1`, `b02aabb` et, pour la coupe du point 2 g, `057dc63`, d'après le message du commit) ».
- **D-116, l. 11.** Actuel : « les deux coupes des points 1 b et 2 g ; la phrase de Chrome du point 2 g. »
  Proposé : « la coupe du point 1 b ; la phrase de Chrome du point 2 g. »
- **D-116, l. 121.** Actuel : « En construction au lot A, second tour ; aucune exception à présenter… »
  Proposé : « Construit au lot A, second tour (`057dc63`, non relu, d'après le message du commit) ; aucune exception à présenter… »
- **D-116, l. 123.** Ajouter à la fin : « , puis `057dc63` (la coupe, non relu) ».
- Si le commit porte aussi la coupe du point 1 b, le dire de même aux l. 6, 11 et 42. S'il ne porte aucune des deux, c'est D-117 l. 92 et 151 qu'il faut ramener à « en construction ».
- **Message de D-116, l. 324.** Actuel : « L'équipe a raccourci les phrases en cause. C'est en construction, pas encore mesuré. »
  Proposé : « L'équipe a raccourci les phrases en cause. Ce n'est pas encore mesuré. » (vrai dans les deux cas)

### K3. D-117, l. 120 : dire Android 10 à 12, et d'où vient le fait

- Actuel : « Sur Android 13 et suivants, on change d'avis dans les réglages d'Android, à la page de l'appli Elenchos ; dans un onglet, la phrase reste juste (`rapports/chrome-depuis-l-icone-notifications.md`). »
- Proposé : « Sur Android 13 et suivants, on change d'avis dans les réglages d'Android, à la page de l'appli Elenchos. Sur Android 10 à 12, le réglage est celui du site dans Chrome, et la recherche n'a pas de chemin sûr depuis l'icône : la version d'Android du téléphone du père est à relever d'abord. Dans un onglet, la phrase reste juste. Tout cela est lu dans le code de Chrome, pas vu sur un téléphone (`rapports/chrome-depuis-l-icone-notifications.md`, parties 1.2, 2 et 5). »

### K4. D-117, « Ne décide pas », après la l. 334 : une puce de plus

- Proposé : « - deux risques relevés par la recherche sur Chrome, déduits du code, à essayer sur le téléphone du père avant tout (`rapports/chrome-depuis-l-icone-notifications.md`, partie 3) : sur Android 13 et suivants, un accord donné dans l'onglet pourrait se perdre quand on pose l'icône, et le message de 18h ne plus arriver ; depuis Chrome 155, un bandeau ignoré dans un onglet laisse le joueur sans geste sur l'écran d'attente. Le second est à montrer à UX ; »

### K5. Message de D-117

- **L. 367.** Actuel : « Vous aviez choisi que le message continue même quand un joueur ne joue plus. C'est la seule exception à ce choix. Vous pouvez la refuser. »
  Proposé : « Vous aviez choisi que le message continue quand un joueur ne répond plus depuis une semaine. Ce second cas y fait exception. Vous pouvez la refuser. »
- **Après la l. 382, sous « Des mots »**, si ce n'est pas déjà dit au porteur ailleurs : « Sur le téléphone de votre père, une phrase en ligne est sans doute fausse. Après un refus du message de 18h, elle indique un chemin qui n'existe pas quand le jeu s'ouvre par son icône. Elle sera corrigée à la prochaine mise en ligne. »

### K6. D-116, deux petites retouches au point 2 g

- **L. 105.** Actuel : « Ni l'une ni l'autre ne nomme Chrome ou Android (D-094 point 2). »
  Proposé : « La phrase de l'iPhone ne nomme pas Android (D-094 point 2) ; celle de Chrome ne nomme ni Chrome ni Android. »
- **L. 113.** Actuel : « la phrase de Chrome est corrigée par le lot A, second tour, avec ses tests. »
  Proposé : « la phrase de Chrome sera corrigée par le lot A, second tour, avec ses tests. » (la l. 11 la dit en construction)

### K7. En-têtes, et trois retouches facultatives

- **D-116, l. 5.** Actuel : « Corrigée après le Vérificateur, et relue par personne : la phrase de Chrome du point 2 g (…). »
  Proposé : « Corrigés après le Vérificateur, puis contre-relus par lui le 24 décembre : la phrase de Chrome du point 2 g (…), les constats de Cohérence sur les points A et B, et la citation des deux QCM. »
- **D-117, l. 5.** Après « et `63d9e0f`. », ajouter : « Contre-relus par le Vérificateur le 24 décembre, sans accès aux commits : le point 2 a réécrit d'après la recherche sur Chrome, et la ligne « Invite un proche » du point 1 e. »
- **D-117, l. 304.** Dire le lot et la branche de `63d9e0f`.
- Facultatif, D-116 l. 192 : après « au prochain dimanche où le joueur a une révélation », ajouter « (tel que construit ; point A) ».
- Facultatif, message de D-116 : la puce « Sous « Recevoir le message de 18h »… » (l. 318) parle de l'écran d'attente. Elle serait mieux sous « Vos deux remarques d'hier soir », après la l. 311. Le défaut vient de ma version.
- Facultatif, message de D-116, l. 330 : « un curseur de votre portrait devient net » peut gagner six mots : « devient net, c'est-à-dire assez tranché pour être dit ».

---

## CE QUI EST CORRECT (ne pas retoucher)

- Les quatre bloquants et les douze constats, tels qu'appliqués.
- La phrase « Pas de relance. Ton téléphone va te demander ton accord. », sa raison (l. 108) et sa mesure annoncée (l. 111).
- D-116, points A et B : le corps, les exemples de Léa, la limite de la mesure, « Ce que cela retient ».
- D-117, l. 138 et 192 : les mesures du lot 7, conformes au rapport.
- D-117, l. 24, dans sa forme actuelle.
- Les sept changements de mots des deux messages.
- Les mentions « non relu », « sans rapport », « d'après le message du commit ».

## Décisions antérieures touchées par cette relecture

Aucune de mon fait.

## Limites et doutes

- Aucun commit vérifié : K2 et la question du numéro de migration restent à trancher sur les branches.
- La recherche sur Chrome n'a rien vu sur un vrai téléphone. Les trois essais de sa partie 5 sont à faire sur celui du père avant d'écrire les nouveaux mots.
- À tester avec de vraies personnes : inchangé depuis mon premier rapport.

## Fichiers

- `(scratchpad de la session) journal-d116-final.md`
- `(scratchpad de la session) journal-d117-final.md`
- `(scratchpad de la session) journal-d116-avant-verificateur.md`
- `(scratchpad de la session) message-phrase-semaine-v3.md` (source de K1)
- `docs/etape-6/rapports/verificateur-d116-d117.md`
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md` (source de K3 et K4)
- `docs/etape-6/rapports/phrase-semaine-deux-questions-coherence.md`
- `docs/etape-6/rapports/lot7-ecrans-construit.md` (l. 34 à 45 et 101 à 108)
- `docs/decisions.md` (D-029, l. 258 ; D-094 point 2, l. 848)
- `docs/produit.md` (l. 113)
