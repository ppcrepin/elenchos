<!-- Rapport de Front-end (la barre des onglets trop basse), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# La barre des onglets trop basse (Front-end)

## La cause

C'est une règle CSS dont le sélecteur vise le mauvais élément : `jeu/public/style.css`, ligne 66.

```css
.bas + .tabbar, .ecran.avec-onglets .bas { padding-bottom: 8px; }
```

- La ligne 84 donne à la barre une marge basse égale à la zone de la barre d'accueil : `.tabbar { … padding: 8px 0 env(safe-area-inset-bottom); }`.
- Le sélecteur `.bas + .tabbar` ne désigne pas le bloc `.bas`. Il désigne la barre `.tabbar` qui le suit. Il est plus précis que `.tabbar` (deux classes contre une) et l'emporte donc, même s'il est écrit avant : la marge basse de la barre passe de la zone sûre à 8 px.
- L'intention se lit dans le commentaire de la ligne 64 : « au-dessus de la barre d'accueil s'il n'y a pas d'onglets ». Il s'agissait de réduire la marge du bloc `.bas`, pas celle de la barre. La seconde moitié du sélecteur, `.ecran.avec-onglets .bas`, le fait déjà. La première est en trop et elle fait le dégât.

Pourquoi seul Moi est épargné : `ecran()` (`jeu/public/composants.js`, lignes 90 à 95) place `.corps`, puis `.bas` s'il existe, puis `.tabbar`. La règle ne joue donc que sur les écrans qui ont un bouton en bas.
- **Aujourd'hui, Répondre** : « Suivant » en bas (`repondre.js`, ligne 175). La barre est basse.
- **Aujourd'hui, En attendant 18h, cercle de moins de trois** : « Inviter un proche » en bas (`repondre.js`, ligne 364). C'était le cas du porteur, qui venait de créer son cercle. La barre est basse.
- **Le Cercle, moins de 5 membres** : « Inviter » en bas (`cercles.js`, ligne 426). La barre est basse.
- **Moi** (`reglages.js`, lignes 336 à 339) : pas de bouton en bas. La barre garde la zone sûre, elle est donc plus haute.

Ordre de grandeur sur un iPhone à Face ID en portrait, où la zone de la barre d'accueil fait 34 points (valeur d'Apple, pas du dépôt) :
- les onglets finissent à 34 points du bord sur Moi, et à 8 points ailleurs : 26 points d'écart ;
- à 8 points, le soulignement de l'onglet ouvert tombe à environ 13 points du bord, à la hauteur du trait de la barre d'accueil. C'est ce que décrit le porteur.

J'ai écarté les autres pistes :
- balise viewport correcte (`viewport-fit=cover`, `index.html`, ligne 17) ;
- `.ecran` en `height: 100%` avec `box-sizing: border-box` et `overflow: hidden` : rien ne déborde, le document ne défile pas ;
- `app.js` pose l'écran par `replaceChildren` ; `avecLaLigneDuDefi` et la ligne de la révélation n'ajoutent qu'à `.corps` ; `ecrans.js` ajoute le bandeau du réseau en tête ;
- aucune feuille n'était ouverte ;
- `onglets.js` fabrique la même barre pour les trois onglets.

## Confiance

Élevée, environ 95 %. Le calcul CSS est déterministe et il explique le sens de l'écart. Si la zone sûre valait 0, Moi serait plus bas que les autres, et non plus haut : l'iPhone du porteur a donc bien une barre d'accueil. Il manque le rendu sur l'appareil, que je ne peux pas faire.

## Le diff

Correction minimale, une ligne :

```diff
--- a/jeu/public/style.css
+++ b/jeu/public/style.css
@@ -64,3 +64,3 @@
 /* Le geste principal, en bas, toujours visible sans défiler ; au-dessus de la barre d'accueil s'il n'y a pas d'onglets. */
 .bas { flex: none; display: grid; gap: 8px; padding: 8px var(--gouttiere) max(8px, env(safe-area-inset-bottom)); }
-.bas + .tabbar, .ecran.avec-onglets .bas { padding-bottom: 8px; }
+.ecran.avec-onglets .bas { padding-bottom: 8px; }
```

Elle suffit sur l'iPhone du porteur : la barre prend partout la hauteur de Moi, au-dessus de la barre d'accueil.

Je recommande d'y ajouter une deuxième ligne :

```diff
@@ -84 +84 @@
-.tabbar { flex: none; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); padding: 8px 0 env(safe-area-inset-bottom); background: var(--screen); }
+.tabbar { flex: none; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); padding: 8px 0 max(8px, env(safe-area-inset-bottom)); background: var(--screen); }
```

- **Les deux lignes (Recommandé).** Sur un iPhone à bouton (SE) et dans Chrome sur Android (D-094), la zone sûre vaut en général 0. Sans cette ligne, Aujourd'hui et Le Cercle y perdraient leurs 8 px et les mots des onglets toucheraient le bord : le défaut signalé, sur un autre appareil. Avec elle, la barre est à 34 sur un iPhone à Face ID (aucun changement par rapport à la ligne 66 seule) et à 8 sur un SE. C'est la règle que `.bas` suit déjà (ligne 65).
- **La ligne 66 seule.** C'est le plus petit changement, mais il fait perdre 8 px à Aujourd'hui et au Cercle sur un SE.

Aucun autre écran n'avait besoin de `.bas + .tabbar`. Quand la barre est posée, `avec-onglets` l'est aussi (`composants.js`, ligne 90). L'outil vidéo cache la barre (`.hote .tabbar { display: none }`) : il n'est pas touché.

## La vérification dans Chromium

Dans Chromium, `env(safe-area-inset-bottom)` vaut 0. Le défaut s'y voit quand même, dans l'autre sens : 8 px de marge basse sous la barre quand l'écran a un bouton en bas, 0 sur Moi. Le test compare les trois onglets entre eux. Il ne fixe pas de valeur, ce qui le rend valable pour les deux variantes.

**Le test existant qui s'y prête** : `jeu/tests/navigateur/cercles.test.ts`, ligne 134, « à deux membres (5.13) : le bandeau, une place libre, « Inviter » ; son propre visage ouvre Moi ». Il passe par :
- Aujourd'hui : l'écran provisoire, sans bouton en bas ;
- Le Cercle : « Inviter » en bas, c'est-à-dire le défaut ;
- Moi, ouvert par le visage.

On y ajoute trois mesures et deux égalités :

```ts
const mesurer = async () => {
  const b = await o.page.locator('.tabbar').boundingBox();         // getBoundingClientRect() de la barre
  const t = await o.page.locator('.tab[aria-current="page"]').boundingBox();
  return { barreHaut: b?.y, barreBas: (b?.y ?? 0) + (b?.height ?? 0), ongletBas: (t?.y ?? 0) + (t?.height ?? 0) };
};
// après attendreEcran(o.page, 'aujourdhui')      → const aujourdhui = await mesurer();
// après waitForSelector('… .banner')             → const cercle = await mesurer();
// après le clic sur « Thomas » :
await attendreEcranCharge(o.page, 'moi');           // pas attendreEcran : l'attente de Moi n'a pas de barre (voir Limites)
const moi = await mesurer();
assert.deepEqual(cercle, moi);
assert.deepEqual(aujourdhui, moi);
```

`attendreEcranCharge` doit être ajouté à l'import du harnais.

Résultats attendus, en notant H la hauteur de la fenêtre :
- **avant la correction** : sur Le Cercle, la barre fait 61 px (1 + 8 + 44 + 8) et l'onglet finit à H − 8 ; sur Aujourd'hui et Moi, elle fait 53 px et l'onglet finit à H. Le test échoue ;
- **après la ligne 66 seule** : 53 px partout ;
- **après les deux lignes** : 61 px partout.

`pages.test.ts`, ligne 108, ne s'y prête pas : Aujourd'hui et Le Cercle y montrent l'écran provisoire, sans bouton en bas. Pour couvrir aussi Aujourd'hui avec un bouton en bas, il faudrait un répondeur qui serve `GET /api/aujourdhui` à l'étape « repondre » (comme `aRepondre()` de `repondre.test.ts`) et `POST /api/cercle/voir` avec deux membres. Aucun test existant ne réunit les deux.

**Simuler la barre d'accueil dans Chromium (hypothèse à confirmer)**. Le protocole de débogage de Chromium propose `Emulation.setSafeAreaInsetsOverride` dans ses versions récentes :

```ts
const cdp = await o.contexte.newCDPSession(o.page);
await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: 59, bottom: 34 } } as never);
```

On attendrait alors `ongletBas === H − 34` sur les trois onglets. Je n'ai pas pu vérifier que le Chromium 1243 l'accepte. S'il ne l'accepte pas, on garde le test d'égalité seul.

## Décisions antérieures touchées

Aucune n'est modifiée. La correction touche du code embarqué dans l'application (`webDir: public`). Elle demande donc une nouvelle fabrication et un nouvel envoi à Apple, avec l'« allez-y » écrit du porteur (D-075 ; D-096 point 1 : « une correction du code demande un nouvel accord »). La deuxième ligne touche aussi la version navigateur de D-094, si elle reprend `style.css`. Je ne l'ai pas vérifié.

## Limites

- **Rien n'a été rendu sur un iPhone.** La valeur de 34 points et la position du trait de la barre d'accueil viennent d'Apple, pas du dépôt. La preuve finale, c'est l'iPhone du porteur, en TestFlight : on passe d'Aujourd'hui (Répondre ou En attendant) au Cercle puis à Moi, et la barre ne doit plus bouger.
- La passe WebKit sur macOS (`passe-webkit.ts`) a aussi une zone sûre à 0. Elle ne prouve pas plus que Chromium sur ce point.
- **À côté, hors correction** : la première ouverture de Moi dessine une attente sans barre (`reglages.js`, `attente`, ligne 305, appelée ligne 330), le temps de lire les réglages au serveur. La barre disparaît un instant, puis revient. Ce n'est pas la cause de l'écart de hauteur, mais cela ajoute à l'impression que « ça bouge ». La corriger demande de passer `onglets` à `attente('moi')` : c'est un autre brief, s'il est voulu.
- Je n'ai lu ni `docs/projet.md` ni `docs/vision.md` en entier, seulement les dernières décisions de `docs/decisions.md` (D-093 à D-096) et ce qui concerne D-054, D-075, D-082 et D-094. Le brief est purement technique.
- Ce qui mériterait un essai avec de vraies personnes : rien sur le fond. Seulement le contrôle visuel du porteur sur son téléphone, et si possible sur un iPhone à bouton si quelqu'un autour de lui en a un.
