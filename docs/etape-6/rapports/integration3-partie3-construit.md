# Intégration 3, troisième partie : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport de l'intégrateur du 24 décembre 2026. Travaux en cours, non relus.*

Copie `(copie de l’intégration 3)`, branche `integration-3`, de `78be31b` à `a60aed4` : quinze commits, un par thème. Rien n'est poussé, rien n'est mis en ligne. Aucune migration créée ni modifiée. Base jetable (port 55066) arrêtée et effacée ; `(copie de l’intégration 3)` gardé.

## En bref

- Les corrections demandées (revue de code, contraste, Cohérence, croix) sont faites, chacune avec son test et sa contre-épreuve.
- « Qui, durée, droits » a le texte du jeu entier (partie 10.1) et part en pages. « Tout effacer ? » a les mots de D-139.
- Deux tests du socle gardent les échéances : aucun refus ne dépend du ménage.
- Les écrans d'avant (l'application iPhone actuelle, une page Chrome restée ouverte) ne reçoivent plus ce qu'ils ne savent pas dessiner : ni la phrase du dimanche sans curseur, ni `defi_arrete`.
- Deux défauts trouvés en route, corrigés : la feuille en pages, fermée, ne rendait pas sa garde aux boutons de la carte ; l'empreinte de `/confidentialite` devait être relevée de nouveau.
- Série entière verte : règles et interface 168/168, socle 1 243/1 243, navigateur 1 009 dont 1 sauté (les captures, comme avant), `npm run build` 217/217.
- Une limite à trancher par UX/DA : en 360 × 640, l'ouverture de « Qui, durée, droits » ne tient pas la marge de D-112. Sur la carte, elle défile.

## Les commits

1. `252a858` Raccord : l'outil de l'alerte ne reconnaît Scalingo qu'à ses trois marques.
2. `456fe26` Raccord : le lien du défi même, rouvert par une relecture, ne lève plus « Un défi à la fois ».
3. `c6ff85d` Raccord : le cercle choisi ne se charge pas, la main va au titre et l'attente du bouton tombe.
4. `9334a5c` Raccord : la phrase du refus de l'écran du compte a son propre champ.
5. `0c61b32` Raccord : le contraste du milieu du cercle mesuré à 4,5 pour 1, la légende et l'amphore mesurées.
6. `a945aa3` Quitter un cercle : les trois interrupteurs allumés, pour sa mise en ligne.
7. `8fb4532` Raccord : les textes relevés par Cohérence (corrections 3, 4, 5, 8 et 9).
8. `0f63604` Raccord : la durée des liens dans la carte des données, et les tensions du fichier dans le contrat.
9. `824774e` Raccord : la croix de la révélation garde le fond de l'écran quand le corps défile, en 320 × 568.
10. `0292d17` Tests : la phrase du dimanche ne compte jamais une réponse au texte du lundi (D-138).
11. `addb4ff` « Qui, durée, droits » pour le jeu entier : les lignes de la partie 10.1 posées, la forme en pages allumée (avec « Tout effacer ? »).
12. `d10763a` Tests : aucun refus d'échéance ne repose sur l'absence d'une ligne.
13. `7f70b26` Raccord : l'empreinte de /confidentialite relevée de nouveau, après les lignes du jeu entier.
14. `dfd20c8` Raccord : la feuille en pages, fermée, rend sa garde à la carte ; les tests de la carte suivent la forme qui part.
15. `a60aed4` Raccord : les écrans d'avant ne reçoivent ni la phrase sans curseur, ni `defi_arrete`.

« Tout effacer ? » partage le commit 11 avec « Qui, durée, droits » : les deux touchent les mêmes lignes de `public/textes/reglages.js` et de `tests/navigateur/reglages.test.ts`. Le message du commit les sépare.

## A. La revue de code

**A1. L'outil de l'alerte** (`jeu/outils/alerte-porteur.ts`).
- Il ne réutilise plus `protege`. Il a sa propre liste, `MARQUES_DE_SCALINGO = ['CONTAINER', 'APP', 'STACK']`, et sa fonction `chezScalingo(env)`.
- Le commentaire « Rien ne part en local » est corrigé.
- Le test couvre les quatre cas où l'essai ne part pas : `SCALINGO_POSTGRESQL_URL`, `SOURCE_VERSION`, `CI`, `GITHUB_ACTIONS`, chacun seul.
- Tests de l'alerte : 49/49. Contre-épreuve : avec `enLigne || protege` remis, deux tests tombent.

**A2. La phrase `horsLigne`**, mot pour mot : « Essai impossible : l’outil n’a pas reconnu Scalingo. Le réglage ALERTE_PORTEUR est bon. Rien n’a été envoyé. Écrivez à l’équipe : « Scalingo pas reconnu. » »
- Un test vérifie qu'elle ne vient qu'après la vérification du réglage et du compte.
- Contre-épreuve : la phrase placée avant `creerAlerte`, le test tombe.

**A3. Le bandeau « Un défi à la fois » à tort.**
- Le test du navigateur a d'abord confirmé le défaut.
- Correction : `unDefi` ne se lève que si le jeton rouvert n'est pas celui du défi en cours (`jetonRelu`, `public/ecrans/entree.js`). Le test boucle sur `etape_incorrecte` et `non_connecte` : 11/11.
- Le lot 7 seul se comportait déjà ainsi. Je l'ai lu à `6e461ac`, sans le jouer : son faux serveur renvoyait `defi: null`. Le lot A seul, non.

**A4. Le cercle choisi qui ne se charge pas.**
- `ouvreurAttendu` ne reste plus, et la main va au titre (`public/app.js`).
- Test dans `cercles.test.ts` : le focus est mis sur « Réessayer », puis on clique. Sans la correction, la main va successivement à `["BUTTON Amis ▾","H1 Amis ▾","H1 Amis ▾"]`. Tests : 40/40.

**A5.**
- Le commentaire de `cercles.test.ts` dit « 0,3 s », la vraie durée de `apresLaFeuille`.
- Dans `ecranInjoignable`, la phrase du refus a son propre champ (`refusCompte`, `public/ecrans/compte.js`).
- Le nom de 41 signes reste.

**A6. Les deux attentes de `journees.test.ts`** (l. 876-877), qui attendent `['pont']` et `['original']`.
- Ce sont des codes. Le commit `0522c18` (« Lot 4 : le moteur rend des codes sous un visage », revue du lot 4, constat 8) est dans la base `11e8f21` mais pas dans la branche de la barre.
- La branche de la barre ne touchait pas ces lignes. La fusion garde le moteur de la tête.
- Rien n'est changé.

## B. Le contraste du milieu du cercle

- Le seuil passe de 6 à 4,5 sur toute la mention, en 375 × 667 et en 360 × 640. `#D8CEC4` n'a pas changé.
- Calcul fixe : `#D8CEC4` sur rgb(106, 82, 45) donne 4,74.
- Aucune mesure n'échoue. Aucune couleur n'est changée.

| Mesure | 375 × 667 | 360 × 640 |
|---|---|---|
| Sous le mot, famille, bureau, voisins, cousins | 5,79 (étain 4,04) | 5,56 (étain 3,89) |
| Sous le mot, pire cas | 7,96 (étain 5,56) | 7,63 (étain 5,33) |
| Sous le mot, cas mixte | 7,38 (étain 5,15) | 7,13 (étain 4,98) |
| Légende (étain ≥ 4,5) | 5,93 ; pire 7,72 ; mixte 7,29 | 5,67 ; 7,48 ; 7,10 |
| Amphore (≥ 3) | 6,84 (cousins 7,37) | 6,65 (cousins 7,12) |

- Au cœur du halo, le mot est à 4,74 (étain 3,31).
- Dans le pire cas et le cas mixte, l'écran ne montre pas d'amphore.

## C. Cohérence

**Correction 1 : les trois interrupteurs allumés ensemble** (`QUITTER_POINT_A`, `QUITTER_POINT_C`, `EFFACER_LES_CERCLES_VIDES`).
- Les tests sont à jour : socle `cercles-vides-sans-base`, `interrupteurs-sans-base` ; navigateur `quitter.test.ts`, qui garde les formes éteintes par remplacement.
- Le contrat 2.6 et sa partie 9 sont à jour : un cercle vide est effacé tout de suite, au second temps du départ ; si ce temps échoue, au ménage qui suit (chaque jour à 4 h). L'écran prévient. Tests : 26/26.
- Réponses données d'après le code, avant d'allumer :
  - Son premier passage touche-t-il des cercles déjà vides avant cette version ? Oui. Le ménage efface tout cercle sans membre, quelle que soit sa date ou sa cause.
  - Que peut-il effacer sur la vraie base le jour de la mise en ligne ? Ceux qu'un « Tout effacer » a laissés vides parce que son second temps a échoué deux fois, ou parce que le serveur s'est arrêté entre ses deux temps. Ils partent au ménage de 4 h, avec leur histoire.
  - D'ordinaire, le « Tout effacer » du dernier membre efface déjà le cercle, dans le même geste.
  - Aucun cercle n'a été quitté par « Quitter » : cette route n'est pas en ligne.
  - Il n'y a pas de cercle vivant sans membre. Un cercle naît avec son créateur, et la démonstration est rangée par la migration 0009. Les joueurs provisoires échus sont déjà partis avec leurs cercles.
  - Je n'ai lu aucun chiffre de la vraie base.

**Corrections 3, 4, 5, 8 et 9 appliquées**, sur `DECISIONS-TECHNIQUES` D-137, `LISEZMOI` (0014, numéros de D-126), `CONTRAT` (marque, tête, N18, partie 9 point 11), `moi.ts` l. 23 et `commun.js`.
- Correction 5 : la marque `cercle_quitte` n'est posée qu'au départ qui laisse sans aucun cercle (`quitter.ts`). La base l'efface à toute entrée dans un cercle (migration 0015, l. 73).

**Correction 7**, vérifiée, rien à changer.
- L'écran dit « Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien. » (`textes/entree.js` l. 145).
- « Rejoindre », sur le même téléphone, mène à Aujourd'hui (`finirRejoindre` → `g.oublierLien(lien)`).
- Contre-épreuve : la ligne remplacée par `void lien;`, les tests « rejoint » et « le joueur inscrit : ni carte… » tombent. Le fichier est remis à l'identique.

Le mot « devinettes » des Réglages n'est pas changé.

## D. La croix de la révélation en 320 × 568

- **Constat.** La croix est en `position: absolute`, fille de `section.ecran`, hors du corps : elle ne défile pas. Mais elle n'a ni en-tête ni fond.
- Le pire cas (écran 2, et l'écran 2 du cas mixte) défile de 18 px. Défilé, le filet double du titre remonte de 58 à 40 px et traverse le dessin de la croix (de 43,5 à 50 px).
- La première ligne du titre (54-67 px) passe sous la zone de toucher (24-68 px), à 4 px sous le dessin, sans le toucher.
- **Correction** (`style.css`) : la croix porte une pastille du fond de l'écran, `radial-gradient(circle 8px, var(--screen) 7px, transparent 8px)`. Au repos, elle ne se voit pas (écart d'un niveau au plus).
- Test dans `avis-du-cercle.test.ts`, avec une contre-épreuve intégrée. Contre-épreuve à la main (pastille transparente) : le test tombe, avec « 205 d'écart ».
- Captures : `(scratchpad de la session)/integ3b/mesure-vote/croix-320x568-pire-2-*.png`.
- Rien d'autre n'est serré en 320 × 568.

## « Qui, durée, droits » pour le jeu entier (partie 10, `1087acc`)

**Le texte.** Chaque ligne « Après » de la partie 10.1 est recopiée du fichier même, dans `REGLAGES.n6`. Chaque « Avant » a été trouvé une fois, et non retapé.
- Six lignes sont nouvelles : la marque d'un cercle quitté, la note des départs, le curseur d'un proche, « Ses surprises », la ligne de « Quitter », celle des tempéraments. N6 passe de 70 à 76 lignes (`tests/interface/textes.test.ts`).
- Les lignes de l'e-mail (10.2) n'y sont pas.

**La condition de chaque ligne (10.6)** est tenue dans cette version :
- le cercle voit le portrait, entrée comprise (lot 4), les tempéraments et le Pas de Côté ;
- « Ses surprises » existe ;
- les deux conditions de Juridique sur le curseur sont gardées : rien avant 18h (socle `cercle-vu.test.ts` l. 307) et « rien ne le signale » (navigateur, l. 412) ;
- la marque et la note des départs ;
- « Quitter » et l'effacement des cercles vides sont allumés.

**Les deux lignes « Si ton entrée s'arrête… ».** L'écran du défi arrêté existe (`public/ecrans/defi-arrete.js`), avec « Effacer mes réponses ».
- Son test de Juridique joue le cas : l'invité est au milieu du défi, l'invitant quitte, « Effacer mes réponses » marche (navigateur `defi-arrete.test.ts`).
- Le socle le garde aussi (`defi-arrete.test.ts` l. 133 et 181). « Quitter » peut donc partir.

**La forme en pages.**
- `QDD_EN_PAGES` est allumé (`public/ecrans/droits-pages.js`). `PARTIES_CONSTRUITES` valait déjà 11 ; un test du socle vérifie que le réglage est livré allumé.
- Le module du texte prévu (`tests/navigateur/n6-prevu.ts`) est supprimé, comme il le prévoyait.
- Les tests de la feuille d'un seul tenant gardent cette forme par un remplacement (`N6_ENTIER`) : huit tests de `entree.test.ts`, le test N6 des Réglages.
- Un test joue la feuille en pages : sans réponse du serveur, puis en erreur, puis rouverte, et enfin fermée depuis une partie.
- La porte web, contre le vrai serveur, lit les onze parties page à page. Le test des Réglages sans cercle ouvre « Tes droits » et revient par « ← Tes données ».

**Les mesures (D-112).**

| Taille | La page la plus haute | Hauteur | Marge |
|---|---|---|---|
| 375 × 667 | Réglages, Chrome (avec les lignes du navigateur), « Ce qui est gardé », écran 2 | 517 px sur 543 visibles | 26 px |
| 360 × 640 | Réglages, « Tes droits », écran 1 | 485 px sur 516 visibles | 31 px |

- **Ce qui ne tient pas : l'ouverture en 360 × 640.** Je l'ai mesurée sans l'exiger.
  - Réglages : 561 px sur 576, 15 px de marge, sans défilement.
  - Feuille de la carte : 550 px sur 518. Elle déborde de 32 px et défile. Mêmes chiffres avec les lignes du navigateur.
  - Avec l'ancien « En bref », la feuille débordait déjà (527 sur 518), et les Réglages tenaient.
  - D'après le mode d'emploi (10.5), l'ouverture perd d'abord de l'espacement, jamais un titre ni une ligne de l'« En bref ». Je n'ai rien resserré : c'est à UX et DA.
- Comptes d'écrans par partie (Réglages, iPhone SE) : Qui 1 · Pourquoi 3 · Ce qui est gardé 4 · Qui voit quoi 5 · Ce qu'on compte 2 · Combien de temps 3 · Tes droits 3 · Où, et chez qui 4 · Âge 1 · Les textes 1 · Mentions légales 1.
  - La partie la plus longue est « Qui voit quoi » : 6 écrans dans la feuille de l'iPhone SE, 7 dans la feuille en 360 × 640.

**L'empreinte de `/confidentialite`** (commit 13).
- La page publique est faite de `REGLAGES.n6`. Le test de la règle 0 de la porte web, joué aussi par `npm run build`, garde son empreinte octet pour octet.
- Je l'ai relevée de nouveau, et l'en-tête du test le dit.
- J'ai rendu la page avant (`0292d17`) et après. Elles ne diffèrent que par des paragraphes de N6, à dix endroits, tous des lignes de 10.1.

**Défaut trouvé et corrigé (commit 14).**
- La feuille d'un seul tenant, fermée, rend leur garde aux boutons de la carte : ils sont grisés, puis ils répondent. Un accord ne part jamais d'un toucher égaré (condition 6 de la carte).
- La forme en pages ne le faisait pas : `memoire.carteOuverteA` n'était pas reposé. Le défaut dormait tant que le réglage était éteint, et la série l'a montré.
- Corrigé dans `feuilleN6EnPages`. Le test de la feuille en pages vérifie les deux boutons gris, puis actifs.
- Contre-épreuve : sans la ligne, ce test et la sonde Q tombent.

## « Tout effacer ? » (D-139 point 3)

- `REGLAGES.effacer.texte` reprend D-139 mot pour mot : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé. »
- L'apostrophe de « quelqu’un » est U+2019, la même que sur la page.
- La clé `effacer.pasDeCote` est retirée. Cet écran ne l'affichait déjà plus : il n'affiche que le texte, les copies, Apple et l'avis.
- La variante sans cercle ne change pas.
- Mesure en 375 × 667, dans l'état le plus chargé (un compte Apple dans deux cercles) : 430 px sur 531, soit 101 px de marge dans l'iPhone, barre d'état comprise ; 430 px sur 551, soit 121 px dans Chrome. Rien n'est resserré, rien n'est coupé.

## La carte des données et le contrat 2.12 (commit 8)

- **`carte.ts`, ligne `invitation`** : « Lien jamais servi : valable 7 jours ; il part plus tôt si l’invitant quitte le cercle. Servi : tant que l’invitant est dans le cercle, … Lien de créateur : valable 7 jours, servi ou non. »
  - Aucun autre mot servi ne change. Le champ `duree` de la carte n'est servi à personne : seuls `effacement.ts` et des tests importent `carte.ts`. La carte de l'accord, dans `accord.ts`, est une autre carte.
- **`CONTRAT.md` 2.12** : « tensions nettes » devient le texte de `donnees-d126-construit.md`, avec les clés `phrase_de_la_semaine` : `dimanche`, `tensions_deja_annoncees` et `tensions_annoncees_avant_ce_dimanche`.
  - Les clés sont vérifiées dans `emporter.ts` (l. 329-333 et 363, lecture `FROM portrait_dimanche` l. 234).

## Tests ajoutés sans changer de comportement

**La phrase du dimanche relue le lundi** (`badges.test.ts`, commit 10).
- Malik lit la phrase le dimanche à 18h05, répond au texte du lundi le lundi à 9h, puis relit à 12h. Il garde la même phrase et le même curseur.
- Iris répond au texte du lundi le dimanche à 18h02, et ouvre pour la première fois à 18h05. La phrase ne compte pas cette réponse (D-138) : sa ligne gardée reste à 0 et 0.
- Contre-épreuve : la lecture prolongée d'un jour (`jusquAu` et `portraitAu` au lundi), les deux tests tombent.

**Les échéances** (commit 12 ; avis de Back-end, `echeance-ou-menage-backend.md`). Le ménage ne passe jamais dans ces tests, et chaque ligne est encore en base quand le refus tombe.
- Le lien (`tests/socle/entree.test.ts`), à l'échéance + 1 minute :
  - l'ouverture d'un lien jamais servi rend `expire` ;
  - l'accord rend `lien_expire` ;
  - une première réponse, après un accord donné une minute avant l'échéance, rend `lien_expire`. Le corps ne contient rien de l'invitant, et aucune ligne n'est écrite dans `reponse` ;
  - à la liaison + 7 jours + 1 minute, la réponse de l'invitant, lue au nom de l'invité, ne rend rien. Une minute avant, elle se lit.
- La connexion (`tests/socle/compte.test.ts`, dans les deux modes de la base), une seconde après l'échéance : le code à six chiffres, la connexion en cours d'Apple, celle de Google et le code de retour de Google sont refusés. À la seconde d'avant, chacun aboutit.
- Contre-épreuves :
  - sans la condition d'heure de la liaison (`entree.ts`), le test du lien tombe ;
  - j'ai retiré l'une après l'autre les quatre comparaisons de `connexion.ts` : à chaque fois, le test de la connexion tombe. Pour la connexion en cours de Google, il est le seul test à tomber.
- L'état `expire` et la lecture des sept jours sont tenus par la base (migrations 0009 et 0002). Une contre-épreuve demanderait de toucher une migration : je ne l'ai pas faite. Chaque test montre l'autre côté de la borne.
- Le point 3 b de l'avis (le lien de créateur déjà servi) n'est pas fait, comme demandé.

## Les écrans d'avant (commit 15)

**Le défaut** (Front-end, partie 2 ; Back-end, question 5).
- Le dimanche, quand le portrait est encore flou, le serveur envoie la phrase sans curseur. L'application iPhone actuelle, et une page Chrome restée ouverte sur la version d'avant, dessinent toujours un curseur : leur dessin échoue.
- La page Chrome d'avant recevait aussi `defi_arrete`, que `connaitDefiArrete` servait à toute la porte web.

**L'application.**
- Sur le modèle de `PREMIERE_FABRICATION_DEFI_ARRETE` : `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR: number | null = null`, et `connaitPhraseSansCurseur` (`src/serveur/routes/revelation.ts`).
- Un écran qui ne sait pas dessiner la phrase sans curseur ne reçoit pas cette étape. Il la reçoit quand elle a un curseur.
- Seul l'envoi change : la lecture du dimanche se garde de même, et la reprise se cale sur les étapes servies.

**La page Chrome : le moyen le plus petit.**
- Un en-tête `Elenchos-Ecrans: 1`, la génération des écrans de la page. Seules les pages de cette version l'envoient (`GENERATION_DES_ECRANS_WEB`, `public/client.js`, avec `Elenchos-Porte`).
- Le serveur ne le lit qu'avec la porte web (`Contexte.ecrans`). Absent ou mal formé, la page est une page d'avant : elle reçoit `dehors` au lieu de `defi_arrete`, et pas d'étape sans curseur.
- Pourquoi un en-tête nouveau : le numéro que la page envoie déjà, `Elenchos-Fabrication`, est la valeur écrite par le serveur au chargement. Il ne distingue pas une page d'avant d'une page de cette version.
- Il ne demande pas de règle CORS nouvelle : la page et le serveur ont la même adresse, et l'application ne l'envoie pas.
- `FABRICATION_MINIMALE` n'est pas relevé.
- Le commentaire de `entree.ts` ne dit plus que la porte web reçoit toujours l'état. `CONTRAT.md` est mis à jour en C3 et en 2.9.

**Les tests.**
- `connaitPhraseSansCurseur` et `connaitDefiArrete` sont testés directement, page comprise.
- La phrase (`phrase-semaine.test.ts`) :
  - la page de cette version la reçoit sans curseur ;
  - l'application d'avant (sans numéro, avec le numéro 1, avec 999999999) et la page d'avant ne la reçoivent pas. Les autres étapes restent les mêmes, la lecture gardée aussi, et la reprise se fait sur la dernière étape ;
  - avec un curseur, tous les écrans la reçoivent, la même.
- `defi_arrete` (`defi-arrete.test.ts`) : la page d'avant reçoit `dehors`. Un en-tête mal formé ou à 0 aussi.
- Les tests qui lisent la phrase sans curseur (`badges`, `phrase-semaine`, `versions-des-textes`) la lisent désormais par une page de cette version.
- Les tests de la porte web, dans le navigateur, vérifient que chaque échange porte l'en-tête.
- Contre-épreuves :
  - sans la garde de la phrase, son test tombe ;
  - si la porte web reçoit tout, cinq tests des pages d'avant tombent ;
  - sans l'en-tête dans `client.js`, trois tests de `porte-web.test.ts` tombent.

**À faire au départ de la fabrication de cette version.** Les deux numéros, `PREMIERE_FABRICATION_PHRASE_SANS_CURSEUR` et `PREMIERE_FABRICATION_DEFI_ARRETE`, valent `null`. D'ici là, même l'application de cette version ne reçoit ni la phrase floue ni `defi_arrete`. On les écrit dans un changement relu, quand cette fabrication part sur TestFlight.

**Une autre réponse peut-elle faire échouer l'ancienne application ?** J'ai comparé `src/contrat.ts` entre la version en ligne (`077b7c0`) et `a60aed4`. Il n'importe aucun type, et les types des règles n'ont pas changé. Seuls changent, dans ce que reçoit un écran :
- l'état `defi_arrete` : gardé ;
- `curseur` de `phrase_semaine`, qui peut valoir null : gardé ;
- `LigneTitrePasse.anciensMembres`, qui passe d'un nombre à « aucun », « un » ou « plusieurs ». Les écrans en ligne ne lisent pas ce champ (aucune occurrence dans `public/` à `077b7c0`) : aucun échec ;
- `LigneHistorique.phraseDuJour`, retiré. Les écrans en ligne ne le lisent pas. Ils lisent seulement `EtapeEnAttendant.phraseDuJour` et la phrase de la réponse en retard, qui n'ont pas changé : aucun échec ;
- des champs nouveaux et facultatifs (`ceSoir`, `moinsDeTrois`, `nombreDeCercles`, `carteRefusee`, `Revelation.jour`) : un écran d'avant les ignore.

Dans ce que l'application envoie, deux ajouts : `OBJETS_VU` gagne `carte`, et le `jour` de la marque d'étape devient facultatif. Ce que l'application d'avant envoie reste accepté.

Aucun code d'erreur nouveau. Je n'ai donc pas trouvé d'autre champ devenu facultatif, ni d'autre état nouveau. La même réponse vaut pour une page Chrome d'avant, faite des mêmes écrans.

## Réponses aux questions

**L'effacement après 12 mois sans ouverture** n'est pas construit (en-tête de `menage.ts` ; `carte.ts` l. 85, « pas encore déclenché »).
- S'il passe par `effacerJoueurs`, il effacera le cercle qu'il laisse vide dans la même transaction, interrupteur ou non, comme « Tout effacer ».
- Sinon, le ménage du jour le rattrapera, interrupteur allumé.

**Les délais d'effacement d'un cercle vide :**
- après « Quitter » du dernier membre : tout de suite, au second temps du départ ; si ce temps échoue, au ménage suivant (4 h) ;
- après « Tout effacer » : tout de suite ;
- après un joueur provisoire échu : au ménage.

Les tests existants le gardent (socle `quitter.test.ts` l. 886 ; `menage.test.ts` l. 283 et 311). « Tant que quelqu’un y est encore » est donc vrai, au plus à un ménage près.

## Vérifications finales (sur `a60aed4`)

- Série entière, en parts de moins de dix minutes :
  - règles et interface : 168/168 ;
  - socle : 1 243/1 243 (434, 210, 599) ;
  - navigateur : 1 009, dont 1 sauté, les captures, comme avant.
- Le test instable « le joueur inscrit : ni carte… », joué seul cinq fois : 5/5. La borne (`aujourdhui-attente.test.ts`, « trois demandes » et « même tâche ») : 8/8.
- `npx tsc -p tsconfig.json` : 0. `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : 0, sortie lue en entier. Elle finit par « Contrôle : OK (types, secrets dans les fichiers et l’historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes). »
- `npm run -s build` : 0, avec 217/217 tests sans base.
- Empreinte de `0015-departs.sql` : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, inchangée.
- Aucune différence dans `jeu/src/base/migrations/`, ni depuis `78be31b` ni depuis `11e8f21`.
- **Migration : non.**

## Limites

- **L'ouverture de « Qui, durée, droits » en 360 × 640.** Elle ne tient pas la marge de D-112. Les Réglages tiennent à 15 px ; la feuille de la carte déborde de 32 px et défile. Le resserrement que prévoit 10.5 n'est pas fait : à UX et DA.
- **Ce qui ne joue pas la forme en pages.** Les sondes I, K et N de la feuille, et les deux tests de `verifierN6`, jouent la forme d'un seul tenant. La forme en pages de la feuille n'a qu'un test sur la carte, plus `droits-pages.test.ts`.
- **La croix en 320 × 568.** Il n'y a pas de vrai en-tête pleine largeur : les points de la révélation sont dans le corps. La pastille ne couvre que la croix.
- **Les écrans d'avant.** Le dimanche où le portrait est flou, l'application iPhone actuelle et une page Chrome d'avant n'ont simplement pas de phrase. Une page d'avant au milieu d'un défi arrêté voit l'accueil.
- **Ma comparaison des réponses** porte sur les types déclarés. Une valeur qui change de sens sans changer de type n'est pas couverte : par exemple « le milieu » et la phrase « aussi », que relève Front-end.
- **Le rapport de Back-end** (`annonce-integration3-backend.md`) : je ne l'ai pas lu. J'ai travaillé sur le résumé du coordinateur.
- **Les échéances.** Les refus tenus par la base (migrations 0009 et 0002) n'ont pas de contre-épreuve. La limite que Back-end signale, le message de 18h après la fin d'une session, n'est pas vérifiée.
- **Les tests de la phrase sans curseur** lisent maintenant la révélation comme une page de cette version. Le chemin de l'application y est couvert par le nouveau test seulement.
- **Le temps.** J'ai dépassé de beaucoup les 2 h 30 visées, à cause des ajouts successifs et des séries rejouées après chaque changement de code.
