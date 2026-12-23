# Le test de l'entrée qui échoue : cause et correction

*Recopié par l'orchestrateur. Branche `worktree-agent-aebf3f674d0e4a042`, commits `d1ca7ec` et `a951261`, sur `eafe6a2`.*

**Ce qui a été mesuré.** Sur le code de base (eafe6a2), j'ai lancé le test seul 5 fois : il a échoué 5 fois sur 5. L'échec est toujours le même, à la ligne 469 :

```
page.waitForSelector: Timeout 10000ms exceeded.
  - waiting for locator('section.ecran[data-ecran="rejoindre"]') to be visible
stack: attendreEcran (harnais.ts:289:14) ← entree.test.ts:469:13
```

## La cause racine

Depuis que le vrai écran Rejoindre existe, il demande d'abord ses données au serveur (`GET /api/rejoindre`), mais le faux serveur du test n'a jamais appris cette route : il répond 404. Sur ce refus, Rejoindre clôt le défi et relit l'état, et le lien gardé en mémoire se rouvre : le joueur revient sur `entree_reprise`. L'écran « rejoindre » n'existait donc que sous la forme de son attente, environ 25 ms (relevé : `rejoindre (attente)` à 3296 ms, `lien` à 3320 ms). Le test ne l'attrapait que si un sondage de Playwright (à 0, 20, 50, 100, 100 puis 500 ms) tombait dans cette fenêtre.

Ni l'heure, ni 18h, ni le jour, ni les dates des textes n'y sont pour rien : `entree.js` et `compte.js` ne lisent pas l'horloge.

Une revue plus ancienne avait attribué l'instabilité à « un toucher pendant l'attente » (`premier-jour-revue-moi.md`, constat 10). La correction qui a suivi (attendre que le bouton soit actif, commit 6d65837) ne touchait pas la vraie cause.

## Le commit fautif

**06552a0** (20 décembre, l'arrivée de `compte.js` avec le vrai Rejoindre). J'ai rejoué le test sur des copies des anciennes versions :

| Version | Échecs |
|---|---|
| 2b8b1d6, la version d'avant (un écran « rejoindre » provisoire et permanent) | 0 sur 4 |
| 06552a0 | 4 sur 4 |
| 24605fe | 3 sur 4 |
| bc3ff03 | 4 sur 4 |
| base actuelle | 5 sur 5 |

## La correction : deux commits, rien de poussé

- **d1ca7ec** (le test, qui était faux) : le faux serveur sert `GET` et `POST /api/rejoindre` comme le vrai, une fois au bout du défi, puis `etape_incorrecte`. Le test attend désormais l'écran Rejoindre chargé, pas son attente, avec les vérifications communes, et il en lit les mots. C'est une vérification plus forte qu'avant.
- **a951261** (le code) : un bug réel trouvé en chemin, détaillé dans la dernière partie. Dans `jeu/public/ecrans/compte.js`, la fonction `finirRejoindre` oublie maintenant aussi le lien (`g.oublierLien()`). Le test va jusqu'au bout : il touche « Rejoindre », arrive sur Aujourd'hui, et vérifie que le lien n'a été ouvert qu'une fois. Son faux serveur répond « déjà membre » à un lien rouvert après Rejoindre, comme le vrai serveur. Sans la correction, ce test échoue sur l'écran `lien_deja_membre`.

Fichiers modifiés : `jeu/tests/navigateur/entree.test.ts` et `jeu/public/ecrans/compte.js`. Le lien `node_modules` n'est pas commité.

## Les vérifications

- Le test seul, 10 fois de suite : **10 réussites sur 10**.
- `entree.test.ts` en entier : 25 sur 25.
- En plus, `compte.test.ts` et `porte-web.test.ts`, qui passent aussi par Rejoindre : 54 sur 54.
- `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` : aucune erreur.
- `npm run -s controle` : « Contrôle : OK ». La sortie est dans le scratchpad de la session (`front-controle.txt`).

## Le vrai jeu est-il touché ?

- **Par la cause de l'échec : non.** C'est un défaut du faux serveur du test.
- **Par le bug trouvé en chemin : oui.** Un joueur inscrit qui finit un défi ouvert par un lien d'invitation garde ce lien en mémoire, et rien ne l'oubliait à la fin. Après « Rejoindre », l'application rouvrait donc le lien, et le vrai serveur répond « déjà membre ». Le joueur qui vient d'entrer lisait alors « Tu es déjà dans Famille. Ce lien mène à un cercle où tu joues déjà. Il n'a pas servi. » au lieu d'arriver sur Aujourd'hui. Il s'en sort par « Continuer ».
  - Même effet si `GET /api/rejoindre` est refusé, par exemple quand le défi a été fini sur un autre appareil.
  - Après un obstacle (trois cercles, cercle complet), le lien rouvert ne faisait qu'un échange de trop avant Aujourd'hui.
- La branche `origin/mise-en-ligne` (38fffe7, telle que ce dépôt la connaît, sans nouvelle récupération) contient 06552a0 et pas la correction. **Le bug est donc dans le jeu en ligne.** Je l'ai constaté avec le faux serveur, en suivant la règle du vrai (`cloison_etat_lien`), pas contre une vraie base.
