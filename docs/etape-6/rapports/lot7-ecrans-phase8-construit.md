# Lot 7 écrans, phase 8 : la boucle de Rejoindre et du compte, l'état en retard, deux tests

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie : `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, partie de `d4c25b5`. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit. `git status` est propre ; seul le lien `jeu/node_modules` reste non suivi, comme au départ.

## Les commits

| Commit | Sujet |
|---|---|
| `ada4e4b` | Constat 1. Le compte et Rejoindre attendent « Réessayer » quand le serveur ne répond pas. |
| `ef6c25a` | Constat 2. Un état demandé avant celui qui est rangé n'en change rien. |
| `55dff63` | Constat 4. Le test du refus passager de Rejoindre mord de nouveau. |
| `3f7e93d` | Remarque 6. La seconde branche de `lienDejaRejoint` a son test. |
| `e9c129e` | Constat 3, Le Cercle. En échec, il montre la phrase du système et « Réessayer ». |
| `fd3e341` | Constat 3, Le Cercle. Le test couvre aussi la lecture du cercle muette, et le cercle qui reste. |
| `5c092fd` | Constat 3, Le Cercle. « Tes cercles » s'ouvre aussi sur Le Cercle en échec. |
| `73c1245` | Constat 3, Le Cercle. La session perdue à la lecture du cercle mène dehors, et non à « ne répond pas ». |

Six fichiers changent : 313 lignes ajoutées, 18 retirées. Trois sont du code (`app.js`, `ecrans/compte.js`, `ecrans/cercles.js`) et trois des tests (`compte.test.ts`, `defi-arrete-lien.test.ts`, `reglages.test.ts`). Aucun texte de l'écran ne change, et aucun mot nouveau n'apparaît.

## Ce qui est fait, point par point

### 1. Constat 1 : la boucle de demandes du compte et de Rejoindre

**Avant.** Sur un échec, l'écran se remettait « à charger ». Chaque dessin relançait donc la demande. La contre-épreuve en a compté 273 en une seconde sur l'écran du compte, et 302 sur Rejoindre.

**Maintenant.** Un échec met l'écran dans un état nouveau, `injoignable`. L'avis « Elenchos ne répond pas pour l'instant… » reste à l'écran, avec « Réessayer ». Rien ne repart avant ce toucher. Le toucher efface l'avis puis relance une seule demande. Si elle aboutit, l'écran se charge sans l'avis.

**Le test.** Il est dans `compte.test.ts`, sous le titre « le serveur ne répond pas : l'écran du compte et Rejoindre attendent « Réessayer » », et joue les deux écrans :
- rien ne repart pendant une seconde : une demande en tout ;
- « Réessayer », le serveur revenu, charge l'écran (« Ton pseudo », ou le bouton « Rejoindre »), sans l'avis ni « Réessayer », en deux demandes en tout ;
- la seule trace dans la console est la demande coupée, que Chromium écrit toujours.

**Le même motif ailleurs dans `jeu/public/ecrans/`.** Il n'existe que dans `compte.js`, à ces deux endroits.
- `reglages.js` et `moi.js` se chargent aussi en se dessinant, mais une garde sur l'avis les arrête.
- `revelation.js`, `entree.js` et `cercles.js` lisent sur un geste, pas au dessin.

**Une limite antérieure, non corrigée.** Si `GET /api/compte` répond un refus du serveur (et non une coupure), l'écran se dit chargé alors qu'il n'a pas de compte. Il reste en attente, avec l'avis, sans « Réessayer ». Il n'y a pas de boucle. Je le signale sans le corriger, faute d'un cas réel identifié.

### 2. Constat 2 : l'état en retard

**Le changement.** Dans `actualiser` (`app.js`), une réponse est ignorée si sa demande est partie avant celle de l'état déjà rangé. Le changement tient dans une condition ajoutée au test déjà présent du jeton changé. Les lignes exactes sont plus bas.

**Le test.** Il est dans `defi-arrete-lien.test.ts` : « un compte sans cercle, rejoint ici ; l'état demandé pendant « Rejoindre » arrivé en dernier : Aujourd'hui reste, rien après lui ».
- Le serveur n'a aucun cercle de départ. L'état demandé pendant « Rejoindre » est retenu, puis rendu en dernier.
- L'écran reste sur Répondre. Après le premier dessin de Répondre, aucun autre écran n'est dessiné, et rien de plus ne part.

### 3. Constat 4 : le test de la remarque 5 mord de nouveau

Ce test se joue désormais avec le relevé des cercles figé (`figer: true`), comme les autres tests de « la règle seule ». Son titre le dit. Le code ne change pas.

Contre-épreuve : avec `const fini = true;` (tout refus de l'ouverture compté comme un arrêt), le test tombe, parce que la phrase revient au lien retouché.

### 4. Remarque 6 : la seconde branche de `lienDejaRejoint`

**Un cas réel l'atteint ; la branche reste et a son test.** C'est le faux positif entre deux lectures, une limite déjà écrite à la phase 6 :
1. Léa entre chez Thomas sur un autre appareil, et aucun relevé des cercles ne le voit.
2. L'arrêt qui suit dit la phrase, à tort.
3. Le lien retouché répond « déjà membre » (« Tu es déjà dans Chez Thomas »).

La branche conclut alors ce lien comme rejoint. Une fois l'invitant parti, le lien retouché ne redit plus la phrase.

Le test est dans `defi-arrete-lien.test.ts`, sous le titre « « déjà membre » pour un lien déjà conclu ». Sans la ligne (`compte.js`, l. 970), il tombe : la phrase revient.

### 5. Constat 3 : Aujourd'hui, et Le Cercle

**Aujourd'hui.** Je n'ai pas touché `aujourdhui.js`. Ce que l'intégration doit garder est dit plus bas.

**Le Cercle.** Je l'ai corrigé, selon votre précision. Le changement ne touche que `cercles.js` et `reglages.test.ts`.

*Avant :* sur une erreur 500, sur « trop de demandes » ou sans réponse du serveur, l'onglet restait vide quand rien n'était su du cercle. Il n'avait ni mot ni bouton, et seul un changement d'onglet le relançait. C'est le constat 3 de la revue du lot A.

*Maintenant :* l'onglet montre le même écran qu'Aujourd'hui en échec dans le lot A (`enPanne`) :
- la phrase du système pour titre, avec la main de VoiceOver dessus ;
- « Réessayer », qui relit l'état, puis Le Cercle ;
- la barre des onglets.

Les règles de cet écran :
- **« Trop de demandes » a sa phrase**, déjà écrite (revue du lot A, remarque 5).
- **Un cercle déjà à l'écran y reste.** Une lecture de fond qui échoue ne le remplace pas, et la main ne bouge pas.
- **Au retour du serveur**, le cercle reprend la main sur son titre.
- **Sous un message du réseau**, le titre prend la classe `cache-a-l-oeil`, pour ne rester qu'à VoiceOver (revue du lot A, constat 1). Franchement : cette classe n'a pas de règle CSS dans cette copie. La règle vient du `style.css` du lot A. Ici, la phrase se voit donc deux fois, dans le message du réseau et dans le titre.
- **« Changer » des Réglages ouvre « Tes cercles »** sur cet écran aussi. Sans cela, le joueur ne pouvait choisir aucun autre cercle quand la lecture d'un seul échouait.
- **Choisir un autre cercle efface la panne.** L'attente du nouveau cercle est vide, comme avant (remarque 9), et ne montre jamais la panne de l'autre.
- **Une session perdue entre la liste des cercles et la lecture du cercle** (`POST /api/cercle/voir` répond `non_connecte`) fait passer l'état dehors, comme le fait déjà `GET /api/cercles`. Sans cela, l'écran aurait dit à tort « Elenchos ne répond pas ».

*Les tests,* dans `reglages.test.ts` :
- « « Changer », le cercle choisi en échec (erreur 500, trop de demandes, serveur muet)… » ; il enchaîne :
  - l'erreur 500 : rien ne repart en une seconde, et la main est sur le titre ;
  - « trop de demandes » : sa phrase ;
  - la lecture du cercle seule muette ;
  - le serveur entier muet : la classe est posée sous le message du réseau ;
  - le serveur revenu : Amis, avec la main sur son titre ;
  - puis un retour au premier plan dont la lecture échoue : Amis reste, et la main ne bouge pas ;
- « Le Cercle en échec, puis « Changer » : « Tes cercles » s'ouvre ; un autre cercle, jamais la panne de l'autre avant lui » ;
- « « Changer », la session perdue à la lecture du cercle : l'accueil, jamais « ne répond pas » ».

### Hors construction : à UX

Ces remarques de la revue de la phase 7 vont à UX. Je ne les ai pas construites.
- **Remarque 5.** VoiceOver ne lit pas la phrase sur Répondre.
- **Remarque 7.** « Nomme ton cercle » passe un instant après « Rejoindre », pour un compte sans cercle, même sans désordre. Je l'ai revu en sonde : c'est toujours le cas. Le constat 2 n'y change rien, car c'est le premier dessin avec l'état d'avant.
- **Remarque 8.** Les trois doutes d'UX. Le deuxième demandera une migration, dans le lot 7 serveur.
- **Remarque 9.** Le cercle choisi passe par un écran vide. C'est inchangé : la panne s'efface au choix, et l'attente reste vide.

## Les lignes changées

### `jeu/public/app.js` (une condition, et trois lignes de commentaire)

```diff
@@ -166,2 +166,4 @@ async function actualiser() {
-  // changé le jeton mène lui-même la suite (une relecture, ou son écran de fin, comme « C'est effacé. »).
-  if (jetons !== memoire.jetons) {
+  // changé le jeton mène lui-même la suite (une relecture, ou son écran de fin, comme « C'est effacé. »). De même pour
+  // une réponse demandée avant celle de l'état déjà rangé : plus ancienne que lui, elle n'en change rien (revue de la
+  // phase 7 du lot 7 écrans, constat 2).
+  if (jetons !== memoire.jetons || (memoire.horloge !== null && demandeA < memoire.horloge.demandeA)) {
```

Le corps du bloc (`vue.occupe = false; rendre(); return;`) ne change pas. Rien d'autre ne change dans `app.js`.

### `jeu/public/ecrans/compte.js` (commit `ada4e4b`)

```diff
@@ -63 +63,2 @@ const memoire = {
-  /** @type {'a_charger' | 'en_cours' | 'charge'} */
+  /** `injoignable` : la demande n'a pas abouti ; elle ne repart qu'au toucher de « Réessayer » (`attente`).
+   *  @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
@@ -80 +81 @@ const memoire = {
-  /** @type {'a_charger' | 'en_cours' | 'charge'} */
+  /** `injoignable` : comme pour le compte. @type {'a_charger' | 'en_cours' | 'charge' | 'injoignable'} */
@@ -219,3 +220,7 @@ function titreLong(texte, id) {
-/** @param {string} nom */
-function attente(nom) {
-  return ecran({ nom, corps: [h('div', { 'aria-busy': 'true' }), avis(memoire.avis)] });
+/** L'attente d'un écran. `reessayer` : … (commentaire de quatre lignes) */
+function attente(nom, reessayer = null) {
+  if (reessayer === null) return ecran({ nom, corps: [h('div', { 'aria-busy': 'true' }), avis(memoire.avis)] });
+  return ecran({ nom, corps: [avis(memoire.avis)], bas: btn1(C.reseau.reessayer, () => { memoire.avis = null; reessayer(); }) });
@@ -243 +248 @@ async function chargerLeCompte(g) {
-  if (!r.joint) { memoire.avis = C.reseau.injoignable; memoire.etatCompte = 'a_charger'; return; }
+  if (!r.joint) { memoire.avis = C.reseau.injoignable; memoire.etatCompte = 'injoignable'; return; }
@@ -452 +457 @@ async function chargerRejoindre(g) {
-  if (!r.joint) { memoire.avis = C.reseau.injoignable; memoire.etatRejoindre = 'a_charger'; return; }
+  if (!r.joint) { memoire.avis = C.reseau.injoignable; memoire.etatRejoindre = 'injoignable'; return; }
@@ -669 +674 @@ function dessinerRejoindre(vue, g) {
-    return attente('rejoindre');
+    return attente('rejoindre', memoire.etatRejoindre === 'injoignable' ? () => { memoire.etatRejoindre = 'a_charger'; g.rendre(); } : null);
@@ -717 +722 @@ export function ecranCompte(vue, g) {
-  if (c === null) return attente('compte');
+  if (c === null) return attente('compte', memoire.etatCompte === 'injoignable' ? () => { memoire.etatCompte = 'a_charger'; g.rendre(); } : null);
```

Les lignes réelles sont lisibles par `git show ada4e4b -- jeu/public/ecrans/compte.js`. La remarque 6 et le constat 4 ne changent pas `compte.js`.

### `jeu/public/ecrans/cercles.js` (pour mémoire : 46 lignes ajoutées, 2 retirées)

- un champ `panne` dans la mémoire (l. 87) ;
- `noterLaPanne` (l. 434) ;
- `enPanne` (l. 1080), et son appel dans `ongletCercle` (l. 1109) ;
- dans `chargerCercle` : la coupure, les refus et `non_connecte` sur `POST /api/cercle/voir` (l. 415) ;
- l'effacement de la panne au retour du serveur, dans `choisirCercle` et dans `oublierLeCercle`.

## Les vérifications

Toutes ont tourné au premier plan. La base jetable était au port 55114 ; elle est arrêtée, et `(base jetable du lot)` est effacé.

| Vérification | Résultat |
|---|---|
| Types : `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | 0 et 0, aussi après le dernier commit |
| `npm run -s controle` (le fichier lu en entier) | 0 : « Contrôle : OK (types, secrets…, textes) », aussi après le dernier commit |
| `npm run -s build` | 0 ; 181 sur 181, aussi après le dernier commit |
| Tests de l'interface (`tests/interface/*.test.ts`) | 47 sur 47, aussi après le dernier commit |
| Tests des règles (`tests/regles/*.test.ts`) | 105 sur 105 |
| Socle (`tests/socle/*.test.ts`), avec la base | 794 sur 794, en 177 s |
| Navigateur, première part (14 fichiers, de `barre-onglets` à `entree`), avec la base | 243 sur 243, en 270 s |
| Navigateur, seconde part (14 fichiers, de `moi-entier` à `ta-journee`), avec la base | 309 sur 309, en 309 s |
| Après le dernier commit (`73c1245`) : `reglages`, `cercles`, `cercle-vu`, `reglages-tiennent` | 131 sur 131 |

La suite du navigateur entière a tourné sur `5c092fd`, soit 552 tests en 579 s. Le dernier commit ne touche que `cercles.js` et `reglages.test.ts`. Après lui, j'ai rejoué les quatre fichiers qui lisent Le Cercle, et non les deux parts entières. Le socle et les règles ne lisent pas l'interface.

## Les contre-épreuves

Pour chacune, j'ai retiré la garde seule, vu le test tomber, puis remis le fichier à l'identique (`git checkout`, puis `git status` propre, sauf `node_modules`).

| Garde retirée | Résultat |
|---|---|
| Constat 1 : l'échec remis « à charger » | les 2 tests tombent : 273 et 302 demandes en une seconde |
| Constat 1 : « Réessayer » n'efface plus l'avis | les 2 tests tombent (« l'avis effacé ») |
| Constat 2 : la condition `demandeA` retirée de `app.js` | le test tombe : les dessins finissent sur « Nomme ton cercle » après Répondre |
| Constat 4 : `const fini = true;` | le test tombe : la phrase revient au lien retouché |
| Remarque 6 : la ligne de la seconde branche supprimée | le test tombe : la phrase revient |
| Le Cercle : l'écran en échec retiré (l'onglet vide comme avant) | le test tombe |
| Le Cercle : l'erreur 500 sur la lecture du cercle oubliée | le test tombe |
| Le Cercle : la lecture du cercle muette oubliée | le test passait ; je l'ai complété (`fd3e341`), et il tombe désormais |
| Le Cercle : la liste des cercles muette oubliée | le test tombe |
| Le Cercle : « trop de demandes » sans sa phrase | le test tombe |
| Le Cercle : la classe `cache-a-l-oeil` oubliée | le test tombe |
| Le Cercle : la main non posée sur la phrase | le test tombe |
| Le Cercle : la main non rendue au titre du cercle revenu | le test tombe |
| Le Cercle : la panne notée sur un cercle déjà à l'écran | le test passait ; je l'ai complété (`fd3e341`), et il tombe désormais |
| Le Cercle : `choisirCercle` n'efface plus la panne | le test tombe : la panne d'Amis passe sous Famille |
| Le Cercle : la feuille « Tes cercles » absente de l'écran en échec | le test tombe |
| Le Cercle : `non_connecte` sur la lecture du cercle (tout `cercles.js` du commit remis) | le test tombe : l'accueil n'arrive pas |

## Ce que l'intégration devra garder

**1. Aujourd'hui (`aujourdhui.js`, non touché ici).** Deux écrans à garder :
- mon écran vide pour la seule attente ;
- l'écran du lot A pour l'échec, `enPanne` (commit `32f8355`), avec « Réessayer ».

**2. Le Cercle.** Mon écran en échec est aligné sur celui du lot A : même forme, même bouton, même classe.
- La classe `cache-a-l-oeil` n'a d'effet qu'avec le `style.css` du lot A (`78f2c9a`).
- La revue du lot A demande de cacher le titre sous tout message du réseau (son constat 1). C'est ce que fait Le Cercle : `bandeau !== null`.
- Si Aujourd'hui garde une autre condition, il faudra aligner les deux.
- La revue du lot A note que « Réessayer » qui échoue de nouveau ne dit rien à VoiceOver (sa remarque 4). Dans Le Cercle, chaque échec remet la main sur le titre. Je ne l'ai pas écouté.

**3. La phrase du réseau.** Le lot A la réécrit : « Elenchos ne répond pas. Réessaie dans un moment. ». Deux tests de cette phase citent l'ancienne mot pour mot : `compte.test.ts` l. 360, et `reglages.test.ts` l. 263 (`INJOIGNABLE`). Ils devront prendre la phrase du lot A à la fusion.

**4. `app.js`.** La condition sur `demandeA` dans `actualiser` est à garder telle quelle à la fusion.

**5. Le compte et Rejoindre.** Ils montrent l'avis en ligne, avec « Réessayer », et non l'écran du système. Il faudra les harmoniser avec Aujourd'hui et Le Cercle si UX le souhaite. Cela ne demande aucun mot nouveau.

## Migration : non

## Ce qui n'a pas été vérifié

- Je n'ai rien vérifié sur un vrai téléphone, et pas de passe WebKit.
- VoiceOver n'est pas écouté. Deux choses restent donc non vérifiées : la lecture de l'avis `role=status` du compte et de Rejoindre, et la main sur le titre de Le Cercle à chaque échec.
- L'effet visuel de `cache-a-l-oeil` : la règle CSS est absente de cette copie.
- La version en ligne (la boucle du constat 1, « à vérifier tout de suite » selon la revue) : non mesurée.
- La fusion avec le lot A et avec le lot 7 serveur : non tentée.
- Les deux parts du navigateur n'ont pas été rejouées entières après le dernier commit, seulement les quatre fichiers de Le Cercle (voir plus haut).
- La limite du compte sur un refus du serveur, décrite au point 1 : non corrigée.
