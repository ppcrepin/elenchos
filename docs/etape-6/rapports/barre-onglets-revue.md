<!-- Revue de code (correctif de la barre des onglets), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Revue du correctif de la barre des onglets

## VERDICT : OK avec corrections

Le correctif CSS est juste et complet, rien à y changer. La correction porte sur le test : deux de ses trois onglets ne montrent pas l'écran qu'il annonce.

À savoir d'abord : `HEAD` a avancé pendant la revue. Le correctif est le commit `3af7a85`, et non plus `HEAD` (aujourd'hui `367c82b`). `jeu/` est identique entre les deux.

## Constats

### 1. Le test ne mesure ni le vrai Cercle ni le vrai Moi — `jeu/tests/navigateur/barre-onglets.test.ts`, lignes 34 à 42 et 55 à 66

- **Le Cercle** : le répondeur ne sert pas `POST /api/cercle/voir` (404). L'écran affiché est « Bientôt ici », sans `.bas`. Le cas « Inviter » annoncé dans l'en-tête (ligne 4) n'est donc pas couvert.
- **Moi** : `GET /api/reglages` n'est pas servi non plus. L'écran affiché est « Ça n'a pas marché ».
- Le test reste probant grâce à Aujourd'hui (« Suivant » en bas) comparé à un écran sans bouton. Mais il ne prouve que ce cas-là.

Correctif proposé pour Le Cercle. Je l'ai joué dans un dossier jetable : 2 échecs avant `3af7a85`, 2 réussites après, et `tsc` passe.

```diff
-import type { Aujourdhui, Etat } from '../../src/contrat.ts';
+import type { Aujourdhui, Cercle, Etat } from '../../src/contrat.ts';
@@
+const membre = (id: string, pseudo: string, moi: boolean) => ({ visage: { id, pseudo, rond: pseudo.slice(0, 1) }, moi, distinctions: [] });
+/** À deux membres : « Inviter » en bas. */
+const A_DEUX: Cercle = {
+  cercle: FAMILLE, membres: [membre('m-thomas', 'Thomas', true), membre('m-marie', 'Marie', false)], surpriseSemaine: null, barres: [],
+  lance: false, complet: false, bandeau: 'cercle_incomplet', titresPasses: false,
+};
+
 function repondeur(d: Demande) {
@@
     case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
+    case 'POST /api/cercle/voir': return enveloppe(A_DEUX);
@@
   await attendreEcran(page, 'repondre');
+  await page.waitForSelector('section.ecran[data-ecran="repondre"] .bas + .tabbar');
   const mesures = [await mesurer(page)];
   await page.click('.tabbar [data-onglet="cercle"]');
   await attendreEcran(page, 'cercle');
+  await page.waitForSelector('section.ecran[data-ecran="cercle"] .bas + .tabbar');
   mesures.push(await mesurer(page));
```

Pour Moi, je n'ai pas essayé de correctif. Il faudrait servir `GET /api/reglages` avec un objet du type de `REGLAGES` (`tests/navigateur/reglages.test.ts`, ligne 22), puis attendre un élément propre aux réglages avant de mesurer.

### 2. Le test exige Chromium sans le dire au harnais — même fichier, lignes 72 et 85 (mineur)

`newCDPSession` n'existe que dans Chromium. Avec `ELENCHOS_NAVIGATEUR=webkit`, le test échouerait pour une raison sans rapport. Aujourd'hui `passe-webkit.ts` ne rejoue que `pages.test.ts`, donc rien ne casse. Non essayé :

```diff
-    const o = await ouvrirPage({ taille: 'iphone15', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur });
+    const o = await ouvrirPage({ taille: 'iphone15', navigateur: 'chromium', pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: repondeur });
```

### 3. Aucun commentaire ne garde la règle — `jeu/public/style.css`, ligne 83 (facultatif)

Rien ne dit pourquoi la marge basse de la barre ne doit pas dépendre de `.bas`. Une ligne éviterait le retour du défaut :

```diff
-/* Les onglets (§6) : Aujourd'hui, Le Cercle, Moi */
+/* Les onglets (§6) : Aujourd'hui, Le Cercle, Moi. Même hauteur partout : au-dessus de la barre d'accueil, 8 px au moins, qu'il y ait un bouton au-dessus ou non. */
```

### 4. Le correctif CSS : rien à corriger — `jeu/public/style.css`, lignes 66 et 84

- **Autres dépendances à l'ancienne règle** : aucune. `.tabbar` n'est fabriquée que par `public/onglets.js` (ligne 22). `avec-onglets` est posé par la même condition que la barre (`public/composants.js`, ligne 90).
- **Écrans sans onglets** : inchangés. Leur `.bas` garde `max(8px, env(safe-area-inset-bottom))` (ligne 65).
- **Feuilles** : inchangées. `.feuille-fond` recouvre tout l'écran et `.feuille` a sa propre marge (ligne 229).
- **Outil vidéo** : inchangé. Il charge `style.css` mais cache la barre (`outils/video/video.html`, ligne 29 ; `scenario.js`, ligne 179).
- **Version navigateur** : elle n'est pas sur `main`. Elle vit sur la branche `integration-porte-web`, qui sert `public/` et ne touche pas `style.css`. Elle héritera donc du correctif à la fusion. Dans Chrome sur Android, la barre sera à 8 px partout.
- **Place perdue** : sur un iPhone à Face ID, le corps de Répondre perd 26 px. Mesuré avec la barre d'accueil simulée à 34 px, en 375 × 812, 393 × 852 et 430 × 932 : le contenu tient encore sans défiler. Sur un iPhone à bouton, rien ne change.
- **Copie embarquée** : `jeu/ios/App/App/public/style.css` (ignorée par git) est encore l'ancienne version. `npm run app:copier` est à lancer avant la fabrication.

### 5. Les tests

- `node --test tests/navigateur/barre-onglets.test.ts` : 2 réussites sur 2, en 1,2 s.
- La même copie du test, sur `3af7a85~1` : 2 échecs. Avec 34 px, Aujourd'hui est à 8 px du bas et Moi à 34. Sans barre d'accueil, 8 contre 0. La simulation de la barre d'accueil marche donc bien dans ce Chromium.
- La suite `tests/navigateur/*.test.ts` en entier, sans base : 160 tests en 1 min 13 s, 158 réussites, 2 annulés, tous dans `bout-en-bout.test.ts` :
  - « sans session : l'accueil, servi par le vrai serveur » ;
  - « un joueur inventé, connecté par son code d'essai : le jeu et ses onglets ».
- Ces deux annulations sont sans lien avec le correctif : `BASE_DE_TEST_URL` manquait. Je ne les ai pas rejouées sur `3af7a85~1`.
- La même suite avec un PostgreSQL jetable : 160 réussites sur 160, en 1 min 15 s.

### 6. Lisibilité et conventions

Conformes : commentaires en français, en-tête daté avec renvoi au rapport, données inventées annoncées, même style que les tests voisins. Seul l'en-tête du test annonce « Inviter » sans le couvrir (constat 1).

## Limites

- Rien n'a été rendu sur un iPhone ni dans WebKit. La barre d'accueil est simulée dans Chromium. La preuve finale reste l'iPhone du porteur.
- Les écarts de mon environnement à signaler :
  - j'ai lancé puis arrêté un PostgreSQL jetable sur le port 54331 ;
  - j'ai élargi un moment les droits de trois dossiers du scratchpad, puis je les ai remis à 700, valeur d'origine supposée ;
  - le dossier de comparaison a été créé sur `3af7a85~1` et non `HEAD~1`, puis retiré.
- Aucun fichier du dépôt n'a été modifié. Les journaux des deux suites sont dans le scratchpad (`revue-suite-apres.log`, `revue-suite-apres-base.log`).
- Je n'ai pas relu `docs/projet.md` ni `docs/decisions.md` en entier, seulement D-094. La revue est technique.
- Je n'ai pas vérifié les écrans d'Aujourd'hui autres que Répondre (En attendant, Deviner, révélation) avec la barre d'accueil simulée. La lecture du CSS dit qu'ils suivent la même règle.
- Les correctifs proposés aux constats 2 et 3, et celui de Moi au constat 1, n'ont pas été essayés.
