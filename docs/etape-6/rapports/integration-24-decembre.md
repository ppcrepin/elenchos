# Intégration de la mise à jour du 24 décembre

*Recopié par l'orchestrateur depuis le rapport de l'agent d'intégration (23 décembre 2026, vers 17h), légèrement resserré.*

## Branche et commit final

- Branche : `worktree-agent-a5942d96c87144b3a`, dans le worktree `.claude/worktrees/agent-a5942d96c87144b3a`. Rien n'est poussé.
- Commit final : `b19048154c8cf4e31d500cdbc5ba9bc2c523af17` (b190481).
- Les commits ajoutés sur 14b26eb, dans l'ordre :
  1. `a5b30f0` : fusion `--no-ff` de « Ta journée et Moi » (7fd37a8).
  2. `66f2d9d` : fusion `--no-ff` de la porte web (974d0d6).
  3. `e849652` : la règle 0 relevée de nouveau, après la fusion de « Ta journée et Moi ».
  4. `53e501a` : **commit à part, Moi passe en variante « touches »**.
  5. `0b18fac` : **commit à part, les deux lignes de Juridique, et la phrase sur la version de la porte**.
  6. `b190481` : **commit à part, le guide `porte-web-allumer.md`** (documentation seule).

Aucun rebase. `53e501a` et `b190481` ont été amendés avant tout envoi : un titre corrigé, puis le complément de l'orchestrateur sur le guide. Les commits de fusion n'ont pas été touchés.

## Conflits et résolution

**Première fusion : aucun conflit.**
- Un seul fichier était changé des deux côtés : `jeu/outils/video/scenario.js`. D'un côté, le vrai texte des loyers ; de l'autre, le sélecteur `.frise`.
- Les blocs étaient différents, et les deux changements sont gardés.
- `.frise` ne cache pas la frise grecque de la vidéo : c'est un SVG sans cette classe, hors de `.hote`.

**Seconde fusion : six conflits, tous des ajouts des deux côtés.** Aucune logique n'était changée des deux côtés.
- `jeu/public/app.js` : les imports des deux côtés sont gardés. La mémoire garde `sessionVue`, `jetons` et `accordEnCours`.
- `jeu/public/ecrans/repondre.js` : la ligne qui lit `TEXTES` prend `cercles: M` et `web: W`.
- `jeu/public/textes.js` : les lignes `moi.js` et `web.js` sont gardées.
- `jeu/src/serveur/pages.ts` : `pageInvitation` garde le paramètre `web`.
- `jeu/tests/interface/textes.test.ts` : les familles attendues comptent `moi` et `web`.
- `jeu/tests/navigateur/harnais.ts` : `OptionsPage` garde les options des deux côtés, plus le type `ReglagesWeb`.

**Deux conflits de fond, que git ne marque pas.**
- `jeu/outils/captures-moi.ts` : le type se limite aux deux iPhone (`TailleIphone`). Rien ne change à l'exécution.
- Le test de la règle 0 sans base comparait trois pages (`/`, `/invitation`, `/confidentialite`) à des empreintes relevées avant « Ta journée et Moi ». Elles sont relevées de nouveau sur a5b30f0 (sans la porte web), dans `e849652`.

**Points à risque vérifiés, sans rien à changer :**
- le retour de Google sur la porte web ;
- les exports de `natif-web.js` ;
- les ancres de `WEB.n6` ;
- `/jouer/`, qui sert les nouveaux fichiers de Moi ;
- `oublierLaRevelation`.

## Tests

| | e849652 (fusions) | 53e501a (variante) | 0b18fac (Juridique, version) |
|---|---|---|---|
| tsc serveur et interface | 0 / 0 | 0 / 0 | 0 / 0 |
| `controle` | OK | OK | OK |
| sans base | 179/179 | 179/179 | 179/179 |
| interface | 40/40 | 40/40 | 40/40 |
| règles | 105/105 | 105/105 | 105/105 |
| socle, avec base | 654/654 | 654/654 | 654/654 |
| navigateur entier | 250/250 | 250/250 | 250/250 |
| `npm run build` | OK | OK | OK |

`b190481` ne change qu'un document ; `controle` y passe. La base jetable est arrêtée et effacée.

## Règle 0

- **Les deux serveurs démarrés pour de vrai.** L'agent a lancé le serveur d'a5b30f0 (sans la porte web) et le serveur final, chacun sur sa base neuve, avec `VOIE_WEB` absent, « non », vide et « OUI ».
- **Les demandes comparées :** 104 par réglage, en GET et en HEAD. Elles portent sur 8 pages : `/jouer/`, `/jouer`, `/jouer/connexion`, les fichiers de la porte, `/invitation`, `/`, `/confidentialite` et `/preparer-message`. Chaque page est demandée sans agent, puis avec un agent iPhone, Android et ordinateur.
- **Résultat : 0 écart** (statut, en-têtes, octets).
- **Témoin :** avec `VOIE_WEB=oui`, 80 écarts sur 104.
- **Les lignes de Juridique** ne vivent que dans `jeu/web/textes-web.js`, jamais dans `public/`.

## Commit à part, la variante de Moi : `53e501a`

- Moi ne montre plus que les curseurs des tensions où le joueur a déjà répondu : trois le soir de son entrée, au lieu de huit.
- La ligne « Les prochains textes en ajouteront d'autres. » s'affiche tant qu'une tension reste sans réponse.
- La variante « tous » reste dans le code, pour pouvoir revenir en arrière.
- Les tests suivent. Les captures sont refaites : seule `moi-portrait-depuis-lien.png` change (trois curseurs).

## Commit à part, Juridique et la version de la porte : `0b18fac`

- Les deux lignes de Juridique sont reprises mot pour mot dans `jeu/web/textes-web.js`, dans les tests et dans `docs/etape-6/sortie/juridique.md`.
- Dans `juridique.md`, le chemin des mots est aussi corrigé : `jeu/web/textes-web.js`, et non `jeu/public/textes/web.js`. C'est un écart à la consigne.
- `CONTRAT.md` (C1) et `porte-web.ts` (`versionDeLaPorte`) disent « dès qu'un fichier servi change, est ajouté ou retiré ».

## Commit à part, le guide : `b190481`

- Les cinq points et le complément sont appliqués. L'étape 7 compte maintenant deux choses : le message de l'équipe, puis la page « Si les données fuient ».
- La puce D-098 est réécrite dans « Décisions touchées ».
- Dans « Pour l'équipe », « celle du jeton, à relire par Juridique » est retiré, car c'est faux depuis `0b18fac`.
- **Laissé tel quel :** « Google au registre… encore à faire ». Le registre est rempli sur la branche de travail, mais pas dans cet arbre.

## Ce qui reste avant de mettre en ligne

1. La revue de code des commits d'intégration, puis la relecture de la variante.
2. Fusionner la branche de travail, qui a avancé (documents seuls). L'essai de fusion ne donne aucun conflit. Pousser ensuite la branche de travail et `main`.
3. `mise-en-ligne` (f383ba0) est ancêtre de cette version : l'avance rapide est possible. Jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple. Annoncer le contenu au porteur avant.
4. À l'installation, la migration 0012 s'exécute même éteinte. Elle ne fait qu'ajouter : deux tables et une colonne.
5. `VOIE_WEB` reste absent : l'allumer demande son propre « allez-y ». Refaire aussi la fabrication pour l'iPhone.
6. Un point de Juridique, non bloquant : `/confidentialite` n'a pas les deux lignes du navigateur.
7. Le worktree contient un lien `jeu/node_modules` non ignoré par git : ne pas y faire `git add -A`.
