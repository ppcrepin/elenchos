# Lot 7, les écrans : phase 1

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés. Travaux en cours, non relus.*

Tout est sur la branche `lot-7-ecrans` : 9 commits sur 593e3cf, rien de poussé, rien du serveur modifié, la branche du serveur non fusionnée. **Migration : non.**

## Commits

- 6298bb3 : écran 1, les Réglages en deux écrans (D-115, point 3).
- 50fe13c : écran 2, la confirmation de « Quitter » (point 16).
- 9d961cc : écran 3, « Ce lien ne marche plus » (point 18).
- a76d074 : écran 4, « Qui, durée, droits » en pages, dessiné (point 2).
- 23beca2 : phase 2, « Tu as quitté le cercle. ».
- 3b3cccd : phase 2, « Réglages › » sur 5.1 (droits sans cercle).
- 30bc0bc : phase 2, le refus d'une nouvelle carte mène aux Réglages, « Quitter » seul.
- 9a99436 : correctif. Le contrôle refusait l'adresse de test `@exemple-longue.invalid` ; elle devient `contact-elenchos-k4-longue@exemple.invalid`, toujours 42 signes.
- d0a0603 : correctif. `npm run build` échouait depuis 6298bb3, je ne l'avais pas lancé alors. Trois lignes de N6 prennent « Tes données › », et `/confidentialite` lit `REGLAGES.n6`. J'ai relevé de nouveau l'empreinte épinglée dans `tests/socle/porte-web-eteinte-sans-base.test.ts` et je le dis dans son en-tête, comme il le demande. J'ai comparé la page ligne à ligne à celle de 593e3cf : seuls ces trois chemins changent. C'est un test du socle, pas du code serveur. Il entrera en conflit à l'intégration.

## Contrôles finaux

- `tsc` (les deux projets) : OK.
- `npm run -s controle` : code de sortie 0, sortie lue en entier.
- `npm run -s build` : code de sortie 0, 179 tests sur 179.
- Tests de l'interface : 45 sur 45.
- Les 25 fichiers de tests navigateur, l'un après l'autre : 363 sur 364.
  - L'échec est `entree.test.ts`, « le joueur inscrit : ni carte… ». Ce test échoue aussi sur 593e3cf, une fois sur deux quand il tourne seul : le défaut existait avant moi.
  - La cause : son faux serveur ne répond pas à `GET /api/rejoindre` (404). Le test attend donc un écran de chargement qui ne dure qu'un instant. Il revient au propriétaire de ce fichier.
- Socle, avec la base jetable du port 55114 : 791 sur 791. `porte-web-serveur.test.ts` et `bout-en-bout.test.ts` : 8 sur 8. La base est arrêtée, son dossier effacé.

## Écran 1 : les Réglages (6298bb3)

- **Mesures** de la page principale : contenu moins budget (hauteur visible moins 24 px) ; un « + » veut dire que ça dépasse. Chaque cas donne la CSS actuelle, puis le niveau 1 du lot A.

| État | iPhone SE | Chrome 375 | iPhone 15 | Android 360 |
|---|---|---|---|---|
| Au repos | +62 / +30 | +42 / +10 | tient | tient |
| 3 cercles de 40 signes | +114 / +82 | +94 / +62 | tient | +1 (dans la tolérance) |
| Le plus chargé | +114 / +82 | +94 / +62 | tient | +15 / tient |
| « Tu as quitté le cercle. », 2 cercles de 40 | +93 / +61 | +73 / +41 | tient | tient |
| iPhone refusé, phrase actuelle de N10 | +139 / +107 | — | +19 / tient | — |
| Chrome refusé | — | +119 / +87 | — | +64 / +32 |
| Garde-fou Chrome | — | +119 / +87 | — | +41 / +9 |
| Date d'arrêt | +163 / +129 | +143 / +109 | +24 / tient | +64 / +30 |
| Date d'arrêt et iPhone refusé | +189 / +155 | — | +49 / +15 | — |
| Date d'arrêt et Chrome refusé | — | +169 / +135 | — | +113 / +79 |

- « Tes données » mesure 384 px partout, avec au moins 175 px de marge. Le vérificateur d'écran ne trouve aucun défaut.
- **Aucun repli appliqué**, comme demandé.
- Réglage caché : aucun. Mot de la partie 17 : aucun.

## Écran 2 : « Quitter » (50fe13c)

- **Tel qu'il part (A et C éteints)**, avec 42 signes larges : tient partout. Marges : 25 px (iPhone SE), 45 (Chrome), 123 (iPhone 15), 111 (Android).
- **Le pire cas, A et C allumés**, avec 42 signes larges, le dernier cercle et les deux lignes de tempéraments :
  - dépasse de 112 px sur l'iPhone SE (98 au niveau 1), de 92 dans Chrome (78), de 26 sur Android (12) ;
  - tient sur l'iPhone 15 au niveau 1, pas avec la CSS actuelle (+14).
- **A et C allumés, 42 signes ordinaires** : dépasse de 45 px sur l'iPhone SE (31 au niveau 1) et de 25 dans Chrome (11). Je ne retrouve pas le « 495 sur 531 » d'UX.
- La feuille « Quel cercle quitter ? », trois cercles de 40 signes : 180 px, elle tient.
- **Réglages cachés** : `QUITTER_POINT_A` et `QUITTER_POINT_C`, dans `jeu/public/ecrans/reglages.js`. Pour les montrer, remplacer `= false` par `= true`.
- Mot de la partie 17 : `REGLAGES.quitter.invitations` (17.9).

## Écran 3 : le défi arrêté (9d961cc)

- 300 px sur 647 à l'iPhone SE, 356 avec la ligne de reprise. L'écran d'effacement : 190 sur 531. Tout tient, à toutes les tailles.
- **Réglage caché** : `MONTRER_LA_REPRISE`, dans `jeu/public/ecrans/defi-arrete.js`.
- Mots de la partie 17 (17.2) : `ENTREE.defiArrete.texte`, `.effacees`, `.reprise` (cachée).
- Clés de confirmation réutilisées : `COMPTE.effacer.*`, `ENTREE.carte.effacerCreateur`, `ENTREE.lienMort.titre`.

## Écran 4 : « Qui, durée, droits » en pages (a76d074)

- **L'ouverture** :
  - dans les Réglages, 514 px sur 583 à l'iPhone SE (marge 69). Marges ailleurs : 89 (Chrome), 189 (iPhone 15), 158 (Android) ;
  - dans la feuille, 483 sur 541 (marge 58).
- **« Qui »** : un écran partout.
- **« Pourquoi »** :
  - 3 écrans à l'iPhone SE et dans Chrome (marge la plus petite : 37 px ; 33 dans la feuille) ;
  - 2 écrans sur l'iPhone 15 (marge 41) et sur Android (marge 91).
- Les lignes du navigateur ne changent rien. Le vérificateur ne trouve aucun défaut. La planche : `planche-qui-duree-droits.png`.
- **Réglages cachés**, dans `jeu/public/ecrans/droits-pages.js` :
  - `QDD_EN_PAGES = false` : le remplacer par `true` montre la forme en pages ;
  - `PARTIES_CONSTRUITES = 2` : seules « Qui » et « Pourquoi » s'ouvrent.
- Mots nouveaux (10.5, à relire) : `REGLAGES.droitsPages.sommaire` « Sommaire » et `.page` « {n} sur {total} ».
- Mots de la partie 17 (17.4) : `COMMUN.pages.retour` et `.suivant`.

## Phase 2 faite

- **23beca2** : `REGLAGES.quitter.fait` devient « Tu as quitté le cercle. ».
- **3b3cccd : 5.1 sans cercle.**
  - « Réglages › » est la dernière ligne du corps ; elle n'est jamais sur le 5.1 ouvert par « Créer ».
  - Elle ouvre les Réglages entiers, sans onglets, avec « ← Retour » qui ramène à 5.1, nom tapé gardé. Il n'y a pas de rubrique Cercles.
  - Testé : Tout effacer (voie Apple simulée, puis l'accueil), Emporter (le fichier porte la marque du départ), Me déconnecter, Qui durée droits, Signaler. « Annuler » ramène aux Réglages. Les trois cas mènent au même écran. Contre-épreuve : le 5.1 ouvert par « Créer » n'a pas la ligne.
  - Mot nouveau : `REGLAGES.effacer.texteSansCercle` « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. »
- **30bc0bc : le refus d'une nouvelle carte.**
  - « Réglages › » sous « Tout effacer », qui reste un lien direct.
  - Dans ces Réglages, « Famille · Amis » et « Quitter » seul ; « Changer » et « Créer » sont cachés, pas grisés. VoiceOver lit « Tes cercles : Famille, Amis » (titre existant, aucun mot neuf), puis « Quitter un cercle ».
  - Les trois conditions d'UX sont testées, chacune avec sa contre-épreuve.
    - Condition 1 : aucun chemin ne mène au jeu.
    - Condition 2 : après « Quitter », on revient à ces Réglages avec la ligne, et la rubrique disparaît sans cercle. Contre-épreuve : depuis Moi, le dernier cercle quitté mène à 5.1.
    - Condition 3 : « ← Retour » ramène au refus.
  - J'ai vérifié dans f72c328 qu'aucune des routes appelées depuis ces Réglages n'exige l'accord à jour : pas de problème.
- **Mesures** : tout tient, sauf les Réglages ouverts depuis le refus.
  - Avec trois cercles de 40 signes : +29 px sur l'iPhone SE, +9 dans Chrome 375. Ça tient au niveau 1.
  - Après un départ, avec deux cercles de 40 signes : +9 sur l'iPhone SE.
  - Aucun repli appliqué.
  - L'écran du refus avec sa nouvelle ligne : 332 px sur 587 (UX estimait environ 250).
  - Réglages sans cercle : 539 sur 647 (marge 108). 5.1 : 305 au repos, 326 avec « Ce nom ne convient pas ».
  - Le vérificateur ne trouve aucun défaut, à 375 × 667 et 360 × 780, clair et sombre.
  - **Le clavier n'est que simulé** (fenêtre ramenée à 407 px). Le champ, la ligne « Réglages » et le bouton restent visibles. Le vrai clavier de l'iPhone ne peut pas être testé ici.

## Phase 2 non faite

Les deux consignes restantes (sauf le mot `fait`) attendent la confirmation de Juridique sur la planche, introuvable encore dans les rapports.

Deux arrêts à signaler dès maintenant :
- **Le repli, étape 3** : j'estime le gain des trois étapes à environ 25 + 25 + 43 px. Le pire cas (date d'arrêt et iPhone refusé, iPhone SE, niveau 1) dépasserait encore d'environ 62 px. Je m'arrête, comme demandé.
- **La ligne « … va te demander ton accord »** fait dépasser l'état le plus chargé : +171 / +137 sur l'iPhone SE, +51 / +17 sur l'iPhone 15. La consigne était « dis-le-moi avant de choisir ».

Le manifeste (`jeu/web/manifest.webmanifest`) porte `"display": "standalone"`. Depuis l'icône, il n'y a donc pas de barre d'adresse.
- « touche l'icône à gauche de l'adresse » est faux dans ce mode : `web/textes-web.js`, l. 57-58, et la phrase courte proposée pour Chrome refusé.
- Le code ne dit pas quelle fenêtre s'ouvre depuis l'icône, celle de Chrome ou celle d'Android.

## « Ce qui est gardé »

**À qui reviennent les deux points.** Tous deux sont au lot 7, d'après la partie 12 de `mots-jeu-entier.md` (`textes/reglages.js`). Mais ils ne sont pas dans le brief, et ils ne peuvent pas avancer sans l'orchestrateur.
- **Le texte de la partie 10.1 et les deux lignes.** Chaque ligne n'est vraie qu'à sa condition (partie 10.6). Il faut :
  - la liste des conditions remplies : lots 1, 3, 4 et 5 ; côté serveur du lot 7, le retrait de la marque, le journal des départs, la marque de la carte qui part dans la même transaction que l'accord ;
  - la réponse A ou B du porteur, pour la ligne de « Quitter ».
  - Chaque changement de N6 change aussi `/confidentialite` (empreinte à relever de nouveau), la copie de `sortie/juridique.md` (2.1) et le compte de lignes de `tests/interface/textes.test.ts`.
  - Aucune des deux lignes ne commence comme « Si tu l'acceptes, l'adresse technique » : l'ajout de Chrome garde sa place.
- **`QDD_EN_PAGES = false`, `PARTIES_CONSTRUITES = 2`.** C'est voulu : le point 2 de D-115 et le brief (« Arrête-toi là pour ce texte ») attendent la confirmation de Juridique sur le dessin. UX a raison : en attendant, la page se montre d'un bloc et défile. Le découpage marche déjà pour n'importe quelle partie. Allumer, c'est passer à 11 parties, couper la 2e ligne de « Tes droits », et recompter les environ 31 écrans.

**Mesuré d'avance, non construit.** J'ai ouvert la 3e partie par un simple remplacement dans le test, sans rien modifier dans le dépôt. Nom de 30 signes, adresse de contact de 42. Le texte prévu suit l'ordre d'UX en 14 lignes.

| Nombre d'écrans | iPhone SE | Chrome 375 | iPhone 15 | Android 360 |
|---|---|---|---|---|
| Texte actuel | 3 | 3 | 2 | 3 |
| Texte prévu, sans les deux lignes | 3 | 4 | 2 | 3 |
| Texte prévu, avec les deux lignes | 4 | 4 | 3 | 4 |

- Les comptes sont les mêmes dans les Réglages et dans la feuille de la carte, et au niveau 1.
- **La marge de 24 px tient sur chaque écran.** Les plus petites, avec les deux lignes :
  - Réglages : 30 px (iPhone SE), 60 (Chrome), 71 (iPhone 15), 61 (Android) ;
  - feuille : **26 px (iPhone SE), le plus juste**, puis 36 (Chrome), 83 (iPhone 15), 62 (Android).
- **La ligne la plus haute dans la feuille** :
  - dans l'application, 139 px, l'empreinte (sur 487 visibles à l'iPhone SE) ;
  - dans Chrome, la ligne du jeton : 162 px sur 487 (375 de large), 186 sur 583 (360 de large).
- Le vérificateur ne trouve aucun défaut.

## Pour l'intégration, et ce qui reste ouvert

- Conflit attendu dans `ecran.js` : la branche du serveur envoie `defi_arrete` vers l'accueil. Un autre dans le test des empreintes (d0a0603).
- `defi_arrete` couvre aussi les liens échus d'un créateur. Là, « ce cercle » se lit mal. Et la partie 17.2 garde N13 pour un lien échu dont la ligne existe encore.
- Pas faits : `ENTREE.troisCercles.quitterDAbord` (« › Quitter », dans le fichier que touchent les lots A et B) ; la coupure de « Tes droits » ; la nouvelle 1re ligne de l'« En bref » (partie 10.1) ; `pas-a-pas-etape1.md`, l. 330 ; les notes au relecteur d'Apple (étapes 6 et 7, de la documentation).
- Les Réglages ouverts hors de Moi ne posent pas VoiceOver sur leur titre à l'ouverture. Les sous-écrans de Moi font de même aujourd'hui.

## Fichiers

Les mesures (sept fichiers `frontend-lot7e-…-mesures.md`) et les 132 captures, planche comprise, restent dans le scratchpad de la session.
