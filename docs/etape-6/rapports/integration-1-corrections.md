# Intégration 1 : corrections avant la revue

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport de l'intégrateur. Les chemins de la machine sont retirés.*

**Branche** `integration-1-porte-web`, tête **`059ebc6`**. Rien n'est poussé. La branche de travail (`b0efb99`) et `main` (`4fdb37e`) ne sont pas touchées.

## Les commits, un par point

| Commit | Contenu |
|---|---|
| `1b27069` | Point 1 : plus aucune attente écrite en chaîne |
| `48222a9` | Point 2 : la note de mise en ligne |
| `eab6879` | Point 3 : la limite F de D-109 (C6), et son test |
| `26f4a60` | Fusion de la branche de travail à `d3f0728` |
| `059ebc6` | Seconde fusion de la branche de travail, à `b0efb99` |

La branche de travail a avancé pendant mes vérifications (9 commits de plus). Les deux fusions n'apportent que de la documentation, sans conflit. Le dossier `jeu/` est identique entre `26f4a60` et `059ebc6`.

## Point 1 : le test intermittent de la coupure

- **`coupure.test.ts`** :
  - les 7 attentes en chaîne sont devenues des sélecteurs, avec `locator(…).waitFor({ state: 'attached' })` ;
  - une 8e, l'attente du retour par le cache, est devenue une fonction qui ne lit que `globalThis` ;
  - un commentaire en tête du groupe dit pourquoi.
- **La même faute ailleurs**, sur deux autres pages qui ont `script-src 'self'` :
  - `barre-onglets.test.ts` (la page du jeu) : remplacée par un sélecteur ;
  - `pages-web.test.ts` (la page d'invitation) : remplacée par `waitForLoadState('load')`.
- Il ne reste plus aucun `waitForFunction` sur une chaîne dans `jeu/tests/`.
- **Résultats** :
  - le fichier de la coupure, passé 6 fois de suite : 6 fois 20 sur 20 ;
  - le comptage donne toujours 20 tests dans Chromium et 16 dans WebKit, avec les mêmes titres qu'avant ;
  - une sonde sous `script-src 'self'` confirme que les sélecteurs en `:has(…)` attendent bien la seconde condition, vraie au bout de 600 ms.

## Point 2 : la note de mise en ligne

Le fichier est `docs/etape-6/sortie/note-mise-en-ligne.md`.
- J'ai ajouté le paragraphe « L'ancienne version ignore la coupure » :
  - un retour à `8989a5e`, ou un ancien conteneur qui redémarre, sert le jeu même coupé ;
  - l'état « coupé » ne tient donc que tant que la nouvelle version tourne ;
  - l'essai sur une base jetable l'a montré.
- La phrase « Le jeu, lui, reste dans son dernier état » dit maintenant « Dans la nouvelle version, le jeu reste… », avec un renvoi au paragraphe ajouté.
- Aucune décision n'est touchée.

## Point 3 : la limite F de D-109

- **Dans C6** (`jeu/CONTRAT.md`) : la page a déjà suivi la déconnexion (l'accueil). À la réponse `non_connecte`, elle montre « Rien n'a été effacé. » jusqu'à « Fermer ». La mention « pas joué par un test » est remplacée par le nom du test.
- **Le test** est dans `porte-web.test.ts`, groupe D-109 :
  1. un second onglet, sur le jeton de l'icône, envoie « Tout effacer », et la demande est retenue en chemin ;
  2. « Me déconnecter » se fait dans l'icône, et la session est fermée au serveur ;
  3. l'onglet suit vers l'accueil ;
  4. la demande arrive alors, et elle est refusée ;
  5. l'écran `rien_efface` reste affiché jusqu'à « Fermer », puis l'accueil revient.
- **Résultats** : 4 sur 4 seul, et réussi dans les 3 passages complets.
- **Contre-épreuve** : sans la garde du refus dans `accueilOuRefus`, il échoue. Le fichier a ensuite été remis à l'identique, empreinte vérifiée.

## Vérifications

| Vérification | Résultat |
|---|---|
| tsc serveur et interface | 0 erreur, sur `26f4a60` puis sur `059ebc6` |
| `controle` | « Contrôle : OK », code 0, lu directement, sur les deux têtes |
| `build` | 201 sur 201 |
| socle, modes rôles et repli | 689 sur 689 |
| interface | 43 sur 43 |
| navigateur, 1er passage | 388 sur 389 |
| navigateur, 2e passage | 389 sur 389 |
| navigateur, 3e passage | 388 sur 389 |
| passe WebKit, essai à blanc dans Chromium | 33 tests réussis |
| `entree.test.ts` seul, 6 fois | 6 fois 25 sur 25 |

Le build, le socle, l'interface et la suite navigateur tournent sur `26f4a60`, avec le même `jeu/` que `059ebc6`.

## Un point à trancher avant la revue

**Le test de l'entrée qui échoue par moments.** Il s'agit du test `entree.test.ts:437`, qui attend l'écran « rejoindre » jusqu'à l'expiration du délai.
- **Ce qu'on en sait** : il a échoué dans 2 des 3 passages complets, et jamais lancé seul. Ce n'est pas une suite des corrections : ce fichier n'a pas changé depuis `8989a5e`.
- **La cause est connue** (`docs/etape-6/rapports/entree-test-diagnostic.md`) : le faux serveur du test ne sert pas `GET /api/rejoindre`.
- **Le correctif existe** : `d1ca7ec` puis `9a93518`, sur sa branche. Il n'est pas dans cette intégration, et je ne l'ai pas fusionné, faute de demande.
- **Ce que je recommande** : la revue de l'intégration 2 (`integration-2-revue-code.md`, constat 4) demande de le fusionner avant la revue finale. Sans lui, la suite navigateur ne peut pas servir de porte. Je recommande la même chose ici.

## État laissé et limites

- **Le lien `jeu/node_modules`** est retiré, jamais commité. Mes autres processus sont finis.
- **La base jetable est laissée en marche**, comme demandé, sur le port 55111.
- **WebKit n'est pas installé** : la passe WebKit n'a tourné qu'à blanc, dans Chromium.
- **Une phrase du commentaire de `coupure.test.ts` se lit mal.** « une fonction n'est relue qu'au premier essai » devrait dire « n'est lue qu'une fois ». Je l'ai laissée pour garder un commit par point.

Les sorties sont dans le scratchpad de la session (`integ1/c2/`).
